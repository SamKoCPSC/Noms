use crate::components::base::{NavigationArtwork, PageIcon, PageIconKind};
use dioxus::prelude::*;

use crate::api::recipe::{list_my_recipes, list_recipe_drafts};
use crate::auth::context::use_auth;
use crate::components::base::{
    AddToCollectionDropdown, CollectionSidebar, EditedRecipeImage, EmptyState, LoadRecovery,
    LoadingSpinner, RecipeCard,
};
use crate::components::AuthRequired;
use crate::types::{RecipeDraftView, RecipeImage, RecipeListResponse};
use crate::Route;

pub(super) const DASHBOARD_CSS: Asset = asset!("/assets/dashboard.css");
const PAGE_SIZE: i64 = 12;

#[derive(Clone, Copy, PartialEq, Eq)]
pub(super) enum DashboardEntry {
    Drafts,
    StickerBook(uuid::Uuid),
}

type InitialEntry = std::rc::Rc<std::cell::Cell<Option<DashboardEntry>>>;

pub(super) fn take_dashboard_entry() -> Option<DashboardEntry> {
    try_consume_context::<InitialEntry>()?.take()
}

fn opens_drafts(url: &str) -> bool {
    url.split_once('#').is_some_and(|(path, fragment)| {
        path.split('?').next() == Some("/dashboard") && fragment == "dashboard-drafts"
    })
}

/// The initial router normalization can strip the fragment. Capture the
/// destination once, before mounting the router, and consume it on entry.
pub(crate) fn use_dashboard_entry() {
    use_context_provider(|| {
        #[cfg(target_arch = "wasm32")]
        let url = web_sys::window()
            .map(|window| {
                let location = window.location();
                location.pathname().unwrap_or_default() + &location.hash().unwrap_or_default()
            })
            .unwrap_or_default();
        #[cfg(not(target_arch = "wasm32"))]
        let url = history().current_route();
        let entry = if opens_drafts(&url) {
            Some(DashboardEntry::Drafts)
        } else if matches!(url.parse::<Route>(), Ok(Route::StickerBook {})) {
            // Only the initial signed-in visit is covered by the startup sync.
            let auth = consume_context::<Signal<crate::auth::context::AuthContext>>();
            let auth = auth.peek();
            auth.current_user_id
                .filter(|_| auth.is_authenticated)
                .map(DashboardEntry::StickerBook)
        } else {
            None
        };
        InitialEntry::new(std::cell::Cell::new(entry))
    });
}

fn draft_card_image(images: &[RecipeImage]) -> Option<RecipeImage> {
    images.first().cloned()
}

/// The existing API returns one page, so describe the visible range rather
/// than implying that advancing appends records.
fn page_range(offset: i64, count: usize) -> Option<(i64, i64)> {
    (count > 0).then_some((offset + 1, offset + count as i64))
}

#[component]
pub fn Dashboard() -> Element {
    rsx! {
        document::Link { rel: "stylesheet", href: DASHBOARD_CSS }
        AuthRequired { DashboardWorkspace {} }
    }
}

