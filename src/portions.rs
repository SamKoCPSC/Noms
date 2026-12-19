//! Allocation belongs to the step link. Recipe totals stay authoritative for
//! the pantry, shopping list, and serving calculator.
use crate::grocery::{parse_quantity, Quantity};
use crate::types::{Allocation, RecipeIngredient, RecipeNodeId, RecipeStep, StepInput};
use crate::utils::recipe_scaler::format_amount;
use std::collections::HashMap;

pub(crate) fn positive(text: &str) -> Option<Quantity> {
    parse_quantity(text).filter(|q| q.positive())
}

#[derive(Clone, Debug, Default, PartialEq)]
pub(crate) struct Split {
    pub total: f64,
    pub allocated: f64,
    pub remaining: Option<String>,
    pub unused: f64,
    pub issue: Option<String>,
}

pub(crate) fn measure(amount: &str, unit: &str) -> String {
    format!("{amount} {unit}").trim().to_owned()
}

impl Split {
    pub fn calculate<'a>(
        row: &RecipeIngredient,
        links: impl Iterator<Item = &'a StepInput>,
    ) -> Self {
        let mut split = Self::default();
        if let Err(reason) = split.sum(row, links) {
            split.issue = Some(reason);
        }
        split
    }

    fn sum<'a>(
        &mut self,
        row: &RecipeIngredient,
        links: impl Iterator<Item = &'a StepInput>,
    ) -> Result<(), String> {
        let total = positive(&row.amount)
            .ok_or("Enter a positive numeric total to divide this ingredient.")?;
        self.total = total.value();
        let mut sum: Option<Quantity> = None;
        let mut remaining = false;
        let limit = "These portions are too precise. Simplify the amounts.";
        for input in links {
            match input.allocation() {
                None => return Err("Choose a portion for every linked step.".into()),
                Some(Allocation::Remaining) if remaining => {
                    return Err("Only one step can use the remaining amount.".into())
                }
                Some(Allocation::Remaining) => remaining = true,
                Some(Allocation::Amount { value }) => {
                    let q = positive(value).ok_or("Enter a positive amount for each step.")?;
                    let next = match sum {
                        None => q,
                        Some(prev) => q.add(prev).ok_or(limit)?,
                    };
                    self.allocated = next.value();
                    sum = Some(next);
                }
            }
        }
        let (over, left) = match sum {
            Some(sum) => total.difference(sum).ok_or(limit)?,
            None => (false, total),
        };
        if over {
            return Err(format!(
                "{} over the total",
                measure(&format_amount(left.value()), &row.unit)
            ));
        }
        if remaining {
            if !left.positive() {
                return Err("No amount left for the remaining step.".into());
            }
            self.remaining = Some(left.portion(1).ok_or(limit)?);
            self.allocated = self.total;
        } else {
            self.unused = left.value();
        }
        Ok(())
    }

    pub fn status(&self, unit: &str) -> String {
        if let Some(reason) = &self.issue {
            reason.clone()
        } else if self.unused > 0.0 {
            format!("{} left", measure(&format_amount(self.unused), unit))
        } else {
            "✓ Fully allocated".into()
        }
    }
}

/// Build once per recipe, including nested steps. Plain input references do
/// not opt an ingredient into portion accounting.
pub(crate) fn splits<'a>(
    ingredients: &[RecipeIngredient],
    inputs: impl Iterator<Item = &'a StepInput>,
) -> HashMap<RecipeNodeId, Split> {
    let mut grouped = HashMap::<_, Vec<_>>::new();
    for input in inputs {
        if let StepInput::Ingredient { id, .. } = input {
            grouped.entry(*id).or_default().push(input);
        }
    }
    ingredients
        .iter()
        .filter_map(|row| {
            let group = grouped.get(&row.id)?;
            group
                .iter()
                .any(|i| i.allocation().is_some())
                .then(|| (row.id, Split::calculate(row, group.iter().copied())))
        })
        .collect()
}

pub(crate) fn publish_error(
    ingredients: &[RecipeIngredient],
    steps: &[RecipeStep],
) -> Option<String> {
    let ordered = crate::recipe_flow::numbered_steps(steps);
    let totals = splits(ingredients, ordered.iter().flat_map(|s| &s.step.inputs));
    ingredients.iter().find_map(|row| {
        let reason = totals.get(&row.id)?.issue.as_ref()?;
        Some(format!("Check the portions for {}. {reason}", row.name))
    })
}

pub(crate) fn portion_text(
    input: &StepInput,
    split: Option<&Split>,
    multiplier: f64,
) -> Option<String> {
    let text = match input.allocation()? {
        Allocation::Amount { value } => Some(value.as_str()),
        Allocation::Remaining => split.and_then(|s| s.remaining.as_deref()),
    };
    Some(match text.and_then(|t| positive(t).map(|q| (t, q))) {
        Some((_, q)) if multiplier > 0.0 && multiplier != 1.0 => {
            format_amount(q.value() * multiplier)
        }
        Some((t, _)) => t.to_string(),
        None => "—".into(),
    })
}

