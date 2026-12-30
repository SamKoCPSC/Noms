//! One set of linked quantities, editable from Method or Ingredients.
use super::recipe_editor_form::StepForm;
use crate::portions::{measure, portion_text, positive, Split};
use crate::types::{Allocation, RecipeIngredient, RecipeNodeId, StepInput};
use dioxus::prelude::*;

fn links(rows: &[StepForm], id: RecipeNodeId) -> impl Iterator<Item = (usize, &StepInput)> {
    rows.iter().enumerate().filter_map(move |(index, step)| {
        step.inputs
            .iter()
            .find(|input| input.id() == id)
            .map(|link| (index, link))
    })
}

pub(super) fn chip_amount(
    rows: &[StepForm],
    row: &RecipeIngredient,
    input: &StepInput,
) -> Option<String> {
    input.allocation()?;
    let summary = Split::calculate(row, links(rows, row.id).map(|(_, link)| link));
    Some(measure(
        &portion_text(input, Some(&summary), 1.0)?,
        &row.unit,
    ))
}

pub(super) fn new_link(rows: &[StepForm], row: &RecipeIngredient) -> StepInput {
    let mut input = StepInput::ingredient(row.id);
    if links(rows, row.id).any(|(_, link)| link.allocation().is_some()) {
        let summary = Split::calculate(row, links(rows, row.id).map(|(_, link)| link));
        let allocation = if summary.unused.is_some() && summary.issue.is_none() {
            Allocation::Remaining
        } else {
            Allocation::Amount {
                value: String::new(),
            }
        };
        input = StepInput::Ingredient {
            id: row.id,
            allocation: Some(allocation),
            note: None,
        };
    }
    input
}

fn update(rows: &mut [StepForm], id: RecipeNodeId, index: usize, next: Allocation) {
    if let Some(StepInput::Ingredient { allocation, .. }) = rows
        .get_mut(index)
        .and_then(|row| row.inputs.iter_mut().find(|link| link.id() == id))
    {
        *allocation = Some(next);
    }
}

pub(super) fn set_note(rows: &mut [StepForm], id: RecipeNodeId, index: usize, value: String) {
    if let Some(StepInput::Ingredient { note, .. }) = rows
        .get_mut(index)
        .and_then(|row| row.inputs.iter_mut().find(|link| link.id() == id))
    {
        *note = if value.trim().is_empty() {
            None
        } else {
            Some(value)
        };
    }
}

pub(super) fn raw_note(input: &StepInput) -> &str {
    match input {
        StepInput::Ingredient {
            note: Some(value), ..
        } => value.as_str(),
        _ => "",
    }
}

fn set_all(rows: &mut [StepForm], id: RecipeNodeId, value: Option<String>) {
    for step in rows {
        for input in &mut step.inputs {
            if let StepInput::Ingredient {
                id: target,
                allocation,
                ..
            } = input
            {
                if *target == id {
                    *allocation = value.as_ref().map(|value| Allocation::Amount {
                        value: value.clone(),
                    });
                }
            }
        }
    }
}

#[component]
fn PortionField(
    mut steps: Signal<Vec<StepForm>>,
    id: RecipeNodeId,
    index: usize,
    label: String,
    unit: String,
    value: String,
    automatic: bool,
    can_use_rest: bool,
) -> Element {
    let edit = value.clone();
    let amount_label = if unit.is_empty() {
        format!("{label} amount")
    } else {
        format!("{label} amount in {unit}")
    };
    rsx! {
        div { class:"portion-controls",
            div {class:"portion-field neumo-inset",
                input {
                    r#type:"text", aria_label:amount_label, maxlength: crate::types::MAX_INGREDIENT_AMOUNT_CHARS as i64,
                    value:"{value}", placeholder:"Amount",
                    oninput:move |event|update(&mut steps.write(),id,index,Allocation::Amount{value:event.value()}),
                }
                if !unit.is_empty(){span {"{unit}"}}
            }
            button {
                r#type:"button", class:"portion-action", aria_pressed:automatic,
                aria_label:"Use remaining for {label}", disabled:!automatic && !can_use_rest,
                onclick:move |_|{
                    let next=if automatic{Allocation::Amount{value:edit.clone()}}else{Allocation::Remaining};
                    update(&mut steps.write(),id,index,next);
                },
                if automatic {"✓ Remaining"} else {"Use remaining"}
            }
        }
    }
}

