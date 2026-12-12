"""Cottage exterior in the interior's coordinate system (+Y towards the garden)."""

from math import cos, pi, sin
from random import Random

import bpy
from mathutils import Vector


class Joinery:
    """Batch repeated pieces such as roof tiles into one editable mesh per assembly."""

    def __init__(self, palette):
        self.palette = palette
        self.points, self.faces, self.colors = [], [], []

    def solid(self, lower, upper, color):
        """Connect two counterclockwise profiles, viewed from the upper end."""
        start, n = len(self.points), len(lower)
        self.points.extend(lower)
        self.points.extend(upper)
        a = list(range(start, start + n))
        b = list(range(start + n, start + 2 * n))
        self.faces.extend([a[::-1], b])
        for i in range(n):
            self.faces.append([a[i - 1], a[i], b[i], b[i - 1]])
        self.colors.extend([color] * (n + 2))

    def panel(self, outline, y, depth, color):
        self.solid(
            *[[(x, v, z) for x, z in outline] for v in (y + depth / 2, y - depth / 2)], color
        )

    def box(self, center, size, color):
        x, y, z = center
        w, d, h = (s / 2 for s in size)
        self.panel(
            [(x - w, z - h), (x + w, z - h), (x + w, z + h), (x - w, z + h)], y, 2 * d, color
        )

    def beam(self, a, b, width, depth, color):
        # Rectangular section, with the broad face parallel to the gable.
        x, z = a[0] - b[0], a[2] - b[2]
        normal = Vector((-z, 0, x)).normalized() * width / 2

        def ring(p):
            return [
                Vector(p) + normal * i + Vector((0, j * depth / 2, 0))
                for i, j in ((1, 1), (-1, 1), (-1, -1), (1, -1))
            ]

        self.solid(ring(a), ring(b), color)

    def round(self, center, size, color, axis="Z", sides=12):
        x, y, z = center
        w, d, h = (s / 2 for s in size)
        angles = [i * 2 * pi / sides for i in range(sides)]
        if axis == "Z":
            self.solid(
                *[[(x + w * cos(a), y + d * sin(a), v) for a in angles] for v in (z - h, z + h)],
                color
            )
        else:
            self.panel([(x + w * cos(a), z + h * sin(a)) for a in angles], y, 2 * d, color)

    def finish(self, name, collection, bevel=0.006):
        mesh = bpy.data.meshes.new(name)
        mesh.from_pydata(self.points, [], self.faces)
        mesh.update()
        slots = {}
        for color in dict.fromkeys(self.colors):
            slots[color] = len(mesh.materials)
            mesh.materials.append(self.palette[color])
        mesh.polygons.foreach_set("material_index", [slots[c] for c in self.colors])
        obj = bpy.data.objects.new(name, mesh)
        collection.objects.link(obj)
        if bevel:
            mod = obj.modifiers.new("Edge highlights", "BEVEL")
            mod.width = bevel
            mod.segments = 1
            obj.modifiers.new("Face normals", "WEIGHTED_NORMAL")
        self.points.clear()
        self.faces.clear()
        self.colors.clear()


