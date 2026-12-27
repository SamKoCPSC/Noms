use super::admin::AdminShell;
use super::admin_directory::{search_params, Directory, ResultPages, SearchForm};
use crate::api::admin_users::{self as api, Activity, Section};
use crate::api::commenting_restrictions::RestrictionKind;
use crate::api::moderation::PAGE_SIZE;
use crate::auth::context::use_auth;
use crate::components::base::{Avatar, AvatarSize};
use crate::search_url::SearchRouteQuery;
use crate::Route;
use dioxus::prelude::*;
use uuid::Uuid;

pub(super) fn account_route(id: Uuid) -> Route {
    Route::AdminUser {
        id,
        tab: None,
        page: None,
    }
}

#[component]
pub fn AdminUsers(query: SearchRouteQuery) -> Element {
    let auth = use_auth();
    let (term, page) = search_params(&query);
    rsx! {
        AdminShell {
            for actor in auth.current_user_id {
                UserSearch {
                    key: "{actor}-{term}-{page}",
                    actor,
                    term: term.clone(),
                    page,
                }
            }
        }
    }
}

#[component]
fn UserSearch(actor: Uuid, term: String, page: u32) -> Element {
    let submitted = term.clone();
    let mut results = use_resource(move || {
        let q = submitted.clone();
        async move {
            if q.is_empty() {
                Ok(Vec::new())
            } else {
                api::find_users(Some(actor), q, page).await
            }
        }
    });
    rsx! {
        h1 { class: "brand-title", crate::components::base::PageIcon { kind: crate::components::base::PageIconKind::Profile, compact: true } span { "Users" } }
        SearchForm { directory: Directory::Users, term: term.clone() }
        if !term.is_empty() {
            match &*results.read() {
                None => rsx! {
                    p { role: "status", "Searching…" }
                },
                Some(Err(_)) => rsx! {
                    p { role: "alert", "Unable to search users." }
                    button { class: "btn", onclick: move |_| results.restart(), "Retry" }
                },
                Some(Ok(users)) => rsx! {
                    if users.is_empty() {
                        p { role: "status", "No users found on this page." }
                    }
                    for user in users.iter().take(PAGE_SIZE) {
                        article { class: "neumo-card admin-card admin-identity", key: "{user.id}",
                            Avatar {
                                src: user.avatar_url.clone(),
                                username: user.name().to_owned(),
                                size: AvatarSize::Small,
                            }
                            div {
                                Link { to: account_route(user.id), "{user.name()}" }
                                small { "@{user.username}" }
                            }
                        }
                    }
                    ResultPages {
                        directory: Directory::Users,
                        term: term.clone(),
                        page,
                        has_next: users.len() > PAGE_SIZE,
                    }
                },
            }
        }
    }
}

const SECTIONS: [(&str, &str, Section); 4] = [
    ("recipes", "Recipes", Section::Recipes),
    ("collections", "Collections", Section::Collections),
    ("comments", "Comments", Section::Comments),
    ("history", "Moderation history", Section::History),
];

pub(super) fn section_route(id: Uuid, tab: &str, page: u32) -> Route {
    Route::AdminUser {
        id,
        tab: Some(tab.to_owned()),
        page: (page > 0).then_some(page),
    }
}

#[component]
pub fn AdminUser(id: Uuid, tab: Option<String>, page: Option<u32>) -> Element {
    let auth = use_auth();
    let page = page.unwrap_or_default();
    let (slug, _, section) = SECTIONS
        .iter()
        .copied()
        .find(|(key, _, _)| Some(*key) == tab.as_deref())
        .unwrap_or(SECTIONS[0]);
    rsx! {
        AdminShell {
            Link { to: Directory::Users.route("", 0), "← User search" }
            for actor in auth.current_user_id {
                Account {
                    key: "{actor}-{id}-{slug}-{page}",
                    actor,
                    id,
                    tab: slug.to_owned(),
                    section,
                    page,
                }
            }
        }
    }
}

#[component]
pub(super) fn Restrictions(actor: Uuid, user: Uuid, username: String) -> Element {
    rsx! {
        div { class: "admin-restrictions",
            for kind in [RestrictionKind::Account, RestrictionKind::Commenting, RestrictionKind::Publishing] {
                super::admin_restrictions::RestrictionPanel { key: "{user}-{kind.label()}", actor, user, username: username.clone(), kind }
            }
        }
    }
}

