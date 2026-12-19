import * as THREE from 'three';
import {createMascot, mascotReactions} from './village-mascot.js';

// On the gravel shelf immediately downstream of Bluebell footbridge.
// Local +Z points out over the pool. All prop measurements are in metres.
export const bank = new THREE.Vector3(60.44, .924, -29.08);
const water = -.074;
export const durations = Object.freeze({
  wave:3, catch:3.4, quiet:2.45, plunge:6.9, boot:3.9,
  sneeze:2.8, dance:3.1, whistle:3.45, butterfly:4.6, kiss:2.65
});
const {smoothstep, clamp, lerp} = THREE.MathUtils;
const arc = t => 4*t*(1-t);
const range = (t, a,b,c,d) => smoothstep(t,a,b)-smoothstep(t,c,d);
const forward = new THREE.Vector3(0,0,1);

function mesh(parent, geometry, color) {
  const part = new THREE.Mesh(geometry, new THREE.MeshStandardMaterial({color, roughness:.68}));
  parent.add(part);
  return part;
}

function oval(parent, color, x,y,z, rx,ry,rz) {
  const part = mesh(parent, new THREE.SphereGeometry(1,16,10), color);
  part.position.set(x,y,z);
  part.scale.set(rx,ry,rz);
  return part;
}

function makeFish(parent, color) {
  const fish = new THREE.Group();
  parent.add(fish);
  oval(fish,color,0,0,0,.27,.15,.11);
  oval(fish,0xffe7ad,0,-.061,0,.229,.093,.098);
  for (const sign of [-1,1]) {
    oval(fish,color,-.29,.053*sign,0,.127,.054,.034).rotation.z = -sign*.55;
    oval(fish,0xffa039,-.04,-.02,.104*sign,.09,.043,.016).rotation.z = .45;
    oval(fish,0xfff6dd,.154,.042,.087*sign,.05,.05,.026);
    oval(fish,0x272033,.168,.044,.11*sign,.026,.029,.014);
  }
  return fish;
}

function makeTackle(group) {
  const rod = new THREE.Group();
  group.add(rod);
  // The cork grip is the pivot. Ferrules and reel follow the bamboo shaft.
  for (const [start,end,r1,r2,color] of [
    [-.23,.15,.037,.032,0x874229], [.15,1.38,.022,.009,0xe6953e],
    [-.24,-.2,.041,.041,0x343343], [.13,.17,.036,.036,0xffc769],
    [.66,.70,.023,.023,0x49283b], [1.34,1.39,.016,.016,0x49283b]
  ]) {
    const piece = mesh(rod,new THREE.CylinderGeometry(r2,r1,end-start,12),color);
    piece.rotation.x = Math.PI/2;
    piece.position.z = (start+end)/2;
  }
  oval(rod,0x35354d,0,-.066,.045,.042,.075,.075);
  oval(rod,0xf2ac45,.035,-.066,.045,.018,.056,.056);
  const line = mesh(group,new THREE.CylinderGeometry(.004,.004,1,6),0xeee8c8);
  const float = new THREE.Group();
  group.add(float);
  oval(float,0xe9442d,0,.024,0,.055,.061,.055);
  oval(float,0xfff5cb,0,-.014,0,.054,.047,.054);
  oval(float,0x513936,0,.086,0,.01,.046,.01);
  // The rod stays aimed at the float while Penguini turns away from the river.
  const rest = new THREE.Vector3(-.40,.61,.27);
  const post = mesh(group,new THREE.CylinderGeometry(.023,.029,.68,8),0x925436);
  post.position.set(-.42,.30,.5);
  for (const side of [-1,1]) {
    const fork = mesh(group,new THREE.CylinderGeometry(.014,.018,.155,8),0x55403a);
    fork.position.set(-.42+side*.045,.685,.5);
    fork.rotation.z = -side*.68;
  }
  const tip = new THREE.Vector3(), delta = new THREE.Vector3();
  const up = new THREE.Vector3(0,1,0);
  function aim(grip, pitch, parked) {
    rod.position.lerpVectors(grip,rest,parked);
    delta.subVectors(float.position,rod.position);
    const yaw = Math.atan2(delta.x,Math.max(.25,delta.z));
    rod.rotation.set(-lerp(pitch,.32,parked),yaw,0,'YXZ');
    tip.copy(forward).applyQuaternion(rod.quaternion).multiplyScalar(1.39).add(rod.position);
    delta.subVectors(float.position,tip);
    line.position.lerpVectors(tip,float.position,.5);
    line.scale.y = delta.length();
    line.quaternion.setFromUnitVectors(up,delta.normalize());
  }
  return {rod, line, float, aim};
}

