import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { groundHeight } from '../village/walking-world.js';
import { withMascotFootprint } from './village-mascot.js';

// The grass between the bakery steps and the junction. Face the path,
// leaving room in front of the slice for the whole fall.
export const breadTable = new THREE.Vector3(-5.35, 1.055, 16.45);
const yaw = .88, width = 1.68, depth = 1.14, offset = .18;

export function withBreadTableCollision(map) {
  return withMascotFootprint(map, breadTable, yaw, width / 2, -depth / 2, depth / 2);
}

export function makeBreadTable(walk) {
  const group = new THREE.Group();
  group.name = 'Falling bread';
  group.position.copy(breadTable);
  group.rotation.y = yaw;
  group.translateZ(-offset);

  // Combine the maple boards, painted frame and brass hardware in one draw.
  const parts = [];
  function block(color, x, y, z, w, h, d, radius, tilt = 0) {
    const piece = new RoundedBoxGeometry(w, h, d, 2, radius);
    piece.rotateZ(tilt).translate(x, y, z + offset);
    const count = piece.attributes.position.count;
    const colors = new THREE.BufferAttribute(new Float32Array(count * 3), 3);
    const tint = new THREE.Color(color);
    for (let i = 0; i < count; i++) colors.setXYZ(i, tint.r, tint.g, tint.b);
    piece.setAttribute('color', colors);
    parts.push(piece);
  }
  const teal = 0x20736d, gold = 0xf5b548;
  for (const [i, color] of [0xd99452, 0xe9a660, 0xe6a05c, 0xedae69, 0xe19a55].entries()) {
    block(color, 0, -.048, (i - 2) * depth / 5, width, .092, depth / 5, .012);
  }
  block(0x985126, 0, -.104, 0, width - .04, .037, depth - .04, .015);
  block(teal, 0, -.19, 0, 1.45, .16, .94, .022);
  block(gold, 0, -.244, 0, 1.456, .018, .946, .005);
  for (const side of [-1, 1]) {
    block(teal, side * .685, -.73, 0, .082, .098, .81, .018);
    for (const end of [-1, 1]) {
      block(teal, side * .674, -.65, end * .39, .116, .94, .116, .017, side * .084);
      block(gold, side * .695, -.883, end * .39, .121, .048, .121, .009, side * .084);
      block(gold, side * .637, -.176, end * .471, .045, .045, .02, .01);
    }
  }
  const table = new THREE.Mesh(mergeGeometries(parts), new THREE.MeshStandardMaterial({
    vertexColors: true, roughness: .82, toneMapped: false
  }));
  table.name = 'Maple table';
  group.add(table);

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
  return group;
}

export function contactShadow(opacity) {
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
