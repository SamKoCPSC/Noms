use serde::{Deserialize, Serialize};

use crate::db::DbError;
use crate::types::{Recipe, RecipeEquipment, RecipeImage, RecipeIngredient, RecipeStep};

/// Canonical immutable recipe content. Access policy lives on the `recipes` row.
#[derive(Debug, Clone, PartialEq, Serialize, Deserialize)]
pub struct RecipeSnapshot {
    pub title: String,
    pub description: Option<String>,
    pub commentary: Option<String>,
    pub prep_time_minutes: Option<i32>,
    pub cook_time_minutes: Option<i32>,
    pub servings: Option<i32>,
    pub ingredients: Vec<RecipeIngredient>,
    pub instructions: Vec<RecipeStep>,
    pub equipment: Vec<RecipeEquipment>,
    pub images: Vec<RecipeImage>,
    pub tags: Vec<String>,
}

/// Mutable draft content plus the visibility used only when first published.
#[derive(Debug, Clone, PartialEq, Serialize, Deserialize)]
pub struct RecipeDraftPayload {
    #[serde(flatten)]
    pub content: RecipeSnapshot,
    #[serde(skip_serializing_if = "Option::is_none")]
    pub initial_visibility: Option<String>,
}

impl std::ops::Deref for RecipeDraftPayload {
    type Target = RecipeSnapshot;

    fn deref(&self) -> &Self::Target {
        &self.content
    }
}

impl std::ops::DerefMut for RecipeDraftPayload {
    fn deref_mut(&mut self) -> &mut Self::Target {
        &mut self.content
    }
}

#[derive(Debug, Clone, PartialEq, Serialize, Deserialize)]
pub struct SnapshotChange {
    pub op: String,
    pub path: String,
    #[serde(skip_serializing_if = "Option::is_none")]
    pub value: Option<serde_json::Value>,
    #[serde(skip_serializing_if = "Option::is_none")]
    pub old_value: Option<serde_json::Value>,
}

pub fn recipe_to_snapshot(recipe: &Recipe, tags: Vec<String>) -> RecipeSnapshot {
    RecipeSnapshot {
        title: recipe.title.clone(),
        description: recipe.description.clone(),
        commentary: recipe.commentary.clone(),
        prep_time_minutes: recipe.prep_time_minutes,
        cook_time_minutes: recipe.cook_time_minutes,
        servings: recipe.servings,
        ingredients: recipe.ingredients.clone(),
        instructions: recipe.instructions.clone(),
        equipment: recipe.equipment.clone(),
        images: recipe.images.clone(),
        tags,
    }
}

pub fn snapshot_to_json(snapshot: &RecipeSnapshot) -> Result<serde_json::Value, DbError> {
    serde_json::to_value(snapshot).map_err(DbError::SerdeJson)
}

pub fn json_to_snapshot(value: &serde_json::Value) -> Result<RecipeSnapshot, DbError> {
    serde_json::from_value(value.clone()).map_err(DbError::SerdeJson)
}

#[cfg(test)]
mod draft_payload_tests {
    use super::{RecipeDraftPayload, RecipeSnapshot};

    fn content() -> RecipeSnapshot {
        RecipeSnapshot {
            title: "Test recipe".to_string(),
            description: None,
            commentary: None,
            prep_time_minutes: None,
            cook_time_minutes: None,
            servings: None,
            ingredients: Vec::new(),
            instructions: Vec::new(),
            equipment: Vec::new(),
            images: Vec::new(),
            tags: Vec::new(),
        }
    }

    #[test]
    fn existing_recipe_draft_payload_omits_visibility() {
        let serialized = serde_json::to_value(RecipeDraftPayload {
            content: content(),
            initial_visibility: None,
        })
        .unwrap();

        assert!(serialized.get("visibility").is_none());
        assert!(serialized.get("initial_visibility").is_none());
    }

