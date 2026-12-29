//! Input order is independent of instruction nesting. Preorder is the same
//! order used by the editor and cooking reader.
use crate::types::{RecipeIngredient, RecipeStep, StepInput};
use std::collections::HashSet;

fn steps_with_depth(steps: &[RecipeStep]) -> impl Iterator<Item = (&RecipeStep, usize)> {
    let mut stack: Vec<_> = steps.iter().rev().map(|step| (step, 0)).collect();
    std::iter::from_fn(move || {
        let (step, depth) = stack.pop()?;
        stack.extend(step.sub_steps.iter().rev().map(|child| (child, depth + 1)));
        Some((step, depth))
    })
}

pub(crate) struct NumberedStep<'a> {
    pub step: &'a RecipeStep,
    pub label: String,
    pub depth: usize,
}

impl NumberedStep<'_> {
    pub fn progress(&self, position: usize, count: usize) -> String {
        let ordinal = position + 1;
        if self.label == ordinal.to_string() {
            format!("Step {ordinal} of {count}")
        } else {
            format!("Step {} · {ordinal} of {count}", self.label)
        }
    }
}

/// Both the editor's flat rows and a saved tree advance in preorder.
#[derive(Default)]
pub(crate) struct StepNumbering(Vec<usize>);

impl StepNumbering {
    pub fn advance(&mut self, depth: usize) -> String {
        if depth < self.0.len() {
            self.0.truncate(depth + 1);
            self.0[depth] += 1;
        } else {
            self.0.push(0);
        }
        build_step_label(&self.0)
    }
}

pub(crate) fn numbered_steps(steps: &[RecipeStep]) -> Vec<NumberedStep<'_>> {
    let mut numbering = StepNumbering::default();
    steps_with_depth(steps)
        .map(|(step, depth)| NumberedStep {
            step,
            depth,
            label: numbering.advance(depth),
        })
        .collect()
}

/// Roman numeral for a given 1-based index (up to 10).
fn roman_numeral(n: usize) -> String {
    match n {
        1 => "i".to_string(),
        2 => "ii".to_string(),
        3 => "iii".to_string(),
        4 => "iv".to_string(),
        5 => "v".to_string(),
        6 => "vi".to_string(),
        7 => "vii".to_string(),
        8 => "viii".to_string(),
        9 => "ix".to_string(),
        10 => "x".to_string(),
        _ => n.to_string(),
    }
}

/// Build a hierarchical step label.
/// For example, 1, 1-a, 1-a-i and 2.
pub(crate) fn build_step_label(path: &[usize]) -> String {
    if path.is_empty() {
        return String::new();
    }
    let mut parts: Vec<String> = Vec::new();
    for (i, &idx) in path.iter().enumerate() {
        match i {
            0 => parts.push(format!("{}", idx + 1)),
            1 => {
                let mut n = idx + 1;
                let mut suffix = String::new();
                while n > 0 {
                    n -= 1;
                    suffix.insert(0, char::from(b'a' + (n % 26) as u8));
                    n /= 26;
                }
                parts.push(suffix);
            }
            _ => parts.push(roman_numeral(idx + 1)),
        }
    }
    parts.join("-")
}

