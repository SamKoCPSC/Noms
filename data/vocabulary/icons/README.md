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
