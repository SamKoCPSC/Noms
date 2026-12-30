//! Single recipe detail page.
//!
//! Fetches recipe data and tags via server functions, renders typed vectors
//! of ingredients, steps (with recursive sub-steps), and equipment directly.
//!
//! Publicly accessible: tries `get_public_recipe` first (no auth needed),
//! falls back to authenticated `get_recipe` for private/unlisted recipes.

use crate::components::base::{ClockIcon, FlameIcon, PageIcon, PageIconKind, UtensilsIcon};
use crate::portions::{ingredient_splits, IngredientSplits};
use crate::recipe_flow::{build_step_label, input_label, numbered_steps};
use chrono::{DateTime, Utc};
use dioxus::prelude::*;
use std::collections::VecDeque;

use crate::api::recipe::{
    compare_recipe_versions_api, delete_recipe, fork_recipe, get_fork_attribution,
    get_public_recipe, get_public_recipe_tags_by_id, get_recipe, get_recipe_lineage,
    get_recipe_owner_username, get_recipe_tags, get_recipe_version_api, get_recipe_versions_api,
    restore_version, update_recipe_visibility,
};
use crate::auth::context::use_auth;
use crate::components::base::{
    ActionMenu, AddToCollectionDropdown, Card, EditedRecipeImage, LoadRecovery, LoadingSpinner,
    PageHeader, SharedModal,
};
#[cfg(any(target_arch = "wasm32", test))]
use crate::components::base::{Button, ButtonVariant};
use crate::types::{
    ForkAttribution, Recipe, RecipeEquipment, RecipeIngredient, RecipeLineageBranch,
    RecipeLineageNode, RecipeLineageView, RecipeStep, RecipeVersionChange, RecipeVersionComparison,
    RecipeVersionSummary, RecipeVersionSummaryPage, RecipeVersionView,
};
use crate::utils::recipe_scaler::format_amount;
#[cfg(any(target_arch = "wasm32", test))]
use crate::utils::recipe_scaler::{
    parse_amount, IngredientRef, ScaleCalculator, ScaleMode, ScaledIngredient,
};

const LINEAGE_DESCENDANT_DISPLAY_DEPTH: usize = 8;
const LINEAGE_INITIAL_VISIBLE_DESCENDANTS: usize = 10;
const LINEAGE_DESCENDANT_EXPANSION_SIZE: usize = 5;

#[cfg(test)]
#[path = "recipe_mutation_recovery_tests.rs"]
mod mutation_recovery_tests;

#[cfg(test)]
#[path = "recipe_read_recovery_tests.rs"]
mod read_recovery_tests;

#[cfg(test)]
#[path = "historical_comparison_recovery_tests.rs"]
mod historical_comparison_recovery_tests;

#[derive(Clone, Copy, PartialEq)]
enum RecipeReadKind {
    History,
    Lineage,
}

impl RecipeReadKind {
    fn loading_message(self) -> &'static str {
        match self {
            Self::History => "Loading version history…",
            Self::Lineage => "Loading fork lineage…",
        }
    }

    fn failure_message(self) -> &'static str {
        match self {
            Self::History => "Version history couldn’t be loaded. Please try again.",
            Self::Lineage => "Fork lineage couldn’t be loaded. Please try again.",
        }
    }

    fn retry_label(self) -> &'static str {
        match self {
            Self::History => "Retry history",
            Self::Lineage => "Retry lineage",
        }
    }
}

#[component]
pub(super) fn DraftPreview(
    title: String,
    description: String,
    images: Vec<crate::types::RecipeImage>,
    ingredients: Vec<RecipeIngredient>,
    steps: Vec<RecipeStep>,
    equipment: Vec<RecipeEquipment>,
    notes: String,
    prep: String,
    cook: String,
    servings: String,
    pending: usize,
    onclose: EventHandler<()>,
) -> Element {
    let session = use_signal(CookingAmounts::default);
    let ingredients: Vec<_> = ingredients
        .into_iter()
        .filter(|item| !item.name.trim().is_empty())
        .collect();
    let equipment: Vec<_> = equipment
        .into_iter()
        .filter(|item| !item.name.trim().is_empty())
        .collect();
    let prep = prep.parse::<i32>().ok().filter(|v| *v > 0);
    let cook = cook.parse::<i32>().ok().filter(|v| *v > 0);
    let servings = servings.parse::<i32>().ok().filter(|v| *v > 0);
    rsx! {
        document::Link { rel: "stylesheet", href: asset!("/assets/recipe-detail.css") }
        SharedModal {
            aria_labelledby: "preview-label", focus_selector: "#preview-back", on_dismiss: onclose,
            div { class: "editor-preview", onclick: move |event| event.stop_propagation(),
                div { class: "editor-preview-nav",
                    strong { id: "preview-label", "Draft preview" }
                    button { class: "btn btn-secondary", id: "preview-back", r#type: "button", onclick: move |_| onclose.call(()), "Back to editing" }
                }
                div { class: "recipe-detail container", id: "recipe-detail-content",
                    if pending > 0 { p { "Pending photos will appear after upload." } }
                    header { class: "recipe-hero",
                        if !images.is_empty() { RecipeAlbumPhoto { images, title: title.clone() } }
                        div { class: "recipe-overview",
                            h1 { if title.trim().is_empty() { "Untitled recipe" } else { "{title}" } }
                            if !description.is_empty() { p { class: "recipe-detail__description", "{description}" } }
                            {recipe_facts(prep, cook, servings, session)}
                        }
                    }
                    div { class: "recipe-workspace",
                        if !ingredients.is_empty() || !equipment.is_empty() {
                            Card {
                                if !ingredients.is_empty() {
                                    h2 { class: "recipe-detail__section-title", "Ingredients" }
                                    {render_recipe_scaler(session, false,ingredient_splits(&ingredients, &steps), &ingredients, prep, cook, servings)}
                                }
                                {render_equipment(&equipment)}
                            }
                        }
                        if !steps.is_empty() {
                            Card {
                                h2 { class: "recipe-detail__section-title", "Method" }
                                MethodFlow { steps: steps.clone(), ingredients: ingredients.clone(), session }
                                {written_method(&steps, &ingredients, session.read().multiplier, None)}
                            }
                        }
                    }
                    if !notes.trim().is_empty() {
                        Card {
                            h2 { class: "recipe-detail__section-title", "Recipe notes" }
                            p { class: "recipe-detail__commentary", "{notes}" }
                        }
                    }
                }
            }
        }
    }
}

#[component]
fn RecipeReadFeedback(
    kind: RecipeReadKind,
    pending: bool,
    failed: bool,
    onretry: EventHandler<()>,
) -> Element {
    rsx! {
        if failed {
            LoadRecovery {
                pending, message: kind.failure_message(), retry_label: kind.retry_label(), onretry,
            }
        } else if pending {
            p { role: "status", "{kind.loading_message()}" }
        }
    }
}

#[derive(Clone, Copy)]
enum RecipeMutation {
    Fork,
    Visibility,
    Restore,
    Delete,
}

fn recipe_mutation_feedback(action: RecipeMutation, error: &ServerFnError) -> &'static str {
    if crate::api::commenting_restrictions::publishing_denied(error) {
        return crate::api::commenting_restrictions::PUBLISHING_RESTRICTED;
    }
    if let Some(feedback) = crate::auth::account_binding::account_error_feedback(error) {
        return feedback;
    }
    if matches!(error, ServerFnError::ServerError { message, .. } if message == "Not authenticated")
    {
        return "Sign in again in another tab, then check the recipe before retrying. Keep this recipe open.";
    }
    // An interrupted response does not tell us whether a write committed. Do
    // not expose transport details or promise that retry cannot duplicate it.
    match action {
        RecipeMutation::Fork => "Could not confirm the fork. Check your Dashboard drafts before trying again.",
        RecipeMutation::Visibility => "Could not confirm the visibility change. Your selection is kept here; reload this recipe to check its current visibility before trying again.",
        RecipeMutation::Restore => "Could not confirm the restore. Reload this recipe to check its current version before trying again.",
        RecipeMutation::Delete => "Could not confirm deletion. The recipe may already have been deleted; check your Dashboard in another tab before trying again.",
    }
}

fn recipe_delete_confirmation(title: &str) -> String {
    format!("Permanently delete \"{title}\"? This cannot be undone.")
}

fn claim_recipe_deletion(mut pending: Signal<bool>, confirmed: bool) -> bool {
    if !confirmed || *pending.peek() {
        return false;
    }
    // Claim synchronously before spawning, independently of rendered state.
    pending.set(true);
    true
}

#[component]
fn RecipeDeletionFeedback(pending: bool, error: Option<String>) -> Element {
    rsx! {
        if pending {
            p { role: "status", "Deleting recipe…" }
        } else if let Some(error) = error {
            div { class: "recipe-detail__delete-error",
                p { role: "alert", "{error}" }
                a { href: "/dashboard", target: "_blank", rel: "noopener", "Check your Dashboard" }
            }
        }
    }
}

#[component]
fn RecipeDeletionDialog(
    title: String,
    pending: bool,
    error: Option<String>,
    on_cancel: EventHandler<()>,
    on_confirm: EventHandler<()>,
) -> Element {
    let warning = recipe_delete_confirmation(&title);
    rsx! {
        SharedModal {
            aria_labelledby: "delete-recipe-title",
            focus_selector: "#cancel-recipe-deletion",
            pending,
            on_dismiss: move |_| { if !pending { on_cancel.call(()); } },
            div {
                class: "modal-card",
                display: "flex", flex_direction: "column", gap: "var(--space-md)",
                onclick: move |event| event.stop_propagation(),
                h2 { id: "delete-recipe-title", "Delete recipe?" }
                p { overflow_wrap: "anywhere", "{warning}" }
                RecipeDeletionFeedback { pending, error }
                div {
                    display: "flex", flex_wrap: "wrap", justify_content: "flex-end",
                    gap: "var(--space-sm)",
                    button {
                        id: "cancel-recipe-deletion", r#type: "button",
                        class: "btn btn-secondary touch-target", aria_disabled: pending,
                        onclick: move |_| { if !pending { on_cancel.call(()); } },
                        "Cancel"
                    }
                    button {
                        r#type: "button", class: "btn btn-danger touch-target",
                        aria_disabled: pending, aria_busy: pending,
                        onclick: move |_| { if !pending { on_confirm.call(()); } },
                        if pending { "Deleting…" } else { "Delete recipe" }
                    }
                }
            }
        }
    }
}

/// A stable, focusable page action. Live guards in the action handlers
/// also protect against two activations before the pending render catches up.
#[component]
fn RecipeActionControl(
    pending: bool,
    #[props(default)] unavailable: bool,
    label: String,
    pending_label: String,
    #[props(default)] controls: Option<String>,
    #[props(default)] expanded: Option<bool>,
    on_action: EventHandler<()>,
) -> Element {
    rsx! {
        button {
            r#type: "button", class: "btn btn-secondary touch-target",
            aria_disabled: pending || unavailable, aria_busy: pending,
            aria_controls: controls, aria_expanded: expanded,
            onclick: move |_| { if !pending && !unavailable { on_action.call(()); } },
            if pending { "{pending_label}" } else { "{label}" }
        }
        if pending { span { role: "status", "{pending_label}" } }
    }
}

#[derive(Default)]
struct HistoryContinuation {
    items: Vec<RecipeVersionSummary>,
    next_before_version_number: Option<i32>,
    requested: bool,
    pending: bool,
    failed: bool,
}

impl HistoryContinuation {
    fn begin(&mut self, initial_cursor: Option<i32>) -> Option<i32> {
        if self.pending {
            return None;
        }
        let cursor = if self.requested {
            self.next_before_version_number
        } else {
            initial_cursor
        }?;
        // Claim the cursor before spawning so fast activations cannot request
        // the same page twice. Failure retains both this cursor and old rows.
        self.next_before_version_number = Some(cursor);
        self.requested = true;
        self.pending = true;
        self.failed = false;
        Some(cursor)
    }

    fn finish(&mut self, result: Result<RecipeVersionSummaryPage, ()>) {
        if !self.pending {
            return;
        }
        match result {
            Ok(page) => {
                self.next_before_version_number = if page.items.is_empty() {
                    None
                } else {
                    page.next_before_version_number
                };
                self.items.extend(page.items);
            }
            Err(()) => self.failed = true,
        }
        self.pending = false;
    }
}

#[derive(Debug, PartialEq)]
enum DifferenceActivation {
    Ignore,
    Collapse,
    Load,
}

fn difference_activation(
    pending: bool,
    expanded: Option<i32>,
    failed: bool,
    selected: i32,
) -> DifferenceActivation {
    if pending {
        DifferenceActivation::Ignore
    } else if expanded == Some(selected) && !failed {
        DifferenceActivation::Collapse
    } else {
        DifferenceActivation::Load
    }
}

fn fork_sign_in_url(recipe_id: &str) -> String {
    format!("/login?redirect_uri=/recipes/{recipe_id}")
}

// ── Date formatting helper ───────────────────────────────────────────────────

/// Format a UTC datetime as a relative time string (e.g. "3 days ago").
fn format_relative_time(dt: DateTime<Utc>) -> String {
    let now = Utc::now();
    let diff = now.signed_duration_since(dt);
    if diff.num_days() > 365 {
        format!("{} years ago", diff.num_days() / 365)
    } else if diff.num_days() > 30 {
        format!("{} months ago", diff.num_days() / 30)
    } else if diff.num_days() > 0 {
        format!("{} days ago", diff.num_days())
    } else if diff.num_hours() > 0 {
        format!("{} hours ago", diff.num_hours())
    } else if diff.num_minutes() > 0 {
        format!("{} minutes ago", diff.num_minutes())
    } else {
        "Just now".to_string()
    }
}

fn recipe_access_error_message(_error: &ServerFnError) -> &'static str {
    "Recipe not found"
}

fn render_recipe_unavailable(pending: bool, onretry: EventHandler<()>) -> Element {
    // One state for absent, private and failed reads avoids leaking existence.
    rsx! {
        div { class: "container",
            Card {
                div { display: "flex", flex_direction: "column", align_items: "center",
                    text_align: "center", gap: "var(--space-md)",
                    h1 { "Recipe unavailable" }
                    p { "This recipe may not exist or you may not have access to it." }
                    LoadRecovery { pending, message: "The recipe couldn’t be loaded. Please try again.",
                        retry_label: "Retry recipe", onretry,
                    }
                    Link { to: crate::Route::Dashboard {}, class: "btn btn-secondary touch-target", "Back to Recipes" }
                }
            }
        }
    }
}

#[cfg(test)]
mod historical_version_error_tests {
    use super::*;
    use dioxus::router::components::HistoryProvider;

    #[derive(Clone, PartialEq, Routable)]
    enum ErrorTestRoute {
        #[route("/")]
        ErrorTestPage {},
    }

    #[component]
    fn ErrorTestPage() -> Element {
        render_historical_version_unavailable(
            "fixture-recipe".to_string(),
            false,
            EventHandler::new(|_| {}),
        )
    }

    #[test]
    fn historical_version_unavailable_renders_generic_copy_and_safe_navigation() {
        let mut dom = VirtualDom::new(|| {
            rsx! { HistoryProvider {
                history: |_| std::rc::Rc::new(dioxus::history::MemoryHistory::with_initial_path("/")) as std::rc::Rc<dyn History>,
                Router::<ErrorTestRoute> {}
            } }
        });
        dom.rebuild_in_place();
        let html = dioxus_ssr::render(&dom);
        assert!(html.contains("Recipe version unavailable"));
        assert!(html.contains("may not exist or you may not have access"));
        assert!(html.contains("/recipes/fixture-recipe"));
        assert!(html.contains("Back to current recipe"));
        assert!(html.contains("Retry historical version"));
        assert!(html.contains("role=\"alert\""));
        assert!(!html.contains("server function"));
        assert!(!html.contains("details:"));
        assert!(!html.contains("Not authenticated"));
    }
}

#[cfg(test)]
mod collection_membership_integration_tests {
    use super::recipe_access_error_message;
    use dioxus::prelude::ServerFnError;

    #[test]
    fn authenticated_recipe_details_offer_collection_membership() {
        let source = include_str!("recipe_detail.rs");
        assert!(source.contains("AddToCollectionDropdown"));
        assert!(source.contains("auth.is_authenticated"));
    }

    #[test]
    fn recipe_access_failures_do_not_reveal_authentication_or_existence() {
        let unauthenticated = ServerFnError::new("Not authenticated");
        let missing = ServerFnError::new("Recipe not found");

        assert_eq!(
            recipe_access_error_message(&unauthenticated),
            "Recipe not found"
        );
        assert_eq!(recipe_access_error_message(&missing), "Recipe not found");
    }
}

fn format_change_path(path: &str) -> String {
    let mut labels = Vec::<String>::new();
    for token in path.split('/').filter(|token| !token.is_empty()) {
        let token = token.replace("~1", "/").replace("~0", "~");
        if let Ok(index) = token.parse::<usize>() {
            if let Some(label) = labels.last_mut() {
                label.push_str(&format!(" #{}", index + 1));
            } else {
                labels.push(format!("Item #{}", index + 1));
            }
            continue;
        }

        let label = match token.as_str() {
            "prep_time_minutes" => "Prep time".to_string(),
            "cook_time_minutes" => "Cook time".to_string(),
            "instructions" => "Steps".to_string(),
            "sub_steps" => "Sub-steps".to_string(),
            "thumb_url" => "Thumbnail".to_string(),
            "file_name" => "File name".to_string(),
            "file_size" => "File size".to_string(),
            _ => {
                let words = token.replace('_', " ");
                let mut characters = words.chars();
                match characters.next() {
                    Some(first) => first.to_uppercase().collect::<String>() + characters.as_str(),
                    None => String::new(),
                }
            }
        };
        labels.push(label);
    }

    if labels.is_empty() {
        "Recipe".to_string()
    } else {
        labels.join(" · ")
    }
}

fn format_change_value(value: Option<&String>) -> String {
    match value {
        None => "—".to_string(),
        Some(value) => value.clone(),
    }
}

fn visibility_selection_differs_from_recipe(
    selected_visibility: Signal<String>,
    recipe_visibility: &str,
) -> bool {
    selected_visibility.peek().as_str() != recipe_visibility
}

