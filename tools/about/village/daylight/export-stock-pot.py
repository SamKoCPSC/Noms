"""Bake the metre-scale Stock Pot Exchange master into the village scenery.

Run through assemble-world.mjs. All changes are in-memory. Blender space
(x, y, z) maps to village (88.25 + y, 1.25 + z, -44.5 + x).
"""

from collections import defaultdict
from math import cos, pi, sin
import sys

import bpy
import numpy as np
from mathutils import Vector
from mathutils.bvhtree import BVHTree

PREFIX = "Stock Pot · "
ORIGIN = np.array([88.25, 44.5, 1.25])
SCENE = bpy.context.scene
# Keep each room's batches spatially separate for frustum culling.
ROOMS = {
    "Studio": {1, 2, 3, 5, 8, 9, 26},
    "Island": {4, 10, 11, 12, 13, 14, 15, 17, 18, 19, 20},
    "Pantry": {16, 21, 22, 23, 24, 25},
    "Stockroom": {6, 27, 28, 29, 30},
    "Brickwork": {31},
    "Roof": {32},
    "Shopfront": {33},
    "Forecourt": {34},
    "Planting": {35},
    "Wayfinder": {37},
}
BATCHES = defaultdict(list)
PRINTS = {}
GLASS = {"Shop windows • clear", "Pantry • clear glass"}


def batch(name, finish, solid, xyz, rgb, uv=None):
    # Each row describes a triangle corner. Rotate south-facing doors west.
    xyz = np.column_stack((xyz[:, 1], -xyz[:, 0], xyz[:, 2])) + ORIGIN
    BATCHES[name, finish, solid].append(
        np.column_stack((xyz, rgb, uv)) if uv is not None else np.column_stack((xyz, rgb))
    )


def wayfinder():
    # On the north shoulder of the Simmer Street junction, facing the village.
    group = bpy.data.collections.new("37   Bouillon Boulevard")
    SCENE.collection.children.link(group)
    turn = 1.15

    def place(obj, xyz, color):
        x, y, z = xyz
        obj.location = (
            10.40 + x * cos(turn) - y * sin(turn),
            -36.65 + x * sin(turn) + y * cos(turn),
            z - 1.25,
        )
        obj.rotation_euler.z = turn
        mat = bpy.data.materials.new(obj.name)
        mat.use_nodes = True
        mat.node_tree.nodes.get("Principled BSDF").inputs[0].default_value = (*color, 1)
        obj.data.materials.append(mat)
        group.objects.link(obj)

    def board(name, xyz, size, color, bevel=0.012):
        bpy.ops.mesh.primitive_cube_add(size=1)
        obj = bpy.context.object
        obj.name = name
        obj.dimensions = size
        bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
        for owner in obj.users_collection:
            owner.objects.unlink(obj)
        obj.modifiers.new("Rounded edges", "BEVEL").width = bevel
        place(obj, xyz, color)
        return obj

    green = (0.016, 0.115, 0.075)
    brass = (0.78, 0.48, 0.13)
    board("Oak post", (0, 0.113, 1.60), (0.135, 0.135, 2.30), (0.23, 0.094, 0.038))
    board("Brass cap", (0, 0.113, 2.785), (0.19, 0.19, 0.08), brass)
    board("Gilt edge", (0, 0, 2.40), (2.42, 0.09, 0.38), brass)
    board("Enamel", (0, -0.047, 2.40), (2.37, 0.03, 0.335), green)
    font = bpy.data.curves.new("Bouillon Boulevard", "FONT")
    font.body = "Bouillon Boulevard"
    font.font = bpy.data.fonts["Noto Sans Display Bold"]
    font.align_x = font.align_y = "CENTER"
    obj = bpy.data.objects.new("Bridge sign", font)
    obj.rotation_euler.x = pi / 2
    place(obj, (-0.144, -0.066, 2.40), (1, 0.91, 0.64))
    bpy.context.view_layer.update()
    font.size = 1.92 / obj.dimensions.x
    board("Arrow", (0.976, -0.068, 2.40), (0.216, 0.015, 0.028), brass, 0.003)
    for d in (-1, 1):
        arrow = board("Chevron", (1.04, -0.068, 2.40 + d * 0.045), (0.14, 0.015, 0.028), brass, 0.003)
        arrow.rotation_euler.y = d * pi / 4


