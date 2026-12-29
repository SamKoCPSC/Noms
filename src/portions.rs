//! Allocation belongs to the step link. Recipe totals stay authoritative for
//! the pantry, shopping list, and serving calculator.
use crate::grocery::{parse_quantity, Quantity};
use crate::recipe_flow::NumberedStep;
use crate::types::{Allocation, RecipeIngredient, RecipeNodeId, RecipeStep, StepInput};
use crate::utils::recipe_scaler::format_amount;
use std::collections::HashMap;

pub(crate) fn positive(text: &str) -> Option<Quantity> {
    parse_quantity(text).filter(|q| q.positive())
}

#[derive(Clone, Debug, Default, PartialEq)]
pub(crate) struct Split {
    pub total: f64,
    portions: Vec<f64>,
    minimum_decimals: i32,
    allocated: Option<Quantity>,
    pub remaining: Option<String>,
    pub unused: Option<Quantity>,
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
        // Keep the same rounding increment as hundredths of a gram or
        // millilitre when the recipe uses a larger metric unit.
        self.minimum_decimals = match row.unit.as_str() {
            "kg" | "L" => 5,
            "dL" => 4,
            "cL" => 3,
            _ => 2,
        };
        let mut remaining = false;
        let mut issue = None;
        let limit = "These portions are too precise. Simplify the amounts.";
        for input in links {
            match input.allocation() {
                None => {
                    issue.get_or_insert("Choose a portion for every linked step.");
                }
                Some(Allocation::Remaining) if remaining => {
                    issue.get_or_insert("Only one step can use the remaining amount.");
                }
                Some(Allocation::Remaining) => remaining = true,
                Some(Allocation::Amount { value }) => {
                    let Some(q) = positive(value) else {
                        issue.get_or_insert("Enter a positive amount for each step.");
                        continue;
                    };
                    self.portions.push(q.value());
                    self.allocated = Some(match self.allocated {
                        None => q,
                        Some(prev) => q.add(prev).ok_or(limit)?,
                    });
                }
            }
        }
        if let Some(reason) = issue {
            return Err(reason.into());
        }
        let (over, left) = match self.allocated {
            Some(sum) => total.difference(sum).ok_or(limit)?,
            None => (false, total),
        };
        if over {
            return Err(format!(
                "{} over the total",
                measure(&left.exact_text(), &row.unit)
            ));
        }
        if remaining {
            if !left.positive() {
                return Err("No amount left for the remaining step.".into());
            }
            self.portions.push(left.value());
            self.remaining = Some(left.portion(1).ok_or(limit)?);
            self.allocated = Some(total);
        } else if left.positive() {
            self.unused = Some(left);
        }
        Ok(())
    }

    pub fn meter_scale(&self) -> f64 {
        self.total.max(self.allocated.map_or(0.0, Quantity::value))
    }

    pub fn allocation_label(&self, row: &RecipeIngredient) -> String {
        let used = if self.issue.is_none() && self.unused.is_none() {
            row.amount.clone()
        } else {
            self.allocated
                .map_or_else(|| "0".into(), Quantity::exact_text)
        };
        format!("{used} / {} allocated", measure(&row.amount, &row.unit))
    }

    /// Use one precision for the checklist and largest-remainder allocation.
    pub(crate) fn display_scale(&self, multiplier: f64) -> Option<DisplayScale> {
        if self.issue.is_some() || multiplier <= 0.0 || multiplier == 1.0 {
            return None;
        }
        let total = self.total * multiplier;
        if total <= 0.0 || !total.is_finite() {
            return None;
        }
        let precision = self
            .portions
            .iter()
            .copied()
            .chain(self.unused.map(Quantity::value))
            .map(|part| display_precision(part * multiplier))
            .fold(display_precision(total), i32::max)
            .max(self.minimum_decimals);
        let factor = 10_f64.powi(precision);
        let units = total * factor;
        if !units.is_finite() || units >= 1.0 / f64::EPSILON {
            return None;
        }
        Some(DisplayScale {
            units: (units + units * f64::EPSILON).round() as u64,
            factor,
        })
    }

    pub fn status(&self, unit: &str) -> String {
        if let Some(reason) = &self.issue {
            reason.clone()
        } else if let Some(left) = self.unused {
            format!("{} left", measure(&left.exact_text(), unit))
        } else {
            "✓ Fully allocated".into()
        }
    }
}

