"""Basic Culinary Institute. Clean, pre-disaster study of the HowToBasic kitchen."""

from math import cos, pi, sin, tau

from mathutils import Matrix

from studio import ball, box, disc, group, mat, profile, rod, text, tube, turn

width, depth, height = 4.8, 4.2, 2.65
side = -1
eye = ((-1.46, -1.91, 1.65), (0.12, 1.17, 1.15), 22)
reference = ((0.41, 0.44, 1.48), (1.56, 1.70, 1.07), 31)
detail = ((0.26, -1.44, 1.80), (-0.28, -0.29, 0.95), 27)

closeups = {
    "recipe": ((-0.967, -0.619, 1.508), (-0.938, -0.453, 0.933), 28),
    "stove": ((-0.16, 0.365, 1.615), (0.217, 1.642, 1.024), 34),
    "tools": ((-1.312, 0.335, 1.442), (-0.753, 1.66, 1.142), 34),
    "sink": ((0.695, -0.92, 1.685), (1.96, -0.218, 0.985), 26),
    "eggs": ((0.459, -1.029, 1.36), (0.19, -0.363, 1.008), 27),
    "list": ((-1.745, 0.551, 1.93), (-1.78, 1.158, 1.876), 35),
    "trophy": ((-1.365, 0.534, 2.387), (-1.85, 1.55, 2.272), 40),
    "cleaning": ((1.066, 0.265, 1.433), (1.956, 1.416, 1.061), 45),
    "chair": ((-0.364, -1.138, 1.258), (1.909, -1.565, 0.938), 20),
    "book": ((1.446, -1.448, 1.193), (1.807, -1.558, 0.48), 41),
    "print": ((1.22, -1.541, 1.455), (2.26, -1.541, 1.455), 24),
}

white, porcelain, grey, shadow = "faf8f3", "ebebe7", "c2bfba", "575453"
black, rubber, red = "141a21", "303136", "cd402d"
steel = mat("b6bec4", metal=0.57, rough=0.29)
chrome = mat("d9dfe2", metal=0.72, rough=0.19)
glass = mat("203038", metal=0.33, rough=0.14)
clock = mat("a6ffb0", glow=0.8)


teal, cream, gold = "165956", "fff3cf", "e09835"


def label(body, pos, size, color, angle=0, flat=False):
    lettering = text(body, pos, size, color, angle)
    # Ink only needs a front face, especially on the two pages of small type.
    lettering.data.extrude = 0
    lettering.data.fill_mode = "FRONT"
    lettering.data.resolution_u = 4
    if flat:
        lettering.rotation_euler.x = 0
    return lettering


def ring(name, x, y, z, radius, thickness, color):
    tube(
        name,
        [
            (x + radius * cos(i * tau / 48), y + radius * sin(i * tau / 48), z)
            for i in range(49)
        ],
        thickness,
        color,
    )


def handle(x, y, z, length=0.17, upright=True):
    dx, dz = (0, length / 2) if upright else (length / 2, 0)
    rod(
        "Brushed bar",
        (x - dx, y - 0.034, z - dz),
        (x + dx, y - 0.034, z + dz),
        0.009,
        chrome,
    )
    for k in (-0.77, 0.77):
        rod(
            "Bar foot",
            (x + dx * k, y, z + dz * k),
            (x + dx * k, y - 0.034, z + dz * k),
            0.008,
            steel,
        )


def doors(left, right, bottom, top, front, count):
    pitch = (right - left) / count
    box(
        "Cabinet body",
        ((left + right) / 2, (front + 2) / 2, (bottom + top) / 2),
        (right - left, 2 - front, top - bottom),
        grey,
    )
    for i in range(count):
        x = left + pitch * (i + 0.5)
        box(
            "Laminate door",
            (x, front - 0.012, (bottom + top) / 2),
            (pitch - 0.006, 0.025, top - bottom - 0.006),
            "d6d3d0",
        )
        sign = 1 if i % 2 == 0 else -1
        handle(
            x + sign * (pitch / 2 - 0.046),
            front - 0.026,
            bottom + 0.165 if bottom > 1 else top - 0.16,
        )


def egg(x, y, z, n):
    shell = ("cf8a51", "eab177", "c77e46", "f3c690", "dda066")[n % 5]
    return turn(
        "Egg",
        (x, y, z),
        [
            (0, 0.003),
            (0.003, 0.012),
            (0.012, 0.021),
            (0.023, 0.023),
            (0.036, 0.021),
            (0.048, 0.016),
            (0.056, 0.01),
            (0.059, 0.003),
        ],
        shell,
        24,
    )


group("01 • Shell and staggered floor tile")
box("Grout", (0, 0, -0.026), (width, depth, 0.032), "bbb5ab")
for row in range(14):
    shift = row % 2 * 0.30
    for col in range(8 + row % 2):
        a, b = max(-2.4, -2.4 + col * 0.6 - shift), min(2.4, -1.8 + col * 0.6 - shift)
        box(
            "Ivory porcelain",
            ((a + b) / 2, -1.95 + row * 0.3, -0.007),
            (b - a - 0.003, 0.297, 0.014),
            ("eee8da", "f2ecde", "f4eee3")[(row * 2 + col * 5) % 3],
            0.001,
        )
box("Rear wall", (0, 2.05, height / 2), (width, 0.1, height), "e9e6e0")
box("Window wall", (2.35, -0.05, height / 2), (0.1, 4.1, height), "ede8de")
box("Skirting", (2.288, -1.58, 0.046), (0.024, 1, 0.092), white)

box("Threshold", (-1.6, -2.045, 0.004), (1.2, 0.11, 0.008), steel)

group("02 • Entrance and near walls", cut=True)
box("West wall", (-2.35, -0.05, height / 2), (0.1, 4.1, height), "eee9e0")
box("Entrance return", (0.65, -2.05, height / 2), (3.30, 0.1, height), "eee9e0")
box("Entrance pier", (-2.25, -2.05, height / 2), (0.1, 0.1, height), "eee9e0")
box("Lintel", (-1.6, -2.05, 2.45), (1.2, 0.1, 0.4), "eee9e0")
for x in (-2.2, -1):
    box("Entry trim", (x, -1.99, 1.135), (0.056, 0.04, 2.27), white)
box("Entry trim", (-1.6, -1.99, 2.25), (1.25, 0.04, 0.055), white)
box("Skirting", (-2.285, 0, 0.046), (0.03, 4, 0.092), white)

group("03 • Mosaic strip and upper cabinets")
# The stripe runs four small squares deep across the white splashback.
box("Tile bed", (0.44, 1.99, 1.3), (3.72, 0.02, 0.84), "c6c2ba")
for i in range(24):
    x = -1.4 + (i + 0.5) * 0.154
    for z, h in ((1.064, 0.324), (1.505, 0.384)):
        box(
            "Gloss tile",
            (x, 1.974, z),
            (0.152, 0.012, h),
            mat("fafaf8", rough=0.24),
            0.001,
        )
for i in range(166):
    for j in range(4):
        tint = ("5b5559", "726b69", "353439", "96918d", "454347")[
            (i * 3 + j * 7 + (i * j) % 7) % 5
        ]
        box(
            "Glass mosaic",
            (-1.39 + i * 0.02225, 1.973, 1.237 + j * 0.022),
            (0.0208, 0.012, 0.0207),
            tint,
            0,
        )
doors(-1.40, 0.14, 1.56, 2.38, 1.64, 4)
doors(1.02, 2.26, 1.56, 2.38, 1.64, 2)
doors(0.14, 1.02, 1.78, 2.38, 1.64, 2)
box("Range hood", (0.58, 1.76, 1.718), (0.88, 0.46, 0.12), steel, 0.012)
box("Extractor lip", (0.58, 1.52, 1.68), (0.9, 0.06, 0.044), chrome, 0.006)
box("Extractor grille", (0.58, 1.74, 1.656), (0.68, 0.24, 0.014), shadow)
for i in range(4):
    box("Hood switch", (0.805 + i * 0.04, 1.525, 1.731), (0.027, 0.013, 0.012), rubber)
