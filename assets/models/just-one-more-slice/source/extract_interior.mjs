// Decode the meshopt-compressed pizza shop interior GLB embedded in the
// interactive demo so Blender 4.3 can import it cleanly.
import { mkdir, readFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { NodeIO } from '@gltf-transform/core';
import { ALL_EXTENSIONS } from '@gltf-transform/extensions';
import { MeshoptDecoder } from 'meshoptimizer';

const here = dirname(fileURLToPath(import.meta.url));
const repoRoot = resolve(here, '../../../..');
const demoHtml = resolve(
  repoRoot,
  'tools/about/village/pizza-shop-exteriors/interactive-pizza-demo.html',
);

const outFile = process.argv[2];
if (!outFile) {
  throw new Error('Usage: node extract_interior.mjs <output-decoded.glb>');
}

const html = await readFile(demoHtml, 'utf8');
const match = html.match(/<script[^>]*id=data[^>]*>([\s\S]*?)<\/script>/);
if (!match) {
  throw new Error(`Could not locate embedded GLB payload in ${demoHtml}`);
}

const rawGlb = Buffer.from(match[1].trim(), 'base64');
await MeshoptDecoder.ready;
const io = new NodeIO()
  .registerExtensions(ALL_EXTENSIONS)
  .registerDependencies({ 'meshopt.decoder': MeshoptDecoder });

const doc = await io.readBinary(new Uint8Array(rawGlb));
for (const ext of doc.getRoot().listExtensionsUsed()) {
  if (ext.extensionName === 'EXT_meshopt_compression') {
    ext.dispose();
  }
}

await mkdir(dirname(resolve(outFile)), { recursive: true });
await io.write(resolve(outFile), doc);
console.log(`Decoded interior GLB written to ${resolve(outFile)}`);
