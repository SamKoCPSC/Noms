"""Close-up details in the Crumb & Cozy room, in the archived room's local coordinates."""
import hashlib
from math import cos, exp, sin
from pathlib import Path

from bedroom_watches import ARTWORK
from bedroom_collection import badminton_corner, display_watches, fit_poster_frames

BEDROOM_ATLASES = {'textiles': (2048, 2048), 'workbench': (1024, 1024),
                   'curtains': (1024, 1024), 'collection': (1024, 1024),
                   'prints': (1448, 1086), 'plaster': (1024, 1024), 'smallprops': (1024, 1024),
                   'flooring': (2048, 2048)}


def bedroom_revision():
    source = Path(__file__)
    digest = hashlib.sha256()
    for path in (source, source.with_name('bedroom_collection.py'), source.with_name('bedroom_watches.py'), ARTWORK,
                 source.with_name('bedroom_props.py'), source.with_name('bedroom_shoes.py'), source.with_name('bedroom_shelf.py'),
                 source.with_name('bedroom_furnishings.py'), source.with_name('bedroom_joinery.py'),
                 ARTWORK.with_name('bedroom-props.png')):
        digest.update(path.read_bytes())
    return digest.hexdigest()


def clamp(x):
    return max(0., min(1., x))


def bell(x):
    return exp(-x * x)


def drape(point, throw):
    """One continuous fold field for the duvet, throw, stitched edges and tassels."""
    from mathutils import Vector

    x, y, z = point
    across = x + 1.55
    # Diagonal ridges fan out toward the two hanging sides and the foot of the bed.
    dz = -.040 * bell((x + 1.42) / .21) * bell((y - 1.94) / .20)
    for start, slope, width, height, side in (
        (1.26, .43, .078, .061, 1), (1.56, -.22, .073, .047, 1),
        (.72, -.32, .063, .034, 1), (1.25, -.55, .087, .055, -1),
        (1.71, .19, .078, .040, -1),
    ):
        ridge = (y - start - slope * across - .05 * across ** 2) / width
        strength = clamp(.36 + side * across)
        dz += height * strength * (bell(ridge) - .27 * bell((ridge - 1.4) / 1.4))
    foot = bell((y - .40) / .30)
    pleats = sin(12 * across + 1.6 * y) + .42 * sin(21 * across - .9)
    dz += .025 * foot * pleats
    # Give the hanging fabric depth as well as height at the silhouette.
    dx = (1 if across > 0 else -1) * clamp((abs(across) - .76) / .20) * (
        .026 + .016 * sin(13 * y + across) + .008 * sin(22 * y))
    # Keep the inward valleys of the pleats clear of the rounded mattress corners.
    dy = -foot * (.041 + .017 * pleats)
    if throw:
        ridge = (y - .91 - .22 * across + .05 * cos(3 * across)) / .062
        dz += .035 * bell(ridge) + .013 * bell((ridge + 2.1) / 1.25)
        dy += .031 * sin(3.2 * across + .25) + .015 * cos(6.5 * across)
        # Roll the near corner through an arc, continuing tangent to its turned-back tip.
        depth = max(0., .765 - y + .31 * (x + .80))
        radius, limit = .029, 2.57
        angle = min(depth / radius, limit)
        tip = max(0., depth - radius * limit)
        dy += depth - radius * sin(angle) - tip * cos(angle)
        dz += radius * (1 - cos(angle)) + tip * sin(angle)
    return Vector((x + dx, y + dy, z + dz))


def weave(name, color, yarn_size):
    """Crossing slubs, with a little yarn variation in both color and relief."""
    import bpy

    mat = bpy.data.materials.new(name)
    mat.use_nodes = True
    nodes, links = mat.node_tree.nodes, mat.node_tree.links
    shader = nodes.get('Principled BSDF')
    shader.inputs['Roughness'].default_value = .9
    shader.inputs['Sheen Weight'].default_value = .24
    coord = nodes.new('ShaderNodeTexCoord')
    mix = nodes.new('ShaderNodeMixRGB')
    for i, stretch in enumerate(((1, .16, .73), (.19, 1, .93))):
        scale = nodes.new('ShaderNodeVectorMath')
        scale.operation = 'MULTIPLY'
        scale.inputs[1].default_value = tuple(v / yarn_size for v in stretch)
        links.new(coord.outputs['Object'], scale.inputs[0])
        noise = nodes.new('ShaderNodeTexNoise')
        noise.inputs['Scale'].default_value = 1.
        noise.inputs['Detail'].default_value = 1.
        links.new(scale.outputs[0], noise.inputs['Vector'])
        links.new(noise.outputs['Fac'], mix.inputs[i + 1])
    ramp = nodes.new('ShaderNodeValToRGB')
    for stop, value, shade in zip(ramp.color_ramp.elements, (.22, .78), (.83, 1.17)):
        stop.position = value
        stop.color = (*[c * shade for c in color], 1)
    links.new(mix.outputs[0], ramp.inputs['Fac'])
    links.new(ramp.outputs[0], shader.inputs['Base Color'])
    bump = nodes.new('ShaderNodeBump')
    bump.inputs['Strength'].default_value = .16
    bump.inputs['Distance'].default_value = .0012
    links.new(mix.outputs[0], bump.inputs['Height'])
    links.new(bump.outputs[0], shader.inputs['Normal'])
    mat.diffuse_color = (*color, 1)
    return mat


