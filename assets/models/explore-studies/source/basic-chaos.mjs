import * as THREE from 'three';
import { colors, createSauce } from './basic-sauce.mjs';
import { createOverflow } from './basic-overflow.mjs';

const tau = 2 * Math.PI;
const { smootherstep: ease, clamp } = THREE.MathUtils;
const point = (x, y, z) => new THREE.Vector3(x, y, z);
const cream = 0xffefd4, teal = 0x076564;
export const pots = [
  { x:.35, z:-1.816, radius:.103, color:0x208d91, soup:0xffe3ad, pop:3.74 },
  { x:.702, z:-1.54, radius:.14, color:0xc43324, soup:0xec4d13, pop:5.98 },
];

// Opposite stacks meet in the air. Singles break against the flat door faces.
export const crashes = [
  // impact, bowl, contact, stacked height index
  [3.18, false, [-.793, 1.887, -1.474], 3],
  [4.65, true, [.058, 1.898, -.527], 2],
  [4.65, false, [.216, 1.916, -.527], 2],
  [6.31, true, [1.314, 1.978, -1.506], 1],
  [7.83, false, [-1.781, 1.784, -1.023], 1],
  [10.93, true, [-.255, 1.689, -.213], 0],
  [10.93, false, [-.084, 1.723, -.213], 0],
];

function lathe(parent, color, profile, start = 0, sweep = tau, steps = 32) {
  const geometry = new THREE.LatheGeometry(profile.map(([r,h]) => new THREE.Vector2(r,h)), steps, start, sweep);
  const material = new THREE.MeshStandardMaterial({ color, roughness:.28, side:THREE.DoubleSide });
  const part = new THREE.Mesh(geometry, material);
  parent.add(part);
  return part;
}

// One dynamic draw for droplets, foam and chip particles.
function particles(parent) {
  const mesh = new THREE.InstancedMesh(new THREE.SphereGeometry(1, 9, 6),
    new THREE.MeshStandardMaterial({ roughness:.24 }), 2400);
  mesh.name = 'Sauce, foam and spray';
  mesh.frustumCulled = false;
  mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  mesh.count = 0;
  parent.add(mesh);
  const dummy = new THREE.Object3D(), pigment = new THREE.Color();
  function emit(color) {
    dummy.updateMatrix();
    mesh.setColorAt(mesh.count, pigment.setHex(color));
    mesh.setMatrixAt(mesh.count++, dummy.matrix);
  }
  function dot(color, x, y, z, width, height = width, depth = width) {
    dummy.position.set(x,y,z);
    dummy.quaternion.identity();
    dummy.scale.set(width,height,depth);
    emit(color);
  }
  return { dot, mesh };
}

function bottle(parent, side) {
  const body = new THREE.Group();
  parent.add(body);
  const color = colors[side];
  body.name = side ? 'Mustard squeeze bottle' : 'Ketchup squeeze bottle';
  // Share rings at the seams so the wall never cuts through the label.
  const levels = [-.067,-.059,-.052,-.043,-.033,-.023,-.013,-.003,.007,.018,.025,.034];
  lathe(body,color,[[0,-.109],[.047,-.109],[.054,-.102],[.055,-.074],
    ...levels.map(y => [.055,y]),[.055,.046],[.053,.062],[.042,.081],[.024,.096],[.022,.107]]);
  lathe(body,cream,levels.map(y => [.056,y]));
  for (const y of [-.059,.018]) lathe(body,color,[[.0567,y],[.0567,y+.007]]);
  lathe(body,cream,[[.026,.095],[.027,.116],[.014,.12],[.005,.184]]);
  lathe(body,color,[[.006,.177],[.006,.185],[0,.185]]);
  return body;
}

function saucepan(parent, spec, { dot }) {
  const {x,z,radius:r,color,pop} = spec;
  const pot = new THREE.Group(), lid = new THREE.Group();
  pot.position.set(x,.976,z);
  pot.name = 'Stockpot';
  lid.name = 'Pot lid';
  parent.add(pot,lid);
  const rim = 1.169;
  lathe(pot,color,[[0,0],[r-.018,0],[r,.022],[r,.19],[r-.008,.19],[r-.008,.03],[0,.03]]);
  lathe(pot,cream,[[r,.163],[r+.004,.177],[r,.19],[r-.01,.194]]);
  for (const s of [-1,1]) {
    const handle = new THREE.Mesh(new THREE.TorusGeometry(.033,.009,6,16), new THREE.MeshStandardMaterial({color:0x272222}));
    handle.position.set(s*(r+.023),.134,0);
    handle.rotation.x = Math.PI/2;
    pot.add(handle);
  }
  lathe(lid,color,[[0,.008],[r,.001],[r+.002,.009],[r*.85,.026],[r*.4,.04],[0,.041]]);
  lathe(lid,0x292424,[[.015,.038],[.023,.049],[.022,.062],[0,.066]]);
  const overflow = createOverflow(parent, spec, rim, dot);
  return (t,fade) => {
    const age = t-pop;
    const shake = ease(age,-1.6,0)*(1-ease(age,0,.12));
    const fly = clamp(age/.88,0,1);
    lid.position.set(x+.23*fly, rim+.02*shake*Math.abs(Math.sin(38*t))+1.6*fly-2.73*fly**2, z+1.11*fly);
    lid.rotation.set(fly*tau*2+.09*shake*Math.sin(34*t),0,.28*fly);
    // Reseat the lid only after the foam has drained.
    if (age > .88) {
      lid.rotation.set(0,0,0);
      lid.position.set(x,rim,z);
      lid.scale.setScalar(ease(t,18.73,19.32));
    } else lid.scale.setScalar(1-ease(fly,.91,1));
    lid.visible = lid.scale.x > 0;
    overflow(t, fade);
  };
}

