"""Build the editable master for The Slow Simmer in Blender 4.3."""
from pathlib import Path

HERE = Path(__file__).resolve().parent
for module in ('diorama_common.py', 'scene_details.py', 'roast_dinner.py', 'fittings.py', 'dining.py'):
    exec(compile((HERE/module).read_text(), str(HERE/module), 'exec'))

for key, color in [('graphite', '#4A4A48'), ('upper', '#E3DFD5'), ('tile', '#D2C9BC'),
                   ('floorPorcelain', '#E5DBCC'), ('floorPearl', '#E9E0D1'),
                   ('floorLinen', '#E1D6C6')]:
    M[key] = material(key, color, .76)
M['hob'] = material('Matte induction ceramic', '#252726', .29)
M['cooktopRing'] = material('Printed induction markings', '#B9B7AD', .64)
M['display'] = material('Warm appliance readouts', '#F5C681', .55, emit=.8)
M['bowlPorcelain'] = material('Ivory bowl porcelain', '#E7DBCA', .56)
for key in ('cooktopRing', 'display', 'bowlPorcelain'):
    M[key]['village_live_material'] = True
M['steelMatte'] = satin('Neutral satin stainless', '#A9A8A4')
M['islandWorktop'] = satin('Brushed island worktop with contact lighting', '#B1ADAA', .48, .23)
M['roastingSteel'] = satin('Seasoned roasting tray steel', '#89847B', .53, .37)
M['windowClear'] = clear_pane('Clear architectural glazing')
M['ovenPane'] = clear_pane('Neutral smoked appliance pane', '#A8ADAD', ior=1.36, specular=.17)
M['stemware'] = clear_pane('Clear crystal stemware', ior=1.40, specular=.39)
M['crystalStem'] = clear_pane('Polished crystal stems and feet', ior=1.46, specular=.57)

