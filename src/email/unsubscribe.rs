//! Signed, stateless unsubscribe tokens and RFC 8058 one-click handler (NOMS-032).
//!
//! Tokens encode `{ uid, cat, exp }` as URL-safe base64 JSON signed with
//! HMAC-SHA256 using a domain-separated key derived from
//! `NOMS_EMAIL_UNSUBSCRIBE_SECRET` (when set) or `SESSION_SECRET`.

use axum::body::Bytes;
use axum::extract::{Extension, Query};
use axum::http::{HeaderMap, StatusCode};
use axum::response::IntoResponse;
use base64::engine::general_purpose::URL_SAFE_NO_PAD;
use base64::Engine;
use chrono::Utc;
use serde::{Deserialize, Serialize};
use sha2::{Digest, Sha256};
use sqlx::PgPool;
use std::collections::HashMap;
use subtle::ConstantTimeEq;
use uuid::Uuid;

use crate::notifications::EmailUnsubscribeCategory;

const PURPOSE: &str = "noms-email-unsubscribe-v1";
pub const TOKEN_TTL_SECS: i64 = 90 * 24 * 3600;
const MAX_TOKEN_LEN: usize = 512;
pub const ONE_CLICK_UNSUBSCRIBE_BODY_LIMIT: usize = 4096;

#[derive(Debug, Clone, PartialEq, Eq, Serialize, Deserialize)]
pub struct UnsubscribeClaims {
    pub uid: Uuid,
    pub cat: EmailUnsubscribeCategory,
    pub exp: i64,
}

#[derive(Debug, Clone, PartialEq, Eq)]
pub enum UnsubscribeTokenError {
    MissingSecret,
    Malformed,
    InvalidSignature,
    Expired,
}

impl std::fmt::Display for UnsubscribeTokenError {
    fn fmt(&self, f: &mut std::fmt::Formatter<'_>) -> std::fmt::Result {
        match self {
            Self::MissingSecret => write!(f, "unsubscribe signing key unavailable"),
            Self::Malformed | Self::InvalidSignature => write!(f, "invalid unsubscribe link"),
            Self::Expired => write!(f, "this unsubscribe link has expired"),
        }
    }
}

fn signing_key() -> Result<[u8; 32], UnsubscribeTokenError> {
    if let Ok(explicit) = std::env::var("NOMS_EMAIL_UNSUBSCRIBE_SECRET") {
        let trimmed = explicit.trim();
        if !trimmed.is_empty() {
            let mut hasher = Sha256::new();
            hasher.update(PURPOSE.as_bytes());
            hasher.update(b":explicit:");
            hasher.update(trimmed.as_bytes());
            return Ok(hasher.finalize().into());
        }
    }
    crate::auth::session::derive_purpose_key(PURPOSE)
        .map_err(|_| UnsubscribeTokenError::MissingSecret)
}

/// RFC 2104 HMAC-SHA256 using `sha2::Sha256`.
fn hmac_sha256(key: &[u8; 32], message: &[u8]) -> [u8; 32] {
    const BLOCK_SIZE: usize = 64;
    let mut ipad = [0x36_u8; BLOCK_SIZE];
    let mut opad = [0x5c_u8; BLOCK_SIZE];
    for (i, &b) in key.iter().enumerate() {
        ipad[i] ^= b;
        opad[i] ^= b;
    }

    let mut inner = Sha256::new();
    inner.update(ipad);
    inner.update(message);
    let inner_hash = inner.finalize();

    let mut outer = Sha256::new();
    outer.update(opad);
    outer.update(inner_hash);
    outer.finalize().into()
}

pub fn create_unsubscribe_token_with_expiry(
    user_id: Uuid,
    category: EmailUnsubscribeCategory,
    exp: i64,
) -> Result<String, UnsubscribeTokenError> {
    let key = signing_key()?;
    let claims = UnsubscribeClaims {
        uid: user_id,
        cat: category,
        exp,
    };
    let payload = serde_json::to_vec(&claims).map_err(|_| UnsubscribeTokenError::Malformed)?;
    let encoded_payload = URL_SAFE_NO_PAD.encode(&payload);
    let sig = hmac_sha256(&key, encoded_payload.as_bytes());
    let encoded_sig = URL_SAFE_NO_PAD.encode(sig);
    Ok(format!("{encoded_payload}.{encoded_sig}"))
}

#[cfg(test)]
pub fn create_unsubscribe_token(
    user_id: Uuid,
    category: EmailUnsubscribeCategory,
) -> Result<String, UnsubscribeTokenError> {
    create_unsubscribe_token_with_expiry(user_id, category, Utc::now().timestamp() + TOKEN_TTL_SECS)
}

