use super::{pantry, pantry_recipes::find};
use crate::pantry::*;
use sqlx::PgPool;
use uuid::Uuid;

async fn user(pool: &PgPool) -> Uuid {
    let id = Uuid::new_v4();
    sqlx::query("INSERT INTO users(id,username,display_name,email) VALUES($1,$2,$2,$3)")
        .bind(id)
        .bind(format!("cook_{}", &id.simple().to_string()[..20]))
        .bind(format!("{id}@example.test"))
        .execute(pool)
        .await
        .unwrap();
    id
}
fn stock(name: &str) -> PantryStock {
    PantryStock {
        fields: PantryFields {
            name: name.into(),
            amount: "0".into(),
            unit: "kg".into(),
        },
        available: true,
    }
}
async fn kitchen(pool: &PgPool, owner: Uuid) -> PantryKitchen {
    pantry::create(
        pool,
        owner,
        PantryCreate {
            request_id: Uuid::new_v4(),
            name: "Home".into(),
            ingredients: vec![stock("Rice"), stock("Salt"), stock("ΟΣ")],
            equipment: vec![PantryStock {
                fields: PantryFields {
                    name: "Pot".into(),
                    ..Default::default()
                },
                available: true,
            }],
            ..Default::default()
        },
    )
    .await
    .unwrap()
}
async fn recipe(pool: &PgPool, owner: Uuid, title: &str, visibility: &str, names: &[&str]) -> Uuid {
    let id = Uuid::new_v4();
    let ingredients: Vec<_> = names
        .iter()
        .map(|name| serde_json::json!({"id":Uuid::new_v4(),"name":name,"amount":"999999","unit":"cup"}))
        .collect();
    sqlx::query("INSERT INTO recipes(id,user_id,title,visibility,ingredients,description,equipment) VALUES($1,$2,$3,$4,$5,$6,'[{\"name\":\"Oven\"}]')")
        .bind(id).bind(owner).bind(format!("{title} {id}")).bind(visibility).bind(serde_json::json!(ingredients))
        .bind("description ".repeat(1000)).execute(pool).await.unwrap();
    id
}
async fn collection(pool: &PgPool, owner: Uuid, parent: Option<Uuid>) -> Uuid {
    let id = Uuid::new_v4();
    sqlx::query(
        "INSERT INTO collections(id,owner_id,name,parent_collection_id) VALUES($1,$2,$3,$4)",
    )
    .bind(id)
    .bind(owner)
    .bind(id.to_string())
    .bind(parent)
    .execute(pool)
    .await
    .unwrap();
    id
}
async fn save(pool: &PgPool, collection: Uuid, recipe: Uuid) {
    sqlx::query("INSERT INTO collection_recipes(collection_id,recipe_id) VALUES($1,$2)")
        .bind(collection)
        .bind(recipe)
        .execute(pool)
        .await
        .unwrap();
}

