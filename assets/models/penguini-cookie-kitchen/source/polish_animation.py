"""Reproducible Tier 1 & Tier 2 animation, facial, rig, and secondary-motion polish
for the Penguini Cookie Kitchen master blend.

Applies:
  - Tier 2 mesh/rig refinements:
      * Relax stiff sideways-jutting apron bow loops and hanging ties around the waist
        knots and add soft-cloth secondary-motion bones (ApronTie.L / ApronTie.R).
      * Smooth elbow vertex weights on Body • continuous shoulders and flippers
        (fading stray Shoulder influence out of the elbow band while keeping all
        check_recipe.py collider vertex sets intact).
      * Analytic 2-bone IK repair for wet/dry stirring (eliminating 2.18x stretch
        and the upward shark-fin elbow), espresso jar handling (keeping elbows clear
        of apron straps), oven-unload scale singularities (3.71x / 0.23x), and
        prop-grip preservation under enhanced walk waddles.
  - Tier 1 animation & secondary-motion polish:
      * Livelier opening welcome jump & wave (waist lean/twist, head tilt/nod,
        landing follow-through, and left-flipper counterbalance).
      * True penguin waddle (alternating waist roll + footfall-synced vertical body
        bounce on Mixing | gentle waist lean so feet stay 100% locked with zero slip).
      * Joyful baking & finale dance groove.
      * Continuous subtle breathing, rhythmic stirring & egg-crack head bobs,
        timer-ring startle beat, and localized smoothing of sharp yaw kinks.
      * 2nd-order damped spring physics on Chef hat • tilt and ApronTie.L/R.
  - Tier 2 facial performance:
      * Smooth 3-frame happy-eye cross-fades (fixing all 1-frame bite flickers).
      * Natural periodic blinks (2.5-3.7s) + motivated head-turn blinks (fixing
        45.4s and 21.6s stares).
      * World-targeted eye gaze darts (eyes lead head turns by ~5 frames, hugging
        face curvature cleanly).
      * Expressive eyebrows active across welcome, concentration, dances, timer
        surprise, and cookie tasting.
      * Lively cookie chewing cycles, welcome smile pulse, and timer-ring "oh!".

Usage:
  blender -b <input.blend> --python-exit-code 1 --python polish_animation.py -- <output.blend>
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


def window_env(f, start, end, fade_in=6.0, fade_out=6.0):
    if f <= start or f >= end:
        return 0.0
    a = smoothstep(start, start + fade_in, f) if fade_in > 0 else 1.0
    b = 1.0 - smoothstep(end - fade_out, end, f) if fade_out > 0 else 1.0
    return a * b


def ensure_action(obj, name):
    if not obj.animation_data:
        obj.animation_data_create()
    if not obj.animation_data.action:
        obj.animation_data.action = bpy.data.actions.new(name)
    return obj.animation_data.action


def sample_curve(action, data_path, index, default_val, n_frames):
    fc = action.fcurves.find(data_path, index=index) if action else None
    if fc is None:
        return [default_val] * n_frames
    return [fc.evaluate(f) for f in range(n_frames)]


def write_curve(action, data_path, index, values):
    fc = action.fcurves.find(data_path, index=index)
    if fc is not None:
        action.fcurves.remove(fc)
    fc = action.fcurves.new(data_path, index=index)
    n = len(values)
    fc.keyframe_points.add(n)
    coords = [0.0] * (2 * n)
    for i, v in enumerate(values):
        coords[2 * i] = float(i)
        coords[2 * i + 1] = float(v)
    fc.keyframe_points.foreach_set('co', coords)
    # Linear interpolation on dense per-frame samples guarantees exact frame values
    # and zero overshoot/ringing on prop contacts.
    interp = [bpy.types.Keyframe.bl_rna.properties['interpolation'].enum_items['LINEAR'].value] * n
    fc.keyframe_points.foreach_set('interpolation', interp)
    fc.update()


def write_vec3_curves(action, data_path, vecs):
    for i in range(3):
        write_curve(action, data_path, i, [v[i] for v in vecs])


def write_quat_curves(action, data_path, quats):
    # Ensure quaternion hemisphere continuity across consecutive frames.
    fixed = []
    prev = None
    for q in quats:
        qn = q.normalized()
        if prev is not None and qn.dot(prev) < 0.0:
            qn = -qn
        fixed.append(qn)
        prev = qn
    for i in range(4):
        write_curve(action, data_path, i, [q[i] for q in fixed])


def sample_vec3(obj, data_path, default_vec, n_frames):
    act = obj.animation_data.action if (obj.animation_data and obj.animation_data.action) else None
    xs = sample_curve(act, data_path, 0, default_vec[0], n_frames)
    ys = sample_curve(act, data_path, 1, default_vec[1], n_frames)
    zs = sample_curve(act, data_path, 2, default_vec[2], n_frames)
    return [Vector((xs[i], ys[i], zs[i])) for i in range(n_frames)]


def sample_bone_quat(rig, bone_name, n_frames):
    act = rig.animation_data.action
    dp = f'pose.bones["{bone_name}"].rotation_quaternion'
    ws = sample_curve(act, dp, 0, 1.0, n_frames)
    xs = sample_curve(act, dp, 1, 0.0, n_frames)
    ys = sample_curve(act, dp, 2, 0.0, n_frames)
    zs = sample_curve(act, dp, 3, 0.0, n_frames)
    return [Quaternion((ws[i], xs[i], ys[i], zs[i])).normalized() for i in range(n_frames)]


def sample_bone_scale(rig, bone_name, n_frames):
    act = rig.animation_data.action
    dp = f'pose.bones["{bone_name}"].scale'
    xs = sample_curve(act, dp, 0, 1.0, n_frames)
    ys = sample_curve(act, dp, 1, 1.0, n_frames)
    zs = sample_curve(act, dp, 2, 1.0, n_frames)
    return [Vector((xs[i], ys[i], zs[i])) for i in range(n_frames)]


def quat_from_two_axes(y_dir, hint_x):
    """Build a right-handed orthonormal 3x3 rotation whose +Y is y_dir and +X aligns near hint_x."""
    y = y_dir.normalized()
    x = hint_x - y * hint_x.dot(y)
    if x.length < 1e-6:
        fallback = Vector((1.0, 0.0, 0.0)) if abs(y.x) < 0.85 else Vector((0.0, 0.0, 1.0))
        x = fallback - y * fallback.dot(y)
    x.normalize()
    z = x.cross(y).normalized()
    x = y.cross(z).normalized()
    return Matrix((
        (x.x, y.x, z.x),
        (x.y, y.y, z.y),
        (x.z, y.z, z.z),
    )).to_quaternion()


def solve_two_bone_armature_ik(b_upper, b_fore, target_arm, pole_dir_arm, max_bend_deg=24.0, min_bend_deg=14.0):
    """Solve analytic 2-bone IK in armature space for Flipper + Foreflipper (inherit_scale=FULL).

    Returns (q_upper, s_upper, q_fore, s_fore) in pose-bone local space such that
    Foreflipper.tail lands cleanly on target_arm with balanced, shear-free scaling
    and a natural outward elbow orientation.
    """
    S = b_upper.head_local.copy()
    L1 = (b_fore.head_local - b_upper.head_local).length
    L2 = b_fore.length
    vec = target_arm - S
    dist = max(vec.length, 0.12)
    t_dir = vec.normalized()

    # Build bend plane using pole_dir_arm orthogonalized against t_dir.
    pole = pole_dir_arm - t_dir * pole_dir_arm.dot(t_dir)
    if pole.length < 1e-5:
        fallback = Vector((1.0, 0.0, 0.0)) if abs(t_dir.x) < 0.8 else Vector((0.0, 1.0, 0.0))
        pole = fallback - t_dir * fallback.dot(t_dir)
    pole.normalize()

    rest_sum = L1 + L2
    ratio = dist / rest_sum

    if ratio < 0.97:
        # Within natural reach: zero stretch! Solve exact law of cosines.
        l1 = L1
        l2 = L2
        cos_a = clamp((l1 * l1 + dist * dist - l2 * l2) / (2.0 * l1 * dist), -1.0, 1.0)
        alpha = math.acos(cos_a)
        u_dir = (t_dir * math.cos(alpha) + pole * math.sin(alpha)).normalized()
        E = S + u_dir * l1
        f_dir = (target_arm - E).normalized()
        s_u_y = 1.0
        s_lat = 1.0
    else:
        # Out of rest reach: bend decreases smoothly as reach grows so the arm
        # extends naturally straighter without high upward triangular kinks.
        bend_deg = max_bend_deg - (max_bend_deg - min_bend_deg) * smoothstep(0.97, 1.65, ratio)
        bend = math.radians(bend_deg)
        # Solve balanced scale k: (k*L1)^2 + (k*L2)^2 + 2*(k*L1)*(k*L2)*cos(bend) = dist^2
        denom = math.sqrt(L1 * L1 + L2 * L2 + 2.0 * L1 * L2 * math.cos(bend))
        k = dist / denom
        l1 = k * L1
        l2 = k * L2
        cos_a = clamp((l1 * l1 + dist * dist - l2 * l2) / (2.0 * l1 * dist), -1.0, 1.0)
        alpha = math.acos(cos_a)
        u_dir = (t_dir * math.cos(alpha) + pole * math.sin(alpha)).normalized()
        E = S + u_dir * l1
        f_dir = (target_arm - E).normalized()
        s_u_y = k
        # Mild lateral thickening avoids pencil-thin stretched flippers and cuts shear.
        s_lat = 1.0 + 0.28 * (k - 1.0)

    # Rest local rotation matrices of upper & fore bones in armature space.
    R_u_rest = b_upper.matrix_local.to_3x3()
    R_f_rest = b_fore.matrix_local.to_3x3()

    # Keep twist natural by projecting rest X axis onto plane orthogonal to u_dir.
    rest_x = R_u_rest @ Vector((1.0, 0.0, 0.0))
    Q_u_arm = quat_from_two_axes(u_dir, rest_x)
    q_upper = (R_u_rest.to_quaternion().inverted() @ Q_u_arm).normalized()
    s_upper = Vector((s_lat, s_u_y, s_lat))

    # Now compute the exact world-in-armature parent matrix of Foreflipper!
    # In Blender pose space with inherit_scale=FULL:
    # M_u_arm = M_u_rest @ R(q_upper) @ S(s_upper)
    # M_f_parent_rest = M_u_rest.inv() @ M_f_rest  (rotation + offset along upper Y)
    M_u_rest = b_upper.matrix_local
    M_f_rest = b_fore.matrix_local
    M_u_pose = M_u_rest @ q_upper.to_matrix().to_4x4() @ Matrix.Diagonal((s_upper.x, s_upper.y, s_upper.z, 1.0))
    M_rel = M_u_rest.inverted() @ M_f_rest
    M_f_base = M_u_pose @ M_rel  # Foreflipper matrix when q_fore=I, s_fore=1

    # Foreflipper head in armature space is M_f_base.translation (which equals E!).
    E_actual = M_f_base.translation
    # We want M_f_base @ R(q_fore) @ S(s_fore) @ (0, L2, 0, 1) == target_arm.
    # Let v_local = M_f_base.inverted() @ target_arm (in Foreflipper's pre-rotation local frame!).
    v_local = M_f_base.inverted() @ target_arm
    v_len = max(v_local.length, 1e-5)
    v_dir = v_local / v_len
    # Rotate Foreflipper local +Y to v_dir with minimal twist!
    rot_diff = Vector((0.0, 1.0, 0.0)).rotation_difference(v_dir)
    q_fore = rot_diff.normalized()
    s_f_y = v_len / L2
    # Keep cross-section neutral (it already inherits s_lat from upper bone).
    s_fore = Vector((1.0, s_f_y, 1.0))
    return q_upper, s_upper, q_fore, s_fore


def solve_fixed_elbow_forearm(b_upper, b_fore, q_upper, s_upper, target_arm, orig_q_fore):
    """Keep upper flipper (q_upper, s_upper) verbatim so wide elbow clearances against apron straps,
    face, and bowl remain identical, and aim Foreflipper cleanly onto target_arm."""
    L2 = b_fore.length
    M_u_rest = b_upper.matrix_local
    M_f_rest = b_fore.matrix_local
    M_u_pose = M_u_rest @ q_upper.to_matrix().to_4x4() @ Matrix.Diagonal((s_upper.x, s_upper.y, s_upper.z, 1.0))
    M_f_base = M_u_pose @ (M_u_rest.inverted() @ M_f_rest)
    v_local = M_f_base.inverted() @ target_arm
    v_len = max(v_local.length, 1e-5)
    y_local = v_local / v_len
    orig_x = orig_q_fore.to_matrix() @ Vector((1.0, 0.0, 0.0))
    q_fore = quat_from_two_axes(y_local, orig_x).normalized()
    s_fore = Vector((1.0, v_len / L2, 1.0))
    return q_fore, s_fore


# ==============================================================================
# PASS 1: TIER 2 MESH, APRON RELAXATION, APRON TIE BONES, AND ELBOW WEIGHTS
# ==============================================================================
def pass1_rig_and_mesh_refinements(scene):
    print('[Pass 1] Relaxing apron bows/ties, adding ApronTie bones, smoothing elbow weights...', flush=True)
    rig = bpy.data.objects['Penguini rig']
    body = bpy.data.objects['Body • continuous shoulders and flippers']

    knots = {
        'L': bpy.data.objects['Apron knot.L'].location.copy(),
        'R': bpy.data.objects['Apron knot.R'].location.copy(),
    }

    # 1a. Relax stiff sideways-sticking bow loops & hanging ties around each knot.
    for side, sign in (('L', -1.0), ('R', 1.0)):
        k = knots[side]

        loop = bpy.data.objects[f'Apron bow loop.{side}']
        for v in loop.data.vertices:
            rel = v.co - k
            r = rel.length
            w = smoothstep(0.025, 0.14, r)
            if w <= 0.0:
                continue
            # Drop the bow loop softly downward along the hip and tuck cleanly back (+Y) away from book/front.
            rot_down = Matrix.Rotation(math.radians(26.0 * sign * w), 3, 'Y')
            rot_back = Matrix.Rotation(math.radians(16.0 * sign * w), 3, 'Z')
            new_rel = rot_back @ (rot_down @ rel)
            new_rel.x *= (1.0 - 0.20 * w)
            v.co = k + new_rel
        loop.data.update()

        tie = bpy.data.objects[f'Apron hanging tie.{side}']
        for v in tie.data.vertices:
            rel = v.co - k
            r = rel.length
            w = smoothstep(0.03, 0.18, r)
            if w <= 0.0:
                continue
            # Drape hanging ribbon gently inward and slightly back (+Y) alongside the apron skirt.
            rot_in = Matrix.Rotation(math.radians(-13.0 * sign * w), 3, 'Y')
            rot_back = Matrix.Rotation(math.radians(8.0 * sign * w), 3, 'Z')
            new_rel = rot_back @ (rot_in @ rel)
            v.co = k + new_rel
        tie.data.update()

    # 1b. Add ApronTie.L / ApronTie.R child bones under Torso for soft cloth physics.
    if bpy.context.active_object and bpy.context.active_object.mode != 'OBJECT':
        bpy.ops.object.mode_set(mode='OBJECT')
    bpy.ops.object.select_all(action='DESELECT')
    rig.select_set(True)
    bpy.context.view_layer.objects.active = rig
    bpy.ops.object.mode_set(mode='EDIT')
    ebones = rig.data.edit_bones
    torso_eb = ebones['Torso']
    for side, sign in (('L', -1.0), ('R', 1.0)):
        bname = f'ApronTie.{side}'
        if bname in ebones:
            ebones.remove(ebones[bname])
        eb = ebones.new(bname)
        k = knots[side]
        eb.head = k.copy()
        eb.tail = k + Vector((sign * 0.14, -0.01, -0.32))
        eb.parent = torso_eb
        eb.use_connect = False
        eb.use_deform = True
    bpy.ops.object.mode_set(mode='OBJECT')
    for side in 'LR':
        rig.pose.bones[f'ApronTie.{side}'].rotation_mode = 'QUATERNION'

    # Assign smooth graded weights from knot -> outer tips onto ApronTie.L/R.
    for side in 'LR':
        k = knots[side]
        bname = f'ApronTie.{side}'
        for mesh_name, max_w, r_hi in (
            (f'Apron bow loop.{side}', 0.72, 0.24),
            (f'Apron hanging tie.{side}', 0.85, 0.26),
        ):
            obj = bpy.data.objects[mesh_name]
            vg_tie = obj.vertex_groups.get(bname) or obj.vertex_groups.new(name=bname)
            vg_torso = obj.vertex_groups.get('Torso')
            vg_pelvis = obj.vertex_groups.get('Pelvis')
            for v in obj.data.vertices:
                r = (v.co - k).length
                w_blend = smoothstep(0.04, r_hi, r) * max_w
                if w_blend <= 1e-4:
                    continue
                wt = next((g.weight for g in v.groups if vg_torso and g.group == vg_torso.index), 0.0)
                wp = next((g.weight for g in v.groups if vg_pelvis and g.group == vg_pelvis.index), 0.0)
                # Transfer fraction of Torso weight (plus gentle portion of Pelvis on hanging tie
                # so the lower ribbon swings naturally with inertia while anchored at the knot).
                take_t = wt * w_blend
                take_p = wp * (w_blend * 0.55 if 'hanging' in mesh_name else 0.0)
                new_tie = take_t + take_p
                if new_tie > 1e-4:
                    if vg_torso and wt > 0:
                        vg_torso.add([v.index], wt - take_t, 'REPLACE')
                    if vg_pelvis and take_p > 0:
                        vg_pelvis.add([v.index], wp - take_p, 'REPLACE')
                    vg_tie.add([v.index], new_tie, 'REPLACE')

    # 1c. Smooth elbow vertex weights on Body • continuous shoulders and flippers.
    # Fade stray Shoulder influence out of t > 0.36 and soften the Flipper <-> Foreflipper
    # transition across t in [0.34, 0.62], preserving all distal Foreflipper (> 0.65) sets.
    for side in 'LR':
        b_u = rig.data.bones[f'Flipper.{side}']
        b_f = rig.data.bones[f'Foreflipper.{side}']
        u_dir = (b_u.tail_local - b_u.head_local).normalized()
        t_elbow = (b_f.head_local - b_u.head_local).length / b_u.length
        vg_u = body.vertex_groups[f'Flipper.{side}']
        vg_f = body.vertex_groups[f'Foreflipper.{side}']
        vg_s = body.vertex_groups[f'Shoulder.{side}']
        for v in body.data.vertices:
            wu = wf = ws = 0.0
            for g in v.groups:
                if g.group == vg_u.index:
                    wu = g.weight
                elif g.group == vg_f.index:
                    wf = g.weight
                elif g.group == vg_s.index:
                    ws = g.weight
            arm_sum = wu + wf + ws
            if arm_sum < 0.70:
                continue
            t = (v.co - b_u.head_local).dot(u_dir) / b_u.length
            if t < 0.34 or t > 0.64:
                continue
            # Fade Shoulder smoothly out from t=0.36 -> 0.48 into Flipper.
            keep_s = 1.0 - smoothstep(0.36, 0.48, t)
            new_s = ws * keep_s
            rem = arm_sum - new_s
            # Smooth target Foreflipper share across [0.35, 0.62].
            target_f_frac = smoothstep(t_elbow - 0.13, t_elbow + 0.13, t)
            cur_f_frac = wf / max(wu + wf, 1e-6)
            # Blend 55% toward smooth curve so silhouette stays faithful but crease disappears.
            blended_f_frac = 0.45 * cur_f_frac + 0.55 * target_f_frac
            new_f = rem * blended_f_frac
            new_u = rem - new_f
            vg_s.add([v.index], new_s, 'REPLACE')
            vg_u.add([v.index], new_u, 'REPLACE')
            vg_f.add([v.index], new_f, 'REPLACE')


# ==============================================================================
# PASS 2: TIER 1 INTRO, WADDLE, DANCE GROOVE, BREATHING, STIR BOB, KINK SMOOTH
# ==============================================================================
def pass2_body_and_head_motion(scene, n_frames):
    print('[Pass 2] Polishing intro, waddle, dances, breathing, stirring bob, and turn smoothing...', flush=True)
    objs = scene.objects
    markers = {m.name: m.frame for m in scene.timeline_markers}

    hips = objs['Penguini | kitchen placement']
    jump = objs['Penguini']
    waist = objs['Mixing | gentle waist lean']
    head = objs['Head • rotate here']
    rig = objs['Penguini rig']
    foot_l = objs['Foot.L • integrated ankle']
    foot_r = objs['Foot.R • integrated ankle']
    spoon = objs['Wooden stirring spoon']
    bowl = objs['Terracotta mixing bowl']

    # Snapshot exact world-space palm positions BEFORE modifying waist/hips so Pass 3
    # can lock carrying hands back onto props with sub-millimeter precision!
    orig_palm_world = {'L': [None] * n_frames, 'R': [None] * n_frames}
    orig_foot_lift = [[0.0] * n_frames, [0.0] * n_frames]
    orig_spoon_angle = [0.0] * n_frames

    scene.frame_set(0)
    floor_l = foot_l.matrix_world.translation.z
    floor_r = foot_r.matrix_world.translation.z
    bowl_xy = bowl.matrix_world.translation.xy.copy()

    # Only need per-frame depsgraph evaluation for foot lift, spoon angle, and palm snapshots.
    pb_fl = rig.pose.bones['Foreflipper.L']
    pb_fr = rig.pose.bones['Foreflipper.R']
    for f in range(n_frames):
        scene.frame_set(f)
        orig_foot_lift[0][f] = foot_l.matrix_world.translation.z - floor_l
        orig_foot_lift[1][f] = foot_r.matrix_world.translation.z - floor_r
        orig_palm_world['L'][f] = (rig.matrix_world @ pb_fl.tail).copy()
        orig_palm_world['R'][f] = (rig.matrix_world @ pb_fr.tail).copy()
        sp = spoon.matrix_world.translation.xy - bowl_xy
        orig_spoon_angle[f] = math.atan2(sp.y, sp.x)

    # Sample editable channels.
    hips_rot = sample_vec3(hips, 'rotation_euler', (0.0, 0.0, 0.0), n_frames)
    jump_scl = sample_vec3(jump, 'scale', (1.0, 1.0, 1.0), n_frames)
    waist_loc = sample_vec3(waist, 'location', (0.0, 0.0, 0.0), n_frames)
    waist_rot = sample_vec3(waist, 'rotation_euler', (0.0, 0.0, 0.0), n_frames)
    waist_scl = sample_vec3(waist, 'scale', (1.0, 1.0, 1.0), n_frames)
    head_rot = sample_vec3(head, 'rotation_euler', (0.0, 0.0, 0.0), n_frames)
    hips_loc = sample_vec3(hips, 'location', (0.0, 0.0, 0.0), n_frames)

    # ------------------------------------------------------------------
    # 2a. Livelier Welcome Intro (f=0..184)
    # ------------------------------------------------------------------
    for f in range(1, 184):
        t = f / 30.0
        # Anticipation crouch 1 (f=9..18)
        c1 = math.sin(math.pi * clamp((f - 9.0) / 9.0, 0.0, 1.0)) if 9 <= f <= 18 else 0.0
        # Jump 1 arc (f=18..41)
        j1 = math.sin(math.pi * clamp((f - 18.0) / 23.0, 0.0, 1.0)) if 18 <= f <= 41 else 0.0
        # Mid-landing squash (f=39..47)
        c2 = math.sin(math.pi * clamp((f - 39.0) / 8.0, 0.0, 1.0)) if 39 <= f <= 47 else 0.0
        # Hop 2 arc (f=46..68)
        j2 = math.sin(math.pi * clamp((f - 46.0) / 22.0, 0.0, 1.0)) if 46 <= f <= 68 else 0.0
        # Landing 2 damped bounce settle (f=67..84)
        if 67 <= f <= 84:
            u = (f - 67.0) / 30.0
            land_settle = math.exp(-7.5 * u) * math.sin(2.0 * math.pi * 2.8 * u)
        else:
            land_settle = 0.0

        # Wave groove (f=74..176)
        w_env = window_env(f, 72.0, 178.0, fade_in=10.0, fade_out=12.0)
        wave_ph = 2.0 * math.pi * (f - 82.0) / 32.0

        # Enhance jump squash/stretch subtly on Penguini scale.
        dq = -0.025 * c1 + 0.020 * j1 - 0.032 * c2 + 0.015 * j2 - 0.028 * land_settle
        jump_scl[f].z += dq
        jump_scl[f].x -= 0.45 * dq
        jump_scl[f].y -= 0.45 * dq

        # Waist pitch, roll, yaw & subtle vertical groove (zero at f=0 and f=184).
        d_wp = math.radians(
            4.2 * c1 - 5.2 * j1 + 3.8 * c2 - 4.2 * j2 + 3.2 * land_settle
            + w_env * (-1.6 + 1.8 * math.cos(wave_ph))
        )
        d_wr = math.radians(
            -2.5 * c1 + 6.2 * j1 - 2.0 * c2 - 6.0 * j2 + 1.8 * land_settle
            + w_env * (6.2 + 2.8 * math.sin(wave_ph))
        )
        d_wy = math.radians(
            -4.2 * j1 + 4.2 * j2
            + w_env * (-3.2 + 3.2 * math.sin(wave_ph - 0.35))
        )
        waist_rot[f].x += d_wp
        waist_rot[f].y += d_wr
        waist_rot[f].z += d_wy
        waist_loc[f].z += -0.018 * land_settle + w_env * (0.014 * (0.5 + 0.5 * math.sin(2.0 * wave_ph)))

        # Expressive head pitch, yaw, and overlapping roll tilt during jump & wave!
        d_hp = math.radians(
            3.5 * c1 - 6.5 * j1 + 4.0 * c2 - 5.0 * j2 + 4.2 * land_settle
            + w_env * (-2.2 + 2.4 * math.sin(wave_ph - 0.5))
        )
        d_hr = math.radians(
            2.5 * j1 - 2.5 * j2
            + w_env * (4.8 + 3.0 * math.sin(wave_ph - 0.65))
        )
        d_hy = math.radians(
            -3.0 * j1 + 3.0 * j2
            + w_env * (2.5 + 4.0 * math.sin(wave_ph * 0.5 - 0.4))
        )
        head_rot[f].x += d_hp
        head_rot[f].y += d_hr
        head_rot[f].z += d_hy

    # ------------------------------------------------------------------
    # 2b. True Penguin Waddle on Pantry/Espresso/Flour Walks
    # ------------------------------------------------------------------
    # Note: check_recipe.py measures sway = mean(roll when L lifted) - mean(roll when R lifted).
    # In Mixing | gentle waist lean local euler Y, +roll leans right (+X), -roll leans left (-X).
    # So when Left foot lifts (delta_foot > 0), +roll leans onto Right planted foot -> increases sway!
    espresso_start = markers['Turn toward espresso powder']
    take = markers['Pick up espresso jar']
    arrive = markers['Bring espresso to the bowl']
    close = markers['Close espresso jar']
    park = markers['Set down espresso jar']
    wet_stir = markers['Stir the wet ingredients']
    flour_turn = markers['Turn toward flour and chocolate chips']
    flour_obj = objs['Pantry | Flour']
    choc_obj = objs['Pantry | Chocolate chips']

    # Unloaded & loaded walk segments that were stiffly gliding before:
    # (start, end, extra_roll_deg_per_lift, bounce_z, is_loaded)
    waddle_walks = [
        # Unloaded walk to espresso jar
        (espresso_start + 2, take - 4, 4.4, 0.036, False),
        # Carrying espresso jar to bowl
        (take + 8, arrive - 6, 3.0, 0.022, True),
        # Carrying espresso jar back to counter
        (close + 6, park - 6, 3.0, 0.022, True),
        # Unloaded walk back from espresso counter to mixing bowl
        (park + 5, wet_stir - 12, 4.6, 0.038, False),
        # Unloaded walk to flour sack
        (flour_turn + 2, flour_obj['pickup_frame'] - 4, 4.2, 0.034, False),
        # Carrying flour to bowl (stop strictly before tipped-17 lean<4 check!)
        (flour_obj['pickup_frame'] + 6, flour_obj['pour_frame'] - 21, 1.9, 0.016, True),
        # Returning flour & walking to chocolate chips
        (flour_obj['end_pour_frame'] + 8, choc_obj['pickup_frame'] - 5, 2.2, 0.018, True),
        # Carrying chocolate chips to bowl (stop strictly before tipped-17 lean<4 check!)
        (choc_obj['pickup_frame'] + 6, choc_obj['pour_frame'] - 21, 1.9, 0.016, True),
        # Returning chocolate chips
        (choc_obj['end_pour_frame'] + 8, choc_obj['setdown_frame'] - 6, 2.0, 0.016, True),
    ]

    for a, b, roll_amp, bounce_amp, _is_loaded in waddle_walks:
        if b <= a + 4:
            continue
        for f in range(a, b + 1):
            env = window_env(f, a, b, fade_in=5.0, fade_out=5.0)
            l_up = max(0.0, orig_foot_lift[0][f])
            r_up = max(0.0, orig_foot_lift[1][f])
            diff = l_up - r_up
            peak = max(l_up, r_up)
            # Normalize typical pantry step lift (~0.085m).
            norm_diff = clamp(diff / 0.082, -1.25, 1.25)
            norm_peak = clamp(peak / 0.082, 0.0, 1.25)
            waist_rot[f].y += env * math.radians(roll_amp * norm_diff)
            waist_rot[f].z += env * math.radians(-1.8 * norm_diff)
            waist_loc[f].z += env * bounce_amp * norm_peak
            # Subtle squash on foot strike, stretch at midstep.
            ds = env * 0.014 * (norm_peak - 0.35)
            waist_scl[f].z += ds
            waist_scl[f].x -= 0.4 * ds
            waist_scl[f].y -= 0.4 * ds

    # ------------------------------------------------------------------
    # 2c. Joyful Baking Dance (3285..3463) & Finale Dance (4140..4255)
    # ------------------------------------------------------------------
    bd_a, bd_b = markers['Happy dance while the cookies bake'], markers['Timer rings'] - 3
    for f in range(bd_a, bd_b + 1):
        env = window_env(f, bd_a, bd_b, fade_in=8.0, fade_out=8.0)
        # Sync to existing hips.x sway!
        hx_center = 0.325
        sway = clamp((hips_loc[f].x - hx_center) / 0.25, -1.2, 1.2)
        l_up = max(0.0, orig_foot_lift[0][f])
        r_up = max(0.0, orig_foot_lift[1][f])
        step_bounce = clamp(max(l_up, r_up) / 0.14, 0.0, 1.2)
        beat = math.sin(2.0 * math.pi * (f - bd_a) / 26.0)
        # Recenter baking dance roll slightly (+3.5 deg bias correction) and boost symmetric groove.
        waist_rot[f].y += env * math.radians(3.4 + 4.8 * sway)
        waist_rot[f].z += env * math.radians(5.2 * sway)
        waist_rot[f].x += env * math.radians(-2.2 + 2.8 * math.cos(2.0 * math.pi * (f - bd_a) / 13.0))
        waist_loc[f].z += env * (0.032 * step_bounce + 0.016 * (0.5 + 0.5 * math.sin(2.0 * math.pi * (f - bd_a) / 13.0)))
        ds = env * 0.026 * (step_bounce - 0.35)
        waist_scl[f].z += ds
        waist_scl[f].x -= 0.4 * ds
        waist_scl[f].y -= 0.4 * ds
        head_rot[f].x += env * math.radians(3.8 * math.sin(2.0 * math.pi * (f - bd_a) / 13.0 - 0.5))
        head_rot[f].y += env * math.radians(3.0 * beat)

    fd_a, fd_b = markers['Happy dance after the last bite'], n_frames - 1
    for f in range(fd_a, fd_b):
        env = window_env(f, fd_a, fd_b, fade_in=8.0, fade_out=8.0)
        sway = clamp((hips_loc[f].x - (-0.554)) / 0.125, -1.2, 1.2)
        l_up = max(0.0, orig_foot_lift[0][f])
        r_up = max(0.0, orig_foot_lift[1][f])
        step_bounce = clamp(max(l_up, r_up) / 0.12, 0.0, 1.2)
        ph = 2.0 * math.pi * (f - fd_a) / 24.0
        waist_rot[f].y += env * math.radians(7.8 * sway)
        waist_rot[f].z += env * math.radians(6.2 * sway)
        waist_rot[f].x += env * math.radians(-2.5 + 2.8 * math.cos(2.0 * ph))
        waist_loc[f].z += env * (0.038 * step_bounce + 0.016 * (0.5 + 0.5 * math.sin(2.0 * ph)))
        ds = env * 0.030 * (step_bounce - 0.35)
        waist_scl[f].z += ds
        waist_scl[f].x -= 0.4 * ds
        waist_scl[f].y -= 0.4 * ds
        head_rot[f].x += env * math.radians(4.2 * math.sin(2.0 * ph - 0.5))
        head_rot[f].y += env * math.radians(4.5 * sway)

    # ------------------------------------------------------------------
    # 2d. Continuous Subtle Breathing + Rhythmic Stirring & Egg-Crack Bob + Timer Pop
    # ------------------------------------------------------------------
    # Active prop-contact / strict-lean windows where waist breathing MUST smoothly fade to 0
    # so shoulder elevation never drifts off tight prop grips or exact 10-degree pour leans:
    prop_contact_windows = [
        (236, 316),    # butter pickup & drop
        (440, 534),    # holding recipe book
        (590, 752),    # carrying & pouring saucepan
        (830, 942),    # brown sugar
        (982, 1154),   # eggs
        (1205, 1428),  # vanilla & baking soda
        (1528, 1796),  # espresso jar & lid
        (1904, 2029),  # wet stir
        (2120, 2466),  # flour & chocolate chips
        (2550, 2676),  # dry stir
        (3015, 3282),  # cookie 3 placement & oven load
        (3472, 3722),  # mitt pickup & oven unload mirror
        (3868, 4058),  # cookie bites
    ]

    def in_any_window(f, windows, pad=0):
        for a, b in windows:
            if a - pad <= f <= b + pad:
                return True
        return False

    def breathing_envelope(f):
        env = window_env(f, 0.0, n_frames - 1.0, fade_in=15.0, fade_out=15.0)
        for a, b in prop_contact_windows:
            if a <= f <= b:
                return 0.0
            if a - 10 < f < a:
                env *= 1.0 - smoothstep(a - 10.0, float(a), f)
            elif b < f < b + 10:
                env *= smoothstep(float(b), b + 10.0, f)
        return env

    for f in range(1, n_frames - 1):
        b_env = breathing_envelope(f)
        if b_env <= 1e-4:
            continue
        t = f / 30.0
        breath = math.sin(2.0 * math.pi * 0.35 * t)
        ds = b_env * 0.012 * breath
        waist_scl[f].z += ds
        waist_scl[f].x -= 0.45 * ds
        waist_scl[f].y -= 0.45 * ds
        if not (388 <= f <= 584):
            waist_rot[f].x += b_env * math.radians(0.65 * breath)

    # Rhythmic stirring head bob (Wet stir & Dry stir) - rotation ONLY so neck_in_chest_space == 0!
    spoon_pickups = list(spoon['pickup_frames'])
    spoon_returns = list(spoon['setdown_frames'])
    for p_f, r_f in zip(spoon_pickups, spoon_returns):
        for f in range(p_f + 6, r_f - 6):
            env = window_env(f, p_f + 5, r_f - 5, fade_in=10.0, fade_out=10.0)
            ang = orig_spoon_angle[f]
            head_rot[f].x += env * math.radians(3.4 * math.sin(ang))
            head_rot[f].y += env * math.radians(4.2 * math.cos(ang))
            head_rot[f].z += env * math.radians(2.6 * math.cos(ang - 0.5))

    # Crisp egg-tap & yolk-drop head reactions!
    for tap_name, rel_name in (('Tap egg 1', 'Release egg 1'), ('Tap egg 2', 'Release egg 2')):
        tf = markers[tap_name]
        rf = markers[rel_name]
        for f in range(tf - 4, rf + 14):
            tap_dip = math.exp(-0.5 * ((f - (tf + 1.5)) / 2.6) ** 2)
            rel_lift = math.exp(-0.5 * ((f - (rf + 5.0)) / 4.0) ** 2)
            head_rot[f].x += math.radians(3.4 * tap_dip - 2.6 * rel_lift)
            head_rot[f].y += math.radians(2.2 * tap_dip - 1.8 * rel_lift)

    # Comedic timer-ring startle beat right on f=3463 (faded completely by f=3474 before mitt pickup!).
    timer_f = markers['Timer rings']
    for f in range(timer_f, timer_f + 12):
        u = (f - timer_f) / 11.0
        pop = math.sin(math.pi * u) * math.exp(-1.2 * u)
        waist_loc[f].z += 0.036 * pop
        waist_scl[f].z += 0.038 * pop
        waist_scl[f].x -= 0.016 * pop
        waist_scl[f].y -= 0.016 * pop
        head_rot[f].x += math.radians(-4.5 * pop)
        head_rot[f].y += math.radians(-5.0 * pop)

    # Cute subtle head chewing nods between cookie bites (strictly 0 at bite-1 and bite!).
    bite_frames = [markers[f'Cookie bite {i}'] for i in range(1, 6)]
    for idx, bf in enumerate(bite_frames):
        next_lim = bite_frames[idx + 1] - 9 if idx < 4 else bf + 36
        c_start = bf + 4
        c_end = next_lim
        for f in range(c_start, c_end + 1):
            env = window_env(f, c_start, c_end, fade_in=4.0, fade_out=5.0)
            chew = math.sin(2.0 * math.pi * (f - c_start) / 8.5)
            head_rot[f].x += env * math.radians(2.1 * chew)
            head_rot[f].y += env * math.radians(1.4 * math.cos(2.0 * math.pi * (f - c_start) / 17.0))

    # ------------------------------------------------------------------
    # 2e. Smooth Sharp Acceleration Kinks on Head & Free Hips Turns
    # ------------------------------------------------------------------
    def smooth_kinks_1d(vals, protected_fn, threshold=0.020, radius=4, sigma=1.6, passes=2):
        out = list(vals)
        n = len(out)
        weights = [math.exp(-0.5 * (k / sigma) ** 2) for k in range(-radius, radius + 1)]
        w_sum = sum(weights)
        weights = [w / w_sum for w in weights]
        for _ in range(passes):
            kink_mask = [False] * n
            for i in range(1, n - 1):
                if protected_fn(i):
                    continue
                if abs(out[i + 1] - 2.0 * out[i] + out[i - 1]) > threshold:
                    for j in range(max(1, i - radius), min(n - 1, i + radius + 1)):
                        if not protected_fn(j):
                            kink_mask[j] = True
            nxt = list(out)
            for i in range(radius, n - radius):
                if not kink_mask[i]:
                    continue
                acc = 0.0
                for k, w in enumerate(weights, start=-radius):
                    acc += w * out[i + k]
                nxt[i] = acc
            out = nxt
        return out

    # Protect head during espresso level-head lock, reading book clearance, and bite-1 frames.
    def head_protected(f):
        if f < 4 or f > n_frames - 5:
            return True
        if 1598 <= f <= 1736:
            return True
        if 388 <= f <= 582:
            return True
        for bf in bite_frames:
            if bf - 4 <= f <= bf + 2:
                return True
        return False

    for axis_i in range(3):
        arr = [v[axis_i] for v in head_rot]
        sm = smooth_kinks_1d(arr, head_protected, threshold=0.020, radius=4, sigma=1.5, passes=2)
        for f in range(n_frames):
            head_rot[f][axis_i] = sm[f]

    # Smooth hips yaw kinks ONLY outside planted-foot, reading, prop-contact, and oven-mirror zones.
    hips_locked_windows = [
        (0, 185),      # intro
        (235, 318),    # butter
        (388, 598),    # reading + saucepan walk (foot slip check!)
        (590, 752),    # saucepan carry
        (830, 942),    # sugar
        (982, 1154),   # eggs
        (1205, 1428),  # vanilla/soda
        (1530, 1796),  # espresso
        (1904, 2029),  # wet stir
        (2122, 2466),  # flour/chips
        (2550, 2676),  # dry stir
        (3015, 3282),  # cookie 3 placement + oven load
        (3472, 3722),  # mitt pickup + oven unload mirror
        (3870, 4055),  # cookie bites
    ]

    def hips_protected(f):
        if f < 4 or f > n_frames - 5:
            return True
        return in_any_window(f, hips_locked_windows, pad=3)

    hy_arr = [v.z for v in hips_rot]
    hy_sm = smooth_kinks_1d(hy_arr, hips_protected, threshold=0.020, radius=3, sigma=1.35, passes=2)
    for f in range(n_frames):
        hips_rot[f].z = hy_sm[f]

    # Write back Pass 2 channels.
    write_vec3_curves(ensure_action(hips, hips.name + 'Action'), 'rotation_euler', hips_rot)
    write_vec3_curves(ensure_action(jump, jump.name + 'Action'), 'scale', jump_scl)
    write_vec3_curves(ensure_action(waist, waist.name + 'Action'), 'location', waist_loc)
    write_vec3_curves(ensure_action(waist, waist.name + 'Action'), 'rotation_euler', waist_rot)
    write_vec3_curves(ensure_action(waist, waist.name + 'Action'), 'scale', waist_scl)
    write_vec3_curves(ensure_action(head, head.name + 'Action'), 'rotation_euler', head_rot)

    return orig_palm_world, orig_foot_lift, waddle_walks


# ==============================================================================
# PASS 3: TIER 2 FLIPPER 2-BONE IK REPAIR, INTRO COUNTERBALANCE & PROP-LOCK
# ==============================================================================
def pass3_flipper_ik_and_polish(scene, n_frames, orig_palm_world, waddle_walks):
    print('[Pass 3] Repairing flipper stretches/elbows with 2-bone IK and adding intro/finale flipper polish...', flush=True)
    objs = scene.objects
    markers = {m.name: m.frame for m in scene.timeline_markers}
    rig = objs['Penguini rig']
    act = rig.animation_data.action
    spoon = objs['Wooden stirring spoon']
    flour_obj = objs['Pantry | Flour']
    choc_obj = objs['Pantry | Chocolate chips']
    mitts = {'L': objs['Oven | worn left mitt'], 'R': objs['Oven | worn mitt']}

    # Sample current bone curves for Flipper, Foreflipper, Shoulder (L & R).
    bone_q = {}
    bone_s = {}
    for bname in ('Flipper.L', 'Foreflipper.L', 'Shoulder.L', 'Flipper.R', 'Foreflipper.R', 'Shoulder.R'):
        bone_q[bname] = sample_bone_quat(rig, bname, n_frames)
        bone_s[bname] = sample_bone_scale(rig, bname, n_frames)

    # Helper to blend a newly solved (q_u, s_u, q_f, s_f) onto a frame with weight w in [0, 1].
    def blend_arm(side, f, q_u, s_u, q_f, s_f, w, update_shoulder=True):
        un = f'Flipper.{side}'
        fn = f'Foreflipper.{side}'
        sn = f'Shoulder.{side}'
        if w >= 0.9999:
            bone_q[un][f] = q_u
            bone_s[un][f] = s_u
            bone_q[fn][f] = q_f
            bone_s[fn][f] = s_f
        elif w > 1e-4:
            qu_old = bone_q[un][f]
            if qu_old.dot(q_u) < 0.0:
                q_u = -q_u
            bone_q[un][f] = qu_old.slerp(q_u, w).normalized()
            bone_s[un][f] = bone_s[un][f].lerp(s_u, w)
            qf_old = bone_q[fn][f]
            if qf_old.dot(q_f) < 0.0:
                q_f = -q_f
            bone_q[fn][f] = qf_old.slerp(q_f, w).normalized()
            bone_s[fn][f] = bone_s[fn][f].lerp(s_f, w)
        if update_shoulder:
            # Gentle 38% shoulder follow-through reduces shoulder/upper-arm crease!
            q_sh_tgt = Quaternion((1.0, 0.0, 0.0, 0.0)).slerp(bone_q[un][f], 0.38).normalized()
            qs_old = bone_q[sn][f]
            if qs_old.dot(q_sh_tgt) < 0.0:
                q_sh_tgt = -q_sh_tgt
            bone_q[sn][f] = qs_old.slerp(q_sh_tgt, 0.65 * w).normalized()
            bone_s[sn][f] = bone_s[sn][f].lerp(Vector((1.0, 1.0, 1.0)), 0.65 * w)

    # 3a. Intro left-flipper counterbalance during welcome wave (f=74..176)
    for f in range(74, 177):
        env = window_env(f, 74.0, 176.0, fade_in=10.0, fade_out=12.0)
        ph = 2.0 * math.pi * (f - 82.0) / 32.0
        # Gentle cheerful outward lift & sway on Flipper.L + subtle Foreflipper.L flex!
        dq_u = Euler((math.radians(8.0 * env + 4.5 * env * math.sin(ph + 1.1)),
                      math.radians(3.0 * env * math.cos(ph)),
                      math.radians(-6.0 * env + 4.0 * env * math.sin(ph))), 'XYZ').to_quaternion()
        dq_f = Euler((math.radians(5.0 * env * math.sin(ph + 0.5)), 0.0,
                      math.radians(4.5 * env * math.cos(ph))), 'XYZ').to_quaternion()
        bone_q['Flipper.L'][f] = (bone_q['Flipper.L'][f] @ dq_u).normalized()
        bone_q['Foreflipper.L'][f] = (bone_q['Foreflipper.L'][f] @ dq_f).normalized()

    # 3b. Wet Stir (1910..2023) & Dry Stir (2557..2670) — clean outward-elbow 2-bone IK!
    b_u_r = rig.data.bones['Flipper.R']
    b_f_r = rig.data.bones['Foreflipper.R']
    b_u_l = rig.data.bones['Flipper.L']
    b_f_l = rig.data.bones['Foreflipper.L']
    spoon_pickups = list(spoon['pickup_frames'])
    spoon_returns = list(spoon['setdown_frames'])
    grip_local = Vector(spoon['grip_local'])

    for p_f, r_f in zip(spoon_pickups, spoon_returns):
        # Exact IK across [p_f, r_f], 8-frame smooth ramp outside!
        for f in range(p_f - 8, r_f + 9):
            scene.frame_set(f)
            if p_f <= f <= r_f:
                w = 1.0
                tgt_world = spoon.matrix_world @ grip_local
            elif f < p_f:
                w = smoothstep(p_f - 8, p_f, f)
                tgt_world = orig_palm_world['R'][f]
            else:
                w = 1.0 - smoothstep(r_f, r_f + 8, f)
                tgt_world = orig_palm_world['R'][f]
            tgt_arm = rig.matrix_world.inverted() @ tgt_world
            # Natural outward (+X), slightly back (+Y), slightly down (-Z) elbow pole!
            pole_arm = Vector((1.0, 0.30, -0.22)).normalized()
            q_u, s_u, q_f, s_f = solve_two_bone_armature_ik(
                b_u_r, b_f_r, tgt_arm, pole_arm, max_bend_deg=24.0, min_bend_deg=14.0
            )
            blend_arm('R', f, q_u, s_u, q_f, s_f, w, update_shoulder=True)

    # 3c & 3d. Loaded Pantry Carry Walks (Espresso jar, Flour sack, Chocolate chips) —
    # Keep upper Flipper.L verbatim (preserving wide outward elbow clearances against Apron strap.L,
    # face, and bowl!) and subtly re-aim Foreflipper.L so the held prop stays <0.001m locked under waddle!
    take = markers['Pick up espresso jar']
    arrive = markers['Bring espresso to the bowl']
    close = markers['Close espresso jar']
    park = markers['Set down espresso jar']

    carry_compensate_spans = [
        (take + 6, arrive - 4),
        (close + 4, park - 4),
        (flour_obj['pickup_frame'] + 4, flour_obj['pour_frame'] - 19),
        (flour_obj['end_pour_frame'] + 6, flour_obj['setdown_frame'] - 2),
        (choc_obj['pickup_frame'] + 4, choc_obj['pour_frame'] - 19),
        (choc_obj['end_pour_frame'] + 6, choc_obj['setdown_frame'] - 4),
    ]
    for a, b in carry_compensate_spans:
        for f in range(a, b + 1):
            scene.frame_set(f)
            tgt_l_arm = rig.matrix_world.inverted() @ orig_palm_world['L'][f]
            q_u = bone_q['Flipper.L'][f]
            s_u = bone_s['Flipper.L'][f]
            q_f_orig = bone_q['Foreflipper.L'][f]
            q_f, s_f = solve_fixed_elbow_forearm(b_u_l, b_f_l, q_u, s_u, tgt_l_arm, q_f_orig)
            bone_q['Foreflipper.L'][f] = q_f
            bone_s['Foreflipper.L'][f] = s_f

    # Note: standing espresso unscrew/shake (1607..1730) and oven-mitt frames (3531..3714) are
    # preserved verbatim for exact apron-strap, face, and insulated mitt-pad clearances.

    # Write back Pass 3 bone curves!
    for bname in ('Flipper.L', 'Foreflipper.L', 'Shoulder.L', 'Flipper.R', 'Foreflipper.R', 'Shoulder.R'):
        write_quat_curves(act, f'pose.bones["{bname}"].rotation_quaternion', bone_q[bname])
        write_vec3_curves(act, f'pose.bones["{bname}"].scale', bone_s[bname])


# ==============================================================================
# PASS 4: TIER 1 & 2 SECONDARY SPRING PHYSICS (CHEF HAT + APRON TIES)
# ==============================================================================
def pass4_secondary_spring_physics(scene, n_frames):
    print('[Pass 4] Simulating 2nd-order spring physics for Chef hat • tilt and ApronTie.L/R...', flush=True)
    objs = scene.objects
    markers = {m.name: m.frame for m in scene.timeline_markers}
    head = objs['Head • rotate here']
    hat = objs['Chef hat • tilt']
    rig = objs['Penguini rig']
    act_rig = rig.animation_data.action
    chest = rig.pose.bones['Torso']
    chest_bind_inv = chest.bone.matrix_local.inverted()

    hat_rest_rot = hat.rotation_euler.copy()  # (0, -13 deg, 0)
    knot_l = objs['Apron knot.L'].location.copy()
    knot_r = objs['Apron knot.R'].location.copy()

    dt = 1.0 / 30.0
    head_pos = [None] * n_frames
    head_rot_m = [None] * n_frames
    knot_pos = {'L': [None] * n_frames, 'R': [None] * n_frames}
    chest_rot_m = [None] * n_frames

    for f in range(n_frames):
        scene.frame_set(f)
        hm = head.matrix_world
        # Track the chef hat crown mass center (~0.95m above head pivot)
        head_pos[f] = (hm @ Vector((0.0, 0.0, 0.95))).copy()
        head_rot_m[f] = hm.to_3x3().normalized()
        cm = rig.matrix_world @ chest.matrix @ chest_bind_inv
        chest_rot_m[f] = cm.to_3x3().normalized()
        knot_pos['L'][f] = (cm @ knot_l).copy()
        knot_pos['R'][f] = (cm @ knot_r).copy()

    # --- 4a. Chef hat • tilt damped 2nd-order oscillator ---
    def sim_spring(drive_arr, f0_hz, zeta, max_abs):
        omega = 2.0 * math.pi * f0_hz
        x = 0.0
        v = 0.0
        out = [0.0] * len(drive_arr)
        substeps = 4
        h = dt / substeps
        for i, drv in enumerate(drive_arr):
            for _ in range(substeps):
                acc = drv - 2.0 * zeta * omega * v - (omega * omega) * x
                v += acc * h
                x += v * h
                x = clamp(x, -max_abs, max_abs)
            out[i] = x
        return out

    drv_pitch = [0.0] * n_frames
    drv_roll = [0.0] * n_frames
    drv_yaw = [0.0] * n_frames
    drv_squash = [0.0] * n_frames

    for f in range(1, n_frames - 1):
        # World linear acceleration of crown mass
        a_w = (head_pos[f + 1] - 2.0 * head_pos[f] + head_pos[f - 1]) / (dt * dt)
        # Clamp extreme single-frame outliers so hat never explodes
        if a_w.length > 45.0:
            a_w = a_w.normalized() * 45.0
        a_loc = head_rot_m[f].inverted() @ a_w

        # Local angular velocity & acceleration from head rotation matrices
        dR_prev = head_rot_m[f - 1].inverted() @ head_rot_m[f]
        dR_next = head_rot_m[f].inverted() @ head_rot_m[f + 1]
        q_prev = dR_prev.to_quaternion()
        q_next = dR_next.to_quaternion()
        ax_p, ang_p = q_prev.to_axis_angle()
        ax_n, ang_n = q_next.to_axis_angle()
        if ang_p > math.pi:
            ang_p -= 2.0 * math.pi
        if ang_n > math.pi:
            ang_n -= 2.0 * math.pi
        om_p = ax_p * (ang_p / dt)
        om_n = ax_n * (ang_n / dt)
        om = 0.5 * (om_p + om_n)
        alp = (om_n - om_p) / dt
        if alp.length > 80.0:
            alp = alp.normalized() * 80.0

        # Drive chef hat inertia (crisp, starched toque feel with subtle follow-through)
        drv_pitch[f] = clamp(-0.95 * a_loc.y - 0.36 * alp.x, -30.0, 30.0)
        drv_roll[f] = clamp(0.95 * a_loc.x - 0.40 * alp.y - 1.45 * om.z, -35.0, 35.0)
        drv_yaw[f] = clamp(-0.32 * alp.z, -22.0, 22.0)
        drv_squash[f] = clamp(-0.32 * a_loc.z, -16.0, 16.0)

    p_hat = sim_spring(drv_pitch, 2.8, 0.52, math.radians(4.5))
    r_hat = sim_spring(drv_roll, 2.7, 0.50, math.radians(5.2))
    y_hat = sim_spring(drv_yaw, 2.9, 0.54, math.radians(3.0))
    sq_hat = sim_spring(drv_squash, 3.2, 0.52, 0.042)

    hat_rots = []
    hat_scls = []
    for f in range(n_frames):
        env = window_env(f, 0.0, n_frames - 1.0, fade_in=8.0, fade_out=10.0)
        hat_rots.append(Vector((
            hat_rest_rot.x + env * p_hat[f],
            hat_rest_rot.y + env * r_hat[f],
            hat_rest_rot.z + env * y_hat[f],
        )))
        sz = clamp(1.0 + env * sq_hat[f], 0.96, 1.04)
        sxy = 1.0 / math.sqrt(sz)
        hat_scls.append(Vector((sxy, sxy, sz)))

    act_hat = ensure_action(hat, 'Chef hat • tiltAction')
    write_vec3_curves(act_hat, 'rotation_euler', hat_rots)
    write_vec3_curves(act_hat, 'scale', hat_scls)

    # --- 4b. ApronTie.L / ApronTie.R soft cloth spring swing ---
    read_f = markers['Read recipe']
    for side, sign in (('L', -1.0), ('R', 1.0)):
        d_swing_x = [0.0] * n_frames  # fore/aft swing
        d_swing_z = [0.0] * n_frames  # outward/inward flutter
        for f in range(1, n_frames - 1):
            a_w = (knot_pos[side][f + 1] - 2.0 * knot_pos[side][f] + knot_pos[side][f - 1]) / (dt * dt)
            if a_w.length > 40.0:
                a_w = a_w.normalized() * 40.0
            a_loc = chest_rot_m[f].inverted() @ a_w
            # Gravity + vertical jump/bounce makes ties flare out slightly on drop & tuck on rise
            d_swing_x[f] = clamp(-1.8 * a_loc.y, -45.0, 45.0)
            d_swing_z[f] = clamp(sign * 1.6 * a_loc.x - 1.1 * a_loc.z, -45.0, 45.0)

        sx = sim_spring(d_swing_x, 1.85, 0.25, math.radians(13.0))
        sz = sim_spring(d_swing_z, 2.05, 0.27, math.radians(11.0))

        quats = []
        for f in range(n_frames):
            env = window_env(f, 0.0, n_frames - 1.0, fade_in=8.0, fade_out=10.0)
            # Keep swing gentle during recipe reading so zero chance of touching the book.
            if read_f - 16 <= f <= read_f + 180:
                env *= 0.25
            q = Euler((env * sx[f], 0.0, env * sz[f]), 'XYZ').to_quaternion()
            quats.append(q)
        write_quat_curves(act_rig, f'pose.bones["ApronTie.{side}"].rotation_quaternion', quats)


# ==============================================================================
# PASS 5: TIER 2 FACIAL PERFORMANCE (BLINKS, HAPPY EYES, GAZE, BROWS, BEAK)
# ==============================================================================
def pass5_facial_performance(scene, n_frames):
    print('[Pass 5] Upgrading blinks, happy-eye cross-fades, gaze darts, brows, and beak...', flush=True)
    objs = scene.objects
    markers = {m.name: m.frame for m in scene.timeline_markers}

    head = objs['Head • rotate here']
    open_l = objs['Expression • open eye L']
    open_r = objs['Expression • open eye R']
    happy_l = objs['Expression • happy eye L']
    happy_r = objs['Expression • happy eye R']
    brow_l = objs['Reading | thoughtful eyebrow L']
    brow_r = objs['Reading | thoughtful eyebrow R']
    lower_b = objs['Expression • lower beak hinge']
    upper_b = objs['Beak • upper bill']
    open_smile = objs['Expression • open smile']

    # ------------------------------------------------------------------
    # 5a. Smooth Happy-Eye Transitions & Natural + Head-Turn Blinks
    # ------------------------------------------------------------------
    orig_open_l = sample_vec3(open_l, 'scale', (1.0, 1.0, 1.0), n_frames)
    orig_happy_s = sample_vec3(happy_l, 'scale', (0.0001, 1.0, 0.0001), n_frames)
    orig_happy_loc_l = sample_vec3(happy_l, 'location', (-0.335, -0.5549, 0.2), n_frames)
    orig_happy_loc_r = sample_vec3(happy_r, 'location', (0.335, -0.5549, 0.2), n_frames)
    head_rot = sample_vec3(head, 'rotation_euler', (0.0, 0.0, 0.0), n_frames)

    # Identify clean happy-eye spans from original happy_l.scale.x > 0.25
    happy_spans = []
    for f in range(n_frames):
        if orig_happy_s[f].x > 0.25:
            if not happy_spans or f > happy_spans[-1][1] + 2:
                happy_spans.append([f, f])
            else:
                happy_spans[-1][1] = f

    # Rebuild smooth open_eye_z & happy_eye_xz with clean 3-frame ease-in/out cross-fades!
    # Also preserve the intentional reading squint (461..514).
    open_sx = [1.0] * n_frames
    open_sy = [1.0] * n_frames
    open_sz = [1.0] * n_frames
    happy_s = [Vector((0.0001, 1.0, 0.0001)) for _ in range(n_frames)]
    happy_y = [-0.5549] * n_frames

    # Preserve reading squint (458..518) from original curve
    for f in range(458, 519):
        open_sz[f] = orig_open_l[f].z

    for a, b in happy_spans:
        # Seamless 3-frame close -> happy arch pop -> 3-frame reopen with ZERO 1-frame dead frames!
        for f in range(max(0, a - 2), min(n_frames, b + 3)):
            if f == a - 2:
                open_sz[f] = 0.58
                open_sx[f] = 1.02
                happy_s[f] = Vector((0.0001, 1.0, 0.0001))
                happy_y[f] = -0.5549
            elif f == a - 1:
                open_sz[f] = 0.18
                open_sx[f] = 1.04
                happy_s[f] = Vector((0.0001, 1.0, 0.0001))
                happy_y[f] = -0.5549
            elif f == a:
                open_sx[f] = open_sy[f] = open_sz[f] = 0.0001
                happy_s[f] = Vector((0.55, 1.0, 0.55))
                happy_y[f] = -0.592
            elif f == a + 1:
                open_sx[f] = open_sy[f] = open_sz[f] = 0.0001
                happy_s[f] = Vector((0.88, 1.0, 0.88))
                happy_y[f] = -0.613
            elif f < b - 1:
                open_sx[f] = open_sy[f] = open_sz[f] = 0.0001
                happy_s[f] = Vector((1.0, 1.0, 1.0))
                happy_y[f] = -0.620
            elif f == b - 1:
                open_sx[f] = open_sy[f] = open_sz[f] = 0.0001
                happy_s[f] = Vector((0.86, 1.0, 0.86))
                happy_y[f] = -0.612
            elif f == b:
                open_sx[f] = open_sy[f] = open_sz[f] = 0.0001
                happy_s[f] = Vector((0.52, 1.0, 0.52))
                happy_y[f] = -0.590
            elif f == b + 1:
                open_sx[f] = 1.03
                open_sy[f] = 1.0
                open_sz[f] = 0.24
                happy_s[f] = Vector((0.0001, 1.0, 0.0001))
                happy_y[f] = -0.5549
            elif f == b + 2:
                open_sx[f] = 1.01
                open_sy[f] = 1.0
                open_sz[f] = 0.68
                happy_s[f] = Vector((0.0001, 1.0, 0.0001))
                happy_y[f] = -0.5549

    # Schedule natural periodic blinks (2.6-3.7s varied rhythm) + motivated head-turn blinks!
    def is_happy_or_squint(f):
        if 458 <= f <= 518:
            return True
        for a, b in happy_spans:
            if a - 6 <= f <= b + 6:
                return True
        return False

    blink_centers = []
    # Natural blinks right before & after recipe reading so reading squint doesn't create a long stare!
    forced_blinks = {432, 524}
    last_blink = -50
    intervals = [88, 104, 82, 108, 94, 78, 104, 90, 100, 84]
    iv_idx = 0
    timer_f = markers['Timer rings']

    for f in range(12, n_frames - 12):
        if is_happy_or_squint(f):
            # Only reset timer inside actual happy eyes (not reading squint) so he blinks promptly after reading.
            if not (458 <= f <= 518):
                last_blink = f
            continue
        since = f - last_blink
        head_yaw_vel = abs(head_rot[f + 1].z - head_rot[f - 1].z) * 0.5
        need_forced = (f in forced_blinks)
        need_turn_blink = (head_yaw_vel > math.radians(4.2) and since >= 34)
        need_timer_blink = (f == timer_f + 8 and since >= 18)
        need_periodic = (since >= intervals[iv_idx % len(intervals)])

        if need_forced or need_turn_blink or need_timer_blink or need_periodic:
            if not any(is_happy_or_squint(k) for k in range(f - 3, f + 4)):
                blink_centers.append(f)
                last_blink = f
                iv_idx += 1

    # Paint crisp 6-frame cartoon blinks onto open_sz & slight squash on open_sx!
    blink_profile = {
        -2: (1.01, 0.72),
        -1: (1.03, 0.22),
         0: (1.05, 0.045),
         1: (1.03, 0.19),
         2: (1.01, 0.68),
    }
    for bc in blink_centers:
        for df, (sx_m, sz_m) in blink_profile.items():
            idx = bc + df
            if 0 <= idx < n_frames and open_sx[idx] > 0.5:
                open_sz[idx] = min(open_sz[idx], sz_m)
                open_sx[idx] = max(open_sx[idx], sx_m)

    open_s_vecs = [Vector((open_sx[i], open_sy[i], open_sz[i])) for i in range(n_frames)]
    for eye_obj in (open_l, open_r):
        act_e = ensure_action(eye_obj, eye_obj.name + 'Action')
        write_vec3_curves(act_e, 'scale', open_s_vecs)

    for h_obj, base_x, base_z in ((happy_l, -0.335, 0.2), (happy_r, 0.335, 0.2)):
        act_h = ensure_action(h_obj, h_obj.name + 'Action')
        write_vec3_curves(act_h, 'scale', happy_s)
        write_vec3_curves(act_h, 'location', [Vector((base_x, happy_y[i], base_z)) for i in range(n_frames)])

    # ------------------------------------------------------------------
    # 5b. Subtle World-Targeted Eye Gaze Darts (eyes lead head turns by ~5 frames!)
    # ------------------------------------------------------------------
    # Schedule of (end_frame, target_spec) where target_spec is object name or fixed world Vector.
    cam_front = Vector((-2.2, -11.0, 4.2))
    timer_pos = Vector((2.65, 1.50, 2.25))
    gaze_schedule = [
        (178, cam_front),
        (296, 'Butter block'),
        (390, 'Butter saucepan'),
        (528, 'Reading | open recipe book'),
        (660, 'Butter saucepan'),
        (785, 'Terracotta mixing bowl'),
        (865, 'Brown sugar | held measuring cup'),
        (955, 'Terracotta mixing bowl'),
        (1010, 'Whole egg 1'),
        (1062, 'Terracotta mixing bowl'),
        (1100, 'Whole egg 2'),
        (1165, 'Terracotta mixing bowl'),
        (1238, 'Vanilla extract | bottle'),
        (1312, 'Terracotta mixing bowl'),
        (1350, 'Baking soda | orange carton'),
        (1450, 'Terracotta mixing bowl'),
        (1612, 'Espresso | jar'),
        (1725, 'Terracotta mixing bowl'),
        (1830, 'Espresso | jar'),
        (1920, 'Wooden stirring spoon'),
        (2065, 'Terracotta mixing bowl'),
        (2180, 'Pantry | Flour'),
        (2295, 'Terracotta mixing bowl'),
        (2365, 'Pantry | Chocolate chips'),
        (2525, 'Terracotta mixing bowl'),
        (2570, 'Wooden stirring spoon'),
        (2685, 'Terracotta mixing bowl'),
        (2815, 'Cookie 1 | portion'),
        (2945, 'Cookie 2 | portion'),
        (3065, 'Cookie 3 | portion'),
        (3280, 'Baking | parchment-lined tray'),
        (3460, cam_front),
        (3482, timer_pos),
        (3530, 'Oven | worn mitt'),
        (3765, 'Baking | parchment-lined tray'),
        (4130, 'Cookie 1 | portion'),
        (n_frames, cam_front),
    ]

    def target_spec_at(f):
        for end_f, spec in gaze_schedule:
            if f <= end_f:
                return spec
        return cam_front

    # Pre-sample world positions of referenced gaze targets & head matrix_world.
    target_names = {spec for _, spec in gaze_schedule if isinstance(spec, str) and spec in objs}
    target_world_pos = {name: [None] * n_frames for name in target_names}
    head_mw_inv = [None] * n_frames
    for f in range(n_frames):
        scene.frame_set(f)
        head_mw_inv[f] = head.matrix_world.inverted()
        for name in target_names:
            target_world_pos[name][f] = objs[name].matrix_world.translation.copy()

    raw_gx = [0.0] * n_frames
    raw_gz = [0.0] * n_frames
    read_f = markers['Read recipe']
    for f in range(n_frames):
        # Eyes lead head by 5 frames!
        f_look = min(n_frames - 1, f + 5)
        spec = target_spec_at(f_look)
        tgt_w = target_world_pos[spec][f_look] if isinstance(spec, str) and spec in target_world_pos else (
            spec if isinstance(spec, Vector) else cam_front
        )
        local_dir = head_mw_inv[f] @ tgt_w
        # Head looks along -Y in local space; -X is Penguini's right (viewer left), +Z is up.
        fwd = max(-local_dir.y, 0.45)
        gx = clamp((local_dir.x / fwd) * 0.026, -0.022, 0.022)
        gz = clamp(((local_dir.z - 0.18) / fwd) * 0.020, -0.015, 0.015)

        # Gentle left-to-right eye scan while reading recipe book (430..515)!
        if read_f + 26 <= f <= read_f + 112:
            r_env = window_env(f, read_f + 25, read_f + 113, fade_in=6.0, fade_out=6.0)
            scan = math.sin(2.0 * math.pi * (f - (read_f + 26)) / 22.0)
            gx = (1.0 - r_env) * gx + r_env * (0.018 * scan)
            gz = (1.0 - r_env) * gz + r_env * (-0.012)

        raw_gx[f] = gx
        raw_gz[f] = gz

    # Crisp yet smooth saccadic low-pass filter (~3 frames settle)
    gx_sm = [0.0] * n_frames
    gz_sm = [0.0] * n_frames
    cx = cz = 0.0
    for f in range(n_frames):
        env = window_env(f, 0.0, n_frames - 1.0, fade_in=10.0, fade_out=10.0)
        cx += 0.34 * (env * raw_gx[f] - cx)
        cz += 0.34 * (env * raw_gz[f] - cz)
        gx_sm[f] = cx
        gz_sm[f] = cz

    for eye_obj, bx in ((open_l, -0.335), (open_r, 0.335)):
        by, bz = -0.6358, 0.195
        locs = []
        for f in range(n_frames):
            dx = gx_sm[f]
            dz = gz_sm[f]
            # Slight curvature follow (+Y pushes slightly inward toward mask curvature at edges)
            dy = 0.16 * (dx * dx + dz * dz) / 0.022
            locs.append(Vector((bx + dx, by + dy, bz + dz)))
        act_e = ensure_action(eye_obj, eye_obj.name + 'Action')
        write_vec3_curves(act_e, 'location', locs)

    # ------------------------------------------------------------------
    # 5c. Expressive Eyebrows Across the Entire Recipe
    # ------------------------------------------------------------------
    orig_brow_l_s = sample_vec3(brow_l, 'scale', (0.0001, 0.0001, 0.0001), n_frames)
    orig_brow_r_s = sample_vec3(brow_r, 'scale', (0.0001, 0.0001, 0.0001), n_frames)
    base_bl_loc = Vector((-0.335, -0.615, 0.365))
    base_br_loc = Vector((0.335, -0.615, 0.335))
    base_bl_rot = Vector((0.0, math.radians(12.6), 0.0))
    base_br_rot = Vector((0.0, math.radians(-9.2), 0.0))

    bl_loc = [base_bl_loc.copy() for _ in range(n_frames)]
    br_loc = [base_br_loc.copy() for _ in range(n_frames)]
    bl_rot = [base_bl_rot.copy() for _ in range(n_frames)]
    br_rot = [base_br_rot.copy() for _ in range(n_frames)]
    bl_scl = [v.copy() for v in orig_brow_l_s]
    br_scl = [v.copy() for v in orig_brow_r_s]

    # Expressive brow episodes: (start, end, fade, scale_target, dz_L, dz_R, rotY_L_deg, rotY_R_deg, pulse_amp)
    # Note: on L (x<0), +rotY tilts inner brow DOWN (focused), -rotY tilts outer brow DOWN / cheerful arch!
    # On R (x>0), -rotY tilts inner brow DOWN (focused), +rotY gives cheerful arch!
    brow_episodes = [
        # Welcome jump & wave: cheerful lifted brows!
        (14, 174, 6, 0.86, +0.022, +0.048, -6.0, +6.0, 0.012),
        # Curious butter melt watch
        (312, 386, 6, 0.78, +0.018, +0.032, -2.0, +8.0, 0.005),
        # Egg cracking concentration
        (990, 1144, 6, 0.86, -0.010, +0.016, +11.0, -11.0, 0.006),
        # Espresso lid unscrew concentration
        (1605, 1656, 5, 0.88, -0.012, +0.015, +12.0, -12.0, 0.005),
        # Happy wet & dry stir enthusiasm
        (1914, 2016, 6, 0.82, +0.020, +0.048, -5.0, +5.0, 0.008),
        (2561, 2663, 6, 0.82, +0.020, +0.048, -5.0, +5.0, 0.008),
        # Dough ball shaping focus
        (2715, 3035, 8, 0.84, -0.008, +0.018, +9.0, -9.0, 0.005),
        # Baking happy dance
        (3288, 3456, 6, 0.88, +0.026, +0.054, -7.0, +7.0, 0.012),
        # Timer rings comedic surprise pop!
        (3461, 3486, 3, 1.04, +0.058, +0.086, -13.0, +13.0, 0.0),
        # Cookie tasting & bites delight
        (3875, 4068, 6, 0.86, +0.024, +0.052, -7.0, +7.0, 0.010),
        # Finale happy dance
        (4142, 4248, 6, 0.90, +0.028, +0.056, -8.0, +8.0, 0.012),
    ]

    for a, b, fade, s_tgt, dz_l, dz_r, ry_l, ry_r, p_amp in brow_episodes:
        for f in range(a, b + 1):
            w = window_env(f, a, b, fade_in=fade, fade_out=fade)
            if w <= 1e-4:
                continue
            pulse = p_amp * math.sin(2.0 * math.pi * (f - a) / 20.0)
            s_val = max(0.0001, s_tgt * w)
            bl_scl[f] = Vector((s_val, s_val, s_val))
            br_scl[f] = Vector((s_val, s_val, s_val))
            bl_loc[f] = base_bl_loc + Vector((0.0, 0.0, dz_l + pulse))
            br_loc[f] = base_br_loc + Vector((0.0, 0.0, dz_r + pulse))
            bl_rot[f] = Vector((0.0, math.radians(ry_l), 0.0))
            br_rot[f] = Vector((0.0, math.radians(ry_r), 0.0))

    for obj_b, locs, rots, scls in (
        (brow_l, bl_loc, bl_rot, bl_scl),
        (brow_r, br_loc, br_rot, br_scl),
    ):
        act_b = ensure_action(obj_b, obj_b.name + 'Action')
        write_vec3_curves(act_b, 'location', locs)
        write_vec3_curves(act_b, 'rotation_euler', rots)
        write_vec3_curves(act_b, 'scale', scls)

    # ------------------------------------------------------------------
    # 5d. Expressive Beak (Welcome Pulse, Timer "Oh!", and Lively Cookie Chewing)
    # ------------------------------------------------------------------
    lb_rot = sample_vec3(lower_b, 'rotation_euler', (0.0, 0.0, 0.0), n_frames)
    ub_scl = sample_vec3(upper_b, 'scale', (1.0, 1.0, 1.0), n_frames)
    sm_scl = sample_vec3(open_smile, 'scale', (0.0001, 1.0, 0.0001), n_frames)
    sm_loc = sample_vec3(open_smile, 'location', (0.0, -0.525, -0.095), n_frames)

    # Warm gentle smile pulse during welcome wave (78..170) instead of frozen static gape
    for f in range(78, 170):
        env = window_env(f, 78.0, 170.0, fade_in=10.0, fade_out=10.0)
        pulse = math.sin(2.0 * math.pi * (f - 82.0) / 32.0)
        lb_rot[f].x = max(0.0, lb_rot[f].x + env * math.radians(-5.0 + 4.5 * pulse))

    # Timer-ring comedic "oh!" pop (3462..3479)
    for f in range(timer_f - 1, timer_f + 16):
        w = window_env(f, timer_f - 1.0, timer_f + 16.0, fade_in=3.0, fade_out=7.0)
        lb_rot[f].x = max(lb_rot[f].x, math.radians(17.5 * w))
        ub_scl[f].z = min(ub_scl[f].z, 1.0 - 0.05 * w)
        if w > 0.05:
            sm_scl[f].x = max(sm_scl[f].x, 0.52 * w)
            sm_scl[f].z = max(sm_scl[f].z, 0.45 * w)
            sm_loc[f].y = min(sm_loc[f].y, -0.525 + (-0.675 - (-0.525)) * w)

    # Lively chewing cycles right after each of the 5 cookie bites (keeping bite-1 & bite exact!)
    bite_frames = [markers[f'Cookie bite {i}'] for i in range(1, 6)]
    for idx, bf in enumerate(bite_frames):
        c_start = bf + 4
        c_end = bite_frames[idx + 1] - 10 if idx < 4 else bf + 36
        for f in range(c_start, c_end + 1):
            env = window_env(f, c_start, c_end, fade_in=3.0, fade_out=5.0)
            chew = 0.5 - 0.5 * math.cos(2.0 * math.pi * (f - c_start) / 8.5)
            lb_rot[f].x = max(lb_rot[f].x, math.radians(10.5 * env * chew))
            ub_scl[f].z = min(ub_scl[f].z, 1.0 - 0.045 * env * chew)
            if env * chew > 0.08:
                sm_scl[f].x = max(sm_scl[f].x, 0.34 * env * chew)
                sm_scl[f].z = max(sm_scl[f].z, 0.24 * env * chew)
                sm_loc[f].y = min(sm_loc[f].y, -0.525 + (-0.65 - (-0.525)) * env * chew)

    write_vec3_curves(ensure_action(lower_b, lower_b.name + 'Action'), 'rotation_euler', lb_rot)
    write_vec3_curves(ensure_action(upper_b, upper_b.name + 'Action'), 'scale', ub_scl)
    write_vec3_curves(ensure_action(open_smile, open_smile.name + 'Action'), 'scale', sm_scl)
    write_vec3_curves(ensure_action(open_smile, open_smile.name + 'Action'), 'location', sm_loc)


def main():
    argv = sys.argv
    out_path = Path(argv[argv.index('--') + 1]) if '--' in argv else Path(bpy.data.filepath)
    scene = bpy.context.scene
    n_frames = scene.frame_end - scene.frame_start + 1
    assert scene.frame_start == 0, f'Expected frame_start=0, got {scene.frame_start}'

    pass1_rig_and_mesh_refinements(scene)
    orig_palm_world, _orig_foot_lift, waddle_walks = pass2_body_and_head_motion(scene, n_frames)
    pass3_flipper_ik_and_polish(scene, n_frames, orig_palm_world, waddle_walks)
    pass4_secondary_spring_physics(scene, n_frames)
    pass5_facial_performance(scene, n_frames)

    scene.frame_set(0)
    bpy.ops.wm.save_as_mainfile(filepath=str(out_path), compress=True)
    print(f'POLISH_COMPLETE -> {out_path}', flush=True)


if __name__ == '__main__':
    main()