def prepare():
    for obj in SCENE.objects:
        if obj.type in {"FONT", "CURVE"}:
            obj.data.resolution_u = 3
            obj.data.bevel_resolution = 0
        if obj.type == "FONT":
            # Keep the front cap where it was, dropping the hidden back and bevel.
            obj.location += obj.matrix_basis.to_3x3() @ Vector((0, 0, obj.data.extrude))
            obj.data.extrude = obj.data.bevel_depth = 0
            obj.data.fill_mode = "FRONT"
        for mod in obj.modifiers:
            if mod.type == "BEVEL":
                mod.segments = 1
                mod.show_viewport = mod.width >= 0.006 and max(obj.dimensions) >= 0.08
        if obj.name.startswith("Jar contents") and len(obj.data.polygons) > 500:
            obj.modifiers.new("Distant dry goods", "DECIMATE").ratio = 0.16


def array(items, prop, size, dtype=np.float32):
    result = np.empty((len(items), size), dtype=dtype)
    items.foreach_get(prop, result.ravel())
    return result


def collect():
    prepare()
    graph = bpy.context.evaluated_depsgraph_get()
    for group in SCENE.collection.children:
        number = int(group.name[:2])
        if number == 7 or number == 36:
            continue
        room = next(key for key, ids in ROOMS.items() if number in ids)
        for source in group.objects:
            if source.type not in {"MESH", "CURVE", "FONT"} or source.hide_render:
                continue
            obj = source.evaluated_get(graph)
            mesh = obj.to_mesh()
            try:
                if not len(mesh.polygons):
                    continue
                matrix = np.asarray(obj.matrix_world)
                triangles = mesh.loop_triangles
                corners = array(triangles, "loops", 3, np.int32).ravel()
                slots = array(triangles, "material_index", 1, np.int32).repeat(3)
                positions = array(mesh.vertices, "co", 3)
                ids = array(mesh.loops, "vertex_index", 1, np.int32).ravel()[corners]
                xyz = positions[ids] @ matrix[:3, :3].T + matrix[:3, 3]
                normal = array(mesh.corner_normals, "vector", 3)[corners] @ np.linalg.inv(matrix[:3, :3])
                normal /= np.maximum(np.linalg.norm(normal, axis=1, keepdims=True), 1e-8)
                for index in np.unique(slots):
                    mat = mesh.materials[index]
                    mask = slots == index
                    points = xyz[mask]
                    image = next((n.image for n in mat.node_tree.nodes if n.type == "TEX_IMAGE"), None)
                    if image:
                        PRINTS[image.name] = image
                        uv = array(mesh.uv_layers.active.data, "uv", 2)[corners[mask]]
                        batch(room, image.name, False, points, np.ones_like(points), uv)
                    elif mat.name in GLASS:
                        batch(room, "Glass", room != "Pantry", points, np.ones_like(points))
                    else:
                        # MeshBasicMaterial uses the painted light directly in Three.js.
                        color = np.asarray(mat.diffuse_color[:3])
                        shader = mat.node_tree.nodes.get("Principled BSDF")
                        if shader and not shader.inputs[0].is_linked:
                            color = np.array(shader.inputs[0].default_value[:3])
                        ink = source.type == "FONT"
                        lights = 0.81 + normal[mask] @ np.array([0.12, -0.22, 0.31])
                        if ink or (shader and shader.inputs["Emission Strength"].default_value > 0.1):
                            lights[:] = 1.08
                        solid = not ink and number not in range(10, 26) and number != 27
                        label = (
                            "Interior lettering"
                            if number <= 30
                            else "Lettering"
                            if number < 37
                            else "Wayfinder lettering"
                        )
                        batch(label if ink else room, "Paint", solid, points, lights[:, None] * color)
            finally:
                obj.to_mesh_clear()


