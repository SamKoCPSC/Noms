# The Stock Pot Exchange

[Approach from Bouillon Boulevard](previews/approach.jpg) · [Kitchen](previews/kitchen.jpg) · [Stockroom](previews/stockroom.jpg)

An Explore-only shop at 1 Bouillon Boulevard. Follow the green sign from Simmer Street across
Bluebell Footbridge, turn right around the lookout bench and take the limestone path between the
trees. The open door leads into the demonstration kitchen. Pass the right end of the island to
reach the stockroom.

## Stock Pot Apocalypse

In Explore, get within 3.5 m and aim at the stock pot or carton, the copper pan,
the white salt mill on the back counter and the stockroom shelves. Press F,
click or tap to hear each reaction. The tub and carton count as one discovery.
The four discoveries work in any order.

The golden pot on the red cushion now glows. Choose **Add one more stock pot**
to start the 12-second finale. The pot rises and spins as copies pile up in
both rooms. Reduced motion shows a still version. Leaving midway restores
the scene and keeps the bonus available. Completing it resets the discoveries.

The [effects](../../../tools/about/three/stock-pot-apocalypse.js) reuse the
golden pot and label from the shop's existing meshes, with two instanced draws
for the falling pots. During the fourth reaction, the tour builds a 2.5 cm
height grid from the shop meshes, including props omitted from walking collision.
Pots only drop where the whole spinning tub fits above a level surface. They
finish tumbling before touching down, and later pots land on the stack below.
Moving the shop or its props also requires checking the
[interaction regions](../../../tools/about/three/village-stock-pot.js) and
landing positions.

The [clips](../../about/stock-pot/) use short excerpts from Marco Pierre
White's [archived recipe videos](https://archive.org/details/mallardproductionsuk).
Dialogue separation and noise reduction reduce the music and kitchen noise.
The finale adds synthesized chimes, chords and impacts. Each clip loads on
demand. Redistribution rights have not been verified.

| File | Recipe | Source time |
| --- | --- | --- |
| `pot.mp3` | Beef Stroganoff | 2:12 |
| `salt.mp3` | Beef Stroganoff | 2:15 |
| `pan.mp3` | Steak with flavoured butters | 1:02 |
| `stockroom.mp3` | Chilli Con Carne | 2:36 |
| `bonus.mp3` | Chilli Con Carne and Spaghetti Carbonara | 3:53 and 1:44 |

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
