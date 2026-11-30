"""Run in Blender with the carbonara scene open and --python-exit-code 1 -P verify_contacts.py."""

import bpy
import numpy as np
from mathutils import Vector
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
    heel = [objects[f"Guanciale • cube 01.{row}"] for row in (1, 2, 3)]
    guide = objects["Rounded mitten • R"]
    knife_paw = objects["Rounded mitten • L"]
    # The straight working edge runs between these two vertices on each side.
    edge = (blade.data.vertices[3].co + blade.data.vertices[4].co) / 2
    strokes = []
    down = False
    for frame in chapter_frames("Dice the guanciale", "Brown the guanciale"):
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
            heel_surfaces = [world_surface(cube)[1] for cube in heel]
            distances = []
            for point in guide_vertices[len(guide_vertices) // 2:]:
                for surface in heel_surfaces:
                    nearest, normal, _, distance = surface.find_nearest(point)
                    distances.append(distance if (point - nearest).dot(normal) >= 0 else -distance)
            assert abs(min(distances)) < 0.009, f"Guide loses the heel at {frame}"
            if not down:
                strokes.append(edge_local.x)
        down = low

    assert len(strokes) == 5, f"Expected five strokes, got {strokes}"
    assert np.allclose(np.diff(strokes), -0.10, atol=0.01), f"Repeated or missed seam: {strokes}"
    cubes = [objects[f"Guanciale • cube {cut:02d}.{row}"]
             for cut in range(1, 7) for row in range(1, 4)]
    scene.frame_set(scene.timeline_markers["Crack the eggs"].frame)
    surfaces = []
    for cube in cubes:
        assert len(cube.data.materials) >= 3, "Missing marbling on a cut face"
        vertices, surface = world_surface(cube)
        local = np.array([cube.matrix_world.inverted() @ point for point in vertices])
        size = np.ptp(local, axis=0) * np.array(cube.matrix_world.to_scale())
        assert size.max() < 1.95 * size.min(), f"Flat piece of guanciale: {cube.name}"
        assert all(not surface.overlap(other) for other in surfaces), cube.name
        surfaces.append(surface)
    print("Five cross-cuts produce 18 separate marbled cubes.")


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


def verify_boil():
    water = objects["Starchy water"]
    pot = objects["Stockpot • shell"]
    basket = objects["Colander • rolled rim"]
    spaghetti = objects["Spaghetti • twelve continuous strands"]
    scene.frame_set(scene.timeline_markers["Dice the guanciale"].frame)
    surface = max(v.z for v in world_surface(water)[0])
    rim, rim_tree = world_surface(basket)
    pot_vertices, pot_tree = world_surface(pot)
    assert max(point.z for point in rim) + 0.01 < surface < max(v.z for v in pot_vertices)
    assert max(v.z for v in world_surface(spaghetti)[0]) < surface
    assert not rim_tree.overlap(pot_tree), "The submerged insert touches the pot wall"
    print("The water covers the pasta and rolled rim while the basket is seated.")


def verify_spaghetti_drop():
    strands = objects["Dry spaghetti • feeding strands"]
    water = objects["Starchy water"]
    frames = chapter_frames("Salted water and spaghetti", "Dice the guanciale")
    scene.frame_set(frames.start)
    water_at_rest = np.array(world_surface(water)[0])[:, 2]
    level = water_at_rest.max()
    center = np.array(objects["Perforated colander"].matrix_world.translation)[:2]
    walls = [world_surface(objects[name])[1] for name in (
        "Stockpot • shell", "Stockpot • lip", "Colander • punched stainless steel",
        "Colander • rolled rim", "Colander • loop handle", "Colander • loop handle.001",
    )]

    # Each group of eight vertices is one cross section of a dry strand.
    def centerlines(points):
        return np.asarray(points).reshape(19, -1, 8, 3).mean(axis=2)

    rest = centerlines(world_surface(strands)[0])
    lengths = np.linalg.norm(np.diff(rest, axis=1), axis=2).sum(axis=1)
    entered = np.full(len(rest), np.inf)
    submerged = np.full(len(rest), np.inf)
    first_ripple = np.inf
    fan_width = 0
    for frame in frames:
        scene.frame_set(frame)
        points, geometry = world_surface(strands)
        paths = centerlines(points)
        # The canister is beside the stockpot, with its base below the water level.
        if np.linalg.norm(paths[:, 0, :2].mean(axis=0) - center) > 0.34:
            continue
        wet = paths[:, :, 2] < level
        if wet.all() and np.isfinite(submerged).all():
            break
        current_lengths = np.linalg.norm(np.diff(paths, axis=1), axis=2).sum(axis=1)
        assert np.allclose(current_lengths, lengths, rtol=0.045), f"Spaghetti changes length at {frame}"
        assert not any(geometry.overlap(wall) for wall in walls), f"Spaghetti crosses a wall at {frame}"
        entered[wet[:, 0]] = np.minimum(entered[wet[:, 0]], frame)
        submerged[wet.all(axis=1)] = np.minimum(submerged[wet.all(axis=1)], frame)
        exposed_tips = paths[~wet[:, -1], -1, 0]
        if wet.any() and len(exposed_tips) > 1:
            fan_width = max(fan_width, np.ptp(exposed_tips))
        wave = np.asarray(world_surface(water)[0])[:, 2] - water_at_rest
        if np.max(np.abs(wave)) > 0.002:
            first_ripple = min(first_ripple, frame)

    assert np.isfinite(submerged).all(), "Some tips never settle beneath the water"
    assert np.ptp(entered) >= 4 and np.ptp(submerged) >= 8, "The bundle enters as a single block"
    assert fan_width > 2 * np.ptp(rest[:, -1, 0]), "The exposed ends never fan apart"
    assert entered.min() - 1 <= first_ripple <= entered.max() + 2, "Ripple misses the entry"
    scene.frame_set(frames.stop)
    assert np.allclose(np.asarray(world_surface(water)[0])[:, 2], water_at_rest, atol=0.0001)
    scene.frame_set(scene.frame_start)
    in_canister = np.asarray(world_surface(strands)[0])
    scene.frame_set(scene.frame_end)
    assert np.allclose(world_surface(strands)[0], in_canister, atol=0.0001), "The dry bundle jumps at the loop boundary"
    print("Dry spaghetti fans out at full length, displaces the water and settles inside the insert.")


def verify_eggs():
    start = scene.timeline_markers["Crack the eggs"].frame
    stop = scene.timeline_markers["Crack black pepper"].frame
    bowl = objects["Ceramic • mixing bowl"]
    scene.frame_set(start)
    rim_vertices, rim = world_surface(objects["Bowl • ivory lip"])
    rim_height = max(point.z for point in rim_vertices)
    for number in (1, 2):
        yolk = objects[f"Egg {number} • falling yolk"]
        halves = [objects[f"Egg {number} • shell {side}"] for side in "RL"]
        heights = []
        closest_tap = float("inf")
        for frame in range(start, stop):
            scene.frame_set(frame)
            if yolk.scale.z < 0.02:
                center = halves[0].matrix_world.translation
                if (halves[0].location - halves[1].location).length < 0.01 and abs(center.z - rim_height) < 0.14:
                    points, _ = world_surface(halves[0])
                    closest_tap = min(closest_tap, min(rim.find_nearest(p)[3] for p in points))
                continue
            position = bowl.matrix_world.inverted() @ yolk.matrix_world.translation
            assert np.hypot(position.x, position.y) < 0.26, f"Yolk misses bowl at {frame}"
            heights.append(position.z)
            if 0.23 < position.z < 0.35:
                gap = (halves[0].location - halves[1].location).length
                assert gap > 0.12, f"Shell stays closed during the drop at {frame}"
        assert closest_tap < 0.008, "Egg misses the rim during its tap"
        assert max(heights) > 0.48
        whites = objects["Egg whites • pooled in bowl"]
        surface_z = max((bowl.matrix_world.inverted() @ p).z for p in world_surface(whites)[0])
        assert abs(heights[-1] - surface_z) < 0.02, "Settled yolk loses contact with the whites"
        assert np.max(np.abs(np.diff(heights))) < 0.15, "Yolk jumps between poses"
    for frame in (scene.frame_start, scene.frame_end):
        scene.frame_set(frame)
        assert max(objects["Egg yolks and sauce"].scale) < 0.001, "The loop starts with a full bowl"
    print("Both eggs tap the rim, open above the bowl and drop their yolks inside.")


def visible_fraction(points, occluders):
    toward_camera = scene.camera.matrix_world.to_quaternion() @ Vector((0, 0, 1))
    samples = points[::max(1, len(points) // 160)]
    return sum(
        all(tree.ray_cast(p, toward_camera, 10)[0] is None for tree in occluders)
        for p in samples
    ) / len(samples)


def verify_bowl_contents():
    markers = scene.timeline_markers
    whites = objects["Egg whites • pooled in bowl"]
    yolks = [objects[f"Egg {i} • falling yolk"] for i in (1, 2)]
    pepper = [o for o in objects if o.name.startswith("Falling black pepper")]
    cheese = [o for o in objects if o.name.startswith("Falling pecorino")]
    scene.frame_set(markers["Crack the eggs"].frame)
    bowl = objects["Ceramic • mixing bowl"]
    occluders = [world_surface(objects[n])[1] for n in ("Sauce bowl • celadon", "Bowl • ivory lip")]
    surface_levels = []
    for frame, expected in [
        (markers["Crack the eggs"].frame + 98, [whites, yolks[0]]),
        (markers["Crack black pepper"].frame - 1, [whites, *yolks]),
        (markers["Grate the pecorino"].frame - 1, pepper),
        (markers["Whisk the yolks"].frame - 1, cheese),
        (markers["Reserve cooking water"].frame - 1, [objects["Sauce • creamy pecorino"]]),
    ]:
        scene.frame_set(frame)
        assert expected and all(min(obj.matrix_world.to_scale()) > 0.015 for obj in expected)
        points = [p for obj in expected for p in world_surface(obj)[0]]
        local = np.array([bowl.matrix_world.inverted() @ p for p in points])
        assert np.linalg.norm(local[:, :2], axis=1).max() < 0.32 and local[:, 2].min() > 0.065
        assert visible_fraction(points, occluders) > 0.27, f"Bowl hides its contents at {frame}"
        if whites in expected:
            surface_levels.append(max(p.z for p in world_surface(whites)[0]))
    assert surface_levels[1] > surface_levels[0] + 0.025, "Second egg fails to raise the fill"
    scene.frame_set(markers["Toss until glossy"].frame)
    assert max(objects["Sauce • creamy pecorino"].matrix_world.to_scale()) < 0.001
    print("Eggs, seasoning and whisked sauce settle visibly in the mixing bowl.")


def verify_dipper():
    cup = objects["Pasta water • measuring cup"]
    shell = objects["Little cup • enamel"]
    rest = objects["Water dipper • stoneware rest"]
    liquid = objects["Water dipper • reserved water"]
    scene.frame_set(scene.frame_start)
    _, rest_surface = world_surface(rest)
    probe = rest.matrix_world @ Vector((0.03, 0, 0.2))
    seat, *_ = rest_surface.ray_cast(probe, Vector((0, 0, -1)))
    assert seat is not None

    def check_seated():
        points, surface = world_surface(shell)
        assert (cup.matrix_world.translation.xy - rest.matrix_world.translation.xy).length < 0.005
        assert 0 <= min(p.z for p in points) - seat.z < 0.005, "Dipper floats above its seat"
        assert not surface.overlap(rest_surface)

    check_seated()
    assert max(liquid.scale) < 0.001
    water = max(p.z for p in world_surface(objects["Starchy water"])[0])
    obstacles = [world_surface(objects[name])[1] for name in (
        "Stockpot • shell", "Stockpot • lip", "Colander • punched stainless steel",
        "Colander • loop handle", "Colander • loop handle.001",
    )]
    wet_frames = 0
    for frame in chapter_frames("Reserve cooking water", "Drain and tip the spaghetti"):
        scene.frame_set(frame)
        points, surface = world_surface(shell)
        lip = [p for p in points if (cup.matrix_world.inverted() @ p).z > 0.177]
        if min(p.z for p in lip) < water and cup.location.z > rest.location.z + 0.18:
            wet_frames += 1
        for utensil in (surface, world_surface(objects["Cup • long brass handle"])[1],
                        world_surface(objects["Cup • wooden grip"])[1]):
            assert not any(utensil.overlap(other) for other in [rest_surface, *obstacles]), frame
    assert wet_frames >= 4 and min(liquid.scale) > 0.98
    scene.frame_set(scene.timeline_markers["Finish the sauce off heat"].frame)
    check_seated()
    assert min(liquid.scale) > 0.98
    scene.frame_set(scene.timeline_markers["Toss until glossy"].frame)
    check_seated()
    assert max(liquid.scale) < 0.001
    print("The dipper seats in its rest, submerges its rim and returns after pouring the water.")


def verify_skillet_plating():
    pan = objects["Carbon steel skillet"]
    lip = objects["Skillet • rolled lip"]
    shell = objects["Skillet • dark bowl"]
    grip = objects["Skillet • walnut grip"]
    paw = objects["Rounded mitten • L"]
    pasta = objects["Spaghetti • twelve continuous strands"]
    stream = objects["Carbonara • sauce over the skillet rim"]
    pool = objects["Skillet • carbonara sauce"]
    cubes = [obj for obj in objects if obj.name.startswith("Guanciale • cube")]
    scene.frame_set(scene.frame_start)
    start = pan.matrix_world.copy()
    raised = 0
    steepest = 0
    frames = chapter_frames("Pour the carbonara onto the plate", "Taste and celebrate")
    scene.frame_set(frames.start)
    # Each ring of six vertices is a cross section of one spaghetti strand.
    rest = np.asarray(world_surface(pasta)[0]).reshape(12, -1, 6, 3).mean(axis=2)
    rest_lengths = np.linalg.norm(np.diff(rest, axis=1), axis=2).sum(axis=1)
    first_exit = np.full(rest.shape[:2], np.inf)
    mixed_frames = set()
    for frame in frames:
        scene.frame_set(frame)
        tilt = pan.matrix_world.to_3x3().col[2].angle(Vector((0, 0, 1)))
        steepest = max(steepest, tilt)
        if pan.location.z > start.translation.z + 0.12:
            raised += 1
            points, handle = world_surface(grip)
            _, hand = world_surface(paw)
            assert handle.overlap(hand) or min(hand.find_nearest(p)[3] for p in points) < 0.018, frame
        if tilt > np.deg2rad(55):
            # A tumbling cube or fast strand can catch the lip between two clear keyframes.
            for subframe in (0.0, 0.5):
                scene.frame_set(frame, subframe=subframe)
                walls = [world_surface(wall)[1] for wall in (lip, shell)]
                surfaces = {
                    item: world_surface(item)
                    for item in [pasta, *cubes, stream, pool]
                    if max(item.scale) > 0.002
                }
                for item, (_, food) in surfaces.items():
                    assert not any(food.overlap(wall) for wall in walls), (item.name, frame, subframe)
                inverse = np.asarray(pan.matrix_world.inverted())
                centers = np.asarray(surfaces[pasta][0]).reshape(rest.shape[0], -1, 6, 3).mean(axis=2)
                lengths = np.linalg.norm(np.diff(centers, axis=1), axis=2).sum(axis=1)
                assert np.allclose(lengths, rest_lengths, rtol=0.17), "A strand stretches during plating"
                local = centers @ inverse[:3, :3].T + inverse[:3, 3]
                outside = np.linalg.norm(local[:, :, :2], axis=2) > 0.507
                first_exit[outside] = np.minimum(first_exit[outside], frame + subframe)

                if stream in surfaces and outside.any() and not outside.all():
                    meat = np.array([np.mean(surfaces[cube][0], axis=0) for cube in cubes])
                    local = meat @ inverse[:3, :3].T + inverse[:3, 3]
                    served = np.linalg.norm(local[:, :2], axis=1) > 0.507
                    stream_height = np.ptp(np.asarray(surfaces[stream][0])[:, 2])
                    if served.any() and not served.all() and stream_height > 0.10:
                        mixed_frames.add(frame)
    assert np.isfinite(first_exit).all(), "Spaghetti stays behind in the skillet"
    assert len(mixed_frames) >= scene.render.fps / 4, "The ingredients leave in separate batches"
    # A wet nest folds over the edge. Several strands should cross in the middle first.
    leading = np.argmin(first_exit, axis=1)
    assert np.count_nonzero((leading > 3) & (leading < first_exit.shape[1] - 4)) >= 3
    assert raised > scene.render.fps * 3 and steepest > np.deg2rad(60)
    assert np.allclose(np.array(pan.matrix_world), np.array(start), atol=0.001)
    print("The chef tips and returns the skillet. Spaghetti folds over the rim with the sauce and guanciale.")


def verify_stirring():
    pan = objects["Carbon steel skillet"]
    pasta = objects["Spaghetti • twelve continuous strands"]
    sauce = objects["Skillet • carbonara sauce"]
    spoon = objects["Server • spoon"]
    cubes = [obj for obj in objects if obj.name.startswith("Guanciale • cube")]
    frames = chapter_frames("Toss until glossy", "Pour the carbonara onto the plate")

    def pan_vertices(obj):
        evaluated = obj.evaluated_get(depsgraph)
        vertices = evaluated.data.vertices
        coordinates = np.empty(len(vertices) * 3, dtype=np.float32)
        vertices.foreach_get("co", coordinates)
        transform = np.asarray(pan.matrix_world.inverted() @ evaluated.matrix_world)
        return coordinates.reshape(-1, 3) @ transform[:3, :3].T + transform[:3, 3]

    scene.frame_set(frames.start)
    # Each of the twelve strands has six vertices around each cross section.
    rest = pan_vertices(pasta).reshape(12, -1, 6, 3).mean(axis=2)
    rest_lengths = np.linalg.norm(np.diff(rest, axis=1), axis=2).sum(axis=1)
    rest_sauce = pan_vertices(sauce)[:, 2]
    rest_cubes = np.asarray([pan_vertices(cube).mean(axis=0) for cube in cubes])
    cube_travel = np.zeros(len(cubes))
    strongest_wake = 0
    folds = 0
    for frame in frames[::2]:
        scene.frame_set(frame)
        head = (pan.matrix_world.inverted() @ spoon.matrix_world).translation
        if np.hypot(head.x, head.y) > 0.25 or head.z > 0.25:
            continue
        paths = pan_vertices(pasta).reshape(rest.shape[0], -1, 6, 3).mean(axis=2)
        lengths = np.linalg.norm(np.diff(paths, axis=1), axis=2).sum(axis=1)
        assert np.allclose(lengths, rest_lengths, rtol=0.065), f"Spaghetti stretches during stirring at {frame}"
        distance = np.linalg.norm(paths[:, :, :2] - np.array([head.x, head.y]), axis=2)
        lift = paths[:, :, 2] - rest[:, :, 2]
        near, far = lift[distance < 0.15], lift[distance > 0.24]
        if near.size and far.size and near.max() > far.max() + 0.018:
            folds += 1
        pasta_surface = world_surface(pasta)[1]
        assert not pasta_surface.overlap(world_surface(spoon)[1]), f"Spaghetti crosses the spoon at {frame}"
        centers = np.asarray([pan_vertices(cube).mean(axis=0) for cube in cubes])
        cube_travel = np.maximum(cube_travel, np.linalg.norm(centers - rest_cubes, axis=1))
        strongest_wake = max(strongest_wake, np.max(np.abs(pan_vertices(sauce)[:, 2] - rest_sauce)))

    assert folds >= 12, "The server needs to lift nearby strands through several strokes"
    assert np.count_nonzero(cube_travel > 0.15) >= 6, "The guanciale stays behind during the stir"
    assert strongest_wake > 0.012, "The sauce stays flat under the server"
    scene.frame_set(frames.stop)
    assert np.max(np.abs(pan_vertices(sauce)[:, 2] - rest_sauce)) < 0.003, "The sauce never settles"
    print("Spaghetti folds near the stirring server, guanciale circulates and the sauce settles before plating.")


def verify_finished_pasta():
    markers = scene.timeline_markers
    pasta = objects["Spaghetti • twelve continuous strands"]
    pan = objects["Carbon steel skillet"]
    plate = objects["Serving plate"]
    scene.frame_set(markers["Finish the sauce off heat"].frame)
    floor = max(p.z for p in world_surface(objects["Island • honed limestone"])[0])
    occluders = [world_surface(objects[n])[1] for n in ("Skillet • dark bowl", "Skillet • rolled lip")]
    # The basket returns to the stockpot during this interval. Its motion must leave the food in place.
    for frame in range(markers["Finish the sauce off heat"].frame - 90, markers["Pour the carbonara onto the plate"].frame, 11):
        scene.frame_set(frame)
        points, _ = world_surface(pasta)
        local = np.array([pan.matrix_world.inverted() @ p for p in points])
        radius = np.linalg.norm(local[:, :2], axis=1)
        inner_floor = np.interp(radius, (0.0, 0.28, 0.405, 0.494), (0.053, 0.053, 0.088, 0.23))
        assert np.all(local[:, 2] >= inner_floor) and radius.max() < 0.49, f"Pasta misses skillet at {frame}"
        assert visible_fraction(points, occluders) > 0.7, f"Skillet hides pasta at {frame}"

    scene.frame_set(markers["Toss until glossy"].frame)
    sauce = objects["Skillet • carbonara sauce"]
    assert min(sauce.scale) > 0.8 and min(p.z for p in world_surface(sauce)[0]) > floor
    scene.frame_set(markers["Taste and celebrate"].frame)
    points, noodle_surface = world_surface(pasta)
    assert min(p.z for p in points) > floor
    strands = np.array([plate.matrix_world.inverted() @ p for p in points]).reshape(12, -1, 3)
    radius = np.linalg.norm(strands[:, :, :2], axis=2)
    plated = strands[radius.max(axis=1) < 0.4]
    assert len(plated) == 12 and plated[:, :, 2].min() > 0.04, "Served portion misses the plate"
    served_points = [plate.matrix_world @ Vector(p) for p in plated.reshape(-1, 3)]
    assert visible_fraction(served_points, [world_surface(objects["Plate • ivory glaze"])[1]]) > 0.8
    served_cubes = [
        o for o in objects if o.name.startswith("Guanciale • cube")
        and (o.matrix_world.translation - plate.matrix_world.translation).length < 0.5
    ]
    assert len(served_cubes) == 18
    supports = [noodle_surface, world_surface(objects["Serving • carbonara glaze"])[1]]
    for cube in served_cubes:
        vertices, surface = world_surface(cube)
        assert any(surface.overlap(other) for other in supports) or min(
            other.find_nearest(p)[3] for p in vertices for other in supports
        ) < 0.012, f"{cube.name} floats above the plated carbonara"
    print("Spaghetti stays in the skillet and the served guanciale rests on the plated nest.")


def verify_elbows():
    rig = objects["Pandacotta • elbow rig"]
    scene.frame_set(scene.frame_start)
    resting_paws = []
    for side in "RL":
        upper = rig.pose.bones[f"Upper.{side}"]
        forearm = rig.pose.bones[f"Paw.{side}"]
        assert np.rad2deg(upper.vector.angle(forearm.vector)) < 25, "Resting elbow stays flexed"
        resting_paws.append(rig.matrix_world @ forearm.tail)
    scene.frame_set(scene.frame_end)
    for side, rest in zip("RL", resting_paws):
        paw = rig.pose.bones[f"Paw.{side}"]
        assert (rig.matrix_world @ paw.tail - rest).length < 0.001, "Paw jumps at loop boundary"
    scene.frame_set(scene.timeline_markers["Crack the eggs"].frame + 54)
    upper = rig.pose.bones["Upper.R"]
    forearm = rig.pose.bones["Paw.R"]
    assert np.rad2deg(upper.vector.angle(forearm.vector)) > 30, "Egg grip lacks flexion"


def verify_forkful():
    fork = objects["Tasting fork"]
    food = objects["Forkful • wound and hanging strands"]
    mouth = objects["Mouth • tasting and delight"]
    tines = [child for child in fork.children if child.name.startswith("Fork • tine")]
    start = scene.timeline_markers["Taste and celebrate"].frame
    scene.frame_set(start)
    plate = objects["Serving plate"].matrix_world.translation
    obstacles = [world_surface(objects[name])[1] for name in
                 ("Plate • ivory glaze", "Bowl • ivory lip", "Sauce bowl • celadon")]
    lifted = []
    finished = np.full(3, -1)
    touched_lips = False
    for frame in range(start, scene.frame_end + 1):
        scene.frame_set(frame)
        vertices, surface = world_surface(food)
        # Follow the centers of the eight-sided tubes from the wrapped ends to the free tips.
        rings = np.asarray(vertices).reshape(3, -1, 8, 3)
        paths = rings.mean(axis=2)
        lengths = np.linalg.norm(np.diff(paths, axis=1), axis=2).sum(axis=1)
        assert not any(surface.overlap(obstacle) for obstacle in obstacles), f"Forkful crosses crockery at {frame}"
        if food.parent.matrix_world.translation.z < plate.z + 0.32:
            continue
        if not touched_lips:
            touched_lips = bool(surface.overlap(world_surface(mouth)[1]))
        if not touched_lips:
            tine_surfaces = [world_surface(tine)[1] for tine in tines]
            for path in paths:
                distance = min(tine.find_nearest(Vector(p))[3] for tine in tine_surfaces for p in path[:20:2])
                assert distance < 0.015, f"A strand detaches from the tines at {frame}"
            lifted.append((paths[:, 0, 2] - paths[:, -1, 2], lengths))
            continue
        just_finished = (lengths < 0.015) & (finished == -1)
        if just_finished.any():
            tips = paths[just_finished, -1]
            assert np.all(np.linalg.norm(tips - mouth.matrix_world.translation, axis=1) < 0.08)
            finished[just_finished] = frame
        if (finished != -1).all():
            break

    assert lifted and (finished != -1).all(), "Expected a lift, mouth contact and three swallowed ends"
    drops, lengths = map(np.asarray, zip(*lifted))
    assert np.all(drops.max(axis=0) > 0.14) and drops.max() > 0.30, "Free ends fail to hang below the fork"
    assert np.all(np.ptp(lengths, axis=0) < 0.01), "Spaghetti stretches on the way to the mouth"
    assert np.ptp(finished) >= 3, "All three ends disappear together"
    print("Three strands hang from the tines, clear the crockery and draw into the lips in succession.")


def verify_greeting_and_taste():
    head = objects["Head • rotate here"]
    rig = objects["Pandacotta • elbow rig"]
    grin = objects["Smile • open grin"]
    forkful = objects["Forkful • little spaghetti twirl"]
    mouth = objects["Mouth • tasting and delight"]
    feet = [objects[f"Slipper paw {side}"] for side in (-1, 1)]

    def grin_height():
        evaluated = grin.evaluated_get(depsgraph)
        return np.ptp([p.co.z for p in evaluated.data.vertices])

    scene.frame_set(scene.frame_start)
    rest_smile = grin_height()
    rest_feet = min(foot.matrix_world.translation.z for foot in feet)
    wave_sides = []
    last_side = None
    for frame in chapter_frames("Welcome to the carbonara kitchen", "Check the laptop"):
        scene.frame_set(frame)
        tip = head.matrix_world.inverted() @ rig.matrix_world @ rig.pose.bones["Paw.L"].tail
        if tip.z < -0.12 or grin_height() < rest_smile + 0.12:
            continue
        # Hysteresis counts broad sweeps and ignores jitter as the paw slows down.
        side = "out" if tip.x > 1.10 else "in" if tip.x < 0.95 else last_side
        if side is not None and side != last_side:
            wave_sides.append(side)
            last_side = side
    assert len(wave_sides) >= 5, "Expected two full waves beside the smiling face"

    tasted = False
    landings = 0
    in_air = False
    for frame in range(scene.timeline_markers["Taste and celebrate"].frame, scene.frame_end + 1):
        scene.frame_set(frame)
        fork_gap = (forkful.matrix_world.translation - mouth.matrix_world.translation).length
        if forkful.scale.x > 0.1 and fork_gap < 0.045:
            tasted = True
        lifted = min(foot.matrix_world.translation.z for foot in feet) > rest_feet + 0.15
        if lifted:
            assert tasted and grin_height() > rest_smile + 0.12, "Celebration must follow the bite with a grin"
        if in_air and not lifted:
            landings += 1
        in_air = lifted
    assert landings == 3 and not in_air
    assert abs(grin_height() - rest_smile) < 0.001, "Smile jumps at the loop boundary"
    print("Pandacotta waves twice with a smile and lands three celebratory hops after tasting.")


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
verify_boil()
verify_spaghetti_drop()
verify_eggs()
verify_elbows()
verify_pour()
verify_bowl_contents()
verify_stirring()
verify_finished_pasta()
verify_dipper()
verify_skillet_plating()
verify_walk()
verify_forkful()
verify_greeting_and_taste()
