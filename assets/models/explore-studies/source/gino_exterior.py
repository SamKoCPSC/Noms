"""A small riverside television studio, built around the open Studio 8 set."""

from math import cos, pi, sin, tau

from studio import ball, box, disc, group, mat, profile, rod, text, tube, turn

mint, jade, pine = "8ed7bd", "2d998c", "155457"
navy, cream, gold = "183444", "fff1cd", "f7bd52"
coral, copper = "c74240", "a45c38"
opal = mat("ffeabb", glow=1.8)
chrome = mat("d2dbd3", metal=0.68, rough=0.22)
glass = mat("356476", rough=0.21, metal=0.25)


def rounded(name, pos, w, d, h, r, shade, upright=False):
    """A rolled corner on the horizontal cornices or on a vertical sign face."""
    corners = []
    for k, (sx, sy) in enumerate([(1, 1), (-1, 1), (-1, -1), (1, -1)]):
        for i in range(6):
            a = (k + i / 5) * pi / 2
            corners.append(
                (sx * (w / 2 - r) + r * cos(a), sy * (d / 2 - r) + r * sin(a))
            )
    rings = tuple(tuple((x, y, z) for x, y in corners) for z in (-h / 2, h / 2))
    face = profile(name, pos, rings, shade, smooth=True)
    if upright:
        face.rotation_euler.x = pi / 2
    return face


def sign(body, pos, size, color):
    letters = text(body, pos, size, color)
    letters.data.extrude = 0.015
    letters.data.bevel_depth = 0.003
    letters.data.bevel_resolution = 1
    letters.data.resolution_u = 5


group("Exterior • Streamline stucco")
# Cover the set walls in thin skins. Keep x=-1.38 to x=.22 open up to the
# original lintel at 2.36 m and leave the studio floor flush with the street.
for x, w in [(-2.94, 3.12), (2.36, 4.28)]:
    box("Front wall", (x, -3.55, 1.57), (w, 0.10, 3.14), mint)
    for z, h, c in [(0.12, 0.24, pine), (0.452, 0.424, jade), (0.675, 0.048, cream)]:
        box("Dado", (x, -3.616, z), (w, 0.068, h), c, 0.006)
    for i in range(1, int(w / 0.14)):
        box(
            "Reed",
            (x - w / 2 + i * 0.14, -3.657, 0.446),
            (0.017, 0.026, 0.371),
            mint,
            0,
        )
box("Flush threshold", (-0.58, -3.675, -0.02), (1.6, 0.35, 0.04), pine, 0)
box("Entrance lintel", (-0.58, -3.55, 2.75), (1.60, 0.10, 0.78), jade)
for side in [-1, 1]:
    box("Return", (side * 4.45, 0, 1.57), (0.1, 7.0, 3.14), mint)
box("Rear stucco", (0, 3.55, 1.57), (9, 0.1, 3.14), mint)
for z, h, c in [(0.12, 0.24, pine), (0.45, 0.42, jade), (0.68, 0.052, cream)]:
    for side in [-1, 1]:
        box("Base", (4.53 * side, 0, z), (0.06, 7.24, h), c)
    box("Base", (0, 3.63, z), (9.12, 0.06, h), c)
for side in [-1, 1]:
    for y in [-3.56, 3.56]:
        disc("Corner pier", (4.45 * side, y, 1.59), 0.155, 3.18, cream)
        for z, h, c in [(0.155, 0.31, pine), (0.34, 0.062, gold), (2.945, 0.062, jade)]:
            disc("Pier trim", (4.45 * side, y, z), 0.166, h, c)

# The sealed soundstage gets dark mirrored panels rather than clear windows
# looking into the back of the kitchen scenery.
group("Exterior • Street and side glazing")


