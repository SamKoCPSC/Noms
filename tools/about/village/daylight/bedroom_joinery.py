"""Walnut joinery and the woven reading-nook rug in Crumb & Cozy."""
from math import hypot, pi, sqrt, tau
from random import Random

import bpy
import numpy as np
from mathutils import Matrix, Vector

from bedroom_furnishings import rounded_outline
from bedroom_props import bands, bead, detail, replace_mesh, turned


def walnut_surface(finish):
    mat = finish('Joinery · oiled black walnut', (.166, .080, .038), roughness=.43)
    tree = mat.node_tree
    nodes, link = tree.nodes, tree.links.new
    wood = nodes.new('ShaderNodeAttribute')
    wood.attribute_name = 'BoardCut'
    # A slow bend in the tree axis exposes cathedral grain on flat-sawn faces.
    noise = nodes.new('ShaderNodeTexNoise')
    link(wood.outputs['Vector'], noise.inputs['Vector'])
    noise.inputs['Scale'].default_value = 1.35
    noise.inputs['Detail'].default_value = 1.8
    bend = nodes.new('ShaderNodeVectorMath')
    bend.operation = 'MULTIPLY'
    bend.inputs[1].default_value = (0, .12, .19)
    link(noise.outputs['Color'], bend.inputs[0])
    center = nodes.new('ShaderNodeVectorMath')
    center.operation = 'ADD'
    link(wood.outputs['Vector'], center.inputs[0])
    link(bend.outputs[0], center.inputs[1])
    rings = nodes.new('ShaderNodeTexWave')
    rings.wave_type = 'RINGS'
    rings.rings_direction = 'X'
    rings.inputs['Scale'].default_value = 29
    rings.inputs['Distortion'].default_value = 3.6
    rings.inputs['Detail Scale'].default_value = .55
    link(center.outputs[0], rings.inputs['Vector'])

    # Open pores run along the board and break up the very regular annual rings.
    stretch = nodes.new('ShaderNodeVectorMath')
    stretch.operation = 'MULTIPLY'
    stretch.inputs[1].default_value = (4, 150, 120)
    link(wood.outputs['Vector'], stretch.inputs[0])
    pores = nodes.new('ShaderNodeTexNoise')
    pores.inputs['Scale'].default_value = 1
    pores.inputs['Detail'].default_value = 1.5
    link(stretch.outputs[0], pores.inputs['Vector'])
    # Narrow latewood lines sit within a broader, softer field of earlywood.
    latewood = nodes.new('ShaderNodeMath')
    latewood.operation = 'POWER'
    link(rings.outputs['Fac'], latewood.inputs[0])
    latewood.inputs[1].default_value = 5.2
    earlywood = nodes.new('ShaderNodeMath')
    earlywood.operation = 'SUBTRACT'
    earlywood.inputs[0].default_value = 1
    link(latewood.outputs[0], earlywood.inputs[1])
    grain = nodes.new('ShaderNodeMixRGB')
    grain.inputs[0].default_value = .76
    link(earlywood.outputs[0], grain.inputs[1])
    link(pores.outputs['Fac'], grain.inputs[2])
    ramp = nodes.new('ShaderNodeValToRGB')
    ramp.color_ramp.interpolation = 'EASE'
    for stop, pos, color in zip(ramp.color_ramp.elements, (.18, .83),
                                ((.107, .046, .021), (.205, .107, .055))):
        stop.position = pos
        stop.color = (*color, 1)
    variation = nodes.new('ShaderNodeMixRGB')
    variation.inputs[0].default_value = .27
    link(grain.outputs[0], variation.inputs[1])
    link(noise.outputs['Fac'], variation.inputs[2])
    link(variation.outputs[0], ramp.inputs['Fac'])
    tone = nodes.new('ShaderNodeAttribute')
    tone.attribute_name = 'BoardTone'
    shade = nodes.new('ShaderNodeVectorMath')
    shade.operation = 'SCALE'
    link(ramp.outputs['Color'], shade.inputs[0])
    link(tone.outputs['Fac'], shade.inputs['Scale'])
    link(shade.outputs[0], nodes.get('Principled BSDF').inputs['Base Color'])
    return mat


