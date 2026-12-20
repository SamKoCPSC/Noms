// A mono foley track generated from the same impact times as the animation.
// Only physical impacts and liquids are audible. Motion and reset are silent.
import { addEggImpact } from './basic-egg-foley.mjs';
import { choreography, duration } from './basic-eggs.mjs';
import { pours, transport } from './basic-sauce.mjs';
import { pots, crashes } from './basic-chaos.mjs';

export const sampleRate = 24000;

export function eggSounds({ style = 'crack', impactsOnly = false } = {}) {
  let impact = false;
  const samples = new Float32Array(Math.round(duration * sampleRate));
  let seed = 727;
  const random = () => (seed = seed * 16807 % 2147483647) / 2147483647;
  // Keep the existing kitchen mix reproducible when a layer is silent.
  function skipNoise(count) {
    for (let j=0; j<count; j++) random();
  }
  // Reserve the former motion cues' noise draws so the surviving impacts
  // and liquids keep the exact sound and timing of the approved mix.
  function skipCue(length, count = 1) {
    skipNoise(count * Math.round(length*sampleRate));
  }
  function tone(time, length, volume, start, end, noise = 0, softness = .7) {
    const first = Math.floor(time * sampleRate);
    const count = Math.min(samples.length - first, Math.round(length * sampleRate));
    if (impact ? style !== 'original' : impactsOnly) {
      skipNoise(count);
      return;
    }
    let filter = 0, phase = 0;
    for (let j = 0; j < count; j++) {
      const u = j/count;
      phase += 2*Math.PI*(start + (end-start)*u)/sampleRate;
      filter += (2*random()-1-filter)*softness;
      const env = Math.min(1,j/45) * (1-u)**3;
      samples[first+j] += volume * env * (Math.sin(phase)*(1-noise) + filter*noise);
    }
  }
  for (const [i, { end, area }] of choreography().entries()) {
    const gain = !i ? .65 : area ? .36 : .29;
    if (area === 'basin' || area === 'drainboard') {
      tone(end,.31,.118,684,675,.1);
      tone(end+.008,.21,.066,1243,1231,.14);
    } else if (area === 'lower' || area === 'island') {
      tone(end,.16,.13,96,68,.28);
    }
    // The removed launch tone used one pitch draw and 180 ms of noise.
    skipNoise(1 + Math.round(.18*sampleRate));
    impact = true;
    tone(end, .066, gain*.92, 1800,230,.83);
    tone(end+.013,.24,gain*.75,152+random()*53,36,.57,.23);
    tone(end+.023,.36,gain*.86,0,0,1,.28);
    for (let j=0;j<7;j++) {
      const f = 280+random()*860;
      tone(end+.015+random()*.135, .055, gain*.16, f, f*1.48, .3);
    }
    impact = false;
    if (style !== 'original') addEggImpact(samples,sampleRate,style,i,end,gain);
  }
  for (const time of [4.19,5.90,7.23]) {
    skipCue(.46); // Tray slide.
    tone(time+.655,.24,.23,127,55,.59);
  }
  // Sauce leaving the nozzle and hitting the kitchen surfaces.
  for (const [start,,span] of pours) {
    skipCue(.23); // Bottle squeak.
    for(let i=0;i<span;i+=.073) {
      tone(start+i,.22,.1,0,0,1,.34);
      tone(start+i+transport,.092,.073,165+random()*220,65,.47);
    }
  }
  for (const {pop} of pots) {
    skipCue(.09,9); // Lid wind-up.
    skipCue(.57); // Lid launch.
    // Metallic landing, followed by the bubbling liquid.
    for(const hz of [403,705,957,1432]) tone(pop+.873,.58,.086,hz,hz*.99,.08);
    for(let t=pop;t<13.9;t+=.057+random()*.061) {
      const f=97+random()*267;
      tone(t,.089,.077,f,2.15*f,.22);
      tone(t,.26,t>7.9 ? .108 : .048,0,0,1,.25);
    }
  }
  for(const [impact,bowl] of crashes) {
    skipCue(.49); // Dishes flying through the air.
    tone(impact,.108,.39,1809,134,.78);
    tone(impact,.219,.194,bowl ? 540 : 780,300,.42);
    for(let j=0;j<16;j++) {
      const hz=(bowl ? 821 : 1211)+random()*3462;
      const t=impact+random()**2*.49;
      tone(t,.094+random()*.214,.052,hz,hz*.985,.11);
      tone(t,.052,.086,0,0,1);
    }
  }
  skipCue(.069,4); // Opening and bottle reset ticks.
  // The trickle subsides as the camera leaves the stove.
  for (let t=11.75; t<14.48; t+=.039) {
    tone(t,.26,.16*(14.5-t)/2.75,0,0,1,.27);
  }
  for (const t of [12.84,13.21,13.32,13.79,14.14]) tone(t,.13,.075,307,601,.19);
  return samples.map(s => .78*Math.tanh(s));
}
