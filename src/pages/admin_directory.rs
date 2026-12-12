use crate::search_url::SearchRouteQuery;
use crate::Route;
use dioxus::prelude::*;

#[derive(Clone, Copy, PartialEq)]
pub(super) enum Directory {
    Users,
    Recipes,
    Comments,
}

impl Directory {
    pub(super) fn route(self, q: &str, page: u32) -> Route {
        let mut params = url::form_urlencoded::Serializer::new(String::new());
        if !q.is_empty() {
            params.append_pair("q", q);
        }
        if page > 0 {
            params.append_pair("page", &page.to_string());
        }
        let query = SearchRouteQuery::new(params.finish());
        match self {
            Self::Users => Route::AdminUsers { query },
            Self::Recipes => Route::AdminRecipes { query },
            Self::Comments => Route::AdminComments { query },
        }
    }
}
pub(super) fn search_params(query: &SearchRouteQuery) -> (String, u32) {
    let mut term = String::new();
    let mut page = 0;
    for (key, value) in url::form_urlencoded::parse(query.as_str().as_bytes()) {
        match key.as_ref() {
            "q" => term = value.into_owned(),
            "page" => page = value.parse().unwrap_or_default(),
            _ => {}
        }
    }
    (term, page)
}

#[component]
pub(super) fn SearchForm(
    directory: Directory,
    term: String,
    #[props(default)] allow_switch: bool,
) -> Element {
    let mut selected = use_signal(|| directory);
    let directory = if allow_switch { selected() } else { directory };
    let mut input = use_signal(|| term);
    let (label, max_len) = match directory {
        Directory::Users => ("Username or display name", 101),
        Directory::Recipes => ("Public recipe title", 255),
        Directory::Comments => (
            "Words in a comment or reply",
            crate::search::MAX_SEARCH_TEXT_CHARS,
        ),
    };
    rsx! {
        form {
            class: "admin-user-search",
            onsubmit: move |event| {
                event.prevent_default();
                let text = input();
                let q = match directory {
                    Directory::Users => text.trim().trim_start_matches('@').trim(),
                    Directory::Recipes | Directory::Comments => text.trim(),
                };
                if !q.is_empty() {
                    navigator().push(directory.route(q, 0));
                }
            },
            if !allow_switch { label { r#for: "admin-directory-query", "{label}" } }
            div {
                if allow_switch {
                    select { aria_label: "Search directory", onchange: move |event| {
                        selected.set(match event.value().as_str() {
                            "recipes" => Directory::Recipes,
                            "comments" => Directory::Comments,
                            _ => Directory::Users,
                        });
                    },
                        option { value: "users", "Users" }
                        option { value: "recipes", "Recipes" }
                        option { value: "comments", "Comments" }
                    }
                }
                input {
                    id: "admin-directory-query",
                    aria_label: label,
                    placeholder: if allow_switch { label } else { "" },
                    r#type: "search",
                    maxlength: "{max_len}",
                    required: true,
                    value: input(),
                    oninput: move |e| input.set(e.value()),
                }
                button { r#type: "submit", class: "btn btn-primary", "Search" }
            }
        }
    }
}

#[component]
pub(super) fn ResultPages(
    directory: Directory,
    term: String,
    page: u32,
    has_next: bool,
) -> Element {
    rsx! {
        nav { class: "admin-filters", aria_label: "Search result pages",
            if page > 0 {
                Link { to: directory.route(&term, page - 1), "Previous" }
            }
            if has_next {
                Link { to: directory.route(&term, page + 1), "Next" }
            }
        }
    }
}
