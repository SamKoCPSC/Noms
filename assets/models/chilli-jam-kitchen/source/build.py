"""Chilli jam kitchen • original metric set study. Run with Blender 4.3 in background mode."""

import bpy
import random
from pathlib import Path
from mathutils import Vector
from math import pi, sin, cos
import sys

ROOT = Path(__file__).resolve().parents[1]
for directory in ("models", "previews"):
    (ROOT / directory).mkdir(exist_ok=True)
bpy.ops.wm.read_factory_settings(use_empty=True)
scene = bpy.context.scene
scene.unit_settings.system = "METRIC"
rng = random.Random(17)
tau = 2 * pi
mats = {}
groups = []


def group(name):
    c = bpy.data.collections.new(name)
    scene.collection.children.link(c)
    groups.append(c)
    return c


def material(hexcode, metallic=0, roughness=0.55):
    key = (hexcode, metallic, roughness)
    if key not in mats:
        m = bpy.data.materials.new(hexcode)
        m.use_nodes = True
        p = m.node_tree.nodes.get("Principled BSDF")
        rgb = [int(hexcode[i : i + 2], 16) / 255 for i in (0, 2, 4)]
        m.diffuse_color = tuple(
            ((x + 0.055) / 1.055) ** 2.4 if x > 0.04045 else x / 12.92 for x in rgb
        ) + (1,)
        p.inputs["Base Color"].default_value = m.diffuse_color
        p.inputs["Metallic"].default_value = metallic
        p.inputs["Roughness"].default_value = roughness
        mats[key] = m
    return mats[key]


def obj(name, data, at, mat=None):
    o = bpy.data.objects.new(name, data)
    active.objects.link(o)
    o.location = at
    if mat:
        o.data.materials.append(mat if isinstance(mat, bpy.types.Material) else material(mat))
    return o


def solid(name, at, verts, faces, mat, bevel=0):
    mesh = bpy.data.meshes.new(name)
    mesh.from_pydata(verts, [], faces)
    mesh.update()
    o = obj(name, mesh, at, mat)
    if bevel:
        b = o.modifiers.new("Edge light", "BEVEL")
        b.segments = 2
        b.width = bevel
        b.harden_normals = True
        o.modifiers.new("Planar faces", "WEIGHTED_NORMAL")
    return o


def box(name, at, size, mat, bevel=0.004):
    a, b, c = [v / 2 for v in size]
    verts = [(x, y, z) for z in (-c, c) for x, y in ((-a, -b), (a, -b), (a, b), (-a, b))]
    return solid(
        name,
        at,
        verts,
        [(3, 2, 1, 0), (4, 5, 6, 7)] + [(i, (i + 1) % 4, 4 + (i + 1) % 4, i + 4) for i in range(4)],
        mat,
        min(bevel, min(size) * 0.33),
    )


def lathe(name, at, rings, mat, n=24):
    verts = [(r * cos(i * tau / n), r * sin(i * tau / n), z) for r, z in rings for i in range(n)]
    faces = [tuple(reversed(range(n)))]
    for j in range(len(rings) - 1):
        for i in range(n):
            a, b = j * n + i, j * n + (i + 1) % n
            faces.append((a, b, b + n, a + n))
    faces.append(tuple(range(len(verts) - n, len(verts))))
    return solid(name, at, verts, faces, mat)


def cyl(name, at, r, height, mat, n=24):
    return lathe(name, at, [(r, -height / 2), (r, height / 2)], mat, n)


def rod(name, a, b, r, mat, n=12):
    d = Vector(b) - Vector(a)
    o = cyl(name, (Vector(a) + Vector(b)) / 2, r, d.length, mat, n)
    o.rotation_euler = d.to_track_quat("Z", "Y").to_euler()
    return o


def ball(name, at, radii, mat, n=12):
    o = lathe(name, at, [(cos(a * pi / 8), sin(a * pi / 8)) for a in range(-4, 5)], mat, n)
    o.scale = radii
    return o


def pipe(name, points, radius, mat):
    cu = bpy.data.curves.new(name, "CURVE")
    cu.dimensions = "3D"
    cu.bevel_depth = radius
    cu.bevel_resolution = 2
    cu.use_fill_caps = True
    s = cu.splines.new("POLY")
    s.points.add(len(points) - 1)
    for p, v in zip(s.points, points):
        p.co = (*v, 1)
    return obj(name, cu, (0, 0, 0), mat)


def label(text, at, size, mat):
    data = bpy.data.curves.new(text, "FONT")
    data.body = text
    data.align_x = "CENTER"
    data.align_y = "CENTER"
    data.size = size
    data.extrude = 0.0004
    o = obj(text, data, at, mat)
    o.rotation_euler.x = pi / 2
    return o


