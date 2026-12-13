import * as THREE from 'three';
import { bindExploreTap } from './explore-tap.js';

const reach = 3.5;
const tolerance = 0.13;
// Table 07's plate, empty sauce boat and ticket on the centre of the pass.
const order = new THREE.Box3(new THREE.Vector3(19.22, 0.69, 75.86), new THREE.Vector3(20.55, 0.97, 76.44));

export function createSauceInteraction(roots, camera, canvas, signal) {
  const tour = canvas.closest('#about-tour');
  const surface = tour?.querySelector('#village-look-surface');
  const url = tour?.dataset.lambSauceUrl;
  if (!surface || !url) return;

  const solids = [];
  let labels;
  for (const root of roots) root.traverse((mesh) => {
    const name = mesh.userData.name;
    if (!mesh.isMesh || !name?.startsWith('The Sauce · ')) return;
    if (name === 'The Sauce · Printed labels') labels = mesh;
    if (mesh.userData.walkable) solids.push(mesh);
  });
  if (!labels) return;

  const point = new THREE.Vector3();
  const bounds = new THREE.Box3();
  let exploring = false;
  let playing = null;
  let nextPlay = 0;

  function hitsSauce(caster, pointer) {
    if (!exploring || document.hidden) return false;
    // Labels are batched into a single mesh. Use its vertices to follow all
    // the bottles, even when the player aims just off a narrow neck.
    bounds.setFromObject(labels);
    if (bounds.distanceToPoint(camera.position) > reach) return false;
    caster.setFromCamera(pointer, camera);
    const ray = caster.ray;
    let distance = ray.intersectBox(order, point) ? point.distanceTo(camera.position) : Infinity;
    const positions = labels.geometry.getAttribute('position');
    for (let i = 0; i < positions.count; i++) {
      point.fromBufferAttribute(positions, i).applyMatrix4(labels.matrixWorld);
      const d = point.distanceTo(camera.position);
      if (d < distance && ray.distanceSqToPoint(point) <= tolerance ** 2) distance = d;
    }
    if (distance > reach) return false;
    // Use the actual shelves here. Walking collisions fill narrow shelf gaps.
    caster.far = distance - 0.05;
    return !caster.intersectObjects(solids, false).length;
  }

  function stop() {
    cancelTap();
    if (!playing) return;
    const audio = playing;
    playing = null;
    audio.onended = audio.onerror = null;
    audio.pause();
    audio.removeAttribute('src');
    audio.load();
  }

  function play() {
    if (playing || performance.now() < nextPlay) return;
    const audio = new Audio();
    playing = audio;
    audio.volume = 0.35;
    audio.onended = stop;
    const failed = () => {
      if (playing === audio) stop();
    };
    audio.onerror = failed;
    audio.src = url;
    audio.play().then(() => {
      if (playing === audio) nextPlay = performance.now() + 3000;
    }, failed);
  }

  const cancelTap = bindExploreTap(canvas, surface, hitsSauce, play, signal);
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) stop();
  }, { signal });
  signal.addEventListener('abort', stop, { once: true });
  return {
    update(walk) {
      const active = (walk?.[0] ?? 0) >= 0.999;
      if (exploring && !active) stop();
      exploring = active;
    }
  };
}
