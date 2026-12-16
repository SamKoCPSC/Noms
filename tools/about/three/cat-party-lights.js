import * as THREE from 'three';
import { createSpotlights } from './cat-spotlights.js';
import { createPartySmoke } from './cat-party-smoke.js';
import { createCatStage } from './cat-stage.js';
import { recordingBeat } from './cat-choreography.js';

export function createCatPartyLights(scene, sky, home, camera) {
  const rig = new THREE.Group();
  rig.name = 'Cat party lights';
  rig.position.copy(home);
  // A matched pair for each musical phrase, with warmer accents on the breaks.
  const palette = [
    ['#ff3196', '#26dbff'], ['#8450ff', '#23ffd2'],
    ['#ff7833', '#ff3eb9'], ['#268fff', '#cd53ff']
  ].map(pair => pair.map(hex => new THREE.Color(hex)));
  const tint = new THREE.Color();
  const sides = [new THREE.Color(), new THREE.Color()];
  const fixtures = [
    { x: 0.65, z: -2 },
    { x: 0.65, z: 2 },
    { x: 3.6, z: -3.5 },
    { x: 3.6, z: 3.5 },
    ...Array.from({ length: 6 }, (_, i) => ({
      x: 6.8 - 0.3 * Math.abs(i - 2.5),
      z: (i - 2.5) * 1.75,
      bank: 'fan'
    })),
    ...Array.from({ length: 8 }, (_, i) => ({
      x: 0.4 + 1.65 * Math.floor(i / 2),
      z: (i % 2 ? 1 : -1) * (3.5 + 0.32 * Math.floor(i / 2)),
      bank: 'wings'
    })),
    ...Array.from({ length: 10 }, (_, i) => {
      const angle = (i + 0.25) * 2 * Math.PI / 10;
      return { x: 3.2 * Math.cos(angle), z: 3.2 * Math.sin(angle), angle, bank: 'ring' };
    })
  ];
  const focus = new THREE.Vector3(), eyeFocus = new THREE.Vector3();
  const spots = createSpotlights(rig, fixtures.length);
  const fill = new THREE.PointLight(palette[0][0], 0, 7);
  fill.name = 'Tabby key light';
  const warm = new THREE.Color('#fff0d9');
  const smoke = createPartySmoke();
  const mist = smoke.material.uniforms;
  rig.add(fill, smoke);
  scene.add(rig);
  const stage = createCatStage(rig);

  const daylight = scene.fog;
  const fog = daylight.clone();
  scene.fog = fog;
  const skyTop = sky.material.uniforms.top.value;
  const skyBottom = sky.material.uniforms.bottom.value;
  const dayTop = skyTop.clone(),
    dayBottom = skyBottom.clone();
  const nightTop = new THREE.Color('#181b4c'),
    nightHorizon = new THREE.Color('#584479');
  const axis = new THREE.Vector3(), aim = new THREE.Vector3();
  const view = new THREE.Vector3(), source = new THREE.Vector3();
  return {
    update(elapsed, duration, cat, dancers) {
      const beat = recordingBeat(elapsed);
      const smooth = THREE.MathUtils.smootherstep;
      const envelope = smooth(elapsed, 0, 1.6) * (1 - smooth(elapsed, duration - 2, duration));

      const pulse = 0.5 + 0.5 * Math.cos(beat * Math.PI * 2);
      const sweep = (beat * Math.PI) / 8;
      const flight = smooth(beat, 15, 20) * smooth(duration - elapsed, 0.5, 1.85);
      // Aim at the rotating chest, including the aerial roll and giant finale.
      cat.updateMatrix();
      focus.set(0, 0.37, 0).applyMatrix4(cat.matrix).sub(home);
      const size = (cat.scale.x * 2 + cat.scale.y) / 3;
      eyeFocus.copy(focus).add(home).applyMatrix4(camera.matrixWorldInverse);

      stage.update(elapsed, duration, envelope, cat, dancers, focus, flight, size);
      mist.beat.value = beat;
      mist.density.value = envelope * (0.48 + 0.24 * flight);
      mist.focus.value.copy(eyeFocus);
      mist.radius.value = .54 * size;
      skyTop.copy(dayTop).lerp(nightTop, envelope);
      skyBottom.copy(dayBottom).lerp(nightHorizon, envelope);
      fog.color.copy(daylight.color).lerp(nightHorizon, envelope);
      fog.near = THREE.MathUtils.lerp(daylight.near, 0.75, envelope);
      fog.far = THREE.MathUtils.lerp(daylight.far, 22, envelope);

      const phrase = Math.max(0, beat) / 8 + Math.max(0, beat - 40) / 8;
      const index = Math.floor(phrase) % palette.length;
      for (let side = 0; side < 2; side++) {
        sides[side].lerpColors(palette[index][side], palette[(index + 1) % palette.length][side],
          smooth(phrase % 1, 0.72, 1));
      }
      const freeze = smooth(beat, 28, 29.5) * (1 - smooth(beat, 32, 33));
      const rise = smooth(envelope, 0, 0.42);
      const y = -0.60 + rise * 0.44;
      fixtures.forEach(({ x, z, bank, angle }, i) => {
        const side = Math.sign(z);
        source.set(x, y, z);
        tint.copy(sides[z < 0 ? 0 : 1]);
        let strength, length, width;
        if (bank === 'fan') {
          // Rear lights fan out and fold in pairs around the center line.
          const spread = 0.09 + 0.1 * flight + 0.07 * Math.sin(sweep);
          const chase = 0.5 + 0.5 * Math.cos(beat * Math.PI / 2 - Math.abs(z) * 1.15);
          axis.set(-0.12, 1, z * spread + 0.38 * Math.sin(sweep + 0.3 * z) * (1 - freeze));
          tint.lerp(sides[z < 0 ? 1 : 0], 0.26 * chase);
          strength = (0.38 + 0.52 * flight + 0.34 * chase) * (1 - 0.5 * freeze);
          length = 9.5;
          width = 1.6 + 0.5 * pulse;
        } else if (bank === 'ring') {
          // A travelling chase around the lawn. Keep the near beams low.
          const chase = 0.5 + 0.5 * Math.cos(angle * 2 - sweep * 4);
          const heading = angle + 0.65 * Math.sin(sweep + angle);
          axis.set(0.67 * Math.cos(heading), 1, 0.67 * Math.sin(heading));
          strength = (0.19 + 0.58 * chase) * (1 - 0.64 * freeze);
          length = 2.35 + 2.1 * chase;
          width = 0.64;
        } else if (bank === 'wings') {
          // Symmetric scissors, delayed along the two sides of the stage.
          const pair = Math.floor((i - 10) / 2);
          const cross = Math.cos(sweep * 2 - pair * Math.PI / 3);
          axis.set(0.13 + 0.24 * Math.sin(sweep - pair), 1,
            -side * (0.79 + 0.67 * cross - 0.54 * freeze));
          strength = (0.30 + 0.52 * flight + 0.18 * pulse) * (1 - 0.58 * freeze);
          length = 8.6;
          width = 1.02 + 0.13 * cross;
        } else {
          const inner = i < 2;
          axis.set(inner ? 0.33 : -0.19, 1, -side * (0.29 + 0.56 * Math.sin(sweep + (inner ? 0 : Math.PI))));
          strength = 0.88 + 0.25 * pulse;
          length = 7.45;
          width = inner ? 1.47 : 1.86;
          if (inner) {
            // Both follow spots reach the chest before their falloff starts.
            aim.subVectors(focus, source);
            length = THREE.MathUtils.lerp(length, aim.length() * 1.52, flight);
            width = THREE.MathUtils.lerp(width, 0.6 + size * 0.18, flight);
            axis.normalize().lerp(aim.normalize(), flight);
            tint.lerp(palette[0][i], flight);
            strength += 0.56 * flight;
          }
        }
        axis.normalize();
        spots.set(i, source, axis, tint, envelope * strength, length, width);
        if (i === 2 || i === 3) {
          const jet = i - 2;
          mist.lamps.value[jet].copy(source);
          mist.axes.value[jet].copy(axis);
          mist.colors.value[jet].set(tint.r, tint.g, tint.b).multiplyScalar(strength);
        }
      });
      spots.update(beat, envelope, eyeFocus, 0.54 * size);
      // Place the key on the spectator's side. Compensate for inverse-square
      // attenuation as the performer grows, without lighting up the whole lawn.
      view.copy(camera.position).sub(home).sub(focus).normalize();
      fill.position.copy(focus).addScaledVector(view, 1.15 * size);
      fill.position.y += 0.65 * size;
      fill.distance = 4.5 * size;
      fill.color.lerpColors(sides[0], sides[1], 0.5 + 0.5 * Math.sin(sweep))
        .lerp(warm, 0.34 + 0.5 * flight);
      fill.intensity = envelope * size * size * (6 + 1.3 * pulse + 1.5 * flight);
    },
    dispose() {
      skyTop.copy(dayTop);
      skyBottom.copy(dayBottom);
      scene.fog = daylight;
      stage.dispose();
      rig.removeFromParent();
      spots.dispose();
      smoke.dispose();
      smoke.geometry.dispose();
      smoke.material.dispose();
      fill.dispose();
    }
  };
}
