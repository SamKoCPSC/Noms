import { NodeIO } from '@gltf-transform/core';
import { KHRMaterialsUnlit } from '@gltf-transform/extensions';
import sharp from 'sharp';
import { Surface, paint, v } from './mesh.mjs';

// All points on a sunlight ray share these two coordinates. Project the
// timbers once, then sample that image on the actual bank, water and flagstones.
export async function crossingShadow(casters, paving, ground, sun) {
  const project = (p) => [p.x - (p.y * sun[0]) / sun[1], p.z - (p.y * sun[2]) / sun[1]];
  const points = casters.flatMap((mesh) =>
    Array.from({ length: mesh.pos.length / 3 }, (_, i) => project(v(...mesh.pos.slice(3 * i, 3 * i + 3))))
  );
  const xmin = Math.floor(Math.min(...points.map((p) => p[0]))) - 1,
    zmin = Math.floor(Math.min(...points.map((p) => p[1]))) - 1;
  const width = Math.ceil(Math.max(...points.map((p) => p[0])) - xmin) + 1,
    depth = Math.ceil(Math.max(...points.map((p) => p[1])) - zmin) + 1;
  const scale = 32;
  let offset = 0;
  const svg = [];
  for (const mesh of casters) {
    for (let i = 0; i < mesh.indices.length; i += 3) {
      const tri = mesh.indices.slice(i, i + 3).map((id) => points[offset + id]);
      const coords = tri
        .map(([x, z]) => ((x - xmin) * scale).toFixed(2) + ',' + ((z - zmin) * scale).toFixed(2))
        .join(' ');
      svg.push('<polygon points="' + coords + '"/>');
    }
    offset += mesh.pos.length / 3;
  }
  const source =
    '<svg xmlns="http://www.w3.org/2000/svg" width="' +
    width * scale +
    '" height="' +
    depth * scale +
    '"><g fill="#233945" stroke="#233945" stroke-width=".65">' +
    svg.join('') +
    '</g></svg>';
  const { data, info } = await sharp(Buffer.from(source))
    .ensureAlpha()
    .blur(2)
    .raw()
    .toBuffer({ resolveWithObject: true });
  for (let i = 3; i < data.length; i += 4) data[i] = Math.round(data[i] * 0.33);
  // Discard receiver triangles outside the silhouettes (including their soft edges).
  // A summed-area table makes a conservative pixel-coverage query constant time.
  const stride = info.width + 1,
    coverage = new Uint32Array(stride * (info.height + 1));
  for (let y = 0; y < info.height; y++) {
    let count = 0;
    for (let x = 0; x < info.width; x++) {
      count += Number(data[4 * (y * info.width + x) + 3] > 0);
      coverage[(y + 1) * stride + x + 1] = coverage[y * stride + x + 1] + count;
    }
  }
  function covered(uv) {
    const edge = (k, limit) => uv.map((p) => p[k] * limit);
    const px = edge(0, info.width),
      py = edge(1, info.height);
    const lo = (a, n) => Math.max(0, Math.min(n, Math.floor(Math.min(...a)) - 1));
    const hi = (a, n) => Math.max(0, Math.min(n, Math.ceil(Math.max(...a)) + 1));
    const x0 = lo(px, info.width),
      x1 = hi(px, info.width),
      y0 = lo(py, info.height),
      y1 = hi(py, info.height);
    return (
      coverage[y1 * stride + x1] -
        coverage[y1 * stride + x0] -
        coverage[y0 * stride + x1] +
        coverage[y0 * stride + x0] >
      0
    );
  }
  const bytes = await sharp(data, { raw: info }).png().toBuffer();
  const surface = new Surface('Bluebell crossing · daylight shadows', false, 'Bluebell crossing cast shadows');
  const white = paint('#ffffff');
  function receive(tri) {
    const uv = tri.map((p) => {
      const [x, z] = project(p);
      return [(x - xmin) / width, (z - zmin) / depth];
    });
    if ([0, 1].some((k) => uv.every((p) => p[k] < 0) || uv.every((p) => p[k] > 1))) return;
    if (!covered(uv)) return;
    const area = Math.abs(
      (tri[1].x - tri[0].x) * (tri[2].z - tri[0].z) - (tri[2].x - tri[0].x) * (tri[1].z - tri[0].z)
    );
    if (area < 0.00001) return;
    const ids = tri.map((p, i) => surface.point(v(p.x, p.y + 0.006, p.z), white, uv[i]));
    surface.indices.push(...ids);
  }
  // The daylight ground is opaque, so only the highest visible receiver shows.
  for (let x = xmin - 3; x < xmin + width + 2; x++)
    for (let z = zmin - 2; z < zmin + depth + 3; z++) {
      const quad = [
        [x, z],
        [x + 1, z],
        [x + 1, z + 1],
        [x, z + 1]
      ].map(([a, b]) => v(a, ground(a, b) + 0.012, b));
      receive([quad[0], quad[2], quad[1]]);
      receive([quad[0], quad[3], quad[2]]);
    }
  const river = await new NodeIO()
    .registerExtensions([KHRMaterialsUnlit])
    .read('assets/about/village/bluebell-bend.glb');
  for (const mesh of river.getRoot().listMeshes()) {
    if (
      !['Bluebell · shallow channel', 'Bluebell · gravel shelves', 'Bluebell · water-worn stones'].includes(
        mesh.getName()
      )
    )
      continue;
    for (const primitive of mesh.listPrimitives()) {
      const pos = primitive.getAttribute('POSITION'),
        idx = primitive.getIndices().getArray();
      for (let i = 0; i < idx.length; i += 3) receive([0, 1, 2].map((k) => v(...pos.getElement(idx[i + k], []))));
    }
  }
  for (let i = 0; i < paving.indices.length; i += 3) {
    const tri = paving.indices.slice(i, i + 3).map((id) => v(...paving.pos.slice(id * 3, id * 3 + 3)));
    // The underside of a tile sits below the grout and never receives daylight.
    if (tri[1].clone().sub(tri[0]).cross(tri[2].clone().sub(tri[0])).y > 0) receive(tri);
  }
  return { surface, texture: { bytes, translucent: true } };
}
