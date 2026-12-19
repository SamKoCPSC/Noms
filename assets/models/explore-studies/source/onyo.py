"""Jean-Pierre's early dicing lesson, with the matching Well Equipped Kitchen wide shot."""

from math import cos, pi, sin

from studio import (
    ball,
    box,
    disc,
    finish_material,
    group,
    light,
    mat,
    profile,
    rod,
    tube,
    turn,
)

width, depth, height = 6.6, 6.4, 3.06
eye = ((0, -2.9, 1.63), (0, 0.7, 1.14), 26)
detail = ((0.238, -1.57, 1.79), (-0.012, -0.62, 1.023), 37)
reference = ((0.52, -2.83, 1.51), (-0.19, 0.7, 1.2), 34)

cream, trim, wine, merlot = "eed9b9", "fff2dd", "6a2126", "511d24"
stone = mat("1c191e", rough=0.24)
steel = mat("c3c6c9", metal=0.42, rough=0.25)
silver = mat("e1e3e8", metal=0.56, rough=0.19)
bronze = mat("be8842", metal=0.32)
black = "201c24"


def cabinet(x, y, w, d, count, top=stone, microwave=False):
    box("Plinth", (x, y, 0.06), (w - 0.12, d - 0.1, 0.12), black)
    box("Case", (x, y, 0.49), (w, d, 0.76), merlot)
    for i in range(count):
        cx = x - w / 2 + (i + 0.5) * w / count
        front = y - d / 2
        if microwave and i == 1:
            box(
                "Microwave casing",
                (cx, front - 0.012, 0.508),
                (w / count - 0.022, 0.054, 0.681),
                black,
            )
            box(
                "Brushed surround",
                (cx, front - 0.046, 0.512),
                (w / count - 0.042, 0.024, 0.608),
                steel,
            )
            box(
                "Viewing panel",
                (cx - 0.068, front - 0.062, 0.516),
                (0.561, 0.021, 0.401),
                stone,
                0.01,
            )
            box(
                "Keypad",
                (cx + 0.321, front - 0.062, 0.516),
                (0.103, 0.022, 0.504),
                black,
            )
            for row in range(4):
                for col in range(3):
                    box(
                        "Microwave button",
                        (
                            cx + 0.321 + (col - 1) * 0.027,
                            front - 0.075,
                            0.408 + row * 0.031,
                        ),
                        (0.018, 0.008, 0.015),
                        steel,
                    )
            continue
        box("Cherry panel", (cx, front, 0.49), (w / count - 0.012, 0.032, 0.734), wine)
        if microwave:
            px = cx + (0.347 if i == 0 else -0.347)
            tube(
                "Bar pull",
                [
                    (px, front - 0.01, 0.396),
                    (px, front - 0.061, 0.396),
                    (px, front - 0.061, 0.81),
                    (px, front - 0.01, 0.81),
                ],
                0.012,
                silver,
            )
        else:
            box("Pull", (cx, front - 0.036, 0.783), (0.215, 0.036, 0.023), silver)
    box(
        "Worktop",
        (x, y, 0.893),
        (w + 0.08, d + 0.08, 0.054),
        top,
        0.013,
        finish="stone" if top == stone else "wood",
    )


def fruit_bowl(x, y, z, color, scale=1):
    turn(
        "Fruit bowl",
        (x, y, z),
        [
            (h * scale, r * scale)
            for h, r in [
                (0, 0.08),
                (0.018, 0.09),
                (0.08, 0.156),
                (0.09, 0.157),
                (0.09, 0.142),
                (0.035, 0.075),
            ]
        ],
        "894835",
    )
    for j in range(6):
        a = j * 2 * pi / 5
        r = 0.084 * scale if j < 5 else 0
        ball(
            "Produce",
            (x + r * cos(a), y + r * sin(a), z + (0.107 if j < 5 else 0.166) * scale),
            (0.051 * scale, 0.051 * scale, 0.05 * scale),
            color,
        )


