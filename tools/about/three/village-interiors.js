import { exploreBuildings } from '../village/explore-buildings.js';

// Start only after the first draw. Background requests run one at a time,
// independent of the story progress bar and chapter replacement slots.
export function createInteriorStream(urls, load, redraw) {
  const rooms = exploreBuildings.filter(b => urls?.[b.id]).map(bounds => ({
    bounds, root: null, loading: false, retryAt: 0, distance: Infinity,
  }));
  let active = false, walking = false, timer = null;

  function schedule() {
    if (active && timer === null && rooms.some(r => !r.root && !r.loading && !r.retryAt)) {
      timer = setTimeout(() => {
        timer = null;
        pump();
      }, 300);
    }
  }

  function pump() {
    if (!active) return;
    const pending = rooms.filter(r => r.loading).length;
    // A visitor sprinting towards another building can skip a slow prefetch.
    const nearest = rooms[0];
    const urgent = walking && nearest?.distance < 25 && !nearest.root && !nearest.loading;
    if (pending >= (urgent ? 2 : 1)) return;
    const room = rooms.find(r => !r.root && !r.loading && !r.retryAt);
    if (!room || (pending && room !== nearest)) return;
    const { id } = room.bounds;
    room.loading = true;
    load(urls[id], !urgent, id).then(root => {
      room.root = root;
      root.visible = room.distance < 50;
      if (active && root.visible) redraw();
    }, error => {
      if (error.name === 'AbortError' && !active) return;
      room.retryAt = performance.now() + 15000;
      console.warn('Could not load interior', id, error);
    }).finally(() => {
      room.loading = false;
      schedule();
    });
  }

  return {
    update({ x, z }, exploring) {
      walking = exploring;
      for (const room of rooms) {
        const { minX, maxX, minZ, maxZ } = room.bounds;
        room.distance = Math.hypot(Math.max(minX-x, x-maxX, 0), Math.max(minZ-z, z-maxZ, 0));
        if (room.root) room.root.visible = room.distance < 50;
        if (walking && room.distance < 50 && room.retryAt && performance.now() >= room.retryAt) {
          room.retryAt = 0;
        }
      }
      rooms.sort((a, b) => a.distance - b.distance);
      if (!active) {
        active = true;
        schedule();
      }
      if (walking && rooms[0]?.distance < 50) pump();
      return rooms.some(r => r.loading && r.distance < 50);
    },
    pause() {
      active = false;
      clearTimeout(timer);
      timer = null;
    },
  };
}
