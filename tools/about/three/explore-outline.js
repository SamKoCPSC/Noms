import * as THREE from 'three';

// Draw just the focused prop into a small mask. Material batches often contain
// many unrelated objects, so clip fragments to the same volumes as the raycast.
// The mask borrows the original geometry and never modifies the village meshes.
export function createExploreOutline(renderer, camera, signal) {
  const mask = new THREE.Scene();
  mask.background = new THREE.Color(0);
  const size = new THREE.Vector2();
  const target = new THREE.WebGLRenderTarget(1, 1, { depthBuffer: false });
  const step = new THREE.Vector2();
  const lower = [], upper = [];
  const material = new THREE.ShaderMaterial({
    side: THREE.DoubleSide,
    uniforms: { lower: { value: lower }, upper: { value: upper }, count: { value: 0 } },
    vertexShader: `
      varying vec3 world;
      void main() {
        world = (modelMatrix * vec4(position, 1.)).xyz;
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
    target.dispose();
    material.dispose();
    overlay.material.dispose();
    overlay.geometry.dispose();
  }, { once: true });

  let previous;
  return focus => {
    if (focus !== previous) {
      mask.clear();
      for (const source of focus.meshes) {
        const proxy = new THREE.Mesh(source.geometry, material);
        proxy.matrixAutoUpdate = false;
        proxy.matrix.copy(source.matrixWorld);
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
