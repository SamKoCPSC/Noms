//! Shared ingredient authoring for new recipes, edit drafts and imported drafts.
use super::recipe_editor_form::StepForm;
use crate::components::ingredient_autocomplete::IngredientAutocomplete;
#[cfg(test)]
use crate::types::StepInput;
use crate::types::{RecipeIngredient, RecipeNodeId};
use dioxus::prelude::*;

fn is_blank(row: &RecipeIngredient) -> bool {
    row.name.is_empty()
        && row.amount.is_empty()
        && row.unit.is_empty()
        && row.vocabulary_id.is_none()
        && !row.optional
        && row.text_before.is_empty()
        && row.text_after.is_empty()
        && row.substitutes.is_empty()
}

/// Enter leaves an empty input at the end for the next ingredient. Keep it
/// mounted for focus, but include any partially authored row in validation.
pub(super) fn authored_ingredients(mut rows: Vec<RecipeIngredient>) -> Vec<RecipeIngredient> {
    if rows.last().is_some_and(is_blank) {
        rows.pop();
    }
    rows
}

fn use_field_focus() -> Signal<Option<String>> {
    #[allow(unused_mut)]
    let mut focus_target = use_signal(|| None::<String>);
    #[cfg(target_arch = "wasm32")]
    use_effect(move || {
        use wasm_bindgen::JsCast;
        if let Some(id) = focus_target() {
            focus_target.set(None);
            if let Some(element) = web_sys::window()
                .and_then(|window| window.document())
                .and_then(|document| {
                    document
                        .get_element_by_id(&id)
                        .or_else(|| document.get_element_by_id(&id.replace("-name", "-edit")))
                })
                .and_then(|element| element.dyn_into::<web_sys::HtmlElement>().ok())
            {
                let _ = element.focus();
            }
        }
    });
    focus_target
}

fn append_or_reuse(rows: &mut Vec<RecipeIngredient>) -> usize {
    if !rows.last().is_some_and(is_blank) {
        rows.push(RecipeIngredient::default());
    }
    rows.len() - 1
}

#[component]
pub(super) fn AddIngredient(mut ingredients: Signal<Vec<RecipeIngredient>>) -> Element {
    use crate::components::base::{Button, ButtonVariant};
    let mut focus_target = use_field_focus();
    rsx! {
        Button {
            variant: ButtonVariant::Secondary,
            onclick: move |_| {
                let index = append_or_reuse(&mut ingredients.write());
                focus_target.set(Some(format!("recipe-ingredient-{index}-name")));
            },
            "+ Add Ingredient"
        }
    }
}

fn unlink(steps: &mut [StepForm], id: RecipeNodeId) {
    for step in steps {
        step.inputs.retain(|input| input.id() != id);
    }
}

fn remove_substitute(row: &mut RecipeIngredient, index: usize, steps: &mut [StepForm]) {
    if index < row.substitutes.len() {
        row.substitutes.remove(index);
        if is_blank(row) {
            unlink(steps, row.id);
        }
    }
}

