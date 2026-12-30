import * as THREE from 'three';

const PREFIX = 'Fresh Pot Coffee · ';
const SHOP_YAW = THREE.MathUtils.degToRad(-155);

// Measured from fresh-pot-coffee.glb in stage-local coordinates
// (origin at hero carafe resting base, +X = right along counter, +Y = up, +Z = toward visitor).
const SPOUT_LOCAL = new THREE.Vector3(-0.1227, 0.2451, -0.0087);
const MUG_INNER_BOTTOM_Y = -0.024;
const MUG_FULL_Y = 0.040;
const MUG_RIM_Y = 0.053;
const POUR_SPOUT_Y = MUG_RIM_Y + 0.185; // ~18.5 cm above rim for clean stream + clearance over neighboring mugs
const POUR_TILT_Z = 0.84; // ~48 deg counter-clockwise tips the -X spout cleanly into each mug
const REST_RETURN_START = 9.35;
const CLIP_DURATION = 10.15;

// The 4 existing stoneware mugs sitting on the walnut tray beside the warmer,
// timed to the 10-second "WHO WANTS COFFEE?!" audio clip.
export const POUR_STOPS = [
  { name: 'Terracotta', x: 0.2816, z: -0.0685, start: 0.20, pourStart: 0.55, pourEnd: 1.95, end: 2.25 },
  { name: 'Cream',      x: 0.4017, z:  0.0714, start: 2.25, pourStart: 2.60, pourEnd: 3.85, end: 4.15 },
  { name: 'Sage',       x: 0.5016, z: -0.0885, start: 4.15, pourStart: 4.55, pourEnd: 6.35, end: 6.65 },
  { name: 'Slate',      x: 0.6018, z:  0.0413, start: 6.65, pourStart: 7.05, pourEnd: 9.05, end: 9.35 },
];

const CLAMP = (x) => THREE.MathUtils.clamp(x, 0, 1);
const SMOOTH = THREE.MathUtils.smoothstep;

function named(root, name) {
  let found;
  root.traverse((obj) => { if (obj.userData.name === name) found = obj; });
  return found;
}

function makeRng(seed = 2026) {
  let s = seed >>> 0;
  return () => ((s = (Math.imul(1664525, s) + 1013904223) >>> 0) / 4294967296);
}

// Compute heroPivot position so the rotated carafe spout tip lands at (spoutX, spoutY, spoutZ).
function pivotForSpout(out, spoutX, spoutY, spoutZ, tiltZ) {
  const c = Math.cos(tiltZ);
  const s = Math.sin(tiltZ);
  const rx = SPOUT_LOCAL.x * c - SPOUT_LOCAL.y * s;
  const ry = SPOUT_LOCAL.x * s + SPOUT_LOCAL.y * c;
  out.set(spoutX - rx, spoutY - ry, spoutZ - SPOUT_LOCAL.z);
  return out;
}

// Compute the actual spout tip position in stage-local coordinates from a heroPivot pose.
function spoutFromPivot(out, pivotPos, tiltZ) {
  const c = Math.cos(tiltZ);
  const s = Math.sin(tiltZ);
  out.set(
    pivotPos.x + SPOUT_LOCAL.x * c - SPOUT_LOCAL.y * s,
    pivotPos.y + SPOUT_LOCAL.x * s + SPOUT_LOCAL.y * c,
    pivotPos.z + SPOUT_LOCAL.z,
  );
  return out;
}

// Group the opaque carafe parts and borosilicate glass decanter under a single pickable
// target so highlight, raycast, and animation move the entire carafe as one unit.
function install(room) {
  const carafe = named(room, PREFIX + 'Carafe');
  const glass = named(room, PREFIX + 'Carafe · Glass');
  if (!carafe || !glass || carafe.children.includes(glass)) return;
  const parent = carafe.parent;
  if (!parent) return;
  const box = new THREE.Box3().setFromObject(carafe).union(new THREE.Box3().setFromObject(glass));
  const origin = box.getCenter(new THREE.Vector3());
  origin.y = box.min.y;
  const group = new THREE.Group();
  group.userData.name = PREFIX + 'Carafe';
  group.position.copy(origin);
  parent.add(group);
  carafe.userData.name = PREFIX + 'Carafe · Body';
  glass.userData.name = PREFIX + 'Carafe · Glass';
  group.attach(carafe);
  group.attach(glass);
}

