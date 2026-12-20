// Three.js renders a single baked world. Rust owns navigation, timing, scrolling,
// text, loading/fallback decisions and the lifetime of this adapter.
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'meshoptimizer/meshopt_decoder.module.js';
import { createCoffeeShelfReflection } from '../village/coffee-shelf-reflection.js';
import { configureClearGlass } from '../village/clear-glass.js';
import { createRoomPreparation, createStreamDecoder } from './village-room-preparation.js';
import { createRoomStream } from './village-stream.js';
import { createWalkingTurn, frameCamera } from './village-camera.js';

import {createPerimeter} from '../village/perimeter.js';
import {createCollisionMap} from './village-collision.js';
import { createExploreControls } from './explore-tap.js';
import { createExploreOutline } from './explore-outline.js';

import { createMascotClock } from './village-mascot.js';
import { readingNook, createReading, withDeskCollision } from './owlfredo-reading.js';
import { cookout, createGrilling, withGrillCollision } from './terrimisu-grill.js';
import { bakery, createBaking, withBakeryCollision } from './pandacotta-baking.js';
import { garden, createGardening, withGardenCollision } from './cattatouille-garden.js';
import { bank, createFishing } from './penguini-fishing.js';
import { vigil, createWaddleOn, withWaddleOnCollision } from './village-waddle-on.js';
import { breadTable, withBreadTableCollision } from './bread-table.js';
import { createFallingBread } from './village-bread.js';
import { createVillageCat } from './village-cat.js';
import { createUnmeltedInteraction } from './village-unmelted.js';
import { createChilliJamInteraction } from './village-chilli-jam.js';
import { createStockPotInteraction } from './village-stock-pot.js';
import { createKitchenInteraction } from './village-kitchens.js';
import { createSauceInteraction } from './village-sauce.js';
import { createVillageExteriors } from './village-exteriors.js';
import { createInteriorStream } from './village-interiors.js';
import { createFirstPersonCamera } from './village-walk.js';

