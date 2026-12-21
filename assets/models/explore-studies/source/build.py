"""Run blender -b --factory-startup --python-exit-code 1 -P build.py -- gino /tmp/output detail eye layout plan reference."""

import importlib
import sys
from math import cos, sin
from pathlib import Path

import bpy
from mathutils import Vector

args = sys.argv[sys.argv.index("--") + 1 :]
key, directory, *options = args
if key not in ("gino", "onyo", "nino", "basic"):
    raise ValueError("Choose gino, onyo, nino or basic")
out = Path(directory).resolve()
out.mkdir(parents=True, exist_ok=True)
sys.path.insert(0, str(Path(__file__).resolve().parent))
sys.dont_write_bytecode = True
bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.context.preferences.filepaths.save_version = 0
import studio

scene = studio.scene
scene.unit_settings.system = "METRIC"
room = importlib.import_module(key)
# Keep cutaway studies independent of the complete buildings.
house = "house" in options
if house:
    exterior = importlib.import_module(f"{key}_exterior")
villa = house and key == "basic"
w, d, h = room.width, room.depth, room.height
scene.name = {
    "gino": "Ham & Cheese",
    "onyo": "French Alliums",
    "nino": "Nino’s Ristorante & Cleaning",
    "basic": "Basic Culinary Institute",
}[key]

studio.group("Studio • base and backdrop")
if not house:
    studio.box("Base", (0, 0, -0.135), (w + 0.045, d + 0.045, 0.19), "433733", 0.025)
    studio.box("Inset", (0, 0, -0.24), (w - 0.1, d - 0.1, 0.04), "332D32", 0.015)
studio.box("Ground", (0, 0, -0.065 if house else -0.29), (180, 180, 0.06), "E5E0D7", 0)
rig = studio.group("Studio • lights and cameras")
scene.world = bpy.data.worlds.new("Soft daylight")
scene.world.use_nodes = True
sky = scene.world.node_tree.nodes.get("Background")
sky.inputs["Color"].default_value = (0.81, 0.88, 1, 1)
sky.inputs["Strength"].default_value = 0.65


def aim(obj, target):
    obj.rotation_euler = (
        (Vector(target) - obj.location).to_track_quat("-Z", "Y").to_euler()
    )


def area(name, pos, target, power, size, tint):
    data = bpy.data.lights.new(name, "AREA")
    data.energy = power
    data.color = studio.rgb(tint)
    data.shape = "DISK"
    data.size = size
    aim(studio.put(name, pos, data), target)


# Softboxes stay below the ceiling for an unobstructed key in the enclosed rooms.
area(
    "Key",
    (-w * 0.26, -d * 0.21, h - 0.18),
    (0, 0, 0.8),
    w * d * 6,
    min(w, d) * 0.36,
    "ffe8cf",
)
area(
    "Bounce",
    (w * 0.30, d * 0.05, h - 0.18),
    (0, 0, 0.7),
    w * d * 3,
    min(w, d) * 0.33,
    "dcedff",
)
area("Rear", (0, d * 0.31, h - 0.21), (0, d * 0.13, 1), w * d * 2.3, w * 0.27, "ffe0c4")
area(
    "Skylight",
    (-w * 0.56, -d * 0.42, h * 2.6),
    (0, 0, 0.5),
    w * d * 27,
    w * 0.46,
    "fff3da",
)
# Each room's presentation lights belong to the studio, outside the model.
# Preserve the deep, blue rear of the older cooking-school set.
if key == "onyo":
    rig.objects["Rear"].data.energy *= 0.4
    rig.objects["Bounce"].data.energy *= 0.65
    rig.objects["Key"].data.color = studio.rgb("fff6ef")
    sky.inputs["Strength"].default_value = 0.36


def camera(name, pos, target, lens=0, span=0):
    lens_data = bpy.data.cameras.new(name)
    cam = studio.put(name, pos, lens_data)
    if lens:
        lens_data.lens = lens
        lens_data.clip_start = 0.03
    else:
        lens_data.type = "ORTHO"
        lens_data.ortho_scale = span
    aim(cam, target)
    return cam


# Fit both axes of the whole study rather than relying on individual camera crops.
yaw = getattr(room, "side", 1) * 0.39
elevation = 0.64
center = Vector((0, 0, (h - 0.26) / 2))
direction = Vector(
    (sin(yaw) * cos(elevation), -cos(yaw) * cos(elevation), sin(elevation))
)
wide = abs(cos(yaw)) * w + abs(sin(yaw)) * d
tall = (d * cos(yaw) + w * abs(sin(yaw))) * sin(elevation) + (h + 0.26) * cos(elevation)
layout = camera(
    "01 • Cutaway", center + direction * 25, center, span=max(wide, tall * 1.25) * 1.105
)
eye = camera("02 • Explore", *room.eye)
plan = camera("03 • Plan", (0, 0, 25), (0, 0, 0), span=max(w, d * 1.25) * 1.13)
reference = camera("04 • Reference angle", *room.reference)
detail = camera("05 • Close-up", *room.detail)
views = {
    "detail": detail,
    "eye": eye,
    "reference": reference,
    "layout": layout,
    "plan": plan,
}

