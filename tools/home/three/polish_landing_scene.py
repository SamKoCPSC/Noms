"""Reproducible Tier 1 & Tier 2 secondary-motion and facial polish + GLB export
for Noms landing-page animated 3D scenes.

Calibrated to match Penguini's hero kitchen polish:
  - Strictly periodic 2nd-order damped spring physics so hard-looping scenes satisfy
    pose(t + duration) == pose(t) with zero loop-boundary pop.
  - Crisp, starched toque spring feel on static Chef hat • tilt pivots
    (±4.5 deg pitch, ±5.2 deg roll, ±2.5 deg yaw, 0.97-1.03x squash, zeta ~0.52).
  - Subtle, motivated ear, ear-tuft, and tail/plume secondary follow-through.
  - Natural periodic blinks closing long open-eye stare gaps (<= 3.6s) without
    disturbing existing happy-eye or gaze animations.
  - Localized smoothing of sharp head acceleration kinks (keeping loop endpoints exact).

Usage:
  blender -b <input.blend> --python-exit-code 1 --python tools/home/three/polish_landing_scene.py -- \
    <scene_id> <out_blend> <out_raw_glb>
"""

import math
import sys
from pathlib import Path

import bpy
from mathutils import Euler, Matrix, Quaternion, Vector


def clamp(v, lo, hi):
    return lo if v < lo else (hi if v > hi else v)


def smoothstep(edge0, edge1, x):
    if edge1 <= edge0:
        return 1.0 if x >= edge1 else 0.0
    t = clamp((x - edge0) / (edge1 - edge0), 0.0, 1.0)
    return t * t * (3.0 - 2.0 * t)


def ensure_action(obj, name):
    if not obj.animation_data:
        obj.animation_data_create()
    if not obj.animation_data.action:
        obj.animation_data.action = bpy.data.actions.new(name)
    return obj.animation_data.action


def sample_curve(action, data_path, index, default_val, f0, f1):
    fc = action.fcurves.find(data_path, index=index) if action else None
    n = f1 - f0 + 1
    if fc is None:
        return [default_val] * n
    return [fc.evaluate(f0 + i) for i in range(n)]


def write_curve(action, data_path, index, values, f0):
    fc = action.fcurves.find(data_path, index=index)
    if fc is not None:
        action.fcurves.remove(fc)
    fc = action.fcurves.new(data_path, index=index)
    n = len(values)
    fc.keyframe_points.add(n)
    coords = [0.0] * (2 * n)
    for i, v in enumerate(values):
        coords[2 * i] = float(f0 + i)
        coords[2 * i + 1] = float(v)
    fc.keyframe_points.foreach_set('co', coords)
    interp = [bpy.types.Keyframe.bl_rna.properties['interpolation'].enum_items['LINEAR'].value] * n
    fc.keyframe_points.foreach_set('interpolation', interp)
    fc.update()


def write_vec3_curves(action, data_path, vecs, f0):
    for i in range(3):
        write_curve(action, data_path, i, [v[i] for v in vecs], f0)


