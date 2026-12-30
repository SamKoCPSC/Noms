// Refresh the editable scenery and painted trees on the cached terrain bake.
// pack-world.mjs supplies a new terrain bake and its receipt after lighting changes.
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { mkdtemp, readFile, rename, rm, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { NodeIO, PropertyType } from '@gltf-transform/core';
import { ALL_EXTENSIONS } from '@gltf-transform/extensions';
import { mergeDocuments, prune, reorder, unpartition, weldPrimitive } from '@gltf-transform/functions';
import { MeshoptDecoder, MeshoptEncoder } from 'meshoptimizer';
import { addTreeMeshes } from '../trees/grow.mjs';
import { treePlantings } from '../trees/plantings.mjs';
import { clearGroundcover } from './clear-groundcover.mjs';

const base = 'assets/models/terraced-village/daylight';
const world = join(base, 'models/world.glb'),
  receiptFile = join(base, 'source/world-bake.json');
const [source = world, sourceReceipt = receiptFile] = process.argv.slice(2);
const receipt = JSON.parse(await readFile(sourceReceipt, 'utf8'));
const temp = await mkdtemp(join(base, 'models/.assemble-'));
try {
  const sceneryFile = join(temp, 'scenery.glb');
  execFileSync(
    'blender',
    [
      '-b',
      join(base, 'models/terraced-village-daylight.blend'),
      '-t',
      '2',
      '--disable-autoexec',
      '--python-exit-code',
      '1',
      '--python',
      'tools/about/village/daylight/export-scenery.py',
      '--',
      sceneryFile
    ],
    { stdio: 'inherit' }
  );

  await Promise.all([MeshoptDecoder.ready, MeshoptEncoder.ready]);
  const io = new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({
    'meshopt.decoder': MeshoptDecoder,
    'meshopt.encoder': MeshoptEncoder
  });
  const terrain = await io.read(source),
    scenery = await io.read(sceneryFile);
  const root = terrain.getRoot(),
    scene = root.getDefaultScene() ?? root.listScenes()[0];
  const previous = scene.listChildren().find((n) => n.getExtras().villageScenery);
  if (previous) {
    const nodes = [];
    previous.traverse((n) => nodes.push(n));
    for (const node of nodes.reverse()) {
      node.getExtension('EXT_mesh_gpu_instancing')?.dispose();
      node.dispose();
    }
    await terrain.transform(prune({ keepAttributes: true, keepSolidTextures: true, keepIndices: true }));
  }
  const count = (doc) =>
    doc
      .getRoot()
      .listMeshes()
      .flatMap((m) => m.listPrimitives())
      .reduce((sum, p) => sum + (p.getIndices()?.getCount() ?? p.getAttribute('POSITION').getCount()) / 3, 0);
  const cachedTriangles = count(terrain);
  if (cachedTriangles !== (receipt.baked_terrain_triangles ?? receipt.triangles))
    throw Error('Terrain bake triangle count changed');

  const excluded = await clearGroundcover(root, receipt.excluded_groundcover);
  const bakedTriangles = count(terrain);

  // The shop bakes emit individual triangle corners for hard shading seams.
  // Share identical corners before storing the full-resolution world.
  for (const mesh of scenery.getRoot().listMeshes()) {
    if (!/^(Stock Pot|Ham & Cheese|French Alliums|Nino’s|Apricot Villa|Just One More Slice|Immeasurable Chicken|Fresh Pot Coffee) · /.test(mesh.getName())) continue;
    for (const primitive of mesh.listPrimitives()) weldPrimitive(primitive, { overwrite: true });
  }
  await scenery.transform(prune({ propertyTypes: [PropertyType.ACCESSOR], keepAttributes: true }));
  await addTreeMeshes(scenery, await treePlantings());
  await scenery.transform(reorder({ encoder: MeshoptEncoder, target: 'size' }));
  const copied = mergeDocuments(terrain, scenery);
  const addedScene = copied.get(scenery.getRoot().getDefaultScene());
  const group = terrain.createNode('Painted village scenery and trees').setExtras({ villageScenery: true });
  scene.addChild(group);
  for (const node of addedScene.listChildren()) group.addChild(node);
  addedScene.dispose();
  root.setDefaultScene(scene);
  await terrain.transform(unpartition());
  const triangles = count(terrain);
  if (root.listScenes().length !== 1 || triangles !== bakedTriangles + count(scenery))
    throw Error('Incomplete world assembly');

  const output = join(temp, 'world.glb');
  await io.write(output, terrain);
  const bytes = await readFile(output);
  Object.assign(receipt, {
    baked_terrain_triangles: bakedTriangles,
    excluded_groundcover: excluded,
    triangles,
    glb_bytes: bytes.length,
    packed_sha256: createHash('sha256').update(bytes).digest('hex')
  });
  await writeFile(join(temp, 'receipt.json'), JSON.stringify(receipt, null, 2) + '\n');
  await rename(output, world);
  await rename(join(temp, 'receipt.json'), receiptFile);
  console.log('WORLD_ASSEMBLED', triangles, bytes.length);
} finally {
  await rm(temp, { recursive: true, force: true });
}
