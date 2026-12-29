//! Owner-scoped PostgreSQL persistence for NOMS-032 in-app notifications.
use crate::notifications::{
    sanitize_target_url, truncate_chars, NotificationFilter, NotificationItem, NotificationKind,
    NotificationPage, NotificationPreferences, MAX_NOTIFICATIONS_PER_USER,
    MAX_NOTIFICATION_BODY_CHARS, MAX_NOTIFICATION_PAGE_SIZE, MAX_NOTIFICATION_TITLE_CHARS,
};
use chrono::{DateTime, Utc};
use sqlx::{PgConnection, PgPool, Row};
use uuid::Uuid;

pub struct NewNotification<'a> {
    pub recipient_id: Uuid,
    pub kind: NotificationKind,
    pub actor_id: Option<Uuid>,
    pub title: &'a str,
    pub body: &'a str,
    pub target_url: Option<&'a str>,
    pub target_recipe_id: Option<Uuid>,
    pub target_comment_id: Option<i64>,
    pub dedupe_key: Option<&'a str>,
}

impl<'a> NewNotification<'a> {
    pub fn new(recipient_id: Uuid, kind: NotificationKind, title: &'a str) -> Self {
        Self {
            recipient_id,
            kind,
            actor_id: None,
            title,
            body: "",
            target_url: None,
            target_recipe_id: None,
            target_comment_id: None,
            dedupe_key: None,
        }
    }

    pub fn actor(mut self, actor_id: Uuid) -> Self {
        self.actor_id = Some(actor_id);
        self
    }

    pub fn body(mut self, body: &'a str) -> Self {
        self.body = body;
        self
    }

    pub fn target_url(mut self, url: &'a str) -> Self {
        self.target_url = Some(url);
        self
    }

    pub fn recipe(mut self, recipe_id: Uuid) -> Self {
        self.target_recipe_id = Some(recipe_id);
        self
    }

    pub fn comment(mut self, comment_id: i64) -> Self {
        self.target_comment_id = Some(comment_id);
        self
    }

    pub fn dedupe(mut self, key: &'a str) -> Self {
        self.dedupe_key = Some(key);
        self
    }
}

async fn get_preferences_in_conn(
    conn: &mut PgConnection,
    user_id: Uuid,
) -> Result<NotificationPreferences, sqlx::Error> {
    let row = sqlx::query(
        "SELECT in_app_recipe_comments,
                in_app_recipe_forks,
                in_app_likes,
                in_app_achievements,
                in_app_app_updates,
                email_recipe_comments,
                email_recipe_forks,
                email_likes,
                email_newsletter
         FROM notification_preferences
         WHERE user_id = $1",
    )
    .bind(user_id)
    .fetch_optional(&mut *conn)
    .await?;

    Ok(match row {
        Some(r) => NotificationPreferences {
            in_app_recipe_comments: r.try_get("in_app_recipe_comments")?,
            in_app_recipe_forks: r.try_get("in_app_recipe_forks")?,
            in_app_likes: r.try_get("in_app_likes")?,
            in_app_achievements: r.try_get("in_app_achievements")?,
            in_app_app_updates: r.try_get("in_app_app_updates")?,
            email_recipe_comments: r.try_get("email_recipe_comments")?,
            email_recipe_forks: r.try_get("email_recipe_forks")?,
            email_likes: r.try_get("email_likes")?,
            email_newsletter: r.try_get("email_newsletter")?,
        },
        None => NotificationPreferences::default(),
    })
}

pub async fn get_preferences(
    pool: &PgPool,
    user_id: Uuid,
) -> Result<NotificationPreferences, sqlx::Error> {
    let mut conn = pool.acquire().await?;
    get_preferences_in_conn(&mut conn, user_id).await
}

pub async fn update_preferences(
    pool: &PgPool,
    user_id: Uuid,
    prefs: NotificationPreferences,
) -> Result<NotificationPreferences, sqlx::Error> {
    sqlx::query(
        "INSERT INTO notification_preferences (
             user_id,
             in_app_recipe_comments,
             in_app_recipe_forks,
             in_app_likes,
             in_app_achievements,
             in_app_app_updates,
             email_recipe_comments,
             email_recipe_forks,
             email_likes,
             email_newsletter,
             updated_at
         )
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, NOW())
         ON CONFLICT (user_id) DO UPDATE SET
             in_app_recipe_comments = EXCLUDED.in_app_recipe_comments,
             in_app_recipe_forks = EXCLUDED.in_app_recipe_forks,
             in_app_likes = EXCLUDED.in_app_likes,
             in_app_achievements = EXCLUDED.in_app_achievements,
             in_app_app_updates = EXCLUDED.in_app_app_updates,
             email_recipe_comments = EXCLUDED.email_recipe_comments,
             email_recipe_forks = EXCLUDED.email_recipe_forks,
             email_likes = EXCLUDED.email_likes,
             email_newsletter = EXCLUDED.email_newsletter,
             updated_at = NOW()",
    )
    .bind(user_id)
    .bind(prefs.in_app_recipe_comments)
    .bind(prefs.in_app_recipe_forks)
    .bind(prefs.in_app_likes)
    .bind(prefs.in_app_achievements)
    .bind(prefs.in_app_app_updates)
    .bind(prefs.email_recipe_comments)
    .bind(prefs.email_recipe_forks)
    .bind(prefs.email_likes)
    .bind(prefs.email_newsletter)
    .execute(pool)
    .await?;

    Ok(prefs)
}