#[component]
fn VersionComparisonPanel(
    title: String,
    description: String,
    changes: Vec<RecipeVersionChange>,
) -> Element {
    rsx! {
        section {
            class: "neumo-inset",
            padding: "var(--space-md)",
            h3 { margin_bottom: "var(--space-xs)", "{title}" }
            p {
                color: "var(--text-secondary)",
                margin_bottom: "var(--space-md)",
                "{description}"
            }
            if changes.is_empty() {
                p { "No content differences between these versions." }
            } else {
                div {
                    display: "flex",
                    flex_direction: "column",
                    gap: "var(--space-md)",
                    for change in &changes {
                        {
                            let field = format_change_path(&change.path);
                            let before = format_change_value(change.old_value.as_ref());
                            let after = format_change_value(change.value.as_ref());
                            let operation = match change.op.as_str() {
                                "add" => "Added",
                                "remove" => "Removed",
                                _ => "Changed",
                            };
                            let is_added = change.op == "add";
                            let is_removed = change.op == "remove";
                            let operation_color = if is_added {
                                "var(--success)"
                            } else if is_removed {
                                "var(--error)"
                            } else {
                                "var(--warning)"
                            };
                            let operation_background = if is_added {
                                "var(--success-bg)"
                            } else if is_removed {
                                "var(--error-bg)"
                            } else {
                                "color-mix(in srgb, var(--warning) 14%, transparent)"
                            };
                            rsx! {
                                div {
                                    padding: "var(--space-sm)",
                                    border: "1px solid var(--border-color)",
                                    border_radius: "var(--radius-md)",
                                    div {
                                        display: "flex",
                                        flex_wrap: "wrap",
                                        justify_content: "space-between",
                                        align_items: "baseline",
                                        gap: "var(--space-sm)",
                                        margin_bottom: "var(--space-sm)",
                                        strong { overflow_wrap: "anywhere", "{field}" }
                                        span {
                                            color: operation_color,
                                            background: operation_background,
                                            font_size: "var(--font-size-sm)",
                                            font_weight: "700",
                                            padding: "2px var(--space-sm)",
                                            border_radius: "var(--radius-full)",
                                            "{operation}"
                                        }
                                    }
                                    div {
                                        display: "grid",
                                        grid_template_columns: "repeat(auto-fit, minmax(min(100%, 220px), 1fr))",
                                        gap: "var(--space-md)",
                                        if !is_added {
                                            div {
                                                background: "var(--error-bg)",
                                                border_left: "4px solid var(--error)",
                                                border_radius: "var(--radius-sm)",
                                                padding: "var(--space-sm)",
                                                span {
                                                    display: "block",
                                                    color: "var(--error-ink)",
                                                    font_size: "var(--font-size-sm)",
                                                    font_weight: "700",
                                                    margin_bottom: "var(--space-xs)",
                                                    "− Before"
                                                }
                                                pre {
                                                    margin: "0",
                                                    white_space: "pre-wrap",
                                                    overflow_wrap: "anywhere",
                                                    font_family: "inherit",
                                                    "{before}"
                                                }
                                            }
                                        }
                                        if !is_removed {
                                            div {
                                                background: "var(--success-bg)",
                                                border_left: "4px solid var(--success)",
                                                border_radius: "var(--radius-sm)",
                                                padding: "var(--space-sm)",
                                                span {
                                                    display: "block",
                                                    color: "var(--success-ink)",
                                                    font_size: "var(--font-size-sm)",
                                                    font_weight: "700",
                                                    margin_bottom: "var(--space-xs)",
                                                    "+ After"
                                                }
                                                pre {
                                                    margin: "0",
                                                    white_space: "pre-wrap",
                                                    overflow_wrap: "anywhere",
                                                    font_family: "inherit",
                                                    "{after}"
                                                }
                                            }
                                        }
                                    }
                                }
                            }
                        }
                    }
                }
            }
        }
    }
}

#[cfg(test)]
mod layout_tests {
    use super::{
        branch_has_hidden_direct_children, collapse_revealed_descendant_paths,
        descendant_branch_has_more, descendant_paths_breadth_first, format_change_path,
        format_change_value, next_hidden_descendant_paths, LINEAGE_DESCENDANT_DISPLAY_DEPTH,
        LINEAGE_DESCENDANT_EXPANSION_SIZE, LINEAGE_INITIAL_VISIBLE_DESCENDANTS,
    };
    use crate::types::{RecipeLineageBranch, RecipeLineageNode};
    use dioxus::prelude::*;

    #[test]
    fn serving_labels_preserve_fractional_batches_and_singular() {
        assert_eq!(super::serving_label(0.25), "0.25 servings");
        assert_eq!(super::serving_label(0.5), "0.5 servings");
        assert_eq!(super::serving_label(1.0), "1 serving");
        assert_eq!(super::serving_label(2.0), "2 servings");
    }

    #[test]
    fn expanded_scalers_have_unique_associated_labels_and_distinct_apply_actions() {
        use dioxus::html::{SerializedHtmlEventConverter, SerializedMouseData};
        use std::rc::Rc;
        set_event_converter(Box::new(SerializedHtmlEventConverter));
        let mut dom = VirtualDom::new(|| {
            let ingredients = vec![crate::types::RecipeIngredient {
                vocabulary_id: None,
                amount: "2".into(),
                unit: "cups".into(),
                name: "water".into(),
                ..Default::default()
            }];
            let first = use_signal(super::CookingAmounts::default);
            let second = use_signal(super::CookingAmounts::default);
            rsx! {
                super::RecipeScaler { ingredients: ingredients.clone(), session: first }
                super::RecipeScaler { ingredients, session: second }
            }
        });
        let mutations = dom.rebuild_to_vec();
        let toggles = mutations
            .edits
            .iter()
            .filter_map(|edit| match edit {
                dioxus_core::Mutation::NewEventListener { name, id } if name == "click" => {
                    Some(*id)
                }
                _ => None,
            })
            .collect::<Vec<_>>();
        assert_eq!(toggles.len(), 2);
        for toggle in toggles {
            dom.runtime().handle_event(
                "click",
                Event::new(
                    Rc::new(PlatformEventData::new(Box::new(
                        SerializedMouseData::default(),
                    ))) as Rc<dyn std::any::Any>,
                    true,
                ),
                toggle,
            );
        }
        dom.render_immediate(&mut dioxus_core::NoOpMutations);
        let html = dioxus_ssr::render(&dom);
        let control_ids = html
            .split('<')
            .filter(|tag| tag.starts_with("input ") || tag.starts_with("select "))
            .map(|tag| {
                tag.split("id=\"")
                    .nth(1)
                    .expect("scaling control needs an id")
                    .split('"')
                    .next()
                    .unwrap()
            })
            .collect::<Vec<_>>();
        assert_eq!(control_ids.len(), 8, "{html}");
        assert_eq!(
            control_ids
                .iter()
                .collect::<std::collections::HashSet<_>>()
                .len(),
            8
        );
        for id in control_ids {
            assert!(html.contains(&format!("for=\"{id}\"")), "{html}");
        }
        assert_eq!(html.matches(" multiplier</span>").count(), 2, "{html}");
        assert_eq!(
            html.matches(" ingredient amount</span>").count(),
            2,
            "{html}"
        );
        assert_eq!(
            html.matches("Desired ingredient amount</label>").count(),
            2,
            "{html}"
        );
    }

    #[test]
    fn album_without_photos_renders_an_accessible_empty_state() {
        let mut dom = VirtualDom::new(|| {
            rsx! {
                super::RecipeAlbumPhoto { images: Vec::new(), title: "Tomato pasta" }
            }
        });
        dom.rebuild_in_place();
        let html = dioxus_ssr::render(&dom);
        assert!(html.contains("aria-label=\"No photo for Tomato pasta\""));
        assert!(html.contains("No recipe photo yet"));
        assert!(!html.contains("<button"));
    }

    #[test]
    fn album_photo_navigation_has_names_and_selected_state() {
        let mut dom = VirtualDom::new(|| {
            let photo = crate::types::RecipeImage {
                asset_id: None,
                url: "/pasta.jpg".to_string(),
                thumb_url: None,
                file_name: None,
                file_size: None,
                edits: Vec::new(),
            };
            rsx! { super::RecipeAlbumPhoto { images: vec![photo.clone(), photo], title: "Pasta" } }
        });
        dom.rebuild_in_place();
        let html = dioxus_ssr::render(&dom);
        assert!(html.contains("aria-label=\"Photos of Pasta\""));
        assert!(html.contains("aria-label=\"Next recipe photo\""));
        assert!(!html.contains("aria-label=\"Previous recipe photo\""));
        assert!(html.contains("aria-label=\"Show recipe photo 1\""));
        assert!(html.contains("aria-label=\"Show recipe photo 2\""));
        // SSR emits boolean values without quotes; both forms are valid HTML.
        for state in ["true", "false"] {
            assert!(
                html.contains(&format!("aria-pressed={state}"))
                    || html.contains(&format!("aria-pressed=\"{state}\""))
            );
        }
    }

    #[test]
    fn written_method_and_flow_diagram_render_step_timers_fallback_and_prep_notes() {
        let recipe_id = uuid::Uuid::new_v4();
        let butter = crate::types::RecipeIngredient {
            id: crate::types::RecipeNodeId::default(),
            name: "Butter".into(),
            amount: "150".into(),
            unit: "g".into(),
            text_before: String::new(),
            text_after: String::new(),
            optional: false,
            substitutes: Vec::new(),
            vocabulary_id: None,
        };
        let step1_id = crate::types::RecipeNodeId::default();
        let steps = vec![
            crate::types::RecipeStep {
                id: step1_id,
                text: "Bake until set around the edges.".into(),
                photos: Vec::new(),
                inputs: vec![crate::types::StepInput::Ingredient {
                    id: butter.id,
                    allocation: Some(crate::types::Allocation::Amount { value: "75".into() }),
                    note: Some("melted".into()),
                }],
                timers: vec![crate::types::StepTimer {
                    id: crate::types::RecipeNodeId::default(),
                    duration_seconds: 900,
                    max_duration_seconds: Some(1200),
                    label: "Bake".into(),
                }],
                sub_steps: Vec::new(),
            },
            crate::types::RecipeStep {
                id: crate::types::RecipeNodeId::default(),
                text: "Let rest 10 minutes before slicing.".into(),
                photos: Vec::new(),
                inputs: vec![crate::types::StepInput::Step { id: step1_id }],
                timers: Vec::new(),
                sub_steps: Vec::new(),
            },
        ];
        let ingredients = vec![butter];
        let target = super::TimerTarget {
            recipe_id,
            recipe_title: "Cheesecake".into(),
        };

        let method_1x = dioxus_ssr::render_element(super::written_method(
            &steps,
            &ingredients,
            1.0,
            Some(&target),
        ));
        assert!(method_1x.contains("Bake · 15–20 min"), "{method_1x}");
        assert!(method_1x.contains("10 min"), "{method_1x}");
        assert!(method_1x.contains("75 g Butter · melted"), "{method_1x}");

        // Scaling servings scales ingredient portions but never scales timers.
        let method_2x = dioxus_ssr::render_element(super::written_method(
            &steps,
            &ingredients,
            2.0,
            Some(&target),
        ));
        assert!(method_2x.contains("150 g Butter · melted"), "{method_2x}");
        assert!(method_2x.contains("Bake · 15–20 min"), "{method_2x}");
        assert!(method_2x.contains("10 min"), "{method_2x}");

        let mut dom = VirtualDom::new_with_props(
            super::FlowDiagram,
            super::FlowDiagramProps {
                steps,
                ingredients,
                multiplier: 1.0,
                inline: true,
                initial_step: 0,
                timer_target: Some(target),
            },
        );
        dom.rebuild_in_place();
        let flow_html = dioxus_ssr::render(&dom);
        assert!(flow_html.contains("flow-step-timer"), "{flow_html}");
        assert!(flow_html.contains("Bake · 15–20 min"), "{flow_html}");
        assert!(flow_html.contains("75 g Butter · melted"), "{flow_html}");
    }

    #[test]
    fn cooking_reader_renders_step_timers_notes_and_in_modal_timer_bar() {
        let recipe_id = uuid::Uuid::new_v4();
        let butter = crate::types::RecipeIngredient {
            id: crate::types::RecipeNodeId::default(),
            name: "Butter".into(),
            amount: "75".into(),
            unit: "g".into(),
            text_before: String::new(),
            text_after: String::new(),
            optional: false,
            substitutes: Vec::new(),
            vocabulary_id: None,
        };
        let step_id = crate::types::RecipeNodeId::default();
        let steps = vec![crate::types::RecipeStep {
            id: step_id,
            text: "Bake until golden.".into(),
            photos: Vec::new(),
            inputs: vec![crate::types::StepInput::Ingredient {
                id: butter.id,
                allocation: None,
                note: Some("melted".into()),
            }],
            timers: vec![crate::types::StepTimer {
                id: crate::types::RecipeNodeId::default(),
                duration_seconds: 900,
                max_duration_seconds: Some(1200),
                label: "Bake".into(),
            }],
            sub_steps: Vec::new(),
        }];
        let ingredients = vec![butter];

        #[component]
        fn CookingHost(
            recipe_id: uuid::Uuid,
            ingredients: Vec<crate::types::RecipeIngredient>,
            steps: Vec<crate::types::RecipeStep>,
        ) -> Element {
            let auth = use_signal(|| crate::auth::context::AuthContext {
                is_authenticated: true,
                ..Default::default()
            });
            use_context_provider(|| auth);
            let mut active = crate::components::active_timer_bar::use_active_timers_provider();
            use_hook(|| {
                active.store.write().start(
                    crate::step_timers::StartTimer {
                        key: crate::step_timers::TimerKey {
                            recipe_id,
                            step_id: steps[0].id,
                            timer_id: "active-1".into(),
                        },
                        recipe_title: "Cheesecake".into(),
                        step_label: "Step 1".into(),
                        label: "Bake".into(),
                        duration_seconds: 900,
                        max_duration_seconds: Some(1200),
                    },
                    0,
                );
                active.now_ms.set(0);
            });
            let open = use_signal(|| true);
            let session = use_signal(|| super::CookingAmounts {
                multiplier: 1.0,
                ..Default::default()
            });
            rsx! {
                dioxus::router::components::HistoryProvider {
                    history: |_| std::rc::Rc::new(dioxus::history::MemoryHistory::with_initial_path("/")) as std::rc::Rc<dyn History>,
                    super::CookingReader {
                        recipe_id: recipe_id.to_string(),
                        open,
                        session,
                        title: "Cheesecake",
                        ingredients,
                        steps,
                    }
                }
            }
        }

        let mut dom = VirtualDom::new_with_props(
            CookingHost,
            CookingHostProps {
                recipe_id,
                ingredients,
                steps,
            },
        );
        dom.rebuild_in_place();
        let html = dioxus_ssr::render(&dom);
        assert!(html.contains("75 g Butter · melted"), "{html}");
        assert!(html.contains("Bake · 15–20 min"), "{html}");
        assert!(html.contains("active-timer-bar--modal"), "{html}");
    }

    fn lineage_branch(children: Vec<RecipeLineageBranch>, truncated: bool) -> RecipeLineageBranch {
        named_lineage_branch("Branch", children, truncated)
    }

    fn named_lineage_branch(
        title: &str,
        children: Vec<RecipeLineageBranch>,
        truncated: bool,
    ) -> RecipeLineageBranch {
        RecipeLineageBranch {
            node: RecipeLineageNode {
                recipe_id: None,
                title: title.to_string(),
                owner_username: None,
                image_url: None,
                forked_from_version_number: None,
                fork_message: None,
                is_deleted: false,
                is_redacted: false,
            },
            children,
            truncated,
        }
    }

    #[test]
    fn version_history_is_the_final_recipe_detail_section() {
        let source = include_str!("recipe_detail.rs");
        let commentary_position = source
            .rfind("// ── CARD 7: Commentary")
            .expect("commentary section marker");
        let history_position = source
            .rfind("h2 { \"Version history\" }")
            .expect("version history heading");

        assert!(history_position > commentary_position);
    }

    #[test]
    fn version_history_links_to_a_full_page_snapshot() {
        let source = include_str!("recipe_detail.rs");
        let route_link = ["to: crate::Route::RecipeVersion", "Detail"].concat();
        let page_component = ["pub fn RecipeVersion", "Detail"].concat();
        let embedded_selection_state = ["let mut selected_", "version"].concat();

        assert!(source.contains(&route_link));
        assert!(source.contains(&page_component));
        assert!(!source.contains(&embedded_selection_state));
    }

    #[test]
    fn version_history_offers_an_inline_difference_viewer() {
        let source = include_str!("recipe_detail.rs");
        let detail_component = ["pub fn Recipe", "Detail"].concat();
        let version_component = ["pub fn RecipeVersion", "Detail"].concat();
        let detail_page = source
            .split(&detail_component)
            .nth(1)
            .expect("recipe detail page")
            .split(&version_component)
            .next()
            .expect("recipe detail page body");
        let button_label = ["View", " differences"].concat();
        let expanded_state = ["expanded_version", "_difference"].concat();
        let comparison_api = ["compare_recipe_", "versions_api"].concat();

        assert!(detail_page.contains(&button_label));
        assert!(detail_page.contains(&expanded_state));
        assert!(detail_page.contains("VersionComparisonPanel"));
        assert!(detail_page.contains(&comparison_api));
    }

    #[test]
    fn lineage_nodes_render_recipe_thumbnails_with_a_placeholder_fallback() {
        let source = include_str!("recipe_detail.rs");
        let component_marker = ["fn LineageRecipe", "Node("].concat();
        let component = source
            .split(&component_marker)
            .nth(1)
            .expect("lineage recipe node component");

        assert!(component.contains("node.image_url"));
        assert!(component.contains("recipe-lineage__thumbnail"));
        assert!(component.contains("recipe-lineage__thumbnail-placeholder"));
    }

    #[test]
    fn version_history_entries_render_snapshot_thumbnails_with_a_placeholder_fallback() {
        let source = include_str!("recipe_detail.rs");
        let history = source
            .split("h2 { \"Version history\" }")
            .nth(1)
            .expect("version history section");

        assert!(history.contains("version.image_url"));
        assert!(history.contains("recipe-version-history__thumbnail"));
        assert!(history.contains("recipe-version-history__thumbnail-placeholder"));
    }

    #[test]
    fn version_history_actions_wrap_within_the_card() {
        let source = include_str!("recipe_detail.rs");
        let version_history = source
            .split("id: \"recipe-history\"")
            .nth(1)
            .expect("version history")
            .split("/// Full-page, read-only")
            .next()
            .expect("version history body");

        assert!(version_history.contains("width: \"100%\""));
        assert!(version_history.contains("flex: \"0 0 100%\""));
        assert!(version_history.contains("justify_content: \"flex-start\""));
        assert!(version_history.contains("flex_wrap: \"wrap\""));
    }

    #[test]
    fn changing_visibility_does_not_trigger_server_value_resynchronization() {
        let source = include_str!("recipe_detail.rs");
        let comparison_helper = source
            .split("fn visibility_selection_differs_from_recipe")
            .nth(1)
            .expect("visibility selection comparison helper")
            .split("#[component]")
            .next()
            .expect("visibility selection comparison helper body");
        let synchronization_effect = source
            .rsplit("// Tags (signal-based, loaded conditionally based on ownership)")
            .next()
            .expect("visibility synchronization follows tag signal declarations")
            .split("// Load tags once recipe is available")
            .next()
            .expect("visibility synchronization effect");

        assert!(comparison_helper.contains("selected_visibility.peek()"));
        assert!(synchronization_effect.contains("visibility_selection_differs_from_recipe"));
        assert!(!synchronization_effect.contains("selected_visibility()"));
    }

