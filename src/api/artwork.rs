//! Read-only index of published artwork and catalog coverage.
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
    pub published: Option<String>,
    pub shared: Vec<String>,
    pub duplicates: Vec<String>,
    pub similar: Vec<String>,
}

#[derive(Clone, PartialEq, Serialize, Deserialize)]
pub struct Gallery {
    pub total: usize,
    pub missing: usize,
    pub published: usize,
    pub items: Vec<Artwork>,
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

#[cfg(all(feature = "server", test))]
mod tests;
