"""Native architectural fittings and appliance assemblies for The Slow Simmer."""

WORKTOP_Z = 1.08
SINK_X, SINK_Y = -3.14, -.99


def satin(name, color, roughness=.43, metallic=.38):
    mat = material(name, color, roughness, metallic)
    shader = mat.node_tree.nodes.get('Principled BSDF')
    shader.inputs['Specular IOR Level'].default_value = .32
    return mat


def clear_pane(name, color='#FFFFFF', ior=1.45, specular=.25):
    mat = material(name, color, rough=0, trans=1)
    shader = mat.node_tree.nodes.get('Principled BSDF')
    shader.inputs['IOR'].default_value = ior
    shader.inputs['Specular IOR Level'].default_value = specular
    return mat


def bake_finish(obj):
    obj['bake_group'] = 'simmer-finishes'
    return obj


def window_and_trim():
    for y, depth, z, height in [(0, 7.14, .71, 1.42), (0, 7.14, 3.465, .37),
                                (-2.95, 1.24, 2.35, 1.86), (2.68, 1.62, 2.35, 1.86)]:
        bake_finish(box('Window wall segment', (-3.68, y, z), (.16, depth, height), 'upper', 0))

    stiles = [-2.33 + i * 1.05 for i in range(5)]
    rails = [1.42, 2.35, 3.28]
    for y in stiles:
        box('Deep black window mullion', (-3.665, y, 2.35), (.195, .052, 1.9), 'black', .004)
    for z in rails:
        box('Continuous window rail', (-3.665, -.23, z), (.195, 4.25, .048), 'black', .004)
    for left, right in zip(stiles, stiles[1:]):
        for lower, upper in zip(rails, rails[1:]):
            pane = box('Clear fitted window pane', (-3.665, (left+right)/2, (lower+upper)/2),
                       (.006, right-left-.043, upper-lower-.039), 'windowClear', 0)
            pane.visible_shadow = False

    bake_finish(box('Interior stone sill', (-3.53, -.23, 1.399), (.34, 4.42, .048), 'stone', .009))
    bake_finish(box('Exterior drip sill', (-3.731, -.23, 1.384), (.136, 4.42, .050), 'stone', .008))
    for y in (-2.369, 1.909):
        bake_finish(box('Framed exterior jamb', (-3.752, y, 2.35), (.067, .055, 1.95), 'ivory', .007))
    bake_finish(box('Exterior window head trim', (-3.752, -.23, 3.309), (.067, 4.33, .05), 'ivory', .008))
    bake_finish(box('Window wall foundation skirt', (-3.753, 0, .135), (.086, 7.28, .17), 'tile', .009))
    bake_finish(box('Rear foundation skirt', (.01, 3.609, .135), (7.45, .082, .17), 'tile', .009))
    bake_finish(box('External plaster corner trim', (-3.738, 3.585, 1.91), (.102, .128, 3.48), 'ivory', .014))
    bake_finish(box('Exposed rear wall end cap', (3.724, 3.57, 1.86), (.093, .174, 3.56), 'ivory', .012))


def cabinet(name, x, y, width, wet=False):
    depth = .74
    top = .802 if wet else 1.01
    box(name+' recessed plinth', (x, y+.05, .156), (width-.014, .64, .175), 'black', .005)
    box(name+' raised carcass', (x, y, (.24+top)/2), (width, depth, top-.24), 'graphite', .009)
    for z, height in ((.50, .49), (.875, .232)):
        bake_finish(box(name+' inset front', (x, y-.382, z),
                        (width-.030, .033, height), 'graphite', .009))
        box(name+' grip shadow', (x, y-.402, z+height/2-.016), (width-.15, .012, .021), 'black', .003)
        bake_finish(box(name+' grip ledge', (x, y-.405, z+height/2-.029),
                        (width-.15, .022, .010), 'graphite', .003))


