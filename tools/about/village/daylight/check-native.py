"""Reopen the complete shared-daylight world and verify source preservation."""
import bpy, hashlib, json, sys
from pathlib import Path
from mathutils import Matrix, Vector
from mathutils.bvhtree import BVHTree
sys.path.insert(0, str(Path(__file__).resolve().parent))
from common import *
from kitchens import HOUSES, bake_kitchen
from stock_pot import EXCHANGE, PREFIX, collect, batch_name
from glass import glass_revision, bounds, label
from bedroom_watches import DESIGNS
from lunchroom import lunchroom_revision
from bedroom_details import bedroom_revision
from kitchen_island import COLLECTION, COOKING_STATION, APPLIANCES, PERIMETER, island_revision

path = DAY/'models/terraced-village-daylight.blend'
bpy.ops.wm.open_mainfile(filepath=str(path), load_ui=False, use_scripts=False)
scene = bpy.context.scene
# Match the editable collection against the single full-resolution world export.
data = (DAY/'models/world.glb').read_bytes()
gltf = json.loads(data[20:20 + int.from_bytes(data[12:16], 'little')])
painted = scene.collection.children[PAINTED_SCENERY]
exchange = painted.children[EXCHANGE]
assert not exchange.library and all(not c.library for c in exchange.children)
assert all(not o.library and (o.data is None or not o.data.library) for o in exchange.all_objects)
assert all(o.type not in {'CAMERA', 'LIGHT'} for o in exchange.all_objects)
originals = {o for group in exchange.children for o in group.all_objects}
assert any(o.type == 'FONT' and o.data.body == 'Bouillon Boulevard' for o in originals)
assert all('walkable' in o for o in originals if o.type != 'EMPTY')
kitchens = [(painted.children[title], prefix) for title, prefix in HOUSES.values()]
for room, prefix in kitchens:
    assert not room.library
    originals.update(room.all_objects)
    for obj in room.all_objects:
        assert not obj.library and obj.type in {'EMPTY', 'MESH', 'CURVE', 'FONT'}
        if obj.type != 'EMPTY':
            assert obj['batch'] and 'walkable' in obj
