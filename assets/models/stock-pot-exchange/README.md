# The Stock Pot Exchange

[Approach from Bouillon Boulevard](previews/approach.jpg) · [Kitchen](previews/kitchen.jpg) · [Stockroom](previews/stockroom.jpg)

An Explore-only shop at 1 Bouillon Boulevard. Follow the green sign from Simmer Street across
Bluebell Footbridge, turn right around the lookout bench and take the limestone path between the
trees. The open door leads into the demonstration kitchen. Pass the right end of the island to
reach the stockroom.

## Editing in Blender

Open the [village master](../terraced-village/daylight/models/terraced-village-daylight.blend)
and expand **Village painted scenery → The Stock Pot Exchange**. The shop, equipment, signs,
path and stockroom are local to the world. Edit the individual objects here. Keep the numbered
subcollections, packed fonts and label textures. The numbers group objects by room for the web
export. Set the `walkable` custom property on new objects to enable collision for solid fixtures
or disable it for small props. The placement empty positions the shop and bridge sign. The two
painted masonry meshes use world coordinates.

[stock-pot-exchange.blend](stock-pot-exchange.blend) is a standalone backup of the original
design, including its review cameras and lights. The village build only reads the world master.

## Building the village

Run these commands from the repository root with Blender on the PATH and npm dependencies installed.

```sh
node tools/about/village/daylight/assemble-world.mjs
node tools/about/village/build-app-assets.mjs
npm run about:three:build
node --test tools/about/three/*.test.mjs tools/about/village/tests/lightweight-models.test.mjs
```

- The entrance sits at X 88.25, Z −40.50 with a floor elevation of 1.25 m.
  The [scenery export](../../../tools/about/village/daylight/export-scenery.py) batches the shop
  in memory, bakes local shading into vertex colors and preserves the printed labels and clear glass.
  The elevated foundation and path cover the existing meadow without changing the terrain bake.
- The assembled daylight world contains the complete shop for offline reviews. In the app,
  the shell, structural fixtures and signs ship with the world. After the first draw,
  the tour loads `stock-pot.glb` in the background with the other Explore interiors.
  This layer contains the island, food, pantry items, stock pots and interior lettering.
  It renders within 50 m of the plot. The shop does not add a chapter.
- Collision comes from the full daylight geometry, including the island.
  If the building moves, update [the bounds and foundation height](../../../tools/about/village/explore-buildings.js),
  the approach and the walking tests together.
