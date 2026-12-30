//! Moderator-only `/admin/newsletters` page for composing, previewing, test-sending,
//! and broadcasting opt-in Noms newsletters (NOMS-032).
use super::admin::{stamp, AdminShell};
use crate::api::notifications::{
    get_newsletter_dashboard, publish_newsletter, send_test_newsletter,
};
use crate::auth::account_binding::account_error_feedback;
use crate::auth::context::use_auth;
use crate::components::base::{PageIcon, PageIconKind};
use crate::notifications::{
    sanitize_target_url, validate_newsletter_input, NewsletterSummary,
    MAX_NEWSLETTER_ACTION_LABEL_CHARS, MAX_NEWSLETTER_BODY_CHARS, MAX_NEWSLETTER_HEADING_CHARS,
    MAX_NEWSLETTER_SUBJECT_CHARS,
};
use dioxus::prelude::*;
use uuid::Uuid;

fn friendly_error(err: &ServerFnError) -> String {
    if let Some(msg) = account_error_feedback(err) {
        return msg.into();
    }
    match err {
        ServerFnError::ServerError { message, .. } if !message.trim().is_empty() => message.clone(),
        _ => "Unable to complete the newsletter request. Please retry.".into(),
    }
}

#[component]
pub fn AdminNewsletters() -> Element {
    let auth = use_auth();
    rsx! {
        AdminShell {
            h1 { class: "brand-title",
                PageIcon { kind: PageIconKind::Notifications, compact: true }
                span { "Newsletters" }
            }
            p { class: "history-intro",
                "Compose and send opt-in email newsletters to members who enabled Noms newsletter in notification settings. Every broadcast includes a one-click unsubscribe link."
            }
            for actor in auth.current_user_id {
                NewslettersPanel { key: "{actor}", actor }
            }
        }
    }
}

#[derive(Clone, Copy, Debug, PartialEq, Eq)]
enum BusyAction {
    SendingTest,
    Publishing,
}

