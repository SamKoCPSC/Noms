import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { createExploreOutline } from '../../../../tools/about/three/explore-outline.js';
import { createEggSequence, duration } from './basic-eggs.mjs';
import { eggSounds, sampleRate } from './basic-sound.mjs';

const canvas = document.querySelector('canvas');
const button = document.querySelector('button');
const notice = document.querySelector('output');
const controller = new AbortController();
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
renderer.setPixelRatio(Math.min(1.5, devicePixelRatio));
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.shadowMap.autoUpdate = false;
renderer.shadowMap.needsUpdate = true;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = .9;
const scene = new THREE.Scene();
scene.background = new THREE.Color(0xfff1d9);
const camera = new THREE.PerspectiveCamera(43, 1, .02, 25);
const outline = createExploreOutline(renderer, camera, controller.signal);
const env = new RoomEnvironment();
const generator = new THREE.PMREMGenerator(renderer);
scene.environment = generator.fromScene(env, .06).texture;
scene.environmentIntensity = .52;
generator.dispose();
env.dispose();
scene.add(new THREE.HemisphereLight(0xfff7ed, 0xffe1cb, 1));
const sun = new THREE.DirectionalLight(0xfff0da, 2.05);
sun.position.set(-2, 4, 1.6);
sun.castShadow = true;
Object.assign(sun.shadow.camera, { left:-3, right:3, top:3, bottom:-3, near:.05, far:12 });
sun.shadow.mapSize.set(2048,2048);
sun.shadow.normalBias = .002;
sun.shadow.bias = -.00015;
scene.add(sun);

// Batch repeated tiles, pebbles and leaves. Keep all moving parts addressable
// by their Blender names for picking, playback and reset.
function instanceScenery(room, focus) {
  const repeated = new Map();
  for (const m of room.children) {
    if (!m.isMesh || m.material.transparent || focus.includes(m)) continue;
    const key = m.geometry.uuid + m.material.uuid;
    if (!repeated.has(key)) repeated.set(key, []);
    repeated.get(key).push(m);
  }
  for (const meshes of repeated.values()) {
    if (meshes.length < 4) continue;
    const first = meshes[0];
    const group = new THREE.InstancedMesh(first.geometry, first.material, meshes.length);
    group.castShadow = group.receiveShadow = true;
    meshes.forEach((mesh, i) => {
      mesh.updateMatrix();
      group.setMatrixAt(i, mesh.matrix);
      mesh.removeFromParent();
    });
    room.add(group);
  }
}

