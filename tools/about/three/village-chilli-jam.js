import * as THREE from 'three';
import { bindExploreTap } from './explore-tap.js';

const reach = 3.5;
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
const kitchen = new THREE.Box3();
for (const prop of props) for (const region of prop.regions) kitchen.union(region);

export function createChilliJamInteraction(roots, camera, canvas, signal) {
  const tour = canvas.closest('#about-tour');
  const surface = tour?.querySelector('#village-look-surface');
  const status = tour?.querySelector('#chilli-jam-status');
  const directory = tour?.dataset.chilliJamReactions;
  if (!surface || !directory) return;

  const meshes = [];
  for (const root of roots) root.traverse(mesh => {
    if (mesh.isMesh && mesh.userData.name?.startsWith('Chilli Jam · ')) meshes.push(mesh);
  });

  let exploring = false, playing = null, bonusPlayed = false;
  const found = new Set();
  function target(caster, pointer) {
    if (!exploring || document.hidden || kitchen.distanceToPoint(camera.position) > reach) return;
    caster.setFromCamera(pointer, camera);
    if (!caster.ray.intersectsBox(kitchen)) return;
    caster.far = reach;
    // Test only the first visible surface, including glass and other props.
    const hit = caster.intersectObjects(meshes, false)[0];
    if (hit) return props.find(prop => prop.regions.some(region => region.containsPoint(hit.point)));
  }

  function stop() {
    cancelTap();
    if (status) status.textContent = '';
    if (!playing) return;
    const audio = playing;
    playing = null;
    audio.onplaying = audio.onended = audio.onerror = null;
    audio.pause();
    audio.removeAttribute('src');
    audio.load();
  }

  function play(prop) {
    if (playing) return;
    const audio = new Audio();
    playing = audio;
    audio.volume = 0.35;
    const failed = () => {
      if (playing === audio) stop();
    };
    audio.onerror = failed;
    function start(clip) {
      audio.onplaying = () => {
        if (clip === bonus) bonusPlayed = true;
        else found.add(clip.id);
        if (status) status.textContent = clip === bonus ? clip.label :
          `${clip.label} · ${found.size}/${props.length} found`;
      };
      audio.onended = () => {
        if (clip !== bonus && found.size === props.length && !bonusPlayed) start(bonus);
        else stop();
      };
      audio.src = directory + '/' + clip.id + '.mp3';
      audio.play().catch(failed);
    }
    start(prop);
  }

  const cancelTap = bindExploreTap(canvas, surface, target, play, signal);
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
