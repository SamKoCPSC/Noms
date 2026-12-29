# NOMS-019 · Visual recipe flow

**Done** · 2026-12-29 · [Roadmap](../README.md)

## The cooking problem

A cheesecake has two preparations. Cracker crumbs, butter and some of the sugar
become a crust. Cream cheese and the remaining sugar become a filling, then
sour cream, vanilla and eggs join it. A reader should see where the
filling meets the crust, even when the method describes the two preparations
several steps apart.

The author writes a normal method and selects **+ Add input** on a step.
Each step produces one implicit result. Its text describes that result in
context. The author never needs to draw a diagram, name an output or provide
a duration. A recipe can have a partially linked method or no links at all.

## Storage and validation

Ingredients and steps receive recipe-local UUIDs on creation. The same row
retains its ID through edits, moves, autosaves, publishing, version history,
forks and portable copies. A vocabulary suggestion can change independently.
IDs carry no permissions. All resolution happens inside one recipe snapshot.

An example step consumes the result of an earlier step and an ingredient.

```json
{
  "id": "1313d12a-b688-45c0-b3a0-fc87df24ae91",
  "text": "Fold in the sour cream.",
  "inputs": [
    {"type": "step", "id": "a8ea56ec-22ae-468d-8051-4b0735894698"},
    {"type": "ingredient", "id": "ad666a12-9bd2-4ae0-a08a-70ce179585a9"}
  ],
  "sub_steps": []
}
```

- The method uses preorder, visiting a parent before its children. Nesting
  groups instructions and creates no dependency by itself.
- Each input must refer to a primary ingredient or an earlier step. This
  prevents forward references and cycles. Reject nil or duplicate node IDs,
  unknown or mistyped references and repeated inputs on the same step.
  Substitutes belong to their primary row.
- Dropping a row removes its direct references. Removing a parent promotes
  children. Moves and outdents cannot reverse a dependency. When a merge
  combines incompatible lists, the author must choose compatible versions.
- The API, draft payloads, immutable snapshots and existing JSONB columns
  carry these fields directly. No new tables or data backfill are planned.
  Only newly created rows receive IDs. Missing IDs on ingredients, substitutes,
  steps or nested steps cause deserialization to fail. Empty input lists can
  be omitted. Blank ingredient placeholders remain excluded.
- Recipe imports and exports use [canonical JSON v4](../spikes/NOMS-016-json-portability-v4.md).
  The collection envelope stays at v1 and requires v4 for every embedded recipe.
  Version comparisons identify changed links by ID and display the corresponding
  ingredient or numbered step from each snapshot. An ingredient quantity change
  alone leaves its links unchanged.
- Recipe search indexes authored ingredient and substitute fields. UUIDs in
  ingredient and step references must never match search terms.

## Divided ingredients