oak, honey, dark = "CA9058", "E1AD71", "825336"
cream, grey, green, ink = "FBF6E7", "D5DDDA", "4D7272", "243334"
white = material("F6F4E9", 0, 0.26)
black = material("24272C", 0.32, 0.36)
steel = material("BCCAC8", 0.78, 0.25)
brass = material("CA9450", 0.68, 0.36)
red, teal, blue, yellow = "B52C20", "257577", "344F61", "ECB241"
palette = [cream, teal, "C27844", blue, "9AAE8E", white, red]

active = group("01  Stage • front and left open")
box("Stage plinth", (0, 0, -0.114), (6.58, 4.74, 0.185), green, 0.038)
box("Plank shadow", (0, 0, -0.022), (6.47, 4.62, 0.024), dark)
for j in range(23):
    x = -3.23
    while x < 3.22:
        w = min(rng.uniform(1.1, 2.6), 3.23 - x)
        if 3.23 - x - w < 0.33:
            w = 3.23 - x
        box(
            "Ash boards",
            (x + w / 2, -2.2 + 0.2 * j, -0.009),
            (w - 0.003, 0.198, 0.018),
            rng.choice(["D4AF85", "D1AC85", "D9B58B", "CDA77D", "D9B891"]),
            0.0015,
        )
        x += w
box("Back plaster", (0, 2.32, 1.52), (6.56, 0.12, 3.04), "B1B9B7")
for i in range(40):
    box("Painted tongue and groove", (-3.12 + i * 0.16, 2.252, 1.51), (0.158, 0.024, 3.02), grey, 0.003)
box("Back cap", (0.035, 2.30, 3.045), (6.65, 0.17, 0.06), cream)
for y, w in [(-2.08, 0.44), (1.735, 1.29)]:
    box("Window reveal", (3.27, y, 1.52), (0.14, w, 3.04), grey)
for h, t in [(0.345, 0.69), (2.905, 0.27)]:
    box("Window wall", (3.27, -0.385, h), (0.14, 2.95, t), grey)
box("Sill", (3.18, -0.385, 0.69), (0.32, 3.11, 0.066), cream, 0.009)
box("Right side cap", (3.27, -0.05, 3.045), (0.18, 4.53, 0.06), cream)
for i in range(7):
    box(
        "Crittall mullion",
        (3.245, -1.86 + i * 2.95 / 6, 1.73),
        (0.055, 0.055 if i % 3 == 0 else 0.024, 2.08),
        ink,
    )
for i in range(5):
    box("Steel transom", (3.245, -0.385, 0.71 + i * 0.51), (0.06, 3, 0.033), ink)
box("Apron skirting", (3.18, 0, 0.07), (0.05, 4.60, 0.14), cream)
box("End trim", (-3.215, 2.28, 1.515), (0.07, 0.18, 3.03), cream)

active = group("02  Oven and larder • pull-out preserves")
box("Cabinet carcass", (-2.285, 1.9, 0.925), (1.73, 0.68, 1.85), green, 0.012)
box("Oak top", (-2.285, 1.895, 1.873), (1.78, 0.73, 0.046), honey)
box("Baking cupboard", (-2.75, 1.54, 0.476), (0.714, 0.044, 0.827), "638888")
box("Inset door", (-2.75, 1.511, 0.47), (0.59, 0.014, 0.693), green)
box("Oven • bezel", (-2.75, 1.526, 1.365), (0.73, 0.065, 0.86), black, 0.015)
box("Oven • glass", (-2.75, 1.492, 1.307), (0.62, 0.012, 0.49), "33434A")
box("Oven • controls", (-2.75, 1.488, 1.697), (0.72, 0.016, 0.142), steel)
for x in [-2.98, -2.52]:
    rod("Oven dial", (x, 1.445, 1.7), (x, 1.485, 1.7), 0.045, black)
for z in [1.562, 0.804]:
    rod("Pull bar", (-3.046, 1.432, z), (-2.454, 1.432, z), 0.018, steel)
    for x in [-3, -2.5]:
        rod("Bracket", (x, 1.432, z), (x, 1.53, z), 0.013, steel)
