import * as THREE from 'three';
import { createWaiter } from './village-waiter.js';

const kitchens = {
  'ham-cheese': {
    prefix: 'Ham & Cheese · ',
    props: [
      { name: 'Ham', action: 'add ham to the pasta', audio: 'grandmotherWheelsUrl', label: 'If my grandmother had wheels…' },
    ],
  },
  'french-alliums': {
    prefix: 'French Alliums · ',
    props: [
      { name: 'Onion', action: 'pronounce onion', audio: 'onyoUrl', label: 'ONYO!' },
    ],
  },
  ninos: {
    prefix: 'Nino’s · ',
    props: [
      { name: 'Bell', action: 'ring the bell', audio: 'myNameIsNinoUrl', label: 'My name’s NINOOO!' },
      { name: 'Photos', action: 'inspect the cleaning photos', label: '8:00–8:02 AM · An entire cleaning shift.' },
    ],
  },
};

const reach = 3.5;
const smooth = THREE.MathUtils.smootherstep;
const photoDuration = 3200;
const envelope = t => smooth(Math.min(t, 1 - t), 0, .16);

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

// The blue tasting plate is 52 cm right of the studio centre.
const pasta = new THREE.Vector3(15.98, 2.376, -83.78);
const servingScale = .55;
function addHam(target) {
  const { pieces, origin } = target;
  if (!pieces) return;

  // The board is flat but the macaroni slopes down about 2 cm over 8 cm.
  // Save the original heights so repeated tosses never distort the pile.
  const layers = meshesOf(pieces).map(mesh => {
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

// Word onsets in onyo.mp3, including the accelerating repeats before
// "right here". Use the media clock so buffering never advances the pile.
const onyoCues = [
  .66, 1.67, 2.39, 3.45, 4.65, 5.36, 6.2, 6.94, 7.65,
  8.22, 8.68, 9.11, 9.52, 9.91, 10.28,
];

function onion({ pivot, origin }, room) {
  const pile = new THREE.Group();
  pile.position.copy(origin);
  pile.rotation.y = THREE.MathUtils.degToRad(104); // align with the cutting board
  room.add(pile);
  // Five rows of borrowed meshes, leaving the real onion untouched.
  for (let row = 0; row < 5; row++) {
    for (let i = 0; i < 5 - row; i++) {
      const copy = pivot.clone();
      copy.position.set((i - (4 - row) / 2) * .109, row * .088, .152);
      copy.rotation.y = pile.children.length * 2.4;
      pile.add(copy);
    }
  }
  return {
    draw(t, seconds) {
      pile.children.forEach((copy, i) => {
        const age = seconds - onyoCues[i];
        copy.visible = age >= 0;
        if (!copy.visible) return;
        const pop = smooth(age, 0, .135);
        const settle = smooth(age, .135, .29);
        copy.scale.setScalar(.52 * (1.18 * pop - .18 * settle));
        copy.rotation.z = (i % 2 ? 1 : -1) * .4 * (1 - settle);
      });
      pile.scale.setScalar(1 - smooth(t, .978, 1));
    },
    finish() { pile.removeFromParent(); },
  };
}

function effect(target, room, camera) {
  switch (target.name) {
    case 'Ham': return addHam(target);
    case 'Bell': return createWaiter(target.bounds, room, camera);
    case 'Onion': return onion(target, room);
    case 'Photos': return {
      draw(t) {
        target.pivot.position.y = target.origin.y + .145 * envelope(t);
        target.pivot.rotation.y = .12 * Math.sin(t * 4 * Math.PI) * envelope(t);
      },
      finish() {
        target.pivot.position.copy(target.origin);
        target.pivot.rotation.y = 0;
      },
    };
  }
}

// One-shot reactions, separate from the collect-all sequences in other houses.
export function createKitchenInteraction(id, [world, room], camera, controls, signal, redraw) {
  const kitchen = kitchens[id];
  if (!kitchen || !controls.surface) return;
  const { prefix, props } = kitchen;
  const { tour } = controls;
  const status = tour.querySelector('#explore-reaction-status');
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
    if (prop.name === 'Onion' || prop.name === 'Photos') {
      const origin = bounds.getCenter(new THREE.Vector3());
      origin.y = bounds.min.y;
      Object.assign(target, { pivot: pivotAt(room, node, origin), origin });
    }
    if (prop.name === 'Ham') {
      const pieces = named(room, prefix + 'Diced ham');
      if (pieces) {
        const box = new THREE.Box3().setFromObject(pieces);
        target.origin = box.getCenter(new THREE.Vector3());
        target.origin.y = box.min.y;
        target.pieces = pivotAt(room, pieces, target.origin);
        target.meshes.push(...meshesOf(pieces));
        target.bounds.union(box);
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
      const animation = effect(target, room, camera);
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
        const t = audio ? audio.currentTime / (audio.duration || 1) : (performance.now() - startedAt) / photoDuration;
        // A settled prop can stay in place until the audio ends without redrawing the village.
        const settled = animation.draw(Math.min(t, 1), audio?.currentTime);
        redraw();
        session.frame = settled ? null : requestAnimationFrame(draw);
      }
      draw();
    }
    if (!target.audio) {
      session.timer = setTimeout(stop, photoDuration);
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
