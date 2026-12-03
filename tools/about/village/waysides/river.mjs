import sharp from 'sharp';
import { CatmullRomCurve3, MathUtils } from 'three';
import { Surface, leaf, paint, pole, seeded, tau, tube, v } from './mesh.mjs';

const smooth = (t) => MathUtils.smoothstep(t, 0, 1);
const lobe = (z, c, w) => Math.exp(-(((z - c) / w) ** 2));
const gravelName = 'Wayside gravel wash',
  waterName = 'Wayside current strokes';
async function swatches() {
  const rand = seeded(1327),
    size = 192;
  const gravel = Buffer.alloc(size * size * 3),
    water = Buffer.alloc(size * size * 3, 253);
  function dot(buf, x, y, rgb) {
    const offset = 3 * (((y + size) % size) * size + ((x + size) % size));
    for (let i = 0; i < 3; i++) buf[offset + i] = Math.min(255, rgb[i]);
  }
  for (let y = 0; y < size; y++)
    for (let x = 0; x < size; x++) {
      const q =
        243 +
        4 * Math.sin(((x * tau) / size) * 3 + Math.cos(((y * tau) / size) * 2)) +
        4 * Math.cos(((y * tau) / size) * 4) +
        rand() * 4;
      dot(gravel, x, y, [q, q, q]);
    }
  for (let i = 0; i < 1550; i++) {
    const x = Math.floor(rand() * size),
      y = Math.floor(rand() * size),
      w = 1 + Math.floor(rand() ** 2 * 5),
      tone = 202 + rand() * 36;
    for (let j = 0; j < w; j++) {
      dot(gravel, x + j, y, [tone, tone + 1, tone + 3]);
      if (w > 2) dot(gravel, x + j, y - 1, [245, 243, 237]);
    }
  }
  for (let i = 0; i < 108; i++) {
    const x = Math.floor(rand() * size),
      y = Math.floor(rand() * size),
      len = 3 + Math.floor(rand() ** 2 * 18);
    for (let j = 0; j < len; j++)
      dot(water, x + j, y + Math.round(Math.sin((j / len) * Math.PI) * 1.6), [232, 242, 244]);
  }
  const encode = (buf) =>
    sharp(buf, { raw: { width: size, height: size, channels: 3 } })
      .png({ palette: true, colors: 48 })
      .toBuffer();
  return { [gravelName]: { bytes: await encode(gravel) }, [waterName]: { bytes: await encode(water) } };
}

