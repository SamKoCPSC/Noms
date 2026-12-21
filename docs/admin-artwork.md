# Artwork library

Open **Admin → Library → Artwork** at `/admin/artwork`. The dashboard is
read-only. The existing admin allowlist controls access to the page and its
gallery query.

- Search by name or alias and narrow results by category.
- Use **Published** to inspect existing illustrations or **Missing** to find
  catalog entries that need artwork. Coverage counts entries matching the
  search and category, including each subject that shares an SVG.
- Open a card to copy the catalog UUID. Published cards show the repository
  path and previews at 24, 32 and 100 px. Shared files are listed separately
  from distinct files with identical normalized content.

## How updates reach the dashboard

Edit [the SVG files and manifest](../data/vocabulary/icons/README.md) in Git.
Run `just seed-vocabulary --validate-only` and review the changes in a pull
request. Once deployment seeds the new artwork, reload the dashboard to see
the published version. The dashboard reads the same PostgreSQL artwork and
assignments as autocomplete. Ingredient names come from active database
entries, while equipment and supply names come from the app's embedded catalog.

## Adding categories

Each subject has a category, UUID, label and optional artwork assignment.
To add another catalog, extend the category list and the subject query in
`src/api/artwork/gallery.sql`. The current previews and source paths assume
vocabulary SVGs.
