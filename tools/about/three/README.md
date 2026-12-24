# Village About tour (current default)

The About page now renders the reviewed terraced village as one full-viewport
Three.js world. `src/pages/about_tour/village_browser.rs` owns navigation,
scrolling, card fades, the loading curtain, reduced-motion reading mode and
cleanup. `village.js` owns only asset loading and rendering; it has no animation
loop or navigation event handlers. The previous independent-room adapter remains
below as a reference and for pages without the village asset catalog.

Desktop reserves the left side for the text overlay and frames the current room
on the right. Mobile puts the overlay above the room. `village-camera.js` uses
an off-axis projection over the entire canvas, preserving proportions without
cropping the scene behind the text. It evaluates the existing collision-checked
walking-camera ground route, with smoothly interpolated elevation offsets for a
32° downward view at each stop. All room placements stay unchanged. Back/Next page,
Page Up/Down and left/right arrows move between stops in 6400 ms with quintic
ease-in/ease-out (zero starting and ending velocity and acceleration). The
camera turns toward the path over the first 36% of each leg and toward the
destination over the last 36%. Reversing a scroll eases from the current bearing.
Native scrolling over the scene or cards controls the camera directly, including
when paused between sections. Each full leg spans 3.4 viewport heights of scrolling.
The camera slows near each section in both directions, so a small scroll past a
waypoint keeps its card in view. Continued scrolling carries it into the next leg.
Explore village places the eyes 1.65 m above the floor in each room’s original
model scale. On the approach, eye height blends smoothly between the meadow
and the enlarged room over the width of that room. Visitors can walk the paths,
lawns and open spaces inside rooms. A circular body
slides along solid objects, steps over low sills, and checks clearance above the
head when crouching, standing or jumping. The outer fence follows the terrain around
the master layout's
220 × 260 m ground outline. The walking boundary uses those same edges and
leaves 0.3 m between the camera and the inside face of the fence posts.
WASD and the touch stick start and stop immediately, with a top walking speed of
5 m/s. Hold Shift to sprint at 10 m/s, press Space to jump, or hold Left Ctrl
to crouch and walk at 2.5 m/s. Eye height bobs subtly with each grounded step,
settling when movement stops. Meadow grass is passable. A jump rises three village units in 0.40 seconds
and lands 0.37 seconds after its peak.
Use the mouse, a touch drag or the arrow keys to look. Escape releases the mouse
and stops movement. Resume tour eases back to the saved pose over 1.2 seconds.

In Explore, pet the tabby on the limestone east of the Test Kitchen with F
or a tap. The first two spins use the same short vocal at its original speed.
See `assets/about/THIRD_PARTY_LICENSES.txt` for the clip source and edits.
Let each spin finish before petting it again. The third pet plays
the 30-second OIIA recording. The audio clock drives the lead, chorus and
stage effects. Reduced motion keeps the sound and skips the animation.

The rear lights fan out, the wings cross in pairs and a chase runs around the
perch. All 28 spotlights share three instanced draws for the cones, fixtures
and glow. Each lamp uses the same transform for its barrel and beam.

The two outer spotlights tint the low fog and the taller jets. The first
jets fire on the downbeat at 3.535 seconds. Wisps linger into the next bar,
with a stronger burst at the pyramid.
Both layers use one instanced draw and a small noise texture generated on
the third pet. Leaving Explore releases it along with the lights.

To check the follow spots, step back from the perch before the third pet.
Watch the takeoff around 10 seconds, the pyramid at 15 seconds and the giant
cat at 26 seconds. The beams should follow the chest through the roll, even
when viewed from behind. The glow fades on landing. The sparks and spin
ribbons sample earlier poses from the music clock so a dropped frame or seek
does not leave a streak across the village.