def cut_board(obj, material, seed, *, along_y=False, vertical_face=False, shade=1):
    """Sample a different lengthwise cut per board, continuous across face and end grain."""
    mesh = obj.data
    rng = Random(seed)
    offset = Vector((rng.uniform(-6, 6), rng.uniform(-.11, .07), rng.uniform(.025, .13)))
    mesh.attributes.new('BoardCut', 'FLOAT_VECTOR', 'POINT')
    tones = mesh.attributes.new('BoardTone', 'FLOAT', 'POINT')
    # Adding the second layer may reallocate Blender's attribute data.
    coords = mesh.attributes['BoardCut']
    tone = shade * rng.uniform(.89, 1.11)
    for v in mesh.vertices:
        x, y, z = v.co
        if along_y:
            x, y = y, -x
        if vertical_face:
            y, z = z, -y
        coords.data[v.index].vector = Vector((x, y, z)) + offset
        tones.data[v.index].value = tone
    mesh.materials[0] = material


def baseboard(obj, wood, along_y):
    # Sweep the same ogee profile along both walls. The inner ends meet on x = -y.
    profile = [(0, .020), (.045, .020), (.045, .132), (.043, .136),
               (.041, .1365), (.0405, .144), (.038, .147), (.033, .1485),
               (.030, .153), (.029, .161), (.0295, .177), (.028, .182),
               (.023, .188), (.018, .190), (0, .190)]
    rows = [[], []]
    for depth, z in profile:
        wall = 3.0675 - depth
        # A hairline clearance along the diagonal keeps the end caps from overlapping.
        if along_y:
            ends = [(-wall, -3.10, z), (-wall, wall-.00055, z)]
        else:
            ends = [(-wall+.00055, wall, z), (3.10, wall, z)]
        for row, point in zip(rows, ends):
            row.append(Vector(point) - obj.location)
    bands(obj, rows, [wood], caps=True, smooth=False, reverse=True)
    cut_board(obj, wood, 11 if along_y else 12, along_y=along_y, vertical_face=True, shade=.66)
    obj['bake_group'] = 'flooring'


def woven_pile(finish):
    """A seamless eight-yarn swatch with alternating over/under crossings and spun ply."""
    mat = finish('Rug · oatmeal basket weave', (.55, .475, .36), roughness=.94)
    pixels = 256
    y, x = np.mgrid[:pixels, :pixels] * (8 / pixels)
    # Slight variation follows a yarn continuously over the full, repeating swatch.
    x = x + .034*np.sin(tau*y/4) + .022*np.sin(tau*y/8)
    y = y + .037*np.cos(tau*x/8)
    ix, iy = np.floor(x), np.floor(y)
    u, v = x-ix-.5, y-iy-.5
    warp = np.sqrt(np.maximum(0, 1-(u/.49)**2))
    weft = np.sqrt(np.maximum(0, 1-(v/.49)**2))
    over = np.cos(pi*(ix+iy)) > 0
    warp *= .71 + .29*np.where(over, np.cos(pi*v), -np.cos(pi*v))
    weft *= .71 + .29*np.where(over, -np.cos(pi*u), np.cos(pi*u))
    relief = .14 + .79*np.maximum(warp, weft)
    relief += .045*np.where(warp > weft, np.cos(tau*(3*x+y)), np.cos(tau*(3*y-x)))
    rgba = np.ones((pixels, pixels, 4), dtype=np.float32)
    rgba[:, :, :3] = np.clip(relief[:, :, None], 0, 1)
    sample = bpy.data.images.new('Oatmeal basket weave · yarn relief', width=pixels, height=pixels, alpha=False)
    sample.colorspace_settings.name = 'Non-Color'
    sample.pixels.foreach_set(rgba.ravel())
    sample.pack()
    nodes, link = mat.node_tree.nodes, mat.node_tree.links.new
    coord = nodes.new('ShaderNodeTexCoord')
    scale = nodes.new('ShaderNodeVectorMath')
    scale.operation = 'MULTIPLY'
    scale.inputs[1].default_value = (9, 10.5, 1)
    link(coord.outputs['Object'], scale.inputs[0])
    tex = nodes.new('ShaderNodeTexImage')
    tex.image = sample
    link(scale.outputs[0], tex.inputs['Vector'])
    dye = nodes.new('ShaderNodeValToRGB')
    for stop, color in zip(dye.color_ramp.elements, ((.385,.323,.233),(.637,.558,.431))):
        stop.color = (*color, 1)
    link(tex.outputs['Color'], dye.inputs['Fac'])
    shader = nodes.get('Principled BSDF')
    shader.inputs['Sheen Weight'].default_value = .24
    link(dye.outputs[0], shader.inputs['Base Color'])
    bump = nodes.new('ShaderNodeBump')
    bump.inputs['Distance'].default_value = .0014
    bump.inputs['Strength'].default_value = .36
    link(tex.outputs['Color'], bump.inputs['Height'])
    link(bump.outputs[0], shader.inputs['Normal'])
    return mat


