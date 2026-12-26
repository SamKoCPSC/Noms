# NOMS-030: Weekly meal planning

**Status:** 🟡 In Progress

**Related:** [Kitchen and grocery lists](../implementation-plans/NOMS-018-pantry-meal-planner-grocery-list.md), [Per-account ingredient stores and prices](NOMS-035-ingredient-stores-and-prices.md)

Plan what to cook across a week in Kitchen and generate an independent shopping list from any slice of that week.

## Approved v1 scope

### Workspace and calendar navigation
- Add a private **Meal plan** tab in Kitchen (`/kitchen/meal-plan`) alongside **Pantry** and **Grocery lists**.
- Support **Week**, **Month**, **Quarter (3 months)**, and **Year (12 months)** views with URL-addressable navigation (`/kitchen/meal-plan?week=YYYY-MM-DD` or `?view=month|quarter|year&date=YYYY-MM-DD`), **Prev / This period / Next** controls and a date picker jump.
- Render a 7-day grid on desktop and stacked day cards on mobile in Week view, a full Mon–Sun calendar grid with cross-date drag-and-drop and inline meal pills in Month view, and interactive mini-calendars with meal-density indicators that zoom into Month or Week in Quarter and Year views.

### Slots, servings and recipe versions
- Organize each day into customizable per-account meal slots (lazily seeded with **Breakfast**, **Lunch**, **Dinner**, **Snack**, up to 10 active slots; users can add, rename, reorder and remove slots, with soft-archiving for removed slots that still have historical entries), allowing multiple meals per slot.
- Let users add accessible recipes (own, public or unlisted), adjust servings per meal, move or reorder meals across days and slots, duplicate a meal, and remove entries.
- For recipes without a base serving count, let each meal use an adjustable batch count (default `1×`) so repeated meals scale cleanly in grocery generation.
- Pin each entry to `(recipe_id, version_number)` at the time it is planned, along with a lightweight snapshot (`recipe_title`, `base_servings`) and no cascading foreign key to `recipes`.
  - When a newer version of an accessible recipe exists, offer a manual **Update to vN** action on the entry.
  - When a recipe is later deleted or made private by its author, display the saved title snapshot with an **Unavailable** badge (removable) and skip it with a clear notice during grocery generation and week copying.

### Moving, copying and quick-add
- Provide accessible **Move** and **Duplicate** controls (day and slot picker plus up/down reorder within a slot) that work on keyboard and mobile, complemented by desktop drag-and-drop between day/slot cells and across dates in Month view.
- Let users **Copy week** from any source week (defaulting to the previous week) into the current week: append alongside any existing meals, preserve pinned versions, map archived slots to the first active slot and skip now-unavailable recipes with a summary notice.
- Add a compact **Add to meal plan** modal in the toolbar of recipe detail pages (inheriting the active scaler servings when scaled) and on recipe version detail pages (pre-pinning that version).

### Grocery list generation
- Provide a **Generate grocery list** modal with **Mon–Sun** day-toggle chips and quick presets (**Full week**, **Mon–Wed**, **Thu–Sun**) in Week view, plus a custom **start–end date range** picker (up to 90 days) accessible from Month, Quarter, Year, and Week views.
- Hand off to the existing grocery list builder (`/kitchen/grocery-lists/new/from-meal-plan/:week` or `/kitchen/grocery-lists/new/from-meal-plan-range?start=&end=`) pre-populated with the planned meals so pantry selection, missing-only mode, optional-ingredient exclusion, authored substitute swaps and independent list snapshots all work identically.
- Combine repeated occurrences of the same `(recipe_id, version_number)` in the selected days into one source with summed servings (or summed batch count for unscaled recipes), while keeping different versions of the same recipe as separate sources.

## Out of scope for v1

- Per-account ingredient store and price tracking (tracked separately in [NOMS-035](NOMS-035-ingredient-stores-and-prices.md)).
- Free-text non-recipe notes, linked leftovers, reusable week templates and per-meal pantry readiness badges.

## Milestones

- [x] Add `meal_plan_slots` and `meal_plan_entries` schema (with explicitly named constraints), test fragment and owner-scoped database persistence.
- [x] Extend grocery source preview and selection to support pinned `version_number` and unscaled `batch_count`.
- [x] Build the `/kitchen/meal-plan` workspace with ISO week navigation, customizable meal slots, move/duplicate/reorder controls, desktop drag-and-drop and Copy Week.
- [x] Add **Add to meal plan** modals on recipe detail and recipe version detail pages.
- [x] Wire the day-range **Generate grocery list** popover into the grocery builder and verify end-to-end in tests and Chromium.

See the [implementation plan](../implementation-plans/NOMS-030-weekly-meal-planning.md) for schema details, contracts and verification checks.

## Acceptance

- A signed-in user can navigate weeks via URL, Prev/This week/Next and the date picker, reload a saved week and keep all entries, custom slots, order, pinned versions and serving/batch counts intact.
- When a recipe is edited after being planned, the planned meal remains on its pinned version and shows an **Update to vN** action; manually updating refreshes its pinned version and metadata.
- When a planned recipe is deleted or made private, the plan renders its snapshot title with an **Unavailable** badge and skips it with a notice when generating a grocery list or copying the week.
- Generating a grocery list for a full week or a chosen subset of days sums repeated occurrences of the same `(recipe_id, version_number)` (by servings or batch count), keeps different versions separate, honors pantry/missing-only/optional/swap settings and saves an independent copy unaffected by later plan edits.
- Copying a week appends to non-empty target weeks, preserves pinned versions and skips unavailable recipes with a summary.
- Adding a recipe from its detail page (including a scaled view) or from a historical version page creates the expected pinned entry in the chosen week, day and slot.
