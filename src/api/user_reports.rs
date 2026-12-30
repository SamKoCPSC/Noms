//! Member reports preserve the public profile separately from the live account.
use chrono::{DateTime, Utc};
use dioxus::prelude::*;
use serde::{Deserialize, Serialize};
use uuid::Uuid;

pub const CATEGORIES: &[(&str, &str)] = &[
    ("harassment", "Harassment or abuse"),
    ("impersonation", "Impersonation"),
    ("spam", "Spam or scams"),
    ("inappropriate", "Inappropriate profile content"),
    ("other", "Other"),
];

pub fn category_label(value: &str) -> Option<&'static str> {
    CATEGORIES
        .iter()
        .find(|(key, _)| *key == value)
        .map(|(_, label)| *label)
}

#[derive(Clone, PartialEq, Serialize, Deserialize)]
#[cfg_attr(feature = "server", derive(sqlx::FromRow))]
pub struct Snapshot {
    pub username: String,
    pub display_name: String,
    pub bio: Option<String>,
    pub avatar_url: Option<String>,
}

impl From<&crate::types::UserProfile> for Snapshot {
    fn from(profile: &crate::types::UserProfile) -> Self {
        Self {
            username: profile.username.clone(),
            display_name: profile.display_name.clone(),
            bio: profile.bio.clone(),
            avatar_url: profile.avatar_url.clone(),
        }
    }
}

#[derive(Clone, PartialEq, Serialize, Deserialize)]
#[cfg_attr(feature = "server", derive(sqlx::FromRow))]
pub struct Summary {
    pub id: i64,
    pub username: String,
    pub category: String,
    pub status: String,
    pub reported_at: DateTime<Utc>,
}

#[derive(Clone, PartialEq, Serialize, Deserialize)]
#[cfg_attr(feature = "server", derive(sqlx::FromRow))]
pub struct Report {
    pub subject_id: Option<Uuid>,
    #[cfg_attr(feature = "server", sqlx(flatten))]
    pub snapshot: Snapshot,
    pub reporter: Option<String>,
    pub reported_at: DateTime<Utc>,
    pub category: String,
    pub reason: String,
    pub status: String,
    pub reviewer: Option<String>,
    pub rationale: Option<String>,
    pub resolved_at: Option<DateTime<Utc>>,
    pub involved: bool,
}

#[derive(Clone, Copy, PartialEq, Serialize, Deserialize)]
pub enum Decision {
    Uphold,
    Dismiss,
}

#[cfg(feature = "server")]
fn db_error(error: sqlx::Error) -> ServerFnError {
    tracing::error!(%error, "User report database operation failed");
    ServerFnError::new("User reports are temporarily unavailable.")
}

#[cfg(feature = "server")]
fn validate_reason(reason: &str) -> Result<&str, ServerFnError> {
    let trimmed = reason.trim();
    if trimmed.is_empty() || trimmed.chars().count() > 2000 {
        return Err(ServerFnError::new(
            "Enter a reason of 1 to 2000 characters.",
        ));
    }
    Ok(trimmed)
}

#[cfg(feature = "server")]
fn mutation_budget(actor: Uuid) -> Result<(), ServerFnError> {
    crate::security::enforce_user_request_budget(actor, crate::security::RequestClass::Mutation)
        .map_err(|_| ServerFnError::new("Please try again later."))
}

/// True for a new submission, false if the reporter already has a pending report.
#[server]
pub async fn submit_user_report(
    expected: Option<Uuid>,
    subject: Uuid,
    observed: Snapshot,
    category: String,
    reason: String,
) -> Result<bool, ServerFnError> {
    let actor = crate::auth::account_binding::require_form_account(expected).await?;
    mutation_budget(actor)?;
    submit(
        &crate::db::get_pool(),
        actor,
        subject,
        &observed,
        &category,
        &reason,
    )
    .await
}

