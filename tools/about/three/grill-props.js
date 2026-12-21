import * as THREE from 'three';

// Local metres. The rim, turner blade, patty and skewers share the same datum.
export const grateY=.75;

export function makeGrillProps(group) {
  const fixed=new THREE.Group();
  const sphere=new THREE.SphereGeometry(1,16,10);
  const cylinder=new THREE.CylinderGeometry(1,1,1,20);
  const cube=new THREE.BoxGeometry();
  const steel=0x9eacb3,coal=0x292c31,red=0xd43124,wood=0xb56531,butter=0xffc34c;
  const materials=new Map();
  function part(parent,geo,color,x,y,z,w,h,d) {
    if (!materials.has(color)) materials.set(color,new THREE.MeshStandardMaterial({
      color,roughness:color===steel ? .31 : .68,toneMapped:false
    }));
    const mesh=new THREE.Mesh(geo,materials.get(color));
    mesh.position.set(x,y,z);
    mesh.scale.set(w,h,d);
    parent.add(mesh);
    return mesh;
  }
  const oval=(parent,...args)=>part(parent,sphere,...args);
  const box=(parent,...args)=>part(parent,cube,...args);
  function drum(parent,color,x,y,z,r,h) {
    return part(parent,cylinder,color,x,y,z,r,h,r);
  }
  function prop(name) {
    const node=new THREE.Group();
    node.name=name;
    group.add(node);
    return node;
  }

  // Enamel kettle, tripod, axle, two wheels and a brass vent.
  const bowl=new THREE.SphereGeometry(1,36,16,0,Math.PI*2,Math.PI/2,Math.PI/2);
  part(group,bowl,red,0,.719,1.06,.533,.422,.533);
  drum(fixed,coal,0,.701,1.06,.527,.048);
  drum(fixed,steel,0,.723,1.06,.542,.029);
  drum(fixed,coal,0,.736,1.06,.516,.005);
  drum(fixed,steel,0,.225,.758,.031,.511).rotation.x=.55;
  drum(fixed,coal,0,.029,.632,.052,.054);
  drum(fixed,steel,0,.126,1.293,.023,.94).rotation.z=Math.PI/2;
  for (const s of [-1,1]) {
    drum(fixed,steel,s*.31,.309,1.295,.033,.423).rotation.z=s*.46;
    drum(fixed,coal,s*.46,.128,1.295,.132,.085).rotation.z=Math.PI/2;
    drum(fixed,steel,s*.46,.128,1.295,.075,.092).rotation.z=Math.PI/2;
    drum(fixed,red,s*.46,.128,1.295,.034,.097).rotation.z=Math.PI/2;
    for (let i=s>0 ? -1 : 0;i<3;i++) box(fixed,i%2 ? 0xeaad62 : 0xd28f4a,
      s*.767,.684,.792+.21*i,.496,.058,.203);
    box(fixed,coal,s*.683,.625,1.03,.525,.066,.087);
  }
  const vent=drum(fixed,butter,0,.55,1.552,.101,.027);
  vent.rotation.x=1.1;
  for (const i of [-1,0,1]) oval(fixed,coal,i*.046,.56,1.568,.014,.022,.014);
  for (let i=0;i<31;i++) {
    const r=.464*Math.sqrt(i/31);
    oval(fixed,i%3 ? 0xe4440e : 0xff9c28,r*Math.sin(2.4*i),.737,1.06+r*Math.cos(2.4*i),.057,.005,.044);
  }
  for (let i=-8;i<=8;i++) {
    const x=i*.059;
    drum(fixed,steel,x,grateY-.009,1.06,.009,2*Math.sqrt(.519**2-x*x)).rotation.x=Math.PI/2;
  }

  // A folded towel, toasted buns and pickle slices on the serving shelf.
  for (const [x,w,color] of [[-.8,.333,0xfff3d4],[-.938,.023,0x158a8b],[-.666,.023,0x158a8b]]) {
    const edge=color===0x158a8b ? .002 : 0;
    box(fixed,color,x,.718+edge,1.102,w,.01,.49);
    box(fixed,color,x,.611,1.338+edge,w,.227,.011);
  }
  drum(fixed,0x137b82,-.792,.741,1.117,.202,.034);
  oval(fixed,0xe78a24,-.792,.78,1.117,.165,.048,.165);
  oval(fixed,0xf49c39,-.792,.864,1.117,.167,.085,.167);
  for (let i=0;i<13;i++) {
    const r=.126*Math.sqrt(i/13);
    oval(fixed,0xffebbd,-.792+r*Math.sin(2.4*i),.95-r*r*1.83,1.117+r*Math.cos(2.4*i),.009,.006,.016).rotation.y=i;
  }
  for (let i=0;i<3;i++) drum(fixed,0x749b25,-.86+.068*i,.735+i*.019,.811,.074,.028);

  for (const geometry of [cube,sphere,cylinder]) {
    const parts=fixed.children.filter(p=>p.geometry===geometry);
    const batch=new THREE.InstancedMesh(geometry,new THREE.MeshStandardMaterial({toneMapped:false}),parts.length);
    for (const [i,p] of parts.entries()) {
      p.updateMatrix();
      batch.setMatrixAt(i,p.matrix);
      batch.setColorAt(i,p.material.color);
    }
    group.add(batch);
  }

  const spatula=prop('Slotted turner');
  box(spatula,steel,0,0,0,.246,.017,.269);
  for (let i=-1;i<=1;i++) box(spatula,coal,i*.054,.009,.01,.016,.003,.144);
  box(spatula,steel,0,0,-.242,.039,.019,.249);
  box(spatula,wood,0,0,-.507,.076,.054,.353);
  for (const z of [-.369,-.62]) oval(spatula,butter,0,.028,z,.011,.005,.011);
  const patty=prop('Grilled patty');
  drum(patty,0x883414,0,0,0,.158,.071);
  for (const s of [-1,1]) {
    oval(patty,0xa44c23,0,s*.034,0,.157,.018,.157);
    for (let i=-2;i<=2;i++)
      box(patty,0x522317,i*.054,s*(.052-.002*i*i),0,.014,.006,.252-.021*i*i);
  }

  const kebab=prop('Vegetable skewer');
  drum(kebab,wood,0,0,-.084,.013,.86).rotation.x=Math.PI/2;
  for (let i=0;i<6;i++) {
    const z=(i-2.5)*.094;
    if (i%3===0) oval(kebab,0xed3816,0,0,z,.088,.088,.064);
    else if (i%3===1) box(kebab,0xffae18,0,0,z,.132,.133,.073).rotation.z=.41;
    else drum(kebab,0x55972d,0,0,z,.094,.073).rotation.x=Math.PI/2;
  }
  const sausage=prop('Sausage');
  oval(sausage,0xc45322,0,0,0,.172,.049,.052);
  for (const i of [-1,0,1]) oval(sausage,0x783415,i*.058,.04,0,.009,.011,.038).rotation.y=.37;

  const shaker=prop('Seasoning shaker');
  drum(shaker,0xfff7df,0,0,0,.071,.169);
  drum(shaker,0x287c7d,0,.088,0,.075,.046);
  for (let i=-1;i<=1;i++) oval(shaker,coal,.036*i,.112,0,.009,.004,.009);
  const sauce=prop('Barbecue sauce');
  drum(sauce,red,0,0,0,.082,.262);
  oval(sauce,red,0,.121,0,.082,.065,.082);
  drum(sauce,0xffe9b7,0,0,0,.083,.091);
  drum(sauce,butter,0,.17,0,.049,.04);
  part(sauce,new THREE.CylinderGeometry(.013,.033,.094,12),butter,0,.236,0,1,1,1);
  const stream=drum(group,0xbb3016,0,0,0,.012,1);
  const glaze=Array.from({length:20},()=>oval(group,0xab2411,0,0,0,.022,.012,.024));

  const smoke=new THREE.InstancedMesh(sphere,new THREE.MeshBasicMaterial({
    color:0xfff7e6,transparent:true,depthWrite:false
  }),12);
  smoke.name='Grill smoke';
  const salt=new THREE.InstancedMesh(cube,new THREE.MeshBasicMaterial({color:0xffefba}),24);
  salt.name='Seasoning';
  group.add(smoke,salt);
  const dot=new THREE.Object3D();
  function particles(time,cloud,sprinkle,spout) {
    smoke.material.opacity=.095+.31*cloud;
    for (let i=0;i<smoke.count;i++) {
      const u=(time*.67+i/12)%1;
      dot.position.set(.359*Math.sin(i*7)+.094*Math.sin(u*5+i),.82+u*(.67+.58*cloud),1.12-.48*u*cloud);
      dot.scale.setScalar((.061+.139*cloud)*Math.sin(Math.PI*u));
      dot.updateMatrix();
      smoke.setMatrixAt(i,dot.matrix);
    }
    smoke.instanceMatrix.needsUpdate=true;
    smoke.computeBoundingSphere();
    salt.visible=sprinkle>.05;
    if (!salt.visible) return;
    for (let i=0;i<salt.count;i++) {
      const u=(time*2.8+.37*i)%1;
      dot.position.copy(spout);
      dot.position.x+=.12*u*Math.sin(i*7);
      dot.position.y=THREE.MathUtils.lerp(spout.y,.849,u*u);
      dot.position.z+=u*(.132+.082*Math.cos(i));
      dot.scale.setScalar(.019*sprinkle);
      dot.updateMatrix();
      salt.setMatrixAt(i,dot.matrix);
    }
    salt.instanceMatrix.needsUpdate=true;
    salt.computeBoundingSphere();
  }
  return {spatula,patty,kebab,sausage,shaker,sauce,stream,glaze,particles};
}
