"""Studio 8 kitchen study. The portable camera marks the inferred shooting lane."""

from functools import lru_cache
from math import cos, pi, sin, tau
from random import Random

from studio import (
    ball,
    box,
    disc,
    group,
    mat,
    profile,
    put,
    rod,
    shell,
    text,
    tube,
    turn,
)

width, depth, height = 8.8, 7, 3.1
eye = ((-0.88, -3.23, 1.63), (-0.41, 0.82, 1.28), 29)
reference = ((-4.16, -2.13, 1.84), (-1.04, 0.27, 1.37), 37)
detail = ((-0.10, -1.10, 1.63), (-0.790, 0.078, 1.008), 25)
side = -1
porcelain, blue, stone, ink = "fff8e8", "99c5ca", "716d6d", "24303c"
steel = mat("bac4c6", metal=0.56)
lemon, mint, cherry = "f6c63f", "c1da9a", "ae274c"

group("01   •   Studio footprint")
box("Studio boards", (0, 0, -0.02), (width, depth, 0.04), "a66b47", 0)
box("Kitchen lino", (-1.03, 0, 0.002), (6.54, 6.78, 0.004), "928786", 0)
box("Transition strip", (2.24, 0, 0.007), (0.04, 6.78, 0.014), steel)
for i in range(12):
    box(
        "Lounge oak",
        (2.345 + i * 0.17, 0, 0.004),
        (0.167, 6.78, 0.008),
        ["925538", "a2633b", "9a5a3e"][i % 3],
        0,
        finish="wood",
    )
box("Left return", (-4.35, 0, 1.55), (0.1, 7, 3.1), "bd8054")
box("Lounge return", (4.35, 0, 1.55), (0.1, 7, 3.1), "e8deb8")
box("Wallpaper return", (1.28, 3.43, 1.55), (1.8, 0.14, 3.1), "f1e6c9")
box("Lounge brickwork", (3.24, 3.43, 1.55), (2.12, 0.14, 3.1), "b77c55")
front = [(-2.84, 2.92), (2.26, 4.08)]
for x, w in front:
    box("Entry sill", (x, -3.44, 0.055), (w, 0.12, 0.11), "826045")
group("Entrance   •   Camera crew", cut=True)
box("Ceiling", (0, 0, height + 0.03), (width, depth, 0.06), "f9efd9")
for x, w in front:
    box("Studio front", (x, -3.44, 1.605), (w, 0.12, 2.99), "ebe2d1")
box("Header", (-0.58, -3.44, 2.73), (1.6, 0.12, 0.74), "ebe2d1")

group("02   •   Rounded river window")
box("Warm brick", (-1.96, 3.46, 1.55), (4.68, 0.08, 3.1), "be8052")
# Shallow theatre flats suggest the opposite bank behind a silver six-pane frame.
box("Sky", (-1.96, 3.4, 1.78), (3.76, 0.03, 1.74), mat("bcdded", glow=0.55))
box("Thames", (-1.96, 3.37, 1.16), (3.76, 0.02, 0.48), "6da2b3")
# The far bank has a long rounded block, a narrow spire and a moored launch.
for x, w, h in [
    (-3.52, 0.64, 0.68),
    (-2.86, 0.64, 0.6),
    (-2.29, 0.46, 0.67),
    (-1.72, 0.66, 0.78),
    (-1.17, 0.42, 0.65),
    (-0.32, 0.47, 0.47),
]:
    box("Far bank", (x, 3.34, 1.4 + h / 2), (w, 0.022, h), "758ca2")
    for k in range(5):
        box(
            "Office glazing",
            (x + (k - 2) * w * 0.19, 3.322, 1.18 + h),
            (0.12 * w, 0.012, 0.17),
            "4c6684",
            0,
        )
ball("Round roof", (-1.72, 3.34, 2.17), (0.33, 0.022, 0.087), "60768d")
box("Church tower", (-0.79, 3.34, 1.745), (0.136, 0.022, 0.69), "6e859c")
turn("Spire", (-0.79, 3.34, 2.09), [(0, 0.066), (0.39, 0.004)], "44546f", 8)
for i in range(16):
    x = -3.62 + 0.22 * i
    ball(
        "Embankment trees",
        (x, 3.25, 1.61 + 0.034 * cos(i * 3)),
        (0.205, 0.045, 0.151 + 0.026 * sin(i)),
        "455751",
    )
