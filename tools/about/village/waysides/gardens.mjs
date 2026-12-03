import { Surface, board, leaf, paint, pole, seeded, tau, tube, v } from './mesh.mjs';

function cottageFrame(plot, ground) {
  const [cx, cz] = plot.center,
    out = v(plot.bend[0] - cx, 0, plot.bend[1] - cz).normalize();
  const y = ground(cx, cz);
  return (x, h, z) => v(cx + out.z * x + out.x * z, y + h, cz - out.x * x + out.z * z);
}

function herb(mesh, p, size, kind, rand) {
  const palette = {
    sage: ['#688b57', '#91ad73', '#819d67'],
    thyme: ['#677a39', '#99a94a', '#799047'],
    lettuce: ['#789842', '#9cb95a', '#6d9549'],
    cabbage: ['#5a8765', '#83ab83', '#70997e'],
    carrots: ['#709140', '#85a748', '#63873c']
  }[kind];
  const leafy = kind === 'lettuce' || kind === 'cabbage';
  for (let i = 0; i < (leafy ? 16 : 10); i++) {
    const a = i * 2.4 + rand() * 0.3,
      dx = Math.cos(a),
      dz = Math.sin(a);
    const rad = size * (leafy ? 0.29 + (0.7 * i) / 16 : 0.34 + rand() * 0.62);
    const end = p
      .clone()
      .add(v(dx * rad, size * (leafy ? 0.32 + 0.38 * (1 - i / 16) : 0.7 + rand() * 0.57), dz * rad));
    const color = palette[i % palette.length];
    if (leafy) {
      leaf(mesh, p, end, size * (0.22 + 0.11 * rand()), color, 0.58);
    } else {
      const start = p.clone().add(v(dx * 0.025, 0, dz * 0.025));
      pole(mesh, start, end, size * 0.016, '#778448', 4);
      for (let j = 1; j <= 3; j++) {
        const node = start.clone().lerp(end, j * 0.24);
        const spread =
          size * (kind === 'sage' ? 0.51 - 0.065 * j : kind === 'thyme' ? 0.38 - 0.044 * j : 0.29 - 0.048 * j);
        for (const s of [-1, 1]) {
          const tip = node
            .clone()
            .add(v(dx * spread * 0.35 - dz * s * spread, spread * 0.68, dz * spread * 0.35 + dx * s * spread));
          leaf(mesh, node, tip, spread * (kind === 'carrots' ? 0.13 : 0.42), color, 0.32);
        }
      }
      if (kind === 'sage') {
        leaf(
          mesh,
          start.clone().lerp(end, 0.78),
          end.clone().add(v(dx * size * 0.22, 0.045, dz * size * 0.22)),
          size * 0.12,
          color,
          0.36
        );
      }
    }
  }
}

function bed(mesh, f, x, z, w, d, kind) {
  const y = 0.34;
  board(mesh, f, x, y * 0.55, z, w - 0.1, y * 0.75, d - 0.1, '#66503a');
  if (kind === 'timber') {
    for (const s of [-1, 1]) {
      for (const h of [0.13, 0.32]) {
        board(mesh, f, x, h, z + (s * d) / 2, w + 0.08, 0.178, 0.09, h > 0.2 ? '#aa8557' : '#947047');
        board(mesh, f, x + (s * w) / 2, h, z, 0.09, 0.178, d - 0.02, '#9e7951');
      }
      for (const t of [-1, 1])
        board(mesh, f, x + s * (w / 2 - 0.06), 0.25, z + t * (d / 2 - 0.06), 0.12, 0.5, 0.12, '#7d5e41');
    }
  } else {
    // Narrow courses with staggered joints and a slight variation in the coping.
    for (const s of [-1, 1]) {
      for (const [cx, cz, l, alongX] of [
        [x, z + (s * d) / 2, w, true],
        [x + (s * w) / 2, z, d, false]
      ]) {
        const count = Math.ceil(l / 0.38),
          span = l / count;
        for (let k = 0; k < count; k++) {
          const off = (k + 0.5) * span - l / 2;
          const colors = kind === 'brick' ? ['#b07859', '#c88d69', '#b88361'] : ['#a39879', '#b1a587', '#a79b80'];
          board(
            mesh,
            f,
            cx + (alongX ? off : 0),
            0.18,
            cz + (alongX ? 0 : off),
            alongX ? span - 0.012 : 0.14,
            0.37,
            alongX ? 0.14 : span - 0.012,
            colors[k % 3]
          );
        }
      }
    }
  }
  return y * (0.55 + 0.75 / 2) - 0.006;
}

