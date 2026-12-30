import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import test from 'node:test';
import {createCollisionMap,createWalkBody} from './village-collision.js';
import {createWalkSurface} from './village-walk.js';

const read = name => JSON.parse(readFileSync(`assets/about/village/${name}.json`));
const layout = read('layout');
const village = createCollisionMap(read('collision'));
const surface = createWalkSurface(layout);

function flatRoom(spans) {
 const wall = createCollisionMap({
  minX: 0, minZ: 0, width: 32, depth: 24, cell: .25, unit: .125,
  // A single wall or shelf between x=3 and x=3.25, with a doorway from z=3 to 4.5.
  profiles: [[],spans],
  rows: Array.from({length:24}, (_,z) => z>=12 && z<18 ? [0,0] : [0,0,12,1,13,0]),
 });
 return createWalkBody({sample:()=>({floor:0,eyeHeight:1.65}),constrain:(x,z)=>[x,z]},wall);
}

test('swept body stops at thin walls, slides alongside them and fits through doors',()=>{
 const room=flatRoom([0,40]), body=room.spawn(1,1);
 room.move(body,6,1,0,0);
 assert.ok(body.x>2.5 && body.x<=2.7);
 room.move(body,6,2,1,0); // pushing diagonally into the wall at jump apex
 assert.ok(body.x<=2.7 && Math.abs(body.z-2)<1e-6);
 room.move(body,body.x,3.75,0,0);
 room.move(body,6,3.75,0,0);
 assert.ok(Math.abs(body.x-6)<1e-6);
 const displaced=room.spawn(3.1,1);
 assert.ok(displaced.x<=2.7 || displaced.x>=3.55);
});

test('crouching fits under shelves and standing or jumping cannot push the head through',()=>{
 const room=flatRoom([11,13]), body=room.spawn(1,1);
 room.move(body,3.1,1,0,0);
 assert.ok(body.x<=2.7);
 room.move(body,3.1,1,0,.6);
 assert.ok(Math.abs(body.x-3.1)<1e-6);
 room.move(body,body.x,1,1,.6);
 assert.ok(Math.abs(body.feet+body.height-1.375)<1e-6);
 room.move(body,body.x,1,0,0);
 assert.equal(body.height,1.375);
 room.move(body,5,1,0,0);
 assert.equal(body.height,1.79);
});

test('a jump can clear a low obstacle, land on top, and step back down',()=>{
 const room=flatRoom([0,6]), body=room.spawn(1,1);
 room.move(body,3.1,1,0,0);
 assert.ok(body.x<=2.7);
 room.move(body,3.1,1,1,0);
 assert.ok(Math.abs(body.x-3.1)<1e-6);
 room.move(body,body.x,1,0,0);
 assert.equal(body.feet,.75);
 room.move(body,5,1,0,0);
 assert.equal(body.feet,0);
});

test('the shipped collision map keeps all twelve entrance approaches open',()=>{
 for(const {end,threshold,width} of layout.walk.entrances){
  const walk=createWalkBody(surface,village),body=walk.spawn(end[0],end[2]);
  assert.ok(Math.hypot(body.x-end[0],body.z-end[2])<width/2);
  walk.move(body,threshold[0],threshold[2],0,0);
  assert.ok(Math.hypot(body.x-threshold[0],body.z-threshold[2])<1e-5);
 }
});

test('Sourdough Rise connects through both doors of The Unmelted Cottage', () => {
 const path = [
  [-1,29.92], [-4.6,29.86], [-6,29.1], [-8,27.85], [-13.36,27.81], // street to porch
  [-15.95,27.81], [-20.30,29.65], [-22.91,29.65], // front door around the peninsula
  [-22.91,31.8], [-22.91,33.6], // back door to meadow
 ];
 for (const route of [path, [...path].reverse()]) {
  const walk=createWalkBody(surface,village), body=walk.spawn(...route[0]);
  for (const [x,z] of route) {
   walk.move(body,x,z,0,0);
   assert.ok(Math.hypot(body.x-x,body.z-z)<.01, `blocked on the way to ${x}, ${z}`);
   if(x < -15 && z < 32) {
    assert.equal(body.height,1.79, 'can walk upright through both entrances');
    assert.ok(Math.abs(body.feet+.08)<.05, 'standing on the cottage floor');
   }
  }
 }
});

