use super::admin::AdminShell;
use super::admin_directory::{search_params, Directory, ResultPages, SearchForm};
use super::admin_users::{account_route, CommentCard, Thread};
use crate::api::{admin_comments::find_comments, moderation::PAGE_SIZE};
use crate::auth::context::use_auth;
use crate::search_url::SearchRouteQuery;
use crate::Route;
use dioxus::prelude::*;
use uuid::Uuid;

#[component]
pub fn AdminComments(query: SearchRouteQuery) -> Element {
    let auth = use_auth();
    rsx! {
        AdminShell {
            for actor in auth.current_user_id {
                CommentLookup { key: "{actor}-{query}", actor, query: query.clone() }
            }
        }
    }
}

#[component]
fn CommentLookup(actor: Uuid, query: SearchRouteQuery) -> Element {
    let (term, page) = search_params(&query);
    let submitted = term.clone();
    let mut results = use_resource(move || {
        let q = submitted.clone();
        async move {
            if q.is_empty() {
                Ok(Vec::new())
            } else {
                find_comments(Some(actor), q, page).await
            }
        }
    });
    rsx! {
        h1 { class: "brand-title", crate::components::base::PageIcon { kind: crate::components::base::PageIconKind::Discussion, compact: true } span { "Comments" } }
        SearchForm { directory: Directory::Comments, term: term.clone() }
        if !term.is_empty() {
            match &*results.read() {
                None => rsx! {
                    p { role: "status", "Searching…" }
                },
                Some(Err(_)) => rsx! {
                    p { role: "alert", "Unable to search comments." }
                    button { class: "btn", onclick: move |_| results.restart(), "Retry" }
                },
                Some(Ok(rows)) => rsx! {
                    if rows.is_empty() {
                        p { role: "status", "No comments found on this page." }
                    }
                    for row in rows.iter().take(PAGE_SIZE) {
                        CommentCard {
                            key: "{row.comment.id}",
                            actor,
                            item: row.comment.clone(),
                            thread: Route::AdminCommentThread {
                                comment: row.comment.id,
                                query: query.clone(),
                            },
                            small {
                                "By "
                                if let (Some(id), Some(name)) = (row.author_id, &row.username) {
                                    Link { to: account_route(id), "@{name}" }
                                } else {
                                    "Former member"
                                }
                            }
                        }
                    }
                    ResultPages {
                        directory: Directory::Comments,
                        term: term.clone(),
                        page,
                        has_next: rows.len() > PAGE_SIZE,
                    }
                },
            }
        }
    }
}

#[component]
pub fn AdminCommentThread(comment: i64, query: SearchRouteQuery) -> Element {
    let auth = use_auth();
    rsx! {
        AdminShell {
            Link { to: Route::AdminComments { query }, "← Comment search" }
            for actor in auth.current_user_id {
                Thread { key: "{actor}-{comment}", actor, comment }
            }
        }
    }
}
