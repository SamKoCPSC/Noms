import assert from 'node:assert/strict';
import test from 'node:test';
import * as THREE from 'three';
import { loadScene, tapFixture } from './explore-tap-fixture.mjs';
import { createKitchenInteraction } from './village-kitchens.js';

const urls = {
  eggStormUrl: '/about/egg-storm.mp3',
  grandmotherWheelsUrl: '/about/grandmother-wheels.mp3',
  knittedSleeveUrl: '/about/knitted-sleeve.mp3',
  sausageInAHoleUrl: '/about/sausage-in-a-hole.mp3',
  onyoUrl: '/about/onyo.mp3',
  myNameIsNinoUrl: '/about/my-name-is-nino.mp3',
  justOneMoreSliceUrl: '/about/just-one-more-slice.mp3',
  immeasurableChickenUrl: '/about/immeasurable-chicken.mp3',
  freshPotCoffeeUrl: '/about/fresh-pot-coffee.mp3',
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
  } else if (id === 'just-one-more-slice') {
    prop(room, 'Just One More Slice · Pizza', 76.29, 2.149, -51.903, .5, .048, .5, true);
    prop(room, 'Just One More Slice · Cutter', 76.668, 2.124, -51.96, .1, .044, .28, true);
  } else if (id === 'immeasurable-chicken') {
    prop(room, 'Immeasurable Chicken · Box', 79.928, 1.654, -22.429, .2, .06, .16, true);
    prop(room, 'Immeasurable Chicken · Box lid', 79.928, 1.682, -22.430, .206, .034, .166, true);
    prop(room, 'Immeasurable Chicken · Shrimp and biscuit', 79.916, 1.662, -22.418, .145, .05, .144, true);
    prop(room, 'Immeasurable Chicken · Scorecard', 79.545, 1.616, -22.686, .21, .03, .275, true);
    prop(room, 'Immeasurable Chicken · Scorecard · ic-scorecard', 79.548, 1.619, -22.691, .178, .002, .237, false);
  } else if (id === 'fresh-pot-coffee') {
    prop(room, 'Fresh Pot Coffee · Carafe', -56.569, .786, 70.805, .266, .259, .226);
    prop(room, 'Fresh Pot Coffee · Carafe · Glass', -56.549, .775, 70.806, .224, .252, .224);
    prop(room, 'Fresh Pot Coffee · Mugs', -56.981, .649, 71.019, .468, .107, .316);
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
  const counter = [...room.children];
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
  assert.deepEqual(room.children, counter, 'no extra props appear on the counter');
  assert.deepEqual(world.children.map(m => m.matrixWorld), original);
  audio.onended();
  assert.deepEqual(room.children, counter);
  assert.deepEqual(pieces.position, origin);
  assert.equal(positions.getY(0), originalY);
  assert.equal(pieces.scale.x, 1);
  assert.ok(!frame() && !audio.src);
});

