import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
import * as THREE from 'three';
import {tapFixture,loadScene} from './explore-tap-fixture.mjs';
import {createCollisionMap, createWalkBody} from './village-collision.js';
import {createWalkSurface} from './village-walk.js';
import {createWaddleOn,vigil,withWaddleOnCollision} from './village-waddle-on.js';

const data = id=>JSON.parse(readFileSync('assets/about/village/'+id+'.json'));
const collision = createCollisionMap(data('collision'));

function music(t,tour) {
  let Soundtrack;
  const cues = [];
  const mockAudio = ()=>Object.assign(new EventTarget(),{
    currentTime:0,paused:true,muted:false,pauses:0,plays:0,
    async play(){this.plays++;this.paused=false;},
    pause(){this.pauses++;this.paused=true;},
    load(){},removeAttribute(name){delete this[name];}
  });
  function Audio() {
    const cue = mockAudio();
    cues.push(cue);
    return cue;
  }
  runInNewContext(readFileSync('assets/about-tour-music.js','utf8'),{
    customElements:{get(){},define(_,type){Soundtrack=type;}},
    Audio,HTMLElement:class {},AbortController,queueMicrotask:fn=>fn(),
    MutationObserver:class {observe(){} disconnect(){}}
  });
  const audio = mockAudio();
  const status = {};
  const button = new EventTarget();
  const element = new Soundtrack();
  element.dataset = {memorialMusic:'echoes-of-home-memorial.mp3'};
  element.closest = ()=>Object.assign(new EventTarget(),{dataset:{entryState:'ready'}});
  element.querySelectorAll = ()=>[{dataset:{audio:'track.mp3'},textContent:'Amberlight'}];
  element.querySelector = selector=>({audio,'.tour-music-play':button,'.tour-music-status':status}[selector] ?? {});
  tour.querySelector = ()=>element;
  element.connectedCallback();
  t.after(()=>element.disconnectedCallback());
  return {audio,button,cues,status,element};
}

async function setup(t) {
  const fixture = tapFixture(t,{});
  const {controls,camera,events} = fixture;
  const soundtrack = music(t,controls.tour);
  const model = await loadScene('waddle-on');
  let frame;
  const clock = {start(fn){frame=fn;},stop(){frame=null;}};
  const memorial = createWaddleOn(model,camera,controls,events.signal,clock,collision);
  const {group} = memorial;
  camera.position.copy(group.localToWorld(new THREE.Vector3(0,2,2.9)));
  camera.lookAt(group.localToWorld(new THREE.Vector3(0,.84,.1)));
  camera.updateMatrixWorld();
  const heads = ['L','R'].map(id=>group.getObjectByName('Head_'+id));
  const dusk = group.getObjectsByProperty('isMesh',true)
    .find(p=>p.material.uniforms?.power && !p.material.depthTest);
  function tick(ms) {
    fixture.advance(ms);
    frame?.(performance.now());
    controls.refresh();
  }
  const snow = group.getObjectByName('Memorial snowfall');
  return {...fixture,...soundtrack,memorial,clock,heads,dusk,snow,tick};
}

test('the shipped memorial includes both signs and places each light above its candle',async t=>{
  const {memorial:{group}} = await setup(t);
  assert.ok(group.getObjectByName('Plaque').getObjectByName('Inscription').isMesh);
  assert.ok(group.getObjectByName('Island').getObjectByName('PizzaSign').isMesh);
  const halo = group.getObjectByProperty('isInstancedMesh',true);
  assert.equal(halo.count,8);
  for (let i=0;i<halo.count;i++) {
    const point = group.getObjectByName('Flame_'+(i+1));
    const candle = new THREE.Box3().setFromObject(point.parent);
    const flame = new THREE.Matrix4();
    halo.getMatrixAt(i,flame);
    const world = halo.localToWorld(new THREE.Vector3().setFromMatrixPosition(flame));
    assert.ok(world.distanceTo(point.getWorldPosition(new THREE.Vector3()))<.001);
    assert.ok(world.y>candle.max.y && world.y<candle.max.y+.1);
  }
});

test('walk from the campsite to the plaque and stop at the plinth',async t=>{
  const {camera,controls,memorial} = await setup(t);
  const layout = data('layout');
  const surface = createWalkSurface(layout);
  const body = createWalkBody(surface,withWaddleOnCollision(collision));
  const campsite = layout.stops.findIndex(stop=>stop.id==='riverside-campsite');
  const [x,,z] = layout.walk.entrances[campsite].end;
  const walker = body.spawn(x,z);
  const front = memorial.group.localToWorld(new THREE.Vector3(0,0,2.95));
  body.move(walker,-50,-56,0,0);
  body.move(walker,front.x,front.z,0,0);
  assert.ok(Math.hypot(walker.x-front.x,walker.z-front.z)<.01);
  camera.position.set(walker.x,walker.feet+surface.sample(walker.x,walker.z).eyeHeight,walker.z);
  camera.lookAt(memorial.group.localToWorld(new THREE.Vector3(0,.5,.73)));
  camera.updateMatrixWorld();
  memorial.update([1]);
  controls.refresh();
  assert.equal(controls.focus?.action,'pay respects');
  body.move(walker,vigil.x,vigil.z,0,0);
  assert.ok(Math.hypot(walker.x-vigil.x,walker.z-vigil.z)>1);
});