#[cfg(feature = "server")]
pub(crate) async fn submit(
    pool: &sqlx::PgPool,
    actor: Uuid,
    subject: Uuid,
    observed: &Snapshot,
    category: &str,
    reason: &str,
) -> Result<bool, ServerFnError> {
    if actor == subject {
        return Err(ServerFnError::new("You cannot report your own profile."));
    }
    if category_label(category).is_none() {
        return Err(ServerFnError::new("Choose a report category."));
    }
    let reason = validate_reason(reason)?;
    let stale =
        || ServerFnError::new("This profile changed or is unavailable. Refresh before reporting.");
    let mut tx = pool.begin().await.map_err(db_error)?;
    // Protect against account deletion, then follow the avatar writer's asset-before-profile lock order.
    sqlx::query("SELECT id FROM users WHERE id=$1 FOR KEY SHARE")
        .bind(subject)
        .fetch_optional(&mut *tx)
        .await
        .map_err(db_error)?
        .ok_or_else(stale)?;
    let asset: Option<Uuid> = sqlx::query_scalar(
        "SELECT a.id FROM avatar_media_refs m JOIN media_assets a ON a.id=m.asset_id
         WHERE m.user_id=$1 AND a.lifecycle='retained' FOR SHARE OF a",
    )
    .bind(subject)
    .fetch_optional(&mut *tx)
    .await
    .map_err(db_error)?;

    // Only store the server's public projection. Recipe counts and login dates
    // can change independently and are not evidence about the user's profile.
    let avatar = crate::db::managed_avatar_url_projection("u");
    let profile: Snapshot = sqlx::query_as(&format!(
        "SELECT u.username, u.display_name, u.bio, {avatar} AS avatar_url
         FROM users u LEFT JOIN avatar_media_refs m ON m.user_id=u.id
         WHERE u.id=$1 AND m.asset_id IS NOT DISTINCT FROM $2 FOR SHARE OF u"
    ))
    .bind(subject)
    .bind(asset)
    .fetch_optional(&mut *tx)
    .await
    .map_err(db_error)?
    .ok_or_else(stale)?;
    if profile != *observed {
        return Err(stale());
    }
    let inserted = sqlx::query(
        "INSERT INTO user_reports(subject_id, reporter_id, username, display_name, bio,
            avatar_url, avatar_asset_id, category, reason)
         VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9)
         ON CONFLICT (subject_id, reporter_id) WHERE resolved_at IS NULL DO NOTHING",
    )
    .bind(subject)
    .bind(actor)
    .bind(profile.username)
    .bind(profile.display_name)
    .bind(profile.bio)
    .bind(profile.avatar_url)
    .bind(asset)
    .bind(category)
    .bind(reason)
    .execute(&mut *tx)
    .await
    .map_err(db_error)?;
    tx.commit().await.map_err(db_error)?;
    Ok(inserted.rows_affected() == 1)
}

#[server]
pub async fn list_user_reports(
    expected: Option<Uuid>,
    resolved: bool,
    page: u32,
) -> Result<Vec<Summary>, ServerFnError> {
    let actor = super::moderation::moderator(expected).await?;
    list(&crate::db::get_pool(), actor, resolved, page).await
}

#[cfg(feature = "server")]
async fn list(
    pool: &sqlx::PgPool,
    actor: Uuid,
    resolved: bool,
    page: u32,
) -> Result<Vec<Summary>, ServerFnError> {
    use super::moderation::PAGE_SIZE;
    let order = if resolved { "DESC" } else { "ASC" };
    sqlx::query_as(&format!(
        "SELECT id, username, category, reported_at, status FROM user_reports
         WHERE (resolved_at IS NULL)=$1 AND subject_id IS DISTINCT FROM $4 ORDER BY id {order} LIMIT $2 OFFSET $3"
    ))
    .bind(!resolved)
    .bind((PAGE_SIZE + 1) as i64)
    .bind(i64::from(page) * PAGE_SIZE as i64)
    .bind(actor)
    .fetch_all(pool)
    .await
    .map_err(db_error)
}

#[server]
pub async fn user_report_detail(
    expected: Option<Uuid>,
    id: i64,
) -> Result<(Report, Option<Snapshot>), ServerFnError> {
    let actor = super::moderation::moderator(expected).await?;
    detail(&crate::db::get_pool(), actor, id).await
}

#[cfg(feature = "server")]
async fn detail(
    pool: &sqlx::PgPool,
    actor: Uuid,
    id: i64,
) -> Result<(Report, Option<Snapshot>), ServerFnError> {
    let report: Report = sqlx::query_as(
        "SELECT r.*, reporter.username AS reporter, reviewer.username AS reviewer,
            COALESCE($2 = r.reporter_id,false) AS involved
         FROM user_reports r LEFT JOIN users reporter ON reporter.id=r.reporter_id
         LEFT JOIN users reviewer ON reviewer.id=r.reviewer_id WHERE r.id=$1 AND r.subject_id IS DISTINCT FROM $2",
    )
    .bind(id)
    .bind(actor)
    .fetch_optional(pool)
    .await
    .map_err(db_error)?
    .ok_or_else(|| ServerFnError::new("Report unavailable."))?;
    let avatar = crate::db::managed_avatar_url_projection("u");
    let current = sqlx::query_as(&format!(
        "SELECT u.username, u.display_name, u.bio, {avatar} AS avatar_url FROM users u WHERE u.id=$1"))
        .bind(report.subject_id).fetch_optional(pool).await.map_err(db_error)?;
    Ok((report, current))
}

