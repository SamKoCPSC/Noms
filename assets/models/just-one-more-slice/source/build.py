"""Build the complete Just One More Slice building (interior + Pickup Classic exterior).

Usage (from repo root or assets/models/just-one-more-slice):
    node assets/models/just-one-more-slice/source/extract_interior.mjs /tmp/pizza-interior.glb
    blender -b --factory-startup --python-exit-code 1 \
      -P assets/models/just-one-more-slice/source/build.py -- \
      /tmp/pizza-interior.glb assets/models/just-one-more-slice \
      street approach rear overview interior detail glb
"""

import importlib
import math
import random
import sys
from math import atan2, cos, hypot, pi, sin, tau
from pathlib import Path

import bmesh
import bpy
from mathutils import Vector

args = sys.argv[sys.argv.index("--") + 1 :]
if len(args) < 2:
    raise SystemExit("Usage: build.py -- <decoded-interior.glb> <output-dir> [views...]")

interior_glb = Path(args[0]).resolve()
out_dir = Path(args[1]).resolve()
options = set(args[2:])
draft = "draft" in options

here = Path(__file__).resolve().parent
repo_root = here.parents[3]
explore_source = repo_root / "assets/models/explore-studies/source"
sys.path.insert(0, str(explore_source))
sys.dont_write_bytecode = True

bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.context.preferences.filepaths.save_version = 0

import studio

importlib.reload(studio)
scene = studio.scene
scene.name = "Just One More Slice"
scene.unit_settings.system = "METRIC"

# Interior outer shell bounds (measured from pizza-interior.glb):
#   X in [-3.715, +3.715] (7.430 m), Y in [-4.250, +3.250] (7.500 m)
#   Floor top Z = 0.000, Ceiling top Z = 3.485
#   Open walkable doorway: X in [0.50, 1.82] (center 1.16, width 1.32 m), Z in [0.00, 2.36]
X_HALF = 3.715
Y_FRONT = -4.250
Y_BACK = 3.250
Y_MID = (Y_FRONT + Y_BACK) * 0.5  # -0.500
DEPTH = Y_BACK - Y_FRONT          #  7.500
WIDTH = X_HALF * 2.0              #  7.430
DOOR_L = 0.500
DOOR_R = 1.820
DOOR_X = (DOOR_L + DOOR_R) * 0.5  #  1.160
DOOR_W = DOOR_R - DOOR_L          #  1.320
DOOR_H = 2.360
ROOF_Z = 3.550

# Exterior skin offsets (wrapping cleanly outside interior shell without overlap)
EXT_X = 3.800       # outer brick wall face at +-3.80 m (7.60 m total width)
EXT_YF = -4.340     # outer brick front wall face at -4.34 m
EXT_YB = 3.340      # outer brick back wall face at +3.34 m
EXT_W = EXT_X * 2.0
EXT_D = EXT_YB - EXT_YF

# Palette (matching Pickup Classic & the navy/red/white interior)
BRICK = "b7634c"
NAVY = "113263"
CHERRY = "df2928"
WHITE = "fff3dc"
IVORY = "fff0cd"
COAL = "243038"
DARK = "263c43"
GLASS = "315365"
BRASS = "e7ae4e"
WOOD = "9a5938"
TILE = "ba5335"
BLACK = "1f2b32"
RED = "bf4132"
GRAY = "c3cad1"
SLATE = "5b656e"
LEAVES = ["367659", "599741", "8cb94f"]
FLOWER = "ff8153"

fonts = {}
meshes = {}
lit = studio.mat("fff4d4", glow=1.15)


def glow(c, power=1.5):
    return studio.mat(c, glow=power)


def tone(c, f):
    return "".join("%02x" % min(255, round(int(c[i : i + 2], 16) * f)) for i in (0, 2, 4))


def B(x, y, z, w, d, h, c, b=0.012, a=0, n="Block"):
    return studio.box(n, (x, y, z), (w, d, h), c, b, a)


def bar(a, b, w, c, depth=None, n="Beam"):
    v = Vector(b) - Vector(a)
    ob = studio.box(n, (Vector(a) + Vector(b)) / 2, (w, depth or w, v.length), c, min(0.009, w * 0.16))
    ob.rotation_euler = v.to_track_quat("Z", "Y").to_euler()
    return ob


def O(x, y, z, r, c, sy=1, sz=1, n="Detail"):
    return studio.ball(n, (x, y, z), (r, r * sy, r * sz), c)


def R(a, b, r, c, n="Pipe"):
    return studio.rod(n, a, b, r, c, 12)


def D(x, y, z, r, h, c, n="Cylinder"):
    return studio.disc(n, (x, y, z), r, h, c, 28, 0.008)


def path(pts, r, c, n="Trim"):
    return studio.tube(n, pts, r, c)


def panel(points, c, t=0.09, n="Panel"):
    me = bpy.data.meshes.new(n)
    me.from_pydata(points, [], [tuple(range(len(points)))])
    ob = studio.put(n, (0, 0, 0), me, c)
    if t:
        m = ob.modifiers.new("Thickness", "SOLIDIFY")
        m.thickness = t
        m.offset = 0
        m = ob.modifiers.new("Soft edges", "BEVEL")
        m.segments = 2
        m.width = 0.009
    return ob


def front(x, y, z, r, c, th=0.045, n="Medallion"):
    ob = D(x, y, z, r, th, c, n=n)
    ob.rotation_euler.x = pi / 2
    return ob