/// Preserve terminating decimals up to the nine places accepted by parse_quantity.
/// For repeating fractions, keep at least three significant digits below
/// one and let largest remainder balance the steps.
fn display_precision(value: f64) -> i32 {
    let minimum = if value > 0.0 && value < 1.0 {
        2 - value.log10().floor() as i32
    } else {
        2
    };
    (minimum..=9)
        .find(|&places| {
            let units = value * 10_f64.powi(places);
            (units - units.round()).abs() <= 4.0 * f64::EPSILON * units
        })
        .unwrap_or(minimum)
}

/// Keep recipe order within each group. Equal portions need distinct step IDs
/// even if their values and ingredient IDs are identical.
fn groups<'a>(
    ordered: &[NumberedStep<'a>],
) -> HashMap<RecipeNodeId, Vec<(RecipeNodeId, &'a StepInput)>> {
    let mut groups = HashMap::<_, Vec<_>>::new();
    for item in ordered {
        for input in &item.step.inputs {
            if let StepInput::Ingredient { id, .. } = input {
                groups.entry(*id).or_default().push((item.step.id, input));
            }
        }
    }
    groups.retain(|_, group| group.iter().any(|(_, input)| input.allocation().is_some()));
    groups
}

pub(crate) fn publish_error(
    ingredients: &[RecipeIngredient],
    steps: &[RecipeStep],
) -> Option<String> {
    let ordered = crate::recipe_flow::numbered_steps(steps);
    let groups = groups(&ordered);
    ingredients.iter().find_map(|row| {
        let links = groups.get(&row.id)?;
        let reason = Split::calculate(row, links.iter().map(|&(_, input)| input)).issue?;
        Some(format!("Check the portions for {}. {reason}", row.name))
    })
}

pub(crate) type IngredientSplits = HashMap<RecipeNodeId, Split>;

pub(crate) fn ingredient_splits(
    ingredients: &[RecipeIngredient],
    steps: &[RecipeStep],
) -> IngredientSplits {
    let ordered = crate::recipe_flow::numbered_steps(steps);
    let groups = groups(&ordered);
    ingredients
        .iter()
        .filter_map(|row| {
            let links = groups.get(&row.id)?;
            Some((
                row.id,
                Split::calculate(row, links.iter().map(|&(_, input)| input)),
            ))
        })
        .collect()
}

pub(crate) struct DisplayScale {
    pub units: u64,
    factor: f64,
}

impl DisplayScale {
    pub fn format(&self, units: u64) -> String {
        (units as f64 / self.factor).to_string()
    }
}

