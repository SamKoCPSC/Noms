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


def lathe(name, at, rings, mat, n=24, *, caps=True):
    verts = [(r * cos(i * tau / n), r * sin(i * tau / n), z) for r, z in rings for i in range(n)]
    faces = [tuple(reversed(range(n)))] if caps else []
    for j in range(len(rings) - 1):
        for i in range(n):
            a, b = j * n + i, j * n + (i + 1) % n
            faces.append((a, b, b + n, a + n))
    if caps:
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


def pot(x, y, z, r, h, col, kind="jar"):
    profiles = {
        "jar": [(0.76, 0), (0.92, 0.04), (1, 0.67), (0.8, 0.82), (0.81, 0.97), (0.86, 1)],
        "bowl": [(0.45, 0), (0.56, 0.08), (0.92, 0.55), (1, 1), (0.9, 1), (0.81, 0.58), (0.46, 0.2)],
        "cup": [(0.74, 0), (0.88, 0.08), (1, 1), (0.9, 1), (0.78, 0.17)],
        "bottle": [(0.8, 0), (1, 0.05), (1, 0.58), (0.36, 0.8), (0.36, 0.96), (0.48, 0.96), (0.48, 1)],
    }
    return lathe(kind, (x, y, z), [(a * r, b * h) for a, b in profiles[kind]], col)


oak, honey, dark = "CA9058", "E1AD71", "825336"
cream, grey, green, ink = "FBF6E7", "D5DDDA", "4D7272", "243334"
white = material("F6F4E9", 0, 0.26)
black = material("24272C", 0.32, 0.36)
steel = material("BCCAC8", 0.78, 0.25)
brass = material("CA9450", 0.68, 0.36)
red, teal, blue, yellow = "B52C20", "257577", "344F61", "ECB241"
palette = [cream, teal, "C27844", blue, "9AAE8E", white, red]

active = group("01  Stage • front and left open")
# The side shots look along the island towards two distinct glazed openings.
box("Stage plinth", (0.16, -0.90, -0.114), (6.90, 6.54, 0.185), green, 0.038)
box("Plank shadow", (0.16, -0.90, -0.022), (6.79, 6.42, 0.024), dark)
for j in range(32):
    x = -3.23
    while x < 3.54:
        w = min(rng.uniform(1.1, 2.6), 3.55 - x)
        if 3.55 - x - w < 0.33:
            w = 3.55 - x
        box(
            "Ash boards",
            (x + w / 2, -4.0 + 0.2 * j, -0.009),
            (w - 0.003, 0.198, 0.018),
            rng.choice(["D4AF85", "D1AC85", "D9B58B", "CDA77D", "D9B891"]),
            0.0015,
        )
        x += w
box("Back plaster", (0.16, 2.32, 1.52), (6.88, 0.12, 3.04), "B1B9B7")
for i in range(35):
    box("Painted tongue and groove", (-3.12 + i * 0.16, 2.252, 1.51), (0.158, 0.024, 3.02), grey, 0.003)
box("Back cap", (0.105, 2.30, 3.045), (6.79, 0.17, 0.06), cream)
box("Rack wall", (2.96, 2.252, 1.52), (1.12, 0.024, 3.04), cream)
for y, w in [(-3.29, 1.62), (0.04, 1.32), (2.24, 0.28)]:
    box("Plaster pier", (3.59, y, 1.52), (0.14, w, 3.04), cream)
box("Dining room rail", (3.50, -3.29, 1.25), (0.05, 1.62, 0.054), white)
box("Window wall", (3.59, -1.55, 0.255), (0.14, 1.86, 0.51), cream)
box("Sill", (3.49, -1.55, 0.51), (0.25, 1.96, 0.064), white)
for y, width in [(-1.55, 1.86), (1.4, 1.4)]:
    box("Lintel", (3.59, y, 2.90), (0.14, width, 0.28), cream)
box("Right side cap", (3.59, -0.86, 3.045), (0.18, 6.5, 0.06), cream)
box("Skirting", (3.50, -1.70, 0.065), (0.04, 4.80, 0.13), white)
for i in range(6):
    box(
        "Window mullion",
        (3.565, -2.48 + i * 1.86 / 5, 1.64),
        (0.04, 0.034 if i in (0, 5) else 0.016, 2.24),
        ink,
    )
for i in range(5):
    box("Window transom", (3.565, -1.55, 0.52 + i * 0.56), (0.046, 1.86, 0.023), ink)
for y in (1.05, 1.75):
    for dy in (-0.35, 0, 0.35):
        box("French door stile", (3.55, y + dy, 1.38), (0.066, 0.046 if dy else 0.018, 2.76), black)
    for i in range(6):
        box(
            "French door rail",
            (3.55, y, 0.035 + i * 0.54),
            (0.066, 0.70, 0.029 if 0 < i < 5 else 0.058),
            black,
        )
    rod(
        "Patio pull", (3.49, 1.4, 0.99), (3.49, 1.4 + (0.145 if y > 1.4 else -0.145), 0.99), 0.013, brass
    )
box("Patio header", (3.545, 1.40, 2.77), (0.14, 1.49, 0.102), ink)

box("End trim", (-3.215, 2.28, 1.515), (0.07, 0.18, 3.03), cream)

active = group("02  Oven and larder • pull-out preserves")
box("Cabinet carcass", (-2.755, 1.9, 0.925), (0.79, 0.68, 1.85), green, 0.012)
box("Larder side", (-1.45, 1.9, 0.925), (0.06, 0.68, 1.85), green)
box("Larder foot", (-1.92, 1.9, 0.025), (0.88, 0.68, 0.05), green)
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
box("Tea towel", (-2.705, 1.409, 1.413), (0.257, 0.018, 0.34), "D2E4E3", 0.006)
box("Fold", (-2.705, 1.445, 1.587), (0.257, 0.088, 0.017), cream)
for z in [1.29, 1.38, 1.40, 1.53, 1.55]:
    box("Woven stripe", (-2.705, 1.399, z), (0.257, 0.003, 0.009), white)
box("Larder shadow", (-1.92, 2.172, 0.939), (0.88, 0.06, 1.77), "2A4140")
contents = ("SPICE", "BOWLS", "HERBS", "JAMS", "DISHES", "TEA")
for i, z in enumerate([0.073, 0.333, 0.712, 0.973, 1.306, 1.595]):
    y = 1.468 - (0.18 if i == 3 else 0)
    box("Tray base", (-1.925, y + 0.19, z), (0.835, 0.40, 0.034), dark)
    box("Oak pull-out", (-1.925, y, z + 0.076), (0.84, 0.03, 0.155), oak, 0.007)
    box("Label holder", (-1.925, y - 0.02, z + 0.077), (0.141, 0.012, 0.064), brass)
    box("Index card", (-1.925, y - 0.027, z + 0.077), (0.12, 0.004, 0.044), cream)
    label(contents[i], (-1.925, y - 0.031, z + 0.077), 0.029, ink)
    if i in (1, 4):
        for x in (-2.168, -1.922, -1.68):
            for j in range(3):
                pot(x, y + 0.14, z + 0.017 + j * 0.043, 0.113, 0.102, palette[j + 2], "bowl")
        continue
    for k in range(5):
        x = -2.23 + 0.153 * k
        h = rng.uniform(0.155, 0.206)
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
cyl("Strainer recess", (0.476, 1.83, 0.760), 0.037, 0.003, ink)
for i in range(3):
    a = i * pi / 3
    box("Strainer", (0.476, 1.83, 0.762), (0.077, 0.005, 0.002), steel, 0).rotation_euler.z = a
cyl("Spout tip", (0.476, 1.814, 1.181), 0.019, 0.025, steel)
cyl("Aerator", (0.476, 1.814, 1.168), 0.015, 0.003, ink)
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
# Face the island end, with the handles meeting at the freezer seam.
box("Chilled cabinet", (3.164, -0.04, 1.016), (0.69, 0.81, 2.032), "ABB7B2", 0.039)
for z, h, mid in [(0.39, 0.76, 0.55), (1.409, 1.245, 1.042)]:
    box("Brushed door", (2.77, -0.04, z), (0.115, 0.799, h), material("B4BEBA", 0.25), 0.021)
    rod("Fridge handle", (2.655, 0.277, mid - 0.175), (2.655, 0.277, mid + 0.175), 0.014, steel)
    for sign in (-1, 1):
        rod(
            "Handle foot",
            (2.655, 0.277, mid + sign * 0.167),
            (2.745, 0.277, mid + sign * 0.167),
            0.012,
            steel,
        )
