//! Navbar notification bell with unread badge and dropdown preview (NOMS-032).
use crate::api::notifications::{
    get_unread_notification_count, list_notifications, mark_all_notifications_read,
    mark_notification_read,
};
use crate::auth::context::use_auth;
use crate::notifications::{
    format_relative_time, NotificationFilter, NotificationItem, DROPDOWN_NOTIFICATION_LIMIT,
};
use crate::Route;
use chrono::Utc;
use dioxus::prelude::*;

/// Shared signal provided at app root so navbar bell badges stay in sync with `/notifications`.
#[derive(Clone, Copy)]
pub struct NotificationRefresh(pub Signal<u64>);

pub fn bump_notification_refresh() -> Option<u64> {
    if let Some(mut refresh) = try_consume_context::<NotificationRefresh>() {
        let next = refresh.0.peek().wrapping_add(1);
        refresh.0.set(next);
        Some(next)
    } else {
        None
    }
}

/// Single shared unread-count fetcher for `Navbar` so desktop & mobile bell mounts share one request.
/// Uses live `use_auth()` rather than `use_form_account()` because `Navbar` persists across account changes.
pub fn use_unread_notification_count(is_signed_in: bool) -> i64 {
    let auth = use_auth();
    let live_user_id = if auth.is_authenticated {
        auth.current_user_id
    } else {
        None
    };
    let route = use_route::<Route>();
    let shared_refresh = try_consume_context::<NotificationRefresh>();

    let unread_res = use_resource(use_reactive(
        (&is_signed_in, &live_user_id, &route),
        move |(signed_in, owner, _)| {
            let _shared = shared_refresh.map(|r| (r.0)());
            async move {
                if !signed_in || owner.is_none() {
                    return Ok(0_i64);
                }
                get_unread_notification_count(owner).await
            }
        },
    ));

    let count = match unread_res.read().as_ref() {
        Some(Ok(n)) => *n,
        _ => 0,
    };
    count
}

