"""Render a separate placement study on a copy of the exported village."""

import itertools
import sys
from math import ceil, radians
from pathlib import Path

import bpy
import numpy as np
from mathutils import Vector
from mathutils.bvhtree import BVHTree

sys.path.insert(0, str(Path(__file__).parent))
sys.dont_write_bytecode = True

from plots import PLOTS

folder, *options = sys.argv[sys.argv.index("--") + 1 :]
out = Path(folder).resolve()
draft = "draft" in options
bpy.ops.wm.read_factory_settings(use_empty=True)
for name in (
    "world",
    "exteriors",
    "garden",
    "farmers-market",
    "riverside-campsite",
    "office",
    "corporate-office",
):
    bpy.ops.import_scene.gltf(filepath=str(out / f"context-{name}.glb"))

from studio import box, group, profile, put, scene

# Baked daylight is already present in these colours. Let the terrain also
# receive shadows from the three new buildings, without lighting the scene twice.
for material in bpy.data.materials:
    material.cycles.emission_sampling = "NONE"
    if material.name.startswith("Baked master lighting ground"):
        nodes = material.node_tree.nodes
        links = material.node_tree.links
        diffuse = nodes.new("ShaderNodeBsdfDiffuse")
        links.new(
            next(n for n in nodes if n.type == "TEX_IMAGE").outputs[0],
            diffuse.inputs[0],
        )
        links.new(
            diffuse.outputs[0],
            next(n for n in nodes if n.type == "OUTPUT_MATERIAL").inputs[0],
        )

terrain = []
for obj in scene.objects:
    if obj.name.startswith("Daylight ground"):
        terrain.append(
            BVHTree.FromPolygons(
                [obj.matrix_world @ v.co for v in obj.data.vertices],
                [f.vertices[:] for f in obj.data.polygons],
                all_triangles=True,
            )
        )
    if obj.type == "MESH":
        obj.visible_diffuse = False


def ground(x, z):
    for tree in terrain:
        hit, _, _, _ = tree.ray_cast((x, -z, 15), (0, 0, -1))
        if hit is not None:
            return hit.z
    raise ValueError((x, z))


def point(plot, right, front, h):
    x, z = plot.point(right, front)
    return Vector((x, -z, h))


def trim_meadow():
    # Folded grass shares spatial batches with trees, paths and signs. In this
    # disposable review copy, sink only low, small triangles inside the new lots.
    for obj in scene.objects:
        if not obj.name.startswith("Baked village landscape vertex lighting"):
            continue
        mesh = obj.data
        coords = np.empty((len(mesh.vertices), 3), dtype="f")
        mesh.vertices.foreach_get("co", coords.ravel())
        transform = np.array(obj.matrix_world)
        world = coords @ transform[:3, :3].T + transform[:3, 3]
        x, z = world[:, 0], -world[:, 1]
        selected = np.zeros(len(x), bool)
        for plot in PLOTS.values():
            delta = np.column_stack((x, z)) - plot.center
            right = np.array(plot.point(1, 0)) - plot.center
            front = np.array(plot.point(0, 1)) - plot.center
            u, v = delta @ right, delta @ front
            near = (
                (abs(u) < plot.width / 2 + 0.24)
                & (v > -plot.depth / 2 - 0.22)
                & (v < plot.depth / 2 + 1.53)
            )
            for px, pz in plot.walk():
                near |= (x - px) ** 2 + (z - pz) ** 2 < 1.04**2
            selected |= near
        if not selected.any():
            continue
        faces = np.empty((len(mesh.polygons), 3), dtype="i")
        mesh.loops.foreach_get("vertex_index", faces.ravel())
        faces = faces[selected[faces].any(axis=1)]
        # The three faces of each spike rise 26–62 cm above a narrow
        # base. Keep the flat paving stones intact at the path junctions.
        span = np.ptp(world[faces], axis=1)
        spikes = (span[:, 2] > 0.20) & (span[:, 2] < 0.66)
        # Include short petals and leaves away from the existing paving.
        centres = world[faces].mean(axis=1)
        flowers = span[:, 2] < 0.85
        for plot in PLOTS.values():
            x0, z0 = plot.join
            flowers &= (centres[:, 0] - x0) ** 2 + (centres[:, 1] + z0) ** 2 > 2.8**2
        tiny = faces[(spikes | flowers) & (span[:, :2].max(axis=1) < 0.29)]
        indices = [
            i
            for i in np.unique(tiny)
            if -0.15 < world[i, 2] - ground(x[i], z[i]) < 0.92
        ]
        if indices:
            coords[indices, 2] -= 1.0 / transform[2, 2]
            mesh.vertices.foreach_set("co", coords.ravel())
            mesh.update()


