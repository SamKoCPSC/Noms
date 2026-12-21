// Run from the repository root. Keep the original skin and expression controls,
// but omit the landing page timeline and reduce the mesh for the village.
import {NodeIO} from '@gltf-transform/core';
import {EXTMeshoptCompression, KHRMaterialsSpecular, KHRMeshQuantization} from '@gltf-transform/extensions';
import {prune, quantize, simplify, weld} from '@gltf-transform/functions';
import {MeshoptEncoder, MeshoptSimplifier} from 'meshoptimizer';

await Promise.all([MeshoptEncoder.ready, MeshoptSimplifier.ready]);
const io = new NodeIO().registerExtensions([EXTMeshoptCompression, KHRMaterialsSpecular, KHRMeshQuantization])
  .registerDependencies({'meshopt.encoder':MeshoptEncoder});
async function build(name, source, reduce = false) {
  const doc = await io.read(source);
  for (const clip of doc.getRoot().listAnimations()) clip.dispose();
  for (const mesh of doc.getRoot().listMeshes()) {
    for (const primitive of mesh.listPrimitives()) primitive.setAttribute('TEXCOORD_0', null);
  }
  await doc.transform(prune(), weld());
  if (reduce) await doc.transform(simplify({simplifier:MeshoptSimplifier,ratio:.065,error:.005}));
  // Preserve all vertices of the smaller jointed models.
  else await doc.transform(quantize({quantizePosition:16,quantizeNormal:12}));
  doc.createExtension(EXTMeshoptCompression).setRequired(true);
  await io.write('assets/about/village/'+name+'.glb',doc);
}

await build('penguini','assets/brand/penguini/3d/penguini-excited.glb',true);
await build('cattatouille','assets/brand/kitchen-crew/3d/cattatouille/cattatouille.glb');
await build('pandacotta','assets/brand/kitchen-crew/3d/pandacotta/pandacotta.glb');
await build('terrimisu','assets/brand/kitchen-crew/3d/terrimisu/terrimisu.glb');
await build('owlfredo','assets/brand/kitchen-crew/3d/owlfredo/owlfredo.glb');
