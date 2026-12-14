import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

// The baked rooms already have a back and one side. Each shell fills the two
// open faces. The market, campsite and garden remain open to the sky.
const designs = {
  kitchen: { wall:'#fff0d9', trim:'#76885e', roof:'#db5038', pitch:3, emblem:'whisk' },
  library: { wall:'#b44c35', trim:'#442922', roof:'#343849', brick:true },
  bedroom: { wall:'#68859e', trim:'#edbb82', roof:'#85395c', pitch:5, emblem:'round' },
  supermarket: { wall:'#acbe85', trim:'#486147', roof:'#f6b539', emblem:'basket' },
  office: { wall:'#294e91', trim:'#efbb81', roof:'#364766', pitch:2.3, emblem:'cookie' },
  'corporate-office': { wall:'#e1e1c0', trim:'#839f8e', roof:'#72988c', emblem:'cup' },
  'brick-kitchen': { wall:'#a95035', trim:'#352d2a', roof:'#323441', brick:true, pitch:3.4, emblem:'pan' },
  bakery: { wall:'#ffbdaa', trim:'#699bb4', roof:'#ffbfad', emblem:'croissant' },
  'social-kitchen': { wall:'#de724e', trim:'#727947', roof:'#c35b3c', emblem:'pot' },
};

const gold = '#ffcc68', wood = '#c88954', frame = '#3d3029';

// Merge each moving part into one coloured mesh, including the small details.
function builder(root) {
  const parts = [];
  function add(shape, color, x, y, z) {
    const geometry = shape.index ? shape.toNonIndexed() : shape;
    geometry.translate(x,y,z);
    const tint = new THREE.Color(color);
    const colors = new Float32Array(geometry.attributes.position.count * 3);
    for (let i=0; i<colors.length; i+=3) tint.toArray(colors,i);
    geometry.setAttribute('color', new THREE.BufferAttribute(colors,3));
    geometry.deleteAttribute('uv');
    parts.push(geometry);
  }
  function box(color,x,y,z,w,h,d,angle=0) {
    add(new THREE.BoxGeometry(w,h,d).rotateZ(angle),color,x,y,z);
  }
  function disc(color,x,y,z,r,depth=.12) {
    add(new THREE.CylinderGeometry(r,r,depth,32).rotateX(Math.PI/2),color,x,y,z);
  }
  function finish(name,pivot=0) {
    const geometry = mergeGeometries(parts);
    geometry.translate(0,-pivot,0);
    parts.length = 0;
    const mesh = new THREE.Mesh(geometry,new THREE.MeshLambertMaterial({vertexColors:true,toneMapped:false}));
    mesh.position.y = pivot;
    mesh.name = name;
    root.add(mesh);
    return mesh;
  }
  return {add,box,disc,finish};
}

