"""Verify the assembled Blender scene at standing-height sightlines and contacts."""
import sys
from pathlib import Path

import bpy
from mathutils import Vector
from mathutils.bvhtree import BVHTree

sys.path.insert(0, str(Path(__file__).resolve().parent))
from garden_geometry import world_bounds

scene = bpy.context.scene
scene.frame_set(160)
bpy.context.view_layer.update()
graph = bpy.context.evaluated_depsgraph_get()


def objects(prefix):
    return [obj for obj in scene.objects if obj.name.startswith(prefix) and not obj.hide_render]


def world_mesh(obj):
    evaluated = obj.evaluated_get(graph)
    mesh = evaluated.to_mesh()
    verts = [evaluated.matrix_world @ v.co for v in mesh.vertices]
    faces = [tuple(p.vertices) for p in mesh.polygons]
    evaluated.to_mesh_clear()
    return verts, faces


def tree_for(group):
    vertices, faces = [], []
    for obj in group:
        verts, polygons = world_mesh(obj)
        offset = len(vertices)
        vertices.extend(verts)
        faces.extend(tuple(index+offset for index in face) for face in polygons)
    return BVHTree.FromPolygons(vertices, faces)


panes = objects('Window softly reflective glazing') + objects('Back door glazing')
assert len(panes) == 4
front = tree_for(objects('Cottage · front wall')+objects('Cottage · front lap siding'))
rear = tree_for(objects('Cottage · rear wall and interior backdrop'))
for p in panes:
    shader = p.active_material.node_tree.nodes.get('Principled BSDF')
    assert shader.inputs['Transmission Weight'].default_value == 1
    assert shader.inputs['Roughness'].default_value == 0
    lo,hi = world_bounds(p)
    middle = (lo+hi)/2
    for x,z in ((-.22,-.22),(-.22,.22),(.22,-.22),(.22,.22)):
        point = middle+Vector(((hi.x-lo.x)*x,-.1,(hi.z-lo.z)*z))
        direction = Vector((0,1,0))
        assert front.ray_cast(point,direction,.51)[0] is None, p.name
        assert rear.ray_cast(point,direction,1.4)[0] is not None, p.name

# The two pots sit on the shelf, visible through the window above the grill.
shelf = scene.objects['Cottage · herb shelf']
shelf_lo,shelf_hi = world_bounds(shelf)
pots = objects('Cottage · herb pot')
assert len(pots) == 2
for pot in pots:
    lo,hi = world_bounds(pot)
    foot = [p for p in world_mesh(pot)[0] if p.z < lo.z+.001]
    assert foot and all(shelf_lo.x < p.x < shelf_hi.x and shelf_lo.y < p.y < shelf_hi.y for p in foot)
    assert abs(lo.z-shelf_hi.z) < .002
    x,y,z = (lo+hi)/2
    ray = (x,4.80,z)
    assert front.ray_cast(ray,(0,1,0),y-4.80)[0] is None
    assert tree_for([pot]).ray_cast(ray,(0,1,0),1.2)[0] is not None

grate = tree_for(objects('Grill cooking grate'))
patties = objects('Grill · hand-formed beef patty')
assert len(patties) == 4
heights = []
for patty in patties:
    lo,hi = world_bounds(patty)
    x,y,_ = (lo+hi)/2
    hits = [grate.ray_cast((x+i*.005,y,hi.z+.01),(0,0,-1),.15)[0] for i in range(-12,13)]
    assert any(hit is not None and abs(hit.z-lo.z)<.006 for hit in hits), patty.name
    heights.append(round(hi.z-lo.z,3))
assert len(set(heights)) == 4

pit_grate = tree_for(objects('Pit · cooking grate'))
brisket, = objects('Pit · pepper-crusted brisket')
# The bark wraps the entire roast, including the ends and the underside.
assert len(brisket.data.materials) == 1 and brisket.active_material.name == 'Pit · black pepper bark'
assert not objects('Pit · brisket fat seam')
edge_uses = {}
for face in brisket.data.polygons:
    for edge in face.edge_keys:
        edge_uses[edge] = edge_uses.get(edge,0)+1
assert all(uses == 2 for uses in edge_uses.values())
ribs, = objects('Pit · glazed pork rib rack')
chicken = objects('Grill · grilled chicken')
assert len(chicken) == 3 and len(objects('Pit · rib bone tip')) == 8
assert len(objects('Grill · drumstick bone')) == 2
assert world_bounds(brisket)[1].x < world_bounds(ribs)[0].x
for cooker,cover,food in (
    (pit_grate, tree_for(objects('Pit · open barrel lid')), [brisket,ribs]),
    (grate, tree_for(objects('Open curved stainless grill hood')), chicken),
):
    for item in food:
        assert item['bake_group'] == 'garden-barbecue', item.name
        solid = tree_for([item])
        assert not cover.overlap(solid), item.name
        lo,hi = world_bounds(item)
        contacts = []
        # Cast from below through the food and from above onto the grate at
        # the same XY positions. Check actual contact near the middle.
        for ix in range(1,10):
            for iy in range(1,10):
                x,y=lo.x+(hi.x-lo.x)*ix/10,lo.y+(hi.y-lo.y)*iy/10
                bottom=solid.ray_cast((x,y,lo.z-.15),(0,0,1),.4)[0]
                bar=cooker.ray_cast((x,y,hi.z+.02),(0,0,-1),.4)[0]
                if bottom is not None and bar is not None:
                    contacts.append(bottom.z-bar.z)
        assert contacts and -.004 < min(contacts) < .007, (item.name,contacts)
        target=(lo+hi)/2
        eye=Vector((target.x,1.55,1.84))
        direction=target-eye
        assert cover.ray_cast(eye,direction.normalized(),direction.length)[0] is None, item.name