// Keep flight paths in riverbank coordinates, independent of head movement.
// Only the butterfly's landing point is attached to the beak.
function makeReactionProps(group,head) {
  const boot = new THREE.Group();
  group.add(boot);
  mesh(boot,new THREE.CylinderGeometry(.098,.083,.25,18),0xd68b28).position.y = -.16;
  mesh(boot,new THREE.CylinderGeometry(.11,.11,.045,18),0x386166).position.y = -.05;
  oval(boot,0xf5ae32,0,-.27,.078,.101,.09,.186);
  oval(boot,0x384651,0,-.326,.078,.109,.038,.199);

  const butterfly = new THREE.Group();
  group.add(butterfly);
  const beak = new THREE.Vector3();
  butterfly.rotation.x = -.77;
  oval(butterfly,0x422336,0,0,0,.035,.039,.146);
  const wings = [-1,1].map(sign => {
    const wing = new THREE.Group();
    butterfly.add(wing);
    oval(wing,0x9b56db,sign*.13,0,-.062,.167,.026,.144);
    oval(wing,0xe681dc,sign*.1,0,.095,.108,.02,.091);
    oval(wing,0xffd166,sign*.19,.023,-.08,.047,.012,.05);
    return wing;
  });

  const notes = [0xffb22c,0x38d5c2,0xf35b76].map(color => {
    const note = new THREE.Group();
    group.add(note);
    oval(note,color,0,0,0,.116,.083,.05).rotation.z = .32;
    mesh(note,new THREE.CylinderGeometry(.022,.022,.33,8),color).position.set(.09,.17,0);
    oval(note,color,.155,.296,0,.104,.044,.035).rotation.z = -.58;
    return note;
  });
  const shape = new THREE.Shape();
  shape.moveTo(0,-.29);
  shape.bezierCurveTo(-.59,.12,-.17,.44,0,.15);
  shape.bezierCurveTo(.17,.44,.59,.12,0,-.29);
  const heart = mesh(group,new THREE.ExtrudeGeometry(shape,{
    depth:.07, bevelSize:.039, bevelThickness:.03, bevelSegments:3
  }),0xff4269);

  return {
    butterfly,
    update(action,t,float,reel,shake) {
      boot.visible = reel>.03;
      if (boot.visible) {
        boot.position.copy(float.position);
        boot.rotation.x = .2*Math.sin(7*t)+.48*shake;
        boot.rotation.z = .11*Math.cos(6*t);
      }
      butterfly.visible = action==='butterfly' && t>0 && t<durations.butterfly;
      if (butterfly.visible) {
        const approach = 1-smoothstep(t,0,1.58), departure = smoothstep(t,3,4.6);
        const flying = approach+departure;
        butterfly.position.set(.88*approach-.95*departure,
          .97+flying*(.49+.10*Math.sin(6*t)),.36+flying*(.68+.11*Math.cos(5*t)));
        butterfly.scale.setScalar(.45*range(t,0,.39,4.12,4.6));
        const flap = .58+.39*Math.sin(14*t+18*departure);
        wings[0].rotation.z = -flap;
        wings[1].rotation.z = flap;
      }
      notes.forEach((note,i) => {
        const p = (t-.35-i*.66)/1.52;
        note.visible = action==='whistle' && p>0 && p<1;
        if (!note.visible) return;
        note.position.set((i-1)*.56*p,1+.88*p+.04*Math.sin(9*p),.38+.85*p);
        note.rotation.set(0,.96*Math.sin(5*p+i),.27*Math.sin(7*p));
        note.scale.setScalar(.49*range(p,0,.19,.71,1));
      });
      heart.visible = action==='kiss' && t>.83 && t<2.55;
      if (heart.visible) {
        const p = (t-.83)/1.72;
        heart.position.set(.38*p+.04*Math.sin(6*p),.92+.92*p,.38+1.17*p);
        heart.rotation.y = .76*Math.sin(6*p);
        heart.scale.setScalar(range(p,0,.29,.78,1)*(.46+.06*Math.sin(16*p)));
      }
    },
    landOnBeak(amount) {
      if (!amount) return;
      beak.set(0,.035,.85);
      group.worldToLocal(head.localToWorld(beak));
      butterfly.position.lerp(beak,amount);
    }
  };
}

