//! Return the decision only after OAuth has established the member's identity.
//! Keep the reason out of redirect parameters, logs, and browser storage.
use axum::{
    http::{header, StatusCode},
    response::{Html, IntoResponse, Response},
};
use chrono::{DateTime, Utc};

use crate::{api::commenting_restrictions::stamp, recipe_html::render::escape};

pub(super) fn notice(reason: &str, ends_at: Option<DateTime<Utc>>) -> Response {
    let (title, duration) = match ends_at {
        Some(end) => (
            "Account suspended",
            format!("You can sign in again on {}.", stamp(end)),
        ),
        None => (
            "Account permanently banned",
            "This ban has no end date. A moderator can lift it after review.".to_owned(),
        ),
    };
    let contact = std::env::var("NOMS_SUPPORT_EMAIL")
        .ok()
        .filter(|email| !email.trim().is_empty())
        .map(|email| format!("email <strong>{}</strong>", escape(email.trim())))
        .unwrap_or_else(|| "contact the site administrator".to_owned());
    let reason = escape(reason);
    let html = format!(
        include_str!("suspension.html"),
        title = title,
        duration = duration,
        reason = reason,
        contact = contact
    );
    (
        StatusCode::FORBIDDEN,
        [
            (header::CACHE_CONTROL, "private, no-store"),
            (header::REFERRER_POLICY, "no-referrer"),
            (header::CONTENT_SECURITY_POLICY, "default-src 'none'; style-src 'unsafe-inline'; base-uri 'none'; frame-ancestors 'none'; form-action 'none'"),
        ],
        Html(html),
    ).into_response()
}