Edit `assets/models/oiia-cat/oiia-cat.blend` in Blender 4.3. The five mesh
objects use the packed guard-hair texture and the active `Coat` color
attribute. Keep their integer `pose_part` properties and the original
stance on the sloping stone. The body is 0, ears 1, eyes 2, muzzle and
whiskers 3, and tail 4. The pose code uses these labels and the model's
metre-scale coordinates to animate the cat.

Run `node tools/about/village/build-oiia-cat.mjs` from the repository root
to update `assets/about/village/oiia-cat.glb`. The exporter batches the
lead into one mesh with per-vertex `_PART` labels. The Chorus scene contains
a simplified copy shared by all 18 dancers. The pet reactions, choreography,
music and effects run in Three.js. Test with
`node --test tools/about/three/village-oiia-cat.test.mjs`.

The opening approach takes 4.8 seconds.
Direct links and browser history retain the story destinations.

The loading curtain waits for the detailed outdoor world, the detailed Test
Kitchen, and previews of all eleven other stops. Together they total 32.4 MB of
model files before HTTP compression. Up to three models load concurrently. A
direct chapter link loads its destination in detail and skips that room's preview.
If a preview cannot load, the curtain waits for its detailed model. If both fail,
the tour opens in reading mode.

Each room keeps its preview until it becomes the closest chapter on the guided
route or the nearest room footprint in Explore. The preview stays visible while
the detailed model downloads, prepares, or retries. A second download slot lets
visitors jump to another room during a slow upgrade.

After entry, mesh decoding, texture uploads and shader preparation run in small
batches. During travel, preview upgrades get occasional GPU time, and a
destination with no visible model takes priority. Reading mode pauses
preparation. Leaving the tour cancels outstanding work and releases both tiers.

The Unmelted Cottage, Chilli Jam Kitchen, [Stock Pot Exchange](../../../assets/models/stock-pot-exchange/README.md),
[The Sauce](../../../assets/models/lamb-sauce-restaurant/README.md) and the
[three Explore kitchens](../../../assets/models/explore-studies/README.md) are part of the outdoor world. Each has a fine collision grid for steps, doorways
and narrow kitchen aisles. Eye height eases back to 1.65 m on approach.
The 12 guided chapters share the same world. Walls, entrances, exterior signs
and collision are ready at startup. The [app packer](../village/explore-interiors.mjs)
extracts the interior meshes from the full daylight bake in world coordinates.
Collision still comes from the complete bake, including the furniture.
The collision builder merges vertical gaps under 1 m. Revisit that threshold
if the player can fit through smaller openings.

After the first draw, the tour fetches nearby interiors first, one at a time at
low priority. A walker within 25 m of another building can start that download
alongside a pending request. Each interior stays cached for the session and
renders within 50 m. These downloads never advance the chapter progress bar.
Reading mode pauses the queue. Failed downloads can retry on approach.

In Explore, aim with the centre dot or move the free mouse over a nearby
interactive object. Press F, click the object, or tap the object or touch prompt.
`explore-tap.js` selects one target for both input and feedback. Each interaction
registers a hit test and a playback callback. The hit test returns a stable target
with action text, meshes and optional world-space regions. `explore-outline.js`
uses those regions to outline just the selected prop within a shared mesh.

### Penguini at Bluebell footbridge

In Explore, walk east from Simmer Street to the middle of the wooden bridge
and look down toward the bench on the south bank. Penguini fishes for
3–6 seconds between randomly chosen routines. All nine play once each
before the next shuffle, without consecutive repeats across rounds.
Penguini faces the pool during these routines. His gaze follows the line
or butterfly, and the heart and notes drift forward in the riverbank's
local coordinates. Only the wave uses the visitor's bearing.

Tap or click Penguini to have him turn toward you, wave, and resume fishing.
With mouse capture, aim the crosshair at him. If a routine is playing, he
finishes it first. Extra taps never queue multiple waves. Walking 26 m away
or leaving Explore clears any pending greeting and resets the shuffle.