#[component]
pub fn NotificationBell(#[props(default = false)] mobile: bool, unread: i64) -> Element {
    let auth = use_auth();
    let live_user_id = if auth.is_authenticated {
        auth.current_user_id
    } else {
        None
    };
    let route = use_route::<Route>();
    let navigator = use_navigator();
    let shared_refresh = try_consume_context::<NotificationRefresh>();

    let mut open = use_signal(|| false);
    let mut busy = use_signal(|| false);

    // Close dropdown on navigation or account switch without bumping any fetch signal.
    use_effect(use_reactive((&route, &live_user_id), move |_| {
        open.set(false);
    }));

    let preview_res = use_resource(use_reactive((&live_user_id,), move |(owner,)| {
        let is_open = open();
        let _shared = shared_refresh.map(|r| (r.0)());
        async move {
            if !is_open || owner.is_none() {
                return Ok(None);
            }
            list_notifications(
                owner,
                NotificationFilter::All,
                None,
                Some(DROPDOWN_NOTIFICATION_LIMIT),
            )
            .await
            .map(Some)
        }
    }));

    let badge_text = if unread > 99 {
        "99+".to_string()
    } else {
        unread.to_string()
    };

    let aria_label = if unread > 0 {
        format!("Notifications, {unread} unread")
    } else {
        "Notifications".to_string()
    };

    let mut open_item = move |item: NotificationItem| {
        let id = item.id;
        let was_unread = !item.is_read;
        let dest = item.target_url.clone();
        open.set(false);
        if was_unread {
            let owner = live_user_id;
            spawn(async move {
                let _ = mark_notification_read(owner, id).await;
                bump_notification_refresh();
            });
        }
        if let Some(url) = dest {
            navigator.push(url);
        }
    };

    let trigger_class = if mobile {
        "notif-bell-btn notif-bell-btn--mobile touch-target"
    } else {
        "notif-bell-btn btn btn-primary navbar-contained-action touch-target"
    };

    rsx! {
        div {
            class: if mobile { "notif-bell-wrap notif-bell-wrap--mobile" } else { "notif-bell-wrap" },
            onkeydown: move |evt| {
                if evt.key() == Key::Escape && open() {
                    open.set(false);
                }
            },
            button {
                r#type: "button",
                class: "{trigger_class}",
                aria_label: "{aria_label}",
                aria_haspopup: "dialog",
                aria_expanded: open(),
                onclick: move |_| open.toggle(),
                svg {
                    view_box: "0 0 24 24",
                    width: "20",
                    height: "20",
                    fill: "none",
                    stroke: "currentColor",
                    stroke_width: "1.9",
                    stroke_linecap: "round",
                    stroke_linejoin: "round",
                    "aria-hidden": "true",
                    path { d: "M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" }
                    path { d: "M13.73 21a2 2 0 0 1-3.46 0" }
                }
                if unread > 0 {
                    span { class: "notif-badge", aria_hidden: "true", "{badge_text}" }
                }
            }

            if open() {
                div {
                    class: "notif-backdrop",
                    onclick: move |_| open.set(false),
                }
                div {
                    class: "feedback-surface notif-dropdown",
                    role: "dialog",
                    tabindex: "-1",
                    aria_label: "Recent notifications",
                    div { class: "notif-dropdown__head",
                        strong { "Notifications" }
                        if unread > 0 {
                            button {
                                r#type: "button",
                                class: "notif-link-btn",
                                disabled: busy(),
                                onclick: move |_| {
                                    if busy() {
                                        return;
                                    }
                                    busy.set(true);
                                    let owner = live_user_id;
                                    spawn(async move {
                                        let _ = mark_all_notifications_read(owner).await;
                                        bump_notification_refresh();
                                        busy.set(false);
                                    });
                                },
                                "Mark all read"
                            }
                        }
                    }
                    div { class: "notif-dropdown__list",
                        match preview_res.read().as_ref() {
                            None | Some(Ok(None)) => rsx! {
                                p { class: "notif-empty", role: "status", "Loading notifications…" }
                            },
                            Some(Err(_)) => rsx! {
                                p { class: "notif-empty", role: "alert", "Could not load notifications." }
                            },
                            Some(Ok(Some(page))) if page.items.is_empty() => rsx! {
                                p { class: "notif-empty", "You're all caught up." }
                            },
                            Some(Ok(Some(page))) => {
                                let now = Utc::now();
                                rsx! {
                                    for item in &page.items {
                                        {
                                            let item_click = item.clone();
                                            let actor_prefix = item.actor_label();
                                            let rel_time = format_relative_time(item.created_at, now);
                                            rsx! {
                                                button {
                                                    key: "{item.id}",
                                                    r#type: "button",
                                                    class: if item.is_read {
                                                        "notif-item"
                                                    } else {
                                                        "notif-item notif-item--unread"
                                                    },
                                                    onclick: move |_| open_item(item_click.clone()),
                                                    span { class: "notif-item__icon", aria_hidden: "true", "{item.kind.icon()}" }
                                                    div { class: "notif-item__content",
                                                        div { class: "notif-item__title",
                                                            if let Some(name) = actor_prefix {
                                                                strong { "{name} " }
                                                            }
                                                            span { "{item.title}" }
                                                        }
                                                        if !item.body.is_empty() {
                                                            p { class: "notif-item__body", "{item.body}" }
                                                        } else if !item.target_available {
                                                            p { class: "notif-item__muted", "Item no longer available" }
                                                        }
                                                        span { class: "notif-item__time", "{rel_time}" }
                                                    }
                                                    if !item.is_read {
                                                        span { class: "notif-unread-dot", aria_hidden: "true" }
                                                    }
                                                }
                                            }
                                        }
                                    }
                                }
                            }
                        }
                    }
                    div { class: "notif-dropdown__foot",
                        Link {
                            to: Route::SettingsNotifications {},
                            class: "notif-foot-link",
                            onclick: move |_| open.set(false),
                            "Preferences"
                        }
                        Link {
                            to: Route::Notifications {},
                            class: "notif-foot-link notif-foot-link--primary",
                            onclick: move |_| open.set(false),
                            "View all →"
                        }
                    }
                }
            }
        }
    }
}