def label(s, x, y, z, width, c, face="ExtraBold", h=1.0, angle=0):
    if face not in fonts:
        fn = "dejavu/DejaVuSerif-Bold.ttf" if face == "serif" else f"open-sans/OpenSans-{face}.ttf"
        fonts[face] = bpy.data.fonts.load("/usr/share/fonts/truetype/" + fn)
    ob = studio.text(s, (x, y, z), 1, c, angle)
    ob.data.font = fonts[face]
    ob.data.resolution_u = 6
    ob.data.extrude = 0.012
    ob.data.bevel_depth = 0.002
    mesh = bpy.data.meshes.new_from_object(ob)
    ww = max(p.co.x for p in mesh.vertices) - min(p.co.x for p in mesh.vertices)
    hh = max(p.co.y for p in mesh.vertices) - min(p.co.y for p in mesh.vertices)
    bpy.data.meshes.remove(mesh)
    ob.scale = (width / ww, min(width / ww * 1.24, h / hh), 0.74)
    return ob


def blocks(items, n):
    vs, fs, cols, inds = [], [], [], []
    for x, y, z, w, d, h, c in items:
        if c not in cols:
            cols.append(c)
        k = len(vs)
        vs.extend(
            (x + a * w * 0.5, y + b * d * 0.5, z + e * h * 0.5)
            for e in (-1, 1)
            for a, b in ((-1, -1), (1, -1), (1, 1), (-1, 1))
        )
        fs.extend(
            tuple(k + i for i in face)
            for face in ((3, 2, 1, 0), (4, 5, 6, 7), (0, 1, 5, 4), (1, 2, 6, 5), (2, 3, 7, 6), (3, 0, 4, 7))
        )
        inds.extend([cols.index(c)] * 6)
    m = bpy.data.meshes.new(n)
    m.from_pydata(vs, [], fs)
    for c in cols:
        m.materials.append(studio.mat(c))
    m.polygons.foreach_set("material_index", inds)
    return studio.put(n, (0, 0, 0), m)


def brick_strip(x0, x1, y, z0, z1, normal_y, c, items):
    """Add staggered brick courses on an X-aligned facade facing normal_y (-1 or +1)."""
    w = x1 - x0
    h = z1 - z0
    if w <= 0.04 or h <= 0.04:
        return
    rows = max(1, round(h / 0.147))
    dy = h / rows
    yy = y + normal_y * 0.014
    for j in range(rows):
        u = -0.182 * (j % 2)
        while u < w:
            a = max(0.0, u)
            b = min(w, u + 0.364)
            if b - a > 0.02:
                items.append(
                    (
                        x0 + (a + b) * 0.5,
                        yy,
                        z0 + dy * (j + 0.5),
                        b - a - 0.009,
                        0.028,
                        dy - 0.009,
                        tone(c, random.choice((0.94, 1.0, 1.0, 1.04, 1.07))),
                    )
                )
            u += 0.364


def brick_side(x, y0, y1, z0, z1, normal_x, c, items):
    """Add staggered brick courses on a Y-aligned side wall facing normal_x (-1 or +1)."""
    d = y1 - y0
    h = z1 - z0
    if d <= 0.04 or h <= 0.04:
        return
    rows = max(1, round(h / 0.147))
    dy = h / rows
    xx = x + normal_x * 0.014
    for j in range(rows):
        u = -0.182 * (j % 2)
        while u < d:
            a = max(0.0, u)
            b = min(d, u + 0.364)
            if b - a > 0.02:
                items.append(
                    (
                        xx,
                        y0 + (a + b) * 0.5,
                        z0 + dy * (j + 0.5),
                        0.028,
                        b - a - 0.009,
                        dy - 0.009,
                        tone(c, random.choice((0.94, 1.0, 1.0, 1.04, 1.07))),
                    )
                )
            u += 0.364


def pie(x, y, z, r):
    front(x, y, z, r, "cc5b1a", 0.072, n="Pizza sign crust")
    front(x, y - 0.036, z, 0.9 * r, "951b12", n="Pizza sign sauce")
    front(x, y - 0.059, z, 0.84 * r, "ffbb35", n="Pizza sign cheese")
    for j in range(7):
        a = j * tau / 7
        front(x + 0.59 * r * cos(a), y - 0.078, z + 0.59 * r * sin(a), r * 0.146, CHERRY, 0.034, n="Pepperoni")
    front(x, y - 0.08, z, r * 0.154, CHERRY, 0.038, n="Pepperoni")
    for j in range(8):
        a = j * tau / 8 + 0.13
        R((x, y - 0.106, z), (x + r * 0.98 * cos(a), y - 0.106, z + r * 0.98 * sin(a)), 0.015 * r, "922710", n="Slice line")


def sliceart(x, y, z, s):
    c = "ffc03c"
    outline = "ffad39"
    edge = "b3430e"
    pts = [
        (x + s * u, y, z + s * v)
        for u, v in [(-0.51, 0.38), (-0.33, 0.455), (-0.12, 0.49), (0.15, 0.51), (0.36, 0.49), (0.55, 0.45), (-0.08, -0.55)]
    ]
    panel(pts, c, s * 0.085, n="Scooter slice")
    path([(a, b - 0.05 * s, d) for a, b, d in pts[-2:] + pts[:1]], 0.028 * s, outline, n="Slice outline")
    path([(a, b - 0.07 * s, d) for a, b, d in pts[:-1]], 0.076 * s, edge, n="Slice crust")
    for u, v in [(-0.218, 0.217), (0.162, 0.265), (-0.05, -0.069)]:
        front(x + u * s, y - s * 0.082, z + v * s, 0.109 * s, CHERRY, 0.04, n="Slice pepperoni")


def poster(x, y, z, bg=CHERRY, w=0.84):
    B(x, y, z, w + 0.05, 0.054, w * 1.3 + 0.05, IVORY, n="Poster frame")
    B(x, y - 0.032, z, w, 0.02, w * 1.3, bg, n="Poster backing")
    label("1,024", x, y - 0.06, z + 0.425 * w, w * 0.82, IVORY, h=0.258 * w)
    label("S L I C E S", x, y - 0.06, z + 0.205 * w, w * 0.75, IVORY, h=0.089 * w)
    pie(x, y - 0.067, z - 0.088 * w, 0.218 * w)
    label("ONE PIZZA", x, y - 0.059, z - 0.466 * w, w * 0.79, IVORY, h=0.119 * w)