test('the tricolour sleeve and sausage react independently and reset on exit', t => {
  const { room, controls, doc, aim, tap, frame, advance, interaction, recordings, status } = setup(t, 'ham-cheese');
  const sleeve = room.getObjectByName('Knit');
  const sausage = room.getObjectByName('Sausage');
  sleeve.updateMatrix();
  const original = sleeve.matrix.clone();
  const rest = sausage.position.y;
  aim([16.415, 2.39, -83.74], [15.19, 3.056, -83.49]);
  assert.equal(controls.focus.name, 'Sleeve');
  tap();
  const knit = recordings[0];
  assert.equal(knit.src, urls.knittedSleeveUrl);
  assert.ok(!frame() && !status.textContent, 'wait for playback');
  knit.duration = 3;
  knit.currentTime = 0;
  knit.onplaying();
  assert.match(status.textContent, /2011/);
  knit.currentTime = 1.6;
  frame()();
  assert.ok(sleeve.position.y > .2);
  assert.equal(sausage.position.y, rest);
  interaction.update(null);
  assert.ok(knit.paused && !knit.src);
  assert.deepEqual(sleeve.matrix, original);
  assert.ok(!frame() && !status.textContent);

  aim([15.882, 2.47, -84.151], [14.98, 3.056, -84.04]);
  assert.equal(controls.focus.name, 'Hole');
  assert.equal(controls.focus.meshes.length, 2);
  doc.dispatchEvent(Object.assign(new Event('keydown'), { key: 'f' }));
  const link = recordings[1];
  assert.equal(link.src, urls.sausageInAHoleUrl);
  link.duration = 7.15;
  link.currentTime = 0;
  link.onplaying();
  assert.match(status.textContent, /Sausage/);
  advance(3000);
  frame()();
  assert.equal(sausage.position.y, rest, 'buffering does not advance the flip');
  link.currentTime = 1.1;
  frame()();
  assert.equal(sausage.position.y, rest, 'waits through the toad-in-a-hole line');
  link.currentTime = 2.06;
  frame()();
  assert.ok(sausage.position.y > rest + .35);
  assert.ok(Math.abs(sausage.rotation.x - Math.PI) < .001);
  link.currentTime = 2.44;
  frame()();
  assert.ok(Math.abs(sausage.position.y - rest) < 1e-6, 'lands on “hole”');
  for (const cue of [2.59, 4.07, 5.17, 6.58]) {
    link.currentTime = cue;
    frame()();
    assert.ok(sausage.position.y > rest, `bounce at ${cue}s`);
    link.currentTime += .3;
    frame()();
    assert.equal(sausage.position.y, rest);
  }
  link.currentTime = 2.06;
  frame()();
  assert.ok(sausage.position.y > rest + .35, 'seeking back restores the flip');
  interaction.update(null);
  assert.equal(sausage.position.y, rest);
  assert.equal(sausage.rotation.x, 0);
  assert.ok(!frame() && !status.textContent && link.paused && !link.src);
});

test('the studio props hold still with reduced motion and reset when the audio ends', t => {
  const { room, controls, aim, tap, frame, status, recordings } = setup(t, 'ham-cheese', true);
  for (const [name, point, eye] of [
    ['Knit', [16.415, 2.39, -83.74], [15.19, 3.056, -83.49]],
    ['Sausage', [15.882, 2.47, -84.151], [14.98, 3.056, -84.04]],
  ]) {
    aim(point, eye);
    const prop = room.getObjectByName(name);
    const rest = prop.position.y;
    const target = controls.focus;
    tap();
    const audio = recordings.at(-1);
    audio.onplaying();
    assert.ok(prop.position.y > rest && status.textContent && !frame());
    audio.onended();
    assert.equal(prop.position.y, rest);
    assert.equal(status.textContent, '');
    assert.equal(controls.focus, target);
  }
});

test('each ONYO adds one onion and the pile clears after playback or on exit', t => {
  const { controls, recordings, aim, tap, interaction, status, frame, room } = setup(t, 'french-alliums');
  aim([0, 1, 0], [0, 1.65, 1.45]);
  const original = controls.focus.pivot;
  tap();
  const audio = recordings[0];
  assert.equal(audio.src, urls.onyoUrl);
  audio.duration = 28.328375;
  audio.currentTime = 0;
  audio.onplaying();
  assert.match(status.textContent, /ONYO/);
  const pile = room.children.at(-1);
  const visible = () => pile.children.filter(copy => copy.visible).length;
  assert.equal(visible(), 0);
  const beats = [
    1.35, 1.9, 3.7, 4.15, 4.85, 6.1, 7.2, 7.85, 9.5, 10.35, 11.05, 13, 15.1,
    16.1, 16.8, 17.9, 19.1, 19.8, 20.6, 21.35, 22.1, 22.7, 23.15, 23.9, 24.3, 24.85,
  ];
  assert.equal(pile.children.length, beats.length);
  beats.forEach((seconds, i) => {
    audio.currentTime = seconds;
    frame()();
    assert.equal(visible(), i + 1);
  });
  audio.currentTime = 27;
  frame()();
  assert.equal(visible(), beats.length, 'the full pile stays through the audio tail');
  audio.currentTime = 1.5;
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
  assert.equal(room.children.at(-1).children.filter(copy => copy.visible).length, 26);
  assert.ok(!frame());
  events.abort();
  assert.ok(!controls.focus && recordings[1].paused);
});