#[server]
pub async fn decide_user_report(
    expected: Option<Uuid>,
    id: i64,
    decision: Decision,
    rationale: String,
) -> Result<(), ServerFnError> {
    let actor = super::moderation::moderator(expected).await?;
    mutation_budget(actor)?;
    decide(&crate::db::get_pool(), actor, id, decision, &rationale).await
}

#[cfg(feature = "server")]
async fn decide(
    pool: &sqlx::PgPool,
    actor: Uuid,
    id: i64,
    decision: Decision,
    rationale: &str,
) -> Result<(), ServerFnError> {
    let rationale = validate_reason(rationale)?;
    let status = match decision {
        Decision::Uphold => "upheld",
        Decision::Dismiss => "dismissed",
    };
    let mut tx = pool.begin().await.map_err(db_error)?;
    let reporter_id: Option<Option<Uuid>> = sqlx::query_scalar(
        "UPDATE user_reports SET reviewer_id=$2, status=$3, rationale=$4, resolved_at=now()
         WHERE id=$1 AND resolved_at IS NULL AND subject_id IS DISTINCT FROM $2
            AND reporter_id IS DISTINCT FROM $2
         RETURNING reporter_id",
    )
    .bind(id)
    .bind(actor)
    .bind(status)
    .bind(rationale)
    .fetch_optional(&mut *tx)
    .await
    .map_err(db_error)?;
    let Some(reporter_id) = reporter_id else {
        return Err(ServerFnError::new(
            "This report is already resolved or unavailable for you to review.",
        ));
    };
    if let Some(reporter_id) = reporter_id {
        crate::db::notifications::notify_report_resolved(
            &mut tx,
            reporter_id,
            &format!("user_report_resolved:{id}:{reporter_id}"),
            "the account report you submitted",
        )
        .await
        .map_err(db_error)?;
    }
    tx.commit().await.map_err(db_error)
}

#[cfg(all(test, feature = "server"))]
mod tests {
    use super::*;
    use crate::test_utils::{insert_test_user, setup_test_db};

    async fn observed(pool: &sqlx::PgPool, user: &crate::db::User) -> Snapshot {
        Snapshot::from(
            &crate::db::get_public_user_profile(pool, &user.username)
                .await
                .unwrap()
                .unwrap(),
        )
    }

    #[tokio::test]
    async fn rejects_self_reports_invalid_reasons_and_changed_profiles() {
        let (_db, pool) = setup_test_db().await;
        let member = insert_test_user(&pool).await;
        let reporter = insert_test_user(&pool).await;
        let view = observed(&pool, &member).await;
        assert!(submit(&pool, member.id, member.id, &view, "spam", "test")
            .await
            .is_err());
        for (category, reason) in [
            ("invalid", "spam"),
            ("other", "  "),
            ("spam", &"a".repeat(2001)),
        ] {
            assert!(
                submit(&pool, reporter.id, member.id, &view, category, reason)
                    .await
                    .is_err()
            );
        }
        sqlx::query("UPDATE users SET bio='New bio' WHERE id=$1")
            .bind(member.id)
            .execute(&pool)
            .await
            .unwrap();
        assert!(submit(&pool, reporter.id, member.id, &view, "spam", "test")
            .await
            .is_err());
        assert!(list(&pool, reporter.id, false, 0).await.unwrap().is_empty());
    }

