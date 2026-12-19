import * as THREE from 'three';

// Furniture blocks the walking body, but stays out of the tap ray.
export function withMascotFootprint(map,origin,yaw,halfWidth,back,front) {
  const c=Math.cos(yaw), s=Math.sin(yaw);
  return {
    gap(x,z,bottom,level,radius) {
      const dx=x-origin.x, dz=z-origin.z;
      const u=dx*c-dz*s, v=dx*s+dz*c;
      if (Math.abs(u)<halfWidth+radius && v>back-radius && v<front+radius) return null;
      return map.gap(x,z,bottom,level,radius);
    }
  };
}

// One greeting can wait for a routine to finish. It never consumes a slot
// in the shuffled round, and each mascot has its own clock and queue.
export function mascotReactions(durations, random = Math.random) {
  const ambientActions = Object.keys(durations).filter(name => name !== 'wave');
  let remaining = [], previous, action, started = 0, nextAt, pending = false;
  return {
    tap() {
      if (action !== 'wave') pending = true;
    },
    sample(now) {
      if (action && now-started >= durations[action]) {
        action = undefined;
        nextAt = undefined;
      }
      if (!action) {
        if (pending) {
          action = 'wave';
          pending = false;
        } else {
          nextAt ??= now + 3 + 3*random();
          if (now < nextAt) return {action:undefined,elapsed:0};
          if (!remaining.length) remaining = [...ambientActions];
          const choices = remaining.filter(name => name !== previous);
          action = choices[Math.floor(random()*choices.length)];
          remaining.splice(remaining.indexOf(action),1);
          previous = action;
        }
        started = now;
      }
      return {action, elapsed:now-started};
    },
    reset() {
      remaining = [];
      previous = action = nextAt = undefined;
      pending = false;
    }
  };
}

// The bakery and vegetable bed can be in the same view. When the walking
// camera is still, advance all visible mascots before drawing the world once.
export function createMascotClock(redraw) {
  const active=new Set();
  let frame=null;
  function animate(now) {
    frame=null;
    if (!document.hidden) {
      let changed=false;
      for (const advance of active) if (advance(now)) changed=true;
      if (changed) redraw();
    }
    if (active.size) frame=requestAnimationFrame(animate);
  }
  return {
    ambientPaused:false,
    start(advance) {
      active.add(advance);
      if (frame===null) frame=requestAnimationFrame(animate);
    },
    stop(advance) {
      active.delete(advance);
      if (!active.size && frame!==null) {
        cancelAnimationFrame(frame);
        frame=null;
      }
    }
  };
}

export function createMascot({name, group, model, pose, reactions, height, water = -Infinity},
    camera, controls, signal, clock, collision) {
  const focus = {action:'wave to '+name, meshes:[], occluders:[]};
  for (const root of group.children) {
    root.traverse(part=>{
      if (!part.isMesh) return;
      if (root===model) focus.meshes.push(part);
      else if (!part.material.transparent) focus.occluders.push(part);
    });
  }
  const target = new THREE.Sphere(new THREE.Vector3(),.69);
  const frustum = new THREE.Frustum(), matrix = new THREE.Matrix4();
  const bounds = new THREE.Sphere(group.position.clone(),3.5);
  const viewer = new THREE.Vector3();
  let last = 0, time = 0, visitorYaw = 0;
  group.visible = false;
  const sample = new THREE.Vector3();
  function clearView(ray,sphere) {
    const distance = ray.intersectSphere(sphere,sample).distanceTo(ray.origin);
    for (let d=.1; d<distance; d+=.12) {
      ray.at(d,sample);
      if (!collision.gap(sample.x,sample.z,-Infinity,sample.y,.025)) return false;
    }
    return true;
  }
  controls.register((ray,pointer) => {
    if (!group.visible) return false;
    // Follow the moving mascot, including dives, jumps and hops.
    target.center.copy(model.position);
    target.center.y += height;
    group.localToWorld(target.center);
    if (target.center.y < group.position.y+water || camera.position.distanceTo(target.center)>7) return false;
    ray.setFromCamera(pointer,camera);
    return ray.ray.intersectsSphere(target) && clearView(ray.ray,target) && focus;
  }, () => reactions.tap());

  function tick(now) {
    const dt = Math.min(.1,(now-last)/1000);
    last = now;
    if (clock.ambientPaused) return;
    time += dt;
    const {action,elapsed} = reactions.sample(time);
    // Capture a single bearing for the turn, including visitors behind the mascot.
    // Crossing the ±π seam during a wave must not change the turn.
    if (action==='wave' && elapsed===0) {
      controls.tour.dispatchEvent?.(new CustomEvent('noms:discovery', {
        bubbles: true, detail: 'village.wave.' + name.toLowerCase()
      }));
      group.worldToLocal(viewer.copy(camera.position));
      visitorYaw = Math.atan2(viewer.x,viewer.z);
    }
    pose(time,action,elapsed,visitorYaw);
  }

  function advance(now) {
    if (now-last<30) return false;
    tick(now);
    return true;
  }
  function stop() {
    clock.stop(advance);
    group.visible = false;
  }
  signal.addEventListener('abort',stop,{once:true});
  return {
    group,
    update(walk) {
      const nearby = walk?.[0]>=.999 && camera.position.distanceTo(group.position)<26;
      if (!nearby) reactions.reset();
      if (!nearby || !frustum.setFromProjectionMatrix(
        matrix.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse)).intersectsSphere(bounds)) {
        if (group.visible) stop();
        return;
      }
      group.visible = true;
      tick(performance.now());
      clock.start(advance);
    }
  };
}
