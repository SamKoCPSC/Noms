import * as THREE from 'three';
import { makeBreadTable, contactShadow } from './bread-table.js';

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

// Soft, irregular air pockets on both cut faces. Generate this only when
// the player first approaches the bakery.
function crumbTexture() {
  const size = 256;
  const pixels = new Uint8Array(size * size * 4);
  let seed = 183;
  const random = () => (seed = Math.imul(seed, 16807) >>> 0) / 4294967296;
  for (let i = 0; i < pixels.length; i += 4) {
    const shade = random() * 13;
    pixels[i] = 255 - shade;
    pixels[i + 1] = 228 - shade;
    pixels[i + 2] = 170 - shade;
    pixels[i + 3] = 255;
  }
  for (let n = 0; n < 950; n++) {
    const x = 6 + random() * 244, y = 6 + random() * 244;
    const r = .55 + 4.5 * random() ** 5;
    for (let j = Math.floor(y - r); j <= y + r; j++)
      for (let i = Math.floor(x - r); i <= x + r; i++) {
        const shade = 1 - .32 * Math.max(0, 1 - Math.hypot(i - x, j - y) / r);
        for (let k = 0; k < 3; k++) pixels[4 * (j * size + i) + k] *= shade;
      }
  }
  const map = new THREE.DataTexture(pixels, size, size);
  map.colorSpace = THREE.SRGBColorSpace;
  map.magFilter = THREE.LinearFilter;
  map.minFilter = THREE.LinearMipmapLinearFilter;
  map.generateMipmaps = true;
  map.needsUpdate = true;
  return map;
}

function makeSlice() {
  const shape = new THREE.Shape();
  shape.moveTo(-.135, .008);
  shape.lineTo(.135, .008);
  shape.quadraticCurveTo(.17, .008, .17, .05);
  shape.lineTo(.17, .29);
  shape.bezierCurveTo(.266, .36, .153, .47, .005, .46);
  shape.bezierCurveTo(-.16, .475, -.246, .35, -.17, .29);
  shape.lineTo(-.17, .05);
  shape.quadraticCurveTo(-.17, .008, -.135, .008);
  const crust = new THREE.ExtrudeGeometry(shape, {
    depth: .064, bevelThickness: .008, bevelSize: .008, bevelSegments: 3
  }).translate(0, 0, -.072);
  const slice = new THREE.Mesh(crust, new THREE.MeshStandardMaterial({
    color: 0xc06927, emissive: 0x602606, roughness: .91, toneMapped: false
  }));
  slice.name = 'Bread slice';
  const face = new THREE.ShapeGeometry(shape);
  const { position, uv } = face.attributes;
  for (let i = 0; i < uv.count; i++)
    uv.setXY(i, .5 + position.getX(i) * 2.2, position.getY(i) * 2);
  const map = crumbTexture();
  const crumb = new THREE.MeshStandardMaterial({
    map, emissive: 0xffeed0, emissiveIntensity: .31, emissiveMap: map, roughness: 1, toneMapped: false
  });
  for (const side of [1,-1]) {
    const cut = new THREE.Mesh(face, crumb);
    cut.scale.set(.93, .945, 1);
    cut.position.set(0, .013, -.04 + side * .041);
    if (side < 0) cut.rotation.y = Math.PI;
    slice.add(cut);
  }
  return slice;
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

export function createFallingBread(walkLayout, camera, controls, signal, clock, collision) {
  const group = makeBreadTable(walkLayout);
  const slice = makeSlice();
  // Keep the reset prompt in reach if the player is still aiming where
  // the slice stood. Its height becomes its forward reach when flat.
  const resetTarget = new THREE.Box3().setFromObject(slice);
  resetTarget.max.z = resetTarget.max.y;
  group.updateMatrixWorld();
  resetTarget.applyMatrix4(group.matrixWorld);
  const shadow = new THREE.Mesh(new THREE.PlaneGeometry(), contactShadow(.36));
  shadow.rotation.x = -flat;
  group.add(slice, shadow);
  group.visible = false;
  const upright = {action: 'nudge the bread', meshes: [slice, ...slice.children]};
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
