import * as THREE from 'three';

const PREFIX = 'Just One More Slice · ';
const SHOP_YAW = THREE.MathUtils.degToRad(12);
const PASSES = 512;
const CUT_START = 3.3;
const BREAKUP_AT = 18.56;
const STROKE_HALF = 0.252;

// Shop-local offsets matching the authored pepperoni pizza and cutting board.
const PIZZA_SURFACE_Y = 1.052;
const TRAY_TOP_Y = 1.01066;
const BOARD_TOP_Y = 0.9846;
const CUTTER_REST_OFFSET = new THREE.Vector3(0.686 * 0.513, (0.985 + 0.012 * 0.513) - PIZZA_SURFACE_Y, 0.22 * 0.513);
const SMOOTH = THREE.MathUtils.smoothstep;
const CLAMP = (x) => THREE.MathUtils.clamp(x, 0, 1);

// Bit-reversed cut angles so each halving bisects existing slices cleanly up to 1,024 slices.
const CUT_ANGLES = [];
const CUT_DIRS = Array.from({ length: PASSES }, (_, idx) => {
  let angle = 0;
  for (let r = idx, half = 0.5; r; r >>= 1, half *= 0.5) angle += (r & 1) * half * Math.PI;
  const prev = CUT_ANGLES.at(-1) ?? 0;
  angle += Math.round((prev - angle) / Math.PI) * Math.PI;
  CUT_ANGLES.push(angle);
  const sign = idx % 2 === 0 ? 1 : -1;
  return new THREE.Vector4(Math.cos(angle) * sign, -Math.sin(angle) * sign, STROKE_HALF, 0);
});

const PEPPERONI_SPOTS = [
  [0.1748, -0.0312], [0.1407, -0.0989], [0.0939, -0.1487], [0.0237, -0.1715],
  [-0.0505, -0.165], [-0.1143, -0.1343], [-0.1605, -0.0754], [-0.1722, -0.0082],
  [-0.1605, 0.0642], [-0.1228, 0.1275], [-0.0585, 0.1645], [0.0115, 0.1768],
  [0.0839, 0.1512], [0.1335, 0.1041], [0.1726, 0.0399], [0.0771, 0.0523],
  [0.0919, -0.0162], [0.0515, -0.0736], [-0.0184, -0.0909], [-0.0769, -0.0512],
  [-0.0947, 0.0159], [-0.0514, 0.0734], [0.0194, 0.0955], [0.0028, 0.0019],
];

const BREAKUP_HEADER = `
uniform float breakup;
uniform int passCount;
uniform vec4 activePass;
uniform mat4 shopInverse;
bool brokenAway(vec3 point) {
  if (breakup <= 0.0) return false;
  if (breakup > 0.25) return true;
  vec2 delta = point.xz;
  float spoke = fract(atan(delta.y, delta.x) / 6.2831853) * 128.0;
  float delay = 0.012 + 0.54 * length(delta) + mod(floor(spoke) * 47.0, 127.0) * 0.0005;
  return breakup > delay + 0.020 * (1.0 - abs(fract(spoke) * 2.0 - 1.0));
}
`;

const GROOVE_FRAGMENT = `
vec2 offsetXZ = pizzaPoint.xz;
if (passCount > 0 && pizzaPoint.y > 0.995 && pizzaPoint.y < 1.095 && dot(offsetXZ, offsetXZ) < 0.068) {
  float grooveDist = 0.5;
  int done = passCount - int(activePass.w);
  float radius = length(offsetXZ);
  float angle = radius > 1e-6 ? fract(atan(-offsetXZ.y, offsetXZ.x) / 3.14159265) : 0.0;
  if (done > 0) {
    int base = int(exp2(floor(log2(float(done)) + 0.00001)) + 0.5);
    float sector = angle * float(base);
    int index = int(sector);
    int midpoint = 1;
    for (int bit = 1; bit < 512; bit *= 2) {
      if (bit >= base) break;
      midpoint = midpoint * 2 + (index & 1);
      index >>= 1;
    }
    float halfGap = abs(fract(sector) - 0.5);
    float nearest = 0.5 - halfGap;
    if (midpoint < done) nearest = min(nearest, halfGap);
    grooveDist = radius * sin(nearest * 3.14159265 / float(base));
  }
  if (activePass.w > 0.5) {
    float along = dot(offsetXZ, activePass.xy);
    float across = dot(offsetXZ, vec2(-activePass.y, activePass.x));
    grooveDist = min(grooveDist, length(vec2(across, max(0.0, activePass.z - along))));
  }
  float spacing = 3.14159265 * radius / float(passCount);
  float detail = smoothstep(0.0004, 0.007, spacing);
  float scale = mix(0.13, 1.0, detail);
  float rim = 1.0 - smoothstep(0.0017, 0.0035, grooveDist / scale);
  float slit = 1.0 - smoothstep(0.00065, 0.00225, grooveDist / scale);
  float dense = smoothstep(64.0, 144.0, float(passCount));
  if (passCount >= 64) {
    float primary = radius * sin(abs(fract(angle * 64.0 + 0.5) - 0.5) * 0.049087385);
    rim = mix(rim, max(0.19 + 0.51 * rim, 1.0 - smoothstep(0.0014, 0.0031, primary)), dense);
    slit = mix(slit, max(0.08 + 0.54 * slit, 1.0 - smoothstep(0.0007, 0.00195, primary)), dense);
  }
  slit *= mix(0.68, 1.0, smoothstep(0.001, 0.005, max(spacing, radius * 0.037)));
  diffuseColor.rgb *= mix(vec3(1.0), vec3(0.64, 0.49, 0.34), rim);
  diffuseColor.rgb *= mix(vec3(1.0), vec3(0.16, 0.11, 0.08), slit);
}
`;

