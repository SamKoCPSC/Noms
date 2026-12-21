//! Private dashboard collection and the closest unfinished achievement.
use super::dashboard::{DashboardSidebar, DASHBOARD_CSS};
use crate::components::base::{LoadRecovery, PageIcon, PageIconKind, SharedModal};
use crate::components::AuthRequired;
use crate::Route;
use dioxus::prelude::*;
use noms::achievements::{Definition, Metric, Progress, Requirement, CATALOG};

const STICKERS: Asset = asset!("/assets/brand/achievement-stickers.webp");
const BOOK_CSS: Asset = asset!("/assets/sticker-book.css");

/// Compare fractions exactly. Keep the first catalog entry on ties, including
/// when nothing has been started yet.
fn next_goal(progress: &Progress) -> Option<usize> {
    CATALOG
        .iter()
        .enumerate()
        .filter(|(_, item)| !progress.unlocked_at.contains_key(item.key))
        .min_by(|(_, a), (_, b)| {
            let (x, n) = progress.units(a);
            let (y, m) = progress.units(b);
            (u128::from(y) * u128::from(n)).cmp(&(u128::from(x) * u128::from(m)))
        })
        .map(|(index, _)| index)
}

pub(super) fn artwork(item: &Definition) -> Element {
    // Map by stable key so reordering the catalog doesn't change the artwork.
    let position = match item.key {
        "welcome_to_the_village" => "0 0",
        "meet_the_crew" => "100% 0",
        "first_recipe" => "0 100%",
        "three_recipes" => "100% 100%",
        _ => return rsx! { PageIcon { kind: PageIconKind::Collections } },
    };
    rsx! {
        span { class: "sticker-art", aria_hidden: "true",
            background_image: "url('{STICKERS}')", background_position: position }
    }
}

fn requirement(item: &Definition) -> String {
    match item.requirement {
        Requirement::Once(_) => "Enter Explore mode on the About page.".into(),
        Requirement::Collection(keys) => {
            format!("Greet all {} mascots in the village.", keys.len())
        }
        Requirement::Count(Metric::RecipesCreated, 1) => "Publish your first recipe.".into(),
        Requirement::Count(Metric::RecipesCreated, n) => format!("Publish {n} different recipes."),
    }
}

fn goal_copy(item: &Definition, progress: &Progress) -> (String, String) {
    let (done, total) = progress.units(item);
    let remaining = total - done;
    match item.requirement {
        Requirement::Once(_) => ("First visit".into(), requirement(item)),
        Requirement::Collection(_) => (
            format!("{done} of {total} mascots"),
            match remaining {
                1 => "Greet one more mascot.".into(),
                _ if done == 0 => requirement(item),
                _ => format!("Greet {remaining} more mascots."),
            },
        ),
        Requirement::Count(Metric::RecipesCreated, _) => (
            format!(
                "{done} of {total} recipe{}",
                if total == 1 { "" } else { "s" }
            ),
            match remaining {
                _ if done == 0 => requirement(item),
                1 => "Publish one more recipe.".into(),
                _ => format!("Publish {remaining} more recipes."),
            },
        ),
    }
}

fn goal_link(item: &Definition) -> Element {
    let (to, text) = match item.requirement {
        Requirement::Count(Metric::RecipesCreated, _) => (Route::RecipeNew {}, "+ New recipe"),
        _ => (Route::About {}, "Explore village"),
    };
    rsx! { Link { to, class: "btn btn-primary touch-target", "{text}" } }
}

#[component]
pub fn StickerBook() -> Element {
    rsx! {
        document::Stylesheet { href: DASHBOARD_CSS }
        document::Stylesheet { href: BOOK_CSS }
        AuthRequired {
            div { class: "container dashboard-workspace",
                DashboardSidebar { stickers: true }
                StickerWorkspace {}
            }
        }
    }
}