box("Larder shadow", (-1.92, 1.538, 0.939), (0.88, 0.06, 1.77), "2A4140")
for i in range(6):
    z = 0.11 + i * 0.282
    y = 1.468 - (0.18 if i == 3 else 0)
    box("Tray base", (-1.925, y + 0.19, z), (0.835, 0.40, 0.034), dark)
    box("Oak pull-out", (-1.925, y, z + 0.076), (0.84, 0.03, 0.155), oak, 0.007)
    box("Label holder", (-1.925, y - 0.02, z + 0.077), (0.141, 0.012, 0.064), brass)
    box("Index card", (-1.925, y - 0.027, z + 0.077), (0.12, 0.004, 0.044), cream)
    if i == 3:
        label("JAMS", (-1.925, y - 0.03, z + 0.077), 0.032, ink)
    for k in range(5):
        x = -2.23 + 0.153 * k
        h = rng.uniform(0.155, 0.228)
        cyl(
            "Store jar",
            (x, y + 0.095, z + 0.02 + h / 2),
            0.062,
            h,
            rng.choice([dark, "982E20", "BA7639", "466045", cream]),
        )
        cyl("Tin lid", (x, y + 0.095, z + 0.016 + h), 0.064, 0.021, brass if k % 2 else steel)

active = group("03  Sink run • oak drawers and ceramic basin")
box("Recessed toe kick", (0.475, 1.949, 0.07), (3.79, 0.536, 0.14), dark)
# Stop below the bottom of the basin.
box("Base units", (0.475, 1.909, 0.404), (3.79, 0.63, 0.61), oak)
for x in (-0.75, 1.7):
    box("Top rails", (x, 1.909, 0.766), (1.34, 0.63, 0.116), oak)
for i in range(6):
    x = -1.1 + 0.63 * i
    for z, h in [(0.386, 0.516), (0.732, 0.16)]:
        if i in [2, 3] and z > 0.6:
            continue
        box("Drawer front", (x, 1.576, z), (0.619, 0.04, h), honey, 0.006)
        rod("Knob stem", (x, 1.536, z + 0.035), (x, 1.56, z + 0.035), 0.009, brass)
        ball("Dark knob", (x, 1.53, z + 0.035), (0.023, 0.014, 0.023), dark)
# Recessed basin with a continuous marble surround.
for x, w in [(-0.729, 1.382), (1.68, 1.38)]:
    box("Stone worktop", (x, 1.89, 0.867), (w, 0.70, 0.087), white, 0.008)
box("Tap ledge", (0.476, 2.124, 0.864), (1.05, 0.23, 0.09), white)
box("Basin bottom", (0.476, 1.77, 0.732), (1.04, 0.5, 0.046), white)
box("Apron front", (0.476, 1.531, 0.797), (1.08, 0.079, 0.23), white, 0.015)
for x in [-0.014, 0.966]:
    box("Basin cheek", (x, 1.793, 0.82), (0.055, 0.465, 0.176), white)
box("Basin back", (0.476, 2.02, 0.817), (1, 0.052, 0.18), white)
cyl("Drain", (0.476, 1.83, 0.757), 0.048, 0.005, steel)
pipe(
    "Swan neck",
    [(0.476, 2.10, 0.90)]
    + [(0.476, 1.957 + 0.143 * cos(i * pi / 16), 1.209 + 0.143 * sin(i * pi / 16)) for i in range(17)]
    + [(0.476, 1.814, 1.178)],
    0.015,
    steel,
)
cyl("Tap collar", (0.476, 2.10, 0.953), 0.029, 0.095, steel)

active = group("04  Fridge • magnets and snapshots")
box("Chilled cabinet", (2.764, 1.842, 1.016), (0.81, 0.744, 2.032), "ABB7B2", 0.039)
for z, h in [(0.334, 0.62), (1.347, 1.367)]:
    box("Brushed door", (2.764, 1.432, z), (0.799, 0.115, h), material("B4BEBA", 0.25), 0.033)
    rod("Fridge handle", (2.447, 1.325, z - h * 0.24), (2.447, 1.325, z + h * 0.24), 0.017, steel)
    for a in (-1, 1):
        rod(
            "Handle foot",
            (2.447, 1.325, z + a * h * 0.24),
            (2.447, 1.385, z + a * h * 0.24),
            0.013,
            steel,
        )
for i, (x, z) in enumerate(
    [(2.68, 1.7), (2.86, 1.60), (2.73, 1.365), (2.98, 1.804), (3, 1.32), (2.61, 1.52)]
):
    tilt = rng.uniform(-0.30, 0.30)
    box("Postcard", (x, 1.37, z), (0.145, 0.006, 0.174), cream).rotation_euler.y = tilt
    box("Photo", (x, 1.365, z + 0.01), (0.121, 0.005, 0.117), palette[i]).rotation_euler.y = tilt
    ball("Magnet", (x, 1.356, z + 0.075), (0.02, 0.011, 0.02), [yellow, red, ink][i % 3])