def menu(x, y, c):
    for s in [-1, 1]:
        bar((x + s * 0.347, y - 0.216, 0), (x + s * 0.347, y, 1.152), 0.056, WOOD, n="A-frame leg")
        bar((x + s * 0.347, y + 0.345, 0), (x + s * 0.347, y, 1.152), 0.056, WOOD, n="A-frame leg")
    poster(x, y - 0.136, 0.667, c, 0.646)
    B(x, y - 0.1, 1.145, 0.831, 0.087, 0.065, WOOD, n="A-frame hinge")


def rock(x, y, z, r, c, sz=1):
    if c not in meshes:
        m = bpy.data.meshes.new("Leaves")
        bm = bmesh.new()
        bmesh.ops.create_icosphere(bm, subdivisions=2, radius=1)
        bm.to_mesh(m)
        bm.free()
        meshes[c] = m
    ob = studio.put("Foliage", (x, y, z), meshes[c], c)
    ob.rotation_euler.z = random.random() * 6.28
    ob.scale = (r, r * 0.91, r * sz)


def flower(x, y, z, r):
    O(x, y, z, r, random.choice([FLOWER, WHITE, "ffcd57"]), 1, 0.78, n="Blossom")


def pot(x, y, s, c=NAVY):
    studio.turn("Planter", (x, y, 0.01), [(0, s * 0.189), (0.36 * s, s * 0.25), (0.414 * s, 0.257 * s)], c)
    D(x, y, 0.386 * s, 0.27 * s, 0.07 * s, c, n="Planter rim")
    for j in range(7):
        a = tau * j / 7
        rock(x + 0.14 * s * cos(a), y + 0.14 * s * sin(a), s * (0.535 + 0.164 * random.random()), 0.157 * s, random.choice(LEAVES), 1.41)
        if j % 2:
            flower(x + 0.19 * s * cos(a), y + 0.19 * s * sin(a), s * 0.805, 0.069 * s)
    rock(x, y, 0.75 * s, 0.175 * s, LEAVES[1], 1.41)


def scooter(x, y, col=CHERRY):
    for a in [-0.54, 0.54]:
        X = x + a
        front(X, y, 0.246, 0.242, "202531", 0.138, n="Tire")
        front(X, y - 0.025, 0.246, 0.155, GRAY, 0.136, n="Rim")
        front(X, y - 0.084, 0.246, 0.105, COAL, n="Hub")
        front(X, y - 0.111, 0.246, 0.048, GRAY, n="Axle")
        path([(X + 0.263 * cos(q * pi / 16), y - 0.063, 0.248 + 0.268 * sin(q * pi / 16)) for q in range(17)], 0.04, col, n="Fender")
    B(x, y, 0.299, 0.891, 0.284, 0.096, col, 0.042, n="Scooter deck")
    B(x - 0.408, y, 0.487, 0.786, 0.384, 0.328, col, 0.135, n="Scooter body")
    B(x - 0.335, y, 0.706, 0.689, 0.355, 0.131, "32272a", 0.056, n="Scooter seat")
    leg = B(x + 0.277, y, 0.558, 0.144, 0.349, 0.624, col, 0.055, n="Scooter apron")
    leg.rotation_euler.y = 0.227
    R((x + 0.55, y, 0.24), (x + 0.29, y, 0.98), 0.044, GRAY, n="Fork")
    R((x + 0.311, y - 0.31, 1.011), (x + 0.311, y + 0.31, 1.011), 0.032, BLACK, n="Handlebar")
    O(x + 0.365, y, 1.0, 0.125, col, 1.31, 1, n="Headlamp housing")
    O(x + 0.462, y, 1.01, 0.05, lit, 2.14, 1.7, n="Headlamp")
    R((x + 0.33, y - 0.2, 0.941), (x + 0.42, y - 0.25, 1.231), 0.012, COAL, n="Mirror stalk")
    front(x + 0.424, y - 0.246, 1.231, 0.069, GRAY, n="Mirror")
    B(x - 0.832, y, 0.874, 0.52, 0.464, 0.488, col, 0.042, n="Delivery box")
    B(x - 0.832, y, 1.077, 0.551, 0.474, 0.04, WHITE, n="Delivery box lid")
    sliceart(x - 0.839, y - 0.252, 0.865, 0.243)
    front(x - 0.71, y - 0.207, 0.498, 0.066, lit, n="Tail lamp")
    R((x - 0.2, y, 0.276), (x - 0.249, y - 0.192, 0.006), 0.017, BLACK, n="Kickstand")


def chimney(x, y, z, c, trim):
    B(x, y, z - 0.96, 0.56, 0.68, 1.94, c, 0.016, n="Chimney stack")
    for i in range(2):
        B(x, y, z - 0.12 + i * 0.145, 0.67, 0.80, 0.081, trim, 0.012, n="Chimney collar")
    for s in (-1, 1):
        D(x, y + 0.16 * s, z + 0.113, 0.105, 0.205, TILE, n="Chimney flue")


def awning(x, y, z, w, d, c, striped=True, h=0.25):
    n = max(2, round(w / 0.25)) if striped else 1
    for j in range(n):
        xx = x + (j - (n - 1) / 2) * w / n
        col = c if j % 2 == 0 else WHITE
        ob = B(xx, y - d / 2, z - h / 2, w / n + 0.005, hypot(d, h), 0.079, col, n="Awning slope")
        ob.rotation_euler.x = atan2(h, d)
        B(xx, y - d, z - h - 0.065, w / n + 0.005, 0.06, 0.141, col, n="Awning valance")
        if striped:
            front(xx, y - d - 0.011, z - h - 0.122, w / n * 0.49, col, 0.06, n="Awning scallop")
    for s in [-1, 1]:
        X = x + s * (w * 0.5 - 0.117)
        bar((X, y, z - h - 0.4), (X, y - d + 0.08, z - h - 0.02), 0.042, DARK, n="Awning brace")


