"""Apricot Villa, built around the original Basic Culinary Institute room."""

from math import cos, pi, sin, tau
from random import Random

import bmesh
import bpy
from mathutils import Vector

from basic import depth, height, width
from studio import ball, box, disc, group, mat, profile, put, rod, text, tube

cream = "fff2d9"
apricot = "f3d59e"
honey = "d8ac74"
clay = "c75b36"
teal = "1c837b"
pine = "104c47"
blue = "1662ac"
steel = "293d43"
glass = mat("496975", metal=0.26, rough=0.23)
brass = mat("efba50", metal=0.55)
timber = "a55b36"
rng = Random(4)
door = -1.60
front = -depth / 2 - 0.10
garage = -4.16
garage_y = -1.59


def arc(x, y, z, r):
    return [(x + r * cos(t * pi / 32), y, z + r * sin(t * pi / 32)) for t in range(33)]


def arch(name, x, y, z, radius, outer, d, c, *, flat_top=False):
    """Extrude the upper half ring. The vault has a level top."""
    inside = arc(x, y, z, radius)
    outside = (
        arc(x, y, z, outer) if not flat_top else [(u, y, outer) for u, _, _ in inside]
    )
    # Span the opening with quads so the underside is continuous at eye level.
    span = len(inside)
    vertices = inside + outside
    vertices += [(u, v + d, w) for u, v, w in vertices]
    faces = []
    for i in range(span - 1):
        j = i + span
        faces.extend(
            (
                (i, j, j + 1, i + 1),
                (i + 1 + 2 * span, j + 1 + 2 * span, j + 2 * span, i + 2 * span),
                (i, i + 1, i + 1 + 2 * span, i + 2 * span),
                (j, j + 2 * span, j + 1 + 2 * span, j + 1),
            )
        )
    faces += [
        (0, 2 * span, 3 * span, span),
        (span - 1, 2 * span - 1, 4 * span - 1, 3 * span - 1),
    ]
    mesh = bpy.data.meshes.new(name)
    mesh.from_pydata(vertices, [], faces)
    mesh.update()
    return put(name, (0, 0, 0), mesh, c)


def round_top(name, x, y, z, r, d, c):
    rings = tuple(tuple((u, v, w) for u, v, w in arc(x, Y, z, r)) for Y in (y + d, y))
    return profile(name, (0, 0, 0), rings, c)


group("Exterior • Apricot render")
# Exterior skins stop at the kitchen walls. Keep the original 1.2 m doorway.
for x, w in [(-2.35, 0.30), (0.75, 3.50)]:
    box("Porch return", (x, front + 0.05, 1.4), (w, 0.10, 2.8), apricot)
    box("Stone base", (x, front - 0.017, 0.088), (w, 0.048, 0.176), honey)
box("Door header", (door, front + 0.05, 2.525), (1.2, 0.1, 0.55), apricot)
for s in (-1, 1):
    box("Stucco", (s * (width / 2 + 0.05), 0, 1.40), (0.10, depth, 2.80), apricot)
    box("Plinth", (s * 2.513, 0, 0.088), (0.039, depth, 0.176), honey)
box("Rear stucco", (0, 2.15, 1.4), (5, 0.1, 2.8), apricot)
box("Rear plinth", (0, 2.22, 0.088), (5, 0.042, 0.176), honey)
box("Foundation", (0, 0, -0.075), (5, 4.4, 0.075), honey)
for x in (-2.45, 2.45):
    rod("Rainwater pipe", (x, 2.28, 0.11), (x, 2.28, 2.788), 0.048, teal)
    for z in (0.24, 1.96, 2.671):
        disc("Pipe collar", (x, 2.28, z), 0.059, 0.057, pine)

