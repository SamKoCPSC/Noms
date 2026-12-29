"""Build Fresh Pot Coffee (04C PNW Cedar Exterior + B1 Warm Roastery Interior) in Blender 4.3.

Usage:
    blender -b --factory-startup --python-exit-code 1 \
      -P assets/models/fresh-pot-coffee/source/build.py -- \
      <output-blend-path> <preview-dir> [street approach rear overview interior detail draft]
"""

import math
import random
import sys
from math import atan2, cos, pi, radians, sin, tau
from pathlib import Path

import bpy
from mathutils import Euler, Vector

argv = sys.argv[sys.argv.index("--") + 1 :] if "--" in sys.argv else []
if len(argv) < 2:
    raise SystemExit("Usage: build.py -- <output.blend> <preview-dir> [views...] [draft]")

OUT_BLEND = Path(argv[0]).resolve()
PREVIEW_DIR = Path(argv[1]).resolve()
FLAGS = set(argv[2:])
DRAFT = "draft" in FLAGS
VIEWS = [v for v in argv[2:] if v in {"street", "approach", "rear", "overview", "interior", "detail", "backbar", "pastry", "croissant"}]

ROOT = Path(__file__).resolve().parents[4]
sys.path.insert(0, str(ROOT / "assets/models/explore-studies/source"))
sys.dont_write_bytecode = True

bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.context.preferences.filepaths.save_version = 0

import studio  # noqa: E402
from studio import ball, box, disc, group, mat, profile, put, rgb, rod, turn  # noqa: E402

# ---------------------------------------------------------------------------
# Palette (04C PNW Toasted Cedar & River-Stone + B1 Bright Sage Tile & Oak/Brass)
# ---------------------------------------------------------------------------
CEDAR = ("d4843d", "c87934", "de8f48", "be702d")
CEDAR_DARK = "945724"
CEDAR_TRIM = "80481c"
CEILING_CEDAR = "ebb672"
OAK_TOP = "f2c580"
OAK_FLOOR = ("e2af68", "d6a058", "ebbc76", "cc954e")
WALNUT = "985f33"
FOREST = "1f623e"
ROOF_GREEN = "24724a"
ROOF_DARK = "1b593a"
SAGE_TILE = ("6ebd8a", "79c795", "63b27f", "74c290")
PLASTER = "fff3dc"
CREAM = "ffebc6"
STONE_BASE = "aa977d"
RIVER_STONES = ("cab598", "b09c81", "dbc7aa", "98856d", "c0ab8e", "e6d4b8")
BRASS = "f5be4e"
COPPER = "de7635"
STEEL = "d2dae0"
DARK_IRON = "2c3136"
COFFEE_DARK = "2b160b"
COFFEE_FOAM = "cf9a5a"
MUG_COLORS = ("df6847", "fff4df", "5fb37e", "528cb0")
BAG_KRAFT = ("e0b580", "d4a772", "e8c290")
FERN_GREEN = ("3c8c4a", "4da156", "2d753b", "5eb362")
FLOWER_COLS = ("ff886e", "ffe066", "e09ee8", "fff6de")
BIKE_CREAM = "f8edd6"
CHALK_DARK = "2b3430"

# ---------------------------------------------------------------------------
# Dimensions (metres, floor Z = 0, visitors enter from negative Y)
# ---------------------------------------------------------------------------
W_EXT = 7.60          # X in [-3.80, +3.80]
D_EXT = 6.80          # Y in [-3.40, +3.40]
X0, X1 = -W_EXT / 2, W_EXT / 2
Y_FRONT, Y_BACK = -D_EXT / 2, D_EXT / 2
WALL_T = 0.24
IX0, IX1 = X0 + WALL_T, X1 - WALL_T       # [-3.56, +3.56]
IY0, IY1 = Y_FRONT + WALL_T, Y_BACK - WALL_T  # [-3.16, +3.16]
EAVE_Z = 3.22
RIDGE_Z = 5.05
STONE_Z = 0.72

# Open walkable front doorway (offset slightly left of center, matching 04C)
DOOR_CX = -0.35
DOOR_W = 1.34
DOOR_X0, DOOR_X1 = DOOR_CX - DOOR_W / 2, DOOR_CX + DOOR_W / 2  # [-1.02, +0.32]
DOOR_H = 2.36

# Front porch deck & gable
PORCH_X0, PORCH_X1 = -3.45, 1.05
PORCH_Y = -4.85  # 1.45 m deep covered porch

FONT_BOLD = "/usr/share/fonts/truetype/open-sans/OpenSans-ExtraBold.ttf"
if not Path(FONT_BOLD).exists():
    FONT_BOLD = "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf"


def glass_mat(name="Fresh Pot · window glass", alpha=0.14):
    """Crystal-clear architectural glass (zero refraction blur in Cycles, crisp Fresnel reflection)."""
    if name in bpy.data.materials:
        return bpy.data.materials[name]
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    m.diffuse_color = (0.82, 0.91, 0.93, alpha)
    nt = m.node_tree
    nt.nodes.clear()
    out = nt.nodes.new("ShaderNodeOutputMaterial")
    trans = nt.nodes.new("ShaderNodeBsdfTransparent")
    trans.inputs["Color"].default_value = (0.96, 0.99, 1.0, 1.0)
    gloss = nt.nodes.new("ShaderNodeBsdfGlossy")
    gloss.inputs["Color"].default_value = (0.92, 0.97, 1.0, 1.0)
    gloss.inputs["Roughness"].default_value = 0.025
    lw = nt.nodes.new("ShaderNodeLayerWeight")
    lw.inputs["Blend"].default_value = min(0.28, alpha + 0.06)
    mix = nt.nodes.new("ShaderNodeMixShader")
    nt.links.new(lw.outputs["Facing"], mix.inputs["Fac"])
    nt.links.new(trans.outputs["BSDF"], mix.inputs[1])
    nt.links.new(gloss.outputs["BSDF"], mix.inputs[2])
    nt.links.new(mix.outputs["Shader"], out.inputs["Surface"])
    if hasattr(m, "blend_method"):
        m.blend_method = "BLEND"
    return m


def tag(obj, batch, walkable=True):
    obj["batch"] = batch
    obj["walkable"] = walkable
    return obj


def tbox(name, pos, dims, c, batch, walkable=True, bevel=0.008, angle=0, *, finish=None):
    obj = box(name, pos, dims, c, bevel=bevel, angle=angle, finish=finish)
    return tag(obj, batch, walkable)


def text_label(name, body, pos, size, c, batch, rot=(pi / 2, 0, 0), align="CENTER", extrude=0.012):
    curve = bpy.data.curves.new(name, type="FONT")
    curve.body = body
    curve.size = size
    curve.align_x = align
    curve.align_y = "CENTER"
    curve.extrude = extrude
    curve.bevel_depth = min(0.002, size * 0.015)
    curve.resolution_u = 4
    if Path(FONT_BOLD).exists():
        curve.font = bpy.data.fonts.load(FONT_BOLD, check_existing=True)
    obj = put(name, pos, curve, c)
    obj.rotation_euler = rot
    return tag(obj, batch, False)


def roof_z_at(y):
    """Height of the main E-W gable roof plane at world Y."""
    half = D_EXT / 2 + 0.36
    return RIDGE_Z - (RIDGE_Z - EAVE_Z) * (abs(y) / half)


def prism_wall(name, verts_2d, y_center, thickness, c, batch, walkable=True, axis="Y"):
    """Extrude a 2D polygon along Y (verts in X,Z) or X (verts in Y,Z)."""
    h = thickness / 2
    if axis == "Y":
        r0 = tuple((x, y_center - h, z) for x, z in verts_2d)
        r1 = tuple((x, y_center + h, z) for x, z in verts_2d)
    else:
        r0 = tuple((y_center - h, y, z) for y, z in verts_2d)
        r1 = tuple((y_center + h, y, z) for y, z in verts_2d)
    obj = profile(name, (0, 0, 0), (r0, r1), c, bevel=0.006)
    return tag(obj, batch, walkable)


def smooth_tube(name, pts, radius, c, batch, res_u=10, bevel_res=4):
    """Build a smooth 3D NURBS curve tube with filled caps for ergonomic handles, spouts, and piping."""
    curve = bpy.data.curves.new(name, "CURVE")
    curve.dimensions = "3D"
    curve.bevel_depth = radius
    curve.bevel_resolution = bevel_res
    curve.resolution_u = res_u
    curve.use_fill_caps = True
    spline = curve.splines.new("NURBS")
    spline.points.add(len(pts) - 1)
    for pt, xyz in zip(spline.points, pts):
        pt.co = (*xyz, 1.0)
    spline.use_endpoint_u = True
    spline.order_u = min(4, len(pts))
    return tag(put(name, (0, 0, 0), curve, c), batch, False)


def build_realistic_carafe(prefix, origin, batch, scale=1.0, yaw=0.0, show_markings=True):
    """Build a realistic commercial glass drip coffee decanter with stainless collar band, sculpted spout, hinged lid, and curved ergonomic handle."""
    ox, oy, oz = origin
    cs, sn = cos(yaw), sin(yaw)

    def wp(lx, ly, lz):
        sx, sy, sz = lx * scale, ly * scale, lz * scale
        return (ox + sx * cs - sy * sn, oy + sx * sn + sy * cs, oz + sz)

    steel_band = mat(STEEL, metal=0.82, rough=0.18)
    black_poly = mat(DARK_IRON, metal=0.08, rough=0.34)
    glass_c = glass_mat("Fresh Pot · carafe glass", alpha=0.15)

    # Smooth 28-segment bell-shaped borosilicate glass decanter
    glass_prof = [
        (0.000 * scale, 0.074 * scale),
        (0.008 * scale, 0.088 * scale),
        (0.032 * scale, 0.108 * scale),
        (0.068 * scale, 0.112 * scale),
        (0.105 * scale, 0.104 * scale),
        (0.145 * scale, 0.084 * scale),
        (0.180 * scale, 0.066 * scale),
        (0.214 * scale, 0.062 * scale),
        (0.242 * scale, 0.070 * scale),
        (0.252 * scale, 0.075 * scale),
    ]
    tag(turn(f"{prefix} glass", origin, glass_prof, glass_c, n=28), batch, False)

    # Brewed dark coffee volume + glossy amber surface meniscus ring
    coffee_prof = [
        (0.007 * scale, 0.074 * scale),
        (0.032 * scale, 0.102 * scale),
        (0.068 * scale, 0.106 * scale),
        (0.105 * scale, 0.098 * scale),
        (0.130 * scale, 0.086 * scale),
        (0.134 * scale, 0.082 * scale),
    ]
    tag(turn(f"{prefix} coffee", origin, coffee_prof, mat(COFFEE_DARK, rough=0.10), n=28), batch, False)
    tag(turn(f"{prefix} meniscus", (ox, oy, oz + 0.132 * scale), [(0.0, 0.085 * scale), (0.005 * scale, 0.081 * scale)], mat("5e3116", rough=0.12), n=28), batch, False)

    # Matte-black neck collar + brushed stainless clamping band (classic Bunn commercial decanter detail)
    tag(turn(f"{prefix} collar", (ox, oy, oz + 0.176 * scale), [(0.0, 0.068 * scale), (0.044 * scale, 0.065 * scale), (0.064 * scale, 0.074 * scale)], black_poly, n=28, bevel=0.002), batch, False)
    tag(turn(f"{prefix} steel band", (ox, oy, oz + 0.194 * scale), [(0.0, 0.070 * scale), (0.016 * scale, 0.070 * scale)], steel_band, n=28), batch, False)
    # Hinged flip-top lid with recessed center + rear thumb-lift tab
    lid_prof = [
        (0.000 * scale, 0.074 * scale),
        (0.014 * scale, 0.075 * scale),
        (0.022 * scale, 0.066 * scale),
        (0.020 * scale, 0.042 * scale),
        (0.014 * scale, 0.038 * scale),
    ]
    tag(turn(f"{prefix} lid", (ox, oy, oz + 0.244 * scale), lid_prof, black_poly, n=28), batch, False)
    tag(tbox(f"{prefix} thumb tab", wp(0.072, 0.0, 0.258), (0.030 * scale, 0.024 * scale, 0.010 * scale), black_poly, batch, False, 0.003, angle=yaw), batch, False)

    # Sculpted curved V-pouring spout integrated at the -X lip
    spout_pts = [wp(-0.064, 0.0, 0.238), wp(-0.084, 0.0, 0.244), wp(-0.098, 0.0, 0.254)]
    smooth_tube(f"{prefix} spout", spout_pts, 0.011 * scale, black_poly, batch, res_u=6, bevel_res=3)

    # Ergonomic swept D-handle with curved thumb arch & lower bracket lug
    handle_pts = [
        wp(0.065, 0.0, 0.206),
        wp(0.118, 0.0, 0.214),
        wp(0.156, 0.0, 0.192),
        wp(0.160, 0.0, 0.132),
        wp(0.148, 0.0, 0.078),
        wp(0.122, 0.0, 0.056),
        wp(0.098, 0.0, 0.054),
    ]
    smooth_tube(f"{prefix} handle", handle_pts, 0.0115 * scale, black_poly, batch, res_u=12, bevel_res=4)
    # Lower stainless anchor clip around base belly
    tag(turn(f"{prefix} lower band", (ox, oy, oz + 0.050 * scale), [(0.0, 0.112 * scale), (0.007 * scale, 0.113 * scale)], steel_band, n=28), batch, False)

    # Subtle white frosted cup-level graduation ticks on front glass (-Y side)
    if show_markings:
        frost = mat("f4efe6", rough=0.35)
        for tick_z, tick_r, tick_w in ((0.052, 0.112, 0.018), (0.076, 0.111, 0.026), (0.100, 0.105, 0.018), (0.124, 0.094, 0.026), (0.146, 0.083, 0.018)):
            tbox(f"{prefix} tick", wp(0.0, -tick_r - 0.001, tick_z), (tick_w * scale, 0.002, 0.0035 * scale), frost, batch, False, 0.0005, angle=yaw)
        tbox(f"{prefix} tick spine", wp(-0.014, -0.108, 0.098), (0.0025 * scale, 0.002, 0.092 * scale), frost, batch, False, 0.0005, angle=yaw)


def build_realistic_mug(name, origin, yaw, glaze_hex, batch):
    """Build a smooth artisan stoneware ceramic mug with unglazed foot ring, glossy cream interior, and sweeping curved handle."""
    mx, my, mz = origin
    c_m, s_m = cos(yaw), sin(yaw)

    def wp(lx, ly, lz):
        return (mx + lx * c_m - ly * s_m, my + lx * s_m + ly * c_m, mz + lz)

    glaze = mat(glaze_hex, rough=0.20)
    stoneware_foot = mat("d4c4ae", rough=0.68)
    cream_inner = mat("f5efe3", rough=0.18)

    # Unglazed stoneware foot ring at Z = 0..0.009
    tag(turn(f"{name} foot", origin, [(0.000, 0.038), (0.009, 0.042)], stoneware_foot, n=24), batch, False)
    # Smooth subtly bellied glazed ceramic body + rounded rolled lip + hollow interior
    mug_prof = [
        (0.008, 0.042),
        (0.022, 0.047),
        (0.060, 0.049),
        (0.096, 0.048),
        (0.104, 0.049),
        (0.107, 0.046),
        (0.104, 0.042),
        (0.026, 0.038),
    ]
    tag(turn(f"{name} body", origin, mug_prof, glaze, n=24), batch, False)
    # Smooth cream glazed inner bottom liner (subtle contrast inside colored mugs)
    tag(disc(f"{name} inner base", (mx, my, mz + 0.027), 0.037, 0.004, cream_inner, 20), batch, False)

    # Silky-smooth curved ceramic ear handle via NURBS smooth_tube
    h_pts = [
        wp(0.044, 0.0, 0.086),
        wp(0.068, 0.0, 0.088),
        wp(0.080, 0.0, 0.072),
        wp(0.078, 0.0, 0.046),
        wp(0.066, 0.0, 0.026),
        wp(0.043, 0.0, 0.026),
    ]
    smooth_tube(f"{name} handle", h_pts, 0.0075, glaze, batch, res_u=12, bevel_res=4)


