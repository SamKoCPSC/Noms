// From the repository root: node tools/about/village/waysides/build.mjs
import { readFile } from 'node:fs/promises';
import { groundHeight } from '../walking-world.js';
import { cottageGardens, simmerWall } from './gardens.mjs';
import { writeScenery } from './mesh.mjs';
import { ridge } from './ridge.mjs';
import { riverReaches } from './river.mjs';

const base = 'assets/models/terraced-village/';
const readJSON = async (path) => JSON.parse(await readFile(base + path, 'utf8'));
const [layout, plots, terrain] = await Promise.all(
  ['layout.json', 'source/wayside-cottages.json', 'source/world-environment.json'].map(readJSON)
);
const ground = (x, z) => groundHeight(layout, x, z);
const hills = await ridge(terrain);
const river = await riverReaches(layout, ground);
const surfaces = [
  ...simmerWall(layout, ground),
  ...cottageGardens(plots, ground),
  ...river.surfaces,
  hills.surface
];
await writeScenery('assets/about/village/waysides.glb', surfaces, {
  ...river.textures,
  [hills.surface.texture]: hills.texture
});
