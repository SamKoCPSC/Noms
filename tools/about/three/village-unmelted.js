import * as THREE from 'three';
import { createPropReactions } from './village-reactions.js';

const box = (min, max) => new THREE.Box3(new THREE.Vector3(...min), new THREE.Vector3(...max));
const food = 'Sandwich and kimchi';
const sandwich = box([-21.06, .88, 27.68], [-20.86, .99, 28.14]);
const props = [
  { id: 'sandwich', label: 'Grilled cheese', batch: food, regions: [sandwich] },
  { id: 'kimchi', label: 'Kimchi bowl', batch: food, regions: [
    box([-20.95, .82, 27.41], [-20.71, 1.02, 27.65]),
  ] },
  { id: 'cheese', label: 'Romano & Asiago', action: 'inspect the cheese', batch: 'Prep island', separate: true, regions: [
    box([-21.31, .825, 27.29], [-21.00, .92, 27.56]), // wheel and wedge
    box([-20.859, .871, 28.038], [-20.725, .895, 28.233]), // spare slices
  ] },
  // The skillet shares the fireplace mesh. Check its pan and handle first.
  { id: 'pan', label: 'Cast-iron skillet', batch: 'Fireplace', regions: [
    box([-17.69, .330, 29.84], [-17.29, .39, 30.24]),
    box([-17.82, .35, 29.69], [-17.59, .43, 29.94]),
  ] },
  { id: 'fireplace', label: 'Open fire', action: 'inspect the fireplace', batch: 'Fireplace', regions: [
    box([-18.29, -.08, 29.69], [-16.31, 2.67, 30.75]),
  ] },
];

// The web export batches by material in world coordinates. The crust shares a
// buffer with the bowl. Select the sandwich once, only when the bonus plays.
function floatSandwich(meshes, audio, redraw) {
  if (globalThis.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
  const center = sandwich.getCenter(new THREE.Vector3());
  const point = new THREE.Vector3();
  const parts = [];
  for (const mesh of meshes) {
    if (!mesh.userData.name.startsWith('Unmelted · ' + food)) continue;
    const position = mesh.geometry.attributes.position;
    const indices = [];
    for (let i = 0; i < position.count; i++) {
      if (sandwich.containsPoint(point.fromBufferAttribute(position, i))) indices.push(i);
    }
    parts.push({ position, indices, rest: position.array.slice() });
  }

  let frame;
  function animate() {
    const t = Math.min(1, audio.currentTime / audio.duration);
    const lift = THREE.MathUtils.smootherstep(Math.min(t, 1 - t), 0, .23);
    const angle = 2 * Math.PI * THREE.MathUtils.smootherstep(t, .08, .92);
    const height = lift * (.42 + .025 * Math.sin(6 * Math.PI * t));
    const cos = Math.cos(angle), sin = Math.sin(angle);
    for (const { position, indices, rest } of parts) {
      for (const i of indices) {
        const x = rest[3 * i] - center.x, z = rest[3 * i + 2] - center.z;
        position.setXYZ(i, center.x + x * cos + z * sin, rest[3 * i + 1] + height,
          center.z + z * cos - x * sin);
      }
      position.needsUpdate = true;
    }
    redraw();
    frame = requestAnimationFrame(animate);
  }
  frame = requestAnimationFrame(animate);
  return () => {
    cancelAnimationFrame(frame);
    for (const { position, rest } of parts) {
      position.copyArray(rest);
      position.needsUpdate = true;
    }
    redraw();
  };
}

export function createUnmeltedInteraction(roots, camera, controls, signal, redraw) {
  return createPropReactions(roots, camera, controls, signal, {
    prefix: 'Unmelted · ', directory: 'unmeltedReactions', props,
    bonus: {
      id: 'bonus', label: 'Bonus · Still unmelted', hint: '5/5 found · Look at the sandwich',
      subject: 'sandwich', focus: new THREE.Vector3(-20.97, .94, 28.035),
      animate: (meshes, audio) => floatSandwich(meshes, audio, redraw),
    },
  });
}