def bay(x, y, w, count, angle=0):
    def pane(name, u, z, width, h, depth, t, c):
        box(
            name,
            (
                x + u * cos(angle) + depth * sin(angle),
                y + u * sin(angle) - depth * cos(angle),
                z,
            ),
            (width, t, h),
            c,
            0.006,
            angle,
        )

    pane("Outer reveal", 0, 1.72, w, 1.86, 0.042, 0.094, cream)
    pane("Marine enamel", 0, 1.72, w - 0.124, 1.74, 0.098, 0.048, pine)
    pane("Glass", 0, 1.72, w - 0.19, 1.64, 0.13, 0.036, glass)
    for i in range(count):
        step = (w - 0.188) / count
        u = step * (i + 0.5 - count / 2)
        pane("Sky reflection", u, 2.348, step - 0.025, 0.343, 0.151, 0.008, "72a7af")
        pane("Reflected skyline", u, 1.085, step - 0.015, 0.33, 0.151, 0.008, "2c515e")
        for offset, size in [(-0.20, 0.049), (-0.09, 0.018)]:
            pane("Glint", u + offset * step, 1.701, size, 0.647, 0.154, 0.006, "508393")
        if i:
            pane("Mullion", u - step / 2, 1.72, 0.039, 1.674, 0.163, 0.042, cream)
    pane("Transom", 0, 2.15, w - 0.146, 0.045, 0.17, 0.052, cream)
    pane("Window ledge", 0, 0.806, w + 0.12, 0.1, 0.122, 0.276, pine)
    pane("Sill line", 0, 0.871, w + 0.14, 0.038, 0.122, 0.29, cream)


bay(-2.891, -3.60, 2.247, 3)
bay(2.302, -3.60, 3.297, 4)
for x in [-2.34, 2.34]:
    bay(x, 3.6, 3.28, 4, pi)
for s in [-1, 1]:
    for y in [-1.94, 1.94]:
        bay(s * 4.5, y, 2.26, 3, s * pi / 2)
    for m in [-1, 1]:
        box("Rib", (s * 4.58, 0.566 * m, 1.823), (0.155, 0.127, 2.28), cream)
    rod("Medallion", (s * 4.50, 0, 1.895), (s * 4.607, 0, 1.895), 0.437, pine, 32)
    rod("Medallion trim", (s * 4.608, 0, 1.895), (s * 4.623, 0, 1.895), 0.392, gold, 32)
    rod("Medallion face", (s * 4.623, 0, 1.895), (s * 4.631, 0, 1.895), 0.358, pine, 32)
    text("8", (s * 4.638, 0, 1.9), 0.673, cream, s * pi / 2)
    for y in [-3.084, 3.084]:
        rod("Rainwater pipe", (4.577 * s, y, 0.077), (4.577 * s, y, 3.116), 0.043, pine)
        for z in [0.87, 2.65]:
            disc("Clip", (4.577 * s, y, z), 0.055, 0.06, gold, 12)
for i in range(9):
    box(
        "Rear ventilation slat",
        (0, 3.64, 1.56 + 0.075 * i),
        (0.679, 0.132, 0.043),
        jade,
    )

group("Exterior • Marquee")
for z, w, d, h, r, c in [
    (3.14, 9.34, 7.56, 0.071, 0.3, pine),
    (3.192, 9.5, 7.72, 0.088, 0.37, gold),
    (3.346, 9.4, 7.63, 0.224, 0.32, cream),
    (3.484, 9.5, 7.72, 0.056, 0.36, jade),
]:
    rounded("Cornice", (0, 0, z), w, d, h, r, c)
for x in [-1.501, 0.341]:
    box("Portal", (x, -3.69, 1.25), (0.242, 0.18, 2.50), pine)
    box("Jamb", (x, -3.794, 1.244), (0.136, 0.05, 2.488), cream)
    box("Gilt fillet", (x, -3.83, 1.25), (0.036, 0.033, 2.50), gold)
    box("Kick plate", (x, -3.797, 0.15), (0.222, 0.067, 0.3), jade)
for z, w, d, h, c in [
    (2.451, 2.52, 0.55, 0.128, pine),
    (2.541, 2.65, 0.59, 0.062, cream),
]:
    rounded("Door hood", (-0.58, -3.654, z), w, d, h, 0.22, c)
rounded("Pilot bezel", (-0.58, -3.664, 2.788), 1.36, 0.397, 0.149, 0.174, pine, True)
rounded(
    "Pilot light",
    (-0.58, -3.754, 2.788),
    1.263,
    0.312,
    0.049,
    0.149,
    mat("e82a29", glow=0.64),
    True,
)
sign("ON AIR", (-0.58, -3.801, 2.782), 0.25, opal)
for x in [-1.47, 0.31]:
    ball("Portal globe", (x, -3.745, 2.784), (0.117, 0.117, 0.117), opal)
    disc("Socket", (x, -3.745, 2.65), 0.078, 0.103, pine)

