"""Check the finished Blender master at the contact points visible in Explore."""
from pathlib import Path
import bpy
import bmesh
from mathutils import Vector
from mathutils.bvhtree import BVHTree

root = Path(__file__).resolve().parents[1]
bpy.ops.wm.open_mainfile(filepath=str(root/'models/brick-loft-kitchen.blend'), load_ui=False, use_scripts=False)
scene = bpy.context.scene
graph = bpy.context.evaluated_depsgraph_get()
down = Vector((0, 0, -1))

def matching(label):
    objects = [o for o in scene.objects if o.name.split('.')[0] == label]
    assert objects, label
    return objects

def geometry(obj):
    evaluated = obj.evaluated_get(graph)
    mesh = evaluated.to_mesh()
    vertices = [evaluated.matrix_world @ v.co for v in mesh.vertices]
    faces = [tuple(p.vertices) for p in mesh.polygons]
    evaluated.to_mesh_clear()
    return vertices, faces

def contact_gaps(surface, part):
    trees = [BVHTree.FromPolygons(*geometry(o)) for o in matching(surface)]
    gaps = []
    for obj in matching(part):
        contacts = []
        for v in geometry(obj)[0]:
            for tree in trees:
                hit = tree.ray_cast(v-down*.06, down, .2)[0]
                if hit is not None:
                    contacts.append(v.z-hit.z)
        assert contacts, obj.name
        gaps.append(min(contacts))
    return gaps

basin = matching('Pressed stainless sink basin')[0]
shell = bmesh.new()
shell.from_mesh(basin.data)
assert all(e.is_manifold and e.is_contiguous for e in shell.edges), 'Sink shell must be watertight'
shell.free()
for x, y, expected in [(2.48,.47,'Sink drain'), (2.35,.21,basin.name), (2.55,.65,basin.name),
                       (2.61,.92,basin.name)]:
    hit, _, _, _, obj, _ = scene.ray_cast(graph, Vector((x,y,1.16)), down)
    assert hit and obj.name == expected, (x,y,obj)
# At both original end seams a ray used to hit the cabinet below the sink.
for y in (-.026,.966):
    for x in (2.24,2.40,2.56,2.72):
        hit, _, _, _, obj, _ = scene.ray_cast(graph, Vector((x,y,1.04)), down)
        assert hit and obj == basin, ('Open sink seam',x,y,obj)

# The two street faces of every corner brick belong to one continuous unit.
corner = matching('Street rear brick courses')[0]
for course in range(19):
    height = .14+course*.1815
    for axis, origin in [(0,(3.25,2.85,height)),(1,(3.05,3.05,height))]:
        ray = Vector((-1,0,0) if axis == 0 else (0,-1,0))
        hit, point, _, _, obj, _ = scene.ray_cast(graph, Vector(origin), ray)
        assert hit and obj == corner and abs(point[axis]-(3.091,2.892)[axis]) < .0002, (course,axis,obj)
assert scene['faucet_sill_clearance_m'] > .03
assert len(matching('Splayed black stool leg')) == 12
for support, objects in [
    ('Continuous concrete floor', ['Splayed black stool leg','Fridge leveling base','Peninsula recessed plinth']),
    ('Roasted vegetable serving platter', ['Roasted zucchini round','Roast sweet potato wedge','Blistered cherry tomato']),
    ('Dining stoneware plate', ['Grilled salmon fillet','Asparagus spear']),
    ('Garlic bread serving board', ['Baguette slice crust']),
]:
    for part in objects:
        assert all(abs(g)<.0025 for g in contact_gaps(support,part)), part
# Touching another piece is sufficient only if that piece is itself supported.
def check_stack(support, labels):
    objects = matching(support)
    supported = set(range(len(objects)))
    for name in labels:
        objects.extend(matching(name))
    surfaces = [geometry(obj) for obj in objects]
    trees = [BVHTree.FromPolygons(*surface, epsilon=.0006) for surface in surfaces]
    while len(supported) < len(objects):
        count = len(supported)
        for i, tree in enumerate(trees):
            if i in supported:
                continue
            for j in tuple(supported):
                if tree.overlap(trees[j]) or any(trees[j].find_nearest(v,.0015)[0] is not None for v in surfaces[i][0]):
                    supported.add(i)
                    break
        assert len(supported) > count, [obj.name for i,obj in enumerate(objects) if i not in supported]

check_stack('Dining stoneware plate', ['Pasta curled tagliatelle','Tomato ragout','Torn basil'])
check_stack('Salad bowl', ['Ruffled salad leaf','Salad cherry tomato'])
assert len(matching('Fridge handle standoff')) == 4
assert len(matching('Oven rack wire')) == 22
assert bpy.data.images['tomato-ribbons.png'].packed_file
pages = matching('Open tomato ribbons recipe')[0]
verts, _ = geometry(pages)
cx = (min(v.x for v in verts) + max(v.x for v in verts)) / 2
cy = (min(v.y for v in verts) + max(v.y for v in verts)) / 2
for dx in [-.208, -.195, 0, .195, .208]:
    hit, _, _, _, obj, _ = scene.ray_cast(graph, Vector((cx+dx, cy, max(v.z for v in verts)+.03)), down)
    assert hit and obj == pages, ('Recipe page occluded', dx, obj)
print('LOFT_FIT_PASS', flush=True)
