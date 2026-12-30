use super::admin::{stamp, AdminShell};
use super::admin_users::{account_route, section_route};
use crate::api::moderation::PAGE_SIZE;
use crate::api::moderation_history::{
    label, moderation_history, Cursor, Event as HistoryEvent, Filters, ACTIONS,
};
use crate::auth::context::use_auth;
use crate::search_url::SearchRouteQuery;
use crate::Route;
use dioxus::prelude::*;
use uuid::Uuid;

fn history_route(filters: &Filters) -> Route {
    let mut params = url::form_urlencoded::Serializer::new(String::new());
    for (name, value) in [
        ("moderator", &filters.moderator),
        ("member", &filters.member),
        ("action", &filters.action),
        ("from", &filters.from),
        ("through", &filters.through),
    ] {
        if !value.trim().is_empty() {
            params.append_pair(name, value.trim());
        }
    }
    Route::AdminHistory {
        query: SearchRouteQuery::new(params.finish()),
    }
}

fn parse_filters(query: &SearchRouteQuery) -> Filters {
    let mut filters = Filters::default();
    for (key, value) in url::form_urlencoded::parse(query.as_str().as_bytes()) {
        let target = match key.as_ref() {
            "moderator" => &mut filters.moderator,
            "member" => &mut filters.member,
            "action" => &mut filters.action,
            "from" => &mut filters.from,
            "through" => &mut filters.through,
            _ => continue,
        };
        *target = value.into_owned();
    }
    filters
}

#[component]
pub fn AdminHistory(query: SearchRouteQuery) -> Element {
    let auth = use_auth();
    let filters = parse_filters(&query);
    rsx! {
        AdminShell {
            h1 { class: "brand-title", crate::components::base::PageIcon { kind: crate::components::base::PageIconKind::History, compact: true } span { "Moderation history" } }
            p { class: "history-intro", "Review actions on comments, recipes and accounts. Dates are in UTC." }
            for actor in auth.current_user_id {
                HistoryView { key: "{actor}-{query}", actor, filters: filters.clone() }
            }
        }
    }
}

