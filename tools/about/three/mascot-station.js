// A single download contains a character in rig units and a separate station
// in metres. Detach the station before posing/scaling the character so the
// furniture stays put and the tap outline only includes the character.
export function attachStation(model, group) {
  const station = model.getObjectByName('Station');
  if (!station) throw new Error('Missing Station root in mascot GLB');
  group.add(station);
  station.traverse(node => {
    if (node.isMesh) node.material.toneMapped = false;
    // GLTFLoader replaces spaces in animation targets. Use the Blender
    // empty names consistently for the pose controls and interaction tests.
    else if (node.userData.name) node.name = node.userData.name;
  });
  return name => {
    const pivot = station.getObjectByName(name);
    if (!pivot) throw new Error('Missing station pivot: ' + name);
    return pivot;
  };
}