test('the cottage counter, exterior and ceiling constrain movement', () => {
 const walk=createWalkBody(surface,village);
 const cook=walk.spawn(-22,27.81);
 walk.move(cook,-20,27.81,0,0);
 assert.ok(cook.x>-22 && cook.x<-21.6, 'peninsula blocks the cook');
 const visitor=walk.spawn(-16.55,27.81);
 walk.move(visitor,visitor.x,visitor.z,2,0);
 assert.ok(visitor.feet>.3 && visitor.feet+visitor.height<2.8, 'jump stops below the roof');
 walk.move(visitor,visitor.x,24,0,0);
 assert.ok(visitor.z>25.7 && visitor.z<26.7, 'cannot walk through the side of the house');
});

test('Market Mews leads through Chilli Jam Kitchen and around its island in both directions', () => {
 const path = [
  [18,22.55], [19.84,22.86], [21.75,23.18], [23.95,23.17], [24.6,23.14], // limestone walk
  [25.8,22.69], [27.09,22.69], [29.76,22.69], // porch and front door
  [29.76,21.06], [32.126,21.06], [32.126,25.42], [29.76,25.42], [29.76,22.69],
 ];
 for (const route of [path, [...path].reverse()]) {
  const walk=createWalkBody(surface,village), body=walk.spawn(...route[0]);
  for (const [x,z] of route) {
   walk.move(body,x,z,0,0);
   assert.ok(Math.hypot(body.x-x,body.z-z)<.01, `blocked on the way to ${x}, ${z}`);
   if (x>=25.8) {
    assert.equal(body.height,1.79, 'adult scale from the porch onwards');
    assert.ok(Math.abs(body.feet-.165)<.05, 'standing on the porch or shop floor');
   }
  }
 }
});

test('Chilli Jam Kitchen blocks the island, dining table, ceiling and closed patio doors', () => {
 const walk=createWalkBody(surface,village);
 const cook=walk.spawn(29.76,23.24);
 walk.move(cook,31.25,23.24,0,0);
 assert.ok(cook.x>29.76 && cook.x<30.45, 'island blocks the cook');
 const diner=walk.spawn(29.76,25.42);
 walk.move(diner,27.9,25.42,0,0);
 assert.ok(diner.x>28.92 && diner.x<29.76, 'dining table blocks the aisle');
 const visitor=walk.spawn(29.76,23.24);
 walk.move(visitor,visitor.x,visitor.z,2.4,0);
 assert.ok(visitor.feet>.5 && visitor.feet+visitor.height<3.2, 'jump stops at the ceiling');
 const guest=walk.spawn(32.5,30);
 walk.move(guest,32.5,26,0,0);
 assert.ok(guest.z>26.85 && guest.z<27.5, 'can step onto the terrace but cannot pass through glass');
});

test('walk both ways between Supper Lane and the kitchens and stores at The Sauce', () => {
 for (const side of [-1,1]) {
  const path = [
   [9,51], [15,50.4], [19.8,50], [19.04,54], [19.28,56], // lane and limestone walk
   [20,60.3], [20,64], [20,67.4], [20,72.73], // red carpet, entrance and dining room
   // Follow the outer aisle around the angled pass, then through the rear door.
   ...[[4.73,72.73], [4.73,75.13], [5.65,75.21], [5.65,75.6], [6.08,76.81],
       [5.41,77.78], [5.23,79.53], [4.96,84.04], [4.96,85.7], [.71,85.7]]
       .map(([offset,z])=>[20+side*offset,z]),
  ];
  for (const route of [path, [...path].reverse()]) {
   const walk=createWalkBody(surface,village), body=walk.spawn(...route[0]);
   for (const [x,z] of route) {
    walk.move(body,x,z,0,0);
    assert.ok(Math.hypot(body.x-x,body.z-z)<.01, `blocked on the way to ${x}, ${z}`);
    if (z>=64) {
     assert.equal(body.height,1.79);
     assert.ok(Math.abs(body.feet+.365)<.04, 'standing on the foundation above the meadow');
    }
   }
  }
 }
});

