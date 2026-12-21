import assert from 'node:assert/strict';
import { test } from 'node:test';
import * as THREE from 'three';
import { choreography, createEggSequence, duration } from './basic-eggs.mjs';
import { pours, transport } from './basic-sauce.mjs';
import { pots, crashes } from './basic-chaos.mjs';
import { eggSounds, sampleRate } from './basic-sound.mjs';

test('all eight plate eggs launch before the three flats empty top down', () => {
  const shots = choreography().filter(s => !s.origin);
  assert.deepEqual(shots.map(s => s.index).sort((a,b) => a-b), Array.from({ length: 80 }, (_, i) => i));
  assert.ok(shots[0].end < shots[1].start);
  assert.deepEqual(shots[0].target.toArray(), [.35, .991, -1.53]);
  for (let i = 0; i < 3; i++) {
    const layer = shots.slice(8+i*24, 32+i*24);
    assert.ok(layer.every(s => Math.floor((s.index-8)/24) === 2-i));
  }
  assert.ok(shots.slice(0,8).every(s => s.index < 8 && s.start < shots[8].start));
  assert.ok(shots.every(s => s.end < 8.4 && s.size < .14));
});

function kitchen() {
  const room = new THREE.Group();
  function add(name, index, height) {
    const mesh = new THREE.Mesh();
    mesh.userData.name = name + (index ? '.' + String(index).padStart(3, '0') : '');
    mesh.position.set(.2, height, .31);
    room.add(mesh);
  }
  for (let i = 0; i < 80; i++) add('Egg', i, i < 8 ? .972 : .905 + Math.floor((i-8)/24)*.067);
  for (let layer = 0; layer < 3; layer++) {
    for (const [name, count] of [['Carton cup',24], ['Carton peak',15], ['Carton lip',4], ['Tray label',1], ['FARM FRESH    /    24',1]]) {
      for (let i=0; i<count; i++) add(name, layer*count+i, .917+.067*layer);
    }
  }
  return room;
}

test('the second wave puts 80 more eggs on cupboards, the sink and the island', () => {
  const room = kitchen();
  const animation = createEggSequence(room);
  const extra = animation.shots.filter(shot => shot.origin);
  const expected = { upper:16, lower:16, basin:10, drainboard:8, worktop:18, island:12 };
  assert.equal(extra.length,80);
  for (const [area,count] of Object.entries(expected)) {
    assert.equal(extra.filter(s => s.area === area).length, count);
  }
  for (const shot of extra) {
    const {x,y,z} = shot.target;
    if (shot.area === 'basin') {
      assert.equal(y,.706);
      assert.ok(x > 1.773 && x < 2.157 && z > -.728 && z < -.097);
    }
    if (shot.area === 'drainboard') assert.equal(y,.905);
    if (shot.wall) assert.ok(y > shot.edge);
    assert.ok(shot.start < shot.end && shot.end < duration);
  }
  const effects = room.getObjectByName('Egg storm');
  const whites = effects.children[0], incoming = effects.children.at(-1);
  for (const time of [8.6,14.5,16.1,17.6]) {
    animation.draw(time);
    const flying = extra.filter(s => s.start <= time && time < s.end);
    assert.ok(flying.length > 0);
    assert.equal(incoming.count,flying.length);
    assert.equal(whites.count,animation.shots.filter(s => s.end < time).length);
    const transforms = incoming.instanceMatrix.array.slice(0,16*flying.length);
    assert.ok(transforms.every(Number.isFinite));
    animation.reset();
    assert.equal(effects.visible,false);
    animation.draw(time);
    assert.deepEqual(incoming.instanceMatrix.array.slice(0,16*flying.length),transforms);
  }
  animation.dispose();
});

test('seeking, interrupting and replaying restore all original kitchen meshes', () => {
  const room = kitchen();
  const original = room.children.slice();
  const transforms = () => original.map(m => [m.visible, ...m.position, ...m.quaternion, ...m.scale]);
  const before = transforms();
  const animation = createEggSequence(room);
  const effects = room.getObjectByName('Egg storm');
  const spray = room.getObjectByName('Sauce, foam and spray');
  for (let i=1; i<duration*30; i++) {
    animation.draw(i/30);
    for (const batch of [...effects.children, spray]) {
      assert.ok(batch.count <= batch.instanceMatrix.count);
    }
    for (const egg of original.slice(0,80)) {
      if (!egg.visible) continue;
      assert.ok(egg.position.y > 0 && egg.position.y < 2.65);
    }
  }
  animation.draw(6.4);
  const mid = transforms();
  animation.draw(8.4);
  assert.equal(original.slice(0,80).filter(m => m.visible).length,0);
  animation.draw(18.18);
  assert.equal(effects.children[0].count,160);
  assert.ok(original.slice(0,80).every(m => !m.visible));
  animation.reset();
  assert.deepEqual(transforms(),before);
  assert.equal(effects.visible,false);
  animation.draw(6.4);
  assert.deepEqual(transforms(),mid);
  animation.draw(duration);
  assert.deepEqual(transforms(),before);
  animation.draw(3.5);
  animation.dispose();
  assert.deepEqual(room.children,original);
  assert.deepEqual(transforms(),before);
});

