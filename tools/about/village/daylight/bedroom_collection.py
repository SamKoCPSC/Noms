"""Watch display, original framed prints and badminton equipment in Crumb & Cozy."""
from math import exp, radians


def display_watches(room, parts, finish):
    import bpy
    from bedroom_watches import install_watches
    from mathutils import Matrix, Vector
    from glass import bounds

    cushion = next(o for n, o in parts if n == 'Watch box suede watch cushion')
    lining = next(o for n, o in parts if n == 'Watch box suede interior')
    pivot = cushion.matrix_world.translation
    tilt = Matrix.Translation(pivot) @ Matrix.Rotation(radians(54), 4, 'X') @ Matrix.Translation(-pivot)
    low = min((tilt @ cushion.matrix_world @ v.co).z for v in cushion.data.vertices)
    # Seat the compressed end of each roll just inside the suede lining.
    placement = Matrix.Translation((0, 0, bounds(lining)[1].z - low - .002)) @ tilt
    install_watches(room, parts, placement, finish)
    for name, obj in parts:
        if not name.startswith('Watch box '):
            continue
        obj['bake_group'] = 'collection'
        if name.startswith('Watch box collector watch'):
            if not name.endswith(' dial'):
                bpy.data.objects.remove(obj, do_unlink=True)
        elif name.startswith('Watch box suede watch cushion'):
            obj.matrix_world = placement @ obj.matrix_world
        elif name.startswith(('Watch box front or back', 'Watch box side')):
            # Lower the front rail and slope the side rails up to the original lid hinges.
            if name.startswith('Watch box front or back') and obj.location.y > pivot.y:
                continue
            obj.data = obj.data.copy()
            matrix = obj.matrix_world.copy()
            inverse = matrix.inverted()
            lo, hi = bounds(obj)
            for vertex in obj.data.vertices:
                p = matrix @ vertex.co
                front = 1 if name.startswith('Watch box front') else (hi.y - p.y) / (hi.y - lo.y)
                p.z -= .052 * front * (p.z - lo.z) / (hi.z - lo.z)
                vertex.co = inverse @ p
            obj.data.update()
        elif name == 'Watch box brass latch':
            obj.location.z -= .028


def fit_poster_frames(parts):
    from mathutils import Matrix

    # The plaster face is y=3.070. Bring the backs flush and reduce the deep
    # stand-off of this pair of slim frames, keeping their print and mount layers.
    mount = Matrix.Translation((0, 3.069, 0)) @ Matrix.Diagonal((1, .60, 1, 1)) @ Matrix.Translation((0, -3.062, 0))
    for name, obj in parts:
        if name.startswith(('League of Legends ', 'Overwatch ')):
            obj.matrix_world = mount @ obj.matrix_world
            if 'printed artwor' in name:
                obj['bake_group'] = 'prints'
        elif name == 'Back solid plaster wall':
            obj['bake_group'] = 'plaster'


def sculpt_bag_panel(obj, front, cloth):
    """Retain the sewn perimeter and shape the broad face beneath the two handle anchors."""
    import bpy
    from mathutils import Vector

    source = obj.data
    sign = -1 if front else 1
    cap = max(source.polygons, key=lambda p: sign * p.normal.y)
    rim = list(cap.vertices)
    assert len(rim) > 30
    coords = [v.co.copy() for v in source.vertices]
    faces = [list(face.vertices) for face in source.polygons if face.index != cap.index]
    flat_faces = len(faces)
    center = sum((coords[i] for i in rim), Vector()) / len(rim)

    def relief(x, z):
        # Each handle base draws two diagonal folds into the nylon. Keep the
        # lower face flat where the printed logos and shoe pocket are attached.
        upper = min(1., max(0., (z - .175) / .062))
        depth = .010 * exp(-((z - .267) / .098) ** 2)
        for anchor, direction in ((-.155, 1), (.16, -1)):
            along = x - anchor - direction * .50 * (.332 - z)
            weight = exp(-((z - .303) / .084) ** 2)
            depth += weight * (.008 * exp(-((along - .023) / .023) ** 2)
                               - .020 * exp(-(along / .014) ** 2))
        return upper * depth

    previous = rim
    for step in range(1, 26):
        t = 1 - step / 26
        ring = []
        for i in rim:
            p = center.lerp(coords[i], t)
            p.y += sign * min(1., (1 - t) * 7) * relief(p.x, p.z)
            ring.append(len(coords))
            coords.append(p)
        for j in range(len(rim)):
            following = (j + 1) % len(rim)
            faces.append((previous[j], previous[following], ring[following], ring[j]))
        previous = ring
    center.y += sign * relief(center.x, center.z)
    for j in range(len(rim)):
        faces.append((previous[j], previous[(j + 1) % len(rim)], len(coords)))
    coords.append(center)
    mesh = bpy.data.meshes.new('Badminton bag · shaped nylon panel')
    mesh.from_pydata(coords, [], faces)
    mesh.materials.append(cloth)
    mesh.update()
    for face in mesh.polygons:
        face.use_smooth = face.index >= flat_faces
    obj.data = mesh
    # Preserve the rounded boundary, but let the new fabric slopes supply their own normals.
    for modifier in list(obj.modifiers):
        if modifier.type == 'WEIGHTED_NORMAL':
            obj.modifiers.remove(modifier)


