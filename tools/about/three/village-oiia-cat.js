// A standing tabby on the limestone slab east of the first kitchen.
import * as THREE from 'three';
import { createTabbyPose, restingPose } from './cat-pose.js';
import { createCatDancers } from './cat-dancers.js';
import { createCatPartyLights } from './cat-party-lights.js';
import { danceToRecording, restYaw } from './cat-choreography.js';

// The slab has two pitched top faces. Fit a feathered contact shadow across their ridge.
function makeContactShadow() {
  const geometry = new THREE.PlaneGeometry(0.96, 0.72, 40, 32);
  const position = geometry.getAttribute('position'),
    colors = [];
  for (let i = 0; i < position.count; i++) {
    const x = position.getX(i),
      z = -position.getY(i);
    const surface = Math.min(0.254 + 0.067 * x - 0.065 * z, 0.244 - 0.186 * x - 0.071 * z);
    position.setXYZ(i, x, surface + 0.005, z);
    const falloff = Math.max(0, 1 - (x / 0.48) ** 2 - (z / 0.36) ** 2);
    // Four soft contacts beneath the standing paws, plus the wider body shadow.
    let contact = 0;
    for (const [px, pz] of [
      [-0.16, 0.13],
      [-0.2, -0.05],
      [0.25, 0.03],
      [0.3, -0.18]
    ]) {
      contact = Math.max(contact, Math.exp(-(((x - px) / 0.071) ** 2 + ((z - pz) / 0.059) ** 2)));
    }
    colors.push(0.035, 0.027, 0.022, Math.min(0.78, 0.29 * falloff ** 1.5 + 0.5 * contact));
  }
  geometry.setAttribute('color', new THREE.Float32BufferAttribute(colors, 4));
  const shadow = new THREE.Mesh(
    geometry,
    new THREE.MeshBasicMaterial({
      vertexColors: true,
      transparent: true,
      depthWrite: false
    })
  );
  shadow.position.set(-15.1, 0, 42.51);
  return shadow;
}

