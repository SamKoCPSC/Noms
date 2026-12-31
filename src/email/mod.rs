//! Transactional email configuration, transport abstraction, and Resend HTTP API client (NOMS-032).

#![cfg(feature = "server")]

pub mod templates;
pub mod unsubscribe;

use std::collections::BTreeMap;
use std::future::Future;
use std::pin::Pin;
use std::sync::Arc;
use std::time::Duration;

use serde::{Deserialize, Serialize};
use url::Url;

use crate::config::DeploymentMode;

const DEFAULT_FROM: &str = "Noms <notifications@nomsrecipes.com>";
const DEFAULT_RESEND_API_URL: &str = "https://api.resend.com/emails";
const DEFAULT_WORKER_INTERVAL_SECS: u64 = 5;

#[derive(Debug, Clone, PartialEq, Eq)]
pub enum EmailProviderConfig {
    /// Logs rendered email metadata locally without making outbound HTTP calls.
    Log,
    /// Sends emails through the Resend HTTP API (`POST /emails`).
    Resend { api_key: String, api_url: String },
}

#[derive(Debug, Clone)]
pub struct EmailConfig {
    pub provider: EmailProviderConfig,
    pub from: String,
    pub reply_to: Option<String>,
    pub base_url: String,
    pub worker_interval: Duration,
}

impl EmailConfig {
    pub fn provider_name(&self) -> &'static str {
        match self.provider {
            EmailProviderConfig::Log => "log",
            EmailProviderConfig::Resend { .. } => "resend",
        }
    }

    pub fn from_env(base_url: &str, mode: DeploymentMode) -> Result<Self, String> {
        Self::from_lookup(|k| std::env::var(k).ok(), base_url, mode)
    }

    pub fn from_lookup<F>(lookup: F, base_url: &str, mode: DeploymentMode) -> Result<Self, String>
    where
        F: Fn(&str) -> Option<String>,
    {
        let trimmed_var = |key: &str| {
            lookup(key)
                .map(|s| s.trim().to_string())
                .filter(|s| !s.is_empty())
        };

        let raw_provider = trimmed_var("NOMS_EMAIL_PROVIDER")
            .unwrap_or_default()
            .to_ascii_lowercase();

        let from = trimmed_var("NOMS_EMAIL_FROM").unwrap_or_else(|| DEFAULT_FROM.to_string());
        validate_header_address("NOMS_EMAIL_FROM", &from)?;

        let reply_to = trimmed_var("NOMS_EMAIL_REPLY_TO");
        if let Some(ref addr) = reply_to {
            validate_header_address("NOMS_EMAIL_REPLY_TO", addr)?;
        }

        let interval_secs = trimmed_var("NOMS_EMAIL_WORKER_INTERVAL_SECS")
            .and_then(|v| v.parse::<u64>().ok())
            .unwrap_or(DEFAULT_WORKER_INTERVAL_SECS)
            .clamp(1, 300);

        let provider = match raw_provider.as_str() {
            "" | "log" => EmailProviderConfig::Log,
            "resend" => {
                let api_key = trimmed_var("RESEND_API_KEY")
                    .filter(|s| s.len() >= 8 && !s.chars().any(char::is_control))
                    .ok_or_else(|| {
                        "RESEND_API_KEY must be set (at least 8 characters) when NOMS_EMAIL_PROVIDER=resend"
                            .to_string()
                    })?;
                let api_url = trimmed_var("RESEND_API_URL")
                    .unwrap_or_else(|| DEFAULT_RESEND_API_URL.to_string());
                let parsed = Url::parse(&api_url)
                    .map_err(|_| "RESEND_API_URL must be a valid URL".to_string())?;
                if mode == DeploymentMode::Production && parsed.scheme() != "https" {
                    return Err("RESEND_API_URL must use https in production".to_string());
                }
                if !matches!(parsed.scheme(), "http" | "https") {
                    return Err("RESEND_API_URL must use http or https".to_string());
                }
                EmailProviderConfig::Resend { api_key, api_url }
            }
            other => {
                return Err(format!(
                    "NOMS_EMAIL_PROVIDER must be 'log' or 'resend' (got '{other}')"
                ));
            }
        };

        Ok(Self {
            provider,
            from,
            reply_to,
            base_url: base_url.trim_end_matches('/').to_string(),
            worker_interval: Duration::from_secs(interval_secs),
        })
    }
}

fn validate_header_address(name: &str, value: &str) -> Result<(), String> {
    if value.chars().any(char::is_control) || !value.contains('@') {
        return Err(format!("{name} must contain a valid email address"));
    }
    Ok(())
}

/// Returns `Some(trimmed)` only if the address is a real deliverable email,
/// filtering out synthetic OAuth placeholder addresses (`noreply+...@placeholder`).
pub fn deliverable_email(raw: &str) -> Option<&str> {
    let trimmed = raw.trim();
    if trimmed.is_empty()
        || trimmed.len() > 254
        || trimmed.chars().any(|c| c.is_control() || c.is_whitespace())
    {
        return None;
    }
    let (local, domain) = trimmed.split_once('@')?;
    if local.is_empty() || domain.is_empty() || domain.contains('@') {
        return None;
    }
    if domain.eq_ignore_ascii_case("placeholder") || !domain.contains('.') {
        return None;
    }
    Some(trimmed)
}

