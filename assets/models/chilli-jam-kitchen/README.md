# Chilli jam kitchen

[Blender study](models/chilli-jam.blend) · [GLB](models/chilli-jam.glb) · [Cutaway](previews/layout.png) · [Measured plan](previews/plan.png) · [Eye level](previews/explore.png) · [Frying pan and jam](previews/counter.png)

This is a proposed Explore location based on Jamie Oliver’s egg fried rice demonstration. The visitor sees the spring onions being prepped on the left, the shallow frying pan in the middle and an open jar of chilli jam with its lid off to the right. The preserves drawer is still pulled out. These details combine several moments of the recipe so the joke is visible in a single still.

## What the references show

Jamie Oliver’s [Quick & Easy egg fried rice page](https://www.jamieoliver.com/inspiration/egg-fried-rice/) identifies the [demonstration](https://www.youtube.com/watch?v=dZJD2j1Rc-U). For the spatial study I inspected the excerpts in [Chef James Makinson’s archived commentary](https://archive.org/details/youtube-T1aVlo3x32I). Times below refer to the commentary. Its portrait crop shows only part of the kitchen at once.

| Time | Visual cues |
| --- | --- |
| 02:25 | Bright gridded window, fridge with magnets, bottles and utensil crock beside the hob, wood island with a pale top |
| 02:44 | Handled chopping board, spring onions, oven and open wooden trays to the left, pale vertical panelling |
| 06:30 | Gas hob, shallow black pan with a long silver handle, purple rice packet, sink and timber cabinetry |
| 08:03–08:19 | Pull-out drawer of preserves, red jam with a paper label, a spoonful going into the pan |
| 13:05 | Green tofu carton and the counter behind the cook |

A [series publicity still](https://imageservice.sky.com/uuid/deab45de-31c3-437d-8b13-f9bcef216abb/background/700) shows the open shelf, hanging cups and cutting boards. The [Series 3 image](https://m.media-amazon.com/images/M/MV5BYWQxYzViYmEtNjczMi00YjA2LThmOTktOTU1YTNjNGY4YjRmXkEyXkFqcGc@.jpg) informed the hanging pans near the window. The model uses original geometry and generic packaging.

## Proposed dimensions

The working area measures 6.40 × 4.54 m. Both worktops are 0.91 m high. The 3.43 × 1.15 m island allows 1.20 m to the sink apron, 1.43 m to the visitor edge and about 1.49 m from each end to the side of the set. The window sill and open drawer project into the perimeter. Eye-level cameras sit at 1.65 m.

These dimensions, the exact fridge position, the front storage bays and the ash floor are design choices. The front and left sides remain open for review. The GLB excludes the lighting rig, review floor, cameras and plan notes. The village and its collision map are unchanged.

## Rebuild

Use Blender 4.3 with Cycles and OpenImageDenoise. From the repository root run

```sh
blender -b --factory-startup --python-exit-code 1 -P assets/models/chilli-jam-kitchen/source/build.py -- export
```

The [builder](source/build.py) saves the editable master before converting the text and curves for export. Append a camera name such as `layout`, `plan`, `explore` or `counter` to render only that view. Add `draft` for half-resolution review renders.
