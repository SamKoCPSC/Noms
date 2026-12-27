use super::admin::{stamp, AdminShell, CaseStatus, QueueHeading, PREVIEW_SIZE};
use super::admin_users::section_route;
use super::recipe_reports::feedback;
use crate::api::moderation::PAGE_SIZE;
use crate::api::user_reports::{self as api, category_label, Decision, Snapshot, CATEGORIES};
use crate::auth::context::use_auth;
use crate::components::base::{Avatar, AvatarSize};
use crate::Route;
use dioxus::prelude::*;
use uuid::Uuid;

#[component]
pub(super) fn ReportUser(subject: Uuid, observed: Snapshot) -> Element {
    let actor = crate::auth::account_binding::use_form_account();
    let mut open = use_signal(|| false);
    let mut sent = use_signal(|| None::<bool>);
    let mut busy = use_signal(|| false);
    let mut category = use_signal(String::new);
    let mut reason = use_signal(String::new);
    let mut error = use_signal(String::new);
    let username = observed.username.clone();
    rsx! {
        if let Some(created) = sent() {
            p { class: "profile-report-status", role: "status",
                if created {
                    "Report received. A moderator will review it."
                } else {
                    "You already have a report awaiting review for this member."
                }
            }
        } else if open() {
            form {
                class: "profile-report",
                aria_label: "Report user",
                onsubmit: move |event| {
                    event.prevent_default();
                    let observed = observed.clone();
                    async move {
                        if busy() {
                            return;
                        }
                        busy.set(true);
                        error.set(String::new());
                        match api::submit_user_report(
                                actor(),
                                subject,
                                observed,
                                category(),
                                reason(),
                            )
                            .await
                        {
                            Ok(created) => sent.set(Some(created)),
                            Err(err) => error.set(feedback(err)),
                        }
                        busy.set(false);
                    }
                },
                h2 { "Report @{username}" }
                p { "Moderators will see your username, this report and a copy of the public profile." }
                label {
                    "Category"
                    select {
                        required: true,
                        disabled: busy(),
                        onchange: move |e| category.set(e.value()),
                        option {
                            value: "",
                            disabled: true,
                            selected: category.read().is_empty(),
                            "Choose a category"
                        }
                        for &(value, label) in CATEGORIES {
                            option {
                                value,
                                selected: category.read().as_str() == value,
                                "{label}"
                            }
                        }
                    }
                }
                label {
                    "What happened?"
                    textarea {
                        required: true,
                        maxlength: "2000",
                        rows: "4",
                        disabled: busy(),
                        placeholder: "Describe the issue and where you saw it.",
                        value: reason(),
                        oninput: move |e| reason.set(e.value()),
                    }
                }
                if !error().is_empty() {
                    p { role: "alert", "{error}" }
                }
                div { class: "profile-report-actions",
                    button {
                        class: "btn",
                        r#type: "button",
                        disabled: busy(),
                        onclick: move |_| open.set(false),
                        "Cancel"
                    }
                    button {
                        class: "btn btn-primary",
                        r#type: "submit",
                        disabled: busy() || category.read().is_empty() || reason.read().trim().is_empty(),
                        if busy() {
                            "Submitting…"
                        } else {
                            "Submit report"
                        }
                    }
                }
            }
        } else {
            button {
                class: "profile-report-trigger",
                r#type: "button",
                onclick: move |_| open.set(true),
                svg {
                    width: "16",
                    height: "16",
                    view_box: "0 0 24 24",
                    fill: "none",
                    stroke: "currentColor",
                    stroke_width: "2",
                    stroke_linecap: "round",
                    stroke_linejoin: "round",
                    "aria-hidden": "true",
                    path { d: "M5 21V4c5-5 9 5 15 0v11c-6 5-10-5-15 0" }
                }
                "Report user"
            }
        }
    }
}

pub(super) fn queue(resolved: bool, page: u32) -> Route {
    Route::UserReportQueue {
        resolved: resolved.then_some(true),
        page: (page > 0).then_some(page),
    }
}

fn case_route(id: i64, resolved: bool, page: u32) -> Route {
    Route::UserReportCase {
        id,
        // Explicit false distinguishes the pending queue from a direct link.
        resolved: Some(resolved),
        page: (page > 0).then_some(page),
    }
}

fn return_route(origin: Option<bool>, page: u32, resolved: bool) -> Route {
    queue(origin.unwrap_or(resolved), page)
}

#[component]
pub fn UserReportQueue(resolved: Option<bool>, page: Option<u32>) -> Element {
    let auth = use_auth();
    let resolved = resolved.unwrap_or(false);
    let page = page.unwrap_or_default();
    rsx! {
        AdminShell {
            for actor in auth.current_user_id {
                ReportList {
                    key: "{actor}-{resolved}-{page}",
                    actor,
                    resolved,
                    page,
                }
            }
        }
    }
}

