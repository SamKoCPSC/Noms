"""Build the editable Campfire Crumbs campsite and export its standalone GLB."""

import sys
from pathlib import Path

HERE=Path(__file__).resolve().parent
sys.path.insert(0,str(HERE))
from campsite_gltf import finish_campsite_gltf

for module in ('diorama_common.py','scene_details.py','camp_details.py','cabin.py',
               'camp_cooking.py','river_and_trees.py','fire_circle.py'):
    source=HERE/module
    exec(compile(source.read_text(),str(source),'exec'))
for name,color in {'roof':'#455A53','sausage':'#A96340','mustard':'#D9A843','ketchup':'#AC4535'}.items():
    M[name]=material(name,color,.82)

collection('01 Square woodland plinth',offset=(0,0,0))
meadow()
collection('02 Winding river and bank stones',offset=(0,0,0))
water_strip()
stream_wakes()
collection('03 Two-storey cedar cabin',offset=(0,-.5,.2))
cabin_shell()
collection('04 Cabin door and two levels of windows',offset=(0,-.5,.15))
cabin_joinery()
collection('05 Open porch and steps',offset=(0,-.5,.1))
porch_deck()
collection('06 Wooden porch lounge and side table',offset=(0,-.5,.2))
porch_furniture()
collection('07 Woodland pines and riverbank groundcover',offset=(0,-.4,.1))
for args in [
    ('Rear left pine',-3.68,2.91,3.08,15,.86),
    ('Rear corner pine',.48,2.93,3.78,25,1.03),
    ('Rear right pine',1.83,3.02,3.20,33,1.06),
    ('River bank pine',3.79,2.54,2.86,41,.87),
    ('Young riverside pine',3.88,.81,1.90,53,.88),
]:
    woodland_pine(*args)
groundcover()
collection('08 Picnic table and benches',offset=(0,-.6,.15))
tabletop=picnic_furniture()
collection('09 Camp stove kettle and hearty food',offset=(0,-.5,.15))
cooking_table(tabletop)
collection('10 Campfire and roasting treats',offset=(0,-.5,.1))
fire_circle()
collection('11 Path lanterns and stacked firewood',offset=(0,-.4,.1))
path_and_woodpile()
scene=bpy.context.scene
scene['storeys']=2
scene['has_tent']=False
scene['has_fence']=False
scene['tree_style']='Layered branching evergreen boughs'
scene['menu']='Hot dogs, baked beans, corn, s’mores, marshmallows and coffee'
finish('riverside-cabin-campsite','Riverside Cabin Campsite — Campfire Crumbs',
       scale=12.5,target=(0,0,1.6),revision=5)
