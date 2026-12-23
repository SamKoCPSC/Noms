"""Shared metre-scale primitives for the standalone pizza shop exterior studies."""

from functools import lru_cache
from math import cos, pi, sin, tau

import bpy
from mathutils import Vector

scene = bpy.context.scene
active = scene.collection
cutaway = []


def group(name, cut=False):
    global active
    active = bpy.data.collections.new(name)
    scene.collection.children.link(active)
    if cut:
        cutaway.append(active)
    return active


def rgb(c):
    return tuple((int(c.lstrip("#")[i : i + 2], 16) / 255) ** 2.2 for i in (0, 2, 4))


@lru_cache(None)
def mat(c, metal=0, rough=0.47, glow=0):
    m = bpy.data.materials.new(c)
    m.use_nodes = True
    m.diffuse_color = (*rgb(c), 1)
    shader = m.node_tree.nodes.get("Principled BSDF")
    shader.inputs["Base Color"].default_value = m.diffuse_color
    shader.inputs["Metallic"].default_value = metal
    shader.inputs["Roughness"].default_value = rough
    if glow:
        shader.inputs["Emission Color"].default_value = m.diffuse_color
        shader.inputs["Emission Strength"].default_value = glow
    return m


def put(name, pos, data, c=None):
    obj = bpy.data.objects.new(name, data)
    active.objects.link(obj)
    obj.location = pos
    if c is not None and not data.materials:
        data.materials.append(mat(c) if isinstance(c, str) else c)
    return obj


@lru_cache(None)
def shell(rings, c, smooth):
    n = len(rings[0])
    faces = [tuple(reversed(range(n)))]
    for i in range(len(rings) - 1):
        for j in range(n):
            a, b = i * n + j, i * n + (j + 1) % n
            faces.append((a, b, b + n, a + n))
    faces.append(tuple(range((len(rings) - 1) * n, len(rings) * n)))
    mesh = bpy.data.meshes.new("Profile")
    mesh.from_pydata([v for ring in rings for v in ring], [], faces)
    mesh.update()
    if smooth:
        for poly in mesh.polygons[1:-1]:
            poly.use_smooth = True
    return mesh


def profile(name, pos, rings, c, bevel=0, smooth=False):
    obj = put(name, pos, shell(rings, c, smooth), c)
    if bevel:
        mod = obj.modifiers.new("Eased edges", "BEVEL")
        mod.width = bevel
        mod.segments = 3
        mod.harden_normals = True
        obj.modifiers.new("Face normals", "WEIGHTED_NORMAL")
    return obj


def box(name, pos, dims, c, bevel=0.009, angle=0, *, finish=None):
    w, d, h = dims
    outline = ((-1, -1), (1, -1), (1, 1), (-1, 1))
    rings = tuple(
        tuple((x * w / 2, y * d / 2, z) for x, y in outline) for z in (-h / 2, h / 2)
    )
    if finish:
        c = finish_material(mat(c) if isinstance(c, str) else c, finish)
    obj = profile(name, pos, rings, c, min(bevel, min(dims) * 0.32))
    if finish and not obj.data.uv_layers:
        project_box(obj.data, dims, finish)
    obj.rotation_euler.z = angle
    return obj


def turn(name, pos, rings, c, n=32, bevel=0):
    coords = tuple(
        tuple((r * cos(i * tau / n), r * sin(i * tau / n), z) for i in range(n))
        for z, r in rings
    )
    return profile(name, pos, coords, c, bevel, smooth=n >= 12)


def disc(name, pos, radius, height, c, n=24, bevel=0):
    return turn(name, pos, [(-height / 2, radius), (height / 2, radius)], c, n, bevel)


def rod(name, start, end, radius, c, n=16):
    a, b = Vector(start), Vector(end)
    obj = disc(name, (a + b) / 2, radius, (b - a).length, c, n)
    obj.rotation_euler = (b - a).to_track_quat("Z", "Y").to_euler()
    return obj


def ball(name, pos, radii, c):
    rings = [(sin(i * pi / 12), max(0.001, cos(i * pi / 12))) for i in range(-6, 7)]
    obj = turn(name, pos, rings, c, 20)
    obj.scale = radii
    return obj


