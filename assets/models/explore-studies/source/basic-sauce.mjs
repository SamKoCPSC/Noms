import * as THREE from 'three';
import { surface } from './basic-liquid.mjs';

const { smootherstep: ease, lerp, clamp } = THREE.MathUtils;
const { sin, cos, PI } = Math;
const tau = 2*PI;
const up = new THREE.Vector3(0,1,0);
const point = (x,y,z) => new THREE.Vector3(x,y,z);
export const colors = [0xbb170a, 0xf5bb00];
export const transport = .27;

// Curves on the fronts of the cupboards, refrigerator, and the island.
// The fourth coordinate is Z for the doors or Y for the horizontal worktop.
export const pours = [
  // start, side, duration, depth, x0, x1, height, amplitude
  [2.5, 0, 1.28, -1.613, -1.28, -.01, 1.978, .199],
  [3.22, 1, 1.23, -1.613, 1.99, .21, 2.099, .142],
  [4.54, 0, 1.21, -1.162, -2.174, -1.536, 1.48, .364],
  [5.05, 1, 1.19, -1.613, -1.309, .063, 1.84, .131],
  [6.48, 0, 1.48, -1.613, .247, 2.02, 2.04, .174],
  [7.05, 1, 1.37, -1.162, -1.57, -2.141, 1.32, .293],
  [8.48, 0, 1.11, .902, -.64, .097, .591, .061],
  [8.99, 1, 1.29, .902, .505, .053, .265, .144],
  [10.04, 0, 1.35, -1.613, 1.893, -.888, 2.174, .106],
  [10.46, 1, 1.18, -1.613, -1.194, 1.95, 1.959, .104],
];

function target(pour, u) {
  const [start,,,depth,from,to,mid,amp] = pour;
  // Accelerate across the middle of the sweep. Pauses at the turns
  // deposit more sauce than the faster part of the stroke.
  const sweep = u - .48*sin(tau*u)/tau;
  const x = lerp(from,to,sweep);
  const y = mid + amp * (.77*sin(u*tau*(1.36+.37*cos(start))+start) + .19*sin(u*23+start*2));
  return depth > 0 ? point(x,depth,y) : point(x,y,depth);
}

function bottlePose(side, t) {
  const dir = side ? 1 : -1;
  const lift = ease(t, 1.65 + .63*side, 2.43 + .63*side);
  const home = point(-.195+.132*side,1.009,-.045);
  const landing = ease(t,11.69,12.34);
  const position = home.clone().lerp(point(dir*(.83+.47*Math.sin(t*2.12+side)),
    1.576+.287*Math.cos(3.24*t+side),-.12+.232*Math.cos(t*3.1)), lift*(1-landing));
  const direction = up.clone();
  let pulse = 0;
  for (const pour of pours) {
    const [start, id, span] = pour;
    if (side !== id) continue;
    const weight = ease(t,start-.34,start) - ease(t,start+span,start+span+.32);
    if (!weight) continue;
    const aim = target(pour,clamp((t-start)/span,0,1)).sub(position);
    aim.y += 4.9*transport**2;
    direction.lerp(aim.normalize(),weight).normalize();
    pulse = weight * squeeze(t,side);
  }
  const scale = 1 + lift*(1-landing)*.94;
  const length = scale*(1+.045*pulse);
  return { position, direction, length, pulse, width:scale*(1-.055*pulse),
    nozzle:position.clone().addScaledVector(direction,.185*length) };
}

function squeeze(t, side) {
  return .5 + .5*sin(t*(side ? 14 : 16) + side + .46*sin(6*t));
}