def croissant_crust_mat(name="Fresh Pot · baked croissant", warmth=0.0):
    """Baked French laminated pastry shader: pale buttery creases, golden flanks, caramelized egg-wash crest & flaky micro-bump."""
    if name in bpy.data.materials:
        return bpy.data.materials[name]
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    m.diffuse_color = (*rgb("e38e34"), 1.0)
    nt = m.node_tree
    nt.nodes.clear()

    out = nt.nodes.new("ShaderNodeOutputMaterial")
    bsdf = nt.nodes.new("ShaderNodeBsdfPrincipled")

    # Combine ambient occlusion (pale recessed fold seams) + upward normal (browned top crust) + fine flaky noise
    ao = nt.nodes.new("ShaderNodeAmbientOcclusion")
    ao.samples = 8
    ao.inputs["Distance"].default_value = 0.032

    geom = nt.nodes.new("ShaderNodeNewGeometry")
    sep = nt.nodes.new("ShaderNodeSeparateXYZ")
    nt.links.new(geom.outputs["Normal"], sep.inputs["Vector"])

    # Remap Normal.Z from [-0.2, 1.0] -> [0.0, 1.0]
    norm_map = nt.nodes.new("ShaderNodeMapRange")
    norm_map.inputs["From Min"].default_value = -0.15
    norm_map.inputs["From Max"].default_value = 0.95
    norm_map.inputs["To Min"].default_value = 0.0
    norm_map.inputs["To Max"].default_value = 1.0
    nt.links.new(sep.outputs["Z"], norm_map.inputs["Value"])

    tex_coord = nt.nodes.new("ShaderNodeTexCoord")
    noise_color = nt.nodes.new("ShaderNodeTexNoise")
    noise_color.inputs["Scale"].default_value = 26.0
    noise_color.inputs["Detail"].default_value = 6.0
    noise_color.inputs["Roughness"].default_value = 0.62
    nt.links.new(tex_coord.outputs["Object"], noise_color.inputs["Vector"])

    # Bake factor = AO * (0.58 + 0.42 * norm_z) + subtle flaky noise so lower flanks stay rich golden-baked and only deep crevices stay pale buttery gold
    mul_nz = nt.nodes.new("ShaderNodeMath")
    mul_nz.operation = "MULTIPLY"
    mul_nz.inputs[1].default_value = 0.44
    nt.links.new(norm_map.outputs["Result"], mul_nz.inputs[0])

    add_base = nt.nodes.new("ShaderNodeMath")
    add_base.operation = "ADD"
    add_base.inputs[1].default_value = 0.54 + warmth
    nt.links.new(mul_nz.outputs["Value"], add_base.inputs[0])

    mul_ao = nt.nodes.new("ShaderNodeMath")
    mul_ao.operation = "MULTIPLY"
    nt.links.new(ao.outputs["AO"], mul_ao.inputs[0])
    nt.links.new(add_base.outputs["Value"], mul_ao.inputs[1])

    # Add subtle flaky browning variation from noise
    noise_shift = nt.nodes.new("ShaderNodeMapRange")
    noise_shift.inputs["From Min"].default_value = 0.25
    noise_shift.inputs["From Max"].default_value = 0.78
    noise_shift.inputs["To Min"].default_value = -0.09
    noise_shift.inputs["To Max"].default_value = 0.09
    nt.links.new(noise_color.outputs["Fac"], noise_shift.inputs["Value"])

    bake_fac = nt.nodes.new("ShaderNodeMath")
    bake_fac.operation = "ADD"
    bake_fac.use_clamp = True
    nt.links.new(mul_ao.outputs["Value"], bake_fac.inputs[0])
    nt.links.new(noise_shift.outputs["Result"], bake_fac.inputs[1])

    # 4-stop rich French viennoiserie color ramp: warm butter crease -> golden flank -> rich egg-wash amber -> caramelized mahogany crest
    ramp = nt.nodes.new("ShaderNodeValToRGB")
    cr = ramp.color_ramp
    cr.elements[0].position = 0.34
    cr.elements[0].color = (*rgb("e6bc70"), 1.0)
    cr.elements[1].position = 0.94
    cr.elements[1].color = (*rgb("7c350c"), 1.0)
    e1 = cr.elements.new(0.56)
    e1.color = (*rgb("d68732"), 1.0)
    e2 = cr.elements.new(0.76)
    e2.color = (*rgb("b55d18"), 1.0)
    nt.links.new(bake_fac.outputs["Value"], ramp.inputs["Fac"])
    nt.links.new(ramp.outputs["Color"], bsdf.inputs["Base Color"])

    # Glossy egg-wash on browned top, tender matte butter dough inside seams
    rough_map = nt.nodes.new("ShaderNodeMapRange")
    rough_map.inputs["From Min"].default_value = 0.35
    rough_map.inputs["From Max"].default_value = 0.90
    rough_map.inputs["To Min"].default_value = 0.56
    rough_map.inputs["To Max"].default_value = 0.24
    nt.links.new(bake_fac.outputs["Value"], rough_map.inputs["Value"])
    nt.links.new(rough_map.outputs["Result"], bsdf.inputs["Roughness"])

    if "Coat Weight" in bsdf.inputs:
        bsdf.inputs["Coat Weight"].default_value = 0.26
        bsdf.inputs["Coat Roughness"].default_value = 0.26

    # Fine flaky laminated puff-pastry striations + crisp blistered crust bump
    mapping = nt.nodes.new("ShaderNodeMapping")
    mapping.inputs["Scale"].default_value = (1.0, 2.8, 2.2)
    nt.links.new(tex_coord.outputs["Object"], mapping.inputs["Vector"])

    noise_bump = nt.nodes.new("ShaderNodeTexNoise")
    noise_bump.inputs["Scale"].default_value = 110.0
    noise_bump.inputs["Detail"].default_value = 10.0
    noise_bump.inputs["Roughness"].default_value = 0.68
    nt.links.new(mapping.outputs["Vector"], noise_bump.inputs["Vector"])

    bump = nt.nodes.new("ShaderNodeBump")
    bump.inputs["Strength"].default_value = 0.16
    bump.inputs["Distance"].default_value = 0.003
    nt.links.new(noise_bump.outputs["Fac"], bump.inputs["Height"])
    nt.links.new(bump.outputs["Normal"], bsdf.inputs["Normal"])

    nt.links.new(bsdf.outputs["BSDF"], out.inputs["Surface"])
    return m


def build_realistic_croissant(name, origin, yaw, batch, scale=1.0, seed=0, mat_crust=None):
    """Build a continuous sculpted French butter croissant with laminated overlapping rolled layers, flat baked base, tapered curved horns, and central triangular dough tip flap."""
    import bmesh

    if mat_crust is None:
        mat_crust = croissant_crust_mat()

    ox, oy, oz = origin
    n_u = 49       # longitudinal stations from left horn (-1) to right horn (+1)
    n_v = 20       # radial stations around cross-section
    arc_r = 0.078 * scale
    max_ang = 0.96

    def seam_profile(u_abs):
        """Asymmetric stepped laminated pastry fold profile: plump center barrel stepping cleanly over inner shoulders and outer horns."""
        # Layer terrace step-downs (center wrap overlaps inner shoulder which overlaps outer horn)
        step = 0.0
        for bnd, drop in ((0.22, 0.11), (0.48, 0.11), (0.72, 0.09)):
            # Smooth step with tucked fold crease right at the seam boundary
            s_val = 1.0 / (1.0 + math.exp(-(u_abs - bnd) / 0.022))
            step -= drop * s_val
            # Sharp tucked crease groove just outside each overlapping pastry lip
            crease = math.exp(-(((u_abs - (bnd + 0.014)) / 0.020) ** 2))
            step -= 0.13 * crease
            # Slightly curled crispy raised pastry lip just inside each boundary
            lip = math.exp(-(((u_abs - (bnd - 0.018)) / 0.024) ** 2))
            step += 0.055 * lip
        return 1.0 + step

    bm = bmesh.new()
    rings = []

    for iu in range(n_u):
        t = -1.0 + 2.0 * iu / (n_u - 1)  # -1..+1
        # Smooth crescent centerline curving gently forward (-Y) at the two horns
        ang = t * max_ang
        cx = arc_r * sin(ang)
        cy = -arc_r * (1.0 - cos(ang)) + 0.016 * scale
        # Tangent & horizontal normal along the crescent curve
        tx, ty = cos(ang), -sin(ang)
        nx, ny = -ty, tx  # points toward +Y (back) at t = 0

        # Smooth plump-to-rounded-blunt horn envelope (real French croissant ends, not sharp needle cones!)
        tip_taper = max(0.0, 1.0 - (t * t) * 0.92) ** 0.58
        base_r = (0.0315 * tip_taper + 0.0042) * scale

        ring_verts = []
        for iv in range(n_v):
            phi = iv * tau / n_v  # 0 = +Y back, pi/2 = +Z top, pi = -Y front, 3pi/2 = -Z bottom
            # Diagonal spiral phase of rolled croissant seams
            u_spiral = abs(t) + 0.042 * cos(phi + 0.45) * (1.0 - abs(t))
            fold_mul = seam_profile(u_spiral)
            # Subtle organic baked puffiness unique to each croissant
            puff = 1.0 + 0.032 * sin(t * 9.5 + seed * 1.7) * sin(phi + seed)

            ry = base_r * 1.15 * fold_mul * puff
            rz = base_r * 0.88 * fold_mul * puff

            # Cross-section coordinates in local (normal, up) frame
            dn = ry * cos(phi)
            dz = rz * sin(phi) + base_r * 0.74
            # Smoothly flatten baked bottom against parchment (Z >= 0)
            if dz < 0.004 * scale:
                dz = 0.0012 * scale + max(0.0, dz) * 0.22

            vx = cx + nx * dn
            vy = cy + ny * dn
            vz = dz
            ring_verts.append(bm.verts.new((vx, vy, vz)))
        rings.append(ring_verts)

    # Connect rings into smooth quad strip + softly rounded blunt horn caps
    for iu in range(n_u - 1):
        r0, r1 = rings[iu], rings[iu + 1]
        for iv in range(n_v):
            iv2 = (iv + 1) % n_v
            bm.faces.new((r0[iv], r1[iv], r1[iv2], r0[iv2]))

    left_tip = bm.verts.new((-arc_r * sin(max_ang) - 0.002 * scale, -arc_r * (1.0 - cos(max_ang)) + 0.015 * scale, 0.008 * scale))
    right_tip = bm.verts.new((arc_r * sin(max_ang) + 0.002 * scale, -arc_r * (1.0 - cos(max_ang)) + 0.015 * scale, 0.008 * scale))
    for iv in range(n_v):
        iv2 = (iv + 1) % n_v
        bm.faces.new((left_tip, rings[0][iv], rings[0][iv2]))
        bm.faces.new((right_tip, rings[-1][iv2], rings[-1][iv]))

    # Natural tucked center triangular dough tip flap: emerges embedded inside the back crest and hugs smoothly down the front flank!
    flap_u = 9
    flap_v = 7
    flap_grid = []
    for iu in range(flap_u):
        fu = iu / (flap_u - 1)
        phi_f = (0.38 + fu * 0.56) * pi
        half_w = (0.020 * (1.0 - fu * 0.90) + 0.0015) * scale
        # Embedded (-0.0022) at back start fu=0 so zero floating visor edge, skimming flush (+0.0012) over the front crest!
        lift = (-0.0022 * ((1.0 - fu) ** 2) + 0.0014 * sin(fu * pi) + 0.0005 * fu) * scale
        row_v = []
        for iv in range(flap_v):
            fv = -1.0 + 2.0 * iv / (flap_v - 1)
            fx = fv * half_w + 0.0025 * scale * sin(seed + fu * 2.0)
            # Match actual croissant radius at (fx, phi_f) so flap hugs tightly with zero gap!
            t_eq = fx / (arc_r * max_ang)
            u_sp = abs(t_eq) + 0.042 * cos(phi_f + 0.45)
            r_eq = (0.0315 * (max(0.0, 1.0 - t_eq * t_eq * 0.92) ** 0.58) + 0.0042) * scale * seam_profile(u_sp)
            # Slight downward curl at side edges of the triangular tongue
            edge_tuck = -0.0012 * (fv * fv) * scale
            fy = 0.016 * scale + (r_eq * 1.15 + lift + edge_tuck) * cos(phi_f)
            fz = max(0.003 * scale, r_eq * 0.74 + (r_eq * 0.88 + lift + edge_tuck) * sin(phi_f))
            row_v.append(bm.verts.new((fx, fy, fz)))
        flap_grid.append(row_v)
    flap_faces = []
    for iu in range(flap_u - 1):
        for iv in range(flap_v - 1):
            flap_faces.append(bm.faces.new((flap_grid[iu][iv], flap_grid[iu + 1][iv], flap_grid[iu + 1][iv + 1], flap_grid[iu][iv + 1])))
    bmesh.ops.recalc_face_normals(bm, faces=flap_faces)
    res_ext = bmesh.ops.extrude_face_region(bm, geom=flap_faces)
    ext_verts = [g for g in res_ext["geom"] if isinstance(g, bmesh.types.BMVert)]
    for v_e in ext_verts:
        d_vec = Vector((v_e.co.x * 0.25, v_e.co.y - 0.016 * scale, v_e.co.z - 0.022 * scale))
        if d_vec.length > 1e-5:
            v_e.co += d_vec.normalized() * (0.0014 * scale)

    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    mesh = bpy.data.meshes.new(name)
    bm.to_mesh(mesh)
    bm.free()
    for poly in mesh.polygons:
        poly.use_smooth = True

    obj = put(name, (ox, oy, oz), mesh, mat_crust)
    obj.rotation_euler.z = yaw
    # Slight solidify thickness on the thin top flap is handled cleanly by double-sided or slight edge tuck;
    # keep clean manifold geometry!
    return tag(obj, batch, False)


def build_window(name, center, width, height, axis, batch_frame, batch_glass, panes_x=3, panes_z=2, depth=0.28, craftsman=True):
    """Build a forest-green Craftsman multipane window with sill, trim, upper muntins, and clear glass."""
    cx, cy, cz = center
    ft = 0.075  # outer frame thickness
    mt = 0.032  # muntin bar thickness

    def orient(u, v, w):
        return (cx + u, cy + v, cz + w) if axis == "Y" else (cx + v, cy + u, cz + w)

    def dims(du, dv, dw):
        return (du, dv, dw) if axis == "Y" else (dv, du, dw)

    # Outer surround (top, bottom, left, right)
    tbox(f"{name} head", orient(0, 0, height / 2 + ft / 2), dims(width + ft * 2 + 0.06, depth + 0.06, ft + 0.02), FOREST, batch_frame, True, 0.006)
    tbox(f"{name} sill", orient(0, -0.02 if axis == "Y" else 0, -height / 2 - ft / 2), dims(width + ft * 2 + 0.10, depth + 0.12, ft + 0.02), FOREST, batch_frame, True, 0.007)
    for s in (-1, 1):
        tbox(f"{name} jamb", orient(s * (width / 2 + ft / 2), 0, 0), dims(ft, depth + 0.04, height), FOREST, batch_frame, True, 0.006)

    # Craftsman muntins: horizontal transom bar at upper 62% with divided-light upper panes + clear lower view
    if craftsman and height >= 0.85:
        bar_w = height * 0.16  # 66% up from bottom
        tbox(f"{name} transom", orient(0, 0, bar_w), dims(width, 0.065, mt + 0.01), FOREST, batch_frame, False, 0.003)
        top_h = height / 2 - bar_w
        top_cz = bar_w + top_h / 2
        for i in range(1, panes_x):
            u = -width / 2 + width * i / panes_x
            tbox(f"{name} vbar top", orient(u, 0, top_cz), dims(mt, 0.06, top_h), FOREST, batch_frame, False, 0.003)
        # Optional single center vertical mullion on wide 4-pane picture window
        if panes_x >= 4:
            tbox(f"{name} vbar mid", orient(0, 0, -height / 2 + (bar_w + height / 2) / 2), dims(mt + 0.006, 0.06, bar_w + height / 2), FOREST, batch_frame, False, 0.003)
    else:
        for i in range(1, panes_x):
            u = -width / 2 + width * i / panes_x
            tbox(f"{name} vbar", orient(u, 0, 0), dims(mt, 0.06, height), FOREST, batch_frame, False, 0.003)
        for j in range(1, panes_z):
            w = -height / 2 + height * j / panes_z
            tbox(f"{name} hbar", orient(0, 0, w), dims(width, 0.06, mt), FOREST, batch_frame, False, 0.003)

    # Clear glass pane
    g = box(f"{name} glass", orient(0, 0, 0), dims(width, 0.014, height), glass_mat(), bevel=0)
    tag(g, batch_glass, True)


def build_wall_with_openings(name, u0, u1, z0, z1, fixed_coord, thickness, openings, c, batch, axis="Y", walkable=True):
    """Build a solid wall rectangle with rectangular openings cut cleanly as strips."""
    # Sort openings by u_min
    ops = sorted(openings, key=lambda o: o[0])
    cur_u = u0

    def add_seg(a, b, za, zb):
        if b - a < 0.01 or zb - za < 0.01:
            return
        cu, cz = (a + b) / 2, (za + zb) / 2
        if axis == "Y":
            tbox(name, (cu, fixed_coord, cz), (b - a, thickness, zb - za), c, batch, walkable, 0.004)
        else:
            tbox(name, (fixed_coord, cu, cz), (thickness, b - a, zb - za), c, batch, walkable, 0.004)

    for ou0, ou1, oz0, oz1 in ops:
        if ou0 > cur_u:
            add_seg(cur_u, ou0, z0, z1)
        if oz0 > z0:
            add_seg(ou0, ou1, z0, oz0)
        if oz1 < z1:
            add_seg(ou0, ou1, oz1, z1)
        cur_u = max(cur_u, ou1)
    if cur_u < u1:
        add_seg(cur_u, u1, z0, z1)


def build_battens(name, u0, u1, z0, z1, fixed_coord, sign, openings, axis="Y", pitch=0.36):
    """Add vertical cedar board-and-batten ribs along a wall face, skipping openings."""
    u = u0 + pitch * 0.5
    idx = 0
    while u < u1 - 0.08:
        # Compute vertical intervals not covered by any opening
        segs = [(z0, z1)]
        for ou0, ou1, oz0, oz1 in openings:
            if ou0 - 0.06 <= u <= ou1 + 0.06:
                new_segs = []
                for sa, sb in segs:
                    if oz1 <= sa or oz0 >= sb:
                        new_segs.append((sa, sb))
                    else:
                        if sa < oz0 - 0.04:
                            new_segs.append((sa, oz0 - 0.04))
                        if sb > oz1 + 0.04:
                            new_segs.append((oz1 + 0.04, sb))
                segs = new_segs
        for sa, sb in segs:
            if sb - sa < 0.08:
                continue
            cz = (sa + sb) / 2
            col = CEDAR[idx % len(CEDAR)]
            if axis == "Y":
                tbox(name, (u, fixed_coord + sign * 0.015, cz), (0.042, 0.028, sb - sa), col, "Exterior", False, 0.004)
            else:
                tbox(name, (fixed_coord + sign * 0.015, u, cz), (0.028, 0.042, sb - sa), col, "Exterior", False, 0.004)
        u += pitch
        idx += 1


def build_river_stone_plinth(front_openings):
    """Build a densely packed interlocking river-stone wainscot base around all 4 sides with zero gaps."""
    rng = random.Random(404)
    # Continuous solid stone mortar backing (Z = -0.18..STONE_Z) meeting corners and doorway jambs cleanly
    build_wall_with_openings("Stone mortar front", X0 - 0.04, X1 + 0.04, -0.18, STONE_Z, Y_FRONT - 0.01, 0.08, [(DOOR_X0 + 0.02, DOOR_X1 - 0.02, -0.20, DOOR_H)], STONE_BASE, "Exterior", "Y", False)
    tbox("Stone mortar back", (0, Y_BACK + 0.01, (STONE_Z - 0.18) / 2), (W_EXT + 0.08, 0.08, STONE_Z + 0.18), STONE_BASE, "Exterior", False, 0.004)
    for sx, side in ((-1, "left"), (1, "right")):
        tbox(f"Stone mortar {side}", (sx * (X1 + 0.01), 0, (STONE_Z - 0.18) / 2), (0.08, D_EXT + 0.08, STONE_Z + 0.18), STONE_BASE, "Exterior", False, 0.004)

    # Cedar water-table trim cap at Z = STONE_Z
    build_wall_with_openings("Water table front", X0 - 0.05, X1 + 0.05, STONE_Z, STONE_Z + 0.065, Y_FRONT - 0.03, 0.09, [(DOOR_X0 - 0.04, DOOR_X1 + 0.04, -0.1, DOOR_H)], CEDAR_DARK, "Exterior", "Y", False)
    tbox("Water table back", (0, Y_BACK + 0.03, STONE_Z + 0.032), (W_EXT + 0.10, 0.09, 0.065), CEDAR_DARK, "Exterior", False, 0.006)
    for sx, side in ((-1, "left"), (1, "right")):
        tbox(f"Water table {side}", (sx * (X1 + 0.03), 0, STONE_Z + 0.032), (0.09, D_EXT + 0.10, 0.065), CEDAR_DARK, "Exterior", False, 0.006)

    # Densely packed interlocking river cobblestones (4 tightly staggered courses + corner wrap stones)
    def scatter_stones(u0, u1, fixed_coord, sign, axis, skip=()):
        row_zs = (-0.06, 0.11, 0.29, 0.47, 0.62)
        for r_idx, z in enumerate(row_zs):
            u = u0 + 0.06 + (0.11 if r_idx % 2 else 0.0)
            while u < u1 - 0.05:
                w = rng.uniform(0.22, 0.36)
                if not any(a - 0.08 <= u <= b + 0.08 for a, b in skip):
                    h = rng.uniform(0.17, 0.22)
                    d = rng.uniform(0.075, 0.115)
                    col = RIVER_STONES[rng.randrange(len(RIVER_STONES))]
                    jz = min(STONE_Z - 0.07, max(-0.12, z + rng.uniform(-0.025, 0.025)))
                    if axis == "Y":
                        st = ball("River stone", (u, fixed_coord + sign * 0.032, jz), (w * 0.56, d * 0.58, h * 0.54), col)
                    else:
                        st = ball("River stone", (fixed_coord + sign * 0.032, u, jz), (d * 0.58, w * 0.56, h * 0.54), col)
                    tag(st, "Exterior", False)
                u += w * 0.78 + rng.uniform(0.0, 0.025)

    scatter_stones(X0, X1, Y_FRONT, -1, "Y", skip=[(DOOR_X0, DOOR_X1)])
    scatter_stones(X0, X1, Y_BACK, 1, "Y")
    scatter_stones(Y_FRONT, Y_BACK, X0, -1, "X")
    scatter_stones(Y_FRONT, Y_BACK, X1, 1, "X")
    # Interlocking corner quoins wrapping all 4 corners cleanly
    for sx in (-1, 1):
        for sy in (-1, 1):
            for r_idx, z in enumerate((-0.04, 0.14, 0.32, 0.50, 0.63)):
                col = RIVER_STONES[(r_idx + (1 if sx > 0 else 0)) % len(RIVER_STONES)]
                st = ball("Corner river stone", (sx * (X1 + 0.02), sy * (Y_BACK + 0.02), z), (0.13, 0.13, 0.10), col)
                tag(st, "Exterior", False)