function emblem(ctx, kind, x, y, size) {
  ctx.save();
  ctx.translate(x,y);
  ctx.scale(size,size);
  ctx.strokeStyle = gold;
  ctx.fillStyle = '#bc642d';
  ctx.lineWidth = .105;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.shadowColor = '#552c20';
  ctx.shadowBlur = 3;
  ctx.shadowOffsetY = 3;
  const line = path => ctx.stroke(new Path2D(path));
  switch (kind) {
    case 'whisk':
      line('M0 .9V.22 C-1.3 -1.3 1.3 -1.3 0 .22 M0 .22 Q-.4 -.85 0 -.85 Q.4 -.85 0 .22');
      break;
    case 'cookie':
      ctx.fillStyle = '#ffba62';
      ctx.fill(new Path2D('M-.3 -.92H.18V-.5H.5V-.23H.92V.36H.7V.65H.36V.88H-.4V.7H-.68V.4H-.9V-.4H-.65V-.7H-.3Z'));
      ctx.fillStyle = frame;
      for (const [u,v] of [[-.4,-.48],[-.6,.1],[.08,-.08],[.38,.23],[-.2,.4]]) ctx.fillRect(u,v,.2,.2);
      break;
    case 'basket':
      line('M-.9 -.25H.9L.66 .65H-.66Z M-.48 -.25L-.2 -.8 M.48 -.25L.2 -.8 M-.28 0V.4 M.28 0V.4');
      break;
    case 'cup':
      line('M-.7 -.15H.53Q.52 .6 0 .6Q-.7 .6 -.7 -.15 M.53 -.08C1.2 -.2 .9 .45 .45 .38 M-.83 .8H.8 M-.32 -.4C-.1 -.6 -.5 -.6 -.3 -.9 M.12 -.4C.34 -.6 -.06 -.6 .14 -.9');
      break;
    case 'pot':
      line('M-.72 -.2H.72V.45Q.72 .65 .5 .65H-.5Q-.72 .65 -.72 .45Z M-.78 -.25 Q0 -.87 .78 -.25 M-.12 -.7H.12 M-.96 0H-.75 M.75 0H.96');
      break;
    case 'pan':
      ctx.beginPath();
      ctx.arc(0,.21,.61,0,2*Math.PI);
      ctx.fill();
      ctx.stroke();
      line('M0 -.41V-1');
      break;
    case 'croissant':
      ctx.fillStyle='#f9b14b';
      for (let i=-2;i<=2;i++) {
        ctx.save();
        ctx.translate(i*.48,.18*i*i-.3);
        ctx.rotate(i*.5);
        ctx.beginPath();
        ctx.roundRect(-.34,-.51+.06*Math.abs(i),.68,1.02-.12*Math.abs(i),.23);
        ctx.fill();
        ctx.stroke();
        ctx.restore();
      }
      break;
  }
  ctx.restore();
}