/// Equal quantities can behave differently when a later edit changes the total.
pub(crate) fn comparison_input_label(
    input: &StepInput,
    ingredients: &[RecipeIngredient],
    steps: &[NumberedStep<'_>],
) -> String {
    let split = if matches!(
        input.allocation(),
        Some(crate::types::Allocation::Remaining)
    ) {
        ingredients
            .iter()
            .find(|row| row.id == input.id())
            .map(|row| {
                crate::portions::Split::calculate(
                    row,
                    steps
                        .iter()
                        .flat_map(|s| &s.step.inputs)
                        .filter(|link| link.id() == row.id),
                )
            })
    } else {
        None
    };
    let amount = crate::portions::portion_text(input, split.as_ref(), 1.0);
    let label = input_label(input, ingredients, steps, 1.0, amount.as_deref());
    match input.allocation() {
        Some(crate::types::Allocation::Amount { .. }) => format!("{label} (fixed)"),
        Some(crate::types::Allocation::Remaining) => format!("{label} (remaining)"),
        None => label,
    }
}

pub(crate) fn input_label(
    input: &StepInput,
    ingredients: &[RecipeIngredient],
    steps: &[NumberedStep<'_>],
    multiplier: f64,
    portion: Option<&str>,
) -> String {
    match input {
        StepInput::Ingredient { id, .. } => ingredients
            .iter()
            .find(|row| row.id == *id)
            .map(|row| {
                let base = if let Some(amount) = portion {
                    row.display_line(amount)
                } else {
                    let amount = crate::utils::recipe_scaler::scaled_amount(
                        &row.amount,
                        if multiplier > 0.0 { multiplier } else { 1.0 },
                    );
                    row.display_line(amount.as_deref().unwrap_or(&row.amount))
                };
                match input.note() {
                    Some(note) => format!("{base} · {note}"),
                    None => base,
                }
            })
            .unwrap_or_default(),
        StepInput::Step { id } => steps
            .iter()
            .find(|item| item.step.id == *id)
            .map(|item| format!("Step {} · {}", item.label, item.step.text))
            .unwrap_or_default(),
    }
}

/// Only already-visited steps are available, ruling out self-links and cycles
/// without traversing untrusted references. Substitutes are choices for a row,
/// never separate inputs.
pub(crate) fn valid_inputs(ingredients: &[RecipeIngredient], steps: &[RecipeStep]) -> bool {
    let mut ids = HashSet::new();
    let mut available = HashSet::new();
    for ingredient in ingredients {
        for row in std::iter::once(ingredient).chain(&ingredient.substitutes) {
            if row.id.0.is_nil() || !ids.insert(row.id) {
                return false;
            }
        }
        available.insert((ingredient.id, false));
    }
    for (step, _) in steps_with_depth(steps) {
        let mut seen = HashSet::new();
        if step.id.0.is_nil()
            || !ids.insert(step.id)
            || step.inputs.len() > available.len()
            || step.inputs.iter().any(|item| {
                !available.contains(&(item.id(), matches!(item, StepInput::Step { .. })))
                    || !seen.insert(item.id())
            })
        {
            return false;
        }
        available.insert((step.id, true));
    }
    true
}

/// CSS grid coordinates are one-based. A repeated preparation appears as a
/// cross-reference instead of recursively copying its entire branch.
#[derive(Debug, PartialEq)]
pub(crate) struct Cell {
    pub input: StepInput,
    pub consumer: Option<crate::types::RecipeNodeId>,
    pub row: usize,
    pub span: usize,
    pub column: usize,
    pub columns: usize,
    pub reference: bool,
}

#[derive(Default)]
struct Layout<'a> {
    steps: std::collections::HashMap<crate::types::RecipeNodeId, &'a RecipeStep>,
    expanded: HashSet<crate::types::RecipeNodeId>,
    cells: Vec<Cell>,
    rows: usize,
}

impl Layout<'_> {
    /// Return the index of this branch’s output cell.
    fn place(&mut self, input: StepInput, consumer: Option<crate::types::RecipeNodeId>) -> usize {
        let row = self.rows + 1;
        let reference = !self.expanded.insert(input.id());
        let mut column = 1;
        if let StepInput::Step { id } = input {
            column = 2;
            if !reference {
                let step = self.steps[&id];
                let mut children = Vec::with_capacity(step.inputs.len());
                for child in &step.inputs {
                    let index = self.place(child.clone(), Some(id));
                    column = column.max(self.cells[index].column + 1);
                    children.push(index);
                }
                // Stretch shorter branches up to the step that uses them.
                for index in children {
                    let cell = &mut self.cells[index];
                    cell.columns = column - cell.column;
                }
            }
        }
        self.rows = self.rows.max(row);
        self.cells.push(Cell {
            input,
            consumer,
            row,
            span: self.rows + 1 - row,
            column,
            columns: 1,
            reference,
        });
        self.cells.len() - 1
    }
}

/// Work backwards from each terminal step to keep all of its ingredients
/// contiguous, even when the grocery list was written in another order.
pub(crate) fn layout(ingredients: &[RecipeIngredient], steps: &[RecipeStep]) -> Vec<Cell> {
    if !valid_inputs(ingredients, steps) {
        return Vec::new();
    }
    let ordered: Vec<_> = steps_with_depth(steps).map(|(step, _)| step).collect();
    let used: HashSet<_> = ordered
        .iter()
        .flat_map(|s| s.inputs.iter().map(StepInput::id))
        .collect();
    // Bound the diagram independently of recipe size. The complete written
    // method remains available even for unusually dense graphs.
    if used.is_empty() || ordered.iter().map(|s| s.inputs.len()).sum::<usize>() > 600 {
        return Vec::new();
    }
    let mut grid = Layout::default();
    grid.steps.extend(ordered.iter().map(|&s| (s.id, s)));
    for step in ordered {
        let output = StepInput::step(step.id);
        if !used.contains(&output.id()) {
            grid.place(output, None);
        }
    }
    grid.cells
}

#[cfg(test)]
mod tests {
    use super::*;
    fn step(inputs: &[StepInput]) -> RecipeStep {
        RecipeStep {
            inputs: inputs.to_vec(),
            ..Default::default()
        }
    }

