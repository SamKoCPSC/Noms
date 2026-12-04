// Frame stills on demand with one WebGL context shared by the twelve chapters.
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'meshoptimizer/meshopt_decoder.module.js';
import { configureClearGlass } from '../village/clear-glass.js';
import { frameCamera } from './village-camera.js';
import { disposeModel } from './scene-resources.js';

export function mountReader(root, urls, signal) {
  const loader = new GLTFLoader().setMeshoptDecoder(MeshoptDecoder);
  const camera = new THREE.PerspectiveCamera(60, 1, .08, 650);
  const scene = new THREE.Scene();
  const pending = new Set();
  let renderer, layout, busy = false;

  async function fetchAsset(url) {
    const response = await fetch(url, {signal: AbortSignal.any([signal, AbortSignal.timeout(60000)])});
    if (!response.ok) throw Error('Chapter asset unavailable');
    return response;
  }

  async function draw(figure) {
    const index = Number(figure.closest('article').dataset.panel);
    const url = urls[index];
    const bytes = await (await fetchAsset(url)).arrayBuffer();
    if (signal.aborted) return;
    const {scene: model} = await loader.parseAsync(bytes, new URL('.', new URL(url, document.baseURI)).href);
    try {
      if (signal.aborted) return;
      model.traverse(object => {
        if (!object.isMesh) return;
        for (const material of [].concat(object.material)) {
          if (material.isMeshBasicMaterial || material.transmission > 0) material.toneMapped = false;
          configureClearGlass(material);
        }
      });
      scene.add(model);
      const width = Math.min(960, Math.ceil(figure.clientWidth * (devicePixelRatio || 1)));
      const height = Math.round(width * 945 / 1080);
      renderer.setSize(width, height, false);
      frameCamera(camera, layout, index, width, height, [0, 0, width, height]);
      renderer.render(scene, camera);
      const still = document.createElement('canvas');
      still.width = width;
      still.height = height;
      still.setAttribute('aria-hidden', 'true');
      still.getContext('2d').drawImage(renderer.domElement, 0, 0);
      figure.append(still);
    } finally {
      scene.remove(model);
      disposeModel(model);
    }
  }

  async function renderVisible() {
    if (busy || document.hidden || !pending.size || signal.aborted) return;
    busy = true;
    try {
      if (!renderer) {
        layout = await (await fetchAsset(root.dataset.villageLayoutUrl)).json();
        if (signal.aborted) return;
        renderer = new THREE.WebGLRenderer({alpha:true, antialias:true, logarithmicDepthBuffer:true});
        renderer.toneMapping = THREE.AgXToneMapping;
        const lighting = layout.lighting;
        renderer.toneMappingExposure = 2 ** lighting.exposure;
        scene.add(new THREE.HemisphereLight(new THREE.Color(...lighting.sky_color), '#869956', lighting.sky_strength));
        const sun = new THREE.DirectionalLight(new THREE.Color(...lighting.sun_color), lighting.sun_energy);
        sun.position.fromArray(lighting.sun_direction_y_up);
        scene.add(sun);
      }
      while (pending.size && !document.hidden && !signal.aborted) {
        const [figure] = pending;
        pending.delete(figure);
        observer.unobserve(figure);
        try { await draw(figure); }
        catch (error) { if (!signal.aborted) console.warn('Using chapter poster', error); }
      }
    } catch (error) {
      observer.disconnect();
      if (!signal.aborted) console.warn('Using About chapter posters', error);
    } finally { busy = false; }
  }

  const observer = new IntersectionObserver(entries => {
    for (const {target, isIntersecting} of entries) {
      if (isIntersecting) pending.add(target);
      else pending.delete(target);
    }
    void renderVisible();
  }, {rootMargin:'100px'});
  root.querySelectorAll('.story-panel figure').forEach(figure => observer.observe(figure));
  document.addEventListener('visibilitychange', renderVisible, {signal});
  signal.addEventListener('abort', () => {
    observer.disconnect();
    pending.clear();
    renderer?.dispose();
    renderer?.forceContextLoss();
    root.querySelectorAll('.story-panel figure canvas').forEach(canvas => canvas.remove());
  }, {once:true});
}
