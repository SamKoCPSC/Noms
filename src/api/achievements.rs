//! Private progress for the authenticated account. An empty batch refreshes it.
use dioxus::prelude::*;
use noms::achievements::Update;
use uuid::Uuid;

#[cfg(feature = "server")]
fn validate(discoveries: &[String]) -> Result<(), ServerFnError> {
    if discoveries.len() > 64
        || !discoveries
            .iter()
            .all(|key| noms::achievements::is_discovery(key))
    {
        return Err(ServerFnError::new("Invalid achievement discoveries"));
    }
    Ok(())
}

#[server]
pub async fn sync_achievements(
    expected_account_id: Option<Uuid>,
    discoveries: Vec<String>,
) -> Result<Update, ServerFnError> {
    use crate::security::{self, RequestClass};
    let owner = crate::auth::account_binding::require_form_account(expected_account_id).await?;
    security::enforce_user_request_budget(owner, RequestClass::Mutation)
        .map_err(|_| ServerFnError::new("Too many achievement requests. Try again later."))?;
    validate(&discoveries)?;
    security::run_with_database_budget(
        security::DATABASE_EXECUTION_BUDGET,
        crate::db::achievements::sync(&crate::db::get_pool(), owner, &discoveries),
    )
    .await
    .map_err(|_| ServerFnError::new("Achievement sync timed out. Retry to confirm progress."))?
    .map_err(|error| {
        tracing::warn!(?error, "Achievement sync failed");
        ServerFnError::new("Could not sync achievement progress.")
    })
}

#[cfg(all(feature = "server", test))]
mod tests {
    use super::*;
    use noms::achievements::{ENTER_VILLAGE, GREETINGS};
    #[test]
    fn achievement_sync_accepts_only_known_discoveries() {
        assert!(validate(&[]).is_ok());
        assert!(validate(&[ENTER_VILLAGE.into(), GREETINGS[0].into()]).is_ok());
        for forged in [
            "recipes_created",
            "first_recipe",
            "three_recipes",
            "village.wave.fake",
            "",
        ] {
            assert!(validate(&[ENTER_VILLAGE.into(), forged.into()]).is_err());
        }
        assert!(validate(&vec![ENTER_VILLAGE.into(); 65]).is_err());
    }
}
