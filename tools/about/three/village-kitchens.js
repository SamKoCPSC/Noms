import * as THREE from 'three';
import { hamCheese } from './village-ham-cheese.js';
import { frenchAlliums } from './village-french-alliums.js';
import { ninos } from './village-ninos.js';
import { apricotVilla } from './village-apricot-villa.js';
import { pizzaShop } from './village-pizza-shop.js';
import { immeasurableChicken } from './village-immeasurable-chicken.js';
import { coffeeShop } from './village-coffee-shop.js';

const kitchens = {
  'ham-cheese': hamCheese,
  'french-alliums': frenchAlliums,
  ninos,
  'apricot-villa': apricotVilla,
  'just-one-more-slice': pizzaShop,
  'immeasurable-chicken': immeasurableChicken,
  'fresh-pot-coffee': coffeeShop,
};

const reach = 3.5;

function named(root, name) {
  let found;
  root.traverse(object => { if (object.userData.name === name) found = object; });
  return found;
}

function meshesOf(object) {
  const meshes = [];
  object.traverse(child => { if (child.isMesh) meshes.push(child); });
  return meshes;
}

// The exported nodes are in world space. Give each movable prop a local
// origin without modifying vertex data, including multi-material children.
function pivotAt(parent, object, origin) {
  const pivot = new THREE.Group();
  pivot.position.copy(origin);
  parent.add(pivot);
  pivot.attach(object);
  return pivot;
}

// One-shot reactions, separate from the collect-all sequences in other houses.
export function createKitchenInteraction(id, [world, room], camera, controls, signal, redraw) {
  const kitchen = kitchens[id];
  if (!kitchen || !controls.surface) return;
  const { prefix, props } = kitchen;
  const { tour } = controls;
  const status = tour.querySelector('#explore-reaction-status');
  kitchen.install?.(room);
  const solids = meshesOf(room);
  world.traverse(object => {
    if (object.userData.name?.startsWith(prefix)) solids.push(...meshesOf(object));
  });
  const targets = [];
  for (const prop of props) {
    const node = named(room, prefix + prop.name);
    if (!node || (prop.audio && !tour.dataset[prop.audio])) continue;
    const bounds = new THREE.Box3().setFromObject(node);
    const target = { ...prop, node, bounds, meshes: meshesOf(node) };
    // A movable part can be the entire target or a separate batch that
    // shares its highlight and hit area with the stationary prop.
    if (prop.movingPart) {
      const part = prop.movingPart === prop.name ? node : named(room, prefix + prop.movingPart);
      if (part) {
        const box = part === node ? bounds : new THREE.Box3().setFromObject(part);
        target.origin = box.getCenter(new THREE.Vector3());
        target.origin.y = box.min.y;
        target.pivot = pivotAt(room, part, target.origin);
        target.movingMeshes = part === node ? target.meshes : meshesOf(part);
        if (part !== node) {
          target.meshes.push(...target.movingMeshes);
          target.bounds.union(box);
        }
      }
    }
    targets.push(target);
  }
  if (!targets.length) return;

  let exploring = false, active;
  function hit(ray, point) {
    if (active || !exploring || document.hidden || !room.visible) return;
    if (!targets.some(t => t.bounds.distanceToPoint(camera.position) <= reach)) return;
    ray.setFromCamera(point, camera);
    if (!targets.some(t => ray.ray.intersectsBox(t.bounds))) return;
    ray.far = reach;
    const nearest = ray.intersectObjects(solids, false)[0];
    if (nearest) return targets.find(t => t.meshes.includes(nearest.object));
  }

  function stop() {
    if (!active) return;
    const { animation, audio, frame, timer } = active;
    active = null;
    if (frame != null) cancelAnimationFrame(frame);
    if (timer != null) clearTimeout(timer);
    if (audio) {
      audio.onerror = audio.onended = audio.onplaying = null;
      audio.pause();
      audio.removeAttribute('src');
      audio.load();
    }
    if (status) status.textContent = '';
    animation?.finish();
    room.updateMatrixWorld();
    controls.cancel();
    controls.refresh(false);
    redraw();
  }

  function play(target) {
    if (active) return;
    const session = {};
    active = session;
    const reduced = globalThis.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    function start() {
      if (active !== session || session.started) return;
      session.started = true;
      if (status) status.textContent = target.label;
      const animation = target.animate(target, room, camera);
      session.animation = animation;
      if (!animation) return;
      if (reduced) {
        animation.draw(.65, Infinity);
        redraw();
        return;
      }
      const startedAt = performance.now();
      function draw() {
        if (session !== active) return;
        const { audio } = session;
        const t = audio ? audio.currentTime / (audio.duration || 1) : (performance.now() - startedAt) / target.durationMs;
        // A settled prop can stay in place until the audio ends without redrawing the village.
        const settled = animation.draw(Math.min(t, 1), audio?.currentTime);
        redraw();
        session.frame = settled ? null : requestAnimationFrame(draw);
      }
      draw();
    }
    if (!target.audio) {
      session.timer = setTimeout(stop, target.durationMs);
      start();
      return;
    }
    const audio = new Audio();
    session.audio = audio;
    audio.volume = .35;
    audio.onplaying = start;
    audio.onended = stop;
    audio.onerror = () => { if (active === session) stop(); };
    audio.src = tour.dataset[target.audio];
    audio.play().catch(audio.onerror);
  }

  controls.register(hit, play);
  document.addEventListener('visibilitychange', () => { if (document.hidden) stop(); }, { signal });
  signal.addEventListener('abort', stop, { once: true });
  return {
    update(walk) {
      const nearby = (walk?.[0] ?? 0) >= .999 &&
        targets.some(t => t.bounds.distanceToPoint(camera.position) <= 6);
      if (nearby === exploring) return;
      exploring = nearby;
      if (!nearby) stop();
    },
  };
}
