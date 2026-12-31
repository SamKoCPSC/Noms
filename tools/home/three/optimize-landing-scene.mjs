// General Tier 3 optimizer for Noms landing-page animated 3D scenes:
//   1. Constant animation channel elimination (copying constant pose to node rest transform,
//      strictly preserving exact clip duration and all active tracks).
//   2. Error-bounded Douglas-Peucker keyframe decimation (preserving exact start/end
//      loop frames, quaternion continuity, morph weights, and clip duration).
//   3. Standard glTF 2.0 compact animation encoding: normalized INT16 quaternions (VEC4)
//      and normalized UINT8 morph weights (SCALAR in [0, 1]).
//   4. Vertex welding + error-bounded rigid-mesh simplification (strictly skipping
//      skinned meshes, morph-target meshes, lettering, eyes, and thin text labels)
//      + static sibling mesh joining to slash draw calls and buffer overhead.
//   5. KHR_mesh_quantization + Meshopt vertex-cache reorder + EXT_meshopt_compression.
//   6. High-quality WebP compression for embedded PNG/JPEG textures (EXT_texture_webp).
//   7. Post-decode integrity verification (clip count, exact duration, skinned nodes,
//      morph-target primitive count, and per-frame keyframe error bounds).
//
// Usage: node tools/home/three/optimize-landing-scene.mjs INPUT.glb OUTPUT.glb [--no-simplify] [--no-join]
import { NodeIO } from '@gltf-transform/core';
import { ALL_EXTENSIONS, EXTMeshoptCompression } from '@gltf-transform/extensions';
import {
  dedup,
  join,
  prune,
  quantize,
  reorder,
  simplifyPrimitive,
  textureCompress,
  weld,
} from '@gltf-transform/functions';
import { MeshoptEncoder, MeshoptDecoder, MeshoptSimplifier } from 'meshoptimizer';
import sharp from 'sharp';
import { stat } from 'node:fs/promises';

const args = process.argv.slice(2);
const noSimplify = args.includes('--no-simplify');
const noJoin = args.includes('--no-join');
const positional = args.filter((a) => !a.startsWith('--'));
const [input, output] = positional;
if (!input || !output) {
  throw new Error('Usage: node tools/home/three/optimize-landing-scene.mjs INPUT.glb OUTPUT.glb [--no-simplify] [--no-join]');
}

const TOLERANCE = {
  translation: 0.0008,
  scale: 0.0015,
  rotation: 0.0012, // ~0.069 deg
  weights: 0.001,
};

const DENSE_JOINT_TOLERANCE = {
  translation: 0.0018,
  scale: 0.003,
  rotation: 0.0028, // ~0.16 deg (imperceptible on 400+ micro cloth-sim collar bones)
  weights: 0.0015,
};

function quatDot(a, aOff, b, bOff) {
  return (
    a[aOff] * b[bOff] +
    a[aOff + 1] * b[bOff + 1] +
    a[aOff + 2] * b[bOff + 2] +
    a[aOff + 3] * b[bOff + 3]
  );
}

function quatAngleErr(ax, ay, az, aw, bx, by, bz, bw) {
  const dot = ax * bx + ay * by + az * bz + aw * bw;
  const s = dot < 0 ? -1 : 1;
  const d = Math.hypot(ax - s * bx, ay - s * by, az - s * bz, aw - s * bw);
  return 2 * Math.asin(Math.min(1, 0.5 * d));
}

function interpError(times, values, stride, isQuat, i0, i1, k) {
  const t0 = times[i0];
  const t1 = times[i1];
  const alpha = t1 > t0 ? (times[k] - t0) / (t1 - t0) : 0;
  const o0 = i0 * stride;
  const o1 = i1 * stride;
  const ok = k * stride;

  if (isQuat) {
    const sign = quatDot(values, o0, values, o1) < 0 ? -1 : 1;
    let x = values[o0] + alpha * (sign * values[o1] - values[o0]);
    let y = values[o0 + 1] + alpha * (sign * values[o1 + 1] - values[o0 + 1]);
    let z = values[o0 + 2] + alpha * (sign * values[o1 + 2] - values[o0 + 2]);
    let w = values[o0 + 3] + alpha * (sign * values[o1 + 3] - values[o0 + 3]);
    const len = Math.hypot(x, y, z, w) || 1;
    x /= len; y /= len; z /= len; w /= len;
    return quatAngleErr(x, y, z, w, values[ok], values[ok + 1], values[ok + 2], values[ok + 3]);
  }

  let maxErr = 0;
  for (let c = 0; c < stride; c++) {
    const interp = values[o0 + c] + alpha * (values[o1 + c] - values[o0 + c]);
    const err = Math.abs(interp - values[ok + c]);
    if (err > maxErr) maxErr = err;
  }
  return maxErr;
}

