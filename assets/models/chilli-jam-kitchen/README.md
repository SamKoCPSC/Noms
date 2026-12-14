# Chilli Jam Kitchen

In Explore, take the limestone path east from Market Mews at stop 9, Gather & Graze. Look for the striped awnings and enter through the open red door. You can walk around the island or visit the café terrace from the meadow. The glazed patio doors stay closed. The guided tour still has twelve stops.

[Site map](previews/site-map.png) · [View from Market Mews](previews/explore-approach.png) · [Inside the kitchen](previews/explore-inside.png) · [Hob and chilli jam](previews/explore-jam.png)

Open **Village painted scenery → Chilli Jam Kitchen** in the [village Blender master](../terraced-village/daylight/models/terraced-village-daylight.blend) to edit the shop, furnishings, terrace and limestone walk. The [world export](../terraced-village/daylight/models/world.glb) includes the whole collection. Follow the [village build instructions](../terraced-village/daylight/README.md) after editing.

The worktops, shelves, table and floor use painted contact shadows. When moving props, adjust the shadows in the receiving mesh’s `Col` vertex colors. Keep the flat label faces together in `Chilli Jam · Lettering` so the web build preserves the letter outlines. The island, shelving, sink, prep and ceramics meshes use a tighter simplification tolerance for close-up views.

## Explore reactions

Click or tap a prop from within 3.5 m. With mouse capture, aim at the centre of the screen. The counter tracks distinct finds during the current tour. Finding all nine plays the free-wok bonus after the last clip. Return visits in the same tour keep the count.

