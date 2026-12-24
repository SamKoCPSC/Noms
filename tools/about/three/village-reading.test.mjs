import {tapFixture} from './explore-tap-fixture.mjs';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import test from 'node:test';
import * as THREE from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {MeshoptDecoder} from 'meshoptimizer/meshopt_decoder.module.js';
import {createReading,makeReadingScene,readingDurations,readingNook,withDeskCollision} from './owlfredo-reading.js';
import {mascotReactions} from './village-mascot.js';
import {createCollisionMap} from './village-collision.js';
import {createVillageExteriors} from './village-exteriors.js';

async function load(name) {
  const bytes=readFileSync('assets/about/village/'+name+'.glb');
  const loader=new GLTFLoader().setMeshoptDecoder(MeshoptDecoder);
  return (await loader.parseAsync(new Uint8Array(bytes).buffer,'')).scene;
}

test('all nine reading routines are independent of the viewer and return to idle',async()=>{
  const {group,pose}=makeReadingScene(await load('owlfredo'));
  const queue=mascotReactions(readingDurations,()=>.3);
  function snapshot(action,t,yaw) {
    pose(1,action,t,yaw);
    group.updateMatrixWorld(true);
    const result=[];
    group.traverseVisible(obj=>{
      if (!obj.isMesh) return;
      assert.ok(obj.matrixWorld.elements.every(Number.isFinite),obj.name);
      result.push([obj.id,...obj.matrixWorld.elements.map(n=>Math.round(n*1e6))]);
    });
    return JSON.stringify(result);
  }
  const idle=snapshot(undefined,0,0);
  const actions=new Set(),poses=new Set();
  let now=0;
  for (let i=0;i<9;i++) {
    assert.equal(queue.sample(now).action,undefined);
    const {action}=queue.sample(now+=6);
    assert.ok(action && action!=='wave');
    const d=readingDurations[action];
    actions.add(action);
    const middle=snapshot(action,d/2,1.7);
    assert.ok(middle!==idle && middle===snapshot(action,d/2,-1.4),action);
    poses.add(middle);
    assert.ok(snapshot(action,d,1)===idle,action+' should reset the desk and owl');
    now+=d+.01;
  }
  assert.equal(actions.size,9);
  assert.equal(poses.size,9);
});

test('wing tips stay on the page, pencil, teacup and spectacles during pickups',async()=>{
  const {group,pose}=makeReadingScene(await load('owlfredo'));
  const left=group.getObjectByName('Wing_•_waving_shoulder');
  const right=group.getObjectByName('Wing_•_far_shoulder');
  for (const [action,start,end,wing,name,x,y,z] of [
    ['page',.8,1.29,left,'Page edge',-.1845,0,-.206],
    ['tea',.62,4.07,left,'Tea cup',-.166,0,0],
    ['notes',.57,4.04,right,'Recipe pencil',0,.232,0],
    ['glasses',1.69,1.88,right,'Round spectacles',.669,0,0]
  ]) {
    const prop=group.getObjectByName(name);
    for (let t=start;t<=end;t+=.035) {
      pose(t,action,t);
      const grip=wing===left ? new THREE.Vector3(-.82,.273,.104) : new THREE.Vector3(.683,-.138,.12);
      const contact=prop.localToWorld(new THREE.Vector3(x,y,z));
      assert.ok(wing.localToWorld(grip).distanceTo(contact)<.035,action+' '+t);
    }
  }
});

test('the pencil writes on the paper and clears the glasses on its way back',async()=>{
  const {group,pose}=makeReadingScene(await load('owlfredo'));
  const glasses=group.getObjectByName('Round spectacles');
  const pencil=group.getObjectByName('Recipe pencil');
  const book=group.getObjectByName('Open recipe book');
  const point=new THREE.Vector3(),inverse=new THREE.Matrix4();
  for (let t=.5;t<4.1;t+=.05) {
    pose(t,'notes',t);
    group.updateMatrixWorld(true);
    if (t>=1.5 && t<=3.2) {
      const tip=book.worldToLocal(pencil.getWorldPosition(point));
      assert.ok(Math.abs(tip.y-.044)<.001 && tip.x>=.12 && tip.x<=.265);
    }
    inverse.copy(pencil.matrixWorld).invert();
    for (const rim of glasses.children) {
      const vertices=rim.geometry.attributes.position;
      for (let j=0;j<vertices.count;j++) {
        point.fromBufferAttribute(vertices,j).applyMatrix4(rim.matrixWorld).applyMatrix4(inverse);
        if (point.y>0 && point.y<.487) assert.ok(Math.hypot(point.x,point.z)>.027);
      }
    }
  }
});