for i, (y, z) in enumerate(
    [(0.02, 1.846), (-0.126, 1.674), (0.10, 1.639), (-0.04, 1.521), (0.113, 1.397), (-0.09, 1.317)]
):
    tilt = rng.uniform(-0.46, 0.46)
    box("Snapshot", (2.706, y, z), (0.008, 0.14, 0.154), cream).rotation_euler.x = tilt
    box("Photo", (2.70, y, z + 0.011), (0.006, 0.12, 0.107), palette[i]).rotation_euler.x = tilt
    ball("Magnet", (2.692, y, z + 0.064), (0.011, 0.016, 0.016), [yellow, red, ink][i % 3])

shelves = active = group("05  Shelf silhouettes • crockery and hanging pans")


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
for i in range(12):
    x = -2.77 + i * 0.309
    r = rng.uniform(0.084, 0.143)
    h = rng.uniform(0.125, 0.288)
    if i == 8:
        continue
    pot(x, 2.065, 2.375, r, h, palette[i % 7], ["bowl", "cup", "jar"][i % 3])
    if i % 3 == 1:
        cyl("Lid", (x, 2.065, 2.38 + h), r, 0.025, dark)
box("Pot shelf", (2.947, 2.027, 2.124), (1.035, 0.42, 0.042), steel)
for x in (2.504, 3.39):
    rod("Rack bracket", (x, 1.855, 2.105), (x, 2.214, 1.941), 0.014, steel)
pot(3.133, 2.034, 2.145, 0.188, 0.14, "548E58", "bowl")
pot(3.133, 2.034, 2.227, 0.166, 0.129, white, "bowl")
pot(2.706, 2.041, 2.145, 0.162, 0.129, ink, "bowl")
for i, h in enumerate([0.213, 0.296, 0.25, 0.274]):
    x = [0.983, 1.055, 1.129, 1.514][i]
    box("Cookbook", (x, 2.074, 2.375 + h / 2), (0.062, 0.231, h), palette[i])
    for dz in (0.037, 0.056):
        box("Spine band", (x, 1.957, 2.375 + dz), (0.059, 0.004, 0.008), brass)
# Break up the shelf silhouettes with plate stacks, a kitchen roll and a recipe book.
for x, z, r, n in [(-1.204, 1.588, 0.114, 4), (-0.295, 2.375, 0.137, 5), (1.753, 2.375, 0.125, 3)]:
    for i in range(n):
        lathe(
            "Side plate",
            (x, 2.05, z + i * 0.025),
            [(r * 0.64, 0), (r, 0.026), (r, 0.034), (r * 0.65, 0.017)],
            [white, green, cream, blue, white][i],
        )
cyl("Roll stand", (0.476, 2.043, 1.596), 0.09, 0.018, dark)
cyl("Kitchen paper", (0.476, 2.043, 1.748), 0.078, 0.29, white, 32)
cyl("Spindle", (0.476, 2.043, 1.89), 0.018, 0.045, honey)
box("Paper edge", (0.534, 1.985, 1.743), (0.071, 0.004, 0.278), cream).rotation_euler.z = 0.37
for x in (-0.785, 0.902):
    cyl("Tea caddy", (x, 2.055, 1.695), 0.081, 0.214, red if x < 0 else teal)
    cyl("Caddy lid", (x, 2.055, 1.804), 0.084, 0.017, brass)
    box("Tea label", (x, 1.975, 1.713), (0.085, 0.008, 0.062), cream)
    label("TEA", (x, 1.969, 1.713), 0.027, dark)
# A quiet nod to the five-ingredient format in the row of books.
box("Recipe book", (1.336, 2.07, 2.529), (0.239, 0.049, 0.307), teal, 0.006)
box("Paper block", (1.34, 2.07, 2.53), (0.224, 0.036, 0.298), cream)
label("5", (1.336, 2.042, 2.556), 0.174, cream)
label("INGREDIENTS", (1.336, 2.042, 2.439), 0.026, cream)


for i in range(15):
    if i in (0, 2, 8, 10):
        continue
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
    pipe(
        "Mug hook",
        [
            (x + 0.065, 1.98, 1.542),
            (x + 0.065, 1.98, 1.453),
            (x + 0.065, 1.971, 1.448),
            (x + 0.065, 1.939, 1.448),
            (x + 0.065, 1.931, 1.465),
        ],
        0.005,
        brass,
    )
    cyl("Hook rose", (x + 0.065, 1.98, 1.536), 0.015, 0.009, brass, 12)
    pot(x, 1.956, 1.352, 0.054, 0.117, palette[i], "cup")
    pipe(
        "Mug ear",
        [
            (x + 0.05 + 0.031 * sin(a * pi / 10), 1.956, 1.417 + 0.039 * cos(a * pi / 10))
            for a in range(11)
        ],
        0.008,
        palette[i],
    )
for i, (x, y, h, r) in enumerate(
    [(2.604, 2.053, 1.48, 0.181), (3.244, 2.053, 1.447, 0.193), (2.91, 1.87, 1.74, 0.167)]
):
    rod("Hanging pan handle", (x, y, h), (x, y, 2.11), 0.019, steel)
    rod("Skillet", (x, y - 0.03, h), (x, y + 0.052, h), r, steel if i == 2 else black, 32)
    if i == 2:
        for sign in (-1, 1):
            pipe(
                "Steamer grip",
                [
                    (x + 0.067 * cos(a * pi / 10), y, h + sign * (r - 0.01 + 0.064 * sin(a * pi / 10)))
                    for a in range(11)
                ],
                0.009,
                steel,
            )
    else:
        rod("Heat spot", (x, y - 0.032, h), (x, y - 0.03, h), 0.023, "702925")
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
# Sink details in the reverse shot at 1:47.
# A reaction-video easter egg on the counter, visible from inside the aisle.
mx, my = -1.097, 1.722
lathe(
    "Reaction mug",
    (mx, my, 0.91),
    [(0.06, 0), (0.074, 0.012), (0.077, 0.144), (0.071, 0.144), (0.066, 0.014)],
    white,
    40,
)
# A rolled lip with a hollow centre keeps the red band continuous at eye level.
lathe(
    "Red enamel rim",
    (mx, my, 1.053),
    [(0.077, 0), (0.080, 0.003), (0.079, 0.008), (0.070, 0.008), (0.069, 0.003), (0.071, 0)],
    red,
    40,
    caps=False,
)
pipe(
    "Mug handle",
    [(mx - 0.07 - 0.053 * sin(i * pi / 16), my, 0.984 + 0.047 * cos(i * pi / 16)) for i in range(17)],
    0.011,
    red,
)
# Follow the taper around the cup so the lettering sits on the glaze.
for i, char in enumerate("HAIYAA!"):
    angle = (i - 3) * 0.254
    at = (mx + 0.078 * sin(angle), my - 0.078 * cos(angle), 0.997)
    glyph = label(char, at, 0.027, red)
    glyph.rotation_euler.z = angle
for i in range(3):
    x = mx + (i - 1) * 0.018
    ball("Mug grain", (x, my - 0.075, 0.963), (0.006, 0.002, 0.003), brass).rotation_euler.y = (
        i - 1
    ) * 0.72

box("Beech knife block", (-0.782, 2.017, 1.033), (0.244, 0.158, 0.246), oak, 0.014)
for i in range(5):
    x = -0.871 + i * 0.045
    rod("Black handle", (x, 2.017, 1.154), (x + 0.018, 2.046, 1.283 - i * 0.009), 0.014, ink)
    cyl("Steel collar", (x, 2.017, 1.162), 0.016, 0.018, steel)