The lightweight skinned model loads within 32 m in Explore. The fishing
controller requests extra frames only while the pool is in view nearby.
It uses the existing head, expression and flipper controls. To regenerate the
village model after updating the original Penguini GLB, run
`node tools/about/village/build-mascots.mjs`. For changes to the choreography
in `penguini-fishing.js`, run `npm run about:three:build`.

### Cattatouille at the farmers’ market

In Explore, face the farmers’ market from the path and look left of the
steps. Cattatouille waters the bed, pulls a carrot, chases a butterfly,
sniffs a tomato, wrestles with a turnip, shakes off dirt, stretches, jumps
at a worm and naps. Tap her for a wave with perked ears and a tail wiggle.

### Waddle on in the campsite grove

From the riverside campsite steps, head west across the grass for about
20 metres. Look just beyond the pink tree, between the tree and the
nearby house. Tap the snowy island or aim at it and press F
to pay respects. Nearby mascots pause as snow falls over the Club Penguin
tribute and the two Penguini mourners bow. With music enabled, a nine-second
excerpt of Scott Buckley’s “Echoes of Home” fades out as daylight returns.
The playlist then resumes where it paused. The music button controls both
the tribute and the playlist.

Walking more than ten metres away, hiding the tab or leaving Explore ends
the tribute early. Reduced motion keeps the fade and a small nod, without the
snowfall or candle flicker.

Edit the memorial in `assets/models/waddle-on/waddle-on.blend` (Blender 4.3).
The master includes both posed Penguini figures, the miniature island,
flowers, candles, plinth and plaque. The sign and shadow images are packed.
The camera and lights in the studio collection are for Blender previews.

Keep the `Plaque` and `Island` groups for highlighting, the `Head_L` and
`Head_R` pivots with their `Eye_LL`, `Eye_LR`, `Eye_RL` and `Eye_RR` children
for bowing, and each `Flame_` marker parented to its candle. The flippers
are posed meshes. Three.js animates the pivots, candlelight and snow.

From the repo root, run `node tools/about/village/build-waddle-on.mjs` to
export and compress `assets/about/village/waddle-on.glb`. Set `BLENDER` if
the Blender executable is outside PATH. Blender 4.3 may warn about multiple
texture inputs on ContactShadow. The color and alpha share one packed image.
Run `node --test tools/about/three/village-waddle-on.test.mjs` after exporting.

### Pandacotta at the bakery

In Explore, follow the storefront to the left of the bakery steps. Pandacotta
kneads and rolls dough, tosses it, occasionally catches it on his hat, sneezes
into the flour, pipes icing, sneaks a cookie, watches the dough rise and naps
against the bench. Tap him for a wave that shakes flour off his paw.

### Falling bread at Rise & Noms

Look for a maple table with teal legs beside the path outside Rise & Noms.
In Explore, tap the upright slice or aim at it and press F. The slice wobbles
and lands with a bass-heavy thud after 4.3 seconds. Once it settles, press F
again without moving your aim, tap the prompt, or tap the fallen slice to
put it back up. Reduced motion skips the wobble and fall.

Edit `assets/models/falling-bread/falling-bread.blend` in Blender 4.3.
The table and slice share one file. Keep the `MapleTable` group and the
`SlicePivot` at the lower front edge of the slice. Rotating the pivot 90°
about X lays the bread flat. Leave it upright for export. The table's
position relative to the pivot determines the landing space. If changing
the tabletop dimensions, update the collision footprint in
`village-falling-bread.js` as well.

Run `node tools/about/village/build-falling-bread.mjs` from the repository
root to update `assets/about/village/falling-bread.glb`, then
`node --test tools/about/three/village-falling-bread.test.mjs`. Explore
loads the GLB on approach. Three.js fits the shadow to the lawn and runs
the fall, thud and reset. Both exports use `BLENDER` if set, or `blender`
on PATH. Studio preview lights and cameras stay in the Blender files.

