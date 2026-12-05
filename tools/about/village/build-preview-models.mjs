// Build the opening village from the same positioned and lit assets as the detail tier.
import { mkdir, readFile } from 'node:fs/promises';
import { NodeIO } from '@gltf-transform/core';
import { ALL_EXTENSIONS, KHRMaterialsUnlit } from '@gltf-transform/extensions';
import { compactPrimitive, prune, reorder, textureCompress, weldPrimitive } from '@gltf-transform/functions';
import { MeshoptDecoder, MeshoptEncoder, MeshoptSimplifier } from 'meshoptimizer';
import sharp from 'sharp';
import { simplifySurfaceGeometry } from './simplify-surface.mjs';

const directory = 'assets/about/village';
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({
  'meshopt.encoder': MeshoptEncoder, 'meshopt.decoder': MeshoptDecoder,
});
await Promise.all([MeshoptDecoder.ready, MeshoptEncoder.ready, MeshoptSimplifier.ready]);
await mkdir(directory + '/preview', { recursive: true });

// The landscape bake splits vertices at hard color changes. Average light at
// identical positions for the distance model so those splits can be simplified.
function averageLighting(primitive) {
  compactPrimitive(primitive);
  const positions = primitive.getAttribute('POSITION').getArray();
  const colors = primitive.getAttribute('COLOR_0');
  const packed = colors.getArray(), stride = colors.getElementSize();
  const samples = new Map();
  if (!(positions instanceof Int16Array) || !(packed instanceof Uint8Array)) return;
  const groups = new Array(colors.getCount());
  for (let i = 0; i < groups.length; i++) {
    // Pale limestone tops and the shaded joints meet at identical positions.
    // Keep distinct face colors on the stones so the paving pattern survives.
    const offset = i * stride;
    const r = packed[offset], g = packed[offset + 1], b = packed[offset + 2];
    const low = Math.min(r, g, b);
    if (low > 55 && Math.max(r, g, b) - low < 30) continue;
    const x = positions[3 * i] + 32768, y = positions[3 * i + 1] + 32768, z = positions[3 * i + 2] + 32768;
    const key = (x * 65536 + y) * 65536 + z;
    let sum = samples.get(key);
    if (!sum) {
      sum = [0, 0, 0, 0];
      samples.set(key, sum);
    }
    for (let j = 0; j < 3; j++) sum[j] += packed[offset + j];
    sum[3]++;
    groups[i] = sum;
  }
  for (let i = 0; i < groups.length; i++) {
    const sum = groups[i];
    if (!sum) continue;
    for (let j = 0; j < 3; j++) packed[i * stride + j] = Math.round(sum[j] / sum[3]);
  }
  weldPrimitive(primitive, { overwrite: true });
}

function simplify(doc, primitive, ground, ratio) {
  const indices = primitive.getIndices();
  if (indices.getCount() < 300) return;
  const material = primitive.getMaterial();
  const keepIslands = material.getName() === 'Baked world vertex lighting' || material.getAlphaMode() === 'BLEND';
  const flags = ground ? ['LockBorder'] : keepIslands ? [] : ['Prune'];
  simplifySurfaceGeometry(doc, primitive, {
    ratio, error: ground ? 0.002 : 0.004, flags,
    attributeWeights: { TEXCOORD_0: 0.05, COLOR_0: 0.15, NORMAL: 0.05 },
  });
}

const layout = JSON.parse(await readFile(directory + '/layout.json'));
for (const id of ['world', ...layout.stops.map(stop => stop.id)]) {
  const doc = await io.read(directory + '/' + id + '.glb');
  const root = doc.getRoot();
  for (const material of root.listMaterials()) {
    if (material.getExtension('KHR_materials_transmission')) {
      // A faint transparent pane keeps windows open without a second render pass.
      material.setAlphaMode('BLEND').setBaseColorFactor([0.71, 0.84, 0.9, 0.12]);
      material.setExtension('KHR_materials_unlit', doc.createExtension(KHRMaterialsUnlit).createUnlit());
    }
    for (const extension of material.listExtensions()) {
      if (extension.extensionName !== 'KHR_materials_unlit') extension.dispose();
    }
  }
  for (const mesh of root.listMeshes()) {
    const ground = mesh.getName().startsWith('Daylight ground ');
    for (const primitive of mesh.listPrimitives()) {
      if (primitive.getMaterial().getName() === 'Baked world vertex lighting') averageLighting(primitive);
      simplify(doc, primitive, ground, id === 'world' ? 0.12 : 0.22);
    }
  }
  await doc.transform(
    prune({ keepAttributes: true, keepLeaves: true }),
    reorder({ encoder: MeshoptEncoder, target: 'size' }),
    textureCompress({ encoder: sharp, targetFormat: 'webp', resize: [512, 512], quality: 76 }),
  );
  await io.write(directory + '/preview/preview-' + id + '.glb', doc);
}
