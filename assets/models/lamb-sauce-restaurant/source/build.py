"""Build the standalone lamb sauce restaurant study in Blender 4.3."""

from math import cos, sin, pi, tau
from pathlib import Path
from random import Random
import sys

import bpy
from mathutils import Vector

root = Path(__file__).resolve().parents[1]
for directory in ["models", "previews"]:
    (root / directory).mkdir(exist_ok=True)

bpy.ops.wm.read_factory_settings(use_empty=True)
scene = bpy.context.scene
scene.unit_settings.system = "METRIC"
args = sys.argv[sys.argv.index("--") + 1 :] if "--" in sys.argv else []
groups = []


def group(name):
    collection = bpy.data.collections.new(name)
    scene.collection.children.link(collection)
    groups.append(collection)
    return collection


def material(name, color, metal=0, rough=0.48, glow=0):
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    rgba = tuple((int(color[i : i + 2], 16) / 255) ** 2.2 for i in (0, 2, 4)) + (1,)
    m.diffuse_color = rgba
    shader = m.node_tree.nodes.get("Principled BSDF")
    shader.inputs["Base Color"].default_value = rgba
    shader.inputs["Metallic"].default_value = metal
    shader.inputs["Roughness"].default_value = rough
    if glow:
        shader.inputs["Emission Color"].default_value = rgba
        shader.inputs["Emission Strength"].default_value = glow
    return m


def place(name, data, pos, mat=None, angle=0):
    o = bpy.data.objects.new(name, data)
    active.objects.link(o)
    o.location = pos
    o.rotation_euler.z = angle
    if mat and not data.materials:
        data.materials.append(mat)
    return o


meshes = {}


def solid(name, at, verts, faces, mat, bevel=0, angle=0):
    key = (tuple(verts), tuple(faces), mat.name)
    if key not in meshes:
        data = bpy.data.meshes.new(name)
        data.from_pydata(verts, [], faces)
        data.update()
        meshes[key] = data
    o = place(name, meshes[key], at, mat, angle)
    if bevel:
        b = o.modifiers.new("Edge light", "BEVEL")
        b.segments = 2
        b.width = bevel
        b.harden_normals = True
        o.modifiers.new("Planar faces", "WEIGHTED_NORMAL")
    return o


def profile(name, at, shapes, n, mat, bevel=0, angle=0):
    verts = [(x, y, z) for z, ring in shapes for x, y in ring]
    faces = [tuple(reversed(range(n)))]
    for j in range(len(shapes) - 1):
        for i in range(n):
            a, b = n * j + i, n * j + (i + 1) % n
            faces.append((a, b, b + n, a + n))
    faces.append(tuple(range(len(verts) - n, len(verts))))
    return solid(name, at, verts, faces, mat, bevel, angle)


def rect(w, d):
    return [(w * x * 0.5, d * y * 0.5) for x, y in [(-1, -1), (1, -1), (1, 1), (-1, 1)]]


def box(name, pos, dims, mat, bevel=0.009, angle=0):
    w, d, h = dims
    return profile(
        name,
        pos,
        [(z, rect(w, d)) for z in (-h / 2, h / 2)],
        4,
        mat,
        min(bevel, min(dims) * 0.32),
        angle,
    )


def turn(name, pos, rings, mat, n=24, bevel=0):
    shapes = [
        (z, [(r * cos(tau * i / n), r * sin(tau * i / n)) for i in range(n)]) for z, r in rings
    ]
    return profile(name, pos, shapes, n, mat, bevel)


def disc(name, pos, r, h, mat, n=24, bevel=0):
    return turn(name, pos, [(-h / 2, r), (h / 2, r)], mat, n, bevel)


def sign(message, pos, size, mat, angle=0):
    data = bpy.data.curves.new(message, "FONT")
    data.body = message
    data.align_x = data.align_y = "CENTER"
    data.size = size
    data.extrude = 0.0006
    data.resolution_u = 4
    o = place(message, data, pos, mat, angle)
    o.rotation_euler.x = pi / 2
    return o


def bulb(name, pos, radii, mat, angle=0):
    o = turn(name, pos, [(sin(t * 0.3), cos(t * 0.3)) for t in range(-5, 6)], mat, 14)
    o.scale = radii
    o.rotation_euler.z = angle
    return o


def tube(name, path, r, mat, n=10):
    # Sweep a round section along the centreline, sharing repeated fittings.
    origin = Vector(path[0])
    points = [Vector(v) - origin for v in path]
    verts, faces = [], [tuple(reversed(range(n)))]
    for i, p in enumerate(points):
        tangent = (points[min(i + 1, len(points) - 1)] - points[max(i - 1, 0)]).normalized()
        if not i:
            axis = tangent.orthogonal().normalized()
        normal = tangent.cross(axis).normalized()
        axis = normal.cross(tangent)
        for j in range(n):
            a = tau * j / n
            verts.append(tuple(round(v, 5) for v in p + r * (axis * cos(a) + normal * sin(a))))
            if i:
                u = (i - 1) * n + j
                v = (i - 1) * n + (j + 1) % n
                faces.append((u, v, v + n, u + n))
    faces.append(tuple(range(len(verts) - n, len(verts))))
    return solid(name, origin, verts, faces, mat)


def label_material():
    mat = material("House label", "FFF0C8", rough=0.55)
    tex = mat.node_tree.nodes.new("ShaderNodeTexImage")
    tex.image = bpy.data.images.load(str(root / "source" / "label.png"))
    tex.image.pack()
    tex.location = (-430, 230)
    shader = mat.node_tree.nodes.get("Principled BSDF")
    mat.node_tree.links.new(tex.outputs["Color"], shader.inputs["Base Color"])
    return mat


def bottle(x, y, z, scale=1, facing=0):
    pos = (x, y, z)
    body = turn(
        "Lamb sauce",
        pos,
        [
            (0, 0.04),
            (0.007, 0.047),
            (0.142, 0.047),
            (0.156, 0.044),
            (0.177, 0.026),
            (0.188, 0.022),
            (0.21, 0.022),
        ],
        sauce,
        24,
    )
    wrap = turn("Paper wrap", pos, [(0.035, 0.0476), (0.135, 0.0476)], label, 24)
    if not wrap.data.uv_layers:
        uv = wrap.data.uv_layers.new()
        # Print on both sides, with the seam at the side of the bottle.
        for i, face in enumerate(wrap.data.polygons[1:-1]):
            for j, idx in enumerate(face.loop_indices):
                uv.data[idx].uv = ((i + int(j in (1, 2))) / 12, int(j >= 2))
    cap = turn(
        "Lid",
        pos,
        [
            (0.19, 0.024),
            (0.195, 0.025),
            (0.2, 0.023),
            (0.202, 0.027),
            (0.223, 0.027),
            (0.228, 0.024),
        ],
        gold,
        24,
    )
    neck = turn("Tamper band", pos, [(0.184, 0.024), (0.19, 0.025)], red, 24)
    for part in (body, wrap, cap, neck):
        part.scale = (scale,) * 3
        part.rotation_euler.z = facing


oak = material("Walnut", "71402E")
wood = material("Cognac", "AA6340")
coffee = material("Smoked oak", "40232A")
ink = material("Ink", "1A2130")
black = material("Iron", "222334", 0.42)
gold = material("Brass", "DE9F53", 0.57, 0.32)
porcelain = material("Porcelain", "FFF2DE", 0, 0.28)
stone = material("Ivory quartz", "E9DDCA")
paper = material("Order slip", "FFEFCD")
linen = material("Linen", "FFF2E4")
velvet = material("Claret velvet", "82303A")
leather = material("Oxblood leather", "60202B")
steel = material("Brushed steel", "C6CDD0", 0.69, 0.26)
chrome = material("Trim", "E5ECF0", 0.71, 0.22)
tile = [material("Grigio", "879591"), material("Pearl", "A2A9A5")]
carpet = material("Espresso carpet", "402A31")
rug = material("Carpet border", "A5744B")
red = material("Garnet", "AB202B", 0.13, 0.24)
sauce = material("Glaze", "7A281D", 0.1, 0.24)
glow = material("Lamplight", "FFBE65", 0, 0.4, 3)
opal = material("Milk glass", "FFE7B5", 0, 0.4, 1.8)
glass = material("Crystal", "ECD9BD", 0.22, 0.14)
glass.node_tree.nodes.get("Principled BSDF").inputs["Transmission Weight"].default_value = 0.88
mahogany = material("Mahogany", "532120", 0.08, 0.31)
mirror = material("Smoked mirror", "BECFD5", 1, 0.085)
butcher = material("Butcher block", "D0955A")
honey = material("Backlit amber", "FFA446", glow=1.05)
white = material("Task light", "FFF4DB", glow=4)


label = label_material()
copper = material("Polished copper", "D87544", 0.68, 0.25)
cast = material("Cast iron", "373537", 0.48, 0.42)
enamel = material("Oven glass", "152731", 0.39, 0.15)
sticky = material("Lemon paper", "FFDC62")
sage = material("Chives", "5F962B")
herb = material("Basil", "286129")
pea = material("Garden peas", "94B82F")
tomato = material("Tomato", "DB3419", rough=0.28)
lemon = material("Lemon peel", "FFBA21")
carrot = material("Baby carrots", "F77A1C")
sear = material("Seared crust", "6F2D19")
pink = material("Rose centre", "D55F55")
fat = material("Fat cap", "F1BE80")
pastry = material("Puff pastry", "BA581B", rough=0.34)
golden = material("Egg wash", "F8A837", rough=0.29)
ivory = material("Shellfish", "FFE6AB")
rice = material("Arborio", "F4D88B")
saffron = material("Saffron butter", "EB962B", rough=0.25)
jus = material("Port reduction", "501421", rough=0.16)
pilot = material("Indicator", "FC5429", glow=2)


def plate(x, y, z):
    turn(
        "Dinner plate",
        (x, y, z),
        [
            (0, 0.094),
            (0.008, 0.102),
            (0.028, 0.17),
            (0.035, 0.174),
            (0.035, 0.156),
            (0.016, 0.111),
            (0.014, 0.09),
        ],
        porcelain,
        48,
    )
    tube(
        "Gold rim",
        [
            (x + 0.169 * cos(i * tau / 48), y + 0.169 * sin(i * tau / 48), z + 0.035)
            for i in range(49)
        ],
        0.0015,
        gold,
        6,
    )
    return z + 0.014


def sprig(x, y, z, a):
    for i in (-1, 1):
        bulb(
            "Basil leaf",
            (x + 0.012 * cos(a + i * 0.64), y + 0.012 * sin(a + i * 0.64), z),
            (0.021, 0.009, 0.004),
            herb if i < 0 else sage,
            a + i * 0.64,
        )
    bulb("Basil heart", (x, y, z + 0.004), (0.013, 0.006, 0.004), pea, a + pi)


def scallops(x, y, z):
    for i in range(3):
        a = i * tau / 3 + 0.4
        u, v = x + 0.066 * cos(a), y + 0.066 * sin(a)
        disc("Pea puree", (u, v, z + 0.003), 0.052, 0.006, sage)
        turn(
            "Scallop",
            (u, v, z + 0.006),
            [(0, 0.028), (0.006, 0.037), (0.027, 0.035), (0.035, 0.03)],
            ivory,
        )
        turn("Caramelised top", (u, v, z + 0.041), [(0, 0.03), (0.004, 0.026)], pastry)
        for j in range(3):
            box("Sear line", (u + (j - 1) * 0.011, v, z + 0.045), (0.003, 0.038, 0.001), sear, 0)
        sprig(u + 0.021, v + 0.013, z + 0.046, a)


def risotto(x, y, z):
    bulb("Risotto", (x, y, z + 0.014), (0.122, 0.122, 0.024), saffron)
    rng = Random(12)
    for i in range(64):
        a = i * 2.4
        d = 0.11 * (i / 64) ** 0.5
        bulb(
            "Arborio",
            (x + d * cos(a), y + d * sin(a), z + 0.014 + 0.024 * (1 - (d / 0.122) ** 2) ** 0.5),
            (0.013, 0.006, 0.005),
            rng.choice([ivory, rice, rice, pea]),
            a + 0.9,
        )
    sprig(x, y, z + 0.052, 0.8)


def cut_face(radius):
    # A raised shoulder along the rib and a flattened underside.
    return [
        (
            radius * (cos(a) + 0.19 * max(0, sin(a)) ** 3),
            radius * max(-0.87, sin(a)) * (1 + 0.17 * cos(a) + 0.08 * sin(3 * a)),
        )
        for a in [i * tau / 24 for i in range(24)]
    ]


def lamb_chops(x, y, z):
    for i in (-1, 0, 1):
        a = i * 0.22
        u = x + i * 0.064
        v = y + 0.023 * i
        for name, r, dy, mat in [
            ("Seared lamb", 0.049, 0, sear),
            ("Fat cap", 0.042, -0.003, fat),
            ("Cut face", 0.037, -0.005, pink),
        ]:
            o = profile(
                name,
                (u, v + dy, z + 0.053),
                [
                    (-0.031, cut_face(r * 0.81)),
                    (0.009, cut_face(r * 1.05)),
                    (0.027, cut_face(r)),
                    (0.033, cut_face(r * 0.92)),
                ],
                24,
                mat,
            )
            o.scale.y = 1.04
            o.scale.x = 0.92
            o.rotation_euler = (pi / 2 - 0.26, a, -0.49 + i * 0.12)
        tip = (u + 0.026 + i * 0.03, v + 0.073, z + 0.175 + 0.012 * i)
        tube(
            "Rib bone",
            [(u + 0.01, v + 0.01, z + 0.074), (u + 0.023, v + 0.027, z + 0.13), tip],
            0.008,
            ivory,
        )
        bulb("Rib tip", tip, (0.011, 0.012, 0.009), ivory)
    for i in range(3):
        turn(
            "Carrot",
            (x - 0.072 + i * 0.021, y - 0.064 - 0.016 * i, z + 0.026),
            [(0, 0.013), (0.083, 0.005)],
            carrot,
            12,
        ).rotation_euler.y = 1.59
        bulb("Potato", (x - 0.095 + 0.029 * i, y + 0.059, z + 0.019), (0.025, 0.019, 0.021), golden)
    sprig(x - 0.064, y - 0.069, z + 0.036, 2)
    for i in range(7):
        bulb(
            "Pea",
            (x + 0.026 + 0.012 * i, y - 0.085 + 0.016 * sin(i), z + 0.021),
            (0.01, 0.01, 0.01),
            pea,
        )
    for i in range(3):
        bulb(
            "Roasted tomato",
            (x + 0.066 + i * 0.018, y + 0.035 + 0.025 * sin(i * 3), z + 0.022),
            (0.022, 0.02, 0.02),
            tomato,
        )
    for i in range(14):
        bulb(
            "Herb crust",
            (
                x - 0.075 + i * 0.01,
                y + 0.01 * sin(i * 2) + 0.003 * i - 0.008,
                z + 0.098 + 0.003 * sin(i),
            ),
            (0.013, 0.008, 0.008),
            sage if i % 2 else herb,
            i,
        )
    sprig(x + 0.08, y + 0.043, z + 0.034, 0.64)


