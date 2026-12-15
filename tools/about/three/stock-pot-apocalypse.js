import * as THREE from 'three';

const smooth = THREE.MathUtils.smootherstep;
const tau = Math.PI * 2;

// A small additive sunburst stays visible from either stockroom aisle.
// The surrounding scene is baked, so a point light wouldn't illuminate it.
function sunburst(parent, center) {
  const size = 128;
  const pixels = new Uint8Array(size * size * 4);
  for (let i = 0; i < size * size; i++) {
    const x = ((i % size) + .5) / size * 2 - 1;
    const y = (Math.floor(i / size) + .5) / size * 2 - 1;
    const r = Math.hypot(x, y);
    const ray = Math.cos(10 * Math.atan2(y, x)) ** 8;
    const a = (1 - smooth(r, .03, 1)) * (.34 + .48 * ray) + .48 * Math.exp(-r * 11);
    pixels.set([255, 165, 38, Math.min(255, a * 255)], i * 4);
  }
  const map = new THREE.DataTexture(pixels, size, size);
  map.magFilter = map.minFilter = THREE.LinearFilter;
  map.needsUpdate = true;
  const sprite = new THREE.Sprite(new THREE.SpriteMaterial({
    map, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false,
  }));
  sprite.position.copy(center);
  sprite.scale.setScalar(1.25);
  parent.add(sprite);
  return {
    sprite,
    dispose() {
      sprite.removeFromParent();
      sprite.material.dispose();
      map.dispose();
    },
  };
}

// Start scanning while the fourth reaction plays. Yield between chunks so
// the reveal doesn't stall camera movement. Replays reuse the static grid.
export function createStockPotEffects(interior, reserve, camera, redraw) {
  let scan, surface;
  return {
    reveal(meshes) {
      const glow = sunburst(interior, reserve.getCenter(new THREE.Vector3()));
      redraw();
      scan ??= landingSurface(meshes);
      let timer;
      function prepare() {
        surface = scan.next().value;
        if (!surface) timer = setTimeout(prepare, 0);
      }
      if (!surface) timer = setTimeout(prepare, 0);
      return () => {
        clearTimeout(timer);
        glow.dispose();
        redraw();
      };
    },
    animate(meshes, audio) {
      // An immediate activation can beat a throttled background timer.
      while (!surface) surface = scan.next().value;
      return stockPotApocalypse(interior, meshes, reserve, camera, audio, redraw, surface);
    },
  };
}

// The tub including its wrapper fits in this sphere at any angle. Use the
// shorter vertical extent only once the tub is upright.
const radius = .223;
const halfHeight = .088;
const ceiling = 4.31;

// Walking collision omits the small props. Project the shop's world-space
// triangles onto a fine grid once, including handles, cords and lettering.
// Using the highest vertex over the entire triangle bounds is conservative
// even for paper-thin or vertical surfaces between sample points.
function* landingSurface(meshes) {
  const left = 89, back = -44, resolution = 40;
  const width = 6 * resolution, depth = 11 * resolution;
  const heights = new Float32Array(width * depth);
  const col = x => Math.floor((x - left) * resolution);
  const row = z => Math.floor((z - back) * resolution);
  const a = new THREE.Vector3(), b = new THREE.Vector3(), c = new THREE.Vector3();
  let triangles = 0;
  for (const { geometry } of meshes) {
    const { index, attributes: { position } } = geometry;
    for (let i = 0; i < index.count; i += 3) {
      if (++triangles % 4096 === 0) yield;
      a.fromBufferAttribute(position, index.getX(i));
      b.fromBufferAttribute(position, index.getX(i + 1));
      c.fromBufferAttribute(position, index.getX(i + 2));
      if (Math.min(a.y, b.y, c.y) > ceiling) continue;
      const top = Math.max(a.y, b.y, c.y);
      const x0 = Math.max(0, col(Math.min(a.x, b.x, c.x)));
      const x1 = Math.min(width - 1, col(Math.max(a.x, b.x, c.x)));
      const z0 = Math.max(0, row(Math.min(a.z, b.z, c.z)));
      const z1 = Math.min(depth - 1, row(Math.max(a.z, b.z, c.z)));
      for (let z = z0; z <= z1; z++) {
        for (let k = z * width + x0; k <= z * width + x1; k++) {
          if (top > heights[k]) heights[k] = top;
        }
      }
    }
  }
  return (x, z, extent) => {
    const x0 = col(x - extent), x1 = col(x + extent);
    const z0 = row(z - extent), z1 = row(z + extent);
    let low = Infinity, high = 0;
    for (let j = z0; j <= z1; j++) {
      for (let k = j * width + x0; k <= j * width + x1; k++) {
        low = Math.min(low, heights[k]);
        high = Math.max(high, heights[k]);
      }
    }
    // Require level support across the full sweep. Skip clutter and ledges
    // instead of balancing the entire stack on the tallest prop in the cell.
    if (high - low < .004 && low >= 1.24 && high < 2.4) return high;
  };
}

