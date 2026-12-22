# How to guide screenshots

The guide uses real app screens. The cookie walkthrough has its own small fixture so the original batch, scaled quantities, public profile, and published versions agree. Existing cookbook, pantry, shopping, and mobile cooking examples use the images documented in [the landing asset inventory](../../assets/landing/README.md).

## Refresh the cookie walkthrough

1. Start an isolated local Noms instance with the current schema and an empty demo database. Sign in with its **local mock provider** as the sample cook, or let the fixture create the cook. Only use synthetic account information.
2. Apply `cookies.sql` to that database with `psql -v ON_ERROR_STOP=1 -f scripts/how-to/cookies.sql`. It creates a public 12-cookie recipe and two published snapshots. The sample owner's username is `penguini`.
3. For owner-only screenshots, save a Playwright storage state from the local sample owner's browser session outside the repo. The script takes the public screenshots signed out and opens a separate context for the owner. Keep that state file local.
4. Run `python scripts/how-to/capture.py http://127.0.0.1:PORT --owner-state /tmp/owner-state.json`. This requires Python Playwright, Pillow, and Chromium at `/usr/bin/chromium`. Omit the owner option to refresh just the public images.
5. Inspect the WebPs in `assets/how-to` at mobile and desktop sizes. For the full capture, start from the seeded two-version fixture each time. The final step actually restores version one and captures the third history entry.

For a disposable mock-auth instance where the cook already exists, the seed uses that cook's username. The database must have no previous copy of this sample recipe.

Verify the built page with `python scripts/tests/test-how-to-browser.py --url http://127.0.0.1:PORT`. Pass `--output DIRECTORY` to save desktop and mobile previews outside the checkout.

## Refresh the visual flow and divided ingredients walkthrough

Use a separate disposable database so the cheesecake stays out of the cookie walkthrough’s library and profile screenshots. This example follows the [NOMS-019 cheesecake walkthrough](../../roadmap/implementation-plans/NOMS-019-visual-recipe-flow.md).

1. Start a local instance with the current schema. Run `psql -v ON_ERROR_STOP=1 -f scripts/how-to/cheesecake.sql` against the empty demo database.
2. Save the sample owner’s Playwright storage state outside the checkout as described above.
3. Run `python -B scripts/how-to/capture_flow.py http://127.0.0.1:PORT --owner-state /tmp/owner-state.json`. The owner session opens a draft, removes the seeded sugar split, and recreates it through the editor. Use a fresh fixture for each run. The signed-out browser reads the published recipe for the diagram and cooking mode.
4. Review the eight `assets/how-to/flow-*.webp` images. The editor should show 60 g left after changing the crust to 40 g, then 160 g in the filling when it takes the remainder. Check that step 5 highlights both preparations. At nine servings, step 2 should use 180 g of the 225 g sugar total, and step 3 should show 202.5 g sour cream. If the image dimensions change, update the corresponding sizes in `src/pages/how_to/chapters.rs`.
