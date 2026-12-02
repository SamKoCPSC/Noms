"""Run with Blender to check native assembly bounds and standalone GLB import."""
import bpy,json,math
from pathlib import Path
from mathutils import Vector
root=Path(__file__).resolve().parent.parent
bpy.ops.wm.open_mainfile(filepath=str(root/'models/modern-baking-lab.blend'))
groups=[o for o in bpy.data.objects if o.type=='EMPTY' and 'assembly' in o]
assert len(groups)==24
assert bpy.context.scene.camera and bpy.context.scene.camera.data.type=='ORTHO'
def bounds(name):
 o=bpy.data.objects[name].evaluated_get(bpy.context.evaluated_depsgraph_get());p=[o.matrix_world@Vector(v)for v in o.bound_box]
 return [[min(v[i]for v in p)for i in range(3)],[max(v[i]for v in p)for i in range(3)]]
case=bounds('Bread case counter');island=bounds('Thick pale oak island edge')
clearance=island[0][0]-case[1][0];assert clearance>.65,clearance
assert abs((island[0][0]+island[1][0])/2-1.87)<.001
rack=bounds('Cooling sheet baking sheet');rack_clearance=rack[0][0]-island[1][0];assert rack_clearance>.80,rack_clearance
print('RACK_CLEARANCE',round(rack_clearance,3),flush=True)
left=bounds('Left oak cap');back=bounds('Rear oak cap');assert left[1][1]<=back[0][1]+.0001
assert not any('Temporary' in o.name for o in bpy.data.objects)
# The display loaves are continuous closed shells, including the lips and floors of the cuts.
import bmesh
breads = [o for o in bpy.data.objects if 'open_cuts' in o]
assert len(breads)==18
for o in breads:
 bm=bmesh.new();bm.from_mesh(o.data)
 assert all(e.is_manifold for e in bm.edges) and bm.calc_volume(signed=True)>0,o.name
 bm.free()
 lo,hi = bounds(o.name)
 if o.name.startswith('Case'):
  assert abs(lo[2]-bounds(('Baguette' if 'baguette' in o.name else 'Bread')+' display pan parchment')[1][2])<.0001
 else:
  assert min(abs(lo[2]-bounds(s.name)[1][2]) for s in bpy.data.objects if s.name.startswith('Retail wall oak shelf'))<.0001
 assert o.get('open_cuts')>=3 and {p.material_index for p in o.data.polygons}=={0,1,2,3}
shelf_lo,shelf_hi = bounds('Raised rear pastry shelf')
buns = sorted([o for o in bpy.data.objects if o.name.startswith('Hand-rolled cinnamon bun')],key=lambda o:bounds(o.name)[0][0])
assert len(buns)==2
for bun in buns:
 lo,hi = bounds(bun.name)
 assert abs(lo[2]-shelf_hi[2]) < .0001 and hi[2] < bounds('Display clear glass roof')[0][2]
 assert all(shelf_lo[i]<lo[i]<hi[i]<shelf_hi[i] for i in (0,1))
assert bounds(buns[0].name)[1][0]<bounds(buns[1].name)[0][0]
board_lo,board_hi=bounds('Maple kneading board')
pin_lo,pin_hi=bounds('Rolling pin barrel')
assert abs(pin_lo[2]-board_hi[2])<.001, 'Rolling pin must rest on the board'
assert all(board_lo[i]<pin_lo[i]<pin_hi[i]<board_hi[i] for i in (0,1))
spares=sorted((bounds(o.name) for o in bpy.data.objects if o.name.startswith('Folded kraft spare')),key=lambda b:b[0][2])
bag=bpy.data.objects['Open gusseted kraft bag']
assert len(spares)==2 and abs(spares[0][1][2]-spares[1][0][2])<.001
assert abs(spares[1][1][2]-bounds(bag.name)[0][2])<.002
hit,point,*_=bag.ray_cast(Vector((0,0,.41)),Vector((0,0,-1)))
assert hit and abs(point.z)<.003, 'Open bag must have an unobstructed mouth and a bottom'
# Keep every recipe line inside its own page, including the center gutter.
for obj in bpy.data.objects['Open croissant recipe'].children:
 if obj.type!='FONT':continue
 corners=[obj.matrix_local@Vector(corner) for corner in obj.bound_box]
 assert all(.005<abs(p.x)<.289 and -.189<p.y<.189 and p.x*obj.location.x>0 for p in corners),obj.data.body
