# Just One More Slice

Editable Blender 4.3 collection for the **Just One More Slice** pizza shop, combining the walkable pickup interior with the polished **Pickup Classic** four-sided brick exterior inside [`terraced-village-daylight.blend`](../terraced-village/daylight/models/terraced-village-daylight.blend).

- [Street view](previews/street.jpg) · [Interior](previews/interior.jpg)

## Dimensions and layout

All coordinates are in metres with the interior floor at `Z = 0` and visitors entering from negative `Y`:

| Feature | Bounds / Position |
| --- | --- |
| Exterior footprint | `7.60 × 7.68 m` (`X ∈ [-3.80, +3.80]`, `Y ∈ [-4.34, +3.34]`) |
| Roofline | Parapet coping at `Z = 4.08 m`, brick pizza-oven chimney to `Z = 5.32 m` |
| Open walkable doorway | `X ∈ [0.50, 1.82]` (centre `X = +1.16`, width `1.32 m`), height `2.36 m` |
| Interactive `Pizza` | Centre `(-0.117, -0.068, 1.020)` (`Interior • Pizza` collection) |
| Interactive `Cutter` | Centre `(+0.264, -0.086, 1.007)` (`Interior • Cutter` collection) |

## Scene organization

- **`Interior • Shell`** — walls, floor, ceiling, doormat, and storefront framing (with overhanging back-wall tiles trimmed inside `X ∈ [-3.56, +3.56]` and the doorway cleared for walking).
- **`Interior • Props`** — counter, POS register, hanging menu boards, double-deck pizza ovens, drinks fridge, prep station, and online pickup cubbies.
- **`Interior • Pizza`** and **`Interior • Cutter`** — preserved as separate named hierarchies (`Pizza`, `Cutter`) for the 512-cut Explore interaction.
- **`Exterior • Shell`**, **`Exterior • Roof`**, **`Exterior • Storefront`**, **`Exterior • Signage`**, **`Exterior • Sidewalk`** — four-sided brick exterior, navy/ivory parapet coping, brick pizza-oven chimney, framed roof skylight, striped awnings, `JUST ONE MORE SLICE` and side `PIZZA` signs, rear service door & kitchen exhaust louver, planters, A-frame menu, and parked delivery scooter.
- Every object carries `batch` (`Shell`, `Interior`, `Pizza`, `Cutter`, `Exterior`, `Lettering`) and `walkable` custom properties ready for Terraced Village placement and baking.

## Village placement and Explore interaction

Installed in [`terraced-village-daylight.blend`](../terraced-village/daylight/models/terraced-village-daylight.blend) under `Village painted scenery / Just One More Slice` via [`source/install.py`](source/install.py):

- **Plot:** Tour `X, Z = (76.5, −51.5)`, yaw `12°` (sun-lit north side of Bouillon Boulevard, across Bluebell Footbridge from Simmer Street), with a level limestone apron and curved limestone walk joining Bouillon Boulevard flush at `(83.2, −39.95)`.
- **Explore interaction:** Aim at the pepperoni pizza on the `ORDER HERE` counter and press `F` (or tap) to play `assets/about/just-one-more-slice.mp3` with the accelerating 512-cut shader, motion-blurred cutter choreography, and 3,912-piece volumetric crumb/pepperoni breakup (`tools/about/three/village-pizza-shop.js`).