def sauce_boat(x, y, z):
    # A raised lip and an open, unfilled interior.
    rings = []
    for h, r in [
        (0, 0.047),
        (0.012, 0.05),
        (0.019, 0.039),
        (0.033, 0.056),
        (0.079, 0.073),
        (0.084, 0.072),
        (0.083, 0.066),
        (0.035, 0.05),
        (0.029, 0.03),
    ]:
        ring = []
        for i in range(36):
            a = i * tau / 36
            tip = max(0, cos(a)) ** 10 * max(0, h - 0.04)
            ring.append((1.42 * r * cos(a) + 0.73 * tip, r * 0.75 * sin(a), h + tip * 0.62))
        rings.append(ring)
    verts = [p for ring in rings for p in ring]
    faces = [tuple(reversed(range(36))), tuple(range(len(verts) - 36, len(verts)))]
    for i in range(len(verts) - 36):
        j = i + 1 if i % 36 != 35 else i - 35
        faces.append((i, j, j + 36, i + 36))
    solid("Empty sauce boat", (x, y, z), verts, faces, porcelain)
    tube("Gilt edge", [(x + u, y + v, z + h) for u, v, h in rings[5] + rings[5][:1]], 0.0017, gold)
    tube(
        "Porcelain loop",
        [
            (x + u, y, z + h)
            for u, h in [
                (-0.092, 0.07),
                (-0.13, 0.097),
                (-0.152, 0.091),
                (-0.156, 0.07),
                (-0.136, 0.043),
                (-0.077, 0.037),
            ]
        ],
        0.008,
        porcelain,
    )


def wellington(x, y, z):
    # Pastry shell, mushroom filling and rare centre, with a slice pulled forward.
    for offset, depth in [(0, 0.22), (-0.165, 0.047)]:
        v = y + offset
        for r, extra, mat in [
            (0.103, 0, pastry),
            (0.096, 0.001, fat),
            (0.084, 0.002, coffee),
            (0.069, 0.003, sear),
            (0.062, 0.004, pink),
        ]:
            o = turn(
                "Wellington",
                (x, v, z + 0.082),
                [
                    (-depth / 2, r * 0.93),
                    (-depth * 0.34, r),
                    (depth * 0.36, r),
                    (depth / 2 + extra, r * 0.95),
                ],
                mat,
                32,
            )
            o.scale.y = 0.81
            o.rotation_euler.x = pi / 2
        if offset == 0:
            for k in (-1, 1):
                for i in range(-3, 4):
                    path = []
                    for j in range(-12, 13):
                        a = j * 0.113
                        dy = 0.06 * i + k * 0.057 * a
                        if abs(dy) < 0.105:
                            path.append((x + 0.103 * sin(a), v + dy, z + 0.082 + 0.083 * cos(a)))
                    if len(path) > 1:
                        tube("Pastry lattice", path, 0.005, golden, 8)
    for i in (-1, 1):
        sprig(x + i * 0.119, y - 0.066, z + 0.01, i)


def garnish(x, y, z):
    for i in range(3):
        for j in range(2):
            u, v = x + 0.042 * i, y + 0.044 * j
            bulb("Cherry tomato", (u, v, z + 0.021), (0.023, 0.022, 0.022), tomato)
            bulb("Calyx", (u, v, z + 0.043), (0.01, 0.006, 0.003), herb, i + j)
    sprig(x, y + 0.082, z + 0.007, 0.64)


