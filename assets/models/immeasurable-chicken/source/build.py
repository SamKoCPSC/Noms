"""Build the standalone Immeasurable Chicken building (Exterior 2C + Interior 2C).

Generates crisp printed menu/signage textures via generate_art.py into a
temporary directory, packs them into immeasurable-chicken.blend, and optionally
renders daylight previews.

Usage (from repo root):
    blender -b --factory-startup --python-exit-code 1 \
      -P assets/models/immeasurable-chicken/source/build.py -- \
      assets/models/immeasurable-chicken street interior counter
"""

import importlib
import math
import random
import subprocess
import sys
import tempfile
from math import atan2, cos, hypot, pi, sin, tau
from pathlib import Path

import bmesh
import bpy
from mathutils import Vector

args = sys.argv[sys.argv.index("--") + 1 :]
if not args:
    raise SystemExit("Usage: build.py -- <output-dir> [street interior counter ...]")

out_dir = Path(args[0]).resolve()
options = set(args[1:])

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
scene.name = "Immeasurable Chicken"
scene.unit_settings.system = "METRIC"

# Generate 2D graphic textures into a temporary directory and pack them into the .blend
tmp_tex_ctx = tempfile.TemporaryDirectory(prefix="ic_textures_")
tex_dir = Path(tmp_tex_ctx.name)
subprocess.run(
    ["python3", str(here / "generate_art.py"), str(tex_dir)],
    check=True,
)

# Dimensions (metres, interior floor at Z = 0, visitors enter from negative Y)
# Matches Just One More Slice's standalone shop scale (7.60 x 7.68 m).
X_HALF = 3.715
Y_FRONT = -4.250
Y_BACK = 3.250
Y_MID = (Y_FRONT + Y_BACK) * 0.5  # -0.500
DEPTH = Y_BACK - Y_FRONT          #  7.500
WIDTH = X_HALF * 2.0              #  7.430

# Open walkable center doorway (Exterior 2C)
DOOR_L = -0.660
DOOR_R = 0.660
DOOR_X = 0.000
DOOR_W = DOOR_R - DOOR_L          #  1.320
DOOR_H = 2.360
CEIL_Z = 3.480
ROOF_Z = 3.550

# Exterior outer skin
EXT_X = 3.800
EXT_YF = -4.340
EXT_YB = 3.340
EXT_W = EXT_X * 2.0
EXT_D = EXT_YB - EXT_YF

# Palette (Exterior 2C & Interior 2C — Classic Cajun Pickup + Reviewer Wit)
BRICK = "b65b3e"
BRICK_MORTAR = "cbb9a4"
ORANGE = "d65d28"
ORANGE_BRIGHT = "e97336"
ORANGE_DEEP = "b2461c"
TEAL = "205763"
TEAL_DARK = "163d46"
CREAM = "f2e7ce"
IVORY = "faf3e3"
WHITE = "fffdf8"
FLOOR_TILE = "e9e0ce"
SUBWAY = "f6f3eb"
GROUT = "c5beb0"
SLATE = "4b5560"
STEEL = "bec6cd"
STEEL_DARK = "7c8690"
CHROME = "dce2e8"
GLASS_DARK = "243c48"
GLASS_TINT = "345c6e"
BRASS = "dfa842"
BRASS_DARK = "ad7c24"
WOOD = "8f5734"
WOOD_DARK = "5b351e"
WALNUT = "4c2d1b"
KRAFT = "b88c5a"
CHARCOAL = "252b31"
CHARCOAL_SOFT = "394149"
SUIT_GRAY = "6d737a"
SUIT_DARK = "4e535a"
TIE_RED = "7b2129"
CHECK_RED = "cc3b30"
CHICKEN_GOLD = "d6862e"
CHICKEN_CRISP = "b9691d"
CHICKEN_LIGHT = "e6a44c"
BISCUIT = "e7bc70"
BISCUIT_TOP = "cf933e"
SHRIMP_TAIL = "df614c"
SAUCE_RED = "a6221e"
OIL_GOLD = "c88b24"
CAR_CREAM = "efe4c7"
CAR_CREAM_SHADE = "ded0ae"
CAR_SEAT = "8b5d3b"
CAR_TIRE = "262a2f"
LEAVES = ["37744c", "549440", "7cb348"]
NEON_RED = "ff5540"
NEON_BLUE = "5ad0ff"
PENCIL_YELLOW = "e8b530"
ERASER_PINK = "df8286"

fonts = {}
foliage_meshes = {}
loaded_images = {}

lit_warm = studio.mat("ffefc4", glow=1.25)
lit_bright = studio.mat("fff7e3", glow=1.65)
lit_warmer = studio.mat("ffb854", glow=1.55)
metal_steel = studio.mat(STEEL, metal=0.72, rough=0.26)
metal_steel_dark = studio.mat(STEEL_DARK, metal=0.68, rough=0.34)
metal_chrome = studio.mat(CHROME, metal=0.92, rough=0.14)
metal_brass = studio.mat(BRASS, metal=0.85, rough=0.24)
metal_brass_dark = studio.mat(BRASS_DARK, metal=0.78, rough=0.34)


def clear_glass_mat(name="Clear glass", color=(0.94, 0.985, 1.0), rough=0.015):
    if name in bpy.data.materials:
        return bpy.data.materials[name]
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    m.diffuse_color = (*color, 1.0)
    shader = m.node_tree.nodes["Principled BSDF"]
    shader.inputs["Base Color"].default_value = (*color, 1.0)
    shader.inputs["Roughness"].default_value = rough
    shader.inputs["IOR"].default_value = 1.45
    shader.inputs["Transmission Weight"].default_value = 0.92
    return m


GLASS_CLEAR = clear_glass_mat("Clear glazing")
WATER_CLEAR = clear_glass_mat("Water glass", color=(0.82, 0.94, 0.99), rough=0.08)


def glow(c, power=1.5):
    return studio.mat(c, glow=power)


def tone(c, f):
    return "".join("%02x" % min(255, round(int(c[i : i + 2], 16) * f)) for i in (0, 2, 4))


def B(x, y, z, w, d, h, c, b=0.008, a=0, n="Block", finish=None):
    return studio.box(n, (x, y, z), (w, d, h), c, b, a, finish=finish)


def bar(a, b, w, c, depth=None, n="Beam"):
    v = Vector(b) - Vector(a)
    ob = studio.box(n, (Vector(a) + Vector(b)) / 2, (w, depth or w, v.length), c, min(0.007, w * 0.16))
    ob.rotation_euler = v.to_track_quat("Z", "Y").to_euler()
    return ob


def O(x, y, z, r, c, sy=1, sz=1, n="Detail"):
    return studio.ball(n, (x, y, z), (r, r * sy, r * sz), c)


def C(x, y, z, r, h, c, n="Cylinder", segs=18, bevel=0.0):
    return studio.disc(n, (x, y, z), r, h, c, segs, bevel)


def R(a, b, r, c, n="Rod", segs=12):
    return studio.rod(n, a, b, r, c, segs)


def front_disc(x, y, z, r, c, th=0.04, n="Disc", segs=18):
    ob = C(x, y, z, r, th, c, n=n, segs=segs, bevel=min(0.004, th * 0.15))
    ob.rotation_euler.x = pi / 2
    return ob


def path(pts, r, c, n="Trim"):
    return studio.tube(n, pts, r, c)


def load_image(img_name):
    if img_name in loaded_images:
        return loaded_images[img_name]
    img_path = tex_dir / f"{img_name}.png"
    img = bpy.data.images.load(str(img_path), check_existing=True)
    img.name = img_name
    loaded_images[img_name] = img
    return img


def textured_quad(name, pos, w, h, img_name, *, rot=(0.0, 0.0, 0.0), emit=0.0, rough=0.38):
    """Create a UV-mapped quad in the local XZ plane facing -Y with packed PNG texture."""
    mesh = bpy.data.meshes.new(name)
    verts = [
        (-w * 0.5, 0.0, -h * 0.5),
        (w * 0.5, 0.0, -h * 0.5),
        (w * 0.5, 0.0, h * 0.5),
        (-w * 0.5, 0.0, h * 0.5),
    ]
    mesh.from_pydata(verts, [], [(0, 1, 2, 3)])
    uv_layer = mesh.uv_layers.new(name="UVMap")
    uvs = [(0.0, 0.0), (1.0, 0.0), (1.0, 1.0), (0.0, 1.0)]
    for loop_idx, uv in enumerate(uvs):
        uv_layer.data[loop_idx].uv = uv
    mesh.update()

    mat_name = f"Print · {img_name}" + (f" · e{emit:.2f}" if emit > 0 else "")
    mat = bpy.data.materials.get(mat_name)
    if mat is None:
        mat = bpy.data.materials.new(mat_name)
        mat.use_nodes = True
        nodes = mat.node_tree.nodes
        links = mat.node_tree.links
        bsdf = nodes["Principled BSDF"]
        bsdf.inputs["Roughness"].default_value = rough
        tex = nodes.new("ShaderNodeTexImage")
        tex.image = load_image(img_name)
        tex.extension = "EXTEND"
        links.new(tex.outputs["Color"], bsdf.inputs["Base Color"])
        if emit > 0:
            links.new(tex.outputs["Color"], bsdf.inputs["Emission Color"])
            bsdf.inputs["Emission Strength"].default_value = emit
    mesh.materials.append(mat)
    ob = studio.put(name, pos, mesh)
    ob.rotation_euler = rot
    return ob


def blocks(items, n):
    """Build many aligned brick/tile boxes as a single multi-material mesh."""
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
    m.update()
    return studio.put(n, (0, 0, 0), m)


def brick_strip(x0, x1, y, z0, z1, normal_y, c, items):
    """Add staggered brick courses on an X-aligned facade facing normal_y (-1 or +1)."""
    w = x1 - x0
    h = z1 - z0
    if w <= 0.04 or h <= 0.04:
        return
    rows = max(1, round(h / 0.145))
    dy = h / rows
    yy = y + normal_y * 0.013
    for j in range(rows):
        u = -0.18 * (j % 2)
        while u < w:
            a = max(0.0, u)
            b = min(w, u + 0.36)
            if b - a > 0.025:
                items.append(
                    (
                        x0 + (a + b) * 0.5,
                        yy,
                        z0 + dy * (j + 0.5),
                        b - a - 0.010,
                        0.026,
                        dy - 0.010,
                        tone(c, random.choice((0.92, 0.96, 1.0, 1.0, 1.04, 1.08))),
                    )
                )
            u += 0.36


def brick_side(x, y0, y1, z0, z1, normal_x, c, items):
    """Add staggered brick courses on a Y-aligned side wall facing normal_x (-1 or +1)."""
    d = y1 - y0
    h = z1 - z0
    if d <= 0.04 or h <= 0.04:
        return
    rows = max(1, round(h / 0.145))
    dy = h / rows
    xx = x + normal_x * 0.013
    for j in range(rows):
        u = -0.18 * (j % 2)
        while u < d:
            a = max(0.0, u)
            b = min(d, u + 0.36)
            if b - a > 0.025:
                items.append(
                    (
                        xx,
                        y0 + (a + b) * 0.5,
                        z0 + dy * (j + 0.5),
                        0.026,
                        b - a - 0.010,
                        dy - 0.010,
                        tone(c, random.choice((0.92, 0.96, 1.0, 1.0, 1.04, 1.08))),
                    )
                )
            u += 0.36


def font_for(weight="bold"):
    if weight in fonts:
        return fonts[weight]
    candidates = {
        "bold": [
            "/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf",
            "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf",
        ],
        "regular": [
            "/usr/share/fonts/truetype/liberation/LiberationSans-Regular.ttf",
            "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf",
        ],
        "serif": [
            "/usr/share/fonts/truetype/dejavu/DejaVuSerif-Bold.ttf",
        ],
    }
    for p in candidates[weight]:
        if Path(p).exists():
            fonts[weight] = bpy.data.fonts.load(p)
            return fonts[weight]
    return None


def text3d(
    body,
    pos,
    size,
    c,
    *,
    rot=(pi / 2, 0, 0),
    extrude=0.008,
    align_x="CENTER",
    align_y="CENTER",
    weight="bold",
    space_line=1.12,
    n="Sign text",
    emissive=0.0,
):
    curve = bpy.data.curves.new(n, "FONT")
    curve.body = body
    curve.size = size
    curve.extrude = extrude
    curve.bevel_depth = min(0.0018, extrude * 0.25)
    curve.align_x = align_x
    curve.align_y = align_y
    curve.space_line = space_line
    f = font_for(weight)
    if f:
        curve.font = f
    mat = glow(c, emissive) if emissive else studio.mat(c, rough=0.36)
    curve.materials.append(mat)
    ob = studio.put(n, pos, curve)
    ob.rotation_euler = rot
    return ob


def tag_collection(coll, batch, walkable=None):
    for ob in coll.objects:
        if ob.type not in {"MESH", "CURVE", "FONT"}:
            continue
        if "batch" not in ob:
            ob["batch"] = batch
        if "walkable" not in ob:
            if walkable is not None:
                ob["walkable"] = walkable
            else:
                ob["walkable"] = max(ob.dimensions) >= 0.26


def crispy_blob(name, pos, rx, ry, rz, color, seed=1, subdivs=2, bump=0.22, rot=(0, 0, 0), parent=None):
    """Create an organic bumpy fried-crust mesh using deterministic icosphere displacement."""
    rng = random.Random(seed)
    bm = bmesh.new()
    bmesh.ops.create_icosphere(bm, subdivisions=subdivs, radius=1.0)
    # Deterministic harmonic + micro crag displacement for crispy batter texture
    p1 = rng.uniform(0, tau)
    p2 = rng.uniform(0, tau)
    p3 = rng.uniform(0, tau)
    for v in bm.verts:
        x, y, z = v.co
        wobble = (
            1.0
            + bump * 0.55 * sin(3.4 * x + p1) * cos(3.2 * y + p2)
            + bump * 0.45 * sin(5.6 * z + p3) * cos(4.1 * x - 3.3 * y)
            + rng.uniform(-bump * 0.35, bump * 0.35)
        )
        v.co = Vector((x * rx * wobble, y * ry * wobble, z * rz * wobble))
    mesh = bpy.data.meshes.new(name)
    bm.to_mesh(mesh)
    bm.free()
    for poly in mesh.polygons:
        poly.use_smooth = False  # Faceted crispy ridges catch light like fried breading!
    mesh.update()
    ob = studio.put(name, pos, mesh, color)
    ob.rotation_euler = rot
    if parent:
        ob.parent = parent
    return ob


def make_drumstick(pos, scale=1.0, rot=(0, 0, 0), parent=None, n="Drumstick", seed=7):
    """Realistic crispy fried chicken drumstick with craggy batter and white bone end."""
    root = studio.put(n, pos, None)
    root.rotation_euler = rot
    if parent:
        root.parent = parent

    # Meaty upper bulb + mid taper + crispy winglet crust
    crispy_blob(n + " meat", (0, 0, 0.012 * scale), 0.068 * scale, 0.056 * scale, 0.095 * scale, CHICKEN_GOLD, seed=seed, subdivs=2, bump=0.24, parent=root)
    crispy_blob(n + " taper", (0.005 * scale, -0.004 * scale, -0.058 * scale), 0.042 * scale, 0.036 * scale, 0.052 * scale, CHICKEN_CRISP, seed=seed + 13, subdivs=1, bump=0.28, parent=root)
    crispy_blob(n + " flake", (-0.025 * scale, 0.018 * scale, 0.035 * scale), 0.038 * scale, 0.032 * scale, 0.044 * scale, CHICKEN_LIGHT, seed=seed + 29, subdivs=1, bump=0.26, parent=root)

    # Exposed drumstick bone & knuckle
    bone = C(0, 0, -0.112 * scale, 0.013 * scale, 0.072 * scale, IVORY, n=n + " bone", segs=10)
    k1 = O(-0.013 * scale, 0, -0.148 * scale, 0.015 * scale, IVORY, sy=0.85, sz=0.95, n=n + " knuckle L")
    k2 = O(0.013 * scale, 0, -0.148 * scale, 0.015 * scale, IVORY, sy=0.85, sz=0.95, n=n + " knuckle R")
    for p in (bone, k1, k2):
        p.parent = root
    return root


