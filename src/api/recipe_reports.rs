use chrono::{DateTime, Utc};
use dioxus::prelude::*;
use serde::{Deserialize, Serialize};
use uuid::Uuid;

#[derive(Clone, Copy, PartialEq, Serialize, Deserialize)]
pub enum Decision {
    Uphold,
    Dismiss,
}

#[derive(Clone, PartialEq, Serialize, Deserialize)]
#[cfg_attr(feature = "server", derive(sqlx::FromRow))]
pub struct Summary {
    pub id: i64,
    pub title: String,
    pub version_number: i32,
    pub status: String,
    pub reported_at: DateTime<Utc>,
}

#[derive(Clone, PartialEq, Serialize, Deserialize)]
#[cfg_attr(feature = "server", derive(sqlx::FromRow))]
pub struct Report {
    pub recipe_id: Option<Uuid>,
    pub version_number: i32,
    pub snapshot: serde_json::Value,
    pub current_version: Option<i32>,
    pub current_snapshot: Option<serde_json::Value>,
    pub author: Option<String>,
    pub author_id: Option<Uuid>,
    pub reporter: Option<String>,
    pub reason: String,
    pub status: String,
    pub reviewer: Option<String>,
    pub rationale: Option<String>,
    pub resolved_at: Option<DateTime<Utc>>,
}

#[cfg(feature = "server")]
fn db_error(_: sqlx::Error) -> ServerFnError {
    ServerFnError::new("Recipe reports are temporarily unavailable.")
}

#[cfg(feature = "server")]
fn validate_reason(reason: &str) -> Result<&str, ServerFnError> {
    let reason = reason.trim();
    if reason.is_empty() || reason.chars().count() > 2000 {
        return Err(ServerFnError::new(
            "Enter a reason of 1 to 2000 characters.",
        ));
    }
    Ok(reason)
}

#[cfg(feature = "server")]
fn mutation_budget(actor: Uuid) -> Result<(), ServerFnError> {
    crate::security::enforce_user_request_budget(actor, crate::security::RequestClass::Mutation)
        .map_err(|_| ServerFnError::new("Please try again later."))
}

#[server]
pub async fn submit_recipe_report(
    expected: Option<Uuid>,
    recipe: Uuid,
    observed_version: Option<i32>,
    observed_update: DateTime<Utc>,
    reason: String,
) -> Result<i32, ServerFnError> {
    let actor = crate::auth::account_binding::require_form_account(expected).await?;
    mutation_budget(actor)?;
    submit(
        &crate::db::get_pool(),
        actor,
        recipe,
        observed_version,
        observed_update,
        &reason,
    )
    .await
}