def canopy(w, y, z, c, edge, x=0, d=0.85):
    B(x, y - d * 0.5, z, w, d, 0.149, c, 0.032, n="Entrance canopy")
    B(x, y - d, z, w + 0.02, 0.062, 0.063, edge, 0.013, n="Canopy trim")


def window_front(x, y, z, w, h, c):
    B(x, y, z, w, 0.067, h, "233b47", n="Window recess")
    B(x, y - 0.041, z, w - 0.102, 0.067, h - 0.094, GLASS, n="Window glass")
    for k in [-1, 1]:
        B(x + k * (w - 0.062) / 2, y - 0.086, z, 0.079, 0.101, h + 0.03, c, n="Window jamb")
        B(x, y - 0.088, z + k * (h - 0.059) / 2, w, 0.095, 0.077, c, n="Window rail")
    B(x, y - 0.121, z - h / 2, w + 0.04, 0.19, 0.093, c, n="Window sill")
    B(x, y - 0.084, z + 0.187 * h, w - 0.063, 0.044, 0.058, c, n="Window transom")


def window_side(x, y, z, w, h, c, normal_x=1):
    s = normal_x
    B(x, y, z, 0.067, w, h, "233b47", n="Side window recess")
    B(x + s * 0.041, y, z, 0.067, w - 0.102, h - 0.094, GLASS, n="Side window glass")
    for k in [-1, 1]:
        B(x + s * 0.086, y + k * (w - 0.062) / 2, z, 0.101, 0.079, h + 0.03, c, n="Side window jamb")
        B(x + s * 0.088, y, z + k * (h - 0.059) / 2, 0.095, w, 0.077, c, n="Side window rail")
    B(x + s * 0.121, y, z - h / 2, 0.19, w + 0.145, 0.093, c, n="Side window sill")
    B(x + s * 0.084, y, z + 0.187 * h, 0.044, w - 0.063, 0.058, c, n="Side window transom")
    B(x + s * 0.092, y, z, 0.067, 0.077, h, c, n="Side window mullion")


# ---------------------------------------------------------------------------
# 1. Import and clean the real pizza shop interior
# ---------------------------------------------------------------------------
def import_and_clean_interior():
    before = set(bpy.data.objects)
    bpy.ops.import_scene.gltf(filepath=str(interior_glb))
    bpy.context.view_layer.update()
    imported = [o for o in bpy.data.objects if o not in before]

    col_shell = bpy.data.collections.new("Interior • Shell")
    col_props = bpy.data.collections.new("Interior • Props")
    col_pizza = bpy.data.collections.new("Interior • Pizza")
    col_cutter = bpy.data.collections.new("Interior • Cutter")
    for col in (col_shell, col_props, col_pizza, col_cutter):
        scene.collection.children.link(col)

    pizza_root = bpy.data.objects.get("Pizza")
    cutter_root = bpy.data.objects.get("Cutter")
    pizza_set = {pizza_root, *(pizza_root.children_recursive if pizza_root else [])}
    cutter_set = {cutter_root, *(cutter_root.children_recursive if cutter_root else [])}

    shell_names = {
        "Trim", "Trim.002", "Trim.005", "Trim.202", "Trim.203",
        "Trim.222", "Trim.223", "Trim.234", "Trim.235", "Trim.236",
        "Trim.237", "Trim.242", "Trim.244", "Trim.246", "Trim.732",
        "Trim.1240", "Trim.1267",
    }

    # Objects with faces blocking the front doorway (X in [0.50, 1.82], Y < -3.84, Z in [0.015, 2.42])
    door_cut_names = {
        "Trim.1240", "Trim.237", "Trim.234", "Trim.236", "Trim.732",
        "Fillet", "JUST ONE MORE", "SLICE.005",
    }
    # Back-wall tile courses overhanging past X = +-3.58
    overhang_names = {"Trim.242", "Trim.244", "Trim.246"}

    for obj in imported:
        # Move out of root collection into semantic collections
        for c in list(obj.users_collection):
            c.objects.unlink(obj)
        if obj in pizza_set:
            col_pizza.objects.link(obj)
        elif obj in cutter_set:
            col_cutter.objects.link(obj)
        elif obj.name in shell_names:
            col_shell.objects.link(obj)
        else:
            col_props.objects.link(obj)

        if obj.type != "MESH":
            continue

        # Clean overhanging tiles and open the walkable entrance doorway
        if obj.name in overhang_names or obj.name in door_cut_names:
            bm = bmesh.new()
            bm.from_mesh(obj.data)
            mw = obj.matrix_world
            to_del = []
            for f in bm.faces:
                fc = mw @ f.calc_center_median()
                if obj.name in overhang_names and (fc.x < -3.56 or fc.x > 3.56):
                    to_del.append(f)
                    continue
                if obj.name in door_cut_names:
                    # Keep outer black jamb frames (X < 0.505 or X > 1.815) and top lintel
                    in_door_x = (DOOR_L + 0.005) <= fc.x <= (DOOR_R - 0.005)
                    in_door_y = fc.y <= -3.84
                    max_z = 2.42 if obj.name == "SLICE.005" else (DOOR_H - 0.01)
                    in_door_z = 0.015 <= fc.z <= max_z
                    if in_door_x and in_door_y and in_door_z:
                        to_del.append(f)
            if to_del:
                bmesh.ops.delete(bm, geom=to_del, context="FACES")
                bm.to_mesh(obj.data)
                obj.data.update()
            bm.free()

        # Assign Explore batch & collision tags matching install.py/kitchens.py.
        # Keep the metal tray (c1cdda) and white cutting board (f9ecd1) in the
        # stationary Interior batch so the 512-cut breakup shader discards only
        # the edible pizza above them.
        mat_names = {m.name for m in obj.data.materials if m}
        if obj in pizza_set and not (mat_names & {"c1cdda", "f9ecd1"}):
            obj["batch"] = "Pizza"
            obj["walkable"] = False
        elif obj in cutter_set:
            obj["batch"] = "Cutter"
            obj["walkable"] = False
        elif obj.name in shell_names:
            obj["batch"] = "Shell"
            obj["walkable"] = True
        else:
            obj["batch"] = "Interior"
            obj["walkable"] = False if obj in pizza_set else max(obj.dimensions) >= 0.30