active = group("05  Shelf silhouettes • crockery and hanging pans")


def pot(x, y, z, r, h, col, kind="jar"):
    profiles = {
        "jar": [(0.76, 0), (0.92, 0.04), (1, 0.67), (0.8, 0.82), (0.81, 0.97), (0.86, 1)],
        "bowl": [(0.45, 0), (0.56, 0.08), (0.92, 0.55), (1, 1), (0.9, 1), (0.81, 0.58), (0.46, 0.2)],
        "cup": [(0.74, 0), (0.88, 0.08), (1, 1), (0.9, 1), (0.78, 0.17)],
        "bottle": [(0.8, 0), (1, 0.05), (1, 0.58), (0.36, 0.8), (0.36, 0.96), (0.48, 0.96), (0.48, 1)],
    }
    return lathe(kind, (x, y, z), [(a * r, b * h) for a, b in profiles[kind]], col)


def herbs(x, y, z, r, col):
    pot(x, y, z, r, r * 1.46, col, "cup")
    for i in range(19):
        a = i * 2.4
        b = rng.uniform(0.47, 1.68)
        end = Vector((x + r * cos(a) * b, y + r * sin(a) * b, z + r * (3.8 - b * 0.85)))
        base = Vector((x, y, z + r))
        rod("Sprig", base, end, 0.003, "47653A", 6)
        leaf = ball(
            "Herb leaf",
            end,
            (r * 0.42, r * 0.14, r * 0.91),
            rng.choice(["60913C", "99B74D", "527C3B"]),
            8,
        )
        leaf.rotation_euler = (end - base).to_track_quat("Z", "Y").to_euler()


def tools(x, y, z, col):
    pot(x, y, z, 0.096, 0.206, col, "cup")
    for i in range(6):
        dx = (i - 2.5) * 0.048
        tip = Vector((x + dx, y + 0.06 * sin(i * 4), z + rng.uniform(0.33, 0.46)))
        base = Vector((x, y, z + 0.07))
        rod("Handle", base, tip, 0.009, oak if i % 2 else steel)
        spoon = ball("Spoon", tip, (0.028, 0.011, 0.047), honey if i % 2 else steel)
        spoon.rotation_euler = (tip - base).to_track_quat("Z", "Y").to_euler()


for x, z, w in [(-0.54, 2.35, 4.93), (0.284, 1.562, 3.334)]:
    box("Shelf", (x, 2.073, z), (w, 0.334, 0.049), oak, 0.006)
    for u in [x - w * 0.43, x, x + w * 0.43]:
        rod("Shelf stay", (u, 2.233, z - 0.205), (u, 1.942, z - 0.028), 0.012, green)
        box("Bracket", (u, 2.224, z - 0.118), (0.05, 0.018, 0.216), green)
for i in range(15):
    x = -2.77 + i * 0.309
    r = rng.uniform(0.084, 0.143)
    h = rng.uniform(0.125, 0.288)
    pot(x, 2.065, 2.375, r, h, palette[i % 7], ["bowl", "cup", "jar"][i % 3])
    if i % 3 == 1:
        cyl("Lid", (x, 2.065, 2.38 + h), r, 0.025, dark)
box("Pot rack", (1.62, 1.802, 2.331), (0.94, 0.033, 0.034), steel)
for x in (1.21, 2.02):
    rod("Wall bracket", (x, 1.802, 2.331), (x, 2.236, 2.331), 0.011, steel)
for i in range(15):
    x = -1.24 + 0.214 * i
    r = rng.uniform(0.056, 0.091)
    pot(
        x,
        2.033,
        1.588,
        r,
        rng.uniform(0.123, 0.31),
        palette[(i + 3) % 7],
        ["jar", "bottle", "bowl", "cup"][i % 4],
    )
for i in range(5):
    x = -1.13 + i * 0.156
    rod("Mug hook", (x, 1.954, 1.538), (x, 1.954, 1.469), 0.005, brass)
    pot(x, 1.956, 1.352, 0.054, 0.117, palette[i], "cup")
    pipe(
        "Ear",
        [
            (x + 0.05 + 0.031 * sin(a * pi / 10), 1.956, 1.417 + 0.039 * cos(a * pi / 10))
            for a in range(11)
        ],
        0.008,
        palette[i],
    )
for i in range(3):
    x = 1.31 + 0.312 * i
    y = 1.792
    rod("Hanging pan handle", (x, y, 1.99), (x, y, 2.302), 0.019, steel)
    rod("Pan hook", (x, y, 2.302), (x, 2.02, 2.33), 0.009, steel)
    rod("Skillet", (x, y - 0.03, 1.881), (x, y + 0.052, 1.881), 0.142, black, 32)
    rod("Heat spot", (x, y - 0.032, 1.881), (x, y - 0.03, 1.881), 0.026, "702925")