pub(crate) type Labels = HashMap<RecipeNodeId, String>;

/// The written method (including print and offline HTML) must remain usable
/// without opening the diagram, even when it exceeds the flow layout limit.
pub(crate) fn labels(
    ingredients: &[RecipeIngredient],
    steps: &[RecipeStep],
    multiplier: f64,
) -> Labels {
    let ordered = crate::recipe_flow::numbered_steps(steps);
    let totals = splits(ingredients, ordered.iter().flat_map(|s| &s.step.inputs));
    let mut labels = Labels::new();
    for item in ordered {
        let parts: Vec<_> = item
            .step
            .inputs
            .iter()
            .filter_map(|input| {
                let amount = portion_text(input, totals.get(&input.id()), multiplier)?;
                let row = ingredients.iter().find(|row| row.id == input.id())?;
                Some(row.display_line(&amount))
            })
            .collect();
        if !parts.is_empty() {
            labels.insert(item.step.id, parts.join(" · "));
        }
    }
    labels
}

#[cfg(test)]
mod tests {
    use super::*;
    fn row(total: &str) -> RecipeIngredient {
        RecipeIngredient {
            name: "Sugar".into(),
            amount: total.into(),
            unit: "g".into(),
            ..Default::default()
        }
    }
    fn portion(row: &RecipeIngredient, value: &str) -> StepInput {
        StepInput::Ingredient {
            id: row.id,
            allocation: Some(if value == "rest" {
                Allocation::Remaining
            } else {
                Allocation::Amount {
                    value: value.into(),
                }
            }),
        }
    }
    fn split(row: &RecipeIngredient, values: &[&str]) -> Split {
        let links: Vec<_> = values.iter().map(|v| portion(row, v)).collect();
        Split::calculate(row, links.iter())
    }

    #[test]
    fn fractions_and_remainders_are_exact_before_scaling() {
        let mut food = row("1 1/2");
        assert_eq!(
            split(&food, &["1/2", "0.25", "rest"]).remaining.as_deref(),
            Some("0.75")
        );
        food.amount = "1".into();
        assert_eq!(positive("1").unwrap().portion(3).as_deref(), Some("1/3"));
        assert_eq!(
            split(&food, &["1/3", "rest"]).remaining.as_deref(),
            Some("2/3")
        );
        let thirds = split(&food, &["1/3", "1/3", "1/3"]);
        assert!(thirds.issue.is_none());
        assert_eq!(thirds.unused, 0.0);
        assert_eq!(
            split(&food, &["0.1", "0.2", "rest"]).remaining.as_deref(),
            Some("0.7")
        );
        assert_eq!(split(&row("300"), &["100", "150"]).status("g"), "50 g left");
    }

    #[test]
    fn invalid_splits_and_same_step_duplicates_are_rejected() {
        for amounts in [
            &["rest", "rest"],
            &["200", "101"],
            &["300", "rest"],
            &["0", "1"],
            &["-1", "1"],
            &["NaN", "1"],
            &["1/0", "1"],
            &["", "1"],
        ] {
            assert!(split(&row("300"), amounts).issue.is_some(), "{amounts:?}");
        }
        assert!(split(&row("to taste"), &["1"]).issue.is_some());
        let food = row("300");
        let step = RecipeStep {
            inputs: vec![portion(&food, "100"), StepInput::ingredient(food.id)],
            ..Default::default()
        };
        assert!(Split::calculate(&food, step.inputs.iter()).issue.is_some());
        assert!(!crate::recipe_flow::valid_inputs(&[food], &[step]));
    }

    #[test]
    fn nested_portions_follow_their_step_and_scale_from_original_amounts() {
        let mut food = row("300");
        let sub = RecipeStep {
            inputs: vec![portion(&food, "rest")],
            ..Default::default()
        };
        let parent = RecipeStep {
            inputs: vec![portion(&food, "100")],
            sub_steps: vec![sub.clone()],
            ..Default::default()
        };
        let steps = [parent];
        let mut foods = [food.clone()];
        let result = labels(&foods, &steps, 1.5);
        assert_eq!(result[&steps[0].id], "150 g Sugar");
        assert_eq!(result[&sub.id], "300 g Sugar");
        let ordered = crate::recipe_flow::numbered_steps(&steps);
        assert_eq!(
            crate::recipe_flow::input_label(&sub.inputs[0], &foods, &ordered, 1.5),
            "300 g Sugar"
        );
        food.amount = "350".into();
        foods[0] = food;
        assert_eq!(labels(&foods, &steps, 1.)[&sub.id], "250 g Sugar");
        let cells = crate::recipe_flow::layout(&foods, &steps);
        assert_eq!(
            cells.iter().filter(|c| c.consumer == Some(sub.id)).count(),
            1
        );
    }
}