#[component]
pub(super) fn DashboardSidebar(
    stickers: bool,
    draft_count: Option<usize>,
    on_drafts: Option<EventHandler<()>>,
) -> Element {
    let auth = use_auth();
    rsx! {
        aside { class: "dashboard-sidebar neumo-card", aria_label: "Workspace",
            p { class: "dashboard-eyebrow navigation-artwork-label", NavigationArtwork {} span { "Workspace" } }
            nav { class: "dashboard-workspace-nav", aria_label: "Dashboard sections",
                a { href: if stickers { "/dashboard#workspace-overview" } else { "#workspace-overview" }, NavigationArtwork { kind: Some(PageIconKind::Dashboard) } span { "Overview" } }
                a { href: if stickers { "/dashboard#dashboard-library" } else { "#dashboard-library" },
                    class: if !stickers { "dashboard-nav-current" },
                    NavigationArtwork {} span { "All recipes" }
                }
                a { href: if stickers { "/dashboard#dashboard-drafts" } else { "#dashboard-drafts" },
                    onclick: move |_| { if let Some(handler) = on_drafts { handler.call(()); } },
                    NavigationArtwork { kind: Some(PageIconKind::Editor) } span { "Drafts" }
                    if let Some(count) = draft_count { span { class: "dashboard-nav-count", "{count}" } }
                }
                Link { to: Route::StickerBook {}, active_class: "dashboard-nav-current",
                    NavigationArtwork { kind: Some(PageIconKind::Collections) } span { "Sticker book" }
                }
                Link { to: Route::RecipeImport {}, NavigationArtwork { kind: Some(PageIconKind::Editor) } span { "Import Recipe" } }
            }
            div { class: "dashboard-collections",
                h2 { class: "dashboard-eyebrow navigation-artwork-label", NavigationArtwork { kind: Some(PageIconKind::Collections) } span { "Collections" } }
                CollectionSidebar { embedded: true }
                Link { to: Route::CollectionList {}, class: "dashboard-sidebar-link", "Browse all collections →" }
                Link { to: Route::CollectionNew { parent: None }, class: "dashboard-sidebar-link", "+ New collection" }
            }
            nav { class: "dashboard-account-nav", aria_label: "Your account",
                if let Some(user) = &auth.current_user {
                    Link { to: Route::UserProfile { username: user.username.clone() }, NavigationArtwork { kind: Some(PageIconKind::Profile) } span { "My profile" } }
                }
                Link { to: Route::SettingsProfile {}, NavigationArtwork { kind: Some(PageIconKind::Settings) } span { "Settings" } }
            }
        }
    }
}

#[component]
fn DashboardWorkspace() -> Element {
    let offset = use_signal(|| 0i64);
    let recipes = use_resource(move || {
        let off = offset();
        async move { list_my_recipes(off, PAGE_SIZE).await }
    });
    let drafts = use_resource(list_recipe_drafts);
    rsx! { DashboardContent { offset, recipes, drafts } }
}