test('squeezing, lid launches and shattering can be interrupted and replayed', () => {
  const room = kitchen();
  const animation = createEggSequence(room);
  const chaos = room.getObjectByName('Kitchen chaos');
  const spray = chaos.getObjectByName('Sauce, foam and spray');
  const lids = chaos.children.filter(m => m.name === 'Pot lid');
  const lidHeights = lids.map(lid => lid.position.y);
  const dishes = chaos.children.filter(m => ['Soup bowl', 'Dinner plate'].includes(m.name));
  const snapshot = () => {
    const state = [];
    chaos.traverse(m => state.push([m.visible,...m.position,...m.quaternion,...m.scale]));
    return [state, spray.instanceMatrix.array.slice(0,16*spray.count)];
  };
  const idle = snapshot();
  assert.equal(spray.count, 0);
  assert.equal(dishes.length, crashes.length);
  const bottle = chaos.getObjectByName('Ketchup squeeze bottle');
  animation.draw(pours[0][0] + transport);
  assert.ok(bottle.scale.x < bottle.scale.y);
  assert.ok(spray.count > 0);
  for (const [i,{pop}] of pots.entries()) {
    animation.draw(pop+.25);
    assert.ok(lids[i].position.y > lidHeights[i] + .2);
  }
  for (const [i,[impact]] of crashes.entries()) {
    animation.draw(impact);
    const piece = dishes[i].children[0];
    const start = piece.position.clone();
    animation.draw(impact+.15);
    assert.ok(start.distanceTo(piece.position) > .09);
    assert.ok(piece.visible && piece.scale.x > 0);
  }
  const clash = snapshot();
  assert.ok(clash[1].every(Number.isFinite));
  animation.reset();
  assert.deepEqual(snapshot(),idle);
  animation.draw(crashes.at(-1)[0]+.15);
  assert.deepEqual(snapshot(),clash);
  animation.draw(duration);
  assert.deepEqual(snapshot(),idle);
  animation.dispose();
  assert.equal(chaos.parent,null);
});

test('ketchup and mustard stay attached to their nozzles and leave matching trails after impact', () => {
  const room = kitchen();
  const animation = createEggSequence(room);
  const chaos = room.getObjectByName('Kitchen chaos');
  const jets = chaos.children.filter(m => m.name === 'Sauce jet');
  const trails = chaos.children.filter(m => m.name === 'Sauce trail');
  const bottles = ['Ketchup', 'Mustard'].map(name => chaos.getObjectByName(name+' squeeze bottle'));
  const pigments = bottles.map(body => body.children[0].material.color);
  assert.ok(pigments[0].r > .4 && pigments[0].g < .05);
  assert.ok(pigments[1].r > .8 && pigments[1].g > .35 && pigments[1].b < .05);
  assert.equal(jets.length,pours.length);
  assert.equal(trails.length,pours.length);
  for (const [i,[start,side,span]] of pours.entries()) {
    const jet = jets[i], trail = trails[i];
    assert.ok(jet.material.color.equals(pigments[side]));
    assert.ok(trail.material.color.equals(pigments[side]));
    animation.draw(start+transport*.5);
    assert.ok(jet.visible && !trail.visible);
    animation.draw(start+transport+.06);
    assert.ok(jet.visible && trail.visible);
    const {position,normal} = jet.geometry.attributes;
    assert.ok(position.array.every(Number.isFinite) && normal.array.every(Number.isFinite));
    const nozzle = bottles[side].localToWorld(new THREE.Vector3(0,.185,0));
    assert.ok(new THREE.Vector3().fromBufferAttribute(position,0).distanceTo(nozzle) < .015);
    animation.draw(start+span+transport+.01);
    assert.ok(!jet.visible && trail.visible);
    const settled = trail.geometry.attributes.position.array.slice();
    animation.draw(start+span+transport+1);
    assert.notDeepEqual(trail.geometry.attributes.position.array,settled);
    animation.reset();
    assert.ok([...jets,...trails].every(m => !m.visible));
    animation.draw(start+span+transport+.01);
    assert.deepEqual(trail.geometry.attributes.position.array,settled);
  }
  animation.dispose();
});