group("Exterior • Arched windows")
for x in (0.365, 1.605):
    # Glazing is a stylised reflection, like the other Explore buildings.
    z = 1.946
    box("Recess", (x, front - 0.046, 1.331), (1.035, 0.111, 1.231), pine)
    round_top("Fanlight surround", x, front - 0.107, z, 0.517, 0.112, pine)
    box("Window glass", (x, front - 0.111, 1.36), (0.901, 0.061, 1.208), glass)
    round_top("Fanlight glass", x, front - 0.146, z, 0.448, 0.049, glass)
    arch("Curved sash", x, front - 0.191, z, 0.443, 0.51, 0.079, teal)
    for sign in [-1, 1]:
        box(
            "Sash stile",
            (x + sign * 0.478, front - 0.153, 1.359),
            (0.076, 0.083, 1.19),
            teal,
        )
        box(
            "Reflected sky",
            (x + sign * 0.223, front - 0.147, 1.697),
            (0.419, 0.01, 0.426),
            "7299a0",
            0.001,
        )
    box("Mullion", (x, front - 0.174, 1.366), (0.052, 0.077, 1.176), teal)
    for h in (0.785, 1.576, z):
        box("Glazing bar", (x, front - 0.183, h), (1.027, 0.084, 0.071), teal)
    box("Sill", (x, front - 0.146, 0.712), (1.146, 0.34, 0.122), pine, 0.018)
    box("Sill cap", (x, front - 0.15, 0.764), (1.184, 0.367, 0.057), teal)
# The outside blind matches the existing sink blind centre and width.
box("Window jamb", (2.534, 0.43, 1.656), (0.115, 2.992, 1.567), cream)
box("Sink glazing", (2.606, 0.43, 1.656), (0.046, 2.856, 1.437), glass)
box("Drawn blind", (2.636, 0.43, 1.735), (0.019, 2.82, 1.23), "ccd5cc")
for s in (-1, 1):
    box("Window divider", (2.659, 0.43 + s * 0.475, 1.656), (0.058, 0.067, 1.46), cream)
box("Stone ledge", (2.591, 0.43, 0.885), (0.27, 3.076, 0.098), cream)

group("Exterior • Timber garage")
box("Sealed garage", (garage, 0.295, 1.343), (3.349, 3.77, 2.686), apricot, 0.029)
box("Door recess", (garage, garage_y - 0.042, 1.167), (2.924, 0.109, 2.385), "573624")
for j in range(19):
    box(
        "Cedar slat",
        (garage + (j - 9) * 0.151, garage_y - 0.118, 1.159),
        (0.14, 0.064, 2.317),
        rng.choice(("985031", "ac6037", "a55830", "995634")),
        0.008,
        finish="wood",
    )
for s in (-1, 1):
    box(
        "Garage trim",
        (garage + s * 1.496, garage_y - 0.114, 1.2),
        (0.124, 0.128, 2.4),
        cream,
    )
box("Garage header", (garage, garage_y - 0.116, 2.386), (3.118, 0.146, 0.132), cream)
box("Pull", (garage, garage_y - 0.203, 0.351), (0.294, 0.067, 0.057), steel)
for x in (-5.253, -4.547):
    box("Air vent", (x, 2.203, 2.166), (0.624, 0.07, 0.383), pine)
    for j in range(5):
        box("Vent slat", (x, 2.253, 2.018 + 0.071 * j), (0.599, 0.041, 0.042), teal)

group("Exterior • Vaulted porch")
spring = 1.959
for s in (-1, 1):
    x = door + s * 0.858
    box("Porch pier", (x, -2.781, spring / 2), (0.244, 1.166, spring), apricot)
    box("Footing", (x, -2.79, 0.096), (0.281, 1.214, 0.192), honey)
    box("Impost", (x, -2.79, spring - 0.047), (0.294, 1.211, 0.094), cream)
    box("Jamb", (door + s * 0.602, -2.164, 1.131), (0.084, 0.183, 2.262), blue)
arch("Barrel vault", door, -3.364, spring, 0.736, 2.843, 1.166, apricot, flat_top=True)
arch("Arch trim", door, -3.392, spring, 0.729, 0.829, 0.059, cream)
for side in (-1, 1):
    box(
        "Porch spandrel",
        (door + side * 0.858, -2.781, 2.398),
        (0.244, 1.166, 0.884),
        apricot,
    )
box("Screen header", (door, -2.196, 2.234), (1.271, 0.114, 0.095), blue)
box("Entry paving", (door, -2.762, -0.032), (1.473, 1.334, 0.064), cream)
box("Coir mat", (door, -2.544, 0.012), (0.949, 0.494, 0.024), "b5773e", finish="linen")
text("WELCOME", (door, -2.544, 0.025), 0.091, "58341f").rotation_euler.x = 0
# The screen is hinged on the left and parked along the reveal.
x, y = -2.228, -2.777
for s in (-1, 1):
    box("Screen stile", (x, y + s * 0.525, 1.104), (0.063, 0.085, 2.16), blue)
    box("Blue panel", (x, y + s * 0.235, 0.427), (0.034, 0.426, 0.657), "114c8d")
    box("Panel bevel", (x + 0.02, y + s * 0.235, 0.427), (0.019, 0.372, 0.59), blue)