function buildShell(layout,index,design) {
  const {position,yaw,halfSize:[side,front]} = layout.walk.stops[index];
  const [cx,base,cz] = position;
  const [tx,threshold,tz] = layout.walk.entrances[index].threshold;
  const c = Math.cos(yaw), s = Math.sin(yaw);
  const door = (tx-cx)*c - (tz-cz)*s;
  const openSide = Math.sign(door);
  const floor = threshold-base;
  const id = layout.stops[index].id;
  const h = Math.max(7.1,layout.stops[index].box.max[1]-base+.08);
  const library = id==='library', lab = id==='corporate-office', studio = id==='office';
  const shop = id==='supermarket', bakery = id==='bakery', home = id==='bedroom';
  const root = new THREE.Group();
  root.name = id+' exterior';
  root.position.fromArray(position);
  root.rotation.y = yaw;
  const {add,box,disc,finish} = builder(root);
  const {wall,trim,roof,pitch=0} = design;
  const entry = Math.min(1.65,side-Math.abs(door)-.45);
  const edge = side+.75;
  const left = door-entry, right = door+entry;
  for (const [color,top,height] of [['#995531',floor-.12,.7],['#e2aa73',floor,.12]]) {
    box(color,openSide*(side+.28),top-height/2,-.1,.94,height,2*front-.2);
    for (const [a,b] of [[openSide<0 ? -edge : -side,left],[right,openSide>0 ? edge : side]]) {
      box(color,(a+b)/2,top-height/2,front+.28,b-a,height,.96);
    }
  }
  finish('Oak foundation');

  const start = door<0 ? right+(studio ? 1.9 : .65) : -side+.48;
  const end = door<0 ? side-.48 : left-.7;
  const mid = (start+end)/2, span = end-start;
  const bottom = home ? 2.3 : 1.45;
  const lintel = h-(shop || bakery || library ? 2.2 : home ? 2 : 1.05);
  const doorwayTop = Math.min(h-2,lintel);
  const windows = library ? 2 : 1;
  const paneWidth = span/windows;
  const rounding = library ? paneWidth*.46 : bakery ? 1.25 : .08;
  const facade = document.createElement('canvas');
  facade.width = 1024;
  facade.height = 512;
  const ctx = facade.getContext('2d');
  ctx.scale(1024/(side*2),512/h);
  ctx.translate(side,0);
  ctx.fillStyle=wall;
  ctx.fillRect(-side,0,side*2,h);
  if (design.brick) {
    ctx.fillStyle='#eeb28d';
    ctx.fillRect(-side,0,side*2,h);
    const shades = [wall,'#ae4d34','#c36447','#aa422d'];
    for (let row=0;row<h/.32;row++) {
      for (let col=0;col<side*3+2;col++) {
        ctx.fillStyle=shades[(row*row+col*3+row*col)%4];
        ctx.fillRect(-side+(col-row%2*.5)*.72,row*.32,.70,.30);
      }
    }
  } else if (home || studio) {
    ctx.fillStyle='#17244445';
    for (let x=-side;x<side;x+=.42) ctx.fillRect(x,0,.028,h);
  }
  ctx.globalCompositeOperation='destination-out';
  ctx.fillStyle=wall;
  ctx.fillRect(left,h-doorwayTop,2*entry,doorwayTop);
  for (let i=0;i<windows;i++) {
    const x=start+i*paneWidth;
    ctx.beginPath();
    ctx.roundRect(x+.1,h-lintel,paneWidth-.2,lintel-bottom,[rounding,rounding,.04,.04]);
    ctx.fill();
    ctx.globalCompositeOperation='source-over';
    ctx.lineWidth=.16;
    ctx.strokeStyle=home ? '#efc088' : frame;
    ctx.stroke();
    ctx.globalCompositeOperation='destination-out';
    const divisions = home ? 2 : library ? 3 : bakery ? 1 : 4;
    for (let j=1;j<divisions;j++) box(frame,x+j*paneWidth/divisions,(bottom+lintel)/2,front,.095,lintel-bottom,.16);
  }
  ctx.globalCompositeOperation='source-over';
  if (library) {
    ctx.font='bold 100px Georgia, serif';
    ctx.scale(.014,.014);
    ctx.fillStyle=gold;
    ctx.fillText('LIBRARY',-440,113);
    disc(frame,5.83,h-1.1,front+.1,.96);
    disc('#ffebbf',5.83,h-1.1,front+.19,.87);
    box(frame,6.05,h-.92,front+.28,.65,.075,.08,.68);
    box(frame,5.69,h-.99,front+.28,.42,.08,.08,-.55);
  } else if (shop || bakery) {
    ctx.fillStyle=roof;
    ctx.fillRect(-side,0,2*side,1.94);
    emblem(ctx,design.emblem,mid,1,.91);
  } else if (home) {
    disc(trim,mid,h-1,front+.17,.87);
    disc('#ffdb87',mid,h-1,front+.26,.71);
  } else {
    emblem(ctx,design.emblem,door,(h-doorwayTop)/2,Math.min(1,(h-doorwayTop)*.46));
  }
  const map=new THREE.CanvasTexture(facade);
  map.colorSpace=THREE.SRGBColorSpace;
  const face=new THREE.Mesh(new THREE.PlaneGeometry(side*2,h),
    new THREE.MeshBasicMaterial({map,alphaTest:.5,side:THREE.DoubleSide,toneMapped:false}));
  face.position.set(0,h/2,front);
  box(wall,openSide*side,h/2,0,.26,h,2*front);
  for (const x of [left,right]) box(trim,x,doorwayTop/2,front,.19,doorwayTop,.42);
  box(trim,door,doorwayTop,front,2*entry+.2,.2,.42);
  box(home ? trim : wood,mid,bottom-.08,front,span+.18,.22,home ? 1 : .48);
  if (studio) {
    for(let i=0;i<6;i++) box(wood,right+.36+i*.26,h/2,front+.22,.14,h,.38);
  }
  if (lab || shop || bakery) {
    box(roof,0,h-.04,front+.26,side*2+.32,.24,1.05);
    box(roof,openSide*side,h-.04,0,.76,.24,front*2);
  }
  // Sconces and low planted window boxes travel with the wall.
  for (const x of [left-.3,right+.3]) {
    box(frame,x,3.85,front+.18,.24,1.02,.26);
    box('#ffe9a5',x,3.85,front+.34,.16,.78,.12);
  }
  const planterWidth = Math.min(span*.67,5);
  box(wood,mid,floor+.36,front+.44,planterWidth,.72,.78);
  for(let i=0;i<18;i++) {
    const leaf=new THREE.IcosahedronGeometry(.32,0);
    leaf.scale(1,1+.45*Math.sin(i*4),1);
    add(leaf, ['#547740','#739542','#9aaa47'][i%3],
      mid+planterWidth*(i/18-.47),floor+.84+.08*Math.cos(i),front+.45+.16*Math.sin(i*2));
  }
  const walls=finish('Window bays and entry');
  walls.add(face);

  const depth=front*2+.85;
  function roofPanel(x,y,width,angle) {
    box(roof,x,y,0,width,.32,depth,angle);
    for(let z=-depth/2+.1; z<depth/2; z+=1.03) {
      box(roof,x,y+.17,z,width,.1,.08,angle);
    }
  }
  if (pitch) {
    const run=studio ? side*2 : side;
    const angle=Math.atan2(pitch,run);
    for (const sign of studio ? [1] : [-1,1]) {
      const x=studio ? 0 : sign*side/2;
      roofPanel(x,h+pitch/2,Math.hypot(run,pitch)+.67,-sign*angle);
    }
    const gable=new THREE.Shape();
    gable.moveTo(-side,0);
    gable.lineTo(side,0);
    gable.lineTo(studio ? -side : 0,pitch);
    for(const z of [-front,front]) {
      add(new THREE.ExtrudeGeometry(gable,{depth:.17,bevelEnabled:false}),wall,0,h,z-.08);
    }
    if(studio) box(wall,-side,h+pitch/2,0,.22,pitch,front*2);
    if(id==='brick-kitchen' || id==='kitchen') {
      add(new THREE.CylinderGeometry(.46,.46,3.6,16),frame,side*.71,h+1.8,-2);
      box(frame,side*.71,h+3.62,-2,1.1,.18,1.1);
    }
  } else {
    box(roof,0,h,0,side*2+.52,.46,depth);
    if(lab) for(let i=0;i<4;i++) {
      const x=(i-1.5)*3.95;
      box(trim,x+1.66,h+.98,0,.2,1.6,front*1.7);
      box('#a0c9cc',x,h+1,0,3.86,.18,front*1.7,.44);
      for(const z of [-front*.85,0,front*.85]) box(wood,x,h+1.1,z,3.86,.18,.14,.44);
    }
  }
  const cap=finish('Roof',h);
  return {
    root,
    update(progress,opening,weight) {
      // Some legs turn almost 180 degrees just before the stop. Keep the
      // storefront intact until the camera has rounded that corner.
      const range = {library:.34, bedroom:.32, bakery:.24, 'corporate-office':.065}[id] ?? .12;
      const distance = index===0 && opening>0 ? opening/.58 : Math.abs(progress-index)/range;
      const cover=THREE.MathUtils.smoothstep(distance,.13,.64);
      const lid=THREE.MathUtils.smoothstep(distance,.56,.98);
      walls.scale.y=THREE.MathUtils.lerp(cover,1,weight);
      walls.visible=walls.scale.y>0;
      cap.scale.setScalar(THREE.MathUtils.lerp(lid,1,weight));
      cap.visible=cap.scale.x>0;
    },
    blocks(x,z,radius) {
      const u=(x-cx)*c-(z-cz)*s;
      const v=(x-cx)*s+(z-cz)*c;
      const margin=radius+.16;
      return (Math.abs(u-openSide*side)<margin && Math.abs(v)<front+margin) ||
        (Math.abs(v-front)<margin && Math.abs(u-door)>entry-margin && Math.abs(u)<side+margin);
    },
  };
}

export function createVillageExteriors(layout,collision) {
  const root=new THREE.Group();
  const shells=[];
  layout.stops.forEach(({id},index)=>{
    if(!designs[id]) return;
    const shell=buildShell(layout,index,designs[id]);
    root.add(shell.root);
    shells.push(shell);
  });
  return {
    root,
    update(progress,opening,weight) {
      for(const shell of shells) shell.update(progress,opening,weight);
    },
    gap(x,z,bottom,level,radius) {
      if(shells.some(shell=>shell.blocks(x,z,radius))) return null;
      return collision.gap(x,z,bottom,level,radius);
    },
  };
}
