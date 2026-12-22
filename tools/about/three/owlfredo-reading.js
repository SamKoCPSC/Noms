import * as THREE from 'three';
import {createMascot,mascotReactions,withMascotFootprint} from './village-mascot.js';
import {attachStation} from './mascot-station.js';

const desktop = .626, pageWidth = .369;

// Grass between the library window boxes and the curved path.
export const readingNook=new THREE.Vector3(-39,.199,8.34);
const deskYaw=-.34;
export const readingDurations=Object.freeze({
  wave:3.55, page:3.65, notes:4.45, tea:4.65, doze:5.2, gust:3.75,
  idea:3.85, butterfly:5.6, glasses:3.4, flutter:3.65
});
const {smoothstep,clamp}=THREE.MathUtils;
const {PI,sin,cos}=Math;
const range=(t,a,b,c,d)=>smoothstep(t,a,b)-smoothstep(t,c,d);
const arc=u=>4*u*(1-u);

export function withDeskCollision(map) {
  return withMascotFootprint(map,readingNook,deskYaw,1.03,-.51,1.18);
}

// Use both expressions from the original winking portrait on either eye.
function eyes(head) {
  const open=new THREE.Group(),wink=head.getObjectByName('Winking_eye');
  head.add(open);
  open.position.copy(head.getObjectByName('Open_eye').position);
  open.attach(head.getObjectByName('Open_eye'));
  open.attach(head.getObjectByName('Open_eye_•_glint'));
  const other=open.clone(),closed=wink.clone();
  for (const eye of [other,closed]) {
    eye.position.x*=-1;
    eye.scale.x*=-1;
    head.add(eye);
  }
  return (blink,happy,winking,focus,wide)=>{
    open.visible=!happy;
    other.visible=!happy && !winking;
    closed.visible=happy;
    wink.visible=!other.visible;
    open.scale.y=other.scale.y=1-.96*blink+.23*wide;
    open.position.x=-.389+.143*focus;
    other.position.x=-open.position.x;
    open.position.y=other.position.y=.182-.085*focus;
    open.position.z=other.position.z=.69+.038*focus;
  };
}

// Resolve the wing tip in the shoulder's frame, even during a hop or a turn.
function wingControl(group,joint,axis) {
  const base=joint.position.clone(),direction=new THREE.Vector3();
  const length=axis.length();
  axis.normalize();
  return point=>{
    group.localToWorld(direction.copy(point));
    joint.parent.worldToLocal(direction).sub(base);
    const distance=direction.length();
    const scale=clamp(distance/length,.92,1.13);
    direction.normalize();
    joint.position.copy(base).addScaledVector(direction,clamp(distance-length*scale,0,.164));
    joint.scale.setScalar(scale);
    joint.quaternion.setFromUnitVectors(axis,direction);
  };
}

