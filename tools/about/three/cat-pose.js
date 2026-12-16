import { Float32BufferAttribute, DynamicDrawUsage, Vector3, MathUtils } from 'three';

const ease = MathUtils.smootherstep;
const pulse = (x, width) => 1 - ease(Math.abs(x), 0, width);

// Work in the tabby's anatomical frame, undoing the perch slope. The coat is
// continuous, so blend through the neck, haunches and shoulder at their joints.
export function createTabbyPose(cat) {
  const g = cat.geometry;
  const { position, _part } = g.attributes;
  const rest = [], v = new Vector3();
  const c = Math.cos(0.09), s = Math.sin(0.09);
  for (let i = 0; i < position.count; i++) {
    v.fromBufferAttribute(position, i);
    const x = v.x, y = v.y * c - v.z * s, z = v.z * c + v.y * s;
    const part = _part.getX(i);
    const neck = part === 4 ? 0 : part ? 1 : ease(y + 0.53 * z, 0.43, 0.585);
    const paw = part ? 0 : ease(x, 0.01, 0.087) * ease(z, 0.02, 0.085) * (1 - ease(y, 0.205, 0.34));
    const hip = part === 4 ? 1 : (1 - ease(z, -0.26, 0.14)) * ease(y, 0, 0.28);
    rest.push({ x, y, z, part, neck, paw, hip });
  }
  const points = new Float32BufferAttribute(new Float32Array(position.count * 3), 3);
  g.computeBoundingSphere();
  g.boundingSphere.radius += 0.2;
  g.setAttribute('position', points.setUsage(DynamicDrawUsage));
  // Animated poses need new normals, including the quantized GLB's normals.
  g.setAttribute('normal', new Float32BufferAttribute(new Float32Array(position.count * 3), 3)
    .setUsage(DynamicDrawUsage));
  let last = '';
  return function pose({ yaw = 0, pitch = 0, blink = 0, ear = 0, swish = 0, sit = 0, wash = 0, tuck = 0 } = {}) {
    const key = [yaw, pitch, blink, ear, swish, sit, wash, tuck].join(',');
    if (key === last) return;
    last = key;
    const cy = Math.cos(yaw), sy = Math.sin(yaw), cp = Math.cos(pitch), sp = Math.sin(pitch);
    // Pivot the entire curl at the tail root to preserve its taper.
    const curl = Math.max(tuck, sit);
    const swing = 0.42 * swish + 0.12 * curl, bend = 0.45 * curl + 0.19 * swish;
    const fold = 1.81 * curl - 0.16 * sit, cf = Math.cos(fold), sf = Math.sin(fold);
    const ct = Math.cos(swing), st = Math.sin(swing), cb = Math.cos(bend), sb = Math.sin(bend);
    for (let i = 0; i < rest.length; i++) {
      const joint = rest[i];
      let { x, y, z } = joint;
      if (joint.part === 2) {
        const dy = y - 0.563;
        y -= blink * dy * 0.94;
        z += blink * (dy * 0.14 + 2.7 * dy * dy);
      }
      if (joint.part === 1) {
        const bend = (y - 0.618) * ear * (x < 0.064 ? 1 : 0.28);
        x += Math.sign(x - 0.064) * bend * 0.44;
        z -= bend * 0.6;
        y -= bend * 0.28;
      }
      if (joint.part === 4) {
        const dx = x + 0.082, dy = y - 0.386, dz = z + 0.353;
        const across = dx * cb - dy * sb;
        const up = dx * sb + dy * cb;
        const along = up * sf + dz * cf;
        x = -0.082 + across * ct + along * st;
        y = 0.386 + up * cf - dz * sf;
        z = -0.353 + along * ct - across * st;
      }
      if (joint.neck) {
        const dx = x - 0.055, dy = y - 0.48, dz = z - 0.18;
        const forward = dz * cp + dy * sp;
        x += joint.neck * (dx * (cy - 1) + forward * sy);
        y += joint.neck * (dy * (cp - 1) - dz * sp);
        z += joint.neck * (forward * cy - dx * sy - dz);
      }
      // Settle over the back paws while the front legs support the chest.
      y -= joint.hip * sit * 0.175;
      z += joint.hip * sit * 0.08;
      if (joint.paw && wash) {
        // Fold the wrist back toward the muzzle, keeping the elbow tucked.
        const angle = -1.96 * wash, dy = y - 0.244, dz = z - 0.137;
        x -= joint.paw * 0.028 * wash;
        y += joint.paw * (dy * (Math.cos(angle) - 1) - dz * Math.sin(angle));
        z += joint.paw * (dz * (Math.cos(angle) - 1) + dy * Math.sin(angle));
      }
      points.setXYZ(i, x, y * c + z * s, z * c - y * s);
    }
    points.needsUpdate = true;
    g.computeVertexNormals();
  };
}

export function restingPose(seconds, direction, grooming) {
  const sit = ease(grooming, 0.12, 0.78) * (1 - ease(grooming, 3.8, 4.5));
  const wash = ease(grooming, 0.76, 1.2) * (1 - ease(grooming, 3.05, 3.53));
  const lick = wash ? 0.5 - 0.5 * Math.cos(2 * Math.PI * (grooming - 1.2) / 0.6) : 0;
  const twitch = seconds % 4.7;
  return {
    yaw: (1 - wash) * MathUtils.clamp(Math.atan2(direction.x, direction.z), -0.78, 0.78) + wash * 0.2,
    pitch: (1 - wash) * MathUtils.clamp(-direction.y * 0.6, -0.36, 0.2) + wash * (0.28 + 0.38 * lick),
    blink: Math.max(pulse(seconds % 3.6 - 1.15, 0.16), wash * (0.6 + lick * 0.4)),
    ear: pulse(twitch - 0.55, 0.16) + 0.65 * pulse(twitch - 0.84, 0.13),
    swish: 0.55 * Math.sin(seconds * 2.7) + 0.26 * Math.sin(seconds * 4.3),
    sit, wash
  };
}
