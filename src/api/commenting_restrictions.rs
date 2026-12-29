use chrono::{DateTime, Utc};
use dioxus::prelude::*;
use serde::{Deserialize, Serialize};
use uuid::Uuid;

#[derive(Clone, Copy, PartialEq, Eq, Serialize, Deserialize)]
pub enum RestrictionKind {
    Account,
    Commenting,
    Publishing,
}

impl RestrictionKind {
    pub fn label(self) -> &'static str {
        match self {
            Self::Account => "Account",
            Self::Commenting => "Commenting",
            Self::Publishing => "Recipe publishing",
        }
    }

    #[cfg(feature = "server")]
    fn table(self) -> &'static str {
        match self {
            Self::Account => "account_restrictions",
            Self::Commenting => "commenting_restrictions",
            Self::Publishing => "recipe_publishing_restrictions",
        }
    }
}

pub const PUBLISHING_RESTRICTED: &str =
    "Recipe publishing is restricted. You can still save private drafts.";

pub fn publishing_denied(error: &ServerFnError) -> bool {
    matches!(error, ServerFnError::ServerError {message, ..} if message == PUBLISHING_RESTRICTED)
}

#[derive(Clone, Copy, Debug, PartialEq, Serialize, Deserialize)]
#[cfg_attr(feature = "server", derive(sqlx::FromRow))]
pub struct PostingPause {
    pub ends_at: Option<DateTime<Utc>>,
}

impl PostingPause {
    pub fn message(self) -> String {
        match self.ends_at {
            Some(end) => format!("You can post comments and replies again on {}.", stamp(end)),
            None => "Your ability to post comments and replies is restricted indefinitely.".into(),
        }
    }
}

pub fn stamp(time: DateTime<Utc>) -> String {
    time.format("%b %-d, %Y at %H:%M:%S UTC").to_string()
}

#[derive(Clone, PartialEq, Serialize, Deserialize)]
#[cfg_attr(feature = "server", derive(sqlx::FromRow))]
pub struct Restriction {
    pub id: i64,
    pub applied_by: String,
    pub applied_at: DateTime<Utc>,
    pub reason: String,
    pub ends_at: Option<DateTime<Utc>>,
    pub lifted_by: Option<String>,
    pub lifted_at: Option<DateTime<Utc>>,
    pub lift_reason: Option<String>,
    pub active: bool,
}

#[derive(Clone, Copy, Serialize, Deserialize)]
pub enum Action {
    Apply {
        ends_at: Option<DateTime<Utc>>,
        previous: Option<i64>,
    },
    Lift {
        restriction: i64,
    },
}

#[cfg(feature = "server")]
fn db_error(error: sqlx::Error) -> ServerFnError {
    tracing::error!(%error, "Account restriction query failed");
    ServerFnError::new("Could not access account restrictions.")
}

#[cfg(feature = "server")]
pub(crate) async fn active_pause<'e>(
    db: impl sqlx::PgExecutor<'e>,
    kind: RestrictionKind,
    user: Uuid,
) -> Result<Option<PostingPause>, sqlx::Error> {
    sqlx::query_as(&format!(
        "SELECT ends_at FROM {} WHERE user_id=$1 AND lifted_at IS NULL
        AND (ends_at IS NULL OR ends_at > statement_timestamp()) ORDER BY id DESC LIMIT 1",
        kind.table()
    ))
    .bind(user)
    .fetch_optional(db)
    .await
}

#[server]
pub async fn my_posting_pause(
    expected: Option<Uuid>,
) -> Result<Option<PostingPause>, ServerFnError> {
    let user = crate::auth::account_binding::require_form_account(expected).await?;
    active_pause(&crate::db::get_pool(), RestrictionKind::Commenting, user)
        .await
        .map_err(db_error)
}

#[server]
pub async fn publication_pause(
    expected: Option<Uuid>,
    recipe: Option<Uuid>,
) -> Result<Option<PostingPause>, ServerFnError> {
    let user = crate::auth::account_binding::require_form_account(expected).await?;
    let pool = crate::db::get_pool();
    let pause = active_pause(&pool, RestrictionKind::Publishing, user)
        .await
        .map_err(db_error)?;
    if pause.is_some() {
        if let Some(id) = recipe {
            let private: bool = sqlx::query_scalar("SELECT EXISTS(SELECT 1 FROM recipes WHERE id=$1 AND user_id=$2 AND COALESCE(visibility_after_restore, visibility)='private')")
                .bind(id).bind(user).fetch_one(&pool).await.map_err(db_error)?;
            if private {
                return Ok(None);
            }
        }
    }
    Ok(pause)
}