# ---------------------------------------------------------------------------
# 1. SHELL & EXTERIOR (04C — Board-and-Batten & River-Stone Base)
# ---------------------------------------------------------------------------
def build_shell_and_exterior():
    group("Exterior • Shell")

    # Floor slab (walkable interior + doorway threshold)
    tbox("Floor structural base", (0, 0, -0.08), (W_EXT, D_EXT, 0.12), CEDAR_DARK, "Shell", True, 0.005)
    # Warm honey-oak floorboards (Z top = 0.000)
    board_w = 0.24
    n_boards = int((IX1 - IX0) / board_w)
    actual_w = (IX1 - IX0) / n_boards
    for i in range(n_boards):
        bx = IX0 + (i + 0.5) * actual_w
        tbox("Oak floorboard", (bx, 0, -0.010), (actual_w - 0.004, IY1 - IY0, 0.020), OAK_FLOOR[i % len(OAK_FLOOR)], "Shell", True, 0.003, finish="wood")
    # Doorway threshold oak strip
    tbox("Doorway threshold", (DOOR_CX, Y_FRONT + WALL_T / 2, -0.010), (DOOR_W, WALL_T + 0.04, 0.020), CEDAR_DARK, "Shell", True, 0.004)
    # Woven doormat just inside doorway
    tbox("Welcome doormat", (DOOR_CX, IY0 + 0.36, 0.008), (1.06, 0.62, 0.016), "9e7b52", "Shell", False, 0.004, finish="linen")

    # Window openings per wall: (u0, u1, z0, z1)
    front_win_l = (-3.12, -1.42, 0.96, 2.38)
    front_win_r = (0.86, 3.16, 0.96, 2.38)
    front_openings = [front_win_l, (DOOR_X0, DOOR_X1, 0.0, DOOR_H), front_win_r]
    right_openings = [(-2.25, -0.65, 0.96, 2.38), (0.65, 2.25, 0.96, 2.38)]
    left_openings = [(-2.05, -0.35, 0.96, 2.38), (0.55, 2.05, 0.96, 2.38)]
    # High clerestory transom centered between interior posts (±1.15) and above shelves (Z <= 2.38) so back wall stays solid B1 cream plaster!
    back_openings = [(-0.96, 0.96, 2.58, 3.04)]

    # Outer structural cedar walls (0.14 m outer leaf) + inner cream plaster leaf (0.10 m)
    # Front wall (Y = Y_FRONT)
    build_wall_with_openings("Front wall cedar", X0, X1, 0.0, EAVE_Z, Y_FRONT + 0.07, 0.14, front_openings, CEDAR[0], "Shell", "Y", True)
    build_wall_with_openings("Front wall plaster", IX0, IX1, 0.0, EAVE_Z, Y_FRONT + 0.19, 0.10, front_openings, PLASTER, "Shell", "Y", True)
    # Back wall (Y = Y_BACK)
    build_wall_with_openings("Back wall cedar", X0, X1, 0.0, EAVE_Z, Y_BACK - 0.07, 0.14, back_openings, CEDAR[0], "Shell", "Y", True)
    build_wall_with_openings("Back wall plaster", IX0, IX1, 0.0, EAVE_Z, Y_BACK - 0.19, 0.10, back_openings, PLASTER, "Shell", "Y", True)
    # Left wall (X = X0)
    build_wall_with_openings("Left wall cedar", Y_FRONT, Y_BACK, 0.0, EAVE_Z, X0 + 0.07, 0.14, left_openings, CEDAR[0], "Shell", "X", True)
    build_wall_with_openings("Left wall plaster", IY0, IY1, 0.0, EAVE_Z, X0 + 0.19, 0.10, left_openings, PLASTER, "Shell", "X", True)
    # Right wall (X = X1)
    build_wall_with_openings("Right wall cedar", Y_FRONT, Y_BACK, 0.0, EAVE_Z, X1 - 0.07, 0.14, right_openings, CEDAR[0], "Shell", "X", True)
    build_wall_with_openings("Right wall plaster", IY0, IY1, 0.0, EAVE_Z, X1 - 0.19, 0.10, right_openings, PLASTER, "Shell", "X", True)

    # Gable triangles on left (X = X0) and right (X = X1) walls + vertical gable battens
    gable_2d = ((Y_FRONT, EAVE_Z - 0.02), (Y_BACK, EAVE_Z - 0.02), (0.0, RIDGE_Z))
    for sx, side in ((-1, "left"), (1, "right")):
        prism_wall(f"Gable cedar {side}", gable_2d, sx * (X1 - 0.07), 0.14, CEDAR[0], "Shell", True, axis="X")
        prism_wall(f"Gable plaster {side}", ((IY0, EAVE_Z - 0.02), (IY1, EAVE_Z - 0.02), (0.0, RIDGE_Z - 0.16)), sx * (X1 - 0.19), 0.10, PLASTER, "Shell", True, axis="X")
        # Vertical cedar battens extending all the way up into the side gable triangle
        gy = Y_FRONT + 0.34
        g_idx = 0
        while gy < Y_BACK - 0.28:
            top_z = RIDGE_Z - 0.08 - (RIDGE_Z - EAVE_Z) * abs(gy) / (D_EXT / 2)
            # Skip attic window zone (|gy| < 0.44, z in [3.54..4.50])
            if abs(gy) < 0.44:
                if 3.54 > EAVE_Z + 0.06:
                    tbox(f"Side gable batten {side}", (sx * (X1 + 0.015), gy, (EAVE_Z + 3.54) / 2), (0.028, 0.042, 3.54 - EAVE_Z), CEDAR[g_idx % len(CEDAR)], "Exterior", False, 0.004)
                if top_z > 4.54:
                    tbox(f"Side gable batten {side}", (sx * (X1 + 0.015), gy, (4.50 + top_z) / 2), (0.028, 0.042, top_z - 4.50), CEDAR[g_idx % len(CEDAR)], "Exterior", False, 0.004)
            elif top_z > EAVE_Z + 0.08:
                tbox(f"Side gable batten {side}", (sx * (X1 + 0.015), gy, (EAVE_Z + top_z) / 2), (0.028, 0.042, top_z - EAVE_Z), CEDAR[g_idx % len(CEDAR)], "Exterior", False, 0.004)
            gy += 0.36
            g_idx += 1
        # Decorative upper attic window on each gable end
        tbox(f"Attic window frame {side}", (sx * (X1 + 0.02), 0.0, 4.02), (0.10, 0.78, 0.88), FOREST, "Exterior", False, 0.008)
        tbox(f"Attic window pane {side}", (sx * (X1 + 0.05), 0.0, 4.02), (0.04, 0.62, 0.72), "304a44", "Exterior", False, 0.003)
        tbox(f"Attic window vbar {side}", (sx * (X1 + 0.06), 0.0, 4.02), (0.04, 0.035, 0.72), FOREST, "Exterior", False, 0.002)
        tbox(f"Attic window hbar {side}", (sx * (X1 + 0.06), 0.0, 4.02), (0.04, 0.62, 0.035), FOREST, "Exterior", False, 0.002)

    # Open doorway surround (deep forest-green trim extending flush to deck Z = 0.0)
    tbox("Door head trim", (DOOR_CX, Y_FRONT + WALL_T / 2, DOOR_H + 0.06), (DOOR_W + 0.26, WALL_T + 0.10, 0.12), FOREST, "Shell", True, 0.008)
    for s in (-1, 1):
        tbox("Door jamb trim", (DOOR_CX + s * (DOOR_W / 2 + 0.055), Y_FRONT + WALL_T / 2, DOOR_H / 2), (0.11, WALL_T + 0.10, DOOR_H), FOREST, "Shell", True, 0.008)

    # Multipane clear-glass Craftsman windows on all 4 walls
    build_window("Front window L", ((front_win_l[0] + front_win_l[1]) / 2, Y_FRONT + WALL_T / 2, (front_win_l[2] + front_win_l[3]) / 2), front_win_l[1] - front_win_l[0], front_win_l[3] - front_win_l[2], "Y", "Shell", "Glass", panes_x=3, panes_z=2, craftsman=True)
    build_window("Front window R", ((front_win_r[0] + front_win_r[1]) / 2, Y_FRONT + WALL_T / 2, (front_win_r[2] + front_win_r[3]) / 2), front_win_r[1] - front_win_r[0], front_win_r[3] - front_win_r[2], "Y", "Shell", "Glass", panes_x=4, panes_z=2, craftsman=True)
    for i, (u0, u1, z0, z1) in enumerate(right_openings):
        build_window(f"Right window {i}", (X1 - WALL_T / 2, (u0 + u1) / 2, (z0 + z1) / 2), u1 - u0, z1 - z0, "X", "Shell", "Glass", panes_x=2, panes_z=2, craftsman=True)
    for i, (u0, u1, z0, z1) in enumerate(left_openings):
        build_window(f"Left window {i}", (X0 + WALL_T / 2, (u0 + u1) / 2, (z0 + z1) / 2), u1 - u0, z1 - z0, "X", "Shell", "Glass", panes_x=2, panes_z=2, craftsman=True)
    for i, (u0, u1, z0, z1) in enumerate(back_openings):
        build_window(f"Back window {i}", ((u0 + u1) / 2, Y_BACK - WALL_T / 2, (z0 + z1) / 2), u1 - u0, z1 - z0, "Y", "Shell", "Glass", panes_x=4, panes_z=1, craftsman=False)

    # Vertical board-and-batten ribs + corner boards + river-stone plinth
    group("Exterior • Siding")
    build_battens("Front batten", X0 + 0.16, X1 - 0.16, STONE_Z + 0.06, EAVE_Z, Y_FRONT, -1, front_openings, "Y")
    build_battens("Back batten", X0 + 0.16, X1 - 0.16, STONE_Z + 0.06, EAVE_Z, Y_BACK, 1, back_openings, "Y")
    build_battens("Left batten", Y_FRONT + 0.16, Y_BACK - 0.16, STONE_Z + 0.06, EAVE_Z, X0, -1, left_openings, "X")
    build_battens("Right batten", Y_FRONT + 0.16, Y_BACK - 0.16, STONE_Z + 0.06, EAVE_Z, X1, 1, right_openings, "X")
    # Forest-green corner trim boards
    for sx in (-1, 1):
        for sy in (-1, 1):
            tbox("Corner trim", (sx * (X1 - 0.02), sy * (Y_BACK - 0.02), (STONE_Z + EAVE_Z) / 2), (0.16, 0.16, EAVE_Z - STONE_Z + 0.08), FOREST, "Exterior", False, 0.008)
    build_river_stone_plinth(front_openings)

    # -----------------------------------------------------------------------
    # Cross-gable forest-green standing-seam roof + vaulted interior skylight
    # -----------------------------------------------------------------------
    group("Exterior • Roof")
    over_x = 0.42
    over_y = 0.44
    slope_dy = D_EXT / 2 + over_y
    slope_dz = RIDGE_Z - EAVE_Z
    slope_len = math.hypot(slope_dy, slope_dz)
    slope_ang = atan2(slope_dz, slope_dy)
    roof_w = W_EXT + over_x * 2

    # Front main roof slope (solid)
    for sign, label in ((-1, "front"), (1, "back")):
        mid_y = sign * (slope_dy / 2)
        mid_z = (RIDGE_Z + EAVE_Z) / 2
        if label == "front":
            p = tbox("Main roof front", (0, mid_y, mid_z + 0.08), (roof_w, slope_len, 0.14), ROOF_GREEN, "Shell", True, 0.008)
            p.rotation_euler.x = slope_ang
        else:
            # Back roof slope split around a central bright skylight (X in [-1.45, +1.45]) so real daylight fills the interior!
            for sx, seg_x0, seg_x1 in ((-1, -roof_w / 2, -1.45), (1, 1.45, roof_w / 2)):
                p = tbox(f"Main roof back {sx}", ((seg_x0 + seg_x1) / 2, mid_y, mid_z + 0.08), (seg_x1 - seg_x0, slope_len, 0.14), ROOF_GREEN, "Shell", True, 0.008)
                p.rotation_euler.x = -slope_ang
            # Top & bottom strips around skylight spanning full slope_len [0.00..0.22] and [0.60..1.00]
            for s0, s1, name_b in ((0.00, 0.22, "top"), (0.60, 1.00, "bot")):
                band_s = (s0 + s1) / 2
                band_l = (s1 - s0) * slope_len
                by = band_s * slope_dy
                bz = RIDGE_Z - band_s * slope_dz + 0.08
                p = tbox(f"Main roof skylight {name_b}", (0, by, bz), (2.92, band_l, 0.14), ROOF_GREEN, "Shell", True, 0.008)
                p.rotation_euler.x = -slope_ang
            # Skylight frame & glass pane spanning [0.22..0.60]
            sky_s = 0.41
            sky_l = (0.60 - 0.22) * slope_len
            sy_pos = sky_s * slope_dy
            sz_pos = RIDGE_Z - sky_s * slope_dz + 0.09
            sg = box("Roof skylight glass", (0, sy_pos, sz_pos), (2.86, sky_l, 0.03), glass_mat(), bevel=0)
            sg.rotation_euler.x = -slope_ang
            tag(sg, "Glass", True)
            for bx in (-1.45, 0.0, 1.45):
                bar = tbox("Skylight mullion", (bx, sy_pos, sz_pos + 0.02), (0.09, sky_l + 0.06, 0.09), CEDAR_DARK, "Shell", False, 0.005)
                bar.rotation_euler.x = -slope_ang
            for bs in (0.22, 0.60):
                hbar = tbox("Skylight curb", (0, bs * slope_dy, RIDGE_Z - bs * slope_dz + 0.11), (2.98, 0.09, 0.09), CEDAR_DARK, "Shell", False, 0.005)
                hbar.rotation_euler.x = -slope_ang

        # Standing-seam roof ribs
        rx = -roof_w / 2 + 0.24
        while rx <= roof_w / 2 - 0.18:
            if label == "back" and -1.42 < rx < 1.42:
                rx += 0.44
                continue
            rib = tbox(f"Roof seam {label}", (rx, mid_y, mid_z + 0.16), (0.032, slope_len - 0.04, 0.045), ROOF_DARK, "Exterior", False, 0.003)
            rib.rotation_euler.x = slope_ang if label == "front" else -slope_ang
            rx += 0.44

    # Main ridge cap
    tbox("Main ridge cap", (0, 0, RIDGE_Z + 0.16), (roof_w + 0.04, 0.20, 0.12), ROOF_DARK, "Exterior", False, 0.01)

    # Front cross-gable dormer over the porch (centered on X = -1.20 so porch covers left window + doorway)
    pg_cx = (PORCH_X0 + PORCH_X1) / 2  # -1.20
    pg_w = (PORCH_X1 - PORCH_X0) + 0.40  # 4.90
    pg_half = pg_w / 2
    pg_eave_z = 3.24
    pg_ridge_z = 4.92
    pg_y0 = Y_FRONT - 0.20
    pg_y1 = 0.20
    # Cedar gable pediment triangle
    ped_2d = ((pg_cx - pg_half + 0.25, pg_eave_z - 0.05), (pg_cx + pg_half - 0.25, pg_eave_z - 0.05), (pg_cx, pg_ridge_z - 0.08))
    prism_wall("Porch gable wall", ped_2d, Y_FRONT + 0.04, 0.16, CEDAR[0], "Shell", True, axis="Y")
    # Vertical battens on porch gable pediment
    bx = pg_cx - pg_half + 0.55
    while bx <= pg_cx + pg_half - 0.55:
        top_z = pg_ridge_z - 0.10 - (pg_ridge_z - pg_eave_z) * abs(bx - pg_cx) / (pg_half - 0.25)
        if top_z > pg_eave_z + 0.10:
            tbox("Gable batten", (bx, Y_FRONT - 0.05, (pg_eave_z + top_z) / 2), (0.04, 0.025, top_z - pg_eave_z), CEDAR[1], "Exterior", False, 0.003)
        bx += 0.36

    # Porch gable roof slopes (left and right of pg_cx) + standing seams
    pg_slope_len = math.hypot(pg_half, pg_ridge_z - pg_eave_z)
    pg_ang = atan2(pg_ridge_z - pg_eave_z, pg_half)
    for s in (-1, 1):
        p = tbox("Porch gable roof", (pg_cx + s * pg_half / 2, (pg_y0 + pg_y1) / 2, (pg_ridge_z + pg_eave_z) / 2 + 0.06), (pg_slope_len, pg_y1 - pg_y0, 0.13), ROOF_GREEN, "Shell", True, 0.008)
        p.rotation_euler.y = s * pg_ang
        ry = pg_y0 + 0.24
        while ry <= pg_y1 - 0.24:
            gr = tbox("Porch gable seam", (pg_cx + s * pg_half / 2, ry, (pg_ridge_z + pg_eave_z) / 2 + 0.135), (pg_slope_len - 0.06, 0.030, 0.040), ROOF_DARK, "Exterior", False, 0.003)
            gr.rotation_euler.y = s * pg_ang
            ry += 0.44
    tbox("Porch gable ridge", (pg_cx, (pg_y0 + pg_y1) / 2, pg_ridge_z + 0.12), (0.18, pg_y1 - pg_y0 + 0.04, 0.11), ROOF_DARK, "Exterior", False, 0.01)

    # Lower shed porch roof over the timber porch (Y = Y_FRONT .. PORCH_Y - 0.30)
    pr_y0, pr_y1 = PORCH_Y - 0.28, Y_FRONT + 0.10
    pr_z0, pr_z1 = 2.68, 3.24
    pr_len = math.hypot(pr_y1 - pr_y0, pr_z1 - pr_z0)
    pr_ang = atan2(pr_z1 - pr_z0, pr_y1 - pr_y0)
    pr_w = (PORCH_X1 - PORCH_X0) + 0.56
    pr = tbox("Porch shed roof", (pg_cx, (pr_y0 + pr_y1) / 2, (pr_z0 + pr_z1) / 2), (pr_w, pr_len, 0.11), ROOF_GREEN, "Shell", True, 0.008)
    pr.rotation_euler.x = pr_ang
    # Standing seams on porch shed roof
    sx = pg_cx - pr_w / 2 + 0.22
    while sx <= pg_cx + pr_w / 2 - 0.18:
        sr = tbox("Porch roof seam", (sx, (pr_y0 + pr_y1) / 2, (pr_z0 + pr_z1) / 2 + 0.065), (0.028, pr_len - 0.06, 0.038), ROOF_DARK, "Exterior", False, 0.003)
        sr.rotation_euler.x = pr_ang
        sx += 0.42

    # -----------------------------------------------------------------------
    # Timber Porch, Planks, Steps, Edison Lights, Carriage Lantern & Signboard
    # -----------------------------------------------------------------------
    group("Exterior • Porch")
    # Cedar porch structural base (below top planks) + individual planked deck (top Z = 0.000)
    tbox("Porch deck base", (pg_cx, (Y_FRONT + PORCH_Y) / 2, -0.105), (PORCH_X1 - PORCH_X0, Y_FRONT - PORCH_Y, 0.15), CEDAR_DARK, "Shell", True, 0.006)
    n_planks = 8
    plank_d = (Y_FRONT - PORCH_Y) / n_planks
    for pi_idx in range(n_planks):
        py_p = PORCH_Y + (pi_idx + 0.5) * plank_d
        tbox("Porch deck plank", (pg_cx, py_p, -0.015), (PORCH_X1 - PORCH_X0, plank_d - 0.008, 0.030), CEDAR[pi_idx % len(CEDAR)], "Shell", True, 0.004, finish="wood")
    # Two wide cedar entry steps spanning cleanly between the two planters
    step_w = 2.68
    tbox("Porch step top", (pg_cx, PORCH_Y - 0.20, -0.055), (step_w, 0.40, 0.11), CEDAR[0], "Shell", True, 0.008, finish="wood")
    tbox("Porch step bot", (pg_cx, PORCH_Y - 0.52, -0.145), (step_w + 0.10, 0.36, 0.11), CEDAR[1], "Shell", True, 0.008, finish="wood")

    # Heavy cedar porch beam + 2 chunky corner posts with arched/curved knee braces
    beam_y = PORCH_Y + 0.14
    tbox("Porch header beam", (pg_cx, beam_y, 2.58), (PORCH_X1 - PORCH_X0 + 0.24, 0.21, 0.21), CEDAR_DARK, "Exterior", True, 0.012)
    for px in (PORCH_X0 + 0.15, PORCH_X1 - 0.15):
        tbox("Porch post", (px, beam_y, 1.32), (0.20, 0.20, 2.64), CEDAR_DARK, "Exterior", True, 0.012)
        tbox("Porch post footing", (px, beam_y, 0.07), (0.28, 0.28, 0.14), STONE_BASE, "Exterior", True, 0.010)
        # Curved multi-segment arched knee braces (inward along X and backward along Y)
        inward = 1 if px < pg_cx else -1
        arc_pts_x = [
            (px + inward * 0.05, beam_y, 1.94),
            (px + inward * 0.16, beam_y, 2.22),
            (px + inward * 0.34, beam_y, 2.42),
            (px + inward * 0.58, beam_y, 2.53),
        ]
        for k in range(len(arc_pts_x) - 1):
            tag(rod("Porch arch brace X", arc_pts_x[k], arc_pts_x[k + 1], 0.058, CEDAR_DARK, 8), "Exterior", False)
        arc_pts_y = [
            (px, beam_y + 0.05, 1.98),
            (px, beam_y + 0.18, 2.26),
            (px, beam_y + 0.38, 2.45),
            (px, beam_y + 0.58, 2.54),
        ]
        for k in range(len(arc_pts_y) - 1):
            tag(rod("Porch arch brace Y", arc_pts_y[k], arc_pts_y[k + 1], 0.054, CEDAR_DARK, 8), "Exterior", False)

    # Warm glowing Edison string lights draped across the front porch beam
    n_bulbs = 11
    pts = []
    for i in range(n_bulbs):
        t = i / (n_bulbs - 1)
        x = (PORCH_X0 + 0.22) + t * (PORCH_X1 - PORCH_X0 - 0.44)
        swag = abs(sin(t * pi * 2))
        z = 2.48 - 0.17 * swag
        pts.append((x, beam_y - 0.04, z))
    for i in range(len(pts) - 1):
        tag(rod("String light cord", pts[i], pts[i + 1], 0.008, DARK_IRON, 6), "Exterior", False)
    bulb_mat = mat("ffde8e", rough=0.18, glow=3.8)
    for x, y, z in pts[1:-1]:
        tag(disc("Bulb socket", (x, y, z - 0.02), 0.016, 0.032, DARK_IRON, 8), "Exterior", False)
        tag(ball("Edison bulb", (x, y, z - 0.055), (0.032, 0.032, 0.044), bulb_mat), "Exterior", False)

    # Rustic dark-iron carriage lantern with warm amber glow beside the open doorway
    lx, ly, lz = DOOR_X0 - 0.24, Y_FRONT - 0.16, 2.04
    tbox("Lantern wallplate", (lx, Y_FRONT - 0.02, lz + 0.06), (0.09, 0.04, 0.20), DARK_IRON, "Exterior", False, 0.006)
    tag(rod("Lantern arm", (lx, Y_FRONT - 0.03, lz + 0.13), (lx, ly, lz + 0.13), 0.014, DARK_IRON, 8), "Exterior", False)
    tag(turn("Lantern pyramid cap", (lx, ly, lz + 0.11), [(0.0, 0.115), (0.065, 0.045), (0.095, 0.015)], DARK_IRON, n=4, bevel=0.004), "Exterior", False)
    tbox("Lantern base", (lx, ly, lz - 0.13), (0.14, 0.14, 0.035), DARK_IRON, "Exterior", False, 0.005)
    # Four dark-iron corner cage mullions around warm amber lantern core
    for sx_c in (-0.068, 0.068):
        for sy_c in (-0.068, 0.068):
            tag(rod("Lantern mullion", (lx + sx_c, ly + sy_c, lz - 0.12), (lx + sx_c * 1.15, ly + sy_c * 1.15, lz + 0.11), 0.009, DARK_IRON, 6), "Exterior", False)
    tag(box("Lantern amber glow", (lx, ly, lz), (0.11, 0.11, 0.21), mat("ffb85c", rough=0.22, glow=4.5), bevel=0.01), "Exterior", False)

    # Bold warm-cream & forest-green 'FRESH POT COFFEE' signboard mounted snugly on porch roof fascia (no tall stilts!)
    group("Exterior • Signage")
    sign_y = PORCH_Y + 0.56
    sign_z = 3.24
    tbox("Sign backing", (pg_cx, sign_y, sign_z), (3.62, 0.12, 0.62), FOREST, "Exterior", False, 0.012)
    tbox("Sign face", (pg_cx, sign_y - 0.05, sign_z), (3.44, 0.05, 0.48), CREAM, "Exterior", False, 0.008)
    for sx in (-1.35, 1.35):
        tbox("Sign mount bracket", (pg_cx + sx, sign_y + 0.06, sign_z - 0.22), (0.09, 0.16, 0.18), DARK_IRON, "Exterior", False, 0.005)
    text_label("Sign FRESH POT COFFEE", "FRESH POT COFFEE", (pg_cx, sign_y - 0.082, sign_z), 0.365, FOREST, "Lettering")

    # Sidewalk & porch props: slatted cedar planters with wildflowers, arching potted fern, slim A-frame, parked cream bicycle
    group("Exterior • Sidewalk")
    rng_fl = random.Random(77)
    for px, py, has_fern in ((PORCH_X0 + 0.48, PORCH_Y - 0.36, True), (PORCH_X1 - 0.48, PORCH_Y - 0.36, False)):
        # Slatted wooden planter box with corner posts
        tbox("Planter inner", (px, py, 0.05), (0.80, 0.40, 0.36), CEDAR_DARK, "Exterior", True, 0.006)
        for slat_z in (-0.06, 0.05, 0.16):
            tbox("Planter slat F", (px, py - 0.21, slat_z), (0.86, 0.025, 0.095), CEDAR[1], "Exterior", False, 0.004, finish="wood")
            tbox("Planter slat B", (px, py + 0.21, slat_z), (0.86, 0.025, 0.095), CEDAR[1], "Exterior", False, 0.004, finish="wood")
            for sx_s in (-0.42, 0.42):
                tbox("Planter slat S", (px + sx_s, py, slat_z), (0.025, 0.44, 0.095), CEDAR[2], "Exterior", False, 0.004, finish="wood")
        for sx_p in (-0.42, 0.42):
            for sy_p in (-0.21, 0.21):
                tbox("Planter corner post", (px + sx_p, py + sy_p, 0.06), (0.055, 0.055, 0.40), CEDAR_DARK, "Exterior", False, 0.005)
        tbox("Planter rim", (px, py, 0.26), (0.92, 0.50, 0.05), CEDAR_DARK, "Exterior", False, 0.008)
        tbox("Planter soil", (px, py, 0.23), (0.80, 0.38, 0.04), "4a3423", "Exterior", False, 0.004)
        # Stylized low-poly leafy tufts + clustered wildflowers (zero bowling balls!)
        for k in range(18):
            fx = px + rng_fl.uniform(-0.34, 0.34)
            fy = py + rng_fl.uniform(-0.14, 0.14)
            fz = 0.30 + rng_fl.uniform(0.0, 0.10)
            leaf = ball("Planter leaf tuft", (fx, fy, fz), (rng_fl.uniform(0.08, 0.12), rng_fl.uniform(0.035, 0.055), rng_fl.uniform(0.04, 0.065)), FERN_GREEN[k % len(FERN_GREEN)])
            leaf.rotation_euler = (rng_fl.uniform(-0.6, 0.6), rng_fl.uniform(-0.6, 0.6), rng_fl.uniform(0, tau))
            tag(leaf, "Exterior", False)
        for k in range(16):
            fx = px + rng_fl.uniform(-0.35, 0.35)
            fy = py + rng_fl.uniform(-0.15, 0.15)
            fz = 0.38 + rng_fl.uniform(0.0, 0.14)
            col = FLOWER_COLS[k % len(FLOWER_COLS)]
            tag(rod("Flower stem", (fx, fy, 0.24), (fx, fy, fz), 0.008, FERN_GREEN[2], 5), "Exterior", False)
            tag(ball("Wildflower blossom", (fx, fy, fz + 0.015), (0.036, 0.036, 0.022), col), "Exterior", False)
        if has_fern:
            # Terracotta pot with graceful 12-frond arching botanical fern on the porch
            fpx, fpy = PORCH_X0 + 0.56, PORCH_Y + 0.46
            tag(turn("Fern terracotta pot", (fpx, fpy, 0.0), [(0.0, 0.12), (0.24, 0.165), (0.28, 0.18), (0.28, 0.15)], "b86440", n=14, bevel=0.006), "Exterior", False)
            tag(disc("Fern soil", (fpx, fpy, 0.25), 0.15, 0.03, "4a3423", 12), "Exterior", False)
            for a_idx in range(12):
                ang = a_idx * tau / 12 + (0.12 if a_idx % 2 else 0.0)
                tier_h = 0.18 if a_idx % 2 == 0 else 0.26
                reach = 0.34 if a_idx % 2 == 0 else 0.26
                for seg_i, (r_frac, z_off, w_sz) in enumerate(((0.32, 0.10, 0.075), (0.66, 0.15, 0.068), (0.98, 0.08, 0.050))):
                    rx = fpx + reach * r_frac * cos(ang)
                    ry = fpy + reach * r_frac * sin(ang)
                    rz = 0.26 + tier_h * 0.45 + z_off
                    fr = ball("Fern leaflet", (rx, ry, rz), (w_sz, 0.026, 0.018), FERN_GREEN[(a_idx + seg_i) % len(FERN_GREEN)])
                    fr.rotation_euler = (0.35 * sin(ang) * (seg_i - 0.4), -0.35 * cos(ang) * (seg_i - 0.4), ang)
                    tag(fr, "Exterior", False)

    # Slim chalkboard A-frame menu standing to the right of the porch
    ax, ay, az = 1.82, -4.32, 0.22
    tilt = 0.19
    for s in (-1, 1):
        py_leg = ay + s * 0.095
        leg = tbox("A-frame panel", (ax, py_leg, az), (0.52, 0.036, 0.80), CEDAR[0], "Exterior", True, 0.008)
        leg.rotation_euler.x = s * tilt
        ny, nz = s * cos(tilt), sin(tilt)
        board = tbox("A-frame slate", (ax, py_leg + ny * 0.016, az + 0.04 + nz * 0.016), (0.42, 0.020, 0.62), CHALK_DARK, "Exterior", False, 0.004)
        board.rotation_euler.x = s * tilt
    ny_f, nz_f = -cos(tilt), sin(tilt)
    text_label(
        "A-frame title",
        "FRESH POT\nCOFFEE\n\nDRIP   $3\nLATTE  $5\nMOCHA  $5",
        (ax, ay - 0.095 + ny_f * 0.036 + sin(tilt) * 0.05, az + 0.04 + cos(tilt) * 0.05 + nz_f * 0.036),
        0.052,
        CREAM,
        "Lettering",
        rot=(pi / 2 - tilt, 0, 0),
        extrude=0.004,
    )

    # Parked cream vintage bicycle neatly parallel to the right wall
    build_vintage_bicycle((2.86, -3.96, -0.18), yaw=radians(-6))


