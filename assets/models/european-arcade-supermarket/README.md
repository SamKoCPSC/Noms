# Modern European Arcade Supermarket

A larger revision of the neighborhood grocery, following selected concept **03**.
Cream plaster arches frame the deli, with an Asian pantry and dumpling freezer
along the left wall. Three double-sided grocery aisles connect the produce
island, dairy and beverage refrigerators, two checkouts, and shopping carts.

The original grocer's matte materials, product designs, checkout and wire cart
geometry are reused. New deli fittings include a glazed service counter,
cheese wheels and wedges, sliced charcuterie, olive bowls, hanging cured meats,
a preparation counter and bread baskets. Seventeen named assembly roots allow
future entrance animation. The scene is static for design review.

- [Reference concept sheet — selected design 03](previews/approved-concepts.png)
- [Rendered preview](previews/european-arcade-supermarket.png) · [Deli counter close-ups](previews/deli-counter.jpg) · [Produce, pantry, checkouts and prep counter](previews/pantry-details.jpg)
- [Editable Blender master](models/european-arcade-supermarket.blend)
- [Standard review GLB](models/european-arcade-supermarket.glb)
- [Assembly metadata](models/european-arcade-supermarket-assemblies.json)
- [Validation report](validation.json)

This supermarket appears as **The Noms Pantry** at the fourth About-tour stop,
“The inconveniences of a cooking hobby.” In the Blender master, open
`09 Glazed European deli service counter` to edit the food or the eight price
cards. Each card lists a price per 100 g.

Assemblies 11–13 hold the Pantry, Everyday and Snacks ranges. Each side has six shelf tickets with the item name and price. Repeat facings share editable pack geometry, including the gusseted bags and wraparound jar labels.

The cold cases in assemblies 06 and 07 have pulls mounted to the door frames.
The shelf tickets match the dairy cartons, bao bags and gyoza trays behind the glass.
Beside the carts in assembly 17, three tapered hand baskets nest on moulded stops
with both handles folded.

The produce crates in assembly 14 hold loose pears, vine tomatoes and butter
lettuce. Assembly 04 contains the rice sacks, windowed udon cartons, tea tins
and soy bottles. The deli scale, wrapping board and butcher-paper roll are in
assembly 08. Checkout 15 has the dinner groceries and itemized register.
Checkout 16 has the packed bag and printed receipt. The bread baskets in
assembly 10 hold paper-sleeved baguettes. The top crate turns toward the shopping
aisle to show the sourdough’s cut face and modeled air pockets. The review GLB uses the viewer’s
lighting, and the village uses the daylight bake for the guided tour and Explore.
The village bake smooths indirect-light noise on the shelf panels face by face.
Products and shelf labels keep their original detail.

## Rebuild

Run from the repository root with Blender 4.3.2:

```sh
blender -b --threads 4 --python assets/models/european-arcade-supermarket/source/build_supermarket.py
blender -b assets/models/european-arcade-supermarket/models/european-arcade-supermarket.blend --python assets/models/european-arcade-supermarket/source/validate_model.py
python assets/models/european-arcade-supermarket/source/denoise_previews.py european-arcade-supermarket
```

The denoising step requires `pyoidn`, NumPy and Pillow. Use `-- --proof` on the
build command for a quicker small render; rebuild without it for final quality.
Shared helpers and original grocery source are loaded from
`../campsite-market-grocery/source/`; retain the repository structure.
