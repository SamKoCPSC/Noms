// Build each Explore activity as one request. The brand rig stays independent
// of the station's metre-scale props and their named animation pivots.
import {NodeIO} from '@gltf-transform/core';
import {ALL_EXTENSIONS} from '@gltf-transform/extensions';
import {join, mergeDocuments, prune, quantize, reorder, simplify, simplifyPrimitive, unpartition, weld} from '@gltf-transform/functions';
import {MeshoptEncoder, MeshoptSimplifier} from 'meshoptimizer';
import {readMaster, writeModel} from './blender-props.mjs';

const io = new NodeIO().registerExtensions(ALL_EXTENSIONS);

// A ring of the icing tube shares a U coordinate. Follow its centre with
// the piping nozzle and order triangles along the same path for drawRange.
function prepareIcing(pivot) {
  if (!pivot || pivot.listChildren().length !== 1) throw Error('Expected one tube under Pink icing');
  const [tube] = pivot.listChildren();
  const [prim] = tube.getMesh().listPrimitives();
  const uv = prim.getAttribute('TEXCOORD_0');
  if (!uv) throw Error('The icing tube needs UVs to guide the nozzle');
  const positions = prim.getAttribute('POSITION');
  const rings = new Map();
  for (let i=0; i<uv.getCount(); i++) {
    const [u,v] = uv.getElement(i,[]);
    if (!rings.has(u)) rings.set(u,new Map());
    // The UV seam doubles the first vertex in each ring.
    rings.get(u).set(v%1,positions.getElement(i,[]));
  }
  const path = [];
  for (const u of [...rings.keys()].sort((a,b)=>a-b)) {
    const points = [...rings.get(u).values()];
    path.push([0,1,2].map(axis=>points.reduce((n,p)=>n+p[axis],0)/points.length));
  }
  const indices = prim.getIndices().getArray();
  const triangles = [];
  for (let i=0; i<indices.length; i+=3) {
    const tri = indices.slice(i,i+3);
    triangles.push({tri,u:Math.min(...Array.from(tri,j=>uv.getElement(j,[])[0]))});
  }
  triangles.sort((a,b)=>a.u-b.u).forEach(({tri},i)=>indices.set(tri,i*3));
  if (path.length<2 || triangles.length%(path.length-1)) throw Error('Expected equal icing rings');
  prim.setAttribute('TEXCOORD_0',null);
  pivot.setExtras({path});
}

async function station(id) {
  const doc = await readMaster(id);
  const root = doc.getRoot();
  const buffer = root.listBuffers()[0];
  const surface = doc.createMaterial('Matte enamel').setMetallicFactor(0).setRoughnessFactor(.72);
  // Bake solid paints to vertices so siblings can share one draw. Don't
  // flatten groups: a page edge, cookie bite or fishing float moves alone.
  for (const mesh of root.listMeshes()) {
    for (const prim of mesh.listPrimitives()) {
      const paint = prim.getMaterial();
      if (!paint || paint.getBaseColorTexture()) throw Error('Expected solid paint on '+mesh.getName());
      const rgb = paint.getBaseColorFactor().slice(0,3).map(v => Math.round(v*255));
      const colors = new Uint8Array(prim.getAttribute('POSITION').getCount()*3);
      for (let i=0; i<colors.length; i+=3) colors.set(rgb,i);
      prim.setAttribute('COLOR_0',doc.createAccessor().setBuffer(buffer)
        .setType('VEC3').setArray(colors).setNormalized(true));
      prim.setMaterial(surface);
    }
  }
  await doc.transform(join(), prune({keepAttributes:true}), weld());
  // Only decimate large static batches. Preserve small tools and UV rings.
  for (const mesh of root.listMeshes()) {
    for (const prim of mesh.listPrimitives()) {
      if (prim.getIndices().getCount()>30000 && !prim.getAttribute('TEXCOORD_0'))
        simplifyPrimitive(prim,{simplifier:MeshoptSimplifier,ratio:.6,error:.0005});
    }
  }
  await doc.transform(reorder({encoder:MeshoptEncoder,cleanup:false}));
  if (id === 'pandacotta-bakery') prepareIcing(root.listNodes().find(n=>n.getName()==='Pink icing'));
  await doc.transform(quantize({quantizePosition:16,quantizeNormal:12}));
  const children = root.listScenes()[0].listChildren();
  if (children.length !== 1 || children[0].getName() !== 'Station')
    throw Error(id+' must have one Station root');
  return doc;
}

async function build(name, activity) {
  const penguin = name === 'penguini';
  const source = penguin ? 'assets/brand/penguini/3d/penguini-excited.glb'
    : 'assets/brand/kitchen-crew/3d/'+name+'/'+name+'.glb';
  const doc = await io.read(source);
  for (const clip of doc.getRoot().listAnimations()) clip.dispose();
  for (const mesh of doc.getRoot().listMeshes()) {
    for (const primitive of mesh.listPrimitives()) primitive.setAttribute('TEXCOORD_0', null);
  }
  await doc.transform(prune(), weld());
  if (penguin) await doc.transform(simplify({simplifier:MeshoptSimplifier,ratio:.065,error:.005}));
  else await doc.transform(quantize({quantizePosition:16,quantizeNormal:12}));

  const props = await station(name+'-'+activity);
  const map = mergeDocuments(doc,props);
  const imported = map.get(props.getRoot().listScenes()[0]);
  doc.getRoot().listScenes()[0].addChild(imported.listChildren()[0]);
  imported.dispose();
  await doc.transform(unpartition());
  await writeModel(name,doc);
}

await MeshoptSimplifier.ready;
await build('penguini','fishing');
await build('cattatouille','garden');
await build('pandacotta','bakery');
await build('terrimisu','grill');
await build('owlfredo','reading');
