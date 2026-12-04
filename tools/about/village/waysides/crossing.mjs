import { MathUtils, Vector2 } from 'three';
import { Surface, board, paint, pole, seeded, v } from './mesh.mjs';
import { crossingShadow } from './crossing-shadow.mjs';
import { paveApproaches } from './crossing-paving.mjs';

const start = 7.15,
  end = 17.75,
  halfWidth = 1.18;
const dx = Math.cos(0.32),
  dz = -Math.sin(0.32);
const origin = [49.6, -29.7];
const landingHeight = 0.83;
const joinPoint = (u, s) => [origin[0] + dx * u - dz * s, origin[1] + dz * u + dx * s];
const lift = (u) =>
  landingHeight + 0.44 * Math.sin(Math.PI * MathUtils.clamp((u - start) / (end - start), 0, 1)) ** 2;

// Intersect each side of the new approach with the existing, curving road edge.
function roadEdge(route, width) {
  const line = route.map(([x, , z]) => new Vector2(x, z));
  const spans = line.slice(1).map((b, i) => ({ a: line[i], delta: b.clone().sub(line[i]) }));
  function inside(u, s) {
    const p = new Vector2(...joinPoint(u, s));
    return spans.some(({ a, delta }) => {
      const t = MathUtils.clamp(p.clone().sub(a).dot(delta) / delta.lengthSq(), 0, 1);
      return p.distanceToSquared(a.clone().addScaledVector(delta, t)) < (width / 2) ** 2;
    });
  }
  return (s) => {
    let left = 0,
      right = start;
    for (let i = 0; i < 14; i++) {
      const mid = (left + right) / 2;
      if (inside(mid, s)) left = mid;
      else right = mid;
    }
    return left - 0.065;
  };
}

// A sawn rectangular timber between two points of a side elevation.
function beam(surface, frame, u0, h0, u1, h1, s, depth, width, color) {
  const length = Math.hypot(u1 - u0, h1 - h0);
  const along = (u1 - u0) / length,
    rise = (h1 - h0) / length;
  const local = (u, h, w) => frame(u0 + along * u - rise * h, h0 + rise * u + along * h, s + w);
  board(surface, local, length / 2, 0, 0, length, depth, width, color);
}

function deckAndRails(frame) {
  const wood = new Surface('Bluebell footbridge · planks and timber frame', true);
  const detail = new Surface('Bluebell footbridge · pegs and grain');
  const d = (u, h, s) => frame(u, lift(u) + h, s);
  const rand = seeded(28640);
  const shades = ['#b18b65', '#bb936d', '#a88060', '#c29a74', '#b58a63'];
  const count = 35,
    pitch = (end - start) / count;
  for (let i = 0; i < count; i++) {
    const u = start + (i + 0.5) * pitch;
    board(wood, d, u, -0.064, 0, pitch - 0.009, 0.128, 2.66, shades[Math.floor(rand() * shades.length)]);
    // Narrow tapered streaks follow the grain across each deck board.
    for (let k = 0; k < 3; k++) {
      const x = u + (rand() - 0.5) * 0.19,
        s = -1.12 + rand() * 1.75,
        len = 0.23 + rand() * 0.5;
      detail.face(
        [d(x, 0.003, s), d(x + 0.005, 0.003, s + len), d(x + 0.013, 0.003, s + len * 0.56)],
        paint('#a47d58')
      );
    }
    if (i % 2 === 0)
      for (const s of [-1.06, 1.06]) pole(detail, d(u, 0.001, s), d(u, 0.006, s), 0.017, '#665343', 8);
  }
  for (const side of [-1, 1]) {
    const s = side * 1.24;
    for (let i = 0; i < 6; i++) {
      const a = start + 0.09 + (i * (end - start - 0.18)) / 6,
        b = start + 0.09 + ((i + 1) * (end - start - 0.18)) / 6;
      board(wood, d, a, 0.4, s, 0.15, 1.27, 0.15, '#816046');
      board(wood, d, a, 1.053, s, 0.19, 0.075, 0.19, '#aa8560');
      for (const [h, depth, width, color] of [
        [-0.21, 0.26, 0.17, '#73553e'],
        [0.97, 0.13, 0.145, '#ae8964'],
        [0.52, 0.085, 0.09, '#947356']
      ])
        board(wood, d, (a + b) / 2, h, s, b - a + 0.006, depth, width, color);
      beam(wood, d, a + 0.07, 0.08, b - 0.07, 0.48, s, 0.067, 0.073, '#927151');
      beam(wood, d, a + 0.07, 0.48, b - 0.07, 0.08, s + 0.035 * side, 0.067, 0.07, '#a08060');
      for (const h of [0.53, 0.94])
        pole(detail, d(a, h, s - 0.083 * side), d(a, h, s - 0.092 * side), 0.025, '#554736', 8);
      if (i === 5) {
        board(wood, d, b, 0.4, s, 0.15, 1.27, 0.15, '#816046');
        board(wood, d, b, 1.053, s, 0.19, 0.075, 0.19, '#aa8560');
      }
    }
    for (const u of [start + 0.25, start + 2.4, end - 2.4, end - 0.25]) {
      const top = lift(u) - 0.15;
      board(wood, frame, u, (top - 0.12) / 2, s, 0.21, top + 0.12, 0.21, '#765a43');
    }
  }
  return [wood, detail];
}