test('boil-over reaches the rim, hob and floor in order and rewinds cleanly', () => {
  const room = kitchen();
  const animation = createEggSequence(room);
  const flows = room.getObjectByName('Kitchen chaos').children.filter(m => m.name === 'Boil-over');
  assert.equal(flows.length, pots.length);
  for (const [i, water] of flows.entries()) {
    const { pop } = pots[i];
    const crown = water.getObjectByName('Rolling boil');
    const channel = water.getObjectByName('Hob spill');
    const fall = water.getObjectByName('Cascade');
    animation.draw(pop-.1);
    assert.equal(water.visible, false);
    animation.draw(pop+.15);
    assert.ok(water.visible && crown.visible);
    assert.equal(channel.visible, false);
    animation.draw(pop+.44);
    assert.ok(channel.visible);
    assert.equal(fall.visible, false);
    animation.draw(pop+2);
    assert.ok(fall.visible);
    const position = fall.geometry.attributes.position;
    assert.ok(position.getY(0) > .9);
    assert.ok(position.getY(position.count-1) < .03);
  }

  const vertices = () => flows.flatMap(group => group.children.map(mesh => {
    const { position, normal } = mesh.geometry.attributes;
    assert.ok(position.array.every(Number.isFinite));
    assert.ok(normal.array.every(Number.isFinite));
    return position.array.slice();
  }));
  animation.draw(12.4);
  const crest = vertices();
  animation.draw(12.5);
  assert.notDeepEqual(vertices(),crest);
  animation.reset();
  assert.ok(flows.every(group => !group.visible));
  animation.draw(12.4);
  assert.deepEqual(vertices(),crest);
  animation.dispose();
});

test('eggs launch silently and use the crisp crack by default at every landing', () => {
  const samples = eggSounds();
  assert.equal(samples.length, Math.round(duration * sampleRate));
  assert.ok(samples.every(s => Math.abs(s) < .8));
  assert.deepEqual(samples, eggSounds({style:'crack'}));
  const first = Math.floor(choreography()[0].end*sampleRate);
  assert.ok(samples.subarray(0,first).every(s => s === 0));
  // Several more eggs launch during this gap, before other kitchen effects.
  assert.ok(samples.subarray(1.8*sampleRate,2.08*sampleRate).every(s => s === 0));
  // No reset jingle after the tail of the last shell impact.
  const last = Math.max(...choreography().map(s => s.end));
  assert.ok(samples.subarray(Math.ceil((last+.48)*sampleRate)).every(s => s === 0));
  for (const end of [
    ...choreography().map(s => s.end), ...crashes.map(([impact]) => impact),
    ...pots.map(p => p.pop+.873), ...pours.map(([start]) => start+transport),
  ]) {
    assert.ok(samples.subarray(end*sampleRate,(end+.04)*sampleRate).some(s => Math.abs(s) > .04));
  }
});

test('alternate egg sounds follow the same hits and leave the kitchen effects alone', () => {
  const original = eggSounds({style:'original'});
  const events = choreography();
  const first = Math.floor(events[0].end*sampleRate);
  const attacks = new Set();
  for (const style of ['crack','splat','smash','pop']) {
    const mix = eggSounds({style});
    const hits = eggSounds({style, impactsOnly:true});
    assert.ok(mix.every(s => Number.isFinite(s) && Math.abs(s) < .8));
    assert.ok(hits.subarray(0,first).every(s => s === 0));
    assert.deepEqual(mix.subarray(0,first),original.subarray(0,first));
    // The dishes, bottles and stove continue here after the first volley.
    const quiet = track => track.subarray(12*sampleRate,13*sampleRate);
    assert.ok(quiet(hits).every(s => s === 0));
    assert.deepEqual(quiet(mix),quiet(original));
    for (const {end} of events) {
      const i = Math.floor(end*sampleRate);
      assert.ok(hits.subarray(i,i+.04*sampleRate).some(s => Math.abs(s) > .035));
    }
    attacks.add(hits.slice(first,first+96).join(','));
  }
  assert.equal(attacks.size,4);
});
