# NOMS-034: SVG illustrations for ingredients and equipment

**Status:** 🟡 In Progress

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

## Approved direction — Cozy Sticker

Use the [ten Cozy Sticker SVGs](../assets/NOMS-034/sticker) as visual references.
The warm outline keeps pale ingredients like garlic and fried eggs legible
against cream backgrounds at 24 px. A simple silhouette should distinguish
similar items even when small details disappear.

| Property | Standard |
| --- | --- |
| Canvas | Transparent SVG with `viewBox="0 0 100 100"`. Keep the full stroke inside the canvas. |
| Outline | Warm brown `#51332A`, 3.5 units, round caps and joins. |
| Color | Warm, moderately saturated natural colors. Use small cream highlights where they clarify shape. |
| Display | Minimum 24 px. Check at 24 and 32 px on light and dark surfaces. |
| Size | Aim for under 2 KB per optimized SVG before compression. Review larger files individually. |

## Milestones

- [x] Compare five styles across ten ingredients and select Cozy Sticker.
- [x] Seed approved artwork and add illustrated autocomplete.
- [x] Add a read-only [artwork library](../../docs/admin-artwork.md) with previews and coverage counts to the admin dashboard.
- [x] Check the [40-item pilot](../assets/NOMS-034/pilot.png) locally in the recipe editor, pantry and grocery lists.
- [ ] Verify the pilot on staging and check spoken screen-reader output.
- [x] Illustrate all 16 supplies and 24 more [kitchen tools](../assets/NOMS-034/kitchen-supplies-and-tools.png).
- [x] Illustrate 33 [cutting and carving tools](../assets/NOMS-034/cutting-and-carving.png).
- [x] Illustrate 57 [hand utensils and prep tools](../assets/NOMS-034/hand-utensils-and-prep.png).
- [x] Illustrate 21 [bowls, strainers and measuring tools](../assets/NOMS-034/bowls-and-measuring.png).
- [x] Illustrate 42 [cookware items](../assets/NOMS-034/cookware.png).
- [x] Illustrate [67 bakeware and pastry tools](../assets/NOMS-034/bakeware-and-pastry.png).
- [x] Illustrate [68 appliances](../assets/NOMS-034/appliances.png).
- [x] Illustrate [36 specialty tools](../assets/NOMS-034/specialty-tools.png).
- [x] Illustrate [31 drink preparation tools](../assets/NOMS-034/drinks.png).
- [x] Illustrate [33 preserving and grilling tools](../assets/NOMS-034/preserving-and-grilling.png).
- [x] Integrate 13,472 non-provisional ingredient illustrations into the manifest.
- [x] Review the 14 remaining provisional ingredients in `/admin/artwork` (7 culinary items illustrated, 7 non-ingredient/medical/typo entries retired) and reuse artwork throughout Noms.

The [manifest](../../data/vocabulary/icons/manifest.json) now maps 13,947
distinct designs to all 427 equipment entries, all 16 related supplies and
all 13,504 active ingredients (100%). Seven non-ingredient FoodOn/Wikidata
entries (`formulas for metabolic disorders`, `formulated liquid diets`,
`special dietry use`, `sustainable agriculture`, `hyaluronic acid`,
`Creamogen`, `kyungyook`) were retired via the kitchen-suitability review
policy, leaving zero missing active entries in `/admin/artwork`.

See the [implementation plan](../implementation-plans/NOMS-034-vocabulary-illustrations.md)
for sequencing, ownership of artwork and checks for each phase.

## Design study

![Five illustration styles applied to the same ten ingredients](../assets/NOMS-034/overview.png)

Open the [comparison page](../assets/NOMS-034/index.html) in a browser to switch
between the overview and simulated autocomplete lists at 24 and 32 px in
both themes. The lists show all ten samples together for comparison.

| Style | Mean SVG bytes | Mean gzip bytes |
| --- | ---: | ---: |
| Minimal flat | 426 | 263 |
| Soft shaded | 1,139 | 439 |
| **Cozy Sticker** | 558 | 304 |
| Isometric | 508 | 276 |
| Storybook | 838 | 360 |

Each mean covers ten standalone SVGs, rounded to the nearest byte. Gzip
measurements use level 9 per file and exclude HTTP headers.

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