collection('01 Foundation and tiled floor', offset=(0, 0, 0))
rounded_slab('Square stone foundation', (0, 0, -.12), 7.6, 7.3, .28, .07, 'tile')
box('Grout bed', (0, 0, .026), (7.45, 7.15, .04), 'cream', .01)
for i in range(10):
    for j in range(10):
        tile = ('floorPorcelain', 'floorPorcelain', 'floorPearl', 'floorPorcelain',
                'floorLinen')[(i+2*j+j//3)%5]
        box('Porcelain floor tile', (-3.35+i*.745, -3.22+j*.715, .055),
            (.737, .707, .027), tile, .003)

collection('02 Ivory rear wall', offset=(0, -.45, .2))
bake_finish(box('Rear plaster wall', (0, 3.57, 1.85), (7.5, .16, 3.6), 'upper', .018))
collection('03 Black framed window wall', offset=(.45, 0, .2))
window_and_trim()

collection('04 Continuous L cabinetry', offset=(.35, -.65, .15))
for x in (-3.12, -2.30, -1.48, -.66, .16, .98):
    cabinet('Rear drawer unit', x, 3.08, .81)
for y in (-2.82, -2.02, -1.22, -.42, .38, 1.18, 1.98):
    local_group('Left return cabinet', (-3.14, y, 0), pi/2,
                lambda: cabinet('Sink return', 0, 0, .79, wet=-2.1<y<0))
box('Closed cabinet corner return', (-3.14, 2.555, .625), (.74, .354, .77), 'graphite', .008)
box('Recessed corner plinth', (-3.182, 2.55, .156), (.65, .354, .175), 'black', .005)
continuous_worktop()
collection('05 Inset basin and faucet', offset=(.45, -.3, .15))
sink_and_faucet()
collection('06 Upper cabinetry and shelves', offset=(0, -.6, .1))
upper_cabinets()
collection('07 Integrated refrigeration and oven', offset=(0, -.5, .1))
appliance_tower()

collection('08 Cooktop soup and steak sauce', offset=(0, -.45, .2))
box('Induction hob', (-.35, 3.02, 1.0925), (1.49, .65, .025), 'hob', .015)
for x in (-.76, .08):
    for y in (2.844, 3.105):
        induction_mark(x, y, 1.1055)
    for dx in (-.043, .043):
        box('Printed induction touch key', (x+dx, 2.733, 1.1056),
            (.024, .0055, .0009), 'cooktopRing', 0)
    box('Induction plus key stroke', (x+.043, 2.733, 1.1061),
        (.0055, .021, .0009), 'cooktopRing', 0)
level = text('Cooktop level display', '4   3', (-.37, 2.745, 1.1057), .034, 'display', rot=(0, 0, 0))
level.data.offset = .00045
pot_x, pot_y, hob_top = .08, 3.105, 1.105
lathe('Open soup pot', (pot_x, pot_y, hob_top),
      [(0, 0), (.191, 0), (.222, .025), (.225, .047), (.225, .285),
       (.224, .29), (.205, .29), (.205, .027), (0, .027)], 'steelMatte', 48)
torus('Soup pot rolled steel rim', (pot_x, pot_y, hob_top+.287), .215, .006, 'steel', steps=48)
cyl('Visible soup surface', (pot_x, pot_y, hob_top+.236), .204, .008, 'soup', 48)
for i in range(21):
    a = i*2.4
    r = .178*math.sqrt((i+.5)/21)
    size = .017+(i%4)*.003
    garnish = box('Soup vegetable', (pot_x+r*cos(a), pot_y+r*sin(a), hob_top+.241),
                  (size, size*.78, .009), 'orange' if i%3 else 'leaf', .003)
    garnish.rotation_euler.z = a
for side in (-1, 1):
    for dy in (-.061, .061):
        rod('Soup pot riveted lug', (pot_x+side*.209, pot_y+dy, hob_top+.193),
            (pot_x+side*.25, pot_y+dy, hob_top+.193), .012, 'steel', 16)
    curve('Joined soup pot side handle',
          [(pot_x+side*.224, pot_y-.061, hob_top+.194),
           (pot_x+side*.291, pot_y-.057, hob_top+.200),
           (pot_x+side*.300, pot_y+.054, hob_top+.200),
           (pot_x+side*.224, pot_y+.061, hob_top+.194)], .013, 'black')
steak_sauce_pot('Stove steak sauce', -.76, pot_y, hob_top)

collection('09 Counter appliances and fittings', offset=(0, -.5, .2))
coffee_and_small_appliances()
lathe('Hollow utensil crock', (-1.51, 3.24, WORKTOP_Z),
      [(0, 0), (.091, 0), (.102, .033), (.103, .229), (.103, .239),
       (.092, .239), (.091, .036), (0, .023)], 'ceramic', 36)
for i in range(4):
    dx = (i-1.5)*.043
    tip = (-1.51+dx*1.7, 3.22+.031*sin(i*2.4), 1.57+.043*sin(i*2.2))
    rod('Wooden utensil stem', (-1.51+dx*.56, 3.24, 1.10), tip, .009, 'oak', 12)
    uv('Shaped wooden spoon head', tip, (.024, .009, .043), 'oak2', 16, 10)
pot('Counter herb', -3.13, -2.94, WORKTOP_Z, .12)
cyl('Herb pot saucer', (-3.13, -2.94, 1.084), .093, .008, 'clay', 28)
for y, label in ((-1.915, 'HAND'), (-1.755, 'DISH')):
    lathe('Ceramic soap dispenser', (-3.14, y, WORKTOP_Z),
          [(0, 0), (.047, 0), (.051, .009), (.051, .164), (.043, .183), (.020, .189), (0, .189)],
          'ceramic', 28)
    cyl('Soap dispenser collar', (-3.14, y, 1.275), .026, .021, 'steel', 24)
    curve('Dispenser pump', [(-3.14, y, 1.280), (-3.14, y, 1.303), (-3.086, y, 1.302)],
          .009, 'black')
    text('Soap dispenser label', label, (-3.096, y, 1.156), .016, 'ink', rot=(pi/2, 0, pi/2))

# Import the approved chef figure into the editable counter assembly.
sys.path.insert(0, str(HERE.parents[1]/'about-penguin-plushes'/'source'))
from companions import room_companions
scene = bpy.context.scene
penguins = room_companions(scene, 'social-kitchen')
for penguin in penguins:
    for obj in (penguin, *penguin.children_recursive):
        for old in list(obj.users_collection):
            old.objects.unlink(obj)
        COL.objects.link(obj)
    penguin.parent = ROOT
scene['penguin_plushes_added'] = len(penguins)

collection('10 Freestanding steel prep island', offset=(0, -.8, .15))
ROOT.location.y = ISLAND_SHIFT
box('Inset island plinth', (.1, .15, .135), (2.65, 1.05, .139), 'black', .013)
box('Satin island carcass', (.1, .15, .637), (2.85, 1.24, .875), 'steelMatte', .024)
bake_finish(box('Steel island top', (.1, .15, 1.11), (3.0, 1.39, .075), 'islandWorktop', .025))
for x in (-.85, .10, 1.05):
    box('Island drawer face', (x, -.471, .767), (.916, .033, .476), 'steelMatte', .010)
    box('Recessed island grip', (x, -.479, 1.016), (.780, .025, .026), 'steelDark', .004)
    box('Island grip lip', (x, -.494, 1.006), (.781, .025, .010), 'steelMatte', .003)

collection('11 Prime rib island spread', offset=(0, -.6, .3))
rounded_slab('Roast carving board', (-.65, .26, 1.17), 1.0, .65, .045, .05, 'walnut2')
whole_roast = local_group('Carved whole roast', (-.66, .30, 1.195), pi/2,
                          lambda: roast('Whole prime rib roast', 0, 0, 0))
whole_roast.scale = (.42, .42, .42)
bpy.context.view_layer.update()
roast_bottom = min((o.matrix_world@v.co).z for o in whole_roast.children_recursive
                   if o.type == 'MESH' for v in o.data.vertices)
whole_roast.location.z += 1.193-roast_bottom
serving_slice('Carved roast first slice', -.49, .29, 1.193, pi/2-.10)
carving_knife(-.24, .31, 1.192, .075)
roasting_tray(.66, -.12, 1.1475)
potatoes('Island tray', .66, -.12, 1.168, .046, 30, cols=6)
rounded_slab('Island brioche board', (-.72, -.40, 1.167), .76, .26, .039, .03, 'oak3')
for i in range(6):
    x = -.935+i*.081
    angle = (-.039, .022, .056, -.028, -.075, .033)[i]
    local_group('Island turned brioche slice', (x, -.4+.012*sin(i*1.6), 1.187), angle,
                lambda: brioche('Island sliced brioche', 0, 0, 0, 1, (.9, .92, .895, .93, .905, .87)[i]))
for name, label, x, y, angle in [('Cabernet bottle', 'CABERNET', 1.22, .52, .64),
                                 ('Bordeaux bottle', 'BORDEAUX', .947, .61, .40)]:
    local_group(name+' with facing label', (x, y, 1.1476), angle, lambda: winebottle(name, 0, 0, 0, label))
serving_sauce_bowl('Island steak sauce', .47, .52, 1.148)
ROOT.location.y = ISLAND_SHIFT

collection('12 Oak dining table', offset=(0, -.8, .1))
ROOT.location.y = DINING_SHIFT
dining_table()
collection('13 Four upholstered oak dining chairs', offset=(0, -.7, .1))
ROOT.location.y = DINING_SHIFT
for x in (-.72, .72):
    dining_chair('Front dining chair', (x, -3.02, 0), pi)
    dining_chair('Rear dining chair', (x, -1.28, 0), 0)

collection('14 Four plated roast dinners', offset=(0, -.6, .2))
ROOT.location.y = DINING_SHIFT
for i, x in enumerate((-.72, .72)):
    for j, y in enumerate((-2.43, -1.87)):
        angle = j*pi
        variation = (-.11, .20, .12, -.23)[2*i+j]
        local_group('Oriented plated roast dinner', (x, y, TABLE_SURFACE+.0001), angle,
                    lambda: plated_dinner('Dinner place', 0, 0, 0, variation))
        wineglass('Dinner red wine', x+(.342 if x>0 else -.342), y+(.148 if not j else -.148),
                  TABLE_SURFACE)
        place_utensils(x, y, angle)

collection('16 Four bowls of soup', offset=(0, -.6, .2))
ROOT.location.y = DINING_SHIFT
for x in (-.345, .345):
    for j, y in enumerate((-2.43, -1.87)):
        soup_bowl('Dining soup', x, y, TABLE_SURFACE)
        soup_spoon(x+(.021 if x>0 else -.021), y+(-.183 if not j else .183), j*pi+.42)

collection('15 Shared brioche and butter', offset=(0, -.6, .2))
ROOT.location.y = DINING_SHIFT
rounded_slab('Shared bread board', (0, -2.15, .905), .47, .52, .035, .03, 'walnut2')
fanned_brioche('Shared brioche slices', .015, -2.055, .9225)
rounded_slab('Butter block on bread board', (.075, -2.31, .945), .13, .085, .045, .013, 'butter')
for i in range(3):
    box('Butter cut lines', (.035+i*.04, -2.31, .969), (.002, .069, .0015), 'honey', 0)
rounded_slab('Butter knife handle', (-.134, -2.315, .928), .073, .017, .011, .006, 'charcoal')
rounded_slab('Butter knife blade', (-.066, -2.315, .926), .072, .025, .006, .010, 'steel')

scene['revision'] = 10
scene['plated_dinners'] = 4
scene['wine_glasses'] = 4
scene['soup_bowls'] = 4
scene['tray_potatoes'] = 30
scene['steak_sauce_bowls'] = 1
scene['steak_sauce_pots'] = 1
scene['menu'] = 'Prime rib, peppercorn sauce, golden roast potatoes, garden peas, brioche and board butter, red wine, soup'
finish('monochrome-social-kitchen', 'The Slow Simmer', scale=11.5, target=(0, 0, 1.15))
