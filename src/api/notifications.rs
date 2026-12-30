//! Session-owned in-app notification server functions (NOMS-032).
use crate::notifications::*;
use dioxus::prelude::*;
use uuid::Uuid;

#[cfg(feature = "server")]
async fn run_for_actor<T, F, Fut>(actor: Uuid, mutation: bool, op: F) -> Result<T, ServerFnError>
where
    F: FnOnce(sqlx::PgPool, Uuid) -> Fut,
    Fut: std::future::Future<Output = Result<T, sqlx::Error>>,
{
    crate::security::enforce_user_request_budget(
        actor,
        if mutation {
            crate::security::RequestClass::Mutation
        } else {
            crate::security::RequestClass::CollectionRead
        },
    )
    .map_err(|_| ServerFnError::new("Too many notification requests. Wait a moment and retry."))?;
    crate::security::run_with_database_budget(
        crate::security::DATABASE_EXECUTION_BUDGET,
        op(crate::db::get_pool(), actor),
    )
    .await
    .map_err(|_| {
        ServerFnError::new("This notification request timed out. Retry to confirm its result.")
    })?
    .map_err(|err| {
        tracing::error!(error = %err, "Notification database operation failed");
        ServerFnError::new("Unable to complete notification request. Please retry.")
    })
}

#[cfg(feature = "server")]
async fn run_for_owner<T, F, Fut>(
    expected: Option<Uuid>,
    mutation: bool,
    op: F,
) -> Result<T, ServerFnError>
where
    F: FnOnce(sqlx::PgPool, Uuid) -> Fut,
    Fut: std::future::Future<Output = Result<T, sqlx::Error>>,
{
    let owner = crate::auth::account_binding::require_form_account(expected).await?;
    run_for_actor(owner, mutation, op).await
}

#[cfg(feature = "server")]
async fn run_for_moderator<T, F, Fut>(
    expected: Option<Uuid>,
    mutation: bool,
    op: F,
) -> Result<T, ServerFnError>
where
    F: FnOnce(sqlx::PgPool, Uuid) -> Fut,
    Fut: std::future::Future<Output = Result<T, sqlx::Error>>,
{
    let actor = crate::api::moderation::moderator(expected).await?;
    run_for_actor(actor, mutation, op).await
}

#[server]
pub async fn get_unread_notification_count(
    expected_account_id: Option<Uuid>,
) -> Result<i64, ServerFnError> {
    run_for_owner(expected_account_id, false, |pool, owner| async move {
        crate::db::notifications::unread_count(&pool, owner).await
    })
    .await
}

#[server]
pub async fn list_notifications(
    expected_account_id: Option<Uuid>,
    filter: NotificationFilter,
    before_id: Option<i64>,
    limit: Option<u32>,
) -> Result<NotificationPage, ServerFnError> {
    let page_size = limit
        .unwrap_or(DEFAULT_NOTIFICATION_PAGE_SIZE)
        .clamp(1, MAX_NOTIFICATION_PAGE_SIZE);
    run_for_owner(expected_account_id, false, move |pool, owner| async move {
        crate::db::notifications::list_notifications(&pool, owner, filter, before_id, page_size)
            .await
    })
    .await
}

#[server]
pub async fn mark_notification_read(
    expected_account_id: Option<Uuid>,
    notification_id: i64,
) -> Result<bool, ServerFnError> {
    run_for_owner(expected_account_id, true, move |pool, owner| async move {
        crate::db::notifications::mark_read(&pool, owner, notification_id).await
    })
    .await
}

#[server]
pub async fn mark_all_notifications_read(
    expected_account_id: Option<Uuid>,
) -> Result<u64, ServerFnError> {
    run_for_owner(expected_account_id, true, |pool, owner| async move {
        crate::db::notifications::mark_all_read(&pool, owner).await
    })
    .await
}

#[server]
pub async fn delete_notification(
    expected_account_id: Option<Uuid>,
    notification_id: i64,
) -> Result<bool, ServerFnError> {
    run_for_owner(expected_account_id, true, move |pool, owner| async move {
        crate::db::notifications::delete_notification(&pool, owner, notification_id).await
    })
    .await
}

#[server]
pub async fn get_notification_preferences(
    expected_account_id: Option<Uuid>,
) -> Result<NotificationPreferences, ServerFnError> {
    run_for_owner(expected_account_id, false, |pool, owner| async move {
        crate::db::notifications::get_preferences(&pool, owner).await
    })
    .await
}

#[server]
pub async fn update_notification_preferences(
    expected_account_id: Option<Uuid>,
    prefs: NotificationPreferences,
) -> Result<NotificationPreferences, ServerFnError> {
    run_for_owner(expected_account_id, true, move |pool, owner| async move {
        crate::db::notifications::update_preferences(&pool, owner, prefs).await
    })
    .await
}

#[server]
pub async fn list_app_announcements(
    expected_account_id: Option<Uuid>,
) -> Result<Vec<AppAnnouncement>, ServerFnError> {
    run_for_moderator(expected_account_id, false, |pool, _| async move {
        crate::db::notifications::list_app_announcements(&pool, 30).await
    })
    .await
}

#[server]
pub async fn publish_app_announcement(
    expected_account_id: Option<Uuid>,
    title: String,
    body: String,
    target_url: Option<String>,
) -> Result<AppAnnouncement, ServerFnError> {
    let actor = crate::api::moderation::moderator(expected_account_id).await?;
    let validated = validate_announcement_input(&title, &body, target_url.as_deref())
        .map_err(ServerFnError::new)?;
    run_for_actor(actor, true, move |pool, actor| async move {
        crate::db::notifications::publish_app_announcement(
            &pool,
            actor,
            &validated.title,
            &validated.body,
            validated.target_url.as_deref(),
        )
        .await
    })
    .await
}

