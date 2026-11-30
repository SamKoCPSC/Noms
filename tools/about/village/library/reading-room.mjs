import {
  CatmullRomCurve3,
  CylinderGeometry,
  ExtrudeGeometry,
  LatheGeometry,
  Matrix4,
  PlaneGeometry,
  Shape,
  SphereGeometry,
  TubeGeometry,
  Vector2,
  Vector3
} from 'three';

const positionsY = [-3.12, -1.13, 0.86, 2.85];
const readingAngle = 0.32;
const gallerySetback = 0.12;
const pi = Math.PI;
const identity = new Matrix4();
const v = (x, y, z) => new Vector3(x, y, z);

// These chairs already carry the original daylight UVs. Shape their seat tops
// and turn the second chair about its feet, keeping the existing upholstery.
export function refineOriginalGeometry(doc, placement) {
  const roomFromWorld = placement.clone().invert();
  const pos = new Vector3(),
    n = new Vector3(),
    tmp = [];
  const c = Math.cos(readingAngle),
    s = Math.sin(readingAngle);
  for (const node of doc.getRoot().listNodes()) {
    if (!node.getMesh()) continue;
    const localToRoom = roomFromWorld.clone().multiply(new Matrix4().fromArray(node.getWorldMatrix()));
    const roomToLocal = localToRoom.clone().invert();
    const visited = new Set();
    for (const p of node.getMesh().listPrimitives()) {
      const points = p.getAttribute('POSITION'),
        normals = p.getAttribute('NORMAL');
      if (visited.has(points)) continue;
      visited.add(points);
      for (let index = 0; index < points.getCount(); index++) {
        pos.fromArray(points.getElement(index, tmp)).applyMatrix4(localToRoom);
        // Pull the inner lip of the gallery and its guard back together. This
        // gives a standing walker headroom halfway around the spiral below.
        if (Math.abs(pos.x + 4.36) < 0.065 && pos.y > 1.3 && pos.y < 3.09 && pos.z > 3.64 && pos.z < 4.9) {
          pos.x -= gallerySetback;
          points.setElement(index, pos.applyMatrix4(roomToLocal).toArray(tmp));
          continue;
        }
        if (pos.x < 3.46 || pos.x > 4.43 || pos.z < 0.069 || pos.z > 1.26) continue;
        const chair = positionsY.findIndex((y) => Math.abs(pos.y - y) < 0.48);
        if (chair < 0) continue;
        const dx = pos.x - 3.97,
          dy = pos.y - positionsY[chair];
        const u = (dx - 0.055) / 0.28,
          t = dy / 0.29,
          weight = Math.max(0, 1 - u * u - t * t);
        const cushion = pos.z > 0.545 && pos.z < 0.59 && weight > 0;
        if (!cushion && chair !== 1) continue;
        n.fromArray(normals.getElement(index, tmp)).transformDirection(localToRoom);
        if (cushion) {
          pos.z -= 0.03 * weight * weight;
          n.x -= ((0.12 * weight * u) / 0.28) * n.z;
          n.y -= ((0.12 * weight * t) / 0.29) * n.z;
        }
        if (chair === 1) {
          pos.x = 3.97 + c * dx - s * dy;
          pos.y = positionsY[chair] + s * dx + c * dy;
          n.set(c * n.x - s * n.y, s * n.x + c * n.y, n.z);
        }
        points.setElement(index, pos.applyMatrix4(roomToLocal).toArray(tmp));
        normals.setElement(index, n.transformDirection(roomToLocal).toArray(tmp));
      }
    }
  }
}