test('ropes, tables, pass, kitchen benches, rear wall and ceiling block movement at The Sauce', () => {
 for (const [x,z,dx,dz,limit] of [
  [20,64,3,0,1.1], [20,71,4,0,1.9], [20,74,0,5,1.4],
  [15.2,80,2,0,.4], [19.2,85.7,0,4,1.5],
 ]) {
  const walk=createWalkBody(surface,village), body=walk.spawn(x,z);
  assert.deepEqual([body.x,body.z],[x,z]);
  walk.move(body,x+dx,z+dz,0,0);
  const moved=Math.hypot(body.x-x,body.z-z);
  assert.ok(moved>0 && moved<limit, `unexpected travel from ${x}, ${z}`);
 }
 const walk=createWalkBody(surface,village), guest=walk.spawn(20,70);
 walk.move(guest,20,70,4,0);
 assert.ok(guest.feet>0 && guest.feet+guest.height<3.5, 'jump stops at the dining room ceiling');
});

test('Bluebell footbridge carries walkers from Simmer Street to the bench and back', () => {
 const street = [49.6, -29.7], landing = [68.585, -35.991];
 const length = Math.hypot(landing[0]-street[0], landing[1]-street[1]);
 const dx = (landing[0]-street[0])/length, dz = (landing[1]-street[1])/length;
 const along = (distance, side=0) => [street[0]+dx*distance-dz*side, street[1]+dz*distance+dx*side];

 for (const side of [-.45, 0, .45]) {
  const walk = createWalkBody(surface, village), body = walk.spawn(...along(0, side));
  for (const distance of [12.4, length, 12.4, 0]) {
   const [x,z] = along(distance, side);
   walk.move(body,x,z,0,0);
   assert.ok(Math.hypot(body.x-x,body.z-z)<.01, 'clear walking lane in both directions');
   if (distance===12.4) assert.ok(body.feet>surface.sample(x,z).floor+.75, 'standing on the raised deck');
  }
 }

 const walk = createWalkBody(surface,village), body = walk.spawn(...street);
 const [x,z] = along(12.4);
 for (const side of [-1,1]) {
  walk.move(body,x,z,0,0);
  walk.move(body,...along(12.4,side*3),0,0);
  const lateral = side*((body.z-z)*dx-(body.x-x)*dz);
  assert.ok(lateral>.3 && lateral<1.18, 'handrail blocks walking off the deck');
 }
 walk.move(body,x,z,0,0);
 walk.move(body,...along(24),0,0);
 const travel=(body.x-street[0])*dx+(body.z-street[1])*dz;
 assert.ok(travel>20 && travel<21.55, 'bench blocks onward travel across the landing');
});

test('Bouillon Boulevard leads from the lookout to the stockroom and back without jumping', () => {
 const path = [
  [68.585,-35.991], [68.28,-35.42], [70.05,-34.24], [72.55,-35.55], // around the bench
  [76.8,-35.43], [79.18,-36], [82.27,-39.08], [84.5,-40.44], [85.75,-40.50],
  [88.65,-40.5], [89.39,-39.33], [90.34,-38.02], [92.93,-38.02], [92.93,-35.04],
 ];
 const walk=createWalkBody(surface,village), body=walk.spawn(49.6,-29.7);
 for (const [x,z] of [...path,...path.slice().reverse(),[49.6,-29.7]]) {
  walk.move(body,x,z,0,0);
  assert.ok(Math.hypot(body.x-x,body.z-z)<.01, `blocked on the way to ${x}, ${z}`);
  if (x>=85.75) {
   assert.equal(body.height,1.79);
   assert.ok(Math.abs(body.feet-1.25)<.05, 'walking on the shop floor');
  } else if (x>68) assert.ok(body.feet>=1.25, 'stay on the raised path');
 }
});