for i in range(6):
    ball(
        "Tree at pier",
        (-3.56 + 0.11 * sin(i), 3.25, 1.68 + 0.096 * i),
        (0.17, 0.04, 0.27),
        "425744",
    )
box("Ferry hull", (-1.34, 3.292, 1.30), (0.64, 0.04, 0.075), "324c6b")
box("Ferry cabin", (-1.34, 3.292, 1.374), (0.54, 0.04, 0.073), porcelain)
for i in range(6):
    box(
        "Cabin glass",
        (-1.55 + i * 0.085, 3.265, 1.377),
        (0.066, 0.015, 0.046),
        "52697b",
    )
for i in range(15):
    box(
        "Wake",
        (-2.87 + 0.135 * i, 3.335, 1.14 + 0.061 * sin(i * 4)),
        (0.125, 0.012, 0.007),
        "bad0d6",
        0,
    )
for x in [-2.83, -0.68]:
    box("Glass joint", (x, 3.175, 1.78), (0.009, 0.018, 1.74), porcelain)
for x in [-3.84, -2.59, -1.33, -0.08]:
    box("Mullion", (x, 3.17, 1.78), (0.024, 0.05, 1.74), steel)
box("Cross rail", (-1.96, 3.17, 2.045), (3.76, 0.05, 0.03), steel)
# The lintel and piers are continued around the upper corners.
for x in [-4.07, 0.15]:
    box("Brick pier", (x, 3.24, 1.55), (0.46, 0.34, 3.1), "c58a55")
    for i in range(19):
        box("Mortar", (x, 3.067, 0.1 + i * 0.16), (0.46, 0.008, 0.009), "d6a078", 0)
box("Lintel", (-1.96, 3.24, 2.875), (3.76, 0.34, 0.45), "c58a55")
for sign in [-1, 1]:
    for i in range(12):
        w = 0.32 * (1 - cos((i + 0.5) * pi / 24))
        box(
            "Rounded reveal",
            (
                -1.96 + sign * (1.88 - w / 2),
                3.24,
                2.33 + 0.32 * sin((i + 0.5) * pi / 24),
            ),
            (w, 0.34, 0.043),
            "c58a55",
            0,
        )

group("03   •   Powder-blue units")


def counter(x, y, w, d, count):
    box("Kickboard", (x, y, 0.07), (w - 0.19, d - 0.19, 0.14), "576a6c")
    box("Joinery", (x, y, 0.49), (w - 0.06, d - 0.1, 0.74), "649098")
    box("Stone worktop", (x, y, 0.89), (w, d, 0.06), stone, 0.019, finish="stone")
    for i in range(count):
        cx = x + ((i + 0.5) / count - 0.5) * (w - 0.08)
        for z, h in [(0.416, 0.55), (0.776, 0.15)]:
            box(
                "Door",
                (cx, y - d / 2 + 0.03, z),
                ((w - 0.08) / count - 0.01, 0.046, h),
                blue,
            )
            ball(
                "Knob",
                (cx, y - d / 2 - 0.019, z + h / 2 - 0.068),
                (0.024, 0.024, 0.024),
                steel,
            )


counter(-1.96, 2.73, 4.56, 0.72, 6)
counter(-0.88, 0.18, 3.74, 1.04, 5)
# The mint icebox points into the room. The right-hand grooves belong
# to the side, with a single hinged door facing the kitchen.
angle = -0.61


def cabinet(x, y, z):
    return (
        1.035 + x * cos(angle) - y * sin(angle),
        2.66 + x * sin(angle) + y * cos(angle),
        z,
    )


def panel(name, pos, dims, color):
    box(name, cabinet(*pos), dims, color, 0.012, angle)


panel("Pistachio cabinet", (0, 0, 0.985), (0.91, 0.78, 1.87), mint)
panel("Door", (0, -0.412, 0.994), (0.90, 0.049, 1.84), "d3e5b7")
panel("Side panel", (0.456, 0, 0.997), (0.017, 0.618, 1.666), "b2cd94")
for i in range(7):
    panel("Beadboard", (0.469, -0.27 + i * 0.09, 0.997), (0.014, 0.021, 1.665), mint)
