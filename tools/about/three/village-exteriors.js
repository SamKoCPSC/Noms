import * as THREE from 'three';

// Blender stores each building in world space with local pivots at the
// threshold and eaves. Keep real openings aligned with walking collisions.
function bindShell(layout,index,root) {
  const {position:[cx,,cz], yaw, halfSize:[side,front]} = layout.walk.stops[index];
  const {id} = layout.stops[index];
  const {door,entry} = root.userData;
  const openSide = Math.sign(door);
  const c = Math.cos(yaw), s = Math.sin(yaw);
  const walls = root.getObjectByName(id+'-walls');
  const cap = root.getObjectByName(id+'-roof');
  for (const part of root.children) part.material.toneMapped = false;
  return {
    root,
    update(progress,opening,weight) {
      // Some legs turn almost 180 degrees just before the stop. Keep the
      // storefront intact until the camera has rounded that corner.
      const range = {library:.34, bedroom:.32, bakery:.24, 'corporate-office':.065}[id] ?? .12;
      const distance = index===0 && opening>0 ? opening/.58 : Math.abs(progress-index)/range;
      const cover=THREE.MathUtils.smoothstep(distance,.13,.64);
      const lid=THREE.MathUtils.smoothstep(distance,.56,.98);
      walls.scale.y=THREE.MathUtils.lerp(cover,1,weight);
      walls.visible=walls.scale.y>0;
      cap.scale.setScalar(THREE.MathUtils.lerp(lid,1,weight));
      cap.visible=cap.scale.x>0;
    },
    blocks(x,z,radius) {
      const u=(x-cx)*c-(z-cz)*s;
      const v=(x-cx)*s+(z-cz)*c;
      const margin=radius+.16;
      return (Math.abs(u-openSide*side)<margin && Math.abs(v)<front+margin) ||
        (Math.abs(v-front)<margin && Math.abs(u-door)>entry-margin && Math.abs(u)<side+margin);
    },
  };
}

export function createVillageExteriors(layout,collision,root) {
  const shells = root.children.map(building => {
    const index = layout.stops.findIndex(stop => stop.id === building.name);
    return bindShell(layout,index,building);
  });
  return {
    root,
    update(progress,opening,weight) {
      for(const shell of shells) shell.update(progress,opening,weight);
    },
    gap(x,z,bottom,level,radius) {
      if(shells.some(shell=>shell.blocks(x,z,radius))) return null;
      return collision.gap(x,z,bottom,level,radius);
    },
  };
}