function dish(parent, [impact,bowl,contact,layer], index, { dot }) {
  const start = bowl ? point(-1.058,1.237+layer*.038,-1.65) : point(1.817,.902+layer*.02,.331);
  const end = point(...contact);
  const glaze = [teal,0xde5623,cream,0x369c9b,cream,0xf6a334,teal][index];
  const r = bowl ? .117 : .142;
  const profile = bowl
    ? [[0,0],[.053,0],[.085,.03],[.109,.071],[r,.102],[r-.008,.102],[.1,.075],[.071,.03],[0,.014]]
    : [[0,0],[.076,0],[.127,.019],[r,.03],[r,.037],[.123,.025],[.08,.012],[0,.011]];
  const body = new THREE.Group();
  body.name = bowl ? 'Soup bowl' : 'Dinner plate';
  parent.add(body);
  // The intact dish and its shards share exactly the same rim and profile.
  const cuts = [0,.114,.178,.305,.394,.529,.624,.698,.81,.912,1];
  const pieces = cuts.slice(1).map((b,i) => {
    const a = cuts[i], mid = (a+b)*Math.PI;
    const piece = new THREE.Group();
    body.add(piece);
    const sector = [a*tau,(b-a)*tau,5];
    lathe(piece,glaze,profile,...sector);
    lathe(piece,glaze === cream ? teal : cream,
      bowl ? [[r+.0005,.102],[r+.0005,.096],[r-.002,.089]] : [[r,.0375],[r-.008,.033]],...sector);
    const pivot=point(Math.sin(mid)*.071,bowl ? .051 : .017,Math.cos(mid)*.071);
    for (const part of piece.children) part.position.sub(pivot);
    return { piece,pivot,mid };
  });
  return t => {
    const age = t-impact;
    const fromLeft = bowl ? 1 : -1;
    const u = clamp(1+age/.96,0,1);
    // Slide out from beneath the cupboards before tossing the nested bowls.
    const launch = start.clone();
    if (bowl) launch.z += .566;
    body.position.lerpVectors(start,launch,ease(age,-1.32,-.96));
    body.position.lerp(end,u);
    body.position.y += 2.91*u*(1-u);
    body.rotation.set(u*(bowl ? 6.78 : 7.72),u*2.09,u*fromLeft*4.6);
    body.scale.setScalar((1+.31*Math.sin(u*Math.PI))*(age>0 ? ease(t,18.72,19.32) : 1));
    body.visible = age <= .95 || body.scale.x > 0;
    if (age > .95) {
      body.position.copy(start);
      body.rotation.set(0,0,0);
    }
    if (age>=0 && age<=.95) {
      // Keep the impact orientation, then spin each curved fragment about
      // its own centre. Cabinet hits throw fragments back into the room.
      body.scale.setScalar(1);
      body.rotation.set(0,0,0);
      const pose=new THREE.Quaternion().setFromEuler(new THREE.Euler(bowl ? 6.78 : 7.72,2.09,fromLeft*4.6));
      const wall = end.z < -1;
      for (const [i,{piece,pivot,mid}] of pieces.entries()) {
        const speed=1.15+.47*Math.cos(i*9+index);
        const a=mid+index;
        const vx=speed*Math.cos(a), vy=1.58*Math.sin(a)+.5;
        const vz=wall ? 1.36+.5*Math.sin(i) : .06+.81*Math.sin(i*4);
        piece.position.copy(pivot).applyQuaternion(pose);
        piece.position.x+=vx*age;
        piece.position.y+=age*(vy-4.905*age);
        piece.position.z+=vz*age;
        piece.quaternion.copy(pose);
        piece.rotateZ((i%2?1:-1)*age*11);
        piece.rotateX(age*(6+i));
        const y=end.y+piece.position.y, z=end.z+piece.position.z;
        const floor = z<-1.12 ? 1.41 : z>-.26 ? 1.02 : .105;
        const f=(1-ease(age,.39,.79))*ease(y,floor,floor+.19);
        piece.scale.setScalar(f);
        if (age<.345) {
          const size=.021*(1-age/.345);
          dot(cream,end.x+vx*age*1.46,end.y+age*(vy*1.4-4.905*age),end.z+vz*age,size);
        }
      }
    } else {
      for (const {piece,pivot} of pieces) {
        piece.position.copy(pivot);
        piece.rotation.set(0,0,0);
        piece.scale.setScalar(1);
      }
    }
  };
}

export function createKitchenChaos(room) {
  const root = new THREE.Group();
  root.name = 'Kitchen chaos';
  room.add(root);
  const spray = particles(root);
  const actions = [
    createSauce(root, [bottle(root,0),bottle(root,1)], spray.dot),
    ...pots.map(spec => saucepan(root,spec,spray)),
    ...crashes.map((spec,i) => dish(root,spec,i,spray)),
  ];
  function draw(t, fade = 1) {
    spray.mesh.count=0;
    for (const update of actions) update(t,fade);
    spray.mesh.instanceMatrix.needsUpdate=true;
    if (spray.mesh.instanceColor) spray.mesh.instanceColor.needsUpdate=true;
  }
  draw(0);
  return {
    draw,
    dispose() {
      root.removeFromParent();
      root.traverse(part => {
        if (part.isInstancedMesh) part.dispose();
        if (!part.isMesh) return;
        part.material.dispose();
        part.geometry.dispose();
      });
    },
  };
}
