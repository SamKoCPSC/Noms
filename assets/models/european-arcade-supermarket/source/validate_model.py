"""Validate the saved model, selected fixture clearances and review GLB."""
import bpy, json, math, struct
from pathlib import Path
from mathutils import Vector
from mathutils.bvhtree import BVHTree
from decimal import Decimal
root=Path(__file__).resolve().parent.parent
scene=bpy.context.scene
bpy.context.view_layer.update()
groups=[o for o in scene.objects if o.type=='EMPTY' and 'assembly' in o]
assert len(groups)==17
members=[o for g in groups for o in g.children_recursive if o.type in ('MESH','CURVE','FONT')]
assert len(members)==len(set(members))
def bounds(objs):
    pts=[o.matrix_world@Vector(c) for o in objs for c in o.bound_box]
    return ([min(p[k] for p in pts) for k in range(3)],[max(p[k] for p in pts) for k in range(3)])
for o in members:
    lo,hi=bounds([o]);assert all(math.isfinite(v) for v in lo+hi),o.name
    assert lo[0]>=-6.65 and hi[0]<=6.65,(o.name,lo,hi)
    assert lo[1]>=-6.2 and hi[1]<=6.2,(o.name,lo,hi)
    assert lo[2]>=-.31 and hi[2]<=5.50,(o.name,lo,hi)
assert len([o for o in members if o.name.startswith('Solid arched plaster spandrel')])==3
assert len([o for o in members if o.name.startswith('Arcade supporting pier')])==4
assert len([o for o in scene.objects if o.name.startswith('Grocery gondola ') and o.type=='EMPTY'])==3
assert len([o for o in scene.objects if o.name.startswith('Compact checkout ') and o.type=='EMPTY'])==2
assert len([o for o in scene.objects if o.name.startswith('Open wire shopping cart ') and o.type=='EMPTY'])==2
# Named assemblies retain >=1.45m clear between grocery rows.
aisles=[bounds(list(bpy.data.objects['Grocery gondola '+str(i)].children_recursive)) for i in [1,2,3]]
clearances=[aisles[i+1][0][0]-aisles[i][1][0] for i in [0,1]]
assert min(clearances)>1.45,clearances
# Staff access strip between service ledge and preparation cupboards.
ledge=bounds([bpy.data.objects['Deli staff service ledge']])
prep=bounds([bpy.data.objects['Deli preparation stone top']])
service_gap=prep[0][1]-ledge[1][1]
assert service_gap>.90,service_gap
deli = next(g for g in groups if g.name.startswith('09 '))
cards = [o for o in deli.children_recursive if o.type == 'FONT' and o.name.startswith('Deli ticket • ')]
prices = [o for o in deli.children_recursive if o.type == 'FONT' and o.name.startswith('Deli price • ')]
trays = [o for o in deli.children_recursive if o.name.startswith('Deli individual display tray')]
assert len(cards) == len(prices) == len(trays) == 8
for row in (trays, cards, prices):
    row.sort(key=lambda o: o.matrix_world.translation.x)
for tray, card, price in zip(trays, cards, prices):
    center = tray.matrix_world.translation
    for field in (card, price):
        assert field.location.y < center.y and abs(field.location.x - center.x) < .3
        assert field.data.materials[0].get('preserve_artwork')
    assert price.name.endswith(card.data.body) and price.data.body.endswith(' / 100 g')
# Check the editable stock as well as register/merchandise agreement.
def pieces(assembly, prefix):
    group = next(g for g in groups if g.name.startswith(assembly+' '))
    return [o for o in group.children_recursive if o.name.startswith(prefix)]

assert all(pieces('14',name) for name in ('Tomato truss main vine','Butter lettuce curled leaf','Loose pear'))
assert len(pieces('14','Produce ticket • ')) == 6
windows = pieces('04','Udon clear window')
assert windows and len(pieces('04','Udon folded noodle')) >= len(windows)
assert all(o.data.materials[0].node_tree.nodes['Principled BSDF'].inputs['Transmission Weight'].default_value > .95
           for o in windows)
assert len(pieces('04','Canvas rice sack')) == len(pieces('04','Chain stitch across rice sack')) > 0
assert {o.data.body for o in pieces('04','Tea caddy blend')} == {'OOLONG','SENCHA'}
assert {o.data.body for o in pieces('04','Soy variety')} == {'SHOYU','TAMARI'}
assert pieces('08','Scale dial graduation') and pieces('08','Scale vermilion pointer')
assert pieces('08','Gouda folded paper flap') and pieces('08','Butcher paper roll')
rows = [o.data.body for o in pieces('15','Lane 1 screen')]
assert {'Tomatoes','Udon','Sencha'} <= set(rows)
prices = [Decimal(body) for body in rows if body[0].isdigit()]
total, = [Decimal(body[1:]) for body in rows if body.startswith('$')]
assert len(prices) == 3 and sum(prices) == total
assert all(pieces('15',name) for name in ('Checkout tomatoes','Checkout udon','Checkout sencha',
                                          'Shopping list crossed-off tomatoes'))