stone = material("414543", 0, 0.78)
lathe(
    "Mortar",
    (-0.785, 1.794, 0.91),
    [
        (0.056, 0),
        (0.058, 0.034),
        (0.091, 0.066),
        (0.103, 0.144),
        (0.084, 0.144),
        (0.062, 0.077),
        (0.038, 0.054),
    ],
    stone,
)
rod("Pestle", (-0.767, 1.80, 1.002), (-0.867, 1.809, 1.153), 0.021, stone)
ball("Pestle end", (-0.867, 1.809, 1.153), (0.023, 0.023, 0.023), stone)
for x in (0.36, 0.59):
    cyl("Sink valve", (x, 2.099, 0.954), 0.021, 0.09, steel)
    rod("Cross handle", (x - 0.041, 2.099, 1.004), (x + 0.041, 2.099, 1.004), 0.008, steel)
    rod("Cross handle", (x, 2.059, 1.004), (x, 2.139, 1.004), 0.008, steel)
pipe("Soap pump", [(0.798, 2.109, 1.104), (0.798, 2.109, 1.14), (0.75, 2.109, 1.14)], 0.006, steel)
for x, h, col in [(1.921, 0.249, "96AA78"), (2.157, 0.314, white)]:
    lathe(
        "Enamel pitcher",
        (x, 2.046, 0.91),
        [(0.085, 0), (0.095, 0.018), (0.079, h * 0.77), (0.087, h), (0.078, h), (0.072, 0.026)],
        col,
    )
    pipe(
        "Jug handle",
        [
            (x + 0.075 + 0.084 * sin(i * pi / 14), 2.046, 0.91 + h * (0.54 + 0.33 * cos(i * pi / 14)))
            for i in range(15)
        ],
        0.012,
        col,
    )
lathe(
    "Fruit stand",
    (1.454, 1.762, 0.91),
    [
        (0.065, 0),
        (0.063, 0.015),
        (0.021, 0.039),
        (0.022, 0.086),
        (0.107, 0.114),
        (0.142, 0.158),
        (0.131, 0.16),
        (0.077, 0.123),
    ],
    honey,
)
for i in range(5):
    a = i * tau / 5
    ball(
        "Citrus",
        (1.454 + 0.073 * cos(a), 1.762 + 0.073 * sin(a), 1.073),
        (0.049, 0.048, 0.047),
        [yellow, "9AAB37"][i % 2],
    )
ball("Lemon", (1.454, 1.762, 1.122), (0.057, 0.041, 0.042), "F2C22F")


herbs(-0.282, 2.032, 0.91, 0.091, white)
herbs(1.687, 2.025, 0.91, 0.091, green)
pot(0.798, 2.109, 0.91, 0.042, 0.199, teal, "bottle")

pot(3.11, -0.04, 2.032, 0.234, 0.114, "446656", "bowl")
herbs(3.153, -0.97, 0, 0.226, "927458")
pot(3.122, 0.523, 0, 0.123, 0.342, "647271", "cup")
for offset, col in [(-0.045, ink), (0.046, red)]:
    x = 3.122 + offset
    lathe(
        "Folded umbrella",
        (x, 0.523 + offset, 0.214),
        [(0.022, 0), (0.043, 0.199), (0.056, 0.316), (0.029, 0.381)],
        col,
        10,
    )
    pipe(
        "Crook",
        [(x, 0.523 + offset, 0.581)]
        + [
            (x + 0.041 * (cos(a * pi / 12) - 1), 0.523 + offset, 0.719 + 0.049 * sin(a * pi / 12))
            for a in range(13)
        ],
        0.009,
        dark,
    )
box("Stool seat", (2.933, 1.854, 0.51), (0.408, 0.351, 0.056), oak, 0.019)
for dx in (-1, 1):
    for dy in (-1, 1):
        rod(
            "Stool leg",
            (2.933 + 0.184 * dx, 1.854 + 0.156 * dy, 0.01),
            (2.933 + 0.142 * dx, 1.854 + 0.117 * dy, 0.497),
            0.022,
            dark,
        )
    rod(
        "Foot rail", (2.933 + 0.165 * dx, 1.712, 0.224), (2.933 + 0.165 * dx, 1.996, 0.224), 0.012, honey
    )

active = group("05c  Dining nook • window end")
box("Dining table", (1.165, -2.824, 0.746), (2.194, 0.87, 0.058), honey, 0.018)
box("Table apron", (1.165, -2.824, 0.674), (1.968, 0.721, 0.089), oak)
for x in (0.26, 2.07):
    for y in (-3.103, -2.545):
        rod("Turned table leg", (x, y, 0.008), (x, y, 0.68), 0.048, oak)
for x, y, angle, col in [
    (2.486, -2.822, 0, red),
    (0.652, -3.45, -pi / 2, dark),
    (1.548, -3.45, -pi / 2, dark),
]:
    cyl("Cafe chair seat", (x, y, 0.437), 0.212, 0.036, col)
    for i in range(4):
        a = pi / 4 + i * pi / 2
        rod(
            "Chair leg",
            (x + 0.248 * cos(a), y + 0.248 * sin(a), 0),
            (x + 0.181 * cos(a), y + 0.181 * sin(a), 0.434),
            0.016,
            col,
        )

    def chair_back(t, h):
        return (x + 0.166 * cos(angle) - t * sin(angle), y + 0.166 * sin(angle) + t * cos(angle), h)

    pipe(
        "Bentwood hoop",
        [chair_back(-0.17, 0.437)]
        + [chair_back(-0.17 * cos(i * pi / 18), 0.774 + 0.17 * sin(i * pi / 18)) for i in range(19)]
        + [chair_back(0.17, 0.437)],
        0.017,
        col,
    )
    rod("Chair spine", chair_back(0, 0.437), chair_back(0, 0.943), 0.012, col)
pot(1.49, -2.807, 0.775, 0.088, 0.217, "7E9C62")
for i in range(11):
    a = i * 2.4
    tip = (1.49 + 0.102 * cos(a), -2.807 + 0.102 * sin(a), 1.172 + 0.048 * sin(a * 3))
    rod("Stem", (1.49, -2.807, 0.939), tip, 0.004, "457141")
    ball(
        "Tulip", tip, (0.034, 0.033, 0.045), [white, cream, "806699", white][i % 4]
    ).rotation_euler.y = 0.36 * cos(a)
pot(0.954, -2.813, 0.775, 0.168, 0.074, cream, "bowl")
for i in range(6):
    a = i * tau / 6
    ball(
        "Apple",
        (0.954 + 0.097 * cos(a), -2.813 + 0.097 * sin(a), 0.864),
        (0.05, 0.05, 0.05),
        [red, "9BB653", yellow][i % 3],
    )
box("Print mount", (3.497, -2.95, 1.806), (0.026, 0.471, 0.664), white)
box("Botanical print", (3.479, -2.95, 1.806), (0.017, 0.381, 0.583), "264139")
for i in range(3):
    y = -2.856 - i * 0.086
    ball("Fig", (3.467, y, 1.84 - i * 0.071), (0.01, 0.052, 0.067), ["C96542", "AD4136", "E8AE5E"][i])
    ball(
        "Printed leaf", (3.467, y, 1.99 - i * 0.038), (0.01, 0.036, 0.061), "689064"
    ).rotation_euler.x = 0.82
box("Hutch", (3.299, -3.695, 0.437), (0.425, 0.754, 0.874), "79A097")
box("Hutch worktop", (3.288, -3.695, 0.888), (0.459, 0.792, 0.04), oak)
box("Hutch recess", (3.475, -3.695, 1.318), (0.039, 0.745, 0.83), green)
for y in (-3.33, -4.06):
    box("Hutch upright", (3.341, y, 1.318), (0.322, 0.041, 0.83), "79A097")
for i in range(3):
    z = 0.918 + i * 0.407
    box("Hutch shelf", (3.341, -3.695, z), (0.329, 0.755, 0.037), "79A097")
    if i < 2:
        for j in range(3):
            pot(3.335, -3.92 + j * 0.217, z + 0.019, 0.08, 0.154, palette[i + j], "cup")

active = group("06  Island • pale stone and open oak bays")
box("Oak toe kick", (0, -0.3, 0.075), (3.11, 0.91, 0.15), dark)

box("Cubby backing", (0, -0.242, 0.455), (3.217, 0.045, 0.70), dark)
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
for x in (-1.20, -0.4, 0.4, 1.2):
    for i in (-1, 0, 1):
        pot(x + 0.197 * i, 0.065, 0.513, 0.091, 0.23, blue if i else teal, "bottle")
    box("Cook side bin", (x, 0.012, 0.305), (0.692, 0.42, 0.298), oak)
