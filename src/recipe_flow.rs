//! Input order is independent of instruction nesting. Preorder is the same
//! order used by the editor and cooking reader.
use crate::types::{RecipeIngredient, RecipeStep, StepInput};
use std::collections::HashSet;

pub(crate) fn ordered_steps(steps: &[RecipeStep]) -> Vec<&RecipeStep> {
    let mut result = Vec::new();
    let mut stack: Vec<_> = steps.iter().rev().collect();
    while let Some(step) = stack.pop() {
        result.push(step);
        stack.extend(step.sub_steps.iter().rev());
    }
    result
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
        available.insert(StepInput::Ingredient(ingredient.id));
    }
    for step in ordered_steps(steps) {
        let mut seen = HashSet::new();
        if step.id.0.is_nil()
            || !ids.insert(step.id)
            || step.inputs.len() > available.len()
            || step
                .inputs
                .iter()
                .any(|item| !available.contains(item) || !seen.insert(*item))
        {
            return false;
        }
        available.insert(StepInput::Step(step.id));
    }
    true
}

/// CSS grid coordinates are one-based. A repeated preparation appears as a
/// cross-reference instead of recursively copying its entire branch.
#[derive(Debug, PartialEq)]
pub(crate) struct Cell {
    pub input: StepInput,
    pub row: usize,
    pub span: usize,
    pub column: usize,
    pub columns: usize,
    pub reference: bool,
}

#[derive(Default)]
struct Layout<'a> {
    steps: std::collections::HashMap<crate::types::RecipeNodeId, &'a RecipeStep>,
    expanded: HashSet<StepInput>,
    cells: Vec<Cell>,
    rows: usize,
}

impl Layout<'_> {
    /// Return the index of this branch’s output cell.
    fn place(&mut self, input: StepInput) -> usize {
        let row = self.rows + 1;
        let reference = !self.expanded.insert(input);
        let mut column = 1;
        if let StepInput::Step(id) = input {
            column = 2;
            if !reference {
                let step = self.steps[&id];
                let mut children = Vec::with_capacity(step.inputs.len());
                for child in &step.inputs {
                    let index = self.place(*child);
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
    let ordered = ordered_steps(steps);
    let used: HashSet<_> = ordered
        .iter()
        .flat_map(|s| s.inputs.iter().copied())
        .collect();
    // Bound the diagram independently of recipe size. The complete written
    // method remains available even for unusually dense graphs.
    if used.is_empty() || ordered.iter().map(|s| s.inputs.len()).sum::<usize>() > 600 {
        return Vec::new();
    }
    let mut grid = Layout::default();
    grid.steps.extend(ordered.iter().map(|&s| (s.id, s)));
    for step in ordered {
        let output = StepInput::Step(step.id);
        if !used.contains(&output) {
            grid.place(output);
        }
    }
    grid.cells
}

#[cfg(test)]
mod tests {
    use super::*;
    use StepInput::{Ingredient, Step};
    fn step(inputs: &[StepInput]) -> RecipeStep {
        RecipeStep {
            inputs: inputs.to_vec(),
            ..Default::default()
        }
    }

    #[test]
    fn cheesecake_merges_independent_branches_without_changing_recipe_order() {
        let rows: Vec<_> = (0..5).map(|_| RecipeIngredient::default()).collect();
        let food = |i: usize| Ingredient(rows[i].id);
        let crust = step(&[food(3), food(4)]);
        let filling = step(&[food(0), food(1)]);
        let mix = step(&[Step(filling.id), food(2)]);
        let pour = step(&[Step(mix.id), Step(crust.id)]);
        let bake = step(&[Step(pour.id)]);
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
            let cell = cells.iter().find(|c| c.input == Step(steps[i].id)).unwrap();
            assert_eq!((cell.row, cell.span, cell.column), (row, span, column));
        }
    }

    #[test]
    fn a_linear_method_uses_one_row_and_dense_methods_fall_back_to_text() {
        let rows = vec![RecipeIngredient::default()];
        let mut input = Ingredient(rows[0].id);
        let chain: Vec<_> = (0..200)
            .map(|_| {
                let next = step(&[input]);
                input = Step(next.id);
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
                inputs.push(Step(next.id));
                next
            })
            .collect();
        assert!(valid_inputs(&[], &dense));
        assert!(layout(&[], &dense).is_empty());
    }

    #[test]
    fn shared_sauce_and_multiple_finishes_are_bounded() {
        let sauce = step(&[]);
        let pasta = step(&[Step(sauce.id)]);
        let garnish = step(&[Step(sauce.id)]);
        let cells = layout(&[], &[sauce, pasta, garnish]);
        assert_eq!(cells.len(), 4);
        assert_eq!(cells.iter().filter(|cell| cell.reference).count(), 1);
        assert!(layout(&[], &[step(&[])]).is_empty());
    }

    #[test]
    fn nested_steps_require_unique_typed_inputs_in_preorder() {
        let flour = RecipeIngredient::default();
        let mut mix = step(&[Ingredient(flour.id)]);
        mix.sub_steps.push(step(&[Step(mix.id)]));
        let check =
            |s: &RecipeStep| valid_inputs(std::slice::from_ref(&flour), std::slice::from_ref(s));
        assert!(check(&mix));
        let child = mix.sub_steps[0].id;
        for bad in [
            Step(mix.id),
            Step(child),
            Step(flour.id),
            Ingredient(mix.id),
            Ingredient(Default::default()),
            Ingredient(flour.id),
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
