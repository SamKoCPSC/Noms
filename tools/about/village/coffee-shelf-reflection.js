import { Color, Mesh, MeshBasicMaterial, PlaneGeometry, PMREMGenerator, Scene } from 'three';

// Approximate the broad window, jamb and shelf reflections that describe the
// curve of the steel. The outdoor sky/grass probe is uniform at this scale.
function bakeShelfReflection(renderer) {
  const room = new Scene();
  room.background = new Color(.24, .23, .21);
  const plane = new PlaneGeometry();
  function panel(x, y, z, width, height, luminance) {
    const material = new MeshBasicMaterial({
      color: new Color(luminance, luminance * .98, luminance * .96)
    });
    const surface = new Mesh(plane, material);
    surface.position.set(x, y, z);
    surface.scale.set(width, height, 1);
    surface.lookAt(0, y, 0);
    room.add(surface);
  }
  panel(-2, -.25, 1.1, 1.55, 6, 3.1);
  panel(.7, 0, 2.1, .5, 5, .075);
  panel(1.6, 0, .9, .58, 5, 2.3);
  panel(1.5, .1, -1.9, 2.2, 5, 1.3);
  panel(-1.9, 0, -1.4, .55, 4, 2.7);

  const generator = new PMREMGenerator(renderer);
  try {
    return generator.fromScene(room, .05, .1, 20, { size: 64 });
  } finally {
    generator.dispose();
    plane.dispose();
    for (const surface of room.children) surface.material.dispose();
  }
}

export function createCoffeeShelfReflection(renderer) {
  let target;
  return {
    apply(material) {
      const intensity = material.userData.village_coffee_shelf_reflection;
      if (typeof intensity !== 'number') return;
      target ??= bakeShelfReflection(renderer);
      material.envMap = target.texture;
      material.envMapIntensity = intensity;
    },
    dispose() {
      target?.dispose();
      target = null;
    }
  };
}