    #[tokio::test]
    async fn pending_reports_are_unique_and_decisions_are_independent_of_restrictions() {
        let (_db, pool) = setup_test_db().await;
        let member = insert_test_user(&pool).await;
        let reporter = insert_test_user(&pool).await;
        let reviewer = insert_test_user(&pool).await;
        let other = insert_test_user(&pool).await;
        let view = observed(&pool, &member).await;
        let send = || {
            submit(
                &pool,
                reporter.id,
                member.id,
                &view,
                "spam",
                "  Unsolicited messages  ",
            )
        };
        let (one, two) = tokio::join!(send(), send());
        assert_ne!(one.unwrap(), two.unwrap());
        let reports = list(&pool, reviewer.id, false, 0).await.unwrap();
        assert_eq!(reports.len(), 1);
        let id = reports[0].id;
        assert!(list(&pool, member.id, false, 0).await.unwrap().is_empty());
        assert!(detail(&pool, member.id, id).await.is_err());
        let (report, live) = detail(&pool, reporter.id, id).await.unwrap();
        assert!(report.involved && live.as_ref() == Some(&view));
        assert_eq!(report.reason, "Unsolicited messages");
        for actor in [member.id, reporter.id] {
            assert!(decide(&pool, actor, id, Decision::Dismiss, "conflict")
                .await
                .is_err());
        }
        assert!(decide(&pool, reviewer.id, id, Decision::Uphold, " ")
            .await
            .is_err());
        let (first, second) = tokio::join!(
            decide(&pool, reviewer.id, id, Decision::Uphold, "Confirmed"),
            decide(
                &pool,
                other.id,
                id,
                Decision::Dismiss,
                "Insufficient evidence"
            )
        );
        assert_ne!(first.is_ok(), second.is_ok());
        assert!(list(&pool, reviewer.id, false, 0).await.unwrap().is_empty());
        let resolved = list(&pool, reviewer.id, true, 0).await.unwrap();
        assert_eq!(resolved.len(), 1);
        assert_eq!(
            resolved[0].status,
            if first.is_ok() { "upheld" } else { "dismissed" }
        );
        assert!(send().await.unwrap());
        assert!(submit(
            &pool,
            other.id,
            member.id,
            &view,
            "other",
            "Additional details"
        )
        .await
        .unwrap());
        assert_eq!(list(&pool, reviewer.id, false, 0).await.unwrap().len(), 2);
        assert_eq!(
            sqlx::query_scalar::<_, i64>("SELECT count(*) FROM account_restrictions")
                .fetch_one(&pool)
                .await
                .unwrap(),
            0
        );
    }

    #[tokio::test]
    async fn retained_evidence_survives_profile_changes_and_deleted_accounts() {
        let (_db, pool) = setup_test_db().await;
        let member = insert_test_user(&pool).await;
        let reporter = insert_test_user(&pool).await;
        let reviewer = insert_test_user(&pool).await;
        let view = observed(&pool, &member).await;
        submit(
            &pool,
            reporter.id,
            member.id,
            &view,
            "impersonation",
            "Copied profile",
        )
        .await
        .unwrap();
        let id = list(&pool, reviewer.id, false, 0).await.unwrap()[0].id;
        sqlx::query("UPDATE users SET username='renamed', bio='Changed' WHERE id=$1")
            .bind(member.id)
            .execute(&pool)
            .await
            .unwrap();
        let (report, live) = detail(&pool, reviewer.id, id).await.unwrap();
        assert!(report.snapshot == view);
        assert_eq!(live.unwrap().username, "renamed");
        for user in [member.id, reporter.id] {
            crate::db::delete_user(&pool, user).await.unwrap();
        }
        decide(
            &pool,
            reviewer.id,
            id,
            Decision::Uphold,
            "Verified original",
        )
        .await
        .unwrap();
        let (report, live) = detail(&pool, reviewer.id, id).await.unwrap();
        assert!(report.snapshot == view && live.is_none());
        assert!(report.subject_id.is_none() && report.reporter.is_none());
        assert_eq!(report.reviewer.as_deref(), Some(reviewer.username.as_str()));
        assert_eq!(report.rationale.as_deref(), Some("Verified original"));
    }

    #[tokio::test]
    async fn resolved_report_notifies_reporter_without_leaking_rationale() {
        let (_db, pool) = setup_test_db().await;
        let reporter = insert_test_user(&pool).await;
        let member = insert_test_user(&pool).await;
        let reviewer = insert_test_user(&pool).await;
        let view = observed(&pool, &member).await;
        submit(
            &pool,
            reporter.id,
            member.id,
            &view,
            "spam",
            "Spam profile bio",
        )
        .await
        .unwrap();
        let id = list(&pool, reviewer.id, false, 0).await.unwrap()[0].id;
        decide(
            &pool,
            reviewer.id,
            id,
            Decision::Dismiss,
            "Internal moderator note: not spam",
        )
        .await
        .unwrap();
        let page = crate::db::notifications::list_notifications(
            &pool,
            reporter.id,
            crate::notifications::NotificationFilter::All,
            None,
            10,
        )
        .await
        .unwrap();
        assert_eq!(page.items.len(), 1);
        assert_eq!(
            page.items[0].kind,
            crate::notifications::NotificationKind::ModerationNotice
        );
        assert!(!page.items[0].body.contains("Internal moderator note"));
    }
}
