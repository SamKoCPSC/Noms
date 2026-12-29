# Fresh Pot Coffee

Editable Blender 4.3 collection for the **Fresh Pot Coffee** shop, combining the vaulted cedar-truss interior (**Concept B1**) with the Pacific Northwest board-and-batten and river-stone exterior (**Concept 04C**) inside [`terraced-village-daylight.blend`](../terraced-village/daylight/models/terraced-village-daylight.blend).

- [Street view](previews/street.jpg) · [Interior](previews/interior.jpg)

## Dimensions and layout

All coordinates are in metres with the interior floor and porch deck at `Z = 0` and visitors entering from negative `Y`:

| Feature | Bounds / Position |
| --- | --- |
| Main cabin footprint | `7.60 × 6.80 m` (`X ∈ [-3.80, +3.80]`, `Y ∈ [-3.40, +3.40]`) |
| Covered front porch & steps | Porch `X ∈ [-3.45, +1.05]`, `Y ∈ [-4.85, -3.40]`; 2 cedar steps to `Y = -5.55` |
| Roofline | Forest-green standing-seam cross-gable, eaves `Z = 3.22 m`, ridge `Z = 5.05 m`, rear skylight |
| Open walkable doorway | `X ∈ [-1.02, +0.32]` (centre `X = -0.35`, width `1.34 m`), height `2.36 m` |
| Interactive `Carafe` | Glass drip decanter on Bunn-style warmer (`Interior • Carafe` collection) |
| Interactive `Mugs` | 4 artisan stoneware mugs on walnut tray (`Interior • Mugs` collection) |

## Scene organization

- **`Interior • Shell`** — planked floor, sunlit cream plaster back wall with high clerestory transom, tongue-and-groove vaulted cedar ceiling with exposed timber trusses and framed skylight well.
- **`Interior • Bar`** & **`Interior • Props`** — sage-green square-tiled L-shaped counter with blonde-oak top, walnut Shaker back bar with recessed sink and gooseneck faucet, 2-group copper-and-brass E61 espresso machine, commercial burr grinder with bean hopper, Bunn twin drip brewer with reserve decanters, 3-tier angled glass pastry case (laminated croissants, blueberry muffins, frosted cinnamon rolls, berry scone, lemon bars, brownie), French press & milk pitchers, apothecary bean jars, gusseted coffee bags, and carved menu board.
- **`Interior • Carafe`** and **`Interior • Mugs`** — preserved as separate named batches (`Carafe`, `Mugs`) for the upcoming *"Does anybody want coffee?!"* Explore interaction.
- **`Exterior • Shell`**, **`Exterior • Roof`**, **`Exterior • Porch`**, **`Exterior • Sidewalk`** — interlocking river-stone plinth with corner quoins, toasted honey-cedar board-and-batten siding, forest-green standing-seam metal roof, Craftsman multipane windows, cream `FRESH POT COFFEE` fascia signboard, warm Edison string lights, amber carriage lantern, slatted cedar wildflower planters, arching terracotta fern, slim chalkboard A-frame, and parked cream vintage bicycle.
- Every object carries `batch` (`Shell`, `Exterior`, `Interior`, `Carafe`, `Mugs`, `Lettering`, `Interior lettering`, `Glass`) and `walkable` custom properties ready for Terraced Village placement and baking.

## Village placement

Installed in [`terraced-village-daylight.blend`](../terraced-village/daylight/models/terraced-village-daylight.blend) under `Village painted scenery / Fresh Pot Coffee` via [`source/install.py`](source/install.py):

- **Plot:** Tour `X, Z = (−57.5, 69.5)`, yaw `−155°` (wide-open Southwest Meadow off Noms Lane, west of Apricot Villa and south of Noms Test Kitchen), with a level matte-limestone terrace apron (`Z = −0.499 m`, interior floor `Z = −0.344 m`) and a matching `1.82 m` three-course beveled matte-limestone walkway joining Noms Lane flush at `(−50.8, 42.3)`.
- **Explore interaction:** Aim at the glass drip carafe on the warmer behind the sage-tile counter and press `F` (or tap) to play `assets/about/fresh-pot-coffee.mp3` with a 26-beat escalating choreography: frantic carafe pouring, 26 popping stoneware mugs stacking into pyramids across the counter, twin backup carafes springing from the Bunn brewer, espresso splash rings and droplets, billowing steam plumes, and shout-wave rings (`tools/about/three/village-coffee-shop.js`).
