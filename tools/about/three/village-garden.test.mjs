import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import test from 'node:test';
import * as THREE from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {MeshoptDecoder} from 'meshoptimizer/meshopt_decoder.module.js';
import {garden,gardenDurations,makeGardenScene,withGardenCollision} from './cattatouille-garden.js';
import {createCollisionMap} from './village-collision.js';
import {mascotReactions} from './village-mascot.js';

async function gardenScene() {
  const loader = new GLTFLoader().setMeshoptDecoder(MeshoptDecoder);
  const bytes = readFileSync('assets/about/village/cattatouille.glb');
  const {scene:model} = await loader.parseAsync(new Uint8Array(bytes).buffer,'');
  return {model,...makeGardenScene(model)};
}

test('the garden plays nine routines and queues a single independent greeting',()=>{
  const reactions=mascotReactions(gardenDurations,()=>0);
  const other=mascotReactions(gardenDurations,()=>0);
  const round=new Set();
  let now=0;
  for (let i=0;i<9;i++) {
    assert.equal(reactions.sample(now).action,undefined);
    now+=3;
    const {action}=reactions.sample(now);
    assert.ok(action && action!=='wave');
    round.add(action);
    now+=gardenDurations[action]+.01;
    if (i===2) {
      reactions.tap();
      reactions.tap();
      assert.equal(reactions.sample(now).action,'wave');
      assert.equal(other.sample(now).action,undefined);
      now+=gardenDurations.wave+.01;
    }
  }
  assert.equal(round.size,9);
});

test('each garden routine resets every visible prop and joint and ignores visitor direction',async()=>{
  const {group,pose}=await gardenScene();
  function snapshot(action,t,yaw) {
    pose(1,action,t,yaw);
    group.updateMatrixWorld(true);
    const result=[];
    group.traverseVisible(node=>{
      if (!node.isMesh) return;
      assert.ok(node.matrixWorld.elements.every(Number.isFinite),node.name);
      result.push([node.id,...node.matrixWorld.elements]);
    });
    return JSON.stringify(result);
  }
  const idle=snapshot(undefined,0,0);
  const poses=new Set();
  for (const [action,d] of Object.entries(gardenDurations)) {
    const middle=snapshot(action,d/2,1);
    assert.ok(middle!==idle,action);
    poses.add(middle);
    if (action!=='wave') assert.ok(middle===snapshot(action,d/2,-2),action);
    assert.ok(snapshot(action,d,.7)===idle,action+' did not settle');
  }
  assert.equal(poses.size,10);
});

test('Cattatouille faces visitors on all sides and raises a paw and her ears',async()=>{
  const {model,group,pose}=await gardenScene();
  const head=model.getObjectByName('Head_•_rotate_here');
  const paw=model.getObjectByName('Foreleg_pivot_R');
  const ear=model.getObjectByName('Ear_•_right').parent;
  const rest=paw.quaternion.clone(), restEar=ear.rotation.z;
  for (const yaw of [0,1.5,-1.5,Math.PI,-Math.PI+.01]) {
    pose(1.5,'wave',1.5,yaw);
    const facing=head.getWorldDirection(new THREE.Vector3());
    facing.y=0;
    const expected=new THREE.Vector3(Math.sin(yaw),0,Math.cos(yaw)).applyQuaternion(group.quaternion);
    assert.ok(facing.angleTo(expected)<.05,yaw);
    assert.ok(rest.angleTo(paw.quaternion)>1.4);
    assert.ok(ear.rotation.z<restEar-.15);
  }
});

test('the gardener stays above the grass through a tumble, squat, jump and nap',async()=>{
  const {model,group,pose}=await gardenScene();
  const box=new THREE.Box3();
  for (const [action,d] of Object.entries(gardenDurations)) {
    for (let t=0;t<d;t+=.16) {
      pose(t,action,t,2);
      group.updateMatrixWorld(true);
      assert.ok(box.setFromObject(model,true).min.y>=garden.y-.004,action+' at '+t);
    }
  }
});

test('the planter blocks walking while the path and market steps stay accessible',()=>{
  const map=createCollisionMap(JSON.parse(readFileSync('assets/about/village/collision.json')));
  const walk=withGardenCollision(map);
  const gap=(x,z)=>walk.gap(x,z,.35,1.4,.3);
  assert.equal(gap(garden.x,garden.z),null);
  assert.equal(gap(garden.x+.4,garden.z+1),null);
  for (const [x,z] of [[7,14],[5,12],[9,12],[15,13]]) assert.ok(gap(x,z),[x,z]);
});
