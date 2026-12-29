//! Input links are stored on the existing method row. Nothing is added just by
//! opening the picker, and search state stays local to the currently open row.
use super::recipe_editor_form::StepForm;
use crate::types::{RecipeIngredient, RecipeStep, StepInput};
use dioxus::prelude::*;

fn toggle(mut steps: Signal<Vec<StepForm>>, index: usize, input: StepInput) {
    if let Some(row) = steps.write().get_mut(index) {
        if let Some(pos) = row.inputs.iter().position(|item| item.id() == input.id()) {
            row.inputs.remove(pos);
        } else {
            row.inputs.push(input);
        }
    }
}

#[component]
pub(super) fn InputPicker(
    steps: Signal<Vec<StepForm>>,
    ingredients: Signal<Vec<RecipeIngredient>>,
    step_numbers: Memo<Vec<String>>,
    index: usize,
) -> Element {
    let mut open = use_signal(|| false);
    let mut query = use_signal(String::new);
    let rows = steps.read();
    let Some(row) = rows.get(index) else {
        return rsx! {};
    };
    let numbers = step_numbers.read();
    let number = &numbers[index];
    let needle = query.read().trim().to_lowercase();
    let mut choices = Vec::new();
    let foods = ingredients.read();
    if open() || !row.inputs.is_empty() {
        for (i, item) in rows[..index].iter().enumerate() {
            let input = StepInput::step(item.id);
            if !item.text.trim().is_empty() || row.inputs.contains(&input) {
                choices.push((
                    input,
                    format!("Step {}", numbers[i]),
                    item.text.clone(),
                    None,
                ));
            }
        }
        for item in foods.iter() {
            let input = StepInput::ingredient(item.id);
            if !item.name.trim().is_empty() || row.inputs.iter().any(|link| link.id() == item.id) {
                choices.push((
                    input,
                    item.label(),
                    format!("{} {}", item.amount, item.unit),
                    Some(item),
                ));
            }
        }
    }
    let matches: Vec<_> = choices
        .iter()
        .filter(|(_, label, description, _)| {
            needle.is_empty()
                || label.to_lowercase().contains(&needle)
                || description.to_lowercase().contains(&needle)
        })
        .collect();
    rsx! {
        div { class: "flow-inputs",
            for item in &row.inputs {
                if let Some((_,label,_,food))=choices.iter().find(|(input,_,_,_)|input.id()==item.id()){
                    {
                        let portion=food.and_then(|row|super::recipe_portions::chip_amount(&rows,row,item));
                        let note=item.note().map(str::to_owned);
                        let target=item.clone();
                        rsx!{
                            button { r#type:"button",class:if matches!(item,StepInput::Step{..}){"flow-chip from-step"}else{"flow-chip"},
                                aria_label:"Remove {label} from step {number} inputs",
                                onclick:move |_|toggle(steps,index,target.clone()),
                                "{label}"
                                if let Some(value)=portion {" · {value}"}
                                if let Some(note)=note {" · {note}"}
                                " ×"
                            }
                        }
                    }
                }
            }
            div { class: "flow-add-actions",
                button { r#type:"button", class:"flow-add", aria_expanded:open(), aria_label:"Inputs for step {number}",
                    onclick: move |_| { open.toggle(); query.set(String::new()); },
                    if open() {"Done"} else {"+ Add input"}
                }
                InputHelp { label: "Help with inputs for step {number}" }
            }
        }
        if open() {
            div { class:"flow-picker", role:"group", aria_label:"Step {number} inputs",
                onkeydown:move |event| if event.key()==Key::Escape {open.set(false);query.set(String::new());},
                input { r#type:"search", class:"neumo-inset input", placeholder:"Search inputs", aria_label:"Search inputs for step {number}",
                    value:query(), oninput:move |event| query.set(event.value()) }
                if matches.is_empty() { p { class:"recipe-editor__hint", "No matching ingredients or earlier steps." } }
                for (item,label,description,food) in matches {
                    {
                        let linked = row.inputs.iter().find(|link| link.id() == item.id());
                        let checked = linked.is_some();
                        let current_note = linked.map(super::recipe_portions::raw_note).unwrap_or_default().to_owned();
                        let input=item.clone();
                        let id=input.id();
                        rsx!{
                            div { class:"flow-choice",key:"{id.0}",
                                label {
                                    input { r#type:"checkbox",checked,onchange:move |_|{
                                        let target=ingredients.read().iter().find(|food|food.id==id)
                                            .map(|food|super::recipe_portions::new_link(&steps.read(),food))
                                            .unwrap_or_else(||input.clone());
                                        toggle(steps,index,target);
                                    }}
                                    strong { "{label}" }
                                    span { "{description}" }
                                }
                                if checked {
                                    if let Some(ingredient)=food {
                                        div { class: "step-note-field",
                                            input {
                                                r#type: "text",
                                                class: "neumo-inset input",
                                                maxlength: crate::types::MAX_STEP_INPUT_NOTE_CHARS as i64,
                                                placeholder: "Step note (optional, e.g. melted)",
                                                aria_label: "Step note for {label} in step {number}",
                                                value: "{current_note}",
                                                oninput: move |event| {
                                                    super::recipe_portions::set_note(
                                                        &mut steps.write(),
                                                        id,
                                                        index,
                                                        event.value(),
                                                    );
                                                },
                                            }
                                        }
                                        super::recipe_portions::Portions {steps,step_numbers,row:(*ingredient).clone(),current:index}
                                    }
                                }
                            }
                        }
                    }
                }
            }
        }
    }
}