for z in (0.082, 0.801, 2.149):
    box("Screen rail", (x, y, z), (0.066, 1.079, 0.109), blue)
for k in range(-5, 6):
    for s in (-1, 1):
        lo = max(-0.489, k * 0.198 - 0.636)
        hi = min(0.489, k * 0.198 + 0.636)
        rod(
            "Diamond mesh",
            (x, y + lo, 1.474 + s * (lo - k * 0.198)),
            (x, y + hi, 1.474 + s * (hi - k * 0.198)),
            0.008,
            "669ac2",
            6,
        )
ball("Knob", (x + 0.055, y - 0.518, 1.031), (0.064,) * 3, brass)
for z in (0.286, 1.857):
    disc("Hinge", (x, -2.203, z), 0.031, 0.153, brass)
# A brass egg plaque on the outside of the right pier.
box("Plaque frame", (-0.726, -3.396, 1.417), (0.213, 0.054, 0.441), pine)
box("Plaque", (-0.726, -3.429, 1.417), (0.191, 0.025, 0.409), brass)
ball("Emblem", (-0.726, -3.459, 1.476), (0.062, 0.021, 0.085), cream)
text("BASIC", (-0.726, -3.449, 1.319), 0.052, pine)
box("Porch lantern", (-0.376, -2.284, 1.708), (0.152, 0.193, 0.353), steel)
box("Milk glass", (-0.376, -2.391, 1.701), (0.13, 0.09, 0.249), mat("ffda87", glow=1.8))
box("Lantern hood", (-0.376, -2.359, 1.862), (0.204, 0.216, 0.068), pine)


def tile_slope(a, b, c, d, rows):
    """Taper courses at the hips. Keep all tiles on a slope in one mesh."""
    a, b, c, d = map(Vector, (a, b, c, d))
    vertices, faces, colors = [], [], []
    for i in range(rows):
        low = i / rows
        high = min(1, (i + 1.03) / rows)
        left, right = a.lerp(d, low), b.lerp(c, low)
        top_left, top_right = a.lerp(d, high), b.lerp(c, high)
        count = max(1, round((right - left).length / 0.29))
        for j in range(count):
            start = (j + 0.011) / count
            end = (j + 0.989) / count
            edge = [
                left.lerp(right, start),
                left.lerp(right, end),
                top_left.lerp(top_right, end),
            ]
            if (top_left - top_right).length > 0.001:
                edge.append(top_left.lerp(top_right, start))
            n = len(edge)
            offset = len(vertices)
            for dz in (-0.067, 0.026):
                vertices.extend(
                    (v.x, v.y, v.z + dz + (0.021 if k < 2 else 0))
                    for k, v in enumerate(edge)
                )
            faces.append(tuple(reversed(range(offset, offset + n))))
            faces.append(tuple(range(offset + n, offset + 2 * n)))
            for k in range(n):
                p, q = offset + k, offset + (k + 1) % n
                faces.append((p, q, q + n, p + n))
            colors.extend([rng.randrange(4)] * (n + 2))
    mesh = bpy.data.meshes.new("Terracotta")
    mesh.from_pydata(vertices, [], faces)
    for c in (clay, "d3653a", "c55831", "cb5e39"):
        mesh.materials.append(mat(c))
    mesh.polygons.foreach_set("material_index", colors)
    mesh.update()
    put("Lapped tiles", (0, 0, 0), mesh)


