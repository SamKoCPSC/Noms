import * as THREE from 'three';
import { createKitchenChaos } from './basic-chaos.mjs';

export const duration = 19.6;
const tau = Math.PI * 2;
const ease = THREE.MathUtils.smootherstep;
const v = (x, y, z) => new THREE.Vector3(x, y, z);
const up = v(0, 1, 0);
const front = v(0, 0, 1);

// Blender's GLB is Y-up, with the island facing positive Z. Aim inside the flat
// parts of each door, away from the cabinet pulls and the aquarium.
function destination(i) {
  if (!i) return [.35, .991, -1.53, .098, false];
  const n = i - 1;
  const row = Math.floor(n / 10);
  const jitter = Math.sin(i * 5.31);
  const drift = Math.cos(i * 3.727);
  const radius = .106 + .024 * Math.sin(i * 22.7);
  switch (n % 10) {
    case 0: case 3: case 6: case 8: case 9: {
      const col = (row * 3 + [0, 3, 6, 8, 9].indexOf(n % 10) * 3) % 8;
      const x = [-1.22, -.81, -.45, -.04, .34, .82, 1.30, 1.92][col];
      const y = col === 4 || col === 5 ? 1.93 : 1.73;
      return [x + jitter * .085, y + (.5 + .49 * drift) * (2.22 - y), -1.615, radius, true];
    }
    case 1: case 7:
      return [-1.92 + .205 * jitter, (n % 10 === 1 ? 1.14 : 1.71) + .197 * drift, -1.165, radius, true];
    case 2: return row % 2
      ? [-1.10 + .101 * drift, 1.071 + jitter * .04, -1.466, .067, true]
      : [-1.81 + .19*jitter, 1.4 + .12*drift, -1.165, .089, true];
    case 4: return row % 2
      ? [1.132 + .071*drift, .901, -1.42 - .051 * row, .066, false]
      : [.078 + .658*drift, .001, -.64 + .21*jitter, radius, false];
    case 5: return row % 2
      ? [-.607 + .45*(jitter + .32), .901, .598 + drift*.023, .071, false]
      : [.497, .901, .30+.18*drift, .067, false];
  }
}

// The second wave comes from outside the shot once the trays run out.
// Coordinates are surface contacts in the exported kitchen's local space.
function extraEggs() {
  const shots = [];
  function toss(area, target, origin, end, flight, size, edge) {
    shots.push({ area, target, origin, start:end-flight, end, size, wall:edge !== undefined, edge });
  }

  // Alternate the two rows of doors. Fire the low shots down the aisle
  // between the island and the cabinets, below the lip of the counter.
  const upper = [-1.21,-.83,-.44,-.05,.36,.8,1.33,1.95];
  const lower = [-1.28,-1.02,-.77,-.48,-.23,.025,1.17,1.51];
  for (let i=0; i<16; i++) {
    const j = (i*5)%8, high = i<8;
    const overHob = j===4 || j===5;
    const x = upper[j]+.075*Math.sin(i*4);
    const y = (high ? 2.25 : overHob ? 1.94 : 1.72) + .027*Math.sin(3.8*i);
    const end = 7.24+i*.265+.045*Math.sin(i*7);
    toss('upper', v(x,y,-1.615),v(i%2 ? -1.83 : 1.69,1.42+.19*Math.cos(i),1.85),
      end,.56+.043*Math.sin(i),.088,overHob ? 1.79 : 1.57);
    const low = lower[(j+2)%8]+.048*Math.sin(i*9.1);
    toss('lower',v(low,(high ? .58 : .32)+.085*Math.cos(i*5),-1.35),
      v(low+.55*Math.sin(i),1.16,-.36),end+.13,.405,.086+.012*Math.sin(i*5),.13);
  }

  // The basin floor sits 20 cm below the worktop. Leave the drain and the
  // tap clear. The eggs headed for the grooves land at the height of the steel.
  const basin = [[1.85,-.2],[2.08,-.59],[1.95,-.31],[1.86,-.52],[2.06,-.23],
    [1.91,-.635],[1.85,-.37],[2.077,-.355],[2.04,-.649],[1.94,-.425]];
  const drainboard = [[1.85,-.85],[2.076,-1.09],[1.919,-1.135],[2.056,-.81],
    [1.81,-1.021],[1.972,-.966],[1.928,-.826],[2.133,-.93]];
  for (let i=0; i<18; i++) {
    const inSink = i%2===0 || i===17;
    const k = Math.floor(i/2);
    const [x,z] = inSink ? basin[i===17 ? 9 : k] : drainboard[k];
    const end = 13.93+i*.078+.022*Math.sin(5*i);
    toss(inSink ? 'basin' : 'drainboard', v(x,inSink ? .706 : .905,z),
      v(1.36+.33*Math.sin(i*2),2.56,z+.14*Math.cos(i*5)),end,inSink ? .546 : .515,
      (inSink ? .061 : .07)+.008*Math.sin(3.67*i));
  }

  // A burst across the exposed quartz, cookbook, cutting board and plate,
  // followed by a final volley across the four island doors.
  const top = [
    [-1.045,.939,.39], [.485,.9,.425], [-.3,.9,.598], [.095,.9,.114],
    [-.585,.938,.236], [.308,.9,.304], [-.825,.945,.43], [-.14,.938,.38],
    [.445,.9,.047], [-.55,.9,.59], [.084,.9,.375], [-.383,.94,.291],
    [-1.035,.939,.5], [.443,.9,.589], [-.149,.938,.164], [.214,.9,.032],
    [-.588,.938,.411], [-.018,.9,.577],
  ];
  for (const [i,coords] of top.entries()) {
    const target = v(...coords);
    toss('worktop',target,v(target.x+.45*Math.sin(i*5),2.57,target.z+.34*Math.cos(i*4)),
      16.02+i*.064,.526,.065+.008*Math.cos(i));
  }
  const doors = [
    [-.872,.627],[-.171,.362],[.369,.565],[-.583,.44],[-1.035,.408],[-.038,.635],
    [.21,.302],[-.446,.575],[-.892,.337],[-.146,.561],[-.477,.239],[.439,.357],
  ];
  for (const [i,[x,y]] of doors.entries()) {
    toss('island',v(x,y,.682),v(x+.45*Math.sin(i),.66,2.03),
      17.04+i*.09+.022*Math.sin(i*5),.32,.08+.014*Math.cos(i*1.52),.135);
  }
  return shots;
}

