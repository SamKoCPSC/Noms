use super::*;
use serde_json::{json, Value};
use uuid::Uuid;

fn snapshot() -> CollectionSnapshot {
    let mut recipe = crate::types::Recipe {
        id: Uuid::new_v4(),
        user_id: Uuid::new_v4(),
        title: "Soup & bread 🥣".into(),
        description: None,
        commentary: Some(String::new()),
        prep_time_minutes: Some(0),
        cook_time_minutes: Some(25),
        servings: Some(2),
        ingredients: vec![crate::types::RecipeIngredient {
            vocabulary_id: None,
            amount: "½".into(),
            unit: "cup".into(),
            name: "beans".into(),
            ..Default::default()
        }],
        instructions: vec![crate::types::RecipeStep {
            text: "Cook".into(),
            photos: vec![],
            sub_steps: vec![crate::types::RecipeStep {
                text: "Stir".into(),
                photos: vec![],
                sub_steps: vec![],
                ..Default::default()
            }],
            ..Default::default()
        }],
        equipment: vec![],
        images: vec![],
        visibility: "public".into(),
        created_at: chrono::Utc::now(),
        updated_at: chrono::Utc::now(),
        author_username: "cook".into(),
        author_avatar_url: None,
        visibility_after_restore: None,
        engagement: None,
    };
    let first = &mut recipe.instructions[0];
    first.inputs = vec![crate::types::StepInput::ingredient(
        recipe.ingredients[0].id,
    )];
    first.sub_steps[0].inputs = vec![crate::types::StepInput::step(first.id)];
    let file: crate::recipe_json::RecipeFile = serde_json::from_str(
        &crate::recipe_json::export_recipe(&recipe, vec!["Soup".into(), "Quick".into()]).unwrap(),
    )
    .unwrap();
    let root = portable_collection_id(Uuid::new_v4());
    let child = portable_collection_id(Uuid::new_v4());
    CollectionSnapshot {
        root_collection: root.clone(),
        collections: vec![
            PortableCollection {
                portable_id: root.clone(),
                parent_collection: None,
                name: "Family".into(),
                description: Some("Keep this order".into()),
                image: None,
                recipes: vec![file.portable_id.clone()],
            },
            PortableCollection {
                portable_id: child,
                parent_collection: Some(root),
                name: "Soup".into(),
                description: None,
                image: None,
                recipes: vec![file.portable_id.clone()],
            },
        ],
        recipes: vec![file],
    }
}

fn encode(value: Value) -> String {
    let mut file: CollectionFile = serde_json::from_str(&export(snapshot()).unwrap()).unwrap();
    file.snapshot = value;
    file.snapshot_digest = crate::recipe_json::digest(&file.snapshot).unwrap();
    serde_json::to_string(&file).unwrap()
}

#[test]
fn collection_json_roundtrip_preserves_tree_shared_membership_and_canonical_recipe() {
    let original = snapshot();
    let expected = serde_json::to_value(&original).unwrap();
    let text = export(original).unwrap();
    let parsed = parse(&text).unwrap();
    assert_eq!(serde_json::to_value(&parsed.snapshot).unwrap(), expected);
    assert_eq!(parsed.recipes.len(), 1);
    assert_eq!(parsed.recipes[0].1.visibility, "private");
    assert_eq!(parsed.recipes[0].1.ingredients[0].amount, "½");
    let editor = &parsed.recipes[0].1;
    assert_eq!(
        editor.instructions[0].inputs,
        vec![crate::types::StepInput::ingredient(
            editor.ingredients[0].id
        )]
    );
    assert_eq!(
        editor.instructions[0].sub_steps[0].inputs,
        vec![crate::types::StepInput::step(editor.instructions[0].id)]
    );
    assert_eq!(
        parsed.recipes[0].1.instructions[0].sub_steps[0].text,
        "Stir"
    );
    assert_eq!(
        parsed.snapshot.collections[0].recipes,
        parsed.snapshot.collections[1].recipes
    );
}

