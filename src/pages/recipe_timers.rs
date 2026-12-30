//! Step timers authoring controls: structured timer chips, one-click text
//! suggestions, and an inline add-timer form shared by both recipe editors.
use super::recipe_editor_form::StepForm;
use crate::step_timers::{detect_timers, format_timer_badge, format_timer_range, DetectedTimer};
use crate::types::{
    RecipeNodeId, StepTimer, MAX_STEP_TIMERS, MAX_STEP_TIMER_LABEL_CHARS, MAX_STEP_TIMER_SECONDS,
};
use dioxus::prelude::*;

pub(super) fn unadded_suggestions(step: &StepForm) -> Vec<DetectedTimer> {
    if step.timers.len() >= MAX_STEP_TIMERS {
        return Vec::new();
    }
    detect_timers(&step.text)
        .into_iter()
        .filter(|candidate| {
            !step.timers.iter().any(|existing| {
                existing.duration_seconds == candidate.duration_seconds
                    && existing.max_duration_seconds == candidate.max_duration_seconds
            })
        })
        .collect()
}

fn parse_timer_draft(
    min_raw: &str,
    max_raw: &str,
    unit: &str,
    label_raw: &str,
) -> Result<StepTimer, String> {
    let multiplier: u32 = match unit {
        "sec" => 1,
        "hr" => 3600,
        _ => 60,
    };
    let min_val = min_raw
        .trim()
        .parse::<u32>()
        .map_err(|_| "Enter a positive whole number for the timer.".to_string())?;
    let duration_seconds = min_val
        .checked_mul(multiplier)
        .filter(|&s| s > 0 && s <= MAX_STEP_TIMER_SECONDS)
        .ok_or_else(|| "Enter a duration between 1 second and 24 hours.".to_string())?;
    let max_trimmed = max_raw.trim();
    let max_duration_seconds = if max_trimmed.is_empty() {
        None
    } else {
        let max_val = max_trimmed
            .parse::<u32>()
            .map_err(|_| "Enter a positive whole number for the maximum time.".to_string())?;
        let max_s = max_val
            .checked_mul(multiplier)
            .filter(|&s| s <= MAX_STEP_TIMER_SECONDS)
            .ok_or_else(|| "Timers cannot exceed 24 hours.".to_string())?;
        if max_s <= duration_seconds {
            return Err("Maximum time must be greater than the minimum.".into());
        }
        Some(max_s)
    };
    let label = label_raw.trim().to_string();
    if label.chars().count() > MAX_STEP_TIMER_LABEL_CHARS {
        return Err(format!(
            "Keep timer labels to {MAX_STEP_TIMER_LABEL_CHARS} characters or fewer."
        ));
    }
    Ok(StepTimer {
        id: RecipeNodeId::default(),
        duration_seconds,
        max_duration_seconds,
        label,
    })
}

