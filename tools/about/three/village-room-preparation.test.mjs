import assert from 'node:assert/strict';
import test from 'node:test';
import { setImmediate as settle } from 'node:timers/promises';
import { BackSide, DoubleSide } from 'three';
import { createRoomPreparation, createStreamDecoder } from './village-room-preparation.js';

function fixture(t) {
  const frames = new Map(), uploads = [], compiled = [], sides = [];
  let id = 0, busy = false, linked = false, warmed = 0, target = null;
  const previous = [globalThis.requestAnimationFrame, globalThis.cancelAnimationFrame];
  globalThis.requestAnimationFrame = cb => { frames.set(++id, cb); return id; };
  globalThis.cancelAnimationFrame = key => frames.delete(key);
  t.after(() => {
    if (previous[0]) globalThis.requestAnimationFrame = previous[0]; else delete globalThis.requestAnimationFrame;
    if (previous[1]) globalThis.cancelAnimationFrame = previous[1]; else delete globalThis.cancelAnimationFrame;
  });
  const gl = {
    TIMEOUT_EXPIRED: 1, clientWaitSync: () => busy ? 1 : 0,
    fenceSync: () => ({}), flush() {}, deleteSync() {},
  };
  const program = { isReady: () => linked, getUniforms: () => warmed++ };
  const info = { programs: [] };
  const renderer = {
    info, getContext: () => gl, getRenderTarget: () => target,
    setRenderTarget: value => { target = value; },
    extensions: { has: () => false },
    compile(root) {
      compiled.push(target ? 'linear' : 'screen');
      sides.push(root.material?.side);
      if (!info.programs.includes(program)) info.programs.push(program);
    },
    initTexture: texture => uploads.push(texture.name),
  };
  const prep = createRoomPreparation(renderer);
  async function tick() {
    assert(frames.size <= 1);
    const work = [...frames.values()];
    frames.clear();
    for (const cb of work) cb();
    await settle();
  }
  return {
    prep, tick, frames, compiled, sides, uploads, warmed: () => warmed,
    busy: value => { busy = value; }, link: () => { linked = true; },
  };
}

test('room preparation shares shader work and limits GPU uploads across concurrent arrivals', async t => {
  const f = fixture(t);
  const first = f.prep.prepare({}, {}, {}, [{map: {isTexture: true, name: 'a'}, normalMap: {isTexture: true, name: 'b'}}]);
  const second = f.prep.prepare({}, {}, {}, [{map: {isTexture: true, name: 'c'}}]);
  let ready = false;
  first.then(() => { ready = true; });
  await f.tick();
  f.busy(true);
  await f.tick();
  assert.deepEqual(f.compiled, ['linear', 'screen']);
  f.busy(false);
  for (let frame = 0; frame < 7; frame++) {
    const count = f.uploads.length;
    await f.tick();
    assert(f.uploads.length - count <= 1);
  }
  assert.deepEqual([...f.uploads].sort(), ['a', 'b', 'c']);
  assert.equal(ready, false);
  f.link();
  await f.tick();
  f.busy(true);
  await f.tick();
  assert.equal(ready, false);
  f.busy(false);
  await f.tick();
  await f.tick();
  await Promise.all([first, second]);
  assert.equal(f.warmed(), 1);
  assert.equal(f.frames.size, 0);
  f.prep.dispose();
});

test('double-sided glass is warmed for refraction and restored for the screen', async t => {
  const f = fixture(t);
  const material = {};
  const room = f.prep.prepare({ material }, {}, {}, [material], () => {
    material.transmission = 1;
    material.side = DoubleSide;
  });
  f.link();
  await f.tick();
  assert.deepEqual(f.compiled, []);
  await f.tick();
  assert.deepEqual(f.compiled, ['linear', 'linear', 'linear', 'screen']);
  assert.deepEqual(f.sides, [undefined, DoubleSide, BackSide, DoubleSide]);
  assert.equal(material.side, DoubleSide);
  await f.tick();
  await f.tick();
  await room;
  f.prep.dispose();
});

test('reading pauses pending uploads, and exit cancels work waiting on a GPU fence', async t => {
  const f = fixture(t);
  const room = f.prep.prepare({}, {}, {}, [{map: {isTexture: true, name: 'texture'}}]);
  await f.tick();
  f.prep.pause();
  await f.tick();
  assert.equal(f.frames.size, 0);
  assert.deepEqual(f.uploads, []);
  f.link();
  f.prep.update(true, false);
  await f.tick();
  assert.equal(f.warmed(), 0);
  f.prep.update(true, true);
  await f.tick();
  assert.equal(f.warmed(), 1);
  f.busy(true);
  await f.tick();
  f.prep.dispose();
  await assert.rejects(room, { name: 'AbortError' });
  assert.equal(f.frames.size, 0);
  assert.deepEqual(f.uploads, []);
});

test('a preview can upgrade during motion without uploading on consecutive frames', async t => {
  const f = fixture(t);
  const room = f.prep.prepare({}, {}, {}, [{ map: { isTexture: true, name: 'paint' } }]);
  f.link();
  f.prep.update(true, false, true);
  await f.tick();
  assert.equal(f.compiled.length, 2);
  await f.tick();
  assert.equal(f.warmed(), 0);
  f.prep.update(true, true);
  await f.tick();
  assert.equal(f.warmed(), 1);
  await f.tick();
  await f.tick();
  await room;
  f.prep.dispose();
});

test('a failed mesh buffer does not poison the next request, and exit cancels queued decodes', async () => {
  const lifetime = new AbortController();
  const calls = [];
  const decoder = createStreamDecoder({
    supported: true, ready: Promise.resolve(),
    async decodeGltfBufferAsync(value) {
      calls.push(value);
      if (!value) throw new Error('Invalid buffer');
      return value;
    },
  }, lifetime.signal);
  const failed = decoder.decodeGltfBufferAsync(0), next = decoder.decodeGltfBufferAsync(1);
  await assert.rejects(failed, /Invalid buffer/);
  assert.equal(await next, 1);
  const queued = decoder.decodeGltfBufferAsync(2);
  lifetime.abort();
  await assert.rejects(queued, { name: 'AbortError' });
  assert.deepEqual(calls, [0, 1]);
});
