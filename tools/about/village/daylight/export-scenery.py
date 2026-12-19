"""Export editable painted meshes with the native master's UVs, vertex colors and collision flags."""
import bpy
import sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from common import PAINTED_SCENERY
from kitchens import HOUSES, bake_kitchen
from stock_pot import EXCHANGE, bake_exchange

output = sys.argv[sys.argv.index('--') + 1]
collection = bpy.context.scene.collection.children[PAINTED_SCENERY]
if not collection.all_objects:
    raise ValueError(f'Empty authoring collection: {collection.name}')
# Export the two painted masonry meshes directly. The nested collections contain
# editable shop originals, replaced in the selection by their baked batches.
shop = collection.children[EXCHANGE]
originals = {obj for group in shop.children for obj in group.all_objects}
shops = [(collection.children[title], prefix) for title, prefix in HOUSES.values()]
for room, _ in shops:
    originals.update(room.all_objects)
bpy.ops.object.select_all(action='DESELECT')
for obj in collection.all_objects:
    if obj in originals or obj.type == 'EMPTY':
        continue
    if obj.type == 'MESH' and 'walkable' not in obj:
        raise ValueError(f'Set the walkable collision flag on {obj.name}')
    obj.select_set(True)
for obj in bake_exchange(shop):
    obj.select_set(True)
for room, prefix in shops:
    for obj in bake_kitchen(room, prefix):
        obj.select_set(True)
bpy.ops.export_scene.gltf(filepath=output, use_selection=True, export_format='GLB',
                          export_extras=True, export_vertex_color='ACTIVE',
                          export_normals=False, export_animations=False)
