# NOMS-035: Per-account ingredient stores and prices

**Status:** ⚪ Backlog

**Related:** [Kitchen and grocery lists](../implementation-plans/NOMS-018-pantry-meal-planner-grocery-list.md), [Weekly meal planning](NOMS-030-weekly-meal-planning.md)

Remember where a cook buys each ingredient and what it typically costs so grocery lists can pre-fill preferred stores, item prices and estimated trip totals.

## Proposed direction

- Maintain a private, per-account store and price catalog keyed by canonical ingredient identity (vocabulary ID or normalized ingredient name) with optional store name, package/unit price and currency/notes.
- Automatically pre-fill preferred store and estimated price when generating or editing grocery lists, while letting users override values on an individual shopping list (and optionally save updated prices back to their catalog).
- Group or filter grocery list items by store and display per-store and overall estimated trip totals.

## Open questions before Ready

- Define how unit conversions or package sizes (e.g., buying a 5 lb bag vs. needing 2 cups) map to estimated item prices so totals stay helpful without requiring complex inventory math.
- Decide whether stores are free-text labels or a lightweight per-account store list with optional aisle/section ordering.
- Define quota limits, deletion behavior and how catalog entries interact with independent grocery list snapshots.
