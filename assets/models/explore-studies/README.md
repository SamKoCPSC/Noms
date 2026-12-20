# Explore kitchens

The village master includes all four buildings as editable collections. Dimensions below are in metres. In each room, the floor is at Z = 0 and a visitor enters from negative Y. In Explore, aim at a highlighted item and press F or tap the item.

| Scene | Size | Entry centre | Interaction |
| --- | --- | --- | --- |
| [Ham & Cheese](source/gino.py) | 8.8 × 7 | (−0.58, −3.50) | Toss the diced ham onto the macaroni cheese, inspect the knitted sleeve or pop the sausage out of its hole. |
| [French Alliums](source/onyo.py) | 6.6 × 6.4 | (0, −3.20) | Select the golden onion on the board to hear “ONYO!” A pyramid builds one onion per word and vanishes at the end of the clip. |
| [Nino’s Ristorante & Cleaning](source/nino.py) | 8.6 × 7.8 | (0, −3.90) | Inspect the cleaning photos on the host stand and ring the bell to summon a cartoon waiter in a puff of smoke for “My name’s Nino!” |
| [Apricot Villa](source/basic.py) | 4.8 × 4.2 | (−1.60, −2.10) | Crack an egg on the island to set off the kitchen disaster. |

## HowToBasic kitchen

Follow the curved limestone path south from the Test Kitchen. Enter through the open blue screen door and aim at the plate or stacked egg trays. Press F or tap to start the 19.6-second sequence. You can move and look around during playback. Leaving the area, exiting Explore or hiding the tab restores the room. Reduced motion holds a still frame with sound.

The editable village master contains the clean room. The shell, porch, garden and approach load with the landscape. The interior streams as `apricot-villa.glb`. The web export records the floor pivot and the local position, orientation and colour of each egg on the Eggs batch. Keep the 80 unique `egg_index` values in the master. [The village interaction](../../../tools/about/three/village-apricot-villa.js) animates the three trays separately and draws the airborne shells using shared geometry.

The standalone preview uses the same choreography with a directed camera. To regenerate the on-demand village audio from this directory, use Node and FFmpeg.

```sh
node --input-type=module -e "import {eggSounds} from './source/basic-sound.mjs'; process.stdout.write(Buffer.from(eggSounds().buffer))" | ffmpeg -f f32le -ar 24000 -ac 1 -i - -codec:a libmp3lame -b:a 80k ../../about/egg-storm.mp3
```

The layout draws on short HowToBasic excerpts reposted on Tenor. Times refer to the linked clips.