box("Gas hob inlay", (0.064, -0.23, 0.918), (1.12, 0.772, 0.023), "373D44", 0.01)
for x, y in [(-0.327, -0.412), (-0.327, -0.061), (0.46, -0.412), (0.46, -0.061), (0.068, -0.23)]:
    r = 0.16 if x == 0.068 else 0.105
    cyl("Burner collar", (x, y, 0.939), r, 0.022, steel)
    cyl("Burner trim", (x, y, 0.951), r * 0.86, 0.01, "6D7881")
    cyl("Burner cap", (x, y, 0.957), r * 0.78, 0.014, black)
    cyl("Burner centre", (x, y, 0.965), r * 0.55, 0.003, "41454D")
    for j in range(4):
        a = j * pi / 2
        box(
            "Cast iron support", (x + cos(a) * r, y + sin(a) * r, 0.969), (0.101, 0.024, 0.043), "191B21"
        ).rotation_euler.z = a
for i in range(5):
    x = -0.152 + 0.108 * i
    cyl("Dial base", (x, 0.091, 0.934), 0.039, 0.012, ink)
    cyl("Control knob", (x, 0.091, 0.962), 0.033, 0.053, steel)
    cyl("Dial mark", (x, 0.138, 0.931), 0.004, 0.003, cream, 10)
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
lathe("Pan lip", (0.068, -0.23, 1.077), [(0.211, -0.004), (0.212, 0.002), (0.202, 0.002)], steel, 48, caps=False)
rod("Pan handle", (-0.058, -0.083, 1.042), (-0.261, 0.188, 1.143), 0.017, steel)
rod("Pan grip", (-0.126, 0.008, 1.076), (-0.256, 0.182, 1.141), 0.023, black)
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
lathe("Paper label", (jx, jy, 0.982), [(0.073, -0.044), (0.073, 0.044)], cream, 40, caps=False)
for h in (0.941, 1.023):
    lathe("Label trim", (jx, jy, h), [(0.074, -0.002), (0.074, 0.002)], red, 40, caps=False)
lathe("Glass lip", (jx, jy, 1.069), [(0.067, -0.006), (0.067, 0.001), (0.056, 0.001)], "E98C61", 40, caps=False)
box("Jar label", (jx, jy - 0.069, 0.982), (0.089, 0.014, 0.077), cream)
label("CHILLI", (jx, jy - 0.078, 0.999), 0.024, ink)
label("JAM", (jx, jy - 0.078, 0.971), 0.033, red)
# Two painted chillies on the wrap, with the name facing the visitor.
for sign in (-1, 1):
    x = jx + sign * 0.051
    y = jy - 0.055
    ball("Label pepper", (x, y, 0.98), (0.009, 0.003, 0.023), red).rotation_euler.y = sign * 0.26
    rod("Pepper stem", (x + sign * 0.005, y, 1.0), (x + sign * 0.003, y, 1.01), 0.003, green)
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
    (1.394, 0.057, 0.279, "9E4317"),
    (1.302, -0.078, 0.246, "A0A12C"),
]:
    pot(x, y, 0.912, 0.054, h, c, "bottle")
    cyl("Pour spout", (x, y, 0.91 + h + 0.022), 0.011, 0.048, steel)
# Olive oil and the long pourer visible beside the pan at 3:25.
lathe(
    "Olive oil",
    (0.718, 0.121, 0.91),
    [(0.045, 0), (0.054, 0.009), (0.054, 0.187), (0.02, 0.208), (0.02, 0.253)],
    material("AF921E", 0, 0.17),
    32,
)
cyl("Pourer stopper", (0.718, 0.121, 1.163), 0.022, 0.026, ink)
rod("Steel pourer", (0.718, 0.121, 1.17), (0.728, 0.121, 1.238), 0.007, steel)
box("Oil label", (0.718, 0.068, 1.015), (0.072, 0.006, 0.084), cream)
label("OLIVE", (0.718, 0.063, 1.026), 0.018, green)
label("OIL", (0.718, 0.063, 1.002), 0.022, green)
# Stoneware utensil pots and shallow dishes beside the seasoning bottles.
lathe(
    "Glazed crock",
    (1.498, -0.289, 0.91),
    [
        (0.119, 0),
        (0.155, 0.05),
        (0.16, 0.197),
        (0.139, 0.286),
        (0.115, 0.321),
        (0.125, 0.345),
        (0.107, 0.345),
        (0.102, 0.136),
    ],
    material("976444", 0, 0.26),
)
for i in range(7):
    a = i * tau / 7
    head = (1.498 + 0.132 * cos(a), -0.289 + 0.129 * sin(a), 1.4 + 0.055 * sin(3 * a))
    rod("Ladle shaft", (1.498, -0.289, 1.065), head, 0.01, steel if i % 2 else oak)
    ball("Ladle", head, (0.046, 0.014, 0.062), steel if i % 2 else honey).rotation_euler.y = (
        cos(a) * 0.51
    )
tools(1.204, -0.272, 0.91, ink)
tools(1.035, -0.191, 0.91, "644937")
for y, col in [(-0.202, "493427"), (-0.046, "EEE9D9")]:
    pot(0.819, y, 0.91, 0.072, 0.062, dark, "bowl")
    cyl("Seasoning", (0.819, y, 0.957), 0.062, 0.011, col)
pot(1.397, -0.661, 0.91, 0.201, 0.071, "F0D49D", "bowl")
cyl("Glazed rim", (1.397, -0.661, 0.981), 0.201, 0.009, "497E58", 40)
for i in range(8):
    a = i * tau / 8
    if i == 6:
        for j in range(9):
            t = j * tau / 9
            ball(
                "Garlic clove",
                (1.397 + 0.029 * cos(t), -0.786 + 0.029 * sin(t), 1.015),
                (0.018, 0.018, 0.035),
                cream,
            )
        rod("Garlic stem", (1.397, -0.786, 1.026), (1.401, -0.786, 1.075), 0.012, "D5BFA6")
        continue
    if i == 4:
        for j in range(2):
            x = 1.249 + 0.032 * j
            lathe(
                "Red chilli",
                (x, -0.684, 0.987),
                [(0.002, 0), (0.017, 0.061), (0.015, 0.1), (0.006, 0.11)],
                red,
                12,
            ).rotation_euler.x = 0.36
            rod("Chilli stem", (x, -0.721, 1.089), (x + 0.01, -0.732, 1.106), 0.004, "446656")
        continue
    ball(
        "Market produce",
        (1.397 + 0.123 * cos(a), -0.661 + 0.118 * sin(a), 1.013),
        (0.046, 0.039, 0.047),
        [red, white, "70943E", yellow][i % 4],
    )
    ball(
        "Citrus leaf",
        (1.397 + 0.155 * cos(a), -0.661 + 0.15 * sin(a), 1.048),
        (0.025, 0.014, 0.063),
        "5D833D",
    ).rotation_euler.y = 0.94 * cos(a)
for i in range(3):
    ball(
        "Lemon", (1.387 + 0.039 * i, -0.665, 1.036 + 0.068 * (i % 2)), (0.062, 0.047, 0.049), "F3C329"
    ).rotation_euler.y = -0.49

box("Tofu carton", (1.118, -0.612, 1.001), (0.128, 0.087, 0.182), "9CB878")
box("Silken band", (1.118, -0.657, 1.017), (0.123, 0.009, 0.083), cream)
label("TOFU", (1.118, -0.664, 1.017), 0.029, green)
box("Packet rice", (-0.649, 0.036, 1.039), (0.177, 0.08, 0.258), "493783", 0.026)
box("Folded seal", (-0.649, 0.036, 1.164), (0.185, 0.019, 0.021), "584677")
box("Packet label", (-0.649, -0.006, 1.049), (0.149, 0.008, 0.091), cream)
label("RICE", (-0.649, -0.012, 1.04), 0.038, blue)
label("QUICK COOK", (-0.649, -0.012, 1.076), 0.013, ink)
label("2 MIN", (-0.649, -0.006, 1.119), 0.017, cream)
label("SILKEN", (1.118, -0.664, 1.045), 0.015, green)
# The handled board combines the onion prep and the halved block at 2:36.
box("Chopping board", (-1.009, -0.222, 0.933), (0.637, 0.431, 0.046), honey, 0.018)
box("Paddle grip", (-1.408, -0.222, 0.932), (0.243, 0.093, 0.043), honey, 0.014)
cyl("Handle recess", (-1.482, -0.222, 0.954), 0.017, 0.003, dark)
for x in (-1.276, -1.262, -0.755, -0.741):
    box("Board inlay", (x, -0.222, 0.956), (0.005, 0.399, 0.002), dark)
