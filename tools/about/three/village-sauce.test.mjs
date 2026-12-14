import assert from 'node:assert/strict';
import test from 'node:test';
import { loadScene, tapFixture } from './explore-tap-fixture.mjs';
import { createSauceInteraction } from './village-sauce.js';

const roots = await Promise.all(['world', 'sauce'].map(loadScene));

function setup(t) {
  const fixture = tapFixture(t, { lambSauceUrl: '/assets/about/lamb-sauce.mp3' });
  const { camera, controls, events } = fixture;
  function aim(z, target = [19.96, 0.8, 76.15], x = 20) {
    camera.position.set(x, 1.31, z);
    camera.lookAt(...target);
    camera.updateMatrixWorld();
  }
  const secret = createSauceInteraction(roots, camera, controls, events.signal);
  return { ...fixture, secret, aim };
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
  const { secret, controls, doc, surface, events, aim, tap, recordings } = setup(t);
  secret.update([1]);
  const besideBottle = [15.06, 0.94, 86.795];
  aim(88.8, besideBottle, 15.04); // outside the walk-in, behind its rear wall
  tap();
  assert.equal(recordings.length, 0);
  aim(85.7, besideBottle, 15.04);
  doc.pointerLockElement = surface;
  controls.refresh();
  assert.equal(controls.focus.action, 'find the lamb sauce');
  const [bottle] = controls.focus.regions;
  assert.ok(bottle.min.x < 15.06 && bottle.max.x > 15.06);
  assert.ok(bottle.max.x - bottle.min.x < 0.15);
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
