// The supplied excerpt starts at 0:30. One beat is 400 ms at 150 BPM.
import { MathUtils } from 'three';

const tau = Math.PI * 2;
const smooth = MathUtils.smootherstep;

export function recordingBeat(elapsed) {
  return (elapsed - 3.535) / 0.4;
}

// Snap into the pyramid on the bass break, then release on the next kick.
// Use the song clock for every pose, including dropped frames and seeks.
export function danceBeat(elapsed) {
  const beat = recordingBeat(elapsed);
  return beat > 29.5 && beat < 32 ? 29.5 : beat;
}

export function burstSpin(beat, turns) {
  const within = MathUtils.euclideanModulo(beat, 2);
  if (within >= 1.5) return 0;
  const progress = within / 1.5;
  const direction = Math.floor(beat / 2) % 2 ? -1 : 1;
  return direction * turns * (tau * progress - 0.25 * Math.sin(tau * progress));
}

export const restYaw = -1.48;

// Also sampled at past song times for the light trails. Return the opacity
// of the contact shadow so sampling a pose never changes the live scene.
export function danceToRecording(cat, home, elapsed, length) {
  const beat = danceBeat(elapsed);
  const phase = MathUtils.euclideanModulo(beat, 1);
  const bounce = Math.sin(Math.PI * phase) ** 2;
  const landing = smooth(length - elapsed, 0.45, 1.7);
  const motion = smooth(elapsed, 0, 0.4) * landing;
  const lift = smooth(beat, 16, 24) * landing;
  const drop = smooth(beat, -1, 0);
  const turns = beat < 0 ? 2 : beat < 16 ? 3 : beat < 40 ? 4 : 5;
  const spin = beat >= -8 && beat < 64 ? burstSpin(beat, turns) : 0;
  const glide = ((beat - 24) * tau) / 16;
  const pyramid = smooth(beat, 24, 28) * (1 - smooth(beat, 32, 35));
  const giant = smooth(beat, 54, 56) * (1 - smooth(beat, 60, 62));
  const center = Math.max(pyramid, smooth(beat, 47, 50));
  const roll = beat >= 40 && beat < 48 ? tau * smooth(beat, 41, 44) : 0;
  const size = 1 + 2.35 * giant;
  const altitude = 2.05 + 0.52 * Math.cos(glide * 2) * (1 - center) + 0.82 * pyramid - 1.1 * giant;
  cat.position.set(
    home.x + lift * (1.45 + 1.25 * Math.sin(glide) * (1 - center)),
    home.y + motion * bounce * (0.09 + 0.16 * drop) + lift * altitude,
    home.z + lift * 1.15 * Math.sin(2 * glide) * (1 - center)
  );
  cat.rotation.set(
    motion * (0.16 * Math.sin(tau * phase) + lift * 0.18 * Math.cos(glide)),
    restYaw + spin,
    motion * (0.12 * Math.sin(Math.PI * beat) + lift * 0.24 * Math.sin(glide)) + roll
  );
  const squat = beat < 0 ? 0.22 * smooth(beat, -1, -0.5) * (1 - smooth(beat, -0.5, 0)) : 0;
  const squash = motion * (0.09 + 0.07 * drop) * Math.cos(tau * phase) + squat;
  cat.scale.set(1 + squash * 0.55, 1 - squash, 1 + squash * 0.55).multiplyScalar(size);
  return (1 - lift) * (1 - 0.35 * motion * bounce);
}