#[component]
fn HistoryView(actor: Uuid, filters: Filters) -> Element {
    let mut draft = use_signal(|| filters.clone());
    let mut invalid = use_signal(|| filters.validate().err());
    rsx! {
        form { class: "admin-card history-filters", aria_label: "Filter moderation history",
            onsubmit: move |event| {
                event.prevent_default();
                let values = draft();
                let error = values.validate().err();
                invalid.set(error);
                if error.is_none() { navigator().push(history_route(&values)); }
            },
            label { "Moderator"
                input { r#type: "search", placeholder: "@username or ID", maxlength: 100, value: draft.read().moderator.clone(),
                    oninput: move |e| draft.write().moderator = e.value() }
            }
            label { "Affected member"
                input { r#type: "search", placeholder: "@username or ID", maxlength: 100, value: draft.read().member.clone(),
                    oninput: move |e| draft.write().member = e.value() }
            }
            label { "Action"
                select { onchange: move |e| draft.write().action = e.value(),
                    option { value: "", selected: draft.read().action.is_empty(), "All actions" }
                    for &(code, name) in ACTIONS {
                        option { value: code, selected: draft.read().action == code, "{name}" }
                    }
                }
            }
            label { "From"
                input { r#type: "date", value: draft.read().from.clone(), oninput: move |e| draft.write().from=e.value() }
            }
            label { "Through"
                input { r#type: "date", value: draft.read().through.clone(), oninput: move |e| draft.write().through=e.value() }
            }
            div { class: "history-buttons",
                button { class: "btn btn-primary", r#type: "submit", "Apply filters" }
                button { class: "btn", r#type: "button", onclick: move |_| {
                    draft.set(Filters::default());
                    invalid.set(None);
                    navigator().push(history_route(&Filters::default()));
                }, "Clear" }
            }
            if let Some(error) = invalid() { p { role: "alert", "{error}" } }
        }
        if filters.validate().is_ok() {
            Timeline { actor, filters }
        }
    }
}

#[component]
pub(super) fn MemberHistory(actor: Uuid, member: Uuid, username: String) -> Element {
    let filters = Filters {
        member: member.to_string(),
        ..Default::default()
    };
    rsx! {
        div { class: "history-caption",
            h2 { "Actions affecting @{username}" }
            Link { to: history_route(&filters), "Filter these actions →" }
        }
        Timeline { actor, filters }
    }
}

#[component]
fn Timeline(actor: Uuid, filters: Filters) -> Element {
    let pages = use_signal(Vec::<Cursor>::new);
    let focus_on_load = use_signal(|| false);
    let page = pages.read().len();
    rsx! {
        for index in [page] {
            HistoryPage { key: "{index}", actor, filters: filters.clone(), pages, focus_on_load }
        }
    }
}

#[component]
fn HistoryPage(
    actor: Uuid,
    filters: Filters,
    mut pages: Signal<Vec<Cursor>>,
    mut focus_on_load: Signal<bool>,
) -> Element {
    let before = pages.peek().last().cloned();
    let has_newer = before.is_some();
    let mut result =
        use_resource(move || moderation_history(Some(actor), filters.clone(), before.clone()));
    let newer = rsx! {
        if has_newer {
            button { class: "btn", onclick: move |_| {
                focus_on_load.set(true);
                pages.write().pop();
            }, "← Newer actions" }
        }
    };
    let read = result.read();
    let rows = match &*read {
        None => return rsx! { p { role: "status", "Loading history…" } },
        Some(Err(_)) => {
            return rsx! {
                p { role: "alert", "Unable to load moderation history." }
                nav { class: "admin-filters", aria_label: "History pages",
                    {newer}
                    button { class: "btn", onclick: move |_| result.restart(), "Retry" }
                }
            }
        }
        Some(Ok(items)) => items,
    };
    let next = (rows.len() > PAGE_SIZE).then(|| rows[PAGE_SIZE - 1].cursor());
    rsx! {
        section { class: "admin-card history-list", aria_label: "Moderation actions",
            tabindex: "-1",
            onmounted: move |event| async move {
                // Keep the intent across a failed request, but never focus on initial load.
                if *focus_on_load.peek() {
                    focus_on_load.set(false);
                    let _ = event.data().set_focus(true).await;
                    let _ = event.data().scroll_to(ScrollBehavior::Instant).await;
                }
            },
            if rows.is_empty() {
                p { role: "status", "No matching moderation actions." }
            }
            for row in rows.iter().take(PAGE_SIZE) {
                HistoryRow { key: "{row.action}-{row.event_id}", row: row.clone() }
            }
        }
        nav { class: "admin-filters", aria_label: "History pages",
            {newer}
            if let Some(cursor) = next {
                button { class: "btn", onclick: move |_| {
                    focus_on_load.set(true);
                    pages.write().push(cursor.clone());
                }, "Older actions →" }
            }
        }
    }
}

#[component]
fn HistoryRow(row: HistoryEvent) -> Element {
    let action = label(&row.action).unwrap_or("Moderation action");
    let (category, style) = if row.comment_case.is_some() {
        ("Comment", "comment")
    } else if row.recipe_report.is_some() {
        ("Recipe", "recipe")
    } else if row.user_report.is_some() {
        ("User", "user")
    } else {
        ("Restriction", "restriction")
    };
    rsx! {
        article { class: "history-row", "data-kind": style,
            div { class: "history-type", "{category}" }
            div { class: "history-body",
                div { class: "history-caption",
                    h3 { "{action}" }
                    small { time { datetime: row.at.to_rfc3339(), "{stamp(row.at)}" } }
                }
                div { class: "history-parties",
                    "By "
                    if let (Some(id), Some(name)) = (row.actor_id, row.actor.as_deref()) {
                        Link { to: account_route(id), "@{name}" }
                    } else { "Former moderator" }
                    " · Affected member "
                    if let (Some(id), Some(name)) = (row.subject_id, row.subject.as_deref()) {
                        Link { to: section_route(id, "history", 0), "@{name}" }
                    } else { "Unavailable" }
                }
                if !row.reason.trim().is_empty() { p { "{row.reason}" } }
                if row.action.ends_with("_applied") {
                    small { if let Some(end) = row.ends_at { "Scheduled end · {stamp(end)}" } else { "Duration · Permanent" } }
                }
                if let Some(id) = row.comment_case {
                    Link { class: "history-case", to: Route::ModerationCase { id, view: None, page: None },
                        "Comment case #{id}"
                        if let Some(title) = &row.title { " · {title}" }
                    }
                }
                if let Some(id) = row.user_report {
                    Link { class:"history-case",to:Route::UserReportCase{id, resolved: None, page: None},"User report #{id}" }
                }
                if let Some(id) = row.recipe_report {
                    Link { class: "history-case", to: Route::RecipeReportCase { id },
                        "Recipe case #{id}"
                        if let Some(title) = &row.title { " · {title}" }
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
    fn history_url_preserves_all_applied_filters() {
        let filters = Filters {
            moderator: "@moderator".into(),
            member: Uuid::nil().to_string(),
            action: "recipe_restored".into(),
            from: "2026-04-01".into(),
            through: "2026-04-30".into(),
        };
        let url = history_route(&filters).to_string();
        let Route::AdminHistory { query } = url.parse::<Route>().unwrap() else {
            panic!("history URL must route to moderation history");
        };
        assert!(parse_filters(&query) == filters);
    }
}
