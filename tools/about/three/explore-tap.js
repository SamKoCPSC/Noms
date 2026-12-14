import * as THREE from 'three';

// Share the same aiming and drag rules across Explore secrets. With mouse
// capture, the crosshair stays centred regardless of the cursor position.
export function bindExploreTap(canvas, surface, hitTest, play, signal) {
  const ray = new THREE.Raycaster();
  const pointer = new THREE.Vector2();
  const options = { signal, capture: true };
  let gesture = null;

  function hits(e, locked) {
    if (locked) pointer.set(0, 0);
    else {
      const box = canvas.getBoundingClientRect();
      pointer.set((2 * (e.clientX - box.left)) / box.width - 1, 1 - (2 * (e.clientY - box.top)) / box.height);
    }
    return hitTest(ray, pointer);
  }

  const cancel = () => { gesture = null; };
  surface.addEventListener('pointerdown', (e) => {
    if (!e.isPrimary || e.button !== 0) return;
    const locked = document.pointerLockElement === surface;
    // A batched model can contain adjacent targets. Require the same one on release.
    const target = hits(e, locked);
    gesture = target ? { id: e.pointerId, x: e.clientX, y: e.clientY, locked, target } : null;
    // Leave ordinary scenery clicks to the mouse capture handler.
    if (gesture && !locked && e.pointerType === 'mouse') e.stopImmediatePropagation();
  }, options);
  surface.addEventListener('pointermove', (e) => {
    if (gesture?.id === e.pointerId && !gesture.locked &&
        Math.hypot(e.clientX - gesture.x, e.clientY - gesture.y) > 8) cancel();
  }, options);
  surface.addEventListener('pointerup', (e) => {
    if (gesture?.id !== e.pointerId) return;
    const { locked, target } = gesture;
    cancel();
    if (hits(e, locked) === target) play(target);
  }, options);
  surface.addEventListener('pointercancel', cancel, options);
  return cancel;
}