#[component]
pub(super) fn StepTimersEditor(
    mut steps: Signal<Vec<StepForm>>,
    step_numbers: Memo<Vec<String>>,
    index: usize,
) -> Element {
    let mut open = use_signal(|| false);
    let mut min_input = use_signal(String::new);
    let mut max_input = use_signal(String::new);
    let mut unit = use_signal(|| "min".to_string());
    let mut label = use_signal(String::new);
    let mut form_error = use_signal(|| None::<String>);

    let rows = steps.read();
    let Some(row) = rows.get(index) else {
        return rsx! {};
    };
    let numbers = step_numbers.read();
    let number = numbers.get(index).cloned().unwrap_or_default();
    let timers = row.timers.clone();
    let suggestions = unadded_suggestions(row);
    let at_limit = timers.len() >= MAX_STEP_TIMERS;

    rsx! {
        div { class: "step-timers",
            for timer in timers {
                {
                    let timer_id = timer.id;
                    let badge = format_timer_badge(&timer);
                    rsx! {
                        button {
                            key: "{timer_id.0}",
                            r#type: "button",
                            class: "timer-chip",
                            aria_label: "Remove timer {badge} from step {number}",
                            onclick: move |_| {
                                if let Some(step) = steps.write().get_mut(index) {
                                    step.timers.retain(|item| item.id != timer_id);
                                }
                            },
                            "⏱ {badge} ×"
                        }
                    }
                }
            }
            for suggestion in suggestions {
                {
                    let min_s = suggestion.duration_seconds;
                    let max_s = suggestion.max_duration_seconds;
                    let range = format_timer_range(min_s, max_s);
                    rsx! {
                        button {
                            key: "{min_s}-{max_s.unwrap_or(0)}",
                            r#type: "button",
                            class: "timer-suggest",
                            aria_label: "Add {range} timer to step {number}",
                            onclick: move |_| {
                                if let Some(step) = steps.write().get_mut(index) {
                                    if step.timers.len() < MAX_STEP_TIMERS {
                                        step.timers.push(StepTimer {
                                            id: RecipeNodeId::default(),
                                            duration_seconds: min_s,
                                            max_duration_seconds: max_s,
                                            label: String::new(),
                                        });
                                    }
                                }
                            },
                            "+ Add {range} timer"
                        }
                    }
                }
            }
            if !at_limit || open() {
                button {
                    r#type: "button",
                    class: "flow-add",
                    aria_expanded: open(),
                    aria_label: "Timers for step {number}",
                    onclick: move |_| {
                        open.toggle();
                        form_error.set(None);
                    },
                    if open() { "Done" } else { "+ Add timer" }
                }
            }
        }
        if open() {
            div {
                class: "timer-editor",
                role: "group",
                aria_label: "Add timer for step {number}",
                onkeydown: move |event| {
                    if event.key() == Key::Escape {
                        open.set(false);
                        form_error.set(None);
                    }
                },
                div { class: "timer-editor__fields",
                    input {
                        r#type: "number",
                        class: "neumo-inset input timer-editor__num",
                        min: "1",
                        placeholder: "15",
                        aria_label: "Minimum duration for step {number}",
                        value: min_input(),
                        oninput: move |e| {
                            min_input.set(e.value());
                            form_error.set(None);
                        },
                    }
                    input {
                        r#type: "number",
                        class: "neumo-inset input timer-editor__num timer-editor__num--max",
                        min: "1",
                        placeholder: "Max (optional)",
                        aria_label: "Maximum duration for step {number}",
                        value: max_input(),
                        oninput: move |e| {
                            max_input.set(e.value());
                            form_error.set(None);
                        },
                    }
                    select {
                        class: "neumo-inset input timer-editor__unit",
                        aria_label: "Timer unit for step {number}",
                        value: unit(),
                        onchange: move |e| unit.set(e.value()),
                        option { value: "sec", "sec" }
                        option { value: "min", "min" }
                        option { value: "hr", "hr" }
                    }
                    input {
                        r#type: "text",
                        class: "neumo-inset input timer-editor__label",
                        maxlength: MAX_STEP_TIMER_LABEL_CHARS as i64,
                        placeholder: "Label (optional, e.g. Bake)",
                        aria_label: "Timer label for step {number}",
                        value: label(),
                        oninput: move |e| {
                            label.set(e.value());
                            form_error.set(None);
                        },
                    }
                    button {
                        r#type: "button",
                        class: "btn btn-secondary timer-editor__submit",
                        disabled: at_limit,
                        onclick: move |_| {
                            match parse_timer_draft(&min_input(), &max_input(), &unit(), &label()) {
                                Ok(new_timer) => {
                                    if let Some(step) = steps.write().get_mut(index) {
                                        if step.timers.len() < MAX_STEP_TIMERS {
                                            step.timers.push(new_timer);
                                        }
                                    }
                                    min_input.set(String::new());
                                    max_input.set(String::new());
                                    label.set(String::new());
                                    form_error.set(None);
                                    open.set(false);
                                }
                                Err(message) => form_error.set(Some(message)),
                            }
                        },
                        "Add timer"
                    }
                }
                if let Some(err) = form_error() {
                    p { class: "timer-editor__error", role: "alert", "{err}" }
                }
            }
        }
    }
}

#[cfg(test)]
mod tests {
    use super::*;
    use crate::pages::recipe_editor_form::{build_step_tree, flatten_steps, use_step_numbers};
    use crate::pages::recipe_portions::set_note;
    use crate::types::{
        Allocation, RecipeIngredient, RecipeNodeId, RecipeStep, StepInput, StepTimer,
    };

