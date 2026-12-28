//! Session-owned in-app notification server functions (NOMS-032).
use crate::notifications::*;
use dioxus::prelude::*;
use uuid::Uuid;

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
    crate::security::enforce_user_request_budget(
        owner,
        if mutation {
            crate::security::RequestClass::Mutation
        } else {
            crate::security::RequestClass::CollectionRead
        },
    )
    .map_err(|_| ServerFnError::new("Too many notification requests. Wait a moment and retry."))?;
    crate::security::run_with_database_budget(
        crate::security::DATABASE_EXECUTION_BUDGET,
        op(crate::db::get_pool(), owner),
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