group("01   Studio shell")
box("Floor bed", (0, 0, -0.026), (width, depth, 0.028), "a78a70")
for i in range(10):
    for j in range(10):
        box(
            "Sandstone",
            ((i - 4.5) * 0.66, (j - 4.5) * 0.64, -0.006),
            (0.657, 0.637, 0.012),
            ["dac3a9", "e0c9ad", "dec6a9"][(i * 7 + j * 5) % 3],
            0.001,
            finish="stone",
        )
for s in [-1, 1]:
    box("Side", (3.23 * s, 0, height / 2), (0.14, 6.4, height), cream)
    box("Skirt", (3.145 * s, 0, 0.062), (0.04, 6.4, 0.124), trim)
    box("Chair rail", (3.145 * s, 0, 0.97), (0.04, 6.4, 0.046), trim)
box("Back", (0, 3.13, height / 2), (6.32, 0.14, height), "a45438")
for s in [-1, 1]:
    box("Entry sill", (s * 1.993, -3.13, 0.055), (2.334, 0.14, 0.11), "9a6242")
group("02   Entry", cut=True)
box("Ceiling", (0, 0, height + 0.04), (width, depth, 0.08), "f7e8d6")
for s in [-1, 1]:
    box(
        "Entrance wall",
        (s * 1.993, -3.13, height / 2 + 0.055),
        (2.334, 0.14, height - 0.11),
        cream,
    )
box("Lintel", (0, -3.13, 2.73), (1.66, 0.14, 0.66), cream)

group("03   Blue evening windows and service hatch")
for x in [-1.38, -0.03, 1.39, 2.48]:
    w = 0.92 if x < 2 else 0.73
    box("Walnut surround", (x, 3.03, 1.8), (w + 0.11, 0.085, 1.66), "773828")
    box("Twilight glass", (x, 2.977, 1.8), (w, 0.025, 1.54), mat("23396d", glow=0.26))
    box("Sill", (x, 2.924, 0.99), (w + 0.173, 0.203, 0.078), "955234")
    box("Mullion", (x, 2.95, 1.8), (0.036, 0.046, 1.54), "623c36")
    for z in (1.52, 2.1):
        box("Glazing bar", (x, 2.95, z), (w, 0.046, 0.037), "623c36")
cabinet(0.52, 2.757, 5.13, 0.5, 8)
for x in [-1.67, 0.73, 2.08]:
    box(
        "Plaster pier",
        (x, 2.17, height / 2),
        (0.44 if x == 0.73 else 0.23, 0.29, height),
        cream,
    )
    box(
        "Capital",
        (x, 2.17, height - 0.13),
        (0.54 if x == 0.73 else 0.33, 0.39, 0.09),
        trim,
    )
box("Pass moulding", (0.2, 2.125, 1.055), (3.996, 0.355, 0.06), "dcc0a6")
box("Pass", (0.2, 2.125, 1.114), (4.05, 0.39, 0.093), trim)
for x in [-1.53, 0.92, 2.01]:
    box("Pass bracket", (x, 2.12, 0.53), (0.1, 0.1, 1.06), cream)
rod("Clock bezel", (0.73, 2.035, 2.13), (0.73, 1.973, 2.13), 0.186, bronze, 48)
rod("Clock face", (0.73, 1.975, 2.13), (0.73, 1.963, 2.13), 0.166, trim, 48)
for i in range(12):
    a = pi * i / 6
    box(
        "Hour mark",
        (0.73 + 0.144 * cos(a), 1.959, 2.13 + 0.144 * sin(a)),
        (0.009, 0.006, 0.011),
        bronze,
    )
for dx, dz in [(-0.086, 0.04), (0.027, 0.125)]:
    rod("Hand", (0.73, 1.958, 2.13), (0.73 + dx, 1.958, 2.13 + dz), 0.008, black)
light("Warm kitchen spill", (1.02, 2.54, 2.23), 24, "ff9955")

