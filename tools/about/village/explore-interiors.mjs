// Split visual batches only. The offline world and collision grids always use
// the complete bake, including solid furniture in these rooms.
import { Document } from '@gltf-transform/core';
import { copyToDocument, prune } from '@gltf-transform/functions';

const interiorsByBuilding = {
  'unmelted': {
    prefix: 'Unmelted',
    batches: ['Counters and cooker', 'Sideboard', 'Countertop props', 'Fireplace',
      'Living room', 'Prep island', 'Sandwich and kimchi'],
  },
  'chilli-jam': {
    prefix: 'Chilli Jam',
    batches: ['Oven and larder', 'Sink and drawers', 'Fridge', 'Shelving',
      'Counter ceramics', 'Dining room', 'Island', 'Chilli jam and prep', 'Bowl flip', 'Pendants'],
  },
  // The Studio and Stockroom batches also contain structural walls and floors.
  'stock-pot': { prefix: 'Stock Pot', batches: ['Island'] },
  // Keep the walls in the red and blue kitchen batches and all exterior signs.
  'sauce': {
    prefix: 'The Sauce',
    batches: ['Bar and reception', 'Bar accessories', 'Dining furniture', 'Place settings',
      'Pass', 'Service plates', 'Cookware', 'Extraction', 'House sauce', 'Printed labels'],
  },
  'ham-cheese': { prefix: 'Ham & Cheese', batches: ['Interior', 'Interior lettering', 'Ham', 'Diced ham'] },
  'french-alliums': { prefix: 'French Alliums', batches: ['Interior', 'Onion'] },
  ninos: { prefix: 'Nino’s', batches: ['Interior', 'Interior lettering', 'Photos', 'Bell'] },
  'apricot-villa': {
    prefix: 'Apricot Villa',
    batches: ['Interior', 'Interior lettering', 'Eggs', 'Plate', 'Tray 0', 'Tray 1', 'Tray 2'],
  },
  'just-one-more-slice': { prefix: 'Just One More Slice', batches: ['Interior', 'Pizza', 'Cutter'] },
  'immeasurable-chicken': {
    prefix: 'Immeasurable Chicken',
    batches: ['Interior', 'Box', 'Box lid', 'Shrimp and biscuit', 'Scorecard'],
  },
  'fresh-pot-coffee': { prefix: 'Fresh Pot Coffee', batches: ['Interior', 'Interior lettering', 'Carafe', 'Mugs'] },
};

export async function extractInteriors(world) {
  const interiors = new Map();
  for (const [id, { prefix, batches }] of Object.entries(interiorsByBuilding)) {
    const missing = new Set(batches);
    const nodes = world.getRoot().listNodes().filter(node => {
      // Include material variants (glass, glow, etc.) with their parent batch.
      const [building, batch] = node.getName().split(' · ');
      if (building !== prefix) return false;
      if (batches.includes(batch)) {
        missing.delete(batch);
        return true;
      }
      return id === 'stock-pot' && node.getExtras().stockPotDetail;
    });
    if (missing.size) throw Error('Missing ' + prefix + ' batches: ' + [...missing].join(', '));
    interiors.set(id, extract(world, nodes, prefix));
  }
  await world.transform(prune({ keepAttributes: true, keepSolidTextures: true, keepIndices: true }));
  return interiors;
}

function extract(world, nodes, prefix) {
  const details = new Document();
  // copyToDocument leaves extension registration to the caller. Preserve
  // both painted (unlit) surfaces and physical glass.
  for (const extension of world.getRoot().listExtensionsUsed()) {
    if (extension.extensionName.startsWith('KHR_materials_')) {
      details.createExtension(extension.constructor).setRequired(extension.isRequired());
    }
  }
  const scene = details.createScene(prefix + ' interior');
  details.getRoot().setDefaultScene(scene);
  const copied = copyToDocument(details, world, nodes);
  for (const node of nodes) {
    if (!node.getMesh() || node.listChildren().length) {
      throw Error('Expected a leaf mesh: ' + node.getName());
    }
    const copy = copied.get(node);
    // Retain the exact authored rotation when the parent adds no transform.
    // Decomposing the matrix again can introduce a tiny scale change.
    const local = node.getMatrix(), placement = node.getWorldMatrix();
    if (placement.some((value, i) => value !== local[i])) copy.setMatrix(placement);
    scene.addChild(copy);
    node.dispose();
  }
  return details;
}
