import * as THREE from 'three';

// The studio faces across the world X axis. Local +Z points towards the
// audience. These animated props share the streamed room's disposal lifecycle.
export function installStudioProps(room) {
  const island = new THREE.Group();
  island.position.set(16, 2.32625, -84.3);
  island.rotation.y = -Math.PI / 2;
  room.add(island);

  const sleeve = new THREE.Group();
  sleeve.userData.name = 'Ham & Cheese · Sleeve';
  sleeve.position.set(.56, 0, -.415);
  sleeve.rotation.y = .28;
  const knit = makeSleeve();
  knit.name = 'Knit';
  knit.position.y = .0606;
  knit.rotation.z = -Math.PI / 2;
  sleeve.add(knit);
  island.add(sleeve);
  const shade = shadow(.25, .085);
  shade.name = 'Sleeve shadow';
  shade.position.copy(sleeve.position);
  shade.rotation.y = sleeve.rotation.y;
  island.add(shade);

  const hole = new THREE.Group();
  hole.userData.name = 'Ham & Cheese · Hole';
  hole.position.set(.149, 0, .118);
  const link = makeSausage();
  link.name = 'Sausage';
  link.position.y = .113;
  hole.add(makeBlock(), link);
  island.add(hole);
  const base = shadow(.164, .164);
  base.position.copy(hole.position);
  island.add(base);
  island.updateWorldMatrix(true, true); // Compute target bounds before the first render.
}

// The baked counter has no shadows for these three-dimensional additions.
// Keep the feathered contact patches out of the outline and hit tests.
function shadow(width, depth) {
  const geometry = new THREE.CircleGeometry(1, 32);
  geometry.rotateX(-Math.PI / 2);
  geometry.scale(width, 1, depth);
  geometry.translate(0, .001, 0);
  const colors = new Float32Array(geometry.attributes.position.count * 4);
  colors[3] = .62;
  geometry.setAttribute('color', new THREE.BufferAttribute(colors, 4));
  const patch = new THREE.Mesh(geometry, new THREE.MeshBasicMaterial({
    transparent: true, vertexColors: true, depthWrite: false, toneMapped: false,
  }));
  patch.raycast = () => {};
  return patch;
}

// Paint the light and contact shading into the vertices like the baked room.
// Profiles run from the base up the outside and back down inside each opening.
function turned(profile, segments, paint, map = null) {
  const geometry = new THREE.LatheGeometry(profile.map(([y, r]) => new THREE.Vector2(r, y)), segments);
  const { position, normal, uv } = geometry.attributes;
  const colors = [];
  for (let i = 0; i < position.count; i++) {
    const row = i % profile.length;
    const angle = uv.getX(i) * Math.PI * 2;
    const light = .77 + .20 * normal.getY(i) + .17 * Math.cos(angle + .65);
    const color = paint(row, angle, position, uv, i);
    colors.push(color.r * light, color.g * light, color.b * light);
  }
  geometry.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
  geometry.computeBoundingSphere();
  return new THREE.Mesh(geometry, new THREE.MeshBasicMaterial({ vertexColors: true, toneMapped: false, map }));
}

// A repeating pair of yarn loops in each stitch, with a ribbed green cuff.
function knitTexture() {
  const width = 256, height = 256;
  const pixels = new Uint8Array(width * height * 4);
  const green = new THREE.Color(0x16955d), cream = new THREE.Color(0xfff3d7), red = new THREE.Color(0xea3945);
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const row = Math.floor(y / 8);
      const col = Math.floor(x / 8);
      const u = Math.abs((x % 8 + .5) / 8 - .5);
      const v = (y % 8 + .5) / 8;
      const stitch = row < 5 ? u * 2 : (v - u * 1.45 + 1) % 1;
      const light = .57 + .43 * Math.sin(Math.PI * stitch);
      let yarn = row < 11 ? green : row < 21 ? cream : red;
      if (row === 6 || row === 25) yarn = cream;
      const diamond = Math.abs(row - 16) + Math.abs(col % 8 - 4);
      if (diamond === 3 || diamond === 0) yarn = col % 16 < 8 ? red : green;
      const k = (y * width + x) * 4;
      pixels[k] = yarn.r * light * 255;
      pixels[k + 1] = yarn.g * light * 255;
      pixels[k + 2] = yarn.b * light * 255;
      pixels[k + 3] = 255;
    }
  }
  const map = new THREE.DataTexture(pixels, width, height);
  map.generateMipmaps = true;
  map.minFilter = THREE.LinearMipmapLinearFilter;
  map.magFilter = THREE.LinearFilter;
  map.wrapS = THREE.RepeatWrapping;
  map.needsUpdate = true;
  return map;
}

function makeSleeve() {
  const profile = [
    [-.105, 0], [-.106, .043], [-.174, .045], [-.18, .05], [-.18, .059],
    [-.173, .064], [-.129, .064], [-.123, .06], [-.122, .054],
    [-.09, .056], [-.025, .053], [.025, .054], [.08, .053], [.12, .051],
    [.147, .045], [.165, .032], [.174, .018], [.177, 0],
  ];
  return turned(profile, 48, (row, angle, position, uv, i) => {
    const y = position.getY(i);
    uv.setY(i, (y + .18) / .358);
    const fold = .002 * Math.cos(94 * y + Math.cos(angle) * 1.5);
    position.setX(i, position.getX(i) + fold * Math.sin(angle) + .008 * Math.sin(y * 13));
    return new THREE.Color().setScalar(row < 3 ? .20 : .98 + 46 * fold);
  }, knitTexture());
}

function makeBlock() {
  // A turned wooden block with a recessed floor, bevelled lip and dark inner wall.
  const profile = [
    [0, .119, 0x6a351e], [.008, .128, 0x965026], [.018, .13, 0xbe7031],
    [.022, .13, 0x743417], [.025, .13, 0xe09946], [.087, .13, 0xc67c41],
    [.09, .13, 0x793715], [.094, .13, 0xf5bb71], [.102, .126, 0xe6974e],
    [.105, .12, 0xf4bf79], [.105, .071, 0xd5853e], [.101, .066, 0x8d441c],
    [.087, .064, 0x5e2916], [.024, .064, 0x260f0b], [.006, .057, 0x130906], [.006, 0, 0x100605],
  ];
  return turned(profile, 64, (row, angle) => new THREE.Color(profile[row][2])
    .multiplyScalar(.94 + .09 * Math.sin(23 * angle + .4 * Math.sin(row))));
}

function makeSausage() {
  const profile = [[-.106, 0], [-.103, .008], [-.098, .005], [-.094, .016], [-.087, .028], [-.078, .035]];
  for (let n = -16; n <= 16; n++) profile.push([n * .0045, .038]);
  for (let i = 5; i >= 0; i--) profile.push([-profile[i][0], profile[i][1]]);
  return turned(profile, 32, (row, angle, position, uv, i) => {
    const y = position.getY(i);
    const bend = .023 * (1 - (y / .105) ** 2) - .011;
    position.setX(i, position.getX(i) + bend);
    const sear = Math.cos(175 * y + 2 * Math.sin(angle));
    const color = new THREE.Color(Math.abs(y) > .095 ? 0x953826 : 0xed7838);
    if (Math.abs(y) < .072 && sear > .45) color.lerp(new THREE.Color(0x612313), (sear - .45) * 1.65);
    const gloss = Math.max(0, Math.cos(angle + .46)) ** 54;
    return color.multiplyScalar(.95 + .08 * Math.cos(row * 6 + angle * 8))
      .addScalar(.15 * gloss);
  });
}
