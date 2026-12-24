"""Place Just One More Slice onto its village plot and install it into terraced-village-daylight.blend.

Usage:
    blender -b --factory-startup --python-exit-code 1 \
      -P assets/models/just-one-more-slice/source/install.py -- \
      <decoded-world.glb> <just-one-more-slice.blend> <output-master.blend>
"""

import itertools
import sys
from math import ceil, radians
from pathlib import Path
from tempfile import TemporaryDirectory

import bpy
from mathutils import Matrix, Vector
from mathutils.bvhtree import BVHTree

args = sys.argv[sys.argv.index("--") + 1 :]
if len(args) != 3:
    raise SystemExit("Usage: install.py -- <decoded-world.glb> <shop.blend> <output-master.blend>")

world_glb, shop_blend, output_blend = (Path(a).resolve() for a in args)

ROOT = Path(__file__).resolve().parents[4]
sys.path.insert(0, str(ROOT / "assets/models/explore-studies/source"))
sys.path.insert(0, str(ROOT / "tools/about/village/daylight"))
sys.dont_write_bytecode = True

from common import DAY, PAINTED_SCENERY
from plots import PLOTS

PLOT = PLOTS["pizza"]
TITLE = "Just One More Slice"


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
    """Assemble the complete Just One More Slice site (building + plinth + apron + limestone walk)."""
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

    # Shift the shop +0.50 in local Y so Y_FRONT=-4.34..Y_BACK=+3.34 is centered on Y=0
    # (Y in [-3.84, +3.84], matching plot.depth = 7.68).
    pivot = put("Just One More Slice • floor", (0, 0, 0), None)
    offset_group = put("Just One More Slice • center", (0, 0.50, 0), None)
    offset_group.parent = pivot
    for obj in list(site.all_objects):
        if obj in (pivot, offset_group) or obj.parent:
            continue
        obj.parent = offset_group

    half = PLOT.depth / 2
    level = (
        max(
            ground(*PLOT.point(x, z))
            for x in (-PLOT.width / 2, 0, PLOT.width / 2)
            for z in (-half, 0, half + PLOT.apron)
        )
        + 0.105
    )

    # Level stone foundation, cool limestone edging, and 2.30 m front sidewalk apron
    apron_d = PLOT.apron
    for name, pos, dims, color in [
        (
            "Stone foundation",
            (0, 0, -0.34),
            (PLOT.width + 0.24, PLOT.depth + 0.26, 0.60),
            "7c7469",
        ),
        (
            "Limestone edging",
            (0, 0, -0.10),
            (PLOT.width + 0.34, PLOT.depth + 0.34, 0.12),
            "b2aba0",
        ),
        (
            "Street apron",
            (0, -half - apron_d * 0.5, -0.22),
            (PLOT.width + 0.34, apron_d + 0.04, 0.43),
            "867e73",
        ),
    ]:
        ob = box(name, pos, dims, color, 0.018)
        ob.parent = pivot
        ob["batch"] = "Foundation"
        ob["walkable"] = True

    # Paved sidewalk flags across the full 2.30 m front apron (2 rows x 10 flags)
    cols = 10
    pitch = (PLOT.width + 0.30) / cols
    row_d = (apron_d - 0.04) / 2
    for r in range(2):
        ry = -half - 0.02 - (r + 0.5) * row_d
        for i in range(cols):
            ob = box(
                "Apron paving",
                ((i - (cols - 1) * 0.5) * pitch, ry, -0.014),
                (pitch - 0.014, row_d - 0.014, 0.024),
                ("b5aea3", "ada69b", "b1aaa0")[(i + r) % 3],
                0.007,
            )
            ob.parent = pivot
            ob["batch"] = "Foundation"
            ob["walkable"] = True

    pivot.location = point(PLOT, 0, 0, level)
    pivot.rotation_euler.z = radians(PLOT.yaw)

    # Curved full-width cool-limestone walk matching Bouillon Boulevard (1.72 m wide,
    # 0.085 m stone paving slabs on a matching recessed grey masonry footing wall).
    route = list(PLOT.walk(48))
    length = sum((Vector(a) - Vector(b)).length for a, b in itertools.pairwise(route))
    count = max(6, ceil(length / 0.64))
    route = [Vector(p) for p in PLOT.walk(count)]
    # Bouillon Boulevard surface at (83.2, -39.95) is 1.262 m; tuck 3 mm at t=0 to avoid z-fighting
    # while meeting its north edge flush, then slope smoothly down to the shop apron.
    start_level = 1.259
    end_level = level - 0.018
    slab_sections = []
    base_sections = []
    for i, p in enumerate(route):
        t = i / count
        u = t * t * (3.0 - 2.0 * t)
        dx, dz = (route[min(i + 1, count)] - route[max(0, i - 1)]).normalized()
        deck_h = start_level + (end_level - start_level) * u
        slab_row = []
        base_row = []
        for s in (-0.86, 0.86):
            x, z = p + Vector((dz, -dx)) * s
            h = max(deck_h, ground(x, z) + 0.085)
            slab_row.append(Vector((x, -z, h)))
        for s in (-0.83, 0.83):
            x, z = p + Vector((dz, -dx)) * s
            h = max(deck_h, ground(x, z) + 0.085)
            base_row.append(Vector((x, -z, h)))
        slab_sections.append(slab_row)
        base_sections.append(base_row)

    slab_palette = ("a8a197", "a29b91", "aca59b", "9e978d", "a59e94")
    for i, (a, b) in enumerate(itertools.pairwise(slab_sections)):
        corners = (a[0], b[0], b[1], a[1])
        middle = sum(corners, Vector()) * 0.25
        rings = tuple(
            tuple(tuple(p.lerp(middle, 0.012) + Vector((0, 0, h))) for p in corners)
            for h in (-0.085, 0)
        )
        stone = profile(
            "Limestone walk",
            (0, 0, 0),
            rings,
            slab_palette[i % len(slab_palette)],
            0.008,
        )
        stone["batch"] = "Limestone walk"
        stone["walkable"] = True

    for i, (a, b) in enumerate(itertools.pairwise(base_sections)):
        corners = (a[0], b[0], b[1], a[1])
        rings = tuple(
            tuple(tuple(p + Vector((0, 0, h))) for p in corners)
            for h in (-0.64, -0.075)
        )
        footing = profile(
            "Limestone walk footing",
            (0, 0, 0),
            rings,
            "7c7469",
            0.0,
        )
        footing["batch"] = "Limestone walk"
        footing["walkable"] = True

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
        f"SITE_BUILT title={TITLE!r} level={level:.4f} center={PLOT.center} yaw={PLOT.yaw} objects={len(site.all_objects)}",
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
    lib = Path(tmp) / "pizza_site.blend"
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