def fit_rug(parts, finish, weave):
    rug = next(obj for n, obj in parts if n.startswith('Lounge rounded oatmeal'))
    local = rug.matrix_world.inverted()
    feet = []
    for name, obj in parts:
        if name.startswith(('Lounge felt foot pad', 'Lounge table felt foot', 'Raincoat penguin felt foot')):
            mid = local @ obj.matrix_world @ ((Vector(obj.bound_box[0]) + Vector(obj.bound_box[6])) / 2)
            feet.append((mid.x, mid.y))
    assert len(feet) == 13
    pile = woven_pile(finish)
    edging = weave('Rug · heather plum binding', (.302,.216,.302), .007)
    nx, ny = 112, 102
    radius, half_x, half_y = .174, 1.369, 1.254
    vertices, faces = [], []
    for j in range(ny + 1):
        y = half_y*(2*j/ny-1)
        corner = max(0., abs(y)-(half_y-radius))
        width = half_x-radius + sqrt(max(0., radius**2-corner**2))
        for i in range(nx + 1):
            x = width*(2*i/nx-1)
            d = min(hypot(x-fx, y-fy) for fx,fy in feet)
            t = max(0., min(1., (d-.041)/.066))
            z = .0399 + .0095*t*t*(3-2*t)
            vertices.append((x, y, z))
            if j and i:
                k = len(vertices)-1
                faces.append((k-nx-2, k-nx-1, k, k-1))
    pile_faces = len(faces)
    # The rounded binding shares the top mesh boundary and wraps around its cut edge.
    rim = (list(range(nx+1)) + [j*(nx+1)+nx for j in range(1,ny+1)] +
           [ny*(nx+1)+i for i in range(nx-1,-1,-1)] +
           [j*(nx+1) for j in range(ny-1,0,-1)])
    edge = [vertices[k] for k in rim]
    for offset, z in ((.004,.0497), (.012,.051), (.017,.050), (.020,.047),
                      (.021,.042), (.021,.031), (.018,.027), (.012,.023)):
        ring = []
        for x,y,_ in edge:
            cx = max(-half_x+radius, min(half_x-radius, x))
            cy = max(-half_y+radius, min(half_y-radius, y))
            length = hypot(x-cx, y-cy)
            ring.append(len(vertices))
            vertices.append((x+offset*(x-cx)/length, y+offset*(y-cy)/length, z))
        faces.extend((rim[i], ring[i], ring[(i+1)%len(rim)], rim[(i+1)%len(rim)]) for i in range(len(rim)))
        rim = ring
    faces.append(tuple(reversed(rim)))
    mesh = replace_mesh(rug, vertices, faces, [pile, edging], smooth=True)
    for p in list(mesh.polygons)[pile_faces:]:
        p.material_index = 1
    mesh.polygons[-1].use_smooth = False
    rug['bake_group'] = 'flooring'
    for name, trim in parts:
        if name.startswith('Rug softly stitched plum border'):
            trim.data = trim.data.copy()
            trim.data.materials[0] = edging
            trim.data.bevel_depth *= .65
            trim.location.z += .0118
            trim['bake_group'] = 'flooring'