pub fn verify_unsubscribe_token(token: &str) -> Result<UnsubscribeClaims, UnsubscribeTokenError> {
    let trimmed = token.trim();
    if trimmed.is_empty() || trimmed.len() > MAX_TOKEN_LEN {
        return Err(UnsubscribeTokenError::Malformed);
    }
    let Some((encoded_payload, encoded_sig)) = trimmed.split_once('.') else {
        return Err(UnsubscribeTokenError::Malformed);
    };
    if encoded_sig.contains('.') || encoded_payload.is_empty() || encoded_sig.is_empty() {
        return Err(UnsubscribeTokenError::Malformed);
    }

    let provided_sig = URL_SAFE_NO_PAD
        .decode(encoded_sig.as_bytes())
        .map_err(|_| UnsubscribeTokenError::Malformed)?;
    if provided_sig.len() != 32 {
        return Err(UnsubscribeTokenError::InvalidSignature);
    }

    let key = signing_key()?;
    let expected_sig = hmac_sha256(&key, encoded_payload.as_bytes());
    if !bool::from(provided_sig.as_slice().ct_eq(&expected_sig)) {
        return Err(UnsubscribeTokenError::InvalidSignature);
    }

    let payload_bytes = URL_SAFE_NO_PAD
        .decode(encoded_payload.as_bytes())
        .map_err(|_| UnsubscribeTokenError::Malformed)?;
    let claims: UnsubscribeClaims =
        serde_json::from_slice(&payload_bytes).map_err(|_| UnsubscribeTokenError::Malformed)?;

    if claims.exp < Utc::now().timestamp() {
        return Err(UnsubscribeTokenError::Expired);
    }
    Ok(claims)
}

/// Build the user-facing web page URL (`/unsubscribe?token=...`).
pub fn web_unsubscribe_url(base_url: &str, token: &str) -> String {
    format!(
        "{}/unsubscribe?token={token}",
        base_url.trim_end_matches('/')
    )
}

/// Build the RFC 8058 one-click `List-Unsubscribe` POST endpoint URL.
pub fn one_click_unsubscribe_url(base_url: &str, token: &str) -> String {
    format!(
        "{}/api/email/unsubscribe?token={token}",
        base_url.trim_end_matches('/')
    )
}

