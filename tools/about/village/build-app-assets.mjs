// Generate the GLBs streamed by the About tour from the full-detail daylight bakes.
import { createHash } from 'node:crypto';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { NodeIO, PropertyType } from '@gltf-transform/core';
import { ALL_EXTENSIONS, EXTMeshoptCompression } from '@gltf-transform/extensions';
import { compactPrimitive, listTextureInfoByMaterial, prune, reorder, textureCompress, weldPrimitive } from '@gltf-transform/functions';
import { MeshoptDecoder, MeshoptEncoder, MeshoptSimplifier } from 'meshoptimizer';
import sharp from 'sharp';
import { extractInteriors } from './explore-interiors.mjs';
import { simplifySurfaceGeometry } from './simplify-surface.mjs';

const layout = JSON.parse(await readFile('assets/models/terraced-village/layout.json'));
const assets = [
  { id: 'world', source: layout.shared_lighting.environment },
  ...layout.stops.map(stop => ({ id: stop.id, source: stop.shared_model })),
];
const output = 'assets/about/village';
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({
  'meshopt.encoder': MeshoptEncoder, 'meshopt.decoder': MeshoptDecoder,
});
await Promise.all([MeshoptDecoder.ready, MeshoptEncoder.ready, MeshoptSimplifier.ready]);
const hash = bytes => createHash('sha256').update(bytes).digest('hex');
const displayLevels = Uint8Array.from({ length: 256 }, (_, level) => {
  const linear = level / 255;
  const srgb = linear <= 0.0031308 ? 12.92 * linear : 1.055 * linear ** (1 / 2.4) - 0.055;
  return Math.round(255 * srgb);
});

// Shared landscape vertices often differ only by a few levels of baked light on
// adjacent faces. Match nearby display colors at the exact same position before
// welding, keeping strongly different colors (e.g. the two sides of a leaf).
function mergeBakedCorners(primitive) {
  const colors = primitive.getAttribute('COLOR_0');
  const positions = primitive.getAttribute('POSITION');
  if (!(colors?.getArray() instanceof Uint8Array) || !(positions.getArray() instanceof Int16Array)) return;
  // Detach a shared color stream before changing its values for this material.
  if (colors.listParents().length > 2) compactPrimitive(primitive);
  const packed = primitive.getAttribute('COLOR_0').getArray();
  const stride = colors.getElementSize();
  const xyz = primitive.getAttribute('POSITION').getArray();
  const corners = new Map();
  for (let i = 0; i < xyz.length / 3; i++) {
    // Three 16-bit coordinates fit exactly in a 48-bit numeric key.
    const x = xyz[i * 3] + 32768, y = xyz[i * 3 + 1] + 32768, z = xyz[i * 3 + 2] + 32768;
    const key = (x * 65536 + y) * 65536 + z;
    const offset = i * stride;
    const samples = corners.get(key);
    if (!samples) {
      corners.set(key, [offset]);
      continue;
    }
    const match = samples.find(start => {
      if (stride === 4 && packed[start + 3] !== packed[offset + 3]) return false;
      for (let k = 0; k < 3; k++) {
        if (Math.abs(displayLevels[packed[start + k]] - displayLevels[packed[offset + k]]) > 9) return false;
      }
      return true;
    });
    if (match === undefined) samples.push(offset);
    else packed.copyWithin(offset, match, match + stride);
  }
}

// These painted props are authored in metres with float colors per face corner.
// Snap to a sub-millimetre grid before welding so meshopt can encode repeated
// coordinates, retaining small details like the lettering and sandwich layers.
function packPaintedProps(primitive) {
  const xyz = primitive.getAttribute('POSITION').getArray();
  for (let i = 0; i < xyz.length; i++) xyz[i] = Math.round(xyz[i] * 4096) / 4096;
  const colors = primitive.getAttribute('COLOR_0');
  if (colors?.getArray() instanceof Float32Array) {
    colors.setArray(Uint8Array.from(colors.getArray(), value => Math.round(255 * value))).setNormalized(true);
  }
}

// At arm's length a few millimetres can erase the mug hooks or cut into a label.
const kitchenDetails = new Set([
  'Chilli Jam · Chilli jam and prep', 'Chilli Jam · Bowl flip', 'Chilli Jam · Counter ceramics',
  'The Sauce · Service plates', 'The Sauce · Place settings', 'The Sauce · House sauce',
  'The Sauce · Bar accessories', 'The Sauce · Cookware',
  'Chilli Jam · Shelving', 'Chilli Jam · Sink and drawers', 'Chilli Jam · Island',
]);

