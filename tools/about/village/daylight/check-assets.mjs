// Verify complete bakes, world-space bounds and consistent display lighting.
import { NodeIO } from '@gltf-transform/core';
import { ALL_EXTENSIONS } from '@gltf-transform/extensions';
import { MeshoptDecoder } from 'meshoptimizer';
import { readFile, writeFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { treeCasterBytes } from '../trees/export-casters.mjs';
import { treePlantings } from '../trees/plantings.mjs';
import assert from 'node:assert/strict';
const base = 'assets/models/terraced-village/daylight';
const config = JSON.parse(await readFile(`${base}/lighting.json`));
const layout = JSON.parse(await readFile('assets/models/terraced-village/layout.json'));
await MeshoptDecoder.ready;
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({ 'meshopt.decoder': MeshoptDecoder });
const reports = [];
const kitchenAtlasSizes = {
  architecture: [2048, 2048],
  details: [2048, 2048],
  island: [2048, 2048],
  cookbook: [1320, 840],
  screen: [1120, 700],
  pastry: [2048, 1024],
  keyboard: [1536, 576],
  station: [1536, 1536],
  appliances: [2048, 2048],
  worktops: [1024, 1024],
  breadboard: [768, 768],
  perimeter: [2048, 2048],
};
const bedroomAtlasSizes = {
  architecture: [2048, 2048],
  details: [2048, 2048],
  textiles: [2048, 2048],
  workbench: [1024, 1024],
  curtains: [1024, 1024],
  collection: [1024, 1024],
  prints: [1448, 1086],
  plaster: [1024, 1024],
  smallprops: [1024, 1024],
  flooring: [2048, 2048],
};
const archivedRooms = JSON.parse(await readFile('assets/models/terraced-village/models/terraced-village-blockout.sources.json'));
const archivedHashes = new Map(archivedRooms.map(room => [room.source, room.sha256]));
const wayside = JSON.parse(await readFile('assets/models/terraced-village/source/wayside-cottages.json'));
const glassRevision=createHash('sha256').update(await readFile('tools/about/village/daylight/glass.py')).digest('hex');
for (const id of [...layout.stops.map(s => s.id), 'world']) {
  const bytes = await readFile(`${base}/models/${id}.glb`);
  const receipt = JSON.parse(await readFile(`${base}/source/${id}-bake.json`));
  assert.equal(createHash('sha256').update(bytes).digest('hex'), receipt.packed_sha256, id);
  const doc = await io.readBinary(new Uint8Array(bytes));
  const root = doc.getRoot();
  assert.equal(root.listScenes().length, 1);
  assert.equal(root.listAnimations().length, 0);
  const triangles = root.listMeshes().flatMap(m => m.listPrimitives())
    .reduce((sum, p) => sum + (p.getIndices()?.getCount() ?? p.getAttribute('POSITION').getCount()) / 3, 0);
  assert.equal(triangles, receipt.triangles, id);
  const clear=root.listMaterials().filter(m=>m.getExtras().village_clear_glass || m.getName().startsWith('Village clear cottage glazing'));
  assert(clear.length>0,`${id}: missing clear glass`);
  for(const m of clear){
    assert.equal(m.getExtension('KHR_materials_transmission')?.getTransmissionFactor(),1, m.getName());
    assert.equal(m.getRoughnessFactor(),0,m.getName());
    assert(Math.abs((m.getExtension('KHR_materials_ior')?.getIOR()??1.5)-1.45)<1e-6,m.getName());
    assert.equal(m.getMetallicFactor(),0,m.getName());
    assert.equal(m.getAlphaMode(),'OPAQUE',m.getName()); // Transmission, not alpha-faded plastic.
    assert(!m.getNormalTexture() && !m.getMetallicRoughnessTexture(),m.getName());
    assert(!m.getExtension('KHR_materials_unlit'),m.getName());
    if (!m.getExtras().intentional_stained_glass) {
      // The Exchange exporter gives the shop and pantry glass a subtle blue tint.
      const color = m.getName() === 'Stock Pot · Glass' ? [0.95, 0.985, 1, 1] : [1, 1, 1, 1];
      assert.deepEqual(m.getBaseColorFactor(), color.map(Math.fround), m.getName());
    }
  }
  assert.equal(id==='world'?receipt.ground.glass_revision:receipt.glass_revision,glassRevision,id);
  if (id === 'world') {
    assert.equal(receipt.landscape.glass_revision, glassRevision);
    for (const {id} of wayside) assert(root.listNodes().some(n => n.getName() === 'Wayside glazing – ' + id), id);
    assert.equal(receipt.landscape.cottage_walls_refined, layout.neighborhood.houses.length + wayside.length,
      'Every cut cottage shell needs face-local lighting samples');
    assert.match(receipt.landscape.rock_geometry_sha256, /^[0-9a-f]{64}$/);
    assert.equal(receipt.ground.rock_geometry_sha256, receipt.landscape.rock_geometry_sha256,
      'The ground and landscape must use the same stone geometry and colors');
    const casterHash = createHash('sha256').update(await treeCasterBytes(await treePlantings())).digest('hex');
    assert.equal(receipt.ground.tree_casters_sha256, casterHash, 'Stale ground tree shadows');
    assert.equal(receipt.landscape.tree_casters_sha256, casterHash, 'Stale landscape tree shadows');
  }
  const unlit = root.listMaterials().filter(m => m.getExtension('KHR_materials_unlit') && !m.getExtras().preserve_artwork);
  if (id === 'library') {
    const screen = root.listMaterials().find(m => m.getName().includes('Nook luminous artwork'));
    assert(screen?.getExtension('KHR_materials_unlit'), 'The homework displays must retain their unlit artwork');
    assert.deepEqual(screen.getBaseColorTexture().getSize(), [2048, 2048]);
  }
  if (id === 'corporate-office') {
    assert.equal(receipt.plaster_samples, 2 * config.room_samples);
    const hash = createHash('sha256');
    hash.update(await readFile('tools/about/village/daylight/lunchroom.py'));
    hash.update(await readFile('tools/about/village/daylight/lunchroom_fittings.py'));
    hash.update(await readFile('tools/about/village/daylight/lunchroom_print.py'));
    hash.update(await readFile('assets/models/corporate-workspace-pantry/models/lunchroom-print.png'));
    assert.equal(receipt.lunchroom_revision, hash.digest('hex'));
    const print = root.listMaterials().find(m => m.getName().includes('Lunchroom · editors and pinned notes'));
    assert(print?.getExtension('KHR_materials_unlit'), 'The lunch notes and code must survive daylight packing');
    assert.deepEqual(print.getBaseColorTexture().getSize(), [2048, 2048]);
    const channel = 'TEXCOORD_' + print.getBaseColorTextureInfo().getTexCoord();
    const corners = [];
    for (const mesh of root.listMeshes()) {
      for (const primitive of mesh.listPrimitives().filter(p => p.getMaterial() === print)) {
        const uv = primitive.getAttribute(channel);
        for (let i = 0; i < uv.getCount(); i++) corners.push(uv.getElement(i, []));
      }
    }
    const panels = [[0,0,1024,560], [1024,0,1024,560], [0,560,1024,560],
      ...[0,1,2].map(i => [1024+i*336,560,336,300]), [8,1140,360,800], [384,1140,360,800]];
    for (const [x,y,w,h] of panels) {
      for (const u of [x+1, x+w-1]) for (const v of [y+1, y+h-1]) {
        assert(corners.some(([a,b]) => Math.abs(a*2048-u)<.2 && Math.abs(b*2048-v)<.2),
          'Missing lunchroom print panel');
      }
    }
    for (let desk = 0; desk < 3; desk++) for (let row = 0; row < 5; row++) {
      const y = 1126 + desk*305 + row*60;
      assert(corners.some(([u,v]) => Math.abs(u*2048-843)<.2 && v*2048>y && v*2048<y+60),
        'Missing keyboard print row');
    }
    const shell = root.listMaterials().find(m => m.getName().includes('Cooler · pale blue molded PET'));
    const fill = root.listMaterials().find(m => m.getName().includes('Cooler · drinking water'));
    assert(shell?.getAlphaMode() === 'BLEND' && shell.getBaseColorFactor()[3] < .5);
    assert(fill?.getExtension('KHR_materials_transmission')?.getTransmissionFactor() > .5);
  }
  if (id === 'office') {
    assert.equal(receipt.plaster_samples, 2 * config.room_samples);
    const art = root.listMaterials().filter(m => m.getExtras().preserve_artwork);
    const panels = ['Editor Left', 'Editor Center', 'Editor Right', 'Phone pantry list',
      'Printed cookery spines', 'Print RTX', 'Print Intel'];
    for (const name of panels) {
      const material = art.find(m => m.getName().includes(name));
      assert(material?.getExtension('KHR_materials_unlit'), name);
      const texture = material.getBaseColorTexture();
      assert(texture, name);
      if (name.startsWith('Editor ')) assert.deepEqual(texture.getSize(), [960, 600]);
      const attribute = 'TEXCOORD_' + material.getBaseColorTextureInfo().getTexCoord();
      const faces = root.listMeshes().flatMap(mesh => mesh.listPrimitives())
        .filter(p => p.getMaterial() === material);
      assert(faces.length > 0 && faces.every(p => p.getAttribute(attribute)), name);
      // Losing the authored UV layer during a Blender join can collapse a whole
      // display onto one pixel even when the image and UV accessor both exist.
      for (const primitive of faces) {
        const uv = primitive.getAttribute(attribute);
        const min = uv.getMin([]), max = uv.getMax([]);
        assert(max[0] - min[0] > .45 && max[1] - min[1] > .10, name);
      }
    }
    assert.equal(new Set(art.filter(m => m.getName().includes('Editor ')).map(m => m.getBaseColorTexture())).size, 3);
  }
  if (id === 'riverside-campsite') {
    for (const label of ['Water with blue-green shallows', 'Layered fire amber orange']) {
      const match = root.listMeshes().flatMap(mesh => mesh.listPrimitives())
        .filter(primitive => primitive.getMaterial()?.getName().includes(label));
      assert.equal(match.length, 1, label);
      const [primitive] = match;
      const tint = primitive.getAttribute('COLOR_0');
      assert(tint && !primitive.getAttribute('COLOR_1'), label);
      let colored = 0;
      for (let i = 0; i < tint.getCount(); i++) {
        const [red, green, blue] = tint.getElement(i, []);
        if (red !== green || green !== blue) colored++;
      }
      assert(colored > tint.getCount() * .95, label);
      if (label.startsWith('Layered fire')) {
        const material = primitive.getMaterial();
        assert(material.getExtension('KHR_materials_unlit'), label);
        assert.deepEqual(material.getEmissiveFactor(), [0, 0, 0], label);
      }
    }
  }
  if (id === 'brick-kitchen') {
    const recipe = root.listMaterials().find(m => m.getName().includes('Tomato ribbons printed pages'));
    assert.deepEqual(recipe?.getBaseColorTexture()?.getSize(), [1440, 900], 'Full-resolution loft recipe');
    const hopper = root.listMaterials().find(m => m.getName().includes('Low-reflection hopper acrylic'));
    assert.equal(hopper?.getExtension('KHR_materials_transmission')?.getTransmissionFactor(), 1);
    assert.deepEqual(hopper.getBaseColorFactor(), [1, 1, 1, 1]);
    assert.equal(hopper.getRoughnessFactor(), 0);
    assert(hopper.getExtension('KHR_materials_specular')?.getSpecularFactor() < .3, 'Hopper reflections obscure the coffee');
    const steel = root.listMaterials().find(m => m.getName().includes('Espresso satin stainless'));
    assert(steel && !steel.getExtension('KHR_materials_unlit') && !steel.getBaseColorTexture(), 'Live satin espresso panel');
    assert.equal(receipt.finish_samples, 4 * config.room_samples);
  }
  if (id === 'social-kitchen') {
    assert.equal(receipt.simmer_finish_samples, 2 * config.room_samples);
    for (const name of ['Clear architectural glazing', 'Neutral smoked appliance pane',
      'Clear crystal stemware', 'Polished crystal stems and feet']) {
      const material = root.listMaterials().find(m => m.getName().includes(name));
      assert.equal(material?.getExtension('KHR_materials_transmission')?.getTransmissionFactor(), 1, name);
      assert.equal(material.getRoughnessFactor(), 0, name);
    }
    const steel = root.listMaterials().find(m => m.getName().includes('Neutral satin stainless'));
    assert(steel && !steel.getExtension('KHR_materials_unlit'), 'Live neutral steel');
    for (const name of ['Warm appliance readouts', 'Printed induction markings', 'Ivory bowl porcelain']) {
      const material = root.listMaterials().find(m => m.getName().includes(name));
      assert(material && !material.getExtension('KHR_materials_unlit'), name);
    }
  }
  const textures = unlit.map(m => m.getBaseColorTexture()).filter(Boolean);
  if (id === 'garden') {
    assert.equal(receipt.garden_finish_samples, 2 * config.room_samples);
    assert(root.listNodes().some(n => n.getName() === 'Baked garden garden-planting'));
    const pastry = root.listMeshes().flatMap(m => m.listPrimitives())
      .filter(p => p.getMaterial()?.getName().includes('egg-washed butter crust'));
    assert(pastry.length && pastry.every(p => p.getAttribute('COLOR_0')), 'Missing croissant browning');
    for (const name of ['Drinks · pressed lemonade', 'Drinks · brewed amber tea']) {
      const liquid = root.listMaterials().find(m => m.getName().includes(name));
      assert(liquid?.getExtension('KHR_materials_transmission')?.getTransmissionFactor() > .7, name);
      assert(liquid.getRoughnessFactor() < .1, name);
    }
    // The optimizer can deduplicate these optically identical glass shaders.
    for (const name of ['Clear cottage glass', 'Clear picnic tumbler glass', 'Clear handblown dispenser glass']) {
      assert(Object.keys(receipt.glass.materials).some(material => material.includes(name)), name);
    }
  }
  if (['kitchen', 'bedroom', 'office', 'corporate-office', 'brick-kitchen', 'social-kitchen', 'garden'].includes(id)) {
    const sizes = {
      kitchen: kitchenAtlasSizes,
      bedroom: bedroomAtlasSizes,
      'brick-kitchen': {
        architecture: [2048, 2048], details: [2048, 2048], masonry: [2048, 2048], finishes: [768, 768],
      },
      'social-kitchen': {
        architecture: [2048, 2048], details: [2048, 2048], 'simmer-finishes': [1536, 1536],
      },
      garden: {
        architecture: [2048, 2048], details: [2048, 2048],
        'garden-finishes': [2048, 2048], 'garden-planting': [1024, 1024], 'garden-barbecue': [768, 768],
      },
      'corporate-office': {
        architecture: [2048, 2048], details: [2048, 2048], lunch: [1536, 1536], plaster: [1024, 1024],
      },
      office: {
        architecture: [2048, 2048], details: [2048, 2048], furniture: [2048, 2048],
        electronics: [2048, 2048], plaster: [1536, 1536],
      },
    }[id];
    assert.equal(unlit.length, Object.keys(sizes).length);
    assert.equal(receipt.atlases, unlit.length);
    for (const [name, size] of Object.entries(sizes)) {
      const material = unlit.find(m => m.getName() === 'Baked master lighting ' + name);
      assert.deepEqual(material?.getBaseColorTexture()?.getSize(), size, name);
    }
  } else if (id === 'world') {
    const baked=unlit.filter(material=>material.getName().startsWith('Baked '));
    assert.equal(baked.length,5,'Four ground tiles and the vertex-lit landscape');
    for(let tile=0;tile<4;tile++){
      const ground=baked.find(material=>material.getName()===`Baked master lighting ground ${tile}`);
      assert.deepEqual(ground?.getBaseColorTexture()?.getSize(),[2048,2048]);
    }
    const scenery=root.getDefaultScene().listChildren().find(node=>node.getExtras().villageScenery);
    assert(scenery,'Missing outdoor scenery in the world scene');
    const nodes=new Map();
    scenery.traverse(node=>nodes.set(node.getName(),node));
    for(const [name,walkable,alpha] of [
      ['Bluebell · shallow channel',false,'OPAQUE'],
      ['Bluebell footbridge · planks and timber frame',true,'OPAQUE'],
      ['Bluebell lookout · slatted picnic bench',true,'OPAQUE'],
      ['Bluebell crossing · daylight shadows',false,'BLEND'],
      ['Village hills · skyline groves',false,'MASK'],
    ]){
      const node=nodes.get(name);
      assert.equal(node?.getExtras().walkable,walkable,name);
      const mat=node.getMesh().listPrimitives()[0].getMaterial();
      assert(mat.getExtension('KHR_materials_unlit'),name);
      assert.equal(mat.getAlphaMode(),alpha,name);
    }
    for (const part of ['posts', 'rails']) {
      const fence = nodes.get('Village perimeter · ' + part);
      assert(fence?.getMesh() && fence.getExtras().walkable === false, 'Missing perimeter ' + part);
    }
    assert([...nodes.values()].some(node=>node.getExtension('EXT_mesh_gpu_instancing')),'Missing instanced tree canopy');
  } else {
    assert.equal(unlit.length, id === 'riverside-campsite' ? 3 : 2, id);
    assert.equal(textures.length, 2);
    for (const tex of textures) assert.deepEqual(tex.getSize(), [2048, 2048], id);
  }
  if (id === 'world') {
    if(layout.stone_paths){
      const bytes=await readFile(layout.stone_paths.geometry);
      const hash=createHash('sha256').update(bytes).digest('hex');
      assert.equal(receipt.ground.stone_path_geometry_sha256,hash);
      assert.equal(receipt.landscape.stone_path_geometry_sha256,hash);
      const paths=JSON.parse(await readFile(layout.stone_paths.verification));
      assert.equal(paths.sha256,hash);
      assert.equal(paths.cottage_walks_connected, wayside.length);
    }
    if(layout.vegetation){
      const hash=createHash('sha256').update(await readFile(layout.vegetation.geometry)).digest('hex');
      assert.equal(receipt.ground.vegetation_geometry_sha256,hash);
      assert.equal(receipt.landscape.vegetation_geometry_sha256,hash);
      const plants=JSON.parse(await readFile(layout.vegetation.verification));
      assert.equal(plants.sha256,hash);
      assert(plants.foliage_within_original_bounds && plants.paths_rooms_river_props_excluded);
      assert.equal(plants.groundcover_path_intrusions,0);
      assert(plants.finite_vertices_colors_and_unit_normals && plants.evergreen_undersides_closed && plants.petal_tops_face_sky);
      assert(plants.minimum_grass_center_path_clearance>plants.grass_envelope_radius);
    }
    if(layout.signage){
      const hash=createHash('sha256').update(await readFile(layout.signage.geometry)).digest('hex');
      assert.equal(receipt.ground.signage_geometry_sha256,hash);
      assert.equal(receipt.landscape.signage_geometry_sha256,hash);
      const signs=JSON.parse(await readFile(layout.signage.verification));
      assert.equal(signs.sha256,hash);
      assert(signs.street_positions_preserved && signs.non_sign_source_meshes_preserved && signs.noticeboard_positions_preserved && signs.direction_arrows_preserved);
      assert.deepEqual(signs.names,Object.fromEntries(layout.stops.map(s=>[s.id,s.title])));
      assert(signs.sign_mounts.every(m=>Object.entries(m).filter(([k])=>k.endsWith('clearance')).every(([,v])=>v>0)));
    }
    assert.deepEqual(receipt.ground.lighting, config);
    assert.deepEqual(receipt.landscape.lighting, config);
    assert(receipt.ground.full_world_occluders && receipt.landscape.full_world_occluders);
    assert(root.listMeshes().some(m => m.listPrimitives().some(p => p.getAttribute('COLOR_0'))));
  } else {
    if (id === 'kitchen') {
      const islandRevision = createHash('sha256')
        .update(await readFile(base + '/models/test-kitchen-original.blend'))
        .update(await readFile('tools/about/village/daylight/kitchen_island.py')).digest('hex');
      assert.equal(receipt.island_revision, islandRevision, 'Stale kitchen island');
      const sizing = await readFile('tools/about/village/daylight/kitchen_worktops.py');
      assert.equal(receipt.kitchen_worktops_revision, createHash('sha256').update(sizing).digest('hex'), id);
    }
    if (id === 'bedroom') {
      const source = await readFile('tools/about/village/daylight/bedroom_details.py');
      assert.equal(receipt.bedroom_revision, createHash('sha256').update(source)
        .update(await readFile('tools/about/village/daylight/bedroom_collection.py'))
        .update(await readFile('tools/about/village/daylight/bedroom_watches.py'))
        .update(await readFile(base + '/source/watch-dials.png'))
        .update(await readFile('tools/about/village/daylight/bedroom_props.py'))
        .update(await readFile('tools/about/village/daylight/bedroom_shoes.py'))
        .update(await readFile('tools/about/village/daylight/bedroom_shelf.py'))
        .update(await readFile('tools/about/village/daylight/bedroom_furnishings.py'))
        .update(await readFile('tools/about/village/daylight/bedroom_joinery.py'))
        .update(await readFile(base + '/source/bedroom-props.png')).digest('hex'), id);
      for (const prefix of ['Room · printed surfaces', 'Latte · poured milk and crema']) {
        const ink = root.listMaterials().find(m => m.getName().startsWith(prefix));
        assert.deepEqual(ink?.getBaseColorTexture()?.getSize(), [1536, 1024], prefix);
      }
      const finishes = root.listMeshes().flatMap(mesh => mesh.listPrimitives())
        .map(primitive => primitive.getMaterial()?.getName());
      for (const finish of ['Subaxia · black microfibre', 'Subaxia · fluorescent yellow', 'Subaxia · hot pink heel foam',
                            'Cabinet · satin stainless steel', 'Rope · flax tracer', 'Bench · warm ivory lid ink',
                            'Notebook · cream signatures', 'Notebook · mulberry grosgrain',
                            'Desk chair · heather topstitch', 'Window · satin nickel', 'Nightstand · satin brass pulls']) {
        assert(finishes.some(name => name?.startsWith(finish)), finish);
      }
      const pitcherInterior = root.listMaterials().find(m => m.getName().startsWith('Pitcher · brushed stainless interior'));
      assert.deepEqual(pitcherInterior?.getBaseColorTexture()?.getSize(), [96, 256], 'brushed pitcher wall');
      const pitcherExterior = root.listMaterials().find(m => m.getName().startsWith('Pitcher · polished stainless sheet'));
      assert(pitcherInterior.getExtras().village_coffee_shelf_reflection < pitcherExterior.getExtras().village_coffee_shelf_reflection, 'sheltered interior finish');
      const satin = root.listMaterials().find(m => m.getName().startsWith('Cabinet · satin stainless steel'));
      assert(!satin.getExtension('KHR_materials_anisotropy'), 'satin needs an isotropic browser finish');
      const dial = root.listMaterials().find(m => m.getName().startsWith('Watch · six printed dials'));
      assert.deepEqual(dial?.getBaseColorTexture()?.getSize(), [1536, 1024], 'six watch faces');
      const tiles = new Set();
      const uvAttribute = 'TEXCOORD_' + dial.getBaseColorTextureInfo().getTexCoord();
      for (const mesh of root.listMeshes()) {
        for (const primitive of mesh.listPrimitives().filter(p => p.getMaterial() === dial)) {
          const uv = primitive.getAttribute(uvAttribute);
          assert(uv, 'watch face texture coordinates');
          for (let i = 0; i < uv.getCount(); i++) {
            const [u, v] = uv.getElement(i, []);
            tiles.add(Math.floor(u * 3) + 3 * Math.floor(v * 2));
          }
        }
      }
      assert.deepEqual([...tiles].sort(), [0, 1, 2, 3, 4, 5], 'all six printed faces reach the tour');
    }
    if (id === 'supermarket') {
      const filter = await readFile('tools/about/village/daylight/shelf_lighting.py');
      assert.equal(receipt.shelf_lighting_revision, createHash('sha256').update(filter).digest('hex'));
      assert(receipt.smoothed_shelf_faces > 0, 'Missing Pantry shelf lighting');
      for (const panel of ['Aisle center divider', 'Asian shelving solid back', 'Cold case interior']) {
        assert(receipt.shelf_lighting_panels.includes(panel), panel);
      }
    }
    assert.deepEqual(receipt.lighting, config, id);
    assert(receipt.world_coordinates && receipt.penguini, id);
    const master = layout.stops.find(stop => stop.id === id).master;
    assert(receipt.source_hashes[master], id);
    for (const [path, hash] of Object.entries(receipt.source_hashes)) {
      // An unchanged room may have been lit with a neighbor from the archived
      // world. The room itself must always match its current editable master.
      if (path !== master && archivedHashes.get(path) === hash) continue;
      assert.equal(createHash('sha256').update(await readFile(path)).digest('hex'), hash, path);
    }
  }
  reports.push({ id, bytes: bytes.length, triangles, baked_materials: id === 'riverside-campsite' ? textures.length : unlit.length, clear_glass_materials:clear.length,
    texture_dimensions: textures.map(t => t.getSize()), sha256: receipt.packed_sha256 });
}
await writeFile(`${base}/source/asset-verification.json`, JSON.stringify({
  models: 12, shared_world: true, original_source_hashes_verified: true,
  consistent_lighting: true, diffuse_materials_display_baked: true,
  realtime_shadow_maps_required: false, assets: reports,
}, null, 2) + '\n');
console.log('DAYLIGHT_ASSETS_CHECK_PASS', reports.length);