def make_biscuit(pos, scale=1.0, n="Cheddar biscuit", seed=17):
    """Layered flaky craggy golden cheddar biscuit with melted cheese & herb flecks."""
    root = studio.put(n, pos, None)
    # Flaky bottom half (organic displaced disc)
    crispy_blob(n + " base", (0, 0, 0.015 * scale), 0.046 * scale, 0.044 * scale, 0.017 * scale, BISCUIT, seed=seed, subdivs=2, bump=0.14, parent=root)
    # Recessed flaky split seam
    seam = C(0, 0, 0.027 * scale, 0.041 * scale, 0.006 * scale, "c99444", n=n + " seam", segs=14)
    seam.parent = root
    # Craggy browned crown
    crispy_blob(n + " crown", (0, 0, 0.039 * scale), 0.048 * scale, 0.046 * scale, 0.018 * scale, BISCUIT_TOP, seed=seed + 5, subdivs=2, bump=0.20, parent=root)
    # Cheddar cheese & chive flecks on crown
    flecks = [
        (0.020, 0.014, 0.052, 0.007, ORANGE_BRIGHT),
        (-0.019, -0.010, 0.051, 0.006, ORANGE_BRIGHT),
        (0.004, -0.024, 0.049, 0.006, ORANGE),
        (-0.010, 0.022, 0.050, 0.005, "5a8b3c"),
        (0.022, -0.014, 0.048, 0.005, "5a8b3c"),
    ]
    for idx, (fx, fy, fz, fr, fcol) in enumerate(flecks):
        p = O(fx * scale, fy * scale, fz * scale, fr * scale, fcol, sy=0.8, sz=0.45, n=f"{n} fleck {idx}")
        p.parent = root
    return root


def make_tiny_shrimp(pos, scale=1.0, n="Tiny butterfly shrimp", seed=23):
    """Comically small curled crispy cheddar-breaded butterfly shrimp."""
    root = studio.put(n, pos, None)
    # Curled craggy breaded shrimp lobes along a C-curve
    segs = [
        ((-0.022, -0.004, 0.015), (0.018, 0.015, 0.014), CHICKEN_GOLD),
        ((-0.010, 0.007, 0.021), (0.017, 0.015, 0.015), CHICKEN_LIGHT),
        ((0.006, 0.008, 0.020), (0.015, 0.013, 0.013), CHICKEN_CRISP),
        ((0.020, 0.000, 0.015), (0.012, 0.011, 0.010), CHICKEN_GOLD),
    ]
    for idx, ((x, y, z), (rx, ry, rz), col) in enumerate(segs):
        crispy_blob(
            f"{n} body {idx}",
            (x * scale, y * scale, z * scale),
            rx * scale,
            ry * scale,
            rz * scale,
            col,
            seed=seed + idx * 7,
            subdivs=1,
            bump=0.25,
            parent=root,
        )
    # Splayed coral-pink butterfly tail fan sticking up
    for idx, (dx, dy, dz, rx_a, ry_a, rz_a) in enumerate(
        [
            (0.031, -0.006, 0.024, 0.15, -0.52, 0.35),
            (0.030, 0.002, 0.027, -0.15, -0.64, -0.28),
        ]
    ):
        tail = B(dx * scale, dy * scale, dz * scale, 0.020 * scale, 0.005 * scale, 0.013 * scale, SHRIMP_TAIL, 0.002 * scale, n=f"{n} tail {idx}")
        tail.rotation_euler = (rx_a, ry_a, rz_a)
        tail.parent = root
    return root


def make_bucket(pos, scale=1.0, seed=1, n="Chicken bucket"):
    """Tapered paper fried-chicken bucket with orange vertical stripes, rolled rim, and chicken."""
    root = studio.put(n, pos, None)
    r_bot = 0.095 * scale
    r_top = 0.132 * scale
    h = 0.255 * scale
    # Tapered ivory bucket body
    body = studio.turn(
        n + " body",
        (0, 0, 0),
        [(0.0, r_bot), (h, r_top)],
        IVORY,
        n=16,
    )
    body.parent = root
    # Rolled white top lip
    rim = studio.turn(
        n + " rim",
        (0, 0, 0),
        [(h - 0.012 * scale, r_top), (h + 0.008 * scale, r_top + 0.009 * scale), (h + 0.014 * scale, r_top - 0.003 * scale)],
        WHITE,
        n=16,
    )
    rim.parent = root
    # Alternating orange tapered stripe ribs around the bucket
    n_stripes = 8
    slope = atan2(r_top - r_bot, h)
    r_mid = (r_bot + r_top) * 0.5 + 0.002 * scale
    stripe_w = (tau * r_mid) / (n_stripes * 2.0)
    for i in range(n_stripes):
        ang = i * tau / n_stripes
        st = B(
            r_mid * cos(ang),
            r_mid * sin(ang),
            h * 0.49,
            0.006 * scale,
            stripe_w,
            h * 0.94,
            ORANGE,
            0.001 * scale,
            n=f"{n} stripe {i}",
        )
        # Rotate around Z to face radially outward, then tilt outward by slope
        st.rotation_euler = (0.0, -slope, ang)
        st.parent = root
    # Bumpy golden fried chicken peeking over the rim
    for j in range(3):
        ang = j * tau / 3 + seed * 0.4
        crispy_blob(
            f"{n} piece {j}",
            (0.042 * scale * cos(ang), 0.042 * scale * sin(ang), h + 0.022 * scale + 0.010 * (j % 2) * scale),
            0.062 * scale,
            0.050 * scale,
            0.044 * scale,
            CHICKEN_GOLD if j % 2 == 0 else CHICKEN_CRISP,
            seed=seed * 11 + j,
            subdivs=1,
            bump=0.26,
            parent=root,
        )
    return root


def make_kraft_bag(pos, rot_z=0.0, scale=1.0, n="Kraft bag"):
    """Folded brown paper takeout bag with pinched gusset top and orange sticker seal."""
    root = studio.put(n, pos, None)
    root.rotation_euler.z = rot_z
    B(0, 0, 0.13 * scale, 0.22 * scale, 0.14 * scale, 0.26 * scale, KRAFT, 0.006 * scale, n=n + " body", finish="linen").parent = root
    # Folded top flap
    fold = B(0, -0.015 * scale, 0.265 * scale, 0.225 * scale, 0.055 * scale, 0.055 * scale, tone(KRAFT, 0.92), 0.004 * scale, n=n + " fold")
    fold.rotation_euler.x = 0.25
    fold.parent = root
    # Orange round tamper sticker seal
    seal = front_disc(0, -0.048 * scale, 0.245 * scale, 0.022 * scale, ORANGE, 0.005 * scale, n=n + " seal", segs=12)
    seal.parent = root
    return root


def make_bottle(pos, color, label_col=IVORY, n="Drink bottle"):
    """Turned commercial soda bottle with tapered shoulder, neck, cap, and wrap label."""
    root = studio.put(n, pos, None)
    body = studio.turn(
        n + " shell",
        (0, 0, 0),
        [(0.0, 0.031), (0.012, 0.033), (0.115, 0.033), (0.148, 0.016), (0.172, 0.014)],
        color,
        n=12,
    )
    body.parent = root
    lbl = C(0, 0, 0.072, 0.0342, 0.052, label_col, n=n + " label", segs=12)
    lbl.parent = root
    cap = C(0, 0, 0.180, 0.0165, 0.018, WHITE if color != BRASS else CHARCOAL, n=n + " cap", segs=10)
    cap.parent = root
    return root


def make_can(pos, color, n="Drink can"):
    """Aluminum soda can with tapered brushed-silver top & bottom rims."""
    root = studio.put(n, pos, None)
    body = studio.turn(
        n + " body",
        (0, 0, 0),
        [(0.0, 0.028), (0.008, 0.032), (0.106, 0.032), (0.118, 0.027)],
        color,
        n=12,
    )
    body.parent = root
    top = C(0, 0, 0.119, 0.027, 0.004, metal_chrome, n=n + " lid", segs=12)
    top.parent = root
    return root


def make_foliage_tuft(x, y, z, r, c, sz=1.0):
    if c not in foliage_meshes:
        m = bpy.data.meshes.new(f"Foliage_{c}")
        bm = bmesh.new()
        bmesh.ops.create_icosphere(bm, subdivisions=2, radius=1.0)
        bm.to_mesh(m)
        bm.free()
        for poly in m.polygons:
            poly.use_smooth = True
        m.update()
        foliage_meshes[c] = m
    ob = studio.put("Foliage", (x, y, z), foliage_meshes[c], c)
    ob.rotation_euler = (random.uniform(-0.3, 0.3), random.uniform(-0.3, 0.3), random.uniform(0, tau))
    ob.scale = (r, r * 0.92, r * sz)
    return ob


def make_planter(x, y, s=1.0):
    """Tapered teal ceramic planter with organic multi-clustered topiary foliage."""
    studio.turn(
        "Planter pot",
        (x, y, 0.0),
        [(0.0, 0.19 * s), (0.36 * s, 0.25 * s), (0.42 * s, 0.265 * s)],
        TEAL,
        n=20,
    )
    C(x, y, 0.42 * s, 0.275 * s, 0.055 * s, TEAL_DARK, n="Planter rim", segs=20, bevel=0.010)
    C(x, y, 0.41 * s, 0.23 * s, 0.02 * s, WALNUT, n="Planter soil", segs=16)
    C(x, y, 0.50 * s, 0.032 * s, 0.18 * s, WOOD_DARK, n="Topiary stem", segs=10)
    # Dense organic boxwood-style clustered foliage crown
    for j in range(10):
        a = tau * j / 10 + random.uniform(-0.10, 0.10)
        rad = (0.145 if j % 2 == 0 else 0.115) * s
        make_foliage_tuft(
            x + rad * cos(a),
            y + rad * sin(a),
            s * (0.64 + 0.08 * (j % 3)),
            0.135 * s,
            LEAVES[j % len(LEAVES)],
            sz=1.10,
        )
    for j in range(5):
        a = tau * j / 5 + 0.3
        make_foliage_tuft(
            x + 0.085 * s * cos(a),
            y + 0.085 * s * sin(a),
            0.84 * s,
            0.125 * s,
            LEAVES[(j + 1) % len(LEAVES)],
            sz=1.06,
        )
    make_foliage_tuft(x, y, 0.92 * s, 0.13 * s, LEAVES[2], sz=1.02)


def make_awning(x, y, z, w, d, c, h=0.30):
    """Scalloped orange-and-ivory striped storefront awning with steel support brackets."""
    n = max(3, round(w / 0.25))
    if n % 2 == 0:
        n += 1
    sw = w / n
    # Top aluminum wall header bar
    B(x, y - 0.03, z + 0.03, w + 0.06, 0.07, 0.07, TEAL_DARK, 0.008, n="Awning header")
    for j in range(n):
        xx = x + (j - (n - 1) * 0.5) * sw
        col = c if j % 2 == 0 else IVORY
        slat = B(xx, y - d * 0.5, z - h * 0.5, sw + 0.004, hypot(d, h), 0.065, col, 0.006, n=f"Awning slope {j}")
        slat.rotation_euler.x = atan2(h, d)
        B(xx, y - d, z - h - 0.062, sw + 0.004, 0.052, 0.135, col, 0.006, n=f"Awning valance {j}")
        front_disc(xx, y - d - 0.006, z - h - 0.122, sw * 0.49, col, 0.052, n=f"Awning scallop {j}", segs=16)
    # Angled dark-teal structural steel braces underneath
    for s in (-1, 1):
        bx = x + s * (w * 0.5 - 0.14)
        bar((bx, y - 0.02, z - h - 0.44), (bx, y - d + 0.08, z - h - 0.02), 0.034, TEAL_DARK, n="Awning brace")
        bar((bx, y - 0.02, z - h - 0.04), (bx, y - d + 0.06, z - h - 0.04), 0.028, TEAL_DARK, n="Awning arm")


def make_side_window(x, y, z, w, h, c, normal_x=1):
    """Recessed architectural multi-pane side wall window."""
    s = normal_x
    B(x, y, z, 0.06, w, h, GLASS_DARK, 0.004, n="Side window recess")
    B(x + s * 0.032, y, z, 0.016, w - 0.10, h - 0.10, GLASS_CLEAR, 0.002, n="Side window glass")
    for k in (-1, 1):
        B(x + s * 0.055, y + k * (w - 0.06) * 0.5, z, 0.10, 0.08, h + 0.04, c, 0.006, n="Side window jamb")
        B(x + s * 0.055, y, z + k * (h - 0.06) * 0.5, 0.10, w + 0.02, 0.08, c, 0.006, n="Side window rail")
    B(x + s * 0.095, y, z - h * 0.5 - 0.02, 0.18, w + 0.16, 0.085, CREAM, 0.008, n="Side window sill", finish="stone")
    B(x + s * 0.058, y, z + 0.20 * h, 0.06, w - 0.06, 0.05, c, 0.004, n="Side window transom")
    B(x + s * 0.058, y, z, 0.06, 0.055, h - 0.06, c, 0.004, n="Side window mullion")


random.seed(2017)

# ============================================================================
# 1. INTERIOR SHELL (walls, quarry floor, checkered border, ceiling, subway tile)
# ============================================================================
c_shell = studio.group("Interior • Shell")

# Main floor slab (walkable)
B(0, Y_MID, -0.04, WIDTH, DEPTH, 0.08, FLOOR_TILE, 0.004, n="Interior floor", finish="stone")

# Ribbed commercial doormat inside doorway
B(DOOR_X, Y_FRONT + 0.44, 0.007, 1.22, 0.68, 0.014, CHARCOAL, 0.004, n="Doormat border")
B(DOOR_X, Y_FRONT + 0.44, 0.011, 1.12, 0.58, 0.010, TEAL_DARK, 0.002, n="Doormat weave", finish="linen")
for rib in range(7):
    B(DOOR_X, Y_FRONT + 0.21 + rib * 0.075, 0.016, 1.06, 0.018, 0.004, TEAL, 0.001, n=f"Doormat rib {rib}")

# Orange-and-cream checkered floor border (batched into one clean mesh)
check_items = []
check_y_front = -0.46
tile_s = 0.28
for row in range(2):
    ty = check_y_front + row * tile_s
    for col in range(24):
        tx = -3.22 + col * tile_s
        if (row + col) % 2 == 0:
            check_items.append((tx, ty, 0.004, tile_s - 0.008, tile_s - 0.008, 0.008, ORANGE))
for side_x in (-2.94, 3.22):
    for r in range(11):
        ty = check_y_front - (r + 1) * tile_s
        if r % 2 == 0:
            check_items.append((side_x, ty, 0.004, tile_s - 0.008, tile_s - 0.008, 0.008, ORANGE))
blocks(check_items, "Checkered floor border")

# Ceiling & recessed aluminum-framed LED light troffers
B(0, Y_MID, CEIL_Z + 0.04, WIDTH, DEPTH, 0.08, IVORY, 0.004, n="Interior ceiling")
for lx in (-1.75, 0.0, 1.75):
    for ly in (-2.30, 0.55):
        B(lx, ly, CEIL_Z - 0.008, 1.02, 0.68, 0.024, STEEL_DARK, 0.004, n=f"Troffer frame {lx}_{ly}")
        B(lx, ly, CEIL_Z - 0.018, 0.94, 0.60, 0.016, lit_bright, 0.002, n=f"Troffer lens {lx}_{ly}")

