//! PostgreSQL transactional email outbox and unsubscribe persistence (NOMS-032).

#![cfg(feature = "server")]

use chrono::{DateTime, Utc};
use sqlx::{PgConnection, PgPool};
use uuid::Uuid;

use crate::db::notifications::NewNotification;
use crate::email::deliverable_email;
use crate::notifications::{
    sanitize_target_url, truncate_chars, EmailUnsubscribeCategory, NotificationKind,
};

pub const MAX_EMAIL_ATTEMPTS: i32 = 5;
const MAX_EMAIL_SUBJECT_CHARS: usize = 240;
const MAX_EMAIL_HEADING_CHARS: usize = 240;
const MAX_EMAIL_BODY_CHARS: usize = 8000;

/// Collapse newlines/whitespace into single spaces and strip remaining control characters
/// so user-authored recipe titles or display names can never break email subject headers.
fn sanitize_single_line(raw: &str, max_chars: usize) -> String {
    let cleaned: String = raw
        .chars()
        .map(|c| {
            if c == '\r' || c == '\n' || c == '\t' {
                ' '
            } else {
                c
            }
        })
        .filter(|c| !c.is_control())
        .collect();
    let collapsed = cleaned.split_whitespace().collect::<Vec<_>>().join(" ");
    truncate_chars(&collapsed, max_chars)
}

#[derive(Debug, Clone, sqlx::FromRow)]
pub struct OutboxEmail {
    pub id: i64,
    pub user_id: Option<Uuid>,
    pub recipient_email: String,
    pub kind: String,
    pub subject: String,
    pub heading: String,
    pub body: String,
    pub action_label: Option<String>,
    pub target_url: Option<String>,
    pub target_recipe_id: Option<Uuid>,
    pub target_comment_id: Option<i64>,
    pub unsubscribe_category: Option<String>,
    pub attempts: i32,
    pub created_at: DateTime<Utc>,
}

pub struct NewOutboxEmail<'a> {
    pub user_id: Option<Uuid>,
    pub recipient_email: &'a str,
    pub kind: &'a str,
    pub subject: &'a str,
    pub heading: &'a str,
    pub body: &'a str,
    pub action_label: Option<&'a str>,
    pub target_url: Option<&'a str>,
    pub target_recipe_id: Option<Uuid>,
    pub target_comment_id: Option<i64>,
    pub unsubscribe_category: Option<EmailUnsubscribeCategory>,
    pub dedupe_key: Option<&'a str>,
}

/// Insert an outbound email into `email_outbox` inside an existing transaction.
/// Silently skips non-deliverable/placeholder addresses and duplicate `dedupe_key`s.
pub async fn enqueue_email_in_tx(
    conn: &mut PgConnection,
    input: NewOutboxEmail<'_>,
) -> Result<bool, sqlx::Error> {
    let Some(recipient) = deliverable_email(input.recipient_email) else {
        return Ok(false);
    };
    let subject = sanitize_single_line(input.subject, MAX_EMAIL_SUBJECT_CHARS);
    let heading = sanitize_single_line(input.heading, MAX_EMAIL_HEADING_CHARS);
    if subject.is_empty() || heading.is_empty() {
        return Ok(false);
    }
    let body = truncate_chars(input.body, MAX_EMAIL_BODY_CHARS);
    let target_url = sanitize_target_url(input.target_url);

    let inserted: Option<i64> = sqlx::query_scalar(
        "INSERT INTO email_outbox (
             user_id, recipient_email, kind, subject, heading, body,
             action_label, target_url, target_recipe_id, target_comment_id,
             unsubscribe_category, dedupe_key
         )
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12)
         ON CONFLICT (dedupe_key) WHERE dedupe_key IS NOT NULL DO NOTHING
         RETURNING id",
    )
    .bind(input.user_id)
    .bind(recipient)
    .bind(input.kind)
    .bind(&subject)
    .bind(&heading)
    .bind(&body)
    .bind(input.action_label)
    .bind(&target_url)
    .bind(input.target_recipe_id)
    .bind(input.target_comment_id)
    .bind(
        input
            .unsubscribe_category
            .map(EmailUnsubscribeCategory::as_str),
    )
    .bind(input.dedupe_key)
    .fetch_optional(&mut *conn)
    .await?;

    Ok(inserted.is_some())
}

