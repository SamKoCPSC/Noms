"""Build the standalone lamb sauce restaurant study in Blender 4.3."""

from math import cos, sin, pi, tau
from pathlib import Path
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


def bottle(x, y, z, scale=1):
    o = turn(
        "Lamb sauce",
        (x, y, z),
        [
            (0, 0.041),
            (0.009, 0.047),
            (0.139, 0.047),
            (0.161, 0.043),
            (0.183, 0.024),
            (0.215, 0.024),
        ],
        sauce,
        16,
    )
    o.scale = (scale,) * 3
    disc("Paper wrap", (x, y, z + 0.087 * scale), 0.048 * scale, 0.079 * scale, paper, 16)
    disc("Lid", (x, y, z + 0.214 * scale), 0.028 * scale, 0.031 * scale, gold, 16)
    disc(
        "Seal", (x, y - 0.048 * scale, z + 0.088 * scale), 0.021 * scale, 0.003 * scale, red, 12
    ).rotation_euler.x = (pi / 2)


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
sage = material("Olive velvet", "8C8C5B")
leather = material("Jade leather", "235352")
steel = material("Brushed steel", "B3C2C8", 0.65, 0.32)
chrome = material("Trim", "E5ECF0", 0.71, 0.22)
tile = [material("Grigio", "879591"), material("Pearl", "A2A9A5")]
carpet = material("Deep teal", "23414A")
rug = material("Carpet border", "65827C")
blue = material("Sapphire", "17509B", 0.13, 0.24)
red = material("Garnet", "AB202B", 0.13, 0.24)
sauce = material("Glaze", "7A281D", 0.1, 0.24)
glow = material("Lamplight", "FFBE65", 0, 0.4, 3)
opal = material("Milk glass", "FFE7B5", 0, 0.4, 1.8)
amber = material("Rose neon", "FF4531", 0, 0.4, 1.7)
ice = material("Ice neon", "47C2FF", 0, 0.4, 1.7)