#[component]
pub(super) fn RecipeIngredientEditor(
    mut ingredients: Signal<Vec<RecipeIngredient>>,
    mut steps: Signal<Vec<StepForm>>,
    step_numbers: Memo<Vec<String>>,
    index: usize,
) -> Element {
    let Some(value) = ingredients.read().get(index).cloned() else {
        return rsx! {};
    };
    let substitutes = value.substitutes.clone();
    let id = value.id;
    rsx! {
        div { class: "recipe-ingredient-editor",
            IngredientFields {
                id: "recipe-ingredient-{index}",
                label: "Ingredient {index + 1}",
                value: value.clone(),
                onnext: move |_| {
                    let mut rows = ingredients.write();
                    if index + 1 == rows.len() { rows.push(RecipeIngredient::default()); }
                    format!("recipe-ingredient-{}", index + 1)
                },
                onchange: move |value| {
                    if is_blank(&value) { unlink(&mut steps.write(), id); }
                    if let Some(row) = ingredients.write().get_mut(index) { *row = value; }
                },
                onremove: move |_| {
                    if index < ingredients.read().len() { ingredients.write().remove(index); unlink(&mut steps.write(), id); }
                },
                details { class: "recipe-ingredient-details recipe-ingredient-substitutions",
                    summary {
                        "Substitutions"
                        if !substitutes.is_empty() { span { class: "recipe-ingredient-badge", "{substitutes.len()}" } }
                    }
                    div { class: "recipe-ingredient-substitutes",
                        p { class: "recipe-editor__hint", "add alternative ingredients" }
                        for (sub_index, substitute) in substitutes.iter().enumerate() {
                            div { key: "{sub_index}", class: "recipe-ingredient-substitute",
                                h4 { "Substitution {sub_index + 1}" }
                                IngredientFields {
                                    id: "recipe-ingredient-{index}-substitute-{sub_index}",
                                    label: "Ingredient {index + 1} substitution {sub_index + 1}",
                                    value: substitute.clone(),
                                    onchange: move |value| {
                                        if let Some(row) = ingredients.write().get_mut(index).and_then(|row| row.substitutes.get_mut(sub_index)) { *row = value; }
                                    },
                                    onremove: move |_| {
                                        if let Some(row) = ingredients.write().get_mut(index) {
                                            remove_substitute(row, sub_index, &mut steps.write());
                                        }
                                    },
                                }
                            }
                        }
                        button {
                            r#type: "button", class: "btn btn-secondary touch-target",
                            disabled: substitutes.len() >= crate::types::MAX_INGREDIENT_SUBSTITUTES,
                            onclick: move |_| {
                                if let Some(row) = ingredients.write().get_mut(index) {
                                    if row.substitutes.len() < crate::types::MAX_INGREDIENT_SUBSTITUTES { row.substitutes.push(RecipeIngredient::default()); }
                                }
                            },
                            "Add substitution"
                        }
                    }
                }
            }
            super::recipe_portions::Portions {steps,step_numbers,row:value}
        }
    }
}

