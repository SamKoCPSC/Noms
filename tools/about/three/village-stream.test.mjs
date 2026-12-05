import assert from 'node:assert/strict';
import test from 'node:test';
import { setImmediate as settle } from 'node:timers/promises';
import { createRoomStream } from './village-stream.js';

function fixture(entry = 0) {
  const stops = Array.from({length: 5}, (_, i) => ({box: {min: [i*10, 0, 0], max: [i*10+5, 5, 5]}}));
  const requests = [];
  const stream = createRoomStream(stops, entry, i => new Promise((resolve, reject) => {
    requests.push({i, resolve, reject});
  }), () => {});
  return {stream, requests, indices: () => requests.map(r => r.i)};
}

test('a jump can start beside a slow prefetch, without repeating either request', async () => {
  const {stream, requests, indices} = fixture();
  assert.deepEqual(indices(), []);
  assert.equal(stream.update(0, false), null);
  assert.deepEqual(indices(), [1]);
  assert.equal(stream.update(4, false).index, 4);
  stream.update(4, false);
  stream.update(3, true);
  assert.deepEqual(indices(), [1, 4]);
  requests[1].resolve();
  await settle();
  assert.deepEqual(indices(), [1, 4, 3]);
});

test('a deep link warms an adjacent stop and Explore prioritizes the nearest footprint', () => {
  const {stream, indices} = fixture(3);
  assert.equal(stream.update(3, true), null);
  assert.deepEqual(indices(), [2]);
  assert.equal(stream.update(3, true, {x: 1, z: 4}).index, 0);
  assert.deepEqual(indices(), [2, 0]);
});

test('pausing prevents further prefetch and returning resumes with the new focus', async () => {
  const {stream, requests, indices} = fixture();
  stream.update(0, false);
  stream.pause();
  requests[0].resolve();
  await settle();
  assert.deepEqual(indices(), [1]);
  stream.update(4, false);
  assert.deepEqual(indices(), [1, 4]);
});

test('a failed prefetch gets a bounded retry on focus and can recover on revisit', async () => {
  const {stream, requests, indices} = fixture();
  stream.update(0, false);
  requests[0].reject(Error('offline'));
  await settle();
  assert.deepEqual(indices(), [1, 2]);
  stream.update(1, false);
  requests[2].reject(Error('offline'));
  await settle();
  assert.equal(stream.update(1, false).state, 'failed');
  assert.deepEqual(indices(), [1, 2, 1]);
  stream.update(0, true);
  stream.update(1, false);
  requests[3].resolve();
  await settle();
  assert.equal(stream.update(1, false), null);
});

test('the bedroom stays a preview until it becomes the nearest stop', async () => {
  const stops = Array.from({length: 4}, (_, i) => ({box: {min: [i*10, 0, 0], max: [i*10+5, 5, 5]}}));
  const requests = [];
  const stream = createRoomStream(stops, 0, i => new Promise(resolve => requests.push({i, resolve})), () => {}, {
    detailedRooms: new Set([0]), previews: new Set([2]),
  });
  assert.equal(stream.update(0, false), null);
  requests[0].resolve();
  await settle();
  // Prefetch both missing rooms before spending bandwidth on a visible preview.
  assert.deepEqual(requests.map(r => r.i), [1, 3]);
  requests[1].resolve();
  await settle();
  assert.equal(requests.length, 2);
  assert.equal(stream.update(0, false, { x: 21, z: 1 }).index, 2);
  stream.update(2, false);
  assert.deepEqual(requests.map(r => r.i), [1, 3, 2]);
  requests[2].resolve();
  await settle();
  assert.equal(stream.update(2, false), null);
});