# The walk and footings are authored directly, like the rest of the painted landscape.
authored = {o.name:o for o in painted.all_objects if o.type=='MESH' and o not in originals}
scenery = [n for n in gltf['nodes'] if 'walkable' in n.get('extras', {}) and 'mesh' in n]
assert len(scenery) == len({n['name'] for n in scenery})
prefixes = tuple(prefix + ' · ' for _, prefix in kitchens)
baked_kitchens = {n['name']: n for n in scenery if n['name'].startswith(prefixes)}
scenery = [n for n in scenery if n['name'] not in baked_kitchens]
baked_shop = {n['name']:n for n in scenery if n['name'].startswith(PREFIX) and n['name'] not in authored}
scenery = [n for n in scenery if n['name'] not in baked_shop]
assert authored and set(authored) == {n['name'] for n in scenery}
assert authored[PREFIX+'Limestone walk']['walkable'] and authored[PREFIX+'Footings']['walkable']
for node in scenery:
    obj = authored[node['name']]
    obj.data.calc_loop_triangles()
    primitives = gltf['meshes'][node['mesh']]['primitives']
    assert len(obj.data.loop_triangles) == sum(gltf['accessors'][p['indices']]['count']//3 for p in primitives), obj.name
    assert bool(obj['walkable']) == node['extras']['walkable'], obj.name
cottage = scene.collection.children[PAINTED_SCENERY].children['The Unmelted Cottage']
assert not cottage.library
for part in ('Cottage shell', 'Cottage shell · window glass', 'Prep island', 'Back door', 'Porch', 'Limestone walk'):
    assert cottage.objects['Unmelted · ' + part]['walkable'], part
for part in ('Sandwich and kimchi', 'Sign · Tavern sign', 'Ground shadow'):
    assert not cottage.objects['Unmelted · ' + part]['walkable'], part
shop = scene.collection.children[PAINTED_SCENERY].children['Chilli Jam Kitchen']
assert not shop.library
for part in ('Shopfront', 'Windows · window glass', 'Floor', 'Island', 'Dining room', 'Limestone walk', 'Paving'):
    assert shop.objects['Chilli Jam · ' + part]['walkable'], part
for part in ('Chilli jam and prep', 'Bowl flip', 'Lettering', 'Ground shadow'):
    assert not shop.objects['Chilli Jam · ' + part]['walkable'], part
club = scene.collection.children[PAINTED_SCENERY].children['The Sauce']
assert not club.library
for part in ('Limestone walk', 'Red carpet', 'Entrance and floor', 'Dining walls', 'Dining furniture',
             'Pass', 'Red kitchen', 'Blue kitchen', 'Stores', 'Roof', 'Receiving bay'):
    assert club.objects['The Sauce · ' + part]['walkable'], part
for part in ('House sauce', 'Printed labels', 'Lettering', 'Place settings', 'Ground shadow'):
    assert not club.objects['The Sauce · ' + part]['walkable'], part
# Each bottle has a body, lid and tamper band. The paper wraps share a separate textured mesh.
assert club.objects['The Sauce · House sauce']['source_parts'] == 266 * 3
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
perimeter = kitchen.children[PERIMETER]
sections = (island, station, appliances, perimeter)
for section in sections:
    assert len(section.objects) == section['source_object_count'] + section['detail_objects']
for prefix, count in [('Hood · recessed task light', 2), ('Hood · expanded metal grease filter', 1),
                      ('Hood · folding pull tab', 1), ('Onion · lifted papery scale', 3),
                      ('Basil · arching stem', 8), ('Cabinet · stepped Shaker front', 11),
                      ('Cabinet · turned handle mount', 22), ('Backsplash · row', 60)]:
    assert sum(label(o.name).startswith(prefix) for o in perimeter.objects) == count, prefix
# The lights and filter must be visible through actual openings from below.
apron = perimeter.objects['Hood · pierced rolled apron']
apron_tree = BVHTree.FromPolygons([v.co for v in apron.data.vertices], [p.vertices[:] for p in apron.data.polygons])
inverse = apron.matrix_world.inverted()
up = Vector((0, 0, 1))
for part in perimeter.objects:
    if not part.name.startswith(('Hood · recessed task light', 'Hood · expanded metal grease filter')):
        continue
    lo, hi = bounds(part)
    origin = (lo + hi) / 2 - up * .15
    assert apron_tree.ray_cast(inverse @ origin, inverse.to_3x3() @ up, .3)[0] is None, part.name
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

def surface_tree(obj):
    return BVHTree.FromPolygons([obj.matrix_world @ vertex.co for vertex in obj.data.vertices],
                                [face.vertices[:] for face in obj.data.polygons])

# From above, the inset bowl and drain must be visible through both the quartz
# and the supporting cabinet. A solid slab would otherwise render over the sink.
bowl = perimeter.objects['Sink · inset basin']
quartz = next(o for o in worktops if label(o.name).startswith('Continuous right'))
cabinet = next(o for o in perimeter.objects if label(o.name) == 'Mixer cabinet · body')
lo, hi = bounds(bowl)
sample = (lo + hi) / 2
sample.x += .16
sample.z = hi.z + .05
down = Vector((0, 0, -1))
for obj in (quartz, cabinet):
    assert surface_tree(obj).ray_cast(sample, down, .30)[0] is None, obj.name
inner = surface_tree(bowl).ray_cast(sample, down, .30)[0]
assert inner is not None and hi.z - inner.z > .16
button = perimeter.objects['Drain · lift button']
center = sum(bounds(button), Vector()) / 2
center.z = sample.z
assert surface_tree(bowl).ray_cast(center, down, .30)[0] is None
assert perimeter.objects.get('Faucet · swept gooseneck spout')
foot_lo, foot_hi = bounds(perimeter.objects['Soap · exposed stoneware foot'])
counter_hit = surface_tree(quartz).ray_cast((foot_lo + foot_hi) / 2, down, .025)[0]
assert counter_hit is not None and abs(counter_hit.z - foot_lo.z) < .001
# The first and last rings of the lead terminate inside the molded connector boots.
cord = perimeter.objects['Espresso lead · flexible cord']
for cap, part in zip(cord.data.polygons[-2:], ('Espresso lead · plug strain relief', 'Espresso lead · rear cable gland')):
    end = cord.matrix_world @ cap.center
    lo, hi = bounds(perimeter.objects[part])
    assert all(lo[i] <= end[i] <= hi[i] for i in range(3)), part
towel_lo, towel_hi = bounds(perimeter.objects['Towel · draped striped linen'])
assert any(lo.x < towel_lo.x < towel_hi.x < hi.x and towel_lo.y < lo.y < towel_hi.y
           and 0 < towel_hi.z - hi.z < .012
           for lo, hi in (bounds(o) for o in perimeter.objects if o.name.startswith('Cabinet · arched brass pull')))
for side, direction in [('Left', Vector((-1, 0, 0))), ('Right', Vector((0, 1, 0)))]:
    stops = [o for o in perimeter.objects if o.name.startswith(side + ' window · beveled glazing stop')]
    assert len(stops) == 4
    for stop in stops:
        center = sum(bounds(stop), Vector()) / 2
        assert surface_tree(stop).ray_cast(center - direction * .1, direction, .2)[0] is None
    assert perimeter.objects.get(side + ' window · deep profiled sill')
    assert perimeter.objects.get(side + ' window · swept latch lever')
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
bedroom = bpy.data.collections['WORLD_SOURCE_bedroom']
assert bedroom['bedroom_revision'] == bedroom_revision()
plate = bedroom.objects['Keyboard · punched aluminium switch plate']
assert plate.modifiers.get('Deburred edges') and plate.active_material
bank = bedroom.objects['Keyboard · part-populated switch bank']
assert bank.get('bake_group') == 'workbench'
# Verify the caps and exposed switches actually line up with the 65 original sockets.
keys_tree = surface_tree(bank)
sockets = [o for o in bedroom.objects if label(o.name).startswith('PCB hot swap socket')]
assert len(sockets) == 65
tops = []
for socket in sockets:
    center = sum(bounds(socket), Vector()) / 2
    hit = keys_tree.ray_cast(center + Vector((0, 0, .04)), down, .045)[0]
    if hit is not None:
        tops.append(hit.z - center.z)
assert len(tops) == 36 and sum(z > .014 for z in tops) == 30
throw = next(o for o in bedroom.objects if label(o.name).startswith('Taupe throw'))
assert throw.get('bake_group') == 'textiles' and len({p.material_index for p in throw.data.polygons}) == 2
graph = bpy.context.evaluated_depsgraph_get()

# Check the rebuilt fittings in native room coordinates before opening the packed world.
for prefix, count in [('Nightstand · overhanging walnut top', 2), ('Lamp · shade support', 6),
                      ('Book · rounded cloth spine', 8), ('Shuttle · sixteen feather vanes', 1),
                      ('Iron · spring cradle', 1), ('Solder · wound silver wire', 1)]:
    assert sum(o.name.startswith(prefix) for o in bedroom.objects)==count, prefix
for prefix,count in [('Pitcher · formed stainless handle',1), ('French press · woven plunger screen',1),
                     ('Card carton · folded dust flaps',5), ('Card carton · glued side seam',5),
                     ('Dumbbell · diamond-cut grip',4), ('Jump rope · swivel ferrule',2),
                     ('Extractor · formed wire guard',1), ('Keycap puller · sprung jaws',2),
                     ('Lubricant · lid print',4)]:
    matches=[o for o in bedroom.objects if o.name.startswith(prefix) and not o.hide_render]
    assert len(matches)==count and all(len(o.data.polygons)>0 for o in matches), prefix
# Sample the closed rug mesh at its supports. The unweighted pile should rise around each foot.
rug = next(o for o in bedroom.objects if label(o.name).startswith('Lounge rounded oatmeal'))
rug_tree = surface_tree(rug)
feet = [o for o in bedroom.objects if label(o.name).startswith(
    ('Lounge felt foot pad', 'Lounge table felt foot', 'Raincoat penguin felt foot'))]
assert len(feet) == 13
for foot in feet:
    lo, hi = bounds(foot)
    middle = (lo + hi) / 2
    surface = rug_tree.ray_cast(middle + Vector((0, 0, .2)), Vector((0, 0, -1)), .3)[0]
    assert surface is not None and abs(surface.z - lo.z) < .002, foot.name
free = rug_tree.ray_cast(rug.matrix_world @ Vector((0, 0, .4)), Vector((0, 0, -1)), .5)[0]
assert free is not None and free.z - surface.z > .009
boards = [o for o in bedroom.objects if label(o.name).startswith('Walnut plank ')]
assert len(boards) == len({tuple(o.data.attributes['BoardCut'].data[0].vector) for o in boards}) == 95
trim = [o for o in bedroom.objects if label(o.name).startswith('Walnut skirting with joined corn')]
assert len(trim) == 2
# Both profile cuts must meet on the diagonal, without coplanar end caps.
ends = [[o.matrix_world @ v.co for v in o.data.vertices if (o.matrix_world @ v.co).x < -3.0
         and (o.matrix_world @ v.co).y > 3.0] for o in trim]
assert len(ends[0]) == len(ends[1]) > 8
assert all(.0005 < min((a-b).length for b in ends[1]) < .001 for a in ends[0])
mounts = [o for o in bedroom.objects if o.name.startswith('Nightstand · spun pull backplate')]
drawers = [o for o in bedroom.objects if 'bedside chest inset drawer' in label(o.name)]
assert len(drawers) == 6 and len(mounts) == 12
for front in drawers:
    lo, hi = bounds(front)
    pair = [o for o in mounts if lo.x < o.location.x < hi.x and lo.z < o.location.z < hi.z]
    assert len(pair) == 2 and all(abs(bounds(o)[1].y - lo.y) < .001 for o in pair), front.name

# Inspect the assembled notebook, articulated chair, plush grips and sash hardware.
book = next(o for o in bedroom.objects if label(o.name)=='Recipe notebook linen cover')
pages = bedroom.objects['Notebook · gathered pages']
lower = bedroom.objects['Notebook · lower cover board']
assert abs(bounds(lower)[1].z-bounds(pages)[0].z)<.0004 and abs(bounds(pages)[1].z-bounds(book)[0].z)<.0004
assert any(abs(bounds(top)[1].z-bounds(lower)[0].z)<.0004
           and all(bounds(top)[0][axis]<=bounds(lower)[0][axis]<bounds(lower)[1][axis]<=bounds(top)[1][axis]
                   for axis in (0,1))
           for top in bedroom.objects if top.name.startswith('Nightstand · overhanging walnut top'))
assert len([o for o in bedroom.objects if o.name.startswith('Desk chair · pivot bearing')])==2
pillow_shells=[o for o in bedroom.objects if label(o.name).startswith(('Front cream cushion','Large sleeping pillow')) and o.type=='MESH']
assert len(pillow_shells)==4 and all(o.active_material.name.startswith('Pillow · ivory percale') for o in pillow_shells)
assert len([o for o in bedroom.objects if o.name.startswith('Flipper · running stitch')])==4
for wing_prefix,prop_prefix in [('Desk penguin keycap holding','Desk penguin tiny purple keycap'),
                               ('Baker plush rolling-pin-holding','Baker miniature rolling pin hand')]:
    wings=[o for o in bedroom.objects if label(o.name).startswith(wing_prefix)]
    props=[surface_tree(o) for o in bedroom.objects if label(o.name).startswith(prop_prefix)]
    assert len(wings)==2 and all(any(surface_tree(w).overlap(prop) for prop in props) for w in wings), wing_prefix
cuffs=[o for o in bedroom.objects if label(o.name).startswith('Raincoat penguin soft sleeve')]
assert len(cuffs)==2 and all({p.material_index for p in o.data.polygons}=={0,1} for o in cuffs)
mount=next(o for o in bedroom.objects if label(o.name)=='Window latch mounting plate')
plate_tree=surface_tree(mount)
fixings=[o for o in bedroom.objects if o.name.startswith('Window · countersunk fixing')]
assert len(fixings)==2
for screw in fixings:
    into_sash = screw.matrix_world.to_3x3() @ Vector((0,0,-1))
    eye = screw.matrix_world @ Vector((0,0,.012))
    assert plate_tree.ray_cast(eye,into_sash,.03)[0] is None, 'The countersink must pass through the plate'
    drive = surface_tree(screw)
    at_center = drive.ray_cast(eye,into_sash,.03)[3]
    at_rim = drive.ray_cast(eye+screw.matrix_world.to_3x3()@Vector((.0024,0,0)),into_sash,.03)[3]
    assert at_center > at_rim+.0005, 'The screw drive must be recessed'

# Probe the vessel in its own axes. The opening reaches the floor, the heel is
# wider than the shoulder, and both ends of the strap terminate in the sheet.
jug = next(o for o in bedroom.objects if label(o.name) == 'Stainless milk steaming jug')
shell = surface_tree(jug)
mouth = jug.matrix_world @ Vector((.600, .025, .760))
floor_hit = shell.ray_cast(mouth, down, .15)[0]
assert floor_hit is not None and .618 < floor_hit.z < .621, 'Open milk pitcher'
widths = []
for z in (.633, .745):
    probe = jug.matrix_world @ Vector((.600, -.065, z))
    widths.append(shell.ray_cast(probe, Vector((0, 1, 0)), .08)[3])
assert widths[1] - widths[0] > .006, 'Tapered pitcher wall'
strap = bedroom.objects['Pitcher · formed stainless handle']
for cap in strap.data.polygons[-2:]:
    for vertex in cap.vertices:
        tip = strap.matrix_world @ strap.data.vertices[vertex].co
        surface, normal, _, distance = shell.find_nearest(tip)
        assert distance < .001 and (tip - surface).dot(normal) <= .00005, 'Pitcher handle attachment'
basket_floor=bedroom.objects['Basket · perforated steel floor']
sieve=surface_tree(basket_floor)
hole_center=basket_floor.matrix_world @ Vector((.870,.046,.632))
assert sieve.ray_cast(hole_center,down,.01)[0] is None, 'Basket perforations must pass through the plate'
assert sieve.ray_cast(hole_center+Vector((.0011,0,0)),down,.01)[0] is not None
guard=bedroom.objects['Extractor · formed wire guard']
cartridge=bedroom.objects['Extractor · open honeycomb cartridge']
assert bounds(guard)[0].x > bounds(cartridge)[1].x, 'Guard must stand clear of the recessed filter'
rope=bedroom.objects['Jump rope · six braided strands']
assert {face.material_index for face in rope.data.polygons}=={0,1}
phone = next(o for o in bedroom.objects if label(o.name)=='Nightstand smartphone rounded ca')
top = max((o for o in bedroom.objects if o.name.startswith('Nightstand · overhanging walnut top')),
          key=lambda o:o.matrix_world.translation.x)
assert abs(bounds(phone)[0].z-bounds(top)[1].z)<.001 and bounds(top)[0].x<bounds(phone)[0].x
assert all(o.hide_render for o in bedroom.objects if label(o.name).startswith('Laptop Rust code token'))
cord = next(o for o in bedroom.objects if label(o.name)=='Connected bedside charging cable')
points = cord.data.splines[0].bezier_points
for point, connector in ((points[0], 'Phone ivory charging plug'), (points[-1], 'Charger cable plug shell')):
    tip = cord.matrix_world @ point.co
    lo, hi = bounds(next(o for o in bedroom.objects if label(o.name)==connector))
    assert all(lo[i] <= tip[i] <= hi[i] for i in range(3)), connector
tubes = [o for o in bedroom.objects if label(o.name).startswith('Badminton shuttle tube cardboard')]
assert len(tubes)==3
assert all(o.hide_render for o in bedroom.objects if label(o.name).startswith('Shuttle tube printed band'))
for prefix, count in [('Subaxia · rubber outsole and tread',2), ('Subaxia · fused quarter ribs',4),
                      ('Subaxia · yellow double-arrow badge',4), ('Subaxia · scalloped toe guard',2),
                      ('Subaxia · heel pull',2), ('Subaxia · quarter transfer',4),
                      ('Subaxia · crossed black lace',18), ('Subaxia · tongue binding',2)]:
    assert sum(o.name.startswith(prefix) and not o.hide_render and len(o.data.polygons)>0 for o in bedroom.objects)==count, prefix
for foot in ('Left shoe', 'Right shoe'):
    midsole = next(o for o in bedroom.objects if label(o.name).startswith(foot+' sculpted white cush'))
    assert {midsole.data.materials[p.material_index].name for p in midsole.data.polygons} == {
        'Subaxia · carbon grip rubber', 'Subaxia · fluorescent yellow', 'Subaxia · hot pink heel foam'}
for tube in tubes:
    lip = tube.matrix_world @ Vector((0,0,.188))
    assert surface_tree(tube).ray_cast(lip, down, .04)[0] is None, 'Closed shuttle tube mouth'
assert sum(o.get('bake_group')=='smallprops' and label(o.name).startswith('Display case additional ivory')
           for o in bedroom.objects) >= 60

# Check each face from a reachable standing position in front of the shelf.
parts = {label(o.name): o for o in bedroom.objects}
eye = Vector((1.48, 2.05, 1.703))
case_parts = [surface_tree(o.evaluated_get(graph)) for o in bedroom.objects
              if label(o.name).startswith(('Watch box front or back', 'Watch box side', 'Watch box lid',
                                           'Watch box brass latch', 'Watch box individual compartment'))
              and o.type == 'MESH']
for i in range(1, 7):
    dial = parts[f'Watch box collector watch {i} dial']
    design = DESIGNS[i-1][0]
    body = bedroom.objects['Watch · ' + design]
    assert body.matrix_world == dial.matrix_world and body.data.polygons
    uv = dial.data.uv_layers['UVMap'].data
    tiles = {(int(p.uv.x*3), 1-int(p.uv.y*2)) for p in uv}
    assert tiles == {((i-1)%3, (i-1)//3)}, design
    direction = dial.matrix_world.translation - eye
    normal = dial.matrix_world.to_quaternion() @ Vector((0, 0, 1))
    assert normal.dot(-direction.normalized()) > .7, dial.name
    assert all(tree.ray_cast(eye, direction.normalized(), direction.length)[0] is None
               for tree in case_parts), dial.name
for title in ('League of Legends', 'Overwatch'):
    backing = parts[f'{title} walnut backing']
    gap = bounds(parts['Back solid plaster wall'])[0].y - bounds(backing)[1].y
    assert 0 <= gap < .002, (title, gap)
    print_panel, = [o for o in bedroom.objects if label(o.name).startswith(title + ' printed')]
    assert print_panel.get('bake_group') == 'prints' and print_panel.data.uv_layers.get('UVMap')

def equipment_surface(obj):
    # The carbon hoop and the sewn welts are beveled curves in the native model.
    evaluated = obj.evaluated_get(graph)
    mesh = evaluated.to_mesh()
    vertices = [evaluated.matrix_world @ v.co for v in mesh.vertices]
    tree = BVHTree.FromPolygons(vertices, [p.vertices[:] for p in mesh.polygons])
    evaluated.to_mesh_clear()
    return tree, vertices

blockers = [equipment_surface(o)[0] for o in bedroom.objects if o.type != 'EMPTY' and
            label(o.name).startswith(('Yonex ', 'Bag rubber protective foot', 'Finished open wall end post'))]
for obj in bedroom.objects:
    if obj.type == 'EMPTY' or not label(obj.name).startswith(('Badminton racket ', 'Badminton grip spiral', 'Badminton shaft silver')):
        continue
    tree, vertices = equipment_surface(obj)
    assert not any(tree.overlap(blocker) for blocker in blockers), obj.name
    if obj == parts['Badminton racket oval carbon rim']:
        contact = min(vertices, key=lambda v: v.x)
        assert surface_tree(parts['Left solid plaster wall']).find_nearest(contact)[3] < .003
    elif obj == parts['Badminton racket butt cap']:
        contact = min(vertices, key=lambda v: v.z)
        assert any(surface_tree(o).ray_cast(contact + Vector((0, 0, .001)), down, .004)[0] is not None
                   for o in bedroom.objects if label(o.name).startswith('Walnut plank '))

# A pleat may look fine in silhouette while the mattress pokes through its face.
duvet = next(o for o in bedroom.objects if label(o.name).startswith('Ivory duvet')).evaluated_get(graph)
mattress = next(o for o in bedroom.objects if label(o.name) == 'Pillowy mattress').evaluated_get(graph)
for face, _ in surface_tree(duvet).overlap(surface_tree(mattress)):
    assert (duvet.matrix_world @ duvet.data.polygons[face].center).y > .65, 'Mattress visible at duvet foot'
# The two plush toys settle into the fabric. Check the lowest sole-to-cloth
# distance over each foot, since a stuffed foot does not have a flat bottom.
for surface, feet in [('Ivory duvet', 'Penguin plush felt foot'), ('Lounge chair deep seat', 'Foot.')]:
    cushion = surface_tree(next(o for o in bedroom.objects if label(o.name).startswith(surface)))
    pair = [o for o in bedroom.objects if label(o.name).startswith(feet)]
    assert len(pair) == 2
    for foot in pair:
        gaps = []
        for vertex in foot.data.vertices:
            sole = foot.matrix_world @ vertex.co
            hit = cushion.ray_cast(sole - down * .1, down, .3)[0]
            if hit is not None:
                gaps.append(sole.z - hit.z)
        assert -.018 < min(gaps) < .004, (foot.name, min(gaps))
office = bpy.data.collections['WORLD_SOURCE_office']
def office_part(prefix):
    parts = [o for o in office.all_objects if label(o.name).startswith(prefix)]
    assert len(parts) == 1, prefix
    return parts[0]
office_floor = bounds(office_part('Floor oak plank 00-00'))[1].z
desk_top = bounds(office_part('Ivory desk softly rounded workto'))[1].z
seat_top = bounds(office_part('Chair padded contoured waterfall'))[1].z
assert .75 < desk_top - office_floor < .77
assert .46 < seat_top - office_floor < .48
assert abs(bounds(office_part('Sage wool desk mat'))[0].z - desk_top) < .002
assert sum(o.get('variant') == 'penguini' for o in office.all_objects) == 1
office_plates = [o for o in office.all_objects if label(o.name).startswith('Cookery bookplate')]
assert len(office_plates) == 62
# Spot-check the two different substrates: transfers on bare spines and paper
# inserts on the west-facing card holders beneath the window.
assert any((bounds(o)[1] - bounds(o)[0]).z < .025 for o in office_plates)
assert any((bounds(o)[1] - bounds(o)[0]).z > .12 for o in office_plates)
lunchroom = bpy.data.collections['WORLD_SOURCE_corporate-office']
assert lunchroom['lunchroom_revision'] == lunchroom_revision()
for prefix, count in [('Deli wedge · country bread', 16), ('Deli wedge · folded ham', 16),
                      ('Deli wedge · ruffled lettuce', 16), ('Fruit · ridged banana', 2),
                      ('Linen · folded lunch napkin', 4), ('Fridge · handwritten lunch note', 3),
                      ('Workstation · illuminated editor', 3)]:
    assert sum(obj.name.startswith(prefix) for obj in lunchroom.objects) == count, prefix

panels = [o for o in lunchroom.objects if o.name.startswith('Workstation · illuminated editor')]
posts = [o for o in lunchroom.objects if label(o.name).startswith('Monitor stand support')]
assert len(posts) == len(panels) == 3
for panel in panels:
    post = min(posts, key=lambda o: abs(bounds(o)[0].y - panel.location.y))
    assert bounds(post)[1].x < bounds(panel)[0].x - .01, 'Stand covers editor text'
wall = surface_tree(lunchroom.objects['Office · continuous workstation wall'])
for y, z, solid in [(2, 2, False), (-1, 1.28, True), (2, 1, True), (2, 3.5, True)]:
    hit = wall.ray_cast(Vector((-4, y, z)), Vector((-1, 0, 0)), 1)[0]
    assert (hit is not None) == solid, 'Workstation wall and window opening'
assert lunchroom.objects.get('Lunch · glazed serving platter')

grille = lunchroom.objects['Microwave · perforated door liner']
grille_tree = surface_tree(grille)
for local_x, expected_hit in [(0., False), (.0055, True)]:
    origin = grille.matrix_world @ Vector((local_x, -.04, .00615))
    hit = grille_tree.ray_cast(origin, Vector((0, 1, 0)), .05)[0]
    assert (hit is not None) == expected_hit, 'Microwave perforations'
strainer = lunchroom.objects['Sink · slotted basket strainer']
strainer_tree = surface_tree(strainer)
for angle, expected_hit in [(math.radians(12), False), (math.radians(24), True)]:
    origin = strainer.matrix_world @ Vector((.022 * math.cos(angle), .022 * math.sin(angle), .035))
    hit = strainer_tree.ray_cast(origin, Vector((0, 0, -1)), .05)[0]
    assert (hit is not None) == expected_hit, 'Open slots in sink strainer'

# From the front, the full cup rim and handle fit ahead of the bay's back wall.
chassis = surface_tree(lunchroom.objects['Espresso · recessed chassis'])
for x in (-1.297, -1.25, -1.205, -1.16):
    for z in (1.012, 1.082):
        hit = chassis.ray_cast(Vector((x, 2.84, z)), Vector((0, 1, 0)), .45)[0]
        assert hit is not None and hit.y > 3.10, 'Cup clips the espresso machine'
for y in (2.95, 3.025):
    assert chassis.ray_cast(Vector((-1.25, y, 1.20)), Vector((0, 0, 1)), .14)[0] is not None
clean = [o for o in lunchroom.objects if label(o.name).startswith('Pantry clean mug')]
assert len(clean) == 6 and not any('coffee' in o.name for o in clean)
assert any(label(o.name).startswith('Coffee cup under spout coffee') for o in lunchroom.objects)

keyboards = [o for o in lunchroom.objects if o.name.startswith('Keyboard · printed keycaps')]
assert len(keyboards) == 3
for board in keyboards:
    keys = board.data.polygons
    assert len(keys) == 61 and board.data.uv_layers.get('LunchroomPrint')
    # Q, A and Z step to the right as the left modifiers widen.
    assert keys[15].center.x < keys[29].center.x < keys[42].center.x
    space = [board.data.vertices[i].co.x for i in keys[56].vertices]
    assert max(space)-min(space) > .20
assert sum(o.name.startswith('Planner · recipe test notes') for o in lunchroom.objects) == 2
jug = lunchroom.objects['Cooler · ribbed refill bottle']
water = lunchroom.objects['Cooler · water and meniscus']
assert water.active_material != jug.active_material
assert .48 < (bounds(water)[1].z-bounds(jug)[0].z)/(bounds(jug)[1].z-bounds(jug)[0].z) < .65
grate = surface_tree(lunchroom.objects['Cooler · slotted drip grate'])
basin = surface_tree(lunchroom.objects['Cooler · catch basin and lip'])
for x,solid in [(-2.30,True),(-2.29,False)]:
    origin = Vector((x,2.84,.725))
    assert (grate.ray_cast(origin,down,.04)[0] is not None) == solid
    assert basin.ray_cast(origin,down,.07)[0].z < .68

masters = {stop['id']: stop['master'] for stop in LAYOUT['stops']}
for source in receipts:
    collection = bpy.data.collections[source['collection']]
    master = masters[source['id']]
    if master != source['source']:
        archived = REPO / source['source']
        assert hashlib.sha256(archived.read_bytes()).hexdigest() == source['sha256'], archived
    expected = hashlib.sha256((REPO / master).read_bytes()).hexdigest()
    assert collection['source_sha256'] == expected, f"Rebuild daylight world for {source['id']}"
    expected_count = source['objects'] if expected == source['sha256'] else collection['assembled_objects']
    additions = sum(s['detail_objects'] for s in sections) if collection == kitchen else 0
    if source['id'] == 'corporate-office':
        additions += collection['lunchroom_object_delta']
    if collection == bedroom:
        # Twenty loose lattice rails became one punched plate and one populated switch bank.
        # Each original watch had 22 meshes, four curves and an empty. The replacement has a body and dial.
        additions = 2 - 20 + len(DESIGNS) * (2 - 27) + sum(bool(o.get('bedroom_prop_detail')) for o in bedroom.objects)
    assert len(collection.all_objects) == expected_count + additions, collection.name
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
# Campfire Crumbs models the openings in the master. Verify the assembled
# shell and visible siding without depending on the count of legacy booleans.
campsite = bpy.data.collections['WORLD_SOURCE_riverside-campsite']
glazing = [o for o in campsite.objects if o.type == 'MESH' and
           any(m and label(m.name) == 'Cabin clear glazing' for m in o.data.materials)]
assert len(glazing) == 6
backing = [o for o in campsite.objects if o.type == 'MESH' and label(o.name).startswith(
    ('Cabin enclosed body', 'Front lapped cedar siding', 'Right lapped cedar siding',
     'Four-panel door', 'Recessed lower door panel'))]
assert len(backing) > 60
campsite_backings = []
for obj in backing:
    mesh = obj.data
    campsite_backings.append((obj.name, BVHTree.FromPolygons(
        [obj.matrix_world @ v.co for v in mesh.vertices],
        [tuple(p.vertices) for p in mesh.polygons])))
campsite_window_rays = 0
for pane in glazing:
    assert pane.active_material.get('village_clear_glass')
    lo, hi = bounds(pane)
    span = hi-lo
    depth_axis = 0 if span.x < span.y else 1
    width_axis = 1-depth_axis
    direction = Vector((0,0,0))
    direction[depth_axis] = 1
    for across, up in ((-.22,-.22),(-.22,.22),(.22,-.22),(.22,.22)):
        origin = (lo+hi)/2-.22*direction
        origin[width_axis] += span[width_axis]*across
        origin.z += span.z*up
        for name, tree in campsite_backings:
            assert tree.ray_cast(origin,direction,.44)[0] is None, (pane.name,name)
        campsite_window_rays += 1
assert campsite_window_rays == 24
garden = bpy.data.collections['WORLD_SOURCE_garden']
garden_panes = [o for o in garden.objects if o.type == 'MESH' and o.active_material and
                label(o.active_material.name) == 'Clear cottage glass']
garden_walls = [o for o in garden.objects if label(o.name).startswith(
    ('Cottage · front wall', 'Cottage · front lap siding', 'Cottage · rear wall'))]
assert len(garden_panes) == 4 and len(garden_walls) > 25
garden_trees = [(label(o.name).startswith('Cottage · rear wall'), BVHTree.FromPolygons(
    [o.matrix_world @ v.co for v in o.data.vertices], [tuple(p.vertices) for p in o.data.polygons]))
    for o in garden_walls]
garden_window_rays = 0
for pane in garden_panes:
    assert pane.active_material.get('village_clear_glass')
    lo, hi = bounds(pane)
    for x, z in ((-.22,-.22),(-.22,.22),(.22,-.22),(.22,.22)):
        origin = (lo+hi)/2 + Vector(((hi.x-lo.x)*x,-.10,(hi.z-lo.z)*z))
        hits = [is_rear for is_rear, tree in garden_trees if tree.ray_cast(origin,(0,1,0),1.4)[0]]
        assert hits == [True], (pane.name,hits)
        garden_window_rays += 1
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
assert opening_rays>=2 and garden_window_rays==16 and terrain['clear_window_openings']==32 + wayside_windows
report = dict(glass_revision=glass_revision(),clear_cottage_window_openings=terrain.get('clear_window_openings'),clear_backing_rays=opening_rays,native_world_reopened=True, model_instances=len(instances),
    native_objects=sum(len(o.instance_collection.all_objects) for o in instances),
    shared_suns=1, lighting=CONFIG, original_master_hashes_verified=len(receipts),
    world_meshes=len(terrain.objects), matte_world_materials=True, preserved_edge_normals=True,
    portable_images=True, external_libraries=0, walking_camera_preserved=True,
    sha256=hashlib.sha256(path.read_bytes()).hexdigest(), bytes=path.stat().st_size)
report['authored_campsite_window_rays'] = campsite_window_rays
report['authored_garden_window_rays'] = garden_window_rays
report['bedroom_revision'] = bedroom_revision()
report['lunchroom_revision'] = lunchroom_revision()
report['island_revision'] = island_revision()
report['island_objects'] = len(island.objects)
report['cooking_station_objects'] = len(station.objects)
report['appliance_objects'] = len(appliances.objects)
report['perimeter_objects'] = len(perimeter.objects)
report['stone_path_geometry_sha256']=path_revision()
report['vegetation_geometry_sha256']=vegetation_revision()
report['signage_geometry_sha256']=signage_revision()
report['painted_scenery_meshes'] = len(authored)
# Check the in-memory bake last because it temporarily flattens the text and bevels.
batches, prints = collect(exchange)
assert len(prints) >= 3 and all(image.packed_file for image in prints.values())
assert len(baked_shop) == len(batches)
for key, data in batches.items():
    node = baked_shop[batch_name(key, batches)]
    assert node['extras']['walkable'] == key[2], key
    assert not (key[2] and node['extras'].get('stockPotDetail'))
    primitives = gltf['meshes'][node['mesh']]['primitives']
    assert len(data) == sum(gltf['accessors'][p['indices']]['count'] for p in primitives), node['name']
report['stock_pot_exchange_objects'] = len(exchange.all_objects)
report['stock_pot_exchange_batches'] = len(batches)
for room, prefix in kitchens:
    for obj in bake_kitchen(room, prefix):
        node = baked_kitchens.pop(obj.name)
        assert node['extras']['walkable'] == obj['walkable'], obj.name
        primitives = gltf['meshes'][node['mesh']]['primitives']
        assert len(obj.data.loops) == sum(gltf['accessors'][p['indices']]['count'] for p in primitives), obj.name
assert not baked_kitchens, list(baked_kitchens)
report['explore_kitchen_objects'] = {room.name: len(room.all_objects) for room, _ in kitchens}
(DAY/'source/native-verification.json').write_text(json.dumps(report, indent=2)+'\n')
print('DAYLIGHT_NATIVE_CHECK_PASS', json.dumps(report), flush=True)