def continuous_worktop():
    # A single slab wraps the inside corner. The recessed steel sink passes through it.
    outline = [(-3.58, -3.22), (-2.70, -3.22), (-2.70, 2.625),
               (1.525, 2.625), (1.525, 3.495), (-3.58, 3.495)]
    count = len(outline)
    vertices = [(x, y, z) for z in (1.01, WORKTOP_Z) for x, y in outline]
    faces = [tuple(reversed(range(count))), tuple(range(count, count*2))]
    faces.extend((i, (i+1)%count, (i+1)%count+count, i+count) for i in range(count))
    worktop = mesh('Continuous satin L worktop', vertices, faces, 'steelMatte')
    tool = rounded_slab('Sink cutout tool', (SINK_X, SINK_Y, 1.04), .723, 1.300, .25, .075, 'steelMatte')
    bpy.context.view_layer.objects.active = worktop
    modifier = worktop.modifiers.new('True basin opening', 'BOOLEAN')
    modifier.operation, modifier.solver, modifier.object = 'DIFFERENCE', 'EXACT', tool
    bpy.ops.object.modifier_apply(modifier=modifier.name)
    bpy.data.objects.remove(tool, do_unlink=True)
    bevel(worktop, .007, 3)


def sink_and_faucet():
    import bmesh
    # Start on the underside at the drain bore, then follow the outside, lip,
    # inner wall and bowl floor before closing the bore with the last strip.
    profile = [
        (.11, .11, .025, .818), (.57, 1.10, .10, .821), (.66, 1.20, .082, .903),
        (.704, 1.281, .073, 1.069), (.769, 1.346, .077, 1.078),
        (.772, 1.349, .079, 1.088), (.755, 1.331, .077, 1.095),
        (.698, 1.273, .071, 1.092), (.682, 1.253, .069, 1.078),
        (.645, 1.206, .076, .915), (.590, 1.137, .093, .867),
        (.557, 1.103, .095, .855), (.11, .11, .027, .842),
    ]
    rim = rounded_points(SINK_X, SINK_Y, 0, .557, 1.103, .095)
    rings = []
    for index, (width, depth, radius, z) in enumerate(profile):
        if index in (0, len(profile)-1):
            ring = []
            for x, y, _ in rim:
                angle = math.atan2(y-SINK_Y, x-SINK_X)
                ring.append((SINK_X+.055*cos(angle), SINK_Y+.055*sin(angle), z))
        else:
            ring = rounded_points(SINK_X, SINK_Y, z, width, depth, radius)
        rings.append(ring)
    count = len(rim)
    faces = []
    for j in range(len(rings)):
        following = (j+1)%len(rings)
        faces.extend((j*count+i, j*count+(i+1)%count, following*count+(i+1)%count, following*count+i)
                     for i in range(count))
    liner = mesh('One-piece pressed stainless basin', [v for ring in rings for v in ring], faces, 'steelMatte')
    bm = bmesh.new()
    bm.from_mesh(liner.data)
    bmesh.ops.recalc_face_normals(bm, faces=list(bm.faces))
    bm.to_mesh(liner.data)
    bm.free()
    smooth(liner)
    lathe('Recessed drain basket', (SINK_X, SINK_Y, .810),
          [(0, 0), (.047, 0), (.051, .018), (.052, .044),
           (.064, .047), (.065, .043), (.055, .036), (.049, .018), (0, .018)], 'steel', 40)
    cyl('Dark drain strainer', (SINK_X, SINK_Y, .832), .042, .005, 'steelDark', 32)
    for ring, count in ((0, 1), (.025, 7)):
        for i in range(count):
            angle = 2*pi*i/count
            cyl('Drain perforation', (SINK_X+ring*cos(angle), SINK_Y+ring*sin(angle), .835), .0043, .0015, 'black', 12)
    x, y = SINK_X, -.223
    cyl('Seated faucet escutcheon', (x, y+.019, 1.087), .052, .014, 'steel', 36)
    curve('Swivelling swan-neck faucet',
          [(x, y+.019, 1.092), (x, y+.019, 1.453), (x, y-.13, 1.549), (x, y-.335, 1.49)],
          .021, 'steel')
    rod('Faucet aerator', (x, y-.335, 1.49), (x, y-.346, 1.477), .022, 'steel', 24)
    rod('Mixer pivot', (x+.012, y+.019, 1.165), (x+.058, y+.019, 1.165), .026, 'steel', 24)
    rod('Connected mixer lever', (x+.052, y+.019, 1.165), (x+.065, y+.019, 1.241), .011, 'steel', 20)