test('F plays Echoes of Home, dims the world, bows both heads and restores everything at nine seconds',async t=>{
  const {camera,memorial,controls,doc,audio,cues,status,clock,heads,dusk,snow,tick,tap} = await setup(t);
  const eyes = heads.flatMap(head=>head.children.filter(child=>child.name.startsWith('Eye_')));
  assert.equal(eyes.length,4);
  assert.equal(snow.visible,false);
  const original = camera.matrixWorld.clone();
  memorial.update([]);
  controls.refresh();
  assert.ok(!controls.focus);
  memorial.update([1]);
  controls.refresh();
  assert.equal(controls.focus.action,'pay respects');
  audio.currentTime=42.25;
  assert.equal(cues.length,0);
  doc.dispatchEvent(Object.assign(new Event('keydown'),{key:'f'}));
  assert.equal(audio.pauses,1);
  assert.equal(cues.length,1);
  assert.equal(cues[0].src,'echoes-of-home-memorial.mp3');
  assert.equal(cues[0].plays,1);
  assert.match(status.textContent,/Echoes Of Home/);
  assert.ok(clock.ambientPaused);
  assert.ok(!controls.focus);
  tap();
  tick(1000);
  assert.equal(dusk.material.uniforms.power.value,.5);
  assert.equal(snow.visible,true);
  assert.equal(snow.material.uniforms.amount.value,.5);
  assert.equal(heads.length,2);
  assert.ok(heads.every(h=>h.rotation.x<.2));
  tick(2050);
  assert.ok(heads.every(h=>h.rotation.x>.7));
  assert.ok(eyes.every(eye=>eye.scale.y<.1));
  assert.equal(dusk.material.uniforms.power.value,1);
  tick(4950);
  assert.equal(dusk.material.uniforms.power.value,.5);
  assert.equal(audio.plays,1);
  tick(1000);
  assert.equal(audio.plays,2);
  assert.ok(cues[0].paused);
  assert.equal(audio.src,'track.mp3');
  assert.equal(audio.currentTime,42.25);
  assert.equal(status.textContent,'Amberlight');
  assert.ok(!clock.ambientPaused && !dusk.visible);
  assert.ok(!snow.visible);
  assert.ok(heads.every(h=>h.rotation.x<.2));
  assert.ok(eyes.every(eye=>eye.scale.y===1));
  assert.ok(original.equals(camera.matrixWorld));
  assert.equal(controls.focus.action,'pay respects');
});

test('touch, cancellation and leaving Explore respect manual music choices',async t=>{
  const {memorial,audio,button,cues,tick,doc,clock,tap,dusk,camera,events} = await setup(t);
  const toggle=()=>button.dispatchEvent(new Event('click'));
  memorial.update([1]);
  toggle();
  tap();
  tick(4000);
  assert.ok(dusk.visible);
  assert.equal(cues[0].plays,0);
  memorial.update([]);
  assert.ok(!dusk.visible && !clock.ambientPaused);
  assert.equal(audio.plays,1);
  memorial.update([1]);
  toggle();
  tap();
  toggle();
  assert.ok(cues[1].paused);
  doc.hidden=true;
  doc.dispatchEvent(new Event('visibilitychange'));
  assert.ok(!clock.ambientPaused);
  assert.equal(audio.plays,2);
  doc.hidden=false;
  toggle();
  tap();
  camera.position.x+=14;
  memorial.update([1]);
  assert.ok(cues[2].paused);
  assert.equal(audio.plays,4);
  camera.position.x-=14;
  tap();
  events.abort();
  assert.ok(cues[3].paused);
  assert.equal(audio.plays,5);
  assert.ok(!clock.ambientPaused);
});

test('reduced motion keeps the tribute and skips drifting snow',async t=>{
  const {memorial,tap,tick,dusk,snow} = await setup(t);
  const previous = Object.getOwnPropertyDescriptor(globalThis,'matchMedia');
  Object.defineProperty(globalThis,'matchMedia',{configurable:true,value:()=>({matches:true})});
  t.after(()=>previous ? Object.defineProperty(globalThis,'matchMedia',previous) : delete globalThis.matchMedia);
  memorial.update([1]);
  tap();
  tick(4000);
  assert.ok(dusk.visible);
  assert.ok(!snow.visible);
});

test('the music button controls the excerpt and leaving About stops both players',t=>{
  const {element,audio,cues,button} = music(t,{});
  element.setMemorialActive(true);
  button.dispatchEvent(new Event('click'));
  assert.ok(cues[0].paused);
  button.dispatchEvent(new Event('click'));
  assert.equal(cues[0].plays,2);
  assert.ok(audio.paused);
  element.disconnectedCallback();
  assert.ok(cues[0].paused && audio.paused);
  assert.equal(audio.plays,1);
});
