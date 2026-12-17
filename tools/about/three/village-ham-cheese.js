import * as THREE from 'three';

export const hamCheese = {
  prefix: 'Ham & Cheese · ',
  props: [{
    name: 'Ham',
    movingPart: 'Diced ham',
    action: 'add ham to the pasta',
    audio: 'grandmotherWheelsUrl',
    label: 'If my grandmother had wheels…',
    animate: addHam,
  }],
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
      pieces.position.y += .92 * u * (1 - u);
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