    #[test]
    fn version_differences_use_git_style_removed_and_added_colors() {
        let source = include_str!("recipe_detail.rs");
        let comparison_panel = source
            .split("fn VersionComparisonPanel")
            .nth(1)
            .expect("comparison panel")
            .split("#[cfg(test)]")
            .next()
            .expect("comparison panel body");
        let removed_background = ["var(--", "error-bg)"].concat();
        let added_background = ["var(--", "success-bg)"].concat();

        assert!(comparison_panel.contains(&removed_background));
        assert!(comparison_panel.contains(&added_background));
        assert!(comparison_panel.contains("− Before"));
        assert!(comparison_panel.contains("+ After"));
    }

    #[test]
    fn historical_snapshot_uses_the_recipe_detail_page_layout() {
        let source = include_str!("recipe_detail.rs");
        let page_component = ["pub fn RecipeVersion", "Detail"].concat();
        let historical_page = source
            .split(&page_component)
            .nth(1)
            .expect("historical recipe page");

        assert!(historical_page.contains("class: \"recipe-detail container\""));
        assert!(historical_page.contains("Historical version"));
        assert!(historical_page.contains("Back to current recipe"));
    }

    #[test]
    fn historical_snapshot_subscribes_to_the_resource_result_before_loading_return() {
        let source = include_str!("recipe_detail.rs");
        let page_component = ["pub fn RecipeVersion", "Detail"].concat();
        let historical_page = source
            .split(&page_component)
            .nth(1)
            .expect("historical recipe page");
        let result_read = historical_page
            .find("version_resource.read()")
            .expect("version result read");
        let loading_return = historical_page
            .find("if version_pending &&")
            .expect("loading return");

        assert!(result_read < loading_return);
    }

    #[test]
    fn signed_out_fork_control_links_to_login_and_returns_to_the_recipe() {
        let source = include_str!("recipe_detail.rs");
        let detail_component_marker = ["pub fn Recipe", "Detail"].concat();
        let detail_component = source
            .split(&detail_component_marker)
            .nth(1)
            .expect("recipe detail component")
            .split("/// Full-page, read-only")
            .next()
            .expect("recipe detail component body");

        assert!(detail_component.contains("if auth.is_authenticated"));
        assert!(detail_component.contains("href: fork_sign_in_url"));
        assert!(source.contains("fn fork_sign_in_url"));
    }

    #[test]
    fn signed_out_missing_recipe_preserves_the_public_not_found_error() {
        let source = include_str!("recipe_detail.rs");
        let detail_component_marker = ["pub fn Recipe", "Detail"].concat();
        let recipe_resource = source
            .split(&detail_component_marker)
            .nth(1)
            .expect("recipe detail component")
            .split("// Owner username resource")
            .next()
            .expect("recipe resource body");

        assert!(recipe_resource.contains("Err(public_error) if auth.is_authenticated"));
        assert!(recipe_resource.contains("Err(public_error) => Err(public_error)"));
    }

    #[test]
    fn change_paths_are_readable_and_use_one_based_item_numbers() {
        assert_eq!(
            format_change_path("/ingredients/1/name"),
            "Ingredients #2 · Name"
        );
        assert_eq!(
            format_change_path("/instructions/0/sub_steps/1/text"),
            "Steps #1 · Sub-steps #2 · Text"
        );
        assert_eq!(format_change_path("/prep_time_minutes"), "Prep time");
        assert_eq!(format_change_path("/tags/0"), "Tags #1");
    }

    #[test]
    fn change_values_show_plain_scalars_and_structured_content() {
        assert_eq!(format_change_value(None), "—");
        assert_eq!(format_change_value(Some(&"Not set".to_string())), "Not set");
        assert_eq!(
            format_change_value(Some(&"Sea salt".to_string())),
            "Sea salt"
        );
        assert_eq!(format_change_value(Some(&"(empty)".to_string())), "(empty)");
        assert_eq!(format_change_value(Some(&"4".to_string())), "4");
        assert_eq!(
            format_change_value(Some(
                &"{\n  \"amount\": \"1\",\n  \"name\": \"salt\",\n  \"unit\": \"tsp\"\n}"
                    .to_string()
            )),
            "{\n  \"amount\": \"1\",\n  \"name\": \"salt\",\n  \"unit\": \"tsp\"\n}"
        );
    }

    #[test]
    fn historical_page_offers_builtin_and_arbitrary_version_comparisons() {
        let source = include_str!("recipe_detail.rs");
        let current_heading = ["Compared with", " current version"].concat();
        let original_heading = ["Compared with", " original version"].concat();
        let custom_heading = ["Compare any", " two versions"].concat();
        let comparison_api = ["compare_recipe_", "versions_api"].concat();

        assert!(source.contains(&current_heading));
        assert!(source.contains(&original_heading));
        assert!(source.contains(&custom_heading));
        assert!(source.contains(&comparison_api));
    }

    #[test]
    fn arbitrary_version_selectors_are_locked_while_comparing() {
        let source = include_str!("recipe_detail.rs");
        let page_component = ["pub fn RecipeVersion", "Detail"].concat();
        let historical_page = source
            .split(&page_component)
            .nth(1)
            .expect("historical recipe page");

        assert_eq!(
            historical_page
                .matches("disabled: historical_comparison.read().pending,")
                .count(),
            2
        );
    }

    #[test]
    fn recipe_details_offer_an_accessible_bidirectional_fork_lineage() {
        let source = include_str!("recipe_detail.rs");

        assert!(source.contains("get_recipe_lineage"));
        assert!(source.contains("Fork lineage"));
        assert!(source.contains("Ancestors"));
        assert!(source.contains("Descendants"));
        assert!(source.contains("recipe-lineage__current"));
        assert!(source.contains("More recipes forked from this branch"));
        assert!(!source.contains("aria_label: \"Expand descendant branches\""));
    }

    #[test]
    fn recipe_details_link_to_the_dedicated_version_graph() {
        let source = include_str!("recipe_detail.rs");

        assert!(source.contains("View version graph"));
        assert!(source.contains("Route::RecipeVersionGraph"));
    }

    #[test]
    fn descendant_lineage_stops_after_eight_visible_levels() {
        assert_eq!(LINEAGE_DESCENDANT_DISPLAY_DEPTH, 8);

        let deeper_branch = lineage_branch(Vec::new(), false);
        let branch_with_deeper_recipes = lineage_branch(vec![deeper_branch], false);

        assert!(!descendant_branch_has_more(&branch_with_deeper_recipes, 7));
        assert!(descendant_branch_has_more(&branch_with_deeper_recipes, 8));
    }

    #[test]
    fn descendant_visibility_is_allocated_breadth_first() {
        let descendants = vec![
            named_lineage_branch(
                "A",
                vec![
                    named_lineage_branch(
                        "A1",
                        vec![named_lineage_branch("A1a", Vec::new(), false)],
                        false,
                    ),
                    named_lineage_branch("A2", Vec::new(), false),
                ],
                false,
            ),
            named_lineage_branch(
                "B",
                vec![named_lineage_branch("B1", Vec::new(), false)],
                false,
            ),
        ];

        assert_eq!(
            descendant_paths_breadth_first(&descendants, LINEAGE_DESCENDANT_DISPLAY_DEPTH),
            vec![
                vec![0],
                vec![1],
                vec![0, 0],
                vec![0, 1],
                vec![1, 0],
                vec![0, 0, 0],
            ]
        );
    }

    #[test]
    fn descendant_visibility_starts_at_ten() {
        assert_eq!(LINEAGE_INITIAL_VISIBLE_DESCENDANTS, 10);
        assert_eq!(LINEAGE_DESCENDANT_EXPANSION_SIZE, 5);
    }

    #[test]
    fn branch_expansion_reveals_at_most_five_subtree_recipes_breadth_first() {
        let all_paths = vec![
            vec![0],
            vec![1],
            vec![0, 0],
            vec![0, 1],
            vec![0, 2],
            vec![1, 0],
            vec![1, 1],
            vec![1, 2],
            vec![1, 3],
            vec![1, 4],
            vec![1, 5],
            vec![0, 0, 0],
        ];
        let visible_paths = vec![vec![0], vec![1], vec![0, 0], vec![1, 0]];

        assert_eq!(
            next_hidden_descendant_paths(&all_paths, &visible_paths, &[1]),
            vec![vec![1, 1], vec![1, 2], vec![1, 3], vec![1, 4], vec![1, 5]]
        );
        assert_eq!(
            next_hidden_descendant_paths(&all_paths, &visible_paths, &[0]),
            vec![vec![0, 1], vec![0, 2], vec![0, 0, 0]]
        );
    }

    #[test]
    fn branch_controls_only_mark_visible_nodes_with_hidden_direct_children() {
        let branch = named_lineage_branch(
            "Parent",
            vec![
                named_lineage_branch("Child 1", Vec::new(), false),
                named_lineage_branch("Child 2", Vec::new(), false),
            ],
            false,
        );

        assert!(branch_has_hidden_direct_children(
            &branch,
            &[0],
            &[vec![0], vec![0, 0]],
        ));
        assert!(!branch_has_hidden_direct_children(
            &branch,
            &[0],
            &[vec![0], vec![0, 0], vec![0, 1]],
        ));
    }

    #[test]
    fn collapsing_one_branch_preserves_reveals_in_other_branches() {
        let revealed_paths = vec![vec![0, 1], vec![0, 1, 0], vec![1, 1]];

        assert_eq!(
            collapse_revealed_descendant_paths(&revealed_paths, &[0]),
            vec![vec![1, 1]]
        );
    }

    #[test]
    fn branch_expansion_controls_identify_their_specific_subtree() {
        let source = include_str!("recipe_detail.rs");
        let descendant_component_marker = ["fn Lineage", "Descendant("].concat();
        let lineage_component_marker = ["fn Fork", "Lineage"].concat();
        let component = source
            .split(&descendant_component_marker)
            .nth(1)
            .expect("lineage descendant component")
            .split(&lineage_component_marker)
            .next()
            .expect("lineage descendant component body");

        assert!(component.contains("id: branch_subtree_id.clone()"));
        assert_eq!(
            component
                .matches("aria_controls: branch_subtree_id.clone()")
                .count(),
            2
        );
    }

    #[test]
    fn descendant_lineage_reports_backend_truncation_at_any_level() {
        let truncated_branch = lineage_branch(Vec::new(), true);

        assert!(descendant_branch_has_more(&truncated_branch, 1));
    }

    #[test]
    fn accessible_lineage_recipes_use_the_entire_card_as_a_link() {
        let source = include_str!("recipe_detail.rs");
        let component_marker = ["fn LineageRecipe", "Node("].concat();
        let component = source
            .split(&component_marker)
            .nth(1)
            .expect("lineage recipe node component")
            .split("fn descendant_branch_has_more")
            .next()
            .expect("lineage recipe node body");

        assert!(component.contains("recipe-lineage__node--linked"));
        assert!(component.contains("if let Some(recipe_id) = recipe_id"));
        assert!(component.contains("a {\n                href:"));
        assert!(component.contains("href: format!(\"/recipes/{recipe_id}\")"));
        assert!(component.contains("aria_label: format!(\"Open recipe: {}\", node.title)"));
        assert!(component.contains("class: linked_node_class"));
        assert!(component.contains("else {\n            article {"));
        assert!(!component.contains("class: \"recipe-lineage__node-link\""));
    }
}

// ── Recursive Step Rendering ─────────────────────────────────────────────────

#[derive(Clone, PartialEq, Eq)]
pub(super) struct TimerTarget {
    pub recipe_id: uuid::Uuid,
    pub recipe_title: String,
}

#[component]
fn MethodFlow(
    steps: Vec<RecipeStep>,
    ingredients: Vec<RecipeIngredient>,
    session: Signal<CookingAmounts>,
    #[props(default)] timer_target: Option<TimerTarget>,
) -> Element {
    let multiplier = session.read().multiplier;
    rsx! { FlowDiagram { steps, ingredients, multiplier, timer_target } }
}

#[component]
fn StepTimerPills(step: RecipeStep, step_label: String, target: Option<TimerTarget>) -> Element {
    let active_ctx = crate::components::active_timer_bar::try_active_timers();
    let recipe_id = target
        .as_ref()
        .map_or_else(uuid::Uuid::nil, |t| t.recipe_id);
    let timers = crate::step_timers::step_timers_for_reader(recipe_id, &step);
    if timers.is_empty() {
        return rsx! {};
    }

    rsx! {
        div { class: "step-timers",
            for timer in timers {
                {
                    let base = timer.badge();
                    if let Some(target) = target.clone() {
                        let running_entry = active_ctx.and_then(|ctx| {
                            ctx.store
                                .read()
                                .timers
                                .iter()
                                .find(|entry| entry.key == timer.key)
                                .cloned()
                        });
                        let (phase_attr, display_text, action_label) = match running_entry {
                            Some(entry) => {
                                let now_ms = active_ctx.map_or(0, |ctx| (ctx.now_ms)());
                                let phase = entry.phase(now_ms);
                                let countdown =
                                    crate::step_timers::format_countdown(entry.remaining_ms(now_ms));
                                let (display_text, action_label) = match phase {
                                    crate::step_timers::TimerPhase::Running => (
                                        format!("{base} · {countdown}"),
                                        format!("Pause timer {base}"),
                                    ),
                                    crate::step_timers::TimerPhase::CheckNow => (
                                        format!("Check now · {base} · {countdown}"),
                                        format!("Pause timer {base}"),
                                    ),
                                    crate::step_timers::TimerPhase::Paused => (
                                        format!("Paused · {base} · {countdown}"),
                                        format!("Resume timer {base}"),
                                    ),
                                    crate::step_timers::TimerPhase::Finished => (
                                        format!("Done · {base}"),
                                        format!("Restart timer {base}"),
                                    ),
                                };
                                (phase.as_str(), display_text, action_label)
                            }
                            None => ("idle", base.clone(), format!("Start timer {base}")),
                        };
                        let start_request = crate::step_timers::StartTimer {
                            key: timer.key.clone(),
                            recipe_title: target.recipe_title,
                            step_label: step_label.clone(),
                            label: timer.label.clone(),
                            duration_seconds: timer.duration_seconds,
                            max_duration_seconds: timer.max_duration_seconds,
                        };
                        let key_for_click = timer.key.clone();
                        rsx! {
                            button {
                                key: "{timer.key.timer_id}",
                                r#type: "button",
                                class: "step-timer-pill",
                                "data-phase": phase_attr,
                                "data-detected": timer.detected.to_string(),
                                aria_label: "{action_label}",
                                onclick: move |_| {
                                    let Some(mut ctx) = active_ctx else {
                                        return;
                                    };
                                    let phase = {
                                        let now = (ctx.now_ms)();
                                        ctx.store
                                            .read()
                                            .timers
                                            .iter()
                                            .find(|entry| entry.key == key_for_click)
                                            .map(|entry| entry.phase(now))
                                    };
                                    match phase {
                                        Some(
                                            crate::step_timers::TimerPhase::Running
                                            | crate::step_timers::TimerPhase::CheckNow,
                                        ) => ctx.pause(&key_for_click),
                                        Some(crate::step_timers::TimerPhase::Paused) => {
                                            ctx.resume(&key_for_click);
                                        }
                                        Some(crate::step_timers::TimerPhase::Finished) | None => {
                                            ctx.start(start_request.clone());
                                        }
                                    }
                                },
                                span { class: "step-timer-pill__icon", aria_hidden: "true", "⏱" }
                                span { "{display_text}" }
                            }
                        }
                    } else {
                        rsx! {
                            span {
                                key: "{timer.key.timer_id}",
                                class: "step-timer-badge",
                                "data-detected": timer.detected.to_string(),
                                span { class: "step-timer-pill__icon", aria_hidden: "true", "⏱" }
                                span { "{base}" }
                            }
                        }
                    }
                }
            }
        }
    }
}

/// The same selectable grid powers the method view and embedded examples.
#[component]
pub(super) fn FlowDiagram(
    steps: Vec<RecipeStep>,
    ingredients: Vec<RecipeIngredient>,
    #[props(default = 1.0)] multiplier: f64,
    #[props(default)] inline: bool,
    #[props(default)] initial_step: usize,
    #[props(default)] timer_target: Option<TimerTarget>,
) -> Element {
    use crate::types::StepInput;
    let mut selected = use_signal(|| initial_step);
    let grid = crate::recipe_flow::layout(&ingredients, &steps);
    if grid.is_empty() {
        return rsx! {};
    }
    let ordered = numbered_steps(&steps);
    let portions = crate::portions::display_amounts(&ingredients, &ordered, multiplier);
    let source_label = |input: &StepInput, consumer: Option<crate::types::RecipeNodeId>| {
        let amount = consumer.and_then(|step| portions.get(&(step, input.id())));
        input_label(
            input,
            &ingredients,
            &ordered,
            multiplier,
            amount.map(String::as_str),
        )
    };
    let current = selected().min(ordered.len() - 1);
    let active = ordered[current].step;
    let active_step_label = format!("Step {}", ordered[current].label);
    let progress = ordered[current].progress(current, ordered.len());
    let target_id = timer_target
        .as_ref()
        .map_or_else(uuid::Uuid::nil, |t| t.recipe_id);
    let diagram = rsx! {
        document::Stylesheet { href: asset!("/assets/recipe-flow.css") }
        div { class:"flow-scroll", tabindex:"0", role:"region", aria_label:"Recipe input diagram",
            div { class:"flow-grid",
                for cell in grid {
                    {
                        let style=format!("grid-row: {} / span {}; grid-column: {} / span {}",cell.row,cell.span,cell.column,cell.columns);
                        let related = match cell.input {
                            StepInput::Ingredient{..} => cell.consumer==Some(active.id),
                            StepInput::Step{..} => active.inputs.contains(&cell.input),
                        };
                        match cell.input {
                            StepInput::Ingredient{..} => rsx! {
                                div { class:"flow-food", style:"{style}", "data-related": "{related}",
                                    {source_label(&cell.input,cell.consumer)}
                                }
                            },
                            StepInput::Step{id} => {
                                let position=ordered.iter().position(|item| item.step.id == id).unwrap();
                                let text = &ordered[position].step.text;
                                let number = &ordered[position].label;
                                let cell_timer_badge = if cell.reference {
                                    None
                                } else {
                                    let step_timers = crate::step_timers::step_timers_for_reader(
                                        target_id,
                                        ordered[position].step,
                                    );
                                    step_timers.first().map(|first| {
                                        let range = crate::step_timers::format_timer_range(
                                            first.duration_seconds,
                                            first.max_duration_seconds,
                                        );
                                        if step_timers.len() > 1 {
                                            format!("⏱ {range} +{}", step_timers.len() - 1)
                                        } else {
                                            format!("⏱ {range}")
                                        }
                                    })
                                };
                                rsx!{
                                    button { r#type:"button", style:"{style}", class:"flow-step", aria_pressed:current==position,
                                        "data-related": "{related}", onclick:move |_| selected.set(position),
                                        strong { if cell.reference {"See "} "Step {number}" }
                                        if !cell.reference {span { "{text}" }}
                                        if let Some(badge) = cell_timer_badge {
                                            small { class: "flow-step-timer", "{badge}" }
                                        }
                                    }
                                }
                            }
                        }
                    }
                }
            }
        }
        div {class:"flow-focus", aria_live:"polite",
            strong {"{progress}"}
            p {"{active.text}"}
            for input in &active.inputs {
                span {class: "flow-source", "data-step": matches!(input, StepInput::Step{..}).to_string(), {source_label(input,Some(active.id))}}
            }
            StepTimerPills {
                step: active.clone(),
                step_label: active_step_label,
                target: timer_target.clone(),
            }
            for photo in active.display_photos() {
                EditedRecipeImage { image: photo, class:"recipe-step-photo", loading:"lazy", fallback_fit:"cover".to_string(), alt:"Step photo".to_string(), on_error:move |_| {} }
            }
        }
    };
    if inline {
        return diagram;
    }
    rsx! {
        details { class: "method-flow",
            summary { class: "brand-title",
                PageIcon { kind: PageIconKind::RecipeFlow, compact: true }
                "Visual flow"
            }
            p { class: "flow-help", "Read from left to right. Select a step for details. Repeated inputs refer to the same preparation." }
            {diagram}
        }
    }
}