/// Insert an in-app notification and/or enqueue the corresponding transactional email
/// inside an existing connection/transaction.
///
/// In-app and email preferences are evaluated independently: disabling in-app alerts
/// for a category still delivers email if email is enabled (and vice versa).
/// Returns `Ok(true)` if an in-app notification row was inserted.
pub async fn create_notification_in_tx(
    conn: &mut PgConnection,
    input: NewNotification<'_>,
) -> Result<bool, sqlx::Error> {
    if input.actor_id == Some(input.recipient_id) {
        return Ok(false);
    }

    let (want_in_app, want_email) = if input.kind.is_always_enabled() {
        (true, true)
    } else {
        let prefs = get_preferences_in_conn(&mut *conn, input.recipient_id).await?;
        (
            input.kind.is_in_app_enabled(&prefs),
            input.kind.is_email_enabled(&prefs),
        )
    };
    if !want_in_app && !want_email {
        return Ok(false);
    }

    let title = {
        let t = truncate_chars(input.title, MAX_NOTIFICATION_TITLE_CHARS);
        if t.is_empty() {
            input.kind.category_label().to_string()
        } else {
            t
        }
    };
    let body = truncate_chars(input.body, MAX_NOTIFICATION_BODY_CHARS);
    let target_url = sanitize_target_url(input.target_url);

    let in_app_inserted = if want_in_app {
        let inserted: Option<i64> = sqlx::query_scalar(
            "INSERT INTO notifications (
                 user_id, kind, actor_id, title, body,
                 target_url, target_recipe_id, target_comment_id, dedupe_key
             )
             VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
             ON CONFLICT (user_id, dedupe_key) WHERE dedupe_key IS NOT NULL DO NOTHING
             RETURNING id",
        )
        .bind(input.recipient_id)
        .bind(input.kind.as_str())
        .bind(input.actor_id)
        .bind(&title)
        .bind(&body)
        .bind(&target_url)
        .bind(input.target_recipe_id)
        .bind(input.target_comment_id)
        .bind(input.dedupe_key)
        .fetch_optional(&mut *conn)
        .await?;

        if inserted.is_some() {
            // Enforce per-user retention cap using the (user_id, id DESC) index.
            sqlx::query(
                "DELETE FROM notifications
                 WHERE user_id = $1
                   AND id IN (
                       SELECT id FROM notifications
                       WHERE user_id = $1
                       ORDER BY id DESC
                       OFFSET $2
                   )",
            )
            .bind(input.recipient_id)
            .bind(MAX_NOTIFICATIONS_PER_USER)
            .execute(&mut *conn)
            .await?;
            true
        } else {
            false
        }
    } else {
        false
    };

    let deduped = want_in_app && !in_app_inserted && input.dedupe_key.is_some();
    if want_email && !deduped {
        let _ = crate::db::email_outbox::enqueue_notification_email_in_tx(
            conn,
            &input,
            &title,
            &body,
            target_url.as_deref(),
        )
        .await?;
    }

    Ok(in_app_inserted)
}

pub async fn unread_count(pool: &PgPool, user_id: Uuid) -> Result<i64, sqlx::Error> {
    sqlx::query_scalar(
        "SELECT COUNT(*)::BIGINT
         FROM notifications
         WHERE user_id = $1 AND read_at IS NULL",
    )
    .bind(user_id)
    .fetch_one(pool)
    .await
}

