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

// Word onsets in onyo.mp3, including the accelerating repeats before
// "right here". Use the media clock so buffering never advances the pile.
const onyoCues = [
  .66, 1.67, 2.39, 3.45, 4.65, 5.36, 6.2, 6.94, 7.65,
  8.22, 8.68, 9.11, 9.52, 9.91, 10.28,
];

function onion({ pivot, origin }, room) {
  const pile = new THREE.Group();
  pile.position.copy(origin);
  pile.rotation.y = THREE.MathUtils.degToRad(104); // align with the cutting board
  room.add(pile);
  // Five rows of borrowed meshes, leaving the real onion untouched.
  for (let row = 0; row < 5; row++) {
    for (let i = 0; i < 5 - row; i++) {
      const copy = pivot.clone();
      copy.position.set((i - (4 - row) / 2) * .109, row * .088, .152);
      copy.rotation.y = pile.children.length * 2.4;
      pile.add(copy);
    }
  }
  return {
    draw(t, seconds) {
      pile.children.forEach((copy, i) => {
        const age = seconds - onyoCues[i];
        copy.visible = age >= 0;
        if (!copy.visible) return;
        const pop = smooth(age, 0, .135);
        const settle = smooth(age, .135, .29);
        copy.scale.setScalar(.52 * (1.18 * pop - .18 * settle));
        copy.rotation.z = (i % 2 ? 1 : -1) * .4 * (1 - settle);
      });
      pile.scale.setScalar(1 - smooth(t, .978, 1));
    },
    finish() { pile.removeFromParent(); },
  };
}
