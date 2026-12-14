import * as THREE from 'three';
import { bindExploreTap } from './explore-tap.js';

const reach = 3.5;

// Each streamed interior owns its discovery set and optional completion scene.
export function createPropReactions(roots, camera, canvas, signal, { prefix, directory, props, bonus }) {
  const tour = canvas.closest('#about-tour');
  const surface = tour?.querySelector('#village-look-surface');
  const status = tour?.querySelector('#explore-reaction-status');
  const url = tour?.dataset[directory];
  if (!surface || !url) return;

  const bounds = new THREE.Box3();
  for (const prop of props) for (const region of prop.regions) bounds.union(region);
  const meshes = [];
  for (const root of roots) root.traverse(mesh => {
    if (mesh.isMesh && mesh.userData.name?.startsWith(prefix)) meshes.push(mesh);
  });

  const found = new Set();
  let exploring = false, playing = null, bonusPlayed = false, waiting = false, endEffect;
  function target(caster, pointer) {
    if (!exploring || document.hidden || bounds.distanceToPoint(camera.position) > reach) return;
    caster.setFromCamera(pointer, camera);
    if (!caster.ray.intersectsBox(bounds)) return;
    caster.far = reach;
    // Only the nearest surface counts. The exterior includes walls and glass.
    const hit = caster.intersectObjects(meshes, false)[0];
    if (hit) return props.find(prop =>
      (!prop.batch || hit.object.userData.name.startsWith(prefix + prop.batch)) &&
      prop.regions.some(region => region.containsPoint(hit.point)));
  }

  const probe = new THREE.Raycaster();
  const screen = new THREE.Vector3();
  function bonusInView() {
    if (!bonus.focus) return true;
    screen.copy(bonus.focus).project(camera);
    return Math.abs(screen.x) < 0.85 && Math.abs(screen.y) < 0.85 && Math.abs(screen.z) < 1 &&
      target(probe, screen)?.id === bonus.subject;
  }

  function stop() {
    cancelTap();
    if (!playing) return;
    const audio = playing;
    playing = null;
    waiting = false;
    if (status) status.textContent = '';
    endEffect?.();
    endEffect = null;
    audio.onplaying = audio.onended = audio.onerror = null;
    audio.pause();
    audio.removeAttribute('src');
    audio.load();
  }

  function start(clip) {
    waiting = false;
    const audio = playing;
    const failed = () => {
      if (playing === audio) stop();
    };
    audio.onerror = failed;
    audio.onplaying = () => {
      if (clip === bonus) {
        if (!bonusPlayed) endEffect = bonus.animate?.(meshes, audio);
        bonusPlayed = true;
      } else found.add(clip.id);
      if (status) status.textContent = clip === bonus ? clip.label :
        `${clip.label} · ${found.size}/${props.length} found`;
    };
    audio.onended = () => {
      if (bonusPlayed || found.size < props.length) return stop();
      if (bonusInView()) return start(bonus);
      waiting = true;
      if (status) status.textContent = bonus.hint;
    };
    audio.src = url + '/' + clip.id + '.mp3';
    audio.play().catch(failed);
  }

  function play(prop) {
    if (playing && !waiting) return;
    playing ??= new Audio();
    playing.volume = 0.35;
    const unlocked = found.size === props.length && !bonusPlayed;
    start(unlocked && prop.id === bonus.subject ? bonus : prop);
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
      if (waiting) {
        if (bounds.distanceToPoint(camera.position) > 6) stop();
        else if (bonusInView()) start(bonus);
      }
    }
  };
}