function firewood(solid, f, rand) {
  // Split faces, a continuous bark edge, and offset growth rings on each exposed end.
  const wood = ['#cd9e65', '#d6ae77', '#bd8e5a', '#d4a570'];
  for (let r = 0; r < 4; r++)
    for (let j = 0; j < 6 - r; j++) {
      const x = -2.25 + (j - (5 - r) / 2) * 0.29,
        z = 3.1 + rand() * 0.18,
        y = 0.34 + r * 0.25;
      const a = f(x, y, z - 0.63),
        b = f(x + 0.035 * rand(), y + 0.03 * rand(), z + 0.55);
      tube(
        solid,
        a,
        b,
        [
          [0, 0.158],
          [0.96, 0.159],
          [1, 0.151]
        ],
        '#66503c',
        8,
        j * 0.34,
        0.87
      );
      const out = b.clone().sub(a).normalize(),
        cap = b.clone().addScaledVector(out, 0.008);
      tube(
        solid,
        b,
        cap,
        [
          [0, 0.138],
          [1, 0.138]
        ],
        wood[(j + r) % 4],
        7,
        j * 0.34,
        0.83
      );
      for (const radius of [0.089, 0.052]) {
        const next = cap.clone().addScaledVector(out, 0.002);
        tube(
          solid,
          cap,
          next,
          [
            [0, radius],
            [1, radius]
          ],
          radius > 0.06 ? '#b58a5d' : '#c89b69',
          7,
          j * 0.34,
          0.8
        );
        cap.copy(next);
      }
      const split = f(x - 0.065, y + 0.028, z + 0.575);
      pole(solid, split, split.clone().add(v(0.037, -0.04, 0.001)), 0.008, '#816445', 4);
    }
  for (const x of [-3.16, -1.36])
    for (const z of [2.53, 3.99]) board(solid, f, x, 0.78, z, 0.12, 1.55, 0.12, '#735b42');
  for (let i = 0; i < 7; i++) {
    const z = 2.41 + i * 0.275;
    board(solid, f, -2.26, 1.7 - i * 0.031, z, 2.18, 0.1, 0.29, i % 2 ? '#737f72' : '#859084');
  }
}

function peaTrellis(solid, green, f) {
  for (const z of [2.98, 4.03]) {
    pole(solid, f(1.8, 0.35, z), f(2.35, 1.7, z), 0.034, '#987d50');
    pole(solid, f(2.86, 0.35, z), f(2.35, 1.7, z), 0.034, '#a58a5d');
  }
  pole(solid, f(2.35, 1.69, 2.84), f(2.35, 1.69, 4.15), 0.045, '#8b704b');
  for (let i = 0; i < 4; i++) {
    const z = 3 + i * 0.32;
    pole(green, f(1.91, 0.39, z), f(2.35, 1.67, z), 0.009, '#b7a57b', 4);
    let stem = f(1.9, 0.38, z);
    for (let j = 1; j < 8; j++) {
      const next = f(
        1.9 + 0.052 * j + 0.036 * Math.sin(j * 2 + i),
        0.37 + j * 0.16,
        z + 0.038 * Math.cos(j * 1.5)
      );
      pole(green, stem, next, 0.012, '#74894b', 4);
      const side = j % 2 ? 1 : -1;
      leaf(green, next, next.clone().add(v(0.17 * side, 0.08, 0.13)), 0.08, '#83a15a');
      if (j === 5)
        tube(
          green,
          next,
          next.clone().add(v(0.035, -0.16, 0.025)),
          [
            [0, 0.011],
            [0.3, 0.025],
            [0.8, 0.025],
            [1, 0.006]
          ],
          '#9bac5a',
          5
        );
      stem = next;
    }
  }
}