ivory = material("FBF0D2", 0, 0.28)
for i in range(2):
    box("Silken tofu", (-1.198 + 0.072 * i, -0.306, 0.996), (0.069, 0.111, 0.080), ivory, 0.005)
for dx, dy in [(0.021, 0.023), (-0.023, -0.011), (0.005, -0.047)]:
    box(
        "Tofu crumb", (-1.061 + dx, -0.307 + dy, 0.961), (0.011, 0.008, 0.01), ivory, 0.002
    ).rotation_euler.z = (dy * 76)
for i in range(4):
    y = -0.347 + i * 0.028
    rod("Spring onion", (-0.997, y, 0.969), (-0.922, y, 0.969), 0.011, "E2E2AC")
    rod(
        "Scallion leaf",
        (-0.924, y, 0.969),
        (-0.777, y + rng.uniform(-0.012, 0.012), 0.973),
        0.011,
        "598541",
    )
for i in range(18):
    lathe(
        "Scallion ring",
        (-1.08 + rng.random() * 0.242, -0.212 + rng.random() * 0.059, 0.956),
        [(0.009, 0), (0.009, 0.007), (0.006, 0.007), (0.006, 0)],
        rng.choice(["78A847", "497731", "C6DB83"]),
        10,
        caps=False,
    )
# Flat kitchen knife by the rear edge of the board.
box("Prep knife grip", (-1.185, -0.075, 0.969), (0.188, 0.038, 0.026), ink, 0.01)
for x in (-1.248, -1.18, -1.117):
    cyl("Rivet", (x, -0.075, 0.982), 0.005, 0.002, steel)
box("Bolster", (-1.087, -0.075, 0.968), (0.018, 0.04, 0.023), steel)
outline = [(0, -0.05), (0.135, -0.049), (0.209, -0.04), (0.294, 0), (0.201, 0.012), (0, 0.012)]
solid(
    "Chef knife",
    (-1.082, -0.07, 0.965),
    [(x, y, z) for z in (-0.002, 0.002) for x, y in outline],
    [tuple(reversed(range(6))), tuple(range(6, 12))]
    + [(i, (i + 1) % 6, (i + 1) % 6 + 6, i + 6) for i in range(6)],
    steel,
    0.0008,
)

pot(1.046, 0.085, 0.91, 0.115, 0.097, cream, "bowl")
for i in range(3):
    ball(
        "Egg",
        (1.046 + 0.053 * cos(i * tau / 3), 0.085 + 0.048 * sin(i * tau / 3), 0.989),
        (0.035, 0.034, 0.048),
        [cream, "DD9D67", white][i],
    )


active = group("07b  Bowl flip • plated fried rice")
# The dish and serving bowl share a profile, as in the 3:33 reveal.
px, py = -1.025, -0.646
rim = material("94603C", 0, 0.34)
ceramic = material("E9DFD3", 0, 0.29)
lathe(
    "Serving plate",
    (px, py, 0.91),
    [
        (0.102, 0),
        (0.106, 0.004),
        (0.106, 0.009),
        (0.15, 0.017),
        (0.18, 0.03),
        (0.182, 0.035),
        (0.178, 0.038),
        (0.146, 0.025),
        (0.117, 0.019),
        (0.095, 0.018),
    ],
    ceramic,
    64,
)


def pottery_rim(x, y, z, r):
    pipe(
        "Toasted rim",
        [(x + r * cos(i * tau / 64), y + r * sin(i * tau / 64), z) for i in range(65)],
        0.0024,
        rim,
    )


pottery_rim(px, py, 0.947, 0.179)
bowl_profile = [
    (0.05, 0),
    (0.053, 0.01),
    (0.061, 0.013),
    (0.093, 0.034),
    (0.113, 0.062),
    (0.126, 0.098),
    (0.128, 0.111),
    (0.122, 0.111),
    (0.119, 0.098),
    (0.106, 0.067),
    (0.088, 0.04),
    (0.058, 0.02),
]
lathe("Celadon mould", (-1.503, -0.523, 0.91), bowl_profile, material("53857A", 0, 0.23), 48)
pottery_rim(-1.503, -0.523, 1.021, 0.125)
# Reverse the mould's interior onto the plate and soften the exposed top.
profile = [(0.121, 0), (0.118, 0.018), (0.105, 0.046), (0.087, 0.072), (0.058, 0.09), (0.001, 0.096)]
lathe("Turned out rice", (px, py, 0.928), profile, "D9A45A", 40)


def dress_rice():
    # Batch the grains and diced ingredients by colour for the GLB.
    from mathutils import Quaternion

    batches = {}
    scatter = random.Random(229)
    for (r0, h0), (r1, h1) in zip(profile, profile[1:]):
        length = ((r0 - r1) ** 2 + (h1 - h0) ** 2) ** 0.5
        count = round(pi * (r0 + r1) * length / 0.000060)
        for i in range(count):
            a = i * 2.39996
            t = (i + scatter.random()) / count
            r = r0 + t * (r1 - r0)
            h = h0 + t * (h1 - h0)
            normal = Vector((cos(a) * (h1 - h0), sin(a) * (h1 - h0), r0 - r1)).normalized()
            center = Vector((r * cos(a), r * sin(a), h)) + normal * scatter.uniform(0.0004, 0.003)
            orient = normal.to_track_quat("Z", "Y") @ Quaternion((0, 0, 1), scatter.random() * pi)
            chunky = scatter.random() < 0.105
            if chunky:
                tint = scatter.choice(["FFF5D7", "FCE8B7", "EEAB31", "638131", "8CA739", "C7461B"])
                size = (0.008, 0.006, 0.006)
            else:
                tint = scatter.choice(["E0AA56", "FFE09A", "F5C678", "F9E4B2", "C78943"])
                size = (0.0064, 0.00265, 0.0028)
            verts, faces = batches.setdefault(tint, ([], []))
            base = len(verts)
            for sign in (-1, 1):
                for x, y in [
                    (-0.67, -0.77),
                    (0.67, -0.77),
                    (1, 0),
                    (0.67, 0.77),
                    (-0.67, 0.77),
                    (-1, 0),
                ]:
                    local = Vector((x * size[0], y * size[1], sign * size[2]))
                    verts.append(center + orient @ local)
            faces.append(tuple(base + j for j in reversed(range(6))))
            faces.append(tuple(base + 6 + j for j in range(6)))
            for j in range(6):
                k = (j + 1) % 6
                faces.append((base + j, base + k, base + k + 6, base + j + 6))
    for tint, (verts, faces) in batches.items():
        solid("Rice and garnish", (px, py, 0.928), verts, faces, tint)


dress_rice()
ball("Dessert spoon", (px - 0.143, py + 0.036, 0.947), (0.024, 0.035, 0.009), steel, 20)
pipe(
    "Spoon neck",
    [(px - 0.143, py + 0.017, 0.947), (px - 0.143, py - 0.054, 0.957), (px - 0.153, py - 0.122, 0.958)],
    0.005,
    steel,
)
ball("Spoon handle", (px - 0.153, py - 0.119, 0.958), (0.011, 0.052, 0.004), steel)

# Enclose the filmed set for the village. Keep each exterior collection removable
# so the original open studio views can still be rendered from the same master.
shell_start = len(groups)
active = group("10  Market Mews • shopfront")
pine, fir, mint, custard = "184844", "28635C", "6FA18C", "F8ECCD"
scarlet, tomato, clay, butter = "BF3425", "EA5134", "B65839", "F8CE7C"
stucco, slate, grout = "F1D9AB", "384957", "89523F"
cx = 0.16
# Foundation and corner piers. The entrance spans -1.24 to .14.
box("Stone base", (cx, -0.90, -0.251), (7.04, 6.62, 0.418), "AB9279", 0.022)
# A pair of high windows on the less visible flank light the cook aisle.
for y, span in [(-3.579, 1.102), (-1.12, 0.48), (1.398, 1.944)]:
    box("Side pier", (-3.29, y, 1.53), (0.16, span, 3.06), stucco)
