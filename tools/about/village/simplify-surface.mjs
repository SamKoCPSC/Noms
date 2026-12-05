import { compactPrimitive } from '@gltf-transform/functions';
import { MeshoptSimplifier } from 'meshoptimizer';

export function simplifySurfaceGeometry(doc, primitive, { ratio, error, flags = [], attributeWeights }) {
  const indices = primitive.getIndices();
  const positions = primitive.getAttribute('POSITION');
  // Include UVs, vertex lighting and normals in the collapse cost to protect atlas seams,
  // painted shadows and specular highlights when reducing curved or coplanar surfaces.
  const attributes = [], weights = [];
  for (const [semantic, weight] of Object.entries(attributeWeights)) {
    const attribute = primitive.getAttribute(semantic);
    if (attribute) {
      attributes.push(attribute);
      weights.push(...Array(attribute.getElementSize()).fill(weight));
    }
  }
  const points = new Float32Array(positions.getCount() * 3);
  const values = new Float32Array(positions.getCount() * weights.length);
  const value = [];
  for (let i = 0, offset = 0; i < positions.getCount(); i++) {
    positions.getElement(i, value);
    for (let axis = 0; axis < 3; axis++) points[i * 3 + axis] = value[axis];
    for (const attribute of attributes) {
      attribute.getElement(i, value);
      for (let k = 0; k < attribute.getElementSize(); k++) values[offset++] = value[k];
    }
  }
  const source = Uint32Array.from(indices.getArray());
  const target = Math.floor(indices.getCount() / 3 * ratio) * 3;
  const [simplified] = MeshoptSimplifier.simplifyWithAttributes(
    source, points, 3, values, weights.length, weights, null, target, error, flags,
  );
  if (simplified.length === source.length) return;
  if (!simplified.length) { primitive.dispose(); return; }
  primitive.setIndices(doc.createAccessor().setType('SCALAR').setArray(simplified).setBuffer(indices.getBuffer()));
  compactPrimitive(primitive);
}
