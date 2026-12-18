"""Prepare the village's editable Stock Pot Exchange objects for the web export.

Only run in a disposable Blender session. Positions and collision flags come
from the world master. Group the small props by room for streaming and culling.
"""
from collections import defaultdict

import bpy
import numpy as np
from mathutils import Vector
from mathutils.bvhtree import BVHTree

PREFIX = "Stock Pot · "
EXCHANGE = "The Stock Pot Exchange"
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
GLASS = {"Shop windows • clear", "Pantry • clear glass"}


def prepare(shop):
    for obj in shop.all_objects:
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


def triangle_corners(obj, mesh):
    matrix = np.asarray(obj.matrix_world)
    triangles = mesh.loop_triangles
    corners = array(triangles, "loops", 3, np.int32).ravel()
    slots = array(triangles, "material_index", 1, np.int32).repeat(3)
    positions = array(mesh.vertices, "co", 3)
    ids = array(mesh.loops, "vertex_index", 1, np.int32).ravel()[corners]
    xyz = positions[ids] @ matrix[:3, :3].T + matrix[:3, 3]
    normal = array(mesh.corner_normals, "vector", 3)[corners] @ np.linalg.inv(matrix[:3, :3])
    normal /= np.maximum(np.linalg.norm(normal, axis=1, keepdims=True), 1e-8)
    return xyz, normal, slots, corners


def collect(shop):
    batches = defaultdict(list)
    prints = {}

    def batch(name, finish, solid, xyz, rgb, uv=None):
        attributes = (xyz, rgb, uv) if uv is not None else (xyz, rgb)
        batches[name, finish, solid].append(np.column_stack(attributes))

    prepare(shop)
    graph = bpy.context.evaluated_depsgraph_get()
    for group in shop.children:
        number = int(group.name[:2])
        room = next(key for key, ids in ROOMS.items() if number in ids)
        for source in group.all_objects:
            if source.type not in {"MESH", "CURVE", "FONT"} or source.hide_render:
                continue
            solid = source["walkable"]
            obj = source.evaluated_get(graph)
            mesh = obj.to_mesh()
            try:
                if not len(mesh.polygons):
                    continue
                xyz, normal, slots, corners = triangle_corners(obj, mesh)
                for index in np.unique(slots):
                    mat = mesh.materials[index]
                    mask = slots == index
                    points = xyz[mask]
                    image = next((n.image for n in mat.node_tree.nodes if n.type == "TEX_IMAGE"), None)
                    if image:
                        prints[image.name] = image
                        uv = array(mesh.uv_layers.active.data, "uv", 2)[corners[mask]]
                        # Decals share their support's collision. Keep all copies
                        # of a label together in the optional prop layer.
                        batch(room, image.name, False, points, np.ones_like(points), uv)
                    elif mat.name in GLASS:
                        batch(room, "Glass", solid, points, np.ones_like(points))
                    else:
                        # MeshBasicMaterial uses the painted light directly in Three.js.
                        color = np.asarray(mat.diffuse_color[:3])
                        shader = mat.node_tree.nodes.get("Principled BSDF")
                        if shader and not shader.inputs[0].is_linked:
                            color = np.array(shader.inputs[0].default_value[:3])
                        ink = source.type == "FONT"
                        lights = 0.81 + normal[mask] @ np.array([-0.22, -0.12, 0.31])
                        if ink or (shader and shader.inputs["Emission Strength"].default_value > 0.1):
                            lights[:] = 1.08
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
    return {k: np.concatenate(v) for k, v in batches.items()}, prints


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
        if finish != "Paint" or name.lower().endswith("lettering"):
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


def material(finish, prints, prefix=PREFIX):
    mat = bpy.data.materials.new(prefix + finish)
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
        if finish in prints:
            color = nodes.new("ShaderNodeTexImage")
            color.image = prints[finish]
        else:
            color = nodes.new("ShaderNodeVertexColor")
            color.layer_name = "Col"
        mat.node_tree.links.new(color.outputs[0], shader.inputs[0])
        mat.node_tree.links.new(shader.outputs[0], nodes.new("ShaderNodeOutputMaterial").inputs[0])
    return mat


def batch_name(key, batches):
    room, finish, solid = key
    name = PREFIX + room
    if finish != "Paint":
        return name + " · " + finish
    if not solid and (room, finish, True) in batches:
        return name + " · props"
    return name


def batch_object(name, data, finish, mat, solid):
    mesh = bpy.data.meshes.new(name)
    count = len(data)
    mesh.vertices.add(count)
    mesh.vertices.foreach_set("co", data[:, :3].astype("f").ravel())
    mesh.loops.add(count)
    mesh.loops.foreach_set("vertex_index", np.arange(count, dtype="i"))
    mesh.polygons.add(count // 3)
    mesh.polygons.foreach_set("loop_start", np.arange(0, count, 3, dtype="i"))
    mesh.materials.append(mat)
    if finish == "Paint":
        col = mesh.color_attributes.new(name="Col", type="BYTE_COLOR", domain="CORNER")
        rgba = np.column_stack((np.clip(data[:, 3:6], 0, 1), np.ones(count)))
        col.data.foreach_set("color", rgba.astype("f").ravel())
    if data.shape[1] == 8:
        mesh.uv_layers.new().data.foreach_set("uv", data[:, 6:].astype("f").ravel())
    mesh.update()
    obj = bpy.data.objects.new(name, mesh)
    obj["walkable"] = solid
    return obj


def bake_exchange(shop):
    batches, prints = collect(shop)
    print(
        "Stock Pot Exchange", sum(len(v) // 3 for v in batches.values()), "source triangles", flush=True
    )
    shade(batches)
    materials = {name: material(name, prints) for name in ["Paint", "Glass", *prints]}
    for key, data in batches.items():
        room, finish, solid = key
        name = batch_name(key, batches)
        obj = batch_object(name, data, finish, materials[finish], solid)
        bpy.context.scene.collection.objects.link(obj)
        if not solid and room in {"Interior lettering", "Island", "Pantry", "Stockroom", "Studio"}:
            obj["stockPotDetail"] = True
        yield obj
