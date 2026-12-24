import {tapFixture} from './explore-tap-fixture.mjs';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import test from 'node:test';
import * as THREE from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {MeshoptDecoder} from 'meshoptimizer/meshopt_decoder.module.js';
import {createMascotClock} from './village-mascot.js';
import {bank, createFishing, durations, fishingReactions, makeFishingScene} from './penguini-fishing.js';
import {createCollisionMap} from './village-collision.js';

async function loadPenguini() {
  const loader = new GLTFLoader().setMeshoptDecoder(MeshoptDecoder);
  const bytes = readFileSync('assets/about/village/penguini.glb');
  const {scene} = await loader.parseAsync(new Uint8Array(bytes).buffer,'');
  return scene;
}

test('the nine ambient routines shuffle without taps or consecutive repeats', () => {
  const ambient = Object.keys(durations).filter(name => name !== 'wave');
  // Draw from the back, then the front to exercise the round boundary.
  let draw = .99999;
  const reactions = fishingReactions(() => draw);
  let time = 0, last;
  assert.equal(ambient.length,9);
  assert.equal(reactions.sample(0).action,undefined);
  for (let round=0;round<3;round++) {
    const seen = new Set();
    for (let i=0;i<ambient.length;i++) {
      assert.equal(reactions.sample(time+2.99).action,undefined);
      time += 6;
      const {action} = reactions.sample(time);
      assert.notEqual(action,last);
      assert.ok(ambient.includes(action));
      seen.add(action);
      last = action;
      time += durations[action]+.01;
      assert.equal(reactions.sample(time).action,undefined);
    }
    assert.deepEqual(seen,new Set(ambient));
    draw = 0;
  }
});

test('a tap requests one wave without interrupting a plunge or skipping the next routine', () => {
  const reactions = fishingReactions(() => .25);
  reactions.sample(0);
  assert.equal(reactions.sample(4).action,'plunge');
  reactions.tap();
  reactions.tap();
  assert.deepEqual(reactions.sample(6),{action:'plunge',elapsed:2});
  assert.deepEqual(reactions.sample(11),{action:'wave',elapsed:0});
  reactions.tap();
  assert.deepEqual(reactions.sample(12),{action:'wave',elapsed:1});
  assert.equal(reactions.sample(14).action,undefined);
  assert.equal(reactions.sample(18).action,'boot');
  reactions.tap();
  reactions.reset();
  assert.equal(reactions.sample(30).action,undefined);
  reactions.tap();
  assert.deepEqual(reactions.sample(31),{action:'wave',elapsed:0});
  assert.equal(reactions.sample(34).action,undefined);
  reactions.tap();
  assert.equal(reactions.sample(35).action,'wave');
});

test('the greeting faces the visitor from both banks and behind Penguini', async () => {
  const model = await loadPenguini();
  const {group,pose} = makeFishingScene(model);
  const head = model.getObjectByName('Head_•_rotate_here');
  for (const angle of [0,1.5,-1.5,Math.PI,-Math.PI+.1]) {
    pose(1,'wave',1.4,angle);
    group.updateMatrixWorld(true);
    const facing = head.getWorldDirection(new THREE.Vector3());
    facing.y = 0;
    const expected = new THREE.Vector3(Math.sin(angle),0,Math.cos(angle)).applyQuaternion(group.quaternion);
    assert.ok(facing.angleTo(expected)<.05,angle);
    pose(1,'wave',durations.wave,angle);
    assert.ok(Math.abs(model.rotation.y)<1e-6);
    assert.equal(model.position.length(),0);
  }
});

test('ambient poses face the pool and follow the activity, independent of the visitor', async () => {
  const model = await loadPenguini();
  const {group,pose} = makeFishingScene(model);
  const head = model.getObjectByName('Head_•_rotate_here');
  for (const [action,duration] of Object.entries(durations)) {
    if (action === 'wave') continue;
    for (let t=0;t<duration;t+=.2) {
      pose(t,action,t,-Math.PI);
      group.updateMatrixWorld(true);
      const facing = head.matrixWorld.clone();
      pose(t,action,t,Math.PI/2);
      group.updateMatrixWorld(true);
      assert.equal(model.rotation.y,0,action);
      assert.ok(head.matrixWorld.equals(facing),action);
    }
  }
  pose(1,'whistle',1);
  assert.ok(head.rotation.x<0 && Math.abs(head.rotation.y)<.01, 'sing up and forward');
  for (const action of ['catch','boot','quiet']) {
    pose(1.5,action,1.5);
    assert.ok(head.rotation.y<0,action+' looks toward the line');
  }
  pose(.8,'butterfly',.8);
  assert.ok(head.rotation.y>0, 'follow the arrival');
  pose(3.8,'butterfly',3.8);
  assert.ok(head.rotation.y<0, 'follow the departure');
});

