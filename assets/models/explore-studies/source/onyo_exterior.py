"""A village cookery school built around the unchanged 6.60 by 6.40 m teaching set."""

from math import atan2, cos, hypot, pi, sin

from studio import box as studio_box
from studio import disc, group, mat, profile, rod, text, tube, turn

stucco, ivory, stone = "f2dcb1", "fff3cf", "d0b393"
wine, red, shadow = "782238", "a7363e", "441c2b"
slates = ("344965", "405777", "374e6d", "486183")
lead = "23354b"
panes = mat("435b6a", rough=0.16, metal=0.18)
gilt = mat("ffbf48", rough=0.34, metal=0.32)
brass = mat("c47a2c", rough=0.32, metal=0.34)
iron = "25303b"


def box(*args, **kwargs):
    # A single chamfer catches the light on this small-scale architecture.
    piece = studio_box(*args, **kwargs)
    for modifier in piece.modifiers:
        if modifier.type == "BEVEL":
            modifier.segments = 1
    return piece


group("Exterior • Limestone and render")
# The jambs terminate exactly at the existing x = ±0.826 m entrance.
for s in (-1, 1):
    box(
        "Front return",
        (s * 2.093, -3.24, 1.605),
        (2.534, 0.08, 3.21),
        stucco,
        finish="stone",
    )
    box("Side render", (s * 3.34, 0, 1.605), (0.08, 6.4, 3.21), stucco, finish="stone")
    box("Side skirt", (s * 3.38, 0, 0.179), (0.08, 6.54, 0.358), stone, finish="stone")
    box("Water table", (s * 3.415, 0, 0.375), (0.062, 6.55, 0.067), ivory)
    for t in (-1, 1):
        for j in range(9):
            dx, dy = (0.249, 0.37) if j % 2 else (0.405, 0.254)
            box(
                "Corner stone",
                (s * (3.43 - dx / 2), t * (3.33 - dy / 2), 0.174 + j * 0.349),
                (dx, dy, 0.342),
                stone if j % 2 else "e7cda9",
                0.008,
            )
box("Render above entry", (0, -3.24, 2.805), (1.652, 0.08, 0.81), stucco)
box("Back render", (0, 3.24, 1.605), (6.72, 0.08, 3.21), stucco, finish="stone")
box("Rear skirt", (0, 3.29, 0.18), (6.75, 0.07, 0.36), stone)
box("Rear coping", (0, 3.32, 0.37), (6.75, 0.06, 0.065), ivory)
box("Cornice", (0, 0, 3.21), (6.88, 6.685, 0.142), ivory)
box("Soffit", (0, 0, 3.326), (7.02, 6.8, 0.095), shadow)

group("Exterior • Slate roof and dormers")
# The two triangular end walls share a continuous ridge.
eave, ridge = 3.305, 5.975
reach = 3.55
slope = atan2(ridge - eave, reach)
length = hypot(ridge - eave, reach)
profile(
    "Gables",
    (0, 0, 0),
    tuple(
        (
            (x, -3.28, 3.34),
            (x, 3.28, 3.34),
            (x, 3.28, 3.5),
            (x, 0, ridge),
            (x, -3.28, 3.5),
        )
        for x in (-3.38, 3.38)
    ),
    stucco,
)
for s in (-1, 1):
    for j in range(15):
        t = (j + 0.5) / 15
        y = s * reach * (1 - t)
        z = eave + t * (ridge - eave)
        course = box(
            "Slate course",
            (0, y, z),
            (7.21, length / 15 + 0.044, 0.121),
            slates[j % 4],
            0.006,
        )
        course.rotation_euler.x = -s * slope + 0.055 * s
        for i in range(-5, 6):
            seam = box(
                "Slate joint",
                ((i + 0.25 * (1 if j % 2 else -1)) * 0.635, y + s * 0.036, z + 0.049),
                (0.011, length / 15 - 0.012, 0.006),
                lead,
                0,
            )
            seam.rotation_euler.x = course.rotation_euler.x
    rod(
        "Rain channel",
        (-3.618, s * 3.563, 3.285),
        (3.618, s * 3.563, 3.285),
        0.061,
        lead,
        12,
    )
    for t in (-1, 1):
        rake = box(
            "Verge",
            (3.59 * t, s * reach / 2, (ridge + eave) / 2 - 0.005),
            (0.072, length + 0.056, 0.193),
            lead,
        )
        rake.rotation_euler.x = -s * slope
    tube(
        "Downpipe",
        [
            (3.27 * s, 3.541, 3.29),
            (3.27 * s, 3.386, 3.041),
            (3.27 * s, 3.386, 0.201),
            (3.27 * s, 3.51, 0.069),
        ],
        0.044,
        lead,
    )
