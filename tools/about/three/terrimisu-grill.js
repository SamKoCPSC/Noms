import * as THREE from 'three';
import {createMascot,mascotReactions,withMascotFootprint} from './village-mascot.js';
import {attachStation} from './mascot-station.js';

const grateY = .75;

// The level grass left of the garden steps, facing the path from camp.
export const cookout=new THREE.Vector3(-13.8,1.513,-82.65);
const grillYaw=.32;
export const grillDurations=Object.freeze({
  wave:3.45, flip:3.4, toss:4.5, skewer:3.95, season:4.1, sniff:3.55,
  smoke:4.45, snack:4.85, sauce:4.9, dance:3.8
});
const {smoothstep,lerp,clamp}=THREE.MathUtils;
const {sin,cos,PI}=Math;
const arc=u=>4*u*(1-u);
const range=(t,a,b,c,d)=>smoothstep(t,a,b)-smoothstep(t,c,d);

export function withGrillCollision(map) {
  return withMascotFootprint(map,cookout,grillYaw,1.03,-.46,1.61);
}

// The source is a still with one eye winking. Mirror its open eye and wink
// separately, so the two expressions can be animated on either side.
function faceControls(head) {
  const part=name=>head.getObjectByName(name);
  const open=new THREE.Group(),wink=part('Eye_•_smiling_wink');
  head.add(open);
  open.position.set(.305,.815,.59);
  open.attach(part('Eye_•_dark_amber'));
  open.attach(part('Eye_•_catchlight'));
  const mirrored=open.clone();
  mirrored.position.x*=-1;
  mirrored.scale.x=-1;
  const happy=wink.clone();
  happy.position.x*=-1;
  happy.scale.x*=-1;
  head.add(mirrored,happy);
  const ears=['Left','Right'].map((side,i)=>{
    const joint=new THREE.Group();
    joint.position.set(i ? .795 : -.795,1.187,.08);
    head.add(joint);
    joint.attach(part(side+'_ear_•_drooping_flap'));
    return joint;
  });
  const tongue=new THREE.Group();
  tongue.position.set(0,.267,.78);
  head.add(tongue);
  tongue.attach(part('Smile_•_tongue'));
  tongue.attach(part('Tongue_•_center_crease'));
  return (blink,grin,wide,flop,pant,oneEye)=>{
    open.visible=!grin;
    mirrored.visible=!grin && !oneEye;
    wink.visible=!mirrored.visible;
    happy.visible=!open.visible;
    open.scale.y=mirrored.scale.y=1-.95*blink+.19*wide;
    tongue.scale.y=1+.45*pant;
    ears[0].rotation.z=-flop;
    ears[1].rotation.z=flop;
  };
}

// Aim each authored foreleg along its own rest axis. Move the shoulder a
// little before reaching, keeping the paw near the handle without long limbs.
function pawControl(group,joint,axis) {
  const origin=joint.position.clone();
  const length=axis.length();
  axis.normalize();
  const reach=new THREE.Vector3();
  return point=>{
    group.localToWorld(reach.copy(point));
    joint.parent.worldToLocal(reach).sub(origin);
    const distance=reach.length();
    const scale=clamp(distance/length,.88,1.13);
    reach.normalize();
    joint.position.copy(origin).addScaledVector(reach,clamp(distance-length*scale,0,.225));
    joint.scale.setScalar(scale);
    joint.quaternion.setFromUnitVectors(axis,reach);
  };
}