#[tokio::test]
async fn pantry_recipes_match_library_only_with_shared_presence_rules() {
    let (_db, pool) = crate::test_utils::setup_test_db().await;
    let owner = user(&pool).await;
    let other = user(&pool).await;
    let p = kitchen(&pool, owner).await;
    let root = collection(&pool, owner, None).await;
    let child = collection(&pool, owner, Some(root)).await;
    let stranger_collection = collection(&pool, other, None).await;
    let own = recipe(&pool, owner, "Owned", "private", &["rice", "SALT", "RICE"]).await;
    let public = recipe(&pool, other, "Saved public", "public", &["Rice"]).await;
    let unlisted = recipe(&pool, other, "Saved unlisted", "unlisted", &["salt"]).await;
    let unicode = recipe(&pool, owner, "Unicode", "private", &["ος"]).await;
    for c in [root, child] {
        save(&pool, c, own).await;
        save(&pool, c, public).await;
    }
    save(&pool, child, unlisted).await;
    for (title, visibility, names) in [
        ("Unsaved public", "public", vec!["Rice"]),
        ("Unsaved unlisted", "unlisted", vec!["Salt"]),
        ("Hidden private", "private", vec!["Rice"]),
        ("Other collection", "public", vec!["Rice"]),
    ] {
        let id = recipe(&pool, other, title, visibility, &names).await;
        if title == "Hidden private" {
            save(&pool, root, id).await;
        }
        if title == "Other collection" {
            save(&pool, stranger_collection, id).await;
        }
    }
    for names in [
        vec![],
        vec!["Milk"],
        vec!["Pot"],
        vec!["Rice "],
        vec!["Garnish (optional)"],
    ] {
        recipe(&pool, owner, "Unavailable", "private", &names).await;
    }
    let page = find(&pool, owner, p.id, p.revision, None, false)
        .await
        .unwrap();
    let actual: std::collections::HashSet<_> = page.recipes.iter().map(|r| r.id).collect();
    assert_eq!(
        actual,
        [own, public, unlisted, unicode].into_iter().collect()
    );
    assert_eq!(page.recipes.len(), 4);
    assert!(page.next_cursor.is_none());
    assert!(page
        .recipes
        .iter()
        .all(|r| r.description.as_ref().unwrap().chars().count() == 500));
    let encoded = serde_json::to_value(page).unwrap();
    assert!(encoded["recipes"][0].get("ingredients").is_none());
    assert!(encoded["recipes"][0].get("instructions").is_none());
}

#[tokio::test]
async fn pantry_recipes_pages_are_bounded_stable_and_deduplicated() {
    let (_db, pool) = crate::test_utils::setup_test_db().await;
    let owner = user(&pool).await;
    let p = kitchen(&pool, owner).await;
    let c = collection(&pool, owner, None).await;
    let mut expected = Vec::new();
    for i in 0..30 {
        let id = recipe(&pool, owner, &format!("Ready {i}"), "private", &["Rice"]).await;
        if i % 2 == 0 {
            sqlx::query("UPDATE recipes SET ingredients=ingredients || '[{\"name\":\"Parsley\",\"optional\":true}]'::jsonb WHERE id=$1")
                .bind(id).execute(&pool).await.unwrap();
        }
        expected.push(id);
        save(&pool, c, id).await;
    }
    let mut almost_expected = Vec::new();
    for names in [&["Milk"][..], &["Milk", "Flour"][..]] {
        let mut rank = Vec::new();
        for _ in 0..if names.len() == 1 { 13 } else { 5 } {
            rank.push(recipe(&pool, owner, "Not ready", "private", names).await);
        }
        rank.sort_by(|a, b| b.cmp(a));
        almost_expected.extend(rank);
    }
    sqlx::query("UPDATE recipes SET updated_at='2026-01-01T00:00:00Z' WHERE user_id=$1")
        .bind(owner)
        .execute(&pool)
        .await
        .unwrap();
    expected.sort_by(|a, b| b.cmp(a));
    let mut seen = Vec::new();
    let mut cursor = None;
    let mut sizes = Vec::new();
    loop {
        let page = find(&pool, owner, p.id, p.revision, cursor.as_deref(), false)
            .await
            .unwrap();
        sizes.push(page.recipes.len());
        assert_eq!(page.cookable_count, 30);
        assert_eq!(page.almost_cookable_count, 18);
        assert!(page
            .optional_ingredients_missing
            .keys()
            .all(|id| page.recipes.iter().any(|r| r.id == *id)));
        assert!(page
            .optional_ingredients_missing
            .values()
            .all(|count| *count == 1));
        seen.extend(page.recipes.iter().map(|r| r.id));
        cursor = page.next_cursor;
        if cursor.is_none() {
            break;
        }
        assert!(sizes.len() <= 3);
    }
    assert_eq!(sizes, [12, 12, 6]);
    assert_eq!(seen, expected);

    let first = find(&pool, owner, p.id, p.revision, None, true)
        .await
        .unwrap();
    let second = find(
        &pool,
        owner,
        p.id,
        p.revision,
        first.next_cursor.as_deref(),
        true,
    )
    .await
    .unwrap();
    for page in [&first, &second] {
        assert_eq!(page.cookable_count, 30);
        assert_eq!(page.almost_cookable_count, 18);
    }
    assert_eq!(first.recipes.len(), 12);
    assert!(second.next_cursor.is_none());
    assert_eq!(
        first
            .recipes
            .iter()
            .chain(&second.recipes)
            .map(|r| r.id)
            .collect::<Vec<_>>(),
        almost_expected
    );
}

