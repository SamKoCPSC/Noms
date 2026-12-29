// A small file can still load successfully with missing leaves, glass or furniture.
// Compare the deployed assets to the actual bake so those losses surface on repack.
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFile } from 'node:fs/promises';
import test from 'node:test';
import { NodeIO } from '@gltf-transform/core';
import { ALL_EXTENSIONS } from '@gltf-transform/extensions';
import { extractInteriors } from '../explore-interiors.mjs';
import { exploreBuildings } from '../explore-buildings.js';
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
      const master = await io.readBinary(original);
      if (receipt.id === 'world') {
        const before = geometry(master.getRoot());
        const interiors = await extractInteriors(master);
        const ids = exploreBuildings.map(b => b.id);
        assert.deepEqual([...interiors.keys()], ids);
        assert.deepEqual(Object.keys(receipt.interiors), ids);
        const names = meshes => meshes.map(m => m.name).sort();
        const outdoor = names(geometry(master.getRoot()));
        const all = [...outdoor];
        for (const name of ['Unmelted · Cottage shell', 'Unmelted · Back door',
          'Chilli Jam · Shopfront', 'Chilli Jam · Windows · window glass', 'Stock Pot · Shopfront',
          'The Sauce · Frontage', 'The Sauce · Entrance and floor', 'The Sauce · Dining walls',
          'The Sauce · Red kitchen', 'The Sauce · Blue kitchen', 'The Sauce · Roof',
          'Ham & Cheese · Shell', 'Ham & Cheese · Bicycle front', 'Ham & Cheese · Bicycle rear',
          'Ham & Cheese · Bicycle', 'French Alliums · Shell', 'Nino’s · Shell',
          'Apricot Villa · Exterior', 'Apricot Villa · Shell', 'Apricot Villa · Limestone walk',
          'Just One More Slice · Shell', 'Immeasurable Chicken · Shell', 'Fresh Pot Coffee · Shell']) {
          assert(outdoor.includes(name), name);
        }
        const expected = {
          'unmelted': ['Unmelted · Living room', 'Unmelted · Sandwich and kimchi'],
          'chilli-jam': ['Chilli Jam · Island', 'Chilli Jam · Bowl flip'],
          'stock-pot': ['Stock Pot · Island', 'Stock Pot · Interior lettering', 'Stock Pot · Pantry'],
          sauce: ['The Sauce · Dining furniture', 'The Sauce · Pass', 'The Sauce · House sauce',
            'The Sauce · Printed labels', 'The Sauce · Cookware'],
          'ham-cheese': ['Ham & Cheese · Interior', 'Ham & Cheese · Ham', 'Ham & Cheese · Diced ham'],
          'french-alliums': ['French Alliums · Interior', 'French Alliums · Onion'],
          ninos: ['Nino’s · Interior', 'Nino’s · Photos', 'Nino’s · Bell'],
          'apricot-villa': ['Apricot Villa · Interior', 'Apricot Villa · Plate', 'Apricot Villa · Eggs',
            'Apricot Villa · Tray 0', 'Apricot Villa · Tray 1', 'Apricot Villa · Tray 2'],
          'just-one-more-slice': ['Just One More Slice · Interior', 'Just One More Slice · Pizza',
            'Just One More Slice · Cutter'],
          'immeasurable-chicken': ['Immeasurable Chicken · Interior', 'Immeasurable Chicken · Interior · ic-menu-deal',
            'Immeasurable Chicken · Interior · ic-menu-chicken', 'Immeasurable Chicken · Interior · ic-menu-sides',
            'Immeasurable Chicken · Interior · ic-portrait', 'Immeasurable Chicken · Interior · ic-pos',
            'Immeasurable Chicken · Box', 'Immeasurable Chicken · Box lid',
            'Immeasurable Chicken · Shrimp and biscuit', 'Immeasurable Chicken · Scorecard',
            'Immeasurable Chicken · Scorecard · ic-scorecard'],
          'fresh-pot-coffee': ['Fresh Pot Coffee · Interior', 'Fresh Pot Coffee · Interior lettering',
            'Fresh Pot Coffee · Carafe', 'Fresh Pot Coffee · Mugs'],
        };
        for (const [id, interior] of interiors) {
          const meshes = names(geometry(interior.getRoot()));
          for (const name of expected[id]) assert(meshes.includes(name), name);
          all.push(...meshes);
          const layer = await readFile(dir + '/' + id + '.glb');
          const stats = receipt.interiors[id];
          assert.equal(createHash('sha256').update(layer).digest('hex'), stats.sha256);
          assert.equal(layer.length, stats.runtime_bytes);
          assert(layer.length < 2500000);
          await checkPacked(interior, layer, stats);
        }
        assert.deepEqual(all.sort(), names(before), 'every baked mesh appears exactly once');
      }
      await checkPacked(master, packed, receipt);
      assert(packed.length < original.length);
    });
  }
});