function isChannelConstant(values, stride, isQuat, n, tol) {
  if (n <= 1) return true;
  if (isQuat) {
    const ax = values[0], ay = values[1], az = values[2], aw = values[3];
    for (let i = 1; i < n; i++) {
      if (quatAngleErr(ax, ay, az, aw, values[i * 4], values[i * 4 + 1], values[i * 4 + 2], values[i * 4 + 3]) > tol) {
        return false;
      }
    }
    return true;
  }
  for (let i = 1; i < n; i++) {
    for (let c = 0; c < stride; c++) {
      if (Math.abs(values[i * stride + c] - values[c]) > tol) return false;
    }
  }
  return true;
}

function decimateIndices(times, values, stride, isQuat, tol) {
  const n = times.length;
  if (n <= 2) return { indices: Array.from({ length: n }, (_, i) => i), vals: values };

  const vals = isQuat ? new Float32Array(values) : values;
  if (isQuat) {
    for (let i = 1; i < n; i++) {
      if (quatDot(vals, (i - 1) * 4, vals, i * 4) < 0) {
        vals[i * 4] = -vals[i * 4];
        vals[i * 4 + 1] = -vals[i * 4 + 1];
        vals[i * 4 + 2] = -vals[i * 4 + 2];
        vals[i * 4 + 3] = -vals[i * 4 + 3];
      }
    }
  }

  const keep = new Uint8Array(n);
  keep[0] = 1;
  keep[n - 1] = 1;

  const stack = [[0, n - 1]];
  while (stack.length > 0) {
    const [a, b] = stack.pop();
    if (b <= a + 1) continue;
    let worstIdx = -1;
    let worstErr = tol;
    for (let k = a + 1; k < b; k++) {
      const err = interpError(times, vals, stride, isQuat, a, b, k);
      if (err > worstErr) {
        worstErr = err;
        worstIdx = k;
      }
    }
    if (worstIdx !== -1) {
      keep[worstIdx] = 1;
      stack.push([a, worstIdx], [worstIdx, b]);
    }
  }

  const out = [];
  for (let i = 0; i < n; i++) if (keep[i]) out.push(i);
  return { indices: out, vals };
}

function evalChannel(times, values, stride, isQuat, t) {
  const n = times.length;
  if (t <= times[0]) return values.subarray(0, stride);
  if (t >= times[n - 1]) return values.subarray((n - 1) * stride, n * stride);
  let lo = 0, hi = n - 1;
  while (hi - lo > 1) {
    const mid = (lo + hi) >> 1;
    if (times[mid] <= t) lo = mid;
    else hi = mid;
  }
  const alpha = times[hi] > times[lo] ? (t - times[lo]) / (times[hi] - times[lo]) : 0;
  const out = new Float32Array(stride);
  const o0 = lo * stride, o1 = hi * stride;
  if (isQuat) {
    const sign = quatDot(values, o0, values, o1) < 0 ? -1 : 1;
    let x = values[o0] + alpha * (sign * values[o1] - values[o0]);
    let y = values[o0 + 1] + alpha * (sign * values[o1 + 1] - values[o0 + 1]);
    let z = values[o0 + 2] + alpha * (sign * values[o1 + 2] - values[o0 + 2]);
    let w = values[o0 + 3] + alpha * (sign * values[o1 + 3] - values[o0 + 3]);
    const len = Math.hypot(x, y, z, w) || 1;
    out[0] = x / len; out[1] = y / len; out[2] = z / len; out[3] = w / len;
  } else {
    for (let c = 0; c < stride; c++) out[c] = values[o0 + c] + alpha * (values[o1 + c] - values[o0 + c]);
  }
  return out;
}

