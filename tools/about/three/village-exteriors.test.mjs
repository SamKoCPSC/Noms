import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {MeshoptDecoder} from 'meshoptimizer/meshopt_decoder.module.js';
import test from 'node:test';
import {createVillageExteriors} from './village-exteriors.js';

const layout = JSON.parse(readFileSync('assets/about/village/layout.json'));

test('indoor shells reveal reversibly, close in Explore and leave stairs clear', async () => {
  const bytes = readFileSync('assets/about/village/exteriors.glb');
  const loader = new GLTFLoader().setMeshoptDecoder(MeshoptDecoder);
  const {scene} = await loader.parseAsync(new Uint8Array(bytes).buffer,'');
  const village = createVillageExteriors(layout, {gap: () => 'clear'}, scene);
  assert.equal(village.root.children.length, 9);
  for (const [index, stop] of layout.stops.entries()) {
    const room = village.root.getObjectByName(stop.id);
    if (['farmers-market', 'riverside-campsite', 'garden'].includes(stop.id)) {
      assert.equal(room, undefined);
      continue;
    }
    const [base, walls, roof] = ['base','walls','roof'].map(part => room.getObjectByName(stop.id+'-'+part));
    const {position} = layout.walk.stops[index];
    room.position.toArray().forEach((v,i) => assert.ok(Math.abs(v-position[i]) < .001, stop.id));
    assert.ok(Math.abs(2*room.quaternion.y*room.quaternion.w - Math.sin(layout.walk.stops[index].yaw)) < .001);
    assert.ok(Math.abs(room.position.y + walls.position.y - layout.walk.entrances[index].threshold[1]) < .001);
    assert.ok(walls.geometry.attributes.color);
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
  assert.equal(village.root.getObjectByName('kitchen-roof').visible, true);
});
