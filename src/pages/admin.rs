use super::admin_directory::{Directory, SearchForm};
use crate::api::moderation::{self, Action, Detail, Queue, PAGE_SIZE};
use crate::auth::context::use_auth;
use crate::components::base::{NavigationArtwork, PageIconKind};
use crate::components::kitchen::SectionLink;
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

pub(super) fn stamp(time: chrono::DateTime<chrono::Utc>) -> String {
    time.format("%b %-d, %Y · %H:%M UTC").to_string()
}

fn admin_section(route: &Route) -> &'static str {
    match route {
        Route::AdminUsers { .. } | Route::AdminUser { .. } | Route::AdminUserThread { .. } => {
            "Users"
        }
        Route::UserReportQueue { .. } | Route::UserReportCase { .. } => "User reports",
        Route::AdminArtwork {} => "Artwork",
        Route::AdminAnnouncements {} => "Announcements",
        Route::AdminNewsletters {} => "Newsletters",
        Route::AdminHistory { .. } => "Moderation history",
        Route::AdminRecipes { .. } => "Recipes",
        Route::AdminComments { .. } | Route::AdminCommentThread { .. } => "Comments",
        Route::ModerationQueue { .. } | Route::ModerationCase { .. } => "Comment moderation",
        Route::RecipeReportQueue { .. } | Route::RecipeReportCase { .. } => "Recipe reports",
        _ => "Overview",
    }
}

#[component]
fn AdminNavigation(route: Route) -> Element {
    let mut expanded = use_signal(|| false);
    let current = admin_section(&route);
    let sections = [
        (None, Route::AdminHome {}, PageIconKind::Dashboard),
        (
            Some("Moderation"),
            queue_route(None, 0),
            PageIconKind::Discussion,
        ),
        (
            None,
            super::recipe_reports::queue(false, 0),
            PageIconKind::Moderation,
        ),
        (
            None,
            super::user_reports::queue(false, 0),
            PageIconKind::Moderation,
        ),
        (
            None,
            Route::AdminHistory {
                query: Default::default(),
            },
            PageIconKind::History,
        ),
        (
            Some("Directory"),
            Directory::Users.route("", 0),
            PageIconKind::Profile,
        ),
        (
            None,
            Directory::Recipes.route("", 0),
            PageIconKind::Collections,
        ),
        (
            None,
            Directory::Comments.route("", 0),
            PageIconKind::Discussion,
        ),
        (
            Some("Library"),
            Route::AdminArtwork {},
            PageIconKind::Artwork,
        ),
        (
            None,
            Route::AdminAnnouncements {},
            PageIconKind::Notifications,
        ),
        (
            None,
            Route::AdminNewsletters {},
            PageIconKind::Notifications,
        ),
    ];
    rsx! {
        nav { class: "admin-navigation", aria_label: "Admin sections",
            button {
                class: "admin-menu-toggle", aria_expanded: expanded(), aria_controls: "admin-sections",
                onclick: move |_| expanded.toggle(),
                "Admin · {current}"
                span { aria_hidden: "true", if expanded() { "−" } else { "+" } }
            }
            div { id: "admin-sections", class: if expanded() { "admin-sections expanded" } else { "admin-sections" },
                for (group, destination, icon) in sections {
                    if let Some(group) = group { h2 { "{group}" } }
                    SectionLink {
                        class: "admin-section-link",
                        current: admin_section(&destination) == current,
                        to: destination.clone(),
                        on_navigate: move |_| expanded.set(false),
                        NavigationArtwork { kind: Some(icon) }
                        "{admin_section(&destination)}"
                    }
                }
            }
        }
    }
}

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
            aside { AdminNavigation { route } }
            section { class:"admin-content", {children} }
        }
    }
}

