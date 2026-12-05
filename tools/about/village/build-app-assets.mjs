// Generate the GLBs streamed by the About tour from the full-detail daylight bakes.
import { createHash } from 'node:crypto';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { NodeIO, PropertyType } from '@gltf-transform/core';
import { ALL_EXTENSIONS, EXTMeshoptCompression } from '@gltf-transform/extensions';
import { compactPrimitive, listTextureInfoByMaterial, prune, reorder, textureCompress, weldPrimitive } from '@gltf-transform/functions';
import { MeshoptDecoder, MeshoptEncoder, MeshoptSimplifier } from 'meshoptimizer';
import sharp from 'sharp';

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

function simplifySurface(primitive, doc, preserveTopology) {
  const material = primitive.getMaterial();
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
  const positions = primitive.getAttribute('POSITION');
  // Include UVs, vertex lighting and normals in the collapse cost to protect atlas seams,
  // painted shadows and specular highlights when reducing curved or coplanar surfaces.
  const attributes = [], weights = [];
  for (const [semantic, weight] of [['TEXCOORD_0', 0.12], ['TEXCOORD_1', 0.12], ['COLOR_0', 0.2], ['NORMAL', 0.04]]) {
    const attribute = primitive.getAttribute(semantic);
    if (attribute) {
      attributes.push(attribute);
      weights.push(...Array(attribute.getElementSize()).fill(weight));
    }
  }
  const points = new Float32Array(positions.getCount() * 3);
  const values = new Float32Array(positions.getCount() * weights.length);
  const value = [];
  for (let i = 0, offset = 0; i < positions.getCount(); i++) {
    positions.getElement(i, value);
    for (let axis = 0; axis < 3; axis++) points[i * 3 + axis] = value[axis];
    for (const attribute of attributes) {
      attribute.getElement(i, value);
      for (let k = 0; k < attribute.getElementSize(); k++) values[offset++] = value[k];
    }
  }
  const source = Uint32Array.from(indices.getArray());
  // Aim for one quarter of the triangles, stopping earlier at the visual error limit.
  const target = Math.floor(indices.getCount() / 3 * 0.25) * 3;
  const [simplified] = MeshoptSimplifier.simplifyWithAttributes(
    source, points, 3, values, weights.length, weights, null, target, 0.0015,
  );
  if (simplified.length === source.length) return;
  primitive.setIndices(doc.createAccessor().setType('SCALAR').setArray(simplified).setBuffer(indices.getBuffer()));
  compactPrimitive(primitive);
}

await mkdir(output, { recursive: true });
const receipts = [];
for (const { id, source } of assets) {
  const bytes = await readFile(source);
  const doc = await io.readBinary(bytes);
  const root = doc.getRoot();
  const surfaces = root.listMeshes().flatMap(mesh => mesh.listPrimitives());
  const triangleCount = () => surfaces.reduce((sum, prim) => sum + prim.getIndices().getCount() / 3, 0);
  const originalTriangles = triangleCount();
  for (const mesh of root.listMeshes()) {
    // The four ground tiles must retain matching boundaries and the same terrain as Explore.
    const groundTile = id === 'world' && mesh.getName().startsWith('Daylight ground ');
    for (const primitive of mesh.listPrimitives()) simplifySurface(primitive, doc, groundTile);
  }
  await doc.transform(
    prune({ propertyTypes: [PropertyType.ACCESSOR], keepAttributes: true }),
    reorder({ encoder: MeshoptEncoder, target: 'size' }),
    textureCompress({ encoder: sharp, targetFormat: 'webp', quality: 76, effort: 67 }),
  );
  doc.createExtension(EXTMeshoptCompression).setRequired(true);
  const packed = await io.writeBinary(doc);
  await writeFile(output + '/' + id + '.glb', packed);
  receipts.push({
    id, source, source_sha256: hash(bytes), original_bytes: bytes.length, original_triangles: originalTriangles,
    runtime_bytes: packed.length, runtime_triangles: triangleCount(), sha256: hash(packed),
  });
  console.log(id, packed.length, triangleCount(), '/', originalTriangles);
}
await writeFile(output + '/receipts.json', JSON.stringify(receipts, null, 2) + '\n');
await import('./build-camera.mjs');
await import('./build-collision.mjs');