[PR #220](https://github.com/SamKoCPSC/Noms/pull/220) added optional portions
to ingredient inputs. Enter the ingredient once. Each linked step can take
a fixed positive amount in the ingredient’s unit. One step can take the
remaining amount automatically. The checklist and shopping list still use
the recipe total.

When a split is active, each linked step needs a portion before publishing.
A partial split can leave some of the ingredient unused. Fixed portions
cannot exceed the total, and a remaining portion must be positive. The
editor shows the amount left or the excess. Removing a split keeps the links.

The written method, diagram and mobile cooking view use the same scaled
portions. Rounding accounts for any unassigned amount without adding it to
a step. The illustrated walkthrough starts at `/how-to#divided-ingredients`.

## Rendering prototype

1. Flatten the method in reading order. Find steps whose results are never
   consumed. Process these final steps in written order.
2. Visit each preparation's inputs in selected order. Allocate one row per
   leaf. The first column holds ingredients. A preparation occupies the next
   column after its furthest input and spans the rows of all its branches.
   Shorter branches stretch horizontally to meet their consuming step.
3. A repeated result points back to its step instead of duplicating a subtree.
   Linking an ingredient more than once leaves its quantity unchanged until
   the author divides it. Each divided input shows its own portion.
4. Cells are HTML buttons in a scrollable CSS grid. Selecting a step exposes
   the complete instruction, photos and current scaled inputs. Keep the
   numbered method for printing and for anyone who prefers reading a list.
   Unlinked steps remain independent. The ingredient checklist always
   contains the full list, including unlinked ingredients.
5. Bound the diagram to 600 references during prototyping. Above that count,
   or with no links, keep the written method. Revisit the limit after profiling
   on small devices. Build the grid in linear time in the number of nodes and
   links, visiting each preparation once. No layout coordinates are persisted.

## Contextual help

The Method heading explains why linking steps is useful. The information
buttons beside the heading and each input picker open the same guide. The
guide uses the shared `HelpDialog` component and the reader’s interactive
diagram with a separate three-step cheesecake example. Selecting an example
step never changes the draft. Dismissing help returns focus to the button
that opened it and preserves the current input search.

## Cheesecake walkthrough

Create an eight-serving recipe with the seven ingredients below. Enter
sugar once at 200 g. Add these inputs in order. A step number refers to the
preparation made in that step.

| Step | Instruction | Inputs |
| --- | --- | --- |
| 1 | Mix the crumbs, butter and sugar. Press into the pan. | 180 g cracker crumbs, 75 g butter, 40 g sugar |
| 2 | Beat the cream cheese and sugar until smooth. | 900 g cream cheese, remaining 160 g sugar |
| 3 | Blend in the sour cream and vanilla. | Step 2, 180 g sour cream, 10 g vanilla |
| 4 | Beat in the eggs one at a time. | Step 3, 200 g eggs |
| 5 | Pour the filling over the crust. | Step 4, step 1 |
| 6 | Bake at 160°C for 60 minutes. | Step 5 |

With sugar linked to both steps, choose **Split evenly across 2 steps** in
the step 1 input picker. Change step 1 to 40 g. Under **Ingredients**, open
**Edit split** for sugar and choose **Use remaining** for step 2. Verify the
40 g and 160 g portions, then choose **Done**.

Reload the saved draft and check that the 13 inputs remain. Publish the
recipe and open **Visual flow** under **Method**. The crust and filling should
meet at step 5. Selecting step 3 should highlight step 2, sour cream and
vanilla. Change the serving count to nine. Verify 45 g sugar in step 1,
180 g sugar in step 2 and a single 225 g sugar entry in the checklist.
The diagram and step 3 in cooking mode should both show 202.5 g sour cream
and 11.25 g vanilla.

## Delivery and acceptance

| Phase | Acceptance |
| --- | --- |
| 1. Model | Validate drafts and publications. Round-trip a linked nested recipe, including through a collection. Test broken links, duplicate identities and merges. |
| 2. Authoring | Search ingredients and earlier steps in both editors. Check removal, reordering, autosave, reload and publication. |
| 3. Layout | Check a simple chain, separate crust and filling, shared sauce, unlinked steps and dense graphs. Verify stable cell positions. |
| 4. Reader | Exercise preview, published and historical views. Check scaling, full instructions, photographs and horizontal scrolling. |
| 5. Cooking | Show only the current step’s linked inputs alongside the existing full checklist. Check navigation and serving changes on mobile. |
| 6. Release | Verify fork and version restore, keyboard and screen reader use, dark theme, print, 320 px phones, real device scrolling and performance. Add illustrated How-to guidance. |

## Closeout

Delivered across PR #208 (recipe-local IDs, linked inputs, flow diagram, and
cooking mode), PR #216 (contextual help and inline cheesecake example), PR #220
(divided ingredients and balanced scaling), PR #228 (illustrated How-to
walkthrough), and PR #231 (editorial pass across the How-to guide).
Physical-device and assistive-technology release checks follow the same
convention as [NOMS-022](../issues/NOMS-022-mobile-responsive-design.md).

Step timers and per-step ingredient prep notes continue in
[NOMS-036](NOMS-036-step-timers-and-prep-notes.md). Scheduling, attention
levels, equipment constraints and a serve-at timeline remain future work.
Horizontal distance in this diagram indicates dependency order and carries no
time estimate.
