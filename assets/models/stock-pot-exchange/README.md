# The Stock Pot Exchange

[Approach from Bouillon Boulevard](previews/approach.jpg) · [Kitchen](previews/kitchen.jpg) · [Stockroom](previews/stockroom.jpg)

An Explore-only shop at 1 Bouillon Boulevard. Follow the green sign from Simmer Street across
Bluebell Footbridge, turn right around the lookout bench and take the limestone path between the
trees. The open door leads into the demonstration kitchen. Pass the right end of the island to
reach the stockroom.

[stock-pot-exchange.blend](stock-pot-exchange.blend) is the editable building, kitchen and
stockroom master. Edit it in Blender 4.3 or later. Keep the collection numbers, embedded images
and fonts. The exporter uses the numbers to group meshes by room and distinguish fixtures
from small props. Collections 07 and 36 hold review cameras and lights.

## Building the village

Run these commands from the repository root with Blender on the PATH and npm dependencies installed.

```sh
node tools/about/village/daylight/assemble-world.mjs
node tools/about/village/build-app-assets.mjs
npm run about:three:build
node --test tools/about/three/*.test.mjs tools/about/village/tests/lightweight-models.test.mjs
```

- [The Blender exporter](../../../tools/about/village/daylight/export-stock-pot.py) places the entrance at
  X 88.25, Z −40.50 with a floor elevation of 1.25 m. It adds the foundations, path and bridge sign,
  bakes local shading into vertex colors, and retains the label textures and clear glazing.
  The elevated foundation and path cover the existing meadow without changing the terrain bake.
- The assembled daylight world contains the complete shop for offline reviews. In the app,
  the shell, solid fixtures and signs ship with the world. Explore requests `stock-pot.glb`
  within 50 m of the plot. This layer contains the food, pantry items, stock pots and interior lettering.
  Returning to the guided tour hides it. The shop does not add a chapter.
- Collision comes from the full daylight geometry. Only non-solid props can be deferred.
  If the building moves, update [the bounds and foundation height](../../../tools/about/village/explore-buildings.js),
  the approach and the walking tests together.
