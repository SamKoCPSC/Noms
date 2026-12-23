use chrono::{DateTime, Utc};
use dioxus::prelude::*;
use serde::{Deserialize, Serialize};
use uuid::Uuid;

#[derive(Clone, PartialEq, Serialize, Deserialize)]
#[cfg_attr(feature = "server", derive(sqlx::FromRow))]
pub struct Profile {
    pub id: Uuid,
    pub username: String,
    pub display_name: String,
    pub avatar_url: Option<String>,
    pub bio: Option<String>,
}

impl Profile {
    pub fn name(&self) -> &str {
        if self.display_name.trim().is_empty() {
            &self.username
        } else {
            &self.display_name
        }
    }
}

#[derive(Clone, Copy, PartialEq, Serialize, Deserialize)]
pub enum Section {
    Recipes,
    Collections,
    Comments,
    History,
}

#[derive(Clone, PartialEq, Serialize, Deserialize)]
#[cfg_attr(feature = "server", derive(sqlx::FromRow))]
pub struct RecipeItem {
    pub id: Option<Uuid>,
    pub title: String,
    pub report_id: Option<i64>,
    pub date: DateTime<Utc>,
}

#[derive(Clone, PartialEq, Serialize, Deserialize)]
#[cfg_attr(feature = "server", derive(sqlx::FromRow))]
pub struct CollectionItem {
    pub id: Uuid,
    pub name: String,
    pub description: Option<String>,
    pub recipes: i64,
}

#[derive(Clone, PartialEq, Serialize, Deserialize)]
#[cfg_attr(feature = "server", derive(sqlx::FromRow))]
pub struct CommentItem {
    pub photo_urls: Vec<String>,
    pub id: i64,
    pub title: String,
    pub recipe_id: Uuid,
    pub version_number: i32,
    pub body: String,
    pub parent_id: Option<i64>,
    pub moderation_hidden: bool,
    pub case_id: Option<i64>,
    pub case_active: bool,
    pub reported: bool,
    pub created_at: DateTime<Utc>,
}

#[derive(Clone, PartialEq, Serialize, Deserialize)]
pub enum Activity {
    Recipes(Vec<RecipeItem>),
    Collections(Vec<CollectionItem>),
    Comments(Vec<CommentItem>),
    History,
}

#[cfg(feature = "server")]
fn db_error(error: sqlx::Error) -> ServerFnError {
    tracing::error!(%error, "Moderator user directory query failed");
    ServerFnError::new("Unable to load the user directory")
}

#[server]
pub async fn find_users(
    expected: Option<Uuid>,
    text: String,
    page: u32,
) -> Result<Vec<Profile>, ServerFnError> {
    let actor = super::moderation::moderator(expected).await?;
    crate::security::enforce_request_budget(Some(actor), crate::security::RequestClass::Search)
        .map_err(|_| ServerFnError::new("Too many search requests"))?;
    let term = text.trim().strip_prefix('@').unwrap_or(text.trim()).trim();
    if term.is_empty() || term.chars().count() > 100 {
        return Err(ServerFnError::new("Enter a name of 1 to 100 characters"));
    }
    super::search::database_budget(crate::db::admin_directory_search::search_users(
        &crate::db::get_pool(),
        term,
        page,
    ))
    .await
}

#[server]
pub async fn account_activity(
    expected: Option<Uuid>,
    id: Uuid,
    section: Section,
    page: u32,
) -> Result<Option<(Profile, Activity)>, ServerFnError> {
    super::moderation::moderator(expected).await?;
    load_activity(&crate::db::get_pool(), id, section, page).await
}