for z, w, h, c in [
    (4.069, 3.42, 1.146, jade),
    (4.569, 2.79, 0.554, jade),
    (4.819, 1.652, 0.313, mint),
    (5.005, 0.76, 0.124, gold),
]:
    rounded("Stepped crown", (-0.58, -3.225, z), w, 0.776, h, 0.111, c)
for s in [-1, 1]:
    for i in range(3):
        w = 1.03 - i * 0.184
        rounded(
            "Speed line",
            (-0.58 + s * (2.195 + w / 2), -3.674, 3.859 + i * 0.204),
            w,
            0.118,
            0.085,
            0.052,
            gold,
        )
rounded("Marquee", (-0.58, -3.678, 4.094), 4.88, 1.171, 0.218, 0.364, pine, True)
rounded("Gold outline", (-0.58, -3.797, 4.094), 4.765, 1.051, 0.048, 0.308, gold, True)
rounded("Red enamel", (-0.58, -3.834, 4.094), 4.641, 0.943, 0.049, 0.265, coral, True)
sign("Ham & Cheese", (-0.58, -3.885, 4.114), 0.68, mat("fff2d0", glow=0.32))
for i in range(18):
    for z in [3.569, 4.619]:
        rod(
            "Lamp",
            (-0.58 + (i - 8.5) * 0.23, -3.817, z),
            (-0.58 + (i - 8.5) * 0.23, -3.857, z),
            0.03,
            opal,
            10,
        )

group("Exterior • Roof plant")
rounded("Zinc membrane", (0, 0, 3.541), 9.24, 7.43, 0.065, 0.256, "45636a")
for i in range(19):
    box(
        "Standing seam",
        (-4.14 + i * 0.46, 0, 3.584),
        (0.022, 7.242, 0.028),
        "617d7b",
        0,
    )
for cx in [1.6, 3.06]:
    for z, w, d, h, c in [
        (3.642, 1.36, 1.63, 0.131, pine),
        (3.803, 1.27, 1.52, 0.215, jade),
        (3.95, 1.361, 1.617, 0.084, cream),
    ]:
        rounded("Roof vent", (cx, 1.82, z), w, d, h, 0.088, c)
    disc("Extractor", (cx, 1.82, 4), 0.45, 0.028, navy)
    for i in range(-5, 6):
        box(
            "Grille",
            (cx + 0.073 * i, 1.82, 4.023),
            (0.026, 2 * (0.45**2 - (i * 0.073) ** 2) ** 0.5, 0.026),
            chrome,
            0,
        )
turn(
    "Mast footing",
    (-2.82, 1.27, 3.575),
    [(0, 0.353), (0.113, 0.35), (0.26, 0.202), (0.381, 0.167)],
    jade,
    16,
)
rod("Broadcast mast", (-2.82, 1.27, 3.92), (-2.82, 1.27, 5.62), 0.042, pine, 12)
for i in range(4):
    w = 0.722 - 0.097 * i
    rod(
        "Aerial",
        (-2.82 - w, 1.27, 4.694 + 0.25 * i),
        (-2.82 + w, 1.27, 4.694 + 0.25 * i),
        0.026,
        chrome,
        10,
    )
    disc("Insulator", (-2.82, 1.27, 4.694 + 0.25 * i), 0.066, 0.092, gold, 12)
ball("Beacon", (-2.82, 1.27, 5.663), (0.084, 0.084, 0.082), coral)

group("Exterior • Parked bicycle")


def cycle(x, z, offset=0):
    return (x, -4.211 + offset, z)


