"""Place Fresh Pot Coffee onto its village plot and install it into terraced-village-daylight.blend.

Usage:
    blender -b --factory-startup --python-exit-code 1 \
      -P assets/models/fresh-pot-coffee/source/install.py -- \
      <decoded-world.glb> <fresh-pot-coffee.blend> <output-master.blend>
"""

import itertools
import sys
from math import ceil, radians
from pathlib import Path
from tempfile import TemporaryDirectory

import bpy
from mathutils import Vector
from mathutils.bvhtree import BVHTree

args = sys.argv[sys.argv.index("--") + 1 :]
if len(args) != 3:
    raise SystemExit(
        "Usage: install.py -- <decoded-world.glb> <coffee.blend> <output-master.blend>"
    )

world_glb, shop_blend, output_blend = (Path(a).resolve() for a in args)

ROOT = Path(__file__).resolve().parents[4]
sys.path.insert(0, str(ROOT / "assets/models/explore-studies/source"))
sys.path.insert(0, str(ROOT / "tools/about/village/daylight"))
sys.dont_write_bytecode = True

from common import DAY, PAINTED_SCENERY
from plots import PLOTS

PLOT = PLOTS["coffee"]
TITLE = "Fresh Pot Coffee"


def sample_terrain_trees(glb_path):
    """Import Daylight ground meshes from decoded world.glb to sample exact ground elevation."""
    bpy.ops.wm.read_factory_settings(use_empty=True)
    bpy.ops.import_scene.gltf(filepath=str(glb_path))
    trees = []
    for obj in bpy.context.scene.objects:
        if obj.type == "MESH" and obj.name.startswith("Daylight ground"):
            trees.append(
                BVHTree.FromPolygons(
                    [obj.matrix_world @ v.co for v in obj.data.vertices],
                    [tuple(f.vertices) for f in obj.data.polygons],
                    all_triangles=True,
                )
            )
    if not trees:
        raise RuntimeError("No Daylight ground meshes found in " + str(glb_path))
    return trees


def make_ground_fn(trees):
    def ground(x, z):
        for tree in trees:
            hit, _, _, _ = tree.ray_cast((x, -z, 20), (0, 0, -1))
            if hit is not None:
                return hit.z
        raise ValueError(f"Point outside terrain: {(x, z)}")

    return ground


def point(plot, right, forward, h):
    x, z = plot.point(right, forward)
    return Vector((x, -z, h))


