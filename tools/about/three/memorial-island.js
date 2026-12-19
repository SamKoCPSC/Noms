import * as THREE from 'three';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';

const {PI,cos,sin} = Math;
const snow = 0xe1f3ff, ice = 0x71beda, red = 0xd62d36, gold = 0xffb426;
const timber = 0x692c26, pine = 0x186052, cream = 0xffdf9a;

// Build in miniature, in metres relative to the top of the ice floe.
// Bake the local transforms and colours together for a single static draw.
export function makeIsland(group) {
  const parts = [];
  function add(geometry,tint,x,y,z,angle=0) {
    const part = geometry.index ? geometry.toNonIndexed() : geometry;
    part.rotateZ(angle).translate(x,y,z);
    const colors = new THREE.BufferAttribute(new Float32Array(part.attributes.position.count*3),3);
    const color = new THREE.Color(tint);
    for (let i=0;i<colors.count;i++) colors.setXYZ(i,color.r,color.g,color.b);
    part.setAttribute('color',colors);
    parts.push(part);
  }
  const box = (color,x,y,z,w,h,d,roll=0)=>
    add(new RoundedBoxGeometry(w,h,d,1,.009),color,x,y,z,roll);
  const oval = (color,x,y,z,w,h,d,roll=0)=>
    add(new THREE.SphereGeometry(1,16,10).scale(w,h,d),color,x,y,z,roll);
  for (const [y,radius,color] of [[-.094,.72,0x3185ae],[-.054,.725,ice],[-.019,.733,snow]]) {
    add(new THREE.CylinderGeometry(radius,radius-.012,.044,28).scale(1,1,.825),color,0,y,0);
  }

  // Stagger the courses of ice blocks over a darker blue dome.
  const x = -.323, z = -.015;
  const dome = (r,a,span,b,h)=>new THREE.SphereGeometry(r,Math.ceil(24*span/PI),5,a,span,b,h);
  add(dome(.302,0,2*PI,0,PI/2),0x498eb6,x,0,z);
  for (const [row,count] of [1,6,10,12,12].entries()) {
    const step = 2*PI/count;
    for (let i=0;i<count;i++) {
      const a = (i+.5*(row%2))*step;
      add(dome(.312,a,step-.026,row*PI/10,PI/10-.025),
        (i+row)%2 ? 0xb2dbf2 : 0xc5e8ff,x,0,z);
    }
  }
  // Recessed arched entrance and an amber light inside.
  oval(0x234564,x,.009,.31,.117,.156,.035);
  oval(0xffa330,x,.009,.33,.083,.107,.021);
  for (let i=0;i<9;i++) {
    const angle = (i+.5)*PI/9;
    box(0xa2d2ed,x+.128*cos(angle),.14*sin(angle),.29,.054,.045,.157,angle);
  }

  // Empty pizza parlour with striped awning, half-lit storefront and snowy eaves.
  const shop = .315;
  box(0xc56538,shop,.213,-.14,.51,.424,.4);
  box(0x95422d,shop,.05,-.14,.53,.082,.414);
  box(timber,shop,.382,.074,.51,.121,.033);
  for (const side of [-1,1]) {
    box(cream,shop+side*.235,.167,.068,.021,.33,.025);
    box(timber,shop+side*.134,.168,.075,.139,.155,.026);
    box(0xffb52a,shop+side*.134,.168,.092,.114,.132,.01);
    box(timber,shop+side*.134,.168,.101,.009,.132,.012);
    box(timber,shop+side*.134,.168,.101,.114,.009,.012);
  }
  box(0x155651,shop,.141,.081,.118,.278,.025);
  box(cream,shop,.187,.097,.081,.116,.009);
  oval(gold,shop+.036,.083,.101,.012,.012,.012);
  for (let i=-4;i<=4;i++) {
    const color = i%2 ? 0xffeee0 : red;
    add(new THREE.BoxGeometry(.058,.027,.119).rotateX(.34),color,shop+i*.058,.303,.123);
    oval(color,shop+i*.058,.278,.174,.03,.032,.014);
  }
  box(timber,shop,.454,-.137,.59,.052,.496);
  box(snow,shop,.494,-.137,.594,.04,.50);
  box(0x9a4334,shop+.145,.55,-.24,.1,.15,.1);
  box(snow,shop+.145,.63,-.24,.119,.03,.119);

  for (const [tx,tz,h] of [[-.42,-.37,.48],[-.205,-.414,.68],[.013,-.426,.45],[.56,.245,.257]]) {
    for (let j=0;j<3;j++) {
      const r=h*(.27-j*.052), y=h*(.236+j*.255);
      add(new THREE.ConeGeometry(r,h*.48,10),pine,tx,y,tz);
      add(new THREE.ConeGeometry(r*.88,h*.434,10),snow,tx,y+h*.062,tz);
    }
  }

  // A keepsake cap on the snow, with a folded brim and a brass propeller.
  const cap = .387;
  oval(0x639cbc,0,.006,cap,.212,.012,.161);
  add(dome(.166,0,2*PI,0,PI/2).scale(1,.85,1),red,0,.023,cap);
  add(new THREE.TorusGeometry(.155,.025,8,32).rotateX(PI/2),0xad1029,0,.03,cap);
  add(new THREE.CylinderGeometry(.012,.012,.08,10),0x674632,0,.2,cap);
  for (const side of [-1,1]) oval(gold,side*.085,.244,cap,.095,.016,.039,side*.11);
  oval(0xf46a18,0,.245,cap,.029,.029,.029);

  const island = new THREE.Mesh(mergeGeometries(parts),
    new THREE.MeshStandardMaterial({vertexColors:true,roughness:.8,toneMapped:false}));
  island.name = 'Snow island';
  island.position.y = .703;
  group.add(island);
  const sign = document.createElement('canvas');
  sign.width = 512;
  sign.height = 128;
  const ctx = sign.getContext('2d');
  ctx.fillStyle = '#632329';
  ctx.fillRect(0,0,512,128);
  ctx.fillStyle = '#ffe7a6';
  ctx.font = 'bold 110px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('P I Z Z A',256,103);
  const map = new THREE.CanvasTexture(sign);
  map.colorSpace = THREE.SRGBColorSpace;
  const label = new THREE.Mesh(new THREE.PlaneGeometry(.43,.107),
    new THREE.MeshBasicMaterial({map,toneMapped:false}));
  label.position.set(shop,.382,.092);
  island.add(label);
  return island;
}
