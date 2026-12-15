import * as THREE from 'three';

const reach = 3.5;

// Each streamed interior owns its discovery set and optional completion scene.
export function createPropReactions(roots, camera, controls, signal, { prefix, directory, props, bonus }) {
  const { tour, surface } = controls;
  const status = tour?.querySelector('#explore-reaction-status');
  const url = tour?.dataset[directory];
  if (!surface || !url) return;

  // A separate prop can launch the bonus explicitly after the discoveries.
  const objects = bonus.trigger ? [...props, bonus.trigger] : props;
  const bounds = new THREE.Box3();
  for (const prop of objects) for (const region of prop.regions) bounds.union(region);
  const meshes = [];
  for (const root of roots) root.traverse(mesh => {
    if (mesh.isMesh && mesh.userData.name?.startsWith(prefix)) meshes.push(mesh);
  });

  const targets = objects.flatMap(prop => {
    const target = {
      ...prop,
      trigger: prop === bonus.trigger,
      action: prop.action ?? 'inspect the ' + prop.label.toLowerCase(),
      meshes: meshes.filter(mesh => mesh.userData.name.startsWith(prefix + prop.batch)),
    };
    // Separate servings can share one discovery without lighting up across the counter.
    return prop.separate ? prop.regions.map(region => ({ ...target, regions: [region] })) : [target];
  });
  const found = new Set();
  let exploring = false, playing = null, bonusPlayed = false, waiting = false, endEffect;
  let hideReveal;
  const unlocked = () => found.size === props.length && !bonusPlayed;

  function syncReveal() {
    if (!bonus.reveal) return;
    if (exploring && unlocked() && !signal.aborted && !document.hidden) {
      hideReveal ??= bonus.reveal(meshes);
    } else if (hideReveal) {
      hideReveal();
      hideReveal = null;
    }
  }

  function target(caster, pointer) {
    if (!exploring || document.hidden || bounds.distanceToPoint(camera.position) > reach) return;
    caster.setFromCamera(pointer, camera);
    if (!targets.some(prop => prop.regions.some(region => caster.ray.intersectsBox(region)))) return;
    caster.far = reach;
    // Only the nearest surface counts. The exterior includes walls and glass.
    const hit = caster.intersectObjects(meshes, false)[0];
    if (hit) return targets.find(prop =>
      (!prop.trigger || unlocked()) && prop.meshes.includes(hit.object) &&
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
    controls.cancel();
    if (!playing) return;
    const audio = playing;
    playing = null;
    waiting = false;
    if (status) status.textContent = '';
    endEffect?.();
    endEffect = null;
    if (bonus.trigger) bonusPlayed = false;
    syncReveal();
    audio.onplaying = audio.onended = audio.onerror = null;
    audio.pause();
    audio.removeAttribute('src');
    audio.load();
    controls.refresh();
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
        if (bonusPlayed) return;
        bonusPlayed = true;
        syncReveal();
        endEffect = bonus.animate?.(meshes, audio);
        if (status) status.textContent = clip.label;
      } else {
        found.add(clip.id);
        syncReveal();
        if (status) status.textContent = bonus.trigger && unlocked() ? bonus.hint :
          `${clip.label} · ${found.size}/${props.length} found`;
      }
    };
    audio.onended = () => {
      // Complete a new round to replay a manually triggered finale. An
      // interruption keeps the discoveries so the visitor can try again.
      if (bonus.trigger && clip === bonus) found.clear();
      if (bonus.trigger || !unlocked()) return stop();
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
    start(prop.trigger || (unlocked() && prop.id === bonus.subject) ? bonus : prop);
  }

  controls.register((ray, point) => !playing && target(ray, point), play);
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) stop();
    syncReveal();
  }, { signal });
  signal.addEventListener('abort', () => {
    stop();
    syncReveal();
  }, { once: true });
  return {
    update(walk) {
      const active = (walk?.[0] ?? 0) >= 0.999;
      exploring = active;
      if (playing && (!active || (bonus.trigger && bounds.distanceToPoint(camera.position) > 6))) stop();
      syncReveal();
      if (waiting) {
        if (bounds.distanceToPoint(camera.position) > 6) stop();
        else if (bonusInView()) start(bonus);
      }
    }
  };
}
