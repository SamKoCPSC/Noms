"""Street elevations for Nino's. Shared origin and sill heights with nino.py."""

from math import atan, cos, pi, sin, sqrt
from random import Random

import bpy
from studio import box as studio_box
from studio import disc, group, mat, profile, put, rod, text, turn

cream, ochre, limestone, stucco = "fff0c6", "daab71", "edd8ad", "edc697"
oak, wine, brick = "623324", "913337", "b9573b"
pine, leaf, iron = "125143", "397866", "283b39"
gold = mat("e5b868", metal=0.45, rough=0.34)
glow = mat("ffdc91", glow=2.15)


def box(*args, **kwargs):
    """A single bevel segment is enough for the exterior's edge highlights."""
    obj = studio_box(*args, **kwargs)
    for modifier in obj.modifiers:
        if modifier.type == "BEVEL":
            modifier.segments = 1
    return obj


group("Exterior • stucco and cornices")
# The two original doors of the Long Beach restaurant are condensed into one
# lintel over the approved 1.68 m walk-through. Nothing crosses the threshold.
for s in (-1, 1):
    box("Side stucco", (s * 4.32, 0, 1.645), (0.06, 7.84, 3.29), stucco, 0)
    box("Side dado", (s * 4.36, 0, 0.315), (0.08, 7.88, 0.63), brick, 0)
    box("Water table", (s * 4.37, 0, 0.641), (0.13, 7.89, 0.065), limestone)
    box("Side plinth", (s * 4.37, 0, 0.077), (0.13, 7.9, 0.154), oak)
    box("Eaves", (s * 4.4, 0, 3.188), (0.26, 8.25, 0.135), oak)
    box("Facade", (s * 2.57, -3.922, 1.6), (3.46, 0.058, 3.2), stucco, 0)
    box("Dado", (s * 2.57, -3.953, 0.324), (3.46, 0.061, 0.648), brick, 0)
    box("Base", (s * 2.57, -3.989, 0.065), (3.46, 0.076, 0.13), oak)
    for t in (-1, 1):
        for i in range(7):
            box(
                "Quoin",
                (s * 4.245, t * 3.826, 0.223 + i * 0.449),
                (0.38 if i % 2 else 0.312, 0.32 if i % 2 else 0.395, 0.439),
                limestone,
                0.01,
            )
    for j in range(-4, 5):
        box(
            "Rafter tail",
            (s * 4.483, j * 0.91, 3.172),
            (0.342, 0.128, 0.172),
            oak,
            0.011,
        ).rotation_euler.y = s * 0.195
    box("Door casing", (s * 0.951, -4, 1.186), (0.222, 0.139, 2.372), pine, 0.018)
    box("Door fillet", (s * 0.876, -4.069, 1.18), (0.038, 0.034, 2.36), gold)
    for z, h in ((0.129, 0.258), (2.292, 0.155)):
        box("Entry stone", (s * 0.981, -4.024, z), (0.282, 0.213, h), limestone, 0.014)
box("Door header", (0, -4.012, 2.445), (2.24, 0.18, 0.15), pine, 0.015)
box("Head trim", (0, -4.112, 2.431), (2.16, 0.027, 0.03), gold)
box("Frieze", (0, -3.943, 2.86), (8.45, 0.074, 0.705), stucco, 0)
box("Rear stucco", (0, 3.918, 1.615), (8.62, 0.055, 3.23), stucco, 0)
box("Rear plinth", (0, 3.963, 0.315), (8.61, 0.078, 0.63), brick, 0)
box("Rear coping", (0, 3.972, 0.642), (8.63, 0.128, 0.064), limestone)
for s in (-1, 1):
    profile(
        "Gable",
        (0, s * 3.90, 0),
        tuple(
            (
                (-4.342, y, 3.15),
                (-4.342, y, 3.345),
                (0, y, 5.328),
                (4.342, y, 3.345),
                (4.342, y, 3.15),
            )
            for y in (-0.066, 0.066)
        ),
        stucco,
    )
    box("String course", (0, s * 3.974, 3.136), (8.69, 0.155, 0.113), limestone, 0.015)
    box("Upper reveal", (0, s * 3.986, 3.223), (8.684, 0.105, 0.063), ochre)
    for t in (-1, 1):
        box(
            "Bargeboard", (t * 2.312, s * 4.14, 4.215), (5.17, 0.159, 0.16), oak, 0.012
        ).rotation_euler.y = t * atan(0.455)