#[component]
pub(super) fn Portions(
    mut steps: Signal<Vec<StepForm>>,
    step_numbers: Memo<Vec<String>>,
    row: RecipeIngredient,
    #[props(default)] current: Option<usize>,
) -> Element {
    let mut expanded = use_signal(|| false);
    let rows = steps.read();
    let id = row.id;
    let entries: Vec<_> = links(&rows, id).collect();
    let divided = entries.iter().any(|(_, link)| link.allocation().is_some());
    let total = positive(&row.amount);
    let equal = total
        .filter(|_| !entries.is_empty())
        .and_then(|q| q.portion(entries.len()));
    let inline = current.is_some();
    if !divided {
        if inline && !entries.is_empty() {
            if let Some(equal) = equal {
                return rsx! {
                    button { r#type:"button",class:"portion-divide",aria_label:"Divide {row.name}",
                        onclick:move |_|set_all(&mut steps.write(),id,Some(equal.clone())),
                        if entries.len()>1 {"Split evenly across {entries.len()} steps"} else {"+ Divide amount"}
                    }
                };
            }
        }
        return rsx! {};
    }
    let numbers = step_numbers.read();
    let summary = Split::calculate(&row, entries.iter().map(|(_, link)| *link));
    let state = if summary.issue.is_some() {
        "invalid"
    } else if summary.unused.is_some() {
        "partial"
    } else {
        "complete"
    };
    let status = summary.status(&row.unit);
    let scale = summary.meter_scale();
    let automatic = entries
        .iter()
        .find(|(_, link)| matches!(link.allocation(), Some(Allocation::Remaining)))
        .map(|(index, _)| *index);
    let amount = |link: &StepInput| {
        portion_text(link, Some(&summary), 1.0)
            .filter(|s| s != "—")
            .unwrap_or_default()
    };
    let allocation_label = summary.allocation_label(&row);
    let field = |index: usize, link: &StepInput| {
        let value = match link.allocation() {
            Some(Allocation::Amount { value }) => value.clone(),
            _ => amount(link),
        };
        let number = &numbers[index];
        let label = format!("{} in step {number}", row.name);
        rsx! {PortionField {steps,id,index,label,unit:row.unit.clone(),value,automatic:automatic==Some(index),can_use_rest:automatic.is_none()}}
    };
    rsx! {
        div {class:"portion-editor", "data-state":state, "data-inline":inline.to_string(),
            if let Some(index)=current {
                if let Some((_,link))=entries.iter().find(|(i,_)|*i==index){
                    {field(index,link)}
                }
            }
            div {class:"portion-summary",aria_live:"polite",
                span { "{allocation_label}" }
                strong { "{status}" }
            }
            div {class:"portion-meter",aria_hidden:"true",
                for (position,(_,link)) in entries.iter().enumerate(){
                    {
                        let width=positive(&amount(link)).filter(|_|scale>0.0).map_or(0.0,|n|100.0*n.value()/scale);
                        rsx!{span {width:"{width}%", "data-tone":"{position%4}"}}
                    }
                }
            }
            div {class:"portion-key",
                for (position,(index,link)) in entries.iter().enumerate(){
                    span { "data-tone":"{position%4}", "Step {numbers[*index]} · {measure(&amount(link),&row.unit)}" }
                }
            }
            if !inline {
                button { r#type:"button",class:"portion-toggle",aria_expanded:expanded(), aria_label:"Edit split for {row.name}",
                    onclick: move |_|expanded.toggle(),
                    if expanded() {"Hide split ▴"} else {"Edit split ▾"}
                }
                if expanded(){
                    div {class:"portion-breakdown",
                        h4 {"Where is {row.name} used?"}
                        for (index,link) in entries.iter().copied() {
                            {
                                let current_note = raw_note(link).to_owned();
                                rsx! {
                                    div { key:"{rows[index].id.0}", class:"portion-line",
                                        label { class:"portion-step",
                                            input {
                                                r#type:"checkbox", checked:true,
                                                aria_label:"Link {row.name} to step {numbers[index]}",
                                                onchange:move |event| {
                                                    if !event.checked() {
                                                        steps.write()[index].inputs.retain(|link|link.id()!=id);
                                                    }
                                                }
                                            }
                                            strong {"Step {numbers[index]}"} span {"{rows[index].text}"}
                                        }
                                        {field(index,link)}
                                        div { class:"step-note-field step-note-field--drawer",
                                            input {
                                                r#type:"text",
                                                class:"neumo-inset input",
                                                maxlength: crate::types::MAX_STEP_INPUT_NOTE_CHARS as i64,
                                                placeholder:"Step note (optional, e.g. melted)",
                                                aria_label:"Step note for {row.name} in step {numbers[index]}",
                                                value:"{current_note}",
                                                oninput:move |event| set_note(&mut steps.write(), id, index, event.value()),
                                            }
                                        }
                                    }
                                }
                            }
                        }
                        if entries.len()<rows.len() {
                            details { class:"portion-other",
                                summary {class:"portion-toggle","Link another step"}
                                for (index,step) in rows.iter().enumerate().filter(|(_,step)| {
                                    !step.text.trim().is_empty() && !step.inputs.iter().any(|input|input.id()==id)
                                }) {
                                    label { key:"{step.id.0}", class:"portion-step",
                                        input {
                                            r#type:"checkbox", checked:false,
                                            aria_label:"Link {row.name} to step {numbers[index]}",
                                            onchange:{
                                                let row_for_link = row.clone();
                                                move |event: FormEvent| {
                                                    if event.checked() {
                                                        let mut rows = steps.write();
                                                        if !rows[index].inputs.iter().any(|link| link.id() == id) {
                                                            let input = new_link(&rows, &row_for_link);
                                                            rows[index].inputs.push(input);
                                                        }
                                                    }
                                                }
                                            }
                                        }
                                        strong {"Step {numbers[index]}"} span {"{step.text}"}
                                    }
                                }
                            }
                        }
                        div {class:"portion-footer",
                            if let Some(value)=equal {
                                if entries.len()>1 {
                                    button {r#type:"button",class:"portion-action",onclick:move |_|set_all(&mut steps.write(),id,Some(value.clone())),"Split evenly"}
                                }
                            }
                            button {r#type:"button",class:"portion-toggle",onclick:move |_|{
                                set_all(&mut steps.write(),id,None);
                                expanded.set(false);
                            },"Remove split"}
                            button {r#type:"button",class:"btn btn-primary",onclick:move |_|expanded.set(false),"Done"}
                        }
                    }
                }
            } else if entries.len()==1 {
                button {r#type:"button",class:"portion-toggle",onclick:move |_|set_all(&mut steps.write(),id,None),"Use whole amount"}
            }
        }
    }
}
