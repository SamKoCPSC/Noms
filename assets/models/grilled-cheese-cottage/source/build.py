"""Build the metric Explore-mode cottage study with Blender 4.3 in background mode."""

from pathlib import Path
from runpy import run_path
from math import sin, cos, pi, radians
import bpy
import bmesh
import numpy as np
from mathutils import Vector

OUT = Path(__file__).resolve().parents[1]
bpy.ops.wm.read_factory_settings(use_empty=True)
scene = bpy.context.scene
scene.unit_settings.system = "METRIC"
scene.world = bpy.data.worlds.new("Overcast daylight")
scene.world.use_nodes = True
scene.world.node_tree.nodes["Background"].inputs[1].default_value = 0.55
# A blue backdrop for the garden views while retaining the neutral skylight indoors.
nodes = scene.world.node_tree.nodes
links = scene.world.node_tree.links
rays = nodes.new("ShaderNodeLightPath")
sky = nodes.new("ShaderNodeMixRGB")
sky.inputs[1].default_value = (0.77, 0.85, 1, 1)
sky.inputs[2].default_value = (0.54, 1.41, 2.25, 1)
links.new(rays.outputs["Is Camera Ray"], sky.inputs[0])
links.new(sky.outputs[0], nodes["Background"].inputs[0])


def collection(name):
    c = bpy.data.collections.new(name)
    scene.collection.children.link(c)
    return c


shell = collection("01 • Cottage shell")
kitchen = collection("02 • Kitchen")
props = collection("03 • Counter and sideboard")
living = collection("04 • Living room")
ceiling = collection("05 • Ceiling • hide for overhead inspection")
garden = collection("06 • Window view • render dressing")
studio = collection("07 • Review cameras and lighting")
back_entry = collection("08 • Back entrance")
prep = collection("09 • Peninsula prep and serving")
exterior = collection("10 • Cottage exterior")
roof = collection("11 • Roof • hide for overhead inspection")
active = shell


def material(name, color):
    m = bpy.data.materials.new(name)
    # Convert authored sRGB swatches into Blender linear RGB.
    s = [int(color[i : i + 2], 16) / 255 for i in (0, 2, 4)]
    m.diffuse_color = (
        *[(v / 12.92 if v <= 0.04045 else ((v + 0.055) / 1.055) ** 2.4) for v in s],
        1,
    )
    return m


palette = {
    k: material(k, c)
    for k, c in {
        "brushed alloy": "c7cfce",
        "brass": "d6ac55",
        "shallot": "9d4856",
        "rose skin": "ca7772",
        "navy canvas": "253344",
        "smoked glass": "21282d",
        "hammered copper": "ba7956",
        "clear glass": "e4efed",
        "window glass": "a6cfdd",
        "butter": "f3d46f",
        "pepper skin": "b62523",
        "butter plaster": "e9d59f",
        "warm white": "f4efe1",
        "cream enamel": "eee9db",
        "tile joint": "a87862",
        "clay A": "b46e50",
        "clay B": "c08060",
        "clay C": "b97455",
        "oak top": "c69b68",
        "board": "d7b382",
        "end grain": "aa7a4f",
        "timber": "906746",
        "olive glaze": "829578",
        "garden green": "386451",
        "ink": "323735",
        "iron": "3c4040",
        "pewter": "99a5a1",
        "basin shadow": "637874",
        "sandstone": "dbc498",
        "sooted brick": "4a413b",
        "hearthstone": "a89785",
        "embers": "cc6330",
        "flame": "ffc06a",
        "red": "c9513f",
        "gold": "ebb24d",
        "leaf": "657c52",
        "sage": "98af83",
        "forest": "486950",
        "blue cloth": "496b80",
        "paper": "e7d8b8",
        "crust": "aa693d",
        "Romano": "f4ecce",
        "Asiago": "e6ba68",
        "chili-coated cabbage": "b63d20",
        "kimchi leaf": "e46a30",
        "kimchi rib": "f2aa60",
        "kimchi brine": "a84020",
        "celadon": "799d91",
        "limestone": "cbb38d",
        "honey stone": "d0b68e",
        "arch joint": "887867",
        "firebrick": "6b5146",
        "scorched brick": "473b36",
        "slate": "86786a",
        "charcoal": "302b28",
        "ash": "70645a",
        "ember seam": "f87628",
        "flame core": "ffd477",
        "iron edge": "535252",
        "fresh crumb": "eac993",
        "toasted crumb": "d69a50",
    }.items()
}


for name, metallic, roughness, alpha in [
    ("brass", 0.72, 0.26, 1),
    ("smoked glass", 0.18, 0.14, 1),
    ("brushed alloy", 0.73, 0.29, 1),
    ("hammered copper", 0.68, 0.32, 1),
    ("clear glass", 0.05, 0.12, 0.27),
    ("window glass", 0.12, 0.16, 0.085),
    ("pepper skin", 0, 0.25, 1),
]:
    mat = palette[name]
    mat.use_nodes = True
    shader = mat.node_tree.nodes.get("Principled BSDF")
    shader.inputs["Base Color"].default_value = mat.diffuse_color
    shader.inputs["Metallic"].default_value = metallic
    shader.inputs["Roughness"].default_value = roughness
    shader.inputs["Alpha"].default_value = alpha


def finish(obj, name, mat, bevel=0):
    obj.name = name
    for c in list(obj.users_collection):
        c.objects.unlink(obj)
    active.objects.link(obj)
    obj.data.materials.append(palette[mat])
    if bevel:
        mod = obj.modifiers.new("Rounded edges", "BEVEL")
        mod.width = bevel
        mod.segments = 2
        obj.modifiers.new("Face normals", "WEIGHTED_NORMAL")
    return obj


def box(name, loc, size, mat, bevel=0.009):
    bpy.ops.mesh.primitive_cube_add(size=1, location=loc)
    ob = bpy.context.object
    for vert in ob.data.vertices:
        for i in range(3):
            vert.co[i] *= size[i]
    return finish(ob, name, mat, bevel)


def cyl(name, loc, r, depth, mat, vertices=24):
    bpy.ops.mesh.primitive_cylinder_add(vertices=vertices, radius=r, depth=depth, location=loc)
    return finish(bpy.context.object, name, mat, 0.003)


def rod(name, p, q, r, mat):
    a, b = Vector(p), Vector(q)
    o = cyl(name, (a + b) / 2, r, (b - a).length, mat, 12)
    o.rotation_euler = (b - a).to_track_quat("Z", "Y").to_euler()
    return o


def profile(name, loc, rings, mat, n=32):
    verts = [
        (r * cos(i * 2 * pi / n), r * sin(i * 2 * pi / n), z) for z, r in rings for i in range(n)
    ]
    faces = [
        (j * n + i, j * n + (i + 1) % n, (j + 1) * n + (i + 1) % n, (j + 1) * n + i)
        for j in range(len(rings) - 1)
        for i in range(n)
    ]
    mesh = bpy.data.meshes.new(name)
    mesh.from_pydata(verts, [], faces)
    mesh.update()
    o = bpy.data.objects.new(name, mesh)
    o.location = loc
    return finish(o, name, mat)


def oval(name, loc, radii, mat, sub=2):
    bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=sub, radius=1, location=loc)
    o = bpy.context.object
    o.scale = radii
    return finish(o, name, mat)


def wall(name, along, fixed, start, end, low=0, high=2.75):
    middle = (start + end) / 2
    z = (low + high) / 2
    xy = (middle, fixed) if along == "X" else (fixed, middle)
    wh = (end - start, 0.14) if along == "X" else (0.14, end - start)
    return box(name, (*xy, z), (*wh, high - low), "butter plaster", 0.004)


def opening(name, along, fixed, start, end, lo, hi, sill, head, window=False):
    wall(name + " • left", along, fixed, start, lo)
    wall(name + " • right", along, fixed, hi, end)
    if sill:
        wall(name + " • apron", along, fixed, lo, hi, 0, sill)
    wall(name + " • header", along, fixed, lo, hi, head, 2.75)

    def trim(label, u, z, length, h, deep=0.185):
        xy = (u, fixed) if along == "X" else (fixed, u)
        size = (length, deep, h) if along == "X" else (deep, length, h)
        box(name + " • " + label, (*xy, z), size, "warm white", 0.004)

    # Butt the jambs against the lintel to avoid coplanar faces.
    jamb_top = head - 0.075 / 2
    for u in (lo, hi):
        trim("jamb", u, (jamb_top + sill) / 2, 0.065, jamb_top - sill)
    mid = (hi + lo) / 2
    trim("lintel", mid, head, hi - lo + 0.085, 0.075)
    if window:
        trim("sill", mid, sill, hi - lo + 0.16, 0.07, 0.29)
        center = (mid, fixed) if along == "X" else (fixed, mid)
        size = (hi - lo, 0.003) if along == "X" else (0.003, hi - lo)
        box(
            name + " • glazing",
            (*center, (head + sill) / 2),
            (*size, head - sill),
            "window glass",
            0,
        )
        for f in (1 / 3, 2 / 3):
            trim("mullion", lo + f * (hi - lo), (head + sill) / 2, 0.037, head - sill, 0.085)


# +Y is the rear window wall; the entry camera faces +Y.
box("Kitchen slab", (2.5, 2.75, -0.10), (5.14, 5.64, 0.18), "tile joint")
for j in range(11):
    for i in range(10):
        box(
            "Terracotta paver",
            (i * 0.5 + 0.25, j * 0.5 + 0.25, -0.012),
            (0.495, 0.495, 0.024),
            ("clay A", "clay B", "clay C")[(i * 7 + j * 3 + i * j) % 3],
            0.001,
        )
box("Living room slab", (2.5, -1.9, -0.105), (5.14, 3.8, 0.18), "timber")
for lane in range(19):
    # Offset the end joints on adjacent rows of oak flooring.
    joint = 1.65 + (lane % 3) * 0.85
    for start, end in ((0, joint), (joint, 5)):
        box(
            "Oak floorboard",
            ((start + end) / 2, -3.8 + (lane + 0.5) * 0.20, -0.012),
            (end - start - 0.004, 0.197, 0.024),
            "oak top",
            0.001,
        )
opening("Street window", "X", -3.8, 0, 2.02, 0.60, 1.648, 0.94, 2.22, True)
opening("Entrance", "X", -3.8, 2.02, 5, 2.28, 3.60, 0, 2.22)
opening("Back entrance", "Y", 0, -3.8, 5.5, 3.20, 4.32, 0, 2.18)
opening("Living room window", "Y", 5, -3.8, 0, -2.98, -0.95, 0.98, 2.25, True)
opening("Garden window", "X", 5.50, 0, 5, 1.18, 4.57, 1.09, 2.40, True)
opening("Side window", "Y", 5, 0, 5.50, 1.35, 4.91, 1.08, 2.40, True)
active = ceiling
box("Cottage ceiling", (2.5, 0.85, 2.80), (5.14, 9.44, 0.10), "warm white")

active = back_entry
# Build the leaf in its closed position along +Y and pivot it outside.
# The glazed upper half lets the garden show through from either approach.
hinge = bpy.data.objects.new("Back door • hinge axis", None)
back_entry.objects.link(hinge)
for y in (0.058, 0.984):
    box("Back door • stile", (0, y, 1.068), (0.052, 0.116, 2.108), "garden green", 0.005)
for z, h in ((0.096, 0.164), (0.954, 0.148), (2.063, 0.118)):
    box("Back door • rail", (0, 0.521, z), (0.052, 0.815, h), "garden green", 0.005)
box("Back door • lower panel", (0, 0.521, 0.529), (0.032, 0.814, 0.707), "garden green")
box("Back door • window", (0, 0.521, 1.516), (0.005, 0.815, 0.980), "clear glass", 0.001)
box("Back door • muntin", (0, 0.521, 1.516), (0.032, 0.035, 0.980), "garden green", 0.003)
for z in (1.353, 1.679):
    box("Back door • glazing bar", (0, 0.521, z), (0.035, 0.816, 0.033), "garden green", 0.003)
for side in (-1, 1):
    for z in (0.212, 0.845):
        box(
            "Back door • panel rail",
            (side * 0.021, 0.521, z),
            (0.016, 0.747, 0.032),
            "garden green",
            0.004,
        )
    for y in (0.159, 0.883):
        box(
            "Back door • panel trim",
            (side * 0.021, y, 0.528),
            (0.016, 0.033, 0.638),
            "garden green",
            0.004,
        )
    box("Back door • lock plate", (side * 0.03, 0.98, 0.958), (0.009, 0.056, 0.18), "brass", 0.004)
    rod(
        "Back door • lever stem",
        (side * 0.033, 0.98, 0.99),
        (side * 0.081, 0.98, 0.99),
        0.015,
        "brass",
    )
    rod("Back door • lever", (side * 0.08, 0.981, 0.99), (side * 0.08, 0.86, 0.99), 0.013, "brass")
    rod(
        "Back door • keyhole",
        (side * 0.034, 0.98, 0.917),
        (side * 0.036, 0.98, 0.917),
        0.008,
        "iron",
    )
for item in back_entry.objects:
    if item != hinge:
        item.parent = hinge
hinge.location = (-0.097, 3.237, 0)
hinge.rotation_euler.z = pi / 2
for z in (0.22, 1.04, 1.921):
    cyl("Back door • hinge barrel", hinge.location + Vector((0, 0, z)), 0.014, 0.122, "brass")
box("Back door • sill", (-0.044, 3.76, -0.005), (0.109, 1.06, 0.020), "oak top", 0.004)

# A flush landing gives the open door clearance above the flags. One shallow
# tread bridges the landing and the lower ground of the existing garden.
box("Landing • stone base", (-0.91, 3.76, -0.118), (1.68, 2.08, 0.144), "slate")
for row in range(4):
    for col in range(3):
        mat = ("sandstone", "limestone", "honey stone")[(col + row * 2) % 3]
        box(
            "Landing • flagstone",
            (-0.35 - 0.56 * col, 2.98 + 0.52 * row, -0.026),
            (0.554, 0.514, 0.052),
            mat,
            0.006,
        )
box("Garden step", (-1.962, 3.76, -0.143), (0.424, 1.448, 0.098), "limestone", 0.01)
# Keep the ribs below the 14 mm clearance under the swinging door.
box("Coir mat", (-0.474, 3.76, 0.004), (0.528, 0.808, 0.008), "end grain", 0.003)
for i in range(19):
    x = -0.708 + 0.026 * i
    box(
        "Coir mat • woven rib",
        (x, 3.76, 0.009),
        (0.017, 0.77, 0.005),
        "forest" if i in (1, 2, 16, 17) else "oak top",
        0.002,
    )

# Shielded porch lantern beside the latch.
box("Back light • wall plate", (-0.084, 4.552, 1.795), (0.028, 0.121, 0.266), "ink", 0.014)
rod("Back light • arm", (-0.088, 4.552, 1.891), (-0.266, 4.552, 1.891), 0.015, "iron")
profile(
    "Back light • shade",
    (-0.266, 4.552, 1.766),
    [(0, 0.118), (0.012, 0.12), (0.086, 0.047), (0.126, 0.026), (0.132, 0)],
    "garden green",
)
profile(
    "Back light • frosted glass",
    (-0.266, 4.552, 1.639),
    [(0, 0), (0.008, 0.042), (0.025, 0.052), (0.133, 0.052), (0.14, 0)],
    "warm white",
)
cyl("Back light • rim", (-0.266, 4.552, 1.65), 0.054, 0.014, "brass")

for x, y, r in [(-0.382, 4.536, 0.18), (-0.738, 4.587, 0.126)]:
    h = r * 1.58
    profile(
        "Landing • terracotta pot",
        (x, y, 0),
        [
            (0, 0),
            (0, 0.64 * r),
            (0.8 * h, 0.91 * r),
            (0.81 * h, r),
            (h, r),
            (h, 0.91 * r),
            (0.89 * h, 0.88 * r),
        ],
        "clay A",
    )
    cyl("Landing • potting soil", (x, y, 0.894 * h), 0.887 * r, 0.012, "firebrick")
    for i in range(13):
        angle = i * 2.4
        spread = r * (0.48 + 0.31 * (i % 3))
        leaf = oval(
            "Landing • foliage",
            (x + spread * cos(angle), y + spread * sin(angle), h * (1.26 + 0.14 * (i % 4))),
            (0.22 * r, 0.36 * r, 0.89 * r),
            ("leaf", "forest", "sage")[i % 3],
            1,
        )
        leaf.rotation_euler = (0, 0.42 + 0.33 * (i % 3), angle)
    for i in range(5):
        a = i * 2.4
        tip = (x + r * 0.68 * cos(a), y + r * 0.68 * sin(a), h * (1.96 + 0.19 * (i % 3)))
        rod("Landing • flower stem", (x, y, h * 0.9), tip, 0.004, "forest")
        oval(
            "Landing • blossom", tip, (0.034, 0.033, 0.029), "red" if r > 0.15 else "warm white", 2
        )