active = group("05b  Counter crockery")
tools(-2.74, 1.924, 1.896, blue)
tools(-2.38, 1.966, 1.896, teal)
pot(-1.966, 1.94, 1.896, 0.157, 0.119, green, "bowl")
pot(-1.636, 1.97, 1.896, 0.102, 0.162, white)
for x, y, w, h in [
    (-1.19, 2.143, 0.33, 0.44),
    (-1.055, 2.076, 0.253, 0.34),
    (1.374, 2.143, 0.446, 0.50),
    (1.22, 2.06, 0.258, 0.353),
]:
    box("Breadboard", (x, y, 0.91 + h / 2), (w, 0.054, h), honey if y > 2.1 else oak, 0.016)
tools(-0.716, 2.013, 0.91, cream)
herbs(-0.282, 2.032, 0.91, 0.091, white)
herbs(1.687, 2.025, 0.91, 0.091, green)
pot(0.798, 2.109, 0.91, 0.042, 0.199, teal, "bottle")
pot(2.056, 2.03, 0.91, 0.129, 0.25, dark)
pot(2.46, 1.825, 2.032, 0.128, 0.13, teal, "bowl")
herbs(2.894, 1.8, 2.032, 0.104, oak)
herbs(3.108, 0.726, 0.725, 0.102, dark)
herbs(3.118, -1.254, 0.725, 0.093, teal)

active = group("06  Island • pale stone and open oak bays")
box("Oak toe kick", (0, -0.3, 0.075), (3.11, 0.91, 0.15), dark)
box("Oak back", (0, 0.196, 0.47), (3.248, 0.068, 0.754), oak)
box("Cubby backing", (0, 0.14, 0.455), (3.217, 0.062, 0.70), dark)
for z in [0.122, 0.486, 0.804]:
    box("Island shelf", (0, -0.283, z), (3.29, 1.037, 0.053), oak)
for i in range(5):
    box("Island upright", (-1.606 + 0.803 * i, -0.289, 0.475), (0.064, 1.052, 0.735), honey)
box("Marble island", (0, -0.29, 0.87), (3.43, 1.154, 0.08), white, 0.013)
for i in range(4):
    x = -1.2045 + 0.803 * i
    if i % 2 == 0:
        for j in range(4):
            box(
                "Baking book",
                (x, -0.594, 0.17 + 0.044 * j),
                (0.424, 0.325, 0.043),
                [blue, cream, red, teal][j],
                0.007,
            )
        box("Oak box", (x, -0.567, 0.637), (0.646, 0.464, 0.236), honey, 0.008)
        box("Grip", (x, -0.803, 0.693), (0.155, 0.012, 0.038), dark)
    else:
        for j in range(3):
            pot(x, -0.555, 0.15 + j * 0.045, 0.217, 0.132, palette[j], "bowl")
        for off in (-0.14, 0.14):
            pot(x + off, -0.626, 0.516, 0.112, 0.17, cream if i == 1 else teal)
box("Gas hob inlay", (0.064, -0.23, 0.918), (1.12, 0.772, 0.023), black, 0.01)
for x, y in [(-0.327, -0.412), (-0.327, -0.061), (0.46, -0.412), (0.46, -0.061), (0.068, -0.23)]:
    r = 0.16 if x == 0.068 else 0.105
    cyl("Burner collar", (x, y, 0.939), r, 0.022, steel)
    cyl("Burner cap", (x, y, 0.951), r * 0.82, 0.024, black)
    for j in range(4):
        a = j * pi / 2
        box(
            "Cast iron support", (x + cos(a) * r, y + sin(a) * r, 0.969), (0.101, 0.024, 0.043), black
        ).rotation_euler.z = a
for i in range(5):
    x = -0.152 + 0.108 * i
    cyl("Control knob", (x, 0.091, 0.962), 0.033, 0.053, steel)
    box("Indicator", (x, 0.108, 0.989), (0.004, 0.018, 0.002), ink)

active = group("07  Five ingredients • the chilli jam moment")
# Keep the shallow pan and blue flame visible above the range.
lathe(
    "Nonstick frying pan",
    (0.068, -0.23, 0.991),
    [
        (0.16, 0),
        (0.183, 0.018),
        (0.21, 0.079),
        (0.211, 0.086),
        (0.202, 0.086),
        (0.175, 0.027),
        (0.15, 0.014),
    ],
    black,
    48,
)
rod("Pan handle", (-0.058, -0.083, 1.042), (-0.261, 0.188, 1.143), 0.017, steel)
for i in range(18):
    a = i * tau / 18
    ball(
        "Blue gas flame",
        (0.068 + 0.133 * cos(a), -0.23 + 0.133 * sin(a), 0.976),
        (0.009, 0.009, 0.017),
        "40B5D1",
        8,
    )