### Terrimisu at the garden cookout

In Explore, approach the garden from camp and look to the left of the steps.
Terrimisu flips a burger, jumps to catch a high toss, turns a vegetable skewer,
shakes seasoning, adds sauce, sniffs the food, fans away smoke, sneaks a bite
and dances. Tap him to see him step back from the grill, turn to face you,
wink and wave with his tail wagging.

### Owlfredo at the library

In Explore, face the library entrance and look to the right of the steps,
beneath the flower boxes. Owlfredo turns a cookbook page, adjusts his glasses,
pencils in notes, drinks tea, dozes off, wrestles with windblown pages,
watches a butterfly land on his beak, has a bright idea and flaps for joy.
Tap him to see him step back, turn toward you, wink and wave a wing.

### Maintaining the mascots

All five use `village-mascot.js` for shuffling, queued greetings, hit testing
and Explore visibility. Each has its own state. Aim and press F, click or tap
to wave. Only the wave turns toward the visitor. A single frame loop updates
all visible mascots before rendering. The bench, planter, grill and desk block
walking without blocking taps.

Each station has an editable Blender 4.3 master for its furniture, food,
tools and moving props. The characters keep their existing rigged brand
sources. The exporter combines each pair into one nearby Explore download.

| Activity | Prop master | Moving parts |
| --- | --- | --- |
| Pandacotta baking | [pandacotta-bakery.blend](../../../assets/models/pandacotta-bakery/pandacotta-bakery.blend) | Pin, dough, piping bag, cupcake, icing and cookie bite |
| Terrimisu grilling | [terrimisu-grill.blend](../../../assets/models/terrimisu-grill/terrimisu-grill.blend) | Turner, patty, skewer, sausage, shaker and sauce |
| Cattatouille gardening | [cattatouille-garden.blend](../../../assets/models/cattatouille-garden/cattatouille-garden.blend) | Watering can, vegetables, butterfly and worm |
| Owlfredo reading | [owlfredo-reading.blend](../../../assets/models/owlfredo-reading/owlfredo-reading.blend) | Spectacles, book, hinged page, pencil, tea and reactions |
| Penguini fishing | [penguini-fishing.blend](../../../assets/models/penguini-fishing/penguini-fishing.blend) | Bamboo rod, line, float, catches, lily pad and reactions |

Open the master in Blender and enable **Action props** in the Outliner
to edit items that only appear during a routine. Keep all geometry under
the `Station` empty. Its origin is the mascot's standing point. The named
empties are animation pivots. Keep their names, axes, parent relationships
and units. The spectacles and lily pad use head-local coordinates.

Use solid Principled base colors. The exporter packs them into vertex
colors, batches siblings, and compresses the result. Keep the pink icing
as one tube with its scale applied. Its UVs run along the spiral in U
and around each equal-sized ring in V. They determine both the reveal
order and the nozzle's path. Three.js handles choreography, contact
shadows, particles and changing liquid effects. If changing furniture
dimensions, update the matching collision footprint in the activity code.

From the repository root, run `node tools/about/village/build-mascots.mjs`
with Blender on PATH or set `BLENDER` to its executable. Check in the five
GLBs under `assets/about/village/` alongside their masters. For changes to
the animation code run `npm run about:three:build`. Test the exported models
and the interactions with `node --test tools/about/three/*.test.mjs`.

### Village assets

The 13 detailed tour GLBs in `assets/about/village/` total 50.8 MB. The seven
interiors add 5.6 MB in the background, even on guided-only visits. All models
retain full-resolution baked textures, ground tile boundaries and physical
glass materials. The editable
models and full-detail daylight bakes live in `assets/models/`. Those bakes
also drive camera framing and walking collisions. The runtime geometry counts,
sizes and source hashes are recorded in `assets/about/village/receipts.json`.

