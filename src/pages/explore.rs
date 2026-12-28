//! Explore page — public recipe discovery.
//!
//! Displays a paginated grid of public recipes with server-side substring search
//! filtering and community tag labels. No authentication required.

use crate::components::base::{PageIcon, PageIconKind};
use dioxus::prelude::*;

use crate::api::recipe::{get_public_recipe_tags, get_public_recipes};
use crate::components::base::{Button, ButtonVariant, EmptyState, LoadingSpinner, RecipeCard};
use crate::types::RecipeCardSummary;

const PAGE_SIZE: i64 = 12;

fn next_page_offset(offset: i64, loading: bool, has_more: bool, has_error: bool) -> Option<i64> {
    if loading || !has_more || has_error {
        None
    } else {
        offset.checked_add(PAGE_SIZE)
    }
}

#[derive(Debug, Clone, Copy, PartialEq, Eq)]
enum ExplorePaginationAction {
    LoadMore,
    Retry,
}

fn pagination_action(
    loading: bool,
    has_more: bool,
    has_error: bool,
) -> Option<ExplorePaginationAction> {
    if loading {
        None
    } else if has_error {
        Some(ExplorePaginationAction::Retry)
    } else if has_more {
        Some(ExplorePaginationAction::LoadMore)
    } else {
        None
    }
}

#[component]
fn ExplorePagination(
    loading: bool,
    has_more: bool,
    has_error: bool,
    onloadmore: EventHandler<()>,
    onretry: EventHandler<()>,
) -> Element {
    let action = pagination_action(loading, has_more, has_error);
    let label = if loading {
        "Loading recipes…"
    } else if has_error {
        "Retry"
    } else if has_more {
        "Load more"
    } else {
        "All recipes loaded"
    };
    // Keep one focusable node across pending, failed and completed pages.
    // aria-disabled preserves keyboard focus; both this action and the parent
    // handler guard requests rather than relying on visual disabled styling.
    rsx! { div { class: "load-more",
        button { r#type: "button", class: "btn btn-secondary touch-target",
            aria_disabled: action.is_none(),
            onclick: move |_| match action {
                Some(ExplorePaginationAction::LoadMore) => onloadmore.call(()),
                Some(ExplorePaginationAction::Retry) => onretry.call(()),
                None => {},
            },
            "{label}"
        }
    } }
}

/// Read the native landing search's query on both SSR and hydration. Keep each
/// form value encoded until parsing so literal +, &, and # survive unchanged.
fn initial_search_query() -> String {
    #[cfg(target_arch = "wasm32")]
    let query = web_sys::window()
        .and_then(|window| window.location().search().ok())
        .unwrap_or_default();
    #[cfg(not(target_arch = "wasm32"))]
    let query = dioxus_fullstack::FullstackContext::current()
        .and_then(|context| context.parts_mut().uri.query().map(str::to_owned))
        .unwrap_or_default();
    parse_public_search_query(&query)
}

fn parse_public_search_query(query: &str) -> String {
    url::form_urlencoded::parse(query.trim_start_matches('?').as_bytes())
        .find(|(name, _)| name == "q")
        .map(|(_, value)| value.trim().to_string())
        .unwrap_or_default()
}