for x in (-0.63, 1.64):
    box(
        "Under-cabinet light",
        (x, 1.72, 1.554),
        (0.77, 0.04, 0.016),
        mat("ffedcd", glow=2),
    )

group("04 • Worktop and oven")
box("Kickboard", (0.45, 1.73, 0.06), (3.7, 0.53, 0.12), shadow)
box(
    "Pale quartz", (0.45, 1.66, 0.879), (3.7, 0.68, 0.042), white, 0.007, finish="stone"
)
doors(-1.4, 0.15, 0.12, 0.856, 1.375, 3)
doors(1.01, 1.68, 0.12, 0.856, 1.375, 2)
box("Corner filler", (1.986, 1.655, 0.488), (0.61, 0.69, 0.736), "d6d3d0")
box("Oven surround", (0.58, 1.661, 0.49), (0.85, 0.61, 0.74), steel)
box("Oven drawer", (0.58, 1.34, 0.183), (0.85, 0.038, 0.127), "d6d3d0")
box("Oven door", (0.509, 1.324, 0.552), (0.688, 0.047, 0.578), black)
box("Oven window", (0.509, 1.297, 0.531), (0.584, 0.016, 0.38), glass, 0.012)
for z in (0.417, 0.535, 0.65):
    box("Rack edge", (0.509, 1.287, z), (0.547, 0.004, 0.006), "485257", 0)
handle(0.51, 1.30, 0.789, 0.595, False)
box("Control strip", (0.933, 1.332, 0.553), (0.134, 0.046, 0.58), steel)
box("Readout", (0.933, 1.303, 0.739), (0.092, 0.017, 0.034), black)
text("00:00", (0.933, 1.293, 0.739), 0.021, clock)
for z in (0.427, 0.56):
    rod("Dial bezel", (0.933, 1.31, z), (0.933, 1.299, z), 0.041, rubber, 32)
    for i in range(11):
        a = pi * (i - 5) / 6
        rod(
            "Dial mark",
            (0.933 + 0.047 * sin(a), 1.308, z + 0.047 * cos(a)),
            (0.933 + 0.052 * sin(a), 1.308, z + 0.052 * cos(a)),
            0.0013,
            black,
            8,
        )
    rod("Oven dial", (0.933, 1.31, z), (0.933, 1.261, z), 0.036, chrome, 28)
    box("Dial pointer", (0.933, 1.259, z + 0.018), (0.005, 0.005, 0.019), black)


for x in (0.902, 0.933, 0.964):
    rod("Clock button", (x, 1.31, 0.688), (x, 1.299, 0.688), 0.008, rubber)
for item, z in (("MODE", 0.633), ("TEMP", 0.355)):
    label(item, (0.933, 1.308, z), 0.012, black)
for j in range(3):
    box("Door vent", (0.509, 1.299, 0.831 - 0.009 * j), (0.545, 0.005, 0.003), steel, 0)
label("B A S I C", (0.509, 1.299, 0.304), 0.016, porcelain)

group("05 • Gas hob and pan")
box("Inset steel hob", (0.58, 1.65, 0.914), (0.86, 0.514, 0.03), steel, 0.012)
for x in (0.35, 0.702):
    for y in (1.53, 1.77):
        disc("Burner ring", (x, y, 0.936), 0.079, 0.015, shadow)
        disc("Burner cap", (x, y, 0.949), 0.055, 0.015, black)
        ring("Gas collar", x, y, 0.945, 0.064, 0.0035, steel)
        for k in range(4):
            a = k * pi / 2
            # The supports reach the side rails, end rails or centre crossbar.
            reach = 0.143 if k % 2 == 0 else (0.12 if (k == 1) == (y < 1.65) else 0.106)
            offset = (0.062 + reach) / 2
            box(
                "Pan support",
                (x + offset * cos(a), y + offset * sin(a), 0.962),
                (reach - 0.062, 0.012, 0.028),
                black,
                0.004,
                a,
            )
    box("Grate crossbar", (x, 1.65, 0.946), (0.278, 0.014, 0.025), black)
    for u in (-1, 1):
        for v in (-1, 1):
            disc(
                "Grate foot",
                (x + 0.143 * u, 1.65 + 0.2 * v, 0.933),
                0.008,
                0.01,
                rubber,
            )
        box("Cast iron", (x + 0.143 * u, 1.65, 0.946), (0.016, 0.468, 0.025), black)
        box("Cast iron", (x, 1.65 + 0.226 * u, 0.946), (0.277, 0.015, 0.025), black)
