"""A compact interpretation of the original, pre-makeover Nino's dining room."""

from math import cos, pi, sin

import bpy
from studio import (
    ball,
    box,
    disc,
    group,
    light,
    mat,
    profile,
    put,
    rod,
    text,
    tube,
    turn,
)

width, depth, height = 8.6, 7.8, 3.15
eye = ((0.33, -3.62, 1.63), (-0.08, 1.25, 1.24), 18)
side = 0.45
detail = ((0.33, -0.935, 1.63), (0.039, 0.674, 1.172), 44)
reference = ((0.08, -1.265, 1.45), (-3.9, -1.216, 1.346), 33)

plaster, pine, wood, dark = "f8dfb4", "c9894f", "7b4029", "482920"
brass, cream, sage, red = "d8a856", "fff2cd", "87a495", "b12936"
brick, green, steel = "b95538", "185c47", mat("bac5c6", metal=0.48)
lamp = mat("ffdb8f", glow=2)

group("Dining room • pine panelling")
box("Carpet", (0, 0, -0.02), (width, depth, 0.04), "85453e", finish="linen")
box("Back", (0, 3.82, height / 2), (width, 0.16, height), plaster)
for s in (-1, 1):
    box("Side", (s * 4.22, -0.08, height / 2), (0.16, 7.64, height), plaster)
    box("Panelling", (s * 4.12, -0.08, 0.56), (0.05, 7.64, 1.12), pine, finish="wood")
    for z in (0.08, 1.14, height - 0.08):
        box("Rail", (s * 4.08, -0.08, z), (0.085, 7.64, 0.09), wood, finish="wood")
    for i in range(34):
        box("Groove", (s * 4.093, -3.78 + i * 0.22, 0.6), (0.008, 0.01, 1), "9b5d37", 0)
    if s < 0:
        continue
    for y in (-2.04, 0.24):
        box("Picture", (s * 4.074, y, 1.94), (0.065, 0.92, 0.91), wood)
        box("Gilt", (s * 4.036, y, 1.94), (0.025, 0.85, 0.84), brass)
        box("Landscape", (s * 4.018, y, 1.94), (0.02, 0.78, 0.77), "799789")
        ball("Sun", (s * 4.008, y + 0.17, 2.08), (0.01, 0.115, 0.115), cream)
        for k in (-1, 1):
            z = 1.89 + k * 0.15
            for r, x, c in (
                (0.175, 4.06, cream),
                (0.147, 4.035, "396293"),
                (0.112, 4.01, cream),
            ):
                rod(
                    "Collector plate",
                    (s * x, y + k * 0.75, z),
                    (s * (x - 0.03), y + k * 0.75, z),
                    r,
                    c,
                    32,
                )

for s in (-1, 1):
    box("Entrance base", (s * 2.49, -3.82, 0.055), (3.3, 0.16, 0.11), dark)
group("Front • street entrance", cut=True)
for s in (-1, 1):
    box("Shopfront", (s * 2.49, -3.82, 1.63), (3.3, 0.16, height - 0.11), plaster)
    box("Window", (s * 2.49, -3.72, 1.64), (2.72, 0.055, 1.78), "859e9f")
box("Entry lintel", (0, -3.82, 2.8), (1.68, 0.16, 0.7), plaster)
box("Awning", (0, -3.86, 2.65), (8.3, 0.08, 0.51), green)
text(
    "N I N O ' S    •    R I S T O R A N T E   &   C L E A N I N G",
    (0, -3.904, 2.65),
    0.22,
    cream,
)
box("Ceiling", (0, 0, height + 0.03), (width, depth, 0.06), plaster)

group("Brick arch • service corridor")


# Round-topped timber door and an open arched service window.
def arch(x, y, spring, radius, frame):
    for s in (-1, 1):
        box(
            "Jamb",
            (x + s * (radius + 0.075), y, spring / 2),
            (0.15, 0.25, spring),
            frame,
            finish="wood",
        )
    for i in range(18):
        a, b = i * pi / 18, (i + 1) * pi / 18
        outline = [
            (x + r * cos(t), spring + r * sin(t))
            for t, r in (
                (a, radius),
                (b, radius),
                (b, radius + 0.15),
                (a, radius + 0.15),
            )
        ]
        profile(
            "Arch",
            (0, y, 0),
            tuple(tuple((u, d, v) for u, v in outline) for d in (-0.13, 0.13)),
            frame,
            0.004,
        )


# Only the small arch opens into the corridor. The door is a closed leaf.
box("Corridor", (1.13, 2.02, height / 2), (2.36, 0.16, height), plaster)
box("Booth partition", (3.23, 2.02, 0.61), (1.84, 0.16, 1.22), pine)
box("Cap", (3.23, 2.02, 1.22), (1.84, 0.23, 0.08), wood, finish="wood")
box("Lintel", (3.23, 2.02, 2.94), (1.84, 0.16, 0.42), plaster)
for x in (2.43, 4.03):
    box("Pier", (x, 2.02, 1.96), (0.24, 0.16, 1.52), brick)
arch(3.23, 2.02, 1.96, 0.60, brick)
for i in range(18):
    a, b = i * pi / 18, (i + 1) * pi / 18
    outline = [(3.23 + 0.75 * cos(t), 1.96 + 0.75 * sin(t)) for t in (a, b)]
    outline += [(u, 2.73) for u, v in reversed(outline)]
    profile(
        "Spandrel",
        (0, 2.02, 0),
        tuple(tuple((u, d, v) for u, v in outline) for d in (-0.08, 0.08)),
        brick,
    )
arch(1.32, 1.9, 1.72, 0.54, dark)
for z in (1.28, 1.94, 2.60):
    box("Picture", (0.301, 1.898, z), (0.54, 0.09, 0.53), wood)
    box("Mount", (0.301, 1.844, z), (0.47, 0.023, 0.46), cream)
    box("Print", (0.301, 1.829, z), (0.39, 0.016, 0.34), "739396")
    ball("Sun", (0.34, 1.819, z + 0.04), (0.062, 0.009, 0.062), cream)
    box("Hills", (0.301, 1.811, z - 0.106), (0.39, 0.025, 0.13), green)
