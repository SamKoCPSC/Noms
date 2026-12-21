import {KHRMeshQuantization} from '@gltf-transform/extensions';
import {joinPrimitives, prune, transformMesh, weld} from '@gltf-transform/functions';
import {MeshoptSimplifier} from 'meshoptimizer';
import {readMaster, writeModel} from './blender-props.mjs';
import {simplifySurfaceGeometry} from './simplify-surface.mjs';

const doc = await readMaster('oiia-cat',{extras:true});
const root = doc.getRoot();
const lead = root.getDefaultScene() ?? root.listScenes()[0];
const buffer = root.listBuffers()[0];
const parts = [];
const labels = new Set();
// Bake the Blender objects into the anatomical frame used by cat-pose.js.
// Keep a label on each vertex so the entire lead animates in one draw.
for (const node of root.listNodes()) {
  const mesh = node.getMesh();
  if (!mesh) continue;
  const label = node.getExtras().pose_part;
  if (!Number.isInteger(label) || label < 0 || label > 4) {
    throw new Error('Missing or invalid pose_part on '+node.getName());
  }
  labels.add(label);
  transformMesh(mesh,node.getWorldMatrix());
  for (const part of mesh.listPrimitives()) {
    const count = part.getAttribute('POSITION').getCount();
    part.setAttribute('_PART',doc.createAccessor().setBuffer(buffer).setType('SCALAR')
      .setArray(new Uint8Array(count).fill(label)));
    parts.push(part);
  }
}
if (labels.size !== 5) throw new Error('Expected body, ears, eyes, muzzle and tail');
const primitive = joinPrimitives(parts);
for (const node of lead.listChildren()) node.dispose();
lead.addChild(doc.createNode('Tabby').setMesh(doc.createMesh('Tabby').addPrimitive(primitive)));
doc.getRoot().setDefaultScene(lead);
await doc.transform(prune(),weld());

// Preserve the fixed origin and metre scale. A node transform introduced
// by automatic position quantization would also move the pose controls.
doc.createExtension(KHRMeshQuantization).setRequired(true);
const position = primitive.getAttribute('POSITION');
if (position.getArray().some(v=>Math.abs(v)>1)) throw new Error('Cat exceeds the pose frame');
position.setArray(Int16Array.from(position.getArray(),v=>Math.round(32767*v))).setNormalized(true);
const normal = primitive.getAttribute('NORMAL');
normal.setArray(Int8Array.from(normal.getArray(),v=>Math.round(127*v))).setNormalized(true);
const colors = primitive.getAttribute('COLOR_0');
const coat = new Uint8Array(colors.getCount()*3);
const rgba = [];
for (let i=0;i<colors.getCount();i++) {
  colors.getElement(i,rgba);
  for (let c=0;c<3;c++) coat[i*3+c] = Math.round(255*Math.max(0,Math.min(1,rgba[c])));
}
colors.setType('VEC3').setArray(coat).setNormalized(true);
const uv = primitive.getAttribute('TEXCOORD_0');
uv.setArray(Float32Array.from(uv.getArray(),v=>Math.round(v*4096)/4096));

// The eighteen distant dancers share one lighter mesh and the lead's coat.
await MeshoptSimplifier.ready;
const dancer = primitive.clone().setAttribute('_PART',null);
simplifySurfaceGeometry(doc,dancer,{
  ratio: .085, error: .035, flags: ['Permissive'],
  attributeWeights: {COLOR_0:.06, NORMAL:.015},
});
doc.createScene('Chorus').addChild(doc.createNode('Dancer').setMesh(doc.createMesh('Dancer').addPrimitive(dancer)));
await writeModel('oiia-cat',doc);