# Interior walls (cream lower wainscoting, burnt-orange upper band, trim & charcoal baseboard)
wall_t = 0.10
B(0, Y_BACK - wall_t / 2, 1.15, WIDTH, wall_t, 2.30, CREAM, 0.004, n="Back wall lower")
B(0, Y_BACK - wall_t / 2, 2.89, WIDTH, wall_t, 1.18, ORANGE, 0.004, n="Back wall upper")
B(0, Y_BACK - wall_t - 0.015, 2.30, WIDTH, 0.045, 0.085, IVORY, 0.006, n="Back wall molding")
B(0, Y_BACK - wall_t - 0.012, 0.075, WIDTH, 0.025, 0.15, CHARCOAL, 0.003, n="Back wall baseboard")

# Glossy white staggered subway tile backsplash behind warmer & fryers (batched!)
B(0.56, Y_BACK - wall_t - 0.012, 1.50, 3.86, 0.022, 1.54, GROUT, 0.002, n="Subway tile backing")
B(0.56, Y_BACK - wall_t - 0.022, 2.28, 3.90, 0.032, 0.032, metal_steel, 0.004, n="Subway tile cap")
tile_items = []
for row in range(12):
    tz = 0.78 + row * 0.122
    offset = 0.115 * (row % 2)
    u = -1.32 - offset
    while u < 2.44:
        a = max(-1.32, u)
        b = min(2.44, u + 0.23)
        if b - a > 0.03:
            tile_items.append(((a + b) * 0.5, Y_BACK - wall_t - 0.024, tz, b - a - 0.007, 0.010, 0.114, SUBWAY))
        u += 0.23
blocks(tile_items, "Subway tiles")

# Left & right interior walls with crown/chair rail & baseboard
for sign, label in ((-1, "Left"), (1, "Right")):
    wx = sign * (X_HALF - wall_t / 2)
    B(wx, Y_MID, 1.15, wall_t, DEPTH, 2.30, CREAM, 0.004, n=f"{label} wall lower")
    B(wx, Y_MID, 2.89, wall_t, DEPTH, 1.18, ORANGE, 0.004, n=f"{label} wall upper")
    B(wx - sign * 0.055, Y_MID, 2.30, 0.045, DEPTH, 0.085, IVORY, 0.006, n=f"{label} wall chair rail")
    B(wx - sign * 0.055, Y_MID, 3.43, 0.055, DEPTH, 0.095, IVORY, 0.006, n=f"{label} wall crown")
    B(wx - sign * 0.052, Y_MID, 0.075, 0.028, DEPTH, 0.15, CHARCOAL, 0.003, n=f"{label} baseboard")

# Front interior wall (framing open doorway & two large storefront windows)
B(-3.45, Y_FRONT + wall_t / 2, CEIL_Z / 2, 0.52, wall_t, CEIL_Z, CREAM, 0.004, n="Front wall far L")
B(3.45, Y_FRONT + wall_t / 2, CEIL_Z / 2, 0.52, wall_t, CEIL_Z, CREAM, 0.004, n="Front wall far R")
B(-0.92, Y_FRONT + wall_t / 2, CEIL_Z / 2, 0.52, wall_t, CEIL_Z, CREAM, 0.004, n="Front wall door L")
B(0.92, Y_FRONT + wall_t / 2, CEIL_Z / 2, 0.52, wall_t, CEIL_Z, CREAM, 0.004, n="Front wall door R")
B(0, Y_FRONT + wall_t / 2, (DOOR_H + CEIL_Z) / 2, WIDTH, wall_t, CEIL_Z - DOOR_H, ORANGE, 0.004, n="Front wall transom")
B(-2.18, Y_FRONT + wall_t / 2, 0.42, 2.04, wall_t, 0.84, CREAM, 0.004, n="Front kneewall L")
B(2.18, Y_FRONT + wall_t / 2, 0.42, 2.04, wall_t, 0.84, CREAM, 0.004, n="Front kneewall R")
# Interior window sills under the front windows
for sign, wx in ((-1, -2.18), (1, 2.18)):
    B(wx, Y_FRONT + 0.11, 0.84, 2.08, 0.14, 0.05, IVORY, 0.006, n=f"Interior window sill {sign}")

tag_collection(c_shell, "Shell", walkable=True)


# ============================================================================
# 2. INTERIOR PROPS (Counter, POS, Kitchen, Menu Boards, Suit Rack, Booth)
# ============================================================================
c_props = studio.group("Interior • Props")

# --- Main Pickup Counter (Y = -0.04..0.68, top at Z = 0.96) ---
COUNTER_Y = 0.32
COUNTER_TOP = 0.96
B(-0.15, COUNTER_Y + 0.02, 0.06, 4.70, 0.64, 0.12, CHARCOAL, 0.005, n="Counter kick")
B(-0.15, COUNTER_Y, 0.52, 4.78, 0.72, 0.80, ORANGE, 0.010, n="Counter body")
# Wainscoting vertical panel stiles & framed front molding on counter
B(-0.15, COUNTER_Y - 0.365, 0.16, 4.82, 0.036, 0.075, CREAM, 0.006, n="Counter lower rail")
B(-0.15, COUNTER_Y - 0.365, 0.86, 4.82, 0.036, 0.065, CREAM, 0.006, n="Counter upper rail")
for px in (-2.48, -1.38, 1.08, 2.18):
    B(px, COUNTER_Y - 0.365, 0.51, 0.075, 0.032, 0.66, ORANGE_DEEP, 0.005, n=f"Counter stile {px}")
# Beveled ivory countertop & brushed stainless tray-slide rail
B(-0.15, COUNTER_Y, COUNTER_TOP - 0.028, 4.94, 0.88, 0.056, IVORY, 0.012, n="Counter top", finish="stone")
B(-0.15, COUNTER_Y - 0.455, COUNTER_TOP - 0.06, 4.72, 0.03, 0.018, metal_steel, 0.003, n="Counter tray rail")
for bx in (-2.25, -1.10, 0.05, 1.15, 2.05):
    B(bx, COUNTER_Y - 0.41, COUNTER_TOP - 0.06, 0.025, 0.08, 0.022, metal_steel_dark, 0.003, n=f"Tray rail bracket {bx}")

# ORDER HERE raised lettering on counter front + angled accent lines
text3d("ORDER HERE", (-0.15, COUNTER_Y - 0.368, 0.52), 0.23, IVORY, rot=(pi / 2, 0, 0), extrude=0.010, n="Order here sign")
for side in (-1, 1):
    for idx, ang in enumerate((-0.28, 0.0, 0.28)):
        dash = B(-0.15 + side * 1.12, COUNTER_Y - 0.370, 0.52 + (idx - 1) * 0.062, 0.10, 0.018, 0.024, CREAM, 0.004, n=f"Counter dash {side}_{idx}")
        dash.rotation_euler.y = side * ang

# --- Left End of Counter: Napkin Dispenser, Receipt Printer, Textured POS, Card Reader, Condiment Caddy ---
# Brushed chrome napkin dispenser
B(-2.06, COUNTER_Y - 0.06, COUNTER_TOP + 0.085, 0.18, 0.14, 0.17, metal_steel, 0.012, n="Napkin dispenser body")
B(-2.06, COUNTER_Y - 0.132, COUNTER_TOP + 0.085, 0.14, 0.012, 0.13, metal_chrome, 0.004, n="Napkin faceplate")
B(-2.06, COUNTER_Y - 0.140, COUNTER_TOP + 0.095, 0.085, 0.014, 0.065, WHITE, 0.002, n="Napkin sheet")

# Thermal receipt printer with curling paper stub
B(-1.74, COUNTER_Y - 0.02, COUNTER_TOP + 0.065, 0.15, 0.17, 0.13, CHARCOAL, 0.010, n="Receipt printer")
B(-1.74, COUNTER_Y - 0.05, COUNTER_TOP + 0.132, 0.10, 0.016, 0.008, CHARCOAL_SOFT, 0.001, n="Receipt slot")
rcp = B(-1.74, COUNTER_Y - 0.075, COUNTER_TOP + 0.162, 0.078, 0.005, 0.072, WHITE, 0.001, n="Receipt stub")
rcp.rotation_euler.x = 0.36

# Sculpted Touchscreen POS Terminal with realistic ic-pos.png display!
POS_X, POS_Y = -1.32, COUNTER_Y + 0.03
B(POS_X, POS_Y, COUNTER_TOP + 0.025, 0.36, 0.30, 0.05, CHARCOAL, 0.008, n="POS cash drawer")
B(POS_X, POS_Y - 0.152, COUNTER_TOP + 0.025, 0.12, 0.010, 0.018, metal_chrome, 0.002, n="POS drawer lock")
# Aluminum neck stand
stand = B(POS_X, POS_Y + 0.03, COUNTER_TOP + 0.13, 0.075, 0.055, 0.18, metal_steel_dark, 0.008, n="POS stand neck")
stand.rotation_euler.x = 0.22
# Tilted monitor bezel + crisp ic-pos display
pos_tilt = -0.30
pos_scr = B(POS_X, POS_Y + 0.015, COUNTER_TOP + 0.265, 0.35, 0.032, 0.245, CHARCOAL, 0.009, n="POS monitor bezel")
pos_scr.rotation_euler.x = pos_tilt
# Offset slightly along rotated -Y normal: (0, -cos(t), -sin(t)) -> wait: R_x(-0.30)*(0,-1,0) = (0, -cos(0.30), +sin(0.30))
pos_off = 0.0185
textured_quad(
    "POS display",
    (POS_X, POS_Y + 0.015 - pos_off * cos(pos_tilt), COUNTER_TOP + 0.265 - pos_off * sin(pos_tilt)),
    0.315,
    0.216,
    "ic-pos",
    rot=(pos_tilt, 0.0, 0.0),
    emit=0.55,
    rough=0.18,
)

# EMV Card Payment Terminal on swivel stand
CARD_X, CARD_Y = -0.92, COUNTER_Y - 0.14
C(CARD_X, CARD_Y, COUNTER_TOP + 0.025, 0.036, 0.05, CHARCOAL, n="Card reader stand", segs=12)
cr = B(CARD_X, CARD_Y, COUNTER_TOP + 0.088, 0.095, 0.155, 0.034, CHARCOAL, 0.007, n="Card terminal body")
cr.rotation_euler.x = -0.46
cr_scr = B(CARD_X, CARD_Y + 0.020, COUNTER_TOP + 0.114, 0.070, 0.048, 0.006, TEAL, 0.001, n="Card screen")
cr_scr.rotation_euler.x = -0.46
for idx, (bx, bcol) in enumerate(((-0.022, CHECK_RED), (0.0, BRASS), (0.022, "44a862"))):
    btn = B(CARD_X + bx, CARD_Y - 0.032, COUNTER_TOP + 0.088, 0.016, 0.014, 0.008, bcol, 0.001, n=f"Card key {idx}")
    btn.rotation_euler.x = -0.46

# Sauce packet & condiment caddy
B(-0.62, COUNTER_Y + 0.08, COUNTER_TOP + 0.045, 0.18, 0.12, 0.09, TEAL_DARK, 0.006, n="Sauce caddy")
for pidx, (px, pcol) in enumerate(((-0.05, CHECK_RED), (-0.015, ORANGE_BRIGHT), (0.02, BRASS), (0.055, "5a9440"))):
    pkt = B(-0.62 + px, COUNTER_Y + 0.08, COUNTER_TOP + 0.092, 0.028, 0.055, 0.065, pcol, 0.003, n=f"Sauce packet {pidx}")
    pkt.rotation_euler.y = (pidx - 1.5) * 0.10

# --- Center of Counter: Checkered Cafeteria Tasting Tray, Cloth Napkin & Water Cup ---
TRAY_X = 0.22
TRAY_Y = COUNTER_Y - 0.06
TRAY_Z = COUNTER_TOP
# Molded rimmed cafeteria tray
B(TRAY_X, TRAY_Y, TRAY_Z + 0.008, 0.60, 0.40, 0.016, CHECK_RED, 0.005, n="Tasting tray base")
B(TRAY_X, TRAY_Y - 0.202, TRAY_Z + 0.016, 0.62, 0.018, 0.028, CHECK_RED, 0.005, n="Tray rim F")
B(TRAY_X, TRAY_Y + 0.202, TRAY_Z + 0.016, 0.62, 0.018, 0.028, CHECK_RED, 0.005, n="Tray rim B")
B(TRAY_X - 0.301, TRAY_Y, TRAY_Z + 0.016, 0.018, 0.386, 0.028, CHECK_RED, 0.005, n="Tray rim L")
B(TRAY_X + 0.301, TRAY_Y, TRAY_Z + 0.016, 0.018, 0.386, 0.028, CHECK_RED, 0.005, n="Tray rim R")
# Deli wax checkered liner (single batched mesh!)
B(TRAY_X, TRAY_Y, TRAY_Z + 0.018, 0.56, 0.36, 0.003, IVORY, 0.001, n="Tasting paper")
tray_checks = []
for r in range(6):
    for col in range(9):
        if (r + col) % 2 == 0:
            tray_checks.append((TRAY_X - 0.24 + col * 0.06, TRAY_Y - 0.15 + r * 0.06, TRAY_Z + 0.0205, 0.058, 0.058, 0.002, CHECK_RED))
blocks(tray_checks, "Tray deli checks")

# Crisp folded white cloth napkin + 4-tine black tasting fork on left of tray
B(TRAY_X - 0.205, TRAY_Y - 0.015, TRAY_Z + 0.027, 0.125, 0.195, 0.011, WHITE, 0.004, n="Folded napkin bottom", finish="linen")
B(TRAY_X - 0.202, TRAY_Y - 0.018, TRAY_Z + 0.036, 0.118, 0.185, 0.006, IVORY, 0.003, n="Folded napkin top", finish="linen")
B(TRAY_X - 0.20, TRAY_Y - 0.020, TRAY_Z + 0.042, 0.009, 0.118, 0.004, CHARCOAL, 0.001, n="Tasting fork handle")
B(TRAY_X - 0.20, TRAY_Y + 0.044, TRAY_Z + 0.042, 0.022, 0.016, 0.004, CHARCOAL, 0.001, n="Tasting fork shoulder")
for ti in range(4):
    B(TRAY_X - 0.209 + ti * 0.006, TRAY_Y + 0.068, TRAY_Z + 0.042, 0.0028, 0.036, 0.003, CHARCOAL, 0.0006, n=f"Tasting fork tine {ti}")

# Realistic tapered clear plastic water cup with water & ice cubes (essential for the dry biscuit!)
CUP_X, CUP_Y = TRAY_X + 0.215, TRAY_Y + 0.035
studio.turn(
    "Water cup",
    (CUP_X, CUP_Y, TRAY_Z + 0.021),
    [(0.0, 0.028), (0.105, 0.040), (0.112, 0.042)],
    GLASS_CLEAR,
    n=18,
)
studio.turn(
    "Water fill",
    (CUP_X, CUP_Y, TRAY_Z + 0.026),
    [(0.0, 0.026), (0.076, 0.035)],
    WATER_CLEAR,
    n=16,
)
for ix, iy, iz, ang in ((-0.010, -0.008, 0.095, 0.35), (0.011, 0.006, 0.096, -0.45), (-0.002, 0.012, 0.094, 0.80)):
    ic = B(CUP_X + ix, CUP_Y + iy, TRAY_Z + iz, 0.016, 0.016, 0.014, WHITE, 0.003, a=ang, n=f"Ice cube {ix}")
    ic.rotation_euler.x = 0.2

# --- Right End of Counter: Stacked Takeout Boxes, Fountain Cups & Straw Dispenser ---
for i in range(3):
    bz = COUNTER_TOP + 0.044 + i * 0.088
    B(1.36, COUNTER_Y + 0.02, bz, 0.24, 0.20, 0.084, IVORY, 0.006, a=(i - 1) * 0.04, n=f"Counter box {i}")
    for sx in (-0.075, 0.0, 0.075):
        B(1.36 + sx, COUNTER_Y - 0.081, bz, 0.028, 0.004, 0.076, ORANGE, 0.001, n=f"Counter box stripe {i}_{sx}")