def hip(x, y, w, d, z, h):
    corners = [
        (x + s * w / 2, y + t * d / 2, z)
        for s, t in ((-1, -1), (1, -1), (1, 1), (-1, 1))
    ]
    ridge = [(x + s * max(0.09, (w - d) / 2), y, z + h) for s in (-1, 1)]
    ends = [ridge[0], ridge[1], ridge[1], ridge[0]]
    for i in range(4):
        j = (i + 1) % 4
        a, b = corners[i], corners[j]
        tile_slope(a, b, ends[j], ends[i], round(d / 0.537))
        rod("Hip roll", a, ends[i], 0.089, "da7547", 12)
        ball("Hip end", a, (0.089, 0.089, 0.089), clay)
        box(
            "Eaves",
            ((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, z - 0.068),
            (abs(a[0] - b[0]) + 0.092, abs(a[1] - b[1]) + 0.092, 0.148),
            cream,
        )
    rod("Ridge cap", *ridge, 0.104, "d77647", 16)


group("Exterior • Garage roof")
box("Garage soffit", (garage, 0.295, 2.667), (3.628, 3.983, 0.095), cream)
hip(garage, 0.295, 3.81, 4.23, 2.745, 0.848)

roof = group("Exterior • Lift-off roof")
box("Plaster ceiling", (0, 0, height + 0.048), (4.878, 4.295, 0.096), "f8f0df", 0.006)
box("Roof bed", (0, 0, 2.766), (5.36, 4.774, 0.083), cream)
hip(0, 0, 5.505, 4.939, 2.863, 1.076)
# The little gable extends into the main hip, with a louvred round vent.
profile(
    "Gable",
    (door, 0, 0),
    tuple(((-1, y, 2.823), (1, y, 2.823), (0, y, 3.473)) for y in (-2.12, -3.367)),
    apricot,
)
peak = (door, -3.553, 3.542)
back = (door, -0.986, 3.542)
for s in [-1, 1]:
    a = (door + s * 1.15, -3.553, 2.817)
    b = (door + s * 1.15, -0.986, 2.817)
    corners = (a, b, back, peak) if s == 1 else (b, a, peak, back)
    tile_slope(*corners, rows=5)
    rod("Verge roll", a, peak, 0.086, clay, 12)
    box("Porch fascia", (door + s * 1.147, -2.42, 2.766), (0.086, 2.231, 0.134), cream)
rod("Porch ridge", peak, back, 0.086, "dc7849")
rod("Vent rim", (door, -3.35, 3.042), (door, -3.419, 3.042), 0.168, teal, 32)
rod("Vent", (door, -3.42, 3.042), (door, -3.426, 3.042), 0.135, pine, 32)
for j in range(-2, 3):
    box(
        "Louvre",
        (door, -3.446, 3.042 + j * 0.046),
        (2 * (0.134**2 - (j * 0.046) ** 2) ** 0.5, 0.03, 0.02),
        teal,
    )

group("Exterior • Front garden")
# The lawn and paths are at the same datum as the tiled kitchen.
box("Lawn", (-1.44, -1.29, -0.091), (11.9, 10.46, 0.142), "85a557", 0.05)
for i in range(5):
    for sign in (-1, 1):
        box(
            "Concrete drive",
            (garage + sign * 0.789, -2.071 - i * 0.977, -0.039),
            (1.567, 0.966, 0.078),
            "dccbb1",
            0.01,
            finish="stone",
        )
for j in range(5):
    box(
        "Front walk",
        (door, -3.738 - j * 0.616, -0.038),
        (1.312, 0.601, 0.076),
        "dfd1bd",
        0.009,
        finish="stone",
    )
for j in range(12):
    box(
        "Kerb",
        (-1.44 + (j - 5.5) * 0.981, -6.433, -0.046),
        (0.965, 0.197, 0.091),
        "c2b7a5",
    )
for l, r in [(-7.03, -6.185), (0.066, 4.105)]:
    y = -5.824
    box("Boundary", ((l + r) / 2, y, 0.181), (r - l, 0.222, 0.392), honey)
    for j in range(3):
        lo = l - (j % 2) * 0.187
        while lo < r:
            a, b = max(lo, l), min(r, lo + 0.374)
            if b - a > 0.02:
                box(
                    "Brick",
                    ((a + b) / 2, y, 0.059 + 0.127 * j),
                    (b - a - 0.01, 0.251, 0.119),
                    rng.choice((apricot, "edca93", "f8daa2")),
                )
            lo += 0.374
    box("Coping", ((l + r) / 2, y, 0.411), (r - l, 0.299, 0.078), cream)
    for x in [l, r]:
        box("Gatepost", (x, y, 0.274), (0.34, 0.337, 0.589), apricot)
        box("Post cap", (x, y, 0.61), (0.411, 0.407, 0.104), cream)

# Share the low-poly foliage geometry between shrubs and trees.
greens = ("336955", "51836c", "77a68b")


def foliage_mesh(c):
    mesh = bpy.data.meshes.new("Leaf cluster")
    bm = bmesh.new()
    bmesh.ops.create_icosphere(bm, subdivisions=2, radius=1)
    bm.to_mesh(mesh)
    bm.free()
    mesh.materials.append(mat(c))
    return mesh


foliage = [foliage_mesh(c) for c in greens]


def cluster(x, y, z, r, h=1):
    leaf = put("Leaves", (x, y, z), rng.choice(foliage))
    leaf.scale = (r, 0.93 * r, h * r)
    leaf.rotation_euler.z = rng.random() * tau


def shrub(x, y, r):
    for i in range(5):
        a = tau * i / 5
        cluster(
            x + r * 0.42 * cos(a),
            y + r * 0.45 * sin(a),
            r * 0.4,
            r * rng.uniform(0.45, 0.65),
        )
    for j in range(9):
        a = j * 2.4
        ball(
            "Flower",
            (
                x + r * 0.71 * cos(a),
                y + r * 0.71 * sin(a),
                r * rng.uniform(0.67, 1.004),
            ),
            (0.058, 0.058, 0.048),
            rng.choice((cream, "ed805f", "fabe55")),
        )


for x, y in [(-7.023, 1.515), (3.564, 3.041)]:
    rod("Trunk", (x, y, -0.041), (x + 0.157, y, 2.467), 0.113, timber)
    for j in range(6):
        a = 2.4 * j
        p = (x + 0.441 * sin(a), y + 0.52 * cos(a), 2.268 + 0.2 * j)
        rod("Branch", (x, y, 1.312), p, 0.063, timber)
        cluster(*p, 0.841, 1.134)
    cluster(x, y, 3.412, 0.819, 1.107)
for x, y in [
    (3.872, 0.842),
    (3.562, 0.031),
    (-6.919, -1.222),
    (-6.653, -3.862),
    (-6.461, -4.944),
    (0.134, -3.874),
    (3.538, -4.546),
]:
    shrub(x, y, 0.567 + rng.random() * 0.147)
for j in range(6):
    shrub(-0.024 + j * 0.465, -3.126, 0.361)
for j in range(27):
    x, y = rng.uniform(0.224, 3.627), rng.uniform(-5.476, -4.415)
    for a in (0, 2.094, 4.189):
        rod(
            "Grass",
            (x, y, -0.02),
            (x + 0.066 * cos(a), y + 0.066 * sin(a), rng.uniform(0.06, 0.185)),
            0.017,
            rng.choice(greens),
            5,
        )

group("Exterior • Egg deliveries")


def carton(x, y, z):
    box("Egg flat", (x, y, z), (0.467, 0.284, 0.084), "c3b189", 0.025)
    box("Card rim", (x, y, z + 0.025), (0.489, 0.298, 0.028), "ede0b6")
    for u in (-1.5, -0.5, 0.5, 1.5):
        for v in (-1, 1):
            ball(
                "Delivery shell",
                (x + u * 0.11, y + v * 0.065, z + 0.056),
                (0.046, 0.046, 0.063),
                rng.choice((cream, "eac08f", "efd1b0")),
            )


# Recycling bin next to the blind, with its lid propped open.
box("Wheelie bin", (3.014, -2.189, 0.441), (0.547, 0.561, 0.811), "25674b", 0.038)
for s in (-1, 1):
    rod(
        "Bin wheel",
        (3.014 + s * 0.233, -2, 0.104),
        (3.014 + s * 0.334, -2, 0.104),
        0.122,
        steel,
    )
box("Bin lip", (3.014, -2.189, 0.857), (0.596, 0.615, 0.091), "337757")
box(
    "Bin lid", (3.014, -1.801, 1.148), (0.602, 0.067, 0.613), "efb735", 0.021
).rotation_euler.x = -0.29
for j in range(3):
    carton(3.014 + 0.037 * (-1) ** j, -2.197, 0.952 + 0.128 * j)
text("12", (3.014, -2.478, 0.612), 0.175, cream)

# A stack of deliveries on the step, clear of the gate and the path.
box("Parcel stone", (-0.41, -2.846, 0.024), (0.556, 0.429, 0.091), "ead5aa")
for j in range(3):
    carton(-0.41, -2.846, 0.113 + 0.126 * j)

group("Exterior • Hose and pressure washer")
rod("Reel axle", (2.49, -1.592, 0.98), (2.797, -1.592, 0.98), 0.088, steel)
for j in range(4):
    tube(
        "Hose loop",
        [
            (
                2.605 + 0.049 * j,
                -1.592 + 0.307 * cos(a * pi / 16),
                0.98 + 0.32 * sin(a * pi / 16),
            )
            for a in range(33)
        ],
        0.025,
        teal,
    )
tube(
    "Trailing hose",
    [
        (2.752, -1.592, 0.666),
        (2.752, -1.592, 0.137),
        (2.964, -1.417, 0.012),
        (3.036, -1.183, 0.012),
        (2.926, -0.893, 0.012),
    ],
    0.024,
    teal,
)
rod("Nozzle", (2.926, -0.893, 0.03), (2.87, -0.719, 0.031), 0.047, brass)
# Compact washer beside the garage with a looped lead and a wand.
for s in (-1, 1):
    rod(
        "Washer wheel",
        (-6.16 + 0.156 * s, -1.866, 0.096),
        (-6.16 + 0.236 * s, -1.866, 0.096),
        0.116,
        steel,
    )
    rod(
        "Handle upright",
        (-6.16 + 0.14 * s, -1.845, 0.386),
        (-6.16 + 0.14 * s, -1.781, 0.956),
        0.022,
        steel,
    )
rod("Grip", (-6.323, -1.781, 0.956), (-5.997, -1.781, 0.956), 0.042, steel)
box("Washer base", (-6.16, -1.929, 0.172), (0.397, 0.386, 0.146), steel, 0.036)
box("Washer case", (-6.16, -1.922, 0.429), (0.355, 0.33, 0.574), "ecac27", 0.076)
for i in range(5):
    box(
        "Washer grille", (-6.16, -2.093, 0.277 + 0.04 * i), (0.227, 0.022, 0.021), steel
    )
rod("Pressure dial", (-6.16, -2.06, 0.557), (-6.16, -2.126, 0.557), 0.074, steel)
rod("Spray wand", (-6.353, -1.908, 0.27), (-6.456, -1.94, 1.169), 0.024, steel)
rod("Wand tip", (-6.456, -1.94, 1.169), (-6.467, -1.95, 1.259), 0.037, "c4442c")
for j in range(3):
    tube(
        "Lead",
        [
            (
                -6.156 + 0.134 * cos(a * pi / 16),
                -1.748 + j * 0.03,
                0.593 + 0.275 * sin(a * pi / 16),
            )
            for a in range(33)
        ],
        0.017,
        steel,
    )

group("Exterior • Mail and mishap")
box(
    "Mailbox post",
    (-0.393, -5.545, 0.432),
    (0.146, 0.146, 0.902),
    timber,
    finish="wood",
)
box("Post box", (-0.393, -5.545, 0.971), (0.472, 0.449, 0.36), teal, 0.049)
box("Cap", (-0.393, -5.545, 1.166), (0.519, 0.502, 0.074), cream)
box("Slot", (-0.393, -5.78, 1.013), (0.387, 0.028, 0.086), steel)
text("12", (-0.393, -5.775, 0.891), 0.102, cream)
for j in range(3):
    x = -0.476 + j * 0.079
    obj = box(
        "Delivery slip",
        (x, -5.872 - 0.013 * j, 1.049),
        (0.138, 0.241, 0.008),
        cream,
        0.002,
        angle=0.23 * j - 0.19,
    )
    obj.rotation_euler.x = -0.267
    ink = text("EGGS", (0, 0, 0), 0.037, pine)
    ink.parent = obj
    ink.location = (0, -0.061, 0.005)
    ink.rotation_euler = (0, 0, 0)
box("Signal", (-0.145, -5.55, 1.165), (0.027, 0.051, 0.372), steel)
box("Flag", (-0.145, -5.6, 1.32), (0.037, 0.166, 0.102), "c44631")
for j in range(4):
    ball(
        "Albumen",
        (-3.661 + 0.078 * cos(1.69 * j), -5.119 + 0.083 * sin(1.69 * j), 0.012),
        (0.13, 0.116, 0.013),
        cream,
    )
ball("Spilled yolk", (-3.66, -5.112, 0.029), (0.084, 0.084, 0.052), "ffb00e")
