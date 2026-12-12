// Metre-scale buildings in the landscape, including their landings. Share
// these X/Z bounds between Explore's eye-height transitions and fine grids.
export const exploreBuildings = [
  { minX: -25.25, maxX: -12, minZ: 25, maxZ: 33.25 }, // The Unmelted Cottage
  { minX: 25.75, maxX: 34.25, minZ: 19.5, maxZ: 29 }, // Chilli Jam Kitchen
  { // LS Supper Club sits on a level foundation above the sloping meadow.
    minX: 11.75, maxX: 28.25, minZ: 60, maxZ: 90,
    // Lower bounds for the ramp, landing and interior. The baked mesh sets the actual height.
    floors: [
      { minX: 18.25, maxX: 21.75, minZ: 61.5, maxZ: 63.75, level: -0.62 },
      { minX: 17.36, maxX: 22.64, minZ: 63.75, maxZ: 66.4, level: -0.38 },
      { minX: 13, maxX: 27, minZ: 66.4, maxZ: 87.2, level: -0.365 },
    ],
  },
];
