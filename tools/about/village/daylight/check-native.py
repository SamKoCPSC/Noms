"""Reopen the complete shared-daylight world and verify source preservation."""
import bpy, hashlib, json, sys
from pathlib import Path
from mathutils import Matrix
sys.path.insert(0, str(Path(__file__).resolve().parent))
from common import *
from glass import glass_revision, bounds, label
from kitchen_island import COLLECTION, COOKING_STATION, APPLIANCES, island_revision

path = DAY/'models/terraced-village-daylight.blend'
bpy.ops.wm.open_mainfile(filepath=str(path), load_ui=False, use_scripts=False)
scene = bpy.context.scene
assert json.loads(scene['shared_daylight']) == CONFIG
lights = [o for o in scene.objects if o.type == 'LIGHT']
assert len(lights) == 1 and lights[0].data.type == 'SUN'
assert abs(lights[0].data.energy - CONFIG['sun_energy']) < 1e-6
background = scene.world.node_tree.nodes.get('Background')
assert abs(background.inputs['Strength'].default_value - CONFIG['sky_strength']) < 1e-6
assert abs(scene.view_settings.exposure - CONFIG['exposure']) < 1e-6
instances = [o for o in scene.objects if o.instance_type == 'COLLECTION' and 'stop' in o]
assert sorted(o['stop'] for o in instances) == list(range(1, 13))
receipts = json.loads((ASSET/'models/terraced-village-blockout.sources.json').read_text())
kitchen = bpy.data.collections['WORLD_SOURCE_kitchen']
island = kitchen.children[COLLECTION]
station = kitchen.children[COOKING_STATION]
appliances = kitchen.children[APPLIANCES]
sections = (island, station, appliances)
for section in sections:
    assert len(section.objects) == section['source_object_count'] + section['detail_objects']
for prefix, count in [('Mixer · balloon whisk loop', 8), ('Blender · jug graduation', 9),
                      ('Sourdough · hand-scored country loaf', 1), ('Espresso · split extraction spout', 4),
                      ('Fridge · handle escutcheon', 4), ('Shelf · gilt spine title', 3),
                      ('Toaster oven · rack tine', 13), ('Toaster oven · fluted selector', 3),
                      ('Toaster oven · tempered window', 1), ('Bread knife · scalloped blade', 1),
                      ('French press · woven filter screen', 1), ('Pour-over · spiral porcelain dripper', 1)]:
    assert sum(label(o.name).startswith(prefix) for o in appliances.objects) == count, prefix
worktops = [o for o in appliances.objects if label(o.name).startswith('Continuous ')]
assert len(worktops) == 2
for top in worktops:
    assert top.get('bake_group') == 'worktops'
    mesh = top.data
    uv = mesh.uv_layers['UVMap'].data
    mesh.calc_loop_triangles()
    # An edge triangle with collapsed UVs can sample one dark texel along the whole slab.
    for tri in mesh.loop_triangles:
        a, b, c = [uv[loop].uv for loop in tri.loops]
        assert abs((b - a).cross(c - a)) > 1e-10, (top.name, tri.index)
board = appliances.objects['Bread board · oiled walnut slab']
assert board.get('bake_group') == 'breadboard' and board.data.uv_layers.get('UVMap')
assert all(o.get('bake_group') == 'appliances' for o in set(appliances.objects) - {*worktops, board})
keys = [o for o in island.objects if o.get('bake_group') == 'keyboard']
assert len(keys) == 79 and all(o.data.uv_layers.get('UVMap') for o in keys)
for prefix, count in [('Range · cast pan support', 16), ('Range · selector dial', 4),
                      ('Wok · turned walnut grip', 1), ('Prep · routed maple board', 1)]:
    assert sum(label(o.name).startswith(prefix) for o in station.objects) == count, prefix