# Second arrangement and small metal tins visible beyond the worktop.
turn(
    "Orchid pot",
    (-0.293, 2.093, 1.16),
    [(0, 0.083), (0.143, 0.129), (0.151, 0.129)],
    "453130",
)
for j in range(6):
    a = j * pi / 3
    dx, dy = cos(a), sin(a)
    leaf = ball(
        "Orchid leaf",
        (-0.293 + 0.126 * dx, 2.093 + 0.119 * dy, 1.348),
        (0.143, 0.054, 0.023),
        "324c31",
    )
    leaf.rotation_euler = (0, -0.28, a)
    rod(
        "Flower stalk",
        (-0.293, 2.093, 1.31),
        (-0.293 + 0.138 * dx, 2.093 + 0.088 * dy, 1.59 + 0.071 * dx),
        0.005,
        "607038",
    )
    ball(
        "Orchid",
        (-0.293 + 0.138 * dx, 2.093 + 0.088 * dy, 1.59 + 0.071 * dx),
        (0.049, 0.035, 0.046),
        "f4b335",
    )
for j in range(2):
    x = 0.128 + 0.183 * j
    disc("Pass canister", (x, 2.074, 1.215), 0.085, 0.11, steel)
    disc("Rolled lip", (x, 2.074, 1.274), 0.089, 0.009, silver)
    disc("Insert", (x, 2.074, 1.28), 0.079, 0.002, black)

group("04   Double ovens and mixer")
box("Tower", (-2.27, 1.73, 1.44), (1.585, 0.78, 2.88), "e4c9a9")
for z in [0.67, 1.47]:
    box("Steel oven", (-2.36, 1.31, z), (1.025, 0.12, 0.783), steel)
    box("Dark glass", (-2.36, 1.23, z - 0.05), (0.806, 0.04, 0.45), black, 0.02)
    box("Oven handle", (-2.36, 1.171, z + 0.262), (0.89, 0.076, 0.042), silver)
    for j in range(4):
        box("Vent", (-2.36, 1.242, z - 0.3 - 0.022 * j), (1.01, 0.024, 0.012), black)
box("Oven controls", (-2.36, 1.31, 1.96), (1.025, 0.12, 0.17), steel)
for x in [-2.72, -2.60, -2.13, -2.01]:
    rod("Dial", (x, 1.25, 1.96), (x, 1.21, 1.96), 0.035, black)
for x in [-2.72, -2.60, -2.13, -2.01]:
    rod("Dial cap", (x, 1.21, 1.96), (x, 1.206, 1.96), 0.029, steel)
    box("Indicator", (x, 1.203, 1.983), (0.005, 0.004, 0.011), black)
for z in [0.67, 1.47]:
    for x in (-2.76, -1.96):
        box("Oven handle mount", (x, 1.206, z + 0.262), (0.044, 0.096, 0.043), silver)
box("Display", (-2.36, 1.248, 1.96), (0.25, 0.018, 0.075), black)

box("Built-in panel", (-2.36, 1.332, 2.4), (1.04, 0.08, 0.68), wine)
box("Art frame", (-1.668, 1.299, 1.746), (0.278, 0.06, 0.57), bronze)
box("Print", (-1.668, 1.261, 1.746), (0.236, 0.02, 0.525), trim)
box("Print detail", (-1.668, 1.243, 1.746), (0.154, 0.02, 0.31), "8f9065")
cabinet(-0.17, 1.592, 2.59, 0.64, 3, microwave=True)
box("Black splashback", (-1.455, 1.609, 1.019), (0.04, 0.707, 0.198), stone)
box("Rear splashback", (-0.17, 1.927, 0.954), (2.59, 0.033, 0.068), stone)
fruit_bowl(-1.23, 1.53, 0.92, "db4732")
red = mat("b4201b", rough=0.19)
box("Mixer base", (-0.86, 1.56, 0.949), (0.26, 0.365, 0.055), red, 0.02)
box("Mixer post", (-0.86, 1.69, 1.12), (0.13, 0.098, 0.319), red, 0.04)
box("Mixer head", (-0.86, 1.56, 1.288), (0.175, 0.4, 0.135), red, 0.059)
turn(
    "Mixer bowl",
    (-0.86, 1.492, 0.974),
    [(0, 0.058), (0.09, 0.126), (0.16, 0.129), (0.16, 0.12), (0.03, 0.056)],
    silver,
)
rod("Accessory port", (-0.86, 1.36, 1.296), (-0.86, 1.34, 1.296), 0.042, silver)
rod("Cover", (-0.86, 1.34, 1.296), (-0.86, 1.336, 1.296), 0.033, steel)
tube(
    "Bowl handle",
    [
        (-0.756, 1.49, 1.111),
        (-0.706, 1.49, 1.117),
        (-0.684, 1.49, 1.091),
        (-0.699, 1.49, 1.043),
        (-0.756, 1.49, 1.038),
    ],
    0.008,
    silver,
)
box("Mixer band", (-0.86, 1.56, 1.29), (0.179, 0.403, 0.028), silver)
rod("Drive", (-0.86, 1.45, 1.185), (-0.86, 1.45, 1.237), 0.016, steel)
for j in range(4):
    a = pi * j / 4
    tube(
        "Whisk wire",
        [
            (
                -0.86 + 0.061 * cos(a) * sin(k * pi / 6),
                1.45 + 0.061 * sin(a) * sin(k * pi / 6),
                1.11 + 0.083 * cos(k * pi / 6),
            )
            for k in range(13)
        ],
        0.002,
        silver,
    )