    #[test]
    fn new_recipe_draft_payload_records_initial_visibility() {
        let serialized = serde_json::to_value(RecipeDraftPayload {
            content: content(),
            initial_visibility: Some("unlisted".to_string()),
        })
        .unwrap();

        assert_eq!(serialized["initial_visibility"], "unlisted");
    }
}

pub fn compute_diff(
    old_snapshot: &RecipeSnapshot,
    new_snapshot: &RecipeSnapshot,
) -> Result<Vec<SnapshotChange>, DbError> {
    let old_value = snapshot_to_json(old_snapshot)?;
    let new_value = snapshot_to_json(new_snapshot)?;
    let mut changes = Vec::new();
    diff_values("", &old_value, &new_value, &mut changes);
    Ok(changes)
}

impl SnapshotChange {
    // Input targets are compared as whole references. Only the standalone
    // identities of the rows themselves are implementation details.
    fn is_internal_row_id(&self) -> bool {
        (self.path.starts_with("/ingredients/")
            && (self.path.ends_with("/id") || self.path.ends_with("/vocabulary_id")))
            || (self.path.starts_with("/instructions/") && self.path.ends_with("/id"))
    }
}

/// Compare link identities before formatting them, so editing an ingredient's
/// quantity does not also report every use of that ingredient as a new input.
pub(super) fn comparison_diff(
    old: &RecipeSnapshot,
    new: &RecipeSnapshot,
) -> Result<Vec<SnapshotChange>, DbError> {
    let mut changes = compute_diff(old, new)?;
    changes.retain(|change| !change.is_internal_row_id());
    let mut label_bytes = 0;
    let old_steps = crate::recipe_flow::numbered_steps(&old.instructions);
    let new_steps = crate::recipe_flow::numbered_steps(&new.instructions);
    for change in &mut changes {
        if !change.path.starts_with("/instructions/") && !change.path.starts_with("/ingredients/") {
            continue;
        }
        if let Some(value) = &mut change.old_value {
            format_comparison_value(value, &old.ingredients, &old_steps, &mut label_bytes)?;
        }
        if let Some(value) = &mut change.value {
            format_comparison_value(value, &new.ingredients, &new_steps, &mut label_bytes)?;
        }
    }
    Ok(changes)
}

