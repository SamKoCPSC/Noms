//! Signed one-click email unsubscribe confirmation page (`/unsubscribe?token=...`, NOMS-032).
//!
//! Deliberately does NOT mutate preferences on GET so email link prefetchers and
//! security scanners cannot accidentally unsubscribe users.
use crate::api::notifications::{confirm_email_unsubscribe, preview_email_unsubscribe};
use crate::components::base::{PageIcon, PageIconKind};
use crate::notifications::EmailUnsubscribeCategory;
use crate::Route;
use dioxus::prelude::*;

fn friendly_error(err: &ServerFnError) -> String {
    match err {
        ServerFnError::ServerError { message, .. } if !message.trim().is_empty() => message.clone(),
        _ => "We couldn't verify this unsubscribe link. You can manage email preferences in Settings.".into(),
    }
}

#[component]
pub fn Unsubscribe(token: Option<String>) -> Element {
    let raw_token = token.unwrap_or_default();
    let mut submitting = use_signal(|| false);
    let mut confirmed = use_signal(|| None::<EmailUnsubscribeCategory>);
    let mut action_error = use_signal(|| None::<String>);

    let preview = use_resource(use_reactive!(|raw_token| {
        let tok = raw_token.clone();
        confirmed.set(None);
        action_error.set(None);
        async move {
            if tok.trim().is_empty() {
                return Err(ServerFnError::new(
                    "This unsubscribe link is missing a token. Open Notification settings to update your email preferences.",
                ));
            }
            preview_email_unsubscribe(tok).await
        }
    }));

    let on_confirm = move |_| {
        if submitting() {
            return;
        }
        let tok = raw_token.clone();
        submitting.set(true);
        action_error.set(None);
        spawn(async move {
            match confirm_email_unsubscribe(tok).await {
                Ok(cat) => confirmed.set(Some(cat)),
                Err(err) => action_error.set(Some(friendly_error(&err))),
            }
            submitting.set(false);
        });
    };

    rsx! {
        div { class: "container settings-page notif-settings-page",
            header { class: "notif-settings-head",
                div {
                    h1 { class: "brand-title",
                        PageIcon { kind: PageIconKind::Notifications }
                        span { "Email preferences" }
                    }
                    p { class: "notif-page__sub", "Manage email notifications for your Noms account." }
                }
            }

            section { class: "neumo-card notif-settings-card",
                if let Some(cat) = confirmed() {
                    h2 { "You're unsubscribed" }
                    p { class: "notif-settings-desc",
                        "We turned off " strong { "{cat.label()}" } " for your account."
                    }
                    p { class: "notif-settings-desc", "{cat.description()}" }
                    div { class: "notif-page__actions",
                        Link { to: Route::SettingsNotifications {}, class: "btn btn-primary", "Open notification settings" }
                        Link { to: Route::Home {}, class: "btn btn-secondary", "Back to Noms" }
                    }
                } else {
                    match &*preview.read() {
                        None => rsx! {
                            p { role: "status", class: "notif-status", "Checking your unsubscribe link…" }
                        },
                        Some(Err(err)) => rsx! {
                            h2 { "Link unavailable" }
                            p { role: "alert", class: "notif-settings-desc", "{friendly_error(err)}" }
                            div { class: "notif-page__actions",
                                Link { to: Route::SettingsNotifications {}, class: "btn btn-primary", "Open notification settings" }
                            }
                        },
                        Some(Ok(info)) if info.already_unsubscribed => rsx! {
                            h2 { "Already unsubscribed" }
                            p { class: "notif-settings-desc",
                                strong { "{info.category.label()}" }
                                " are already turned off for your account."
                            }
                            div { class: "notif-page__actions",
                                Link { to: Route::SettingsNotifications {}, class: "btn btn-primary", "Open notification settings" }
                                Link { to: Route::Home {}, class: "btn btn-secondary", "Back to Noms" }
                            }
                        },
                        Some(Ok(info)) => rsx! {
                            h2 { "Unsubscribe from {info.category.label()}?" }
                            p { class: "notif-settings-desc", "{info.category.description()}" }
                            if let Some(msg) = action_error() {
                                div { class: "notif-banner notif-banner--error", role: "alert",
                                    span { "{msg}" }
                                }
                            }
                            div { class: "notif-page__actions",
                                button {
                                    r#type: "button",
                                    class: "btn btn-primary",
                                    disabled: submitting(),
                                    onclick: on_confirm,
                                    if submitting() { "Updating…" } else { "Unsubscribe" }
                                }
                                Link { to: Route::SettingsNotifications {}, class: "btn btn-secondary", "Manage all settings" }
                            }
                        },
                    }
                }
            }
        }
    }
}