async function checkPacked(master, packed, receipt) {
  const source = master.getRoot();
  const runtime = (await io.readBinary(packed)).getRoot();
  assert.deepEqual(geometry(runtime), geometry(source));
  // Even a surviving mesh can lose individual strokes on a jar, packet or sign.
  const labels = root => root.listMeshes().filter(m =>
    /^(Chilli Jam|Stock Pot|The Sauce|Ham & Cheese|French Alliums|Nino’s|Apricot Villa|Just One More Slice|Immeasurable Chicken|Fresh Pot Coffee) · .*lettering$/i.test(m.getName()) || m.getName() === 'The Sauce · Printed labels');
  const strokes = root => labels(root).map(m => m.listPrimitives().map(p => p.getIndices().getCount()));
  if (receipt.id === 'world') {
    for (const name of ['Chilli Jam · Lettering', 'Stock Pot · Lettering', 'Stock Pot · Wayfinder lettering', 'The Sauce · Lettering',
      'Ham & Cheese · Lettering', 'French Alliums · Lettering', 'Nino’s · Lettering', 'Apricot Villa · Lettering', 'Just One More Slice · Lettering',
      'Immeasurable Chicken · Lettering', 'Fresh Pot Coffee · Lettering']) {
      assert(labels(source).some(m => m.getName() === name), name);
    }
  }
  assert.deepEqual(strokes(runtime), strokes(source), 'keep complete letter outlines and bottle labels');
  assert.deepEqual(placements(runtime), placements(source));
  // Avoid re-encoding mesh buffers when serializing just the source materials.
  source.listExtensionsUsed().find(e => e.extensionName === 'EXT_meshopt_compression')?.dispose();
  const materials = (await io.binaryToJSON(packed)).json.materials;
  assert.deepEqual(materials, (await io.writeJSON(master)).json.materials);
  for (const material of materials.filter(m => m.name?.startsWith('Stock Pot · '))) {
    if (material.extras?.village_clear_glass) {
      assert.equal(material.extensions.KHR_materials_transmission.transmissionFactor, 1);
      assert.equal(material.pbrMetallicRoughness.roughnessFactor, 0);
    } else assert(material.extensions.KHR_materials_unlit);
  }
  assert.deepEqual(runtime.listTextures().map(tex => tex.getSize()), source.listTextures().map(tex => tex.getSize()));
  const primitives = runtime.listMeshes().flatMap(mesh => mesh.listPrimitives());
  assert(primitives.every(p => p.getIndices().getCount() >= 3));
  assert.equal(primitives.reduce((n, p) => n + p.getIndices().getCount() / 3, 0), receipt.runtime_triangles);
  assert(receipt.runtime_triangles < receipt.original_triangles);
}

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

test('the tabby ships with pose labels and a lightweight chorus sharing its coat', async () => {
  const root = (await io.read(dir + '/oiia-cat.glb')).getRoot();
  const lead = root.getDefaultScene().listChildren().find(node => node.getName() === 'Tabby')
    .getMesh().listPrimitives()[0];
  const chorus = root.listScenes().find(scene => scene.getName() === 'Chorus');
  const dancer = chorus.listChildren().find(node => node.getName() === 'Dancer')
    .getMesh().listPrimitives()[0];
  assert.equal(lead.getAttribute('_PART').getCount(), lead.getAttribute('POSITION').getCount());
  assert.deepEqual(new Set(lead.getAttribute('_PART').getArray()), new Set([0, 1, 2, 3, 4]));
  // A bright cream patch wrapping past byte range used to leave cyan flecks.
  const coat = lead.getAttribute('COLOR_0').getArray();
  for (let i = 0; i < coat.length; i += 3) {
    assert.ok(coat[i + 1] - coat[i] < 80, 'unexpected green cast on tabby');
  }
  assert.equal(dancer.getMaterial(), lead.getMaterial());
  assert.ok(dancer.getIndices().getCount() > 0);
  assert.ok(dancer.getIndices().getCount() < lead.getIndices().getCount() / 8);
});