fn written_method(
    steps: &[RecipeStep],
    ingredients: &[RecipeIngredient],
    multiplier: f64,
    timer_target: Option<&TimerTarget>,
) -> Element {
    let portions = crate::portions::labels(ingredients, steps, multiplier);
    rsx! {
        ol { class: "recipe-detail__steps-list",
            for (index,step) in steps.iter().enumerate() {
                {step_node(step,vec![index],&portions,timer_target)}
            }
        }
    }
}

fn step_node(
    step: &RecipeStep,
    path: Vec<usize>,
    portions: &crate::portions::Labels,
    timer_target: Option<&TimerTarget>,
) -> Element {
    let level = path.len() - 1;
    let step_num = build_step_label(&path);
    let label = format!("{step_num}.");
    let indent = if level == 0 {
        0.0
    } else {
        (level - 1) as f64 * 20.0
    };
    let photos = step.display_photos();

    rsx! {
        li {
            padding: "var(--space-xs) 0",
            margin_left: "{indent}px",
            font_size: "14px",
            color: "var(--text-primary)",
            line_height: "1.6",
            label { class: "method-step",
                input { r#type: "checkbox", aria_label: "Complete step {label}" }
                strong { aria_hidden: "true", "{label}" }
                span { "{step.text}" }
            }

            if let Some(portion)=portions.get(&step.id) {
                div { class:"step-portions", "{portion}" }
            }
            StepTimerPills {
                step: step.clone(),
                step_label: format!("Step {step_num}"),
                target: timer_target.cloned(),
            }
            if !photos.is_empty() {
                div {
                    display: "grid",
                    grid_template_columns: "repeat(auto-fit, minmax(140px, 1fr))",
                    gap: "var(--space-sm)",
                    margin_top: "var(--space-sm)",
                    for (photo_idx, photo) in photos.iter().enumerate() {
                        EditedRecipeImage {
                            key: "{photo_idx}",
                            image: photo.clone(),
                            class: "recipe-step-photo",
                            loading: "lazy",
                            fallback_fit: "cover".to_string(),
                            alt: "Step photo".to_string(),
                            on_error: move |_| {},
                        }
                    }
                }
            }

            if !step.sub_steps.is_empty() {
                ol {
                    padding_left: "0",
                    margin_top: "var(--space-xs)",
                    list_style: "none",
                    for (idx, sub) in step.sub_steps.iter().enumerate() {
                        {step_node(sub,[path.clone(),vec![idx]].concat(),portions,timer_target)}
                    }
                }
            }
        }
    }
}

// ── Recipe Scaler Component (CP12) ───────────────────────────────────────────

#[derive(Clone, Default, PartialEq)]
struct CookingAmounts {
    multiplier: f64,
    servings: Option<f64>,
    amounts: Vec<String>,
}

fn serving_label(servings: f64) -> String {
    let amount = format_amount(servings);
    if amount == "1" {
        "1 serving".into()
    } else {
        format!("{amount} servings")
    }
}

/// Collapsible recipe scaling widget.
///
/// Supports two modes:
/// - Multiplier: user enters a direct multiplier (e.g. 2x, 0.5x)
/// - Target Ingredient: user picks an ingredient and desired amount
#[cfg(any(target_arch = "wasm32", test))]
#[component]
fn RecipeScaler(
    session: Signal<CookingAmounts>,
    #[props(default)] historical: bool,
    #[props(default)] divided: IngredientSplits,
    ingredients: Vec<RecipeIngredient>,
    prep_time_minutes: Option<i32>,
    cook_time_minutes: Option<i32>,
    servings: Option<i32>,
) -> Element {
    let mut is_expanded = use_signal(|| false);
    // A recipe view can contain more than one scaler; labels must remain local.
    let scaler_id = use_hook(|| format!("recipe-scaler-{}", uuid::Uuid::new_v4()));

    // Convert RecipeIngredient -> IngredientRef for ScaleCalculator
    let refs: Vec<IngredientRef> = ingredients
        .iter()
        .map(|ing| IngredientRef {
            amount: ing.amount.clone(),
            unit: ing.unit.clone(),
            name: ing.name.clone(),
        })
        .collect();

    let mut calculator = use_signal(|| {
        ScaleCalculator::new(refs.clone(), servings, prep_time_minutes, cook_time_minutes)
    });
    let mut multiplier_input = use_signal(String::new);
    let mut target_amount_input = use_signal(String::new);
    let mut target_ingredient_idx = use_signal(|| 0_usize);

    // Read calculator state early (clone to own the data)
    let current_mode = calculator.read().mode().clone();
    let current_multiplier = calculator.read().multiplier();

    // Preset multipliers — pre-compute all data for rsx! (no `let` allowed inside rsx!)
    let preset_data: Vec<(f64, &'static str, String)> = [
        (0.5, "½x"),
        (1.0, "1x"),
        (2.0, "2x"),
        (3.0, "3x"),
        (4.0, "4x"),
    ]
    .iter()
    .map(|(mult, label)| {
        let is_active = matches!(current_mode, ScaleMode::Multiplier(_))
            && (current_multiplier - mult).abs() < 0.001;
        let class = if is_active {
            "recipe-scaler__preset recipe-scaler__preset--active".to_string()
        } else {
            "recipe-scaler__preset".to_string()
        };
        (*mult, *label, class)
    })
    .collect();

    // Mode toggle handler
    let on_set_multiplier = move |_| {
        let val = multiplier_input.read().clone();
        if let Some(m) = parse_amount(&val) {
            calculator.with_mut(|calc| calc.set_multiplier(m));
        }
    };

    let on_set_target = move |_| {
        let val = target_amount_input.read().clone();
        if let Some(target) = parse_amount(&val) {
            let idx = target_ingredient_idx();
            calculator.with_mut(|calc| calc.set_target_ingredient(idx, target));
        }
    };

    let on_select_ingredient = move |e: Event<dioxus::events::FormData>| {
        if let Ok(idx) = e.value().parse::<usize>() {
            target_ingredient_idx.set(idx);
        }
    };

    let on_reset = move |_| {
        multiplier_input.set(String::new());
        target_amount_input.set(String::new());
        target_ingredient_idx.set(0);
        calculator.with_mut(|calc| calc.reset());
    };

    // Scaled ingredients — use ScaleCalculator's method (handles non-numeric correctly)
    let mut scaled_ingredients: Vec<ScaledIngredient> = calculator.read().scaled_ingredients();
    for (item, row) in scaled_ingredients.iter_mut().zip(&ingredients) {
        if let Some(scale) = divided
            .get(&row.id)
            .and_then(|split| split.display_scale(current_multiplier))
        {
            item.amount = scale.format(scale.units);
        }
    }
    let scaled_servings = calculator.read().scaled_servings();
    // The mobile checklist must use the same quantities as the desktop scaler.
    let cooking = CookingAmounts {
        multiplier: current_multiplier,
        servings: scaled_servings,
        amounts: scaled_ingredients
            .iter()
            .map(|item| item.amount.clone())
            .collect(),
    };
    use_effect(use_reactive(&cooking, move |value| {
        let mut session = session;
        session.set(value);
    }));
    let scaled_prep = calculator.read().scaled_prep_time();
    let scaled_cook = calculator.read().scaled_cook_time();
    let show_scaled = (current_multiplier - 1.0).abs() > 0.001;

    let scaler_vocab = crate::components::ingredient_vocabulary::state();
    let scaler_index = scaler_vocab.read().index.clone();
    let scaler_ing_ids: Vec<(Option<uuid::Uuid>, Vec<Option<uuid::Uuid>>)> = ingredients
        .iter()
        .map(|ing| {
            let primary = crate::components::vocabulary_icons::resolve_ingredient_id(
                ing.vocabulary_id,
                &ing.name,
                scaler_index.as_deref(),
            );
            let subs = ing
                .substitutes
                .iter()
                .map(|sub| {
                    crate::components::vocabulary_icons::resolve_ingredient_id(
                        sub.vocabulary_id,
                        &sub.name,
                        scaler_index.as_deref(),
                    )
                })
                .collect();
            (primary, subs)
        })
        .collect();
    let scaler_icons = crate::components::vocabulary_icons::use_icons(
        "ingredient",
        true,
        scaler_ing_ids
            .iter()
            .flat_map(|(primary, subs)| primary.iter().chain(subs.iter().flatten()).copied()),
    );

    // Pre-computed option labels for target ingredient select
    let option_labels: Vec<String> = refs
        .iter()
        .map(|r| format!("- {} ({})", r.name, r.amount))
        .collect();

    rsx! {
        div { class: "recipe-scaler",
            div { class: if historical { "mobile-only mobile-scaling" } else { "session-checklist" },
                div { class: "mobile-scaling-heading",
                    if let (Some(base), Some(count)) = (servings.filter(|value| *value > 0), scaled_servings) {
                        span { "Servings" }
                        div { class: "mobile-servings-stepper", role: "group", aria_label: "Scale servings",
                            button { r#type: "button", class: "touch-target", aria_label: "Decrease servings", disabled: count <= 1.0,
                                onclick: move |_| {
                                    let desired = count.ceil() - 1.0;
                                    calculator.with_mut(|calc| calc.set_multiplier(desired / f64::from(base)));
                                }, "−" }
                            strong { aria_live: "polite", {format_amount(count)} }
                            button { r#type: "button", class: "touch-target", aria_label: "Increase servings", disabled: count >= 100.0,
                                onclick: move |_| {
                                    let desired = count.floor() + 1.0;
                                    calculator.with_mut(|calc| calc.set_multiplier(desired / f64::from(base)));
                                }, "+" }
                        }
                    } else { span { "Ingredients · ×" {format_amount(current_multiplier)} } }
                }
                if show_scaled {
                    p { class: "recipe-editor__hint", "Scaled for this session only" }
                }
                ul { class: "recipe-detail__list",
                    for (index, ingredient) in scaled_ingredients.iter().enumerate() {
                        li { class: "recipe-detail__list-item",
                            super::recipe_ingredient_editor::RecipeIngredientLine {
                                divided: divided.contains_key(&ingredients[index].id),
                                ingredient: RecipeIngredient { amount: ingredient.amount.clone(), unit: ingredient.unit.clone(), name: ingredient.name.clone(), ..ingredients[index].clone() },
                                multiplier: current_multiplier,
                                align_quantity: !historical,
                                control_id: "{scaler_id}-check-{index}",
                                icon: scaler_ing_ids.get(index).and_then(|(p, _)| p.and_then(|id| scaler_icons.get(&id).cloned())),
                                substitute_icons: scaler_ing_ids.get(index).map(|(_, subs)| subs.iter().map(|s| s.and_then(|id| scaler_icons.get(&id).cloned())).collect()).unwrap_or_default(),
                            }
                        }
                    }
                }
            }
            // Toggle button
            button {
                class: "recipe-scaler__toggle", aria_expanded: is_expanded(),
                onclick: move |_| is_expanded.set(!is_expanded()),
                svg {
                    width: "16", height: "16", view_box: "0 0 16 16", "aria-hidden": "true",
                    path {
                        d: "M6 3l5 5-5 5", fill: "none", stroke: "currentColor",
                        stroke_width: "2", stroke_linecap: "round", stroke_linejoin: "round",
                    }
                }
                "Scale Recipe"
                span {
                    class: "recipe-scaler__badge",
                    "×" {format_amount(current_multiplier)}
                }
            }

            // Collapsible body
            if is_expanded() {
                div { class: "recipe-scaler__body",
                    // Mode: Multiplier
                    div {
                        label {
                            r#for: "{scaler_id}-multiplier",
                            display: "block",
                            font_size: "13px",
                            font_weight: "600",
                            color: "var(--text-secondary)",
                            margin_bottom: "var(--space-xs)",
                            "Multiplier"
                        }
                        div {
                            display: "flex",
                            gap: "var(--space-sm)",
                            align_items: "center",
                            input {
                                id: "{scaler_id}-multiplier",
                                class: "recipe-scaler__input",
                                r#type: "text",
                                placeholder: "e.g. 2",
                                value: multiplier_input.read().clone(),
                                oninput: move |e| multiplier_input.set(e.value()),
                            }
                            Button {
                                variant: ButtonVariant::Primary,
                                onclick: on_set_multiplier,
                                "Apply"
                                span { class: "sr-only", " multiplier" }
                            }
                        }
                        // Presets
                        div { class: "recipe-scaler__presets",
                            for (mult, label, class) in &preset_data {
                                button {
                                    class: class.clone(),
                                    onclick: {
                                        let mult_val = *mult;
                                        move |_| {
                                            multiplier_input.set(format!("{mult_val}"));
                                            calculator.with_mut(|calc| calc.set_multiplier(mult_val));
                                        }
                                    },
                                    "{label}"
                                }
                            }
                        }
                    }

                    // Mode: Target Ingredient
                    div {
                        margin_top: "var(--space-md)",
                        label {
                            r#for: "{scaler_id}-ingredient",
                            display: "block",
                            font_size: "13px",
                            font_weight: "600",
                            color: "var(--text-secondary)",
                            margin_bottom: "var(--space-xs)",
                            "Or scale by target ingredient"
                        }
                        select {
                            id: "{scaler_id}-ingredient",
                            class: "recipe-scaler__select",
                            onchange: on_select_ingredient,
                            for (idx, label) in option_labels.iter().enumerate() {
                                option { value: idx.to_string(), "{label}" }
                            }
                        }
                        label { r#for: "{scaler_id}-amount", class: "sr-only", "Desired ingredient amount" }
                        div {
                            display: "flex",
                            gap: "var(--space-sm)",
                            align_items: "center",
                            margin_top: "var(--space-xs)",
                            input {
                                id: "{scaler_id}-amount",
                                class: "recipe-scaler__input",
                                r#type: "text",
                                placeholder: "desired amount",
                                value: target_amount_input.read().clone(),
                                oninput: move |e| target_amount_input.set(e.value()),
                            }
                            Button {
                                variant: ButtonVariant::Secondary,
                                onclick: on_set_target,
                                "Apply"
                                span { class: "sr-only", " ingredient amount" }
                            }
                        }
                    }

                    // Scaled meta info
                    if show_scaled {
                        div {
                            margin_top: "var(--space-md)",
                            padding_top: "var(--space-sm)",
                            border_top: "1px solid var(--surface)",
                            display: "flex",
                            flex_wrap: "wrap",
                            gap: "var(--space-sm)",
                            font_size: "13px",
                            color: "var(--text-secondary)",

                            if let Some(s) = scaled_servings {
                                span { UtensilsIcon {} " " {serving_label(s)} }
                            }
                            if let Some(p) = scaled_prep {
                                span { ClockIcon {} " Prep: {p} min" }
                            }
                            if let Some(c) = scaled_cook {
                                span { FlameIcon {} " Cook: {c} min" }
                            }
                        }
                    }

                    // Historical snapshots keep their separate comparison list.
                    if show_scaled && historical {
                        div {
                            margin_top: "var(--space-md)",
                            h3 {
                                font_size: "16px",
                                color: "var(--text-primary)",
                                margin_bottom: "var(--space-xs)",
                                "Scaled Ingredients"
                            }
                            ul {
                                list_style: "none",
                                padding: "0",
                                margin: "0",
                                display: "flex",
                                flex_direction: "column",
                                gap: "var(--space-xs)",
                                for (index, ingredient) in scaled_ingredients.iter().enumerate() {
                                    li {
                                        padding: "var(--space-xs) var(--space-sm)",
                                        font_size: "14px",
                                        color: "var(--text-primary)",
                                        super::recipe_ingredient_editor::RecipeIngredientLine {
                                            divided: divided.contains_key(&ingredients[index].id),
                                            ingredient: RecipeIngredient { amount: ingredient.amount.clone(), unit: ingredient.unit.clone(), name: ingredient.name.clone(), ..ingredients[index].clone() },
                                            multiplier: current_multiplier,
                                            checkable: false,
                                            icon: scaler_ing_ids.get(index).and_then(|(p, _)| p.and_then(|id| scaler_icons.get(&id).cloned())),
                                            substitute_icons: scaler_ing_ids.get(index).map(|(_, subs)| subs.iter().map(|s| s.and_then(|id| scaler_icons.get(&id).cloned())).collect()).unwrap_or_default(),
                                        }
                                    }
                                }
                            }
                        }
                    }

                    // Reset button
                    button {
                        class: "recipe-scaler__reset",
                        onclick: on_reset,
                        "Reset to original"
                    }
                }
            }
        }
    }
}

// ── Helper: conditional RecipeScaler rendering ───────────────────────────────

/// Render the RecipeScaler widget on WASM; empty element on server.
fn render_recipe_scaler(
    #[allow(unused_variables)] session: Signal<CookingAmounts>,
    #[allow(unused_variables)] historical: bool,
    #[allow(unused_variables)] divided: IngredientSplits,
    ingredients: &[RecipeIngredient],
    #[allow(unused_variables)] prep_time_minutes: Option<i32>,
    #[allow(unused_variables)] cook_time_minutes: Option<i32>,
    #[allow(unused_variables)] servings: Option<i32>,
) -> Element {
    if ingredients.is_empty() {
        return rsx! {};
    }
    #[cfg(target_arch = "wasm32")]
    {
        rsx! {
            RecipeScaler {
                session,
                historical,divided,
                ingredients: ingredients.to_vec(),
                prep_time_minutes,
                cook_time_minutes,
                servings,
            }
        }
    }
    #[cfg(not(target_arch = "wasm32"))]
    {
        rsx! {}
    }
}

// ── Helper: conditional Equipment rendering ────────────────────────────

/// Render the equipment section if present.
fn render_equipment(equipment: &[RecipeEquipment]) -> Element {
    if equipment.is_empty() {
        return rsx! {};
    }
    rsx! {
        RecipeEquipmentSection { equipment: equipment.to_vec() }
    }
}

#[component]
fn RecipeEquipmentSection(equipment: Vec<RecipeEquipment>) -> Element {
    let eq_ids: Vec<Option<uuid::Uuid>> = equipment
        .iter()
        .map(|item| noms::equipment::exact_id(&item.name))
        .collect();
    let eq_icons = crate::components::vocabulary_icons::use_icons(
        "equipment",
        true,
        eq_ids.iter().flatten().copied(),
    );

    rsx! {
        div { class: "recipe-detail__equipment-section",
            h2 { class: "recipe-detail__section-title", "Equipment" }
            ul { class: "recipe-detail__list",
                for (index, item) in equipment.iter().enumerate() {
                    li { class: "recipe-detail__list-item",
                        if let Some(src) = eq_ids.get(index).and_then(|id| id.and_then(|u| eq_icons.get(&u))) {
                            span { class: "recipe-equipment-row",
                                img { class: "vocabulary-icon vocabulary-icon--ingredient", src: src.clone(), alt: "", width: 24, height: 24 }
                                "{item.name}"
                            }
                        } else {
                            "• {item.name}"
                        }
                    }
                }
            }
        }
    }
}

#[component]
fn RecipeIngredientsList(ingredients: Vec<RecipeIngredient>, divided: IngredientSplits) -> Element {
    let vocab = crate::components::ingredient_vocabulary::state();
    let index = vocab.read().index.clone();
    let ing_ids: Vec<(Option<uuid::Uuid>, Vec<Option<uuid::Uuid>>)> = ingredients
        .iter()
        .map(|ing| {
            let primary = crate::components::vocabulary_icons::resolve_ingredient_id(
                ing.vocabulary_id,
                &ing.name,
                index.as_deref(),
            );
            let subs = ing
                .substitutes
                .iter()
                .map(|sub| {
                    crate::components::vocabulary_icons::resolve_ingredient_id(
                        sub.vocabulary_id,
                        &sub.name,
                        index.as_deref(),
                    )
                })
                .collect();
            (primary, subs)
        })
        .collect();
    let icons = crate::components::vocabulary_icons::use_icons(
        "ingredient",
        true,
        ing_ids
            .iter()
            .flat_map(|(primary, subs)| primary.iter().chain(subs.iter().flatten()).copied()),
    );
    rsx! {
        ul { class: "recipe-detail__list",
            for (idx, ing) in ingredients.iter().enumerate() {
                li { class: "recipe-detail__list-item",
                    super::recipe_ingredient_editor::RecipeIngredientLine {
                        divided: divided.contains_key(&ing.id),
                        ingredient: ing.clone(),
                        icon: ing_ids.get(idx).and_then(|(p, _)| p.and_then(|id| icons.get(&id).cloned())),
                        substitute_icons: ing_ids.get(idx).map(|(_, subs)| subs.iter().map(|s| s.and_then(|id| icons.get(&id).cloned())).collect()).unwrap_or_default(),
                    }
                }
            }
        }
    }
}

// ── Image Slider ─────────────────────────────────────────────────────────────

#[component]
fn RecipeAlbumPhoto(images: Vec<crate::types::RecipeImage>, title: String) -> Element {
    let mut current_index = use_signal(|| 0);
    let mut failed_image_url = use_signal(|| None::<String>);
    if images.is_empty() {
        return rsx! {
            div { class: "recipe-album__photo-placeholder", role: "img", aria_label: "No photo for {title}",
                UtensilsIcon {}
                span { "No recipe photo yet" }
            }
        };
    }

    let total = images.len();

    // Pre-compute reactive values for rsx! (no closures allowed in attributes)
    let current_image = images[current_index().min(total - 1)].clone();
    let current_image_url = current_image.url.clone();
    let show_left_arrow = current_index() > 0;
    let show_right_arrow = current_index() < total - 1;
    let dot_classes: Vec<String> = (0..total)
        .map(|i| {
            if i == current_index() {
                "recipe-image-slider__dot recipe-image-slider__dot--active".to_string()
            } else {
                "recipe-image-slider__dot".to_string()
            }
        })
        .collect();

    rsx! {
        div { class: "recipe-image-slider", role: "region", aria_label: "Photos of {title}",
            div { class: "recipe-image-slider__viewport",
                if failed_image_url().as_ref() == Some(&current_image_url) {
                    div { class: "recipe-album__photo-placeholder", role: "img", aria_label: "Photo unavailable for {title}",
                        UtensilsIcon {}
                        span { "Recipe photo unavailable" }
                    }
                } else {
                  EditedRecipeImage {
                    image: current_image,
                    class: "recipe-image-slider__image",
                    alt: format!("{} — photo {} of {}", title, current_index().min(total - 1) + 1, total),
                    loading: "eager".to_string(),
                    fallback_fit: "cover".to_string(),
                    on_error: move |_| failed_image_url.set(Some(current_image_url.clone())),
                  }
                }
            }

            if total > 1 {
                if show_left_arrow {
                    button {
                        class: "recipe-image-slider__arrow recipe-image-slider__arrow--left",
                        r#type: "button",
                        aria_label: "Previous recipe photo",
                        onclick: move |_| {
                            current_index.set(current_index().saturating_sub(1));
                        },
                        "<"
                    }
                }

                if show_right_arrow {
                    button {
                        class: "recipe-image-slider__arrow recipe-image-slider__arrow--right",
                        r#type: "button",
                        aria_label: "Next recipe photo",
                        onclick: move |_| {
                            current_index.set((current_index() + 1).min(total - 1));
                        },
                        ">"
                    }
                }

                div { class: "recipe-image-slider__dots",
                    for (i, cls) in dot_classes.iter().enumerate() {
                        button {
                            class: "{cls}",
                            r#type: "button",
                            aria_label: "Show recipe photo {i + 1}",
                            aria_pressed: current_index() == i,
                            onclick: move |_| { current_index.set(i); },
                        }
                    }
                }
            }
        }
    }
}

#[component]
fn LineageRecipeNode(node: RecipeLineageNode, is_current: bool) -> Element {
    let node_class = if is_current {
        "recipe-lineage__node recipe-lineage__current"
    } else if node.is_redacted {
        "recipe-lineage__node recipe-lineage__node--redacted"
    } else if node.is_deleted {
        "recipe-lineage__node recipe-lineage__node--deleted"
    } else {
        "recipe-lineage__node"
    };
    let status = if node.is_redacted {
        Some("Private")
    } else if node.is_deleted {
        Some("Deleted")
    } else if is_current {
        Some("Current")
    } else {
        None
    };
    let recipe_id = node.recipe_id;
    let linked_node_class = format!("{node_class} recipe-lineage__node--linked");
    let node_content = rsx! {
        if let Some(image_url) = &node.image_url {
            img {
                class: "recipe-lineage__thumbnail",
                src: image_url.clone(),
                alt: "",
                loading: "lazy",
            }
        } else {
            div {
                class: "recipe-lineage__thumbnail recipe-lineage__thumbnail-placeholder",
                aria_hidden: "true",
                UtensilsIcon {}
            }
        }
        div { class: "recipe-lineage__node-content",
            div { class: "recipe-lineage__node-heading",
                strong { class: "recipe-lineage__node-title", "{node.title}" }
                if let Some(status) = status {
                    span { class: "recipe-lineage__status", "{status}" }
                }
            }
            if let Some(username) = &node.owner_username {
                span { class: "recipe-lineage__owner", "@{username}" }
            }
            if let Some(version_number) = node.forked_from_version_number {
                span { class: "recipe-lineage__fork-point", "Forked from v{version_number}" }
            }
            if let Some(message) = &node.fork_message {
                if !message.trim().is_empty() {
                    p { class: "recipe-lineage__message", "{message}" }
                }
            }
        }
    };

    rsx! {
        if let Some(recipe_id) = recipe_id {
            a {
                href: format!("/recipes/{recipe_id}"),
                class: linked_node_class,
                aria_label: format!("Open recipe: {}", node.title),
                {node_content}
            }
        } else {
            article {
                class: node_class,
                {node_content}
            }
        }
    }
}

fn descendant_branch_has_more(branch: &RecipeLineageBranch, depth: usize) -> bool {
    branch.truncated || (depth >= LINEAGE_DESCENDANT_DISPLAY_DEPTH && !branch.children.is_empty())
}

fn descendant_paths_breadth_first(
    descendants: &[RecipeLineageBranch],
    maximum_depth: usize,
) -> Vec<Vec<usize>> {
    let mut paths = Vec::new();
    let mut pending = VecDeque::new();

    for (root_index, branch) in descendants.iter().enumerate() {
        pending.push_back((vec![root_index], branch, 1));
    }

    while let Some((path, branch, depth)) = pending.pop_front() {
        paths.push(path.clone());
        if depth >= maximum_depth {
            continue;
        }

        for (child_index, child) in branch.children.iter().enumerate() {
            let mut child_path = path.clone();
            child_path.push(child_index);
            pending.push_back((child_path, child, depth + 1));
        }
    }

    paths
}

fn path_is_strict_descendant(path: &[usize], ancestor_path: &[usize]) -> bool {
    path.len() > ancestor_path.len() && path.starts_with(ancestor_path)
}

fn next_hidden_descendant_paths(
    all_paths: &[Vec<usize>],
    visible_paths: &[Vec<usize>],
    ancestor_path: &[usize],
) -> Vec<Vec<usize>> {
    all_paths
        .iter()
        .filter(|path| {
            path_is_strict_descendant(path, ancestor_path) && !visible_paths.contains(path)
        })
        .take(LINEAGE_DESCENDANT_EXPANSION_SIZE)
        .cloned()
        .collect()
}

fn branch_has_hidden_direct_children(
    branch: &RecipeLineageBranch,
    branch_path: &[usize],
    visible_paths: &[Vec<usize>],
) -> bool {
    branch.children.iter().enumerate().any(|(index, _)| {
        let mut child_path = branch_path.to_vec();
        child_path.push(index);
        !visible_paths.contains(&child_path)
    })
}

fn collapse_revealed_descendant_paths(
    revealed_paths: &[Vec<usize>],
    branch_path: &[usize],
) -> Vec<Vec<usize>> {
    revealed_paths
        .iter()
        .filter(|path| !path_is_strict_descendant(path, branch_path))
        .cloned()
        .collect()
}

#[component]
fn LineageDescendant(
    branch: RecipeLineageBranch,
    depth: usize,
    path: Vec<usize>,
    visible_paths: Vec<Vec<usize>>,
    all_descendant_paths: Vec<Vec<usize>>,
    initial_visible_paths: Vec<Vec<usize>>,
    mut revealed_descendant_paths: Signal<Vec<Vec<usize>>>,
) -> Element {
    let branch_subtree_id = format!(
        "fork-lineage-descendants-{}",
        path.iter()
            .map(usize::to_string)
            .collect::<Vec<_>>()
            .join("-"),
    );
    let visible_children = if depth < LINEAGE_DESCENDANT_DISPLAY_DEPTH {
        branch
            .children
            .iter()
            .enumerate()
            .filter_map(|(child_index, child)| {
                let mut child_path = path.clone();
                child_path.push(child_index);
                visible_paths
                    .contains(&child_path)
                    .then(|| (child.clone(), child_path))
            })
            .collect::<Vec<_>>()
    } else {
        Vec::new()
    };
    let has_more = descendant_branch_has_more(&branch, depth);

    rsx! {
        li { class: "recipe-lineage__branch",
            LineageRecipeNode { node: branch.node.clone(), is_current: false }
            div {
                id: branch_subtree_id.clone(),
                class: "recipe-lineage__subtree",
                if !visible_children.is_empty() {
                    ul { class: "recipe-lineage__children",
                        for (child, child_path) in visible_children {
                            LineageDescendant {
                                branch: child,
                                depth: depth + 1,
                                path: child_path,
                                visible_paths: visible_paths.clone(),
                                all_descendant_paths: all_descendant_paths.clone(),
                                initial_visible_paths: initial_visible_paths.clone(),
                                revealed_descendant_paths,
                            }
                        }
                    }
                }
            }
            {
                let branch_has_hidden_children = branch_has_hidden_direct_children(
                    &branch,
                    &path,
                    &visible_paths,
                );
                let branch_next_paths = next_hidden_descendant_paths(
                    &all_descendant_paths,
                    &visible_paths,
                    &path,
                );
                let branch_next_batch_size = branch_next_paths.len();
                let branch_recipe_noun = if branch_next_batch_size == 1 {
                    "recipe"
                } else {
                    "recipes"
                };
                let branch_has_revealed_descendants = revealed_descendant_paths()
                    .iter()
                    .any(|revealed_path| path_is_strict_descendant(revealed_path, &path));
                let branch_title = branch.node.title.clone();
                let expand_label = format!(
                    "Show {branch_next_batch_size} more {branch_recipe_noun} forked from {branch_title}",
                );
                let collapse_label = format!("Collapse descendants of {branch_title}");
                let path_for_collapse = path.clone();

                rsx! {
                    if branch_has_hidden_children || branch_has_revealed_descendants {
                        div { class: "recipe-lineage__branch-controls",
                            if branch_has_hidden_children {
                                button {
                                    r#type: "button",
                                    class: "recipe-lineage__control-button recipe-lineage__control-button--branch",
                                    aria_label: expand_label,
                                    aria_controls: branch_subtree_id.clone(),
                                    aria_expanded: branch_has_revealed_descendants,
                                    onclick: move |_| {
                                        let mut revealed_paths = revealed_descendant_paths();
                                        for path in &branch_next_paths {
                                            if !initial_visible_paths.contains(path)
                                                && !revealed_paths.contains(path)
                                            {
                                                revealed_paths.push(path.clone());
                                            }
                                        }
                                        revealed_descendant_paths.set(revealed_paths);
                                    },
                                    "Show {branch_next_batch_size} more"
                                }
                            }
                            if branch_has_revealed_descendants {
                                button {
                                    r#type: "button",
                                    class: "recipe-lineage__control-button recipe-lineage__control-button--branch recipe-lineage__control-button--secondary",
                                    aria_label: collapse_label,
                                    aria_controls: branch_subtree_id.clone(),
                                    onclick: move |_| {
                                        revealed_descendant_paths.set(
                                            collapse_revealed_descendant_paths(
                                                &revealed_descendant_paths(),
                                                &path_for_collapse,
                                            ),
                                        );
                                    },
                                    "Collapse"
                                }
                            }
                        }
                    }
                }
            }
            if has_more {
                span {
                    class: "recipe-lineage__truncated",
                    role: "status",
                    "More recipes forked from this branch"
                }
            }
        }
    }
}

#[component]
fn ForkLineage(lineage: RecipeLineageView) -> Element {
    let mut revealed_descendant_paths = use_signal(Vec::<Vec<usize>>::new);
    let all_descendant_paths =
        descendant_paths_breadth_first(&lineage.descendants, LINEAGE_DESCENDANT_DISPLAY_DEPTH);
    let total_descendant_count = all_descendant_paths.len();
    let initial_visible_paths = all_descendant_paths
        .iter()
        .take(LINEAGE_INITIAL_VISIBLE_DESCENDANTS)
        .cloned()
        .collect::<Vec<_>>();
    let mut visible_paths = initial_visible_paths.clone();
    for path in revealed_descendant_paths() {
        if !visible_paths.contains(&path) {
            visible_paths.push(path);
        }
    }
    let displayed_descendant_count = visible_paths.len();
    let visible_roots = lineage
        .descendants
        .iter()
        .enumerate()
        .filter_map(|(root_index, branch)| {
            let path = vec![root_index];
            visible_paths
                .contains(&path)
                .then(|| (branch.clone(), path))
        })
        .collect::<Vec<_>>();
    let hidden_descendant_count = total_descendant_count - displayed_descendant_count;
    let root_next_paths = next_hidden_descendant_paths(&all_descendant_paths, &visible_paths, &[]);
    let root_next_batch_size = root_next_paths.len();
    let root_recipe_noun = if root_next_batch_size == 1 {
        "recipe"
    } else {
        "recipes"
    };
    let can_collapse = !revealed_descendant_paths().is_empty();
    let root_title = lineage.current.title.clone();
    let root_expand_label =
        format!("Show {root_next_batch_size} more {root_recipe_noun} forked from {root_title}",);

    rsx! {
        Card {
            details {
                class: "recipe-lineage",
                aria_labelledby: "fork-lineage-title",
                summary { class: "recipe-lineage__header",
                    div {
                        h2 {
                            id: "fork-lineage-title",
                            class: "recipe-detail__section-title",
                            "Fork lineage"
                        }
                        p {
                            "Trace this recipe back to its source and explore recipes forked from it."
                        }
                    }
                }

                div { class: "recipe-lineage__flow",
                    div { class: "recipe-lineage__group recipe-lineage__ancestors",
                        h3 { "Ancestors" }
                        if lineage.ancestors.is_empty() {
                            p { class: "recipe-lineage__empty", "This is the original recipe." }
                        }
                        ol { class: "recipe-lineage__ancestor-list",
                            if !lineage.ancestors.is_empty() {
                                for ancestor in lineage.ancestors.clone() {
                                    li {
                                        LineageRecipeNode {
                                            node: ancestor,
                                            is_current: false,
                                        }
                                    }
                                }
                            }
                            li { class: "recipe-lineage__ancestor-current",
                                LineageRecipeNode {
                                    node: lineage.current.clone(),
                                    is_current: true,
                                }
                            }
                        }
                    }

                    div { class: "recipe-lineage__group recipe-lineage__descendants",
                        h3 { "Descendants" }
                        if lineage.descendants.is_empty() {
                            p { class: "recipe-lineage__empty", "No published forks yet." }
                        } else {
                            ul {
                                id: "fork-lineage-descendants",
                                class: "recipe-lineage__descendant-list",
                                for (descendant, path) in visible_roots {
                                    LineageDescendant {
                                        branch: descendant,
                                        depth: 1,
                                        path,
                                        visible_paths: visible_paths.clone(),
                                        all_descendant_paths: all_descendant_paths.clone(),
                                        initial_visible_paths: initial_visible_paths.clone(),
                                        revealed_descendant_paths,
                                    }
                                }
                            }

                            if hidden_descendant_count > 0 || can_collapse {
                                div { class: "recipe-lineage__controls",
                                    span {
                                        class: "recipe-lineage__count",
                                        aria_live: "polite",
                                        "Showing {displayed_descendant_count} of {total_descendant_count} descendants"
                                    }
                                    div { class: "recipe-lineage__control-actions",
                                        if hidden_descendant_count > 0 {
                                            button {
                                                r#type: "button",
                                                class: "recipe-lineage__control-button",
                                                aria_controls: "fork-lineage-descendants",
                                                aria_label: root_expand_label,
                                                aria_expanded: can_collapse,
                                                onclick: move |_| {
                                                    let mut revealed_paths = revealed_descendant_paths();
                                                    for path in &root_next_paths {
                                                        if !initial_visible_paths.contains(path)
                                                            && !revealed_paths.contains(path)
                                                        {
                                                            revealed_paths.push(path.clone());
                                                        }
                                                    }
                                                    revealed_descendant_paths.set(revealed_paths);
                                                },
                                                "Show {root_next_batch_size} more"
                                            }
                                        }
                                        if can_collapse {
                                            button {
                                                r#type: "button",
                                                class: "recipe-lineage__control-button recipe-lineage__control-button--secondary",
                                                aria_controls: "fork-lineage-descendants",
                                                onclick: move |_| {
                                                    revealed_descendant_paths.set(Vec::new());
                                                },
                                                "Collapse to first {LINEAGE_INITIAL_VISIBLE_DESCENDANTS}"
                                            }
                                        }
                                    }
                                }
                            }
                        }
                    }
                }

                if lineage.node_limit_reached {
                    p {
                        class: "recipe-lineage__limit-notice",
                        role: "status",
                        "This lineage is too large to display in full. Showing the first branches only."
                    }
                }
            }
        }
    }
}

// ── Component ────────────────────────────────────────────────────────────────

/// Single recipe detail page.
///
/// Publicly accessible: tries public endpoint first, falls back to authenticated.
#[component]
pub fn RecipeDetail(id: String) -> Element {
    // Replace resource captures and cancel scope-owned requests when the recipe
    // changes, including A → B → A. A keyed fragment reconciles actual visits.
    rsx! {
        for requested_id in [id] {
            RecipeDetailContents { key: "{requested_id}", id: requested_id }
        }
    }
}

#[component]
fn RecipeDetailContents(id: String) -> Element {
    let form_account = crate::auth::account_binding::use_form_account();
    // ── Resources ────────────────────────────────────────────────────────
    let auth = use_auth();
    let mut planning = use_signal(|| false);
    let mut plan_feedback = use_signal(|| None::<(String, String)>);
    crate::components::ingredient_vocabulary::use_editor_vocabulary();

    // Clone id before each use_resource to avoid move issues.
    // The closure is FnMut (called potentially multiple times), so we clone
    // the captured value inside the closure body before the async block.
    let id_for_recipe = id.clone();
    let auth_for_recipe = auth.clone();
    let mut recipe_resource = use_resource(move || {
        let rid = id_for_recipe.clone();
        let auth = auth_for_recipe.clone();
        async move {
            match get_public_recipe(rid.clone()).await {
                Ok(recipe) => Ok(recipe),
                Err(public_error) if auth.is_authenticated => {
                    tracing::debug!(
                        error = ?public_error,
                        "Public recipe lookup failed; retrying the owner endpoint"
                    );
                    get_recipe(rid).await
                }
                Err(public_error) => Err(public_error),
            }
        }
    });

    // Owner username resource
    let id_for_owner = id.clone();
    let owner_username_resource = use_resource(move || {
        let oid = id_for_owner.clone();
        async move { get_recipe_owner_username(oid).await }
    });
    let id_for_attribution = id.clone();
    let attribution_resource = use_resource(move || {
        let recipe_id = id_for_attribution.clone();
        async move { get_fork_attribution(recipe_id).await }
    });
    let id_for_versions = id.clone();
    let mut versions_resource = use_resource(move || {
        let recipe_id = id_for_versions.clone();
        async move {
            get_recipe_versions_api(recipe_id, None, crate::types::VERSION_HISTORY_PAGE_SIZE).await
        }
    });
    let id_for_lineage = id.clone();
    let mut lineage_resource = use_resource(move || {
        let recipe_id = id_for_lineage.clone();
        let descendant_depth = LINEAGE_DESCENDANT_DISPLAY_DEPTH as i32;
        async move { get_recipe_lineage(recipe_id, Some(descendant_depth)).await }
    });
    let mut exporting = use_signal(|| false);
    let mut cooking = use_signal(|| false);
    let session = use_signal(CookingAmounts::default);
    let mut fork_error = use_signal(|| Option::<String>::None);
    let mut restoring_version = use_signal(|| Option::<i32>::None);
    let mut restore_error = use_signal(|| Option::<(i32, String)>::None);
    let mut expanded_version_difference = use_signal(|| Option::<i32>::None);
    let mut version_difference = use_signal(|| Option::<RecipeVersionComparison>::None);
    let mut version_difference_error = use_signal(|| Option::<String>::None);
    let mut is_loading_version_difference = use_signal(|| false);
    let mut history_continuation = use_signal(HistoryContinuation::default);
    let mut is_forking = use_signal(|| false);
    let mut selected_visibility = use_signal(|| "private".to_string());
    let mut is_saving_visibility = use_signal(|| false);
    let mut visibility_feedback = use_signal(|| Option::<Result<(), String>>::None);
    let mut recipe_retry_requested = use_signal(|| false);

    // Tags (signal-based, loaded conditionally based on ownership)
    let tags = use_signal(|| Option::<Vec<String>>::None);
    let tags_error = use_signal(|| Option::<String>::None);

    use_effect(move || {
        let recipe_result = recipe_resource.read().clone();
        if let Some(Ok(recipe)) = recipe_result {
            // Only a new recipe result should resynchronize the selection.
            // Subscribing to pending completion would erase a failed edit.
            if !*is_saving_visibility.peek()
                && visibility_selection_differs_from_recipe(
                    selected_visibility,
                    recipe.owner_visibility(),
                )
            {
                selected_visibility.set(recipe.owner_visibility().to_owned());
            }
        }
    });

    // Load tags once recipe is available
    let id_for_tags_effect = id.clone();
    use_effect(move || {
        let recipe_result = recipe_resource.read().clone();
        let Some(Ok(ref recipe)) = recipe_result else {
            return;
        };

        let auth = use_auth();
        let is_owner = auth.current_user_id == Some(recipe.user_id);
        let rid = id_for_tags_effect.clone();
        let mut tag_signal = tags;
        let mut tag_err = tags_error;

        spawn(async move {
            if is_owner {
                match get_recipe_tags(rid).await {
                    Ok(t) => tag_signal.set(Some(t)),
                    Err(e) => tag_err.set(Some(e.to_string())),
                }
            } else {
                match get_public_recipe_tags_by_id(rid).await {
                    Ok(t) => tag_signal.set(Some(t)),
                    Err(e) => tag_err.set(Some(e.to_string())),
                }
            }
        });
    });

    // ── Delete state ─────────────────────────────────────────────────────
    let mut delete_confirmation_open = use_signal(|| false);
    let mut is_deleting = use_signal(|| false);
    let mut delete_error = use_signal(|| Option::<String>::None);

    // ── Extract resource states ──────────────────────────────────────────
    let recipe_pending = *recipe_resource.state().read() == UseResourceState::Pending;
    let any_pending = recipe_pending;

    // Read resource results to avoid borrow issues in rsx!
    let recipe_result: Option<Result<Recipe, ServerFnError>> = recipe_resource.read().clone();

    // ── Derived state ────────────────────────────────────────────────────
    let recipe = recipe_result.as_ref().and_then(|r| r.as_ref().ok());

    // Determine error message (if any)
    let error_message = recipe_result
        .as_ref()
        .and_then(|result| result.as_ref().err())
        .map(recipe_access_error_message);

    // ── Auth context for ownership check ─────────────────────────────────
    let is_owner = recipe
        .map(|r| auth.current_user_id == Some(r.user_id))
        .unwrap_or(false);

    // Owner username: use owner's own username if they're viewing,
    // otherwise use the fetched owner username from the resource.
    let owner_username = if is_owner {
        auth.current_user.as_ref().map(|u| u.username.clone())
    } else {
        owner_username_resource
            .read()
            .clone()
            .and_then(|r| r.ok())
            .flatten()
    };
    let attribution: Option<ForkAttribution> = attribution_resource
        .read()
        .clone()
        .and_then(Result::ok)
        .flatten();
    // State subscriptions announce retries even while Resource retains its
    // last error. Optional read failures must not masquerade as empty content.
    let versions_pending = *versions_resource.state().read() == UseResourceState::Pending;
    let lineage_pending = *lineage_resource.state().read() == UseResourceState::Pending;
    let versions_result = versions_resource.read().clone();
    let lineage_result = lineage_resource.read().clone();
    let versions_failed = matches!(versions_result, Some(Err(_)));
    let lineage_failed = matches!(lineage_result, Some(Err(_)));
    let initial_version_page = versions_result.and_then(Result::ok).unwrap_or_default();
    let mut versions = initial_version_page.items.clone();
    versions.extend(history_continuation.read().items.iter().cloned());
    let next_version_cursor = if history_continuation.read().requested {
        history_continuation.read().next_before_version_number
    } else {
        initial_version_page.next_before_version_number
    };
    let recipe_id_for_older_versions = id.clone();
    let load_older_versions = move |_| {
        let initial_cursor = versions_resource
            .peek()
            .as_ref()
            .and_then(|result| result.as_ref().ok())
            .and_then(|page| page.next_before_version_number);
        let Some(before_version_number) = history_continuation.write().begin(initial_cursor) else {
            return;
        };
        let recipe_id = recipe_id_for_older_versions.clone();
        spawn(async move {
            let result = get_recipe_versions_api(
                recipe_id,
                Some(before_version_number),
                crate::types::VERSION_HISTORY_PAGE_SIZE,
            )
            .await
            .map_err(|_| ());
            history_continuation.write().finish(result);
        });
    };
    let lineage = lineage_result.and_then(Result::ok);
    let recipe_id_for_visibility = id.clone();
    let save_visibility = move |_| {
        if *is_saving_visibility.peek() {
            return;
        }
        let recipe_id = recipe_id_for_visibility.clone();
        let visibility = selected_visibility();
        is_saving_visibility.set(true);
        visibility_feedback.set(None);
        spawn(async move {
            match update_recipe_visibility(form_account(), recipe_id, visibility).await {
                Ok(updated_recipe) => {
                    visibility_feedback.set(Some(Ok(())));
                    // The API already returned the authoritative value. Keep
                    // the page and focused control mounted instead of refetching.
                    *recipe_resource.write() = Some(Ok(updated_recipe));
                }
                Err(error) => {
                    visibility_feedback.set(Some(Err(recipe_mutation_feedback(
                        RecipeMutation::Visibility,
                        &error,
                    )
                    .to_string())));
                }
            }
            is_saving_visibility.set(false);
        });
    };

    let id_for_fork = id.clone();
    let on_fork = move |_| {
        if *is_forking.peek() {
            return;
        }
        is_forking.set(true);
        fork_error.set(None);
        let recipe_id = id_for_fork.clone();
        spawn(async move {
            match fork_recipe(form_account(), recipe_id, None).await {
                #[allow(unused_variables)]
                Ok(draft) =>
                {
                    #[cfg(target_arch = "wasm32")]
                    if let Some(window) = web_sys::window() {
                        let _ = window
                            .location()
                            .set_href(&format!("/recipes/drafts/{}/edit", draft.id));
                    }
                }
                Err(error) => {
                    fork_error.set(Some(
                        recipe_mutation_feedback(RecipeMutation::Fork, &error).to_string(),
                    ));
                    is_forking.set(false);
                }
            }
        });
    };

    // ── Delete handler ───────────────────────────────────────────────────
    let id_for_delete = id.clone();
    let on_delete = move |_| {
        if !is_owner || *is_deleting.peek() {
            return;
        }
        delete_confirmation_open.set(true);
    };
    let cancel_delete = move |_| {
        if !*is_deleting.peek() {
            delete_confirmation_open.set(false);
        }
    };
    let confirm_delete = move |_| {
        // Opening/dismissing the dialog never deletes. Only this separately
        // confirmed action can claim a request, while this visit still owns it.
        if !is_owner || !*delete_confirmation_open.peek() {
            return;
        }
        if !claim_recipe_deletion(is_deleting, true) {
            return;
        }
        delete_error.set(None);
        let recipe_id = id_for_delete.clone();
        spawn(async move {
            match delete_recipe(form_account(), recipe_id).await {
                Ok(()) =>
                {
                    #[cfg(target_arch = "wasm32")]
                    if let Some(window) = web_sys::window() {
                        let _ = window.location().set_href("/dashboard");
                    }
                }
                Err(error) => {
                    delete_error.set(Some(
                        recipe_mutation_feedback(RecipeMutation::Delete, &error).to_string(),
                    ));
                    is_deleting.set(false);
                }
            }
        });
    };

    // ── Render: loading ──────────────────────────────────────────────────
    if any_pending && error_message.is_none() {
        return rsx! {
            div { class: "container",
                div {
                    display: "flex",
                    flex_direction: "column",
                    align_items: "center",
                    justify_content: "center",
                    min_height: "300px",
                    LoadingSpinner {}
                    p {
                        margin_top: "var(--space-md)",
                        color: "var(--text-secondary)",
                        "Loading recipe..."
                    }
                }
            }
        };
    }

    // ── Render: error ────────────────────────────────────────────────────
    if error_message.is_some() {
        return render_recipe_unavailable(
            recipe_pending,
            EventHandler::new(move |_| {
                if !recipe_resource.pending() {
                    recipe_retry_requested.set(true);
                    recipe_resource.restart();
                }
            }),
        );
    }

    // ── Render: content ──────────────────────────────────────────────────
    let Some(recipe) = recipe else {
        // Should not reach here if logic is correct, but guard anyway
        return rsx! {
            div { class: "container",
                Card {
                    div {
                        text_align: "center",
                        color: "var(--error-ink)",
                        "Unable to load recipe."
                    }
                }
            }
        };
    };

    let divided = ingredient_splits(&recipe.ingredients, &recipe.instructions);
    let relative_time = format_relative_time(recipe.created_at);
    let fork_sign_in_url = fork_sign_in_url(&recipe.id.to_string());

    rsx! {
        document::Link { rel: "stylesheet", href: asset!("/assets/recipe-detail.css") }
        div { class: "recipe-detail container",
            id: "recipe-detail-content", tabindex: "-1",
            onmounted: move |event| async move {
                if recipe_retry_requested.replace(false) {
                    let _ = event.data.set_focus(true).await;
                }
            },
            if exporting() {
                super::recipe_json_controls::RecipeJsonExport { recipe_id: recipe.id.to_string(), open: exporting }
            }
            if planning() {
                super::meal_plan::QuickAddMealPlanModal {
                    recipe_id: recipe.id,
                    recipe_title: recipe.title.clone(),
                    version_number: None,
                    base_servings: recipe.servings,
                    scale_multiplier: session.read().multiplier,
                    on_close: move |_| planning.set(false),
                    on_added: move |added: (String, String)| {
                        planning.set(false);
                        plan_feedback.set(Some(added));
                    },
                }
            }
            CookingReader { open: cooking, session, recipe_id: recipe.id.to_string(), title: recipe.title.clone(), ingredients: recipe.ingredients.clone(), steps: recipe.instructions.clone() }
            header { class: "recipe-hero",
                if !recipe.images.is_empty() {
                    RecipeAlbumPhoto { images: recipe.images.clone(), title: recipe.title.clone() }
                }
                div { class: "recipe-overview",
                    h1 { "{recipe.title}" }
                    if let Some(desc) = recipe.description.as_ref().filter(|d| !d.is_empty()) {
                        p { class: "recipe-detail__description", "{desc}" }
                    }
                    {recipe_facts(recipe.prep_time_minutes, recipe.cook_time_minutes, recipe.servings, session)}
                    if let Some((plan_week, msg)) = plan_feedback() {
                        p { class: "meal-plan-banner", role: "status",
                            span { "{msg}" }
                            Link { to: crate::Route::MealPlan { week: Some(plan_week), view: None, date: None }, "View meal plan" }
                        }
                    }
                    div { class: "recipe-tools",
                                if !recipe.instructions.is_empty() {
                                    button { r#type: "button", class: "btn btn-primary cook-start", onclick: move |_| cooking.set(true), "Start cooking" }
                                }
                                if is_owner {
                                    Link {
                                        to: crate::Route::RecipeEdit { id: recipe.id.to_string() },
                                        class: "btn btn-primary touch-target",
                                        "Edit recipe"
                                    }

                                }
                                if auth.is_authenticated {
                                    AddToCollectionDropdown {
                                        key: "{recipe.id}",
                                        recipe_id: recipe.id.to_string(),
                                        recipe_title: recipe.title.clone(),
                                    }
                                    button {
                                        r#type: "button",
                                        class: "btn btn-secondary touch-target",
                                        onclick: move |_| {
                                            plan_feedback.set(None);
                                            planning.set(true);
                                        },
                                        "Add to meal plan"
                                    }
                                }
                                ActionMenu {
                                  button {
                                      r#type: "button", class: "account-menu-item", role: "menuitem", tabindex: "-1",
                                      onclick: move |_| exporting.set(true),
                                      "Export recipe"
                                  }
                                  if is_owner {
                                      a { href: "#recipe-history-title", class: "account-menu-item", role: "menuitem", tabindex: "-1", "History" }
                                  }
                                  Link {
                                    to: crate::Route::RecipeVersionGraph { id: recipe.id.to_string() },
                                    class: "account-menu-item", role: "menuitem", tabindex: "-1",
                                    "View version graph"
                                  }
                                  if auth.is_authenticated {
                                    button {
                                        r#type: "button", class: "account-menu-item", role: "menuitem", tabindex: "-1",
                                        aria_disabled: is_forking(),
                                        aria_busy: is_forking(),
                                        onclick: on_fork,
                                        if is_forking() { "Forking..." } else { "Fork" }
                                    }
                                } else {
                                    a {
                                        href: fork_sign_in_url.clone(),
                                        class: "account-menu-item", role: "menuitem", tabindex: "-1",
                                        "Fork"
                                    }
                                }
                                if is_owner {
                                    div { class: "account-menu-divider", role: "separator" }
                                    button {
                                        r#type: "button", class: "account-menu-item action-menu-item--danger", role: "menuitem", tabindex: "-1",
                                        aria_disabled: is_deleting(), aria_busy: is_deleting(),
                                        onclick: on_delete,
                                        if is_deleting() { "Deleting..." } else { "Delete recipe" }
                                    }
                                }
                                }
                    }

                if let Some(source) = &attribution {
                    div {
                        class: "recipe-detail__tags",
                        if let (Some(source_id), Some(source_title)) =
                            (source.original_recipe_id, source.original_title.as_deref())
                        {
                            Link {
                                to: crate::Route::RecipeDetail { id: source_id.to_string() },
                                "Forked from {source_title}"
                            }
                        } else if let Some(source_title) = source.original_title.as_deref() {
                            span { "Forked from {source_title}" }
                        } else {
                            span { "Forked from a private recipe" }
                        }
                        if let Some(message) = &source.message {
                            span { " · {message}" }
                        }
                    }
                }

                // Tags
                if let Some(ref tag_list) = tags() {
                    if !tag_list.is_empty() {
                        div { class: "recipe-detail__tags",
                            for tag in tag_list {
                                span { class: "recipe-detail__tag", "{tag}" }
                            }
                        }
                    }
                }

                // Meta row
                div { class: "recipe-detail__meta-row",
                    span { class: "recipe-album__badge", if recipe.visibility_after_restore.is_some() { "Hidden by moderation" } else { "{recipe.visibility}" } }
                    if let Some(current) = versions.iter().find(|version| version.is_current) {
                        span { class: "recipe-album__badge", "v{current.version_number} · Current" }
                    }
                }
                if is_owner {
                    div {
                        class: "recipe-detail__visibility-control neumo-inset",
                        if recipe.visibility_after_restore.is_some() {
                            p { "Other cooks can no longer open this recipe. You can save corrections as a draft. Publishing them requires publishing access. If a moderator restores it, your selected visibility will apply." }
                        }
                        label {
                            r#for: "recipe-visibility",
                            if recipe.visibility_after_restore.is_some() { "Visibility after restoration" } else { "Recipe visibility" }
                        }
                        select {
                            id: "recipe-visibility",
                            class: "input",
                            value: selected_visibility(),
                            disabled: is_saving_visibility(),
                            onchange: move |event| {
                                selected_visibility.set(event.value());
                                visibility_feedback.set(None);
                            },
                            option { value: "private", "Private" }
                            option { value: "unlisted", "Unlisted" }
                            option { value: "public", "Public" }
                        }
                        RecipeActionControl {
                            pending: is_saving_visibility(),
                            unavailable: selected_visibility() == recipe.owner_visibility(),
                            on_action: save_visibility,
                            label: "Save visibility",
                            pending_label: "Saving visibility…",
                        }
                        if let Some(feedback) = visibility_feedback() {
                            match feedback {
                                Ok(()) => rsx! {
                                    span {
                                        class: "recipe-detail__visibility-success",
                                        role: "status",
                                        "Visibility saved."
                                    }
                                },
                                Err(error) => rsx! {
                                    span {
                                        class: "recipe-detail__visibility-error",
                                        role: "alert",
                                        "{error}"
                                    }
                                },
                            }
                        }
                    }
                }

                // Author line
                div { class: "recipe-detail__author-line",
                    if let Some(username) = &owner_username {
                        "by "
                        Link {
                            to: crate::Route::UserProfile { username: username.clone() },
                            class: "recipe-detail__author-link",
                            "@{username}"
                        }
                        " • created {relative_time}"
                    } else {
                        "created {relative_time}"
                    }
                }
            }

            }
            nav { class: "recipe-jumps", aria_label: "Recipe sections",
                if !recipe.ingredients.is_empty() { a { href: "#recipe-ingredients", "Ingredients" } }
                if !recipe.instructions.is_empty() { a { href: "#recipe-method", "Method" } }
                if recipe.commentary.as_ref().is_some_and(|s| !s.is_empty()) { a { href: "#recipe-notes", "Notes" } }
                if recipe.visibility == "public" { a { href: "#recipe-discussion", "Discussion" } }
            }
            // ── Delete error (NOT in a card — transient UI element) ──────
            if is_owner && delete_confirmation_open() {
                RecipeDeletionDialog {
                    title: recipe.title.clone(), pending: is_deleting(), error: delete_error(),
                    on_cancel: cancel_delete, on_confirm: confirm_delete,
                }
            } else {
                RecipeDeletionFeedback { pending: is_deleting(), error: delete_error() }
            }
            if is_forking() {
                p { role: "status", "Creating your fork draft…" }
            }
            if let Some(action_error) = fork_error() {
                div { class: "recipe-detail__delete-error",
                    p { role: "alert", "{action_error}" }
                    Link { to: crate::Route::Dashboard {}, "Check your drafts" }
                }
            }

            if !recipe.ingredients.is_empty() || !recipe.equipment.is_empty() || !recipe.instructions.is_empty() {
                div { class: "recipe-workspace",
                    if !recipe.ingredients.is_empty() || !recipe.equipment.is_empty() {
                        Card {
                            if !recipe.ingredients.is_empty() {
                                div { class: "recipe-detail__ingredients-section",
                                    h2 { id: "recipe-ingredients", class: "recipe-detail__section-title", "Ingredients" }
                                    super::recipe_pantry::RecipePantryCheck {
                                        recipe_id: recipe.id,
                                        ingredients: recipe.ingredients.clone(),
                                    }
                                    RecipeIngredientsList {
                                        ingredients: recipe.ingredients.clone(),
                                        divided: divided.clone(),
                                    }
                                }
                                {render_recipe_scaler(session, false,divided.clone(), &recipe.ingredients, recipe.prep_time_minutes, recipe.cook_time_minutes, recipe.servings)}
                            }
                            {render_equipment(&recipe.equipment)}
                        }
                    }

                    // ── CARD 6: Steps (conditional) ──────────────────────────────
                    if !recipe.instructions.is_empty() {
                        Card {
                            div { class: "recipe-detail__steps-section",
                                h2 { id: "recipe-method", class: "recipe-detail__section-title", "Method" }
                                {
                                    let timer_target = TimerTarget {
                                        recipe_id: recipe.id,
                                        recipe_title: recipe.title.clone(),
                                    };
                                    rsx! {
                                        MethodFlow {
                                            steps: recipe.instructions.clone(),
                                            ingredients: recipe.ingredients.clone(),
                                            session,
                                            timer_target: Some(timer_target.clone()),
                                        }
                                        {written_method(&recipe.instructions, &recipe.ingredients, session.read().multiplier, Some(&timer_target))}
                                    }
                                }
                            }
                        }
                    }
                }
            }

            // ── CARD 7: Commentary (conditional) ─────────────────────────
            if let Some(comm) = &recipe.commentary {
                if !comm.is_empty() {
                    Card {
                        h2 { id: "recipe-notes", class: "recipe-detail__section-title", "Recipe notes" }
                        p { class: "recipe-detail__commentary", "{comm}" }
                    }
                }
            }

            if recipe.visibility == "public" && auth.is_authenticated {
                super::recipe_reports::ReportForm {
                    key: "{recipe.id}-{auth.current_user_id:?}-{recipe.updated_at}",
                    recipe: recipe.id, observed_update: recipe.updated_at,
                    version: versions.iter().find(|version| version.is_current).map(|v|v.version_number),
                }
            }
            if recipe.visibility == "public" {
                super::recipe_discussion::RecipeDiscussionScope { key: "{recipe.id}-{auth.current_user_id:?}", recipe: recipe.id,
                    title: recipe.title.clone(), current: versions.iter().find(|v|v.is_current).map(|v|v.version_number) }
            }

            if lineage_failed || lineage_pending {
                Card {
                    section { aria_label: "Fork lineage",
                        h2 { class: "recipe-detail__section-title", "Fork lineage" }
                        RecipeReadFeedback {
                            kind: RecipeReadKind::Lineage, pending: lineage_pending, failed: lineage_failed,
                            onretry: move |_| { if !lineage_resource.pending() { lineage_resource.restart(); } },
                        }
                    }
                }
            } else if let Some(lineage) = &lineage {
                if !lineage.ancestors.is_empty() || !lineage.descendants.is_empty() {
                    ForkLineage { key: "{id}", lineage: lineage.clone() }
                }
            }

            if is_owner {
                details { class: "recipe-album__history neumo-card", id: "recipe-history",
                    summary { class: "brand-title", PageIcon { kind: PageIconKind::History, compact: true } h2 { "Version history" } }
                    div { id: "recipe-history-title" }
                    p { class: "recipe-album__history-intro", "Published snapshots from this recipe’s story. Restoring creates a new version; existing history stays." }
                    RecipeReadFeedback {
                        kind: RecipeReadKind::History, pending: versions_pending, failed: versions_failed,
                        onretry: move |_| { if !versions_resource.pending() { versions_resource.restart(); } },
                    }
                    if !versions_pending && !versions_failed && versions.is_empty() {
                        p { "No published versions are available." }
                    }
                    div {
                        display: "flex",
                        flex_direction: "column",
                        gap: "var(--space-sm)",
                        for version in versions.clone() {
                            {
                                let version_number = version.version_number;
                                let previous_version_number = version_number - 1;
                                let latest_version_number = versions[0].version_number;
                                let difference_is_expanded =
                                    expanded_version_difference() == Some(version_number);
                                rsx! {
                                    div {
                                        key: "{version_number}",
                                        class: if difference_is_expanded { "recipe-album__version recipe-album__version--selected" } else { "recipe-album__version" },
                                        div {
                                            display: "flex",
                                            justify_content: "space-between",
                                            align_items: "center",
                                            flex_wrap: "wrap",
                                            gap: "var(--space-sm)",
                                            div { class: "recipe-version-history__summary",
                                                if let Some(image_url) = &version.image_url {
                                                    img {
                                                        class: "recipe-version-history__thumbnail",
                                                        src: image_url.clone(),
                                                        alt: "",
                                                        loading: "lazy",
                                                    }
                                                } else {
                                                    div {
                                                        class: "recipe-version-history__thumbnail recipe-version-history__thumbnail-placeholder",
                                                        aria_hidden: "true",
                                                        UtensilsIcon {}
                                                    }
                                                }
                                                div { class: "recipe-version-history__details",
                                                    strong {
                                                        "v{version_number} · {version.title}"
                                                    }
                                                    if version.is_current { span { class: "recipe-album__badge", "Current" } }
                                                    if difference_is_expanded { span { class: "recipe-album__badge", "Selected for comparison" } }
                                                    p { "Published {version.created_at}" }
                                                    p { "{version.change_summary}" }
                                                    if let Some(notes) = &version.notes {
                                                        p { "{notes}" }
                                                    }
                                                }
                                            }
                                            div {
                                                display: "flex",
                                                width: "100%",
                                                flex: "0 0 100%",
                                                flex_wrap: "wrap",
                                                justify_content: "flex-start",
                                                gap: "var(--space-xs)",
                                                if version_number > 1 {
                                                    RecipeActionControl {
                                                        pending: difference_is_expanded && is_loading_version_difference(),
                                                        unavailable: is_loading_version_difference(),
                                                        controls: format!("recipe-difference-{version_number}"),
                                                        expanded: difference_is_expanded,
                                                        pending_label: "Loading differences…",
                                                        label: if difference_is_expanded {
                                                            if version_difference_error().is_some() { "Retry differences" } else { "Hide differences" }
                                                        } else { "View differences" },
                                                        on_action: {
                                                            let recipe_id = id.clone();
                                                            move |_| {
                                                                let activation = difference_activation(*is_loading_version_difference.peek(),
                                                                    *expanded_version_difference.peek(), version_difference_error.peek().is_some(), version_number);
                                                                match activation {
                                                                    DifferenceActivation::Ignore => return,
                                                                    DifferenceActivation::Collapse => {
                                                                        expanded_version_difference.set(None);
                                                                        version_difference.set(None);
                                                                        version_difference_error.set(None);
                                                                        return;
                                                                    }
                                                                    DifferenceActivation::Load => {}
                                                                }

                                                                expanded_version_difference
                                                                    .set(Some(version_number));
                                                                version_difference.set(None);
                                                                version_difference_error.set(None);
                                                                is_loading_version_difference.set(true);
                                                                let recipe_id = recipe_id.clone();
                                                                spawn(async move {
                                                                    match compare_recipe_versions_api(
                                                                        recipe_id,
                                                                        previous_version_number,
                                                                        version_number,
                                                                    )
                                                                    .await
                                                                    {
                                                                        Ok(detail)
                                                                            if expanded_version_difference()
                                                                                == Some(version_number) =>
                                                                        {
                                                                            version_difference.set(Some(detail));
                                                                        }
                                                                        Err(_)
                                                                            if expanded_version_difference()
                                                                                == Some(version_number) =>
                                                                        {
                                                                            version_difference_error
                                                                                .set(Some("Differences couldn’t be loaded. Try Retry differences.".to_string()));
                                                                        }
                                                                        _ => {}
                                                                    }
                                                                    if expanded_version_difference()
                                                                        == Some(version_number)
                                                                    {
                                                                        is_loading_version_difference.set(false);
                                                                    }
                                                                });
                                                            }
                                                        },
                                                    }
                                                }
                                                Link {
                                                    to: crate::Route::RecipeVersionDetail {
                                                        id: id.clone(),
                                                        version_number,
                                                    },
                                                    class: "btn btn-ghost touch-target",
                                                    "View snapshot"
                                                }
                                                if !version.is_current {
                                                    RecipeActionControl {
                                                        pending: restoring_version() == Some(version_number),
                                                        unavailable: restoring_version().is_some(),
                                                        label: "Restore",
                                                        pending_label: "Restoring version…",
                                                        on_action: {
                                                            let recipe_id = id.clone();
                                                            move |_| {
                                                                if restoring_version.peek().is_some() {
                                                                    return;
                                                                }
                                                                restoring_version.set(Some(version_number));
                                                                restore_error.set(None);
                                                                let recipe_id = recipe_id.clone();
                                                                spawn(async move {
                                                                    match restore_version(form_account(),
                                                                        recipe_id,
                                                                        version_number,
                                                                        latest_version_number,
                                                                    )
                                                                    .await
                                                                    {
                                                                        Ok(_) => {
                                                                            #[cfg(target_arch = "wasm32")]
                                                                            if let Some(window) = web_sys::window() {
                                                                                let _ = window.location().reload();
                                                                            }
                                                                        }
                                                                        Err(error) => {
                                                                            restore_error.set(Some((version_number,
                                                                                recipe_mutation_feedback(RecipeMutation::Restore, &error).to_string())));
                                                                            restoring_version.set(None);
                                                                        }
                                                                    }
                                                                });
                                                            }
                                                        },
                                                    }
                                                }
                                            }
                                        }
                                        if let Some((failed_version, error)) = restore_error() {
                                            if failed_version == version_number {
                                                p { class: "recipe-detail__delete-error", role: "alert", "{error}" }
                                            }
                                        }
                                        div {
                                            id: "recipe-difference-{version_number}",
                                            hidden: !difference_is_expanded,
                                            margin_top: "var(--space-md)",
                                            if difference_is_expanded {
                                                if is_loading_version_difference() {
                                                    div { aria_hidden: "true",
                                                        display: "flex",
                                                        align_items: "center",
                                                        gap: "var(--space-sm)",
                                                        padding: "var(--space-md)",
                                                        LoadingSpinner {}
                                                        span { "Loading differences..." }
                                                    }
                                                } else if let Some(error) = version_difference_error() {
                                                    p {
                                                        padding: "var(--space-md)",
                                                        color: "var(--error-ink)",
                                                        background: "var(--error-bg)",
                                                        border_radius: "var(--radius-md)",
                                                        role: "alert",
                                                        "{error}"
                                                    }
                                                } else if let Some(detail) = version_difference() {
                                                    VersionComparisonPanel {
                                                        title: format!("Changes in v{version_number}"),
                                                        description: format!(
                                                            "Published differences from v{previous_version_number} to v{version_number}. Red shows removed content; green shows added content.",
                                                        ),
                                                        changes: detail.changes,
                                                    }
                                                }
                                            }
                                        }
                                    }
                                }
                            }
                        }
                        if history_continuation.read().failed {
                            p { color: "var(--error-ink)", role: "alert", "Older versions couldn’t be loaded. Your loaded versions are kept here; try again." }
                        }
                        if next_version_cursor.is_some() || history_continuation.read().requested {
                            RecipeActionControl {
                                pending: history_continuation.read().pending,
                                unavailable: next_version_cursor.is_none(),
                                on_action: load_older_versions,
                                pending_label: "Loading older versions…",
                                label: if history_continuation.read().failed { "Retry older versions" }
                                    else if next_version_cursor.is_none() { "All versions loaded" }
                                    else { "Load older versions" },
                            }
                        }
                        if !versions_pending && !versions_failed {
                            p { role: "status", "{versions.len()} versions loaded." }
                        }
                    }
                }
            }
        }
    }
}

fn render_historical_version_unavailable(
    id: String,
    pending: bool,
    onretry: EventHandler<()>,
) -> Element {
    // Use one public state for every load failure. Neither the transport wrapper
    // nor details about a private recipe belong in this page's error UI.
    rsx! {
        div { class: "container",
            Card {
                div {
                    display: "flex",
                    flex_direction: "column",
                    align_items: "center",
                    gap: "var(--space-md)",
                    h1 { "Recipe version unavailable" }
                    p { role: "status", "This version may not exist or you may not have access to it. You can try loading it again or return to the current recipe." }
                    LoadRecovery {
                        pending, message: "The historical snapshot couldn’t be loaded. Please try again.",
                        retry_label: "Retry historical version", onretry,
                    }
                    Link {
                        to: crate::Route::RecipeDetail { id },
                        class: "btn btn-secondary touch-target",
                        "Back to current recipe"
                    }
                }
            }
        }
    }
}

/// A comparison belongs to one keyed snapshot visit. Selection and request
/// authority are claimed synchronously; failures retain the chosen pair.
struct HistoricalComparisonState {
    from: i32,
    to: i32,
    pending: bool,
    failed: bool,
    comparison: Option<RecipeVersionComparison>,
}

impl HistoricalComparisonState {
    fn new(version: i32) -> Self {
        Self {
            from: 1,
            to: version,
            pending: false,
            failed: false,
            comparison: None,
        }
    }

    fn valid_pair(from: i32, to: i32, max: i32) -> bool {
        (1..=max).contains(&from) && (1..=max).contains(&to)
    }

    fn select(&mut self, from: i32, to: i32, max: i32) -> bool {
        if self.pending || !Self::valid_pair(from, to, max) {
            return false;
        }
        self.from = from;
        self.to = to;
        self.failed = false;
        self.comparison = None;
        true
    }

    fn begin(&mut self, max: i32) -> Option<(i32, i32)> {
        if self.pending || !Self::valid_pair(self.from, self.to, max) {
            return None;
        }
        self.pending = true;
        self.failed = false;
        self.comparison = None;
        Some((self.from, self.to))
    }

    fn finish(&mut self, result: Result<RecipeVersionComparison, ()>) {
        if !self.pending {
            return;
        }
        self.pending = false;
        match result {
            Ok(comparison)
                if (comparison.from_version_number, comparison.to_version_number)
                    == (self.from, self.to) =>
            {
                self.comparison = Some(comparison);
            }
            _ => self.failed = true,
        }
    }
}

#[component]
fn HistoricalComparisonFeedback(pending: bool, failed: bool) -> Element {
    rsx! {
        if pending {
            p { role: "status", "Comparing selected versions…" }
        } else if failed {
            p { role: "alert", color: "var(--error-ink)",
                "Comparison couldn’t be loaded. Your Before and After selections are kept; try Retry comparison."
            }
        }
    }
}

/// Full-page, read-only rendering of one immutable published recipe snapshot.
#[component]
pub fn RecipeVersionDetail(id: String, version_number: i32) -> Element {
    // Version changes are route changes too. Scope-owned tasks are cancelled
    // on replacement, including returning to a previously visited snapshot.
    rsx! {
        for snapshot in [(id, version_number)] {
            RecipeVersionDetailContents { key: "{snapshot.0}/{snapshot.1}", id: snapshot.0, version_number: snapshot.1 }
        }
    }
}

#[component]
fn RecipeVersionDetailContents(id: String, version_number: i32) -> Element {
    let auth = use_auth();
    let mut planning = use_signal(|| false);
    let mut plan_feedback = use_signal(|| None::<(String, String)>);
    crate::components::ingredient_vocabulary::use_editor_vocabulary();
    let session = use_signal(CookingAmounts::default);
    let recipe_id = id.clone();
    let mut version_resource = use_resource(move || {
        let recipe_id = recipe_id.clone();
        async move { get_recipe_version_api(recipe_id, version_number).await }
    });
    let mut historical_comparison =
        use_signal(move || HistoricalComparisonState::new(version_number));
    let mut retry_requested = use_signal(|| false);
    // Subscribe to the completed value before an early loading return. Reading
    // only `pending()` here can leave this route rendered in its initial state
    // even after the server function has completed.
    let version_result: Option<Result<RecipeVersionView, ServerFnError>> =
        version_resource.read().clone();
    let version_pending = *version_resource.state().read() == UseResourceState::Pending;

    if version_pending && !matches!(version_result, Some(Err(_))) {
        return rsx! {
            div { class: "container",
                div {
                    display: "flex",
                    flex_direction: "column",
                    align_items: "center",
                    justify_content: "center",
                    min_height: "300px",
                    LoadingSpinner {}
                    p { role: "status", margin_top: "var(--space-md)", "Loading historical version…" }
                }
            }
        };
    }

    let Some(Ok(detail)) = version_result else {
        return render_historical_version_unavailable(
            id,
            version_pending,
            EventHandler::new(move |_| {
                if !version_resource.pending() {
                    retry_requested.set(true);
                    version_resource.restart();
                }
            }),
        );
    };
    let editor = &detail.editor;
    let divided = ingredient_splits(&editor.ingredients, &editor.instructions);
    let version_numbers = (1..=detail.current_version_number)
        .rev()
        .collect::<Vec<_>>();
    let recipe_id_for_comparison = id.clone();
    let current_version = detail.current_version_number;
    let compare_selected_versions = move |_| {
        let Some((from_version_number, to_version_number)) =
            historical_comparison.write().begin(current_version)
        else {
            return;
        };
        let recipe_id = recipe_id_for_comparison.clone();
        spawn(async move {
            let result =
                compare_recipe_versions_api(recipe_id, from_version_number, to_version_number)
                    .await
                    .map_err(|_| ());
            historical_comparison.write().finish(result);
        });
    };

    rsx! {
        document::Link { rel: "stylesheet", href: asset!("/assets/recipe-detail.css") }
        div { class: "recipe-detail container",
            if planning() {
                if let Ok(parsed_recipe_id) = uuid::Uuid::parse_str(&id) {
                    super::meal_plan::QuickAddMealPlanModal {
                        recipe_id: parsed_recipe_id,
                        recipe_title: editor.title.clone(),
                        version_number: Some(detail.version_number),
                        base_servings: editor.servings,
                        scale_multiplier: session.read().multiplier,
                        on_close: move |_| planning.set(false),
                        on_added: move |added: (String, String)| {
                            planning.set(false);
                            plan_feedback.set(Some(added));
                        },
                    }
                }
            }
            RecipeAlbumPhoto { images: editor.images.clone(), title: editor.title.clone() }
            Card {
                PageHeader {
                    title: "{editor.title}",
                    action: Some(rsx! {
                        div { display: "flex", gap: "8px", flex_wrap: "wrap",
                            if auth.is_authenticated {
                                button {
                                    r#type: "button",
                                    class: "btn btn-primary touch-target",
                                    onclick: move |_| {
                                        plan_feedback.set(None);
                                        planning.set(true);
                                    },
                                    "Add v{detail.version_number} to meal plan"
                                }
                            }
                            Link {
                                to: crate::Route::RecipeDetail { id: id.clone() },
                                class: "btn btn-secondary touch-target",
                                "Back to current recipe"
                            }
                        }
                    }),
                }
                if let Some((plan_week, msg)) = plan_feedback() {
                    p { class: "meal-plan-banner", role: "status",
                        span { "{msg}" }
                        Link { to: crate::Route::MealPlan { week: Some(plan_week), view: None, date: None }, "View meal plan" }
                    }
                }

                div {
                    class: "recipe-album__snapshot neumo-inset",
                    id: "historical-snapshot", tabindex: "-1",
                    onmounted: move |event| async move {
                        if *retry_requested.peek() {
                            retry_requested.set(false);
                            let _ = event.data.set_focus(true).await;
                        }
                    },
                    padding: "var(--space-md)",
                    margin_bottom: "var(--space-md)",
                    strong { "Historical version v{detail.version_number}" }
                    span { class: "recipe-album__badge", "Selected snapshot" }
                    if detail.version_number == detail.current_version_number {
                        span { class: "recipe-album__badge", "Current" }
                    }
                    p { "Published {detail.created_at}" }
                    p { "This is a read-only snapshot. The current recipe has not been changed." }
                    if let Some(notes) = &detail.notes {
                        p { "{notes}" }
                    }
                }

                if !editor.tags.is_empty() {
                    div { class: "recipe-detail__tags",
                        for tag in &editor.tags {
                            span { class: "recipe-detail__tag", "{tag}" }
                        }
                    }
                }

                div { class: "recipe-detail__meta-row",
                    if let Some(prep) = editor.prep_time_minutes {
                        span { class: "recipe-detail__meta-item", ClockIcon {} " Prep: {prep} min" }
                    }
                    if let Some(cook) = editor.cook_time_minutes {
                        span { class: "recipe-detail__meta-item", FlameIcon {} " Cook: {cook} min" }
                    }
                    if let Some(servings) = editor.servings {
                        span { class: "recipe-detail__meta-item", UtensilsIcon {} " Servings: {servings}" }
                    }
                    span { class: "recipe-detail__meta-item", "Visibility: {editor.visibility}" }
                }

                if let Some(description) = &editor.description {
                    if !description.is_empty() {
                        p { class: "recipe-detail__description", "{description}" }
                    }
                }
            }

            if !editor.equipment.is_empty() {
                Card { {render_equipment(&editor.equipment)} }
            }

            if !editor.ingredients.is_empty() {
                Card {
                    div { class: "recipe-detail__ingredients-section",
                        h2 { class: "recipe-detail__section-title", "Ingredients" }
                        RecipeIngredientsList {
                            ingredients: editor.ingredients.clone(),
                            divided: divided.clone(),
                        }
                    }
                    {render_recipe_scaler(
                        session,
                        true,divided.clone(),
                        &editor.ingredients,
                        editor.prep_time_minutes,
                        editor.cook_time_minutes,
                        editor.servings,
                    )}
                }
            }

            if !editor.instructions.is_empty() {
                Card {
                    div { class: "recipe-detail__steps-section",
                        h2 { class: "recipe-detail__section-title", "Method" }
                        {
                            let timer_target = uuid::Uuid::parse_str(&id).ok().map(|recipe_id| TimerTarget {
                                recipe_id,
                                recipe_title: editor.title.clone(),
                            });
                            rsx! {
                                MethodFlow {
                                    steps: editor.instructions.clone(),
                                    ingredients: editor.ingredients.clone(),
                                    session,
                                    timer_target: timer_target.clone(),
                                }
                                {written_method(&editor.instructions, &editor.ingredients, session.read().multiplier, timer_target.as_ref())}
                            }
                        }
                    }
                }
            }

            if let Some(commentary) = &editor.commentary {
                if !commentary.is_empty() {
                    Card {
                        h2 { class: "recipe-detail__section-title", "Recipe notes" }
                        p { class: "recipe-detail__commentary", "{commentary}" }
                    }
                }
            }

            if detail.comparisons_available {
                Card {
                    h2 { class: "recipe-detail__section-title", "Version comparisons" }
                    div {
                    display: "flex",
                    flex_direction: "column",
                    gap: "var(--space-md)",
                    if detail.version_number > 1 {
                        VersionComparisonPanel {
                            title: format!("Changes from v{}", detail.version_number - 1),
                            description: format!(
                                "Published changes from v{} to v{}.",
                                detail.version_number - 1,
                                detail.version_number,
                            ),
                            changes: detail.changes_from_previous.clone(),
                        }
                    }
                    VersionComparisonPanel {
                        title: "Compared with current version".to_string(),
                        description: format!(
                            "Historical v{} as Before and current v{} as After.",
                            detail.version_number,
                            detail.current_version_number,
                        ),
                        changes: detail.changes_to_current.clone(),
                    }
                    VersionComparisonPanel {
                        title: "Compared with original version".to_string(),
                        description: format!(
                            "Original v1 as Before and historical v{} as After.",
                            detail.version_number,
                        ),
                        changes: detail.changes_from_original.clone(),
                    }

                    div {
                        class: "neumo-inset",
                        padding: "var(--space-md)",
                        h3 { margin_bottom: "var(--space-xs)", "Compare any two versions" }
                        p {
                            color: "var(--text-secondary)",
                            margin_bottom: "var(--space-md)",
                            "Choose the Before and After snapshots, then generate their field-by-field diff."
                        }
                        div {
                            display: "grid",
                            grid_template_columns: "repeat(auto-fit, minmax(min(100%, 180px), 1fr))",
                            gap: "var(--space-md)",
                            align_items: "end",
                            label {
                                "Before version"
                                select {
                                    class: "neumo-inset input",
                                    disabled: historical_comparison.read().pending,
                                    onchange: move |event| {
                                        if let Ok(version) = event.value().parse::<i32>() {
                                            let to = historical_comparison.peek().to;
                                            historical_comparison.write().select(version, to, current_version);
                                        }
                                    },
                                    for candidate_version in &version_numbers {
                                        option {
                                            value: "{candidate_version}",
                                            selected: historical_comparison.read().from == *candidate_version,
                                            "v{candidate_version}"
                                        }
                                    }
                                }
                            }
                            label {
                                "After version"
                                select {
                                    class: "neumo-inset input",
                                    disabled: historical_comparison.read().pending,
                                    onchange: move |event| {
                                        if let Ok(version) = event.value().parse::<i32>() {
                                            let from = historical_comparison.peek().from;
                                            historical_comparison.write().select(from, version, current_version);
                                        }
                                    },
                                    for candidate_version in &version_numbers {
                                        option {
                                            value: "{candidate_version}",
                                            selected: historical_comparison.read().to == *candidate_version,
                                            "v{candidate_version}"
                                        }
                                    }
                                }
                            }
                            button {
                                r#type: "button", class: "btn btn-primary touch-target",
                                aria_disabled: version_numbers.is_empty() || historical_comparison.read().pending,
                                aria_busy: historical_comparison.read().pending,
                                onclick: compare_selected_versions,
                                if historical_comparison.read().pending { "Comparing…" }
                                else if historical_comparison.read().failed { "Retry comparison" }
                                else { "Generate comparison" }
                            }
                        }
                        HistoricalComparisonFeedback {
                            pending: historical_comparison.read().pending,
                            failed: historical_comparison.read().failed,
                        }
                    }

                    if let Some(comparison) = historical_comparison.read().comparison.clone() {
                        VersionComparisonPanel {
                            title: format!(
                                "Custom comparison: v{} → v{}",
                                comparison.from_version_number,
                                comparison.to_version_number,
                            ),
                            description: format!(
                                "v{} as Before and v{} as After.",
                                comparison.from_version_number,
                                comparison.to_version_number,
                            ),
                            changes: comparison.changes,
                        }
                    }
                    }
                }
            } else {
                Card {
                    h2 { class: "recipe-detail__section-title", "Version comparisons" }
                    p { "Version comparisons are unavailable for this snapshot." }
                }
            }
        }
    }
}

fn recipe_facts(
    prep: Option<i32>,
    cook: Option<i32>,
    servings: Option<i32>,
    session: Signal<CookingAmounts>,
) -> Element {
    rsx! {
        div { class: "recipe-facts",
            if let Some(prep) = prep { RecipeFact { label: "Prep", value: "{prep} min", icon: "M9 2h6M12 2v3M19 5l2 2M12 9v4l3 2M20 13a8 8 0 1 1-16 0 8 8 0 0 1 16 0" } }
            if let Some(cook) = cook { RecipeFact { label: "Cook", value: "{cook} min", icon: "M5 10h14v8a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3zM2 13h3m14 0h3M4 7h16M10 4h4" } }
            if let (Some(prep),Some(cook)) = (prep,cook) {
                RecipeFact { label: "Total", value: "{i64::from(prep) + i64::from(cook)} min", icon: "M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0M12 7v5l4 2" }
            }
            if let Some(servings) = servings {
                RecipeFact { label: "Servings", value: format_amount(session.read().servings.unwrap_or(f64::from(servings))), icon: "M3 12h18a9 9 0 0 1-18 0M7 8V5m5 3V3m5 5V5" }
            }
        }
    }
}

#[component]
fn RecipeFact(label: &'static str, value: String, icon: &'static str) -> Element {
    rsx! {
        div {
            svg { width: "20", height: "20", view_box: "0 0 24 24", fill: "none", stroke: "currentColor", stroke_width: "1.7", stroke_linecap: "round", stroke_linejoin: "round", "aria-hidden": "true",
                path { d: icon }
            }
            span { "{label}" }
            strong { "{value}" }
        }
    }
}

/// Session-only cooking presentation, driven by the current published content.
#[component]
fn CookingReader(
    recipe_id: String,
    open: Signal<bool>,
    session: Signal<CookingAmounts>,
    title: String,
    ingredients: Vec<RecipeIngredient>,
    steps: Vec<RecipeStep>,
) -> Element {
    let mut open = open;
    let mut current = use_signal(|| 0usize);
    let auth = crate::auth::context::use_auth();
    let active_timers = crate::components::active_timer_bar::try_active_timers();
    use_effect(move || {
        let is_open = open();
        if let Some(mut ctx) = active_timers {
            ctx.modal_open.set(is_open);
        }
    });
    use_drop(move || {
        if let Some(mut ctx) = active_timers {
            ctx.modal_open.set(false);
        }
    });
    let timer_target = uuid::Uuid::parse_str(&recipe_id)
        .ok()
        .map(|id| TimerTarget {
            recipe_id: id,
            recipe_title: title.clone(),
        });
    let mobile_vocab = crate::components::ingredient_vocabulary::state();
    let mobile_index = mobile_vocab.read().index.clone();
    let mobile_ing_ids: Vec<(Option<uuid::Uuid>, Vec<Option<uuid::Uuid>>)> = ingredients
        .iter()
        .map(|ing| {
            let primary = crate::components::vocabulary_icons::resolve_ingredient_id(
                ing.vocabulary_id,
                &ing.name,
                mobile_index.as_deref(),
            );
            let subs = ing
                .substitutes
                .iter()
                .map(|sub| {
                    crate::components::vocabulary_icons::resolve_ingredient_id(
                        sub.vocabulary_id,
                        &sub.name,
                        mobile_index.as_deref(),
                    )
                })
                .collect();
            (primary, subs)
        })
        .collect();
    let mobile_icons = crate::components::vocabulary_icons::use_icons(
        "ingredient",
        open(),
        mobile_ing_ids
            .iter()
            .flat_map(|(primary, subs)| primary.iter().chain(subs.iter().flatten()).copied()),
    );
    let ordered = numbered_steps(&steps);
    let divided = ingredient_splits(&ingredients, &steps);
    let multiplier = session.read().multiplier;
    let portions = if open() {
        crate::portions::display_amounts(&ingredients, &ordered, multiplier)
    } else {
        Default::default()
    };
    let count = ordered.len();
    let position = current().min(count.saturating_sub(1));
    let mut close = move || {
        current.set(0);
        open.set(false);
    };
    rsx! {
        div { class: "mobile-recipe-bar",
            if auth.is_authenticated { AddToCollectionDropdown { recipe_id: recipe_id.clone(), recipe_title: title.clone() } }
            else { Link { to: crate::Route::Login {}, class: "btn btn-secondary touch-target", "Sign in to collect" } }
            if count > 0 { button { r#type: "button", class: "btn btn-primary touch-target", onclick: move |_| { current.set(0); open.set(true); }, "Start cooking" } }
        }
        if open() && count > 0 {
            SharedModal { aria_labelledby: "mobile-cooking-title", focus_selector: "#mobile-cooking-close", on_dismiss: move |_| close(),
                section { class: "mobile-cooking", onclick: move |event| event.stop_propagation(),
                    header { class: "mobile-cooking-header", h2 { id: "mobile-cooking-title", "{title}" } button { id: "mobile-cooking-close", r#type: "button", class: "btn btn-secondary touch-target", onclick: move |_| close(), "Close" } }
                    crate::components::active_timer_bar::ActiveTimerBar { in_modal: true }
                    p { class: "mobile-cooking-progress", aria_live: "polite", {ordered[position].progress(position, count)} }
                    if !ordered[position].step.inputs.is_empty() {
                        div { class:"flow-sources",
                            strong {"Inputs"}
                            for input in &ordered[position].step.inputs {
                                span {class:"flow-source",
                                    {
                                        let amount = portions.get(&(ordered[position].step.id, input.id()));
                                        input_label(input, &ingredients, &ordered, multiplier, amount.map(String::as_str))
                                    }
                                }
                            }
                        }
                    }
                    div { class: "mobile-cooking-step", "{ordered[position].step.text}" }
                    StepTimerPills {
                        step: ordered[position].step.clone(),
                        step_label: format!("Step {}", ordered[position].label),
                        target: timer_target.clone(),
                    }
                    if !ordered[position].step.photos.is_empty() {
                        div { class: "mobile-cooking-photos", for image in &ordered[position].step.photos { MobileCookingPhoto { image: image.clone() } } }
                    }
                    if !ingredients.is_empty() {
                        details { class: "neumo-card",
                            summary {
                                "Ingredients"
                                if let Some(servings) = session.read().servings { " · " {serving_label(servings)} }
                                else if !session.read().amounts.is_empty() { " · ×" {format_amount(session.read().multiplier)} }
                            }
                            for (index, ingredient) in ingredients.iter().enumerate() {
                                super::recipe_ingredient_editor::RecipeIngredientLine {
                                    ingredient: ingredient.clone(),
                                    divided:divided.contains_key(&ingredient.id),align_quantity: true,
                                    amount: session.read().amounts.get(index).cloned(),
                                    multiplier: session.read().multiplier,
                                    icon: mobile_ing_ids.get(index).and_then(|(p, _)| p.and_then(|id| mobile_icons.get(&id).cloned())),
                                    substitute_icons: mobile_ing_ids.get(index).map(|(_, subs)| subs.iter().map(|s| s.and_then(|id| mobile_icons.get(&id).cloned())).collect()).unwrap_or_default(),
                                }
                            }
                        }
                    }
                    div { class: "mobile-recipe-bar",
                        button { r#type: "button", class: "btn btn-secondary touch-target", disabled: current() == 0, onclick: move |_| { let index = current(); current.set(index.saturating_sub(1)); }, "Previous" }
                        if current() + 1 < count { button { r#type: "button", class: "btn btn-primary touch-target", onclick: move |_| { let index = current(); current.set((index + 1).min(count - 1)); }, "Next step" } }
                        else { button { r#type: "button", class: "btn btn-primary touch-target", onclick: move |_| close(), "Finish cooking" } }
                    }
                }
            }
        }
    }
}

#[component]
fn MobileCookingPhoto(image: crate::types::RecipeImage) -> Element {
    let mut failed = use_signal(|| false);
    if failed() {
        return rsx! { p { "Photo unavailable for this step." } };
    }
    rsx! { EditedRecipeImage { image, alt: "Photo for this cooking step", on_error: move |_| failed.set(true) } }
}
