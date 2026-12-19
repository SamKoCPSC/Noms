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
`spatula` also exercises mixed coverage. The four named spatulas and turner
have illustrations, while cake lifter matches through its alias and keeps
its text label alone.
