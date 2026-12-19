import * as THREE from 'three';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
import {makeIsland} from './memorial-island.js';
import {clone} from 'three/addons/utils/SkeletonUtils.js';
import {flipper} from './penguini-fishing.js';
import {contactShadow} from './bread-table.js';

const {PI,sin,cos} = Math;
const gold = 0xe6af55, slate = 0x343549;

function inscription() {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 384;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#222332';
  ctx.fillRect(0,0,1024,384);
  ctx.strokeStyle = '#dfb369';
  ctx.lineWidth = 6;
  ctx.strokeRect(14,14,996,356);
  ctx.textAlign = 'center';
  ctx.fillStyle = '#ffda87';
  ctx.font = 'bold 41px serif';
  ctx.fillText('I N   L O V I N G   M E M O R Y',512,68);
  ctx.fillStyle = '#fff3d4';
  ctx.font = 'bold 91px serif';
  ctx.fillText('CLUB PENGUIN',512,164);
  ctx.font = '52px serif';
  ctx.fillText('October 24, 2005 – March 30, 2017',512,235);
  ctx.fillStyle = '#ffda87';
  ctx.font = 'italic bold 77px serif';
  ctx.fillText('Waddle on.',512,326);
  const map = new THREE.CanvasTexture(canvas);
  map.colorSpace = THREE.SRGBColorSpace;
  return new THREE.MeshBasicMaterial({map,toneMapped:false});
}

// Keep the original skeleton, face and flippers. Give each mourner a dark
// apron and a velvet bow tie in place of Penguini's usual chef hat.
function mourners(group,model) {
  model.traverse(p=>{
    if (!p.isMesh) return;
    p.material.toneMapped = false;
    if (/^(Apron|Strap|Pocket|Waistband)/.test(p.name)) p.material.color.setHex(0x242137);
  });
  model.getObjectByName('Chef_hat_•_tilt').visible = false;
  flipper(model,'L')(.72,.95);
  flipper(model,'R')(-.72,-.95);
  const heads = [];
  const bow = new THREE.SphereGeometry(1,12,8);
  const silk = new THREE.MeshStandardMaterial({color:0x642136});
  for (const side of [-1,1]) {
    const bird = side<0 ? model : clone(model);
    group.add(bird);
    bird.position.set(side*1.07,.28,-.23);
    bird.scale.setScalar(.437);
    bird.rotation.y = -side*.51;
    const head = bird.getObjectByName('Head_•_rotate_here');
    const eyes = ['L','R'].map(id=>head.getObjectByName('Expression_•_open_eye_'+id));
    heads.push({head,eyes});
    for (const i of [-1,0,1]) {
      const knot = new THREE.Mesh(bow,silk);
      knot.position.set(.13*i,1.52,.62);
      knot.scale.set(i ? .14 : .076,i ? .106 : .08,i ? .068 : .097);
      knot.rotation.z = i*.22;
      bird.add(knot);
    }
  }
  return bowAmount=>{
    for (const {head,eyes} of heads) {
      head.rotation.x = .12+.62*bowAmount;
      for (const eye of eyes) eye.scale.y = 1-.94*bowAmount;
    }
  };
}

export function makeMemorial(group,model) {
  const bow = mourners(group,model);
  const mat = color=>new THREE.MeshStandardMaterial({color,roughness:.81,toneMapped:false});
  const mesh = (parent,geometry,material,x,y,z)=>{
    const part = new THREE.Mesh(geometry,material);
    part.position.set(x,y,z);
    parent.add(part);
    return part;
  };
  const slab = (w,h,d,y,color)=>mesh(group,new RoundedBoxGeometry(w,h,d,3,.055),mat(color),0,y,0);
  slab(3.18,.56,1.85,-.06,0x4a4651);
  slab(3.26,.135,1.93,-.14,0x343344);
  slab(3.1,.038,1.77,.22,gold);
  slab(3.06,.06,1.74,.25,slate);
  slab(1.45,.26,1.32,.4,0x595666);
  slab(1.56,.07,1.4,.55,0x807882);
  const plate = mesh(group,new RoundedBoxGeometry(1.32,.505,.058,3,.026),mat(gold),0,.5,.726);
  plate.rotation.x = -.71;
  mesh(plate,new THREE.PlaneGeometry(1.28,.48),inscription(),0,0,.031);
  const shade = contactShadow(.6);
  for (const x of [-1.07,1.07,0]) {
    const shadow = mesh(group,new THREE.PlaneGeometry(x ? 1.02 : 1.4,x ? .71 : 1.05),shade,
      x,x ? .284 : .589,x ? -.22 : -.06);
    shadow.rotation.x = -PI/2;
  }

  // Batch the flowers and candles together by shape.
  const sphere = new THREE.SphereGeometry(1,16,10);
  const stem = new THREE.CylinderGeometry(1,1,1,16);
  const parts = new Map([[sphere,[]],[stem,[]]]);
  function put(shape,color,x,y,z,w,h,d) {
    const obj = new THREE.Object3D();
    obj.position.set(x,y,z);
    obj.scale.set(w,h,d);
    parts.get(shape).push({obj,color});
    return obj;
  }
  const oval = (...args)=>put(sphere,...args);
  const island = makeIsland(group);
  const flames = [];
  for (const side of [-1,1]) {
    for (const [dx,z,h] of [[1.39,.29,.32],[1.23,.55,.245],[.99,.6,.36],[.82,.42,.23]]) {
      const x = side*dx;
      put(stem,gold,x,.303,z,.087,.046,.087);
      put(stem,0xffe3ad,x,.326+h/2,z,.069,h,.069);
      put(stem,0x482231,x,.337+h,z,.008,.038,.008);
      flames.push(new THREE.Vector3(x,.405+h,z));
    }
    for (let i=0;i<3;i++) {
      const x=side*(.52+i*.11), y=.84+.075*sin(i*4+side), z=-.48+.06*i;
      put(stem,0x365634,x,(y+.28)/2,z,.016,y-.28,.016);
      for (const dir of [-1,1]) {
        oval(0x28513e,x+dir*.05,y-.26,z,.081,.21,.044).rotation.z=-dir*.62;
        oval(0x407154,x+dir*.055,y-.08,z,.053,.133,.045).rotation.z=-dir*.7;
      }
      for (let p=0;p<7;p++) {
        const a=2*PI*p/7;
        oval(i%3===1 ? 0xff9a9c : 0xfff5df,x+.068*cos(a),y+.054*sin(a),z-.034*sin(a),
          .063,.039,.031).rotation.z=a;
      }
      oval(0xf7ae36,x,y,z+.023,.048,.05,.044);
    }
  }
  for (const [geometry,list] of parts) {
    const batch = new THREE.InstancedMesh(geometry,mat(0xffffff),list.length);
    list.forEach(({obj,color},i)=>{
      obj.updateMatrix();
      batch.setMatrixAt(i,obj.matrix);
      batch.setColorAt(i,new THREE.Color(color));
    });
    group.add(batch);
  }
  return {bow,flames,plate,island};
}