    #[test]
    fn cheesecake_merges_independent_branches_without_changing_recipe_order() {
        let rows: Vec<_> = (0..5).map(|_| RecipeIngredient::default()).collect();
        let food = |i: usize| StepInput::ingredient(rows[i].id);
        let crust = step(&[food(3), food(4)]);
        let filling = step(&[food(0), food(1)]);
        let mix = step(&[StepInput::step(filling.id), food(2)]);
        let pour = step(&[StepInput::step(mix.id), StepInput::step(crust.id)]);
        let bake = step(&[StepInput::step(pour.id)]);
        let steps = [crust, filling, mix, pour, bake];
        let cells = layout(&rows, &steps);
        assert_eq!(cells, layout(&rows, &steps));
        assert_eq!(cells.len(), 10);
        for r in 1..=5 {
            for c in 1..=5 {
                let covering = cells.iter().filter(|cell| {
                    (cell.row..cell.row + cell.span).contains(&r)
                        && (cell.column..cell.column + cell.columns).contains(&c)
                });
                assert_eq!(covering.count(), 1, "row {r}, column {c}");
            }
        }
        for (i, row, span, column) in [
            (0, 4, 2, 2),
            (1, 1, 2, 2),
            (2, 1, 3, 3),
            (3, 1, 5, 4),
            (4, 1, 5, 5),
        ] {
            let cell = cells
                .iter()
                .find(|c| c.input == StepInput::step(steps[i].id))
                .unwrap();
            assert_eq!((cell.row, cell.span, cell.column), (row, span, column));
        }
    }

    #[test]
    fn a_linear_method_uses_one_row_and_dense_methods_fall_back_to_text() {
        let rows = vec![RecipeIngredient::default()];
        let mut input = StepInput::ingredient(rows[0].id);
        let chain: Vec<_> = (0..200)
            .map(|_| {
                let next = step(std::slice::from_ref(&input));
                input = StepInput::step(next.id);
                next
            })
            .collect();
        let cells = layout(&rows, &chain);
        assert_eq!(cells.len(), 201);
        assert!(cells
            .iter()
            .enumerate()
            .all(|(index, cell)| cell.row == 1 && cell.column == index + 1));
        let mut inputs = vec![];
        let dense: Vec<_> = (0..36)
            .map(|_| {
                let next = step(&inputs);
                inputs.push(StepInput::step(next.id));
                next
            })
            .collect();
        assert!(valid_inputs(&[], &dense));
        assert!(layout(&[], &dense).is_empty());
    }

    #[test]
    fn shared_sauce_and_multiple_finishes_are_bounded() {
        let sauce = step(&[]);
        let pasta = step(&[StepInput::step(sauce.id)]);
        let garnish = step(&[StepInput::step(sauce.id)]);
        let cells = layout(&[], &[sauce, pasta, garnish]);
        assert_eq!(cells.len(), 4);
        assert_eq!(cells.iter().filter(|cell| cell.reference).count(), 1);
        assert!(layout(&[], &[step(&[])]).is_empty());
    }

    #[test]
    fn references_keep_the_written_step_number_across_branches() {
        let mut parent = step(&[]);
        let mut child = step(&[StepInput::step(parent.id)]);
        child.text = "Fold".into();
        let source = StepInput::step(child.id);
        child.sub_steps.push(step(std::slice::from_ref(&source)));
        parent.sub_steps = vec![child, step(&[])];
        let steps = [parent, step(std::slice::from_ref(&source))];
        let ordered = numbered_steps(&steps);
        assert_eq!(
            ordered
                .iter()
                .map(|row| row.label.as_str())
                .collect::<Vec<_>>(),
            ["1", "1-a", "1-a-i", "1-b", "2"]
        );
        assert_eq!(
            input_label(&source, &[], &ordered, 1.0, None),
            "Step 1-a · Fold"
        );
        assert_eq!(ordered[4].progress(4, ordered.len()), "Step 2 · 5 of 5");
        assert_eq!(build_step_label(&[0, 26]), "1-aa");
    }

    #[test]
    fn nested_steps_require_unique_typed_inputs_in_preorder() {
        let flour = RecipeIngredient::default();
        let mut mix = step(&[StepInput::ingredient(flour.id)]);
        mix.sub_steps.push(step(&[StepInput::step(mix.id)]));
        let check =
            |s: &RecipeStep| valid_inputs(std::slice::from_ref(&flour), std::slice::from_ref(s));
        assert!(check(&mix));
        let child = mix.sub_steps[0].id;
        for bad in [
            StepInput::step(mix.id),
            StepInput::step(child),
            StepInput::step(flour.id),
            StepInput::ingredient(mix.id),
            StepInput::ingredient(Default::default()),
            StepInput::ingredient(flour.id),
        ] {
            let mut invalid = mix.clone();
            invalid.inputs.push(bad);
            assert!(!check(&invalid));
        }
        mix.sub_steps[0].id = flour.id;
        assert!(!check(&mix));
        assert!(!valid_inputs(&[flour.clone(), flour], &[]));
    }
}
