import * as THREE from 'three';

// Rows are closed cross-sections. Reuse the same buffers as the wave travels
// over the rim and the waterfall narrows. No simulation state to rewind.
export function surface(parent, name, color, columns, rows) {
  const geometry = new THREE.BufferGeometry();
  const positions = new THREE.BufferAttribute(new Float32Array(3*columns*rows), 3);
  positions.setUsage(THREE.DynamicDrawUsage);
  geometry.setAttribute('position', positions);
  const indices = [];
  for (let j=0; j<rows-1; j++) {
    for (let i=0; i<columns; i++) {
      const a = j*columns+i, b = j*columns+(i+1)%columns;
      indices.push(a,b,a+columns, b,b+columns,a+columns);
    }
  }
  geometry.setIndex(indices);
  const material = new THREE.MeshStandardMaterial({ color, roughness:.17, side:THREE.DoubleSide });
  const mesh = new THREE.Mesh(geometry, material);
  mesh.name = name;
  mesh.frustumCulled = false;
  parent.add(mesh);
  return {
    mesh,
    set(i, j, x, y, z) { positions.setXYZ(j*columns+i, x, y, z); },
    update() {
      positions.needsUpdate = true;
      geometry.computeVertexNormals();
    },
  };
}
