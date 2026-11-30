// New first-person details, in the same Z-up metres as the university library master.
import {
  CylinderGeometry,
  LatheGeometry,
  Matrix4,
  PlaneGeometry,
  Quaternion,
  SphereGeometry,
  Vector2,
  Vector3
} from 'three';
import {compactPrimitive} from '@gltf-transform/functions';
import {finishParquet} from './parquet.mjs';

const pi = Math.PI;
const identity = new Matrix4();
const cartX = -3.9,
  cartY = -3.2;
const pulledChair = {x: -1.7, y: -2.67, turn: -0.16, pull: 0.22};
const chairs = [0.9, -1.75].flatMap((row) =>
  [-1.7, -0.15, 1.4].flatMap((x) => [
    {x, y: row + 0.92, angle: 0},
    {x, y: row - 0.92, angle: pi}
  ])
);
// Centres, widths and drops correspond to the suspended glass in the daylight bake.
const ribbons = [
  [4.6, -3.5, 0.45, 2.6],
  [4.65, -2.25, 0.5, 3.5],
  [4.6, -0.65, 0.43, 2.9],
  [4.65, 0.65, 0.49, 3.8],
  [4.6, 2.15, 0.46, 3],
  [4.62, 3.45, 0.44, 2.5],
  [2.9, 2.85, 0.42, 2.3],
  [1.5, 2.85, 0.45, 2.8],
  [0.15, 2.85, 0.4, 2.2],
  [2.75, 0.15, 0.42, 1.9],
  [1.25, 0.15, 0.38, 2.2]
].map(([x, y, w, h], i) => ({x, y, w, h, top: 6.96 - 0.12 * (i % 3), window: x > 4}));

export function addGalleryPrints(tile) {
  const type = 'font-family="DejaVu Sans"';
  const sign = (w, h, content) =>
    `<rect width="${w}" height="${h}" fill="#2e4f4e"/><rect x="5" y="5" width="${w - 10}" height="${h - 10}" rx="3" fill="none" stroke="#c5ab78" stroke-width="2"/>${content}`;
  tile(
    'galleryPlate',
    6,
    1710,
    676,
    212,
    sign(
      676,
      212,
      `<g fill="#f3e6c7" text-anchor="middle">
        <text x="338" y="35" ${type} font-size="16" letter-spacing="3">THE NOMS NOOK  /  UPPER GALLERY</text>
        <path d="M42 50H634" stroke="#b4a279"/>
        <text x="338" y="95" font-family="DejaVu Serif" font-size="39">
          <tspan x="338">The difference between</tspan>
          <tspan x="338" dy="45">theory and practice is greater</tspan>
          <tspan x="338" dy="45">in practice than in theory.</tspan>
        </text>
      </g>`
    )
  );
  tile(
    'returnsPlate',
    695,
    1710,
    413,
    105,
    sign(
      413,
      105,
      `<g fill="#f3e6c7" text-anchor="middle"><text x="206" y="30" ${type} font-size="15" letter-spacing="4">NOMS NOOK</text><text x="206" y="81" font-family="DejaVu Serif" font-size="44">Book Returns</text></g>`
    )
  );
  tile(
    'returnSlip',
    1120,
    1710,
    150,
    205,
    `<rect width="150" height="205" fill="#f3dfb5"/><path d="M9 57H141M10 98H140M10 129H140M10 160H140M10 191H140M86 58V190" fill="none" stroke="#b8a282" stroke-width="1.6"/><text x="12" y="22" ${type} font-size="12" fill="#5a6957">NOMS NOOK</text><text x="10" y="47" font-family="DejaVu Serif" font-size="21" fill="#384b47">Date due</text><g fill="#985339" ${type} font-size="13"><text x="14" y="87">12 NOV</text><text x="14" y="119">26 NOV</text></g>`
  );
  tile(
    'railFinish',
    1284,
    1710,
    460,
    100,
    `<defs><linearGradient id="rubbedOak" x2="0" y2="1" gradientUnits="objectBoundingBox"><stop stop-color="#b6844e"/><stop offset=".32" stop-color="#a16b36"/><stop offset=".76" stop-color="#80502c"/><stop offset="1" stop-color="#66452d"/></linearGradient></defs><rect width="460" height="100" fill="url(#rubbedOak)"/><g fill="none" stroke="#786046" opacity=".25" stroke-width="1.4"><path d="M-5 24Q90 18 190 26T465 20M-5 47Q110 54 188 46T465 52M-5 72Q157 60 242 69T465 70"/></g><path d="M30 9q57-6 120-2m109 1q66 4 130-3" fill="none" stroke="#ecd2a3" stroke-width="3" opacity=".55"/>`
  );
  const fibers = Array.from({length: 21}, (_, i) => {
    const y = 6 + 10 * i,
      bow = 3 + 7 * Math.sin(i * 0.83);
    return `<path d="M-5 ${y}q95 ${bow} 155 -1t124 2t117 -2" stroke="${i % 4 === 0 ? '#d99d62' : '#744729'}" opacity="${i % 3 === 0 ? 0.34 : 0.22}"/>`;
  }).join('');
  tile(
    'seatOak',
    1034,
    1464,
    390,
    220,
    `<rect width="390" height="220" fill="#976537"/><g fill="none" stroke-width="1.4">${fibers}</g>`
  );
  const spineColors = ['#315b57', '#934f39', '#465375'];
  for (const [i, title] of ['ALGORITHMS', 'SYSTEMS', 'NETWORKS'].entries())
    tile(
      'spine' + i,
      1760 + i * 79,
      1710,
      68,
      270,
      `<rect width="68" height="270" fill="${spineColors[i]}"/><path d="M5 12h58m-58 6h58M5 248h58" stroke="#d8bd81" stroke-width="3"/><text transform="translate(42 230) rotate(-90)" ${type} fill="#f1e1bc" font-size="18" letter-spacing="2">${title}</text><rect x="6" y="23" width="55" height="26" rx="2" fill="#d9caad"/><text x="33" y="41" text-anchor="middle" ${type} font-size="15" fill="#34433d">QA ${i + 1}</text>`
    );
}

