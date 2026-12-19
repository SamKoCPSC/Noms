# Artwork library

Open **Admin → Library → Artwork** at `/admin/artwork`. The existing Noms admin
allowlist controls access. The server checks the signed-in account on every
search, submission, decision and download.

## Review an illustration

1. Search by name or alias, or select a category. The coverage count tracks
   entries with a published image in the search results. Status filters count
   each entry once, using the most recent proposal if present.
2. Open a card to compare the current illustration with a proposal. The
   library lists other subjects using the same published asset and suggests
   related names. Identical SVGs are detected by their normalized digest.
3. Choose an SVG following the [artwork rules](../data/vocabulary/icons/README.md)
   and submit it. The server checks and normalizes the file before preview.
4. Open **Needs review** to approve or reject the proposal. A replacement
   starts a fresh review. Rejection leaves the published illustration intact.
   The current version is stored per subject. Older proposal files are not
   retained as a version history.
5. Open **Approved** and select **Export SVG & mapping**. The JSON download
   contains a normalized SVG, its SHA-256 digest, the previous published
   digest (empty for new art) and a single manifest record.

## Publish through Git

Check that the published digest still matches the export. Write the exact
`svg` string to `data/vocabulary/icons/<mapping.icon>.svg`. In the complete
manifest, remove this subject UUID from its previous assignment and add the
exported `mapping` record. If replacing the same record, update it in place.
Keep other subjects on their existing artwork. Remove unused records and
their files only when no subjects remain.

Run `just seed-vocabulary --validate-only`, review the diff and submit it
through the normal repository workflow. After the new seed runs, the new
digest supersedes the previous proposal. A changed published base prevents
stale decisions and downloads.

## Adding categories

The gallery and review table identify subjects by category and UUID.
Ingredients come from active vocabulary rows. Equipment and supplies come
from the embedded catalog. To add a category, extend the category list, the
SQL subject and publication checks, and the export mapping. The current
file validator and publisher are specific to vocabulary SVGs.
