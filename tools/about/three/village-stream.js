// A preview is renderable while its detail tier is still waiting. Keep one
// slot free so a visitor can jump past a slow background download.
export function createRoomStream(stops, entry, loadRoom, changed, { entryDetailed = true, upgradeWorld } = {}) {
  const rooms = stops.map((_, i) => ({ state: i === entry && entryDetailed ? 'ready' : 'waiting', attempts: 0 }));
  const order = stops.map((_, i) => i);
  let focus = entry, active = false, pending = 0, resident = Number(entryDetailed);
  let worldAttempts = 0;

  function request(index) {
    const room = rooms[index];
    room.state = 'loading';
    room.attempts++;
    pending++;
    loadRoom(index).then(() => {
      room.state = 'ready';
      resident++;
    }, () => {
      room.state = 'failed';
    }).finally(() => {
      pending--;
      changed();
      pump();
    });
  }

  function pump() {
    if (!active) return;
    const room = rooms[focus];
    if (pending < 2 && (room.state === 'waiting' || (room.state === 'failed' && room.attempts < 2))) {
      request(focus);
    }
    if (pending === 0) {
      // Upgrade the landscape in the background. A visitor jumping to a new
      // room can still use the other slot while the world is in flight.
      if (upgradeWorld && worldAttempts < 2) {
        worldAttempts++;
        pending++;
        upgradeWorld().then(() => { upgradeWorld = null; }, () => {}).finally(() => {
          pending--;
          changed();
          pump();
        });
        return;
      }
      const next = order.find(i => rooms[i].state === 'waiting');
      if (next !== undefined) request(next);
    }
  }

  return {
    update(progress, backwards, position) {
      active = true;
      if (resident === rooms.length) {
        if (upgradeWorld && worldAttempts < 2) pump();
        return null;
      }
      if (position) {
        // Distance to the footprint, so walking along a large building favors it.
        const distance = ({box: {min, max}}) =>
          Math.max(min[0] - position.x, 0, position.x - max[0]) ** 2 +
          Math.max(min[2] - position.z, 0, position.z - max[2]) ** 2;
        order.sort((a, b) => distance(stops[a]) - distance(stops[b]));
      } else {
        order.sort((a, b) => Math.abs(a - progress) - Math.abs(b - progress) ||
          (backwards ? a - b : b - a));
      }
      if (focus !== order[0]) {
        focus = order[0];
        // Revisit a failed room after a connection has recovered.
        if (rooms[focus].state === 'failed') rooms[focus].attempts = 1;
      }
      pump();
      return rooms[focus].state === 'ready' ? null : { index: focus, state: rooms[focus].state };
    },
    pause() { active = false; }
  };
}
