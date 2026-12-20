// Run from the repository root. Only the Blender master supplies geometry.
import {execFileSync} from 'node:child_process';
import {mkdtemp, rm} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {resolve} from 'node:path';
import {NodeIO} from '@gltf-transform/core';
import {ALL_EXTENSIONS, EXTMeshoptCompression} from '@gltf-transform/extensions';
import {dedup, join, palette, prune, quantize, weld} from '@gltf-transform/functions';
import {MeshoptEncoder} from 'meshoptimizer';

const master = 'assets/models/waddle-on/waddle-on.blend';
const directory = await mkdtemp(resolve(tmpdir(),'waddle-on-'));
try {
  const source = resolve(directory,'waddle-on.glb');
  execFileSync(process.env.BLENDER || 'blender', [
    '--background','--factory-startup',master,'--python-exit-code','1','--python-expr',
    `import bpy, sys
bpy.ops.export_scene.gltf(filepath=sys.argv[-1], export_animations=False,
    export_cameras=False, export_lights=False, export_format='GLB')`, '--',source,
  ], {stdio:'inherit'});

  await MeshoptEncoder.ready;
  const io = new NodeIO().registerExtensions(ALL_EXTENSIONS)
    .registerDependencies({'meshopt.encoder':MeshoptEncoder});
  const doc = await io.read(source);
  // Batch siblings without flattening the head and eye pivots. Keep the
  // empty flame markers even when their candle meshes have been joined.
  await doc.transform(
    prune({keepLeaves:true}), dedup(), palette({cleanup:false}),
    join({cleanup:false}), weld(),
    quantize({quantizePosition:16,quantizeNormal:12,cleanup:false}),
  );
  for (const node of doc.getRoot().listNodes()) {
    if (!node.getMesh() && !node.listChildren().length && !node.getName().startsWith('Flame_')) node.dispose();
  }
  await doc.transform(prune({keepLeaves:true}),dedup());
  doc.createExtension(EXTMeshoptCompression).setRequired(true);
  await io.write('assets/about/village/waddle-on.glb',doc);
} finally {
  await rm(directory,{recursive:true,force:true});
}