def upper_cabinets():
    for x in (-1.40, -.62, .16, .94):
        bake_finish(box('Ivory upper cabinet', (x, 3.27, 2.68), (.77, .49, 1.02), 'upper', .012))
        bake_finish(box('Inset upper door', (x, 3.008, 2.68), (.742, .035, .985), 'upper', .007))
        box('Fitted under-cabinet light housing', (x, 3.12, 2.159), (.66, .105, .026), 'upper', .004)
        box('Warm diffuser', (x, 3.11, 2.144), (.62, .081, .008), 'led', .003)
    for z in (2.27, 2.94):
        bake_finish(box('Oak floating shelf', (-2.75, 3.19, z), (1.12, .57, .06), 'oak3', .012))
        for x in (-3.09, -2.40):
            box('Recessed shelf bracket', (x, 3.472, z-.074), (.045, .055, .123), 'graphite', .006)
            rod('Shelf bracket brace', (x, 3.447, z-.120), (x, 3.284, z-.031), .013, 'graphite', 12)
    bowl('Open shelf cereal bowl', -3.04, 3.11, 2.30, .126)
    bowl('Nested shelf mixing bowl', -3.02, 3.11, 2.335, .093)
    for x in (-2.66, -2.42):
        mug('Stoneware shelf mug', x, 3.12, 2.30, .065, .108, filled=False)
    for i in range(4):
        plate('Side plate stack', -3.03, 3.12, 2.97+i*.023, .137)
    bowl('Open shelf serving bowl', -2.54, 3.13, 2.97, .159)


def induction_mark(x, y, z):
    # A broad ceramic print follows the plane of the hob without raised geometry.
    segments = 64
    vertices = [(x+r*cos(i*2*pi/segments), y+r*sin(i*2*pi/segments), z)
                for r in (.129, .136) for i in range(segments)]
    faces = [(i, i+segments, (i+1)%segments+segments, (i+1)%segments) for i in range(segments)]
    mark = mesh('Printed induction zone', vertices, faces, 'cooktopRing')
    mark.visible_shadow = False


