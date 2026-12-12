# Chilli jam kitchen

[Blender study](models/chilli-jam.blend) · [GLB](models/chilli-jam.glb) · [Cutaway](previews/layout.png) · [Measured plan](previews/plan.png) · [Eye level](previews/explore.png) · [Side view](previews/side.png) · [Frying pan and jam](previews/counter.png) · [Bowl flip](previews/plating.png) · [Mug and mortar](previews/shelf.png)

This standalone Explore study combines several moments from Jamie Oliver’s egg fried rice demonstration. Spring onions sit on the handled chopping board, two eggs cook in the shallow pan, and the open chilli jam jar has a spoon in it. The preserves drawer is still pulled out. The rice dome sits beside the green bowl used to shape it, so visitors can see both the cooking and the finished dish. The model uses original geometry and generic packaging.

The “HAIYAA!” mug by the mortar is a nod to the reaction meme. The cookbook on the top shelf references the five-ingredient format. Both are additions to the filmed set.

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

## Proposed dimensions

The set measures 6.72 × 6.34 m inside. Both worktops are 0.91 m high. The 3.43 × 1.15 m island leaves 1.20 m to the sink apron, 1.52 m to the dining table, 1.49 m to the left edge and 1.00 m to the fridge door. The fridge handles, open drawer and chairs project into the surrounding space. The Explore camera sits at 1.65 m.

The dimensions, floor finish, hidden storage and seating arrangement are estimates. The front and left sides remain open for review. The GLB excludes the lighting rig, review floor, daylight card, cameras and plan notes. The village and its collision map are unchanged.

## Rebuild

Use Blender 4.3 with Cycles and OpenImageDenoise. From the repository root run

```sh
blender -b --factory-startup --python-exit-code 1 -P assets/models/chilli-jam-kitchen/source/build.py -- export
```

The [builder](source/build.py) saves the editable master before converting the text and curves for export. Append a camera name such as `layout`, `plan`, `side`, `explore`, `plating`, `shelf` or `counter` to render only that view. Add `draft` for half-resolution review renders.