// Dent the flexible wall and label together. Keep the neck and cap rigid.
function animateBottle(body, side) {
  const walls = body.children.slice(0,4).map(({geometry}) => {
    const positions = geometry.attributes.position;
    positions.setUsage(THREE.DynamicDrawUsage);
    return { geometry, positions, rest:positions.array.slice() };
  });
  return t => {
    const { position, direction, length, width, pulse } = bottlePose(side,t);
    body.position.copy(position);
    body.quaternion.setFromUnitVectors(up,direction);
    body.scale.set(width,length,width);
    for (const { geometry, positions, rest } of walls) {
      for (let i=0; i<positions.count; i++) {
        const dent = pulse * (1-ease(Math.abs(rest[3*i+1]+.015),0,.092));
        positions.setX(i,rest[3*i]*(1-.25*dent));
        positions.setZ(i,rest[3*i+2]*(1-.18*dent));
      }
      positions.needsUpdate = true;
      geometry.computeVertexNormals();
    }
  };
}

const sides = 10;
const rings = 48;

// Each part of the jet retains the nozzle position and pressure it was
// launched with. The free end accelerates under gravity as the arm swings.
function stream(parent, pour, dot) {
  const [start,side,span] = pour;
  const color = colors[side];
  const jet = surface(parent,'Sauce jet',color,sides,rings+1);
  const path = Array.from({length:rings+1}, () => point());
  const tangent = point(), across = point(), normal = point();
  const radii = new Float32Array(rings+1);

  function packet(p, age, dt) {
    const emitted = age-dt;
    const origin = bottlePose(side,start+emitted).nozzle;
    p.lerpVectors(origin,target(pour,emitted/span),dt/transport);
    p.y += 4.905*dt*(transport-dt);
  }

  return t => {
    // A new squeeze can start while the previous jet is still airborne.
    const age = t-start;
    jet.mesh.visible = age > 0 && age < span+transport;
    if (!jet.mesh.visible) return;
    const tail = Math.max(0,age-span);
    const head = Math.min(age,transport);
    for (let j=0; j<=rings; j++) {
      const dt = lerp(tail,head,j/rings);
      packet(path[j],age,dt);
      const pressure = squeeze(t-dt,side);
      const travel = dt/transport;
      const tip = Math.min(age-dt,span-age+dt);
      // A thin neck pinches off behind the rounded leading drop and
      // between surges. The stream starts at the diameter of the nozzle.
      const neck = 1-ease(travel,.22,.8)*(1-ease(pressure,.014,.18));
      const radius = lerp(.011,.008+.012*pressure,ease(travel,0,.2));
      radii[j] = radius * neck * ease(tip,0,.013)*(1+.43*(1-ease(tip,.01,.035)));
    }
    // Transport a cross-section along the filament, avoiding twists when
    // aiming down at the island or swinging from side to side.
    across.set(1,0,0);
    for (let j=0; j<=rings; j++) {
      tangent.subVectors(path[Math.min(j+1,rings)],path[Math.max(j-1,0)]).normalize();
      if (Math.abs(across.dot(tangent)) > .999) across.set(0,1,0);
      normal.crossVectors(tangent,across).normalize();
      across.crossVectors(normal,tangent);
      const p = path[j];
      for (let i=0; i<sides; i++) {
        const a = tau*i/sides, u = radii[j]*cos(a), v = radii[j]*sin(a);
        jet.set(i,j,p.x+u*across.x+v*normal.x,p.y+u*across.y+v*normal.y,p.z+u*across.z+v*normal.z);
      }
    }
    jet.update();

    // Detached beads peel away from the jet. Use fixed emission times so
    // individual beads can be followed from one frame to the next.
    const p = point();
    for (let n=Math.ceil((age-head)/.039); n*.039<=age-tail; n++) {
      const dt = age-n*.039;
      packet(p,age,dt);
      const r = (.006+.003*sin(n*4))*ease(dt,0,.09);
      dot(color,p.x+.21*dt*sin(n*7),p.y-dt*dt*(.8+.61*cos(n)),p.z+.17*dt*cos(n*4),r,r*1.36,r);
    }
  };
}