function makeWater(group) {
  const drops = new THREE.InstancedMesh(new THREE.SphereGeometry(1,8,6),
    new THREE.MeshBasicMaterial({color:0x9debe6}),22);
  group.add(drops);
  const transform = new THREE.Object3D();
  const rings = [0,1,2].map(() => {
    const ring = mesh(group,new THREE.RingGeometry(.95,1,48),0xc2fffa);
    ring.rotation.x = -Math.PI/2;
    ring.material.transparent = true;
    ring.material.depthWrite = false;
    return ring;
  });
  return (time, float, splash) => {
    const burst = splash >= 0 && splash < 1.05;
    const swimming = !float.visible;
    drops.visible = burst;
    if (burst) {
      for (let i=0;i<drops.count;i++) {
        const p = Math.min(1,splash/(.64+.06*(i%7)));
        const r = .19+p*(.52+.12*(i%4)), angle = i*2.4;
        transform.position.set(r*Math.sin(angle),water+arc(p)*(.36+.19*(i%5)),2.1+r*Math.cos(angle));
        transform.scale.set(.039,.088,.039).multiplyScalar(1-p*p);
        transform.rotation.z = Math.sin(angle)*(.5-p);
        transform.updateMatrix();
        drops.setMatrixAt(i,transform.matrix);
      }
      drops.instanceMatrix.needsUpdate = true;
    }
    rings.forEach((ring,i) => {
      const p = burst ? clamp(splash-i*.09,0,1) : (time*.68+i/3)%1;
      ring.visible = burst || swimming || float.position.y < water+.075;
      ring.position.set(swimming ? 0 : float.position.x,water+.018,swimming ? 2.1 : float.position.z);
      ring.scale.setScalar(burst ? .2+p : swimming ? .25+.42*p : .055+.37*p);
      ring.material.opacity = (1-p)*(burst ? .95 : .58);
    });
  };
}

// Rotate in torso space, then restore each bone's authored bind orientation.
// The shoulder follows at half amplitude to keep the welded sleeve smooth.
export function flipper(model, side) {
  const wing = model.getObjectByName('Flipper'+side);
  const shoulder = model.getObjectByName('Shoulder'+side);
  const rest = wing.quaternion.clone(), neutral = new THREE.Quaternion();
  const turn = new THREE.Quaternion(), angles = new THREE.Euler();
  const restZ = wing.position.z;
  return (yaw,lift,reach=0) => {
    wing.position.z = restZ+reach;
    shoulder.position.z = restZ+reach*.5;
    turn.setFromEuler(angles.set(0,yaw,lift,'YXZ'));
    wing.quaternion.copy(turn).multiply(rest);
    shoulder.quaternion.slerpQuaternions(neutral,turn,.5).multiply(rest);
    return turn;
  };
}

