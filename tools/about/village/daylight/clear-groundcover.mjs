import { execFileSync } from 'node:child_process';
import { loadMeadowFaces } from '../grass-collision-filter.mjs';

// Reuse the placement study's actual curve samples. The generous verge also
// covers the small gaps between samples and the packed GLB's quantization.
function plotTests() {
  const directory = 'assets/models/explore-studies/source';
  const data = execFileSync('python3', ['-B', '-c', `
import json
from plots import PLOTS
print(json.dumps([dict(vars(p), walk=list(p.walk())) for p in PLOTS.values()]))
`], { cwd: directory, stdio: ['ignore', 'pipe', 'inherit'] });
  return JSON.parse(data).map(({ center: [cx, cz], yaw, width, depth, apron = 1.53, walk }) => {
    const c = Math.cos(yaw * Math.PI / 180), s = Math.sin(yaw * Math.PI / 180);
    return (x, z, padding) => {
      const right = (x - cx) * c - (z - cz) * s;
      const forward = (x - cx) * s + (z - cz) * c;
      if (Math.abs(right) <= width / 2 + .24 + padding &&
          forward >= -depth / 2 - .22 - padding && forward <= depth / 2 + apron + padding) return true;
      return walk.some(([px, pz]) => (x - px) ** 2 + (z - pz) ** 2 <= (1.04 + padding) ** 2);
    };
  });
}

// vegetation.py emits 3 three-sided blades per tuft. Flowers span multiple
// material batches: a 16-triangle stem/leaf group, a four-triangle centre
// per bloom, and four triangles per petal. Test each part at the same stem
// tip in X/Z with room for the 38 cm leaves and up to 8 cm lean per axis.
function selectPlants({ name, indices, vertices }, plots, totals) {
  const grass = name.startsWith('Folded meadow grass ');
  const stem = name.startsWith('Meadow stems and leaves ');
  const center = name.startsWith('Golden flower centers ');
  const spikes = name.startsWith('Lavender flower spikes ');
  if (!(grass || stem || center || spikes || /^(Ivory daisy|Buttercup) petals /.test(name))) return [];
  const triangles = grass ? 9 : center ? 4 : (stem || spikes) ? 16 : 24;
  const size = 3 * triangles;
  if (indices.length % size) throw Error('Unexpected meadow grouping: ' + name);
  const selected = [];
  for (let i = 0; i < indices.length; i += size) {
    let covered;
    if (grass) {
      // A blade's tip is at most 0.23 × 0.62 m from its centre, plus
      // 0.085 m to the farthest corner of its base. Clear the whole tuft.
      covered = false;
      for (let j = i; j < i + size && !covered; j += 9) {
        const [x, , z] = vertices[indices[j + 1]];
        covered = plots.some(test => test(x, z, .25));
      }
    } else {
      let [x, , z] = vertices[indices[i + 1]];
      if (!stem && !center) {
        // Opposite petals have a common midpoint at the stem tip.
        const opposite = vertices[indices[i + 1 + size / 2]];
        x = (x + opposite[0]) / 2;
        z = (z + opposite[2]) / 2;
      }
      covered = plots.some(test => test(x, z, .50));
    }
    if (covered) selected.push(...indices.slice(i, i + size));
  }
  totals[grass ? 'grass' : 'flowers'] += selected.length / 3;
  return selected;
}

export async function clearGroundcover(root, previous = { grass: 0, flowers: 0 }) {
  const plots = plotTests();
  const totals = { grass: 0, flowers: 0 };
  // A freshly baked terrain includes every plant. A cached assembly has
  // already omitted the number of faces recorded in its matching receipt.
  const faces = await loadMeadowFaces(
    mesh => selectPlants(mesh, plots, totals),
    previous.grass + previous.flowers
  );
  // Only trim indices matched to the authored vegetation. These chunks also
  // contain paving, signs, rocks and trees whose colours and UVs must survive.
  for (const node of root.listNodes()) {
    if (!node.getName().startsWith('Baked village landscape vertex lighting')) continue;
    const m = node.getWorldMatrix();
    for (const primitive of node.getMesh().listPrimitives()) {
      const positions = primitive.getAttribute('POSITION'), index = primitive.getIndices();
      const points = Array.from({ length: positions.getCount() }, (_, i) => {
        const [x, y, z] = positions.getElement(i, []);
        return [
          m[0] * x + m[4] * y + m[8] * z + m[12],
          m[1] * x + m[5] * y + m[9] * z + m[13],
          m[2] * x + m[6] * y + m[10] * z + m[14]
        ];
      });
      const order = index.getArray();
      let kept = 0;
      for (let i = 0; i < order.length; i += 3) {
        const a = order[i], b = order[i + 1], c = order[i + 2];
        if (faces.take(points[a], points[b], points[c])) continue;
        order[kept++] = a;
        order[kept++] = b;
        order[kept++] = c;
      }
      if (kept !== order.length) index.setArray(order.slice(0, kept));
    }
  }
  faces.verify();
  return totals;
}
