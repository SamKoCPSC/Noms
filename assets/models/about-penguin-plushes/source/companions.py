"""Get editable Penguini roots for an assembled Blender room."""
import json
import math
from pathlib import Path

import bpy

LIBRARY = Path(__file__).resolve().parent.parent


def room_companions(scene, model):
    # In a master with authored companions, their positions (or removal) belong
    # to the artist. Older rooms get the shared plush at their tour placements.
    if 'penguin_plushes_added' in scene:
        return [obj for obj in scene.objects if obj.get('variant') == 'penguini']

    placements = json.loads((LIBRARY / 'placements.json').read_text())['models']
    row = next(entry for entry in placements if entry['model'] == model)
    roots = []
    for placement in row['plushes']:
        with bpy.data.libraries.load(str(LIBRARY / 'models/penguini-plush.blend'), link=False) as (src, dst):
            dst.objects = src.objects
        root = next(obj for obj in dst.objects if obj and obj.get('variant') == placement['variant'])
        parts = {root, *root.children_recursive}
        for obj in dst.objects:
            if obj in parts:
                scene.collection.objects.link(obj)
            elif obj:
                bpy.data.objects.remove(obj, do_unlink=True)
        x, y, z = placement['position']
        root.location = (x, -z, y)
        root.scale = (placement['height'],) * 3
        root.rotation_euler.z = math.radians(placement['yaw_degrees'])
        roots.append(root)
    return roots