box("Door", (1.32, 1.89, 0.86), (1.08, 0.095, 1.72), wood, finish="wood")
rod("Door crown", (1.32, 1.85, 1.72), (1.32, 1.93, 1.72), 0.54, wood, 36)
for x in (1.07, 1.57):
    for z in (0.51, 1.34):
        box("Panel", (x, 1.836, z), (0.41, 0.028, 0.73), dark, finish="wood")
        box("Panel", (x, 1.817, z), (0.35, 0.016, 0.66), wood, finish="wood")
ball("Door handle", (1.71, 1.77, 1), (0.052, 0.065, 0.052), brass)
box("Tiled service floor", (0, 2.88, 0.002), (8.25, 1.7, 0.008), "c5b8a2")

group("Pasta station • lattice and tricolore")
box("Rear worktop", (-2.41, 3.39, 0.45), (3.35, 0.64, 0.9), wood, finish="wood")
box("Stainless top", (-2.41, 3.39, 0.92), (3.4, 0.67, 0.04), steel)
for slope in (-1, 1):
    for i in range(-4, 13):
        x = -4.11 + i * 0.37
        a, b = max(0, -4.11 - x), min(1.68, -0.68 - x)
        if b > a:
            rod(
                "Lattice",
                (x + a, 3.68, 2.19 + slope * (a - 0.84)),
                (x + b, 3.68, 2.19 + slope * (b - 0.84)),
                0.026,
                pine,
                6,
            )
for i, c in enumerate((green, cream, red)):
    box("Tricolore", (-2.48 + (i - 1) * 0.87, 3.56, 2.14), (0.87, 0.09, 0.94), c)
text("NINO'S", (-2.48, 3.501, 2.2), 0.209, dark)
text("SINCE 1958", (-2.48, 3.501, 2.01), 0.09, dark)
box("Pass", (-2.45, 1.78, 0.44), (2.95, 0.73, 0.88), wood, finish="wood")
box("Marble", (-2.45, 1.78, 0.91), (3.02, 0.79, 0.06), cream, 0.02, finish="stone")
for z in (0.14, 0.77):
    box("Bar rail", (-2.45, 1.402, z), (2.95, 0.06, 0.055), pine, finish="wood")
for x in (-3.75, -2.45, -1.15):
    box("Trim", (x, 1.4, 0.46), (0.055, 0.06, 0.65), pine, finish="wood")
box("Board", (-2.41, 1.76, 0.958), (1.02, 0.58, 0.036), "fffdf1", finish="stone")
box("Pasta roller", (-2.73, 1.78, 1.081), (0.29, 0.27, 0.21), steel, 0.028)
rod("Pasta roller", (-2.9, 1.634, 1.09), (-2.56, 1.634, 1.09), 0.054, dark)
rod("Rolling pin", (-2.42, 1.66, 1.014), (-2.01, 1.66, 1.014), 0.036, cream)
turn(
    "Flour bowl",
    (-1.55, 1.75, 0.94),
    [(0, 0.09), (0.145, 0.193), (0.145, 0.174), (0.044, 0.09)],
    cream,
)
for x in (-3.54, -3.39, -1.08, -1.25):
    turn(
        "Bottle",
        (x, 3.28, 0.94),
        [(0, 0.054), (0.19, 0.054), (0.23, 0.024), (0.32, 0.024)],
        green,
    )
    disc("Label", (x, 3.28, 1.06), 0.055, 0.09, cream)

# Bottles and earthenware sit on a shelf above the tricolore.
box("Lattice shelf", (-2.47, 3.54, 2.664), (2.94, 0.32, 0.08), wood, finish="wood")
for i in range(8):
    x = -3.66 + i * 0.332
    c = (cream, "d4a568", "dedac8", "8c7651")[i % 4]
    turn(
        "Storage jar",
        (x, 3.49, 2.705),
        [(0, 0.083), (0.063, 0.117), (0.133, 0.113), (0.185, 0.066), (0.224, 0.066)],
        c,
    )
    disc("Pottery lip", (x, 3.49, 2.927), 0.076, 0.022, c)
    disc("Rim", (x, 3.49, 2.942), 0.06, 0.006, dark)
# The demonstration shot shows the roller on a separate white work board.
for x in (-3.48, -3.215):
    turn(
        "Portion bowl",
        (x, 1.79, 0.94),
        [(0, 0.07), (0.083, 0.112), (0.083, 0.103), (0.022, 0.062)],
        cream,
    )
    ball("Dough", (x, 1.79, 1.002), (0.088, 0.088, 0.044), "e7c686")
for z in (1.076, 1.152):
    rod("Steel rolls", (-2.87, 1.586, z), (-2.592, 1.586, z), 0.028, steel)
for x in (-2.89, -2.57):
    box("Roller end", (x, 1.722, 1.073), (0.042, 0.33, 0.213), steel, 0.013)
rod("Handle", (-2.915, 1.717, 1.077), (-3.021, 1.717, 1.077), 0.015, steel)
rod("Handle", (-3.021, 1.717, 1.077), (-3.021, 1.717, 1.188), 0.014, steel)
rod("Handle", (-3.021, 1.717, 1.188), (-3.135, 1.717, 1.188), 0.022, pine)
for x in (-3.626, -1.286):
    rod("Bar pendant", (x, 1.704, 2.262), (x, 1.704, height), 0.008, dark)
    turn(
        "Brass shade",
        (x, 1.704, 2.128),
        [(0, 0.151), (0.128, 0.042), (0.156, 0.04)],
        brass,
    )
    ball("Bulb", (x, 1.704, 2.137), (0.076, 0.076, 0.064), lamp)

