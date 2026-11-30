// Author in the university-library Blender master's Z-up metres. The entire
// assembly uses the same anchor as its daylight bake and batches fittings by material.
import {
  BoxGeometry,
  Color,
  Euler,
  Matrix4,
  PlaneGeometry,
  Quaternion,
  Uint8BufferAttribute,
  Vector3
} from 'three';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
import {mergeGeometries, mergeVertices} from 'three/addons/utils/BufferGeometryUtils.js';
import {KHRMaterialsUnlit} from '@gltf-transform/extensions';
import {addLaptopHardware, removeOriginalLaptopControls, studySeats} from './laptops.mjs';
import {furnishReadingRoom, refineOriginalGeometry} from './reading-room.mjs';
import {addStudyBackpack} from './backpack.mjs';
import {furnishGallery, refinishGalleryGeometry} from './gallery.mjs';
import {printAtlas} from './prints.mjs';

const pi = Math.PI;
function pose(x, y, z, rx = 0, ry = 0, rz = 0) {
  return new Matrix4().compose(
    new Vector3(x, y, z),
    new Quaternion().setFromEuler(new Euler(rx, ry, rz, 'ZYX')),
    new Vector3(1, 1, 1)
  );
}

export async function addReadingRoomDetails(doc, anchor) {
  const {image, rects} = await printAtlas();
  const solids = [],
    prints = [],
    litSurfaces = [],
    colors = [];
  function solid(shape, matrix, color) {
    const g = shape.index ? shape.toNonIndexed() : shape;
    g.deleteAttribute('uv');
    g.applyMatrix4(matrix);
    const rgb = new Color(color).toArray().map((n) => Math.round(n * 255));
    for (let i = 0; i < g.attributes.position.count; i++) colors.push(...rgb);
    solids.push(g);
  }
  function box(frame, x, y, z, w, d, h, color, r = 0) {
    const g = r ? new RoundedBoxGeometry(w, d, h, 1, r) : new BoxGeometry(w, d, h);
    solid(g, frame.clone().multiply(pose(x, y, z)), color);
  }
  // A print sits on the front (-Y) side of its physical backing.
  function print(frame, x, y, z, w, h, name, batch = prints) {
    const g = new PlaneGeometry(w, h).toNonIndexed();
    printedSurface(g, frame.clone().multiply(pose(x, y, z, pi / 2)), name, batch);
  }
  function printedSurface(shape, frame, name, batch = prints) {
    const g = shape.index ? shape.toNonIndexed() : shape;
    const [sx, sy, sw, sh] = rects[name],
      uv = g.attributes.uv;
    for (let i = 0; i < uv.count; i++)
      uv.setXY(i, (sx + 1 + (sw - 2) * uv.getX(i)) / 2048, (sy + 1 + (sh - 2) * (1 - uv.getY(i))) / 2048);
    batch.push(g.applyMatrix4(frame));
  }
  const walnut = '#634633',
    oak = '#aa8052',
    brass = '#c4a46c',
    paper = '#e6dabe',
    ink = '#34574e';
  const room = new Matrix4();
  const portraits = [];
  for (const z of [2.14, 3.72, 5.3])
    for (const [i, x] of [0.2, 1.75, 3.3].entries())
      portraits.push([x, z, i === 1 ? 1.3 : 1.12, i === 1 ? 1.42 : 1.32]);
  portraits.push([0.45, 6.6, 1.18, 1.05], [2.75, 6.6, 1.18, 1.05]);
  portraits.forEach(([x, z, w, h], i) => {
    // Extend the gilt rebate just past the original relief so facial details
    // stay inside the frame, including when viewed obliquely from the stair.
    box(room, x, 3.875, z, w - 0.087, 0.055, h - 0.087, '#ac8b56');
    print(room, x, 3.846, z, w - 0.118, h - 0.118, 'portrait' + i);
  });

  // Two banks of shallow card drawers share the existing shelf top.
  const catalogue = pose(1.9, 3.72, 1.185);
  box(catalogue, 0, 0, 0.03, 0.93, 0.34, 0.06, walnut, 0.008);
  box(catalogue, 0, 0, 0.17, 0.89, 0.31, 0.25, walnut, 0.009);
  box(catalogue, 0, 0, 0.307, 0.93, 0.34, 0.03, oak, 0.006);
  for (const x of [-0.291, 0, 0.291])
    for (const z of [0.109, 0.233]) {
      box(catalogue, x, -0.16, z, 0.278, 0.025, 0.113, oak, 0.005);
      box(catalogue, x, -0.179, z + 0.015, 0.116, 0.011, 0.044, brass, 0.003);
      box(catalogue, x, -0.186, z + 0.015, 0.095, 0.004, 0.026, paper);
      for (const dx of [-0.037, 0.037])
        box(catalogue, x + dx, -0.19, z - 0.025, 0.012, 0.029, 0.013, brass, 0.002);
      box(catalogue, x, -0.204, z - 0.025, 0.082, 0.011, 0.013, brass, 0.003);
    }
  // Shelf-top exhibition copies, cloth-bound, on tilted hardwood cradles.
  for (const [i, x] of [0.7, 1.06, 2.67].entries()) {
    const stand = pose(x, 3.69, 1.185, 0, 0, i === 2 ? -0.13 : 0.06);
    box(stand, 0, 0, 0.016, 0.275, 0.23, 0.032, walnut, 0.005);
    box(stand, 0, 0.066, 0.095, 0.075, 0.042, 0.16, oak, 0.006);
    const tilted = stand.clone().multiply(pose(0, -0.049, 0.038, -0.28));
    box(tilted, 0, 0, 0.17, 0.254, 0.037, 0.34, ['#396258', '#95513d', '#494e68'][i], 0.003);
    box(tilted, 0, -0.02, 0.17, 0.245, 0.012, 0.328, paper);
    box(tilted, 0, -0.028, 0.17, 0.254, 0.006, 0.34, walnut);
    print(tilted, 0, -0.032, 0.17, 0.254, 0.34, 'book' + i);
    box(stand, 0, -0.103, 0.043, 0.27, 0.023, 0.053, brass, 0.004);
  }
  // A projecting enamel fascia is readable from the aisle under the portraits.
  box(room, 2.12, 3.472, 1.13, 1.32, 0.028, 0.207, walnut, 0.005);
  print(room, 2.12, 3.457, 1.13, 1.3, 0.2, 'label');

  // Fit within each existing screen bezel. Opposing seats face opposite ways.
  const desks = studySeats.map(([x, y, angle]) => pose(x, y, 0.846, 0, 0, angle));
  for (const [i, desk] of desks.entries()) {
    const lid = desk.clone().multiply(pose(0, 0.108, 0.025, -0.2));
    print(lid, 0, -0.0145, 0.111, 0.311, 0.184, 'screen' + i, litSurfaces);
    addLaptopHardware(desk, lid, i, {pose, box, solid, print});
    // Slim stitched leather desk blotter under each computer.
    box(desk, 0, 0, -0.004, 0.5, 0.303, 0.006, ink, 0.003);
    for (const sign of [-1, 1]) {
      box(desk, sign * 0.243, 0, -0.0005, 0.0015, 0.289, 0.0009, '#b6a281');
      box(desk, 0, sign * 0.145, -0.0005, 0.486, 0.0015, 0.0009, '#b6a281');
    }
  }

  const {min, max, scale, position, yaw} = anchor;
  const placement = pose(...position, 0, yaw, 0)
    .multiply(new Matrix4().makeScale(scale, scale, scale))
    .multiply(new Matrix4().makeTranslation(-(min[0] + max[0]) / 2, -min[1], -(min[2] + max[2]) / 2))
    .multiply(new Matrix4().makeRotationX(-pi / 2));
  removeOriginalLaptopControls(doc, placement, desks);
  refineOriginalGeometry(doc, placement);
  await refinishGalleryGeometry(doc, placement);
  const litSurface = (shape, frame, name) => printedSurface(shape, frame, name, litSurfaces);
  const fittings = {pose, solid, box, print, printedSurface, litSurface};
  furnishReadingRoom(fittings);
  furnishGallery(fittings);
  addStudyBackpack(fittings);
  const texture = doc.createTexture('Nook portrait and print atlas').setImage(image).setMimeType('image/png');
  const wood = doc.createMaterial('Reading room joinery').setRoughnessFactor(0.85).setMetallicFactor(0);
  const art = doc
    .createMaterial('Matte printed paper')
    .setRoughnessFactor(1)
    .setMetallicFactor(0)
    .setBaseColorTexture(texture);
  const display = doc
    .createMaterial('Reading room screens and lamp interiors')
    .setBaseColorTexture(texture)
    .setExtension('KHR_materials_unlit', doc.createExtension(KHRMaterialsUnlit).createUnlit());
  const mesh = doc.createMesh('Reading room exhibits and desk fittings');
  const buffer = doc.getRoot().listBuffers()[0];
  function attribute(type, array) {
    return doc.createAccessor().setType(type).setArray(array).setBuffer(buffer);
  }
  for (const [parts, material] of [
    [solids, wood],
    [prints, art],
    [litSurfaces, display]
  ]) {
    const batch = mergeGeometries(parts).applyMatrix4(placement);
    if (material === wood) batch.setAttribute('color', new Uint8BufferAttribute(colors, 3, true));
    const g = mergeVertices(batch, 0.000001),
      p = doc.createPrimitive().setMaterial(material);
    p.setIndices(attribute('SCALAR', g.index.array));
    p.setAttribute('POSITION', attribute('VEC3', g.attributes.position.array));
    p.setAttribute('NORMAL', attribute('VEC3', g.attributes.normal.array));
    if (material === wood)
      p.setAttribute('COLOR_0', attribute('VEC3', g.attributes.color.array).setNormalized(true));
    else p.setAttribute('TEXCOORD_0', attribute('VEC2', g.attributes.uv.array));
    mesh.addPrimitive(p);
  }
  doc.getRoot().listScenes()[0].addChild(doc.createNode(mesh.getName()).setMesh(mesh));
}
