// Cut strips from the daylight-baked village road. Keep the actual flagstone
// faces, bevels, grout and vertex colours when fitting them to each approach.
import { NodeIO } from '@gltf-transform/core';
import { ALL_EXTENSIONS } from '@gltf-transform/extensions';
import { MeshoptDecoder } from 'meshoptimizer';
import { Color, Matrix4, Vector3 } from 'three';

function clip(points, distance) {
  const clipped = [];
  let a = points.at(-1);
  for (const b of points) {
    const da = distance(a),
      db = distance(b);
    if (da < 0 !== db < 0) {
      const t = da / (da - db);
      clipped.push({
        u: a.u + (b.u - a.u) * t,
        s: a.s + (b.s - a.s) * t,
        y: a.y + (b.y - a.y) * t,
        color: a.color.clone().lerp(b.color, t)
      });
    }
    if (db >= 0) clipped.push(b);
    a = b;
  }
  return clipped;
}

export async function paveApproaches(source, ground, surface, frame, landings) {
  await MeshoptDecoder.ready;
  const io = new NodeIO()
    .registerExtensions(ALL_EXTENSIONS)
    .registerDependencies({ 'meshopt.decoder': MeshoptDecoder });
  const doc = await io.read(source);

  // Potluck Parade has a straight, unobstructed stretch wide enough to cut
  // both ribbons. Coordinates are in the same world space as the road bake.
  const sampleZ = -48.22;
  for (const node of doc.getRoot().listNodes()) {
    const matrix = new Matrix4().fromArray(node.getWorldMatrix());
    for (const primitive of node.getMesh()?.listPrimitives() ?? []) {
      const position = primitive.getAttribute('POSITION'),
        colors = primitive.getAttribute('COLOR_0');
      if (!colors) continue;
      const vertices = Array(position.getCount());
      for (let i = 0; i < vertices.length; i++) {
        const [x, y, z] = position.getElement(i, []);
        const p = new Vector3(x, y, z).applyMatrix4(matrix);
        if (p.x < -9 || p.x > 6 || Math.abs(p.z - sampleZ) > 2.9) continue;
        const above = p.y - ground(p.x, p.z);
        if (above < 0.105 || above > 0.21) continue;
        vertices[i] = {
          u: p.x,
          s: p.z - sampleZ,
          y: above - 0.19,
          color: new Color().fromArray(colors.getElement(i, []))
        };
      }
      const order = primitive.getIndices().getArray();
      for (let i = 0; i < order.length; i += 3) {
        const triangle = [vertices[order[i]], vertices[order[i + 1]], vertices[order[i + 2]]];
        if (triangle.some((p) => !p)) continue;
        for (const landing of landings) {
          let points = triangle.map((p) => ({ ...p, u: p.u + landing.sampleOffset }));
          for (const distance of landing.bounds) {
            points = clip(points, distance);
            if (points.length < 3) break;
          }
          if (points.length < 3) continue;
          const ids = points.map((p) => surface.point(frame(p.u, landing.height(p.u, p.s) + p.y, p.s), p.color));
          for (let k = 1; k < ids.length - 1; k++) surface.indices.push(ids[0], ids[k], ids[k + 1]);
        }
      }
    }
  }
  if (!surface.indices.length) throw Error('Missing village paving sample');
}