export async function riverReaches(layout, ground) {
  const bank = new Surface('River · meadow banks and shingle bars', true, gravelName);
  const water = new Surface('River · pools and shallows', false, waterName);
  const rock = new Surface('River · outcrops and cobbles', true),
    plants = new Surface('River · wet meadow planting');
  const wakes = new Surface('River · currents around outcrops');
  const rand = seeded(31848),
    curve = new CatmullRomCurve3(layout.river.map((p) => v(...p)));
  const spine = curve.getPoints(440);
  function section(p, dir, cap) {
    const side = v(dir.z, 0, -dir.x).normalize(),
      z = p.z;
    const fade = z > -40 ? smooth((z + 21) / 4.8) : smooth((-64 - z) / 5.0);
    const gravel = Math.max(lobe(z, 64, 9), lobe(z, 18, 8), lobe(z, -84, 7), lobe(z, -116, 9), lobe(z, -149, 5));
    const pool = Math.max(lobe(z, 47, 9), lobe(z, -4, 11), lobe(z, -102, 7), lobe(z, -139, 6));
    function edge(sign) {
      const bar = gravel * (0.62 + 0.38 * sign * Math.tanh(2.2 * Math.sin(z * 0.088 + 0.65)));
      return (
        (2.39 +
          fade *
            (0.32 * pool -
              0.97 * bar +
              0.2 * Math.sin(z * 0.35 + sign * 1.8) +
              0.09 * Math.cos(z * 0.89 + sign))) *
        cap
      );
    }
    function pt(r, dy) {
      const x = p.x + side.x * r,
        pz = z + side.z * r;
      return v(x, ground(x, pz) + dy, pz);
    }
    return { p, side, cap, fade, gravel, pool, edge, pt };
  }
  const sections = spine.map((p, i) =>
    section(p, spine[Math.min(i + 1, 440)].clone().sub(spine[Math.max(i - 1, 0)]), 1)
  );
  // Round off the two ends past the original ribbon beneath the reed bed and spring.
  for (const end of [0, 1]) {
    const i = end ? 440 : 0,
      dir = spine[end ? 440 : 1]
        .clone()
        .sub(spine[end ? 439 : 0])
        .normalize();
    const extra = Array.from({ length: 12 }, (_, j) => {
      const a = ((j + 1) / 12) * (Math.PI / 2 - 0.006);
      return section(spine[i].clone().addScaledVector(dir, (end ? 1 : -1) * 3.4 * Math.sin(a)), dir, Math.cos(a));
    });
    if (end) sections.push(...extra);
    else sections.unshift(...extra.reverse());
  }
  let before = null,
    lastCenter = null,
    distance = 0;
  for (const s of sections) {
    const { p, fade, gravel, pool, cap, edge, pt } = s;
    if (lastCenter) distance += p.distanceTo(lastCenter);
    lastCenter = p;
    if (p.z < -21 && p.z > -64) {
      before = null;
      continue;
    }
    const rows = [];
    for (const sign of [1, -1]) {
      const lip = edge(sign),
        outer = cap * (3.54 + fade * (0.28 + 0.36 * Math.sin(p.z * 0.31 + sign) ** 2 + 0.24 * gravel));
      const sink = (1 - fade) * 0.33;
      const green = paint('#82914e').lerp(paint('#ab9f79'), gravel * 0.77);
      const mid = paint('#92976e').lerp(paint('#c1b197'), gravel * 0.92);
      const gap = outer - lip;
      const profile = [
        [lip - cap * 0.3, 0.164, paint('#819e8a')],
        [lip, 0.222, paint('#96a18b')],
        [lip + 0.16 * gap, 0.266, mid],
        [lip + 0.45 * gap, 0.314, mid],
        [lip + 0.82 * gap, 0.266, green],
        [outer, 0.214, green],
        [outer + cap * (0.44 + 0.19 * Math.sin(0.74 * p.z)), -0.045, paint('#78933f')]
      ];
      rows.push(
        profile.map(([r, h, c]) => {
          const pos = pt(sign * r, h - sink),
            shade = 0.97 + 0.04 * Math.sin(0.89 * p.z + sign * 0.5);
          return bank.point(pos, c.multiplyScalar(shade), [pos.x / 3.4, pos.z / 3.4]);
        })
      );
    }
    const left = edge(1),
      right = edge(-1),
      waterRow = [];
    for (const u of [0, 0.08, 0.21, 0.36, 0.53, 0.68, 0.81, 0.94, 1]) {
      const k = Math.sin(Math.PI * u),
        r = left - (right + left) * u;
      const pos = pt(r, 0.163 + 0.052 * fade);
      const c = paint('#86ad9c')
        .lerp(paint('#409ba6'), Math.pow(k, 0.62))
        .lerp(paint('#397e94'), pool * k * 0.85)
        .lerp(paint('#499fb1'), 1 - fade);
      waterRow.push(water.point(pos, c, [distance / 5.3, r / 2.8]));
    }
    if (before) {
      bank.join(before[0], rows[0], false);
      bank.join(before[1], rows[1], false);
      water.join(before[2], waterRow, false);
    }
    before = [...rows, waterRow];
  }

  function cobble(pos, r, color, phase) {
    const a = pos.clone().add(v(0, -0.12 * r, 0)),
      b = pos.clone().add(v(0.12 * r, r * 0.62, 0.06 * r));
    // Shallow, skewed caps read as flattened water-worn stone at walking height.
    const rings = [];
    const ratios = Array.from({ length: 7 }, () => 0.83 + rand() * 0.22);
    for (const [t, scale, lum] of [
      [0, 0.78, 0.58],
      [0.27, 1, 0.8],
      [0.8, 0.83, 0.96],
      [1, 0.47, 1.1]
    ]) {
      const center = a.clone().lerp(b, t);
      rings.push(
        ratios.map((rr, i) => {
          const ang = phase + (tau * i) / 7,
            dx = Math.cos(ang),
            dz = Math.sin(ang);
          const p = center.clone().add(v(dx * r * rr * scale, r * 0.085 * dx, dz * r * rr * scale * 0.77));
          return rock.point(p, paint(color, lum * (1 - 0.12 * dx + 0.05 * dz)));
        })
      );
    }
    for (let i = 1; i < 4; i++) rock.join(rings[i - 1], rings[i]);
    for (let i = 1; i < 6; i++) rock.indices.push(rings[3][0], rings[3][i], rings[3][i + 1]);
  }
  function wake(pos, r) {
    for (let j = 0; j < 2; j++) {
      let prev;
      const phase = rand() + j * 2.91;
      for (let k = 0; k <= 10; k++) {
        const t = k / 10,
          a = phase + t * 1.92,
          width = 0.004 + 0.032 * Math.sin(t * Math.PI);
        const row = [0, 1].map((n) => {
          const d = r * (1.07 + j * 0.28) + n * width,
            x = pos.x + Math.cos(a) * d,
            z = pos.z + Math.sin(a) * d * 0.8;
          return wakes.point(v(x, ground(x, z) + 0.232, z), paint(j ? '#7eb0b0' : '#a4c4bb'));
        });
        if (prev) wakes.join(prev, row, false);
        prev = row;
      }
    }
  }
  for (const z of [77, 63, 59, 27, 18, 12, -8, -78, -86, -108, -116, -127, -147, -153]) {
    const s = sections.reduce((a, b) => (Math.abs(a.p.z - z) < Math.abs(b.p.z - z) ? a : b));
    const sign = Math.sin(z * 0.088 + 0.65) > 0 ? 1 : -1;
    for (let i = 0; i < 24; i++) {
      const j = Math.max(0, Math.min(sections.length - 1, sections.indexOf(s) + Math.floor((rand() - 0.5) * 10))),
        row = sections[j];
      const r = i < 3 ? 0.29 + rand() * 0.45 : 0.045 + rand() ** 2 * 0.22;
      const d = row.edge(sign) + (i < 3 ? -0.32 - rand() * 0.36 : 0.2 + rand() * 0.92);
      const pos = row.pt(sign * d, i < 3 ? 0.184 : 0.269);
      cobble(pos, r, ['#919b91', '#8d918d', '#aaab93', '#a0a995'][i % 4], rand() * tau);
      if (i < 3) wake(pos, r);
    }
  }
  for (const z of [80, 71, 53, 39, 32, 4, -15, -72, -95, -125, -133, -143, -154]) {
    const center = sections.findIndex((s) => s.p.z <= z),
      sign = rand() < 0.5 ? 1 : -1;
    for (let j = 0; j < 18; j++) {
      const s = sections[Math.max(0, Math.min(sections.length - 1, center + Math.floor((rand() - 0.5) * 10)))];
      const pos = s.pt(sign * (s.edge(sign) + 0.23 + rand() * 0.91), 0.245);
      const scale = 0.48 + rand() * 0.67;
      for (let k = 0; k < 7; k++) {
        const a = rand() * tau,
          h = scale * (0.39 + rand() * 0.56);
        leaf(
          plants,
          pos,
          pos.clone().add(v(Math.cos(a) * h * 0.51, h, Math.sin(a) * h * 0.51)),
          h * 0.054,
          k % 2 ? '#90a658' : '#748e47'
        );
      }
      if (j % 5 === 0) {
        const top = pos.clone().add(v(0.1, scale * 1.04, -0.035));
        pole(plants, pos, top, 0.009, '#8c9a55', 5);
        tube(
          plants,
          pos.clone().lerp(top, 0.76),
          top,
          [
            [0, 0.022],
            [0.2, 0.04],
            [0.86, 0.035],
            [1, 0.014]
          ],
          '#a38154',
          6
        );
      }
    }
  }
  return { surfaces: [bank, water, rock, plants, wakes], textures: await swatches() };
}