function pourFreshPot(target, room) {
  const carafeNode = target.node;
  const carafeParent = carafeNode.parent;
  const carafeMatrix = carafeNode.matrix.clone();

  room.updateMatrixWorld(true);
  const carafeBox = new THREE.Box3().setFromObject(carafeNode);
  const baseWorld = carafeBox.getCenter(new THREE.Vector3());
  baseWorld.y = carafeBox.min.y;

  const stage = new THREE.Group();
  stage.name = 'Fresh Pot Coffee stage';
  stage.position.copy(baseWorld);
  stage.rotation.y = SHOP_YAW;
  room.add(stage);
  stage.updateMatrixWorld(true);

  const heroPivot = new THREE.Group();
  stage.add(heroPivot);
  heroPivot.attach(carafeNode);

  const disposable = [];
  const rand = makeRng(4207);

  // 1. Rising dark-coffee liquid fills inside the 4 existing stoneware mugs on the walnut tray
  const liquidGeo = new THREE.CircleGeometry(0.0385, 20);
  liquidGeo.rotateX(-Math.PI / 2);
  const liquidMat = new THREE.MeshBasicMaterial({ color: 0x241107 });
  const cremaGeo = new THREE.RingGeometry(0.028, 0.0375, 20);
  cremaGeo.rotateX(-Math.PI / 2);
  const cremaMat = new THREE.MeshBasicMaterial({
    color: 0x6b3c1c,
    transparent: true,
    opacity: 0.55,
    depthWrite: false,
  });
  disposable.push(liquidGeo, liquidMat, cremaGeo, cremaMat);

  const fillsGroup = new THREE.Group();
  fillsGroup.name = 'Mug coffee fills';
  stage.add(fillsGroup);

  const fills = POUR_STOPS.map((stop) => {
    const holder = new THREE.Group();
    const surface = new THREE.Mesh(liquidGeo, liquidMat);
    const crema = new THREE.Mesh(cremaGeo, cremaMat);
    crema.position.y = 0.0008;
    holder.add(surface, crema);
    holder.position.set(stop.x, MUG_INNER_BOTTOM_Y, stop.z);
    holder.visible = false;
    fillsGroup.add(holder);
    return { stop, holder };
  });

  // 2. Smooth glossy coffee pour stream connecting the carafe spout tip to the active mug's coffee surface
  const streamGeo = new THREE.CylinderGeometry(0.0045, 0.0075, 1, 10);
  streamGeo.translate(0, -0.5, 0);
  const streamMat = new THREE.MeshBasicMaterial({ color: 0x291207 });
  disposable.push(streamGeo, streamMat);
  const pourStream = new THREE.Mesh(streamGeo, streamMat);
  pourStream.name = 'Coffee pour stream';
  pourStream.visible = false;
  stage.add(pourStream);

  // 3. Gentle rising steam wisps from filled mugs
  const STEAM_COUNT = 28;
  const steamGeo = new THREE.IcosahedronGeometry(0.024, 1);
  const steamMat = new THREE.MeshBasicMaterial({
    color: 0xf7f2e7,
    transparent: true,
    opacity: 0.28,
    depthWrite: false,
  });
  disposable.push(steamGeo, steamMat);
  const steamMesh = new THREE.InstancedMesh(steamGeo, steamMat, STEAM_COUNT);
  steamMesh.name = 'Coffee steam';
  steamMesh.frustumCulled = false;
  steamMesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  steamMesh.visible = false;
  stage.add(steamMesh);

  const steamSeeds = Array.from({ length: STEAM_COUNT }, (_, i) => ({
    mugIdx: i % POUR_STOPS.length,
    offset: rand(),
    speed: 0.38 + rand() * 0.28,
    swirl: (rand() - 0.5) * 0.028,
    phase: rand() * Math.PI * 2,
    scale: 0.65 + rand() * 0.75,
  }));

  const restPos = new THREE.Vector3(0, 0, 0);
  const fromPivot = new THREE.Vector3();
  const toPivot = new THREE.Vector3();
  const spoutPos = new THREE.Vector3();
  const targetSurface = new THREE.Vector3();
  const streamDir = new THREE.Vector3();
  const downVec = new THREE.Vector3(0, -1, 0);
  const tempQuat = new THREE.Quaternion();
  const dummy = new THREE.Object3D();

  function draw(t, seconds) {
    const reduced = !Number.isFinite(seconds);
    const s = reduced ? 8.2 : Math.max(0, seconds);

    // Compute fill level [0..1] for each of the 4 existing stoneware mugs
    const fillLevels = fills.map(({ stop, holder }) => {
      const level = reduced ? 1 : CLAMP((s - stop.pourStart) / (stop.pourEnd - stop.pourStart));
      holder.visible = level > 0.005;
      if (holder.visible) {
        const y = THREE.MathUtils.lerp(MUG_INNER_BOTTOM_Y, MUG_FULL_Y, level);
        const radiusScale = THREE.MathUtils.lerp(0.93, 1.0, level);
        holder.position.set(stop.x, y, stop.z);
        holder.scale.set(radiusScale, 1, radiusScale);
      }
      return level;
    });

    // Determine carafe pose and active pouring state
    let tiltZ = 0;
    let activePourIdx = -1;
    let pourStrength = 0;

    if (reduced) {
      // Static mid-pour showcase over the 4th existing mug with all 4 mugs filled
      tiltZ = POUR_TILT_Z;
      const last = POUR_STOPS[POUR_STOPS.length - 1];
      pivotForSpout(heroPivot.position, last.x, POUR_SPOUT_Y, last.z, tiltZ);
      heroPivot.rotation.set(0, 0, tiltZ);
      activePourIdx = POUR_STOPS.length - 1;
      pourStrength = 1;
    } else if (s < POUR_STOPS[0].start) {
      // Initial lift preparation on the warmer
      const lift = SMOOTH(s, 0, POUR_STOPS[0].start);
      heroPivot.position.set(0, 0.05 * lift, 0);
      heroPivot.rotation.set(0, 0, 0);
    } else if (s < REST_RETURN_START) {
      // Find which of the 4 existing mugs we are gliding to or pouring into
      let idx = 0;
      for (let i = 0; i < POUR_STOPS.length; i++) {
        if (s >= POUR_STOPS[i].start) idx = i;
      }
      const stop = POUR_STOPS[idx];
      const prev = idx > 0 ? POUR_STOPS[idx - 1] : null;

      // Smooth glide from previous stop (or warmer) into position over this mug
      const glide = SMOOTH(s, stop.start, stop.pourStart);
      const pourIn = SMOOTH(s, stop.pourStart - 0.08, stop.pourStart + 0.16);
      const pourOut = 1 - SMOOTH(s, stop.pourEnd - 0.14, stop.pourEnd + 0.12);
      pourStrength = CLAMP(pourIn * pourOut);

      // Gentle playful bob on the final mug's climactic "WHO WANTS COFFEE?!"
      const finalBob = idx === 3 && pourStrength > 0.2
        ? Math.sin(s * 14) * 0.012 * pourStrength
        : 0;
      tiltZ = THREE.MathUtils.lerp(0.14, POUR_TILT_Z, pourStrength) + finalBob * 1.4;

      if (prev) {
        pivotForSpout(fromPivot, prev.x, POUR_SPOUT_Y + 0.04, prev.z, 0.14);
        fromPivot.y = Math.max(0.16, fromPivot.y);
      } else {
        fromPivot.copy(restPos);
        fromPivot.y = 0.05;
      }
      pivotForSpout(toPivot, stop.x, POUR_SPOUT_Y + finalBob, stop.z, tiltZ);
      toPivot.y = Math.max(0.14, toPivot.y);

      heroPivot.position.lerpVectors(fromPivot, toPivot, glide);
      // Slight upward arc while gliding between mugs
      heroPivot.position.y += Math.sin(glide * Math.PI) * (prev ? 0.045 : 0.08);
      heroPivot.rotation.set(0, 0, tiltZ);

      if (pourStrength > 0.15) activePourIdx = idx;
    } else {
      // Smoothly level out high above the mugs and set the carafe back onto the glowing warmer
      const ret = SMOOTH(s, REST_RETURN_START, CLIP_DURATION);
      const last = POUR_STOPS[POUR_STOPS.length - 1];
      tiltZ = THREE.MathUtils.lerp(0.14, 0, ret);
      pivotForSpout(fromPivot, last.x, POUR_SPOUT_Y, last.z, 0.14);
      fromPivot.y = Math.max(0.16, fromPivot.y);
      heroPivot.position.lerpVectors(fromPivot, restPos, ret);
      heroPivot.position.y += Math.sin(ret * Math.PI) * 0.11;
      heroPivot.rotation.set(0, 0, tiltZ);
    }

    // Update glossy dark coffee pour stream from exact rotated spout tip to mug liquid surface
    if (activePourIdx >= 0 && pourStrength > 0.15) {
      const stop = POUR_STOPS[activePourIdx];
      const level = fillLevels[activePourIdx];
      const liquidY = THREE.MathUtils.lerp(MUG_INNER_BOTTOM_Y, MUG_FULL_Y, level);
      spoutFromPivot(spoutPos, heroPivot.position, tiltZ);
      targetSurface.set(stop.x, liquidY, stop.z);
      streamDir.subVectors(targetSurface, spoutPos);
      const dist = streamDir.length();
      if (dist > 0.02) {
        pourStream.visible = true;
        pourStream.position.copy(spoutPos);
        tempQuat.setFromUnitVectors(downVec, streamDir.normalize());
        pourStream.quaternion.copy(tempQuat);
        const thickness = 0.65 + 0.45 * pourStrength;
        pourStream.scale.set(thickness, dist, thickness);
      } else {
        pourStream.visible = false;
      }
    } else {
      pourStream.visible = false;
    }

    // Update gentle rising steam wisps from each mug that has hot coffee
    const anyFilled = fillLevels.some((lvl) => lvl > 0.05);
    steamMesh.visible = anyFilled;
    if (anyFilled) {
      let count = 0;
      for (let i = 0; i < STEAM_COUNT; i++) {
        const seed = steamSeeds[i];
        const lvl = fillLevels[seed.mugIdx];
        if (lvl <= 0.08) continue;
        const stop = POUR_STOPS[seed.mugIdx];
        const cycle = reduced ? (seed.offset * 0.75 + 0.12) : ((s * seed.speed + seed.offset) % 1);
        const puff = Math.sin(cycle * Math.PI) * seed.scale * Math.min(1, lvl * 1.4);
        if (puff <= 0.05) continue;
        dummy.position.set(
          stop.x + Math.sin(s * 2.0 + seed.phase + cycle * 3.5) * seed.swirl * (1 + cycle * 1.8),
          MUG_RIM_Y + 0.015 + cycle * 0.22,
          stop.z + Math.cos(s * 1.8 + seed.phase + cycle * 3.5) * seed.swirl * (1 + cycle * 1.8),
        );
        dummy.rotation.set(cycle * 1.5, seed.phase, cycle);
        dummy.scale.setScalar(puff);
        dummy.updateMatrix();
        steamMesh.setMatrixAt(count++, dummy.matrix);
      }
      steamMesh.count = count;
      steamMesh.instanceMatrix.needsUpdate = true;
    }

    return reduced;
  }

  function finish() {
    if (carafeNode && carafeParent) {
      carafeParent.add(carafeNode);
      carafeNode.matrix.copy(carafeMatrix);
      carafeNode.matrix.decompose(carafeNode.position, carafeNode.quaternion, carafeNode.scale);
    }
    stage.removeFromParent();
    for (const item of disposable) item.dispose();
  }

  return { draw, finish };
}

export const coffeeShop = {
  prefix: PREFIX,
  install,
  props: [{
    name: 'Carafe',
    action: 'ask who wants coffee',
    audio: 'freshPotCoffeeUrl',
    label: 'WHO WANTS COFFEE?! I just made a fresh pot of coffee!',
    animate: pourFreshPot,
  }],
};
