// Native metres, measured from the laptop bases in study_furniture.py.
import {CylinderGeometry, Matrix4, Vector3} from 'three';
import {compactPrimitive} from '@gltf-transform/functions';

export const studySeats = [
  [-1.68, 0.59, -0.06],
  [-0.15, 1.21, Math.PI + 0.05],
  [-0.12, -2.06, -0.09],
  [-1.7, -1.44, Math.PI - 0.08]
];

// Units follow a compact 15-unit keyboard. The up/down arrows share a key pitch.
const rows = [
  ['Esc', ...'1234567890-=', ['Back', 2]],
  [['Tab', 1.5], ...'QWERTYUIOP[]', ['\\', 1.5]],
  [['Caps', 1.75], ..."ASDFGHJKL;'", ['Enter', 2.25]],
  [['Shift', 2.25], ...'ZXCVBNM,./', ['Shift', 2.75]],
  [['Ctrl', 1.25], ['Fn', 1.25], ['Alt', 1.25], ['', 5.75], ['Alt', 1.25], ['Ctrl', 1.25], '←', '↕', '→']
];

const keys = rows.flatMap((row, r) => {
  let start = 0;
  return row.flatMap((entry, c) => {
    const [label, units] = typeof entry === 'string' ? [entry, 1] : entry;
    const x = (start + units / 2 - 7.5) * 0.0192;
    const y = 0.072 - r * 0.024;
    const width = units * 0.0192 - 0.0025;
    // Pack the five rows into two columns to keep texel density similar in
    // both directions, particularly when the player looks across the desk.
    const tileX = 738 + (r % 2) * 646 + Math.round(start * 41);
    const tileY = 880 + Math.floor(r / 2) * 46;
    const tileWidth = Math.round(units * 41) - 4;
    start += units;
    function key(symbol, dy, depth, offset, height) {
      return {
        label: symbol,
        x,
        y: y + dy,
        width,
        depth,
        tile: 'key-' + r + '-' + c + '-' + offset,
        rect: [tileX, tileY + offset, tileWidth, height]
      };
    }
    if (label === '↕') return [key('↑', 0.0058, 0.0097, 0, 19), key('↓', -0.0058, 0.0097, 22, 19)];
    return [key(label, 0, 0.0207, 0, 42)];
  });
});

export function addLaptopPrints(tile) {
  for (const {label, width, depth, rect, tile: name} of keys) {
    const [, , w, h] = rect;
    const wide = h * width / depth;
    const size = h < 20 ? 17 : label.length > 1 ? 16 : 23;
    tile(
      name,
      ...rect,
      `<svg width="${w}" height="${h}" viewBox="0 0 ${wide} ${h}" preserveAspectRatio="none">
      <rect width="${wide}" height="${h}" fill="#2c3338"/>
      <text x="50%" y="54%" dominant-baseline="middle" text-anchor="middle" font-family="DejaVu Sans" font-size="${size}" fill="#eee9d6">${label}</text></svg>`
    );
  }
  const emblems = [
    '<path d="M28 30h37v11q0 13-18 13T28 41Zm37 2h5q11 0 7 8t-12 3M40 24q-5-5 0-10m12 10q-5-5 0-10"/>',
    '<path d="M29 54q2-23 37-36M45 38q-19-1-17-16 17 2 17 16Zm7-5q18 1 21-12-16-1-21 12Z"/>',
    '<path d="m22 49 21-30 13 18 6-9 14 21Zm14-20 6 6 6-6"/>',
    '<path d="m29 22 17 13-17 13m26 0h17"/>'
  ];
  emblems.forEach((path, i) =>
    tile(
      'decal' + i,
      1865,
      300 + i * 73,
      98,
      66,
      `<rect width="98" height="66" fill="#eee5c8"/><rect x="4" y="4" width="90" height="58" rx="8" fill="${['#994c38', '#386054', '#536a88', '#705472'][i]}"/><g fill="none" stroke="#f3e8c9" stroke-width="4" stroke-linejoin="round" stroke-linecap="round">${path}</g>`
    )
  );
}

