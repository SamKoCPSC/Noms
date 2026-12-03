# The Slow Simmer

Stop 10 of the About tour, **Without the disruptions.**

Revision 8 builds on the reconstruction from the approved design discussion. Earlier uncommitted workspace artifacts were lost; this is not a byte-identical recovery. The sources, native master, GLB, screenshots and download bundle are now versioned together in the repository.

Matte ivory and graphite L-shaped kitchen, steel island, four-seat oak dining table, prime rib with a dark crust and pink cut face, golden roast potatoes, four beef/peas/potato dinners with peppercorn sauce, fanned brioche and butter directly on the shared board, wine and four individual soup bowls.

Revision 5 reduces the island roast by 32% in each dimension, gives it an oval cross-section, and rotates it 90° so its cut face points right. One carved slice sits to its right. The tray now contains 30 smaller roast potatoes instead of 12.

Revision 6 adds a gently flattened base to the island roast, removes the second carving-board slice, and serves one slice of beef per dinner plate with the sauce repositioned on top.

Revision 7 gives all five slices the same oval shape with a flat edge and identical serving dimensions. The roast is another 30% smaller, and the carving board is reduced to 1.0 × 0.65 m with a shorter knife repositioned to fit.

Revision 8 adds a large ivory bowl of peppercorn steak sauce to the left of the island wine bottles and a separate open sauce pot on the stove. Both use the same sauce material and pepper flecks as the plated beef; the soup pot remains alongside the sauce pot.

Revision 9 refines the kitchen for Explore mode. The one-piece steel sink and fitted
worktop leave the drain open, and the oven doors reveal enamel cavities with wire
racks. The window has eight clear panes in a deep frame. The island and dining set
leave about 93 cm between the counter and the nearest chair backs. The four plated
dinners, attached handles and grounded serving ware are built into the model,
along with the approved Chef Penguini on the window counter. The village adds a
filtered 1536 × 1536 lightmap for the matte wall, shelves and cabinet fronts.

Revision 10 adds baked contact shadows to the brushed island worktop. Printed
induction rings and oven readouts use their own material in the tour, and the
racks meet metal guides on both oven walls. The dining bowls and serving bowl
have continuous porcelain lips, and the thicker crystal stems catch more light.

## Files

- [Download archived version 8 bundle](downloads/monochrome-social-kitchen-v8.zip) (use GitHub’s **Download raw file** button).
- [Editable Blender 4.3 master](models/monochrome-social-kitchen.blend).
- [Standard GLB export](models/monochrome-social-kitchen.glb).
- [Assembly roots and bounds](models/monochrome-social-kitchen-assemblies.json).
- [Validation report](models/validation.json).
- [Rebuild source](source/build_scene.py).

The archived ZIP contains the model, source, previews, documentation, and SHA-256 checksums. Source is also embedded in the Blender master at build time. `downloads/` is excluded from the ZIP to avoid recursive archives.

## Rebuild and verify

From this directory:

```sh
blender -b --python-exit-code 1 --python source/build_scene.py -- --skip-render
blender -b --python-exit-code 1 --python source/render_review.py
blender -b --python-exit-code 1 --python source/validate_model.py
python source/package_model.py
```

Build from the repository checkout so the source can read the approved
[Chef Penguini asset](../about-penguin-plushes/models/penguini-plush.blend).
The validation checks the assembled model, basin and drain visibility, appliance
fit, dining clearance, food color and placement, and a fresh GLB import. Use
`--proof` with the render script for faster previews.

The About tour uses the optimized shared-daylight asset. See the
[daylight rebuild instructions](../terraced-village/daylight/README.md) and
pass `--only social-kitchen` to the room runner.

## Actual Blender renders

![Full model](previews/monochrome-social-kitchen.png)

![Roast detail](previews/prime-rib-detail.png)

![Dinner table detail](previews/plated-dinner-detail.png)

![Sauce pot and soup on the stove](previews/cooktop-sauce-detail.png)