group("05   Fruit and flowers")
cabinet(1.672, 1.621, 1.023, 0.585, 2, "833e2c")
fruit_bowl(1.944, 1.481, 0.92, "f3a033")
fruit_bowl(1.615, 1.58, 0.92, "99243a")
ball("Pineapple", (1.315, 1.517, 1.06), (0.106, 0.101, 0.158), "c1923a")
for j in range(7):
    a = j * 2 * pi / 7
    rod(
        "Crown",
        (1.315, 1.517, 1.158),
        (1.315 + 0.081 * cos(a), 1.517 + 0.081 * sin(a), 1.33 + 0.044 * sin(3 * a)),
        0.021,
        "657638",
    )
turn(
    "Ceramic vase",
    (1.52, 2.106, 1.16),
    [(0, 0.14), (0.04, 0.11), (0.18, 0.174), (0.28, 0.132)],
    "79372c",
)
for j in range(13):
    a = j * 2 * pi / 13
    x, y, z = (
        1.52 + 0.34 * cos(a) * sin(2 * a + 0.8),
        2.106 + 0.18 * sin(a),
        1.72 + 0.243 * sin(3 * a),
    )
    rod("Stem", (1.52, 2.106, 1.365), (x, y, z), 0.012, "3c5732")
    ball("Leaves", (x, y, z - 0.08), (0.092, 0.054, 0.054), "425732")
    ball(
        "Flowers",
        (x, y, z),
        (0.061, 0.057, 0.073),
        ["df7032", "f8984f", "f7cf94"][j % 3],
    )

# The wide view has a spray of long foliage over the right-hand end of the pass.
for j in range(18):
    a = j * 2.4
    x, y, z = 1.52 + 0.43 * cos(a), 2.09 + 0.16 * sin(a), 1.74 + 0.38 * sin(j * 3.6)
    rod("Spray", (1.52, 2.11, 1.405), (x, y, z), 0.006, "36432b", 8)
    for t in (0.65, 0.86, 1):
        leaf = ball(
            "Foliage",
            (1.52 + t * (x - 1.52), y, 1.41 + t * (z - 1.41)),
            (0.096, 0.031, 0.016),
            ["42502b", "2f4126", "5c632b"][j % 3],
        )
        leaf.rotation_euler = (0.37, 0.68 * cos(a), 0.5 * sin(a))
    if j % 3 == 0:
        for k in range(4):
            ball(
                "Petal",
                (x + 0.028 * cos(k * pi / 2), y - 0.034, z + 0.028 * sin(k * pi / 2)),
                (0.03, 0.014, 0.028),
                "f5a057",
            )

