import * as THREE from 'three';

// Metres in the station's local frame. The pastry board is just above the
// worktop, so flattened dough and the pin can share a contact plane.
export const boardY = .65;

export function makeBakeryProps(group) {
  const ball = new THREE.SphereGeometry(1,16,10);
  const cube = new THREE.BoxGeometry();
  const barrel = new THREE.CylinderGeometry(1,1,1,20);
  const taper = new THREE.CylinderGeometry(1,.77,1,18);
  const materials = new Map();
  const fixed = new THREE.Group();
  function part(parent,geometry,color,x,y,z,w,h,d) {
    if (!materials.has(color)) materials.set(color,new THREE.MeshStandardMaterial({
      color,roughness:.76,toneMapped:false
    }));
    const mesh = new THREE.Mesh(geometry,materials.get(color));
    mesh.position.set(x,y,z);
    mesh.scale.set(w,h,d);
    parent.add(mesh);
    return mesh;
  }
  function prop(name) {
    const p=new THREE.Group();
    p.name=name;
    group.add(p);
    return p;
  }
  const oval=(parent,...args)=>part(parent,ball,...args);
  const plank=(...args)=>part(fixed,cube,...args);
  const teal=0x14635e, honey=0xd49050, crust=0xbb5420, cream=0xffe7ba, berry=0xc42c3d;

  // Braced bench, bread shelf, pastry board and a towel folded over the edge.
  for (const x of [-1.09,1.09]) {
    for (const z of [.56,1.09]) plank(0x884322,x,.284,z,.125,.6,.125);
    plank(0x6e381b,x,.36,.8,.08,.09,.77);
    for (const y of [.21,.47]) oval(fixed,0xffcb60,x,y,1.156,.021,.021,.012);
  }
  plank(0x9e522d,0,.46,.57,2.16,.17,.091);
  plank(0x884222,0,.16,.81,2.21,.074,.66);
  for (let i=0;i<4;i++) plank(i%2 ? honey : 0xe6a664,0,.572,.589+i*.181,2.54,.104,.179);
  plank(0xf1c88c,0,.637,.835,1.05,.026,.64);
  for (const [x,w,color] of [[-.935,.45,0xfff3d6],[-1.105,.04,berry],[-.77,.04,berry],[-.82,.013,berry]]) {
    plank(color,x,.627+(color===berry ? .003 : 0),.935,w,.01,.59);
    plank(color,x,.49,1.222+(color===berry ? .003 : 0),w,.286,.013);
  }
  // Loaves with diagonally scored crusts.
  for (const [x,y,z,r] of [[-1.018,.746,.995,.174],[-1.023,.739,.723,.16],[-.56,.32,.86,.25],[-.01,.32,.86,.25]]) {
    oval(fixed,0xe18127,x,y,z,r,.113,r*.72);
    for (const sign of [-1,0,1])
      oval(fixed,cream,x+sign*r*.45,y+.109-.012*Math.abs(sign),z,.017,.01,r*.29).rotation.y=.46;
  }
  // Flour sacks with tied tops and wheat emblems.
  function sack(x,y,z,k) {
    oval(fixed,0xe2b479,x,y+.25*k,z,.224*k,.297*k,.2*k);
    part(fixed,taper,0xf0cd90,x,y+.54*k,z,.123*k,.156*k,.114*k);
    part(fixed,barrel,teal,x,y+.485*k,z,.117*k,.04*k,.113*k);
    oval(fixed,teal,x,y+.258*k,z+.19*k,.102*k,.134*k,.016*k);
    for (let i=0;i<3;i++) for (const side of [-1,1])
      oval(fixed,cream,x+side*.027*k,y+(.213+.045*i)*k,z+.205*k,.013*k,.033*k,.008*k).rotation.z=side*-.65;
  }
  sack(1.43,.04,.78,1.27);
  sack(.67,.23,.85,.62);
  // A pair of buns at the far corner.
  for (const x of [.823,1.081]) {
    oval(fixed,0xc77420,x,.704,.989,.121,.083,.12);
    oval(fixed,cream,x,.782,.989,.024,.009,.085).rotation.y=.6;
  }
  // Glazed crock for the piping bag, and a floured work surface.
  part(fixed,taper,teal,.855,.735,.596,.138,.23,.138);
  part(fixed,barrel,0xffbd44,.855,.845,.596,.147,.029,.147);
  part(fixed,barrel,0x342627,.855,.861,.596,.118,.005,.118);
  for (let i=0;i<52;i++) {
    oval(fixed,0xfff1e1,.46*Math.sin(i*4.3),boardY+.001,.833+.29*Math.cos(i*2.7),
      .007+.011*(i%3),.002,.012);
  }
  for (const geometry of [cube,ball,barrel,taper]) {
    const parts=fixed.children.filter(p=>p.geometry===geometry);
    const batch=new THREE.InstancedMesh(geometry,new THREE.MeshStandardMaterial({toneMapped:false}),parts.length);
    parts.forEach((p,i)=>{
      p.updateMatrix();
      batch.setMatrixAt(i,p.matrix);
      batch.setColorAt(i,p.material.color);
    });
    group.add(batch);
  }

  const dough=oval(group,0xffda8d,0,0,0,1,1,1);
  dough.name='Brioche dough';
  const pin=prop('Rolling pin');
  part(pin,barrel,0xffb860,0,0,0,.063,.456,.063).rotation.z=Math.PI/2;
  for (const side of [-1,1]) {
    oval(pin,0x813715,side*.303,0,0,.106,.041,.041);
    part(pin,barrel,0xdc7327,side*.206,0,0,.064,.021,.064).rotation.z=Math.PI/2;
  }
  const cake=prop('Cupcake');
  part(cake,taper,0x0c9790,0,.064,0,.117,.128,.117);
  oval(cake,0xdf812b,0,.131,0,.122,.063,.122);
  const bag=prop('Piping bag');
  part(bag,new THREE.CylinderGeometry(.116,.018,.32,16),0xffedca,0,.205,0,1,1,1);
  part(bag,taper,0x66797c,0,.032,0,.026,.064,.026);
  part(bag,barrel,berry,0,.36,0,.099,.036,.099);
  oval(bag,0xffabb7,0,.403,0,.083,.055,.083);
  const spiral=[];
  for (let i=0;i<=48;i++) {
    const u=i/48, r=.088*(1-u);
    spiral.push(new THREE.Vector3(r*Math.cos(15*u),.197+.132*u,r*Math.sin(15*u)));
  }
  const frosting=part(cake,new THREE.TubeGeometry(new THREE.CatmullRomCurve3(spiral),64,.041,8),
    0xff6b8e,0,0,0,1,1,1);

  // A piece of the cookie disappears with the bite, leaving real geometry
  // missing from the rim from every viewpoint.
  const cookie=prop('Chocolate chip cookie');
  const wedge=new THREE.Group();
  cookie.add(wedge);
  for (const [parent,start,angle] of [[wedge,-.54,1.08],[cookie,.54,2*Math.PI-1.08]]) {
    part(parent,new THREE.CylinderGeometry(.116,.116,.038,24,1,false,start,angle),0xd78232,0,0,0,1,1,1);
  }
  for (let i=0;i<8;i++) oval(i===0 ? wedge : cookie,0x552318,
    .076*Math.sin(i*.785),.02,.076*Math.cos(i*.785),.014,.009,.014);
  oval(cookie,0x552318,.013,.02,-.008,.014,.01,.014);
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
  return {dough,pin,cake,bag,spiral,frosting,cookie,wedge,puff};
}