#[cfg(feature = "server")]
fn map_unsubscribe_token_error(
    err: crate::email::unsubscribe::UnsubscribeTokenError,
) -> ServerFnError {
    use crate::email::unsubscribe::UnsubscribeTokenError;
    match err {
        UnsubscribeTokenError::Expired => ServerFnError::new(
            "This unsubscribe link has expired. Open Notification settings to update your email preferences.",
        ),
        UnsubscribeTokenError::Malformed | UnsubscribeTokenError::InvalidSignature => {
            ServerFnError::new(
                "This unsubscribe link is invalid. Open Notification settings to update your email preferences.",
            )
        }
        UnsubscribeTokenError::MissingSecret => {
            tracing::error!("Unsubscribe signing key is unavailable");
            ServerFnError::new(
                "We couldn't verify this unsubscribe link right now. Please try again later or open Notification settings.",
            )
        }
    }
}

#[server]
pub async fn preview_email_unsubscribe(token: String) -> Result<UnsubscribePreview, ServerFnError> {
    crate::security::enforce_request_budget(None, crate::security::RequestClass::PublicDiscovery)
        .map_err(|_| ServerFnError::new("Too many requests. Wait a moment and retry."))?;
    let claims = crate::email::unsubscribe::verify_unsubscribe_token(&token)
        .map_err(map_unsubscribe_token_error)?;
    let already_unsubscribed = crate::security::run_with_database_budget(
        crate::security::DATABASE_EXECUTION_BUDGET,
        async move {
            let pool = crate::db::get_pool();
            let exists: bool =
                sqlx::query_scalar("SELECT EXISTS(SELECT 1 FROM users WHERE id = $1)")
                    .bind(claims.uid)
                    .fetch_one(&pool)
                    .await?;
            if !exists {
                return Ok::<bool, sqlx::Error>(true);
            }
            let prefs = crate::db::notifications::get_preferences(&pool, claims.uid).await?;
            Ok(!claims.cat.is_enabled(&prefs))
        },
    )
    .await
    .map_err(|_| ServerFnError::new("Request timed out. Please retry."))?
    .map_err(|err| {
        tracing::error!(error = %err, "Failed to preview email unsubscribe");
        ServerFnError::new("Unable to verify unsubscribe link. Please retry.")
    })?;
    Ok(UnsubscribePreview {
        category: claims.cat,
        already_unsubscribed,
    })
}

#[server]
pub async fn confirm_email_unsubscribe(
    token: String,
) -> Result<EmailUnsubscribeCategory, ServerFnError> {
    crate::security::enforce_request_budget(None, crate::security::RequestClass::Mutation)
        .map_err(|_| ServerFnError::new("Too many requests. Wait a moment and retry."))?;
    let claims = crate::email::unsubscribe::verify_unsubscribe_token(&token)
        .map_err(map_unsubscribe_token_error)?;
    crate::security::run_with_database_budget(
        crate::security::DATABASE_EXECUTION_BUDGET,
        async move {
            crate::db::email_outbox::apply_unsubscribe(
                &crate::db::get_pool(),
                claims.uid,
                claims.cat,
            )
            .await
        },
    )
    .await
    .map_err(|_| ServerFnError::new("Request timed out. Please retry."))?
    .map_err(|err| {
        tracing::error!(error = %err, "Failed to confirm email unsubscribe");
        ServerFnError::new("Unable to update your email preferences. Please retry.")
    })?;
    Ok(claims.cat)
}

#[server]
pub async fn get_newsletter_dashboard(
    expected_account_id: Option<Uuid>,
) -> Result<NewsletterDashboard, ServerFnError> {
    run_for_moderator(expected_account_id, false, |pool, _| async move {
        crate::db::email_outbox::get_newsletter_dashboard(&pool, 30).await
    })
    .await
}

#[server]
pub async fn send_test_newsletter(
    expected_account_id: Option<Uuid>,
    subject: String,
    heading: Option<String>,
    body: String,
    action_label: Option<String>,
    target_url: Option<String>,
) -> Result<(), ServerFnError> {
    let actor = crate::api::moderation::moderator(expected_account_id).await?;
    let validated = validate_newsletter_input(
        &subject,
        heading.as_deref(),
        &body,
        action_label.as_deref(),
        target_url.as_deref(),
    )
    .map_err(ServerFnError::new)?;
    let queued = run_for_actor(actor, true, move |pool, actor| async move {
        crate::db::email_outbox::enqueue_newsletter_test_email(&pool, actor, &validated).await
    })
    .await?;
    if !queued {
        return Err(ServerFnError::new(
            "Your account does not have a verified deliverable email address for test sends.",
        ));
    }
    Ok(())
}

#[server]
pub async fn publish_newsletter(
    expected_account_id: Option<Uuid>,
    subject: String,
    heading: Option<String>,
    body: String,
    action_label: Option<String>,
    target_url: Option<String>,
) -> Result<NewsletterSummary, ServerFnError> {
    let actor = crate::api::moderation::moderator(expected_account_id).await?;
    let validated = validate_newsletter_input(
        &subject,
        heading.as_deref(),
        &body,
        action_label.as_deref(),
        target_url.as_deref(),
    )
    .map_err(ServerFnError::new)?;
    run_for_actor(actor, true, move |pool, actor| async move {
        crate::db::email_outbox::publish_newsletter(&pool, actor, &validated).await
    })
    .await
}
