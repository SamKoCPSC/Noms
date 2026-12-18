import * as THREE from 'three';
import { installStudioProps } from './village-studio-props.js';

export const hamCheese = {
  prefix: 'Ham & Cheese · ',
  install: installStudioProps,
  props: [
    {
      name: 'Ham',
      movingPart: 'Diced ham',
      action: 'add ham to the pasta',
      audio: 'grandmotherWheelsUrl',
      label: 'If my grandmother had wheels…',
      animate: addHam,
    },
    {
      name: 'Sleeve',
      action: 'inspect the knitted sleeve',
      label: 'The Naked Chef · National Television Awards, 2011',
      audio: 'knittedSleeveUrl',
      animate: showSleeve,
    },
    {
      name: 'Hole',
      action: 'pop the sausage out',
      label: 'Sausage in the hole!',
      audio: 'sausageInAHoleUrl',
      animate: flipSausage,
    },
  ],
};

const smooth = THREE.MathUtils.smootherstep;
// The blue tasting plate is 52 cm right of the studio centre.
const pasta = new THREE.Vector3(15.98, 2.376, -83.78);
const servingScale = .55;
function addHam({ pivot: pieces, origin, movingMeshes }) {
  if (!pieces) return;

  // The board is flat but the macaroni slopes down about 2 cm over 8 cm.
  // Save the original heights so repeated tosses never distort the pile.
  const layers = movingMeshes.map(mesh => {
    const vertices = mesh.geometry.attributes.position;
    const heights = new Float32Array(vertices.count);
    const drop = new Float32Array(vertices.count);
    for (let i = 0; i < vertices.count; i++) {
      heights[i] = vertices.getY(i);
      const dx = vertices.getX(i) - origin.x, dz = vertices.getZ(i) - origin.z;
      drop[i] = 3.2 * servingScale * (dx * dx + dz * dz);
    }
    return { vertices, heights, drop };
  });
  let depth = 0;
  function settle(amount) {
    if (depth === amount) return;
    depth = amount;
    for (const { vertices, heights, drop } of layers) {
      for (let i = 0; i < vertices.count; i++) vertices.setY(i, heights[i] - amount * drop[i]);
      vertices.needsUpdate = true;
    }
  }
  return {
    draw(_t, seconds) {
      // Land during the first line and leave the ham in place for the follow-up.
      const u = Math.min(1, seconds / .85);
      pieces.position.lerpVectors(origin, pasta, u);
      // The leading pieces must clear the sausage before the pile shrinks.
      pieces.position.y += 1.2 * u * (1 - u);
      pieces.scale.setScalar(THREE.MathUtils.lerp(1, servingScale, smooth(u, 0, 1)));
      settle(smooth(u, .78, 1));
      pieces.rotation.y = .55 * Math.sin(Math.PI * u);
      return u === 1;
    },
    finish() {
      settle(0);
      pieces.position.copy(origin);
      pieces.scale.setScalar(1);
      pieces.rotation.y = 0;
    },
  };
}

// The sleeve rolls upright for the cameras, takes a bow and lies flat again.
function showSleeve({ node }) {
  const sleeve = node.getObjectByName('Knit');
  const rest = sleeve.position.y;
  const tilt = sleeve.rotation.z;
  const shadow = node.parent.getObjectByName('Sleeve shadow');
  return {
    draw(t) {
      const up = smooth(t, .03, .26) - smooth(t, .84, 1);
      // Bow on the last word of the knitting story.
      const bow = smooth(t, .61, .76) - smooth(t, .8, .9);
      sleeve.position.y = rest + .20 * up + .05 * Math.sin(Math.PI * up) - .044 * bow;
      shadow.material.opacity = 1 - .8 * up;
      sleeve.rotation.x = .52 * bow;
      sleeve.rotation.y = 2 * Math.PI * smooth(t, .25, .55);
      sleeve.rotation.z = tilt * (1 - up) + .18 * Math.sin(5 * Math.PI * t) * up;
    },
    finish() {
      sleeve.position.y = rest;
      sleeve.rotation.set(0, 0, tilt);
      shadow.material.opacity = 1;
    },
  };
}

function flipSausage({ node }) {
  const sausage = node.getObjectByName('Sausage');
  const rest = sausage.position.y;
  return {
    draw(_t, seconds) {
      // Flip on “sausage”, land on “hole”, then punctuate each selling point.
      // Reduced motion holds the sausage just above the rim.
      const time = Number.isFinite(seconds) ? seconds : 2.59;
      const flight = THREE.MathUtils.clamp((time - 1.68) / .76, 0, 1);
      const hop = (peak, width) => Math.max(0, 1 - ((time - peak) / width) ** 2);
      sausage.position.y = rest + 1.56 * flight * (1 - flight)
        + .052 * hop(2.59, .15)
        + .075 * hop(4.07, .18) // thicker
        + .095 * hop(5.17, .2)  // tastier
        + .14 * hop(6.58, .24); // fennel
      sausage.rotation.x = 2 * Math.PI * smooth(flight, .16, .84);
    },
    finish() {
      sausage.position.y = rest;
      sausage.rotation.x = 0;
    },
  };
}