#[cfg(any(test, target_arch = "wasm32"))]
fn use_book_progress() -> (Option<Result<Progress, ()>>, Callback<()>) {
    use super::dashboard::{take_dashboard_entry, DashboardEntry};
    use crate::achievement_journal::{account, SyncStatus, SyncTrigger};
    use crate::auth::context::AuthContext;
    use uuid::Uuid;

    let auth = use_context::<Signal<AuthContext>>();
    let signed_in_owner = use_memo(move || account(auth));
    let progress = use_context::<Signal<Progress>>();
    let mut status = use_context::<Signal<SyncStatus>>();
    let queue = use_coroutine_handle::<(Uuid, SyncTrigger)>();
    let refresh = use_callback(move |()| {
        if let Some(owner) = signed_in_owner() {
            if let Some(request) = status.write().book_refresh(owner) {
                queue.send(request);
            }
        }
    });
    // Consume the entry once. A later visit may follow publication while an
    // older response is still in flight. Explicit retries always refresh.
    use_effect(move || {
        let initial = take_dashboard_entry();
        if let Some(owner) = signed_in_owner() {
            if initial != Some(DashboardEntry::StickerBook(owner)) {
                refresh.call(());
            }
        }
    });
    let snapshot = match status() {
        SyncStatus::Ready(owner) if signed_in_owner() == Some(owner) => Some(Ok(progress())),
        SyncStatus::Failed(owner) if signed_in_owner() == Some(owner) => Some(Err(())),
        _ => None,
    };
    (snapshot, refresh)
}

#[component]
fn StickerWorkspace() -> Element {
    #[cfg(target_arch = "wasm32")]
    let (snapshot, retry) = use_book_progress();
    // Initial HTML and hydration both wait for the account's browser journal.
    #[cfg(not(target_arch = "wasm32"))]
    let (snapshot, retry) = (None::<Result<Progress, ()>>, Callback::new(|()| {}));
    rsx! { BookContent { snapshot, retry } }
}

#[component]
fn BookContent(snapshot: Option<Result<Progress, ()>>, retry: EventHandler<()>) -> Element {
    let mut selected = use_signal(|| None::<usize>);
    let progress = snapshot.as_ref().and_then(|s| s.as_ref().ok());
    let total = CATALOG.len();
    let earned: Vec<_> = CATALOG
        .iter()
        .enumerate()
        .filter_map(|(i, item)| {
            progress?
                .unlocked_at
                .get(item.key)
                .map(|date| (i, item, date))
        })
        .collect();
    let count = earned.len();
    let percent = (100 * count).checked_div(total).unwrap_or(0);

    rsx! {
        section { class: "dashboard-content sticker-book", aria_labelledby: "book-title",
            header { class: "dashboard-heading",
                div { class: "sticker-heading",
                    PageIcon { kind: PageIconKind::Collections }
                    div {
                        h1 { id: "book-title", "Sticker book" }
                        p { class: "dashboard-summary", "Track your achievement progress." }
                    }
                }
                if progress.is_some() {
                    div { class: "sticker-total",
                        div { strong { "{count} of {total} earned" } span { "{percent}%" } }
                        div { class: "sticker-track", aria_hidden: "true", span { width: "{percent}%" } }
                    }
                }
            }
            nav { class: "mobile-library-tabs", aria_label: "Library sections",
                Link { to: Route::Dashboard {}, "Recipes" }
                Link { to: Route::CollectionList {}, "Collections" }
                a { href: "/dashboard#dashboard-drafts", "Drafts" }
                Link { to: Route::StickerBook {}, "Stickers" }
            }
            if let Some(progress) = progress {
                div { class: "sticker-spread",
                    section { class: "neumo-card sticker-collection", aria_labelledby: "earned-heading",
                        header {
                            h2 { id: "earned-heading", "Earned stickers" }
                            span { "{count} earned" }
                        }
                        if earned.is_empty() {
                            div { class: "sticker-empty",
                                PageIcon { kind: PageIconKind::Collections }
                                h3 { "Your first sticker awaits" }
                                p { "Explore the village or publish your first recipe to start your collection." }
                                Link { to: Route::RecipeNew {}, class: "btn btn-secondary touch-target", "+ New recipe" }
                            }
                        } else {
                            div { class: "sticker-grid",
                                for &(index, item, date) in &earned {
                                    button { key: "{item.key}", class: "sticker-tile", r#type: "button",
                                        aria_haspopup: "dialog", onclick: move |_| selected.set(Some(index)),
                                        {artwork(item)}
                                        strong { "{item.title}" }
                                        time { datetime: date.to_rfc3339(), "Earned {date.format(\"%b %-d\")}" }
                                    }
                                }
                            }
                        }
                    }
                    if let Some(index) = next_goal(progress) {
                        {goal_panel(index, progress, selected)}
                    } else {
                        aside { class: "neumo-card sticker-goal",
                            p { class: "sticker-label", "Book complete" }
                            div { class: "sticker-ring", aria_hidden: "true",
                                PageIcon { kind: PageIconKind::Collections }
                            }
                            h2 { "Every sticker is yours!" }
                            p { "You’ve earned all {total} stickers in the village and the kitchen." }
                        }
                    }
                }
                if let Some(index) = selected() {
                    {details(&CATALOG[index], progress, selected)}
                }
            } else if snapshot.is_some() {
                div { class: "neumo-card dashboard-error",
                    LoadRecovery {
                        pending: false, message: "We couldn’t load your sticker book.",
                        retry_label: "Retry", onretry: retry,
                    }
                }
            } else {
                p { role: "status", class: "dashboard-loading neumo-card", "Loading your stickers…" }
            }
        }
    }
}