- The [counter corner](https://media.tenor.com/pidesGFnAQYAAAPo/how-to-basic-egg.mp4) at 0.00 s shows the gas hob, a band of dark mosaic tiles, a blue-gravel aquarium and a right-hand counter under a roller blind. Camera 04 looks into that corner.
- The [open cupboard](https://media.tenor.com/4cSDMTE8ZoMAAAPo/how-to-basic-egg.mp4) at 0.60 s shows pale slab doors and long vertical pulls above the tiles.
- The [oven](https://media.tenor.com/DAodNjK3s6cAAAPo/how-to-basic-egg.mp4) at 0.25 s has a black drop-down door and two dials on a vertical control panel to the right. The [hob close-up](https://media.tenor.com/3iKQhMXufCwAAAPo/mcdonalds-cheeseburger-egg.mp4) shows the pan on the front left burner.

The clips leave the full floor plan unclear. The 4.8 × 4.2 m shell, entry at (−1.60, −2.10), fridge on the left and sink under the blind are proposed for Explore. The 1.86 × 0.84 m island leaves about a metre or more on each side. Camera 02 shows the view from the doorway at 1.65 m. Camera 05 looks down at the egg trays and recipe book.

Cameras 06 through 10 show the illustrated recipe, stovetop, countertop appliances, sink and egg trays. These props are original additions for the tour. Three trays of 24 eggs and eight eggs on the plate match the cookbook’s ingredient list. To render these extra views, include `recipe stove tools sink eggs` in the command below.

Cameras 11 through 16 show the eggs-only shopping list, the golden egg statue on the fridge, the cleaning caddy beside the sink, the blue chair, the cookbook on its seat and the framed egg above it. Add `list trophy cleaning chair book print` to the command below to render these views. The cookbook on the chair is separate from the open recipe on the island. The new scenery stays in place during the egg sequence.

To build this interior with Blender 4.3, run from this directory.

```sh
blender -b --factory-startup --python-exit-code 1 -P source/build.py -- basic ./output layout eye reference detail plan glb
```

### Apricot Villa

[Apricot Villa](source/basic_exterior.py) is the exterior for this kitchen, based on design 04. The blue screen rests open against the left side of the porch. The garage is sealed, the arched front windows use painted reflections and the side window lines up with the blind above the sink. The kitchen stays at its original coordinates.

```sh
blender -b --factory-startup --python-exit-code 1 -P source/build.py -- basic ./output house glb street porch section approach eye
```

This produces `basic-house.blend` and `basic-house.glb`. Cameras 17 through 20 show the street, porch, open roof and front approach. To inspect the kitchen with camera 19 in Blender, hide the collection named `Exterior • Lift-off roof`. The `section` render does this automatically. Both saved models include the complete roof.

### Boil one egg

Use the interior export `basic.glb` for the animated preview. Its wide shot passes through the space where the villa’s front wall sits. Run these commands from this directory with the repository’s npm dependencies installed.

```sh
node source/build-basic-preview.mjs ./output/basic.glb ./output/egg-storm.html
node source/basic-eggs.test.mjs
```

Open `egg-storm.html` in a WebGL 2 browser. Press F, tap the prompt or select the highlighted eggs. Escape or leaving the tab resets the kitchen. Reduced motion shows a still of the kitchen at the peak of the action with the sound effects. The HTML embeds the scene and generates the audio locally.

[Egg choreography](source/basic-eggs.mjs) and [sound effects](source/basic-sound.mjs) share an impact schedule. The 19.6-second sequence starts with the eight plate eggs and three flats of 24 in Blender export order. Another 80 eggs fly in from off camera. They share one instanced mesh made from the first shell. The extra eggs hit the upper and lower cupboard doors, the recessed sink and drainboard, then the island worktop and doors. Leave the egg and carton nodes separate in the standalone preview export. The landing points use the room’s local coordinates and need updating if the counters or appliances move.

The [kitchen effects module](source/basic-chaos.mjs) adds two squeeze bottles, two stockpots and two stacks of dishes in Three.js. Each dish splits along its modelled sectors. In the standalone preview, the camera follows the boil-over, the sink and the island before returning to the starting view. The sound generator reads the same pour, lid and crash times. All props are positioned from elapsed time so seeking, cancelling and replaying restore the kitchen without reloading the GLB.

To audition a different egg sound, pass `{ style: 'splat' }` to `eggSounds` in `source/basic-preview.js` and rebuild. The mix contains only impacts, breaking dishes, sprays, bubbling liquid and drips. Flight and reset are silent. Eggs use the [crisp shell crack](source/basic-egg-foley.mjs) (`crack`) on impact by default. The other options are `original`, `splat`, `smash` and `pop`. Add `impactsOnly: true` to hear just the eggs. The other kitchen effects use the same timing and random sequence in every mix.

[Ketchup and mustard](source/basic-sauce.mjs) use the squeeze of each bottle to control the flow at its nozzle. Each portion of sauce follows a gravity arc from where it left the bottle. On impact, the sauce pools on the island or drips down cabinet and fridge doors. The pour schedule supplies the sound cues. Keep the target depths aligned with the worktop and doors if you move them. Both the sauces and boiling liquids reuse [mesh buffers](source/basic-liquid.mjs) during playback.

[Boil-over](source/basic-overflow.mjs) deforms reusable meshes in Three.js. Each pot sends a wave over its rim, along the hob and down the front of the oven. The flow changes with the time each part of the liquid left the pot. The back pot routes around the skillet. If you move the appliances, check the hob height, counter edge and the outlet positions against the Blender model.

## Visual references

The reference cameras approximate the framing of the footage. The positions of off-camera walls, doors, and connections between spaces are layout proposals. No footage or actor likenesses are embedded in the Blender files.

### This Morning

The [excerpt](https://tenor.com/view/cooking-eating-discussion-gif-3551929) shows the kitchen from the front and from the hob. Times below refer to the [short video](https://media.tenor.com/bFkSSc4fhDsAAAPo/cooking-eating.mp4).

- At 2.40 s, the front of the mint cupboard sits at an angle to the river window. The right side has vertical grooves and a cross rail.
- At 7.00 s, the camera looks across both baking dishes toward the sofa. A change to wood flooring, the lamp, a second window bay and two white columns distinguish the lounge.
- At 8.96 s, the cupboard top and contrasting leaf patterns are visible in close-up.
- At 14.76 s, the presenters have moved aside, revealing the tap, small appliances and green scale behind the island.

[Studio 8](https://www.tvstudiohistory.co.uk/itv-studios-in-london/the-london-studios/) extended beyond this crop. The skyline is a shallow relief. The side-wall print, crew lane, camera position and ham board are interpretations for Explore.

### Chef Jean-Pierre

The [onion lesson](https://chefjeanpierre.com/kitchen-tips-tricks-and-techniques/dicing-an-onion/) sets the foreground. Companion lessons on the same early set reveal the background.

- [All About Kitchen Knives](https://chefjeanpierre.com/wp-content/uploads/2022/06/All-About-Kitchen-Knives.jpg) shows the worktop, two bowls beside the board, peppers on tomatoes, gas grates and saucepan.
- [Peel and Dice a Tomato](https://chefjeanpierre.com/wp-content/uploads/2022/06/hqdefault-2.jpg) exposes the microwave below the back counter, the mixer and the plants on the pass.
- [The Well Equipped Kitchen](https://chefjeanpierre.com/wp-content/uploads/2022/06/The-Well-Equipped-Kitchen.jpg) shows the relative positions of the ovens, clock, flowers and fruit. The onion setup stays on the island.

### Nino’s Italian Restaurant

The [episode](https://www.youtube.com/watch?v=lFtVuoZLL4U) shows different parts of the restaurant before its makeover.

- The [seated shot](https://attachments-cdn-s.coub.com/coub_storage/coub/simple/cw_image/64209f85938/c30eb9741777e80d710b8/1473384256_00018.jpg) shows a long white tablecloth, folded red napkins, paired shakers, camel chairs, brick post and wall switch.
- In the [standing shot](https://media1.tenor.com/m/3BEuztPNnY0AAAAd/kitchen-nightmares-nino.gif) and [reaction](https://i.pinimg.com/originals/a3/07/c8/a307c88915a56b96302dc31ad7d71ddb.jpg), blue plates sit between gilt pictures. The miniature artwork is original.
- The [pasta demonstration](https://canvas-lb.tubitv.com/opts/s_P21Yk2Co9dyQ==/868cf6d9-6ce0-4a3d-b0a9-883a8df0ef36/CJgDEMcEOgUxLjEuOQ==) shows the lattice, tricolour sign and pasta roller. The [booth view](https://realitytvupdates.com/wp-content/uploads/2021/09/gordon-ramsay-eating-ninos-800x522.jpg) shows gingham, sage seating and a brick arch.

The family table occupies the left wall in this proposal. The host stand and its cleaning pictures are an interaction concept.

## Working with the files

Each interior-only file opens in the cutaway view. The front wall is in a hidden collection named Entrance, Entry or Front. Enable it in the viewport and render to close the room. The studio base, background and lighting rig are for presentation only. The five interior cameras cover the cutaway (01), Explore at 1.63 m (02), overhead plan (03), reference angle (04) and close-up (05). Select the close-up to inspect the baked macaroni, layered onion or host stand. The three cleaning photos and their one-minute intervals are original jokes for the tour.

The wood, stone and linen textures are generated in [studio.py](source/studio.py) and packed into both the Blender files and GLB exports. They use the same scale across rooms. Each room reuses one image per finish. For a new surface, pass `finish="wood"`, `finish="stone"` or `finish="linen"` to `box` with its base colour. Wood grain runs along the longest edge of each face.

To rebuild with Blender 4.3, run from this directory in a shell.

```sh
for room in gino onyo nino basic; do
  blender -b --factory-startup --python-exit-code 1 -P source/build.py -- "$room" ./output layout eye reference detail plan glb
done
```

Omit the view names and `glb` to save only the Blender files. The optional `glb` export contains the cutaway without studio lights or backdrop. Use a fresh output directory to protect any manual edits. Add `draft` to render small previews without saving models. Add `no-denoise` on systems that ship Blender without OpenImageDenoise.

## Complete buildings

The exteriors are original village designs around the four sets. Their dimensions and styling are proposals. The street-facing windows are decorative display panels. Each building has one open entrance aligned with the interior, including the offset entrance to Ham & Cheese. In the restaurant, the entrance gives a direct view of the service bell.

Run these commands here in Blender 4.3 to generate the full buildings. The street view is camera 17 for the villa and camera 06 for the other buildings. The `-house` suffix keeps them separate from the cutaways. Include `street` after `house` to render a standalone street view.

```sh
for room in gino onyo nino basic; do
  blender -b --factory-startup --python-exit-code 1 -P source/build.py -- "$room" ./output house glb
done
```

## Placement study

[Plot definitions](source/plots.py) use the tour's X/Z plane with positive Z pointing south. Yaw is measured in degrees from south toward east. The new walks are 1.82 m wide. They rise to meet the entrances on level aprons. The placements preserve the existing guided route.

| Building | Centre X, Z | Yaw | Path junction X, Z | Find it |
| --- | --- | --- | --- | --- |
| [Ham & Cheese](source/gino_exterior.py) | 16, −84.3 | −90° | 3.03, −76.56 | East of The Noms Table, toward the river |
| [French Alliums](source/onyo_exterior.py) | 43, −4 | 104° | 56.96, −6.94 | West off the path between Bites & Bytes and The Lunchroom Lab |
| [Nino’s Ristorante & Cleaning](source/nino_exterior.py) | 41, 56.55 | −160° | 36.57, 38.92 | South of the bend between stops 6 and 7 |
| [Apricot Villa](source/basic_exterior.py) | −26.5, 69 | 164° | −30, 45 | South of the Test Kitchen, beyond the oak |

The placement build requires the full Noms repository and its installed npm dependencies. Run the following commands from this directory after generating all four buildings. The first command decodes temporary copies of the published landscape and nearby models for Blender. The second reads those copies, samples terrain elevation and assembles the lots in a new scene. It leaves the world master, web assets and collision files untouched.

```sh
node source/context.mjs ./output
blender -b --factory-startup --python-exit-code 1 -P source/village.py -- ./output save street approach context map
```

Use just `save` to produce `Village-placement.blend` without rendering. The saved copy opens in the overhead camera. Each proposed site has three cameras. The approach is 1.63 m above the ground. The village context uses existing exteriors, outdoor stops and the two offices next to the school. Interior sets hidden by other buildings are omitted to reduce memory use. The saved scene uses one sun for the overview. Street renders turn the sun toward each storefront for review.

Add `draft` for reduced resolution or a single room name to limit the street views. The placement script writes raw Cycles PNGs. The review images use additional Open Image Denoise filtering.

## Installing a revised layout

The master already contains the kitchens. Edit them there for individual changes. To update just the villa, build its house, run `node source/context.mjs ./output`, then run the placement command with `-- ./output save only basic`. Only the sites present in the placement file will be replaced. To install a placement study, use the following command from this directory. It writes a separate master for review and omits the staging lights, cameras and duplicate terrain.

```sh
blender -b --factory-startup --python-exit-code 1 -P source/install.py -- ./output/Village-placement.blend ./output/review.blend
```

The full master may exceed the repository file size limit with Blender's default compression. Recompress the reviewed file losslessly with Zstandard before adding it to Git. For example, `zstd -dc ./output/review.blend | zstd -13 -T3 -o ./output/packed.blend`.

After review, replace `../terraced-village/daylight/models/terraced-village-daylight.blend` with the reviewed copy and follow the [world build instructions](../terraced-village/daylight/README.md). The exporter uses the `batch` and `walkable` properties to group props and keep solid surfaces in collision. The opening world includes shells, signs, paths and the parked bicycle. Furniture and interactive props stream in separate GLBs after the first draw. Keep the batch names in sync with `explore-interiors.mjs` and the matching kitchen module.

In `tools/about/three/`, `village-kitchens.js` handles targeting, audio playback and cleanup. Each room defines its own prompts, props and animations in `village-ham-cheese.js`, `village-french-alliums.js`, `village-ninos.js` or `village-apricot-villa.js`. The waiter model and performance live in `village-waiter.js`.

### Studio props

When the Ham & Cheese interior loads, `village-studio-props.js` adds the Italian tricolour sleeve and the sausage in a wooden block to the island. Both are built in Three.js using the counter height and orientation from the master. Their meshes, knit texture and contact shadows belong to the streamed room. The animations in `village-ham-cheese.js` follow the playback clock of each prop’s dialogue. The sleeve bows at the end of the knitting story. The sausage flips as Gino names the dish.

### Explore dialogue

The table lists the sources of the recordings for attribution. Redistribution rights have not been verified.

| File | Recording | Source |
| --- | --- | --- |
| `grandmother-wheels.mp3` | Gino D’Acampo, *This Morning* on ITV, the bicycle line and the follow-up about the recipe | [Sound Instants](https://soundinstants.com/sound/if-my-grandma-had-wheels) and [@90mp4 on TikTok](https://www.tiktok.com/@90mp4/video/7182373934908574977) |
| `knitted-sleeve.mp3` | Gino D’Acampo, [Gino cooks naked on ITV](https://www.itv.com/thismorning/articles/gino-dcampo-cooks-naked-phillip-schofield-holly-willoughby-nta-this-morning), explaining who knitted the sleeve | [@iconictvmoments1 on TikTok](https://www.tiktok.com/@iconictvmoments1/video/7309526287658274080), 52.68–55.40 s |
| `sausage-in-a-hole.mp3` | Gino D’Acampo naming the dish and describing the sausage on *This Morning* | Supplied recording of *Holly Loses It at Gino’s Sausage in the Hole*, 15.174–17.874 s and edited excerpts from 24.600–30.770 s |
| `onyo.mp3` | Chef Jean-Pierre, [Dicing an Onion](https://chefjeanpierre.com/kitchen-tips-tricks-and-techniques/dicing-an-onion/) compilation | Supplied `Onion.mp3`, credited to fhilip pörnelius in the file metadata |
| `my-name-is-nino.mp3` | Michael imitating his brother at the family table in *Kitchen Nightmares*, Nino’s Italian Restaurant | [Sound Instants](https://soundinstants.com/sound/hello-my-names-nino) |

All five clips are mono, 32 kHz, 80 kb/s MP3s normalized to approximately −18 LUFS. The sleeve and sausage edits use SepFormer DNS4 speech enhancement and short fades to reduce laughter and studio noise. The sleeve clip runs for 3 seconds.

The 7.15-second sausage edit omits the presenter’s question and trims the hesitations in Gino’s follow-up. The opening starts at 0.12 seconds. The follow-up starts at 3.06 seconds and uses 24.600–25.325, 25.456–26.079, 27.020–27.478, 27.973–28.650 and 29.370–30.770 seconds of the recording. Keep the flip and the three hops in `village-ham-cheese.js` aligned with “sausage”, “thicker”, “tastier” and “fennel”.

The grandmother edit cuts the presenter’s lead-in, shortens the gap between the two excerpts, and reduces a repeated sound effect in the second recording. A SepFormer speech enhancement pass attenuates the background laughter and coughs while preserving the timing of both lines. The ham lands after 850 ms and stays on the plate until playback ends.

The onion clip retains the full recording without its embedded artwork. Keep the 26 word cues and the pyramid row counts in `village-french-alliums.js` in sync with the audio.

The restaurant clip uses the vocal stem separated from the stereo recording with UVR-MDX-NET Voc FT. The 3.351-second edit preserves the timing of the original line and both smoke effects. The mouth movement in `village-waiter.js` follows the edited audio.
