# NOMS-036 · Step timers and per-step ingredient prep notes

**In progress** · 2026-12-29 · [Roadmap](../README.md) · Builds on [NOMS-019](NOMS-019-visual-recipe-flow.md)

## Problem

Structured recipe steps already link ingredients, divided portions, and earlier
steps, yet two practical cooking details still lived only in free-form prose:

1. **Step timers:** Authors write durations like "Bake 15–20 minutes" or "Simmer
   5 min" in step text, but readers had no built-in way to start, track, pause,
   or extend step countdowns while switching between the recipe, cooking mode,
   and other pages.
2. **Per-step ingredient prep notes:** When an ingredient is used in different
   states across steps (for example, melted butter for the crust and softened
   butter for the filling), putting the prep note on the main ingredient row
   muddles the shopping list and checklist.

## Design

### Step timers (`RecipeStep.timers`)

- Optional `timers: Vec<StepTimer>` on `RecipeStep` (up to 5 per step), stored
  in integer seconds and never scaled when serving counts change.
- Each `StepTimer` stores `id: RecipeNodeId`, `duration_seconds: u32`,
  `max_duration_seconds: Option<u32>` (for min–max ranges), and optional
  `label: String` (max 80 chars).
- Publish validation requires positive durations (`1..=86_400` seconds, 24h cap)
  and `max_duration_seconds > duration_seconds` when present; drafts allow
  in-progress rows.
- Both recipe editors offer **+ Add timer** plus one-click suggestion chips
  (`+ Add 15–20 min timer`) whenever step text mentions an unadded duration.
- On published recipes (written method, Visual flow, and cooking mode), steps
  with zero structured timers fall back to runtime text detection so existing
  recipes get tappable timers immediately with no data backfill.
- Range timers use a two-stage countdown: hitting the minimum fires a
  **Check now** alert and continues counting the remaining window until the
  maximum fires the final **Done** alert.
- Active timers live in an app-wide context keyed by
  `(recipe_id, step_id, timer_id)`, persisted in `localStorage` by target epoch
  timestamp, with Pause/Resume, `+1 min`, Reset, Dismiss, Mute, Web Audio chime,
  visual alert banner, and optional browser Notification opt-in. The timer bar
  mounts in both `AppLayout` and inside the top-layer `CookingReader` modal.

### Per-step ingredient prep notes (`StepInput::Ingredient.note`)

- Optional `note: Option<String>` (trimmed, non-blank, max 120 chars) on any
  linked ingredient (divided or single-use).
- Editable via a compact **Step note** input in both the step input picker and
  the **Edit split** drawer.
- Displayed consistently as `75 g Butter · melted` on editor chips, written
  method portions, Visual flow tiles/focus, cooking mode inputs, version diffs,
  draft merge review, and offline HTML export, while leaving the main ingredient
  checklist unchanged.

### Portability and schema

- Keeps canonical JSON `noms.recipe.snapshot.v4` using optional fields omitted
  when empty or `None`.
- Requires no database migration or production backfill; ParadeDB step-text
  search indexes (`$.**.text`) remain unaffected.

## Verification and acceptance

- Unit and SSR tests cover duration parsing/formatting, validation, JSON v4
  round-trips, version diffing, draft merge preview, offline HTML export,
  editor timer/note authoring, two-stage countdown state transitions,
  `localStorage` serialization, reader/flow/cooking-mode rendering, and How-to
  guide contracts.
- Browser regression script: `scripts/tests/test-step-timers-browser.py`.
- Live local-stack browser and physical-device audio/notification acceptance
  checks remain open until executed against a running local or staging server.