fn goal_panel(index: usize, progress: &Progress, mut selected: Signal<Option<usize>>) -> Element {
    let item = &CATALOG[index];
    let (done, total) = progress.units(item);
    let percent = done as f64 / total as f64 * 100.0;
    let (units, hint) = goal_copy(item, progress);
    rsx! {
        aside { class: "neumo-card sticker-goal", aria_labelledby: "next-heading",
            p { class: "sticker-label", "Next to earn" }
            button { class: "sticker-ring", r#type: "button", aria_haspopup: "dialog",
                aria_label: "View {item.title}, {units}", style: "--completion: {percent}%",
                onclick: move |_| selected.set(Some(index)),
                {artwork(item)}
                span { class: "sticker-lock", aria_hidden: "true",
                    svg { view_box: "0 0 24 24", width: "22", height: "22", fill: "none",
                        stroke: "currentColor", stroke_width: "2",
                        rect { x: "5", y: "10", width: "14", height: "11", rx: "2" }
                        path { d: "M8 10V7a4 4 0 0 1 8 0v3M12 14v3" }
                    }
                }
            }
            div {
                h2 { id: "next-heading", "{item.title}" }
                p { class: "sticker-units", "{units}" }
            }
            p { "{hint}" }
            {goal_link(item)}
        }
    }
}

fn details(item: &Definition, progress: &Progress, mut selected: Signal<Option<usize>>) -> Element {
    rsx! {
        SharedModal { aria_labelledby: "sticker-title", focus_selector: "#sticker-close",
            on_dismiss: move |_| selected.set(None),
            div { class: "modal-card sticker-detail", onclick: move |event| event.stop_propagation(),
                {artwork(item)}
                h2 { id: "sticker-title", "{item.title}" }
                p { {requirement(item)} }
                if let Some(date) = progress.unlocked_at.get(item.key) {
                    time { datetime: date.to_rfc3339(), "Earned {date.format(\"%B %-d, %Y\")}" }
                } else {
                    p { {goal_copy(item, progress).0} }
                    {goal_link(item)}
                }
                button { id: "sticker-close", r#type: "button", class: "btn btn-secondary touch-target",
                    onclick: move |_| selected.set(None), "Close" }
            }
        }
    }
}

#[cfg(test)]
mod tests {
    use super::*;
    use chrono::Utc;
    use noms::achievements::{ENTER_VILLAGE, GREETINGS};
    use std::rc::Rc;

    fn progress(recipes: u64, greetings: usize) -> Progress {
        let mut p = Progress::default();
        p.counts
            .insert(Metric::RecipesCreated.key().into(), recipes);
        p.discover(ENTER_VILLAGE, Utc::now());
        for key in &GREETINGS[..greetings] {
            p.discover(key, Utc::now());
        }
        p
    }

    #[test]
    fn prefers_largest_fraction_then_catalog_order_and_skips_earned() {
        let next = |p: Progress| next_goal(&p).map(|i| CATALOG[i].key);
        assert_eq!(next(Progress::default()), Some("welcome_to_the_village"));
        assert_eq!(next(progress(2, 3)), Some("three_recipes"));
        assert_eq!(next(progress(2, 4)), Some("meet_the_crew"));
        assert_eq!(next(progress(0, 5)), Some("first_recipe"));
        assert_eq!(next(progress(3, 5)), None);
    }