def kitchen_tools(s):
    for y in (4.29, 6.06):
        x = s * 6.216
        blade = [(-0.004, -0.116), (0.055, -0.116), (0.055, 0.165), (0.018, 0.112), (0.001, 0.048)]
        profile("Chef knife", (x, y, 1.014), [(0, blade), (0.006, blade)], 5, chrome, 0.001)
        box("Bolster", (x + 0.036, y - 0.11, 1.024), (0.046, 0.025, 0.023), chrome)
        box("Riveted grip", (x + 0.037, y - 0.189, 1.027), (0.037, 0.149, 0.028), coffee, 0.011)
        for i in (-1, 0, 1):
            disc("Pin", (x + 0.037, y - 0.189 + i * 0.042, 1.042), 0.004, 0.003, chrome, 10)
    wellington(6.49 * s, 4.37, 1.013)
    garnish(6.42 * s, 3.856, 1.013)
    for i in range(15):
        t = i * 2.4
        bulb(
            "Pastry crumbs",
            (s * 6.49 + 0.137 * cos(t), 4.201 + 0.087 * sin(t), 1.016),
            (0.006, 0.004, 0.004),
            golden,
            t,
        )
    for i in range(3):
        sprig(s * 6.48 + 0.024 * i, 4.589 - 0.013 * i, 1.018 + 0.004 * i, i)
    garnish(6.43 * s, 6.22, 1.013)
    for i in range(5):
        disc("Lemon", (s * 6.46, 5.5 + 0.059 * i, 1.029), 0.048, 0.034, lemon)
        disc("Citrus", (s * 6.46, 5.5 + 0.059 * i, 1.047), 0.044, 0.003, ivory)
    for i in range(4):
        turn(
            "Ramekin",
            (s * 6.35, 7.19 + i * 0.222, 1.013),
            [(0, 0.071), (0.084, 0.089), (0.085, 0.081), (0.015, 0.069)],
            porcelain,
        )
        disc(
            "Seasoning",
            (s * 6.35, 7.19 + i * 0.222, 1.085),
            0.078,
            0.007,
            [porcelain, herb, sear, carrot][i],
        )
    # The inner refrigerated rail holds hotel pans of prepped ingredients.
    for i in range(3):
        for j in range(3):
            v = 4.22 + i * 1.73 - 0.49 + j * 0.456
            mat = [sage, carrot, pea, ivory, saffron, tomato, lemon, herb, butcher][i * 3 + j]
            box("Mise en place", (s * 0.52, v, 1.032), (0.483, 0.29, 0.012), mat, 0.003)
            for k in range(6):
                bulb(
                    "Diced garnish",
                    (s * (0.355 + (k % 3) * 0.148), v - 0.06 + 0.12 * (k // 3), 1.042),
                    (0.062, 0.043, 0.022),
                    mat,
                    k * 0.22,
                )
    x = s * 6.71
    turn(
        "Utensil crock",
        (x, 7.946, 1.013),
        [(0, 0.084), (0.20, 0.092), (0.20, 0.082), (0.014, 0.073)],
        steel,
    )
    for i in (-1, 0, 1):
        u = x + 0.115 * i
        tube("Handle", [(x, 7.946, 1.047), (u, 7.946, 1.46)], 0.009, chrome)
        if i == 1:
            for j in range(4):
                a = pi * j / 4
                tube(
                    "Balloon whisk",
                    [
                        (
                            u + 0.052 * sin(t * pi / 10) * cos(a),
                            7.946 + 0.052 * sin(t * pi / 10) * sin(a),
                            1.448 + 0.16 * (1 - cos(t * pi / 10)) / 2,
                        )
                        for t in range(21)
                    ],
                    0.0025,
                    chrome,
                    6,
                )
        else:
            bulb("Ladle", (u, 7.946, 1.49), (0.045, 0.024, 0.057), copper if i else chrome)


def mosaic(name, colors):
    # Pack a small seamless glass tile swatch for both Blender and glTF.
    rng = Random(2006)
    image = bpy.data.images.new(name, width=128, height=128, alpha=False)
    swatch = [rng.choice(colors) for _ in range(16 * 16)]
    pixels = []
    for y in range(128):
        for x in range(128):
            color = swatch[(y // 8) * 16 + x // 8]
            shade = 0.60 if 0 in (x % 8, y % 8) else 1.16 if y % 8 == 7 else 1
            pixels.extend(min(1, int(color[i : i + 2], 16) * shade / 255) for i in (0, 2, 4))
            pixels.append(1)
    image.pixels.foreach_set(pixels)
    image.pack()
    mat = material(name, colors[0], 0.18, 0.2)
    nodes = mat.node_tree.nodes
    tex = nodes.new("ShaderNodeTexImage")
    tex.image = image
    tex.location = (-430, 240)
    mat.node_tree.links.new(tex.outputs["Color"], nodes.get("Principled BSDF").inputs["Base Color"])
    return mat


ruby = mosaic(
    "Chilli glass", ["C8261C", "A61316", "DB3E24", "B62222", "98192B", "DD5630", "BE2128"]
)
cobalt = mosaic(
    "Cobalt glass", ["13489B", "0A3977", "1052B5", "1467B2", "1D90C6", "183985", "093065"]
)


def tile_faces(obj):
    mesh = obj.data
    if mesh.uv_layers:
        return
    uv = mesh.uv_layers.new()
    for face in mesh.polygons:
        axis = max(range(3), key=lambda i: abs(face.normal[i]))
        u, v = [(1, 2), (0, 2), (0, 1)][axis]
        for i in face.loop_indices:
            p = mesh.vertices[mesh.loops[i].vertex_index].co
            uv.data[i].uv = (p[u] / 0.8, p[v] / 0.8)


def tiled(name, pos, dims, mat):
    tile_faces(box(name, pos, dims, mat, 0.003))


active = group("01  Footprint and flooring")
box("Plinth", (0, 1.8, -0.176), (14.48, 21.28, 0.31), ink, 0.065)
box("Brass edging", (0, 1.8, -0.069), (14.49, 21.29, 0.028), gold)
box("Carpet", (0, -2.72, -0.011), (14, 7.64, 0.022), carpet, 0)
box("Entry floor", (0, -7.57, -0.011), (14, 2.06, 0.022), stone, 0)
box("Grout", (0, 6.65, -0.024), (14, 11.10, 0.035), ink, 0)
for i in range(20):
    for j in range(16):
        box(
            "Kitchen tile",
            (-6.65 + 0.7 * i, 1.1 + 11.1 * (j + 0.5) / 16, -0.012),
            (0.695, 11.1 / 16 - 0.005, 0.024),
            tile[(i + j) % 2],
            0,
        )
for side in [-1, 1]:
    for x in [1.03, 1.09, 5.09, 5.15]:
        box("Carpet piping", (side * x, -2.72, 0.001), (0.019, 7.64, 0.002), rug, 0)
    box("Entry inlay", (side * 1.09, -7.57, 0.001), (0.034, 2.06, 0.002), gold, 0)
    for i in range(8):
        box(
            "Aisle diamond",
            (side * 0.86, -6.1 + i * 0.91, 0.001),
            (0.085, 0.085, 0.002),
            gold,
            0,
            pi / 4,
        )
box("Threshold", (0, -6.54, 0.002), (14, 0.05, 0.004), gold, 0)
for x in [-1.3, 1.3]:
    box("Entry post", (x, -8.61, 1.59), (0.15, 0.17, 3.18), gold)
box("Entry crown", (0, -8.61, 3.12), (2.74, 0.20, 0.19), coffee)
for s in [-1, 1]:
    box("Entrance return", (4.22 * s, -8.69, 0.48), (5.56, 0.18, 0.96), oak)
    box("Return cap", (4.22 * s, -8.69, 0.97), (5.57, 0.21, 0.05), gold)
    box("Lower wall", (s * 7.09, -3.75, 0.57), (0.18, 9.7, 1.14), oak)
    box("Dado rail", (s * 7.09, -3.75, 1.16), (0.21, 9.7, 0.065), gold)

# Dining room finishes and shared fittings
lacquer = material("Piano walnut", "34191C", 0.06, 0.26)
navy = material("Midnight glaze", "112239", 0.18, 0.22)
flax = material("Champagne damask", "DDA773")
brandy = material("Amber glass", "A53E16", 0.12, 0.2)
spruce = material("Bottle green", "144C40", 0.12, 0.19)
ocean = material("Peacock blue", "075E87", 0.14, 0.18)
rose = material("Camellia", "C31B35")
coral = material("Blush", "FF8058")
ruby_light = material("Ruby votive", "F72236", glow=1.55)
blue_light = material("Sapphire votive", "1A6CFF", glow=1.65)
prism = material("Prismatic glass", "FFF1C9", 0.18, 0.15, 0.66)
lagoon = material("Lagoon light", "4CCAFF", glow=1.3)


def hoop(name, pos, radius, wire, mat):
    x, y, z = pos
    tube(
        name,
        [(x + radius * cos(tau * i / 40), y + radius * sin(tau * i / 40), z) for i in range(41)],
        wire,
        mat,
        6,
    )


def bouquet(x, y, z, scale=1):
    pos = (x, y, z)
    turn(
        "Bud vase",
        pos,
        [(0, 0.045), (0.018, 0.054), (0.074, 0.069), (0.118, 0.033), (0.142, 0.036)],
        navy,
        20,
    ).scale = (scale,) * 3
    disc("Vase lip", (x, y, z + 0.14 * scale), 0.038 * scale, 0.008 * scale, gold)
    for i in range(7):
        a = i * 2.4
        d = 0.075 if i else 0
        u = x + scale * d * cos(a)
        v = y + scale * d * sin(a)
        h = z + scale * (0.266 - d + 0.012 * sin(2 * a))
        tube("Stem", [(x, y, z + scale * 0.115), (u, v, h)], 0.004 * scale, herb, 6)
        bulb(
            "Foliage",
            (x + 1.23 * (u - x), y + 1.23 * (v - y), h - 0.013 * scale),
            (0.061 * scale, 0.022 * scale, 0.009 * scale),
            herb if i % 2 else sage,
            a,
        )
        tint = [coral, rose, porcelain, rose][i % 4]
        for j in range(5):
            b = a + tau * j / 5
            bulb(
                "Petal",
                (u + 0.023 * scale * cos(b), v + 0.023 * scale * sin(b), h),
                (0.023 * scale, 0.015 * scale, 0.022 * scale),
                tint,
                b + 0.5,
            )
        bulb("Bloom", (u, v, h + 0.013 * scale), (0.021 * scale, 0.021 * scale, 0.02 * scale), tint)


def stemware(x, y, z, scale=1):
    shape = [
        (0, 0.035),
        (0.005, 0.035),
        (0.011, 0.007),
        (0.022, 0.004),
        (0.092, 0.004),
        (0.10, 0.017),
        (0.11, 0.035),
        (0.14, 0.047),
        (0.17, 0.046),
        (0.204, 0.037),
        (0.204, 0.034),
        (0.164, 0.043),
        (0.14, 0.044),
        (0.113, 0.03),
        (0.106, 0.013),
    ]
    turn("Stemware", (x, y, z), shape, glass, 20).scale = (scale,) * 3


def place_setting(x, y, z, a):
    # Local X points toward the guest. The napkin stands on a folded ridge.
    u, v = cos(a), sin(a)

    def at(r, t, h):
        return x + r * u - t * v, y + r * v + t * u, z + h

    turn(
        "Charger",
        (x, y, z),
        [(0, 0.104), (0.012, 0.157), (0.019, 0.16), (0.019, 0.131), (0.009, 0.101)],
        navy,
        32,
    )
    hoop("Charger trim", at(0, 0, 0.019), 0.154, 0.002, gold)
    turn(
        "Place setting",
        at(0, 0, 0.009),
        [(0, 0.087), (0.016, 0.128), (0.02, 0.13), (0.022, 0.116), (0.009, 0.082)],
        porcelain,
        32,
    )
    fold = [(-0.064, -0.085), (0.058, -0.087), (0.058, 0.087), (-0.064, 0.085)]
    crest = [(-0.019, -0.004), (0.018, -0.004), (0.018, 0.004), (-0.019, 0.004)]
    profile("Napkin", at(0, 0, 0.019), [(0, fold), (0.127, crest)], 4, linen, 0.003, a)
    for side in (-1, 1):
        tube(
            "Fold",
            [
                at(0.058, side * 0.086, 0.022),
                at(0.018, side * 0.004, 0.145),
                at(-0.018, side * 0.004, 0.145),
            ],
            0.003,
            porcelain,
            6,
        )
        t = side * 0.19
        box("Flatware handle", at(0.044, t, 0.006), (0.115, 0.014, 0.011), chrome, 0.004, a)
        box("Handle inlay", at(0.075, t, 0.012), (0.046, 0.008, 0.002), gold, 0, a)
    box("Dinner knife", at(-0.056, 0.19, 0.006), (0.107, 0.018, 0.006), chrome, 0.003, a)
    box("Fork shoulder", at(-0.037, -0.19, 0.008), (0.055, 0.027, 0.007), chrome, 0.002, a)
    for i in range(4):
        box("Tine", at(-0.082, -0.2 + 0.0067 * i, 0.009), (0.041, 0.004, 0.005), chrome, 0.001, a)
    stemware(*at(-0.18, 0.146, 0))
    stemware(*at(-0.117, 0.243, 0), 0.74)


def votive(x, y, z, s):
    disc("Candle foot", (x, y, z + 0.008), 0.065, 0.016, gold)
    turn(
        "Coloured votive",
        (x, y, z + 0.016),
        [(0, 0.054), (0.093, 0.066), (0.099, 0.064), (0.099, 0.055), (0.047, 0.049)],
        ruby_light if s < 0 else blue_light,
        16,
    )
    disc("Wax", (x, y, z + 0.09), 0.053, 0.009, porcelain)
    bulb("Flame", (x, y, z + 0.118), (0.008, 0.008, 0.026), white)


def tablecloth(x, y):
    # Keep the upper surface flat. Increase the fluting toward the hem.
    def ring(radius, depth):
        return [
            ((radius + depth * cos(18 * a)) * cos(a), (radius + depth * cos(18 * a)) * sin(a))
            for a in (tau * i / 108 for i in range(108))
        ]

    profile(
        "Table linen",
        (x, y, 0),
        [
            (0.073, ring(0.84, 0.041)),
            (0.139, ring(0.833, 0.038)),
            (0.694, ring(0.805, 0.012)),
            (0.755, ring(0.803, 0.005)),
            (0.77, ring(0.781, 0)),
        ],
        108,
        linen,
    )


def chair(x, y, a):
    u, v = cos(a), sin(a)

    def at(r, t, h):
        return x + r * u - t * v, y + r * v + t * u, h

    box("Seat frame", at(0, 0, 0.405), (0.454, 0.465, 0.075), lacquer, 0.017, a)
    box("Dining chair", at(0, 0, 0.47), (0.449, 0.446, 0.091), velvet, 0.028, a)
    for side in (-1, 1):
        for end in (-1, 1):
            box(
                "Chair leg",
                at(end * 0.18, side * 0.185, 0.204),
                (0.038, 0.04, 0.406),
                lacquer,
                0.006,
                a,
            )
            box(
                "Brass shoe",
                at(end * 0.18, side * 0.185, 0.036),
                (0.041, 0.043, 0.065),
                gold,
                0.004,
                a,
            )
        box("Stile", at(0.205, side * 0.205, 0.717), (0.043, 0.039, 0.621), lacquer, 0.006, a)
    box("Chair back", at(0.204, 0, 0.799), (0.064, 0.393, 0.373), flax, 0.02, a)
    for j in range(-3, 4):
        box("Damask stripe", at(0.17, 0.05 * j, 0.8), (0.004, 0.013, 0.342), wood, 0, a)
        box("Back spindle", at(0.24, 0.05 * j, 0.8), (0.013, 0.016, 0.372), lacquer, 0.004, a)
    for h in (0.602, 0.785, 1.006):
        box("Back rail", at(0.24, 0, h), (0.032, 0.459, 0.042), lacquer, 0.006, a)
    box("Crest rail", at(0.218, 0, 1.04), (0.08, 0.493, 0.052), lacquer, 0.011, a)
    box("Chair piping", at(0.259, 0, 1.047), (0.005, 0.448, 0.006), gold, 0, a)


# Sliding door leaves are parked either side of the open centre aisle.
for s in (-1, 1):
    x = 1.081 * s
    box("Pocket door", (x, -8.601, 1.497), (0.328, 0.12, 2.989), lacquer)
    box("Door brass", (x, -8.535, 1.567), (0.263, 0.016, 2.351), gold)
    box("Door light", (x, -8.524, 1.567), (0.218, 0.012, 2.306), honey)
    tube(
        "Pull",
        [
            (s * 0.982, v, z)
            for v, z in [(-8.526, 0.84), (-8.454, 0.897), (-8.454, 1.433), (-8.526, 1.49)]
        ],
        0.024,
        gold,
    )
    for h in (0.704, 2.405):
        box("Cross rail", (x, -8.504, h), (0.321, 0.029, 0.038), lacquer)
box("Entrance mat", (0, -7.555, 0.005), (1.934, 1.74, 0.008), velvet, 0)
for side in (-1, 1):
    box("Mat border", (side * 0.891, -7.555, 0.01), (0.017, 1.592, 0.002), flax, 0)
    box("Mat border", (0, -7.555 + side * 0.79, 0.01), (1.792, 0.013, 0.002), flax, 0)
hoop("Mat weave", (0, -7.555, 0.009), 0.509, 0.0025, flax)
sign("L S", (0, -7.555, 0.011), 0.492, flax).rotation_euler.x = 0

shell = active = group("02  Upper walls • hide for cutaway")
for s in (-1, 1):
    box("Dining wall", (s * 7.09, -3.75, 2.56), (0.18, 9.7, 2.80), coffee)
    box("Entrance wall", (s * 4.27, -8.69, 2.47), (5.8, 0.18, 2.98), coffee)
    for i in range(4):
        y = -7.30 + i * 2.38
        box("Wall panel", (s * 6.976, y, 2.54), (0.045, 2.25, 2.57), oak)
        box("Wall frame", (s * 6.937, y, 2.48), (0.049, 1.90, 2.125), gold)
        box("Smoked panel", (s * 6.909, y, 2.48), (0.027, 1.854, 2.078), mirror)
        for direction in (-1, 1):
            for j in range(3):
                # Brass rays fan out from the base of each mirror.
                tube(
                    "Sunburst",
                    [
                        (s * 6.883, y + direction * j * 0.072, 1.458),
                        (s * 6.883, y + direction * 0.92, 1.808 + j * 0.462),
                    ],
                    0.011,
                    gold,
                    6,
                )
    for z in (1.313, 3.72):
        box("Wall bead", (s * 6.94, -3.75, z), (0.06, 9.7, 0.044), gold)
    for i in range(5):
        y = -8.49 + i * 2.38
        box("Pilaster", (s * 6.872, y, 2.56), (0.222, 0.415, 2.69), coffee)
        box("Amber inset", (s * 6.758, y, 2.54), (0.029, 0.282, 2.333), honey)
        for h in (1.36, 3.69):
            box("Capital", (s * 6.871, y, h), (0.282, 0.49, 0.067), gold)
        if i in (1, 2, 3):
            for k in (-1, 1):
                tube(
                    "Sconce arm",
                    [
                        (s * 6.76, y, 2.085),
                        (s * 6.506, y, 2.085),
                        (s * 6.506, y + k * 0.207, 2.139),
                        (s * 6.506, y + k * 0.207, 2.233),
                    ],
                    0.018,
                    gold,
                )
                disc("Lamp cup", (s * 6.506, y + k * 0.207, 2.23), 0.095, 0.037, gold)
                turn(
                    "Tulip shade",
                    (s * 6.506, y + k * 0.207, 2.238),
                    [(0, 0.075), (0.052, 0.119), (0.207, 0.149), (0.21, 0.132), (0.035, 0.078)],
                    opal,
                    12,
                )
    for x in (1.487, 2.405, 6.846):
        box("Entrance pier", (s * x, -8.516, 2.475), (0.24, 0.152, 2.964), coffee)
        box("Entrance glass", (s * x, -8.427, 2.409), (0.147, 0.031, 2.457), honey)
    box("Sidelight", (s * 1.946, -8.569, 2.284), (0.569, 0.026, 2.184), navy)
    for i in range(3):
        box(
            "Sidelight brass", (s * (1.761 + 0.181 * i), -8.541, 2.284), (0.018, 0.027, 2.179), gold
        )
box("Over door", (0, -8.68, 3.54), (3, 0.19, 0.84), coffee)
for j in range(5):
    box("Transom glass", ((j - 2) * 0.491, -8.57, 3.52), (0.456, 0.031, 0.425), honey)
for j in range(7):
    x = 2.936 + 0.566 * j
    box("Lacquer panel", (x, -8.559, 2.425), (0.542, 0.049, 2.581), mahogany)
    for d in (-1, 1):
        tube(
            "Entrance chevron",
            [
                (x - d * 0.26, -8.516, 1.311),
                (x + d * 0.26, -8.516, 2.401),
                (x - d * 0.26, -8.516, 3.492),
            ],
            0.011,
            gold,
            6,
        )
for radius, depth, mat in [(0.83, 0.09, gold), (0.786, 0.119, navy)]:
    disc("House medallion", (4.628, -8.474, 2.401), radius, depth, mat, 56).rotation_euler.x = (
        pi / 2
    )
sign("L S", (4.628, -8.408, 2.51), 0.79, paper, pi)
sign("S U P P E R   C L U B", (4.628, -8.408, 2.042), 0.116, honey, pi)
ceiling = active = group("03  Ceiling • hide for cutaway")
box("Coffered lid", (0, 1.8, 4.05), (14.34, 21.17, 0.18), ink)
for y in (-7.1, -4.9, -2.7, -0.5, 1.7, 3.9, 6.1, 8.3, 10.5):
    box("Ceiling rib", (0, y, 3.88), (14, 0.16, 0.17), coffee)
    if y > 1:
        box("Light slot", (0, y, 3.785), (13.5, 0.042, 0.021), opal, 0)
    else:
        box("Ceiling brass", (0, y, 3.785), (13.5, 0.024, 0.021), gold, 0)
        for x in (-5.8, -1.85, 1.85, 5.8):
            disc("Downlight", (x, y, 3.78), 0.075, 0.02, opal)
for s in (-1, 1):
    box("Cove light", (6.725 * s, -3.75, 3.767), (0.051, 9.509, 0.048), glow)
    for x in (1.446, 4.733):
        box("Ceiling beam", (x * s, -3.75, 3.862), (0.17, 9.67, 0.191), mahogany)
        box("Beam bead", (x * s, -3.75, 3.758), (0.03, 9.67, 0.021), gold)
    for y in (-3.74, -0.82):
        x = s * 2.935
        disc("Pendant drop", (x, y, 3.675), 0.032, 0.536, gold)
        disc("Drum shade", (x, y, 3.359), 0.61, 0.216, opal, 48)
        for h in (3.244, 3.477):
            disc("Drum rim", (x, y, h), 0.623, 0.032, gold, 48)
        disc("Diffuser", (x, y, 3.227), 0.582, 0.017, glow, 48)
        for j in range(12):
            a = j * tau / 12
            disc("Shade rib", (x + 0.609 * cos(a), y + 0.609 * sin(a), 3.36), 0.012, 0.224, gold, 8)


# A tiered cascade at the entry, with a smaller fitting down the aisle.
def chandelier(y, size):
    z = 3.542
    disc("Ceiling rose", (0, y, 3.921), 0.312 * size, 0.068, gold)
    disc("Chandelier drop", (0, y, 3.734), 0.041, 0.375, gold)
    for i, (r, n) in enumerate([(0.863, 48), (0.619, 34), (0.372, 20)]):
        h = z - 0.165 * size * i
        radius = r * size
        disc("Chandelier frame", (0, y, h), radius, 0.062 * size, gold, 48)
        disc("Prism light", (0, y, h - 0.036 * size), radius * 0.939, 0.017, opal, 48)
        for j in range(n):
            a = j * tau / n
            x1, y1 = radius * 0.925 * cos(a), y + radius * 0.925 * sin(a)
            length = (0.354 + 0.052 * (j % 3)) * size
            turn(
                "Crystal drop",
                (x1, y1, h),
                [
                    (-length, 0.007),
                    (-length + 0.068 * size, 0.048 * size),
                    (-0.072 * size, 0.048 * size),
                    (0, 0.017 * size),
                ],
                [prism, glass, opal, prism, gold, prism][j % 6],
                6,
            )
    disc("Finial stem", (0, y, z - 0.498 * size), 0.029 * size, 0.359 * size, gold)
    bulb("Finial", (0, y, z - 0.681 * size), (0.075 * size, 0.075 * size, 0.127 * size), glow)


chandelier(-6.647, 1.13)
chandelier(-1.656, 0.79)


def reservation_book(x, y, z):
    box("Reservation ledger", (x, y, z + 0.011), (0.469, 0.312, 0.022), leather, 0.011)
    for side in (-1, 1):
        u = x + 0.111 * side
        box("Page block", (u, y, z + 0.029), (0.214, 0.284, 0.021), paper, 0.005)
        sign(
            "RESERVATIONS" if side < 0 else "TABLES", (u, y + 0.111, z + 0.041), 0.018, coffee
        ).rotation_euler.x = 0
        for j in range(6):
            v = y + 0.075 - j * 0.034
            box("Ruled line", (u, v - 0.012, z + 0.040), (0.179, 0.001, 0.0009), wood, 0)
            item = (
                f"{18+j//3}:{20*(j%3):02}     PARTY OF {j%3+2}"
                if side < 0
                else ("07     SAUCE ?" if j == 3 else f"{j+4:02}     SEATED")
            )
            sign(item, (u, v, z + 0.041), 0.014, red if j == 3 else ink).rotation_euler.x = 0
    box("Page ribbon", (x, y - 0.033, z + 0.036), (0.011, 0.329, 0.006), red, 0.001)
    tube(
        "Fountain pen",
        [(x + 0.255, y - 0.09, z + 0.009), (x + 0.277, y + 0.049, z + 0.009)],
        0.009,
        navy,
    )
    tube(
        "Pen cap",
        [(x + 0.277, y + 0.049, z + 0.009), (x + 0.285, y + 0.086, z + 0.009)],
        0.01,
        gold,
    )


active = group("04  Check-in and cocktail bar")
box("Host stand", (3.18, -7.02, 0.52), (2.15, 0.68, 1.04), lacquer, 0.045)
for i in range(31):
    box("Reeded walnut", (2.19 + i * 0.066, -7.364, 0.543), (0.046, 0.051, 0.808), mahogany, 0.013)
for z in (0.13, 0.944, 1.025):
    box("Brass rail", (3.18, -7.375, z), (2.1, 0.037, 0.028), gold)
box("Host stone", (3.18, -7.02, 1.08), (2.26, 0.77, 0.08), stone, 0.025)
for i in range(3):
    box("Desk panel", (2.498 + 0.682 * i, -6.674, 0.54), (0.637, 0.025, 0.862), mahogany)
    box("Frame edge", (2.498 + 0.682 * i, -6.653, 0.94), (0.587, 0.018, 0.017), gold)
box("Menu back", (3.07, -7.028, 1.53), (0.506, 0.014, 0.704), leather)
sign("L S", (3.07, -7.017, 1.53), 0.166, gold, pi)
box("Reception frame", (3.18, -7.396, 0.582), (1.005, 0.041, 0.326), gold, 0.016)
box("Reception enamel", (3.18, -7.42, 0.582), (0.981, 0.018, 0.299), navy)
sign("RECEPTION", (3.18, -7.432, 0.582), 0.113, paper)
reservation_book(2.444, -7.112, 1.12)
bouquet(4.098, -6.919, 1.12, 1.46)
for j in range(3):
    box("Menu binding", (3.576, -6.865, 1.134 + 0.026 * j), (0.246, 0.327, 0.026), leather, 0.006)
    box("Menu pages", (3.576, -6.875, 1.134 + 0.026 * j), (0.233, 0.316, 0.014), paper, 0.003)
sign("MENU", (3.576, -6.852, 1.201), 0.045, gold).rotation_euler.x = 0
box("Sign foot", (3.07, -7.06, 1.145), (0.54, 0.28, 0.05), coffee)
box("Notice board", (3.07, -7.06, 1.53), (0.54, 0.052, 0.74), gold)
box("Notice", (3.07, -7.094, 1.53), (0.502, 0.018, 0.695), paper)
for x in (2.851, 3.289):
    for z in (1.213, 1.847):
        disc("Tack", (x, -7.107, z), 0.009, 0.008, gold, 12).rotation_euler.x = pi / 2
sign("MISSING", (3.07, -7.106, 1.79), 0.094, red)
sign("LAMB SAUCE", (3.07, -7.106, 1.277), 0.065, coffee)
sign("LAST SEEN AT TABLE 07", (3.07, -7.106, 1.215), 0.024, red)
box("Bottle sketch", (3.07, -7.109, 1.493), (0.119, 0.008, 0.197), sauce)
box("Neck sketch", (3.07, -7.109, 1.627), (0.058, 0.008, 0.088), sauce)
box("Lid sketch", (3.07, -7.115, 1.68), (0.075, 0.008, 0.037), gold)
# Match the poster to the printed sheep on the house bottles.
poster = solid(
    "Label print",
    (3.07, -7.115, 1.502),
    [(-0.064, 0, -0.044), (0.064, 0, -0.044), (0.064, 0, 0.044), (-0.064, 0, 0.044)],
    [(0, 1, 2, 3)],
    label,
)
uv = poster.data.uv_layers.new()
for i, point in enumerate([(0, 0), (1, 0), (1, 1), (0, 1)]):
    uv.data[i].uv = point
disc("Service bell base", (3.845, -7.219, 1.139), 0.103, 0.038, black)
turn(
    "Bell",
    (3.845, -7.219, 1.158),
    [
        (0, 0.09),
        (0.014, 0.092),
        (0.019, 0.085),
        (0.048, 0.078),
        (0.069, 0.055),
        (0.076, 0.019),
        (0.10, 0.009),
        (0.105, 0.022),
        (0.115, 0.02),
    ],
    gold,
    32,
)
hoop("Bell trim", (3.845, -7.219, 1.153), 0.101, 0.004, gold)


def bar_bottle(x, y, z, index):
    tint = [brandy, spruce, ocean, leather, mahogany][index % 5]
    h = [0.25, 0.326, 0.286, 0.302][index % 4]
    r = [0.047, 0.041, 0.053][index % 3]
    turn(
        "Back bar bottle",
        (x, y, z),
        [
            (0, r * 0.92),
            (0.011, r),
            (h * 0.63, r),
            (h * 0.7, r * 0.93),
            (h * 0.78, 0.017),
            (h, 0.017),
        ],
        tint,
        16,
    )
    disc("Foil", (x, y, z + h - 0.025), 0.019, 0.055, gold if index % 2 else lacquer, 16)
    disc("Vintage label", (x, y, z + h * 0.376), r + 0.001, 0.086, paper if index % 3 else navy, 16)
    disc(
        "Medallion", (x, y + r + 0.001, z + h * 0.376), 0.022, 0.004, red if index % 2 else gold, 12
    ).rotation_euler.x = (pi / 2)


def cocktail(x, y):
    disc("Coaster", (x, y, 1.154), 0.091, 0.008, navy)
    hoop("Coaster gilding", (x, y, 1.158), 0.084, 0.002, gold)
    turn(
        "Coupe",
        (x, y, 1.158),
        [
            (0, 0.051),
            (0.007, 0.047),
            (0.012, 0.006),
            (0.105, 0.005),
            (0.115, 0.031),
            (0.147, 0.078),
            (0.169, 0.082),
            (0.169, 0.078),
            (0.149, 0.075),
            (0.116, 0.019),
        ],
        glass,
        24,
    )
    turn("Aperitif", (x, y, 1.158), [(0.119, 0.026), (0.152, 0.075), (0.159, 0.076)], brandy, 24)
    tube("Cocktail pick", [(x - 0.074, y, 1.306), (x + 0.105, y, 1.356)], 0.002, gold, 6)
    bulb("Cherry", (x + 0.014, y, 1.33), (0.016, 0.016, 0.016), red)
    for r, tint, offset in [(0.039, carrot, 0), (0.033, ivory, 0.002), (0.03, golden, 0.004)]:
        disc("Orange wheel", (x - 0.063, y + offset, 1.326), r, 0.006, tint).rotation_euler.x = (
            pi / 2
        )


for x, y, w, d in [(-4.84, -6.16, 3.90, 0.62), (-3.2, -6.984, 0.62, 1.028)]:
    box("Bar", (x, y, 0.535), (w, d, 1.07), lacquer, 0.025)
    box("Bar trim", (x, y, 1.055), (w + 0.056, d + 0.041, 0.029), gold)
    box("Bar stone", (x, y, 1.11), (w + 0.065, d + 0.056, 0.08), navy, 0.026)
for i in range(22):
    box("Bar flute", (-6.665 + i * 0.173, -5.847, 0.563), (0.144, 0.039, 0.816), leather, 0.012)
for j in range(6):
    box("End flute", (-2.883, -7.37 + j * 0.169, 0.563), (0.037, 0.14, 0.819), mahogany)
tube(
    "Foot rail",
    [
        (-6.59, -5.854, 0.2),
        (-6.59, -5.672, 0.2),
        (-2.766, -5.672, 0.2),
        (-2.766, -7.307, 0.2),
        (-2.896, -7.307, 0.2),
    ],
    0.026,
    gold,
)
for i in range(3):
    x = -5.93 + i * 1.07
    disc("Stool foot", (x, -5.51, 0.033), 0.224, 0.066, black)
    disc("Stool stem", (x, -5.51, 0.38), 0.047, 0.72, gold)
    disc("Seat rim", (x, -5.51, 0.69), 0.225, 0.042, gold)
    turn(
        "Upholstered stool",
        (x, -5.51, 0.706),
        [(0, 0.217), (0.034, 0.226), (0.084, 0.222), (0.111, 0.193)],
        velvet,
        32,
    )
    hoop("Foot rest", (x, -5.51, 0.327), 0.171, 0.018, gold)
    tube("Foot rest bracket", [(x - 0.17, -5.51, 0.327), (x + 0.17, -5.51, 0.327)], 0.012, gold)
    cocktail(x, -6.047)
for i in range(4):
    bottle(-6.551 + 0.129 * i, -6.334, 1.15, facing=pi)
turn(
    "Shaker",
    (-4.412, -6.205, 1.15),
    [(0, 0.041), (0.149, 0.059), (0.157, 0.055), (0.168, 0.059), (0.208, 0.029), (0.253, 0.024)],
    chrome,
    32,
)
turn(
    "Jigger",
    (-4.23, -6.118, 1.15),
    [(0, 0.027), (0.041, 0.012), (0.105, 0.039), (0.105, 0.036), (0.05, 0.01)],
    copper,
)
turn(
    "Citrus bowl",
    (-5.308, -6.222, 1.15),
    [(0, 0.06), (0.083, 0.168), (0.092, 0.166), (0.087, 0.153), (0.014, 0.052)],
    gold,
)
for i in range(8):
    a = i * tau / 7
    d = 0.101 if i else 0
    bulb(
        "Citrus",
        (-5.308 + d * cos(a), -6.222 + d * sin(a), 1.249 if i else 1.295),
        (0.045, 0.043, 0.046),
        [carrot, lemon, sage][i % 3],
    )
bouquet(-3.22, -6.226, 1.15, 1.65)
for j in range(3):
    bar_bottle(-3.295, -6.646 - j * 0.174, 1.15, j)
box("Back bar cabinet", (-4.92, -8.298, 0.507), (3.85, 0.562, 1.014), mahogany)
box("Back bar counter", (-4.92, -8.297, 1.046), (3.912, 0.604, 0.064), navy)
for i in range(6):
    x = -6.502 + i * 0.631
    box("Cabinet inlay", (x, -8.007, 0.5), (0.596, 0.041, 0.841), lacquer)
    box("Cabinet handle", (x, -7.963, 0.823), (0.192, 0.038, 0.023), gold)
for i in range(3):
    x = -6.164 + 1.244 * i
    box(
        "Illuminated cabinet",
        (x, -8.529, 1.956),
        (1.193, 0.062, 1.757),
        lagoon if i == 1 else honey,
    )
    for j in range(3):
        z = 1.078 + 0.439 * j
        if j:
            box("Bottle shelf", (x, -8.325, z - 0.023), (1.21, 0.392, 0.046), lacquer)
            box("Shelf bead", (x, -8.122, z - 0.017), (1.206, 0.018, 0.019), gold)
        for k in range(7):
            bar_bottle(x + (k - 3) * 0.151, -8.273, z, i * 4 + j * 9 + k)
    for k in range(6):
        # Suspend the glasses by their feet beneath the top rail.
        u = x + (k - 2.5) * 0.18
        turn(
            "Hanging glass",
            (u, -8.237, 2.641),
            [
                (0, 0.039),
                (0.005, 0.039),
                (0.014, 0.005),
                (0.107, 0.005),
                (0.14, 0.052),
                (0.224, 0.039),
                (0.224, 0.035),
                (0.143, 0.047),
                (0.118, 0.016),
            ],
            glass,
            18,
        ).rotation_euler.x = pi
    box("Stem rack", (x, -8.318, 2.66), (1.207, 0.333, 0.039), gold)
for i in range(4):
    box("Back bar column", (-6.786 + i * 1.244, -8.333, 1.951), (0.069, 0.412, 1.768), lacquer)
box("Back bar crown", (-4.92, -8.326, 2.854), (3.903, 0.467, 0.157), lacquer, 0.034)
sign("T H E   H O U S E   P O U R", (-4.92, -8.088, 2.85), 0.099, paper, pi)


active = group("05  Dining salon")
for s in (-1, 1):
    box("Banquette plinth", (6.53 * s, -2.17, 0.174), (0.85, 5.35, 0.348), coffee)
    box("Booth toe rail", (6.1 * s, -2.17, 0.104), (0.018, 5.34, 0.029), gold)
    for i in range(8):
        y = -4.51 + i * 0.67
        box("Bench seat", (6.53 * s, y, 0.418), (0.84, 0.661, 0.147), leather, 0.049)
        for j in range(3):
            box(
                "Channel back",
                (6.85 * s, y + 0.223 * (j - 1), 0.86),
                (0.206, 0.221, 0.858),
                velvet,
                0.069,
            )
    for y in (-3.48, -0.91):
        x = s * 5.68
        disc("Bistro column", (x, y, 0.368), 0.067, 0.736, gold)
        disc("Bistro foot", (x, y, 0.02), 0.27, 0.04, lacquer)
        box("Booth apron", (x, y, 0.704), (0.778, 1.17, 0.05), gold, 0.018)
        box("Booth table", (x, y, 0.754), (0.79, 1.19, 0.055), stone, 0.027)
        for k in (-1, 1):
            place_setting(x + s * 0.148, y + k * 0.302, 0.782, 0 if s > 0 else pi)
        bottle(x - s * 0.13, y - 0.09, 0.782)
        votive(x - s * 0.13, y + 0.125, 0.782, s)
    for y in (-3.74, -0.82):
        x = 2.935 * s
        disc("Table base", (x, y, 0.03), 0.41, 0.06, black)
        disc("Pedestal", (x, y, 0.385), 0.096, 0.71, gold)
        tablecloth(x, y)
        bottle(x - 0.143 * s, y - 0.105, 0.77, 1.08, -s * pi / 2)
        bouquet(x + 0.018 * s, y + 0.071, 0.77, 0.88)
        votive(x + 0.129 * s, y - 0.119, 0.77, s)
        for j in range(4):
            a = j * pi / 2 + pi / 4
            place_setting(x + 0.55 * cos(a), y + 0.55 * sin(a), 0.77, a)
            chair(x + 1.003 * cos(a), y + 1.003 * sin(a), a)


active = group("06  Pass and shared kitchen")
box("Spine", (0, 6.48, 1.98), (0.19, 6.27, 3.96), steel)
box("Central pier", (0, 3.07, 1.98), (1.44, 0.55, 3.96), steel, 0.024)
box("Chef's back worktop", (0, 2.69, 0.94), (1.38, 0.22, 0.04), chrome)
# The service bell emblem belongs to the fictional restaurant.
sign("L S", (0, 2.768, 1.8), 0.48, black)
sign("SERVICE", (0, 2.768, 1.52), 0.105, black)
turn(
    "Cloche",
    (0, 2.78, 2.03),
    [(0, 0.165), (0.06, 0.152), (0.105, 0.122), (0.137, 0.06), (0.14, 0.018), (0.18, 0.025)],
    gold,
    32,
)
box("Platter", (0, 2.758, 2.024), (0.406, 0.041, 0.023), gold)


# Parallel edges keep the worktop a constant depth through the two bends.
def pass_layer(name, side, z, height, setback, mat):
    front = [(0, 0.665), (0.98, 0.665), (2.30, 1.41), (5.22 - setback, 1.41)]
    outline = [(x * side, y + setback) for x, y in front] + [
        (x * side, y + 0.98 - setback) for x, y in reversed(front)
    ]
    if side < 0:
        outline.reverse()
    return profile(name, (0, 0, z), [(0, outline), (height, outline)], 8, mat, 0.005)


footlights = [(0.58, 0.665), (2.46, 1.41), (3.76, 1.41), (5.09, 1.41)]
for s, finish in [(-1, ruby), (1, cobalt)]:
    tiled("Pier border", (s * 0.637, 2.777, 1.98), (0.194, 0.063, 3.96), finish)
    pass_layer("Recessed kick", s, 0, 0.12, 0.103, coffee)
    pass_layer("Chef's pass", s, 0.12, 0.875, 0.042, mahogany)
    pass_layer("Base bead", s, 0.12, 0.019, 0.027, gold)
    pass_layer("Bullnose", s, 0.995, 0.074, 0, chrome)
    tile_faces(pass_layer("Glass service top", s, 1.069, 0.023, 0.027, finish))
    for x, y in footlights:
        box("Footlight", (x * s, y + 0.029, 0.166), (0.113, 0.043, 0.037), opal)
    for x in (2.36, 3.33, 4.30, 5.12):
        box("Veneer joint", (s * x, 1.45, 0.56), (0.013, 0.014, 0.84), coffee, 0)


# Tickets face the dining room so the running joke can be read from the aisle.
def service_station(s):
    for x in (2.46, 5.07):
        disc("Gantry foot", (s * x, 2.263, 1.104), 0.062, 0.024, steel)
        disc("Gantry standard", (s * x, 2.263, 1.49), 0.026, 0.796, chrome)
        tube("Return", [(s * x, 2.263, 1.857), (s * x, 1.862, 1.857)], 0.025, chrome)
    box("Lamp rail", (s * 3.765, 1.86, 1.857), (2.676, 0.081, 0.065), steel)
    for x in (2.916, 3.756, 4.596):
        pos = (s * x, 1.86, 1.592)
        turn(
            "Pass lamp",
            pos,
            [
                (0, 0.158),
                (0.019, 0.158),
                (0.086, 0.128),
                (0.126, 0.074),
                (0.135, 0.04),
                (0.171, 0.039),
                (0.176, 0.019),
                (0.253, 0.019),
            ],
            copper,
            32,
        )
        disc("Lamp lip", (s * x, 1.86, 1.597), 0.161, 0.012, gold, 32)
        disc("Lamp glow", (s * x, 1.86, 1.588), 0.15, 0.012, opal, 32)
    box("Docket rail", (s * 3.765, 2.262, 1.627), (2.61, 0.047, 0.061), steel)
    for i, order in enumerate(["LAMB", "SCALLOPS", "LAMB", "RISOTTO", "LAMB"]):
        x = s * (2.69 + 0.227 * i)
        h = 0.219 + (i % 3) * 0.023
        box("Docket", (x, 2.245, 1.6 - h / 2), (0.169, 0.006, h), paper, 0)
        sign("TABLE  %02d" % (2 + i * 3 + (s + 1)), (x, 2.24, 1.557), 0.027, ink)
        sign(order, (x, 2.24, 1.504), 0.026, red if order == "LAMB" else ink)
        for j in range(3):
            box(
                "Ticket line",
                (x, 2.24, 1.462 - j * 0.016),
                (0.114 - j * 0.016, 0.002, 0.004),
                coffee,
                0,
            )
    for x in (4.23, 4.594):
        for j in range(6):
            disc("Plate", (s * x, 2.009, 1.104 + j * 0.022), 0.156, 0.022, porcelain, 32, 0.004)
    for x, meal in [(2.91, scallops), (3.355, risotto), (3.794, lamb_chops)]:
        meal(s * x, 1.792, plate(s * x, 1.792, 1.092))
    for j in range(2):
        bottle(s * (4.89 + j * 0.158), 1.744, 1.092)


for s in (-1, 1):
    service_station(s)
lamb_chops(-0.298, 1.123, plate(-0.298, 1.123, 1.092))
sauce_boat(0.041, 1.149, 1.092)
# Hidden in plain sight, above the kitchen side of the station.
bottle(-3.764, 1.86, 1.8895, 0.70)
bottle(0.41, 2.703, 0.96)


box("Ticket rest", (0.481, 1.172, 1.094), (0.65, 0.5, 0.004), stone, 0)
disc("Bottle ring", (0.34, 1.19, 1.097), 0.061, 0.002, oak, 32)
disc("Empty spot", (0.34, 1.19, 1.098), 0.053, 0.002, stone, 32)
box("Order ticket", (0.59, 1.172, 1.098), (0.165, 0.248, 0.003), paper, 0, -0.16)
ticket = sign("LAMB", (0.59, 1.172, 1.1), 0.047, ink, -0.16)
ticket.rotation_euler.x = 0
for message, y, size, mat in [("TABLE 07", 1.247, 0.021, coffee), ("SAUCE ?", 1.097, 0.029, red)]:
    sign(message, (0.59 + (y - 1.172) * 0.16, y, 1.1), size, mat, -0.16).rotation_euler.x = 0

canopy = active = group("11  Amber proscenium • hide for cutaway")
box("Transom", (0, 1.42, 3.48), (13.99, 0.33, 0.96), coffee)
for i in range(18):
    box("Amber panel", ((i - 8.5) * 0.76, 1.244, 3.487), (0.73, 0.04, 0.784), honey)
for z in (3.053, 3.485, 3.926):
    box("Transom bead", (0, 1.21, z), (13.97, 0.08, 0.035), oak)
for s in (-1, 1):
    box("Jamb", (6.87 * s, 1.40, 1.5), (0.26, 0.39, 3), coffee)
    for i in range(5):
        box("Jamb glass", (6.87 * s, 1.188, 0.32 + 0.587 * i), (0.19, 0.044, 0.548), honey)


def stockpot(x, y, h):
    turn(
        "Stockpot",
        (x, y, 0.995),
        [(0, 0.144), (0.012, 0.159), (h - 0.01, 0.159), (h, 0.169), (h, 0.153), (0.018, 0.153)],
        chrome,
        32,
    )
    for d in (-1, 1):
        tube(
            "Pot handle",
            [
                (x + d * 0.151, y + a, 0.939 + h + b)
                for a, b in [(-0.065, 0), (-0.045, 0.023), (0.045, 0.023), (0.065, 0)]
            ],
            0.011,
            cast,
        )
    turn("Copper base", (x, y, 0.996), [(0, 0.151), (0.018, 0.161)], copper, 32)
    disc("Sauce", (x, y, 0.995 + h * 0.66), 0.154, 0.004, jus, 32)
    tube(
        "Ladle handle", [(x, y, 0.996 + h * 0.65), (x + 0.115, y + 0.121, 1.137 + h)], 0.009, steel
    )


def saute(x, y, k):
    turn(
        "Saute pan",
        (x, y, 0.995),
        [(0, 0.13), (0.012, 0.147), (0.068, 0.182), (0.07, 0.175), (0.018, 0.14)],
        copper,
        32,
    )
    disc("Butter", (x, y, 1.016), 0.141, 0.008, saffron)
    tube(
        "Saute handle",
        [(x + 0.17 * k, y, 1.05), (x + 0.219 * k, y, 1.081), (x + 0.397 * k, y, 1.106)],
        0.018,
        cast,
    )
    scallops(x, y, 1.02)


def burner(u, v):
    box("Drip pan", (u, v, 0.937), (0.589, 0.46, 0.014), cast, 0.006)
    turn(
        "Gas ring",
        (u, v, 0.944),
        [(0, 0.123), (0.012, 0.103), (0.026, 0.105), (0.026, 0.064), (0.011, 0.06)],
        black,
    )
    disc("Burner cap", (u, v, 0.971), 0.073, 0.012, steel)
    for i in range(8):
        a = i * pi / 4
        d = 0.19 if i % 2 else 0.16
        box(
            "Cast iron support",
            (u + d * cos(a), v + d * sin(a), 0.969),
            (2 * (d - 0.091), 0.028, 0.052),
            cast,
            0.005,
            a,
        )
    for k in (-1, 1):
        box("Grate", (u, v + 0.218 * k, 0.967), (0.579, 0.023, 0.056), cast, 0.004)
        box("Grate", (u + 0.275 * k, v, 0.967), (0.025, 0.424, 0.056), cast, 0.004)


def oven(x, y, k):
    box("Oven door", (x + 0.757 * k, y, 0.411), (0.046, 0.945, 0.536), steel, 0.013)
    box("Gasket", (x + 0.782 * k, y, 0.391), (0.013, 0.814, 0.354), black)
    box("Oven window", (x + 0.79 * k, y, 0.391), (0.012, 0.777, 0.318), enamel)
    for z in (0.342, 0.433):
        box("Oven rack", (x + 0.797 * k, y, z), (0.004, 0.736, 0.009), cast)
    for d in (-0.334, 0.334):
        box("Bracket", (x + 0.807 * k, y + d, 0.622), (0.079, 0.048, 0.039), cast)
    tube("Oven grip", [(x + 0.84 * k, y + d, 0.622) for d in (-0.37, 0.37)], 0.022, chrome, 16)
    for d in (-0.306, 0, 0.306):
        for r, depth, offset, mat in [
            (0.067, 0.019, 0.75, chrome),
            (0.052, 0.065, 0.791, cast),
            (0.034, 0.007, 0.825, black),
        ]:
            disc(
                "Dial", (x + k * offset, y + d, 0.782), r, depth, mat, 24, 0.003
            ).rotation_euler.y = (pi / 2)
        box("Dial mark", (x + k * 0.827, y + d, 0.817), (0.006, 0.009, 0.029), porcelain, 0)
    disc("Pilot", (x + k * 0.745, y + 0.418, 0.789), 0.013, 0.014, pilot, 12).rotation_euler.y = (
        pi / 2
    )


def cookline(s):
    x = 3.43 * s
    box("Range plinth", (x, 5.5, 0.435), (1.48, 4.02, 0.87), steel, 0.026)
    box("Range top", (x, 5.5, 0.897), (1.56, 4.08, 0.066), chrome, 0.014)
    box("Range rail", (x, 5.5, 1.013), (0.094, 4.04, 0.165), steel, 0.019)
    for i in range(26):
        box("Vent slots", (x, 3.622 + 0.15 * i, 1.096), (0.057, 0.072, 0.006), cast, 0)
    for k in (-1, 1):
        for j in range(4):
            y = 4 + j
            oven(x, y, k)
            u = x + k * 0.412
            if j == 2:
                box("Griddle", (u, y, 0.95), (0.627, 0.925, 0.04), steel)
                for i in range(12):
                    box(
                        "Griddle rib",
                        (u, y - 0.42 + i * 0.075, 0.974),
                        (0.599, 0.02, 0.016),
                        black,
                        0,
                    )
                continue
            for v in (y - 0.24, y + 0.24):
                burner(u, v)
                if (k * s, j, v > y) in [(1, 0, True), (-1, 3, False)]:
                    saute(u, v, k)
                if (k * s, j, v > y) in [(-1, 1, True), (1, 3, False), (-1, 0, False)]:
                    stockpot(u, v, 0.235 if k * s < 0 else 0.32)


def prep_line(s, finish):
    # The long mirrors sit above the inner cold line and outer cutting boards.
    for x in (0.105, 6.984):
        for y in (4.6, 7.32):
            box("Mirror frame", (s * x, y, 1.714), (0.064, 2.54, 0.923), chrome)
            box("Mirror", (s * x, y, 1.714), (0.072, 2.48, 0.865), mirror, 0)
    for x in (0.544, 6.504):
        box("Lowboy", (s * x, 5.86, 0.436), (0.82, 5.15, 0.862), steel)
        box("Work surface", (s * x, 5.86, 0.9), (0.91, 5.18, 0.066), chrome)
        for i in range(5):
            y = 3.81 + i * 1.022
            face = 1 if x < 1 else -1
            for z in (0.282, 0.646):
                box("Drawer", (s * (x + face * 0.42), y, z), (0.029, 0.98, 0.337), steel)
                box(
                    "Drawer pull", (s * (x + face * 0.457), y, z + 0.11), (0.05, 0.69, 0.034), black
                )
    for i in range(3):
        y = 4.22 + i * 1.73
        box("Butcher block", (s * 6.49, y, 0.973), (0.83, 1.55, 0.08), butcher, 0.02)
        for j in range(3):
            bottle(s * 6.79, y - 0.33 + j * 0.168, 1.013, facing=-s * pi / 2)
        for j in range(3):
            v = y - 0.49 + j * 0.456
            box("Garnish tray", (s * 0.52, v, 0.98), (0.588, 0.388, 0.094), chrome, 0.021)
            box("Tray well", (s * 0.52, v, 1.027), (0.534, 0.333, 0.005), black, 0)
    box("Shelf", (s * 6.762, 5.86, 2.31), (0.44, 5.13, 0.052), steel)
    for i in range(14):
        bottle(s * 6.66, 3.56 + 0.182 * i, 2.336, facing=-s * pi / 2)
    for i in range(4):
        for j in range(5):
            disc(
                "Side plate",
                (s * 6.74, 6.43 + 0.46 * i, 2.345 + 0.022 * j),
                0.148,
                0.018,
                porcelain,
                24,
            )
    for x in (0.095, 7):
        tiled("Glass splashback", (s * x, 6.45, 1.98), (0.025, 6.08, 3.96), finish)


def reminder(x, y, z):
    box("Stock reminder", (x, y, z), (0.326, 0.005, 0.297), sticky, 0.002)
    magnet = disc("Fridge magnet", (x + 0.039, y - 0.014, z + 0.125), 0.019, 0.024, red, 20)
    magnet.rotation_euler.x = pi / 2
    rng = Random(42)
    for i, text in enumerate(("DO NOT", "RUN OUT OF", "LAMB SAUCE!")):
        o = sign(
            text,
            (x, y - 0.004, z + 0.065 - i * 0.066),
            0.048 if i != 1 else 0.043,
            ink if i < 2 else red,
        )
        o.data.shear = 0.22
        o.rotation_euler.y = rng.uniform(-0.063, 0.063)
    tube(
        "Underline",
        [(x + u, y - 0.005, z + h) for u, h in [(-0.14, -0.107), (0.13, -0.089), (-0.068, -0.113)]],
        0.002,
        red,
        6,
    )


def refrigeration(s):
    x = 3.54 * s
    box("Compressor", (x, 9.108, 2.1), (0.986, 0.74, 0.27), steel, 0.014)
    box("Condenser", (x, 8.733, 2.09), (0.916, 0.026, 0.186), cast)
    for i in range(6):
        box("Vent", (x - 0.098, 8.714, 2.015 + i * 0.03), (0.68, 0.019, 0.012), chrome, 0)
    sign("3 C", (x + 0.34, 8.712, 2.09), 0.067, white)
    if s < 0:
        box("Upright fridge", (x, 9.108, 0.982), (0.986, 0.74, 1.964), steel, 0.016)
        box("Fridge door", (x, 8.711, 0.997), (0.94, 0.065, 1.914), chrome, 0.02)
        reminder(x - 0.08, 8.672, 1.548)
    else:
        # Open display case, so the bottles are visible in viewers without refraction.
        box("Chiller back", (x, 9.42, 1), (0.96, 0.099, 1.99), enamel)
        box("Chiller base", (x, 9.103, 0.115), (0.986, 0.758, 0.23), steel)
        for d in (-1, 1):
            box("Insulation", (x + d * 0.456, 9.1, 1), (0.071, 0.738, 1.969), steel)
            box("Display strip", (x + d * 0.414, 8.827, 1.08), (0.014, 0.02, 1.633), white)
        for j in range(5):
            z = 0.248 + j * 0.312
            box("Chilled shelf", (x, 9.016, z), (0.867, 0.568, 0.026), chrome)
            for i in range(6):
                bottle(x - 0.335 + 0.134 * i, 8.873, z + 0.013, 1.1)
        box("Sauce header", (x, 8.745, 1.883), (0.9, 0.066, 0.16), red)
        sign("LAMB SAUCE", (x, 8.709, 1.882), 0.106, white)
        box("Memo clip", (x + 0.217, 8.734, 1.536), (0.038, 0.031, 0.119), chrome)
        reminder(x + 0.178, 8.717, 1.454)
    tube(
        "Fridge grip",
        [
            (x - s * 0.428, y, z)
            for y, z in [(8.753, 0.813), (8.626, 0.846), (8.626, 1.427), (8.753, 1.46)]
        ],
        0.019,
        chrome,
        16,
    )


def wash_station(s):
    x = s * 1.55
    box("Sink cabinet", (x, 9.107, 0.33), (2.78, 0.736, 0.66), steel)
    box("Apron", (x, 8.711, 0.786), (2.818, 0.06, 0.238), steel)
    for k in (-1, 1):
        u = x + k * 0.974
        box("Drainboard", (u, 9.08, 0.901), (0.87, 0.8, 0.062), chrome)
        for i in range(10):
            box(
                "Drainer rib",
                (u - 0.35 + i * 0.077, 9.08, 0.936),
                (0.019, 0.595, 0.008),
                steel,
                0.002,
            )
    for y in (8.735, 9.425):
        box("Sink rim", (x, y, 0.901), (1.082, 0.11, 0.062), chrome)
    # Nested rings form two open bowls set into the worktop.
    for k in (-1, 1):
        u = x + k * 0.27
        profile(
            "Basin",
            (u, 9.08, 0.932),
            [
                (h, rect(w, d))
                for h, w, d in [
                    (-0.246, 0.45, 0.48),
                    (-0.004, 0.54, 0.58),
                    (0.002, 0.54, 0.58),
                    (0.002, 0.50, 0.54),
                    (-0.205, 0.438, 0.478),
                    (-0.22, 0.388, 0.438),
                ]
            ],
            4,
            steel,
            0.006,
        )
        disc("Strainer", (u, 9.08, 0.713), 0.06, 0.004, cast, 24)
        disc("Plug", (u, 9.08, 0.717), 0.045, 0.004, chrome, 24)
        disc("Tap base", (u, 9.414, 0.945), 0.04, 0.027, steel)
        arch = [
            (u, 9.259 + 0.155 * cos(t * pi / 14), 1.19 + 0.155 * sin(t * pi / 14))
            for t in range(15)
        ]
        tube("Gooseneck", [(u, 9.414, 0.948)] + arch + [(u, 9.104, 1.151)], 0.016, chrome, 16)
        disc("Aerator", (u, 9.104, 1.141), 0.023, 0.052, steel, 20)
        tube(
            "Tap lever",
            [(u, 9.41, 1.032), (u + 0.08, 9.41, 1.032), (u + 0.08, 9.33, 1.032)],
            0.011,
            chrome,
        )
    u = x + s * 0.97
    box("Glasswasher", (u, 8.677, 0.466), (0.837, 0.088, 0.846), steel, 0.019)
    box("Control strip", (u, 8.624, 0.795), (0.809, 0.022, 0.12), cast)
    sign("RINSE", (u, 8.61, 0.795), 0.052, white)
    box("Door pull", (u, 8.592, 0.678), (0.63, 0.07, 0.037), chrome)
    for i in (-1, 1):
        tube("Dish rack", [(u + a, 9.06 + i * 0.13, 0.966) for a in (-0.349, 0.349)], 0.009, cast)
    for j in range(9):
        d = u - 0.288 + j * 0.072
        tube(
            "Rack hoop",
            [
                (d, 9.06 + a, 0.94 + h)
                for a, h in [(-0.183, 0), (-0.141, 0.137), (0.141, 0.137), (0.183, 0)]
            ],
            0.007,
            cast,
        )
        if j < 6:
            disc(
                "Clean china", (d + 0.034, 9.06, 1.104), 0.158, 0.023, porcelain, 32, 0.007
            ).rotation_euler.y = 1.48
    bottle(u + 0.18, 9.06, 0.94, 0.61)
    box("Wall brackets", (x, 9.375, 2.18), (2.59, 0.219, 0.039), steel)
    tube("Utensil rail", [(x + d, 9.254, 2.18) for d in (-1.296, 1.296)], 0.019, chrome)
    for i in range(6):
        u = x - 0.986 + i * 0.396
        tube(
            "Pan hook",
            [(u, 9.29, 2.17), (u, 9.255, 2.217), (u, 9.207, 2.17), (u, 9.207, 2.075)],
            0.007,
            cast,
        )
        box("Pan handle", (u, 9.195, 1.98), (0.042, 0.03, 0.319), cast)
        turn(
            "Hanging skillet",
            (u, 9.195, 1.715),
            [(0, 0.124), (0.072, 0.172), (0.072, 0.161), (0.014, 0.126)],
            copper if i % 2 else steel,
            32,
        ).rotation_euler.x = (
            pi / 2
        )
    for i in range(5):
        bottle(x - s * (0.662 + i * 0.127), 9.341, 0.94)
    turn(
        "Soap pump",
        (x - s * 0.765, 8.899, 0.94),
        [(0, 0.053), (0.136, 0.053), (0.158, 0.025), (0.205, 0.022)],
        sage,
    )
    box("Dispenser", (x - s * 0.765, 8.883, 1.147), (0.025, 0.087, 0.015), cast)


def back_wall(s, finish):
    # Door aligned with the outer prep aisle, with a refrigerator alongside.
    for a, b in [(0.095, 4.18), (5.74, 7)]:
        tiled("Pantry partition", (s * (a + b) / 2, 9.565, 1.98), (b - a, 0.152, 3.96), finish)
    tiled("Pantry lintel", (s * 4.96, 9.565, 3.215), (1.56, 0.152, 1.49), finish)
    sign("WALK-IN" if s > 0 else "DRY STORE", (s * 4.96, 9.469, 2.71), 0.16, paper)
    for x in (4.18, 5.74):
        box("Door casing", (s * x, 9.467, 1.24), (0.084, 0.098, 2.48), steel)
    box("Door head", (s * 4.96, 9.472, 2.47), (1.639, 0.082, 0.09), steel)
    refrigeration(s)
    wash_station(s)


for s, team, finish in [(-1, "Red", ruby), (1, "Blue", cobalt)]:
    active = group(("07  " if s < 0 else "08  ") + team + " kitchen")
    box("Side wall", (7.09 * s, 6.65, 1.98), (0.18, 11.1, 3.96), coffee)
    cookline(s)
    prep_line(s, finish)
    back_wall(s, finish)
    kitchen_tools(s)

rig = active = group("09  Extraction • hide to see cooktops")
for s in (-1, 1):
    x = 3.43 * s
    box("Canopy", (x, 5.45, 2.86), (2.62, 5.32, 1.272), steel, 0.019)
    box("Duct", (x, 5.45, 3.723), (1.75, 4.04, 0.466), steel)
    box("Hood rim", (x, 5.45, 2.233), (2.66, 5.345, 0.065), chrome)
    for offset in (-0.67, 0, 0.67):
        box("Hood joint", (x + offset, 2.789, 2.875), (0.013, 0.012, 1.22), chrome, 0)
    box("Vent grille", (x, 5.45, 2.196), (2.29, 5.02, 0.026), black)
    for i in range(4):
        v = 3.6 + i * 1.23
        for j in range(10):
            y = v - 0.542 + j * 0.12
            box(
                "Angled baffle", (x, y, 2.163), (1.91, 0.092, 0.035), steel, 0.006
            ).rotation_euler.x = 0.37
        for k in (-1, 1):
            tube(
                "Filter latch",
                [
                    (x + k * 0.73, v + a, 2.14 - h)
                    for a, h in [(-0.102, 0), (-0.087, 0.044), (0.087, 0.044), (0.102, 0)]
                ],
                0.009,
                chrome,
            )
        box("Filter divider", (x, v - 0.609, 2.156), (1.93, 0.029, 0.071), chrome)
    box("Fan controls", (x, 2.784, 2.366), (0.48, 0.025, 0.116), cast)
    for j in range(5):
        disc(
            "Fan switch",
            (x - 0.16 + j * 0.08, 2.763, 2.366),
            0.026,
            0.022,
            pilot if j == 4 else steel,
            16,
        ).rotation_euler.x = (
            pi / 2
        )

    for k in (-1, 1):
        for i in range(5):
            y = 3.31 + i * 1.057
            disc("Task bezel", (x + k * 1.16, y, 2.18), 0.104, 0.062, chrome)
            disc("Task lamp", (x + k * 1.16, y, 2.145), 0.079, 0.018, white)
        for i in range(3):
            box("Folded seam", (x + k * 1.31, 4.12 + i * 1.33, 2.873), (0.018, 0.021, 1.21), chrome)
    for i in range(5):
        disc("Hood spot", (x - 1 + i * 0.5, 2.871, 2.179), 0.071, 0.052, white)
active = group("10  Dry store and walk-in")
box("Rear wall", (0, 12.29, 1.98), (14.3, 0.18, 3.96), ink)
box("Partition", (0, 10.94, 1.98), (0.19, 2.52, 3.96), steel)
for s in [-1, 1]:
    box("Cold lining", (s * 3.5, 12.16, 1.98), (6.81, 0.067, 3.96), steel if s > 0 else oak)
    for i in range(5):
        box("Shelf post", (s * (0.32 + 1.59 * i), 11.617, 1.34), (0.062, 0.063, 2.68), steel)
    for j in range(5):
        z = 0.25 + j * 0.473
        box("Shelving", (s * 3.5, 11.882, z), (6.39, 0.51, 0.056), steel if s > 0 else wood)
        if s > 0:
            for i in range(32):
                bottle(0.507 + i * 0.193, 11.795, z + 0.028, 1.46)
        else:
            for i in range(8):
                box(
                    "Stock carton",
                    (-0.76 - i * 0.783, 11.857, z + 0.201),
                    (0.646, 0.411, 0.346),
                    wood if (i + j) % 3 else stone,
                    0.014,
                )
    box("Shelf light", (s * 3.5, 11.628, 2.687), (6.36, 0.157, 0.06), opal)

# South entrance. All heights are relative to the existing dining floor.
front = active = group("13  Restaurant façades and red carpet")
limestone = material("Portland limestone", "F3E3C9")
paving = material("Honed sandstone", "BEA791")
ashlar = material("Stone shadow", "886F64")
cedar = material("Sapele", "89372B")
gilt = material("Gilt lettering", "FFCB70", 0.25, 0.32, 1.65)
runner = material("Premiere red", "C3122E", rough=0.75)
marquee = material("Burgundy enamel", "671326", 0.15, 0.29)
slates = [material("Blue slate", c) for c in ["354559", "3C4E60", "405468"]]
foliage = [material("Boxwood", c) for c in ["153F30", "266239", "528031"]]


def letters(message, pos, size, mat=gilt, spacing=1, angle=0):
    data = sign(message, pos, size, mat, angle).data
    data.space_character = spacing
    data.extrude = 0.009
    data.bevel_depth = min(size * 0.009, 0.004)
    data.bevel_resolution = 1


def cloche(x, y, z, r, mat):
    tube(
        "Serving dome",
        [(x + r * cos(i * pi / 24), y, z + r * sin(i * pi / 24)) for i in range(25)],
        0.045 * r,
        mat,
    )
    tube(
        "Tray", [(x - 1.18 * r, y, z - 0.102 * r), (x + 1.18 * r, y, z - 0.102 * r)], 0.052 * r, mat
    )
    bulb("Dome knob", (x, y, z + 1.115 * r), (0.145 * r, 0.07 * r, 0.084 * r), mat)


# A shallow convex drum above the entrance. Each band follows the same radius.
def drum(name, bottom, top, width, depth, projection, finish):
    outline = [
        (x, -9.43 - projection + 0.048 * x * x) for x in (width * (i / 20 - 0.5) for i in range(21))
    ]
    outline.extend([(width / 2, -depth), (-width / 2, -depth)])
    profile(name, (0, 0, 0), [(bottom, outline), (top, outline)], len(outline), finish, 0.014)


drum("Drum core", 3.07, 6.85, 5.42, 7.54, 0, coffee)
for i in range(7):
    drum(
        "Bent wood",
        3.08 + i * 0.535,
        3.594 + i * 0.535,
        5.44,
        7.55,
        0.024,
        cedar if i % 3 else mahogany,
    )
for z, w, h, mat in [(6.80, 5.55, 0.09, gold), (6.9, 5.67, 0.15, ink), (7, 5.76, 0.075, gold)]:
    drum("Tower coping", z, z + h, w, 7.46, 0.16, mat)
for i in range(3):
    box(
        "Deco crest",
        (0, -8.61, 7.06 + i * 0.128),
        (3.19 - i * 0.75, 1.68, 0.14),
        gold if i == 1 else lacquer,
        0.022,
    )
for radius, y, mat in [
    (1.23, -9.49, gold),
    (1.169, -9.535, navy),
    (1.101, -9.569, gilt),
    (1.074, -9.588, navy),
]:
    disc("House crest", (0, y, 5.633), radius, 0.087, mat, 64, 0.009).rotation_euler.x = pi / 2
letters("L S", (0, -9.65, 5.444), 0.928)
cloche(0, -9.655, 5.901, 0.333, gilt)
for s in (-1, 1):
    for i in range(3):
        reach = 1.22 - i * 0.222
        box(
            "Crest wing",
            (s * (1.12 + reach / 2), -9.46, 5.81 - i * 0.176),
            (reach, 0.14, 0.084),
            gold,
            0.02,
        )
        box(
            "Light line",
            (s * (1.12 + reach / 2), -9.535, 5.81 - i * 0.176),
            (reach, 0.02, 0.03),
            gilt,
        )
    for x in (2.46, 2.55):
        box("Drum flute", (s * x, -9.176, 5.526), (0.035, 0.085, 2.53), gold)
box("Marquee roof", (0, -9.99, 3.578), (5.93, 2.43, 0.91), marquee, 0.135)
for z, h, w, mat in [
    (3.13, 0.091, 6.03, gold),
    (3.233, 0.023, 5.96, flax),
    (3.908, 0.026, 5.96, flax),
    (4.015, 0.116, 6.09, gold),
    (4.11, 0.084, 6.14, ink),
]:
    box("Marquee lip", (0, -9.99, z), (w, w - 3.48, h), mat, 0.038)
letters("SUPPER CLUB", (0, -11.224, 3.566), 0.509, gilt, 1.31)
box("Soffit", (0, -9.99, 3.092), (5.78, 2.29, 0.081), oak)
for j in range(4):
    for i in range(15):
        bulb(
            "Marquee bulb",
            ((i - 7) * 0.385, -9.229 - j * 0.563, 3.043),
            (0.056, 0.056, 0.065),
            white,
        )


def fanlight(x, y, z, w, h, angle):
    # Local X runs along a wall. Negative local Y faces the street.
    def at(u, v, t):
        return (x + cos(angle) * u - sin(angle) * v, y + sin(angle) * u + cos(angle) * v, z + t)

    box("Frame", at(0, 0, 0), (w, 0.112, h), ink, 0.018, angle)
    box("Amber panel", at(0, -0.066, 0), (w - 0.137, 0.04, h - 0.14), honey, 0.005, angle)
    for i in (-1, 0, 1):
        box("Mullion", at(i * w * 0.25, -0.108, 0), (0.045, 0.055, h), lacquer, 0.005, angle)
    for s in (-1, 1):
        box("Crossbar", at(0, -0.107, s * h * 0.335), (w, 0.06, 0.05), lacquer, 0.006, angle)
        box(
            "Frame trim",
            at(s * (w / 2 - 0.038), -0.087, 0),
            (0.026, 0.042, h - 0.04),
            gold,
            0.005,
            angle,
        )
        for k in (1, 2):
            tube(
                "Diamond grille",
                [at(0, -0.14, -0.45 * h), at(w * s * 0.202 * k, -0.14, 0), at(0, -0.14, 0.45 * h)],
                0.022,
                coffee,
                6,
            )
    box("Stone sill", at(0, -0.033, -h * 0.5), (w + 0.16, 0.28, 0.109), limestone, 0.014, angle)


for s in (-1, 1):
    box("Entrance cheek", (s * 2.09, -8.951, 1.548), (1.43, 0.408, 3.096), mahogany)
    box("Entry reveal", (s * 1.36, -8.909, 1.55), (0.103, 0.516, 3.1), gold)
    box("Door trim", (s * 1.08, -8.68, 1.567), (0.261, 0.044, 2.351), gold)
    box("Door lantern", (s * 1.08, -8.713, 1.567), (0.206, 0.03, 2.3), honey)
    tube(
        "Outer pull",
        [
            (s * 0.978, y, h)
            for y, h in [(-8.676, 0.84), (-8.786, 0.91), (-8.786, 1.45), (-8.676, 1.517)]
        ],
        0.023,
        gold,
    )
    fanlight(s * 2.093, -9.19, 1.639, 0.914, 2.51, 0)
    box("Street elevation", (s * 4.948, -8.894, 2.011), (4.684, 0.227, 4.671), cedar, 0.029)
    box("Garden plinth", (s * 5.01, -9.278, 0.159), (4.79, 1.19, 0.978), ashlar, 0.046)
    box("Garden cap", (s * 5.01, -9.278, 0.65), (4.858, 1.25, 0.126), limestone, 0.029)
    for i in range(3):
        x = s * (3.17 + i * 1.435)
        fanlight(x + s * 0.736, -9.024, 2.386, 1.204, 2.999, 0)
        top = 6.192 - i * 0.74
        box(
            "Limestone fin",
            (x, -9.446, (top + 0.696) / 2),
            (0.441, 0.99, top - 0.696),
            limestone,
            0.036,
        )
        box("Capital", (x, -9.446, top), (0.481, 1.05, 0.075), paving)
        box("Fin inlay", (x, -9.948, (top + 1) / 2), (0.038, 0.019, top - 1.34), gold)
        box("Uplight base", (x, -10.063, 0.212), (0.604, 0.474, 1.092), ink, 0.021)
        disc("Uplight", (x, -10.15, 0.771), 0.149, 0.044, ruby_light if s < 0 else blue_light)
    box("Corner stone", (s * 7.253, -9.093, 2.146), (0.316, 0.55, 4.365), limestone, 0.028)


# A step-free runner climbs 33 cm over the outer 3.6 m, then levels out under the canopy.
box("Landing", (0, -9.934, -0.176), (5.29, 2.668, 0.331), paving, 0.013)


def carpet_strip(name, x, w, top, thickness, mat):
    box(name, (x, -9.933, top - thickness / 2), (w, 2.666, thickness), mat, 0)
    verts = [
        (x + u, y, h + top - d)
        for d in (thickness, 0)
        for u, y, h in [
            (-w / 2, -14.866, -0.33),
            (w / 2, -14.866, -0.33),
            (w / 2, -11.266, 0),
            (-w / 2, -11.266, 0),
        ]
    ]
    solid(
        name,
        (0, 0, 0),
        verts,
        [(3, 2, 1, 0), (4, 5, 6, 7), (0, 1, 5, 4), (1, 2, 6, 5), (2, 3, 7, 6), (3, 0, 4, 7)],
        mat,
    )


carpet_strip("Arrival paving", 0, 3.512, -0.008, 0.314, limestone)
carpet_strip("Red carpet", 0, 1.992, 0.004, 0.013, runner)
for s in (-1, 1):
    for x, w in [(0.914, 0.021), (0.868, 0.009)]:
        carpet_strip("Carpet stitch", s * x, w, 0.006, 0.002, flax)
    for i in range(4):
        x, y, z = s * 1.239, -10.766 - i * 1.2, -0.008 - 0.33 * max(0, (i * 1.2 - 0.5) / 3.6)
        turn(
            "Velvet rope post",
            (x, y, z),
            [
                (0, 0.177),
                (0.027, 0.177),
                (0.068, 0.094),
                (0.09, 0.034),
                (0.84, 0.027),
                (0.854, 0.058),
                (0.891, 0.056),
                (0.904, 0.037),
            ],
            gold,
            20,
        )
        bulb("Finial", (x, y, z + 0.953), (0.078,) * 3, gold)
        if i:
            tube(
                "Velvet rope",
                [
                    (
                        x,
                        y + 1.2 * t,
                        0.865
                        - 0.008
                        - 0.33 * max(0, (-y - 1.2 * t - 11.266) / 3.6)
                        - 0.26 * sin(pi * t),
                    )
                    for t in (j / 16 for j in range(17))
                ],
                0.032,
                runner,
            )


# Planting beds and clipped bay trees use shared low-poly forms.
garden = Random(709)


def shrub(x, y, z, r):
    for i in range(7):
        a = i * tau / 6
        d = 0.56 * r if i else 0
        leaf = turn(
            "Boxwood",
            (x + d * cos(a), y + d * sin(a), z + (garden.uniform(-0.12, 0.12) if i else 0.35) * r),
            [(-0.6, 0.24), (-0.28, 0.61), (0.236, 0.58), (0.61, 0.26)],
            foliage[(i + 2) % 3],
            7,
        )
        leaf.scale = (r,) * 3
        leaf.rotation_euler.z = a


def topiary(x, y, z):
    turn(
        "Bay urn",
        (x, y, z),
        [
            (0, 0.29),
            (0.079, 0.29),
            (0.104, 0.224),
            (0.423, 0.36),
            (0.479, 0.371),
            (0.504, 0.393),
            (0.582, 0.393),
        ],
        navy,
        12,
    )
    for h, r in [(0.07, 0.293), (0.485, 0.379), (0.567, 0.397)]:
        disc("Urn band", (x, y, z + h), r, 0.022, gold, 12)
    disc("Bay stem", (x, y, z + 0.967), 0.037, 0.78, oak, 9)
    shrub(x, y, z + 0.624, 0.251)
    shrub(x, y, z + 1.482, 0.433)


for s in (-1, 1):
    topiary(s * 2.156, -9.992, -0.008)
    for i in range(3):
        x = s * (3.866 + i * 1.435)
        box("Flower box", (x, -9.638, 0.847), (1.047, 0.624, 0.292), navy, 0.028)
        box("Planter rim", (x, -9.638, 0.971), (1.065, 0.64, 0.048), gold)
        for k in (-1, 0, 1):
            shrub(x + k * 0.346, -9.68, 1.062, 0.212)
            for d in (-1, 1):
                bulb(
                    "Geranium",
                    (x + k * 0.336 + d * 0.094, -9.764, garden.uniform(1.17, 1.285)),
                    (0.077, 0.069, 0.074),
                    rose if d < 0 else coral,
                )

# A request at the door hints at the ticket waiting on the pass.
mx, my = 1.913, -11.023
turn(
    "Menu stand",
    (mx, my, -0.009),
    [(0, 0.221), (0.042, 0.217), (0.089, 0.064), (0.784, 0.038), (0.823, 0.071)],
    gold,
)
box("Menu case", (mx, my, 1.221), (0.77, 0.095, 1.01), gold, 0.026)
box("Menu board", (mx, my - 0.052, 1.221), (0.721, 0.03, 0.952), navy, 0.014)
cloche(mx, my - 0.079, 1.485, 0.113, gilt)
letters("TONIGHT", (mx, my - 0.08, 1.368), 0.095, gilt, 1.16)
for z in (1.284, 0.995):
    box("Menu rule", (mx, my - 0.078, z), (0.522, 0.011, 0.009), gold)
letters("Rack of lamb", (mx, my - 0.08, 1.196), 0.083, prism)
letters("Sauce pending", (mx, my - 0.08, 1.089), 0.071, prism)
letters("TABLE  07", (mx, my - 0.08, 0.882), 0.066, gilt, 1.09)
box("Menu light", (mx, my - 0.051, 1.757), (0.49, 0.171, 0.065), gold, 0.022)
box("Menu strip", (mx, my - 0.112, 1.726), (0.414, 0.045, 0.012), opal)


def sconce(x, y, z):
    turn(
        "Wall lamp",
        (x, y, z),
        [
            (-0.325, 0.064),
            (-0.292, 0.189),
            (-0.249, 0.189),
            (0.224, 0.185),
            (0.239, 0.218),
            (0.302, 0.052),
            (0.367, 0.04),
        ],
        ink,
        8,
    )
    disc("Lantern panes", (x, y, z), 0.195, 0.443, opal, 8)
    for i in range(4):
        a = pi * i / 2
        disc("Cage", (x + 0.192 * cos(a), y + 0.192 * sin(a), z), 0.015, 0.471, cast, 6)


# Blind lights avoid cutting openings into the dining mirrors and the cool store.
for s in (-1, 1):
    box("Render coat", (s * 7.242, 1.82, 1.988), (0.111, 21.385, 4.167), limestone)
    for z, h, w, mat in [
        (0.143, 0.948, 0.338, ashlar),
        (0.623, 0.122, 0.409, paving),
        (3.973, 0.221, 0.486, oak),
    ]:
        box("String course", (s * 7.225, 1.82, z), (w, 21.538, h), mat)
    for i in range(8):
        y = -8.696 + 3 * i
        box("Pier", (s * 7.384, y, 2.129), (0.264, 0.269, 3.889), oak, 0.021)
        box("Pier base", (s * 7.392, y, 0.202), (0.375, 0.453, 1.08), paving, 0.029)
        box("Pier cap", (s * 7.392, y, 3.897), (0.426, 0.516, 0.25), gold, 0.019)
        if i % 2:
            sconce(s * 7.649, y, 2.446)
        if i == 7:
            continue
        y += 1.5
        if i < 4:
            fanlight(s * 7.312, y, 2.336, 2.018, 2.311, s * pi / 2)
            box("Raised bed", (s * 7.645, y, 0.052), (0.814, 2.602, 0.772), ashlar, 0.049)
            box("Bed coping", (s * 7.645, y, 0.458), (0.883, 2.644, 0.125), paving, 0.033)
            for j in range(-2, 3):
                shrub(s * 7.712, y + 0.501 * j, 0.714, 0.336)
        else:
            box("Lintel", (s * 7.348, y, 2.278), (0.145, 2.247, 2.694), cedar, 0.016)
            fanlight(s * 7.43, y, 3.079, 1.971, 0.841, s * pi / 2)
            for k in range(-5, 6):
                box(
                    "Service screen",
                    (s * 7.444, y + k * 0.177, 1.804),
                    (0.084, 0.146, 1.415),
                    oak,
                    0.013,
                )
            for h in (1.154, 2.439):
                box("Screen rail", (s * 7.488, y, h), (0.062, 2.047, 0.06), gold)
    tube(
        "Rainwater pipe",
        [
            (s * x, 11.941, h)
            for x, h in [
                (7.673, 4.126),
                (7.673, 3.858),
                (7.49, 3.587),
                (7.49, 0.092),
                (7.739, -0.126),
            ]
        ],
        0.079,
        copper,
    )
    for h in (1.07, 3.22):
        disc("Pipe collar", (s * 7.49, 11.941, h), 0.105, 0.067, ink, 12)


# Closed goods shutter, with clear separation from the pantry shelves behind it.
box("Receiving wall", (0, 12.45, 1.911), (14.64, 0.182, 4.238), limestone)
box("Receiving base", (0, 12.522, 0.169), (14.899, 0.308, 1.014), ashlar, 0.02)
box("Receiving cap", (0, 12.522, 0.719), (14.938, 0.333, 0.118), paving)
box("Dock", (0, 13.611, -0.292), (9.574, 2.217, 0.122), paving, 0.03)
box("Delivery hatch", (0, 12.666, 1.281), (3.769, 0.247, 3.014), ink, 0.031)
for i in range(15):
    box(
        "Rolling shutter",
        (0, 12.808, -0.116 + i * 0.184),
        (3.388, 0.088, 0.177),
        slates[i % 2],
        0.012,
    )
box("Loading canopy", (0, 13.207, 3.473), (5.554, 1.813, 0.193), navy, 0.032)
box("Flashing", (0, 13.209, 3.573), (5.603, 1.84, 0.053), copper, 0.016)
box("Goods sign", (0, 12.693, 3.05), (3.822, 0.213, 0.492), mahogany, 0.026)
letters("LAMB SAUCE DELIVERIES", (0, 12.819, 3.053), 0.231, gilt, 1.086, pi)
for s in (-1, 1):
    for x in (2.218, 4.816, 7.124):
        box("Dock pier", (s * x, 12.636, 2.091), (0.246, 0.274, 3.978), oak, 0.022)
    tube("Canopy bracket", [(s * 2.225, 12.73, 2.774), (s * 2.225, 13.807, 3.425)], 0.062, gold)
    sconce(s * 2.218, 12.925, 2.21)
    box("Hatch handle", (s * 0.737, 12.881, 0.766), (0.399, 0.079, 0.069), steel)
    fanlight(s * 3.511, 12.587, 2.401, 1.886, 1.614, pi)
    box("Vent case", (s * 5.965, 12.669, 2.417), (1.672, 0.303, 1.964), ink, 0.034)
    for j in range(11):
        box(
            "Intake blade", (s * 5.965, 12.857, 1.599 + j * 0.163), (1.503, 0.154, 0.093), slates[1]
        ).rotation_euler.x = 0.417
    for i in range(3):
        x, y, z = s * (3.201 + (i == 1) * 0.89), 13.307, -0.225 + (i == 2) * 0.637
        box("Packing case", (x, y, z + 0.313), (0.808, 0.705, 0.62), butcher, 0.019)
        for h in (0.05, 0.575):
            box("Case batten", (x, y, z + h), (0.861, 0.733, 0.088), wood)
        for d in (-1, 1):
            box("Case band", (x + d * 0.279, y, z + 0.31), (0.049, 0.755, 0.637), coffee)
        letters("L S", (x, y + 0.369, z + 0.33), 0.227, coffee, 1.13, pi)

    for x in (2.218, 4.816, 7.124):
        box("Stone shoe", (s * x, 12.688, 0.182), (0.382, 0.336, 1.018), paving, 0.02)
roof = active = group("14  Slate roof and kitchen stacks")
# Hipped roof with overlapping courses and metal hips.
box("Eaves", (0, 1.8, 4.202), (15.28, 22.08, 0.269), ink, 0.058)
box("Drip edge", (0, 1.8, 4.294), (15.354, 22.154, 0.045), gold, 0.016)
for j in range(16):
    w = 15.477 - 0.944 * j
    profile(
        "Slate course",
        (0, 1.8, 4.318 + j * 0.194),
        [(0, rect(w, w + 6.8)), (0.056, rect(w, w + 6.8)), (0.248, rect(w - 0.98, w + 5.82))],
        4,
        slates[j % 3],
        0.01,
    )
box("Ridge", (0, 1.8, 7.473), (0.519, 7.257, 0.18), ink, 0.071)
for s in (-1, 1):
    for d in (-1, 1):
        tube(
            "Hip cap",
            [(s * 7.71, 1.8 + d * 11.11, 4.393), (s * 0.18, 1.8 + d * 3.58, 7.463)],
            0.104,
            ink,
        )
    x = s * 3.43
    box("Chimney", (x, 5.45, 6.469), (1.16, 1.8, 1.985), cedar, 0.026)
    for z, h, mat in [(7.06, 0.08, ashlar), (7.383, 0.184, limestone), (7.491, 0.085, ink)]:
        box("Stack coping", (x, 5.45, z), (1.31, 1.953, h), mat)
    for d in (-1, 1):
        y = 5.45 + d * 0.45
        turn(
            "Exhaust pot",
            (x, y, 7.533),
            [
                (0, 0.307),
                (0.08, 0.307),
                (0.12, 0.258),
                (0.521, 0.258),
                (0.532, 0.321),
                (0.598, 0.321),
            ],
            copper,
        )
        disc("Flue", (x, y, 8.129), 0.26, 0.012, ink)
        for k in range(3):
            a = tau * k / 3
            disc(
                "Flue stay", (x + 0.231 * cos(a), y + 0.231 * sin(a), 8.221), 0.019, 0.211, cast, 8
            )
        turn("Rain cap", (x, y, 8.29), [(0, 0.381), (0.045, 0.381), (0.185, 0.041)], ink)

model_groups = list(groups)
review = active = group("12  Review cameras and lighting")
scene.world = bpy.data.worlds.new("Studio")
scene.world.use_nodes = True
bg = scene.world.node_tree.nodes.get("Background")
bg.inputs[0].default_value = (0.72, 0.82, 1, 1)
bg.inputs[1].default_value = 0.44
# A blue-hour horizon for the open entrance in interior review shots only.
world_nodes = scene.world.node_tree.nodes
world_links = scene.world.node_tree.links
sky = world_nodes.new("ShaderNodeTexCoord")
axis = world_nodes.new("ShaderNodeSeparateXYZ")
altitude = world_nodes.new("ShaderNodeMapRange")
altitude.inputs["From Min"].default_value = -0.18
altitude.inputs["From Max"].default_value = 0.14
twilight = world_nodes.new("ShaderNodeValToRGB")
twilight.color_ramp.elements[0].color = (0.018, 0.043, 0.147, 1)
twilight.color_ramp.elements[1].color = (0.326, 0.502, 0.829, 1)
mix = world_nodes.new("ShaderNodeMixRGB")
mix.inputs[1].default_value = bg.inputs[0].default_value
world_links.new(sky.outputs["Generated"], axis.inputs[0])
world_links.new(axis.outputs["Z"], altitude.inputs[0])
world_links.new(altitude.outputs[0], twilight.inputs[0])
world_links.new(world_nodes.new("ShaderNodeLightPath").outputs["Is Camera Ray"], mix.inputs[0])
world_links.new(twilight.outputs[0], mix.inputs[2])
world_links.new(mix.outputs[0], bg.inputs[0])

backdrop = box("Studio floor", (0, 0, -0.39), (260, 260, 0.092), material("Studio", "E1D6BC"), 0)


def aim(obj, target):
    obj.rotation_euler = (Vector(target) - obj.location).to_track_quat("-Z", "Y").to_euler()


def area(name, pos, target, watts, size, color=(1, 0.85, 0.67)):
    light = bpy.data.lights.new(name, "AREA")
    light.shape = "DISK"
    light.energy = watts
    light.color = color
    light.size = size
    lamp = place(name, light, pos)
    if name in (
        "Welcome",
        "Wall wash",
        "Bar glow",
        "Check-in",
        "Supper light",
        "Aisle glow",
        "Dining",
    ):
        lamp.visible_glossy = False
    aim(lamp, target)
    return lamp


studio = [
    area("Key", (-6, -7, 14), (0, 0, 0), 2370, 10),
    area("Sky", (9, 3, 13), (0, 0, 1.2), 1460, 10, (0.73, 0.83, 1)),
]
for s in [-1, 1]:
    for y in [-6.2, -2.45, 0.18]:
        area("Dining", (s * 3.2, y, 3.74), (s * 3.2, y, 0), 60, 3.2)
    area("Line", (s * 5.59, 5.84, 3.68), (s * 4.3, 5, 0.7), 342, 2.64, (0.93, 0.97, 1))
    area("Bounce", (s * 1.5, 5.72, 3.6), (s * 2, 5.3, 0.9), 216, 2.09)
    area("Prep", (s * 3.35, 8.81, 3.62), (s * 3, 9.4, 1.06), 186, 2.09)
    area("Heat lamps", (s * 3.61, 1.85, 1.562), (s * 3.61, 1.86, 1.091), 22, 1.26, (1, 0.71, 0.39))
    area("Pass", (s * 2.9, 2, 2.97), (s * 3, 1, 0.69), 129, 2.7)
    for x, y in footlights:
        area(
            "Wood wash",
            (s * x, y - 0.115, 0.074),
            (s * x, y + 0.05, 0.24),
            3.2,
            0.166,
            (1, 0.56, 0.29),
        )
    for y in (4.3, 6.67):
        area("Cooktop", (s * 3.43, y, 2.1), (s * 3.43, y, 0.66), 92, 1.51, (0.98, 0.98, 1))
    area("Store", (s * 3.52, 10.4, 3.54), (s * 3.5, 11.92, 1.14), 290, 2.66, (0.76, 0.88, 1))
area("Welcome", (0, -7.13, 3.5), (3.12, -7, 1.32), 140, 2.51)
area("At the pass", (0, -0.19, 3.56), (0, 1.98, 1.47), 170, 2.56)
for s in (-1, 1):
    for y in (-3.74, -0.82):
        area(
            "Supper light", (s * 2.935, y, 3.173), (s * 2.935, y, 0.74), 77, 1.24, (1, 0.774, 0.55)
        )
        area("Wall wash", (s * 6.36, y, 2.036), (s * 6.52, y, 0.831), 31, 1.32, (1, 0.614, 0.322))
area("Bar glow", (-4.96, -7.935, 2.675), (-4.96, -6.13, 1.1), 74, 1.93, (0.62, 0.786, 1))
area("Check-in", (2.538, -8.221, 2.788), (3.115, -7.108, 1.29), 69, 1.35)
area("Aisle glow", (0, -6.647, 2.59), (0, -6.7, 0.4), 95, 2)

views = {}


def view(name, pos, target, lens, w, h, ortho=0):
    data = bpy.data.cameras.new(name)
    data.lens = lens
    if ortho:
        data.type = "ORTHO"
        data.ortho_scale = ortho
    cam = place(name, data, pos)
    aim(cam, target)
    views[name] = (cam, w, h)


view("layout", (7.2, -29, 37), (0, 1.8, 0.91), 42, 1490, 1550, 24.4)
view("plan", (0, 1.8, 33), (0, 1.8, 0), 42, 1170, 1580, 23.2)
view("dining", (0, -7.74, 1.65), (0, 1.46, 1.38), 20, 1560, 900)
view("pass", (-1.65, -2.98, 1.65), (0.35, 3.8, 1.71), 16, 1600, 870)
view("kitchen", (5.721, 2.465, 1.65), (3.92, 6.9, 1.59), 18, 1560, 900)
view("ticket", (-0.22, 0.215, 1.65), (0.075, 1.15, 1.16), 26, 1280, 790)
view("service", (3.26, 0.47, 1.65), (3.57, 1.92, 1.36), 25, 1360, 832)
view("prep", (5.83, 3.76, 1.65), (6.5, 4.21, 1.095), 36, 1200, 800)
view("fridge", (4.36, 7.338, 1.65), (3.55, 8.76, 1.318), 24, 1140, 1040)
view("wash", (-1.725, 7.967, 1.65), (-1.58, 9.12, 1.256), 16, 1300, 778)
view("range", (4.92, 3.41, 1.65), (3.72, 4.45, 0.929), 26, 1280, 780)
view("walk-in", (4.98, 8.74, 1.65), (4.13, 11.91, 1.37), 20, 1232, 770)
view("notice", (2.49, -8.41, 1.65), (3.04, -7.04, 1.52), 34, 1232, 770)


view("salon", (0, 0.12, 1.65), (0, -5.3, 1.53), 18, 1500, 900)
view("table", (1.812, -4.151, 1.65), (2.96, -3.697, 0.826), 24, 1340, 870)
view("bar", (-3.87, -4.98, 1.65), (-4.801, -7.55, 1.796), 17, 1480, 906)
view("reception", (1.76, -8.198, 1.65), (3.225, -6.942, 1.129), 21, 1400, 878)


street = active = group("15  Exterior lighting and presentation ground")
box("Review paving", (0, 0, -0.377), (1100, 1100, 0.092), material("Forecourt", "948583"), 0)
daylight = place("Late sun", bpy.data.lights.new("Late sun", "SUN"), (9, -12, 14))
daylight.data.angle = 0.146
daylight.data.color = (1, 0.851, 0.682)

for s in (-1, 1):
    area(
        "Marquee wash", (s * 1.51, -10.26, 2.925), (s * 1.53, -9.4, 0.25), 82, 1.53, (1, 0.54, 0.21)
    )
    for i in range(3):
        x = s * (3.17 + i * 1.435)
        area(
            "Team wash",
            (x, -10.252, 0.855),
            (x, -9.96, 2.02),
            56,
            0.25,
            (1, 0.046, 0.013) if s < 0 else (0.045, 0.251, 1),
        )
    area(
        "Tower wash", (s * 2.109, -10.03, 4.179), (s * 2, -9.25, 5.389), 69, 0.42, (1, 0.32, 0.083)
    )
area("Menu lamp", (mx, my - 0.243, 1.708), (mx, my, 1.05), 3, 0.361, (1, 0.81, 0.56))
area("Receiving lantern", (0, 13.783, 3.32), (0, 12.83, 1.71), 85, 1.24, (1, 0.61, 0.29))
for s in (-1, 1):
    for j in range(4):
        y = -5.696 + j * 6
        area(
            "Wall lantern",
            (s * 7.928, y, 2.236),
            (s * 7.603, y, 0.356),
            36,
            0.66,
            (1, 0.522, 0.213),
        )
active = review
view("approach", (0, -25.4, 1.32), (0, -9.47, 3.121), 29, 1600, 900)
view("exterior", (18.6, -33.65, 15.71), (0, -1.4, 2.31), 41, 1580, 1040)
view("rear", (-12.4, 30, 3.045), (0, 6.67, 2.851), 32, 1440, 886)
view("arrival", (1.731, -13.281, 1.469), (0.972, -9.28, 1.513), 25, 1450, 870)
view("corner", (-16, -25.6, 1.32), (-1.1, -5.1, 2.716), 32, 1600, 870)
street_views = {"corner", "approach", "exterior", "rear", "arrival"}


def select_view(name):
    outdoors = name in street_views
    for section in (front, roof, street):
        section.hide_viewport = section.hide_render = not outdoors
    backdrop.hide_viewport = outdoors
    dusk = name in ("approach", "arrival", "corner")
    # Light the loading bay from the north for its elevation study.
    daylight.location = (-9, 9, 14) if name == "rear" else (9, -12, 14)
    aim(daylight, (0, 0, 0))
    daylight.data.energy = 0.245 if dusk else 3.29
    bg.inputs[1].default_value = 0.274 if dusk else (0.79 if outdoors else 0.44)

    scene.camera, w, h = views[name]
    scene.render.resolution_x = w
    scene.render.resolution_y = h
    open_top = name in ("layout", "plan")
    for collection in [shell, ceiling, rig, canopy]:
        collection.hide_render = open_top
        collection.hide_viewport = open_top
    for obj in studio + [backdrop]:
        obj.hide_render = not open_top
    bpy.data.objects["Entry crown"].hide_render = name == "plan"


scene.render.threads_mode = "FIXED"
scene.render.threads = 4
scene.render.engine = "CYCLES"
scene.render.use_persistent_data = True
scene.render.image_settings.file_format = "PNG"
scene.cycles.samples = 3
scene.cycles.use_denoising = "no-denoise" not in args
scene.cycles.max_bounces = 3
scene.cycles.diffuse_bounces = 2
scene.cycles.use_adaptive_sampling = True
scene.cycles.sample_clamp_indirect = 4
scene.view_settings.view_transform = "AgX"
scene.view_settings.look = "AgX - Medium High Contrast"
scene["study"] = "Original Explore layout • 14 × 20.8 m inside • entry at Y −8.6"
scene["cutaway"] = (
    "Hide 02, 03, 09, 11, 13, 14 and 15 to see the cutaway. Groups 12 and 15 are for review only."
)
scene["walk"] = (
    "1.65 m eyes. From centre aisle, turn around the right end of the pass toward the walk-in."
)
select_view("approach")
for screen in bpy.data.screens:
    for a in screen.areas:
        if a.type == "VIEW_3D":
            a.spaces.active.region_3d.view_perspective = "CAMERA"
            a.spaces.active.overlay.show_overlays = False
            a.spaces.active.shading.color_type = "MATERIAL"
            a.spaces.active.shading.show_cavity = True
bpy.context.preferences.filepaths.save_version = 0
bpy.ops.wm.save_as_mainfile(filepath=str(root / "models/lamb-sauce.blend"), compress=True)
if "draft" in args:
    scene.render.resolution_percentage = 48
    scene.cycles.samples = 2
for name in args or ["approach", "exterior", "layout", "dining", "plan", "walk-in"]:
    if name in views:
        select_view(name)
        scene.render.filepath = str(root / "previews" / (name + ".png"))
        bpy.ops.render.render(write_still=True)
# Pick the export explicitly, independent of the last preview rendered.
for option, camera, filename in [
    ("export", "approach", "lamb-sauce.glb"),
    ("cutaway-export", "layout", "lamb-sauce-cutaway.glb"),
]:
    if option not in args:
        continue
    select_view(camera)
    bpy.context.view_layer.update()
    bpy.ops.object.select_all(action="DESELECT")
    for section in model_groups:
        if section.hide_viewport:
            continue
        for o in section.objects:
            o.select_set(True)
    bpy.context.view_layer.objects.active = model_groups[0].objects[0]
    bpy.ops.export_scene.gltf(
        filepath=str(root / "models" / filename),
        use_selection=True,
        export_apply=True,
        export_animations=False,
    )
