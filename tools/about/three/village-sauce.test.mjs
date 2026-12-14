import assert from 'node:assert/strict';
import test from 'node:test';
import { readFile } from 'node:fs/promises';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'meshoptimizer/meshopt_decoder.module.js';
import * as THREE from 'three';
import { createSauceInteraction } from './village-sauce.js';

// Test against the shipped countertop, bottles and walls. No image decoding is needed for raycasts.
const loader = new GLTFLoader().setMeshoptDecoder(MeshoptDecoder);
loader.register(() => ({
  name: 'geometryOnly',
  loadMaterial: async () => new THREE.MeshBasicMaterial({ side: THREE.DoubleSide })
}));
const roots = [];
for (const id of ['world', 'sauce']) {
  const bytes = await readFile('assets/about/village/' + id + '.glb');
  const { scene } = await loader.parseAsync(bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.length), '');
  scene.updateMatrixWorld();
  roots.push(scene);
}

function setup(t) {
  const doc = new EventTarget(), surface = new EventTarget(), events = new AbortController();
  const recordings = [];
  let now = 0;
  t.mock.method(performance, 'now', () => now);
  class Audio {
    constructor() { recordings.push(this); }
    play() { return Promise.resolve(); }
    pause() { this.paused = true; }
    removeAttribute(name) { delete this[name]; }
    load() {}
  }
  for (const [key, value] of Object.entries({ document: doc, Audio })) {
    const original = Object.getOwnPropertyDescriptor(globalThis, key);
    Object.defineProperty(globalThis, key, { value, configurable: true });
    t.after(() => original ? Object.defineProperty(globalThis, key, original) : delete globalThis[key]);
  }
  const canvas = {
    closest: () => ({ dataset: { lambSauceUrl: '/assets/about/lamb-sauce.mp3' }, querySelector: () => surface }),
    getBoundingClientRect: () => ({ left: 10, top: 20, width: 200, height: 200 })
  };
  const camera = new THREE.PerspectiveCamera(65, 1, 0.08, 650);
  function aim(z, target = [19.96, 0.8, 76.15], x = 20) {
    camera.position.set(x, 1.31, z);
    camera.lookAt(...target);
    camera.updateMatrixWorld();
  }
  function pointer(type, x = 110, pointerType = 'touch') {
    surface.dispatchEvent(Object.assign(new Event(type), {
      pointerId: 1, isPrimary: true, button: 0, clientX: x, clientY: 120, pointerType
    }));
  }
  function tap(x, type) {
    pointer('pointerdown', x, type);
    pointer('pointerup', x, type);
  }
  const secret = createSauceInteraction(roots, camera, canvas, events.signal);
  return { secret, doc, surface, events, aim, pointer, tap, recordings, advance: ms => { now += ms; } };
}

test('the pass accepts nearby clicks and taps only in Explore and refuses drags and repeats', async t => {
  const { secret, aim, tap, pointer, recordings, advance } = setup(t);
  aim(74.5);
  tap();
  secret.update([1]);
  aim(70);
  tap();
  aim(74.5);
  tap(12);
  pointer('pointerdown');
  pointer('pointermove', 124);
  pointer('pointerup');
  assert.equal(recordings.length, 0);
  tap(115, 'mouse');
  await Promise.resolve();
  assert.equal(recordings[0].src, '/assets/about/lamb-sauce.mp3');
  tap();
  recordings[0].onended();
  tap();
  assert.equal(recordings.length, 1);
  advance(3001);
  tap();
  assert.equal(recordings.length, 2);
  await Promise.resolve();
  // The second line is still playing after the three-second cooldown.
  advance(3500);
  tap();
  assert.equal(recordings.length, 2);
  recordings[1].onended();
  tap();
  assert.equal(recordings.length, 3);
  secret.update([]);
  assert.ok(recordings[2].paused);
});

test('nearby labels respect walls, pointer lock, visibility, playback errors and teardown', t => {
  const { secret, doc, surface, events, aim, tap, recordings } = setup(t);
  secret.update([1]);
  const besideBottle = [15.06, 0.94, 86.795];
  aim(88.8, besideBottle, 15.04); // outside the walk-in, behind its rear wall
  tap();
  assert.equal(recordings.length, 0);
  aim(85.7, besideBottle, 15.04);
  doc.pointerLockElement = surface;
  tap(12, 'mouse');
  recordings[0].onerror();
  tap();
  assert.equal(recordings.length, 2);
  doc.hidden = true;
  doc.dispatchEvent(new Event('visibilitychange'));
  assert.ok(recordings[1].paused);
  doc.hidden = false;
  tap();
  events.abort();
  assert.ok(recordings[2].paused);
  tap();
  assert.equal(recordings.length, 3);
});
