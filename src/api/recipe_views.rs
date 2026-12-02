use dioxus::prelude::*;
use uuid::Uuid;

#[server]
pub async fn record_recipe_view(recipe: Uuid) -> Result<(), ServerFnError> {
    use axum_extra::extract::cookie::CookieJar;
    let user = crate::auth::session::extract_user_id_from_fullstack().await;
    crate::security::enforce_request_budget(user, crate::security::RequestClass::PublicDiscovery)
        .map_err(|_| ServerFnError::new("View rate limit reached"))?;
    let visitor = if user.is_none() {
        dioxus::fullstack::FullstackContext::current().and_then(|ctx| {
            let jar = CookieJar::from_headers(&ctx.parts_mut().headers);
            jar.get("noms_viewer")
                .and_then(|cookie| cookie.value().parse().ok())
        })
    } else {
        None
    };
    record(&crate::db::get_pool(), recipe, user, visitor)
        .await
        .map_err(|_| ServerFnError::new("Unable to record view"))
}

#[cfg(feature = "server")]
async fn record(
    pool: &sqlx::PgPool,
    recipe: Uuid,
    user: Option<Uuid>,
    visitor: Option<Uuid>,
) -> Result<(), sqlx::Error> {
    use sha2::{Digest, Sha256};
    let Some(identity) = user.or(visitor) else {
        return Ok(());
    };
    // Scope identifiers to one recipe. Accounts and anonymous cookies use separate namespaces.
    let key = Sha256::new()
        .chain_update(recipe.as_bytes())
        .chain_update([u8::from(user.is_some())])
        .chain_update(identity.as_bytes())
        .finalize();
    let mut tx = pool.begin().await?;
    let eligible: Option<Uuid> = sqlx::query_scalar(
        "SELECT id FROM recipes WHERE id=$1 AND visibility='public'
        AND user_id IS DISTINCT FROM $2 FOR SHARE",
    )
    .bind(recipe)
    .bind(user)
    .fetch_optional(&mut *tx)
    .await?;
    if eligible.is_some() {
        // Serialize concurrent tabs for this viewer without locking out other readers.
        let lock = i64::from_be_bytes(key[..8].try_into().unwrap());
        sqlx::query("SELECT pg_advisory_xact_lock($1)")
            .bind(lock)
            .execute(&mut *tx)
            .await?;
        sqlx::query(
            "INSERT INTO recipe_views(recipe_id,viewer_key) SELECT $1,$2 WHERE NOT EXISTS (
            SELECT 1 FROM recipe_views WHERE recipe_id=$1 AND viewer_key=$2
            AND viewed_at > statement_timestamp()-interval '30 minutes')",
        )
        .bind(recipe)
        .bind(key.as_slice())
        .execute(&mut *tx)
        .await?;
    }
    tx.commit().await
}

#[cfg(feature = "server")]
pub(super) async fn owner_counts(
    pool: &sqlx::PgPool,
    owner: Uuid,
    recipes: &[Uuid],
) -> Result<std::collections::HashMap<Uuid, i64>, crate::db::DbError> {
    let rows: Vec<(Uuid, i64)> = sqlx::query_as(
        "SELECT v.recipe_id,count(*) FROM recipe_views v
        JOIN recipes r ON r.id=v.recipe_id WHERE r.user_id=$1 AND r.id=ANY($2)
        AND v.viewed_at > statement_timestamp()-interval '720 hours' GROUP BY v.recipe_id",
    )
    .bind(owner)
    .bind(recipes)
    .fetch_all(pool)
    .await
    .map_err(crate::db::DbError::Query)?;
    Ok(rows.into_iter().collect())
}

#[cfg(feature = "server")]
pub(crate) fn spawn_expiry(pool: sqlx::PgPool) {
    tokio::spawn(async move {
        let mut interval = tokio::time::interval(std::time::Duration::from_secs(3600));
        loop {
            interval.tick().await;
            if let Err(error) = sqlx::query("DELETE FROM recipe_views WHERE viewed_at <= statement_timestamp()-interval '720 hours'").execute(&pool).await {
                tracing::warn!(%error, "Could not expire old recipe views");
            }
        }
    });
}

#[cfg(all(test, feature = "server"))]
mod tests {
    use super::*;

    #[tokio::test]
    async fn recipe_views_are_deduplicated_scoped_and_counted_over_thirty_days() {
        let (_db, pool) = crate::test_utils::setup_test_db().await;
        let authors: Vec<Uuid> = sqlx::query_scalar(
            "INSERT INTO users (username,display_name,email)
             SELECT 'cook'||n,'Cook '||n,n||'@example.test' FROM generate_series(1,2) n RETURNING id"
        ).fetch_all(&pool).await.unwrap();
        let owner = authors[0];
        let reader = authors[1];
        let recipe: Uuid = sqlx::query_scalar(
            "INSERT INTO recipes(user_id,title,visibility) VALUES($1,'Tea','public') RETURNING id",
        )
        .bind(owner)
        .fetch_one(&pool)
        .await
        .unwrap();
        let visit = |user, cookie| record(&pool, recipe, user, cookie);
        visit(Some(owner), None).await.unwrap();
        visit(None, None).await.unwrap();
        let pages = [recipe];
        let counts = || owner_counts(&pool, owner, &pages);
        assert!(counts().await.unwrap().is_empty());

        tokio::try_join!(
            visit(Some(reader), None),
            visit(Some(reader), Some(Uuid::new_v4())),
            visit(None, Some(reader)),
            visit(None, Some(reader))
        )
        .unwrap();
        assert_eq!(counts().await.unwrap()[&recipe], 2);
        assert!(owner_counts(&pool, reader, &pages)
            .await
            .unwrap()
            .is_empty());
        sqlx::query("UPDATE recipe_views SET viewed_at=now()-interval '31 minutes'")
            .execute(&pool)
            .await
            .unwrap();
        visit(Some(reader), None).await.unwrap();
        assert_eq!(counts().await.unwrap()[&recipe], 3);

        sqlx::query("UPDATE recipe_views SET viewed_at=viewed_at-interval '31 days'")
            .execute(&pool)
            .await
            .unwrap();
        assert!(counts().await.unwrap().is_empty());
        for visibility in ["unlisted", "private"] {
            sqlx::query("UPDATE recipes SET visibility=$2 WHERE id=$1")
                .bind(recipe)
                .bind(visibility)
                .execute(&pool)
                .await
                .unwrap();
            visit(None, Some(Uuid::new_v4())).await.unwrap();
            assert!(counts().await.unwrap().is_empty());
        }
    }
}
