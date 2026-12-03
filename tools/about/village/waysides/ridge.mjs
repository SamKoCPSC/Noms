import sharp from 'sharp';
import { Surface, paint, seeded, tau, v } from './mesh.mjs';

const name = 'Hillside canopy silhouettes';

// Four small painted crowns share one cutout atlas. The views crossed at
// each planting keep the skyline readable from oblique tour and Explore views.
async function atlas() {
  const rand = seeded(617),
    parts = [];
  for (let tile = 0; tile < 4; tile++) {
    const cx = 64 + tile * 128;
    parts.push('<g transform="translate(' + cx + ' 0)">');
    parts.push('<path d="M -1 27 L 2 27 3 124 -3 124 Z" fill="#766b56"/>');
    if (tile < 2) {
      const top = 6 + tile * 3;
      for (let j = 11; j >= 0; j--) {
        const y = top + j * 7.3,
          r = (j + 1) * (tile ? 2.85 : 3.55);
        const path = ['M 0 ' + (y - 4)];
        for (const side of [-1, 1]) {
          if (side === 1) path.push('L 0 ' + (y + 17));
          for (let k = 0; k < 12; k++) {
            const t = side < 0 ? (k + 1) / 12 : (12 - k) / 12;
            const x = side * r * t;
            const h = y + 13 * t + (k % 2 ? 4 : -1) * (0.3 + t) + rand() * 3;
            path.push('L ' + x + ' ' + h);
          }
          if (side < 0) path.push('L ' + -r * 0.7 + ' ' + (y + 22));
        }
        parts.push(
          '<path d="' + path.join(' ') + ' Z" fill="' + ['#a6ae88', '#939d79', '#a5ac84', '#b1ba92'][j % 4] + '"/>'
        );
        for (let k = 0; k < 8; k++) {
          const x = (rand() - 0.5) * 1.5 * r,
            cy = y + 5 + Math.abs(x) * 0.28;
          parts.push('<path d="M ' + x + ' ' + cy + ' l -5 5 8 -3 Z" fill="#c2c79e"/>');
        }
      }
    } else {
      for (let i = 0; i < 65; i++) {
        const t = rand() * tau,
          r = Math.sqrt(rand()),
          x = Math.cos(t) * r * (tile === 3 ? 23 : 37),
          y = 54 + Math.sin(t) * r * 40;
        const rad = 7 + rand() * 8,
          light = (1 - r) * 0.15 + (-x - y * 0.3 + 36) / 130 + rand() * 0.16;
        const tone = light > 0.55 ? '#c0c49b' : light > 0.35 ? '#adb68b' : '#949e77';
        let path = '';
        for (let j = 0; j < 14; j++) {
          const angle = (j * tau) / 14,
            rr = rad * (j % 2 ? 0.86 : 1.04);
          path += (j ? ' L ' : 'M ') + (x + rr * Math.cos(angle)) + ' ' + (y + rr * Math.sin(angle));
        }
        parts.push('<path d="' + path + ' Z" fill="' + tone + '"/>');
      }
    }
    parts.push('</g>');
  }
  const svg = '<svg width="512" height="128" xmlns="http://www.w3.org/2000/svg">' + parts.join('') + '</svg>';
  return { bytes: await sharp(Buffer.from(svg)).png({ palette: true, colors: 72 }).toBuffer(), mask: true };
}

export async function ridge(terrain) {
  const hills = terrain.filter((m) => m.name === 'Distant hillside');
  const triangles = hills.flatMap((h) => {
    const faces = [];
    for (let i = 0; i < h.indices.length; i += 3) {
      const [a, b, c] = h.indices.slice(i, i + 3).map((j) => h.vertices[j]);
      if (Math.max(a[1], b[1], c[1]) > 0) faces.push([a, b, c]);
    }
    return faces;
  });
  function height(x, z) {
    let y = -Infinity;
    for (const [a, b, c] of triangles) {
      const det = (b[2] - c[2]) * (a[0] - c[0]) + (c[0] - b[0]) * (a[2] - c[2]);
      if (Math.abs(det) < 1e-7) continue;
      const u = ((b[2] - c[2]) * (x - c[0]) + (c[0] - b[0]) * (z - c[2])) / det;
      const w = ((c[2] - a[2]) * (x - c[0]) + (a[0] - c[0]) * (z - c[2])) / det;
      if (u >= 0 && w >= 0 && u + w <= 1) y = Math.max(y, u * a[1] + w * b[1] + (1 - u - w) * c[1]);
    }
    return y;
  }
  const g = new Surface('Village hills · skyline groves', false, name),
    rand = seeded(99282);
  const colors = ['#97a386', '#a7b69c', '#a0af8a', '#8ba18b'];
  for (const [cx, cz, spread] of [
    [-181, -191, 25],
    [-137, -202, 22],
    [-93, -185, 22],
    [-75, -204, 23],
    [-27, -216, 24],
    [8, -197, 20],
    [27, -180, 15],
    [61, -198, 22],
    [104, -211, 21],
    [135, -188, 24],
    [158, -198, 16],
    [199, -220, 22]
  ]) {
    // Let a few fingers of woodland descend the near slope between open glades.
    const pockets = Array.from({ length: 5 }, (_, i) => ({
      x: cx + (rand() - 0.5) * spread * 1.48,
      z: cz + (i / 4 - 0.35) * spread * 0.98,
      radius: (0.24 + 0.2 * rand()) * spread
    }));
    for (let i = 0; i < 72; i++) {
      const pocket = pockets[i % pockets.length],
        a = rand() * tau,
        r = Math.sqrt(rand());
      const x = pocket.x + Math.cos(a) * pocket.radius * r,
        z = pocket.z + Math.sin(a) * pocket.radius * r;
      const y = height(x, z);
      if (y < 2) continue;
      const h = (2.9 + rand() * 4.7) * (1 - 0.2 * r),
        w = h * (0.36 + rand() * 0.17);
      const tile = Math.floor(rand() * (i % 5 === 0 ? 4 : 2)),
        phase = rand() * tau;
      const base = paint(colors[Math.floor(rand() * colors.length)], 0.8 + 0.19 * rand());
      for (let side = 0; side < 2; side++) {
        const t = phase + (side * Math.PI) / 2,
          dx = Math.cos(t) * w,
          dz = Math.sin(t) * w;
        const ids = [
          [-1, 0],
          [1, 0],
          [1, 1],
          [-1, 1]
        ].map(([s, j]) =>
          g.point(v(x + s * dx, y - 0.11 + j * h, z + s * dz), base.clone().multiplyScalar(j ? 1.08 : 0.8), [
            (tile + (s < 0 ? 0.009 : 0.991)) / 4,
            j ? 0.008 : 0.994
          ])
        );
        g.indices.push(ids[0], ids[1], ids[2], ids[2], ids[3], ids[0]);
      }
    }
  }
  return { surface: g, texture: await atlas() };
}
