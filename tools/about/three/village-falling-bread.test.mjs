import assert from 'node:assert/strict';
import test from 'node:test';
import { readFile } from 'node:fs/promises';
import * as THREE from 'three';
import { loadScene, tapFixture } from './explore-tap-fixture.mjs';
import { createWalkSurface } from './village-walk.js';
import { createCollisionMap, createWalkBody } from './village-collision.js';
import { createFallingBread, withBreadTableCollision } from './village-falling-bread.js';

const data = async name => JSON.parse(await readFile('assets/about/village/' + name + '.json'));
const layout = await data('layout');
const collision = createCollisionMap(await data('collision'));

async function setup(t) {
  const fixture = tapFixture(t, {});
  const { camera, controls, events } = fixture;
  let frame;
  const clock = {
    start(tick) { frame = tick; },
    stop() { frame = null; }
  };
  const bread = createFallingBread(layout.walk, await loadScene('falling-bread'), camera, controls, events.signal, clock, collision);
  const slice = bread.group.getObjectByName('SlicePivot');
  function aim(y, z, distance = 1.47) {
    camera.position.copy(bread.group.localToWorld(new THREE.Vector3(.15, .77, distance)));
    camera.lookAt(bread.group.localToWorld(new THREE.Vector3(0, y, z)));
    camera.updateMatrixWorld();
    controls.refresh();
  }
  function tick(ms) {
    fixture.advance(ms);
    frame?.(performance.now());
    controls.refresh();
  }
  return { ...fixture, bread, slice, aim, tick };
}

test('the table blocks walking through it and leaves space around all four sides', async t => {
  const { bread } = await setup(t);
  const map = withBreadTableCollision(collision);
  const body = createWalkBody(createWalkSurface(layout), map);
  const table = bread.group.getObjectByName('MapleTable');
  // Read the actual exported extents in the table's local frame.
  const bounds = new THREE.Box3();
  const local = table.matrixWorld.clone().invert();
  for (const mesh of table.getObjectsByProperty('isMesh', true)) {
    mesh.geometry.computeBoundingBox();
    bounds.union(mesh.geometry.boundingBox.clone().applyMatrix4(local.clone().multiply(mesh.matrixWorld)));
  }
  const center = bounds.getCenter(new THREE.Vector3());
  for (const axis of ['x', 'z']) for (const sign of [-1, 1]) {
    const edge = center.clone();
    edge[axis] = (sign > 0 ? bounds.max : bounds.min)[axis];
    const blocked = table.localToWorld(edge.clone());
    assert.equal(map.gap(blocked.x, blocked.z, 0, 1, .3), null);
    edge[axis] += sign * .45;
    const { x, z } = table.localToWorld(edge);
    const spawn = body.spawn(x, z);
    assert.ok(Math.hypot(spawn.x - x, spawn.z - z) < .001);
  }
});

test('the slice lands on its own tabletop, tips forward once, and can be stood back up', async t => {
  const { bread, slice, controls, doc, prompt, action, tap, aim, tick } = await setup(t);
  const table = bread.group.getObjectByName('MapleTable');
  const ray = new THREE.Raycaster();
  for (const x of [-.18, 0, .18]) for (const z of [-.08, .22, .47]) {
    const point = bread.group.localToWorld(new THREE.Vector3(x, .6, z));
    ray.set(point, new THREE.Vector3(0, -1, 0));
    assert.ok(Math.abs(ray.intersectObject(table)[0].point.y - bread.group.position.y) < .003);
  }
  aim(.19, 0);
  assert.ok(!controls.focus);
  bread.update([1]);
  aim(.19, 0, 4);
  assert.ok(!controls.focus);
  aim(.19, 0);
  assert.equal(controls.focus.action, 'nudge the bread');
  doc.dispatchEvent(Object.assign(new Event('keydown'), {key: 'f'}));
  tick(3000);
  assert.ok(slice.rotation.x > .1 && slice.rotation.x < .2);
  assert.ok(!controls.focus);
  tap();
  tick(1300);
  assert.equal(slice.rotation.x, Math.PI / 2);
  assert.ok(prompt.hidden);
  tick(360);
  assert.equal(prompt.hidden, false);
  assert.equal(action.textContent, 'put the bread back up');
  doc.dispatchEvent(Object.assign(new Event('keydown'), {key: 'f'}));
  tick(180);
  assert.ok(slice.rotation.x > 0 && slice.rotation.x < Math.PI / 2);
  tick(180);
  assert.equal(slice.rotation.x, 0);
  assert.equal(controls.focus.action, 'nudge the bread');
  tap();
  tick(4700);
  assert.equal(prompt['data-touch'], true);
  prompt.dispatchEvent(new Event('click'));
  tick(400);
  assert.equal(slice.rotation.x, 0);
  tap();
  tick(4700);
  aim(.08, .25);
  assert.equal(controls.focus.action, 'put the bread back up');
  tap();
  tick(400);
  assert.equal(slice.rotation.x, 0);
  aim(.19, 0);
  tap();
  tick(800);
  bread.update([]);
  tick(1800);
  assert.equal(slice.rotation.x, 0);
  assert.ok(!bread.group.visible);
});

test('the impact sounds once, even across a dropped frame, and reduced motion skips the wobble', async t => {
  const { bread, slice, aim, tap, tick, events } = await setup(t);
  let samples, hits = 0, reduced = false, closed = false;
  class Context {
    state = 'running';
    sampleRate = 44100;
    async resume() {}
    createBuffer(_, length) {
      samples = new Float32Array(length);
      return { getChannelData: () => samples };
    }
    createBufferSource() { return {connect() {}, start() { hits++; }, stop() {}}; }
    close() { closed = true; }
  }
  for (const [name, value] of Object.entries({
    AudioContext: Context, matchMedia: () => ({matches: reduced})
  })) {
    const original = Object.getOwnPropertyDescriptor(globalThis, name);
    Object.defineProperty(globalThis, name, {value, configurable: true});
    t.after(() => original ? Object.defineProperty(globalThis, name, original) : delete globalThis[name]);
  }
  aim(.19, 0);
  bread.update([1]);
  tap();
  tick(4299);
  assert.equal(hits, 0);
  tick(101);
  tick(300);
  assert.equal(hits, 1);
  const peak = data => Math.max(...data.map(Math.abs));
  assert.ok(samples.length / 44100 < .125);
  assert.ok(peak(samples) > .3 && peak(samples) < .65);
  assert.ok(peak(samples.slice(-220)) < .003);
  reduced = true;
  aim(.08, .25);
  tap();
  tick(16);
  assert.equal(slice.rotation.x, 0);
  aim(.19, 0);
  tap();
  tick(16);
  assert.equal(slice.rotation.x, Math.PI / 2);
  assert.equal(hits, 2);
  events.abort();
  assert.ok(closed);
});