trim_meadow()


def place(key, plot):
    with bpy.data.libraries.load(str(out / f"{key}-house.blend")) as (src, dst):
        dst.collections = [
            name for name in src.collections if not name.startswith("Studio •")
        ]
    root = group(f"{key} • Proposed site")
    for c in dst.collections:
        root.children.link(c)
    pivot = put(f"{key} • floor", (0, 0, 0), None)
    for o in root.all_objects:
        if o != pivot and not o.parent:
            o.parent = pivot
    half = plot.depth / 2
    if key == "basic":
        # The villa already includes its garden, drive and kerb. The kitchen
        # origin is offset from the centre of the lawn by the attached garage.
        level = max(
            ground(*plot.point(x, z))
            for x in np.linspace(-plot.width / 2, plot.width / 2, 15)
            for z in np.linspace(-half, half, 15)
        ) + 0.105
        box(
            "Lot edge", (-1.44, -1.29, -0.212), (11.87, 10.435, 0.234), "896643", 0.024
        ).parent = pivot
        pivot.location = point(plot, 1.44, -1.29, level)
        pivot.rotation_euler.z = radians(plot.yaw)
        pave(plot, level)
        return level
    level = (
        max(
            ground(*plot.point(x, z))
            for x in (-plot.width / 2, 0, plot.width / 2)
            for z in (-half, 0, half + 1.4)
        )
        + 0.105
    )
    for name, pos, dims, color in [
        (
            "Stone foundation",
            (0, 0, -0.34),
            (plot.width + 0.23, plot.depth + 0.26, 0.60),
            "87746a",
        ),
        (
            "Limestone edging",
            (0, 0, -0.10),
            (plot.width + 0.32, plot.depth + 0.32, 0.12),
            "d3b994",
        ),
        (
            "Street apron",
            (0, -half - 0.72, -0.22),
            (plot.width + 0.29, 1.52, 0.43),
            "bba88a",
        ),
    ]:
        box(name, pos, dims, color, 0.018).parent = pivot
    for i in range(12):
        pitch = (plot.width + 0.29) / 12
        box(
            "Apron paving",
            ((i - 5.5) * pitch, -half - 0.74, -0.015),
            (pitch - 0.012, 1.47, 0.023),
            "ebd5ac",
            0.007,
        ).parent = pivot
    fill = bpy.data.lights.new("Interior fill", type="AREA")
    fill.energy = 300
    fill.color = (1, 0.84, 0.66)
    fill.size = 3.5
    put("Interior fill", (0, -0.65, 2.91), fill).parent = pivot
    pivot.location = point(plot, 0, 0, level)
    pivot.rotation_euler.z = radians(plot.yaw)
    print(
        key,
        "level",
        round(level, 4),
        "front",
        point(plot, plot.offset, half, level),
        flush=True,
    )
    pave(plot, level)
    return level


def pave(plot, level):
    # Three courses follow a cubic centreline. Adjacent stones share cross sections.
    route = list(plot.walk(48))
    length = sum((Vector(a) - Vector(b)).length for a, b in itertools.pairwise(route))
    count = ceil(length / 0.50)
    route = [Vector(p) for p in plot.walk(count)]
    sections = []
    for i, p in enumerate(route):
        dx, dz = (route[min(i + 1, count)] - route[max(0, i - 1)]).normalized()
        rise = max(0, 1 - (route[-1] - p).length / 3.5)
        row = []
        for t in (-0.91, -0.31, 0.31, 0.91):
            x, z = p + Vector((dz, -dx)) * t
            h = ground(x, z) + 0.085
            row.append(Vector((x, -z, h + (level - 0.018 - h) * rise)))
        sections.append(row)
    for i, (a, b) in enumerate(itertools.pairwise(sections)):
        for j in range(3):
            corners = (a[j], b[j], b[j + 1], a[j + 1])
            middle = sum(corners, Vector()) * 0.25
            rings = tuple(
                tuple(tuple(p.lerp(middle, 0.014) + Vector((0, 0, h))) for p in corners)
                for h in (-0.16, 0)
            )
            profile(
                "Limestone walk",
                (0, 0, 0),
                rings,
                ("dbc49e", "d2ba93", "ead4ae", "d6bd9a", "e3cda4")[(i * 2 + j * 3) % 5],
                0.009,
            )