#[test]
fn collection_json_checksums_cover_metadata_membership_and_nested_recipe_content() {
    let text = export(snapshot()).unwrap();
    let mut file: CollectionFile = serde_json::from_str(&text).unwrap();
    file.snapshot["collections"][0]["name"] = json!("Changed");
    assert!(parse(&serde_json::to_string(&file).unwrap())
        .unwrap_err()
        .contains("checksum"));
    let mut value = serde_json::to_value(snapshot()).unwrap();
    value["recipes"][0]["snapshot"]["title"] = json!("Changed recipe");
    assert!(parse(&encode(value)).unwrap_err().contains("checksum"));
    let mut file: CollectionFile = serde_json::from_str(&text).unwrap();
    file.version = 99;
    assert!(parse(&serde_json::to_string(&file).unwrap()).is_err());
}

#[test]
fn collection_rejects_older_embedded_recipe_formats() {
    let mut value = serde_json::to_value(snapshot()).unwrap();
    value["recipes"][0]["version"] = json!(3);
    value["recipes"][0]["snapshot_schema"] = json!("noms.recipe.snapshot.v3");
    assert!(parse(&encode(value)).unwrap_err().contains("not supported"));
}

#[test]
fn import_name_choices_leave_source_digests_and_membership_intact() {
    let text = export(snapshot()).unwrap();
    let mut parsed = parse(&text).unwrap();
    let original = serde_json::to_value(&parsed.snapshot).unwrap();
    let choices = CollectionImportNames {
        collections: vec![CollectionImportName {
            portable_id: parsed.snapshot.collections[1].portable_id.clone(),
            name: " My soups ".into(),
        }],
        recipes: vec![CollectionImportName {
            portable_id: parsed.recipes[0].0.portable_id.clone(),
            name: "Soup from my backup".into(),
        }],
    };
    parsed.apply_names(&choices).unwrap();
    assert_eq!(parsed.snapshot.collections[1].name, "My soups");
    assert_eq!(parsed.recipes[0].1.title, "Soup from my backup");
    assert_eq!(
        serde_json::to_value(&parsed.snapshot.recipes).unwrap(),
        original["recipes"]
    );
    assert_eq!(
        parsed.snapshot.collections[0].recipes,
        parsed.snapshot.collections[1].recipes
    );
    assert_eq!(
        serde_json::to_value(parse(&text).unwrap().snapshot).unwrap(),
        original
    );
}

#[test]
fn import_name_choices_reject_unknown_repeated_blank_and_oversized_choices() {
    let text = export(snapshot()).unwrap();
    for case in 0..8 {
        let mut parsed = parse(&text).unwrap();
        let before = serde_json::to_value(&parsed.snapshot).unwrap();
        let mut choices = CollectionImportNames {
            collections: vec![CollectionImportName {
                portable_id: parsed.snapshot.collections[0].portable_id.clone(),
                name: "Valid name".into(),
            }],
            recipes: vec![CollectionImportName {
                portable_id: parsed.recipes[0].0.portable_id.clone(),
                name: "Valid title".into(),
            }],
        };
        match case {
            0 => choices.collections[0].portable_id = portable_collection_id(Uuid::new_v4()),
            1 => choices.recipes[0].portable_id = format!("urn:noms:recipe:{}", Uuid::new_v4()),
            2 => choices.collections.push(choices.collections[0].clone()),
            3 => choices.recipes.push(choices.recipes[0].clone()),
            4 => choices.collections[0].name = " \n\t ".into(),
            5 => choices.recipes[0].name = "".into(),
            6 => {
                choices.collections[0].name =
                    "x".repeat(crate::security::MAX_COLLECTION_NAME_CHARS + 1)
            }
            _ => choices.recipes[0].name = "🥣".repeat(crate::security::MAX_RECIPE_TITLE_CHARS + 1),
        }
        assert!(parsed.apply_names(&choices).is_err(), "case {case}");
        assert_eq!(serde_json::to_value(&parsed.snapshot).unwrap(), before);
        assert_eq!(parsed.recipes[0].1.title, "Soup & bread 🥣");
    }
    let mut parsed = parse(&text).unwrap();
    let too_many = vec![
        CollectionImportName {
            portable_id: parsed.snapshot.collections[0].portable_id.clone(),
            name: "Name".into()
        };
        MAX_COLLECTIONS + 1
    ];
    assert!(parsed
        .apply_names(&CollectionImportNames {
            collections: too_many,
            recipes: vec![]
        })
        .is_err());
}