#[component]
pub(super) fn ReportList(
    actor: Uuid,
    resolved: bool,
    page: u32,
    #[props(default)] overview: bool,
) -> Element {
    let mut rows = use_resource(move || api::list_user_reports(Some(actor), resolved, page));
    let result = rows.read();
    let limit = if overview { PREVIEW_SIZE } else { PAGE_SIZE };
    rsx! {
        if !overview {
            h1 { class: "brand-title", crate::components::base::PageIcon { kind: crate::components::base::PageIconKind::Moderation, compact: true } span { "User reports" } }
            nav {
                class: "admin-filters admin-tabs",
                aria_label: "User report queues",
                Link {
                    to: queue(false, 0),
                    aria_current: if !resolved { "page" } else { "false" },
                    "Needs review"
                }
                Link {
                    to: queue(true, 0),
                    aria_current: if resolved { "page" } else { "false" },
                    "Resolved"
                }
            }
        }
        section { class: "admin-queue", aria_label: "User reports",
            if overview {
                QueueHeading {
                    title: "User reports",
                    destination: queue(false, 0),
                    count: result.as_ref().and_then(|r| r.as_ref().ok()).map(Vec::len),
                }
            }
            match &*result {
                None => rsx! {
                    p { role: "status", "Loading reports…" }
                },
                Some(Err(_)) => rsx! {
                    p { role: "alert", "Unable to load user reports." }
                    button { class: "btn", onclick: move |_| rows.restart(), "Retry" }
                },
                Some(Ok(items)) => rsx! {
                    if items.is_empty() {
                        p {
                            if resolved || page > 0 {
                                "No reports on this page."
                            } else {
                                "No user reports awaiting review."
                            }
                        }
                    }
                    for item in items.iter().take(limit) {
                        Link {
                            key: "{item.id}",
                            class: "admin-queue-row",
                            to: case_route(item.id, resolved, page),
                            div {
                                strong { "@{item.username} · {category_label(&item.category).unwrap_or(\"Other\")}" }
                                small { "Report #{item.id} · {stamp(item.reported_at)}" }
                            }
                            CaseStatus { status: item.status.clone() }
                        }
                    }
                },
            }
        }
        if !overview {
            nav { class: "admin-filters", aria_label: "Queue pages",
                if page > 0 {
                    Link { to: queue(resolved, page - 1), "Previous" }
                }
                if matches!(&*result, Some(Ok(items)) if items.len() > PAGE_SIZE) {
                    Link { to: queue(resolved, page + 1), "Next" }
                }
            }
        }
    }
}

#[component]
pub fn UserReportCase(id: i64, resolved: Option<bool>, page: Option<u32>) -> Element {
    let auth = use_auth();
    rsx! {
        AdminShell {
            for actor in auth.current_user_id {
                Review { key: "{actor}-{id}", actor, id, origin: resolved, page: page.unwrap_or_default() }
            }
        }
    }
}

#[component]
fn ProfileCard(title: &'static str, profile: Snapshot) -> Element {
    let name = if profile.display_name.trim().is_empty() {
        &profile.username
    } else {
        &profile.display_name
    };
    rsx! {
        article { class: "neumo-card admin-card",
            h2 { "{title}" }
            div { class: "admin-identity",
                Avatar {
                    size: AvatarSize::Large,
                    src: profile.avatar_url.clone(),
                    username: name.clone(),
                }
                div {
                    h3 { "{name}" }
                    small { "@{profile.username}" }
                }
            }
            if let Some(bio) = &profile.bio {
                p { "{bio}" }
            } else {
                small { "No bio" }
            }
            if let Some(url) = &profile.avatar_url {
                details {
                    summary { "Inspect avatar" }
                    img {
                        src: "{url}",
                        alt: "Avatar for @{profile.username}",
                        referrerpolicy: "no-referrer",
                        style: "max-width:100%",
                    }
                }
            }
        }
    }
}