#[cfg(feature = "server")]
async fn load_activity(
    pool: &sqlx::PgPool,
    id: Uuid,
    section: Section,
    page: u32,
) -> Result<Option<(Profile, Activity)>, ServerFnError> {
    let avatar = crate::db::managed_avatar_url_projection("u");
    let profile = sqlx::query_as(&format!("SELECT u.id, u.username, u.display_name, u.bio, {avatar} AS avatar_url FROM users u WHERE u.id=$1"))
        .bind(id).fetch_optional(pool).await.map_err(db_error)?;
    let Some(profile) = profile else {
        return Ok(None);
    };
    let offset = i64::from(page) * super::moderation::PAGE_SIZE as i64;
    let items = match section {
        // History uses the shared timeline endpoint and its own cursor.
        Section::History => Activity::History,
        Section::Recipes => Activity::Recipes(sqlx::query_as(
            "WITH authored AS (
                SELECT r.id, r.title, r.created_at AS date,
                  (SELECT max(rr.id) FROM recipe_report_versions v JOIN recipe_reports rr ON rr.evidence_id=v.id
                   WHERE v.recipe_id=r.id) AS report_id
                FROM recipes r WHERE r.user_id=$1 AND r.visibility='public'
                UNION ALL
                SELECT NULL, COALESCE(v.snapshot->>'title','Reported recipe'), max(rr.reported_at), max(rr.id)
                FROM recipe_report_versions v JOIN recipe_reports rr ON rr.evidence_id=v.id
                WHERE v.author_id=$1 AND NOT EXISTS
                  (SELECT 1 FROM recipes r WHERE r.id=v.recipe_id AND r.visibility='public')
                GROUP BY v.id)
             SELECT * FROM authored ORDER BY date DESC, id, report_id DESC LIMIT 21 OFFSET $2")
            .bind(id).bind(offset).fetch_all(pool).await.map_err(db_error)?),
        Section::Collections => Activity::Collections(sqlx::query_as(
            "SELECT c.id,c.name,c.description,
               (SELECT count(*) FROM collection_recipes cr JOIN recipes r ON r.id=cr.recipe_id
                WHERE cr.collection_id=c.id AND r.visibility='public') AS recipes
             FROM collections c WHERE c.owner_id=$1 AND c.visibility='public'
             ORDER BY c.created_at DESC,c.id LIMIT 21 OFFSET $2")
            .bind(id).bind(offset).fetch_all(pool).await.map_err(db_error)?),
        Section::Comments => Activity::Comments(sqlx::query_as(
            "SELECT m.id,r.title,m.recipe_id,m.version_number,m.body,
               ARRAY(SELECT a.full_url FROM comment_media_refs f JOIN media_assets a ON a.id=f.asset_id
                   WHERE f.comment_id=m.id ORDER BY f.position) AS photo_urls, m.parent_id,m.moderation_hidden,
                    c.case_id, c.case_active, c.reported,m.created_at
             FROM recipe_comments m JOIN recipes r ON r.id=m.recipe_id
             CROSS JOIN LATERAL (SELECT max(c.id) FILTER (WHERE c.queued_at IS NOT NULL) AS case_id,
                 count(*) FILTER (WHERE c.queued_at IS NOT NULL AND c.resolved_at IS NULL)>0 AS case_active,
                 count(*)>0 AS reported FROM comment_review_cases c WHERE c.comment_id=m.id) c
             WHERE m.author_id=$1 AND m.body IS NOT NULL AND r.visibility='public'
             ORDER BY m.created_at DESC,m.id DESC LIMIT 21 OFFSET $2")
            .bind(id).bind(offset).fetch_all(pool).await.map_err(db_error)?),
    };
    Ok(Some((profile, items)))
}

#[derive(Clone, PartialEq, Serialize, Deserialize)]
#[cfg_attr(feature = "server", derive(sqlx::FromRow))]
pub struct ThreadEntry {
    pub photo_urls: Vec<String>,
    pub id: i64,
    pub case_id: Option<i64>,
    pub case_active: bool,
    pub parent_id: Option<i64>,
    pub username: Option<String>,
    pub body: Option<String>,
    pub moderation_hidden: bool,
}

#[server]
pub async fn comment_context(
    expected: Option<Uuid>,
    author: Option<Uuid>,
    comment: i64,
) -> Result<Vec<ThreadEntry>, ServerFnError> {
    super::moderation::moderator(expected).await?;
    load_thread(&crate::db::get_pool(), author, comment).await
}

// Comment bodies are limited to 2,000 characters in the database.
#[cfg(feature = "server")]
const THREAD_CONTEXT_LIMIT: i32 = 20;

#[cfg(feature = "server")]
async fn load_thread(
    pool: &sqlx::PgPool,
    author: Option<Uuid>,
    comment: i64,
) -> Result<Vec<ThreadEntry>, ServerFnError> {
    sqlx::query_as(
        "WITH RECURSIVE thread AS (
          SELECT m.id,m.recipe_id,m.parent_id,m.author_id,m.body,m.moderation_hidden,1 AS depth
          FROM recipe_comments m JOIN recipes r ON r.id=m.recipe_id
          WHERE m.id=$1 AND ($2::uuid IS NULL OR m.author_id=$2) AND m.body IS NOT NULL AND r.visibility='public'
          UNION ALL
          SELECT p.id,p.recipe_id,p.parent_id,p.author_id,p.body,p.moderation_hidden,t.depth+1
          FROM recipe_comments p JOIN thread t ON t.parent_id=p.id AND t.recipe_id=p.recipe_id
          WHERE t.depth < $3)
        SELECT t.id,t.parent_id,u.username,t.body,
               ARRAY(SELECT a.full_url FROM comment_media_refs f JOIN media_assets a ON a.id=f.asset_id
                   WHERE f.comment_id=t.id ORDER BY f.position) AS photo_urls, t.moderation_hidden,c.id AS case_id,
               (c.id IS NOT NULL AND c.resolved_at IS NULL) AS case_active FROM thread t
        LEFT JOIN LATERAL (
            SELECT id,resolved_at FROM comment_review_cases
            WHERE comment_id=t.id AND queued_at IS NOT NULL ORDER BY id DESC LIMIT 1
        ) c ON true
        LEFT JOIN users u ON u.id=t.author_id ORDER BY t.depth DESC",
    )
    .bind(comment)
    .bind(author)
    .bind(THREAD_CONTEXT_LIMIT)
    .fetch_all(pool)
    .await
    .map_err(db_error)
}

#[cfg(all(test, feature = "server"))]
mod tests {
    use super::*;
    use crate::test_utils::{insert_test_user, setup_test_db};

    #[tokio::test]
    async fn admin_thread_context_keeps_the_nearest_entries_and_marks_an_omitted_parent() {
        let (_db, pool) = setup_test_db().await;
        let cook = insert_test_user(&pool).await.id;
        let recipe = crate::test_utils::insert_test_recipe(&pool, cook, "public").await;
        sqlx::query("INSERT INTO recipe_versions(recipe_id,version_number,snapshot) VALUES ($1,1,'{}') ON CONFLICT DO NOTHING")
            .bind(recipe.id).execute(&pool).await.unwrap();
        let limit = i64::from(THREAD_CONTEXT_LIMIT);
        sqlx::query(
            "INSERT INTO recipe_comments(id,request_id,recipe_id,version_number,author_id,body,parent_id)
             SELECT i,gen_random_uuid(),$1,1,$2,repeat('x',2000),nullif(i-1,0)
             FROM generate_series(1::bigint,$3) i",
        )
        .bind(recipe.id)
        .bind(cook)
        .bind(limit + 3)
        .execute(&pool)
        .await
        .unwrap();

        for selected in [limit, limit + 3] {
            let rows = load_thread(&pool, Some(cook), selected).await.unwrap();
            let first = selected - limit + 1;
            assert_eq!(
                rows.iter().map(|row| row.id).collect::<Vec<_>>(),
                (first..=selected).collect::<Vec<_>>()
            );
            assert_eq!(rows[0].parent_id, (first > 1).then_some(first - 1));
            assert_eq!(rows.last().unwrap().body.as_deref().unwrap().len(), 2000);
        }
    }

    #[tokio::test]
    async fn admin_account_activity_respects_visibility_and_keeps_report_evidence() {
        let (_db, pool) = setup_test_db().await;
        let cook = insert_test_user(&pool).await.id;
        let other = insert_test_user(&pool).await.id;
        let recipe: Uuid = sqlx::query_scalar(
            "INSERT INTO recipes(user_id,title,visibility) VALUES($1,'Soup','public') RETURNING id",
        )
        .bind(cook)
        .fetch_one(&pool)
        .await
        .unwrap();
        sqlx::query(
            "INSERT INTO recipe_versions(recipe_id,version_number,snapshot) VALUES ($1,1,'{}')",
        )
        .bind(recipe)
        .execute(&pool)
        .await
        .unwrap();
        let root: i64 = sqlx::query_scalar(
            "INSERT INTO recipe_comments(request_id,recipe_id,version_number,author_id,body)
            VALUES(gen_random_uuid(),$1,1,$2,'Question') RETURNING id",
        )
        .bind(recipe)
        .bind(other)
        .fetch_one(&pool)
        .await
        .unwrap();
        let reply:i64=sqlx::query_scalar("INSERT INTO recipe_comments(request_id,recipe_id,version_number,author_id,body,parent_id,moderation_hidden)
            VALUES(gen_random_uuid(),$1,1,$2,'Reply',$3,true) RETURNING id")
            .bind(recipe).bind(cook).bind(root).fetch_one(&pool).await.unwrap();
        let activity = |section| load_activity(&pool, cook, section, 0);
        let (_, Activity::Comments(comments)) = activity(Section::Comments).await.unwrap().unwrap()
        else {
            panic!()
        };
        assert_eq!(comments.len(), 1);
        assert!(comments[0].moderation_hidden);
        assert_eq!(comments[0].parent_id, Some(root));
        let thread = load_thread(&pool, Some(cook), reply).await.unwrap();
        assert_eq!(
            thread.iter().map(|c| c.id).collect::<Vec<_>>(),
            [root, reply]
        );
        assert!(load_thread(&pool, Some(other), reply)
            .await
            .unwrap()
            .is_empty());
        sqlx::query("INSERT INTO collections(owner_id,name,visibility) VALUES($1,'Public','public'),($1,'Private','private'),($2,'Other','public')")
            .bind(cook).bind(other).execute(&pool).await.unwrap();
        let (_, Activity::Collections(collections)) =
            activity(Section::Collections).await.unwrap().unwrap()
        else {
            panic!()
        };
        assert_eq!(collections.len(), 1);
        assert_eq!(collections[0].name, "Public");
        let evidence: i64 = sqlx::query_scalar(
            "INSERT INTO recipe_report_versions(recipe_id,author_id,version_number,snapshot)
            VALUES($1,$2,1,'{\"title\":\"Reported soup\"}') RETURNING id",
        )
        .bind(recipe)
        .bind(cook)
        .fetch_one(&pool)
        .await
        .unwrap();
        let report:i64=sqlx::query_scalar("INSERT INTO recipe_reports(evidence_id,reporter_id,reason) VALUES($1,$2,'Reported') RETURNING id")
            .bind(evidence).bind(other).fetch_one(&pool).await.unwrap();
        let (_, Activity::Recipes(recipes)) = activity(Section::Recipes).await.unwrap().unwrap()
        else {
            panic!()
        };
        assert_eq!(recipes[0].id, Some(recipe));
        assert_eq!(recipes[0].report_id, Some(report));
        sqlx::query("UPDATE recipes SET visibility='private',title='Private revision' WHERE id=$1")
            .bind(recipe)
            .execute(&pool)
            .await
            .unwrap();
        let (_, Activity::Recipes(recipes)) = activity(Section::Recipes).await.unwrap().unwrap()
        else {
            panic!()
        };
        assert_eq!(recipes.len(), 1);
        assert_eq!(recipes[0].id, None);
        assert_eq!(recipes[0].title, "Reported soup");
        assert_eq!(recipes[0].report_id, Some(report));
        let (_, Activity::Comments(comments)) = activity(Section::Comments).await.unwrap().unwrap()
        else {
            panic!()
        };
        assert!(comments.is_empty());
        assert!(load_thread(&pool, Some(cook), reply)
            .await
            .unwrap()
            .is_empty());
        assert!(load_activity(&pool, Uuid::nil(), Section::Recipes, 0)
            .await
            .unwrap()
            .is_none());
    }
}
