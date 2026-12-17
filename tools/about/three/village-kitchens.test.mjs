import assert from 'node:assert/strict';
import test from 'node:test';
import * as THREE from 'three';
import { loadScene, tapFixture } from './explore-tap-fixture.mjs';
import { createKitchenInteraction } from './village-kitchens.js';

const urls = {
  grandmotherWheelsUrl: '/about/grandmother-wheels.mp3',
  onyoUrl: '/about/onyo.mp3',
  myNameIsNinoUrl: '/about/my-name-is-nino.mp3',
};

// World-space geometry as exported by the village baker. Include both a
// single mesh and a node with children (GLTFLoader's multiple primitives).
function prop(root, name, x, y, z, width, height, depth, grouped = false) {
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(width, height, depth).translate(x, y, z));
  const node = grouped ? new THREE.Group().add(mesh) : mesh;
  node.userData.name = name;
  root.add(node);
  return node;
}

function setup(t, id, reduced = false) {
  const fixture = tapFixture(t, urls);
  const { controls, camera, events } = fixture;
  const room = new THREE.Group(), world = new THREE.Group();
  if (id === 'ham-cheese') {
    prop(room, 'Ham & Cheese · Ham', 15.883, 2.324, -84.54, .28, .03, .45);
    prop(room, 'Ham & Cheese · Diced ham', 15.883, 2.369, -84.54, .21, .06, .32);
    prop(world, 'Ham & Cheese · Bicycle', 20.211, 2.1, -82.265, .3, .5, 1.2);
    prop(world, 'Ham & Cheese · Bicycle rear', 20.211, 1.7517, -82.82, .04, .726, .726);
    prop(world, 'Ham & Cheese · Bicycle front', 20.211, 1.7517, -81.71, .04, .726, .726);
  } else if (id === 'french-alliums') {
    prop(room, 'French Alliums · Onion', 0, 1, 0, .2, .24, .2, true);
    prop(world, 'French Alliums · Wall', 0, 1, -.5, 1, 2, .04);
  } else {
    prop(room, 'Nino’s · Bell', .4, 1, 0, .2, .18, .2);
    prop(room, 'Nino’s · Photos', -.25, 1.1, 0, .8, .35, .12);
  }
  let frame;
  for (const [key, value] of Object.entries({
    requestAnimationFrame: fn => {
      frame = () => { frame = null; fn(); };
      return 1;
    },
    cancelAnimationFrame: () => { frame = null; },
    matchMedia: () => ({ matches: reduced }),
  })) {
    const previous = Object.getOwnPropertyDescriptor(globalThis, key);
    Object.defineProperty(globalThis, key, { value, configurable: true });
    t.after(() => previous ? Object.defineProperty(globalThis, key, previous) : delete globalThis[key]);
  }
  const draw = () => room.updateMatrixWorld();
  const interaction = createKitchenInteraction(id, [world, room], camera, controls, events.signal, draw);
  function aim(point, eye, walk = [1]) {
    camera.position.set(...eye);
    camera.lookAt(...point);
    camera.updateMatrixWorld();
    draw();
    interaction.update(walk);
    controls.refresh(false);
  }
  return { ...fixture, interaction, room, world, aim, frame: () => frame };
}

