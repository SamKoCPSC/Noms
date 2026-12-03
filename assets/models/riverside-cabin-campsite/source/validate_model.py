"""Check native intent, GLB structure, vertex colors and a fresh Blender import."""
import bpy,sys,json,struct,math,hashlib
from pathlib import Path
from mathutils import Vector
root=Path(__file__).resolve().parents[1];model_name=root.name
native=root/'models'/f'{model_name}.blend';glb=root/'models'/f'{model_name}.glb'
bpy.ops.wm.open_mainfile(filepath=str(native))
assert bpy.context.scene['reconstructed'] and bpy.context.scene['revision']==5
obs=list(bpy.context.scene.objects)
count=lambda s:sum(s in o.name for o in obs)
report={'revision':5,'reconstructed':True,'native_meshes':sum(o.type=='MESH'for o in obs)}
if 'kitchen' in model_name:
 assert count('dark stoneware plate')==4
 assert count('rosy beef grain')==18
 assert count('crisp potato chunk')==36
 assert count('green pea')==172
 assert count('peppercorn cream sauce')==4
 assert count('Butter dish')==0
 assert count('Dinner red wine bowl')==4
 bread=[o for o in obs if 'angled slice' in o.name]
 assert len(bread)==4 and all(abs(o.rotation_euler.y+1.4)<.001 for o in bread)
 bpy.context.view_layer.update()
 def bounds(o):
  pts=[o.matrix_world@Vector(v)for v in o.bound_box]
  return [min(v[k]for v in pts)for k in range(3)],[max(v[k]for v in pts)for k in range(3)]
 bl,bh=bounds(bpy.data.objects['Shared bread board']);lo,hi=bounds(bpy.data.objects['Butter block on bread board'])
 assert all(bl[k]<lo[k]<hi[k]<bh[k]for k in [0,1]) and abs(lo[2]-bh[2])<.005
 report.update(plated_dinners=4,beef_slices=18,potato_chunks=36,fanned_bread_slices=4,butter_on_shared_board=True)
else:
 assert bpy.context.scene['storeys']==2 and not bpy.context.scene['has_tent'] and not bpy.context.scene['has_fence']
 assert count('alternating evergreen bough')==30 and count('flared pine trunk')==5
 assert count('Lounge wooden back slat')==5 and count('Lounge wooden seat slat')==8
 assert count('Continuous blue river')==1 and count('Roasted curved sausage')==3
 assert count('Offset corn kernels with char')==2 and count('Shallow ford stepping stone')==5
 assert count('Shaped campfire flame tongue')==5 and count('Uneven fire ring stone')==15
 assert abs(bpy.data.objects['Fireside canvas chair'].rotation_euler.z-math.pi/2)<.001
 scene=bpy.context.scene
 graph=bpy.context.evaluated_depsgraph_get()
 def bounds(obj):
  points=[obj.matrix_world@Vector(v) for v in obj.evaluated_get(graph).bound_box]
  return [Vector([f(v[i] for v in points) for i in range(3)]) for f in (min,max)]
 for name,support_prefix in (
     ('Smores board','Gently graded meadow bank'),
     ('Cooler tapered insulated shell','Gently graded meadow bank'),
     ('Door lantern stamped foot','Porch lapped deck board'),
 ):
  obj=scene.objects[name]
  lo,hi=bounds(obj)
  origin=(lo+hi)*.5;origin.z=lo.z+.025
  heights=[]
  for support in (p for p in obs if p.name.startswith(support_prefix)):
   inverse=support.matrix_world.inverted()
   hit,point,*_=support.ray_cast(inverse@origin,inverse.to_3x3()@Vector((0,0,-1)),depsgraph=graph)
   if hit:heights.append((support.matrix_world@point).z)
  assert heights and abs(lo.z-max(heights))<.009,(name,lo.z,heights)
 chair=[p for p in obs if p.name.startswith('Reinforced folding chair foot')]
 assert len(chair)==4 and all(abs(bounds(p)[0].z-.065)<.004 for p in chair)
 assert all(abs(bounds(p)[0].z-.065)<.004 for p in obs if p.name.startswith('Landed split log in the woodpile') and p.type=='MESH')
 hit,_,_,_,gable,_=scene.ray_cast(graph,(-1.85,3.27,4.12),(0,-1,0),distance=.45)
 assert hit and gable.name.startswith('Rear')
 wall=scene.objects['Cabin enclosed body']
 inv=wall.matrix_world.inverted()
 assert not wall.ray_cast(inv@Vector((-2.66,.24,1.44)),(0,1,0),distance=.5,depsgraph=graph)[0]
 for face in ('Front','Right','Rear','Left'):
  assert count(face+' lapped cedar siding')>=24
 kettle=scene.objects['Kettle hollow rolled pouring spout']
 assert len(kettle.data.vertices)==12*26 and len(kettle.data.polygons)==11*26
 for names in ('Camp stove stamped housing','Kettle removable domed lid','Roasting fork steel shaft','Roasting stand V cradle'):
  assert count(names)>0
 report.update(cabin_storeys=2,closed_rear_gable=True,open_window_cavities=True,
               river=True,ford_stones=5,trees=5,pine_boughs=30,wooden_porch_lounge=True,
               grounded_props=True,cookware_and_food=True,no_tent_or_fence=True)
for o in obs:assert all(math.isfinite(v)for row in o.matrix_world for v in row)
b=glb.read_bytes();magic,version,total=struct.unpack_from('<4sII',b);assert magic==b'glTF'and version==2 and total==len(b)
n,tag=struct.unpack_from('<I4s',b,12);assert tag==b'JSON';d=json.loads(b[20:20+n])
for node in d['nodes']:
 for c in node.get('children',[]):assert 0<=c<len(d['nodes'])
for view in d['bufferViews']:assert view.get('byteOffset',0)+view['byteLength']<=d['buffers'][view.get('buffer',0)]['byteLength']
if 'kitchen' in model_name:
 food=[m for m in d['meshes']if any(t in m.get('name','')for t in ['pink carved face','rosy beef grain','crisp potato chunk','uneven pepper crust'])]
 assert len(food)==56 and all('COLOR_0'in p['attributes']for m in food for p in m['primitives'])
 report['food_meshes_with_vertex_colors']=len(food)
painted=[m for m in d['meshes'] if any(key in m.get('name','') for key in
         ('Continuous blue river','Shaped campfire flame tongue'))]
assert len(painted)==6 and all('COLOR_0' in prim['attributes'] for m in painted for prim in m['primitives'])
report['painted_water_and_flames']=len(painted)
report.update(glb_bytes=len(b),glb_meshes=len(d['meshes']),triangles=sum(d['accessors'][p['indices']]['count']//3 for m in d['meshes']for p in m['primitives']),sha256=hashlib.sha256(b).hexdigest(),structure_valid=True)
bpy.ops.wm.read_factory_settings(use_empty=True);bpy.ops.import_scene.gltf(filepath=str(glb))
meshes=[o for o in bpy.context.scene.objects if o.type=='MESH'];assert len(meshes)==len(d['meshes'])
for o in meshes:assert all(math.isfinite(v)for v in o.dimensions) and max(o.dimensions)>0
report['fresh_blender_glb_import']='passed'
(root/'models/validation.json').write_text(json.dumps(report,indent=2)+'\n');print('VALIDATED',report)