def badminton_corner(parts, weave, finish):
    from mathutils import Matrix, Vector

    by_name = dict(parts)
    hoop = by_name['Badminton racket oval carbon rim']
    butt = by_name['Badminton racket butt cap']
    old = hoop.matrix_world.copy()
    unit = old.to_scale().x
    up = Vector((-.34, .19, .92)).normalized()
    width = Vector((-.97, .25, 0)).cross(up).normalized()
    depth = up.cross(width)
    orientation = Matrix((width, depth, up)).transposed().to_4x4() @ Matrix.Scale(unit, 4)
    rotate = orientation @ old.inverted()
    # Establish two real contacts: the carbon hoop against the left wall and
    # the bottom of the grip on the walnut floor. Do not rotate the string grid separately.
    min_x = min((orientation @ p.co.to_3d()).x for p in hoop.data.splines[0].points) - hoop.data.bevel_depth * unit
    min_z = min((rotate @ butt.matrix_world @ v.co).z for v in butt.data.vertices)
    move = Matrix.Translation((-3.069 - min_x, -2.652, .0265 - min_z)) @ rotate
    string = finish('Racket · graphite woven strings', (.085, .115, .13), roughness=.69)
    string['village_live_material'] = True
    cloth = weave('Badminton bag · woven slate nylon', (.057, .077, .097), .005)

    for name, obj in parts:
        if name.startswith(('Badminton racket ', 'Badminton shaft silver collar', 'Badminton grip spiral')):
            obj.matrix_world = move @ obj.matrix_world
            obj['bake_group'] = 'collection'
            if name.startswith(('Badminton racket cross string', 'Badminton racket main string')):
                obj.data = obj.data.copy()
                obj.data.materials[0] = string
                # Keep the length between grommets and give the fine cord a readable diameter.
                for v in obj.data.vertices:
                    v.co.x *= 1.35
                    v.co.y *= 1.35
        elif obj.type != 'EMPTY' and name.startswith(('Yonex ', 'Bag rubber protective foot')):
            if name.startswith(('Yonex shaped front accessories', 'Yonex shaped back panel')):
                sculpt_bag_panel(obj, name.startswith('Yonex shaped front'), cloth)
            obj.location.x += .145
            obj.location.y += .017
            obj['bake_group'] = 'collection'


def soften_plaster_bake(image):
    """Filter Monte Carlo speckle on the untextured wall, keeping frame contact edges."""
    import numpy as np

    width, height = image.size
    rgba = np.empty(width * height * 4, dtype=np.float32)
    image.pixels.foreach_get(rgba)
    rgba = rgba.reshape(height, width, 4)
    rgb = rgba[:, :, :3]
    luma = rgb @ np.array((.213, .715, .072), dtype=np.float32)
    total = np.zeros_like(rgb)
    weights = np.zeros_like(luma)
    padded = np.pad(rgb, ((3, 3), (3, 3), (0, 0)), mode='edge')
    padded_luma = np.pad(luma, 3, mode='edge')
    for dy in range(-3, 4):
        for dx in range(-3, 4):
            ys, xs = slice(3 + dy, 3 + dy + height), slice(3 + dx, 3 + dx + width)
            delta = (padded_luma[ys, xs] - luma) / (.035 + .18 * luma)
            weight = np.exp(-.5 * delta**2 - (dx*dx + dy*dy) / 7)
            weights += weight
            total += weight[:, :, None] * padded[ys, xs]
    rgba[:, :, :3] = total / weights[:, :, None]
    image.pixels.foreach_set(rgba.ravel())
    image.update()