active = kitchen


# The peninsula, window return and wash counter share a single oak surface.
# Counterclockwise outline looking down. The opening on the left is the cook's aisle.
counter_height = 0.9075
counter_base = 0.845
outline = [
    (1.59, 1.39),
    (4.92, 1.39),
    (4.92, 5.42),
    (1.0125, 5.42),
    (1.0125, 4.78),
    (4.28, 4.78),
    (4.28, 2.27),
    (1.59, 2.27),
]
n = len(outline)
mesh = bpy.data.meshes.new("Continuous oak worktop")
mesh.from_pydata(
    [(x, y, z) for z in (counter_base, counter_height) for x, y in outline],
    [],
    [tuple(reversed(range(n))), tuple(range(n, 2 * n))]
    + [(i, (i + 1) % n, (i + 1) % n + n, i + n) for i in range(n)],
)
mesh.update()
worktop = finish(
    bpy.data.objects.new(mesh.name, mesh), "Kitchen • continuous oak worktop", "oak top", 0.011
)


def cabinet_run(name, x, y, length, count, *, side=False):
    def part(label, u, v, z, w, d, h, mat):
        loc = (x - v, y + u, z) if side else (x + u, y + v, z)
        return box(name + " • " + label, loc, (d, w, h) if side else (w, d, h), mat)

    part("recessed toe", 0, 0, 0.05, length - 0.12, 0.46, 0.10, "timber")
    part("carcass", 0, 0, 0.47, length, 0.57, 0.75, "cream enamel")
    for i in range(count):
        u = (i + 0.5) * length / count - length / 2
        v = 0.29 if side else -0.29
        part("door", u, v, 0.47, length / count - 0.016, 0.025, 0.72, "warm white")
        part("pull", u + 0.15, v * 1.08, 0.74, 0.055, 0.035, 0.028, "timber")


# Stop the door runs short of the cooker and the blind corners.
cabinet_run("Wash counter", 2.65, 5.10, 3.24, 6)
cabinet_run("Right return", 4.60, 3.219, 1.922, 4, side=True)
box("Rear blind corner", (4.58, 5.1, 0.47), (0.618, 0.57, 0.75), "cream enamel")
box("Peninsula • recessed plinth", (3.26, 1.83, 0.05), (3.12, 0.653, 0.10), "timber")
box("Peninsula • cabinet body", (3.26, 1.83, 0.47), (3.24, 0.78, 0.75), "cream enamel")
# Drawer fronts and cupboard doors face the cook. Framed panels finish the room side.
for i in range(5):
    x = 1.91 + i * 0.52
    box("Peninsula • cupboard door", (x, 2.232, 0.385), (0.508, 0.025, 0.556), "warm white", 0.005)
    box("Peninsula • drawer", (x, 2.232, 0.755), (0.508, 0.025, 0.158), "warm white", 0.005)
    for z, offset in ((0.755, 0), (0.593, 0.175 if i % 2 == 0 else -0.175)):
        box("Peninsula • oak pull", (x + offset, 2.253, z), (0.055, 0.035, 0.028), "timber")
for i in range(6):
    x = 1.91 + i * 0.54
    box(
        "Peninsula • recessed panel",
        (x, 1.435, 0.473),
        (0.512, 0.018, 0.725),
        "cream enamel",
        0.004,
    )
    for sign in (-1, 1):
        box(
            "Peninsula • panel stile",
            (x + 0.243 * sign, 1.417, 0.473),
            (0.048, 0.025, 0.730),
            "warm white",
            0.004,
        )
        box(
            "Peninsula • panel rail",
            (x, 1.417, 0.473 + sign * 0.332),
            (0.441, 0.025, 0.066),
            "warm white",
            0.004,
        )
box("Peninsula • end panel", (1.634, 1.830, 0.47), (0.025, 0.79, 0.75), "warm white", 0.006)

box("Tall cupboard", (0.56, 5.10, 0.98), (0.85, 0.61, 1.96), "cream enamel")
for x in (0.36, 0.77):
    box("Tall cupboard door", (x, 4.78, 1.03), (0.398, 0.042, 1.80), "warm white")
    box(
        "Tall cupboard handle",
        (0.55 if x < 0.5 else 0.59, 4.744, 1.0),
        (0.018, 0.03, 0.09),
        "pewter",
    )
# Recess the basin through both the slab and its base cabinet. Apply the cuts
# before export so the open-top inspection model has the same cavity.
cutout = box("Sink recess", (2.72, 5.12, 0.86), (0.754, 0.367, 0.255), "ink", 0.032)
for target in (worktop, kitchen.objects["Wash counter • carcass"]):
    cut = target.modifiers.new("Sink opening", "BOOLEAN")
    cut.operation = "DIFFERENCE"
    cut.object = cutout
    bpy.context.view_layer.objects.active = target
    bpy.ops.object.modifier_apply(modifier=cut.name)
bpy.data.objects.remove(cutout, do_unlink=True)

# Sweep the steel basin from its drain floor up to a rolled rectangular rim.
basin_rings = [
    (0.745, 0.319, 0.128, 0.044),
    (0.760, 0.345, 0.150, 0.047),
    (0.902, 0.368, 0.175, 0.041),
    (0.915, 0.379, 0.185, 0.042),
    (0.916, 0.407, 0.205, 0.046),
    (0.907, 0.413, 0.211, 0.047),
]
vertices = []
for z, w, d, r in basin_rings:
    for corner in range(4):
        for j in range(9):
            a = (corner + j / 8) * pi / 2
            x = (w - r) if corner in (0, 3) else (r - w)
            y = (d - r) if corner in (0, 1) else (r - d)
            vertices.append((x + r * cos(a), y + r * sin(a), z))
n = 36
faces = [tuple(range(n))]
for j in range(len(basin_rings) - 1):
    for i in range(n):
        a, b = j * n + i, j * n + (i + 1) % n
        faces.append((a, a + n, b + n, b))
mesh = bpy.data.meshes.new("Sink lining")
mesh.from_pydata(vertices, [], faces)
basin = finish(bpy.data.objects.new(mesh.name, mesh), "Washbasin • rolled rim", "brushed alloy")
basin.location = (2.72, 5.12, 0)
basin.modifiers.new("Steel thickness", "SOLIDIFY").thickness = 0.002
cyl("Sink • drain rim", (2.72, 5.12, 0.748), 0.047, 0.006, "pewter")
cyl("Sink • drain opening", (2.72, 5.12, 0.751), 0.032, 0.003, "ink")
for i in range(4):
    a = pi * i / 4
    dx, dy = 0.033 * cos(a), 0.033 * sin(a)
    rod(
        "Sink • strainer",
        (2.72 - dx, 5.12 - dy, 0.754),
        (2.72 + dx, 5.12 + dy, 0.754),
        0.002,
        "brushed alloy",
    )
box("Wash counter • splashback", (2.965, 5.421, 0.983), (3.86, 0.016, 0.148), "warm white", 0.003)
rod("Tap • flange", (2.72, 5.42, 1.012), (2.72, 5.383, 1.012), 0.032, "brushed alloy")
rod("Tap • spout", (2.72, 5.385, 1.012), (2.72, 5.145, 1.012), 0.012, "brushed alloy")
rod("Tap • aerator", (2.72, 5.149, 1.022), (2.72, 5.149, 0.987), 0.016, "brushed alloy")


def table(name, x, y, w, d, h):
    box(name + " • slab", (x, y, h - 0.035), (w, d, 0.07), "oak top", 0.015)
    box(name + " • apron", (x, y, h - 0.12), (w - 0.12, d - 0.12, 0.13), "timber")
    for sx in (-1, 1):
        for sy in (-1, 1):
            box(
                name + " • leg",
                (x + sx * (w / 2 - 0.085), y + sy * (d / 2 - 0.085), (h - 0.12) / 2),
                (0.08, 0.08, h - 0.12),
                "timber",
            )


table("Side table", 0.36, 1.44, 0.52, 1.58, 0.76)
for y in (1.10, 1.90):
    box("Framed print", (0.092, y, 1.65), (0.05, 0.49, 0.57), "ink")
    box("Print mat", (0.121, y, 1.65), (0.013, 0.42, 0.50), "paper")
    box("Abstract print", (0.132, y, 1.65), (0.009, 0.28, 0.31), "ink" if y < 1.5 else "sage")
# Interpret the two small prints as a light crescent and a layered green landscape.
for i in range(26):
    a = 0.845 * pi + i * 0.053 * pi
    dab = oval(
        "Crescent print • brushstroke",
        (0.137, 1.1 + 0.087 * cos(a), 1.65 + 0.092 * sin(a)),
        (0.0009, 0.011 + 0.005 * cos(3 * a), 0.016),
        "pewter" if i % 3 else "slate",
        1,
    )
    dab.rotation_euler.x = a
for i in range(9):
    z = 1.604 + 0.044 * cos(i * 2.1)
    box(
        "Landscape print • tree",
        (0.137, 1.794 + 0.026 * i, 1.623),
        (0.001, 0.005, 0.206),
        "forest",
        0,
    )
    oval(
        "Landscape print • crown",
        (0.138 + 0.0002 * i, 1.794 + 0.026 * i, z + 0.072),
        (0.001, 0.033, 0.053),
        ("olive glaze", "forest", "leaf")[i % 3],
        1,
    )
active = prep


# Pack the painted crumb into both the master and the GLB. A slice and the loaf
# share a cut profile so their crusts and crumb line up on the board.
def crumb_texture(mat, toasted):
    size = 384
    rng = np.random.default_rng(81)
    y, x = np.mgrid[:size, :size] / size

    def wash(cells):
        grid = rng.random((cells + 1, cells + 1))
        ix, iy = (x * cells).astype(int), (y * cells).astype(int)
        fx, fy = x * cells - ix, y * cells - iy
        return (1 - fy) * ((1 - fx) * grid[iy, ix] + fx * grid[iy, ix + 1]) + fy * (
            (1 - fx) * grid[iy + 1, ix] + fx * grid[iy + 1, ix + 1]
        )

    grain = 0.55 * wash(8) + 0.30 * wash(32) + 0.15 * wash(140)
    base = np.array([0.96, 0.84, 0.62])
    if toasted:
        # Patchy contact with the skillet leaves some pale crumb between toasted areas.
        brown = np.clip((grain - 0.31) * 2.1, 0, 0.92)
        color = base - brown[:, :, None] * np.array([0.53, 0.64, 0.54])
    else:
        color = base - grain[:, :, None] * np.array([0.13, 0.15, 0.16])
    for i in range(460):
        cx, cy = rng.integers(0, size, 2)
        rx, ry = rng.uniform(1, 5, 2) * (1.65 if i < 45 else 1)
        region = np.s_[
            max(0, cy - int(ry) - 2) : min(size, cy + int(ry) + 3),
            max(0, cx - int(rx) - 2) : min(size, cx + int(rx) + 3),
        ]
        dx = (x[region] * size - cx) / rx
        dy = (y[region] * size - cy) / ry
        radius = np.sqrt((dx + 0.19 * dy) ** 2 + dy**2)
        color[region] -= np.clip((1 - radius) * 2, 0, 1)[:, :, None] * np.array([0.19, 0.21, 0.17])
        color[region] += ((dy < 0) * np.clip(1 - abs(radius - 1) * 4, 0, 1))[:, :, None] * 0.06
    pack_food_texture(mat, color)


def pack_food_texture(mat, color):
    size = color.shape[0]
    image = bpy.data.images.new(mat, width=size, height=size, alpha=False)
    rgba = np.ones((size, size, 4), dtype=np.float32)
    rgba[:, :, :3] = np.clip(color, 0, 1)
    image.pixels.foreach_set(rgba.ravel())
    image.pack()
    m = palette[mat]
    m.use_nodes = True
    nodes = m.node_tree.nodes
    tex = nodes.new("ShaderNodeTexImage")
    tex.image = image
    bsdf = nodes.get("Principled BSDF")
    m.node_tree.links.new(tex.outputs["Color"], bsdf.inputs["Base Color"])
    bsdf.inputs["Roughness"].default_value = 0.9


def pepperberry_romano():
    # Small, uneven berry fragments make the two cheeses legible even in warm light.
    size = 256
    y, x = np.mgrid[:size, :size]
    color = np.empty((size, size, 3), dtype=np.float32)
    color[:] = (0.96, 0.93, 0.83)
    rng = np.random.default_rng(24)
    for _ in range(54):
        cx, cy = rng.uniform(0, size, 2)
        rx, ry = rng.uniform(1.2, 3.7, 2)
        radius = ((x - cx + 0.35 * (y - cy)) / rx) ** 2 + ((y - cy) / ry) ** 2
        color[radius < 1] = (0.47, 0.25, 0.24)
        color[radius < 0.48] = (0.29, 0.16, 0.19)
    pack_food_texture("Romano", color)


pepperberry_romano()
crumb_texture("fresh crumb", False)
crumb_texture("toasted crumb", True)


def bread(name, loc, thickness, half_loaf=False, toasted=False):
    # XY is the sliced face, Z follows the length of the loaf.
    rim = [
        (-0.084, -0.067),
        (-0.035, -0.073),
        (0.054, -0.071),
        (0.087, -0.061),
        (0.095, -0.023),
        (0.093, 0.016),
        (0.078, 0.050),
        (0.049, 0.073),
        (0.012, 0.083),
        (-0.026, 0.080),
        (-0.065, 0.066),
        (-0.089, 0.042),
        (-0.096, 0.008),
        (-0.092, -0.034),
    ]
    rings = (
        [(0, 0.92), (0.006, 1), (0.08, 1.02), (thickness * 0.83, 0.86), (thickness, 0.43)]
        if half_loaf
        else [(0, 0.92), (0.003, 1), (thickness - 0.003, 1), (thickness, 0.92)]
    )
    n = len(rim)
    vertices = [(x * scale, y * scale, z) for z, scale in rings for x, y in rim]
    faces = [tuple(reversed(range(n)))]
    for j in range(len(rings) - 1):
        for i in range(n):
            a = j * n + i
            b = j * n + (i + 1) % n
            faces.append((a, b, b + n, a + n))
    faces.append(tuple(range(len(vertices) - n, len(vertices))))
    mesh = bpy.data.meshes.new(name)
    mesh.from_pydata(vertices, [], faces)
    mesh.update()
    ob = bpy.data.objects.new(name, mesh)
    ob.location = loc
    finish(ob, name, "crust")
    mesh.materials.append(palette["toasted crumb" if toasted else "fresh crumb"])
    mesh.polygons[0].material_index = 1
    if not half_loaf:
        mesh.polygons[-1].material_index = 1
    uv = mesh.uv_layers.new()
    for loop in mesh.loops:
        x, y, _ = vertices[loop.vertex_index]
        uv.data[loop.index].uv = (x * 4.85 + 0.5, y * 5.9 + 0.48)
    return ob


box("Maple cutting board", (2.75, 1.78, 0.921), (0.68, 0.42, 0.042), "board", 0.017)
for x in (2.49, 2.52, 2.98):
    box("Board • walnut inlay", (x, 1.78, 0.9415), (0.006, 0.407, 0.002), "end grain", 0.001)
loaf = bread("Half loaf • cut end", (2.49, 1.79, 1.015), 0.17, half_loaf=True)
loaf.rotation_euler = (radians(90), 0, radians(-22))
# Spare slices sit behind the finished sandwich.
for x, y, z, angle, mat in [
    (2.60, 1.642, 0.949, -9, "Romano"),
    (2.63, 1.642, 0.960, 8, "Asiago"),
]:
    piece = box("Cut cheese slice", (x, y, z), (0.148, 0.110, 0.013), mat, 0.002)
    piece.rotation_euler.z = radians(angle)