group("06   Dicing station")
cabinet(0, -0.48, 3.5, 1.01, 5)
box("Cooktop rim", (1.184, -0.48, 0.93), (1.03, 0.794, 0.02), steel)
box("Enamel", (1.184, -0.48, 0.943), (1.008, 0.768, 0.012), black)
# The wide tomato lesson shows cast grates, a lidded saucepan and the two glass bowls.
for x in (0.971, 1.412):
    for y in (-0.674, -0.294):
        disc("Burner collar", (x, y, 0.954), 0.097, 0.011, steel)
        disc("Burner", (x, y, 0.97), 0.082, 0.021, black)
        for i in range(6):
            a = i * pi / 3
            reach = 0.22 if i % 3 == 0 else 0.209
            mid = (reach + 0.072) * 0.5
            box(
                "Grate finger",
                (x + mid * cos(a), y + mid * sin(a), 0.99),
                (reach - 0.072, 0.018, 0.036),
                "37323a",
                0.005,
                a,
            )
        box("Grate rail", (x, y - 0.18, 0.975), (0.44, 0.019, 0.052), "37323a")
    box("Grate rail", (x, -0.114, 0.975), (0.44, 0.019, 0.052), "37323a")
for x in (0.75, 1.19, 1.632):
    box("Grate rail", (x, -0.484, 0.975), (0.019, 0.751, 0.052), "37323a")
turn(
    "Saucepan",
    (0.971, -0.294, 1.008),
    [
        (0, 0.128),
        (0.005, 0.133),
        (0.017, 0.139),
        (0.025, 0.14),
        (0.142, 0.14),
        (0.15, 0.141),
        (0.152, 0.146),
        (0.155, 0.147),
        (0.157, 0.144),
    ],
    silver,
    64,
)
turn(
    "Domed lid",
    (0.971, -0.294, 1.165),
    [
        (0, 0.144),
        (0.003, 0.149),
        (0.007, 0.149),
        (0.01, 0.143),
        (0.01, 0.133),
        (0.021, 0.098),
        (0.026, 0.067),
        (0.028, 0.01),
    ],
    steel,
    64,
)
tube(
    "Lid pull",
    [
        (0.925, -0.294, 1.188),
        (0.936, -0.294, 1.224),
        (1.006, -0.294, 1.224),
        (1.017, -0.294, 1.188),
    ],
    0.009,
    silver,
)
for x in (0.925, 1.017):
    disc("Lid screw flange", (x, -0.294, 1.191), 0.014, 0.006, silver, bevel=0.002)
disc("Sandwich base", (0.971, -0.294, 1.017), 0.136, 0.013, steel, 64, 0.004)
rod("Bracket", (1.106, -0.294, 1.123), (1.122, -0.29, 1.123), 0.027, steel)
tube(
    "Pan grip",
    [
        (1.12, -0.29, 1.123),
        (1.162, -0.272, 1.15),
        (1.189, -0.261, 1.16),
        (1.355, -0.199, 1.205),
    ],
    0.016,
    steel,
)
rod("Grip bevel", (1.18, -0.265, 1.156), (1.365, -0.195, 1.207), 0.018, silver)
for j in range(3):
    box(
        "Towel fold",
        (0.491, -0.256, 0.927 + j * 0.014),
        (0.301, 0.194, 0.014),
        "fff8ef",
        0.005,
        finish="linen",
    )
for x in [0.374, 0.388]:
    box("Woven stripe", (x, -0.256, 0.963), (0.008, 0.189, 0.002), "b5b8b8")
glass = mat("dff8fa", rough=0.045)
glass.node_tree.nodes.get("Principled BSDF").inputs["Alpha"].default_value = 0.19


def mixing_bowl(x, y, r):
    turn(
        "Glass mixing bowl",
        (x, y, 0.92),
        [
            (h * r, w * r)
            for h, w in [
                (0, 0.48),
                (0.24, 0.78),
                (0.54, 0.925),
                (0.8, 0.98),
                (0.84, 1),
                (0.87, 0.945),
                (0.59, 0.9),
                (0.26, 0.72),
                (0.06, 0.48),
            ]
        ],
        glass,
        64,
    )
    tube(
        "Glass foot",
        [
            (x + 0.47 * r * cos(i * pi / 24), y + 0.47 * r * sin(i * pi / 24), 0.924)
            for i in range(49)
        ],
        0.003,
        glass,
    )
    tube(
        "Glass lip",
        [
            (x + r * cos(a * pi / 24), y + r * sin(a * pi / 24), 0.92 + 0.84 * r)
            for a in range(49)
        ],
        0.004,
        mat("bbd7d6", metal=0.29, rough=0.08),
    )


