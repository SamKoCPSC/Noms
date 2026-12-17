//! Input links are stored on the existing method row. Nothing is added just by
//! opening the picker, and search state stays local to the currently open row.
use super::recipe_editor_form::StepForm;
use crate::types::{RecipeIngredient, RecipeStep, StepInput};
use dioxus::prelude::*;

fn toggle(mut steps: Signal<Vec<StepForm>>, index: usize, input: StepInput) {
    if let Some(row) = steps.write().get_mut(index) {
        if let Some(pos) = row.inputs.iter().position(|item| *item == input) {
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
    if open() || !row.inputs.is_empty() {
        for (i, item) in rows[..index].iter().enumerate() {
            let input = StepInput::Step(item.id);
            if !item.text.trim().is_empty() || row.inputs.contains(&input) {
                choices.push((input, format!("Step {}", numbers[i]), item.text.clone()));
            }
        }
        for item in ingredients.read().iter() {
            let input = StepInput::Ingredient(item.id);
            if !item.name.trim().is_empty() || row.inputs.contains(&input) {
                choices.push((
                    input,
                    item.label(),
                    format!("{} {}", item.amount, item.unit),
                ));
            }
        }
    }
    let matches: Vec<_> = choices
        .iter()
        .filter(|(_, label, description)| {
            needle.is_empty()
                || label.to_lowercase().contains(&needle)
                || description.to_lowercase().contains(&needle)
        })
        .collect();
    rsx! {
        div { class: "flow-inputs",
            for &item in &row.inputs {
                if let Some((_, label, _)) = choices.iter().find(|(id,_,_)| *id == item) {
                    button { r#type: "button", class: if matches!(item, StepInput::Step(_)) {"flow-chip from-step"} else {"flow-chip"},
                        aria_label: "Remove {label} from step {number} inputs",
                        onclick: move |_| toggle(steps,index,item),
                        "{label} ×"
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
                for (item,label,description) in matches {
                    {
                        let input=*item;
                        rsx!{
                            label {
                                input { r#type:"checkbox", checked:row.inputs.contains(&input), onchange:move |_| toggle(steps,index,input) }
                                strong { "{label}" }
                                span { "{description}" }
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
                "You can always add connections later."
            }
        }
    }
}

#[component]
fn CheesecakeExample() -> Element {
    use StepInput::{Ingredient, Step};
    let ingredients: Vec<_> = ["Cream cheese", "Sugar", "Sour cream", "Eggs"]
        .into_iter()
        .map(|name| RecipeIngredient {
            name: name.into(),
            ..Default::default()
        })
        .collect();
    let beat = RecipeStep {
        text: "Beat until smooth".into(),
        inputs: vec![Ingredient(ingredients[0].id), Ingredient(ingredients[1].id)],
        ..Default::default()
    };
    let blend = RecipeStep {
        text: "Blend in sour cream".into(),
        inputs: vec![Step(beat.id), Ingredient(ingredients[2].id)],
        ..Default::default()
    };
    let finish = RecipeStep {
        text: "Fold in eggs".into(),
        inputs: vec![Step(blend.id), Ingredient(ingredients[3].id)],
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