export function cottageGardens(plots, ground) {
  const result = [];
  for (const plot of plots.filter((p) => ['willow', 'hearth', 'rowan'].includes(p.id))) {
    const f = cottageFrame(plot, ground),
      rand = seeded(plot.id.charCodeAt(0) * 459);
    const solid = new Surface(plot.id + ' · garden joinery', true),
      green = new Surface(plot.id + ' · planting');
    if (plot.id === 'willow') {
      for (const side of [-1, 1]) {
        const x = side * 2.28,
          z = 3.55,
          y = bed(solid, f, x, z, 1.42, 1.81, 'brick');
        for (let row = 0; row < 3; row++)
          for (let col = 0; col < 3; col++) {
            const p = f(x + (col - 1) * 0.4, y, z + (row - 1) * 0.5);
            herb(green, p, 0.31 + rand() * 0.09, row === 1 ? 'thyme' : 'sage', rand);
          }
      }
    } else if (plot.id === 'hearth') {
      firewood(solid, f, rand);
      const pot = f(2.14, 0.025, 3.12);
      tube(
        solid,
        pot,
        pot.clone().add(v(0, 0.46, 0)),
        [
          [0, 0.18],
          [0.89, 0.27],
          [0.9, 0.3],
          [1, 0.3]
        ],
        '#ae7659',
        10
      );
      herb(green, pot.clone().add(v(0, 0.45, 0)), 0.3, 'sage', rand);
    } else {
      for (const side of [-1, 1]) {
        const x = side * 2.37,
          z = 3.94,
          y = bed(solid, f, x, z, 1.54, 2.12, 'timber');
        for (let row = 0; row < 4; row++)
          for (let col = 0; col < 2; col++) {
            const px = x + (col - 0.5) * 0.57,
              pz = z + (row - 1.5) * 0.45;
            herb(
              green,
              f(px, y, pz),
              side > 0 ? 0.18 : 0.3,
              side > 0 ? 'carrots' : row % 2 ? 'cabbage' : 'lettuce',
              rand
            );
          }
      }
      peaTrellis(solid, green, f);
    }
    result.push(solid, green);
  }
  return result;
}