export function createVillage(canvas,catalog) {
 const renderer=new THREE.WebGLRenderer({canvas,antialias:true,logarithmicDepthBuffer:true,powerPreference:'high-performance'});
 renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.AgXToneMapping;renderer.shadowMap.enabled=false;renderer.transmissionResolutionScale=1;
 renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.5));
 const camera=new THREE.PerspectiveCamera(60,1,.08,650),scene=new THREE.Scene();scene.background=new THREE.Color('#c6e0ed');scene.fog=new THREE.Fog('#c6e0ed',100,300);
 const sky=new THREE.Mesh(new THREE.SphereGeometry(480,24,12),new THREE.ShaderMaterial({side:THREE.BackSide,depthWrite:false,toneMapped:false,uniforms:{top:{value:new THREE.Color('#70b6e1')},bottom:{value:new THREE.Color('#e4edcf')}},vertexShader:'varying vec3 v; void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec3 v;uniform vec3 top;uniform vec3 bottom;void main(){float h=smoothstep(-.05,.65,normalize(v).y);gl_FragColor=vec4(mix(bottom,top,h),1.);\n#include <colorspace_fragment>\n}'}));scene.add(sky);
 let disposed=false,layout=null,environment=null;
 const shelfReflection=createCoffeeShelfReflection(renderer);
 const controllers=new Set(),roots=new Set();
 const visible = new Map(), previews = new Set();
 const notify=()=>{
   canvas.dataset.loadedModels=String(visible.size);
   canvas.dataset.previewModels=String(previews.size);
   canvas.dispatchEvent(new Event('villageassetready'));
 };
 async function fetchAsset(url,json=false,priority='auto'){
  if(disposed)throw new DOMException('Disposed','AbortError');
  const controller=new AbortController();controllers.add(controller);const timer=setTimeout(()=>controller.abort(),60000);
  try{const response=await fetch(url,{signal:controller.signal,priority});if(!response.ok)throw Error('Village asset unavailable');return await (json?response.json():response.arrayBuffer());}
  finally{clearTimeout(timer);controllers.delete(controller);}
 }
 const loader=new GLTFLoader().setMeshoptDecoder(MeshoptDecoder);
 function disposeRoot(root){const geometries=new Set(),materials=new Set(),textures=new Set();root.traverse(o=>{if(o.isInstancedMesh)o.dispose();if(o.geometry)geometries.add(o.geometry);for(const m of o.material?(Array.isArray(o.material)?o.material:[o.material]):[]){materials.add(m);for(const v of Object.values(m))if(v?.isTexture&&!v.isRenderTargetTexture)textures.add(v);}});geometries.forEach(g=>g.dispose());textures.forEach(t=>{t.source?.data?.close?.();t.dispose();});materials.forEach(m=>m.dispose());}
 let exteriors,firstPerson,bread,cat,sauce,chilliJam,unmelted,stockPot,solids,currentWalk,stream;
 const entry=catalog.initialStop ?? 0;
 const preparation = createRoomPreparation(renderer);
 const lifetime = new AbortController();
 const controls = createExploreControls(canvas, lifetime.signal, render);
 const outline = createExploreOutline(renderer, camera, lifetime.signal);
 function render() {
   if (disposed) return;
   renderer.render(scene, camera);
   const calls = renderer.info.render.calls;
   if (controls.focus) outline(controls.focus);
   return calls;
 }
 const streamLoader = new GLTFLoader().setMeshoptDecoder(createStreamDecoder(MeshoptDecoder, lifetime.signal));
 async function loadModel(slot, url, { preview = false, streamed = false, background = false } = {}) {
   const bytes = await fetchAsset(url, false, background ? 'low' : 'auto');
   if (disposed) throw new DOMException('Disposed', 'AbortError');
   const modelLoader = streamed ? streamLoader : loader;
   const { scene: root } = await modelLoader.parseAsync(bytes, new URL('.', new URL(url, document.baseURI)).href);
   if (disposed) { disposeRoot(root); throw new DOMException('Disposed', 'AbortError'); }
   roots.add(root);
   try {
     const materials = new Set();
     root.traverse(object => {
       if (object.isMesh) for (const material of [].concat(object.material)) materials.add(material);
     });
     const configureMaterials = () => {
       for (const material of materials) {
         if (material.isMeshBasicMaterial || material.transmission > 0) material.toneMapped = false;
         if (!preview) {
           configureClearGlass(material);
           shelfReflection.apply(material);
         }
       }
     };
     if (streamed) {
       await preparation.prepare(root, camera, scene, materials, configureMaterials);
     } else {
       configureMaterials();
     }
     if (disposed) throw new DOMException('Disposed', 'AbortError');
   } catch (error) {
     if (roots.delete(root)) disposeRoot(root);
     throw error;
   }
   if (slot === 'exteriors' || slot === 'mascot') return root;
   // Interiors have no story slot. Their stream controls visibility.
   if (slot === null) {
     root.visible = false;
     scene.add(root);
     return root;
   }
   // Both tiers use the same world coordinates. Replace them together between
   // draws, after the detailed materials are ready, then release the old tier.
   const prior = visible.get(slot);
   scene.add(root);
   visible.set(slot, root);
   if (preview) previews.add(slot); else previews.delete(slot);
   if (prior) {
     scene.remove(prior);
     roots.delete(prior);
     disposeRoot(prior);
   }
   canvas.dataset.residentModels=String(visible.size - Number(visible.has('world')));
 }
 async function openModel(slot, previewUrl) {
   if (previewUrl) {
     try {
       await loadModel(slot, previewUrl, { preview: true });
       return;
     } catch (error) {
       // Keep the opening complete even if a cached preview is unavailable.
       if (disposed) throw error;
     }
   }
   await loadModel(slot, slot === 'world' ? catalog.world : catalog.models[slot]);
 }
 const kitchens = [];
 const interiors = createInteriorStream(catalog.interiors,
   async (url, background, id) => {
     const root = await loadModel(null, url, { streamed: true, background });
     if (id === 'sauce' && !disposed) {
       // Bottle labels arrive with the interior. Walls stay in the opening world.
       sauce = createSauceInteraction([visible.get('world'), root], camera, controls, lifetime.signal);
       sauce?.update(currentWalk);
     } else if (id === 'chilli-jam' && !disposed) {
       chilliJam = createChilliJamInteraction([visible.get('world'), root], camera, controls, lifetime.signal);
       chilliJam?.update(currentWalk);
     } else if (id === 'stock-pot' && !disposed) {
       stockPot = createStockPotInteraction([visible.get('world'), root], camera, controls, lifetime.signal, render);
       stockPot?.update(currentWalk);
     } else if (id === 'unmelted' && !disposed) {
       unmelted = createUnmeltedInteraction([visible.get('world'), root], camera, controls, lifetime.signal,
         render);
       unmelted?.update(currentWalk);
     } else if (!disposed) {
       const reaction = createKitchenInteraction(id, [visible.get('world'), root], camera, controls,
         lifetime.signal, render);
       if (reaction) {
         kitchens.push(reaction);
         reaction.update(currentWalk);
       }
     }
     root.updateMatrixWorld();
     return root;
   },
   () => {
     // The stream marks the room visible only after load resolves. Recheck a
     // stationary visitor's crosshair then, even if they haven't moved.
     controls.refresh(false);
     render();
   });
 let loadingCat=false, catLoadFailed=false;
 async function loadCat(){
   loadingCat=true;
   try {
     const bytes=await fetchAsset(catalog.tabby);
     const gltf=await loader.parseAsync(bytes,new URL('.',new URL(catalog.tabby,document.baseURI)).href);
     const mesh=gltf.scene.getObjectByName('Tabby');
     const dancer=gltf.scenes.find(s=>s.name==='Chorus')?.getObjectByName('Dancer');
     if(disposed || !mesh?.isMesh || !mesh.geometry.hasAttribute('_part')){
       // The chorus and soloist share their material and texture.
       dancer?.geometry.dispose();
       disposeRoot(gltf.scene);
       if(disposed)return;
       throw Error('Missing tabby mesh or pose data');
     }
     cat=createVillageCat(scene,camera,controls,solids,render,sky,mesh,dancer?.geometry);
     cat.update(currentWalk);
     controls.refresh(false);
     if(mesh.visible) render();
   } catch(error) {
     if(!disposed){catLoadFailed=true;console.warn('Village cat could not load',error);}
   } finally {
     loadingCat=false;
   }
 }
 function updateInteractions(walk) {
   currentWalk = walk;
   for (const update of mascots) update(walk);
   if (!bread && walk?.length && camera.position.distanceTo(breadTable)<32) {
     bread=createFallingBread(layout.walk,camera,controls,lifetime.signal,mascotClock,solids);
     roots.add(bread.group);
     scene.add(bread.group);
   }
   bread?.update(walk);
   cat?.update(walk);
   sauce?.update(walk);
   chilliJam?.update(walk);
   unmelted?.update(walk);
   stockPot?.update(walk);
   for (const kitchen of kitchens) kitchen.update(walk);
   controls.refresh(false);
 }

 function renderMascots() {
   controls.refresh(false);
   render();
 }
 const mascotClock=createMascotClock(renderMascots);
 function nearbyMascot(name,position,create) {
   let activity, loading=false, retry=null;
   lifetime.signal.addEventListener('abort',()=>clearTimeout(retry),{once:true});
   async function load() {
     loading=true;
     try {
       const model = await loadModel('mascot',catalog[name],{background:true});
       if (disposed) return;
       activity = create(model,camera,controls,lifetime.signal,mascotClock,solids);
       roots.delete(model);
       roots.add(activity.group);
       scene.add(activity.group);
       activity.update(currentWalk);
       if (activity.group.visible) renderMascots();
     } catch (error) {
       if (disposed) return;
       console.warn(name+' could not load',error);
       // A stationary visitor may never trigger another camera draw.
       if (!activity) retry=setTimeout(()=>{
         retry=null;
         update(currentWalk);
       },15000);
     } finally {
       loading=false;
     }
   }
   function update(walk) {
     if (catalog[name] && walk?.length && !activity && !loading &&
         camera.position.distanceTo(position)<32 && retry===null) void load();
     activity?.update(walk);
   }
   return update;
 }
 const mascots = [nearbyMascot('penguini',bank,createFishing),
                  nearbyMascot('waddle-on',vigil,createWaddleOn),
                  nearbyMascot('cattatouille',garden,createGardening),
                  nearbyMascot('pandacotta',bakery,createBaking),
                  nearbyMascot('terrimisu',cookout,createGrilling),
                  nearbyMascot('owlfredo',readingNook,createReading)];
 const walkingTurn = createWalkingTurn();
 const previousView = new THREE.Matrix4();
 const api={
  ready:null,
  draw(progress,width,height,slot,openingDistance=0,look,walk){
   if(disposed||!stream)return false;
   if(renderer.domElement.clientWidth!==width||renderer.domElement.clientHeight!==height||canvas.dataset.cssSize!==`${width},${height}`){renderer.setSize(width,height,false);canvas.dataset.cssSize=`${width},${height}`;}
   const {backwards, offset} = walkingTurn(layout, progress);
   frameCamera(camera,layout,progress,width,height,slot,backwards,openingDistance,look,offset);
   firstPerson(camera,walk);
   exteriors.update(progress, openingDistance, walk?.[0] ?? 0);
   const nearbyInterior = interiors.update(camera.position, Boolean(walk?.length));
   if(!walk?.length) catLoadFailed=false;
   else if(catalog.tabby && !cat && !loadingCat && !catLoadFailed) void loadCat();
   updateInteractions(walk);
   const calls = render();
   const detail=stream.update(progress,backwards,walk?.length ? camera.position : null);
   const waiting=detail && !visible.has(detail.index) ? detail : null;
   preparation.update(!previousView.equals(camera.matrixWorld), Boolean(waiting),
     previews.has(detail?.index) || nearbyInterior);
   previousView.copy(camera.matrixWorld);
   canvas.dataset.waitingRoom=waiting ? String(waiting.index) : '';
   canvas.dataset.roomFailed=String(waiting?.state==='failed');
   canvas.dataset.progress=String(progress);canvas.dataset.renderer='three-village';canvas.dataset.ready='true';canvas.dataset.calls=String(calls);
   canvas.dataset.cameraEye=JSON.stringify(camera.position.toArray());canvas.dataset.projection=JSON.stringify(camera.projectionMatrix.elements);
   const index=Math.round(progress),projected=[];
   for(const vertex of layout.stops[index].framing.extrema){const p=new THREE.Vector3(...vertex).project(camera);projected.push([(p.x+1)*width/2,(1-p.y)*height/2]);}
   canvas.dataset.modelBounds=JSON.stringify([Math.min(...projected.map(p=>p[0])),Math.min(...projected.map(p=>p[1])),Math.max(...projected.map(p=>p[0])),Math.max(...projected.map(p=>p[1]))]);
   return true;
  },
  pauseStreaming(){
   controls.cancel();
   updateInteractions(null);
   stream?.pause();interiors.pause();preparation.pause();
  },
  dispose(){if(disposed)return;disposed=true;stream?.pause();interiors.pause();lifetime.abort();preparation.dispose();cat?.dispose();controllers.forEach(c=>c.abort());roots.forEach(disposeRoot);roots.clear();visible.clear();previews.clear();disposeRoot(sky);environment?.dispose();shelfReflection.dispose();renderer.dispose();canvas.dataset.ready='false';}
 };
 canvas.dataset.renderer='three-village';canvas.dataset.animations='0';canvas.dataset.residentModels='0';canvas.dataset.loadedModels='0';canvas.dataset.previewModels='0';canvas.dataset.bakedShadows='true';canvas.dataset.totalModels=String(catalog.models.length+1);canvas.dataset.ready='false';
 api.ready=(async()=>{
  try{
   const [villageLayout,collision,shells]=await Promise.all([
     fetchAsset(catalog.layout,true), fetchAsset(catalog.collision,true),
     loadModel('exteriors',catalog.exteriors),
   ]);
   layout=villageLayout;if(disposed)throw new DOMException('Disposed','AbortError');
   if(layout.stops.length!==catalog.models.length)throw Error('Village/story mismatch');
   const perimeter=createPerimeter(layout.walk.outline);
   exteriors=createVillageExteriors(layout,createCollisionMap(collision),shells);
   scene.add(exteriors.root);
   solids=exteriors;
   let walkingMap=withBreadTableCollision(solids);
   if (catalog['waddle-on']) walkingMap=withWaddleOnCollision(walkingMap);
   if (catalog.cattatouille) walkingMap=withGardenCollision(walkingMap);
   if (catalog.pandacotta) walkingMap=withBakeryCollision(walkingMap);
   if (catalog.owlfredo) walkingMap=withDeskCollision(walkingMap);
   if (catalog.terrimisu) walkingMap=withGrillCollision(walkingMap);
   firstPerson=createFirstPersonCamera(layout,perimeter,walkingMap);
   const settings=layout.lighting;renderer.toneMappingExposure=2**settings.exposure;
   scene.add(new THREE.HemisphereLight(new THREE.Color(...settings.sky_color),'#869956',settings.sky_strength));
   const sun=new THREE.DirectionalLight(new THREE.Color(...settings.sun_color),settings.sun_energy);sun.position.fromArray(settings.sun_direction_y_up);scene.add(sun);
   const outdoor=new THREE.Scene();outdoor.background=new THREE.Color(...settings.sky_color).multiplyScalar(settings.sky_strength);
   const ground=new THREE.Mesh(new THREE.PlaneGeometry(400,400),new THREE.MeshBasicMaterial({color:'#56842e'}));ground.rotation.x=-Math.PI/2;ground.position.y=-15;outdoor.add(ground);
   const generator=new THREE.PMREMGenerator(renderer);environment=generator.fromScene(outdoor,.04);scene.environment=environment.texture;generator.dispose();disposeRoot(ground);
   // The first stop is the Test Kitchen. Direct chapter links also open their
   // destination in detail; only background rooms can take the preview tier.
   const opening = new Map([['world', null], [0, null], [entry, null]]);
   layout.stops.forEach(({id}, i) => {
     if (!opening.has(i)) opening.set(i, catalog.previews?.[id]);
   });
   canvas.dataset.openingModels = String(opening.size);
   notify();
   // Limit simultaneous GLB decodes and image allocations on mobile. Each
   // worker takes its next room from the same iterator as it finishes.
   const pending = opening.entries();
   async function loadOpeningModels() {
     for (const [slot, url] of pending) {
       await openModel(slot, url);
       notify();
     }
   }
   await Promise.all(Array.from({length: Math.min(3, opening.size)}, loadOpeningModels));
   if(disposed)throw new DOMException('Disposed','AbortError');
   const detailedRooms = new Set(layout.stops.map((_, i) => i).filter(i => !previews.has(i)));
   stream=createRoomStream(layout.stops,entry,i=>loadModel(i, catalog.models[i], { streamed: true }),()=>{
     if(!disposed)notify();
   }, { detailedRooms, previews });
   return true;
  }catch(error){api.dispose();throw error;}
 })();
 // Attach a handler immediately; Rust also awaits the promise across wasm-bindgen.
 api.ready.catch(()=>{});
 return api;
}

export { mountReader } from './village-reader.js';
