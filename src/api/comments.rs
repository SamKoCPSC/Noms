use dioxus::prelude::*;
use uuid::Uuid;

#[derive(Clone, PartialEq, serde::Serialize, serde::Deserialize)]
#[cfg_attr(feature = "server", derive(sqlx::FromRow))]
pub struct Comment {
    pub recipe_author: bool,
    pub avatar_url: Option<String>,
    pub is_attempt: bool,
    #[cfg_attr(feature = "server", sqlx(json))]
    pub photos: Vec<AttemptPhoto>,
    pub id: i64,
    pub author_id: Option<Uuid>,
    pub author: Option<String>,
    pub body: Option<String>,
    pub moderation_hidden: bool,
    pub version_number: i32,
    pub created_at: chrono::DateTime<chrono::Utc>,
    pub has_replies: bool,
    pub like_count: i64,
    pub liked_by_viewer: bool,
}

#[derive(Clone, Copy, PartialEq, serde::Serialize, serde::Deserialize)]
#[cfg_attr(feature = "server", derive(sqlx::FromRow))]
pub struct RecipeEngagement {
    pub attempts: i64,
    pub comment_threads: i64,
    pub likes: i64,
    pub liked: bool,
    pub comments: i64,
}

#[server]
pub async fn recipe_engagement(recipe: Uuid) -> Result<RecipeEngagement, ServerFnError> {
    crate::security::enforce_request_budget(None, crate::security::RequestClass::PublicDiscovery)
        .map_err(|_| ServerFnError::new("Please try again later"))?;
    let viewer = crate::auth::session::extract_user_id_from_fullstack().await;
    read_engagement(&crate::db::get_pool(), recipe, viewer).await
}

#[cfg(feature = "server")]
async fn read_engagement(
    pool: &sqlx::PgPool,
    recipe: Uuid,
    viewer: Option<Uuid>,
) -> Result<RecipeEngagement, ServerFnError> {
    sqlx::query_as(&format!(
        "SELECT {}, (SELECT count(*) FROM recipe_comments c WHERE c.recipe_id=r.id AND parent_id IS NULL
            AND NOT is_attempt AND body IS NOT NULL AND NOT moderation_hidden) AS comment_threads,
        EXISTS(SELECT 1 FROM recipe_likes WHERE recipe_id=r.id AND user_id=$2) AS liked
        FROM recipes r WHERE r.id=$1 AND r.visibility='public'",
        crate::db::recipe_count_columns("r")
    ))
    .bind(recipe)
    .bind(viewer)
    .fetch_one(pool)
    .await
    .map_err(|_| ServerFnError::new("Could not load recipe engagement"))
}

pub const MAX_ATTEMPT_PHOTOS: usize = 5;

#[derive(Clone, Debug, PartialEq, serde::Serialize, serde::Deserialize)]
pub struct AttemptPhoto {
    pub full: String,
    pub thumbnail: String,
}

#[derive(Clone, Copy, Debug, Default, PartialEq, serde::Serialize, serde::Deserialize)]
pub enum DiscussionFilter {
    #[default]
    All,
    Comments,
    Attempts,
}

#[derive(Clone, Copy, Default, PartialEq, serde::Serialize, serde::Deserialize)]
pub struct ThreadQuery {
    pub filter: DiscussionFilter,
    pub most_liked: bool,
    pub after: i64,
    pub after_likes: i64,
}

#[server]
pub async fn thread(
    recipe: Uuid,
    parent: Option<i64>,
    query: ThreadQuery,
) -> Result<Vec<Comment>, ServerFnError> {
    crate::security::enforce_request_budget(None, crate::security::RequestClass::PublicDiscovery)
        .map_err(|_| ServerFnError::new("Please try again later"))?;
    let viewer = crate::auth::session::extract_user_id_from_fullstack().await;
    thread_page(&crate::db::get_pool(), recipe, parent, query, viewer).await
}

#[cfg(all(feature = "server", test))]
pub(super) async fn read_thread(
    pool: &sqlx::PgPool,
    recipe: Uuid,
    parent: Option<i64>,
    after: i64,
    viewer: Option<Uuid>,
) -> Result<Vec<Comment>, ServerFnError> {
    thread_page(
        pool,
        recipe,
        parent,
        ThreadQuery {
            after,
            ..Default::default()
        },
        viewer,
    )
    .await
}

