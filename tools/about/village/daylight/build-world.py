"""Save a portable native world with the same bright daylight used for every bake."""
import bpy,json,sys,hashlib
from pathlib import Path
from mathutils import Matrix
sys.path.insert(0,str(Path(__file__).resolve().parent))
from common import *
from kitchen_island import install_kitchen_sections
from bedroom_details import refine_bedroom
from lunchroom import refine_lunchroom
from kitchen_worktops import fit_worktops
from glass import apply_room_glass, glass_revision
out=Path(sys.argv[sys.argv.index('--')+1]);out.parent.mkdir(parents=True,exist_ok=True)
hashes=originals()
if '--glass-source' in sys.argv:
    source=Path(sys.argv[sys.argv.index('--glass-source')+1]);glass_report=json.loads(source.with_suffix('.json').read_text())
    assert glass_report['revision']==glass_revision() and glass_report['source_hashes']==hashes
    import hashlib
    assert glass_report['cached_blend_sha256']==hashlib.sha256(source.read_bytes()).hexdigest()
    bpy.ops.wm.open_mainfile(filepath=str(source),load_ui=False,use_scripts=False)
else:
    open_world_with_current_rooms()
    glass_report=apply_room_glass()
fit_worktops(bpy.data.collections['WORLD_SOURCE_kitchen'])
bpy.context.view_layer.update()
install_kitchen_sections(bpy.data.collections['WORLD_SOURCE_kitchen'])
refine_bedroom(bpy.data.collections['WORLD_SOURCE_bedroom'])
refine_lunchroom(bpy.data.collections['WORLD_SOURCE_corporate-office'])
(DAY/'source/glass-native.json').write_text(json.dumps(glass_report,indent=2)+'\n')
scene=bpy.context.scene
if LAYOUT.get('stone_paths') or LAYOUT.get('vegetation') or LAYOUT.get('signage'):
    previous=bpy.data.collections['World terrain — blockout']
    for obj in list(previous.objects):bpy.data.objects.remove(obj,do_unlink=True)
    bpy.data.collections.remove(previous)
    terrain=environment(scene);terrain.name='World terrain — blockout'
for obj in scene.objects:
    if obj.instance_type=='COLLECTION' and 'stop' in obj:
        key=LAYOUT['stops'][obj['stop']-1]['id'];obj.matrix_world=anchor(key)@Matrix.Translation(obj.instance_collection.instance_offset)
# Preserve the authored collection when rebuilding the generated rooms and terrain.
with bpy.data.libraries.load(str(DAY/'models/terraced-village-daylight.blend'), link=False) as (src, dst):
    if PAINTED_SCENERY not in src.collections:
        raise ValueError(f'Missing authoring collection: {PAINTED_SCENERY}')
    dst.collections = [PAINTED_SCENERY]
scene.collection.children.link(dst.collections[0])
lighting(scene);scene.frame_set(1);scene['stage']=LAYOUT['stage']
text=bpy.data.texts.get('Shared daylight settings') or bpy.data.texts.new('Shared daylight settings');text.clear();text.write(json.dumps(CONFIG,indent=2))
bpy.context.preferences.filepaths.save_version=0;bpy.ops.file.pack_all();bpy.ops.wm.save_as_mainfile(filepath=str(out),compress=True)
for path,sha in hashes.items():assert hashlib.sha256((REPO/path).read_bytes()).hexdigest()==sha
print('DAYLIGHT_WORLD_SAVED',out,flush=True)
