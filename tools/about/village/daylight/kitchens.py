"""Batch the editable Explore buildings for a disposable web export."""

import sys
from collections import defaultdict
from pathlib import Path

import bpy
import numpy as np

from stock_pot import array, batch_object, material, prepare, shade, triangle_corners

sys.path.insert(
    0, str(Path(__file__).resolve().parents[4] / "assets/models/explore-studies/source")
)
from studio import shell

HOUSES = {
    "basic": ("Apricot Villa", "Apricot Villa"),
    "gino": ("Ham & Cheese", "Ham & Cheese"),
    "onyo": ("French Alliums", "French Alliums"),
    "nino": ("Nino’s Ristorante & Cleaning", "Nino’s"),
    "pizza": ("Just One More Slice", "Just One More Slice"),
    "chicken": ("Immeasurable Chicken", "Immeasurable Chicken"),
}


def simplify_profiles(source):
    """Retain the outlines of turned props with fewer radial samples at small sizes."""
    for obj in source.all_objects:
        if obj.type != "MESH" or not obj.data.name.startswith("Profile"):
            continue
        mesh = obj.data
        n = len(mesh.polygons[0].vertices)
        if n < 12 or len(mesh.materials) != 1:
            continue
        width = sorted(obj.dimensions)[1]
        ball = n == 20 and len(mesh.vertices) == 260
        sides = min(n, 8 if width < 0.07 else 12 if width < 0.2 else 24)
        if sides == n and not ball:
            continue
        rings = [
            tuple(
                tuple(mesh.vertices[i + round(j * n / sides)].co) for j in range(sides)
            )
            for i in range(0, len(mesh.vertices), n)
        ]
        # The tiny ellipsoids used for herbs and ingredients have 13 latitudes.
        if ball:
            rings = rings[:: 3 if width < 0.07 else 2]
        mat = mesh.materials[0]
        obj.data = shell(tuple(rings), mat, True)
        if not obj.data.materials:
            obj.data.materials.append(mat)


def egg_poses(source, batch):
    """Keep the animated shells instanced in the browser, with Blender's exact starting poses."""
    eggs = sorted(
        (obj for obj in source.all_objects if "egg_index" in obj),
        key=lambda obj: obj["egg_index"],
    )
    if [obj["egg_index"] for obj in eggs] != list(range(80)):
        raise ValueError("Expected 8 plated eggs and three trays of 24")
    pivot = eggs[0].parent
    x, y, z = pivot.location
    batch["kitchenPose"] = [x, z, -y, pivot.rotation_euler.z]
    poses = []
    for egg in eggs:
        # Convert Blender coordinates to glTF's Y-up coordinate system.
        x, y, z = egg.location
        q = egg.rotation_euler.to_quaternion()
        poses.extend([x, z, -y, q.x, q.z, -q.y, q.w, *egg.data.materials[0].diffuse_color[:3]])
    batch["eggPoses"] = [round(n, 6) for n in poses]


def bake_kitchen(source, prefix):
    simplify_profiles(source)
    prepare(source)
    graph = bpy.context.evaluated_depsgraph_get()
    parts = defaultdict(list)
    prints = {}
    for group in (source, *source.children):
        for obj in group.objects:
            if obj.type not in {"MESH", "CURVE", "FONT"} or obj.hide_render:
                continue
            evaluated = obj.evaluated_get(graph)
            mesh = evaluated.to_mesh()
            try:
                if not mesh.polygons:
                    continue
                points, normals, slots, corners = triangle_corners(evaluated, mesh)
                label, solid = obj["batch"], obj["walkable"]
                for index in np.unique(slots):
                    mat = mesh.materials[index]
                    shader = mat.node_tree.nodes["Principled BSDF"]
                    mask = slots == index
                    image = next(
                        (
                            n.image
                            for n in mat.node_tree.nodes
                            if n.type == "TEX_IMAGE" and n.image and not n.image.name.startswith(("wood", "linen", "stone"))
                        ),
                        None,
                    )
                    if image and mesh.uv_layers.active:
                        prints[image.name] = image
                        uv = array(mesh.uv_layers.active.data, "uv", 2)[corners[mask]]
                        parts[label, image.name, False].append(
                            np.column_stack((points[mask], np.ones_like(points[mask]), uv))
                        )
                        continue
                    finish = "Paint"
                    color = np.asarray(mat.diffuse_color[:3])
                    if not shader.inputs["Base Color"].is_linked:
                        color = np.asarray(shader.inputs["Base Color"].default_value[:3])
                    # Bake a soft key and a sky fill, retaining the base tint of
                    # the study's tiled surfaces without adding texture downloads.
                    light = 0.83 + normals[mask] @ np.array([-0.17, -0.12, 0.29])
                    if (
                        obj.type == "FONT"
                        or shader.inputs["Emission Strength"].default_value > 0.1
                    ):
                        light[:] = 1.1
                    elif (
                        shader.inputs["Transmission Weight"].default_value > 0.1
                        or shader.inputs["Alpha"].default_value < 0.8
                    ):
                        finish = "Glass"
                    parts[label, finish, solid].append(
                        np.column_stack((points[mask], light[:, None] * color))
                    )
            finally:
                evaluated.to_mesh_clear()
    batches = {k: np.concatenate(v) for k, v in parts.items()}
    print(
        prefix,
        sum(len(v) // 3 for v in batches.values()),
        "source triangles",
        flush=True,
    )
    shade(batches)
    materials = {
        kind: material(kind, prints, prefix + " · ") for kind in {k[1] for k in batches}
    }
    for (label, finish, solid), data in batches.items():
        name = f"{prefix} · {label}"
        if not solid and (label, finish, True) in batches:
            name += " · props"
        if finish != "Paint":
            name += " · " + finish
        obj = batch_object(name, data, finish, materials[finish], solid)
        if label == "Eggs":
            egg_poses(source, obj)
        bpy.context.scene.collection.objects.link(obj)
        yield obj
