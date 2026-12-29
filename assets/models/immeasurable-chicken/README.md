# Immeasurable Chicken

Editable Blender 4.3 collection for the **Immeasurable Chicken** fried chicken shop, combining the walkable counter interior (with the oversized suit on a coat stand, `REVIEWER OF THE MONTH` portrait, `RESERVED` tasting booth, and counter takeout box) with the four-sided classic pickup exterior inside [`terraced-village-daylight.blend`](../terraced-village/daylight/models/terraced-village-daylight.blend).

- [Street view](previews/street.jpg) · [Interior](previews/interior.jpg) · [Menu & kitchen](previews/counter.jpg) · [Box reveal & scorecard](previews/reveal.jpg) · [Suit, portrait & booth](previews/lounge.jpg)

## Dimensions and layout

All coordinates are in metres with the interior floor at `Z = 0` and visitors entering from negative `Y`:

| Feature | Bounds / Position |
| --- | --- |
| Exterior footprint | `7.60 × 7.68 m` (`X ∈ [-3.80, +3.80]`, `Y ∈ [-4.34, +3.34]`) |
| Roofline | Parapet coping at `Z = 4.07 m`, stainless fryer exhaust vent to `Z = 4.86 m` |
| Open walkable doorway | `X ∈ [-0.66, +0.66]` (centre `X = 0.00`, width `1.32 m`), height `2.36 m` |
| Interactive `Box` & `Box lid` | Centre `(+0.21, +0.28, 0.99)` (`Interior • Box`, `Interior • Box lid`) |
| Interactive `Shrimp and biscuit` | Nestled inside the box (`Interior • Shrimp and biscuit`) |
| Interactive `Scorecard` | `3.5 / 10 — DAY RUINED` clipboard beside the tray (`Interior • Scorecard`) |

## Scene organization

- **`Interior • Shell`** — stone-textured quarry tile floor with orange-and-cream checkered border, ribbed doormat, wainscoted walls, staggered subway tile backsplash, recessed ceiling troffers, and trim.
- **`Interior • Props`** — paneled `ORDER HERE` counter with stainless tray rail, chrome napkin dispenser, receipt printer, live touchscreen POS (`ic-pos`), EMV card terminal, condiment caddy, reach-in `COLD DRINKS` merchandiser with turned bottles and cans, glowing glass fried-chicken warming cabinet with hotel pans of sculpted drumsticks and thighs, twin commercial deep fryers with open wire-frame baskets under a baffled stainless exhaust hood, `ONLINE PICKUP` cubbies with tapered striped buckets and kraft bags, three tilted illuminated menu lightboxes (`ic-menu-deal`, `ic-menu-chicken`, `ic-menu-sides`), lathe-turned walnut coat stand with tailored oversized gray suit & burgundy-striped necktie, framed `REVIEWER OF THE MONTH` portrait (`ic-portrait`), and channel-tufted orange vinyl `RESERVED` tasting booth.
- **`Interior • Box`**, **`Interior • Box lid`**, **`Interior • Shrimp and biscuit`**, and **`Interior • Scorecard`** — preserved as separate named hierarchies for the Explore reveal interaction (including the printed `3.5 / 10 — DAY RUINED` scorecard sheet `ic-scorecard` and `#2` pencil on the walnut clipboard, and the cocktail sauce cup inside the clamshell box).
- **`Exterior • Shell`** and **`Exterior • Signage`** — four-sided staggered 3D brickwork and cream stucco exterior, deep-teal plinth with limestone water-table cap, multi-pane side windows, clear storefront glazing and commercial glass door, burnt-orange parapet with limestone coping, pitched skylight and mushroom rooftop exhaust vent, scalloped orange-and-ivory striped awnings with steel braces, `IMMEASURABLE CHICKEN` fascia with gooseneck lamps, sculpted drumstick, and pointed striped necktie emblem, `FRIED CHICKEN` side signboard, hexagonal brass carriage lanterns, framed `BISCUIT COMBO BOX $4.99` window poster (`ic-poster`), `GOING IN · EST. 2017` decal, glowing `OPEN` neon sign, hinged wooden `MY DAY IS RUINED COMBO` A-frame chalkboard (`ic-aframe`), smooth-shaded topiary planters, and detailed parked cream retro sedan with clear glass, steering wheel, bench seats, and a takeout box on the dashboard.
- Printed menu/signage PNGs are procedurally generated into a temporary directory by [`source/generate_art.py`](source/generate_art.py) during [`source/build.py`](source/build.py) and packed directly into [`immeasurable-chicken.blend`](immeasurable-chicken.blend).
- Every object carries `batch` (`Shell`, `Interior`, `Box`, `Box lid`, `Shrimp and biscuit`, `Scorecard`, `Exterior`, `Lettering`) and `walkable` custom properties ready for Terraced Village placement and baking.

## Village placement and Explore interaction

Installed in [`terraced-village-daylight.blend`](../terraced-village/daylight/models/terraced-village-daylight.blend) under `Village painted scenery / Immeasurable Chicken` via [`source/install.py`](source/install.py):

- **Plot:** Tour `X, Z = (80.5, −23.0)`, yaw `150°` (sun-lit south clearing off Bouillon Boulevard, across from *Just One More Slice* and southwest of *The Stock Pot Exchange*, clear of surrounding spruces and shrubs), with a level limestone apron and curved limestone walk joining Bouillon Boulevard flush at `(81.6, −38.1)`.
- **Explore interaction:** Aim at the takeout box on the `ORDER HERE` counter and press `F` (or tap) to play `assets/about/immeasurable-chicken.mp3` while the lid hinges open to reveal the comically tiny butterfly shrimp, flaky cheddar biscuit, and cocktail sauce cup, a puff of biscuit dust rises under a solemn spotlight, and the `3.5 / 10` scorecard clipboard tilts upright (`tools/about/three/village-immeasurable-chicken.js`).