# House china and the folded red linen are shared across both dining areas.
porcelain = mat("fff6e0", rough=0.28)
silver = mat("e2e5e4", metal=0.84, rough=0.21)
glass = mat("dbefea", rough=0.19)
glass.node_tree.nodes.get("Principled BSDF").inputs[
    "Transmission Weight"
].default_value = 0.53


def plate(x, y, z):
    turn(
        "Side plate",
        (x, y, z),
        [
            (0, 0.059),
            (0.003, 0.062),
            (0.006, 0.062),
            (0.009, 0.078),
            (0.013, 0.091),
            (0.023, 0.11),
            (0.025, 0.118),
            (0.029, 0.119),
            (0.031, 0.117),
            (0.029, 0.109),
            (0.02, 0.09),
            (0.014, 0.074),
            (0.012, 0.059),
        ],
        porcelain,
        40,
    )
    turn(
        "Rim stripe",
        (x, y, z),
        [(0.028, 0.105), (0.029, 0.108), (0.029, 0.106)],
        "ab814d",
        40,
    )
    # Flatware, with a slight taper on the handles and four tines.
    for side in (-1, 1):
        length = 0.136
        v = y + 0.145 * side
        box("Handle", (x - 0.025, v, z + 0.004), (length, 0.015, 0.007), silver, 0.003)
        ball("Handle tip", (x - 0.089, v, z + 0.004), (0.012, 0.009, 0.004), silver)
        if side < 0:
            box(
                "Knife blade",
                (x + 0.071, v, z + 0.004),
                (0.083, 0.021, 0.004),
                silver,
                0.002,
            )
        else:
            box(
                "Fork shoulder",
                (x + 0.052, v, z + 0.005),
                (0.031, 0.03, 0.005),
                silver,
                0.002,
            )
            for i in range(4):
                offset = v + (i - 1.5) * 0.008
                rod(
                    "Tine",
                    (x + 0.066, offset, z + 0.005),
                    (x + 0.102, offset, z + 0.011),
                    0.0018,
                    silver,
                    8,
                )


def napkin(x, y, z, scale):
    # Twin fan folds flare away from a narrow ridge. Each half is turned
    # under at the hem so the individual layers can be seen from the aisle.
    for half in (-1, 1):
        rings = []
        for t in (1, 0.92, 0.54, 0, -0.54, -0.92, -1):
            u = t * half
            rings.append(
                tuple(
                    (a * scale, b * half * scale, h * scale)
                    for a, b, h in (
                        (u * 0.083, 0.106, 0.002),
                        (u * 0.083, 0.006, 0.002),
                        (u * 0.045, 0.002, 0.08),
                        (u * 0.008, 0.002, 0.144),
                        (u * 0.008, 0.013, 0.14),
                        (u * 0.052, 0.068, 0.068),
                        (u * 0.083, 0.106, 0.017),
                    )
                )
            )
        profile("Crimson napkin", (x, y, z), tuple(rings), "ab1436", 0.003)
        # Piped edge follows the pyramidal fold without bridging the seam.
        for t in (-1, 1):
            tube(
                "Linen hem",
                [
                    (x + t * a * scale, y + half * b * scale, z + h * scale)
                    for a, b, h in (
                        (0.083, 0.106, 0.007),
                        (0.083, 0.011, 0.007),
                        (0.045, 0.006, 0.079),
                        (0.007, 0.006, 0.138),
                    )
                ],
                0.0016 * scale,
                "dc4e63",
            )


def tumbler(x, y, z):
    # Alternating facets along the wall and a smooth rolled lip.
    rings = []
    for h, r, rib in (
        (0, 0.035, 0),
        (0.007, 0.039, 0),
        (0.012, 0.039, 0.002),
        (0.114, 0.046, 0.002),
        (0.122, 0.047, 0),
        (0.125, 0.046, 0),
        (0.125, 0.043, 0),
        (0.12, 0.042, 0),
        (0.016, 0.035, 0),
        (0.012, 0.03, 0),
    ):
        rings.append(
            tuple(
                (
                    (r + rib * (i % 2)) * cos(i * pi / 24),
                    (r + rib * (i % 2)) * sin(i * pi / 24),
                    h,
                )
                for i in range(48)
            )
        )
    profile("Fluted water glass", (x, y, z), tuple(rings), glass)


def shaker(x, y, z, salt):
    turn(
        "Faceted shaker",
        (x, y, z),
        [(0, 0.027), (0.005, 0.032), (0.011, 0.032), (0.084, 0.023), (0.089, 0.02)],
        glass,
        8,
    )
    turn(
        "Salt" if salt else "Pepper",
        (x, y, z),
        [(0.008, 0.026), (0.073, 0.02)],
        "fffaf0" if salt else "583721",
        8,
    )
    turn(
        "Shaker cap",
        (x, y, z),
        [
            (0.085, 0.022),
            (0.088, 0.024),
            (0.091, 0.024),
            (0.102, 0.021),
            (0.11, 0.014),
            (0.112, 0.009),
        ],
        silver,
    )
    count = 5 if salt else 3
    for i in range(count):
        a = i * 2 * pi / count
        disc(
            "Perforation",
            (x + 0.006 * cos(a), y + 0.006 * sin(a), z + 0.1121),
            0.00137,
            0.0003,
            dark,
            8,
        )


