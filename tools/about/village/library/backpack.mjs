// Student's daypack beside the pulled-back chair. Work in metres, Z up, front toward -Y.
import {BufferGeometry, CatmullRomCurve3, Float32BufferAttribute, TubeGeometry, Vector3} from 'three';

const x = -2.085,
  y = -2.19,
  yaw = -0.39;
const c = Math.cos(yaw),
  s = Math.sin(yaw);
export function backpackContact(px, py) {
  const dx = px - x,
    dy = py - y;
  if (Math.abs(dx) > 0.3 || Math.abs(dy) > 0.25) return 1;
  const u = (dx * c + dy * s) / 0.144,
    v = (-dx * s + dy * c) / 0.079;
  return 1 - 0.4 * Math.exp(-(u * u + v * v) * 0.9);
}

export function addBackpackPrints(tile) {
  tile(
    'packCanvas',
    697,
    1828,
    410,
    210,
    `<defs><pattern id="pack-weave" width="6" height="4" patternUnits="userSpaceOnUse">
      <rect width="6" height="4" fill="#2e594e"/><path d="M0 1h2m1 2h2" stroke="#668274" opacity=".26"/>
      <path d="M2 0v2m3 0v2" stroke="#173f36" opacity=".35"/></pattern></defs>
     <rect width="410" height="210" fill="url(#pack-weave)"/>`
  );
  tile(
    'packPatch',
    521,
    1936,
    128,
    90,
    `<rect width="128" height="90" fill="#c9ad78"/><rect x="4" y="4" width="120" height="82" rx="6" fill="#e3cda2" stroke="#776045" stroke-width="3" stroke-dasharray="4 3"/>
     <g fill="none" stroke="#496455" stroke-width="4" stroke-linecap="round" stroke-linejoin="round">
       <path d="M22 44q23-7 42 5q18-12 42-5v23q-24-6-42 5q-19-11-42-5zM64 49v22"/>
       <path d="M56 37q-9-6-2-13m12 11q9-7 2-15" stroke="#aa6140"/></g>`
  );
}

// A horizontal section defines the width, depth and offset of the stuffed fabric
// at that height. The cloth leans back towards the handle and sags to one side.
const body = [
  [0, 0.13, 0.066, 0, 0],
  [0.008, 0.15, 0.081, 0, 0],
  [0.04, 0.162, 0.089, 0, -0.002],
  [0.08, 0.164, 0.091, -0.002, -0.002],
  [0.168, 0.157, 0.087, -0.006, 0.005],
  [0.247, 0.15, 0.082, -0.011, 0.013],
  [0.295, 0.142, 0.075, -0.014, 0.019],
  [0.344, 0.122, 0.064, -0.017, 0.024],
  [0.377, 0.085, 0.05, -0.02, 0.022],
  [0.393, 0.042, 0.031, -0.02, 0.02],
  [0.398, 0.012, 0.012, -0.02, 0.02]
];
const pocket = [
  [0.058, 0.091, 0.016, -0.004, -0.078],
  [0.066, 0.112, 0.025, -0.004, -0.084],
  [0.092, 0.121, 0.031, -0.002, -0.09],
  [0.151, 0.122, 0.031, 0, -0.093],
  [0.189, 0.115, 0.027, -0.003, -0.092],
  [0.21, 0.101, 0.02, -0.005, -0.087],
  [0.22, 0.08, 0.012, -0.007, -0.083]
];
const sectionPoint = ([z, w, d, cx, cy], angle) => {
  const rounded = (n) => Math.sign(n) * Math.abs(n) ** 0.62;
  return new Vector3(cx + w * rounded(Math.cos(angle)), cy + d * rounded(Math.sin(angle)), z);
};

// Small diagonal puckers above the pocket break up the broad canvas face.
function crease(point, angle) {
  const front = Math.max(0, -Math.sin(angle)),
    offset = point.x + 0.012;
  const left = Math.exp(-((offset + 0.088) ** 2) / 0.0026 - (point.z - 0.263 - 0.32 * offset) ** 2 / 0.00014);
  const right = Math.exp(-((offset - 0.097) ** 2) / 0.002 - (point.z - 0.261 + 0.37 * offset) ** 2 / 0.00019);
  point.y += front * front * (0.008 * left + 0.005 * right);
}

function panel(rows, {bottom = true, top = true, folds = false} = {}) {
  const positions = [],
    uv = [],
    indices = [],
    steps = 32,
    stride = steps + 1;
  for (const [j, row] of rows.entries())
    for (let i = 0; i <= steps; i++) {
      const angle = Math.PI / 2 + (2 * Math.PI * i) / steps;
      const p = sectionPoint(row, angle);
      if (folds) crease(p, angle);
      positions.push(...p.toArray());
      uv.push(i / steps, (row[0] - rows[0][0]) / (rows.at(-1)[0] - rows[0][0]));
      if (j && i) {
        const a = (j - 1) * stride + i - 1;
        indices.push(a, a + 1, a + stride, a + 1, a + stride + 1, a + stride);
      }
    }
  for (let i = 1; i < steps - 1; i++) {
    const end = (rows.length - 1) * stride;
    if (bottom) indices.push(0, i + 1, i);
    if (top) indices.push(end, end + i, end + i + 1);
  }
  const g = new BufferGeometry();
  g.setAttribute('position', new Float32BufferAttribute(positions, 3));
  g.setAttribute('uv', new Float32BufferAttribute(uv, 2));
  g.setIndex(indices);
  g.computeVertexNormals();
  const n = g.attributes.normal;
  for (let row = 0; row < rows.length; row++) {
    const a = row * stride,
      b = a + steps;
    const seam = new Vector3(n.getX(a) + n.getX(b), n.getY(a) + n.getY(b), n.getZ(a) + n.getZ(b)).normalize();
    n.setXYZ(a, seam.x, seam.y, seam.z);
    n.setXYZ(b, seam.x, seam.y, seam.z);
  }
  return g;
}