#[test]
fn collection_json_rejects_disconnected_duplicate_missing_and_unknown_fields() {
    let base = serde_json::to_value(snapshot()).unwrap();
    for kind in 0..14 {
        let mut value = base.clone();
        match kind {
            0 => value["collections"][1]["parent_collection"] = Value::Null,
            1 => {
                value["collections"][1]["parent_collection"] =
                    json!(portable_collection_id(Uuid::new_v4()))
            }
            2 => {
                value["collections"][1]["portable_id"] =
                    value["collections"][0]["portable_id"].clone()
            }
            3 => {
                let duplicate = value["collections"][0]["recipes"][0].clone();
                value["collections"][0]["recipes"]
                    .as_array_mut()
                    .unwrap()
                    .push(duplicate);
            }
            4 => {
                value["collections"][0]["recipes"] =
                    json!([format!("urn:noms:recipe:{}", Uuid::new_v4())])
            }
            5 => {
                value["collections"][0]["recipes"] = json!([]);
                value["collections"][1]["recipes"] = json!([]);
            }
            6 => {
                let duplicate = value["recipes"][0].clone();
                value["recipes"].as_array_mut().unwrap().push(duplicate);
            }
            7 => {
                value["collections"][0]
                    .as_object_mut()
                    .unwrap()
                    .remove("description");
            }
            8 => {
                value["collections"][0]
                    .as_object_mut()
                    .unwrap()
                    .remove("image");
            }
            9 => value["collections"][0]["visibility"] = json!("public"),
            10 => value["collections"][0]["name"] = json!(" "),
            11 => value["root_collection"] = value["collections"][1]["portable_id"].clone(),
            12 => {
                value["recipes"][0]["snapshot"]["ingredients"] = json!([]);
                value["recipes"][0]["snapshot_digest"] =
                    json!(crate::recipe_json::digest(&value["recipes"][0]["snapshot"]).unwrap());
            }
            13 => {
                let id = "urn:noms:recipe:AAAAAAAA-AAAA-4AAA-8AAA-AAAAAAAAAAAA";
                value["recipes"][0]["portable_id"] = json!(id);
                value["collections"][0]["recipes"] = json!([id]);
                value["collections"][1]["recipes"] = json!([id]);
            }
            _ => unreachable!(),
        }
        assert!(
            parse(&encode(value)).is_err(),
            "Invalid shape {kind} was accepted"
        );
    }
}

#[test]
fn collection_json_empty_collections_are_valid_and_limits_are_enforced() {
    let mut empty = snapshot();
    empty.collections.truncate(1);
    empty.collections[0].recipes.clear();
    empty.recipes.clear();
    assert!(parse(&export(empty).unwrap()).is_ok());
    assert!(parse(&" ".repeat(MAX_JSON_BYTES + 1)).is_err());
    let mut value = serde_json::to_value(snapshot()).unwrap();
    value["collections"][0]["name"] =
        json!("x".repeat(crate::security::MAX_COLLECTION_NAME_CHARS + 1));
    assert!(parse(&encode(value)).is_err());
    let mut tree = snapshot();
    tree.collections.truncate(1);
    for index in 1..=crate::security::MAX_COLLECTION_DEPTH {
        let parent = tree.collections.last().unwrap().portable_id.clone();
        tree.collections.push(PortableCollection {
            portable_id: portable_collection_id(Uuid::new_v4()),
            parent_collection: Some(parent),
            name: format!("Depth {index}"),
            description: None,
            image: None,
            recipes: vec![],
        });
    }
    assert!(export(tree).is_err());
}