/// Distribute the checklist's integer units by largest remainder.
fn balanced_amounts(
    links: &[(RecipeNodeId, &StepInput)],
    split: &Split,
    multiplier: f64,
) -> Option<Vec<String>> {
    let scale = split.display_scale(multiplier)?;
    let mut left = scale.units;
    let count = links.len() + usize::from(split.unused.is_some());
    let mut amounts = Vec::with_capacity(count);
    let mut order = Vec::with_capacity(count);
    let mut add_share = |amount: f64, automatic: bool| {
        let ideal = amount / split.total * scale.units as f64;
        let whole = ideal.floor() as u64;
        left = left.checked_sub(whole)?;
        order.push((amounts.len(), ideal.fract(), automatic));
        amounts.push(whole);
        Some(())
    };
    for &(_, input) in links {
        let (amount, automatic) = match input.allocation()? {
            Allocation::Amount { value } => (value.as_str(), false),
            Allocation::Remaining => (split.remaining.as_deref()?, true),
        };
        add_share(positive(amount)?.value(), automatic)?;
    }
    // Reserve the unassigned share during rounding, but never label it as a step.
    if let Some(unused) = split.unused {
        add_share(unused.value(), true)?;
    }
    // Stable ties favor fixed amounts, then earlier steps in recipe order.
    order.sort_by(|a, b| b.1.total_cmp(&a.1).then(a.2.cmp(&b.2)));
    for &(index, _, _) in order.get(..usize::try_from(left).ok()?)? {
        amounts[index] += 1;
    }
    amounts.truncate(links.len());
    Some(amounts.into_iter().map(|n| scale.format(n)).collect())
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

/// A shared lookup by (step, ingredient) for the method, diagram, and cooking reader.
pub(crate) fn display_amounts(
    ingredients: &[RecipeIngredient],
    ordered: &[NumberedStep<'_>],
    multiplier: f64,
) -> HashMap<(RecipeNodeId, RecipeNodeId), String> {
    let groups = groups(ordered);
    let mut amounts = HashMap::new();
    for row in ingredients {
        let Some(links) = groups.get(&row.id) else {
            continue;
        };
        let split = Split::calculate(row, links.iter().map(|&(_, link)| link));
        let mut balanced = balanced_amounts(links, &split, multiplier)
            .into_iter()
            .flatten();
        for &(step_id, input) in links {
            if let Some(amount) = balanced
                .next()
                .or_else(|| portion_text(input, Some(&split), multiplier))
            {
                amounts.insert((step_id, row.id), amount);
            }
        }
    }
    amounts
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
    let amounts = display_amounts(ingredients, &ordered, multiplier);
    let scale = if multiplier > 0.0 { multiplier } else { 1.0 };
    let mut labels = Labels::new();
    for item in ordered {
        let parts: Vec<_> = item
            .step
            .inputs
            .iter()
            .filter_map(|input| {
                let note = input.note();
                let amount = amounts.get(&(item.step.id, input.id()));
                if amount.is_none() && note.is_none() {
                    return None;
                }
                let row = ingredients.iter().find(|row| row.id == input.id())?;
                let base = if let Some(amount) = amount {
                    row.display_line(amount)
                } else {
                    let scaled = crate::utils::recipe_scaler::scaled_amount(&row.amount, scale);
                    row.display_line(scaled.as_deref().unwrap_or(&row.amount))
                };
                Some(match note {
                    Some(note) => format!("{base} · {note}"),
                    None => base,
                })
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
            note: None,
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
        assert!(thirds.unused.is_none());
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
    fn allocation_labels_preserve_authored_totals_and_exact_subtotals() {
        let mut food = row("0.225");
        food.unit = "kg".into();
        for last in ["0.1125", "rest"] {
            let full = split(&food, &["0.1125", last]);
            assert_eq!(full.allocation_label(&food), "0.225 / 0.225 kg allocated");
            assert_eq!(full.status("kg"), "✓ Fully allocated");
        }
        let partial = split(&food, &["0.1", "0.0125"]);
        assert_eq!(
            partial.allocation_label(&food),
            "0.1125 / 0.225 kg allocated"
        );
        assert_eq!(partial.status("kg"), "0.1125 kg left");
        let over = split(&food, &["0.225", "0.1125"]);
        assert_eq!(over.allocation_label(&food), "0.3375 / 0.225 kg allocated");
        assert_eq!(over.status("kg"), "0.1125 kg over the total");
        let food = row("1/2");
        assert_eq!(
            split(&food, &["0.25", "rest"]).allocation_label(&food),
            "1/2 / 1/2 g allocated"
        );
    }

    #[test]
    fn incomplete_splits_count_every_valid_fixed_portion() {
        for amounts in [["", "100", "100"], ["100", "?", "100"], ["100", "100", ""]] {
            let result = split(&row("300"), &amounts);
            assert_eq!(result.allocated, positive("200"));
            assert!(result.issue.is_some());
        }
        let invalid = split(&row("300"), &["rest", "", "100"]);
        assert_eq!(invalid.allocated, positive("100"));
        assert!(invalid.remaining.is_none());
        assert!(invalid.issue.is_some());
    }

    fn assert_display(
        food: RecipeIngredient,
        portions: &[&str],
        multiplier: f64,
        expected: &[&str],
    ) {
        let ingredients = [food];
        let steps: Vec<_> = portions
            .iter()
            .map(|value| RecipeStep {
                inputs: vec![portion(&ingredients[0], value)],
                ..Default::default()
            })
            .collect();
        let ordered = crate::recipe_flow::numbered_steps(&steps);
        let written = labels(&ingredients, &steps, multiplier);
        let amounts = display_amounts(&ingredients, &ordered, multiplier);
        assert_eq!(written.len(), expected.len());
        for (step, &expected) in steps.iter().zip(expected) {
            let input = &step.inputs[0];
            let amount = &amounts[&(step.id, input.id())];
            assert_eq!(amount, expected);
            assert_eq!(written[&step.id], ingredients[0].display_line(expected));
            assert_eq!(
                crate::recipe_flow::input_label(
                    input,
                    &ingredients,
                    &ordered,
                    multiplier,
                    Some(amount)
                ),
                written[&step.id]
            );
        }
    }

    #[test]
    fn fixed_and_automatic_thirds_balance_to_the_same_displayed_total() {
        for last in ["1/3", "rest"] {
            let values = ["1/3", "1/3", last];
            assert_display(row("1"), &values, 1.25, &["0.417", "0.417", "0.416"]);
            assert_display(row("1"), &values, 1.0, &["1/3", "1/3", "1/3"]);
        }
        assert_display(
            row("1"),
            &["rest", "1/3", "1/3"],
            1.25,
            &["0.416", "0.417", "0.417"],
        );
    }

    #[test]
    fn halving_grams_and_kilograms_keeps_checklists_and_portions_equivalent() {
        for (unit, total, first, second, expected_total, expected) in [
            ("g", "450", "225", "225", "225", ["112.5", "112.5"]),
            (
                "kg",
                "0.45",
                "0.225",
                "0.225",
                "0.225",
                ["0.1125", "0.1125"],
            ),
            ("g", "250", "200", "50", "125", ["100", "25"]),
            ("kg", "0.25", "0.2", "0.05", "0.125", ["0.1", "0.025"]),
        ] {
            let mut food = row(total);
            food.unit = unit.into();
            for last in [second, "rest"] {
                let parts = [first, last];
                let scale = split(&food, &parts).display_scale(0.5).unwrap();
                assert_eq!(scale.format(scale.units), expected_total);
                assert_display(food.clone(), &parts, 0.5, &expected);
            }
        }
    }

    #[test]
    fn scaling_preserves_small_portions_instead_of_assigning_rounding_errors_to_them() {
        let mut kg = row("1");
        kg.unit = "kg".into();
        for last in ["rest", "0.001"] {
            assert_display(
                kg.clone(),
                &["0.502", "0.497", last],
                2.0,
                &["1.004", "0.994", "0.002"],
            );
        }
        // The smallest portion and total alone would both fit two decimals.
        assert_display(
            row("1"),
            &["0.2", "0.375", "rest"],
            0.5,
            &["0.1", "0.1875", "0.2125"],
        );
        assert_display(kg, &["0.999", "rest"], 2.0, &["1.998", "0.002"]);
        assert_display(row("0.01"), &["0.003", "rest"], 0.5, &["0.0015", "0.0035"]);
    }

    #[test]
    fn partial_splits_do_not_distribute_the_unallocated_amount() {
        assert_display(row("1"), &["0.2", "0.3"], 2.0, &["0.4", "0.6"]);
    }

    #[test]
    fn scaling_partial_splits_reserves_the_unused_share_across_units() {
        for (unit, total, part, multiplier, scaled_total, scaled_part, unused) in [
            ("kg", "0.425", "0.21", 0.5, "0.2125", "0.105", "0.0025"),
            ("g", "425", "210", 0.5, "212.5", "105", "2.5"),
            (
                "kg",
                "0.51",
                "0.16",
                2.0 / 3.0,
                "0.34",
                "0.10667",
                "0.12666",
            ),
            ("g", "510", "160", 2.0 / 3.0, "340", "106.67", "126.66"),
            ("L", "0.51", "0.16", 2.0 / 3.0, "0.34", "0.10667", "0.12666"),
            ("dL", "5.1", "1.6", 2.0 / 3.0, "3.4", "1.0667", "1.2666"),
            ("cL", "51", "16", 2.0 / 3.0, "34", "10.667", "12.666"),
            ("mL", "510", "160", 2.0 / 3.0, "340", "106.67", "126.66"),
            (
                "US tsp",
                "0.51",
                "0.16",
                2.0 / 3.0,
                "0.34",
                "0.107",
                "0.126",
            ),
        ] {
            let mut food = row(total);
            food.unit = unit.into();
            let parts = [part, part];
            let split = split(&food, &parts);
            let scale = split.display_scale(multiplier).unwrap();
            let checklist = scale.format(scale.units);
            assert_eq!(checklist, scaled_total);
            let input = portion(&food, part);
            let links = [
                (RecipeStep::default().id, &input),
                (RecipeStep::default().id, &input),
            ];
            let amounts = balanced_amounts(&links, &split, multiplier).unwrap();
            assert_eq!(amounts, [scaled_part, scaled_part]);
            let used = positive(&amounts[0])
                .unwrap()
                .add(positive(&amounts[1]).unwrap())
                .unwrap();
            assert_eq!(
                positive(&checklist).unwrap().difference(used),
                Some((false, positive(unused).unwrap()))
            );
            assert_display(food, &parts, multiplier, &[scaled_part, scaled_part]);
        }
    }

    #[test]
    fn unused_share_can_win_the_rounding_unit_without_creating_a_step() {
        // Each step gets 0.200166… and the unassigned 0.80066… rounds to 0.801.
        assert_display(row("1"), &["1/6", "1/6"], 1.201, &["0.2", "0.2"]);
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
            crate::recipe_flow::input_label(
                &sub.inputs[0],
                &foods,
                &ordered,
                1.5,
                Some(&display_amounts(&foods, &ordered, 1.5)[&(sub.id, food.id)])
            ),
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
