//! Background transactional email delivery worker (NOMS-032).
//!
//! Periodically claims due rows from `email_outbox`, re-checks preferences and
//! live target visibility, renders HTML + plain-text bodies with signed
//! unsubscribe links, dispatches via `EmailTransport`, and handles retries.

use std::sync::Arc;
use std::time::{Duration, Instant};

use sqlx::PgPool;
use tracing::{debug, error, info, warn};

use crate::db::email_outbox::{self, DeliverabilityCheck};
use crate::email::templates::render_outbox_email;
use crate::email::unsubscribe::{create_unsubscribe_token_with_expiry, TOKEN_TTL_SECS};
use crate::email::{EmailConfig, EmailTransport, SendError};
use crate::notifications::EmailUnsubscribeCategory;

const BATCH_SIZE: i64 = 20;
const MAX_BATCHES_PER_TICK: usize = 5;
const LEASE_SECS: i64 = 120;
const PRUNE_INTERVAL: Duration = Duration::from_secs(3600);
const RETENTION_DAYS: i32 = 30;

#[derive(Debug, Default, Clone, Copy, PartialEq, Eq)]
pub struct DeliveryCycleStats {
    pub sent: u64,
    pub skipped: u64,
    pub retried: u64,
    pub failed: u64,
}

impl DeliveryCycleStats {
    fn total(self) -> u64 {
        self.sent + self.skipped + self.retried + self.failed
    }
}

/// Spawn the background email delivery worker.
/// Dropped automatically on server shutdown.
pub fn spawn_email_delivery(pool: PgPool, transport: Arc<dyn EmailTransport>, config: EmailConfig) {
    info!(
        interval_secs = config.worker_interval.as_secs(),
        provider = ?config.provider_name(),
        "Spawning email delivery worker"
    );
    tokio::spawn(async move {
        let mut interval = tokio::time::interval(config.worker_interval);
        let mut last_prune = Instant::now();
        // Skip immediate tick so startup stays fast.
        interval.tick().await;
        loop {
            interval.tick().await;
            for _ in 0..MAX_BATCHES_PER_TICK {
                match run_delivery_batch(&pool, transport.as_ref(), &config.base_url).await {
                    Ok((claimed, stats)) => {
                        if stats.total() > 0 {
                            info!(
                                sent = stats.sent,
                                skipped = stats.skipped,
                                retried = stats.retried,
                                failed = stats.failed,
                                "Processed email delivery batch"
                            );
                        }
                        if claimed < BATCH_SIZE as usize {
                            break;
                        }
                    }
                    Err(err) => {
                        error!(error = %err, "Email delivery batch failed");
                        break;
                    }
                }
            }
            if last_prune.elapsed() >= PRUNE_INTERVAL {
                last_prune = Instant::now();
                match email_outbox::prune_old_outbox_rows(&pool, RETENTION_DAYS).await {
                    Ok(pruned) if pruned > 0 => {
                        debug!(pruned, "Pruned expired email_outbox rows");
                    }
                    Ok(_) => {}
                    Err(err) => warn!(error = %err, "Failed to prune old email_outbox rows"),
                }
            }
        }
    });
}

async fn record_failure(
    pool: &PgPool,
    row: &email_outbox::OutboxEmail,
    error: &str,
    permanent: bool,
    stats: &mut DeliveryCycleStats,
) -> Result<(), sqlx::Error> {
    if email_outbox::mark_retry_or_failed(pool, row.id, row.attempts, error, permanent).await? {
        if permanent || row.attempts >= email_outbox::MAX_EMAIL_ATTEMPTS {
            stats.failed += 1;
        } else {
            stats.retried += 1;
        }
    }
    Ok(())
}

async fn process_claimed_row(
    pool: &PgPool,
    transport: &dyn EmailTransport,
    base_url: &str,
    row: &email_outbox::OutboxEmail,
    stats: &mut DeliveryCycleStats,
) -> Result<(), sqlx::Error> {
    match email_outbox::check_before_send(pool, row).await? {
        DeliverabilityCheck::Skip(reason) => {
            if email_outbox::mark_skipped(pool, row.id, row.attempts, reason).await? {
                stats.skipped += 1;
            }
            return Ok(());
        }
        DeliverabilityCheck::Deliver => {}
    }

    // Derive expiry deterministically from `row.created_at` so retries produce the
    // exact same payload for Resend's `Idempotency-Key` contract.
    let unsub_token = match (
        row.user_id,
        row.unsubscribe_category
            .as_deref()
            .and_then(EmailUnsubscribeCategory::from_db),
    ) {
        (Some(uid), Some(cat)) => {
            let exp = row.created_at.timestamp().saturating_add(TOKEN_TTL_SECS);
            match create_unsubscribe_token_with_expiry(uid, cat, exp) {
                Ok(tok) => Some(tok),
                Err(err) => {
                    warn!(
                        outbox_id = row.id,
                        error = %err,
                        "Failed to sign unsubscribe token; retrying later"
                    );
                    record_failure(pool, row, &err.to_string(), false, stats).await?;
                    return Ok(());
                }
            }
        }
        _ => None,
    };

    let rendered = render_outbox_email(base_url, row, unsub_token.as_deref());
    match transport.send(&rendered).await {
        Ok(provider_id) => {
            if email_outbox::mark_sent(pool, row.id, row.attempts, provider_id.as_deref()).await? {
                stats.sent += 1;
            }
        }
        Err(SendError::Transient(msg)) => {
            warn!(
                outbox_id = row.id,
                attempt = row.attempts,
                error = %msg,
                "Transient email send failure"
            );
            record_failure(pool, row, &msg, false, stats).await?;
        }
        Err(SendError::Permanent(msg)) => {
            warn!(
                outbox_id = row.id,
                attempt = row.attempts,
                error = %msg,
                "Permanent email send failure"
            );
            record_failure(pool, row, &msg, true, stats).await?;
        }
    }

    Ok(())
}

/// Claim and process a single bounded batch from `email_outbox`.
pub async fn run_delivery_batch(
    pool: &PgPool,
    transport: &dyn EmailTransport,
    base_url: &str,
) -> Result<(usize, DeliveryCycleStats), sqlx::Error> {
    let rows = email_outbox::claim_due_emails(pool, BATCH_SIZE, LEASE_SECS).await?;
    let claimed = rows.len();
    let mut stats = DeliveryCycleStats::default();

    for row in rows {
        if let Err(err) = process_claimed_row(pool, transport, base_url, &row, &mut stats).await {
            error!(
                outbox_id = row.id,
                attempt = row.attempts,
                error = %err,
                "Database error while processing claimed outbox email"
            );
        }
    }

    Ok((claimed, stats))
}