group("Exterior • pantiles")
# A single surface of overlapping tapered courses. Each barrel has four
# facets and an exposed lip, avoiding hundreds of bevelled tile objects.
tones = Random(1958)
tiles = ["c55834", "d56139", "bf4b30", "b9482a", "df7441"]
vertices, faces, shades = [], [], []
for s in (-1, 1):
    box(
        "Roof decking", (s * 2.302, 0, 4.28), (5.065, 8.375, 0.116), oak, 0
    ).rotation_euler.y = s * atan(0.455)
    for row in range(12):
        x = row * 0.386
        for j in range(28):
            tint = tones.randrange(len(tiles))
            y = -4.2 + j * 0.30
            i = len(vertices)
            for dx, h in ((0, 0), (0.394, 0.045), (0.394, -0.02)):
                distance = x + dx
                for n in range(5):
                    vertices.append(
                        (
                            distance * s,
                            y + 0.075 * n,
                            5.39 - 0.455 * distance + h + 0.076 * sin(pi * n / 4),
                        )
                    )
            for n in range(10):
                if n % 5 != 4:
                    quad = (i + n, i + n + 5, i + n + 6, i + n + 1)
                    faces.append(quad if s > 0 else quad[::-1])
                    shades.append(tint if n < 5 else 3)
mesh = bpy.data.meshes.new("Terracotta tiles")
mesh.from_pydata(vertices, [], faces)
for c in tiles:
    mesh.materials.append(mat(c))
for face, index in zip(mesh.polygons, shades):
    face.material_index = index
mesh.update()
put("Pantiles", (0, 0, 0), mesh)
for i in range(18):
    y = -4.2 + i * 0.466
    rod("Ridge tile", (0, y, 5.417), (0, y + 0.468, 5.417), 0.134, tiles[i % 3], 10)
for s in (-1, 1):
    box("Fascia", (4.594 * s, 0, 3.242), (0.102, 8.392, 0.169), brick, 0.01)

group("Exterior • painted lettering")
# Original cursive tubing on enamel channel letters. Use a modest spline
# resolution so the sign stays smooth without expensive bevels in the GLB.
letters = [
    [
        (-1.95, 3.81),
        (-1.8, 3.7),
        (-1.594, 3.957),
        (-1.405, 4.465),
        (-1.31, 4.44),
        (-1.234, 4.065),
        (-1.102, 3.714),
        (-1.043, 3.717),
        (-0.925, 4.185),
        (-0.724, 4.53),
        (-0.65, 4.431),
    ],
    [(-0.665, 4.154), (-0.761, 3.841), (-0.71, 3.73), (-0.531, 3.785), (-0.395, 3.963)],
    [(-0.433, 3.76), (-0.298, 4.145)],
    [
        (-0.365, 3.924),
        (-0.146, 4.136),
        (0.018, 4.121),
        (-0.033, 3.813),
        (0.045, 3.746),
        (0.218, 3.893),
    ],
    [
        (0.584, 4.097),
        (0.402, 4.131),
        (0.239, 3.944),
        (0.26, 3.772),
        (0.443, 3.744),
        (0.595, 3.911),
        (0.584, 4.097),
        (0.512, 4.038),
        (0.617, 3.96),
        (0.806, 4.009),
    ],
    [(0.957, 4.446), (0.978, 4.316), (0.849, 4.206)],
    [
        (0.881, 3.857),
        (1.197, 4.149),
        (1.156, 4.073),
        (1.254, 3.874),
        (1.096, 3.724),
        (0.969, 3.771),
        (1.283, 3.803),
        (1.576, 3.966),
    ],
    [(-1.54, 3.565), (-0.62, 3.598), (0.776, 3.573), (1.83, 3.786)],
]
neon = mat("fff0b8", glow=1.3)
for depth, radius, c in ((-4.013, 0.081, wine), (-4.097, 0.027, neon)):
    sign = bpy.data.curves.new("Nino's", "CURVE")
    sign.dimensions = "3D"
    sign.bevel_depth = radius
    sign.bevel_resolution = 1
    sign.resolution_u = 4
    sign.use_fill_caps = True
    for stroke in letters:
        spline = sign.splines.new("BEZIER")
        spline.bezier_points.add(len(stroke) - 1)
        for point, (x, z) in zip(spline.bezier_points, stroke):
            point.co = (x + 0.133, depth, z)
            point.handle_left_type = point.handle_right_type = "AUTO"
    put("Nino's", (0, 0, 0), sign, c)
    rod(
        "Dot",
        (-0.475, depth + 0.060, 4.343),
        (-0.475, depth - 0.062, 4.343),
        radius,
        c,
        12,
    )