def build_vintage_bicycle(origin, yaw=0.0):
    """Build a stylized parked cream bicycle with open-top tapered wicker basket, matching 04C."""
    ox, oy, oz = origin
    c, s = cos(yaw), sin(yaw)

    def wp(lx, ly, lz):
        return (ox + lx * c - ly * s, oy + lx * s + ly * c, oz + lz)

    # Wheels (rear at lx=-0.54, front at lx=+0.54, radius 0.34)
    for wx in (-0.54, 0.54):
        for r_idx in range(16):
            a0, a1 = r_idx * tau / 16, (r_idx + 1) * tau / 16
            p0 = wp(wx + 0.32 * cos(a0), 0, 0.34 + 0.32 * sin(a0))
            p1 = wp(wx + 0.32 * cos(a1), 0, 0.34 + 0.32 * sin(a1))
            tag(rod("Bike tire", p0, p1, 0.026, DARK_IRON, 8), "Exterior", False)
        for sp in range(6):
            a = sp * pi / 6
            tag(rod("Bike spoke", wp(wx + 0.30 * cos(a), 0, 0.34 + 0.30 * sin(a)), wp(wx - 0.30 * cos(a), 0, 0.34 - 0.30 * sin(a)), 0.006, STEEL, 6), "Exterior", False)
        hub = disc("Bike hub", wp(wx, 0, 0.34), 0.04, 0.09, STEEL, 10)
        hub.rotation_euler = (pi / 2, 0, yaw)
        tag(hub, "Exterior", False)

    # Step-through cream frame tubes
    bb = wp(-0.08, 0, 0.32)
    seat_top = wp(-0.22, 0, 0.78)
    head_top = wp(0.36, 0, 0.84)
    head_bot = wp(0.40, 0, 0.66)
    rear_ax = wp(-0.54, 0, 0.34)
    front_ax = wp(0.54, 0, 0.34)
    for a, b in ((rear_ax, bb), (rear_ax, seat_top), (bb, seat_top), (bb, head_bot), (seat_top, head_top), (head_top, front_ax)):
        tag(rod("Bike frame", a, b, 0.020, BIKE_CREAM, 8), "Exterior", False)

    # Saddle, handlebars & open-top tapered wicker front basket
    tbox("Bike saddle", wp(-0.24, 0, 0.84), (0.24, 0.13, 0.06), WALNUT, "Exterior", False, 0.02, angle=yaw)
    tag(rod("Bike handlebar", wp(0.34, -0.26, 0.94), wp(0.34, 0.26, 0.94), 0.016, STEEL, 8), "Exterior", False)
    tag(rod("Bike stem", head_top, wp(0.34, 0, 0.94), 0.016, STEEL, 8), "Exterior", False)
    for hy in (-0.24, 0.24):
        tag(rod("Bike grip", wp(0.34, hy, 0.94), wp(0.34, hy * 1.15, 0.94), 0.022, WALNUT, 8), "Exterior", False)
    # Hollow open-top wicker basket (bottom + 4 tapered walls + woven rim)
    bx_c, bz_b = 0.54, 0.68
    tbox("Bike basket base", wp(bx_c, 0, bz_b), (0.20, 0.26, 0.022), "b48550", "Exterior", False, 0.005, angle=yaw, finish="wood")
    for sx_w in (-1, 1):
        w_side = tbox("Bike basket wall X", wp(bx_c + sx_w * 0.115, 0, bz_b + 0.11), (0.022, 0.30, 0.22), "c2925a", "Exterior", False, 0.005, angle=yaw, finish="wood")
        w_side.rotation_euler.y = sx_w * 0.12
    for sy_w in (-1, 1):
        w_end = tbox("Bike basket wall Y", wp(bx_c, sy_w * 0.145, bz_b + 0.11), (0.24, 0.022, 0.22), "b98a52", "Exterior", False, 0.005, angle=yaw, finish="wood")
        w_end.rotation_euler.x = -sy_w * 0.12
    # Woven top rim
    for rx_a, ry_a, rx_b, ry_b in (
        (bx_c - 0.13, -0.16, bx_c + 0.13, -0.16),
        (bx_c + 0.13, -0.16, bx_c + 0.13, 0.16),
        (bx_c + 0.13, 0.16, bx_c - 0.13, 0.16),
        (bx_c - 0.13, 0.16, bx_c - 0.13, -0.16),
    ):
        tag(rod("Bike basket rim", wp(rx_a, ry_a, bz_b + 0.22), wp(rx_b, ry_b, bz_b + 0.22), 0.015, "9d6e3e", 8), "Exterior", False)