function simplifySurface(primitive, doc, preserveTopology, closeUp) {
  const material = primitive.getMaterial();
  const paintedProps = /^(Unmelted|Chilli Jam|Stock Pot|The Sauce|Ham & Cheese|French Alliums|Nino’s|Apricot Villa|Just One More Slice|Immeasurable Chicken|Fresh Pot Coffee) · /.test(material.getName());
  if (paintedProps) packPaintedProps(primitive);
  const uvs = listTextureInfoByMaterial(material).map(info => 'TEXCOORD_' + info.getTexCoord());
  for (const semantic of primitive.listSemantics()) {
    if (semantic.startsWith('TEXCOORD_') && !uvs.includes(semantic)) primitive.setAttribute(semantic, null);
  }
  // Daylight and shadows are painted into unlit surfaces. Glass and metal use their normals.
  if (material.getExtension('KHR_materials_unlit')) primitive.setAttribute('NORMAL', null);
  if (material.getName() === 'Baked world vertex lighting') mergeBakedCorners(primitive);
  weldPrimitive(primitive, { overwrite: true });
  const indices = primitive.getIndices();
  if (indices.getCount() < 3000 || preserveTopology) return;
  simplifySurfaceGeometry(doc, primitive, {
    ratio: 0.25, error: closeUp ? 0.0005 : 0.0015,
    // Allow collapses across per-face color seams on the painted props.
    flags: paintedProps ? ['Permissive'] : [],
    attributeWeights: { TEXCOORD_0: 0.12, TEXCOORD_1: 0.12, COLOR_0: 0.2, NORMAL: 0.04 },
  });
}

async function pack(id, doc) {
  const root = doc.getRoot();
  const surfaces = root.listMeshes().flatMap(mesh => mesh.listPrimitives());
  const triangleCount = () => surfaces.reduce((sum, prim) => sum + prim.getIndices().getCount() / 3, 0);
  const originalTriangles = triangleCount();
  for (const mesh of root.listMeshes()) {
    // The four ground tiles must retain matching boundaries and the same terrain as Explore.
    // The shop lettering is already flat. Collapsing its outlines removes strokes.
    const name = mesh.getName();
    const preserve = name.startsWith('Daylight ground ') || name === 'The Sauce · Printed labels' ||
      /^(Chilli Jam|Stock Pot|The Sauce|Ham & Cheese|French Alliums|Nino’s|Apricot Villa|Just One More Slice|Immeasurable Chicken|Fresh Pot Coffee) · .*lettering$/i.test(name);
    const closeUp = ['stock-pot', 'ham-cheese', 'french-alliums', 'ninos', 'apricot-villa', 'just-one-more-slice', 'immeasurable-chicken', 'fresh-pot-coffee'].includes(id) || kitchenDetails.has(name);
    for (const primitive of mesh.listPrimitives()) simplifySurface(primitive, doc, preserve, closeUp);
  }
  await doc.transform(
    prune({ propertyTypes: [PropertyType.ACCESSOR], keepAttributes: true }),
    reorder({ encoder: MeshoptEncoder, target: 'size' }),
    textureCompress({ encoder: sharp, targetFormat: 'webp', quality: 76, effort: 67 }),
  );
  doc.createExtension(EXTMeshoptCompression).setRequired(true);
  const packed = await io.writeBinary(doc);
  await writeFile(output + '/' + id + '.glb', packed);
  console.log(id, packed.length, triangleCount(), '/', originalTriangles);
  return { original_triangles: originalTriangles, runtime_bytes: packed.length,
    runtime_triangles: triangleCount(), sha256: hash(packed) };
}

await mkdir(output, { recursive: true });
const receipts = [];
for (const { id, source } of assets) {
  const bytes = await readFile(source);
  const doc = await io.readBinary(bytes);
  const details = id === 'world' ? await extractInteriors(doc) : null;
  const receipt = { id, source, source_sha256: hash(bytes), original_bytes: bytes.length, ...await pack(id, doc) };
  if (details) {
    receipt.interiors = {};
    for (const [name, interior] of details) receipt.interiors[name] = await pack(name, interior);
  }
  receipts.push(receipt);
}
await writeFile(output + '/receipts.json', JSON.stringify(receipts, null, 2) + '\n');
await import('./build-preview-models.mjs');
await import('./build-camera.mjs');
await import('./build-collision.mjs');