rod("Ridge cap", (-3.64, 0, 5.999), (3.64, 0, 5.999), 0.097, lead, 16)
for i in range(-5, 6):
    rod(
        "Ridge joint",
        (i * 0.65 - 0.015, 0, 6),
        (i * 0.65 + 0.015, 0, 6),
        0.102,
        "586e87",
        12,
    )
box("Chimney", (-2.72, 0.962, 5.388), (0.51, 0.535, 1.196), "aa5b41", finish="stone")
for z in (5.764, 5.944):
    box("Brick band", (-2.72, 0.962, z), (0.59, 0.608, 0.09), "d1875a")
box("Chimney coping", (-2.72, 0.962, 6.03), (0.64, 0.658, 0.088), stone)
for x in (-2.85, -2.59):
    turn(
        "Chimney pot",
        (x, 0.962, 6.074),
        [
            (0, 0.094),
            (0.105, 0.083),
            (0.119, 0.104),
            (0.165, 0.104),
            (0.165, 0.069),
            (0.051, 0.066),
        ],
        "a34c32",
        12,
    )


def dormer(x, s):
    # Viewed from either long elevation, with a shallow gabled slate hood.
    box("Lucarne", (x, 2.191 * s, 4.22), (1.152, 1.57, 1.146), stucco)
    profile(
        "Pediment",
        (x, 0, 0),
        tuple(
            ((-0.58, y, 4.79), (0, y, 5.31), (0.58, y, 4.79))
            for y in sorted((2.978 * s, 0.894 * s))
        ),
        ivory,
    )
    for t in (-1, 1):
        slab = box(
            "Dormer hood",
            (x + t * 0.324, 1.955 * s, 5.062),
            (0.919, 2.365, 0.103),
            lead,
        )
        slab.rotation_euler.y = t * 0.722
        trim = box(
            "Dormer fascia",
            (x + t * 0.323, 3.123 * s, 5.023),
            (0.927, 0.048, 0.085),
            wine,
        )
        trim.rotation_euler.y = t * 0.722
    box("Dormer sash", (x, 2.987 * s, 4.267), (0.916, 0.083, 0.981), wine)
    box("Dormer pane", (x, 3.034 * s, 4.267), (0.76, 0.025, 0.838), panes)
    box("Transom", (x, 3.052 * s, 4.31), (0.77, 0.03, 0.036), ivory)
    box("Mullion", (x, 3.052 * s, 4.267), (0.037, 0.03, 0.847), ivory)
    box("Sill", (x, 3.03 * s, 3.77), (1.145, 0.223, 0.09), ivory)
    rod("Roundel", (x, 2.981 * s, 4.937), (x, 3.014 * s, 4.937), 0.079, brass, 16)


for x, s in [(-1.88, -1), (1.88, -1), (0, 1)]:
    dormer(x, s)

group("Exterior • Shuttered windows")
for side in (-1, 1):
    rod(
        "Bullseye frame",
        (side * 3.37, 0, 4.381),
        (side * 3.47, 0, 4.381),
        0.513,
        ivory,
        32,
    )
    rod(
        "Bullseye rim", (side * 3.47, 0, 4.381), (side * 3.49, 0, 4.381), 0.41, wine, 32
    )
    rod("Glazing", (side * 3.49, 0, 4.381), (side * 3.504, 0, 4.381), 0.342, panes, 32)
    for w, h in [(0.691, 0.036), (0.036, 0.691)]:
        box("Cross bar", (side * 3.511, 0, 4.381), (0.033, w, h), ivory)
    for direction in (-1, 1):
        rod(
            "Bargeboard",
            (side * 3.405, direction * 3.185, 3.486),
            (side * 3.405, 0, 5.871),
            0.053,
            shadow,
            6,
        )
    box("Gable band", (3.407 * side, 0, 3.413), (0.107, 6.358, 0.093), stone)


def shuttered_wall(a, extent):

    def wall(name, x, out, z, w, d, h, c):
        return box(
            name,
            (
                x * cos(a) + (extent + out) * sin(a),
                x * sin(a) - (extent + out) * cos(a),
                z,
            ),
            (w, d, h),
            c,
            0.006,
            a,
        )

    for x in (-1.53, 1.53):
        wall("Casing", x, 0.046, 1.67, 1.254, 0.096, 1.745, ivory)
        wall("Reveal", x, 0.096, 1.67, 1.13, 0.048, 1.62, wine)
        wall("Glazing", x, 0.129, 1.67, 1.005, 0.022, 1.5, panes)
        for z in (1.395, 1.948):
            wall("Glazing bar", x, 0.154, z, 1.05, 0.03, 0.042, ivory)
        wall("Centre rail", x, 0.154, 1.67, 0.052, 0.033, 1.53, ivory)
        wall("Limestone sill", x, 0.114, 0.768, 1.434, 0.244, 0.112, stone)
        wall("Hood", x, 0.088, 2.557, 1.427, 0.201, 0.102, stone)
        for direction in (-1, 1):
            sx = x + direction * 0.912
            wall("Shutter", sx, 0.054, 1.67, 0.49, 0.086, 1.673, wine)
            for z in (1.34, 2.006):
                wall("Inset panel", sx, 0.104, z, 0.375, 0.039, 0.532, red)
                wall("Hinge", sx, 0.139, z, 0.302, 0.036, 0.045, iron)


