import * as THREE from 'three';

const smooth = THREE.MathUtils.smootherstep;
const clipSeconds = 3.351;
// Mouth opening sampled every 60 ms from my-name-is-nino.mp3.
const speech = [
  0, 0, 0, 0, 0, 0, 1, 1, 2, 7, 9, 7, 6, 9, 7, 2, 7, 7, 5, 6, 4, 3, 3, 1,
  1, 1, 0, 1, 2, 2, 5, 7, 6, 8, 9, 8, 9, 9, 7, 6, 5, 3, 2, 2, 1, 1, 1, 1,
];

// A little restaurant mascot perched on the bell. All parts share a
// shaded sphere, so the puppet stays legible even in the unlit interior.
export function createWaiter(bounds, room, camera) {
  const stage = new THREE.Group();
  // The Bell batch includes the taller "Please ring" sign behind it.
  // Offset from the combined bounds to the centre of the plunger.
  bounds.getCenter(stage.position);
  stage.position.add(new THREE.Vector3(-.051, .064, -.099));
  // In portrait the caption sits above the bell. Leave room for it when
  // summoned up close, then keep the puppet at that size as the visitor moves.
  const distance = camera.position.distanceTo(stage.position);
  stage.scale.setScalar(camera.aspect < 1 ? Math.min(.87, .36 * distance) : .87);
  stage.rotation.y = Math.atan2(camera.position.x - stage.position.x, camera.position.z - stage.position.z);
  room.add(stage);

  const geometry = new THREE.SphereGeometry(1, 16, 12);
  const normals = geometry.attributes.normal;
  const colors = [];
  for (let i = 0; i < normals.count; i++) {
    const v = .68 + .28 * normals.getY(i) - .14 * normals.getX(i) + .1 * normals.getZ(i);
    colors.push(v, v, v);
  }
  geometry.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
  const palette = new Map();
  function oval(parent, color, x, y, z, width, height, depth, tilt = 0) {
    if (!palette.has(color)) {
      palette.set(color, new THREE.MeshBasicMaterial({ color, vertexColors: true }));
    }
    const part = new THREE.Mesh(geometry, palette.get(color));
    part.position.set(x, y, z);
    part.scale.set(width, height, depth);
    part.rotation.z = tilt;
    parent.add(part);
    return part;
  }
  function joint(parent, x, y, z) {
    const group = new THREE.Group();
    group.position.set(x, y, z);
    parent.add(group);
    return group;
  }

  const skin = 0xffbf89, hair = 0x39212a, shirt = 0xfffbed, bow = 0xd92f37;
  const figure = joint(stage, 0, 0, 0);
  const legs = joint(figure, 0, .03, 0);
  const chest = joint(figure, 0, .16, 0);
  chest.name = 'Waist';
  const head = joint(chest, 0, .3, 0);
  oval(chest, 0x12644f, 0, .083, 0, .099, .13, .08);
  oval(chest, shirt, 0, .153, .055, .045, .064, .024);
  oval(head, skin, 0, 0, 0, .13, .135, .117);
  oval(head, hair, 0, .06, -.034, .142, .113, .115);
  oval(head, hair, -.043, .13, .058, .115, .055, .074, .27);
  oval(head, hair, .083, .113, .054, .067, .042, .052, -.6);
  oval(head, 0xf69668, 0, -.014, .112, .027, .02, .025);
  const mouth = joint(head, 0, -.069, .102);
  mouth.name = 'Mouth';
  mouth.rotation.x = .53; // follow the curve of the chin
  oval(mouth, 0x40172a, 0, 0, 0, .041, .035, .011);
  oval(mouth, 0xff7880, 0, -.018, .007, .023, .012, .005);
  oval(mouth, shirt, 0, .019, .007, .029, .008, .005);
  const sides = [];
  for (const side of [-1, 1]) {
    oval(legs, 0x263049, side * .036, .075, 0, .034, .092, .04);
    oval(figure, hair, side * .026, .027, .006, .041, .028, .062);
    oval(chest, bow, side * .032, .154, .087, .031, .024, .014, side * .3);
    oval(head, skin, side * .129, 0, 0, .026, .036, .02);
    const eye = joint(head, side * .051, .021, .1);
    oval(eye, shirt, 0, 0, 0, .035, .044, .023);
    const pupil = joint(eye, 0, .003, .02);
    oval(pupil, hair, 0, 0, 0, .018, .025, .009);
    oval(pupil, shirt, -.005, .009, .009, .006, .007, .003);
    const brow = oval(head, hair, side * .054, .075, .105, .038, .009, .009);
    oval(head, hair, side * .03, -.035, .118, .037, .014, .012, side * .18);

    const shoulder = joint(chest, side * .077, .127, 0);
    oval(shoulder, shirt, 0, -.041, 0, .034, .065, .035);
    const elbow = joint(shoulder, 0, -.089, 0);
    oval(elbow, shirt, 0, -.033, 0, .029, .057, .031);
    oval(elbow, shirt, 0, -.071, 0, .034, .014, .036);
    oval(elbow, skin, 0, -.101, 0, .031, .039, .028);
    oval(elbow, skin, -side * .014, -.092, .022, .016, .023, .016);
    sides.push({ side, eye, pupil, brow, shoulder, elbow });
  }
  oval(chest, bow, 0, .154, .1, .016, .017, .014);
  for (let i = 0; i < 3; i++) oval(chest, 0xffcb5c, 0, .1 - .035 * i, .08, .008, .008, .005);

  const smoke = 0xfff3dc;
  const puffs = Array.from({ length: 20 }, () => oval(stage, smoke, 0, 0, 0, 1, 1, 1));
  const mist = palette.get(smoke);
  mist.transparent = true;
  mist.depthWrite = false;
  return {
    draw(t) {
      const enter = smooth(t, 0, .12);
      const exit = smooth(t, .865, .98);
      figure.scale.setScalar(enter - exit);

      // Rise from a crouch, pause on "my name's", then snap upright.
      // Drive the entire pose from playback time so it survives skipped frames.
      const seconds = t * clipSeconds;
      const rise = smooth(seconds, .27, .73);
      const dip = smooth(seconds, 1.18, 1.52) - smooth(seconds, 1.52, 1.8);
      const snap = smooth(seconds, 1.49, 1.82);
      const settle = smooth(seconds, 1.83, 2.28);
      const release = smooth(seconds, 2.47, 2.88);
      const strut = snap - .34 * settle - .54 * release;
      const crouch = .54 * (1 - rise) + .32 * dip - .13 * (snap - settle);
      legs.scale.y = 1 - crouch;
      chest.position.y = .16 - .13 * crouch;
      chest.rotation.set(.52 * crouch - .24 * strut, -.32 * rise + .57 * snap,
        .13 * rise - .3 * snap + .12 * settle, 'YXZ');

      // The eyes dart across first. Hold the chin up and the elbows back
      // through the long vowel instead of waving along with every syllable.
      const nod = smooth(seconds, .66, .88) - smooth(seconds, .88, 1.14);
      const glance = smooth(seconds, 1.32, 1.5);
      const turn = smooth(seconds, 1.43, 1.77);
      const blink = smooth(seconds, 1.21, 1.29) - smooth(seconds, 1.29, 1.37);
      head.rotation.set(-.13 - .29 * crouch + .15 * dip + .1 * nod + .075 * strut,
        .13 * rise + .26 * turn - .16 * settle - .2 * release,
        -.17 * rise + .33 * turn - .23 * settle, 'YXZ');
      for (const { side, eye, pupil, brow, shoulder, elbow } of sides) {
        shoulder.rotation.set(.22 + .61 * strut, 0, side * (.26 + .37 * dip + .14 * strut));
        elbow.rotation.set(-.68 + .32 * strut, 0, -side * (.34 + .36 * dip));
        eye.scale.y = (.76 + .21 * strut - .13 * dip) * (1 - .93 * blink);
        pupil.position.x = -.006 * side - .005 + .016 * glance - .009 * release;
        brow.position.y = .065 + .004 * strut - .008 * dip - side * .008 * (1 - turn);
        brow.rotation.z = side * (.29 - .14 * strut - .36 * release);
      }

      const sample = seconds / .06;
      const i = Math.floor(sample);
      const open = THREE.MathUtils.lerp(speech[i] ?? 0, speech[i + 1] ?? 0, sample - i) / 9;
      const round = smooth(seconds, 1.93, 2.09) - smooth(seconds, 2.55, 2.78);
      mouth.scale.set(.93 + .16 * dip - .39 * round, .12 + open * (.76 + .31 * round), 1);
      mouth.rotation.z = .13 * (rise - turn);

      // Bloom twice, covering the reveal and the disappearing act.
      const out = t >= .815;
      const age = out ? (t - .815) / .185 : t / .205;
      mist.opacity = .96 * (1 - smooth(age, .46, 1));
      puffs.forEach((puff, index) => {
        puff.visible = age < 1;
        if (!puff.visible) return;
        const angle = index * 2.4 + age * .7;
        const spread = age * (.32 + .07 * (index % 4));
        puff.position.set(Math.cos(angle) * spread,
          (out ? .17 : .1) + age * (.26 + .28 * Math.sin(angle)),
          .14 + .09 * Math.sin(index));
        puff.scale.setScalar((.09 + .02 * (index % 4)) * smooth(age, 0, .32) * (1 - smooth(age, .55, 1)));
      });
    },
    finish() {
      stage.removeFromParent();
      geometry.dispose();
      for (const material of palette.values()) material.dispose();
    },
  };
}