// The archived model is batched by material. Remove only the original fittings
// being replaced and move the uncovered parts of the pulled chair as one piece.
export async function refinishGalleryGeometry(doc, placement) {
  const fromWorld = placement.clone().invert();
  const point = new Vector3(),
    normal = new Vector3(),
    scratch = [];
  const c = Math.cos(pulledChair.turn),
    s = Math.sin(pulledChair.turn);
  for (const node of doc.getRoot().listNodes()) {
    if (!node.getMesh()) continue;
    const localToRoom = fromWorld.clone().multiply(new Matrix4().fromArray(node.getWorldMatrix()));
    const toLocal = localToRoom.clone().invert();
    for (const p of node.getMesh().listPrimitives()) {
      const material = p.getMaterial().getName();
      if (material === 'Baked master lighting architecture') {
        await finishParquet(p, localToRoom, pulledChair);
        continue;
      }
      const baked = material === 'Baked master lighting details';
      if (!baked && !material.startsWith('library::brass::')) continue;
      const positions = p.getAttribute('POSITION'),
        normals = p.getAttribute('NORMAL');
      const remove = new Uint8Array(positions.getCount());
      for (let i = 0; i < remove.length; i++) {
        point.fromArray(positions.getElement(i, scratch)).applyMatrix4(localToRoom);
        const {x, y, z} = point;
        if (Math.abs(x - cartX) < 0.325 && Math.abs(y - cartY) < 0.128 && z > 0.628 && z < 0.875) {
          remove[i] = 1;
          continue;
        }
        if (!baked) continue;
        if (z > 2.5 && z < 7) {
          remove[i] = Number(
            ribbons.some((r) => {
              const u = r.window ? r.y - y : x - r.x,
                depth = r.window ? x - r.x : y - r.y;
              return (
                Math.abs(u) < r.w * 0.5 && depth > -0.025 && depth < -0.001 && z > r.top - r.h && z < r.top
              );
            })
          );
          continue;
        }
        if (z < 0.02 || z > 1.15 || x < -2 || x > 1.72) continue;
        const chair = chairs.find((v) => Math.abs(x - v.x) < 0.291 && Math.abs(y - v.y) < 0.312);
        if (!chair) continue;
        // The original back stiles start below the seat and extend through the crest.
        if (z > 0.44) remove[i] = 1;
        if (Math.abs(chair.x - pulledChair.x) > 0.001 || Math.abs(chair.y - pulledChair.y) > 0.001) continue;
        const dx = x - chair.x,
          dy = y - chair.y;
        point.set(chair.x + c * dx - s * dy, chair.y - pulledChair.pull + s * dx + c * dy, z);
        positions.setElement(i, point.applyMatrix4(toLocal).toArray(scratch));
        normal.fromArray(normals.getElement(i, scratch)).transformDirection(localToRoom);
        normal.set(c * normal.x - s * normal.y, s * normal.x + c * normal.y, normal.z);
        normals.setElement(i, normal.transformDirection(toLocal).toArray(scratch));
      }
      const accessor = p.getIndices(),
        indices = accessor.getArray(),
        kept = [];
      for (let i = 0; i < indices.length; i += 3) {
        const a = indices[i],
          b = indices[i + 1],
          c = indices[i + 2];
        if (!(remove[a] && remove[b] && remove[c])) kept.push(a, b, c);
      }
      if (kept.length !== indices.length) {
        accessor.setArray(indices.constructor.from(kept));
        const buffer = accessor.getBuffer();
        compactPrimitive(p);
        p.getIndices().setBuffer(buffer);
      }
    }
  }
}

