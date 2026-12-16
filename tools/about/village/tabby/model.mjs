import * as THREE from 'three';
import { MarchingCubes } from 'three/addons/objects/MarchingCubes.js';
import { mergeGeometries, mergeVertices } from 'three/addons/utils/BufferGeometryUtils.js';

const smooth = THREE.MathUtils.smoothstep;
const tau = Math.PI * 2;
const saddle = new THREE.Color('#948b87'),
  flank = new THREE.Color('#d8bea7');
const charcoal = new THREE.Color('#423940'),
  cream = new THREE.Color('#fff2da');
const mask = (distance, width) => Math.exp(-((distance / width) ** 2));

// Tile short, slightly slanted guard hairs over the larger painted markings.
function furTexture() {
  const size = 128,
    pixels = new Uint8Array(size * size * 4).fill(230);
  let seed = 127;
  function random() {
    seed = (Math.imul(1664525, seed) + 1013904223) >>> 0;
    return seed / 4294967296;
  }
  for (let i = 0; i < 5200; i++) {
    const x = Math.floor(random() * size),
      y = Math.floor(random() * size);
    const tone = 188 + random() * 67,
      drift = random() - 0.5;
    for (let k = 0; k < 5; k++) {
      const j = 4 * (((y + k) % size) * size + ((x + Math.round(drift * k) + size) % size));
      pixels.fill((pixels[j] + tone) / 2, j, j + 3);
    }
  }
  for (let i = 3; i < pixels.length; i += 4) pixels[i] = 255;
  pixels.fill(255, 0, 4);
  const map = new THREE.DataTexture(pixels, size, size);
  map.wrapS = map.wrapT = THREE.RepeatWrapping;
  map.generateMipmaps = true;
  map.minFilter = THREE.LinearMipmapLinearFilter;
  map.magFilter = THREE.LinearFilter;
  map.needsUpdate = true;
  return map;
}