    #[test]
    fn flatten_and_build_step_tree_preserve_step_timers() {
        let timer = StepTimer {
            id: RecipeNodeId::default(),
            duration_seconds: 900,
            max_duration_seconds: Some(1200),
            label: "Bake".into(),
        };
        let tree = vec![RecipeStep {
            text: "Bake until golden.".into(),
            timers: vec![timer.clone()],
            ..Default::default()
        }];
        let flat = flatten_steps(&tree);
        let rebuilt = build_step_tree(&flat);
        assert_eq!(rebuilt[0].timers, vec![timer]);
    }

    #[test]
    fn step_timers_editor_renders_structured_timers_and_suppresses_matching_suggestions() {
        #[component]
        fn Harness() -> Element {
            let steps = use_signal(|| {
                vec![StepForm {
                    id: RecipeNodeId::default(),
                    inputs: vec![],
                    timers: vec![StepTimer {
                        id: RecipeNodeId::default(),
                        duration_seconds: 900,
                        max_duration_seconds: Some(1200),
                        label: "Bake".into(),
                    }],
                    text: "Bake 15–20 minutes, then rest 5 min.".into(),
                    depth: 0,
                    photos: vec![],
                }]
            });
            let step_numbers = use_step_numbers(steps);
            rsx! { StepTimersEditor { steps, step_numbers, index: 0 } }
        }
        let html = dioxus_ssr::render_element(rsx! { Harness {} });
        assert!(html.contains("Bake · 15–20 min"));
        assert!(!html.contains("+ Add 15–20 min timer"));
        assert!(html.contains("+ Add 5 min timer"));
        assert!(html.contains("+ Add timer"));
    }

    #[test]
    fn input_picker_renders_per_step_note_on_chips_and_keeps_editor_parity() {
        #[component]
        fn Harness() -> Element {
            let butter = RecipeIngredient {
                name: "Butter".into(),
                amount: "200".into(),
                unit: "g".into(),
                ..Default::default()
            };
            let id = butter.id;
            let ingredients = use_signal(move || vec![butter]);
            let steps = use_signal(move || {
                vec![StepForm {
                    id: RecipeNodeId::default(),
                    inputs: vec![StepInput::Ingredient {
                        id,
                        allocation: Some(Allocation::Amount { value: "75".into() }),
                        note: Some("melted".into()),
                    }],
                    timers: vec![],
                    text: "Make crust.".into(),
                    depth: 0,
                    photos: vec![],
                }]
            });
            let step_numbers = use_step_numbers(steps);
            rsx! {
                crate::pages::recipe_inputs::InputPicker {
                    steps,
                    ingredients,
                    step_numbers,
                    index: 0,
                }
            }
        }
        let html = dioxus_ssr::render_element(rsx! { Harness {} });
        assert!(html.contains("Butter"));
        assert!(html.contains("75 g"));
        assert!(html.contains("melted"));

        for source in [
            include_str!("recipe_edit.rs"),
            include_str!("recipe_new.rs"),
        ] {
            assert!(source.contains("StepTimersEditor"));
            assert!(source.contains("step_timers::publish_error"));
        }
    }

    #[test]
    fn set_note_updates_step_note_without_dropping_allocation() {
        let id = RecipeNodeId::default();
        let mut rows = vec![StepForm {
            inputs: vec![StepInput::Ingredient {
                id,
                allocation: Some(Allocation::Amount { value: "75".into() }),
                note: None,
            }],
            ..Default::default()
        }];
        set_note(&mut rows, id, 0, " melted ".into());
        assert_eq!(rows[0].inputs[0].note(), Some("melted"));
        assert_eq!(
            rows[0].inputs[0].allocation(),
            Some(&Allocation::Amount { value: "75".into() })
        );
        set_note(&mut rows, id, 0, "   ".into());
        assert_eq!(rows[0].inputs[0].note(), None);
        assert_eq!(
            rows[0].inputs[0].allocation(),
            Some(&Allocation::Amount { value: "75".into() })
        );
    }
}
