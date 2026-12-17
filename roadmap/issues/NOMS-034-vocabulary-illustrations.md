# NOMS-034: SVG illustrations for ingredients and equipment

**Status:** ⚪ Backlog

Help cooks distinguish similar ingredients, tools and supplies at a glance.
Start with autocomplete and reuse the same artwork wherever a cook encounters
that item. Keep the preferred name visible alongside the illustration.

## Coverage target

The [ingredient](../../data/vocabulary/ingredients.json) and
[equipment](../../data/vocabulary/equipment.json) catalogs at `21b3551` give
a starting target of **13,954 entries**.

| Catalog | Entries | Aliases |
| --- | ---: | ---: |
| Active ingredients | 13,511 | 10,088 |
| Equipment | 427 | 305 |
| Related supplies | 16 | 11 |

Aim for a distinct design for each unique item. Aliases inherit the canonical
illustration. Review the 168 possible duplicate groups from the initial audit
before sharing artwork across IDs. For example, compare “sun-dried tomatoes”
with “tomato (sun-dried)”. Keep distinct varieties and preparations recognizable.

Count covered entries separately from unique designs. Exclude retired entries
and free text. Recalculate coverage when the catalogs change.

## Milestones

- [ ] **Choose an art direction.** Draw the same ten subjects in minimal flat,
  soft shaded, cozy sticker, isometric miniature and storybook SVG styles.
  Use tomato, garlic, carrot, broccoli, fried egg, salmon fillet, butter,
  olive oil, croissant and cinnamon sticks. Compare all 50 at full size and
  at 24 and 32 px in light and dark autocomplete menus. Record raw and
  compressed sizes and select a style before building the library.
- [ ] **Connect artwork to the vocabulary.** Keep editable SVGs in Git.
  Validate and optimize them during seeding, rejecting scripts and external
  references. Store approved SVGs in PostgreSQL in a shared
  `vocabulary_icons` table. Link by ingredient UUID and give equipment and
  supplies stable identifiers that survive label changes.
- [ ] **Show icons in autocomplete.** Keep SVG payloads out of the initial
  search index. Fetch missing artwork for visible suggestions in one batch,
  cache it by icon ID and revision, and render it as a decorative image.
  Keep local equipment search usable while artwork loads.
- [ ] **Produce and review batches.** Use reusable SVG components and contact
  sheets. Track missing, drafted and approved artwork by catalog ID. Flag new
  entries and possible duplicates. Start with equipment and supplies, then
  prioritize frequently used ingredients and work through the full catalog.
- [ ] **Reuse approved artwork** in recipe editing and detail views, pantry,
  grocery lists, cooking mode and ingredient discovery.

## Design study

![Five illustration styles applied to the same ten ingredients](../assets/NOMS-034/overview.png)

Open the [comparison page](../assets/NOMS-034/index.html) in a browser to switch
between the overview and simulated autocomplete lists at 24 and 32 px in
both themes. The lists show all ten samples together for comparison.

| Style | Mean SVG bytes | Mean gzip bytes |
| --- | ---: | ---: |
| Minimal flat | 426 | 263 |
| Soft shaded | 1,139 | 439 |
| Cozy sticker | 558 | 304 |
| Isometric | 508 | 276 |
| Storybook | 838 | 360 |

Each mean covers ten standalone SVGs, rounded to the nearest byte. Gzip
measurements use level 9 per file and exclude HTTP headers. The art direction
is pending selection.

## Acceptance

- Searching for “garbanzo bean” shows the chickpea illustration. Searching
  for “skillet” shows the frying pan illustration. A broad term such as
  “spatula” shows the appropriate artwork for each suggested tool.
- On desktop and mobile, missing or delayed images leave labels, keyboard
  navigation, screen reader announcements and selection usable. Late image
  responses cannot attach artwork to a different suggestion.
- A repeat search reuses cached artwork. A revised icon replaces its cached
  version. Repeating a seed creates no duplicate records.
- A coverage report lists outstanding entries and approved shared designs.
  Full coverage means every active item resolves to approved artwork.

Related work includes [autocomplete vocabulary](../implementation-plans/NOMS-017-recipe-metadata-autocomplete-vocabulary.md)
and [reusable artwork](NOMS-028-reusable-brand-and-scene-assets.md).