fn action_label_for(kind: NotificationKind, target_url: Option<&str>) -> Option<&'static str> {
    let url = target_url?;
    Some(match kind {
        NotificationKind::Welcome => "Open your kitchen",
        NotificationKind::RecipeComment
        | NotificationKind::CommentReply
        | NotificationKind::CookingAttempt => "View discussion",
        NotificationKind::RecipeFork | NotificationKind::RecipeLike => "View recipe",
        NotificationKind::CommentLike => "View comment",
        NotificationKind::UnfamiliarSignIn => "Review linked accounts",
        NotificationKind::ModerationNotice if url == "/terms" => "Review Terms",
        NotificationKind::ModerationNotice
        | NotificationKind::AchievementUnlocked
        | NotificationKind::AppUpdate => "Open in Noms",
    })
}

/// Enqueue a transactional email corresponding to a user notification inside the same transaction.
pub async fn enqueue_notification_email_in_tx(
    conn: &mut PgConnection,
    input: &NewNotification<'_>,
    title: &str,
    body: &str,
    target_url: Option<&str>,
) -> Result<bool, sqlx::Error> {
    let recipient_email: Option<String> =
        sqlx::query_scalar("SELECT email FROM users WHERE id = $1")
            .bind(input.recipient_id)
            .fetch_optional(&mut *conn)
            .await?;
    let Some(recipient_email) = recipient_email else {
        return Ok(false);
    };
    if deliverable_email(&recipient_email).is_none() {
        return Ok(false);
    }

    let heading = if let Some(aid) = input.actor_id {
        let actor_name: Option<String> = sqlx::query_scalar(
            "SELECT COALESCE(NULLIF(btrim(display_name), ''), username) FROM users WHERE id = $1",
        )
        .bind(aid)
        .fetch_optional(&mut *conn)
        .await?;
        match actor_name {
            Some(name) if !name.trim().is_empty() => format!("{name} {title}"),
            _ => format!("Someone {title}"),
        }
    } else {
        title.to_string()
    };

    let scoped_dedupe = input
        .dedupe_key
        .map(|k| format!("u:{}:{k}", input.recipient_id));

    enqueue_email_in_tx(
        conn,
        NewOutboxEmail {
            user_id: Some(input.recipient_id),
            recipient_email: &recipient_email,
            kind: input.kind.as_str(),
            subject: &heading,
            heading: &heading,
            body,
            action_label: action_label_for(input.kind, target_url),
            target_url,
            target_recipe_id: input.target_recipe_id,
            target_comment_id: input.target_comment_id,
            unsubscribe_category: input.kind.email_unsubscribe_category(),
            dedupe_key: scoped_dedupe.as_deref(),
        },
    )
    .await
}

/// Enqueue the always-on account deletion confirmation email before `DELETE FROM users`.
/// Uses `user_id = NULL` so the outbox row survives account deletion atomically.
pub async fn enqueue_account_deleted_email_in_tx(
    conn: &mut PgConnection,
    deleted_user_id: Uuid,
    recipient_email: &str,
    display_name: &str,
) -> Result<bool, sqlx::Error> {
    let first_name = display_name.split_whitespace().next().unwrap_or("");
    let greeting = if first_name.is_empty() {
        "Your Noms account has been deleted.".to_string()
    } else {
        format!("Hi {first_name}, your Noms account has been deleted.")
    };
    let body = format!(
        "{greeting}\n\nYour profile, linked sign-in accounts, private recipes, pantries, meal plans, and notifications have been permanently removed. If you ever want to cook with us again, you're always welcome to create a new account."
    );
    let dedupe = format!("account_deleted:{deleted_user_id}");
    enqueue_email_in_tx(
        conn,
        NewOutboxEmail {
            user_id: None,
            recipient_email,
            kind: "account_deleted",
            subject: "Your Noms account has been deleted",
            heading: "Your Noms account has been deleted",
            body: &body,
            action_label: None,
            target_url: None,
            target_recipe_id: None,
            target_comment_id: None,
            unsubscribe_category: None,
            dedupe_key: Some(&dedupe),
        },
    )
    .await
}

