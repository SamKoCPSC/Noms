"""Fit the Test Kitchen work surfaces to the standing Explore camera (room metres)."""
import hashlib
from pathlib import Path

FLOOR = 0.0405  # top of the checker tiles
WORKTOP = FLOOR + 0.91
SEAT = FLOOR + 0.65
ISLAND_TOP, WALL_TOP, STOOL_TOP = 1.53, 1.47, 1.02  # assembled source elevations
ISLAND_PROPS = ('Croissant', 'Cookie', 'Burger', 'Fries', 'Soda', 'Laptop', 'Recipe book')
WALL_PROPS = ('Backsplash', 'Blender', 'Bread', 'Chef knife', 'Counter herb plant', 'Espresso',
              'Mixer', 'Onion', 'Pot', 'Prep', 'Sourdough', 'Toaster oven', 'Wok')


def worktop_revision():
    return hashlib.sha256(Path(__file__).read_bytes()).hexdigest()


def fit_worktops(collection):
    from mathutils import Matrix, Vector
    from glass import label

    def fit_height(obj, low, high, new_low, new_high):
        # Apply in room space, including on the angled stool legs. A nonuniform
        # object scale silently loses the shear on a rotated mesh in Blender.
        factor = (new_high - new_low) / (high - low)
        offset = new_low - factor * low
        if obj.type == 'CURVE' or 'control knob' in label(obj.name) or 'handle' in label(obj.name):
            # Keep brass pulls round and at the matching height on each drawer.
            z = sum((obj.matrix_world @ Vector(v)).z for v in obj.bound_box) / 8
            obj.location.z += offset + (factor - 1) * z
            return
        world = Matrix.Translation((0, 0, offset)) @ Matrix.Diagonal((1, 1, factor, 1))
        if obj.data.users > 1:
            obj.data = obj.data.copy()
        frame = obj.matrix_world
        obj.data.transform(frame.inverted() @ world @ frame)
        obj.data.update()

    for obj in collection.objects:
        name = label(obj.name)
        if name.startswith('Island · thick cream quartz'):
            fit_height(obj, 1.35, ISLAND_TOP, WORKTOP - .055, WORKTOP)
        elif name.startswith('Island ·'):
            fit_height(obj, FLOOR, 1.35, FLOOR, WORKTOP - .055)
        elif name.startswith('Continuous '):
            fit_height(obj, 1.32, WALL_TOP, WORKTOP - .055, WORKTOP)
        elif name.startswith(('Back corner cabinet', 'Blender cabinet', 'Corner join',
                              'Left oven cabinet', 'Mixer cabinet')):
            fit_height(obj, FLOOR, 1.32, FLOOR, WORKTOP - .055)
        elif name.startswith('Stool ·'):
            fit_height(obj, FLOOR, STOOL_TOP, FLOOR, SEAT)
        elif name.startswith(('Range · burner', 'Range · cooktop')) or name.startswith(WALL_PROPS):
            obj.location.z += WORKTOP - WALL_TOP
        elif name.startswith('Range ·'):
            fit_height(obj, FLOOR, 1.40, FLOOR, WORKTOP - .07)
        elif name.startswith(ISLAND_PROPS):
            obj.location.z += WORKTOP - ISLAND_TOP