export function choreography() {
  return Array.from({ length: 80 }, (_, i) => {
    const [x, y, z, size, wall] = destination(i);
    // The first eight eggs are on the plate. Empty each flat from the top
    // down before sliding it off, so no egg has to fly through a full tray.
    const layer = Math.floor((i - 8) / 24);
    const slot = (i - 8) % 24;
    let start = i === 0 ? .34 : 1.56 + (i - 1) * .125;
    if (i >= 8) start = [2.55, 4.65, 6.32][layer] + slot * [.067, .047, .031][layer];
    let flight = i === 0 ? .95 : .68 + .075 * Math.sin(i * 3.76);
    if (wall) flight -= .11;
    if (y < .1) flight = .91;
    const index = i === 0 ? 7 : i < 8 ? i - 1 : 56 - layer * 24 + (slot * 7) % 24;
    return { index, start, end: start + flight, target: v(x, y, z), size, wall };
  }).concat(extraEggs());
}

function collect(room) {
  const eggs = [], trays = [[], [], []], focus = [];
  room.traverse(mesh => {
    if (!mesh.isMesh) return;
    const name = mesh.userData.name ?? mesh.name;
    const [base, suffix] = name.split('.');
    if (base === 'Egg') eggs[Number(suffix || 0)] = mesh;
    else if (/^(Carton (cup|peak|lip)|Tray label|FARM FRESH +\/ +24)$/.test(base)) {
      trays[Math.round((mesh.position.y - .916) / .067)].push(mesh);
    } else if (base === 'Plate' || base === 'Glazed rim') focus.push(mesh);
  });
  if (eggs.filter(Boolean).length !== 80 || trays.some(t => t.length !== 45)) {
    throw new Error('Build the Basic kitchen GLB with all 80 individual eggs and three trays.');
  }
  return { eggs, trays, focus: focus.concat(eggs, ...trays) };
}

// A wavy, shallow dome gives the white a thin edge and a rounded centre.
function whiteGeometry() {
  const g = new THREE.SphereGeometry(1, 48, 8, 0, tau, 0, Math.PI / 2);
  const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), z = p.getZ(i), a = Math.atan2(x, z);
    const k = 1 + (.125 * Math.cos(5 * a) + .086 * Math.sin(8 * a) + .07 * Math.cos(11 * a)) * (x*x+z*z);
    p.setXYZ(i, x * k, p.getY(i), z * k);
  }
  g.computeVertexNormals();
  return g;
}