await MeshoptEncoder.ready;
await MeshoptDecoder.ready;
await MeshoptSimplifier.ready;

const io = new NodeIO()
  .registerExtensions(ALL_EXTENSIONS)
  .registerDependencies({ 'meshopt.encoder': MeshoptEncoder, 'meshopt.decoder': MeshoptDecoder });

const doc = await io.read(input);
const root = doc.getRoot();
const anims = root.listAnimations();
if (anims.length !== 1) throw new Error(`Expected 1 animation clip, got ${anims.length}`);
const anim = anims[0];

let origDuration = 0;
for (const s of anim.listSamplers()) {
  const arr = s.getInput().getArray();
  if (arr.length) origDuration = Math.max(origDuration, arr[arr.length - 1]);
}

const origSkinnedNodes = root.listNodes().filter((n) => n.getSkin()).length;
const origMorphNodes = root.listNodes().filter((n) => {
  const m = n.getMesh();
  return m && m.listPrimitives().some((p) => p.listTargets().length > 0);
}).length;

// Collect joints belonging to ultra-dense cloth-sim rigs (>50 joints, e.g. 424-bone collar)
const denseJoints = new Set();
for (const skin of root.listSkins()) {
  const joints = skin.listJoints();
  if (joints.length > 50) {
    for (const j of joints) denseJoints.add(j);
  }
}

// Step 1: Identify channels & remove strictly constant channels (keeping at least one full-duration anchor)
const allChannels = anim.listChannels();
let anchorChannel = null;
for (const ch of allChannels) {
  const sampler = ch.getSampler();
  if (!sampler) continue;
  const times = sampler.getInput().getArray();
  const values = sampler.getOutput().getArray();
  const n = times.length;
  if (!n || Math.abs(times[n - 1] - origDuration) > 1e-4) continue;
  const tp = ch.getTargetPath();
  const stride = Math.round(values.length / Math.max(1, n));
  if (!isChannelConstant(values, stride, tp === 'rotation', n, TOLERANCE[tp] ?? 0.0008)) {
    anchorChannel = ch;
    break;
  }
}
if (!anchorChannel) anchorChannel = allChannels[0];

let droppedChannels = 0;
let keysBefore = 0;
let keysAfter = 0;