/// Atomically fail any expired-lease rows that have already exhausted `MAX_EMAIL_ATTEMPTS`,
/// then claim a bounded batch of due or expired-lease emails using `FOR UPDATE SKIP LOCKED`.
pub async fn claim_due_emails(
    pool: &PgPool,
    batch_size: i64,
    lease_secs: i64,
) -> Result<Vec<OutboxEmail>, sqlx::Error> {
    sqlx::query(
        "UPDATE email_outbox
         SET status = 'failed',
             locked_until = NULL,
             last_error = COALESCE(last_error, 'Delivery lease expired after maximum attempts')
         WHERE status = 'sending'
           AND locked_until <= NOW()
           AND attempts >= $1",
    )
    .bind(MAX_EMAIL_ATTEMPTS)
    .execute(pool)
    .await?;

    sqlx::query_as::<_, OutboxEmail>(
        "WITH due AS (
             SELECT id
             FROM email_outbox
             WHERE attempts < $3
               AND (
                   (status = 'pending' AND next_attempt_at <= NOW())
                   OR (status = 'sending' AND locked_until <= NOW())
               )
             ORDER BY next_attempt_at ASC, id ASC
             LIMIT $1
             FOR UPDATE SKIP LOCKED
         )
         UPDATE email_outbox e
         SET status = 'sending',
             attempts = e.attempts + 1,
             locked_until = NOW() + make_interval(secs => $2)
         FROM due
         WHERE e.id = due.id
         RETURNING e.id, e.user_id, e.recipient_email, e.kind, e.subject, e.heading,
                   e.body, e.action_label, e.target_url, e.target_recipe_id,
                   e.target_comment_id, e.unsubscribe_category, e.attempts, e.created_at",
    )
    .bind(batch_size.clamp(1, 100))
    .bind(lease_secs.clamp(10, 600) as f64)
    .bind(MAX_EMAIL_ATTEMPTS)
    .fetch_all(pool)
    .await
}

