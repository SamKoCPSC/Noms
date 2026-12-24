import * as THREE from 'three';
import { surface } from './basic-liquid.mjs';

const { smootherstep: ease, lerp } = THREE.MathUtils;
const { sin, cos, PI } = Math;
const tau = 2*PI;
const gravity = 9.81;
const hob = .929, counter = .9, lip = -1.32;

export function createOverflow(parent, spec, rim, dot) {
  const { x, z, radius, soup, pop } = spec;
  const back = z < -1.7;
  const outlet = back ? .492 : x;
  const water = new THREE.Group();
  water.name = 'Boil-over';
  parent.add(water);
  const cols = 72;
  const crown = surface(water, 'Rolling boil', soup, cols, 21);
  const channel = surface(water, 'Hob spill', soup, 24, 28);
  const falls = [-1,0,1].map(() => surface(water, 'Cascade', soup, 12, 31));
  const foam = back ? 0xfff8e6 : 0xffbc63;
  const poolTime = back ? 1.15 : .65;
  const fallTime = Math.sqrt(2*counter/gravity);
  const phase = back ? 0 : 2.57;

  // Pressure at the source. Sample it at the departure time of each parcel
  // so a surge widens the flow downstream only after it travels there.
  function flow(t) {
    const surge = ease(t,7.2,9.2) * (1-ease(t,12.1,13.9));
    const pulse = .75 + .16*cos(8*t+phase) + .09*sin(13*t);
    return ease(t-pop,0,.37) * (.43 + .57*surge) * pulse * (1-ease(t,12.7,14.27));
  }

  function boil(t, fade) {
    const pressure = flow(t);
    const level = rim - .014 + .021*ease(pressure,0,.21);
    function height(a, f) {
      const wave = sin(4*a+8*t+phase+3*f) + .55*cos(9*a-13*t+f);
      return level + pressure*(.012*f*wave + (1-f*f)*(.061+.018*sin(13*t)));
    }
    for (let i=0; i<cols; i++) {
      const a = tau*i/cols, dx = sin(a), dz = cos(a);
      const set = (j, r, y) => crown.set(i,j, x+r*dx,y,z+r*dz);
      for (let j=0; j<=8; j++) {
        const f = j/8;
        set(j, radius*f, height(a,f));
      }
      const edge = height(a,1);
      // Some sections stay almost dry between the larger folds.
      const fold = ease(.58*cos(a*4+phase)+.46*sin(a*7+.7*sin(4*t))
        +.28*sin(13*a+2*t)+.13*cos(21*a-6*t),-.45,.68);
      const swell = flow(t-.13);
      const depth = (edge-hob) * ease(swell*fold,0,.17);
      const thickness = (.008+.019*fold)*ease(pressure,0,.33);
      set(9, radius+thickness*.73, edge-.002);
      set(10, radius+thickness, edge-.011);
      for (let j=1; j<=10; j++) {
        const f = j/10;
        const ripple = .21*sin(17*t-8*f+a*9) + .09*sin(26*t-17*f+5*a);
        const offset = thickness*(.77-.39*f+ripple*f+.68*f**7) - .008*ease(f,.89,1);
        set(10+j, radius+offset, edge-.011-(depth-.011)*f);
      }
    }
    crown.update();

    // Grow bubbles on the moving surface, then throw droplets in ballistic
    // arcs. Keep them below the range hood and break up the large surges.
    for (let i=0; i<44; i++) {
      const a = i*2.4+phase, f = Math.sqrt((i*.618)%1);
      const life = (t*(1.64+.59*sin(i))+i*.381)%1;
      const r = (.011+.011*f)*Math.sin(PI*life)**.48*Math.sqrt(pressure)*fade;
      const d = radius*f*(.86+.16*life);
      dot(i%3 ? soup : foam, x+d*sin(a),height(a,f),z+d*cos(a),r,r*.84,r);
    }
    for (let i=0; i<40; i++) {
      const period = .65+.19*cos(i);
      const age = (t+i*.39)%period;
      const power = flow(t-age);
      const a = i*2.4+phase;
      const speed = (.9+1.79*power)*(.84+.16*sin(i*5));
      const distance = .036 + age*(.18+.76*power)*(.71+.29*cos(i*3));
      const y = rim+.024+age*(speed-.5*gravity*age);
      if (!power || y < (distance < radius ? rim : hob)) continue;
      const size = (.007+.006*power)*(.8+.2*cos(i*7))*fade*ease(power,0,.23);
      dot(i%4 ? soup : foam, x+sin(a)*distance, y, z+cos(a)*distance,
        size, size*(1+.49*Math.abs(speed-gravity*age)), size);
    }
  }

  function spread(t, fade) {
    const age = t-pop;
    const reach = ease(age,.25,poolTime);
    channel.mesh.visible = reach > 0;
    if (!reach) return;
    // The back burner drains around the right-hand side of the skillet.
    for (let j=0; j<28; j++) {
      const f = j/27*reach;
      const pressure = flow(t-.23-f*(poolTime-.23));
      const px = back ? x+.185*ease(f,0,.54)-.043*ease(f,.74,1) : x;
      const pz = lerp(z,lip+.015,f);
      const y = hob - .029*ease(pz,-1.401,-1.37);
      const gap = back ? 1-.76*ease(f,.26,.47)*(1-ease(f,.77,.98)) : 1;
      const width = (.118+.012*pressure+.011*sin(13*f-t*2)) * gap * fade * ease(age,.25,.51);
      for (let i=0; i<24; i++) {
        const a = tau*i/24;
        const h = .009+.019*pressure+.003*sin(7*a-18*f+t*6);
        channel.set(i,j,px+width*sin(a),y+.002+cos(a)*h*fade,pz);
      }
    }
    channel.update();
  }

  function spill(t, fade) {
    const age = t-pop-poolTime;
    for (const [i, sheet] of falls.entries()) {
      const k = i-1, delay = .081*i;
      const start = age-delay;
      sheet.mesh.visible = start > 0;
      if (start <= 0) continue;
      const origin = outlet+k*.067;
      // The leading edge rounds the lip before the sheet detaches.
      const fill = ease(start,0,.09)*fade;
      dot(soup,origin,counter+.002,lip+.004,.055*fill,.014*fill,.031*fill);
      // Each ring falls under gravity. As the liquid speeds up the sheet
      // draws in, separates into rivulets, and sends ripples across the floor.
      for (let j=0; j<=30; j++) {
        const dt = Math.min(fallTime,start)*j/30;
        const departure = t-dt;
        const strength = flow(departure-poolTime-delay);
        const velocity = dt*gravity;
        const pulse = sin(10*departure+i*4) + .46*sin(26*departure+i)
          + .21*cos(47*departure+origin*314);
        const width = (.024+.031*strength+.016*(1-Math.abs(k))) / Math.sqrt(1+velocity*3.3)
          * (1+.39*pulse) * fade * ease(strength,0,i === 1 ? .32 : .53);
        const px = origin + dt*(.065*k+.054*pulse);
        const pz = lip+.009 + dt*(.48+.22*strength+.068*pulse);
        const y = counter+.008+strength*.008-.5*gravity*dt*dt;
        for (let n=0; n<12; n++) {
          const a = tau*n/12;
          sheet.set(n,j,px+width*sin(a),y,pz+width*(.34+.16*dt)*cos(a));
        }
      }
      sheet.update();
      // Droplets shed from the edges keep their horizontal momentum.
      for (let n=0; n<14; n++) {
        const dt = (t+n*.231+i*.142)%fallTime;
        if (dt > start) continue;
        const speed = flow(t-dt-poolTime-delay);
        const side = n%2 ? 1 : -1;
        const r = (.003+.004*speed)*(.79+.21*cos(n))*fade*ease(speed,0,.18);
        const y = counter-.5*gravity*dt*dt;
        dot(soup,origin+side*(.024+.094*dt*cos(n*4)),y,lip+.015+dt*(.68+.12*sin(n*3)),
          r,r*(1+dt*2.6),r);
      }
      const hit = start-fallTime;
      if (hit <= 0) continue;
      const arrival = flow(t-poolTime-delay-fallTime);
      const size = (.055+.094*ease(hit,0,2.6))*fade*ease(hit,0,.21);
      const px = origin+k*.034;
      const pz = lip+.26;
      dot(soup,px,.003,pz,size,.009*fade,size*1.24);
      for (let n=0; n<9; n++) {
        const f = (hit*4+n*.618)%1;
        const r = .014*arrival*fade*(1-f);
        dot(soup,px+.16*sin(n*2.4)*f,.009+.36*(1-f)*f,pz+.15*cos(n*2.4)*f,r);
      }
    }
  }

  return (t,fade) => {
    water.visible = t > pop && fade > 0;
    if (!water.visible) {
      channel.mesh.visible = false;
      for (const sheet of falls) sheet.mesh.visible = false;
      return;
    }
    boil(t,fade);
    spread(t,fade);
    spill(t,fade);
  };
}