def caption(body, pos, size, colour, rotation=0):
    obj = text(body, pos, size, colour, rotation)
    obj.data.resolution_u = 3
    obj.data.extrude = 0.006
    return obj


subtitle = caption("RISTORANTE & CLEANING", (0, -3.989, 3.391), 0.28, pine)
subtitle.data.space_character = 1.16
for s in (-1, 1):
    box("Gold line", (s * 2.32, -3.994, 3.39), (0.557, 0.036, 0.019), gold)
    box(
        "Lozenge", (s * 2.659, -3.995, 3.39), (0.092, 0.035, 0.092), wine
    ).rotation_euler.y = pi / 4

group("Exterior • glazing and shutters")


# Local X runs across each bay, local -Y points out of the shop.
def bay(x, y, yaw, w, shutters):
    def part(name, u, offset, z, width, depth, h, c, bevel=0):
        return box(
            name,
            (
                x + cos(yaw) * u + sin(yaw) * offset,
                y + sin(yaw) * u - cos(yaw) * offset,
                z,
            ),
            (width, depth, h),
            c,
            bevel,
            yaw,
        )

    part("Shadow", 0, 0.036, 1.497, w + 0.156, 0.071, 1.677, oak)
    part("Green casing", 0, 0.075, 1.502, w + 0.106, 0.039, 1.64, pine)
    part(
        "Lower panes",
        0,
        0.098,
        1.492,
        w,
        0.024,
        1.502,
        mat("476b76", metal=0.17, rough=0.26),
    )
    part(
        "Venetian reflections",
        0,
        0.112,
        1.912,
        w,
        0.014,
        0.635,
        mat("84a6a6", metal=0.28, rough=0.24),
    )
    part("Cafe curtains", 0, 0.113, 1.008, w, 0.016, 0.568, "d59761")
    for z, t in ((0.743, 0.079), (1.306, 0.047), (1.87, 0.055), (2.254, 0.079)):
        part("Muntin", 0, 0.133, z, w, 0.048, t, pine, 0.005)
    n = 2 if shutters else 4
    for i in range(n + 1):
        part("Sash", w * (i / n - 0.5), 0.132, 1.504, 0.056, 0.052, 1.57, pine, 0.005)
    part("Stone sill", 0, 0.121, 0.687, w + 0.247, 0.245, 0.098, limestone, 0.01)
    if shutters:
        for s in (-1, 1):
            u = s * (w * 0.5 + 0.258)
            part("Shutter", u, 0.039, 1.514, 0.333, 0.075, 1.583, pine, 0.011)
            for k in range(10):
                part("Louvre", u, 0.083, 0.869 + 0.141 * k, 0.258, 0.039, 0.095, leaf)
            for z in (0.864, 2.169):
                part("Hinge", u, 0.11, z, 0.274, 0.031, 0.045, iron)
    else:
        for i in range(12):
            part(
                "Cafe pleat",
                w * ((i + 0.5) / 12 - 0.5),
                0.123,
                1.012,
                0.059,
                0.009,
                0.504,
                "edb779",
            )
        for i in range(n):
            u = w * ((i + 0.5) / n - 0.5)
            for shift in (-0.103, 0.104):
                part(
                    "Lead", u + shift, 0.132, 2.069, 0.024, 0.021, 0.361, gold
                ).rotation_euler.y = shift * 5.6


for s in (-1, 1):
    bay(2.464 * s, -3.954, 0, 2.422, False)
    for y in (-2.424, 0, 2.424):
        bay(s * 4.35, y, s * pi / 2, 1.168, True)
    bay(2.344 * s, 3.944, pi, 1.627, True)
    # Brass downspouts run to the back corners, clear of the shutters.
    rod(
        "Downspout",
        (s * 4.458, 3.559, 0.155),
        (s * 4.458, 3.559, 3.221),
        0.051,
        iron,
        10,
    )
    for z in (0.28, 1.52, 2.727):
        disc("Collar", (s * 4.458, 3.559, z), 0.066, 0.059, gold, 10)