#[derive(Debug, Clone, PartialEq, Eq)]
pub enum DeliverabilityCheck {
    Deliver,
    Skip(&'static str),
}

/// Re-check user existence, current email preference, and live recipe/comment visibility
/// right before sending so deleted/private content or newly unsubscribed users are never emailed.
pub async fn check_before_send(
    pool: &PgPool,
    row: &OutboxEmail,
) -> Result<DeliverabilityCheck, sqlx::Error> {
    if row.kind == "account_deleted" {
        return Ok(DeliverabilityCheck::Deliver);
    }

    let Some(user_id) = row.user_id else {
        return Ok(DeliverabilityCheck::Skip("account_deleted"));
    };

    if let Some(cat) = row
        .unsubscribe_category
        .as_deref()
        .and_then(EmailUnsubscribeCategory::from_db)
    {
        let prefs = crate::db::notifications::get_preferences(pool, user_id).await?;
        if !cat.is_enabled(&prefs) {
            return Ok(DeliverabilityCheck::Skip("unsubscribed"));
        }
    }

    if row.target_recipe_id.is_some() || row.target_comment_id.is_some() {
        let accessible: bool = sqlx::query_scalar(
            "SELECT
                ($2::UUID IS NULL OR EXISTS (
                    SELECT 1 FROM recipes r
                    WHERE r.id = $2
                      AND (r.visibility IN ('public', 'unlisted') OR r.user_id = $1)
                ))
                AND
                ($3::BIGINT IS NULL OR EXISTS (
                    SELECT 1 FROM recipe_comments c
                    JOIN recipes r ON r.id = c.recipe_id
                    WHERE c.id = $3
                      AND r.visibility = 'public'
                      AND c.body IS NOT NULL
                      AND NOT c.moderation_hidden
                ))",
        )
        .bind(user_id)
        .bind(row.target_recipe_id)
        .bind(row.target_comment_id)
        .fetch_one(pool)
        .await?;

        if !accessible {
            return Ok(DeliverabilityCheck::Skip("target_unavailable"));
        }
    }

    Ok(DeliverabilityCheck::Deliver)
}

pub async fn mark_sent(
    pool: &PgPool,
    id: i64,
    expected_attempts: i32,
    provider_message_id: Option<&str>,
) -> Result<bool, sqlx::Error> {
    let res = sqlx::query(
        "UPDATE email_outbox
         SET status = 'sent',
             provider_message_id = $3,
             sent_at = NOW(),
             locked_until = NULL,
             last_error = NULL
         WHERE id = $1 AND status = 'sending' AND attempts = $2",
    )
    .bind(id)
    .bind(expected_attempts)
    .bind(provider_message_id)
    .execute(pool)
    .await?;
    Ok(res.rows_affected() == 1)
}

pub async fn mark_skipped(
    pool: &PgPool,
    id: i64,
    expected_attempts: i32,
    reason: &str,
) -> Result<bool, sqlx::Error> {
    let res = sqlx::query(
        "UPDATE email_outbox
         SET status = 'skipped',
             locked_until = NULL,
             last_error = $3
         WHERE id = $1 AND status = 'sending' AND attempts = $2",
    )
    .bind(id)
    .bind(expected_attempts)
    .bind(truncate_chars(reason, 240))
    .execute(pool)
    .await?;
    Ok(res.rows_affected() == 1)
}

/// Compute exponential retry delay in seconds for attempts 1..N.
fn retry_backoff_secs(attempts: i32) -> i64 {
    match attempts {
        0 | 1 => 30,
        2 => 120,
        3 => 600,
        4 => 1800,
        _ => 7200,
    }
}

pub async fn mark_retry_or_failed(
    pool: &PgPool,
    id: i64,
    attempts: i32,
    error: &str,
    permanent: bool,
) -> Result<bool, sqlx::Error> {
    let clipped = truncate_chars(error, 500);
    let res = if permanent || attempts >= MAX_EMAIL_ATTEMPTS {
        sqlx::query(
            "UPDATE email_outbox
             SET status = 'failed',
                 locked_until = NULL,
                 last_error = $3
             WHERE id = $1 AND status = 'sending' AND attempts = $2",
        )
        .bind(id)
        .bind(attempts)
        .bind(&clipped)
        .execute(pool)
        .await?
    } else {
        let delay = retry_backoff_secs(attempts) as f64;
        sqlx::query(
            "UPDATE email_outbox
             SET status = 'pending',
                 next_attempt_at = NOW() + make_interval(secs => $3),
                 locked_until = NULL,
                 last_error = $4
             WHERE id = $1 AND status = 'sending' AND attempts = $2",
        )
        .bind(id)
        .bind(attempts)
        .bind(delay)
        .bind(&clipped)
        .execute(pool)
        .await?
    };
    Ok(res.rows_affected() == 1)
}

/// Delete completed (`sent`, `failed`, `skipped`) outbox rows older than `older_than_days`.
pub async fn prune_old_outbox_rows(
    pool: &PgPool,
    older_than_days: i32,
) -> Result<u64, sqlx::Error> {
    let res = sqlx::query(
        "DELETE FROM email_outbox
         WHERE status IN ('sent', 'failed', 'skipped')
           AND created_at < NOW() - make_interval(days => $1)",
    )
    .bind(older_than_days.max(1))
    .execute(pool)
    .await?;
    Ok(res.rows_affected())
}

/// Turn off a single email category preference for a user (used by one-click unsubscribe & `/unsubscribe`).
/// Returns `Ok(false)` if the user no longer exists.
pub async fn apply_unsubscribe(
    pool: &PgPool,
    user_id: Uuid,
    category: EmailUnsubscribeCategory,
) -> Result<bool, sqlx::Error> {
    let col = match category {
        EmailUnsubscribeCategory::RecipeComments => "email_recipe_comments",
        EmailUnsubscribeCategory::RecipeForks => "email_recipe_forks",
        EmailUnsubscribeCategory::Likes => "email_likes",
        EmailUnsubscribeCategory::Newsletter => "email_newsletter",
    };
    let sql = format!(
        "INSERT INTO notification_preferences (user_id, {col}, updated_at)
         SELECT id, FALSE, NOW() FROM users WHERE id = $1
         ON CONFLICT (user_id) DO UPDATE
         SET {col} = FALSE, updated_at = NOW()"
    );
    let res = sqlx::query(&sql).bind(user_id).execute(pool).await?;
    Ok(res.rows_affected() > 0)
}

#[cfg(test)]
mod tests {
    use super::*;
    use std::sync::{Arc, Mutex};

