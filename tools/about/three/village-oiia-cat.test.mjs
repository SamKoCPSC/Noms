import assert from 'node:assert/strict';
import test from 'node:test';
import * as THREE from 'three';
import { loadScene } from './explore-tap-fixture.mjs';
import { createExploreControls } from './explore-tap.js';
import { danceToRecording } from './cat-choreography.js';
import { createCatPartyLights } from './cat-party-lights.js';
import { restingPose } from './cat-pose.js';
import { createVillageCat } from './village-oiia-cat.js';

test('the tabby tracks, blinks and twitches before its first show and washes afterward', () => {
  const direction = new THREE.Vector3(0.4, 0.2, 1).normalize();
  const idle = restingPose(1.15, direction, Infinity);
  assert.ok(Object.values(idle).every(Number.isFinite));
  assert.ok(idle.yaw > 0 && idle.pitch < 0);
  assert.equal(idle.blink, 1);
  assert.equal(idle.sit, 0);
  assert.equal(restingPose(0.55, direction, Infinity).ear, 1);
  const groom = restingPose(2, direction, 1.5);
  assert.equal(groom.sit, 1);
  assert.equal(groom.wash, 1);
  assert.ok(groom.pitch > restingPose(2, direction, 1.2).pitch);
  assert.deepEqual(restingPose(1.15, direction, 4.6), idle);
});

test('the airborne lighting follows the rolling cat and resamples cleanly after a seek', () => {
  const scene = new THREE.Scene();
  const daylight = new THREE.Fog('#c6e0ed', 100, 300);
  scene.fog = daylight;
  const sky = { material: { uniforms: {
    top: { value: new THREE.Color('#70b6e1') }, bottom: { value: new THREE.Color('#e4edcf') }
  } } };
  const home = new THREE.Vector3(-15.1, 0.208, 42.51);
  const camera = new THREE.PerspectiveCamera(60, 1, 0.08, 650);
  const lead = new THREE.Object3D();
  const lights = createCatPartyLights(scene, sky, home, camera);
  const rig = scene.getObjectByName('Cat party lights');
  const key = rig.getObjectByName('Tabby key light');
  const glow = rig.getObjectByName('Tabby flight glow');
  const trails = rig.getObjectByName('Spin trails');
  const ball = rig.getObjectByName('Mirror ball');
  const beams = rig.getObjectByName('Spotlight cones');
  const smoke = rig.getObjectByName('Perch smoke jets');
  const mist = smoke.material.uniforms;
  const parts = [beams, rig.getObjectByName('Moving spotlight heads'),
    rig.getObjectByName('Spotlight lens and spill')];
  function sample(time, side = -1) {
    camera.position.copy(home).add(new THREE.Vector3(5 * side, 1.5, 1));
    camera.lookAt(home);
    camera.updateMatrixWorld();
    danceToRecording(lead, home, time, 30);
    lights.update(time, 30, lead, { count: 0 });
  }
  function checkAim() {
    const chest = new THREE.Vector3(0, 0.37, 0).applyMatrix4(lead.matrix).sub(home);
    const halo = new THREE.Matrix4();
    glow.getMatrixAt(0, halo);
    assert.ok(glow.visible);
    assert.ok(chest.distanceTo(new THREE.Vector3().setFromMatrixPosition(halo)) < 1e-5);
    const matrix = new THREE.Matrix4();
    for (let i = 0; i < 2; i++) {
      beams.getMatrixAt(i, matrix);
      const aim = new THREE.Vector3().setFromMatrixColumn(matrix, 1);
      const travel = chest.clone().sub(new THREE.Vector3().setFromMatrixPosition(matrix));
      assert.ok(travel.length() < beams.geometry.attributes.cone.getX(i));
      assert.ok(aim.dot(travel.normalize()) > 0.9999);
      // The two outer beams light the smoke in world space.
      beams.getMatrixAt(i + 2, matrix);
      assert.ok(mist.lamps.value[i].distanceTo(new THREE.Vector3().setFromMatrixPosition(matrix)) < 1e-5);
      assert.ok(mist.axes.value[i].distanceTo(new THREE.Vector3().setFromMatrixColumn(matrix, 1)) < 1e-5);
      const tint = beams.geometry.attributes.tint;
      const color = new THREE.Vector3().fromBufferAttribute(tint, i + 2).multiplyScalar(tint.getW(i + 2));
      assert.ok(mist.colors.value[i].distanceTo(color) < 1e-5);
    }
    assert.ok(mist.focus.value.distanceTo(chest.add(home).applyMatrix4(camera.matrixWorldInverse)) < 1e-5);
  }
  sample(0);
  assert.ok(parts.every(part => !part.visible));
  sample(6);
  assert.ok(parts.every(part => part.visible && part.instanceMatrix === beams.instanceMatrix));
  assert.ok(!glow.visible);
  const initialHeight = ball.position.y;
  sample(20.55);
  checkAim();
  assert.ok(ball.position.y > initialHeight);
  const smokeBeat = mist.beat.value;
  const originalBeams = beams.instanceMatrix.array.slice();
  const original = glow.instanceMatrix.array.slice();
  const trail = trails.geometry.attributes.position.array.slice();
  const keyPosition = key.position.clone();
  const radius = key.distance;
  sample(26.5);
  checkAim();
  assert.ok(key.distance > 3 * radius);
  assert.notDeepEqual(glow.instanceMatrix.array, original);
  sample(20.55, 1);
  checkAim();
  assert.ok(key.position.x > keyPosition.x + 1);
  assert.equal(mist.beat.value, smokeBeat);
  assert.deepEqual(beams.instanceMatrix.array, originalBeams);
  assert.deepEqual(glow.instanceMatrix.array, original);
  assert.deepEqual(trails.geometry.attributes.position.array, trail);
  sample(29.9);
  assert.ok(!glow.visible);
  assert.ok(beams.geometry.attributes.tint.getW(0) < 0.002);
  sample(30);
  assert.ok(parts.every(part => !part.visible));
  assert.equal(mist.density.value, 0);
  const pending = new Set([glow, smoke, mist.noiseMap.value, ...parts]);
  for (const resource of pending) resource.addEventListener('dispose', () => pending.delete(resource));
  lights.dispose();
  assert.equal(pending.size, 0);
  assert.equal(scene.fog, daylight);
  assert.equal(scene.children.length, 0);
});