function benchAt(frame, height) {
  const bench = new Surface('Bluebell lookout · slatted picnic bench', true);
  const pegs = new Surface('Bluebell lookout · iron fixings');
  // Across the seat is local X. The sitter faces upstream, toward Bluebell cottage.
  const angle = 0.63,
    c = Math.cos(angle),
    sn = Math.sin(angle);
  const local = (x, h, z) => frame(21.55 - sn * x - c * z, height + h, 0.02 + c * x - sn * z);
  const timber = ['#ad7950', '#bb8960', '#b28259'];
  for (const side of [-1, 1]) {
    const x = side * 0.84;
    for (const z of [-0.23, 0.23]) board(bench, local, x, 0.22, z, 0.14, 0.48, 0.14, '#705540');
    board(bench, local, x, 0.41, 0, 0.15, 0.12, 0.68, '#806046');
    board(bench, local, x, 0.69, -0.26, 0.12, 0.93, 0.11, '#775943');
    board(bench, local, x, 0.59, 0.19, 0.09, 0.33, 0.1, '#856348');
    board(bench, local, x, 0.755, 0.004, 0.13, 0.07, 0.64, '#b08b60');
  }
  board(bench, local, 0, 0.22, -0.21, 1.74, 0.11, 0.1, '#84664b');
  for (let i = 0; i < 4; i++) board(bench, local, 0, 0.485, -0.225 + i * 0.15, 2.26, 0.068, 0.134, timber[i % 3]);
  const back = (x, h, z) => local(x, h, z - 0.12 * (h - 0.56));
  for (let i = 0; i < 3; i++) {
    const h = 0.685 + i * 0.174;
    board(bench, back, 0, h, -0.27, 2.26, 0.148, 0.065, timber[(i + 1) % 3]);
    for (const x of [-0.84, 0.84]) pole(pegs, back(x, h, -0.236), back(x, h, -0.222), 0.019, '#5e5140', 8);
  }
  return [bench, pegs];
}

export async function bluebellCrossing(layout, routes, ground, sunDirection) {
  const frame = (u, h, s) => {
    const [x, z] = joinPoint(u, s);
    return v(x, ground(x, z) + h, z);
  };
  const edge = roadEdge(routes[layout.stops.findIndex((stop) => stop.id === 'office')], layout.walk.path_width);
  // Evaluate the line once per slice across the approach, including its small
  // overlap under the original road lip.
  const samples = Array.from({ length: 33 }, (_, i) => edge(-halfWidth + (2 * halfWidth * i) / 32));
  const entry = (s) => {
    const a = MathUtils.clamp(((s + halfWidth) * 16) / halfWidth, 0, 32);
    return MathUtils.lerp(samples[Math.floor(a)], samples[Math.min(32, Math.floor(a) + 1)], a % 1);
  };
  const nearHeight = (u, s) => {
    const distance = u - entry(s);
    return (
      0.168 +
      0.21 * MathUtils.smoothstep(distance, 0, 0.36) +
      (landingHeight - 0.378) * MathUtils.smoothstep(distance, 0.01, 1.65)
    );
  };
  const seatLevel = landingHeight,
    farEnd = 22.45;
  const near = {
    sampleOffset: 6.3,
    height: nearHeight,
    bounds: [(p) => p.u - entry(p.s), (p) => start - p.u, (p) => halfWidth - Math.abs(p.s)]
  };
  const far = {
    sampleOffset: 18.4,
    height: () => seatLevel,
    bounds: [
      (p) => p.u - end,
      (p) => farEnd - p.u,
      (p) => halfWidth - Math.abs(p.s),
      (p) => farEnd + 0.89 - p.u - Math.abs(p.s)
    ]
  };
  const paving = new Surface('Bluebell crossing · village limestone paving', true);
  await paveApproaches(layout.shared_lighting.environment, ground, paving, frame, [near, far]);
  const masonry = new Surface('Bluebell crossing · masonry abutments', true);
  // Solid coursed faces give the raised pavement a finished edge from the river.
  function retainingFace(a, b, height) {
    const count = Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 0.79);
    const at = (t, y) => {
      const u = MathUtils.lerp(a[0], b[0], t),
        s = MathUtils.lerp(a[1], b[1], t);
      return frame(u, height(u, s) * y - 0.043, s);
    };
    for (let row = 0; row < 2; row++)
      for (let i = 0; i < count + (row % 2); i++) {
        const lo = Math.max(0, (i - row * 0.5) / count),
          hi = Math.min(1, (i + 1 - row * 0.5) / count);
        if (hi <= lo) continue;
        masonry.face(
          [at(lo, row * 0.5), at(lo, (row + 1) * 0.5), at(hi, (row + 1) * 0.5), at(hi, row * 0.5)],
          paint(['#918b7d', '#a7a193', '#9d9789', '#b0a99b'][(i + row) % 4])
        );
      }
  }
  for (const s of [-halfWidth, halfWidth]) retainingFace([entry(s), s], [start, s], nearHeight);
  const corners = [
    [end, -halfWidth],
    [farEnd - 0.29, -halfWidth],
    [farEnd, -0.89],
    [farEnd, 0.89],
    [farEnd - 0.29, halfWidth],
    [end, halfWidth]
  ];
  for (let i = 0; i < corners.length; i++)
    retainingFace(corners[i], corners[(i + 1) % corners.length], far.height);
  retainingFace([start, -halfWidth], [start, halfWidth], nearHeight);
  const [bridge, grain] = deckAndRails(frame),
    [bench, pegs] = benchAt(frame, seatLevel);
  const shadow = await crossingShadow([bridge, bench], paving, ground, sunDirection);
  return {
    surfaces: [paving, masonry, bridge, grain, bench, pegs, shadow.surface],
    textures: { [shadow.surface.texture]: shadow.texture }
  };
}