function cutProgress(seconds) {
  if (seconds <= CUT_START) return 0;
  if (seconds >= BREAKUP_AT) return PASSES;
  const e = (seconds - CUT_START) / (BREAKUP_AT - CUT_START);
  return 22 * e + 19 * e * e + (PASSES - 41) * Math.expm1(7 * e) / Math.expm1(7);
}

function named(root, name) {
  let found;
  root.traverse((obj) => { if (obj.userData.name === name) found = obj; });
  return found;
}

function buildCrumbs(stage) {
  const group = new THREE.Group();
  group.visible = false;
  stage.add(group);

  const tau = Math.PI * 2;
  let seed = 512;
  const rand = () => ((seed = (Math.imul(1664525, seed) + 1013904223) >>> 0) / 4294967296);
  const pick = (arr) => arr[Math.floor(rand() * arr.length)];
  const birthAt = (spoke, radius) => 0.012 + 0.54 * radius + ((spoke * 47) % 127) * 5e-4;

  const pieces = [];
  const cheesePalette = [0xffc664, 0xffdd77, 0xfce099, 0xffb363, 0xffd062, 0xf59758];
  const crustPalette = [0xcb6129, 0xf0a764, 0xa4451e, 0xed884a, 0xfeb764];
  const pepPalette = [0xb6230e, 0xd63619, 0x9a1a08, 0xc82b12];
  const allPalette = [...cheesePalette, ...crustPalette, ...pepPalette, 0x518020];

  const pushPiece = (kind, x, z, birth, color, w, h, d, angle, flight) => {
    const y = kind === 'red' ? 1.054 : 1.021 + rand() * 0.022;
    pieces.push({
      kind, x, z, y, birth, w, h, d, angle, flight,
      spin: (rand() - 0.5) * 8,
      tint: new THREE.Color(color),
      turn: (rand() < 0.5 ? 1 : -1) * tau * (1 + Math.floor(rand() * 2)),
      bounce: 0.04 + rand() * 0.088,
    });
  };

  for (let spoke = 0; spoke < 128; spoke++) {
    for (let ring = 0; ring < 30; ring++) {
      const a = (spoke + rand()) * tau / 128;
      const r = 0.246 * Math.sqrt((ring + rand()) / 30);
      const fine = ring % 4 === 0;
      const rim = r > 0.211;
      const sz = fine ? 0.003 + 0.009 * rand() : 0.01 + 0.013 * rand();
      const col = pick(fine ? allPalette : (rim || rand() < 0.22 ? crustPalette : cheesePalette));
      const sx = fine ? 1.25 : 1.05 + rand() * 0.82;
      const flight = fine ? 0.22 + 0.392 * rand() : 0.205 + 0.24 * rand();
      pushPiece('crumb', Math.cos(a) * r, Math.sin(a) * r, birthAt(spoke, r) + 0.015 * rand(), col,
        sz * sx, sz * (0.64 + 0.41 * rand()), sz * (0.72 + 0.42 * rand()), -a, flight);
    }
  }
  for (const [px, pz] of PEPPERONI_SPOTS) {
    const a = Math.atan2(pz, px);
    const r = Math.hypot(px, pz);
    const b = birthAt(Math.floor(((a + tau) % tau) * 128 / tau), r);
    for (let k = 0; k < 3; k++) {
      const ang = -a + (k * tau) / 3;
      pushPiece('red', px + 0.0149 * Math.cos(ang), pz - 0.0149 * Math.sin(ang), b,
        pick(pepPalette), 0.054, 0.006, 0.054, ang, 0.38 + rand() * 0.18);
    }
  }

  const wedgeShape = new THREE.Shape();
  wedgeShape.moveTo(0, 0);
  wedgeShape.lineTo(0.25, -0.433);
  wedgeShape.absarc(0, 0, 0.5, -Math.PI / 3, Math.PI / 3, false);
  wedgeShape.closePath();
  const redGeo = new THREE.ExtrudeGeometry(wedgeShape, { depth: 1, bevelEnabled: false, curveSegments: 8 });
  redGeo.translate(-0.276, 0, -0.5).rotateX(-Math.PI / 2);
  const crumbGeo = new THREE.IcosahedronGeometry(0.55, 0);

  const volumeOf = (geo) => {
    const a = new THREE.Vector3(), b = new THREE.Vector3(), c = new THREE.Vector3();
    const pos = geo.attributes.position;
    let vol = 0;
    for (let i = 0; i < pos.count; i += 3) {
      a.fromBufferAttribute(pos, i);
      b.fromBufferAttribute(pos, i + 1);
      c.fromBufferAttribute(pos, i + 2);
      vol += a.dot(b.cross(c));
    }
    return Math.abs(vol) / 6;
  };

  const targetVol = 0.00712957;
  const vols = { red: volumeOf(redGeo), crumb: volumeOf(crumbGeo) };
  const sumKind = (k) => pieces.reduce((acc, p) => acc + (p.kind === k ? vols[k] * p.w * p.h * p.d : 0), 0);
  const scale = Math.cbrt((targetVol - sumKind('red')) / sumKind('crumb'));
  for (const p of pieces) {
    if (p.kind === 'crumb') { p.w *= scale; p.h *= scale; p.d *= scale; }
    p.radius = Math.cbrt(vols[p.kind] * p.w * p.h * p.d * 3 / (4 * Math.PI));
    p.half = p.kind === 'red' ? p.h * 0.5 : p.h * 0.468;
  }

  const grid = new Map();
  const cell = (x, z) => Math.floor(x / 0.04) + 64 * Math.floor(z / 0.04);
  const neighbors = [-65, -64, -63, -1, 0, 1, 63, 64, 65];
  const stackHeight = (x, z, p, floorY) => {
    let top = floorY + p.half;
    const key = cell(x, z);
    for (const off of neighbors) {
      const bucket = grid.get(key + off);
      if (!bucket) continue;
      for (const other of bucket) {
        const sumR = (p.radius + other.radius) * 0.99;
        const d2 = (other.ex - x) ** 2 + (other.ez - z) ** 2;
        if (d2 < sumR * sumR) {
          const h = other.base + (other.half + p.half) * Math.sqrt(1 - d2 / (sumR * sumR));
          if (h > top) top = h;
        }
      }
    }
    return top;
  };

  pieces.sort((a, b) => (a.birth + a.flight) - (b.birth + b.flight));
  for (const p of pieces) {
    const fine = p.w < 0.013;
    const ang0 = Math.atan2(p.z, p.x);
    const burst = 0.72 + 0.35 * Math.cos(3 * ang0 - 0.6) + 0.28 * Math.sin(5 * ang0);
    const spill = rand() < burst * (fine ? 0.49 : p.kind === 'red' ? 0.18 : 0.094);
    let best = Infinity;
    const aim = ang0 + (rand() - 0.5) * (spill ? 0.68 : 2.4);
    const dist = spill
      ? 0.297 + rand() * 0.187
      : (0.218 + 0.018 * Math.cos(3 * aim + 0.2) + 0.009 * Math.sin(5 * aim)) * (rand() ** 0.69);
    for (let attempt = 0; attempt < 9; attempt++) {
      const a = aim + (attempt ? (rand() - 0.5) * 0.7 : 0);
      const r = dist + (attempt ? (rand() - 0.5) * 0.09 : 0);
      let ex = r * Math.cos(a), ez = r * Math.sin(a);
      if (spill) {
        const maxR = Math.min(
          0.393 / Math.max(0.001, -Math.cos(a)),
          0.52 / Math.max(0.001, Math.cos(a)),
          0.36 / Math.max(0.001, -Math.sin(a)),
          0.329 / Math.max(0.001, Math.sin(a)),
        );
        const nr = 0.295 + rand() * (Math.min(maxR, 0.49) - 0.295);
        ex = Math.cos(a) * nr;
        ez = Math.sin(a) * nr;
        if (ex > 0.296 && ez > -0.14 && ez < 0.16) continue;
      } else if (r > 0.249) {
        continue;
      }
      const floorY = spill ? BOARD_TOP_Y : TRAY_TOP_Y;
      const base = stackHeight(ex, ez, p, floorY);
      const score = base + Math.abs(r - dist) * 0.21 + Math.abs(a - aim) * 0.014;
      if (score < best) { best = score; p.ex = ex; p.ez = ez; p.ground = floorY; p.base = base; }
    }
    if (!Number.isFinite(best)) {
      p.ex = 0.29 + rand() * 0.075;
      p.ez = 0.19 + rand() * 0.1;
      p.ground = BOARD_TOP_Y;
      p.base = stackHeight(p.ex, p.ez, p, p.ground);
    }
    const key = cell(p.ex, p.ez);
    if (!grid.has(key)) grid.set(key, []);
    grid.get(key).push(p);
  }

  for (const p of pieces) {
    let cover = 0;
    const key = cell(p.ex, p.ez);
    for (const off of neighbors) {
      for (const other of grid.get(key + off) || []) {
        if (other.base > p.base && (other.ex - p.ex) ** 2 + (other.ez - p.ez) ** 2 < 45e-5) cover += other.radius;
      }
    }
    p.shade = 0.98 - 0.55 * SMOOTH(cover, 0, 0.067);
  }

  const meshes = [];
  const geos = { red: redGeo, crumb: crumbGeo };
  const disposable = [redGeo, crumbGeo];
  for (const [kind, geo] of Object.entries(geos)) {
    const items = pieces.filter((p) => p.kind === kind);
    const mat = new THREE.MeshBasicMaterial({ toneMapped: false });
    disposable.push(mat);
    const inst = new THREE.InstancedMesh(geo, mat, items.length);
    inst.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    inst.frustumCulled = false;
    items.forEach((p, idx) => inst.setColorAt(idx, p.tint));
    meshes.push({ mesh: inst, items });
    group.add(inst);
  }

  const shadowGeo = new THREE.CircleGeometry(0.5, 8).rotateX(-Math.PI / 2);
  const shadowMat = new THREE.MeshBasicMaterial({
    color: 0x703315, opacity: 0.2, transparent: true, depthWrite: false, toneMapped: false,
  });
  disposable.push(shadowGeo, shadowMat);
  const shadows = new THREE.InstancedMesh(shadowGeo, shadowMat, pieces.length);
  shadows.frustumCulled = false;
  shadows.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  group.add(shadows);

  const dummy = new THREE.Object3D();
  const color = new THREE.Color();

  return {
    update(elapsed) {
      group.visible = elapsed > 0;
      if (!group.visible) return;
      let shadowCount = 0;
      for (const { mesh, items } of meshes) {
        let count = 0;
        for (const p of items) {
          const age = elapsed - p.birth;
          if (age < 0) continue;
          const fly = CLAMP(age / p.flight);
          const hop = CLAMP((age - p.flight) / p.bounce);
          const slide = fly * 0.975 + 0.025 * (1 - (1 - hop) ** 2);
          const x = p.x + (p.ex - p.x) * slide;
          const z = p.z + (p.ez - p.z) * slide;
          const y = fly < 1
            ? p.y + (p.base - p.y) * fly + 4.905 * age * (p.flight - age)
            : p.base + 4.905 * p.bounce * p.bounce * hop * (1 - hop);
          dummy.position.set(x, y, z);
          dummy.rotation.set(p.turn * fly, p.angle + p.spin * (fly + 0.12 * hop), Math.sin(Math.PI * fly) * p.spin, 'YXZ');
          dummy.scale.set(p.w, p.h, p.d);
          dummy.updateMatrix();
          mesh.setMatrixAt(count, dummy.matrix);
          mesh.setColorAt(count, color.copy(p.tint).multiplyScalar(1 + (p.shade - 1) * SMOOTH(fly, 0.82, 1)));
          count++;
          if (y - p.ground < 0.06) {
            const s = 1.14 * (1 - SMOOTH(y - p.ground, 0.012, 0.06));
            dummy.position.set(x, p.ground + 45e-5, z);
            dummy.rotation.set(0, p.angle + p.spin * (fly + 0.12 * hop), 0);
            dummy.scale.set(p.w * s * (p.kind === 'red' ? 0.6 : 1), 1, p.d * s);
            dummy.updateMatrix();
            shadows.setMatrixAt(shadowCount++, dummy.matrix);
          }
        }
        mesh.count = count;
        mesh.instanceMatrix.needsUpdate = true;
        if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
      }
      shadows.count = shadowCount;
      shadows.instanceMatrix.needsUpdate = true;
    },
    dispose() {
      group.removeFromParent();
      for (const item of disposable) item.dispose();
    },
  };
}