#[cfg(feature = "server")]
pub(crate) async fn submit(
    pool: &sqlx::PgPool,
    actor: Uuid,
    recipe: Uuid,
    observed_version: Option<i32>,
    observed_update: DateTime<Utc>,
    reason: &str,
) -> Result<i32, ServerFnError> {
    let reason = validate_reason(reason)?;
    let mut tx = pool.begin().await.map_err(db_error)?;
    // The detail page loads the recipe and version history independently. Check both
    // under the recipe lock so the evidence always describes the content on screen.
    let author: Uuid = sqlx::query_scalar(
        "SELECT user_id FROM recipes WHERE id=$1 AND visibility='public'
        AND updated_at=$2 FOR UPDATE",
    )
    .bind(recipe)
    .bind(observed_update)
    .fetch_optional(&mut *tx)
    .await
    .map_err(db_error)?
    .ok_or_else(|| ServerFnError::new("Recipe changed or unavailable. Reload before reporting."))?;
    let current: Option<i32> =
        sqlx::query_scalar("SELECT max(version_number) FROM recipe_versions WHERE recipe_id=$1")
            .bind(recipe)
            .fetch_one(&mut *tx)
            .await
            .map_err(db_error)?;
    let version = current.ok_or_else(|| ServerFnError::new("Published version unavailable."))?;
    if observed_version.is_some_and(|observed| observed != version) {
        return Err(ServerFnError::new(
            "Recipe changed or unavailable. Reload before reporting.",
        ));
    }
    sqlx::query("INSERT INTO recipe_report_versions(recipe_id,author_id,version_number,snapshot)
        SELECT recipe_id,$3,version_number,snapshot FROM recipe_versions WHERE recipe_id=$1 AND version_number=$2
        ON CONFLICT (recipe_id,version_number) DO NOTHING")
        .bind(recipe).bind(version).bind(author).execute(&mut *tx).await.map_err(db_error)?;
    // Pin only assets registered to this immutable publication, including nested step photos.
    sqlx::query(
        "INSERT INTO recipe_report_media_refs(evidence_id,asset_id)
         SELECT e.id,m.asset_id FROM recipe_report_versions e
         JOIN recipe_versions v ON v.recipe_id=e.recipe_id AND v.version_number=e.version_number
         JOIN recipe_version_media_refs m ON m.recipe_version_id=v.id
         WHERE e.recipe_id=$1 AND e.version_number=$2
         ON CONFLICT (evidence_id,asset_id) DO NOTHING",
    )
    .bind(recipe)
    .bind(version)
    .execute(&mut *tx)
    .await
    .map_err(db_error)?;
    sqlx::query(
        "INSERT INTO recipe_reports(evidence_id,reporter_id,reason)
        SELECT id,$3,$4 FROM recipe_report_versions WHERE recipe_id=$1 AND version_number=$2
        ON CONFLICT(evidence_id,reporter_id) DO NOTHING",
    )
    .bind(recipe)
    .bind(version)
    .bind(actor)
    .bind(reason)
    .execute(&mut *tx)
    .await
    .map_err(db_error)?;
    tx.commit().await.map_err(db_error)?;
    Ok(version)
}

#[server]
pub async fn list_recipe_reports(
    expected: Option<Uuid>,
    resolved: bool,
    page: u32,
) -> Result<Vec<Summary>, ServerFnError> {
    super::moderation::moderator(expected).await?;
    sqlx::query_as(
        "SELECT r.id,COALESCE(e.snapshot->>'title','Untitled recipe') AS title,e.version_number,r.status,r.reported_at
        FROM recipe_reports r JOIN recipe_report_versions e ON e.id=r.evidence_id
        WHERE (r.resolved_at IS NULL)=$1 ORDER BY r.id DESC LIMIT 21 OFFSET $2",
    )
    .bind(!resolved)
    .bind(i64::from(page) * 20)
    .fetch_all(&crate::db::get_pool())
    .await
    .map_err(db_error)
}

#[server]
pub async fn recipe_report_detail(
    expected: Option<Uuid>,
    id: i64,
) -> Result<Report, ServerFnError> {
    super::moderation::moderator(expected).await?;
    read_report(&crate::db::get_pool(), id).await
}

#[cfg(feature = "server")]
async fn read_report(pool: &sqlx::PgPool, id: i64) -> Result<Report, ServerFnError> {
    sqlx::query_as("SELECT e.recipe_id,e.version_number,e.snapshot,v.version_number AS current_version,
        CASE WHEN v.version_number<>e.version_number THEN v.snapshot END AS current_snapshot,
        e.author_id,a.username AS author,u.username AS reporter,r.reason,r.status,m.username AS reviewer,r.rationale,r.resolved_at
        FROM recipe_reports r JOIN recipe_report_versions e ON e.id=r.evidence_id
        LEFT JOIN recipes live ON live.id=e.recipe_id AND live.visibility='public'
        LEFT JOIN LATERAL (SELECT version_number,snapshot FROM recipe_versions WHERE recipe_id=live.id
            ORDER BY version_number DESC LIMIT 1) v ON true
        LEFT JOIN users a ON a.id=e.author_id LEFT JOIN users u ON u.id=r.reporter_id
        LEFT JOIN users m ON m.id=r.reviewer_id WHERE r.id=$1")
        .bind(id).fetch_one(pool).await.map_err(db_error)
}

#[server]
pub async fn decide_recipe_report(
    expected: Option<Uuid>,
    id: i64,
    observed_version: Option<i32>,
    decision: Decision,
    rationale: String,
) -> Result<(), ServerFnError> {
    let actor = super::moderation::moderator(expected).await?;
    mutation_budget(actor)?;
    decide(
        &crate::db::get_pool(),
        actor,
        id,
        observed_version,
        decision,
        &rationale,
    )
    .await
}

#[cfg(feature = "server")]
async fn decide(
    pool: &sqlx::PgPool,
    actor: Uuid,
    id: i64,
    observed_version: Option<i32>,
    decision: Decision,
    rationale: &str,
) -> Result<(), ServerFnError> {
    let rationale = validate_reason(rationale)?;
    let mut tx = pool.begin().await.map_err(db_error)?;
    let public_recipe: Option<Uuid> = sqlx::query_scalar("SELECT CASE WHEN live.visibility='public' THEN live.id END FROM recipes live
        JOIN recipe_report_versions e ON e.recipe_id=live.id JOIN recipe_reports r ON r.evidence_id=e.id
        WHERE r.id=$1 FOR SHARE OF live")
        .bind(id).fetch_optional(&mut *tx).await.map_err(db_error)?.flatten();
    let latest: Option<i32> =
        sqlx::query_scalar("SELECT max(version_number) FROM recipe_versions WHERE recipe_id=$1")
            .bind(public_recipe)
            .fetch_one(&mut *tx)
            .await
            .map_err(db_error)?;
    if observed_version != latest {
        return Err(ServerFnError::new(
            "The recipe changed. Review the latest version before deciding.",
        ));
    }
    let status = match decision {
        Decision::Uphold => "upheld",
        Decision::Dismiss => "dismissed",
    };
    let updated = sqlx::query(
        "UPDATE recipe_reports SET status=$2,reviewer_id=$3,rationale=$4,resolved_at=now()
        WHERE id=$1 AND status='queued'",
    )
    .bind(id)
    .bind(status)
    .bind(actor)
    .bind(rationale)
    .execute(&mut *tx)
    .await
    .map_err(db_error)?;
    if updated.rows_affected() != 1 {
        return Err(ServerFnError::new("This report has already been reviewed."));
    }
    tx.commit().await.map_err(db_error)
}

#[cfg(all(test, feature = "server"))]
mod tests {
    use super::*;
    #[tokio::test]
    async fn retains_version_evidence_and_resolves_each_report_once() {
        let (_db, pool) = crate::test_utils::setup_test_db().await;
        let users: Vec<Uuid> = sqlx::query_scalar(
            "INSERT INTO users(username,display_name,email)
             SELECT 'cook'||n,'Cook '||n,n||'@example.test' FROM generate_series(1,3) n RETURNING id",
        )
        .fetch_all(&pool).await.unwrap();
        let (recipe, time): (Uuid, DateTime<Utc>) = sqlx::query_as(
            "INSERT INTO recipes(user_id,title,visibility) VALUES($1,'Soup','public') RETURNING id,updated_at",
        )
        .bind(users[0]).fetch_one(&pool).await.unwrap();
        let version = "INSERT INTO recipe_versions(recipe_id,version_number,snapshot)
                       VALUES($1,$2,jsonb_build_object('title',$3::text))";
        sqlx::query(version)
            .bind(recipe)
            .bind(1)
            .bind("Soup")
            .execute(&pool)
            .await
            .unwrap();
        let file = |actor, ver, reason| submit(&pool, actor, recipe, Some(ver), time, reason);
        assert!(file(users[1], 1, " ").await.is_err());
        assert!(file(users[1], 2, "Wrong version").await.is_err());
        tokio::try_join!(
            file(users[1], 1, "Wrong attribution"),
            file(users[1], 1, "Wrong attribution"),
            file(users[2], 1, "Missing credit")
        )
        .unwrap();
        let ids: Vec<i64> = sqlx::query_scalar("SELECT id FROM recipe_reports ORDER BY id")
            .fetch_all(&pool)
            .await
            .unwrap();
        assert_eq!(ids.len(), 2);
        assert_eq!(
            sqlx::query_scalar::<_, i64>("SELECT count(*) FROM recipe_report_versions")
                .fetch_one(&pool)
                .await
                .unwrap(),
            1
        );
        let report = read_report(&pool, ids[0]).await.unwrap();
        assert_eq!(report.status, "queued");
        assert_eq!(report.current_version, Some(1));
        sqlx::query(version)
            .bind(recipe)
            .bind(2)
            .bind("Soup with credit")
            .execute(&pool)
            .await
            .unwrap();
        let review = |actor, ver, decision| {
            decide(
                &pool,
                actor,
                ids[0],
                ver,
                decision,
                "Attribution corrected in v2.",
            )
        };
        assert!(review(users[1], Some(1), Decision::Uphold).await.is_err());
        assert!(file(users[1], 1, "Old page").await.is_err());
        let report = read_report(&pool, ids[0]).await.unwrap();
        assert_eq!(report.snapshot["title"], "Soup");
        assert_eq!(
            report.current_snapshot.unwrap()["title"],
            "Soup with credit"
        );
        let (a, b) = tokio::join!(
            review(users[1], Some(2), Decision::Uphold),
            review(users[2], Some(2), Decision::Uphold)
        );
        assert_ne!(a.is_ok(), b.is_ok());
        let report = read_report(&pool, ids[0]).await.unwrap();
        assert_eq!(report.status, "upheld");
        assert!(report.reviewer.is_some() && report.resolved_at.is_some());
        assert_eq!(report.current_version, Some(2));
        sqlx::query("UPDATE recipes SET visibility='private' WHERE id=$1")
            .bind(recipe)
            .execute(&pool)
            .await
            .unwrap();
        assert!(file(users[1], 2, "Private").await.is_err());
        assert!(read_report(&pool, ids[0])
            .await
            .unwrap()
            .current_version
            .is_none());
        sqlx::query("DELETE FROM recipes WHERE id=$1")
            .bind(recipe)
            .execute(&pool)
            .await
            .unwrap();
        let retained = read_report(&pool, ids[1]).await.unwrap();
        assert!(retained.recipe_id.is_none());
        assert_eq!(retained.author.as_deref(), Some("cook1"));
        assert_eq!(retained.snapshot["title"], "Soup");
        decide(
            &pool,
            users[0],
            ids[1],
            None,
            Decision::Dismiss,
            "Reviewed retained evidence",
        )
        .await
        .unwrap();
        assert_eq!(
            read_report(&pool, ids[1]).await.unwrap().status,
            "dismissed"
        );
    }
}
