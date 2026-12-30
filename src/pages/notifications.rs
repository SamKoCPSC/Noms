//! Full `/notifications` inbox page (NOMS-032).
use crate::api::notifications::{
    delete_notification, list_notifications, mark_all_notifications_read, mark_notification_read,
};
use crate::auth::account_binding::use_form_account;
use crate::components::{bump_notification_refresh, NotificationRefresh};
use crate::notifications::{
    format_relative_time, NotificationFilter, NotificationItem, DEFAULT_NOTIFICATION_PAGE_SIZE,
};
use crate::Route;
use chrono::Utc;
use dioxus::prelude::*;

fn friendly_error(err: &ServerFnError) -> String {
    if let Some(msg) = crate::auth::account_binding::account_error_feedback(err) {
        return msg.into();
    }
    match err {
        ServerFnError::ServerError { message, .. } if !message.trim().is_empty() => message.clone(),
        _ => "Something went wrong. Please retry.".into(),
    }
}

#[component]
pub fn Notifications() -> Element {
    let account = use_form_account();
    let navigator = use_navigator();
    let shared_refresh = try_consume_context::<NotificationRefresh>();

    let mut filter = use_signal(|| NotificationFilter::All);
    let mut items = use_signal(Vec::<NotificationItem>::new);
    let mut unread_count = use_signal(|| 0_i64);
    let mut has_more = use_signal(|| false);
    let mut next_before_id = use_signal(|| None::<i64>);
    let mut loading = use_signal(|| true);
    let mut loading_more = use_signal(|| false);
    let mut busy = use_signal(|| false);
    let mut error = use_signal(|| None::<String>);
    let mut request_gen = use_signal(|| 0_u64);
    let mut local_refresh = use_signal(|| 0_u64);
    let mut ignore_shared = use_signal(|| None::<u64>);
    let mut last_fetch_key = use_signal(|| None::<(uuid::Uuid, NotificationFilter, u64)>);

    // Reload page 1 whenever filter, account, or external refresh changes.
    // Guarded by monotonic request_gen so slower responses cannot overwrite newer state.
    use_effect(move || {
        let Some(owner) = account() else {
            return;
        };
        let active_filter = filter();
        let local = local_refresh();
        let shared_val = shared_refresh.map(|r| (r.0)());
        let key = (owner, active_filter, local);
        if shared_val.is_some()
            && shared_val == *ignore_shared.peek()
            && *last_fetch_key.peek() == Some(key)
        {
            ignore_shared.set(None);
            return;
        }
        ignore_shared.set(None);
        last_fetch_key.set(Some(key));
        let gen = request_gen.peek().wrapping_add(1);
        request_gen.set(gen);
        loading.set(true);
        loading_more.set(false);
        error.set(None);
        spawn(async move {
            let res = list_notifications(
                Some(owner),
                active_filter,
                None,
                Some(DEFAULT_NOTIFICATION_PAGE_SIZE),
            )
            .await;
            if *request_gen.peek() != gen {
                return;
            }
            match res {
                Ok(page) => {
                    items.set(page.items);
                    unread_count.set(page.unread_count);
                    has_more.set(page.has_more);
                    next_before_id.set(page.next_before_id);
                }
                Err(err) => error.set(Some(friendly_error(&err))),
            }
            loading.set(false);
        });
    });

    let load_more = move |_| {
        let Some(cursor) = next_before_id() else {
            return;
        };
        if loading_more() || loading() {
            return;
        }
        let gen = *request_gen.peek();
        loading_more.set(true);
        error.set(None);
        let owner = account();
        let active_filter = filter();
        spawn(async move {
            let res = list_notifications(
                owner,
                active_filter,
                Some(cursor),
                Some(DEFAULT_NOTIFICATION_PAGE_SIZE),
            )
            .await;
            if *request_gen.peek() != gen {
                return;
            }
            match res {
                Ok(page) => {
                    items.write().extend(page.items);
                    unread_count.set(page.unread_count);
                    has_more.set(page.has_more);
                    next_before_id.set(page.next_before_id);
                }
                Err(err) => error.set(Some(friendly_error(&err))),
            }
            loading_more.set(false);
        });
    };

    let now = Utc::now();

    rsx! {
        section { class: "container notif-page", aria_label: "Notifications",
            header { class: "notif-page__head",
                div {
                    h1 { class: "brand-title",
                        crate::components::base::PageIcon { kind: crate::components::base::PageIconKind::Notifications }
                        span { "Notifications" }
                    }
                    p { class: "notif-page__sub", "Activity on your recipes, achievements, and account updates." }
                }
                div { class: "notif-page__actions",
                    if unread_count() > 0 {
                        button {
                            r#type: "button",
                            class: "btn btn-secondary",
                            disabled: busy(),
                            onclick: move |_| {
                                if busy() {
                                    return;
                                }
                                busy.set(true);
                                let owner = account();
                                spawn(async move {
                                    match mark_all_notifications_read(owner).await {
                                        Ok(_) => {
                                            bump_notification_refresh();
                                        }
                                        Err(err) => error.set(Some(friendly_error(&err))),
                                    }
                                    busy.set(false);
                                });
                            },
                            "Mark all read"
                        }
                    }
                    Link {
                        to: Route::SettingsNotifications {},
                        class: "btn btn-secondary",
                        "Notification settings"
                    }
                }
            }

            div { class: "notif-filter-bar", role: "group", aria_label: "Filter notifications",
                button {
                    r#type: "button",
                    aria_pressed: filter() == NotificationFilter::All,
                    class: if filter() == NotificationFilter::All {
                        "notif-filter-tab notif-filter-tab--active"
                    } else {
                        "notif-filter-tab"
                    },
                    onclick: move |_| filter.set(NotificationFilter::All),
                    "All"
                }
                button {
                    r#type: "button",
                    aria_pressed: filter() == NotificationFilter::Unread,
                    class: if filter() == NotificationFilter::Unread {
                        "notif-filter-tab notif-filter-tab--active"
                    } else {
                        "notif-filter-tab"
                    },
                    onclick: move |_| filter.set(NotificationFilter::Unread),
                    "Unread"
                    if unread_count() > 0 {
                        span { class: "notif-filter-count", "{unread_count()}" }
                    }
                }
            }

            if let Some(msg) = error() {
                div { class: "notif-banner notif-banner--error", role: "alert",
                    span { "{msg}" }
                    button {
                        r#type: "button",
                        class: "btn btn-secondary",
                        onclick: move |_| local_refresh += 1,
                        "Retry"
                    }
                }
            }

            if loading() {
                p { role: "status", class: "notif-status", "Loading notifications…" }
            } else if items.read().is_empty() {
                div { class: "neumo-card notif-empty-card",
                    crate::components::base::PageIcon { kind: crate::components::base::PageIconKind::Notifications }
                    h2 {
                        if filter() == NotificationFilter::Unread {
                            "No unread notifications"
                        } else {
                            "No notifications yet"
                        }
                    }
                    p {
                        if filter() == NotificationFilter::Unread {
                            "You're all caught up."
                        } else {
                            "When someone comments on, likes, or forks one of your recipes, it will show up here."
                        }
                    }
                }
            } else {
                div { class: "notif-list",
                    for item in items.read().iter() {
                        {
                            let id = item.id;
                            let is_read = item.is_read;
                            let target_url = item.target_url.clone();
                            let target_available = item.target_available;
                            let actor_prefix = item.actor_label();
                            let rel_time = format_relative_time(item.created_at, now);
                            rsx! {
                                article {
                                    key: "{id}",
                                    class: if is_read {
                                        "neumo-card notif-card"
                                    } else {
                                        "neumo-card notif-card notif-card--unread"
                                    },
                                    span { class: "notif-card__icon", aria_hidden: "true", "{item.kind.icon()}" }
                                    div { class: "notif-card__main",
                                        div { class: "notif-card__meta",
                                            span { class: "notif-kind-pill", "{item.kind.category_label()}" }
                                            span { class: "notif-item__time", "{rel_time}" }
                                            if !is_read {
                                                span { class: "notif-unread-pill", "Unread" }
                                            }
                                        }
                                        h2 { class: "notif-card__title",
                                            if let Some(name) = actor_prefix {
                                                strong { "{name} " }
                                            }
                                            span { "{item.title}" }
                                        }
                                        if !item.body.is_empty() {
                                            p { class: "notif-card__body", "{item.body}" }
                                        } else if !target_available {
                                            p { class: "notif-item__muted", "This item is no longer available." }
                                        }
                                        div { class: "notif-card__actions",
                                            if let Some(url) = target_url {
                                                button {
                                                    r#type: "button",
                                                    class: "btn btn-secondary",
                                                    onclick: move |_| {
                                                        let url = url.clone();
                                                        if !is_read {
                                                            let owner = account();
                                                            spawn(async move {
                                                                let _ = mark_notification_read(owner, id).await;
                                                                bump_notification_refresh();
                                                            });
                                                        }
                                                        navigator.push(url);
                                                    },
                                                    "Open →"
                                                }
                                            }
                                            if !is_read {
                                                button {
                                                    r#type: "button",
                                                    class: "btn btn-ghost",
                                                    disabled: busy(),
                                                    onclick: move |_| {
                                                        if busy() {
                                                            return;
                                                        }
                                                        busy.set(true);
                                                        let gen = *request_gen.peek();
                                                        let owner = account();
                                                        spawn(async move {
                                                            match mark_notification_read(owner, id).await {
                                                                Ok(true) => {
                                                                    if *request_gen.peek() == gen {
                                                                        if *filter.peek() == NotificationFilter::Unread {
                                                                            items.write().retain(|it| it.id != id);
                                                                        } else if let Some(it) = items.write().iter_mut().find(|it| it.id == id) {
                                                                            it.is_read = true;
                                                                        }
                                                                        let next_unread = unread_count.peek().saturating_sub(1);
                                                                        unread_count.set(next_unread);
                                                                        ignore_shared.set(bump_notification_refresh());
                                                                    } else {
                                                                        bump_notification_refresh();
                                                                    }
                                                                }
                                                                Ok(false) => {}
                                                                Err(err) => error.set(Some(friendly_error(&err))),
                                                            }
                                                            busy.set(false);
                                                        });
                                                    },
                                                    "Mark read"
                                                }
                                            }
                                            button {
                                                r#type: "button",
                                                class: "btn btn-ghost",
                                                disabled: busy(),
                                                aria_label: "Remove notification",
                                                onclick: move |_| {
                                                    if busy() {
                                                        return;
                                                    }
                                                    busy.set(true);
                                                    let gen = *request_gen.peek();
                                                    let owner = account();
                                                    spawn(async move {
                                                        match delete_notification(owner, id).await {
                                                            Ok(true) => {
                                                                if *request_gen.peek() == gen {
                                                                    items.write().retain(|it| it.id != id);
                                                                    if !is_read {
                                                                        let next_unread = unread_count.peek().saturating_sub(1);
                                                                        unread_count.set(next_unread);
                                                                    }
                                                                    ignore_shared.set(bump_notification_refresh());
                                                                } else {
                                                                    bump_notification_refresh();
                                                                }
                                                            }
                                                            Ok(false) => {}
                                                            Err(err) => error.set(Some(friendly_error(&err))),
                                                        }
                                                        busy.set(false);
                                                    });
                                                },
                                                "Remove"
                                            }
                                        }
                                    }
                                }
                            }
                        }
                    }
                }
                if has_more() {
                    div { class: "notif-load-more",
                        button {
                            r#type: "button",
                            class: "btn btn-secondary",
                            disabled: loading_more(),
                            onclick: load_more,
                            if loading_more() { "Loading…" } else { "Load more" }
                        }
                    }
                }
            }
        }
    }
}
