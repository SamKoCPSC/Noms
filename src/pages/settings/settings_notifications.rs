//! `/settings/notifications` preferences page (NOMS-032).
use crate::api::notifications::{get_notification_preferences, update_notification_preferences};
use crate::auth::account_binding::use_form_account;
use crate::components::base::{SettingsTab, SettingsTabs};
use crate::notifications::NotificationPreferences;
use crate::Route;
use dioxus::prelude::*;

fn friendly_error(err: &ServerFnError) -> String {
    if let Some(msg) = crate::auth::account_binding::account_error_feedback(err) {
        return msg.into();
    }
    match err {
        ServerFnError::ServerError { message, .. } if !message.trim().is_empty() => message.clone(),
        _ => "Unable to save notification preferences. Please retry.".into(),
    }
}

struct PrefRowSpec {
    id: &'static str,
    title: &'static str,
    description: &'static str,
    get: fn(&NotificationPreferences) -> bool,
    set: fn(&mut NotificationPreferences, bool),
}

const IN_APP_PREF_ROWS: &[PrefRowSpec] = &[
    PrefRowSpec {
        id: "pref-in-app-comments",
        title: "Recipe comments, replies, and cooking attempts",
        description: "When someone comments on your recipe, replies to your comment, or shares a cooking attempt.",
        get: |p| p.in_app_recipe_comments,
        set: |p, v| p.in_app_recipe_comments = v,
    },
    PrefRowSpec {
        id: "pref-in-app-forks",
        title: "Recipe forks",
        description: "When another member publishes a public or unlisted fork of your recipe.",
        get: |p| p.in_app_recipe_forks,
        set: |p, v| p.in_app_recipe_forks = v,
    },
    PrefRowSpec {
        id: "pref-in-app-likes",
        title: "Likes",
        description: "When someone likes your recipe or comment.",
        get: |p| p.in_app_likes,
        set: |p, v| p.in_app_likes = v,
    },
    PrefRowSpec {
        id: "pref-in-app-achievements",
        title: "Achievements & stickers",
        description: "When you unlock a new Noms sticker or cooking milestone.",
        get: |p| p.in_app_achievements,
        set: |p, v| p.in_app_achievements = v,
    },
    PrefRowSpec {
        id: "pref-in-app-updates",
        title: "App updates & announcements",
        description: "Release notes and occasional product announcements from Noms.",
        get: |p| p.in_app_app_updates,
        set: |p, v| p.in_app_app_updates = v,
    },
];

const EMAIL_PREF_ROWS: &[PrefRowSpec] = &[
    PrefRowSpec {
        id: "pref-email-comments",
        title: "Email for recipe comments, replies & cooking attempts",
        description: "Receive an email when someone comments on your recipe, replies to you, or shares a cooking attempt.",
        get: |p| p.email_recipe_comments,
        set: |p, v| p.email_recipe_comments = v,
    },
    PrefRowSpec {
        id: "pref-email-forks",
        title: "Email for recipe forks",
        description: "Receive an email when someone forks one of your recipes.",
        get: |p| p.email_recipe_forks,
        set: |p, v| p.email_recipe_forks = v,
    },
    PrefRowSpec {
        id: "pref-email-likes",
        title: "Email for likes",
        description: "Receive email alerts for likes on your recipes and comments.",
        get: |p| p.email_likes,
        set: |p, v| p.email_likes = v,
    },
    PrefRowSpec {
        id: "pref-email-newsletter",
        title: "Noms newsletter (opt-in)",
        description: "Occasional seasonal recipes and feature highlights by email.",
        get: |p| p.email_newsletter,
        set: |p, v| p.email_newsletter = v,
    },
];