async function open() {
  const model = document.querySelector('#kitchen');
  const data = Uint8Array.from(atob(model.textContent), s => s.charCodeAt(0));
  model.remove();
  const { scene: room } = await new GLTFLoader().parseAsync(data.buffer, '');
  scene.add(room);
  // Close the two open edges of the cutaway for the wide interior shot.
  for (const [width, height, x, y, angle] of [[4.8,4.2,0,2.65,0],[2.65,4.2,-2.3,1.325,Math.PI/2]]) {
    const surface = new THREE.Mesh(new THREE.PlaneGeometry(width,height),new THREE.MeshStandardMaterial({color:0xe6dfd7,side:THREE.DoubleSide}));
    surface.rotation.set(Math.PI/2,0,0);
    surface.rotateY(angle);
    surface.position.set(x,y,0);
    scene.add(surface);
  }
  const sequence = createEggSequence(room);
  const focus = { meshes: sequence.focus };
  room.traverse(m => {
    if (!m.isMesh || m.isInstancedMesh || m.parent !== room) return;
    m.castShadow = !m.material.transparent && !focus.meshes.includes(m);
    m.receiveShadow = true;
  });
  instanceScenery(room, sequence.focus);
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const ease = THREE.MathUtils.smootherstep;
  let playing = false, context, source, frame, started, current = 0;

  function render(t, prompt = false) {
    const seconds = reduced.matches && playing ? 10.63 : t;
    sequence.draw(seconds);
    const wide = ease(seconds, .21, .85) - ease(seconds, 12.83, 13.79);
    // Settle on the stove once the last dishes break.
    const stove = ease(seconds, 11.18, 12.48) - ease(seconds, 12.83, 13.79);
    const sink = ease(seconds,12.83,13.79) - ease(seconds,15.17,16.18);
    const island = ease(seconds,15.17,16.18) - ease(seconds,18.24,19.52);
    const doors = ease(seconds,16.67,17.21) - ease(seconds,18.24,19.52);
    const ratio = Math.min(1, camera.aspect / 1.6);
    camera.fov = THREE.MathUtils.radToDeg(2*Math.atan(Math.tan(THREE.MathUtils.degToRad(21 + 4*wide - 4*stove + 2*island))/Math.max(.57,ratio)));
    camera.position.set(
      -.34 - .20*wide + 1.15*stove + 1.29*sink + .11*island,
      1.65+.21*wide-.47*stove+.682*sink+.24*island-.53*doors,
      1.72+.53*wide-2.46*stove-1.605*sink+.305*doors);
    camera.lookAt(
      -.31+.22*wide+.64*stove+2.246*sink,
      1+wide*.46-.495*stove-.103*sink-.268*doors,
      .22-.86*wide-.87*stove-.776*sink+.119*island);
    camera.updateProjectionMatrix();
    renderer.render(scene, camera);
    if (prompt) outline(focus);
  }
  function resize() {
    camera.aspect = innerWidth / innerHeight;
    renderer.setSize(innerWidth, innerHeight);
    render(current, !playing);
  }
  function stop() {
    cancelAnimationFrame(frame);
    source?.stop();
    source = null;
    playing = false;
    current = 0;
    notice.textContent = '';
    button.hidden = false;
    render(0, true);
  }
  const sound = eggSounds();
  function play() {
    if (playing || document.hidden) return;
    playing = true;
    button.hidden = true;
    notice.textContent = 'Eggs and sauce cover the cupboards. Dishes shatter and both pots boil over. More eggs splatter the sink and island.';
    try {
      context ??= new AudioContext();
      context.resume().catch(() => {});
      const buffer = context.createBuffer(1, sound.length, sampleRate);
      buffer.copyToChannel(sound, 0);
      source = context.createBufferSource();
      source.buffer = buffer;
      source.connect(context.destination);
      source.start();
    } catch {
      // Keep the visual interaction available in browsers without Web Audio.
      source = null;
    }
    started = performance.now();
    function tick(now) {
      current = (now-started)/1000;
      if (current >= duration) return stop();
      if (!reduced.matches || now === started) render(current);
      frame = requestAnimationFrame(tick);
    }
    tick(started);
  }
  const ray = new THREE.Raycaster();
  function overEggs(e) {
    ray.setFromCamera(new THREE.Vector2(2*e.clientX/innerWidth-1,1-2*e.clientY/innerHeight), camera);
    return ray.intersectObjects(focus.meshes,false).length > 0;
  }
  canvas.addEventListener('click', e => { if (!playing && overEggs(e)) play(); });
  canvas.addEventListener('pointermove', e => {
    canvas.style.cursor = !playing && overEggs(e) ? 'pointer' : 'default';
  });
  button.addEventListener('click', play);
  window.addEventListener('keydown', e => {
    if (e.key === 'Escape' && playing) stop();
    if (!e.repeat && !e.ctrlKey && !e.metaKey && !e.altKey && e.key.toLowerCase() === 'f') play();
  });
  window.addEventListener('resize', resize);
  window.addEventListener('pagehide', event => {
    if (playing) stop();
    if (event.persisted) return;
    controller.abort();
    sequence.dispose();
    context?.close();
    renderer.dispose();
  });
  document.addEventListener('visibilitychange', () => { if (document.hidden && playing) stop(); });
  notice.classList.add('sr-only');
  notice.textContent = '';
  button.hidden = false;
  resize();
}
open().catch(error => { notice.textContent = error.message; console.error(error); });