export function makeTabby() {
  const material = new THREE.MeshStandardMaterial({
    map: furTexture(),
    vertexColors: true,
    roughness: 1,
    side: THREE.DoubleSide
  });
  const pieces = [];
  // Label the separate features before welding the coat into a single mesh.
  let part = 0;
  function add(g, tint, fur = true) {
    const pos = g.attributes.position,
      uv = g.attributes.uv;
    const colors = new Float32Array(pos.count * 3);
    for (let i = 0; i < pos.count; i++) {
      const c = typeof tint === 'function' ? tint(pos.getX(i), pos.getY(i), pos.getZ(i)) : tint;
      c.toArray(colors, i * 3);
      if (fur) uv.setXY(i, uv.getX(i) * 3, uv.getY(i) * 1.5);
      else uv.setXY(i, 0.5 / 128, 0.5 / 128);
    }
    g.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    g.setAttribute('_part', new THREE.Uint8BufferAttribute(new Uint8Array(pos.count).fill(part), 1));
    pieces.push(g);
    return g;
  }
  function skin(transform, tint, segments = 40, rings = 28) {
    const g = add(new THREE.SphereGeometry(1, segments, rings), tint);
    const p = g.attributes.position;
    for (let i = 0; i < p.count; i++) p.setXYZ(i, ...transform(p.getX(i), p.getY(i), p.getZ(i)));
    g.computeVertexNormals();
  }
  function oval(x, y, z, rx, ry, rz, tint) {
    add(new THREE.SphereGeometry(1, 20, 14), tint)
      .scale(rx, ry, rz)
      .translate(x, y, z);
  }
  function strand(points, radius, tint, fur = false, tipScale = 1) {
    const line = new THREE.CatmullRomCurve3(points.map((p) => new THREE.Vector3(...p)));
    const tube = new THREE.TubeGeometry(line, fur ? 48 : 16, radius, fur ? 20 : 8, false);
    const position = tube.attributes.position,
      uv = tube.attributes.uv;
    const center = new THREE.Vector3(),
      vertex = new THREE.Vector3();
    for (let i = 0; i < position.count; i++) {
      const t = uv.getX(i);
      line.getPointAt(t, center);
      vertex.fromBufferAttribute(position, i).lerp(center, (1 - tipScale) * t);
      position.setXYZ(i, vertex.x, vertex.y, vertex.z);
    }
    tube.computeVertexNormals();
    return add(tube, tint, fur);
  }
  const headX = 0.064,
    headY = 0.547,
    headZ = 0.228,
    headWidth = 0.221,
    headHeight = 0.174,
    headDepth = 0.158;
  const faceZ = (x, y) =>
    headZ + headDepth * Math.sqrt(Math.max(0, 1 - ((x - headX) / headWidth) ** 2 - ((y - headY) / headHeight) ** 2));

  // Blend the chest, hips, muzzle and limbs into one continuous coat. Only visit
  // the small grid box around each shape while building the signed distance field.
  const resolution = 100,
    halfSize = 0.54,
    centerY = 0.42;
  const cellSize = (halfSize * 2) / resolution;
  const surface = new MarchingCubes(resolution, material, false, false, 60000);
  surface.isolation = 0;
  surface.field.fill(-0.08);
  function ellipsoid(x, y, z, rx, ry, rz, blend, leanZ = 0) {
    const extent = [rx + blend, ry + blend, rz + blend + Math.abs(leanZ)];
    const center = [x, y - centerY, z];
    const lo = center.map((v, k) => Math.max(1, Math.floor((v - extent[k] + halfSize) / cellSize)));
    const hi = center.map((v, k) =>
      Math.min(resolution - 2, Math.ceil((v + extent[k] + halfSize) / cellSize))
    );
    for (let iz = lo[2]; iz <= hi[2]; iz++)
      for (let iy = lo[1]; iy <= hi[1]; iy++) {
        const dy = (iy * cellSize - halfSize - center[1]) / ry;
        const dz = (iz * cellSize - halfSize - z - leanZ * dy) / rz;
        for (let ix = lo[0]; ix <= hi[0]; ix++) {
          const dx = (ix * cellSize - halfSize - x) / rx;
          const r = Math.hypot(dx, dy, dz);
          const distance =
            r === 0 ? Math.min(rx, ry, rz) : ((1 - r) * r) / Math.hypot(dx / rx, dy / ry, dz / rz);
          const i = ix + resolution * (iy + resolution * iz);
          const prev = surface.field[i],
            h = Math.max(0, blend - Math.abs(distance - prev));
          surface.field[i] = Math.max(prev, distance) + (h * h) / (4 * blend);
        }
      }
  }
  ellipsoid(-0.046, 0.369, -0.207, 0.169, 0.184, 0.21, 0.026);
  ellipsoid(0.002, 0.375, -0.012, 0.15, 0.153, 0.237, 0.059);
  ellipsoid(0.049, 0.368, 0.139, 0.15, 0.18, 0.16, 0.046, 0.028);
  ellipsoid(headX, 0.453, 0.186, 0.132, 0.15, 0.12, 0.037, 0.05);
  ellipsoid(headX, headY, headZ, headWidth, headHeight, headDepth, 0.021);
  // The bridge projects between the eyes and tapers down towards the nose leather.
  ellipsoid(headX, 0.525, 0.382, 0.029, 0.044, 0.02, 0.012, -0.011);
  for (const side of [-1, 1]) {
    // Full cheek pads taper into a small chin, with a narrower waist below.
    ellipsoid(headX + side * 0.131, 0.494, 0.24, 0.096, 0.091, 0.109, 0.045);
    ellipsoid(headX + side * 0.042, 0.49, 0.372, 0.058, 0.046, 0.044, 0.018);
    ellipsoid(headX, 0.451, 0.345, 0.067, 0.037, 0.047, 0.017);

    for (const back of [false, true]) {
      const x = side * (back ? 0.105 : 0.081) + (back ? -0.055 : 0.046);
      const z = (back ? -0.276 : 0.156) + side * (back ? 0.032 : -0.018);
      if (back) {
        ellipsoid(x, 0.279, z + 0.012, 0.075, 0.143, 0.1, 0.038, 0.018);
        ellipsoid(x, 0.175, z - 0.008, 0.047, 0.092, 0.048, 0.025, 0.052);
      } else {
        ellipsoid(x, 0.269, z - 0.008, 0.053, 0.136, 0.058, 0.036, -0.007);
      }
      ellipsoid(
        x,
        back ? 0.099 : 0.129,
        z - (back ? 0.038 : 0),
        0.044,
        back ? 0.08 : 0.114,
        0.036,
        0.02,
        back ? -0.018 : -0.012
      );
      ellipsoid(x, 0.032, z + (back ? -0.005 : 0.023), 0.057, 0.036, 0.067, 0.018);
      for (const toe of [-1, 0, 1]) {
        ellipsoid(
          x + toe * 0.027,
          0.022,
          z + (back ? 0.045 : 0.074) - Math.abs(toe) * 0.006,
          0.018,
          0.021,
          0.026,
          0.005
        );
      }
    }
  }
  surface.update();
  const body = new THREE.BufferGeometry();
  for (const name of ['position', 'normal']) {
    const data = surface.geometry.attributes[name].array.slice(0, surface.count * 3);
    body.setAttribute(name, new THREE.BufferAttribute(data, 3));
  }
  surface.geometry.dispose();
  body.scale(halfSize, halfSize, halfSize).translate(0, centerY, 0);
  const bodyUV = new THREE.Float32BufferAttribute(new Float32Array(surface.count * 2), 2);
  body.setAttribute('uv', bodyUV);
  const pos = body.attributes.position;
  for (let i = 0; i < pos.count; i++)
    bodyUV.setXY(i, pos.getZ(i) * 2.2 + pos.getX(i) * 1.4, pos.getY(i) * 2.8 + 0.18 * pos.getX(i));
  body.setIndex(Array.from({ length: surface.count }, (_, i) => i));
  add(body, (x, y, z) => {
    const fx = (x - headX) / headWidth,
      fy = (y - headY) / headHeight,
      ax = Math.abs(fx);
    const crown = smooth(y, 0.26, 0.53);
    const c = flank.clone().lerp(saddle, 0.95 * crown);
    // Uneven mackerel stripes break and fork over the flanks and wrap down the legs.
    const rib = Math.cos(z * 45 + 1.1 * Math.sin(13 * y + 5 * z) + 4.3 * y + 0.42 * Math.sin(z * 21 + x * 4));
    const branch = Math.cos(z * 111 + 15 * y + 1.3 * Math.sin(13 * y));
    const legBand = Math.cos(78 * y + 13 * z + 1.1 * Math.sin(18 * x + 11 * y));
    const toBody = smooth(y, 0.18, 0.35);
    const tiger = THREE.MathUtils.lerp(
      0.62 * smooth(legBand, 0.21, 0.86),
      Math.max(smooth(rib, 0.1, 0.75), 0.28 * smooth(branch, 0.42, 0.9)),
      toBody
    );
    c.lerp(charcoal, 0.88 * tiger).lerp(cream, 0.94 * (1 - smooth(y, 0.05, 0.08)));
    // A pale chest with narrow, broken necklaces beneath the chin.
    const bib = smooth(z, 0.161, 0.239) * (1 - smooth(Math.abs(x - headX), 0.074, 0.153));
    c.lerp(cream, 0.99 * bib * (1 - 0.22 * smooth(Math.cos(75 * y - 6 * ax), 0.38, 0.92)));
    const face = smooth(y, 0.354, 0.44) * smooth(z, 0.091, 0.184);
    const faceColor = flank.clone().lerp(saddle, 0.92 * smooth(fy, -0.12, 0.59));
    const eyes = mask((ax - 0.46) / 0.32, 1) * mask((fy - 0.17) / 0.22, 1);
    faceColor.lerp(cream, 0.98 * eyes);
    // A soft M on the brow and two swept bands on each cheek.
    const forehead = Math.max(
      mask(ax - 0.16 - 0.44 * Math.abs(fy - 0.68), 0.082),
      mask(ax - 0.5 - 0.15 * Math.sin(4 * fy), 0.088)
    ) * smooth(fy, 0.24, 0.52);
    const cheek = Math.max(
      mask(fy + 0.17 - 0.42 * (ax - 0.54), 0.094),
      mask(fy + 0.4 - 0.28 * (ax - 0.54), 0.096)
    ) * smooth(ax, 0.46, 0.78);
    faceColor.lerp(charcoal, Math.max(forehead, cheek));
    const nose = mask(ax, 0.18) * mask(fy + 0.03, 0.29);
    faceColor.lerp(flank, 0.8 * nose);
    c.lerp(faceColor, face);
    const muzzle = smooth(z, 0.245, 0.324) * (1 - smooth(ax, 0.4, 0.76)) * (1 - smooth(y, 0.5, 0.544));
    const chin = smooth(z, 0.206, 0.31) * smooth(y, 0.362, 0.414) * (1 - smooth(y, 0.44, 0.495));
    const ruff = mask(y - 0.377 - 0.055 * ax, 0.019) * smooth(z, 0.16, 0.25);
    const speckle = Math.sin(192 * x + 63 * y + 27 * Math.sin(18 * z)) * Math.sin(164 * z + 41 * y);
    return c.lerp(cream, Math.max(muzzle, chin)).multiplyScalar((1 - 0.37 * ruff) * (0.99 + 0.026 * speckle));
  });
  // Trace facial details onto the sculpt rather than guessing their depth on the muzzle.
  body.computeBoundingSphere();
  const ray = new THREE.Raycaster();
  const coatMesh = new THREE.Mesh(body, material);
  function muzzlePoint(dx, y) {
    ray.set(new THREE.Vector3(headX + dx, y, 0.49), new THREE.Vector3(0, 0, -1));
    const hit = ray.intersectObject(coatMesh, false)[0];
    return [headX + dx, y, hit.point.z + 0.0009];
  }
  const innerEar = new THREE.Color('#f4ab9e');
  for (const side of [-1, 1]) {
    part = 1; // ears
    skin(
      (x, y, z) => {
        const t = (y + 1) * 0.5,
          w = 1.2 - 0.77 * t;
        return [
          headX + side * (0.121 + 0.047 * t) + x * 0.085 * w,
          0.618 + t * 0.145,
          headZ + 0.016 - 0.023 * t + z * 0.043 * w
        ];
      },
      (x, y, z) => saddle.clone().lerp(innerEar, smooth(z, 0.36, 0.69) * (1 - smooth(y, 0.64, 0.94))),
      32,
      24
    );

    // Round, domed eyes follow the skull. Painted catchlights stay legible under the party lights.
    part = 2; // eyes
    const iris = new THREE.Color('#d6e686');
    const ink = new THREE.Color('#211d25');
    const glint = new THREE.Color('#fff9ec');
    // Concentric rings keep the iris and pupil round even at close range.
    function eyePoint(u, v) {
      const x = headX + side * 0.092 + 0.04 * u;
      const y = headY + 0.016 + 0.041 * v;
      return [x, y, faceZ(x, y) + 0.0015 + 0.015 * (1 - u * u - v * v)];
    }
    const eye = new THREE.RingGeometry(0, 1.1, 56, 14);
    const vertices = eye.attributes.position;
    add(eye, (u, v) => {
      const radius = Math.hypot(u, v);
      const rim = smooth(radius, 0.86, 0.94);
      const pupil = 1 - smooth(radius, 0.59, 0.64);
      return iris.clone().multiplyScalar(1 - 0.63 * smooth(v, -0.25, 0.82))
        .lerp(ink, Math.max(rim, pupil));
    }, false);
    for (let i = 0; i < vertices.count; i++) {
      vertices.setXYZ(i, ...eyePoint(vertices.getX(i), vertices.getY(i)));
    }
    eye.computeVertexNormals();
    for (const [u, v, radius] of [[-0.3, 0.37, 0.007], [0.29, -0.16, 0.0029]]) {
      const [x, y, z] = eyePoint(u, v);
      oval(x, y, z, radius, radius, radius * 0.8, glint);
    }

    part = 3; // whiskers and muzzle
    strand(
      [muzzlePoint(0, 0.49), muzzlePoint(side * 0.012, 0.481), muzzlePoint(side * 0.031, 0.478)],
      0.0024,
      charcoal
    );
    for (const [dx, dy] of [
      [0.029, 0.494],
      [0.04, 0.491],
      [0.049, 0.486],
      [0.034, 0.484]
    ]) {
      const [x, y, z] = muzzlePoint(side * dx, dy);
      oval(x, y, z, 0.0015, 0.0012, 0.0009, saddle);
    }
    for (let w = 0; w < 3; w++) {
      const start = muzzlePoint(side * (0.044 + 0.003 * w), 0.484 + 0.009 * w);
      strand(
        [
          start,
          [headX + side * 0.112, 0.495 + 0.013 * w, 0.391],
          [headX + side * (0.235 + 0.013 * w), 0.437 + 0.036 * w, 0.335]
        ],
        0.00165,
        new THREE.Color('#fff2d8'),
        false,
        0.15
      );
    }
  }
  const noseZ = muzzlePoint(0, 0.517)[2];
  skin(
    (x, y, z) => [headX + x * (0.021 + 0.009 * y), 0.517 + y * 0.015, noseZ + z * 0.011],
    new THREE.Color('#ef9085'),
    24,
    16
  );
  strand([muzzlePoint(0, 0.517), muzzlePoint(0, 0.503), muzzlePoint(0, 0.49)], 0.0018, charcoal);

  part = 4; // tail
  // Space the rings along the curl so the bands follow the tip around the bend.
  const tip = [-0.106, 0.758, -0.278];
  const tail = strand(
    [
      [-0.082, 0.386, -0.353],
      [-0.192, 0.403, -0.445],
      [-0.262, 0.523, -0.437],
      [-0.287, 0.68, -0.387],
      [-0.242, 0.785, -0.32],
      [-0.151, 0.798, -0.289],
      tip
    ],
    0.053, saddle, true, 0.78
  );
  const band = new THREE.Color();
  for (let i = 0; i < tail.attributes.uv.count; i++) {
    const t = tail.attributes.uv.getX(i) / 3;
    const stripe = smooth(Math.cos(t * 5 * tau), -0.45, 0.3);
    band.copy(saddle).lerp(charcoal, stripe);
    tail.attributes.color.setXYZ(i, band.r, band.g, band.b);
  }
  oval(...tip, 0.0415, 0.0415, 0.0415, charcoal);
  const merged = mergeGeometries(pieces);
  merged.normalizeNormals();
  const geometry = mergeVertices(merged);
  merged.dispose();
  for (const piece of pieces) piece.dispose();
  const cat = new THREE.Mesh(geometry, material);
  // Pitch the stance to meet the slight incline between the paws on the limestone slab.
  geometry.rotateX(-0.09);
  cat.name = 'Tabby';
  return cat;
}
