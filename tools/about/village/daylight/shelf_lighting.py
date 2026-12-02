"""Reduce diffuse bake noise on the Pantry's broad, recessed fixture panels."""
from pathlib import Path
import hashlib

# Source names in the assembled Pantry. Product artwork and price rails have
# their own geometry and should never be part of the lighting filter.
PANELS = {
    'Asian shelving solid back', 'Asian pantry shelf', 'Aisle center divider',
    'Aisle double sided shelf', 'Cold case interior', 'Cold case insulated backing',
    'Cold case white shelf', 'Deli wall pantry shelf', 'Rear continuous niche wall',
    'Left sage department panel',
}
FACE_TAG = 'PantryShelfPanel'


def shelf_revision():
    return hashlib.sha256(Path(__file__).read_bytes()).hexdigest()


def prepare_shelf_lighting(opaque, dynamic):
    # The clear fridge doors admit indirect sky light as well as shadow rays.
    # This affects Cycles visibility only. The panes keep their live glass shader.
    for obj in dynamic:
        if '::Transparent refrigerator door' in obj['source_object']:
            obj.visible_diffuse = False

    panels = set()
    for obj in opaque:
        source_name = obj['source_object'].split('::')[1].split('.')[0]
        if source_name not in PANELS:
            continue
        panels.add(source_name)
        tag = obj.data.attributes.new(FACE_TAG, 'BOOLEAN', 'FACE')
        # The evaluated boxes have six planar quads and narrow bevel strips.
        tag.data.foreach_set('value', [
            face.loop_total == 4 and face.area > .06 for face in obj.data.polygons
        ])
    return sorted(panels)


def smooth_shelf_faces(mesh, image):
    import numpy as np

    tag = mesh.attributes.get(FACE_TAG)
    if tag is None:
        return 0
    width, height = image.size
    size = np.array([width, height])
    pixels = np.empty((height, width, 4), dtype=np.float32)
    image.pixels.foreach_get(pixels.ravel())
    uv_layer = mesh.uv_layers['BakedLighting'].data

    def blur(values, axis):
        # A separable binomial kernel in linear light. Mask weights go through
        # the same filter so a chart cannot borrow color from an adjacent chart.
        values = np.moveaxis(values, axis, 0)
        padded = np.pad(values, ((2, 2), (0, 0), (0, 0)))
        count = len(values)
        result = sum(weight * padded[i:i+count]
                     for i, weight in enumerate((1, 4, 6, 4, 1))) / 16
        return np.moveaxis(result, 0, axis)

    count = 0
    for face in mesh.polygons:
        if not tag.data[face.index].value:
            continue
        points = np.array([uv_layer[i].uv[:] for i in face.loop_indices]) * size
        lo = np.maximum(np.floor(points.min(axis=0)).astype(int), 0)
        hi = np.minimum(np.ceil(points.max(axis=0)).astype(int), size)
        x0, y0 = lo
        x1, y1 = hi
        if x1 <= x0 or y1 <= y0:
            continue
        y, x = np.ogrid[y0:y1, x0:x1]
        # Rasterize this convex face at texel centers (either UV winding).
        sides = [(bx-ax)*(y+.5-ay) - (by-ay)*(x+.5-ax)
                 for (ax, ay), (bx, by) in zip(points, np.roll(points, -1, axis=0))]
        mask = np.logical_and.reduce([s >= 0 for s in sides]) | np.logical_and.reduce([s <= 0 for s in sides])
        if mask.sum() < 12:
            continue
        region = pixels[y0:y1, x0:x1]
        values = np.empty_like(region)
        values[:, :, :3] = region[:, :, :3] * mask[:, :, None]
        values[:, :, 3] = mask
        # The smooth illumination and shelf shadows extend over many texels.
        # Repeated small passes reject the high-frequency noise between them.
        for _ in range(6):
            values = blur(blur(values, 0), 1)
        region[mask, :3] = values[mask, :3] / values[mask, 3:4]
        count += 1
    mesh.attributes.remove(tag)
    image.pixels.foreach_set(pixels.ravel())
    image.update()
    return count