export function simmerWall(layout, ground) {
  // The office's closed rear wall spans its 14-unit frontage. The street face is
  // 6.215 units behind its anchor and the finished roof edge is 8.55 above it.
  const stop = layout.stops.find((s) => s.id === 'office'),
    n = v(-Math.sin(stop.yaw), 0, -Math.cos(stop.yaw));
  const origin = v(...stop.position).addScaledVector(n, 6.215),
    axis = v(n.z, 0, -n.x);
  const f = (x, y, z) =>
    origin
      .clone()
      .addScaledVector(axis, x)
      .add(v(0, y, 0))
      .addScaledVector(n, z);
  const solid = new Surface('Simmer Street · eaves and herb bed', true);
  const green = new Surface('Simmer Street · climbing vine and herbs'),
    rand = seeded(43407);
  board(solid, f, 0, 8.58, 0.13, 14.19, 0.17, 0.32, '#6d5947');
  board(solid, f, 0, 8.7, 0.16, 14.27, 0.12, 0.42, '#ae8d67');
  for (let i = 0; i < 12; i++) board(solid, f, -6.56 + i * 1.18, 8.42, 0.13, 0.14, 0.23, 0.32, '#947656');
  const left = f(-7.1, 8.55, 0.36),
    right = f(7.1, 8.49, 0.36);
  // Open half-round zinc trough with a folded rim on its outer lip.
  const cross = (p) =>
    Array.from({ length: 9 }, (_, i) =>
      p
        .clone()
        .addScaledVector(n, 0.131 * Math.cos((i * Math.PI) / 8))
        .add(v(0, -0.132 * Math.sin((i * Math.PI) / 8), 0))
    );
  const a = cross(left),
    b = cross(right);
  for (let i = 1; i < a.length; i++)
    solid.face([a[i - 1], b[i - 1], b[i], a[i]], paint(i < 4 ? '#759085' : '#556e65'));
  pole(solid, a[0], b[0], 0.021, '#a2afa0');
  for (let j = 0; j < 11; j++) board(solid, f, -6.73 + j * 1.31, 8.39, 0.36, 0.052, 0.07, 0.26, '#495f57');
  const pipe = [
    [6.52, 8.42, 0.36],
    [6.52, 8.16, 0.36],
    [6.36, 7.96, 0.15],
    [6.36, 0.66, 0.15],
    [6.36, 0.47, 0.33],
    [6.36, 0.44, 0.49]
  ];
  for (let i = 1; i < pipe.length; i++) pole(solid, f(...pipe[i - 1]), f(...pipe[i]), 0.079, '#779284', 10);
  for (const y of [1.45, 3.75, 6.2, 7.94])
    tube(
      solid,
      f(6.36, y - 0.042, 0.15),
      f(6.36, y + 0.042, 0.15),
      [
        [0, 0.089],
        [0.1, 0.096],
        [1, 0.096]
      ],
      '#536b62',
      10
    );
  const base = ground(origin.x, origin.z) - origin.y,
    bf = (x, y, z) => f(x, y + base, z);
  const soil = bed(solid, bf, 0.05, 0.71, 10.45, 1.05, 'stone');
  for (let i = 0; i < 23; i++) {
    const x = -4.9 + i * 0.447,
      z = 0.73 + 0.1 * Math.sin(i * 4);
    herb(green, bf(x, soil, z), 0.27 + 0.08 * rand(), i % 4 ? 'thyme' : 'sage', rand);
  }
  // Espalier wires are held clear of the plaster on small dark anchor buttons.
  for (const y of [1.1, 2.06, 3.02, 3.98, 4.94, 5.9]) {
    pole(solid, f(-5.25, y, 0.1), f(0.82, y, 0.1), 0.015, '#716c55', 5);
    for (const x of [-5.25, 0.82]) pole(solid, f(x, y, 0.025), f(x, y, 0.13), 0.044, '#645844');
  }
  const vine = (x, y, z) => f(x, y + base, z);
  for (let k = 0; k < 4; k++) {
    let prev = vine(-2.35, 0.36, 0.25);
    const turns = 12 - k,
      lean = [-0.225, -0.12, 0.125, 0.222][k];
    for (let j = 1; j <= turns; j++) {
      const x = -2.35 + lean * j + 0.13 * Math.sin(j * 1.37 + k);
      const y = 0.38 + j * (k === 1 ? 0.55 : 0.47);
      const p = vine(x, y, 0.19 + 0.035 * Math.sin(j + k));
      tube(
        green,
        prev,
        p,
        [
          [0, 0.062 - j * 0.0028],
          [1, 0.058 - j * 0.0028]
        ],
        '#765e40',
        6
      );
      for (const s of [-1, 1]) {
        if (rand() < 0.17) continue;
        const length = 0.38 + rand() * 0.55,
          end = vine(x + s * length, y + 0.15 + rand() * 0.3, 0.23);
        pole(green, p, end, 0.018, '#807445', 5);
        for (let l = 0; l < 5; l++) {
          const bud = p.clone().lerp(end, 0.17 + l * 0.17),
            off = 0.12 + 0.08 * rand();
          const tip = bud
            .clone()
            .addScaledVector(axis, (l % 2 ? 1 : -1) * off)
            .addScaledVector(n, 0.07 + rand() * 0.095);
          tip.y += l % 2 ? 0.17 : -0.19;
          leaf(
            green,
            bud,
            tip,
            off * 0.65,
            ['#6b884a', '#89a052', '#799548', '#9c9f50'][Math.floor(rand() * 4)],
            0.52
          );
        }
      }
      prev = p;
    }
  }
  return [solid, green];
}