panel("Side rail", (0.484, 0, 0.997), (0.024, 0.657, 0.115), mint)
for z in [0.248, 1.716]:
    panel("Hinge", (0.397, -0.459, z), (0.132, 0.04, 0.062), ink)
    disc("Pivot", cabinet(0.443, -0.451, z), 0.024, 0.111, steel)
panel("Latch", (-0.38, -0.47, 0.973), (0.073, 0.065, 0.194), ink)
panel("Handle", (-0.301, -0.509, 0.97), (0.191, 0.045, 0.049), steel)
panel("Cornice", (0, 0, 1.945), (0.984, 0.88, 0.05), "d4eab8")
panel("Plinth", (0, 0, 0.049), (0.934, 0.807, 0.098), mint)
for x, y, c in [
    (-0.28, -0.18, "5a9ed0"),
    (-0.31, 0.216, "a3cdd2"),
    (0.316, -0.146, "e6cc32"),
    (0.06, -0.26, "e8583f"),
]:
    turn("Serving bowl", cabinet(x, y, 1.97), [(0, 0.063), (0.102, 0.126)], c)
turn(
    "Amber carafe",
    cabinet(0.085, 0.07, 1.97),
    [(0, 0.087), (0.158, 0.087), (0.18, 0.057), (0.264, 0.057)],
    "edba21",
)
# Sink station and appliances revealed in the closing wide shot.
box("Drainboard", (-0.457, 2.719, 0.929), (0.76, 0.502, 0.018), steel)
box("Sink", (-0.462, 2.707, 0.94), (0.548, 0.422, 0.01), "546e76")
tube(
    "Mixer tap",
    [
        (-0.476, 2.976, 0.939),
        (-0.476, 2.976, 1.292),
        (-0.476, 2.947, 1.339),
        (-0.476, 2.827, 1.339),
        (-0.476, 2.79, 1.307),
        (-0.476, 2.79, 1.252),
    ],
    0.018,
    steel,
)
for s in [-1, 1]:
    rod(
        "Mixer valve",
        (-0.476, 2.976, 0.986),
        (-0.476 + 0.097 * s, 2.976, 1.034),
        0.015,
        steel,
    )
disc("Utensil crock", (-1.043, 2.58, 1.019), 0.091, 0.198, "e9ae24")
for i, c in enumerate(["97be35", "96b42c", "507f3f"]):
    rod(
        "Spatula",
        (-1.043, 2.58, 1.05),
        (-1.04 + (i - 1) * 0.068, 2.58, 1.397),
        0.018,
        c,
    )
box("Scale", (-1.465, 2.697, 1.04), (0.24, 0.216, 0.24), "80a075", 0.052)
rod("Dial", (-1.465, 2.587, 1.04), (-1.465, 2.565, 1.04), 0.094, porcelain)
turn("Weighing pan", (-1.465, 2.697, 1.16), [(0, 0.063), (0.1, 0.168)], steel)
box("Mixer foot", (-1.99, 2.679, 0.961), (0.363, 0.235, 0.082), porcelain)
box("Mixer stand", (-1.83, 2.679, 1.114), (0.102, 0.222, 0.317), porcelain)
box("Mixer head", (-1.98, 2.679, 1.305), (0.405, 0.236, 0.156), porcelain, 0.057)
turn(
    "Mixer bowl",
    (-2.054, 2.679, 1),
    [(0, 0.046), (0.055, 0.115), (0.186, 0.122)],
    steel,
)

for j in range(3):
    disc(
        "Cake stand", (-3.61, 2.68, 1.01 + j * 0.13), 0.22 - j * 0.047, 0.015, porcelain
    )