for i in range(4):
    cz = COUNTER_TOP + i * 0.026
    studio.turn(
        f"Stacked cup {i}",
        (1.78, COUNTER_Y - 0.02, cz),
        [(0.0, 0.038), (0.125, 0.052), (0.132, 0.055)],
        IVORY if i % 2 == 0 else WHITE,
        n=16,
    )
    studio.turn(
        f"Stacked cup band {i}",
        (1.78, COUNTER_Y - 0.02, cz + 0.042),
        [(0.0, 0.044), (0.042, 0.049)],
        ORANGE,
        n=16,
    )
# Stainless straw canister with red straws
C(2.04, COUNTER_Y + 0.06, COUNTER_TOP + 0.09, 0.045, 0.18, metal_steel, n="Straw canister", segs=16, bevel=0.005)
for sidx in range(5):
    ang = sidx * tau / 5
    R(
        (2.04 + 0.014 * cos(ang), COUNTER_Y + 0.06 + 0.014 * sin(ang), COUNTER_TOP + 0.17),
        (2.04 + 0.030 * cos(ang), COUNTER_Y + 0.06 + 0.030 * sin(ang), COUNTER_TOP + 0.25),
        0.004,
        CHECK_RED,
        n=f"Straw {sidx}",
        segs=6,
    )

# --- Behind-the-Counter Commercial Kitchen Equipment ---
# 1. Cold Drinks Reach-In Merchandiser Fridge (left rear)
FRIDGE_X, FRIDGE_Y = -1.72, 2.74
B(FRIDGE_X, FRIDGE_Y + 0.32, 1.08, 1.08, 0.08, 2.16, CHARCOAL, 0.008, n="Drinks fridge back")
B(FRIDGE_X - 0.50, FRIDGE_Y, 1.08, 0.08, 0.72, 2.16, CHARCOAL, 0.008, n="Drinks fridge side L")
B(FRIDGE_X + 0.50, FRIDGE_Y, 1.08, 0.08, 0.72, 2.16, CHARCOAL, 0.008, n="Drinks fridge side R")
B(FRIDGE_X, FRIDGE_Y, 0.16, 1.08, 0.72, 0.32, CHARCOAL, 0.008, n="Drinks fridge base")
# Compressor louver grille slats at bottom
for gr_i in range(5):
    B(FRIDGE_X, FRIDGE_Y - 0.362, 0.07 + gr_i * 0.042, 0.90, 0.012, 0.018, CHARCOAL_SOFT, 0.002, n=f"Fridge grille {gr_i}")
B(FRIDGE_X, FRIDGE_Y, 2.04, 1.08, 0.72, 0.24, CHARCOAL, 0.008, n="Drinks fridge top")
B(FRIDGE_X, FRIDGE_Y - 0.365, 2.04, 0.98, 0.028, 0.19, ORANGE, 0.004, n="Fridge header")
text3d("COLD DRINKS", (FRIDGE_X, FRIDGE_Y - 0.382, 2.04), 0.095, WHITE, rot=(pi / 2, 0, 0), extrude=0.004, n="Cold drinks label")
# Bright lit white interior
B(FRIDGE_X, FRIDGE_Y + 0.26, 1.12, 0.92, 0.02, 1.60, lit_bright, 0.002, n="Fridge interior")
# Four wire shelves stocked with realistic turned bottles & aluminum cans
bottle_palette = [TEAL, ORANGE, CHECK_RED, "2f7d58", BRASS, "4b3022"]
for shelf in range(4):
    sz = 0.42 + shelf * 0.37
    B(FRIDGE_X, FRIDGE_Y - 0.04, sz, 0.90, 0.52, 0.016, metal_steel, 0.002, n=f"Fridge shelf {shelf}")
    B(FRIDGE_X, FRIDGE_Y - 0.30, sz, 0.90, 0.018, 0.028, WHITE, 0.002, n=f"Fridge price rail {shelf}")
    for b_idx in range(6):
        bx = FRIDGE_X - 0.35 + b_idx * 0.14
        col = bottle_palette[(shelf + b_idx) % len(bottle_palette)]
        if shelf in (0, 2):
            make_bottle((bx, FRIDGE_Y - 0.16, sz + 0.008), col, IVORY, n=f"Bottle F {shelf}_{b_idx}")
            make_bottle((bx, FRIDGE_Y + 0.04, sz + 0.008), bottle_palette[(shelf + b_idx + 2) % len(bottle_palette)], WHITE, n=f"Bottle B {shelf}_{b_idx}")
        else:
            make_can((bx, FRIDGE_Y - 0.16, sz + 0.008), col, n=f"Can F {shelf}_{b_idx}")
            make_can((bx, FRIDGE_Y + 0.04, sz + 0.008), bottle_palette[(shelf + b_idx + 1) % len(bottle_palette)], n=f"Can B {shelf}_{b_idx}")
# Slim aluminum glass door frame, clear glazing & long satin-chrome door handle
B(FRIDGE_X - 0.46, FRIDGE_Y - 0.34, 1.12, 0.045, 0.036, 1.60, metal_steel_dark, 0.004, n="Fridge door stile L")
B(FRIDGE_X + 0.46, FRIDGE_Y - 0.34, 1.12, 0.045, 0.036, 1.60, metal_steel_dark, 0.004, n="Fridge door stile R")
B(FRIDGE_X, FRIDGE_Y - 0.34, 1.90, 0.96, 0.036, 0.045, metal_steel_dark, 0.004, n="Fridge door rail T")
B(FRIDGE_X, FRIDGE_Y - 0.34, 0.34, 0.96, 0.036, 0.045, metal_steel_dark, 0.004, n="Fridge door rail B")
B(FRIDGE_X, FRIDGE_Y - 0.34, 1.12, 0.88, 0.012, 1.52, GLASS_CLEAR, 0.001, n="Fridge door glass")
R((FRIDGE_X - 0.44, FRIDGE_Y - 0.39, 0.90), (FRIDGE_X - 0.44, FRIDGE_Y - 0.39, 1.44), 0.012, metal_chrome, n="Fridge handle bar")
for hz in (0.94, 1.40):
    R((FRIDGE_X - 0.44, FRIDGE_Y - 0.34, hz), (FRIDGE_X - 0.44, FRIDGE_Y - 0.39, hz), 0.010, metal_chrome, n=f"Fridge handle post {hz}")

# 2. Glowing Fried Chicken Warming Display Cabinet (center rear)
WARM_X, WARM_Y = -0.22, 2.68
# Brushed stainless cabinet base with doors & control panel
B(WARM_X, WARM_Y, 0.45, 1.42, 0.80, 0.90, metal_steel, 0.009, n="Warmer base")
for side in (-1, 1):
    B(WARM_X + side * 0.33, WARM_Y - 0.405, 0.38, 0.62, 0.018, 0.64, metal_steel_dark, 0.005, n=f"Warmer door {side}")
    R((WARM_X + side * 0.09, WARM_Y - 0.425, 0.30), (WARM_X + side * 0.09, WARM_Y - 0.425, 0.50), 0.008, metal_chrome, n=f"Warmer base handle {side}")
# Thermostat bezel & glowing orange indicator switch
B(WARM_X, WARM_Y - 0.406, 0.80, 1.32, 0.018, 0.11, CHARCOAL, 0.004, n="Warmer control strip")
for k_idx, kx in enumerate((-0.44, -0.26)):
    C(WARM_X + kx, WARM_Y - 0.422, 0.80, 0.026, 0.024, metal_chrome, n=f"Warmer dial {k_idx}", segs=12).rotation_euler.x = pi / 2
B(WARM_X + 0.42, WARM_Y - 0.420, 0.80, 0.036, 0.014, 0.024, glow(NEON_RED, 1.8), 0.002, n="Warmer power light")

# Upper stainless-and-glass warming showcase
B(WARM_X, WARM_Y, 0.93, 1.38, 0.78, 0.06, metal_steel, 0.006, n="Warmer floor")
B(WARM_X, WARM_Y, 2.02, 1.38, 0.78, 0.07, metal_steel, 0.008, n="Warmer roof")
for sx in (-0.66, 0.66):
    B(WARM_X + sx, WARM_Y + 0.35, 1.48, 0.055, 0.055, 1.10, metal_steel, 0.005, n=f"Warmer post B {sx}")
    B(WARM_X + sx, WARM_Y - 0.35, 1.48, 0.055, 0.055, 1.10, metal_steel, 0.005, n=f"Warmer post F {sx}")
    B(WARM_X + sx, WARM_Y, 1.48, 0.012, 0.66, 1.04, GLASS_CLEAR, 0.001, n=f"Warmer side glass {sx}")
B(WARM_X, WARM_Y + 0.33, 1.48, 1.26, 0.04, 1.04, lit_warmer, 0.003, n="Warmer glow back")
# Glowing tubular infrared heat lamps under roof & mid shelf
for lz in (1.96, 1.50):
    R((WARM_X - 0.56, WARM_Y - 0.06, lz), (WARM_X + 0.56, WARM_Y - 0.06, lz), 0.016, lit_warmer, n=f"Heat lamp tube {lz}", segs=10)

