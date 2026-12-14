import assert from 'node:assert/strict';
import test from 'node:test';
import { stat } from 'node:fs/promises';
import { loadScene, tapFixture } from './explore-tap-fixture.mjs';
import { createChilliJamInteraction } from './village-chilli-jam.js';

const roots = await Promise.all(['world', 'chilli-jam'].map(loadScene));
const directory = '/assets/about/chilli-jam';
// Aim at the actual props from the aisles on either side of the island.
const targets = {
  pan: [31.08, 1.20, 23.31],
  packet: [31.346, 1.21, 22.59],
  onions: [31.01, 1.135, 22.34],
  tofu: [31.004, 1.17, 22.05],
  rice: [30.664, 1.18, 22.215],
  carton: [30.698, 1.18, 24.358],
  oil: [31.431, 1.19, 23.958],
  mug: [33.032, 1.16, 22.143],
  jam: [30.906, 1.16, 24.046],
};

function setup(t) {
  const fixture = tapFixture(t, { chilliJamReactions: directory });
  const { camera, controls, events } = fixture;
  const interaction = createChilliJamInteraction(roots, camera, controls, events.signal);
  function aim(id, x = ['mug', 'oil', 'packet'].includes(id) ? 32.126 : 29.76) {
    const target = targets[id];
    camera.position.set(x, 1.815, target[2]);
    camera.lookAt(...target);
    camera.updateMatrixWorld();
  }
  return { ...fixture, interaction, aim };
}

test('each kitchen prop plays its own clip and only nine unique discoveries unlock the bonus', async t => {
  const { interaction, aim, tap, recordings, status } = setup(t);
  interaction.update([1]);
  const sequence = ['pan', ...Object.keys(targets)];
  for (const [index, id] of sequence.entries()) {
    aim(id);
    tap(110, index % 2 ? 'touch' : 'mouse');
    assert.equal(recordings.length, index + 1, id);
    const audio = recordings.at(-1);
    assert.equal(audio.src, directory + '/' + id + '.mp3');
    assert((await stat('.' + audio.src)).size > 0);
    audio.onplaying();
    assert(status.textContent.includes(Math.max(1, index) + '/9'));
    tap();
    assert.equal(recordings.length, index + 1);
    audio.onended();
    if (id !== 'jam') assert.equal(status.textContent, '');
  }
  const last = recordings.at(-1);
  assert.equal(last.src, directory + '/bonus.mp3');
  assert((await stat('.' + last.src)).size > 0);
  last.onplaying();
  assert.match(status.textContent, /Bonus/);
  last.onended();
  tap();
  const replay = recordings.at(-1);
  replay.onplaying();
  replay.onended();
  assert.equal(replay.src, undefined);
});

test('kitchen reactions respect Explore mode, reach, occlusion, gestures, pointer lock and cleanup', t => {
  const { interaction, aim, tap, pointer, doc, surface, recordings, events, status } = setup(t);
  aim('jam');
  tap();
  interaction.update([1]);
  aim('jam', 26);
  tap();
  aim('mug', 34.5); // outside the back wall
  tap();
  aim('jam');
  pointer('pointerdown');
  pointer('pointermove', 125);
  pointer('pointerup');
  pointer('pointerdown');
  aim('pan');
  pointer('pointerup');
  assert.equal(recordings.length, 0);
  doc.pointerLockElement = surface;
  tap(0, 'mouse');
  assert.equal(recordings[0].src, directory + '/pan.mp3');
  recordings[0].onerror();
  aim('jam');
  tap();
  recordings[1].onplaying();
  assert.match(status.textContent, /1\/9/);
  doc.hidden = true;
  doc.dispatchEvent(new Event('visibilitychange'));
  assert.ok(recordings[1].paused);
  assert.equal(status.textContent, '');
  doc.hidden = false;
  tap();
  interaction.update([]);
  assert.ok(recordings[2].paused);
  interaction.update([1]);
  tap();
  events.abort();
  assert.ok(recordings[3].paused);
  tap();
  assert.equal(recordings.length, 4);
});

test('F activates only the highlighted prop and never steals shortcuts or repeats', t => {
  const { interaction, aim, controls, prompt, doc, action, recordings, events } = setup(t);
  function pressF(modifiers) {
    const e = Object.assign(new Event('keydown', { cancelable: true }), { key: 'F' }, modifiers);
    doc.dispatchEvent(e);
    return e.defaultPrevented;
  }
  aim('jam');
  controls.refresh();
  assert.ok(prompt.hidden);
  interaction.update([1]);
  controls.refresh();
  assert.equal(action.textContent, 'inspect the chilli jam');
  assert.equal(prompt.hidden, false);
  assert.equal(controls.focus.id, 'jam');
  assert.ok(controls.focus.meshes.length);
  assert.ok(!pressF({ ctrlKey: true }));
  assert.ok(!pressF({ metaKey: true }));
  assert.ok(!pressF({ repeat: true }));
  delete controls.tour.dataset.walking; // Reading mode can pause the scene before its next draw.
  assert.ok(!pressF());
  controls.tour.dataset.walking = '';
  aim('pan'); // The camera moved before the next draw. Never trigger a stale prompt.
  pressF();
  assert.equal(recordings.length, 0);
  assert.equal(controls.focus.id, 'pan');
  assert.ok(pressF());
  assert.equal(recordings[0].src, directory + '/pan.mp3');
  assert.ok(prompt.hidden);
  assert.ok(!controls.focus);
  recordings[0].onended();
  assert.ok(!prompt.hidden);
  aim('mug', 34.5);
  controls.refresh();
  assert.ok(prompt.hidden);
  aim('jam');
  controls.refresh();
  events.abort();
  assert.ok(prompt.hidden);
  assert.ok(!pressF());
  assert.equal(recordings.length, 1);
});
