import * as THREE from 'three';

// A single aim point for the crosshair, the free mouse, and the touch prompt.
// Direct taps still use the finger position and must end on the same prop.
export function createExploreControls(canvas, signal, redraw) {
  const tour = canvas.closest('#about-tour');
  const surface = tour.querySelector('#village-look-surface');
  const prompt = tour.querySelector('#explore-prompt');
  const action = prompt?.querySelector('.explore-action');
  const sources = new Set();
  const ray = new THREE.Raycaster();
  const aim = new THREE.Vector2();
  const pointer = new THREE.Vector2();
  const options = { signal, capture: true };
  let current, gesture, hoverFrame, freeAim = false;
  let touch = globalThis.matchMedia?.('(pointer: coarse)').matches ?? false;
  const locked = () => document.pointerLockElement === surface;

  function at(e) {
    const box = canvas.getBoundingClientRect();
    return pointer.set((2 * (e.clientX - box.left)) / box.width - 1, 1 - (2 * (e.clientY - box.top)) / box.height);
  }
  function pick(point) {
    if (signal.aborted || document.hidden || tour.dataset.walking === undefined) return;
    for (const source of sources) {
      ray.far = Infinity;
      const target = source.hitTest(ray, point);
      if (target) return { source, target };
    }
  }
  function show(hit, render) {
    const changed = current?.target !== hit?.target;
    current = hit;
    if (prompt && changed) {
      prompt.hidden = !hit;
      if (hit) action.textContent = hit.target.action;
    }
    if (changed && render && !signal.aborted) redraw();
  }
  function refresh(render = true) {
    if (signal.aborted) return;
    if (!freeAim || locked()) aim.set(0, 0);
    surface.toggleAttribute?.('data-centered', !freeAim || locked());
    prompt?.toggleAttribute('data-touch', touch);
    show(pick(aim), render);
  }
  function activate(hit) {
    if (!hit) return;
    hit.source.play(hit.target);
    refresh();
  }
  function useFocus() {
    const hit = pick(aim);
    if (hit && hit.target === current?.target) activate(hit);
    else refresh();
  }
  function center() {
    freeAim = false;
    refresh();
  }
  function cancel() { gesture = null; }

  surface.addEventListener('pointerdown', e => {
    if (!e.isPrimary || e.button !== 0) return;
    touch = e.pointerType === 'touch';
    const captured = locked();
    freeAim = !touch && !captured;
    const hit = pick(captured ? pointer.set(0, 0) : at(e));
    if (freeAim) aim.copy(pointer);
    gesture = hit ? { id: e.pointerId, x: e.clientX, y: e.clientY, captured, hit } : null;
    // Leave ordinary scenery clicks to the mouse capture handler.
    if (gesture && !captured && e.pointerType === 'mouse') e.stopImmediatePropagation();
    if (touch) refresh();
  }, options);
  surface.addEventListener('pointermove', e => {
    if (gesture?.id === e.pointerId && !gesture.captured &&
        Math.hypot(e.clientX - gesture.x, e.clientY - gesture.y) > 8) cancel();
    if (e.pointerType !== 'mouse' || locked() || e.buttons) return;
    touch = false;
    freeAim = true;
    aim.copy(at(e));
    if (!hoverFrame) hoverFrame = requestAnimationFrame(() => {
      hoverFrame = null;
      refresh();
    });
  }, options);
  surface.addEventListener('pointerup', e => {
    if (gesture?.id !== e.pointerId) return;
    const { captured, hit } = gesture;
    cancel();
    const end = pick(captured ? pointer.set(0, 0) : at(e));
    if (end?.target === hit.target) activate(hit);
  }, options);
  surface.addEventListener('pointercancel', cancel, options);
  surface.addEventListener('pointerleave', e => {
    if (!locked() && e.pointerType === 'mouse' && e.relatedTarget !== prompt) center();
  }, options);
  document.addEventListener('pointerlockchange', center, { signal });
  document.addEventListener('visibilitychange', () => { cancel(); center(); }, { signal });
  document.addEventListener('keydown', e => {
    if (tour.dataset.walking === undefined || e.defaultPrevented || e.isComposing || e.altKey || e.ctrlKey || e.metaKey ||
        e.target?.closest?.('input, textarea, select, [contenteditable], [role="dialog"], nav, noms-tour-soundtrack')) return;
    if (freeAim && e.key.startsWith('Arrow')) center();
    if (e.repeat || e.key.toLowerCase() !== 'f' || !current) return;
    e.preventDefault();
    useFocus();
  }, { signal });
  prompt?.addEventListener('click', useFocus, { signal });
  signal.addEventListener('abort', () => {
    if (hoverFrame) cancelAnimationFrame(hoverFrame);
    cancel();
    show(undefined, false);
    sources.clear();
  }, { once: true });
  return {
    tour, surface, refresh, cancel,
    get focus() { return current?.target; },
    register(hitTest, play) { sources.add({ hitTest, play }); },
  };
}