box("Service casing", (0, 3.99, 1.128), (1.316, 0.104, 2.256), oak)
box("Painted service door", (0, 4.052, 1.06), (1.136, 0.057, 2.12), pine)
for z in (0.551, 1.554):
    box("Panel", (0, 4.097, z), (0.921, 0.048, 0.844), leaf, 0.012)
    box("Panel field", (0, 4.123, z), (0.839, 0.021, 0.756), pine)
rod("Latch", (0.417, 4.115, 0.987), (0.417, 4.191, 0.987), 0.039, gold, 12)
box("Plaque", (0, 4.146, 1.524), (0.633, 0.046, 0.19), oak)
caption("DELIVERIES", (0, 4.177, 1.524), 0.089, cream, pi)
rod("Attic vent", (0, 3.936, 4.133), (0, 4.051, 4.133), 0.498, limestone, 32)
rod("Vent reveal", (0, 4.05, 4.133), (0, 4.085, 4.133), 0.391, oak, 32)
for j in range(-3, 4):
    box(
        "Vent slat",
        (0, 4.092, 4.133 + j * 0.096),
        (2 * sqrt(0.39**2 - (j * 0.096) ** 2), 0.056, 0.059),
        pine,
        0.002,
    )

group("Exterior • striped canvas and lanterns")
for s in (-1, 1):
    for x in (1.258, 3.688):
        rod("Stay", (s * x, -4.056, 2.156), (s * x, -4.821, 2.496), 0.022, iron, 8)
    for j in range(13):
        x = s * 2.464 + (j - 6) * 0.211
        cloth = pine if j % 2 == 0 else cream
        box(
            "Stripe", (x, -4.41, 2.736), (0.211, 1.058, 0.048), cloth, 0, finish="linen"
        ).rotation_euler.x = 0.54
        rim = [(x - 0.1055, 2.471), (x + 0.1055, 2.471)]
        for k in range(7):
            rim.append((x + 0.1055 * cos(k * pi / 6), 2.34 - 0.084 * sin(k * pi / 6)))
        profile(
            "Scalloped hem",
            (0, -4.855, 0),
            tuple(tuple((u, v, z) for u, z in rim) for v in (-0.018, 0.018)),
            cloth,
        )
    box("Valance braid", (s * 2.464, -4.882, 2.422), (2.753, 0.024, 0.037), wine)
box(
    "Canopy", (0, -4.331, 2.782), (2.162, 0.921, 0.072), pine, 0.01
).rotation_euler.x = 0.5
box("Canopy face", (0, -4.738, 2.459), (2.186, 0.064, 0.252), pine, 0.012)
for z in (2.356, 2.564):
    box("Piping", (0, -4.776, z), (2.173, 0.021, 0.018), gold, 0)
caption("S I N C E   1 9 5 8", (0, -4.781, 2.457), 0.136, cream)
for x in (-1.024, 1.024, -3.963, 3.963):
    rod("Mount", (x, -3.985, 1.982), (x, -4.285, 1.982), 0.034, iron, 8)
    turn(
        "Lantern",
        (x, -4.24, 1.58),
        [
            (0, 0.043),
            (0.076, 0.104),
            (0.113, 0.106),
            (0.113, 0.051),
            (0.356, 0.093),
            (0.357, 0.156),
            (0.392, 0.156),
            (0.493, 0.034),
            (0.54, 0.026),
        ],
        iron,
        6,
    )
    turn("Amber", (x, -4.24, 1.688), [(0, 0.091), (0.259, 0.128)], glow, 6)
    for j in range(6):
        a = j * pi / 3
        rod(
            "Frame",
            (x + 0.091 * cos(a), -4.24 + 0.091 * sin(a), 1.68),
            (x + 0.129 * cos(a), -4.24 + 0.129 * sin(a), 1.948),
            0.009,
            iron,
            6,
        )

