"""Add the same plushes as separate editable objects to a native master copy.

blender -b INPUT.blend --python .../apply_to_master.py -- MODEL OUTPUT.blend
The output is a separate master copy with native, editable companions.
"""
import bpy
import json
import sys
from pathlib import Path
from mathutils import Vector

ROOT=Path(__file__).resolve().parents[1]
model,output=sys.argv[sys.argv.index('--')+1:]
output=Path(output).resolve()
assert output != Path(bpy.data.filepath).resolve(), 'Save a separate master copy'
row=next(r for r in json.loads((ROOT/'placements.json').read_text())['models'] if r['model']==model)
assert 'penguin_plushes_added' not in bpy.context.scene, 'This master already owns its companions'
assert not any(o.get('noms_plush_overlay') for o in bpy.data.objects), 'Plushes already applied'
scene=bpy.context.scene
group=bpy.data.objects.new('99 Penguin plush companions ROOT',None)
scene.collection.objects.link(group)
group['assembly']='99 Penguin plush companions'
group['start_frame']=110;group['end_frame']=148;group['incoming_offset']=[.15,-.4,.55]
group['noms_plush_overlay']=True
positions=[]
sys.path.insert(0, str(ROOT / 'source'))
from companions import room_companions
for i, (p, root) in enumerate(zip(row['plushes'], room_companions(scene, model), strict=True)):
    root.parent=group;root.name=f'Penguin plush {i+1:02} - {p["label"]}'
    positions.append(Vector(root.location))
group['pivot']=list(sum(positions,Vector())/len(positions))
scene['penguin_plushes_added']=len(row['plushes'])
output.parent.mkdir(parents=True,exist_ok=True)
bpy.ops.wm.save_as_mainfile(filepath=str(output))