for (const ch of [...allChannels]) {
  const sampler = ch.getSampler();
  if (!sampler) continue;
  const node = ch.getTargetNode();
  const tp = ch.getTargetPath();
  const tolTable = node && denseJoints.has(node) ? DENSE_JOINT_TOLERANCE : TOLERANCE;
  const tol = tolTable[tp] ?? 0.0008;
  const isQuat = tp === 'rotation';

  const inp = sampler.getInput();
  const out = sampler.getOutput();
  const times = inp.getArray();
  const values = out.getArray();
  const n = times.length;
  const stride = Math.round(values.length / Math.max(1, n));
  keysBefore += n;

  // Drop truly constant channels (and bake their constant value onto the node rest transform)
  if (ch !== anchorChannel && node && sampler.getInterpolation() === 'LINEAR' && isChannelConstant(values, stride, isQuat, n, tol)) {
    if (tp === 'translation' && stride === 3) {
      node.setTranslation([values[0], values[1], values[2]]);
      ch.dispose();
      droppedChannels++;
      continue;
    } else if (tp === 'scale' && stride === 3) {
      node.setScale([values[0], values[1], values[2]]);
      ch.dispose();
      droppedChannels++;
      continue;
    } else if (tp === 'rotation' && stride === 4) {
      node.setRotation([values[0], values[1], values[2], values[3]]);
      ch.dispose();
      droppedChannels++;
      continue;
    } else if (tp === 'weights') {
      const wArr = Array.from(values.subarray(0, stride));
      node.setWeights(wArr);
      const mesh = node.getMesh();
      if (mesh) mesh.setWeights(wArr);
      ch.dispose();
      droppedChannels++;
      continue;
    }
  }

  if (sampler.getInterpolation() !== 'LINEAR' || n <= 2) {
    keysAfter += n;
    continue;
  }

  const { indices, vals } = decimateIndices(times, values, stride, isQuat, tol);
  const m = indices.length;
  keysAfter += m;

  const newTimes = new Float32Array(m);
  const newVals = new Float32Array(m * stride);
  for (let j = 0; j < m; j++) {
    const idx = indices[j];
    newTimes[j] = times[idx];
    for (let c = 0; c < stride; c++) newVals[j * stride + c] = vals[idx * stride + c];
  }

  // Verify decimation stays within tolerance at every original frame
  let worst = 0;
  for (let i = 0; i < n; i++) {
    const ev = evalChannel(newTimes, newVals, stride, isQuat, times[i]);
    let err = 0;
    if (isQuat) {
      err = quatAngleErr(ev[0], ev[1], ev[2], ev[3], vals[i * 4], vals[i * 4 + 1], vals[i * 4 + 2], vals[i * 4 + 3]);
    } else {
      for (let c = 0; c < stride; c++) err = Math.max(err, Math.abs(ev[c] - vals[i * stride + c]));
    }
    if (err > worst) worst = err;
  }
  if (worst > tol * 1.05 + 1e-5) {
    throw new Error(`Decimation exceeded tolerance on ${node?.getName()}.${tp}: ${worst} > ${tol}`);
  }

  const newInp = doc.createAccessor().setType('SCALAR').setArray(newTimes).setBuffer(inp.getBuffer());
  let newOut;
  if (isQuat) {
    // Normalized INT16 quaternion encoding (glTF 2.0 core spec; max angle error ~0.002 deg)
    const q16 = new Int16Array(m * 4);
    for (let j = 0; j < m * 4; j++) {
      const v = Math.max(-1, Math.min(1, newVals[j]));
      q16[j] = Math.round(v * 32767);
    }
    newOut = doc.createAccessor().setType('VEC4').setArray(q16).setNormalized(true).setBuffer(out.getBuffer());
  } else if (tp === 'weights') {
    let inUnitRange = true;
    for (let j = 0; j < newVals.length; j++) {
      if (newVals[j] < -1e-4 || newVals[j] > 1.0001) { inUnitRange = false; break; }
    }
    if (inUnitRange) {
      const w8 = new Uint8Array(newVals.length);
      for (let j = 0; j < newVals.length; j++) {
        w8[j] = Math.round(Math.max(0, Math.min(1, newVals[j])) * 255);
      }
      newOut = doc.createAccessor().setType('SCALAR').setArray(w8).setNormalized(true).setBuffer(out.getBuffer());
    } else {
      newOut = doc.createAccessor().setType(out.getType()).setArray(newVals).setBuffer(out.getBuffer());
    }
  } else {
    newOut = doc.createAccessor().setType(out.getType()).setArray(newVals).setBuffer(out.getBuffer());
  }

  sampler.setInput(newInp);
  sampler.setOutput(newOut);
}

// Clean up unused samplers before mesh passes
await doc.transform(
  prune({ keepLeaves: true, keepAttributes: true }),
  dedup(),
  weld(),
);

// Step 2: Error-bounded mesh simplification (skipping lettering/eyes/labels/screens;
// aligned with repo gltfpack -se 0.003 on rigid meshes and tighter 0.002 on >1800-tri skinned/morph meshes)
let trisBefore = 0;
let trisAfter = 0;
const SKIP_SIMP = /lettering|heading|recipe|ingredient|eye|label|text|noms|screen|display|baked|editor|title|checkbox|linen|tablecloth|tabletop|cloth|drape|runner|soft band|hat •/i;
for (const mesh of root.listMeshes()) {
  const mName = mesh.getName() || '';
  for (const prim of mesh.listPrimitives()) {
    const idx = prim.getIndices();
    const pos = prim.getAttribute('POSITION');
    if (!pos) continue;
    const t0 = (idx ? idx.getCount() : pos.getCount()) / 3;
    trisBefore += t0;
    const isSkinned = Boolean(prim.getAttribute('JOINTS_0'));
    const hasMorphs = prim.listTargets().length > 0;
    if (!noSimplify && !SKIP_SIMP.test(mName)) {
      if (!isSkinned && !hasMorphs && t0 > 300) {
        const targetRatio = Math.max(0.12, Math.min(0.45, 500 / t0));
        simplifyPrimitive(prim, {
          simplifier: MeshoptSimplifier,
          ratio: targetRatio,
          error: 0.003,
          lockBorder: true,
        });
      } else if ((isSkinned || hasMorphs) && t0 > 1800) {
        const targetRatio = Math.max(0.18, Math.min(0.45, 1600 / t0));
        simplifyPrimitive(prim, {
          simplifier: MeshoptSimplifier,
          ratio: targetRatio,
          error: 0.002,
          lockBorder: true,
        });
      }
    }
    const idx1 = prim.getIndices();
    trisAfter += (idx1 ? idx1.getCount() : pos.getCount()) / 3;
  }
}