closeups = getattr(room, "closeups", {})
for number, (name, framing) in enumerate(closeups.items(), start=6):
    views[name] = camera(f"{number:02} • {name.title()}", *framing)

if villa:
    views["street"] = camera(
        "17 • Apricot Villa", (6.56, -23.1, 9.85), (-1.15, -1.66, 1.475), span=15.92
    )
    views["porch"] = camera(
        "18 • Entrance", (-1.983, -6.854, 1.65), (-1.32, -1.35, 1.63), 22
    )
    views["section"] = camera(
        "19 • Open roof", (-2.59, -7.92, 16.3), (-1.44, -1.3, 0.81), span=15.2
    )
    views["approach"] = camera(
        "20 • Front path", (-1.956, -13.22, 1.65), (-1.348, -1.64, 1.544), 32
    )
    sunlight = bpy.data.lights.new("Afternoon", "SUN")
    sunlight.energy = 4.12
    sunlight.angle = 0.16
    sunlight.color = (1, 0.852, 0.684)
    aim(studio.put("Afternoon", (-5, -7, 10), sunlight), (0, 0, 0))
    rig.objects["Skylight"].data.energy = 0
    scene.objects["Ground"].location.z = -0.201
elif house:
    views["street"] = camera(
        "06 • Street", (w * 0.73, -d * 1.9, 4.1), (0, -d * 0.14, 2.35), 32
    )

scene.render.engine = "CYCLES"
scene.cycles.use_denoising = "no-denoise" not in options
scene.cycles.samples = 3 if "draft" in options else 12
scene.cycles.max_bounces = 4
scene.cycles.diffuse_bounces = 2
scene.cycles.sample_clamp_indirect = 3
scene.view_settings.view_transform = "AgX"
scene.view_settings.look = "AgX - Medium High Contrast"
scene.view_settings.exposure = -0.50
scene.render.image_settings.file_format = "PNG"
scene.render.resolution_percentage = 35 if "draft" in options else 100


def select(name):
    scene.camera = views[name]
    interior = name in ("eye", "reference", "detail") or name in closeups
    if villa:
        exterior.roof.hide_render = exterior.roof.hide_viewport = name == "section"
    scene.view_settings.exposure = -0.8 if interior and key == "onyo" else -0.5
    scene.render.resolution_x, scene.render.resolution_y = (
        (1440, 810) if interior else (1300, 1040)
    )
    if villa and not interior:
        scene.view_settings.exposure = -0.51 if name == "section" else 0.04
        scene.render.resolution_x, scene.render.resolution_y = (
            1680,
            1460 if name == "section" else 1100,
        )
    scene.render.filepath = str(out / f"{key}-{name}.png")
    for collection in studio.cutaway:
        collection.hide_render = collection.hide_viewport = not (interior or house)


default_view = "street" if house else "layout"
select(default_view)
stem = f"{key}-house" if house else key
for area_ui in bpy.context.screen.areas:
    if area_ui.type == "VIEW_3D":
        v = area_ui.spaces.active
        v.region_3d.view_perspective = "CAMERA"
        v.region_3d.view_camera_zoom = 7
        v.shading.color_type = "MATERIAL"
        v.shading.show_cavity = True
        v.overlay.show_overlays = False

if "draft" not in options:
    scene.render.filepath = f"//{key}-{default_view}.png"
    bpy.ops.wm.save_as_mainfile(filepath=str(out / f"{stem}.blend"), compress=True)
if "glb" in options:
    bpy.context.view_layer.update()
    bpy.ops.object.select_all(action="DESELECT")
    for obj in scene.objects:
        if (
            obj.type in ("MESH", "CURVE", "FONT")
            and obj.visible_get()
            and obj.name != "Ground"
        ):
            obj.select_set(True)
    bpy.ops.export_scene.gltf(
        filepath=str(out / f"{stem}.glb"),
        use_selection=True,
        export_format="GLB",
        export_apply=True,
    )
for view in views:
    if view in options:
        if house and view in ("layout", "plan"):
            raise ValueError("Omit house for cutaway and overhead views.")
        select(view)
        if "draft" not in options:
            scene.cycles.samples = {
                "street": 9,
                "eye": 7,
                "reference": 8,
                "layout": 6,
                "plan": 5,
                "detail": 12,
            }.get(view, 8)
            scene.render.resolution_percentage = {"plan": 80, "detail": 100}.get(
                view, 90
            )
        bpy.ops.render.render(write_still=True)
