import * as THREE from 'three';
import {createMascot,mascotReactions,withMascotFootprint} from './village-mascot.js';
import {attachStation} from './mascot-station.js';

const boardY = .65;

// On the grass left of the bakery steps, facing the junction.
export const bakery=new THREE.Vector3(-14.45,.112,16.47);
const stationYaw=.51;
export const bakingDurations=Object.freeze({
  wave:3.45,knead:4.35,roll:4.9,toss:3.55,hat:5.55,sneeze:3.6,
  decorate:5.4,snack:4.4,rise:4.6,nap:6.1
});
const {smoothstep,lerp,clamp}=THREE.MathUtils;
const {sin,cos,PI}=Math;
const arc=u=>4*u*(1-u);
const range=(t,a,b,c,d)=>smoothstep(t,a,b)-smoothstep(t,c,d);

export function withBakeryCollision(map) {
  return withMascotFootprint(map,bakery,stationYaw,1.52,-.4,1.23);
}

// The brand pose has one short resting arm. Mirror the extended arm so
// both paws can reach the pin without stretching the shorter mesh.
function bakingArms(model,torso) {
  const waving=model.getObjectByName('Paw_•_waving_shoulder');
  model.getObjectByName('Paw_•_far_shoulder').visible=false;
  const arms=[waving,waving.clone()];
  arms[1].name='Baking shoulder';
  torso.add(arms[1]);
  return arms.map((arm,i)=>{
    const sign=i===0 ? -1 : 1;
    const shoulder=new THREE.Vector3(sign*.66,1.41,.04);
    const axis=new THREE.Vector3(sign*.744,.24,0);
    const length=axis.length();
    axis.normalize();
    const delta=new THREE.Vector3();
    const dust=new THREE.Mesh(new THREE.SphereGeometry(1,12,8),new THREE.MeshStandardMaterial({
      color:0xffefd2,toneMapped:false
    }));
    dust.position.set(-.814,.327,.108);
    arm.add(dust);
    return (target,powder=0)=>{
      // Targets and props share the workbench's coordinate system.
      delta.copy(target).applyMatrix4(model.parent.matrixWorld);
      torso.worldToLocal(delta).sub(shoulder);
      const distance=delta.length();
      const scale=clamp(distance/length,.78,1.12);
      delta.normalize();
      arm.position.copy(shoulder).addScaledVector(delta,clamp(distance-length*scale,0,.22));
      arm.quaternion.setFromUnitVectors(axis,delta);
      arm.scale.set(-sign*scale,scale,scale);
      dust.visible=powder>0;
      dust.scale.set(.153*powder,.114*powder,.097*powder);
    };
  });
}

function expressions(model,head) {
  const eyes=[-1,1].map(side=>{
    const parts=['warm_sclera','espresso','glint'].map(name=>model.getObjectByName('Eye_•_'+name+'_'+side));
    const lid=new THREE.Group();
    head.add(lid);
    lid.position.set(.38*side,.154,.697);
    for (const p of parts) lid.attach(p);
    const curve=new THREE.QuadraticBezierCurve3(
      new THREE.Vector3(-.1,0,.031*side),new THREE.Vector3(0,.126,.022),new THREE.Vector3(.1,0,-.031*side));
    const happy=new THREE.Mesh(new THREE.TubeGeometry(curve,12,.024,6),
      new THREE.MeshBasicMaterial({color:0xffeed4}));
    happy.position.copy(lid.position);
    happy.position.z+=.034;
    head.add(happy);
    return {lid,happy};
  });
  const mouth=new THREE.Mesh(new THREE.SphereGeometry(1,14,10),new THREE.MeshBasicMaterial({color:0x572025}));
  mouth.position.set(0,-.304,.733);
  head.add(mouth);
  return (blink,smile,surprise,gape)=>{
    for (const {lid,happy} of eyes) {
      lid.visible=smile<.72;
      lid.scale.y=1-.96*blink+.15*surprise;
      happy.visible=!lid.visible;
    }
    mouth.visible=gape>.015;
    mouth.scale.set(.076*gape,.097*gape,.037*gape);
  };
}

