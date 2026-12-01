"""Export the editable reading hall to its review GLB and assembly manifest."""
import json
from pathlib import Path

import bpy
from mathutils import Vector

folder = Path(__file__).resolve().parent.parent / 'models'
bpy.ops.wm.open_mainfile(filepath=str(folder / 'university-library.blend'), load_ui=False, use_scripts=False)
scene = bpy.context.scene
scene.frame_set(160)
graph = bpy.context.evaluated_depsgraph_get()
roots = sorted((obj for obj in scene.objects if 'assembly' in obj), key=lambda obj: obj.name)
assert len(roots) == 13
manifest = []
exported = []
for root in roots:
    group = bpy.data.objects.new(root.name + ' export', None)
    scene.collection.objects.link(group)
    for key, value in root.items():
        group[key] = value
    exported.append(group)
    corners = []
    members = 0
    for obj in sorted(root.children_recursive, key=lambda child: child.name):
        if obj.hide_render or obj.type not in {'MESH', 'CURVE', 'FONT'}:
            continue
        evaluated = obj.evaluated_get(graph)
        mesh = bpy.data.meshes.new_from_object(evaluated, preserve_all_data_layers=True, depsgraph=graph)
        if not mesh.vertices:
            continue
        item = bpy.data.objects.new(obj.name + ' export', mesh)
        scene.collection.objects.link(item)
        item.parent = group
        item.matrix_world = obj.matrix_world.copy()
        exported.append(item)
        corners.extend(obj.matrix_world @ Vector(v) for v in evaluated.bound_box)
        members += 1
    lo = [min(v[i] for v in corners) for i in range(3)]
    hi = [max(v[i] for v in corners) for i in range(3)]
    group['pivot'] = [(a + b) / 2 for a, b in zip(lo, hi)]
    manifest.append(dict(name=root.name, members=members, bounds=[lo, hi], pivot=list(group['pivot']),
                         incoming_offset=list(root['incoming_offset'])))
bpy.ops.object.select_all(action='DESELECT')
for item in exported:
    item.select_set(True)
bpy.ops.export_scene.gltf(filepath=str(folder/'university-library.glb'), export_format='GLB',
                          use_selection=True, export_animations=False, export_extras=True)
(folder/'university-library-assemblies.json').write_text(json.dumps(
    dict(model=scene['model_name'], units='meters', animation='metadata only', assemblies=manifest), indent=2)+'\n')