#[component]
pub(super) fn MethodHeading() -> Element {
    rsx! {
        header { class: "method-intro",
            div {
                h2 { id: "recipe-method", tabindex: "-1", "Method" }
                InputHelp { label: "How recipe inputs work" }
            }
            p { "Link ingredients and earlier steps to show how your recipe comes together in a visual flow." }
        }
    }
}

#[component]
fn InputHelp(label: String) -> Element {
    rsx! {
        crate::components::base::HelpDialog { title: "How recipe inputs work", label,
            p {
                "An " strong { "input" } " is an ingredient or the result of an earlier step. "
                "Linking inputs makes each instruction clearer and lets Noms automatically generate a visual flow diagram."
            }
            ol { class: "input-guide",
                li { "Choose " strong { "+ Add input" } " beneath an instruction." }
                li { "Select ingredients or earlier steps, then choose " strong { "Done" } "." }
                li { "Open " strong { "Visual flow" } " in the recipe preview." }
            }
            CheesecakeExample {}
            p { class: "input-guide-note",
                strong { "Inputs are optional. " }
                "To divide a measured ingredient, select it and choose + Divide amount (or Split evenly once linked to multiple steps). Enter a number or fraction, then choose Use remaining on one other step. Adjust the split under Ingredients."
            }
        }
    }
}

#[component]
fn CheesecakeExample() -> Element {
    let ingredients: Vec<_> = ["Cream cheese", "Sugar", "Sour cream", "Eggs"]
        .into_iter()
        .map(|name| RecipeIngredient {
            name: name.into(),
            ..Default::default()
        })
        .collect();
    let beat = RecipeStep {
        text: "Beat until smooth".into(),
        inputs: vec![
            StepInput::ingredient(ingredients[0].id),
            StepInput::ingredient(ingredients[1].id),
        ],
        ..Default::default()
    };
    let blend = RecipeStep {
        text: "Blend in sour cream".into(),
        inputs: vec![
            StepInput::step(beat.id),
            StepInput::ingredient(ingredients[2].id),
        ],
        ..Default::default()
    };
    let finish = RecipeStep {
        text: "Fold in eggs".into(),
        inputs: vec![
            StepInput::step(blend.id),
            StepInput::ingredient(ingredients[3].id),
        ],
        ..Default::default()
    };
    rsx! {
        div { class: "input-example",
            h3 { "Cheesecake filling" }
            p { "Select a step to see its inputs." }
            super::recipe_detail::FlowDiagram {
                steps: vec![beat, blend, finish], ingredients, inline: true, initial_step: 1
            }
        }
    }
}
