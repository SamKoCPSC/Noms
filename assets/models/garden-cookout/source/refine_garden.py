"""Build the editable Explore revision from the archived garden-v6.blend."""
import hashlib
import sys
from pathlib import Path

import bpy

SOURCE = Path(__file__).resolve().parent
REPO = SOURCE.parents[3]
sys.path.insert(0, str(SOURCE))
sys.path.insert(0, str(REPO/'assets/models/about-penguin-plushes/source'))

from companions import room_companions
from garden_fittings import play_equipment, upholstery
from garden_serving import desserts, drinks, grill_and_prep, picnic_food, picnic_settings
from garden_site import cottage, fit_patio, landscape, picnic_spacing

archive = SOURCE.parent/'models/garden-v6.blend'
output = Path(sys.argv[sys.argv.index('--')+1]).absolute()
assert output.resolve() != archive.resolve()
digest = hashlib.sha256(archive.read_bytes()).hexdigest()
bpy.ops.wm.open_mainfile(filepath=str(archive), load_ui=False, use_scripts=False)
scene = bpy.context.scene
scene.frame_set(160)
bpy.context.view_layer.update()
roots = [obj for obj in scene.objects if obj.type == 'EMPTY' and 'assembly' in obj]
groups = {obj['assembly'][:2]: (obj,list(obj.children_recursive)) for obj in roots}
assert len(groups) == 29

# Detach the archived entrance animation at the settled pose. Keep the
# assembly hierarchy and all the original, editable material/mesh data.
geometry = {obj: obj.matrix_world.copy() for root in roots for obj in [root,*root.children_recursive]}
for obj in geometry:
    obj.animation_data_clear()
for obj, transform in geometry.items():
    obj.matrix_world = transform

companions = room_companions(scene, 'garden')
bpy.context.view_layer.update()
picnic_spacing(groups, companions)
landscape(*groups['01'])
cottage(*groups['02'])
fit_patio(groups)
grill_and_prep(groups)
picnic_food(groups)
picnic_settings(groups)
desserts(groups)
drinks(groups)
upholstery(groups)
play_equipment(groups)

# At standing distance, keep the bark, bone tips and sears on a small
# dedicated atlas with sufficient padding around these narrow features.
barbecue = ('Pit · pepper-crusted brisket','Pit · glazed pork rib rack',
            'Pit · rib bone','Grill · grilled chicken','Grill · drumstick','Grill · chicken sear')
for key in ('03','05','06','07','08','09','10','17','21','22','23','28','29'):
    for obj in groups[key][0].children_recursive:
        if obj.type in {'MESH','CURVE','FONT'}:
            obj['bake_group'] = 'garden-barbecue' if obj.name.startswith(barbecue) else 'garden-finishes'
scene['penguin_plushes_added'] = len(companions)
scene['model_name'] = 'The Noms Table'
scene['revision'] = 13
scene['source_archive_sha256'] = digest
scene['guest_place_settings'] = 20
scene['roundnet_legs'] = 5
bpy.context.view_layer.update()
assert len(companions) == 2 and len(roots) == 29
assert sum(obj.name.startswith(('End guest plate','Guest dinner plate'))
           for obj in groups['10'][0].children_recursive) == 20
assert sum(obj.name.startswith('Roundnet rubber foot') for obj in groups['25'][0].children_recursive) == 5

# Use the original overview for the native file and fallback still.
bpy.context.preferences.filepaths.save_version = 0
bpy.ops.file.pack_all()
bpy.ops.wm.save_as_mainfile(filepath=str(output), compress=True)
assert hashlib.sha256(archive.read_bytes()).hexdigest() == digest
print('GARDEN_MASTER', output, len(scene.objects), flush=True)