mixing_bowl(0.502, -0.512, 0.151)
mixing_bowl(0.479, -0.81, 0.135)
water = mat("a1c1d8", rough=0.1)
water.node_tree.nodes.get("Principled BSDF").inputs["Alpha"].default_value = 0.45
turn(
    "Chilled water",
    (0.502, -0.512, 0.929),
    [(0, 0.068), (0.034, 0.109), (0.087, 0.135)],
    water,
)
for i in range(7):
    a = i * 2 * pi / 7
    ice = box(
        "Ice",
        (0.502 + 0.086 * cos(a), -0.512 + 0.086 * sin(a), 1.017),
        (0.051, 0.047, 0.045),
        mat("ccebef", rough=0.11),
        0.01,
        a,
    )
    ice.rotation_euler.x = 0.34 * sin(3 * a)
box(
    "Small orange block",
    (0.479, -0.81, 0.959),
    (0.115, 0.1, 0.061),
    "ee9848",
    0.011,
    0.26,
)

mixing_bowl(-0.636, -0.627, 0.222)


def fluted(name, position, rows, color, count, amount, twist=0):
    """Vary the silhouette along a stack of cross sections, tapering at each end."""
    rings = []
    for z, radius in rows:
        ring = []
        for i in range(80):
            a = i * pi / 40
            r = radius * (1 + amount * cos(count * a + z * twist) + 0.008 * cos(3 * a))
            ring.append((r * cos(a), r * sin(a), z))
        rings.append(tuple(ring))
    return profile(name, position, tuple(rings), color, smooth=True)


for i in range(5):
    a = i * pi * 0.4
    x, y = -0.636 + 0.102 * cos(a), -0.627 + 0.102 * sin(a)
    ball(
        "Tomato",
        (x, y, 1.032),
        (0.059, 0.06, 0.053),
        mat(["c42917", "cd4024", "b62717"][i % 3], rough=0.27),
    )
    for j in range(5):
        t = j * 1.257 + a
        leaf = ball(
            "Sepal",
            (x + 0.016 * cos(t), y + 0.016 * sin(t), 1.081),
            (0.022, 0.006, 0.004),
            "526224",
        )
        leaf.rotation_euler = (0, 0.25, t)
for x, y, c in [(-0.559, -0.558, "ed710c"), (-0.679, -0.702, "3a701b")]:
    pepper = fluted(
        "Bell pepper",
        (x, y, 1.08),
        [
            (0, 0.028),
            (0.004, 0.045),
            (0.017, 0.054),
            (0.066, 0.064),
            (0.11, 0.073),
            (0.133, 0.067),
            (0.148, 0.051),
            (0.144, 0.032),
            (0.132, 0.018),
        ],
        mat(c, rough=0.21),
        4,
        0.105,
        3,
    )
    turn("Calyx", (x, y, 1.207), [(0, 0.029), (0.012, 0.025), (0.019, 0.01)], "597823")
    tube(
        "Stem",
        [
            (x, y, 1.218),
            (x - 0.004, y, 1.234),
            (x + 0.006, y, 1.251),
            (x + 0.02, y, 1.259),
        ],
        0.01,
        "76903c",
    )

group("07   Maple block and onion lesson")

wood = ["d69a62", "ca9058", "e2ab74", "d2985b"]
for i in range(12):
    box(
        "Maple strip",
        (-0.028, -0.54 + (i - 5.5) * 0.041, 0.947),
        (0.695, 0.041, 0.054),
        wood[i % 4],
        0.00045,
        finish="wood",
    )
for i in range(2):
    path = []
    for j in range(4):
        x = 0.276 if j in (0, 3) else -0.332
        y = -0.335 if j < 2 else -0.745
        for k in range(9):
            a = j * pi / 2 + k * pi / 16
            r = 0.018 + 0.003 * i
            path.append((x + r * cos(a), y + r * sin(a), 0.9731))
    tube("Juice groove", path + [path[0]], 0.0022, ["864c29", "dda267"][i])

