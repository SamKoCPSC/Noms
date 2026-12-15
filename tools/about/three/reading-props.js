import * as THREE from 'three';

export const desktop=.626;
export const pageWidth=.369;

export function makeReadingProps(group,head) {
  const cube=new THREE.BoxGeometry();
  const cylinder=new THREE.CylinderGeometry(1,1,1,24);
  const sphere=new THREE.SphereGeometry(1,16,10);
  const materials=new Map();
  const cream=0xffefd1,ink=0x553248,teal=0x176761,red=0xb93535,gold=0xffb331,wood=0x954721;
  function prop(parent,name,x=0,y=0,z=0) {
    const node=new THREE.Group();
    node.name=name;
    node.position.set(x,y,z);
    parent.add(node);
    return node;
  }
  function part(parent,geometry,color,x,y,z,w=1,h=1,d=1) {
    if (!materials.has(color))
      materials.set(color,new THREE.MeshStandardMaterial({color,toneMapped:false,roughness:.72}));
    const p=new THREE.Mesh(geometry,materials.get(color));
    p.position.set(x,y,z);
    p.scale.set(w,h,d);
    parent.add(p);
    return p;
  }
  const box=(parent,...args)=>part(parent,cube,...args);
  const oval=(parent,...args)=>part(parent,sphere,...args);
  const drum=(parent,color,x,y,z,r,h)=>part(parent,cylinder,color,x,y,z,r,h,r);

  // Writing desk with a drawer, brass pull and a low shelf of borrowed books.
  const desk=prop(group,'Library desk');
  for (const x of [-.89,.89]) {
    for (const z of [.48,1.031]) box(desk,teal,x,.291,z,.107,.617,.107);
    box(desk,0x134845,x,.362,.74,.085,.07,.658);
  }
  box(desk,wood,0,.109,.753,1.86,.064,.68);
  box(desk,teal,0,.48,.751,1.8,.159,.652);
  box(desk,0x32857d,0,.48,1.084,1.45,.135,.034);
  for (const x of [-.48,.48]) oval(desk,gold,x,.48,1.117,.043,.039,.031);
  box(desk,0xd3894b,0,desktop-.04,.767,2.054,.08,.828);

  function stack(x,y,z,count) {
    for (let i=0;i<count;i++) {
      const book=prop(desk,'Cookbook',x,y+.056+i*.113,z);
      book.rotation.y=.16*Math.sin(i*4+1);
      const cover=[red,0x364668,teal,gold][i];
      box(book,cream,0,0,0,.386,.084,.298);
      for (const side of [-1,1]) {
        box(book,cover,0,side*.048,0,.412,.016,.316);
        box(book,gold,side*.15,0,.162,.014,.106,.006);
      }
      box(book,cover,0,0,.145,.412,.11,.032);
    }
  }
  stack(-.52,.141,.86,2);
  stack(.33,.141,.84,2);
  stack(.78,desktop,.989,3);

  // The page hinge is parallel to the sloped spine. Bend the outer half
  // separately to get a soft curl as the paper crosses the binding.
  const book=prop(group,'Open recipe book',0,desktop+.076,.722);
  book.rotation.x=-.137;
  box(book,red,0,-.029,0,.81,.036,.58);
  box(book,cream,0,.013,0,.763,.052,.541);
  box(book,0xd4b084,0,.039,0,.009,.003,.536);
  box(book,red,-.089,.02,.326,.045,.008,.133);
  const page=prop(book,'Turning page',0,.044);
  const edge=prop(page,'Page edge',-pageWidth/2);
  for (const parent of [page,edge]) {
    box(parent,0xfff4d8,-pageWidth/4,0,0,pageWidth/2,.005,.53);
  }
  for (const [parent,x,y] of [[book,.19,.042],[book,-.19,.042],[edge,-.093,.005],[page,-.093,.005]]) {
    const width=parent===book ? .268 : .135;
    for (let j=0;j<5;j++) {
      box(parent,0x9b6a4c,x,y,.043-j*.054,width*(j===4 ? .64 : 1),.002,.011);
    }
    oval(parent,red,x,y,.145,.054,.004,.056);
    oval(parent,teal,x+.028,y+.002,.095,.036,.003,.015).rotation.y=-.45;
  }
  const notes=prop(book,'Pencil marks');
  for (let i=0;i<4;i++) box(notes,ink,.12+i*.048,.044,-.209,.03,.003,.011);

  const mug=prop(group,'Tea cup');
  drum(desk,0x318e9a,-.64,desktop+.013,.587,.204,.026);
  drum(mug,0x168696,0,0,0,.134,.211);
  drum(mug,cream,0,.097,0,.135,.025);
  drum(mug,0x7a361a,0,.11,0,.118,.003);
  part(mug,new THREE.TorusGeometry(.075,.021,8,18),0x168696,-.14,0,0);
  for (let i=0;i<8;i++) {
    const a=i*Math.PI/4;
    oval(mug,gold,.129*Math.sin(a),0,.129*Math.cos(a),.024,.024,.024);
  }

  const pencil=prop(group,'Recipe pencil');
  part(pencil,new THREE.ConeGeometry(.026,.075,10),0xe2ac6d,0,.037,0).rotation.z=Math.PI;
  oval(pencil,ink,0,.006,0,.008,.012,.008);
  drum(pencil,gold,0,.242,0,.026,.341);
  drum(pencil,ink,0,.415,0,.027,.042);
  drum(pencil,0xed6360,0,.461,0,.026,.053);
  drum(desk,teal,.546,desktop+.068,.483,.08,.136);
  drum(desk,gold,.546,desktop+.132,.483,.082,.02);

  const glasses=prop(head,'Round spectacles');
  const rim=new THREE.TorusGeometry(.292,.027,8,32);
  for (const side of [-1,1]) {
    part(glasses,rim,ink,.389*side,0,0);
    oval(glasses,gold,.685*side,0,0,.044,.044,.044);
    box(glasses,ink,.743*side,0,-.106,.047,.04,.264).rotation.y=-side*.46;
  }
  box(glasses,ink,0,0,0,.193,.046,.047);

  const butterfly=prop(group,'Blue butterfly');
  oval(butterfly,ink,0,0,0,.022,.021,.092);
  const wings=[-1,1].map(side=>{
    const wing=prop(butterfly,'Butterfly wing');
    oval(wing,0x2064b7,.093*side,.002,-.041,.106,.017,.082);
    oval(wing,0x18c4d9,.079*side,0,.062,.072,.014,.067);
    oval(wing,cream,.139*side,.012,-.044,.029,.009,.033);
    return wing;
  });
  const idea=prop(group,'Bright idea');
  oval(idea,0xffce1a,0,0,0,.135,.149,.135);
  drum(idea,gold,0,-.128,0,.077,.089);
  drum(idea,ink,0,-.191,0,.065,.063);
  for (let i=-2;i<=2;i++) {
    const a=i*.794;
    box(idea,gold,.246*Math.sin(a),.246*Math.cos(a),0,.032,.097,.032).rotation.z=-a;
  }
  // All the woodwork, covers and gilding are rigid relative to the desk.
  // Batch their boxes into one draw while keeping the moving props separate.
  const blocks=[];
  desk.traverse(p=>{if (p.geometry===cube) blocks.push(p);});
  const batch=new THREE.InstancedMesh(cube,new THREE.MeshStandardMaterial({
    toneMapped:false,roughness:.72
  }),blocks.length);
  desk.updateWorldMatrix(true,true);
  const inverse=desk.matrixWorld.clone().invert();
  for (const [i,block] of blocks.entries()) {
    batch.setMatrixAt(i,block.matrixWorld.premultiply(inverse));
    batch.setColorAt(i,block.material.color);
    block.removeFromParent();
  }
  desk.add(batch);
  const shadow=new THREE.Mesh(new THREE.CircleGeometry(1,32),
    new THREE.MeshBasicMaterial({color:0x32251d,transparent:true,opacity:.3,depthWrite:false}));
  shadow.rotation.x=-Math.PI/2;
  shadow.scale.set(1.18,.91,1);
  shadow.position.set(0,.006,.458);
  group.add(shadow);
  return {page,edge,mug,pencil,notes,glasses,butterfly,wings,idea};
}