#[derive(Debug, Clone, PartialEq, Eq)]
pub struct RenderedEmail {
    pub idempotency_key: String,
    pub to: String,
    pub subject: String,
    pub kind: String,
    pub html: String,
    pub text: String,
    pub one_click_unsubscribe_url: Option<String>,
}

#[derive(Debug, Clone, PartialEq, Eq)]
pub enum SendError {
    /// Retryable transport/provider error (network timeout, 408/425/429/5xx).
    Transient(String),
    /// Non-retryable error (4xx validation/auth/suppression error).
    Permanent(String),
}

impl std::fmt::Display for SendError {
    fn fmt(&self, f: &mut std::fmt::Formatter<'_>) -> std::fmt::Result {
        match self {
            Self::Transient(msg) => write!(f, "transient email error: {msg}"),
            Self::Permanent(msg) => write!(f, "permanent email error: {msg}"),
        }
    }
}

pub type SendFuture<'a> =
    Pin<Box<dyn Future<Output = Result<Option<String>, SendError>> + Send + 'a>>;

pub trait EmailTransport: Send + Sync {
    fn send<'a>(&'a self, email: &'a RenderedEmail) -> SendFuture<'a>;
}

/// Local / unconfigured sink that logs metadata without calling an external email API.
pub struct LogTransport;

impl EmailTransport for LogTransport {
    fn send<'a>(&'a self, email: &'a RenderedEmail) -> SendFuture<'a> {
        Box::pin(async move {
            tracing::info!(
                idempotency_key = %email.idempotency_key,
                kind = %email.kind,
                subject = %email.subject,
                has_unsubscribe = email.one_click_unsubscribe_url.is_some(),
                "Email delivered via local log transport"
            );
            Ok(Some(format!("log-{}", email.idempotency_key)))
        })
    }
}

/// Resend HTTP API transport (`POST https://api.resend.com/emails`).
pub struct ResendTransport {
    client: reqwest::Client,
    api_key: String,
    api_url: String,
    from: String,
    reply_to: Option<String>,
}

impl ResendTransport {
    pub fn new(api_key: String, api_url: String, from: String, reply_to: Option<String>) -> Self {
        let client = reqwest::Client::builder()
            .timeout(Duration::from_secs(15))
            .build()
            .unwrap_or_else(|_| reqwest::Client::new());
        Self {
            client,
            api_key,
            api_url,
            from,
            reply_to,
        }
    }
}

#[derive(Serialize)]
struct ResendPayload<'a> {
    from: &'a str,
    to: [&'a str; 1],
    subject: &'a str,
    html: &'a str,
    text: &'a str,
    #[serde(skip_serializing_if = "Option::is_none")]
    reply_to: Option<&'a str>,
    #[serde(skip_serializing_if = "Option::is_none")]
    headers: Option<BTreeMap<&'static str, String>>,
}

#[derive(Deserialize)]
struct ResendSuccess {
    id: Option<String>,
}

impl EmailTransport for ResendTransport {
    fn send<'a>(&'a self, email: &'a RenderedEmail) -> SendFuture<'a> {
        Box::pin(async move {
            let headers = email.one_click_unsubscribe_url.as_ref().map(|url| {
                let mut map = BTreeMap::new();
                map.insert("List-Unsubscribe", format!("<{url}>"));
                map.insert(
                    "List-Unsubscribe-Post",
                    "List-Unsubscribe=One-Click".to_string(),
                );
                map
            });
            let payload = ResendPayload {
                from: &self.from,
                to: [&email.to],
                subject: &email.subject,
                html: &email.html,
                text: &email.text,
                reply_to: self.reply_to.as_deref(),
                headers,
            };

            let resp = self
                .client
                .post(&self.api_url)
                .bearer_auth(&self.api_key)
                .header("Idempotency-Key", &email.idempotency_key)
                .json(&payload)
                .send()
                .await
                .map_err(|err| SendError::Transient(format!("request failed: {err}")))?;

            let status = resp.status();
            let body_text = resp.text().await.unwrap_or_default();
            if status.is_success() {
                let parsed: Option<ResendSuccess> = serde_json::from_str(&body_text).ok();
                return Ok(parsed.and_then(|p| p.id));
            }

            let snippet = crate::notifications::truncate_chars(&body_text, 240);
            let msg = format!("HTTP {}: {snippet}", status.as_u16());
            if matches!(status.as_u16(), 408 | 425 | 429) || status.is_server_error() {
                Err(SendError::Transient(msg))
            } else {
                Err(SendError::Permanent(msg))
            }
        })
    }
}

pub fn build_transport(config: &EmailConfig) -> Arc<dyn EmailTransport> {
    match &config.provider {
        EmailProviderConfig::Log => Arc::new(LogTransport),
        EmailProviderConfig::Resend { api_key, api_url } => Arc::new(ResendTransport::new(
            api_key.clone(),
            api_url.clone(),
            config.from.clone(),
            config.reply_to.clone(),
        )),
    }
}

