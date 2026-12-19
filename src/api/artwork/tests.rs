use super::*;

const TOMATO: &str = include_str!("../../../data/vocabulary/icons/tomato.svg");
const APPLE: &str = include_str!("../../../data/vocabulary/icons/apple.svg");

fn submit(item: &Artwork, svg: &str) -> Change {
    Change::Submit {
        category: item.category.clone(),
        id: item.id,
        base: item.base_digest.clone(),
        revision: item.revision,
        svg: svg.into(),
    }
}

fn decide(item: &Artwork, approve: bool) -> Change {
    Change::Decide {
        revision: item.revision.unwrap(),
        digest: item.digest.clone().unwrap(),
        approve,
    }
}

#[tokio::test]
async fn review_requires_current_revision_and_approval_is_invalidated_by_edits() {
    let (_db, pool) = crate::test_utils::setup_test_db().await;
    let actor = Uuid::new_v4();
    let pan = list(&pool, "skillet", "equipment", "missing", 0)
        .await
        .unwrap()
        .items
        .into_iter()
        .find(|a| a.label == "frying pan")
        .unwrap();
    assert!(apply(&pool, actor, submit(&pan, "<script/>"))
        .await
        .is_err());
    apply(&pool, actor, submit(&pan, TOMATO)).await.unwrap();
    assert!(apply(&pool, actor, submit(&pan, APPLE)).await.is_err());
    let pending = list(&pool, "", "equipment", "pending", 0)
        .await
        .unwrap()
        .items
        .remove(0);
    let rev = pending.revision.unwrap();
    let digest = pending.digest.as_ref().unwrap();
    assert!(approved(&pool, rev, digest).await.is_err());
    assert!(apply(
        &pool,
        actor,
        Change::Decide {
            revision: rev,
            digest: "wrong".into(),
            approve: true
        }
    )
    .await
    .is_err());
    apply(&pool, actor, decide(&pending, true)).await.unwrap();
    assert!(apply(&pool, actor, decide(&pending, false)).await.is_err());
    let json = approved(&pool, rev, digest).await.unwrap();
    let parsed: serde_json::Value = serde_json::from_str(&json).unwrap();
    assert_eq!(parsed["mapping"]["equipment"][0], pan.id.to_string());
    assert_eq!(parsed["digest"], *digest);
    apply(&pool, actor, submit(&pending, APPLE)).await.unwrap();
    assert!(approved(&pool, rev, digest).await.is_err());
    let g = list(&pool, "", "equipment", "pending", 0).await.unwrap();
    assert_eq!((g.pending, g.approved, g.covered), (1, 0, 0));
    assert_ne!(g.items[0].revision, Some(rev));
}

#[tokio::test]
async fn shared_publication_survives_rejection_and_seed_changes_invalidate_pending_reviews() {
    let (_db, pool) = crate::test_utils::setup_test_db().await;
    let actor = Uuid::new_v4();
    sqlx::query("INSERT INTO vocabulary_entries(id,dimension,locale,label,normalized_label,description,status,definition)
    SELECT gen_random_uuid(),'ingredient','en',name,name,'','active','{}' FROM unnest(ARRAY['apple','red apple','tomato']) name")
        .execute(&pool).await.unwrap();
    for (icon, svg) in [("apple", APPLE), ("tomato", TOMATO)] {
        sqlx::query("INSERT INTO vocabulary_icons(id,svg,digest) VALUES ($1,$2,encode(sha256(convert_to($2,'UTF8')),'hex'))")
            .bind(icon).bind(noms::vocabulary::icons::optimize(svg).unwrap()).execute(&pool).await.unwrap();
    }
    sqlx::query("INSERT INTO vocabulary_ingredient_icons SELECT id,CASE WHEN label='tomato' THEN 'tomato' ELSE 'apple' END FROM vocabulary_entries").execute(&pool).await.unwrap();
    let first = list(&pool, "apple", "ingredient", "published", 0)
        .await
        .unwrap()
        .items
        .remove(0);
    assert_eq!(first.shared, ["red apple"]);
    apply(&pool, actor, submit(&first, TOMATO)).await.unwrap();
    let candidate = list(&pool, "", "ingredient", "pending", 0)
        .await
        .unwrap()
        .items
        .remove(0);
    assert_eq!(candidate.duplicates, ["tomato"]);
    apply(&pool, actor, decide(&candidate, false))
        .await
        .unwrap();
    let rejected = list(&pool, "", "ingredient", "rejected", 0)
        .await
        .unwrap()
        .items
        .remove(0);
    assert_eq!(rejected.published, first.published);
    apply(&pool, actor, submit(&rejected, TOMATO))
        .await
        .unwrap();
    let replacement = list(&pool, "", "ingredient", "pending", 0)
        .await
        .unwrap()
        .items
        .remove(0);
    sqlx::query("DELETE FROM vocabulary_ingredient_icons WHERE entry_id=$1")
        .bind(first.id)
        .execute(&pool)
        .await
        .unwrap();
    assert!(apply(&pool, actor, decide(&replacement, true))
        .await
        .is_err());
}
