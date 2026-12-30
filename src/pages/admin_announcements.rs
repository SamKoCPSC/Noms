//! Moderator-only `/admin/announcements` page for publishing in-app app updates (NOMS-032).
use super::admin::{stamp, AdminShell};
use crate::api::notifications::{list_app_announcements, publish_app_announcement};
use crate::auth::account_binding::account_error_feedback;
use crate::auth::context::use_auth;
use crate::components::base::{PageIcon, PageIconKind};
use crate::components::bump_notification_refresh;
use crate::notifications::{
    validate_announcement_input, AppAnnouncement, MAX_ANNOUNCEMENT_BODY_CHARS,
    MAX_ANNOUNCEMENT_TITLE_CHARS,
};
use dioxus::prelude::*;
use uuid::Uuid;

fn friendly_error(err: &ServerFnError) -> String {
    if let Some(msg) = account_error_feedback(err) {
        return msg.into();
    }
    match err {
        ServerFnError::ServerError { message, .. } if !message.trim().is_empty() => message.clone(),
        _ => "Something went wrong. Please retry.".into(),
    }
}

#[component]
pub fn AdminAnnouncements() -> Element {
    let auth = use_auth();
    rsx! {
        AdminShell {
            h1 { class: "brand-title",
                PageIcon { kind: PageIconKind::Notifications, compact: true }
                span { "Announcements" }
            }
            p { class: "history-intro",
                "Publish an in-app app update for everyone who has App updates enabled in notification settings."
            }
            for actor in auth.current_user_id {
                AnnouncementsPanel { key: "{actor}", actor }
            }
        }
    }
}

#[component]
fn AnnouncementsPanel(actor: Uuid) -> Element {
    let mut title = use_signal(String::new);
    let mut body = use_signal(String::new);
    let mut target_url = use_signal(String::new);
    let mut submitting = use_signal(|| false);
    let mut feedback = use_signal(|| None::<Result<String, String>>);
    let mut history = use_resource(move || list_app_announcements(Some(actor)));

    let on_submit = move |ev: FormEvent| {
        ev.prevent_default();
        if submitting() {
            return;
        }
        let validated = match validate_announcement_input(
            &title.read(),
            &body.read(),
            Some(target_url.read().as_str()),
        ) {
            Ok(v) => v,
            Err(msg) => {
                feedback.set(Some(Err(msg)));
                return;
            }
        };

        submitting.set(true);
        feedback.set(None);

        spawn(async move {
            match publish_app_announcement(
                Some(actor),
                validated.title,
                validated.body,
                validated.target_url,
            )
            .await
            {
                Ok(created) => {
                    title.set(String::new());
                    body.set(String::new());
                    target_url.set(String::new());
                    let recipients = created.recipient_count;
                    let noun = if recipients == 1 { "person" } else { "people" };
                    feedback.set(Some(Ok(format!(
                        "Announcement published to {recipients} {noun}."
                    ))));
                    history.restart();
                    bump_notification_refresh();
                }
                Err(err) => {
                    feedback.set(Some(Err(friendly_error(&err))));
                }
            }
            submitting.set(false);
        });
    };

    rsx! {
        form { class: "admin-card", onsubmit: on_submit,
            h2 { "New announcement" }

            label { r#for: "announcement-title", "Title" }
            input {
                id: "announcement-title",
                r#type: "text",
                required: true,
                maxlength: "{MAX_ANNOUNCEMENT_TITLE_CHARS}",
                placeholder: "New in Noms: monthly meal planning",
                value: "{title}",
                disabled: submitting(),
                oninput: move |ev| title.set(ev.value()),
                style: "display: block; width: 100%;",
            }
            small { "{title.read().chars().count()} / {MAX_ANNOUNCEMENT_TITLE_CHARS} characters" }

            label { r#for: "announcement-body", "Message" }
            textarea {
                id: "announcement-body",
                required: true,
                maxlength: "{MAX_ANNOUNCEMENT_BODY_CHARS}",
                placeholder: "You can now switch between week, month, quarter, and year views in your meal planner.",
                value: "{body}",
                disabled: submitting(),
                oninput: move |ev| body.set(ev.value()),
            }
            small { "{body.read().chars().count()} / {MAX_ANNOUNCEMENT_BODY_CHARS} characters" }

            label { r#for: "announcement-url", "Optional destination link" }
            input {
                id: "announcement-url",
                r#type: "text",
                placeholder: "/kitchen/meal-plan",
                value: "{target_url}",
                disabled: submitting(),
                oninput: move |ev| target_url.set(ev.value()),
                style: "display: block; width: 100%;",
            }
            small { "Optional internal path starting with '/'. Leave blank for a notice without a link." }

            if let Some(msg) = feedback() {
                match msg {
                    Ok(ok_msg) => rsx! { p { role: "status", style: "color: var(--success-ink);", "{ok_msg}" } },
                    Err(err_msg) => rsx! { p { role: "alert", style: "color: var(--error-ink);", "{err_msg}" } },
                }
            }

            div { class: "admin-filters",
                button {
                    r#type: "submit",
                    class: "btn btn-primary",
                    disabled: submitting(),
                    if submitting() { "Publishing..." } else { "Publish announcement" }
                }
            }
        }

        section { class: "admin-queue", aria_label: "Past announcements",
            div { class: "admin-queue-heading",
                h2 { "Past announcements" }
            }
            match &*history.read() {
                None => rsx! { p { "Loading announcements…" } },
                Some(Err(err)) => rsx! {
                    p { role: "alert", "{friendly_error(err)}" }
                    button { class: "btn", onclick: move |_| history.restart(), "Try again" }
                },
                Some(Ok(items)) if items.is_empty() => rsx! {
                    p { "No announcements have been published yet." }
                },
                Some(Ok(items)) => rsx! {
                    for item in items.iter() {
                        AnnouncementRow { key: "{item.id}", item: item.clone() }
                    }
                },
            }
        }
    }
}

#[component]
fn AnnouncementRow(item: AppAnnouncement) -> Element {
    let recipients = item.recipient_count;
    let noun = if recipients == 1 {
        "recipient"
    } else {
        "recipients"
    };
    rsx! {
        article { class: "admin-queue-row",
            div {
                strong { "{item.title}" }
                p { "{item.body}" }
                small {
                    "{stamp(item.created_at)} · {recipients} {noun}"
                    if let Some(ref url) = item.target_url {
                        " · Links to "
                        a { href: "{url}", "{url}" }
                    }
                }
            }
        }
    }
}