# ---------------------------------------------------------------------------
# 2. Build the 4-sided Pickup Classic exterior around the interior shell
# ---------------------------------------------------------------------------
def build_pickup_classic_exterior():
    random.seed(194)

    # --- Exterior shell (brick walls, base dado, open front portal) ---
    studio.group("Exterior • Shell")
    wall_h = 3.74
    wall_t = 0.09

    # Left & right side backing walls (sitting cleanly outside interior X = +-3.715)
    for sx in (-1, 1):
        B(sx * (EXT_X - wall_t * 0.5), Y_MID, wall_h * 0.5, wall_t, EXT_D, wall_h, tone(BRICK, 1.16), 0.012, n="Side wall")
        # Navy side base dado + top trim rail
        B(sx * (EXT_X + 0.02), Y_MID, 0.56, 0.07, EXT_D + 0.04, 1.12, NAVY, 0.01, n="Side dado")
        B(sx * (EXT_X + 0.032), Y_MID, 1.115, 0.09, EXT_D + 0.08, 0.072, NAVY, 0.01, n="Side dado rail")

    # Rear backing wall (sitting cleanly outside interior Y = +3.250)
    B(0, EXT_YB - wall_t * 0.5, wall_h * 0.5, EXT_W, wall_t, wall_h, tone(BRICK, 1.16), 0.012, n="Rear wall")
    B(0, EXT_YB + 0.02, 0.56, EXT_W + 0.04, 0.07, 1.12, NAVY, 0.01, n="Rear dado")
    B(0, EXT_YB + 0.032, 1.115, EXT_W + 0.08, 0.09, 0.072, NAVY, 0.01, n="Rear dado rail")

    # Front backing wall split around the OPEN walkable doorway [DOOR_L, DOOR_R] x [0, DOOR_H]
    left_w = DOOR_L - (-EXT_X)
    right_w = EXT_X - DOOR_R
    left_cx = (-EXT_X + DOOR_L) * 0.5
    right_cx = (DOOR_R + EXT_X) * 0.5

    B(left_cx, EXT_YF + wall_t * 0.5, wall_h * 0.5, left_w, wall_t, wall_h, tone(BRICK, 1.16), 0.012, n="Front wall left")
    B(right_cx, EXT_YF + wall_t * 0.5, wall_h * 0.5, right_w, wall_t, wall_h, tone(BRICK, 1.16), 0.012, n="Front wall right")
    # Front header above open doorway
    lintel_h = wall_h - DOOR_H
    B(DOOR_X, EXT_YF + wall_t * 0.5, DOOR_H + lintel_h * 0.5, DOOR_W + 0.04, wall_t, lintel_h, tone(BRICK, 1.16), 0.012, n="Front doorway header")

    # Front navy base dado left & right of open doorway
    B(left_cx, EXT_YF - 0.02, 0.365, left_w + 0.02, 0.07, 0.73, NAVY, 0.01, n="Front dado left")
    B(left_cx, EXT_YF - 0.045, 0.725, left_w + 0.06, 0.13, 0.082, NAVY, 0.01, n="Front dado cap left")
    B(right_cx, EXT_YF - 0.02, 0.365, right_w + 0.02, 0.07, 0.73, NAVY, 0.01, n="Front dado right")
    B(right_cx, EXT_YF - 0.045, 0.725, right_w + 0.06, 0.13, 0.082, NAVY, 0.01, n="Front dado cap right")

    # Clean dark threshold bridging the exterior welcome mat seamlessly into the interior mat
    B(DOOR_X, EXT_YF + 0.19, -0.006, DOOR_W + 0.08, 0.58, 0.024, COAL, 0.004, n="Entrance threshold")
    B(DOOR_X, EXT_YF - 0.48, 0.012, DOOR_W + 0.12, 0.76, 0.024, COAL, 0.006, n="Exterior welcome mat")

    # Open doorway portal frame & deep reveal linking exterior brick to interior black jamb
    portal_d = 0.34
    portal_y = (EXT_YF + (Y_FRONT + 0.16)) * 0.5
    for xj in (DOOR_L - 0.055, DOOR_R + 0.055):
        B(xj, portal_y, DOOR_H * 0.5 + 0.04, 0.11, portal_d, DOOR_H + 0.08, NAVY, 0.01, n="Door portal jamb")
        B(xj, EXT_YF - 0.075, 0.16, 0.12, 0.04, 0.32, BRASS, 0.006, n="Portal kick plate")
    B(DOOR_X, portal_y, DOOR_H + 0.065, DOOR_W + 0.22, portal_d, 0.13, NAVY, 0.01, n="Door portal lintel")

    # Staggered brick cladding across all 4 elevations (skipping doorway opening)
    brick_items = []
    brick_strip(-EXT_X, DOOR_L, EXT_YF, 0.74, wall_h, -1, BRICK, brick_items)
    brick_strip(DOOR_R, EXT_X, EXT_YF, 0.74, wall_h, -1, BRICK, brick_items)
    brick_strip(DOOR_L, DOOR_R, EXT_YF, DOOR_H + 0.08, wall_h, -1, BRICK, brick_items)
    brick_strip(-EXT_X, EXT_X, EXT_YB, 1.12, wall_h, +1, BRICK, brick_items)
    brick_side(EXT_X, EXT_YF, EXT_YB, 1.12, wall_h, +1, BRICK, brick_items)
    brick_side(-EXT_X, EXT_YF, EXT_YB, 1.12, wall_h, -1, BRICK, brick_items)
    blocks(brick_items, "Brick cladding")

    # Decorative cherry & white accent stripes wrapping all 4 facades below cornice
    for z, col in [(3.48, CHERRY), (3.545, WHITE)]:
        B(0, EXT_YF - 0.055, z, EXT_W + 0.18, 0.095, 0.058, col, 0.008, n="Front frieze stripe")
        B(0, EXT_YB + 0.055, z, EXT_W + 0.18, 0.095, 0.058, col, 0.008, n="Rear frieze stripe")
        for sx in (-1, 1):
            B(sx * (EXT_X + 0.055), Y_MID, z, 0.095, EXT_D + 0.18, 0.058, col, 0.008, n="Side frieze stripe")

    # Rainwater downspouts on rear corners
    for sx in (-1, 1):
        R((sx * (EXT_X + 0.07), EXT_YB - 0.25, 0.05), (sx * (EXT_X + 0.07), EXT_YB - 0.25, 3.68), 0.042, NAVY, n="Downspout")
        for zc in (0.9, 2.75):
            D(sx * (EXT_X + 0.07), EXT_YB - 0.25, zc, 0.055, 0.05, BRASS, n="Downspout clip")

    # --- Exterior Roof (polished Pickup Classic: parapet, brick oven chimney, skylight) ---
    studio.group("Exterior • Roof")
    # Main cornice cap cleanly above interior ceiling (Z = 3.485)
    B(0, Y_MID, 3.74, EXT_W + 0.36, EXT_D + 0.36, 0.26, NAVY, 0.025, n="Roof cornice")
    B(0, Y_MID, 3.865, EXT_W + 0.40, EXT_D + 0.40, 0.055, CHERRY, 0.012, n="Cornice lip")
    # Recessed warm slate roof deck
    B(0, Y_MID, 3.88, EXT_W - 0.06, EXT_D - 0.06, 0.07, SLATE, 0.01, n="Roof deck")
    # Clean miter-free parapet rim + ivory coping (no coplanar corner Z-fighting)
    px = EXT_X - 0.08
    py_f = EXT_YF + 0.08
    py_b = EXT_YB - 0.08
    for sx in (-1, 1):
        B(sx * px, Y_MID, 3.97, 0.18, EXT_D - 0.02, 0.16, NAVY, 0.016, n="Parapet side")
        B(sx * px, Y_MID, 4.06, 0.22, EXT_D + 0.02, 0.045, IVORY, 0.008, n="Parapet coping side")
    inner_w = (px - 0.095) * 2.0
    for yy in (py_f, py_b):
        B(0, yy, 3.97, inner_w, 0.18, 0.16, NAVY, 0.016, n="Parapet end")
        B(0, yy, 4.06, inner_w - 0.04, 0.22, 0.045, IVORY, 0.008, n="Parapet coping end")

    # Brick pizza-oven chimney & framed skylight
    chimney(1.85, 0.85, 5.10, BRICK, IVORY)
    sky_x, sky_y = -1.25, -0.35
    B(sky_x, sky_y, 3.99, 2.30, 1.56, 0.18, NAVY, 0.022, n="Skylight curb")
    B(sky_x, sky_y, 4.08, 2.12, 1.38, 0.045, GLASS, 0.008, n="Skylight glass")
    for u in (-0.70, 0.0, 0.70):
        B(sky_x + u, sky_y, 4.098, 0.065, 1.38, 0.045, IVORY, 0.008, n="Skylight bar")
    B(sky_x, sky_y, 4.095, 2.12, 0.065, 0.04, IVORY, 0.008, n="Skylight ridge")

    # --- Exterior Storefront Windows, Awnings, Rear Service Door ---
    studio.group("Exterior • Storefront")
    # 3 left bays + 1 right bay flanking the open doorway
    for wx, ww in [(-2.96, 1.32), (-1.58, 1.38), (-0.20, 1.32), (2.78, 1.66)]:
        window_front(wx, EXT_YF - 0.075, 1.59, ww, 1.72, NAVY)
        # Warm brass pendant visible in upper window
        R((wx, EXT_YF - 0.165, 2.34), (wx, EXT_YF - 0.165, 1.98), 0.011, COAL, n="Window pendant cord")
        studio.turn("Window pendant", (wx, EXT_YF - 0.165, 1.92), [(0, 0.118), (0.16, 0.034)], BRASS, 16)
        O(wx, EXT_YF - 0.15, 1.92, 0.059, lit, n="Window bulb")

    # Diagonal glass sheen streaks + red/white window sill trim
    for wx in (-1.58, -0.20, 2.78):
        for dx, sw in [(-0.39, 0.13), (-0.21, 0.043)]:
            panel(
                [
                    (wx + dx, EXT_YF - 0.155, 1.14),
                    (wx + dx + sw, EXT_YF - 0.155, 1.14),
                    (wx + dx + sw + 0.43, EXT_YF - 0.155, 1.87),
                    (wx + dx + 0.43, EXT_YF - 0.155, 1.87),
                ],
                "496c79",
                0,
                n="Window sheen",
            )
    for wx in (-1.58, -0.20):
        B(wx, EXT_YF - 0.165, 0.97, 1.24, 0.029, 0.068, IVORY, n="Window decal white")
        B(wx, EXT_YF - 0.17, 1.036, 1.24, 0.029, 0.033, RED, n="Window decal red")
    for j in range(3):
        B(-1.56, EXT_YF - 0.185, 1.28 + j * 0.058, 0.69, 0.05, 0.026, IVORY, n="Pickup underline")

    # Side windows on right (+X) and left (-X) walls
    window_side(EXT_X + 0.04, -2.75, 1.67, 1.96, 1.50, NAVY, normal_x=1)
    B(EXT_X + 0.08, -2.75, 0.916, 0.18, 2.14, 0.10, NAVY, n="Right window ledge")
    window_side(-EXT_X - 0.04, -2.40, 1.67, 1.96, 1.50, NAVY, normal_x=-1)
    B(-EXT_X - 0.08, -2.40, 0.916, 0.18, 2.14, 0.10, NAVY, n="Left window ledge")
    window_side(-EXT_X - 0.04, 0.85, 1.67, 1.72, 1.50, NAVY, normal_x=-1)
    B(-EXT_X - 0.08, 0.85, 0.916, 0.18, 1.90, 0.10, NAVY, n="Left rear window ledge")

    # Rear service door, kitchen exhaust louver, and awning hood so the back looks finished in Explore
    B(-1.75, EXT_YB + 0.06, 1.15, 1.16, 0.12, 2.30, NAVY, 0.014, n="Rear service door frame")
    B(-1.75, EXT_YB + 0.095, 1.14, 0.98, 0.06, 2.14, DARK, 0.01, n="Rear service door")
    B(-1.75, EXT_YB + 0.12, 1.58, 0.56, 0.04, 0.52, GLASS, 0.008, n="Rear door window")
    R((-1.38, EXT_YB + 0.14, 1.02), (-1.38, EXT_YB + 0.21, 1.02), 0.018, BRASS, n="Rear door handle")
    B(-1.75, EXT_YB + 0.36, 2.38, 1.48, 0.64, 0.11, CHERRY, 0.02, n="Rear service hood")
    O(-1.75, EXT_YB + 0.24, 2.28, 0.065, lit, n="Rear porch bulb")
    # Kitchen exhaust louver on rear wall aligned near the pizza ovens
    B(1.45, EXT_YB + 0.075, 2.15, 1.48, 0.12, 0.92, NAVY, 0.014, n="Kitchen louver frame")
    for j in range(6):
        B(1.45, EXT_YB + 0.13, 1.80 + j * 0.135, 1.28, 0.05, 0.055, GRAY, 0.006, n="Kitchen louver slat")

    # Striped front awnings + cherry entrance canopy + brass sconces flanking the open doorway
    awning(-1.60, EXT_YF - 0.09, 2.68, 4.24, 0.80, CHERRY, True, 0.244)
    awning(2.82, EXT_YF - 0.09, 2.68, 1.82, 0.80, CHERRY, True, 0.244)
    canopy(1.44, EXT_YF - 0.14, 2.59, CHERRY, lit, DOOR_X, 0.86)
    for xs in (DOOR_L - 0.10, DOOR_R + 0.10):
        B(xs, EXT_YF - 0.18, 1.84, 0.11, 0.20, 0.05, BRASS, 0.008, n="Entrance sconce base")
        O(xs, EXT_YF - 0.26, 1.96, 0.075, lit, 1, 1.32, n="Entrance sconce globe")

    # --- Exterior Signage ---
    studio.group("Exterior • Signage")
    # Main front header sign
    sw, sh, sy, sz = 7.18, 0.85, EXT_YF - 0.21, 3.06
    B(0, sy, sz, sw, 0.204, sh, WHITE, 0.069, n="Main sign border")
    B(0, sy - 0.105, sz, sw - 0.104, 0.054, sh - 0.104, NAVY, 0.034, n="Main sign face")
    pie(-sw * 0.5 + sh * 0.62, sy - 0.191, sz, sh * 0.367)
    label("JUST ONE MORE SLICE", 0.242, sy - 0.162, sz, sw - sh * 1.38, lit, "ExtraBoldItalic", sh * 0.574)

    # Window poster, PICKUP text, and glowing OPEN sign
    poster(-2.96, EXT_YF - 0.195, 1.43, CHERRY, 0.74)
    label("PICKUP", -1.56, EXT_YF - 0.19, 1.60, 0.89, lit, "ExtraBoldItalic", 0.202)
    B(2.78, EXT_YF - 0.19, 1.44, 1.02, 0.052, 0.41, COAL, 0.044, n="Open sign box")
    label("OPEN", 2.78, EXT_YF - 0.23, 1.448, 0.77, glow("ff552c", 4.6), h=0.264)
    B(2.78, EXT_YF - 0.233, 1.268, 0.86, 0.022, 0.018, glow("4dcaff", 3.0), n="Open neon bar")

    # Side PIZZA billboard with crisp white frame (right wall)
    B(EXT_X + 0.065, 0.55, 2.38, 0.095, 3.46, 1.51, WHITE, 0.035, n="Side sign border")
    B(EXT_X + 0.105, 0.55, 2.38, 0.075, 3.348, 1.398, NAVY, 0.025, n="Side sign face")
    label("PIZZA", EXT_X + 0.165, 0.55, 2.40, 2.866, lit, "ExtraBoldItalic", 0.795, pi / 2)

    # --- Sidewalk Props (Scooter, Navy Planters, A-frame Menu) ---
    studio.group("Exterior • Sidewalk")
    scooter(-2.22, EXT_YF - 1.82)
    pot(-3.68, EXT_YF - 1.05, 0.96, NAVY)
    pot(3.45, EXT_YF - 0.58, 1.0, NAVY)
    menu(2.60, EXT_YF - 1.32, NAVY)

    # Tag Exterior objects for Explore baking/collision
    for col in scene.collection.children:
        if not col.name.startswith("Exterior"):
            continue
        for obj in col.objects:
            if obj.type == "FONT":
                obj["batch"] = "Lettering"
                obj["walkable"] = False
            elif col.name == "Exterior • Sidewalk":
                obj["batch"] = "Exterior"
                obj["walkable"] = max(obj.dimensions) >= 0.28
            else:
                obj["batch"] = "Exterior"
                obj["walkable"] = max(obj.dimensions) >= 0.24