pub async fn list_notifications(
    pool: &PgPool,
    user_id: Uuid,
    filter: NotificationFilter,
    before_id: Option<i64>,
    limit: u32,
) -> Result<NotificationPage, sqlx::Error> {
    let clamped = i64::from(limit.clamp(1, MAX_NOTIFICATION_PAGE_SIZE));
    let fetch_limit = clamped + 1;
    let unread_only = filter == NotificationFilter::Unread;

    let rows_fut = sqlx::query(
        "SELECT n.id,
                n.kind,
                n.actor_id,
                a.display_name AS actor_display_name,
                a.username AS actor_username,
                n.title,
                n.body,
                n.target_url,
                n.read_at,
                n.created_at,
                (
                    n.target_recipe_id IS NULL
                    OR (
                        r.id IS NOT NULL
                        AND (r.visibility IN ('public', 'unlisted') OR r.user_id = $1)
                    )
                ) AS recipe_accessible,
                (
                    n.target_comment_id IS NULL
                    OR (
                        r.id IS NOT NULL
                        AND r.visibility = 'public'
                        AND c.id IS NOT NULL
                        AND c.body IS NOT NULL
                        AND NOT c.moderation_hidden
                    )
                ) AS comment_accessible
         FROM notifications n
         LEFT JOIN users a ON a.id = n.actor_id
         LEFT JOIN recipes r ON r.id = n.target_recipe_id
         LEFT JOIN recipe_comments c ON c.id = n.target_comment_id
         WHERE n.user_id = $1
           AND ($2::BOOLEAN = FALSE OR n.read_at IS NULL)
           AND ($3::BIGINT IS NULL OR n.id < $3)
         ORDER BY n.id DESC
         LIMIT $4",
    )
    .bind(user_id)
    .bind(unread_only)
    .bind(before_id)
    .bind(fetch_limit)
    .fetch_all(pool);

    let (unread, rows) = tokio::try_join!(unread_count(pool, user_id), rows_fut)?;

    let raw_has_more = (rows.len() as i64) > clamped;
    let mut items = Vec::with_capacity(clamped as usize);
    let mut last_seen_id: Option<i64> = None;
    for row in rows.into_iter().take(clamped as usize) {
        let id: i64 = row.try_get("id")?;
        last_seen_id = Some(id);
        let kind_str: String = row.try_get("kind")?;
        let Some(kind) = NotificationKind::parse(&kind_str) else {
            continue;
        };
        let recipe_ok: bool = row.try_get("recipe_accessible")?;
        let comment_ok: bool = row.try_get("comment_accessible")?;
        let target_available = recipe_ok && comment_ok;
        let raw_url: Option<String> = row.try_get("target_url")?;
        let target_url = if target_available {
            sanitize_target_url(raw_url.as_deref())
        } else {
            None
        };
        let raw_title: String = row.try_get("title")?;
        let title = if target_available {
            raw_title
        } else {
            kind.unavailable_title().to_string()
        };
        let raw_body: String = row.try_get("body")?;
        let body = if target_available {
            raw_body
        } else {
            String::new()
        };
        let read_at: Option<DateTime<Utc>> = row.try_get("read_at")?;

        items.push(NotificationItem {
            id,
            kind,
            actor_id: row.try_get("actor_id")?,
            actor_display_name: row.try_get("actor_display_name")?,
            actor_username: row.try_get("actor_username")?,
            title,
            body,
            target_url,
            target_available,
            is_read: read_at.is_some(),
            created_at: row.try_get("created_at")?,
        });
    }

    let next_before_id = if raw_has_more { last_seen_id } else { None };
    let has_more = raw_has_more && next_before_id.is_some();

    Ok(NotificationPage {
        items,
        unread_count: unread,
        has_more,
        next_before_id,
    })
}

pub async fn mark_read(
    pool: &PgPool,
    user_id: Uuid,
    notification_id: i64,
) -> Result<bool, sqlx::Error> {
    let res = sqlx::query(
        "UPDATE notifications
         SET read_at = COALESCE(read_at, NOW())
         WHERE id = $1 AND user_id = $2",
    )
    .bind(notification_id)
    .bind(user_id)
    .execute(pool)
    .await?;
    Ok(res.rows_affected() > 0)
}

pub async fn mark_all_read(pool: &PgPool, user_id: Uuid) -> Result<u64, sqlx::Error> {
    let res = sqlx::query(
        "UPDATE notifications
         SET read_at = NOW()
         WHERE user_id = $1 AND read_at IS NULL",
    )
    .bind(user_id)
    .execute(pool)
    .await?;
    Ok(res.rows_affected())
}

pub async fn delete_notification(
    pool: &PgPool,
    user_id: Uuid,
    notification_id: i64,
) -> Result<bool, sqlx::Error> {
    let res = sqlx::query(
        "DELETE FROM notifications
         WHERE id = $1 AND user_id = $2",
    )
    .bind(notification_id)
    .bind(user_id)
    .execute(pool)
    .await?;
    Ok(res.rows_affected() > 0)
}

#[derive(Clone, Debug)]
pub struct SignInContext {
    pub client_ip: Option<std::net::IpAddr>,
    pub country_code: Option<String>,
    pub device_family: String,
}

const MAX_KNOWN_SIGNIN_CONTEXTS: i64 = 50;

fn signin_context_hash(user_id: Uuid, ctx: &SignInContext) -> String {
    use sha2::{Digest, Sha256};
    let network = ctx
        .client_ip
        .map(crate::notifications::ip_network_prefix)
        .unwrap_or_else(|| "unknown-network".into());
    let country = ctx.country_code.as_deref().unwrap_or("");
    let mut hasher = Sha256::new();
    hasher.update(user_id.as_bytes());
    hasher.update(b"|");
    hasher.update(network.as_bytes());
    hasher.update(b"|");
    hasher.update(country.as_bytes());
    hasher.update(b"|");
    hasher.update(ctx.device_family.as_bytes());
    format!("{:x}", hasher.finalize())
}