def stone(name, xy, top, base, color):
    # Extrude a convex footprint with a sloping top. Coordinates here are X/Z on the map.
    n = len(xy)
    low = np.column_stack((xy, np.full(n, base)))
    high = np.column_stack((xy, top))
    p = np.concatenate((low, high))
    xyz = np.column_stack((p[:, 1] + 44.5, p[:, 0] - 88.25, p[:, 2] - ORIGIN[2]))
    faces = []
    for i in range(n):
        j = (i + 1) % n
        faces.extend([(i, j, n + j), (i, n + j, n + i)])
    sides = len(faces) * 3
    for i in range(1, n - 1):
        faces.extend([(n, n + i, n + i + 1), (0, i + 1, i)])
    points = xyz[np.array(faces).ravel()]
    colors = np.tile(color, (len(points), 1))
    colors[:sides] *= 0.55
    batch(name, "Paint", True, points, colors)


def approach():
    # Curve south of the bench, through the gap between the two mature trees.
    knots = np.array(
        [
            (68.28, -35.42),
            (70.05, -34.24),
            (72.55, -35.55),
            (76.8, -35.43),
            (79.18, -36),
            (82.27, -39.08),
            (84.5, -40.44),
            (85.75, -40.50),
        ]
    )
    delta = np.diff(knots, axis=0)
    slopes = delta[:, 1] / delta[:, 0]
    tangents = np.r_[
        slopes[0],
        np.where(
            slopes[1:] * slopes[:-1] > 0, 2 * slopes[1:] * slopes[:-1] / (slopes[1:] + slopes[:-1]), 0
        ),
        0,
    ]
    rng = np.random.default_rng(240)

    def section(x, side):
        k = min(len(delta) - 1, np.searchsorted(knots[1:, 0], x))
        dx = delta[k, 0]
        t = (x - knots[k, 0]) / dx
        a, b = tangents[k : k + 2]
        z = knots[k, 1] + delta[k, 1] * t * t * (3 - 2 * t) + dx * t * (1 - t) * (a * (1 - t) - b * t)
        return (x, z + side)

    def elevation(x):
        return 1.49 - 0.24 * np.clip((x - 69.7) / 15, 0, 1)

    # Tapered masonry skirts reach below the uneven terrain, even at the high landing.
    stone(
        "Footings",
        [(85.77, -45.48), (85.77, -33.02), (94.36, -33.02), (94.36, -45.48)],
        np.full(4, 1.095),
        0.33,
        [0.29, 0.20, 0.132],
    )
    for i in range(38):
        x0, x1 = np.linspace(knots[0, 0], knots[-1, 0], 39)[i : i + 2]

        def tile(lo, hi, left, right):
            return [section(lo, left), section(lo, right), section(hi, right), section(hi, left)]

        stone(
            "Limestone walk",
            tile(x0, x1, -0.86, 0.86),
            [elevation(x) - 0.034 for x in (x0, x0, x1, x1)],
            0.4,
            [0.24, 0.21, 0.17],
        )
        seams = [-0.84, -0.24, 0.34, 0.84] if i % 2 else [-0.84, 0.05, 0.84]
        for lo, hi in zip(seams, seams[1:]):
            points = tile(x0 + 0.006, x1 - 0.006, lo + 0.007, hi - 0.007)
            stone(
                "Limestone walk",
                points,
                [elevation(x) for x, z in points],
                elevation(x1) - 0.07,
                rng.uniform(0.84, 1.08) * np.array([0.49, 0.449, 0.39]),
            )


