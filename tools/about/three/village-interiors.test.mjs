import assert from 'node:assert/strict';
import test from 'node:test';
import { setImmediate as settle } from 'node:timers/promises';
import { createInteriorStream } from './village-interiors.js';

const cottage = { x: -20, z: 28 };
const kitchen = { x: 30, z: 24 };
const exchange = { x: 90, z: -39 };

function fixture(t) {
  t.mock.timers.enable({ apis: ['setTimeout'] });
  const requests = [];
  const urls = { unmelted: 'cottage', 'chilli-jam': 'kitchen', 'stock-pot': 'exchange' };
  const stream = createInteriorStream(urls, (url, background) => new Promise((resolve, reject) => {
    requests.push({ url, background, resolve, reject });
  }), () => {});
  return { stream, requests, tick: () => t.mock.timers.tick(500) };
}

test('a stationary guided view starts staggered downloads only after the first draw', async t => {
  const { stream, requests, tick } = fixture(t);
  tick();
  stream.update(cottage, false);
  assert.equal(requests.length, 0);
  tick();
  tick();
  assert.equal(requests.length, 1);
  for (const url of ['cottage', 'kitchen', 'exchange']) {
    const request = requests.at(-1);
    assert.equal(request.url, url);
    assert.equal(request.background, true);
    request.resolve({});
    await settle();
    tick();
  }
  assert.equal(requests.length, 3);
});

test('an approaching walker can bypass a pending background load and revisit cached rooms', async t => {
  const { stream, requests, tick } = fixture(t);
  stream.update(cottage, false);
  tick();
  stream.update(exchange, true);
  stream.update(exchange, true);
  assert.deepEqual(requests.map(r => r.url), ['cottage', 'exchange']);
  assert.equal(requests[1].background, false);
  const root = {};
  requests[1].resolve(root);
  await settle();
  assert.equal(root.visible, true);
  stream.update(kitchen, true);
  assert.equal(root.visible, false);
  stream.update(exchange, true);
  assert.equal(root.visible, true);
  assert.deepEqual(requests.map(r => r.url), ['cottage', 'exchange', 'kitchen']);
});

test('reader mode cancels the timer and pauses the queue between requests', async t => {
  const { stream, requests, tick } = fixture(t);
  stream.update(exchange, false);
  stream.pause();
  tick();
  assert.equal(requests.length, 0);
  stream.update(kitchen, false);
  tick();
  stream.pause();
  requests[0].resolve({});
  await settle();
  tick();
  assert.deepEqual(requests.map(r => r.url), ['kitchen']);
  stream.update(cottage, true);
  assert.equal(requests[1].url, 'cottage');
});

test('a failed interior does not block the next one or retry on every frame', async t => {
  const { stream, requests, tick } = fixture(t);
  t.mock.method(console, 'warn', () => {});
  stream.update(cottage, false);
  tick();
  requests[0].reject(new Error('offline'));
  await settle();
  tick();
  for (let i = 0; i < 10; i++) stream.update(cottage, true);
  assert.deepEqual(requests.map(r => r.url), ['cottage', 'kitchen']);
  t.mock.method(performance, 'now', () => Number.MAX_SAFE_INTEGER);
  stream.update(cottage, true);
  assert.equal(requests[2].url, 'cottage');
});