// The daylight export joins metal parts across the entire room. Remove only
// the old keycaps and trackpads, bounded in each laptop's local coordinates.
export function removeOriginalLaptopControls(doc, roomPlacement, desks) {
  const deskFromWorld = desks.map((desk) => roomPlacement.clone().multiply(desk).invert());
  const vertex = [],
    point = new Vector3();
  for (const node of doc.getRoot().listNodes()) {
    if (!node.getMesh()) continue;
    const world = new Matrix4().fromArray(node.getWorldMatrix());
    for (const primitive of node.getMesh().listPrimitives()) {
      const metal = primitive.getMaterial()?.getName().split('::')[1];
      if (metal !== 'steelDark' && metal !== 'steel') continue;
      const positions = primitive.getAttribute('POSITION');
      const indices = primitive.getIndices();
      const inside = new Uint8Array(positions.getCount());
      for (const fromWorld of deskFromWorld) {
        const local = fromWorld.clone().multiply(world);
        for (let i = 0; i < inside.length; i++) {
          point.fromArray(positions.getElement(i, vertex)).applyMatrix4(local);
          const {x, y, z} = point;
          inside[i] ||=
            metal === 'steelDark'
              ? Math.abs(x) < 0.144 && y > -0.0345 && y < 0.075 && z > 0.026 && z < 0.034
              : Math.abs(x) < 0.059 && Math.abs(y + 0.074) < 0.025 && z > 0.0248 && z < 0.03;
        }
      }
      const original = indices.getArray(),
        kept = [];
      for (let i = 0; i < original.length; i += 3) {
        const a = original[i],
          b = original[i + 1],
          c = original[i + 2];
        if (!(inside[a] && inside[b] && inside[c])) kept.push(a, b, c);
      }
      if (kept.length === original.length) continue;
      if (kept.length === 0) {
        const accessors = [indices, ...primitive.listAttributes()];
        primitive.dispose();
        for (const accessor of accessors) {
          if (accessor.listParents().length === 1) accessor.dispose();
        }
      } else {
        const buffer = indices.getBuffer();
        const remaining = indices.clone().setArray(original.constructor.from(kept));
        primitive.setIndices(remaining);
        if (indices.listParents().length === 1) indices.dispose();
        compactPrimitive(primitive);
        primitive.getIndices().setBuffer(buffer);
      }
    }
  }
}

export function addLaptopHardware(desk, lid, i, {pose, box, solid, print}) {
  const graphite = '#32383b',
    aluminum = '#9ca5a5';
  // Each key has a chamfered shoulder and its own printed top. A tapered key skirt
  // keeps the side profile legible at a shallow viewing angle.
  const faceUp = desk.clone().multiply(pose(0, 0, 0.0304, -Math.PI / 2));
  for (const key of keys) {
    const {x, y, width, depth} = key;
    const cap = new CylinderGeometry(0.955, 1, 0.0029, 4, 1, true, Math.PI / 4);
    cap.rotateX(Math.PI / 2).scale(width / Math.SQRT2, depth / Math.SQRT2, 1);
    solid(cap, desk.clone().multiply(pose(x, y, 0.0289)), graphite);
    print(faceUp, x, 0, y, width * 0.955, depth * 0.955, key.tile);
  }
  // Trackpad mounted flush in a contrasting narrow surround on the palm rest.
  box(desk, 0, -0.074, 0.02545, 0.124, 0.058, 0.0018, '#4d5558', 0.0008);
  box(desk, 0, -0.074, 0.02625, 0.121, 0.055, 0.0012, '#a5afae', 0.0005);
  for (const x of [-0.119, 0.119]) {
    const hinge = desk.clone().multiply(pose(x, 0.104, 0.0245, 0, 0, Math.PI / 2));
    solid(new CylinderGeometry(0.008, 0.008, 0.06, 12), hinge, graphite);
    for (const end of [-0.026, 0.026])
      solid(
        new CylinderGeometry(0.00815, 0.00815, 0.0035, 12),
        hinge.clone().multiply(pose(0, end, 0)),
        aluminum
      );
  }
  // Lens set in the upper bezel, and a small club decal on the outer shell.
  const cam = lid.clone().multiply(pose(0, -0.0077, 0.2098));
  solid(new CylinderGeometry(0.0026, 0.0026, 0.0018, 12), cam, graphite);
  solid(
    new CylinderGeometry(0.00135, 0.00135, 0.0007, 10),
    cam.clone().multiply(pose(0, -0.0011, 0)),
    '#53717f'
  );
  const back = lid
    .clone()
    .multiply(pose(i % 2 ? -0.098 : 0.104, 0.00765, 0.071, 0, i % 2 ? 0.13 : -0.1, Math.PI));
  print(back, 0, 0, 0, 0.054, 0.036, 'decal' + i);
}