rod("Stand", (-3.61, 2.68, 0.92), (-3.61, 2.68, 1.32), 0.014, steel)
rod("Cup tree", (-3.113, 2.716, 0.92), (-3.113, 2.716, 1.321), 0.014, steel)
for i, c in enumerate([mint, lemon, "a9d5dc", "dedbb1", "e48d85", porcelain]):
    x, z = -3.113 + 0.077 * (-1) ** i, 1.02 + 0.11 * (i // 2)
    rod("Mug", (x, 2.716, z), (x, 2.585, z), 0.054, c)
    rod("Rim", (x, 2.585, z), (x, 2.577, z), 0.042, porcelain)
turn(
    "Juicer",
    (-2.712, 2.674, 0.92),
    [(0, 0.097), (0.18, 0.076), (0.21, 0.12), (0.235, 0.094), (0.293, 0.036)],
    "88c5b1",
)
turn("Jug", (-0.01, 2.72, 0.92), [(0, 0.1), (0.24, 0.057), (0.29, 0.08)], "efbc53")
for i in range(7):
    p = (-0.01 + 0.19 * cos(i * 2.4), 2.72 + 0.13 * sin(i * 2.4), 1.49 + 0.07 * cos(i))
    rod("Stem", (-0.01, 2.72, 1.15), p, 0.008, "597945")
    ball("Bloom", p, (0.078, 0.078, 0.075), porcelain)

group("04   •   Gas hob and cobalt enamel pot")
iron = mat("25242b", metal=0.3, rough=0.42)
polished = mat("dfdede", metal=0.88, rough=0.19)
cobalt = mat("1748ae", metal=0.17, rough=0.22)
box("Flush hob trim", (-2.06, 0.18, 0.926), (1.15, 0.82, 0.012), steel)
box(
    "Black glass",
    (-2.06, 0.18, 0.935),
    (1.132, 0.796, 0.008),
    mat("151522", rough=0.21),
)
for x in [-2.35, -1.8]:
    for y in [-0.02, 0.38]:
        disc("Drip tray", (x, y, 0.94), 0.106, 0.004, ink)
        disc("Gas collar", (x, y, 0.948), 0.078, 0.014, steel)
        disc("Burner cap", (x, y, 0.958), 0.072, 0.008, iron, bevel=0.003)
        for i in range(18):
            a = i * tau / 18
            box(
                "Jet",
                (x + 0.077 * cos(a), y + 0.077 * sin(a), 0.951),
                (0.006, 0.01, 0.01),
                ink,
                0.001,
                a,
            )
        for i in range(4):
            a = i * pi / 2
            for r, l, h in [(0.172, 0.04, 0.049), (0.119, 0.14, 0.018)]:
                box(
                    "Cast trivet",
                    (x + r * cos(a), y + r * sin(a), 0.988 - h / 2),
                    (l, 0.026, h),
                    iron,
                    0.004,
                    a,
                )
    for y in [-0.2, 0.18, 0.56]:
        box("Bridge", (x, y, 0.955), (0.402, 0.023, 0.032), iron)
    for s in [-1, 1]:
        box("Grate", (x + s * 0.19, 0.18, 0.955), (0.023, 0.76, 0.032), iron)
for i in range(4):
    y = -0.072 + i * 0.164
    disc("Dial", (-2.585, y, 0.958), 0.034, 0.039, polished, bevel=0.005)
    box("Grip", (-2.585, y, 0.982), (0.013, 0.048, 0.018), iron, 0.005)
turn(
    "Cobalt enamel",
    (-2.35, 0.38, 0.988),
    [(0, 0.137), (0.012, 0.157), (0.031, 0.165), (0.202, 0.165), (0.217, 0.171)],
    cobalt,
    48,
)
turn(
    "Stainless well",
    (-2.35, 0.38, 0.988),
    [
        (0.217, 0.172),
        (0.223, 0.17),
        (0.224, 0.162),
        (0.217, 0.157),
        (0.043, 0.157),
        (0.019, 0.132),
    ],
    polished,
    48,
)
for s in [-1, 1]:
    x = -2.35 + 0.145 * s
    tube(
        "Loop handle",
        [
            (x, 0.309, 1.151),
            (x + 0.066 * s, 0.309, 1.164),
            (x + 0.078 * s, 0.322, 1.166),
            (x + 0.078 * s, 0.438, 1.166),
            (x + 0.066 * s, 0.451, 1.164),
            (x, 0.451, 1.151),
        ],
        0.011,
        polished,
    )
    for y in [0.309, 0.451]:
        ball("Rivet", (-2.35 + 0.14 * s, y, 1.151), (0.007, 0.012, 0.012), steel)

group("05   •   Macaroni cheese")
rng = Random(2010)


def rim(name, pos, w, d, levels, c):
    """Concentric round-corner rectangles, from the foot to the lip."""
    rings = []
    for z, inset, r in levels:
        ring = []
        for k, (sx, sy) in enumerate([(1, 1), (-1, 1), (-1, -1), (1, -1)]):
            for i in range(6):
                a = (k + i / 5) * pi / 2
                ring.append(
                    (
                        sx * (w / 2 - inset - r) + r * cos(a),
                        sy * (d / 2 - inset - r) + r * sin(a),
                        z,
                    )
                )
        rings.append(tuple(ring))
    return profile(name, pos, tuple(rings), c, smooth=True)


# Reuse one bent tube mesh per shade. The recessed throats are darker
# inside the lip, even when an elbow points directly at the camera.
@lru_cache(None)
def elbow_mesh(shade):
    rings = []
    for a, r in (
        [(-0.55, 0.0053), (-1.04, 0.0053), (-1.075, 0.0066)]
        + [(j * 0.21, 0.009) for j in range(-5, 6)]
        + [(1.075, 0.0066), (1.04, 0.0053), (0.55, 0.0053)]
    ):
        ring = []
        for j in range(10):
            v = j * tau / 10
            radial = 0.018 + r * cos(v)
            ring.append((radial * cos(a) - 0.013, radial * sin(a), -r * sin(v)))
        rings.append(tuple(ring))
    mesh = shell(tuple(rings), shade, True)
    mesh.materials.append(mat(shade, rough=0.31))
    mesh.materials.append(mat("88411e"))
    for face in list(mesh.polygons)[:11] + list(mesh.polygons)[-11:]:
        face.material_index = 1
    return mesh


def elbow(pos):
    shade = rng.choice(["f9b248", "f8c763", "ffdf8a", "fac453", "eea042"])
    piece = put("Elbow", pos, elbow_mesh(shade))
    piece.rotation_euler = (
        rng.uniform(-0.56, 0.56),
        rng.uniform(-0.73, 0.73),
        rng.random() * tau,
    )
    piece.scale *= rng.uniform(0.83, 1.12)


def gratin(x, y, z, c):
    glaze = mat(c, rough=0.24)
    rim(
        "Roaster",
        (x, y, z),
        0.445,
        0.258,
        [
            (0, 0.031, 0.055),
            (0.013, 0.018, 0.061),
            (0.09, 0.005, 0.058),
            (0.097, 0, 0.06),
            (0.102, 0.003, 0.06),
            (0.102, 0.011, 0.055),
            (0.091, 0.015, 0.056),
        ],
        glaze,
    )
    for s in [-1, 1]:
        box("Ear", (x + s * 0.231, y, z + 0.09), (0.062, 0.116, 0.019), glaze, 0.006)
    rim(
        "Cheese sauce",
        (x, y, z),
        0.429,
        0.243,
        [(0.084, 0, 0.056), (0.098, 0.006, 0.054), (0.103, 0.02, 0.047)],
        "efa337",
    )
    for i in range(12):
        for j in range(6):
            dx = (i - 5.5) * 0.032 + rng.uniform(-0.008, 0.008)
            dy = (j - 2.5) * 0.036 + rng.uniform(-0.009, 0.009)
            h = 0.102 + 0.008 * cos(dx * 36) * sin(dy * 57)
            elbow((x + dx, y + dy, z + h + 0.004))
            if rng.random() < 0.64:
                # Irregular patches of cheese span neighbouring elbows.
                c = rng.choice(["ffc95d", "ffdd88", "efac3a", "de8625"])
                patch = ball("Melt", (x + dx, y + dy, z + h), (0.027, 0.019, 0.013), c)
                patch.rotation_euler.z = rng.random() * pi
                if rng.random() < 0.55:
                    ball(
                        "Blister",
                        (x + dx, y + dy, z + h + 0.011),
                        (0.011, 0.007, 0.003),
                        rng.choice(["ab4c18", "cf671d"]),
                    )


gratin(-1.8, -0.02, 0.988, "c93322")
rim(
    "Chopping block",
    (-0.94, 0.33, 0.92),
    0.758,
    0.54,
    [(0, 0.01, 0.04), (0.009, 0, 0.043), (0.07, 0, 0.043), (0.078, 0.009, 0.037)],
    "ae7343",
)
for i in range(10):
    box(
        "Maple stave",
        (-1.269 + i * 0.0731, 0.33, 0.999),
        (0.073, 0.523, 0.011),
        ["cd935b", "dda971", "d2985d", "e3b678"][i % 4],
        0.002,
        finish="wood",
    )
gratin(-0.975, 0.332, 1.0045, "9d492e")
# Tucked tea towel and a serving spoon resting on the rim.
for j in range(3):
    box(
        "Folded linen",
        (-0.665, 0.354, 1.016 + j * 0.023),
        (0.13, 0.311, 0.023),
        porcelain,
        0.007,
        finish="linen",
    )
for x in [-0.694, -0.679]:
    box("Woven stripe", (x, 0.354, 1.074), (0.006, 0.3, 0.0014), "497aa7", 0.0002)
spoon = turn(
    "Serving spoon",
    (-1.114, 0.313, 1.11),
    [
        (0, 0.017),
        (0.009, 0.041),
        (0.018, 0.052),
        (0.019, 0.051),
        (0.012, 0.04),
        (0.002, 0.017),
    ],
    polished,
)
spoon.scale.y = 0.68
spoon.rotation_euler.z = -0.22
rod("Spoon handle", (-1.159, 0.321, 1.128), (-1.414, 0.388, 1.123), 0.009, polished)
group("06   •   Tasting portions and ingredients")
for x, y, c in [(-0.04, 0.43, porcelain), (0.52, -0.02, "225390")]:
    if c == porcelain:
        rim(
            "Square plate",
            (x, y, 0.92),
            0.342,
            0.296,
            [
                (0, 0.066, 0.024),
                (0.03, 0, 0.024),
                (0.035, 0.003, 0.022),
                (0.013, 0.07, 0.02),
            ],
            porcelain,
        )
    else:
        turn(
            "Blue plate",
            (x, y, 0.92),
            [
                (0, 0.095),
                (0.012, 0.12),
                (0.031, 0.172),
                (0.036, 0.173),
                (0.038, 0.163),
                (0.014, 0.098),
            ],
            mat(c, rough=0.23),
            48,
        )
        ball("Béchamel", (x, y, 0.946), (0.092, 0.078, 0.017), "ffbc5c")
        for i in range(29):
            a = i * 2.4
            elbow(
                (
                    x + 0.016 * i**0.5 * cos(a),
                    y + 0.014 * i**0.5 * sin(a),
                    0.977 - i * 0.0009,
                )
            )
    fx = x + 0.211
    box("Fork handle", (fx, y - 0.04, 0.9255), (0.017, 0.158, 0.011), polished, 0.004)
    box("Heel", (fx, y + 0.041, 0.9255), (0.031, 0.015, 0.01), polished, 0.003)
    for k in range(4):
        tx = fx + 0.009 * (k - 1.5)
        rod(
            "Tine", (tx, y + 0.046, 0.9255), (tx, y + 0.099, 0.939), 0.0024, polished, 8
        )

rim(
    "Cheese plate",
    (-1.22, -0.153, 0.92),
    0.332,
    0.21,
    [(0, 0.02, 0.024), (0.026, 0, 0.024), (0.028, 0.006, 0.019), (0.009, 0.026, 0.016)],
    "21457a",
)
for x, w, c in [
    (-1.309, 0.066, "ffe4ae"),
    (-1.217, 0.095, "f89512"),
    (-1.131, 0.05, "ffe394"),
]:
    box("Cheese", (x, -0.153, 0.973), (w, 0.146, 0.087), c, 0.004)
    box("Rind", (x, -0.223, 0.973), (w, 0.008, 0.088), "f4bf6a", 0.002)
turn(
    "Green bowl",
    (-0.735, -0.117, 0.92),
    [
        (0, 0.059),
        (0.03, 0.077),
        (0.094, 0.101),
        (0.103, 0.099),
        (0.104, 0.093),
        (0.081, 0.084),
    ],
    "379584",
)
for i in range(48):
    a = i * 2.4
    ball(
        "Peas",
        (
            -0.735 + 0.011 * i**0.5 * cos(a),
            -0.117 + 0.011 * i**0.5 * sin(a),
            1.031 - i * 0.00045,
        ),
        (0.011, 0.011, 0.011),
        rng.choice(["648c26", "7eab39", "659b37"]),
    )

for x, y, c, seasoning in [
    (-0.435, 0.205, porcelain, "d2b476"),
    (-0.32, 0.339, "394148", "fff5dc"),
]:
    turn(
        "Pinch bowl",
        (x, y, 0.92),
        [
            (0, 0.037),
            (0.009, 0.048),
            (0.052, 0.065),
            (0.059, 0.063),
            (0.059, 0.056),
            (0.04, 0.05),
        ],
        c,
    )
    disc("Seasoning", (x, y, 0.967), 0.052, 0.008, seasoning)
    for i in range(17):
        a = i * 2.4
        ball(
            "Crumb",
            (x + 0.011 * i**0.5 * cos(a), y + 0.011 * i**0.5 * sin(a), 0.971),
            (0.006, 0.005, 0.003),
            seasoning,
        )

# The ham is an interactive cue for the hypothetical British carbonara.
rim(
    "Ham board",
    (-0.245, -0.117, 0.92),
    0.447,
    0.285,
    [(0, 0.006, 0.046), (0.008, 0, 0.045), (0.026, 0, 0.045), (0.03, 0.006, 0.04)],
    "9f5733",
)
# Stagger the pieces on the board, with a smaller second layer across the middle.
dice = Random(24)
for layer, y, offsets in [
    (0, -87, [-53, 3, 58, 136]),
    (0, -41, [-128, -79, -28, 22, 74, 122]),
    (0, 4, [-105, -53, -2, 47, 97]),
    (0, 49, [-139, -76, -27, 23, 73, 135]),
    (0, 91, [-48, 15]),
    (1, -52, [-49, 10]),
    (1, -9, [-82, -27, 34, 82]),
    (1, 34, [-56, -4, 53]),
]:
    for x in offsets:
        w = dice.uniform(0.016, 0.021)
        d = dice.uniform(0.014, 0.018)
        h = 0.03 if not layer else dice.uniform(0.023, 0.033)
        # Chamfer the corners directly so they survive the small-prop bake.
        outline = (
            (w - 0.003, d), (-w + 0.003, d), (-w, d - 0.003), (-w, -d + 0.003),
            (-w + 0.003, -d), (w - 0.003, -d), (w, -d + 0.003), (w, d - 0.003),
        )
        rings = tuple(
            tuple((u * scale, v * scale, z) for u, v in outline)
            for scale, z in ((0.87, 0), (1, 0.002), (0.97, h - 0.003), (0.84, h))
        )
        piece = profile(
            "Diced ham",
            (-0.245 + x / 1000, -0.117 + y / 1000, 0.95 + layer * 0.03),
            rings,
            mat(dice.choice(["dc7165", "eb8a7e", "e77974", "f09184"])),
        )
        piece.rotation_euler.z = dice.uniform(-0.48, 0.48)
        if dice.random() < 0.32:
            piece.data.materials.append(mat("ffbfa8"))
            for face in piece.data.polygons[17:25]:
                face.material_index = 1

group("07   •   Floral lounge")
# Alternating sprigs and larger leaves on two distinct paper panels.
for column in range(4):
    x = 0.552 + column * 0.222
    for i in range(8):
        z = 0.182 + i * 0.377
        for s in [-1, 1]:
            ball(
                "Sprig",
                (x + s * 0.052, 3.347, z + 0.039 * s),
                (0.046, 0.009, 0.066),
                ["abc297", "b8b566", "7daba5"][i % 3],
            )
box("Paper strip", (4.024, 3.36, 1.55), (0.532, 0.01, 3.1), "f1e6c9")
for x in [1.47, 1.904, 4.024]:
    for i in range(12):
        z = 0.153 + i * 0.248
        leaf = ball(
            "Printed leaf",
            (x + 0.072 * (-1) ** i, 3.344, z),
            (0.137, 0.009, 0.061),
            ["99aa74", "bb596d", "8b9ba1", "b3b570"][i % 4],
        )
        leaf.rotation_euler.y = 0.76 * (-1) ** i
        if i:
            rod("Stem", (x, 3.342, z - 0.25), (x, 3.342, z), 0.006, "949261")
# A second riverside bay is visible through the two white columns.
box("Lounge pane", (2.982, 3.334, 1.56), (1.238, 0.04, 1.928), "596f86", 0.015)
box("Transom", (2.982, 3.298, 2.076), (1.238, 0.045, 0.027), steel)
box("Mullion", (2.982, 3.298, 1.56), (0.033, 0.045, 1.928), steel)
box("Sill", (2.982, 3.193, 0.596), (1.338, 0.35, 0.07), "97462c")
for x in [2.202, 3.748]:
    disc("Studio column", (x, 3.139, 1.55), 0.093, 3.1, porcelain)
    disc("Base", (x, 3.139, 0.105), 0.14, 0.21, porcelain)
turn(
    "Lounge urn",
    (3.325, 3.158, 0.631),
    [(0, 0.086), (0.102, 0.117), (0.219, 0.072)],
    "a84a5a",
)
for i in range(7):
    ball(
        "Rose",
        (3.325 + 0.129 * cos(i), 3.158 + 0.113 * sin(i), 0.908 + 0.049 * cos(i * 4)),
        (0.076, 0.076, 0.077),
        ["ef7f7b", "f7cab8"][i % 2],
    )
# Continue the large leaf print onto the lounge return to finish the set beyond the shot.
for j in range(7):
    y = 0.24 + j * 0.45
    for i in range(9):
        z = 1.04 + 0.234 * i
        leaf = ball(
            "Lounge print",
            (4.294, y + 0.079 * (-1) ** i, z),
            (0.004, 0.113, 0.048),
            ["a2ad7c", "b95462", "87988c", "d4b35e"][(i + j) % 4],
        )
        leaf.rotation_euler.x = 0.64 * (-1) ** i
        if i:
            rod(
                "Printed stem", (4.297, y, z - 0.234), (4.297, y, z), 0.003, "898452", 6
            )
box(
    "Velvet sofa",
    (3.68, 1.48, 0.255),
    (0.99, 2.54, 0.41),
    cherry,
    0.107,
    finish="linen",
)
box(
    "Backrest", (4.051, 1.48, 0.613), (0.255, 2.54, 0.67), cherry, 0.085, finish="linen"
)
for y in [0.316, 2.644]:
    box("Arm", (3.65, y, 0.47), (0.97, 0.216, 0.555), cherry, 0.077, finish="linen")
for i in range(3):
    box(
        "Seat",
        (3.58, 0.78 + 0.7 * i, 0.468),
        (0.752, 0.687, 0.19),
        "ca3859",
        0.065,
        finish="linen",
    )
    box(
        "Cushion",
        (3.78, 0.78 + 0.7 * i, 0.764),
        (0.23, 0.52, 0.486),
        ["f59f79", "e1b64f", "dc6791"][i],
        0.07,
        finish="linen",
    )
disc("Lamp base", (1.923, 2.702, 0.04), 0.224, 0.08, steel)
rod("Floor lamp", (1.923, 2.702, 0.06), (1.923, 2.702, 1.7), 0.02, steel)
disc("Shade", (1.923, 2.702, 1.75), 0.302, 0.38, "852143")

group("08   •   Broadcast lane")
cx, cy = -3.23, -2.40
for a in [0, tau / 3, 2 * tau / 3]:
    p = (cx + 0.435 * cos(a), cy + 0.435 * sin(a), 0.068)
    rod("Pedestal dolly", (cx, cy, 0.139), p, 0.051, ink)
    ball("Wheel", p, (0.07, 0.067, 0.068), ink)
disc("Hydraulic column", (cx, cy, 0.555), 0.098, 0.86, steel)
disc("Head", (cx, cy, 1.11), 0.079, 0.31, ink)
box("Studio camera", (cx, cy, 1.421), (0.313, 0.533, 0.342), ink, 0.035, -0.59)
rod("Lens", (cx, cy, 1.44), (cx + 0.303, cy + 0.449, 1.44), 0.116, "17242d")
box("Monitor", (cx - 0.15, cy - 0.188, 1.72), (0.326, 0.083, 0.226), ink, 0.017, -0.59)
box(
    "On air",
    (cx - 0.178, cy - 0.223, 1.72),
    (0.276, 0.015, 0.164),
    "a63532",
    0.008,
    -0.59,
)
text("LIVE", (cx - 0.188, cy - 0.236, 1.72), 0.077, porcelain, -0.59)
