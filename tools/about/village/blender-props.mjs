// The .blend file owns the model. Use a temporary GLB only to hand the
// edited Blender scene to glTF Transform, without saving over the master.
import {execFileSync} from 'node:child_process';
import {mkdtemp, rm} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {resolve} from 'node:path';
import {NodeIO} from '@gltf-transform/core';
import {ALL_EXTENSIONS, EXTMeshoptCompression} from '@gltf-transform/extensions';
import {dedup, join, palette, prune, quantize, weld} from '@gltf-transform/functions';
import {MeshoptEncoder} from 'meshoptimizer';

const io = new NodeIO().registerExtensions(ALL_EXTENSIONS)
  .registerDependencies({'meshopt.encoder':MeshoptEncoder});

export async function readMaster(id,{extras=false}={}) {
  const directory = await mkdtemp(resolve(tmpdir(),id+'-'));
  try {
    const source = resolve(directory,id+'.glb');
    execFileSync(process.env.BLENDER || 'blender', [
      '--background','--factory-startup',`assets/models/${id}/${id}.blend`,
      '--python-exit-code','1','--python-expr',
      `import bpy, sys
# Evaluate hidden action collections too, or Blender can export stale transforms.
for collection in bpy.data.collections:
    if collection.name.startswith("Action props"):
        collection.hide_viewport = False
bpy.context.view_layer.update()
bpy.ops.export_scene.gltf(filepath=sys.argv[-1], export_animations=False,
    export_cameras=False, export_lights=False, export_format='GLB',
    export_extras=${extras ? 'True' : 'False'}, export_vertex_color='ACTIVE', export_all_vertex_colors=False)`, '--',source,
    ], {stdio:'inherit'});
    return await io.read(source);
  } finally {
    await rm(directory,{recursive:true,force:true});
  }
}

export async function writeModel(id,doc) {
  await MeshoptEncoder.ready;
  doc.createExtension(EXTMeshoptCompression).setRequired(true);
  await io.write('assets/about/village/'+id+'.glb',doc);
}

// Batch siblings without flattening animation pivots or moving markers.
export async function packProp(id,keepMarker = ()=>false) {
  const doc = await readMaster(id);
  await doc.transform(
    prune({keepLeaves:true}), dedup(), palette({cleanup:false}),
    join({cleanup:false}), weld(),
    quantize({quantizePosition:16,quantizeNormal:12,cleanup:false}),
  );
  for (const node of doc.getRoot().listNodes()) {
    if (!node.getMesh() && !node.listChildren().length && !keepMarker(node.getName())) node.dispose();
  }
  await doc.transform(prune({keepLeaves:true}),dedup());
  await writeModel(id,doc);
}
