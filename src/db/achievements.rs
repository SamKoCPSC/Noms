//! Each account's first discoveries and counted subjects are durable facts.
//! The owner lock serializes evaluation, including two different final items
//! submitted concurrently. Recipe publication already holds the same lock.
use super::{versioning::lock_resource_owner, DbError};
use chrono::{DateTime, Utc};
use noms::achievements::{Metric, Progress, Update};
use sqlx::{PgPool, Postgres, Transaction};
use uuid::Uuid;

type Tx<'a> = Transaction<'a, Postgres>;

/// Credit existing recipes the first time this account participates. Once
/// seeded, new subjects come from the publication transaction itself.
async fn seed_recipes(tx: &mut Tx<'_>, owner: Uuid) -> Result<(), sqlx::Error> {
    sqlx::query(
        "INSERT INTO achievement_events (user_id, kind, subject)
         SELECT user_id, $2, id::text FROM recipes
         WHERE user_id = $1 AND NOT EXISTS (
             SELECT 1 FROM achievement_events WHERE user_id = $1 AND kind = $2
         ) ON CONFLICT DO NOTHING",
    )
    .bind(owner)
    .bind(Metric::RecipesCreated.key())
    .execute(&mut **tx)
    .await?;
    Ok(())
}

pub async fn sync(pool: &PgPool, owner: Uuid, discoveries: &[String]) -> Result<Update, DbError> {
    let mut tx = pool.begin().await.map_err(DbError::Query)?;
    lock_resource_owner(&mut tx, owner).await?;
    seed_recipes(&mut tx, owner).await.map_err(DbError::Query)?;
    if !discoveries.is_empty() {
        sqlx::query(
            "INSERT INTO achievement_events (user_id, kind, subject)
             SELECT $1, 'discovery', key FROM unnest($2::text[]) AS input(key)
             ON CONFLICT DO NOTHING",
        )
        .bind(owner)
        .bind(discoveries)
        .execute(&mut *tx)
        .await
        .map_err(DbError::Query)?;
    }
    let update = evaluate(&mut tx, owner).await.map_err(DbError::Query)?;
    tx.commit().await.map_err(DbError::Query)?;
    Ok(update)
}

/// Only call for a successful domain operation while holding the owner lock.
/// Retries of the same entity never increment a counter twice.
pub(super) async fn record(
    tx: &mut Tx<'_>,
    owner: Uuid,
    metric: Metric,
    subject: Uuid,
) -> Result<Update, sqlx::Error> {
    if metric == Metric::RecipesCreated {
        seed_recipes(tx, owner).await?;
    }
    sqlx::query(
        "INSERT INTO achievement_events (user_id, kind, subject)
         VALUES ($1, $2, $3) ON CONFLICT DO NOTHING",
    )
    .bind(owner)
    .bind(metric.key())
    .bind(subject.to_string())
    .execute(&mut **tx)
    .await?;
    evaluate(tx, owner).await
}

async fn evaluate(tx: &mut Tx<'_>, owner: Uuid) -> Result<Update, sqlx::Error> {
    let mut progress = Progress::default();
    // Transfer one row per counter or discovery, never a list of recipe IDs.
    let rows = sqlx::query_as::<_, (String, Option<String>, i64)>(
        "SELECT kind, CASE WHEN kind = 'discovery' THEN subject END, count(*)
         FROM achievement_events WHERE user_id = $1 GROUP BY 1, 2",
    )
    .bind(owner)
    .fetch_all(&mut **tx)
    .await?;
    for (kind, discovery, count) in rows {
        if let Some(key) = discovery {
            progress.discoveries.insert(key);
        } else {
            progress.counts.insert(kind, count as u64);
        }
    }
    progress.unlocked_at = sqlx::query_as::<_, (String, DateTime<Utc>)>(
        "SELECT achievement_key, unlocked_at FROM achievement_unlocks WHERE user_id = $1",
    )
    .bind(owner)
    .fetch_all(&mut **tx)
    .await?
    .into_iter()
    .collect();

    let newly_unlocked = progress.evaluate(Utc::now());
    if !newly_unlocked.is_empty() {
        let awarded = sqlx::query_as::<_, (String, DateTime<Utc>)>(
            "INSERT INTO achievement_unlocks (user_id, achievement_key)
             SELECT $1, key FROM unnest($2::text[]) AS input(key)
             RETURNING achievement_key, unlocked_at",
        )
        .bind(owner)
        .bind(&newly_unlocked)
        .fetch_all(&mut **tx)
        .await?;
        progress.unlocked_at.extend(awarded);
        for key in &newly_unlocked {
            let label = noms::achievements::CATALOG
                .iter()
                .find(|d| d.key == key)
                .map(|d| d.title)
                .unwrap_or(key.as_str());
            let title = format!("Unlocked achievement: {label}");
            let dedupe = format!("achievement:{key}");
            super::notifications::create_notification_in_tx(
                &mut *tx,
                super::notifications::NewNotification::new(
                    owner,
                    crate::notifications::NotificationKind::AchievementUnlocked,
                    &title,
                )
                .body("View your sticker book to see your progress.")
                .target_url("/dashboard/stickers")
                .dedupe(&dedupe),
            )
            .await?;
        }
    }
    Ok(Update {
        progress,
        newly_unlocked,
    })
}

#[cfg(test)]
mod tests {
    use super::*;
    use crate::{db, test_utils::*};
    use noms::achievements::{ENTER_VILLAGE, GREETINGS};