function landings(surface, center) {
  const pots = [];
  function stack(x, y, z, scale, layers, start, interval, pop = false) {
    for (let j = 0; j < layers; j++) {
      pots.push({
        x, base: y + j * 2 * halfHeight * scale, z, scale, pop, start: start + j * interval,
        yaw: Math.random() * tau, spin: (Math.random() < .5 ? -1 : 1) * tau,
      });
    }
  }
  // Small upright pots on the cushion fit beneath the raised golden pot
  // and disappear before it lowers back onto the pad.
  for (let i = 0; i < 6; i++) {
    const a = tau * i / 6;
    stack(center.x + .13 * Math.cos(a), 2.51, center.z + .13 * Math.sin(a), .28, 1, 1.45 + i * .16, 0, true);
  }
  // Neighbouring columns are spaced farther apart than a tumbling diameter.
  for (let x = 91.42; x < 93.58; x += .29) {
    for (let z = -36.24; z < -34.35; z += .29) {
      if (Math.hypot(x - center.x, z - center.z) < radius * (1.68 + .63)) continue;
      const y = surface(x, z, radius * .63);
      if (y !== undefined) stack(x, y, z, .63, 4 + Math.floor(Math.random() * 5), 2.4 + Math.random() * 1.5, .72);
    }
  }
  for (let x = 89.86; x < 93.5; x += .29) {
    for (let z = -43.3; z < -37; z += .29) {
      const y = surface(x, z, radius * .63);
      if (y < 1.3) stack(x, y, z, .63, 3, 3 + Math.random() * 4, .95);
    }
  }
  // Smaller tubs can fit between the cutting board, hob and ingredients.
  for (let x = 91.10; x < 92.04; x += .184) {
    for (let z = -41.98; z < -38.99; z += .184) {
      const y = surface(x, z, radius * .40);
      if (y >= 2.16) stack(x, y, z, .40, 4, 1.35 + Math.random() * 1.5, .72, true);
    }
  }
  return pots.sort((a, b) => a.start - b.start);
}

// The golden tub and printed wrapper live in two shared meshes. Borrow the
// materials, but give each instanced draw just the triangles inside the tub.
function copies(mesh, reserve, center, pots) {
  const { position } = mesh.geometry.attributes;
  const vertex = new THREE.Vector3();
  const selected = new Set();
  for (let i = 0; i < position.count; i++) {
    if (reserve.containsPoint(vertex.fromBufferAttribute(position, i))) selected.add(i);
  }
  if (!selected.size) return;
  const geometry = mesh.geometry.clone();
  const indices = [];
  const index = geometry.index;
  for (let i = 0; i < index.count; i += 3) {
    const a = index.getX(i), b = index.getX(i + 1), c = index.getX(i + 2);
    if (selected.has(a) && selected.has(b) && selected.has(c)) indices.push(a, b, c);
  }
  geometry.setIndex(indices);
  geometry.translate(-center.x, -center.y, -center.z);
  const batch = new THREE.InstancedMesh(geometry, mesh.material, pots.length);
  batch.frustumCulled = false;
  batch.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  if (geometry.attributes.color) {
    const colors = [0xff6644, 0xfff2cb, 0x63efaa, 0xffab62].map(c => new THREE.Color(c));
    pots.forEach((_, i) => batch.setColorAt(i, colors[i % colors.length]));
  }
  const rest = position.array.slice();
  return {
    batch,
    moveOriginal(transform) {
      for (const i of selected) {
        vertex.fromArray(rest, i * 3).sub(center).applyMatrix4(transform);
        position.setXYZ(i, vertex.x, vertex.y, vertex.z);
      }
      position.needsUpdate = true;
    },
    dispose() {
      position.copyArray(rest);
      position.needsUpdate = true;
      batch.removeFromParent();
      batch.dispose();
      geometry.dispose();
    },
  };
}