for y, span in [(-2.194, 1.668), (-0.227, 1.306)]:
    for z, h in [(0.45, 0.90), (2.744, 0.632)]:
        box("Window surround", (-3.29, y, z), (0.16, span, h), stucco)
    box("Side sill", (-3.344, y, 0.899), (0.316, span + 0.11, 0.078), custard)
    for i in range(4):
        box("Side glazing bar", (-3.32, y + span * (i / 3 - 0.5), 1.66), (0.076, 0.044, 1.54), pine)
    for z in [0.938, 1.681, 2.413]:
        box("Side rail", (-3.32, y, z), (0.075, span, 0.047), pine)

box("Interior ceiling", (cx, -0.9, 3.054), (6.86, 6.52, 0.072), custard)
for x in [-3.22, -1.34, 0.24, 3.54]:
    box("Shop pier", (x, -4.164, 1.5), (0.20, 0.199, 3), pine, 0.013)
    for z, w, h in [
        (0.16, 0.257, 0.32),
        (0.35, 0.275, 0.062),
        (2.39, 0.243, 0.096),
        (2.48, 0.285, 0.082),
    ]:
        box("Pier moulding", (x, -4.18, z), (w, w, h), fir, 0.01)
    box("Painted flute", (x, -4.272, 1.36), (0.104, 0.022, 1.854), fir, 0.009)
for left, right, n in [(-3.12, -1.44, 3), (0.34, 3.44, 5)]:
    w = right - left
    x = (right + left) / 2
    box("Panelled stallriser", (x, -4.16, 0.285), (w, 0.16, 0.57), fir)
    for i in range(n):
        u = left + (i + 0.5) * w / n
        box("Recess", (u, -4.254, 0.286), (w / n - 0.054, 0.03, 0.393), pine, 0.015)
        box("Fielded panel", (u, -4.273, 0.286), (w / n - 0.119, 0.03, 0.327), fir, 0.014)
    box("Window ledge", (x, -4.224, 0.574), (w, 0.32, 0.082), custard, 0.016)
    for i in range(n + 1):
        box("Glazing bar", (left + w * i / n, -4.171, 1.54), (0.042, 0.084, 1.91), pine)
    for h in [1.408, 2.08, 2.49]:
        box("Window rail", (x, -4.17, h), (w, 0.09, 0.05 if h < 2 else 0.072), pine)
box("Door transom", (-0.55, -4.19, 2.417), (1.38, 0.15, 0.128), pine)
for i in range(3):
    box("Fanlight bar", (-0.90 + 0.35 * i, -4.18, 2.31), (0.035, 0.082, 0.228), fir)
box("Entrance lintel", (-0.55, -4.18, 2.217), (1.38, 0.161, 0.10), pine)
box("Welcome sill", (-0.55, -4.22, -0.029), (1.39, 0.26, 0.057), honey, 0.009)
# The vermilion door is set open against the inner left jamb.
box("Door kick", (-1.205, -3.465, 0.335), (0.082, 1.30, 0.66), scarlet, 0.014)
for y in (-4.056, -2.874):
    box("Open door stile", (-1.205, y, 1.394), (0.083, 0.118, 1.52), scarlet, 0.009)
for h in (0.682, 2.086):
    box("Open door rail", (-1.205, -3.465, h), (0.09, 1.29, 0.122), scarlet)
for y in (-3.65, -3.28):
    box("Door light", (-1.205, y, 1.39), (0.05, 0.03, 1.31), tomato)
box("Door light", (-1.205, -3.465, 1.431), (0.05, 1.13, 0.032), tomato)
rod("Door handle", (-1.134, -2.88, 0.929), (-1.134, -2.88, 1.183), 0.019, brass)
for z in (0.929, 1.183):
    rod("Handle foot", (-1.183, -2.88, z), (-1.134, -2.88, z), 0.019, brass)
box("Sign fascia", (cx, -4.197, 2.824), (7.065, 0.207, 0.699), pine, 0.018)
for z in (2.543, 3.081):
    box("Pinstripe", (cx, -4.31, z), (6.904, 0.018, 0.023), butter)
box("Cornice", (cx, -4.226, 3.17), (6.998, 0.36, 0.116), fir, 0.016)
title = label("CHILLI JAM  KITCHEN", (cx, -4.32, 2.815), 0.378, custard)
title.data.space_character = 1.08
title.data.extrude = 0.012
for sign in [-1, 1]:
    box("Sign rule", (cx + sign * 2.78, -4.328, 2.813), (0.666, 0.022, 0.02), butter)
    for dx in (-0.45, 0.45):
        box(
            "Gilt diamond", (cx + sign * 2.78 + dx, -4.329, 2.814), (0.084, 0.024, 0.084), butter
        ).rotation_euler.y = (pi / 4)


def awning(left, right, count):
    width = (right - left) / count
    for i in range(count):
        x = left + (i + 0.5) * width
        col = tomato if i % 2 == 0 else custard
        box("Canvas stripe", (x, -4.697, 2.373), (width, 0.948, 0.037), col, 0.004).rotation_euler.x = (
            0.273
        )
        # Extrude a scallop, using an unbroken straight seam at the top.
        edge = (
            [(-width / 2, 0)]
            + [(-width * 0.5 * cos(j * pi / 10), -0.083 - 0.116 * sin(j * pi / 10)) for j in range(11)]
            + [(width / 2, 0)]
        )
        n = len(edge)
        solid(
            "Scalloped valance",
            (x, -5.147, 2.256),
            [(a, b, h) for b in (-0.014, 0.014) for a, h in edge],
            [tuple(range(n)), tuple(reversed(range(n, 2 * n)))]
            + [(j, j + n, (j + 1) % n + n, (j + 1) % n) for j in range(n)],
            col,
            0.003,
        )
    for x in (left + 0.025, right - 0.025):
        rod("Canopy brace", (x, -4.243, 1.944), (x, -5.127, 2.22), 0.014, brass)


awning(-3.26, -1.359, 7)
awning(0.253, 3.593, 13)

active = group("11  Roof • clock and chimney")


def gable(y):
    shell = [(-3.51, 3.041), (3.51, 3.041), (0, 5.30)]
    solid(
        "Gable",
        (cx, y, 0),
        [(x, b, z) for b in (-0.082, 0.082) for x, z in shell],
        [(0, 1, 2), (5, 4, 3), (0, 3, 4, 1), (1, 4, 5, 2), (2, 5, 3, 0)],
        stucco,
    )
    side = 1 if y > 0 else -1
    for i in range(17):
        x = (i - 8) * 0.38
        h = 2.117 - abs(x) * 0.636
        box(
            "Vertical gable board",
            (cx + x, y + side * 0.087, 3.119 + h / 2),
            (0.366, 0.022, h),
            [stucco, "F4DEB8", "F6E3C4"][i % 3],
        )


gable(-4.155)
gable(2.292)
for sign in [-1, 1]:
    # Slate laid in overlapping horizontal courses.
    angle = sign * 0.563
    box(
        "Slate roof", (cx + sign * 1.962, -0.887, 4.088), (4.678, 7.36, 0.154), slate, 0.015
    ).rotation_euler.y = angle
    for i in range(13):
        s = (i + 0.5) * 0.36
        x = cx + sign * (s * cos(angle) + 0.047)
        z = 5.334 - s * sin(abs(angle)) + 0.082
        box(
            "Rolled slate course",
            (x, -0.887, z),
            (0.38, 7.38, 0.061),
            ["485865", "435561", "465466"][i % 3],
            0.011,
        ).rotation_euler.y = (
            angle + 0.038 * sign
        )
    for y in (-4.596, 2.829):
        for h, w, col in [(4.102, 0.208, pine), (4.051, 0.052, mint)]:
            box(
                "Bargeboard",
                (cx + sign * 1.962, y, h),
                (4.745, 0.133 if col == pine else 0.15, w),
                col,
                0.009,
            ).rotation_euler.y = angle
    rod("Rain gutter", (cx + sign * 3.955, -4.56, 2.91), (cx + sign * 3.955, 2.78, 2.91), 0.077, slate)
    pipe(
        "Downpipe",
        [
            (cx + sign * 3.955, 2.525, 2.91),
            (cx + sign * 3.544, 2.525, 2.58),
            (cx + sign * 3.544, 2.525, 0.019),
        ],
        0.052,
        slate,
    )