def sim_periodic_spring(drive_arr, dt, f0_hz, zeta, max_abs):
    """Simulate a 2nd-order damped oscillator on a periodic loop (drive[0..N-1], where N-1 == 0).
    Runs 2 full warm-up passes so the output is strictly periodic: out[0] == out[-1]."""
    n = len(drive_arr)
    period = max(1, n - 1)  # frame f0 and frame f1 represent the same phase in a seamless loop
    omega = 2.0 * math.pi * f0_hz
    x = 0.0
    v = 0.0
    substeps = 4
    h = dt / substeps
    out = [0.0] * n
    for loop_pass in range(3):
        for i in range(period):
            drv = drive_arr[i]
            for _ in range(substeps):
                acc = drv - 2.0 * zeta * omega * v - (omega * omega) * x
                v += acc * h
                x += v * h
                x = clamp(x, -max_abs, max_abs)
            if loop_pass == 2:
                out[i] = x
    # Enforce exact loop closure: out[n-1] == out[0], blending any residual over last 6 frames.
    if n > 1:
        err = out[0] - out[n - 2]
        out[n - 1] = out[0]
        blend = min(6, max(1, period // 10))
        for k in range(1, blend):
            w = smoothstep(0.0, float(blend), float(k))
            idx = period - blend + k
            if 0 < idx < n - 1:
                out[idx] = clamp(out[idx] + err * w * 0.25, -max_abs, max_abs)
    return out


def sample_world_kinematics(scene, obj, local_probe, f0, f1):
    """Sample world position of (obj.matrix_world @ local_probe) and world 3x3 rotation matrix."""
    n = f1 - f0 + 1
    pos = [None] * n
    rot = [None] * n
    for i in range(n):
        scene.frame_set(f0 + i)
        mw = obj.matrix_world
        pos[i] = (mw @ local_probe).copy()
        rot[i] = mw.to_3x3().normalized()
    return pos, rot


def compute_periodic_accel_and_omega(pos, rot, dt):
    """Compute local-space linear acceleration, angular velocity, and angular acceleration
    with periodic wrap across the loop boundary."""
    n = len(pos)
    period = max(1, n - 1)
    a_loc_arr = [Vector((0.0, 0.0, 0.0)) for _ in range(n)]
    om_arr = [Vector((0.0, 0.0, 0.0)) for _ in range(n)]
    alp_arr = [Vector((0.0, 0.0, 0.0)) for _ in range(n)]

    for i in range(period):
        ip = (i - 1) % period
        inext = (i + 1) % period
        a_w = (pos[inext] - 2.0 * pos[i] + pos[ip]) / (dt * dt)
        if a_w.length > 42.0:
            a_w = a_w.normalized() * 42.0
        r_inv = rot[i].inverted()
        a_loc_arr[i] = r_inv @ a_w

        dR_p = rot[ip].inverted() @ rot[i]
        dR_n = rot[i].inverted() @ rot[inext]
        ax_p, ang_p = dR_p.to_quaternion().to_axis_angle()
        ax_n, ang_n = dR_n.to_quaternion().to_axis_angle()
        if ang_p > math.pi:
            ang_p -= 2.0 * math.pi
        if ang_n > math.pi:
            ang_n -= 2.0 * math.pi
        om_p = ax_p * (ang_p / dt)
        om_n = ax_n * (ang_n / dt)
        om = 0.5 * (om_p + om_n)
        alp = (om_n - om_p) / dt
        if alp.length > 75.0:
            alp = alp.normalized() * 75.0
        om_arr[i] = om
        alp_arr[i] = alp

    a_loc_arr[n - 1] = a_loc_arr[0].copy()
    om_arr[n - 1] = om_arr[0].copy()
    alp_arr[n - 1] = alp_arr[0].copy()
    return a_loc_arr, om_arr, alp_arr


def add_chef_hat_spring(scene, head_obj, hat_obj, f0, f1, dt, probe_z=0.95):
    """Apply our approved calm starched toque spring physics onto a static Chef hat • tilt pivot."""
    scene.frame_set(f0)
    hat_rest_rot = hat_obj.rotation_euler.copy()
    hat_rest_scl = hat_obj.scale.copy()
    hat_obj.rotation_mode = 'XYZ'

    pos, rot = sample_world_kinematics(scene, head_obj, Vector((0.0, 0.0, probe_z)), f0, f1)
    a_loc, om, alp = compute_periodic_accel_and_omega(pos, rot, dt)
    n = len(pos)

    drv_p = [clamp(-0.95 * a_loc[i].y - 0.36 * alp[i].x, -30.0, 30.0) for i in range(n)]
    drv_r = [clamp(0.95 * a_loc[i].x - 0.40 * alp[i].y - 1.45 * om[i].z, -35.0, 35.0) for i in range(n)]
    drv_y = [clamp(-0.32 * alp[i].z, -22.0, 22.0) for i in range(n)]
    drv_sq = [clamp(-0.32 * a_loc[i].z, -16.0, 16.0) for i in range(n)]

    p_hat = sim_periodic_spring(drv_p, dt, 2.8, 0.52, math.radians(4.5))
    r_hat = sim_periodic_spring(drv_r, dt, 2.7, 0.50, math.radians(5.2))
    y_hat = sim_periodic_spring(drv_y, dt, 2.9, 0.54, math.radians(2.8))
    sq_hat = sim_periodic_spring(drv_sq, dt, 3.2, 0.52, 0.036)

    rots = []
    scls = []
    for i in range(n):
        rots.append(Vector((
            hat_rest_rot.x + p_hat[i],
            hat_rest_rot.y + r_hat[i],
            hat_rest_rot.z + y_hat[i],
        )))
        sz_mul = clamp(1.0 + sq_hat[i], 0.965, 1.035)
        sxy_mul = 1.0 / math.sqrt(sz_mul)
        scls.append(Vector((
            hat_rest_scl.x * sxy_mul,
            hat_rest_scl.y * sxy_mul,
            hat_rest_scl.z * sz_mul,
        )))

    act = ensure_action(hat_obj, f'{hat_obj.name}Action')
    write_vec3_curves(act, 'rotation_euler', rots, f0)
    write_vec3_curves(act, 'scale', scls, f0)
    print(f'  [Hat] {hat_obj.name}: dPitch=[{math.degrees(min(p_hat)):.1f},{math.degrees(max(p_hat)):.1f}] '
          f'dRoll=[{math.degrees(min(r_hat)):.1f},{math.degrees(max(r_hat)):.1f}] deg', flush=True)


def create_pivot_for(obj, pivot_name, local_origin):
    """Create a parent Empty at local_origin (in obj's parent space) and reparent obj preserving world transform."""
    par = obj.parent
    piv = bpy.data.objects.get(pivot_name)
    if piv is None:
        piv = bpy.data.objects.new(pivot_name, None)
        piv.empty_display_size = 0.15
        for coll in obj.users_collection:
            coll.objects.link(piv)
        piv.parent = par
        piv.location = local_origin.copy()
        piv.rotation_mode = 'XYZ'
        piv.rotation_euler = Euler((0.0, 0.0, 0.0), 'XYZ')
        piv.scale = Vector((1.0, 1.0, 1.0))
        bpy.context.view_layer.update()
        mw_obj = obj.matrix_world.copy()
        obj.parent = piv
        obj.matrix_parent_inverse = piv.matrix_world.inverted()
        obj.matrix_world = mw_obj
    return piv


def reparent_keep_world(child, new_parent):
    mw = child.matrix_world.copy()
    child.parent = new_parent
    child.matrix_parent_inverse = new_parent.matrix_world.inverted()
    child.matrix_world = mw


def add_ear_pair_spring(scene, head_obj, ear_left, ear_right, f0, f1, dt, amp_roll_deg=5.5, amp_pitch_deg=3.5):
    """Drive subtle periodic ear spring follow-through (bounce & perk) from head kinematics."""
    scene.frame_set(f0)
    pos, rot = sample_world_kinematics(scene, head_obj, Vector((0.0, 0.0, 0.72)), f0, f1)
    a_loc, om, alp = compute_periodic_accel_and_omega(pos, rot, dt)
    n = len(pos)

    drv_v = [clamp(-1.15 * a_loc[i].z - 0.35 * alp[i].x, -36.0, 36.0) for i in range(n)]
    drv_lat = [clamp(0.95 * a_loc[i].x - 0.45 * alp[i].y, -36.0, 36.0) for i in range(n)]
    drv_p = [clamp(-0.85 * a_loc[i].y - 0.35 * alp[i].x, -30.0, 30.0) for i in range(n)]

    sym_roll = sim_periodic_spring(drv_v, dt, 3.3, 0.45, math.radians(amp_roll_deg))
    asym_roll = sim_periodic_spring(drv_lat, dt, 3.0, 0.48, math.radians(amp_roll_deg * 0.75))
    pitch = sim_periodic_spring(drv_p, dt, 3.2, 0.48, math.radians(amp_pitch_deg))

    for ear_obj, sign in ((ear_left, -1.0), (ear_right, 1.0)):
        ear_obj.rotation_mode = 'XYZ'
        rest = ear_obj.rotation_euler.copy()
        rots = [
            Vector((
                rest.x + pitch[i],
                rest.y + sign * sym_roll[i] + asym_roll[i],
                rest.z + 0.35 * sign * sym_roll[i],
            ))
            for i in range(n)
        ]
        act = ensure_action(ear_obj, f'{ear_obj.name}Action')
        write_vec3_curves(act, 'rotation_euler', rots, f0)
    print(f'  [Ears] {ear_left.name} / {ear_right.name}: roll_amp={amp_roll_deg:.1f}deg', flush=True)


def add_tail_spring(scene, body_obj, tail_objs, f0, f1, dt, amp_pitch_deg=6.0, amp_yaw_deg=6.5):
    """Drive soft periodic tail / plume bounce & flutter from body kinematics."""
    scene.frame_set(f0)
    pos, rot = sample_world_kinematics(scene, body_obj, Vector((0.0, 0.45, 0.80)), f0, f1)
    a_loc, om, alp = compute_periodic_accel_and_omega(pos, rot, dt)
    n = len(pos)

    drv_p = [clamp(-1.35 * a_loc[i].z - 0.55 * a_loc[i].y, -42.0, 42.0) for i in range(n)]
    drv_y = [clamp(1.25 * a_loc[i].x - 1.5 * om[i].z, -42.0, 42.0) for i in range(n)]

    dp = sim_periodic_spring(drv_p, dt, 2.9, 0.42, math.radians(amp_pitch_deg))
    dy = sim_periodic_spring(drv_y, dt, 2.6, 0.44, math.radians(amp_yaw_deg))

    for idx, t_obj in enumerate(tail_objs):
        t_obj.rotation_mode = 'XYZ'
        rest = t_obj.rotation_euler.copy()
        # Subtle phase / spread multiplier for multi-plume tails (Owlfredo -1, 0, 1)
        spread = 0.88 + 0.12 * (idx % 2)
        rots = [
            Vector((
                rest.x + spread * dp[i],
                rest.y + 0.45 * spread * dy[i],
                rest.z + spread * dy[i],
            ))
            for i in range(n)
        ]
        act = ensure_action(t_obj, f'{t_obj.name}Action')
        write_vec3_curves(act, 'rotation_euler', rots, f0)
    print(f'  [Tail] {[t.name for t in tail_objs]}: pitch={amp_pitch_deg:.1f}deg yaw={amp_yaw_deg:.1f}deg', flush=True)


def close_stare_gaps(eye_objs, happy_obj, f0, f1, fps, max_gap_sec=3.6, squash_x=1.035):
    """Inject crisp periodic 5-frame natural blinks whenever open-eye stare gaps exceed max_gap_sec,
    without modifying any existing blinks, happy-eye intervals (scale or shape key), or loop boundary frames."""
    n = f1 - f0 + 1
    max_gap_f = int(round(max_gap_sec * fps))

    # Sample reference open eye scale Z and happy eye activity (scale X or shape-key value)
    ref = eye_objs[0]
    ref_act = ref.animation_data.action
    sz_ref = sample_curve(ref_act, 'scale', 2, 1.0, f0, f1)
    happy_x = [0.0] * n
    if happy_obj:
        if happy_obj.animation_data and happy_obj.animation_data.action:
            sx_h = sample_curve(happy_obj.animation_data.action, 'scale', 0, 0.0, f0, f1)
            for i in range(n):
                happy_x[i] = max(happy_x[i], sx_h[i])
        if happy_obj.type == 'MESH' and happy_obj.data.shape_keys and happy_obj.data.shape_keys.animation_data and happy_obj.data.shape_keys.animation_data.action:
            sk_act = happy_obj.data.shape_keys.animation_data.action
            for fc in sk_act.fcurves:
                if fc.data_path.endswith('.value'):
                    for i in range(n):
                        happy_x[i] = max(happy_x[i], fc.evaluate(f0 + i))

    # Find continuous open-eye runs where sz > 0.65 and happy_x < 0.15
    runs = []
    start = None
    for i in range(n):
        is_open = (sz_ref[i] > 0.65 and happy_x[i] < 0.15)
        if is_open:
            if start is None:
                start = i
        else:
            if start is not None:
                runs.append((start, i - 1))
                start = None
    if start is not None:
        runs.append((start, n - 1))

    # Pick natural blink centers inside any run longer than max_gap_f (avoiding first/last 10 loop frames)
    centers = []
    for a, b in runs:
        span = b - a + 1
        if span <= max_gap_f:
            continue
        k_blinks = int(span // max_gap_f)
        step = span / (k_blinks + 1)
        for m in range(1, k_blinks + 1):
            c = int(round(a + m * step))
            if 10 <= c <= n - 11 and all(sz_ref[c + d] > 0.70 and happy_x[c + d] < 0.10 for d in range(-4, 5)):
                centers.append(c)

    if not centers:
        print(f'  [Blinks] {ref.name}: already <= {max_gap_sec}s max stare', flush=True)
        return

    # 5-frame natural blink profile at 24fps (~0.21s)
    profile = {
        -2: (1.015, 0.62),
        -1: (1.030, 0.16),
         0: (squash_x, 0.045),
         1: (1.028, 0.22),
         2: (1.012, 0.70),
    }
    for e_obj in eye_objs:
        act = e_obj.animation_data.action
        sx = sample_curve(act, 'scale', 0, 1.0, f0, f1)
        sy = sample_curve(act, 'scale', 1, 1.0, f0, f1)
        sz = sample_curve(act, 'scale', 2, 1.0, f0, f1)
        for c in centers:
            base_sx = sx[c]
            base_sz = sz[c]
            for d, (mx, mz) in profile.items():
                idx = c + d
                sx[idx] = max(sx[idx], base_sx * mx)
                sz[idx] = min(sz[idx], base_sz * mz)
        write_curve(act, 'scale', 0, sx, f0)
        write_curve(act, 'scale', 1, sy, f0)
        write_curve(act, 'scale', 2, sz, f0)

    print(f'  [Blinks] {[e.name for e in eye_objs]}: injected {len(centers)} blinks at frames {[f0 + c for c in centers]}', flush=True)


def smooth_head_kinks(head_obj, f0, f1, threshold=0.026, radius=3, sigma=1.35):
    """Smooth localized sharp Euler rotation kinks on head_obj while preserving loop endpoints."""
    if head_obj.rotation_mode != 'XYZ' or not (head_obj.animation_data and head_obj.animation_data.action):
        return
    act = head_obj.animation_data.action
    n = f1 - f0 + 1
    weights = [math.exp(-0.5 * (k / sigma) ** 2) for k in range(-radius, radius + 1)]
    w_sum = sum(weights)
    weights = [w / w_sum for w in weights]

    total_fixed = 0
    for idx in range(3):
        fc = act.fcurves.find('rotation_euler', index=idx)
        if fc is None:
            continue
        vals = [fc.evaluate(f0 + i) for i in range(n)]
        kinks_before = sum(1 for i in range(1, n - 1) if abs(vals[i + 1] - 2.0 * vals[i] + vals[i - 1]) > threshold)
        if kinks_before == 0:
            continue
        out = list(vals)
        for _ in range(2):
            mask = [False] * n
            for i in range(radius, n - radius):
                if abs(out[i + 1] - 2.0 * out[i] + out[i - 1]) > threshold:
                    for j in range(max(radius, i - radius), min(n - radius, i + radius + 1)):
                        mask[j] = True
            nxt = list(out)
            for i in range(radius, n - radius):
                if not mask[i]:
                    continue
                nxt[i] = sum(w * out[i + k] for k, w in zip(range(-radius, radius + 1), weights))
            out = nxt
        # Keep loop boundary exact
        out[0] = vals[0]
        out[-1] = vals[-1]
        kinks_after = sum(1 for i in range(1, n - 1) if abs(out[i + 1] - 2.0 * out[i] + out[i - 1]) > threshold)
        if kinks_after < kinks_before:
            write_curve(act, 'rotation_euler', idx, out, f0)
            total_fixed += (kinks_before - kinks_after)
    if total_fixed:
        print(f'  [Smooth] {head_obj.name}: smoothed {total_fixed} sharp rotation kinks', flush=True)


def relax_penguini_apron_bows(objs):
    """Subtly drape Penguini's stiff horizontal apron bow loops & hanging ties downward/back."""
    for side, sign in (('L', -1.0), ('R', 1.0)):
        knot = objs.get(f'Apron knot.{side}')
        loop = objs.get(f'Apron bow loop.{side}')
        tie = objs.get(f'Apron hanging tie.{side}')
        if not (knot and loop and tie) or loop.type != 'MESH' or tie.type != 'MESH':
            continue
        k = knot.location.copy()
        for v in loop.data.vertices:
            rel = v.co - k
            w = smoothstep(0.025, 0.14, rel.length)
            if w <= 0.0:
                continue
            rot_down = Matrix.Rotation(math.radians(24.0 * sign * w), 3, 'Y')
            rot_back = Matrix.Rotation(math.radians(14.0 * sign * w), 3, 'Z')
            new_rel = rot_back @ (rot_down @ rel)
            new_rel.x *= (1.0 - 0.18 * w)
            v.co = k + new_rel
        loop.data.update()
        for v in tie.data.vertices:
            rel = v.co - k
            w = smoothstep(0.03, 0.18, rel.length)
            if w <= 0.0:
                continue
            rot_in = Matrix.Rotation(math.radians(-12.0 * sign * w), 3, 'Y')
            rot_back = Matrix.Rotation(math.radians(7.0 * sign * w), 3, 'Z')
            v.co = k + (rot_back @ (rot_in @ rel))
        tie.data.update()
    print('  [Apron] Relaxed Penguini apron bow loops & hanging ties', flush=True)


def polish_scene(scene_id, scene):
    """Apply Tier 1-2 polish and return optional export_f1 override (or None to use scene.frame_end)."""
    objs = scene.objects
    f0, f1 = scene.frame_start, scene.frame_end
    fps = scene.render.fps / scene.render.fps_base
    dt = 1.0 / fps
    export_f1 = None
    print(f'=== Polishing {scene_id} (frames {f0}..{f1} @ {fps:.1f}fps = {(f1-f0)/fps:.3f}s) ===', flush=True)

    if scene_id == 'cattatouille-picnic':
        add_chef_hat_spring(scene, objs['Head • rotate here'], objs['Chef hat • tilt'], f0, f1, dt, probe_z=1.05)
        close_stare_gaps(
            [objs['Gaze and blink • left'], objs['Gaze and blink • right']],
            objs.get('Happy eye • left'),
            f0, f1, fps, max_gap_sec=3.6, squash_x=1.04,
        )

    elif scene_id == 'pandacotta-banquet':
        head = objs['Head • rotate here']
        add_chef_hat_spring(scene, head, objs['Chef hat • tilt'], f0, f1, dt, probe_z=1.12)
        # Keep velvet inserts locked to their respective rounded ears
        reparent_keep_world(objs['Ear velvet -1'], objs['Rounded ear -1'])
        reparent_keep_world(objs['Ear velvet 1'], objs['Rounded ear 1'])
        add_ear_pair_spring(scene, head, objs['Rounded ear -1'], objs['Rounded ear 1'], f0, f1, dt, amp_roll_deg=4.8, amp_pitch_deg=3.2)
        add_tail_spring(scene, objs['Pandacotta'], [objs['Cotton tail']], f0, f1, dt, amp_pitch_deg=6.0, amp_yaw_deg=6.5)

    elif scene_id == 'owlfredo-kitchen-island':
        head = objs['Head • rotate here']
        add_chef_hat_spring(scene, head, objs['Chef hat • tilt'], f0, f1, dt, probe_z=1.12)
        piv_l = create_pivot_for(objs['Inner ear tuft -1'], 'Ear tuft pivot -1', Vector((-0.78, -0.35, 0.65)))
        piv_r = create_pivot_for(objs['Inner ear tuft 1'], 'Ear tuft pivot 1', Vector((0.78, -0.35, 0.65)))
        add_ear_pair_spring(scene, head, piv_l, piv_r, f0, f1, dt, amp_roll_deg=5.8, amp_pitch_deg=3.6)
        add_tail_spring(
            scene, objs['Body and clothing'],
            [objs['Tail plume -1'], objs['Tail plume 0'], objs['Tail plume 1']],
            f0, f1, dt, amp_pitch_deg=6.5, amp_yaw_deg=4.8,
        )
        close_stare_gaps(
            [objs['Eye aperture -1'], objs['Eye aperture 1']],
            objs.get('Smiling eyelid -1'),
            f0, f1, fps, max_gap_sec=3.6, squash_x=1.05,
        )

    elif scene_id == 'recipe-desk':
        add_chef_hat_spring(scene, objs['Head • rotate here'], objs['Chef hat • tilt'], f0, f1, dt, probe_z=0.95)
        add_chef_hat_spring(scene, objs['Head • rotate here.001'], objs['Chef hat • tilt.001'], f0, f1, dt, probe_z=1.05)
        piv_l = create_pivot_for(objs['Ear • left'], 'Cat ear pivot • left', Vector((-0.55, -0.02, 2.85)))
        piv_r = create_pivot_for(objs['Ear • right'], 'Cat ear pivot • right', Vector((0.55, -0.02, 2.85)))
        add_ear_pair_spring(scene, objs['Head • rotate here.001'], piv_l, piv_r, f0, f1, dt, amp_roll_deg=6.5, amp_pitch_deg=4.0)
        close_stare_gaps(
            [objs['Eye -1'], objs['Eye 1']],
            None,
            f0, f1, fps, max_gap_sec=3.5, squash_x=1.06,
        )
        smooth_head_kinks(objs['Head • rotate here'], f0, f1)
        smooth_head_kinks(objs['Head • rotate here.001'], f0, f1)
        relax_penguini_apron_bows(objs)

    elif scene_id == 'pandacotta-carbonara':
        # Hat, ears, and eyes are already carefully animated and verified by verify_contacts.py;
        # add subtle periodic cotton-tail bounce reacting to Pandacotta's walks and celebration hops.
        add_tail_spring(scene, objs['Pandacotta'], [objs['Cotton tail']], f0, f1, dt, amp_pitch_deg=6.0, amp_yaw_deg=6.5)

    elif scene_id == 'farmhouse-conversation':
        # Actions span 1..1441 (exact 60.0s hard loop); sample and export across 1..1441 while keeping blend frame_end=1440.
        loop_f1 = 1441
        export_f1 = loop_f1

        # All 5 mascots have static chef hats -> add calibrated periodic starched toque springs
        for mascot, probe_z in (
            ('Penguini', 0.95),
            ('Cattatouille', 1.05),
            ('Pandacotta', 1.12),
            ('Owlfredo', 1.12),
            ('Terrimisu', 1.31),
        ):
            add_chef_hat_spring(
                scene,
                objs[f'{mascot} | Head • rotate here'],
                objs[f'{mascot} | Chef hat • tilt'],
                f0, loop_f1, dt, probe_z=probe_z,
            )

        # Pandacotta ears (with velvet inserts) & cotton tail
        reparent_keep_world(objs['Pandacotta | Ear velvet -1'], objs['Pandacotta | Rounded ear -1'])
        reparent_keep_world(objs['Pandacotta | Ear velvet 1'], objs['Pandacotta | Rounded ear 1'])
        add_ear_pair_spring(
            scene, objs['Pandacotta | Head • rotate here'],
            objs['Pandacotta | Rounded ear -1'], objs['Pandacotta | Rounded ear 1'],
            f0, loop_f1, dt, amp_roll_deg=4.8, amp_pitch_deg=3.0,
        )
        add_tail_spring(
            scene, objs['Pandacotta | Seated torso • breathing'],
            [objs['Pandacotta | Cotton tail']],
            f0, loop_f1, dt, amp_pitch_deg=5.5, amp_yaw_deg=5.5,
        )

        # Owlfredo inner ear tufts & 3-plume tail
        owl_piv_l = create_pivot_for(objs['Owlfredo | Inner ear tuft -1'], 'Owlfredo | Ear tuft pivot -1', Vector((-0.78, -0.35, 0.65)))
        owl_piv_r = create_pivot_for(objs['Owlfredo | Inner ear tuft 1'], 'Owlfredo | Ear tuft pivot 1', Vector((0.78, -0.35, 0.65)))
        add_ear_pair_spring(
            scene, objs['Owlfredo | Head • rotate here'], owl_piv_l, owl_piv_r,
            f0, loop_f1, dt, amp_roll_deg=5.5, amp_pitch_deg=3.2,
        )
        add_tail_spring(
            scene, objs['Owlfredo | Seated torso • breathing'],
            [objs['Owlfredo | Tail plume -1'], objs['Owlfredo | Tail plume 0'], objs['Owlfredo | Tail plume 1']],
            f0, loop_f1, dt, amp_pitch_deg=5.5, amp_yaw_deg=4.5,
        )

        # Cattatouille ears & curled tail (in Head/Body parent space)
        cat_piv_l = create_pivot_for(objs['Cattatouille | Ear • left'], 'Cattatouille | Ear pivot • left', Vector((-0.55, -0.02, 0.50)))
        cat_piv_r = create_pivot_for(objs['Cattatouille | Ear • right'], 'Cattatouille | Ear pivot • right', Vector((0.55, -0.02, 0.50)))
        add_ear_pair_spring(
            scene, objs['Cattatouille | Head • rotate here'], cat_piv_l, cat_piv_r,
            f0, loop_f1, dt, amp_roll_deg=5.8, amp_pitch_deg=3.5,
        )
        cat_tail_piv = create_pivot_for(objs['Cattatouille | Tail • curled and ringed'], 'Cattatouille | Tail pivot', Vector((0.24, 0.32, 0.56)))
        add_tail_spring(
            scene, objs['Cattatouille | Seated torso • breathing'], [cat_tail_piv],
            f0, loop_f1, dt, amp_pitch_deg=5.2, amp_yaw_deg=5.8,
        )

        # Close 4.0-4.7s stare gaps across all 5 mascots while strictly respecting shape-key smiling eyelids
        for eye_pair, happy_name in (
            (('Penguini | Expression • open eye L', 'Penguini | Expression • open eye R'), 'Penguini | Smiling eyelid -1'),
            (('Cattatouille | Left blink', 'Cattatouille | Right blink'), 'Cattatouille | Smiling eyelid -1'),
            (('Pandacotta | Left blink', 'Pandacotta | Right blink'), 'Pandacotta | Smiling eyelid -1'),
            (('Owlfredo | Left blink', 'Owlfredo | Right blink'), 'Owlfredo | Smiling eyelid -1'),
            (('Terrimisu | Left blink', 'Terrimisu | Right blink'), 'Terrimisu | Smiling eyelid -1'),
        ):
            close_stare_gaps(
                [objs[eye_pair[0]], objs[eye_pair[1]]],
                objs.get(happy_name),
                f0, loop_f1, fps, max_gap_sec=3.5, squash_x=1.045,
            )

    elif scene_id == 'pandacotta-market-stand':
        # Both hats are already animated; animate Pandacotta's static ears & cotton tail and smooth Penguini's head kinks
        reparent_keep_world(objs['Pandacotta | Ear velvet -1'], objs['Pandacotta | Rounded ear -1'])
        reparent_keep_world(objs['Pandacotta | Ear velvet 1'], objs['Pandacotta | Rounded ear 1'])
        add_ear_pair_spring(
            scene, objs['Pandacotta | Head • rotate here'],
            objs['Pandacotta | Rounded ear -1'], objs['Pandacotta | Rounded ear 1'],
            f0, f1, dt, amp_roll_deg=5.0, amp_pitch_deg=3.2,
        )
        add_tail_spring(
            scene, objs['Pandacotta | Pandacotta'],
            [objs['Pandacotta | Cotton tail']],
            f0, f1, dt, amp_pitch_deg=6.0, amp_yaw_deg=6.5,
        )
        smooth_head_kinks(objs['Penguini | Head • rotate here'], f0, f1)

    elif scene_id == 'kitchen-journal':
        # Actions span 1..385 (exact 16.0s hard loop); keep blend frame_end=384, export 1..385 slid to 0..16.0s.
        loop_f1 = 385
        export_f1 = loop_f1
        add_chef_hat_spring(
            scene,
            objs['Penguini | Head • rotate here'],
            objs['Penguini | Chef hat • tilt'],
            f0, loop_f1, dt, probe_z=0.95,
        )
        close_stare_gaps(
            [objs['Penguini | Expression • open eye L'], objs['Penguini | Expression • open eye R']],
            objs.get('Penguini | Smiling eyelid -1'),
            f0, loop_f1, fps, max_gap_sec=3.5, squash_x=1.045,
        )

    elif scene_id == 'signature-recipe':
        # Fix floating Alternate open eyes (-0.068m forward) and Alternate smiling lids (-0.035m forward) in source blend
        # Keep Terrimisu's native eye at its original seated depth (already embedded 5.3cm) so downward glances never clip
        # Seat Terrimisu's Alternate open eye flush (-3mm embedded) so it neither floats nor pinches on oblique head turns
        for name in ('Alternate open eye', 'Alternate catchlight'):
            objs[name].location.y = 0.5550
        for name in ('Alternate open eye.001', 'Alternate catchlight.001'):
            objs[name].location.y = -objs['Expression | open eye.003'].location.y
        objs['Alternate smiling lid'].location.y = objs['Terrimisu | Eye • smiling wink'].location.y
        objs['Alternate smiling lid.001'].location.y = objs['Owlfredo | Winking eye'].location.y
        print('  [Eyes] Seated floating Alternate open eyes & smiling lids flush on Terrimisu and Owlfredo', flush=True)

        # Terrimisu chef hat (Owlfredo's hat is already animated)
        t_head = objs['Terrimisu | Head • rotate here']
        add_chef_hat_spring(scene, t_head, objs['Terrimisu | Chef hat • tilt'], f0, f1, dt, probe_z=1.31)
        # Terrimisu folded ears (base + drooping flap share hinge pivot matching terrimisu-cookie-study)
        t_ear_l = create_pivot_for(objs['Terrimisu | Left ear • folded base'], 'Terrimisu | Left ear hinge', Vector((-0.61, 0.06, 1.25)))
        reparent_keep_world(objs['Terrimisu | Left ear • drooping flap'], t_ear_l)
        t_ear_r = create_pivot_for(objs['Terrimisu | Right ear • folded base'], 'Terrimisu | Right ear hinge', Vector((0.61, 0.06, 1.25)))
        reparent_keep_world(objs['Terrimisu | Right ear • drooping flap'], t_ear_r)
        add_ear_pair_spring(scene, t_head, t_ear_l, t_ear_r, f0, f1, dt, amp_roll_deg=5.2, amp_pitch_deg=3.0)
        close_stare_gaps(
            [objs['Expression | open eye'], objs['Expression | open eye.001']],
            objs.get('Expression | curved eyelid'),
            f0, f1, fps, max_gap_sec=3.6, squash_x=1.045,
        )
        # Owlfredo inner ear tufts, 3-plume tail, and smooth head kinks
        o_head = objs['Owlfredo | Head • rotate here']
        o_piv_l = create_pivot_for(objs['Owlfredo | Inner ear tuft -1'], 'Owlfredo | Ear tuft pivot -1', Vector((-0.78, -0.35, 0.65)))
        o_piv_r = create_pivot_for(objs['Owlfredo | Inner ear tuft 1'], 'Owlfredo | Ear tuft pivot 1', Vector((0.78, -0.35, 0.65)))
        add_ear_pair_spring(scene, o_head, o_piv_l, o_piv_r, f0, f1, dt, amp_roll_deg=5.2, amp_pitch_deg=3.2)
        add_tail_spring(
            scene, objs['Owlfredo | Body and clothing'],
            [objs['Owlfredo | Tail plume -1'], objs['Owlfredo | Tail plume 0'], objs['Owlfredo | Tail plume 1']],
            f0, f1, dt, amp_pitch_deg=5.5, amp_yaw_deg=4.5,
        )
        smooth_head_kinks(o_head, f0, f1)

    elif scene_id == 'terrimisu-cookie-study':
        # Seat Terrimisu's bead eyes slightly deeper into the head to match farmhouse-conversation
        for name in ('Eye • dark amber', 'Eye • catchlight', 'Eye • dark amber • fellow eye', 'Eye • catchlight • fellow eye'):
            objs[name].location.y += 0.016
        print('  [Eyes] Seated Terrimisu eyes snugly into forehead', flush=True)

        # Ear hinges and tail wag are already animated; add starched chef-hat spring, blink stare closer, head smooth
        head = objs['Head • rotate here']
        add_chef_hat_spring(scene, head, objs['Chef hat • tilt'], f0, f1, dt, probe_z=1.31)
        close_stare_gaps(
            [objs['Eye aperture -1'], objs['Eye aperture 1']],
            None,
            f0, f1, fps, max_gap_sec=3.5, squash_x=1.05,
        )
        smooth_head_kinks(head, f0, f1)

    elif scene_id == 'owlfredo-pantry':
        head = objs['Head • rotate here']
        add_chef_hat_spring(scene, head, objs['Chef hat • tilt'], f0, f1, dt, probe_z=1.12)
        piv_l = create_pivot_for(objs['Inner ear tuft -1'], 'Ear tuft pivot -1', Vector((-0.78, -0.35, 0.65)))
        piv_r = create_pivot_for(objs['Inner ear tuft 1'], 'Ear tuft pivot 1', Vector((0.78, -0.35, 0.65)))
        add_ear_pair_spring(scene, head, piv_l, piv_r, f0, f1, dt, amp_roll_deg=5.5, amp_pitch_deg=3.4)
        add_tail_spring(
            scene, objs['Body and clothing'],
            [objs['Tail plume -1'], objs['Tail plume 0'], objs['Tail plume 1']],
            f0, f1, dt, amp_pitch_deg=6.0, amp_yaw_deg=4.5,
        )
        close_stare_gaps(
            [objs['Eye and glint | -1'], objs['Eye and glint | 1']],
            objs.get('Happy eye | curved lid 0'),
            f0, f1, fps, max_gap_sec=3.6, squash_x=1.05,
        )
        smooth_head_kinks(head, f0, f1)

    else:
        raise ValueError(f'Unknown scene_id: {scene_id}')

    return export_f1


def export_clean_glb(scene, out_glb, export_f1=None):
    studio = {o for c in bpy.data.collections if 'studio' in c.name.lower() for o in c.all_objects}
    bpy.ops.object.select_all(action='DESELECT')
    count = 0
    for o in scene.objects:
        if o in studio or o.type in {'CAMERA', 'LIGHT'}:
            continue
        o.select_set(True)
        count += 1
    orig_f1 = scene.frame_end
    if export_f1 is not None:
        scene.frame_end = export_f1
    try:
        scene.frame_set(scene.frame_start)
        bpy.ops.export_scene.gltf(
            filepath=str(out_glb),
            export_format='GLB',
            use_selection=True,
            export_apply=True,
            export_animations=True,
            export_force_sampling=True,
            export_frame_range=True,
            export_frame_step=1,
            export_anim_slide_to_zero=True,
            export_cameras=False,
            export_lights=False,
            export_animation_mode='SCENE',
            export_anim_scene_split_object=False,
        )
    finally:
        scene.frame_end = orig_f1
    print(f'  [Export] {count} objects (frames {scene.frame_start}..{export_f1 or orig_f1}) -> {out_glb}', flush=True)


def main():
    args = sys.argv[sys.argv.index('--') + 1:]
    scene_id, out_blend, out_glb = args[0], Path(args[1]), Path(args[2])
    scene = bpy.context.scene
    export_f1 = polish_scene(scene_id, scene)
    scene.frame_set(scene.frame_start)
    bpy.ops.wm.save_as_mainfile(filepath=str(out_blend), compress=True)
    export_clean_glb(scene, out_glb, export_f1=export_f1)
    print(f'DONE {scene_id}', flush=True)


if __name__ == '__main__':
    main()