# Keep the back edge out of the mixing bowl and the front edge over the counter.
cover=bounds('Recipe notebook cover')
counter=bounds('Rear prep cabinet brushed worktop')
assert all(counter[0][i]<cover[0][i] and cover[1][i]<counter[1][i] for i in (0,1))
from mathutils.bvhtree import BVHTree
def surface(obj):
 ev=obj.evaluated_get(bpy.context.evaluated_depsgraph_get())
 mesh=ev.to_mesh()
 try:
  return BVHTree.FromPolygons([ev.matrix_world@v.co for v in mesh.vertices],[p.vertices[:] for p in mesh.polygons])
 finally:
  ev.to_mesh_clear()
mixing_bowl=surface(bpy.data.objects['Spare ceramic mixing bowl'])
for o in bpy.data.objects['Open croissant recipe'].children:
 if o.type=='MESH':assert not mixing_bowl.overlap(surface(o)),o.name
# Check actual support points on both jaws and the heel of the checkout tongs.
tongs=bpy.data.objects['Checkout pastry tongs'].evaluated_get(bpy.context.evaluated_depsgraph_get())
mat_lo,mat_hi=bounds('Service mat')
assert abs(mat_lo[2]-bounds('Checkout pale countertop')[1][2])<.0001
vertices=[(v.co,tongs.matrix_world@v.co) for v in tongs.data.vertices]
assert all(mat_lo[i]<p[i]<mat_hi[i] for _,p in vertices for i in (0,1))
assert min(p.z for _,p in vertices)>=mat_hi[2]-.0001
contacts=[local for local,p in vertices if abs(p.z-mat_hi[2])<.0003]
assert any(p.x<-.10 for p in contacts)
assert all(any(p.x>.09 and p.y*side>0 for p in contacts) for side in (-1,1))
# Each broad paddle stands on edge. At the middle scallop its lips turn
# toward the opposite jaw, with a shallow recess between them for the pastry.
for side in (-1,1):
 jaw=[p for p,_ in vertices if .106<p.x<.110 and side*p.y>0]
 assert jaw and max(p.z for p in jaw)-min(p.z for p in jaw)>.032
 depth=[side*p.y for p in jaw]
 assert max(depth)-min(depth)<.009
 lips=[side*p.y for p in jaw if p.z<.003 or p.z>.031]
 middle=[side*p.y for p in jaw if .015<p.z<.019]
 assert lips and middle and min(lips)+.001<min(middle)
shelves=sorted(o.name for o in bpy.data.objects if o.name.startswith('Chilled cake glass shelf'))
edges=sorted(o.name for o in bpy.data.objects if o.name.startswith('Cake shelf front trim'))
assert len(shelves)==len(edges)==4
for shelf,edge in zip(shelves,edges):
 lo,hi=bounds(shelf);elo,ehi=bounds(edge)
 assert abs(lo[1]-ehi[1])<.0001 and elo[2]<lo[2]<hi[2]<ehi[2]
 assert elo[0]<=lo[0] and ehi[0]>=hi[0]
for name in [*shelves,'Retail fridge clear door']:
 pane=bpy.data.objects[name]
 shader=pane.active_material.node_tree.nodes.get('Principled BSDF')
 assert shader.inputs['Transmission Weight'].default_value==1 and shader.inputs['Roughness'].default_value==0
 assert not pane.visible_shadow
front_case=bounds('Chilled display metal worktop');service_aisle=island[0][1]-front_case[1][1];assert service_aisle>.95,service_aisle
wall_shelves=[o for o in bpy.data.objects if o.name.startswith('Retail wall oak shelf')]
for o in wall_shelves:assert bounds(o.name)[0][2]>bounds('Display clear glass roof')[1][2]+.09
print('SERVICE_AISLE',round(service_aisle,3),flush=True)
print('NATIVE_OK',len(groups),'groups; aisle',round(clearance,3),flush=True)
bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.ops.import_scene.gltf(filepath=str(root/'models/modern-baking-lab.glb'))
assert len([o for o in bpy.data.objects if o.type=='EMPTY' and 'assembly' in o])==24
meshes=[o for o in bpy.data.objects if o.type=='MESH'];assert meshes
for o in meshes:
 assert all(math.isfinite(c)for v in o.data.vertices for c in v.co)
assert not any(o.type in ['CAMERA','LIGHT'] for o in bpy.data.objects)
print('GLB_IMPORT_OK',len(meshes),'mesh objects',flush=True)