export function makeBakingScene(model) {
  const group=new THREE.Group();
  const prop = attachStation(model,group);
  group.name='Pandacotta at the bakery';
  group.position.copy(bakery);
  group.rotation.y=stationYaw;
  // Set up the joints before placing the rig in the village.
  const torso=model.getObjectByName('Pandacotta');
  const head=model.getObjectByName('Head_•_rotate_here');
  const hat=model.getObjectByName('Chef_hat_•_tilt');
  const hatTilt=hat.rotation.z;
  const feet=[-1,1].map(side=>model.getObjectByName('Slipper_paw_'+side));
  for (const foot of feet) model.attach(foot);
  const [aimLeft,aimRight]=bakingArms(model,torso);
  const face=expressions(model,head);
  model.traverse(p=>{if(p.isMesh) p.material.toneMapped=false;});
  model.scale.setScalar(.57);
  group.add(model);
  const dough = prop('Brioche dough'), pin = prop('Rolling pin');
  const cake = prop('Cupcake'), bag = prop('Piping bag');
  const cookie = prop('Chocolate chip cookie'), wedge = prop('Cookie bite');
  const frosting = prop('Pink icing');
  const icingMesh = frosting.children[0].geometry;
  const spiral = frosting.userData.path.map(point => new THREE.Vector3(...point));
  const puff = flourPuff(group);
  const left=new THREE.Vector3(),right=new THREE.Vector3(),target=new THREE.Vector3();
  const flourOrigin=new THREE.Vector3(),hatTop=new THREE.Vector3();
  const shadow=new THREE.Mesh(new THREE.CircleGeometry(1,28),
    new THREE.MeshBasicMaterial({color:0x392215,transparent:true,opacity:.31,depthWrite:false}));
  shadow.rotation.x=-PI/2;
  shadow.scale.set(1.34,.57,1);
  shadow.position.set(0,.009,.66);
  group.add(shadow);

  function pose(time,action,t=0,visitorYaw=0) {
    const beat=(name,a,b,c,d)=>action===name ? range(t,a,b,c,d) : 0;
    const breathe=sin(2.9*time);
    const turn=beat('wave',.16,.91,2.45,3.32);
    const wave=beat('wave',.64,1.1,2.23,2.72);
    const step=arc(turn);
    const knead=beat('knead',0,.55,3.74,4.35);
    const press=knead*(.5-.5*cos(8*t));
    const roll=beat('roll',.56,1.28,3.61,4.38);
    const stroke=roll*sin((t-1.28)*5.4);
    const throwing=action==='toss'||action==='hat';
    const mishap=action==='hat';
    const release=1.14,land=mishap ? 4.35 : 2.28;
    const scoop=throwing ? range(t,0,.62,land+.54,land+1.16) : 0;
    const windup=throwing ? range(t,.25,.77,.79,1.12) : 0;
    const lift=throwing ? range(t,.79,release,land,land+.34) : 0;
    const up=throwing ? range(t,1.11,1.42,mishap ? 1.49 : 1.84,mishap ? 2.04 : 2.28) : 0;
    const catchDip=throwing ? range(t,land-.06,land+.2,land+.22,land+.67) : 0;
    const splat=beat('hat',2.05,2.22,2.25,2.61);
    const stuck=beat('hat',2.06,2.27,3.52,3.86);
    const flick=beat('hat',3.1,3.6,3.65,4.2);
    const inhale=beat('sneeze',.04,1.19,1.34,1.64);
    const sneeze=beat('sneeze',1.36,1.61,1.66,2.21);
    const pipe=beat('decorate',.56,1.37,3.98,4.92);
    const icing=beat('decorate',1.37,1.67,3.69,4.03);
    const snack=beat('snack',.54,1.32,3.12,3.85);
    const bite=beat('snack',1.21,1.52,1.61,1.94);
    const chew=beat('snack',1.61,1.88,2.92,3.26);
    const rise=beat('rise',.36,2.57,3.12,3.81);
    const pop=beat('rise',3.16,3.54,3.57,4.24);
    const nap=beat('nap',.23,1.55,4.67,5.55);
    const wake=beat('nap',4.87,5.4,5.59,6.1);
    const surprise=Math.max(stuck,pop,rise*.93,wake,splat);
    const happy=Math.max(wave,chew,beat('toss',2.59,2.87,3.05,3.51),beat('decorate',3.8,4.12,4.5,4.95));
    const yawn=beat('nap',.04,.42,.68,1.19);
    const yaw=turn*visitorYaw;
    const bob=.006*breathe-.036*press-.038*windup-.061*catchDip-.055*splat-.043*sneeze-.093*nap;
    model.position.set(0,.01+.045*step+.04*up+.087*arc(pop),-.205*turn-.099*step-.091*rise);
    model.rotation.y=.83*yaw;
    for (let i=0;i<2;i++) {
      const stride=step*sin(3*PI*turn)*(i ? 1 : -1);
      feet[i].position.y=.16+.14*Math.max(0,stride);
      feet[i].position.z=.17+.095*stride;
    }
    torso.position.set(.058*pipe-.053*knead*sin(4*t),bob,.036*press+.063*nap+.047*stroke);
    const lean=.055*knead+.05*roll+.08*windup+.087*sneeze+.127*nap-.081*inhale-.075*rise;
    torso.rotation.set(lean,.1*pipe-.08*snack,.044*knead*sin(4*t)-.047*wave,'YXZ');
    const lead=action==='wave' ? visitorYaw*range(t,0,.74,2.36,3.2) : 0;
    head.rotation.set(.105+.018*breathe+.058*press+.046*stroke-.79*up+.39*flick-.21*turn
      -.35*inhale+.46*sneeze+.135*nap-.27*wake-.23*snack+.04*chew*sin(17*t)-.14*rise,
      lead-model.rotation.y+.21*pipe-.22*snack+.15*stuck*sin(7*t),
      .047-.166*wave+.216*nap+.09*chew-.083*stuck+.038*inhale*sin(18*t),'YXZ');
    hat.rotation.z=hatTilt+.076*splat+.08*sneeze+.034*press+.045*step;
    face(Math.max(range(time%3.86,3.5,3.58,3.62,3.73),nap,sneeze,splat),happy,surprise,
      Math.max(surprise,sneeze,yawn,bite,.5*chew*(.5+.5*sin(17*t))));

    // The dough keeps its base on the board as pressure changes its shape.
    const flat=.29*press+.56*roll+.19*windup+.23*catchDip;
    const radius=.199*(1+.52*flat)+.212*rise;
    const height=.119*(1-flat)+.246*rise;
    dough.scale.set(radius,height,radius*.88);
    dough.position.set(.028*knead*sin(4*t),boardY+height,.755-.085*knead-.123*scoop+.111*nap);
    dough.rotation.set(0,0,0);
    left.set(-.326,.817+.012*breathe,.433);
    right.set(.326,.817-.012*breathe,.433);
    if (knead) {
      for (const [paw,sign] of [[left,-1],[right,1]]) {
        const push=.5+.5*sin(4*t)*sign;
        paw.lerp(target.set(.149*sign,.947-.095*push,.543+.088*push),knead);
      }
    }
    pin.position.set(-.706*(1-roll),.707+.085*roll+.151*arc(roll),.815-.12*roll+.086*stroke);
    pin.rotation.set(0,-1.57*(1-roll),0);
    pin.rotateX(-1.81*stroke);
    if (action==='roll') {
      left.lerp(target.set(-.299,0,0).applyQuaternion(pin.quaternion).add(pin.position).setY(pin.position.y+.054),range(t,0,.57,4.38,4.9));
      right.lerp(target.set(.299,0,0).applyQuaternion(pin.quaternion).add(pin.position).setY(pin.position.y+.054),range(t,.77,1.3,3.6,4.1));
    }

    if (throwing) {
      // One parabolic flight for a normal catch. An over-throw lands on the
      // moving toque before a nod launches the dough back into his paws.
      const flight=clamp((t-release)/((mishap ? 2.08 : land)-release),0,1);
      const off=mishap ? clamp((t-3.61)/(land-3.61),0,1) : 0;
      const held=lift*(1-stuck);
      const palms=.548+.044*held-.024*windup;
      for (const [paw,sign] of [[left,-1],[right,1]]) {
        paw.lerp(target.set(sign*(.178+.16*up+.24*stuck),.822+.204*held+.054*up-.038*catchDip,palms),scoop);
      }
      dough.position.y+=.268*lift;
      dough.position.z+=.029*lift;
      if (mishap && t>=release && t<land) {
        hatTop.set(-.047,1.051,.018);
        hat.localToWorld(hatTop);
        group.worldToLocal(hatTop);
        // Aim at the landing point until the head finishes looking up.
        // Following the tilted hat too soon bends the airborne trajectory.
        if (t<2.04) hatTop.lerp(target.set(-.128,2.25,.128),1-smoothstep(t,1.92,2.04));
        const contact=flight*(1-off);
        dough.position.lerp(hatTop,contact);
        dough.position.y+=1.025*arc(flight)+.224*arc(off);
        dough.position.z+=.255*arc(flight)+.245*arc(off);
        dough.scale.set(.199+.236*stuck,.119-.029*stuck,.18+.193*stuck);
        dough.rotation.x=.34*flick;
      } else {
        dough.position.y+=1.006*arc(flight);
        dough.position.z+=.096*arc(flight);
      }
      dough.rotation.z=.37*sin(2*PI*flight)*arc(flight);
    }
    if (rise || pop || sneeze) {
      for (const [paw,sign] of [[left,-1],[right,1]]) {
        paw.lerp(target.set(sign*.681,1.013,.19),Math.max(rise,pop,sneeze));
      }
    }
    // Pipe a continuous pink spiral, revealing the tube as the nozzle moves.
    const progress=action==='decorate' ? smoothstep(t,1.64,3.73) : 0;
    cake.position.set(.567,boardY,.625);
    const index=progress*(spiral.length-1);
    bag.position.copy(spiral[Math.floor(index)]).lerp(spiral[Math.ceil(index)],index%1)
      .add(cake.position);
    bag.position.y+=.08*(1-icing);
    bag.position.lerp(target.set(.855,.722,.596),1-pipe);
    bag.position.y+=.148*arc(pipe);
    bag.rotation.z=.52-.42*pipe;
    frosting.visible=progress>0 && t<5.33;
    frosting.scale.setScalar(1-smoothstep(t,4.89,5.33));
    icingMesh.setDrawRange(0,Math.round(index)*icingMesh.index.count/(spiral.length-1));
    if (action==='decorate') {
      right.lerp(target.set(0,.18,0).applyQuaternion(bag.quaternion).add(bag.position),range(t,0,.64,4.83,5.4));
      left.lerp(target.set(.157,.814,.489),pipe);
    }

    cookie.position.set(-.514+.424*snack,.676+.258*snack+.052*bite,.614-.128*snack);
    cookie.rotation.x=1.07*snack;
    wedge.visible=action!=='snack'||t<1.55||t>3.79;
    if (action==='snack') {
      left.lerp(target.copy(cookie.position).add(targetOffset),range(t,0,.53,3.84,4.4));
    }
    if (action==='nap') {
      left.lerp(target.set(-.254,.793,.54),nap);
      right.lerp(target.set(.254,.793,.54),nap);
    }
    if (action==='wave') {
      left.lerp(target.set(-.785+.087*cos(14*t),1.144+.124*sin(14*t),.17),wave);
      right.lerp(target.set(.507,.63,.127),turn);
    }
    // Grip targets are local to the bench except during the visitor turn.
    group.updateWorldMatrix(true,false);
    if (turn) {
      left.applyQuaternion(model.quaternion).add(model.position);
      right.applyQuaternion(model.quaternion).add(model.position);
    }
    aimLeft(left,beat('wave',.1,.48,1.24,1.51));
    aimRight(right);
    if (wave) {
      // Emit from the paw at the first flick and let the cloud drift
      // independently as the paw swings back.
      flourOrigin.set(-.79,1.026,.17).applyQuaternion(model.quaternion).add(model.position);
      puff(flourOrigin,(t-1.23)/1.04,.48);
    } else {
      flourOrigin.set(0,.849,.692);
      puff(flourOrigin,action==='sneeze' ? (t-1.52)/1.36 : action==='rise' ? (t-3.4)/.91 : 0,.753);
    }
  }
  const targetOffset=new THREE.Vector3(-.06,.085,-.049);
  pose(0);
  return {group,pose};
}