def oven(x, z):
    # Behind each glazed door is a dark enamel cavity with a shelf and rail.
    box('Oven enamel back', (x, 2.996, z-.037), (.640, .035, .460), 'charcoal', .008)
    for side in (-1, 1):
        box('Oven enamel side', (x+side*.304, 2.79, z-.037), (.037, .43, .469), 'charcoal', .007)
        box('Oven door side frame', (x+side*.328, 2.54, z-.035), (.069, .047, .465), 'steelMatte', .008)
        box('Oven cavity deck and ceiling', (x, 2.786, z-.04+side*.214), (.61, .426, .038), 'charcoal', .005)
    box('Oven control fascia', (x, 2.535, z+.23), (.72, .063, .105), 'steelMatte', .008)
    box('Oven lower rail', (x, 2.54, z-.268), (.72, .047, .060), 'steelMatte', .007)
    # The rails encase the pane and leave the cavity visible.
    for side in (-1, 1):
        box('Glazing side bead', (x+side*.294, 2.556, z-.041), (.018, .021, .410), 'black', .002)
        box('Glazing horizontal bead', (x, 2.556, z-.041+side*.202), (.595, .022, .019), 'black', .002)
    pane = box('Clear smoked oven window', (x, 2.549, z-.041), (.579, .007, .396), 'ovenPane', 0)
    pane.visible_shadow = False
    rack = z-.121
    for side in (-1, 1):
        box('Wall-mounted oven rack guide', (x+side*.274, 2.786, rack-.012),
            (.058, .357, .024), 'steelDark', .004)
    for edge in (-.247, .247):
        rod('Oven rack side', (x+edge, 2.609, rack), (x+edge, 2.945, rack), .008, 'steelDark', 12)
        rod('Oven rack cross rail', (x-.247, 2.780+edge*.62, rack), (x+.247, 2.780+edge*.62, rack), .007, 'steelDark', 12)
    for i in range(11):
        px = x+(i-5)*.045
        rod('Oven rack wire', (px, 2.624, rack), (px, 2.936, rack), .004, 'steel', 8)
    box('Dark oven readout', (x, 2.5, z+.237), (.157, .012, .045), 'black', .004)
    readout = text('Oven temperature display', '180 °C', (x, 2.491, z+.226), .030, 'display')
    readout.data.offset = .00062
    for dx in (-.234, .234):
        dial = cyl('Oven knurled dial', (x+dx, 2.49, z+.238), .022, .025, 'graphite', 24)
        dial.rotation_euler.x = pi/2
        box('Oven dial index', (x+dx, 2.476, z+.250), (.004, .003, .009), 'ivory', .001)
        rod('Handle standoff', (x+dx, 2.521, z+.150), (x+dx, 2.459, z+.150), .012, 'steel', 12)
    rod('Oven tubular pull', (x-.25, 2.454, z+.15), (x+.25, 2.454, z+.15), .016, 'steel', 20)


def appliance_tower():
    # The hollow left bay allows both oven cavities to be seen through the doors.
    box('Appliance tower back', (2.52, 3.414, 1.61), (2.14, .18, 3.10), 'graphite', .012)
    for x, span in ((1.46, .071), (2.245, .082), (3.55, .08)):
        bake_finish(box('Tower full-height side', (x, 2.994, 1.61), (span, .83, 3.10), 'graphite', .012))
    for z in (.138, 3.11):
        bake_finish(box('Oven bay crosspiece', (1.86, 2.993, z), (.79, .836, .092), 'graphite', .008))
    for z, height in ((2.77, .65), (.448, .65)):
        bake_finish(box('Tower cabinet front', (1.86, 2.566, z), (.696, .046, height), 'graphite', .01))
        box('Tower cabinet finger pull', (1.86, 2.54, z+height/2-.045), (.43, .012, .026), 'black', .004)
    for z in (1.22, 1.95):
        oven(1.86, z)
    box('Fridge chamber', (2.90, 2.97, 1.51), (1.22, .795, 2.79), 'graphite', .013)
    bake_finish(box('Tall cabinet crown above refrigerator', (2.90, 2.99, 3.115),
                    (1.242, .829, .088), 'graphite', .009))
    bake_finish(box('Over-fridge cabinet front', (2.90, 2.566, 2.882),
                    (1.169, .047, .445), 'graphite', .011))
    box('Over-fridge cabinet recessed pull', (2.90, 2.54, 2.700),
        (.54, .016, .027), 'black', .004)
    for label, z, height, grip in [('Refrigerator', 1.943, 1.414, -1), ('Freezer', .654, .971, 1)]:
        bottom, top = z-height/2, z+height/2
        channel = .048
        center = bottom+channel/2 if grip == -1 else top-channel/2
        face_center = z+grip*(-channel/2)
        box(label+' recessed door return', (2.90, 2.572, z), (1.168, .048, height), 'steelDark', .008)
        box(label+' satin front skin', (2.90, 2.54, face_center), (1.168, .041, height-channel), 'steelMatte', .011)
        box(label+' recessed handle channel', (2.90, 2.539, center), (1.067, .018, .032), 'black', .007)
        for dx in (-.558, .558):
            box(label+' handle end cap', (2.90+dx, 2.54, center), (.050, .039, channel), 'steelMatte', .008)


