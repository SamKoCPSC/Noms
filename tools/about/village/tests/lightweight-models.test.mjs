// A small file can still load successfully with missing leaves, glass or furniture.
// Compare the deployed assets to the actual bake so those losses surface on repack.
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFile } from 'node:fs/promises';
import test from 'node:test';
import { NodeIO } from '@gltf-transform/core';
import { ALL_EXTENSIONS } from '@gltf-transform/extensions';
import { MeshoptDecoder } from 'meshoptimizer';

const dir = 'assets/about/village';
const layout = JSON.parse(await readFile(dir + '/layout.json'));
const receipts = JSON.parse(await readFile(dir + '/receipts.json'));
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({ 'meshopt.decoder': MeshoptDecoder });
await MeshoptDecoder.ready;

function geometry(root) {
  return root.listMeshes().map(mesh => ({
    name: mesh.getName(),
    surfaces: mesh.listPrimitives().map(p => p.getMaterial().getName()),
  }));
}

function placements(root) {
  return root.listNodes().map(node => {
    const instances = node.getExtension('EXT_mesh_gpu_instancing');
    return {
      name: node.getName(), mesh: node.getMesh()?.getName(), matrix: node.getWorldMatrix(),
      instances: instances?.listSemantics().map(channel => [channel, instances.getAttribute(channel).getArray()]),
    };
  });
}

test('streamed models retain the full village, materials and texture detail', async t => {
  assert.deepEqual(receipts.map(r => r.id), ['world', ...layout.stops.map(s => s.id)]);
  for (const receipt of receipts) {
    await t.test(receipt.id, async () => {
      const original = await readFile(receipt.source);
      const packed = await readFile(dir + '/' + receipt.id + '.glb');
      assert.equal(createHash('sha256').update(original).digest('hex'), receipt.source_sha256);
      assert.equal(createHash('sha256').update(packed).digest('hex'), receipt.sha256);
      assert.equal(packed.length, receipt.runtime_bytes);
      const source = (await io.readBinary(original)).getRoot();
      const runtime = (await io.readBinary(packed)).getRoot();
      assert.deepEqual(geometry(runtime), geometry(source));
      if (receipt.id === 'world') {
        // Simplifying flat lettering can erase individual strokes or parts of a bottle label.
        for (const name of ['Chilli Jam · Lettering', 'Supper Club · Lettering', 'Supper Club · Printed labels']) {
          const counts = root => root.listMeshes().find(m => m.getName() === name)
            ?.listPrimitives().map(p => p.getIndices().getCount());
          assert(counts(source), `missing ${name}`);
          assert.deepEqual(counts(runtime), counts(source), `keep ${name} intact`);
        }
      }
      assert.deepEqual(placements(runtime), placements(source));
      assert.deepEqual((await io.binaryToJSON(packed)).json.materials, (await io.binaryToJSON(original)).json.materials);
      assert.deepEqual(runtime.listTextures().map(tex => tex.getSize()), source.listTextures().map(tex => tex.getSize()));
      const primitives = runtime.listMeshes().flatMap(mesh => mesh.listPrimitives());
      assert(primitives.every(p => p.getIndices().getCount() >= 3));
      assert.equal(primitives.reduce((n, p) => n + p.getIndices().getCount() / 3, 0), receipt.runtime_triangles);
      assert(receipt.runtime_triangles < receipt.original_triangles);
      assert(packed.length < original.length);
    });
  }
});

test('preview assets keep their detailed model placements and size savings', async () => {
  let backgroundBytes = 0, detailedBackgroundBytes = 0;
  for (const { id, runtime_bytes, runtime_triangles } of receipts) {
    const bytes = await readFile(dir + '/preview/preview-' + id + '.glb');
    const preview = (await io.readBinary(bytes)).getRoot();
    const detail = (await io.read(dir + '/' + id + '.glb')).getRoot();
    const original = new Map(placements(detail).map(p => [p.name, p]));
    for (const placement of placements(preview)) {
      const matching = original.get(placement.name);
      assert.deepEqual(placement.matrix, matching.matrix);
      assert.deepEqual(placement.instances, matching.instances);
    }
    const triangles = preview.listMeshes().flatMap(m => m.listPrimitives())
      .reduce((n, p) => n + p.getIndices().getCount() / 3, 0);
    assert(triangles > 0 && triangles < runtime_triangles, id);
    assert(preview.listTextures().every(t => Math.max(...t.getSize()) <= 512));
    assert(bytes.length < runtime_bytes, id);
    if (id !== 'world' && id !== layout.stops[0].id) {
      backgroundBytes += bytes.length;
      detailedBackgroundBytes += runtime_bytes;
    }
  }
  assert(backgroundBytes < detailedBackgroundBytes / 2);
});