rod("Ridge", (cx, -4.648, 5.42), (cx, 2.888, 5.42), 0.128, slate, 24)
for y in (-4.65, 2.89):
    ball("Ridge finial", (cx, y, 5.44), (0.095, 0.077, 0.095), brass)
# Five o'clock for five ingredients.
for y, r, col in [(-4.298, 0.51, pine), (-4.345, 0.469, brass), (-4.379, 0.414, custard)]:
    rod("Station clock", (cx, y, 4.021), (cx, y + 0.083, 4.021), r, col, 48)
for i in range(12):
    a = i * tau / 12
    box(
        "Hour", (cx + 0.351 * sin(a), -4.39, 4.021 + 0.351 * cos(a)), (0.023, 0.016, 0.074), pine
    ).rotation_euler.y = a
for a, r in [(0, 0.297), (5 * pi / 6, 0.212)]:
    rod("Clock hand", (cx, -4.412, 4.021), (cx + r * sin(a), -4.412, 4.021 + r * cos(a)), 0.022, pine)
ball("Clock axle", (cx, -4.445, 4.021), (0.051, 0.027, 0.051), tomato)
box("Chimney", (-1.965, 0.64, 4.484), (0.675, 0.735, 1.849), grout)
for j in range(12):
    for k in range(2):
        box(
            "Chimney brick",
            (-2.136 + 0.342 * k, 0.64, 3.831 + j * 0.136),
            (0.336, 0.762, 0.129),
            [clay, "B44F37", "C06B49"][(j + k) % 3],
            0.008,
        )
box("Chimney cap", (-1.965, 0.64, 5.445), (0.83, 0.86, 0.117), custard, 0.016)
for y in (0.467, 0.815):
    lathe(
        "Terracotta flue",
        (-1.965, y, 5.49),
        [(0.147, 0), (0.117, 0.282), (0.15, 0.29), (0.15, 0.36), (0.098, 0.36), (0.09, 0.197)],
        clay,
    )

active = group("12  Terrace • herbs, bistro set and specials")
box("Porch stone", (cx, -4.777, -0.219), (7.18, 1.305, 0.341), "CFAF85", 0.028)
for j in range(2):
    for i in range(11):
        box(
            "Sandstone",
            (cx + (i - 5) * 0.646, -4.462 - 0.645 * j, -0.059),
            (0.638, 0.636, 0.082),
            ["EDD6B5", "F1D6B0", "E4C6A0"][(i + j) % 3],
            0.008,
        )
box("Terrace bed", (4.646, -0.952, -0.267), (2.07, 6.522, 0.427), "B69678")
for i in range(3):
    for j in range(10):
        box(
            "Patio flag",
            (3.961 + 0.686 * i, 1.963 - 0.648 * j, -0.065),
            (0.68, 0.643, 0.071),
            ["F1D6B0", "E6CFB3", "E7C59F"][(i + j) % 3],
            0.012,
        )
for x in (-3.17, 3.485):
    box("Lantern wall bracket", (x, -4.401, 2.02), (0.096, 0.449, 0.075), pine)
    box("Amber glass", (x, -4.607, 1.857), (0.19, 0.19, 0.30), "FFDA81", 0.025)
    for z in (1.71, 2.022):
        box("Lantern cap", (x, -4.607, z), (0.242, 0.242, 0.046), pine, 0.013)
    for a in (-0.092, 0.092):
        for b in (-0.092, 0.092):
            box("Lantern frame", (x + a, -4.607 + b, 1.86), (0.018, 0.018, 0.29), pine)
for x, n in [(-2.28, 4), (1.89, 7)]:
    box("Window box", (x, -4.451, 0.55), (0.366 * n, 0.316, 0.236), fir, 0.02)
    box("Window box rim", (x, -4.451, 0.665), (0.366 * n + 0.038, 0.362, 0.053), mint, 0.01)
    for i in range(n):
        u = x + (i - (n - 1) * 0.5) * 0.36
        herbs(u, -4.445, 0.57, 0.114, dark)
        for j in range(3):
            a = i * 2 + j * 2.1
            tip = (u + 0.108 * sin(a), -4.512 + 0.065 * cos(a), 0.96 + 0.071 * sin(a))
            rod("Bloom stem", (u, -4.45, 0.66), tip, 0.004, fir)
            ball(
                "Geranium", tip, (0.053, 0.044, 0.049), [scarlet, tomato, cream, butter][(i + j) % 4], 8
            )
for x, y, r in [
    (-3.065, -4.957, 0.211),
    (3.317, -4.966, 0.215),
    (3.978, -3.796, 0.241),
    (4.006, 0.181, 0.204),
    (4.165, 2.026, 0.19),
]:
    herbs(x, y, -0.028, r, clay)
    cyl("Pot lip", (x, y, r * 1.34 - 0.028), r * 1.043, 0.048, "D77D4B")
# Red steel café furniture glimpsed through the patio doors.
tx, ty = 4.747, -1.335
cyl("Bistro top", (tx, ty, 0.719), 0.429, 0.047, scarlet, 40)
cyl("Enamel inset", (tx, ty, 0.745), 0.395, 0.009, tomato, 40)
for dx in (-0.201, 0.201):
    for dy in (-0.253, 0.253):
        rod("Folding trestle", (tx + dx, ty + dy, -0.027), (tx - dx, ty - dy, 0.71), 0.018, pine)
pot(tx, ty, 0.749, 0.074, 0.172, white)
for i in range(5):
    a = i * tau / 5
    tip = (tx + 0.081 * cos(a), ty + 0.081 * sin(a), 1.036 + 0.042 * sin(a))
    rod("Cut stem", (tx, ty, 0.865), tip, 0.004, fir)
    ball("Daisy", tip, (0.035, 0.032, 0.03), cream)
for sign in (-1, 1):
    y = ty + 0.746 * sign
    for j in range(5):
        box("Chair slat", (tx, y + 0.081 * (j - 2), 0.415), (0.437, 0.072, 0.029), tomato, 0.008)
    for dx in (-0.184, 0.184):
        for dy in (-0.171, 0.171):
            rod("Folding chair", (tx + dx, y + dy, -0.025), (tx + dx, y - dy, 0.411), 0.013, scarlet)
        rod(
            "Chair back",
            (tx + dx, y + 0.14 * sign, 0.402),
            (tx + dx, y + 0.239 * sign, 0.851),
            0.017,
            scarlet,
        )
    for j in range(2):
        box(
            "Back slat",
            (tx, y + sign * (0.215 + j * 0.022), 0.722 + 0.105 * j),
            (0.435, 0.03, 0.09),
            tomato,
            0.009,
        ).rotation_euler.x = (
            -sign * 0.21
        )
# Hand-lettered board beside the doorway.
bx = 0.651
box("Specials frame", (bx, -5.003, 0.569), (0.733, 0.067, 0.946), oak, 0.017)
box("Blackboard", (bx, -5.041, 0.57), (0.65, 0.019, 0.868), "23403A", 0.009)
for dx in (-0.334, 0.334):
    for dy in (-0.197, 0.197):
        rod("Easel", (bx + dx, -4.837 + dy, -0.015), (bx + dx, -4.993, 1.054), 0.032, honey)
label("TODAY", (bx, -5.056, 0.895), 0.111, butter)
label("Egg fried rice", (bx, -5.056, 0.734), 0.099, cream)
label("+ chilli jam", (bx, -5.056, 0.615), 0.093, "FF8762")
label("5 ingredients", (bx, -5.056, 0.247), 0.072, custard)
ball("Chalk bowl", (bx, -5.058, 0.405), (0.154, 0.004, 0.051), mint)
ball("Chalk rice", (bx, -5.064, 0.455), (0.122, 0.004, 0.039), cream)
for i in (-1, 0, 1):
    pipe(
        "Chalk steam",
        [(bx + i * 0.053 + sin(j * 0.72) * 0.009, -5.068, 0.505 + j * 0.009) for j in range(7)],
        0.003,
        cream,
    )