/// Record an OAuth sign-in context and emit an `UnfamiliarSignIn` notification if the user
/// already has at least one known context and this sign-in does not match any of them.
/// Skips alerting on brand-new accounts (`is_new_user`) and first-ever baseline sign-ins.
pub async fn record_signin_and_notify_if_unfamiliar(
    pool: &PgPool,
    user_id: Uuid,
    is_new_user: bool,
    ctx: &SignInContext,
) -> Result<bool, sqlx::Error> {
    let hash = signin_context_hash(user_id, ctx);
    let mut tx = pool.begin().await?;

    // Serialize per-user sign-in context recording so concurrent OAuth callbacks
    // from the same unfamiliar device/network cannot emit duplicate alerts.
    let user_exists: Option<Uuid> =
        sqlx::query_scalar("SELECT id FROM users WHERE id = $1 FOR NO KEY UPDATE")
            .bind(user_id)
            .fetch_optional(&mut *tx)
            .await?;
    if user_exists.is_none() {
        return Ok(false);
    }

    // Check if this exact context is already known; if so, just touch last_seen_at.
    let updated = sqlx::query(
        "UPDATE user_known_signin_contexts
         SET last_seen_at = NOW()
         WHERE user_id = $1 AND context_hash = $2",
    )
    .bind(user_id)
    .bind(&hash)
    .execute(&mut *tx)
    .await?;

    if updated.rows_affected() > 0 {
        tx.commit().await?;
        return Ok(false);
    }

    let has_prior = !is_new_user
        && sqlx::query_scalar::<_, bool>(
            "SELECT EXISTS(SELECT 1 FROM user_known_signin_contexts WHERE user_id = $1)",
        )
        .bind(user_id)
        .fetch_one(&mut *tx)
        .await?;

    let inserted: Option<i32> = sqlx::query_scalar(
        "INSERT INTO user_known_signin_contexts (user_id, context_hash, country_code, device_family)
         VALUES ($1, $2, $3, $4)
         ON CONFLICT (user_id, context_hash) DO NOTHING
         RETURNING 1",
    )
    .bind(user_id)
    .bind(&hash)
    .bind(ctx.country_code.as_deref())
    .bind(&ctx.device_family)
    .fetch_optional(&mut *tx)
    .await?;

    sqlx::query(
        "DELETE FROM user_known_signin_contexts
         WHERE user_id = $1
           AND context_hash IN (
               SELECT context_hash FROM user_known_signin_contexts
               WHERE user_id = $1
               ORDER BY last_seen_at DESC
               OFFSET $2
           )",
    )
    .bind(user_id)
    .bind(MAX_KNOWN_SIGNIN_CONTEXTS)
    .execute(&mut *tx)
    .await?;

    let alerted = if inserted.is_some() && has_prior {
        let now_str = Utc::now().format("%b %-d, %Y at %H:%M UTC");
        let where_desc = match ctx.country_code.as_deref() {
            Some(cc) => format!("{} ({cc})", ctx.device_family),
            None => format!("{} (location unavailable)", ctx.device_family),
        };
        let body = format!(
            "Signed in on {now_str} from {where_desc}. If this wasn't you, review your linked accounts and sign out other sessions."
        );
        create_notification_in_tx(
            &mut tx,
            NewNotification::new(
                user_id,
                NotificationKind::UnfamiliarSignIn,
                "New sign-in from an unfamiliar device or network",
            )
            .body(&body)
            .target_url("/settings/accounts"),
        )
        .await?
    } else {
        false
    };

    tx.commit().await?;
    Ok(alerted)
}

/// Notify a reporter that moderation has finished reviewing their report without leaking rationale.
pub async fn notify_report_resolved(
    tx: &mut sqlx::PgConnection,
    reporter_id: Uuid,
    dedupe_key: &str,
    subject_phrase: &str,
) -> Result<bool, sqlx::Error> {
    let body = format!(
        "Our moderation team has reviewed {subject_phrase}. Thank you for helping keep Noms welcoming."
    );
    create_notification_in_tx(
        tx,
        NewNotification::new(
            reporter_id,
            NotificationKind::ModerationNotice,
            "Thanks for your report — we've finished reviewing it",
        )
        .body(&body)
        .dedupe(dedupe_key),
    )
    .await
}

pub async fn list_app_announcements(
    pool: &PgPool,
    limit: i64,
) -> Result<Vec<crate::notifications::AppAnnouncement>, sqlx::Error> {
    let rows = sqlx::query(
        "SELECT id, title, body, target_url, recipient_count, created_at
         FROM app_announcements
         ORDER BY id DESC
         LIMIT $1",
    )
    .bind(limit.clamp(1, 50))
    .fetch_all(pool)
    .await?;

    rows.into_iter()
        .map(|r| {
            let raw_url: Option<String> = r.try_get("target_url")?;
            Ok(crate::notifications::AppAnnouncement {
                id: r.try_get("id")?,
                title: r.try_get("title")?,
                body: r.try_get("body")?,
                target_url: sanitize_target_url(raw_url.as_deref()),
                recipient_count: r.try_get("recipient_count")?,
                created_at: r.try_get("created_at")?,
            })
        })
        .collect()
}