// A flattened ribbon hugs each surface. Slow strokes build up glossy pools.
// The island pools spread out, while vertical deposits sag and feed drips.
function deposit(parent, pour, dot) {
  const [start,side,span,depth] = pour;
  const color = colors[side], wall = depth < 0;
  const count = 96;
  const stripe = surface(parent,'Sauce trail',color,sides,count+1);
  const samples = Array.from({length:count+1}, (_,i) => {
    const u = i/count;
    const p = target(pour,u);
    const d = target(pour,u+.001).sub(target(pour,u-.001));
    const speed = d.length()/(.002*span);
    d.normalize();
    const pressure = squeeze(start+u*span,side);
    const width = (.017+.016*pressure) / Math.sqrt(.4+speed*.48);
    return { p, dx:wall ? -d.y : -d.z, dy:d.x, width, arrival:start+u*span+transport };
  });
  const edge = depth > -1.3 ? .76 : 1.8;
  return (t,fade) => {
    const elapsed = t-start-transport;
    stripe.mesh.visible = elapsed > 0 && fade > 0;
    if (!stripe.mesh.visible) return;
    for (const [j,{p,dx,dy,width,arrival}] of samples.entries()) {
      const wet = t-arrival;
      const spread = ease(wet,0,.53);
      const w = width*fade*ease(wet,0,.024);
      const sag = wall ? .48*w*ease(wet,0,1.28) : 0;
      for (let i=0; i<sides; i++) {
        const a = tau*i/sides;
        const offset = w*cos(a)*(1+spread*(wall ? .2 : .59)+.085*sin(j*1.55+a));
        // Leave enough body to spread over the shallow egg whites.
        const height = w*sin(a)*(.59-.25*spread) + (wall ? .006*fade : 0);
        stripe.set(i,j,p.x+offset*dx,p.y-sag+(wall ? offset*dy : height),
          p.z+(wall ? height : offset*dy));
      }
      if (wet<=0 || j%6) continue;
      const seed = j*2.11+start*5;
      const size = w*(1.13+.38*cos(seed));
      if (wall) {
        const maxRun = Math.min(Math.max(0,p.y-edge),(.038+.154*sin(seed)**2)*Math.sqrt(size/.028));
        const run = maxRun*ease(wet,0,1.25+.7*sin(seed));
        const r = size*(1-.62*spread);
        dot(color,p.x,p.y-sag,p.z,size,size*.89,w*.44);
        dot(color,p.x,p.y-run*.5,p.z+.002*fade,r,run*.5+r,r*.69);
        dot(color,p.x,p.y-run,p.z,r*1.27,r*1.69,r*.84);
      } else {
        dot(color,p.x,p.y,p.z,size*(1+.88*spread),size*(.59-.38*spread),size*(1+.44*spread));
      }
      for (let k=0; k<4; k++) {
        const a = seed+k*2.4;
        const flight = .09+.115*sin(3*a)**2;
        const dt = Math.min(wet,flight);
        const reach = (.027+.057*cos(7*a)**2)*dt/flight;
        const bounce = 4.905*dt*(flight-dt);
        const flatten = ease(wet,flight,flight+.105);
        const r = (.004+.007*sin(a*4)**2)*fade;
        const flat = r*(1-.6*flatten), wide = r*(1+.49*flatten);
        dot(color,p.x+reach*cos(a),p.y+(wall ? reach*sin(a)-sag : bounce),
          p.z+(wall ? bounce : reach*sin(a)),wide,wall ? wide : flat,wall ? flat : wide);
      }
    }
    stripe.update();
  };
}

export function createSauce(parent, bottles, dot) {
  const actions = [
    ...bottles.map(animateBottle),
    ...pours.map(pour => stream(parent,pour,dot)),
    ...pours.map(pour => deposit(parent,pour,dot)),
  ];
  return (t,fade) => {
    for (const draw of actions) draw(t,fade);
  };
}