/// `POST /api/email/unsubscribe` — RFC 8058 one-click unsubscribe handler used by
/// email clients (`List-Unsubscribe-Post: List-Unsubscribe=One-Click`).
/// Accepts the signed token via `?token=...` query parameter or `token=...` form field.
pub async fn handle_one_click_unsubscribe(
    Extension(pool): Extension<PgPool>,
    headers: HeaderMap,
    Query(query): Query<HashMap<String, String>>,
    body: Bytes,
) -> impl IntoResponse {
    let client_ip = headers
        .get(&*crate::middleware::rate_limit::RESOLVED_CLIENT_IP)
        .and_then(|v| v.to_str().ok())
        .and_then(|s| s.trim().parse::<std::net::IpAddr>().ok());
    if crate::security::enforce_resolved_request_budget(
        None,
        client_ip,
        crate::security::RequestClass::Mutation,
    )
    .is_err()
    {
        return (StatusCode::TOO_MANY_REQUESTS, "Too many requests");
    }

    let token = query.get("token").cloned().or_else(|| {
        url::form_urlencoded::parse(&body)
            .find(|(k, _)| k == "token")
            .map(|(_, v)| v.into_owned())
    });

    let Some(token) = token else {
        return (StatusCode::BAD_REQUEST, "Missing unsubscribe token");
    };

    let claims = match verify_unsubscribe_token(&token) {
        Ok(c) => c,
        Err(UnsubscribeTokenError::Expired) => {
            return (StatusCode::GONE, "Unsubscribe link has expired");
        }
        Err(UnsubscribeTokenError::MissingSecret) => {
            tracing::error!("Unsubscribe signing key is unavailable");
            return (
                StatusCode::INTERNAL_SERVER_ERROR,
                "Unable to process unsubscribe",
            );
        }
        Err(_) => {
            return (StatusCode::BAD_REQUEST, "Invalid unsubscribe token");
        }
    };

    match crate::security::run_with_database_budget(
        crate::security::DATABASE_EXECUTION_BUDGET,
        crate::db::email_outbox::apply_unsubscribe(&pool, claims.uid, claims.cat),
    )
    .await
    {
        Ok(Ok(_)) => (StatusCode::OK, "Unsubscribed"),
        Ok(Err(err)) => {
            tracing::error!(error = %err, "Failed to apply one-click email unsubscribe");
            (
                StatusCode::INTERNAL_SERVER_ERROR,
                "Unable to process unsubscribe",
            )
        }
        Err(_) => (StatusCode::SERVICE_UNAVAILABLE, "Request timed out"),
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn unsubscribe_token_round_trip_and_tamper_rejection() {
        crate::auth::session::set_test_secret("email-unsub-test-secret-32-bytes-long!!");
        let uid = Uuid::new_v4();
        let token = create_unsubscribe_token(uid, EmailUnsubscribeCategory::Newsletter).unwrap();

        let verified = verify_unsubscribe_token(&token).unwrap();
        assert_eq!(verified.uid, uid);
        assert_eq!(verified.cat, EmailUnsubscribeCategory::Newsletter);

        // Tampering with signature fails verification (flip the first signature char so
        // trailing base64url padding bits remain valid and decoding reaches signature check).
        let (payload_part, sig_part) = token.split_once('.').unwrap();
        let mut sig_chars = sig_part.chars();
        let first = sig_chars.next().unwrap();
        let flipped = if first == 'A' { 'B' } else { 'A' };
        let tampered = format!("{payload_part}.{flipped}{}", sig_chars.as_str());
        assert_eq!(
            verify_unsubscribe_token(&tampered),
            Err(UnsubscribeTokenError::InvalidSignature)
        );

        // Expired token is rejected.
        let expired = create_unsubscribe_token_with_expiry(
            uid,
            EmailUnsubscribeCategory::Likes,
            Utc::now().timestamp() - 60,
        )
        .unwrap();
        assert_eq!(
            verify_unsubscribe_token(&expired),
            Err(UnsubscribeTokenError::Expired)
        );
    }

    #[tokio::test]
    async fn one_click_post_unsubscribe_updates_preferences_and_enforces_limits() {
        use axum::body::Body;
        use axum::extract::DefaultBodyLimit;
        use axum::http::Request;
        use tower::ServiceExt;

        crate::auth::session::set_test_secret("email-unsub-http-test-secret-32-bytes!");
        let (_db, pool) = crate::test_utils::setup_test_db().await;
        let user = crate::test_utils::insert_test_user(&pool).await;

        let mut prefs = crate::db::notifications::get_preferences(&pool, user.id)
            .await
            .unwrap();
        prefs.email_newsletter = true;
        prefs.email_recipe_forks = true;
        prefs.email_recipe_comments = true;
        prefs.in_app_recipe_comments = true;
        crate::db::notifications::update_preferences(&pool, user.id, prefs)
            .await
            .unwrap();

        let token =
            create_unsubscribe_token(user.id, EmailUnsubscribeCategory::Newsletter).unwrap();
        let app = axum::Router::new()
            .route(
                "/api/email/unsubscribe",
                axum::routing::post(handle_one_click_unsubscribe)
                    .layer(DefaultBodyLimit::max(ONE_CLICK_UNSUBSCRIBE_BODY_LIMIT)),
            )
            .layer(Extension(pool.clone()));

        // 1. Query token + RFC 8058 body unsubscribes Newsletter only.
        let req = Request::post(format!("/api/email/unsubscribe?token={token}"))
            .header(
                &*crate::middleware::rate_limit::RESOLVED_CLIENT_IP,
                "198.51.100.25",
            )
            .body(Body::from("List-Unsubscribe=One-Click"))
            .unwrap();
        let resp = app.clone().oneshot(req).await.unwrap();
        assert_eq!(resp.status(), StatusCode::OK);

        let updated = crate::db::notifications::get_preferences(&pool, user.id)
            .await
            .unwrap();
        assert!(!updated.email_newsletter);
        assert!(updated.email_recipe_forks);
        assert!(updated.email_recipe_comments);
        assert!(updated.in_app_recipe_comments);

        // 2. Form-encoded body token also works.
        let forks_token =
            create_unsubscribe_token(user.id, EmailUnsubscribeCategory::RecipeForks).unwrap();
        let form_req = Request::post("/api/email/unsubscribe")
            .header(
                &*crate::middleware::rate_limit::RESOLVED_CLIENT_IP,
                "198.51.100.26",
            )
            .body(Body::from(format!("token={forks_token}")))
            .unwrap();
        let form_resp = app.clone().oneshot(form_req).await.unwrap();
        assert_eq!(form_resp.status(), StatusCode::OK);
        assert!(
            !crate::db::notifications::get_preferences(&pool, user.id)
                .await
                .unwrap()
                .email_recipe_forks
        );

        // 3. Expired token returns 410 Gone.
        let expired = create_unsubscribe_token_with_expiry(
            user.id,
            EmailUnsubscribeCategory::Likes,
            Utc::now().timestamp() - 60,
        )
        .unwrap();
        let exp_req = Request::post(format!("/api/email/unsubscribe?token={expired}"))
            .header(
                &*crate::middleware::rate_limit::RESOLVED_CLIENT_IP,
                "198.51.100.27",
            )
            .body(Body::empty())
            .unwrap();
        assert_eq!(
            app.clone().oneshot(exp_req).await.unwrap().status(),
            StatusCode::GONE
        );

        // 4. Invalid token returns 400 Bad Request.
        let bad_req = Request::post("/api/email/unsubscribe?token=invalid.token")
            .header(
                &*crate::middleware::rate_limit::RESOLVED_CLIENT_IP,
                "198.51.100.28",
            )
            .body(Body::empty())
            .unwrap();
        assert_eq!(
            app.clone().oneshot(bad_req).await.unwrap().status(),
            StatusCode::BAD_REQUEST
        );

        // 5. Oversized body (> 4 KiB) is rejected with 413 Payload Too Large.
        let big_req = Request::post("/api/email/unsubscribe")
            .header(
                &*crate::middleware::rate_limit::RESOLVED_CLIENT_IP,
                "198.51.100.29",
            )
            .body(Body::from(vec![b'a'; ONE_CLICK_UNSUBSCRIBE_BODY_LIMIT + 1]))
            .unwrap();
        assert_eq!(
            app.oneshot(big_req).await.unwrap().status(),
            StatusCode::PAYLOAD_TOO_LARGE
        );
    }
}