for x in [1.48, 2.59]:
    for radius, thick, c in [
        (0.337, 0.026, navy),
        (0.317, 0.016, cream),
        (0.297, 0.009, chrome),
    ]:
        tube(
            "Wheel",
            [
                cycle(
                    x + radius * cos(a * tau / 32), 0.363 + radius * sin(a * tau / 32)
                )
                for a in range(33)
            ],
            thick,
            c,
        )
    for i in range(6):
        a = i * pi / 6
        rod(
            "Spoke",
            cycle(x - 0.3 * cos(a), 0.363 - 0.3 * sin(a)),
            cycle(x + 0.3 * cos(a), 0.363 + 0.3 * sin(a)),
            0.004,
            chrome,
            6,
        )
    rod("Hub", cycle(x, 0.363, -0.061), cycle(x, 0.363, 0.061), 0.033, chrome, 12)
for a, b in [
    ((1.48, 0.363), (1.937, 0.302)),
    ((1.48, 0.363), (1.828, 0.743)),
    ((1.937, 0.302), (1.798, 0.843)),
    ((1.937, 0.302), (2.408, 0.711)),
    ((1.828, 0.743), (2.366, 0.863)),
    ((2.59, 0.363), (2.361, 0.896)),
]:
    rod("Frame", cycle(*a), cycle(*b), 0.023, coral, 10)
rod("Seatpost", cycle(1.79, 0.819), cycle(1.769, 0.936), 0.016, chrome)
ball("Saddle", cycle(1.791, 0.95), (0.139, 0.083, 0.038), "68362b")
tube(
    "Handlebar",
    [cycle(2.34, 0.87), cycle(2.319, 1.038), cycle(2.411, 1.054)],
    0.015,
    chrome,
)
rod("Bar", cycle(2.411, 1.054, -0.236), cycle(2.411, 1.054, 0.236), 0.012, chrome)
for s in [-1, 1]:
    rod(
        "Grip",
        cycle(2.411, 1.054, s * 0.19),
        cycle(2.31, 1.07, s * 0.219),
        0.023,
        "63362b",
    )
    rod(
        "Crank",
        cycle(1.937, 0.302, s * 0.071),
        cycle(1.937 + 0.105 * s, 0.302 - 0.133 * s, s * 0.071),
        0.012,
        chrome,
    )
    box(
        "Pedal",
        cycle(1.937 + 0.105 * s, 0.302 - 0.133 * s, s * 0.124),
        (0.087, 0.135, 0.027),
        navy,
    )
rod("Chainring", cycle(1.937, 0.302, -0.084), cycle(1.937, 0.302, 0.078), 0.082, pine)
rod("Stand", cycle(1.758, 0.32), cycle(1.69, 0, 0.213), 0.012, navy)
for z in [0.229, 0.395]:
    rod(
        "Chain",
        cycle(1.48, 0.363 + (z - 0.302) * 0.26, -0.063),
        cycle(1.937, z, -0.063),
        0.007,
        navy,
        8,
    )
box("Market basket", cycle(2.65, 0.898), (0.297, 0.336, 0.206), "c88b45", 0.044)
for i in range(4):
    box("Basket weave", cycle(2.65, 0.839 + i * 0.05), (0.307, 0.348, 0.015), "f7bf66")

group("Exterior • Window garden")
for x, w in [(-2.935, 2.09), (3.64, 0.684)]:
    for z, h, d, c in [
        (0.114, 0.228, 0.345, pine),
        (0.34, 0.32, 0.42, copper),
        (0.502, 0.085, 0.493, "de8252"),
        (0.551, 0.017, 0.39, "684435"),
    ]:
        rounded("Trough", (x, -4.057, z), w, d, h, 0.081, c)
    for i in range(int(w / 0.17)):
        u = x - w * 0.5 + 0.15 + 0.165 * i
        for j in range(3):
            a = i * 2.8 + j * 2.09
            leaf = turn(
                "Leaf",
                (u, -4.057, 0.54),
                [(0, 0.014), (0.172, 0.068), (0.291, 0.004)],
                ["417450", "779739", "66954d"][j],
                7,
            )
            leaf.rotation_euler = (0.734, 0, a)
        top = (u, -4.048 + 0.078 * sin(i * 5), 0.809 + 0.058 * sin(i * 3.67))
        rod("Stem", (u, -4.057, 0.543), top, 0.007, pine, 6)
        turn(
            "Bloom",
            top,
            [(-0.045, 0.026), (0.008, 0.072), (0.062, 0.04)],
            [coral, cream, gold][i % 3],
            8,
        )