for i in range(4):
    y = 1.48 + i * 0.11
    disc("Hob bezel", (0.944, y, 0.930), 0.032, 0.004, rubber)
    for j in range(4):
        disc(
            "Burner diagram",
            (0.874 + (j % 2) * 0.014, y + 0.014 * (j // 2 - 0.5), 0.93),
            0.005 if i == j else 0.003,
            0.001,
            black,
            12,
        )
    disc("Hob control", (0.944, y, 0.948), 0.028, 0.04, chrome)
    box("Control ridge", (0.944, y, 0.973), (0.013, 0.045, 0.016), steel)
turn(
    "Skillet",
    (0.35, 1.53, 0.976),
    [
        (0, 0.12),
        (0.003, 0.13),
        (0.01, 0.14),
        (0.027, 0.152),
        (0.048, 0.159),
        (0.05, 0.155),
        (0.029, 0.146),
        (0.018, 0.135),
        (0.014, 0.121),
        (0.014, 0.002),
    ],
    mat("222832", rough=0.32),
    40,
)
ring("Rolled skillet lip", 0.35, 1.53, 1.025, 0.157, 0.0025, steel)
for a in (pi + 0.135, pi + 0.36):
    ball(
        "Skillet rivet",
        (0.35 + 0.144 * cos(a), 1.53 + 0.144 * sin(a), 1.007),
        (0.006, 0.007, 0.007),
        chrome,
    )
rod("Grip joint", (0.22, 1.50, 1.001), (0.157, 1.477, 1.016), 0.013, chrome)
rod("Skillet handle", (0.157, 1.477, 1.016), (-0.045, 1.418, 1.046), 0.021, black)

rod("Grip ferrule", (0.157, 1.477, 1.016), (0.125, 1.468, 1.021), 0.022, steel)
ring("Hanging eye", -0.058, 1.414, 1.048, 0.017, 0.004, black)

# Keep the tools at the backsplash, clear of the pan handle.
cx, cy = -0.09, 1.82
turn(
    "Utensil crock",
    (cx, cy, 0.90),
    [
        (0, 0.063),
        (0.01, 0.069),
        (0.145, 0.072),
        (0.15, 0.074),
        (0.154, 0.07),
        (0.152, 0.065),
        (0.015, 0.06),
    ],
    mat(teal, rough=0.25),
)
ring("Crock trim", cx, cy, 1.04, 0.072, 0.002, cream)
for dx, dy, color in (
    (-0.086, 0.01, "b9743a"),
    (0.008, -0.046, "e3af6e"),
    (0.089, 0.017, steel),
):
    rod("Utensil handle", (cx, cy, 0.92), (cx + dx, cy + dy, 1.19), 0.009, color)
ball(
    "Wooden spoon", (cx - 0.095, cy + 0.01, 1.221), (0.033, 0.011, 0.054), "b9743a"
).rotation_euler.y = -0.31
box(
    "Spatula", (cx + 0.009, cy - 0.05, 1.223), (0.066, 0.016, 0.086), red
).rotation_euler.x = 0.14
ball(
    "Ladle", (cx + 0.099, cy + 0.017, 1.212), (0.045, 0.025, 0.047), chrome
).rotation_euler.y = 0.32
turn(
    "Olive oil",
    (-0.228, 1.668, 0.9),
    [(0, 0.036), (0.012, 0.042), (0.178, 0.042), (0.205, 0.019), (0.274, 0.017)],
    mat("49501d", rough=0.17),
)
disc("Oil cap", (-0.228, 1.668, 1.172), 0.02, 0.034, gold)
disc("Paper band", (-0.228, 1.668, 1.002), 0.043, 0.083, cream, 36)
label("OLIO", (-0.228, 1.624, 1.002), 0.018, teal)
for x, color in ((-0.131, "eee4cc"), (-0.044, "673d2c")):
    turn(
        "Mill",
        (x, 1.593, 0.90),
        [
            (0, 0.03),
            (0.009, 0.034),
            (0.026, 0.03),
            (0.07, 0.02),
            (0.103, 0.03),
            (0.114, 0.028),
        ],
        color,
    )
    ring("Mill collar", x, 1.593, 1.013, 0.028, 0.002, chrome)
    ball("Mill top", (x, 1.593, 1.041), (0.034, 0.034, 0.029), color)
    disc("Adjustment screw", (x, 1.593, 1.072), 0.009, 0.009, chrome)

group("06 • Fridge, microwave and blender")
box("Fridge cabinet", (-1.855, 1.629, 1.026), (0.86, 0.722, 2.045), steel, 0.034)
for z, h in ((0.387, 0.66), (1.394, 1.322)):
    box("Door gasket", (-1.855, 1.263, z), (0.837, 0.029, h), black)
    box(
        "Stainless fridge",
        (-1.855, 1.213, z),
        (0.853, 0.095, h),
        mat("b8bfc1", 0.46, 0.31),
        0.029,
    )
handle(-1.511, 1.166, 1.16, 0.62)
handle(-1.511, 1.166, 0.50, 0.28)
# Keep the checklist above the splashes aimed at the fridge door.
note_x, note_z = -1.78, 1.876
box("Shopping list", (note_x, 1.16, note_z), (0.224, 0.007, 0.286), "fff6dc", 0.002)
label("SHOPPING", (note_x, 1.155, note_z + 0.082), 0.026, teal)
for n in range(5):
    z = note_z + 0.048 - 0.038 * n
    box("List rule", (note_x, 1.155, z - 0.018), (0.183, 0.001, 0.001), "b5c9cd", 0)
    box("Tick box", (note_x - 0.073, 1.155, z), (0.016, 0.001, 0.016), teal, 0)
    box("Tick box centre", (note_x - 0.073, 1.154, z), (0.013, 0.001, 0.013), cream, 0)
    label("Eggs", (note_x, 1.154, z), 0.027, black)
    if n < 4:
        tube(
            "Tick",
            [
                (note_x - 0.081, 1.152, z),
                (note_x - 0.074, 1.152, z - 0.008),
                (note_x - 0.06, 1.152, z + 0.014),
            ],
            0.0017,
            red,
        )
rod(
    "Magnet",
    (note_x, 1.156, note_z + 0.126),
    (note_x, 1.138, note_z + 0.126),
    0.023,
    red,
)
for x in (-1.266, -0.774):
    for y in (1.546, 1.88):
        disc("Rubber foot", (x, y, 0.905), 0.019, 0.01, rubber)
for i in range(9):
    box(
        "Microwave vent",
        (-0.815, 1.70 + i * 0.016, 1.236),
        (0.105, 0.006, 0.002),
        rubber,
        0,
    )
box("Microwave", (-1.02, 1.715, 1.071), (0.591, 0.443, 0.329), steel, 0.022)
box("Microwave trim", (-1.077, 1.488, 1.07), (0.454, 0.026, 0.286), black)
box("Tinted glass", (-1.102, 1.472, 1.07), (0.339, 0.011, 0.22), glass)
# A shallow inset behind the glass and a fine grille break up the dark door.
for i in range(19):
    box(
        "Window grille",
        (-1.102, 1.466, 0.98 + i * 0.01),
        (0.306, 0.001, 0.001),
        "35414a",
        0,
    )
label("B A S I C", (-1.102, 1.474, 0.944), 0.011, porcelain)
handle(-0.878, 1.477, 1.07, 0.21)
box("Display", (-0.78, 1.489, 1.17), (0.08, 0.014, 0.03), black)
text("12:00", (-0.78, 1.48, 1.17), 0.022, clock)
for i in range(3):
    for j in range(4):
        digit = ("123", "456", "789", "-0+")[j][i]
        label(digit, (-0.81 + 0.03 * i, 1.475, 1.116 - 0.035 * j), 0.013, white)
        rod(
            "Key",
            (-0.81 + 0.03 * i, 1.496, 1.116 - 0.035 * j),
            (-0.81 + 0.03 * i, 1.476, 1.116 - 0.035 * j),
            0.009,
            rubber,
        )


for x, caption, color in ((-0.801, "STOP", red), (-0.759, "START", teal)):
    box("Cycle key", (x, 1.485, 0.967), (0.039, 0.023, 0.019), color)
    label(caption, (x, 1.473, 0.967), 0.009, white)
for i in range(4):
    box(
        "Microwave slot",
        (-0.78, 1.492, 0.942 - i * 0.006),
        (0.077, 0.005, 0.003),
        rubber,
        0,
    )


box("Power outlet", (-0.636, 1.957, 1.137), (0.137, 0.021, 0.083), porcelain)
for x in (-0.668, -0.604):
    box("Socket switch", (x, 1.944, 1.16), (0.016, 0.009, 0.019), white)
    rod("Plug", (x, 1.946, 1.121), (x, 1.902, 1.121), 0.02, rubber)
tube(
    "Blender lead",
    [
        (-0.604, 1.906, 1.121),
        (-0.604, 1.89, 1.05),
        (-0.591, 1.88, 0.928),
        (-0.559, 1.855, 0.908),
        (-0.499, 1.81, 0.919),
    ],
    0.0045,
    black,
)
tube(
    "Microwave lead",
    [
        (-0.668, 1.906, 1.121),
        (-0.668, 1.892, 1.04),
        (-0.69, 1.89, 0.983),
        (-0.747, 1.89, 0.975),
    ],
    0.0045,
    black,
)


# Blender jar in a translucent teal material also used for the aquarium.
def clear(c, alpha):
    m = mat(c, rough=0.16)
    m.node_tree.nodes["Principled BSDF"].inputs["Alpha"].default_value = alpha
    m.diffuse_color = (*m.diffuse_color[:3], alpha)
    return m


aqua = clear("8bdeeb", 0.14)
bx, by = -0.468, 1.747
turn(
    "Blender base",
    (bx, by, 0.90),
    [(0, 0.108), (0.028, 0.11), (0.156, 0.079), (0.17, 0.082)],
    "729d9c",
)
rod("Speed dial", (bx, by - 0.085, 0.981), (bx, by - 0.116, 0.981), 0.027, chrome)
turn(
    "Blender pitcher",
    (bx, by, 1.07),
    [(0, 0.069), (0.021, 0.074), (0.261, 0.102)],
    aqua,
    12,
)
disc("Blender lid", (bx, by, 1.34), 0.105, 0.026, rubber)
disc("Lid cap", (bx, by, 1.36), 0.044, 0.024, steel)
tube(
    "Pitcher grip",
    [
        (bx + 0.091, by, 1.30),
        (bx + 0.15, by, 1.29),
        (bx + 0.15, by, 1.167),
        (bx + 0.08, by, 1.145),
    ],
    0.013,
    steel,
)

for z, r in ((0.918, 0.11), (1.065, 0.081), (1.084, 0.074)):
    ring("Blender trim", bx, by, z, r, 0.004, chrome)
rod("Knob inset", (bx, by - 0.117, 0.981), (bx, by - 0.119, 0.981), 0.021, rubber)
box("Speed indicator", (bx, by - 0.12, 0.994), (0.003, 0.003, 0.013), cream, 0)
disc("Blade hub", (bx, by, 1.102), 0.019, 0.035, steel)
for angle in (0.4, 1.971):
    box("Blender blade", (bx, by, 1.106), (0.12, 0.016, 0.004), chrome, 0.002, angle)
for i in range(5):
    z = 1.129 + 0.041 * i
    front = by - 0.079 - 0.005 * i
    box("Fill mark", (bx, front, z), (0.021, 0.002, 0.002), teal, 0)
    label(str((i + 1) * 250), (bx + 0.028, front, z), 0.011, teal)

group("07 • Roller blind and sink return")
box("Shade recess", (2.285, 0.43, 1.654), (0.032, 2.93, 1.478), white)
box("Blind", (2.251, 0.43, 1.683), (0.021, 2.865, 1.344), "b5b1aa", finish="linen")
rod("Roller tube", (2.229, -1.02, 2.349), (2.229, 1.88, 2.349), 0.049, porcelain)
rod("Weighted rail", (2.221, -1.003, 1.011), (2.221, 1.86, 1.011), 0.018, steel)
box(
    "Light under blind",
    (2.254, 0.43, 0.961),
    (0.013, 2.855, 0.089),
    mat("fdf5d3", glow=2),
)
box("Return plinth", (2.019, 0.104, 0.06), (0.504, 2.346, 0.12), shadow)
box("Return case", (2.001, 0.105, 0.388), (0.59, 2.42, 0.526), grey)
for y, l in ((-0.511, 1.188), (1.0285, 0.573)):
    box("Return support", (2.001, y, 0.754), (0.59, l, 0.207), grey)
for i in range(5):
    y = -0.864 + 0.484 * i
    box("Return door", (1.69, y, 0.49), (0.027, 0.477, 0.73), "d6d3d0")
    y += 0.186 * (1 if i in (0, 2) else -1)
    rod("Pull", (1.642, y, 0.629), (1.642, y, 0.799), 0.009, chrome)
    for z in (0.65, 0.78):
        rod("Pull foot", (1.642, y, z), (1.677, y, z), 0.008, steel)
# Split the counter around the inset sink, with a bowl and recessed drain.
for y, l in ((-0.521, 1.208), (1.031, 0.578)):
    box(
        "Return quartz",
        (1.975, y, 0.879),
        (0.65, l, 0.042),
        white,
        0.005,
        finish="stone",
    )
for x, w in ((1.705, 0.11), (2.235, 0.13)):
    box("Basin surround", (x, 0.4125, 0.879), (w, 0.659, 0.042), white, 0.004)
box("Sink bottom", (1.967, 0.412, 0.699), (0.416, 0.664, 0.014), steel)
for y in (0.089, 0.736):
    box("Basin end", (1.967, y, 0.79), (0.416, 0.016, 0.19), steel)
for x in (1.765, 2.165):
    box("Basin side", (x, 0.412, 0.79), (0.016, 0.636, 0.19), steel)
for y in (0.079, 0.746):
    box("Rim", (1.967, y, 0.892), (0.456, 0.024, 0.025), chrome)
for x in (1.755, 2.176):
    box("Rim", (x, 0.412, 0.892), (0.024, 0.681, 0.025), chrome)
disc("Waste", (1.97, 0.498, 0.710), 0.04, 0.008, rubber)
disc("Strainer", (1.97, 0.498, 0.716), 0.029, 0.006, steel)
for j in range(7):
    box(
        "Draining grooves",
        (1.965, 0.805 + j * 0.06, 0.902),
        (0.365, 0.011, 0.006),
        steel,
    )
disc("Tap foot", (2.205, 0.409, 0.933), 0.029, 0.066, chrome)
tube(
    "Mixer tap",
    [(2.205, 0.409, 0.95)]
    + [
        (2.105 + 0.10 * cos(i * pi / 12), 0.409, 1.113 + 0.10 * sin(i * pi / 12))
        for i in range(13)
    ]
    + [(2.005, 0.409, 1.07)],
    0.014,
    chrome,
)
rod("Lever", (2.205, 0.409, 0.97), (2.197, 0.329, 1.05), 0.009, chrome)

disc("Aerator", (2.005, 0.409, 1.069), 0.017, 0.019, steel)
disc("Tap mesh", (2.005, 0.409, 1.059), 0.012, 0.003, rubber)
for i in range(8):
    a = i * tau / 8
    disc(
        "Drain hole",
        (1.97 + 0.019 * cos(a), 0.498 + 0.019 * sin(a), 0.719),
        0.0035,
        0.001,
        rubber,
        10,
    )

# Leave space on the drainboard for the sponge and a pump bottle.
turn(
    "Dish soap",
    (2.12, -0.044, 0.90),
    [
        (0, 0.034),
        (0.009, 0.041),
        (0.127, 0.041),
        (0.143, 0.036),
        (0.156, 0.016),
        (0.17, 0.016),
    ],
    mat("288779", rough=0.21),
)
disc("Bottle label", (2.12, -0.044, 0.976), 0.042, 0.077, cream)
label("SOAP", (2.089, -0.075, 0.977), 0.016, teal, -pi / 4)
disc("Pump collar", (2.12, -0.044, 1.068), 0.02, 0.018, steel)
disc("Pump stem", (2.12, -0.044, 1.085), 0.009, 0.026, black)
tube(
    "Soap pump",
    [
        (2.131, -0.044, 1.098),
        (2.11, -0.044, 1.098),
        (2.061, -0.044, 1.091),
        (2.06, -0.044, 1.084),
    ],
    0.006,
    black,
)
box("Sponge dish", (1.913, -0.03, 0.908), (0.153, 0.102, 0.016), porcelain)
box("Sponge", (1.913, -0.03, 0.929), (0.126, 0.081, 0.029), "f8b936", 0.011, 0.06)
box(
    "Scourer",
    (1.913, -0.03, 0.947),
    (0.126, 0.081, 0.008),
    teal,
    0.004,
    0.06,
    finish="linen",
)

# A low dish rack keeps the window above it clear.
box("Drip tray", (1.96, -0.722, 0.909), (0.373, 0.474, 0.018), "98b7ad", 0.012)
for s in (-1, 1):
    x = 1.96 + s * 0.15
    tube(
        "Rack frame",
        [(x, -0.938, 0.92), (x, -0.938, 1.018), (x, -0.509, 1.018), (x, -0.509, 0.92)],
        0.005,
        steel,
    )
    rod("Rack base", (x, -0.938, 0.921), (x, -0.509, 0.921), 0.005, steel)
    rod("Bamboo rail", (x, -0.892, 1.018), (x, -0.557, 1.018), 0.011, "bc8352")
for j in range(7):
    y = -0.922 + j * 0.065
    tube(
        "Dish divider",
        [
            (1.81, y, 0.921),
            (1.85, y, 0.921),
            (1.863, y, 1.007),
            (2.057, y, 1.007),
            (2.07, y, 0.921),
            (2.11, y, 0.921),
        ],
        0.004,
        steel,
    )
    if j < 5:
        pos = (1.96, y + 0.032, 1.044)
        plate = turn(
            "Drying plate",
            pos,
            [
                (0, 0.068),
                (0.011, 0.102),
                (0.024, 0.126),
                (0.03, 0.126),
                (0.03, 0.122),
                (0.013, 0.088),
                (0.011, 0.001),
            ],
            mat((white, teal, white, "d98e53", white)[j], rough=0.19),
            40,
        )
        plate.rotation_euler.x = pi / 2
        tube(
            "Plate border",
            [
                (
                    pos[0] + 0.12 * cos(i * tau / 40),
                    pos[1] - 0.029,
                    pos[2] + 0.12 * sin(i * tau / 40),
                )
                for i in range(41)
            ],
            0.002,
            teal if j % 2 == 0 else cream,
        )

for y, color in ((-0.334, teal), (-0.204, cream)):
    x = 2.052
    turn(
        "Stoneware mug",
        (x, y, 0.9),
        [
            (0, 0.036),
            (0.013, 0.043),
            (0.104, 0.046),
            (0.108, 0.045),
            (0.108, 0.041),
            (0.012, 0.038),
        ],
        mat(color, rough=0.21),
    )
    tube(
        "Mug handle",
        [
            (
                x - 0.04 - 0.035 * sin(i * pi / 16),
                y,
                0.055 + 0.90 + 0.032 * cos(i * pi / 16),
            )
            for i in range(17)
        ],
        0.007,
        color,
    )
    ring("Mug rim", x, y, 1.008, 0.043, 0.002, "ad7445")


group("08 • Corner aquarium")
ax, ay = 1.482, 1.71
box("Glass tank", (ax, ay, 1.098), (0.472, 0.322, 0.394), aqua, 0.005)
box("Blue gravel", (ax, ay, 0.921), (0.465, 0.316, 0.038), "207cc3")
box("Waterline", (ax, ay, 1.249), (0.468, 0.318, 0.007), aqua)
for s in (-1, 1):
    for t in (-1, 1):
        box(
            "Glass edge",
            (ax + s * 0.234, ay + t * 0.159, 1.098),
            (0.005, 0.005, 0.395),
            "95c1ca",
        )
    box("Lip", (ax, ay + s * 0.16, 1.296), (0.478, 0.006, 0.008), steel)
    box("Lip", (ax + s * 0.234, ay, 1.296), (0.006, 0.32, 0.008), steel)
# The tank in the reference has a bright gravel bed, dark plant pots and a tiny turret.
for i in range(18):
    for j in range(12):
        pebble = turn(
            "Gravel",
            (
                ax - 0.217 + 0.0255 * i + 0.003 * sin(j * 7),
                ay - 0.137 + 0.025 * j + 0.003 * cos(i * 5),
                0.939 + 0.003 * sin(i + 2 * j),
            ),
            [(-0.007, 0.01), (0.002, 0.016), (0.009, 0.007)],
            ("69c9ea", "1960ad", "3baac1", "2387d5")[(i * 5 + j * 3 + i * j) % 4],
            7,
        )
        pebble.rotation_euler.z = i * 1.4 + j


def aquatic_stem(x, y, a, height, shade):
    def point(t):
        r = 0.043 * t + 0.008 * sin(7 * t)
        return x + r * cos(a), y + r * sin(a), 0.979 + height * t

    tube("Aquatic stem", [point(i / 10) for i in range(11)], 0.0025, "45724e")
    for i in range(7):
        lx, ly, lz = point(0.14 + i * 0.133)
        angle = a + i * 2.4
        leaf = turn(
            "Aquatic leaf",
            (lx + 0.015 * cos(angle), ly + 0.015 * sin(angle), lz + 0.012),
            [(-0.0035, 0.001), (-0.002, 0.82), (0, 1), (0.002, 0.82), (0.0035, 0.001)],
            ("75973f", "337452", "a2c354")[(i + shade) % 3],
            12,
        )
        leaf.scale = (0.023, 0.01, 1)
        leaf.rotation_euler = (0.15 * i, -0.63, angle)


for dx, dy, h in (
    (-0.132, -0.027, 0.135),
    (-0.11, 0.092, 0.245),
    (0.035, 0.074, 0.202),
    (0.15, -0.029, 0.189),
):
    x, y = ax + dx, ay + dy
    turn(
        "Plant basket",
        (x, y, 0.937),
        [(0, 0.022), (0.041, 0.029), (0.046, 0.031)],
        "25393b",
        12,
    )
    for j in range(3):
        a = j * tau / 3 + dx * 12
        aquatic_stem(x, y, a, h * (1 - 0.16 * j), j)

tx, ty = 1.467, 1.698
turn(
    "Sandcastle",
    (tx, ty, 0.939),
    [
        (0, 0.043),
        (0.012, 0.043),
        (0.026, 0.034),
        (0.098, 0.026),
        (0.103, 0.034),
        (0.113, 0.034),
    ],
    "bd8641",
    12,
)
for i in range(6):
    a = i * pi / 3
    box(
        "Battlement",
        (tx + 0.027 * cos(a), ty + 0.027 * sin(a), 1.058),
        (0.013, 0.016, 0.017),
        "d69e53",
        0.002,
        a,
    )
for z, r in ((0.974, 0.013), (1.019, 0.007)):
    rod("Castle window", (tx, ty, z), (tx - 0.022, ty - 0.026, z), r, "402e22")
for i in range(11):
    t = i / 10
    p = (1.303 + 0.012 * sin(i * 2), 1.65 + 0.007 * cos(i * 3), 0.954 + t * 0.281)
    r = 0.003 + i % 4 * 0.0015
    ball("Air bubble", p, (r,) * 3, mat("b0e5ef", metal=0.48, rough=0.12))

# Split tail and fins read against the dark plants from the doorway.
fx, fy, fz = 1.49, 1.616, 1.137
ball("Goldfish", (fx, fy, fz), (0.045, 0.02, 0.026), "ff7b16")
ball("Belly", (fx, fy, fz - 0.012), (0.034, 0.018, 0.015), "ffbf56")
for s in (-1, 1):
    tail = ball(
        "Forked tail", (fx - 0.052, fy, fz + s * 0.011), (0.023, 0.005, 0.009), "ff8e20"
    )
    tail.rotation_euler.y = s * 0.66
    fin = ball(
        "Pectoral fin",
        (fx - 0.002, fy + s * 0.018, fz - 0.004),
        (0.015, 0.004, 0.007),
        "ffb536",
    )
    fin.rotation_euler.y = -0.46
    ball("Eye", (fx + 0.027, fy + s * 0.016, fz + 0.006), (0.005,) * 3, black)
    ball("Catchlight", (fx + 0.026, fy + s * 0.020, fz + 0.008), (0.0016,) * 3, white)
ball("Dorsal fin", (fx - 0.011, fy, fz + 0.022), (0.018, 0.004, 0.008), "ec681b")


group("09 • Prep island")
box("Island plinth", (-0.32, -0.28, 0.06), (1.61, 0.66, 0.12), shadow)
box("Island case", (-0.32, -0.28, 0.488), (1.765, 0.765, 0.74), "b5b2ab")
for s in (-1, 1):
    box(
        "Waterfall side",
        (-0.32 + s * 0.879, -0.28, 0.44),
        (0.037, 0.784, 0.839),
        porcelain,
    )
    for i in range(4):
        x = -0.32 + 0.428 * (i - 1.5)
        box("Cupboard", (x, -0.28 + s * 0.391, 0.49), (0.423, 0.021, 0.73), "d6d3d0")
        if s == -1:
            handle(x, -0.682, 0.781, 0.204, False)
box(
    "Island work surface",
    (-0.32, -0.28, 0.88),
    (1.86, 0.84, 0.04),
    white,
    0.011,
    finish="stone",
)

group("10 • Eggs and board")
box(
    "Chopping board",
    (-0.36, -0.28, 0.919),
    (0.638, 0.426, 0.037),
    "c58b54",
    0.016,
    finish="wood",
)
for x in (-0.645, -0.075):
    box("Board inlay", (x, -0.28, 0.938), (0.008, 0.398, 0.002), "925133")
turn(
    "Plate",
    (-0.39, -0.285, 0.939),
    [(0, 0.094), (0.022, 0.146), (0.028, 0.146), (0.01, 0.09), (0.01, 0.001)],
    porcelain,
)
# Lay the loose eggs on the plate, with the narrow ends pointing inwards.
for i in range(7):
    a = i * tau / 7
    shell = egg(-0.39 + 0.097 * cos(a), -0.285 + 0.097 * sin(a), 0.972, i)
    shell.rotation_euler = (0, -pi / 2, a)
egg(-0.414, -0.285, 0.972, 2).rotation_euler.y = pi / 2

for radius, z in ((0.130, 0.962), (0.141, 0.966)):
    ring("Glazed rim", -0.39, -0.285, z, radius, 0.0016, teal)


def egg_tray(x, y, z, layer):
    # Each pressed pulp cup flares into a square flange shared with its neighbours.
    pulp = ("809d95", "ad9674", "809d95")[layer]
    pitch = 0.054
    cup = []
    for height, radius in (
        (0, 0.015),
        (0.004, 0.018),
        (0.022, 0.025),
        (0.024, None),
        (0.028, None),
        (0.028, 0.024),
        (0.014, 0.022),
        (0.005, 0.014),
    ):
        outline = []
        for i in range(16):
            a = i * tau / 16
            r = radius or (pitch / 2) / max(abs(cos(a)), abs(sin(a)))
            outline.append((r * cos(a), r * sin(a), height))
        cup.append(tuple(outline))
    for i in range(6):
        for k in range(4):
            cx, cy = x + (i - 2.5) * pitch, y + (k - 1.5) * pitch
            profile("Carton cup", (cx, cy, z), tuple(cup), pulp, smooth=True)
            egg(cx, cy, z + 0.005, i + k + layer)
            if i < 5 and k < 3:
                turn(
                    "Carton peak",
                    (cx + pitch / 2, cy + pitch / 2, z + 0.026),
                    [(0, 0.016), (0.029, 0.010), (0.041, 0.008)],
                    pulp,
                    8,
                )
    for side in (-1, 1):
        box("Carton lip", (x, y + side * 0.108, z + 0.025), (0.332, 0.008, 0.009), pulp)
        box("Carton lip", (x + side * 0.162, y, z + 0.025), (0.008, 0.220, 0.009), pulp)
    box("Tray label", (x, y - 0.113, z + 0.025), (0.147, 0.003, 0.03), cream)
    label("FARM FRESH    /    24", (x, y - 0.115, z + 0.025), 0.013, teal)


for j in range(3):
    egg_tray(0.277, -0.212, 0.9 + j * 0.067, j)

# Two halves rotate against the graduated band of a tomato timer.
turn(
    "Kitchen timer",
    (0.272, -0.51, 0.90),
    [
        (0, 0.046),
        (0.004, 0.053),
        (0.014, 0.064),
        (0.037, 0.07),
        (0.067, 0.07),
        (0.085, 0.06),
        (0.103, 0.037),
        (0.107, 0.012),
    ],
    mat(red, rough=0.25),
)
disc("Timer dial", (0.272, -0.51, 0.95), 0.071, 0.029, porcelain, 48)
for j in range(60):
    a = j * tau / 60
    x, y = 0.272 + 0.071 * cos(a), -0.51 + 0.071 * sin(a)
    box(
        "Minute mark",
        (x, y, 0.958),
        (0.002, 0.002, 0.009 if j % 5 == 0 else 0.005),
        black,
        0,
        a,
    )
    if j % 5 == 0:
        label(
            str(j),
            (x + 0.001 * cos(a), y + 0.001 * sin(a), 0.944),
            0.012,
            black,
            a + pi / 2,
        )
label("v", (0.272, -0.580, 0.972), 0.016, cream)
disc("Stem", (0.272, -0.51, 1.013), 0.008, 0.021, "49764b")
for i in range(5):
    a = tau * i / 5
    leaf = ball(
        "Calyx",
        (0.272 + 0.021 * cos(a), -0.51 + 0.021 * sin(a), 1.003),
        (0.023, 0.008, 0.006),
        "53784a",
    )
    leaf.rotation_euler = (0, 0.24, a)

group("11 • Illustrated cookbook")
box(
    "Clothbound cover",
    (-0.935, -0.441, 0.907),
    (0.404, 0.293, 0.014),
    teal,
    finish="linen",
)
for s in (-1, 1):
    x = -0.935 + s * 0.098
    for i in range(5):
        box(
            "Page section",
            (x, -0.441, 0.916 + i * 0.004),
            (0.192 - 0.0007 * i, 0.284 - 0.001 * i, 0.004),
            ("dfc8a2", "fff2d3")[i % 2],
            0.001,
        )
    box("Page", (x, -0.441, 0.936), (0.188, 0.278, 0.005), "fff6df", 0.002)
    box("Running rule", (x, -0.347, 0.939), (0.147, 0.0015, 0.0005), gold, 0)
    box("Footer rule", (x, -0.545, 0.939), (0.147, 0.0015, 0.0005), gold, 0)
    label(
        "BASIC   /   01" if s == -1 else "EGG SCHOOL",
        (x, -0.327, 0.939),
        0.012,
        teal,
        flat=True,
    )
    label("12" if s == -1 else "13", (x, -0.561, 0.939), 0.011, teal, flat=True)
box("Ribbon", (-0.935, -0.474, 0.933), (0.013, 0.310, 0.002), red)
for line, y, size, color in (
    ("Boil an Egg", -0.373, 0.029, teal),
    ("5 MIN   /   SERVES ONE", -0.398, 0.01, "ad5027"),
    ("1 egg", -0.423, 0.015, black),
    ("79 spare eggs", -0.441, 0.015, black),
    ("METHOD", -0.471, 0.012, "ad5027"),
    ("Bring water to a boil.", -0.493, 0.013, black),
    ("Add one egg.", -0.509, 0.013, black),
    ("Just one.", -0.525, 0.013, black),
):
    label(line, (-1.033, y, 0.939), size, color, flat=True)

# A cut boiled egg printed on the facing page, with pepper and chives.
disc("Illustration ground", (-0.837, -0.434, 0.939), 0.075, 0.0006, "b4d6c4", 48)
for y, rx, ry, z, c in (
    (-0.434, 0.048, 0.063, 0.940, "c57a43"),
    (-0.433, 0.044, 0.059, 0.941, white),
    (-0.446, 0.031, 0.031, 0.942, "ed9126"),
    (-0.444, 0.027, 0.027, 0.943, "ffbc27"),
):
    disc("Egg illustration", (-0.837, y, z), 1, 0.0009, c, 40).scale = (rx, ry, 1)
for j in range(11):
    a = j * 2.4
    box(
        "Chives",
        (-0.837 + 0.037 * cos(a), -0.434 + 0.045 * sin(a), 0.944),
        (0.007, 0.003, 0.0006),
        teal,
        0,
        a,
    )
label("Fig. 1    The egg", (-0.837, -0.526, 0.939), 0.013, teal, flat=True)

group("12 • Mixing bowl and tools")
for i in range(2):
    box(
        "Folded cloth",
        (-0.958, -0.094, 0.905 + i * 0.009),
        (0.399 - i * 0.012, 0.346 - i * 0.008, 0.01),
        "eae0c8",
        finish="linen",
    )
for i in (-1, 1):
    for d in (0.155, 0.165, 0.177):
        box(
            "Woven stripe",
            (-0.958 + i * d, -0.094, 0.919),
            (0.004, 0.329, 0.001),
            "b44939",
            0,
        )
mx, my, mz = -0.947, -0.096, 0.919
turn(
    "Mixing bowl",
    (mx, my, mz),
    [
        (0, 0.065),
        (0.012, 0.076),
        (0.068, 0.126),
        (0.129, 0.144),
        (0.133, 0.141),
        (0.129, 0.136),
        (0.070, 0.117),
        (0.012, 0.058),
        (0.012, 0.001),
    ],
    mat("3e8a8e", rough=0.22),
    48,
)
for h, r in ((0.091, 0.134), (0.097, 0.136), (0.132, 0.142)):
    ring("Bowl stripe", mx, my, mz + h, r, 0.002, cream)
rod("Whisk grip", (-1.022, -0.106, 1.014), (-1.171, -0.106, 1.128), 0.013, teal)
rod("Whisk collar", (-1.025, -0.106, 1.016), (-1.046, -0.106, 1.032), 0.014, chrome)
for i in range(5):
    a = pi * i / 5
    points = []
    for j in range(33):
        t = tau * j / 32
        length = 0.066 * (1 - cos(t))
        spread = 0.038 * sin(t) * (1 - 0.32 * cos(t))
        points.append(
            (
                -1.022 + 0.85 * length + 0.52 * spread * cos(a),
                -0.106 + spread * sin(a),
                1.014 - 0.52 * length + 0.85 * spread * cos(a),
            )
        )
    tube("Balloon whisk", points, 0.0017, chrome)


# Use local coordinates for the corner props, then place each collection as
# a unit. Keep the export flat so the preview can batch repeated meshes.
def place(collection, origin, angle):
    transform = Matrix.Translation(origin) @ Matrix.Rotation(angle, 4, "Z")
    for obj in collection.objects:
        obj.matrix_basis = transform @ obj.matrix_basis


brass = mat("eab051", metal=0.68, rough=0.25)
walnut = "663628"
parchment = "ffefcc"
pine = "104a48"


def golden_egg():
    stand = group("13 • Golden egg")
    base = "153838"
    box("Stepped plinth", (0, 0, 0.012), (0.321, 0.281, 0.024), base, 0.006)
    box("Plinth trim", (0, 0, 0.027), (0.303, 0.265, 0.009), brass, 0.002)
    box("Plinth", (0, 0, 0.069), (0.29, 0.25, 0.078), base, 0.006)
    box("Engraved plate", (0, -0.126, 0.068), (0.248, 0.004, 0.054), brass, 0.001)
    label("THE GOLDEN EGG", (0, -0.1284, 0.068), 0.022, base)
    for sign in (-1, 1):
        ball("Plaque rivet", (sign * 0.114, -0.128, 0.068), (0.004, 0.002, 0.004), base)
    turn(
        "Trophy cup",
        (0, 0, 0.108),
        [
            (0, 0.112),
            (0.012, 0.112),
            (0.019, 0.089),
            (0.026, 0.081),
            (0.052, 0.109),
            (0.065, 0.112),
            (0.065, 0.103),
            (0.046, 0.086),
        ],
        brass,
        48,
    )
    # Narrow the upper half while keeping a round, heavy lower end.
    shell = [
        (0.162 * sin(t), max(0.001, 0.123 * cos(t) * (1 - 0.17 * sin(t))))
        for t in (pi * i / 24 for i in range(-12, 13))
    ]
    turn(
        "Golden egg statue",
        (0, 0, 0.273),
        shell,
        mat("ffc047", metal=0.81, rough=0.24),
        48,
    )
    place(stand, (-1.855, 1.511, 2.0485), 0.16)


def sunny_side(name, x, y, z, radius):
    # A small relief print. The same motif appears on the wall and the cover.
    outline = []
    for i in range(72):
        a = tau * i / 72
        r = radius * (1 + 0.088 * cos(3 * a) + 0.049 * sin(5 * a) - 0.026 * cos(7 * a))
        outline.append((r * cos(a), 0.92 * r * sin(a)))
    rings = tuple(tuple((u, v, h) for u, v in outline) for h in (0, 0.009 * radius))
    profile(name, (x, y, z), rings, "fff9e9")
    disc(
        "Printed yolk",
        (x, y, z + 0.015 * radius),
        radius * 0.43,
        radius * 0.009,
        "ee921d",
        48,
    )
    disc(
        "Printed highlight",
        (x - radius * 0.113, y + radius * 0.12, z + 0.022 * radius),
        radius * 0.071,
        radius * 0.009,
        "ffde88",
        16,
    )


def portrait():
    art = group("14 • Framed egg")
    # Build face up, then hang on the narrow return beside the roller blind.
    box(
        "Walnut frame",
        (0, 0, 0.016),
        (0.582, 0.744, 0.032),
        walnut,
        0.006,
        finish="wood",
    )
    box("Gold inner rim", (0, 0, 0.033), (0.541, 0.707, 0.006), brass, 0.001)
    box("Mat board", (0, 0, 0.036), (0.528, 0.694, 0.003), parchment, 0)
    box("Egg portrait", (0, 0.024, 0.039), (0.46, 0.552, 0.004), pine, 0)
    for sign in (-1, 1):
        box(
            "Frame rail",
            (sign * 0.274, 0, 0.04),
            (0.034, 0.744, 0.022),
            walnut,
            0.003,
            finish="wood",
        )
        box(
            "Frame rail",
            (0, sign * 0.355, 0.04),
            (0.515, 0.034, 0.022),
            walnut,
            0.003,
            finish="wood",
        )
    disc("Sunburst", (0, 0.034, 0.042), 0.179, 0.001, "d05a39", 64)
    for i in range(32):
        a = tau * i / 32
        box(
            "Sun ray",
            (0.189 * cos(a), 0.034 + 0.189 * sin(a), 0.043),
            (0.046 if i % 2 else 0.072, 0.004, 0.001),
            gold,
            0,
            a,
        )
    sunny_side("Fried egg print", 0, 0.034, 0.044, 0.149)
    label("SUNNY SIDE UP", (0, -0.289, 0.038), 0.036, pine, flat=True)
    for obj in art.objects:
        obj.matrix_basis = Matrix.Rotation(pi / 2, 4, "X") @ obj.matrix_basis
    place(art, (2.299, -1.541, 1.455), -pi / 2)


def blue_chair():
    chair = group("15 • Blue chair")
    blue = mat("1252c8", rough=0.32)

    # Each leg splays out from the seat. The rear pair continue up to form
    # the side rails of a single moulded backrest.
    def leg_ring(z, x, y, w, d):
        return tuple(
            (x + u * w, y + v * d, z) for u, v in ((-1, -1), (1, -1), (1, 1), (-1, 1))
        )

    for s in (-1, 1):
        for end in (-1, 1):
            rings = (
                leg_ring(0, s * 0.239, end * 0.225, 0.019, 0.024),
                leg_ring(0.244, s * 0.215, end * 0.197, 0.024, 0.029),
                leg_ring(0.417, s * 0.199, end * 0.18, 0.031, 0.037),
            )
            profile("Splayed leg", (0, 0, 0), rings, blue, 0.009)
        rod(
            "Back upright",
            (s * 0.206, 0.17, 0.407),
            (s * 0.237, 0.246, 0.849),
            0.024,
            blue,
        )
        rod(
            "Arm support",
            (s * 0.207, -0.168, 0.41),
            (s * 0.234, -0.185, 0.616),
            0.022,
            blue,
        )
        arm = box(
            "Rounded armrest",
            (s * 0.234, 0.016, 0.627),
            (0.063, 0.434, 0.044),
            blue,
            0.014,
        )
        arm.rotation_euler.x = 0.069
    box("Chair seat", (0, -0.012, 0.423), (0.479, 0.463, 0.052), blue, 0.016)
    box("Seat apron", (0, -0.216, 0.395), (0.44, 0.036, 0.035), blue, 0.01)
    for s in (-1, 1):
        box("Side apron", (s * 0.218, -0.01, 0.395), (0.039, 0.407, 0.035), blue, 0.01)
    # Curved, slotted fan back with a rolled top edge.
    for i in range(-3, 4):
        x = i * 0.059
        y = 0.184 - x * x * 0.89
        slat = box(
            "Back slat",
            (x, y + 0.051, 0.652),
            (0.041, 0.026, 0.368),
            blue,
            0.008,
            -1.7 * x,
        )
        slat.rotation_euler.x = -0.18
    for name, z, w, h, bow in [
        ("Lower back rail", 0.484, 0.22, 0.071, 0.005),
        ("Crest rail", 0.84, 0.248, 0.081, 0.021),
    ]:
        outline = []
        for i in range(-12, 13):
            x = w * i / 12
            outline.append(
                (x, 0.184 + 0.18 * (z - 0.45) - 0.89 * x * x, bow * (1 - (x / w) ** 2))
            )
        rows = tuple(
            tuple((x, y + dy, z + dz + b) for x, y, b in outline)
            for dy, dz in (
                (-0.022, -h / 2),
                (0.022, -h / 2),
                (0.022, h / 2),
                (-0.022, h / 2),
            )
        )
        # Loft the rail along its width with a rectangular cross-section.
        profile(name, (0, 0, 0), tuple(zip(*rows)), blue, 0.009)
    place(chair, (1.81, -1.558, 0), -1.78)


def cookbook():
    book = group("16 • Egg cookbook")
    cover = "98332b"
    box("Cookbook pages", (0, 0, 0.021), (0.207, 0.274, 0.033), parchment, 0.003)
    for z in (0.003, 0.039):
        box(
            "Hard cover", (0, 0, z), (0.218, 0.282, 0.006), cover, 0.002, finish="linen"
        )
    box(
        "Cloth spine",
        (-0.106, 0, 0.021),
        (0.014, 0.281, 0.042),
        cover,
        0.004,
        finish="linen",
    )
    for y in (-0.102, 0.102):
        box("Spine band", (-0.106, y, 0.021), (0.015, 0.006, 0.043), gold, 0.001)
    box("Bookmark", (0.061, -0.14, 0.016), (0.013, 0.052, 0.001), pine, 0)
    for s in (-1, 1):
        box("Foil rule", (s * 0.094, 0, 0.0423), (0.0015, 0.257, 0.0005), gold, 0)
        box("Foil rule", (0, s * 0.128, 0.0423), (0.19, 0.0015, 0.0005), gold, 0)
    label("EGGS", (0, 0.086, 0.0428), 0.063, parchment, flat=True)
    label("80 WAYS TO COOK ONE", (0, 0.049, 0.0428), 0.0126, parchment, flat=True)
    disc("Cover plate", (0, -0.03, 0.0427), 0.064, 0.0006, pine, 48)
    ring("Cover gilt", 0, -0.03, 0.0432, 0.064, 0.001, gold)
    sunny_side("Cover illustration", 0, -0.03, 0.0434, 0.048)
    label("BASIC CULINARY INSTITUTE", (0, -0.111, 0.0428), 0.009, parchment, flat=True)
    place(book, (1.775, -1.557, 0.449), -1.62)


def cleaning_kit():
    kit = group("17 • Emergency cleaning supplies")
    mint = "73b7aa"
    navy = "173754"
    lemon = "f9ba35"
    coral = "da5841"
    # An open caddy with a raised carry handle behind the front row.
    box("Caddy base", (0, 0, 0.012), (0.429, 0.292, 0.024), pine, 0.007)
    for s in (-1, 1):
        box("Caddy end", (s * 0.208, 0, 0.061), (0.012, 0.29, 0.104), mint, 0.003)
        box("Caddy side", (0, s * 0.14, 0.056), (0.409, 0.012, 0.094), mint, 0.003)
        box("Reinforced lip", (0, s * 0.14, 0.103), (0.427, 0.017, 0.014), pine, 0.004)
        box(
            "Handle post", (s * 0.198, -0.007, 0.159), (0.014, 0.021, 0.27), pine, 0.006
        )
    rod("Caddy handle", (-0.197, -0.007, 0.287), (0.197, -0.007, 0.287), 0.011, pine)
    rod("Comfort grip", (-0.079, -0.007, 0.287), (0.079, -0.007, 0.287), 0.018, mint)
    box("Inventory label", (0, -0.147, 0.057), (0.264, 0.003, 0.055), cream, 0.001)
    label("AFTER BREAKFAST", (0, -0.149, 0.057), 0.023, pine)

    def spray(x, tint, trigger, title, direction):
        y = 0.067
        turn(
            "Cleaner",
            (x, y, 0.024),
            [
                (0, 0.046),
                (0.008, 0.052),
                (0.135, 0.052),
                (0.16, 0.044),
                (0.192, 0.026),
                (0.213, 0.018),
                (0.238, 0.018),
            ],
            tint,
            24,
        )
        disc("Cleaner band", (x, y, 0.153), 0.0526, 0.055, cream)
        label(title, (x, y - 0.053, 0.151), 0.019, navy)
        disc("Sprayer collar", (x, y, 0.255), 0.023, 0.028, trigger)
        box(
            "Pump head",
            (x + 0.013 * direction, y, 0.283),
            (0.1, 0.043, 0.041),
            white,
            0.012,
        )
        box(
            "Spray nozzle",
            (x + 0.068 * direction, y, 0.281),
            (0.023, 0.034, 0.032),
            trigger,
            0.005,
        )
        box(
            "Trigger",
            (x + 0.039 * direction, y, 0.235),
            (0.013, 0.022, 0.064),
            trigger,
            0.004,
        ).rotation_euler.y = -0.35 * direction
        box(
            "Trigger tip",
            (x + 0.055 * direction, y, 0.207),
            (0.02, 0.022, 0.011),
            trigger,
            0.003,
        )

    spray(-0.125, "7bc9e6", navy, "GLASS", -1)
    spray(0.116, "f8b641", coral, "CITRUS", 1)
    # Angled cap, moulded shoulders and wrap graphics on the disinfectant.
    turn(
        "Disinfectant",
        (0, 0.072, 0.024),
        [
            (0, 0.048),
            (0.008, 0.054),
            (0.157, 0.054),
            (0.18, 0.049),
            (0.21, 0.026),
            (0.238, 0.019),
        ],
        white,
        24,
    )
    disc("Safety cap", (0, 0.072, 0.262), 0.023, 0.032, coral)
    disc("Disinfectant label", (0, 0.072, 0.162), 0.055, 0.063, navy)
    label("99.9%", (0, 0.016, 0.161), 0.023, white)
    for x, color, title in [(-0.15, navy, "FOAM"), (-0.051, coral, "SCRUB")]:
        disc("Scouring powder", (x, -0.073, 0.117), 0.044, 0.186, porcelain, 24, 0.002)
        disc("Powder label", (x, -0.073, 0.146), 0.0445, 0.073, color)
        label(title, (x, -0.118, 0.146), 0.016, white)
        disc("Shaker lid", (x, -0.073, 0.213), 0.045, 0.012, color)
        for k in range(6):
            disc(
                "Shaker hole",
                (
                    x + 0.018 * cos(k * tau / 6),
                    -0.073 + 0.018 * sin(k * tau / 6),
                    0.2195,
                ),
                0.003,
                0.001,
                black,
                8,
            )
    for i, c in enumerate([mint, lemon, coral]):
        towel = box(
            "Folded cleaning cloth",
            (0.098, -0.076, 0.058 + i * 0.048),
            (0.177, 0.098, 0.052),
            c,
            0.013,
            finish="linen",
        )
        towel.rotation_euler.z = 0.055 * cos(i * 4)
    box(
        "Scrub sponge",
        (0.096, -0.073, 0.204),
        (0.153, 0.086, 0.044),
        lemon,
        0.01,
        finish="linen",
    )
    box(
        "Scouring pad",
        (0.096, -0.073, 0.23),
        (0.154, 0.087, 0.012),
        pine,
        0.004,
        finish="linen",
    )
    place(kit, (1.968, 1.446, 0.9), -0.04)


golden_egg()
portrait()
blue_chair()
cookbook()
cleaning_kit()