test('Just One More Slice plays the 512-cut animation, breaks into crumbs, and restores cleanly', t => {
  const { controls, frame, aim, recordings, tap, status, room } = setup(t, 'just-one-more-slice');
  const pizza = room.children[0];
  const cutter = room.children[1];
  const pizzaMesh = pizza.children[0];
  const originalPizzaMat = pizzaMesh.material;
  const originalCutterParent = cutter.parent;
  const originalCutterMatrix = cutter.matrix.clone();

  aim([76.29, 2.149, -51.903], [77.07, 2.775, -49.781]);
  assert.equal(controls.focus?.name, 'Pizza');
  assert.equal(controls.focus?.action, 'slice the pizza');
  tap();
  const audio = recordings[0];
  assert.equal(audio.src, urls.justOneMoreSliceUrl);
  audio.duration = 21.5;
  audio.currentTime = 0;
  audio.onplaying();
  assert.equal(status.textContent, 'Just one more slice!');
  assert.notEqual(pizzaMesh.material, originalPizzaMat, 'clones pizza material for groove shader');
  assert.equal(typeof pizzaMesh.material.onBeforeCompile, 'function');
  const mockShader = {
    uniforms: {},
    vertexShader: '#include <project_vertex>',
    fragmentShader: '#include <color_fragment>',
  };
  pizzaMesh.material.onBeforeCompile(mockShader);
  assert.match(mockShader.vertexShader, /uniform mat4 shopInverse;/, 'vertex shader declares shopInverse');
  assert.match(mockShader.fragmentShader, /uniform float breakup;/, 'fragment shader declares breakup');

  // Mid-slicing: cutter sweeps across the pizza and motion-blur ghosts appear.
  const stage = room.children.at(-1);
  audio.currentTime = 10;
  frame()();
  const rig = stage.children[0];
  assert.ok(rig.children[0].rotation.x > 1.4, 'cutter stands upright to slice');
  const visibleGhosts = stage.children.slice(1, 17).filter(c => c.visible);
  assert.equal(visibleGhosts.length, 16, 'sixteen motion-blur afterimages appear at speed');

  // Post-breakup: volumetric crumb and pepperoni InstancedMeshes appear.
  const crumbGroup = stage.children.at(-1);
  assert.equal(crumbGroup.visible, false, 'crumbs stay hidden before breakup');
  audio.currentTime = 19.5;
  frame()();
  assert.equal(crumbGroup.visible, true, 'crumbs appear after 512 cuts');
  const instanced = crumbGroup.children.filter(c => c.isInstancedMesh);
  assert.equal(instanced.length, 3, 'red pepperoni, cheese/crust crumbs, and contact shadows');
  assert.ok(instanced[0].count > 0 && instanced[1].count > 0, 'active crumbs are populated');

  // End of clip cleanly restores original materials, cutter hierarchy, and disposes clones.
  let disposed = 0;
  pizzaMesh.material.addEventListener('dispose', () => disposed++);
  audio.onended();
  assert.equal(disposed, 1);
  assert.equal(pizzaMesh.material, originalPizzaMat);
  assert.equal(cutter.parent, originalCutterParent);
  assert.deepEqual(cutter.matrix.elements, originalCutterMatrix.elements);
  assert.equal(room.children.length, 2);
  assert.equal(status.textContent, '');
  assert.ok(!frame());
});