function studyChairs({pose, solid, printedSurface}) {
  // A shallow dished seat with rounded corners and a rolled edge. Each ring
  // follows a rounded square, including the inner rings that form the saddle.
  const profile = [
    [0, 0.483],
    [0.219, 0.483],
    [0.239, 0.486],
    [0.245, 0.496],
    [0.245, 0.525],
    [0.24, 0.535],
    [0.224, 0.538],
    [0.198, 0.536],
    [0.16, 0.53],
    [0.12, 0.524],
    [0.08, 0.52],
    [0.04, 0.518],
    [0, 0.5175]
  ];
  const seat = new LatheGeometry(
    profile.map((p) => new Vector2(...p)),
    48
  ).rotateX(pi / 2);
  const pos = seat.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i),
      y = pos.getY(i),
      r = Math.hypot(x, y);
    const corner = r > 1e-8 ? r / (Math.abs(x) ** 5 + Math.abs(y) ** 5) ** 0.2 : 1;
    pos.setXYZ(i, x * corner, y * corner, pos.getZ(i));
  }
  seat.computeVertexNormals();
  // A continuous rounded crest rail with closed ends. Bend it in two axes so
  // the spindles follow both the arch and the curve across the sitter's back.
  const crest = (x) => [0.26 - 0.03 * (x / 0.24) ** 2, 1.1 - 0.055 * (x / 0.24) ** 2];
  const sections = [
    [-0.267, 0],
    [-0.266, 0.01],
    [-0.261, 0.025],
    [-0.252, 0.034],
    ...Array.from({length: 25}, (_, i) => [-0.24 + i * 0.02, 0.038]),
    [0.252, 0.034],
    [0.261, 0.025],
    [0.266, 0.01],
    [0.267, 0]
  ];
  const rail = new LatheGeometry(
    sections.map(([x, r]) => new Vector2(r, x)),
    20
  ).rotateZ(-pi / 2);
  for (let i = 0; i < rail.attributes.position.count; i++) {
    const a = rail.attributes.position,
      x = a.getX(i),
      y = a.getY(i),
      z = a.getZ(i);
    const [cy, cz] = crest(x);
    rail.attributes.uv.setXY(i, (x + 0.267) / 0.534, 0.5 + (0.48 * z) / Math.max(0.001, Math.hypot(y, z)));
    a.setXYZ(i, x, y + cy, z + cz);
  }
  rail.computeVertexNormals();
  for (let i = 0; i < pos.count; i++)
    seat.attributes.uv.setXY(i, 0.5 + pos.getX(i) / 0.492, 0.5 + pos.getY(i) / 0.492);
  function spindle(frame, x, stile) {
    const [y, z] = crest(x);
    const start = new Vector3(x, stile ? 0.17 : 0.18, 0.503),
      end = new Vector3(x, y, z);
    const d = end.clone().sub(start);
    const radius = stile ? 0.022 : 0.0105;
    const shape = new CylinderGeometry(radius, radius * 0.88, d.length(), 12);
    shape.applyQuaternion(new Quaternion().setFromUnitVectors(new Vector3(0, 1, 0), d.normalize()));
    solid(
      shape,
      frame.clone().multiply(pose(...start.lerp(end, 0.5).toArray())),
      stile ? '#885a31' : '#966538'
    );
  }
  for (const chair of chairs) {
    const pulled = Math.abs(chair.x - pulledChair.x) < 0.001 && Math.abs(chair.y - pulledChair.y) < 0.001;
    const frame = pose(
      chair.x,
      chair.y - (pulled ? pulledChair.pull : 0),
      0,
      0,
      0,
      chair.angle + (pulled ? pulledChair.turn : 0)
    );
    printedSurface(seat.clone(), frame, 'seatOak');
    printedSurface(rail.clone(), frame, 'railFinish');
    for (const x of [-0.225, -0.15, -0.075, 0, 0.075, 0.15, 0.225]) spindle(frame, x, Math.abs(x) > 0.2);
  }
}

