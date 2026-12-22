import * as THREE from 'three';
import {createMascot, mascotReactions, withMascotFootprint} from './village-mascot.js';
import {attachStation} from './mascot-station.js';

// The grass beside the farmers' market steps, facing the path.
export const garden = new THREE.Vector3(7,.164,11.8);
export const gardenDurations = Object.freeze({
  wave:3.3, water:4.7, carrot:4.8, butterfly:4.9, tomato:4.4, turnip:5.2,
  shake:2.9, stretch:3.8, worm:3.7, nap:6.6
});
const {smoothstep,lerp,clamp} = THREE.MathUtils;
const {sin,cos,PI} = Math;
const gardenYaw = .27;

export function withGardenCollision(map) {
  return withMascotFootprint(map,garden,gardenYaw,1.29,-.43,1.2);
}

const range = (t,a,b,c,d) => smoothstep(t,a,b)-smoothstep(t,c,d);
const arc = t => 4*t*(1-t);

function pivot(parent,x,y,z,...parts) {
  const joint = new THREE.Group();
  parent.add(joint);
  joint.position.set(x,y,z);
  for (const part of parts) joint.attach(part);
  return joint;
}

// Aim a rigid foreleg at the handle or crop in garden coordinates. Limit
// extension to preserve the silhouette even as the torso leans or recoils.
function pawControl(arm,side,group) {
  const rest = new THREE.Vector3(.34*side,-.52,.25);
  const length = rest.length();
  rest.normalize();
  const target = new THREE.Vector3();
  const turn = new THREE.Quaternion();
  const shoulder = arm.position.clone();
  return (lift,reach,grip,weight) => {
    arm.rotation.set(-reach,0,side*lift,'ZXY');
    arm.position.copy(shoulder);
    arm.scale.setScalar(1);
    if (!weight) return;
    target.copy(grip);
    group.localToWorld(target);
    arm.parent.worldToLocal(target).sub(arm.position);
    arm.scale.setScalar(lerp(1,clamp(target.length()/length,.92,1.12),weight));
    const offset = clamp(target.length()-length*arm.scale.x,0,.18);
    arm.position.addScaledVector(target.normalize(),offset*weight);
    turn.setFromUnitVectors(rest,target);
    arm.quaternion.slerp(turn,weight);
  };
}