#[cfg(feature = "server")]
pub(super) async fn require_posting_access(
    tx: &mut sqlx::Transaction<'_, sqlx::Postgres>,
    user: Uuid,
) -> Result<(), ServerFnError> {
    // A moderation change takes the conflicting user lock before changing the restriction.
    sqlx::query("SELECT id FROM users WHERE id=$1 FOR SHARE")
        .bind(user)
        .fetch_one(&mut **tx)
        .await
        .map_err(db_error)?;
    if let Some(pause) = active_pause(&mut **tx, RestrictionKind::Commenting, user)
        .await
        .map_err(db_error)?
    {
        return Err(ServerFnError::new(pause.message()));
    }
    Ok(())
}

#[derive(Clone, PartialEq, Serialize, Deserialize)]
pub struct RestrictionHistory {
    pub rows: Vec<Restriction>,
    pub protected: bool,
}

#[cfg(feature = "server")]
fn protected_account(actor: Uuid, kind: RestrictionKind, user: Uuid) -> bool {
    kind == RestrictionKind::Account && (actor == user || super::moderation::is_moderator(user))
}

#[server]
pub async fn restriction_history(
    expected: Option<Uuid>,
    kind: RestrictionKind,
    user: Uuid,
    page: u32,
) -> Result<RestrictionHistory, ServerFnError> {
    let actor = super::moderation::moderator(expected).await?;
    Ok(RestrictionHistory {
        rows: history(&crate::db::get_pool(), kind, user, page).await?,
        protected: protected_account(actor, kind, user),
    })
}