#[tokio::test]
async fn pantry_recipes_allow_optional_missing_and_keep_required_and_malformed_exclusions() {
    let (_db, pool) = crate::test_utils::setup_test_db().await;
    let owner = user(&pool).await;
    let p = kitchen(&pool, owner).await;
    let cases = [
        (
            "Full optional",
            serde_json::json!([{"name":"rice","optional":true}]),
            Some(0),
        ),
        (
            "Optional garnish",
            serde_json::json!([{"name":"Rice"},{"name":"Parsley","optional":true},{"name":"PARSLEY","optional":true}]),
            Some(1),
        ),
        (
            "Optional only",
            serde_json::json!([{"name":"Parsley","optional":true}]),
            Some(1),
        ),
        (
            "Required duplicate",
            serde_json::json!([{"name":"Milk","optional":true},{"name":"MILK"}]),
            None,
        ),
        (
            "Required duplicate first",
            serde_json::json!([{"name":"MILK"},{"name":"Milk","optional":true}]),
            None,
        ),
        (
            "Malformed flag",
            serde_json::json!([{"name":"Rice","optional":"true"}]),
            None,
        ),
        (
            "Malformed name",
            serde_json::json!([{"optional":true}]),
            None,
        ),
        (
            "Legacy required",
            serde_json::json!([{"name":"Milk"}]),
            None,
        ),
    ];
    let mut expected = Vec::new();
    for (title, ingredients, count) in cases {
        let id = recipe(&pool, owner, title, "private", &["Rice"]).await;
        sqlx::query("UPDATE recipes SET ingredients=$1 WHERE id=$2")
            .bind(ingredients)
            .bind(id)
            .execute(&pool)
            .await
            .unwrap();
        if let Some(count) = count {
            expected.push((id, count));
        }
    }
    let page = find(&pool, owner, p.id, p.revision, None, false)
        .await
        .unwrap();
    assert_eq!(page.recipes.len(), expected.len());
    for (id, count) in expected {
        assert!(page.recipes.iter().any(|r| r.id == id));
        assert_eq!(
            page.optional_ingredients_missing
                .get(&id)
                .copied()
                .unwrap_or(0),
            count
        );
    }
}