# Fresh tagliatelle feeds from the gap between the paired rollers.
pasta = mat("efc269", rough=0.64)
for i in range(14):
    x = -2.834 + i * 0.016
    path = (
        (1.599, 1.114),
        (1.571, 1.114),
        (1.547, 1.109),
        (1.538, 1.098),
        (1.531 + 0.005 * cos(i), 1.014),
        (1.524, 0.989),
        (1.507, 0.98),
        (1.493 + 0.01 * cos(i * 1.9), 0.978),
    )
    rings = tuple(
        (
            (x - 0.007, y, z - 0.001),
            (x + 0.007, y, z - 0.001),
            (x + 0.007, y, z + 0.001),
            (x - 0.007, y, z + 0.001),
        )
        if index not in (3, 4)
        else (
            (x - 0.007, y + 0.001, z),
            (x + 0.007, y + 0.001, z),
            (x + 0.007, y - 0.001, z),
            (x - 0.007, y - 0.001, z),
        )
        for index, (y, z) in enumerate(path)
    )
    profile("Tagliatelle", (0, 0, 0), rings, pasta)
for j in range(3):
    cx, cy = -2.381 + j * 0.184, 1.864 + 0.039 * sin(2 * j)
    for i in range(4):
        strand = []
        for k in range(49):
            t = k * pi / 14 + i
            r = 0.04 + i * 0.007 + 0.004 * cos(4 * t + i)
            z = 0.982 + 0.009 * i + 0.004 * sin(t * 3 + j) + 0.005 * sin(t / 4)
            strand.append((cx + r * cos(t), cy + r * sin(t), z))
        tube("Nest", strand, 0.005, pasta)
ball("Flour", (-1.55, 1.75, 1.044), (0.158, 0.15, 0.061), "fff8de")
rod("Scoop", (-1.574, 1.76, 1.068), (-1.72, 1.885, 1.211), 0.013, wood)
for x in (-2.892, -2.57):
    for z in (1.071, 1.151):
        rod("Roller pin", (x, 1.548, z), (x, 1.56, z), 0.009, dark)
for x in (-2.478, -1.952):
    rod(
        "Rolling pin handle",
        (x - 0.059, 1.66, 1.014),
        (x + 0.059, 1.66, 1.014),
        0.015,
        pine,
    )
for x in (-3.54, -3.39, -1.08, -1.25):
    disc("Neck seal", (x, 3.28, 1.248), 0.026, 0.042, red)
    disc("Cork", (x, 3.28, 1.272), 0.022, 0.017, pine)
    for z in (1.022, 1.098):
        disc("Label trim", (x, 3.28, z), 0.056, 0.004, red)
    text("OLIO", (x, 3.222, 1.06), 0.019, green)

group("Family table • linen and wall from Michael’s introduction")
# The family meeting takes place at a white cloth, away from the checked booths.
fx, fy = -2.76, -1.08
box("Family table", (fx, fy, 0.731), (1.08, 3.14, 0.058), wood, finish="wood")
for s in (-1, 1):
    for t in (-1, 1):
        box(
            "Leg",
            (fx + s * 0.452, fy + t * 1.44, 0.36),
            (0.088, 0.088, 0.72),
            dark,
            finish="wood",
        )
    box(
        "Linen drop",
        (fx + s * 0.55, fy, 0.614),
        (0.022, 3.2, 0.31),
        "fff9f2",
        finish="linen",
    )
    box(
        "Linen end",
        (fx, fy + s * 1.59, 0.614),
        (1.10, 0.022, 0.31),
        "fff9f2",
        finish="linen",
    )
box("White linen", (fx, fy, 0.766), (1.124, 3.2, 0.018), "fff9f2", finish="linen")
for i in range(4):
    y = fy + (i - 1.5) * 0.78
    for s in (-1, 1):
        # Leave a chair slightly pulled out where Michael stands.
        x = fx + s * (0.93 if i == 1 and s < 0 else 0.80)
        box("Seat", (x, y, 0.446), (0.44, 0.455, 0.082), wood, 0.026, finish="wood")
        box("Leather", (x, y, 0.49), (0.407, 0.425, 0.054), "b57848", 0.026)
        for k in (-1, 1):
            box(
                "Foot",
                (x - s * 0.184, y + k * 0.19, 0.216),
                (0.048, 0.045, 0.432),
                wood,
                finish="wood",
            )
            rod(
                "Upright",
                (x + s * 0.185, y + k * 0.19, 0.024),
                (x + s * 0.246, y + k * 0.206, 0.948),
                0.028,
                wood,
            )
        back = (x + s * 0.227, y, 0.76)
        box(
            "Back rest", back, (0.053, 0.422, 0.337), wood, 0.022, finish="wood"
        ).rotation_euler.y = s * 0.07
        box(
            "Camel leather", back, (0.074, 0.36, 0.272), "bc8757", 0.027
        ).rotation_euler.y = s * 0.07
        box(
            "Top rail",
            (x + s * 0.244, y, 0.945),
            (0.064, 0.481, 0.056),
            wood,
            0.018,
            finish="wood",
        )
        cx = fx + s * 0.338
        plate(cx, y, 0.775)
        napkin(cx, y + 0.264, 0.775, 0.93)
    if i in (0, 2):
        for k in (-1, 1):
            shaker(fx + k * 0.046, y, 0.775, k < 0)
        tumbler(fx, y + 0.142, 0.775)

# Match the order in the standing shot: lattice, switch, gilt-framed
# painting, triangular cluster of blue dishes, then a second painting.
for i in range(28):
    box(
        "Brick post",
        (-3.99, -2.96, 0.056 + i * 0.112),
        (0.28, 0.24, 0.106),
        ("9c4b38", "aa5945", "914637")[i % 3],
    )
box("Return", (-4.08, -3.41, 2.15), (0.11, 0.65, 1.82), "714936")
for k in (-1, 1):
    for i in range(5):
        rod(
            "Screen",
            (-4.0, -3.71, 1.59 + 0.298 * i + 0.29 * k),
            (-4.0, -3.11, 1.59 + 0.298 * i - 0.29 * k),
            0.025,
            pine,
            6,
        )
box("Switch plate", (-4.124, -2.07, 1.343), (0.034, 0.15, 0.125), cream)
for i, c in enumerate((dark, cream)):
    box("Rocker", (-4.101, -2.104 + i * 0.074, 1.348), (0.019, 0.022, 0.046), c)