for prefix, count in [('Island · turned brass pull foot', 18), ('Stool · end-grain peg', 12),
                      ('Recipe book · fanned', 6), ('Laptop · port interior', 2)]:
    assert sum(label(o.name).startswith(prefix) for o in island.objects) == count, prefix
for source in receipts:
    assert hashlib.sha256((REPO/source['source']).read_bytes()).hexdigest() == source['sha256']
    collection = bpy.data.collections[source['collection']]
    additions = sum(s['detail_objects'] for s in sections) if collection == kitchen else 0
    assert len(collection.all_objects) == source['objects'] + additions
for obj in instances:
    key = LAYOUT['stops'][obj['stop']-1]['id']
    expected = anchor(key) @ Matrix.Translation(obj.instance_collection.instance_offset)
    assert max(abs(obj.matrix_world[i][j]-expected[i][j]) for i in range(4) for j in range(4)) < 1e-5
assert len(scene.timeline_markers) == 12
assert scene.camera.name == 'Village walking camera' and scene.camera.animation_data
assert not bpy.data.libraries
unpacked = [i.name for i in bpy.data.images if i.source == 'FILE' and i.filepath and not i.packed_file]
assert not unpacked, unpacked
terrain = bpy.data.collections['World terrain — blockout']
def kitchen_tops(prefix):
    return [bounds(o)[1].z for o in kitchen.all_objects if o.name.startswith('kitchen::' + prefix)]

tile, = kitchen_tops('Checker tile 00 00')
for prefix, count, height in [('Island · thick cream quartz', 1, .91), ('Continuous ', 2, .91),
                              ('Range · cooktop', 1, .91), ('Stool · rounded terracotta seat', 3, .65)]:
    tops = kitchen_tops(prefix)
    assert len(tops) == count and all(abs(z - tile - height) < .001 for z in tops), (prefix, tops)
if LAYOUT.get('stone_paths'):
    paths=json.loads(gzip.decompress((DAY/'source/stone-paths.json.gz').read_bytes()))
    assert not any(o.name in paths['remove_names'] for o in terrain.objects)
    assert all(any(o.name==m['name'] for o in terrain.objects) for m in paths['meshes'])
    for item in paths['meshes']:
        obj=terrain.objects[item['name']]
        assert len(obj.data.vertices)==len(item['vertices'])
        assert len(obj.data.polygons)*3==len(item['indices'])
        assert all(max(abs(a-b) for a,b in zip(vertex.co,xyz(point)))<2e-5
                   for vertex,point in zip(obj.data.vertices,item['vertices']))
if LAYOUT.get('vegetation'):
    plants=json.loads(gzip.decompress((DAY/'source/vegetation.json.gz').read_bytes()))
    for item in plants['meshes']:
        obj=terrain.objects[item['name']]
        assert len(obj.data.vertices)==len(item['vertices'])
        assert len(obj.data.polygons)*3==len(item['indices'])
        assert 'VegetationTint' in obj.data.color_attributes
        assert all(max(abs(a-b) for a,b in zip(vertex.co,xyz(point)))<2e-5 for vertex,point in zip(obj.data.vertices,item['vertices']))
    assert not any(o.name.startswith(('Rounded leafy canopy','Leafy low shrub','Small meadow flower')) for o in terrain.objects)
if LAYOUT.get('signage'):
    signs=json.loads(gzip.decompress((DAY/'source/signage.json.gz').read_bytes()))
    for item in signs['meshes']:
        matches=[o for o in terrain.objects if (o.name==item['name'] or o.name.startswith(item['name']+'.'))
                 and len(o.data.vertices)==len(item['vertices'])]
        assert any(all(max(abs(a-b) for a,b in zip(vertex.co,xyz(point)))<2e-5
                       for vertex,point in zip(obj.data.vertices,item['vertices'])) for obj in matches),item['name']