export function makeGardenScene(model) {
  const group = new THREE.Group();
  const prop = attachStation(model,group);
  group.name = 'Cattatouille at the farmers’ market';
  group.position.copy(garden);
  group.rotation.y = gardenYaw;
  const node = name => model.getObjectByName(name);
  const head = node('Head_•_rotate_here'), hat = node('Chef_hat_•_tilt');
  const tilt = hat.rotation.z;
  const tail = pivot(node('Body_and_clothing'),.32,.56,-.36,node('Tail_•_curled_and_ringed'));
  const feet = [pivot(model,-.41,.22,.15,node('Hind_paw_-1'),node('Toe_seam'),node('Toe_seam001')),
    pivot(model,.41,.22,.15,node('Hind_paw_1'),node('Toe_seam002'),node('Toe_seam003'))];
  const torso = pivot(model,0,.64,0,node('Cattatouille'));
  const ears = [pivot(head,-.66,.48,0,node('Ear_•_left')),pivot(head,.66,.48,0,node('Ear_•_right'))];
  const eyes = [-1,1].map(side=>{
    const eye = node('Eye_'+side);
    const light = node('Eye_•_catchlight'+(side===1 ? '001' : ''));
    const line = new THREE.QuadraticBezierCurve3(
      new THREE.Vector3(-.088,0,side*.027),new THREE.Vector3(0,.118,.018),new THREE.Vector3(.088,0,-side*.027));
    const happy = new THREE.Mesh(new THREE.TubeGeometry(line,10,.018,6),new THREE.MeshBasicMaterial({color:0x362523}));
    happy.position.copy(eye.position);
    happy.position.z+=.025;
    head.add(happy);
    return {eye,light,happy,scale:eye.scale.clone()};
  });
  const mouth = new THREE.Mesh(new THREE.SphereGeometry(1,14,10),new THREE.MeshBasicMaterial({color:0x6b2c28}));
  mouth.position.set(0,-.224,.754);
  head.add(mouth);
  const left = pawControl(node('Foreleg_pivot_L'),-1,group);
  const right = pawControl(node('Foreleg_pivot_R'),1,group);
  model.traverse(p=>{if (p.isMesh) p.material.toneMapped=false;});
  model.scale.setScalar(.5);
  group.add(model);
  const shadow = new THREE.Mesh(new THREE.CircleGeometry(1,32),
    new THREE.MeshBasicMaterial({color:0x35210c,transparent:true,opacity:.4,depthWrite:false}));
  shadow.rotation.x=-PI/2;
  shadow.position.y=.006;
  group.add(shadow);
  const can = prop('Watering can'), carrot = prop('Giant carrot');
  const turnip = prop('Stubborn turnip'), fruit = prop('Ripe tomato');
  const butterfly = prop('Garden butterfly'), wings = [prop('Wing 0'),prop('Wing 1')];
  const worm = prop('Worm'), segments = Array.from({length:9},(_,i)=>prop('Segment '+i));
  const drops = spray(group,18,0x47ceff,.014,.032,.014);
  const dirt = spray(group,10,0x744228,.027,.022,.018);
  const grip=new THREE.Vector3(), spout=new THREE.Vector3();
  const reach=new THREE.Vector3();

  function pose(time,action,elapsed=0,visitorYaw=0) {
    const t=elapsed;
    const beat=(name,a,b,c,d)=>action===name ? range(t,a,b,c,d) : 0;
    const breath=sin(time*2.7);
    const turn=beat('wave',.12,.91,2.34,3.19);
    const wave=beat('wave',.69,1.12,2.15,2.57);
    const yaw=turn*visitorYaw;
    const step=arc(turn);
    const liftCan=beat('water',.55,1.38,3.42,4.2);
    const pour=beat('water',1.36,1.94,2.91,3.44);
    const handle=beat('water',0,.54,4.21,4.7);
    const pluck=beat('carrot',1,1.58,3.12,4.17);
    const tug=beat('turnip',.7,1.1,1.94,2.23);
    const slip=beat('turnip',1.98,2.54,3.45,4.74);
    const harvest=beat('carrot',0,.67,4.17,4.8)+beat('turnip',0,.64,2.11,2.38);
    const inspect=beat('tomato',.54,1.4,2.98,3.84);
    const smell=beat('tomato',1.35,1.7,2.28,2.54);
    const sniff=smell*(.5+.5*sin(17*t));
    const nod=beat('tomato',2.37,2.61,2.83,3.23)*sin((t-2.45)*12);
    const flutter=beat('butterfly',0,.63,3.79,4.9);
    const chase=beat('butterfly',.73,1.21,2.83,3.72);
    const swat=beat('butterfly',1,1.38,1.63,2.1)+beat('butterfly',2.15,2.54,2.72,3.11);
    const shake=beat('shake',.2,.65,2.14,2.81);
    const stretch=beat('stretch',.45,1.39,2.33,3.49);
    const yawn=beat('stretch',1.12,1.71,2.08,2.86);
    const peek=beat('worm',.27,.94,1.27,1.68)+beat('worm',2.45,2.93,3.21,3.68)*.51;
    const startle=beat('worm',1.28,1.56,1.95,2.64);
    const nap=beat('nap',.25,1.46,5.24,6.31);
    const sleepy=beat('nap',.71,1.21,5.19,5.64);
    const wake=beat('nap',5.32,5.76,5.84,6.6);
    const jump=action==='worm' ? arc(clamp((t-1.43)/.71,0,1)) : 0;
    const hop=action==='butterfly' ? arc(clamp((t-2.23)/.63,0,1)) : 0;
    const air=.35*jump+.18*hop;
    const crouch=beat('worm',1.22,1.42,1.43,1.55)+beat('worm',2.05,2.19,2.23,2.48)
      +beat('stretch',0,.34,.45,.97)+beat('butterfly',1.86,2.17,2.22,2.41);
    const strain=tug*sin(t*19);
    const bend=harvest*(1-pluck)+.74*peek;
    const swaying=chase*sin(3*t-2.25);
    const proud=beat('carrot',1.65,2,2.81,3.18);
    const lean=.56*bend+.24*handle*(1-liftCan)-.18*stretch-.05*pluck-.15*startle
      -.99*slip+.18*nap+.15*crouch-.15*tug+.038*strain;

    model.position.set(.29*swaying,air+.042*step,-.17*startle-.18*slip);
    model.rotation.y=.84*yaw;
    const sit=nap+slip;
    torso.position.y=.64-Math.min(.18,.17*bend+.17*crouch)-.155*sit+.07*stretch+.018*breath;
    torso.position.z=.34*bend+.1*inspect+.16*liftCan+.13*pluck;
    torso.rotation.set(lean,.14*inspect-.13*handle,.066*wave-.1*swaying+.05*shake*sin(13*t)+.14*nap,'YXZ');
    for (let i=0;i<2;i++) {
      const side=2*i-1;
      const stride=step*sin(turn*PI*3)*side;
      feet[i].position.set(side*.41,.22+.14*Math.max(0,stride)+.086*sit,.15+.45*sit+.08*stride);
      feet[i].rotation.x=-.85*sit-.26*jump;
      ears[i].rotation.z=side*(.085+.06*sin(time*2.2+i)-.29*turn+.27*nap+.19*tug-.2*startle);
    }
    tail.position.y=.56+.18*slip;
    tail.rotation.set(.16*sin(3*time),.29*sin(time*2.4)*(1-slip)+.28*wave*sin(13*t),
      .09*sin(time*2.7)+.18*slip+.25*wave*sin(11*t)-.14*nap+.18*startle);
    shadow.position.x=model.position.x;
    shadow.position.z=model.position.z-.2*sit;
    shadow.scale.set(.48-air*.28,.31+.22*sit,1);
    shadow.material.opacity=.43-air*.66;

    // The head leads the greeting. Only the wave has a visitor bearing.
    const look=action==='wave' ? visitorYaw*beat('wave',0,.74,2.3,3.05) : 0;
    const watch=flutter*sin(3*t-2.25);
    const pitch=.13+.025*breath+.16*peek-.29*turn-.31*stretch-.17*startle+.37*slip
      +.22*nap-.28*wake-.31*flutter-.18*inspect+.088*sniff+.14*nod+.22*pluck;
    head.rotation.set(pitch,look-model.rotation.y+.42*watch-.17*pluck+.12*inspect,
      -.15*wave+.17*proud+.13*peek+.21*nap+.078*shake*sin(13*t),'YXZ');
    hat.rotation.z=tilt+.055*sin(time*3)*(.3+shake)+.13*slip-.12*jump;
    const pleased=Math.max(wave,proud,stretch,smell);
    const blink=Math.max(range(time%3.54,3.21,3.3,3.34,3.45),sleepy,.86*tug);
    for (const {eye,light,happy,scale} of eyes) {
      happy.visible=pleased>.74;
      eye.visible=!happy.visible;
      light.visible=eye.visible && blink<.35;
      eye.scale.copy(scale);
      eye.scale.y*=1-.92*blink+.22*(startle+wake);
    }
    const open=Math.max(yawn,startle,beat('carrot',1.32,1.52,1.74,2.03),slip*.69);
    mouth.visible=open>.03;
    mouth.scale.set(.083*open,.113*open,.044*open);

    can.position.set(-.59+.027*liftCan,.46+.47*liftCan,.25+.15*liftCan);
    can.rotation.set(.67*pour,.22*pour*sin(4*t),-.09*liftCan);
    spout.set(0,-.065,.51).applyQuaternion(can.quaternion).add(can.position);
    drops.forEach((drop,i)=>{
      const u=(t*2.7+i*.29)%1;
      drop.visible=action==='water' && t-u/2.7>1.72 && t-u/2.7<3.09;
      drop.position.copy(spout);
      drop.position.x+=(i%3-1)*(.02+.07*u);
      drop.position.y=lerp(spout.y,.28,u*u);
      drop.position.z+=.22*u;
    });
    carrot.position.set(-.22-.21*pluck,.31+.79*pluck,.76-.05*pluck);
    carrot.rotation.z=-.53*pluck+.063*beat('carrot',.55,.81,1.05,1.29)*sin(t*21);
    const pop=beat('turnip',1.98,2.32,2.35,3.04);
    turnip.position.set(.21+.09*pop,.33+.86*pop+.03*tug,.77+.1*pop);
    const spin=action==='turnip' && t>1.98 && t<3.04 ? smoothstep(t,1.98,3.04) : 0;
    turnip.rotation.z=.065*strain+2*PI*spin;
    const flying=action==='carrot' ? pluck : pop;
    dirt.forEach((piece,i)=>{
      const u=(t-(action==='turnip' ? 2.08 : action==='carrot' ? 1.17 : .57)-i*.022)/.62;
      piece.visible=(flying>0 || shake>0) && u>=0 && u<1;
      piece.position.set((shake ? (i%2 ? -.48 : .48) : action==='turnip' ? .21 : -.22)+.36*u*cos(i*4),
        .25+(shake ? .56*(1-u) : 0)+arc(u)*(.14+.12*(i%3)),.73+.27*u*sin(i*4));
    });
    fruit.position.set(.69-.56*inspect,.53+.495*inspect+.021*sniff,.3+.175*inspect);
    butterfly.visible=flutter>0;
    butterfly.scale.setScalar(flutter);
    butterfly.position.set(1.17*sin(t*3-2.25),1.59+.29*cos(t*5),.66+.22*cos(t*3));
    butterfly.rotation.z=.42*cos(3*t);
    wings.forEach((w,i)=>w.rotation.y=(i ? 1 : -1)*(.72+.68*sin(32*t)));
    const wriggle=beat('worm',.17,1.15,2.57,3.26);
    worm.visible=wriggle>0;
    worm.scale.setScalar(wriggle);
    segments.forEach((p,i)=>p.position.x=.011*i*sin(t*7-i*.22));

    const leftGrip=handle+harvest+beat('tomato',.89,1.39,2.96,3.53);
    const rightGrip=harvest*(1-pluck)+beat('tomato',0,.54,3.85,4.39);
    if (handle) grip.copy(can.position);
    else if (harvest) grip.copy(action==='carrot' ? carrot.position : turnip.position).y+=.084;
    else grip.copy(fruit.position).y-=.061;
    const spread=.14*breath+.75*slip+.83*startle+.32*shake+1.95*stretch;
    const forward=.07+nap*.68+.64*shake+.46*startle+.37*slip;
    left(spread+swat*1.3+.42*shake*sin(23*t),forward+.48*swat,
      reach.copy(grip).setX(grip.x-.08*harvest*(1-pluck)-.117*inspect),leftGrip);
    right(spread+wave*(1.88+.36*sin(14*t))+.76*proud+swat*1.5-.42*shake*sin(23*t),
      forward+.58*swat+.2*wave,reach.copy(grip).setX(grip.x+.08*harvest+.117*inspect),rightGrip);
  }
  pose(0,undefined,0);
  return {group,pose};
}

export function createGardening(model,camera,controls,signal,clock,collision,random) {
  return createMascot({
    name:'Cattatouille',
    ...makeGardenScene(model),model,height:1,reactions:mascotReactions(gardenDurations,random)
  },camera,controls,signal,clock,collision);
}

function spray(group,count,color,x,y,z) {
  const geometry = new THREE.SphereGeometry(1,8,6);
  const material = new THREE.MeshStandardMaterial({color,roughness:.72,toneMapped:false});
  return Array.from({length:count},()=>{
    const particle = new THREE.Mesh(geometry,material);
    particle.scale.set(x,y,z);
    group.add(particle);
    return particle;
  });
}
