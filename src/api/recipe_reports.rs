use chrono::{DateTime, Utc};
use dioxus::prelude::*;
use serde::{Deserialize, Serialize};
use uuid::Uuid;

#[derive(Clone, Copy, PartialEq, Serialize, Deserialize)]
pub enum Decision {
    Uphold,
    UpholdAndHide,
    Restore,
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
    pub moderator_opened: bool,
    pub hid_recipe: bool,
    pub restored: bool,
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
    pub opened_by: Option<String>,
    pub reason: String,
    pub status: String,
    pub reviewer: Option<String>,
    pub rationale: Option<String>,
    pub resolved_at: Option<DateTime<Utc>>,
    pub visibility_after_restore: Option<String>,
    pub moderator_opened: bool,
    pub hid_recipe: bool,
    pub restored_at: Option<DateTime<Utc>>,
    pub restored_by: Option<String>,
    pub restoration_reason: Option<String>,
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
    let (evidence, version) =
        capture_evidence(&mut tx, recipe, observed_version, observed_update).await?;
    sqlx::query(
        "INSERT INTO recipe_reports(evidence_id,reporter_id,reason) VALUES ($1,$2,$3)
         ON CONFLICT(evidence_id,reporter_id) DO NOTHING",
    )
    .bind(evidence)
    .bind(actor)
    .bind(reason)
    .execute(&mut *tx)
    .await
    .map_err(db_error)?;
    tx.commit().await.map_err(db_error)?;
    Ok(version)
}

