import * as THREE from 'three';
import { createEggSequence, duration } from '../../../assets/models/explore-studies/source/basic-eggs.mjs';

const prefix = 'Apricot Villa · ';
const eggCount = 80;
const poseStride = 10; // position, quaternion, linear RGB

export const apricotVilla = {
  prefix,
  install,
  props: [{
    name: 'Egg station',
    action: 'crack an egg',
    label: 'Eggs fly, dishes shatter and both pots boil over.',
    audio: 'eggStormUrl',
    animate,
  }],
};

// The baked meshes use village coordinates. Put the plate and all three
// trays under a single pick target with the kitchen's original local axes.
function install(room) {
  const parts = new Map();
  room.traverse(node => parts.set(node.userData.name, node));
  const eggs = parts.get(prefix + 'Eggs');
  const plate = parts.get(prefix + 'Plate');
  const trays = [0, 1, 2].map(i => parts.get(prefix + 'Tray ' + i));
  if (!plate || trays.some(t => !t) || eggs?.userData.kitchenPose?.length !== 4 ||
      eggs.userData.eggPoses?.length !== eggCount * poseStride) return;
  const [x, y, z, yaw] = eggs.userData.kitchenPose;
  const station = new THREE.Group();
  station.userData.name = prefix + 'Egg station';
  station.position.set(x, y, z);
  station.rotation.y = yaw;
  room.add(station);
  station.attach(eggs);
  station.attach(plate);
  for (const tray of trays) {
    const pivot = new THREE.Group();
    station.add(pivot);
    new THREE.Box3().setFromObject(tray).getCenter(pivot.position);
    station.worldToLocal(pivot.position);
    pivot.attach(tray);
  }
}

// Keep the single baked batch while idle. During playback each shell gets
// its authored transform and colour, with one draw call for all 80 eggs.
function animate({ node }) {
  const [baked, , ...pivots] = node.children;
  const poses = baked.userData.eggPoses;
  // Match the turned profile in basic.py, with fewer radial segments in flight.
  const profile = [
    [0, 0], [.003, 0], [.012, .003], [.021, .012], [.023, .023],
    [.021, .036], [.016, .048], [.01, .056], [.003, .059], [0, .059],
  ];
  const geometry = new THREE.LatheGeometry(profile.map(([r, h]) => new THREE.Vector2(r, h)), 12);
  const shells = new THREE.InstancedMesh(geometry, new THREE.MeshStandardMaterial({ roughness: .55 }), eggCount);
  shells.frustumCulled = false;
  shells.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  const eggs = Array.from({ length: eggCount }, (_, i) => {
    const pose = new THREE.Object3D();
    pose.position.fromArray(poses, poseStride * i);
    pose.quaternion.fromArray(poses, poseStride * i + 3);
    return pose;
  });
  const colors = eggs.map((_, i) => new THREE.Color().fromArray(poses, poseStride * i + 7));
  const stage = new THREE.Group();
  node.add(stage);
  stage.add(shells);
  baked.visible = false;
  const sequence = createEggSequence(stage, {
    eggs, trays: pivots.map(p => [p]), shell: geometry,
  });
  return {
    draw(t, seconds) {
      sequence.draw(Number.isFinite(seconds) ? seconds : t * duration);
      shells.count = 0;
      eggs.forEach((pose, i) => {
        if (!pose.visible) return;
        pose.updateMatrix();
        shells.setMatrixAt(shells.count, pose.matrix);
        shells.setColorAt(shells.count++, colors[i]);
      });
      shells.instanceMatrix.needsUpdate = true;
      if (shells.instanceColor) shells.instanceColor.needsUpdate = true;
    },
    finish() {
      sequence.dispose();
      baked.visible = true;
      stage.removeFromParent();
      shells.dispose();
      geometry.dispose();
      shells.material.dispose();
    },
  };
}