# ---------------------------------------------------------------------------
# 2. INTERIOR (B1 — Vaulted Cedar Trusses, Skylight, Sage Tile Bar, Espresso, Pastry Case)
# ---------------------------------------------------------------------------
def build_interior():
    # Vaulted exposed cedar ceiling trusses & crisp tongue-and-groove plank decking (zero green roof bleed!)
    group("Interior • Vault")
    slope_dy = D_EXT / 2
    slope_dz = RIDGE_Z - EAVE_Z
    slope_len = math.hypot(slope_dy, slope_dz)
    slope_ang = atan2(slope_dz, slope_dy)
    ceiling_tones = ("cfa26e", "c99b66", "d4a976", "c4955f")
    # Front interior ceiling as individual tongue-and-groove cedar planks
    n_cplanks = 12
    for pi_c in range(n_cplanks):
        s_mid = (pi_c + 0.5) / n_cplanks
        p_len = slope_len / n_cplanks - 0.005
        py_c = -s_mid * slope_dy
        pz_c = RIDGE_Z - s_mid * slope_dz - 0.06
        cp_f = tbox("Vault ceiling plank F", (0, py_c, pz_c), (IX1 - IX0 + 0.10, p_len, 0.055), ceiling_tones[pi_c % len(ceiling_tones)], "Shell", False, 0.003)
        cp_f.rotation_euler.x = slope_ang
    # Back interior ceiling planks with exact skylight cutout (zero green outer-roof bleed!)
    ext_dy = D_EXT / 2 + 0.44
    sky_y0, sky_y1 = 0.22 * ext_dy, 0.60 * ext_dy
    in_s0, in_s1 = sky_y0 / slope_dy, min(0.95, sky_y1 / slope_dy)
    # Exact solid cedar planks spanning the full width above (0..in_s0) and below (in_s1..1.0) the skylight
    for pi_c in range(n_cplanks):
        s_a, s_b = pi_c / n_cplanks, (pi_c + 1) / n_cplanks
        s_mid = (s_a + s_b) / 2
        p_len = slope_len / n_cplanks - 0.005
        py_c = s_mid * slope_dy
        pz_c = RIDGE_Z - s_mid * slope_dz - 0.06
        col_c = ceiling_tones[pi_c % len(ceiling_tones)]
        if s_b <= in_s0 or s_a >= in_s1:
            cp_b = tbox("Vault ceiling plank B", (0, py_c, pz_c), (IX1 - IX0 + 0.10, p_len, 0.055), col_c, "Shell", False, 0.003)
            cp_b.rotation_euler.x = -slope_ang
        else:
            for seg_x0, seg_x1 in ((IX0 - 0.05, -1.45), (1.45, IX1 + 0.05)):
                cp_b = tbox("Vault ceiling plank B side", ((seg_x0 + seg_x1) / 2, py_c, pz_c), (seg_x1 - seg_x0, p_len, 0.055), col_c, "Shell", False, 0.003)
                cp_b.rotation_euler.x = -slope_ang
            # Fill any partial overlap within the skylight width so zero green roof shows above/below the skylight well!
            if s_a < in_s0:
                sub_mid = (s_a + in_s0) / 2
                sub_l = (in_s0 - s_a) * slope_len
                cp_t = tbox("Vault ceiling skylight fill T", (0, sub_mid * slope_dy, RIDGE_Z - sub_mid * slope_dz - 0.06), (2.94, sub_l, 0.055), col_c, "Shell", False, 0.003)
                cp_t.rotation_euler.x = -slope_ang
            if s_b > in_s1:
                sub_mid = (in_s1 + s_b) / 2
                sub_l = (s_b - in_s1) * slope_len
                cp_bt = tbox("Vault ceiling skylight fill B", (0, sub_mid * slope_dy, RIDGE_Z - sub_mid * slope_dz - 0.06), (2.94, sub_l, 0.055), col_c, "Shell", False, 0.003)
                cp_bt.rotation_euler.x = -slope_ang
    # Tall cedar skylight well lining hiding the exterior roof edge completely from inside
    sky_mid_s = (in_s0 + in_s1) / 2
    sky_len_in = (in_s1 - in_s0) * slope_len
    for sx_w in (-1.45, 1.45):
        sw = tbox("Skylight well side", (sx_w, sky_mid_s * slope_dy, RIDGE_Z - sky_mid_s * slope_dz + 0.03), (0.09, sky_len_in + 0.10, 0.28), CEDAR_DARK, "Shell", False, 0.005)
        sw.rotation_euler.x = -slope_ang
    for bs_w in (in_s0, in_s1):
        sw_h = tbox("Skylight well end", (0, bs_w * slope_dy, RIDGE_Z - bs_w * slope_dz + 0.03), (2.98, 0.11, 0.28), CEDAR_DARK, "Shell", False, 0.005)
        sw_h.rotation_euler.x = -slope_ang

    # Ridge beam & 4 exposed cedar trusses across X
    tbox("Interior ridge beam", (0, 0, RIDGE_Z - 0.18), (IX1 - IX0 + 0.08, 0.16, 0.22), CEDAR_DARK, "Shell", False, 0.008)
    for tx in (-3.38, -1.15, 1.15, 3.38):
        tbox("Interior post F", (tx, IY0 + 0.07, EAVE_Z / 2), (0.14, 0.14, EAVE_Z), CEDAR_DARK, "Shell", False, 0.008)
        tbox("Interior post B", (tx, IY1 - 0.07, EAVE_Z / 2), (0.14, 0.14, EAVE_Z), CEDAR_DARK, "Shell", False, 0.008)
        tbox("Truss tie beam", (tx, 0, EAVE_Z + 0.16), (0.14, IY1 - IY0 + 0.10, 0.16), CEDAR_DARK, "Shell", False, 0.008)
        tbox("Truss king post", (tx, 0, (EAVE_Z + 0.16 + RIDGE_Z - 0.16) / 2), (0.12, 0.14, RIDGE_Z - EAVE_Z - 0.28), CEDAR_DARK, "Shell", False, 0.006)
        for sy in (-1, 1):
            tag(rod("Truss rafter", (tx, sy * IY1, EAVE_Z - 0.04), (tx, 0, RIDGE_Z - 0.18), 0.07, CEDAR_DARK, 8), "Shell", False)
            tag(rod("Truss knee brace", (tx, sy * (IY1 - 0.06), EAVE_Z - 0.56), (tx, sy * (IY1 - 0.62), EAVE_Z + 0.14), 0.055, CEDAR_DARK, 8), "Shell", False)

    # 3 gleaming brushed-brass dome pendant lamps hanging over the service counter
    brass_pendant_mat = mat(BRASS, metal=0.78, rough=0.20)
    for px in (-1.95, -0.05, 1.85):
        tag(rod("Pendant cord", (px, 0.90, 3.36), (px, 0.90, 2.58), 0.010, DARK_IRON, 8), "Interior", False)
        tag(disc("Pendant canopy collar", (px, 0.90, 2.59), 0.030, 0.07, brass_pendant_mat, 16, 0.004), "Interior", False)
        shade = turn("Brass pendant shade", (px, 0.90, 2.38), [(0.0, 0.24), (0.04, 0.235), (0.09, 0.19), (0.16, 0.10), (0.20, 0.045)], brass_pendant_mat, n=24, bevel=0.003)
        tag(shade, "Interior", False)
        tag(ball("Pendant bulb", (px, 0.90, 2.40), (0.052, 0.052, 0.058), mat("fff2c6", rough=0.15, glow=5.5)), "Interior", False)

    # -----------------------------------------------------------------------
    # L-Shaped Sage-Green Tiled Service Counter + Shaker Back Bar with Recessed Sink
    # -----------------------------------------------------------------------
    group("Interior • Counter")
    counter_y = 0.90       # customer-facing front at Y = +0.52, inner edge at Y = +1.28
    counter_d = 0.76
    counter_h = 0.92
    cx0, cx1 = -3.35, 3.10
    # Solid walkable counter core (sage base + blonde-oak top)
    tbox("Service counter core", ((cx0 + cx1) / 2, counter_y, (counter_h - 0.06) / 2), (cx1 - cx0, counter_d - 0.06, counter_h - 0.06), SAGE_TILE[0], "Interior", True, 0.006)
    tbox("Service counter oak top", ((cx0 + cx1) / 2, counter_y, counter_h - 0.03), (cx1 - cx0 + 0.08, counter_d + 0.06, 0.06), OAK_TOP, "Interior", True, 0.012, finish="wood")
    tbox("Counter toe kick", ((cx0 + cx1) / 2, counter_y - counter_d / 2 + 0.05, 0.045), (cx1 - cx0 - 0.04, 0.06, 0.09), WALNUT, "Interior", False, 0.004)

    # Individual beveled sage-green square tiles across the entire customer-facing front
    tile_sz = 0.16
    nx_tiles = int((cx1 - cx0) / tile_sz)
    tw = (cx1 - cx0) / nx_tiles
    nz_tiles = 5
    th = (counter_h - 0.15) / nz_tiles
    for r in range(nz_tiles):
        tz = 0.09 + (r + 0.5) * th
        for i in range(nx_tiles):
            tx = cx0 + (i + 0.5) * tw
            tbox("Sage tile", (tx, counter_y - counter_d / 2 + 0.012, tz), (tw - 0.009, 0.024, th - 0.009), SAGE_TILE[(i + r * 2) % len(SAGE_TILE)], "Interior", False, 0.004)

    # Left return wing connecting service counter to back bar (X = -3.35..-2.65, Y = 1.28..2.45)
    tbox("Left return cabinet", (-3.00, 1.88, (counter_h - 0.06) / 2), (0.68, 1.24, counter_h - 0.06), WALNUT, "Interior", True, 0.008, finish="wood")
    tbox("Left return oak top", (-3.00, 1.88, counter_h - 0.03), (0.72, 1.28, 0.06), OAK_TOP, "Interior", True, 0.010, finish="wood")

    # Back bar counter along Y = IY1 (Y in [2.44, 3.16]) with true recessed bar sink cutout at X in [1.18, 1.72]
    sink_x0, sink_x1 = 1.18, 1.72
    sink_y0, sink_y1 = 2.60, 2.98
    tbox("Back counter cabinet L", ((-3.35 + sink_x0) / 2, 2.80, (counter_h - 0.06) / 2), (sink_x0 + 3.35, 0.68, counter_h - 0.06), WALNUT, "Interior", True, 0.008, finish="wood")
    tbox("Back counter cabinet R", ((sink_x1 + 3.35) / 2, 2.80, (counter_h - 0.06) / 2), (3.35 - sink_x1, 0.68, counter_h - 0.06), WALNUT, "Interior", True, 0.008, finish="wood")
    tbox("Back counter cabinet under sink", ((sink_x0 + sink_x1) / 2, 2.80, 0.36), (sink_x1 - sink_x0, 0.68, 0.72), WALNUT, "Interior", True, 0.006, finish="wood")
    # Clean walnut false-drawer front apron closing the sink cavity completely from the front!
    tbox("Sink front false apron", ((sink_x0 + sink_x1) / 2, 2.47, 0.79), (sink_x1 - sink_x0 + 0.02, 0.05, 0.14), WALNUT, "Interior", False, 0.005, finish="wood")
    # Shaker-style drawer/door trim panels & brushed-brass knobs along back bar
    brass_knob_mat = mat(BRASS, metal=0.78, rough=0.22)
    for d_x0, d_x1 in ((-2.65, -1.85), (-1.82, -1.02), (-0.99, -0.19), (-0.16, 0.64), (0.67, 1.16), (1.19, 1.71), (1.74, 2.54), (2.57, 3.30)):
        dcx, dcw = (d_x0 + d_x1) / 2, (d_x1 - d_x0) - 0.04
        # Upper drawer face + lower cabinet door face
        tbox("Back bar drawer face", (dcx, 2.452, 0.76), (dcw, 0.022, 0.155), "734c30", "Interior", False, 0.004, finish="wood")
        tbox("Back bar door face", (dcx, 2.452, 0.38), (dcw, 0.022, 0.56), "734c30", "Interior", False, 0.004, finish="wood")
        tag(ball("Drawer brass knob", (dcx, 2.432, 0.76), (0.018, 0.016, 0.018), brass_knob_mat), "Interior", False)
    # Oak countertop strips framing the recessed sink opening
    tbox("Back counter oak L", ((-3.38 + sink_x0) / 2, 2.80, counter_h - 0.03), (sink_x0 + 3.38, 0.72, 0.06), OAK_TOP, "Interior", True, 0.010, finish="wood")
    tbox("Back counter oak R", ((sink_x1 + 3.38) / 2, 2.80, counter_h - 0.03), (3.38 - sink_x1, 0.72, 0.06), OAK_TOP, "Interior", True, 0.010, finish="wood")
    tbox("Back counter oak sink F", ((sink_x0 + sink_x1) / 2, (2.44 + sink_y0) / 2, counter_h - 0.03), (sink_x1 - sink_x0 + 0.02, sink_y0 - 2.44, 0.06), OAK_TOP, "Interior", True, 0.008, finish="wood")
    tbox("Back counter oak sink B", ((sink_x0 + sink_x1) / 2, (sink_y1 + 3.16) / 2, counter_h - 0.03), (sink_x1 - sink_x0 + 0.02, 3.16 - sink_y1, 0.06), OAK_TOP, "Interior", True, 0.008, finish="wood")

    # Recessed stainless bar sink basin + smooth NURBS gooseneck faucet, soap dispenser & barista towel (X = 1.45)
    steel_mat = mat(STEEL, metal=0.82, rough=0.18)
    sink_cx, sink_cy = (sink_x0 + sink_x1) / 2, (sink_y0 + sink_y1) / 2
    sink_w, sink_d, sink_h = sink_x1 - sink_x0, sink_y1 - sink_y0, 0.16
    tbox("Sink basin bottom", (sink_cx, sink_cy, counter_h - sink_h), (sink_w, sink_d, 0.02), "7b838a", "Interior", False, 0.004)
    tag(disc("Sink strainer rim", (sink_cx, sink_cy, counter_h - sink_h + 0.013), 0.042, 0.008, steel_mat, 18), "Interior", False)
    tag(disc("Sink drain hole", (sink_cx, sink_cy, counter_h - sink_h + 0.015), 0.028, 0.006, DARK_IRON, 16), "Interior", False)
    for sy_s in (sink_y0, sink_y1):
        tbox("Sink wall Y", (sink_cx, sy_s, counter_h - sink_h / 2), (sink_w, 0.018, sink_h), steel_mat, "Interior", False, 0.003)
    for sx_s in (sink_x0, sink_x1):
        tbox("Sink wall X", (sx_s, sink_cy, counter_h - sink_h / 2), (0.018, sink_d, sink_h), steel_mat, "Interior", False, 0.003)
    for sy_r in (sink_y0 - 0.012, sink_y1 + 0.012):
        tbox("Sink rim Y", (sink_cx, sy_r, counter_h + 0.006), (sink_w + 0.06, 0.032, 0.014), steel_mat, "Interior", False, 0.004)
    for sx_r in (sink_x0 - 0.012, sink_x1 + 0.012):
        tbox("Sink rim X", (sx_r, sink_cy, counter_h + 0.006), (0.032, sink_d + 0.06, 0.014), steel_mat, "Interior", False, 0.004)
    # Escutcheon plate + smooth NURBS gooseneck faucet with aerator nozzle & twin lever handles
    tbox("Faucet deck plate", (sink_cx, 3.05, counter_h + 0.007), (0.24, 0.055, 0.014), steel_mat, "Interior", False, 0.005)
    f_pts = [
        (sink_cx, 3.05, counter_h + 0.01),
        (sink_cx, 3.05, counter_h + 0.22),
        (sink_cx, 3.03, counter_h + 0.31),
        (sink_cx, 2.94, counter_h + 0.34),
        (sink_cx, 2.86, counter_h + 0.30),
        (sink_cx, 2.84, counter_h + 0.23),
    ]
    smooth_tube("Faucet gooseneck", f_pts, 0.011, steel_mat, "Interior", res_u=14, bevel_res=5)
    tag(disc("Faucet aerator", (sink_cx, 2.84, counter_h + 0.225), 0.014, 0.022, steel_mat, 14, 0.002), "Interior", False)
    for hx_f in (sink_cx - 0.085, sink_cx + 0.085):
        tag(turn("Faucet handle base", (hx_f, 3.05, counter_h + 0.012), [(0.0, 0.020), (0.042, 0.014)], steel_mat, n=14), "Interior", False)
        tag(rod("Faucet lever", (hx_f, 3.05, counter_h + 0.048), (hx_f + (0.044 if hx_f > sink_cx else -0.044), 3.02, counter_h + 0.054), 0.007, steel_mat, 8), "Interior", False)
    # Amber glass hand-soap pump bottle + folded forest-green barista bar towel beside sink
    spx, spy = sink_x1 + 0.14, 2.96
    tag(turn("Soap bottle", (spx, spy, counter_h), [(0.0, 0.032), (0.095, 0.034), (0.115, 0.016), (0.130, 0.014)], mat("6e4422", rough=0.14), n=16), "Interior", False)
    tag(disc("Soap collar", (spx, spy, counter_h + 0.138), 0.015, 0.018, DARK_IRON, 12), "Interior", False)
    tag(rod("Soap pump stem", (spx, spy, counter_h + 0.145), (spx, spy, counter_h + 0.172), 0.005, DARK_IRON, 8), "Interior", False)
    tag(rod("Soap pump spout", (spx, spy, counter_h + 0.170), (spx - 0.034, spy - 0.012, counter_h + 0.165), 0.005, DARK_IRON, 8), "Interior", False)
    tbox("Barista towel", (sink_x1 + 0.28, 2.66, counter_h + 0.012), (0.24, 0.34, 0.022), FOREST, "Interior", False, 0.008, angle=0.06, finish="linen")

    # -----------------------------------------------------------------------
    # HERO WALNUT TRAY (flush mitered rim + brass handles) + COMMERCIAL WARMER + CARAFE + MUGS
    # -----------------------------------------------------------------------
    tray_x, tray_y, tray_z = -0.18, 0.86, counter_h
    tcx, tcy = tray_x + 0.14, tray_y
    tw_tr, td_tr = 0.98, 0.50
    tbox("Walnut tray floor", (tcx, tcy, tray_z + 0.011), (tw_tr, td_tr, 0.022), WALNUT, "Interior", False, 0.005, finish="wood")
    # Seamless non-overlapping raised walnut perimeter rim (zero corner Z-fighting!)
    for sy_l in (-td_tr / 2 + 0.014, td_tr / 2 - 0.014):
        tbox("Walnut tray rim Y", (tcx, tcy + sy_l, tray_z + 0.026), (tw_tr, 0.028, 0.024), WALNUT, "Interior", False, 0.004, finish="wood")
    for sx_l in (-tw_tr / 2 + 0.014, tw_tr / 2 - 0.014):
        tbox("Walnut tray rim X", (tcx + sx_l, tcy, tray_z + 0.026), (0.028, td_tr - 0.058, 0.024), WALNUT, "Interior", False, 0.004, finish="wood")
        # Brushed-brass carry handles on both ends of the walnut tray
        s_sign = -1 if sx_l < 0 else 1
        hx_t = tcx + sx_l + s_sign * 0.004
        smooth_tube(
            "Tray brass handle",
            [
                (hx_t, tcy - 0.095, tray_z + 0.036),
                (hx_t + s_sign * 0.010, tcy - 0.088, tray_z + 0.062),
                (hx_t + s_sign * 0.012, tcy, tray_z + 0.066),
                (hx_t + s_sign * 0.010, tcy + 0.088, tray_z + 0.062),
                (hx_t, tcy + 0.095, tray_z + 0.036),
            ],
            0.0055,
            brass_knob_mat,
            "Interior",
            res_u=10,
            bevel_res=4,
        )

    # Commercial Bunn-style countertop electric warmer with glowing coil ring & illuminated rocker switch
    burn_x, burn_y = tray_x - 0.13, tray_y
    for rx_f in (-0.11, 0.11):
        for ry_f in (-0.11, 0.11):
            tag(disc("Warmer foot", (burn_x + rx_f, burn_y + ry_f, tray_z + 0.025), 0.016, 0.008, DARK_IRON, 10), "Interior", False)
    tbox("Warmer base trim", (burn_x, burn_y, tray_z + 0.032), (0.285, 0.295, 0.010), DARK_IRON, "Interior", False, 0.003)
    tbox("Warmer stainless body", (burn_x, burn_y, tray_z + 0.052), (0.275, 0.285, 0.034), steel_mat, "Interior", False, 0.008)
    # Raised stainless bezel + recessed matte-black hotplate + glowing amber heating ring
    tag(turn("Warmer plate bezel", (burn_x, burn_y, tray_z + 0.067), [(0.0, 0.120), (0.010, 0.116), (0.010, 0.106), (0.004, 0.106)], steel_mat, n=28), "Interior", False)
    tag(disc("Warmer hotplate", (burn_x, burn_y, tray_z + 0.072), 0.104, 0.008, DARK_IRON, 24, 0.002), "Interior", False)
    tag(disc("Warmer glow ring", (burn_x, burn_y, tray_z + 0.073), 0.112, 0.006, mat("ff9636", rough=0.18, glow=4.4), 28), "Interior", False)
    # Front control strip with glowing red/amber rocker power switch + green ready LED
    tbox("Warmer switch plate", (burn_x, burn_y - 0.142, tray_z + 0.051), (0.095, 0.008, 0.022), DARK_IRON, "Interior", False, 0.002)
    sw_rock = tbox("Warmer rocker switch", (burn_x - 0.018, burn_y - 0.148, tray_z + 0.051), (0.026, 0.012, 0.014), mat("ff5233", rough=0.22, glow=3.2), "Interior", False, 0.002)
    sw_rock.rotation_euler.y = 0.24
    tag(ball("Warmer ready LED", (burn_x + 0.026, burn_y - 0.146, tray_z + 0.051), (0.005, 0.004, 0.005), mat("62e880", rough=0.2, glow=2.8)), "Interior", False)

    # Glazed ceramic sugar bowl with stainless sugar spoon + matching creamer pitcher + folded linen napkins
    sb_x, sb_y = tray_x - 0.56, tray_y + 0.04
    glaze_cream = mat("f4ede0", rough=0.18)
    tag(turn("Sugar bowl", (sb_x, sb_y, tray_z), [(0.0, 0.036), (0.012, 0.048), (0.052, 0.064), (0.092, 0.058), (0.106, 0.046)], glaze_cream, n=24), "Interior", False)
    tag(turn("Sugar lid", (sb_x, sb_y, tray_z + 0.105), [(0.0, 0.048), (0.016, 0.038), (0.022, 0.012)], glaze_cream, n=24), "Interior", False)
    tag(ball("Sugar lid knob", (sb_x, sb_y, tray_z + 0.132), (0.013, 0.013, 0.011), glaze_cream), "Interior", False)
    # Stainless sugar spoon handle peeking out of the sugar bowl lid notch
    tag(rod("Sugar spoon handle", (sb_x + 0.020, sb_y - 0.010, tray_z + 0.102), (sb_x + 0.062, sb_y - 0.038, tray_z + 0.142), 0.004, steel_mat, 8), "Interior", False)
    # Ceramic creamer pitcher beside sugar bowl with pinched spout & smooth curved handle
    cr_x, cr_y = tray_x - 0.72, tray_y - 0.04
    tag(turn("Creamer pitcher", (cr_x, cr_y, tray_z), [(0.0, 0.032), (0.025, 0.044), (0.072, 0.040), (0.108, 0.032), (0.122, 0.038), (0.120, 0.032), (0.035, 0.030)], glaze_cream, n=24), "Interior", False)
    smooth_tube("Creamer handle", [(cr_x + 0.034, cr_y, tray_z + 0.105), (cr_x + 0.058, cr_y, tray_z + 0.100), (cr_x + 0.062, cr_y, tray_z + 0.062), (cr_x + 0.040, cr_y, tray_z + 0.036)], 0.0055, glaze_cream, "Interior", res_u=10, bevel_res=3)
    smooth_tube("Creamer spout", [(cr_x - 0.034, cr_y, tray_z + 0.114), (cr_x - 0.048, cr_y, tray_z + 0.124)], 0.006, glaze_cream, "Interior", res_u=5, bevel_res=3)
    # Stacked folded linen napkins
    tbox("Folded napkin bot", (sb_x - 0.08, sb_y - 0.19, tray_z + 0.007), (0.19, 0.15, 0.014), "efe3cd", "Interior", False, 0.005, angle=0.12, finish="linen")
    tbox("Folded napkin top", (sb_x - 0.075, sb_y - 0.185, tray_z + 0.018), (0.178, 0.138, 0.010), "f6eddc", "Interior", False, 0.004, angle=0.16, finish="linen")

    # Separate interactive collection: REALISTIC HERO GLASS DRIP CARAFE (batch = "Carafe")
    group("Interior • Carafe")
    carafe_z = tray_z + 0.076
    build_realistic_carafe("Hero carafe", (burn_x, burn_y, carafe_z), "Carafe", scale=1.0, yaw=0.0, show_markings=True)

    # Separate interactive collection: REALISTIC ARTISAN STONEWARE MUGS (batch = "Mugs")
    group("Interior • Mugs")
    mug_spots = [
        (tray_x + 0.17, tray_y + 0.06, 0.30, MUG_COLORS[0]),
        (tray_x + 0.29, tray_y - 0.08, -0.35, MUG_COLORS[1]),
        (tray_x + 0.39, tray_y + 0.08, 0.75, MUG_COLORS[2]),
        (tray_x + 0.49, tray_y - 0.05, -0.18, MUG_COLORS[3]),
    ]
    for idx, (mx, my, mang, mcol) in enumerate(mug_spots):
        build_realistic_mug(f"Waiting mug {idx}", (mx, my, tray_z + 0.022), mang, mcol, "Mugs")

    # -----------------------------------------------------------------------
    # BACK BAR EQUIPMENT: True-to-Life Espresso Machine, Burr Grinder, Twin Commercial Brewer
    # -----------------------------------------------------------------------
    group("Interior • Props")
    brass_hw = mat(BRASS, metal=0.80, rough=0.20)
    copper_hw = mat(COPPER, metal=0.68, rough=0.24)
    chrome_hw = mat("d2d8de", metal=0.90, rough=0.14)
    black_trim = mat(DARK_IRON, metal=0.10, rough=0.32)

    # 1. Realistic 2-group copper-and-brass commercial espresso machine (left back bar, X = -2.05)
    ex, ey, ez = -2.05, 2.78, counter_h
    # 4 heavy rubber machine feet + lower plinth base
    for fx_e in (-0.38, 0.38):
        for fy_e in (-0.18, 0.22):
            tag(disc("Espresso foot", (ex + fx_e, ey + fy_e, ez + 0.014), 0.024, 0.028, black_trim, 12), "Interior", False)
    # Hammered copper side cheeks + rear boiler housing + recessed satin-stainless back-splash wall
    tbox("Espresso boiler rear", (ex, ey + 0.14, ez + 0.30), (0.86, 0.30, 0.54), copper_hw, "Interior", False, 0.012)
    for sx_e in (-0.415, 0.415):
        tbox("Espresso copper side", (ex + sx_e, ey - 0.04, ez + 0.29), (0.045, 0.44, 0.52), copper_hw, "Interior", False, 0.010)
    tbox("Espresso stainless splash", (ex, ey - 0.03, ez + 0.22), (0.78, 0.04, 0.34), steel_mat, "Interior", False, 0.004)
    # Sloped upper brushed-brass control fascia + polished brass trim bars
    fascia = tbox("Espresso brass fascia", (ex, ey - 0.19, ez + 0.44), (0.80, 0.14, 0.20), brass_hw, "Interior", False, 0.008)
    fascia.rotation_euler.x = -0.18
    tbox("Espresso fascia brow", (ex, ey - 0.22, ez + 0.545), (0.84, 0.24, 0.035), brass_hw, "Interior", False, 0.006)
    tbox("Espresso top tray", (ex, ey + 0.04, ez + 0.562), (0.80, 0.46, 0.018), steel_mat, "Interior", False, 0.004)

    # Dual boiler/pump pressure gauge with chrome bezel, cream dial, and dual needles
    g_bez = disc("Espresso gauge bezel", (ex, ey - 0.260, ez + 0.445), 0.052, 0.020, chrome_hw, 24)
    g_bez.rotation_euler.x = pi / 2 - 0.18
    tag(g_bez, "Interior", False)
    g_dial = disc("Espresso gauge dial", (ex, ey - 0.268, ez + 0.444), 0.043, 0.010, CREAM, 24)
    g_dial.rotation_euler.x = pi / 2 - 0.18
    tag(g_dial, "Interior", False)
    tag(rod("Espresso gauge needle 1", (ex, ey - 0.275, ez + 0.444), (ex + 0.024, ey - 0.279, ez + 0.462), 0.0028, black_trim, 6), "Interior", False)
    tag(rod("Espresso gauge needle 2", (ex, ey - 0.275, ez + 0.444), (ex - 0.022, ey - 0.276, ez + 0.452), 0.0025, mat("b53428", rough=0.3), 6), "Interior", False)

    # 2 banks of 4 backlit volumetric dose buttons (above each group) + 2 rotary steam valve knobs on outer corners
    for grp_cx in (ex - 0.20, ex + 0.20):
        tbox("Espresso button bezel", (grp_cx, ey - 0.260, ez + 0.445), (0.16, 0.014, 0.042), black_trim, "Interior", False, 0.003)
        for bi in range(4):
            bx_btn = grp_cx - 0.054 + bi * 0.036
            btn = disc("Espresso dose button", (bx_btn, ey - 0.268, ez + 0.445), 0.011, 0.010, chrome_hw, 12)
            btn.rotation_euler.x = pi / 2
            tag(btn, "Interior", False)
            led = disc("Espresso btn glow", (bx_btn, ey - 0.266, ez + 0.445), 0.013, 0.005, mat("ffd07a", rough=0.2, glow=2.6), 12)
            led.rotation_euler.x = pi / 2
            tag(led, "Interior", False)
    for sx_k in (-0.34, 0.34):
        kn = turn("Steam rotary knob", (ex + sx_k, ey - 0.262, ez + 0.455), [(0.0, 0.014), (0.018, 0.026), (0.036, 0.024)], black_trim, n=16, bevel=0.002)
        kn.rotation_euler.x = pi / 2 - 0.18
        tag(kn, "Interior", False)
        cap = disc("Steam knob cap", (ex + sx_k, ey - 0.296, ez + 0.449), 0.014, 0.006, brass_hw, 14)
        cap.rotation_euler.x = pi / 2 - 0.18
        tag(cap, "Interior", False)

    # 2 realistic stepped chrome E61 group heads + heavy twin-spout portafilters + tapered walnut handles + brew levers
    for idx_g, gx in enumerate((ex - 0.20, ex + 0.20)):
        # Dispersion neck connecting body to chrome E61 bell
        tbox("Group head neck", (gx, ey - 0.13, ez + 0.31), (0.088, 0.16, 0.088), chrome_hw, "Interior", False, 0.008)
        tag(turn("E61 group bell", (gx, ey - 0.22, ez + 0.255), [(0.0, 0.048), (0.018, 0.056), (0.082, 0.056), (0.105, 0.044), (0.118, 0.022)], chrome_hw, n=22), "Interior", False)
        # Side E61 manual brew lever with walnut knob
        l_side = -1 if idx_g == 0 else 1
        tag(rod("E61 brew lever", (gx + l_side * 0.052, ey - 0.22, ez + 0.305), (gx + l_side * 0.092, ey - 0.27, ez + 0.245), 0.006, chrome_hw, 8), "Interior", False)
        tag(ball("E61 lever knob", (gx + l_side * 0.095, ey - 0.274, ez + 0.240), (0.013, 0.013, 0.018), WALNUT), "Interior", False)
        # Chrome portafilter basket + twin curved spouts + tapered walnut handle with brass end cap
        tag(turn("Portafilter basket", (gx, ey - 0.22, ez + 0.215), [(0.0, 0.032), (0.016, 0.044), (0.042, 0.046)], chrome_hw, n=22), "Interior", False)
        for sp_s in (-1, 1):
            smooth_tube("Portafilter spout", [(gx, ey - 0.22, ez + 0.215), (gx + sp_s * 0.022, ey - 0.22, ez + 0.206), (gx + sp_s * 0.030, ey - 0.22, ez + 0.188)], 0.005, chrome_hw, "Interior", res_u=6, bevel_res=3)
        # Tapered turned walnut portafilter handle angled slightly forward/downward
        pf_ang = radians(10)
        pf_h = turn("Portafilter walnut handle", (gx, ey - 0.262, ez + 0.236), [(0.0, 0.012), (0.030, 0.013), (0.145, 0.018), (0.165, 0.016)], WALNUT, n=16)
        pf_h.rotation_euler.x = pi / 2 + pf_ang
        tag(pf_h, "Interior", False)
        pf_cap = disc("Portafilter brass cap", (gx, ey - 0.428, ez + 0.207), 0.015, 0.010, brass_hw, 14)
        pf_cap.rotation_euler.x = pi / 2 + pf_ang
        tag(pf_cap, "Interior", False)

    # 2 articulated NURBS stainless steam wands with black anti-burn sleeves & tips + central hot-water tap
    for sx_w in (-0.34, 0.34):
        w_sign = -1 if sx_w < 0 else 1
        smooth_tube(
            "Espresso steam wand",
            [
                (ex + sx_w, ey - 0.18, ez + 0.36),
                (ex + sx_w, ey - 0.25, ez + 0.31),
                (ex + sx_w - w_sign * 0.02, ey - 0.29, ez + 0.22),
                (ex + sx_w - w_sign * 0.04, ey - 0.31, ez + 0.125),
            ],
            0.006,
            chrome_hw,
            "Interior",
            res_u=10,
            bevel_res=4,
        )
        tag(rod("Steam anti-burn grip", (ex + sx_w - w_sign * 0.012, ey - 0.275, ez + 0.265), (ex + sx_w - w_sign * 0.025, ey - 0.295, ez + 0.215), 0.010, black_trim, 10), "Interior", False)
        tag(disc("Steam nozzle tip", (ex + sx_w - w_sign * 0.04, ey - 0.31, ez + 0.120), 0.0085, 0.016, chrome_hw, 12), "Interior", False)
    smooth_tube("Espresso hot water tap", [(ex, ey - 0.14, ez + 0.33), (ex, ey - 0.23, ez + 0.30), (ex, ey - 0.24, ez + 0.20)], 0.006, chrome_hw, "Interior", res_u=8, bevel_res=3)

    # Slotted stainless drip tray with real evenly-spaced wire grill bars + 2 demitasse cups on saucers waiting under the spouts
    tbox("Espresso drip basin", (ex, ey - 0.24, ez + 0.036), (0.82, 0.24, 0.055), steel_mat, "Interior", False, 0.006)
    tbox("Espresso drip cavity", (ex, ey - 0.24, ez + 0.060), (0.76, 0.18, 0.012), black_trim, "Interior", False, 0.002)
    for bar_i in range(17):
        bx_gr = ex - 0.36 + bar_i * 0.045
        tbox("Espresso grill bar", (bx_gr, ey - 0.24, ez + 0.068), (0.009, 0.18, 0.006), chrome_hw, "Interior", False, 0.001)
    for gx in (ex - 0.20, ex + 0.20):
        tag(turn("Demitasse saucer", (gx, ey - 0.23, ez + 0.072), [(0.0, 0.032), (0.008, 0.056), (0.013, 0.060)], glaze_cream, n=20), "Interior", False)
        tag(turn("Demitasse cup", (gx, ey - 0.23, ez + 0.079), [(0.0, 0.022), (0.018, 0.030), (0.056, 0.034), (0.056, 0.029), (0.018, 0.024)], glaze_cream, n=20), "Interior", False)
        smooth_tube("Demitasse handle", [(gx + 0.031, ey - 0.23, ez + 0.125), (gx + 0.047, ey - 0.23, ez + 0.120), (gx + 0.046, ey - 0.23, ez + 0.096), (gx + 0.027, ey - 0.23, ez + 0.095)], 0.004, glaze_cream, "Interior", res_u=8, bevel_res=3)

    # Brass perimeter cup-warming gallery rail with corner finials + neatly stacked espresso cups & saucers on top
    for rz_r in (ez + 0.605, ez + 0.635):
        for ry_r in (ey - 0.16, ey + 0.25):
            tag(rod("Espresso gallery rail X", (ex - 0.39, ry_r, rz_r), (ex + 0.39, ry_r, rz_r), 0.0055, brass_hw, 8), "Interior", False)
        for rx_r in (ex - 0.39, ex + 0.39):
            tag(rod("Espresso gallery rail Y", (rx_r, ey - 0.16, rz_r), (rx_r, ey + 0.25, rz_r), 0.0055, brass_hw, 8), "Interior", False)
    for rx_p in (ex - 0.39, ex + 0.39):
        for ry_p in (ey - 0.16, ey + 0.25):
            tag(rod("Espresso gallery post", (rx_p, ry_p, ez + 0.568), (rx_p, ry_p, ez + 0.648), 0.007, brass_hw, 8), "Interior", False)
            tag(ball("Espresso gallery finial", (rx_p, ry_p, ez + 0.654), (0.011, 0.011, 0.011), brass_hw), "Interior", False)
    for i, (cx_off, mcol, stacked) in enumerate(((-0.27, "f4ede0", True), (-0.11, "f4ede0", False), (0.06, MUG_COLORS[0], True), (0.23, MUG_COLORS[2], False))):
        tag(turn("Warmer saucer", (ex + cx_off, ey + 0.04, ez + 0.572), [(0.0, 0.036), (0.008, 0.058)], mat(mcol, rough=0.2), n=18), "Interior", False)
        tag(turn("Warmer cup 1", (ex + cx_off, ey + 0.04, ez + 0.580), [(0.0, 0.034), (0.062, 0.026)], mat(mcol, rough=0.2), n=18), "Interior", False)
        if stacked:
            tag(turn("Warmer cup 2", (ex + cx_off, ey + 0.04, ez + 0.642), [(0.0, 0.034), (0.060, 0.026)], mat(mcol, rough=0.2), n=18), "Interior", False)

    # 2. Realistic commercial burr coffee grinder (Mazzer / Mahlkönig style, X = -1.28)
    grx, gry = -1.28, 2.76
    tbox("Grinder base plate", (grx, gry - 0.02, ez + 0.020), (0.24, 0.32, 0.040), black_trim, "Interior", False, 0.008)
    tbox("Grinder catch tray", (grx, gry - 0.145, ez + 0.042), (0.16, 0.10, 0.012), steel_mat, "Interior", False, 0.003)
    # Tapered die-cast brushed-champagne/brass column body with rear cooling ribs
    tag(turn("Grinder motor column", (grx, gry + 0.01, ez + 0.038), [(0.0, 0.112), (0.28, 0.098), (0.315, 0.092)], mat("c79e59", metal=0.62, rough=0.26), n=24), "Interior", False)
    # Stepped black grind-adjustment dial collar + adjustment lever pin
    tag(turn("Grinder burr collar", (grx, gry + 0.01, ez + 0.352), [(0.0, 0.098), (0.028, 0.098), (0.038, 0.072)], black_trim, n=24), "Interior", False)
    tag(turn("Grinder dial ring", (grx, gry + 0.01, ez + 0.360), [(0.0, 0.102), (0.014, 0.102)], chrome_hw, n=24), "Interior", False)
    tag(rod("Grinder adjust pin", (grx + 0.095, gry - 0.02, ez + 0.367), (grx + 0.135, gry - 0.03, ez + 0.367), 0.0055, chrome_hw, 8), "Interior", False)
    # Front OLED shot-timer bezel + glowing '18.5g' display + 3 tactile buttons + angled stainless grounds chute
    disp = tbox("Grinder OLED bezel", (grx, gry - 0.102, ez + 0.275), (0.105, 0.036, 0.088), black_trim, "Interior", False, 0.006)
    disp.rotation_euler.x = -0.25
    text_label("Grinder readout", "18.5g", (grx, gry - 0.123, ez + 0.282), 0.022, mat("ffb84d", rough=0.2, glow=3.2), "Interior lettering", rot=(pi / 2 - 0.25, 0, 0), extrude=0.001)
    for bi in (-0.026, 0.0, 0.026):
        tag(ball("Grinder button", (grx + bi, gry - 0.118, ez + 0.248), (0.006, 0.005, 0.006), chrome_hw), "Interior", False)
    chute = tbox("Grinder grounds chute", (grx, gry - 0.105, ez + 0.185), (0.044, 0.085, 0.058), chrome_hw, "Interior", False, 0.005)
    chute.rotation_euler.x = 0.38
    # Curved chrome portafilter cradle fork + activation switch
    for fx_g in (-0.042, 0.042):
        smooth_tube("Grinder fork arm", [(grx + fx_g * 0.7, gry - 0.095, ez + 0.115), (grx + fx_g, gry - 0.155, ez + 0.112), (grx + fx_g * 1.05, gry - 0.195, ez + 0.122)], 0.006, chrome_hw, "Interior", res_u=8, bevel_res=3)
    # Crystal-clear tapered bean hopper + sliding bean-shutoff gate + ~42 individual roasted coffee beans inside + stepped lid
    tag(turn("Grinder hopper glass", (grx, gry + 0.01, ez + 0.385), [(0.0, 0.056), (0.032, 0.062), (0.195, 0.122), (0.240, 0.122)], glass_mat("Fresh Pot · carafe glass", alpha=0.14), n=24), "Interior", False)
    tbox("Hopper shutoff gate", (grx, gry - 0.058, ez + 0.402), (0.036, 0.058, 0.008), black_trim, "Interior", False, 0.002)
    rng_beans = random.Random(101)
    bean_cols = (mat("382112", rough=0.32), mat("4a2c18", rough=0.28), mat("2d190d", rough=0.35))
    # Dark recessed core + dense outer layer & top mound of individual roasted coffee beans visible through clear glass!
    tag(turn("Grinder bean bed core", (grx, gry + 0.01, ez + 0.395), [(0.0, 0.042), (0.120, 0.078)], bean_cols[2], n=18), "Interior", False)
    for b_i in range(96):
        if b_i < 64:
            # Perimeter beans pressed right against the tapered hopper glass wall
            bh = rng_beans.uniform(0.012, 0.130)
            br = 0.048 + (bh / 0.135) * 0.044
        else:
            # Top surface mound of whole coffee beans seated flush on the bean bed
            br = rng_beans.uniform(0.008, 0.084)
            bh = 0.118 + (1.0 - br / 0.095) * 0.014 + rng_beans.uniform(-0.003, 0.003)
        ba = rng_beans.uniform(0, tau)
        b_obj = ball("Roasted coffee bean", (grx + br * cos(ba), gry + 0.01 + br * sin(ba), ez + 0.398 + bh), (0.0115, 0.0080, 0.0065), bean_cols[b_i % len(bean_cols)])
        b_obj.rotation_euler = (rng_beans.uniform(0, pi), rng_beans.uniform(0, pi), rng_beans.uniform(0, tau))
        tag(b_obj, "Interior", False)
    tag(turn("Grinder hopper lid", (grx, gry + 0.01, ez + 0.622), [(0.0, 0.126), (0.018, 0.126), (0.028, 0.112), (0.028, 0.024), (0.044, 0.020)], black_trim, n=24), "Interior", False)

    # 3. Realistic Bunn/Fetco commercial twin drip coffee brewer (back center counter, X = 0.25) with 2 real glass decanters!
    bx, by = 0.25, 2.82
    tbox("Brewer rear column", (bx, by + 0.11, ez + 0.29), (0.56, 0.24, 0.56), steel_mat, "Interior", False, 0.008)
    tbox("Brewer warmer deck", (bx, by - 0.12, ez + 0.028), (0.58, 0.30, 0.056), steel_mat, "Interior", False, 0.006)
    tbox("Brewer deck trim", (bx, by - 0.268, ez + 0.028), (0.58, 0.014, 0.048), black_trim, "Interior", False, 0.003)
    tbox("Brewer upper canopy", (bx, by - 0.10, ez + 0.495), (0.58, 0.34, 0.155), steel_mat, "Interior", False, 0.008)
    # Dark front control fascia with glowing '200°F' digital temp readout & green/amber brew switches
    tbox("Brewer control fascia", (bx, by - 0.272, ez + 0.50), (0.54, 0.016, 0.115), black_trim, "Interior", False, 0.004)
    tbox("Brewer temp display", (bx, by - 0.281, ez + 0.51), (0.12, 0.006, 0.044), "111815", "Interior", False, 0.002)
    text_label("Brewer temp text", "200F", (bx, by - 0.286, ez + 0.51), 0.024, mat("ff5e42", rough=0.2, glow=3.2), "Interior lettering", extrude=0.001)
    for sw_x, sw_col in ((-0.20, "52d672"), (-0.14, "ffb84d"), (0.14, "52d672"), (0.20, "ffb84d")):
        tbox("Brewer switch", (bx + sw_x, by - 0.282, ez + 0.505), (0.028, 0.012, 0.034), mat(sw_col, rough=0.22, glow=2.4), "Interior", False, 0.002)
    # Side red-handled commercial hot-water faucet on right side of brewer head
    tag(rod("Brewer water stem", (bx + 0.29, by - 0.14, ez + 0.46), (bx + 0.33, by - 0.14, ez + 0.46), 0.009, chrome_hw, 10), "Interior", False)
    tag(rod("Brewer water spout", (bx + 0.33, by - 0.14, ez + 0.46), (bx + 0.33, by - 0.14, ez + 0.40), 0.008, chrome_hw, 10), "Interior", False)
    tag(rod("Brewer red handle", (bx + 0.33, by - 0.14, ez + 0.47), (bx + 0.33, by - 0.18, ez + 0.51), 0.007, mat("c9332b", rough=0.25), 8), "Interior", False)
    # Twin slide-in ribbed black commercial brew baskets/funnels + dual black warmer hotplates + 2 REAL clear-glass decanters!
    for cx_off in (-0.145, 0.145):
        fx_b, fy_b = bx + cx_off, by - 0.14
        # Ribbed black commercial brew funnel hanging under spray head
        tag(turn("Brew funnel", (fx_b, fy_b, ez + 0.315), [(0.0, 0.022), (0.018, 0.068), (0.095, 0.082), (0.104, 0.088)], black_trim, n=20), "Interior", False)
        tbox("Brew funnel handle", (fx_b, fy_b - 0.115, ez + 0.375), (0.024, 0.075, 0.026), black_trim, "Interior", False, 0.005)
        # Warmer hotplate disc + full realistic glass decanter!
        tag(disc("Brewer hotplate", (fx_b, fy_b, ez + 0.058), 0.094, 0.008, black_trim, 22), "Interior", False)
        build_realistic_carafe(f"Reserve carafe {cx_off:+.2f}", (fx_b, fy_b, ez + 0.062), "Interior", scale=0.86, yaw=radians(-15 if cx_off < 0 else 15), show_markings=False)

    # 4. Realistic 3-tier angled glass-and-oak pastry display case with artisan baked goods (right front counter, X = 1.95)
    px, py = 1.95, 0.88
    pw, pd, ph = 1.08, 0.58, 0.68
    pastry_glass = glass_mat("Fresh Pot · pastry glass", alpha=0.10)
    tbox("Pastry case base", (px, py, ez + 0.02), (pw, pd, 0.04), OAK_TOP, "Interior", False, 0.006, finish="wood")
    tbox("Pastry case top", (px, py + 0.08, ez + ph), (pw, pd - 0.16, 0.04), OAK_TOP, "Interior", False, 0.006, finish="wood")
    for sx in (-pw / 2 + 0.025, pw / 2 - 0.025):
        tag(rod("Pastry front post", (px + sx, py - pd / 2 + 0.03, ez + 0.03), (px + sx, py - pd / 2 + 0.18, ez + ph), 0.020, WALNUT, 10), "Interior", False)
        tag(rod("Pastry back post", (px + sx, py + pd / 2 - 0.03, ez + 0.03), (px + sx, py + pd / 2 - 0.03, ez + ph), 0.020, WALNUT, 10), "Interior", False)
        # Angled trapezoidal side glass panes enclosing both sides cleanly
        side_verts = (
            (py - pd / 2 + 0.04, ez + 0.04),
            (py + pd / 2 - 0.03, ez + 0.04),
            (py + pd / 2 - 0.03, ez + ph - 0.02),
            (py - pd / 2 + 0.18, ez + ph - 0.02),
        )
        prism_wall("Pastry glass side", side_verts, px + sx, 0.008, pastry_glass, "Glass", False, axis="X")
    # Crystal-clear slanted front glass + rear sliding doors with tiny chrome finger pulls
    g_front = box("Pastry glass front", (px, py - pd / 2 + 0.105, ez + ph / 2), (pw - 0.06, 0.008, ph), pastry_glass, bevel=0)
    g_front.rotation_euler.x = -0.22
    tag(g_front, "Glass", False)
    for d_off, dy_off in ((-0.25, -0.012), (0.25, 0.004)):
        tag(box("Pastry rear door", (px + d_off, py + pd / 2 - 0.035 + dy_off, ez + ph / 2), (pw / 2 - 0.03, 0.008, ph - 0.04), pastry_glass, bevel=0), "Glass", False)
        tag(tbox("Pastry door pull", (px + d_off + (-0.18 if d_off > 0 else 0.18), py + pd / 2 - 0.026 + dy_off, ez + ph * 0.48), (0.012, 0.010, 0.055), chrome_hw, "Interior", False, 0.002), "Interior", False)

    # Glass shelves with chrome bracket pins, parchment-lined platters, and realistic artisan baked goods!
    parchment = mat("f5efe2", rough=0.65)
    plate_white = mat("f7f3eb", rough=0.16)
    croissant_gold = mat("d48836", rough=0.38)
    croissant_dark = mat("b86b24", rough=0.34)
    icing_white = mat("faf6ee", rough=0.20)
    blueberry_mat = mat("2c2745", rough=0.28)
    for tier, tz_off in ((0, 0.045), (1, 0.255), (2, 0.465)):
        if tier > 0:
            sh = box("Pastry glass shelf", (px, py + 0.05, ez + tz_off), (pw - 0.07, pd - 0.16, 0.008), pastry_glass, bevel=0)
            tag(sh, "Glass", False)
            for sx_b in (-pw / 2 + 0.045, pw / 2 - 0.045):
                for sy_b in (-0.10, 0.14):
                    tag(disc("Shelf chrome pin", (px + sx_b, py + 0.05 + sy_b, ez + tz_off - 0.008), 0.010, 0.014, chrome_hw, 10), "Interior", False)
        # Serving board/tray + white parchment liner per tier
        tray_w, tray_d = pw - 0.18, pd - 0.24
        tbox("Pastry tray", (px, py + 0.05, ez + tz_off + 0.010), (tray_w, tray_d, 0.010), "36383a" if tier == 2 else plate_white, "Interior", False, 0.004)
        tbox("Pastry parchment", (px, py + 0.05, ez + tz_off + 0.016), (tray_w - 0.04, tray_d - 0.04, 0.003), parchment, "Interior", False, 0.001)
        # Tiny brass label card holder neatly tucked to the left front edge (clear of leftmost pastry)
        tbox("Pastry price stand", (px - 0.44, py - 0.10 + tier * 0.035, ez + tz_off + 0.014), (0.064, 0.014, 0.010), brass_hw, "Interior", False, 0.002)
        pcard = tbox("Pastry price card", (px - 0.44, py - 0.10 + tier * 0.035, ez + tz_off + 0.032), (0.058, 0.004, 0.034), CREAM, "Interior", False, 0.001)
        pcard.rotation_euler.x = -0.20

        for j in range(4):
            item_x = px - 0.30 + j * 0.21
            item_y = py + 0.05
            base_z = ez + tz_off + 0.018
            if tier == 2:
                # Realistic continuous sculpted laminated French butter croissants!
                yaw_c = radians((-12, 16, -8, 14)[j])
                sc_c = (1.02, 0.97, 1.00, 0.98)[j]
                c_mat = croissant_crust_mat(f"Fresh Pot · baked croissant {j % 2}", warmth=(-0.03 if j % 2 else 0.03))
                build_realistic_croissant(f"Butter croissant {j}", (item_x, item_y, base_z), yaw_c, "Interior", scale=sc_c, seed=j + 1, mat_crust=c_mat)
            elif tier == 1:
                if j < 2:
                    # Fluted blueberry muffins studded with berries
                    tag(turn("Muffin liner", (item_x, item_y, base_z), [(0.0, 0.036), (0.048, 0.048)], mat("e8dcc4", rough=0.72), n=16), "Interior", False)
                    tag(ball("Muffin dome", (item_x, item_y, base_z + 0.052), (0.056, 0.056, 0.036), mat("c98542", rough=0.58)), "Interior", False)
                    for b_k in range(6):
                        ba = b_k * tau / 6 + j * 0.5
                        br = 0.026 + (b_k % 2) * 0.015
                        bz = base_z + 0.072 + (0.010 if b_k % 2 == 0 else -0.002)
                        tag(ball("Muffin blueberry", (item_x + br * cos(ba), item_y + br * sin(ba), bz), (0.009, 0.009, 0.007), blueberry_mat), "Interior", False)
                else:
                    # Spiraled glazed cinnamon rolls with glossy cream-cheese icing crown & side drips!
                    tag(turn("Cinnamon roll base", (item_x, item_y, base_z), [(0.0, 0.050), (0.044, 0.054), (0.054, 0.048)], mat("c98a4a", rough=0.45), n=22), "Interior", False)
                    tag(turn("Cinnamon icing cap", (item_x, item_y, base_z + 0.046), [(0.0, 0.052), (0.012, 0.048), (0.018, 0.032)], icing_white, n=22), "Interior", False)
                    # Cinnamon sugar swirl peeking over top + 4 glossy icing drips down the front/sides
                    swirl_pts = []
                    for s_i in range(10):
                        th_s = s_i * 0.85
                        rs = 0.005 + s_i * 0.0040
                        swirl_pts.append((item_x + rs * cos(th_s), item_y + rs * sin(th_s), base_z + 0.064))
                    smooth_tube("Cinnamon swirl", swirl_pts, 0.0038, mat("6b3818", rough=0.35), "Interior", res_u=12, bevel_res=3)
                    for dr_i in range(5):
                        da = -2.2 + dr_i * 0.55
                        dx_d, dy_d = 0.053 * cos(da), 0.053 * sin(da)
                        drip_h = 0.024 + (dr_i % 2) * 0.012
                        smooth_tube("Cinnamon icing drip", [(item_x + dx_d * 0.85, item_y + dy_d * 0.85, base_z + 0.056), (item_x + dx_d, item_y + dy_d, base_z + 0.048), (item_x + dx_d, item_y + dy_d, base_z + 0.048 - drip_h)], 0.0065, icing_white, "Interior", res_u=6, bevel_res=3)
            else:
                if j == 0:
                    # Triangular berry scone with vanilla glaze streaks
                    sc_verts = ((-0.058, -0.044), (0.058, -0.044), (0.0, 0.058))
                    r0_s = tuple((item_x + vx, item_y + vy, base_z) for vx, vy in sc_verts)
                    r1_s = tuple((item_x + vx * 0.86, item_y + vy * 0.86, base_z + 0.042) for vx, vy in sc_verts)
                    tag(profile("Berry scone", (0, 0, 0), (r0_s, r1_s), mat("d6a262", rough=0.55), bevel=0.008), "Interior", False)
                    for g_k in (-0.020, 0.0, 0.020):
                        smooth_tube("Scone glaze", [(item_x - 0.032, item_y + g_k, base_z + 0.043), (item_x + 0.032, item_y + g_k + 0.010, base_z + 0.043)], 0.004, icing_white, "Interior", res_u=6, bevel_res=3)
                elif j in (1, 2):
                    # Layered lemon bars: shortbread crust + sunny lemon curd + powdered sugar dusting
                    tbox("Lemon bar crust", (item_x, item_y, base_z + 0.008), (0.105, 0.105, 0.016), "cfa062", "Interior", False, 0.003)
                    tbox("Lemon bar curd", (item_x, item_y, base_z + 0.025), (0.103, 0.103, 0.020), "f4d65b", "Interior", False, 0.003)
                    tbox("Lemon bar sugar", (item_x, item_y, base_z + 0.037), (0.098, 0.098, 0.005), icing_white, "Interior", False, 0.002)
                else:
                    # Rich fudge brownie topped with toasted walnut halves
                    tbox("Fudge brownie", (item_x, item_y, base_z + 0.021), (0.105, 0.105, 0.042), mat("5c2c16", rough=0.68), "Interior", False, 0.005)
                    for wx_n, wy_n in ((-0.024, -0.020), (0.022, 0.018), (-0.018, 0.024)):
                        tag(ball("Brownie walnut", (item_x + wx_n, item_y + wy_n, base_z + 0.044), (0.014, 0.010, 0.007), "8f6038"), "Interior", False)

    # 5. Back wall floating cedar shelves with gusseted tin-tie coffee bags, clear bean jars & articulated plants
    for sx0, sx1, sz in ((-2.85, -1.32, 2.02), (-0.98, 0.92, 2.06), (-0.98, 0.92, 1.54)):
        tbox("Back wall shelf", ((sx0 + sx1) / 2, IY1 - 0.14, sz), (sx1 - sx0, 0.26, 0.055), CEDAR_DARK, "Interior", False, 0.006, finish="wood")
    # Gusseted stand-up roasted coffee bags with folded tin-tie top crimp & origin label stripes
    roast_stripes = (FOREST, "b8553b", "c79238", FOREST, "527285", "b8553b")
    for i, bx_pos in enumerate((-2.25, -1.92, -1.59, -0.68, -0.36, -0.04)):
        sz_b = 2.048 if bx_pos < -1.1 else 2.088
        by_b = IY1 - 0.14
        # Tapered stand-up gusseted pouch profile (wider base, pinched folded top)
        bag_r0 = ((bx_pos - 0.082, by_b - 0.052, sz_b), (bx_pos + 0.082, by_b - 0.052, sz_b), (bx_pos + 0.082, by_b + 0.052, sz_b), (bx_pos - 0.082, by_b + 0.052, sz_b))
        bag_r1 = ((bx_pos - 0.078, by_b - 0.044, sz_b + 0.19), (bx_pos + 0.078, by_b - 0.044, sz_b + 0.19), (bx_pos + 0.078, by_b + 0.044, sz_b + 0.19), (bx_pos - 0.078, by_b + 0.044, sz_b + 0.19))
        bag_r2 = ((bx_pos - 0.074, by_b - 0.014, sz_b + 0.25), (bx_pos + 0.074, by_b - 0.014, sz_b + 0.25), (bx_pos + 0.074, by_b + 0.014, sz_b + 0.25), (bx_pos - 0.074, by_b + 0.014, sz_b + 0.25))
        tag(profile("Gusseted coffee bag", (0, 0, 0), (bag_r0, bag_r1, bag_r2), BAG_KRAFT[i % len(BAG_KRAFT)], bevel=0.008), "Interior", False)
        # Folded top flap + tin-tie metal closure strip
        tbox("Coffee bag fold", (bx_pos, by_b - 0.010, sz_b + 0.242), (0.152, 0.024, 0.032), BAG_KRAFT[i % len(BAG_KRAFT)], "Interior", False, 0.003)
        tbox("Coffee bag tin tie", (bx_pos, by_b - 0.023, sz_b + 0.236), (0.158, 0.006, 0.010), black_trim, "Interior", False, 0.001)
        # Printed cream label + colored roast-origin band + tiny coffee degassing valve dot
        tbox("Coffee bag label", (bx_pos, by_b - 0.048, sz_b + 0.115), (0.112, 0.006, 0.112), CREAM, "Interior", False, 0.001)
        tbox("Coffee bag stripe", (bx_pos, by_b - 0.052, sz_b + 0.088), (0.112, 0.003, 0.026), roast_stripes[i % len(roast_stripes)], "Interior", False, 0.001)
        tbox("Coffee bag title bar", (bx_pos, by_b - 0.052, sz_b + 0.132), (0.078, 0.003, 0.016), DARK_IRON, "Interior", False, 0.001)

    # Crystal-clear glass apothecary coffee-bean jars filled with roasted beans + gasket + oak knob lid
    jar_glass = glass_mat("Fresh Pot · carafe glass", alpha=0.14)
    for j_idx, (jx, jy, jz) in enumerate(((0.28, IY1 - 0.14, 1.57), (0.54, IY1 - 0.14, 1.57), (0.80, 2.86, ez), (1.00, 2.86, ez))):
        tag(turn("Apothecary jar glass", (jx, jy, jz), [(0.0, 0.064), (0.012, 0.068), (0.175, 0.068), (0.192, 0.058), (0.206, 0.064)], jar_glass, n=22), "Interior", False)
        # Roasted bean fill inside clear glass jar
        fill_h = 0.145 if j_idx % 2 == 0 else 0.125
        tag(turn("Jar bean core", (jx, jy, jz + 0.008), [(0.0, 0.056), (fill_h, 0.056)], bean_cols[j_idx % 2], n=18), "Interior", False)
        for jb in range(14):
            ja = jb * tau / 14 + j_idx * 0.4
            jr = 0.020 + (jb % 3) * 0.016
            tag(ball("Jar top bean", (jx + jr * cos(ja), jy + jr * sin(ja), jz + fill_h + 0.010), (0.011, 0.008, 0.006), bean_cols[(jb + j_idx) % len(bean_cols)]), "Interior", False)
        # Silicone seal gasket + turned blonde-oak lid with knob
        tag(disc("Jar gasket", (jx, jy, jz + 0.198), 0.059, 0.010, CREAM, 20), "Interior", False)
        tag(turn("Jar oak lid", (jx, jy, jz + 0.204), [(0.0, 0.066), (0.022, 0.066), (0.026, 0.058)], OAK_TOP, n=22), "Interior", False)
        tag(ball("Jar lid knob", (jx, jy, jz + 0.238), (0.015, 0.015, 0.012), OAK_TOP), "Interior", False)

    # Articulated potted shelf plants with rimmed terracotta pots, dark soil, slender stems & continuous trailing pothos vine
    for p_idx, (px_p, pz_p, has_vine) in enumerate(((-2.62, 2.05, False), (0.60, 2.09, True))):
        py_p = IY1 - 0.14
        tag(turn("Shelf plant pot", (px_p, py_p, pz_p), [(0.0, 0.060), (0.125, 0.084), (0.130, 0.092), (0.155, 0.094), (0.155, 0.082), (0.135, 0.080)], "b86442", n=20), "Interior", False)
        tag(disc("Shelf pot soil", (px_p, py_p, pz_p + 0.138), 0.080, 0.012, "422c1d", 16), "Interior", False)
        for k in range(11):
            ang = k * tau / 11 + p_idx * 0.4
            rad = 0.095 if k % 2 == 0 else 0.062
            dz_l = 0.200 if k % 2 == 0 else 0.255
            lx_p, ly_p, lz_p = px_p + rad * cos(ang), py_p + rad * sin(ang), pz_p + dz_l
            tag(rod("Plant stem", (px_p, py_p, pz_p + 0.135), (lx_p, ly_p, lz_p), 0.004, FERN_GREEN[2], 6), "Interior", False)
            lf = ball("Shelf plant leaf", (lx_p, ly_p, lz_p), (0.056, 0.026, 0.009), FERN_GREEN[k % len(FERN_GREEN)])
            lf.rotation_euler = (0.48 * sin(ang), -0.48 * cos(ang), ang)
            tag(lf, "Interior", False)
        if has_vine:
            # Continuous smooth trailing pothos vine stem with spaced heart-shaped leaves
            vine_pts = [
                (px_p + 0.03, py_p - 0.05, pz_p + 0.155),
                (px_p + 0.06, py_p - 0.11, pz_p + 0.120),
                (px_p + 0.08, py_p - 0.14, pz_p + 0.020),
                (px_p + 0.05, py_p - 0.15, pz_p - 0.110),
                (px_p + 0.09, py_p - 0.16, pz_p - 0.240),
                (px_p + 0.06, py_p - 0.16, pz_p - 0.350),
            ]
            smooth_tube("Shelf pothos stem", vine_pts, 0.004, FERN_GREEN[2], "Interior", res_u=12, bevel_res=3)
            for v_i, (vx, vy, vz) in enumerate(vine_pts[1:]):
                side_v = 1 if v_i % 2 == 0 else -1
                vl = ball("Shelf vine leaf", (vx + side_v * 0.022, vy - 0.008, vz), (0.036, 0.010, 0.026), FERN_GREEN[v_i % len(FERN_GREEN)])
                vl.rotation_euler = (0.25, side_v * 0.35, v_i * 0.4)
                tag(vl, "Interior", False)

    # 6. Carved wooden 'FRESH POT COFFEE' menu board with real legible café menu items & prices (X = 2.15, Z = 2.06)
    mx, my, mz = 2.15, IY1 - 0.04, 2.06
    tbox("Menu frame", (mx, my, mz), (1.38, 0.06, 1.08), WALNUT, "Interior", False, 0.01)
    tbox("Menu panel", (mx, my - 0.025, mz), (1.24, 0.03, 0.94), "8a5d38", "Interior", False, 0.006, finish="wood")
    text_label("Menu header", "FRESH POT\nCOFFEE", (mx, my - 0.046, mz + 0.255), 0.125, CREAM, "Interior lettering", extrude=0.006)
    tbox("Menu brass rule", (mx, my - 0.044, mz + 0.095), (1.04, 0.008, 0.012), brass_hw, "Interior", False, 0.002)
    menu_items = [
        ("FRESH POT DRIP", "$3.00"),
        ("ESPRESSO", "$3.50"),
        ("POUR OVER", "$4.50"),
        ("OAT LATTE", "$5.25"),
        ("PASTRIES", "$4.00"),
    ]
    for row_i, (item_txt, price_txt) in enumerate(menu_items):
        ry = mz + 0.015 - row_i * 0.095
        text_label(f"Menu item {row_i}", item_txt, (mx - 0.52, my - 0.045, ry), 0.062, CREAM, "Interior lettering", align="LEFT", extrude=0.004)
        text_label(f"Menu price {row_i}", price_txt, (mx + 0.52, my - 0.045, ry), 0.062, "f2d9a8", "Interior lettering", align="RIGHT", extrude=0.004)

    # 7. Left Return Barista Prep Station: Glass French Press, Twin Milk Frothing Pitchers, Knock Box & Calibrated Tamper
    # A. Realistic clear-glass Bodum-style French press with chrome cage, black handle, coffee & plunger rod
    fpx, fpy = -3.02, 2.08
    tag(turn("French press glass", (fpx, fpy, ez + 0.006), [(0.0, 0.052), (0.185, 0.052)], jar_glass, n=24), "Interior", False)
    tag(turn("French press coffee", (fpx, fpy, ez + 0.010), [(0.0, 0.048), (0.125, 0.048)], mat(COFFEE_DARK, rough=0.12), n=24), "Interior", False)
    tag(disc("French press crema", (fpx, fpy, ez + 0.137), 0.047, 0.006, mat(COFFEE_FOAM, rough=0.32), 20), "Interior", False)
    # Chrome cage base ring, top collar, and 4 vertical bars
    tag(turn("French press base", (fpx, fpy, ez), [(0.0, 0.058), (0.018, 0.056)], chrome_hw, n=24), "Interior", False)
    tag(turn("French press top band", (fpx, fpy, ez + 0.165), [(0.0, 0.056), (0.014, 0.056)], chrome_hw, n=24), "Interior", False)
    for k_c in range(4):
        ca = k_c * pi / 2 + pi / 4
        tag(rod("French press cage bar", (fpx + 0.055 * cos(ca), fpy + 0.055 * sin(ca), ez + 0.014), (fpx + 0.055 * cos(ca), fpy + 0.055 * sin(ca), ez + 0.174), 0.004, chrome_hw, 8), "Interior", False)
    tag(turn("French press lid", (fpx, fpy, ez + 0.186), [(0.0, 0.056), (0.018, 0.042), (0.028, 0.016)], chrome_hw, n=24), "Interior", False)
    tag(rod("French press plunger rod", (fpx, fpy, ez + 0.210), (fpx, fpy, ez + 0.258), 0.0045, chrome_hw, 8), "Interior", False)
    tag(ball("French press knob", (fpx, fpy, ez + 0.264), (0.016, 0.016, 0.013), black_trim), "Interior", False)
    smooth_tube("French press handle", [(fpx + 0.054, fpy, ez + 0.170), (fpx + 0.094, fpy, ez + 0.164), (fpx + 0.096, fpy, ez + 0.055), (fpx + 0.054, fpy, ez + 0.046)], 0.008, black_trim, "Interior", res_u=10, bevel_res=3)

    # B. Two tapered stainless milk frothing pitchers (20oz & 12oz) with pinched spouts & curved strap handles
    for mpx, mpy, msc, myaw in ((-2.84, 1.76, 1.0, radians(35)), (-3.04, 1.56, 0.80, radians(-20))):
        cs_m, sn_m = cos(myaw), sin(myaw)
        def mp(lx, ly, lz):
            return (mpx + (lx * cs_m - ly * sn_m) * msc, mpy + (lx * sn_m + ly * cs_m) * msc, ez + lz * msc)
        tag(turn("Milk pitcher body", (mpx, mpy, ez), [(0.0, 0.048 * msc), (0.012 * msc, 0.052 * msc), (0.125 * msc, 0.040 * msc), (0.135 * msc, 0.042 * msc), (0.132 * msc, 0.037 * msc), (0.018 * msc, 0.044 * msc)], chrome_hw, n=24), "Interior", False)
        smooth_tube("Milk pitcher spout", [mp(-0.039, 0.0, 0.128), mp(-0.054, 0.0, 0.138)], 0.006 * msc, chrome_hw, "Interior", res_u=5, bevel_res=3)
        smooth_tube("Milk pitcher handle", [mp(0.039, 0.0, 0.122), mp(0.072, 0.0, 0.118), mp(0.076, 0.0, 0.048), mp(0.048, 0.0, 0.022)], 0.0055 * msc, chrome_hw, "Interior", res_u=10, bevel_res=3)

    # C. Walnut espresso knock box with rubber-sleeved knock bar + calibrated brass/walnut tamper on matte-black tamping mat
    kbx, kby = -2.84, 2.34
    tbox("Knock box base", (kbx, kby, ez + 0.010), (0.18, 0.19, 0.020), WALNUT, "Interior", False, 0.004, finish="wood")
    for sy_k in (-0.085, 0.085):
        tbox("Knock box wall Y", (kbx, kby + sy_k, ez + 0.062), (0.18, 0.018, 0.115), WALNUT, "Interior", False, 0.004, finish="wood")
    for sx_k in (-0.082, 0.082):
        tbox("Knock box wall X", (kbx + sx_k, kby, ez + 0.062), (0.018, 0.18, 0.115), WALNUT, "Interior", False, 0.004, finish="wood")
    tag(rod("Knock box bar", (kbx - 0.082, kby, ez + 0.095), (kbx + 0.082, kby, ez + 0.095), 0.014, black_trim, 12), "Interior", False)
    # Silicone corner tamping mat + calibrated brass/walnut espresso tamper
    tmx, tmy = -2.86, 1.38
    tbox("Tamping mat", (tmx, tmy, ez + 0.005), (0.20, 0.15, 0.010), black_trim, "Interior", False, 0.003)
    tag(turn("Tamper steel base", (tmx - 0.03, tmy, ez + 0.010), [(0.0, 0.029), (0.016, 0.029), (0.022, 0.018)], chrome_hw, n=22), "Interior", False)
    tag(turn("Tamper walnut handle", (tmx - 0.03, tmy, ez + 0.030), [(0.0, 0.016), (0.024, 0.012), (0.056, 0.022), (0.070, 0.016), (0.074, 0.004)], WALNUT, n=22), "Interior", False)
    tag(turn("Tamper brass ring", (tmx - 0.03, tmy, ez + 0.026), [(0.0, 0.018), (0.008, 0.018)], brass_hw, n=20), "Interior", False)