for angle, distance in [(pi, 3.28), (pi / 2, 3.38), (-pi / 2, 3.38)]:
    shuttered_wall(angle, distance)

group("Exterior • Shopfront")
for side in (-1, 1):
    x = 2.088 * side
    box("Door jamb", (0.928 * side, -3.325, 1.21), (0.204, 0.167, 2.42), wine)
    box("Gilt bead", (0.93 * side, -3.414, 1.216), (0.017, 0.013, 2.32), gilt)
    for z, h in ((0.13, 0.26), (2.355, 0.09)):
        box("Post collar", (0.93 * side, -3.339, z), (0.205, 0.208, h), red, 0.008)
    box("Wainscot", (x, -3.327, 0.3385), (2.07, 0.165, 0.677), wine)
    for dx in (-0.675, 0, 0.675):
        box("Raised panel", (x + dx, -3.425, 0.334), (0.587, 0.052, 0.483), red)
    box("Showcase", (x, -3.294, 1.526), (2.056, 0.026, 1.774), panes)
    for dx in (-0.979, 0.979):
        box("Corner stile", (x + dx, -3.371, 1.522), (0.109, 0.183, 1.791), wine)
    for z in (0.675, 2.398):
        box("Shelf", (x, -3.403, z), (2.071, 0.34, 0.097), wine)
    for dx in (-0.337, 0.337):
        box("Glazing rail", (x + dx, -3.497, 1.527), (0.051, 0.062, 1.685), ivory)
    box("Glazing bar", (x, -3.493, 2.035), (1.861, 0.065, 0.059), ivory)
    box("Foot of transom", (x, -3.449, 1.307), (1.892, 0.249, 0.042), brass)
    for j in range(3):
        cx = x + (j - 1) * 0.613
        turn(
            "Copper casserole",
            (cx, -3.424, 1.328),
            [
                (0, 0.125),
                (0.016, 0.135),
                (0.158, 0.135),
                (0.159, 0.142),
                (0.175, 0.148),
                (0.189, 0.067),
                (0.197, 0.028),
                (0.223, 0.025),
            ],
            brass,
            16,
        )
        for t in (-1, 1):
            box("Ear", (cx + t * 0.153, -3.424, 1.438), (0.066, 0.058, 0.022), gilt)
box("Shop fascia", (0, -3.332, 2.762), (6.49, 0.185, 0.713), wine, 0.025)
for z in (2.491, 3.034):
    box("Pinstripe", (0, -3.433, z), (6.364, 0.019, 0.021), gilt)
box("Crown", (0, -3.389, 3.141), (6.615, 0.291, 0.104), ivory)
sign = text("French Alliums", (0, -3.443, 2.759), 0.52, ivory)
sign.data.space_character = 1.11
sign.data.extrude = 0.008
for side in (-1, 1):
    rod(
        "Dot",
        (2.05 * side, -3.438, 2.756),
        (2.05 * side, -3.465, 2.756),
        0.041,
        gilt,
        10,
    )
    box("Rule", (2.483 * side, -3.443, 2.756), (0.615, 0.02, 0.014), gilt)