def painting(y, z, width, hue, portrait=False):
    h = width * 0.833
    for i, c in enumerate((dark, brass, wood, "ecc682", hue)):
        box(
            "Gilt frame",
            (-4.12 + i * 0.02, y, z),
            (0.026, width - i * 0.043, h - i * 0.043),
            c,
            0.006,
        )
    if portrait:
        # A little relief of two seated figures, in the colours of the print behind the family.
        box("Floor", (-4.022, y, z - 0.203), (0.014, 0.901, 0.296), "957288")
        box("Dado", (-4.018, y, z - 0.054), (0.015, 0.9, 0.038), "9f7c4c")
        for u in (-0.32, 0.32):
            box(
                "Panel",
                (-4.018, y + u, z + 0.117),
                (0.014, 0.19, 0.222),
                "977245",
                finish="wood",
            )
            box("Inlay", (-4.010, y + u, z + 0.117), (0.014, 0.169, 0.204), "c0a57f")
        ball("Rug", (-4.005, y, z - 0.28), (0.005, 0.276, 0.048), "ac482d")
        box(
            "Settee",
            (-4.006, y + 0.12, z - 0.1),
            (0.017, 0.306, 0.113),
            "ac674e",
            0.005,
        )
        for sign, colour in ((-1, "513535"), (1, "78a6b5")):
            ball(
                "Coat",
                (-3.993, y + sign * 0.075, z + 0.018),
                (0.01, 0.069, 0.127),
                colour,
            ).rotation_euler.x = sign * 0.32
            ball(
                "Hair",
                (-3.985, y + sign * 0.068, z + 0.163),
                (0.012, 0.068, 0.074),
                "623d33",
            )
            ball(
                "Face",
                (-3.978, y + sign * 0.047, z + 0.151),
                (0.012, 0.044, 0.053),
                "e6ab74",
            )
        ball(
            "Breeches", (-3.98, y - 0.145, z - 0.149), (0.01, 0.036, 0.118), "dfbd85"
        ).rotation_euler.x = -0.44
        ball(
            "Skirt", (-3.964, y - 0.012, z - 0.147), (0.01, 0.087, 0.156), "7aa6b5"
        ).rotation_euler.x = -0.63
        return
    # Small stylised landscape in the original blue, russet and ochre palette.
    box(
        "Terrace", (-4.022, y, z - h * 0.24), (0.014, width * 0.79, h * 0.267), "b47e62"
    )
    ball(
        "Hill",
        (-4.017, y - width * 0.109, z - h * 0.085),
        (0.009, width * 0.273, h * 0.108),
        "6e7853",
    )
    ball(
        "Sun",
        (-4.014, y + 0.12 * width, z + h * 0.19),
        (0.007, width * 0.079, width * 0.079),
        cream,
    )
    for j in range(3):
        ball(
            "Cypress",
            (-4.006, y + width * (0.21 + j * 0.067), z),
            (0.009, width * 0.029, h * (0.23 - j * 0.039)),
            green,
        )
    box(
        "Villa",
        (-4.002, y - width * 0.121, z - 0.062 * h),
        (0.014, width * 0.212, h * 0.197),
        "f2cf8c",
    )
    box(
        "Roof",
        (-3.999, y - width * 0.121, z + 0.047 * h),
        (0.018, width * 0.239, h * 0.042),
        brick,
    )
    for k in (-1, 0, 1):
        box(
            "Shutter",
            (-3.99, y - width * (0.121 + k * 0.062), z - 0.059 * h),
            (0.013, width * 0.027, h * 0.08),
            dark,
            0.001,
        )


painting(-1.216, 1.91, 1.082, "d1b482", portrait=True)
painting(0.564, 2.03, 0.854, "acafa3")
for y, z, col in (
    (-0.452, 1.895, "7b90af"),
    (-0.105, 2.095, "47668f"),
    (-0.105, 1.695, "36537a"),
):
    for i, (r, c) in enumerate(
        ((0.166, cream), (0.153, col), (0.131, cream), (0.111, col), (0.106, "ebe2ce"))
    ):
        rod(
            "Porcelain",
            (-4.118 + i * 0.011, y, z),
            (-4.104 + i * 0.011, y, z),
            r,
            c,
            36,
        )
    for j in range(12):
        a = j * pi / 6
        ball(
            "Border",
            (-4.09, y + 0.142 * cos(a), z + 0.142 * sin(a)),
            (0.004, 0.008, 0.008),
            cream,
        )
    ball("Medallion", (-4.052, y, z - 0.003), (0.006, 0.081, 0.049), col)
    ball("Inset", (-4.048, y, z - 0.01), (0.004, 0.064, 0.038), cream)

group("Booths • gingham dining tables")


def gingham(w):
    # One mesh for a folded cloth. Keep the checks continuous over both drops.
    verts, faces, colors = [], [], []

    def panel(origin, u, v, cols, rows):
        for j in range(rows):
            for i in range(cols):
                first = len(verts)
                for a, b in ((i, j), (i + 1, j), (i + 1, j + 1), (i, j + 1)):
                    verts.append(
                        tuple(o + a * dx + b * dy for o, dx, dy in zip(origin, u, v))
                    )
                faces.append(tuple(range(first, first + 4)))
                colors.append((i % 2) + (j % 2))

    span = w * 0.04
    panel((-span, -0.48, 0), (0.08, 0, 0), (0, 0.08, 0), w, 12)
    for s in (-1, 1):
        panel((span * s, 0.48 * s, 0), (0, -0.08 * s, 0), (0, 0, -0.08), 12, 3)
        panel((-span * s, 0.48 * s, 0), (0.08 * s, 0, 0), (0, 0, -0.08), w, 3)
    mesh = bpy.data.meshes.new("Checked linen")
    mesh.from_pydata(verts, [], faces)
    for c in ("fff8e6", "e69081", "aa2931"):
        mesh.materials.append(mat(c))
    for face, index in zip(mesh.polygons, colors):
        face.material_index = index
    mesh.update()
    return mesh