function stockPotApocalypse(interior, meshes, reserve, camera, audio, redraw, surface) {
  const center = reserve.getCenter(new THREE.Vector3());
  const glow = sunburst(interior, center);
  const pots = landings(surface, center);
  const parts = meshes.filter(m => m.userData.name.startsWith('Stock Pot · Stockroom'))
    .map(mesh => copies(mesh, reserve, center, pots)).filter(Boolean);
  for (const part of parts) interior.add(part.batch);
  const transform = new THREE.Object3D();
  const reduced = globalThis.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  let frame;
  function draw() {
    // The soundtrack starts with "It's your choice" and closes at 12 s.
    const t = reduced ? 9.9 : audio.currentTime;
    const lift = reduced ? .75 : smooth(t, 0, 1.45) * (1 - smooth(t, 9.8, 11.65));
    transform.position.copy(center);
    transform.position.y += lift * (.35 + .035 * Math.sin(t * 4));
    transform.rotation.set(0, reduced ? 0 : tau * 3 * smooth(t, 0, 11.65), 0);
    transform.scale.setScalar(1 + .68 * lift);
    transform.updateMatrix();
    for (const part of parts) part.moveOriginal(transform.matrix);
    glow.sprite.position.copy(transform.position);
    glow.sprite.material.rotation = t * .38;
    glow.sprite.scale.setScalar(1.25 + .65 * lift);

    let count = 0;
    for (const pot of pots) {
      const age = t - pot.start;
      if (age < 0) break;
      const pedestal = pot.base >= 2.5;
      const shrink = pedestal && !reduced ? 1 - smooth(t, 9, 9.8) : 1 - smooth(t, 10, 11.9);
      const y = pot.base + halfHeight * pot.scale;
      const drop = ceiling - radius * pot.scale - y;
      const flight = pot.pop ? .54 : Math.sqrt(2 * drop / 9.81);
      const u = Math.min(1, age / flight);
      const bounce = THREE.MathUtils.clamp((age - flight) / .16, 0, 1);
      const height = pot.pop ? (pedestal ? .09 : .31) * 4 * u * (1 - u) : drop * (1 - u * u);
      transform.position.set(pot.x, y + height + .06 * 4 * bounce * (1 - bounce), pot.z);
      // Finish tumbling before contact. Rising pots start on their base,
      // so they spin about the vertical axis only.
      const roll = pot.pop ? 0 : pot.spin * (1 - smooth(u, 0, .84));
      transform.rotation.set(roll, pot.yaw + u * pot.spin, 0);
      const clearance = smooth(transform.position.distanceToSquared(camera.position), .09, .4);
      transform.scale.setScalar(pot.scale * smooth(age, 0, .12) * shrink * clearance);
      transform.updateMatrix();
      for (const part of parts) part.batch.setMatrixAt(count, transform.matrix);
      count++;
    }
    for (const { batch } of parts) {
      batch.count = count;
      batch.instanceMatrix.needsUpdate = true;
    }
    redraw();
    if (!reduced) frame = requestAnimationFrame(draw);
  }
  draw();
  return () => {
    if (frame) cancelAnimationFrame(frame);
    for (const part of parts) part.dispose();
    glow.dispose();
    redraw();
  };
}
