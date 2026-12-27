use super::admin::{stamp, AdminShell, CaseStatus, QueueHeading, PREVIEW_SIZE};
use crate::api::moderation::PAGE_SIZE;
use crate::api::recipe_reports::{self as api, Decision};
use crate::auth::context::use_auth;
use crate::Route;
use chrono::{DateTime, Utc};
use dioxus::prelude::*;
use uuid::Uuid;

pub(super) fn feedback(err: ServerFnError) -> String {
    if let ServerFnError::ServerError { message, .. } = err {
        return message;
    }
    "Unable to reach the service. Please try again.".into()
}

#[component]
pub(super) fn ReportForm(
    recipe: Uuid,
    version: Option<i32>,
    observed_update: DateTime<Utc>,
) -> Element {
    let actor = crate::auth::account_binding::use_form_account();
    let mut open = use_signal(|| false);
    let mut sent = use_signal(|| None::<i32>);
    let mut busy = use_signal(|| false);
    let mut reason = use_signal(String::new);
    let mut error = use_signal(String::new);
    rsx! {
        if let Some(version) = sent() { p { role:"status", "Your report for version {version} is on file." } }
        else if open() {
            section { class:"neumo-card recipe-discussion",
                h2 { "Report recipe" }
                form { onsubmit: move |event| async move {
                    event.prevent_default();
                    if busy() { return; }
                    busy.set(true);
                    error.set(String::new());
                    match api::submit_recipe_report(actor(),recipe,version,observed_update,reason()).await {
                        Ok(filed_version) => sent.set(Some(filed_version)), Err(err) => error.set(feedback(err))
                    }
                    busy.set(false);
                },
                    label { "Why are you reporting this recipe?"
                        textarea { maxlength:"2000", required:true, disabled:busy(), value:reason(), oninput:move |e| reason.set(e.value()) }
                    }
                    div { class:"discussion-actions",
                        button { class:"btn", r#type:"button", disabled:busy(), onclick:move |_| open.set(false), "Cancel" }
                        button { class:"btn btn-primary", r#type:"submit", disabled:busy() || reason.read().trim().is_empty(), "Submit report" }
                    }
                    if !error().is_empty() { p {role:"alert","{error}"} }
                }
            }
        } else {
            button { class:"discussion-action", onclick:move |_|open.set(true),"Report recipe" }
        }
    }
}

pub(super) fn queue(resolved: bool, page: u32) -> Route {
    Route::RecipeReportQueue {
        resolved: resolved.then_some(true),
        page: (page > 0).then_some(page),
    }
}

#[component]
pub fn RecipeReportQueue(resolved: Option<bool>, page: Option<u32>) -> Element {
    let auth = use_auth();
    let resolved = resolved.unwrap_or(false);
    let page = page.unwrap_or_default();
    rsx! { AdminShell {
        for actor in auth.current_user_id {
            ReportList { key:"{actor}-{resolved}-{page}",actor,resolved,page }
        }
    } }
}

#[component]
pub(super) fn ReportList(
    actor: Uuid,
    resolved: bool,
    page: u32,
    #[props(default)] overview: bool,
) -> Element {
    let mut rows = use_resource(move || api::list_recipe_reports(Some(actor), resolved, page));
    let result = rows.read();
    let limit = if overview { PREVIEW_SIZE } else { PAGE_SIZE };
    rsx! {
        if !overview {
            h1 { class: "brand-title", crate::components::base::PageIcon { kind: crate::components::base::PageIconKind::Moderation, compact: true } span { "Recipe reports" } }
            nav { class: "admin-filters admin-tabs", aria_label: "Recipe report queues",
                Link { to: queue(false, 0), aria_current: if !resolved { "page" } else { "false" }, "Needs review" }
                Link { to: queue(true, 0), aria_current: if resolved { "page" } else { "false" }, "Resolved" }
            }
        }
        section { class: "admin-queue", aria_label: "Recipe reports",
            if overview {
                QueueHeading { title: "Recipe reports", destination: queue(false, 0),
                    count: result.as_ref().and_then(|r| r.as_ref().ok()).map(Vec::len) }
            }
            match &*result {
                None => rsx! { p { role: "status", "Loading reports…" } },
                Some(Err(_)) => rsx! {
                    p { role: "alert", "Unable to load recipe reports." }
                    button { class: "btn", onclick: move |_| rows.restart(), "Retry" }
                },
                Some(Ok(items)) => rsx! {
                    if items.is_empty() {
                        p { if resolved || page > 0 { "No reports on this page." } else { "No recipes awaiting review." } }
                    }
                    for item in items.iter().take(limit) {
                        Link { key: "{item.id}", class: "admin-queue-row", to: Route::RecipeReportCase { id: item.id },
                            div {
                                strong { "{item.title} · v{item.version_number}" }
                                small {
                                    if item.moderator_opened { "Moderator case" } else { "Report" }
                                    " #{item.id} · {stamp(item.reported_at)}"
                                    if item.restored { " · Recipe restored" } else if item.hid_recipe { " · Recipe hidden by this decision" }
                                }
                            }
                            CaseStatus { status: item.status.clone() }
                        }
                    }
                }
            }
        }
        if !overview {
            if let Some(Ok(items)) = &*result {
                nav { class: "admin-filters", aria_label: "Queue pages",
                    if page > 0 { Link { to: queue(resolved, page - 1), "Previous" } }
                    if items.len() > PAGE_SIZE { Link { to: queue(resolved, page + 1), "Next" } }
                }
            }
        }
    }
}

#[component]
pub fn RecipeReportCase(id: i64) -> Element {
    let auth = use_auth();
    rsx! { AdminShell {
        for actor in auth.current_user_id { ReportReview { key:"{id}-{actor}",actor,id } }
    } }
}

#[component]
fn Snapshot(label: String, data: serde_json::Value) -> Element {
    let title = data["title"].as_str().unwrap_or("Untitled recipe");
    let description = data["description"].as_str();
    rsx! { article {class:"neumo-card admin-card",
        h2 {"{label}"} h3 {"{title}"}
        if let Some(text)=description { p {"{text}"} }
        details { summary {"Inspect all recipe fields"} pre {class:"admin-snapshot",{serde_json::to_string_pretty(&data).unwrap_or_default()}} }
    } }
}

#[component]
fn ReportReview(actor: Uuid, id: i64) -> Element {
    let mut detail = use_resource(move || api::recipe_report_detail(Some(actor), id));
    let mut reason = use_signal(String::new);
    let mut error = use_signal(String::new);
    let mut busy = use_signal(|| false);
    let read = detail.read();
    let report = match &*read {
        None => return rsx! {p {role:"status","Loading report…"}},
        Some(Err(_)) => {
            return rsx! {p {role:"alert","Report unavailable."} button {class:"btn",onclick:move |_|detail.restart(),"Retry"}}
        }
        Some(Ok(report)) => report,
    };
    let current = report.current_version;
    let resolved = report.status != "queued";
    let decide = move |decision| async move {
        if busy() {
            return;
        }
        busy.set(true);
        error.set(String::new());
        if let Err(err) =
            api::decide_recipe_report(Some(actor), id, current, decision, reason()).await
        {
            error.set(feedback(err));
        } else {
            reason.set(String::new());
        }
        detail.restart();
        busy.set(false);
    };
    let reporter = report.reporter.as_deref().unwrap_or("Former member");
    let opener = report.opened_by.as_deref().unwrap_or("Former moderator");
    let author = report.author.as_deref().unwrap_or("Former member");
    rsx! {
        Link {to:queue(resolved,0),"← Recipe reports"}
        h1 { if report.moderator_opened { "Recipe moderation case #{id}" } else { "Recipe report #{id}" } }
        article {class:"neumo-card admin-card", h2 { if report.moderator_opened { "Opened by moderator · {opener}" } else { "Report from {reporter}" } } p {"{report.reason}"} small {"Recipe author · "
            if let Some(id)=report.author_id {Link {to:super::admin_users::account_route(id),"@{author}"}} else {"{author}"}
        } }
        div {class:"admin-report-versions",
            Snapshot { label:format!("Reported version · v{}",report.version_number),data:report.snapshot.clone() }
            if let (Some(version),Some(snapshot))=(current,&report.current_snapshot) {
                Snapshot {label:format!("Current version · v{version}"),data:snapshot.clone()}
            }
        }
        if let (Some(recipe),Some(version))=(report.recipe_id,current) {
            if version==report.version_number {p {"The reported version is the current version."}}
            if report.visibility_after_restore.is_none() {
                nav {class:"admin-filters",aria_label:"Recipe versions",
                    Link {to:Route::RecipeVersionDetail{id:recipe.to_string(), version_number:report.version_number},"Read reported version"}
                    Link {to:Route::RecipeDetail{id:recipe.to_string()},"Open current recipe"}
                }
            }
        } else {p {"No current version is available for review."}}
        if report.visibility_after_restore.is_some() {p {"This recipe is hidden by moderation."}}
        if resolved {
            article {class:"neumo-card admin-card",h2 {if report.hid_recipe {"Upheld and hid recipe"} else {"Decision · {report.status}"}} p {"{report.rationale.as_deref().unwrap_or_default()}"}
                small {"{report.reviewer.as_deref().unwrap_or(\"Former moderator\")} · {report.resolved_at.map(|t|t.to_string()).unwrap_or_default()}"}
            }
            if let Some(when) = report.restored_at {
                article { class:"neumo-card admin-card", h2 {"Recipe restored"}
                    p {"{report.restoration_reason.as_deref().unwrap_or_default()}"}
                    small {"{report.restored_by.as_deref().unwrap_or(\"Former moderator\")} · {when}"}
                }
            } else if report.hid_recipe && report.visibility_after_restore.is_some() {
                article { class:"neumo-card admin-card", h2 {"Restore recipe"}
                    p {"Restoring applies the author’s current visibility setting ({report.visibility_after_restore.as_deref().unwrap_or_default()})."}
                    label {"Restoration reason" textarea {maxlength:"2000",disabled:busy(),value:reason(),oninput:move |e|reason.set(e.value())}}
                    button {class:"btn btn-primary",disabled:busy() || reason.read().trim().is_empty(),onclick:move |_|decide(Decision::Restore),"Restore recipe"}
                }
            }
        } else {
            article {class:"neumo-card admin-card", h2 {"Review decision"}
                p {"Upholding records a violation. Choose “Uphold and hide recipe” to also remove the recipe and its versions from public view."}
                label {"Decision reason" textarea {maxlength:"2000",disabled:busy(),value:reason(),oninput:move |e|reason.set(e.value())}}
                div { class:"admin-filters",
                    button {class:"btn",disabled:busy() || reason.read().trim().is_empty(),onclick:move |_|decide(Decision::Dismiss),"Dismiss report"}
                    button {class:"btn btn-primary",disabled:busy() || reason.read().trim().is_empty(),onclick:move |_|decide(Decision::Uphold),"Uphold report"}
                    if current.is_some() && report.visibility_after_restore.is_none() {
                        button {class:"btn",disabled:busy() || reason.read().trim().is_empty(),onclick:move |_|decide(Decision::UpholdAndHide),"Uphold and hide recipe"}
                    }
                }
            }
        }
        if !error().is_empty() {p {role:"alert","{error}"}}
    }
}