wide = gingham(18)
x = 3.18
for y in (-2.04, 0.24):
    disc("Table foot", (x, y, 0.04), 0.36, 0.08, dark)
    disc("Pedestal", (x, y, 0.4), 0.087, 0.72, dark)
    box("Top", (x, y, 0.74), (1.42, 0.94, 0.045), wood)
    put("Gingham", (x, y, 0.765), wide)
    for s in (-1, 1):
        box(
            "Booth base",
            (x, y + s * 0.77, 0.19),
            (1.65, 0.54, 0.38),
            dark,
            0.037,
            finish="wood",
        )
        box(
            "Cushion",
            (x, y + s * 0.74, 0.414),
            (1.68, 0.61, 0.16),
            sage,
            0.069,
            finish="linen",
        )
        box(
            "Banquette",
            (x, y + s * 0.996, 0.714),
            (1.67, 0.18, 0.795),
            sage,
            0.07,
            finish="linen",
        )
        for k in (-1, 1):
            cx, cy = x + k * 0.34, y + s * 0.285
            plate(cx, cy, 0.766)
            napkin(cx, cy, 0.779, 0.61)
            tumbler(cx + k * 0.17, cy - s * 0.162, 0.766)
    turn(
        "Wine bottle",
        (x - 0.066, y, 0.765),
        [(0, 0.05), (0.212, 0.05), (0.25, 0.021), (0.33, 0.021)],
        green,
    )
    disc("Label", (x - 0.066, y, 0.909), 0.051, 0.09, cream)
    disc("Candle", (x + 0.083, y, 0.827), 0.042, 0.123, lamp)
    disc("Bottle foil", (x - 0.066, y, 1.058), 0.024, 0.076, red)
    disc("Cork", (x - 0.066, y, 1.102), 0.018, 0.018, wood)
    for z in (0.872, 0.946, 1.07, 1.087):
        disc("Chianti trim", (x - 0.066, y, z), 0.052 if z < 1 else 0.025, 0.004, brass)
    text("VINO", (x - 0.119, y, 0.905), 0.019, red, -pi / 2)
    turn(
        "Votive",
        (x + 0.083, y, 0.765),
        [(0, 0.04), (0.008, 0.053), (0.026, 0.052), (0.028, 0.044)],
        brass,
    )
    rod("Wick", (x + 0.083, y, 0.888), (x + 0.083, y, 0.902), 0.0038, dark)
    ball("Flame", (x + 0.083, y, 0.921), (0.011, 0.011, 0.029), lamp)
    for s in (-1, 1):
        box("Piping", (x, y + s * 0.911, 1.035), (1.60, 0.019, 0.017), "b9c6a2")
        for i in range(-3, 4):
            px = x + i * 0.206
            ball("Button", (px, y + s * 0.902, 0.857), (0.017, 0.011, 0.017), "648375")
            box(
                "Channel",
                (px, y + s * 0.905, 0.758),
                (0.006, 0.005, 0.451),
                "719180",
                0.002,
            )
    rod("Pendant", (x, y, 2.41), (x, y, height), 0.011, dark)
    turn(
        "Pleated shade",
        (x, y, 2.2),
        [(0, 0.276), (0.043, 0.276), (0.215, 0.101)],
        green,
        10,
    )
    disc("Gold edge", (x, y, 2.203), 0.281, 0.025, brass)
    disc("Glass", (x, y, 2.185), 0.25, 0.018, lamp)
    light("Warm pool", (x, y, 2.06), 36)

group("Host • brass trim and lacquer")
gold = mat("e6ad56", metal=0.71, rough=0.28)
bronze = mat("b97333", metal=0.56, rough=0.32)
black = mat("281d1c", rough=0.24)
paper = "fff5df"
top = 1.0475
box("Host stand", (0.035, 0.66, 0.489), (1.18, 0.58, 0.978), wood, 0.032, finish="wood")
box("Foot", (0.035, 0.66, 0.07), (1.255, 0.65, 0.14), dark, 0.018, finish="wood")
box("Ledge", (0.035, 0.66, 1.01), (1.3, 0.69, 0.075), dark, 0.022, finish="wood")
box("Moulding", (0.035, 0.66, 0.95), (1.23, 0.641, 0.058), wood, 0.017, finish="wood")
for z, w, d in ((0.155, 1.202, 0.612), (0.945, 1.234, 0.645), (1.012, 1.304, 0.694)):
    box("Brass inlay", (0.035, 0.66, z), (w, d, 0.009), gold)
for x in (-0.515, 0.585):
    box("Stile", (x, 0.359, 0.556), (0.065, 0.045, 0.76), dark, finish="wood")
    for i in (-0.017, 0, 0.017):
        box("Fluting", (x + i, 0.334, 0.556), (0.006, 0.009, 0.68), pine)
box("Plaque", (0.035, 0.356, 0.63), (1.03, 0.031, 0.427), gold, 0.015)
box("Enamel", (0.035, 0.333, 0.63), (0.991, 0.02, 0.39), green)
text("N I N O ' S", (0.035, 0.319, 0.686), 0.179, cream)
text(
    "RISTORANTE & CLEANING", (0.035, 0.319, 0.534), 0.069, cream
).data.space_character = 1.1
for s in (-1, 1):
    for t in (-1, 1):
        ball(
            "Boss",
            (0.035 + s * 0.471, 0.322, 0.63 + t * 0.167),
            (0.009, 0.004, 0.009),
            gold,
        )
    box("Rule", (0.035 + s * 0.345, 0.32, 0.536), (0.17, 0.005, 0.004), brass)