# Pendant lights visible through the windows.
for x in (-1.19, 0, 1.19):
    rod("Flex", (x, -0.288, 2.25), (x, -0.288, 3.043), 0.008, ink)
    lathe(
        "Pendant shade",
        (x, -0.288, 2.093),
        [(0.183, 0), (0.185, 0.016), (0.068, 0.142), (0.045, 0.2)],
        fir,
        32,
    )
    ball("Opal glass", (x, -0.288, 2.1), (0.098, 0.098, 0.075), custard)
# A tiled chilli medallion and trellised herb garden face the patio.
for x in [-3.296, 3.584]:
    box("Rear post", (x, 2.399, 1.513), (0.165, 0.124, 3.046), fir)
for z in (0.3, 2.843):
    box("Rear moulding", (0.16, 2.417, z), (6.88, 0.087, 0.116), fir)
for i in range(3):
    x = -2.124 + 2.28 * i
    box("Trellis", (x, 2.47, 1.534), (1.484, 0.063, 1.628), dark)
    for j in range(8):
        box("Slatted screen", (x, 2.522, 0.856 + 0.194 * j), (1.452, 0.068, 0.134), oak, 0.009)
    box("Herb bed", (x, 2.664, 0.29), (1.72, 0.53, 0.604), fir, 0.014)
    for j in range(5):
        herbs(x - 0.642 + j * 0.324, 2.67, 0.552, 0.16, clay)
for y in [-3.97, -2.61, 0.562, 2.268]:
    box("Patio pilaster", (3.673, y, 1.46), (0.078, 0.14, 2.941), fir)
box("Patio trim", (3.667, -0.88, 2.85), (0.108, 6.571, 0.119), fir)
for rad, x, col in [(0.545, 3.69, pine), (0.498, 3.735, butter), (0.468, 3.769, fir)]:
    rod("Enamel roundel", (x - 0.057, -3.29, 1.832), (x, -3.29, 1.832), rad, col, 44)
for i in range(13):
    t = i / 12
    ball(
        "Chilli",
        (3.797, -3.48 + 0.115 * t + 0.346 * t * t, 2.026 - 0.478 * t),
        (0.06 * (1 - 0.75 * t), 0.126 - 0.106 * t, 0.104 - 0.08 * t),
        tomato,
    )
pipe("Stem", [(3.812, -3.487, 2.11), (3.812, -3.478, 2.161), (3.812, -3.429, 2.194)], 0.024, "BDCD65")
ball("Leaf", (3.817, -3.359, 2.11), (0.031, 0.097, 0.048), "A7C957").rotation_euler.x = 0.205
exterior = groups[shell_start:]

active = group("08  Studio • review lights and cameras")
scene.world = bpy.data.worlds.new("Daylight")
scene.world.use_nodes = True
bg = scene.world.node_tree.nodes["Background"]
bg.inputs[0].default_value = (0.82, 0.912, 1, 1)
bg.inputs[1].default_value = 0.47
# A bright exterior for the two cameras looking through the glazing.
sky = material("ECF7FF")
surface = sky.node_tree.nodes.get("Principled BSDF")
surface.inputs["Emission Color"].default_value = (0.89, 0.96, 1, 1)
surface.inputs["Emission Strength"].default_value = 2.5
outside = box("Daylight card", (4.4, -1, 1.6), (0.02, 10, 4.3), sky)
outside.visible_shadow = False
outside.visible_diffuse = False
outside.hide_render = True
outside.hide_viewport = True
stage = box("Review floor", (0, 0, -0.269), (900, 900, 0.12), "E5DDCE", 0)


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


area("Window light", (6.3, -0.77, 2.84), (-0.8, 1, 0.93), 98, 2.55, (1, 0.96, 0.86))
area("Warm bounce", (-3.24, -2.36, 5.96), (0, 0.1, 0), 410, 4.7, (1, 0.88, 0.71))
area("Ceramic highlights", (0, 0.72, 2.91), (0, 0.1, 0), 180, 3, (0.87, 0.95, 1))
area("Pendant glow", (0, -0.288, 1.98), (0, -0.288, 0.85), 62, 2.44, (1, 0.78, 0.48))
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


view("exterior", (9.55, -16.62, 7.01), (0.6, -1.32, 2.027), 45, 1680, 1130)
view("entry", (-0.81, -12.396, 1.65), (0.16, -4.03, 2.673), 29, 1600, 1050)
view("layout", (-6.8, -11, 8.6), (0.16, -0.84, 1.42), 47, 1600, 1152, 11.40)
view("side", (-4.20, 1.12, 1.52), (1.445, -0.635, 1.246), 60, 1600, 900)
view("explore", (-0.29, -2.26, 1.65), (-0.025, 0.54, 1.27), 18.7, 1600, 1000)
view("counter", (0.79, -1.59, 1.65), (0.484, -0.242, 1.013), 33, 1440, 960)
view("shelf", (-0.79, 0.845, 1.355), (-0.89, 1.85, 1.189), 31, 1440, 1000)
view("plating", (-1.474, -1.438, 1.777), (-1.072, -0.409, 0.974), 38, 1500, 1000)
view("plan", (0.04, -0.79, 9), (0.04, -0.79, 0), 47, 1480, 1400, 7.98)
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


for x, w, title in [(-2.25, 1.59, "OVEN + LARDER"), (0.476, 1.24, "SINK"), (2.935, 1.05, "PAN RACK")]:
    note(x, 2.087, w, title)
for x, w, title in [(-1.124, 0.822, "PREP"), (0.07, 0.79, "HOB"), (1.1, 1.115, "CHILLI JAM")]:
    note(x, 0.151 if x < 0 else -0.709, w, title, red if x > 1 else ink)
note(0, 0.886, 1.79, "COOK AISLE   1.20 m")
note(-1.025, -1.05, 1.07, "BOWL FLIP")
note(0, -1.61, 1.96, "VISITOR SIDE   1.52 m")
note(3.10, -0.054, 0.758, "FRIDGE")
note(3.03, 1.09, 0.80, "PATIO")
note(1.165, -3.096, 1.12, "DINING")
note(3.008, -1.64, 0.966, "WINDOW")
for x1, x2, y, dimension in [
    (-3.2, 3.52, 2.60, "6.72 m"),
    (-3.2, -1.715, -0.09, "1.49 m"),
    (1.715, 2.711, -0.09, "1.00 m"),
]:
    rule((x1, y), (x2, y))
    for xx in [x1, x2]:
        rule((xx, y - 0.073), (xx, y + 0.073))
    note((x1 + x2) / 2, y, 0.65, dimension)
rule((-3.51, -4.1), (-3.51, 2.24))
for yy in (-4.1, 2.24):
    rule((-3.59, yy), (-3.43, yy))
note(-3.51, -0.93, 0.65, "6.34 m")
notes.hide_render = True
notes.hide_viewport = True
scene.camera = views["exterior"][0]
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
scene.render.resolution_x = 1680
scene.render.resolution_y = 1130
scene.render.resolution_percentage = 100
scene.render.filepath = "//../previews/exterior.png"
scene["stage"] = "Chilli jam • Market Mews • proposed cookshop"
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
    # Restore the open studio for the original interior cameras.
    closed = key in {"exterior", "entry"}
    for collection in exterior:
        collection.hide_render = not closed
    bpy.data.objects["Ceramic highlights"].location.z = 2.91 if closed else 4.97
    bpy.data.objects["Window light"].location = (6.3, -0.77, 2.84) if closed else (4.9, -0.77, 3.15)
    bpy.data.objects["Window light"].data.energy = 98 if closed else 530
    outside.hide_render = key not in {"side", "explore"}
    bpy.data.objects["Pendant glow"].hide_render = not closed
    shelves.hide_render = key == "plan"
    notes.hide_render = key != "plan"
    notes.hide_viewport = key != "plan"
    scene.camera, scene.render.resolution_x, scene.render.resolution_y = views[key]
    scene.render.filepath = str(ROOT / "previews" / (key + ".png"))
    bpy.ops.render.render(write_still=True)
