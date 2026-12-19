import * as THREE from 'three';

export const frenchAlliums = {
  prefix: 'French Alliums · ',
  props: [{
    name: 'Onion',
    movingPart: 'Onion',
    action: 'pronounce onion',
    audio: 'onyoUrl',
    label: 'ONYO!',
    animate: onion,
  }],
};

const smooth = THREE.MathUtils.smootherstep;

// Word onsets in Onion.mp3. Use the media clock so buffering and seeking
// keep the pile in step with the recording.
const onyoCues = [
  1.29, 1.84, 3.61, 4.07, 4.78, 6.05, 7.12,
  7.78, 9.42, 10.27, 10.99, 12.95, 15.01,
  16.02, 16.74, 17.8, 19, 19.71,
  20.55, 21.29, 22, 22.65,
  23.07, 23.81, 24.21,
  24.75,
];

function onion({ pivot, origin }, room) {
  const pile = new THREE.Group();
  pile.position.copy(origin);
  pile.rotation.y = THREE.MathUtils.degToRad(104); // align with the cutting board
  room.add(pile);
  // Fit all 26 miniature onions on the board. The last one sits directly
  // on the centre bulb, a little higher than the staggered rows below it.
  const rows = [7, 6, 5, 4, 3, 1];
  rows.forEach((count, row) => {
    for (let i = 0; i < count; i++) {
      const copy = pivot.clone();
      const x = (i - (count - 1) / 2) * .089;
      copy.position.set(x, row * .074 + (count === 1 ? .016 : 0), .152);
      copy.rotation.y = pile.children.length * 2.4;
      pile.add(copy);
    }
  });
  return {
    draw(t, seconds) {
      pile.children.forEach((copy, i) => {
        const age = seconds - onyoCues[i];
        copy.visible = age >= 0;
        if (!copy.visible) return;
        const pop = smooth(age, 0, .135);
        const settle = smooth(age, .135, .29);
        copy.scale.setScalar(.43 * (1.18 * pop - .18 * settle));
        copy.rotation.z = (i % 2 ? 1 : -1) * .4 * (1 - settle);
      });
      pile.scale.setScalar(1 - smooth(t, .978, 1));
    },
    finish() { pile.removeFromParent(); },
  };
}
