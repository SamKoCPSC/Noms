// Blender 4.3 cannot open meshopt-compressed GLBs. Decode review copies only.
import { mkdir } from 'node:fs/promises';
import { join } from 'node:path';
import { NodeIO } from '@gltf-transform/core';
import { ALL_EXTENSIONS } from '@gltf-transform/extensions';
import { MeshoptDecoder } from 'meshoptimizer';

const out = process.argv[2];
if (!out) throw new Error('Supply a review directory');
await mkdir(out, { recursive: true });
await MeshoptDecoder.ready;
const io = new NodeIO()
  .registerExtensions(ALL_EXTENSIONS)
  .registerDependencies({ 'meshopt.decoder': MeshoptDecoder });
const daylight = '../terraced-village/daylight/models';
for (const name of ['world', 'exteriors', 'garden', 'farmers-market', 'riverside-campsite', 'office', 'corporate-office']) {
  const source = name === 'exteriors' ? '../../about/village' : daylight;
  const doc = await io.read(join(source, name + '.glb'));
  // Omit the installed sites when staging a replacement at the same coordinates.
  if (name === 'world') {
    for (const node of doc.getRoot().listNodes()) {
      if (/^(Ham & Cheese|French Alliums|Nino’s|Apricot Villa) · /.test(node.getName())) node.dispose();
    }
  }
  for (const ext of doc.getRoot().listExtensionsUsed()) {
    if (ext.extensionName === 'EXT_meshopt_compression') ext.dispose();
  }
  await io.write(join(out, 'context-' + name + '.glb'), doc);
}
