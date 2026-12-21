# Achievements

The shared catalog in `src/achievements.rs` is the source of truth for IDs, titles
and requirements. `Progress::units` returns completed units and the target.
`Progress::evaluate` awards all newly satisfied rules together. Existing unlocks
keep their original timestamps. The rules are independent of the Explore scene.

| Achievement | Requirement | Credited by |
| --- | --- | --- |
| Welcome to the Village | Enter Explore | The tour's transition into walking mode |
| Meet the Crew | Greet all five distinct mascots | The start of each visitor-facing wave |
| Licensed to Boil Water | Create your first recipe | The server transaction that creates a recipe |
| Certified Instant Ramen Chef | Create three distinct recipes | The server transaction that creates a recipe |

## Sticker book

Signed-in users can open **Dashboard → Sticker book** at `/dashboard/stickers`
or tap **Library → Stickers** on mobile. The total counts catalog entries with
an unlock timestamp. The next sticker is the unfinished entry with the highest
fraction of its goal completed, with catalog order breaking ties. Selecting
a sticker opens its requirements and earned date or progress. The village
action opens the About tour, where choosing **Explore village** starts walking.

A direct visit to the book reuses the signed-in account’s startup sync.
Later visits request a refresh through the account’s discovery queue. A queued
request covers the visit. If a request is already in flight, the book waits
for one follow-up refresh so it includes recent publications.
The book shows a retry if syncing fails and a completion message after the
last unlock.

When adding a new sticker, map its stable key to artwork in
`src/pages/sticker_book.rs`. The current four images share
`assets/brand/achievement-stickers.webp`. Recipe milestones reuse the recipe
counter, publication hint and editor link. Give new activities their own
instructions and link in the same module.

## Unlock notifications

The app shell shows one Golden circle notification at a time. Each sticker
stays visible for five seconds. Hovering or focusing a control gives the
reader another five seconds after they leave. Reduced motion shows the
finished ring immediately. Signed-in users can open the sticker book.
Guests can sign in to save their discoveries and continue to the book.

Guest discoveries use the keys returned by `Progress::discover`. For account
discoveries the client waits for the server to award the sticker. Restoring
a journal, signing in and fetching an existing book are silent. Switching
accounts clears the queue. Recipe publication and collection import return
the unlock keys from the same transaction that creates the recipes. The
import dialog waits until dismissal to show them. Keep unlock keys on the
write response so ordinary recipe reads cannot replay a celebration.

## Recording progress

Use `Requirement::Once` for a single discovery and `Requirement::Collection`
for a set of distinct keys. A browser interaction should dispatch a bubbling
`noms:discovery` custom event on the tour when the interaction actually starts.
For example, the first wave from Owlfredo has detail `village.wave.owlfredo`.
Keep the keys stable when updating display names or moving an object.
Replayable scene puzzles can reset their own round without touching achievements.

Only the discovery keys in those rules are accepted from a browser. They are
self-reported and suitable for playful milestones. For trusted actions, add a
`Metric` with a stable storage key and a `Requirement::Count` rule. Record a
distinct subject UUID inside the domain transaction after locking the owner
row. The combination of account, metric and subject is unique. Choose a
subject that represents the action being counted, such as a recipe ID for
creations or a version ID for revisions.

For each later recipe milestone, give the definition its own key and reuse
`Metric::RecipesCreated` with a higher threshold. The counter continues to
grow after each unlock, so previous recipes count toward every tier.

## Persistence and synchronization

Guests keep a first-discovery time for each key in local storage. A session
copy covers unavailable storage until the page closes. On sign-in the browser
moves guest discoveries to the signed-in account's pending queue and marks
their origin until the server acknowledges them. This prevents a retry from
replaying guest celebrations, even when the same batch includes new signed-in
discoveries. A successful sync removes acknowledged keys. Failed requests
retry on another discovery, a sticker book refresh, a reconnect or the next
sign-in for that account. Only IDs are sent. Account unlock dates use the
database clock at the time of the award.

Call `sync_achievements(Some(account_id), discoveries)` with up to 64 keys.
An empty list refreshes the private snapshot. The expected account must match
the verified session. The server rejects an invalid batch before writing.
The response includes distinct discoveries, counter totals, unlock timestamps
and the keys first awarded by this transaction. The browser exposes the latest
synced `Signal<Progress>` through the app context. Refresh before displaying
account milestones after server-side changes.

The first synchronization or recipe creation imports the account's existing
recipes. New recipes count at first publication, including private recipes and
published forks. Drafts and later versions add no credit. Deleting a recipe
keeps earned credit. Deleting the account removes its events and unlocks.
Previously deleted recipes cannot be reconstructed.

## Deployment and verification

Apply `migrations/schema.sql` through the normal schema deployment before
running the updated server. It adds `achievement_events` and
`achievement_unlocks`. Recipe publication and achievement writes commit
together. The schema is additive, so an older application can run with the
tables in place.

Run the focused checks from the repository root with PostgreSQL test tools
on the path.

```sh
cargo test --locked --no-default-features --features server --lib --bin noms achievement
cargo check --locked --target wasm32-unknown-unknown
node --test tools/about/three/*.test.mjs
```