# The lower billets sit on the steel shelf and the upper ones touch the pile.
shelf_low,shelf_high = world_bounds(objects('Firewood lower rack')[0])
billets = objects('Pit · split oak billet')
assert len(billets) == 10 and not objects('Split firewood log')
bottom = []
for billet in billets:
    lo,hi = world_bounds(billet)
    assert shelf_low.x < lo.x < hi.x < shelf_high.x
    assert shelf_low.y < lo.y < hi.y < shelf_high.y
    if abs(lo.z-shelf_high.z) < .001:
        bottom.append(billet)
assert len(bottom) == 6
stack = tree_for(bottom)
for billet in set(billets)-set(bottom):
    lo,hi = world_bounds(billet)
    solid = tree_for([billet])
    gaps = []
    for ix in range(1,30):
        for iy in range(1,20):
            x,y = lo.x+(hi.x-lo.x)*ix/30,lo.y+(hi.y-lo.y)*iy/20
            underside = solid.ray_cast((x,y,0),(0,0,1))[0]
            support = stack.ray_cast((x,y,1),(0,0,-1))[0]
            if underside is not None and support is not None:
                gaps.append(underside.z-support.z)
    assert gaps and -.003 < min(gaps) < .007, billet.name

patio = tree_for(objects('Patio sandstone slab')+objects('Patio · mortar bed'))
for prefix in ('Smoker wheel','Grill caster','Trolley wheel'):
    wheels=objects(prefix)
    assert len(wheels)==4
    for obj in wheels:
        vertices,_=world_mesh(obj)
        low=min(v.z for v in vertices)
        bottom=[v for v in vertices if v.z-low < .025]
        surfaces=[patio.ray_cast((p.x,p.y,1.),(0,0,-1),1.)[0] for p in bottom]
        gap=min(abs(low-q.z) for q in surfaces if q is not None)
        assert gap < .019, (obj.name, gap)

def verify_picnic_settings():
    def center(obj):
        lo,hi = world_bounds(obj)
        return (lo+hi)/2

    plates = objects('Guest dinner plate')+objects('End guest plate')
    assert len(plates) == 20
    by_plate = {plate: {} for plate in plates}
    # Pair by actual XY footprint, independent of names/assignment in the builder.
    for kind,prefix in [('fork','Dinner fork handle'),('tines','Fork tine'),('knife','Dinner knife'),
                        ('linen','Folded linen napkin'),('glass',('Guest drink glass','End guest water')),
                        ('water','Place setting · shallow meniscus')]:
        for piece in objects(prefix):
            p = center(piece)
            plate = min(plates,key=lambda o: (p.xy-center(o).xy).length_squared)
            by_plate[plate].setdefault(kind,[]).append(piece)

    chairs = objects('Chair seat wood')
    benches = objects('Bench seat plank')
    planks = [o for o in objects('Table ') if 'cedar plank' in o.name]
    for plate,parts in by_plate.items():
        assert {k:len(v) for k,v in parts.items()} == dict(fork=1,tines=3,knife=1,linen=1,glass=1,water=1), plate.name
        p = center(plate)
        end = plate.name.startswith('End guest')
        seat = min(chairs if end else benches,key=lambda o: (center(o).xy-p.xy).length_squared)
        inward = p.xy-center(seat).xy
        facing = Vector((inward.x,0) if end else (0,inward.y)).normalized()
        right = Vector((facing.y,-facing.x))
        fork,knife,linen,glass = (parts[k][0] for k in ('fork','knife','linen','glass'))
        for tool,side in ((fork,-1),(linen,-1),(knife,1),(glass,1)):
            assert side*(center(tool).xy-p.xy).dot(right) > .15, (plate.name,tool.name)
        for tine in parts['tines']:
            assert (center(tine).xy-center(fork).xy).dot(facing) > .06, plate.name
        assert (center(glass).xy-p.xy).dot(facing) > .03
        assert (center(glass).xy-center(parts['water'][0]).xy).length < .001
        assert (center(fork).xy-center(linen).xy).length < .02
        assert abs(world_bounds(fork)[0].z-world_bounds(linen)[1].z) < .001
        # At the armchairs there is only a narrow strip between the plate and
        # the short table edge. Check the full footprint, including fork tines.
        tabletop = [world_bounds(o) for o in planks if abs(center(o).y-p.y)<1.6]
        for piece in [fork,knife,linen,glass,*parts['tines']]:
            lo,hi = world_bounds(piece)
            assert min(a.x for a,b in tabletop) < lo.x <= hi.x < max(b.x for a,b in tabletop)
            assert min(a.y for a,b in tabletop) < lo.y <= hi.y < max(b.y for a,b in tabletop)
        for piece in (knife,linen):
            assert abs(world_bounds(piece)[0].z-max(b.z for a,b in tabletop)) < .001, piece.name
        glass_mesh = tree_for([glass])
        assert not glass_mesh.overlap(tree_for([fork,linen,knife,*parts['tines']])), plate.name