export function createEggSequence(room, parts = collect(room)) {
  const { eggs, trays, focus } = parts;
  const root = new THREE.Group();
  root.name = 'Egg storm';
  room.add(root);
  const chaos = createKitchenChaos(room);
  const shots = choreography();
  const states = [...eggs, ...trays.flat()].map(mesh => ({
    mesh, position: mesh.position.clone(), rotation: mesh.quaternion.clone(), scale: mesh.scale.clone(),
  }));
  const layers = trays.map(parts => parts.map(m => states.find(s => s.mesh === m)));
  const batches = [];
  const dummy = new THREE.Object3D();
  function batch(geometry, color, capacity) {
    const mat = new THREE.MeshStandardMaterial({ color, roughness: .32, side: THREE.DoubleSide });
    const mesh = new THREE.InstancedMesh(geometry, mat, capacity);
    mesh.frustumCulled = false;
    mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    mesh.count = 0;
    root.add(mesh);
    batches.push(mesh);
    return (point, rotation, x, y = x, z = x) => {
      dummy.position.copy(point);
      dummy.quaternion.copy(rotation);
      dummy.scale.set(x, y, z);
      dummy.updateMatrix();
      mesh.setMatrixAt(mesh.count++, dummy.matrix);
    };
  }
  const sphere = new THREE.SphereGeometry(1, 16, 10);
  const white = batch(whiteGeometry(), 0xfff6d7, shots.length);
  const yolk = batch(sphere, 0xffa000, shots.length);
  const drip = batch(sphere, 0xffb112, shots.length*2);
  const fleck = batch(new THREE.SphereGeometry(1, 7, 5), 0xffefbc, shots.length * 6);
  const drop = batch(new THREE.SphereGeometry(1, 8, 5), 0xffad00, shots.length * 6);
  const chip = batch(new THREE.OctahedronGeometry(1), 0xcf8657, shots.length * 6);
  // All extra shells share a single draw and a centred copy of the
  // original egg. Disposing the effect must leave the GLB geometry intact.
  const incoming = batch((parts.shell ?? eggs[0].geometry).clone().center(),0xeab177,shots.length-eggs.length);
  const forward = new THREE.Quaternion();
  const plane = new THREE.Quaternion(), spin = new THREE.Quaternion();
  const p = new THREE.Vector3();
  const localEggCenter = v(0,.029,0);
  const startCenters = states.slice(0,80).map(s => localEggCenter.clone().applyQuaternion(s.rotation).add(s.position));

  function fly(i, shot, t) {
    const { index, start, end, target, wall } = shot;
    const u = (t - start) / (end - start);
    if (shot.origin) {
      const scale = (1.69+.22*Math.sin(i*11))*ease(u,0,.12);
      p.lerpVectors(shot.origin,target,u);
      p.y += 4.905*(end-start)**2*u*(1-u);
      p.addScaledVector(wall ? front : up,.026*scale*u);
      spin.setFromAxisAngle(front,i*2.4+u*tau*1.31);
      incoming(p,spin,scale);
      return;
    }
    const { mesh, rotation } = states[index];
    // A short vertical lift clears the cardboard dividers. Then follow a
    // constant-gravity arc, with a little extra hang time on the opener.
    p.copy(startCenters[index]).lerp(target, u * ease(u, 0, .19));
    p.y += 4.9 * (end - start) ** 2 * u * (1-u);
    const scale = 1 + (i ? .82 : .48) * ease(u, .09, .35);
    p.addScaledVector(wall ? front : up, .026 * scale * u);
    mesh.quaternion.copy(rotation);
    mesh.rotateZ(u * (i%2 ? -1 : 1) * tau * 1.6);
    mesh.rotateX(u * 5);
    mesh.scale.setScalar(scale);
    mesh.position.copy(p).sub(dummy.position.copy(localEggCenter).multiplyScalar(scale).applyQuaternion(mesh.quaternion));
  }

  function hit(i, shot, age, fade) {
    const { target, size, wall } = shot;
    const normal = wall ? front : up;
    const r = size * (ease(age, 0, .10) * 1.16 - .16 * ease(age, .10, .25)) * fade;
    if (r <= 0) return;
    const offset = .001 + i * .000026;
    const at = (x, y, z) => wall
      ? p.set(target.x + x, target.y + z, target.z + offset + y)
      : p.set(target.x + x, target.y + offset + y, target.z + z);
    plane.setFromUnitVectors(up, normal).multiply(spin.setFromAxisAngle(up, i * 2.4));
    white(at(0, 0, 0), plane, r, r * .076, r * .87);
    const edge = shot.edge ?? (target.z < -1.8 ? .91 : target.z < -1.6
      ? (target.x > .14 && target.x < 1.02 ? 1.79 : 1.57)
      : target.z < -1.3 ? .97 : .75);
    const run = wall ? Math.min(target.y - edge, .24 + .16 * Math.sin(i)) * ease(age, .12, 1.55) * fade : 0;
    if (wall && run > 0) {
      drip(at(0,.003,-run/2), forward, r*.105, run/2, r*.056);
      drip(at(0,.003,-run), forward, r*.123,r*.16,r*.092);
    }
    const wobble = Math.sin(32*age) * Math.exp(-age * 6) * .2;
    const ball = r * .416;
    yolk(at(0, ball*.19, -run*.18), plane, ball, ball * (.59 + wobble), ball);
    for (let j = 0; j < 6; j++) {
      const a = i*2.4 + j*2.399;
      const reach = r * (1.02 + .49 * Math.sin(a*7)**2);
      const x = reach * Math.cos(a), z = reach * Math.sin(a);
      const dot = r * (.055 + .093 * Math.sin(4*a)**2);
      at(x,0,z);
      fleck(p, forward, dot);
      const life = age / (.4 * (.8 + .2*Math.sin(a)));
      if (life >= 1) continue;
      const f = (1 - life*life) * r;
      const lift = 4 * life * (1-life);
      const distance = life * 2.42;
      drop(at(x*distance, r*lift*2.55, z*distance), forward, f*.112, f*.15, f*.112);
      spin.setFromAxisAngle(front, a+life*8);
      chip(at(z*distance, r*lift*2.06, x*distance), spin, f*.153, f*.093, f*.063);
    }
  }

  function restore() {
    for (const { mesh, position, rotation, scale } of states) {
      mesh.visible = true;
      mesh.position.copy(position);
      mesh.quaternion.copy(rotation);
      mesh.scale.copy(scale);
    }
    root.visible = false;
  }
  restore();
  return {
    focus, shots,
    draw(seconds) {
      restore();
      if (seconds <= 0 || seconds >= duration) return chaos.draw(0);
      root.visible = true;
      const fade = 1 - ease(seconds, 18.23, 19.02);
      chaos.draw(seconds, fade);
      for (const mesh of batches) mesh.count = 0;
      for (const [i, shot] of shots.entries()) {
        if (seconds < shot.start) continue;
        if (seconds < shot.end) fly(i, shot, seconds);
        else {
          if (!shot.origin) {
            const mesh = eggs[shot.index];
            mesh.visible = seconds > 18.83;
            mesh.scale.setScalar(ease(seconds,18.83,19.48));
          }
          hit(i, shot, seconds-shot.end, fade);
        }
      }
      for (let i=0; i<3; i++) {
        const age = seconds - [4.19,5.90,7.23][i];
        if (age < 0) continue;
        const slide = ease(age, 0, .38);
        const fall = Math.min(1, Math.max(0, (age-.23)/.423) ** 2);
        for (const { mesh, position } of layers[2-i]) {
          if (seconds > 18.82) {
            mesh.scale.setScalar(ease(seconds,18.82,19.18));
            continue;
          }
          mesh.position.set(position.x + .75 * slide,
            position.y + .088 * Math.sin(slide * Math.PI) - (.9 + (2-i)*.067)*fall,
            position.z + (i-1)*.32*slide);
          mesh.scale.setScalar(fade);
        }
      }
      for (const mesh of batches) mesh.instanceMatrix.needsUpdate = true;
    },
    reset() { restore(); chaos.draw(0); },
    dispose() {
      restore();
      root.removeFromParent();
      chaos.dispose();
      for (const mesh of batches) {
        mesh.dispose();
        mesh.material.dispose();
      }
      for (const geometry of new Set(batches.map(m => m.geometry))) geometry.dispose();
    },
  };
}
