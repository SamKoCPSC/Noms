//! Admin artwork library. Publication remains exclusively with the Git seed.
use dioxus::prelude::*;
use serde::{Deserialize, Serialize};
use uuid::Uuid;

pub const PAGE_SIZE: usize = 20;

#[derive(Clone, PartialEq, Serialize, Deserialize)]
pub struct Artwork {
    pub category: String,
    pub id: Uuid,
    pub label: String,
    pub status: String,
    pub icon_id: Option<String>,
    pub base_digest: String,
    pub published: Option<String>,
    pub proposal: Option<String>,
    pub revision: Option<Uuid>,
    pub digest: Option<String>,
    pub shared: Vec<String>,
    pub duplicates: Vec<String>,
    pub similar: Vec<String>,
}

#[derive(Clone, PartialEq, Serialize, Deserialize)]
pub struct Gallery {
    pub total: usize,
    pub covered: usize,
    pub pending: usize,
    pub approved: usize,
    pub missing: usize,
    pub rejected: usize,
    pub published: usize,
    pub items: Vec<Artwork>,
}

#[derive(Clone, Serialize, Deserialize)]
pub enum Change {
    Submit {
        category: String,
        id: Uuid,
        base: String,
        revision: Option<Uuid>,
        svg: String,
    },
    Decide {
        revision: Uuid,
        digest: String,
        approve: bool,
    },
}

#[server]
pub async fn gallery(
    actor: Uuid,
    search: String,
    category: String,
    status: String,
    page: u32,
) -> Result<Gallery, ServerFnError> {
    let user = super::moderation::moderator(Some(actor)).await?;
    crate::security::enforce_request_budget(Some(user), crate::security::RequestClass::Search)
        .map_err(|_| ServerFnError::new("Too many requests"))?;
    if search.chars().count() > 200 {
        return Err(ServerFnError::new("Search is too long"));
    }
    list(&crate::db::get_pool(), &search, &category, &status, page).await
}

#[cfg(feature = "server")]
async fn list(
    pool: &sqlx::PgPool,
    search: &str,
    category: &str,
    status: &str,
    page: u32,
) -> Result<Gallery, ServerFnError> {
    let result: sqlx::types::Json<Gallery> =
        sqlx::query_scalar(include_str!("artwork/gallery.sql"))
            .bind(noms::vocabulary::normalize(search))
            .bind(EQUIPMENT)
            .bind(category)
            .bind(status)
            .bind(PAGE_SIZE as i64)
            .bind(i64::from(page) * PAGE_SIZE as i64)
            .fetch_one(pool)
            .await
            .map_err(unavailable)?;
    Ok(result.0)
}

#[cfg(feature = "server")]
const EQUIPMENT: &str = include_str!("../../data/vocabulary/equipment.json");

#[cfg(feature = "server")]
fn unavailable(error: sqlx::Error) -> ServerFnError {
    tracing::error!(%error,"Artwork service failed");
    ServerFnError::new("Artwork service unavailable")
}

#[server]
pub async fn review(actor: Uuid, change: Change) -> Result<(), ServerFnError> {
    let user = super::moderation::moderator(Some(actor)).await?;
    crate::security::enforce_request_budget(Some(user), crate::security::RequestClass::Mutation)
        .map_err(|_| ServerFnError::new("Too many requests"))?;
    apply(&crate::db::get_pool(), user, change).await
}

#[cfg(feature = "server")]
async fn apply(pool: &sqlx::PgPool, user: Uuid, change: Change) -> Result<(), ServerFnError> {
    use sha2::{Digest, Sha256};
    let result = match change {
        Change::Submit {
            category,
            id,
            base,
            revision,
            svg,
        } => {
            let svg = noms::vocabulary::icons::optimize(&svg).map_err(|_| {
                ServerFnError::new("Invalid SVG. Use a 100 × 100 viewBox and supported shapes.")
            })?;
            let digest = format!("{:x}", Sha256::digest(svg.as_bytes()));
            if digest == base {
                return Err(ServerFnError::new("This matches the published artwork."));
            }
            sqlx::query(include_str!("artwork/submit.sql"))
                .bind(category)
                .bind(id)
                .bind(base)
                .bind(revision)
                .bind(svg)
                .bind(digest)
                .bind(user)
                .bind(EQUIPMENT)
                .execute(pool)
                .await
        }
        Change::Decide {
            revision,
            digest,
            approve,
        } => {
            sqlx::query(concat!(
                include_str!("artwork/current.sql"),
                "UPDATE artwork_reviews SET status=$4,reviewed_by=$5,reviewed_at=now()
                WHERE revision IN (SELECT revision FROM current_review) AND status='pending'"
            ))
            .bind(revision)
            .bind(digest)
            .bind(EQUIPMENT)
            .bind(if approve { "approved" } else { "rejected" })
            .bind(user)
            .execute(pool)
            .await
        }
    }
    .map_err(unavailable)?;
    if result.rows_affected() != 1 {
        return Err(ServerFnError::new(
            "Artwork changed. Refresh and review the latest version.",
        ));
    }
    Ok(())
}

/// Return one approved SVG and its manifest record. Always assign a separate
/// file to the subject, so replacing shared artwork cannot affect other users.
#[server]
pub async fn export(actor: Uuid, revision: Uuid, digest: String) -> Result<String, ServerFnError> {
    let user = super::moderation::moderator(Some(actor)).await?;
    crate::security::enforce_request_budget(Some(user), crate::security::RequestClass::Search)
        .map_err(|_| ServerFnError::new("Too many requests"))?;
    approved(&crate::db::get_pool(), revision, &digest).await
}

#[cfg(feature = "server")]
async fn approved(
    pool: &sqlx::PgPool,
    revision: Uuid,
    digest: &str,
) -> Result<String, ServerFnError> {
    let (category, id, svg, base): (String, Uuid, String, String) = sqlx::query_as(concat!(
        include_str!("artwork/current.sql"),
        "SELECT category,subject_id,svg,base_digest FROM current_review WHERE status='approved'"
    ))
    .bind(revision)
    .bind(digest)
    .bind(EQUIPMENT)
    .fetch_optional(pool)
    .await
    .map_err(unavailable)?
    .ok_or_else(|| ServerFnError::new("Approval no longer available"))?;
    let mut record =
        serde_json::json!({"icon": format!("{category}-{id}"),"ingredients":[],"equipment":[]});
    record[if category == "ingredient" {
        "ingredients"
    } else {
        "equipment"
    }] = serde_json::json!([id]);
    Ok(
        serde_json::json!({"mapping":record,"svg":svg,"digest":digest,"base_digest":base})
            .to_string(),
    )
}

#[cfg(all(feature = "server", test))]
mod tests;