# ---------------------------------------------------------------------------
# 3. STUDIO BACKDROP, DAYLIGHT & REVIEW CAMERAS
# ---------------------------------------------------------------------------
def build_studio():
    group("Studio")
    # Meadow ground plane + limestone apron for standalone review renders
    g = box("Studio meadow", (0, 0, -0.24), (48, 48, 0.12), "6c943e", bevel=0)
    ap = box("Studio apron", (0, -4.60, -0.19), (8.20, 3.00, 0.06), "b3aca1", bevel=0.01)
    wp = box("Studio path", (DOOR_CX, -8.10, -0.19), (1.85, 4.00, 0.06), "aba499", bevel=0.01)

    # Shared village daylight (sun direction [-60, 100, 50] Y-up => Blender [-60, -50, 100])
    sun_data = bpy.data.lights.new("Village Sun", type="SUN")
    sun_data.energy = 2.2
    sun_data.color = (1.0, 0.94, 0.84)
    sun_data.angle = radians(8.0)
    sun = put("Village Sun", (0, 0, 12), sun_data)
    sun.rotation_euler = Vector((-60, -50, 100)).to_track_quat("Z", "Y").to_euler()

    scene = bpy.context.scene
    scene.world = bpy.data.worlds.new("Village Daylight")
    scene.world.use_nodes = True
    bg = scene.world.node_tree.nodes.get("Background")
    bg.inputs["Color"].default_value = (0.80, 0.87, 1.0, 1.0)
    bg.inputs["Strength"].default_value = 1.0

    scene.view_settings.view_transform = "AgX"
    scene.view_settings.look = "AgX - Medium High Contrast"
    scene.view_settings.exposure = 0.15

    # Warm B1 interior sunlight from skylight + warm glowing brass pendant lights (Studio-only, stripped on village install)
    sky_ld = bpy.data.lights.new("Studio Skylight Sun", type="AREA")
    sky_ld.shape = "RECTANGLE"
    sky_ld.size = 2.6
    sky_ld.size_y = 1.3
    sky_ld.energy = 260.0
    sky_ld.color = (1.0, 0.95, 0.84)
    sky_obj = put("Studio Skylight Sun", (0.0, 1.25, 3.95), sky_ld)
    sky_obj.rotation_euler = (radians(-22), 0, 0)

    for px in (-1.95, -0.05, 1.85):
        pd = bpy.data.lights.new("Studio Pendant Glow", type="POINT")
        pd.energy = 55.0
        pd.color = (1.0, 0.87, 0.66)
        pd.shadow_soft_size = 0.28
        put("Studio Pendant Glow", (px, 0.82, 2.24), pd)

    # Soft front-window bounce fill so walnut cabinets & sage tiles stay warm and readable
    win_ld = bpy.data.lights.new("Studio Window Fill", type="AREA")
    win_ld.shape = "RECTANGLE"
    win_ld.size = 4.2
    win_ld.size_y = 1.4
    win_ld.energy = 110.0
    win_ld.color = (0.96, 0.94, 0.90)
    win_obj = put("Studio Window Fill", (0.0, -1.65, 1.70), win_ld)
    win_obj.rotation_euler = (radians(80), 0, 0)