def cut_sandwich_layer(obj, keep_positive, is_bread):
    """Cut the real geometry and give the newly exposed crumb its own UVs."""
    mesh = obj.data
    bm = bmesh.new()
    bm.from_mesh(mesh)
    normal = Vector((0.64, 0.77, 0)).normalized()
    cut = bmesh.ops.bisect_plane(
        bm,
        geom=[*bm.verts, *bm.edges, *bm.faces],
        plane_co=(0, 0, 0),
        plane_no=normal,
        clear_inner=keep_positive,
        clear_outer=not keep_positive,
        dist=1e-6,
    )
    boundary = [e for e in cut["geom_cut"] if isinstance(e, bmesh.types.BMEdge) and e.is_boundary]
    caps = bmesh.ops.holes_fill(bm, edges=boundary, sides=0)["faces"]
    if obj.data.materials[0] == palette["Romano"]:
        # Use metric UVs on the knife face so pepperberries keep their scale.
        uv = bm.loops.layers.uv.verify()
        for cap in caps:
            for loop in cap.loops:
                x, y, z = loop.vert.co
                loop[uv].uv = (0.5 + (x * normal.y - y * normal.x) * 12, 0.5 + z * 12)
    if is_bread:
        mesh.materials.append(palette["fresh crumb"])
        uv = bm.loops.layers.uv.active
        for cap in caps:
            cap.material_index = len(mesh.materials) - 1
            for loop in cap.loops:
                x, y, z = loop.vert.co
                loop[uv].uv = (0.5 + (x * normal.y - y * normal.x) * 3.8, 0.36 + z * 4.2)
    bmesh.ops.recalc_face_normals(bm, faces=list(bm.faces))
    bm.to_mesh(mesh)
    bm.free()
    mesh.update()


