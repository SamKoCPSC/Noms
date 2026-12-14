# The Unmelted Cottage

The cottage is part of the [village Blender master](../terraced-village/daylight/models/terraced-village-daylight.blend).
Open **Village painted scenery → The Unmelted Cottage** to edit it. The [world export](../terraced-village/daylight/models/world.glb) includes the house, furnishings, sign and stone approach. Follow the [village export instructions](../terraced-village/daylight/README.md) after editing.

In Explore, take the limestone path west from Sourdough Rise. Walk through the porch, turn left around the kitchen counter and leave through the green back door. The guided route still has twelve stops.

[Explore from Sourdough Rise](previews/explore-approach.png) · [Explore from the kitchen counter](previews/explore-counter.png)

## Explore interactions

Click or tap each prop within 3.5 m. With mouse capture, aim at the centre of the screen. Discoveries last for one tour and replaying a clip never increments the count. Both halves of the sandwich count as one find, as do the wheel, wedge and slices of cheese.

After all five, the sandwich rises, turns and settles back on its board. If you finish by the fire, look back at the sandwich from near the counter to start the bonus. Reduced motion keeps the sandwich stationary and plays the same closing line.

The [audio clips](../../about/unmelted/) come from Gordon Ramsay’s [Tasmania grilled cheese video](https://www.youtube.com/watch?v=8E4cQHejFq0) via the [archived recording](https://archive.org/details/gordon-ramsays-ultimate-grilled-cheese-sandwich-ramsay-around-the-world-8-e-4c-qhej-fq-0). The clips use dialogue separation and noise reduction to quiet the music and cooking sounds. Redistribution rights have not been verified. Each clip loads on demand.

| Prop | Source time | File |
| --- | --- | --- |
| Cheese | 0:25 and 1:15 | `cheese.mp3` |
| Kimchi bowl | 2:23 | `kimchi.mp3` |
| Fireplace | 2:55 and 5:29 | `fireplace.mp3` |
| Cast-iron skillet | 4:35 | `pan.mp3` |
| Grilled cheese | 4:44 | `sandwich.mp3` |
| Completion bonus | 5:18 | `bonus.mp3` |

The [interaction code](../../../tools/about/three/village-unmelted.js) uses the world coordinates in the streamed interior. The sandwich and kimchi bowl share a material batch. If you move either in Blender, update the hit regions and focus point, then run the [interaction tests](../../../tools/about/three/village-unmelted.test.mjs) against the rebuilt GLBs.

## Design study

The following previews and local coordinates describe the original design before placement in the village.

[Street view](previews/street.png) · [Front porch](previews/porch.png) · [Garden view](previews/garden.png) · [Back entrance](previews/landing.png)

The exterior is an original design for the village. The oak gables, terracotta tiles and green shutters echo the nearby houses. A small grilled cheese crest hangs above the open front door. The twin chimney pots sit above the living room hearth, with firewood stored along the same wall.

The front path approaches from the south (−Y) at X = 2.94 m. The garden entrance faces west (−X) at Y = 3.76 m. The study places the surrounding ground at Z = −0.19 m and the interior floor at Z = 0. The porch and garden landing each have one intermediate stone step.

The kitchen is 5.0 × 5.5 m between wall centerlines. An open 5.0 × 3.8 m living room extends from the front of the kitchen. The arched fireplace and bookcase sit on the west wall, opposite a low chair. Beyond the framed pictures, a white-trimmed doorway in the left kitchen wall leads to a stone landing. A green, six-pane back door opens outward to keep the aisle clear. A porch light hangs above two flowerpots beside the door. The continuous oak worktop is about 0.91 m high and the interior review cameras are at 1.65 m.

The kitchen window walls, foreground prep surface, side table and low arched fireplace are based on the Tasmania grilled cheese video. The footage shows the doorway. Its use as a garden entrance, the room dimensions and the connection to the living room are design assumptions for the tour. [Doorway reference](https://www.youtube.com/watch?v=8E4cQHejFq0&t=31s) [Kitchen reference](https://www.youtube.com/watch?v=8E4cQHejFq0&t=110s) · [Hearth reference](https://www.youtube.com/watch?v=8E4cQHejFq0&t=251s)

The counter wraps under both windows and returns into the room as a peninsula. The join appears behind the serving dishes in the wide shots. The model uses a continuous oak slab with a recessed sink, five drawers and cupboards facing the cook, and framed panels facing the living room. The cabinet layout is an interpretation. The entrance on the left has 0.97 m between the side table and the end of the worktop. [Counter at 1:45](https://www.youtube.com/watch?v=8E4cQHejFq0&t=105s) · [Inside corner at 4:50](https://www.youtube.com/watch?v=8E4cQHejFq0&t=290s)

The cook’s view looks across the cutting board, half loaf and finished grilled cheese to the stone hearth. At the hearth, the cast-iron skillet sits on a raised grate above the coals. The finished sandwich sits on a striped serving board on top of the maple board in two diagonal halves, with pepperberry Romano and golden Asiago side by side in two 16 mm layers around the kimchi. A celadon bowl beside the board holds more folded cabbage in chili brine. [Original recipe](https://www.gordonramsay.com/gr/recipes/grilledcheese/) The bread textures and emissive coals are included in the GLB.

The sideboard carries glasses on a dark tray. On the window counter, the slicer sits beside a stone mortar and pestle. The peninsula has a small butter dish, a spreader and red peppers among the fruit. Copper cookware, ceiling spotlights and stacked books beside the hearth follow the wide shots. Their sizes and spacing are estimated for this cottage. [Sideboard at 0:30](https://www.youtube.com/watch?v=8E4cQHejFq0&t=30s) · [Kitchen at 1:50](https://www.youtube.com/watch?v=8E4cQHejFq0&t=110s) · [Hearth at 4:11](https://www.youtube.com/watch?v=8E4cQHejFq0&t=251s) · [Peninsula at 4:49](https://www.youtube.com/watch?v=8E4cQHejFq0&t=289s)

The scene depicts the end of the cook. Props Ramsay carries between shots appear once, in a resting position. The following details were modeled from closer views of the set.

| Where to look | Details from the footage |
| --- | --- |
| Side table | Slat-back chair, loose pale linen and a printed canister beside the tray of glasses. [0:22](https://www.youtube.com/watch?v=8E4cQHejFq0&t=22s) |
| Prep board | Hinged salt jar, cook’s knife, serving spoon, striped serving board and toasted crumbs beneath the sandwich. [2:16](https://www.youtube.com/watch?v=8E4cQHejFq0&t=136s) · [5:46](https://www.youtube.com/watch?v=8E4cQHejFq0&t=346s) |
| Hearth | Perforated metal turner, folded pan cloth and dark oil bottle. Beside the fire are a glazed bookcase, paneled door and two-tone stoneware crock. The closed door marks the edge of the modeled interior. [3:00](https://www.youtube.com/watch?v=8E4cQHejFq0&t=180s) · [3:49](https://www.youtube.com/watch?v=8E4cQHejFq0&t=229s) · [4:40](https://www.youtube.com/watch?v=8E4cQHejFq0&t=280s) |
| Along the windows | Two horse figurines, colored cups, wall taps, wire drainer, plates, copper jugs and lids, knife block, soap pump and white tub. [0:22](https://www.youtube.com/watch?v=8E4cQHejFq0&t=22s) · [5:04](https://www.youtube.com/watch?v=8E4cQHejFq0&t=304s) |
| Wash counter | Inverted glasses on the draining board, a wall-mounted tap and a small white bottle. A handled glass vessel by the copper pan is modeled as a coffee press. [0:24](https://www.youtube.com/watch?v=8E4cQHejFq0&t=24s) · [4:52](https://www.youtube.com/watch?v=8E4cQHejFq0&t=292s) |
| Window return | Circular wire utensils, mortars and pestles, a nested copper pot, a steel utensil cup, folded cloths, small dishes and a wrapped parcel beside the slicer. The slicer and lamp leads run to switched outlets below the sill. [1:50](https://www.youtube.com/watch?v=8E4cQHejFq0&t=110s) · [5:04](https://www.youtube.com/watch?v=8E4cQHejFq0&t=304s) |
| Window corner | The mortar, jar and tub cluster around the pump. The small keypad beside the vase is interpreted as a cordless phone. The footed vessels on the sill, the contents of the dishes and the partly hidden containers are approximations. [5:04](https://www.youtube.com/watch?v=8E4cQHejFq0&t=304s) |
| Far end of the prep surface | Fine pine sprays in the vase, a ceramic lamp with a cream shade, olives, eggs, shallots, a cheese heel, a wrapped parcel and a blue wrap carton. Small dish contents, package labels and lamp decoration are approximations from their visible shapes and colors. [5:04](https://www.youtube.com/watch?v=8E4cQHejFq0&t=304s) |
| Cooker corner | A partially visible cooker and dark kettle sit between the slicer and the rear counter. The model uses a four-burner hob and a steel oven sized to the existing cabinet bay. Wooden utensils and a hanging copper pan sit below the shelf. [1:05](https://www.youtube.com/watch?v=8E4cQHejFq0&t=65s) · [4:52](https://www.youtube.com/watch?v=8E4cQHejFq0&t=292s) |
| Fruit and cheese | A small fork, second dark plate, more fruit, a long bread knife, a wedge and loose rind strips. [0:38](https://www.youtube.com/watch?v=8E4cQHejFq0&t=38s) · [4:49](https://www.youtube.com/watch?v=8E4cQHejFq0&t=289s) · [4:59](https://www.youtube.com/watch?v=8E4cQHejFq0&t=299s) |
| Sideboard and windows | Books in the open end of the table, a mottled pot, two illustrated prints, small pots on the sill, a second mortar and a preserving jar. The print motifs and the circular ceiling fitting are interpretations of the visible shapes. [1:08](https://www.youtube.com/watch?v=8E4cQHejFq0&t=68s) · [4:49](https://www.youtube.com/watch?v=8E4cQHejFq0&t=289s) |
| At the hearth | A dark kneeling cushion with light piping sits at the edge of the rug, leaving the approach to the pan clear. [4:14](https://www.youtube.com/watch?v=8E4cQHejFq0&t=254s) |

- [Window corner from the prep board](previews/window-corner.png) · [Peninsula from the kitchen aisle](previews/peninsula.png)
- [Cooker and kettle](previews/cooker.png) · [Fruit bowl and prep tools](previews/fruit-bowl.png)
- [Wash counter and windowsill](previews/wash-counter.png) · [Side table and chair](previews/sideboard.png)
- [Peninsula and window walls](previews/prep-table.png) · [Slicer and mortar](previews/window-counter.png)
- [Sliced grilled cheese on the counter](previews/served-sandwich.png)
- [Back door from the kitchen aisle](previews/back-door.png) · [Landing from the garden](previews/landing.png)
- [Floor plan](previews/floor-plan.png) · [Entrance toward the kitchen](previews/kitchen.png) · [Prep counter toward the hearth](previews/living-room.png) · [Skillet from beside the hearth](previews/hearth.png)

The original [interior](source/build.py) and [exterior](source/exterior.py) scripts preserve the detailed study and its review cameras. Running the command below with Blender 4.3 regenerates local study files and previews only. The integrated master contains the village placement, paint, optimized assemblies, path, sign and collision properties.

```sh
blender -b --python-exit-code 1 -P assets/models/grilled-cheese-cottage/source/build.py
```