/// Publish an in-app `app_update` broadcast to every user who has not opted out
/// of `in_app_app_updates`. Uses a single set-based INSERT for atomicity at
/// current user scale; per-user retention pruning (`MAX_NOTIFICATIONS_PER_USER`)
/// runs on subsequent per-user notification inserts.
pub async fn publish_app_announcement(
    pool: &PgPool,
    author_id: Uuid,
    title: &str,
    body: &str,
    target_url: Option<&str>,
) -> Result<crate::notifications::AppAnnouncement, sqlx::Error> {
    let clean_title = truncate_chars(title, crate::notifications::MAX_ANNOUNCEMENT_TITLE_CHARS);
    let clean_body = truncate_chars(body, crate::notifications::MAX_ANNOUNCEMENT_BODY_CHARS);
    let clean_url = sanitize_target_url(target_url);

    let mut tx = pool.begin().await?;
    let (id, created_at): (i64, DateTime<Utc>) = sqlx::query_as(
        "INSERT INTO app_announcements (author_id, title, body, target_url)
         VALUES ($1, $2, $3, $4)
         RETURNING id, created_at",
    )
    .bind(author_id)
    .bind(&clean_title)
    .bind(&clean_body)
    .bind(&clean_url)
    .fetch_one(&mut *tx)
    .await?;

    let dedupe = format!("announcement:{id}");
    let inserted = sqlx::query(
        "INSERT INTO notifications (user_id, kind, title, body, target_url, dedupe_key)
         SELECT u.id, 'app_update', $1, $2, $3, $4
         FROM users u
         LEFT JOIN notification_preferences p ON p.user_id = u.id
         WHERE COALESCE(p.in_app_app_updates, TRUE) = TRUE
         ON CONFLICT (user_id, dedupe_key) WHERE dedupe_key IS NOT NULL DO NOTHING",
    )
    .bind(&clean_title)
    .bind(&clean_body)
    .bind(&clean_url)
    .bind(&dedupe)
    .execute(&mut *tx)
    .await?;

    let recipient_count = i32::try_from(inserted.rows_affected()).unwrap_or(i32::MAX);
    sqlx::query("UPDATE app_announcements SET recipient_count = $2 WHERE id = $1")
        .bind(id)
        .bind(recipient_count)
        .execute(&mut *tx)
        .await?;

    tx.commit().await?;

    Ok(crate::notifications::AppAnnouncement {
        id,
        title: clean_title,
        body: clean_body,
        target_url: clean_url,
        recipient_count,
        created_at,
    })
}

#[cfg(test)]
mod tests {
    use super::*;
    use crate::test_utils::{insert_test_user, setup_test_db};

    #[tokio::test]
    async fn notifications_enforce_owner_isolation_preferences_dedupe_and_visibility() {
        let (_db, pool) = setup_test_db().await;
        let owner = insert_test_user(&pool).await;
        let actor = insert_test_user(&pool).await;

        // 1. Self-notification is suppressed.
        let mut conn = pool.acquire().await.unwrap();
        let created_self = create_notification_in_tx(
            &mut conn,
            NewNotification::new(owner.id, NotificationKind::RecipeLike, "Self like")
                .actor(owner.id)
                .target_url("/recipes/123"),
        )
        .await
        .unwrap();
        assert!(!created_self);

        // 2. Welcome notification deduplicates on dedupe_key.
        let w1 = create_notification_in_tx(
            &mut conn,
            NewNotification::new(owner.id, NotificationKind::Welcome, "Welcome to Noms!")
                .body("Start saving recipes and planning meals.")
                .target_url("/dashboard")
                .dedupe("welcome"),
        )
        .await
        .unwrap();
        let w2 = create_notification_in_tx(
            &mut conn,
            NewNotification::new(owner.id, NotificationKind::Welcome, "Welcome to Noms!")
                .body("Duplicate")
                .target_url("/dashboard")
                .dedupe("welcome"),
        )
        .await
        .unwrap();
        assert!(w1);
        assert!(!w2);

        // 3. Preference opt-out suppresses optional categories (likes) while allowing others.
        let mut prefs = get_preferences(&pool, owner.id).await.unwrap();
        assert!(prefs.in_app_likes);
        prefs.in_app_likes = false;
        update_preferences(&pool, owner.id, prefs).await.unwrap();

        let like_suppressed = create_notification_in_tx(
            &mut conn,
            NewNotification::new(owner.id, NotificationKind::RecipeLike, "Liked your recipe")
                .actor(actor.id)
                .target_url("/recipes/123"),
        )
        .await
        .unwrap();
        assert!(!like_suppressed);

        // 4. Recipe visibility is enforced live when listing notifications.
        let recipe_id = Uuid::new_v4();
        sqlx::query(
            "INSERT INTO recipes (id, user_id, title, visibility, ingredients, instructions)
             VALUES ($1, $2, 'Secret Soup', 'private', '[]'::jsonb, '[]'::jsonb)",
        )
        .bind(recipe_id)
        .bind(actor.id)
        .execute(&pool)
        .await
        .unwrap();

        let fork_url = format!("/recipes/{recipe_id}");
        let fork_dedupe = format!("fork:{recipe_id}");
        let fork_created = create_notification_in_tx(
            &mut conn,
            NewNotification::new(owner.id, NotificationKind::RecipeFork, "Forked your recipe")
                .actor(actor.id)
                .body("Secret Soup")
                .target_url(&fork_url)
                .recipe(recipe_id)
                .dedupe(&fork_dedupe),
        )
        .await
        .unwrap();
        assert!(fork_created);
        drop(conn);

        let page = list_notifications(&pool, owner.id, NotificationFilter::All, None, 20)
            .await
            .unwrap();
        assert_eq!(page.unread_count, 2);
        assert_eq!(page.items.len(), 2);
        // Most recent item is the fork pointing at actor's now-private recipe -> unavailable, title & body redacted, URL hidden.
        assert_eq!(page.items[0].kind, NotificationKind::RecipeFork);
        assert!(!page.items[0].target_available);
        assert_eq!(page.items[0].title, "Fork of a recipe");
        assert_eq!(page.items[0].target_url, None);
        assert_eq!(page.items[0].body, "");

        // 5. Owner isolation: actor cannot see, mark read, or delete owner's notifications.
        let actor_page = list_notifications(&pool, actor.id, NotificationFilter::All, None, 20)
            .await
            .unwrap();
        assert_eq!(actor_page.items.len(), 0);
        assert!(!mark_read(&pool, actor.id, page.items[0].id).await.unwrap());
        assert!(!delete_notification(&pool, actor.id, page.items[0].id)
            .await
            .unwrap());

        // 6. Mark single read, filter unread, mark all read, delete.
        assert!(mark_read(&pool, owner.id, page.items[0].id).await.unwrap());
        let unread_page = list_notifications(&pool, owner.id, NotificationFilter::Unread, None, 20)
            .await
            .unwrap();
        assert_eq!(unread_page.unread_count, 1);
        assert_eq!(unread_page.items.len(), 1);
        assert_eq!(unread_page.items[0].kind, NotificationKind::Welcome);

        assert_eq!(mark_all_read(&pool, owner.id).await.unwrap(), 1);
        assert_eq!(unread_count(&pool, owner.id).await.unwrap(), 0);

        assert!(delete_notification(&pool, owner.id, page.items[0].id)
            .await
            .unwrap());
        let after_del = list_notifications(&pool, owner.id, NotificationFilter::All, None, 20)
            .await
            .unwrap();
        assert_eq!(after_del.items.len(), 1);
    }