def shade(batches):
    # Short rays approximate diffuse occlusion. Cache samples on a 1 cm lattice
    # to avoid repeating the work for every split UV and hard edge.
    geometry = np.concatenate(
        [v[:, :3] for (_, f, solid), v in batches.items() if solid and f == "Paint"]
    )
    tree = BVHTree.FromPolygons(
        geometry.tolist(), np.arange(len(geometry)).reshape(-1, 3).tolist(), all_triangles=True
    )
    for (name, finish, _), data in batches.items():
        if (
            finish != "Paint"
            or name.lower().endswith("lettering")
            or name in {"Limestone walk", "Footings"}
        ):
            continue
        points = data[:, :3].reshape(-1, 3, 3)
        n = np.cross(points[:, 1] - points[:, 0], points[:, 2] - points[:, 0])
        n /= np.maximum(np.linalg.norm(n, axis=1, keepdims=True), 1e-9)
        centres = points.mean(axis=1)
        samples = (0.88 * points + 0.12 * centres[:, None, :] + 0.003 * n[:, None, :]).reshape(-1, 3)
        keys = np.rint(samples * 80).astype(np.int32)
        _, first, inverse = np.unique(keys, axis=0, return_index=True, return_inverse=True)
        weights = []
        for i in first:
            p = Vector(samples[i])
            normal = Vector(n[i // 3])
            if normal.length < 0.5:
                weights.append(1.0)
                continue
            u = normal.orthogonal().normalized()
            v = normal.cross(u)
            occlusion = 0
            for tangent in (u, -u, v, -v):
                d = tree.ray_cast(p, normal + tangent * 1.5, 0.32)[3]
                if d is not None:
                    occlusion += 1 - d / 0.32
            weights.append(1 - 0.103 * occlusion)
        data[:, 3:6] *= np.array(weights)[inverse.ravel(), None]


def material(finish):
    mat = bpy.data.materials.new(PREFIX + finish)
    mat.use_nodes = True
    nodes = mat.node_tree.nodes
    if finish == "Glass":
        p = nodes.get("Principled BSDF")
        p.inputs["Transmission Weight"].default_value = 1
        p.inputs["Roughness"].default_value = 0
        p.inputs["IOR"].default_value = 1.45
        p.inputs["Base Color"].default_value = (0.95, 0.985, 1, 1)
        mat["village_clear_glass"] = True
    else:
        nodes.clear()
        shader = nodes.new("ShaderNodeBackground")
        if finish in PRINTS:
            color = nodes.new("ShaderNodeTexImage")
            color.image = PRINTS[finish]
        else:
            color = nodes.new("ShaderNodeVertexColor")
            color.layer_name = "Col"
        mat.node_tree.links.new(color.outputs[0], shader.inputs[0])
        mat.node_tree.links.new(shader.outputs[0], nodes.new("ShaderNodeOutputMaterial").inputs[0])
    return mat


def export(output):
    batches = {k: np.concatenate(v) for k, v in BATCHES.items()}
    print(
        "Stock Pot Exchange", sum(len(v) // 3 for v in batches.values()), "source triangles", flush=True
    )
    shade(batches)
    materials = {name: material(name) for name in ["Paint", "Glass", *PRINTS]}
    bpy.ops.object.select_all(action="DESELECT")
    for (room, finish, solid), data in batches.items():
        name = PREFIX + room + (" · " + finish if finish != "Paint" else "")
        if not solid and finish == "Paint" and (room, finish, True) in batches:
            name += " · props"
        mesh = bpy.data.meshes.new(name)
        count = len(data)
        mesh.vertices.add(count)
        mesh.vertices.foreach_set("co", data[:, :3].astype("f").ravel())
        mesh.loops.add(count)
        mesh.loops.foreach_set("vertex_index", np.arange(count, dtype="i"))
        mesh.polygons.add(count // 3)
        mesh.polygons.foreach_set("loop_start", np.arange(0, count, 3, dtype="i"))
        mesh.materials.append(materials[finish])
        if finish == "Paint":
            col = mesh.color_attributes.new(name="Col", type="BYTE_COLOR", domain="CORNER")
            rgba = np.column_stack((np.clip(data[:, 3:6], 0, 1), np.ones(count)))
            col.data.foreach_set("color", rgba.astype("f").ravel())
        if finish in PRINTS:
            mesh.uv_layers.new().data.foreach_set("uv", data[:, 6:].astype("f").ravel())
        mesh.update()
        obj = bpy.data.objects.new(name, mesh)
        SCENE.collection.objects.link(obj)
        obj["walkable"] = solid
        if not solid and room in {"Interior lettering", "Island", "Pantry", "Stockroom", "Studio"}:
            obj["stockPotDetail"] = True
        obj.select_set(True)
    bpy.ops.export_scene.gltf(
        filepath=output,
        use_selection=True,
        export_format="GLB",
        export_extras=True,
        export_vertex_color="ACTIVE",
        export_normals=False,
        export_animations=False,
    )


wayfinder()
collect()
approach()
export(sys.argv[-1])
