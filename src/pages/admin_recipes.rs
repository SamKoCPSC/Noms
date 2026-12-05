use super::admin::AdminShell;
use super::admin_directory::{search_params, Directory, ResultPages, SearchForm};
use super::admin_users::account_route;
use crate::api::{admin_recipes::find_public_recipes, moderation::PAGE_SIZE};
use crate::auth::context::use_auth;
use crate::search_url::SearchRouteQuery;
use crate::Route;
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
                            if let Some(id) = recipe.report_id {
                                Link { to: Route::RecipeReportCase { id }, "Latest report #{id}" }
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