    #[derive(Clone, PartialEq, Routable)]
    enum TestRoute {
        #[route("/dashboard/stickers")]
        Probe {},
    }

    #[component]
    fn Probe() -> Element {
        let snapshot = use_context::<Option<Result<Progress, ()>>>();
        rsx! { BookContent { snapshot, retry: |_| {} } }
    }

    fn book_dom(snapshot: Option<Result<Progress, ()>>) -> VirtualDom {
        VirtualDom::new(|| {
            rsx! {
                dioxus::router::components::HistoryProvider {
                    history: |_| Rc::new(dioxus::history::MemoryHistory::with_initial_path(
                        Route::StickerBook {}.to_string()
                    )) as Rc<dyn History>,
                    Router::<TestRoute> {}
                }
            }
        })
        .with_root_context(snapshot)
    }

    fn render(snapshot: Option<Result<Progress, ()>>) -> String {
        let mut dom = book_dom(snapshot);
        dom.rebuild_in_place();
        dioxus_ssr::render(&dom)
    }

    #[test]
    fn direct_book_visit_uses_one_sign_in_sync_and_reopening_refreshes() {
        use crate::achievement_journal::{SyncStatus, SyncTrigger};
        use crate::auth::context::AuthContext;
        use futures_util::StreamExt;
        use uuid::Uuid;

        #[derive(Clone, PartialEq, Routable)]
        enum BookRoute {
            #[route("/dashboard/stickers")]
            LiveBook {},
        }

        #[component]
        fn LiveBook() -> Element {
            let (snapshot, retry) = use_book_progress();
            rsx! { BookContent { snapshot, retry } }
        }

        #[component]
        fn InitialPage() -> Element {
            crate::pages::use_dashboard_entry();
            let visible = use_context::<Signal<bool>>();
            rsx! { if visible() { Router::<BookRoute> {} } }
        }

        let owner = Uuid::nil();
        let mut dom = VirtualDom::new(|| {
            let owner = Uuid::nil();
            let auth = use_signal(move || AuthContext {
                current_user_id: Some(owner),
                is_authenticated: true,
                ..Default::default()
            });
            let progress = use_signal(Progress::default);
            let status = use_signal(move || SyncStatus::Loading(owner));
            let visible = use_signal(|| true);
            let mut requests = use_signal(Vec::<(Uuid, SyncTrigger)>::new);
            provide_context(auth);
            provide_context(progress);
            provide_context(status);
            provide_context(visible);
            provide_context(requests);
            let queue = use_coroutine(
                move |mut rx: UnboundedReceiver<(Uuid, SyncTrigger)>| async move {
                    while let Some(request) = rx.next().await {
                        requests.write().push(request);
                    }
                },
            );
            // Hold the sign-in response until the book has mounted.
            use_hook(move || queue.send((owner, SyncTrigger::SignIn)));
            rsx! {
                dioxus::router::components::HistoryProvider {
                    history: |_| Rc::new(dioxus::history::MemoryHistory::with_initial_path(
                        "/dashboard/stickers"
                    )) as Rc<dyn History>,
                    InitialPage {}
                }
            }
        });
        dom.rebuild_in_place();
        let settle = |dom: &mut VirtualDom| {
            dom.render_immediate(&mut dioxus_core::NoOpMutations);
            dom.render_immediate(&mut dioxus_core::NoOpMutations);
        };
        settle(&mut dom);
        let (mut status, mut saved, mut visible, requests) = dom.in_scope(ScopeId::APP, || {
            (
                consume_context::<Signal<SyncStatus>>(),
                consume_context::<Signal<Progress>>(),
                consume_context::<Signal<bool>>(),
                consume_context::<Signal<Vec<(Uuid, SyncTrigger)>>>(),
            )
        });
        assert!(matches!(requests.peek().as_slice(), [(id, SyncTrigger::SignIn)] if *id == owner));
        dom.in_runtime(|| {
            saved.set(progress(1, 0));
            status.write().finish(owner, true);
        });
        settle(&mut dom);
        let html = dioxus_ssr::render(&dom);
        assert!(html.contains("Licensed to Boil Water"), "{html}");
        assert_eq!(requests.peek().len(), 1);

        dom.in_runtime(|| visible.set(false));
        settle(&mut dom);
        dom.in_runtime(|| visible.set(true));
        settle(&mut dom);
        assert!(matches!(requests.peek().as_slice(),
            [(_, SyncTrigger::SignIn), (id, SyncTrigger::Refresh)] if *id == owner));
    }