#[cfg(feature = "server")]
async fn capture_evidence(
    tx: &mut sqlx::Transaction<'_, sqlx::Postgres>,
    recipe: Uuid,
    observed_version: Option<i32>,
    observed_update: DateTime<Utc>,
) -> Result<(i64, i32), ServerFnError> {
    // The detail page loads the recipe and version history independently. Check both
    // under the recipe lock so the evidence always describes the content on screen.
    let author: Uuid = sqlx::query_scalar(
        "SELECT user_id FROM recipes WHERE id=$1 AND visibility='public'
        AND updated_at=$2 FOR UPDATE",
    )
    .bind(recipe)
    .bind(observed_update)
    .fetch_optional(&mut **tx)
    .await
    .map_err(db_error)?
    .ok_or_else(|| {
        ServerFnError::new("Recipe changed or unavailable. Refresh before continuing.")
    })?;
    let current: Option<i32> =
        sqlx::query_scalar("SELECT max(version_number) FROM recipe_versions WHERE recipe_id=$1")
            .bind(recipe)
            .fetch_one(&mut **tx)
            .await
            .map_err(db_error)?;
    let version = current.ok_or_else(|| ServerFnError::new("Published version unavailable."))?;
    if observed_version.is_some_and(|observed| observed != version) {
        return Err(ServerFnError::new(
            "Recipe changed or unavailable. Refresh before continuing.",
        ));
    }
    sqlx::query("INSERT INTO recipe_report_versions(recipe_id,author_id,version_number,snapshot)
        SELECT recipe_id,$3,version_number,snapshot FROM recipe_versions WHERE recipe_id=$1 AND version_number=$2
        ON CONFLICT (recipe_id,version_number) DO NOTHING")
        .bind(recipe).bind(version).bind(author).execute(&mut **tx).await.map_err(db_error)?;
    let evidence = sqlx::query_scalar(
        "SELECT id FROM recipe_report_versions WHERE recipe_id=$1 AND version_number=$2",
    )
    .bind(recipe)
    .bind(version)
    .fetch_one(&mut **tx)
    .await
    .map_err(db_error)?;
    // Pin only assets registered to this immutable publication, including nested step photos.
    sqlx::query(
        "INSERT INTO recipe_report_media_refs(evidence_id,asset_id)
         SELECT $3,m.asset_id FROM recipe_versions v
         JOIN recipe_version_media_refs m ON m.recipe_version_id=v.id
         WHERE v.recipe_id=$1 AND v.version_number=$2
         ON CONFLICT (evidence_id,asset_id) DO NOTHING",
    )
    .bind(recipe)
    .bind(version)
    .bind(evidence)
    .execute(&mut **tx)
    .await
    .map_err(db_error)?;
    Ok((evidence, version))
}

#[derive(Clone, Copy, Debug, PartialEq, Serialize, Deserialize)]
pub enum OpenCaseOutcome {
    Created(i64),
    Existing(i64),
}

#[server]
pub async fn open_recipe_case(
    expected: Option<Uuid>,
    recipe: Uuid,
    version: i32,
    observed_update: DateTime<Utc>,
    last_seen_case: Option<i64>,
    reason: String,
) -> Result<OpenCaseOutcome, ServerFnError> {
    let actor = super::moderation::moderator(expected).await?;
    mutation_budget(actor)?;
    open_case(
        &crate::db::get_pool(),
        actor,
        recipe,
        version,
        observed_update,
        last_seen_case,
        &reason,
    )
    .await
}

#[cfg(feature = "server")]
async fn open_case(
    pool: &sqlx::PgPool,
    actor: Uuid,
    recipe: Uuid,
    version: i32,
    observed_update: DateTime<Utc>,
    last_seen_case: Option<i64>,
    reason: &str,
) -> Result<OpenCaseOutcome, ServerFnError> {
    let reason = validate_reason(reason)?;
    let mut tx = pool.begin().await.map_err(db_error)?;
    // Evidence capture locks the recipe until commit, including concurrent opens and decisions.
    let (evidence, _) = capture_evidence(&mut tx, recipe, Some(version), observed_update).await?;
    let (queued, latest): (Option<i64>, Option<i64>) = sqlx::query_as(
        "SELECT min(id) FILTER (WHERE status='queued'), max(id) FROM recipe_reports WHERE evidence_id=$1",
    ).bind(evidence).fetch_one(&mut *tx).await.map_err(db_error)?;
    let outcome =
        match queued {
            Some(id) => OpenCaseOutcome::Existing(id),
            // A retry from before another case was opened and resolved must not reopen it.
            None if latest > last_seen_case => return Err(ServerFnError::new(
                "A case on this version was reviewed. Refresh results before opening another case.",
            )),
            None => OpenCaseOutcome::Created(
                sqlx::query_scalar(
                    "INSERT INTO recipe_reports(evidence_id,moderator_opened,opened_by,reason)
             VALUES($1,true,$2,$3) RETURNING id",
                )
                .bind(evidence)
                .bind(actor)
                .bind(reason)
                .fetch_one(&mut *tx)
                .await
                .map_err(db_error)?,
            ),
        };
    tx.commit().await.map_err(db_error)?;
    Ok(outcome)
}

#[server]
pub async fn list_recipe_reports(
    expected: Option<Uuid>,
    resolved: bool,
    page: u32,
) -> Result<Vec<Summary>, ServerFnError> {
    super::moderation::moderator(expected).await?;
    sqlx::query_as(
        "SELECT r.id,COALESCE(e.snapshot->>'title','Untitled recipe') AS title,e.version_number,r.status,r.reported_at,
        r.moderator_opened,r.hid_recipe,r.restored_at IS NOT NULL AS restored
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

// Only the case that hid the recipe can review an unlisted version for restoration.
#[cfg(feature = "server")]
const VERSION_AVAILABLE_FOR_REVIEW: &str = "(
    COALESCE(live.visibility_after_restore,live.visibility)='public'
    OR (r.hid_recipe AND r.restored_at IS NULL
        AND live.visibility_after_restore IS NOT DISTINCT FROM 'unlisted')
)";

#[cfg(feature = "server")]
async fn read_report(pool: &sqlx::PgPool, id: i64) -> Result<Report, ServerFnError> {
    sqlx::query_as(&format!("SELECT e.recipe_id,e.version_number,e.snapshot,v.version_number AS current_version,
        CASE WHEN v.version_number<>e.version_number THEN v.snapshot END AS current_snapshot,
        e.author_id,a.username AS author,u.username AS reporter,opener.username AS opened_by,r.moderator_opened,r.reason,r.status,m.username AS reviewer,r.rationale,r.resolved_at,
        live.visibility_after_restore,r.hid_recipe,
        r.restored_at,restorer.username AS restored_by,r.restoration_reason
        FROM recipe_reports r JOIN recipe_report_versions e ON e.id=r.evidence_id
        LEFT JOIN recipes live ON live.id=e.recipe_id
        LEFT JOIN LATERAL (SELECT version_number,snapshot FROM recipe_versions WHERE recipe_id=live.id
            ORDER BY version_number DESC LIMIT 1) v ON {VERSION_AVAILABLE_FOR_REVIEW}
        LEFT JOIN users a ON a.id=e.author_id LEFT JOIN users u ON u.id=r.reporter_id
        LEFT JOIN users opener ON opener.id=r.opened_by
        LEFT JOIN users restorer ON restorer.id=r.restored_by
        LEFT JOIN users m ON m.id=r.reviewer_id WHERE r.id=$1"))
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
    // Publication, visibility changes and competing moderation actions serialize on this row.
    let recipe: Option<(Uuid, bool)> = sqlx::query_as(&format!(
        "SELECT live.id, {VERSION_AVAILABLE_FOR_REVIEW}
         FROM recipes live JOIN recipe_report_versions e ON e.recipe_id=live.id
         JOIN recipe_reports r ON r.evidence_id=e.id WHERE r.id=$1 FOR NO KEY UPDATE OF live",
    ))
    .bind(id)
    .fetch_optional(&mut *tx)
    .await
    .map_err(db_error)?;
    let reviewable_recipe = recipe
        .filter(|(_, reviewable)| *reviewable)
        .map(|(id, _)| id);
    let latest: Option<i32> =
        sqlx::query_scalar("SELECT max(version_number) FROM recipe_versions WHERE recipe_id=$1")
            .bind(reviewable_recipe)
            .fetch_one(&mut *tx)
            .await
            .map_err(db_error)?;
    if observed_version != latest {
        return Err(ServerFnError::new(
            "The recipe changed. Review the latest version before deciding.",
        ));
    }
    if matches!(decision, Decision::Restore) {
        if reviewable_recipe.is_some() && latest.is_none() {
            return Err(ServerFnError::new(
                "A published version is required to restore this recipe.",
            ));
        }
        let restored = sqlx::query(
            "UPDATE recipe_reports SET restored_by=$2,restoration_reason=$3,restored_at=now()
             WHERE id=$1 AND hid_recipe AND restored_at IS NULL",
        )
        .bind(id)
        .bind(actor)
        .bind(rationale)
        .execute(&mut *tx)
        .await
        .map_err(db_error)?;
        if restored.rows_affected() != 1 {
            return Err(ServerFnError::new(
                "This report has no active recipe hide to restore.",
            ));
        }
        let author_id: Option<Uuid> = sqlx::query_scalar(
            "UPDATE recipes SET visibility=visibility_after_restore, visibility_after_restore=NULL,
             updated_at=now() WHERE id=$1 AND visibility_after_restore IS NOT NULL
             RETURNING user_id",
        )
        .bind(recipe.map(|(id, _)| id))
        .fetch_optional(&mut *tx)
        .await
        .map_err(db_error)?;
        let Some(author_id) = author_id else {
            return Err(ServerFnError::new(
                "The hidden recipe is no longer available.",
            ));
        };
        if let Some((rid, _)) = recipe {
            notify_recipe_author(
                &mut tx,
                rid,
                author_id,
                "Your recipe was restored",
                "A moderator reviewed your recipe and restored its previous visibility.",
                &format!("recipe_restored:{id}:{author_id}"),
            )
            .await?;
        }
    } else {
        let hide = matches!(decision, Decision::UpholdAndHide);
        let hidden_author = if hide {
            let author_id: Option<Uuid> = sqlx::query_scalar(
                "UPDATE recipes SET visibility_after_restore=visibility, visibility='private',
                 updated_at=now() WHERE id=$1 AND visibility='public'
                 RETURNING user_id",
            )
            .bind(reviewable_recipe)
            .fetch_optional(&mut *tx)
            .await
            .map_err(db_error)?;
            if latest.is_none() || author_id.is_none() {
                return Err(ServerFnError::new(
                    "Only a currently public recipe can be hidden.",
                ));
            }
            author_id
        } else {
            None
        };
        let status = if matches!(decision, Decision::Dismiss) {
            "dismissed"
        } else {
            "upheld"
        };
        let reporter_id: Option<Option<Uuid>> = sqlx::query_scalar(
            "UPDATE recipe_reports SET status=$2,reviewer_id=$3,rationale=$4,resolved_at=now(),hid_recipe=$5
             WHERE id=$1 AND status='queued' RETURNING reporter_id",
        )
        .bind(id)
        .bind(status)
        .bind(actor)
        .bind(rationale)
        .bind(hide)
        .fetch_optional(&mut *tx)
        .await
        .map_err(db_error)?;
        let Some(reporter_id) = reporter_id else {
            return Err(ServerFnError::new("This report has already been reviewed."));
        };

        if let (Some(rid), Some(author_id)) = (reviewable_recipe, hidden_author) {
            notify_recipe_author(
                &mut tx,
                rid,
                author_id,
                "One of your recipes was hidden by a moderator",
                "A moderator reviewed a report on your recipe and set it to private.",
                &format!("recipe_hidden:{id}:{author_id}"),
            )
            .await?;
        }

        if let Some(reporter_id) = reporter_id {
            crate::db::notifications::notify_report_resolved(
                &mut tx,
                reporter_id,
                &format!("recipe_report_resolved:{id}:{reporter_id}"),
                "the recipe you reported",
            )
            .await
            .map_err(db_error)?;
        }
    }
    tx.commit().await.map_err(db_error)
}

#[cfg(feature = "server")]
async fn notify_recipe_author(
    tx: &mut sqlx::PgConnection,
    recipe_id: Uuid,
    author_id: Uuid,
    title: &str,
    body: &str,
    dedupe: &str,
) -> Result<(), ServerFnError> {
    let url = format!("/recipes/{recipe_id}");
    crate::db::notifications::create_notification_in_tx(
        tx,
        crate::db::notifications::NewNotification::new(
            author_id,
            crate::notifications::NotificationKind::ModerationNotice,
            title,
        )
        .body(body)
        .target_url(&url)
        .recipe(recipe_id)
        .dedupe(dedupe),
    )
    .await
    .map_err(db_error)?;
    Ok(())
}

#[cfg(all(test, feature = "server"))]
mod tests {
    use super::*;
    #[tokio::test]
    async fn direct_case_requires_current_public_version_and_reuses_queued_evidence() {
        use crate::{db, test_utils};
        let (_db, pool) = test_utils::setup_test_db().await;
        let owner = test_utils::insert_test_user(&pool).await.id;
        let alice = test_utils::insert_test_user(&pool).await;
        let bob = test_utils::insert_test_user(&pool).await;
        let recipe = test_utils::create_test_published_recipe(&pool, owner, "Tomato soup")
            .await
            .id;
        let public = db::update_recipe_visibility(&pool, recipe, owner, "public")
            .await
            .unwrap();
        let hits = db::admin_directory_search::search_recipes(&pool, "t", 0)
            .await
            .unwrap();
        let hit = &hits[0];
        assert_eq!(hit.id, recipe);
        assert_eq!(hit.version, Some(1));
        assert_eq!(hit.updated_at, public.updated_at);
        assert!(hit.open_case_id.is_none());
        let open = |actor, reason| {
            open_case(
                &pool,
                actor,
                hit.id,
                hit.version.unwrap(),
                hit.updated_at,
                hit.report_id,
                reason,
            )
        };
        assert!(open(alice.id, " ").await.is_err());
        let (first, second) =
            tokio::try_join!(open(alice.id, "Check credit"), open(bob.id, "Check photo")).unwrap();
        let (first, opener, reason) = match (first, second) {
            (OpenCaseOutcome::Created(id), OpenCaseOutcome::Existing(other)) if id == other => {
                (id, &alice, "Check credit")
            }
            (OpenCaseOutcome::Existing(other), OpenCaseOutcome::Created(id)) if id == other => {
                (id, &bob, "Check photo")
            }
            outcomes => panic!("Expected one created case and one reuse, got {outcomes:?}"),
        };
        let hits = db::admin_directory_search::search_recipes(&pool, "t", 0)
            .await
            .unwrap();
        assert_eq!(hits[0].open_case_id, Some(first));
        let case = read_report(&pool, first).await.unwrap();
        assert!(case.moderator_opened);
        assert!(case.reporter.is_none());
        assert_eq!(case.opened_by.as_deref(), Some(opener.username.as_str()));
        assert_eq!(case.reason, reason);
        assert_eq!(case.status, "queued");
        assert_eq!(case.snapshot["title"], "Tomato soup");
        assert!(db::get_recipe_by_id_public(&pool, recipe)
            .await
            .unwrap()
            .is_some());

        // A member report on the same evidence remains independent, even for the same account.
        submit(
            &pool,
            alice.id,
            recipe,
            Some(1),
            public.updated_at,
            "Member report",
        )
        .await
        .unwrap();
        decide(&pool, bob.id, first, Some(1), Decision::Dismiss, "Reviewed")
            .await
            .unwrap();
        let OpenCaseOutcome::Existing(existing) = open(bob.id, "Second look").await.unwrap() else {
            panic!("Expected the queued member report");
        };
        assert_ne!(existing, first);
        let case = read_report(&pool, existing).await.unwrap();
        assert!(!case.moderator_opened);
        assert_eq!(case.reason, "Member report");

        decide(&pool, bob.id, existing, Some(1), Decision::Uphold, "Valid")
            .await
            .unwrap();
        assert!(open(bob.id, "Repeat submission").await.is_err());

        let corrected = db::publish_snapshot(
            &pool,
            recipe,
            owner,
            1,
            &test_utils::test_recipe_snapshot("Corrected soup"),
            None,
        )
        .await
        .unwrap();
        let hits = db::admin_directory_search::search_recipes(&pool, "c", 0)
            .await
            .unwrap();
        assert_eq!(hits[0].version, Some(2));
        assert!(hits[0].open_case_id.is_none());
        assert_eq!(hits[0].report_id, Some(existing));
        assert!(open(alice.id, "Outdated result").await.is_err());
        assert!(open_case(
            &pool,
            alice.id,
            recipe,
            1,
            corrected.updated_at,
            Some(existing),
            "Old version"
        )
        .await
        .is_err());
        let OpenCaseOutcome::Created(next) = open_case(
            &pool,
            bob.id,
            recipe,
            2,
            corrected.updated_at,
            Some(existing),
            "Check correction",
        )
        .await
        .unwrap() else {
            panic!("Expected a new case for v2");
        };
        assert_ne!(existing, next);
        let next_case = read_report(&pool, next).await.unwrap();
        assert_eq!(next_case.version_number, 2);
        assert_eq!(next_case.snapshot["title"], "Corrected soup");
        for visibility in ["unlisted", "private"] {
            let updated = db::update_recipe_visibility(&pool, recipe, owner, visibility)
                .await
                .unwrap();
            assert!(open_case(
                &pool,
                alice.id,
                recipe,
                2,
                updated.updated_at,
                Some(next),
                "Unavailable"
            )
            .await
            .is_err());
        }
        db::delete_recipe(&pool, recipe, owner).await.unwrap();
        assert!(open_case(
            &pool,
            alice.id,
            recipe,
            2,
            corrected.updated_at,
            Some(next),
            "Deleted"
        )
        .await
        .is_err());
        assert_eq!(
            read_report(&pool, next).await.unwrap().snapshot["title"],
            "Corrected soup"
        );
    }

    #[tokio::test]
    async fn moderation_hide_survives_publication_and_restores_owner_visibility() {
        use crate::db;
        let (_db, pool) = crate::test_utils::setup_test_db().await;
        let users: Vec<Uuid> = sqlx::query_scalar(
            "INSERT INTO users(username,display_name,email)
             SELECT 'cook'||n,'Cook '||n,n||'@example.test' FROM generate_series(1,3) n RETURNING id",
        ).fetch_all(&pool).await.unwrap();
        let (owner, reviewer, restorer) = (users[0], users[1], users[2]);
        let (recipe, updated_at): (Uuid, DateTime<Utc>) = sqlx::query_as(
            r#"INSERT INTO recipes(user_id,title,visibility,ingredients,instructions)
             VALUES($1,'Bean soup','public',
                    jsonb_build_array(jsonb_build_object('id',gen_random_uuid(),'name','beans','amount','1','unit','cup')),
                    jsonb_build_array(jsonb_build_object('id',gen_random_uuid(),'text','Cook')))
             RETURNING id,updated_at"#,
        ).bind(owner).fetch_one(&pool).await.unwrap();
        let original = db::get_recipe_by_id_public(&pool, recipe)
            .await
            .unwrap()
            .unwrap();
        let mut snapshot = db::diff::recipe_to_snapshot(&original, vec![]);
        sqlx::query(
            "INSERT INTO recipe_versions(recipe_id,version_number,snapshot) VALUES($1,1,$2)",
        )
        .bind(recipe)
        .bind(serde_json::to_value(&snapshot).unwrap())
        .execute(&pool)
        .await
        .unwrap();
        let collection: Uuid = sqlx::query_scalar(
            "INSERT INTO collections(owner_id,name,visibility) VALUES($1,'Dinner','public') RETURNING id",
        ).bind(restorer).fetch_one(&pool).await.unwrap();
        db::add_recipe_to_collection(&pool, collection, restorer, recipe)
            .await
            .unwrap();
        let shared = || db::get_collection_contents_for_viewer(&pool, collection, None, 0, 10);
        assert_eq!(shared().await.unwrap().unwrap().recipes.total_count, 1);
        for reporter in [reviewer, restorer] {
            submit(
                &pool,
                reporter,
                recipe,
                Some(1),
                updated_at,
                "Review attribution",
            )
            .await
            .unwrap();
        }
        let reports: Vec<i64> = sqlx::query_scalar("SELECT id FROM recipe_reports ORDER BY id")
            .fetch_all(&pool)
            .await
            .unwrap();
        let hide = |id, version| {
            decide(
                &pool,
                reviewer,
                id,
                Some(version),
                Decision::UpholdAndHide,
                "Attribution missing",
            )
        };
        let restore = |id, version| {
            decide(
                &pool,
                restorer,
                id,
                version,
                Decision::Restore,
                "Correction verified",
            )
        };
        let (a, b) = tokio::join!(hide(reports[0], 1), hide(reports[1], 1));
        assert_ne!(a.is_ok(), b.is_ok());
        let (active, other) = if a.is_ok() {
            (reports[0], reports[1])
        } else {
            (reports[1], reports[0])
        };
        assert!(restore(other, Some(1)).await.is_err());
        assert!(db::get_recipe_by_id_public(&pool, recipe)
            .await
            .unwrap()
            .is_none());
        assert!(db::get_user_public_recipes(&pool, owner, 10, 0)
            .await
            .unwrap()
            .is_empty());
        assert!(
            db::get_public_recipes_filtered_paginated(&pool, 0, 10, "Bean")
                .await
                .unwrap()
                .is_empty()
        );
        assert_eq!(shared().await.unwrap().unwrap().recipes.total_count, 0);
        for viewer in [None, Some(restorer)] {
            assert!(matches!(
                db::get_initial_recipe_version_graph(&pool, recipe, viewer).await,
                Err(db::DbError::RecipeNotFound(id)) if id == recipe
            ));
        }
        let hidden = db::get_recipe_by_id_and_owner(&pool, recipe, owner)
            .await
            .unwrap();
        assert_eq!(hidden.visibility, "private");
        assert_eq!(hidden.owner_visibility(), "public");
        snapshot.title = "Credited bean soup".into();
        let edited = db::publish_snapshot(&pool, recipe, owner, 1, &snapshot, None)
            .await
            .unwrap();
        assert_eq!(edited.visibility, "private");
        let report = read_report(&pool, active).await.unwrap();
        assert!(report.hid_recipe);
        assert_eq!(report.visibility_after_restore.as_deref(), Some("public"));
        assert_eq!(report.snapshot["title"], "Bean soup");
        assert_eq!(
            report.current_snapshot.unwrap()["title"],
            "Credited bean soup"
        );
        assert!(restore(active, Some(1)).await.is_err());
        restore(active, Some(2)).await.unwrap();
        let restored = read_report(&pool, active).await.unwrap();
        assert!(
            restored.visibility_after_restore.is_none()
                && restored.restored_at.is_some()
                && restored.resolved_at.is_some()
        );
        assert_eq!(restored.rationale.as_deref(), Some("Attribution missing"));
        assert_eq!(restored.reviewer.as_deref(), Some("cook2"));
        assert_eq!(
            restored.restoration_reason.as_deref(),
            Some("Correction verified")
        );
        assert_eq!(restored.restored_by.as_deref(), Some("cook3"));
        assert_eq!(shared().await.unwrap().unwrap().recipes.total_count, 1);

        hide(other, 2).await.unwrap();
        assert!(restore(active, Some(2)).await.is_err());
        for visibility in ["unlisted", "public", "private"] {
            let saved = db::update_recipe_visibility(&pool, recipe, owner, visibility)
                .await
                .unwrap();
            assert_eq!(saved.owner_visibility(), visibility);
            assert_eq!(saved.visibility, "private");
            assert!(db::get_recipe_by_id_public(&pool, recipe)
                .await
                .unwrap()
                .is_none());
        }
        assert!(read_report(&pool, other)
            .await
            .unwrap()
            .current_snapshot
            .is_none());
        assert!(restore(other, Some(2)).await.is_err());
        restore(other, None).await.unwrap();
        let private = db::get_recipe_by_id_and_owner(&pool, recipe, owner)
            .await
            .unwrap();
        assert_eq!(private.visibility, "private");
        assert!(private.visibility_after_restore.is_none());
        assert_eq!(shared().await.unwrap().unwrap().recipes.total_count, 0);
    }

    #[tokio::test]
    async fn restoring_to_unlisted_requires_the_latest_reviewed_version() {
        use crate::{db, test_utils};
        let (_db, pool) = test_utils::setup_test_db().await;
        let owner = test_utils::insert_test_user(&pool).await.id;
        let moderator = test_utils::insert_test_user(&pool).await.id;
        let recipe = test_utils::create_test_published_recipe(&pool, owner, "Bean soup")
            .await
            .id;
        let set_visibility =
            |visibility| db::update_recipe_visibility(&pool, recipe, owner, visibility);
        let public = set_visibility("public").await.unwrap();
        submit(
            &pool,
            moderator,
            recipe,
            Some(1),
            public.updated_at,
            "Missing credit",
        )
        .await
        .unwrap();
        let id = sqlx::query_scalar("SELECT id FROM recipe_reports")
            .fetch_one(&pool)
            .await
            .unwrap();
        let review =
            |version, action| decide(&pool, moderator, id, version, action, "Checked attribution");

        set_visibility("unlisted").await.unwrap();
        assert!(read_report(&pool, id)
            .await
            .unwrap()
            .current_version
            .is_none());
        assert!(review(None, Decision::UpholdAndHide).await.is_err());
        set_visibility("public").await.unwrap();
        review(Some(1), Decision::UpholdAndHide).await.unwrap();
        set_visibility("unlisted").await.unwrap();
        let first = read_report(&pool, id).await.unwrap();
        assert_eq!(first.current_version, Some(1));

        let correction = test_utils::test_recipe_snapshot("Credited bean soup");
        db::publish_snapshot(&pool, recipe, owner, 1, &correction, None)
            .await
            .unwrap();
        assert!(review(first.current_version, Decision::Restore)
            .await
            .is_err());
        assert!(review(None, Decision::Restore).await.is_err());
        assert!(db::get_recipe_by_id_public(&pool, recipe)
            .await
            .unwrap()
            .is_none());

        let refreshed = read_report(&pool, id).await.unwrap();
        assert!(refreshed.restored_at.is_none());
        assert_eq!(refreshed.current_version, Some(2));
        assert_eq!(
            refreshed.current_snapshot.unwrap()["title"],
            "Credited bean soup"
        );
        review(refreshed.current_version, Decision::Restore)
            .await
            .unwrap();
        let restored = db::get_recipe_by_id_public(&pool, recipe)
            .await
            .unwrap()
            .unwrap();
        assert_eq!(restored.visibility, "unlisted");
        assert_eq!(restored.title, "Credited bean soup");
    }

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