test('the Stock Pot Exchange has solid counters, display cases and a ceiling', () => {
 const walk=createWalkBody(surface,village);
 const cook=walk.spawn(89.65,-40.5);
 assert.equal(cook.x,89.65, 'spawn on the foundation rather than in the meadow');
 walk.move(cook,cook.x,cook.z,3,0);
 assert.ok(cook.feet>2 && cook.feet+cook.height<4.4, 'jump stops at the ceiling');
 walk.move(cook,93,cook.z,0,0);
 assert.ok(cook.x>90.5 && cook.x<90.8, 'island');
 const guest=walk.spawn(92.93,-35.04);
 walk.move(guest,91,guest.z,0,0);
 assert.ok(guest.x>92.6 && guest.x<92.93, 'golden pot display');
 walk.move(guest,95,guest.z,0,0);
 assert.ok(guest.x>93 && guest.x<93.6, 'stockroom shelving');
 const visitor=walk.spawn(87,-43);
 walk.move(visitor,89,-43,0,0);
 assert.ok(visitor.x<88, 'cannot enter through the shopfront');
});

test('the shipped kitchen furniture and cottage exterior block forward travel',()=>{
 for(const [x,z,tx,tz] of [[-30,45,-37.5,30],[-62,45,-62,33]]){
  const walk=createWalkBody(surface,village), body=walk.spawn(x,z);
  walk.move(body,tx,tz,0,0);
  assert.ok(Math.hypot(body.x-x,body.z-z)>1);
  assert.ok(Math.hypot(body.x-tx,body.z-tz)>2);
 }
});

test('The Noms Table picnic aisle is walkable from end to end', () => {
  const {min, max, position, scale, yaw} = JSON.parse(readFileSync(
    'assets/models/terraced-village/daylight/source/anchors.json')).garden;
  const c = Math.cos(yaw), s = Math.sin(yaw);
  function world(x, y) {
    const u = x - (max[0] + min[0]) / 2;
    const v = -y - (max[2] + min[2]) / 2;
    return [position[0] + scale * (c * u + s * v), position[2] + scale * (c * v - s * u)];
  }
  const walk = createWalkBody(surface, village);
  const east = world(1.25, -2.34);
  const west = world(-5.28, -2.34);
  const body = walk.spawn(...east);
  for (const [x, z] of [west, east]) {
    walk.move(body, x, z, 0, 0);
    assert.ok(Math.hypot(body.x - x, body.z - z) < .02);
  }
});

test('the Test Kitchen worktops and seats meet the standing player at kitchen scale', () => {
  const {scale} = layout.walk.stops[0];
  // Sample the island, the exposed quartz between the sink and espresso machine,
  // the opposite wall counter, and the front stool.
  for (const [x, z, height] of [
    [-33.990, 31.891, .91], [-33.000, 27.235, .91], [-40.405, 24.993, .91],
    [-39.071, 33.082, .65],
  ]) {
    const {floor, eyeHeight} = surface.sample(x, z);
    const gap = village.gap(x, z, floor, floor + eyeHeight, .04);
    assert.ok(gap, 'the standing sightline clears the furniture');
    // The collision raster rounds the top of each solid up to the next height unit.
    assert.ok(Math.abs(gap.bottom - floor - height * scale) <= .125, [x, z, gap.bottom]);
  }
});

test('the meadow grass east of the kitchen is walkable at terrain height',()=>{
 const walk=createWalkBody(surface,village),z=40;
 const body=walk.spawn(-17,z);
 for(let x=-16.75;x<=-11;x+=.25){
  walk.move(body,x,z,0,0);
  assert.ok(Math.abs(body.x-x)<1e-6 && Math.abs(body.z-z)<1e-6);
  assert.ok(Math.abs(body.feet-surface.sample(x,z).floor)<1e-6);
 }
});

