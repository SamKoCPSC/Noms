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

# Measure each mounting joint in fixture space, including the rotated freezer.
def fixture_bounds(obj):
    corners = [obj.matrix_local @ Vector(c) for c in obj.bound_box]
    return tuple(tuple(fn(v[k] for v in corners) for k in range(3)) for fn in (min,max))

def touches(a,b):
    return all(min(a[1][k],b[1][k])>=max(a[0][k],b[0][k])-.0001 for k in range(3))

for fixture,doors in [('Rear dairy refrigerator',4),('Asian freezer fixture',2)]:
    parts = bpy.data.objects[fixture].children
    def boxes(prefix):
        return [fixture_bounds(o) for o in parts if o.name.startswith(prefix)]
    bars,posts,shoes,stiles = [boxes(prefix) for prefix in ('Refrigerator door attached handle',
        'Handle mounting post','Handle mounting shoe','Refrigerator door stile')]
    assert len(bars)==doors and len(posts)==len(shoes)==doors*2
    for bar in bars:
        mates=[p for p in posts if touches(bar,p)]
        assert len(mates)==2
        for post in mates:
            shoe, = [s for s in shoes if touches(post,s)]
            assert any(touches(shoe,stile) for stile in stiles)
    tags = [o for o in parts if o.name.startswith('Cold ticket • ')]
    facings = [o for o in parts if o.name.startswith('Chilled facing • ')]
    assert len(tags)==doors*4
    for ticket in tags:
        name=ticket.data.body
        run = [obj for obj in facings if obj.name.split(' • ')[1].split('.')[0].upper()==name]
        assert len(run)>=2
        assert all(abs(obj.location.x-(ticket.location.x+.282))<.38 and
                   abs(obj.location.z-ticket.location.z-.0435)<.0001 for obj in run)
        price, = [o for o in parts if o.name.startswith('Cold price • ') and
                  abs(o.location.x-ticket.location.x-.564)<.0001 and abs(o.location.z-ticket.location.z)<.002]
        assert Decimal(price.data.body[1:])>0 and price.data.body.startswith('$')
assert len(pieces('06','Gable carton • '))==len(pieces('06','Pinched carton seam'))==15
varieties = pieces('06','Dairy variety')
assert len(varieties) == 15
for variety in varieties:
    measure, = [o for o in variety.parent.children if o.name.startswith('Dairy measure')]
    ink = 'warm ivory' if variety.data.body in ('BUTTERMILK','WHIPPING CREAM') else 'pine ink'
    assert variety.active_material.name == 'Pantry print • '+ink
    assert measure.active_material == variety.active_material
assert pieces('07','Frozen gyoza tray sleeve') and pieces('07','Pork bao gusseted pack')
baskets = sorted(pieces('17','Nested shopper basket'),key=lambda o:o.location.z)
assert len(baskets)==3 and len(pieces('17','Folded carry handle'))==6
for lower,upper in zip(baskets,baskets[1:]):
    lip, = [o for o in lower.children if o.name.startswith('Reinforced basket lip')]
    shoulder = next(o for o in upper.children if o.name.startswith('Basket nesting shoulder'))
    assert abs(bounds([lip])[1][2]-bounds([shoulder])[0][2])<.002

# A ticket serves one product run on one side of one shelf.
assortment = set()
ticket_count = 0
for number in range(1,4):
    gondola = bpy.data.objects['Grocery gondola '+str(number)]
    tickets = [o for o in gondola.children if o.name.startswith('Shelf rail ticket')]
    stock = [o for o in gondola.children if o.name.startswith('Facing • ')]
    assert len(tickets) == 12
    covered = set()
    for ticket in tickets:
        product, = [o for o in ticket.children if o.name.startswith('Shelf ticket • ')]
        price, = [o for o in ticket.children if o.name.startswith('Shelf price • ')]
        assert price.data.body.startswith('$') and Decimal(price.data.body[1:])>0
        assert all(o.data.materials[0].get('preserve_artwork') for o in (price,product))
        facing = [p for p in stock if p.location.x*ticket.location.x>0
                  and abs(p.location.y-ticket.location.y)<.95
                  and abs(p.location.z-ticket.location.z-.0385)<.0001]
        assert len(facing) >= 4
        assert all(p.name.split(' • ')[1].split('.')[0].upper()==product.data.body for p in facing)
        for p in facing:
            lo,hi = bounds(list(p.children))
            assert abs(lo[2]-p.matrix_world.translation.z)<.0002, p.name
            assert hi[2]-lo[2] < .51
        covered.update(facing)
        assortment.add(product.data.body)
    assert covered == set(stock)
    ticket_count += len(tickets)
assert len(assortment) == 18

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
            gondola_products=len(assortment),gondola_price_tickets=ticket_count,
            shopping_carts=2,aisle_clearance_m=clearances,deli_staff_clearance_m=service_gap,
            glb_bytes=len(raw),triangles=tri,external_textures=0,
            checks=['finite geometry inside platform footprint','one assembly per object',
                    'grocery aisle and deli staff clearances','native assets are portable',
                    'six refrigerator pulls have two frame-mounted posts each',
                    'cold case ticket names and prices follow the product facings',
                    'carton names and volumes use contrasting ink on each dairy band',
                    'three nested carry baskets rest on their stacking shoulders',
                    'both sides of the grocery aisles have matching stock, labels and price tickets',
                    'produce, pantry windows and deli prep details','checkout contents match register states',
                    'bagged baguette clears folded paper and handles',
                    'four basket baguettes clear their sleeves and the cut loaf has recessed crumb',
                    'sourdough cut face visible from the shopping aisle',
                    'standard GLB excludes studio and retains seventeen assembly roots'])
(root/'validation.json').write_text(json.dumps(report,indent=2)+'\n')
print(json.dumps(report,indent=2))