def render_previews():
    scene = bpy.context.scene
    scene.render.engine = "CYCLES"
    scene.cycles.device = "CPU"
    scene.cycles.samples = 24 if DRAFT else 56
    scene.cycles.use_denoising = True
    scene.cycles.denoiser = "OPENIMAGEDENOISE"
    scene.render.resolution_x = 960 if DRAFT else 1280
    scene.render.resolution_y = 540 if DRAFT else 720
    scene.render.resolution_percentage = 100

    cam_data = bpy.data.cameras.new("PreviewCam")
    cam = put("PreviewCam", (0, 0, 0), cam_data)
    scene.camera = cam

    cameras = {
        "street": ((4.8, -11.4, 2.75), (-0.2, -1.0, 2.15), 34),
        "approach": ((-0.55, -8.35, 1.65), (-0.30, -1.50, 1.85), 30),
        "rear": ((-6.2, 9.6, 3.35), (0.0, 0.2, 2.15), 32),
        "overview": ((8.8, -9.8, 7.60), (0.0, -0.6, 1.80), 34),
        "interior": ((-0.25, -2.10, 1.55), (0.05, 1.55, 1.82), 20),
        "detail": ((-0.22, -0.32, 1.46), (-0.06, 0.88, 1.05), 36),
        "backbar": ((-1.35, 1.38, 1.46), (-1.45, 2.78, 1.24), 28),
        "pastry": ((1.15, -0.25, 1.44), (1.92, 0.90, 1.26), 34),
        "croissant": ((1.52, 0.36, 1.56), (1.82, 0.93, 1.43), 55),
    }

    PREVIEW_DIR.mkdir(parents=True, exist_ok=True)
    for name in VIEWS:
        pos, target, lens = cameras[name]
        cam.location = Vector(pos)
        cam.rotation_euler = (Vector(target) - cam.location).to_track_quat("-Z", "Y").to_euler()
        cam_data.lens = lens
        scene.render.filepath = str(PREVIEW_DIR / f"{name}.png")
        bpy.ops.render.render(write_still=True)
        print(f"RENDERED {name}.png", flush=True)


# ---------------------------------------------------------------------------
# Main build
# ---------------------------------------------------------------------------
build_shell_and_exterior()
build_interior()
build_studio()

OUT_BLEND.parent.mkdir(parents=True, exist_ok=True)
bpy.ops.file.pack_all()
bpy.ops.wm.save_as_mainfile(filepath=str(OUT_BLEND), compress=True)
print(f"SAVED {OUT_BLEND} objects={len(bpy.data.objects)}", flush=True)

if VIEWS:
    render_previews()