ball("Rice bed", (0.068, -0.23, 1.018), (0.157, 0.157, 0.017), "E9C678", 28)
for i in range(24):
    a = i * tau / 24
    r = 0.065 + 0.074 * rng.random()
    ball(
        "Rice",
        (0.068 + cos(a) * r, -0.23 + sin(a) * r, 1.020),
        (0.048, 0.043, 0.021),
        rng.choice(["DEA454", "ECC374", "EAC990"]),
    )
for i in range(85):
    a = rng.random() * tau
    r = rng.uniform(0.064, 0.157)
    ball(
        "Fried rice garnish",
        (0.068 + cos(a) * r, -0.23 + sin(a) * r, 1.039),
        (0.009, 0.008, 0.006),
        rng.choice(["78A038", "EABD65", "F6DC90", "D64620", "F5EBCF"]),
        6,
    )
for i in range(150):
    a = rng.random() * tau
    r = rng.uniform(0.073, 0.152)
    grain = ball(
        "Toasted rice",
        (0.068 + cos(a) * r, -0.23 + sin(a) * r, 1.043),
        (0.008, 0.0035, 0.0038),
        rng.choice(["F7EAC8", "EAC493", "C7833F", "FBE4AD"]),
        6,
    )
    grain.rotation_euler.z = rng.random() * pi
for i in range(7):
    a = 3.7 + i * 0.12
    ball(
        "Chilli jam in the pan",
        (0.068 + 0.116 * cos(a), -0.23 + 0.116 * sin(a), 1.047),
        (0.014, 0.012, 0.006),
        red,
    )
for x, y in [(0.011, -0.267), (0.116, -0.208)]:
    ball("Egg white", (x, y, 1.041), (0.064, 0.059, 0.01), white)
    ball("Yolk", (x, y, 1.052), (0.03, 0.03, 0.018), "FFA418")
# Open jar, paper label, loose metal lid and spoon.
jx, jy = 0.806, -0.404
jam = material("B62011", 0, 0.22)
lathe(
    "Chilli jam",
    (jx, jy, 0.91),
    [
        (0.062, 0),
        (0.071, 0.008),
        (0.071, 0.129),
        (0.062, 0.139),
        (0.062, 0.15),
        (0.066, 0.151),
        (0.066, 0.159),
        (0.056, 0.16),
        (0.056, 0.145),
    ],
    jam,
    40,
)
cyl("Paper label", (jx, jy, 0.982), 0.072, 0.087, cream, 48)
box("Jar label", (jx, jy - 0.069, 0.982), (0.084, 0.009, 0.08), cream)
label("CHILLI", (jx, jy - 0.074, 0.999), 0.020, ink)
label("JAM", (jx, jy - 0.074, 0.971), 0.029, red)
# Two painted chillies on the wrap, with the name facing the visitor.
for sign in (-1, 1):
    x = jx + sign * 0.051
    y = jy - 0.056
    ball("Label pepper", (x, y, 0.98), (0.009, 0.003, 0.023), red).rotation_euler.y = sign * 0.26
    rod("Pepper stem", (x + sign * 0.005, y, 1.0), (x + sign * 0.003, y, 1.01), 0.002, green)
for i in range(8):
    a = i * tau / 8
    ball(
        "Preserves",
        (jx + 0.031 * cos(a), jy + 0.031 * sin(a), 1.057),
        (0.016, 0.015, 0.004),
        rng.choice([jam, "B1270C", "D5390A"]),
    )
cyl("Open lid", (0.948, -0.439, 0.921), 0.067, 0.022, black)
cyl("Lid liner", (0.948, -0.439, 0.933), 0.062, 0.003, brass)
rod("Jam spoon", (jx, jy, 1.041), (jx + 0.094, jy + 0.037, 1.231), 0.006, steel)
ball("Jam spoon grip", (jx + 0.094, jy + 0.037, 1.231), (0.012, 0.007, 0.023), steel)
for x, y, h, c in [
    (1.24, 0.059, 0.312, "CE941C"),
    (1.394, 0.057, 0.279, "9E4317"),
    (1.302, -0.078, 0.246, "A0A12C"),
]:
    pot(x, y, 0.912, 0.054, h, c, "bottle")
    cyl("Pour spout", (x, y, 0.91 + h + 0.022), 0.011, 0.048, steel)
