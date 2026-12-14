import * as THREE from 'three';
import { createPropReactions } from './village-reactions.js';

// The export batches props by material. Keep the hit regions in the Blender
// study's coordinates, then apply the kitchen's placement in the village.
const world = (x, y, z) => new THREE.Vector3(31.31 + y, 0.165 + z, 23.24 + x);
const box = (min, max) => new THREE.Box3(world(...min), world(...max));
const props = [
  { id: 'pan', label: 'Frying pan', regions: [
    box([-.16, -.46, .975], [.30, .00, 1.10]),
    box([-.30, -.11, 1.02], [-.04, .22, 1.18]),
  ] },
  { id: 'oil', label: 'Olive oil', regions: [box([.635, .03, .90], [.80, .21, 1.26])] },
  { id: 'onions', label: 'Spring onions', regions: [box([-1.08, -.39, .943], [-.74, -.13, 1.00])] },
  { id: 'packet', label: 'Packet rice', regions: [box([-.765, -.04, .90], [-.53, .11, 1.20])] },
  { id: 'jam', label: 'Chilli jam', regions: [
    box([.70, -.51, .90], [.94, -.29, 1.27]),
    box([.89, -.52, .90], [1.03, -.36, .95]),
  ] },
  { id: 'carton', label: 'Tofu carton', regions: [box([1.02, -.70, .90], [1.22, -.54, 1.12])] },
  { id: 'tofu', label: 'Broken tofu', regions: [box([-1.27, -.39, .943], [-1.04, -.23, 1.06])] },
  { id: 'rice', label: 'Fried rice', regions: [box([-1.23, -.85, .90], [-.82, -.45, 1.05])] },
  { id: 'mug', label: 'Haiyaa mug', regions: [box([-1.25, 1.61, .90], [-.99, 1.83, 1.09])] },
];
const bonus = { id: 'bonus', label: 'Bonus · A free wok' };

export function createChilliJamInteraction(roots, camera, canvas, signal) {
  return createPropReactions(roots, camera, canvas, signal, {
    prefix: 'Chilli Jam · ', directory: 'chilliJamReactions', props, bonus,
  });
}
