use super::admin_directory::Directory;
use crate::api::moderation::{self, Action, Detail, Queue, PAGE_SIZE};
use crate::auth::context::use_auth;
use crate::Route;
use dioxus::prelude::*;
use uuid::Uuid;

const CSS: Asset = asset!("/assets/admin.css");
const FILTERS: [(&str, &str, Queue); 4] = [
    ("waiting", "Needs review", Queue::Waiting),
    ("mine", "Assigned to me", Queue::Mine),
    ("reviewing", "All in review", Queue::Reviewing),
    ("resolved", "Resolved", Queue::Resolved),
];

fn stamp(time: chrono::DateTime<chrono::Utc>) -> String {
    time.format("%Y-%m-%d %H:%M UTC").to_string()
}

struct AdminSection {
    label: &'static str,
    route: fn() -> Route,
}

const ADMIN_SECTIONS: &[AdminSection] = &[
    AdminSection {
        label: "Users",
        route: || Directory::Users.route("", 0),
    },
    AdminSection {
        label: "Recipes",
        route: || Directory::Recipes.route("", 0),
    },
    AdminSection {
        label: "Comments",
        route: || Directory::Comments.route("", 0),
    },
    AdminSection {
        label: "Comment moderation",
        route: || queue_route(None, 0),
    },
    AdminSection {
        label: "Recipe reports",
        route: || Route::RecipeReportQueue {
            resolved: None,
            page: None,
        },
    },
];

fn queue_route(view: Option<String>, page: u32) -> Route {
    Route::ModerationQueue {
        view,
        page: (page > 0).then_some(page),
    }
}

#[component]
pub(crate) fn AdminMenuLink(menu: bool) -> Element {
    if !use_auth().can_review_comments {
        return rsx! {};
    }
    rsx! { a { href:"/admin", class:if menu {"account-menu-item"} else {"btn btn-secondary"},
    role:if menu {Some("menuitem")} else {None}, tabindex:if menu {Some("-1")} else {None}, "Admin" } }
}

#[component]
pub(super) fn AdminShell(children: Element) -> Element {
    let route = use_route::<Route>();
    if !use_auth().can_review_comments {
        let url = route.to_string();
        let path = url.split('?').next().unwrap_or_default();
        let segments = path
            .trim_matches('/')
            .split('/')
            .map(str::to_owned)
            .collect();
        return rsx! { crate::pages::NotFound { segments } };
    }
    rsx! {
        document::Stylesheet { href:CSS }
        div { class:"container admin-workspace",
            aside { nav { aria_label:"Admin sections",
                h2 { "Admin" }
                for section in ADMIN_SECTIONS { Link { to:(section.route)(), "{section.label}" } }
            } }
            section { class:"admin-content", {children} }
        }
    }
}

#[component]
pub fn AdminHome() -> Element {
    rsx! { ModerationQueue { view: None, page: None } }
}

#[component]
pub fn ModerationQueue(view: Option<String>, page: Option<u32>) -> Element {
    let auth = use_auth();
    let page = page.unwrap_or_default();
    rsx! { AdminShell {
        for actor in auth.current_user_id {
            QueueList { key:"{actor}-{view:?}-{page}",actor,view:view.clone(),page }
        }
    } }
}