# Hanging enamel plaque on the inner pane.
for sign in (-1, 1):
    rod(
        "Cord",
        (-1.858 + sign * 0.204, -4.131, 1.645),
        (-1.858, -4.131, 1.866),
        0.009,
        iron,
        6,
    )
box("Sign trim", (-1.858, -4.148, 1.552), (0.524, 0.048, 0.22), gold, 0.009)
box("Enamel", (-1.858, -4.177, 1.552), (0.488, 0.023, 0.189), wine, 0.009)
caption("OPEN", (-1.858, -4.199, 1.552), 0.127, glow)
group("Exterior • chalkboard and terracotta planters")
# Slim freestanding menu, on the garden side of the threshold.
mx, my = -1.52, -4.807
for s in (-1, 1):
    x = mx + s * 0.314
    box("Frame", (x, my, 0.593), (0.059, 0.077, 1.186), oak, 0.006)
    rod("Kickstand", (x, my + 0.331, 0.014), (x, my + 0.045, 1.13), 0.036, oak, 6)
    rod("Pin", (x, my - 0.045, 1.059), (x, my - 0.031, 1.059), 0.022, gold, 8)
for z in (0.269, 1.127):
    box("Chalk rail", (mx, my, z), (0.658, 0.087, 0.077), oak)
box("Slate", (mx, my, 0.688), (0.584, 0.042, 0.801), iron)
caption("MENU", (mx, my - 0.027, 0.958), 0.126, cream)
for z in (0.856, 0.443):
    box("Rule", (mx, my - 0.029, z), (0.436, 0.008, 0.009), ochre, 0)
for i, dish in enumerate(("Ravioli", "Lasagna", "Tiramisu")):
    caption(dish, (mx, my - 0.029, 0.774 - i * 0.129), 0.078, cream)
for j, c in enumerate((leaf, cream, brick)):
    box(
        "Italian flag",
        (mx + 0.059 * (j - 1), my - 0.028, 0.377),
        (0.058, 0.011, 0.05),
        c,
        0,
    )


def bush(x, y, z, w, h, c):
    turn(
        "Leaves",
        (x, y, z),
        [
            (0, 0.18 * w),
            (0.17 * h, 0.84 * w),
            (0.48 * h, w),
            (0.801 * h, 0.77 * w),
            (0.95 * h, 0.44 * w),
            (h, 0.058 * w),
        ],
        c,
        8,
    )


for s in (-1, 1):
    x = s * 3.845
    y = -4.514
    turn(
        "Urn",
        (x, y, 0),
        [
            (0, 0.204),
            (0.064, 0.221),
            (0.085, 0.176),
            (0.199, 0.205),
            (0.355, 0.292),
            (0.506, 0.276),
            (0.516, 0.312),
            (0.583, 0.312),
        ],
        brick,
        14,
    )
    disc("Pot trim", (x, y, 0.548), 0.318, 0.028, ochre, 14)
    disc("Soil", (x, y, 0.588), 0.279, 0.021, oak, 12)
    rod("Trunk", (x, y, 0.559), (x, y, 1.14), 0.052, oak, 7)
    bush(x, y, 0.798, 0.317, 1.125, "2f6542")
    for i, c in enumerate(("40783e", "599048", "4e893c", "366e42", "568341")):
        a = i * 2 * pi / 5
        bush(x + 0.193 * cos(a), y + 0.193 * sin(a), 0.735 + 0.028 * i, 0.132, 0.628, c)

    x = 2.621 * s
    box("Flower box", (x, -4.155, 0.677), (1.56, 0.307, 0.283), brick, 0.017)
    box("Rim", (x, -4.155, 0.794), (1.628, 0.356, 0.079), "d8774a", 0.013)
    for j in range(8):
        px = x + (j - 3.5) * 0.188
        bush(
            px,
            -4.213,
            0.796,
            0.168,
            0.262 + 0.06 * sin(j * 3.9),
            "57833b" if j % 2 else "42733b",
        )
        bush(px + 0.048, -4.327, 0.708 + 0.062 * cos(j), 0.109, 0.206, "7c9a39")
        for i in range(2):
            bush(
                px + 0.074 * i,
                -4.243 - 0.052 * i,
                0.968 + 0.065 * cos(i * 2 + j * 4),
                0.078,
                0.128,
                ("b92543", "ef675a", "f7bd89")[(j * 5 + i) % 3],
            )
