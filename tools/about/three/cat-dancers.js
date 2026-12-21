import * as THREE from 'three';
import { burstSpin, danceBeat } from './cat-choreography.js';

const tau = Math.PI * 2;
const smooth = THREE.MathUtils.smootherstep;
const pairs = [
  { beat: 0, depth: 0.45, height: 0.24, width: 0.92 },
  { beat: 16, depth: 1.10, height: 0.76, width: 1.72 }
];
const ringSize = 8;

export function createCatDancers(scene, lead, home, geometry = lead.geometry) {
  // Choose each flight once per performance. Sampling the song clock keeps curves
  // continuous even when the frame rate drops or the browser seeks in the audio.
  const flyers = Array.from({ length: 6 }, (_, i) => ({
    cue: 24 + 8 * Math.floor(i / 2),
    heading: (i + Math.random() * 0.65) * tau / 6,
    crossesPerch: i % 3 === 2,
    speed: (0.83 + Math.random() * 0.72) * (i % 2 ? -1 : 1),
    weave: 0.7 + Math.random() * 0.6,
    phase: Math.random() * tau,
    height: 1.4 + Math.random() * 1.6
  }));
  const dancers = new THREE.InstancedMesh(geometry, lead.material, pairs.length * 2 + ringSize + flyers.length);
  dancers.name = 'Dancing tabbies';
  dancers.position.copy(home);
  dancers.count = 0;
  dancers.frustumCulled = false;
  dancers.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  scene.add(dancers);
  const pose = new THREE.Object3D();
  const leadOffset = new THREE.Vector3();
  const target = new THREE.Vector3();
  const axis = new THREE.Vector3(0, 1, 0);
  let beat, pyramid, helix, returnHome;
  function addPose() {
    const i = dancers.count;
    if (pyramid && i < 14) {
      // Fourteen dancers in descending rows leave the apex for the lead.
      const row = i < 5 ? 0 : i < 9 ? 1 : i < 12 ? 2 : 3;
      const column = i - [0, 5, 9, 12][row];
      target.set(1.65, 0.04 + row * 0.69, (column - 2 + row / 2) * 1.02);
      pose.position.lerp(target, pyramid);
      pose.rotation.set(0, -1.48 + (1 - pyramid) * burstSpin(beat, 1), 0);
    }
    if (helix) {
      // Two spiralling rows spread into a tilted planetary ring on the final drop.
      const orbit = smooth(beat, 53, 56);
      const angle = i * Math.PI + Math.floor(i / 2) * tau / 9 + beat * tau / 8;
      const radius = 1.85 + 0.8 * orbit;
      const height = THREE.MathUtils.lerp(0.1 + 0.19 * i, 1.8 + 1.38 * Math.cos(angle + 0.5), orbit);
      target.set(1.45 + radius * Math.cos(angle), height, radius * Math.sin(angle));
      pose.position.lerp(target, helix);
    }
    // Keep the chorus small when the lead inflates. Wind everybody into its chest.
    pose.scale.clampScalar(0, 0.78);
    if (returnHome) {
      target.copy(leadOffset);
      target.y += 0.35;
      pose.position.sub(target).applyAxisAngle(axis, returnHome * tau).multiplyScalar(1 - returnHome).add(target);
      pose.scale.multiplyScalar(1 - returnHome);
    }
    pose.updateMatrix();
    dancers.setMatrixAt(dancers.count++, pose.matrix);
  }
  return {
    mesh: dancers,
    update(elapsed, duration) {
      beat = danceBeat(elapsed);
      const landing = smooth(duration - elapsed, 0.8, 1.15);
      pyramid = smooth(beat, 24, 28) * (1 - smooth(beat, 32, 35));
      helix = Math.max(smooth(beat, 16, 20) * (1 - smooth(beat, 21, 24)), smooth(beat, 48, 52));
      returnHome = 1 - smooth(duration - elapsed, 0.8, 2.8);
      leadOffset.subVectors(lead.position, home);
      dancers.count = 0;
      for (const { beat: cue, depth, height, width } of pairs) {
        const split = smooth(beat - cue, 0, 1.5) * landing;
        if (split === 0) continue;
        for (const side of [-1, 1]) {
          const sway = Math.sin(beat * Math.PI / 4 + width + side * 0.5);
          pose.position.set(depth + 0.18 * sway, height + 0.15 * sway, side * width).multiplyScalar(split).add(leadOffset);
          pose.rotation.copy(lead.rotation);
          pose.rotation.z += side * split * 0.16;
          pose.scale.copy(lead.scale).multiplyScalar(0.82 * split);
          addPose();
        }
      }
      for (let i = 0; i < ringSize; i++) {
        // Four dancers take their places first, then four more fill the gaps.
        const cue = i % 2 ? 16 : 8;
        const size = smooth(beat - cue, 0, 2) * landing;
        if (!size) continue;
        const angle = (i + 0.5) * tau / ringSize;
        const step = beat + i * 0.25;
        const wave = THREE.MathUtils.euclideanModulo(beat - i * 0.5, 4);
        const rise = wave < 1.6 ? Math.sin(Math.PI * wave / 1.6) ** 2 : 0;
        const bounce = Math.sin(Math.PI * step) ** 2 + 3.6 * rise;
        pose.position.set(2.15 * Math.cos(angle), -0.08 + 0.22 * bounce, 2.15 * Math.sin(angle));
        pose.rotation.set(0, -Math.PI / 2 - angle + burstSpin(step, 1), 0.12 * Math.sin(Math.PI * step));
        pose.scale.setScalar(0.77 * size);
        addPose();
      }
      for (const flight of flyers) {
        const age = beat - flight.cue;
        const size = smooth(age, 0, 2) * landing;
        if (!size) continue;
        const t = age * flight.speed / 4;
        const angle = flight.heading + t;
        const radius = 2.45 + 0.85 * Math.sin(t * flight.weave + flight.phase);
        const lift = smooth(age, 0, 4) * landing;
        pose.position.set(radius * Math.cos(angle),
          0.1 + lift * (flight.height + 0.75 * Math.sin(1.7 * t + flight.phase)),
          radius * Math.sin(angle));
        if (flight.crossesPerch) {
          // A figure eight sends these two through the middle of the other orbits.
          const along = 3.1 * Math.cos(t);
          const across = 1.65 * Math.sin(2 * t);
          pose.position.x = along * Math.cos(flight.heading) - across * Math.sin(flight.heading);
          pose.position.z = along * Math.sin(flight.heading) + across * Math.cos(flight.heading);
        }
        pose.rotation.set(0.3 * Math.sin(t), -angle + burstSpin(age + flight.phase, 2), 0.45 * Math.cos(t + flight.phase));
        pose.scale.setScalar(0.84 * size);
        addPose();
      }
      dancers.instanceMatrix.needsUpdate = true;
    },
    dispose() {
      dancers.removeFromParent();
      dancers.dispose();
    }
  };
}
