use super::admin::AdminShell;
use super::admin_directory::{search_params, Directory, ResultPages, SearchForm};
use super::admin_users::account_route;
use crate::api::{
    admin_recipes::find_public_recipes,
    moderation::PAGE_SIZE,
    recipe_reports::{open_recipe_case, OpenCaseOutcome},
};
use crate::auth::context::use_auth;
use crate::search_url::SearchRouteQuery;
use crate::Route;
use chrono::{DateTime, Utc};
use dioxus::prelude::*;
use std::collections::BTreeMap;
use uuid::Uuid;

#[derive(Clone, PartialEq)]
struct CaseDraft {
    reviewed_version: i32,
    reason: String,
}

#[component]
pub fn AdminRecipes(query: SearchRouteQuery) -> Element {
    let auth = use_auth();
    let (term, page) = search_params(&query);
    rsx! {
        AdminShell {
            for actor in auth.current_user_id {
                RecipeLookup {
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
fn RecipeLookup(actor: Uuid, term: String, page: u32) -> Element {
    let mut drafts = use_signal(BTreeMap::<Uuid, CaseDraft>::new);
    let submitted = term.clone();
    let mut results = use_resource(move || {
        let q = submitted.clone();
        async move {
            if q.is_empty() {
                Ok(Vec::new())
            } else {
                find_public_recipes(Some(actor), q, page).await
            }
        }
    });
    // Keep mutation outcomes in the same rows that a search refresh replaces.
    let case_found = move |(recipe, version, id): (Uuid, i32, i64)| {
        if let Some(Ok(rows)) = results.write().as_mut() {
            if let Some(row) = rows
                .iter_mut()
                .find(|row| row.id == recipe && row.version == Some(version))
            {
                row.open_case_id = Some(id);
                row.report_id = row.report_id.max(Some(id));
            }
        }
    };
    let has_drafts = !drafts.read().is_empty();
    rsx! {
        h1 { class: "brand-title", crate::components::base::PageIcon { kind: crate::components::base::PageIconKind::Collections, compact: true } span { "Recipes" } }
        SearchForm { directory: Directory::Recipes, term: term.clone() }
        if !term.is_empty() {
            match &*results.read() {
                None => rsx! {
                    p { role: "status", "Searching…" }
                },
                Some(Err(_)) => rsx! {
                    p { role: "alert", "Unable to search recipes." }
                    button { class: "btn", onclick: move |_| results.restart(), "Retry" }
                },
                Some(Ok(recipes)) => rsx! {
                    if recipes.is_empty() {
                        p { role: "status", "No recipes found on this page." }
                    }
                    for recipe in recipes.iter().take(PAGE_SIZE) {
                        article { class: "neumo-card admin-card", key: "{recipe.id}",
                            Link {
                                to: Route::RecipeDetail {
                                    id: recipe.id.to_string(),
                                },
                                new_tab: has_drafts,
                                "{recipe.title}"
                            }
                            p {
                                "By "
                                Link { to: account_route(recipe.author_id), new_tab: has_drafts, "@{recipe.username}" }
                            }
                            div { class: "admin-filters",
                                if let Some(version) = recipe.version {
                                    Link {
                                        to: Route::RecipeVersionDetail { id: recipe.id.to_string(), version_number: version },
                                        new_tab: has_drafts,
                                        "Read version {version}"
                                    }
                                }
                                if let Some(id) = recipe.report_id.filter(|id| Some(*id) != recipe.open_case_id) {
                                    Link { to: Route::RecipeReportCase { id }, new_tab: has_drafts, "Latest case #{id}" }
                                }
                            }
                            if let Some(version) = recipe.version {
                                OpenCaseForm {
                                    key: "{recipe.id}-{version}-{recipe.updated_at}",
                                    actor, recipe: recipe.id, version, observed_update: recipe.updated_at, drafts, open_case: recipe.open_case_id,
                                    last_seen_case: recipe.report_id, case_found, refresh: move |_| results.restart(),
                                }
                            }
                        }
                    }
                    for (&id, draft) in drafts.read().iter().filter(|(id, _)| !recipes.iter().take(PAGE_SIZE).any(|hit| hit.id == **id && hit.version.is_some())) {
                        article { class: "neumo-card admin-card", key: "unavailable-{id}",
                            p { "The recipe for this draft is no longer in these results." }
                            label { "Unsaved reason for v{draft.reviewed_version}" textarea { readonly: true, value: draft.reason.clone() } }
                            button { class: "btn", onclick: move |_| { drafts.write().remove(&id); }, "Discard draft" }
                        }
                    }
                    ResultPages {
                        directory: Directory::Recipes,
                        term: term.clone(),
                        page,
                        has_next: recipes.len() > PAGE_SIZE,
                    }
                },
            }
        }
    }
}

#[component]
fn OpenCaseForm(
    actor: Uuid,
    recipe: Uuid,
    version: i32,
    observed_update: DateTime<Utc>,
    last_seen_case: Option<i64>,
    open_case: Option<i64>,
    mut drafts: Signal<BTreeMap<Uuid, CaseDraft>>,
    case_found: EventHandler<(Uuid, i32, i64)>,
    refresh: EventHandler<()>,
) -> Element {
    let mut busy = use_signal(|| false);
    let mut error = use_signal(String::new);
    let nav = use_navigator();
    let Some(draft) = drafts.read().get(&recipe).cloned() else {
        return rsx! {
            if let Some(id) = open_case {
                Link { to: Route::RecipeReportCase { id }, new_tab: !drafts.read().is_empty(), "View open case #{id}" }
            } else {
                button { class: "btn", onclick: move |_| {
                    drafts.write().insert(recipe, CaseDraft { reviewed_version: version, reason: String::new() });
                }, "Open moderation case" }
            }
        };
    };
    let needs_review = draft.reviewed_version != version;
    let blocked = open_case.is_some() || needs_review || draft.reason.trim().is_empty();
    rsx! {
        form {
            onsubmit: move |event| async move {
                event.prevent_default();
                if busy() || blocked { return; }
                let Some(reason) = drafts.read().get(&recipe).map(|draft| draft.reason.clone()) else { return; };
                busy.set(true);
                error.set(String::new());
                match open_recipe_case(Some(actor), recipe, version, observed_update, last_seen_case, reason).await {
                    Ok(OpenCaseOutcome::Created(id)) => {
                        drafts.write().remove(&recipe);
                        if drafts.peek().is_empty() {
                            nav.push(Route::RecipeReportCase { id });
                        } else {
                            case_found.call((recipe, version, id));
                        }
                    }
                    Ok(OpenCaseOutcome::Existing(id)) => case_found.call((recipe, version, id)),
                    Err(err) => error.set(super::recipe_reports::feedback(err)),
                }
                busy.set(false);
            },
            label { "Reason for opening a case on v{version}"
                textarea { maxlength: "2000", required: true, disabled: busy(), value: draft.reason, oninput: move |e| {
                    if let Some(draft) = drafts.write().get_mut(&recipe) { draft.reason = e.value(); }
                } }
            }
            if let Some(id) = open_case {
                p { role: "status", "Case #{id} is already open. Your reason is still a draft and has not been added to the case." }
                Link { to: Route::RecipeReportCase { id }, new_tab: true, "View open case #{id} in a new tab" }
                button { class: "btn", r#type: "button", disabled: busy(), onclick: move |_| refresh.call(()), "Refresh case status" }
            } else if needs_review {
                p { role: "status", "You wrote this reason for v{draft.reviewed_version}. Review v{version} before opening a case." }
                button { class: "btn", r#type: "button", onclick: move |_| {
                    if let Some(draft) = drafts.write().get_mut(&recipe) { draft.reviewed_version = version; }
                }, "I have reviewed v{version}" }
            } else {
                p { "The recipe stays public while the case is reviewed." }
            }
            div { class: "admin-filters",
                button { class: "btn", r#type: "button", disabled: busy(), onclick: move |_| {
                    drafts.write().remove(&recipe);
                    error.set(String::new());
                }, "Discard draft" }
                if open_case.is_none() {
                    button { class: "btn btn-primary", r#type: "submit", disabled: busy() || blocked, "Open case" }
                }
            }
            if !error().is_empty() {
                p { role: "alert", "{error}" }
                button { class: "btn", r#type: "button", disabled: busy(), onclick: move |_| refresh.call(()), "Refresh results" }
            }
        }
    }
}