test('F tosses only the ham onto the pasta and leaves the bicycle outside', t => {
  const { doc, controls, frame, aim, recordings, tap, room, world } = setup(t, 'ham-cheese');
  const target = [15.883, 2.355, -84.54];
  aim(target, [15.1, 3, -84.54]);
  assert.equal(controls.focus.action, 'add ham to the pasta');
  const { pivot: pieces, meshes, origin } = controls.focus;
  const positions = pieces.children[0].geometry.attributes.position;
  const originalY = positions.getY(0);
  assert.equal(meshes.length, 2, 'board and pieces share the highlight');
  const original = world.children.map(m => m.matrixWorld.clone());
  doc.dispatchEvent(Object.assign(new Event('keydown'), { key: 'F' }));
  const audio = recordings[0];
  assert.equal(audio.src, urls.grandmotherWheelsUrl);
  audio.duration = 10;
  audio.currentTime = .425;
  audio.onplaying();
  assert.ok(pieces.position.y > origin.y + .2, 'ham clears the countertop');
  audio.currentTime = .9;
  frame()();
  assert.deepEqual(pieces.position.toArray(), [15.98, 2.376, -83.78]);
  assert.ok(positions.getY(0) < originalY, 'the outer pieces settle on the sloping pasta');
  assert.ok(!frame(), 'the settled ham needs no more animation frames');
  assert.ok(!audio.paused && audio.src, 'the dialogue continues');
  audio.currentTime = 8;
  assert.deepEqual(pieces.position.toArray(), [15.98, 2.376, -83.78], 'ham stays on the plate during the follow-up');
  audio.onplaying();
  tap();
  assert.equal(recordings.length, 1);
  assert.equal(room.children.length, 2, 'no extra props appear on the counter');
  assert.deepEqual(world.children.map(m => m.matrixWorld), original);
  audio.onended();
  assert.equal(room.children.length, 2);
  assert.deepEqual(pieces.position, origin);
  assert.equal(positions.getY(0), originalY);
  assert.equal(pieces.scale.x, 1);
  assert.ok(!frame() && !audio.src);
});

test('each ONYO adds one onion and the pile clears after playback or on exit', t => {
  const { controls, recordings, aim, tap, interaction, status, frame, room } = setup(t, 'french-alliums');
  aim([0, 1, 0], [0, 1.65, 1.45]);
  const original = controls.focus.pivot;
  tap();
  const audio = recordings[0];
  assert.equal(audio.src, urls.onyoUrl);
  audio.duration = 11.284;
  audio.currentTime = 0;
  audio.onplaying();
  assert.match(status.textContent, /ONYO/);
  const pile = room.children.at(-1);
  const visible = () => pile.children.filter(copy => copy.visible).length;
  assert.equal(visible(), 0);
  const beats = [.7, 1.7, 2.4, 3.5, 4.7, 5.4, 6.3, 7, 7.7, 8.3, 8.7, 9.2, 9.6, 10, 10.3];
  beats.forEach((seconds, i) => {
    audio.currentTime = seconds;
    frame()();
    assert.equal(visible(), i + 1);
  });
  audio.currentTime = 1;
  frame()();
  assert.equal(visible(), 1, 'seeking resets the pile to the current word');
  audio.onended();
  assert.deepEqual(room.children, [original]);
  assert.equal(controls.focus.pivot, original);
  tap();
  recordings.at(-1).onplaying();
  interaction.update(null);
  assert.deepEqual(room.children, [original]);
  assert.ok(!frame() && !status.textContent && recordings.at(-1).paused);
});

test('the bell summons a waiter in a puff of smoke and the photos independently reveal the two-minute cleaning shift', t => {
  const { controls, frame, aim, recordings, tap, doc, status, advance, room } = setup(t, 'ninos');
  const eye = [0, 1.62, 1.36];
  aim([.4, 1, 0], eye);
  assert.equal(controls.focus.action, 'ring the bell');
  tap(110, 'mouse');
  assert.equal(recordings[0].src, urls.myNameIsNinoUrl);
  const count = room.children.length;
  recordings[0].duration = 3.351;
  recordings[0].currentTime = .22;
  recordings[0].onplaying();
  assert.match(status.textContent, /NINOOO/);
  const stage = room.children.at(-1);
  const [waiter, puff] = stage.children;
  assert.ok(puff.visible && puff.material.opacity > .5);
  assert.ok(waiter.scale.x < 1);
  recordings[0].currentTime = 2;
  frame()();
  assert.equal(waiter.scale.x, 1);
  assert.ok(!puff.visible);
  recordings[0].currentTime = 3.1;
  frame()();
  assert.ok(puff.visible && waiter.scale.x < 1);
  let disposed = 0;
  puff.geometry.addEventListener('dispose', () => disposed++);
  recordings[0].onended();
  assert.equal(disposed, 1);
  assert.equal(room.children.length, count);
  aim([-.25, 1.1, 0], eye);
  const photos = controls.focus;
  assert.match(photos.action, /photos/);
  tap();
  assert.equal(recordings.length, 1);
  assert.match(status.textContent, /8:02/);
  advance(800);
  frame()();
  assert.ok(photos.pivot.position.y > photos.origin.y);
  doc.hidden = true;
  doc.dispatchEvent(new Event('visibilitychange'));
  assert.equal(status.textContent, '');
  assert.deepEqual(photos.pivot.position, photos.origin);
  assert.ok(!frame());
});