# Two shelves with stainless hotel pans overflowing with realistic bumpy fried chicken!
for s_idx, sz in enumerate((1.10, 1.54)):
    # Wire support frame
    B(WARM_X, WARM_Y - 0.02, sz - 0.015, 1.22, 0.58, 0.016, metal_steel_dark, 0.002, n=f"Warmer rack {s_idx}")
    for pan_idx, px in enumerate((-0.31, 0.31)):
        # Stainless half-size hotel pan
        B(WARM_X + px, WARM_Y - 0.02, sz + 0.015, 0.54, 0.46, 0.045, metal_steel, 0.004, n=f"Hotel pan {s_idx}_{pan_idx}")
        B(WARM_X + px, WARM_Y - 0.02, sz + 0.040, 0.58, 0.50, 0.008, metal_chrome, 0.002, n=f"Hotel pan rim {s_idx}_{pan_idx}")
        # Mound of crispy fried chicken drumsticks, thighs & tenders in each pan!
        for p_i in range(6):
            ox = -0.17 + (p_i % 3) * 0.17 + ((p_i // 3) - 0.5) * 0.04
            oy = -0.10 + (p_i // 3) * 0.18
            oz = sz + 0.072 + (p_i % 2) * 0.022
            if (p_i + pan_idx) % 3 == 0:
                make_drumstick(
                    (WARM_X + px + ox, WARM_Y + oy, oz),
                    scale=0.82,
                    rot=(1.35 + (p_i % 2) * 0.25, 0.2, p_i * 1.1 + s_idx),
                    n=f"Warmer drumstick {s_idx}_{pan_idx}_{p_i}",
                    seed=100 + s_idx * 30 + pan_idx * 10 + p_i,
                )
            else:
                crispy_blob(
                    f"Warmer thigh {s_idx}_{pan_idx}_{p_i}",
                    (WARM_X + px + ox, WARM_Y + oy, oz),
                    0.078,
                    0.062,
                    0.046,
                    CHICKEN_GOLD if (p_i + s_idx) % 2 == 0 else (CHICKEN_CRISP if p_i % 3 == 1 else CHICKEN_LIGHT),
                    seed=200 + s_idx * 30 + pan_idx * 10 + p_i,
                    subdivs=2,
                    bump=0.28,
                    rot=(0.15 * (p_i % 3), 0.1, p_i * 0.9),
                )
# Front sliding clear glass doors + center vertical mullion & stainless finger pulls
B(WARM_X, WARM_Y - 0.355, 1.48, 1.24, 0.010, 1.04, GLASS_CLEAR, 0.001, n="Warmer front glass")
B(WARM_X, WARM_Y - 0.365, 1.48, 0.032, 0.024, 1.04, metal_chrome, 0.003, n="Warmer mullion")
B(WARM_X - 0.06, WARM_Y - 0.382, 1.48, 0.018, 0.026, 0.20, CHARCOAL, 0.003, n="Warmer pull L")
B(WARM_X + 0.06, WARM_Y - 0.382, 1.48, 0.018, 0.026, 0.20, CHARCOAL, 0.003, n="Warmer pull R")

# 3. Commercial Sloped Stainless Canopy Exhaust Hood (above warmer & fryers)
HOOD_X, HOOD_Y = 0.56, 2.66
B(HOOD_X, HOOD_Y + 0.06, 2.44, 3.04, 0.84, 0.44, metal_steel, 0.010, n="Extractor hood body")
hood_front = B(HOOD_X, HOOD_Y - 0.42, 2.44, 3.04, 0.18, 0.44, metal_steel, 0.008, n="Extractor hood lip")
hood_front.rotation_euler.x = -0.24
B(HOOD_X, HOOD_Y - 0.47, 2.23, 3.06, 0.04, 0.04, metal_chrome, 0.004, n="Extractor hood drip trim")
# Angled stainless grease baffle filters underneath hood
for bf in range(6):
    bfx = HOOD_X - 1.25 + bf * 0.50
    filt = B(bfx, HOOD_Y + 0.14, 2.26, 0.45, 0.03, 0.36, metal_steel_dark, 0.003, n=f"Hood baffle {bf}")
    filt.rotation_euler.x = 0.72
# Vertical exhaust riser duct with flanged collar
B(HOOD_X, HOOD_Y + 0.10, 3.04, 0.62, 0.48, 0.84, metal_steel_dark, 0.008, n="Extractor duct")
B(HOOD_X, HOOD_Y + 0.10, 2.68, 0.68, 0.54, 0.045, metal_chrome, 0.004, n="Extractor collar")

# 4. Twin Commercial Deep Fryers (right of warmer)
for f_idx, fx in enumerate((0.94, 1.66)):
    # Stainless cabinet body + legs + sloped rear exhaust flue
    B(fx, 2.74, 0.56, 0.66, 0.72, 0.94, metal_steel, 0.009, n=f"Fryer body {f_idx}")
    for lx in (-0.27, 0.27):
        for ly in (-0.28, 0.28):
            C(fx + lx, 2.74 + ly, 0.05, 0.022, 0.10, metal_chrome, n=f"Fryer leg {f_idx}_{lx}_{ly}", segs=8)
    # Recessed lower door & horizontal handle
    B(fx, 2.375, 0.44, 0.56, 0.018, 0.58, metal_steel_dark, 0.005, n=f"Fryer door {f_idx}")
    R((fx - 0.18, 2.345, 0.67), (fx + 0.18, 2.345, 0.67), 0.008, metal_chrome, n=f"Fryer door handle {f_idx}")
    # Control panel with temperature dials & red indicator
    B(fx, 2.375, 0.88, 0.60, 0.022, 0.16, CHARCOAL, 0.004, n=f"Fryer panel {f_idx}")
    for k in (-0.16, 0.04):
        C(fx + k, 2.355, 0.88, 0.028, 0.024, metal_chrome, n=f"Fryer dial {f_idx}_{k}", segs=12).rotation_euler.x = pi / 2
    B(fx + 0.20, 2.360, 0.88, 0.032, 0.014, 0.024, glow(NEON_RED, 1.8), 0.002, n=f"Fryer switch {f_idx}")
    # Rear stainless flue & basket hanger rail
    B(fx, 3.06, 1.24, 0.64, 0.10, 0.44, metal_steel, 0.006, n=f"Fryer flue {f_idx}")
    B(fx, 3.00, 1.38, 0.62, 0.024, 0.035, metal_chrome, 0.003, n=f"Fryer hanger {f_idx}")
    # Recessed vat well + golden shimmering oil surface
    B(fx, 2.68, 1.04, 0.58, 0.54, 0.04, CHARCOAL, 0.003, n=f"Fryer vat rim {f_idx}")
    B(fx, 2.68, 1.055, 0.52, 0.48, 0.015, studio.mat(OIL_GOLD, rough=0.14), 0.002, n=f"Fryer oil {f_idx}")
    # Twin open wire-frame stainless fryer baskets with curved orange vinyl handles
    for bk in (-0.135, 0.135):
        bx = fx + bk
        # Bottom grate + slim top & mid perimeter wire hoops + 4 corner wire posts + mesh ribs
        B(bx, 2.68, 1.09, 0.205, 0.29, 0.010, metal_steel_dark, 0.002, n=f"Basket bottom {f_idx}_{bk}")
        for wz in (1.145, 1.205):
            B(bx, 2.535, wz, 0.21, 0.010, 0.010, metal_chrome, 0.002, n=f"Basket rail F {f_idx}_{bk}_{wz}")
            B(bx, 2.825, wz, 0.21, 0.010, 0.010, metal_chrome, 0.002, n=f"Basket rail B {f_idx}_{bk}_{wz}")
            B(bx - 0.10, 2.68, wz, 0.010, 0.29, 0.010, metal_chrome, 0.002, n=f"Basket rail L {f_idx}_{bk}_{wz}")
            B(bx + 0.10, 2.68, wz, 0.010, 0.29, 0.010, metal_chrome, 0.002, n=f"Basket rail R {f_idx}_{bk}_{wz}")
        for px in (-0.10, -0.05, 0.0, 0.05, 0.10):
            B(bx + px, 2.535, 1.15, 0.007, 0.007, 0.115, metal_steel_dark, 0.001, n=f"Basket wire F {f_idx}_{bk}_{px}")
            B(bx + px, 2.825, 1.15, 0.007, 0.007, 0.115, metal_steel_dark, 0.001, n=f"Basket wire B {f_idx}_{bk}_{px}")
        for py in (2.59, 2.68, 2.77):
            B(bx - 0.10, py, 1.15, 0.007, 0.007, 0.115, metal_steel_dark, 0.001, n=f"Basket wire L {f_idx}_{bk}_{py}")
            B(bx + 0.10, py, 1.15, 0.007, 0.007, 0.115, metal_steel_dark, 0.001, n=f"Basket wire R {f_idx}_{bk}_{py}")
        # Curved orange vinyl-dipped handle
        path([(bx, 2.535, 1.18), (bx, 2.40, 1.245), (bx, 2.24, 1.235)], 0.012, ORANGE, n=f"Basket handle {f_idx}_{bk}")

# 5. Online Pickup Shelving Unit (right wall, open cubbies facing -X)
SHELF_X = 3.16
B(SHELF_X + 0.36, 1.55, 1.15, 0.08, 2.22, 2.30, WOOD_DARK, 0.006, n="Pickup rack backing", finish="wood")
B(SHELF_X, 0.48, 1.15, 0.80, 0.08, 2.30, ORANGE, 0.008, n="Pickup rack side F")
B(SHELF_X, 2.62, 1.15, 0.80, 0.08, 2.30, ORANGE, 0.008, n="Pickup rack side B")
B(SHELF_X, 1.55, 2.18, 0.82, 2.24, 0.26, ORANGE, 0.010, n="Pickup rack header")
B(SHELF_X, 1.55, 0.06, 0.80, 2.22, 0.12, CHARCOAL, 0.006, n="Pickup rack base")
text3d("ONLINE PICKUP", (SHELF_X - 0.42, 1.55, 2.18), 0.13, WHITE, rot=(pi / 2, 0, -pi / 2), extrude=0.005, n="Online pickup header")
# Top display buckets on header
for slot in range(3):
    sy = 0.85 + slot * 0.70
    make_bucket((SHELF_X - 0.06, sy, 2.31), scale=1.02, seed=40 + slot, n=f"Top bucket {slot}")
# 4 open cubby shelves with tapered striped buckets, kraft bags, and takeout boxes
for row in range(4):
    sz = 0.24 + row * 0.46
    B(SHELF_X, 1.55, sz, 0.76, 2.10, 0.04, ORANGE_BRIGHT, 0.004, n=f"Pickup shelf {row}")
    # Tiny cubby zone dividers & brass slot number plates
    for div_y in (1.20, 1.90):
        B(SHELF_X + 0.04, div_y, sz + 0.22, 0.66, 0.025, 0.40, WOOD_DARK, 0.003, n=f"Pickup divider {row}_{div_y}")
    for slot in range(3):
        sy = 0.85 + slot * 0.70
        B(SHELF_X - 0.382, sy, sz, 0.008, 0.11, 0.032, metal_brass, 0.002, n=f"Cubby tag {row}_{slot}")
        kind = (row * 2 + slot) % 3
        if kind == 0:
            make_bucket((SHELF_X - 0.05, sy, sz + 0.02), scale=0.96, seed=60 + row * 7 + slot, n=f"Pickup bucket {row}_{slot}")
        elif kind == 1:
            make_kraft_bag((SHELF_X - 0.05, sy, sz + 0.02), rot_z=-pi / 2 + (slot - 1) * 0.12, scale=1.02, n=f"Pickup bag {row}_{slot}")
        else:
            B(SHELF_X - 0.05, sy, sz + 0.10, 0.30, 0.34, 0.15, IVORY, 0.006, a=(row - 1.5) * 0.05, n=f"Pickup box {row}_{slot}")
            B(SHELF_X - 0.05, sy, sz + 0.10, 0.306, 0.11, 0.154, ORANGE, 0.003, a=(row - 1.5) * 0.05, n=f"Pickup box stripe {row}_{slot}")

# 6. THREE ILLUMINATED HANGING MENU LIGHTBOXES (Textured with crisp 960x570 menus!)
# Aspect ratio 960:570 = 1.684 -> panel face 1.36 m x 0.808 m
MENU_W = 1.36
MENU_H = 0.808
MENU_Y = 1.94
MENU_Z = 2.75
MENU_TILT = 0.11  # Tilted ~6.3 deg downward toward customers!
menu_specs = [
    (-1.46, "ic-menu-deal"),
    (0.00, "ic-menu-chicken"),
    (1.46, "ic-menu-sides"),
]
for mx, img_name in menu_specs:
    # Ceiling suspension conduit rods & ceiling canopy flange plates
    for rx in (-0.48, 0.48):
        R((mx + rx, MENU_Y + 0.02, MENU_Z + 0.36), (mx + rx, MENU_Y + 0.02, CEIL_Z), 0.015, CHARCOAL, n=f"Menu rod {img_name}_{rx}", segs=10)
        C(mx + rx, MENU_Y + 0.02, CEIL_Z - 0.012, 0.042, 0.020, CHARCOAL, n=f"Menu ceiling flange {img_name}_{rx}", segs=12)
    # Sleek extruded charcoal aluminum lightbox housing (tilted downward)
    frame = B(mx, MENU_Y, MENU_Z, MENU_W + 0.068, 0.064, MENU_H + 0.068, CHARCOAL, 0.008, n=f"Menu lightbox {img_name}")
    frame.rotation_euler.x = MENU_TILT
    # Subtle anodized chrome front bezel accent lip around perimeter
    for side, dz in ((-1, -(MENU_H * 0.5 + 0.018)), (1, MENU_H * 0.5 + 0.018)):
        lip = B(
            mx,
            MENU_Y - 0.032 * cos(MENU_TILT) - dz * sin(MENU_TILT),
            MENU_Z - 0.032 * sin(MENU_TILT) + dz * cos(MENU_TILT),
            MENU_W + 0.056,
            0.014,
            0.018,
            metal_steel_dark,
            0.002,
            n=f"Menu bezel H {img_name}_{side}",
        )
        lip.rotation_euler.x = MENU_TILT
    # Textured menu board face sitting cleanly in front of housing
    # Local -Y normal rotated by +MENU_TILT around X is (0, -cos(t), -sin(t))
    face_off = 0.0345
    textured_quad(
        f"Menu board {img_name}",
        (mx, MENU_Y - face_off * cos(MENU_TILT), MENU_Z - face_off * sin(MENU_TILT)),
        MENU_W,
        MENU_H,
        img_name,
        rot=(MENU_TILT, 0.0, 0.0),
        emit=0.35,
        rough=0.28,
    )

# Upper right back wall wordmark
text3d("IMMEASURABLE\nCHICKEN", (2.72, Y_BACK - 0.115, 2.94), 0.19, IVORY, rot=(pi / 2, 0, 0), extrude=0.008, space_line=1.06, n="Interior wall logo")

# --- Left Wall ReviewBrah Easter Eggs (Interior 2C) ---
# 1. Turned Wooden Coat Stand with Tailored Oversized Gray Suit Jacket & Burgundy Necktie
RACK_X, RACK_Y = -3.06, 0.08
# Lathe-turned walnut coat stand pole with decorative collars & finial
studio.turn(
    "Coat stand pole",
    (RACK_X, RACK_Y, 0.0),
    [
        (0.0, 0.042),
        (0.24, 0.040),
        (0.30, 0.050),
        (0.34, 0.030),
        (1.62, 0.025),
        (1.68, 0.038),
        (1.74, 0.026),
        (1.86, 0.024),
        (1.91, 0.038),
        (1.96, 0.008),
    ],
    WALNUT,
    n=16,
)
# 4 curved bentwood legs & brass-tipped top coat hooks
for i in range(4):
    ang = i * pi / 2 + pi / 4
    ca, sa = cos(ang), sin(ang)
    path(
        [
            (RACK_X + 0.03 * ca, RACK_Y + 0.03 * sa, 0.28),
            (RACK_X + 0.15 * ca, RACK_Y + 0.15 * sa, 0.19),
            (RACK_X + 0.26 * ca, RACK_Y + 0.26 * sa, 0.03),
        ],
        0.020,
        WALNUT,
        n=f"Stand leg {i}",
    )
    path(
        [
            (RACK_X + 0.02 * ca, RACK_Y + 0.02 * sa, 1.72),
            (RACK_X + 0.10 * ca, RACK_Y + 0.10 * sa, 1.78),
            (RACK_X + 0.14 * ca, RACK_Y + 0.14 * sa, 1.87),
        ],
        0.012,
        WALNUT,
        n=f"Stand hook {i}",
    )
    O(RACK_X + 0.14 * ca, RACK_Y + 0.14 * sa, 1.88, 0.016, metal_brass, n=f"Hook tip {i}")

# Tailored oversized gray suit jacket hanging on curved wooden hanger (facing into the room!)
# Local front is -Y; rotating +0.88 rad around +Z aims the front toward (+X, -Y) — doorway & center!
SUIT_ROOT = studio.put("Oversized suit", (RACK_X + 0.07, RACK_Y - 0.06, 1.18), None)
SUIT_ROOT.rotation_euler.z = 0.88
# Curved wooden suit hanger peeking from collar
path([(-0.22, 0.0, 0.40), (-0.08, 0.0, 0.45), (0.08, 0.0, 0.45), (0.22, 0.0, 0.40)], 0.014, WOOD, n="Suit hanger").parent = SUIT_ROOT
# Broad padded oversized shoulders & structured coat torso (split front below V-placket)
sh = B(0.0, 0.0, 0.34, 0.62, 0.18, 0.14, SUIT_GRAY, 0.042, n="Suit shoulders", finish="linen")
sh.parent = SUIT_ROOT
torso = B(0.0, 0.005, -0.02, 0.48, 0.16, 0.74, SUIT_GRAY, 0.026, n="Suit torso", finish="linen")
torso.parent = SUIT_ROOT
# Slightly flared hanging sleeves with cuff buttons
for side in (-1, 1):
    slv = B(side * 0.285, 0.005, 0.01, 0.145, 0.15, 0.68, SUIT_GRAY, 0.032, n=f"Suit sleeve {side}", finish="linen")
    slv.rotation_euler.y = -side * 0.07
    slv.parent = SUIT_ROOT
    for cb in range(3):
        btn = O(side * 0.355, -0.035, -0.24 - cb * 0.026, 0.008, CHARCOAL, n=f"Cuff button {side}_{cb}")
        btn.parent = SUIT_ROOT
# Crisp white dress shirt placket & spread collar
B(0.0, -0.076, 0.22, 0.15, 0.026, 0.36, WHITE, 0.004, n="Dress shirt").parent = SUIT_ROOT
for side in (-1, 1):
    col = B(side * 0.055, -0.088, 0.385, 0.075, 0.020, 0.055, WHITE, 0.004, n=f"Shirt collar {side}")
    col.rotation_euler.y = side * 0.42
    col.parent = SUIT_ROOT
# Knotted burgundy silk necktie with diagonal gold stripes & pointed diamond tip
B(0.0, -0.095, 0.355, 0.062, 0.026, 0.055, TIE_RED, 0.008, n="Tie knot").parent = SUIT_ROOT
B(0.0, -0.094, 0.175, 0.056, 0.020, 0.34, TIE_RED, 0.006, n="Burgundy necktie").parent = SUIT_ROOT
tie_tip = B(0.0, -0.094, 0.005, 0.040, 0.019, 0.040, TIE_RED, 0.003, n="Tie tip")
tie_tip.rotation_euler.y = pi / 4
tie_tip.parent = SUIT_ROOT
for ti in range(5):
    st = B(0.0, -0.105, 0.01 + ti * 0.072, 0.054, 0.005, 0.012, BRASS, 0.001, n=f"Suit tie stripe {ti}")
    st.rotation_euler.y = 0.38
    st.parent = SUIT_ROOT
# Angled notched suit lapels in deeper charcoal wool
for side in (-1, 1):
    lap = B(side * 0.095, -0.086, 0.20, 0.078, 0.022, 0.38, SUIT_DARK, 0.006, n=f"Suit lapel {side}")
    lap.rotation_euler.y = side * 0.24
    lap.parent = SUIT_ROOT
# Breast pocket + neatly folded white pocket square + lower pocket flaps + 2 horn front buttons
B(0.145, -0.084, 0.145, 0.082, 0.012, 0.016, SUIT_DARK, 0.002, n="Breast welt").parent = SUIT_ROOT
B(0.145, -0.084, 0.168, 0.062, 0.008, 0.032, WHITE, 0.002, n="Pocket square").parent = SUIT_ROOT
for side in (-1, 1):
    B(side * 0.145, -0.084, -0.16, 0.115, 0.014, 0.034, SUIT_DARK, 0.004, n=f"Hip pocket flap {side}").parent = SUIT_ROOT
for bz in (-0.01, -0.12):
    front_disc(0.0, -0.088, bz, 0.013, CHARCOAL, 0.008, n=f"Suit button {bz}", segs=10).parent = SUIT_ROOT

# 2. Framed "REVIEWER OF THE MONTH" Portrait (left wall, clearly visible from interior view!)
PORT_X, PORT_Y, PORT_Z = -3.605, -0.78, 1.76
PORT_W, PORT_H = 0.60, 0.80  # exact 600:800 = 3:4 aspect ratio
# Multi-stepped mitered walnut wood frame + gold inner fillet
B(PORT_X, PORT_Y, PORT_Z, 0.044, PORT_W + 0.10, PORT_H + 0.10, WALNUT, 0.008, n="Portrait outer frame", finish="wood")
B(PORT_X + 0.018, PORT_Y, PORT_Z, 0.022, PORT_W + 0.036, PORT_H + 0.036, metal_brass_dark, 0.004, n="Portrait gold fillet")
# Textured portrait facing +X (rot=(0, 0, pi/2))
textured_quad(
    "Reviewer portrait print",
    (PORT_X + 0.031, PORT_Y, PORT_Z),
    PORT_W,
    PORT_H,
    "ic-portrait",
    rot=(0.0, 0.0, pi / 2),
    emit=0.0,
    rough=0.45,
)

# 3. Retro Burnt-Orange Tufted Vinyl "RESERVED" Tasting Booth (front-left wall)
BOOTH_X, BOOTH_Y = -3.02, -2.18
for sign, by in ((-1, BOOTH_Y - 0.78), (1, BOOTH_Y + 0.78)):
    # Recessed charcoal kickbase & walnut outer end-panel
    B(BOOTH_X, by, 0.055, 1.04, 0.50, 0.11, CHARCOAL, 0.005, n=f"Booth kick {sign}")
    B(BOOTH_X + 0.54, by + sign * 0.05, 0.52, 0.048, 0.62, 0.96, WALNUT, 0.010, n=f"Booth endcap {sign}", finish="wood")
    # Padded seat cushion & seat roll front
    B(BOOTH_X, by, 0.28, 1.06, 0.54, 0.34, ORANGE, 0.032, n=f"Booth seat {sign}")
    # Backrest frame + 5 vertical channel-tufted orange vinyl cushions!
    B(BOOTH_X, by + sign * 0.25, 0.62, 1.06, 0.10, 0.78, ORANGE_DEEP, 0.018, n=f"Booth back shell {sign}")
    for rib in range(5):
        rx = BOOTH_X - 0.40 + rib * 0.20
        B(rx, by + sign * 0.18, 0.68, 0.188, 0.095, 0.62, ORANGE_BRIGHT, 0.026, n=f"Booth tuft {sign}_{rib}")
    # Cream piping rail along top of backrest
    B(BOOTH_X, by + sign * 0.22, 1.01, 1.08, 0.13, 0.042, CREAM, 0.012, n=f"Booth top rail {sign}")

# Chrome-rimmed Formica diner booth table on cast-iron pedestal
B(BOOTH_X, BOOTH_Y, 0.022, 0.46, 0.12, 0.044, CHARCOAL, 0.008, n="Table foot A")
B(BOOTH_X, BOOTH_Y, 0.022, 0.12, 0.46, 0.044, CHARCOAL, 0.008, n="Table foot B")
C(BOOTH_X, BOOTH_Y, 0.38, 0.046, 0.72, metal_chrome, n="Table column", segs=16)
B(BOOTH_X, BOOTH_Y, 0.755, 1.02, 0.66, 0.044, IVORY, 0.010, n="Booth table top", finish="stone")
# Ribbed chrome diner table edge band
B(BOOTH_X, BOOTH_Y, 0.755, 1.036, 0.676, 0.028, metal_chrome, 0.006, n="Table chrome rim")

# Folded A-tent RESERVED brass-trimmed placard on table
for s_t, tilt in ((-1, 0.24), (1, -0.24)):
    p = B(BOOTH_X + 0.14 + s_t * 0.020, BOOTH_Y, 0.818, 0.008, 0.21, 0.088, IVORY, 0.002, n=f"Reserved tent {s_t}")
    p.rotation_euler.y = tilt
text3d("RESERVED", (BOOTH_X + 0.172, BOOTH_Y, 0.822), 0.031, CHARCOAL, rot=(pi / 2, 0.24, pi / 2), extrude=0.002, n="Reserved text")

tag_collection(c_props, "Interior")


# ============================================================================
# 3. INTERACTIVE HERO PROPS ON COUNTER (Box, Box lid, Shrimp and biscuit, Scorecard)
# ============================================================================
BOX_X = TRAY_X - 0.01
BOX_Y = TRAY_Y + 0.02
BOX_Z = TRAY_Z + 0.023

# 3a. Box base (pure paint, clickable target — realistic shallow clamshell box)
c_box = studio.group("Interior • Box")
B(BOX_X, BOX_Y, BOX_Z + 0.006, 0.20, 0.16, 0.012, IVORY, 0.002, n="Takeout box floor")
# Crinkled ivory parchment liner bed inside box
B(BOX_X, BOX_Y, BOX_Z + 0.014, 0.184, 0.144, 0.006, WHITE, 0.002, n="Takeout box liner", finish="linen")
# Hollow clamshell walls (5.6 cm tall so contents are unmistakable when opened!)
B(BOX_X, BOX_Y - 0.077, BOX_Z + 0.032, 0.206, 0.009, 0.056, ORANGE, 0.002, n="Takeout box wall F")
B(BOX_X, BOX_Y + 0.077, BOX_Z + 0.032, 0.206, 0.009, 0.056, ORANGE, 0.002, n="Takeout box wall B")
B(BOX_X - 0.098, BOX_Y, BOX_Z + 0.032, 0.009, 0.154, 0.056, ORANGE, 0.002, n="Takeout box wall L")
B(BOX_X + 0.098, BOX_Y, BOX_Z + 0.032, 0.009, 0.154, 0.056, ORANGE, 0.002, n="Takeout box wall R")
for sx in (-0.064, 0.0, 0.064):
    B(BOX_X + sx, BOX_Y - 0.0825, BOX_Z + 0.032, 0.026, 0.003, 0.048, IVORY, 0.001, n=f"Box stripe F {sx}")
for sy in (-0.042, 0.042):
    B(BOX_X - 0.1035, BOX_Y + sy, BOX_Z + 0.032, 0.003, 0.026, 0.048, IVORY, 0.001, n=f"Box stripe L {sy}")
    B(BOX_X + 0.1035, BOX_Y + sy, BOX_Z + 0.032, 0.003, 0.026, 0.048, IVORY, 0.001, n=f"Box stripe R {sy}")
tag_collection(c_box, "Box", walkable=False)

# 3b. Box lid (pure paint, hinged at back edge Y = BOX_Y + 0.083, starts CLOSED)
c_lid = studio.group("Interior • Box lid")
B(BOX_X, BOX_Y, BOX_Z + 0.066, 0.214, 0.172, 0.012, IVORY, 0.004, n="Takeout lid top")
B(BOX_X, BOX_Y - 0.083, BOX_Z + 0.055, 0.214, 0.009, 0.022, ORANGE, 0.002, n="Takeout lid front lip")
B(BOX_X, BOX_Y - 0.089, BOX_Z + 0.048, 0.056, 0.006, 0.015, IVORY, 0.002, n="Takeout lid tuck tab")
B(BOX_X - 0.104, BOX_Y, BOX_Z + 0.058, 0.008, 0.168, 0.016, IVORY, 0.002, n="Takeout lid side L")
B(BOX_X + 0.104, BOX_Y, BOX_Z + 0.058, 0.008, 0.168, 0.016, IVORY, 0.002, n="Takeout lid side R")
for sx in (-0.064, 0.0, 0.064):
    B(BOX_X + sx, BOX_Y, BOX_Z + 0.073, 0.026, 0.162, 0.003, ORANGE, 0.001, n=f"Lid stripe {sx}")
tag_collection(c_lid, "Box lid", walkable=False)

# 3c. Comically tiny shrimp + flaky dry cheddar biscuit + cocktail sauce ramekin inside box
c_food = studio.group("Interior • Shrimp and biscuit")
make_tiny_shrimp((BOX_X - 0.016, BOX_Y + 0.002, BOX_Z + 0.018), scale=1.08, n="Disappointing shrimp")
make_biscuit((BOX_X + 0.048, BOX_Y + 0.004, BOX_Z + 0.015), scale=0.84, n="Dry cheddar biscuit")
# Tiny fluted white sauce cup with glossy cocktail sauce in back-left corner of box
studio.turn(
    "Cocktail sauce cup",
    (BOX_X - 0.065, BOX_Y + 0.032, BOX_Z + 0.016),
    [(0.0, 0.016), (0.030, 0.023)],
    WHITE,
    n=12,
)
C(BOX_X - 0.065, BOX_Y + 0.032, BOX_Z + 0.044, 0.0205, 0.006, studio.mat(SAUCE_RED, rough=0.14), n="Cocktail sauce", segs=12)
tag_collection(c_food, "Shrimp and biscuit", walkable=False)

# 3d. Scorecard clipboard beside the tray (with crisp ic-scorecard.png print + yellow #2 pencil!)
c_score = studio.group("Interior • Scorecard")
SC_X = TRAY_X + 0.45
SC_Y = TRAY_Y - 0.01
SC_Z = COUNTER_TOP
# Beveled walnut clipboard + stacked notepad sheets + brushed brass spring clip
B(SC_X, SC_Y, SC_Z + 0.007, 0.21, 0.275, 0.013, WALNUT, 0.004, n="Clipboard board", finish="wood")
B(SC_X, SC_Y - 0.006, SC_Z + 0.0155, 0.180, 0.238, 0.004, IVORY, 0.001, n="Clipboard pad stack")
# Textured scorecard sheet facing +Z (top at +Y, bottom at -Y -> rot=(-pi/2, 0, 0))
textured_quad(
    "Scorecard sheet",
    (SC_X, SC_Y - 0.006, SC_Z + 0.0182),
    0.178,
    0.237,
    "ic-scorecard",
    rot=(-pi / 2, 0.0, 0.0),
    emit=0.0,
    rough=0.58,
)
# Brass spring clip assembly at top edge (+Y)
B(SC_X, SC_Y + 0.118, SC_Z + 0.021, 0.088, 0.028, 0.012, metal_brass, 0.003, n="Clipboard clip base")
B(SC_X, SC_Y + 0.104, SC_Z + 0.025, 0.068, 0.018, 0.006, metal_brass_dark, 0.002, n="Clipboard clip jaw")
for rx in (-0.028, 0.028):
    C(SC_X + rx, SC_Y + 0.120, SC_Z + 0.028, 0.005, 0.004, metal_chrome, n=f"Clip rivet {rx}", segs=8)
# Hexagonal yellow #2 reviewer pencil resting diagonally along right margin of clipboard
P_START = Vector((SC_X + 0.056, SC_Y - 0.095, SC_Z + 0.023))
P_END = Vector((SC_X + 0.086, SC_Y + 0.045, SC_Z + 0.023))
P_DIR = (P_END - P_START).normalized()
R(P_START, P_END - P_DIR * 0.022, 0.0046, PENCIL_YELLOW, n="Reviewer pencil barrel", segs=6)
R(P_END - P_DIR * 0.022, P_END - P_DIR * 0.010, 0.0048, metal_brass, n="Pencil ferrule", segs=10)
R(P_END - P_DIR * 0.010, P_END, 0.0046, ERASER_PINK, n="Pencil eraser", segs=10)
R(P_START - P_DIR * 0.016, P_START, 0.0028, CREAM, n="Pencil cone", segs=8)
R(P_START - P_DIR * 0.022, P_START - P_DIR * 0.016, 0.0014, CHARCOAL, n="Pencil tip", segs=6)

tag_collection(c_score, "Scorecard", walkable=False)


# ============================================================================
# 4. EXTERIOR SHELL, REAL 3D BRICKWORK, WINDOWS, AWNINGS, SIDEWALK & SEDAN
# ============================================================================
c_ext = studio.group("Exterior • Shell")

# Base stone/teal plinth (4 perimeter strips leaving interior floor & open doorway clear!)
B(-EXT_X - 0.015, Y_MID, 0.18, 0.11, EXT_D + 0.10, 0.36, TEAL_DARK, 0.008, n="Exterior plinth L")
B(EXT_X + 0.015, Y_MID, 0.18, 0.11, EXT_D + 0.10, 0.36, TEAL_DARK, 0.008, n="Exterior plinth R")
B(0, EXT_YB + 0.015, 0.18, EXT_W + 0.10, 0.11, 0.36, TEAL_DARK, 0.008, n="Exterior plinth B")
B(-2.23, EXT_YF - 0.015, 0.18, 3.16, 0.11, 0.36, TEAL_DARK, 0.008, n="Exterior plinth FL")
B(2.23, EXT_YF - 0.015, 0.18, 3.16, 0.11, 0.36, TEAL_DARK, 0.008, n="Exterior plinth FR")
# Chamfered water-table stone cap rail along plinth top
B(-EXT_X - 0.025, Y_MID, 0.375, 0.13, EXT_D + 0.14, 0.045, CREAM, 0.006, n="Plinth cap L", finish="stone")
B(EXT_X + 0.025, Y_MID, 0.375, 0.13, EXT_D + 0.14, 0.045, CREAM, 0.006, n="Plinth cap R", finish="stone")
B(0, EXT_YB + 0.025, 0.375, EXT_W + 0.14, 0.13, 0.045, CREAM, 0.006, n="Plinth cap B", finish="stone")
B(-2.23, EXT_YF - 0.025, 0.375, 3.20, 0.13, 0.045, CREAM, 0.006, n="Plinth cap FL", finish="stone")
B(2.23, EXT_YF - 0.025, 0.375, 3.20, 0.13, 0.045, CREAM, 0.006, n="Plinth cap FR", finish="stone")

# Mortar-toned exterior backing walls + upper cream stucco frieze + teal beltline molding
brick_items = []
for sign, label in ((-1, "Left"), (1, "Right")):
    ex = sign * (EXT_X - 0.04)
    B(ex, Y_MID, 1.66, 0.085, EXT_D, 2.56, BRICK_MORTAR, 0.006, n=f"Exterior wall core {label}")
    B(ex + sign * 0.015, Y_MID, 3.26, 0.11, EXT_D + 0.04, 0.60, CREAM, 0.008, n=f"Exterior frieze {label}", finish="stone")
    B(ex + sign * 0.028, Y_MID, 2.93, 0.14, EXT_D + 0.08, 0.095, TEAL, 0.008, n=f"Exterior belt {label}")
    # Staggered 3D brick courses across entire side elevation!
    brick_side(sign * EXT_X, EXT_YF + 0.04, EXT_YB - 0.04, 0.40, 2.88, sign, BRICK, brick_items)

# Side architectural windows (left wall: 2 windows; right wall: 1 rear window clear of FRIED CHICKEN sign)
make_side_window(-EXT_X - 0.01, -2.05, 1.72, 1.24, 1.38, TEAL, normal_x=-1)
make_side_window(-EXT_X - 0.01, 1.15, 1.72, 1.24, 1.38, TEAL, normal_x=-1)
make_side_window(EXT_X + 0.01, -2.55, 1.72, 1.18, 1.38, TEAL, normal_x=1)

# Rear exterior wall with real staggered brickwork, service door & exhaust louver
B(0, EXT_YB - 0.04, 1.66, EXT_W, 0.085, 2.56, BRICK_MORTAR, 0.006, n="Exterior wall core rear")
B(0, EXT_YB - 0.025, 3.26, EXT_W + 0.04, 0.11, 0.60, CREAM, 0.008, n="Exterior frieze rear", finish="stone")
B(0, EXT_YB - 0.012, 2.93, EXT_W + 0.08, 0.14, 0.095, TEAL, 0.008, n="Exterior belt rear")
brick_strip(-EXT_X + 0.04, EXT_X - 0.04, EXT_YB, 0.40, 2.88, 1, BRICK, brick_items)
# Rear steel service door with frame, small viewport, lever & overhang lamp
B(-1.85, EXT_YB + 0.03, 1.12, 1.12, 0.10, 2.26, TEAL, 0.008, n="Rear door frame")
B(-1.85, EXT_YB + 0.05, 1.12, 0.96, 0.07, 2.12, TEAL_DARK, 0.006, n="Rear service door")
B(-1.85, EXT_YB + 0.085, 1.68, 0.28, 0.02, 0.36, GLASS_DARK, 0.003, n="Rear door window")
B(-1.48, EXT_YB + 0.10, 1.04, 0.12, 0.05, 0.03, metal_chrome, 0.004, n="Rear door lever")
# Rear louvered exhaust grille
B(1.45, EXT_YB + 0.04, 2.26, 0.94, 0.08, 0.66, metal_steel_dark, 0.006, n="Rear louver frame")
for lv in range(6):
    sl = B(1.45, EXT_YB + 0.075, 2.02 + lv * 0.095, 0.84, 0.035, 0.024, metal_steel, 0.002, n=f"Rear louver {lv}")
    sl.rotation_euler.x = 0.55

# Front facade: real 3D brick corner pilasters + cream stucco bays around storefront
for sign in (-1, 1):
    px = sign * (EXT_X - 0.25)
    B(px, EXT_YF + 0.04, 1.88, 0.50, 0.11, 3.56, BRICK_MORTAR, 0.006, n=f"Front pilaster core {sign}")
    brick_strip(px - 0.24, px + 0.24, EXT_YF - 0.015, 0.40, 3.54, -1, BRICK, brick_items)
    B(px, EXT_YF - 0.03, 2.93, 0.56, 0.16, 0.095, TEAL, 0.006, n=f"Front pilaster band {sign}")
    B(px, EXT_YF - 0.03, 3.58, 0.58, 0.18, 0.09, CREAM, 0.008, n=f"Front pilaster cap {sign}", finish="stone")

# Emit ALL exterior staggered 3D bricks in one crisp batched mesh!
blocks(brick_items, "Exterior brickwork")

# Front cream stucco piers, kneewalls & upper frieze (trimmed cleanly at Z = 2.35 so zero coplanar overlap!)
B(-0.92, EXT_YF + 0.04, 1.175, 0.52, 0.10, 2.35, CREAM, 0.006, n="Front stucco door L", finish="stone")
B(0.92, EXT_YF + 0.04, 1.175, 0.52, 0.10, 2.35, CREAM, 0.006, n="Front stucco door R", finish="stone")
B(-2.18, EXT_YF + 0.04, 0.60, 2.04, 0.10, 0.48, CREAM, 0.006, n="Front stucco knee L", finish="stone")
B(2.18, EXT_YF + 0.04, 0.60, 2.04, 0.10, 0.48, CREAM, 0.006, n="Front stucco knee R", finish="stone")
B(0, EXT_YF + 0.04, 3.04, EXT_W - 0.92, 0.10, 1.38, CREAM, 0.006, n="Front stucco upper", finish="stone")

# Roof deck, burnt-orange parapet with limestone coping, skylight & commercial rooftop exhaust vent
B(0, Y_MID, ROOF_Z + 0.06, EXT_W - 0.20, EXT_D - 0.20, 0.12, SLATE, 0.008, n="Roof deck")
parapet_z = 3.84
B(0, EXT_YF + 0.10, parapet_z, EXT_W + 0.08, 0.22, 0.46, ORANGE, 0.012, n="Parapet front")
B(0, EXT_YB - 0.10, parapet_z, EXT_W + 0.08, 0.22, 0.46, ORANGE, 0.012, n="Parapet rear")
B(-EXT_X + 0.10, Y_MID, parapet_z, 0.22, EXT_D - 0.36, 0.46, ORANGE, 0.012, n="Parapet left")
B(EXT_X - 0.10, Y_MID, parapet_z, 0.22, EXT_D - 0.36, 0.46, ORANGE, 0.012, n="Parapet right")
# Overhanging pale limestone parapet coping stones & dark-teal front drip cornice
B(0, EXT_YF + 0.10, 4.09, EXT_W + 0.16, 0.30, 0.065, CREAM, 0.008, n="Coping front", finish="stone")
B(0, EXT_YB - 0.10, 4.09, EXT_W + 0.16, 0.30, 0.065, CREAM, 0.008, n="Coping rear", finish="stone")
B(-EXT_X + 0.10, Y_MID, 4.09, 0.30, EXT_D - 0.44, 0.065, CREAM, 0.008, n="Coping left", finish="stone")
B(EXT_X - 0.10, Y_MID, 4.09, 0.30, EXT_D - 0.44, 0.065, CREAM, 0.008, n="Coping right", finish="stone")
B(0, EXT_YF - 0.02, 3.60, EXT_W + 0.16, 0.12, 0.08, TEAL_DARK, 0.006, n="Parapet drip front")

# Architectural pitched aluminum skylight
B(-1.15, -0.75, ROOF_Z + 0.18, 2.08, 1.22, 0.16, SLATE, 0.010, n="Skylight curb")
B(-1.15, -0.75, ROOF_Z + 0.26, 1.94, 1.08, 0.04, GLASS_TINT, 0.004, n="Skylight glass")
B(-1.15, -0.75, ROOF_Z + 0.31, 1.98, 0.07, 0.06, metal_steel, 0.004, n="Skylight ridge")
for sx in (-1.90, -1.52, -1.15, -0.78, -0.40):
    B(sx, -0.75, ROOF_Z + 0.285, 0.045, 1.12, 0.045, metal_steel, 0.003, n=f"Skylight mullion {sx}")

# Commercial banded galvanized fryer exhaust ventilator on roof
B(1.65, 1.25, ROOF_Z + 0.18, 0.78, 0.78, 0.16, metal_steel_dark, 0.008, n="Roof vent curb")
B(1.65, 1.25, ROOF_Z + 0.27, 0.84, 0.84, 0.035, metal_chrome, 0.004, n="Roof vent flange")
C(1.65, 1.25, ROOF_Z + 0.58, 0.23, 0.62, metal_steel, n="Roof vent stack", segs=18)
C(1.65, 1.25, ROOF_Z + 0.56, 0.246, 0.036, metal_steel_dark, n="Roof vent band", segs=18)
# Mushroom/upblast exhaust ventilator shroud
studio.turn(
    "Roof vent shroud",
    (1.65, 1.25, ROOF_Z + 0.78),
    [(0.0, 0.23), (0.08, 0.38), (0.28, 0.38), (0.36, 0.22), (0.40, 0.0)],
    metal_steel,
    n=18,
)
C(1.65, 1.25, ROOF_Z + 0.86, 0.39, 0.032, metal_steel_dark, n="Roof vent rim", segs=18)

# --- Open Commercial Doorway, Recessed Storefront Windows, Scalloped Awnings & Carriage Lamps ---
B(DOOR_L - 0.045, EXT_YF + 0.01, DOOR_H / 2, 0.10, 0.18, DOOR_H, TEAL, 0.006, n="Door jamb L")
B(DOOR_R + 0.045, EXT_YF + 0.01, DOOR_H / 2, 0.10, 0.18, DOOR_H, TEAL, 0.006, n="Door jamb R")
B(DOOR_X, EXT_YF + 0.01, DOOR_H + 0.045, DOOR_W + 0.19, 0.18, 0.10, TEAL, 0.006, n="Door header")
B(DOOR_X, EXT_YF + 0.01, 0.012, DOOR_W + 0.04, 0.20, 0.024, metal_steel_dark, 0.004, n="Door threshold")

# Open commercial glass door swung inward on left jamb (with kickplate, push bar & brass pull)
B(DOOR_L + 0.055, EXT_YF + 0.54, 1.12, 0.058, 0.98, 2.24, TEAL_DARK, 0.006, n="Open door stiles")
B(DOOR_L + 0.055, EXT_YF + 0.54, 0.16, 0.064, 0.92, 0.28, metal_steel, 0.003, n="Door kickplate")
B(DOOR_L + 0.055, EXT_YF + 0.54, 1.34, 0.014, 0.78, 1.54, GLASS_CLEAR, 0.001, n="Open door glass")
B(DOOR_L + 0.055, EXT_YF + 0.54, 0.98, 0.072, 0.82, 0.048, metal_chrome, 0.005, n="Door push bar")
R((DOOR_L + 0.105, EXT_YF + 0.88, 0.92), (DOOR_L + 0.105, EXT_YF + 0.88, 1.24), 0.013, metal_brass, n="Door brass pull")

# Two recessed front storefront windows with CLEAR glazing (so interior is visible from street!)
for sign, wx in ((-1, -2.18), (1, 2.18)):
    B(wx, EXT_YF - 0.02, 0.84, 2.14, 0.22, 0.09, CREAM, 0.008, n=f"Window sill {sign}", finish="stone")
    B(wx, EXT_YF + 0.01, 2.36, 2.12, 0.16, 0.085, TEAL, 0.006, n=f"Window head {sign}")
    B(wx - 1.02, EXT_YF + 0.01, 1.60, 0.085, 0.16, 1.52, TEAL, 0.006, n=f"Window jamb A {sign}")
    B(wx + 1.02, EXT_YF + 0.01, 1.60, 0.085, 0.16, 1.52, TEAL, 0.006, n=f"Window jamb B {sign}")
    B(wx, EXT_YF + 0.01, 1.60, 0.055, 0.12, 1.48, TEAL, 0.004, n=f"Window mullion {sign}")
    B(wx, EXT_YF + 0.01, 1.98, 2.00, 0.09, 0.048, TEAL, 0.004, n=f"Window transom {sign}")
    B(wx, EXT_YF + 0.04, 1.60, 1.98, 0.014, 1.46, GLASS_CLEAR, 0.001, n=f"Window glass {sign}")

# Scalloped orange-and-ivory striped awnings with angled steel braces over both windows
make_awning(-2.18, EXT_YF - 0.01, 2.74, 2.26, 0.78, ORANGE, h=0.27)
make_awning(2.18, EXT_YF - 0.01, 2.74, 2.26, 0.78, ORANGE, h=0.27)

# Detailed Brass Carriage Wall Lanterns flanking the doorway
for sign in (-1, 1):
    lx = sign * 0.90
    B(lx, EXT_YF - 0.03, 1.92, 0.095, 0.045, 0.20, metal_brass_dark, 0.008, n=f"Lamp backplate {sign}")
    path([(lx, EXT_YF - 0.04, 1.96), (lx, EXT_YF - 0.13, 2.01), (lx, EXT_YF - 0.20, 1.99)], 0.012, metal_brass_dark, n=f"Lamp scroll arm {sign}")
    # Tapered hexagonal brass lantern hood + glowing frosted lantern glass + brass finial
    studio.turn(
        f"Lamp hood {sign}",
        (lx, EXT_YF - 0.20, 1.95),
        [(0.0, 0.115), (0.06, 0.065), (0.095, 0.025), (0.125, 0.005)],
        metal_brass,
        n=6,
    )
    studio.turn(
        f"Lamp lantern glass {sign}",
        (lx, EXT_YF - 0.20, 1.77),
        [(0.0, 0.062), (0.18, 0.088)],
        lit_warm,
        n=6,
    )
    studio.turn(
        f"Lamp base {sign}",
        (lx, EXT_YF - 0.20, 1.72),
        [(0.0, 0.010), (0.05, 0.068)],
        metal_brass_dark,
        n=6,
    )

# --- Main Fascia Sign, Gooseneck Lights, Window Poster, OPEN Neon, & Side Sign ---
B(0, EXT_YF - 0.055, 3.06, 6.32, 0.14, 0.76, ORANGE, 0.014, n="Fascia outer frame")
B(0, EXT_YF - 0.095, 3.06, 6.12, 0.09, 0.62, TEAL, 0.008, n="Fascia inner board")
B(0, EXT_YF - 0.132, 3.36, 6.20, 0.028, 0.022, CREAM, 0.003, n="Fascia pin top")
B(0, EXT_YF - 0.132, 2.76, 6.20, 0.028, 0.022, CREAM, 0.003, n="Fascia pin bottom")
# 3 vintage gooseneck sign lamps curving over the fascia
for gx in (-2.05, 0.0, 2.05):
    path([(gx, EXT_YF - 0.02, 3.44), (gx, EXT_YF - 0.28, 3.55), (gx, EXT_YF - 0.44, 3.42)], 0.016, TEAL_DARK, n=f"Gooseneck arm {gx}")
    studio.turn(f"Gooseneck shade {gx}", (gx, EXT_YF - 0.44, 3.34), [(0.0, 0.115), (0.08, 0.032)], TEAL_DARK, n=14)
    O(gx, EXT_YF - 0.44, 3.35, 0.038, lit_warm, n=f"Gooseneck bulb {gx}")

# Sculpted crispy drumstick + burgundy-and-gold striped necktie emblem (with pointed tip!) on right of fascia
make_drumstick((2.32, EXT_YF - 0.175, 3.08), scale=1.50, rot=(0.0, -0.45, 0.0), n="Fascia drumstick", seed=77)
B(2.76, EXT_YF - 0.165, 3.22, 0.105, 0.045, 0.085, TIE_RED, 0.010, n="Fascia tie knot")
B(2.76, EXT_YF - 0.165, 3.03, 0.125, 0.042, 0.29, TIE_RED, 0.010, n="Fascia tie blade")
ftip = B(2.76, EXT_YF - 0.165, 2.88, 0.088, 0.040, 0.088, TIE_RED, 0.006, n="Fascia tie tip")
ftip.rotation_euler.y = pi / 4
for ti in range(4):
    st = B(2.76, EXT_YF - 0.188, 2.91 + ti * 0.072, 0.122, 0.008, 0.020, metal_brass, 0.002, n=f"Fascia tie stripe {ti}")
    st.rotation_euler.y = 0.38

# Textured BISCUIT BOX $4.99 window poster hung cleanly inside left storefront window (384x512 <= 512)
POST_X, POST_Y, POST_Z = -2.68, EXT_YF + 0.005, 1.38
B(POST_X, POST_Y + 0.012, POST_Z, 0.70, 0.022, 0.915, ORANGE, 0.005, n="Biscuit poster frame")
for hx in (-0.26, 0.26):
    R((POST_X + hx, POST_Y + 0.012, POST_Z + 0.45), (POST_X + hx, POST_Y + 0.012, 1.98), 0.004, metal_chrome, n=f"Poster wire {hx}", segs=6)
textured_quad(
    "Biscuit poster print",
    (POST_X, POST_Y - 0.002, POST_Z),
    0.66,
    0.88,
    "ic-poster",
    rot=(0.0, 0.0, 0.0),
    emit=0.0,
    rough=0.40,
)

# Glowing Neon OPEN sign hanging in right storefront window
B(1.76, EXT_YF + 0.015, 1.62, 0.84, 0.048, 0.34, CHARCOAL, 0.010, n="Open sign housing")
B(1.76, EXT_YF - 0.008, 1.62, 0.78, 0.018, 0.28, glow(NEON_BLUE, 1.35), 0.006, n="Open sign neon border")
B(1.76, EXT_YF - 0.012, 1.62, 0.72, 0.018, 0.22, CHARCOAL, 0.004, n="Open sign inner")
for hx in (-0.32, 0.32):
    R((1.76 + hx, EXT_YF + 0.015, 1.79), (1.76 + hx, EXT_YF + 0.015, 1.98), 0.005, metal_chrome, n=f"Open sign chain {hx}", segs=6)

# Side wall painted heritage signboard on right brick wall (mounted on standoffs)
B(EXT_X + 0.065, Y_MID + 0.85, 1.88, 0.08, 2.86, 1.24, IVORY, 0.012, n="Side sign frame")
B(EXT_X + 0.095, Y_MID + 0.85, 1.88, 0.05, 2.70, 1.08, TEAL, 0.008, n="Side sign board")

# --- Sidewalk Props: Potted Topiaries, Hinged Textured A-Frame, & Detailed Cream Retro Sedan ---
make_planter(-3.46, EXT_YF - 0.62, s=1.02)
make_planter(3.26, EXT_YF - 0.62, s=1.02)

# Hinged Wooden A-Frame Chalkboard (right of doorway: crisp textured ic-aframe.png!)
AF_X, AF_Y = 1.68, EXT_YF - 0.90
AF_TILT = 0.18
# 4 cedar legs + top hinge bar + bottom cross rails + side chains
for sx in (-0.31, 0.31):
    bar((AF_X + sx, AF_Y - 0.21, 0.0), (AF_X + sx, AF_Y, 1.02), 0.044, WOOD, n=f"Aframe leg F {sx}")
    bar((AF_X + sx, AF_Y + 0.21, 0.0), (AF_X + sx, AF_Y, 1.02), 0.044, WOOD, n=f"Aframe leg B {sx}")
    R((AF_X + sx, AF_Y - 0.14, 0.34), (AF_X + sx, AF_Y + 0.14, 0.34), 0.006, metal_brass_dark, n=f"Aframe stay {sx}", segs=6)
B(AF_X, AF_Y, 1.015, 0.70, 0.065, 0.052, WOOD_DARK, 0.008, n="Aframe hinge bar", finish="wood")
# Front & back framed chalkboard panels leaning inward toward top hinge with crisp ic-aframe.png print (384x512)
for side, box_tilt, rot_z in ((-1, -AF_TILT, 0.0), (1, AF_TILT, pi)):
    py = AF_Y + side * 0.105
    pz = 0.54
    backing = B(AF_X, py, pz, 0.58, 0.028, 0.76, WOOD, 0.005, n=f"Aframe frame {side}", finish="wood")
    backing.rotation_euler.x = box_tilt
    # Outward face offset along panel normal: (0, side*cos(AF_TILT), +sin(AF_TILT))
    off = 0.0165
    textured_quad(
        f"Aframe chalk print {side}",
        (AF_X, py + side * off * cos(AF_TILT), pz + off * sin(AF_TILT)),
        0.54,
        0.72,
        "ic-aframe",
        rot=(-AF_TILT, 0.0, rot_z),
        emit=0.0,
        rough=0.65,
    )

# Detailed Parked Cream Retro Sedan on left curb (nodding to classic car food reviews!)
CAR_X, CAR_Y = -2.26, EXT_YF - 1.38
CAR_ROOT = studio.put("Review sedan", (CAR_X, CAR_Y, 0.0), None)
CAR_ROOT.rotation_euler.z = 0.06
car_parts = []


def car_add(ob):
    car_parts.append(ob)
    return ob


# Lower sculpted body: main hull, tapered hood, trunk deck & dark rocker trim
car_add(B(0.0, 0.0, 0.44, 2.38, 1.08, 0.42, CAR_CREAM, 0.075, n="Sedan lower body"))
car_add(B(0.0, 0.0, 0.24, 2.18, 1.04, 0.06, CHARCOAL, 0.015, n="Sedan rocker"))
# Slightly raised hood deck & trunk deck
car_add(B(0.74, 0.0, 0.61, 0.88, 0.98, 0.12, CAR_CREAM, 0.045, n="Sedan hood"))
car_add(B(0.74, 0.0, 0.675, 0.76, 0.04, 0.015, metal_chrome, 0.005, n="Sedan hood spear"))
car_add(B(-0.84, 0.0, 0.60, 0.66, 0.98, 0.11, CAR_CREAM, 0.045, n="Sedan trunk"))
# Chrome side beltline trim spears & chrome door handles
for sy in (-0.545, 0.545):
    car_add(B(0.02, sy, 0.52, 2.26, 0.018, 0.026, metal_chrome, 0.005, n=f"Sedan trim {sy}"))
    for dx in (-0.34, 0.14):
        car_add(B(dx, sy + (0.012 if sy > 0 else -0.012), 0.58, 0.09, 0.022, 0.020, metal_chrome, 0.004, n=f"Door handle {sy}_{dx}"))

# Greenhouse cabin: curved roof cap, slim A/B/C pillars, and CLEAR glazing showing interior!
car_add(B(-0.14, 0.0, 1.045, 1.12, 0.90, 0.075, CAR_CREAM, 0.032, n="Sedan roof"))
# Slim pillars around clear cabin windows
for sy in (-0.43, 0.43):
    # A-pillar (front windshield), B-pillar (center), C-pillar (rear)
    car_add(bar((0.52, sy, 0.63), (0.36, sy * 0.96, 1.03), 0.036, CAR_CREAM, n=f"A pillar {sy}"))
    car_add(bar((-0.10, sy, 0.63), (-0.10, sy * 0.96, 1.03), 0.042, CAR_CREAM, n=f"B pillar {sy}"))
    car_add(bar((-0.80, sy, 0.63), (-0.64, sy * 0.96, 1.03), 0.052, CAR_CREAM, n=f"C pillar {sy}"))
    # Clear side window glass
    car_add(B(-0.14, sy * 0.98, 0.83, 1.04, 0.014, 0.36, GLASS_CLEAR, 0.002, n=f"Side glass {sy}"))
    # Chrome side-view mirror on stalk
    car_add(R((0.40, sy + (0.04 if sy > 0 else -0.04), 0.68), (0.38, sy + (0.14 if sy > 0 else -0.14), 0.74), 0.010, metal_chrome, n=f"Mirror stalk {sy}", segs=8))
    car_add(B(0.38, sy + (0.16 if sy > 0 else -0.16), 0.75, 0.048, 0.085, 0.062, metal_chrome, 0.012, n=f"Side mirror {sy}"))

# Sloped clear front windshield & rear glass
ws = car_add(B(0.44, 0.0, 0.83, 0.016, 0.86, 0.42, GLASS_CLEAR, 0.002, n="Sedan windshield"))
ws.rotation_euler.y = -0.37
rg = car_add(B(-0.72, 0.0, 0.83, 0.016, 0.86, 0.42, GLASS_CLEAR, 0.002, n="Sedan rear glass"))
rg.rotation_euler.y = 0.37

# Visible Sedan Interior (dark dashboard, steering wheel, seats, AND takeout box on the dashboard!)
car_add(B(0.32, 0.0, 0.67, 0.32, 0.86, 0.08, CHARCOAL, 0.015, n="Sedan dashboard"))
# Steering wheel on driver side (-Y is left/driver when facing +X)
sw_col = car_add(R((0.36, -0.22, 0.68), (0.20, -0.22, 0.78), 0.014, CHARCOAL, n="Steering column", segs=8))
sw_ring = car_add(C(0.19, -0.22, 0.785, 0.115, 0.018, CHARCOAL, n="Steering wheel", segs=16, bevel=0.005))
sw_ring.rotation_euler.y = 1.05
# Two retro brown vinyl bench seats
car_add(B(-0.14, 0.0, 0.70, 0.14, 0.80, 0.32, CAR_SEAT, 0.032, n="Front seat back"))
car_add(B(-0.56, 0.0, 0.70, 0.14, 0.80, 0.30, CAR_SEAT, 0.032, n="Rear seat back"))
# Iconic orange-and-ivory takeout box sitting right on the sedan's dashboard!
car_add(B(0.31, 0.12, 0.755, 0.16, 0.14, 0.085, ORANGE, 0.008, a=-0.12, n="Dashboard takeout box"))
car_add(B(0.31, 0.12, 0.804, 0.168, 0.148, 0.016, IVORY, 0.004, a=-0.12, n="Dashboard box lid"))

# Front grille, chrome headlight bezels, turn signals, bumpers, bumperettes, taillights & plate
car_add(B(1.185, 0.0, 0.45, 0.045, 0.50, 0.17, CHARCOAL, 0.010, n="Sedan grille recess"))
for gz in (-0.045, 0.0, 0.045):
    car_add(B(1.205, 0.0, 0.45 + gz, 0.014, 0.48, 0.014, metal_chrome, 0.003, n=f"Grille bar {gz}"))
for sy in (-0.36, 0.36):
    # Chrome bezel + round glowing headlight + amber turn signal
    bz = car_add(C(1.18, sy, 0.49, 0.085, 0.055, metal_chrome, n=f"Headlight bezel {sy}", segs=16, bevel=0.008))
    bz.rotation_euler.y = pi / 2
    hl = car_add(C(1.20, sy, 0.49, 0.068, 0.025, lit_warm, n=f"Headlight lens {sy}", segs=16))
    hl.rotation_euler.y = pi / 2
    car_add(B(1.19, sy * 1.12, 0.37, 0.03, 0.085, 0.035, ORANGE_BRIGHT, 0.006, n=f"Turn signal {sy}"))
    # Ruby-red rear taillight with chrome trim
    car_add(B(-1.19, sy, 0.49, 0.038, 0.16, 0.075, metal_chrome, 0.006, n=f"Taillight bezel {sy}"))
    car_add(B(-1.205, sy, 0.49, 0.024, 0.135, 0.055, CHECK_RED, 0.005, n=f"Taillight lens {sy}"))

# Curved chrome front & rear bumpers + bumperettes + license plates + exhaust pipe
for sx, lbl in ((1.22, "F"), (-1.22, "R")):
    car_add(B(sx, 0.0, 0.29, 0.095, 1.08, 0.095, metal_chrome, 0.022, n=f"Sedan bumper {lbl}"))
    for by in (-0.28, 0.28):
        car_add(B(sx + (0.04 if sx > 0 else -0.04), by, 0.31, 0.045, 0.042, 0.12, metal_chrome, 0.010, n=f"Bumperette {lbl}_{by}"))
    car_add(B(sx * 0.99, 0.0, 0.38 if sx < 0 else 0.26, 0.016, 0.20, 0.09, IVORY, 0.003, n=f"License plate {lbl}"))
exh = car_add(C(-1.21, -0.34, 0.21, 0.024, 0.12, metal_steel_dark, n="Exhaust pipe", segs=10))
exh.rotation_euler.y = pi / 2

# 4 chunky whitewall tires with chrome dish hubcaps & curved wheel-arch fender flares!
for wx in (-0.72, 0.72):
    for wy in (-0.50, 0.50):
        s_out = 1 if wy > 0 else -1
        tire = car_add(C(wx, wy, 0.24, 0.24, 0.155, CAR_TIRE, n=f"Tire {wx}_{wy}", segs=18, bevel=0.032))
        tire.rotation_euler.x = pi / 2
        ww = car_add(C(wx, wy + s_out * 0.072, 0.24, 0.172, 0.018, IVORY, n=f"Whitewall {wx}_{wy}", segs=18))
        ww.rotation_euler.x = pi / 2
        hub = car_add(C(wx, wy + s_out * 0.084, 0.24, 0.118, 0.024, metal_chrome, n=f"Hubcap {wx}_{wy}", segs=16, bevel=0.008))
        hub.rotation_euler.x = pi / 2
        # Curved wheel-arch flare
        car_add(
            path(
                [(wx + 0.275 * cos(q * pi / 10), wy + s_out * 0.052, 0.24 + 0.265 * sin(q * pi / 10)) for q in range(11)],
                0.028,
                CAR_CREAM_SHADE,
                n=f"Fender flare {wx}_{wy}",
            )
        )

for p in car_parts:
    p.parent = CAR_ROOT

tag_collection(c_ext, "Exterior")


# ============================================================================
# 5. EXTERIOR LETTERING (kept in Lettering batch so simplifier preserves strokes)
# ============================================================================
c_let = studio.group("Exterior • Signage")
text3d("IMMEASURABLE CHICKEN", (-0.36, EXT_YF - 0.145, 3.06), 0.34, IVORY, rot=(pi / 2, 0, 0), extrude=0.014, n="Main fascia title")
text3d("FRIED\nCHICKEN", (EXT_X + 0.125, Y_MID + 0.85, 1.88), 0.34, IVORY, rot=(pi / 2, 0, pi / 2), extrude=0.014, space_line=1.08, n="Side wall title")
text3d("GOING IN\nEST. 2017", (-1.62, EXT_YF + 0.018, 1.54), 0.085, IVORY, rot=(pi / 2, 0, 0), extrude=0.003, space_line=1.18, n="Going in decal")
text3d("OPEN", (1.76, EXT_YF - 0.025, 1.62), 0.165, NEON_RED, rot=(pi / 2, 0, 0), extrude=0.006, emissive=1.75, n="Open neon text")
tag_collection(c_let, "Lettering", walkable=False)


# ============================================================================
# PACK TEXTURES, SAVE BLEND & RENDER PREVIEWS
# ============================================================================
bpy.ops.file.pack_all()
out_dir.mkdir(parents=True, exist_ok=True)
blend_path = out_dir / "immeasurable-chicken.blend"
bpy.ops.wm.save_as_mainfile(filepath=str(blend_path), compress=True)
print(f"SAVED_BLEND {blend_path}", flush=True)

if options:
    previews = out_dir / "previews"
    previews.mkdir(parents=True, exist_ok=True)

    # Clean daylight studio lighting for previews (never saved in the .blend)
    studio.group("Studio • Preview")
    world = bpy.data.worlds.new("Daylight")
    scene.world = world
    world.use_nodes = True
    bg = world.node_tree.nodes["Background"]
    bg.inputs["Color"].default_value = (0.50, 0.62, 0.72, 1.0)
    bg.inputs["Strength"].default_value = 0.85

    sun_data = bpy.data.lights.new("Sun", "SUN")
    sun_data.energy = 3.4
    sun_data.color = (1.0, 0.96, 0.88)
    sun_data.angle = math.radians(2.0)
    sun = studio.put("Preview sun", (6, -8, 10), sun_data)
    sun.rotation_euler = (0.85, 0.15, 0.55)

    # Soft interior key & counter accent lights for clean interior previews
    fill_data = bpy.data.lights.new("Interior fill", "AREA")
    fill_data.energy = 155.0
    fill_data.size = 3.8
    fill_data.color = (1.0, 0.97, 0.91)
    studio.put("Preview fill", (0.0, -1.5, 2.95), fill_data)

    warm_data = bpy.data.lights.new("Warmer glow", "POINT")
    warm_data.energy = 60.0
    warm_data.color = (1.0, 0.78, 0.42)
    warm_data.shadow_soft_size = 0.18
    warm_ob = studio.put("Preview warmer light", (-0.22, 2.66, 1.88), warm_data)
    warm_ob.visible_glossy = False
    warm_ob.visible_transmission = False

    # Preview sidewalk & grass apron outside building footprint
    B(0, Y_MID - 1.15, -0.09, EXT_W + 2.2, EXT_D + 3.6, 0.10, "cfc8bc", 0.015, n="Preview apron", finish="stone")
    B(0, Y_MID - 1.15, -0.15, 26.0, 26.0, 0.04, "729656", 0.0, n="Preview grass")

    scene.render.engine = "CYCLES"
    scene.cycles.device = "CPU"
    scene.cycles.samples = 24
    scene.cycles.use_denoising = True
    scene.render.image_settings.file_format = "JPEG"
    scene.render.image_settings.quality = 92
    scene.view_settings.view_transform = "AgX"
    scene.view_settings.exposure = 0.08

    cam_data = bpy.data.cameras.new("Preview cam")
    cam = studio.put("Preview cam", (0, 0, 0), cam_data)
    scene.camera = cam

    def shoot(name, loc, target, lens=42, res=(1280, 854)):
        scene.render.resolution_x, scene.render.resolution_y = res
        cam_data.lens = lens
        cam.location = Vector(loc)
        cam.rotation_euler = (Vector(target) - Vector(loc)).to_track_quat("-Z", "Y").to_euler()
        scene.render.filepath = str(previews / f"{name}.jpg")
        bpy.ops.render.render(write_still=True)
        print(f"RENDERED {scene.render.filepath}", flush=True)

    if "street" in options:
        shoot("street", (7.2, -13.9, 4.9), (-0.35, -0.95, 1.50), lens=40, res=(1280, 854))
    if "interior" in options:
        # Positioned past the inward-swung door leaf so the full counter, menus, suit, portrait & pickup rack shine!
        shoot("interior", (0.15, -2.92, 1.62), (-0.18, 1.35, 1.52), lens=21, res=(1280, 720))
    if "counter" in options:
        shoot("counter", (0.05, -1.80, 1.72), (0.02, 1.65, 1.88), lens=26, res=(1280, 720))
    if "tray" in options:
        shoot("tray", (0.38, -0.58, 1.48), (0.38, 0.26, 0.99), lens=35, res=(1280, 720))
    if "reveal" in options:
        # Temporarily hinge the lid open in memory (after .blend was already saved closed) to preview the reveal!
        hinge = bpy.data.objects.new("Preview lid hinge", None)
        scene.collection.objects.link(hinge)
        hinge.location = (BOX_X, BOX_Y + 0.085, BOX_Z + 0.062)
        for ob in list(c_lid.objects):
            ob.location = ob.location - hinge.location
            ob.parent = hinge
        hinge.rotation_euler.x = math.radians(-108)
        shoot("reveal", (0.38, -0.52, 1.54), (0.36, 0.28, 0.99), lens=36, res=(1280, 720))
    if "lounge" in options:
        shoot("lounge", (0.25, -2.65, 1.56), (-3.25, -0.80, 1.32), lens=26, res=(1280, 720))

tmp_tex_ctx.cleanup()