```sh
# Regenerate app GLBs only after changing the reviewed village/bakes:
# This also regenerates the previews for every stop.
node tools/about/village/build-app-assets.mjs
# To iterate on preview quality using the current detailed GLBs:
node tools/about/village/build-preview-models.mjs
# Rebuild the collision map from the full-detail daylight bakes after geometry edits:
node tools/about/village/build-collision.mjs
# Camera-only changes do not require repacking the GLBs:
node tools/about/village/build-camera.mjs
npm run about:three:build
node --test tools/about/three/village-*.test.mjs tools/about/village/tests/lightweight-models.test.mjs
cargo check --bin noms --target wasm32-unknown-unknown --no-default-features --features web
python scripts/tests/test-about-village-browser.py http://127.0.0.1:8765/about /tmp/about-village-check
```

Commit `assets/about-three-village.js` alongside the source. The camera test
checks all twelve stops at desktop and mobile sizes plus every verified walking
sample. The browser test exercises the real Rust About component, the complete
world, framing, button timing, wheel gestures over text, reading mode, context
loss and loading failures. Chromium software rendering verifies behavior, not
hardware performance.

## Previous independent-room adapter

# About-tour Three.js renderer

All twelve stops use the shared `tour.js` renderer. Rust owns navigation, camera
matrices, responsive framing, scrolling, loading curtain and lifecycle. Scenes
are fully assembled before display. They have baked shadows and no assembly
animation, animation mixer, dynamic shadow maps or independent RAF loop.

Blender display-baked opaque materials are unlit and bypass Three tone mapping.
Glass also bypasses the final tone map so transmitted display-baked colors are
not processed twice. Glass and metal remain view dependent, using one reflection environment per
resident scene, built from its baked room and recorded source softboxes. Rust
supplies the real view and projection matrices for correct PBR transmission.
Layered transmission, such as a drink inside a glass, and refracted display-case
contents remain approximate in Three's screen-space transmission pass.

One transparent canvas fills the viewport behind the text. Up to three baked
scenes (the current stop and its neighbors) are resident; at most two requests
are in flight. Traveling away disposes meshes, textures, materials and reflection
targets. Loading the current stop is part of the existing loading curtain;
neighbors load on demand. Completion events wake the paused Rust renderer.

The existing renderer is retained as a static fallback during a scene download,
for individual failed assets, unavailable WebGL2, or a lost Three context. Its
original assets are still loaded for framing and fallback. This bounds additional
Three resources, but does not eliminate the legacy renderer's memory footprint.
`?renderer=legacy` selects the comparison path (`?kitchen=legacy` also remains
accepted). Reduced motion and reading mode retain the existing still-image page.

## Build and checks

```sh
npm ci
npm run about:three:build
python scripts/tests/test-baked-tour.py
cargo build --bin noms --target wasm32-unknown-unknown --no-default-features --features web
python scripts/tests/test-about-three-tour-browser.py --url http://127.0.0.1:8765/about
```

Commit the generated `assets/about-three-tour.js` with source changes. Three is
pinned and self-hosted; no CDN is used. See `THREE-LICENSE.txt` and `MESHOPT-LICENSE.txt`. The matching Meshopt decoder
is bundled locally with the renderer.

The browser check runs the real Rust tour with Playwright/Chromium. It visits all
stops, revisits evicted scenes, checks bounded residency, initial/resized camera
proportions, static arrival frames, reduced motion, direct fragment entry,
context loss and per-scene asset failure. Software WebGL gets a test-only 120s
loader and asset deadlines; production keeps its 25s reading fallback and 20s
asset-download timeout. This is functional
coverage, not a physical-phone memory/frame-rate benchmark.

See [bake instructions](../baked/README.md) for source provenance and limitations.
The home office, bedroom and garden use reconstructed lighting because their
original Blender masters are not in the repository; all other bakes use their
archived source shaders and lighting. Glass/reflections remain approximations.