#[cfg(feature = "server")]
async fn history(
    pool: &sqlx::PgPool,
    kind: RestrictionKind,
    user: Uuid,
    page: u32,
) -> Result<Vec<Restriction>, ServerFnError> {
    sqlx::query_as(&format!("SELECT r.id,COALESCE(a.username,'Former moderator') AS applied_by,r.applied_at,r.reason,r.ends_at,
        l.username AS lifted_by,r.lifted_at,r.lift_reason,
        r.lifted_at IS NULL AND (r.ends_at IS NULL OR r.ends_at>statement_timestamp()) AS active
        FROM {} r LEFT JOIN users a ON a.id=r.applied_by LEFT JOIN users l ON l.id=r.lifted_by
        WHERE r.user_id=$1 ORDER BY r.id DESC LIMIT $2 OFFSET $3",kind.table()))
        .bind(user).bind(super::moderation::PAGE_SIZE as i64+1).bind(i64::from(page)*super::moderation::PAGE_SIZE as i64)
        .fetch_all(pool).await.map_err(db_error)
}

#[server]
pub async fn change_restriction(
    expected: Option<Uuid>,
    kind: RestrictionKind,
    user: Uuid,
    action: Action,
    reason: String,
) -> Result<(), ServerFnError> {
    let actor = super::moderation::moderator(expected).await?;
    crate::security::enforce_user_request_budget(actor, crate::security::RequestClass::Mutation)
        .map_err(|_| ServerFnError::new("Please try again later."))?;
    update(&crate::db::get_pool(), actor, kind, user, action, &reason).await
}

#[cfg(feature = "server")]
async fn update(
    pool: &sqlx::PgPool,
    actor: Uuid,
    kind: RestrictionKind,
    user: Uuid,
    action: Action,
    reason: &str,
) -> Result<(), ServerFnError> {
    let protected = protected_account(actor, kind, user);
    update_with_protection(pool, actor, kind, user, action, reason, protected).await
}

#[cfg(feature = "server")]
async fn update_with_protection(
    pool: &sqlx::PgPool,
    actor: Uuid,
    kind: RestrictionKind,
    user: Uuid,
    action: Action,
    reason: &str,
    protected: bool,
) -> Result<(), ServerFnError> {
    if kind == RestrictionKind::Account && actor == user {
        return Err(ServerFnError::new(
            "You cannot change your own account suspension.",
        ));
    }
    if protected && matches!(action, Action::Apply { .. }) {
        return Err(ServerFnError::new(
            "Moderator accounts cannot be suspended.",
        ));
    }
    let reason = reason.trim();
    if reason.is_empty() || reason.chars().count() > 2000 {
        return Err(ServerFnError::new(
            "Enter a reason of 1 to 2000 characters.",
        ));
    }
    let mut tx = pool.begin().await.map_err(db_error)?;
    sqlx::query("SELECT id FROM users WHERE id=$1 FOR NO KEY UPDATE")
        .bind(user)
        .fetch_optional(&mut *tx)
        .await
        .map_err(db_error)?
        .ok_or_else(|| ServerFnError::new("Account unavailable."))?;
    let changed =
        || ServerFnError::new("The restriction changed. Review its current status and try again.");
    match action {
        Action::Apply { ends_at, previous } => {
            let latest: Option<i64> = sqlx::query_scalar(&format!(
                "SELECT id FROM {} WHERE user_id=$1 ORDER BY id DESC LIMIT 1",
                kind.table()
            ))
            .bind(user)
            .fetch_optional(&mut *tx)
            .await
            .map_err(db_error)?;
            if latest != previous
                || active_pause(&mut *tx, kind, user)
                    .await
                    .map_err(db_error)?
                    .is_some()
            {
                return Err(changed());
            }
            let saved = sqlx::query(&format!(
                "INSERT INTO {}(user_id,applied_by,reason,ends_at)
                SELECT $1,$2,$3,$4 WHERE $4::timestamptz IS NULL OR $4>statement_timestamp()",
                kind.table()
            ))
            .bind(user)
            .bind(actor)
            .bind(reason)
            .bind(ends_at)
            .execute(&mut *tx)
            .await
            .map_err(db_error)?;
            if saved.rows_affected() == 0 {
                return Err(ServerFnError::new("Choose an end time in the future."));
            }
            if kind == RestrictionKind::Account {
                // Session creation takes the same user lock. Every login either sees the
                // suspension or commits before this UPDATE, which invalidates its token.
                sqlx::query(
                    "UPDATE sessions SET revoked = TRUE WHERE user_id = $1 AND NOT revoked",
                )
                .bind(user)
                .execute(&mut *tx)
                .await
                .map_err(db_error)?;
            }
            let title = match kind {
                RestrictionKind::Account => "Your account has been restricted",
                RestrictionKind::Commenting => "Your commenting access has been restricted",
                RestrictionKind::Publishing => "Your recipe publishing access has been restricted",
            };
            let body = match ends_at {
                Some(end) => format!(
                    "This restriction is active until {}. You can review our community standards in Terms.",
                    end.format("%b %-d, %Y at %H:%M UTC")
                ),
                None => {
                    "This restriction is currently in effect. You can review our community standards in Terms."
                        .into()
                }
            };
            crate::db::notifications::create_notification_in_tx(
                &mut tx,
                crate::db::notifications::NewNotification::new(
                    user,
                    crate::notifications::NotificationKind::ModerationNotice,
                    title,
                )
                .body(&body)
                .target_url("/terms"),
            )
            .await
            .map_err(db_error)?;
        }
        Action::Lift { restriction } => {
            let saved = sqlx::query(&format!("UPDATE {} SET lifted_at=statement_timestamp(),lifted_by=$3,lift_reason=$4
                WHERE id=$1 AND user_id=$2 AND lifted_at IS NULL AND (ends_at IS NULL OR ends_at>statement_timestamp())",kind.table()))
                .bind(restriction).bind(user).bind(actor).bind(reason).execute(&mut *tx).await.map_err(db_error)?;
            if saved.rows_affected() == 0 {
                return Err(changed());
            }
            let (title, body) = match kind {
                RestrictionKind::Account => (
                    "Your account restriction has been lifted",
                    "You can use your account normally again.",
                ),
                RestrictionKind::Commenting => (
                    "Your commenting access has been restored",
                    "You can use this feature normally again.",
                ),
                RestrictionKind::Publishing => (
                    "Your recipe publishing access has been restored",
                    "You can use this feature normally again.",
                ),
            };
            let dedupe = format!("restriction_lift:{}:{restriction}", kind.table());
            crate::db::notifications::create_notification_in_tx(
                &mut tx,
                crate::db::notifications::NewNotification::new(
                    user,
                    crate::notifications::NotificationKind::ModerationNotice,
                    title,
                )
                .body(body)
                .dedupe(&dedupe),
            )
            .await
            .map_err(db_error)?;
        }
    }
    tx.commit().await.map_err(db_error)
}

#[cfg(all(test, feature = "server"))]
mod tests {
    use super::*;
    use crate::api::comments::{apply, read_thread, Change};
    use crate::test_utils::{insert_test_recipe, insert_test_user, setup_test_db};

    #[tokio::test]
    async fn account_ban_revokes_all_sessions_and_lift_requires_a_fresh_login() {
        use crate::auth::session::{self, SessionError};
        use RestrictionKind::Account;

        session::set_test_secret("account-restriction-test-secret-32-bytes");
        let (_db, pool) = setup_test_db().await;
        let cook = insert_test_user(&pool).await.id;
        let moderator = insert_test_user(&pool).await.id;
        let recipe = insert_test_recipe(&pool, cook, "public").await;
        let first = session::create_session(&pool, cook).await.unwrap();
        let second = session::create_session(&pool, cook).await.unwrap();
        let other = session::create_session(&pool, moderator).await.unwrap();
        let ban = Action::Apply {
            ends_at: None,
            previous: None,
        };
        assert!(update(&pool, moderator, Account, moderator, ban, "Self")
            .await
            .is_err());
        assert!(update(&pool, moderator, Account, cook, ban, "  ")
            .await
            .is_err());
        assert_eq!(session::verify_session(&pool, &first).await, Ok(cook));
        update(
            &pool,
            moderator,
            RestrictionKind::Commenting,
            cook,
            ban,
            "Spam",
        )
        .await
        .unwrap();
        update(&pool, moderator, Account, cook, ban, "Repeated spam")
            .await
            .unwrap();
        assert!(update(&pool, moderator, Account, cook, ban, "Duplicate")
            .await
            .is_err());
        for token in [&first, &second] {
            assert_eq!(
                session::verify_session(&pool, token).await,
                Err(SessionError::SessionInvalid)
            );
            assert_eq!(
                session::refresh_session(&pool, token).await,
                Err(SessionError::SessionInvalid)
            );
        }
        assert_eq!(session::verify_session(&pool, &other).await, Ok(moderator));
        assert_eq!(
            session::create_session(&pool, cook).await,
            Err(SessionError::AccountRestricted {
                reason: "Repeated spam".into(),
                ends_at: None,
            })
        );
        let public: bool =
            sqlx::query_scalar("SELECT visibility='public' FROM recipes WHERE id=$1")
                .bind(recipe.id)
                .fetch_one(&pool)
                .await
                .unwrap();
        assert!(public);
        let decisions = history(&pool, Account, cook, 0).await.unwrap();
        assert_eq!(decisions.len(), 1);
        assert!(decisions[0].active);
        let id = decisions[0].id;
        let lift = Action::Lift { restriction: id };
        update(&pool, moderator, Account, cook, lift, "Appeal accepted")
            .await
            .unwrap();
        assert!(update(&pool, moderator, Account, cook, lift, "Stale")
            .await
            .is_err());
        assert!(update(&pool, moderator, Account, cook, ban, "Stale")
            .await
            .is_err());
        assert_eq!(
            session::verify_session(&pool, &first).await,
            Err(SessionError::SessionInvalid)
        );
        let fresh = session::create_session(&pool, cook).await.unwrap();
        assert!(active_pause(&pool, RestrictionKind::Commenting, cook)
            .await
            .unwrap()
            .is_some());

        let until = Utc::now() + chrono::Duration::hours(1);
        update(
            &pool,
            moderator,
            Account,
            cook,
            Action::Apply {
                ends_at: Some(until),
                previous: Some(id),
            },
            "Temporary suspension",
        )
        .await
        .unwrap();
        assert!(matches!(
            session::create_session(&pool, cook).await,
            Err(SessionError::AccountRestricted {
                ends_at: Some(_),
                ..
            })
        ));
        sqlx::query("UPDATE account_restrictions SET applied_at=now()-interval '2 hours', ends_at=now()-interval '1 hour' WHERE user_id=$1 AND lifted_at IS NULL")
            .bind(cook).execute(&pool).await.unwrap();
        assert!(session::create_session(&pool, cook).await.is_ok());
        assert_eq!(
            session::verify_session(&pool, &fresh).await,
            Err(SessionError::SessionInvalid)
        );
        let decisions = history(&pool, Account, cook, 0).await.unwrap();
        assert!(decisions.iter().all(|r| !r.active));
        assert_eq!(decisions[1].lift_reason.as_deref(), Some("Appeal accepted"));
        session::clear_test_secret();
    }

    #[tokio::test]
    async fn promoted_moderator_can_only_be_reinstated_by_another_moderator() {
        use crate::auth::session::{self, SessionError};
        use RestrictionKind::Account;

        session::set_test_secret("account-restriction-test-secret-32-bytes");
        let (_db, pool) = setup_test_db().await;
        let moderator = insert_test_user(&pool).await.id;
        let member = insert_test_user(&pool).await.id;
        let ban = Action::Apply {
            ends_at: None,
            previous: None,
        };
        update(&pool, moderator, Account, member, ban, "Spam")
            .await
            .unwrap();
        let id = history(&pool, Account, member, 0).await.unwrap()[0].id;

        // Simulate promotion without changing the process-wide moderator list.
        let after_promotion = |actor, action| {
            update_with_protection(&pool, actor, Account, member, action, "Role change", true)
        };
        let lift = Action::Lift { restriction: id };
        assert!(after_promotion(member, lift).await.is_err());
        assert!(matches!(
            session::create_session(&pool, member).await,
            Err(SessionError::AccountRestricted { .. })
        ));

        after_promotion(moderator, lift).await.unwrap();
        let token = session::create_session(&pool, member).await.unwrap();
        // Supply the current id so only the role guard can reject a fresh ban.
        let reapply = Action::Apply {
            ends_at: None,
            previous: Some(id),
        };
        assert!(after_promotion(moderator, reapply).await.is_err());
        assert_eq!(session::verify_session(&pool, &token).await, Ok(member));
        let rows = history(&pool, Account, member, 0).await.unwrap();
        assert_eq!(rows.len(), 1);
        assert!(!rows[0].active);
        assert_eq!(rows[0].lift_reason.as_deref(), Some("Role change"));
        session::clear_test_secret();
    }

    #[tokio::test]
    async fn account_login_rechecks_a_suspension_after_waiting_for_the_user_lock() {
        use crate::auth::session::{self, SessionError};
        session::set_test_secret("account-restriction-test-secret-32-bytes");
        let (_db, pool) = setup_test_db().await;
        let user = insert_test_user(&pool).await.id;
        let mut tx = pool.begin().await.unwrap();
        sqlx::query("SELECT id FROM users WHERE id=$1 FOR NO KEY UPDATE")
            .bind(user)
            .fetch_one(&mut *tx)
            .await
            .unwrap();
        let login = session::create_session(&pool, user);
        tokio::pin!(login);
        assert!(
            tokio::time::timeout(std::time::Duration::from_millis(100), &mut login)
                .await
                .is_err()
        );
        sqlx::query("INSERT INTO account_restrictions(user_id,reason) VALUES ($1,'Under review')")
            .bind(user)
            .execute(&mut *tx)
            .await
            .unwrap();
        tx.commit().await.unwrap();
        assert!(matches!(
            login.await,
            Err(SessionError::AccountRestricted { .. })
        ));
        let count: i64 = sqlx::query_scalar("SELECT count(*) FROM sessions WHERE user_id=$1")
            .bind(user)
            .fetch_one(&pool)
            .await
            .unwrap();
        assert_eq!(count, 0);
        session::clear_test_secret();
    }

    #[tokio::test]
    async fn publishing_restriction_preserves_drafts_until_lift_or_expiry() {
        use crate::db::{self, DbError};
        use RestrictionKind::{Commenting, Publishing};

        let (_db, pool) = setup_test_db().await;
        let user = insert_test_user(&pool).await.id;
        let moderator = insert_test_user(&pool).await.id;
        let mut payload: db::diff::RecipeDraftPayload = serde_json::from_value(serde_json::json!({
            "title":"Soup", "initial_visibility":"public",
            "ingredients":[{"id":Uuid::new_v4(),"name":"beans","amount":"1","unit":"cup"}],
            "instructions":[{"id":Uuid::new_v4(),"text":"Simmer."}], "equipment":[], "images":[], "tags":[]
        }))
        .unwrap();
        let shared = db::create_published_recipe(&pool, user, &payload, None)
            .await
            .unwrap();
        let edit = db::create_edit_draft(&pool, shared.id, user).await.unwrap();
        payload.title = "Pasta".into();
        payload.initial_visibility = Some("private".into());
        let private = db::create_published_recipe(&pool, user, &payload, None)
            .await
            .unwrap();

        let apply = |ends_at, previous| {
            update(
                &pool,
                moderator,
                Publishing,
                user,
                Action::Apply { ends_at, previous },
                "Repeated spam",
            )
        };
        apply(None, None).await.unwrap();
        assert!(active_pause(&pool, Commenting, user)
            .await
            .unwrap()
            .is_none());
        let first = history(&pool, Publishing, user, 0).await.unwrap().remove(0);
        assert!(first.active && first.ends_at.is_none());

        payload.title = "Stew".into();
        let draft = db::create_new_recipe_draft(&pool, user, &payload)
            .await
            .unwrap();
        payload.description = Some("Saved during restriction".into());
        db::update_recipe_draft(&pool, draft.id, user, draft.revision, &payload)
            .await
            .unwrap();
        for id in [edit.id, draft.id] {
            assert!(matches!(
                db::publish_recipe_draft(&pool, id, user, None).await,
                Err(DbError::PublishingRestricted)
            ));
        }
        assert!(matches!(
            db::restore_recipe_version(&pool, shared.id, user, 1, 1).await,
            Err(DbError::PublishingRestricted)
        ));
        assert_eq!(
            db::get_recipe_by_id_and_owner(&pool, shared.id, user)
                .await
                .unwrap()
                .visibility,
            "public"
        );
        db::update_recipe_visibility(&pool, shared.id, user, "unlisted")
            .await
            .unwrap();
        assert!(matches!(
            db::restore_recipe_version(&pool, shared.id, user, 1, 1).await,
            Err(DbError::PublishingRestricted)
        ));
        assert!(matches!(
            db::update_recipe_visibility(&pool, shared.id, user, "public").await,
            Err(DbError::PublishingRestricted)
        ));

        for visibility in ["unlisted", "public"] {
            assert!(matches!(
                db::update_recipe_visibility(&pool, private.id, user, visibility).await,
                Err(DbError::PublishingRestricted)
            ));
            assert!(matches!(
                db::publish_snapshot_with_visibility(
                    &pool,
                    private.id,
                    user,
                    1,
                    &payload.content,
                    None,
                    Some(visibility)
                )
                .await,
                Err(DbError::PublishingRestricted)
            ));
        }
        assert_eq!(
            db::get_latest_recipe_version(&pool, private.id)
                .await
                .unwrap()
                .version_number,
            1
        );
        db::restore_recipe_version(&pool, private.id, user, 1, 1)
            .await
            .unwrap();

        update(
            &pool,
            moderator,
            Publishing,
            user,
            Action::Lift {
                restriction: first.id,
            },
            "Appeal accepted",
        )
        .await
        .unwrap();
        let published = db::publish_recipe_draft(&pool, draft.id, user, None)
            .await
            .unwrap();
        assert_eq!(published.description, payload.description);

        apply(
            Some(Utc::now() + chrono::Duration::hours(1)),
            Some(first.id),
        )
        .await
        .unwrap();
        assert!(matches!(
            db::publish_recipe_draft(&pool, edit.id, user, None).await,
            Err(DbError::PublishingRestricted)
        ));
        sqlx::query("UPDATE recipe_publishing_restrictions SET applied_at=now()-interval '2 hours', ends_at=now()-interval '1 hour' WHERE user_id=$1 AND lifted_at IS NULL")
            .bind(user).execute(&pool).await.unwrap();
        db::publish_recipe_draft(&pool, edit.id, user, None)
            .await
            .unwrap();
        let rows = history(&pool, Publishing, user, 0).await.unwrap();
        assert_eq!(rows.len(), 2);
        assert!(!rows[0].active && rows[0].lifted_at.is_none());
        assert_eq!(rows[1].lift_reason.as_deref(), Some("Appeal accepted"));
    }

    #[tokio::test]
    async fn restriction_lifecycle_controls_only_new_comments_and_replies() {
        let (_db, pool) = setup_test_db().await;
        let cook = insert_test_user(&pool).await.id;
        let moderator = insert_test_user(&pool).await;
        let second = insert_test_user(&pool).await;
        let recipe = insert_test_recipe(&pool, cook, "public").await.id;
        sqlx::query("INSERT INTO recipe_versions(recipe_id,version_number,snapshot) VALUES($1,1,'{}') ON CONFLICT DO NOTHING")
            .bind(recipe).execute(&pool).await.unwrap();
        let publish = |parent| {
            apply(
                &pool,
                cook,
                recipe,
                Change::Publish {
                    parent,
                    body: "A cooking note".into(),
                    request_id: Uuid::new_v4(),
                },
            )
        };
        publish(None).await.unwrap();
        let root = read_thread(&pool, recipe, None, 0, None).await.unwrap()[0].id;
        let future = Some(Utc::now() + chrono::Duration::days(7));
        let timed = Action::Apply {
            ends_at: future,
            previous: None,
        };
        let modify = |actor, action, note| {
            update(
                &pool,
                actor,
                RestrictionKind::Commenting,
                cook,
                action,
                note,
            )
        };
        assert!(modify(moderator.id, timed, " ").await.is_err());
        assert!(modify(
            moderator.id,
            Action::Apply {
                ends_at: Some(Utc::now()),
                previous: None
            },
            "Past date"
        )
        .await
        .is_err());
        let (a, b) = tokio::join!(
            modify(moderator.id, timed, "Repeated spam"),
            modify(second.id, timed, "Repeated spam")
        );
        assert_ne!(a.is_ok(), b.is_ok());
        let restrictions = history(&pool, RestrictionKind::Commenting, cook, 0)
            .await
            .unwrap();
        assert_eq!(restrictions.len(), 1);
        let first = &restrictions[0];
        assert_eq!(
            first.applied_by,
            if a.is_ok() {
                &moderator.username
            } else {
                &second.username
            }
            .as_str()
        );
        assert!(first.active && first.reason == "Repeated spam");
        for parent in [None, Some(root)] {
            assert!(publish(parent)
                .await
                .unwrap_err()
                .to_string()
                .contains("again on"));
        }
        assert_eq!(
            read_thread(&pool, recipe, None, 0, Some(cook))
                .await
                .unwrap()
                .len(),
            1
        );
        apply(
            &pool,
            cook,
            recipe,
            Change::SetLike {
                id: root,
                liked: true,
            },
        )
        .await
        .unwrap();

        // Move the scheduled restriction into the past to exercise natural expiry.
        sqlx::query("UPDATE commenting_restrictions SET applied_at=now()-interval '2 days',ends_at=now()-interval '1 day' WHERE id=$1")
            .bind(first.id).execute(&pool).await.unwrap();
        publish(Some(root)).await.unwrap();
        let indefinite = Action::Apply {
            ends_at: None,
            previous: Some(first.id),
        };
        modify(moderator.id, indefinite, "Repeat violation")
            .await
            .unwrap();
        let rows = history(&pool, RestrictionKind::Commenting, cook, 0)
            .await
            .unwrap();
        assert!(rows[0].active && rows[0].ends_at.is_none() && !rows[1].active);
        assert!(publish(None)
            .await
            .unwrap_err()
            .to_string()
            .contains("indefinitely"));
        assert!(modify(
            moderator.id,
            Action::Lift {
                restriction: first.id
            },
            "Stale"
        )
        .await
        .is_err());
        let lift = Action::Lift {
            restriction: rows[0].id,
        };
        assert!(modify(second.id, lift, " ").await.is_err());
        modify(second.id, lift, "Appeal accepted").await.unwrap();
        assert!(modify(second.id, lift, "Retry").await.is_err());
        publish(None).await.unwrap();
        let records = history(&pool, RestrictionKind::Commenting, cook, 0)
            .await
            .unwrap();
        assert_eq!(records.len(), 2);
        assert_eq!(
            records[0].lifted_by.as_deref(),
            Some(second.username.as_str())
        );
        assert_eq!(records[0].lift_reason.as_deref(), Some("Appeal accepted"));
        assert!(!records[0].active && records[0].lifted_at.is_some());

        let notices = crate::db::notifications::list_notifications(
            &pool,
            cook,
            crate::notifications::NotificationFilter::All,
            None,
            10,
        )
        .await
        .unwrap();
        assert!(notices.items.iter().any(|n| n.kind
            == crate::notifications::NotificationKind::ModerationNotice
            && n.title == "Your commenting access has been restricted"));
        assert!(notices.items.iter().any(|n| n.kind
            == crate::notifications::NotificationKind::ModerationNotice
            && n.title == "Your commenting access has been restored"));
        for item in &notices.items {
            assert!(!item.body.contains("Appeal accepted"));
        }
    }
}
