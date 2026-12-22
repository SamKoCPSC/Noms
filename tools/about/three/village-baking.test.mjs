import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import test from 'node:test';
import * as THREE from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {MeshoptDecoder} from 'meshoptimizer/meshopt_decoder.module.js';
import {bakery,bakingDurations,makeBakingScene,withBakeryCollision} from './pandacotta-baking.js';
import {createMascotClock,mascotReactions} from './village-mascot.js';
import {createCollisionMap} from './village-collision.js';

async function bakingScene() {
  const bytes=readFileSync('assets/about/village/pandacotta.glb');
  const loader=new GLTFLoader().setMeshoptDecoder(MeshoptDecoder);
  const {scene:model}=await loader.parseAsync(new Uint8Array(bytes).buffer,'');
  return {model,...makeBakingScene(model)};
}

test('nine baking activities run once each and return the whole station to rest',async()=>{
  const {pose,group}=await bakingScene();
  const reactions=mascotReactions(bakingDurations,()=>.45);
  const actions=new Set(),poses=new Set();
  function snapshot(action,t,yaw) {
    pose(1,action,t,yaw);
    group.updateMatrixWorld(true);
    const result=[];
    group.traverseVisible(p=>{
      if (!p.isMesh) return;
      if (p.isInstancedMesh) assert.ok(p.count>0,p.name);
      assert.ok(p.matrixWorld.elements.every(Number.isFinite),p.name);
      result.push([p.id,...p.matrixWorld.elements.map(n=>Math.round(n*1e7))]);
    });
    return JSON.stringify(result);
  }
  const idle=snapshot(undefined,0,0);
  const bench=group.getObjectByName('Pastry bench');
  assert.equal(bench.children.length,1,'batch bench and decorations into one draw');
  assert.ok(bench.children[0].geometry.index.count>15000);
  let now=0;
  for (let i=0;i<9;i++) {
    assert.equal(reactions.sample(now).action,undefined);
    now+=6;
    const {action}=reactions.sample(now);
    assert.ok(action && action!=='wave');
    actions.add(action);
    const d=bakingDurations[action];
    const middle=snapshot(action,d/2,1);
    assert.ok(middle!==idle && middle===snapshot(action,d/2,-2),action);
    poses.add(middle);
    assert.ok(snapshot(action,d,1)===idle,action+' left a prop or pose behind');
    now+=d+.01;
  }
  assert.equal(actions.size,9);
  assert.equal(poses.size,9);
});

test('the flour wave turns toward visitors on either side or behind, then settles',async()=>{
  const {model,group,pose}=await bakingScene();
  const head=model.getObjectByName('Head_•_rotate_here');
  const flour=group.getObjectByName('Flour puff');
  const paw=model.getObjectByName('Paw_•_waving_shoulder');
  const rest=paw.quaternion.clone();
  for (const yaw of [0,.82,-1.5,Math.PI,-Math.PI+.01]) {
    pose(1.55,'wave',1.55,yaw);
    const facing=head.getWorldDirection(new THREE.Vector3());
    facing.y=0;
    const expected=new THREE.Vector3(Math.sin(yaw),0,Math.cos(yaw)).applyQuaternion(group.quaternion);
    assert.ok(facing.angleTo(expected)<.06,yaw);
    assert.ok(rest.angleTo(paw.quaternion)>.8);
    assert.ok(flour.visible);
    pose(0,'wave',bakingDurations.wave,yaw);
    assert.equal(flour.visible,false);
    assert.ok(Math.abs(model.rotation.y)<1e-6);
  }
});

test('the pin stays in reach of both paws and the errant toss lands on the toque',async()=>{
  const {model,group,pose}=await bakingScene();
  const pin=group.getObjectByName('Rolling pin');
  const hat=model.getObjectByName('Chef_hat_•_tilt');
  const dough=group.getObjectByName('Brioche dough');
  const arms=['Paw_•_waving_shoulder','Baking shoulder'].map(name=>model.getObjectByName(name));
  for (let t=1.3;t<=3.6;t+=.05) {
    pose(t,'roll',t);
    for (const [i,arm] of arms.entries()) {
      const handle=pin.localToWorld(new THREE.Vector3(i ? .299 : -.299,0,0));
      const grip=arm.localToWorld(new THREE.Vector3(-.744,.24,0));
      assert.ok(grip.distanceTo(handle)<.11,'roll '+t);
    }
  }
  pose(1.75,'hat',1.75);
  assert.ok(dough.position.y>2.6);
  for (let t=2.2;t<3.5;t+=.15) {
    pose(t,'hat',t);
    group.updateMatrixWorld(true);
    assert.ok(new THREE.Box3().setFromObject(hat,true).intersectsBox(new THREE.Box3().setFromObject(dough,true)));
  }
  pose(1.75,'toss',1.75);
  assert.ok(dough.position.y<2.1 && dough.position.z>.7);
});

