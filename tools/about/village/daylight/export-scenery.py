"""Export editable painted meshes with the native master's UVs, vertex colors and collision flags."""
import bpy
import sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from common import PAINTED_SCENERY

output = sys.argv[sys.argv.index('--') + 1]
collection = bpy.context.scene.collection.children[PAINTED_SCENERY]
if not collection.all_objects:
    raise ValueError(f'Empty authoring collection: {collection.name}')
bpy.ops.object.select_all(action='DESELECT')
for obj in collection.all_objects:
    if obj.type == 'MESH' and 'walkable' not in obj:
        raise ValueError(f'Set the walkable collision flag on {obj.name}')
    obj.select_set(True)
bpy.ops.export_scene.gltf(filepath=output, use_selection=True, export_format='GLB',
                          export_extras=True, export_vertex_color='ACTIVE',
                          export_normals=False, export_animations=False)
