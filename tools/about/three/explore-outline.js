import * as THREE from 'three';

// Draw just the focused prop into a small mask. Material batches often contain
// many unrelated objects, so clip fragments to the same volumes as the raycast.
// The mask borrows the original geometry and never modifies the village meshes.
export function createExploreOutline(renderer, camera, signal) {
  const mask = new THREE.Scene();
  mask.background = new THREE.Color(0);
  const size = new THREE.Vector2();
  const target = new THREE.WebGLRenderTarget(1, 1);
  const step = new THREE.Vector2();
  const lower = [], upper = [];
  const material = new THREE.ShaderMaterial({
    side: THREE.DoubleSide,
    uniforms: { lower: { value: lower }, upper: { value: upper }, count: { value: 0 } },
    vertexShader: `
      varying vec3 world;
      #include <skinning_pars_vertex>
      void main() {
        vec3 transformed = position;
        #include <skinbase_vertex>
        #include <skinning_vertex>
        #ifdef USE_INSTANCING
          transformed = (instanceMatrix * vec4(transformed, 1.)).xyz;
        #endif
        world = (modelMatrix * vec4(transformed, 1.)).xyz;
        gl_Position = projectionMatrix * viewMatrix * vec4(world, 1.);
      }`,
    fragmentShader: `
      varying vec3 world;
      uniform int count;
      uniform vec3 lower[3], upper[3];
      void main() {
        bool inside = count == 0;
        for (int i = 0; i < 3; i++) {
          if (i < count && all(greaterThanEqual(world, lower[i])) &&
              all(lessThanEqual(world, upper[i]))) inside = true;
        }
        if (!inside) discard;
        gl_FragColor = vec4(1.);
      }`,
  });
  // Render furniture into the same depth buffer so hidden feet and wings
  // don't show through the worktop when the visitor aims at a mascot.
  const occluder = new THREE.ShaderMaterial({
    side: THREE.DoubleSide,
    vertexShader: material.vertexShader,
    fragmentShader: 'void main() { gl_FragColor = vec4(0., 0., 0., 1.); }',
  });
  function clearMask() {
    for (const mesh of mask.children) if (mesh.isInstancedMesh) mesh.dispose();
    mask.clear();
  }
  const overlay = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({
    transparent: true, depthTest: false, depthWrite: false,
    uniforms: { mask: { value: target.texture }, pixel: { value: step } },
    vertexShader: `
      varying vec2 coord;
      void main() { coord = uv; gl_Position = vec4(position.xy, 0., 1.); }`,
    fragmentShader: `
      varying vec2 coord;
      uniform sampler2D mask;
      uniform vec2 pixel;
      void main() {
        float body = texture2D(mask, coord).r;
        float edge = 0., glow = 0.;
        vec2 d = pixel;
        for (int i = 0; i < 8; i++) {
          float angle = float(i) * 0.785398;
          vec2 offset = vec2(cos(angle), sin(angle)) * d;
          edge = max(edge, texture2D(mask, coord + 2. * offset).r);
          glow += texture2D(mask, coord + 5. * offset).r / 8.;
        }
        vec3 coral = vec3(1., .38, .26);
        vec3 color = mix(coral, vec3(1., .95, .72), edge);
        gl_FragColor = vec4(color, mix(max(edge, glow * .95), .10, body));
      }`,
  }));
  overlay.frustumCulled = false;
  signal.addEventListener('abort', () => {
    clearMask();
    occluder.dispose();
    target.dispose();
    material.dispose();
    overlay.material.dispose();
    overlay.geometry.dispose();
  }, { once: true });

  let previous, sources;
  return focus => {
    if (focus !== previous) {
      clearMask();
      sources = focus.meshes.concat(focus.occluders ?? []);
      for (const [i, source] of sources.entries()) {
        const proxy = source.clone(false);
        proxy.material = i < focus.meshes.length ? material : occluder;
        proxy.matrixAutoUpdate = false;
        mask.add(proxy);
      }
      const regions = focus.regions ?? [];
      material.uniforms.count.value = regions.length;
      for (let i = 0; i < 3; i++) {
        lower[i] = regions[i]?.min ?? new THREE.Vector3();
        upper[i] = regions[i]?.max ?? new THREE.Vector3();
      }
      previous = focus;
    }
    // A focused mascot keeps moving and changing expressions between picks.
    for (let i = 0; i < sources.length; i++) {
      const source = sources[i], proxy = mask.children[i];
      proxy.matrix.copy(source.matrixWorld);
      proxy.visible = true;
      for (let part = source; part; part = part.parent) {
        if (!part.visible) { proxy.visible = false; break; }
      }
    }
    renderer.getSize(size);
    const scale = Math.min(1, 1440 / Math.max(size.x, size.y));
    target.setSize(Math.round(size.x * scale), Math.round(size.y * scale));
    step.set(1 / size.x, 1 / size.y);
    renderer.setRenderTarget(target);
    renderer.render(mask, camera);
    renderer.setRenderTarget(null);
    renderer.autoClear = false;
    renderer.render(overlay, camera);
    renderer.autoClear = true;
  };
}
