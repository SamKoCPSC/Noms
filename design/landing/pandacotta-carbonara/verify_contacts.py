"""Run in Blender with the carbonara scene open and --python-exit-code 1 -P verify_contacts.py."""

import bpy
import numpy as np
from mathutils.bvhtree import BVHTree

scene = bpy.context.scene
objects = bpy.data.objects
depsgraph = bpy.context.evaluated_depsgraph_get()


def chapter_frames(name, next_name):
    markers = scene.timeline_markers
    return range(markers[name].frame, markers[next_name].frame)


def world_surface(obj):
    evaluated = obj.evaluated_get(depsgraph)
    mesh = evaluated.to_mesh()
    try:
        vertices = [evaluated.matrix_world @ vertex.co for vertex in mesh.vertices]
        mesh.calc_loop_triangles()
        indices = [triangle.vertices[:] for triangle in mesh.loop_triangles]
        return vertices, BVHTree.FromPolygons(vertices, indices, all_triangles=True)
    finally:
        evaluated.to_mesh_clear()


def verify_cuts():
    board = objects["Board • guanciale station"]
    blade = objects["Knife • tapered chef blade"]
    heel = objects["Marbled slice 01"]
    guide = objects["Rounded mitten • R"]
    knife_paw = objects["Rounded mitten • L"]
    # The straight working edge runs between these two vertices on each side.
    edge = (blade.data.vertices[3].co + blade.data.vertices[4].co) / 2
    strokes = []
    down = False
    for frame in chapter_frames("Slice the guanciale", "Brown the lardons"):
        scene.frame_set(frame)
        edge_local = board.matrix_world.inverted() @ blade.matrix_world @ edge
        guide_vertices, guide_surface = world_surface(guide)
        _, cutting_surface = world_surface(blade)
        _, knife_paw_surface = world_surface(knife_paw)
        assert not cutting_surface.overlap(guide_surface), f"Blade touches guide paw at {frame}"
        assert not cutting_surface.overlap(knife_paw_surface), f"Blade touches knife paw at {frame}"

        over_joint = abs(edge_local.x) < 0.27 and abs(edge_local.y) < 0.26
        low = over_joint and edge_local.z < 0.071
        if low:
            assert edge_local.z >= 0.065, f"Blade enters board at {frame}"
            _, heel_surface = world_surface(heel)
            distances = []
            for point in guide_vertices[len(guide_vertices) // 2:]:
                nearest, normal, _, distance = heel_surface.find_nearest(point)
                distances.append(distance if (point - nearest).dot(normal) >= 0 else -distance)
            assert abs(min(distances)) < 0.006, f"Guide loses the heel at {frame}"
            if not down:
                strokes.append(edge_local.x)
        down = low

    assert len(strokes) == 5, f"Expected five strokes, got {strokes}"
    assert np.allclose(np.diff(strokes), -0.10, atol=0.01), f"Repeated or missed seam: {strokes}"
    print("Five cuts at distinct seams, with the opposite paw bracing the heel.")


def verify_pour():
    colander = objects["Perforated colander"]
    pasta = objects["Spaghetti • twelve continuous strands"]
    # Dimensions of the solid bowl profile and rolled rim, in colander space.
    rim_radius, rim_height, wire_radius = 0.394, 0.312, 0.023
    noodle_radius = 0.0112
    angles = np.linspace(0.24, 1.41, 96)
    wall_r = 0.395 * np.sin(angles)
    wall_z = 0.372 * (1 - np.cos(angles))
    crossed = np.zeros((12, 55), dtype=bool)
    previous = None
    for frame in chapter_frames("Drain and tip the spaghetti", "Finish the sauce off heat"):
        scene.frame_set(frame)
        evaluated = pasta.evaluated_get(depsgraph)
        mesh = evaluated.to_mesh()
        try:
            coordinates = np.empty(len(mesh.vertices) * 3, dtype=np.float32)
            mesh.vertices.foreach_get("co", coordinates)
        finally:
            evaluated.to_mesh_clear()

        centers = coordinates.reshape(12, 55, 6, 3).mean(axis=2)
        transform = np.array(colander.matrix_world.inverted() @ evaluated.matrix_world)
        centers = centers @ transform[:3, :3].T + transform[:3, 3]
        inside = np.linalg.norm(centers[:, :, :2], axis=2) < rim_radius
        if previous is None:
            assert inside.all(), "Pasta must start inside the colander"
        else:
            exiting = previous & ~inside & ~crossed
            assert np.all(centers[:, :, 2][exiting] > rim_height + wire_radius), frame
            crossed |= exiting
        previous = inside

        # Interpolate between rings so a chord cutting a corner also fails.
        samples = np.concatenate([
            (1 - u) * centers[:, :-1] + u * centers[:, 1:] for u in np.linspace(0, 1, 5)
        ])
        radius = np.linalg.norm(samples[:, :, :2], axis=2)
        z = samples[:, :, 2]
        rim_distance = np.hypot(radius - rim_radius, z - rim_height)
        assert rim_distance.min() > wire_radius + noodle_radius, f"Rolled lip at {frame}"
        distance_squared = (radius[:, :, None] - wall_r) ** 2 + (z[:, :, None] - wall_z) ** 2
        assert distance_squared.min() > noodle_radius ** 2, f"Colander wall at {frame}"

    assert crossed.all(), f"Only {crossed.sum()} of {crossed.size} rings exited over the rim"
    print("All twelve strands clear the rolled rim and the solid colander wall.")


def verify_walk():
    platform = objects["Panda • raised oak work platform"]
    deck = [platform.matrix_world @ vertex.co for vertex in platform.data.vertices]
    top = max(point.z for point in deck)
    feet = [objects["Slipper paw -1"], objects["Slipper paw 1"]]
    vertices = [np.array([vertex.co[:] for vertex in foot.data.vertices]) for foot in feet]

    # The longest trip takes the chef from the whisk at the right edge of the
    # island to the stockpot on the left. Check the actual meshes during travel.
    samples = []
    for frame in chapter_frames("Whisk the yolks", "Drain and tip the spaghetti"):
        scene.frame_set(frame)
        origins = []
        gaps = []
        for foot, local in zip(feet, vertices):
            world = np.array(foot.matrix_world)
            origins.append(world[:2, 3])
            gaps.append((local @ world[2, :3] + world[2, 3]).min() - top)
        samples.append((objects["Pandacotta"].matrix_world.translation.x, origins, gaps))

    midline = (min(point.x for point in deck) + max(point.x for point in deck)) / 2
    station = 0.36 * (max(point.x for point in deck) - min(point.x for point in deck))
    hip_x = np.array([x - midline for x, _, _ in samples])
    left = np.flatnonzero(hip_x < -station)[0]
    right = np.flatnonzero(hip_x[:left] > station)[-1]
    assert (left - right) / scene.render.fps > 3.3, "Chef rushes between prep and stove"

    travel = samples[right:left + 1]
    gaps = np.array([gap for _, _, gap in travel])
    assert gaps.min() > -0.001, "A slipper passes through the platform"
    assert gaps.min(axis=1).max() < 0.001, "The walk loses its supporting foot"
    planted = gaps < 0.0006
    positions = np.array([xy for _, xy, _ in travel])
    drift = np.linalg.norm(np.diff(positions, axis=0), axis=2)
    assert drift[planted[:-1] & planted[1:]].max() < 0.003, "A planted slipper slides"

    raised = gaps > 0.04
    _, contacts = np.nonzero(raised[1:] & ~raised[:-1])
    assert len(contacts) >= 8 and np.all(np.diff(contacts) != 0), "Expected alternating steps"
    print(f"Verified {len(contacts)} alternating foot lifts across the island.")


verify_cuts()
verify_pour()
verify_walk()