#[component]
fn NewslettersPanel(actor: Uuid) -> Element {
    let mut subject = use_signal(String::new);
    let mut heading = use_signal(String::new);
    let mut body = use_signal(String::new);
    let mut action_label = use_signal(String::new);
    let mut target_url = use_signal(String::new);
    let mut confirming_send = use_signal(|| false);
    let mut busy = use_signal(|| None::<BusyAction>);
    let mut feedback = use_signal(|| None::<Result<String, String>>);
    let mut dashboard = use_resource(move || get_newsletter_dashboard(Some(actor)));

    let is_busy = busy().is_some();

    let subscriber_count = dashboard
        .read()
        .as_ref()
        .and_then(|res| res.as_ref().ok())
        .map(|d| d.subscriber_count);

    let validate_current = move || {
        validate_newsletter_input(
            &subject.read(),
            Some(heading.read().as_str()),
            &body.read(),
            Some(action_label.read().as_str()),
            Some(target_url.read().as_str()),
        )
    };

    let on_send_test = move |_| {
        if busy().is_some() {
            return;
        }
        let validated = match validate_current() {
            Ok(v) => v,
            Err(msg) => {
                feedback.set(Some(Err(msg)));
                return;
            }
        };
        busy.set(Some(BusyAction::SendingTest));
        confirming_send.set(false);
        feedback.set(None);
        spawn(async move {
            match send_test_newsletter(
                Some(actor),
                validated.subject,
                Some(validated.heading),
                validated.body,
                validated.action_label,
                validated.target_url,
            )
            .await
            {
                Ok(()) => {
                    feedback.set(Some(Ok(
                        "Test email queued for your account email address.".into(),
                    )));
                }
                Err(err) => feedback.set(Some(Err(friendly_error(&err)))),
            }
            busy.set(None);
        });
    };

    let on_request_publish = move |ev: FormEvent| {
        ev.prevent_default();
        if busy().is_some() {
            return;
        }
        if let Err(msg) = validate_current() {
            feedback.set(Some(Err(msg)));
            confirming_send.set(false);
            return;
        }
        feedback.set(None);
        confirming_send.set(true);
    };

    let on_confirm_publish = move |_| {
        if busy().is_some() {
            return;
        }
        let validated = match validate_current() {
            Ok(v) => v,
            Err(msg) => {
                feedback.set(Some(Err(msg)));
                confirming_send.set(false);
                return;
            }
        };
        busy.set(Some(BusyAction::Publishing));
        confirming_send.set(false);
        feedback.set(None);
        spawn(async move {
            match publish_newsletter(
                Some(actor),
                validated.subject,
                Some(validated.heading),
                validated.body,
                validated.action_label,
                validated.target_url,
            )
            .await
            {
                Ok(created) => {
                    subject.set(String::new());
                    heading.set(String::new());
                    body.set(String::new());
                    action_label.set(String::new());
                    target_url.set(String::new());
                    let count = created.recipient_count;
                    let noun = if count == 1 {
                        "subscriber"
                    } else {
                        "subscribers"
                    };
                    feedback.set(Some(Ok(format!(
                        "Newsletter queued for {count} opted-in {noun}."
                    ))));
                    dashboard.restart();
                }
                Err(err) => feedback.set(Some(Err(friendly_error(&err)))),
            }
            busy.set(None);
        });
    };

    let preview_heading = {
        let h = heading.read();
        let s = subject.read();
        match (h.trim(), s.trim()) {
            (h, _) if !h.is_empty() => h.to_string(),
            (_, s) if !s.is_empty() => s.to_string(),
            _ => "Seasonal picks from the Noms kitchen".to_string(),
        }
    };
    let preview_body_normalized = body.read().replace("\r\n", "\n").replace('\r', "\n");
    let preview_body = preview_body_normalized.trim();
    let preview_paragraphs: Vec<String> = if preview_body.is_empty() {
        vec!["Your newsletter message paragraphs will appear here as you type.".into()]
    } else {
        preview_body
            .split("\n\n")
            .map(str::trim)
            .filter(|p| !p.is_empty())
            .map(str::to_string)
            .collect()
    };
    let preview_url = sanitize_target_url(Some(target_url.read().as_str()));
    let preview_cta = {
        let label = action_label.read().trim().to_string();
        if label.is_empty() {
            "Open in Noms".to_string()
        } else {
            label
        }
    };

    rsx! {
        if let Some(count) = subscriber_count {
            p { class: "admin-card", style: "display: flex; align-items: center; justify-content: space-between; gap: 1rem;",
                span { strong { "Opted-in subscribers" } " — accounts with Noms newsletter enabled and a deliverable email address." }
                span { class: "admin-count", "{count}" }
            }
        }

        form { class: "admin-card", onsubmit: on_request_publish,
            h2 { "Compose newsletter" }

            label { r#for: "newsletter-subject", "Email subject" }
            input {
                id: "newsletter-subject",
                r#type: "text",
                required: true,
                maxlength: "{MAX_NEWSLETTER_SUBJECT_CHARS}",
                placeholder: "Winter comfort recipes & new meal planner views",
                value: "{subject}",
                disabled: is_busy,
                oninput: move |ev| {
                    subject.set(ev.value());
                    confirming_send.set(false);
                },
                style: "display: block; width: 100%;",
            }
            small { "{subject.read().chars().count()} / {MAX_NEWSLETTER_SUBJECT_CHARS} characters" }

            label { r#for: "newsletter-heading", "Optional email heading" }
            input {
                id: "newsletter-heading",
                r#type: "text",
                maxlength: "{MAX_NEWSLETTER_HEADING_CHARS}",
                placeholder: "Defaults to the email subject if left blank",
                value: "{heading}",
                disabled: is_busy,
                oninput: move |ev| {
                    heading.set(ev.value());
                    confirming_send.set(false);
                },
                style: "display: block; width: 100%;",
            }
            small { "{heading.read().chars().count()} / {MAX_NEWSLETTER_HEADING_CHARS} characters" }

            label { r#for: "newsletter-body", "Message" }
            textarea {
                id: "newsletter-body",
                required: true,
                maxlength: "{MAX_NEWSLETTER_BODY_CHARS}",
                placeholder: "Write your newsletter here. Leave a blank line between paragraphs.",
                value: "{body}",
                disabled: is_busy,
                oninput: move |ev| {
                    body.set(ev.value());
                    confirming_send.set(false);
                },
                style: "min-height: 10rem;",
            }
            small { "{body.read().chars().count()} / {MAX_NEWSLETTER_BODY_CHARS} characters · Blank lines start a new paragraph." }

            label { r#for: "newsletter-url", "Optional destination link" }
            input {
                id: "newsletter-url",
                r#type: "text",
                placeholder: "/explore",
                value: "{target_url}",
                disabled: is_busy,
                oninput: move |ev| {
                    target_url.set(ev.value());
                    confirming_send.set(false);
                },
                style: "display: block; width: 100%;",
            }
            small { "Optional internal path starting with '/'. Leave blank for a newsletter without a button." }

            label { r#for: "newsletter-cta", "Optional button label" }
            input {
                id: "newsletter-cta",
                r#type: "text",
                maxlength: "{MAX_NEWSLETTER_ACTION_LABEL_CHARS}",
                placeholder: "Explore seasonal recipes",
                value: "{action_label}",
                disabled: is_busy,
                oninput: move |ev| {
                    action_label.set(ev.value());
                    confirming_send.set(false);
                },
                style: "display: block; width: 100%;",
            }
            small { "{action_label.read().chars().count()} / {MAX_NEWSLETTER_ACTION_LABEL_CHARS} characters · Requires a destination link above." }

            if let Some(msg) = feedback() {
                match msg {
                    Ok(ok_msg) => rsx! { p { role: "status", style: "color: var(--success-ink);", "{ok_msg}" } },
                    Err(err_msg) => rsx! { p { role: "alert", style: "color: var(--error-ink);", "{err_msg}" } },
                }
            }

            if confirming_send() {
                div { class: "admin-account-confirmation",
                    p {
                        strong { "Ready to queue this newsletter?" }
                        if let Some(count) = subscriber_count {
                            {
                                let noun = if count == 1 { "opted-in subscriber" } else { "opted-in subscribers" };
                                format!(" This will email {count} {noun} with a one-click unsubscribe link.")
                            }
                        } else {
                            " This will email all opted-in newsletter subscribers with a one-click unsubscribe link."
                        }
                    }
                    div { class: "admin-filters",
                        button {
                            r#type: "button",
                            class: "btn btn-primary",
                            onclick: on_confirm_publish,
                            "Confirm & send newsletter"
                        }
                        button {
                            r#type: "button",
                            class: "btn",
                            onclick: move |_| confirming_send.set(false),
                            "Cancel"
                        }
                    }
                }
            } else {
                div { class: "admin-filters",
                    button {
                        r#type: "button",
                        class: "btn",
                        disabled: is_busy,
                        onclick: on_send_test,
                        if busy() == Some(BusyAction::SendingTest) { "Sending test…" } else { "Send test to me" }
                    }
                    button {
                        r#type: "submit",
                        class: "btn btn-primary",
                        disabled: is_busy,
                        if busy() == Some(BusyAction::Publishing) { "Queueing…" } else { "Send newsletter" }
                    }
                }
            }
        }

        section { class: "admin-card", aria_label: "Email preview",
            h2 { "Live email preview" }
            div {
                style: "margin-top: 0.75rem; background: #FAF6F0; padding: 1.25rem; border-radius: 1rem; border: 1px solid #EAE0D2;",
                div {
                    style: "max-width: 35rem; margin: 0 auto; background: #FFFDF9; border: 1px solid #EAE0D2; border-radius: 1rem; overflow: hidden; color: #2D241E;",
                    div {
                        style: "padding: 1rem 1.4rem; border-bottom: 1px solid #F0E7DB; font-weight: 800; color: #9E4225; font-size: 1.15rem;",
                        "Noms"
                    }
                    div {
                        style: "padding: 1.35rem 1.4rem;",
                        h3 {
                            style: "margin: 0 0 0.75rem 0; font-size: 1.2rem; color: #2D241E;",
                            "{preview_heading}"
                        }
                        for (idx, para) in preview_paragraphs.iter().enumerate() {
                            p {
                                key: "{idx}",
                                style: "margin: 0 0 0.8rem 0; font-size: 0.95rem; line-height: 1.6; color: #3B3028;",
                                "{para}"
                            }
                        }
                        if preview_url.is_some() {
                            div { style: "margin-top: 1.1rem;",
                                span {
                                    style: "display: inline-block; background: #C85A38; color: #FFFFFF; font-weight: 700; font-size: 0.88rem; padding: 0.6rem 1.15rem; border-radius: 999px;",
                                    "{preview_cta}"
                                }
                            }
                        }
                    }
                    div {
                        style: "padding: 0.9rem 1.4rem; background: #F7F1E8; border-top: 1px solid #EFE5D8; font-size: 0.78rem; color: #7A6A5E;",
                        "You received this email because Noms newsletter emails are turned on for your Noms account. Unsubscribe from these emails · Notification settings"
                    }
                }
            }
        }

        section { class: "admin-queue", aria_label: "Past newsletters",
            div { class: "admin-queue-heading",
                h2 { "Past newsletters" }
                button {
                    r#type: "button",
                    class: "btn",
                    onclick: move |_| dashboard.restart(),
                    "Refresh status"
                }
            }
            match &*dashboard.read() {
                None => rsx! { p { "Loading newsletters…" } },
                Some(Err(err)) => rsx! {
                    p { role: "alert", "{friendly_error(err)}" }
                    button { class: "btn", onclick: move |_| dashboard.restart(), "Try again" }
                },
                Some(Ok(data)) if data.newsletters.is_empty() => rsx! {
                    p { "No newsletters have been sent yet." }
                },
                Some(Ok(data)) => rsx! {
                    for item in data.newsletters.iter() {
                        NewsletterRow { key: "{item.id}", item: item.clone() }
                    }
                },
            }
        }
    }
}

#[component]
fn NewsletterRow(item: NewsletterSummary) -> Element {
    let recipients = item.recipient_count;
    let noun = if recipients == 1 {
        "recipient"
    } else {
        "recipients"
    };
    let preview = item.body.split_whitespace().collect::<Vec<_>>().join(" ");
    let snippet = match preview.char_indices().nth(220) {
        Some((end, _)) => format!("{}…", &preview[..end]),
        None => preview,
    };
    rsx! {
        article { class: "admin-queue-row",
            div {
                strong { "{item.subject}" }
                p { "{snippet}" }
                small {
                    "{stamp(item.created_at)} · {recipients} {noun} ({item.sent_count} sent · {item.pending_count} queued · {item.failed_count} failed"
                    if item.skipped_count > 0 {
                        " · {item.skipped_count} skipped"
                    }
                    ")"
                    if let Some(ref url) = item.target_url {
                        " · Links to "
                        a { href: "{url}", "{url}" }
                    }
                }
            }
        }
    }
}
