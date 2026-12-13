import * as THREE from 'three';
import {bodyRadius,createWalkBody,headClearance} from './village-collision.js';
import { exploreBuildings } from '../village/explore-buildings.js';
import { groundHeight } from '../village/walking-world.js';
import {createPerimeter} from '../village/perimeter.js';

const adultEyeHeight = 1.65; // metres above the floor in the original room models
const groundPoint = ([x,,z]) => new THREE.Vector2(x,z);

export function createWalkSurface(layout, perimeter = createPerimeter(layout.walk.outline)) {
 const patios = layout.walk.entrances.map(({threshold,end,width,depth},i)=>{
  const b=groundPoint(end);
  const normal=b.clone().sub(groundPoint(threshold)).normalize();
  const tangent=new THREE.Vector2(normal.y,-normal.x);
  const center=b.clone().addScaledVector(normal,0.1-depth/2);
  const {position,yaw,halfSize,scale,width:roomWidth}=layout.walk.stops[i];
  return {center,normal,tangent,width,depth,level:end[1]-0.015,
          position,cos:Math.cos(yaw),sin:Math.sin(yaw),halfSize,scale,roomWidth,roomLevel:threshold[1]};
 });
 // Match the continuous stone surface used in the baked world.
 function sample(x,z) {
  const ground=groundHeight(layout.walk,x,z);
  let y=ground+0.19;
  for(const {center,tangent,normal,width,depth,level} of patios){
   const dx=x-center.x,dz=z-center.y;
   const u=Math.abs(dx*tangent.x+dz*tangent.y)-width/2;
   const v=Math.abs(dx*normal.x+dz*normal.y)-depth/2;
   const d=Math.hypot(Math.max(0,u),Math.max(0,v));
   y=THREE.MathUtils.lerp(level,y,THREE.MathUtils.smoothstep(d,0,2));
  }
  // Ease up onto each diorama's raised floor and back down at its edges.
  let eyeScale=1;
  for (const {position,cos,sin,halfSize,roomLevel,scale,roomWidth} of patios) {
   const ox=x-position[0], oz=z-position[2];
   const dx=Math.max(0,Math.abs(cos*ox-sin*oz)-halfSize[0]);
   const dz=Math.max(0,Math.abs(sin*ox+cos*oz)-halfSize[1]);
   const distance=Math.hypot(dx,dz);
   // Rooms were enlarged to fit the village. Ease back to outdoor scale over one room width.
   const influence=1-THREE.MathUtils.smoothstep(distance,0,roomWidth);
   eyeScale=Math.max(eyeScale,1+(scale-1)*influence);
   if(distance<1.5) y=THREE.MathUtils.lerp(roomLevel,y,THREE.MathUtils.smoothstep(distance,0,1.5));
  }
  // Nearby guided rooms are enlarged. Return to adult scale at each
  // free-roaming building and let its collision mesh set the floor.
  let distance = Infinity;
  let base = ground;
  for (const { minX, maxX, minZ, maxZ, foundation, floors } of exploreBuildings) {
   const gap = Math.hypot(Math.max(minX-x, x-maxX, 0), Math.max(minZ-z, z-maxZ, 0));
   distance = Math.min(distance, gap);
   // A raised foundation can be more than one step above the buried meadow.
   if (!gap && foundation != null) base = Math.max(base, foundation);
   // Start the search for standing room above the foundation, including on indoor respawns.
   if (!gap && floors) {
    for (const floor of floors) {
     if (x >= floor.minX && x <= floor.maxX && z >= floor.minZ && z <= floor.maxZ)
      base = Math.max(base, floor.level);
    }
   }
  }
  eyeScale = THREE.MathUtils.lerp(1, eyeScale, THREE.MathUtils.smoothstep(distance, 0, 4));
  // Let the collision mesh supply the low steps and floor instead of floating
  // above them on the village's raised path surface.
  const support = THREE.MathUtils.lerp(base, y, THREE.MathUtils.smoothstep(distance, 0, 1));
  return {floor:support,eyeHeight:adultEyeHeight*eyeScale};
 }
 return {constrain: (x,z) => perimeter.constrain(x,z,bodyRadius),sample};
}

export function createFirstPersonCamera(layout, perimeter, collisionMap) {
 const surface=createWalkSurface(layout, perimeter);
 const controller=createWalkBody(surface,collisionMap,layout.stops.map(stop=>stop.pose.eye));
 let body=null, initialYaw=0, stepPhase=0;
 return (camera,walk)=>{
  if(!walk?.length){body=null;stepPhase=0;return;}
  camera.rotation.reorder('YXZ');
  if(!body){
   body=controller.spawn(camera.position.x,camera.position.z);
   if(!body)return;
   initialYaw=camera.rotation.y;
  }
  const [weight,turn,pitch,side,forward,lift=0,stepLength=0,bobAmplitude=0,crouchDrop=0]=walk;
  const yaw=initialYaw+turn, sin=Math.sin(yaw), cos=Math.cos(yaw);
  const {x:oldX,z:oldZ}=body;
  const {x,z,feet,height}=controller.move(body,oldX+side*cos-forward*sin,oldZ-side*sin-forward*cos,lift,crouchDrop);
  if(bobAmplitude===0) stepPhase=0;
  else if(stepLength>0){
   // Use actual travel so pushing straight into a fence cannot generate footsteps.
   const travel=Math.hypot(x-oldX,z-oldZ);
   stepPhase=(stepPhase+travel/stepLength)%1;
  }
  const {eyeHeight}=surface.sample(x,z);
  const bob=Math.sin(2*Math.PI*stepPhase)*bobAmplitude*(eyeHeight/adultEyeHeight);
  camera.position.lerp(new THREE.Vector3(x,feet+height-headClearance+bob,z),weight);
  camera.rotation.y+=weight*Math.atan2(Math.sin(yaw-camera.rotation.y),Math.cos(yaw-camera.rotation.y));
  camera.rotation.x=THREE.MathUtils.lerp(camera.rotation.x,pitch,weight);
  camera.fov=THREE.MathUtils.lerp(camera.fov,65,weight);
  camera.view.offsetX*=1-weight;
  camera.view.offsetY*=1-weight;
  camera.updateProjectionMatrix();
  camera.updateMatrixWorld(true);
 };
}
