use super::*;

#[tokio::test]
async fn published_coverage_distinguishes_shared_files_from_identical_artwork() {
    let (_db, pool) = crate::test_utils::setup_test_db().await;
    sqlx::query("INSERT INTO vocabulary_entries(id,dimension,locale,label,normalized_label,description,status,definition)
        SELECT gen_random_uuid(),'ingredient','en',name,name,'',
            CASE WHEN name='old apple' THEN 'retired' ELSE 'active' END,'{}'
        FROM unnest(ARRAY['apple','red apple','green apple','apple juice','old apple']) name")
        .execute(&pool).await.unwrap();
    sqlx::query(
        "INSERT INTO vocabulary_icons(id,svg,digest)
        SELECT icon,$1,encode(sha256(convert_to($1,'UTF8')),'hex')
        FROM unnest(ARRAY['apple','second-file']) icon",
    )
    .bind(include_str!("../../../data/vocabulary/icons/apple.svg"))
    .execute(&pool)
    .await
    .unwrap();
    sqlx::query(
        "INSERT INTO vocabulary_ingredient_icons
        SELECT id,CASE WHEN label='green apple' THEN 'second-file' ELSE 'apple' END
        FROM vocabulary_entries WHERE label<>'apple juice'",
    )
    .execute(&pool)
    .await
    .unwrap();

    let g = list(&pool, " APPLE ", "ingredient", "", 0).await.unwrap();
    assert_eq!((g.total, g.published, g.missing), (4, 3, 1));
    assert_eq!(g.items[0].label, "apple");
    assert_eq!(g.items[0].shared, ["red apple"]);
    assert_eq!(g.items[0].duplicates, ["green apple"]);
    let missing = list(&pool, "apple", "ingredient", "missing", 0)
        .await
        .unwrap();
    assert_eq!(missing.items.len(), 1);
    assert_eq!(missing.items[0].label, "apple juice");
    assert!(missing.items[0].published.is_none());
    assert_eq!(missing.published, 3);
}

#[tokio::test]
async fn equipment_search_uses_aliases_and_paginates_unillustrated_entries() {
    let (_db, pool) = crate::test_utils::setup_test_db().await;
    let pans = list(&pool, "skillet", "equipment", "missing", 0)
        .await
        .unwrap();
    assert!(pans.items.iter().any(|i| i.label == "frying pan"));
    let first = list(&pool, "", "equipment", "", 0).await.unwrap();
    let next = list(&pool, "", "equipment", "", 1).await.unwrap();
    assert_eq!(first.items.len(), PAGE_SIZE);
    assert_eq!(next.items.len(), PAGE_SIZE);
    assert!(first
        .items
        .iter()
        .all(|i| next.items.iter().all(|j| i.id != j.id)));
    assert_eq!(first.missing, first.total);
}