    use crate::db::notifications::{
        create_notification_in_tx, get_preferences, list_notifications, update_preferences,
        NewNotification,
    };
    use crate::email::{EmailTransport, RenderedEmail, SendError, SendFuture};
    use crate::notifications::{NotificationFilter, NotificationKind};
    use crate::test_utils::{insert_test_user, setup_test_db};
    use crate::worker::email_delivery::run_delivery_batch;

    struct RecordingTransport {
        sent: Arc<Mutex<Vec<RenderedEmail>>>,
        next_result: Arc<Mutex<Result<Option<String>, SendError>>>,
    }

    impl RecordingTransport {
        fn ok() -> (Self, Arc<Mutex<Vec<RenderedEmail>>>) {
            let sent = Arc::new(Mutex::new(Vec::new()));
            (
                Self {
                    sent: sent.clone(),
                    next_result: Arc::new(Mutex::new(Ok(Some("msg_test_1".into())))),
                },
                sent,
            )
        }

        fn failing(err: SendError) -> Self {
            Self {
                sent: Arc::new(Mutex::new(Vec::new())),
                next_result: Arc::new(Mutex::new(Err(err))),
            }
        }
    }

    impl EmailTransport for RecordingTransport {
        fn send<'a>(&'a self, email: &'a RenderedEmail) -> SendFuture<'a> {
            let res = self.next_result.lock().unwrap().clone();
            if res.is_ok() {
                self.sent.lock().unwrap().push(email.clone());
            }
            Box::pin(async move { res })
        }
    }

    #[tokio::test]
    async fn email_and_in_app_preferences_are_independent_and_placeholder_emails_skipped() {
        crate::auth::session::set_test_secret("email-outbox-test-secret-32-bytes!!");
        let (_db, pool) = setup_test_db().await;
        let owner = insert_test_user(&pool).await;
        let actor = insert_test_user(&pool).await;
        let placeholder_user = crate::db::insert_user(
            &pool,
            "placeholder_cook",
            "Placeholder Cook",
            &format!("noreply+{}@placeholder", Uuid::new_v4()),
            None,
        )
        .await
        .unwrap();

        // Owner disables in-app recipe comments, keeps email recipe comments enabled.
        let mut prefs = get_preferences(&pool, owner.id).await.unwrap();
        prefs.in_app_recipe_comments = false;
        prefs.email_recipe_comments = true;
        prefs.email_recipe_forks = false;
        prefs.in_app_recipe_forks = true;
        update_preferences(&pool, owner.id, prefs).await.unwrap();

        let mut conn = pool.acquire().await.unwrap();
        // Comment -> NO in-app row, YES email_outbox row.
        let in_app_comment = create_notification_in_tx(
            &mut conn,
            NewNotification::new(
                owner.id,
                NotificationKind::RecipeComment,
                "commented on Tomato Soup",
            )
            .actor(actor.id)
            .body("So tasty!")
            .target_url("/recipes/123")
            .dedupe("comment:1"),
        )
        .await
        .unwrap();
        assert!(!in_app_comment);

        // Fork -> YES in-app row, NO email_outbox row.
        let in_app_fork = create_notification_in_tx(
            &mut conn,
            NewNotification::new(owner.id, NotificationKind::RecipeFork, "forked Tomato Soup")
                .actor(actor.id)
                .body("Spicy Soup")
                .target_url("/recipes/456")
                .dedupe("fork:1"),
        )
        .await
        .unwrap();
        assert!(in_app_fork);

        // Placeholder email user gets Welcome in-app but NO email_outbox row.
        let placeholder_welcome = create_notification_in_tx(
            &mut conn,
            NewNotification::new(
                placeholder_user.id,
                NotificationKind::Welcome,
                "Welcome to Noms!",
            )
            .dedupe("welcome"),
        )
        .await
        .unwrap();
        assert!(placeholder_welcome);
        drop(conn);

        let owner_inbox = list_notifications(&pool, owner.id, NotificationFilter::All, None, 10)
            .await
            .unwrap();
        assert_eq!(owner_inbox.items.len(), 1);
        assert_eq!(owner_inbox.items[0].kind, NotificationKind::RecipeFork);

        let (transport, sent) = RecordingTransport::ok();
        let (claimed, stats) = run_delivery_batch(&pool, &transport, "https://noms.cooking")
            .await
            .unwrap();
        assert_eq!(claimed, 1);
        assert_eq!(stats.sent, 1);

        let delivered = sent.lock().unwrap();
        assert_eq!(delivered.len(), 1);
        assert_eq!(delivered[0].to, owner.email);
        assert!(delivered[0].subject.contains("commented on Tomato Soup"));
        assert!(delivered[0].one_click_unsubscribe_url.is_some());
    }