test('the maple near the brick kitchen has walkable ground under its crown and a solid trunk',()=>{
 const walk=createWalkBody(surface,village);
 const x=-9, trunkZ=37.24;
 const body=walk.spawn(x,trunkZ+2);
 walk.move(body,x,trunkZ+1,0,0);
 assert.ok(Math.abs(body.z-(trunkZ+1))<1e-6);
 walk.move(body,x,trunkZ,0,0);
 assert.ok(body.z>trunkZ+.25 && body.z<trunkZ+1);
});

test('every wayside cottage has a walkable approach from the paved tour route to its closed front door', () => {
  const plots = JSON.parse(readFileSync('assets/models/terraced-village/source/wayside-cottages.json'));
  const route = layout.routes.flat().map(pose => pose.eye);
  for (const {id, center, join, bend, depth} of plots) {
    assert.ok(route.some(([x, , z]) => Math.hypot(x - join[0], z - join[1]) < .65), id + ' joins the tour');
    const dx = bend[0] - center[0], dz = bend[1] - center[1];
    // Leave room for the player's body between the end of the walk and the sill.
    const distance = (depth / 2 + 1.1) / Math.hypot(dx, dz);
    const end = [center[0] + dx * distance, center[1] + dz * distance];
    const walk = createWalkBody(surface, village);
    const body = walk.spawn(...join);

    function reach(t) {
      const [x, z] = join.map((start, axis) =>
        (1 - t) ** 2 * start + 2 * t * (1 - t) * bend[axis] + t ** 2 * end[axis]);
      walk.move(body, x, z, 0, 0);
      assert.ok(Math.hypot(body.x - x, body.z - z) < .04, id + ' walk blocked at ' + t);
      if (t === .5) {
        const y = surface.sample(x, z).floor;
        const stone = village.gap(x, z, y - 1, y + .3, .14);
        assert.ok(stone && stone.bottom >= y - .05, id + ' has a stone surface underfoot');
      }
    }

    for (let i = 0; i <= 48; i++) reach(i / 48);
    walk.move(body, ...center, 0, 0);
    const doorDistance = Math.hypot(body.x - center[0], body.z - center[1]) - depth / 2;
    assert.ok(doorDistance >= 0 && doorDistance < 1.2, id + ' stops the player at the doorstep');
    for (let i = 48; i >= 0; i--) reach(i / 48);
  }
});

test('the whole library spiral and upper landing can be walked in both directions', () => {
  const library = layout.walk.stops[layout.stops.findIndex(stop => stop.id === 'library')];
  const {position, scale, yaw} = library;
  function world(x, y) {
    return [position[0] + scale * (x*Math.cos(yaw) - y*Math.sin(yaw)),
            position[2] - scale * (x*Math.sin(yaw) + y*Math.cos(yaw))];
  }
  const path = [world(-2, 3.48)];
  for (let n = 0; n <= 240; n++) {
    const angle = Math.PI/2 + n/240 * Math.PI*2;
    path.push(world(-3.65 + .92*Math.cos(angle), 2.56 + .92*Math.sin(angle)));
  }
  path.push(world(-4.85, 3.48), world(-4.85, 1.85));
  const walk = createWalkBody(surface, village);
  const body = walk.spawn(...path[0]);
  const start = body.feet;
  function follow(points) {
    for (const [x,z] of points) {
      walk.move(body,x,z,0,0);
      assert.ok(Math.hypot(body.x-x, body.z-z) < .01, `blocked en route to ${x}, ${z}, feet ${body.feet}, error ${Math.hypot(body.x-x, body.z-z)}`);
    }
  }
  follow(path);
  assert.ok(Math.abs(body.feet - start - 24*.16*scale) < .14, 'reached the upper floor');
  follow([...path].reverse());
  assert.ok(Math.abs(body.feet - start) < .04, 'returned to the ground floor');
});

