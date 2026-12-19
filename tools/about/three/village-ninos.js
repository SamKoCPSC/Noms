import { MathUtils } from 'three';
import { createWaiter } from './village-waiter.js';

export const ninos = {
  prefix: 'Nino’s · ',
  props: [
    {
      name: 'Bell',
      action: 'ring the bell',
      audio: 'myNameIsNinoUrl',
      label: 'My name’s NINOOO!',
      animate: ({ bounds }, room, camera) => createWaiter(bounds, room, camera),
    },
    {
      name: 'Photos',
      movingPart: 'Photos',
      action: 'inspect the cleaning photos',
      label: '8:00–8:02 AM · An entire cleaning shift.',
      durationMs: 3200,
      animate: inspectPhotos,
    },
  ],
};

function inspectPhotos({ pivot, origin }) {
  return {
    draw(t) {
      const lift = MathUtils.smootherstep(Math.min(t, 1 - t), 0, .16);
      pivot.position.y = origin.y + .145 * lift;
      pivot.rotation.y = .12 * Math.sin(t * 4 * Math.PI) * lift;
    },
    finish() {
      pivot.position.copy(origin);
      pivot.rotation.y = 0;
    },
  };
}
