import assert from 'node:assert/strict';
import test from 'node:test';
import * as THREE from 'three';
import { stat } from 'node:fs/promises';
import { loadScene, tapFixture } from './explore-tap-fixture.mjs';
import { createStockPotInteraction } from './village-stock-pot.js';

const roots = await Promise.all(['world', 'stock-pot'].map(loadScene));
const interior = roots[1];
const directory = '/assets/about/stock-pot';
const poses = {
  pot: [[90.2, 2.9, -40.25], [91.31, 2.22, -40.25]],
  carton: [[90.2, 2.9, -40.34], [91.73, 2.32, -40.35]],
  pan: [[90.2, 2.9, -39.83], [91.4, 2.325, -39.83]],
  salt: [[92.78, 2.9, -40.5], [93.92, 2.37, -40.52]],
  stockroom: [[92.85, 2.9, -35.22], [93.82, 2.85, -35.1]],
  gold: [[93.29, 2.9, -35.5], [92.01, 2.594, -35.04]],
};
const batches = () => interior.children.filter(m => m.isInstancedMesh);
const shrine = () => interior.children.find(m => m.isSprite);
function setup(t, reduced = false) {
  const fixture = tapFixture(t, { stockPotReactions: directory });
  const { camera, controls, events, recordings, tap } = fixture;
  let frame;
  for (const [key, value] of Object.entries({
    requestAnimationFrame: fn => { frame = fn; return 1; },
    cancelAnimationFrame: () => { frame = null; },
    matchMedia: () => ({ matches: reduced }),
  })) {
    const previous = Object.getOwnPropertyDescriptor(globalThis, key);
    Object.defineProperty(globalThis, key, { value, configurable: true });
    t.after(() => previous ? Object.defineProperty(globalThis, key, previous) : delete globalThis[key]);
  }
  const interaction = createStockPotInteraction(roots, camera, controls, events.signal, () => {});
  function aim(id) {
    const [eye, target] = poses[id];
    camera.position.fromArray(eye);
    camera.lookAt(...target);
    camera.updateMatrixWorld();
    controls.refresh(false);
  }
  function visit(id) {
    aim(id);
    const index = recordings.length;
    tap();
    const audio = recordings[index];
    assert.equal(audio?.src, directory + '/' + (id === 'carton' ? 'pot' : id) + '.mp3');
    audio.onplaying();
    audio.onended();
  }
  interaction.update([1]);
  return { ...fixture, aim, visit, interaction, frame: () => frame };
}

test('four distinct discoveries unlock a separate golden pot, then restore the original shop', async t => {
  const { visit, aim, recordings, status, controls, doc, frame } = setup(t);
  for (const id of ['salt', 'pan', 'pot', 'stockroom', 'bonus']) {
    assert((await stat('.' + directory + '/' + id + '.mp3')).size > 0);
  }
  for (const id of ['pan', 'pot', 'carton', 'salt']) visit(id);
  aim('gold');
  assert.ok(!controls.focus && !shrine());
  visit('stockroom');
  assert.equal(recordings.length, 5);
  assert.ok(shrine());
  aim('gold');
  assert.equal(controls.focus.action, 'add one more stock pot');
  const buffers = roots.flatMap(root => root.children.filter(m => m.userData.name?.startsWith('Stock Pot · Stockroom'))
    .map(m => m.geometry.attributes.position.array));
  const original = buffers.map(p => p.slice());
  doc.dispatchEvent(Object.assign(new Event('keydown'), { key: 'f' }));
  const audio = recordings.at(-1);
  assert.equal(audio.src, directory + '/bonus.mp3');
  audio.onplaying();
  assert.match(status.textContent, /Apocalypse/);
  assert.equal(batches().length, 2);
  audio.currentTime = 2;
  frame()();
  assert.ok(batches()[0].count > 0 && batches()[0].count < 200);
  assert.ok(buffers.some((p, i) => p.some((n, j) => n !== original[i][j])));
  audio.currentTime = 9.9;
  frame()();
  assert.ok(batches().every(m => m.count > 500 && m.geometry.index.count > 0));
  audio.onended();
  assert.deepEqual(buffers, original);
  assert.equal(status.textContent, '');
  assert.ok(!frame() && !batches().length && !shrine() && !controls.focus);
});

