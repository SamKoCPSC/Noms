import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import test from 'node:test';
import {createVillageExteriors} from './village-exteriors.js';

const layout = JSON.parse(readFileSync('assets/about/village/layout.json'));

test('indoor shells reveal reversibly, close in Explore and leave stairs clear', t => {
  // Only the facade artwork needs a canvas. Exercise the real geometry and transforms.
  const ctx = new Proxy({}, {get: () => () => {}});
  globalThis.document = {createElement: () => ({getContext: () => ctx})};
  globalThis.Path2D = class {};
  t.after(() => {
    delete globalThis.document;
    delete globalThis.Path2D;
  });
  const village = createVillageExteriors(layout, {gap: () => 'clear'});
  assert.equal(village.root.children.length, 9);
  for (const [index, stop] of layout.stops.entries()) {
    const room = village.root.getObjectByName(stop.id + ' exterior');
    if (['farmers-market', 'riverside-campsite', 'garden'].includes(stop.id)) {
      assert.equal(room, undefined);
      continue;
    }
    const [base, walls, roof] = room.children;
    for (const progress of [index, index + 0.5, index]) {
      village.update(progress, 0, 0);
      assert.equal(base.visible, true);
      assert.equal(walls.visible, progress !== index);
      assert.equal(roof.visible, progress !== index);
    }
    village.update(index, 0, 1);
    assert.equal(walls.scale.y, 1);
    assert.equal(roof.scale.x, 1);
    const [x,y,z] = layout.walk.entrances[index].threshold;
    assert.equal(village.gap(x,z,y,y+1,.3), 'clear', stop.id);
    const {position:[cx,,cz],yaw,halfSize:[,depth]} = layout.walk.stops[index];
    assert.equal(village.gap(cx+depth*Math.sin(yaw),cz+depth*Math.cos(yaw),y,y+1,.3), null, stop.id);
  }
  village.update(0, 1, 0);
  assert.equal(village.root.children[0].getObjectByName('Roof').visible, true);
});