box("Writing pad", (0.035, 0.66, top + 0.003), (1.222, 0.61, 0.006), "34564b", 0.003)
desk = top + 0.006
for s in (-1, 1):
    box("Gilt edge", (0.035, 0.66 + s * 0.292, desk), (1.193, 0.002, 0.0008), brass, 0)
    box("Gilt edge", (0.035 + s * 0.595, 0.66, desk), (0.002, 0.584, 0.0008), brass, 0)

group("Call bell • polished brass and ebony")
bx, by = 0.431, 0.534


def bell_part(name, rings, c):
    turn(name, (bx, by, desk), rings, c, n=64, bevel=0.0007)


bell_part(
    "Ebony foot",
    [
        (0, 0.108),
        (0.006, 0.116),
        (0.013, 0.116),
        (0.019, 0.11),
        (0.022, 0.102),
        (0.027, 0.101),
        (0.029, 0.105),
        (0.035, 0.104),
        (0.041, 0.092),
        (0.046, 0.089),
    ],
    black,
)
bell_part("Foot trim", [(0.021, 0.106), (0.024, 0.107), (0.027, 0.105)], gold)
bell_part("Pin", [(0.046, 0.018), (0.062, 0.017)], bronze)
bell_part(
    "Sound chamber",
    [
        (0.052, 0.091),
        (0.055, 0.095),
        (0.064, 0.096),
        (0.067, 0.093),
        (0.071, 0.09),
        (0.079, 0.089),
        (0.093, 0.085),
        (0.107, 0.078),
        (0.118, 0.069),
        (0.128, 0.057),
        (0.136, 0.042),
        (0.141, 0.024),
        (0.143, 0.016),
    ],
    gold,
)
bell_part("Lip", [(0.063, 0.096), (0.065, 0.096), (0.066, 0.095)], bronze)
bell_part("Plunger collar", [(0.141, 0.023), (0.146, 0.022), (0.148, 0.014)], bronze)
bell_part("Plunger", [(0.147, 0.008), (0.169, 0.008), (0.174, 0.016)], steel)
bell_part(
    "Button",
    [(0.17, 0.025), (0.176, 0.031), (0.181, 0.031), (0.185, 0.027), (0.187, 0.012)],
    black,
)
bell_part("Button trim", [(0.177, 0.0315), (0.179, 0.0315)], gold)
box(
    "Please ring • block",
    (bx, 0.79, desk + 0.123),
    (0.258, 0.067, 0.246),
    wood,
    0.007,
    finish="wood",
)
box(
    "Please ring • border", (bx, 0.754, desk + 0.19), (0.251, 0.009, 0.097), gold, 0.004
)
box(
    "Please ring • enamel",
    (bx, 0.748, desk + 0.19),
    (0.241, 0.006, 0.087),
    "74282a",
    0.002,
)
text("PLEASE RING", (bx, 0.743, desk + 0.2), 0.029, cream)
text("F O R   S E R V I C E", (bx, 0.743, desk + 0.172), 0.013, cream)

group("Cleaning evidence • instant prints")


def photograph(x, y, subject, time, wall):
    # Shallow relief on thick card, each resting in a grooved brass holder.
    z = desk + 0.213
    box(
        "Photo foot",
        (x, y, desk + 0.012),
        (0.179, 0.108, 0.024),
        dark,
        0.005,
        finish="wood",
    )
    box("Clip", (x, y, desk + 0.032), (0.131, 0.031, 0.017), gold, 0.004)
    box(
        "Backing",
        (x, y + 0.008, z - 0.024),
        (0.261, 0.013, 0.317),
        wood,
        0.004,
        finish="wood",
    )
    box("Print", (x, y, z - 0.024), (0.256, 0.005, 0.312), paper, 0.002)
    box("Tint", (x, y - 0.004, z), (0.225, 0.003, 0.225), wall, 0)
    box("Floor", (x, y - 0.006, z - 0.084), (0.225, 0.002, 0.057), "b67655", 0)
    box("Skirting", (x, y - 0.007, z - 0.053), (0.225, 0.002, 0.009), cream, 0)
    for d in (-0.074, 0, 0.074):
        box("Groove", (x + d, y - 0.006, z + 0.029), (0.001, 0.001, 0.159), dark, 0)
    text(subject, (x, y - 0.004, z - 0.133), 0.032, dark)
    text(time, (x, y - 0.004, z - 0.159), 0.019, "944432")
    # Gold four-point sparkle repeated in each print.
    for dx, dz, r in (
        (-0.078, 0.068, 0.018),
        (-0.05, 0.087, 0.01),
        (0.077, 0.041, 0.014),
    ):
        a, b = x + dx, z + dz
        diamond = ((a - r * 0.22, b), (a, b + r), (a + r * 0.22, b), (a, b - r))
        for corners in (
            diamond,
            tuple((a + v - b, b + u - a) for u, v in reversed(diamond)),
        ):
            profile(
                "Glint",
                (0, y - 0.016, 0),
                tuple(tuple((u, d, v) for u, v in corners) for d in (-0.001, 0.001)),
                cream,
            )

    if subject == "FLOORS":
        rod(
            "Mop handle",
            (x - 0.054, y - 0.018, z - 0.057),
            (x + 0.043, y - 0.018, z + 0.094),
            0.0053,
            dark,
        )
        for i in range(-4, 5):
            rod(
                "Mop fringe",
                (x - 0.058 + i * 0.004, y - 0.019, z - 0.045),
                (x - 0.058 + i * 0.008, y - 0.019, z - 0.084),
                0.0048,
                paper,
            )
        box("Mop", (x - 0.058, y - 0.02, z - 0.045), (0.044, 0.012, 0.015), steel)
        turn(
            "Bucket",
            (x + 0.049, y - 0.02, z - 0.083),
            [(0, 0.026), (0.054, 0.036), (0.06, 0.04)],
            red,
        ).scale.y = 0.16
        tube(
            "Handle",
            [
                (
                    x + 0.049 + 0.035 * cos(i * pi / 12),
                    y - 0.021,
                    z - 0.021 + 0.036 * sin(i * pi / 12),
                )
                for i in range(13)
            ],
            0.002,
            dark,
        )
        box(
            "Bucket rim",
            (x + 0.049, y - 0.026, z - 0.026),
            (0.082, 0.005, 0.007),
            cream,
        )
    elif subject == "DISHES":
        for i in range(6):
            ball(
                "Plate stack",
                (x - 0.024, y - 0.018, z - 0.078 + i * 0.012),
                (0.071, 0.004, 0.012),
                cream,
            )
            ball(
                "Rim",
                (x - 0.024, y - 0.02, z - 0.073 + i * 0.012),
                (0.072, 0.004, 0.003),
                green,
            )
        for r, c, d in (
            (0.058, cream, 0.021),
            (0.052, "375371", 0.024),
            (0.046, cream, 0.027),
            (0.032, "d5caaf", 0.03),
            (0.028, paper, 0.033),
        ):
            rod(
                "Dish",
                (x + 0.031, y - d, z - 0.031),
                (x + 0.031, y - d - 0.003, z - 0.031),
                r,
                c,
                36,
            )
    else:
        for d in (-0.025, 0.025):
            for h in (-0.022, 0.039):
                box(
                    "Window pane",
                    (x + d, y - 0.01, z + h),
                    (0.046, 0.004, 0.056),
                    "a9d7d4",
                    0.001,
                )
        box("Sill", (x, y - 0.014, z - 0.049), (0.114, 0.009, 0.009), paper, 0.001)
        turn(
            "Spray bottle",
            (x - 0.064, y - 0.024, z - 0.084),
            [(0, 0.025), (0.053, 0.026), (0.074, 0.011), (0.091, 0.01)],
            "dfad42",
        ).scale.y = 0.18
        box(
            "Trigger",
            (x - 0.054, y - 0.028, z + 0.013),
            (0.053, 0.011, 0.014),
            red,
            0.004,
        )
        box(
            "Bottle label",
            (x - 0.064, y - 0.029, z - 0.058),
            (0.044, 0.004, 0.026),
            paper,
            0.002,
        )
        rod(
            "Squeegee",
            (x + 0.052, y - 0.03, z - 0.022),
            (x + 0.052, y - 0.03, z - 0.08),
            0.006,
            dark,
        )
        box(
            "Squeegee blade",
            (x + 0.052, y - 0.03, z - 0.012),
            (0.098, 0.009, 0.018),
            red,
        ).rotation_euler.y = -0.22