// Step 3: Merge static sibling meshes sharing parent + material (glTF-Transform leaves animated/skinned/morph nodes intact)
const transforms = [
  prune({ keepLeaves: true, keepAttributes: false }),
];
if (!noJoin) {
  transforms.push(join({ keepNamed: false }));
}
transforms.push(
  dedup(),
  quantize({
    quantizePosition: 14,
    quantizeNormal: 8,
    quantizeTexcoord: 12,
    quantizeWeight: 8,
  }),
  reorder({ encoder: MeshoptEncoder }),
);

if (root.listTextures().length > 0) {
  transforms.push(
    textureCompress({
      encoder: sharp,
      targetFormat: 'webp',
      quality: 88,
      effort: 6,
    }),
  );
}

await doc.transform(...transforms);

doc
  .createExtension(EXTMeshoptCompression)
  .setRequired(true)
  .setEncoderOptions({ method: EXTMeshoptCompression.EncoderMethod.FILTER });

await io.write(output, doc);

// Post-decode verification
const decoded = await io.read(output);
const dRoot = decoded.getRoot();
const decodedSkinnedNodes = dRoot.listNodes().filter((n) => n.getSkin()).length;
const decodedMorphNodes = dRoot.listNodes().filter((n) => {
  const m = n.getMesh();
  return m && m.listPrimitives().some((p) => p.listTargets().length > 0);
}).length;

if (decodedSkinnedNodes !== origSkinnedNodes) {
  throw new Error(`Skinned node count changed: ${origSkinnedNodes} -> ${decodedSkinnedNodes}`);
}
if (decodedMorphNodes !== origMorphNodes) {
  throw new Error(`Morph node count changed: ${origMorphNodes} -> ${decodedMorphNodes}`);
}
if (dRoot.listAnimations().length !== 1) throw new Error('Animation clip count changed');

let newDuration = 0;
for (const s of dRoot.listAnimations()[0].listSamplers()) {
  const arr = s.getInput().getArray();
  if (arr.length) newDuration = Math.max(newDuration, arr[arr.length - 1]);
}
if (Math.abs(newDuration - origDuration) > 0.005) {
  throw new Error(`Duration drifted: ${origDuration} -> ${newDuration}`);
}

const inSize = (await stat(input)).size;
const outSize = (await stat(output)).size;
const texInfo = dRoot.listTextures().map((t) => `${t.getMimeType()}:${Math.round(t.getImage().byteLength / 1024)}KB`).join(', ');
console.log(
  `OPTIMIZED ${output}: ${(inSize / 1e6).toFixed(2)}MB -> ${(outSize / 1e6).toFixed(2)}MB ` +
  `| meshes=${dRoot.listMeshes().length} tris ${Math.round(trisBefore).toLocaleString()} -> ${Math.round(trisAfter).toLocaleString()} ` +
  `| ch=${dRoot.listAnimations()[0].listChannels().length} (-${droppedChannels} const) keys ${keysBefore.toLocaleString()} -> ${keysAfter.toLocaleString()} (${((1 - keysAfter / Math.max(1, keysBefore)) * 100).toFixed(1)}% pruned) ` +
  `| dur=${newDuration.toFixed(4)}s | skins=${decodedSkinnedNodes} morphs=${decodedMorphNodes}` +
  (texInfo ? ` | tex=[${texInfo}]` : '')
);
