export async function loadVillage(canvas, catalog, bridge) {
  const { createVillage } = await import(bridge);
  return createVillage(canvas, JSON.parse(catalog));
}
export async function readyVillage(view) { return view.ready; }
export function drawVillage(view, progress, width, height, slot, openingDistance, look, walk) { return view.draw(progress, width, height, Array.from(slot), openingDistance, look, walk); }
export function pauseVillageStreaming(view) { view.pauseStreaming(); }
export function disposeVillage(view) { view.dispose(); }

export function captureWalkMouse(surface) {
  // Sandboxed embeds can refuse pointer lock. Drag-to-look still works there.
  try { surface.requestPointerLock?.()?.catch(() => {}); } catch {}
}

const readers = new WeakMap();
export function setVillageReading(root, enabled, names) {
  const current = readers.get(root);
  if (!enabled) {
    current?.abort();
    readers.delete(root);
    return;
  }
  if (current) return;
  const controller = new AbortController();
  readers.set(root, controller);
  const urls = names.split(',').map(name => root.getAttribute(`data-village-${name}-url`));
  import(root.dataset.villageBridgeUrl).then(({ mountReader }) => {
    if (!controller.signal.aborted) mountReader(root, urls, controller.signal);
  }).catch(error => console.warn('Using About chapter posters', error));
}
