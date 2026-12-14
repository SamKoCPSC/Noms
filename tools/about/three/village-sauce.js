import * as THREE from 'three';

const reach = 3.5;
const tolerance = 0.13;
// Table 07's plate, empty sauce boat and ticket on the centre of the pass.
const order = new THREE.Box3(new THREE.Vector3(19.22, 0.69, 75.86), new THREE.Vector3(20.55, 0.97, 76.44));

// Each printed wrap is a connected component of one indexed mesh. Recover
// individual bottles once so adjacent bottles never share a highlight.
function labelTargets(labels, meshes) {
  const { index, attributes: { position } } = labels.geometry;
  const parent = Array.from({ length: position.count }, (_, i) => i);
  function root(i) {
    while (parent[i] !== i) i = parent[i];
    return i;
  }
  for (let i = 0; i < index.count; i += 3) {
    const first = root(index.getX(i));
    parent[root(index.getX(i + 1))] = first;
    parent[root(index.getX(i + 2))] = first;
  }
  const groups = new Map();
  const point = new THREE.Vector3();
  for (let i = 0; i < position.count; i++) {
    const id = root(i);
    if (!groups.has(id)) groups.set(id, new THREE.Box3());
    groups.get(id).expandByPoint(point.fromBufferAttribute(position, i).applyMatrix4(labels.matrixWorld));
  }
  return Array.from(groups.values(), box => {
    const center = box.getCenter(new THREE.Vector3());
    const height = box.max.y - box.min.y;
    // The paper covers the part between 35 and 135 mm above the base.
    const region = box.clone().expandByScalar(.002);
    region.min.y -= height * .35;
    region.max.y += height * .94;
    return { center, action: 'find the lamb sauce', meshes, regions: [region] };
  });
}

export function createSauceInteraction(roots, camera, controls, signal) {
  const { tour, surface } = controls;
  const url = tour?.dataset.lambSauceUrl;
  if (!surface || !url) return;

  const solids = [];
  const bottles = [];
  const pass = { action: 'check the order', meshes: [], regions: [order] };
  let labels;
  for (const root of roots) root.traverse((mesh) => {
    const name = mesh.userData.name;
    if (!mesh.isMesh || !name?.startsWith('The Sauce · ')) return;
    if (name === 'The Sauce · Printed labels') labels = mesh;
    if (name === 'The Sauce · Printed labels' || name === 'The Sauce · House sauce') bottles.push(mesh);
    if (name === 'The Sauce · Service plates') pass.meshes.push(mesh);
    if (mesh.userData.walkable) solids.push(mesh);
  });
  if (!labels) return;

  const point = new THREE.Vector3();
  const bounds = new THREE.Box3().setFromObject(labels).union(order);
  const targets = labelTargets(labels, bottles);
  let cooldown;
  let exploring = false;
  let playing = null;
  let nextPlay = 0;

  function hitsSauce(caster, pointer) {
    if (!exploring || playing || performance.now() < nextPlay || document.hidden) return false;
    if (bounds.distanceToPoint(camera.position) > reach) return false;
    caster.setFromCamera(pointer, camera);
    const ray = caster.ray;
    let distance = ray.intersectBox(order, point) ? point.distanceTo(camera.position) : Infinity;
    let target = pass;
    let closest = Infinity;
    for (const bottle of targets) {
      const d = bottle.center.distanceTo(camera.position);
      if (d > reach || d > distance + tolerance) continue;
      const gap = ray.distanceSqToPoint(bottle.center);
      if (gap > tolerance ** 2 || (Math.abs(d - distance) < tolerance && gap >= closest)) continue;
      distance = d;
      closest = gap;
      target = bottle;
    }
    if (distance > reach) return false;
    // Use the actual shelves here. Walking collisions fill narrow shelf gaps.
    caster.far = distance - 0.05;
    if (!caster.intersectObjects(solids, false).length) return target;
  }

  function stop() {
    controls.cancel();
    if (!playing) return;
    const audio = playing;
    playing = null;
    audio.onended = audio.onerror = null;
    audio.pause();
    audio.removeAttribute('src');
    audio.load();
    controls.refresh();
    if (exploring && !signal.aborted && nextPlay > performance.now()) {
      cooldown = setTimeout(() => controls.refresh(), nextPlay - performance.now() + 1);
    }
  }

  function play() {
    if (playing || performance.now() < nextPlay) return;
    clearTimeout(cooldown);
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

  controls.register(hitsSauce, play);
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) stop();
  }, { signal });
  signal.addEventListener('abort', () => { clearTimeout(cooldown); stop(); }, { once: true });
  return {
    update(walk) {
      const active = (walk?.[0] ?? 0) >= 0.999;
      if (!active && exploring) clearTimeout(cooldown);
      exploring = active;
      if (!active && playing) stop();
    }
  };
}
