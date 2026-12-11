use dioxus::prelude::*;
use serde::{Deserialize, Serialize};
use uuid::Uuid;

#[derive(Clone, PartialEq, Serialize, Deserialize)]
#[cfg_attr(feature = "server", derive(sqlx::FromRow))]
pub struct RecipeHit {
    pub id: Uuid,
    pub title: String,
    pub author_id: Uuid,
    pub username: String,
    pub updated_at: chrono::DateTime<chrono::Utc>,
    pub version: Option<i32>,
    pub open_case_id: Option<i64>,
    pub report_id: Option<i64>,
}

#[server]
pub async fn find_public_recipes(
    expected: Option<Uuid>,
    text: String,
    page: u32,
) -> Result<Vec<RecipeHit>, ServerFnError> {
    let actor = super::moderation::moderator(expected).await?;
    crate::security::enforce_request_budget(Some(actor), crate::security::RequestClass::Search)
        .map_err(|_| ServerFnError::new("Too many search requests"))?;
    let term = text.trim();
    if term.is_empty() || term.chars().count() > 255 {
        return Err(ServerFnError::new(
            "Enter a recipe title of 1 to 255 characters",
        ));
    }
    super::search::database_budget(crate::db::admin_directory_search::search_recipes(
        &crate::db::get_pool(),
        term,
        page,
    ))
    .await
}
