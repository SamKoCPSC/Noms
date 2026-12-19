import * as THREE from 'three';
import {withMascotFootprint} from './village-mascot.js';

// In the grove west of the riverside campsite, facing the gap beside the pink tree.
export const vigil = new THREE.Vector3(-60,1.24,-60);
const yaw = .96;
export function withMemorialCollision(map) {
  return withMascotFootprint(map,vigil,yaw,1.59,-.925,.925);
}

// Much of the village has baked sunlight. A single translucent pass cools
// both it and the sky, leaving a soft pool of light anchored to the island.
function candlelight(group,flames) {
  const power = {value:0};
  const light = new THREE.Group();
  light.renderOrder = 100;
  group.add(light);
  const dusk = new THREE.Mesh(new THREE.PlaneGeometry(2,2),new THREE.ShaderMaterial({
    transparent:true,depthWrite:false,depthTest:false,uniforms:{power},
    vertexShader:`
      varying vec3 direction, center;
      void main(){
        direction = vec3(position.x/projectionMatrix[0][0],position.y/projectionMatrix[1][1],-1.);
        center = modelViewMatrix[3].xyz;
        gl_Position = vec4(position.xy,0.,1.);
      }`,
    fragmentShader:`
      varying vec3 direction, center;
      uniform float power;
      void main(){
        vec3 ray = normalize(direction);
        float d = length(center - max(0.,dot(center,ray))*ray);
        float shade = smoothstep(.22,1.95,d);
        gl_FragColor = vec4(.038,.055,.14,power*(.05+.65*shade));
      }`
  }));
  dusk.position.set(0,.83,.1);
  dusk.frustumCulled = false;
  light.add(dusk);
  // The shaft ends at the snow. Depth testing hides the light behind
  // the island, plaque and penguins as the player walks around the memorial.
  const shaft = new THREE.Mesh(new THREE.CylinderGeometry(.21,.74,4.4,32,1,true),
    new THREE.ShaderMaterial({
      transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,
      uniforms:{power},
      vertexShader:`
        #include <common>
        #include <logdepthbuf_pars_vertex>
        varying float intensity;
        void main(){
          vec4 p=modelViewMatrix*vec4(position,1.);
          float edge=max(0.,dot(normalMatrix*normal,normalize(-p.xyz)));
          intensity=edge*(1.-smoothstep(.0,.9,uv.y));
          gl_Position=projectionMatrix*p;
          #include <logdepthbuf_vertex>
        }`,
      fragmentShader:`
        #include <logdepthbuf_pars_fragment>
        varying float intensity;
        uniform float power;
        void main(){
          #include <logdepthbuf_fragment>
          gl_FragColor=vec4(1.,.87,.58,.14*power*intensity);
        }`
    }));
  shaft.position.set(.28,2.78,.04);
  shaft.rotation.z = -.12;
  shaft.renderOrder = 1;
  light.add(shaft);
  // Depth-tested candle halos stay behind the mourners when seen from the back.
  const halo = new THREE.InstancedMesh(new THREE.PlaneGeometry(),new THREE.ShaderMaterial({
    transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,
    uniforms:{power,time:{value:0}},
    vertexShader:`
      #include <common>
      #include <logdepthbuf_pars_vertex>
      varying vec2 p;
      uniform float time;
      void main(){
        p=uv-.5;
        vec4 eye=modelViewMatrix*instanceMatrix[3];
        eye.xy+=position.xy*vec2(.52,.55+.045*sin(10.*time+float(gl_InstanceID)));
        gl_Position=projectionMatrix*eye;
        #include <logdepthbuf_vertex>
      }`,
    fragmentShader:`
      #include <logdepthbuf_pars_fragment>
      varying vec2 p;
      uniform float power;
      void main(){
        #include <logdepthbuf_fragment>
        float core=1.-smoothstep(.04,.11,length(p*vec2(2.15+p.y*6.,1.)));
        float glow=pow(max(0.,1.-2.*length(p)),3.);
        gl_FragColor=vec4(vec3(1.,.44,.065)*glow*(.32+power)+vec3(1.,.81,.38)*core,1.);
      }`
  }),flames.length);
  halo.renderOrder = 1;
  flames.forEach((point,i)=>halo.setMatrixAt(i,new THREE.Matrix4().makeTranslation(point)));
  light.add(halo);
  return (amount,time)=>{
    dusk.visible = shaft.visible = amount>0;
    power.value = amount;
    halo.material.uniforms.time.value = time;
  };
}