    #[tokio::test]
    async fn welcome_achievement_pagination_and_retention_cap_work_end_to_end() {
        let (_db, pool) = setup_test_db().await;

        // 1. Brand-new OAuth signup emits exactly one Welcome notification; returning login does not duplicate.
        let provider_uid = format!("uid-{}", Uuid::new_v4());
        let make_info = || crate::auth::linking::OauthUserInfo {
            provider: crate::auth::linking::Provider::Google,
            provider_uid: provider_uid.clone(),
            email: Some("cook@example.test".into()),
            email_verified: true,
            display_name: "New Cook".into(),
            avatar_url: None,
        };
        let first = crate::auth::linking::login_or_create(&pool, make_info(), None)
            .await
            .unwrap();
        assert!(first.is_new_user);
        let second = crate::auth::linking::login_or_create(&pool, make_info(), None)
            .await
            .unwrap();
        assert!(!second.is_new_user);
        assert_eq!(first.user_id, second.user_id);

        let after_login =
            list_notifications(&pool, first.user_id, NotificationFilter::All, None, 20)
                .await
                .unwrap();
        assert_eq!(after_login.items.len(), 1);
        assert_eq!(after_login.items[0].kind, NotificationKind::Welcome);

        // 2. Unlocking an achievement emits AchievementUnlocked once.
        let disc = noms::achievements::ENTER_VILLAGE.to_string();
        let update = crate::db::achievements::sync(&pool, first.user_id, &[disc.clone()])
            .await
            .unwrap();
        assert!(!update.newly_unlocked.is_empty());
        let _ = crate::db::achievements::sync(&pool, first.user_id, &[disc])
            .await
            .unwrap();

        let after_ach = list_notifications(&pool, first.user_id, NotificationFilter::All, None, 20)
            .await
            .unwrap();
        assert_eq!(after_ach.items.len(), 2);
        assert_eq!(
            after_ach.items[0].kind,
            NotificationKind::AchievementUnlocked
        );

        // 3. Cursor pagination walks cleanly with has_more and next_before_id.
        let page1 = list_notifications(&pool, first.user_id, NotificationFilter::All, None, 1)
            .await
            .unwrap();
        assert_eq!(page1.items.len(), 1);
        assert!(page1.has_more);
        let cursor = page1.next_before_id.unwrap();
        let page2 = list_notifications(
            &pool,
            first.user_id,
            NotificationFilter::All,
            Some(cursor),
            1,
        )
        .await
        .unwrap();
        assert_eq!(page2.items.len(), 1);
        assert!(!page2.has_more);
        assert_eq!(page2.next_before_id, None);
        assert_ne!(page1.items[0].id, page2.items[0].id);

        // 4. Retention cap prunes rows beyond MAX_NOTIFICATIONS_PER_USER.
        sqlx::query(
            "INSERT INTO notifications (user_id, kind, title)
             SELECT $1, 'app_update', 'Update ' || g::text
             FROM generate_series(1, $2) AS g",
        )
        .bind(first.user_id)
        .bind(MAX_NOTIFICATIONS_PER_USER)
        .execute(&pool)
        .await
        .unwrap();

        let mut conn = pool.acquire().await.unwrap();
        create_notification_in_tx(
            &mut conn,
            NewNotification::new(first.user_id, NotificationKind::AppUpdate, "Newest update"),
        )
        .await
        .unwrap();
        drop(conn);

        let total: i64 =
            sqlx::query_scalar("SELECT COUNT(*)::BIGINT FROM notifications WHERE user_id = $1")
                .bind(first.user_id)
                .fetch_one(&pool)
                .await
                .unwrap();
        assert_eq!(total, MAX_NOTIFICATIONS_PER_USER);
    }