function bookReturns({pose, box, print, printedSurface}) {
  const trolley = pose(cartX, cartY, 0);
  const paper = '#dfd1b8',
    brass = '#b79c6c',
    oak = '#775236';
  // Refinish the wood beneath the returns. Its old daylight bake has contact
  // shadows from the former row of eight upright books.
  box(trolley, 0, 0, 0.6284, 0.778, 0.398, 0.003, '#9e7448', 0.001);
  box(trolley, 0, 0.166, 0.695, 0.776, 0.003, 0.15, '#986c42', 0.001);
  for (const x of [-0.19, 0.19]) box(trolley, x, -0.184, 0.578, 0.021, 0.025, 0.085, brass, 0.003);
  box(trolley, 0, -0.204, 0.544, 0.51, 0.022, 0.133, oak, 0.005);
  print(trolley, 0, -0.216, 0.544, 0.499, 0.125, 'returnsPlate');

  function book(frame, i, w, length, thick) {
    const color = ['#315b57', '#934f39', '#465375'][i];
    box(frame, 0, 0, thick / 2, w - 0.007, length - 0.007, thick - 0.006, paper, 0.002);
    for (const z of [0.002, thick - 0.002]) box(frame, 0, 0, z, w, length, 0.004, color, 0.0015);
    box(frame, -w / 2 + 0.002, 0, thick / 2, 0.006, length, thick, color, 0.002);
    printedSurface(
      new PlaneGeometry(w, length),
      frame.clone().multiply(pose(0, 0, thick + 0.0007)),
      'book' + i
    );
    printedSurface(
      new PlaneGeometry(thick, length),
      frame.clone().multiply(pose(-w / 2 - 0.0015, 0, thick / 2, 0, -pi / 2)),
      'spine' + i
    );
  }
  // Stand three books together; the fourth leans onto them, foot on the shelf.
  for (const [i, [x, w, h, t, tilt]] of [
    [-0.302, 0.202, 0.224, 0.047, 0],
    [-0.253, 0.206, 0.268, 0.051, 0],
    [-0.2, 0.191, 0.247, 0.042, 0],
    [-0.101, 0.192, 0.264, 0.041, -0.22]
  ].entries()) {
    const frame = trolley.clone().multiply(pose(x, -0.009, 0.63, 0, tilt));
    // Local X runs towards the back of the cart and local Y runs up the spine.
    frame.multiply(pose(0, 0, 0, pi / 2, 0, pi / 2)).multiply(pose(0, h / 2, 0));
    book(frame, i % 3, w, h, t);
  }
  const flat = (x, y, z, angle) => trolley.clone().multiply(pose(x, y, z, 0, 0, angle));
  book(flat(0.182, 0, 0.63, 0.045), 2, 0.226, 0.286, 0.036);
  book(flat(0.17, -0.004, 0.666, -0.085), 1, 0.213, 0.267, 0.032);
  book(flat(-0.12, -0.02, 0.268, 0.08), 1, 0.242, 0.273, 0.039);
  book(flat(-0.115, -0.025, 0.307, -0.06), 0, 0.225, 0.256, 0.034);
  // The dated end of the slip projects from between the two volumes.
  printedSurface(new PlaneGeometry(0.078, 0.114), flat(0.216, -0.152, 0.6666, pi - 0.085), 'returnSlip');
}