export function addStudyBackpack({pose, solid, box, printedSurface, print}) {
  const frame = pose(x, y, 0.0675, 0, 0, yaw);
  const binding = '#334b40',
    leather = '#855039',
    brass = '#bc955c';
  function cord(points, radius, color, closed = false) {
    const curve = new CatmullRomCurve3(points, closed);
    solid(new TubeGeometry(curve, points.length * 3, radius, 6, closed), frame, color);
  }
  // A flattened oval cross-section keeps the shoulder straps soft and broad.
  function webbing(points, width, thickness, color, axis = new Vector3(1, 0, 0)) {
    const curve = new CatmullRomCurve3(points.map((p) => new Vector3(...p)));
    const shape = new TubeGeometry(curve, 20, 1, 8, false),
      pos = shape.attributes.position;
    for (let i = 0; i <= 20; i++) {
      const center = curve.getPointAt(i / 20),
        tangent = curve.getTangentAt(i / 20);
      const depth = axis.clone().cross(tangent).normalize();
      const lateral = tangent.clone().cross(depth).normalize();
      for (let j = 0; j <= 8; j++) {
        const angle = (j * Math.PI) / 4;
        const point = center
          .clone()
          .addScaledVector(lateral, width * 0.5 * Math.cos(angle))
          .addScaledVector(depth, thickness * 0.5 * Math.sin(angle));
        pos.setXYZ(i * 9 + j, point.x, point.y, point.z);
      }
    }
    shape.computeVertexNormals();
    solid(shape, frame, color);
  }
  const fabric = [];
  for (let i = 2; i < body.length - 1; i++) {
    const a = body[i],
      b = body[i + 1],
      count = Math.ceil((b[0] - a[0]) / 0.014);
    for (let j = 0; j < count; j++) fabric.push(a.map((v, k) => v + ((b[k] - v) * j) / count));
  }
  fabric.push(body.at(-1));
  printedSurface(panel(fabric, {bottom: false, folds: true}), frame, 'packCanvas');
  const boot = body.slice(0, 3);
  solid(panel(boot, {top: false}), frame, leather);
  const bootEdge = Array.from({length: 24}, (_, i) => sectionPoint(boot.at(-1), (2 * Math.PI * i) / 24));
  cord(bootEdge, 0.002, '#a67853', true);
  printedSurface(panel(pocket), frame, 'packCanvas');
  print(frame, 0.012, -0.125, 0.127, 0.06, 0.042, 'packPatch');

  // Main zipper follows the domed crown. The outer cord is the zipper tape.
  const crown = body.slice(4);
  const zip = [
    ...crown.map((row) => sectionPoint(row, Math.PI + 0.17)),
    ...crown.map((row) => sectionPoint(row, -0.17)).reverse()
  ];
  zip.forEach((p) => {
    p.y -= 0.001;
    p.z += 0.0015;
  });
  cord(zip, 0.0049, binding);
  cord(
    zip.map((p) => p.clone().add(new Vector3(0, -0.003, 0.0016))),
    0.0018,
    brass
  );
  const zipPocket = [
    [-0.11, -0.111, 0.172],
    [-0.087, -0.117, 0.176],
    [-0.036, -0.123, 0.181],
    [0.035, -0.122, 0.181],
    [0.084, -0.118, 0.178],
    [0.108, -0.111, 0.171]
  ].map((p) => new Vector3(...p));
  cord(zipPocket, 0.005, binding);
  cord(
    zipPocket.map((p) => p.clone().add(new Vector3(0, -0.0035, 0.0006))),
    0.0016,
    brass
  );
  for (const p of [zip[1], zipPocket[1]]) {
    box(frame, p.x, p.y - 0.004, p.z, 0.011, 0.008, 0.012, brass, 0.002);
    cord(
      [
        p.clone().add(new Vector3(0, -0.007, 0)),
        p.clone().add(new Vector3(-0.008, -0.011, -0.014)),
        p.clone().add(new Vector3(-0.004, -0.011, -0.029)),
        p.clone().add(new Vector3(0.003, -0.008, -0.014)),
        p.clone().add(new Vector3(0.002, -0.007, -0.003))
      ],
      0.0022,
      '#ab633e'
    );
  }

  for (const side of [-1, 1]) {
    const at = (u, v, z) => [side * u - 0.012, v, z];
    webbing(
      [
        at(0.055, 0.065, 0.357),
        at(0.067, 0.113, 0.319),
        at(0.095, 0.141, 0.234),
        at(0.116, 0.135, 0.165),
        at(0.119, 0.114, 0.143)
      ],
      0.043,
      0.011,
      '#355347'
    );
    webbing(
      [at(0.119, 0.114, 0.147), at(0.131, 0.103, 0.104), at(0.142, 0.057, 0.059)],
      0.021,
      0.004,
      binding
    );
    box(frame, side * 0.119 - 0.012, 0.116, 0.149, 0.03, 0.012, 0.014, '#554b3a', 0.003);
  }
  // A folded fabric carry loop at the top, seen above the bag from the aisle.
  webbing(
    [
      [-0.068, 0.043, 0.374],
      [-0.061, 0.048, 0.41],
      [-0.047, 0.049, 0.427],
      [0.001, 0.052, 0.424],
      [0.017, 0.051, 0.41],
      [0.027, 0.052, 0.369]
    ],
    0.019,
    0.007,
    leather,
    new Vector3(0, 1, 0)
  );
}