verify_picnic_settings()
benches=sorted([world_bounds(o) for o in objects('Bench seat plank')],key=lambda b:b[0].y)
aisle=benches[4][0].y-benches[3][1].y
assert aisle > 1.04, aisle
assert len([o for o in scene.objects if o.get('variant')=='penguini']) == 2
assert len(objects('Arrival walk · irregular limestone')) == 5
turf, = objects('Yard · walkable turf')
points, polygons = world_mesh(turf)
mask = turf.data.color_attributes['MeadowMargin']
outer = [i for i,p in enumerate(points) if abs(p.x)>9.16 or p.y<-6.97]
inner = [i for i,p in enumerate(points) if abs(p.x)<6 and abs(p.y)<3]
assert inner and outer
assert max(mask.data[i].color[0] for i in inner) < .01
assert min(mask.data[i].color[0] for i in outer) > .99
assert all(-.439 < points[i].z < -.411 for i in outer)
for face in polygons:
    vertices = [points[i] for i in face]
    area = sum(p.x*q.y - p.y*q.x for p,q in zip(vertices, vertices[1:]+vertices[:1]))
    assert area > .000001, (face, area)
arrival = tree_for([turf, *objects('Arrival walk · irregular limestone')])
for i in range(25):
    x = 2.85+(5.28-2.85)*i/24
    for j in range(13):
        y = -6.39+.509*j/12
        hit = arrival.ray_cast((x,y,.40),(0,0,-1),.9)[0]
        assert hit is None or hit.z <= .053, (x,y,hit)
# Every blade stays on the verge; both pavers and stepping stones are excluded.
pavers = tree_for(objects('Patio sandstone slab') + objects('Lawn stepping stone'))
assert not pavers.overlap(tree_for(objects('Yard · clustered grass blades')))
landing = tree_for(objects('Arrival walk · limestone landing cap'))
for x in (2.86,4.06,5.27):
    for y in (-6.42,-6.16,-5.89):
        hit = landing.ray_cast((x,y,.4),(0,0,-1),.5)[0]
        assert hit is not None and .06 < hit.z < .08, (x,y,hit)
liner = objects('Buffet pastry Pastry parchment liner')[0]
low, high = world_bounds(liner)
crescents = objects('Croissant · hand-rolled butter crescent')
assert len(crescents) == 3
for pastry in crescents:
    lo, hi = world_bounds(pastry)
    assert lo.x > low.x and lo.y > low.y and hi.x < high.x and hi.y < high.y
    assert abs(lo.z-high.z) < .002, (lo.z, high.z)
assert len(objects('Drinks · tapered serving tumbler')) == 2
# All loose drink components travel with their vessels, leaving the center free.
def center_xy(obj):
    lo,hi = world_bounds(obj)
    return ((lo+hi)/2).xy

bottles = [o for o in objects('Beer bottle ') if o.name.split()[2].isdigit()]
cans = objects('Beer can body')
bucket, = objects('Beer ice bucket')
assert (len(bottles),len(cans)) == (9,4)
assert sum((center_xy(o)-center_xy(bucket)).length < .15 for o in bottles) == 3
for vessel in [bucket,*bottles,*cans]:
    lo,hi = world_bounds(vessel)
    assert hi.x < 4.5 or lo.x > 5.5, vessel.name
for vessels,prefixes in [(bottles,('Beer bottle crown cap','Beer bottle neck label','Beer · fitted brand label')),
                          (cans,('Beer can printed sleeve','Can ring pull'))]:
    for prefix in prefixes:
        parts = objects(prefix)
        assert len(parts) == len(vessels)
        for vessel in vessels:
            assert sum((center_xy(vessel)-center_xy(p)).length < .001 for p in parts) == 1, vessel.name

for beverage in ('lemonade','iced tea'):
    fill, = objects('Drinks · '+beverage+' with meniscus')
    assert fill.active_material.node_tree.nodes['Principled BSDF'].inputs['Transmission Weight'].default_value > .7
assert len(objects('Roundnet rubber foot')) == 5
assert len(objects('Roundnet · thin catenary net cord')) == 66
assert len(objects('Roast · solid carved slice')) == 5
assert len(objects('Ice · rounded chipped cube')) >= 70
print('GARDEN_CHECKS_PASS', round(aisle,3), flush=True)
