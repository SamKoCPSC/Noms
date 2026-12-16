import * as THREE from 'three';
import { danceToRecording, recordingBeat } from './cat-choreography.js';

const ease = THREE.MathUtils.smootherstep;

// All positions are relative to the perch. Use one transparent pass per
// effect, including a single instanced draw for the entire cast's shadows.
export function createCatStage(rig) {
  const stage = new THREE.Group();
  rig.add(stage);
  const beat = { value: 0 }, power = { value: 0 };
  function shader(fragment, normalBlend = false) {
    return new THREE.ShaderMaterial({
      uniforms: { beat, power },
      transparent: true,
      depthWrite: false,
      vertexShader: `
        #include <common>
        #include <logdepthbuf_pars_vertex>
        varying vec2 v;
        void main() {
          v = uv;
          vec4 p = vec4(position, 1.);
          #ifdef USE_INSTANCING
            p = instanceMatrix * p;
          #endif
          gl_Position = projectionMatrix * modelViewMatrix * p;
          #include <logdepthbuf_vertex>
        }`,
      fragmentShader: `
        #include <common>
        #include <logdepthbuf_pars_fragment>
        varying vec2 v;
        uniform float beat, power;
        void main() {
          #include <logdepthbuf_fragment>
          ${fragment}
          #include <colorspace_fragment>
        }`,
      blending: normalBlend ? THREE.NormalBlending : THREE.AdditiveBlending
    });
  }

  // Mirror tiles with travelling reflections and tiny white glints.
  const globe = new THREE.Mesh(new THREE.SphereGeometry(0.5, 48, 32), shader(`
    vec2 tile = v * vec2(36., 18.);
    vec2 cell = floor(tile);
    vec2 edge = abs(fract(tile) - 0.5);
    float glass = 1. - smoothstep(0.405,0.5,max(edge.x,edge.y));
    float phase = dot(cell, vec2(19.17,37.1));
    float glint = pow(max(0.,sin(phase + beat * 2.)), 18.);
    vec3 tint = 0.5 + 0.46*cos(cell.y*0.24+cell.x*0.48+beat*.37+vec3(0.,2.,4.));
    gl_FragColor = vec4(vec3(0.012,0.016,0.055) + glass*(tint*(0.18+0.44*cos(phase)*cos(phase))+glint), 1.);
  `, true));
  globe.name = 'Mirror ball';
  globe.material.transparent = false;
  globe.material.depthWrite = true;
  const wire = new THREE.Mesh(new THREE.CylinderGeometry(0.009, 0.009, 16, 5),
    new THREE.MeshBasicMaterial({color: 0x625578}));
  wire.position.y = 8;
  globe.add(wire);
  stage.add(globe);

  const floor = new THREE.Mesh(new THREE.PlaneGeometry(13, 13).rotateX(-Math.PI / 2), shader(`
    vec2 p = (v - 0.5) * 13.;
    float radius = length(p);
    float a = atan(p.y, p.x) + beat*0.21;
    float fan = pow(abs(cos(8.*a + 0.67*sin(radius*1.8-beat))), 84.);
    float spin = pow(abs(sin(5.*a - .9*beat)), 160.);
    float wave = radius - mod(beat, 4.) * 2.9;
    float ring = exp(-abs(wave)*8.) + .38*exp(-abs(wave+.26)*16.);
    float fade = smoothstep(0., 2., beat) * (1.-smoothstep(4.2,6.3,radius));
    vec3 light = mix(vec3(.12,.94,1.),vec3(1.,.05,.62),.5+.5*sin(4.*a));
    gl_FragColor = vec4(light * (fan + .55*spin) + vec3(.75,.84,1.)*ring, power*fade*.84);
  `));
  floor.name = 'Sweeping lasers and bass rings';
  floor.position.y = -0.49;
  const shade = new THREE.InstancedMesh(new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2), shader(`
    float d = length(v - 0.5) * 2.;
    gl_FragColor = vec4(.02,.012,.056, power*.68*(1.-smoothstep(.05,1.,d)));
  `, true), 19);
  shade.name = 'Flying cat shadows';
  shade.frustumCulled = false;
  shade.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  stage.add(floor, shade);
  const mat = new THREE.Matrix4(), center = new THREE.Vector3(), scale = new THREE.Vector3();
  const projection = new THREE.Matrix4();
  function shadow(i, p, size) {
    const spread = size * (1 + 0.18 * p.y);
    projection.makeScale(1.35 * spread, 1, spread);
    projection.setPosition(p.x, -0.50, p.z);
    shade.setMatrixAt(i, projection);
  }

  // One camera-facing batch for the backlight and the sparks left along the
  // flight path. Depth testing lets the coat and village occlude them naturally.
  const sparks = new THREE.InstancedMesh(new THREE.PlaneGeometry(), new THREE.ShaderMaterial({
    uniforms: { beat, power },
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    vertexShader: `
      #include <common>
      #include <logdepthbuf_pars_vertex>
      varying vec2 coord;
      varying float id;
      void main() {
        id = float(gl_InstanceID);
        coord = uv * 2. - 1.;
        vec4 eye = modelViewMatrix * instanceMatrix[3];
        eye.xy += position.xy * instanceMatrix[0].x;
        gl_Position = projectionMatrix * eye;
        #include <logdepthbuf_vertex>
      }`,
    fragmentShader: `
      #include <common>
      #include <logdepthbuf_pars_fragment>
      varying vec2 coord;
      varying float id;
      uniform float beat, power;
      void main() {
        #include <logdepthbuf_fragment>
        float r = length(coord);
        vec3 cyan = vec3(.04, .86, 1.);
        vec3 rose = vec3(1., .045, .44);
        vec3 gold = vec3(1., .68, .15);
        if (id < 0.5) {
          float angle = atan(coord.y, coord.x) - beat * 0.43;
          float rays = pow(abs(cos(6. * angle + 0.38 * sin(3. * angle))), 9.);
          vec3 hue = mix(cyan, rose, .5 + .5 * cos(angle));
          float glow = exp(-5. * r * r) + .36 * rays * (1. - smoothstep(.15, .94, r));
          gl_FragColor = vec4(hue, power * glow * (1. - smoothstep(.85, 1., r)) * .74);
        } else {
          vec2 d = abs(coord);
          float star = exp(-36. * min(d.x, d.y) - 3. * r);
          float core = exp(-80. * r * r);
          vec3 hue = mod(id, 3.) < 1. ? gold : mix(cyan, rose, mod(id, 2.));
          gl_FragColor = vec4(mix(hue, vec3(1.), .8 * core),
            power * (core + 2.6 * star + .24 * exp(-7. * r * r)) * (1. - smoothstep(.62, 1., r)));
        }
        #include <colorspace_fragment>
      }`
  }), 49);
  sparks.name = 'Tabby flight glow';
  sparks.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  sparks.frustumCulled = false;
  sparks.renderOrder = 1;
  stage.add(sparks);
  const sample = new THREE.Object3D(), origin = new THREE.Vector3();
  function light(i, position, width) {
    mat.makeScale(width, width, width).setPosition(position);
    sparks.setMatrixAt(i, mat);
  }
  function flightGlow(elapsed, duration, focus, flight, size) {
    sparks.visible = flight > 0;
    if (!sparks.visible) return;
    const t = beat.value;
    const kick = 0.5 + 0.5 * Math.cos(t * Math.PI * 2);
    light(0, focus, flight * (2.25 + 0.35 * kick) * size);
    for (let i = 1; i < sparks.count; i++) {
      // Each spark keeps its own release position even on dropped frames.
      const age = THREE.MathUtils.euclideanModulo(elapsed + i * 0.619, 0.94);
      const birth = elapsed - age;
      danceToRecording(sample, origin, birth, duration);
      const angle = i * 2.4 + birth * 1.8;
      const spread = (0.36 + age * 0.8) * sample.scale.x;
      center.set(0, 0.37 * sample.scale.y, 0).applyQuaternion(sample.quaternion).add(sample.position);
      center.x += Math.cos(angle) * spread;
      center.z += Math.sin(angle) * spread;
      center.y += Math.sin(i * 8.3) * spread * 0.72 - age * age * 0.9;
      const sparkle = 0.17 + 0.21 * Math.sin(t * 3 + i) ** 4;
      light(i, center, sparkle * flight * Math.sin(Math.PI * age / 0.94) * Math.sqrt(sample.scale.x));
    }
    sparks.instanceMatrix.needsUpdate = true;
  }

  // Sample the spin at short, fixed audio intervals. Frame-to-frame chords
  // would cut across the cat at high angular speeds on slower devices.
  const samples = 24;
  const geometry = new THREE.BufferGeometry();
  const points = new THREE.Float32BufferAttribute(new Float32Array(2 * 2 * samples * 3), 3);
  const colors = new THREE.Float32BufferAttribute(new Float32Array(2 * 2 * samples * 4), 4);
  const indices = [];
  for (let side = 0; side < 2; side++) {
    for (let i = 0; i < samples - 1; i++) {
      const k = (side * samples + i) * 2;
      indices.push(k, k+1, k+2, k+1, k+3, k+2);
    }
  }
  geometry.setAttribute('position', points.setUsage(THREE.DynamicDrawUsage));
  geometry.setAttribute('color', colors.setUsage(THREE.DynamicDrawUsage));
  geometry.setIndex(indices);
  const ribbon = new THREE.Mesh(geometry, new THREE.MeshBasicMaterial({
    vertexColors: true, side: THREE.DoubleSide, transparent: true, depthWrite: false,
    forceSinglePass: true, blending: THREE.AdditiveBlending, toneMapped: false
  }));
  ribbon.name = 'Spin trails';
  ribbon.frustumCulled = false;
  stage.add(ribbon);
  const tip = new THREE.Vector3();
  return {
    update(elapsed, duration, envelope, lead, dancers, focus, flight, size) {
      const t = recordingBeat(elapsed);
      power.value = envelope;
      beat.value = t;
      flightGlow(elapsed, duration, focus, flight, size);
      globe.visible = t > -5 && t < 64;
      globe.position.set(2.2, 4.38 + 1.05 * flight + 7 * (1 - ease(t, -5, 2) + ease(t, 60, 64)), 0);
      globe.rotation.y = t * 0.34;
      center.copy(lead.position).sub(rig.position);
      shadow(0, center, lead.scale.x);
      for (let i = 0; i < samples; i++) {
        const age = i / (samples - 1);
        const strength = (1 - age) ** 1.4;
        danceToRecording(sample, origin, Math.max(0, elapsed - 0.11 * age), duration);
        sample.updateMatrix();
        for (let side = 0; side < 2; side++) {
          for (let j = 0; j < 2; j++) {
            const index = (side * samples + i) * 2 + j;
            tip.set(0, 0.36 + (j - 0.5) * 0.068 * strength, side ? 0.49 : -0.49).applyMatrix4(sample.matrix);
            points.setXYZ(index, tip.x, tip.y, tip.z);
            colors.setXYZW(index, side ? 1 : 0.05, side ? 0.08 : 0.85, 1, strength * envelope * 0.74);
          }
        }
      }
      points.needsUpdate = colors.needsUpdate = true;
      shade.count = dancers.count + 1;
      for (let i = 0; i < dancers.count; i++) {
        dancers.getMatrixAt(i, mat);
        center.setFromMatrixPosition(mat);
        scale.setFromMatrixScale(mat);
        shadow(i + 1, center, scale.x);
      }
      shade.instanceMatrix.needsUpdate = true;
    },
    dispose() {
      sparks.dispose();
      shade.dispose();
      stage.traverse(obj => {
        obj.geometry?.dispose();
        obj.material?.dispose();
      });
      stage.removeFromParent();
    }
  };
}