# ---------------------------------------------------------------------------
# 3. Studio lighting, ground plane, and review cameras
# ---------------------------------------------------------------------------
def build_studio_and_cameras():
    studio.group("Studio • Ground")
    # Sidewalk apron + neutral village grass pad for standalone inspection (excluded from GLB)
    B(0, EXT_YF - 2.0, -0.055, 11.4, 4.0, 0.11, "e0d6be", 0.015, n="Studio apron")
    B(0, Y_MID, -0.11, 80.0, 80.0, 0.10, "98b763", 0.0, n="Studio ground")

    studio.group("Studio • Lights and cameras")
    scene.world = bpy.data.worlds.new("Village daylight")
    scene.world.use_nodes = True
    sky = scene.world.node_tree.nodes["Background"]
    sky.inputs[0].default_value = (0.79, 0.888, 1.0, 1.0)
    sky.inputs[1].default_value = 0.83

    sun = bpy.data.lights.new("Afternoon", "SUN")
    sun.energy = 3.7
    sun.angle = 0.17
    sun.color = (1.0, 0.855, 0.69)
    sun_ob = studio.put("Afternoon", (-5, -12, 10), sun)
    sun_ob.rotation_euler = Vector((5, 7, -10)).to_track_quat("-Z", "Y").to_euler()

    # Soft interior fill lights so interior preview & open-doorway view look bright and inviting
    def fill(name, pos, target, power, size, tint):
        ld = bpy.data.lights.new(name, "AREA")
        ld.energy = power
        ld.color = studio.rgb(tint)
        ld.shape = "DISK"
        ld.size = size
        ob = studio.put(name, pos, ld)
        ob.rotation_euler = (Vector(target) - ob.location).to_track_quat("-Z", "Y").to_euler()

    fill("Interior key", (-0.5, -1.5, 3.05), (-0.4, 0.4, 0.9), 260, 2.2, "fff1dc")
    fill("Interior kitchen", (0.2, 1.5, 3.05), (0.0, 1.2, 1.0), 190, 2.0, "ffebd2")
    fill("Lobby bounce", (1.1, -3.1, 2.95), (0.5, -1.0, 1.0), 140, 1.6, "e4f0ff")

    def cam(name, pos, target, lens=0, span=0):
        cd = bpy.data.cameras.new(name)
        ob = studio.put(name, pos, cd)
        if lens:
            cd.lens = lens
            cd.clip_start = 0.03
        else:
            cd.type = "ORTHO"
            cd.ortho_scale = span
        ob.rotation_euler = (Vector(target) - ob.location).to_track_quat("-Z", "Y").to_euler()
        return ob

    views = {
        "street": cam("01 • Street", (7.8, EXT_YF - 18.5, 8.2), (0.2, Y_MID + 0.4, 2.1), span=13.2),
        "approach": cam("02 • Approach (eye)", (1.16, EXT_YF - 5.4, 1.63), (0.65, -0.5, 1.38), lens=28),
        "rear": cam("03 • Rear 3/4", (-8.5, EXT_YB + 15.5, 7.6), (0.0, Y_MID, 1.9), span=13.6),
        "overview": cam("04 • Overview", (10.5, EXT_YF - 12.0, 14.5), (0.0, Y_MID, 1.6), span=14.2),
        "interior": cam("05 • Interior lobby", (1.15, -3.55, 1.63), (-0.45, 0.45, 1.25), lens=26),
        "detail": cam("06 • Pizza close-up", (0.04, -1.35, 1.56), (0.02, -0.08, 1.01), lens=35),
    }

    scene.camera = views["street"]
    scene.render.engine = "CYCLES"
    scene.cycles.use_denoising = "no-denoise" not in options
    scene.cycles.samples = 3 if draft else 8
    scene.cycles.max_bounces = 4
    scene.cycles.diffuse_bounces = 2
    scene.view_settings.view_transform = "AgX"
    scene.view_settings.look = "AgX - Medium High Contrast"
    scene.view_settings.exposure = 0.05
    scene.render.image_settings.file_format = "PNG"
    scene.render.resolution_percentage = 45 if draft else 100
    scene.render.threads_mode = "FIXED"
    scene.render.threads = 4
    return views