test('leaving mid-shower clears effects and allows a retry without collecting all four again', t => {
  const { interaction, visit, aim, tap, controls, events, recordings, frame } = setup(t);
  for (const id of ['stockroom', 'pan', 'salt', 'pot']) visit(id);
  aim('gold');
  tap();
  const audio = recordings.at(-1);
  audio.onplaying();
  interaction.update([]);
  assert.ok(audio.paused && !frame() && !batches().length && !shrine());
  interaction.update([1]);
  aim('gold');
  assert.ok(controls.focus && shrine());
  tap();
  recordings.at(-1).onplaying();
  events.abort();
  assert.ok(!frame() && !batches().length && !shrine());
});

test('reduced motion shows the filled shop without spinning or scheduling frames', t => {
  const { visit, aim, tap, frame, recordings } = setup(t, true);
  for (const id of ['stockroom', 'salt', 'pot', 'pan']) visit(id);
  aim('gold');
  tap();
  const audio = recordings.at(-1);
  audio.onplaying();
  assert.ok(batches()[0].count > 500);
  assert.ok(!frame());
  audio.onended();
  assert.ok(!shrine() && !batches().length);
});

test('spinning tubs clear the shop geometry and settle in separate stacks', t => {
  const { visit, aim, tap, recordings, frame, camera } = setup(t);
  for (const id of ['stockroom', 'pot', 'salt', 'pan']) visit(id);
  aim('gold');
  tap();
  const audio = recordings.at(-1);
  audio.onplaying();
  // Keep all copies at full size, even the ones by the player's feet.
  camera.position.set(89, 2.9, -40);
  const [body, label] = batches();
  const vertices = [body, label].flatMap(({ geometry }) =>
    Array.from(new Set(geometry.index.array), i =>
      new THREE.Vector3().fromBufferAttribute(geometry.attributes.position, i)));

  // Sweep the actual wrapper and body vertices, independently of the
  // placement grid. Also check pots arriving above a previous bounce.
  const matrix = new THREE.Matrix4(), point = new THREE.Vector3();
  const box = new THREE.Box3(), paths = new Map();
  for (let step = 0; step <= 120; step++) {
    audio.currentTime = step / 10;
    frame()();
    const tops = new Map();
    for (let i = 0; i < body.count; i++) {
      body.getMatrixAt(i, matrix);
      if (!matrix.getMaxScaleOnAxis()) continue;
      box.makeEmpty();
      for (const v of vertices) box.expandByPoint(point.copy(v).applyMatrix4(matrix));
      const key = matrix.elements[12] + ',' + matrix.elements[14];
      if (!paths.has(key)) paths.set(key, new THREE.Box3());
      const path = paths.get(key);
      assert.ok(!tops.has(path) || tops.get(path) <= box.min.y, 'stack overlap at ' + key);
      tops.set(path, box.max.y);
      path.union(box);
    }
  }

  // Hold the golden pot aloft while checking the temporary cushion stacks.
  audio.currentTime = 5;
  frame()();
  const sweeps = [...paths.values()];
  assert.ok(sweeps.some(b => b.min.y > 2.16 && b.min.y < 2.18), 'countertop still receives pots');
  assert.ok(sweeps.some(b => b.min.y < 1.26 && b.min.z > -36.5), 'stockroom floor');
  assert.ok(sweeps.some(b => b.min.y < 1.26 && b.min.z < -37), 'studio floor');
  const triangle = new THREE.Triangle();
  for (const root of roots) root.traverse(mesh => {
    if (!mesh.userData.name?.startsWith('Stock Pot · ')) return;
    const { index, attributes: { position } } = mesh.geometry;
    for (let i = 0; i < index.count; i += 3) {
      triangle.setFromAttributeAndIndices(position, index.getX(i), index.getX(i + 1), index.getX(i + 2));
      box.makeEmpty().expandByPoint(triangle.a).expandByPoint(triangle.b).expandByPoint(triangle.c);
      for (const path of sweeps) {
        if (path.intersectsBox(box) && path.intersectsTriangle(triangle)) {
          assert.fail('pot intersects ' + mesh.userData.name + ' at ' + path.min.toArray());
        }
      }
    }
  });
  audio.onended();
});
