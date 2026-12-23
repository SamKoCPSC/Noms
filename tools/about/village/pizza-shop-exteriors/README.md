# Just One More Slice exterior concepts

Ten standalone storefront studies for the pizza shop interior. Each Blender scene uses the same 7.13 m frontage, recessed entrance, and window positions as the current shop layout. The numbered PNG renders and editable `.blend` files correspond to the gallery and PDF.

Open `gallery.html` for the responsive comparison gallery. It supports selecting any two concepts for side-by-side review. `concepts.pdf` contains the overview and a page for each design.

## Concepts

1. **Pickup Classic** — red brick, navy signage, striped awnings, a brick oven chimney, roof skylight, and a delivery scooter.
2. **Red Roof Special** — a bright red roof, checkerboard trim, and a sidewalk picnic table.
3. **Main Street Pizzeria** — a two-story brick facade with green awnings and flower boxes.
4. **Slice Orbit** — a turquoise roadside diner with a starburst and vertical pizza sign.
5. **The Slice Chalet** — a timber gable, round pepperoni sign, and porch lights.
6. **The Box Stack** — oversized delivery boxes build the roof around a giant slice sign.
7. **Dispatch 01** — a dark pickup depot with a tall order marker and two scooters.
8. **Piazza Slice** — a terracotta roof, arched arcade, and courtyard seating.
9. **After Hours** — a neon marquee with pink and blue evening lighting.
10. **Rooftop Lunch** — a timber storefront with a terrace, parasols, and planters.

## Blender source

`make.py` builds the storefronts and `styles.py` defines the ten variations. `studio.py` provides shared Blender geometry, materials, and render setup. With Blender 4.3 and the Noms workspace's Python environment available, run `make.py -- <number>` from this directory to render one concept.

These are concept assets only. They are not placed in the world master or connected to Explore mode yet.

## Interactive pizza demo

Open `interactive-pizza-demo.html` in a WebGL 2 browser, choose **Pizza**, and press **F** (or tap **Slice pizza**) to hear the supplied audio and watch the 512-cut sequence. The cut grooves follow the wheel, the cutter accelerates into the final shout, and the pizza breaks into crumbs. This self-contained Three.js preview embeds its model and audio. It is a demo asset, separate from the Blender scenes above.