test('Pandacotta clears the worktop while leaning and pivoting toward visitors',async()=>{
  const {model,group,pose}=await bakingScene();
  // Measure in bench space. A world-axis bounding box includes empty corners.
  group.position.setScalar(0);
  group.rotation.y=0;
  const point=new THREE.Vector3();
  const parts=[];
  model.traverseVisible(node=>{
    if (node.isMesh && /Apron|Mitten|Torso/.test(node.name)) parts.push(node);
  });
  assert.ok(parts.length>3);
  for (const [action,duration] of Object.entries(bakingDurations)) {
    for (const yaw of action==='wave' ? [-2,1.5,Math.PI] : [0]) {
      for (let t=0;t<duration;t+=.12) {
        pose(t,action,t,yaw);
        group.updateMatrixWorld(true);
        for (const part of parts) {
          const positions=part.geometry.attributes.position;
          for (let i=0;i<positions.count;i++) {
            point.fromBufferAttribute(positions,i).applyMatrix4(part.matrixWorld);
            if (point.z>.499 && point.y>.52 && point.y<.624)
              assert.fail(part.name+' crossed the worktop during '+action+' at '+t);
          }
        }
      }
    }
  }
});

test('the bench stops walkers but the bakery entrance remains open',()=>{
  const map=createCollisionMap(JSON.parse(readFileSync('assets/about/village/collision.json')));
  const walk=withBakeryCollision(map);
  assert.equal(walk.gap(bakery.x+.43,bakery.z+.76,.3,1.5,.3),null);
  for (const [x,z] of [[-12.3,20.45],[-5.53,12.79],[-11,16]])
    assert.ok(walk.gap(x,z,.3,1.5,.3));
});

test('two visible mascots request a single frame and draw together',t=>{
  let next,requests=0,draws=0;
  for (const [key,value] of Object.entries({
    document:{hidden:false},
    requestAnimationFrame:fn=>{next=fn; return ++requests;},
    cancelAnimationFrame:()=>{next=null;}
  })) {
    const original=Object.getOwnPropertyDescriptor(globalThis,key);
    Object.defineProperty(globalThis,key,{value,configurable:true});
    t.after(()=>original ? Object.defineProperty(globalThis,key,original) : delete globalThis[key]);
  }
  const clock=createMascotClock(()=>draws++);
  const calls=[];
  const a=()=>{calls.push('a');return true;};
  const b=()=>{calls.push('b');return true;};
  clock.start(a);
  clock.start(b);
  assert.equal(requests,1);
  next(100);
  assert.deepEqual(calls,['a','b']);
  assert.equal(draws,1);
  clock.stop(a);
  next(150);
  assert.deepEqual(calls,['a','b','b']);
  clock.stop(b);
  assert.equal(next,null);
});

test('the icing grows from the cupcake to the moving nozzle',async()=>{
  const {group,pose}=await bakingScene();
  const frosting=group.getObjectByName('Pink icing');
  const cake=group.getObjectByName('Cupcake');
  const bag=group.getObjectByName('Piping bag');
  const mesh=frosting.children[0], geometry=mesh.geometry;
  const point=new THREE.Vector3();
  let previous=0;
  for (const t of [1.85,2.1,2.7,3.2,3.6]) {
    pose(t,'decorate',t);
    group.updateMatrixWorld(true);
    const {count}=geometry.drawRange;
    assert.ok(frosting.visible && count>previous && count<=geometry.index.count);
    previous=count;
    // The exposed end of the tube should track the tip throughout piping,
    // even after the GLB has been compressed and its vertices reordered.
    for (let i=count-3;i<count;i++) {
      point.fromBufferAttribute(geometry.attributes.position,geometry.index.getX(i));
      mesh.localToWorld(point);
      assert.ok(point.distanceTo(bag.getWorldPosition(new THREE.Vector3()))<.065);
      assert.ok(cake.worldToLocal(point).y>.14);
    }
  }
  pose(0);
  assert.ok(!frosting.visible);
});