export function makeFishingScene(model) {
  const group = new THREE.Group();
  group.name = 'Penguini at Bluebell';
  group.position.copy(bank);
  group.rotation.y = 1.67;
  group.add(model);
  model.traverse(part => { if (part.isMesh) part.material.toneMapped = false; });
  const head = model.getObjectByName('Head_•_rotate_here');
  const expression = name => model.getObjectByName('Expression_•_'+name);
  const jaw = expression('lower_beak_hinge'), mouth = expression('open_smile');
  const eyes = ['L','R'].map(side => [expression('open_eye_'+side),expression('happy_eye_'+side)]);
  const left = flipper(model,'L'), right = flipper(model,'R');
  const grip = new THREE.Vector3(), origin = new THREE.Vector3(-.66,1.62,-.025);
  const shadow = oval(group,0x57422f,0,.005,0,.48,.019,.32);
  shadow.material.transparent = true;
  const {rod,line,float,aim} = makeTackle(group);
  const tiny = makeFish(group,0xf7802b), giant = makeFish(group,0x1aa19f);
  const waves = makeWater(group);
  const props = makeReactionProps(group,head);
  const hat = model.getObjectByName('Chef_hat_•_tilt');
  const hatY = hat.position.y, hatTilt = hat.rotation.z;
  const pad = new THREE.Group();
  head.add(pad);
  pad.position.set(-.26,1.76,.02);
  pad.rotation.set(.3,0,.1);
  mesh(pad,new THREE.CylinderGeometry(.68,.66,.095,24,0,5.85),0x649747);
  for (let i=0;i<5;i++) {
    const a = i*2*Math.PI/5;
    oval(pad,0xff93a7,.14*Math.sin(a),.1,.14*Math.cos(a),.11,.09,.16).rotation.y = a;
  }
  oval(pad,0xffca57,0,.17,0,.1,.08,.1);

  function pose(time, action, elapsed=0, visitorYaw=0) {
    const greeting = action==='wave' ? elapsed : -1;
    const parked = range(greeting,0,.24,2.76,3);
    const pivot = range(greeting,.26,.91,2.09,2.74);
    const wave = range(greeting,.68,1.05,1.99,2.33);
    // Only a greeting uses the visitor's bearing. Lead the pivot with the head.
    const bearing = action==='wave' ? visitorYaw : 0;
    const step = arc(pivot)*smoothstep(Math.abs(bearing),.15,1.45);
    const show = action==='catch' ? range(elapsed,.3,1.08,2.48,3.35) : 0;
    const hush = action==='quiet' ? range(elapsed,.1,.67,1.85,2.4) : 0;
    const t = action==='plunge' ? elapsed : -1;
    const boot = action==='boot' ? range(elapsed,.22,1.22,2.88,3.77) : 0;
    const reel = show+boot;
    const shake = boot*Math.sin(14*elapsed)*range(elapsed,1.6,1.86,2.4,2.75);
    const dance = action==='dance' ? range(elapsed,0,.37,2.55,3.04) : 0;
    const beat = dance*Math.sin(elapsed*8);
    const bounce = Math.max(0,beat);
    const whistle = action==='whistle' ? range(elapsed,.12,.53,2.47,3.2) : 0;
    const tune = whistle*Math.sin(elapsed*10);
    const butterfly = action==='butterfly' ? range(elapsed,0,.5,4,4.6) : 0;
    const perched = butterfly*range(elapsed,1.08,1.58,3,3.5);
    const kiss = action==='kiss' ? range(elapsed,.06,.67,1.33,2.32) : 0;
    const release = kiss*smoothstep(elapsed,.76,1.2);
    const inhale = action==='sneeze' ? range(elapsed,.1,.97,1.11,1.34) : 0;
    const sneeze = action==='sneeze' ? range(elapsed,1.08,1.31,1.39,1.86) : 0;
    const pop = action==='sneeze' ? arc(clamp((elapsed-1.23)/.85,0,1)) : 0;
    hat.position.y = hatY+pop*1.02;
    hat.rotation.z = hatTilt-.49*pop+.12*beat;

    const brace = range(t,.18,.77,1.05,1.32);
    const dive = clamp((t-1.04)/.78,0,1), hop = clamp((t-4.55)/.97,0,1);
    const wet = range(t,1.46,1.88,4.55,5.36);
    const bob = range(t,2.17,2.77,4.55,5.36);
    const surprise = range(t,.07,.32,1.32,1.59)+bob;
    const reacting = action ? range(elapsed,0,.4,durations[action]-.5,durations[action]) : 0;
    const snooze = (1-reacting)*range(time%14,8.7,10.6,12.4,12.9);
    const nibble = (1-reacting)*Math.pow(Math.max(0,Math.sin(time*1.41)),12);
    const breath = Math.sin(time*2.3);
    const bite = range(t,0,.5,1.2,1.6);
    const cast = range(t,1.1,1.6,5.05,5.92);
    float.position.set(-.56+.045*Math.sin(time*2)+.13*reel*Math.sin(elapsed*7),
      water+.015*Math.sin(time*4)-.069*nibble+reel*(1.12+.06*Math.sin(time*6))+.1*shake-.16*bite,
      2.08+.11*Math.sin(time*1.5)-.84*reel+.7*bite+.4*cast);
    props.update(action,elapsed,float,boot,shake);

    const bodyYaw = bearing*.82*pivot;
    const greetingYaw = bearing*pivot+.28*Math.sin(bearing)*arc(pivot);
    const greetingLook = action==='wave' ? reacting : 0;
    const crouch = .11*brace+.14*range(t,4.12,4.46,4.56,4.77)+.17*range(t,5.36,5.55,5.58,5.87);
    const lift = .48*arc(dive)+.98*arc(hop)+.29*bounce+.095*step;
    const squash = crouch+.13*Math.max(0,-beat)+.17*sneeze-.055*inhale;
    const travel = dive-hop;
    model.position.set(.09*bounce*Math.sin(4*elapsed),lift-2*wet+(1.24+.045*Math.sin(time*5))*bob,2.1*travel-.32*pivot);
    model.scale.set(.4+squash*.13,.4*(1+.012*breath-squash),.4);
    model.rotation.set(-.28*brace+.77*arc(dive)-.26*arc(hop)+.24*sneeze-.12*inhale,
      bodyYaw,.065*wave+.16*beat-.08*boot+.055*tune,'YXZ');
    shadow.position.z = -.32*pivot;
    shadow.visible = travel < .2;
    shadow.material.opacity = .44*(1-clamp(lift,0,1));
    // The head's forward axis is +Z. Positive pitch looks down at the pool.
    const focus = butterfly ? props.butterfly.position : float.position;
    const tracking = reel+hush+butterfly;
    const targetYaw = Math.atan2(focus.x,focus.z);
    const targetPitch = Math.atan2(head.position.y*model.scale.y-focus.y+.16*reel,Math.hypot(focus.x,focus.z));
    const gaze = lerp(-.17*(1-reacting),targetYaw,tracking);
    const pitch = lerp(.19*(1-reacting),targetPitch,tracking);
    const nod = .48*sneeze-.31*inhale+.09*beat-.3*whistle+.05*tune-.16*release;
    head.rotation.set(pitch+.045*breath+.39*snooze-.23*greetingLook-.32*surprise+.10*nibble+nod,
      greetingYaw-bodyYaw+gaze+.11*shake,
      .13*wave-.15*show+.13*hush*Math.sin(elapsed*7)+.18*bob+.28*boot-.27*perched-.15*beat+.13*tune,'YXZ');
    props.landOnBeak(perched);
    const smile = Math.max(wave,show,dance,release);
    const blink = Math.max(snooze,sneeze,range(time%3.7,3.4,3.49,3.52,3.65));
    for (const [open,happy] of eyes) {
      open.visible = smile<.8;
      open.scale.y = 1-.94*blink;
      happy.visible = !open.visible;
      happy.scale.setScalar(1);
      happy.position.z = .615;
    }
    const gape = .61*smile+.88*surprise+.26*boot+.46*inhale+.81*sneeze+.38*whistle+.15*tune+.2*perched;
    jaw.rotation.x = .87*gape;
    mouth.visible = gape>.06;
    mouth.position.z = .725;
    mouth.scale.set(Math.sqrt(gape),gape,1);
    const toBeak = hush+kiss-release;
    right(-.3-1.94*toBeak-.21*hush-.38*wave-.48*release,
      .05+.045*breath+wave*(1.53+.35*Math.sin(elapsed*12))+1.17*toBeak-.4*hush+.83*surprise+
      .92*release+.82*dance+.53*beat+.57*sneeze+.32*whistle+.15*tune,.275*toBeak);
    const turn = left(1.02-.66*pivot,.37+.36*pivot+.055*breath-.5*reel+.24*nibble-.42*brace+.18*shake+.18*sneeze-.23*beat);
    // Follow the skinned flipper rather than keyframing a separate hand path.
    grip.set(-.74,.245,.07).applyQuaternion(turn).add(origin)
      .multiply(model.scale).applyQuaternion(model.quaternion).add(model.position);

    pad.visible = t>2.1 && t<6.54;
    pad.scale.setScalar(1-smoothstep(t,6.08,6.54));
    rod.visible = t<1.77 || t>2.45;
    line.visible = rod.visible && !cast;
    float.visible = !cast;
    aim(grip,.32+.044*breath-.15*nibble+.65*reel-.18*shake+.11*beat-.21*sneeze+.44*brace-.3*bite+.61*bob,parked);
    tiny.visible = show>.1;
    tiny.position.copy(float.position);
    tiny.position.y -= .17;
    tiny.scale.setScalar(.52);
    tiny.rotation.set(0,.34*Math.sin(time*14),1.22+.21*Math.sin(time*12));
    giant.visible = t>.83 && t<1.83;
    const leap = clamp(t-.83,0,1);
    giant.scale.setScalar(2.35);
    giant.position.set(-.36+.77*leap,water-.47+1.29*arc(leap),1.8+1.84*leap);
    giant.rotation.y = -1.18;
    giant.rotation.z = 1.2-2.4*leap;
    waves(time,float,t<4.5 ? t-1.55 : t-4.57);
  }
  return {group,pose};
}

export function fishingReactions(random) {
  return mascotReactions(durations,random);
}

export function createFishing(model,camera,controls,signal,clock,collision,random) {
  return createMascot({
    name:'Penguini',
    ...makeFishingScene(model), model, height:.85, water, reactions:fishingReactions(random)
  },camera,controls,signal,clock,collision);
}