def build_site_library(ground, library_path):
    """Assemble the complete Fresh Pot Coffee site (building + plinth + terrace apron + limestone walk)."""
    bpy.ops.wm.read_factory_settings(use_empty=True)
    import importlib
    import studio

    importlib.reload(studio)
    from studio import box, group, profile, put

    with bpy.data.libraries.load(str(shop_blend)) as (src, dst):
        dst.collections = [
            name for name in src.collections if not name.startswith("Studio")
        ]

    site = group(TITLE)
    for c in dst.collections:
        site.children.link(c)

    # Shift the shop +0.725 in local Y so the covered footprint (PORCH_Y=-4.85..Y_BACK=+3.40)
    # is centered on Y=0 (Y in [-4.125, +4.125], matching plot.depth = 8.25).
    pivot = put("Fresh Pot Coffee • floor", (0, 0, 0), None)
    offset_group = put("Fresh Pot Coffee • center", (0, 0.725, 0), None)
    offset_group.parent = pivot
    for obj in list(site.all_objects):
        if obj in (pivot, offset_group) or obj.parent:
            continue
        obj.parent = offset_group

    half = PLOT.depth / 2  # 4.125
    apron_d = PLOT.apron   # 1.55 (front terrace extends to Y = -5.675)
    apron_z = -0.155       # Exterior sidewalk/apron top relative to interior floor Z = 0.00

    # Ensure exterior apron top clears the highest ground corner across the full building + apron
    max_ground = max(
        ground(*PLOT.point(x, z))
        for x in (-PLOT.width / 2 - 0.2, 0, PLOT.width / 2 + 0.2)
        for z in (-half - 0.2, 0, half, half + apron_d + 0.2)
    )
    apron_level = max_ground + 0.095
    level = apron_level - apron_z  # Interior floor elevation in world space

    # Deep level stone foundation under main cabin + continuous limestone terrace under porch,
    # A-frame, vintage bicycle, planters, and front entry steps (zero floating on meadow slopes).
    cabin_y0, cabin_y1 = -2.675, 4.125
    terrace_y0, terrace_y1 = -half - apron_d, cabin_y0  # [-5.675, -2.675] -> 3.00 m deep
    for name, pos, dims, color in [
        (
            "Stone foundation",
            (0, (cabin_y0 + cabin_y1) * 0.5, apron_z - 0.36),
            (PLOT.width + 0.28, (cabin_y1 - cabin_y0) + 0.28, 0.72),
            "87746a",
        ),
        (
            "Limestone edging",
            (0, (cabin_y0 + cabin_y1) * 0.5, apron_z - 0.045),
            (PLOT.width + 0.38, (cabin_y1 - cabin_y0) + 0.36, 0.11),
            "d3b994",
        ),
        (
            "Terrace foundation",
            (0, (terrace_y0 + terrace_y1) * 0.5, apron_z - 0.375),
            (PLOT.width + 0.38, (terrace_y1 - terrace_y0) + 0.04, 0.71),
            "87746a",
        ),
    ]:
        ob = box(name, pos, dims, color, 0.016)
        ob.parent = pivot
        ob["batch"] = "Foundation"
        ob["walkable"] = True

    # Paved warm sunlit limestone flagstones across the 3.00 m front terrace (3 rows x 10 flags)
    cols = 10
    rows = 3
    pitch = (PLOT.width + 0.34) / cols
    row_d = (terrace_y1 - terrace_y0) / rows
    for r in range(rows):
        ry = terrace_y1 - (r + 0.5) * row_d
        for i in range(cols):
            ob = box(
                "Apron paving",
                ((i - (cols - 1) * 0.5) * pitch, ry, apron_z - 0.012),
                (pitch - 0.014, row_d - 0.014, 0.024),
                ("e8d2a8", "efe0be", "dfc79d")[(i + r) % 3],
                0.007,
            )
            ob.parent = pivot
            ob["batch"] = "Foundation"
            ob["walkable"] = True

    pivot.location = point(PLOT, 0, 0, level)
    pivot.rotation_euler.z = radians(PLOT.yaw)

    # Curved 3-course beveled matte limestone walk matching Noms Lane (1.82 m wide,
    # stone-paths.py palette on a continuous #8f9085 grout bed and masonry footing).
    route = list(PLOT.walk(64))
    length = sum((Vector(a) - Vector(b)).length for a, b in itertools.pairwise(route))
    count = max(10, ceil(length / 0.56))
    route = [Vector(p) for p in PLOT.walk(count)]
    # Noms Lane top limestone surface at (-50.8, 42.3) is -0.233 m; tuck 6 mm at t=0
    # under its west edge for a flush, zero-z-fighting junction, then follow the gentle
    # meadow terrain smoothly out to the coffee shop terrace apron.
    start_level = -0.239
    end_level = apron_level - 0.002
    course_sections = []
    bed_sections = []
    for i, p in enumerate(route):
        t = i / count
        dx, dz = (route[min(i + 1, count)] - route[max(0, i - 1)]).normalized()
        # Smoothly blend from Noms Lane start height -> terrain-following (+0.16 m) -> terrace height
        start_blend = max(0.0, 1.0 - (p - route[0]).length / 3.0)
        start_blend = start_blend * start_blend * (3.0 - 2.0 * start_blend)
        end_blend = max(0.0, 1.0 - (route[-1] - p).length / 4.2)
        end_blend = end_blend * end_blend * (3.0 - 2.0 * end_blend)
        course_row = []
        for s in (-0.91, -0.31, 0.31, 0.91):
            x, z = p + Vector((dz, -dx)) * s
            h_nat = ground(x, z) + 0.165
            h = h_nat + (start_level - h_nat) * start_blend + (end_level - h_nat) * end_blend
            course_row.append(Vector((x, -z, h)))
        bed_row = []
        for s in (-0.95, 0.95):
            x, z = p + Vector((dz, -dx)) * s
            h_nat = ground(x, z) + 0.165
            h = h_nat + (start_level - h_nat) * start_blend + (end_level - h_nat) * end_blend
            bed_row.append(Vector((x, -z, h)))
        course_sections.append(course_row)
        bed_sections.append(bed_row)

    slab_palette = ("dbc49e", "d2ba93", "ead4ae", "d6bd9a", "e3cda4")
    for i, (a, b) in enumerate(itertools.pairwise(course_sections)):
        for j in range(3):
            corners = (a[j], b[j], b[j + 1], a[j + 1])
            middle = sum(corners, Vector()) * 0.25
            rings = tuple(
                tuple(tuple(p.lerp(middle, 0.016) + Vector((0, 0, h))) for p in corners)
                for h in (-0.055, 0)
            )
            stone = profile(
                "Limestone walk",
                (0, 0, 0),
                rings,
                slab_palette[(i * 2 + j * 3) % len(slab_palette)],
                0.008,
            )
            stone["batch"] = "Limestone walk"
            stone["walkable"] = True

    for i, (a, b) in enumerate(itertools.pairwise(bed_sections)):
        corners = (a[0], b[0], b[1], a[1])
        rings = tuple(
            tuple(tuple(p + Vector((0, 0, h))) for p in corners)
            for h in (-0.42, -0.032)
        )
        bed = profile(
            "Limestone walk grout bed",
            (0, 0, 0),
            rings,
            "a8977c",
            0.0,
        )
        bed["batch"] = "Limestone walk"
        bed["walkable"] = True

    # Ensure every non-empty object has valid batch/walkable tags and no cameras/lights remain
    bpy.context.view_layer.update()
    discard = []
    for obj in list(site.all_objects):
        if obj.type == "EMPTY":
            continue
        if obj.type not in {"MESH", "CURVE", "FONT"}:
            discard.append(obj)
            continue
        if "batch" not in obj:
            obj["batch"] = "Exterior"
        if "walkable" not in obj:
            obj["walkable"] = max(obj.dimensions) >= 0.24
    if discard:
        bpy.data.batch_remove(ids=discard)

    # Pack all images & fonts cleanly before writing intermediate library
    bpy.ops.file.pack_all()
    bpy.data.libraries.write(str(library_path), {site})
    print(
        f"SITE_BUILT title={TITLE!r} level={level:.4f} apron_level={apron_level:.4f} "
        f"center={PLOT.center} yaw={PLOT.yaw} objects={len(site.all_objects)}",
        flush=True,
    )
    return level


