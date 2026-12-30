// Optimize the Penguini Cookie Kitchen hero GLB for fast browser loading:
//   1. Error-bounded Douglas-Peucker keyframe decimation (preserving exact frame-accurate
//      pop switches, quaternion continuity, and clip duration).
//   2. High-quality WebP compression for the 2048px baked lighting atlases (EXT_texture_webp).
//   3. Meshopt buffer compression (EXT_meshopt_compression QUANTIZE) + post-decode verification.
//
// Usage: node tools/home/three/optimize-kitchen.mjs INPUT.glb OUTPUT.glb
import { NodeIO } from '@gltf-transform/core';
import { ALL_EXTENSIONS, EXTMeshoptCompression } from '@gltf-transform/extensions';
import { dedup, prune, quantize, reorder, simplifyPrimitive, textureCompress, weld } from '@gltf-transform/functions';
import { MeshoptEncoder, MeshoptDecoder, MeshoptSimplifier } from 'meshoptimizer';
import sharp from 'sharp';
import { stat } from 'node:fs/promises';

const [input, output] = process.argv.slice(2);
if (!input || !output) {
  throw new Error('Usage: node tools/home/three/optimize-kitchen.mjs INPUT.glb OUTPUT.glb');
}

const TOLERANCE = {
  translation: 0.0004, // 0.4 mm
  scale: 0.0005,       // 0.05% (preserves exact 1-frame visibility pop transitions)
  rotation: 0.0004,    // ~0.023 deg quaternion angular error
  weights: 0.0005,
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
    let sign = 1;
    if (quatDot(values, o0, values, o1) < 0) sign = -1;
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

function decimateIndices(times, values, stride, isQuat, tol) {
  const n = times.length;
  if (n <= 2) return { indices: Array.from({ length: n }, (_, i) => i), vals: values };

  // Enforce consistent quaternion hemisphere across the sequence before error checks.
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

  // Iterative Douglas-Peucker stack to avoid recursion depth limits on 4256-frame curves.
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

// Compute original clip duration before pruning.
let origDuration = 0;
for (const s of anim.listSamplers()) {
  const arr = s.getInput().getArray();
  if (arr.length) origDuration = Math.max(origDuration, arr[arr.length - 1]);
}

let keysBefore = 0;
let keysAfter = 0;
let maxVerifiedErr = { translation: 0, scale: 0, rotation: 0, weights: 0 };

// Decimate each channel's sampler cleanly.
const visitedSamplers = new Set();
for (const ch of anim.listChannels()) {
  const sampler = ch.getSampler();
  if (!sampler || visitedSamplers.has(sampler)) continue;
  visitedSamplers.add(sampler);
  if (sampler.getInterpolation() !== 'LINEAR') continue;

  const targetPath = ch.getTargetPath();
  const tol = TOLERANCE[targetPath] ?? 0.0005;
  const isQuat = targetPath === 'rotation';

  const inp = sampler.getInput();
  const out = sampler.getOutput();
  const times = inp.getArray();
  const values = out.getArray();
  const stride = out.getElementSize();
  const n = times.length;
  keysBefore += n;

  if (n <= 2) {
    keysAfter += n;
    continue;
  }

  const { indices, vals } = decimateIndices(times, values, stride, isQuat, tol);
  const m = indices.length;
  keysAfter += m;

  if (m < n) {
    const newTimes = new Float32Array(m);
    const newVals = new Float32Array(m * stride);
    for (let j = 0; j < m; j++) {
      const idx = indices[j];
      newTimes[j] = times[idx];
      for (let c = 0; c < stride; c++) newVals[j * stride + c] = vals[idx * stride + c];
    }

    // Verify worst-case error against every single original frame!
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
      throw new Error(`Decimation exceeded tolerance on ${ch.getTargetNode()?.getName()}.${targetPath}: ${worst} > ${tol}`);
    }
    maxVerifiedErr[targetPath] = Math.max(maxVerifiedErr[targetPath] ?? 0, worst);

    const newInp = doc.createAccessor()
      .setType('SCALAR')
      .setArray(newTimes)
      .setBuffer(inp.getBuffer());
    const newOut = doc.createAccessor()
      .setType(out.getType())
      .setArray(newVals)
      .setBuffer(out.getBuffer());
    sampler.setInput(newInp);
    sampler.setOutput(newOut);
  }
}

const origSkinnedNodes = root.listNodes().filter((n) => n.getSkin()).length;

// Clean up unused accessors, weld split vertices, simplify overly dense static/rigid primitives
// (preserving skinned meshes, lettering, eyes, and baked UV seams), quantize attributes, and compress textures.
await doc.transform(
  prune({ keepLeaves: true, keepAttributes: true }),
  dedup(),
  weld(),
);

// Gently simplify dense rigid non-lettering meshes (> 2500 tris) with strict error bound & locked UV borders.
let trisBeforeSimp = 0;
let trisAfterSimp = 0;
const SKIP_SIMP = /lettering|heading|recipe|ingredient|eye|label|baked/i;
for (const mesh of root.listMeshes()) {
  const mName = mesh.getName() || '';
  for (const prim of mesh.listPrimitives()) {
    const idx = prim.getIndices();
    const pos = prim.getAttribute('POSITION');
    if (!pos) continue;
    const t0 = (idx ? idx.getCount() : pos.getCount()) / 3;
    trisBeforeSimp += t0;
    const isSkinned = Boolean(prim.getAttribute('JOINTS_0'));
    if (!isSkinned && t0 > 2500 && !SKIP_SIMP.test(mName)) {
      const targetRatio = Math.max(0.25, Math.min(0.65, 2500 / t0));
      simplifyPrimitive(prim, {
        simplifier: MeshoptSimplifier,
        ratio: targetRatio,
        error: 0.0012,
        lockBorder: true,
      });
    }
    const idx1 = prim.getIndices();
    trisAfterSimp += (idx1 ? idx1.getCount() : pos.getCount()) / 3;
  }
}

await doc.transform(
  prune({ keepLeaves: true, keepAttributes: true }),
  quantize({
    quantizePosition: 14,
    quantizeNormal: 10,
    quantizeTexcoord: 12,
    quantizeWeight: 8,
  }),
  reorder({ encoder: MeshoptEncoder }),
  textureCompress({
    encoder: sharp,
    targetFormat: 'webp',
    quality: 86,
    effort: 6,
  }),
);

doc
  .createExtension(EXTMeshoptCompression)
  .setRequired(true)
  .setEncoderOptions({ method: EXTMeshoptCompression.EncoderMethod.QUANTIZE });

await io.write(output, doc);

// Post-write verification against decoded runtime GLB.
const decoded = await io.read(output);
const dRoot = decoded.getRoot();
const decodedSkinnedNodes = dRoot.listNodes().filter((n) => n.getSkin()).length;
if (decodedSkinnedNodes !== origSkinnedNodes) {
  throw new Error(`Skinned node count changed: ${origSkinnedNodes} -> ${decodedSkinnedNodes}`);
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
const unlitCount = dRoot.listMaterials().filter((m) => m.getName().startsWith('Baked master lighting ')).length;
if (unlitCount !== 2) throw new Error(`Expected 2 baked lighting materials, got ${unlitCount}`);

const texSummary = dRoot.listTextures().map((t) => `${t.getName()}(${t.getMimeType()}, ${(t.getImage().byteLength / 1024).toFixed(0)}KB)`);
const inSize = (await stat(input)).size;
const outSize = (await stat(output)).size;
console.log(
  `Optimized ${input} -> ${output}: ${(inSize / 1e6).toFixed(2)}MB -> ${(outSize / 1e6).toFixed(2)}MB ` +
  `| keys ${keysBefore.toLocaleString()} -> ${keysAfter.toLocaleString()} (${((1 - keysAfter / keysBefore) * 100).toFixed(1)}% pruned) ` +
  `| dur=${newDuration.toFixed(3)}s | maxErr(pos=${maxVerifiedErr.translation.toFixed(5)}, rot=${(maxVerifiedErr.rotation * 180 / Math.PI).toFixed(3)}deg, scl=${maxVerifiedErr.scale.toFixed(5)})`
);
console.log('Textures:', texSummary.join(', '));
