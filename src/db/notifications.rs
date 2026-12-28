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

/// Insert an in-app notification inside an existing connection/transaction.
/// Suppresses self-notifications, respects the recipient's in-app preferences,
/// deduplicates on `(user_id, dedupe_key)`, and prunes oldest rows beyond `MAX_NOTIFICATIONS_PER_USER`.
pub async fn create_notification_in_tx(
    conn: &mut PgConnection,
    input: NewNotification<'_>,
) -> Result<bool, sqlx::Error> {
    if input.actor_id == Some(input.recipient_id) {
        return Ok(false);
    }

    if !input.kind.is_always_enabled() {
        let prefs = get_preferences_in_conn(&mut *conn, input.recipient_id).await?;
        if !input.kind.is_in_app_enabled(&prefs) {
            return Ok(false);
        }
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

    if inserted.is_none() {
        return Ok(false);
    }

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

    Ok(true)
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
}