// One depth-tested draw for the entire flurry. Flakes fall in world space
// so the player can walk through them without dragging the snow along.
function snowfall(group) {
  const geometry = new THREE.BufferGeometry();
  const positions = new Float32Array(540*3);
  for (let i=0;i<positions.length;i++) positions[i] = Math.random();
  geometry.setAttribute('position',new THREE.BufferAttribute(positions,3));
  const uniforms = {time:{value:0},amount:{value:0}};
  const flakes = new THREE.Points(geometry,new THREE.ShaderMaterial({
    uniforms,transparent:true,depthWrite:false,
    vertexShader:`
      #include <common>
      #include <logdepthbuf_pars_vertex>
      uniform float time,amount;
      varying float opacity;
      void main(){
        float t = time*(.7+.6*position.x);
        vec3 p = (position-.5)*vec3(7.,0.,4.);
        p.x += .19*sin(1.8*t+position.z*30.);
        p.y = 4.*fract(position.y-.15*t);
        vec4 eye = modelViewMatrix*vec4(p,1.);
        gl_Position = projectionMatrix*eye;
        gl_PointSize = clamp((6.+12.*position.y)/max(.2,-eye.z),1.,10.);
        opacity = amount*.86*smoothstep(.4,1.25,p.y)*smoothstep(.25,1.,-eye.z);
        #include <logdepthbuf_vertex>
      }`,
    fragmentShader:`
      #include <logdepthbuf_pars_fragment>
      varying float opacity;
      void main(){
        #include <logdepthbuf_fragment>
        float edge = length(gl_PointCoord-.5);
        gl_FragColor = vec4(.94,.98,1.,opacity*(1.-smoothstep(.15,.5,edge)));
      }`
  }));
  flakes.name = 'Memorial snowfall';
  flakes.frustumCulled = false;
  const layer = new THREE.Group();
  layer.renderOrder = 101;
  layer.add(flakes);
  group.add(layer);
  return (amount,time)=>{
    flakes.visible = amount>0;
    uniforms.amount.value = amount;
    uniforms.time.value = time;
  };
}

// Keep the rest pose and candle placement authored in waddle-on.blend.
function bindTribute(group) {
  const heads = ['L','R'].map(side=>{
    const head = group.getObjectByName('Head_'+side);
    const eyes = ['L','R'].map(id=>{
      const eye = head.getObjectByName('Eye_'+side+id);
      return {eye,open:eye.scale.y};
    });
    return {head,rest:head.rotation.x,eyes};
  });
  const flames = [];
  group.traverse(part=>{
    if (part.isMesh) part.material.toneMapped = false;
    if (part.name.startsWith('Flame_')) {
      flames.push(group.worldToLocal(part.getWorldPosition(new THREE.Vector3())));
    }
  });
  const meshes = ['Plaque','Island'].flatMap(name=>
    group.getObjectByName(name).getObjectsByProperty('isMesh',true));
  function bow(amount) {
    for (const {head,rest,eyes} of heads) {
      head.rotation.x = rest+.62*amount;
      for (const {eye,open} of eyes) eye.scale.y = open*(1-.94*amount);
    }
  }
  return {flames,meshes,bow};
}

export function createMemorial(group,camera,controls,signal,clock,collision) {
  group.name = 'Waddle on';
  group.position.copy(vigil);
  group.rotation.y = yaw;
  group.visible = false;
  const {bow,flames,meshes} = bindTribute(group);
  const snow = snowfall(group);
  const lighting = candlelight(group,flames);
  const focus = {action:'pay respects',meshes};
  const target = new THREE.Sphere(group.localToWorld(new THREE.Vector3(0,.85,.19)),.74);
  const sample = new THREE.Vector3();
  const {smoothstep} = THREE.MathUtils;
  let start, soundtrack, reduced;
  function pose(t) {
    const darkness = smoothstep(t,0,2)-smoothstep(t,7,9);
    const nod = smoothstep(t,2,3)-smoothstep(t,7,8.6);
    lighting(darkness,reduced ? 0 : t);
    bow(reduced ? .32*darkness : nod);
    snow(reduced ? 0 : darkness,t);
  }
  function finish() {
    if (start===undefined) return;
    clock.stop(advance);
    start = undefined;
    clock.ambientPaused = false;
    soundtrack?.setMemorialActive?.(false);
    soundtrack = null;
    pose(0);
  }
  function advance(now) {
    const t = (now-start)/1000;
    if (t>=9) finish();
    else pose(t);
    return true;
  }
  controls.register((ray,pointer)=>{
    if (!group.visible || start!==undefined || camera.position.distanceTo(target.center)>4.6) return;
    ray.setFromCamera(pointer,camera);
    if (!ray.ray.intersectSphere(target,sample)) return;
    const distance = ray.ray.origin.distanceTo(sample);
    for (let d=.08;d<distance;d+=.08) {
      ray.ray.at(d,sample);
      if (!collision.gap(sample.x,sample.z,-Infinity,sample.y,.02)) return;
    }
    return focus;
  },()=>{
    start = performance.now();
    reduced = globalThis.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    soundtrack = controls.tour.querySelector('noms-tour-soundtrack');
    soundtrack?.setMemorialActive?.(true);
    clock.ambientPaused = true;
    clock.start(advance);
  });
  pose(0);
  document.addEventListener('visibilitychange',()=>{if (document.hidden) finish();},{signal});
  signal.addEventListener('abort',finish,{once:true});
  return {group,update(walk){
    group.visible = walk?.[0]>=.999 && camera.position.distanceTo(vigil)<28;
    if (!group.visible || camera.position.distanceTo(vigil)>10) finish();
  }};
}