#[component]
pub fn SettingsNotifications() -> Element {
    let account = use_form_account();
    let mut prefs = use_signal(NotificationPreferences::default);
    let mut loaded = use_signal(|| false);
    let mut saving = use_signal(|| false);
    let mut load_gen = use_signal(|| 0_u64);
    let mut banner = use_signal(|| None::<(bool, String)>);

    use_effect(move || {
        let Some(owner) = account() else {
            return;
        };
        let gen = load_gen.peek().wrapping_add(1);
        load_gen.set(gen);
        loaded.set(false);
        spawn(async move {
            let res = get_notification_preferences(Some(owner)).await;
            if *load_gen.peek() != gen {
                return;
            }
            match res {
                Ok(p) => {
                    prefs.set(p);
                    loaded.set(true);
                }
                Err(err) => {
                    banner.set(Some((true, friendly_error(&err))));
                    loaded.set(true);
                }
            }
        });
    });

    let mut save = move |next: NotificationPreferences| {
        if saving() {
            return;
        }
        let prev = prefs();
        prefs.set(next.clone());
        saving.set(true);
        banner.set(None);
        let owner = account();
        spawn(async move {
            match update_notification_preferences(owner, next).await {
                Ok(saved) => {
                    prefs.set(saved);
                    banner.set(Some((false, "Notification preferences saved.".into())));
                }
                Err(err) => {
                    prefs.set(prev);
                    banner.set(Some((true, friendly_error(&err))));
                }
            }
            saving.set(false);
        });
    };

    let current = prefs();

    rsx! {
        div { class: "container settings-page notif-settings-page",
            SettingsTabs { active: SettingsTab::Notifications }

            header { class: "notif-settings-head",
                div {
                    h1 { class: "brand-title",
                        crate::components::base::PageIcon { kind: crate::components::base::PageIconKind::Notifications }
                        span { "Notification settings" }
                    }
                    p { class: "notif-page__sub", "Choose which community and product updates appear in your Noms inbox." }
                }
                Link { to: Route::Notifications {}, class: "btn btn-secondary", "Open inbox" }
            }

            if let Some((is_err, msg)) = banner() {
                div {
                    class: if is_err { "notif-banner notif-banner--error" } else { "notif-banner" },
                    role: if is_err { "alert" } else { "status" },
                    span { "{msg}" }
                }
            }

            if !loaded() {
                p { role: "status", class: "notif-status", "Loading preferences…" }
            } else {
                section { class: "neumo-card notif-settings-card", aria_labelledby: "in-app-prefs-heading",
                    h2 { id: "in-app-prefs-heading", "In-app notifications" }
                    p { class: "notif-settings-desc", "Alerts appear in your navbar bell and Notifications inbox." }

                    div { class: "notif-toggle-list",
                        for row in IN_APP_PREF_ROWS {
                            PrefToggleRow {
                                key: "{row.id}",
                                id: row.id,
                                title: row.title,
                                description: row.description,
                                checked: (row.get)(&current),
                                disabled: saving(),
                                on_toggle: move |val| {
                                    let mut next = prefs();
                                    (row.set)(&mut next, val);
                                    save(next);
                                },
                            }
                        }
                    }
                }

                section { class: "neumo-card notif-settings-card", aria_labelledby: "email-prefs-heading",
                    h2 { id: "email-prefs-heading", "Email & newsletter preferences" }
                    p { class: "notif-settings-desc",
                        "Choose which community updates and newsletters are sent to your account email. In-app and email preferences work independently, and every optional email includes a one-click unsubscribe link."
                    }

                    div { class: "notif-toggle-list",
                        for row in EMAIL_PREF_ROWS {
                            PrefToggleRow {
                                key: "{row.id}",
                                id: row.id,
                                title: row.title,
                                description: row.description,
                                checked: (row.get)(&current),
                                disabled: saving(),
                                on_toggle: move |val| {
                                    let mut next = prefs();
                                    (row.set)(&mut next, val);
                                    save(next);
                                },
                            }
                        }
                    }
                }

                section { class: "neumo-card notif-settings-card", aria_labelledby: "security-notices-heading",
                    h2 { id: "security-notices-heading", "Account & security notices (always on)" }
                    p { class: "notif-settings-desc",
                        "To keep your account safe, essential account and security alerts cannot be turned off:"
                    }
                    ul { class: "notif-always-on-list",
                        li { strong { "Welcome notice: " } "Sent in-app and by email once when your Noms account is created." }
                        li { strong { "Unfamiliar sign-in alerts: " } "Alerts in-app and by email when a sign-in comes from an unfamiliar network or device." }
                        li { strong { "Moderation & report updates: " } "Notices in-app and by email about account restrictions or reports you submitted." }
                        li { strong { "Account deletion confirmation: " } "Sent by email when your account is permanently deleted." }
                    }
                }
            }
        }
    }
}

#[component]
fn PrefToggleRow(
    id: &'static str,
    title: &'static str,
    description: &'static str,
    checked: bool,
    disabled: bool,
    on_toggle: EventHandler<bool>,
) -> Element {
    rsx! {
        div { class: "notif-toggle-row",
            div { class: "notif-toggle-text",
                label { r#for: id, class: "notif-toggle-title", "{title}" }
                p { class: "notif-toggle-desc", "{description}" }
            }
            button {
                id,
                r#type: "button",
                role: "switch",
                aria_checked: checked,
                disabled,
                class: if checked {
                    "notif-switch notif-switch--on"
                } else {
                    "notif-switch"
                },
                onclick: move |_| on_toggle.call(!checked),
                span { class: "notif-switch__thumb", aria_hidden: "true" }
            }
        }
    }
}
