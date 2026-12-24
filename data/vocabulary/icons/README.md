# Vocabulary artwork

Each record in [manifest.json](manifest.json) names one SVG by filename stem
and lists the ingredient and equipment UUIDs that use it. Supplies use equipment
IDs. Keep those IDs when changing labels. Aliases resolve through their existing
catalog entries. An entry can have at most one icon.

Use the [Cozy Sticker specification](../../../roadmap/issues/NOMS-034-vocabulary-illustrations.md)
and check the catalog match before adding artwork. The importer accepts a
transparent 100 × 100 SVG containing paths, circles and ellipses, optionally
inside a single level of groups. Use six-digit hex colors or `none`, round
caps and joins, and numeric widths. Scripts, CSS and references are rejected.
The source and compact output are each limited to 16 KiB.

Run `just seed-vocabulary --validate-only` to check the default files offline.
The default seed and deployment include this directory. A custom `--file`
leaves artwork alone unless paired with `--icons DIRECTORY`.

The supplied manifest is a **complete snapshot**. Removing a mapping clears it
on the next seed. Removing a record also removes the corresponding stored SVG.
Review `just seed-vocabulary --dry-run` before applying changes. The
`artwork_rows_changed` count includes icon rows and assignments. The seed
fingerprint includes the normalized SVGs and mappings. An artwork-only edit
can therefore trigger a new seed even when ingredient definitions are unchanged.

## First illustration pilot

The [contact sheet](../../../roadmap/assets/NOMS-034/pilot.png) shows the first
25 ingredients and 15 tools at 100 px, then at 24 and 32 px on light and dark
surfaces. The 40 distinct SVGs total 19,970 bytes, or 11,483 bytes when gzipped
individually at level 9. The largest is 828 bytes. These measurements exclude
the manifest and API response overhead.

Try `garbanzo bean` for chickpea and `skillet` for frying pan. Searching for
`spatula` returns the four named spatulas, turner and cake lifter (which
originally remained text-only during the pilot and now has its own icon).

## Kitchen supplies and tools

The [second contact sheet](../../../roadmap/assets/NOMS-034/kitchen-supplies-and-tools.png)
groups all 16 related supplies and 24 tools. Each card shows the SVG at
100 px and at 32 and 24 px on light and dark backgrounds. The 40 new SVGs
total 24,082 bytes, or 13,028 bytes gzipped individually at level 9. The
largest is the 817-byte muffin pan.

Search for `paper` to compare parchment, wax paper, butcher paper and paper
towels. Try `tin foil` for aluminium foil and `cling film` for plastic wrap.
The `bag` results show the illustrated supplies alongside the piping bag and
remaining kitchen tools.

## Cutting and carving tools

The [third contact sheet](../../../roadmap/assets/NOMS-034/cutting-and-carving.png)
shows 33 tools, including knives, shears, peelers and sharpening tools. The
SVGs total 19,352 bytes, or 10,583 bytes gzipped individually at level 9.
The largest is the 763-byte channel knife.

Search for `cleaver` to compare the meat cleaver with the Chinese vegetable
cleaver. The hole in the meat cleaver and the narrower rectangular blade of
the vegetable cleaver help distinguish them at 24 px. Search for `cai dao`
to check the vegetable cleaver's alias or `honing steel` for the honing rod.

## Hand utensils and prep tools

The [fourth contact sheet](../../../roadmap/assets/NOMS-034/hand-utensils-and-prep.png)
shows 57 tools, including spoons, graters, corers, presses and openers.
The SVGs total 33,774 bytes, or 18,458 bytes gzipped individually at level 9.
The largest is the 899-byte potato ricer.

Search for `grater` to compare the box, rasp, nutmeg and rotary cheese graters.
Try `lemon squeezer` for the citrus press and `disher` for the portion scoop.
The spider strainer uses concentric rings and the mesh skimmer uses a crosshatch
to distinguish their baskets at small sizes.

## Bowls, strainers and measuring tools

The [fifth contact sheet](../../../roadmap/assets/NOMS-034/bowls-and-measuring.png)
covers 21 tools. Their SVGs total 12,819 bytes, or 6,845 bytes gzipped
individually at level 9. The largest is the 866-byte fine-mesh sieve.

Search for `thermometer` to compare the six different instruments.
Try `tamis` for the drum sieve and `measuring pitcher` for the measuring jug.

## Cookware

The [sixth contact sheet](../../../roadmap/assets/NOMS-034/cookware.png)
shows 42 cookware items. The SVGs total 26,536 bytes, or 13,520 bytes
gzipped individually at level 9. The largest is the 838-byte preserving pan.

Search for `frying pan` to compare the original pan with the nonstick pan and
cast-iron skillet. Try `steamer` for the bamboo steamer and steamer basket,
`tajine` for the tagine and `split hot pot` for the divided hot pot.

## Remaining equipment

These five sheets complete coverage of all 427 equipment entries.

- [67 bakeware and pastry tools](../../../roadmap/assets/NOMS-034/bakeware-and-pastry.png)
- [68 appliances](../../../roadmap/assets/NOMS-034/appliances.png)
- [36 specialty tools](../../../roadmap/assets/NOMS-034/specialty-tools.png)
- [31 drink preparation tools](../../../roadmap/assets/NOMS-034/drinks.png)
- [33 preserving and grilling tools](../../../roadmap/assets/NOMS-034/preserving-and-grilling.png)

Together these 235 SVGs total 150,667 bytes, or 73,811 bytes gzipped
individually at level 9. The largest is the 1,386-byte ravioli mold.

Search for `grinder` to compare the coffee grinder, meat grinder, pepper mill,
spice grinder and wet grinder. Try `kettle` to compare the electric, gooseneck
and stovetop kettles with the fish kettle.

## Ingredient illustrations

An additional 13,472 Cozy Sticker ingredient SVGs are stored by canonical
ingredient UUID (`<uuid>.svg`) alongside the 25 slug-named pilot ingredients,
bringing active ingredient coverage to 13,497 of 13,511 entries (99.9%).
These 13,472 SVGs total 11,037,723 bytes, or 5,248,825 bytes gzipped
individually at level 9. The largest is the 1,989-byte vegetable fat shake
(`d263533a-eccd-4536-b5e1-6a9b5c1e1756.svg`).

Fourteen provisional/unresolved ingredient entries are intentionally left
unmapped so they surface under the **Missing** filter in `/admin/artwork`
for targeted review and follow-up.