test('Just One More Slice jumps straight to the settled crumb pile with reduced motion', t => {
  const { controls, frame, aim, recordings, tap, status, room } = setup(t, 'just-one-more-slice', true);
  aim([76.29, 2.149, -51.903], [77.07, 2.775, -49.781]);
  assert.equal(controls.focus?.name, 'Pizza');
  tap();
  const audio = recordings[0];
  audio.onplaying();
  const stage = room.children.at(-1);
  const crumbGroup = stage.children.at(-1);
  assert.equal(crumbGroup.visible, true);
  assert.ok(!frame(), 'reduced motion needs no animation loop');
  audio.onended();
  assert.equal(room.children.length, 2);
  assert.equal(status.textContent, '');
});

test('Immeasurable Chicken opens the box, flips the 3.5 / 10 scorecard, and restores cleanly', t => {
  const { controls, frame, aim, recordings, tap, status, room } = setup(t, 'immeasurable-chicken');
  aim([79.928, 1.654, -22.429], [81.1, 2.306, -24.039]);
  assert.equal(controls.focus?.name, 'Box');
  assert.equal(controls.focus?.action, 'open the box');
  tap();
  const audio = recordings[0];
  assert.equal(audio.src, '/about/immeasurable-chicken.mp3');
  audio.duration = 5.62;
  audio.currentTime = 0;
  audio.onplaying();
  assert.equal(status.textContent, 'My disappointment is immeasurable, and my day is ruined.');

  const dust = room.getObjectByName('Biscuit dust');
  const beam = room.getObjectByName('Solemn spotlight');
  const lidHinge = room.getObjectByName('Box lid hinge');
  const scorePivot = room.getObjectByName('Scorecard pivot');
  const food = room.children.find(c => c.userData.name === 'Immeasurable Chicken · Shrimp and biscuit');
  assert.ok(dust && beam && lidHinge && scorePivot && food);
  assert.equal(scorePivot.children.length, 2, 'attaches both clipboard and printed scorecard sheet');

  // Mid-quote: lid open upward (+X), biscuit dust rising, spotlight on, food lifted for inspection.
  audio.currentTime = 1.2;
  frame()();
  assert.ok(lidHinge.rotation.x > 1.5, 'box lid swings open upward');
  assert.equal(dust.visible, true);
  assert.ok(beam.material.opacity > 0.05);
  assert.ok(food.position.y > 0.02);

  // After dramatic pause: scorecard tilted upright toward visitor (-X) for "and my day is ruined".
  audio.currentTime = 3.6;
  frame()();
  assert.ok(scorePivot.rotation.x < -1.0, 'scorecard tilts upright facing visitor');
  assert.ok(beam.material.opacity > 0.05);

  // End of clip cleanly restores room hierarchy and clears status.
  audio.onended();
  assert.equal(room.getObjectByName('Biscuit dust'), undefined);
  assert.equal(room.getObjectByName('Solemn spotlight'), undefined);
  assert.equal(room.getObjectByName('Scorecard pivot'), undefined);
  assert.ok(room.children.some(c => c.userData.name === 'Immeasurable Chicken · Scorecard'));
  assert.ok(room.children.some(c => c.userData.name === 'Immeasurable Chicken · Scorecard · ic-scorecard'));
  assert.equal(food.position.y, 0);
  assert.equal(status.textContent, '');
  assert.ok(!frame());
});

