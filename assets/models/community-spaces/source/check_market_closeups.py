"""Run inside the completed farmers-market.blend to check the Explore-scale fittings."""
import bmesh
import bpy
from mathutils import Vector

scene = bpy.context.scene
graph = bpy.context.evaluated_depsgraph_get()


def named(prefix):
    return [obj for obj in scene.objects if obj.name.startswith(prefix)]


def bounds(obj, space):
    return [space @ obj.matrix_world @ Vector(p) for p in obj.bound_box]


def surface_below(obj, position):
    inverse = obj.matrix_world.inverted()
    origin = inverse @ (position + Vector((0, 0, 1)))
    direction = inverse.to_3x3() @ Vector((0, 0, -1))
    hit, point, _, _ = obj.ray_cast(origin, direction, depsgraph=graph)
    return (obj.matrix_world @ point).z if hit else None


def check_support(objects, supports, expected):
    assert len(objects) == expected
    for obj in objects:
        corners = [obj.matrix_world @ Vector(p) for p in obj.bound_box]
        center = sum(corners, Vector()) / len(corners)
        base = min(p.z for p in corners)
        heights = [surface_below(support, center) for support in supports]
        assert any(h is not None and abs(h - base) < .003 for h in heights), obj.name


insets = named('Product card ivory inset')
assert len(insets) == len(named('Product card ink')) == 20
for card in insets:
    suffix = card.name.removeprefix('Product card ivory inset')
    ink = scene.objects['Product card ink' + suffix]
    frame = card.matrix_world.inverted()
    for axis in (0, 2):
        edges = [p[axis] for p in bounds(card, frame)]
        letters = [p[axis] for p in bounds(ink, frame)]
        margins = min(letters) - min(edges), max(edges) - max(letters)
        assert min(margins) >= .010 and abs(margins[0] - margins[1]) < .001, ink.data.body

bags = [obj for obj in named('Gusseted market bag')
        if any(handle.name.startswith('Twisted paper handle') for handle in obj.parent.children)]
shelves = [obj for obj in named('Packing shelf') if not obj.name.startswith('Packing shelf bracket')]
check_support(bags, shelves, 4)
check_support(named('Market Hand-rolled cinnamon bun'), named('Expanded counter end display'), 4)

# Check an actual molded foot. The carton's bounding-box center is between cups.
carton = scene.objects['Pressed pulp egg cups']
evaluated = carton.evaluated_get(graph)
foot = min((evaluated.matrix_world @ v.co for v in evaluated.data.vertices), key=lambda v: v.z)
supports = [surface_below(tray, foot) for tray in named('Pantry display tray')]
assert any(h is not None and abs(foot.z - h) < .003 for h in supports), 'Egg carton support'

# Sample the inset eyes from above. A painted dot or capped cylinder would hit at the top.
wedge = scene.objects['Aged cheddar cheddar cut']
local_corners = [Vector(p) for p in wedge.bound_box]
left, front, top = min(p.x for p in local_corners), min(p.y for p in local_corners), max(p.z for p in local_corners)
for x, y in ((.169, .080), (.109, .066), (.178, .176)):
    hit, sample, _, _ = wedge.ray_cast((left + x, front + y, top + .1), (0, 0, -1), depsgraph=graph)
    assert hit and .007 < top - sample.z < .04, ('Cheddar eye depth', top - sample.z)

for word in ('HONEY', 'JAM', 'PICKLES'):
    assert len(named(word + ' single label')) == len(named(word + ' paper label')) == 2
    assert not named(word + ' jar type')

jar_labels = [o for o in scene.objects if o.type == 'FONT' and ' single label' in o.name]
assert len(jar_labels) == 10
for ink in jar_labels:
    paper = scene.objects[ink.name.replace(' single label', ' paper label')]
    frame = paper.matrix_world.inverted()
    for axis in (0, 2):
        edges = [p[axis] for p in bounds(paper, frame)]
        letters = [p[axis] for p in bounds(ink, frame)]
        assert min(letters) - min(edges) > .004 and max(edges) - max(letters) > .004, ink.data.body

cord_points = [rope.matrix_world @ point.co.xyz for rope in named('Sagging bunting cord')
               for spline in rope.data.splines for point in spline.points]
flags = named('Canvas festival pennant')
assert len(flags) == 46
for flag in flags:
    for vertex in flag.data.vertices[:2]:
        position = flag.matrix_world @ vertex.co
        assert min((position - point).length for point in cord_points) < .001, flag.name

posts = named('MARKET BITES structural post')
assert len(posts) == 4
for post in posts:
    corners = [post.matrix_world @ Vector(p) for p in post.bound_box]
    top = sum(corners, Vector()) / len(corners)
    top.z = max(p.z for p in corners)
    heights = [surface_below(panel, top) for panel in named('MARKET BITES canvas awning')]
    assert any(h is not None and -.001 <= h - top.z <= .012 for h in heights), post.name

for prefix in ('Pleated cupcake liner', 'Star-piped buttercream', 'Over-under willow strips'):
    parts = named(prefix)
    assert parts and all(mat.get('village_live_material') for part in parts
                         for mat in part.data.materials), prefix

# The crust, wrapper and seal are real closed meshes. Each piece also has its own profile.
for prefix, count in (('Hand-rolled bagel', 4), ('Hand-twisted pretzel', 2),
                      ('Hand-pinched dumpling', 6), ('Yogurt tub · foil seal and pull tab', 2)):
    objects = named(prefix)
    assert len(objects) == count, prefix
    dimensions = {tuple(round(value, 4) for value in obj.dimensions) for obj in objects}
    assert len(dimensions) >= count - (prefix.startswith('Yogurt')), prefix
    for obj in objects:
        topology = bmesh.new()
        topology.from_mesh(obj.data)
        closed = all(edge.is_manifold for edge in topology.edges)
        topology.free()
        assert closed, obj.name

leaves = named('Salad · curled lettuce leaf')
assert len(leaves) == len(named('Salad · tapered lettuce rib')) == 22
assert all(leaf.dimensions.z > .060 for leaf in leaves)
assert len(named('Butter parcel · overlapping end folds')) == 4
assert all(len(named(name + ' · crimped spice pouch')) == 1 for name in ('PAPRIKA', 'PEPPER'))
print('MARKET_CLOSEUPS_PASS contact, lettering, folded packaging, hand-shaped food and salad geometry')
