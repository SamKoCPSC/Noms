import assert from 'node:assert/strict';
import test from 'node:test';
import { stat } from 'node:fs/promises';
import { loadScene, tapFixture } from './explore-tap-fixture.mjs';
import { createUnmeltedInteraction } from './village-unmelted.js';

const roots = await Promise.all(['world', 'unmelted'].map(loadScene));
const directory = '/assets/about/unmelted';
const targets = {
  pan: [-17.49, .335, 30.04],
  fireplace: [-17.01, .46, 30.35],
  sandwich: [-20.97, .94, 28.035],
  otherHalf: [-20.97, .94, 27.77],
  kimchi: [-20.83, .90, 27.53],
  cheese: [-21.085, .88, 27.39],
  wedge: [-21.212, .85, 27.48],
};

function setup(t, reduced = false) {
  const fixture = tapFixture(t, { unmeltedReactions: directory });
  const { camera, canvas, events, tap, recordings } = fixture;
  let frame, draws = 0;
  for (const [key, value] of Object.entries({
    requestAnimationFrame: fn => { frame = fn; return 1; },
    cancelAnimationFrame: () => { frame = null; },
    matchMedia: () => ({ matches: reduced }),
  })) {
    const previous = Object.getOwnPropertyDescriptor(globalThis, key);
    Object.defineProperty(globalThis, key, { value, configurable: true });
    t.after(() => previous ? Object.defineProperty(globalThis, key, previous) : delete globalThis[key]);
  }
  const interaction = createUnmeltedInteraction(roots, camera, canvas, events.signal, () => draws++);
  function aim(id) {
    if (id === 'pan' || id === 'fireplace') camera.position.set(-17.55, 1.57, 28.55);
    else camera.position.set(-22.06, 1.57, 27.76);
    camera.lookAt(...targets[id]);
    camera.updateMatrixWorld();
  }
  function visit(id, clip = id) {
    aim(id);
    const index = recordings.length;
    tap(110, index % 2 ? 'touch' : 'mouse');
    const audio = recordings[index];
    assert.equal(audio?.src, directory + '/' + clip + '.mp3', id);
    audio.onplaying();
    audio.onended();
    return audio;
  }
  interaction.update([1]);
  t.after(() => events.abort());
  return { ...fixture, aim, visit, interaction, tick: () => frame?.(), draws: () => draws };
}

test('the five finds distinguish the pan from the fire and wait for a view of the sandwich', async t => {
  const { visit, aim, interaction, recordings, status, tick, draws } = setup(t);
  for (const id of ['cheese', 'kimchi', 'sandwich', 'fireplace', 'pan', 'bonus']) {
    assert((await stat('.' + directory + '/' + id + '.mp3')).size > 0);
  }
  visit('sandwich');
  visit('otherHalf', 'sandwich');
  visit('kimchi');
  visit('wedge', 'cheese');
  visit('cheese');
  visit('fireplace');
  assert.equal(status.textContent, '');
  const bonus = visit('pan');
  interaction.update([1]);
  assert.match(status.textContent, /Look at the sandwich/);
  assert.equal(bonus.src, directory + '/pan.mp3');
  aim('sandwich');
  interaction.update([1]);
  assert.equal(bonus.src, directory + '/bonus.mp3');
  bonus.onplaying();
  assert.match(status.textContent, /Still unmelted/);

  const parts = roots[1].children.filter(m => m.userData.name.includes('Sandwich and kimchi'))
    .map(m => m.geometry.attributes.position.array);
  const rest = parts.map(p => p.slice());
  bonus.currentTime = 2;
  bonus.duration = 4;
  tick();
  assert.equal(draws(), 1);
  let lifted = 0, stationary = 0;
  parts.forEach((p, j) => {
    for (let i = 0; i < p.length; i += 3) {
      if (rest[j][i + 2] > 27.68) {
        assert(Math.abs(p[i + 1] - rest[j][i + 1] - .42) < .001);
        lifted++;
      } else {
        assert.deepEqual(p.subarray(i, i + 3), rest[j].subarray(i, i + 3));
        stationary++;
      }
    }
  });
  assert(lifted && stationary);
  interaction.update([]);
  tick();
  assert.equal(draws(), 2);
  assert.deepEqual(parts, rest);
  assert.equal(status.textContent, '');
  interaction.update([1]);
  visit('sandwich');
  assert.equal(recordings.at(-1).src, undefined);
});

test('finishing at the board unlocks immediately and reduced motion keeps the food still', t => {
  const { visit, tick, draws, status } = setup(t, true);
  for (const id of ['pan', 'fireplace', 'cheese', 'kimchi']) visit(id);
  const bonus = visit('sandwich');
  assert.equal(bonus.src, directory + '/bonus.mp3');
  bonus.onplaying();
  tick();
  assert.equal(draws(), 0);
  assert.match(status.textContent, /Still unmelted/);
  bonus.onended();
  assert.equal(status.textContent, '');
});
