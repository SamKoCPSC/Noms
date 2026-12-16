import * as THREE from 'three';

// Each bank uses the same set of transforms for the moving lamp, shaft and
// lens flare. All 28 fixtures cost three instanced draws, including the spill.
export function createSpotlights(rig, count) {
  const uniforms = {
    beat: { value: 0 },
    focus: { value: new THREE.Vector3() }, radius: { value: 0 }
  };
  const tint = new THREE.InstancedBufferAttribute(new Float32Array(count * 4), 4);
  const cone = new THREE.InstancedBufferAttribute(new Float32Array(count * 2), 2);
  tint.setUsage(THREE.DynamicDrawUsage);
  cone.setUsage(THREE.DynamicDrawUsage);

  function batch(name, geometry, vertex, fragment, options) {
    geometry.setAttribute('tint', tint);
    geometry.setAttribute('cone', cone);
    const material = new THREE.ShaderMaterial({
      uniforms,
      vertexShader: `
        #include <common>
        #include <logdepthbuf_pars_vertex>
        attribute vec4 tint;
        attribute vec2 cone;
        varying vec4 colorPower;
        varying vec3 eye, base, axis;
        varying vec2 coord, shape;
        void main() {
          mat4 lamp = modelViewMatrix * instanceMatrix;
          base = lamp[3].xyz;
          axis = lamp[1].xyz;
          coord = uv;
          shape = cone;
          colorPower = tint;
          ${vertex}
          gl_Position = projectionMatrix * vec4(eye, 1.);
          #include <logdepthbuf_vertex>
        }`,
      fragmentShader: `
        #include <common>
        #include <logdepthbuf_pars_fragment>
        varying vec4 colorPower;
        varying vec3 eye, base, axis;
        varying vec2 coord, shape;
        uniform vec3 focus;
        uniform float beat, radius;
        void main() {
          #include <logdepthbuf_fragment>
          vec3 tint = colorPower.rgb;
          float strength = colorPower.a;
          ${fragment}
          #include <colorspace_fragment>
        }`,
      ...options
    });
    const mesh = new THREE.InstancedMesh(geometry, material, count);
    mesh.name = name;
    mesh.frustumCulled = false;
    mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    rig.add(mesh);
    return mesh;
  }
  const additive = {
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending
  };
  // A closed cone keeps its volume even when viewed down the barrel. Shade
  // only the back surface, using the closest approach of the eye ray to the
  // axis as a cheap approximation of scattering along that ray.
  const shafts = batch('Spotlight cones', new THREE.CylinderGeometry(1, 1, 1, 16), `
    float h = position.y + .5;
    vec3 p = position;
    p.y = h * cone.x;
    p.xz *= .094 + h * cone.y;
    eye = (lamp * vec4(p, 1.)).xyz;
  `, `
    vec3 ray = normalize(eye);
    float facing = dot(axis, ray);
    float dotBase = dot(base, ray);
    float along = (facing * dotBase - dot(base, axis)) / max(.0001, 1. - facing * facing);
    along = clamp(along, 0., shape.x);
    vec3 center = base + axis * along;
    float h = along / shape.x;
    float r = length(center - ray * dot(center, ray)) / (.094 + h * shape.y);
    float haze = exp(-4. * r*r) * (1. - smoothstep(.6, 1., r));
    float core = exp(-42. * r*r);
    float shaft = 1. - smoothstep(.18, .39, r);
    float scatter = .86 + .08 * sin(7. * along + beat * 1.9 + base.x)
                        + .06 * sin(12. * along - beat * 2.2);
    float fade = (1. - smoothstep(.42, 1., h)) / (1. + 1.35 * h);
    float d = length(focus - ray * dot(focus, ray));
    fade *= mix(.04, 1., smoothstep(radius * .7, radius * 1.7, d));
    fade *= smoothstep(.05, .6, length(eye));
    float intensity = (.22 * haze + .38 * shaft + .52 * core) * scatter * fade;
    gl_FragColor = vec4(mix(tint, vec3(1.), .38 * core * (1.-h)), strength * intensity);
  `, { ...additive, side: THREE.BackSide });

  // Raised bevel, dark barrel and a recessed luminous lens. Pivot just
  // behind the lens and retract the fixture into the grass after the show.
  const profile = [[0,-.205],[.086,-.205],[.109,-.165],[.109,-.08],
    [.124,-.055],[.124,-.016],[.11,0],[.091,0],[.084,-.012],[0,-.012]];
  // Both profiles meet on the axis, so the strip between them is degenerate.
  // Keep the plinth upright while rotating the barrel above it.
  const stand = [[0,-.39],[.165,-.39],[.165,-.3],[.13,-.265],
    [.058,-.265],[.058,-.065],[0,-.065]];
  const housings = batch('Moving spotlight heads', new THREE.LatheGeometry(
    [...stand, ...profile].map(([r, y]) => new THREE.Vector2(r, y)), 20
  ), `
    float row = uv.y * ${stand.length + profile.length - 1}.;
    if (row < ${stand.length - 0.5}) {
      eye = base + mat3(modelViewMatrix) * position;
      coord.y = .25;
    } else {
      eye = (lamp * vec4(position, 1.)).xyz;
      coord.y = (row - ${stand.length}.) / ${profile.length - 1}.;
    }
  `, `
    float edge = smoothstep(.52,.64,coord.y) * (1. - smoothstep(.7,.78,coord.y));
    float metal = .018 + .028 * pow(.5 + .5*cos(coord.x*19.), 6.) + .12 * edge;
    vec3 casing = vec3(.58,.68,1.) * metal + tint * strength * (.06 + edge * .3);
    vec3 lens = mix(tint,vec3(1.),.68) * (1. + strength);
    gl_FragColor = vec4(mix(casing, lens, smoothstep(.8,.9,coord.y)), 1.);
  `, { side: THREE.DoubleSide });

  // Two quads per fixture in a single draw: a lens bloom facing the viewer
  // and a pool of light on the lawn directly under the moving head.
  const quads = new THREE.BufferGeometry();
  quads.setAttribute('position', new THREE.Float32BufferAttribute(
    [-1,-1,0, 1,-1,0, 1,1,0, -1,1,0, -1,-1,1, 1,-1,1, 1,1,1, -1,1,1], 3));
  quads.setIndex([0,1,2,0,2,3,4,5,6,4,6,7]);
  const glows = batch('Spotlight lens and spill', quads, `
    coord = position.xy;
    if (position.z > .5) {
      vec3 ground = instanceMatrix[3].xyz;
      ground.y = -.48;
      ground.xz += position.xy * .83 + instanceMatrix[1].xz * .23;
      eye = (modelViewMatrix * vec4(ground, 1.)).xyz;
      shape.x = -1.;
    } else {
      eye = base + vec3(position.xy * .53, .045);
    }
  `, `
    float r = length(coord);
    float facing = max(0., dot(axis, -normalize(base)));
    float bloom = .58 * exp(-5.5*r*r) + 1.5 * exp(-42.*r*r);
    float flare = exp(-abs(coord.y)*64. - abs(coord.x)*3.);
    float pool = .5 * exp(-4.*r*r) + .25 * exp(-18.*r*r);
    float amount = shape.x < 0. ? pool : bloom * (.52 + facing) + flare * (.44 + facing);
    vec3 hue = mix(tint, vec3(1.), .8 * exp(-56.*r*r));
    gl_FragColor = vec4(hue, amount * strength * (1.-smoothstep(.72,1.,r)));
  `, { ...additive, side: THREE.DoubleSide, forceSinglePass: true });
  housings.instanceMatrix = glows.instanceMatrix = shafts.instanceMatrix;
  const orientation = new THREE.Quaternion(), up = new THREE.Vector3(0, 1, 0);
  const transform = new THREE.Matrix4();
  return {
    set(i, fixture, direction, color, strength, length, width) {
      orientation.setFromUnitVectors(up, direction);
      transform.makeRotationFromQuaternion(orientation).setPosition(fixture);
      shafts.setMatrixAt(i, transform);
      tint.setXYZW(i, color.r, color.g, color.b, strength);
      cone.setXY(i, length, width);
    },
    update(beat, power, focus, radius) {
      uniforms.beat.value = beat;
      uniforms.focus.value.copy(focus);
      uniforms.radius.value = radius;
      shafts.instanceMatrix.needsUpdate = tint.needsUpdate = cone.needsUpdate = true;
      shafts.visible = housings.visible = glows.visible = power > 0.001;
    },
    dispose() {
      for (const mesh of [shafts, housings, glows]) {
        mesh.removeFromParent();
        mesh.geometry.dispose();
        mesh.material.dispose();
        mesh.dispose();
      }
    }
  };
}