test('Fresh Pot Coffee pours into all 4 existing tray mugs over 10s and restores cleanly', t => {
  const { controls, frame, aim, recordings, tap, status, room } = setup(t, 'fresh-pot-coffee');
  aim([-56.569, .786, 70.805], [-57.05, 1.306, 69.55]);
  assert.equal(controls.focus?.name, 'Carafe');
  assert.equal(controls.focus?.action, 'ask who wants coffee');
  assert.equal(controls.focus.meshes.length, 2, 'opaque carafe and glass shell share one unified target');

  const carafe = controls.focus.node;
  const origCarafeParent = carafe.parent;
  const origCarafeMatrix = carafe.matrix.clone();

  tap();
  const audio = recordings[0];
  assert.equal(audio.src, urls.freshPotCoffeeUrl);
  audio.duration = 10.18;
  audio.currentTime = 0;
  audio.onplaying();
  assert.match(status.textContent, /WHO WANTS COFFEE/);

  const stage = room.getObjectByName('Fresh Pot Coffee stage');
  assert.ok(stage, 'coffee animation stage is mounted');
  const fillsGroup = stage.getObjectByName('Mug coffee fills');
  const pourStream = stage.getObjectByName('Coffee pour stream');
  const steam = stage.getObjectByName('Coffee steam');
  const filledMugs = () => fillsGroup.children.filter(c => c.visible).length;

  // Mug 1 (Terracotta) fills during the opening pour.
  audio.currentTime = 1.3;
  frame()();
  assert.equal(filledMugs(), 1, 'first existing mug begins filling');
  assert.equal(pourStream.visible, true, 'pour stream flows from carafe spout into mug');
  assert.equal(steam.visible, true, 'steam rises from freshly poured mug');

  // Mug 3 (Sage) fills past the halfway mark.
  audio.currentTime = 5.4;
  frame()();
  assert.equal(filledMugs(), 3, 'three existing mugs have coffee by halfway');
  assert.equal(pourStream.visible, true, 'pour stream active on third mug');

  // All 4 existing mugs are filled as the carafe returns to the warmer near 10s.
  audio.currentTime = 9.8;
  frame()();
  assert.equal(filledMugs(), 4, 'all 4 existing tray mugs are filled');
  assert.equal(pourStream.visible, false, 'pour stream stops while returning to warmer');

  // Seeking backward deterministically resets mug fills to Mug 1.
  audio.currentTime = 1.3;
  frame()();
  assert.equal(filledMugs(), 1, 'seeking backward restores first-mug fill state');

  // Ending playback cleanly restores carafe, room children, and clears status.
  audio.onended();
  assert.equal(carafe.parent, origCarafeParent);
  assert.deepEqual(carafe.matrix.elements, origCarafeMatrix.elements);
  assert.equal(room.getObjectByName('Fresh Pot Coffee stage'), undefined);
  assert.equal(status.textContent, '');
  assert.ok(!frame());
});

test('Immeasurable Chicken jumps straight to the open box with reduced motion', t => {
  const { controls, frame, aim, recordings, tap, status, room } = setup(t, 'immeasurable-chicken', true);
  aim([79.928, 1.654, -22.429], [81.1, 2.306, -24.039]);
  assert.equal(controls.focus?.name, 'Box');
  tap();
  const audio = recordings[0];
  audio.onplaying();
  assert.ok(room.getObjectByName('Solemn spotlight').material.opacity > 0.05);
  assert.ok(!frame(), 'reduced motion needs no animation loop');
  audio.onended();
  assert.equal(room.getObjectByName('Solemn spotlight'), undefined);
  assert.equal(status.textContent, '');
});

test('Fresh Pot Coffee shows all 4 existing mugs filled statically with reduced motion', t => {
  const { controls, frame, aim, recordings, tap, status, room } = setup(t, 'fresh-pot-coffee', true);
  aim([-56.569, .786, 70.805], [-57.05, 1.306, 69.55]);
  assert.equal(controls.focus?.name, 'Carafe');
  tap();
  const audio = recordings[0];
  audio.onplaying();
  const stage = room.getObjectByName('Fresh Pot Coffee stage');
  const fillsGroup = stage.getObjectByName('Mug coffee fills');
  assert.equal(fillsGroup.children.filter(c => c.visible).length, 4);
  assert.ok(!frame(), 'reduced motion needs no animation loop');
  audio.onended();
  assert.equal(room.getObjectByName('Fresh Pot Coffee stage'), undefined);
  assert.equal(status.textContent, '');
});