export function createVillageCat(scene, camera, controls, collision, redraw, sky, cat, dancerGeometry) {
  cat.position.set(-15.1, 0.208, 42.51);
  cat.rotation.y = restYaw;
  const shadow = makeContactShadow();
  cat.visible = shadow.visible = false;
  scene.add(cat, shadow);
  const { tour } = controls;
  // The cat loads only in Explore. Prepare its short sound while the player
  // approaches, leaving the music track on demand until the third pet.
  const petSound = new Audio();
  petSound.preload = 'auto';
  petSound.src = tour.dataset.catPetUrl;
  const home = cat.position.clone();
  let interactions = 0,
    song = null;
  const sample = new THREE.Vector3();
  const events = new AbortController();
  let active = false,
    frame = 0,
    silence = null;

  const pose = createTabbyPose(cat);
  pose();
  let idleTimer, groomStart = -Infinity;
  const direction = new THREE.Vector3();
  const reducedMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  function rest() {
    idleTimer = null;
    if (active || !cat.visible || document.hidden || reducedMotion()) return;
    const now = performance.now() / 1000;
    direction.copy(home).project(camera);
    if (Math.abs(direction.x) > 1.3 || Math.abs(direction.y) > 1.3 ||
        direction.z > 1 || camera.position.distanceToSquared(home) > 64) return;
    direction.copy(camera.position);
    cat.worldToLocal(direction);
    direction.y -= 0.55;
    pose(restingPose(now, direction.normalize(), now - groomStart));
    redraw();
    idleTimer = setTimeout(rest, now - groomStart < 4.5 ? 40 : 80);
  }
  function scheduleRest() {
    if (!active && !idleTimer && cat.visible && !reducedMotion()) idleTimer = setTimeout(rest, 70);
  }
  const target = { action: 'pet the cat', meshes: [cat] };
  function hitsCat(ray, pointer) {
    if (active || !cat.visible || camera.position.distanceTo(cat.position) > 5.5) return false;
    ray.setFromCamera(pointer, camera);
    cat.updateMatrixWorld(true);
    const hit = ray.intersectObject(cat, false)[0];
    if (!hit) return false;
    // The village's solid spans also keep clicks from passing through walls or the perch.
    for (let d = 0.1; d < hit.distance; d += 0.12) {
      ray.ray.at(d, sample);
      if (!collision.gap(sample.x, sample.z, -Infinity, sample.y, 0.025)) return false;
    }
    return target;
  }
  function stop() {
    clearTimeout(idleTimer);
    idleTimer = null;
    cancelAnimationFrame(frame);
    frame = 0;
    active = false;
    silence?.();
    silence = null;
    pose();
    cat.position.copy(home);
    cat.rotation.set(0, restYaw, 0);
    cat.scale.setScalar(1);
    shadow.material.opacity = 1;
    controls.refresh(false);
  }

  function playRecording() {
    const audio = new Audio();
    song = audio;
    const ambient = tour.querySelector('noms-tour-soundtrack audio');
    const reduced = reducedMotion();
    let lights = null;
    let dancers = null;
    let restoreAmbient = false;
    function finish(failed) {
      if (song !== audio) return;
      if (failed) interactions = 2;
      stop();
      if (!failed && !reduced) groomStart = performance.now() / 1000;
      scheduleRest();
      redraw();
    }
    function animate() {
      const elapsed = audio.currentTime;
      const duration = Number.isFinite(audio.duration) ? audio.duration : 30;
      pose({ tuck: THREE.MathUtils.smootherstep(Math.min(elapsed, duration - elapsed), 0, 0.33) });
      shadow.material.opacity = danceToRecording(cat, home, elapsed, duration);
      dancers.update(elapsed, duration);
      lights.update(elapsed, duration, cat, dancers.mesh);
      redraw();
      frame = requestAnimationFrame(animate);
    }
    audio.onplaying = () => {
      if (ambient && !ambient.muted) {
        ambient.muted = true;
        restoreAmbient = true;
      }
      if (!reduced && !frame) {
        dancers = createCatDancers(scene, cat, home, dancerGeometry);
        lights = createCatPartyLights(scene, sky, home, camera);
        animate();
      }
    };
    audio.onended = () => finish(false);
    audio.onerror = () => finish(true);
    silence = () => {
      song = null;
      lights?.dispose();
      dancers?.dispose();
      audio.onplaying = audio.onended = audio.onerror = null;
      audio.pause();
      audio.removeAttribute('src');
      audio.load();
      if (restoreAmbient) ambient.muted = false;
    };
    audio.src = tour.dataset.catSongUrl;
    audio.play().catch(() => finish(true));
  }
  function play() {
    if (active || !cat.visible) return;
    clearTimeout(idleTimer);
    idleTimer = null;
    groomStart = -Infinity;
    pose();
    active = true;
    interactions++;
    if (interactions === 3) {
      interactions = 0;
      playRecording();
      return;
    }
    const second = interactions === 2;
    const reduced = reducedMotion();
    // Both spins follow one phrase at its original pitch and speed.
    const audio = petSound;
    let start;
    let duration = 2.014;
    function begin() {
      if (silence !== cleanup || start !== undefined) return;
      clearTimeout(timeout);
      if (Number.isFinite(audio.duration) && audio.duration > 0) duration = audio.duration;
      start = performance.now() - audio.currentTime * 1000;
      frame = requestAnimationFrame(animate);
    }
    function silentStart() {
      if (silence !== cleanup || start !== undefined) return;
      audio.pause();
      begin();
    }
    const top = sky.material.uniforms.top.value;
    const bottom = sky.material.uniforms.bottom.value;
    const day = [top.clone(), bottom.clone(), scene.fog.color.clone()];
    const violet = new THREE.Color('#583d96');
    function cleanup() {
      clearTimeout(timeout);
      audio.onplaying = audio.onerror = null;
      audio.pause();
      audio.currentTime = 0;
      top.copy(day[0]);
      bottom.copy(day[1]);
      scene.fog.color.copy(day[2]);
    }
    function animate(now) {
      const t = Math.max(0, (now - start) / 1000);
      if (t >= duration) {
        stop();
        scheduleRest();
      } else {
        if (!reduced) {
          const step = 8 * t / duration;
          const ease = THREE.MathUtils.smootherstep;
          const crouch = Math.sin(Math.min(1, step) * Math.PI) ** 2;
          pose({ tuck: ease(Math.min(step, 8 - step), 0, 1.2) });
          const turn = ease(step, 0.72, 7.5);
          const hop = second ? Math.max(0, 1 - ((step - 4) / 2.2) ** 2) : 0;
          cat.rotation.y = restYaw + Math.PI * 2 * (second ? -8 : 3) * turn;
          cat.scale.set(1 + 0.09 * crouch, 1 - 0.23 * crouch, 1 + 0.09 * crouch);
          cat.position.y = home.y + hop * 0.55;
          shadow.material.opacity = 1 - 0.65 * hop;
          if (second) {
            const flicker = 0.6 * (1 - ease(Math.abs(step - 4), 0, 0.96));
            top.copy(day[0]).lerp(violet, flicker);
            bottom.copy(day[1]).lerp(violet, flicker);
            scene.fog.color.copy(day[2]).lerp(violet, flicker);
          }
        }
        frame = requestAnimationFrame(animate);
      }
      redraw();
    }
    silence = cleanup;
    const timeout = setTimeout(silentStart, 3000);
    audio.onplaying = begin;
    audio.onerror = silentStart;
    if (audio.error) audio.load();
    audio.play().catch(silentStart);
  }

  controls.register(hitsCat, play);
  document.addEventListener(
    'visibilitychange',
    () => {
      if (document.hidden) {
        controls.cancel();
        stop();
      } else if (cat.visible) {
        scheduleRest();
        redraw();
      }
    },
    { signal: events.signal, capture: true }
  );
  return {
    update(walk) {
      cat.visible = shadow.visible = (walk?.[0] ?? 0) >= 0.999;
      if (cat.visible) scheduleRest();
      else {
        clearTimeout(idleTimer);
        idleTimer = null;
        groomStart = -Infinity;
        controls.cancel();
        if (active) stop();
      }
    },
    dispose() {
      events.abort();
      dancerGeometry?.dispose();
      stop();
      petSound.removeAttribute('src');
      petSound.load();
      cat.material.map.source.data?.close?.();
      cat.material.map.dispose();
      for (const mesh of [cat, shadow]) {
        mesh.removeFromParent();
        mesh.geometry.dispose();
        mesh.material.dispose();
      }
    }
  };
}