    #[tokio::test]
    async fn worker_skips_private_targets_and_unsubscribed_users_and_handles_retries() {
        crate::auth::session::set_test_secret("email-worker-test-secret-32-bytes!!");
        let (_db, pool) = setup_test_db().await;
        let owner = insert_test_user(&pool).await;
        let actor = insert_test_user(&pool).await;

        let recipe_id = Uuid::new_v4();
        sqlx::query(
            "INSERT INTO recipes (id, user_id, title, visibility, ingredients, instructions)
             VALUES ($1, $2, 'Secret Pie', 'public', '[]'::jsonb, '[]'::jsonb)",
        )
        .bind(recipe_id)
        .bind(actor.id)
        .execute(&pool)
        .await
        .unwrap();

        let mut conn = pool.acquire().await.unwrap();
        create_notification_in_tx(
            &mut conn,
            NewNotification::new(owner.id, NotificationKind::RecipeFork, "forked Secret Pie")
                .actor(actor.id)
                .target_url(&format!("/recipes/{recipe_id}"))
                .recipe(recipe_id)
                .dedupe("fork:secret"),
        )
        .await
        .unwrap();
        drop(conn);

        // Before worker runs, actor switches recipe to private -> worker must skip without emailing.
        sqlx::query("UPDATE recipes SET visibility = 'private' WHERE id = $1")
            .bind(recipe_id)
            .execute(&pool)
            .await
            .unwrap();

        let (transport, sent) = RecordingTransport::ok();
        let (claimed, stats) = run_delivery_batch(&pool, &transport, "https://noms.cooking")
            .await
            .unwrap();
        assert_eq!(claimed, 1);
        assert_eq!(stats.skipped, 1);
        assert!(sent.lock().unwrap().is_empty());

        // Also verify unsubscribing after enqueueing causes the worker to skip before sending.
        let mut conn = pool.acquire().await.unwrap();
        create_notification_in_tx(
            &mut conn,
            NewNotification::new(
                owner.id,
                NotificationKind::RecipeComment,
                "commented on Soup",
            )
            .actor(actor.id)
            .dedupe("comment:unsub-before-send"),
        )
        .await
        .unwrap();
        drop(conn);

        apply_unsubscribe(&pool, owner.id, EmailUnsubscribeCategory::RecipeComments)
            .await
            .unwrap();

        let (transport, sent) = RecordingTransport::ok();
        let (claimed, stats) = run_delivery_batch(&pool, &transport, "https://noms.cooking")
            .await
            .unwrap();
        assert_eq!(claimed, 1);
        assert_eq!(stats.skipped, 1);
        assert!(sent.lock().unwrap().is_empty());

        // Enqueue a welcome email and verify transient error schedules retry, permanent error marks failed.
        let mut conn = pool.acquire().await.unwrap();
        create_notification_in_tx(
            &mut conn,
            NewNotification::new(owner.id, NotificationKind::Welcome, "Welcome to Noms!")
                .dedupe("welcome:retry"),
        )
        .await
        .unwrap();
        drop(conn);

        let transient = RecordingTransport::failing(SendError::Transient("HTTP 429".into()));
        let (_, stats) = run_delivery_batch(&pool, &transient, "https://noms.cooking")
            .await
            .unwrap();
        assert_eq!(stats.retried, 1);

        let status: String =
            sqlx::query_scalar("SELECT status FROM email_outbox WHERE dedupe_key = $1")
                .bind(format!("u:{}:welcome:retry", owner.id))
                .fetch_one(&pool)
                .await
                .unwrap();
        assert_eq!(status, "pending");

        // Force due immediately and simulate a permanent 422 failure.
        sqlx::query("UPDATE email_outbox SET next_attempt_at = NOW() - INTERVAL '1 second'")
            .execute(&pool)
            .await
            .unwrap();
        let permanent = RecordingTransport::failing(SendError::Permanent("HTTP 422".into()));
        let (_, stats) = run_delivery_batch(&pool, &permanent, "https://noms.cooking")
            .await
            .unwrap();
        assert_eq!(stats.failed, 1);

        let status: String =
            sqlx::query_scalar("SELECT status FROM email_outbox WHERE dedupe_key = $1")
                .bind(format!("u:{}:welcome:retry", owner.id))
                .fetch_one(&pool)
                .await
                .unwrap();
        assert_eq!(status, "failed");
    }