#[component]
fn IngredientFields(
    id: String,
    label: String,
    value: RecipeIngredient,
    onchange: EventHandler<RecipeIngredient>,
    onremove: EventHandler<()>,
    #[props(default)] onnext: Option<Callback<(), String>>,
    #[props(default = rsx! {})] children: Element,
) -> Element {
    let preview = value.display_line(&value.amount);
    let substitution_count = value.substitutes.len();
    let mut modifiers_open = use_signal(|| false);
    // Comparing the full value also prevents index-keyed row removal from
    // applying a preceding row's confirmation to a different ingredient.
    let mut confirmed = use_signal(|| confirmation_issue(&value).is_none().then(|| value.clone()));
    let compact = confirmed.read().as_ref() == Some(&value);
    let vocab = crate::components::ingredient_vocabulary::state();
    let index = vocab.read().index.clone();
    let compact_vocab_id = crate::components::vocabulary_icons::resolve_ingredient_id(
        value.vocabulary_id,
        &value.name,
        index.as_deref(),
    );
    let compact_icons = crate::components::vocabulary_icons::use_icons(
        "ingredient",
        compact,
        compact_vocab_id.into_iter(),
    );
    let compact_icon = compact_vocab_id.and_then(|id| compact_icons.get(&id).cloned());
    let issue = confirmation_issue(&value);
    let mut focus_target = use_field_focus();
    let advance = {
        let value = value.clone();
        move |event: KeyboardEvent| {
            if event.key() == Key::Enter
                && !event.is_composing()
                && confirmation_issue(&value).is_none()
            {
                if let Some(next) = onnext {
                    event.prevent_default();
                    confirmed.set(Some(value.clone()));
                    focus_target.set(Some(format!("{}-name", next.call(()))));
                }
            }
        }
    };
    rsx! {
        if compact {
            div { class: "recipe-ingredient-compact",
                if let Some(src) = compact_icon {
                    img { class: "vocabulary-icon vocabulary-icon--ingredient", src, alt: "", width: 24, height: 24 }
                }
                div { class: "recipe-ingredient-compact-text",
                    p { class: "editor-measure",
                        strong { "{value.amount} {value.unit} " }
                        span { "{value.label()}" if value.optional { " (optional)" } }
                    }
                    if substitution_count > 0 {
                        small {
                            if substitution_count == 1 { "1 alternative substitution" }
                            else { "{substitution_count} alternative substitutions" }
                        }
                    }
                }
                div { class: "recipe-ingredient-compact-actions",
                    button {
                        id: "{id}-edit", r#type: "button", class: "btn btn-ghost recipe-ingredient-icon-action",
                        aria_label: "Edit {label}", title: "Edit {label}",
                        onclick: {
                            let id = id.clone();
                            move |_| { confirmed.set(None); focus_target.set(Some(format!("{id}-name"))); }
                        },
                        IngredientActionIcon {}
                    }
                    button {
                        r#type: "button", class: "btn btn-danger recipe-ingredient-icon-action recipe-ingredient-remove",
                        aria_label: "Remove {label}", title: "Delete {label}", onclick: move |_| onremove.call(()),
                        IngredientActionIcon { delete: true }
                    }
                }
            }
        } else {
            div { class: "recipe-ingredient-basic",
                div { class: "recipe-ingredient-name", onkeydown: advance.clone(),
                    label { r#for: "{id}-name", "Ingredient" }
                    IngredientAutocomplete {
                        id: "{id}-name", accessible_name: "{label} name",
                        value: value.name.clone(), maxlength: crate::types::MAX_INGREDIENT_NAME_CHARS as i64,
                        oninput: {
                            let mut value = value.clone();
                            move |(name, vocabulary_id)| { value.name = name; value.vocabulary_id = vocabulary_id; onchange.call(value.clone()); }
                        },
                    }
                }
                label { class: "recipe-ingredient-amount", onkeydown: advance.clone(), "Amount"
                    input { class: "neumo-inset input input--shared", aria_label: "{label} amount", value: value.amount.clone(), placeholder: "e.g. 2",
                        maxlength: crate::types::MAX_INGREDIENT_AMOUNT_CHARS as i64,
                        oninput: { let mut value = value.clone(); move |event| { value.amount = event.value(); onchange.call(value.clone()); } },
                    }
                }
                div { class: "recipe-ingredient-unit", onkeydown: advance,
                    label { r#for: "{id}-unit", "Unit" }
                    crate::components::unit_autocomplete::UnitAutocomplete {
                        id: "{id}-unit", accessible_name: "{label} unit", align_end: false,
                        value: value.unit.clone(), placeholder: "Unit",
                        maxlength: crate::types::MAX_INGREDIENT_UNIT_CHARS as i64,
                        oninput: { let mut value = value.clone(); move |unit| { value.unit = unit; onchange.call(value.clone()); } },
                    }
                }
                label { class: "recipe-ingredient-optional",
                    input { r#type: "checkbox", aria_label: "{label} optional", checked: value.optional,
                        onchange: { let mut value = value.clone(); move |event| { value.optional = event.checked(); onchange.call(value.clone()); } },
                    }
                    "Optional"
                }
                button {
                    r#type: "button", class: "recipe-ingredient-modifier-toggle touch-target",
                    aria_label: "{label} modifiers", aria_expanded: modifiers_open(), aria_controls: "{id}-modifiers",
                    onclick: move |_| { let open = modifiers_open(); modifiers_open.set(!open); },
                    span { aria_hidden: "true", if modifiers_open() { "▾" } else { "▸" } }
                    "Modifiers"
                }
                button { r#type: "button", class: "btn btn-danger recipe-ingredient-icon-action recipe-ingredient-remove", aria_label: "Remove {label}", title: "Delete {label}", onclick: move |_| onremove.call(()), IngredientActionIcon { delete: true } }
            }
            div { id: "{id}-modifiers", class: "recipe-ingredient-modifier-section", hidden: !modifiers_open(),
                div { class: "recipe-ingredient-options",
                    p { class: "recipe-editor__hint", "add extra details about the ingredient" }
                    div { class: "recipe-ingredient-modifiers",
                        label { "Text before ingredient"
                            input { class: "neumo-inset input input--shared", aria_label: "{label} text before", value: value.text_before.clone(), placeholder: "e.g. Acme",
                                maxlength: crate::types::MAX_INGREDIENT_MODIFIER_CHARS as i64,
                                oninput: { let mut value = value.clone(); move |event| { value.text_before = event.value(); onchange.call(value.clone()); } },
                            }
                        }
                        label { "Text after ingredient"
                            input { class: "neumo-inset input input--shared", aria_label: "{label} text after", value: value.text_after.clone(), placeholder: "e.g. drained and rinsed",
                                maxlength: crate::types::MAX_INGREDIENT_MODIFIER_CHARS as i64,
                                oninput: { let mut value = value.clone(); move |event| { value.text_after = event.value(); onchange.call(value.clone()); } },
                            }
                        }
                    }
                }
            }
            if !value.name.trim().is_empty() {
                p { class: "recipe-ingredient-preview", "{preview}" }
            }
            {children}
            div { class: "recipe-ingredient-confirm-actions",
                if let Some(issue) = issue {
                    p { id: "{id}-confirmation-hint", class: "recipe-editor__hint", "{issue}" }
                }
                button {
                    r#type: "button", class: "btn btn-primary touch-target",
                    aria_label: "Confirm {label}",
                    aria_describedby: issue.map(|_| format!("{id}-confirmation-hint")),
                    disabled: issue.is_some(),
                    onclick: move |_| {
                        if confirmation_issue(&value).is_none() {
                            confirmed.set(Some(value.clone()));
                            focus_target.set(Some(format!("{id}-edit")));
                        }
                    },
                    "Done"
                }
            }
        }
    }
}

fn confirmation_issue(value: &RecipeIngredient) -> Option<&'static str> {
    if value.name.trim().is_empty() {
        Some("Add an ingredient name before finishing.")
    } else if noms::units::canonicalize(&value.unit).is_err() {
        Some("Choose a supported unit before finishing.")
    } else if value.substitutes.iter().any(|substitute| {
        substitute.name.trim().is_empty() || noms::units::canonicalize(&substitute.unit).is_err()
    }) {
        Some("Complete each substitution's name and unit before finishing.")
    } else {
        None
    }
}

#[component]
fn IngredientActionIcon(#[props(default)] delete: bool) -> Element {
    rsx! {
        svg {
            width: "16", height: "16", view_box: "0 0 24 24",
            fill: "none", stroke: "currentColor", stroke_width: "1.8",
            stroke_linecap: "round", stroke_linejoin: "round",
            "aria-hidden": "true", "focusable": "false",
            path { d: if delete {
                "M3 6h18M19 6l-1 14H6L5 6M9 6V3h6v3M10 10v7M14 10v7"
            } else {
                "m15 4 5 5M4 20l5-1L21 7l-5-5L4 14v6Z"
            } }
        }
    }
}

/// The same authored wording is visible in current, draft and historical views.
#[component]
pub(super) fn RecipeIngredientLine(
    ingredient: RecipeIngredient,
    #[props(default)] amount: Option<String>,
    #[props(default)] multiplier: Option<f64>,
    #[props(default = true)] checkable: bool,
    #[props(default)] align_quantity: bool,
    #[props(default)] divided: bool,
    #[props(default)] control_id: Option<String>,
    #[props(default)] icon: Option<String>,
    #[props(default)] substitute_icons: Vec<Option<String>>,
) -> Element {
    let amount = amount.unwrap_or_else(|| ingredient.amount.clone());
    let suffix = if divided { " · divided" } else { "" };
    let line = ingredient.display_line(&amount);
    rsx! {
        if checkable {
            label { class: "mobile-ingredient", r#for: control_id.clone(),
                input { id: control_id, r#type: "checkbox", aria_label: "Mark {ingredient.name} prepared" }
                if let Some(src) = icon {
                    img { class: "vocabulary-icon vocabulary-icon--ingredient", src, alt: "", width: 24, height: 24 }
                }
                if align_quantity {
                    span { class: "ingredient-quantity", "{amount} {ingredient.unit}" }
                    span { "{ingredient.label()}" if ingredient.optional { " (optional)" } "{suffix}" }
                } else {
                    span { "{line}{suffix}" }
                }
            }
        } else {
            span { class: "recipe-ingredient-plain",
                if let Some(src) = icon {
                    img { class: "vocabulary-icon vocabulary-icon--ingredient", src, alt: "", width: 24, height: 24 }
                }
                "{line}{suffix}"
            }
        }
        if !ingredient.substitutes.is_empty() {
            ul { class: "recipe-ingredient-alternatives", aria_label: "Substitutions for {ingredient.name}",
                for (sub_idx, substitute) in ingredient.substitutes.iter().enumerate() {
                    li {
                        if let Some(src) = substitute_icons.get(sub_idx).and_then(|s| s.clone()) {
                            img { class: "vocabulary-icon vocabulary-icon--sub", src, alt: "", width: 20, height: 20 }
                        }
                        "Or "
                        {
                            let amount = crate::utils::recipe_scaler::scaled_amount(&substitute.amount, multiplier.unwrap_or(1.0)).unwrap_or_else(|| substitute.amount.clone());
                            substitute.display_line(&amount)
                        }
                    }
                }
            }
        }
    }
}

#[cfg(all(test, feature = "server"))]
mod tests {
    use super::*;
    #[test]
    fn add_reuses_enter_placeholder_but_preserves_partial_rows() {
        let mut rows = vec![
            RecipeIngredient {
                name: "Salt".into(),
                ..Default::default()
            },
            RecipeIngredient::default(),
        ];
        assert_eq!(append_or_reuse(&mut rows), 1);
        assert_eq!(rows.len(), 2);
        rows[1].amount = "2".into();
        assert_eq!(append_or_reuse(&mut rows), 2);
        assert_eq!(authored_ingredients(rows)[1].amount, "2");
    }

    #[test]
    fn substitutions_retain_small_scaled_amounts() {
        let mut dom = VirtualDom::new(|| {
            rsx! {
                for (amount, factor) in [("0.29",2.0),("0.005",0.75)] {
                    RecipeIngredientLine {
                        multiplier: factor,
                        ingredient: RecipeIngredient {
                            name: "pepper".into(),
                            substitutes: vec![RecipeIngredient {name: "chili".into(), unit: "g".into(), amount: amount.into(), ..Default::default()}],
                            ..Default::default()
                        },
                    }
                }
            }
        });
        dom.rebuild_in_place();
        let html = dioxus_ssr::render(&dom);
        assert!(html.contains("0.58 g chili"), "{html}");
        assert!(html.contains("0.00375 g chili"), "{html}");
    }

    #[test]
    fn clearing_primary_then_removing_last_substitute_unlinks_the_omitted_row() {
        let kept = RecipeIngredient {
            name: "oil".into(),
            ..Default::default()
        };
        let mut last = RecipeIngredient {
            name: "basil".into(),
            ..Default::default()
        };
        let mut steps = vec![StepForm {
            text: "Stir in.".into(),
            inputs: vec![
                StepInput::ingredient(kept.id),
                StepInput::ingredient(last.id),
            ],
            ..Default::default()
        }];
        last.substitutes.push(RecipeIngredient {
            name: "mint".into(),
            ..Default::default()
        });
        last.name.clear();
        assert!(!is_blank(&last));
        remove_substitute(&mut last, 0, &mut steps);
        let rows = authored_ingredients(vec![kept.clone(), last]);
        assert_eq!(rows.len(), 1);
        assert_eq!(steps[0].inputs, [StepInput::ingredient(kept.id)]);
        assert!(crate::recipe_flow::valid_inputs(
            &rows,
            &super::super::recipe_editor_form::build_step_tree(&steps)
        ));
    }

    #[test]
    fn removing_a_substitution_keeps_links_to_an_authored_ingredient() {
        let mut row = RecipeIngredient {
            name: "basil".into(),
            substitutes: vec![RecipeIngredient::default()],
            ..Default::default()
        };
        let input = StepInput::ingredient(row.id);
        let mut steps = vec![StepForm {
            inputs: vec![input.clone()],
            ..Default::default()
        }];
        remove_substitute(&mut row, 0, &mut steps);
        assert_eq!(steps[0].inputs, [input]);
    }

    #[test]
    fn only_an_empty_trailing_ingredient_is_omitted() {
        let partial = RecipeIngredient {
            amount: "200".into(),
            ..Default::default()
        };
        let blank = RecipeIngredient::default();
        let rows = vec![blank.clone(), partial.clone(), blank.clone()];
        assert_eq!(authored_ingredients(rows), vec![blank, partial.clone()]);
        assert_eq!(authored_ingredients(vec![partial.clone()]), vec![partial]);
    }

    #[test]
    fn ingredient_options_render_escaped_wording_and_scale_each_substitute() {
        let mut dom = VirtualDom::new(|| {
            rsx! {
                RecipeIngredientLine {
                    amount: "4", multiplier: 2.0,
                    ingredient: RecipeIngredient {
                        amount: "2".into(), unit: "cans".into(), name: "chickpeas".into(),
                        text_before: "<Acme>".into(), text_after: ", drained".into(), optional: true,
                        substitutes: vec![RecipeIngredient { name: "white beans".into(), amount: "400".into(), unit: "g".into(), text_before: "cooked".into(), text_after: "and cooled".into(), optional: true, ..Default::default() }],
                        ..Default::default()
                    },
                }
            }
        });
        dom.rebuild_in_place();
        let html = dioxus_ssr::render(&dom);
        assert!(
            html.contains("4 cans &#60;Acme&#62; chickpeas, drained (optional)"),
            "{html}"
        );
        assert!(
            html.contains("800 g cooked white beans and cooled (optional)"),
            "{html}"
        );
        assert!(!html.contains("<Acme>"));
    }

    #[test]
    fn ingredient_line_renders_optional_vocabulary_icons() {
        let mut dom = VirtualDom::new(|| {
            rsx! {
                RecipeIngredientLine {
                    ingredient: RecipeIngredient {
                        amount: "2".into(), unit: "cups".into(), name: "tomato".into(),
                        substitutes: vec![RecipeIngredient {
                            name: "bell pepper".into(), amount: "1".into(), unit: "cup".into(),
                            ..Default::default()
                        }],
                        ..Default::default()
                    },
                    icon: Some("data:image/svg+xml,primary-svg".into()),
                    substitute_icons: vec![Some("data:image/svg+xml,sub-svg".into())],
                }
            }
        });
        dom.rebuild_in_place();
        let html = dioxus_ssr::render(&dom);
        assert!(html.contains("vocabulary-icon--ingredient"), "{html}");
        assert!(html.contains("data:image/svg+xml,primary-svg"), "{html}");
        assert!(html.contains("vocabulary-icon--sub"), "{html}");
        assert!(html.contains("data:image/svg+xml,sub-svg"), "{html}");
    }
}