#[component]
fn Account(actor: Uuid, id: Uuid, tab: String, section: Section, page: u32) -> Element {
    let mut data = use_resource(move || api::account_activity(Some(actor), id, section, page));
    let read = data.read();
    let (user, items) = match &*read {
        None => {
            return rsx! {
                p { role: "status", "Loading account…" }
            }
        }
        Some(Err(_)) => {
            return rsx! {
                p { role: "alert", "Unable to load this account." }
                button { class: "btn", onclick: move |_| data.restart(), "Retry" }
            }
        }
        Some(Ok(None)) => {
            return rsx! {
                p { "Account unavailable." }
            }
        }
        Some(Ok(Some(value))) => value,
    };
    let count = match items {
        Activity::History => 0,
        Activity::Recipes(v) => v.len(),
        Activity::Collections(v) => v.len(),
        Activity::Comments(v) => v.len(),
    };
    rsx! {
        header { class: "admin-identity",
            Avatar {
                src: user.avatar_url.clone(),
                username: user.name().to_owned(),
                size: AvatarSize::Large,
            }
            div {
                h1 { "{user.name()}" }
                Link {
                    to: Route::UserProfile {
                        username: user.username.clone(),
                    },
                    "@{user.username}"
                }
            }
        }
        if let Some(bio) = &user.bio {
            p { "{bio}" }
        }
        if section != Section::History {
            Restrictions {actor, user:id, username:user.username.clone()}
        }
        nav { class: "admin-filters admin-tabs", aria_label: "Account activity",
            for (key, label, _) in SECTIONS {
                Link {
                    to: section_route(id, key, 0),
                    aria_current: if tab == key { "page" } else { "false" },
                    "{label}"
                }
            }
        }
        if section != Section::History && count == 0 {
            p { "No {tab} on this page." }
        }
        match items {
            Activity::History => rsx! {
                super::admin_history::MemberHistory { actor, member: id, username: user.username.clone() }
            },
            Activity::Recipes(rows) => rsx! {
                for item in rows.iter().take(PAGE_SIZE) {
                    article { class: "neumo-card admin-card admin-activity-card",
                        if let Some(recipe) = item.id {
                            Link {
                                to: Route::RecipeDetail {
                                    id: recipe.to_string(),
                                },
                                "{item.title}"
                            }
                        } else {
                            strong { "{item.title}" }
                            small { "Retained report evidence" }
                        }
                        small { "{item.date.format(\"%b %d, %Y\")}" }
                        if let Some(report) = item.report_id {
                            p {
                                Link {
                                    to: Route::RecipeReportCase {
                                        id: report,
                                    },
                                    "View report #{report}"
                                }
                            }
                        }
                    }
                }
            },
            Activity::Collections(rows) => rsx! {
                for item in rows.iter().take(PAGE_SIZE) {
                    article { class: "neumo-card admin-card admin-activity-card",
                        Link {
                            to: Route::CollectionDetail {
                                id: item.id.to_string(),
                            },
                            "{item.name}"
                        }
                        if let Some(desc) = &item.description {
                            p { "{desc}" }
                        }
                        small { "Public recipes · {item.recipes}" }
                    }
                }
            },
            Activity::Comments(rows) => rsx! {
                for item in rows.iter().take(PAGE_SIZE) {
                    CommentCard {
                        key: "{item.id}",
                        actor,
                        item: item.clone(),
                        thread: Route::AdminUserThread {
                            id,
                            comment: item.id,
                        },
                    }
                }
            },
        }
        nav { class: "admin-filters", aria_label: "Account activity pages",
            if section != Section::History && page > 0 {
                Link { to: section_route(id, &tab, page - 1), "Previous" }
            }
            if count > PAGE_SIZE {
                Link { to: section_route(id, &tab, page + 1), "Next" }
            }
        }
    }
}

#[component]
pub(super) fn CommentCard(
    actor: Uuid,
    item: api::CommentItem,
    thread: Route,
    children: Element,
) -> Element {
    rsx! {
        article { class: "neumo-card admin-card admin-activity-card",
            Link {
                to: Route::RecipeVersionDetail {
                    id: item.recipe_id.to_string(),
                    version_number: item.version_number,
                },
                "{item.title} · v{item.version_number}"
            }
            {children}
            small {
                if item.parent_id.is_some() {
                    "Reply"
                } else {
                    "Comment"
                }
                " · {item.created_at.format(\"%b %d, %Y\")}"
            }
            p { "{item.body}" }
            CommentPhotos { urls: item.photo_urls.clone() }
            if item.moderation_hidden {
                small { "Hidden from discussion" }
            }
            p { Link { to: thread, "View thread" } }
            if item.reported && item.case_id.is_none() { small { "Reported" } }
            CommentCaseActions { actor, comment: item.id, body: item.body,
                case_id: item.case_id, active: item.case_active }

        }
    }
}

