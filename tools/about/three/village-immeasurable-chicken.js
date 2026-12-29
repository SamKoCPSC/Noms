import * as THREE from 'three';

const PREFIX = 'Immeasurable Chicken · ';
const smooth = THREE.MathUtils.smoothstep;

function named(root, name) {
  let found;
  root.traverse(object => { if (object.userData.name === name) found = object; });
  return found;
}

function namedAll(root, prefix) {
  const found = [];
  root.traverse(object => {
    const n = object.userData.name;
    if (n === prefix || (typeof n === 'string' && n.startsWith(prefix + ' · '))) found.push(object);
  });
  return found;
}

export const immeasurableChicken = {
  prefix: PREFIX,
  props: [{
    name: 'Box',
    movingPart: 'Box lid',
    action: 'open the box',
    audio: 'immeasurableChickenUrl',
    label: 'My disappointment is immeasurable, and my day is ruined.',
    durationMs: 5620,
    animate: revealBox,
  }],
};

// Opens the takeout box lid to reveal the comically tiny butterfly shrimp and
// dry cheddar biscuit, releases a brief puff of biscuit dust under a solemn
// spotlight, and tilts up the 3.5 / 10 scorecard right before "my day is ruined".
function revealBox({ pivot: lidPivot, origin: lidOrigin }, room) {
  const lidBox = new THREE.Box3().setFromObject(lidPivot);
  // With shop yaw = 180 deg, local +Y (back hinge edge of the box) points along +Z.
  const hingePos = new THREE.Vector3(
    (lidBox.min.x + lidBox.max.x) * 0.5,
    lidBox.min.y,
    lidBox.max.z,
  );
  const hinge = new THREE.Group();
  hinge.name = 'Box lid hinge';
  hinge.position.copy(hingePos);
  room.add(hinge);
  hinge.attach(lidPivot);

  const foodNode = named(room, PREFIX + 'Shrimp and biscuit');
  const foodOriginY = foodNode ? foodNode.position.y : 0;

  // Scorecard may span both the painted clipboard+pencil mesh and the printed
  // ic-scorecard sheet mesh; attach all of them to a shared bottom-edge pivot.
  const scoreNodes = namedAll(room, PREFIX + 'Scorecard');
  let scorePivot = null;
  if (scoreNodes.length) {
    const sb = new THREE.Box3();
    for (const node of scoreNodes) sb.expandByObject(node);
    scorePivot = new THREE.Group();
    scorePivot.name = 'Scorecard pivot';
    // Pivot along front/bottom edge (min.z) so negative X rotation lifts the top
    // upward while turning the printed scorecard face toward the visitor at -Z.
    scorePivot.position.set(
      (sb.min.x + sb.max.x) * 0.5,
      sb.min.y,
      sb.min.z,
    );
    room.add(scorePivot);
    for (const node of scoreNodes) scorePivot.attach(node);
  }

  // Subtle puff of dry biscuit dust rising when the lid opens.
  const dustGeo = new THREE.SphereGeometry(0.011, 8, 6);
  const dustMat = new THREE.MeshBasicMaterial({
    color: 0xf4e3b8,
    transparent: true,
    opacity: 0,
    depthWrite: false,
  });
  const dustCount = 14;
  const dust = new THREE.InstancedMesh(dustGeo, dustMat, dustCount);
  dust.name = 'Biscuit dust';
  room.add(dust);

  // Subtle solemn spotlight cone over the disappointing shrimp & biscuit.
  const beamGeo = new THREE.CylinderGeometry(0.11, 0.34, 1.35, 20, 1, true);
  const beamMat = new THREE.MeshBasicMaterial({
    color: 0xfff0c2,
    transparent: true,
    opacity: 0,
    depthWrite: false,
    side: THREE.DoubleSide,
  });
  const beam = new THREE.Mesh(beamGeo, beamMat);
  beam.name = 'Solemn spotlight';
  beam.position.set(lidOrigin.x, lidOrigin.y + 0.72, lidOrigin.z);
  room.add(beam);

  const dummy = new THREE.Object3D();
  const boxCenter = new THREE.Vector3(
    (lidBox.min.x + lidBox.max.x) * 0.5,
    lidBox.min.y + 0.03,
    (lidBox.min.z + lidBox.max.z) * 0.5,
  );

  return {
    draw(t, seconds) {
      const sec = Number.isFinite(seconds) ? seconds : t * 5.62;
      // Open smoothly at start, stay open during the verdict, close cleanly at end.
      const open = smooth(sec, 0.05, 0.75) * (1 - smooth(sec, 5.10, 5.58));
      // Positive X rotation around back edge (+Z) swings the front lip (-Z) up and back.
      hinge.rotation.x = open * THREE.MathUtils.degToRad(108);

      if (foodNode) {
        const inspect = smooth(sec, 0.40, 1.05) * (1 - smooth(sec, 4.95, 5.45));
        foodNode.position.y = foodOriginY + 0.024 * inspect;
      }

      if (scorePivot) {
        // Flip the 3.5 / 10 scorecard upright at the dramatic pause (~2.95s) before "my day is ruined".
        const verdict = smooth(sec, 2.85, 3.45) * (1 - smooth(sec, 5.05, 5.55));
        scorePivot.rotation.x = -verdict * THREE.MathUtils.degToRad(74);
      }

      // Dry biscuit dust puff (0.30s..2.10s)
      const puffAge = THREE.MathUtils.clamp((sec - 0.30) / 1.80, 0, 1);
      const puffVisible = puffAge > 0 && puffAge < 1 && Number.isFinite(seconds);
      dust.visible = puffVisible;
      if (puffVisible) {
        dustMat.opacity = 0.55 * Math.sin(Math.PI * puffAge);
        for (let i = 0; i < dustCount; i++) {
          const angle = i * 2.39996;
          const r = 0.03 + 0.14 * puffAge * (0.6 + 0.4 * ((i % 4) / 3));
          const lift = 0.02 + 0.24 * puffAge * (0.7 + 0.3 * ((i % 3) / 2));
          dummy.position.set(
            boxCenter.x + Math.cos(angle) * r,
            boxCenter.y + lift,
            boxCenter.z + Math.sin(angle) * r,
          );
          dummy.scale.setScalar(0.55 + 0.9 * puffAge);
          dummy.updateMatrix();
          dust.setMatrixAt(i, dummy.matrix);
        }
        dust.instanceMatrix.needsUpdate = true;
      }

      beamMat.opacity = 0.095 * open;
    },
    finish() {
      hinge.rotation.set(0, 0, 0);
      room.attach(lidPivot);
      hinge.removeFromParent();
      if (foodNode) foodNode.position.y = foodOriginY;
      if (scorePivot) {
        scorePivot.rotation.set(0, 0, 0);
        for (const node of scoreNodes) room.attach(node);
        scorePivot.removeFromParent();
      }
      dust.removeFromParent();
      dustGeo.dispose();
      dustMat.dispose();
      beam.removeFromParent();
      beamGeo.dispose();
      beamMat.dispose();
    },
  };
}
