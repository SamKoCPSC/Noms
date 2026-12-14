// Compress buffers without joining nodes or moving the animation pivots.
import {NodeIO} from '@gltf-transform/core';
import {EXTMeshoptCompression} from '@gltf-transform/extensions';
import {MeshoptEncoder} from 'meshoptimizer';

await MeshoptEncoder.ready;
const io = new NodeIO().registerExtensions([EXTMeshoptCompression])
  .registerDependencies({'meshopt.encoder': MeshoptEncoder});
const doc = await io.read(process.argv[2]);
doc.createExtension(EXTMeshoptCompression).setRequired(true);
await io.write('assets/about/village/exteriors.glb',doc);