test('the butterfly stays perched on the moving beak, then flies away',async()=>{
  const {group,pose}=makeReadingScene(await load('owlfredo'));
  const insect=group.getObjectByName('Blue butterfly');
  const beak=group.getObjectByName('Beak_•_downturned_tip');
  const relative=()=>beak.worldToLocal(insect.getWorldPosition(new THREE.Vector3()));
  pose(2.4,'butterfly',2.4);
  assert.ok(insect.visible);
  const perched=relative();
  pose(3.45,'butterfly',3.45);
  assert.ok(relative().distanceTo(perched)<.001);
  pose(4.5,'butterfly',4.5);
  assert.ok(relative().distanceTo(perched)>1);
  pose(5.6,'butterfly',5.6);
  assert.ok(!insect.visible);
});

test('the greeting faces visitors on every side and leaves the desk stationary',async()=>{
  const {group,pose}=makeReadingScene(await load('owlfredo'));
  const head=group.getObjectByName('Head_•_rotate_here');
  const desk=group.getObjectByName('Library desk');
  const origin=desk.getWorldPosition(new THREE.Vector3());
  for (const yaw of [0,-1.12,1.7,-Math.PI,Math.PI-.01]) {
    pose(1.64,'wave',1.64,yaw);
    const facing=head.getWorldDirection(new THREE.Vector3()).setY(0);
    const viewer=new THREE.Vector3(Math.sin(yaw),0,Math.cos(yaw)).applyQuaternion(group.quaternion);
    assert.ok(facing.angleTo(viewer)<.04);
    assert.ok(desk.getWorldPosition(new THREE.Vector3()).distanceTo(origin)<1e-6);
  }
});

test('the desk blocks walking, leaves the entrance open and supports the F key from the path in Explore',async t=>{
  const layout=JSON.parse(readFileSync('assets/about/village/layout.json'));
  const map=createCollisionMap(JSON.parse(readFileSync('assets/about/village/collision.json')));
  const village=createVillageExteriors(layout,map,await load('exteriors'));
  const walk=withDeskCollision(village);
  assert.equal(walk.gap(readingNook.x,readingNook.z+.76,.2,1.32,.3),null);
  for (const [x,y,z] of [layout.walk.entrances[1].end,[-40.15,.3,12.6],[-36.1,.3,11.1]])
    assert.ok(walk.gap(x,z,y,y+1,.3));
  const camera=new THREE.PerspectiveCamera(60,1.5,.08,650);
  camera.position.set(-36.1,2.46,11.1);
  camera.lookAt(readingNook.x,readingNook.y+1.21,readingNook.z);
  camera.updateMatrixWorld();
  const model=await load('owlfredo');
  const {controls,events:lifetime,action,doc}=tapFixture(t);
  const discoveries=[];
  controls.tour.dispatchEvent=event=>discoveries.push([event.type,event.detail]);
  let next,now=0;
  const clock={start:fn=>{next=fn;},stop:()=>{next=null;}};
  const activity=createReading(model,camera,controls,lifetime.signal,clock,village);
  activity.update([]);
  assert.equal(activity.group.visible,false);
  activity.update([1]);
  assert.ok(activity.group.visible);
  controls.refresh();
  assert.equal(action.textContent,'wave to Owlfredo');
  assert.ok(controls.focus.meshes.includes(model.getObjectByName('Tufted_head')));
  const desk=activity.group.getObjectByName('Library desk');
  const boards=desk.children.find(part=>part.isMesh);
  assert.ok(controls.focus.occluders.includes(boards));
  assert.ok(!controls.focus.meshes.includes(boards));
  const key=Object.assign(new Event('keydown',{cancelable:true}),{key:'f'});
  doc.dispatchEvent(key);
  assert.ok(key.defaultPrevented);
  assert.deepEqual(discoveries,[]);
  for (let i=0;i<30;i++) next(now+=50);
  assert.ok(model.rotation.y>.75);
  assert.deepEqual(discoveries,[['noms:discovery','village.wave.owlfredo']]);
  lifetime.abort();
  assert.equal(next,null);
  assert.equal(activity.group.visible,false);
});

test('both spectacle frames sit around the eyes and leave the lenses clear',async()=>{
  const {group,pose}=makeReadingScene(await load('owlfredo'));
  const glasses=group.getObjectByName('Round spectacles');
  assert.equal(glasses.parent.name,'Head_•_rotate_here');
  pose(1);
  group.updateMatrixWorld(true);
  const point=new THREE.Vector3();
  const inverse=glasses.matrixWorld.clone().invert();
  const rim=[0,0];
  for (const mesh of glasses.children) {
    const vertices=mesh.geometry.attributes.position;
    for (let i=0;i<vertices.count;i++) {
      point.fromBufferAttribute(vertices,i).applyMatrix4(mesh.matrixWorld).applyMatrix4(inverse);
      const distance=Math.hypot(Math.abs(point.x)-.389,point.y);
      assert.ok(distance>.25 && Math.abs(point.y)<.33);
      if (distance<.32) rim[Number(point.x>0)]++;
    }
  }
  assert.ok(rim.every(n=>n>50));
});
