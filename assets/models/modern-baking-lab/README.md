# Noms — Modern Baking Lab

Original Blender model based on selected artisan-bakery concept **10**.
A clean contemporary bakery with warm oak joinery, matte cream walls, stainless-steel
work surfaces, tiled flooring and detailed bread and pastry displays.

## Revision 9

The front case carries three tapered baguettes with different lengths and scores,
alongside sourdough with window, leaf and slash patterns. Each cut in the loaf
surface has a raised crust and a recessed strip of exposed crumb. The two
bread-wall shelves carry smaller loaves from the same batches.

## Revision 8

The two cinnamon buns on the front case’s raised shelf are each one continuous coil of dough. The cinnamon filling follows the recessed shoulder of each turn. The buns have different rises, toasted crowns and exposed tails.

## Revision 7

Each arm of the checkout tongs twists through a quarter turn so the cupped,
scalloped faces grip inward. The spring heel and the lower edges of both jaws
rest on the service mat.

## Revision 6

The clear cake case has broad, warm-white opal diffusers and a slim satin-steel edge
on each of its four glass shelves. A pair of spring-steel pastry tongs rests on the
checkout mat, with two flattened, scalloped jaws.

## Revision 5

The rolling pin rests on the shaping board. The open recipe notebook contains
the butter croissant formula and a letter-fold sketch. At checkout an open
gusseted bag sits on folded spares. The chilled shelves hold a whole strawberry
cake, a chocolate layer cake with a wedge cut out, and a ribboned pickup order.

## Revision 4

The refrigerated case has four hand-lettered flavor cards, fluted blueberry,
strawberry-fan and lemon-meringue tarts, and chocolate gateau. Tongs and crumbs
mark a sold tart. A folded sheet of laminated dough on the conveyor leads to cut
triangles and a half-rolled croissant at the maple board. Proofer and cooling
sheets carry different batches of plaited rolls and loaves, including a partly
emptied tray and two styles of scoring.

## Revision 3

Shifted the central workbench 0.85 m to the right, including the mixer, dough,
roll tray, tools and under-bench storage, to make it more visible beyond the
front counter. Rear-counter equipment stays in place. The counter service aisle
is preserved, with over 0.8 m between the workbench and cooling rack.

## Revision 2

Expanded the retail frontage and platform, added a reversible dough sheeter with
conveyors, safety guards and thickness wheel; a stainless ingredient refrigerator;
a glass cake/drinks refrigerator; raised wall bread shelves and bakery signage;
a checkout with till, card reader and takeaway bags; a refrigerated tart/cake
counter; and freestanding baguette baskets and a chalkboard menu. The cooling
rack moves forward to make room for refrigeration. The new customer counter
leaves a one-meter service aisle behind it.

## Included

- `models/modern-baking-lab.blend` — editable Blender 4.3 master, with camera, studio lights and materials.
- `models/modern-baking-lab.glb` — portable standard glTF model; no external textures required.
- `models/modern-baking-lab-assemblies.json` — 24 separately named assembly groups and their bounds.
- `previews/modern-baking-lab.png` — actual Blender hero render.
- `previews/modern-baking-lab-layout.png` — higher-angle layout render.
- `previews/approved-concepts.png` — concept sheet; design 10 is the reference.
- `source/` — complete procedural rebuild scripts and the existing Noms croissant geometry.
- `validation.json` — exported geometry and assembly checks.

The scene includes a double deck oven with visible baking bread, a glass proofing
cabinet, six-tier wheeled cooling rack, ingredient jars, a washing/prep counter,
a central island with stand mixer, dough and shaped rolls, and a sloped glass case
with sourdough, baguettes, croissants and cinnamon buns. It uses separate assembly
roots for later animation; the review master itself is static. A separate web derivative is integrated into
“Just a simple and easy-to-use app” in the about tour, with shared lighting,
shadows and entry animation. See [web export instructions](../../about/README.md#modern-baking-lab).

## Rebuild

```sh
blender -b --threads 6 --python source/build_bakery.py
blender -b --threads 6 --python source/render_detail.py
python source/validate_model.py
blender -b --python source/check_import.py
# Optional denoise: requires Pillow, numpy and pyoidn.
python source/denoise_previews.py modern-baking-lab modern-baking-lab-layout
```

The Blender master retains procedural wood grain and physically lit glass.
The GLB contains the evaluated geometry and portable base PBR materials;
subtle procedural wood detail is not baked. The host viewer supplies lighting.
There are no baked object-placement shadows. Studio geometry is excluded from
GLB export. Open the `.blend` and use the supplied camera to reproduce the preview.
