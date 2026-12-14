// Compress buffers without joining nodes or moving the animation pivots.
import {NodeIO, PropertyType} from '@gltf-transform/core';
import {EXTMeshoptCompression} from '@gltf-transform/extensions';
import {dedup} from '@gltf-transform/functions';
import {MeshoptEncoder} from 'meshoptimizer';

await MeshoptEncoder.ready;
const io = new NodeIO().registerExtensions([EXTMeshoptCompression])
  .registerDependencies({'meshopt.encoder': MeshoptEncoder});
const doc = await io.read(process.argv[2]);
// Each standalone Blender file owns a copy of the vertex paint material.
await doc.transform(dedup({propertyTypes: [PropertyType.MATERIAL]}));
doc.createExtension(EXTMeshoptCompression).setRequired(true);
await io.write('assets/about/village/exteriors.glb',doc);