test('nearby taps unlock the song on the third interaction and restore the tour afterward', async (t) => {
  const model = (await loadScene('oiia-cat')).getObjectByName('Tabby');
  // The geometry fixture skips image decoding. Provide a disposable coat for teardown.
  model.material.map = new THREE.Texture();
  t.mock.method(performance, 'now', () => 1000);
  const surface = new EventTarget(),
    doc = new EventTarget(),
    scene = new THREE.Scene();
  const daylight = new THREE.Fog('#c6e0ed', 100, 300);
  scene.fog = daylight;
  const sky = {
    material: {
      uniforms: {
        top: { value: new THREE.Color('#70b6e1') },
        bottom: { value: new THREE.Color('#e4edcf') }
      }
    }
  };
  const dayTop = sky.material.uniforms.top.value.clone();
  let reduced = false;
  const camera = new THREE.PerspectiveCamera(65, 1, 0.08, 650);
  let callback,
    blocked = false,
    draws = 0;
  const recordings = [], pets = [];
  let petPlayback = 'playing';
  const petUrl = '/assets/about/oiia-pet.mp3';
  const ambient = { muted: false };
  class Recording {
    currentTime = 0;
    duration = 30;
    play() {
      if (this.src === petUrl) {
        this.duration = 2.014;
        pets.push(this);
        if (petPlayback === 'playing') this.onplaying();
        if (petPlayback === 'error') this.onerror();
      } else {
        recordings.push(this);
      }
      return Promise.resolve();
    }
    pause() {
      this.paused = true;
    }
    removeAttribute(name) {
      delete this[name];
    }
    load() {}
  }
  for (const [name, value] of Object.entries({
    Audio: Recording,
    document: doc,
    matchMedia: () => ({ matches: reduced }),
    requestAnimationFrame: (fn) => {
      callback = fn;
      return 1;
    },
    cancelAnimationFrame: () => {
      callback = null;
    }
  })) {
    const original = Object.getOwnPropertyDescriptor(globalThis, name);
    Object.defineProperty(globalThis, name, { value, configurable: true });
    t.after(() => (original ? Object.defineProperty(globalThis, name, original) : delete globalThis[name]));
  }
  const canvas = {
    closest: () => ({
      dataset: { walking: '', catPetUrl: petUrl, catSongUrl: '/assets/about/oiia-spinning-cat.mp3' },
      querySelector: (selector) => (selector === '#village-look-surface' ? surface : selector === '#explore-prompt' ? null : ambient)
    }),
    getBoundingClientRect: () => ({ left: 0, top: 0, width: 100, height: 100 })
  };
  const events = new AbortController();
  const controls = createExploreControls(canvas, events.signal, () => {});
  t.after(() => events.abort());
  const secret = createVillageCat(
    scene,
    camera,
    controls,
    { gap: () => (blocked ? null : {}) },
    () => {
      draws++;
    },
    sky,
    model
  );

  const cat = scene.getObjectByName('Tabby'),
    home = cat.rotation.y;
  function tailHeight() {
    const { position, _part } = cat.geometry.attributes;
    let top = -Infinity;
    for (let i = 0; i < position.count; i++) {
      if (_part.getX(i) === 4) top = Math.max(top, position.getY(i));
    }
    return top;
  }
  const raised = tailHeight();
  assert.ok(raised > 0.75);
  function aim(range) {
    camera.position.copy(cat.position).add(new THREE.Vector3(-range, 0.75, 0));
    camera.lookAt(cat.position.clone().add(new THREE.Vector3(0, 0.35, 0)));
    camera.updateMatrixWorld();
  }
  function pointer(type, x = 50) {
    const e = Object.assign(new Event(type), {
      isPrimary: true,
      button: 0,
      pointerId: 1,
      clientX: x,
      clientY: 50,
      pointerType: 'touch'
    });
    surface.dispatchEvent(e);
  }
  function tap() {
    pointer('pointerdown');
    pointer('pointerup');
  }
  aim(2);
  tap();
  assert.ok(!callback);
  secret.update([1]);
  aim(8);
  tap();
  assert.ok(!callback);
  aim(2);
  blocked = true;
  tap();
  assert.ok(!callback);
  blocked = false;
  pointer('pointerdown');
  pointer('pointermove', 65);
  pointer('pointerup');
  assert.ok(!callback);
  controls.refresh();
  assert.equal(controls.focus.action, 'pet the cat');
  assert.deepEqual(controls.focus.meshes, [cat]);
  doc.dispatchEvent(Object.assign(new Event('keydown'), { key: 'f' }));
  assert.ok(!controls.focus);
  assert.ok(callback);
  assert.equal(pets.length, 1);
  callback(performance.now() + 126);
  assert.ok(cat.scale.y < 0.8);
  assert.equal(cat.rotation.y, home);
  callback(performance.now() + 500);
  assert.notEqual(cat.rotation.y, home);
  assert.ok(tailHeight() < raised - 0.2);
  const ongoing = callback;
  tap();
  assert.equal(callback, ongoing);
  callback(performance.now() + 3050);
  assert.equal(cat.rotation.y, home);
  assert.equal(tailHeight(), raised);
  assert.ok(!callback);
  assert.equal(pets[0].paused, true);
  assert.equal(pets[0].src, petUrl);
  assert.equal(pets[0].currentTime, 0);
  doc.pointerLockElement = surface;
  pointer('pointerdown', 2);
  pointer('pointerup', 2);
  assert.ok(callback);
  const restingHeight = cat.position.y;
  assert.equal(pets.length, 2);
  assert.equal(pets[1], pets[0]);
  callback(performance.now() + 1007);
  assert.ok(cat.position.y > restingHeight + 0.5);
  assert.ok(!sky.material.uniforms.top.value.equals(dayTop));
  secret.update([]);
  assert.ok(sky.material.uniforms.top.value.equals(dayTop));
  assert.equal(pets[1].paused, true);
  assert.equal(cat.position.y, restingHeight);
  assert.equal(cat.visible, false);
  assert.equal(cat.rotation.y, home);
  assert.ok(!callback);
  assert.equal(draws, 4);
  const perch = cat.position.clone();
  const shadow = scene.children.find((mesh) => mesh !== cat);
  assert.equal(recordings.length, 0);
  secret.update([1]);
  tap();
  tap();
  assert.equal(recordings.length, 1);
  assert.equal(pets.length, 2);
  const audio = recordings[0];
  assert.equal(audio.src, '/assets/about/oiia-spinning-cat.mp3');
  assert.equal(scene.fog, daylight);
  audio.onplaying();
  assert.equal(ambient.muted, true);
  const dancers = scene.getObjectByName('Dancing tabbies');
  assert.equal(dancers.count, 0);
  audio.currentTime = 3.835;
  callback();
  assert.ok(cat.position.y < perch.y + 0.3);
  // Halfway through the opening burst, the cat has already made 1.5 turns.
  assert.ok(Math.abs(cat.rotation.y - home - 3 * Math.PI) < 1e-6);
  audio.currentTime = 4.24;
  callback();
  assert.equal(cat.rotation.y, home);
  audio.currentTime = 4.635;
  callback();
  assert.ok(Math.abs(cat.rotation.y - home + 3 * Math.PI) < 1e-6);
  assert.equal(dancers.count, 2);
  assert.ok(tailHeight() < raised - 0.2);
  const rig = scene.getObjectByName('Cat party lights');
  assert.ok(rig);
  const ball = rig.getObjectByName('Mirror ball');
  assert.ok(ball.visible && ball.position.y < 5);
  assert.equal(rig.getObjectByName('Flying cat shadows').count, 3);
  const trails = rig.getObjectByName('Spin trails');
  const firstTip = new THREE.Vector3().fromBufferAttribute(trails.geometry.attributes.position, 0);
  assert.ok(firstTip.y > cat.position.y - perch.y + 0.1);
  const smoke = rig.getObjectByName('Perch smoke jets');
  const openingDensity = smoke.material.uniforms.density.value;
  assert.ok(openingDensity > 0);
  const beams = rig.getObjectByName('Spotlight cones');
  assert.equal(beams.count, 28);
  const lamp = new THREE.Matrix4();
  const ringLights = Array.from({ length: 10 }, (_, i) => {
    beams.getMatrixAt(18 + i, lamp);
    return new THREE.Vector3().setFromMatrixPosition(lamp);
  });
  function quadrants(positions) {
    return new Set(positions.map(({x, z}) => Math.sign(x) + ',' + Math.sign(z))).size;
  }
  assert.equal(quadrants(ringLights), 4);
  const tint = beams.geometry.attributes.tint;
  const openingStrength = tint.getW(17);
  assert.ok(scene.fog.far < daylight.far);
  assert.ok(!sky.material.uniforms.top.value.equals(dayTop));
  beams.getMatrixAt(0, lamp);
  const direction = new THREE.Vector3().setFromMatrixColumn(lamp, 1);
  const openingColor = new THREE.Vector3().fromBufferAttribute(tint, 2);
  audio.currentTime = 15;
  callback();
  assert.ok(cat.position.y > perch.y + 1.5);
  assert.ok(Math.abs(cat.position.x - perch.x) > 0.5);
  assert.equal(shadow.material.opacity, 0);
  beams.getMatrixAt(0, lamp);
  assert.ok(!new THREE.Vector3().setFromMatrixColumn(lamp, 1).equals(direction));
  assert.ok(!new THREE.Vector3().fromBufferAttribute(tint, 2).equals(openingColor));
  assert.ok(tint.getW(17) > openingStrength);
  assert.ok(smoke.material.uniforms.density.value > openingDensity);
  assert.equal(dancers.count, 14);
  const aloft = cat.position.clone();
  callback();
  assert.ok(cat.position.equals(aloft));
  audio.currentTime = 15.6;
  callback();
  const freeze = cat.matrix.clone();
  const chorus = dancers.instanceMatrix.array.slice();
  audio.currentTime = 16.2;
  callback();
  assert.ok(cat.matrix.equals(freeze));
  assert.deepEqual(dancers.instanceMatrix.array, chorus);
  audio.currentTime = 22;
  callback();
  assert.equal(dancers.count, 18);
  assert.ok(dancers.position.equals(perch));
  function positions() {
    const matrix = new THREE.Matrix4();
    return Array.from({length: dancers.count}, (_, i) => {
      dancers.getMatrixAt(i, matrix);
      return new THREE.Vector3().setFromMatrixPosition(matrix);
    });
  }
  const before = positions();
  assert.equal(quadrants(before.slice(4, 12)), 4);
  callback();
  assert.deepEqual(positions(), before);
  audio.currentTime += 0.4;
  callback();
  const after = positions();
  for (let i = 4; i < 12; i++) {
    assert.equal(after[i].x, before[i].x);
    assert.equal(after[i].z, before[i].z);
  }
  // Four orbit in opposite directions while the remaining two cross the perch.
  for (let i = 12; i < 18; i++) {
    const turn = before[i].x * after[i].z - before[i].z * after[i].x;
    assert.ok(after[i].distanceTo(before[i]) > 0.1);
    if ((i - 12) % 3 !== 2) assert.ok(i % 2 ? turn < 0 : turn > 0);
  }
  audio.currentTime = 26.5;
  callback();
  assert.ok(cat.scale.x > 3);
  assert.equal(rig.getObjectByName('Flying cat shadows').count, 19);
  audio.currentTime = audio.duration - 0.1;
  callback();
  assert.ok(cat.position.distanceTo(perch) < 0.01);
  assert.equal(cat.rotation.y, home);
  assert.ok(shadow.material.opacity > 0.99);
  assert.ok(smoke.material.uniforms.density.value < 0.01);
  assert.equal(dancers.count, 0);
  audio.onended();
  assert.equal(scene.getObjectByName('Dancing tabbies'), undefined);
  assert.equal(scene.getObjectByName('Cat party lights'), undefined);
  assert.equal(scene.fog, daylight);
  assert.ok(sky.material.uniforms.top.value.equals(dayTop));
  assert.equal(audio.paused, true);
  assert.equal(audio.src, undefined);
  assert.equal(ambient.muted, false);
  assert.ok(cat.position.equals(perch));
  assert.equal(cat.rotation.y, home);
  assert.deepEqual(cat.scale.toArray(), [1, 1, 1]);
  assert.equal(shadow.material.opacity, 1);
  assert.ok(!callback);

  for (let i = 0; i < 2; i++) {
    tap();
    callback(performance.now() + 3050);
  }
  tap();
  recordings[1].onerror();
  tap();
  assert.equal(recordings.length, 3);
  ambient.muted = true;
  recordings[2].onplaying();
  secret.update([]);
  assert.equal(recordings[2].paused, true);
  assert.equal(ambient.muted, true);
  assert.ok(!callback);
  assert.equal(scene.fog, daylight);
  assert.equal(scene.getObjectByName('Dancing tabbies'), undefined);
  assert.equal(scene.getObjectByName('Cat party lights'), undefined);
  reduced = true;
  secret.update([1]);
  for (let i = 0; i < 2; i++) {
    tap();
    callback(performance.now() + 3050);
  }
  tap();
  recordings[3].onplaying();
  assert.equal(scene.getObjectByName('Dancing tabbies'), undefined);
  assert.equal(scene.getObjectByName('Cat party lights'), undefined);
  assert.equal(scene.fog, daylight);
  assert.ok(!callback);
  // A delayed sound cannot restart a spin after the visitor leaves.
  secret.update([]);
  reduced = false;
  secret.update([1]);
  petPlayback = 'pending';
  tap();
  const onLatePlayback = pets.at(-1).onplaying;
  assert.ok(!callback);
  secret.update([]);
  onLatePlayback();
  assert.ok(!callback);
  assert.equal(pets.at(-1).paused, true);

  // The next spin still runs if the short clip cannot be decoded.
  secret.update([1]);
  petPlayback = 'error';
  tap();
  assert.ok(callback);
  callback(performance.now() + 1007);
  assert.ok(cat.position.y > restingHeight + 0.5);
  callback(performance.now() + 3050);
  assert.equal(cat.position.y, restingHeight);
  secret.dispose();
  assert.equal(pets[0].src, undefined);
  assert.equal(scene.children.length, 0);
});