def tube(name, list_of_xyz, radius, c):
    curve = bpy.data.curves.new(name, "CURVE")
    curve.dimensions = "3D"
    curve.bevel_depth = radius
    curve.bevel_resolution = 2
    curve.use_fill_caps = True
    path = curve.splines.new("POLY")
    path.points.add(len(list_of_xyz) - 1)
    for p, xyz in zip(path.points, list_of_xyz):
        p.co = (*xyz, 1)
    return put(name, (0, 0, 0), curve, c)


def text(body, pos, size, c, angle=0):
    font = bpy.data.curves.new(body, "FONT")
    font.body = body
    font.size = size
    font.align_x = "CENTER"
    font.align_y = "CENTER"
    font.extrude = 0.001
    obj = put(body, pos, font, c)
    obj.rotation_euler = (pi / 2, 0, angle)
    return obj


def light(name, pos, power, color="ffdfaa", radius=0.25):
    data = bpy.data.lights.new(name, "POINT")
    data.energy = power
    data.color = rgb(color)
    data.shadow_soft_size = radius
    return put(name, pos, data)


# Each room reuses three small tileable surface maps. The wood follows the
# longest edge of each face, so a drawer rail and a door stile differ naturally.
@lru_cache(None)
def surface_map(kind):
    import numpy as np

    size = 384
    y, x = np.mgrid[:size, :size] * (tau / size)
    rng = np.random.default_rng(828)
    if kind == "wood":
        drift = 0.13 * np.sin(x + 0.4 * np.sin(3 * y)) + 0.03 * np.cos(2 * x - 5 * y)
        grain = y + drift
        rings = np.sin(19 * grain + 0.9 * np.sin(4 * grain + 2 * x))
        tone = 0.89 + 0.046 * np.sin(4 * grain) + 0.041 * rings
        tone -= 0.12 * (0.5 + 0.5 * rings) ** 12
        tone += 0.036 * np.sin(83 * grain + 2 * np.sin(5 * x + 7 * y))
    elif kind == "linen":
        tone = 0.94 + 0.035 * np.sin(68 * x) * np.cos(68 * y) + 0.021 * np.sin(136 * y)
        tone += 0.015 * np.sin(136 * x) + 0.01 * np.sin(6 * y + np.sin(3 * x))
    elif kind == "stone":
        tone = 0.93
        for k in (2, 5, 11, 28, 64):
            tone += (
                0.023
                * np.sin(k * x + 2 * np.sin(k * y))
                * np.cos(k * y + np.sin(2 * k * x))
            )
    else:
        raise ValueError(kind)
    tone = np.clip(tone + rng.normal(0, 0.017, x.shape), 0.45, 1)
    rgba = np.ones((size, size, 4), np.float32)
    rgba[:, :, :3] = tone[:, :, None]
    image = bpy.data.images.new(kind, width=size, height=size, alpha=False)
    image.pixels.foreach_set(rgba.ravel())
    image.pack()
    return image


@lru_cache(None)
def finish_material(base, kind):
    m = base.copy()
    m.name = f"{kind} / {base.name}"
    nodes, links = m.node_tree.nodes, m.node_tree.links
    texture = nodes.new("ShaderNodeTexImage")
    texture.image = surface_map(kind)
    texture.location = (-720, 220)
    mix = nodes.new("ShaderNodeMix")
    mix.data_type = "RGBA"
    mix.blend_type = "MULTIPLY"
    mix.inputs[0].default_value = 1
    mix.location = (-390, 220)
    # Keep the tint and map separate so glTF can share an image across colours.
    mix.inputs[6].default_value = base.diffuse_color
    links.new(texture.outputs["Color"], mix.inputs[7])
    links.new(mix.outputs[2], nodes["Principled BSDF"].inputs["Base Color"])
    return m


def project_box(mesh, dims, kind):
    pitch = {"wood": 0.76, "linen": 0.28, "stone": 0.64}[kind]
    uv = mesh.uv_layers.new()
    for face in mesh.polygons:
        normal = max(range(3), key=lambda i: abs(face.normal[i]))
        u, v = sorted((i for i in range(3) if i != normal), key=lambda i: -dims[i])
        for j in face.loop_indices:
            p = mesh.vertices[mesh.loops[j].vertex_index].co
            uv.data[j].uv = (p[u] / pitch, p[v] / pitch)
