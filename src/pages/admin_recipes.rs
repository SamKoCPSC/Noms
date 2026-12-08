use super::admin::AdminShell;
use super::admin_directory::{search_params, Directory, ResultPages, SearchForm};
use super::admin_users::account_route;
use crate::api::{
    admin_recipes::find_public_recipes, moderation::PAGE_SIZE, recipe_reports::open_recipe_case,
};
use crate::auth::context::use_auth;
use crate::search_url::SearchRouteQuery;
use crate::Route;
use chrono::{DateTime, Utc};
use dioxus::prelude::*;
use uuid::Uuid;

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
    rsx! {
        h1 { "Recipes" }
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
                                "{recipe.title}"
                            }
                            p {
                                "By "
                                Link { to: account_route(recipe.author_id), "@{recipe.username}" }
                            }
                            div { class: "admin-filters",
                                if let Some(version) = recipe.version {
                                    Link {
                                        to: Route::RecipeVersionDetail { id: recipe.id.to_string(), version_number: version },
                                        "Read version {version}"
                                    }
                                }
                                if let Some(id) = recipe.open_case_id {
                                    Link { to: Route::RecipeReportCase { id }, "View open case #{id}" }
                                }
                                if let Some(id) = recipe.report_id.filter(|id| Some(*id) != recipe.open_case_id) {
                                    Link { to: Route::RecipeReportCase { id }, "Latest case #{id}" }
                                }
                            }
                            if let (Some(version), None) = (recipe.version, recipe.open_case_id) {
                                OpenCaseForm {
                                    key: "{recipe.id}-{version}-{recipe.updated_at}",
                                    actor, recipe: recipe.id, version, observed_update: recipe.updated_at,
                                    last_seen_case: recipe.report_id, refresh: move |_| results.restart(),
                                }
                            }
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
    refresh: EventHandler<()>,
) -> Element {
    let mut open = use_signal(|| false);
    let mut reason = use_signal(String::new);
    let mut busy = use_signal(|| false);
    let mut error = use_signal(String::new);
    let nav = use_navigator();
    rsx! {
        if !open() {
            button { class: "btn", onclick: move |_| open.set(true), "Open moderation case" }
        } else {
            form {
                onsubmit: move |event| async move {
                    event.prevent_default();
                    if busy() || reason.read().trim().is_empty() { return; }
                    busy.set(true);
                    error.set(String::new());
                    match open_recipe_case(Some(actor), recipe, version, observed_update, last_seen_case, reason()).await {
                        Ok(id) => { nav.push(Route::RecipeReportCase { id }); }
                        Err(err) => error.set(super::recipe_reports::feedback(err)),
                    }
                    busy.set(false);
                },
                label { "Reason for opening a case on v{version}"
                    textarea { maxlength: "2000", required: true, disabled: busy(), value: reason(), oninput: move |e| reason.set(e.value()) }
                }
                p { "The recipe stays public while the case is reviewed." }
                div { class: "admin-filters",
                    button { class: "btn", r#type: "button", disabled: busy(), onclick: move |_| { open.set(false); reason.set(String::new()); error.set(String::new()); }, "Cancel" }
                    button { class: "btn btn-primary", r#type: "submit", disabled: busy() || reason.read().trim().is_empty(), "Open case" }
                }
                if !error().is_empty() {
                    p { role: "alert", "{error}" }
                    button { class: "btn", r#type: "button", disabled: busy(), onclick: move |_| refresh.call(()), "Refresh results" }
                }
            }
        }
    }
}