test('each Explore kitchen has an unobstructed return route and a solid counter', () => {
 const routes = [
  {name:'Apricot Villa', path:[[-30,45],[-28.653,45.992],[-27.427,47.451],[-26.355,49.299],
    [-25.469,51.458],[-24.802,53.853],[-24.385,56.404],[-24.252,59.035],[-24.434,61.669],
    [-24.965,64.228],[-25.792,67.112],[-26.123,68.265],[-26.302,68.89],[-27.533,68.537]],
    beyond:[-28.056,70.364],level:-.419},
  {name:'Ham & Cheese', path:[[3.03,-76.56],[3.58,-79.31],[4.38,-81.38],[5.37,-82.86],
    [6.5,-83.85],[7.71,-84.45],[8.93,-84.75],[11.18,-84.88],[12.5,-84.88],[14.68,-84.545]],
    beyond:[17,-84.545],level:1.389},
  {name:'French Alliums', path:[[56.96,-6.94],[54.16,-6.56],[51.66,-6.09],[49.42,-5.59],
    [47.39,-5.09],[46.10,-4.77],[44.64,-4.326]],beyond:[42,-3.7],level:.604},
  {name:'Nino’s', path:[[36.57,38.92],[36.72,44.05],[37.43,47.44],[38.37,49.76],
    [39.21,51.64],[39.666,52.885],[40.38,55.84]],beyond:[41.4,57.6],level:-.467},
 ];
 for(const {name,path,beyond,level} of routes) {
  const walk=createWalkBody(surface,village);
  for(const route of [path,[...path].reverse()]){
   const body=walk.spawn(...route[0]);
   for (const [x,z] of route) {
    walk.move(body,x,z,0,0);
    assert.ok(Math.hypot(body.x-x,body.z-z)<.02, name+' blocked near '+x+', '+z);
   }
   if(route===path) {
    assert.equal(body.height,1.79);
    assert.ok(Math.abs(body.feet-level)<.08, name+' standing on the floor');
    walk.move(body,...beyond,0,0);
    assert.ok(Math.hypot(body.x-beyond[0],body.z-beyond[1])>1, name+' solid counter');
   }
  }
 }
});

test('Apricot Villa blocks the garage, kitchen walls, chair and appliances', () => {
 const walk=createWalkBody(surface,village);
 for(const [name,start,end] of [
  ['Garage door',[-22.852,66.291],[-24.202,71.001]],
  ['West wall',[-26.371,69.131],[-24.737,69.599]],
  ['Fridge',[-26.310,69.460],[-27.062,72.085]],
  ['Oven',[-28.911,70.369],[-29.244,71.532]],
  ['Sink',[-29.320,69.981],[-30.521,69.636]],
  ['Blue chair',[-28.301,68.244],[-29.839,67.803]],
 ]){
  const body=walk.spawn(...start);
  assert.ok(Math.hypot(body.x-start[0],body.z-start[1])<.02, name+' has a clear approach');
  walk.move(body,...end,0,0);
  assert.ok(Math.hypot(body.x-end[0],body.z-end[1])>.6, name+' stops the player');
 }
 const body=walk.spawn(-27.533,68.537);
 walk.move(body,body.x,body.z,3,0);
 assert.ok(body.feet>0 && body.feet+body.height<2.24, 'the ceiling limits jumps');
});

test('Bouillon Boulevard connects smoothly into Just One More Slice and back', () => {
 const approach = [
  [68.585,-35.991], [68.28,-35.42], [70.05,-34.24], [72.55,-35.55],
  [76.8,-35.43], [79.18,-36], [82.27,-39.08], [83.2,-39.95],
  [82.47,-41.06], [81.62,-42.01], [80.76,-42.88], [79.95,-43.77],
  [79.29,-44.76], [78.868,-45.941], [78.633,-47.046], [78.433,-47.985],
  [78.175,-49.198], [77.07,-49.781],
 ];
 const walk = createWalkBody(surface, village);
 const body = walk.spawn(49.6, -29.7);
 for (const [x, z] of [...approach, ...approach.slice().reverse(), [49.6, -29.7]]) {
  walk.move(body, x, z, 0, 0);
  assert.ok(Math.hypot(body.x - x, body.z - z) < .01, `blocked on the way to ${x}, ${z}`);
  if (z <= -47.9) {
   assert.equal(body.height, 1.79, 'upright through the pizza shop doorway and lobby');
   assert.ok(Math.abs(body.feet - 1.135) < .06, 'standing on the pizza shop floor');
  }
 }
 const inside = walk.spawn(77.07, -49.781);
 walk.move(inside, 76.592, -52.031, 0, 0);
 assert.ok(Math.hypot(inside.x - 76.592, inside.z + 52.031) > .8, 'ORDER HERE counter blocks forward travel');
 walk.move(inside, inside.x, inside.z, 3, 0);
 assert.ok(inside.feet > 2 && inside.feet + inside.height < 4.6, 'jump stops at the pizza shop ceiling');
});