export function makeGrillScene(model) {
  const group=new THREE.Group();
  const prop = attachStation(model,group);
  group.name='Terrimisu at the garden cookout';
  group.position.copy(cookout);
  group.rotation.y=grillYaw;
  const node=name=>model.getObjectByName(name);
  const body=node('Terrimisu'), head=node('Head_•_rotate_here');
  const tail=node('Tail_•_wag_pivot'),hat=node('Chef_hat_•_tilt');
  const tilt=hat.rotation.z;
  const face=faceControls(head);
  const left=pawControl(group,node('Shoulder_•_apron_paw'),new THREE.Vector3(-.127,-.274,.501));
  const right=pawControl(group,node('Shoulder_•_crumb_shake'),new THREE.Vector3(.54,.128,.32));
  const feet=['L','R'].map(side=>node('Standing_paw_'+side));
  for (const foot of feet) model.attach(foot);
  for (let i=1;i<=3;i++) node('Breadcrumb_'+i).visible=false;
  model.traverse(p=>{if (p.isMesh) p.material.toneMapped=false;});
  model.scale.setScalar(.55);
  group.add(model);
  const shadow=new THREE.Mesh(new THREE.CircleGeometry(1,28),
    new THREE.MeshBasicMaterial({color:0x382914,transparent:true,opacity:.31,depthWrite:false}));
  shadow.rotation.x=-PI/2;
  shadow.scale.set(.944,.865,1);
  shadow.position.set(0,.006,.75);
  group.add(shadow);
  const spatula = prop('Slotted turner'), patty = prop('Grilled patty');
  const kebab = prop('Vegetable skewer'), sausage = prop('Sausage');
  const shaker = prop('Seasoning shaker'), sauce = prop('Barbecue sauce');
  const {stream,glaze,particles} = grillEffects(group);
  const gripL=new THREE.Vector3(),gripR=new THREE.Vector3(),target=new THREE.Vector3();
  const spout=new THREE.Vector3();
  const seat=feet[0].position.y;

  function pose(time,action,t=0,visitorYaw=0) {
    const beat=(name,a,b,c,d)=>action===name ? range(t,a,b,c,d) : 0;
    const breathe=sin(2.83*time);
    const turn=beat('wave',.095,.88,2.44,3.33);
    const wave=beat('wave',.71,1.09,2.29,2.65);
    const flipping=action==='flip'||action==='toss';
    const high=action==='toss';
    const release=1.03, land=high ? 2.4 : 1.84;
    const flight=flipping ? clamp((t-release)/(land-release),0,1) : 0;
    const airborne=arc(flight);
    const windup=flipping ? range(t,.09,.71,.74,1.01) : 0;
    const lift=flipping ? range(t,.72,release,land,land+.53) : 0;
    const recover=flipping ? range(t,land-.05,land+.18,land+.23,land+.63) : 0;
    const save=beat('toss',1.48,2.34,2.55,3.26);
    const leap=high ? arc(clamp((t-1.92)/.71,0,1)) : 0;
    const spin=beat('skewer',.61,1.24,2.64,3.37);
    const rotate=action==='skewer' ? smoothstep(t,1.12,2.81) : 0;
    const season=beat('season',.58,1.44,2.69,3.51);
    const sprinkle=beat('season',1.35,1.55,2.53,2.76);
    const pour=beat('sauce',.64,1.46,3.46,4.27);
    const squeeze=beat('sauce',1.42,1.64,3.22,3.48);
    const smell=beat('sniff',0,.82,2.14,3.05);
    const sniffs=smell*(.5+.5*sin(13*t));
    const bliss=beat('sniff',1.94,2.45,2.84,3.54);
    const cloud=beat('smoke',.12,1.37,2.04,3.5);
    const cough=beat('smoke',1.09,1.35,2.07,2.54);
    const fan=beat('smoke',1.84,2.27,3.51,4.36);
    const sneak=beat('snack',0,.3,.88,1.39);
    const snack=beat('snack',1.39,2.11,3.55,4.24);
    const bite=beat('snack',2.02,2.22,2.38,2.63);
    const chew=beat('snack',2.42,2.67,3.25,3.73);
    const dance=beat('dance',0,.55,3.13,3.8);
    const rhythm=dance*sin(8*t);
    const bounce=dance*rhythm*rhythm;
    const delighted=Math.max(bliss,dance,chew,beat('flip',2.33,2.66,2.97,3.36),beat('toss',3.1,3.47,4,4.48));
    const relief=beat('toss',2.86,3.21,3.59,4.33);
    const pivot=arc(turn);
    const yaw=visitorYaw*turn;
    const strain=.075*cough*sin(15*t);
    const reachShelf=beat('season',0,.58,3.51,4.1)*(1-season)+beat('sauce',0,.64,4.27,4.9)*(1-pour);
    const reachSnack=beat('snack',.83,1.39,4.24,4.85)*(1-snack);
    const bend=.144*season+.109*reachShelf+.121*reachSnack+.173*smell+.055*sniffs+.088*windup+.111*recover+.068*spin+.171*pour;
    const wag=sin(time*5.4)*.14+.41*(wave+delighted)*sin(t*16);
    model.rotation.y=.84*yaw;
    model.position.set(-.186*save+.11*rhythm,.003+.145*leap+.076*bounce+.038*pivot,
      -.245*turn-.104*pivot-.104*cloud);
    body.rotation.set(bend-.126*cloud-.069*bliss+strain,-.115*season-.106*pour-.105*smell,
      .105*save+.12*rhythm-.074*wave-.149*reachShelf,'YXZ');
    body.position.y=.013*breathe-.088*windup-.091*recover-.082*smell-.045*relief;
    for (let i=0;i<2;i++) {
      const step=(i ? 1 : -1)*(pivot*sin(3*PI*turn)+rhythm);
      feet[i].position.y=seat+.132*Math.max(0,step);
      feet[i].position.z=-.041+.119*step;
    }
    tail.rotation.set(.22*wag,.11+wag,.13*sin(time*3.7)+.24*wave+.165*delighted);
    const look=action==='wave' ? visitorYaw*range(t,0,.74,2.36,3.18) : 0;
    head.rotation.set(.157+.015*breathe-.232*turn-(high ? 1.06 : .663)*airborne
      +.14*sniffs-.343*bliss-.217*cloud+strain+.12*recover-.185*snack+.073*chew*sin(18*t)-.135*dance,
      look-model.rotation.y-.205*lift+.175*spin+.168*pour+.46*sneak*sin(5*t)-.19*cloud,
      .056-.151*wave-.127*bliss+.127*rhythm+.12*save+.076*snack,'YXZ');
    hat.rotation.z=tilt+.079*recover+.064*leap+.043*rhythm+strain;
    face(Math.max(range(time%3.83,3.43,3.52,3.56,3.68),cough,smell*.91),delighted>.7,
      high ? airborne : 0,.045*breathe+.29*leap-.19*recover+.093*wave*sin(14*t)+strain,
      .42*breathe+.37*dance,wave>.6);

    // Use the blade as the reference for both the catch and the grip. During
    // flight the patty travels independently while the turner dips underneath.
    const bladeY=grateY+.023+.241*lift-.15*airborne+.066*leap+.063*bounce;
    spatula.position.set(-.188-.238*save,bladeY,1.043-.106*lift-.058*save);
    spatula.rotation.set(.096+.11*windup+.153*airborne,.453-.291*save,0,'YXZ');
    patty.position.copy(spatula.position);
    patty.position.y+=.059+(high ? 1.784 : .907)*airborne;
    patty.position.z+=.079*airborne;
    patty.rotation.set(PI*(high ? 4 : 2)*flight,.453-.291*save,.255*airborne);
    gripL.set(0,0,-.634).applyQuaternion(spatula.quaternion).add(spatula.position);
    gripL.lerp(target.set(-.464,.727,.191),Math.max(cloud,bliss));
    gripR.set(.492,.647+.017*breathe,.207);
    if (high) gripR.lerp(target.set(.618,1.108,.232),airborne);
    kebab.position.set(.202,grateY+.097+.156*spin,1.036-.057*spin);
    kebab.rotation.z=rotate<1 ? 2*PI*rotate : 0;
    if (action==='skewer') gripR.lerp(target.copy(kebab.position).setZ(kebab.position.z-.439),
      range(t,0,.61,3.37,3.95));

    shaker.position.set(.84-.656*season,.803+.308*season+.046*sprinkle*sin(t*23)+.185*arc(season),
      .561+.032*season+.09*arc(season));
    shaker.rotation.set(2.32*season+.17*sprinkle*sin(t*23),-.34*season,.156*season);
    if (action==='season') gripR.lerp(target.copy(shaker.position).setZ(shaker.position.z-.074),
      range(t,0,.61,3.51,4.1));
    spout.set(0,.113,0).applyQuaternion(shaker.quaternion).add(shaker.position);
    particles(time,cloud,sprinkle,spout);

    // Squeeze a zigzag along the vegetables. Grow the trail behind the
    // nozzle, then let it darken into the glaze as the bottle is put back.
    const along=smoothstep(t,1.59,3.27);
    sauce.position.set(.643-.389*pour+.063*squeeze*sin(6*PI*along),
      .845+.314*pour+.147*arc(pour),.567+pour*(.015+.153*along));
    sauce.rotation.set(2.184*pour,0,.185*pour);
    sauce.scale.x=1-.128*squeeze*(.58+.42*sin(t*12));
    if (action==='sauce') gripR.lerp(target.copy(sauce.position).setZ(sauce.position.z-.083),
      range(t,0,.62,4.27,4.9));
    spout.set(0,.282,0).applyQuaternion(sauce.quaternion).add(sauce.position);
    stream.visible=squeeze>.28;
    stream.scale.y=Math.max(.001,spout.y-.929);
    stream.position.copy(spout).y-=stream.scale.y*.5;
    for (const [i,drop] of glaze.entries()) {
      const u=i/(glaze.length-1);
      drop.visible=action==='sauce' && t>=1.59 && u<=along && t<4.49;
      drop.position.set(.203+.063*sin(6*PI*u),.936,.81+.153*u);
      drop.scale.y=.012*(1-smoothstep(t,3.55,4.49));
    }

    sausage.position.set(-.01+.153*snack,.807+.275*snack+.063*bite,.65-.125*snack);
    sausage.rotation.set(0,-.21+.303*snack,-.23*snack);
    sausage.scale.x=1-.399*beat('snack',2.28,2.5,4.38,4.85);
    if (action==='snack') gripR.lerp(target.copy(sausage.position).add(sausageGrip),
      range(t,.83,1.39,4.24,4.85));
    if (fan || cough) gripR.lerp(target.set(.326+.203*fan*sin(t*14),1.015+.12*cos(t*14),.474),Math.max(fan,cough));
    if (dance) gripR.lerp(target.set(.579,.982+.18*rhythm,.221),dance);

    // Release the turner before stepping away. The utensils stay at the
    // grill while the paws turn in the visitor's frame.
    if (action==='wave') {
      const releaseGrip=range(t,0,.33,3.05,3.45);
      gripL.lerp(target.set(-.468,.648,.193).applyQuaternion(model.quaternion).add(model.position),releaseGrip);
      gripR.lerp(target.set(.483+.215*wave+.109*wave*cos(t*14),.633+wave*(.545+.128*sin(t*14)),.196)
        .applyQuaternion(model.quaternion).add(model.position),releaseGrip);
    }
    left(gripL);
    right(gripR);
  }
  const sausageGrip=new THREE.Vector3(.105,.009,-.055);
  pose(0);
  return {group,pose};
}