active = group("01  Footprint and flooring")
box("Plinth", (0, 0, -0.176), (14.48, 17.68, 0.31), ink, 0.065)
box("Brass edging", (0, 0, -0.069), (14.49, 17.69, 0.028), gold)
box("Carpet", (0, -2.72, -0.011), (14, 7.64, 0.022), carpet, 0)
box("Entry floor", (0, -7.57, -0.011), (14, 2.06, 0.022), stone, 0)
box("Grout", (0, 4.85, -0.024), (14, 7.50, 0.035), ink, 0)
for i in range(20):
    for j in range(11):
        box(
            "Kitchen tile",
            (-6.65 + 0.7 * i, 1.1 + 7.5 * (j + 0.5) / 11, -0.012),
            (0.695, 7.5 / 11 - 0.005, 0.024),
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

shell = active = group("02  Upper walls • hide for cutaway")
for s in [-1, 1]:
    box("Dining wall", (s * 7.09, -3.75, 2.56), (0.18, 9.7, 2.80), coffee)
    box("Entrance wall", (s * 4.27, -8.69, 2.47), (5.8, 0.18, 2.98), coffee)
    for i in range(11):
        y = -8.17 + 0.88 * i
        box("Wall panel", (s * 6.98, y, 2.54), (0.06, 0.83, 2.66), oak, 0.018)
        if i % 2 == 1:
            box("Brass backplate", (s * 6.93, y, 2.34), (0.06, 0.28, 0.95), gold)
            box("Opal sconce", (s * 6.82, y, 2.34), (0.19, 0.19, 0.74), opal, 0.04)
    for z in [1.34, 3.78]:
        box("Wall bead", (s * 6.94, -3.75, z), (0.06, 9.7, 0.038), gold)
box("Over door", (0, -8.68, 3.54), (3, 0.19, 0.84), coffee)
ceiling = active = group("03  Ceiling • hide for cutaway")
box("Coffered lid", (0, 0, 4.05), (14.34, 17.57, 0.18), ink)
for y in [-7.1, -4.9, -2.7, -0.5, 1.7, 3.9, 6.1, 8.3]:
    box("Ceiling rib", (0, y, 3.88), (14, 0.16, 0.17), coffee)
    box("Light slot", (0, y, 3.785), (13.5, 0.042, 0.021), opal, 0)

active = group("04  Check-in and cocktail bar")
box("Host stand", (3.18, -7.02, 0.52), (2.15, 0.68, 1.04), oak, 0.045)
for z in [0.15, 0.94]:
    box("Brass rail", (3.18, -7.37, z), (2.1, 0.028, 0.034), gold)
box("Host stone", (3.18, -7.02, 1.08), (2.26, 0.77, 0.08), stone, 0.025)
box("Sign foot", (3.07, -7.06, 1.145), (0.54, 0.28, 0.05), coffee)
box("Notice board", (3.07, -7.06, 1.53), (0.54, 0.052, 0.74), gold)
box("Notice", (3.07, -7.094, 1.53), (0.502, 0.018, 0.695), paper)
disc("Notice seal", (3.07, -7.122, 1.492), 0.026, 0.007, red, 16).rotation_euler.x = pi / 2
sign("MISSING", (3.07, -7.106, 1.79), 0.094, red)
sign("LAMB SAUCE", (3.07, -7.106, 1.277), 0.065, coffee)
box("Bottle sketch", (3.07, -7.109, 1.493), (0.119, 0.008, 0.197), sauce)
box("Neck sketch", (3.07, -7.109, 1.627), (0.058, 0.008, 0.088), sauce)
box("Wrap sketch", (3.07, -7.116, 1.492), (0.12, 0.008, 0.091), paper)
box("Lid sketch", (3.07, -7.115, 1.68), (0.075, 0.008, 0.037), gold)
disc("Service bell base", (3.88, -7.15, 1.139), 0.103, 0.038, black)
turn(
    "Bell",
    (3.88, -7.15, 1.158),
    [(0, 0.09), (0.059, 0.07), (0.074, 0.02), (0.10, 0.012), (0.11, 0.022)],
    gold,
)
for x, y, w, d in [(-4.84, -6.16, 3.90, 0.62), (-3.2, -6.984, 0.62, 1.028)]:
    box("Bar", (x, y, 0.535), (w, d, 1.07), leather, 0.025)
    box("Bar stone", (x, y, 1.11), (w + 0.065, d + 0.056, 0.08), stone, 0.026)
for i in range(3):
    x = -5.93 + i * 1.07
    disc("Stool foot", (x, -5.51, 0.033), 0.224, 0.066, black)
    disc("Stool stem", (x, -5.51, 0.38), 0.047, 0.72, gold)
    disc("Upholstered stool", (x, -5.51, 0.758), 0.225, 0.108, wood, 32, 0.022)
for i in range(4):
    bottle(-6.31 + 0.17 * i, -6.15, 1.15)

active = group("05  Dining salon")
for s in [-1, 1]:
    box("Banquette plinth", (6.53 * s, -2.17, 0.174), (0.85, 5.35, 0.348), coffee)
    for i in range(8):
        y = -4.51 + i * 0.67
        box("Bench seat", (6.53 * s, y, 0.418), (0.84, 0.661, 0.147), leather, 0.049)
        box("Bench back", (6.85 * s, y, 0.856), (0.193, 0.661, 0.835), leather, 0.06)
    for y in [-3.48, -0.91]:
        x = s * 5.68
        disc("Bistro column", (x, y, 0.368), 0.067, 0.736, gold)
        box("Booth table", (x, y, 0.754), (0.79, 1.19, 0.055), stone, 0.027)
        bottle(x, y, 0.782)
    for y in [-3.74, -0.82]:
        x = 2.935 * s
        disc("Table base", (x, y, 0.03), 0.41, 0.06, black)
        disc("Pedestal", (x, y, 0.385), 0.096, 0.71, gold)
        turn(
            "Table linen",
            (x, y, 0),
            [(0.114, 0.865), (0.692, 0.802), (0.757, 0.807), (0.77, 0.788)],
            linen,
            48,
        )
        bottle(x, y, 0.77, 1.08)
        for j in range(4):
            a = j * pi / 2 + pi / 4
            u, v = cos(a), sin(a)
            for r, h, z, m in [(0.162, 0.012, 0.777, red), (0.14, 0.012, 0.789, porcelain)]:
                disc("Place setting", (x + 0.565 * u, y + 0.565 * v, z), r, h, m, 32)
            box(
                "Napkin",
                (x + 0.565 * u, y + 0.565 * v, 0.807),
                (0.17, 0.072, 0.025),
                linen,
                0.009,
                a,
            )
            X, Y = x + 1.003 * u, y + 1.003 * v
            box("Dining chair", (X, Y, 0.453), (0.453, 0.448, 0.109), sage, 0.034, a)
            box(
                "Chair back",
                (X + 0.196 * u, Y + 0.196 * v, 0.744),
                (0.09, 0.47, 0.587),
                sage,
                0.027,
                a,
            )
            for l in (-0.169, 0.169):
                for k in (-0.164, 0.164):
                    box(
                        "Taper leg",
                        (X + l * u - k * v, Y + l * v + k * u, 0.207),
                        (0.04, 0.04, 0.414),
                        coffee,
                        0.005,
                        a,
                    )

active = group("06  Pass and shared kitchen")
box("Spine", (0, 4.46, 1.92), (0.19, 4.96, 3.84), ink)
box("Chef's pass", (0, 1.27, 0.51), (3.28, 0.99, 1.02), coffee, 0.06)
box("Pass stone", (0, 1.27, 1.054), (3.39, 1.05, 0.076), stone, 0.029)
box("Central pier", (0, 1.96, 1.98), (1.48, 0.45, 3.96), ink, 0.034)
box("Chef's back counter", (0, 1.998, 0.50), (2.85, 0.45, 1), steel)
for s in [-1, 1]:
    box("Pass fluting", (s * 0.8, 0.749, 0.552), (1.53, 0.042, 0.802), amber if s < 0 else ice)
    for i in range(12):
        box(
            "Bronze flute",
            (s * (0.106 + i * 0.126), 0.718, 0.553),
            (0.038, 0.038, 0.84),
            gold,
            0.005,
        )
    box("Pier trim", (s * 0.671, 1.725, 2.0), (0.026, 0.035, 3.85), gold)
# The one empty spot. The ring and order slip mark a missing bottle.
disc("Bottle ring", (0.34, 1.19, 1.093), 0.061, 0.002, oak, 32)
disc("Empty spot", (0.34, 1.19, 1.094), 0.053, 0.002, stone, 32)
box("Order ticket", (0.59, 1.172, 1.094), (0.165, 0.248, 0.003), paper, 0, -0.16)
ticket = sign("LAMB", (0.59, 1.172, 1.096), 0.047, ink, -0.16)
ticket.rotation_euler.x = 0
# Original flame silhouette in hammered brass.
for x, h, tilt in [(-0.226, 0.49, 0.074), (0, 0.819, -0.131), (0.226, 0.585, 0.096)]:
    turn(
        "Flame", (x, 1.686, 2.04), [(0, 0.047), (0.13, 0.106), (0.28, 0.094), (h, 0.004)], glow, 12
    ).rotation_euler.y = tilt
box("Crest", (0, 1.676, 1.974), (0.715, 0.058, 0.033), gold)
sign("SERVICE", (0, 1.704, 1.794), 0.145, paper)
canopy = active = group("11  Overhead pass • hide for cutaway")
box("Pass lintel", (0, 1.348, 3.36), (13.99, 0.402, 0.455), ink)
box("Lintel trim", (0, 1.131, 3.158), (14, 0.044, 0.033), gold)
for s, team, accent, light in [(-1, "Red", red, amber), (1, "Blue", blue, ice)]:
    active = group(("07  " if s < 0 else "08  ") + team + " kitchen")
    box("Side wall", (7.09 * s, 4.85, 1.98), (0.18, 7.5, 3.96), ink)
    line_section = active
    active = canopy
    box("Team frieze", (s * 3.48, 1.128, 3.407), (6.867, 0.044, 0.29), accent)
    box("Team light", (s * 3.48, 1.096, 3.279), (6.867, 0.032, 0.031), light)
    for i in range(12):
        box("Frieze bar", (s * (0.55 + i * 0.535), 1.093, 3.418), (0.02, 0.025, 0.29), gold, 0)
    active = line_section
    # Low counter ends leave a 1.59 m circulation lane on each side.
    box("Pickup", (s * 3.504, 1.3, 0.45), (3.728, 0.85, 0.90), oak, 0.025)
    box("Pickup stone", (s * 3.551, 1.30, 0.935), (3.71, 0.927, 0.07), stone, 0.021)
    box("Counter stripe", (s * 3.52, 0.857, 0.765), (3.68, 0.043, 0.117), accent)
    for k in range(2):
        x = s * (2.59 + k * 1.35)
        active = canopy
        disc("Heat lamp stem", (x, 1.37, 2.545), 0.017, 1.29, gold, 12)
        turn(
            "Heat lamp",
            (x, 1.37, 1.671),
            [(0, 0.191), (0.086, 0.151), (0.182, 0.077), (0.249, 0.056)],
            gold,
        )
        disc("Warm bulb", (x, 1.37, 1.671), 0.171, 0.016, opal)
        active = line_section
        for i in range(4):
            disc("Plate", (x, 1.38, 0.982 + i * 0.022), 0.151, 0.019, porcelain, 28, 0.005)
    for j in range(3):
        bottle(s * (4.766 + j * 0.165), 1.324, 0.97)
    # Tiled back wall with two openings to the stores.
    for a, b in [(0.095, 4.06), (5.52, 7)]:
        box("Pantry partition", (s * (a + b) / 2, 5.965, 1.98), (b - a, 0.152, 3.96), accent, 0)
    box("Pantry lintel", (s * 4.79, 5.965, 3.215), (1.46, 0.152, 1.49), accent, 0)
    sign("WALK-IN" if s > 0 else "DRY STORE", (s * 4.79, 5.875, 2.704), 0.16, paper)
    for x in [4.06, 5.52]:
        box("Door casing", (s * x, 5.867, 1.24), (0.084, 0.098, 2.48), steel)
    box("Door head", (s * 4.79, 5.872, 2.47), (1.54, 0.082, 0.09), steel)
    # Large tile joints give scale to the blockout.
    for j in range(9):
        z = 1.03 + j * 0.287
        for x, w in [(2.08, 3.932), (6.254, 1.456)]:
            box("Tile reveal", (s * x, 5.883, z), (w, 0.009, 0.012), ink, 0)
    for j in range(10):
        box("Tile reveal", (s * (0.27 + j * 0.393), 5.882, 2.19), (0.012, 0.009, 2.315), ink, 0)
    for x, w in [(2.03, 3.7), (6.27, 1.28)]:
        box("Prep cabinet", (s * x, 5.498, 0.432), (w, 0.73, 0.864), steel)
        box("Prep bench", (s * x, 5.498, 0.886), (w + 0.061, 0.82, 0.056), chrome)
    for x in [0.49, 6.59]:
        box("Refrigerated drawers", (s * x, 3.72, 0.448), (0.756, 2.78, 0.875), steel)
        box("Counter", (s * x, 3.72, 0.909), (0.831, 2.80, 0.055), chrome)
    x = s * 3.38
    box("Range plinth", (x, 3.47, 0.433), (2.524, 1.19, 0.854), steel, 0.033)
    box("Range top", (x, 3.47, 0.896), (2.56, 1.246, 0.077), chrome)
    for q in [-0.58, 0.58]:
        box("Oven door", (x + q, 2.857, 0.423), (1.053, 0.045, 0.546), black)
        box("Oven handle", (x + q, 2.793, 0.655), (0.918, 0.062, 0.036), chrome)
        for i in range(3):
            u = x + q + (i - 1) * 0.32
            disc("Dial", (u, 2.83, 0.794), 0.048, 0.085, ink, 16).rotation_euler.x = pi / 2
        for v in [3.22, 3.72]:
            for u in [x + q - 0.242, x + q + 0.242]:
                box("Grate", (u, v, 0.949), (0.428, 0.436, 0.032), ink)
                disc("Burner", (u, v, 0.973), 0.136, 0.033, steel, 20)
                disc("Gas cap", (u, v, 0.991), 0.096, 0.015, black, 16)
    for k in [-0.62, 0.62]:
        turn(
            "Pot",
            (x + k, 3.714, 0.998),
            [(0, 0.145), (0.024, 0.176), (0.222, 0.176), (0.222, 0.161), (0.024, 0.161)],
            chrome,
        )
        for dx in [-0.19, 0.19]:
            box("Handle", (x + k + dx, 3.714, 1.174), (0.089, 0.048, 0.035), black)
    for j in range(5):
        bottle(s * (1.76 + 0.23 * j), 5.453, 0.914)
    for i in range(3):
        box(
            "Garnish tray",
            (s * 0.478, 3.055 + 0.421 * i, 0.97),
            (0.549, 0.304, 0.066),
            black,
            0.021,
        )
    for j in range(3):
        bottle(s * 6.59, 3.55 + j * 0.19, 0.936)

rig = active = group("09  Extraction • hide to see cooktops")
for s in [-1, 1]:
    x = 3.38 * s
    profile(
        "Extractor",
        (x, 3.47, 2.25),
        [
            (0, rect(2.91, 1.603)),
            (0.24, rect(2.91, 1.603)),
            (0.59, rect(1.68, 0.914)),
            (1.7, rect(1.68, 0.914)),
        ],
        4,
        steel,
        0.022,
    )
    box("Vent grille", (x, 3.47, 2.242), (2.752, 1.479, 0.028), black)
    for i in range(12):
        box("Baffle", (x - 1.255 + i * 0.228, 3.47, 2.22), (0.104, 1.369, 0.039), chrome)
    box("Range light", (x, 2.679, 2.249), (2.72, 0.028, 0.048), opal)

active = group("10  Dry store and walk-in")
box("Rear wall", (0, 8.69, 1.98), (14.3, 0.18, 3.96), ink)
box("Partition", (0, 7.34, 1.98), (0.19, 2.52, 3.96), steel)
for s in [-1, 1]:
    box("Cold lining", (s * 3.5, 8.56, 1.98), (6.81, 0.067, 3.96), steel if s > 0 else oak)
    for i in range(5):
        box("Shelf post", (s * (0.32 + 1.59 * i), 8.017, 1.34), (0.062, 0.063, 2.68), steel)
    for j in range(5):
        z = 0.25 + j * 0.473
        box("Shelving", (s * 3.5, 8.282, z), (6.39, 0.51, 0.056), steel if s > 0 else wood)
        if s > 0:
            for i in range(32):
                bottle(0.507 + i * 0.193, 8.195, z + 0.028, 1.46)
        else:
            for i in range(8):
                box(
                    "Stock carton",
                    (-0.76 - i * 0.783, 8.257, z + 0.201),
                    (0.646, 0.411, 0.346),
                    wood if (i + j) % 3 else stone,
                    0.014,
                )
    box("Shelf light", (s * 3.5, 8.028, 2.687), (6.36, 0.157, 0.06), opal)

model_groups = list(groups)
active = group("12  Review cameras and lighting")
scene.world = bpy.data.worlds.new("Studio")
scene.world.use_nodes = True
bg = scene.world.node_tree.nodes.get("Background")
bg.inputs[0].default_value = (0.72, 0.82, 1, 1)
bg.inputs[1].default_value = 0.44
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
    aim(lamp, target)
    return lamp


studio = [
    area("Key", (-6, -7, 14), (0, 0, 0), 2370, 10),
    area("Sky", (9, 3, 13), (0, 0, 1.2), 1460, 10, (0.73, 0.83, 1)),
]
for s in [-1, 1]:
    for y in [-6.2, -2.45, 0.18]:
        area("Dining", (s * 3.2, y, 3.74), (s * 3.2, y, 0), 166, 3.2)
    area("Line", (s * 4.73, 4.7, 3.68), (s * 3, 4, 0.75), 238, 2.42, (0.91, 0.96, 1))
    area("Pass", (s * 2.9, 1.92, 3.01), (s * 3, 1, 0.69), 145, 2.7)
    area("Cooktop", (s * 3.38, 3.42, 2.17), (s * 3.38, 3.42, 0.6), 62, 1.57, (0.9, 0.94, 1))
    area("Store", (s * 3.52, 6.8, 3.54), (s * 3.5, 8.32, 1.14), 290, 2.66, (0.76, 0.88, 1))
area("Welcome", (0, -7.13, 3.5), (3.12, -7, 1.32), 140, 2.51)
area("At the pass", (0, -0.19, 3.56), (0, 1.98, 1.47), 170, 2.56)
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


view("layout", (8.2, -29, 34), (0, 0.05, 0.97), 42, 1490, 1470, 22.6)
view("plan", (0, 0, 33), (0, 0, 0), 42, 1170, 1390, 19.4)
view("dining", (0, -7.74, 1.65), (0, 1.46, 1.38), 20, 1560, 900)
view("pass", (-1.79, -0.76, 1.65), (0.74, 2.45, 1.39), 23, 1540, 930)
view("ticket", (-0.21, 0.21, 1.65), (0.37, 1.25, 1.093), 43, 1016, 680)
view("walk-in", (4.82, 5.14, 1.65), (4.13, 8.31, 1.37), 20, 1232, 770)
view("notice", (2.49, -8.41, 1.65), (3.04, -7.04, 1.52), 34, 1232, 770)


def select_view(name):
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
scene.render.image_settings.file_format = "PNG"
scene.cycles.samples = 5
scene.cycles.use_denoising = "no-denoise" not in args
scene.cycles.max_bounces = 3
scene.cycles.diffuse_bounces = 2
scene.cycles.use_adaptive_sampling = True
scene.cycles.sample_clamp_indirect = 4
scene.view_settings.view_transform = "AgX"
scene.view_settings.look = "AgX - Medium High Contrast"
scene["study"] = "Original Explore layout • 14 × 17.2 m inside • entry at Y −8.6"
scene["cutaway"] = (
    "Show groups 02, 03, 09 and 11 for interior views. The review group is excluded from GLB."
)
scene["walk"] = (
    "1.65 m eyes. From centre aisle, turn around the right end of the pass toward the walk-in."
)
select_view("layout")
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
    scene.render.resolution_percentage = 52
    scene.cycles.samples = 3
render_samples = scene.cycles.samples
for name in args or ["layout", "dining", "plan", "walk-in"]:
    if name in views:
        select_view(name)
        scene.cycles.samples = render_samples
        if name == "plan" and "draft" not in args:
            scene.cycles.samples = 3
        scene.render.filepath = str(root / "previews" / (name + ".png"))
        bpy.ops.render.render(write_still=True)
if "export" in args:
    select_view("layout")
    bpy.ops.object.select_all(action="DESELECT")
    for section in model_groups:
        if section.hide_viewport:
            continue
        for o in section.objects:
            o.select_set(True)
    bpy.context.view_layer.objects.active = model_groups[0].objects[0]
    bpy.ops.export_scene.gltf(
        filepath=str(root / "models/lamb-sauce.glb"),
        use_selection=True,
        export_apply=True,
        export_animations=False,
    )