tools(1.519, -0.231, 0.91, oak)
box("Tofu carton", (1.218, -0.412, 1.001), (0.128, 0.087, 0.182), "9CB878")
box("Silken band", (1.218, -0.457, 1.017), (0.123, 0.009, 0.083), cream)
label("TOFU", (1.218, -0.463, 1.017), 0.029, green)
box("Packet rice", (-0.649, -0.036, 1.039), (0.177, 0.08, 0.258), "766294", 0.026)
box("Folded seal", (-0.649, -0.036, 1.164), (0.185, 0.019, 0.021), "584677")
box("Packet label", (-0.649, -0.078, 1.049), (0.149, 0.008, 0.091), cream)
label("RICE", (-0.649, -0.084, 1.05), 0.036, blue)
box("Chopping board", (-1.009, -0.281, 0.933), (0.637, 0.431, 0.046), honey, 0.021)
box("Paddle grip", (-1.408, -0.281, 0.932), (0.243, 0.093, 0.043), honey, 0.014)
cyl("Handle recess", (-1.482, -0.281, 0.954), 0.017, 0.003, dark)
for i in range(4):
    y = -0.356 + 0.037 * i
    rod("Spring onion", (-1.197, y, 0.975), (-1.041, y, 0.975), 0.013, "E2E2AC")
    rod(
        "Scallion leaf",
        (-1.042, y, 0.975),
        (-0.781, y + rng.uniform(-0.018, 0.018), 0.984),
        0.012,
        "598541",
    )
for i in range(22):
    cyl(
        "Cut greens",
        (-1.16 + 0.151 * rng.random(), -0.178 + 0.074 * rng.random(), 0.967),
        0.009,
        0.015,
        "78A847",
        10,
    )
pot(-1.431, 0.049, 0.914, 0.127, 0.097, teal, "bowl")
for i in range(3):
    ball(
        "Egg",
        (-1.431 + 0.057 * cos(i * tau / 3), 0.049 + 0.048 * sin(i * tau / 3), 0.989),
        (0.035, 0.034, 0.048),
        "DD9D67",
    )

active = group("08  Studio • review lights and cameras")
scene.world = bpy.data.worlds.new("Daylight")
scene.world.use_nodes = True
bg = scene.world.node_tree.nodes["Background"]
bg.inputs[0].default_value = (0.82, 0.912, 1, 1)
bg.inputs[1].default_value = 0.47
stage = box("Review floor", (0, 0, -0.269), (200, 200, 0.12), "E5DDCE", 0)


def aim(o, target):
    o.rotation_euler = (Vector(target) - o.location).to_track_quat("-Z", "Y").to_euler()


def area(name, at, target, power, size, color):
    data = bpy.data.lights.new(name, "AREA")
    data.energy = power
    data.shape = "DISK"
    data.size = size
    data.color = color
    o = obj(name, data, at)
    aim(o, target)


area("Window light", (4.9, -0.77, 3.15), (-0.8, 1, 0.93), 530, 2.55, (1, 0.96, 0.86))
area("Warm bounce", (-3.24, -2.36, 5.96), (0, 0.1, 0), 410, 4.7, (1, 0.88, 0.71))
area("Ceramic highlights", (0, 0.72, 4.97), (0, 0.1, 0), 180, 3, (0.87, 0.95, 1))
sun = bpy.data.lights.new("Afternoon", "SUN")
sun.energy = 1.47
sun.angle = 0.105
sun.color = (1, 0.87, 0.7)
aim(obj("Afternoon", sun, (6, -3.2, 4.01)), (0, 0, 0))

views = {}


def view(name, at, target, lens, w, h, ortho=0):
    cam = bpy.data.cameras.new(name)
    o = obj(name, cam, at)
    aim(o, target)
    cam.lens = lens
    cam.clip_start = 0.02
    if ortho:
        cam.type = "ORTHO"
        cam.ortho_scale = ortho
    views[name] = (o, w, h)


view("layout", (-6.8, -11, 7.9), (0, 0.06, 1.345), 47, 1600, 1152, 9.70)
view("explore", (-0.29, -2.26, 1.65), (-0.025, 0.54, 1.27), 18.7, 1600, 1000)
view("counter", (0.79, -1.59, 1.65), (0.418, -0.242, 1.013), 38, 1440, 960)
view("plan", (0, 0, 9), (0, 0, 0), 47, 1480, 1100, 7.80)
views["plan"][0].rotation_euler = (0, 0, 0)
# Review dimensions are in metres, outside the exported model.
notes = active = group("09  Plan annotations • review only")