The [reaction clips](../../about/chilli-jam/) use audio from [Uncle Roger HATE Jamie Oliver Egg Fried Rice](https://www.youtube.com/watch?v=t_KdbASIkB8) by Nigel Ng, sourced from the [archived recording](https://archive.org/details/youtube-t_KdbASIkB8). Redistribution rights have not been verified. The player requests each file on interaction.

| Prop | Source time | File |
| --- | --- | --- |
| Chilli jam jar | 0:00 | `jam.mp3` |
| Haiyaa mug by the mortar | 0:51 | `mug.mp3` |
| Frying pan | 0:54 | `pan.mp3` |
| Completion bonus | 1:11 | `bonus.mp3` |
| Olive oil | 2:06 | `oil.mp3` |
| Spring onions | 2:24 | `onions.mp3` |
| Packet rice | 3:13 | `packet.mp3` |
| Tofu carton | 6:36 | `carton.mp3` |
| Tofu on the board | 6:58 | `tofu.mp3` |
| Plated fried rice | 9:18 | `rice.mp3` |

The [interaction code](../../../tools/about/three/village-chilli-jam.js) identifies props within the merged meshes using the study coordinates. Update the hit regions and the [raycast tests](../../../tools/about/three/village-chilli-jam.test.mjs) if the kitchen or its props move.

## Design study

[Cutaway](previews/layout.png) · [Measured plan](previews/plan.png) · [Eye level](previews/explore.png) · [Side view](previews/side.png) · [Frying pan and jam](previews/counter.png) · [Bowl flip](previews/plating.png) · [Mug and mortar](previews/shelf.png)

The kitchen combines several moments from Jamie Oliver’s egg fried rice demonstration. Spring onions sit on the handled chopping board, two eggs cook in the shallow pan, and the open chilli jam jar has a spoon in it. The preserves drawer is still pulled out. The rice dome sits beside the green bowl used to shape it, so visitors can see both the cooking and the finished dish. The model uses original geometry and generic packaging.

The “HAIYAA!” mug by the mortar is a nod to the reaction meme. The cookbook on the top shelf references the five-ingredient format. Both are additions to the filmed set.

## Market Mews placement

[Shopfront](previews/exterior.png) · [Front door](previews/entry.png) · [Placement study](previews/approach.png) · [Aerial study](previews/aerial.png)

The front faces west toward the market. The path threads through the rocks to the porch. The bistro terrace faces south, beside the gridded dining window and patio doors.

The exterior is an original village design. It uses the window grid and red café furniture visible through the patio doors in the film. The gable clock shows five o’clock for the five ingredients. Look for the chilli medallion on the terrace and the menu at the entrance.

| Placement | Value |
| --- | --- |
| Building centre, tour X and Z (m) | 30.45, 23.40 |
| Floor elevation (m) | 0.165 |
| Door, tour X and Z (m) | 27.09, 22.69 |
| Blender translation, XYZ (m) | 31.31, −23.24, 0.165 |
| Rotation and scale | −90° about Blender Z, unit scale |
| Footpath from Market Mews | About 8 m long and 1.4 m wide |

The limestone walk follows these tour X and Z coordinates from the junction to the porch.

```text
(18.00, 22.55)  (19.84, 22.86)  (21.75, 23.18)  (23.95, 23.17)
(24.60, 23.14)  (25.80, 22.69)  (25.95, 22.69)
```

## Reference shots

Times refer to the supplied 1080p cut of [Jamie’s Quick & Easy Egg Fried Rice](https://www.youtube.com/watch?v=dZJD2j1Rc-U). The screenshots and video are kept outside the project.

| Time | Details visible in the footage |
| --- | --- |
| [0:18](https://www.youtube.com/watch?v=dZJD2j1Rc-U&t=18s) and [0:27](https://www.youtube.com/watch?v=dZJD2j1Rc-U&t=27s) | The fridge faces the end of the island between the glazed doors and a separate window. There are umbrellas, photos, a dining table with flowers, a fruit print and a green cabinet. |
| [0:37](https://www.youtube.com/watch?v=dZJD2j1Rc-U&t=37s) and [0:47](https://www.youtube.com/watch?v=dZJD2j1Rc-U&t=47s) | Handled board, stone worktop, two black pans and a silver pot hanging beside the patio doors |
| [1:22](https://www.youtube.com/watch?v=dZJD2j1Rc-U&t=82s) and [1:47](https://www.youtube.com/watch?v=dZJD2j1Rc-U&t=107s) | Preserves drawer, hanging cups, mortar and pestle, knife block, kitchen roll, herbs, pitchers and a stool near the doors |
| [1:57](https://www.youtube.com/watch?v=dZJD2j1Rc-U&t=117s) and [2:02](https://www.youtube.com/watch?v=dZJD2j1Rc-U&t=122s) | Overhead view of the hob, open jar and lid, seasoning dishes, eggs and utensil pots |
| [2:33](https://www.youtube.com/watch?v=dZJD2j1Rc-U&t=153s) and [2:36](https://www.youtube.com/watch?v=dZJD2j1Rc-U&t=156s) | Silken tofu cut on the board beside the spring onion pieces |
| [2:53](https://www.youtube.com/watch?v=dZJD2j1Rc-U&t=173s) and [3:02](https://www.youtube.com/watch?v=dZJD2j1Rc-U&t=182s) | Glazed crock and produce bowl, striped towel, unevenly spaced trays of bowls and jars beside the oven |
| [3:17](https://www.youtube.com/watch?v=dZJD2j1Rc-U&t=197s) and [3:33](https://www.youtube.com/watch?v=dZJD2j1Rc-U&t=213s) | The green bowl used to shape the rice and the moment it’s lifted from the plate |
| [3:25](https://www.youtube.com/watch?v=dZJD2j1Rc-U&t=205s) and [3:49](https://www.youtube.com/watch?v=dZJD2j1Rc-U&t=229s) | Olive oil beside the pan, stoneware plate with a brown rim, spoon and finished rice with tofu, egg and scallions |

## Interior dimensions

The set measures 6.72 × 6.34 m inside. Both worktops are 0.91 m high. The 3.43 × 1.15 m island leaves 1.20 m to the sink apron, 1.52 m to the dining table, 1.49 m to the left edge and 1.00 m to the fridge door. The fridge handles, open drawer and chairs project into the surrounding space. The Explore camera sits at 1.65 m.

The dimensions, floor finish, hidden storage and seating arrangement are estimates. The shopfront, roof and terrace are in collections 10–12. Hide these collections for the interior cutaway. The GLB excludes the lighting rig, review floor, daylight card, cameras and plan notes.

## Rebuild the design study

Use Blender 4.3 with Cycles and OpenImageDenoise. From the repository root run

```sh
blender -b --factory-startup --python-exit-code 1 -P assets/models/chilli-jam-kitchen/source/build.py -- export
```

The [builder](source/build.py) saves a local study in `models/` before converting the text and curves for export. The `exterior` and `entry` cameras show the enclosed model. The remaining cameras show the interior study with the exterior collections hidden. Append a camera name such as `layout`, `plan`, `side`, `explore`, `plating`, `shelf` or `counter` to render only that view. Add `draft` for half-resolution review renders. The village master holds the optimized meshes, painted lighting, collision properties and path. Running the study builder leaves that master unchanged.