#[component]
pub fn AdminHome() -> Element {
    let auth = use_auth();
    rsx! {
        AdminShell {
            h1 { class: "brand-title", crate::components::base::PageIcon { kind: PageIconKind::Dashboard, compact: true } span { "Admin dashboard" } }
            SearchForm { directory: Directory::Users, term: String::new(), allow_switch: true }
            for actor in auth.current_user_id {
                QueueList { key: "{actor}", actor, view: None, page: 0, overview: true }
                super::recipe_reports::ReportList { actor, resolved: false, page: 0, overview: true }
                super::user_reports::ReportList { actor, resolved: false, page: 0, overview: true }
            }
        }
    }
}

pub(super) const PREVIEW_SIZE: usize = 3;

#[component]
pub(super) fn QueueHeading(
    title: &'static str,
    destination: Route,
    count: Option<usize>,
) -> Element {
    rsx! {
        div { class: "admin-queue-heading",
            h2 { "{title}"
                if let Some(count) = count {
                    span { class: "admin-count",
                        if count > PAGE_SIZE { "{PAGE_SIZE}+" } else { "{count}" }
                    }
                }
            }
            Link { to: destination, aria_label: "View all {title}", "View all →" }
        }
    }
}

#[component]
pub(super) fn CaseStatus(status: String) -> Element {
    let label = match status.as_str() {
        "queued" => "Needs review",
        "reviewing" => "In review",
        "autoupheld" => "Auto-upheld",
        "autodismissed" => "Auto-dismissed",
        other => other,
    };
    rsx! { span { class: "admin-status", "data-status": "{status}", "{label}" } }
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

fn comment_preview(excerpt: &str) -> String {
    let text = excerpt.split_whitespace().collect::<Vec<_>>().join(" ");
    let Some((end, _)) = text.char_indices().nth(120) else {
        return text;
    };
    let prefix = &text[..end];
    let preview = prefix.rsplit_once(' ').map_or(prefix, |(words, _)| words);
    format!("{preview}…")
}

#[component]
fn QueueList(
    actor: Uuid,
    view: Option<String>,
    page: u32,
    #[props(default)] overview: bool,
) -> Element {
    let (slug, _, filter) = FILTERS
        .iter()
        .copied()
        .find(|f| Some(f.0) == view.as_deref())
        .unwrap_or(FILTERS[0]);
    let mut rows = use_resource(move || moderation::list_cases(Some(actor), filter, page));
    let result = rows.read();
    let limit = if overview { PREVIEW_SIZE } else { PAGE_SIZE };
    rsx! {
        if !overview {
            h1 { class: "brand-title", crate::components::base::PageIcon { kind: PageIconKind::Discussion, compact: true } span { "Comment moderation" } }
            nav { class: "admin-filters admin-tabs", aria_label: "Case queues",
                for (key, label, _) in FILTERS {
                    Link { to: queue_route(Some(key.into()), 0), aria_current: if key == slug { "page" } else { "false" }, "{label}" }
                }
            }
        }
        section { class: "admin-queue", aria_label: "Comment cases",
            if overview {
                QueueHeading { title: "Comment cases", destination: queue_route(None, 0),
                    count: result.as_ref().and_then(|r| r.as_ref().ok()).map(Vec::len) }
            }
            match &*result {
                None => rsx! { p { role: "status", "Loading cases…" } },
                Some(Err(_)) => rsx! {
                    p { role: "alert", "Unable to open this queue. Moderator access is required." }
                    button { class: "btn", onclick: move |_| rows.restart(), "Retry" }
                },
                Some(Ok(cases)) => rsx! {
                    if cases.is_empty() {
                        p { if filter == Queue::Waiting { "No comments awaiting review." } else { "No cases on this page." } }
                    }
                    for case in cases.iter().take(limit) {
                        Link { key: "{case.id}", class: "admin-queue-row",
                            to: Route::ModerationCase { id: case.id, view: view.clone(), page: Some(page) },
                            div {
                                strong { "{case.title}" }
                                p { "{comment_preview(&case.excerpt)}" }
                                small { "Case #{case.id} · "
                                    if case.reports == 1 { "1 report" } else { "{case.reports} reports" }
                                    span { class: "admin-queued-at", "Queued {stamp(case.queued_at)}" }
                                }
                            }
                            CaseStatus { status: case.status.clone() }
                        }
                    }
                }
            }
        }
        if !overview {
            if let Some(Ok(cases)) = &*result {
                nav { class: "admin-filters", aria_label: "Queue pages",
                    if page > 0 { Link { to: queue_route(view.clone(), page - 1), "Previous" } }
                    if cases.len() > PAGE_SIZE { Link { to: queue_route(view.clone(), page + 1), "Next" } }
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
            if !info.photo_urls.is_empty() {
                h3 { "Saved attempt photos" }
                super::admin_users::CommentPhotos { urls: info.photo_urls.clone() }
            }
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

#[cfg(test)]
mod tests {
    use super::*;
    use std::{cell::Cell, rc::Rc};

    #[test]
    fn comment_previews_fit_the_queue_without_cutting_multibyte_text() {
        assert_eq!(comment_preview("  First\n\n second "), "First second");
        let words = "chai ".repeat(23);
        assert_eq!(
            comment_preview(&format!("{words}croissant")),
            format!("{}…", words.trim())
        );
        assert_eq!(
            comment_preview(&"🍋".repeat(140)),
            format!("{}…", "🍋".repeat(120))
        );
    }

    type Navigate = Rc<Cell<Option<Callback<String>>>>;

    #[derive(Clone, PartialEq, Routable)]
    enum TestRoute {
        #[route("/admin/moderation/comments?:view&:page")]
        SidebarProbe {
            view: Option<String>,
            page: Option<u32>,
        },
    }

    #[component]
    fn SidebarProbe(view: Option<String>, page: Option<u32>) -> Element {
        use_context::<Navigate>().set(Some(use_callback(|url: String| {
            navigator().push(url);
        })));
        rsx! {
            span { "{view.as_deref().unwrap_or_default()}" }
            AdminNavigation { route: Route::ModerationQueue { view, page } }
        }
    }

    #[component]
    fn NavigationRoot() -> Element {
        rsx! {
            dioxus::router::components::HistoryProvider {
                history: |_| Rc::new(dioxus::history::MemoryHistory::with_initial_path(
                    queue_route(None, 0).to_string()
                )) as Rc<dyn History>,
                Router::<TestRoute> {}
            }
        }
    }

    #[test]
    fn sidebar_keeps_comment_moderation_selected_across_filter_changes() {
        let navigate = Navigate::default();
        let mut dom = VirtualDom::new(NavigationRoot).with_root_context(navigate.clone());
        dom.rebuild_in_place();
        for filter in ["mine", "resolved"] {
            dom.in_runtime(|| {
                navigate
                    .get()
                    .unwrap()
                    .call(queue_route(Some(filter.into()), 0).to_string())
            });
            dom.render_immediate(&mut dioxus_core::NoOpMutations);
            let html = dioxus_ssr::render(&dom);
            assert!(html.contains(&format!("<span>{filter}</span>")), "{html}");
            let current: Vec<_> = html
                .split("<a ")
                .skip(1)
                .filter(|link| link.contains("aria-current=\"page\""))
                .collect();
            assert_eq!(current.len(), 1, "{html}");
            assert!(current[0].contains("Comment moderation"), "{html}");
        }
    }

    #[test]
    fn case_detail_keeps_its_own_queue_selected() {
        assert_eq!(
            admin_section(&Route::ModerationCase {
                id: 7,
                view: None,
                page: Some(1)
            }),
            admin_section(&queue_route(None, 0))
        );
        assert_eq!(
            admin_section(&Route::UserReportCase {
                id: 9,
                resolved: None,
                page: None
            }),
            admin_section(&super::super::user_reports::queue(false, 0))
        );
        assert_eq!(
            admin_section(&Route::RecipeReportCase { id: 8 }),
            admin_section(&super::super::recipe_reports::queue(false, 0))
        );
    }
}