export function makeReadingScene(model) {
  const group=new THREE.Group();
  const prop = attachStation(model,group);
  group.name='Owlfredo at the village library';
  group.position.copy(readingNook);
  group.rotation.y=deskYaw;
  const node=name=>model.getObjectByName(name);
  const body=node('Owlfredo'),head=node('Head_•_rotate_here'),hat=node('Chef_hat_•_tilt');
  const hatTilt=hat.rotation.z;
  const face=eyes(head);
  const left=wingControl(group,node('Wing_•_waving_shoulder'),new THREE.Vector3(-.82,.273,.104));
  const right=wingControl(group,node('Wing_•_far_shoulder'),new THREE.Vector3(.683,-.138,.12));
  const feet=[-1,1].map(i=>node('Soft_forked_talons_'+i));
  for (const foot of feet) model.attach(foot);
  const seat=feet[0].position.clone();
  node('Whisk_•_held_in_wing').visible=false;
  model.traverse(p=>{if(p.isMesh) p.material.toneMapped=false;});
  model.scale.setScalar(.612);
  group.add(model);
  const page = prop('Turning page'), edge = prop('Page edge');
  const mug = prop('Tea cup'), pencil = prop('Recipe pencil'), notes = prop('Pencil marks');
  const glasses = prop('Round spectacles'), idea = prop('Bright idea');
  const butterfly = prop('Blue butterfly'), wings = [prop('Wing 0'),prop('Wing 1')];
  head.add(glasses);
  const shadow=new THREE.Mesh(new THREE.CircleGeometry(1,32),
    new THREE.MeshBasicMaterial({color:0x32251d,transparent:true,opacity:.3,depthWrite:false}));
  shadow.rotation.x=-Math.PI/2;
  shadow.scale.set(1.18,.91,1);
  shadow.position.set(0,.006,.458);
  group.add(shadow);
  const l=new THREE.Vector3(),r=new THREE.Vector3(),point=new THREE.Vector3();
  const lip=new THREE.Vector3(),perch=new THREE.Vector3();
  function local(node,target,x,y,z) {
    return group.worldToLocal(node.localToWorld(target.set(x,y,z)));
  }
  function pose(time,action,t=0,visitorYaw=0) {
    const beat=(name,...times)=>action===name ? range(t,...times) : 0;
    const breathe=sin(time*2.78);
    const turn=beat('wave',.11,.92,2.56,3.48);
    const wave=beat('wave',.72,1.1,2.35,2.77);
    const pivot=arc(turn);
    const read=beat('page',0,.72,2.75,3.57);
    const flip=action==='page' ? smoothstep(t,.8,2.21) : 0;
    const wind=beat('gust',.12,.94,2.39,3.64);
    const riffle=action==='gust' ? 5*smoothstep(t,.41,2.83)%1 : 0;
    const write=beat('notes',.57,1.38,3.43,4.04);
    const stroke=beat('notes',1.36,1.52,3.16,3.42);
    const line=smoothstep(t,1.49,3.22);
    const sip=beat('tea',.62,1.63,3.1,4.07);
    const tip=beat('tea',1.68,2.2,2.73,3.12);
    const sleepy=beat('doze',0,2.3,3.26,3.59);
    const nod=sleepy*(.68+.32*sin(5*t));
    const startle=beat('doze',3.26,3.57,3.81,4.43);
    const squint=beat('glasses',.05,.79,1.36,1.98);
    const push=beat('glasses',1.12,1.69,1.88,2.57);
    const think=beat('idea',0,.73,1.3,1.78);
    const aha=beat('idea',1.34,1.85,2.75,3.78);
    const visit=beat('butterfly',.12,.53,4.9,5.46);
    const land=beat('butterfly',1.28,2.34,3.53,4.16);
    const track=visit*(1-land);
    const flutter=beat('flutter',.26,.74,2.63,3.42);
    const jump=(name,start,duration)=>action===name ? arc(clamp((t-start)/duration,0,1)) : 0;
    const hop=jump('flutter',.52,.75)+jump('flutter',1.42,1.13)+jump('idea',1.53,.56)+jump('doze',3.35,.45);
    const delight=Math.max(flutter,aha,beat('tea',2.11,2.43,2.95,3.38),
      beat('butterfly',3.62,3.84,4.12,4.42),beat('notes',3.76,4.04,4.14,4.45));

    model.position.set(.06*write-.069*sip,.003+.203*hop+.044*pivot,
      -.196*turn-.094*pivot-.077*wind);
    model.rotation.y=.81*visitorYaw*turn;
    body.position.y=.014*breathe-.115*nod-.092*think-.081*beat('flutter',0,.38,.4,.63);
    body.rotation.set(.072*write-.078*read-.098*wind+.105*nod-.091*startle,
      -.075*sip-.131*write,.061*turn+.056*think+.048*flutter*sin(8*t),'YXZ');
    for (const [i,foot] of feet.entries()) {
      const step=(2*i-1)*pivot*sin(3*PI*turn);
      foot.position.y=seat.y+.123*Math.max(0,step);
      foot.position.z=seat.z+.114*step+.089*hop;
    }
    const look=action==='wave' ? visitorYaw*range(t,0,.76,2.45,3.31) : 0;
    head.rotation.set(.213+.022*breathe-.274*turn-.16*read+.055*write-.194*sip-.144*tip
      +.48*nod-.464*startle+.201*squint-.349*aha-.305*flutter-.279*wind-.3*visit+.219*land,
      look-model.rotation.y+.036*(1-turn)*sin(time*1.81)+read*(.46*flip-.23)+.236*write-.089*sip
      +.54*track*sin(2*t-2.6)-.32*think+.12*wind*sin(12*t),
      -.052-.136*turn+.035*stroke*sin(22*t)+.212*think-.128*squint+.115*visit+.188*nod+.107*wind*sin(16*t),'YXZ');
    hat.rotation.z=hatTilt+.132*wind*sin(15*t)+.122*hop+.078*wave*sin(12*t);
    face(Math.max(range(time%4.18,3.77,3.88,3.91,4.03),sleepy,.58*squint),
      delight>.72 || sleepy>.78,wave>.63,land,Math.max(startle,wind,land));
    glasses.position.set(0,.179-.139*squint-.079*nod,.776+.017*squint);
    glasses.rotation.z=.056*wind*sin(16*t)-.074*squint;

    // Default poses, greetings and flapping stay relative to the owl.
    const flap=flutter*sin(16*t);
    l.set(-.819-.107*wave+.156*wave*sin(14*t),.662+.596*wave+.135*wave*cos(14*t)
      +.281*wind+.353*startle+.28*flutter+.286*flap+.394*aha,.128+.036*breathe);
    r.set(.788,.674+.256*wind+.364*startle+.254*flutter+.262*flap+.405*aha,.153-.016*breathe);
    for (const p of [l,r]) p.applyQuaternion(model.quaternion).add(model.position);

    // Once the leaf passes vertical it falls the rest of the way by itself.
    const u=flip || riffle;
    page.rotation.z=u<1 ? -PI*u : 0;
    edge.rotation.z=.42*arc(u);
    l.lerp(local(edge,point,-pageWidth/2,0,-.206),beat('page',0,.8,1.29,1.79));
    if (wind) {
      l.lerp(point.set(-.362,.761,.476),wind);
      r.lerp(point.set(.379,.786,.478),wind);
    }

    // The pencil pivots at the graphite tip, which follows the note in book space.
    pencil.position.set(.546,desktop+.019,.483);
    pencil.position.lerp(local(page.parent,point,.12+.144*line,.044,-.209+.015*stroke*sin(30*t)),write);
    pencil.position.y+=.154*arc(write);
    pencil.position.z+=.071*arc(write);
    pencil.rotation.set(.345*write,0,-.074-.628*write+.073*stroke*sin(19*t));
    r.lerp(local(pencil,point,0,.232,0),beat('notes',0,.57,4.04,4.45));
    notes.visible=action==='notes' && t>=1.49 && t<4.23;
    for (const [i,mark] of notes.children.entries()) mark.visible=i<=3*line;

    // Anchor the rim and the butterfly to the tilted head, including breathing.
    local(head,lip,0,-.226,.774);
    mug.rotation.x=-.55*tip;
    mug.position.set(-.64,desktop+.132,.587);
    lip.sub(point.set(0,.109,-.123).applyQuaternion(mug.quaternion));
    mug.position.lerp(lip,sip);
    mug.position.y+=.076*arc(sip);
    l.lerp(local(mug,point,-.166,0,0),beat('tea',0,.62,4.07,4.65));
    r.lerp(local(glasses,point,.669,0,0),push);

    butterfly.visible=visit>0;
    butterfly.scale.setScalar(visit);
    local(head,perch,0,-.065,.814);
    butterfly.position.set(1.07*sin(2*t-2.6),1.77+.276*cos(4*t),.908+.242*sin(3*t)).lerp(perch,land);
    butterfly.rotation.y=.52*cos(2*t-2.6)*track;
    for (const [i,wing] of wings.entries())
      wing.rotation.z=(2*i-1)*(.5+.57*sin(26*t)*(1-land)+.27*land*sin(6*t));
    idea.visible=aha>0;
    idea.scale.setScalar(aha+.219*arc(aha));
    idea.position.set(.826,1.782+.335*aha+.049*sin(6*t),.125);
    idea.rotation.z=-.2+.081*sin(8*t);
    left(l);
    right(r);
  }
  pose(0);
  return {group,pose};
}

export function createReading(model,camera,controls,signal,clock,collision,random) {
  return createMascot({
    name:'Owlfredo',
    ...makeReadingScene(model),model,height:1.21,reactions:mascotReactions(readingDurations,random)
  },camera,controls,signal,clock,collision);
}