#[cfg(test)]
mod tests {
    use super::*;
    use wiremock::matchers::{body_json, header, method, path};
    use wiremock::{Mock, MockServer, ResponseTemplate};

    #[test]
    fn deliverable_email_filters_placeholders_and_malformed_addresses() {
        assert_eq!(
            deliverable_email("  sam@example.com  "),
            Some("sam@example.com")
        );
        assert_eq!(
            deliverable_email("noreply+550e8400-e29b-41d4-a716-446655440000@placeholder"),
            None
        );
        assert_eq!(deliverable_email("user@localhost"), None);
        assert_eq!(deliverable_email("bad\r\n@example.com"), None);
        assert_eq!(deliverable_email(""), None);
    }

    #[test]
    fn email_config_defaults_to_log_and_validates_resend_settings() {
        let cfg = EmailConfig::from_lookup(
            |_| None,
            "https://noms.cooking/",
            DeploymentMode::Production,
        )
        .unwrap();
        assert_eq!(cfg.provider, EmailProviderConfig::Log);
        assert_eq!(cfg.from, "Noms <notifications@nomsrecipes.com>");
        assert_eq!(cfg.base_url, "https://noms.cooking");

        // Resend without API key fails closed.
        let err = EmailConfig::from_lookup(
            |k| (k == "NOMS_EMAIL_PROVIDER").then_some("resend".into()),
            "https://noms.cooking",
            DeploymentMode::Production,
        )
        .unwrap_err();
        assert!(err.contains("RESEND_API_KEY"));

        // Resend rejects plain HTTP API URL in production.
        let err = EmailConfig::from_lookup(
            |k| match k {
                "NOMS_EMAIL_PROVIDER" => Some("resend".into()),
                "RESEND_API_KEY" => Some("re_test_1234567890".into()),
                "RESEND_API_URL" => Some("http://insecure.example/emails".into()),
                _ => None,
            },
            "https://noms.cooking",
            DeploymentMode::Production,
        )
        .unwrap_err();
        assert!(err.contains("https"));
    }

    #[tokio::test]
    async fn resend_transport_sends_headers_and_classifies_errors() {
        let server = MockServer::start().await;
        let expected_body = serde_json::json!({
            "from": "Noms <notifications@noms.cooking>",
            "to": ["cook@example.test"],
            "subject": "Welcome to Noms",
            "html": "<p>Hello</p>",
            "text": "Hello",
            "reply_to": "support@noms.cooking",
            "headers": {
                "List-Unsubscribe": "<https://noms.cooking/api/email/unsubscribe?token=abc>",
                "List-Unsubscribe-Post": "List-Unsubscribe=One-Click"
            }
        });
        Mock::given(method("POST"))
            .and(path("/emails"))
            .and(header("authorization", "Bearer re_test_key_1234"))
            .and(header("idempotency-key", "noms-email-7"))
            .and(body_json(&expected_body))
            .respond_with(
                ResponseTemplate::new(200).set_body_json(serde_json::json!({"id": "msg_abc123"})),
            )
            .mount(&server)
            .await;

        let transport = ResendTransport::new(
            "re_test_key_1234".into(),
            format!("{}/emails", server.uri()),
            "Noms <notifications@noms.cooking>".into(),
            Some("support@noms.cooking".into()),
        );
        let msg = RenderedEmail {
            idempotency_key: "noms-email-7".into(),
            to: "cook@example.test".into(),
            subject: "Welcome to Noms".into(),
            kind: "recipe_comment".into(),
            html: "<p>Hello</p>".into(),
            text: "Hello".into(),
            one_click_unsubscribe_url: Some(
                "https://noms.cooking/api/email/unsubscribe?token=abc".into(),
            ),
        };
        let id = transport.send(&msg).await.unwrap();
        assert_eq!(id.as_deref(), Some("msg_abc123"));

        // Verify transient 429 vs permanent 422 classification.
        let server_err = MockServer::start().await;
        Mock::given(method("POST"))
            .and(path("/rate-limited"))
            .respond_with(ResponseTemplate::new(429).set_body_string("rate limited"))
            .mount(&server_err)
            .await;
        Mock::given(method("POST"))
            .and(path("/invalid"))
            .respond_with(ResponseTemplate::new(422).set_body_string("invalid recipient"))
            .mount(&server_err)
            .await;

        let t429 = ResendTransport::new(
            "re_test_key_1234".into(),
            format!("{}/rate-limited", server_err.uri()),
            DEFAULT_FROM.into(),
            None,
        );
        assert!(matches!(
            t429.send(&msg).await,
            Err(SendError::Transient(_))
        ));

        let t422 = ResendTransport::new(
            "re_test_key_1234".into(),
            format!("{}/invalid", server_err.uri()),
            DEFAULT_FROM.into(),
            None,
        );
        assert!(matches!(
            t422.send(&msg).await,
            Err(SendError::Permanent(_))
        ));
    }
}
