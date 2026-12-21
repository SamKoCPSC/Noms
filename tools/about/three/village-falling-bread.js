import * as THREE from 'three';
import { groundHeight } from '../village/walking-world.js';
import { withMascotFootprint } from './village-mascot.js';

// The grass between the bakery steps and the junction. Face the path,
// leaving room in front of the slice for the whole fall.
export const breadTable = new THREE.Vector3(-5.35, 1.055, 16.45);
const yaw = .88, width = 1.68, depth = 1.14, offset = .18;

export function withBreadTableCollision(map) {
  return withMascotFootprint(map, breadTable, yaw, width / 2, -depth / 2, depth / 2);
}

function placeTable(group, walk) {
  group.name = 'Falling bread';
  group.position.copy(breadTable);
  group.rotation.y = yaw;
  group.translateZ(-offset);

  group.traverse(part => {
    if (part.isMesh) part.material.toneMapped = false;
  });

  // The lawn slopes toward the road. Fit the contact shadow to the terrain.
  const patch = new THREE.PlaneGeometry(2.55, 1.95, 8, 8).rotateX(-Math.PI / 2);
  patch.translate(.08, 0, offset - .09);
  const pos = patch.attributes.position;
  const point = new THREE.Vector3();
  group.updateMatrixWorld();
  for (let i = 0; i < pos.count; i++) {
    point.fromBufferAttribute(pos, i).applyMatrix4(group.matrixWorld);
    pos.setY(i, groundHeight(walk, point.x, point.z) + .016 - group.position.y);
  }
  group.add(new THREE.Mesh(patch, contactShadow(.48)));
}

function contactShadow(opacity) {
  return new THREE.ShaderMaterial({
    transparent: true, depthWrite: false,
    uniforms: { opacity: { value: opacity } },
    vertexShader: `
      #include <common>
      #include <logdepthbuf_pars_vertex>
      varying vec2 p;
      void main() {
        p = uv * 2. - 1.;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.);
        #include <logdepthbuf_vertex>
      }`,
    fragmentShader: `
      #include <logdepthbuf_pars_fragment>
      uniform float opacity;
      varying vec2 p;
      void main() {
        #include <logdepthbuf_fragment>
        gl_FragColor = vec4(.13,.046,.01,opacity * (1. - smoothstep(.21, 1., length(p*p))));
      }`
  });
}

const flat = Math.PI / 2;
const impact = 4.3;
const rebound = .36;
const lift = .36;
const { smoothstep } = THREE.MathUtils;

// Pivot about the bottom front edge. Two false starts, an uncomfortable
// pause just past the balance point, then a fast finish and a small rebound.
function fall(t) {
  if (t < 2.2) return .115 * Math.sin(Math.PI * t / 2.2) ** 2 * (1 + .75 * Math.sin(6 * t));
  if (t < 3.32) return .19 * smoothstep(t, 2.2, 3.16);
  if (t < impact) return .19 + (flat - .19) * ((t - 3.32) / (impact - 3.32)) ** 2.35;
  const u = Math.min(1, (t - impact) / rebound);
  return flat - .061 * 4 * u * (1 - u);
}

// Give the bass a short, rounded attack so the landing doesn't click.
function thud(context) {
  const rate = context.sampleRate;
  const buffer = context.createBuffer(1, Math.floor(rate * .115), rate);
  const samples = buffer.getChannelData(0);
  const alpha = 1 - Math.exp(-2 * Math.PI * 40 / rate);
  let low = 0, low2 = 0;
  for (let i = 0; i < samples.length; i++) {
    const t = i / rate;
    const wave = (hz, damping) => Math.sin(2 * Math.PI * hz * t) * Math.exp(-damping * t);
    const body = .31 * wave(68, 24) + .22 * wave(94, 26);
    const hit = smoothstep(t, 0, .003) * (body + .09 * wave(136, 98));
    // Roll off the sub-bass below 40 Hz in two stages.
    low += alpha * (hit - low);
    low2 += alpha * (hit - low - low2);
    samples[i] = 1.22 * (hit - low - low2) * (1 - smoothstep(t, .084, .115));
  }
  const source = context.createBufferSource();
  source.buffer = buffer;
  source.connect(context.destination);
  source.start();
  return source;
}

export function createFallingBread(walkLayout, group, camera, controls, signal, clock, collision) {
  const slice = group.getObjectByName('SlicePivot');
  // Keep the reset prompt in reach if the player is still aiming where
  // the slice stood. Its height becomes its forward reach when flat.
  const resetTarget = new THREE.Box3().setFromObject(slice);
  resetTarget.max.z = resetTarget.max.y;
  placeTable(group, walkLayout);
  resetTarget.applyMatrix4(group.matrixWorld);
  const shadow = new THREE.Mesh(new THREE.PlaneGeometry(), contactShadow(.36));
  shadow.rotation.x = -flat;
  group.add(shadow);
  group.visible = false;
  const upright = {action: 'nudge the bread', meshes: slice.getObjectsByProperty('isMesh', true)};
  const fallen = {action: 'put the bread back up', meshes: upright.meshes};
  let down = false, active = false, sounded = false, start, audio, source;
  function pose(angle) {
    slice.rotation.x = angle;
    const reach = .46 * Math.sin(angle);
    shadow.position.set(0, 0, (reach - .08 * Math.cos(angle)) / 2);
    shadow.scale.set(.51, .215 + reach, 1);
  }
  pose(0);
  const sample = new THREE.Vector3();
  function hit(ray, pointer) {
    if (!group.visible || active || camera.position.distanceTo(group.position) > 3.25) return;
    group.updateMatrixWorld(true);
    ray.setFromCamera(pointer, camera);
    const point = down ? ray.ray.intersectBox(resetTarget, sample) : ray.intersectObject(slice)[0]?.point;
    if (!point || camera.position.y < group.position.y) return;
    const distance = point.distanceTo(ray.ray.origin);
    for (let d = .08; d < distance - .05; d += .08) {
      ray.ray.at(d, sample);
      if (!collision.gap(sample.x, sample.z, -Infinity, sample.y, .02)) return;
    }
    return down ? fallen : upright;
  }
  function advance(now) {
    const t = Math.max(0, (now - start) / 1000);
    pose(down ? flat * (1 - smoothstep(t, 0, lift)) : fall(t));
    if (!down && !sounded && t >= impact) {
      sounded = true;
      if (audio?.state === 'running') source = thud(audio);
    }
    if (t >= (down ? lift : impact + rebound)) {
      active = false;
      down = !down;
      clock.stop(advance);
    }
    return true;
  }
  controls.register(hit, () => {
    if (!down && globalThis.AudioContext) {
      try {
        audio ??= new AudioContext();
        audio.resume().catch(() => {});
      } catch { /* The gag also works with audio blocked. */ }
    }
    active = true;
    sounded = false;
    start = performance.now();
    if (globalThis.matchMedia?.('(prefers-reduced-motion: reduce)').matches) start = -Infinity;
    clock.start(advance);
  });
  function reset() {
    clock.stop(advance);
    source?.stop();
    source = null;
    audio?.close();
    audio = null;
    active = down = false;
    pose(0);
  }
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) reset();
  }, {signal});
  signal.addEventListener('abort', reset, {once: true});
  return {
    group,
    update(walk) {
      const nearby = walk?.[0] >= .999 && camera.position.distanceTo(group.position) < 32;
      if (!nearby && group.visible) reset();
      group.visible = nearby;
    }
  };
}