test('the waiter stays below the caption when summoned up close in portrait', t => {
  const { camera, room, aim, recordings, tap } = setup(t, 'ninos');
  camera.aspect = 390 / 740;
  camera.updateProjectionMatrix();
  aim([.4, 1, 0], [.4, 1.53, 1.25]);
  tap();
  const audio = recordings[0];
  audio.duration = 3.351;
  audio.currentTime = 2.14;
  audio.onplaying();
  const figure = room.children.at(-1).children[0];
  const bounds = new THREE.Box3().setFromObject(figure, true);
  const top = bounds.getCenter(new THREE.Vector3());
  top.y = bounds.max.y;
  const topPx = (1 - top.project(camera).y) * 740 / 2;
  assert.ok(topPx > 178 && topPx < 300, 'the waiter fits between the caption and bell');
  audio.onended();
});

test('the waiter turns on the punchline and seeking restores the earlier pose', t => {
  const { frame, aim, recordings, tap, room } = setup(t, 'ninos');
  aim([.4, 1, 0], [0, 1.62, 1.36]);
  tap();
  const audio = recordings[0];
  audio.duration = 3.351;
  audio.currentTime = 1.5;
  audio.onplaying();
  const waist = room.getObjectByName('Waist');
  const mouth = room.getObjectByName('Mouth');
  const pause = waist.position.y;
  assert.ok(waist.rotation.y < 0 && mouth.scale.y < mouth.scale.x);
  audio.currentTime = 2.14;
  frame()();
  assert.ok(waist.rotation.y > 0 && waist.position.y > pause);
  assert.ok(mouth.scale.y > mouth.scale.x);
  audio.currentTime = 1.5;
  frame()();
  assert.equal(waist.position.y, pause);
  assert.ok(waist.rotation.y < 0 && mouth.scale.y < mouth.scale.x);
  audio.onended();
});

test('only visible, nearby props are eligible and playback errors allow retry', t => {
  const { controls, frame, recordings, tap, aim, events, room } = setup(t, 'french-alliums', true);
  const near = [0, 1.6, 1.5], point = [0, 1, 0];
  aim(point, near, []);
  assert.ok(!controls.focus);
  aim(point, [0, 1.6, -1.5]);
  assert.ok(!controls.focus, 'wall should occlude the onion');
  aim(point, [0, 1.6, 4.6]);
  assert.ok(!controls.focus);
  aim(point, near);
  tap();
  recordings[0].onerror();
  assert.ok(controls.focus);
  tap();
  recordings[1].onplaying();
  assert.equal(room.children.at(-1).children.filter(copy => copy.visible).length, 15);
  assert.ok(!frame());
  events.abort();
  assert.ok(!controls.focus && recordings[1].paused);
});

// Real sight lines at adult eye height, including foreground utensils and signs.
test('visitors can aim at each shipped kitchen prop without a wall or counter intercepting the ray', async t => {
  const world = await loadScene('world');
  const views = [
    ['ham-cheese', 'Ham', [14.68, 3.056, -84.545], [15.883, 2.351, -84.545]],
    ['french-alliums', 'Onion', [44.64, 2.275, -4.326], [43.558, 1.684, -4.086]],
    ['ninos', 'Bell', [40.38, 1.213, 55.84], [40.778, .681, 57.199]],
    ['ninos', 'Photos', [40.82, 1.213, 55.68], [41.409, .798, 57.306]],
  ];
  for (const [id, name, eye, aim] of views) {
    await t.test(name, async t => {
      const room = await loadScene(id);
      const { camera, controls, events } = tapFixture(t, urls);
      const interaction = createKitchenInteraction(id, [world, room], camera, controls, events.signal,
        () => room.updateMatrixWorld());
      camera.position.fromArray(eye);
      camera.lookAt(...aim);
      camera.updateMatrixWorld();
      room.updateMatrixWorld();
      interaction.update([1]);
      controls.refresh(false);
      assert.equal(controls.focus?.name, name);
      if (name === 'Ham') assert.equal(controls.focus.meshes.length, 2);
    });
  }
});