// Real sight lines at adult eye height, including foreground utensils and signs.
test('visitors can aim at each shipped kitchen prop without a wall or counter intercepting the ray', async t => {
  const world = await loadScene('world');
  const views = [
    ['apricot-villa', 'Egg station', [-27.533, 1.244, 68.537], [-27.786, .553, 69.677]],
    ['apricot-villa', 'Egg station', [-27.533, 1.244, 68.537], [-28.448, .637, 69.563]],
    ['ham-cheese', 'Ham', [14.68, 3.056, -84.545], [15.883, 2.351, -84.545]],
    ['ham-cheese', 'Sleeve', [15.19, 3.056, -83.49], [16.415, 2.39, -83.74]],
    ['ham-cheese', 'Hole', [14.98, 3.056, -84.04], [15.882, 2.47, -84.151]],
    ['french-alliums', 'Onion', [44.64, 2.275, -4.326], [43.558, 1.684, -4.086]],
    ['ninos', 'Bell', [40.38, 1.213, 55.84], [40.778, .681, 57.199]],
    ['ninos', 'Photos', [40.82, 1.213, 55.68], [41.409, .798, 57.306]],
    ['just-one-more-slice', 'Pizza', [77.07, 2.775, -49.781], [76.29, 2.149, -51.903]],
    ['immeasurable-chicken', 'Box', [81.1, 2.306, -24.039], [79.928, 1.654, -22.429]],
    ['fresh-pot-coffee', 'Carafe', [-57.05, 1.306, 69.55], [-56.569, .786, 70.805]],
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

test('Apricot Villa plays once per trigger and restores the streamed props after interruption or replay', async t => {
  const room = await loadScene('apricot-villa');
  const { doc, controls, events, camera, recordings, tap, status } = tapFixture(t, urls);
  let frame;
  globalThis.requestAnimationFrame = callback => { frame = callback; return 1; };
  globalThis.cancelAnimationFrame = () => { frame = null; };
  t.after(() => {
    delete globalThis.requestAnimationFrame;
    delete globalThis.cancelAnimationFrame;
  });
  const interaction = createKitchenInteraction('apricot-villa', [new THREE.Group(), room],
    camera, controls, events.signal, () => room.updateMatrixWorld());
  camera.position.set(-27.533, 1.244, 68.537);
  camera.lookAt(-27.786, .553, 69.677);
  camera.updateMatrixWorld();
  room.updateMatrixWorld();
  interaction.update([1]);
  controls.refresh(false);
  assert.equal(controls.focus?.action, 'crack an egg');
  assert.equal(controls.focus.meshes.length, 5);
  const eggs = controls.focus.meshes.find(m => m.userData.eggPoses);
  const tray = controls.focus.meshes.find(m => m.userData.name.endsWith('Tray 2'));
  const home = tray.matrixWorld.clone();
  const original = [...room.children];
  const station = controls.focus.node;
  const parts = [...station.children];
  assert.equal(recordings.length, 0);
  doc.dispatchEvent(Object.assign(new Event('keydown'), { key: 'f' }));
  assert.equal(recordings[0].src, urls.eggStormUrl);
  for (const i of [0, 1]) {
    const audio = recordings[i];
    audio.duration = 19.6;
    audio.currentTime = 5;
    audio.onplaying();
    tap();
    assert.equal(recordings.length, i + 1);
    assert.equal(eggs.visible, false);
    assert.ok(room.getObjectByName('Egg storm').visible);
    assert.ok(!tray.matrixWorld.equals(home), 'the emptied top tray has fallen');
    audio.currentTime = 16.8;
    frame();
    if (i === 0) interaction.update(null);
    else audio.onended();
    assert.equal(eggs.visible, true);
    assert.deepEqual(room.children, original);
    assert.deepEqual(station.children, parts);
    assert.ok(tray.matrixWorld.equals(home));
    assert.ok(!frame && !status.textContent && audio.paused);
    if (i === 0) {
      interaction.update([1]);
      controls.refresh(false);
      tap();
    }
  }
});