    #[tokio::test]
    async fn retries_keep_identical_payload_sanitize_headers_and_fence_stale_leases() {
        crate::auth::session::set_test_secret("email-fence-test-secret-32-bytes!!!");
        let (_db, pool) = setup_test_db().await;
        let owner = insert_test_user(&pool).await;
        let actor = insert_test_user(&pool).await;

        // 1. Subject/heading strips CR/LF/control chars from user-authored titles.
        let mut conn = pool.acquire().await.unwrap();
        create_notification_in_tx(
            &mut conn,
            NewNotification::new(
                owner.id,
                NotificationKind::RecipeComment,
                "commented on Garlic\r\nBcc: evil@example.test\x07 Soup",
            )
            .actor(actor.id)
            .dedupe("comment:crlf"),
        )
        .await
        .unwrap();
        drop(conn);

        // Record every attempted payload even on transient failure to prove retry determinism.
        struct CaptureAllTransport {
            seen: Arc<Mutex<Vec<RenderedEmail>>>,
            fail_first: Arc<Mutex<bool>>,
        }
        impl EmailTransport for CaptureAllTransport {
            fn send<'a>(&'a self, email: &'a RenderedEmail) -> SendFuture<'a> {
                self.seen.lock().unwrap().push(email.clone());
                let mut should_fail = self.fail_first.lock().unwrap();
                let res = if *should_fail {
                    *should_fail = false;
                    Err(SendError::Transient("HTTP 503".into()))
                } else {
                    Ok(Some("msg_retry_ok".into()))
                };
                Box::pin(async move { res })
            }
        }

        let seen = Arc::new(Mutex::new(Vec::new()));
        let transport = CaptureAllTransport {
            seen: seen.clone(),
            fail_first: Arc::new(Mutex::new(true)),
        };

        let (_, s1) = run_delivery_batch(&pool, &transport, "https://noms.cooking")
            .await
            .unwrap();
        assert_eq!(s1.retried, 1);

        // Advance past backoff and retry; payload must be byte-for-byte identical.
        sqlx::query("UPDATE email_outbox SET next_attempt_at = NOW() - INTERVAL '1 second'")
            .execute(&pool)
            .await
            .unwrap();
        let (_, s2) = run_delivery_batch(&pool, &transport, "https://noms.cooking")
            .await
            .unwrap();
        assert_eq!(s2.sent, 1);

        let attempts = seen.lock().unwrap();
        assert_eq!(attempts.len(), 2);
        assert!(!attempts[0].subject.contains('\r'));
        assert!(!attempts[0].subject.contains('\n'));
        assert!(!attempts[0].subject.chars().any(char::is_control));
        assert_eq!(attempts[0], attempts[1]);
        drop(attempts);

        // 2. Expired lease recovery + stale-worker fencing.
        let mut conn = pool.acquire().await.unwrap();
        create_notification_in_tx(
            &mut conn,
            NewNotification::new(owner.id, NotificationKind::Welcome, "Welcome back!")
                .dedupe("welcome:lease"),
        )
        .await
        .unwrap();
        drop(conn);

        let claimed_a = claim_due_emails(&pool, 10, 60).await.unwrap();
        assert_eq!(claimed_a.len(), 1);
        assert_eq!(claimed_a[0].attempts, 1);

        // Simulate worker A stalling past its lease; worker B reclaims (attempts = 2) and sends.
        sqlx::query(
            "UPDATE email_outbox SET locked_until = NOW() - INTERVAL '1 second' WHERE id = $1",
        )
        .bind(claimed_a[0].id)
        .execute(&pool)
        .await
        .unwrap();

        let (ok_transport, ok_sent) = RecordingTransport::ok();
        let (reclaimed, stats) = run_delivery_batch(&pool, &ok_transport, "https://noms.cooking")
            .await
            .unwrap();
        assert_eq!(reclaimed, 1);
        assert_eq!(stats.sent, 1);
        assert_eq!(ok_sent.lock().unwrap().len(), 1);

        // Stale worker A wakes up late and tries to mark attempt 1 as retryable -> fenced out!
        assert!(!mark_retry_or_failed(
            &pool,
            claimed_a[0].id,
            claimed_a[0].attempts,
            "timeout",
            false
        )
        .await
        .unwrap());
        let final_status: String =
            sqlx::query_scalar("SELECT status FROM email_outbox WHERE id = $1")
                .bind(claimed_a[0].id)
                .fetch_one(&pool)
                .await
                .unwrap();
        assert_eq!(final_status, "sent");

        // 3. Expired-lease poison row already at MAX_EMAIL_ATTEMPTS is failed, never reclaimed infinitely.
        let mut conn = pool.acquire().await.unwrap();
        create_notification_in_tx(
            &mut conn,
            NewNotification::new(owner.id, NotificationKind::Welcome, "Poison test")
                .dedupe("welcome:poison"),
        )
        .await
        .unwrap();
        drop(conn);

        let poison_id: i64 =
            sqlx::query_scalar("SELECT id FROM email_outbox WHERE dedupe_key = $1")
                .bind(format!("u:{}:welcome:poison", owner.id))
                .fetch_one(&pool)
                .await
                .unwrap();
        sqlx::query(
            "UPDATE email_outbox
             SET status = 'sending', attempts = $2, locked_until = NOW() - INTERVAL '5 seconds'
             WHERE id = $1",
        )
        .bind(poison_id)
        .bind(MAX_EMAIL_ATTEMPTS)
        .execute(&pool)
        .await
        .unwrap();

        let reclaimed_poison = claim_due_emails(&pool, 10, 60).await.unwrap();
        assert!(reclaimed_poison.is_empty());
        let poison_status: String =
            sqlx::query_scalar("SELECT status FROM email_outbox WHERE id = $1")
                .bind(poison_id)
                .fetch_one(&pool)
                .await
                .unwrap();
        assert_eq!(poison_status, "failed");
    }

