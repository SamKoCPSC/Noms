# NOMS-034 — Cozy Sticker implementation plan

The [roadmap item](../issues/NOMS-034-vocabulary-illustrations.md) records the
approved style and coverage baseline. The study establishes the visual direction.
Each production illustration still needs a catalog match and review.

## 1. Store and deliver approved SVGs

- Maintain editable SVGs and a manifest in Git. Map each catalog identity to
  an optional icon ID. Use ingredient UUIDs and assign persistent IDs to the
  equipment and supply catalog. Validate that label changes preserve these IDs.
  Aliases use the canonical mapping. Allow reviewed equivalents to share an icon.
- Add a PostgreSQL `vocabulary_icons` table with an icon ID, optimized SVG
  and content digest. Use the digest as the revision. Keep ingredient mappings
  optional and include equipment IDs in local suggestion results. Existing
  recipes and free-text entries must remain readable.
- Validate SVGs against an allowlist of static shapes, paths and presentation
  attributes. Reject scripts, event handlers, embedded HTML and external
  resources. Validate the optimized output too. Check the manifest for missing
  files, unknown IDs and conflicting mappings before publishing a batch.
- Include artwork revisions in seed change detection. Apply the icon and
  mapping updates in one transaction. Test a repeated seed, an artwork-only
  change and a failed batch. A failed import must preserve the published set.
- Return only lightweight icon references with search results. Batch requests
  for uncached visible icons, cache by ID and revision, and render decorative
  images with empty alt text next to the accessible labels. Preserve the
  existing search order, typing speed and keyboard selection when images fail.
  Test out-of-order responses by typing again before the first batch returns.

## 2. Review artwork and track coverage

Give authorized administrators a searchable grid with category and status
filters, side-by-side previews, and counts for missing, pending and approved
artwork. Show the currently published version alongside a proposed replacement.
Flag identical digests and similar names for review. Show all affected entries
before replacing shared artwork.

Keep Git as the source of published artwork. Stage replacements for review,
record approval against the exact digest, then export approved SVGs and mappings
for the next seed. Editing a pending SVG requires fresh approval. Verify that
a rejected replacement leaves the current icon visible and that ordinary
members cannot submit or approve artwork through admin endpoints.

## 3. Validate the 40-item pilot

Choose 25 active ingredients and 15 equipment entries. Include chickpea,
frying pan and several spatula types to exercise aliases and broad searches.
Include pale ingredients, similar varieties, long labels and thin utensils.

- Review a contact sheet at full size and at 24 and 32 px in both themes.
  Record raw and compressed sizes and any exceptions to the 2 KB target.
- Check the recipe editor on desktop and mobile, then verify ingredient reuse
  in pantry and grocery lists. Test missing artwork, cached repeats, slow
  responses, keyboard navigation and screen reader output.
- Compare initial search index size, requests and time to first suggestion
  with the text-only baseline. Verify that typing and selecting suggestions
  work before any artwork arrives.
- Record the approved IDs, screenshots, measurements and unresolved issues
  before expanding production.

## 4. Expand in batches

Finish equipment and supplies, then prioritize frequently used ingredients.
Review contact sheets and possible duplicate groups before seeding each batch.
Report coverage by active catalog ID separately from distinct approved designs.
Flag new entries as missing and exclude retired entries from the denominator.

Extend the same icon lookup to recipe details, cooking mode and ingredient
discovery. Verify that each surface handles unmapped items and displays the
same revision for the same catalog entry.
