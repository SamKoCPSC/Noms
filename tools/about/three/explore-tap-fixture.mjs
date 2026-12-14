import { createExploreControls } from './explore-tap.js';
import { readFile } from 'node:fs/promises';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'meshoptimizer/meshopt_decoder.module.js';
import * as THREE from 'three';

// Test against the shipped countertop, bottles and walls. No image decoding is needed for raycasts.
const loader = new GLTFLoader().setMeshoptDecoder(MeshoptDecoder);
loader.register(() => ({
  name: 'geometryOnly',
  loadMaterial: async () => new THREE.MeshBasicMaterial({ side: THREE.DoubleSide })
}));
export async function loadScene(id) {
  const bytes = await readFile('assets/about/village/' + id + '.glb');
  const { scene } = await loader.parseAsync(bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.length), '');
  scene.updateMatrixWorld();
  return scene;
}

export function tapFixture(t, dataset) {
  const status = {}, action = {};
  const prompt = new EventTarget();
  prompt.hidden = true;
  prompt.querySelector = () => action;
  prompt.toggleAttribute = (name, value) => { prompt[name] = value; };
  const doc = new EventTarget(), surface = new EventTarget(), events = new AbortController();
  t.after(() => events.abort());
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
    closest: () => ({ dataset: { walking: '', ...dataset }, querySelector: selector => selector === '#village-look-surface' ? surface : selector === '#explore-prompt' ? prompt : status }),
    getBoundingClientRect: () => ({ left: 10, top: 20, width: 200, height: 200 })
  };
  const camera = new THREE.PerspectiveCamera(65, 1, 0.08, 650);
  function pointer(type, x = 110, pointerType = 'touch') {
    surface.dispatchEvent(Object.assign(new Event(type), {
      pointerId: 1, isPrimary: true, button: 0, clientX: x, clientY: 120, pointerType
    }));
  }
  function tap(x, type) {
    pointer('pointerdown', x, type);
    pointer('pointerup', x, type);
  }
  const controls = createExploreControls(canvas, events.signal, () => {});
  return { canvas, controls, prompt, action, camera, doc, surface, status, events, pointer, tap, recordings, advance: ms => { now += ms; } };
}