    #[tokio::test]
    async fn concurrent_guest_merge_is_private_and_idempotent() {
        let (_database, pool) = setup_test_db().await;
        let owner = insert_test_user(&pool).await.id;
        let other = insert_test_user(&pool).await.id;
        let mut keys = vec![ENTER_VILLAGE.to_string(), ENTER_VILLAGE.to_string()];
        keys.extend(GREETINGS[..3].iter().map(|key| key.to_string()));
        let first = sync(&pool, owner, &keys).await.unwrap();
        assert_eq!(first.newly_unlocked, ["welcome_to_the_village"]);
        assert_eq!(first.progress.discoveries.len(), 4);
        let a = [GREETINGS[3].to_string()];
        let b = [GREETINGS[4].to_string()];
        let (one, two) = tokio::join!(sync(&pool, owner, &a), sync(&pool, owner, &b));
        let mut awarded = one.unwrap().newly_unlocked;
        awarded.extend(two.unwrap().newly_unlocked);
        assert_eq!(awarded, ["meet_the_crew"]);
        let retry = sync(&pool, owner, &keys).await.unwrap();
        assert!(retry.newly_unlocked.is_empty());
        assert_eq!(
            first.progress.unlocked_at["welcome_to_the_village"],
            retry.progress.unlocked_at["welcome_to_the_village"]
        );
        assert_eq!(
            sync(&pool, other, &[]).await.unwrap().progress,
            Progress::default()
        );
        db::delete_user(&pool, owner).await.unwrap();
        assert!(sync(&pool, owner, &keys).await.is_err());
        let remaining: i64 = sqlx::query_scalar("SELECT (SELECT count(*) FROM achievement_events) + (SELECT count(*) FROM achievement_unlocks)")
            .fetch_one(&pool).await.unwrap();
        assert_eq!(remaining, 0);
    }

    #[tokio::test]
    async fn existing_recipes_unlock_both_milestones_on_first_sync() {
        let (_database, pool) = setup_test_db().await;
        let owner = insert_test_user(&pool).await.id;
        let metric = Metric::RecipesCreated;
        let existing = insert_test_recipe(&pool, owner, "private").await;
        insert_test_recipe(&pool, owner, "private").await;
        insert_test_recipe(&pool, owner, "private").await;
        let initial = sync(&pool, owner, &[]).await.unwrap();
        assert_eq!(initial.progress.counts[metric.key()], 3);
        assert_eq!(initial.newly_unlocked, ["first_recipe", "three_recipes"]);
        let mut tx = pool.begin().await.unwrap();
        lock_resource_owner(&mut tx, owner).await.unwrap();
        let replay = record(&mut tx, owner, metric, existing.id).await.unwrap();
        assert_eq!(replay.progress, initial.progress);
        assert!(replay.newly_unlocked.is_empty());
        tx.commit().await.unwrap();
    }

    #[tokio::test]
    async fn published_recipes_unlock_milestones_at_one_and_three() {
        let (_database, pool) = setup_test_db().await;
        let owner = insert_test_user(&pool).await.id;
        let metric = Metric::RecipesCreated;
        let mut tx = pool.begin().await.unwrap();
        lock_resource_owner(&mut tx, owner).await.unwrap();
        let trial = record(&mut tx, owner, metric, Uuid::new_v4())
            .await
            .unwrap();
        assert_eq!(trial.newly_unlocked, ["first_recipe"]);
        tx.rollback().await.unwrap();

        let draft = db::create_new_recipe_draft(
            &pool,
            owner,
            &db::diff::RecipeDraftPayload {
                content: test_recipe_snapshot("A new recipe"),
                initial_visibility: Some("private".into()),
            },
        )
        .await
        .unwrap();
        assert_eq!(
            sync(&pool, owner, &[]).await.unwrap().progress,
            Progress::default()
        );
        let publication = db::publish_recipe_draft_with_unlocks(&pool, draft.id, owner, None)
            .await
            .unwrap();
        assert_eq!(publication.newly_unlocked, ["first_recipe"]);
        let recipe = publication.recipe;
        let first = sync(&pool, owner, &[]).await.unwrap();
        assert!(
            first.newly_unlocked.is_empty(),
            "publication should already have awarded the unlock"
        );
        assert_eq!(first.progress.counts[metric.key()], 1);
        let unlocked_at = first.progress.unlocked_at["first_recipe"];

        let edit = create_test_edit_draft(&pool, owner, recipe.id).await;
        db::update_recipe_draft(
            &pool,
            edit.id,
            owner,
            edit.revision,
            &db::diff::RecipeDraftPayload {
                content: test_recipe_snapshot("An edited recipe"),
                initial_visibility: None,
            },
        )
        .await
        .unwrap();
        let edited = db::publish_recipe_draft_with_unlocks(&pool, edit.id, owner, None)
            .await
            .unwrap();
        assert!(edited.newly_unlocked.is_empty());
        assert_eq!(
            sync(&pool, owner, &[]).await.unwrap().progress,
            first.progress
        );
        let second = create_test_published_recipe(&pool, owner, "Another recipe").await;
        let two = sync(&pool, owner, &[]).await.unwrap();
        assert_eq!(two.progress.counts[metric.key()], 2);
        assert_eq!(two.progress.unlocked_at["first_recipe"], unlocked_at);
        assert!(!two.progress.unlocked_at.contains_key("three_recipes"));
        db::delete_recipe(&pool, second.id, owner).await.unwrap();
        assert_eq!(
            sync(&pool, owner, &[]).await.unwrap().progress,
            two.progress
        );
        create_test_published_recipe(&pool, owner, "Third recipe").await;
        let three = sync(&pool, owner, &[]).await.unwrap();
        assert!(three.newly_unlocked.is_empty());
        assert_eq!(three.progress.counts[metric.key()], 3);
        assert_eq!(three.progress.unlocked_at["first_recipe"], unlocked_at);
        assert!(three.progress.unlocked_at.contains_key("three_recipes"));
    }
}