export function furnishReadingRoom({pose, solid, box, print, printedSurface, litSurface}) {
  const oak = '#9b6b40',
    honey = '#b88c5e',
    bronze = '#70665a',
    brass = '#a68551',
    stone = '#c4bbaa';
  function pipe(frame, points, r, color, segments = points.length * 2) {
    const curve = new CatmullRomCurve3(points);
    solid(new TubeGeometry(curve, segments, r, 8, false), frame, color);
  }
  function cylinder(frame, x, y, z, r1, r2, h, color, n = 20) {
    const shape = new CylinderGeometry(r1, r2, h, n).rotateX(pi / 2);
    solid(shape, frame.clone().multiply(pose(x, y, z)), color);
  }
  function sphere(frame, x, y, z, r, color) {
    solid(new SphereGeometry(r, 12, 8), frame.clone().multiply(pose(x, y, z)), color);
  }

  // Stone treads have rounded nosings, with cast gussets fixed just
  // below their outside ends where they bear on the helical stringers.
  const cx = -3.65,
    cy = 2.56,
    inner = 0.48,
    outer = 1.36,
    rise = 0.16,
    count = 24;
  const onStair = (r, a, z) => v(cx + r * Math.cos(a), cy + r * Math.sin(a), z);
  for (let i = 0; i < count; i++) {
    const a = pi / 2 + (2 * pi * i) / count,
      z = 0.07 + (i + 1) * rise;
    const tread = pose(cx, cy, z, 0, 0, a);
    box(tread, (inner + outer) / 2, -0.001, -0.02, outer - inner, 0.04, 0.041, stone, 0.014);
    for (const r of [inner + 0.048, outer - 0.048]) {
      const section = new Shape()
        .moveTo(0.018, -0.085)
        .lineTo(0.157, -0.085)
        .lineTo(0.147, -0.16)
        .lineTo(0.018, -0.104)
        .closePath();
      // Local cross-section is tangent/vertical, extruded radially.
      const bracket = new ExtrudeGeometry(section, {depth: 0.027, bevelEnabled: false}).applyMatrix4(
        new Matrix4().makeBasis(v(0, 1, 0), v(0, 0, 1), v(1, 0, 0))
      );
      solid(bracket, tread.clone().multiply(pose(r - 0.014, 0, 0)), bronze);
      sphere(tread, r + 0.013, 0.109, -0.107, 0.009, brass);
    }
  }
  const top = 0.07 + count * rise,
    railZ = top + 0.967;
  for (const r of [inner, outer]) {
    const points = Array.from({length: 121}, (_, i) =>
      onStair(r, pi / 2 + (2 * pi * i) / 120, 0.07 + rise + 0.967 + (rise * (count - 1) * i) / 120)
    );
    if (r === inner) {
      points.push(
        v(-3.98, 3.04, railZ),
        v(-4.27 - gallerySetback, 3.04, railZ),
        v(-4.34 - gallerySetback, 3.02, railZ),
        v(-4.36 - gallerySetback, 2.95, railZ),
        v(-4.36 - gallerySetback, 2.5, railZ),
        v(-4.36 - gallerySetback, 1.45, railZ),
        v(-4.38 - gallerySetback, 1.37, railZ),
        v(-4.45 - gallerySetback, 1.35, railZ),
        v(-5.16, 1.35, railZ)
      );
    } else points.push(v(-3.69, 3.94, railZ), v(-3.69, 4.006, railZ), v(-3.65, 4.055, railZ));
    pipe(identity, points, 0.038, oak, points.length * 2);
    for (const p of [points[0], points.at(-1)]) sphere(identity, p.x, p.y, p.z, 0.038, oak);
  }
  box(
    identity,
    -4.006 - gallerySetback / 2,
    3.032,
    top - 0.042,
    0.705 + gallerySetback,
    0.027,
    0.088,
    honey,
    0.007
  );
  box(identity, -4.352 - gallerySetback, 2.19, top - 0.042, 0.026, 1.69, 0.088, honey, 0.007);
  box(
    identity,
    -4.78 - gallerySetback / 2,
    1.343,
    top - 0.042,
    0.84 - gallerySetback,
    0.026,
    0.088,
    honey,
    0.007
  );

  // Projecting oak sill and narrow stepped glazing beads on the room side.
  // The original transparent panes sit behind both profiles.
  box(identity, 5.01, 0, 0.427, 0.37, 8.37, 0.075, honey, 0.013);
  box(identity, 4.997, 0, 0.36, 0.18, 8.32, 0.068, oak, 0.009);
  for (const y of [-4.16, -2.77, -1.38, 0, 1.38, 2.77, 4.16]) {
    box(identity, 5.066, y, 3.805, 0.085, 0.077, 6.71, '#64716a', 0.005);
    box(identity, 5.021, y, 3.805, 0.02, 0.043, 6.71, '#8c958a', 0.003);
  }
  const bays = [-4.16, -2.77, -1.38, 0, 1.38, 2.77, 4.16];
  for (let i = 1; i < bays.length; i++) {
    const middle = (bays[i - 1] + bays[i]) / 2,
      w = bays[i] - bays[i - 1] - 0.077;
    for (const z of [0.49, 2.66, 4.87, 7.13])
      box(identity, 5.069, middle, z, 0.077, w, 0.064, '#748078', 0.004);
    for (const side of [-1, 1])
      box(identity, 5.126, middle + side * (w / 2 - 0.005), 3.805, 0.055, 0.013, 6.65, '#3b4947', 0.002);
  }
  box(identity, -2.87, 4.005, 0.167, 4.63, 0.054, 0.16, oak, 0.007);
  box(identity, -2.87, 4.003, 0.253, 4.63, 0.062, 0.026, honey, 0.007);
  box(identity, 5.073, 0, 0.145, 0.059, 8.35, 0.153, oak, 0.006);
  box(identity, 5.07, 0, 0.229, 0.067, 8.35, 0.021, honey, 0.005);

  // Worm's-eye details visible beneath the study lamps.
  for (const y of [0.9, -1.75]) {
    for (const x of [-1.7, -0.15, 1.4]) {
      const lamp = pose(x, y, 0);
      box(lamp, 0.056, -0.031, 0.885, 0.039, 0.022, 0.007, bronze, 0.002);
      const rocker = lamp.clone().multiply(pose(0.056, -0.031, 0.89, 0, -0.15));
      box(rocker, 0, 0, 0, 0.03, 0.016, 0.008, '#3d453e', 0.002);
      const liner = new LatheGeometry(
        [
          [0.161, 0.001],
          [0.155, -0.003],
          [0.104, 0.004],
          [0.057, 0.012],
          [0.032, 0.013]
        ]
          .reverse()
          .map(([r, z]) => new Vector2(r, z)),
        36
      ).rotateX(pi / 2);
      const lip = new LatheGeometry(
        [
          [0.158, 1.164],
          [0.163, 1.161],
          [0.169, 1.166],
          [0.174, 1.181],
          [0.172, 1.184]
        ].map(([r, z]) => new Vector2(r, z)),
        36
      ).rotateX(pi / 2);
      solid(lip, lamp, brass);
      // The diffuser is already part of the original lamp. Seat the lining
      // just below it so it reads as an ivory dish from seated height.
      litSurface(liner, lamp.clone().multiply(pose(0, 0, 1.163)), 'reflector');
      const bulb = new SphereGeometry(0.034, 20, 12).scale(1, 1, 0.67);
      litSurface(bulb, lamp.clone().multiply(pose(0, 0, 1.172)), 'opal');
    }
    for (const sign of [-1, 1]) {
      const end = pose(-0.15 + sign * 2.226, y, 0.79, 0, 0, (sign * pi) / 2);
      print(end, 0, 0, 0, 0.922, 0.066, 'endgrain');
    }
  }

  function openBook(frame, index, small = false) {
    const w = small ? 0.136 : 0.221,
      h = small ? 0.192 : 0.305;
    if (small) box(frame, 0, 0, 0.006, w * 2 + 0.012, h + 0.012, 0.012, '#4c6253', 0.005);
    for (const side of [-1, 1]) {
      const leaf = new PlaneGeometry(w - 0.006, h, 20, 1);
      const pos = leaf.attributes.position;
      const start = small ? 0.014 : 0.042;
      function pageZ(u) {
        return start + (small ? 0.012 : 0.014) * Math.sin(pi * u) + 0.002 * (1 - u);
      }
      for (let n = 0; n < pos.count; n++) {
        const x = pos.getX(n) + (side * (w + 0.006)) / 2;
        pos.setXYZ(n, x, pos.getY(n), pageZ((Math.abs(x) - 0.006) / (w - 0.006)));
      }
      leaf.computeVertexNormals();
      printedSurface(leaf, frame, 'page' + index + '-' + Number(side > 0));
      // Sewn text block beneath the curved leaf, including its visible fore-edge.
      const outline = new Shape().moveTo(0.006, 0.009).lineTo(w, 0.009);
      for (let j = 20; j >= 0; j--) outline.lineTo(0.006 + ((w - 0.006) * j) / 20, pageZ(j / 20) - 0.0006);
      outline.closePath();
      const edge = new ExtrudeGeometry(outline, {depth: h, bevelEnabled: false, curveSegments: 1});
      edge.rotateX(pi / 2);
      if (side < 0) edge.rotateZ(pi);
      solid(edge, frame.clone().multiply(pose(0, (side * h) / 2, 0)), '#d8c9ab');
    }
  }
  for (const [i, [x, y, angle]] of [
    [-1.04, 0.59, -0.06],
    [-0.78, 1.21, pi + 0.05],
    [1.35, 0.59, 0.06],
    [1.38, -2.06, -0.04],
    [-0.15, -1.44, pi - 0.03]
  ].entries())
    openBook(pose(x, y, 0.846, 0, 0, angle), i);

  for (const [i, y] of positionsY.entries()) {
    const chair = pose(3.97, y, 0, 0, 0, pi / 2 + (i === 1 ? readingAngle : 0));
    const back = chair.clone().multiply(pose(0, 0, 0, -0.06));
    // Follow the original superellipsoid's padded back along its outer face.
    for (const side of [-1, 1]) {
      const pts = [];
      for (let k = 0; k <= 18; k++) {
        const z = 0.54 + (0.58 * k) / 18,
          x = side * (0.275 + 0.016 * Math.sin((pi * k) / 18));
        const profile = Math.max(0.001, 1 - Math.abs(x / 0.37) ** 6.25 - Math.abs((z - 0.83) / 0.39) ** 6.25);
        pts.push(v(x, 0.3 + 0.1 * profile ** 0.16 + 0.0015, z));
      }
      pipe(back, pts, 0.0043, '#777b6f');
    }
    for (const side of [-1, 1]) {
      const pts = [];
      for (let k = 0; k <= 12; k++) {
        const y = -0.24 + (0.38 * k) / 12,
          x = side * 0.282;
        const profile = Math.max(
          0.001,
          1 - Math.abs(x / 0.335) ** 6.25 - Math.abs((y + 0.055) / 0.34) ** 6.25
        );
        pts.push(v(x, y, 0.49 + 0.095 * profile ** 0.16 + 0.001));
      }
      pipe(chair, pts, 0.0028, '#8d9284');
    }
  }
  // Shared low table between the middle chairs.
  const sideTable = pose(4.18, -0.13, 0);
  cylinder(sideTable, 0, 0, 0.088, 0.167, 0.174, 0.039, bronze);
  cylinder(sideTable, 0, 0, 0.3, 0.029, 0.04, 0.415, bronze);
  cylinder(sideTable, 0, 0, 0.531, 0.268, 0.267, 0.038, oak, 48);
  cylinder(sideTable, 0, 0, 0.554, 0.265, 0.268, 0.012, honey, 48);
  openBook(sideTable.clone().multiply(pose(0, 0, 0.56, 0, 0, 1.15)), 5, true);
}