def drawer_fronts(room, parts, wood, finish):
    brass = finish('Nightstand · satin brass pulls', (.49,.276,.081), metallic=.73, roughness=.32)
    inside = finish('Nightstand · recessed walnut interior', (.046,.022,.013), roughness=.68)
    for side in ('Left', 'Right'):
        group = [(n, o) for n, o in parts if n.startswith(side+' bedside chest ')]
        chest = next(o for n, o in group if n.endswith(' body'))
        fronts = sorted((o for n,o in group if 'inset drawer' in n), key=lambda o:o.location.z)
        pulls = sorted((o for n,o in group if 'brass handle' in n), key=lambda o:o.location.z)
        assert len(fronts) == len(pulls) == 3
        # The cavity is part of the carcass. Daylight can reach the actual gaps around all six fronts.
        rows = []
        for w,h,y,r in ((.406,.656,.210,.008), (.410,.660,.206,.009),
                        (.410,.660,-.206,.009), (.406,.656,-.210,.007),
                        (.374,.539,-.210,.005), (.372,.537,-.208,.004), (.372,.537,-.178,.004)):
            opening = w < .38
            dz = fronts[1].location.z-chest.location.z if opening else 0
            rows.append([(x,y,z+dz) for x,z in rounded_outline(w,h,r)])
        mesh = bands(chest, rows, [chest.active_material, inside], caps=True, smooth=False)
        for p in list(mesh.polygons)[-len(rows[0])-2:]:
            p.material_index = 1
        chest['bake_group'] = 'architecture'
        for level,(front,handle) in enumerate(zip(fronts,pulls)):
            front.location.y = chest.location.y-.210
            rows = [[(x,y,z) for x,z in rounded_outline(w,h,r)]
                    for w,h,y,r in ((.364,.172,.018,.0035), (.366,.174,.016,.004),
                                    (.366,.174,-.001,.004), (.363,.171,-.0025,.003))]
            bands(front,rows,[wood],caps=True,smooth=False)
            cut_board(front,wood,50+level+(5 if side=='Right' else 0),vertical_face=True)
            front['bake_group'] = 'flooring'
            # The grip returns into two spun rosettes, each seated on the drawer face.
            handle.matrix_world = Matrix.Translation((front.location.x,front.location.y-.0025,handle.location.z))
            path = [(-.054,-.002,0),(-.054,-.018,0),(-.053,-.022,0),(-.050,-.025,0),
                    (-.045,-.026,0),(.045,-.026,0),(.050,-.025,0),(.053,-.022,0),(.054,-.018,0),(.054,-.002,0)]
            bead(handle,path,.0052,brass,12)
            for x in (-.054,.054):
                mount = detail(room,'Nightstand · spun pull backplate',handle)
                mount.matrix_world = handle.matrix_world @ Matrix.Translation((x,0,0)) @ Matrix.Rotation(pi/2,4,'X')
                turned(mount,[(.0108,-.0002),(.012,.0004),(.012,.0016),(.011,.0023),
                              (.008,.0026),(.0065,.0038),(.0063,.0058),(.0053,.0063)],brass,28)


def finish_joinery(room, parts, finish, weave):
    wood = walnut_surface(finish)
    for name, obj in parts:
        if name.startswith('Walnut plank '):
            row, col = map(int, name.removeprefix('Walnut plank ').split('-'))
            obj.data = obj.data.copy()
            cut_board(obj, wood, row*10+col)
            obj.modifiers[0].width = .0016
            obj['bake_group'] = 'flooring'
        elif name.startswith('Walnut skirting with joined corn'):
            baseboard(obj,wood,abs(obj.location.x)>1)
    fit_rug(parts,finish,weave)
    drawer_fronts(room,parts,wood,finish)