import_and_clean_interior()
build_pickup_classic_exterior()
views = build_studio_and_cameras()

models_dir = out_dir / "models"
previews_dir = out_dir / "previews"
models_dir.mkdir(parents=True, exist_ok=True)
previews_dir.mkdir(parents=True, exist_ok=True)

if not draft:
    bpy.ops.file.pack_all()
    blend_path = models_dir / "just-one-more-slice.blend"
    bpy.ops.wm.save_as_mainfile(filepath=str(blend_path), compress=True)
    print(f"Saved Blender master: {blend_path}")

if "glb" in options:
    bpy.context.view_layer.update()
    bpy.ops.object.select_all(action="DESELECT")
    for col in scene.collection.children:
        if col.name.startswith("Studio"):
            continue
        for obj in col.all_objects:
            if obj.type in ("MESH", "CURVE", "FONT", "EMPTY"):
                obj.select_set(True)
    glb_path = models_dir / "just-one-more-slice.glb"
    bpy.ops.export_scene.gltf(
        filepath=str(glb_path),
        use_selection=True,
        export_format="GLB",
        export_apply=True,
        export_extras=True,
    )
    print(f"Exported review GLB: {glb_path}")

for name, cam_ob in views.items():
    if name not in options:
        continue
    scene.camera = cam_ob
    interior_cam = name in ("approach", "interior", "detail")
    scene.render.resolution_x, scene.render.resolution_y = (1440, 810) if interior_cam else (1280, 884)
    scene.view_settings.exposure = -0.15 if name in ("interior", "detail") else 0.05
    scene.cycles.samples = 3 if draft else (12 if interior_cam else 8)
    scene.render.filepath = str(previews_dir / f"{name}.png")
    bpy.ops.render.render(write_still=True)