/// Added and removed rows carry their children inline, including entire
/// lists of substitutes or nested steps. Resolve links before hiding row IDs.
fn format_comparison_value(
    value: &mut serde_json::Value,
    ingredients: &[RecipeIngredient],
    steps: &[crate::recipe_flow::NumberedStep<'_>],
    label_bytes: &mut usize,
) -> Result<(), DbError> {
    // Repeated links can expand into many copies of a long instruction. Once
    // labels alone exceed the API's encoded size limit it will omit the set.
    if *label_bytes > crate::security::MAX_VERSION_COMPARISON_OUTPUT_BYTES {
        return Ok(());
    }
    match value {
        serde_json::Value::Array(items) => {
            for item in items {
                format_comparison_value(item, ingredients, steps, label_bytes)?;
            }
        }
        serde_json::Value::Object(row) if row.contains_key("type") && row.contains_key("id") => {
            let input = serde_json::from_value(value.take()).map_err(DbError::SerdeJson)?;
            let label = crate::recipe_flow::comparison_input_label(&input, ingredients, steps);
            *label_bytes += label.len();
            *value = label.into();
        }
        serde_json::Value::Object(row)
            if row.contains_key("duration_seconds") && row.contains_key("id") =>
        {
            let timer: crate::types::StepTimer =
                serde_json::from_value(value.take()).map_err(DbError::SerdeJson)?;
            let label = crate::step_timers::format_timer_badge(&timer);
            *label_bytes += label.len();
            *value = label.into();
        }
        serde_json::Value::Object(row)
            if row.contains_key("sub_steps") || row.contains_key("amount") =>
        {
            row.remove("id");
            row.remove("vocabulary_id");
            for key in ["inputs", "timers", "sub_steps", "substitutes"] {
                if let Some(child) = row.get_mut(key) {
                    format_comparison_value(child, ingredients, steps, label_bytes)?;
                }
            }
        }
        _ => {}
    }
    Ok(())
}

fn diff_values(
    path: &str,
    old_value: &serde_json::Value,
    new_value: &serde_json::Value,
    changes: &mut Vec<SnapshotChange>,
) {
    match (old_value, new_value) {
        // Inputs and timers are compared as atomic step entries rather than leaking sub-field IDs.
        (serde_json::Value::Object(old), serde_json::Value::Object(new))
            if !path.contains("/inputs/") && !path.contains("/timers/") =>
        {
            let mut keys = old.keys().chain(new.keys()).collect::<Vec<_>>();
            keys.sort();
            keys.dedup();
            for key in keys {
                let child_path = format!("{path}/{}", escape_json_pointer_token(key));
                // Empty inputs and timers are omitted on disk. Compare the first and last
                // entries individually just like edits to an existing list.
                if key == "inputs" || key == "timers" {
                    let empty = serde_json::Value::Array(Vec::new());
                    diff_values(
                        &child_path,
                        old.get(key).unwrap_or(&empty),
                        new.get(key).unwrap_or(&empty),
                        changes,
                    );
                    continue;
                }
                match (old.get(key), new.get(key)) {
                    (Some(old), Some(new)) => diff_values(&child_path, old, new, changes),
                    (Some(old), None) => changes.push(SnapshotChange {
                        op: "remove".to_string(),
                        path: child_path,
                        value: None,
                        old_value: Some(old.clone()),
                    }),
                    (None, Some(new)) => changes.push(SnapshotChange {
                        op: "add".to_string(),
                        path: child_path,
                        value: Some(new.clone()),
                        old_value: None,
                    }),
                    (None, None) => {}
                }
            }
        }
        (serde_json::Value::Array(old), serde_json::Value::Array(new)) => {
            let shared_length = old.len().min(new.len());
            for index in 0..shared_length {
                diff_values(
                    &format!("{path}/{index}"),
                    &old[index],
                    &new[index],
                    changes,
                );
            }
            for index in (new.len()..old.len()).rev() {
                changes.push(SnapshotChange {
                    op: "remove".to_string(),
                    path: format!("{path}/{index}"),
                    value: None,
                    old_value: Some(old[index].clone()),
                });
            }
            for (index, value) in new.iter().enumerate().skip(old.len()) {
                changes.push(SnapshotChange {
                    op: "add".to_string(),
                    path: format!("{path}/{index}"),
                    value: Some(value.clone()),
                    old_value: None,
                });
            }
        }
        _ if old_value != new_value => changes.push(SnapshotChange {
            op: "replace".to_string(),
            path: path.to_string(),
            value: Some(new_value.clone()),
            old_value: Some(old_value.clone()),
        }),
        _ => {}
    }
}

pub fn escape_json_pointer_token(token: &str) -> String {
    token.replace('~', "~0").replace('/', "~1")
}

pub fn change_summary(diff: &[SnapshotChange]) -> String {
    let mut fields = diff
        .iter()
        .filter(|change| !change.is_internal_row_id())
        .filter_map(|change| change.path.split('/').nth(1))
        .map(|field| field.replace("~1", "/").replace("~0", "~"))
        .collect::<Vec<_>>();
    fields.sort();
    fields.dedup();
    match fields.as_slice() {
        [] => "No content changes".to_string(),
        [field] => format!("Updated {field}"),
        [first, second] => format!("Updated {first} and {second}"),
        _ => {
            let last = fields.pop().expect("non-empty fields checked above");
            format!("Updated {}, and {last}", fields.join(", "))
        }
    }
}

#[cfg(test)]
mod tests {
    use super::*;
    use crate::types::{
        Recipe, RecipeEquipment, RecipeImage, RecipeImageEdit, RecipeIngredient, RecipeStep,
    };
    use chrono::Utc;
    use uuid::Uuid;

    fn complete_recipe() -> Recipe {
        let image = RecipeImage::new(
            "https://example.test/full.webp".to_string(),
            Some("https://example.test/thumb.webp".to_string()),
            RecipeImageEdit::default_rect_16x9(),
        )
        .with_file_metadata("dinner.webp".to_string(), 42);

        Recipe {
            id: Uuid::new_v4(),
            user_id: Uuid::new_v4(),
            title: "Dinner / special~edition".to_string(),
            description: Some("A complete snapshot".to_string()),
            commentary: None,
            prep_time_minutes: Some(10),
            cook_time_minutes: Some(30),
            servings: Some(4),
            ingredients: vec![RecipeIngredient {
                vocabulary_id: None,
                amount: "2".to_string(),
                unit: "cups".to_string(),
                name: "beans".to_string(),
                ..Default::default()
            }],
            instructions: vec![RecipeStep {
                text: "Cook".to_string(),
                sub_steps: vec![RecipeStep {
                    text: "Stir".to_string(),
                    sub_steps: vec![],
                    photos: vec![image.clone()],
                    ..Default::default()
                }],
                photos: vec![],
                ..Default::default()
            }],
            equipment: vec![RecipeEquipment {
                name: "Pot".to_string(),
            }],
            images: vec![image],
            visibility: "public".to_string(),
            created_at: Utc::now(),
            updated_at: Utc::now(),
            author_username: "owner".to_string(),
            author_avatar_url: None,
            visibility_after_restore: None,
            engagement: None,
        }
    }

    #[test]
    fn snapshot_round_trip_preserves_all_canonical_fields() {
        let mut recipe = complete_recipe();
        let first = &mut recipe.instructions[0];
        first.inputs = vec![crate::types::StepInput::ingredient(
            recipe.ingredients[0].id,
        )];
        first.sub_steps[0].inputs = vec![crate::types::StepInput::step(first.id)];
        let snapshot = recipe_to_snapshot(&recipe, vec!["quick".into(), "vegan".into()]);
        let json = snapshot_to_json(&snapshot).unwrap();
        let decoded = json_to_snapshot(&json).unwrap();

        assert_eq!(decoded, snapshot);
        assert_eq!(decoded.instructions[0].sub_steps[0].photos.len(), 1);
        assert_eq!(decoded.images[0].file_name.as_deref(), Some("dinner.webp"));
        assert_eq!(decoded.tags, vec!["quick", "vegan"]);
    }

    #[test]
    fn diff_reports_scalars_arrays_nested_steps_and_escaped_pointer_paths() {
        let recipe = complete_recipe();
        let old = recipe_to_snapshot(&recipe, vec!["quick".into()]);
        let mut new = old.clone();
        new.title = "Dinner revised".to_string();
        new.description = None;
        new.ingredients.push(RecipeIngredient {
            vocabulary_id: None,
            amount: "1".to_string(),
            unit: "tsp".to_string(),
            name: "salt".to_string(),
            ..Default::default()
        });
        new.instructions[0].sub_steps[0].text = "Stir gently".to_string();
        new.tags = vec!["weeknight".into()];

        let diff = compute_diff(&old, &new).unwrap();
        let encoded = serde_json::to_string(&diff).unwrap();
        assert!(encoded.contains("/title"));
        assert!(encoded.contains("/description"));
        assert!(encoded.contains("/ingredients/1"));
        assert!(encoded.contains("/instructions/0/sub_steps/0/text"));
        assert!(encoded.contains("/tags"));
        assert!(!change_summary(&diff).is_empty());

        let escaped = escape_json_pointer_token("Dinner / special~edition");
        assert_eq!(escaped, "Dinner ~1 special~0edition");
    }

    #[test]
    fn comparison_hides_recreated_row_ids_but_raw_diff_preserves_them() {
        let mut old = recipe_to_snapshot(&complete_recipe(), vec![]);
        let mut new = old.clone();
        new.ingredients[0].id = Default::default();
        let raw = compute_diff(&old, &new).unwrap();
        assert_eq!(raw.len(), 1);
        assert_eq!(raw[0].path, "/ingredients/0/id");
        assert_eq!(
            raw[0].old_value,
            Some(serde_json::json!(old.ingredients[0].id))
        );
        assert_eq!(raw[0].value, Some(serde_json::json!(new.ingredients[0].id)));
        assert!(comparison_diff(&old, &new).unwrap().is_empty());
        assert_eq!(change_summary(&raw), "No content changes");

        old.ingredients[0].substitutes.push(RecipeIngredient {
            name: "peas".into(),
            ..Default::default()
        });
        new = old.clone();
        new.ingredients[0].substitutes[0].id = Default::default();
        new.instructions[0].sub_steps[0].id = Default::default();
        assert!(comparison_diff(&old, &new).unwrap().is_empty());
    }

    #[test]
    fn swapping_steps_shows_text_changes_without_id_changes() {
        let mut old = recipe_to_snapshot(&complete_recipe(), vec![]);
        old.instructions = ["Chop", "Fry"]
            .map(|text| RecipeStep {
                text: text.into(),
                ..Default::default()
            })
            .to_vec();
        let mut new = old.clone();
        new.instructions.swap(0, 1);
        let changes = comparison_diff(&old, &new).unwrap();
        assert_eq!(changes.len(), 2);
        assert_eq!(changes[0].path, "/instructions/0/text");
        assert_eq!(changes[1].path, "/instructions/1/text");
        assert_eq!(changes[0].old_value.as_ref().unwrap(), "Chop");
        assert_eq!(changes[0].value.as_ref().unwrap(), "Fry");
        assert_eq!(changes[1].value.as_ref().unwrap(), "Chop");
    }

    #[test]
    fn comparison_strips_ids_from_added_and_removed_ingredients_and_substitutes() {
        let plain = recipe_to_snapshot(&complete_recipe(), vec![]);
        let mut with_substitute = plain.clone();
        with_substitute.ingredients[0]
            .substitutes
            .push(RecipeIngredient {
                name: "peas".into(),
                vocabulary_id: Some(Uuid::new_v4()),
                ..Default::default()
            });
        let mut empty = plain.clone();
        empty.ingredients.clear();
        let substitutes = serde_json::json!([{"name":"peas","amount":"","unit":""}]);
        let ingredient = serde_json::json!({
            "name":"beans", "amount":"2", "unit":"cups", "substitutes":substitutes
        });
        for (before, expected) in [(&empty, ingredient), (&plain, substitutes)] {
            let added = comparison_diff(before, &with_substitute).unwrap();
            let removed = comparison_diff(&with_substitute, before).unwrap();
            assert_eq!(added.len(), 1);
            assert_eq!(added[0].value, removed[0].old_value);
            assert_eq!(added[0].value.as_ref(), Some(&expected));
        }
    }

    #[test]
    fn comparison_distinguishes_fixed_and_remaining_with_identical_amounts() {
        use crate::types::{Allocation, StepInput};
        let mut old = recipe_to_snapshot(&complete_recipe(), vec![]);
        let id = old.ingredients[0].id;
        old.instructions[0].inputs = vec![StepInput::Ingredient {
            id,
            allocation: Some(Allocation::Amount { value: "2".into() }),
            note: None,
        }];
        let mut new = old.clone();
        new.instructions[0].inputs[0] = StepInput::Ingredient {
            id,
            allocation: Some(Allocation::Remaining),
            note: None,
        };
        let changes = comparison_diff(&old, &new).unwrap();
        assert_eq!(changes.len(), 1);
        assert_eq!(
            changes[0].old_value,
            Some(serde_json::json!("2 cups beans (fixed)"))
        );
        assert_eq!(
            changes[0].value,
            Some(serde_json::json!("2 cups beans (remaining)"))
        );
    }

    #[test]
    fn comparison_resolves_input_targets_in_their_own_snapshots() {
        use crate::types::StepInput;
        let mut old = recipe_to_snapshot(&complete_recipe(), vec![]);
        old.ingredients = vec![
            RecipeIngredient {
                amount: "1".into(),
                unit: "cup".into(),
                name: "Milk".into(),
                ..Default::default()
            },
            RecipeIngredient {
                amount: "2".into(),
                unit: "cups".into(),
                name: "Water".into(),
                ..Default::default()
            },
        ];
        old.instructions[0].inputs = vec![StepInput::ingredient(old.ingredients[0].id)];
        let mut new = old.clone();
        new.instructions[0].inputs = vec![StepInput::ingredient(new.ingredients[1].id)];
        let changes = comparison_diff(&old, &new).unwrap();
        assert_eq!(changes.len(), 1);
        assert_eq!(changes[0].path, "/instructions/0/inputs/0");
        assert_eq!(changes[0].old_value, Some(serde_json::json!("1 cup Milk")));
        assert_eq!(changes[0].value, Some(serde_json::json!("2 cups Water")));

        // A different kind of input is still one change, with each label
        // using the names and nested step numbers from that side.
        let mut old = new;
        old.instructions.push(RecipeStep {
            text: "Serve".into(),
            inputs: vec![StepInput::ingredient(old.ingredients[1].id)],
            ..Default::default()
        });
        let mut new = old.clone();
        new.ingredients[1].name = "Stock".into();
        new.instructions[0].sub_steps[0].text = "Whisk".into();
        new.instructions[1].inputs = vec![StepInput::step(new.instructions[0].sub_steps[0].id)];
        let changes = comparison_diff(&old, &new).unwrap();
        let inputs: Vec<_> = changes
            .iter()
            .filter(|change| change.path.contains("/inputs"))
            .collect();
        assert_eq!(inputs.len(), 1);
        assert_eq!(inputs[0].old_value, Some(serde_json::json!("2 cups Water")));
        assert_eq!(inputs[0].value, Some(serde_json::json!("Step 1-a · Whisk")));
    }

    #[test]
    fn comparison_labels_first_and_last_links_and_new_substeps() {
        use crate::types::StepInput;
        let old = recipe_to_snapshot(&complete_recipe(), vec![]);
        let mut new = old.clone();
        new.instructions[0].sub_steps[0].inputs =
            vec![StepInput::ingredient(old.ingredients[0].id)];
        let added = comparison_diff(&old, &new).unwrap();
        assert_eq!(added[0].path, "/instructions/0/sub_steps/0/inputs/0");
        assert_eq!(added[0].value, Some(serde_json::json!("2 cups beans")));
        let removed = comparison_diff(&new, &old).unwrap();
        assert_eq!(removed[0].old_value, added[0].value);
        let mut empty = old;
        empty.instructions.clear();
        let changes = comparison_diff(&empty, &new).unwrap();
        let display = serde_json::to_string(&changes).unwrap();
        assert!(!display.contains(&new.ingredients[0].id.0.to_string()));
        assert!(!display.contains(&new.instructions[0].id.0.to_string()));
        assert_eq!(
            changes[0].value.as_ref().unwrap()["sub_steps"][0]["inputs"][0],
            "2 cups beans"
        );
    }

    #[test]
    fn reordered_arrays_and_empty_or_null_fields_round_trip() {
        let recipe = complete_recipe();
        let mut old = recipe_to_snapshot(&recipe, vec![]);
        old.description = None;
        old.ingredients.push(RecipeIngredient {
            vocabulary_id: None,
            amount: "1".into(),
            unit: "cup".into(),
            name: "rice".into(),
            ..Default::default()
        });
        let mut new = old.clone();
        new.ingredients.reverse();
        new.instructions.clear();
        new.equipment.clear();
        new.images.clear();

        let diff = compute_diff(&old, &new).unwrap();
        assert!(!diff.is_empty());
        assert_eq!(
            json_to_snapshot(&snapshot_to_json(&new).unwrap()).unwrap(),
            new
        );
    }

    #[test]
    fn change_summary_lists_every_changed_field() {
        let diff = vec![
            SnapshotChange {
                op: "replace".into(),
                path: "/title".into(),
                value: Some(serde_json::json!("New title")),
                old_value: Some(serde_json::json!("Old title")),
            },
            SnapshotChange {
                op: "replace".into(),
                path: "/description".into(),
                value: Some(serde_json::json!("New description")),
                old_value: Some(serde_json::json!("Old description")),
            },
            SnapshotChange {
                op: "add".into(),
                path: "/tags/1".into(),
                value: Some(serde_json::json!("quick")),
                old_value: None,
            },
        ];

        assert_eq!(
            change_summary(&diff),
            "Updated description, tags, and title"
        );
    }

    #[test]
    fn change_summary_lists_a_changed_field_only_once() {
        let diff = vec![
            SnapshotChange {
                op: "replace".into(),
                path: "/ingredients/0/name".into(),
                value: Some(serde_json::json!("sea salt")),
                old_value: Some(serde_json::json!("salt")),
            },
            SnapshotChange {
                op: "replace".into(),
                path: "/ingredients/0/amount".into(),
                value: Some(serde_json::json!("2")),
                old_value: Some(serde_json::json!("1")),
            },
        ];

        assert_eq!(change_summary(&diff), "Updated ingredients");
    }

    #[test]
    fn change_summary_joins_exactly_two_changed_fields() {
        let diff = vec![
            SnapshotChange {
                op: "replace".into(),
                path: "/title".into(),
                value: Some(serde_json::json!("New title")),
                old_value: Some(serde_json::json!("Old title")),
            },
            SnapshotChange {
                op: "replace".into(),
                path: "/description".into(),
                value: Some(serde_json::json!("New description")),
                old_value: Some(serde_json::json!("Old description")),
            },
        ];

        assert_eq!(change_summary(&diff), "Updated description and title");
    }

    #[test]
    fn change_summary_preserves_the_empty_diff_message() {
        assert_eq!(change_summary(&[]), "No content changes");
    }

    #[test]
    fn comparison_diff_formats_step_timers_and_input_notes_without_leaking_ids() {
        use crate::types::{Allocation, RecipeNodeId, StepInput, StepTimer};
        let mut old = recipe_to_snapshot(&complete_recipe(), vec![]);
        let ing_id = old.ingredients[0].id;
        let timer_id = RecipeNodeId::default();
        old.instructions[0].inputs = vec![StepInput::Ingredient {
            id: ing_id,
            allocation: Some(Allocation::Amount { value: "2".into() }),
            note: Some("melted".into()),
        }];
        let mut new = old.clone();
        new.instructions[0].inputs[0] = StepInput::Ingredient {
            id: ing_id,
            allocation: Some(Allocation::Amount { value: "2".into() }),
            note: Some("softened".into()),
        };
        new.instructions[0].timers = vec![StepTimer {
            id: timer_id,
            duration_seconds: 900,
            max_duration_seconds: Some(1200),
            label: "Bake".into(),
        }];

        let changes = comparison_diff(&old, &new).unwrap();
        let note_change = changes
            .iter()
            .find(|c| c.path == "/instructions/0/inputs/0")
            .expect("expected input note change");
        assert!(note_change
            .old_value
            .as_ref()
            .and_then(|v| v.as_str())
            .is_some_and(|s| s.contains("melted")));
        assert!(note_change
            .value
            .as_ref()
            .and_then(|v| v.as_str())
            .is_some_and(|s| s.contains("softened")));

        let timer_change = changes
            .iter()
            .find(|c| c.path == "/instructions/0/timers/0")
            .expect("expected per-timer diff at /instructions/0/timers/0");
        assert_eq!(
            timer_change.value.as_ref().and_then(|v| v.as_str()),
            Some("Bake · 15–20 min")
        );
        assert!(!format!("{changes:?}").contains(&timer_id.0.to_string()));
    }
}