for obj in terrain.objects:
    assert obj.data.has_custom_normals
    shader = obj.active_material.node_tree.nodes.get('Principled BSDF')
    assert shader.inputs['Roughness'].default_value == (0 if obj.active_material.get('village_clear_glass') else 1)
# Independently ray-check wall backing at the center of every new room window.
# This catches glass placed over an opaque wall or a failed boolean operation.
import bmesh
from mathutils import Vector
from mathutils.bvhtree import BVHTree
glass_report=json.loads((DAY/'source/glass-native.json').read_text())
assert glass_report['revision']==glass_revision()
opening_rays=0;trees={}
for room in glass_report['rooms'].values():
    for material in room['materials']:
        m=bpy.data.materials[material];p=m.node_tree.nodes.get('Principled BSDF')
        assert p.inputs['Transmission Weight'].default_value==1 and p.inputs['Roughness'].default_value==0
    for name in room['hidden_fake_scenery']:assert bpy.data.objects[name].hide_render
    for cut in room['openings']:
        if 'pane' not in cut:continue
        obj=bpy.data.objects[cut['object']];pane=bpy.data.objects[cut['pane']]
        lo,hi=bounds(pane);axis=min(range(3),key=lambda i:hi[i]-lo[i])
        origin=(lo+hi)/2;origin[axis]-=.8
        direction=Vector((0,0,0));direction[axis]=1
        inv=obj.matrix_world.inverted();local_direction=inv.to_3x3()@direction
        distance=1.6*local_direction.length
        if obj.data.polygons:
            if obj.name not in trees:
                bm=bmesh.new();bm.from_mesh(obj.data);trees[obj.name]=BVHTree.FromBMesh(bm);bm.free()
            hit=trees[obj.name].ray_cast(inv@origin,local_direction.normalized(),distance)
            assert hit[0] is None,(cut,tuple(hit[0]))
        opening_rays+=1
from wayside_layout import COTTAGES
wayside_windows = 0
for plot in COTTAGES:
    panes = terrain.objects['Wayside glazing – '+plot['id']]
    wall = terrain.objects['Colored cottage walls – '+plot['id']].data
    assert panes.active_material.get('village_clear_glass')
    tree = BVHTree.FromPolygons([v.co for v in wall.vertices], [tuple(p.vertices) for p in wall.polygons])
    # Each rectangular pane has two broad faces. Both must see through the plaster.
    faces = [p for p in panes.data.polygons if p.area > .5]
    assert faces and len(faces) % 2 == 0
    for face in faces:
        hit = tree.ray_cast(face.center + .25*face.normal, -face.normal, .5)
        assert hit[0] is None, (plot['id'], face.index)
    wayside_windows += len(faces) // 2
assert opening_rays>70 and terrain['clear_window_openings']==32 + wayside_windows
report = dict(glass_revision=glass_revision(),clear_cottage_window_openings=terrain.get('clear_window_openings'),clear_backing_rays=opening_rays,native_world_reopened=True, model_instances=len(instances),
    native_objects=sum(len(o.instance_collection.all_objects) for o in instances),
    shared_suns=1, lighting=CONFIG, original_master_hashes_verified=len(receipts),
    world_meshes=len(terrain.objects), matte_world_materials=True, preserved_edge_normals=True,
    portable_images=True, external_libraries=0, walking_camera_preserved=True,
    sha256=hashlib.sha256(path.read_bytes()).hexdigest(), bytes=path.stat().st_size)
report['island_revision'] = island_revision()
report['island_objects'] = len(island.objects)
report['cooking_station_objects'] = len(station.objects)
report['appliance_objects'] = len(appliances.objects)
report['stone_path_geometry_sha256']=path_revision()
report['vegetation_geometry_sha256']=vegetation_revision()
report['signage_geometry_sha256']=signage_revision()
(DAY/'source/native-verification.json').write_text(json.dumps(report, indent=2)+'\n')
print('DAYLIGHT_NATIVE_CHECK_PASS', json.dumps(report), flush=True)