    #[test]
    fn clicking_the_progress_ring_shows_the_locked_requirement() {
        use dioxus::html::{SerializedHtmlEventConverter, SerializedMouseData};
        set_event_converter(Box::new(SerializedHtmlEventConverter));
        let mut dom = book_dom(Some(Ok(progress(2, 5))));
        let id = dom
            .rebuild_to_vec()
            .edits
            .into_iter()
            .find_map(|edit| match edit {
                dioxus_core::Mutation::SetAttribute {
                    name: "aria-label",
                    value: dioxus_core::AttributeValue::Text(value),
                    id,
                    ..
                } if value.starts_with("View Certified Instant Ramen Chef") => Some(id),
                _ => None,
            })
            .expect("next sticker button");
        dom.runtime().handle_event(
            "click",
            Event::new(
                Rc::new(PlatformEventData::new(Box::new(
                    SerializedMouseData::default(),
                ))) as Rc<dyn std::any::Any>,
                true,
            ),
            id,
        );
        dom.render_immediate(&mut dioxus_core::NoOpMutations);
        let html = dioxus_ssr::render(&dom);
        let (_, dialog) = html.split_once("<dialog").expect("sticker details");
        assert!(dialog.contains("Publish 3 different recipes."));
        assert!(dialog.contains("2 of 3 recipes"));
    }

    #[test]
    fn sticker_book_is_a_private_dashboard_route() {
        use crate::auth::context::AuthContext;
        for signed_in in [false, true] {
            let mut dom = VirtualDom::new(|| {
                let signed_in = use_context::<bool>();
                let auth = use_signal(move || AuthContext {
                    is_authenticated: signed_in,
                    current_user_id: signed_in.then(uuid::Uuid::nil),
                    ..Default::default()
                });
                provide_context(auth);
                rsx! {
                    dioxus::router::components::HistoryProvider {
                        history: |_| Rc::new(dioxus::history::MemoryHistory::with_initial_path(
                            "/dashboard/stickers"
                        )) as Rc<dyn History>,
                        Router::<Route> {}
                    }
                }
            })
            .with_root_context(signed_in);
            dom.rebuild_in_place();
            let html = dioxus_ssr::render(&dom);
            assert_eq!(html.contains("Loading your stickers"), signed_in);
            assert_eq!(html.contains("Sign in to continue"), !signed_in);
        }
    }

    #[test]
    fn sticker_book_distinguishes_loading_errors_and_empty_accounts() {
        assert!(render(None).contains("Loading your stickers"));
        let failed = render(Some(Err(())));
        assert!(failed.contains("Retry"));
        assert!(!failed.contains("0 of 4 earned"));
        let empty = render(Some(Ok(Progress::default())));
        assert!(empty.contains("0 of 4 earned"));
        assert!(empty.contains("Welcome to the Village"));
        assert!(empty.contains("href=\"/about\""));
    }

    #[test]
    fn sticker_book_renders_real_units_actions_and_completion() {
        let recipes = render(Some(Ok(progress(2, 5))));
        assert!(recipes.contains("3 of 4 earned"));
        assert!(recipes.contains("2 of 3 recipes"));
        assert!(recipes.contains("href=\"/recipes/new\""));
        assert_eq!(recipes.matches("sticker-tile").count(), 3);
        let village = render(Some(Ok(progress(3, 4))));
        assert!(village.contains("4 of 5 mascots"));
        assert!(village.contains("href=\"/about\""));
        let complete = render(Some(Ok(progress(3, 5))));
        assert!(complete.contains("Book complete"));
        assert!(!complete.contains("Next to earn"));
        assert_eq!(complete.matches("sticker-tile").count(), 4);
    }
}