def deform_fabric(obj, throw):
    # Separate any linked data before moving the authored surface or its seam curve.
    obj.data = obj.data.copy()
    matrix = obj.matrix_world.copy()
    inverse = matrix.inverted()
    def transform(co):
        return inverse @ drape(matrix @ co.to_3d(), throw)

    if obj.type == 'MESH':
        for v in obj.data.vertices:
            v.co = transform(v.co)
        obj.data.update()
    else:
        for spline in obj.data.splines:
            for point in spline.points:
                point.co = (*transform(point.co), point.co.w)
            for point in spline.bezier_points:
                left, center, right = [transform(p) for p in (point.handle_left, point.co, point.handle_right)]
                point.co, point.handle_left, point.handle_right = center, left, right


def bed_and_chair(parts):
    linen = weave('Duvet · washed flax', (.78, .71, .60), .007)
    wool = weave('Throw · warm oat wool', (.30, .19, .115), .010)
    stripe = weave('Throw · unbleached selvedge stripe', (.60, .48, .34), .010)
    plum = weave('Reading chair · heathered plum', (.225, .148, .267), .008)
    # Each mesh of the chef plush shares one placement origin, including its hat and apron.
    chef_origin = next(obj.location.copy() for name, obj in parts if name.startswith('Chef hat • soft band'))
    for name, obj in parts:
        throw = name.startswith(('Taupe throw', 'Throw short woven fringe'))
        if name.startswith('Ivory curtain '):
            obj['bake_group'] = 'curtains'
        elif throw or name.startswith(('Ivory duvet', 'Rounded duvet sewn perimeter', 'Soft folded duvet')):
            obj['bake_group'] = 'textiles'
            if name.startswith('Taupe throw'):
                # The stripes follow the original cloth coordinates around the turned corner.
                obj.data.materials.append(stripe)
                for face in obj.data.polygons:
                    y = (obj.matrix_world @ face.center).y
                    if .712 < y < .725 or .743 < y < .767 or 1.093 < y < 1.113:
                        face.material_index = len(obj.data.materials) - 1
            deform_fabric(obj, throw)
            obj.data.materials[0] = wool if throw else linen
        elif name.startswith(('Penguin plush ', 'Penguin belly hand stitch', 'Penguin crown seam')):
            obj.location.z -= .033
        elif (obj.location - chef_origin).length < 1e-5:
            obj.location.z -= .016
        elif name.startswith(('Lounge chair', 'Ottoman ')) and 'Muted plum lounge' in obj.active_material.name:
            obj.data = obj.data.copy()
            obj.data.materials[0] = plum
            obj['bake_group'] = 'textiles'
            for vertex in obj.data.vertices:
                x, y, z = vertex.co
                if name.startswith('Lounge chair deep seat'):
                    top = clamp(z / .058)
                    vertex.co.z -= top * (.035 * bell(x / .27) * bell((y - .18) / .20)
                                         + .012 * bell((abs(x) - .28 + .13 * y) / .04) * bell(y / .31))
                elif name.startswith('Lounge chair padded arm'):
                    inward = 1 if obj.location.x < 1 else -1
                    inner = clamp((inward * x + .01) / .105)
                    for center, tilt, strength in ((-.27, .65, .022), (-.12, -.38, .013), (.26, .48, .018)):
                        crease = bell((y - center - tilt * z) / .045) * bell((z - .03) / .13)
                        vertex.co.x -= inward * strength * inner * crease
                        vertex.co.z -= .55 * strength * clamp(z / .13) * crease
                elif name.startswith('Lounge chair pillowy back'):
                    front = clamp(-y / .085)
                    vertex.co.y += front * .026 * bell((abs(x) - .23 - .22 * z) / .065) * bell((z + .11) / .14)
            obj.data.update()


