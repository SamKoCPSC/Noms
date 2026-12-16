// From the repository root: node tools/about/village/tabby/build.mjs
import { Document, NodeIO } from '@gltf-transform/core';
import { EXTMeshoptCompression, KHRMeshQuantization } from '@gltf-transform/extensions';
import { simplifySurfaceGeometry } from '../simplify-surface.mjs';
import { MeshoptEncoder, MeshoptSimplifier } from 'meshoptimizer';
import sharp from 'sharp';
import { makeTabby } from './model.mjs';

const cat = makeTabby();
const doc = new Document();
const buffer = doc.createBuffer();
const { data, width, height } = cat.material.map.image;
const texture = doc
  .createTexture('Guard hairs')
  .setMimeType('image/png')
  .setImage(
    await sharp(data, { raw: { width, height, channels: 4 } })
      .png()
      .toBuffer()
  );
doc.createExtension(KHRMeshQuantization).setRequired(true);
const coat = doc
  .createMaterial('Grey mackerel tabby')
  .setMetallicFactor(0)
  .setRoughnessFactor(1)
  .setDoubleSided(true)
  .setBaseColorTexture(texture);
const primitive = doc.createPrimitive().setMaterial(coat);
for (const [name, semantic, type] of [
  ['_part', '_PART', 'SCALAR'],
  ['position', 'POSITION', 'VEC3'],
  ['normal', 'NORMAL', 'VEC3'],
  ['color', 'COLOR_0', 'VEC3'],
  ['uv', 'TEXCOORD_0', 'VEC2']
]) {
  const array = cat.geometry.getAttribute(name).array;
  const attribute = doc.createAccessor().setBuffer(buffer).setType(type);
  if (name === '_part') attribute.setArray(array);
  else if (name === 'position')
    attribute.setArray(Int16Array.from(array, (v) => Math.round(32767 * v))).setNormalized(true);
  else if (name === 'normal')
    attribute.setArray(Int8Array.from(array, (v) => Math.round(127 * v))).setNormalized(true);
  else if (name === 'color')
    // Bright cream fur can exceed 1 after the guard-hair variation.
    attribute.setArray(Uint8Array.from(array, (v) => Math.round(255 * Math.min(1, Math.max(0, v))))).setNormalized(true);
  else attribute.setArray(Float32Array.from(array, (v) => Math.round(v * 4096) / 4096));
  primitive.setAttribute(semantic, attribute);
}
primitive.setIndices(
  doc.createAccessor().setBuffer(buffer).setType('SCALAR').setArray(cat.geometry.index.array)
);
const lead = doc.createScene().addChild(doc.createNode('Tabby').setMesh(doc.createMesh('Tabby').addPrimitive(primitive)));
doc.getRoot().setDefaultScene(lead);
// The eighteen distant dancers share a lighter static mesh and the lead's coat.
await MeshoptSimplifier.ready;
const dancer = primitive.clone().setAttribute('_PART', null);
simplifySurfaceGeometry(doc, dancer, {
  ratio: 0.085, error: 0.035, flags: ['Permissive'],
  attributeWeights: { COLOR_0: 0.06, NORMAL: 0.015 },
});
doc.createScene('Chorus').addChild(doc.createNode('Dancer').setMesh(doc.createMesh('Dancer').addPrimitive(dancer)));
doc
  .createExtension(EXTMeshoptCompression)
  .setRequired(true)
  .setEncoderOptions({ method: EXTMeshoptCompression.EncoderMethod.QUANTIZE });
await MeshoptEncoder.ready;
await new NodeIO()
  .registerExtensions([EXTMeshoptCompression, KHRMeshQuantization])
  .registerDependencies({ 'meshopt.encoder': MeshoptEncoder })
  .write('assets/about/village/tabby.glb', doc);
