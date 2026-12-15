import {tapFixture} from './explore-tap-fixture.mjs';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import test from 'node:test';
import * as THREE from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {MeshoptDecoder} from 'meshoptimizer/meshopt_decoder.module.js';
import {cookout,createGrilling,grillDurations,makeGrillScene,withGrillCollision} from './terrimisu-grill.js';
import {mascotReactions} from './village-mascot.js';
import {createCollisionMap} from './village-collision.js';

async function terrimisu() {
  const bytes=readFileSync('assets/about/village/terrimisu.glb');
  const loader=new GLTFLoader().setMeshoptDecoder(MeshoptDecoder);
  return (await loader.parseAsync(new Uint8Array(bytes).buffer,'')).scene;
}

test('nine grill routines face the cookout and reset the entire station between shuffles',async()=>{
  const {group,pose}=makeGrillScene(await terrimisu());
  const reactions=mascotReactions(grillDurations,()=>.45);
  const actions=new Set(),poses=new Set();
  function snapshot(action,t,yaw) {
    pose(1,action,t,yaw);
    group.updateMatrixWorld(true);
    const result=[];
    group.traverseVisible(p=>{
      if (!p.isMesh) return;
      assert.ok(p.matrixWorld.elements.every(Number.isFinite),p.name);
      result.push([p.id,...p.matrixWorld.elements.map(n=>Math.round(n*1e7))]);
    });
    return JSON.stringify(result);
  }
  const idle=snapshot(undefined,0,0);
  let now=0;
  for (let i=0;i<9;i++) {
    assert.equal(reactions.sample(now).action,undefined);
    now+=6;
    const {action}=reactions.sample(now);
    assert.ok(action && action!=='wave');
    actions.add(action);
    const d=grillDurations[action];
    const middle=snapshot(action,d/2,1);
    assert.ok(middle!==idle && middle===snapshot(action,d/2,-2),action);
    poses.add(middle);
    assert.ok(snapshot(action,d,1)===idle,action+' left a prop or pose behind');
    now+=d+.01;
  }
  assert.equal(actions.size,9);
  assert.equal(poses.size,9);
});

test('both burger tosses land on the turner and the paw stays on its handle',async()=>{
  const {group,pose}=makeGrillScene(await terrimisu());
  const arm=group.getObjectByName('Shoulder_•_apron_paw');
  const blade=group.getObjectByName('Slotted turner');
  const burger=group.getObjectByName('Grilled patty');
  for (const [action,land] of [['flip',1.84],['toss',2.4]]) {
    let peak=0;
    for (let t=0;t<grillDurations[action];t+=.04) {
      pose(t,action,t);
      const grip=arm.localToWorld(new THREE.Vector3(-.127,-.274,.501));
      const handle=blade.localToWorld(new THREE.Vector3(0,0,-.634));
      assert.ok(grip.distanceTo(handle)<.05,action+' '+t);
      peak=Math.max(peak,burger.position.y);
      if (t>=land) assert.ok(burger.position.distanceTo(blade.position)<.061);
    }
    if (action==='toss') assert.ok(peak>2.6);
    else assert.ok(peak>1.7 && peak<2);
  }
});

test('the condiment shelf and skewer stay within reach throughout each pickup',async()=>{
  const {group,pose}=makeGrillScene(await terrimisu());
  const arm=group.getObjectByName('Shoulder_•_crumb_shake');
  for (const [action,name,start,end,offset] of [
    ['skewer','Vegetable skewer',.61,3.37,-.439],
    ['season','Seasoning shaker',.58,3.51,0],
    ['sauce','Barbecue sauce',.64,4.27,0]
  ]) {
    const prop=group.getObjectByName(name);
    for (let t=start;t<=end;t+=.04) {
      pose(t,action,t);
      const paw=arm.localToWorld(new THREE.Vector3(.54,.128,.32));
      const handle=prop.localToWorld(new THREE.Vector3(0,0,offset));
      // The paw and round containers meet at their surfaces.
      assert.ok(paw.distanceTo(handle)<(offset ? .11 : .17),action+' '+t);
    }
  }
});

test('the seasoning and smoke particles move independently over the grate',async()=>{
  const {group,pose}=makeGrillScene(await terrimisu());
  for (const [action,name] of [['season','Seasoning'],['smoke','Grill smoke']]) {
    pose(2,action,2);
    const particles=group.getObjectByName(name);
    assert.ok(particles.visible);
    const heights=new Set();
    for (let i=0;i<particles.count;i++) {
      const matrix=new THREE.Matrix4();
      particles.getMatrixAt(i,matrix);
      const point=new THREE.Vector3().setFromMatrixPosition(matrix);
      assert.ok(point.y>.75 && point.y<2.2 && point.z>.5);
      heights.add(point.y);
    }
    assert.equal(heights.size,particles.count);
  }
});

test('Terrimisu faces visitors all around the grill and then returns to cooking',async()=>{
  const {group,pose}=makeGrillScene(await terrimisu());
  const head=group.getObjectByName('Head_•_rotate_here');
  const arm=group.getObjectByName('Shoulder_•_crumb_shake');
  const rest=arm.quaternion.clone();
  for (const yaw of [0,.8,-1.5,Math.PI,-Math.PI+.01]) {
    pose(1.55,'wave',1.55,yaw);
    const facing=head.getWorldDirection(new THREE.Vector3()).setY(0);
    const expected=new THREE.Vector3(Math.sin(yaw),0,Math.cos(yaw)).applyQuaternion(group.quaternion);
    assert.ok(facing.angleTo(expected)<.06,yaw);
    assert.ok(rest.angleTo(arm.quaternion)>.8);
    pose(0,'wave',grillDurations.wave,yaw);
    assert.ok(rest.angleTo(arm.quaternion)<1e-6);
  }
});

test('the grill blocks walking but a tap from the garden path reaches Terrimisu in Explore',async t=>{
  const map=createCollisionMap(JSON.parse(readFileSync('assets/about/village/collision.json')));
  const walk=withGrillCollision(map);
  assert.equal(walk.gap(cookout.x+.32,cookout.z+1,1.51,2.4,.3),null);
  for (const [x,z] of [[-10.4,-80.97],[-16,-79.1],[-14,-84]])
    assert.ok(walk.gap(x,z,1.51,2.4,.3));
  const model=await terrimisu();
  const camera=new THREE.PerspectiveCamera(65,1.5,.08,650);
  camera.position.set(-10.4,3.737,-80.97);
  camera.lookAt(cookout.x,cookout.y+1.1,cookout.z);
  camera.updateMatrixWorld();
  const {controls,events:lifetime,action,tap}=tapFixture(t);
  let next,now=0;
  const clock={start:fn=>{next=fn;},stop:()=>{next=null;}};
  const activity=createGrilling(model,camera,controls,lifetime.signal,clock,map);
  activity.update([]);
  assert.equal(activity.group.visible,false);
  activity.update([1]);
  assert.ok(activity.group.visible);
  controls.refresh();
  assert.equal(action.textContent,'wave to Terrimisu');
  assert.ok(controls.focus.meshes.length>0);
  tap();
  for (let i=0;i<30;i++) next(now+=50);
  assert.ok(model.rotation.y>.6);
  lifetime.abort();
  assert.equal(next,null);
  assert.equal(activity.group.visible,false);
});