#[component]
fn DashboardContent(
    mut offset: Signal<i64>,
    mut recipes: Resource<Result<RecipeListResponse, ServerFnError>>,
    mut drafts: Resource<Result<Vec<RecipeDraftView>, ServerFnError>>,
) -> Element {
    let mut mobile_library = use_signal(|| "recipes");
    let mut grid_view = use_signal(|| false);
    let mut show_all_drafts = use_signal(|| false);
    let open_drafts = use_callback(move |()| {
        mobile_library.set("drafts");
        show_all_drafts.set(true);
    });
    // Fragments aren't sent to the server. Apply the browser's destination
    // after hydration, before or after the draft list finishes loading.
    let route = router().full_route_string();
    use_effect(use_reactive(&route, move |path| {
        let initial = take_dashboard_entry() == Some(DashboardEntry::Drafts);
        if initial || opens_drafts(&path) {
            open_drafts.call(());
        }
    }));
    // Subscribe to pending transitions, rather than only peeking, so retries
    // visibly claim their controls before the response is available.
    let pending = *recipes.state().read() == UseResourceState::Pending;
    let drafts_pending = *drafts.state().read() == UseResourceState::Pending;
    let recipes_result: Option<Result<RecipeListResponse, ServerFnError>> = recipes.read().clone();
    let drafts_result: Option<Result<Vec<RecipeDraftView>, ServerFnError>> = drafts.read().clone();
    let draft_list = drafts_result
        .as_ref()
        .and_then(|result| result.as_ref().ok());
    let response = recipes_result
        .as_ref()
        .and_then(|result| result.as_ref().ok());
    let error = recipes_result
        .as_ref()
        .and_then(|result| result.as_ref().err());
    let current_offset = offset();

    rsx! {
        div { class: "container dashboard-workspace", id: "workspace-overview", "data-mobile-library": mobile_library(),
            DashboardSidebar {
                stickers: false, draft_count: draft_list.map(Vec::len),
                on_drafts: open_drafts,
            }
            section { class: "dashboard-content", aria_label: "Recipe workspace",
                header { class: "dashboard-heading",
                    div {
                        p { class: "dashboard-breadcrumb", "Dashboard / All recipes" }
                        h1 { class: "brand-title", PageIcon { kind: PageIconKind::Dashboard } span { "My recipes" } }
                        p { class: "dashboard-summary",
                            if let Some(resp) = response { "{resp.total_count} saved recipes" } else { "Your recipe library" }
                            if let Some(items) = draft_list { " · {items.len()} private drafts" }
                        }
                    }
                    Link { to: Route::RecipeNew {}, class: "btn btn-primary touch-target", "+ New recipe" }
                    crate::components::mobile::MobileCreateButton {}
                }
                nav { class: "mobile-library-tabs", aria_label: "Library sections",
                    button { r#type: "button", aria_pressed: mobile_library() == "recipes", onclick: move |_| mobile_library.set("recipes"), "Recipes" }
                    Link { to: Route::CollectionList {}, "Collections" }
                    button { r#type: "button", aria_pressed: mobile_library() == "drafts", onclick: move |_| open_drafts.call(()), "Drafts" }
                    Link { to: Route::StickerBook {}, "Stickers" }
                }
                section { class: "dashboard-drafts neumo-card", id: "dashboard-drafts", aria_label: "Continue editing",
                    div { class: "dashboard-section-heading",
                        h2 { "Continue editing" }
                        if let Some(items) = draft_list {
                            if items.len() > 2 {
                                button { r#type: "button", class: "btn btn-ghost touch-target",
                                    aria_expanded: show_all_drafts(), aria_controls: "dashboard-draft-list",
                                    onclick: move |_| { let expanded = show_all_drafts(); show_all_drafts.set(!expanded); },
                                    if show_all_drafts() { "Show recent drafts" } else { "View all drafts →" }
                                }
                            }
                        }
                    }
                    if let Some(Err(_)) = &drafts_result {
                        div { class: "dashboard-error",
                            LoadRecovery {
                                pending: drafts_pending,
                                message: "Your drafts couldn’t be loaded. Try again to continue editing.",
                                retry_label: "Retry drafts",
                                onretry: move |_| { if !drafts.pending() { drafts.restart(); } },
                            }
                        }
                    } else if drafts_pending {
                        p { role: "status", "Loading drafts…" }
                    } else if let Some(items) = draft_list {
                        if items.is_empty() {
                            p { class: "dashboard-muted", "No drafts in progress. New recipes will appear here as you work." }
                        } else {
                            div { class: "dashboard-draft-list", id: "dashboard-draft-list",
                                for draft in items.iter().take(if show_all_drafts() { items.len() } else { 2 }) {
                                    Link { key: "{draft.id}", class: "dashboard-draft", to: Route::RecipeDraftEdit { id: draft.id.to_string() },
                                        DashboardThumbnail { image: draft_card_image(&draft.editor.images), title: draft.editor.title.clone() }
                                        div { class: "dashboard-draft-copy",
                                            h3 { if draft.editor.title.trim().is_empty() { "Untitled recipe" } else { "{draft.editor.title}" } }
                                            p { "Revision {draft.revision} · Private draft" }
                                            if let Some(source) = &draft.forked_from_title { p { "Forked from {source}" } }
                                        }
                                        span { class: "dashboard-draft-arrow", aria_hidden: true, "→" }
                                    }
                                }
                            }
                        }
                    }
                }
                section { class: "dashboard-library", id: "dashboard-library", aria_label: "Saved recipes",
                    div { class: "dashboard-toolbar neumo-card",
                        div { h2 { "Your library" } p { class: "dashboard-muted", "Saved recipes and their sharing settings" } }
                        div { class: "dashboard-toolbar-actions",
                            Link { to: Route::Search { query: crate::search_url::SearchRouteQuery::from("scope=recipes&vis=mine") }, class: "btn btn-secondary touch-target", "Search my recipes" }
                            div { class: "dashboard-view-switch", role: "group", aria_label: "Recipe display",
                                button { r#type: "button", aria_pressed: !grid_view(), class: if !grid_view() { "is-selected" } else { "" }, onclick: move |_| grid_view.set(false), "List" }
                                button { r#type: "button", aria_pressed: grid_view(), class: if grid_view() { "is-selected" } else { "" }, onclick: move |_| grid_view.set(true), "Grid" }
                            }
                        }
                    }
                    if error.is_some() {
                        div { class: "dashboard-error neumo-card",
                            h2 { "We couldn’t load your recipes" }
                            LoadRecovery {
                                pending,
                                message: "Try again to return to your library.",
                                retry_label: "Retry recipes",
                                onretry: move |_| { if !recipes.pending() { recipes.restart(); } },
                            }
                            if current_offset > 0 {
                                button { r#type: "button", class: "btn btn-ghost touch-target", aria_disabled: pending,
                                    onclick: move |_| { if !recipes.pending() { offset.set((current_offset - PAGE_SIZE).max(0)); } }, "Previous page" }
                            }
                        }
                    } else if pending {
                        div { class: "dashboard-loading neumo-card", role: "status", LoadingSpinner {} span { "Loading your recipes…" } }
                    } else if let Some(resp) = response {
                        if resp.recipes.is_empty() {
                            div { class: "dashboard-empty neumo-card",
                                EmptyState { icon: rsx! { "▤" },
                                    title: if current_offset == 0 { "No saved recipes yet" } else { "No recipes on this page" },
                                    description: if current_offset == 0 { "Create a recipe or continue one of your drafts to grow your library." } else { "Your library may have changed. Return to the first page to see your recipes." },
                                    action: rsx! {
                                        if current_offset == 0 { Link { to: Route::RecipeNew {}, class: "btn btn-primary touch-target", "Create a recipe" } }
                                        else { button { class: "btn btn-secondary touch-target", onclick: move |_| offset.set(0), "Back to first page" } }
                                    }
                                }
                            }
                        } else {
                            if grid_view() {
                                div { class: "dashboard-recipe-grid",
                                    for recipe in &resp.recipes {
                                        article { key: "{recipe.id}", class: "dashboard-grid-item",
                                            RecipeCard { recipe: recipe.clone(), framed: true }
                                            div { class: "dashboard-grid-actions",
                                                span { class: "dashboard-visibility", "{recipe.visibility}" }
                                                Link { to: Route::RecipeEdit { id: recipe.id.to_string() }, class: "btn btn-ghost touch-target", aria_label: "Edit {recipe.title}", "Edit" }
                                            }
                                        }
                                    }
                                }
                            } else {
                                div { class: "dashboard-table-panel neumo-card",
                                    table { class: "dashboard-table",
                                        caption { class: "sr-only", "Your saved recipes, sharing settings and editing actions" }
                                        thead { tr { th { scope: "col", "Recipe" } th { scope: "col", "Status" } th { scope: "col", "Visibility" } th { scope: "col", "Updated" } th { scope: "col", "Actions" } } }
                                        tbody {
                                            for recipe in &resp.recipes {
                                                tr { key: "{recipe.id}",
                                                    th { scope: "row",
                                                        Link { class: "dashboard-recipe-link", to: Route::RecipeDetail { id: recipe.id.to_string() },
                                                            DashboardThumbnail { image: recipe.images.first().cloned(), title: recipe.title.clone() }
                                                            div { class: "dashboard-recipe-copy", strong { "{recipe.title}" } p { {recipe.description.as_deref().unwrap_or("No description")} } }
                                                        }
                                                    }
                                                    td { "data-label": "Status", span { class: "dashboard-status", "Published" } }
                                                    td { "data-label": "Visibility", span { class: "dashboard-visibility", "{recipe.visibility}" } }
                                                    td { "data-label": "Updated", time { datetime: recipe.updated_at.to_rfc3339(), {recipe.updated_at.format("%d %b %Y").to_string()} } }
                                                    td { class: "dashboard-row-actions",
                                                        Link { to: Route::RecipeEdit { id: recipe.id.to_string() }, class: "btn btn-ghost touch-target", aria_label: "Edit {recipe.title}", "Edit" }
                                                        AddToCollectionDropdown { recipe_id: recipe.id.to_string(), recipe_title: recipe.title.clone() }
                                                    }
                                                }
                                            }
                                        }
                                    }
                                }
                            }
                        }
                    }
                    // Keep pagination mounted while a request runs so keyboard focus
                    // is not discarded when the recipe list is replaced.
                    footer { class: "dashboard-pagination",
                            p { role: "status",
                                if pending { "Loading page…" }
                                else if let Some(resp) = response {
                                    if let Some((first, last)) = page_range(current_offset, resp.recipes.len()) { "Showing {first}–{last} of {resp.total_count} saved recipes" }
                                }
                            }
                            div {
                                button { r#type: "button", class: "btn btn-secondary touch-target", aria_disabled: pending || current_offset == 0,
                                    onclick: move |_| { if !pending && current_offset > 0 { offset.set((current_offset - PAGE_SIZE).max(0)); } }, "Previous" }
                                button { r#type: "button", class: "btn btn-secondary touch-target", aria_disabled: pending || !response.is_some_and(|resp| resp.has_more),
                                    onclick: move |_| { if !pending && recipes.read().as_ref().is_some_and(|result| result.as_ref().is_ok_and(|resp| resp.has_more)) { offset.set(current_offset + PAGE_SIZE); } }, "Next" }
                            }
                    }
                }
            }
        }
    }
}

#[component]
fn DashboardThumbnail(image: Option<RecipeImage>, title: String) -> Element {
    let mut failed = use_signal(|| false);
    rsx! {
        div { class: "dashboard-thumbnail",
            if let Some(image) = image.filter(|_| !failed()) {
                EditedRecipeImage { image, class: "dashboard-thumbnail-image", alt: title, prefer_thumbnail: true, on_error: move |_| failed.set(true) }
            } else { span { aria_hidden: true, "▤" } }
        }
    }
}

#[cfg(test)]
mod tests {
    use super::{draft_card_image, page_range};
    use crate::types::{RecipeImage, RecipeImageEdit};

    #[test]
    fn draft_thumbnail_preserves_the_first_images_edit_metadata() {
        let first = RecipeImage::new(
            "https://example.test/first.webp".into(),
            Some("https://example.test/thumb.webp".into()),
            RecipeImageEdit::default_rect_16x9(),
        );
        let second = RecipeImage::new(
            "https://example.test/second.webp".into(),
            None,
            RecipeImageEdit::default_rect_16x9(),
        );
        assert_eq!(draft_card_image(&[first.clone(), second]), Some(first));
        assert_eq!(draft_card_image(&[]), None);
    }

    #[test]
    fn page_ranges_describe_the_visible_page_and_never_claim_an_empty_row() {
        assert_eq!(page_range(0, 12), Some((1, 12)));
        assert_eq!(page_range(12, 3), Some((13, 15)));
        assert_eq!(page_range(12, 0), None);
    }
}

#[cfg(test)]
mod collection_sidebar_integration_tests {
    #[test]
    fn dashboard_load_retries_subscribe_to_pending_and_guard_each_resource() {
        let source = include_str!("dashboard.rs")
            .split("#[cfg(test)]")
            .next()
            .unwrap();
        assert!(source.contains("recipes.state().read()"));
        assert!(source.contains("drafts.state().read()"));
        assert!(source.contains("if !recipes.pending()"));
        assert!(source.contains("if !drafts.pending()"));
    }

    #[test]
    fn dashboard_composes_collections_without_replacing_drafts_or_recipe_pagination() {
        let source = include_str!("dashboard.rs");
        assert!(source.contains("CollectionSidebar"));
        assert!(source.contains("list_recipe_drafts"));
        assert!(source.contains("resp.has_more"));
    }
}

#[cfg(all(test, feature = "server"))]
mod draft_navigation_tests {
    use super::*;
    use crate::{auth::context::AuthContext, pages::StickerBook};
    use std::rc::Rc;

    #[derive(Clone, PartialEq, Routable)]
    enum TestRoute {
        #[route("/dashboard/stickers")]
        StickerBook {},
        #[route("/dashboard")]
        DraftsFixture {},
    }

    #[component]
    fn DraftsFixture() -> Element {
        let offset = use_signal(|| 0);
        let recipes = use_resource(|| async {
            Ok(RecipeListResponse {
                recipes: vec![],
                total_count: 0,
                has_more: false,
            })
        });
        let drafts = use_resource(|| async {
            Ok((1..=4)
                .map(|n| RecipeDraftView {
                    id: uuid::Uuid::from_u128(n),
                    editor: crate::types::RecipeEditorState {
                        title: format!("Draft {n}"),
                        ..Default::default()
                    },
                    revision: 1,
                    import_images: vec![],
                    recipe_id: None,
                    base_version_number: None,
                    forked_from_recipe_id: None,
                    forked_from_version_number: None,
                    forked_from_title: None,
                    fork_message: None,
                    created_at: chrono::DateTime::UNIX_EPOCH,
                    updated_at: chrono::DateTime::UNIX_EPOCH,
                })
                .collect())
        });
        rsx! { DashboardContent { offset, recipes, drafts } }
    }

    #[component]
    fn FixtureRouter() -> Element {
        use_dashboard_entry();
        rsx! { Router::<TestRoute> {} }
    }

    fn render(path: &str) -> String {
        let mut dom = VirtualDom::new(|| {
            let path = use_context::<String>();
            let auth = use_signal(|| AuthContext {
                is_authenticated: true,
                current_user_id: Some(uuid::Uuid::nil()),
                ..Default::default()
            });
            provide_context(auth);
            rsx! {
                dioxus::router::components::HistoryProvider {
                    history: move |_| Rc::new(dioxus::history::MemoryHistory::with_initial_path(
                        path.clone()
                    )) as Rc<dyn History>,
                    FixtureRouter {}
                }
            }
        })
        .with_root_context(path.to_string());
        dom.rebuild_in_place();
        dom.render_immediate(&mut dioxus_core::NoOpMutations);
        dom.render_immediate(&mut dioxus_core::NoOpMutations);
        dioxus_ssr::render(&dom)
    }

    #[test]
    fn sticker_book_drafts_links_select_the_mobile_tab_and_expand_all_drafts_on_entry() {
        let stickers = render("/dashboard/stickers");
        let target = "/dashboard#dashboard-drafts";
        for nav in ["dashboard-workspace-nav", "mobile-library-tabs"] {
            let (_, after) = stickers.split_once(&format!("class=\"{nav}\"")).unwrap();
            let (links, _) = after.split_once("</nav>").unwrap();
            assert!(links.contains(&format!("href=\"{target}\"")), "{links}");
        }

        let html = render(target);
        assert!(html.contains("data-mobile-library=\"drafts\""), "{html}");
        assert!(html.contains("aria-pressed=true>Drafts</button>"), "{html}");
        assert!(html.contains("Show recent drafts"));
        assert_eq!(html.matches("class=\"dashboard-draft\"").count(), 4);
        let normal = render("/dashboard");
        assert!(normal.contains("data-mobile-library=\"recipes\""));
        assert_eq!(normal.matches("class=\"dashboard-draft\"").count(), 2);
    }
}