/// Public recipe discovery page with server-side search.
#[component]
pub fn Explore() -> Element {
    // ── Signal state ─────────────────────────────────────────────────────
    let mut search_query = use_signal(initial_search_query);
    let mut offset = use_signal(|| 0i64);
    let has_more = use_signal(|| true);
    let loaded_recipes = use_signal(Vec::<RecipeCardSummary>::new);
    let tags = use_signal(Vec::<String>::new);
    let mut is_loading = use_signal(|| true);
    let error = use_signal(|| Option::<String>::None);
    let mut request_generation = use_signal(|| 0u64);
    let mut retry_generation = use_signal(|| 0u64);

    // ── Fetch tags on mount ──────────────────────────────────────────────
    use_hook(move || {
        let mut tag_signal = tags;
        spawn(async move {
            match get_public_recipe_tags().await {
                Ok(tag_list) => tag_signal.set(tag_list),
                Err(e) => {
                    tracing::warn!(error = ?e, "Failed to fetch public tags");
                }
            }
        });
    });

    // Search the complete description on the server, not the bounded card excerpt.
    use_effect(move || {
        let off = offset();
        let query = search_query();
        let _retry = retry_generation();
        let generation = *request_generation.peek() + 1;
        request_generation.set(generation);
        let mut recipes = loaded_recipes;
        let mut more = has_more;
        let mut loading = is_loading;
        let mut err = error;
        loading.set(true);
        err.set(None);

        spawn(async move {
            #[cfg(target_arch = "wasm32")]
            if !query.is_empty() {
                gloo_timers::future::TimeoutFuture::new(180).await;
            }
            if *request_generation.peek() != generation {
                return;
            }
            let response = get_public_recipes(off, PAGE_SIZE, query).await;
            // A previous search or page must never overwrite the newest result.
            if *request_generation.peek() != generation {
                return;
            }
            match response {
                Ok(resp) => {
                    let new_count = resp.recipes.len();
                    let mut current = if off == 0 {
                        Vec::new()
                    } else {
                        recipes.peek().clone()
                    };
                    current.extend(resp.recipes);
                    recipes.set(current);
                    more.set(resp.has_more);
                    if new_count == 0 && off > 0 {
                        more.set(false);
                    }
                }
                Err(e) => {
                    err.set(Some(e.to_string()));
                }
            }
            loading.set(false);
        });
    });

    let filtered_recipes = loaded_recipes.read().clone();

    // ── Handlers ─────────────────────────────────────────────────────────
    let on_search = move |value: String| {
        if value == *search_query.peek() {
            return;
        }
        // Invalidate an in-flight response immediately, before the effect reruns.
        let generation = *request_generation.peek() + 1;
        request_generation.set(generation);
        let mut recipes = loaded_recipes;
        recipes.set(Vec::new());
        is_loading.set(true);
        offset.set(0);
        search_query.set(value);
    };

    let on_load_more = move |_: ()| {
        if let Some(next) = next_page_offset(offset(), is_loading(), has_more(), error().is_some())
        {
            // Claim the request synchronously so rapid clicks cannot skip a page.
            is_loading.set(true);
            offset.set(next);
        }
    };
    let mut on_retry = move |_: ()| {
        if !is_loading() {
            is_loading.set(true);
            // Retry the failed offset, rather than moving past its results.
            let next = *retry_generation.peek() + 1;
            retry_generation.set(next);
        }
    };

    // ── Derived state for rendering ──────────────────────────────────────
    let is_loading_initial = is_loading() && loaded_recipes.read().is_empty();
    let has_error = error().is_some();
    let tags_list = tags.read().clone();

    // Empty state messages (computed outside rsx! for compatibility)
    let empty_title = if search_query.read().is_empty() {
        "No recipes yet".to_string()
    } else {
        "No recipes found".to_string()
    };
    let empty_description = if search_query.read().is_empty() {
        "Public recipes will appear here as users share them with the community.".to_string()
    } else {
        "Try a different search term.".to_string()
    };

    rsx! {
        div { class: "container explore-page",
            header { class: "explore-heading",
                div { class: "explore-heading__copy",
                    h1 { class: "brand-title", PageIcon { kind: PageIconKind::Explore } span { "Explore" } }
                    p { class: "explore-intro", "Public recipes from the community." }
                }
                div { class: "explore-tools",
                    div { class: "explore-search", "data-autocomplete-anchor": "true",
                        label { class: "explore-visually-hidden", r#for: "explore-query", "Search public recipes" }
                        svg { class: "explore-search__icon", view_box: "0 0 24 24", width: "20", height: "20", fill: "none", stroke: "currentColor", stroke_width: "1.8", stroke_linecap: "round", "aria-hidden": "true",
                            circle { cx: "11", cy: "11", r: "7" }
                            path { d: "m16 16 4 4" }
                        }
                        crate::components::recipe_title_autocomplete::RecipeTitleAutocomplete {
                            id: "explore-query",
                            input_class: "input input--shared", public_only: true,
                            accessible_name: "Search public recipes",
                            value: search_query(),
                            placeholder: "Search recipes…",
                            oninput: on_search,
                            onsubmit: on_search,
                        }
                    }
                    if !tags_list.is_empty() {
                        div { class: "explore-tags", role: "group", aria_label: "Community tags", tabindex: "0",
                            for tag in tags_list {
                                span { key: "{tag}", class: "explore-tag", "{tag}" }
                            }
                        }
                    }
                }
            }

            // ── Loading state (initial load) ───────────────────────────────
            if is_loading_initial {
                div {
                    class: "explore-status",
                    role: "status",
                    LoadingSpinner {}
                    "Loading recipes…"
                }
            }

            // ── Error state ────────────────────────────────────────────────
            if has_error && !is_loading() {
                div {
                    class: "explore-status explore-status--error",
                    role: "alert",
                    p { "We couldn’t load recipes. Please try again." }
                    if filtered_recipes.is_empty() {
                        Button { variant: ButtonVariant::Secondary, onclick: move |_| on_retry(()), "Retry" }
                    }
                }
            }

            // ── Recipe grid ────────────────────────────────────────────────
            if !is_loading_initial {
                if filtered_recipes.is_empty() && !has_error {
                    // Empty state: no recipes match or no recipes at all
                    EmptyState {
                        icon: rsx! { PageIcon { kind: PageIconKind::Search } },
                        title: empty_title,
                        description: empty_description,
                    }
                } else if !filtered_recipes.is_empty() {
                    p { class: "explore-results explore-visually-hidden", role: "status", "{filtered_recipes.len()} recipes loaded" }
                    div {
                        class: "explore-grid",
                        for recipe in &filtered_recipes {
                            RecipeCard { key: "{recipe.id}", recipe: recipe.clone(), framed: true }
                        }
                    }
                }
            }
            if !filtered_recipes.is_empty() {
                ExplorePagination {
                    loading: is_loading(), has_more: has_more(), has_error,
                    onloadmore: on_load_more, onretry: on_retry,
                }
            }
        }
    }
}

#[cfg(test)]
mod public_search_query_tests {
    use super::parse_public_search_query;

    #[test]
    fn native_form_query_preserves_food_names_and_encoded_delimiters() {
        assert_eq!(
            parse_public_search_query("?q=+chili+garlic+noodles+"),
            "chili garlic noodles"
        );
        assert_eq!(
            parse_public_search_query("q=fish+%26+chips+%2B+lime+%231"),
            "fish & chips + lime #1"
        );
        assert_eq!(parse_public_search_query("q=%E9%9D%A2%E6%9D%A1"), "面条");
    }

    #[test]
    fn empty_query_browses_all_public_recipes() {
        assert_eq!(parse_public_search_query(""), "");
        assert_eq!(parse_public_search_query("q=+++"), "");
        assert_eq!(parse_public_search_query("other=ramen"), "");
        assert_eq!(parse_public_search_query("q=ramen&q=burger"), "ramen");
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn explore_pagination_actions_respect_pending_error_and_completion() {
        for has_more in [false, true] {
            for has_error in [false, true] {
                assert_eq!(pagination_action(true, has_more, has_error), None);
            }
        }
        assert_eq!(
            pagination_action(false, true, false),
            Some(ExplorePaginationAction::LoadMore)
        );
        assert_eq!(
            pagination_action(false, true, true),
            Some(ExplorePaginationAction::Retry)
        );
        assert_eq!(
            pagination_action(false, false, true),
            Some(ExplorePaginationAction::Retry)
        );
        assert_eq!(pagination_action(false, false, false), None);
    }

    #[component]
    fn PaginationTestRoot(loading: bool, has_more: bool, has_error: bool) -> Element {
        rsx! { ExplorePagination { loading, has_more, has_error, onloadmore: |_| {}, onretry: |_| {} } }
    }

    #[test]
    fn explore_pagination_retains_a_focusable_control_in_every_state() {
        for (loading, has_more, has_error, label, blocked) in [
            (false, true, false, "Load more", false),
            (true, true, false, "Loading recipes…", true),
            (false, true, true, "Retry", false),
            (false, false, false, "All recipes loaded", true),
        ] {
            let mut dom = VirtualDom::new_with_props(
                PaginationTestRoot,
                PaginationTestRootProps {
                    loading,
                    has_more,
                    has_error,
                },
            );
            dom.rebuild_in_place();
            let html = dioxus_ssr::render(&dom);
            assert_eq!(html.matches("<button").count(), 1, "{html}");
            assert!(html.contains(label), "{html}");
            assert!(html.contains("touch-target"), "{html}");
            assert!(!html.contains(" disabled"), "{html}");
            assert!(html.contains(&format!("aria-disabled={blocked}")), "{html}");
        }
    }

    #[test]
    fn pagination_advances_only_when_ready_and_never_skips_a_failed_page() {
        assert_eq!(next_page_offset(0, false, true, false), Some(12));
        assert_eq!(next_page_offset(12, false, true, false), Some(24));
        assert_eq!(next_page_offset(12, true, true, false), None);
        assert_eq!(next_page_offset(12, false, true, true), None);
        assert_eq!(next_page_offset(12, false, false, false), None);
        assert_eq!(next_page_offset(i64::MAX, false, true, false), None);
    }

    #[test]
    fn explore_uses_framed_cards_and_honest_accessible_states() {
        let source = include_str!("explore.rs")
            .split("#[cfg(test)]")
            .next()
            .unwrap();
        assert!(source.contains("framed: true"));
        assert!(source.contains("key: \"{recipe.id}\""));
        assert!(source.contains("accessible_name: \"Search public recipes\""));
        assert!(source.contains("retry_generation()"));
        assert!(source.contains("\"Retry\""));
        assert!(!source.contains("selected_tag"));
        assert!(!source.contains("TagChip"));
        assert!(source.contains("role: \"alert\""));
    }

    #[test]
    fn framed_cards_are_opt_in_with_container_driven_columns() {
        let card = include_str!("../components/base/recipe_card.rs");
        assert!(card.contains("pub framed: bool"));
        assert!(card.contains("if framed"));
        assert!(card.contains("Route::UserProfile"));
        let css = include_str!("../../assets/main.css");
        assert!(css.contains("repeat(auto-fill, minmax(min(100%, 260px), 1fr))"));
        assert!(css.contains(".recipe-card--framed"));
    }

    #[test]
    fn pagination_fetch_reads_the_current_offset_reactively() {
        let source = include_str!("explore.rs");
        let pagination_fetch = source
            .split("use_effect(move || {")
            .nth(1)
            .expect("pagination fetch section")
            .split("let filtered_recipes =")
            .next()
            .expect("pagination fetch body");

        assert!(pagination_fetch.contains("let off = offset();"));
        assert!(pagination_fetch.contains("let query = search_query();"));
        assert!(!pagination_fetch.contains("let current_offset = offset();"));
    }
}
