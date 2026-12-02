"""Fit checks for the assembled native kitchen, including evaluated curves and bevels."""
import bmesh
import bpy
from mathutils import Vector


def check_fit():
    scene = bpy.context.scene
    graph = bpy.context.evaluated_depsgraph_get()

    def named(label):
        return [obj for obj in scene.objects if obj.name == label or obj.name.startswith(label+'.')]

    def limits(obj):
        evaluated = obj.evaluated_get(graph)
        mesh = evaluated.to_mesh()
        points = [evaluated.matrix_world @ vertex.co for vertex in mesh.vertices]
        evaluated.to_mesh_clear()
        return [Vector([func(p[axis] for p in points) for axis in range(3)]) for func in (min, max)]

    def span(label):
        return limits(bpy.data.objects[label])

    def contact(part, support, axis=2, tolerance=.003):
        low, _ = limits(part)
        _, high = limits(support)
        assert abs(low[axis]-high[axis]) < tolerance, (part.name, support.name, tuple(low), tuple(high))

    basin, = named('One-piece pressed stainless basin')
    shell = bmesh.new()
    shell.from_mesh(basin.data)
    assert all(edge.is_manifold for edge in shell.edges)
    assert shell.calc_volume(signed=True) > 0
    shell.free()
    for x in (-3.36, -3.14, -2.92):
        for y in (-1.48, -1.17, -.80, -.51):
            hit, point, _, _, obj, _ = scene.ray_cast(graph, Vector((x, y, 1.25)), Vector((0, 0, -1)), distance=.55)
            assert hit and obj == basin and point.z < .89, (x, y, obj, point)
    hit, _, _, _, drain, _ = scene.ray_cast(
        graph, Vector((-3.14, -.99, 1.135)), Vector((0, 0, -1)), distance=.55)
    assert hit and drain.name.startswith('Drain perforation')
    foot, = named('Seated faucet escutcheon')
    _, top = span('Continuous satin L worktop')
    assert abs(limits(foot)[0].z-top.z) < .001
    for x in (-3.177, -3.140, -3.103):
        hit, point, _, _, obj, _ = scene.ray_cast(graph, Vector((x, -.260, 1.15)), Vector((0, 0, -1)), distance=.09)
        assert hit and obj.name == 'Continuous satin L worktop', (x, obj, point)

    windows = named('Clear fitted window pane')
    assert len(windows) == 8
    for pane in windows + named('Clear smoked oven window'):
        shader = pane.data.materials[0].node_tree.nodes.get('Principled BSDF')
        assert shader.inputs['Transmission Weight'].default_value == 1
        assert shader.inputs['Roughness'].default_value == 0
    assert len(named('Oven rack wire')) == 22
    for z in (1.11, 1.84):
        hit, _, _, _, panel, _ = scene.ray_cast(graph, Vector((1.86, 2.59, z)), Vector((0, 1, 0)), distance=.55)
        assert hit and panel.name.startswith('Oven enamel back'), panel

    for holder in named('Wall-mounted oven rack guide'):
        low, high = limits(holder)
        for prefix in ('Oven enamel side', 'Oven rack side'):
            supported = 0
            for part in named(prefix):
                other_low, other_high = limits(part)
                overlap = [min(high[i], other_high[i])-max(low[i], other_low[i]) for i in range(3)]
                supported += min(overlap) > 0
            assert supported == 1, (holder.name, prefix)
    assert len(named('Wall-mounted oven rack guide')) == 4
    readouts = named('Oven temperature display')
    assert len(readouts) == 2 and all(obj.data.body == '180 °C' for obj in readouts)
    marks = named('Printed induction zone')
    assert len(marks) == 4 and all(obj.data.materials[0].get('village_live_material') for obj in marks)
    assert all(len(obj.data.polygons) == 64 and all(f.normal.z > .99 for f in obj.data.polygons) for obj in marks)

    island = bpy.data.objects['Steel island top']
    assert island.get('bake_group') == 'simmer-finishes'
    assert island.data.materials[0].node_tree.nodes.get('Principled BSDF').inputs['Metallic'].default_value < .3
    for name in ('Cabernet bottle green bottle', 'Bordeaux bottle green bottle',
                 'Island steak sauce ivory serving bowl', 'Roast carving board', 'One-piece folded steel roasting tray'):
        contact(bpy.data.objects[name], island)
    bowls = named('Dining soup ivory bowl') + named('Island steak sauce ivory serving bowl')
    assert len(bowls) == 5 and all(obj.data.materials[0].name == 'Ivory bowl porcelain' for obj in bowls)
    assert not named('Dining soup rolled rim') and not named('Island steak sauce rolled rim')
    for prefix in ('Dinner red wine stem', 'Dinner red wine foot'):
        pieces = named(prefix)
        assert len(pieces) == 4 and all(obj.data.materials[0].name == 'Polished crystal stems and feet' for obj in pieces)

    table, = named('Dining table rounded top')
    table_bottom, _ = limits(table)
    for apron in named('Joined table side apron') + named('Joined table end apron'):
        assert limits(apron)[1].z > table_bottom.z
    chair_back = [limits(obj)[1].y for obj in named('Rear dining chair fitted upholstered back')
                  + named('Rear dining chair curved wooden back panel') + named('Rear dining chair bent oak rear support')]
    aisle = span('Steel island top')[0].y-max(chair_back)
    assert aisle > .80, aisle
    for fork in named('Joined dinner fork handle'):
        contact(fork, table)
    for i, sauce in enumerate(named('Dinner place peppercorn cream sauce')):
        area = sum(face.area for face in sauce.data.polygons)
        assert sum(face.area*face.normal.z for face in sauce.data.polygons)/area > .75, i
    assert len(named('Soup spoon oval bowl')) == 4

    cooktop, = named('Induction hob')
    for pot in named('Open soup pot') + named('Stove steak sauce open steel pot'):
        contact(pot, cooktop)
    handles = named('Joined soup pot side handle')
    lugs = named('Soup pot riveted lug')
    assert len(handles) == 2 and len(lugs) == 4
    pot_lo, pot_hi = span('Open soup pot')
    assert sum(limits(lug)[0].x < pot_hi.x and limits(lug)[1].x > pot_lo.x for lug in lugs) == 4
    for handle in handles:
        low, high = limits(handle)
        assert sum(all(limits(lug)[0][axis] < high[axis] and limits(lug)[1][axis] > low[axis]
                       for axis in range(3)) for lug in lugs) == 2

    characters = [obj for obj in scene.objects if obj.get('variant') == 'penguini']
    character, = characters
    assert character in bpy.data.objects['09 Counter appliances and fittings ROOT'].children
    assert abs(character.matrix_world.translation.z-top.z) < .001
    return {'sink_watertight': True, 'visible_drain': True, 'clear_window_panes': len(windows),
            'visible_oven_cavities': 2, 'aisle_clearance_m': round(aisle, 3),
            'attached_soup_pot_handles': len(handles), 'embedded_penguini': len(characters),
            'oven_rack_guides': 4, 'induction_markings': len(marks),
            'continuous_porcelain_rims': len(bowls), 'island_worktop_baked': True}