def finish(name, color, metallic=0., roughness=.55):
    import bpy
    mat = bpy.data.materials.new(name)
    mat.use_nodes = True
    shader = mat.node_tree.nodes.get('Principled BSDF')
    shader.inputs['Base Color'].default_value = (*color, 1)
    shader.inputs['Roughness'].default_value = roughness
    shader.inputs['Metallic'].default_value = metallic
    mat.diffuse_color = (*color, 1)
    return mat


def part_mesh(room, name, vertices, faces, materials, indices=()):
    import bpy
    mesh = bpy.data.meshes.new(name)
    mesh.from_pydata(vertices, [], faces)
    mesh.update()
    for mat in materials:
        mesh.materials.append(mat)
    for polygon, material_index in zip(mesh.polygons, indices):
        polygon.material_index = material_index
    obj = bpy.data.objects.new(name, mesh)
    room.objects.link(obj)
    obj['bake_group'] = 'workbench'
    return obj


def switch_plate(room, sockets):
    """Cut a continuous sheet with a hole centered on each of the PCB's actual sockets."""
    xs, ys = [sorted({round(co[i], 5) for co in sockets}) for i in range(2)]
    pitch_x, pitch_y = xs[1] - xs[0], ys[1] - ys[0]
    # The loose plate sits behind the build. Its footprint matches the assembled PCB.
    shift_x, shift_y = -.338, .035
    vertices, faces, lookup = [], [], {}
    def corner(x, y, z):
        key = (round(x + shift_x, 6), round(y + shift_y, 6), z)
        if key not in lookup:
            lookup[key] = len(vertices)
            vertices.append(key)
        return lookup[key]

    for i, x in enumerate(xs):
        for j, y in enumerate(ys):
            rings = []
            for w, h, z in ((pitch_x / 2, pitch_y / 2, .857), (.0096, .0096, .857),
                            (.0096, .0096, .8533), (pitch_x / 2, pitch_y / 2, .8533)):
                rings.append([corner(x + a*w, y + b*h, z) for a,b in ((-1,-1),(1,-1),(1,1),(-1,1))])
            for a,b in zip(rings, rings[1:]):
                for k in range(4):
                    following = (k + 1) % 4
                    faces.append((a[k], a[following], b[following], b[k]))
            for k, boundary in enumerate((j == 0, i == len(xs)-1, j == len(ys)-1, i == 0)):
                if boundary:
                    following = (k + 1) % 4
                    faces.append((rings[3][k], rings[3][following], rings[0][following], rings[0][k]))
    metal = finish('Switch plate · satin aluminium', (.48, .52, .54), .65, .43)
    metal.node_tree.nodes.get('Principled BSDF').inputs['Anisotropic'].default_value = .45
    obj = part_mesh(room, 'Keyboard · punched aluminium switch plate', vertices, faces, [metal])
    bevel = obj.modifiers.new('Deburred edges', 'BEVEL')
    bevel.width, bevel.segments = .0006, 2
    obj.modifiers.new('Planar rolled faces', 'WEIGHTED_NORMAL')


def populate_board(room, sockets):
    ivory = finish('Keycaps · warm PBT', (.77, .70, .59))
    lilac = finish('Keycaps · heather', (.41, .28, .56))
    violet = finish('Keycaps · blackberry', (.19, .075, .30))
    housing = finish('Switches · sea glass', (.14, .42, .34))
    stem = finish('Switches · apricot stems', (.81, .34, .13))
    materials = [ivory, lilac, violet, housing, stem]
    verts, faces, indices = [], [], []
    def layers(x, y, z, levels, material):
        # Chamfered skirt, tapered shoulders and a shallow dished top.
        start = len(verts)
        for width, height, dz in levels:
            cut = min(width, height) * .24
            verts.extend((x+a, y+b, z+dz) for a,b in (
                (-width+cut,-height),(width-cut,-height),(width,-height+cut),(width,height-cut),
                (width-cut,height),(-width+cut,height),(-width,height-cut),(-width,-height+cut)))
        faces.append(tuple(start + k for k in reversed(range(8))))
        for layer in range(len(levels)-1):
            base = start + layer * 8
            for k in range(8):
                other = (k+1) % 8
                faces.append((base+k, base+other, base+8+other, base+8+k))
        faces.append(tuple(start+(len(levels)-1)*8+k for k in range(8)))
        indices.extend([material] * (2+8*(len(levels)-1)))

    rows = sorted({round(v.x, 5) for v in sockets})
    cols = sorted({round(v.y, 5) for v in sockets})
    for p in sockets:
        x,y,z = p
        row, col = rows.index(round(x,5)), cols.index(round(y,5))
        count = (7, 8, 6, 5, 4)[row]
        if col < count:
            color = 2 if col == 0 and row in (0,4) else 1 if col == 0 or row == 0 else 0
            layers(x,y,z,[(.0129,.0120,0),(.0129,.0120,.005),(.0104,.0101,.015),
                          (.0092,.0091,.016),(.0045,.0046,.0147)],color)
        elif col == count or (row == 1 and col == 10):
            layers(x,y,z,[(.0103,.0103,0),(.0103,.0103,.005),(.0086,.0086,.0075)],3)
            layers(x,y,z,[(.0020,.0052,.0074),(.0020,.0052,.0104)],4)
            layers(x,y,z,[(.0052,.0018,.0074),(.0052,.0018,.0103)],4)
    part_mesh(room, 'Keyboard · part-populated switch bank', verts, faces, materials, indices)