export function createBaking(model,camera,controls,signal,clock,collision,random) {
  return createMascot({
    name:'Pandacotta',
    ...makeBakingScene(model),model,height:1.12,reactions:mascotReactions(bakingDurations,random)
  },camera,controls,signal,clock,collision);
}

function flourPuff(group) {
  const ball = new THREE.SphereGeometry(1,10,6);
  const flour=new THREE.InstancedMesh(ball,new THREE.MeshBasicMaterial({
    color:0xfff6da,transparent:true,opacity:.7,depthWrite:false
  }),36);
  flour.name='Flour puff';
  group.add(flour);
  const dust=new THREE.Object3D();
  function puff(origin,age,size) {
    flour.visible=age>0 && age<1;
    if (!flour.visible) return;
    flour.material.opacity=.8*(1-age*age);
    const spread=size*age*(2-age);
    for (let i=0;i<flour.count;i++) {
      const a=2.4*i,r=(i%9+1)/9;
      dust.position.copy(origin);
      dust.position.x+=spread*r*Math.sin(a);
      dust.position.y+=spread*(.48+r*Math.cos(a))-.23*age*age;
      dust.position.z+=spread*(.42+.37*Math.sin(i*7));
      dust.scale.setScalar(size*(.018+.024*(i%4))*(1+.6*age));
      dust.updateMatrix();
      flour.setMatrixAt(i,dust.matrix);
    }
    flour.instanceMatrix.needsUpdate=true;
    flour.computeBoundingSphere();
  }
  return puff;
}