def append_localized(library_path, collection_name, target_parent):
    """Link and localize collection & its dependencies once without touching the rest of the world."""
    with bpy.data.libraries.load(str(library_path), link=True) as (_, dst):
        dst.collections = [collection_name]
    local = {}

    def duplicate(block):
        if not block or not block.library:
            return block
        if block in local:
            return local[block]
        item = block.copy()
        local[block] = item
        if isinstance(block, bpy.types.Object):
            item.data = duplicate(block.data)
            item.parent = duplicate(block.parent)
        elif isinstance(block, (bpy.types.Mesh, bpy.types.Curve)):
            for i, mat in enumerate(block.materials):
                item.materials[i] = duplicate(mat)
            if isinstance(block, bpy.types.TextCurve):
                item.font = duplicate(block.font)
        elif isinstance(block, bpy.types.Material) and item.use_nodes:
            for node in item.node_tree.nodes:
                if node.type == "TEX_IMAGE":
                    node.image = duplicate(node.image)
        return item

    for source in dst.collections:
        site = bpy.data.collections.new(source.name)
        for group in (source, *source.children):
            sub = site
            if group != source:
                sub = bpy.data.collections.new(group.name)
                site.children.link(sub)
            for obj in group.objects:
                sub.objects.link(duplicate(obj))
        target_parent.children.link(site)
    temporary = dst.collections[0].library
    linked = [item for item in bpy.data.user_map() if item.library == temporary]
    bpy.data.batch_remove(ids=[*linked, temporary])


trees = sample_terrain_trees(world_glb)
ground = make_ground_fn(trees)

with TemporaryDirectory() as tmp:
    lib = Path(tmp) / "coffee_site.blend"
    level = build_site_library(ground, lib)

    master = DAY / "models/terraced-village-daylight.blend"
    bpy.ops.wm.open_mainfile(filepath=str(master), load_ui=False, use_scripts=False)
    scenery = bpy.context.scene.collection.children[PAINTED_SCENERY]
    if TITLE in scenery.children:
        old = scenery.children[TITLE]
        bpy.data.batch_remove(ids=[old, *old.children, *old.all_objects])
    append_localized(lib, TITLE, scenery)
    bpy.ops.wm.save_as_mainfile(filepath=str(output_blend), compress=True)
    print(f"INSTALLED_MASTER {output_blend} level={level:.4f}", flush=True)