    #[tokio::test]
    async fn comment_attempt_like_emitters_and_live_redaction_work_end_to_end() {
        let (_db, pool) = setup_test_db().await;
        let owner = insert_test_user(&pool).await;
        let commenter = insert_test_user(&pool).await;
        let replier = insert_test_user(&pool).await;

        let recipe_id = Uuid::new_v4();
        sqlx::query(
            "INSERT INTO recipes (id, user_id, title, visibility, ingredients, instructions)
             VALUES ($1, $2, 'Crispy Garlic Noodles', 'public', '[]'::jsonb, '[]'::jsonb)",
        )
        .bind(recipe_id)
        .bind(owner.id)
        .execute(&pool)
        .await
        .unwrap();
        sqlx::query(
            "INSERT INTO recipe_versions (recipe_id, version_number, snapshot)
             VALUES ($1, 1, '{}'::jsonb)",
        )
        .bind(recipe_id)
        .execute(&pool)
        .await
        .unwrap();

        // Top-level comment + idempotent retry with same request_id -> only 1 notification.
        let req_id = Uuid::new_v4();
        crate::api::comments::apply(
            &pool,
            commenter.id,
            recipe_id,
            crate::api::comments::Change::Publish {
                parent: None,
                body: "Looks delicious!".into(),
                request_id: req_id,
            },
        )
        .await
        .unwrap();
        crate::api::comments::apply(
            &pool,
            commenter.id,
            recipe_id,
            crate::api::comments::Change::Publish {
                parent: None,
                body: "Looks delicious!".into(),
                request_id: req_id,
            },
        )
        .await
        .unwrap();

        let parent_id: i64 =
            sqlx::query_scalar("SELECT id FROM recipe_comments WHERE recipe_id = $1 LIMIT 1")
                .bind(recipe_id)
                .fetch_one(&pool)
                .await
                .unwrap();

        // Reply by third user notifies both parent commenter (CommentReply) and recipe owner (RecipeComment).
        crate::api::comments::apply(
            &pool,
            replier.id,
            recipe_id,
            crate::api::comments::Change::Publish {
                parent: Some(parent_id),
                body: "Agreed!".into(),
                request_id: Uuid::new_v4(),
            },
        )
        .await
        .unwrap();

        // Cooking attempt notifies recipe owner.
        crate::api::comments::apply(
            &pool,
            commenter.id,
            recipe_id,
            crate::api::comments::Change::Attempt {
                body: "Made it with chili oil!".into(),
                version: 1,
                assets: vec![],
                request_id: Uuid::new_v4(),
            },
        )
        .await
        .unwrap();

        // Recipe like -> unlike -> re-like deduplicates to 1 notification.
        for liked in [true, false, true] {
            crate::api::comments::apply(
                &pool,
                commenter.id,
                recipe_id,
                crate::api::comments::Change::SetRecipeLike { liked },
            )
            .await
            .unwrap();
        }

        // Comment like notifies commenter.
        crate::api::comments::apply(
            &pool,
            replier.id,
            recipe_id,
            crate::api::comments::Change::SetLike {
                id: parent_id,
                liked: true,
            },
        )
        .await
        .unwrap();

        let owner_page = list_notifications(&pool, owner.id, NotificationFilter::All, None, 20)
            .await
            .unwrap();
        assert_eq!(owner_page.items.len(), 4); // comment, reply-as-recipe-comment, attempt, recipe_like

        let commenter_page =
            list_notifications(&pool, commenter.id, NotificationFilter::All, None, 20)
                .await
                .unwrap();
        assert_eq!(commenter_page.items.len(), 2); // comment_like, comment_reply
        assert!(commenter_page.items[0].target_available);
        assert!(commenter_page.items[0]
            .title
            .contains("Crispy Garlic Noodles"));

        // Moderation-hiding the parent comment redacts the comment_like notification's title, body, and URL.
        sqlx::query("UPDATE recipe_comments SET moderation_hidden = true WHERE id = $1")
            .bind(parent_id)
            .execute(&pool)
            .await
            .unwrap();

        let after_hide = list_notifications(&pool, commenter.id, NotificationFilter::All, None, 20)
            .await
            .unwrap();
        let like_item = after_hide
            .items
            .iter()
            .find(|i| i.kind == NotificationKind::CommentLike)
            .unwrap();
        assert!(!like_item.target_available);
        assert_eq!(like_item.title, "Like on your comment");
        assert_eq!(like_item.target_url, None);
        assert_eq!(like_item.body, "");

        // Changing recipe to `unlisted` also redacts comment-targeted notifications (comments are public-only).
        sqlx::query("UPDATE recipes SET visibility = 'unlisted' WHERE id = $1")
            .bind(recipe_id)
            .execute(&pool)
            .await
            .unwrap();

        let after_unlisted =
            list_notifications(&pool, commenter.id, NotificationFilter::All, None, 20)
                .await
                .unwrap();
        for item in &after_unlisted.items {
            assert!(!item.target_available);
            assert!(!item.title.contains("Crispy Garlic Noodles"));
            assert_eq!(item.target_url, None);
            assert_eq!(item.body, "");
        }
    }

