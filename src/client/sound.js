// Sesler varsayılan olarak kapalı. Açılınca yalnız iki yumuşak ses var: topa vuruş ve "sıra sende".
let A, on = false; try { on = localStorage.getItem('kapis-ses2') === '1'; } catch {}
export const isOn = () => on, wake = () => { if (on && !A) try { A = new AudioContext(); } catch {} A?.resume(); };
export const toggle = () => { on = !on; try { localStorage.setItem('kapis-ses2', on ? '1' : '0'); } catch {} wake(); return on; };
let last = 0; const tone = (f, d, v, to, t = 0) => { const o = A.createOscillator(), g = A.createGain(), n = A.currentTime + t; o.type = 'sine'; o.frequency.setValueAtTime(f, n); if (to) o.frequency.exponentialRampToValueAtTime(to, n + d); g.gain.setValueAtTime(0, n); g.gain.linearRampToValueAtTime(v, n + .006); g.gain.exponentialRampToValueAtTime(.0008, n + d); o.connect(g).connect(A.destination); o.start(n); o.stop(n + d + .02); };
export function play(k) { if (!A || !on) return; if (k === 'pas' || k === 'sut') { if (A.currentTime - last < .12) return; last = A.currentTime; tone(k === 'sut' ? 130 : 160, k === 'sut' ? .11 : .06, k === 'sut' ? .16 : .06, 60); } else if (k === 'sira') { tone(440, .5, .05); tone(660, .6, .04, 0, .14); } }
