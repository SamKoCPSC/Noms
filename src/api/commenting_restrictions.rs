use chrono::{DateTime, Utc};
use dioxus::prelude::*;
use serde::{Deserialize, Serialize};
use uuid::Uuid;

#[derive(Clone, Copy, PartialEq, Serialize, Deserialize)]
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
    tracing::error!(%error, "Commenting restriction query failed");
    ServerFnError::new("Could not access commenting restrictions.")
}

#[cfg(feature = "server")]
async fn active_pause<'e>(
    db: impl sqlx::PgExecutor<'e>,
    user: Uuid,
) -> Result<Option<PostingPause>, ServerFnError> {
    sqlx::query_as(
        "SELECT ends_at FROM commenting_restrictions WHERE user_id=$1 AND lifted_at IS NULL
        AND (ends_at IS NULL OR ends_at > statement_timestamp()) ORDER BY id DESC LIMIT 1",
    )
    .bind(user)
    .fetch_optional(db)
    .await
    .map_err(db_error)
}

#[server]
pub async fn my_posting_pause(
    expected: Option<Uuid>,
) -> Result<Option<PostingPause>, ServerFnError> {
    let user = crate::auth::account_binding::require_form_account(expected).await?;
    active_pause(&crate::db::get_pool(), user).await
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
    if let Some(pause) = active_pause(&mut **tx, user).await? {
        return Err(ServerFnError::new(pause.message()));
    }
    Ok(())
}

#[server]
pub async fn restriction_history(
    expected: Option<Uuid>,
    user: Uuid,
    page: u32,
) -> Result<Vec<Restriction>, ServerFnError> {
    super::moderation::moderator(expected).await?;
    history(&crate::db::get_pool(), user, page).await
}

#[cfg(feature = "server")]
async fn history(
    pool: &sqlx::PgPool,
    user: Uuid,
    page: u32,
) -> Result<Vec<Restriction>, ServerFnError> {
    sqlx::query_as("SELECT r.id,COALESCE(a.username,'Former moderator') AS applied_by,r.applied_at,r.reason,r.ends_at,
        l.username AS lifted_by,r.lifted_at,r.lift_reason,
        r.lifted_at IS NULL AND (r.ends_at IS NULL OR r.ends_at>statement_timestamp()) AS active
        FROM commenting_restrictions r LEFT JOIN users a ON a.id=r.applied_by LEFT JOIN users l ON l.id=r.lifted_by
        WHERE r.user_id=$1 ORDER BY r.id DESC LIMIT $2 OFFSET $3")
        .bind(user).bind(super::moderation::PAGE_SIZE as i64+1).bind(i64::from(page)*super::moderation::PAGE_SIZE as i64)
        .fetch_all(pool).await.map_err(db_error)
}

#[server]
pub async fn change_restriction(
    expected: Option<Uuid>,
    user: Uuid,
    action: Action,
    reason: String,
) -> Result<(), ServerFnError> {
    let actor = super::moderation::moderator(expected).await?;
    crate::security::enforce_user_request_budget(actor, crate::security::RequestClass::Mutation)
        .map_err(|_| ServerFnError::new("Please try again later."))?;
    update(&crate::db::get_pool(), actor, user, action, &reason).await
}

#[cfg(feature = "server")]
async fn update(
    pool: &sqlx::PgPool,
    actor: Uuid,
    user: Uuid,
    action: Action,
    reason: &str,
) -> Result<(), ServerFnError> {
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
            let latest: Option<i64> = sqlx::query_scalar(
                "SELECT id FROM commenting_restrictions WHERE user_id=$1 ORDER BY id DESC LIMIT 1",
            )
            .bind(user)
            .fetch_optional(&mut *tx)
            .await
            .map_err(db_error)?;
            if latest != previous || active_pause(&mut *tx, user).await?.is_some() {
                return Err(changed());
            }
            let saved = sqlx::query(
                "INSERT INTO commenting_restrictions(user_id,applied_by,reason,ends_at)
                SELECT $1,$2,$3,$4 WHERE $4::timestamptz IS NULL OR $4>statement_timestamp()",
            )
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
        }
        Action::Lift { restriction } => {
            let saved = sqlx::query("UPDATE commenting_restrictions SET lifted_at=statement_timestamp(),lifted_by=$3,lift_reason=$4
                WHERE id=$1 AND user_id=$2 AND lifted_at IS NULL AND (ends_at IS NULL OR ends_at>statement_timestamp())")
                .bind(restriction).bind(user).bind(actor).bind(reason).execute(&mut *tx).await.map_err(db_error)?;
            if saved.rows_affected() == 0 {
                return Err(changed());
            }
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
        let modify = |actor, action, note| update(&pool, actor, cook, action, note);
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
        let restrictions = history(&pool, cook, 0).await.unwrap();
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
        let rows = history(&pool, cook, 0).await.unwrap();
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
        let records = history(&pool, cook, 0).await.unwrap();
        assert_eq!(records.len(), 2);
        assert_eq!(
            records[0].lifted_by.as_deref(),
            Some(second.username.as_str())
        );
        assert_eq!(records[0].lift_reason.as_deref(), Some("Appeal accepted"));
        assert!(!records[0].active && records[0].lifted_at.is_some());
    }
}