export function createGrilling(model,camera,controls,signal,clock,collision,random) {
  return createMascot({
    name:'Terrimisu',
    ...makeGrillScene(model),model,height:1.1,reactions:mascotReactions(grillDurations,random)
  },camera,controls,signal,clock,collision);
}

function grillEffects(group) {
  const sphere = new THREE.SphereGeometry(1,10,6);
  const cube = new THREE.BoxGeometry();
  const sauce = new THREE.MeshStandardMaterial({color:0xab2411,roughness:.68,toneMapped:false});
  const stream = new THREE.Mesh(new THREE.CylinderGeometry(.012,.012,1,12),sauce);
  const glaze = Array.from({length:20},()=>{
    const dot = new THREE.Mesh(sphere,sauce);
    dot.scale.set(.022,.012,.024);
    return dot;
  });
  group.add(stream,...glaze);
  const smoke=new THREE.InstancedMesh(sphere,new THREE.MeshBasicMaterial({
    color:0xfff7e6,transparent:true,depthWrite:false
  }),12);
  smoke.name='Grill smoke';
  const salt=new THREE.InstancedMesh(cube,new THREE.MeshBasicMaterial({color:0xffefba}),24);
  salt.name='Seasoning';
  group.add(smoke,salt);
  const dot=new THREE.Object3D();
  function particles(time,cloud,sprinkle,spout) {
    smoke.material.opacity=.095+.31*cloud;
    for (let i=0;i<smoke.count;i++) {
      const u=(time*.67+i/12)%1;
      dot.position.set(.359*Math.sin(i*7)+.094*Math.sin(u*5+i),.82+u*(.67+.58*cloud),1.12-.48*u*cloud);
      dot.scale.setScalar((.061+.139*cloud)*Math.sin(Math.PI*u));
      dot.updateMatrix();
      smoke.setMatrixAt(i,dot.matrix);
    }
    smoke.instanceMatrix.needsUpdate=true;
    smoke.computeBoundingSphere();
    salt.visible=sprinkle>.05;
    if (!salt.visible) return;
    for (let i=0;i<salt.count;i++) {
      const u=(time*2.8+.37*i)%1;
      dot.position.copy(spout);
      dot.position.x+=.12*u*Math.sin(i*7);
      dot.position.y=THREE.MathUtils.lerp(spout.y,.849,u*u);
      dot.position.z+=u*(.132+.082*Math.cos(i));
      dot.scale.setScalar(.019*sprinkle);
      dot.updateMatrix();
      salt.setMatrixAt(i,dot.matrix);
    }
    salt.instanceMatrix.needsUpdate=true;
    salt.computeBoundingSphere();
  }
  return {stream,glaze,particles};
}