function glassExhibit({pose, solid, box, print}) {
  const lead = '#53686a',
    etch = '#e6deb9';
  for (const [i, r] of ribbons.entries()) {
    const frame = pose(r.x, r.y, r.top - r.h, 0, 0, r.window ? -pi / 2 : 0);
    const at = ([u, v]) => new Vector3(u * r.w, -0.023, v * r.h);
    function join(a, b, radius, color) {
      const start = at(a),
        end = at(b),
        d = end.clone().sub(start);
      const wire = new CylinderGeometry(radius, radius, d.length(), 6);
      wire.applyQuaternion(new Quaternion().setFromUnitVectors(new Vector3(0, 1, 0), d.normalize()));
      solid(wire, frame.clone().multiply(pose(...start.lerp(end, 0.5).toArray())), color);
    }
    function node(p, color, size) {
      solid(
        new SphereGeometry(size, 8, 4).scale(1, 0.34, 1),
        frame.clone().multiply(pose(...at(p).toArray())),
        color
      );
    }
    const accent = ['#e4b25c', '#92d0c1', '#d8a1a1'][i % 3];
    if (i % 3 === 0) {
      join([0, 0.06], [0, 0.91], 0.009, etch);
      for (let k = 0; k < 4; k++)
        for (const side of [-1, 1]) {
          const base = 0.13 + k * 0.18,
            tip = [side * (0.41 - 0.032 * k), base + 0.12];
          join([0, base], tip, 0.009, etch);
          node(tip, accent, 0.024);
        }
    } else if (i % 3 === 1) {
      const points = [
        [0, 0.065],
        [-0.32, 0.22],
        [0.28, 0.34],
        [-0.28, 0.49],
        [0.32, 0.64],
        [-0.25, 0.79],
        [0.12, 0.92]
      ];
      for (let k = 1; k < points.length; k++) join(points[k - 1], points[k], 0.009, etch);
      for (let k = 2; k < points.length; k++) join(points[k - 2], points[k], 0.006, lead);
      for (const pt of points) node(pt, accent, 0.035);
    } else {
      for (const side of [-1, 1]) {
        let last = [0, 0.055];
        for (let k = 1; k <= 48; k++) {
          const t = k / 48,
            p = [side * 0.35 * Math.sin(4 * pi * t), 0.055 + 0.88 * t];
          join(last, p, 0.009, side === 1 ? etch : accent);
          last = p;
        }
      }
      for (let k = 0; k <= 4; k++) node([0, 0.055 + 0.22 * k], lead, 0.026);
    }
  }
  // Mounted flush to the landing's timber panelling, outside the walking route.
  box(identity, -4.36, 4.027, 5.36, 0.98, 0.044, 0.323, '#806343', 0.009);
  print(identity, -4.36, 4.003, 5.36, 0.958, 0.303, 'galleryPlate');
}
export function furnishGallery(helpers) {
  studyChairs(helpers);
  bookReturns(helpers);
  glassExhibit(helpers);
}
