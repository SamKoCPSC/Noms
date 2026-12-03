// Older saved review layouts contain the Bluebell bend as a single companion.
export function sceneryModels(lighting) {
  if (lighting?.scenery) return lighting.scenery;
  return lighting?.river_bend ? [{ id: 'bluebell-bend', model: lighting.river_bend }] : [];
}
