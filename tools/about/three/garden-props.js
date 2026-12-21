import * as THREE from 'three';

// Garden coordinates are metres, with the path in front (+Z). Reuse the same
// few shapes for all the crops and instance the stationary planting together.
export function makeGardenProps(group) {
  const sphere = new THREE.SphereGeometry(1,14,10);
  const box = new THREE.BoxGeometry();
  const pot = new THREE.CylinderGeometry(1,.78,1,16);
  const cylinder = new THREE.CylinderGeometry(1,1,1,16);
  const materials = new Map();
  function part(parent,geometry,color,x,y,z,w,h,d) {
    if (!materials.has(color)) materials.set(color,new THREE.MeshStandardMaterial({color,roughness:.72,toneMapped:false}));
    const mesh = new THREE.Mesh(geometry,materials.get(color));
    mesh.position.set(x,y,z);
    mesh.scale.set(w,h,d);
    parent.add(mesh);
    return mesh;
  }
  const oval = (parent,...args) => part(parent,sphere,...args);
  function prop(name) {
    const g = new THREE.Group();
    g.name = name;
    group.add(g);
    return g;
  }
  const fixed = new THREE.Group();
  function leaves(parent,x,y,z,size,count=6) {
    for (let i=0;i<count;i++) {
      const a = i*2.4;
      const leaf = oval(parent,[0x518530,0x92bf32,0x317345][i%3],
        x+.42*size*Math.sin(a),y+size*(.36+.12*(i%3)),z+.42*size*Math.cos(a),
        .27*size,.8*size,.13*size);
      leaf.rotation.set(1.1-i%3*.28,a,0,'YXZ');
    }
  }
  function tomato(parent,x,y,z,r) {
    oval(parent,0xf73714,x,y,z,r,r*.92,r);
    for (let i=0;i<3;i++)
      oval(parent,0x446c21,x,y+r*.87,z,r*.16,r*.11,r*.64).rotation.y=i*1.05;
  }
  // Two courses of cedar boards, corner posts, dark soil and brass fasteners.
  part(fixed,box,0x583726,0,.115,.86,2.44,.25,.55);
  for (const sign of [-1,1]) {
    for (const y of [.058,.188]) {
      const color = y<.1 ? 0x99532a : 0xc47a3f;
      part(fixed,box,color,0,y,.86+sign*.29,2.54,.124,.055);
      part(fixed,box,color,sign*1.242,y,.86,.055,.124,.57);
    }
    for (const z of [.56,1.16]) {
      part(fixed,box,0xdf9d55,sign*1.22,.14,z,.1,.32,.085);
      for (const y of [.06,.19]) oval(fixed,0x654332,sign*1.22,y,z+.043,.013,.013,.006);
    }
    for (let i=0;i<3;i++) {
      const x=sign*(.55+i*.25);
      leaves(fixed,x,.25,.82+.06*(i%2),.17+.04*i,8);
      oval(fixed,i===1 ? 0xd02b54 : 0xf9731a,x,.248,.82+.06*(i%2),.095,.073,.09);
    }
  }
  for (let i=0;i<38;i++) oval(fixed,i%2 ? 0x794a2a : 0x46281b,
    Math.sin(i*13)*1.12,.24,.85+.235*Math.cos(i*3.7),.043,.015,.035);

  // Tomato vine and a pot of marigolds flank the vegetable bed.
  for (const sign of [-1,1]) {
    const x=sign*1.03;
    part(fixed,pot,0xb5552b,x,.175,0,.24,.37,.24);
    part(fixed,cylinder,0xd87445,x,.334,0,.26,.083,.26);
    part(fixed,cylinder,0x542c21,x,.375,0,.23,.012,.23);
    leaves(fixed,x,.39,0,.26,9);
    if (sign>0) {
      part(fixed,cylinder,0xa5783e,x,.83,0,.025,.93,.025);
      for (let i=0;i<3;i++) {
        leaves(fixed,x,.57+i*.21,0,.23);
        tomato(fixed,x+(i%2 ? .17 : -.12),.59+i*.19,.13,.104);
      }
      part(fixed,cylinder,0x558236,.85,.646,.232,.023,.46,.023).rotation.z=.82;
    } else {
      for (let i=-1;i<=1;i++) {
        const y=.97-.18*Math.abs(i)+.065*i;
        part(fixed,cylinder,0x488130,x+i*.14,(y+.4)/2,0,.016,y-.4,.016);
        for (let j=0;j<8;j++) oval(fixed,i ? 0xff8d06 : 0xffc512,
          x+i*.14+.067*Math.cos(j*.785),y+.067*Math.sin(j*.785),0,.045,.046,.028);
        oval(fixed,0x873411,x+i*.14,y,.017,.05,.05,.035);
      }
    }
  }
  for (const geometry of [sphere,box,pot,cylinder]) {
    const parts=fixed.children.filter(p=>p.geometry===geometry);
    const batch = new THREE.InstancedMesh(geometry,new THREE.MeshStandardMaterial({toneMapped:false}),parts.length);
    parts.forEach((p,i)=>{
      p.updateMatrix();
      batch.setMatrixAt(i,p.matrix);
      batch.setColorAt(i,p.material.color);
    });
    group.add(batch);
  }

  const can=prop('Watering can');
  const teal=0x168d87, gold=0xffb842;
  part(can,cylinder,teal,0,-.316,0,.174,.28,.174);
  for (const y of [-.44,-.18]) part(can,cylinder,gold,0,y,0,.179,.024,.179);
  part(can,cylinder,0x134d4d,0,-.165,0,.147,.014,.147);
  part(can,new THREE.TorusGeometry(.17,.026,8,18,Math.PI),teal,0,-.17,0,1,1,1);
  part(can,pot,teal,0,-.213,.286,.046,.43,.071).rotation.x=.92;
  part(can,pot,gold,0,-.082,.466,.093,.102,.093).rotation.x=1.16;
  const drops=Array.from({length:18},()=>oval(group,0x47ceff,0,0,0,.014,.032,.014));

  const carrot=prop('Giant carrot');
  const root=part(carrot,new THREE.CylinderGeometry(.145,.016,.56,18),0xf45805,0,-.33,0,1,1,1);
  root.rotation.z=-.06;
  oval(carrot,0xff6608,0,-.053,0,.146,.088,.146);
  for (let i=0;i<3;i++) oval(carrot,0xc85213,(i%2-.5)*.054,-.14-i*.116,.12-.027*i,.052,.009,.009);
  leaves(carrot,0,0,0,.19);
  const turnip=prop('Stubborn turnip');
  oval(turnip,0xffefd4,0,-.146,0,.179,.174,.175);
  oval(turnip,0xc23e8b,0,-.069,0,.173,.097,.169);
  part(turnip,new THREE.CylinderGeometry(.05,.006,.15,12),0xffefd4,0,-.34,0,1,1,1);
  leaves(turnip,0,0,0,.185);
  const fruit=prop('Ripe tomato');
  tomato(fruit,0,0,0,.134);

  const butterfly=prop('Garden butterfly');
  oval(butterfly,0x452b43,0,0,0,.018,.079,.019);
  const wings=[-1,1].map(sign=>{
    const wing=new THREE.Group();
    butterfly.add(wing);
    oval(wing,0x6d41c2,sign*.069,.041,0,.081,.061,.014).rotation.z=.68*sign;
    oval(wing,0xe183ff,sign*.061,-.039,0,.052,.044,.012);
    oval(wing,0xffe595,sign*.092,.056,.012,.021,.021,.006);
    return wing;
  });
  const worm=prop('Worm');
  worm.position.set(.03,.24,.93);
  const segments=Array.from({length:9},(_,i)=>oval(worm,0xf57877,0,.026*i,0,.034,.035,.034));
  const face=segments.at(-1);
  for (const sign of [-1,1]) oval(face,0x412332,.57*sign,.3,.72,.145,.18,.16);
  const dirt=Array.from({length:10},()=>oval(group,0x744228,0,0,0,.027,.022,.018));
  return {can,drops,carrot,turnip,fruit,butterfly,wings,worm,segments,dirt};
}
