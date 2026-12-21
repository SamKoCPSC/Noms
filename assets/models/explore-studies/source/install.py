"""Append the editable Explore buildings and their walks to the full village."""

import sys
from pathlib import Path
from tempfile import TemporaryDirectory

import bpy
from mathutils import Vector

ROOT = Path(__file__).resolve().parents[4]
sys.path.insert(0, str(ROOT / "tools/about/village/daylight"))
sys.dont_write_bytecode = True
from common import DAY, PAINTED_SCENERY
from kitchens import HOUSES

BULB = {"Golden onion", "Papery seam", "Lifting skin", "Dry husk", "Root fibre"}


def classify(key, group, obj):
    """Return a batch name and whether these triangles should block a visitor."""
    name = obj.name.split(".")[0]
    if group.endswith("• Proposed site"):
        return ("Limestone walk" if name == "Limestone walk" else "Foundation"), True
    if key == "basic":
        if group.startswith(("01 •", "02 •")):
            return "Shell", True
        if group.startswith("10 •"):
            if name == "Egg":
                # Preserve flight order even if Blender renames a duplicate in the master.
                obj["egg_index"] = int(obj.name.partition(".")[2] or 0)
                return "Eggs", False
            if name in {"Plate", "Glazed rim"}:
                return "Plate", False
            if name.startswith(("Carton ", "Tray label", "FARM FRESH")):
                layer = round((obj.location.z - 0.916) / 0.067)
                return f"Tray {layer}", False
        if name in {"Leaves", "Flower"}:
            return "Exterior", False
    if group.endswith("Parked bicycle"):
        if name in {"Wheel", "Spoke", "Hub"}:
            center = sum((obj.matrix_local @ Vector(v)).x for v in obj.bound_box) / 8
            return ("Bicycle front" if center > 2 else "Bicycle rear"), True
        return "Bicycle", True
    if group.startswith("Exterior"):
        if obj.type == "FONT" or group.endswith("painted lettering"):
            return "Lettering", False
        return "Exterior", max(obj.dimensions) >= 0.24
    if group.startswith(("Entrance", "Front •", "Dining room", "01  ")) or (
        key == "onyo" and group.startswith("02  ")
    ):
        return "Shell", obj.type == "MESH"
    if key == "gino" and name in {"Ham board", "Diced ham"}:
        return ("Ham" if name == "Ham board" else name), False
    if key == "onyo" and group.startswith("07") and name in BULB:
        return "Onion", False
    if group.startswith("Cleaning evidence"):
        return "Photos", False
    if group.startswith("Call bell"):
        return "Bell", False
    if obj.type == "FONT":
        return "Interior lettering", False
    # Small utensils and decor share the collision of their supporting furniture.
    return "Interior", obj.type == "MESH" and max(obj.dimensions) >= 0.30


def append_sites(library, titles, scenery):
    """Localize shared data once, avoiding a whole-world remap per prop."""
    with bpy.data.libraries.load(str(library), link=True) as (_, dst):
        dst.collections = titles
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
        elif isinstance(block, bpy.types.Material):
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
        scenery.children.link(site)
    temporary = dst.collections[0].library
    linked = [item for item in bpy.data.user_map() if item.library == temporary]
    bpy.data.batch_remove(ids=[*linked, temporary])


def install(placement, output):
    bpy.ops.wm.read_factory_settings(use_empty=True)
    with bpy.data.libraries.load(str(placement)) as (src, dst):
        # A partial placement replaces only the explicitly staged buildings.
        keys = [key for key in HOUSES if key + " • Proposed site" in src.collections]
        if not keys:
            raise ValueError("No Explore sites in the placement file")
        dst.collections = [key + " • Proposed site" for key in keys]
    for source in dst.collections:
        bpy.context.scene.collection.children.link(source)
    bpy.context.view_layer.update()
    discard = []
    for key, source in zip(keys, dst.collections):
        for group in (source, *source.children):
            for obj in group.objects:
                if obj.type == "EMPTY":
                    continue
                if obj.type not in {"MESH", "CURVE", "FONT"}:
                    discard.append(obj)
                    continue
                obj["batch"], obj["walkable"] = classify(key, group.name, obj)
        source.name = HOUSES[key][0]
        print(source.name, len(source.all_objects), flush=True)
    bpy.data.batch_remove(ids=discard)
    # Transfer only the editable sites. Omit review terrain, cameras and lights.
    with TemporaryDirectory() as folder:
        library = Path(folder) / "sites.blend"
        bpy.data.libraries.write(str(library), set(dst.collections))
        master = DAY / "models/terraced-village-daylight.blend"
        bpy.ops.wm.open_mainfile(filepath=str(master), load_ui=False, use_scripts=False)
        scenery = bpy.context.scene.collection.children[PAINTED_SCENERY]
        titles = [HOUSES[key][0] for key in keys]
        previous = [scenery.children[t] for t in titles if t in scenery.children]
        if previous:
            bpy.data.batch_remove(
                ids=[
                    item
                    for old in previous
                    for item in (old, *old.children, *old.all_objects)
                ]
            )
        append_sites(library, titles, scenery)
        bpy.ops.wm.save_as_mainfile(filepath=str(output), compress=True)


args = sys.argv[sys.argv.index("--") + 1 :]
install(*(Path(arg).resolve() for arg in args))