group("Exterior • Golden onion")
# The projecting trade sign is a sculpted bulb visible from both ends of the street.
box("Iron backplate", (3.065, -3.45, 2.705), (0.139, 0.11, 0.526), iron, 0.016)
tube(
    "Wrought bracket",
    [
        (3.065, -3.448, 2.9),
        (3.065, -4.262, 2.9),
        (3.065, -4.324, 2.872),
        (3.065, -4.338, 2.806),
        (3.065, -4.294, 2.77),
    ],
    0.026,
    iron,
)
tube(
    "Brace",
    [
        (3.065, -3.46, 2.533),
        (3.065, -3.535, 2.623),
        (3.065, -3.617, 2.731),
        (3.065, -3.735, 2.818),
        (3.065, -3.927, 2.901),
    ],
    0.022,
    iron,
)
rod("Drop", (3.065, -4.072, 2.901), (3.065, -4.072, 2.601), 0.013, brass, 12)
tube(
    "Trade ring",
    [
        (3.065, -4.072 + 0.329 * cos(i * pi / 18), 2.342 + 0.329 * sin(i * pi / 18))
        for i in range(37)
    ],
    0.023,
    iron,
)
onion = (3.065, -4.072, 2.071)
rows = [
    (0, 0.041),
    (0.023, 0.112),
    (0.071, 0.18),
    (0.147, 0.226),
    (0.214, 0.229),
    (0.302, 0.194),
    (0.379, 0.118),
    (0.425, 0.054),
    (0.48, 0.027),
]
turn("Gilded onion", onion, rows, gilt, 28)
for i in range(10):
    angle = i * pi / 5
    tube(
        "Flute",
        [
            (onion[0] + r * cos(angle), onion[1] + r * sin(angle), onion[2] + z)
            for z, r in rows
        ],
        0.005,
        brass,
    )
for j in (-1, 0, 1):
    rod(
        "Shoot",
        (3.065, -4.072, 2.513),
        (3.065 + j * 0.068, -4.072 + j * 0.074, 2.65 - abs(j) * 0.064),
        0.021,
        gilt,
        8,
    )
turn(
    "Pendant",
    (3.065, -4.072, 1.924),
    [(0, 0.016), (0.051, 0.047), (0.093, 0.025)],
    gilt,
    12,
)

group("Exterior • Kitchen garden")


def herbs(x, y, z, size, bloom):
    for j in range(12):
        a = j * 2.4
        r = size * (0.46 + 0.46 * sin(j * 0.63) ** 2)
        dz = size * (0.81 + 0.61 * cos(j * 3.17))
        cx, cy = x + r * cos(a), y + r * sin(a)
        # Low-sided tapered leaves, grouped into individual herb plants.
        rings = []
        for f, w in [(0, 0.014), (0.45, size * 0.27), (0.78, size * 0.224), (1, 0.002)]:
            rings.append(
                tuple(
                    (
                        r * f + cos(k * pi / 2) * w * 0.43,
                        sin(k * pi / 2) * w,
                        dz * f + size * 0.2 * sin(f * pi),
                    )
                    for k in range(4)
                )
            )
        leaf = profile(
            "Basil", (x, y, z), tuple(rings), ("455d31", "82963f", "617b35")[j % 3]
        )
        leaf.rotation_euler.z = a
        if bloom and j in (0, 4, 6):
            turn(
                "Geranium",
                (cx, cy, z + dz),
                [(0, 0.02), (0.035, 0.061), (0.073, 0.041), (0.087, 0.01)],
                bloom,
                7,
            )


for side in (-1, 1):
    x = 2.079 * side
    box("Windowbox", (x, -3.609, 0.648), (1.74, 0.281, 0.22), "a55339", finish="wood")
    box("Terracotta lip", (x, -3.609, 0.761), (1.788, 0.327, 0.063), "cb7450")
    box("Soil", (x, -3.613, 0.791), (1.691, 0.25, 0.028), "513031")
    for dx in (-0.568, 0.568):
        box("Console", (x + dx, -3.547, 0.494), (0.084, 0.368, 0.121), wine)
        rod("Brace", (x + dx, -3.437, 0.26), (x + dx, -3.713, 0.481), 0.032, iron, 8)
    for i in range(7):
        herbs(
            x + (i - 3) * 0.237, -3.62, 0.805, 0.161, ("d74243", "fff4c2", None)[i % 3]
        )
    for dx, y, f in [(1.31, -3.957, 1), (1.721, -4.027, 0.684)]:
        x = dx * side
        turn(
            "Herb crock",
            (x, y, 0),
            [
                (z * f, r * f)
                for z, r in [
                    (0, 0.15),
                    (0.08, 0.174),
                    (0.367, 0.215),
                    (0.383, 0.245),
                    (0.437, 0.245),
                    (0.451, 0.213),
                ]
            ],
            "b45c3d",
            16,
        )
        disc("Soil", (x, y, 0.451 * f), 0.207 * f, 0.02, "45332a", 16)
        herbs(x, y, 0.455 * f, 0.332 * f, None)
        for j in range(7):
            a = j * pi / 3.5
            bx, by = x + 0.165 * f * cos(a), y + 0.165 * f * sin(a)
            h = (0.956 + 0.124 * sin(3 * a)) * f
            rod("Lavender stem", (x, y, 0.45 * f), (bx, by, h), 0.006, "677243", 6)
            turn(
                "Lavender",
                (bx, by, h),
                [(0, 0.025), (0.075, 0.035), (0.156, 0.004)],
                "8f72b7",
                7,
            )