def coffee_and_small_appliances():
    x, y = -2.80, 3.12
    box('Espresso casing', (x, y+.04, 1.382), (.55, .40, .604), 'graphite', .023)
    box('Espresso head housing', (x, y-.189, 1.559), (.53, .245, .207), 'steelMatte', .014)
    box('Espresso drip basin', (x, y-.245, 1.111), (.535, .318, .061), 'steelDark', .014)
    for i in range(13):
        gx = x+(i-6)*.036
        rod('Espresso drip grate bar', (gx, 2.739, 1.145), (gx, 2.982, 1.145), .0045, 'steel', 10)
    gauge = cyl('Espresso pressure gauge bezel', (x-.137, y-.320, 1.594), .052, .018, 'steel', 32)
    gauge.rotation_euler.x = pi/2
    dial = cyl('Espresso ivory pressure dial', (x-.137, y-.331, 1.594), .042, .006, 'ivory', 32)
    dial.rotation_euler.x = pi/2
    rod('Espresso dial needle', (x-.137, y-.336, 1.594), (x-.163, y-.336, 1.614), .0026, 'black', 10)
    for dx in (.026, .113, .187):
        key = cyl('Espresso push button', (x+dx, y-.315, 1.602), .017, .025, 'black', 20)
        key.rotation_euler.x = pi/2
    cyl('Espresso group fitting', (x-.072, y-.221, 1.463), .081, .038, 'steel', 32)
    rod('Locked portafilter handle', (x-.061, y-.237, 1.45), (x+.123, y-.345, 1.455), .018, 'graphite', 20)
    for dx in (-.116, -.025):
        curve('Connected espresso spout', [(x-.072, y-.227, 1.458),
                                           (x+dx, y-.237, 1.410), (x+dx, y-.245, 1.376)], .012, 'steel')
    mug('Espresso cup', x-.096, y-.305, 1.149, .046, .078)
    mug('Spare espresso cup', x+.103, y-.266, 1.149, .046, .078, filled=False)
    curve('Steam wand', [(x+.196, y-.266, 1.477), (x+.237, y-.231, 1.380),
                         (x+.225, y-.277, 1.273)], .010, 'steel')
    for dx in (-.19, .19):
        for dy in (-.12, .12):
            cyl('Espresso rubber foot', (x+dx, y+dy, 1.087), .021, .015, 'black', 14)

    tx, ty = -2.02, 3.10
    base = bake_finish(box('Rounded cream toaster shell', (tx, ty, 1.249), (.48, .33, .338), 'upper', .048))
    for dx in (-.098, .098):
        cutter = box('Temporary toaster slot cutter', (tx+dx, ty, 1.412), (.046, .226, .083), 'black', .004)
        bpy.context.view_layer.objects.active = base
        slot = base.modifiers.new('Recessed bread slot', 'BOOLEAN')
        slot.operation, slot.solver, slot.object = 'DIFFERENCE', 'EXACT', cutter
        bpy.ops.object.modifier_apply(modifier=slot.name)
        bpy.data.objects.remove(cutter, do_unlink=True)
        box('Toaster dark slot lining', (tx+dx, ty, 1.374), (.044, .224, .008), 'black', .003)
    box('Toaster lever slot', (tx+.227, ty-.074, 1.263), (.025, .026, .112), 'black', .006)
    rod('Toaster lever plunger', (tx+.234, ty-.075, 1.289), (tx+.267, ty-.075, 1.289), .007, 'steel', 14)
    box('Toaster lever grip', (tx+.270, ty-.075, 1.289), (.028, .053, .020), 'black', .006)
    knob = cyl('Toaster browning dial', (tx+.241, ty+.047, 1.182), .027, .015, 'graphite', 24)
    knob.rotation_euler.y = pi/2
    box('Toaster indicator', (tx+.250, ty+.047, 1.197), (.0025, .004, .010), 'ivory', .001)
