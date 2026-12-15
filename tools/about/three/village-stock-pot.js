import * as THREE from 'three';
import { createPropReactions } from './village-reactions.js';
import { createStockPotEffects } from './stock-pot-apocalypse.js';

// Shop-local Blender coordinates, with the entrance at (4, 0, 0).
const point = (x, y, z) => new THREE.Vector3(88.25 + y, 1.25 + z, x - 44.5);
const box = (min, max) => new THREE.Box3(point(...min), point(...max));
const props = [
  { id: 'pot', label: 'Beef stock pot', action: 'add a stock pot', batch: 'Island', separate: true, regions: [
    box([4.13, 2.95, .921], [4.40, 3.23, 1.125]),
    box([3.98, 3.45, .921], [4.32, 3.57, 1.13]),
  ] },
  { id: 'salt', label: 'Salt mill', action: 'season with salt', batch: 'Studio', regions: [
    box([3.90, 5.59, .921], [4.06, 5.75, 1.30]),
  ] },
  { id: 'pan', label: 'Peppercorn sauce', action: 'taste the sauce', batch: 'Island', regions: [
    box([4.46, 2.94, 1.014], [4.88, 3.36, 1.13]),
    box([4.82, 3.21, 1.07], [5.27, 3.49, 1.20]),
  ] },
  { id: 'stockroom', label: 'Emergency supplies', action: 'check the inventory', batch: 'Stockroom',
    regions: [box([8.60, 5.44, .22], [10.20, 5.92, 2.45])] },
];
const reserve = box([9.28, 3.62, 1.252], [9.64, 3.90, 1.44]);

export function createStockPotInteraction(roots, camera, controls, signal, redraw) {
  const interior = roots[1];
  // The bottom of the tub is flush with the cushion. Skip the cushion's top
  // when outlining, but include the complete tub in the animation.
  const lid = reserve.clone();
  lid.min.y += .009;
  return createPropReactions(roots, camera, controls, signal, {
    prefix: 'Stock Pot · ', directory: 'stockPotReactions', props,
    bonus: {
      id: 'bonus', label: 'Stock Pot Apocalypse', hint: '4/4 found · Find the golden pot in the stockroom',
      trigger: { action: 'add one more stock pot', batch: 'Stockroom', regions: [lid] },
      ...createStockPotEffects(interior, reserve, camera, redraw),
    },
  });
}