    #[tokio::test]
    async fn account_deletion_confirmation_email_survives_user_delete_while_other_emails_skip() {
        crate::auth::session::set_test_secret("email-delete-test-secret-32-bytes!!");
        let (_db, pool) = setup_test_db().await;
        let user = insert_test_user(&pool).await;
        let actor = insert_test_user(&pool).await;

        // Queue a regular comment email right before deletion.
        let mut conn = pool.acquire().await.unwrap();
        create_notification_in_tx(
            &mut conn,
            NewNotification::new(
                user.id,
                NotificationKind::RecipeComment,
                "commented on Soup",
            )
            .actor(actor.id)
            .dedupe("pre-delete-comment"),
        )
        .await
        .unwrap();
        drop(conn);

        // Delete the user account.
        crate::db::delete_user(&pool, user.id).await.unwrap();

        // Worker runs: the comment email (now user_id = NULL) is skipped, while the
        // account_deleted confirmation email is delivered to the deleted user's snapshotted email.
        let (transport, sent) = RecordingTransport::ok();
        let (claimed, stats) = run_delivery_batch(&pool, &transport, "https://noms.cooking")
            .await
            .unwrap();
        assert_eq!(claimed, 2);
        assert_eq!(stats.skipped, 1);
        assert_eq!(stats.sent, 1);

        let delivered = sent.lock().unwrap();
        assert_eq!(delivered.len(), 1);
        assert_eq!(delivered[0].kind, "account_deleted");
        assert_eq!(delivered[0].to, user.email);
        assert_eq!(delivered[0].one_click_unsubscribe_url, None);
    }
}