def build_exterior(palette, material, exterior, roof):
    for key, color in {
        "oak beam": "67402d",
        "oiled oak": "935833",
        "eaves": "492d26",
        "roof tile": "b65339",
        "burnt tile": "a84732",
        "sunlit tile": "c66241",
        "ridge": "d1724a",
        "shutter": "306453",
        "shutter rail": "46836a",
        "deep green": "204c42",
        "brick": "a05c46",
        "red brick": "b7694c",
        "mortar": "ceab87",
        "granite": "86776a",
        "golden cheese": "ffbb32",
        "toast": "f6ce83",
        "geranium": "df4733",
        "honey": "ffc455",
    }.items():
        palette[key] = material(key, color)
    j = Joinery(palette)
    rng = Random(17)

    # Both roofs have overlapping courses, staggered joints, verge boards and ridge caps.
    def tiled_roof(label, center, ridge, span, pitch, front, rear, rows, tiles):
        length = rear - front
        y = (front + rear) / 2
        low = ridge - span * pitch
        for side in (-1, 1):
            edge = center + side * span
            j.beam((center, y, ridge), (edge, y, low), 0.115, length, "eaves")
            j.box((edge, y, low), (0.118, length + 0.015, 0.155), "oak beam")
            for end in (front, rear):
                j.beam(
                    (center, end, ridge + 0.022), (edge, end, low + 0.022), 0.18, 0.102, "oak beam"
                )
                j.beam(
                    (center, end, ridge + 0.075),
                    (edge, end, low + 0.075),
                    0.045,
                    0.122,
                    "oiled oak",
                )
            for row in range(rows):
                inner = row * span / rows
                outer = (row + 1) * span / rows + 0.034
                x0, x1 = center + side * inner, center + side * outer
                z0, z1 = ridge - inner * pitch + 0.074, ridge - outer * pitch + 0.12
                for k in range(tiles + row % 2):
                    start = max(0, k - 0.5 * (row % 2)) * length / tiles
                    end = min(tiles, k + 1 - 0.5 * (row % 2)) * length / tiles
                    tile = rng.choice(
                        ("roof tile", "roof tile", "roof tile", "burnt tile", "sunlit tile")
                    )
                    j.beam(
                        (x0, front + (start + end) / 2, z0),
                        (x1, front + (start + end) / 2, z1),
                        0.064,
                        end - start - 0.004,
                        tile,
                    )
        for i in range(tiles):
            j.round(
                (center, front + (i + 0.5) * length / tiles, ridge + 0.102),
                (0.27, length / tiles - 0.003, 0.234),
                "ridge",
                "Y",
            )
        j.finish(label, roof, 0.005)

    tiled_roof("Main roof • clay pantiles", 2.5, 4.98, 2.935, 0.80, -4.22, 5.92, 11, 22)
    tiled_roof("Porch • tiled canopy", 2.94, 3.13, 1.16, 0.70, -5.52, -3.87, 5, 5)
    j.panel(
        [(-0.07, 2.84), (5.07, 2.84), (5.07, 2.92), (2.5, 4.98), (-0.07, 2.92)],
        0.85,
        9.44,
        "butter plaster",
    )
    for x in (-0.045, 5.045):
        j.box((x, 0.85, 2.775), (0.205, 9.5, 0.21), "oak beam")
        for i in range(16):
            j.box(
                (x + (-0.15 if x < 0 else 0.15), -3.67 + i * 0.60, 2.637),
                (0.37, 0.087, 0.105),
                "oiled oak",
            )
    for end, side in ((-3.87, -1), (5.57, 1)):
        y = end + side * 0.047
        j.box((2.5, y, 2.785), (5.23, 0.108, 0.21), "oak beam")
        for sign in (-1, 1):
            j.beam((2.5, y, 4.89), (2.5 + sign * 2.58, y, 2.82), 0.147, 0.11, "oak beam")
            j.beam(
                (2.5 + sign * 1.90, y, 2.86), (2.5 + sign * 0.60, y, 3.74), 0.104, 0.102, "oak beam"
            )
            j.box((2.5 + sign * 0.65, y, 3.38), (0.113, 0.10, 1.03), "oak beam")
        j.box((2.5, y, 4.57), (0.105, 0.097, 0.52), "oak beam")
        # Round attic light with stepped timber surround.
        for radius, offset, mat in (
            (0.505, 0.065, "oak beam"),
            (0.427, 0.092, "warm white"),
            (0.367, 0.111, "deep green"),
        ):
            j.round((2.5, end + side * offset, 3.89), (2 * radius, 0.044, 2 * radius), mat, "Y", 32)
        for w, h in ((0.042, 0.74), (0.74, 0.042)):
            j.box((2.5, end + side * 0.14, 3.89), (w, 0.036, h), "warm white")
    j.finish("Roof • framed gables and attic lights", roof)

    # The west stack is centered on the indoor hearth at y = -1.85.
    for i in range(9):
        z = -0.19 + (i + 0.5) * 0.255
        width = 0.71 if i < 6 else 0.71 - (i - 5) * 0.06
        depth = 1.57 if i < 6 else 1.57 - (i - 5) * 0.19
        for k in range(2):
            stone = ("granite", "slate", "hearthstone")[(i + k) % 3]
            j.box(
                (-0.06 - width / 2, -1.85 + (k - 0.5) * depth / 2, z),
                (width, depth / 2 - 0.006, 0.25),
                stone,
            )
    j.box((-0.316, -1.85, 1.86), (0.594, 1.05, 0.105), "limestone")
    j.box((-0.30, -1.85, 3.22), (0.468, 0.886, 2.65), "mortar")
    for i in range(20):
        count = 2 + i % 2
        for k in range(count):
            j.box(
                (-0.30, -2.302 + (k + 0.5) * 0.904 / count, 1.97 + 0.13 * i),
                (0.492, 0.904 / count - 0.009, 0.121),
                rng.choice(("red brick", "brick", "brick")),
            )
    for z, w, d, h, mat in (
        (3.06, 0.56, 0.984, 0.082, "iron"),
        (4.49, 0.57, 0.99, 0.095, "brick"),
        (4.6, 0.66, 1.08, 0.124, "limestone"),
        (4.69, 0.56, 1, 0.07, "brick"),
    ):
        j.box((-0.30, -1.85, z), (w, d, h), mat)
    for y in (-2.069, -1.631):
        for z, d, h, mat in (
            (4.9, 0.31, 0.38, "red brick"),
            (5.07, 0.39, 0.112, "brick"),
            (5.129, 0.29, 0.012, "charcoal"),
        ):
            j.round((-0.30, y, z), (d, d, h), mat)
    j.finish("Hearth • stone breast and twin chimney pots", exterior, 0.009)

    # Base course and corner posts. Leave both door thresholds clear.
    for x in (0, 5):
        for y in (-3.8, 5.5):
            j.box((x, y, 1.40), (0.205, 0.205, 2.81), "oak beam")
            j.box((x, y, 0.082), (0.265, 0.265, 0.54), "granite")
    for x0, x1, y in ((0, 2.25, -3.8), (3.63, 5, -3.8), (0, 5, 5.5)):
        j.box(((x0 + x1) / 2, y, -0.04), (x1 - x0, 0.20, 0.294), "slate")
    for y0, y1, x in ((-3.8, 3.17, 0), (4.35, 5.5, 0), (-3.8, 5.5, 5)):
        j.box((x, (y0 + y1) / 2, -0.04), (0.196, y1 - y0, 0.294), "slate")
    for x in (0.235, 4.765):
        j.box((x, -3.88, 1.39), (0.104, 0.096, 2.625), "oiled oak")
    j.box((5.08, 0.53, 1.40), (0.10, 0.145, 2.62), "oak beam")
    j.finish("Facade • oak posts and stone footings", exterior)

    # Sheltered approach, level with the interior. The landing is one step above grade.
    j.box((2.94, -4.62, -0.118), (2.28, 1.52, 0.144), "granite")
    for i in range(4):
        for k in range(3):
            j.box(
                (2.085 + 0.57 * i, -4.12 - 0.506 * k, -0.027),
                (0.565, 0.501, 0.054),
                ("limestone", "sandstone", "honey stone")[(i + k) % 3],
            )
    j.box((2.94, -5.586, -0.142), (1.76, 0.422, 0.096), "limestone")
    j.box((2.94, -3.821, -0.004), (1.26, 0.175, 0.022), "oak top")
    for x, sign in ((1.993, 1), (3.887, -1)):
        j.box((x, -5.201, 1.24), (0.141, 0.143, 2.31), "oak beam")
        j.box((x, -5.201, 0.167), (0.276, 0.278, 0.34), "hearthstone")
        j.box((x, -5.201, 0.356), (0.295, 0.296, 0.076), "limestone")
        for z in (0.424, 2.094, 2.191):
            j.box((x, -5.201, z), (0.191, 0.193, 0.061), "oiled oak")
        j.box((x, -4.566, 2.277), (0.16, 1.42, 0.144), "oak beam")
        j.beam((x, -5.201, 1.87), (x + 0.391 * sign, -5.201, 2.292), 0.086, 0.116, "oiled oak")
        j.beam((x, -5.33, 2.352), (2.94, -5.33, 3.044), 0.104, 0.105, "oak beam")
    j.box((2.94, -5.212, 2.31), (2.145, 0.186, 0.14), "oak beam")
    j.finish("Porch • flagged terrace and timber brackets", exterior)
    # A small toasted sandwich crest set into the open truss.
    for y, d, mat in ((-5.39, 0.619, "oak beam"), (-5.424, 0.553, "deep green")):
        j.round((2.94, y, 2.652), (d, 0.052, d), mat, "Y", 24)
    for x in (2.715, 3.165):
        j.round((x, -5.457, 2.652), (0.026, 0.02, 0.026), "brass", "Y")
    for offset, color in ((-0.056, "crust"), (0.050, "toast")):
        j.panel(
            [
                (2.762, 2.624 + offset),
                (3.116, 2.624 + offset),
                (3.127, 2.661 + offset),
                (2.958, 2.739 + offset),
                (2.755, 2.668 + offset),
            ],
            -5.466,
            0.036,
            color,
        )
    j.panel(
        [
            (2.77, 2.632),
            (2.828, 2.632),
            (2.852, 2.568),
            (2.884, 2.63),
            (2.97, 2.63),
            (2.992, 2.603),
            (3.023, 2.634),
            (3.102, 2.634),
            (3.102, 2.682),
            (2.77, 2.682),
        ],
        -5.481,
        0.019,
        "golden cheese",
    )
    j.finish("Porch • grilled cheese crest", exterior, 0.003)

    # Front door folded back against the outer wall, clear of the porch posts.
    j.box((4.228, -3.956, 1.086), (1.236, 0.063, 2.141), "shutter")
    for x in (3.685, 4.771):
        j.box((x, -3.994, 1.086), (0.139, 0.041, 2.132), "deep green")
    for z in (0.124, 0.91, 2.078):
        j.box((4.228, -3.994, z), (0.97, 0.042, 0.142), "deep green")
    for x in (3.993, 4.463):
        for z, h in ((0.518, 0.525), (1.486, 0.86)):
            j.box((x, -3.993, z), (0.409, 0.053, h), "shutter rail")
            j.box((x, -4.017, z), (0.349, 0.033, h - 0.072), "shutter")
    for z in (0.26, 1.04, 1.946):
        j.round((3.608, -3.931, z), (0.056, 0.056, 0.164), "brass")
    j.box((4.762, -4.026, 1.034), (0.095, 0.032, 0.264), "brass")
    j.round((4.762, -4.071, 1.056), (0.093, 0.103, 0.093), "brass", "Y")
    j.box((4.228, -4.026, 0.912), (0.351, 0.029, 0.102), "brass")
    j.box((4.228, -4.045, 0.914), (0.285, 0.022, 0.048), "eaves")
    j.finish("Porch • open panel door and letter slot", exterior, 0.004)

    # Pair the back lamp with a glazed coach lantern on the street side.
    j.box((2.03, -3.914, 1.75), (0.114, 0.09, 0.28), "iron")
    j.box((2.03, -4.048, 1.88), (0.035, 0.28, 0.041), "iron")
    j.round((2.03, -4.165, 1.692), (0.158, 0.158, 0.246), "honey", "Z", 8)
    for z, d in ((1.56, 0.212), (1.816, 0.252), (1.851, 0.171), (1.886, 0.072)):
        j.round((2.03, -4.165, z), (d, d, 0.041), "deep green", "Z", 8)
    for sign in (-1, 1):
        j.box((2.03 + sign * 0.064, -4.21, 1.69), (0.014, 0.018, 0.252), "deep green")
    j.finish("Porch • coach lantern", exterior, 0.002)

    # Shutters and cross rails on the windows. Leave the kitchen's long sightlines open.
    for x in (0.441, 1.807):
        j.box((x, -3.924, 1.569), (0.252, 0.07, 1.315), "deep green")
        for k in range(10):
            j.box((x, -3.961, 1.02 + 0.121 * k), (0.206, 0.046, 0.092), "shutter rail")
    j.box((1.124, -3.842, 1.588), (1.055, 0.06, 0.046), "warm white")
    j.box((2.875, 5.54, 1.787), (3.39, 0.064, 0.05), "warm white")
    for y, w, z in ((-1.965, 2.03, 1.62), (3.13, 3.56, 1.79)):
        j.box((5.04, y, z), (0.064, w, 0.05), "warm white")
    for y in (-3.218, -0.712):
        j.box((5.118, y, 1.61), (0.076, 0.351, 1.337), "deep green")
        for k in range(10):
            j.box((5.16, y, 1.05 + 0.125 * k), (0.045, 0.296, 0.095), "shutter rail")
    j.finish("Windows • louvers and sash rails", exterior, 0.004)

    # Local x runs along the sill and positive y points outside.
    def flowers(name, origin, tangent, outward, count):
        def point(x, y, z):
            return (
                origin[0] + x * tangent[0] + y * outward[0],
                origin[1] + x * tangent[1] + y * outward[1],
                origin[2] + z,
            )

        def plank(x, y, z, w, d, h, color):
            j.box(point(x, y, z), (w, d, h) if tangent[0] else (d, w, h), color)

        w = count * 0.165
        plank(0, 0.193, 0, w, 0.29, 0.211, "oiled oak")
        plank(0, 0.193, 0.086, w + 0.056, 0.335, 0.056, "oak beam")
        plank(0, 0.196, 0.12, w - 0.05, 0.247, 0.017, "firebrick")
        for sign in (-1, 1):
            plank(w * 0.35 * sign, 0.15, -0.138, 0.068, 0.278, 0.074, "iron")
        j.finish(name + " • planter", exterior, 0.005)
        for i in range(count):
            x = (i - (count - 1) / 2) * 0.165
            for k in range(4):
                a = k * pi / 2 + rng.random()
                base = Vector(point(x, 0.202, 0.115))
                tip = Vector(
                    point(x + 0.134 * cos(a), 0.20 + 0.134 * sin(a), rng.uniform(0.218, 0.356))
                )
                mid = base.lerp(tip, 0.58)
                axis = (tip - base).normalized()
                u = axis.cross(Vector((0, 0, 1))).normalized() * 0.059
                v = axis.cross(u) * 0.55
                j.solid(
                    [base + d * 0.16 for d in (u, v, -u, -v)],
                    [mid + d for d in (u, v, -u, -v)],
                    "forest",
                )
                j.solid(
                    [mid + d for d in (u, v, -u, -v)],
                    [tip + d * 0.08 for d in (u, v, -u, -v)],
                    rng.choice(("leaf", "sage", "shutter rail")),
                )
            h = rng.uniform(0.30, 0.425)
            j.round(
                point(x, 0.20, 0.12 + (h - 0.12) / 2), (0.013, 0.013, h - 0.12), "forest", "Z", 5
            )
            color = rng.choice(("geranium", "geranium", "warm white", "honey"))
            for k in range(5):
                a = k * 2 * pi / 5
                j.round(
                    point(x + 0.042 * cos(a), 0.20 + 0.018 * sin(a), h + 0.038 * sin(a)),
                    (0.073, 0.077, 0.069),
                    color,
                    "Z",
                    6,
                )
            j.round(point(x, 0.242, h), (0.055, 0.05, 0.044), "gold", "Z", 6)
        j.finish(name + " • herbs and flowers", exterior)

    flowers("Street window", (1.124, -3.87, 0.766), (1, 0), (0, -1), 7)
    flowers("Side window", (5.07, -1.965, 0.80), (0, 1), (1, 0), 11)
    for x in (1.96, 3.785):
        flowers("Kitchen window", (x, 5.57, 0.89), (1, 0), (0, 1), 9)

    # Firewood tucked up against the blind wall between the chimney and garden door.
    for x in (-0.18, -0.585):
        j.box((x, 0.529, -0.052), (0.107, 2.16, 0.14), "oak beam")
    for y in (-0.517, 1.575):
        j.box((-0.369, y, 0.405), (0.6, 0.079, 1.108), "oiled oak")
    j.box((-0.386, 0.529, 0.988), (0.712, 2.28, 0.092), "oak beam")
    for row in range(5):
        for k in range(10 - row % 2):
            y = -0.36 + 0.193 * k + 0.096 * (row % 2)
            z = 0.113 + 0.17 * row
            x = -0.628 + rng.uniform(-0.055, 0.028)
            for center, d, r, mat in (
                ((x - 0.083) / 2, -x - 0.083, 0.096, "oak beam"),
                (x - 0.004, 0.018, 0.077, "end grain"),
                (x - 0.016, 0.009, 0.034, "timber"),
            ):
                angles = [i * pi / 5 for i in range(10)]
                j.solid(
                    *[
                        [(v, y + r * cos(a), z + r * sin(a)) for a in angles]
                        for v in (center - d / 2, center + d / 2)
                    ],
                    mat
                )
    j.finish("Hearth • firewood rack", exterior, 0.003)