#[component]
fn CommentCaseActions(
    actor: Uuid,
    comment: i64,
    body: String,
    case_id: Option<i64>,
    active: bool,
) -> Element {
    let nav = use_navigator();
    let mut editing = use_signal(|| false);
    let mut reason = use_signal(String::new);
    let mut busy = use_signal(|| false);
    let mut message = use_signal(String::new);
    rsx! {
        if let Some(id) = case_id {
            p { Link { to: Route::ModerationCase { id, view: None, page: None }, "View case #{id}" } }
        }
        if !active {
            if editing() {
                form { onsubmit: move |event| {
                    event.prevent_default();
                    if busy() || reason.read().trim().is_empty() { return; }
                    busy.set(true);
                    message.set(String::new());
                    let observed = body.clone();
                    let note = reason();
                    spawn(async move {
                        match crate::api::moderation::open_comment_case(Some(actor), comment, observed, case_id, note).await {
                            Ok(id) => { nav.push(Route::ModerationCase { id, view: None, page: None }); }
                            Err(ServerFnError::ServerError { message: error, .. }) => message.set(error),
                            Err(_) => message.set("Unable to open the case. Try again.".into()),
                        }
                        busy.set(false);
                    });
                },
                    label { "Reason for opening this case"
                        textarea { required: true, maxlength: "2000", value: reason(), disabled: busy(),
                            oninput: move |event| reason.set(event.value()) }
                    }
                    if !message.read().is_empty() { p { role: "alert", "{message}" } }
                    div { class: "admin-filters",
                        button { class: "btn btn-primary", r#type: "submit", disabled: busy() || reason.read().trim().is_empty(), "Open case" }
                        button { class: "btn", r#type: "button", disabled: busy(), onclick: move |_| {
                            editing.set(false);
                            reason.set(String::new());
                            message.set(String::new());
                        }, "Cancel" }
                    }
                }
            } else {
                button { class: "btn", onclick: move |_| editing.set(true), "Open moderation case" }
            }
        }
    }
}

#[component]
pub fn AdminUserThread(id: Uuid, comment: i64) -> Element {
    let auth = use_auth();
    rsx! {
        AdminShell {
            Link { to: section_route(id, "comments", 0), "← Account comments" }
            for actor in auth.current_user_id {
                Thread {
                    key: "{actor}-{id}-{comment}",
                    actor,
                    id,
                    comment,
                }
            }
        }
    }
}

#[component]
pub(super) fn Thread(actor: Uuid, id: Option<Uuid>, comment: i64) -> Element {
    let mut rows = use_resource(move || api::comment_context(Some(actor), id, comment));
    rsx! {
        h1 { "Comment thread" }
        match &*rows.read() {
            None => rsx! {
                p { role: "status", "Loading thread…" }
            },
            Some(Err(_)) => rsx! {
                p { role: "alert", "Unable to load thread." }
                button { class: "btn", onclick: move |_| rows.restart(), "Retry" }
            },
            Some(Ok(rows)) => rsx! {
                if rows.is_empty() {
                    p { "Comment unavailable." }
                } else if rows[0].parent_id.is_some() {
                    p { "Earlier context omitted." }
                }
                for row in rows {
                    article { class: "neumo-card admin-card admin-activity-card", key: "{row.id}",
                        strong { "{row.username.as_deref().unwrap_or(\"Former member\")}" }
                        if row.id == comment {
                            small { "Selected comment" }
                        }
                        if row.moderation_hidden {
                            small { "Hidden from discussion" }
                        }
                        p { "{row.body.as_deref().unwrap_or(\"Comment deleted\")}" }
                        CommentPhotos { urls: row.photo_urls.clone() }
                        if let Some(body) = &row.body {
                            CommentCaseActions { actor, comment: row.id, body: body.clone(),
                                case_id: row.case_id, active: row.case_active }
                        }
                    }
                }
            },
        }
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn admin_user_directory_url_preserves_name_and_page() {
        let route = Directory::Users.route("Baker & Co + 10%", 2);
        let Route::AdminUsers { query } = route.to_string().parse::<Route>().unwrap() else {
            panic!("expected the directory route");
        };
        assert_eq!(search_params(&query), ("Baker & Co + 10%".into(), 2));
    }
}

#[component]
pub(super) fn CommentPhotos(urls: Vec<String>) -> Element {
    rsx! {
        if !urls.is_empty() {
            div { class: "admin-filters",
                for (i,url) in urls.iter().enumerate() {
                    a { href: "{url}", target: "_blank", rel: "noopener noreferrer",
                        img { src: "{url}", alt: "Attempt photo {i+1}", loading:"lazy", width: "100", height:"84", style: "object-fit:cover;border-radius:10px" }
                    }
                }
            }
        }
    }
}