assert 'Ready to scan' in {o.data.body for o in pieces('16','Lane 2 screen')}
assert pieces('16','Packed kraft bag') and pieces('16','Printed receipt curling')
# Check the actual loaf, scoring, folded paper and handles, including modifiers.
def world_surface(obj):
    evaluated = obj.evaluated_get(bpy.context.evaluated_depsgraph_get())
    data = evaluated.to_mesh()
    try:
        verts = [evaluated.matrix_world @ v.co for v in data.vertices]
        return BVHTree.FromPolygons(verts, [p.vertices[:] for p in data.polygons]), verts
    finally:
        evaluated.to_mesh_clear()

bag, = pieces('16','Packed kraft bag')
paper, paper_verts = world_surface(bag)
barriers = [(bag.name,paper)] + [(o.name,world_surface(o)[0]) for o in pieces('16','Twisted paper handle')]
body, = pieces('16','Baguette in packed bag baked body')
for part in [body, *pieces('16','Baguette in packed bag diagonal scoring')]:
    crust, verts = world_surface(part)
    for name, barrier in barriers:
        assert not crust.overlap(barrier), f'{part.name} intersects {name}'
    if part == body:
        bottom = min(verts, key=lambda v:v.z)
        assert paper.ray_cast(bottom,(0,0,-1),.012)[0] is not None, 'Loaf must rest inside the bag'
        assert max(v.z for v in verts) > max(v.z for v in paper_verts), 'Loaf must peek out of the bag'
wraps = pieces('10','Paper-wrapped basket baguette')
assert len(wraps) == 4
for wrap in wraps:
    sleeve, = [o for o in wrap.children_recursive if o.name.startswith('Folded kraft baguette sleeve')]
    wrapper, _ = world_surface(sleeve)
    parts = [o for o in wrap.children_recursive if o.type in ('MESH','CURVE') and o.name.startswith('Basket baguette')]
    assert any(o.name.startswith('Basket baguette baked body') for o in parts)
    for part in parts:
        assert not world_surface(part)[0].overlap(wrapper), f'{part.name} pierces the bread sleeve'
crumb, = pieces('10','Country sourdough • exposed crumb')
assert len(crumb.data.polygons) > 0 and pieces('10','Sourdough crumb • recessed air pockets')
# From the shopper's side, the first visible surface should be the cut loaf.
basket, = pieces('10','Aisle-facing sourdough basket')
eye=Vector((-3.81,2.06,1.80))
target=basket.matrix_world@Vector((0,-.205,.360))
direction=(target-eye).normalized()
front=basket.matrix_world.to_quaternion()@Vector((0,-1,0))
assert front.dot(-direction)>.96
hit,_,_,_,obj,_=scene.ray_cast(bpy.context.evaluated_depsgraph_get(),eye,direction,distance=(target-eye).length+.03)
assert hit and obj.name.startswith(('Country sourdough','Sourdough crumb')), 'Cut face hidden from the shopping aisle'
assert not [im for im in bpy.data.images if im.source=='FILE' and im.users and not im.packed_file]
raw=(root/'models/european-arcade-supermarket.glb').read_bytes()
magic,ver,length=struct.unpack_from('<4sII',raw)
assert magic==b'glTF' and ver==2 and length==len(raw)
n=struct.unpack_from('<I',raw,12)[0];doc=json.loads(raw[20:20+n])
assert len(doc['scenes'][0]['nodes'])==17
assert not doc.get('cameras') and not doc.get('animations') and not doc.get('images')
assert not any('Studio' in o.get('name','') for o in doc['nodes'])
tri=sum(doc['accessors'][p['indices']]['count']//3 for m in doc['meshes'] for p in m['primitives'])
report=dict(status='PASS',assemblies=17,objects=len(members),arches=3,aisles=3,checkouts=2,deli_price_cards=len(cards),
            shopping_carts=2,aisle_clearance_m=clearances,deli_staff_clearance_m=service_gap,
            glb_bytes=len(raw),triangles=tri,external_textures=0,
            checks=['finite geometry inside platform footprint','one assembly per object',
                    'grocery aisle and deli staff clearances','native assets are portable',
                    'produce, pantry windows and deli prep details','checkout contents match register states',
                    'bagged baguette clears folded paper and handles',
                    'four basket baguettes clear their sleeves and the cut loaf has recessed crumb',
                    'sourdough cut face visible from the shopping aisle',
                    'standard GLB excludes studio and retains seventeen assembly roots'])
(root/'validation.json').write_text(json.dumps(report,indent=2)+'\n')
print(json.dumps(report,indent=2))