#[component]
fn Review(actor: Uuid, id: i64, origin: Option<bool>, page: u32) -> Element {
    let mut detail = use_resource(move || api::user_report_detail(Some(actor), id));
    let mut reason = use_signal(String::new);
    let mut busy = use_signal(|| false);
    let mut error = use_signal(String::new);
    let mut restrictions = use_signal(|| false);
    let read = detail.read();
    let (report, current) = match &*read {
        None => {
            return rsx! {
                p { role: "status", "Loading report…" }
            }
        }
        Some(Err(_)) => {
            return rsx! {
                Link { to: return_route(origin, page, false), "← User reports" }
                p { role: "alert", "Report unavailable." }
                button { class: "btn", onclick: move |_| detail.restart(), "Retry" }
            }
        }
        Some(Ok(data)) => data,
    };
    let resolved = report.resolved_at.is_some();
    let decide = move |decision| async move {
        if busy() {
            return;
        }
        busy.set(true);
        error.set(String::new());
        match api::decide_user_report(Some(actor), id, decision, reason()).await {
            Ok(()) => reason.set(String::new()),
            Err(err) => error.set(feedback(err)),
        }
        detail.restart();
        busy.set(false);
    };
    let category = category_label(&report.category).unwrap_or("Other");
    let reporter = report.reporter.as_deref().unwrap_or("Former member");
    rsx! {
        Link { to: return_route(origin, page, resolved), "← User reports" }
        h1 { "User report #{id}" }
        article { class: "neumo-card admin-card",
            div { class: "history-caption",
                h2 { "{category}" }
                CaseStatus { status: report.status.clone() }
            }
            small { "Reported by {reporter} · {stamp(report.reported_at)}" }
            p { "{report.reason}" }
        }
        div { class: "admin-report-versions",
            ProfileCard { title: "Reported profile", profile: report.snapshot.clone() }
            if let Some(profile) = current {
                if profile != &report.snapshot {
                    ProfileCard { title: "Current profile", profile: profile.clone() }
                } else {
                    p { "The current profile matches the reported profile." }
                }
            } else {
                p { "This account has been deleted. The reported profile is retained for review." }
            }
        }
        if let (Some(user), Some(profile)) = (report.subject_id, current) {
            nav { class: "admin-filters", aria_label: "Member activity",
                Link { to: super::admin_users::account_route(user), "@{profile.username}" }
                for (tab, label) in [
                    ("recipes", "Recipes"),
                    ("collections", "Collections"),
                    ("comments", "Comments"),
                    ("history", "Moderation history"),
                ]
                {
                    Link { to: section_route(user, tab, 0), "{label}" }
                }
            }
        }
        if !error().is_empty() {
            p { role: "alert", "{error}" }
        }
        if let Some(at) = report.resolved_at {
            article { class: "neumo-card admin-card",
                h2 {
                    if report.status == "upheld" {
                        "Report upheld"
                    } else {
                        "Report dismissed"
                    }
                }
                p { "{report.rationale.as_deref().unwrap_or_default()}" }
                small { "{report.reviewer.as_deref().unwrap_or(\"Former moderator\")} · {stamp(at)}" }
            }
        } else if report.involved {
            p { "Another moderator must review reports involving your account." }
        } else {
            article { class: "neumo-card admin-card",
                h2 { "Review decision" }
                p { "Upholding records a violation. Account restrictions are a separate action." }
                label {
                    "Decision reason"
                    textarea {
                        maxlength: "2000",
                        disabled: busy(),
                        value: reason(),
                        oninput: move |e| reason.set(e.value()),
                    }
                }
                div { class: "admin-filters",
                    button {
                        class: "btn",
                        disabled: busy() || reason.read().trim().is_empty(),
                        onclick: move |_| decide(Decision::Dismiss),
                        "Dismiss report"
                    }
                    button {
                        class: "btn btn-primary",
                        disabled: busy() || reason.read().trim().is_empty(),
                        onclick: move |_| decide(Decision::Uphold),
                        "Uphold report"
                    }
                }
            }
        }
        if !report.involved {
            if let (Some(user), Some(profile)) = (report.subject_id, current) {
                button {
                    class: "btn",
                    aria_expanded: restrictions(),
                    onclick: move |_| restrictions.toggle(),
                    if restrictions() {
                        "Hide restrictions"
                    } else {
                        "Manage restrictions"
                    }
                }
                if restrictions() {
                    super::admin_users::Restrictions {
                        actor,
                        user,
                        username: profile.username.clone(),
                    }
                }
            }
        }
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn user_report_return_keeps_queue_after_decision_and_falls_back_for_direct_links() {
        for (url, destination) in [
            (case_route(3, false, 1).to_string(), queue(false, 1)),
            (case_route(3, false, 0).to_string(), queue(false, 0)),
            (case_route(3, true, 2).to_string(), queue(true, 2)),
            ("/admin/moderation/users/3".to_string(), queue(true, 0)),
        ] {
            let Route::UserReportCase { resolved, page, .. } = url.parse::<Route>().unwrap() else {
                panic!("invalid case link {url}");
            };
            assert_eq!(
                return_route(resolved, page.unwrap_or_default(), true),
                destination
            );
        }
    }
}
