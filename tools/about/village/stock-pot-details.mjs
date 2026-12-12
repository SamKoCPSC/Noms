// The full daylight bake and portable previews are self-contained. Only the
// app defers the small Explore props. Never defer anything players can hit.
import { Document } from '@gltf-transform/core';
import { copyToDocument, prune } from '@gltf-transform/functions';

export async function extractStockPotDetails(world) {
  const nodes = world.getRoot().listNodes().filter(node => node.getExtras().stockPotDetail);
  if (!nodes.length) throw Error('Missing Stock Pot Exchange details');
  const details = new Document();
  // copyToDocument copies properties but leaves extension registration to
  // the caller. Keep both the painted (unlit) surfaces and physical glass.
  for (const extension of world.getRoot().listExtensionsUsed()) {
    if (extension.extensionName.startsWith('KHR_materials_')) {
      details.createExtension(extension.constructor).setRequired(extension.isRequired());
    }
  }
  const scene = details.createScene('Stock Pot Exchange details');
  details.getRoot().setDefaultScene(scene);
  const copied = copyToDocument(details, world, nodes);
  for (const node of nodes) {
    if (node.getExtras().walkable !== false || node.listChildren().length) {
      throw Error('Only non-solid leaf meshes can be streamed: ' + node.getName());
    }
    scene.addChild(copied.get(node).setMatrix(node.getWorldMatrix()));
    node.dispose();
  }
  await world.transform(prune({ keepAttributes: true, keepSolidTextures: true, keepIndices: true }));
  return details;
}