photograph(-0.413, 0.85, "FLOORS", "8:00 AM", "699686")
photograph(-0.126, 0.86, "DISHES", "8:01 AM", "b96b53")
photograph(0.161, 0.85, "WINDOWS", "8:02 AM", "6d788d")

group("Menus and reservation book")


def writing(label, x, y, z, size, c):
    obj = text(label, (x, y, z), size, c)
    obj.rotation_euler.x = 0
    obj.data.extrude = 0.00013


for i in range(4):
    x, y, z = -0.388 + 0.006 * (i % 2), 0.569, desk + 0.015 * i
    box("Leather cover", (x, y, z + 0.0075), (0.219, 0.311, 0.015), "762e25", 0.004)
    box("Menu pages", (x + 0.004, y, z + 0.0075), (0.217, 0.296, 0.007), paper, 0.001)
for s in (-1, 1):
    box("Menu foil", (x + s * 0.098, y, z + 0.015), (0.002, 0.287, 0.0006), brass, 0)
    box("Menu foil", (x, y + s * 0.143, z + 0.015), (0.196, 0.002, 0.0006), brass, 0)
writing("NINO'S", x, y + 0.046, z + 0.0155, 0.041, cream)
writing("RISTORANTE & CLEANING", x, y + 0.014, z + 0.0155, 0.012, brass)
writing("MENU", x, y - 0.062, z + 0.0155, 0.019, cream)
for j in (-1, 0, 1):
    box(
        "Flag",
        (x + j * 0.027, y - 0.1, z + 0.015),
        (0.027, 0.013, 0.001),
        (sage, cream, red)[j + 1],
        0,
    )

box("Guest book", (0.024, 0.57, desk + 0.008), (0.447, 0.271, 0.016), dark, 0.007)
for s in (-1, 1):
    x = 0.024 + s * 0.108
    box("Page block", (x, 0.57, desk + 0.024), (0.209, 0.254, 0.017), paper, 0.003)
    writing(
        "RESERVATIONS" if s < 0 else "WAITING LIST", x, 0.67, desk + 0.033, 0.017, green
    )
    for j in range(8):
        box(
            "Rule",
            (x, 0.464 + j * 0.025, desk + 0.0325),
            (0.187, 0.001, 0.0004),
            "a38d70",
            0,
        )
for i in range(4):
    y = 0.624 - i * 0.025
    writing(("6:00", "6:30", "7:15", "8:00")[i], -0.148, y, desk + 0.033, 0.013, green)
    writing(
        ("Table 3", "Table 2", "Booth", "Family")[i],
        -0.049,
        y,
        desk + 0.033,
        0.014,
        green,
    )
for i in range(7):
    y = 0.466 + i * 0.035
    tube(
        "Binding",
        [
            (0.024 + 0.012 * cos(j * pi / 8), y, desk + 0.028 + 0.012 * sin(j * pi / 8))
            for j in range(9)
        ],
        0.0016,
        gold,
    )

rod(
    "Fountain pen",
    (0.078, 0.48, desk + 0.042),
    (0.19, 0.601, desk + 0.042),
    0.009,
    black,
)
rod(
    "Pen trim", (0.163, 0.572, desk + 0.042), (0.166, 0.575, desk + 0.042), 0.0095, gold
)
rod("Clip", (0.163, 0.581, desk + 0.051), (0.182, 0.601, desk + 0.051), 0.002, gold)
