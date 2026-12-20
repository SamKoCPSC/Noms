// Original mono impact effects. Times below are in seconds. Each egg gets its
// own repeatable pitch, fracture spacing and landing, independent of the room.
const levels = { crack:.827, splat:.687, smash:.536, pop:.909 };

export function addEggImpact(track, rate, style, number, time, volume) {
  if (!Object.hasOwn(levels, style)) throw new RangeError('Unknown egg sound');
  let seed = 8371 + number * 521;
  const rand = () => (seed = seed * 16807 % 2147483647) / 2147483647;
  const pitch = .91 + .18*rand();
  const start = Math.floor(time*rate);
  const signal = new Float32Array(Math.round(.48*rate));
  const rad = 2*Math.PI/rate;

  // Damped sinusoid or a band of filtered noise. A decaying pitch sweep
  // gives the low thump and liquid pops a quick attack and a softer tail.
  function voice(delay, level, decay, hz, endHz = hz, q = 0) {
    const offset = Math.round(delay*rate);
    const count = Math.min(signal.length-offset, Math.ceil(decay*6*rate));
    const fall = Math.exp(-1/(decay*rate));
    const attack = Math.exp(-1/(rate*Math.min(.0011,decay*.06)));
    const w = rad*hz*pitch;
    const alpha = q ? Math.sin(w)/(2*q) : 0;
    const a = 2*Math.cos(w)/(1+alpha), b = (1-alpha)/(1+alpha);
    const scale = Math.sqrt(alpha*3)/(1+alpha);
    let x1=0, x2=0, y1=0, y2=0;
    let envelope=level, rise=1, phase=0, delta=w-endHz*pitch*rad;
    const bend = Math.exp(-1/(decay*rate*.63));
    for (let j=0; j<count; j++) {
      let s;
      if (q) {
        const noise = 2*rand()-1;
        s = scale*(noise-x2) + a*y1 - b*y2;
        x2=x1; x1=noise; y2=y1; y1=s;
      } else {
        phase += endHz*pitch*rad + delta;
        delta *= bend;
        s = Math.sin(phase);
      }
      signal[offset+j] += envelope*(1-rise)*s;
      envelope *= fall;
      rise *= attack;
    }
  }
  function noise(at, gain, decay, hz, q) {
    voice(at,gain,decay,hz,hz,q);
  }
  function shell(gain) {
    // A shell gives way in a cluster of tiny fractures, then the pieces
    // bounce. Use a different resonant frequency for each fragment.
    noise(0,gain*.82,.0038,3180,.9);
    voice(0,gain*.35,.008,1120,634);
    for (let i=0; i<17; i++) {
      const delay = .001+.123*rand()**2.4;
      const amp = gain*(.19+.52*rand())*Math.exp(-17*delay);
      const hz = 1650+rand()*4150;
      noise(delay,amp,.0019+rand()*.004,hz,1.75);
      voice(delay,amp*.27,.0038,hz*.61);
    }
  }
  function liquid(gain) {
    noise(.006,gain*.61,.031,540,.64);
    noise(.015,gain*.31,.049,1670,.73);
    voice(.01,gain*.47,.029,246,86);
    for (let i=0; i<16; i++) {
      const delay = .011+.23*rand()**1.6;
      const amp = gain*(.085+.26*rand())*Math.exp(-7.1*delay);
      const hz = 213+rand()*960;
      voice(delay,amp,.007+rand()*.012,hz,hz*(1.42+.65*rand()));
      noise(delay,amp*.73,.006,hz*1.84,1.5);
    }
  }

  switch (style) {
    case 'crack':
      shell(1);
      noise(.004,.39,.017,910,1.7);
      liquid(.32);
      break;
    case 'splat':
      shell(.31);
      liquid(1);
      voice(.036,.33,.024,126,367);
      noise(.058,.17,.051,760,1.2);
      break;
    case 'smash':
      shell(.8);
      voice(.002,.82,.05,154,56);
      noise(.003,.64,.032,238,.89);
      noise(.017,.3,.051,795,1.2);
      liquid(.6);
      voice(.072,.21,.037,104,63);
      break;
    case 'pop':
      shell(.19);
      voice(0,.74,.039,835,114);
      voice(.004,.22,.022,1705,240);
      voice(.047,.49,.026,166,593);
      voice(.118,.21,.017,544,1050);
      noise(.014,.27,.035,615,.72);
      break;
  }

  // Short reflections from the tile and countertop. Mix only the dry hit
  // into the echoes so the tail stays short during volleys.
  const gain = volume*levels[style];
  for (let i=0; i<signal.length && start+i<track.length; i++) {
    const reflected = .13*(signal[i-167] || 0) - .08*(signal[i-349] || 0) + .052*(signal[i-731] || 0);
    track[start+i] += gain*(signal[i]+reflected);
  }
}
