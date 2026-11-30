// Tint only the board tops in the existing daylight bake. Evaluate the grain in
// room metres so its direction survives rotated and separately packed UV islands.
import sharp from 'sharp';
import {backpackContact} from './backpack.mjs';
import {Vector3} from 'three';

function boardAt(x, row) {
  return Math.floor((x + 5.2 - [0.55, 1.15, 1.75][row % 3]) / 1.8);
}

function grain(x, y, row) {
  const board = boardAt(x, row);
  const seed = row * 1.93 + board * 3.71;
  const along = x + seed;
  const across = y + 4.2 - (row + 0.5) * 0.3;
  const curl = 0.022 * Math.sin(along * 2.9) + 0.012 * Math.sin(along * 5.3 + seed);
  const rings = (across + curl) * 84 + 2.8 * Math.sin(along * 1.8 + seed);
  const latewood = Math.pow(0.5 + 0.5 * Math.cos(rings), 6);
  const fiber = Math.sin(rings * 3.07 + Math.sin(along * 8)) * 0.009;
  // The most-used approach runs alongside the left ends of both tables.
  const aisle = Math.exp(-((x + 2.95) ** 2) / 0.22 - (y + 1) ** 2 / 10);
  return 1.018 - 0.064 * latewood + fiber + aisle * (0.043 - 0.017 * latewood);
}

export async function finishParquet(primitive, localToRoom, chair) {
  const texture = primitive.getMaterial().getBaseColorTexture();
  const {data, info} = await sharp(texture.getImage())
    .removeAlpha()
    .raw()
    .toBuffer({resolveWithObject: true});
  const {width, height, channels} = info;
  const positions = primitive.getAttribute('POSITION'),
    uvs = primitive.getAttribute('TEXCOORD_0');
  const indices = primitive.getIndices().getArray();
  const room = [],
    point = new Vector3(),
    scratch = [];
  for (let i = 0; i < positions.getCount(); i++) {
    point.fromArray(positions.getElement(i, scratch)).applyMatrix4(localToRoom);
    if (Math.abs(point.z - 0.0675) > 0.0006) continue;
    const [u, v] = uvs.getElement(i, scratch);
    room[i] = {x: point.x, y: point.y, u: u * width, v: v * height};
  }
  const feet = [],
    moved = [];
  for (const dx of [-0.2376, 0.2376])
    for (const dy of [-0.2244, 0.2244]) {
      feet.push([chair.x + dx, chair.y + dy]);
      moved.push([
        chair.x + Math.cos(chair.turn) * dx - Math.sin(chair.turn) * dy,
        chair.y - chair.pull + Math.sin(chair.turn) * dx + Math.cos(chair.turn) * dy
      ]);
    }
  const distanceSquared = (x, y, feet) => Math.min(...feet.map(([px, py]) => (px - x) ** 2 + (py - y) ** 2));
  const repair = [],
    boardSums = new Map();
  const touched = new Uint8Array(width * height);
  for (let i = 0; i < indices.length; i += 3) {
    const a = room[indices[i]],
      b = room[indices[i + 1]],
      c = room[indices[i + 2]];
    if (!a || !b || !c) continue;
    const du = b.u - a.u,
      dv = b.v - a.v,
      eu = c.u - a.u,
      ev = c.v - a.v;
    const area = du * ev - dv * eu;
    if (Math.abs(area) < 0.01) continue;
    const row = Math.max(0, Math.min(27, Math.floor(((a.y + b.y + c.y) / 3 + 4.2) / 0.3)));
    const x0 = Math.max(0, Math.floor(Math.min(a.u, b.u, c.u))),
      x1 = Math.min(width - 1, Math.ceil(Math.max(a.u, b.u, c.u)));
    const y0 = Math.max(0, Math.floor(Math.min(a.v, b.v, c.v))),
      y1 = Math.min(height - 1, Math.ceil(Math.max(a.v, b.v, c.v)));
    for (let py = y0; py <= y1; py++)
      for (let px = x0; px <= x1; px++) {
        const at = py * width + px;
        if (touched[at]) continue;
        const u = px + 0.5 - a.u,
          v = py + 0.5 - a.v;
        const s = (u * ev - v * eu) / area,
          t = (du * v - dv * u) / area;
        if (s < 0 || t < 0 || s + t > 1) continue;
        touched[at] = 1;
        const x = a.x + s * (b.x - a.x) + t * (c.x - a.x),
          y = a.y + s * (b.y - a.y) + t * (c.y - a.y);
        const factor = grain(x, y, row) * backpackContact(x, y);
        // Transfer the four small baked contact shadows with the chair. Sample
        // the surrounding finish from the same board, keeping its own wood tone.
        if (Math.abs(x - chair.x) < 0.75 && Math.abs(y - chair.y) < 0.7) {
          const oldDistance = distanceSquared(x, y, feet),
            newDistance = distanceSquared(x, y, moved);
          const key = row * 10 + boardAt(x, row);
          if (oldDistance > 0.016 && oldDistance < 0.14) {
            let sum = boardSums.get(key);
            if (!sum) {
              sum = [0, 0, 0, 0];
              boardSums.set(key, sum);
            }
            for (let k = 0; k < 3; k++) sum[k] += data[at * channels + k];
            sum[3]++;
          }
          if (oldDistance < 0.014 || newDistance < 0.014)
            repair.push({at, key, factor, oldDistance, newDistance});
        }
        for (let k = 0; k < 3; k++) {
          const index = at * channels + k;
          data[index] = Math.min(255, Math.round(data[index] * factor));
        }
      }
  }
  for (const {at, key, factor, oldDistance, newDistance} of repair) {
    const sum = boardSums.get(key);
    const restore = Math.exp(-oldDistance / 0.004);
    const contact = 1 - 0.31 * Math.exp(-newDistance / 0.0018);
    for (let k = 0; k < 3; k++) {
      const index = at * channels + k;
      const current = data[index];
      const surrounding = sum ? (sum[k] / sum[3]) * factor : current;
      data[index] = Math.min(
        255,
        Math.round((current + Math.max(0, surrounding - current) * restore) * contact)
      );
    }
  }
  texture.setImage(await sharp(data, {raw: {width, height, channels}}).png().toBuffer());
}