test('Bouillon Boulevard connects smoothly into Immeasurable Chicken and back', () => {
 const approach = [
  [68.585,-35.991], [68.28,-35.42], [70.05,-34.24], [72.55,-35.55],
  [76.8,-35.43], [79.18,-36], [81.6,-38.1], [82.813,-35.359],
  [83.566,-32.436], [83.801,-29.853], [83.465,-28.136], [82.85,-27.07],
  [82.42,-26.326], [81.8,-25.252], [81.1,-24.039],
 ];
 const walk = createWalkBody(surface, village);
 const body = walk.spawn(49.6, -29.7);
 for (const [x, z] of [...approach, ...approach.slice().reverse(), [49.6, -29.7]]) {
  walk.move(body, x, z, 0, 0);
  assert.ok(Math.hypot(body.x - x, body.z - z) < .01, `blocked on the way to ${x}, ${z}`);
  if (z >= -26.0) {
   assert.equal(body.height, 1.79, 'upright through the chicken shop doorway and lobby');
   assert.ok(Math.abs(body.feet - 0.641) < .08, 'standing on the chicken shop floor');
  }
 }
 const inside = walk.spawn(81.1, -24.039);
 walk.move(inside, 79.9, -21.961, 0, 0);
 assert.ok(Math.hypot(inside.x - 79.9, inside.z + 21.961) > .8, 'ORDER HERE counter blocks forward travel');
 walk.move(inside, inside.x, inside.z, 3, 0);
 assert.ok(inside.feet > 1.5 && inside.feet + inside.height < 4.2, 'jump stops at the chicken shop ceiling');
});

test('Noms Lane connects smoothly into Fresh Pot Coffee and back', () => {
 const approach = [
  [-47.0, 44.5], [-49.2, 43.4], [-50.8, 42.3],
  [-54.921, 44.363], [-57.953, 46.514], [-60.029, 48.729], [-61.279, 50.982],
  [-61.839, 53.249], [-61.838, 55.504], [-61.411, 57.723], [-60.69, 59.88],
  [-59.806, 61.951], [-58.893, 63.91], [-58.701, 64.322], [-58.458, 64.843],
  [-58.331, 65.115], [-58.024, 65.772], [-58.609, 66.293], [-58.271, 67.018],
  [-57.553, 68.559],
 ];
 const walk = createWalkBody(surface, village);
 const body = walk.spawn(-44.0, 45.2);
 for (const [x, z] of [...approach, ...approach.slice().reverse(), [-44.0, 45.2]]) {
  walk.move(body, x, z, 0, 0);
  assert.ok(Math.hypot(body.x - x, body.z - z) < .01, `blocked on the way to ${x}, ${z}`);
  if (z >= 67.0) {
   assert.equal(body.height, 1.79, 'upright through the coffee shop doorway and lobby');
   assert.ok(Math.abs(body.feet - (-0.344)) < .06, 'standing on the coffee shop floor');
  }
 }
 const inside = walk.spawn(-57.553, 68.559);
 walk.move(inside, -56.221, 71.414, 0, 0);
 assert.ok(Math.hypot(inside.x - (-56.221), inside.z - 71.414) > .8, 'sage-tile coffee counter blocks forward travel');
 walk.move(inside, inside.x, inside.z, 3, 0);
 assert.ok(inside.feet > 0.5 && inside.feet + inside.height < 4.2, 'jump stops at the vaulted cedar ceiling');
});