# Use "only" for a partial install without regenerating other editable sites.
sites = {k: p for k, p in PLOTS.items() if "only" not in options or k in options}
levels = {k: place(k, p) for k, p in sites.items()}
scene.world = bpy.data.worlds.new("Summer")
scene.world.use_nodes = True
sky = scene.world.node_tree.nodes["Background"]
sky.inputs[0].default_value = (0.53, 0.76, 1, 1)
sky.inputs[1].default_value = 1.05
sun = bpy.data.lights.new("Afternoon", type="SUN")
sun.energy = 3.4
sun.color = (1, 0.88, 0.72)
sun.angle = 0.10
light = put("Afternoon", (0, 0, 50), sun)
group("Study • camera views")
scene.render.engine = "CYCLES"
scene.render.use_persistent_data = True
scene.cycles.use_light_tree = True
scene.cycles.sample_clamp_direct = 4.0
scene.cycles.samples = 3 if draft else 8
scene.cycles.max_bounces = 3
scene.cycles.sample_clamp_indirect = 3
scene.cycles.use_denoising = False
scene.view_settings.view_transform = "AgX"
scene.view_settings.look = "AgX - Medium High Contrast"
scene.render.image_settings.file_format = "PNG"
scene.render.resolution_x = 1440
scene.render.resolution_y = 900
scene.render.resolution_percentage = 35 if draft else 100


def view_camera(name, eye, target, lens):
    camera = bpy.data.cameras.new(name)
    camera.clip_end = 450
    cam = put(name, eye, camera)
    scene.camera = cam
    cam.rotation_euler = (target - eye).to_track_quat("-Z", "Y").to_euler()
    camera.lens = lens
    return cam


def render(name):
    scene.render.filepath = str(out / (name + ".png"))
    bpy.ops.render.render(write_still=True)


for key, p in sites.items():
    if set(options) & PLOTS.keys() and key not in options:
        continue
    h = levels[key]
    sun_vector = point(p, -5, 6, 8) - point(p, 0, 0, 0)
    light.rotation_euler = (-sun_vector).to_track_quat("-Z", "Y").to_euler()
    # Allow the school's dormers and the restaurant's high ridge to clear the frame.
    scale = {"gino": 1, "onyo": 1.34, "nino": 1.12, "basic": 0.83}[key]
    for view, side, front, up, aim, lens in [
        ("street", 0.36 if key != "nino" else -0.39, 1.63 * scale, 4.6, 2.52, 33),
        ("approach", -0.08, 1.39 * scale, 1.63, 2.57, 28),
        ("context", -1.15, 2.75, 19, 0, 32),
    ]:
        if view not in options and "save" not in options:
            continue
        eye = point(p, side * p.width, front * p.width, h + up)
        if view == "approach":
            eye.z = ground(eye.x, -eye.y) + up
        view_camera(
            f"{key}-{view}",
            eye,
            point(p, 0, p.depth * (0.64 if view == "context" else 0.27), h + aim),
            lens,
        )

        if view in options:
            render(f"{key}-{view}")

if "map" in options or "save" in options:
    camera = view_camera(
        "Village overview", Vector((1, 21, 185)), Vector((1, 21, 0)), 35
    ).data
    light.rotation_euler = (0.4, -0.5, -0.3)
    camera.type = "ORTHO"
    camera.ortho_scale = 207
    scene.render.resolution_x = 1840
    scene.render.resolution_y = 2300
    scene.cycles.samples = 1 if draft else 3
    if "map" in options:
        render("map")

if "save" in options:
    for area in bpy.context.screen.areas:
        if area.type == "VIEW_3D":
            viewport = area.spaces.active
            viewport.clip_end = 600
            viewport.region_3d.view_perspective = "CAMERA"
            viewport.overlay.show_overlays = False
            viewport.shading.color_type = "MATERIAL"
    scene.render.filepath = "//village-map.png"
    scene.cycles.samples = 16
    bpy.ops.object.select_all(action="DESELECT")
    bpy.ops.file.pack_all()
    bpy.ops.wm.save_as_mainfile(
        filepath=str(out / "Village-placement.blend"), compress=True
    )
