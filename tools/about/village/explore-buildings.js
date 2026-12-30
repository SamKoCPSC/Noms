// Metre-scale buildings in the landscape, including their landings. Share
// these X/Z bounds between Explore's eye-height transitions and fine grids.
const stockPot = { id: 'stock-pot', minX: 85.75, maxX: 94.375, minZ: -45.5, maxZ: -33, foundation: 1.095 };

export const exploreBuildings = [
  { id: 'unmelted', minX: -25.25, maxX: -12, minZ: 25, maxZ: 33.25 }, // The Unmelted Cottage
  { id: 'chilli-jam', minX: 25.75, maxX: 34.25, minZ: 19.5, maxZ: 29 }, // Chilli Jam Kitchen
  stockPot,
  { // The Sauce sits on a level foundation above the sloping meadow.
    id: 'sauce', minX: 11.75, maxX: 28.25, minZ: 60, maxZ: 90,
    // Lower bounds for the ramp, landing and interior. The baked mesh sets the actual height.
    floors: [
      { minX: 18.25, maxX: 21.75, minZ: 61.5, maxZ: 63.75, level: -0.62 },
      { minX: 17.36, maxX: 22.64, minZ: 63.75, maxZ: 66.4, level: -0.38 },
      { minX: 13, maxX: 27, minZ: 66.4, maxZ: 87.2, level: -0.365 },
    ],
  },
  { id: 'ham-cheese', minX: 10.75, maxX: 20, minZ: -89.25, maxZ: -79.5 },
  { id: 'french-alliums', minX: 38.75, maxX: 48.75, minZ: -8.75, maxZ: 0.25 },
  { id: 'ninos', minX: 34.75, maxX: 46.75, minZ: 49.75, maxZ: 62 },
  { id: 'apricot-villa', minX: -34, maxX: -19, minZ: 62, maxZ: 76 },
  { id: 'just-one-more-slice', minX: 70.5, maxX: 83, minZ: -57.25, maxZ: -43.25 },
  { id: 'immeasurable-chicken', minX: 74.25, maxX: 87.75, minZ: -31.25, maxZ: -16.75 },
  { id: 'fresh-pot-coffee', minX: -63.75, maxX: -52, minZ: 62.5, maxZ: 75.25 },
];
