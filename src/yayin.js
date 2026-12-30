// MAÇ YAYINI: motorun ürettiği uzun oyunu 90 saniyelik kesintisiz görüntüye çevirir.
// Normal oyun hızlı akar; önemli pozisyonlarda gerçek hıza iner; ölü toplar sıkıştırılır, bekleme olmaz.
const { min, max, floor, round, abs, sqrt } = Math, hypot = (a, b) => sqrt(a * a + b * b);
export const weight = e => e.k === 'gol' ? 10 : e.k === 'kirmizi' ? 7 : e.how === 'penalti' ? 6 : e.k === 'direk' ? 3 + e.xg : e.k === 'kurtaris' ? 1.6 + e.xg * 4 : e.xg ? (e.k === 'blok' ? .3 : 1) + e.xg * 4 : 0;
const gap = (f, g) => { let c = hypot(f[44] - g[44], f[46] - g[46]) * 3; for (let i = 0; i < 44; i += 2) c += min(700, hypot(f[i] - g[i], f[i + 1] - g[i + 1])); return c; };
// F: [n, Int16Array(47), ölüTop][]   sec: saniye bütçesi   clk0: saatin kaldığı n   lastF: ekrandaki son kare
export function cut({ F, events, sec, first, last, clk0, lastF, hist = [] }) {
  const f0 = F[0][0], ix = n => max(0, min(F.length - 1, n - f0)), goals = events.filter(e => e.k === 'gol').length, cap = max(goals, floor(sec / 5) || 1), H = [];
  // aynı tür pozisyonlar art arda gelmesin: son gösterilenlere benzeyen geri plana düşer
  const kind = e => [e.how, e.k + e.s, e.pl], w8 = e => weight(e) - (e.k === 'gol' ? 0 : hist.slice(-4).reduce((x, h) => x + h.filter((v, i) => v === kind(e)[i]).length * .35, 0));
  for (const e of events.filter(e => weight(e) > 1.08).sort((a, b) => w8(b) - w8(a))) { if (H.length >= cap) break; if (!H.some(h => abs(h.t0 - e.t0) < 110)) H.push(e); } H.sort((a, b) => a.t0 - b.t0); H.forEach(e => hist.push(kind(e)));
  const out = [], spd = [], src = [], pts = [[0, clk0]], key = []; let prev = lastF;
  const push = (f, v, n) => { out.push(f); spd.push(v); src.push(n); };
  // ölü topta herkes yerine hızla geçer
  const list = (a, b) => { const o = []; let i = a; while (i <= b) { if (!F[i][2]) { o.push(i++); continue; } let j = i; while (j <= b && F[j][2]) j++; const L = j - i, k = min(L, 9); for (let q = 1; q <= k; q++) o.push(i + floor(q * L / k) - 1); i = j; } return o; };
  const far = (a, b) => { let m = 0; for (let i = 0; i < 44; i += 2) if (abs(a[i + 1]) < 900 && abs(b[i + 1]) < 900) m = max(m, hypot(a[i] - b[i], a[i + 1] - b[i + 1])); return m / 20; };
  const morph = f => { if (!prev) return; const m = far(prev, f); if (m < 2.2) return; const A = prev, K = min(11, Math.ceil(m / 2.4)); for (let q = 1; q <= K; q++) { const t = q / (K + 1), e = t * t * (3 - 2 * t); push(Int16Array.from(A, (v, j) => v + (f[j] - v) * e), 40, -1); } prev = f; };
  const play = (J, sp) => { if (!J.length) return; for (let p = 0; p < J.length; p += sp(p)) { const i = floor(p), q = p - i, A = F[J[i]][1]; if (p > 0 && far(prev, A) > 4.4) morph(A); prev = A; const C = F[J[min(J.length - 1, i + 1)]][1]; push(q < .02 ? A : Int16Array.from(A, (v, j) => abs(C[j] - v) > 160 ? v : v + (C[j] - v) * q), round(sp(p) * 10), F[J[i]][0]); } prev = F[J.at(-1)][1]; };
  const best = (J, lo, hi) => { let st = lo, c = Infinity; if (prev) for (let i = lo; i <= hi; i += 3) { const g = gap(prev, F[J[i]][1]); if (g < c) { c = g; st = i; } } return st; };
  // pozisyona bağlanan hızlı oyun: ekrandaki son görüntüye en çok benzeyen andan başlar
  const lead = (a, b, s) => { const need = s * 10, J = list(a, b); if (J.length < 8) return; const n = J.length - 1, st = best(J, max(0, n - floor(need * 4.6)), max(0, n - floor(need * 2.4))), K = J.slice(st); morph(F[K[0]][1]); play(K, () => max(1.4, (K.length - 1) / need)); };
  const free = (a, b, s) => { const J = list(a, b), w = floor(s * 34); if (J.length < 12) return; const st = best(J, 0, max(0, J.length - w - 1)), K = J.slice(st, st + w); morph(F[K[0]][1]); play(K, () => 3.4); };
  const tight = H.length > 1 && H.length * 6.2 > sec, core = H.map(e => { const g = e.k === 'gol', c = e.k === 'kirmizi', a = ix(e.t0 - (c ? 22 : tight ? 30 : 46)), J = list(a, ix(e.n + (g ? tight ? 20 : 34 : c ? 14 : 13))), k0 = J.findIndex(i => F[i][0] >= e.t0), k1 = J.findIndex(i => F[i][0] >= e.n), sp = p => p < k0 - 24 ? 1.7 : p < k0 ? 1.05 : p < k1 ? .8 : g ? 1.5 : 1.15; let d = 0; for (let p = 0; p < J.length; p += sp(p)) d++; return { a, J, sp, d: d / 10 }; });
  let rest = sec - core.reduce((x, c) => x + c.d, 0), pa = 0;
  if (first) { const t = min(2.8, max(1.3, rest * .4)); play(list(0, min(F.length - 1, 400)).slice(0, floor(t * 34)), () => 3.4); rest -= t; pa = 200; }
  const share = max(.7, rest / (core.length + (last ? .5 : 0) || 1) - .8);
  core.forEach(c => { if (c.a > pa) lead(pa, c.a, share); pts.push([out.length, F[c.J[0]][0]]); key.push(out.length); play(c.J, c.sp); pts.push([out.length, F[c.J.at(-1)][0]]); key.push(out.length); pa = c.J.at(-1); });
  if (!core.length) free(first ? 400 : 0, F.length - 1, max(1.5, rest)); else if (last) free(pa, F.length - 1, max(1.2, share * .5));
  const n = out.length, endN = last || !core.length ? F.at(-1)[0] : pts.at(-1)[1]; if (pts.at(-1)[0] < n) pts.push([n, endN]); else pts.at(-1)[1] = endN; for (let i = 1; i < pts.length; i++) pts[i][1] = max(pts[i][1], pts[i - 1][1]);
  const buf = new Int16Array(n * 47); out.forEach((f, i) => buf.set(f, i * 47));
  const at = (x, a, b) => { for (let i = 1; i < pts.length; i++) if (x <= pts[i][a]) { const p = pts[i - 1], q = pts[i]; return p[b] + (q[a] > p[a] ? (max(p[a], x) - p[a]) / (q[a] - p[a]) : 0) * (q[b] - p[b]); } return b ? endN : n; };
  return { n, buf, spd, src, pts, key, H, endN, lastF: prev, frameOf: N => at(N, 1, 0), clockAt: i => at(i, 0, 1), show: e => { const i = src.findIndex(x => x >= e.n); return i < 0 ? n - 1 : i; } };
}
export const b64 = buf => { const u = new Uint8Array(buf.buffer); let s = ''; for (let i = 0; i < u.length; i += 8192) s += String.fromCharCode(...u.subarray(i, i + 8192)); return btoa(s); };