function slicePizza(target, room) {
  const pizzaNode = target.node;
  const cutterNode = named(room, PREFIX + 'Cutter');
  const pizzaBox = new THREE.Box3().setFromObject(pizzaNode);
  const center = pizzaBox.getCenter(new THREE.Vector3());
  // Anchor stage so local Y = PIZZA_SURFACE_Y aligns with the pizza's top surface.
  const floorY = pizzaBox.max.y - PIZZA_SURFACE_Y;

  const stage = new THREE.Group();
  stage.position.set(center.x, floorY, center.z);
  stage.rotation.y = SHOP_YAW;
  room.add(stage);
  stage.updateMatrixWorld(true);

  const esLocal = new THREE.Vector3(0, PIZZA_SURFACE_Y, 0);
  const mfLocal = esLocal.clone().add(CUTTER_REST_OFFSET);
  const shopInverse = stage.matrixWorld.clone().invert();

  const uniforms = {
    breakup: { value: 0 },
    passCount: { value: 0 },
    activePass: { value: new THREE.Vector4() },
    shopInverse: { value: shopInverse },
  };

  // Clone pizza materials so the 512-cut shader and radial breakup cleanly restore on finish.
  const originalMaterials = [];
  const clonedMaterials = [];
  pizzaNode.traverse((child) => {
    if (!child.isMesh) return;
    originalMaterials.push([child, child.material]);
    const mat = child.material.clone();
    mat.onBeforeCompile = (shader) => {
      Object.assign(shader.uniforms, uniforms);
      shader.vertexShader = 'uniform mat4 shopInverse;\nvarying vec3 pizzaPoint;\n' + shader.vertexShader.replace(
        '#include <project_vertex>',
        '#include <project_vertex>\npizzaPoint = (shopInverse * modelMatrix * vec4(transformed, 1.0)).xyz;',
      );
      shader.fragmentShader = BREAKUP_HEADER + 'varying vec3 pizzaPoint;\n' + shader.fragmentShader.replace(
        '#include <color_fragment>',
        '#include <color_fragment>\nif (brokenAway(pizzaPoint)) discard;\n' + GROOVE_FRAGMENT,
      );
    };
    mat.customProgramCacheKey = () => 'just-one-more-slice-512-v1';
    mat.needsUpdate = true;
    child.material = mat;
    clonedMaterials.push(mat);
  });

  // Mount the exported cutter inside a local rig + 16 motion-blur afterimages.
  const rig = new THREE.Group();
  const arm = new THREE.Group();
  rig.position.copy(mfLocal);
  stage.add(rig);
  rig.add(arm);
  stage.updateMatrixWorld(true);

  const cutterParent = cutterNode?.parent;
  const cutterMatrix = cutterNode?.matrix.clone();
  const cutterMats = [];
  const originalCutterMats = [];
  const ghosts = [];
  const disposable = [...clonedMaterials];

  if (cutterNode) {
    arm.attach(cutterNode);
    cutterNode.traverse((child) => {
      if (!child.isMesh) return;
      originalCutterMats.push([child, child.material]);
      const mat = child.material.clone();
      mat.transparent = true;
      child.material = mat;
      child.renderOrder = 20;
      cutterMats.push(mat);
      disposable.push(mat);
    });
    for (let i = 1; i <= 16; i++) {
      const copy = rig.clone(true);
      const mats = [];
      copy.visible = false;
      copy.traverse((child) => {
        if (!child.isMesh) return;
        const mat = new THREE.MeshBasicMaterial({
          color: child.material.color ?? 0xffffff,
          vertexColors: Boolean(child.geometry?.attributes?.color),
          transparent: true,
          depthWrite: false,
          toneMapped: false,
        });
        child.material = mat;
        child.renderOrder = 18 - i;
        mats.push(mat);
        disposable.push(mat);
      });
      stage.add(copy);
      ghosts.push({ copy, mats, lag: 0.016 * (i / 16) ** 1.2, alpha: 0.12 * (1 - i / 20) });
    }
  }

  const crumbs = buildCrumbs(stage);
  const wheelPos = new THREE.Vector3();

  function poseCutter(seconds, rigObj, armObj) {
    const progress = cutProgress(seconds);
    const idx = Math.floor(progress);
    const frac = progress - idx;
    const prevAngle = CUT_ANGLES[Math.max(0, idx - 1)];
    const nextAngle = CUT_ANGLES[Math.min(idx, PASSES - 1)];
    const turn = SMOOTH(frac, 0, 0.31);
    const angle = prevAngle + (nextAngle - prevAngle) * turn;
    const sweep = SMOOTH(frac, idx === 0 ? 0 : 0.31, 1);
    const sign = idx % 2 === 0 ? 1 : -1;
    const liftIn = SMOOTH(seconds, 2.48, CUT_START);
    const liftOut = SMOOTH(seconds, 18.72, 19.52);
    const active = liftIn * (1 - liftOut);
    const hop = 0.119 * (Math.sin(liftIn * Math.PI) + Math.sin(liftOut * Math.PI));
    const edge = Math.abs(1 - 2 * sweep);
    const dip = 0.037 - 0.012 * SMOOTH(edge, 0.93, 1);
    const lift = idx === 0 ? 0 : 0.064 * Math.sin(Math.PI * turn);

    rigObj.position.copy(mfLocal).lerp(esLocal, active);
    rigObj.position.y += active * (dip + lift) + hop;
    rigObj.rotation.y = angle - liftOut * Math.atan2(Math.sin(angle), Math.cos(angle));
    armObj.rotation.x = Math.PI * 0.5 * active;
    armObj.position.x = STROKE_HALF * sign * (1 - 2 * sweep) * active;
    return progress;
  }

  return {
    draw(t, seconds) {
      const s = Number.isFinite(seconds) ? seconds : (t >= 0.65 ? BREAKUP_AT + 1.5 : 0);
      const elapsedBreakup = Math.max(0, s - BREAKUP_AT);
      uniforms.breakup.value = elapsedBreakup;
      crumbs.update(elapsedBreakup);

      const progress = poseCutter(s, rig, arm);
      const completed = Math.floor(progress);
      const fadeOut = 1 - SMOOTH(s, BREAKUP_AT, BREAKUP_AT + 0.02);
      const ghostStrength = SMOOTH(s, 6, 13) * fadeOut;
      const blurFade = SMOOTH(s, 13, 17) * fadeOut;

      for (const m of cutterMats) m.opacity = 1 - 0.5 * blurFade;
      for (const { copy, mats, lag, alpha } of ghosts) {
        copy.visible = ghostStrength > 0;
        if (!copy.visible) continue;
        poseCutter(s - lag, copy, copy.children[0]);
        for (const m of mats) m.opacity = ghostStrength * alpha * (1 + 0.35 * blurFade);
      }

      const activePass = completed < PASSES && s >= CUT_START && (completed === 0 || progress - completed >= 0.31);
      uniforms.passCount.value = completed + (activePass ? 1 : 0);
      uniforms.activePass.value.set(0, 0, 0, activePass ? 1 : 0);
      if (activePass) {
        stage.updateMatrixWorld(true);
        arm.getWorldPosition(wheelPos).applyMatrix4(shopInverse);
        const dir = CUT_DIRS[completed];
        uniforms.activePass.value.set(dir.x, dir.y, wheelPos.x * dir.x + wheelPos.z * dir.y, 1);
      }
      return !Number.isFinite(seconds);
    },
    finish() {
      for (const [mesh, mat] of originalMaterials) {
        mesh.material = mat;
        mat.needsUpdate = true;
      }
      for (const [mesh, mat] of originalCutterMats) {
        mesh.material = mat;
        mesh.renderOrder = 0;
      }
      if (cutterNode && cutterParent) {
        cutterParent.add(cutterNode);
        cutterNode.matrix.copy(cutterMatrix);
        cutterNode.matrix.decompose(cutterNode.position, cutterNode.quaternion, cutterNode.scale);
      }
      crumbs.dispose();
      stage.removeFromParent();
      for (const item of disposable) item.dispose();
    },
  };
}

export const pizzaShop = {
  prefix: PREFIX,
  props: [{
    name: 'Pizza',
    action: 'slice the pizza',
    audio: 'justOneMoreSliceUrl',
    label: 'Just one more slice!',
    animate: slicePizza,
  }],
};