def workbench(room, parts):
    import bpy
    from mathutils import Vector
    mat = finish('Workbench · slate blue ESD rubber', (.135, .185, .20), roughness=.88)
    pcb = finish('Keyboard · jade solder mask', (.032, .22, .135), roughness=.45)
    sockets = []
    for name, obj in parts:
        if name.startswith('Switch plate '):
            bpy.data.objects.remove(obj, do_unlink=True)
        elif name.startswith(('Keyboard exposed green', 'Keyboard PCB support foam', 'PCB hot swap', 'PCB gold')):
            # The foam sits on the case liner and carries the board, sockets and contacts.
            obj.location += Vector((0, -.469, .0343))
            if name.startswith('Keyboard exposed'):
                obj.data = obj.data.copy()
                obj.data.materials[0] = pcb
            if name.startswith('PCB hot swap'):
                sockets.append(Vector((obj.location.x, obj.location.y, .9072)))
            obj['bake_group'] = 'workbench'
        elif name.startswith(('Keyboard case', 'Keyboard project lower', 'Keyboard brass mounting')):
            obj.location.y += .1305
            obj['bake_group'] = 'workbench'
        elif name.startswith(('Sorted loose keycap','Sorted keycap tray')):
            obj.location.x += .21
            obj.location.y -= .21
            obj['bake_group'] = 'workbench'
        elif name.startswith('Keyboard assembly ESD mat'):
            obj.data = obj.data.copy()
            obj.data.materials[0] = mat
            obj['bake_group'] = 'workbench'
    assert len(sockets) == 65
    switch_plate(room, sockets)
    populate_board(room, sockets)


def refine_bedroom(room):
    from bedroom_furnishings import finish_furnishings
    from bedroom_joinery import finish_joinery
    from bedroom_props import upgrade_room_props
    from bedroom_shelf import upgrade_shelf_props
    from glass import label
    parts = [(label(obj.name), obj) for obj in room.objects]
    bed_and_chair(parts)
    fit_poster_frames(parts)
    badminton_corner(parts, weave, finish)
    upgrade_room_props(room, parts, finish, weave)
    upgrade_shelf_props(room, parts, finish)
    finish_furnishings(room, parts, finish, weave)
    finish_joinery(room, parts, finish, weave)
    workbench(room, parts)
    display_watches(room, parts, finish)
    room['bedroom_revision'] = bedroom_revision()


def unwrap_curtain(obj):
    """Lay out both sides of the pleated panels and their narrow hems without UV overlap."""
    from glass import label
    mesh = obj.data
    # The source is a regular quad grid. Solidify appends its back and a perimeter rim.
    first_face = list(mesh.polygons[0].vertices)
    columns = first_face[1] - first_face[0]
    points = len(mesh.vertices) // 2
    rows, remainder = divmod(points, columns)
    assert remainder == 0 and rows > 1 and columns > 1
    panel = int('right panel' in label(obj.name))
    uv = mesh.uv_layers.new(name='UVMap')

    def rim_index(row, col):
        if row == 0: return col
        if col == columns - 1: return columns - 1 + row
        if row == rows - 1: return columns + rows - 2 + columns - 1 - col
        return 2 * (columns - 1) + (rows - 1) + rows - 1 - row

    perimeter = 2 * (columns + rows - 2)
    for face in mesh.polygons:
        corners = [divmod(mesh.loops[i].vertex_index, points) for i in face.loop_indices]
        rim = len({side for side, _ in corners}) > 1
        for loop, (side, point) in zip(face.loop_indices, corners):
            row, col = divmod(point, columns)
            if rim:
                along = rim_index(row, col)
                if along == 0 and any(rim_index(*divmod(k, columns)) == perimeter - 1 for _, k in corners):
                    along = perimeter
                u = .01 + .98 * along / perimeter
                v = .012 + .035 * panel + .012 * side
            else:
                u = .25 * (panel * 2 + side) + .01 + .23 * col / (columns - 1)
                v = .081 + .907 * row / (rows - 1)
            uv.data[loop].uv = (u, v)