# A folded, asymmetrical dry neck, fine lengthwise fibres and a root tuft.
skin = finish_material(mat("e69536", rough=0.34), "wood")
rows = [
    (0, 0.022),
    (0.005, 0.039),
    (0.014, 0.059),
    (0.028, 0.079),
    (0.045, 0.092),
    (0.068, 0.101),
    (0.085, 0.103),
    (0.106, 0.1),
    (0.122, 0.094),
    (0.14, 0.083),
    (0.155, 0.068),
    (0.168, 0.047),
    (0.18, 0.026),
    (0.191, 0.017),
    (0.203, 0.012),
]
bulb = fluted("Golden onion", (-0.052, -0.562, 0.975), rows, skin, 9, 0.027, 3)
# Wrap the fine lines from the root plate to the papery neck.
uv = bulb.data.uv_layers.new()
for face in bulb.data.polygons:
    start = face.vertices[0] % 80
    for index in face.loop_indices:
        v = bulb.data.loops[index].vertex_index
        u = v % 80
        if start == 79 and u == 0:
            u = 80
        uv.data[index].uv = (rows[v // 80][0] * 3, u / 20)
for i in range(45):
    a = i * 2.4
    path = []
    for z, r in rows:
        t = a + 0.21 * z
        radius = r * (1 + 0.027 * cos(9 * t + 3 * z) + 0.008 * cos(3 * t))
        path.append((-0.052 + radius * cos(t), -0.562 + radius * sin(t), 0.975 + z))
    tube(
        "Papery seam",
        path,
        0.00050 if i % 4 else 0.00091,
        ["e89d43", "ac5222", "eaa257", "d38227"][i % 4],
    )
# A pair of skin flaps still attached to the shoulder, lifting as they dry.
for angle, tint in [(-2.29, "d58232"), (-0.56, "e8a54b")]:
    flap = []
    for j, (z, r) in enumerate(rows[7:14]):
        row = []
        for k in range(7):
            t = k / 6
            a = angle + 0.46 * t + 0.018 * j
            base = r * (1 + 0.027 * cos(9 * a + 3 * z) + 0.008 * cos(3 * a))
            lift = (j / 6) ** 3 * 0.022 * (1 - t)
            rr = base + lift + 0.00047
            row.append((rr * cos(a), rr * sin(a), z - 0.014 * t * (j / 6) ** 3))
        flap.append(tuple(row + [(x * 0.99, y * 0.99, h) for x, y, h in reversed(row)]))
    profile("Lifting skin", (-0.052, -0.562, 0.975), tuple(flap), tint, smooth=True)

for j in range(9):
    a = j * 2 * pi / 9
    curl = 0.031 + 0.017 * sin(3.92 * j)
    stem = profile(
        "Dry husk",
        (-0.052, -0.562, 1.156),
        tuple(
            tuple((cos(t) * rx, sin(t) * ry, z) for t in [0, pi / 2, pi, 3 * pi / 2])
            for z, rx, ry in [
                (0, 0.004, 0.012),
                (0.015, 0.004, 0.008),
                (0.031, 0.002, 0.006),
                (curl + 0.02, 0.001, 0.002),
            ]
        ),
        ["ad5725", "da8c38", "edbc65"][j % 3],
    )
    stem.rotation_euler = (0, 0.23 + 0.55 * sin(2 * a), a)
    stem.location.x += 0.011 * cos(a)
    stem.location.y += 0.011 * sin(a)
for i in range(28):
    a = 2.4 * i
    path = []
    for j in range(8):
        t = a + 0.075 * sin(j + i)
        r = 0.02 + (0.006 + 0.005 * (0.5 + 0.5 * sin(i * 8.8))) * j + 0.004 * sin(i + j)
        path.append(
            (
                -0.052 + r * cos(t),
                -0.562 + r * sin(t),
                0.975 + 0.0013 * (1 + sin(2 * j + i)),
            )
        )
    tube("Root fibre", path, 0.00082, "945123")

# Tip the second half towards the visitor so the cut reveals its concentric layers.
center = (0.154, -0.505, 1.055)
half = turn(
    "Cut bulb",
    center,
    [
        (-0.082, 0.008),
        (-0.078, 0.028),
        (-0.067, 0.048),
        (-0.047, 0.068),
        (-0.022, 0.08),
        (0, 0.084),
    ],
    "d39239",
    64,
)
half.rotation_euler.x = 0.73
for i in range(8):
    radius = 0.083 - i * 0.0108
    h = 0.0011 * i
    layer = turn(
        "Onion layer",
        center,
        [
            (h - 0.001, radius),
            (h, radius),
            (h + 0.00045, radius - 0.0021),
            (h + 0.00079, radius - 0.003),
            (h + 0.00086, radius - 0.0069),
        ],
        ["fcf3c5", "eedfa1", "fffbdf"][i % 3],
        64,
    )
    layer.rotation_euler.x = 0.73
    rim = disc("Layer boundary", center, radius + 0.00021, 0.00084, "a78b46", 64)
    rim.rotation_euler.x = 0.73
    rim.location.y -= sin(0.73) * h
    rim.location.z += cos(0.73) * h

# A few loose curls of the dried outer layer.
for x, y, angle in [
    (-0.205, -0.591, 0.48),
    (-0.231, -0.553, 0.95),
    (0.069, -0.67, -0.38),
]:
    ribbon = []
    for j in range(11):
        t = j * 0.1
        w = 0.001 + 0.011 * sin(t * pi)
        h = 0.0003 + 0.009 * (1 + sin(6 * t))
        u = t * 0.078
        ribbon.append(
            (
                (u, -w, h),
                (u, -w, h + 0.0004),
                (u, 0, h + 0.003),
                (u, w, h + 0.002),
                (u, w, h + 0.0016),
                (u, 0, h + 0.0026),
            )
        )
    curl = profile(
        "Loose skin",
        (x, y, 0.974),
        tuple(tuple(reversed(line)) for line in ribbon),
        "c07833",
        smooth=True,
    )
    curl.rotation_euler.z = angle
group("08   Prep tools")


def utensil(x, length, width):
    angle = -0.375
    y = -0.834

    def pos(u, v, z):
        return (
            x + u * cos(angle) - v * sin(angle),
            y + u * sin(angle) + v * cos(angle),
            z,
        )

    def plate(name, outline, z, h, c, bevel):
        rings = tuple(tuple((u, v, z0) for u, v in outline) for z0 in (-h / 2, h / 2))
        item = profile(name, (x, y, z), rings, c, bevel)
        item.rotation_euler.z = angle
        return item

    handle = [
        (-0.062, -0.014),
        (-0.044, -0.014),
        (-0.022, -0.009),
        (0.034, -0.011),
        (0.058, -0.016),
        (0.063, 0.014),
        (-0.049, 0.013),
        (-0.062, 0.009),
    ]
    plate("Black handle", handle, 0.933, 0.026, mat("241d1e", rough=0.24), 0.005)
    for u in [-0.043, 0.0, 0.04]:
        disc("Pin", pos(u, 0, 0.946), 0.0035, 0.001, silver, 16, 0.0003)
    box("Collar", pos(0.064, 0, 0.932), (0.012, 0.031, 0.022), steel, 0.003, angle)
    edge = [
        (0.068, -width),
        (0.068 + length * 0.38, -0.94 * width),
        (0.068 + length * 0.68, -0.6 * width),
        (0.068 + length * 0.84, -0.26 * width),
        (0.068 + length, 0.006),
        (0.068 + length * 0.84, 0.012),
        (0.068, 0.013),
    ]
    piece = plate("Prep blade", edge, 0.931, 0.003, steel, 0.00065)
    piece.rotation_euler.y = 0.008 / (length + 0.068)
    path = [
        pos(u, v + 0.0006, 0.93275 - u * 0.008 / (length + 0.068)) for u, v in edge[:5]
    ]
    tube("Polished edge", path, 0.00085, silver)


for x, length, w in [
    (-0.29, 0.24, 0.032),
    (-0.079, 0.19, 0.023),
    (0.107, 0.125, 0.014),
]:
    utensil(x, length, w)
