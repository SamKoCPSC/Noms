// Metre-scale buildings in the landscape, including their landings. Share
// these X/Z bounds between Explore's eye-height transitions and fine grids.
const stockPot = { id: 'stock-pot', minX: 85.75, maxX: 94.375, minZ: -45.5, maxZ: -33, foundation: 1.095 };

export const exploreBuildings = [
  { id: 'unmelted', minX: -25.25, maxX: -12, minZ: 25, maxZ: 33.25 }, // The Unmelted Cottage
  { id: 'chilli-jam', minX: 25.75, maxX: 34.25, minZ: 19.5, maxZ: 29 }, // Chilli Jam Kitchen
  stockPot,
];