def note(x, y, w, text, fill=ink, size=0.107):
    tile = box("Plan key", (x, y, 3.2), (w, 0.205, 0.012), fill, 0.005)
    txt = label(text, (x, y, 3.21), size, cream)
    txt.rotation_euler.x = 0
    for o in (tile, txt):
        o.visible_shadow = False


def rule(a, b):
    box(
        "Dimension",
        (a[0] + (b[0] - a[0]) / 2, a[1] + (b[1] - a[1]) / 2, 3.13),
        (max(0.013, abs(b[0] - a[0])), max(0.013, abs(b[1] - a[1])), 0.006),
        ink,
    ).visible_shadow = False


for x, w, title in [(-2.25, 1.59, "OVEN + LARDER"), (0.476, 1.24, "SINK"), (2.76, 0.78, "FRIDGE")]:
    note(x, 2.087, w, title)
for x, w, title in [(-1.124, 0.822, "PREP"), (0.07, 0.79, "HOB"), (1.1, 1.115, "CHILLI JAM")]:
    note(x, -0.709, w, title, red if x > 1 else ink)
note(0, 0.886, 1.79, "COOK AISLE   1.20 m")
note(0, -1.61, 1.96, "VISITOR SIDE   1.43 m")
note(2.782, -1.64, 0.966, "WINDOW")
for x1, x2, y, dimension in [
    (-3.2, 3.2, 2.60, "6.40 m"),
    (-3.2, -1.715, -0.09, "1.49 m"),
    (1.715, 3.2, -0.09, "1.49 m"),
]:
    rule((x1, y), (x2, y))
    for xx in [x1, x2]:
        rule((xx, y - 0.073), (xx, y + 0.073))
    note((x1 + x2) / 2, y, 0.65, dimension)
rule((-3.51, -2.3), (-3.51, 2.24))
for yy in (-2.3, 2.24):
    rule((-3.59, yy), (-3.43, yy))
note(-3.51, 0.63, 0.65, "4.54 m")
notes.hide_render = True
notes.hide_viewport = True
scene.camera = views["layout"][0]
scene.render.engine = "CYCLES"
scene.cycles.samples = 10
scene.cycles.max_bounces = 4
scene.cycles.use_denoising = True
scene.cycles.use_adaptive_sampling = True
scene.cycles.adaptive_threshold = 0.095
scene.cycles.sample_clamp_indirect = 4
scene.render.threads_mode = "FIXED"
scene.render.threads = 4
scene.view_settings.view_transform = "AgX"
scene.view_settings.look = "AgX - Medium High Contrast"
scene.render.image_settings.file_format = "PNG"
scene.render.resolution_x = 1600
scene.render.resolution_y = 1152
scene.render.resolution_percentage = 100
scene.render.filepath = "//../previews/layout.png"
scene["stage"] = "Chilli jam • first spatial study • right-hand window • open visitor sides"
for screen in bpy.data.screens:
    for area_ui in screen.areas:
        if area_ui.type == "VIEW_3D":
            area_ui.spaces.active.region_3d.view_perspective = "CAMERA"
            area_ui.spaces.active.overlay.show_overlays = False
            area_ui.spaces.active.shading.color_type = "MATERIAL"
            area_ui.spaces.active.shading.show_cavity = True
            area_ui.spaces.active.shading.show_shadows = True
bpy.context.preferences.filepaths.save_version = 0
bpy.ops.wm.save_as_mainfile(filepath=str(ROOT / "models/chilli-jam.blend"), compress=True)
args = sys.argv[sys.argv.index("--") + 1 :] if "--" in sys.argv else []
if "export" in args:
    # The saved master keeps its editable curves, labels and bevel modifiers.
    bpy.ops.object.select_all(action="DESELECT")
    for c in groups[:-2]:
        for o in c.objects:
            o.select_set(True)
    bpy.context.view_layer.objects.active = groups[0].objects[0]
    bpy.ops.object.convert(target="MESH")
    bpy.ops.export_scene.gltf(
        filepath=str(ROOT / "models/chilli-jam.glb"), use_selection=True, export_apply=True
    )
    args.remove("export")
if "draft" in args:
    scene.render.resolution_percentage = 50
    scene.cycles.samples = 4
    args.remove("draft")
for key in args or views:
    # Expose the counter run in the orthographic drawing.
    groups[4].hide_render = key == "plan"
    notes.hide_render = key != "plan"
    notes.hide_viewport = key != "plan"
    scene.camera, scene.render.resolution_x, scene.render.resolution_y = views[key]
    scene.render.filepath = str(ROOT / "previews" / (key + ".png"))
    bpy.ops.render.render(write_still=True)