#[tokio::test]
async fn pantry_recipes_enforce_owner_revision_cursor_and_current_visibility() {
    let (_db, pool) = crate::test_utils::setup_test_db().await;
    let owner = user(&pool).await;
    let other = user(&pool).await;
    let p = kitchen(&pool, owner).await;
    assert!(matches!(
        find(&pool, other, p.id, p.revision, None, false).await,
        Err(pantry::PantryError::Missing)
    ));
    assert!(matches!(
        find(&pool, owner, Uuid::new_v4(), 0, None, false).await,
        Err(pantry::PantryError::Missing)
    ));
    for cursor in ["bad!".to_string(), "a".repeat(513)] {
        assert!(matches!(
            find(&pool, owner, p.id, p.revision, Some(&cursor), false).await,
            Err(pantry::PantryError::Invalid(_))
        ));
    }
    let c = collection(&pool, owner, None).await;
    let id = recipe(&pool, other, "Saved", "public", &["Rice"]).await;
    save(&pool, c, id).await;
    assert_eq!(
        find(&pool, owner, p.id, p.revision, None, false)
            .await
            .unwrap()
            .recipes
            .len(),
        1
    );
    sqlx::query("UPDATE recipes SET visibility='private' WHERE id=$1")
        .bind(id)
        .execute(&pool)
        .await
        .unwrap();
    assert!(find(&pool, owner, p.id, p.revision, None, false)
        .await
        .unwrap()
        .recipes
        .is_empty());
    sqlx::query("UPDATE recipes SET visibility='public',ingredients='[{\"id\":\"00000000-0000-4000-8000-000000000001\",\"name\":\"Milk\",\"amount\":\"1\",\"unit\":\"\"}]' WHERE id=$1")
        .bind(id).execute(&pool).await.unwrap();
    assert!(find(&pool, owner, p.id, p.revision, None, false)
        .await
        .unwrap()
        .recipes
        .is_empty());
    sqlx::query("UPDATE recipes SET ingredients='[{\"id\":\"00000000-0000-4000-8000-000000000001\",\"name\":\"Rice\",\"amount\":\"1\",\"unit\":\"\"}]' WHERE id=$1")
        .bind(id).execute(&pool).await.unwrap();
    pantry::change(
        &pool,
        owner,
        p.id,
        PantryKind::Ingredient,
        p.entries[0].id,
        0,
        PantryChange::Availability(false),
    )
    .await
    .unwrap();
    assert!(matches!(
        find(&pool, owner, p.id, p.revision, None, false).await,
        Err(pantry::PantryError::Conflict)
    ));
    let newer = pantry::get(&pool, owner, p.id).await.unwrap();
    assert!(find(&pool, owner, p.id, newer.revision, None, false)
        .await
        .unwrap()
        .recipes
        .is_empty());
    pantry::add(
        &pool,
        owner,
        p.id,
        PantryKind::Ingredient,
        Uuid::new_v4(),
        stock("rICE"),
    )
    .await
    .unwrap();
    let newer = pantry::get(&pool, owner, p.id).await.unwrap();
    assert_eq!(
        find(&pool, owner, p.id, newer.revision, None, false)
            .await
            .unwrap()
            .recipes
            .len(),
        1
    );
    sqlx::query("DELETE FROM collection_recipes WHERE recipe_id=$1")
        .bind(id)
        .execute(&pool)
        .await
        .unwrap();
    assert!(find(&pool, owner, p.id, newer.revision, None, false)
        .await
        .unwrap()
        .recipes
        .is_empty());
}

#[tokio::test]
async fn near_matches_rank_distinct_required_names_and_check_each_authored_swap() {
    let (_db, pool) = crate::test_utils::setup_test_db().await;
    let owner = user(&pool).await;
    let p = kitchen(&pool, owner).await;
    let one = recipe(&pool, owner, "One", "private", &["Milk"]).await;
    recipe(
        &pool,
        owner,
        "Three",
        "private",
        &["Milk", "Flour", "Butter"],
    )
    .await;
    let rows = serde_json::json!([
        {"id":Uuid::new_v4(),"name":"Milk","amount":"1","unit":"cup","substitutes":[{"id":Uuid::new_v4(),"name":"Rice","amount":"20","unit":"g"}]},
        {"id":Uuid::new_v4(),"name":"MILK","amount":"2","unit":"cups"},
        {"id":Uuid::new_v4(),"name":"Mint","amount":"","unit":"","optional":true}
    ]);
    sqlx::query("UPDATE recipes SET ingredients=$1 WHERE id=$2")
        .bind(rows)
        .bind(one)
        .execute(&pool)
        .await
        .unwrap();
    let two = recipe(&pool, owner, "Two", "private", &["Milk", "Flour"]).await;
    let page = find(&pool, owner, p.id, p.revision, None, true)
        .await
        .unwrap();
    assert_eq!(
        page.recipes.iter().map(|r| r.id).collect::<Vec<_>>(),
        vec![one, two]
    );
    assert_eq!(page.cookable_count, 0);
    assert_eq!(page.almost_cookable_count, 2);
    assert!(!page.shortages[&two].substitutions_available);
    assert_eq!(
        page.shortages[&one],
        crate::pantry::RecipeShortage {
            missing: vec!["Milk".to_owned()],
            substitutions_available: true,
        }
    );
}