def kimchi(name, loc, *, loose=False):
    # Each curled cabbage strip is a closed mesh island. The same diagonal cut
    # used for the sourdough exposes the folds on the two matching halves.
    verts, faces, colors = [], [], []
    section = [(-1, 0), (-0.53, 0.64), (-0.18, 0.18), (0.26, 0.81), (0.71, 0.32), (1, 0.47)]
    count = 19 if loose else 9
    for strip in range(count):
        first = len(verts)
        phase = strip * 2.39
        # Loose leaves curl and overlap in a shallow mound above the brine.
        if loose:
            radius = 0.073 * (strip / (count - 1)) ** 0.5
            angle = phase + 0.65 * sin(phase)
        for j in range(11):
            t = j / 10
            y = (t - 0.5) * (0.130 + 0.010 * cos(phase))
            x = (strip - 4) * 0.018 + 0.003 * sin(phase + 7 * t)
            width = (0.009 + 0.003 * sin(pi * t)) * (1 + 0.10 * cos(phase + 15 * t))
            height = 0.005 + 0.002 * sin(phase + 11 * t)
            # Loop over the petal's upper surface and back along its underside.
            for underside in (False, True):
                for u, fold in (reversed(section) if underside else section):
                    z = height * fold + 0.002 * sin(phase + 20 * t + u) - 0.0038 * underside
                    vx, vy = x + width * u, y + 0.002 * sin(phase + u)
                    if loose:
                        across = (vx - (strip - 4) * 0.018) * 1.4
                        along = vy * (0.61 + 0.08 * cos(phase))
                        vx = radius * cos(phase) + across * cos(angle) - along * sin(angle)
                        vy = radius * sin(phase) + across * sin(angle) + along * cos(angle)
                        z = (
                            z * 2.3
                            + 0.023 * (1 - radius / 0.073)
                            + 0.010 * sin(pi * t)
                            + 0.007 * cos(phase + 5 * t)
                        )
                    verts.append((vx, vy, z))
        ring = len(section) * 2
        faces.append(tuple(first + i for i in reversed(range(ring))))
        colors.append(0)
        for j in range(10):
            for k in range(ring):
                a = first + j * ring + k
                b = first + j * ring + (k + 1) % ring
                faces.append((a, b, b + ring, a + ring))
                colors.append(2 if k == 2 and strip % 3 else (strip + k // 3) % 2)
        faces.append(tuple(first + 10 * ring + i for i in range(ring)))
        colors.append(1)
    mesh = bpy.data.meshes.new(name)
    mesh.from_pydata(verts, [], faces)
    mesh.update()
    obj = bpy.data.objects.new(name, mesh)
    obj.location = loc
    finish(obj, name, "chili-coated cabbage")
    for mat in ("kimchi leaf", "kimchi rib"):
        mesh.materials.append(palette[mat])
    for face, color in zip(mesh.polygons, colors):
        face.material_index = color
    return obj


def cheese_block(name, origin, cheese, offset, depth):
    block = box(name + " • " + cheese, origin, (0.082, depth, 0.016), cheese, 0.0014)
    # Keep the shared cutting plane at the sandwich origin, even for offset blocks.
    for vertex in block.data.vertices:
        vertex.co.x += offset
    return block


# Narrow laminated board carried from the fireplace and set on the main board.
serving_thickness = 0.020
for i, mat in enumerate(
    ("timber", "end grain", "oak top", "board", "timber", "end grain", "oak top")
):
    box(
        "Serving board • wood strip",
        (2.833, 1.731 + i * 0.035, 0.942 + serving_thickness / 2),
        (0.464, 0.035, serving_thickness),
        mat,
        0.001,
    )
for i in range(19):
    x = 2.713 + 0.23 * (0.5 + 0.5 * cos(i * 2.41))
    y = 1.742 + 0.027 * sin(i * 1.53)
    oval(
        "Serving board • toasted crumb",
        (x, y, 0.963),
        (0.0026, 0.0018, 0.0013),
        ("crust", "end grain", "fresh crumb")[i % 3],
        1,
    )

# Both halves come from the same loaf profile and filling. Fan them out on the
# board so the contrasting cut crumb and the two firm cheeses face the aisle.
for side, (x, y, turn) in enumerate(((2.724, 1.856, 18), (2.944, 1.833, -123))):
    name = "Served sandwich • " + ("left" if side == 0 else "right")
    base = bread(name + " • base", (x, y, 0.942), 0.023, toasted=True)
    toast = bread(name + " • toast", (x, y, 1.006), 0.028, toasted=True)
    layers = [base, kimchi(name + " • kimchi", (x, y, 0.985)), toast]
    for level, z in (("bottom", 0.973), ("top", 0.998)):
        for cheese, offset, depth in (("Romano", -0.042, 0.142), ("Asiago", 0.042, 0.134)):
            layers.append(cheese_block(name + " • " + level, (x, y, z), cheese, offset, depth))
    for layer in layers:
        cut_sandwich_layer(layer, bool(side), layer in (base, toast))
        layer.rotation_euler.z = radians(turn)
        layer.location.z += serving_thickness

# Glazed stoneware with a foot, a rolled lip, and brine under the folded leaves.
bowl_x, bowl_y, counter_z = 3.22, 1.68, 0.90
bowl = profile(
    "Kimchi bowl",
    (bowl_x, bowl_y, counter_z),
    [
        (0, 0),
        (0, 0.041),
        (0.005, 0.044),
        (0.011, 0.044),
        (0.014, 0.055),
        (0.021, 0.067),
        (0.038, 0.082),
        (0.060, 0.095),
        (0.075, 0.102),
        (0.078, 0.103),
        (0.081, 0.101),
        (0.081, 0.097),
        (0.076, 0.095),
        (0.059, 0.088),
        (0.037, 0.074),
        (0.023, 0.058),
        (0.017, 0.039),
        (0.017, 0),
    ],
    "celadon",
    64,
)
bowl.data.materials.append(palette["cream enamel"])
for face in bowl.data.polygons:
    face.use_smooth = True
    if face.center.z > 0.075:
        face.material_index = 1
cyl("Kimchi brine", (bowl_x, bowl_y, counter_z + 0.060), 0.090, 0.008, "kimchi brine", 64)
kimchi("Kimchi bowl • loose cabbage", (bowl_x, bowl_y, counter_z + 0.067), loose=True)

profile(
    "Produce bowl",
    (1.91, 1.8, 0.904),
    [(0, 0.10), (0.02, 0.13), (0.10, 0.238), (0.114, 0.246), (0.116, 0.23), (0.033, 0.11)],
    "olive glaze",
)
for x, y, z, spin in [(1.81, 1.71, 1.053, 0.4), (2.015, 1.73, 1.066, 0.8), (1.96, 1.91, 1.071, 0)]:
    for j in range(4):
        a = spin + j * pi / 2
        oval(
            "Red bell pepper • lobe",
            (x + 0.024 * cos(a), y + 0.024 * sin(a), z),
            (0.038, 0.039, 0.050),
            "pepper skin",
        )
    rod("Pepper stem", (x, y, z + 0.036), (x + 0.013, y, z + 0.06), 0.008, "forest")
for i in range(6):
    a = i * 2.4
    r = 0.053 * (i**0.5)
    oval(
        "Bowl fruit",
        (1.91 + cos(a) * r, 1.8 + sin(a) * r, 1.015 + 0.016 * (i % 2)),
        (0.054, 0.055, 0.053),
        ("red", "gold", "gold")[i % 3],
    )
profile(
    "Earthenware vase",
    (4.099, 1.766, 0.90),
    [
        (0, 0.1),
        (0.04, 0.14),
        (0.105, 0.176),
        (0.195, 0.199),
        (0.256, 0.203),
        (0.323, 0.190),
        (0.384, 0.156),
        (0.427, 0.114),
        (0.44, 0.10),
        (0.44, 0.084),
        (0.38, 0.085),
    ],
    "ink",
)
# The tall arrangement is sprays of long, fine needles. Batch the needles
# into one mesh, with a triangular section that reads from either side.
needles, needle_faces = [], []
for i in range(13):
    a = i * 2.4
    start = Vector((4.099, 1.766, 1.29))
    end = start + Vector((cos(a) * (0.20 + 0.075 * (i % 3)), sin(a) * 0.26, 0.52 + 0.122 * (i % 4)))
    rod("Pine spray • stem", start, end, 0.004, "timber")
    for j in range(2, 10):
        base = start.lerp(end, j / 10)
        angle = a + (-1) ** j * 0.68
        tip = base + Vector((0.077 * cos(angle), 0.077 * sin(angle), 0.087))
        rod("Pine spray • twig", base, tip, 0.002, "timber")
        for k in range(16):
            p = base.lerp(tip, k / 16)
            direction = k * 2.4 + angle
            q = p + Vector((0.065 * cos(direction), 0.065 * sin(direction), 0.079 + 0.021 * cos(k)))
            width = Vector((-0.0042 * sin(direction), 0.0042 * cos(direction), 0))
            n = len(needles)
            needles.extend([p + width, p - width, p + Vector((0, 0, 0.0026)), q])
            needle_faces.extend([(n, n + 1, n + 3), (n + 1, n + 2, n + 3), (n + 2, n, n + 3)])
mesh = bpy.data.meshes.new("Pine needles")
mesh.from_pydata(needles, [], needle_faces)
finish(bpy.data.objects.new("Pine needles", mesh), "Vase • pine needles", "forest")
mesh.materials.append(palette["leaf"])
for face in mesh.polygons:
    if (face.index // 3) % 5 == 0:
        face.material_index = 1

active = props
for x, y, rad in [(0.812, 5.11, 0.12), (0.392, 5.11, 0.19)]:
    z = 1.96
    profile(
        "Mixing bowl",
        (x, y, z),
        [(0, rad * 0.45), (0.02, rad * 0.6), (0.12, rad), (0.125, rad * 0.9), (0.035, rad * 0.5)],
        "pewter",
    )

# Counter and sideboard dressing visible in the 0:30, 1:50 and 4:49 shots.
# The tilted circular guard, sliding carriage and looped cord define the slicer.
box("Slicer • base", (4.58, 3.580, 0.964), (0.44, 0.49, 0.09), "brushed alloy", 0.028)
for x in (4.43, 4.74):
    for y in (3.40, 3.76):
        cyl("Slicer • rubber foot", (x, y, 0.913), 0.025, 0.015, "ink")
box("Slicer • motor housing", (4.67, 3.640, 1.115), (0.18, 0.30, 0.23), "cream enamel", 0.04)
axis = Vector((-0.94, -0.19, 0.28)).normalized()
hub = Vector((4.60, 3.660, 1.178))
for distance, radius, depth, mat in [
    (0, 0.135, 0.045, "iron edge"),
    (0.025, 0.131, 0.012, "brushed alloy"),
    (0.034, 0.117, 0.012, "pewter"),
    (0.046, 0.022, 0.014, "brushed alloy"),
]:
    disc = cyl("Slicer • circular guard", hub + axis * distance, radius, depth, mat, 64)
    disc.rotation_euler = axis.to_track_quat("Z", "Y").to_euler()
rod("Slicer • slide rail", (4.41, 3.360, 1.023), (4.41, 3.780, 1.023), 0.012, "brushed alloy")
tray = box("Slicer • carriage", (4.48, 3.490, 1.075), (0.19, 0.25, 0.023), "brushed alloy")
tray.rotation_euler.y = radians(-13)
rod("Slicer • carriage handle", (4.405, 3.410, 1.07), (4.393, 3.410, 1.18), 0.016, "ink")
rod("Slicer • dial", (4.54, 3.335, 0.962), (4.54, 3.310, 0.962), 0.029, "ink")
# Two switched wall plates below the sill. The loose loop of cable in front
# of the slicer is especially visible in the final kitchen shot.
for y in (1.734, 3.145):
    box("Window • outlet plate", (4.921, y, 0.998), (0.016, 0.141, 0.082), "cream enamel", 0.007)
    for sign in (-1, 1):
        box(
            "Outlet • rocker",
            (4.911, y + 0.035 * sign, 1.022),
            (0.006, 0.022, 0.015),
            "warm white",
            0.002,
        )
    for sign in (-1, 1):
        slot = box(
            "Outlet • slot",
            (4.912, y + 0.035 + 0.009 * sign, 0.995),
            (0.003, 0.003, 0.011),
            "iron",
            0.0007,
        )
        slot.rotation_euler.x = sign * 0.48
    box("Outlet • earth", (4.912, y + 0.035, 0.976), (0.003, 0.003, 0.011), "iron", 0.0007)
    box("Outlet • plug", (4.89, y - 0.035, 0.987), (0.048, 0.041, 0.048), "ink", 0.008)


def lead(name, points):
    # Use a single swept mesh for each lead, including the bend into its plug.
    curve = bpy.data.curves.new(name, "CURVE")
    curve.dimensions = "3D"
    curve.resolution_u = 5
    curve.bevel_depth = 0.004
    curve.bevel_resolution = 1
    spline = curve.splines.new("BEZIER")
    spline.bezier_points.add(len(points) - 1)
    for pt, position in zip(spline.bezier_points, points):
        pt.co = position
        pt.handle_left_type = pt.handle_right_type = "AUTO"
    obj = finish(bpy.data.objects.new(name, curve), name, "ink")
    bpy.ops.object.select_all(action="DESELECT")
    obj.select_set(True)
    bpy.context.view_layer.objects.active = obj
    bpy.ops.object.convert(target="MESH")


lead(
    "Slicer • cord",
    [
        (4.787, 3.53, 0.95),
        (4.822, 3.405, 0.915),
        (4.724, 3.255, 0.913),
        (4.393, 3.273, 0.913),
        (4.354, 3.178, 0.913),
        (4.621, 3.151, 0.913),
        (4.801, 3.118, 0.92),
        (4.852, 3.11, 0.982),
        (4.883, 3.11, 0.987),
    ],
)
lead(
    "Lamp • cord",
    [
        (4.66, 1.55, 0.931),
        (4.721, 1.57, 0.914),
        (4.787, 1.466, 0.914),
        (4.85, 1.575, 0.914),
        (4.844, 1.679, 0.963),
        (4.871, 1.699, 0.987),
    ],
)


profile(
    "Stone mortar",
    (4.56, 2.580, 0.908),
    [
        (0, 0),
        (0, 0.069),
        (0.025, 0.078),
        (0.042, 0.071),
        (0.075, 0.103),
        (0.135, 0.118),
        (0.144, 0.115),
        (0.145, 0.094),
        (0.095, 0.08),
        (0.054, 0.042),
        (0.054, 0),
    ],
    "slate",
    48,
)
rod("Pestle", (4.55, 2.580, 0.981), (4.65, 2.640, 1.16), 0.024, "slate")
oval("Pestle • grinding end", (4.55, 2.580, 0.981), (0.036, 0.034, 0.042), "slate")
profile(
    "Copper pan by the sink",
    (3.59, 5.10, 0.908),
    [
        (0, 0),
        (0, 0.15),
        (0.009, 0.18),
        (0.095, 0.185),
        (0.10, 0.181),
        (0.096, 0.172),
        (0.013, 0.161),
        (0.013, 0),
    ],
    "hammered copper",
    48,
)
for x in (3.39, 3.79):
    box("Pan • ear handle", (x, 5.10, 0.987), (0.048, 0.085, 0.018), "iron edge", 0.006)
box("Corner shelf", (4.67, 5.16, 1.83), (0.49, 0.47, 0.035), "timber")
for y in (4.99, 5.31):
    rod("Shelf bracket", (4.90, y, 1.61), (4.51, y, 1.81), 0.017, "iron edge")
for x, y, h in [(4.71, 5.26, 0.19), (4.56, 5.04, 0.14)]:
    profile(
        "Shelf • copper vessel",
        (x, y, 1.848),
        [
            (0, 0),
            (0, 0.060),
            (0.031, 0.077),
            (h - 0.022, 0.070),
            (h, 0.081),
            (h, 0.071),
            (0.023, 0.052),
            (0.023, 0),
        ],
        "hammered copper",
    )

# Glasses stand on the dark tray below the framed prints.
box("Sideboard • drinks tray", (0.35, 1.83, 0.771), (0.37, 0.54, 0.022), "ink", 0.014)
for i in range(6):
    x, y = 0.27 + 0.16 * (i % 2), 1.64 + 0.175 * (i // 2)
    profile(
        "Sideboard • stemmed glass",
        (x, y, 0.782),
        [
            (0, 0),
            (0, 0.037),
            (0.005, 0.036),
            (0.011, 0.007),
            (0.061, 0.006),
            (0.069, 0.025),
            (0.09, 0.043),
            (0.157, 0.041),
            (0.157, 0.038),
            (0.095, 0.039),
            (0.074, 0.018),
            (0.069, 0),
        ],
        "clear glass",
        32,
    )

active = prep
# The butter bowl and spreader sit just behind the main board, within reach.
profile(
    "Butter dish",
    (2.82, 2.113, 0.90),
    [
        (0, 0),
        (0, 0.044),
        (0.012, 0.061),
        (0.054, 0.084),
        (0.058, 0.084),
        (0.059, 0.078),
        (0.018, 0.05),
        (0.015, 0),
    ],
    "cream enamel",
    40,
)
for x, y, z, tilt in [(2.79, 2.12, 0.936, 12), (2.847, 2.11, 0.942, -13), (2.82, 2.108, 0.957, 24)]:
    pat = box("Butter curl", (x, y, z), (0.056, 0.040, 0.017), "butter", 0.006)
    pat.rotation_euler.z = radians(tilt)
box("Spreader • rounded handle", (3.15, 2.102, 0.915), (0.040, 0.158, 0.030), "ink", 0.013)
blade = box("Spreader • blade", (3.15, 1.959, 0.909), (0.031, 0.15, 0.009), "brushed alloy", 0.004)
blade.rotation_euler.x = radians(3.4)


# The end-of-cook wide shot shows the serving dishes spread along the window side.
def small_dish(name, x, y, radius, height, mat):
    shape = [
        (0, 0),
        (0, 0.43),
        (0.13, 0.52),
        (0.78, 0.94),
        (0.97, 1),
        (1, 0.95),
        (0.81, 0.88),
        (0.24, 0.48),
        (0.24, 0),
    ]
    return profile(name, (x, y, 0.90), [(z * height, r * radius) for z, r in shape], mat)


small_dish("Olive bowl", 3.48, 1.72, 0.12, 0.067, "sandstone")
for i in range(17):
    a = i * 2.4
    distance = 0.086 * (i / 17) ** 0.5
    olive = oval(
        "Olive bowl • contents",
        (3.48 + distance * cos(a), 1.72 + distance * sin(a), 0.95 - 0.011 * i / 17),
        (0.014, 0.011, 0.012),
        "charcoal",
    )
    olive.rotation_euler.z = a


small_dish("Dark side plate", 3.51, 1.49, 0.091, 0.015, "ink")
oval("Kimchi spoon • bowl", (3.247, 1.687, 0.975), (0.018, 0.024, 0.007), "brushed alloy")
rod("Kimchi spoon • handle", (3.25, 1.69, 0.974), (3.30, 1.745, 1.076), 0.005, "brushed alloy")

# Flat-sided cook’s knife with a tapered tip and two rivets, parked behind the board.
blade_outline = [
    (-0.22, 0.019),
    (-0.015, 0.024),
    (0, 0.019),
    (0, -0.021),
    (-0.108, -0.020),
    (-0.173, -0.012),
]
knife_mesh = bpy.data.meshes.new("Cook’s knife blade")
knife_mesh.from_pydata(
    [(x, y, z) for z in (0, 0.003) for x, y in blade_outline],
    [],
    [tuple(reversed(range(6))), tuple(range(6, 12))]
    + [(i, (i + 1) % 6, 6 + (i + 1) % 6, 6 + i) for i in range(6)],
)
knife = finish(
    bpy.data.objects.new("Cook’s knife", knife_mesh), "Cook’s knife • blade", "brushed alloy"
)
knife.location = (2.55, 2.114, 0.906)
box("Cook’s knife • grip", (2.609, 2.114, 0.911), (0.123, 0.032, 0.022), "ink", 0.009)
for x in (2.577, 2.64):
    cyl("Cook’s knife • rivet", (x, 2.114, 0.922), 0.003, 0.001, "pewter", 12)

# Wire bail, gasket and salt visible through the open jar at 2:16.
profile(
    "Salt jar",
    (2.24, 1.98, 0.90),
    [
        (0, 0),
        (0, 0.042),
        (0.009, 0.052),
        (0.071, 0.052),
        (0.086, 0.043),
        (0.097, 0.044),
        (0.097, 0.040),
        (0.085, 0.039),
        (0.068, 0.048),
        (0.008, 0.047),
        (0.008, 0),
    ],
    "clear glass",
)
cyl("Salt jar • salt", (2.24, 1.98, 0.927), 0.046, 0.039, "warm white")
lid = cyl("Salt jar • hinged lid", (2.24, 2.038, 0.991), 0.046, 0.009, "clear glass")
lid.rotation_euler.x = radians(62)
for x in (2.193, 2.287):
    rod("Salt jar • bail wire", (x, 1.965, 0.968), (x, 2.029, 0.997), 0.0028, "iron edge")
rod("Salt jar • catch", (2.224, 1.93, 0.976), (2.256, 1.93, 0.976), 0.003, "iron edge")


def folded_cloth(name, center, width, depth, mat):
    # A thick folded hem and raised ridges break the outline even when seen edge-on.
    nx, ny = 13, 9
    vertices = []
    for j in range(ny):
        v = j / (ny - 1)
        for i in range(nx):
            u = i / (nx - 1)
            lift = 0.005 + 0.012 * (0.5 + 0.5 * cos(5 * pi * u + 2 * v)) ** 2 + 0.008 * v
            vertices.append(
                (
                    (u - 0.5) * width + 0.009 * sin(5 * v),
                    (v - 0.5) * depth + 0.008 * sin(6 * u),
                    lift,
                )
            )
    faces = [
        (j * nx + i, j * nx + i + 1, (j + 1) * nx + i + 1, (j + 1) * nx + i)
        for j in range(ny - 1)
        for i in range(nx - 1)
    ]
    mesh = bpy.data.meshes.new(name)
    mesh.from_pydata(vertices, [], faces)
    cloth = finish(bpy.data.objects.new(name, mesh), name, mat)
    cloth.location = center
    hem = cloth.modifiers.new("Folded hem", "SOLIDIFY")
    hem.thickness = 0.005
    return cloth


active = props
folded_cloth("Sideboard • pale linen", (0.36, 1.00, 0.76), 0.33, 0.42, "warm white")
profile(
    "Sideboard • printed canister",
    (0.37, 1.37, 0.76),
    [(0, 0), (0, 0.067), (0.16, 0.067), (0.164, 0.064), (0.164, 0)],
    "cream enamel",
)
label = box(
    "Sideboard • blue label", (0.435, 1.370, 0.844), (0.004, 0.054, 0.068), "blue cloth", 0.002
)
label.rotation_euler.x = radians(18)

# Slat-back chair tucked at the end of the table, facing the glasses.
box("Sideboard chair • seat", (0.37, 2.42, 0.443), (0.41, 0.39, 0.044), "timber", 0.018)
for x in (0.20, 0.54):
    for y in (2.265, 2.59):
        height = 0.43 if y < 2.5 else 0.915
        box("Sideboard chair • post", (x, y, height / 2), (0.038, 0.040, height), "end grain")
for x in (0.266, 0.335, 0.405, 0.474):
    box("Sideboard chair • slat", (x, 2.59, 0.676), (0.031, 0.021, 0.438), "timber", 0.005)
box("Sideboard chair • crest rail", (0.37, 2.59, 0.908), (0.397, 0.047, 0.068), "end grain")


# Small silhouettes along the window return and the wash counter.
def handled_cup(name, loc, radius, height, mat):
    x, y, z = loc
    profile(
        name,
        loc,
        [
            (0, 0),
            (0, 0.69 * radius),
            (0.08 * height, 0.77 * radius),
            (height, radius),
            (height, 0.89 * radius),
            (0.13 * height, 0.64 * radius),
            (0.13 * height, 0),
        ],
        mat,
    )
    loop = [
        (x + 0.89 * radius, y, z + 0.83 * height),
        (x + 1.44 * radius, y, z + 0.78 * height),
        (x + 1.46 * radius, y, z + 0.43 * height),
        (x + 0.82 * radius, y, z + 0.30 * height),
    ]
    for a, b in zip(loop, loop[1:]):
        rod(name + " • handle", a, b, 0.005, mat)


# In the 5:04 angle the light and brass sill vessels have narrow feet and
# utensils above the rim. Leave the middle mullion clear of the handles.
handled_cup("Window sill • cup", (4.925, 2.412, 1.115), 0.044, 0.107, "navy canvas")
for y, mat, radius in [(2.721, "brass", 0.046), (3.02, "pewter", 0.052)]:
    profile(
        "Sill • footed mortar",
        (4.924, y, 1.115),
        [
            (0, 0),
            (0, 0.032),
            (0.009, 0.034),
            (0.017, 0.017),
            (0.031, 0.016),
            (0.042, radius * 0.72),
            (0.097, radius),
            (0.105, radius + 0.004),
            (0.108, radius - 0.003),
            (0.056, radius * 0.54),
            (0.053, 0),
        ],
        mat,
    )
    rod("Sill mortar • pestle", (4.919, y, 1.179), (4.914, y + 0.082, 1.312), 0.009, mat)
    oval("Sill mortar • pestle tip", (4.914, y + 0.082, 1.312), (0.012, 0.012, 0.016), mat)
    for sign in (-1, 1):
        rod(
            "Sill mortar • ear",
            (4.924, y + sign * 0.035, 1.194),
            (4.924, y + sign * 0.058, 1.194),
            0.007,
            mat,
        )

# Nested saucers and a spoon rest run along the sill behind the slicer.
for i in range(3):
    profile(
        "Sill • stacked saucer",
        (4.935, 3.385, 1.115 + i * 0.009),
        [
            (0, 0),
            (0, 0.036),
            (0.01, 0.061),
            (0.018, 0.069),
            (0.020, 0.066),
            (0.007, 0.033),
            (0.006, 0),
        ],
        "cream enamel" if i != 1 else "celadon",
    )
rest = profile(
    "Sill • spoon rest",
    (4.93, 3.68, 1.115),
    [(0, 0), (0, 0.031), (0.015, 0.046), (0.019, 0.045), (0.008, 0.030), (0.006, 0)],
    "cream enamel",
)
rest.scale.y = 2.25
oval("Sill • wooden spoon bowl", (4.927, 3.646, 1.132), (0.023, 0.034, 0.009), "oak top")
rod("Sill • wooden spoon shaft", (4.927, 3.666, 1.133), (4.942, 3.84, 1.139), 0.006, "timber")


handled_cup("Wash counter • mug", (3.96, 5.16, 0.908), 0.047, 0.093, "cream enamel")
for x in (2.52, 2.92):
    rod("Wall tap • flange", (x, 5.43, 1.015), (x, 5.385, 1.015), 0.025, "brushed alloy")
    rod("Wall tap • lever", (x - 0.026, 5.38, 1.015), (x + 0.026, 5.38, 1.015), 0.006, "pewter")
for x in (3.18, 3.37):
    y, z = 5.46, 1.125
    oval("Sill horse • body", (x, y, z + 0.075), (0.061, 0.018, 0.026), "iron edge")
    for dx in (-0.040, 0.039):
        for dy in (-0.010, 0.010):
            rod(
                "Sill horse • leg",
                (x + dx, y + dy, z + 0.065),
                (x + dx * 1.19, y + dy, z + 0.002),
                0.004,
                "iron",
            )
    rod(
        "Sill horse • neck",
        (x - 0.037, y, z + 0.080),
        (x - 0.060, y, z + 0.116),
        0.012,
        "iron edge",
    )
    oval("Sill horse • head", (x - 0.071, y, z + 0.118), (0.022, 0.010, 0.011), "iron edge")
    rod("Sill horse • tail", (x + 0.047, y, z + 0.085), (x + 0.075, y, z + 0.039), 0.006, "iron")
    rod("Sill horse • ear", (x - 0.063, y, z + 0.121), (x - 0.061, y, z + 0.136), 0.004, "iron")

# Wire drainer with dishes leaning in alternate slots.
box("Drainer • drip tray", (1.92, 5.09, 0.914), (0.733, 0.396, 0.013), "pewter", 0.006)
for i in range(8):
    y = 4.934 + i * 0.044
    rod("Drainer • fluted channel", (1.579, y, 0.921), (2.257, y, 0.921), 0.002, "brushed alloy")
for y in (4.94, 5.24):
    rod("Drainer • side rail", (1.61, y, 0.95), (2.05, y, 0.95), 0.005, "brushed alloy")
for i in range(7):
    x = 1.62 + 0.068 * i
    for a, b in [
        ((x, 4.94, 0.949), (x + 0.029, 4.95, 1.026)),
        ((x + 0.029, 4.95, 1.026), (x + 0.029, 5.23, 1.026)),
        ((x + 0.029, 5.23, 1.026), (x, 5.24, 0.949)),
    ]:
        rod("Drainer • wire", a, b, 0.003, "brushed alloy")
for x in (1.71, 1.85, 1.92):
    plate = profile(
        "Drainer • plate",
        (x, 5.09, 1.041),
        [
            (0, 0),
            (0, 0.052),
            (0.009, 0.100),
            (0.017, 0.115),
            (0.021, 0.114),
            (0.012, 0.099),
            (0.004, 0.050),
            (0.004, 0),
        ],
        "cream enamel",
    )
    plate.rotation_euler.y = radians(73)

# Paint the lamp as a ceramic base, a brass neck and an open tapered fabric shade.
profile(
    "Window lamp • ceramic base",
    (4.59, 1.54, 0.908),
    [(0, 0.075), (0.025, 0.085), (0.075, 0.108), (0.215, 0.094), (0.263, 0.050), (0.28, 0.035)],
    "gold",
)
for j in range(10):
    a = j * 2 * pi / 10
    for z, r in ((1.025, 0.108), (1.09, 0.099)):
        motif = oval(
            "Window lamp • painted leaf",
            (4.59 + r * cos(a), 1.54 + r * sin(a), z),
            (0.009, 0.021, 0.030),
            "blue cloth",
            1,
        )
        motif.rotation_euler = (radians(22), 0, a)
# Fine cobalt flourishes around the larger leaves on the ceramic lamp.
for i in range(10):
    angle = (i + 0.5) * pi / 5
    for j in range(4):
        a = angle + 0.081 * sin(2.1 * j)
        z = 1.01 + j * 0.034
        radius = 0.108 - 0.0034 * j
        fleck = oval(
            "Lamp • cobalt brushwork",
            (4.59 + radius * cos(a), 1.54 + radius * sin(a), z),
            (0.005, 0.009, 0.014),
            "navy canvas" if j % 2 else "blue cloth",
            1,
        )
        fleck.rotation_euler = (0.51 * cos(j * 2.1), 0, a)
rod("Window lamp • neck", (4.59, 1.54, 1.18), (4.59, 1.54, 1.41), 0.013, "hammered copper")
profile(
    "Window lamp • shade",
    (4.59, 1.54, 1.29),
    [(0, 0.203), (0.009, 0.207), (0.252, 0.105), (0.254, 0.101), (0.009, 0.201), (0, 0.203)],
    "cream enamel",
)

# Pale rectangular bin and pump dispenser beside the preparation area.
box("White tub • bottom", (3.914, 2.139, 0.912), (0.266, 0.186, 0.009), "cream enamel", 0.004)
for sign in (-1, 1):
    box(
        "White tub • long wall",
        (3.914, 2.139 + sign * 0.092, 0.961),
        (0.268, 0.007, 0.102),
        "cream enamel",
        0.003,
    )
    box(
        "White tub • end",
        (3.914 + sign * 0.131, 2.139, 0.961),
        (0.007, 0.181, 0.102),
        "cream enamel",
        0.003,
    )
profile(
    "Soap pump • bottle",
    (4.337, 2.262, 0.908),
    [(0, 0), (0, 0.038), (0.105, 0.038), (0.124, 0.016), (0.14, 0.016), (0.14, 0)],
    "clear glass",
)
cyl("Soap pump • collar", (4.337, 2.262, 1.053), 0.018, 0.014, "cream enamel")
rod("Soap pump • spout", (4.337, 2.262, 1.076), (4.297, 2.262, 1.076), 0.006, "cream enamel")
rod("Soap pump • stem", (4.337, 2.262, 1.057), (4.337, 2.262, 1.077), 0.005, "pewter")
folded_cloth("Window counter • dark tea towel", (4.474, 2.941, 0.908), 0.25, 0.204, "blue cloth")

active = prep
# Wrapped items, the second cheese heel and the copper lids near the slicer.
parcel = oval("Wrapped parcel • loaf", (4.119, 1.481, 0.957), (0.116, 0.060, 0.060), "crust")
oval("Wrapped parcel • clear wrapping", parcel.location, (0.123, 0.067, 0.065), "clear glass")
for x in (3.986, 4.25):
    oval("Wrapped parcel • twisted end", (x, 1.481, 0.954), (0.024, 0.021, 0.019), "clear glass", 1)
cyl("Cheese heel • round", (3.36, 1.935, 0.939), 0.070, 0.078, "Romano", 36)
active = props
for x in (4.17, 4.452):
    lid = profile(
        "Wash counter • copper lid",
        (x, 5.25, 1.042),
        [(0, 0), (0, 0.128), (0.006, 0.132), (0.012, 0.121), (0.029, 0.048), (0.030, 0)],
        "hammered copper",
    )
    lid.rotation_euler.x = radians(68)
    normal = lid.rotation_euler.to_matrix() @ Vector((0, 0, 0.054))
    rod(
        "Copper lid • knob", lid.location + normal * 0.50, lid.location + normal, 0.018, "iron edge"
    )
box("Knife block", (4.531, 5.018, 1.012), (0.13, 0.14, 0.21), "timber", 0.012)
for i in range(3):
    grip = box(
        "Knife block • handle",
        (4.493 + 0.038 * i, 5.018 + 0.018 * i, 1.153 + 0.012 * i),
        (0.021, 0.037, 0.10 + 0.024 * i),
        "ink",
        0.007,
    )
    grip.rotation_euler.x = radians(-12)
active = prep
box("Food wrap • blue carton", (3.838, 1.438, 0.925), (0.208, 0.060, 0.050), "blue cloth", 0.004)
box("Food wrap • end flap", (3.733, 1.438, 0.925), (0.002, 0.056, 0.046), "paper", 0.001)
for i in range(4):
    box(
        "Food wrap • end mark",
        (3.731, 1.423 + i * 0.010, 0.925),
        (0.001, 0.003, 0.029),
        "ink",
        0.0004,
    )
box("Food wrap • lid seam", (3.838, 1.425, 0.951), (0.2, 0.002, 0.001), "paper", 0.0004)
box("Food wrap • label stripe", (3.838, 1.407, 0.930), (0.163, 0.002, 0.008), "gold", 0.001)
folded_cloth("Food wrap • loose foil", (3.86, 1.507, 0.902), 0.111, 0.048, "brushed alloy")
active = props
for x, y, h, r in [(4.73, 5.07, 0.258, 0.057), (4.60, 5.28, 0.215, 0.052)]:
    profile(
        "Corner shelf • copper jug",
        (x, y, 1.848),
        [
            (0, 0),
            (0, 0.66 * r),
            (0.24 * h, r),
            (0.71 * h, 0.72 * r),
            (0.97 * h, 0.86 * r),
            (h, r),
            (h, 0.90 * r),
            (0.71 * h, 0.62 * r),
        ],
        "hammered copper",
    )
    for start, end in [
        ((0.66 * r, 0.80 * h), (1.39 * r, 0.90 * h)),
        ((1.39 * r, 0.90 * h), (1.55 * r, 0.51 * h)),
        ((1.55 * r, 0.51 * h), (0.83 * r, 0.38 * h)),
    ]:
        rod(
            "Copper jug • handle",
            (x + start[0], y, 1.848 + start[1]),
            (x + end[0], y, 1.848 + end[1]),
            0.006,
            "hammered copper",
        )

# The cooker is partly visible between the sink and the slicer at 4:52.
# The cooker sits between the end of the return and the rear blind corner.
active = kitchen
range_y = 4.474
box("Range • enamel surround", (4.278, range_y, 0.477), (0.036, 0.574, 0.775), "iron edge")
box("Range • kick plate", (4.291, range_y, 0.061), (0.028, 0.568, 0.102), "ink")
box("Oven • door", (4.251, range_y, 0.402), (0.032, 0.553, 0.559), "brushed alloy", 0.014)
box("Oven • window gasket", (4.233, range_y, 0.398), (0.009, 0.49, 0.388), "ink", 0.004)
box("Oven • smoked glass", (4.228, range_y, 0.398), (0.006, 0.45, 0.340), "smoked glass", 0.002)
for sign in (-1, 1):
    rod(
        "Oven • handle mount",
        (4.24, range_y + sign * 0.212, 0.636),
        (4.188, range_y + sign * 0.212, 0.636),
        0.016,
        "iron",
    )
rod(
    "Oven • rail",
    (4.186, range_y - 0.234, 0.636),
    (4.186, range_y + 0.234, 0.636),
    0.015,
    "brushed alloy",
)
box("Range • fascia", (4.25, range_y, 0.781), (0.028, 0.567, 0.147), "brushed alloy")
for i in (-2, -1, 0, 1, 2):
    y = range_y + i * 0.105
    rod("Range • dial bezel", (4.237, y, 0.786), (4.227, y, 0.786), 0.034, "iron edge")
    rod("Range • dial", (4.228, y, 0.786), (4.197, y, 0.786), 0.028, "ink")
    box("Range • dial index", (4.196, y, 0.802), (0.002, 0.003, 0.016), "warm white", 0.0008)
box("Range • steel hob", (4.594, range_y, 0.918), (0.627, 0.574, 0.023), "brushed alloy")
for x in (4.45, 4.74):
    for y in (range_y - 0.137, range_y + 0.137):
        profile(
            "Range • burner",
            (x, y, 0.929),
            [(0, 0.075), (0.007, 0.076), (0.013, 0.059), (0.014, 0)],
            "iron",
        )
        cyl("Range • burner cap", (x, y, 0.948), 0.050, 0.011, "ink")
        for angle in (0, pi / 2, pi, 3 * pi / 2):
            support = box(
                "Range • trivet",
                (x + 0.089 * cos(angle), y + 0.089 * sin(angle), 0.949),
                (0.071, 0.012, 0.039),
                "iron",
                0.004,
            )
            support.rotation_euler.z = angle

active = props
# Kettle with a rolled seam, stepped lid, curved bail and an open spout.
kx, ky, kz = 4.45, range_y + 0.137, 0.968
profile(
    "Kettle • belly",
    (kx, ky, kz),
    [
        (0, 0),
        (0, 0.072),
        (0.008, 0.095),
        (0.042, 0.107),
        (0.072, 0.106),
        (0.104, 0.093),
        (0.122, 0.068),
        (0.127, 0.052),
        (0.127, 0),
    ],
    "ink",
    48,
)
for z, r in ((0.016, 0.099), (0.117, 0.078)):
    profile(
        "Kettle • seam", (kx, ky, kz + z), [(0, r), (0.002, r + 0.002), (0.005, r)], "brushed alloy"
    )
profile(
    "Kettle • lid",
    (kx, ky, kz + 0.126),
    [(0, 0.060), (0.005, 0.059), (0.012, 0.043), (0.016, 0)],
    "iron edge",
)
profile(
    "Kettle • knob",
    (kx, ky, kz + 0.14),
    [(0, 0.01), (0.013, 0.009), (0.019, 0.021), (0.028, 0.018), (0.029, 0)],
    "timber",
)
spout = profile(
    "Kettle • flared spout",
    (kx - 0.071, ky - 0.046, kz + 0.052),
    [(0, 0.028), (0.049, 0.018), (0.097, 0.012), (0.106, 0.016), (0.106, 0.012), (0.063, 0.010)],
    "iron",
)
spout.rotation_euler = Vector((-0.84, -0.55, 0.96)).to_track_quat("Z", "Y").to_euler()
for sign in (-1, 1):
    rod(
        "Kettle • hinge",
        (kx, ky + sign * 0.082, kz + 0.098),
        (kx, ky + sign * 0.097, kz + 0.098),
        0.014,
        "brushed alloy",
    )
bail = [(kx, ky + 0.09 * cos(i * pi / 14), kz + 0.10 + 0.148 * sin(i * pi / 14)) for i in range(15)]
for i, (a, b) in enumerate(zip(bail, bail[1:])):
    rod("Kettle • bail", a, b, 0.009 if 4 <= i < 10 else 0.005, "ink")

# Utensils and the hanging round copper pan under the shelf.
profile(
    "Utensil crock",
    (4.791, 5.05, 0.908),
    [
        (0, 0),
        (0, 0.066),
        (0.142, 0.074),
        (0.146, 0.070),
        (0.146, 0.064),
        (0.009, 0.058),
        (0.009, 0),
    ],
    "cream enamel",
)
for i in range(4):
    offset = (i - 1.5) * 0.045
    end = (4.79 + 0.027 * cos(i * 3), 5.05 + offset, 1.187 + 0.021 * (i % 3))
    rod("Wooden spoon • shaft", (4.79, 5.05 + offset * 0.22, 0.95), end, 0.007, "oak top")
    spoon = oval(
        "Wooden spoon • head", end, (0.010, 0.024, 0.043), "end grain" if i % 2 else "oak top"
    )
    spoon.rotation_euler.x = -offset * 3
rod("Copper pan • wall peg", (4.929, 5.15, 1.615), (4.85, 5.15, 1.615), 0.009, "iron")
rod("Copper pan • eye", (4.866, 5.15, 1.615), (4.866, 5.15, 1.562), 0.013, "hammered copper")
pan = profile(
    "Hanging copper pan",
    (4.902, 5.15, 1.432),
    [
        (0, 0),
        (0, 0.114),
        (0.009, 0.136),
        (0.04, 0.149),
        (0.048, 0.146),
        (0.044, 0.140),
        (0.014, 0.117),
        (0.012, 0),
    ],
    "hammered copper",
    48,
)
pan.rotation_euler.y = -pi / 2

# Small items on the windowsills and around the sink.
for x, mat in ((1.53, "cream enamel"), (1.68, "pewter"), (1.82, "cream enamel")):
    profile(
        "Sill • small pot",
        (x, 5.454, 1.125),
        [
            (0, 0),
            (0, 0.034),
            (0.070, 0.046),
            (0.075, 0.048),
            (0.078, 0.041),
            (0.016, 0.030),
            (0.016, 0),
        ],
        mat,
    )
profile(
    "Sill • shallow dish",
    (3.756, 5.45, 1.125),
    [(0, 0), (0, 0.036), (0.016, 0.066), (0.023, 0.065), (0.013, 0.047), (0.01, 0)],
    "cream enamel",
)
profile(
    "Sill • turned candlestick",
    (4.363, 5.46, 1.125),
    [
        (0, 0),
        (0, 0.039),
        (0.012, 0.038),
        (0.018, 0.019),
        (0.033, 0.012),
        (0.12, 0.009),
        (0.131, 0.023),
        (0.14, 0.016),
        (0.18, 0.018),
        (0.18, 0),
    ],
    "hammered copper",
)
cyl("Candlestick • taper", (4.363, 5.46, 1.349), 0.012, 0.091, "paper")
box("Sink • green scourer", (3.205, 5.163, 0.916), (0.068, 0.105, 0.017), "forest", 0.008)
box("Sink • sponge", (3.205, 5.163, 0.932), (0.068, 0.105, 0.017), "butter", 0.008)
cyl("Wash counter • orange saucer", (3.902, 4.978, 0.915), 0.063, 0.014, "red")
profile(
    "Wash counter • condiment jar",
    (3.902, 4.978, 0.922),
    [(0, 0), (0, 0.036), (0.052, 0.037), (0.061, 0.030), (0.061, 0)],
    "cream enamel",
)
cyl("Condiment jar • lid", (3.902, 4.978, 0.988), 0.034, 0.012, "ink")

# The counter carries a second mortar, a long pestle and a clamp jar at 4:49.
profile(
    "Second mortar",
    (4.42, 2.373, 0.908),
    [
        (0, 0),
        (0, 0.055),
        (0.031, 0.054),
        (0.084, 0.081),
        (0.108, 0.085),
        (0.109, 0.069),
        (0.07, 0.057),
        (0.045, 0),
    ],
    "iron edge",
)
rod("Second mortar • pestle", (4.411, 2.36, 0.967), (4.494, 2.416, 1.074), 0.018, "slate")
oval("Second mortar • grinding end", (4.411, 2.36, 0.967), (0.027, 0.027, 0.034), "slate")
profile(
    "Window counter • preserving jar",
    (4.326, 2.119, 0.908),
    [(0, 0), (0, 0.048), (0.09, 0.048), (0.102, 0.037), (0.109, 0.037)],
    "clear glass",
)
cyl("Preserving jar • lid", (4.326, 2.119, 1.022), 0.042, 0.012, "cream enamel")
rod("Preserving jar • wire clip", (4.278, 2.119, 0.989), (4.285, 2.119, 1.026), 0.003, "pewter")
box("Pump • white label", (4.30, 2.262, 0.974), (0.003, 0.031, 0.047), "cream enamel", 0.001)
diamond = box("Pump • coral diamond", (4.298, 2.262, 0.976), (0.002, 0.014, 0.014), "red", 0.0005)
diamond.rotation_euler.x = pi / 4
# Small items visible on the back counter in the 0:24 and 4:52 shots.
# Upturned tumblers rest beside the plates on the ribbed draining board.
for x, y in [(2.131, 5.179), (2.205, 5.114), (2.112, 5.033)]:
    profile(
        "Drainer • inverted tumbler",
        (x, y, 0.921),
        [
            (0, 0.037),
            (0.109, 0.029),
            (0.112, 0),
            (0.104, 0),
            (0.103, 0.026),
            (0, 0.034),
            (0, 0.037),
        ],
        "clear glass",
    )
    cyl("Tumbler • thick foot", (x, y, 1.031), 0.029, 0.005, "clear glass")

# The black handle and glass body are visible past the copper pan.
px, py = 4.043, 4.975
profile(
    "Coffee press • glass jug",
    (px, py, counter_height),
    [(0, 0), (0, 0.054), (0.16, 0.055), (0.164, 0.052), (0.014, 0.049), (0.014, 0)],
    "clear glass",
)
for z in (0.916, 1.026):
    profile(
        "Coffee press • band",
        (px, py, z),
        [(0, 0.054), (0, 0.057), (0.012, 0.057), (0.012, 0.054)],
        "brushed alloy",
    )
for z in (0.938, 1.032):
    rod("Coffee press • handle mount", (px + 0.05, py, z), (px + 0.089, py, z), 0.007, "ink")
rod("Coffee press • handle", (px + 0.089, py, 0.936), (px + 0.089, py, 1.035), 0.009, "ink")
cyl("Coffee press • filter", (px, py, 0.942), 0.047, 0.009, "pewter")
rod("Coffee press • plunger", (px, py, 0.943), (px, py, 1.102), 0.004, "brushed alloy")
profile(
    "Coffee press • lid",
    (px, py, 1.068),
    [(0, 0), (0, 0.058), (0.009, 0.058), (0.014, 0.037), (0.014, 0)],
    "brushed alloy",
)
oval("Coffee press • knob", (px, py, 1.1), (0.017, 0.017, 0.012), "ink")
profile(
    "Wash counter • white bottle",
    (4.202, 5.007, counter_height),
    [(0, 0), (0, 0.031), (0.124, 0.031), (0.144, 0.017), (0.153, 0.016), (0.153, 0)],
    "cream enamel",
)
cyl("White bottle • cap", (4.202, 5.007, 1.067), 0.018, 0.016, "pewter")


# Wire skimmers among the implements in the corner by the cooker.
def wire_loop(name, center, radius, tilt, wire):
    bpy.ops.mesh.primitive_torus_add(
        location=center,
        rotation=(0, tilt, 0),
        major_radius=radius,
        minor_radius=wire,
        major_segments=28,
        minor_segments=6,
    )
    return finish(bpy.context.object, name, "brushed alloy")


profile(
    "Skimmer pot",
    (4.709, 4.869, counter_height),
    [
        (0, 0),
        (0, 0.063),
        (0.152, 0.067),
        (0.158, 0.065),
        (0.158, 0.057),
        (0.013, 0.056),
        (0.013, 0),
    ],
    "celadon",
)
for sign in (-1, 1):
    center = Vector((4.686 + sign * 0.052, 4.87 + sign * 0.053, 1.299 + sign * 0.054))
    rod("Wire skimmer • handle", (4.709, 4.869, 0.95), center, 0.005, "timber")
    for r in (0.025, 0.048, 0.071):
        wire_loop("Wire skimmer • basket", center, r, pi / 2, 0.0018)
    for i in range(4):
        a = i * pi / 4
        delta = Vector((0, 0.071 * cos(a), 0.071 * sin(a)))
        rod("Wire skimmer • spoke", center - delta, center + delta, 0.0016, "brushed alloy")

# The copper pot behind the tub contains a nested metal insert and a long spoon.
profile(
    "Window counter • copper pot",
    (4.514, 2.082, counter_height),
    [
        (0, 0),
        (0, 0.081),
        (0.017, 0.098),
        (0.106, 0.112),
        (0.112, 0.115),
        (0.113, 0.106),
        (0.024, 0.094),
        (0.014, 0),
    ],
    "hammered copper",
    48,
)
profile(
    "Copper pot • steel insert",
    (4.514, 2.082, counter_height),
    [
        (0.032, 0),
        (0.052, 0.075),
        (0.103, 0.096),
        (0.121, 0.101),
        (0.126, 0.108),
        (0.13, 0.108),
        (0.13, 0.096),
        (0.065, 0.071),
        (0.039, 0),
    ],
    "brushed alloy",
    48,
)
for y in (1.963, 2.201):
    box("Copper pot • ear handle", (4.514, y, 1.001), (0.081, 0.037, 0.012), "iron edge", 0.005)
oval("Pot spoon • bowl", (4.521, 2.082, 0.958), (0.022, 0.032, 0.010), "pewter")
rod("Pot spoon • handle", (4.521, 2.082, 0.959), (4.446, 1.969, 1.126), 0.005, "brushed alloy")
# The inner corner also holds a small red-brown mortar and a pale folded cloth.
profile(
    "Clay mortar",
    (4.595, 2.326, counter_height),
    [
        (0, 0),
        (0, 0.045),
        (0.025, 0.046),
        (0.083, 0.070),
        (0.097, 0.072),
        (0.098, 0.06),
        (0.046, 0.036),
        (0.037, 0),
    ],
    "clay A",
)
rod("Clay mortar • wooden pestle", (4.595, 2.326, 0.955), (4.672, 2.378, 1.18), 0.016, "timber")
folded_cloth(
    "Window counter • yellow cloth", (3.725, 2.142, counter_height), 0.075, 0.102, "butter"
)
# Only the keypad and a sliver of the dark case show between the vase and
# the tub. Model it as a cordless handset resting in a silver charging dock.
box("Counter phone • dock", (4.184, 2.082, 0.926), (0.148, 0.109, 0.037), "pewter", 0.016)
box("Counter phone • cradle", (4.201, 2.082, 0.954), (0.093, 0.086, 0.052), "ink", 0.012)
phone_center = Vector((4.173, 2.082, 1.026))
tilt = 0.47


def handset_part(label, x, y, z, size, mat, bevel):
    center = phone_center + Vector(
        (x * cos(tilt) + z * sin(tilt), y, z * cos(tilt) - x * sin(tilt))
    )
    part = box("Counter phone • " + label, center, size, mat, bevel)
    part.rotation_euler.y = tilt


handset_part("handset", 0, 0, 0, (0.027, 0.057, 0.163), "ink", 0.013)
handset_part("display", -0.014, 0, 0.035, (0.003, 0.043, 0.029), "olive glaze", 0.001)
for i in range(3):
    handset_part(
        "speaker grille", -0.0135, 0, 0.059 + i * 0.004, (0.002, 0.028, 0.002), "pewter", 0.0007
    )
    for j in range(4):
        handset_part(
            "key",
            -0.015,
            (i - 1) * 0.014,
            0.001 - j * 0.012,
            (0.005, 0.011, 0.008),
            "cream enamel",
            0.002,
        )

# Group the smaller objects in front of and behind the nested copper pot.
profile(
    "Counter • dark canister",
    (4.747, 2.164, counter_height),
    [(0, 0), (0, 0.046), (0.14, 0.043), (0.145, 0.046), (0.15, 0.046), (0.15, 0)],
    "navy canvas",
)
cyl("Canister • brass lid", (4.747, 2.164, 1.064), 0.047, 0.014, "brass")
box("Canister • ivory label", (4.703, 2.164, 0.991), (0.004, 0.035, 0.049), "paper", 0.002)
for i in range(2):
    box(
        "Canister • label rule",
        (4.700, 2.164, 0.982 + 0.013 * i),
        (0.002, 0.025, 0.002),
        "navy canvas",
        0.0006,
    )

# Inside the jar the contents sit just below the curved shoulder.
cyl("Preserving jar • dark contents", (4.326, 2.119, 0.949), 0.043, 0.079, "firebrick")
profile(
    "Preserving jar • gasket",
    (4.326, 2.119, 1.012),
    [(0, 0.04), (0.006, 0.044), (0.008, 0.04)],
    "red",
)
rod("Soap pump • dip tube", (4.337, 2.262, 0.918), (4.337, 2.262, 1.046), 0.0025, "cream enamel")
cyl("Soap pump • liquid", (4.337, 2.262, 0.944), 0.034, 0.067, "celadon")
for z in (0.953, 0.994):
    box("Pump • blue stripe", (4.297, 2.262, z), (0.002, 0.029, 0.003), "blue cloth", 0.0008)
# White flared lip, including the short end returns of the open bin.
for sign in (-1, 1):
    box(
        "White tub • rolled lip",
        (3.914, 2.139 + sign * 0.093, 1.012),
        (0.279, 0.014, 0.009),
        "warm white",
        0.004,
    )
    box(
        "White tub • rolled end",
        (3.914 + sign * 0.134, 2.139, 1.012),
        (0.012, 0.184, 0.009),
        "warm white",
        0.004,
    )

# The near-black and pale yellow folds sit together beside the pump.
folded_cloth("Window • indigo napkin", (3.604, 2.143, counter_height), 0.123, 0.096, "navy canvas")
folded_cloth(
    "Window • second fold", (3.604, 2.142, counter_height + 0.012), 0.116, 0.081, "blue cloth"
)
for y in (2.122, 2.147, 2.172):
    rod("Napkin • woven edge", (3.549, y, 0.92), (3.550, y + 0.011, 0.937), 0.0018, "paper")

# A small group of implements and a white parcel at the far side of the slicer.
profile(
    "Slicer • steel utensil cup",
    (4.789, 2.852, counter_height),
    [(0, 0), (0, 0.054), (0.109, 0.058), (0.119, 0.06), (0.122, 0.055), (0.012, 0.05), (0.012, 0)],
    "brushed alloy",
)
for i in range(3):
    x = 4.774 + 0.018 * i
    top = Vector((x, 2.852 + (i - 1) * 0.058, 1.145 + 0.017 * cos(i * 2.1)))
    rod("Utensil cup • spoon", (x, 2.852, 0.931), top, 0.0045, "brushed alloy")
    head = oval("Utensil cup • spoon bowl", top, (0.006, 0.019, 0.032), "brushed alloy")
    head.rotation_euler.x = (1 - i) * 0.3

# The little dishes and spoons follow the line of the wall below the window.
for i in range(3):
    profile(
        "Window • dipping dish",
        (4.806, 2.584, counter_height + 0.014 * i),
        [
            (0, 0),
            (0, 0.031),
            (0.016, 0.051),
            (0.038, 0.063),
            (0.041, 0.059),
            (0.027, 0.049),
            (0.008, 0.027),
            (0.008, 0),
        ],
        ("celadon", "cream enamel", "blue cloth")[i],
    )
oval("Dipping dish • spoon bowl", (4.796, 2.591, 0.954), (0.012, 0.021, 0.004), "brushed alloy")
rod(
    "Dipping dish • spoon handle",
    (4.796, 2.586, 0.954),
    (4.874, 2.51, 1.035),
    0.0035,
    "brushed alloy",
)
# The pale folded wrapping behind the slicer is visible in the earlier wide shots.
folded_cloth("Slicer • deli paper", (4.541, 3.998, counter_height), 0.346, 0.238, "paper")
for i in range(5):
    piece = oval(
        "Deli paper • slices",
        (4.487 + 0.023 * i, 3.99 + 0.007 * sin(i), 0.931 + 0.003 * i),
        (0.051, 0.061, 0.005),
        "clay B" if i % 2 else "clay A",
    )
    piece.rotation_euler.y = -0.10
for sign in (-1, 1):
    fold = folded_cloth(
        "Deli paper • turned edge",
        (4.541, 3.998 + sign * 0.092, 0.934),
        0.321,
        0.067,
        "cream enamel",
    )
    fold.rotation_euler.x = sign * 0.74


# The red wheel and black knob on the slicer face the camera in the wide shot.
rod("Slicer • red wheel", (4.437, 3.375, 1.10), (4.376, 3.375, 1.10), 0.038, "pepper skin")
oval("Slicer • enamel badge", (4.66, 3.487, 1.095), (0.042, 0.005, 0.019), "blue cloth")
oval("Slicer • badge center", (4.66, 3.482, 1.095), (0.028, 0.004, 0.009), "red")

active = prep
# A wood-handled fork lies between the produce bowl and the cutting board.
box("Table fork • handle", (2.278, 1.773, 0.908), (0.024, 0.103, 0.016), "timber", 0.007)
for y in (1.743, 1.803):
    cyl("Table fork • pin", (2.278, y, 0.916), 0.002, 0.001, "brushed alloy", 12)
rod("Table fork • neck", (2.278, 1.734, 0.907), (2.278, 1.673, 0.903), 0.004, "brushed alloy")
box("Table fork • shoulder", (2.278, 1.664, 0.903), (0.025, 0.021, 0.004), "brushed alloy", 0.002)
for i in range(4):
    x = 2.278 + (i - 1.5) * 0.007
    rod("Table fork • tine", (x, 1.656, 0.903), (x, 1.620, 0.906), 0.0015, "brushed alloy")

# Long bread knife and the wedges and strips left after trimming the cheeses.
box("Bread knife • walnut grip", (3.194, 1.47, 0.911), (0.121, 0.03, 0.022), "end grain", 0.008)
box("Bread knife • blade", (2.998, 1.47, 0.905), (0.275, 0.03, 0.003), "brushed alloy", 0.001)
for i in range(24):
    oval(
        "Bread knife • scallop",
        (2.87 + i * 0.011, 1.455, 0.905),
        (0.006, 0.003, 0.0015),
        "brushed alloy",
        1,
    )
for i in range(3):
    offcut = box(
        "Cheese • rind trimming",
        (3.259 + i * 0.022, 1.927, 0.905),
        (0.012, 0.081, 0.010),
        "Asiago" if i % 2 else "paper",
        0.002,
    )
    offcut.rotation_euler.z = 0.23 * (i - 1)


# Polar sections keep the rind on the outer arc of the cut wedge.
def cheese_wedge(name, center, radius, height, mat, turn):
    arc = [(radius * cos(i * pi / 36), radius * sin(i * pi / 36)) for i in range(-6, 7)]
    points = [(0, 0), *arc]
    n = len(points)
    faces = [tuple(reversed(range(n))), tuple(range(n, 2 * n))]
    faces.extend((i, (i + 1) % n, n + (i + 1) % n, n + i) for i in range(n))
    mesh = bpy.data.meshes.new(name)
    mesh.from_pydata([(x, y, z) for z in (0, height) for x, y in points], [], faces)
    wedge = finish(bpy.data.objects.new(name, mesh), name, mat, 0.0015)
    wedge.location = center
    wedge.rotation_euler.z = turn
    mesh.materials.append(palette["crust"])
    for face in mesh.polygons[3:-1]:
        face.material_index = 1


cheese_wedge("Asiago wedge", (3.235, 2.035, 0.90), 0.12, 0.056, "Asiago", 0.36)

# Raised patterned rims, more small citrus and the extra black plate at the front.
small_dish("Second dark plate", 1.795, 1.496, 0.099, 0.018, "iron edge")
for i in range(11):
    a = i * 2.40
    radius = 0.04 * (i**0.5)
    oval(
        "Produce bowl • apricot",
        (1.91 + radius * cos(a), 1.8 + radius * sin(a), 1.125 - 0.005 * i),
        (0.031, 0.032, 0.030),
        ("kimchi rib", "gold", "red")[i % 3],
    )
profile(
    "Produce bowl • patterned rim",
    (1.91, 1.80, 0.904),
    [
        (0.113, 0.244),
        (0.119, 0.251),
        (0.122, 0.244),
        (0.118, 0.218),
        (0.113, 0.220),
        (0.113, 0.244),
    ],
    "celadon",
    64,
)
for i in range(36):
    a = i * pi / 18
    brush = oval(
        "Produce bowl • painted scallop",
        (1.91 + 0.235 * cos(a), 1.8 + 0.235 * sin(a), 1.024),
        (0.003, 0.012, 0.0015),
        "blue cloth",
        1,
    )
    brush.rotation_euler.z = a + 0.45
profile(
    "Olive bowl • dark rim",
    (3.48, 1.72, 0.90),
    [(0.055, 0.115), (0.066, 0.122), (0.070, 0.12), (0.068, 0.113), (0.060, 0.112)],
    "ink",
    48,
)
for i in range(15):
    a = i * 2.40
    radius = 0.019 * (i**0.5)
    oval(
        "Olive bowl • top layer",
        (3.48 + radius * cos(a), 1.72 + radius * sin(a), 0.965 + 0.003 * cos(i)),
        (0.015, 0.012, 0.012),
        "charcoal",
    )
for i in range(6):
    a = i * pi / 3
    pepper = oval(
        "Red chillies",
        (3.659 + 0.018 * cos(a), 1.436 + 0.014 * sin(a), 0.910 + 0.004 * i),
        (0.052, 0.009, 0.009),
        "pepper skin",
    )
    pepper.rotation_euler.z = 0.27 * sin(a)

# The dark bowl beside the vase holds pale and golden rounds. The adjacent
# dish is heaped with papery pink bulbs, interpreted here as shallots.
small_dish("Egg bowl", 3.782, 1.722, 0.103, 0.060, "ink")
for i, (dx, dy, z) in enumerate(
    [
        (-0.035, 0.024, 0.951),
        (0.028, 0.036, 0.953),
        (0.044, -0.027, 0.952),
        (-0.015, -0.039, 0.954),
        (-0.055, -0.016, 0.963),
        (0.002, 0.002, 0.991),
    ]
):
    egg = oval(
        "Egg bowl • egg",
        (3.782 + dx, 1.722 + dy, z),
        (0.024, 0.024, 0.032),
        ("paper", "warm white", "oak top")[i % 3],
    )
    egg.rotation_euler = (0.45 * sin(i), 0.68 * cos(i), i)

small_dish("Shallot bowl", 4.356, 1.589, 0.113, 0.064, "olive glaze")
for i in range(11):
    a = i * 2.4
    distance = 0.024 * (i**0.5)
    x, y = 4.356 + distance * cos(a), 1.589 + distance * sin(a)
    z = 0.942 + 0.038 * (1 - i / 11)
    bulb = profile(
        "Shallot • bulb",
        (x, y, z),
        [
            (0, 0),
            (0.003, 0.012),
            (0.021, 0.023),
            (0.032, 0.022),
            (0.047, 0.011),
            (0.059, 0.005),
            (0.061, 0),
        ],
        ("shallot", "rose skin", "clay B")[i % 3],
        12,
    )
    bulb.rotation_euler.y = 0.42 * sin(a)
    bulb.rotation_euler.z = a
    tip = bulb.location + bulb.rotation_euler.to_matrix() @ Vector((0, 0, 0.057))
    rod(
        "Shallot • dry tip",
        tip,
        tip + Vector((0.005 * cos(a), 0.005 * sin(a), 0.012)),
        0.003,
        "paper",
    )

# Painted bands on the olive bowl and a few pieces left on the side plate.
for z, r, mat in [(0.026, 0.078, "ink"), (0.037, 0.091, "clay A"), (0.048, 0.103, "forest")]:
    profile(
        "Olive bowl • painted band", (3.48, 1.72, 0.9), [(z, r), (z + 0.006, r + 0.008)], mat, 48
    )
for i in range(5):
    oval(
        "Side plate • olive pits",
        (3.51 + 0.012 * cos(i * 2.4), 1.49 + 0.019 * sin(i * 2.4), 0.909),
        (0.007, 0.004, 0.004),
        "firebrick",
        1,
    )

active = props
# The sandwich and serving props were modeled on a 90 cm reference plane.
for item in prep.objects:
    item.location.z += counter_height - 0.90

# Sideboard has open end shelves, a lower stretcher and a small mottled pot.
box("Sideboard • lower stretcher", (0.36, 1.44, 0.180), (0.053, 1.43, 0.068), "end grain")
for z in (0.074, 0.312):
    box("Sideboard • end shelf", (0.36, 2.02, z), (0.402, 0.279, 0.027), "timber")
for i in range(4):
    h = 0.17 + 0.022 * (i % 3)
    box(
        "Sideboard • shelved book",
        (0.36, 1.914 + i * 0.056, 0.326 + h / 2),
        (0.216, 0.047, h),
        ("blue cloth", "ink", "sage", "paper")[i],
        0.003,
    )
profile(
    "Sideboard • speckled pot",
    (0.196, 1.386, 0.76),
    [
        (0, 0),
        (0, 0.051),
        (0.034, 0.072),
        (0.081, 0.062),
        (0.098, 0.041),
        (0.123, 0.053),
        (0.123, 0.043),
        (0.095, 0.033),
        (0.035, 0),
    ],
    "slate",
)
for i in range(16):
    a = i * 2.4
    oval(
        "Sideboard • pot glaze",
        (0.196 + 0.067 * cos(a), 1.386 + 0.067 * sin(a), 0.806 + 0.018 * sin(i)),
        (0.007, 0.006, 0.009),
        "paper",
        1,
    )
box(
    "Back light • switch plate",
    (0.078, 2.941, 1.266),
    (0.016, 0.088, 0.142),
    "cream enamel",
    0.006,
)
box("Back light • rocker", (0.09, 2.941, 1.266), (0.012, 0.04, 0.061), "warm white", 0.005)

active = ceiling
for x in (0.103, 4.897):
    box("Kitchen • ceiling moulding", (x, 2.75, 2.717), (0.067, 5.36, 0.066), "warm white", 0.014)
box("Kitchen • ceiling moulding", (2.5, 5.396, 2.717), (4.73, 0.068, 0.066), "warm white", 0.014)
cyl("Ceiling • circular fitting", (4.15, 4.02, 2.732), 0.192, 0.032, "iron edge", 48)
cyl("Ceiling • frosted diffuser", (4.15, 4.02, 2.712), 0.176, 0.016, "cream enamel", 48)
for x, y in [(1.3, 2.14), (3.48, 3.00), (2.27, 4.32)]:
    box("Ceiling spotlight bar", (x, y, 2.724), (0.56, 0.047, 0.049), "timber")
    for sign in (-1, 1):
        top = Vector((x + sign * 0.19, y, 2.696))
        end = top + Vector((sign * 0.037, -0.034, -0.095))
        rod("Spotlight • housing", top, end, 0.044, "hammered copper")
        rod("Spotlight • lens", end, end + (end - top).normalized() * 0.005, 0.036, "cream enamel")

# Build the hearth in elevation, then place it against the west living room wall.
active = living
pivot = bpy.data.objects.new("Fireplace assembly", None)
living.objects.link(pivot)


def arch_piece(name, a, b, inner, outer, spandrel, mat, front=-0.40):
    pts = []
    for angle, rad in [(a, inner), (b, inner), (b, outer), (a, outer)]:
        pts.append((rad * cos(angle), 0.62 + rad * sin(angle)))
    if spandrel:
        pts = [pts[3], pts[2], (pts[2][0], 2.75), (pts[3][0], 2.75)]
    vertices = [(x, y, z) for y in (front, 0.04) for x, z in pts]
    faces = [(3, 2, 1, 0), (4, 5, 6, 7)] + [
        (i, (i + 1) % 4, 4 + (i + 1) % 4, 4 + i) for i in range(4)
    ]
    mesh = bpy.data.meshes.new(name)
    mesh.from_pydata(vertices, [], faces)
    mesh.update()
    o = bpy.data.objects.new(name, mesh)
    finish(o, name, mat, 0.003)


for i in range(15):
    a = i * pi / 15
    b = (i + 1) * pi / 15
    arch_piece("Arch mortar", a, b, 0.69, 0.89, False, "arch joint")
    key = i == 7
    arch_piece(
        "Keystone" if key else "Arch stone",
        a + 0.006,
        b - 0.006,
        0.66 if key else 0.688,
        0.94 if key else 0.893,
        False,
        ("sandstone", "limestone", "honey stone", "sandstone")[i % 4],
        -0.45 if key else -0.421 - 0.005 * (i % 3),
    )
    arch_piece("Plaster breast", a, b, 0.69, 0.89, True, "butter plaster")
for sign in (-1, 1):
    for j in range(3):
        box("Arch jamb", (sign * 0.79, -0.18, (j + 0.5) * 0.205), (0.20, 0.44, 0.20), "sandstone")
    box("Chimney cheek", (sign * 0.95, -0.17, 1.375), (0.12, 0.46, 2.75), "butter plaster")
box("Smoke-black fireback", (0, 0.095, 0.75), (1.72, 0.06, 1.50), "sooted brick")
# Running bond behind the arch, with a darker center above the fuel bed.
for row in range(11):
    for column in range(6):
        left = max(-0.79, -0.79 + (column - 0.5 * (row % 2)) * 0.319)
        right = min(0.79, -0.79 + (column + 1 - 0.5 * (row % 2)) * 0.319)
        if right - left > 0.02:
            x = (left + right) / 2
            mat = "scorched brick" if abs(x) < 0.40 or (row + column) % 4 == 1 else "firebrick"
            box(
                "Firebox brick",
                (x, 0.043, 0.255 + row * 0.104),
                (right - left - 0.009, 0.045, 0.096),
                mat,
                0.005,
            )

box("Hearth plinth", (0, -0.35, 0.084), (2.01, 1.042, 0.168), "arch joint", 0.018)
for i, (left, right) in enumerate([(-1.00, -0.37), (-0.365, 0.35), (0.355, 1.00)]):
    box(
        "Hearth flagstone",
        ((left + right) / 2, -0.35, 0.182),
        (right - left, 1.05, 0.041),
        ("hearthstone", "slate", "hearthstone")[i],
        0.009,
    )

# The grate carries the skillet on its front bars with room for fuel beneath.
for x in (-0.54, 0.53):
    for y in (-0.67, -0.12):
        rod("Grate foot", (x, y, 0.203), (x, y, 0.38), 0.019, "iron")
    rod("Grate bearer", (x, -0.70, 0.369), (x, -0.09, 0.369), 0.018, "iron")
for j in range(7):
    y = -0.68 + j * 0.092
    rod("Grate crossbar", (-0.57, y, 0.391), (0.56, y, 0.391), 0.014, "iron")
for i in range(31):
    x = -0.51 + (i % 8) * 0.136 + 0.025 * sin(i * 3.4)
    y = -0.63 + (i // 8) * 0.144 + 0.021 * cos(i * 2)
    r = 0.052 + 0.016 * (i % 3)
    oval(
        "Ember • clinker",
        (x, y, 0.234),
        (r, r * 0.80, 0.033),
        ("charcoal", "ember seam", "ash", "embers", "charcoal")[i % 5],
        1,
    )
for x, y, angle in [(-0.28, -0.30, -0.13), (-0.15, -0.49, 0.14), (0.22, -0.40, -0.18)]:
    rod(
        "Split charred log",
        (x - 0.20, y - angle, 0.281),
        (x + 0.20, y + angle, 0.288),
        0.052,
        "charcoal",
    )
    rod(
        "Glowing split",
        (x - 0.13, y - angle * 0.65, 0.328),
        (x + 0.07, y + angle * 0.35, 0.333),
        0.006,
        "ember seam",
    )


def flame(name, x, y, height, radius, lean, mat):
    # Offset the successive sections for a pointed, curling silhouette.
    rings = [(0, 0.56, 0), (0.19, 1, 0), (0.55, 0.63, -0.12), (0.78, 0.31, 0.38), (1, 0.025, 1)]
    n = 9
    vertices = [
        (
            x + radius * r * cos(i * 2 * pi / n) + lean * bend,
            y + radius * 0.50 * r * sin(i * 2 * pi / n),
            0.302 + z * height,
        )
        for z, r, bend in rings
        for i in range(n)
    ]
    faces = [
        (j * n + i, j * n + (i + 1) % n, (j + 1) * n + (i + 1) % n, (j + 1) * n + i)
        for j in range(len(rings) - 1)
        for i in range(n)
    ]
    mesh = bpy.data.meshes.new(name)
    mesh.from_pydata(vertices, [], faces)
    mesh.update()
    finish(bpy.data.objects.new(name, mesh), name, mat)


for x, y, h, w, lean in [
    (-0.41, -0.30, 0.30, 0.068, 0.05),
    (-0.29, -0.22, 0.48, 0.084, -0.06),
    (-0.18, -0.34, 0.33, 0.075, 0.09),
    (-0.05, -0.18, 0.26, 0.053, 0.055),
]:
    flame("Amber flame", x, y, h, w, lean, "ember seam")
    flame("Flame heart", x, y - 0.024, h * 0.71, w * 0.63, lean * 0.55, "flame core")

for mat, strength in [("ember seam", 1.8), ("flame core", 3.2)]:
    m = palette[mat]
    m.use_nodes = True
    shader = m.node_tree.nodes.get("Principled BSDF")
    for slot in ("Base Color", "Emission Color"):
        shader.inputs[slot].default_value = m.diffuse_color
    shader.inputs["Emission Strength"].default_value = strength

pan_x, pan_y, pan_z = 0.19, -0.53, 0.405
profile(
    "Cast iron skillet",
    (pan_x, pan_y, pan_z),
    [
        (0, 0),
        (0, 0.144),
        (0.004, 0.152),
        (0.013, 0.159),
        (0.046, 0.184),
        (0.052, 0.186),
        (0.052, 0.177),
        (0.045, 0.174),
        (0.012, 0.147),
        (0.008, 0),
    ],
    "iron",
    64,
)
rod("Skillet handle neck", (0.318, -0.65, 0.446), (0.376, -0.714, 0.459), 0.023, "iron")
grip = box("Skillet handle", (0.426, -0.770, 0.467), (0.052, 0.174, 0.028), "iron", 0.012)
grip.rotation_euler = (radians(-5), 0, radians(42))
# Leave the lifting tools on the clear end of the hearth in the served scene.
folded_cloth("Hearth • folded pan cloth", (0.70, -0.61, 0.204), 0.32, 0.23, "blue cloth")
profile(
    "Cooking oil • dark bottle",
    (-0.82, -0.59, 0.203),
    [
        (0, 0),
        (0, 0.039),
        (0.016, 0.043),
        (0.171, 0.043),
        (0.20, 0.027),
        (0.214, 0.017),
        (0.266, 0.017),
        (0.266, 0),
    ],
    "forest",
)
cyl("Cooking oil • paper label", (-0.82, -0.59, 0.304), 0.0435, 0.10, "paper")
cyl("Cooking oil • cap", (-0.82, -0.59, 0.476), 0.019, 0.017, "ink")

# Join each circular perforation to its square cell. Weld shared boundaries
# before solidifying so the exported metal blade has real, open holes.
vertices, faces = [], []
for j in range(5):
    for i in range(3):
        cx, cy = 0.64 + i * 0.029, -0.785 + j * 0.029
        start = len(vertices)
        for radius, square in ((0.0145, True), (0.006, False)):
            for k in range(12):
                a = (k + 0.5) * 2 * pi / 12
                dx, dy = cos(a), sin(a)
                scale = radius / max(abs(dx), abs(dy)) if square else radius
                y = cy + dy * scale
                vertices.append((cx + dx * scale, y, 0.205 + (y + 0.80) * 0.17))
        for k in range(12):
            nxt = (k + 1) % 12
            faces.append((start + k, start + nxt, start + 12 + nxt, start + 12 + k))
mesh = bpy.data.meshes.new("Turner perforations")
mesh.from_pydata(vertices, [], faces)
bm = bmesh.new()
bm.from_mesh(mesh)
bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=0.00001)
bm.to_mesh(mesh)
bm.free()
turner = finish(
    bpy.data.objects.new("Turner blade", mesh), "Hearth • perforated turner blade", "brushed alloy"
)
turner.modifiers.new("Blade thickness", "SOLIDIFY").thickness = 0.002
rod("Turner • offset neck", (0.669, -0.657, 0.229), (0.669, -0.605, 0.257), 0.009, "brushed alloy")
rod("Turner • handle", (0.669, -0.605, 0.257), (0.669, -0.434, 0.215), 0.012, "brushed alloy")

for o in list(living.objects):
    if o != pivot:
        o.parent = pivot
pivot.location = (0.18, -1.85, 0)
pivot.rotation_euler.z = pi / 2
box("Bookcase back", (0.12, -0.39, 0.89), (0.12, 0.70, 1.78), "timber")
for z in (0.09, 0.61, 1.12, 1.70):
    box("Bookcase shelf", (0.26, -0.39, z), (0.36, 0.73, 0.06), "end grain")
z = 0.12
for i in range(9):
    h = 0.034 if i % 3 else 0.047
    x, y = 0.257, -0.39 + 0.010 * cos(i * 2.5)
    mat = ("red", "ink", "paper", "olive glaze", "blue cloth")[i % 5]
    box(
        "Stacked cookbook • cover", (x, y, z + h / 2), (0.245, 0.40 + 0.015 * sin(i), h), mat, 0.003
    )
    box(
        "Stacked cookbook • spine label",
        (x + 0.123, y + 0.04, z + h / 2),
        (0.004, 0.19, h * 0.43),
        "paper",
        0.001,
    )
    z += h
for j in range(1, 3):
    for i in range(6):
        h = 0.25 + 0.045 * ((i + j) % 4)
        z = (0.12, 0.64, 1.15)[j]
        box(
            "Book",
            (0.26, -0.65 + i * 0.09, z + h / 2),
            (0.23, 0.077, h),
            ("blue cloth", "paper", "red", "olive glaze")[(i + j) % 4],
        )

# The reverse angle at 3:00 catches the cupboard glazing, paneled door and crock.
for y in (-0.73, -0.05):
    box("Bookcase • glazed door stile", (0.436, y, 1.158), (0.033, 0.041, 1.058), "end grain")
for z in (0.65, 1.68):
    box("Bookcase • glazed door rail", (0.436, -0.39, z), (0.033, 0.68, 0.042), "end grain")
box("Bookcase • glazing", (0.43, -0.39, 1.164), (0.005, 0.646, 0.977), "clear glass")
box("Hearth room • paneled door", (0.078, 0.373, 1.023), (0.017, 0.75, 2.044), "cream enamel")
for y in (0.003, 0.373, 0.743):
    box("Hearth door • stile", (0.092, y, 1.022), (0.015, 0.055, 2.044), "warm white", 0.003)
for z in (0.08, 0.89, 1.96):
    box("Hearth door • rail", (0.092, 0.373, z), (0.015, 0.73, 0.080), "warm white", 0.003)
oval("Hearth door • brass knob", (0.124, 0.687, 0.97), (0.030, 0.025, 0.025), "hammered copper")
crock = profile(
    "Hearth • stoneware crock",
    (0.28, 0.126, 0),
    [
        (0, 0),
        (0, 0.082),
        (0.019, 0.092),
        (0.175, 0.100),
        (0.193, 0.088),
        (0.227, 0.084),
        (0.236, 0.098),
        (0.243, 0.095),
        (0.240, 0.082),
        (0.214, 0.075),
        (0.035, 0.078),
        (0.035, 0),
    ],
    "cream enamel",
)
crock.data.materials.append(palette["end grain"])
for face in crock.data.polygons:
    if face.center.z > 0.173:
        face.material_index = 1
rod("Hearth crock • iron", (0.30, 0.14, 0.045), (0.274, 0.145, 0.313), 0.005, "iron")
bpy.ops.mesh.primitive_torus_add(
    location=(0.273, 0.145, 0.328),
    rotation=(0, pi / 2, 0),
    major_radius=0.014,
    minor_radius=0.003,
    major_segments=16,
    minor_segments=6,
)
finish(bpy.context.object, "Hearth crock • iron loop", "iron")

# Low seating across from the fire. The entrance and serving aisle stay open.
box("Wool rug • woven border", (2.35, -1.69, 0.007), (2.45, 1.95, 0.014), "olive glaze", 0.006)
box("Wool rug • field", (2.35, -1.69, 0.016), (2.29, 1.79, 0.008), "sage", 0.003)
for x in (1.32, 3.38):
    box("Rug band", (x, -1.69, 0.021), (0.035, 1.74, 0.003), "olive glaze", 0.001)
# In the close-up at 4:14 the cook kneels on a dark pad edged in pale piping.
# A rounded rectangle in horizontal rings keeps the seams aligned at the corners.
rings = [
    (0.021, 0.031),
    (0.029, 0.059),
    (0.054, 0.081),
    (0.066, 0.083),
    (0.071, 0.083),
    (0.085, 0.081),
    (0.107, 0.056),
    (0.113, 0.024),
]
vertices = []
for z, r in rings:
    for corner in range(4):
        for step in range(7):
            a = pi / 2 * (corner + step / 6)
            x = 0.145 if corner in (0, 3) else -0.145
            y = 0.213 if corner in (0, 1) else -0.213
            vertices.append((x + r * cos(a), y + r * sin(a), z))
n = 28
faces = [
    (i + j * n, (i + 1) % n + j * n, (i + 1) % n + (j + 1) * n, i + (j + 1) * n)
    for j in range(len(rings) - 1)
    for i in range(n)
]
faces.extend([tuple(reversed(range(n))), tuple(range(len(vertices) - n, len(vertices)))])
pad_mesh = bpy.data.meshes.new("Piped cushion")
pad_mesh.from_pydata(vertices, [], faces)
pad = finish(bpy.data.objects.new("Kneeler", pad_mesh), "Hearth • kneeling cushion", "navy canvas")
pad.location = (1.498, -2.406, 0)
pad.rotation_euler.z = pi / 2 - 0.05
pad_mesh.materials.append(palette["cream enamel"])
for face in pad_mesh.polygons:
    face.use_smooth = True
    if face.index // n == 3:
        face.material_index = 1

cx, cy = 3.75, -1.52
for x in (cx - 0.29, cx + 0.28):
    for y in (cy - 0.32, cy + 0.32):
        box("Armchair foot", (x, y, 0.105), (0.075, 0.075, 0.21), "timber")
box("Armchair frame", (cx, cy, 0.245), (0.83, 0.90, 0.17), "timber", 0.035)
box("Armchair seat", (cx - 0.035, cy, 0.395), (0.72, 0.70, 0.18), "blue cloth", 0.075)
back = box("Armchair back", (cx + 0.32, cy, 0.62), (0.20, 0.84, 0.66), "blue cloth", 0.08)
back.rotation_euler.y = 0.11
for y in (cy - 0.397, cy + 0.397):
    box("Armchair arm", (cx - 0.005, y, 0.475), (0.79, 0.14, 0.30), "blue cloth", 0.055)
cyl("Side table top", (3.64, -0.65, 0.45), 0.235, 0.045, "timber")
cyl("Side table stem", (3.64, -0.65, 0.24), 0.037, 0.40, "end grain")
cyl("Side table base", (3.64, -0.65, 0.034), 0.155, 0.055, "end grain")
box("Book • cloth cover", (3.64, -0.65, 0.495), (0.22, 0.157, 0.042), "red", 0.007)
box("Book • page edges", (3.64, -0.653, 0.497), (0.215, 0.157, 0.024), "paper", 0.002)

run_path(str(OUT / "source/exterior.py"))["build_exterior"](palette, material, exterior, roof)

active = garden
for i in range(9):
    box("Porch path", (2.94, -6.13 - 0.687 * i, -0.189), (1.55, 0.652, 0.052), "sandstone", 0.02)
for i in range(7):
    for x in (0.05 + 0.225 * i, 4.49 + 0.175 * i):
        oval(
            "Porch • border",
            (x, -4.31 + 0.15 * cos(i * 4), -0.089),
            (0.285, 0.276, 0.26 + 0.12 * sin(i * 5)),
            ("sage", "forest", "leaf")[i % 3],
            1,
        )
for i in range(12):
    oval(
        "Garden • south hedge",
        (-5.2 + i * 1.62, -13.6 + cos(i), 0.30),
        (1.53, 1.17, 1.35 + 0.41 * sin(i)),
        ("sage", "forest", "leaf")[i % 3],
        2,
    )
box("Distant grass", (1, 4, -0.24), (75, 75, 0.10), "sage", 0)
# Continue the back step into the render-only garden beyond the cottage.
for i in range(9):
    box(
        "Garden path",
        (-2.51 - 0.687 * i, 3.76 + 0.064 * sin(i), -0.189),
        (0.652, 1.24, 0.052),
        "sandstone",
        0.02,
    )
for side in (-1, 1):
    for i in range(9):
        oval(
            "Garden • shrub",
            (-2.6 - 0.805 * i, 3.76 + side * (1.59 + 0.17 * cos(i)), 0.07),
            (0.69, 0.55, 0.527 + 0.15 * sin(i * 2)),
            ("forest", "leaf", "sage")[i % 3],
        )
# Leave a gap in the tree line at the end of the path.
for i in range(12):
    oval(
        "Garden • distant hedge",
        (-12 + 0.8 * cos(i), -3 + 1.32 * i, 0.68),
        (1.73, 1.53, 1.42 + 0.53 * sin(2 * i)),
        ("forest", "leaf", "sage")[i % 3],
    )
for i in range(32):
    if i == 27:
        continue
    if i >= 24:
        x, y = -8.7 + 0.67 * cos(i), -1 + (i - 24) * 1.49
    elif i < 12:
        x, y = -6 + i * 1.42, 8.5 + 0.8 * (i % 3)
    else:
        x, y = 8.3 + 0.7 * (i % 3), -4 + (i - 12) * 1.37
    # Keep the viewing corridor from the far corner of the garden open.
    if x > 2 and y > 0:
        x, y = (x + 8, y) if i >= 12 else (x, y + 9)
    h = 3.0 + 0.33 * (i % 5)
    rod("Tree trunk", (x, y, -0.2), (x, y, h), 0.13, "timber")
    for j in range(3):
        oval(
            "Foliage",
            (x + 0.55 * cos(j * 2 + i), y + 0.55 * sin(j * 2 + i), h + j * 0.24),
            (0.94, 1.0, 0.92),
            ("sage", "forest", "leaf")[(i + j) % 3],
        )
active = studio


def light(name, loc, target, energy, size, color):
    data = bpy.data.lights.new(name, "AREA")
    data.energy = energy
    data.shape = "DISK"
    data.size = size
    data.color = color
    o = bpy.data.objects.new(name, data)
    studio.objects.link(o)
    o.location = loc
    o.rotation_euler = (Vector(target) - o.location).to_track_quat("-Z", "Y").to_euler()


light("Back window daylight", (2.8, 6.6, 3.25), (2, 1, 0.75), 470, 4, (1, 0.94, 0.80))
light("Side window daylight", (6.2, 3.40, 3.3), (2, 2, 0.8), 560, 4, (0.83, 0.92, 1))
light("Entry fill", (2.1, 0.5, 2.45), (2.5, 3, 0.8), 110, 2.5, (1, 0.90, 0.79))
light("Living window daylight", (5.8, -1.9, 2.5), (1, -1.75, 0.85), 420, 2.8, (0.85, 0.93, 1))
light("Living room bounce", (2.2, -2.6, 2.45), (0.4, -1.7, 0.7), 115, 2.0, (1, 0.90, 0.79))
light("Ember glow", (0.57, -2.11, 0.47), (0.31, -1.98, 0.72), 10, 0.25, (1, 0.30, 0.06))


light("Back entrance daylight", (-3.8, 4.8, 4.1), (0.1, 3.76, 0.25), 260, 3.0, (1, 0.96, 0.84))


def camera(name, eye, target, lens):
    data = bpy.data.cameras.new(name)
    data.lens = lens
    data.clip_start = 0.03
    ob = bpy.data.objects.new(name, data)
    studio.objects.link(ob)
    ob.location = eye
    ob.rotation_euler = (Vector(target) - ob.location).to_track_quat("-Z", "Y").to_euler()
    return ob


entry = camera("Entry • living room toward kitchen", (2.98, -3.56, 1.65), (2.00, 2.7, 1.12), 20)
reverse = camera(
    "Cook’s view • across counter toward hearth", (3.27, 2.92, 1.65), (1.15, -0.90, 0.79), 22
)
hearthcam = camera("At the hearth • skillet", (2.33, -1.45, 1.65), (0.91, -1.84, 0.34), 28)
servedcam = camera(
    "Kitchen aisle • sliced grilled cheese", (2.98, 2.69, 1.65), (2.94, 1.77, 0.982), 49
)
prepcam = camera(
    "From the prep table • window counters", (2.13, 0.14, 1.65), (2.79, 3.52, 1.24), 21
)
windowcam = camera(
    "Along the side window • slicer and mortar", (3.18, 2.798, 1.65), (4.58, 2.807, 1.065), 23
)
cornercam = camera(
    "Window corner • from the prep board", (1.81, 1.042, 1.65), (4.30, 2.34, 1.082), 44
)
rangecam = camera("Cooker and kettle", (3.23, 3.79, 1.65), (4.51, 4.544, 0.874), 29)
fruitcam = camera("At the fruit bowl", (2.24, 0.83, 1.65), (2.266, 1.78, 0.949), 37)
peninsula_cam = camera(
    "Peninsula • from the kitchen aisle", (1.24, 3.63, 1.65), (3.17, 1.94, 0.86), 24
)
sillcam = camera("Across the wash counter", (2.61, 3.44, 1.65), (2.79, 5.24, 1.04), 19)
sidecam = camera("Side table and drinks tray", (2.35, 2.78, 1.65), (0.37, 1.73, 0.90), 28)
backcam = camera("Back door • from kitchen aisle", (2.4, 4.25, 1.65), (0, 3.755, 1.059), 22)
landingcam = camera("Back door • from garden", (-4.26, 5.56, 1.46), (-0.65, 3.73, 0.94), 30)
streetcam = camera("Cottage • from the street", (-5.8, -15.9, 5.3), (2.31, 0.12, 2.12), 43)
gardencam = camera("Cottage • from the garden", (13.48, 14.5, 6.4), (2.65, 1.45, 2.08), 42)
porchcam = camera("Cottage • on the approach", (2.53, -12.13, 1.46), (2.54, -3.80, 2.23), 29)
plan = camera("Plan • north up", (1.5, 0.85, 12), (1.5, 0.85, 0), 35)
plan.rotation_euler = (0, 0, 0)
plan.data.type = "ORTHO"
plan.location.y = -0.10
plan.data.ortho_scale = 12.4

scene.camera = entry
scene.render.engine = "CYCLES"
scene.cycles.samples = 48
scene.cycles.use_denoising = False
scene.render.resolution_percentage = 100
scene.render.resolution_x = 1000
scene.render.resolution_y = 650
scene.view_settings.view_transform = "AgX"
scene.render.image_settings.file_format = "PNG"
scene.render.film_transparent = False
scene["Layout assumption"] = (
    "The connected peninsula follows the apparent join in the wide shots. The left doorway opens to the garden. The exterior, landing and front living room are proposed. Dimensions are designed for Explore mode."
)
# Open the master in the kitchen at the tour eye height.
for screen in bpy.data.screens:
    for area in screen.areas:
        if area.type == "VIEW_3D":
            area.spaces.active.region_3d.view_perspective = "CAMERA"
            area.spaces.active.overlay.show_overlays = False
            area.spaces.active.shading.color_type = "MATERIAL"
for folder in ("models", "previews"):
    (OUT / folder).mkdir(exist_ok=True)
bpy.ops.object.select_all(action="DESELECT")
bpy.context.preferences.filepaths.save_version = 0
bpy.ops.wm.save_as_mainfile(filepath=str(OUT / "models/cottage.blend"), compress=True)
# Keep the garden and review lighting separate from the furnished cottage.
for c in (shell, kitchen, props, living, back_entry, prep, exterior, roof, ceiling):
    for obj in c.objects:
        obj.select_set(True)
bpy.ops.export_scene.gltf(
    filepath=str(OUT / "models/cottage.glb"), use_selection=True, export_apply=True, export_yup=True
)
for name, cam in [
    ("street", streetcam),
    ("garden", gardencam),
    ("porch", porchcam),
    ("back-door", backcam),
    ("landing", landingcam),
    ("window-corner", cornercam),
    ("peninsula", peninsula_cam),
    ("wash-counter", sillcam),
    ("window-counter", windowcam),
    ("prep-table", prepcam),
    ("kitchen", entry),
    ("cooker", rangecam),
    ("fruit-bowl", fruitcam),
    ("hearth", hearthcam),
    ("sideboard", sidecam),
    ("served-sandwich", servedcam),
    ("living-room", reverse),
    ("floor-plan", plan),
]:
    scene.camera = cam
    # Interior softboxes sit just outside these windows, in front of the garden camera.
    for name_of_light in ("Living window daylight", "Back window daylight", "Side window daylight"):
        studio.objects[name_of_light].hide_render = cam == gardencam
    outdoor = cam in (streetcam, gardencam, porchcam, landingcam)
    if outdoor:
        scene.render.resolution_x = 1280
        scene.render.resolution_y = 880
        sun_position = (12, 14, 14) if cam == gardencam else (-6, -8, 12)
        light("Outdoor sun", sun_position, (2, 0, 0), 4600, 4, (1, 0.81, 0.59))
    else:
        scene.render.resolution_x = 1000
        scene.render.resolution_y = 650
    if cam == plan:
        roof.hide_render = True
        ceiling.hide_render = True
        garden.hide_render = True
        # Cut the door heads away in plan so the walking route is visible.
        for door in ("Entrance", "Back entrance"):
            for piece in ("header", "lintel"):
                shell.objects[f"{door} • {piece}"].hide_render = True
        scene.render.resolution_x = 840
        scene.render.resolution_y = 1000
        light("Plan softbox", (0, -3, 10), (1, 3, 0), 950, 7, (1, 0.96, 0.9))
    scene.render.filepath = str(OUT / "previews" / f"{name}.png")
    bpy.ops.render.render(write_still=True)
    if outdoor:
        bpy.data.objects.remove(studio.objects["Outdoor sun"], do_unlink=True)