#[component]
fn QueueList(actor: Uuid, view: Option<String>, page: u32) -> Element {
    let (slug, _, filter) = FILTERS
        .iter()
        .copied()
        .find(|f| Some(f.0) == view.as_deref())
        .unwrap_or(FILTERS[0]);
    let mut rows = use_resource(move || moderation::list_cases(Some(actor), filter, page));
    rsx! {
        h1 { "Comment moderation" }
        nav { class:"admin-filters", aria_label:"Case queues",
            for (key,label,_) in FILTERS {
                Link { to:queue_route(Some(key.into()),0), aria_current:if key==slug {"page"} else {"false"}, "{label}" }
            }
        }
        match &*rows.read() {
            None => rsx!{p { role:"status", "Loading cases…" }},
            Some(Err(_)) => rsx!{p { role:"alert","Unable to open this queue. Moderator access is required." } button { class:"btn",onclick:move |_| rows.restart(),"Retry" }},
            Some(Ok(cases)) => rsx!{
                if cases.is_empty() { p { if filter==Queue::Waiting {"No comments awaiting review."} else {"No cases on this page."} } }
                for case in cases.iter().take(PAGE_SIZE) {
                    article { key:"{case.id}", class:"neumo-card admin-card",
                        Link { to:Route::ModerationCase { id:case.id, view:view.clone(), page:Some(page) }, "Case #{case.id} · {case.title}" }
                        p { "{case.excerpt}" }
                        small { "{case.status} · Reports: {case.reports} · Queued {stamp(case.queued_at)}" }
                    }
                }
                nav { class:"admin-filters", aria_label:"Queue pages",
                    if page>0 { Link { to:queue_route(view.clone(),page-1),"Previous" } }
                    if cases.len()>PAGE_SIZE { Link { to:queue_route(view.clone(),page+1),"Next" } }
                }
            }
        }
    }
}

#[component]
pub fn ModerationCase(id: i64, view: Option<String>, page: Option<u32>) -> Element {
    let auth = use_auth();
    rsx! { AdminShell {
        Link { to:queue_route(view,page.unwrap_or_default()), "← Back to queue" }
        for actor in auth.current_user_id {
            CasePanel { key:"{actor}-{id}",actor,id }
        }
    } }
}