    #[tokio::test]
    async fn unfamiliar_signin_tracks_baseline_and_notifies_on_new_context() {
        let (_db, pool) = setup_test_db().await;
        let user = insert_test_user(&pool).await;

        let home_ctx = SignInContext {
            client_ip: Some("203.0.113.42".parse().unwrap()),
            country_code: Some("CA".into()),
            device_family: "Chrome on macOS".into(),
        };

        // 1. First sign-in (new user) establishes baseline without notifying.
        assert!(
            !record_signin_and_notify_if_unfamiliar(&pool, user.id, true, &home_ctx)
                .await
                .unwrap()
        );
        assert_eq!(unread_count(&pool, user.id).await.unwrap(), 0);

        // 2. Returning sign-in from the same /24 + country + device does not notify.
        let same_subnet_ctx = SignInContext {
            client_ip: Some("203.0.113.99".parse().unwrap()),
            country_code: Some("CA".into()),
            device_family: "Chrome on macOS".into(),
        };
        assert!(
            !record_signin_and_notify_if_unfamiliar(&pool, user.id, false, &same_subnet_ctx)
                .await
                .unwrap()
        );
        assert_eq!(unread_count(&pool, user.id).await.unwrap(), 0);

        // 3. Sign-in from an unfamiliar network/country/device triggers UnfamiliarSignIn alert.
        let travel_ctx = SignInContext {
            client_ip: Some("198.51.100.12".parse().unwrap()),
            country_code: Some("JP".into()),
            device_family: "Safari on iOS".into(),
        };
        assert!(
            record_signin_and_notify_if_unfamiliar(&pool, user.id, false, &travel_ctx)
                .await
                .unwrap()
        );

        let page = list_notifications(&pool, user.id, NotificationFilter::All, None, 10)
            .await
            .unwrap();
        assert_eq!(page.items.len(), 1);
        assert_eq!(page.items[0].kind, NotificationKind::UnfamiliarSignIn);
        assert_eq!(
            page.items[0].target_url.as_deref(),
            Some("/settings/accounts")
        );
        assert!(page.items[0].body.contains("Safari on iOS"));
        assert!(page.items[0].body.contains("JP"));

        // 4. Signing in again from that now-known travel context does not re-notify.
        assert!(
            !record_signin_and_notify_if_unfamiliar(&pool, user.id, false, &travel_ctx)
                .await
                .unwrap()
        );
        assert_eq!(unread_count(&pool, user.id).await.unwrap(), 1);

        // 5. Concurrent sign-ins from the same new context emit at most one alert.
        let concurrent_ctx = SignInContext {
            client_ip: Some("192.0.2.55".parse().unwrap()),
            country_code: Some("GB".into()),
            device_family: "Firefox on Linux".into(),
        };
        let (a, b) = tokio::join!(
            record_signin_and_notify_if_unfamiliar(&pool, user.id, false, &concurrent_ctx),
            record_signin_and_notify_if_unfamiliar(&pool, user.id, false, &concurrent_ctx),
        );
        assert_eq!(usize::from(a.unwrap()) + usize::from(b.unwrap()), 1);
        assert_eq!(unread_count(&pool, user.id).await.unwrap(), 2);
    }

    #[tokio::test]
    async fn app_announcement_broadcasts_respect_opt_out_and_list_history() {
        let (_db, pool) = setup_test_db().await;
        let admin = insert_test_user(&pool).await;
        let opted_in = insert_test_user(&pool).await;
        let opted_out = insert_test_user(&pool).await;

        let mut prefs = get_preferences(&pool, opted_out.id).await.unwrap();
        prefs.in_app_app_updates = false;
        update_preferences(&pool, opted_out.id, prefs)
            .await
            .unwrap();

        let created = publish_app_announcement(
            &pool,
            admin.id,
            "New in Noms: monthly meal planning",
            "Switch between week, month, quarter, and year views.",
            Some("/kitchen/meal-plan"),
        )
        .await
        .unwrap();

        // Both admin and opted_in have in_app_app_updates = true (default); opted_out does not.
        assert_eq!(created.recipient_count, 2);
        assert_eq!(created.target_url.as_deref(), Some("/kitchen/meal-plan"));

        let in_page = list_notifications(&pool, opted_in.id, NotificationFilter::All, None, 10)
            .await
            .unwrap();
        assert_eq!(in_page.items.len(), 1);
        assert_eq!(in_page.items[0].kind, NotificationKind::AppUpdate);
        assert_eq!(in_page.items[0].title, "New in Noms: monthly meal planning");
        assert_eq!(
            in_page.items[0].target_url.as_deref(),
            Some("/kitchen/meal-plan")
        );

        let out_page = list_notifications(&pool, opted_out.id, NotificationFilter::All, None, 10)
            .await
            .unwrap();
        assert!(out_page.items.is_empty());

        let history = list_app_announcements(&pool, 10).await.unwrap();
        assert_eq!(history.len(), 1);
        assert_eq!(history[0].id, created.id);
        assert_eq!(history[0].recipient_count, 2);
    }
}
