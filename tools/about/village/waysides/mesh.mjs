// World-space, vertex-painted scenery. Each named batch is independently editable in Blender.
import { Color, Vector3 } from 'three';
import { Document, NodeIO } from '@gltf-transform/core';
import { KHRMaterialsUnlit } from '@gltf-transform/extensions';

export const v = (x, y, z) => new Vector3(x, y, z);
export const tau = Math.PI * 2;
export function seeded(seed) {
  return () => (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296;
}
export const paint = (hex, light = 1) => new Color(hex).multiplyScalar(light);
const sun = v(-0.6, 1, 0.5).normalize();

export class Surface {
  constructor(name, solid = false, texture) {
    Object.assign(this, { name, solid, texture, pos: [], color: [], uv: [], indices: [] });
  }
  point(p, color, uv) {
    this.pos.push(p.x, p.y, p.z);
    for (const c of color.toArray()) this.color.push(Math.min(255, Math.max(0, Math.round(c * 255))));
    this.color.push(255);
    if (uv) this.uv.push(...uv);
    return this.pos.length / 3 - 1;
  }
  face(points, color) {
    const normal = points[1].clone().sub(points[0]).cross(points[2].clone().sub(points[0])).normalize();
    const shade = color.clone().multiplyScalar(0.78 + 0.28 * Math.max(0, normal.dot(sun)) + 0.07 * normal.y);
    const ids = points.map((p) => this.point(p, shade));
    for (let i = 1; i < ids.length - 1; i++) this.indices.push(ids[0], ids[i], ids[i + 1]);
  }
  join(a, b, closed = true) {
    for (let i = 0; i < (closed ? a.length : a.length - 1); i++) {
      const j = (i + 1) % a.length;
      this.indices.push(a[i], b[i], a[j], a[j], b[i], b[j]);
    }
  }
}

// Cross-sections can vary in diameter and shade along a stem, rock or piece of joinery.
export function tube(mesh, a, b, profile, hex, sides = 8, phase = 0, oval = 1) {
  const axis = b.clone().sub(a).normalize(),
    across = v(0, 1, 0);
  if (Math.abs(axis.y) > 0.92) across.set(0, 0, 1);
  across.cross(axis).normalize();
  const up = axis.clone().cross(across),
    color = paint(hex);
  let first, last;
  for (const [t, r, light = 1] of profile) {
    const center = a.clone().lerp(b, t);
    const ring = Array.from({ length: sides }, (_, i) => {
      const angle = phase + (tau * i) / sides;
      const normal = across.clone().multiplyScalar(Math.cos(angle)).addScaledVector(up, Math.sin(angle));
      const p = center
        .clone()
        .addScaledVector(across, Math.cos(angle) * r)
        .addScaledVector(up, Math.sin(angle) * r * oval);
      return mesh.point(
        p,
        color.clone().multiplyScalar(light * (0.71 + 0.33 * Math.max(0, normal.dot(sun)) + 0.06 * normal.y))
      );
    });
    if (last) mesh.join(last, ring);
    else first = ring;
    last = ring;
  }
  for (let i = 1; i < sides - 1; i++)
    mesh.indices.push(first[0], first[i + 1], first[i], last[0], last[i], last[i + 1]);
}
export function pole(mesh, a, b, r, hex, sides = 6) {
  tube(
    mesh,
    a,
    b,
    [
      [0, r, 0.86],
      [1, r, 1]
    ],
    hex,
    sides
  );
}
export function board(mesh, frame, x, y, z, w, h, d, hex) {
  const ring = (height) =>
    [
      [-1, -1],
      [-1, 1],
      [1, 1],
      [1, -1]
    ].map(([u, s]) => frame(x + (u * w) / 2, height, z + (s * d) / 2));
  const low = ring(y - h / 2),
    high = ring(y + h / 2),
    color = paint(hex);
  mesh.face(high, color);
  mesh.face([...low].reverse(), color);
  for (let i = 0; i < 4; i++) mesh.face([low[i], low[(i + 1) % 4], high[(i + 1) % 4], high[i]], color);
}

export function leaf(mesh, base, tip, width, hex, fold = 0.2) {
  const dir = tip.clone().sub(base),
    lateral = v(-dir.z, 0, dir.x);
  if (lateral.lengthSq() < 0.00001) lateral.set(1, 0, 0);
  lateral.normalize().multiplyScalar(width);
  const mid = base.clone().addScaledVector(dir, 0.55),
    left = mid.clone().add(lateral),
    right = mid.clone().sub(lateral);
  const ridge = mid.clone();
  ridge.y += width * fold;
  const color = paint(hex);
  const a = mesh.point(base, color.clone().multiplyScalar(0.62)),
    b = mesh.point(left, color.clone().multiplyScalar(0.87));
  const c = mesh.point(ridge, color.clone().multiplyScalar(1.1)),
    d = mesh.point(right, color),
    e = mesh.point(tip, color);
  mesh.indices.push(a, b, c, b, e, c, a, c, d, c, e, d);
}

export async function writeScenery(path, surfaces, textures) {
  const doc = new Document(),
    unlit = doc.createExtension(KHRMaterialsUnlit),
    buf = doc.createBuffer();
  const scene = doc.createScene('Village waysides'),
    materials = new Map();
  const attr = (type, data) => doc.createAccessor().setBuffer(buf).setType(type).setArray(data);
  for (const g of surfaces) {
    const label = g.texture ?? 'Painted daylight';
    if (!materials.has(label)) {
      const mat = doc
        .createMaterial(label)
        .setDoubleSided(true)
        .setMetallicFactor(0)
        .setRoughnessFactor(1)
        .setExtension('KHR_materials_unlit', unlit.createUnlit());
      if (g.texture) {
        const t = textures[g.texture];
        mat.setBaseColorTexture(doc.createTexture(label).setImage(t.bytes).setMimeType('image/png'));
        if (t.translucent) {
          mat.setAlphaMode('BLEND');
          mat.getBaseColorTextureInfo().setWrapS(33071).setWrapT(33071); // CLAMP_TO_EDGE
        }
        if (t.mask) mat.setAlphaMode('MASK').setAlphaCutoff(0.38);
      }
      materials.set(label, mat);
    }
    const indices = g.pos.length / 3 > 65535 ? Uint32Array : Uint16Array;
    const p = doc
      .createPrimitive()
      .setMaterial(materials.get(label))
      .setAttribute('POSITION', attr('VEC3', Float32Array.from(g.pos)))
      .setAttribute('COLOR_0', attr('VEC4', Uint8Array.from(g.color)).setNormalized(true))
      .setIndices(attr('SCALAR', indices.from(g.indices)));
    if (g.texture) p.setAttribute('TEXCOORD_0', attr('VEC2', Float32Array.from(g.uv)));
    scene.addChild(
      doc.createNode(g.name).setExtras({ walkable: g.solid }).setMesh(doc.createMesh(g.name).addPrimitive(p))
    );
  }
  await new NodeIO().registerExtensions([KHRMaterialsUnlit]).write(path, doc);
}