#[component]
fn CasePanel(actor: Uuid, id: i64) -> Element {
    let mut page = use_signal(|| 0_u32);
    let mut result = use_resource(move || moderation::case_detail(Some(actor), id, page()));
    let mut reason = use_signal(String::new);
    let mut hide = use_signal(|| false);
    let mut busy = use_signal(|| false);
    let mut message = use_signal(String::new);
    let read = result.read();
    let detail = match &*read {
        None => return rsx! {p {role:"status","Loading case…"}},
        Some(Err(_)) => {
            return rsx! {p {role:"alert","Case unavailable or access denied."} button {class:"btn",onclick:move |_|result.restart(),"Retry"}}
        }
        Some(Ok(detail)) => detail,
    };
    let info = &detail.info;
    let available = matches!(
        info.status.as_str(),
        "queued" | "flagged" | "unflagged" | "uncertain"
    );
    let reviewing = info.status == "reviewing";
    let mine = reviewing && info.claimant == Some(actor);
    let can_hide = info.body.is_some() && !info.hidden;
    let revision = info.revision;
    let body = info.body.clone();
    let mut act = move |action| {
        if busy() {
            return;
        }
        busy.set(true);
        message.set(String::new());
        let text = reason();
        let seen = body.clone();
        spawn(async move {
            match moderation::review(Some(actor), id, revision, action, text, seen).await {
                Ok(()) => {
                    reason.set(String::new());
                    hide.set(false);
                    message.set("Case updated.".into());
                }
                Err(error) => message.set(moderation::review_error_message(&error).into()),
            }
            result.restart();
            busy.set(false);
        });
    };
    let mut reverse = act.clone();
    let mut claim = act.clone();
    let mut release = act.clone();
    let mut dismiss = act.clone();
    rsx! {
        h1 {"Case #{id}"}
        h2 {"{info.title}"}
        p { "{info.status}" if let Some(name)=&info.reviewer {" · Assigned to {name}"} }
        if !message().is_empty() {p {role:"status","{message}"}}
        article { class:"neumo-card admin-card",
            if info.parent_id.is_some() { h3 {"Parent comment"} p { {info.parent.as_deref().unwrap_or("Comment deleted")} } }
            h3 {"Current comment"}
            if info.hidden {p {"Hidden from the discussion"}}
            p { {info.body.as_deref().unwrap_or("Comment deleted")} }
        }
        if let Some(opening) = &detail.opening {
            article { class: "neumo-card admin-card",
                h3 { "Evidence at case opening · Recipe version {opening.recipe_version}" }
                if let (Some(author_id), Some(name)) = (opening.author_id, &opening.author) {
                    Link { to: super::admin_users::account_route(author_id), "@{name}" }
                } else { small { "Former member" } }
                blockquote { "{opening.observed_body}" }
            }
        }
        if !detail.evidence.is_empty() { EvidenceList { detail:detail.clone(),page:page() } }
        nav {class:"admin-filters", aria_label:"Report pages",
            if page()>0 { button {class:"btn",onclick:move |_|page-=1,"Previous reports"} }
            if detail.evidence.len()>PAGE_SIZE { button {class:"btn",onclick:move |_|page+=1,"More reports"} }
        }
        if available {
            button {class:"btn btn-primary",disabled:busy(),onclick:move |_|claim(Action::Claim),"Claim case"}
        }
        if reviewing {
            div {class:"neumo-card admin-card",
                label { "Reason for action" textarea { maxlength:"2000",value:reason(),oninput:move |e|reason.set(e.value()) } }
                if mine && can_hide {label { input {r#type:"checkbox",checked:hide(),onchange:move |e| hide.set(e.checked())} " Hide this comment from the discussion if upheld" }}
                div {class:"admin-filters",
                    if mine {
                        button {class:"btn btn-primary",disabled:busy()||reason.read().trim().is_empty(),
                            onclick:move |_|act(if hide() && can_hide {Action::UpholdAndHide} else {Action::Uphold}),
                            if hide() && can_hide {"Uphold and hide comment"} else if detail.opening.is_some() {"Uphold case"} else {"Uphold report"}
                        }
                        button {class:"btn",disabled:busy()||reason.read().trim().is_empty(),onclick:move |_|dismiss(Action::Dismiss),
                            if detail.opening.is_some() {"Dismiss case"} else {"Dismiss report"}}
                    }
                    button {class:"btn",disabled:busy()||reason.read().trim().is_empty(),onclick:move |_|release(Action::Release),"Release claim"}
                }
            }
        }
        if detail.info.status == "upheld" {
            div { class:"neumo-card admin-card",
                h3 {"Reverse decision"}
                p {"Dismiss this case. If this decision hid the comment, reversing it also restores visibility unless the comment was deleted or hidden by a later decision."}
                label { "Reason for reversal" textarea { maxlength:"2000",value:reason(),oninput:move |e|reason.set(e.value()) } }
                button { class:"btn btn-primary", disabled:busy() || reason.read().trim().is_empty(),
                    onclick:move |_|reverse(Action::Reverse), "Reverse decision" }
            }
        }
        h2 {"Case history"}
        if detail.history.is_empty() && detail.opening.is_none() {p {"No review actions yet."}}
        for entry in &detail.history {
            article { class:"admin-history",strong {"{entry.actor} · {entry.action}"} small {"{stamp(entry.created_at)}"} p {"{entry.rationale}"} }
        }
        if let Some(opening) = &detail.opening {
            article { class: "admin-history",
                strong { "{opening.moderator} · Opened case" }
                small { "{stamp(opening.opened_at)}" }
                p { "{opening.reason}" }
            }
        }
    }
}

#[component]
fn EvidenceList(detail: Detail, page: u32) -> Element {
    let evidence = &detail.evidence;
    rsx! {
        h2 {"Reported evidence"}
        for (i,report) in evidence.iter().take(PAGE_SIZE).enumerate() {
            if i==0 || (report.reported_body.as_str(),report.recipe_version)!=(evidence[i-1].reported_body.as_str(),evidence[i-1].recipe_version) {
                h3 {"Reported text · Recipe version {report.recipe_version}"}
                small {
                    if let (Some(id),Some(name))=(report.author_id,&report.author) {
                        Link {to:super::admin_users::account_route(id),"@{name}"}
                    } else {"Former member"}
                }
                blockquote { "{report.reported_body}" }
            }
            p { strong {"Report {page as usize * PAGE_SIZE+i+1} · "} "{report.reason}" }
            small {"{stamp(report.reported_at)}"}
        }
    }
}