test('the shipped rig dives, resurfaces with its hat and returns to the bank', async () => {
  const model = await loadPenguini();
  const {group,pose} = makeFishingScene(model);
  const wing = model.getObjectByName('FlipperR');
  pose(0);
  const resting = wing.quaternion.clone();
  pose(1,'wave',1.25);
  assert.ok(wing.quaternion.angleTo(resting)>1);
  pose(2,'plunge',2);
  assert.ok(model.position.z>2 && model.position.y < -1.8);
  pose(3,'plunge',3);
  assert.ok(model.position.y<0 && model.position.y> -1);
  pose(5,'plunge',5);
  assert.ok(model.position.y>0);
  pose(7);
  assert.ok(group.position.equals(bank));
  assert.equal(model.position.length(),0);
});

test('every reaction has distinct motion and returns to the idle pose', async () => {
  const {group,pose} = makeFishingScene(await loadPenguini());
  const distinct = new Set();
  function visiblePose(action, elapsed) {
    // Hold the ambient breathing and blinking clock fixed for comparison.
    pose(1,action,elapsed,.8);
    group.updateMatrixWorld(true);
    const result = [];
    group.traverseVisible(node => {
      assert.ok(node.matrixWorld.elements.every(Number.isFinite),node.name);
      if (node.isMesh || node.isBone) result.push([node.id,...node.matrixWorld.elements]);
    });
    return JSON.stringify(result);
  }
  const idle = visiblePose(undefined,0);
  for (const [action,duration] of Object.entries(durations)) {
    const middle = visiblePose(action,duration/2);
    assert.notEqual(middle,idle,action);
    distinct.add(middle);
    for (let elapsed=0;elapsed<duration;elapsed+=.25) visiblePose(action,elapsed);
    assert.ok(visiblePose(action,duration)===idle,action+' left a pose or prop behind');
  }
  assert.equal(distinct.size,10);
});

test('a visitor on Bluebell footbridge can tap Penguini only in Explore', async t => {
  const model = await loadPenguini();
  const collision = createCollisionMap(JSON.parse(readFileSync('assets/about/village/collision.json')));
  const camera = new THREE.PerspectiveCamera(65,1.5,.08,650);
  camera.position.set(61.26,3.65,-32.99);
  camera.lookAt(bank.x,bank.y+.85,bank.z);
  camera.updateMatrixWorld();
  const {controls,tap,events:lifetime} = tapFixture(t);
  let now = 0, next, draws = 0;
  for (const [key,value] of Object.entries({
    requestAnimationFrame:fn => {next=fn; return 1;},
    cancelAnimationFrame:() => {next=null;}
  })) {
    const original = Object.getOwnPropertyDescriptor(globalThis,key);
    Object.defineProperty(globalThis,key,{value,configurable:true});
    t.after(() => original ? Object.defineProperty(globalThis,key,original) : delete globalThis[key]);
  }
  const activity = createFishing(model,camera,controls,lifetime.signal,createMascotClock(()=>draws++),collision,()=>0);
  function advance() { for (let i=0;i<10;i++) next(now+=50); }
  activity.update([]);
  tap();
  activity.update([.5]);
  assert.equal(activity.group.visible,false);
  activity.update([1]);
  const wing = model.getObjectByName('FlipperR');
  const rest = wing.quaternion.clone();
  tap(5);
  advance();
  assert.ok(wing.quaternion.angleTo(rest)<.1);
  tap();
  advance();
  advance();
  advance();
  assert.ok(wing.quaternion.angleTo(rest)>1);
  assert.ok(model.rotation.y>.7);
  assert.ok(draws>0);
  activity.update([]);
  assert.equal(next,null);
  activity.update([1]);
  camera.position.x -= 40;
  activity.update([1]);
  assert.equal(activity.group.visible,false);
  assert.equal(next,null);
  camera.position.x += 40;
  camera.updateMatrixWorld();
  activity.update([1]);
  lifetime.abort();
  assert.equal(next,null);
  assert.equal(activity.group.visible,false);
});

test('the line stays attached to both ends and the lily pad follows the hat after a dive',async()=>{
  const {group,pose}=makeFishingScene(await loadPenguini());
  const rod=group.getObjectByName('Bamboo rod');
  const line=group.getObjectByName('Fishing line');
  const float=group.getObjectByName('Fishing float');
  const pad=group.getObjectByName('Lily pad');
  for (const t of [0,.85,1.9,3.4]) {
    pose(t,'catch',t);
    const tip=rod.localToWorld(new THREE.Vector3(0,0,1.39));
    const hook=float.getWorldPosition(new THREE.Vector3());
    assert.ok(line.localToWorld(new THREE.Vector3(0,-.5,0)).distanceTo(tip)<.001);
    assert.ok(line.localToWorld(new THREE.Vector3(0,.5,0)).distanceTo(hook)<.001);
  }
  assert.ok(!pad.visible);
  pose(3,'plunge',3);
  assert.equal(pad.parent.name,'Head_•_rotate_here');
  assert.ok(pad.visible && pad.position.y>1.7);
  group.updateMatrixWorld(true);
  const bounds=new THREE.Box3().setFromObject(pad,true);
  assert.ok(bounds.getSize(new THREE.Vector3()).length()<1.1 && !bounds.isEmpty());
});