#[cfg(feature = "server")]
async fn thread_page(
    pool: &sqlx::PgPool,
    recipe: Uuid,
    parent: Option<i64>,
    query: ThreadQuery,
    viewer: Option<Uuid>,
) -> Result<Vec<Comment>, ServerFnError> {
    // Filters and ranking apply only to roots. Replies always read in conversation order.
    let filter = match (parent, query.filter) {
        (Some(_), _) | (_, DiscussionFilter::All) => None,
        (_, DiscussionFilter::Comments) => Some(false),
        (_, DiscussionFilter::Attempts) => Some(true),
    };
    let ranked = parent.is_none() && query.most_liked;
    let avatar = crate::db::managed_avatar_url_projection("u");
    sqlx::query_as::<_, Comment>(&format!(
        "WITH page AS (
           SELECT c.*,r.user_id AS owner_id, (SELECT count(*) FROM recipe_comment_likes l WHERE l.comment_id=c.id
             AND NOT c.moderation_hidden AND c.body IS NOT NULL) AS like_count
           FROM recipe_comments c JOIN recipes r ON r.id=c.recipe_id
           WHERE c.recipe_id=$1 AND r.visibility='public'
             AND (($2::bigint IS NULL AND c.parent_id IS NULL) OR c.parent_id=$2)
             AND ($5::boolean IS NULL OR (c.is_attempt=$5 AND NOT c.moderation_hidden AND c.body IS NOT NULL))
             AND ($3::bigint=0 OR $6 OR CASE WHEN $2 IS NULL THEN c.id<$3 ELSE c.id>$3 END)
        )
        SELECT c.id, CASE WHEN NOT c.moderation_hidden THEN c.author_id END AS author_id,
        CASE WHEN NOT c.moderation_hidden THEN u.username END AS author,
        CASE WHEN NOT c.moderation_hidden AND c.body IS NOT NULL THEN {avatar} END AS avatar_url,
        NOT c.moderation_hidden AND c.body IS NOT NULL AND COALESCE(c.author_id=c.owner_id,false) AS recipe_author,
        CASE WHEN NOT c.moderation_hidden THEN c.body END AS body,c.moderation_hidden,c.version_number,c.created_at,
        c.is_attempt AND c.body IS NOT NULL AND NOT c.moderation_hidden AS is_attempt,
        CASE WHEN c.is_attempt AND c.body IS NOT NULL AND NOT c.moderation_hidden THEN
          (SELECT COALESCE(jsonb_agg(jsonb_build_object('full',a.full_url,'thumbnail',a.thumbnail_url) ORDER BY f.position),'[]')
           FROM comment_media_refs f JOIN media_assets a ON a.id=f.asset_id WHERE f.comment_id=c.id)
          ELSE '[]'::jsonb END AS photos,
        c.like_count,
        EXISTS(SELECT 1 FROM recipe_comment_likes l WHERE l.comment_id=c.id AND NOT c.moderation_hidden AND l.user_id=$4) AS liked_by_viewer,
        EXISTS(SELECT 1 FROM recipe_comments child WHERE child.recipe_id=c.recipe_id AND child.parent_id=c.id) AS has_replies
        FROM page c LEFT JOIN users u ON u.id=c.author_id
        WHERE NOT $6 OR $3=0 OR (c.like_count,c.id)<($7,$3)
        ORDER BY CASE WHEN $6 THEN c.like_count END DESC,
                 CASE WHEN $2 IS NULL THEN c.id END DESC, c.id LIMIT 21"))
        .bind(recipe).bind(parent).bind(query.after).bind(viewer).bind(filter).bind(ranked).bind(query.after_likes)
        .fetch_all(pool).await.map_err(|_| ServerFnError::new("Could not load comments"))
}

#[derive(Clone, serde::Serialize, serde::Deserialize)]
pub enum Change {
    // No parent or arbitrary URLs: attempts are always top-level and photos are managed.
    Attempt {
        body: String,
        version: i32,
        assets: Vec<Uuid>,
        request_id: Uuid,
    },
    Publish {
        parent: Option<i64>,
        body: String,
        request_id: Uuid,
    },
    Edit {
        id: i64,
        body: String,
    },
    SetRecipeLike {
        liked: bool,
    },
    SetLike {
        id: i64,
        liked: bool,
    },
    Report {
        id: i64,
        observed_body: String,
        reason: String,
    },
    Delete {
        id: i64,
    },
}

#[server]
pub async fn change(
    expected: Option<Uuid>,
    recipe: Uuid,
    action: Change,
) -> Result<(), ServerFnError> {
    let user = crate::auth::account_binding::require_form_account(expected).await?;
    crate::security::enforce_user_request_budget(user, crate::security::RequestClass::Mutation)
        .map_err(|_| ServerFnError::new("Please try again later"))?;
    apply(&crate::db::get_pool(), user, recipe, action).await
}

#[cfg(feature = "server")]
pub(crate) async fn apply(
    pool: &sqlx::PgPool,
    user: Uuid,
    recipe: Uuid,
    action: Change,
) -> Result<(), ServerFnError> {
    let failure = |_| ServerFnError::new("Comment could not be saved");
    let mut tx = pool.begin().await.map_err(failure)?;
    if matches!(action, Change::Publish { .. } | Change::Attempt { .. }) {
        super::commenting_restrictions::require_posting_access(&mut tx, user).await?;
    }
    // Serialize visibility, publication and deletion with changes to this thread.
    let (recipe_owner, recipe_title): (Uuid, String) = sqlx::query_as(
        "SELECT user_id, title FROM recipes WHERE id=$1 AND visibility='public' FOR UPDATE",
    )
    .bind(recipe)
    .fetch_one(&mut *tx)
    .await
    .map_err(failure)?;
    let validate = |body: String| {
        let body = body.trim().to_owned();
        if body.is_empty() || body.chars().count() > 2000 {
            Err(ServerFnError::new("Use 1 to 2000 characters"))
        } else {
            Ok(body)
        }
    };
    let recipe_url = format!("/recipes/{recipe}");
    match action {
        Change::Attempt {
            body,
            version,
            assets,
            request_id,
        } => {
            if assets.len() > MAX_ATTEMPT_PHOTOS {
                return Err(ServerFnError::new("Use at most five photos"));
            }
            let body_text = validate(body)?;
            // The composite FK checks the chosen version belongs to this recipe.
            let id: Option<i64> = sqlx::query_scalar(
                "INSERT INTO recipe_comments(recipe_id,version_number,author_id,body,request_id,is_attempt)
                 VALUES($1,$2,$3,$4,$5,true) ON CONFLICT (author_id,request_id) DO NOTHING RETURNING id")
                .bind(recipe).bind(version).bind(user).bind(&body_text).bind(request_id)
                .fetch_optional(&mut *tx).await.map_err(failure)?;
            if let Some(id) = id {
                attach_attempt_photos(&mut tx, user, id, &assets).await?;
                let title = format!("Shared a cooking attempt on {recipe_title}");
                let url = format!("{recipe_url}#comment-{id}");
                let dedupe = format!("attempt:{id}");
                crate::db::notifications::create_notification_in_tx(
                    &mut tx,
                    crate::db::notifications::NewNotification::new(
                        recipe_owner,
                        crate::notifications::NotificationKind::CookingAttempt,
                        &title,
                    )
                    .actor(user)
                    .body(&body_text)
                    .target_url(&url)
                    .recipe(recipe)
                    .comment(id)
                    .dedupe(&dedupe),
                )
                .await
                .map_err(failure)?;
            }
        }
        Change::Publish {
            parent,
            body,
            request_id,
        } => {
            let body_text = validate(body)?;
            let id: Option<i64> = sqlx::query_scalar(
                "INSERT INTO recipe_comments(recipe_id,version_number,parent_id,author_id,body,request_id)
                SELECT $1,max(version_number),$2,$3,$4,$5 FROM recipe_versions WHERE recipe_id=$1
                ON CONFLICT (author_id,request_id) DO NOTHING RETURNING id",
            )
            .bind(recipe)
            .bind(parent)
            .bind(user)
            .bind(&body_text)
            .bind(request_id)
            .fetch_optional(&mut *tx)
            .await
            .map_err(failure)?;
            if let Some(id) = id {
                let url = format!("{recipe_url}#comment-{id}");
                let mut notified_parent_owner: Option<Uuid> = None;
                if let Some(parent_id) = parent {
                    let parent_author: Option<Uuid> = sqlx::query_scalar(
                        "SELECT author_id FROM recipe_comments WHERE id=$1 AND recipe_id=$2",
                    )
                    .bind(parent_id)
                    .bind(recipe)
                    .fetch_optional(&mut *tx)
                    .await
                    .map_err(failure)?
                    .flatten();
                    if let Some(parent_author) = parent_author {
                        notified_parent_owner = Some(parent_author);
                        let title = format!("Replied to your comment on {recipe_title}");
                        let dedupe = format!("reply:{id}:{parent_author}");
                        crate::db::notifications::create_notification_in_tx(
                            &mut tx,
                            crate::db::notifications::NewNotification::new(
                                parent_author,
                                crate::notifications::NotificationKind::CommentReply,
                                &title,
                            )
                            .actor(user)
                            .body(&body_text)
                            .target_url(&url)
                            .recipe(recipe)
                            .comment(id)
                            .dedupe(&dedupe),
                        )
                        .await
                        .map_err(failure)?;
                    }
                }
                if notified_parent_owner != Some(recipe_owner) {
                    let title = format!("Commented on {recipe_title}");
                    let dedupe = format!("comment:{id}:{recipe_owner}");
                    crate::db::notifications::create_notification_in_tx(
                        &mut tx,
                        crate::db::notifications::NewNotification::new(
                            recipe_owner,
                            crate::notifications::NotificationKind::RecipeComment,
                            &title,
                        )
                        .actor(user)
                        .body(&body_text)
                        .target_url(&url)
                        .recipe(recipe)
                        .comment(id)
                        .dedupe(&dedupe),
                    )
                    .await
                    .map_err(failure)?;
                }
            }
        }
        Change::Edit { id, body } => {
            sqlx::query("UPDATE recipe_comments SET body=$4 WHERE NOT moderation_hidden AND recipe_id=$1 AND id=$2 AND author_id=$3 RETURNING id")
                .bind(recipe).bind(id).bind(user).bind(validate(body)?).fetch_one(&mut *tx).await.map_err(failure)?;
        }
        Change::SetRecipeLike { liked } => {
            let query = if liked {
                "INSERT INTO recipe_likes (recipe_id,user_id) VALUES ($1,$2) ON CONFLICT DO NOTHING"
            } else {
                "DELETE FROM recipe_likes WHERE recipe_id=$1 AND user_id=$2"
            };
            let res = sqlx::query(query)
                .bind(recipe)
                .bind(user)
                .execute(&mut *tx)
                .await
                .map_err(failure)?;
            if liked && res.rows_affected() > 0 {
                let title = format!("Liked {recipe_title}");
                let dedupe = format!("recipe_like:{recipe}:{user}");
                crate::db::notifications::create_notification_in_tx(
                    &mut tx,
                    crate::db::notifications::NewNotification::new(
                        recipe_owner,
                        crate::notifications::NotificationKind::RecipeLike,
                        &title,
                    )
                    .actor(user)
                    .target_url(&recipe_url)
                    .recipe(recipe)
                    .dedupe(&dedupe),
                )
                .await
                .map_err(failure)?;
            }
        }
        Change::SetLike { id, liked } => {
            let comment_author: Option<Uuid> = sqlx::query_scalar(
                "SELECT author_id FROM recipe_comments WHERE id=$1 AND recipe_id=$2 AND body IS NOT NULL AND NOT moderation_hidden",
            )
            .bind(id)
            .bind(recipe)
            .fetch_one(&mut *tx)
            .await
            .map_err(failure)?;
            let query = if liked {
                "INSERT INTO recipe_comment_likes (comment_id,user_id) VALUES ($1,$2) ON CONFLICT DO NOTHING"
            } else {
                "DELETE FROM recipe_comment_likes WHERE comment_id=$1 AND user_id=$2"
            };
            let res = sqlx::query(query)
                .bind(id)
                .bind(user)
                .execute(&mut *tx)
                .await
                .map_err(failure)?;
            if liked && res.rows_affected() > 0 {
                if let Some(comment_author) = comment_author {
                    let title = format!("Liked your comment on {recipe_title}");
                    let url = format!("{recipe_url}#comment-{id}");
                    let dedupe = format!("comment_like:{id}:{user}");
                    crate::db::notifications::create_notification_in_tx(
                        &mut tx,
                        crate::db::notifications::NewNotification::new(
                            comment_author,
                            crate::notifications::NotificationKind::CommentLike,
                            &title,
                        )
                        .actor(user)
                        .target_url(&url)
                        .recipe(recipe)
                        .comment(id)
                        .dedupe(&dedupe),
                    )
                    .await
                    .map_err(failure)?;
                }
            }
        }
        Change::Report {
            id,
            observed_body,
            reason,
        } => {
            let reason = reason.trim();
            if reason.is_empty() || reason.chars().count() > 500 {
                return Err(ServerFnError::new(
                    "Use 1 to 500 characters for your report",
                ));
            }
            let threshold: i64 = std::env::var("COMMENT_REPORT_THRESHOLD")
                .ok()
                .and_then(|value| value.parse().ok())
                .filter(|n| *n > 0)
                .unwrap_or(3);
            // The recipe lock above serializes submissions with edits, deletes and other reports.
            let (version, author_id): (i32, Option<Uuid>) = sqlx::query_as(
                "SELECT version_number, author_id FROM recipe_comments
                 WHERE recipe_id=$1 AND id=$2 AND body=$3 AND NOT moderation_hidden",
            )
            .bind(recipe)
            .bind(id)
            .bind(&observed_body)
            .fetch_optional(&mut *tx)
            .await
            .map_err(failure)?
            .ok_or_else(|| ServerFnError::new("Comment changed or unavailable"))?;
            let case_id = super::moderation::active_comment_case(&mut tx, recipe, id)
                .await
                .map_err(failure)?;
            let inserted = sqlx::query("INSERT INTO comment_reports (case_id,reporter_id,reason,reported_body,recipe_version,reported_author_id)
                         VALUES ($1,$2,$3,$4,$5,$6) ON CONFLICT (case_id,reporter_id) DO NOTHING")
                .bind(case_id).bind(user).bind(reason).bind(observed_body).bind(version).bind(author_id)
                .execute(&mut *tx).await.map_err(failure)?;
            if inserted.rows_affected() > 0 {
                sqlx::query("UPDATE comment_review_cases SET revision=revision+1 WHERE id=$1")
                    .bind(case_id)
                    .execute(&mut *tx)
                    .await
                    .map_err(failure)?;
            }
            sqlx::query(
                "UPDATE comment_review_cases SET queued_at=now(), status='queued'
                         WHERE id=$1 AND queued_at IS NULL
                         AND (SELECT count(*) FROM comment_reports WHERE case_id=$1) >= $2",
            )
            .bind(case_id)
            .bind(threshold)
            .execute(&mut *tx)
            .await
            .map_err(failure)?;
        }
        Change::Delete { id } => {
            sqlx::query("UPDATE recipe_comments SET body=NULL,author_id=NULL WHERE recipe_id=$1 AND id=$2 AND author_id=$3 RETURNING id")
                .bind(recipe).bind(id).bind(user).fetch_one(&mut *tx).await.map_err(failure)?;
            sqlx::query("DELETE FROM comment_media_refs WHERE comment_id=$1")
                .bind(id)
                .execute(&mut *tx)
                .await
                .map_err(failure)?;
            sqlx::query("DELETE FROM recipe_comment_likes WHERE comment_id=$1")
                .bind(id)
                .execute(&mut *tx)
                .await
                .map_err(failure)?;
            let mut candidate = Some(id);
            while let Some(id) = candidate {
                candidate = sqlx::query_scalar::<_, Option<i64>>("DELETE FROM recipe_comments c WHERE c.recipe_id=$1 AND c.id=$2 AND c.body IS NULL
                    AND NOT EXISTS(SELECT 1 FROM recipe_comments child WHERE child.recipe_id=$1 AND child.parent_id=c.id) RETURNING parent_id")
                    .bind(recipe).bind(id).fetch_optional(&mut *tx).await.map_err(failure)?.flatten();
            }
        }
    }
    tx.commit().await.map_err(failure)
}

#[cfg(feature = "server")]
async fn attach_attempt_photos(
    tx: &mut sqlx::Transaction<'_, sqlx::Postgres>,
    actor: Uuid,
    id: i64,
    assets: &[Uuid],
) -> Result<(), ServerFnError> {
    if assets.is_empty() {
        return Ok(());
    }
    let failure = |_| ServerFnError::new("Could not attach photos");
    // Same lock order as recipe uploads. Cleanup can't claim these assets before commit.
    let locked: Vec<Uuid> = sqlx::query_scalar(
        "SELECT id FROM media_assets WHERE id=ANY($1) AND uploader_id=$2 AND purpose='recipe'
         AND (lifecycle='retained' OR (lifecycle='uncommitted' AND expires_at>clock_timestamp()))
         ORDER BY id FOR UPDATE",
    )
    .bind(assets)
    .bind(actor)
    .fetch_all(&mut **tx)
    .await
    .map_err(failure)?;
    if locked.len() != assets.len() {
        return Err(ServerFnError::new("Photo missing, repeated or unavailable"));
    }
    sqlx::query("INSERT INTO comment_media_refs(comment_id,asset_id,position)
        SELECT $1,asset_id,position FROM unnest($2::uuid[]) WITH ORDINALITY AS photos(asset_id,position)")
        .bind(id).bind(assets).execute(&mut **tx).await.map_err(failure)?;
    sqlx::query(
        "UPDATE media_assets SET lifecycle='retained', retained_at=now()
        WHERE id=ANY($1) AND lifecycle='uncommitted'",
    )
    .bind(assets)
    .execute(&mut **tx)
    .await
    .map_err(failure)?;
    Ok(())
}

#[cfg(all(test, feature = "server"))]
mod tests {
    use super::*;

    #[tokio::test]
    async fn recipe_discussion_reports_queue_once_and_preserve_evidence() {
        let (_db, pool) = crate::test_utils::setup_test_db().await;
        let users: Vec<Uuid> = sqlx::query_scalar(
            "INSERT INTO users(username,display_name,email)
             SELECT 'cook'||n,'Cook '||n,n||'@example.test' FROM generate_series(1,3) n RETURNING id")
            .fetch_all(&pool).await.unwrap();
        let recipe: Uuid = sqlx::query_scalar(
            "INSERT INTO recipes(user_id,title,visibility) VALUES ($1,'Soup','public') RETURNING id")
            .bind(users[0]).fetch_one(&pool).await.unwrap();
        sqlx::query(
            "INSERT INTO recipe_versions(recipe_id,version_number,snapshot) VALUES ($1,1,'{}')",
        )
        .bind(recipe)
        .execute(&pool)
        .await
        .unwrap();
        let publish = |parent| Change::Publish {
            parent,
            body: "Original".into(),
            request_id: Uuid::new_v4(),
        };
        apply(&pool, users[0], recipe, publish(None)).await.unwrap();
        let root = read_thread(&pool, recipe, None, 0, None)
            .await
            .unwrap()
            .remove(0);
        apply(&pool, users[1], recipe, publish(Some(root.id)))
            .await
            .unwrap();
        let reply = read_thread(&pool, recipe, Some(root.id), 0, None)
            .await
            .unwrap()
            .remove(0);
        let report = |user, reason: &str, body: &str| {
            apply(
                &pool,
                user,
                recipe,
                Change::Report {
                    id: reply.id,
                    observed_body: body.to_owned(),
                    reason: reason.to_owned(),
                },
            )
        };
        let counts = || {
            sqlx::query_as::<_,(i64,i64)>(
            "SELECT (SELECT count(*) FROM comment_reports), count(*) FROM comment_review_cases WHERE queued_at IS NOT NULL").fetch_one(&pool)
        };
        assert!(report(users[0], "  ", "Original").await.is_err());
        assert!(report(users[0], "Spam", "Stale").await.is_err());
        report(users[0], "Spam", "Original").await.unwrap();
        report(users[0], "Retry", "Original").await.unwrap();
        report(users[1], "Spam", "Original").await.unwrap();
        let status = || {
            sqlx::query_scalar::<_, String>(
                "SELECT status::text FROM comment_review_cases WHERE resolved_at IS NULL",
            )
            .fetch_one(&pool)
        };
        assert_eq!(status().await.unwrap(), "collecting");
        assert_eq!(counts().await.unwrap(), (2, 0));
        tokio::try_join!(
            report(users[2], "Spam", "Original"),
            report(users[2], "Retry", "Original")
        )
        .unwrap();
        assert_eq!(status().await.unwrap(), "queued");
        assert_eq!(counts().await.unwrap(), (3, 1));
        assert_eq!(
            read_thread(&pool, recipe, Some(root.id), 0, None)
                .await
                .unwrap()[0]
                .body,
            reply.body
        );
        sqlx::query("UPDATE comment_review_cases SET resolved_at=now()")
            .execute(&pool)
            .await
            .unwrap();
        report(users[0], "New cycle", "Original").await.unwrap();
        assert_eq!(counts().await.unwrap(), (4, 1));
        sqlx::query("UPDATE recipes SET visibility='private' WHERE id=$1")
            .bind(recipe)
            .execute(&pool)
            .await
            .unwrap();
        assert!(report(users[1], "Private", "Original").await.is_err());
        sqlx::query("UPDATE recipes SET visibility='public' WHERE id=$1")
            .bind(recipe)
            .execute(&pool)
            .await
            .unwrap();
        apply(&pool, users[1], recipe, Change::Delete { id: reply.id })
            .await
            .unwrap();
        assert!(report(users[1], "Deleted", "Original").await.is_err());
        let retained: i64 = sqlx::query_scalar("SELECT count(*) FROM comment_reports WHERE reported_body='Original' AND recipe_version=1 AND reported_author_id=$1")
            .bind(users[1]).fetch_one(&pool).await.unwrap();
        assert_eq!(retained, 4);
        sqlx::query("DELETE FROM users WHERE id=$1")
            .bind(users[1])
            .execute(&pool)
            .await
            .unwrap();
        let anonymized: i64 = sqlx::query_scalar(
            "SELECT count(*) FROM comment_reports WHERE reported_author_id IS NULL",
        )
        .fetch_one(&pool)
        .await
        .unwrap();
        assert_eq!(anonymized, 4);
    }

    #[tokio::test]
    async fn nested_recipe_discussion_lifecycle() {
        let (_db, pool) = crate::test_utils::setup_test_db().await;
        let user: Uuid = sqlx::query_scalar("INSERT INTO users(username,display_name,email) VALUES ('cook','Cook','cook@example.test') RETURNING id").fetch_one(&pool).await.unwrap();
        let recipe: Uuid = sqlx::query_scalar(
            "INSERT INTO recipes(user_id,title,visibility) VALUES($1,'Soup','public') RETURNING id",
        )
        .bind(user)
        .fetch_one(&pool)
        .await
        .unwrap();
        let version =
            "INSERT INTO recipe_versions(recipe_id,version_number,snapshot) VALUES($1,$2,'{}')";
        sqlx::query(version)
            .bind(recipe)
            .bind(2)
            .execute(&pool)
            .await
            .unwrap();
        let publish = |parent| Change::Publish {
            request_id: Uuid::new_v4(),
            parent,
            body: "Cooking note".into(),
        };
        let summary = |viewer| read_engagement(&pool, recipe, viewer);
        let like_recipe =
            |actor, liked| apply(&pool, actor, recipe, Change::SetRecipeLike { liked });
        assert_eq!(summary(None).await.unwrap().comments, 0);
        tokio::try_join!(like_recipe(user, true), like_recipe(user, true)).unwrap();
        apply(&pool, user, recipe, publish(None)).await.unwrap();
        let root = read_thread(&pool, recipe, None, 0, None)
            .await
            .unwrap()
            .remove(0);
        assert_eq!(root.version_number, 2);
        sqlx::query(version)
            .bind(recipe)
            .bind(3)
            .execute(&pool)
            .await
            .unwrap();
        apply(&pool, user, recipe, publish(Some(root.id)))
            .await
            .unwrap();
        let reply = read_thread(&pool, recipe, Some(root.id), 0, None)
            .await
            .unwrap()
            .remove(0);
        assert_eq!(reply.version_number, 3);
        let other: Uuid = sqlx::query_scalar("INSERT INTO users(username,display_name,email) VALUES ('reader','Reader','reader@example.test') RETURNING id").fetch_one(&pool).await.unwrap();
        let current = summary(Some(user)).await.unwrap();
        assert_eq!(
            (current.likes, current.liked, current.comments),
            (1, true, 2)
        );
        like_recipe(other, true).await.unwrap();
        let public = summary(None).await.unwrap();
        assert_eq!((public.likes, public.liked), (2, false));
        like_recipe(user, false).await.unwrap();
        like_recipe(user, false).await.unwrap();
        let current = summary(Some(user)).await.unwrap();
        assert_eq!((current.likes, current.liked), (1, false));
        sqlx::query("UPDATE recipe_comments SET moderation_hidden=true WHERE id=$1")
            .bind(root.id)
            .execute(&pool)
            .await
            .unwrap();
        assert_eq!(summary(None).await.unwrap().comments, 1);
        sqlx::query("UPDATE recipe_comments SET moderation_hidden=false WHERE id=$1")
            .bind(root.id)
            .execute(&pool)
            .await
            .unwrap();
        assert_eq!(summary(None).await.unwrap().comments, 2);
        let cards = crate::db::get_public_recipes_paginated(&pool, 10, 0)
            .await
            .unwrap();
        let owner_recipes = crate::db::get_recipes_by_owner_paginated(&pool, user, 10, 0)
            .await
            .unwrap();
        for counts in [cards[0].engagement, owner_recipes[0].engagement] {
            assert_eq!(
                counts,
                Some(crate::types::RecipeCounts {
                    likes: 1,
                    comments: 2,
                    attempts: 0
                })
            );
        }
        let set_like =
            |actor, id, liked| apply(&pool, actor, recipe, Change::SetLike { id, liked });
        tokio::try_join!(
            set_like(user, reply.id, true),
            set_like(other, reply.id, true),
            set_like(user, reply.id, true)
        )
        .unwrap();
        for viewer in [None, Some(user), Some(other)] {
            let rows = read_thread(&pool, recipe, Some(root.id), 0, viewer)
                .await
                .unwrap();
            assert_eq!(rows[0].like_count, 2);
            assert_eq!(rows[0].liked_by_viewer, viewer.is_some());
        }
        set_like(user, reply.id, false).await.unwrap();
        set_like(user, reply.id, false).await.unwrap();
        let rows = read_thread(&pool, recipe, Some(root.id), 0, Some(user))
            .await
            .unwrap();
        assert_eq!(rows[0].like_count, 1);
        assert!(!rows[0].liked_by_viewer);
        set_like(other, root.id, true).await.unwrap();

        apply(&pool, user, recipe, publish(Some(reply.id)))
            .await
            .unwrap();
        assert!(apply(
            &pool,
            Uuid::new_v4(),
            recipe,
            Change::Delete { id: root.id }
        )
        .await
        .is_err());
        apply(
            &pool,
            user,
            recipe,
            Change::Edit {
                id: root.id,
                body: "New note".into(),
            },
        )
        .await
        .unwrap();
        assert_eq!(
            read_thread(&pool, recipe, None, 0, None).await.unwrap()[0].version_number,
            2
        );
        apply(&pool, user, recipe, Change::Delete { id: root.id })
            .await
            .unwrap();
        let deleted = read_thread(&pool, recipe, None, 0, None)
            .await
            .unwrap()
            .remove(0);
        assert_eq!(deleted.like_count, 0);
        assert!(set_like(other, root.id, true).await.is_err());
        assert!(deleted.body.is_none() && deleted.author_id.is_none() && deleted.has_replies);
        let leaf = read_thread(&pool, recipe, Some(reply.id), 0, None)
            .await
            .unwrap()
            .remove(0);
        apply(&pool, user, recipe, Change::Delete { id: leaf.id })
            .await
            .unwrap();
        assert!(read_thread(&pool, recipe, Some(reply.id), 0, None)
            .await
            .unwrap()
            .is_empty());
        assert_eq!(summary(None).await.unwrap().comments, 1);
        sqlx::query("UPDATE recipes SET visibility='private' WHERE id=$1")
            .bind(recipe)
            .execute(&pool)
            .await
            .unwrap();
        assert!(read_thread(&pool, recipe, Some(root.id), 0, None)
            .await
            .unwrap()
            .is_empty());
        assert!(summary(Some(user)).await.is_err());
        assert!(like_recipe(other, false).await.is_err());
        assert!(set_like(other, reply.id, false).await.is_err());
        assert!(apply(&pool, user, recipe, publish(None)).await.is_err());
    }
}

#[cfg(all(test, feature = "server"))]
mod attempt_tests {
    use super::*;
    use crate::db::{claim_media_cleanup, MediaDiscardDecision};

    async fn fixture(pool: &sqlx::PgPool) -> (Uuid, Uuid, Uuid, Vec<Uuid>) {
        let users:Vec<Uuid>=sqlx::query_scalar(
            "INSERT INTO users(username,display_name,email) SELECT 'user'||n,'Cook '||n,n||'@example.test' FROM generate_series(1,2) n RETURNING id")
            .fetch_all(pool).await.unwrap();
        let recipe=sqlx::query_scalar("INSERT INTO recipes(user_id,title,visibility) VALUES($1,'Cookies','public') RETURNING id")
            .bind(users[0]).fetch_one(pool).await.unwrap();
        sqlx::query("INSERT INTO recipe_versions(recipe_id,version_number,snapshot) VALUES($1,1,'{}'),($1,2,'{}')")
            .bind(recipe).execute(pool).await.unwrap();
        let assets=sqlx::query_scalar("INSERT INTO media_assets(id,uploader_id,purpose,full_url,thumbnail_url,full_key,thumbnail_key,capability_digest,expires_at)
            SELECT gen_random_uuid(),$1,'recipe','full'||n,'thumb'||n,'f'||n,'t'||n,gen_random_bytes(32),now()+interval '1 day'
            FROM generate_series(1,6) n RETURNING id")
            .bind(users[0]).fetch_all(pool).await.unwrap();
        (recipe, users[0], users[1], assets)
    }

    fn attempt(assets: Vec<Uuid>, version: i32) -> Change {
        Change::Attempt {
            body: "My batch".into(),
            version,
            assets,
            request_id: Uuid::new_v4(),
        }
    }

    #[tokio::test]
    async fn attempts_enforce_version_access_ownership_and_photo_limits_atomically() {
        let (_db, pool) = crate::test_utils::setup_test_db().await;
        let (recipe, cook, other, assets) = fixture(&pool).await;
        let publish = |user, ids, version| apply(&pool, user, recipe, attempt(ids, version));
        assert!(publish(cook, vec![], 3).await.is_err());
        assert!(publish(cook, assets.clone(), 1).await.is_err());
        assert!(publish(other, vec![assets[0]], 1).await.is_err());
        assert!(publish(cook, vec![assets[0], assets[0]], 1).await.is_err());
        sqlx::query("UPDATE media_assets SET expires_at=now()-interval '1 hour' WHERE id=$1")
            .bind(assets[5])
            .execute(&pool)
            .await
            .unwrap();
        assert!(publish(cook, vec![assets[1], assets[5]], 1).await.is_err());
        assert!(read_thread(&pool, recipe, None, 0, None)
            .await
            .unwrap()
            .is_empty());
        let change = attempt(assets[..5].to_vec(), 1);
        apply(&pool, cook, recipe, change.clone()).await.unwrap();
        apply(&pool, cook, recipe, change).await.unwrap();
        let rows = read_thread(&pool, recipe, None, 0, None).await.unwrap();
        assert_eq!(rows.len(), 1);
        assert_eq!(rows[0].photos.len(), 5);
        assert_eq!(rows[0].version_number, 1);
        assert!(sqlx::query("INSERT INTO recipe_comments(recipe_id,author_id,parent_id,body,version_number,request_id,is_attempt) VALUES($1,$2,$3,'Reply',1,gen_random_uuid(),true)")
            .bind(recipe).bind(cook).bind(rows[0].id).execute(&pool).await.is_err());
        sqlx::query("INSERT INTO commenting_restrictions(user_id,reason) VALUES($1,'Pause')")
            .bind(other)
            .execute(&pool)
            .await
            .unwrap();
        assert!(publish(other, vec![], 1).await.is_err());
        sqlx::query("UPDATE recipes SET visibility='private' WHERE id=$1")
            .bind(recipe)
            .execute(&pool)
            .await
            .unwrap();
        assert!(publish(cook, vec![], 1).await.is_err());
        assert!(read_thread(&pool, recipe, None, 0, None)
            .await
            .unwrap()
            .is_empty());
    }

    #[tokio::test]
    async fn attempt_filters_and_counts_follow_moderation_and_case_photos_survive_deletion() {
        let (_db, pool) = crate::test_utils::setup_test_db().await;
        let (recipe, cook, other, assets) = fixture(&pool).await;
        let gallery = || {
            thread_page(
                &pool,
                recipe,
                None,
                ThreadQuery {
                    filter: DiscussionFilter::Attempts,
                    ..Default::default()
                },
                None,
            )
        };
        apply(&pool, cook, recipe, attempt(vec![assets[2], assets[0]], 1))
            .await
            .unwrap();
        let root = gallery().await.unwrap().remove(0);
        assert!(root.is_attempt);
        assert_eq!(root.photos[0].full, "full3");
        assert_eq!(root.photos[1].thumbnail, "thumb1");
        let comment = |parent| Change::Publish {
            parent,
            body: "How long?".into(),
            request_id: Uuid::new_v4(),
        };
        apply(&pool, other, recipe, comment(None)).await.unwrap();
        apply(&pool, other, recipe, comment(Some(root.id)))
            .await
            .unwrap();
        let engagement = read_engagement(&pool, recipe, None).await.unwrap();
        assert_eq!(
            (
                engagement.attempts,
                engagement.comment_threads,
                engagement.comments
            ),
            (1, 1, 2)
        );
        assert_eq!(
            thread_page(
                &pool,
                recipe,
                None,
                ThreadQuery {
                    filter: DiscussionFilter::Comments,
                    ..Default::default()
                },
                None
            )
            .await
            .unwrap()
            .len(),
            1
        );
        assert!(matches!(
            claim_media_cleanup(&pool, assets[0]).await.unwrap(),
            MediaDiscardDecision::Retained
        ));
        apply(
            &pool,
            other,
            recipe,
            Change::Report {
                id: root.id,
                observed_body: "My batch".into(),
                reason: "Photo".into(),
            },
        )
        .await
        .unwrap();
        sqlx::query("UPDATE recipe_comments SET moderation_hidden=true WHERE id=$1")
            .bind(root.id)
            .execute(&pool)
            .await
            .unwrap();
        assert_eq!(
            read_engagement(&pool, recipe, None).await.unwrap().attempts,
            0
        );
        assert!(gallery().await.unwrap().is_empty());
        let rows = read_thread(&pool, recipe, None, 0, None).await.unwrap();
        let hidden = rows.iter().find(|c| c.id == root.id).unwrap();
        assert!(
            hidden.photos.is_empty()
                && !hidden.is_attempt
                && hidden.body.is_none()
                && hidden.has_replies
        );
        sqlx::query("UPDATE recipe_comments SET moderation_hidden=false WHERE id=$1")
            .bind(root.id)
            .execute(&pool)
            .await
            .unwrap();
        assert_eq!(gallery().await.unwrap()[0].photos, root.photos);
        apply(&pool, cook, recipe, Change::Delete { id: root.id })
            .await
            .unwrap();
        assert!(gallery().await.unwrap().is_empty());
        assert_eq!(
            sqlx::query_scalar::<_, i64>("SELECT count(*) FROM comment_media_refs")
                .fetch_one(&pool)
                .await
                .unwrap(),
            0
        );
        assert!(matches!(
            claim_media_cleanup(&pool, assets[0]).await.unwrap(),
            MediaDiscardDecision::Retained
        ));
        assert_eq!(
            sqlx::query_scalar::<_, Uuid>(
                "SELECT asset_id FROM comment_case_media_refs ORDER BY position"
            )
            .fetch_all(&pool)
            .await
            .unwrap(),
            vec![assets[2], assets[0]]
        );
    }

    #[tokio::test]
    async fn ranked_attempt_cursor_breaks_like_ties_and_unreported_photos_can_expire() {
        let (_db, pool) = crate::test_utils::setup_test_db().await;
        let (recipe, cook, other, assets) = fixture(&pool).await;
        apply(&pool, cook, recipe, attempt(vec![assets[0]], 1))
            .await
            .unwrap();
        let id = read_thread(&pool, recipe, None, 0, None).await.unwrap()[0].id;
        apply(&pool, other, recipe, Change::SetLike { id, liked: true })
            .await
            .unwrap();
        for _ in 0..21 {
            apply(&pool, cook, recipe, attempt(vec![], 2))
                .await
                .unwrap();
        }
        let mut query = ThreadQuery {
            filter: DiscussionFilter::Attempts,
            most_liked: true,
            ..Default::default()
        };
        let first = thread_page(&pool, recipe, None, query, None).await.unwrap();
        assert_eq!(first.len(), 21);
        assert_eq!(first[0].id, id);
        query.after = first[19].id;
        query.after_likes = first[19].like_count;
        let more = thread_page(&pool, recipe, None, query, None).await.unwrap();
        assert_eq!(more.len(), 2);
        assert_eq!(first[20].id, more[0].id);
        apply(&pool, cook, recipe, Change::Delete { id })
            .await
            .unwrap();
        assert!(matches!(
            claim_media_cleanup(&pool, assets[0]).await.unwrap(),
            MediaDiscardDecision::Claimed(_)
        ));
    }
}
