// OYUN MOTORU: hem sunucuda (online) hem tarayıcıda (botlara karşı) aynı kod çalışır.
import { PLAYERS, P, GROUP } from './players.js';
import { Sim } from './sim.js';
import { cut, weight, b64 } from './yayin.js';
export const FORMATIONS = {
  '4-3-3': [['GK',0,.04],['LB',-.8,.26],['CB',-.28,.19],['CB',.28,.19],['RB',.8,.26],['DM',0,.4],['CM',-.42,.52],['CM',.42,.52],['LW',-.75,.77],['ST',0,.86],['RW',.75,.77]],
  '4-2-3-1': [['GK',0,.04],['LB',-.8,.26],['CB',-.28,.19],['CB',.28,.19],['RB',.8,.26],['DM',-.3,.42],['CM',.3,.44],['LW',-.75,.68],['AM',0,.66],['RW',.75,.68],['ST',0,.87]],
  '4-4-2': [['GK',0,.04],['LB',-.8,.26],['CB',-.28,.19],['CB',.28,.19],['RB',.8,.26],['LW',-.78,.56],['CM',-.27,.47],['CM',.27,.47],['RW',.78,.56],['ST',-.26,.84],['ST',.26,.84]],
  '4-1-4-1': [['GK',0,.04],['LB',-.8,.26],['CB',-.28,.19],['CB',.28,.19],['RB',.8,.26],['DM',0,.38],['LW',-.78,.62],['CM',-.28,.55],['AM',.28,.6],['RW',.78,.62],['ST',0,.86]],
  '3-5-2': [['GK',0,.04],['CB',-.48,.2],['CB',0,.17],['CB',.48,.2],['LB',-.85,.48],['DM',0,.4],['CM',-.38,.53],['CM',.38,.53],['RB',.85,.48],['ST',-.26,.84],['ST',.26,.84]],
  '3-4-3': [['GK',0,.04],['CB',-.48,.2],['CB',0,.17],['CB',.48,.2],['LB',-.85,.47],['CM',-.27,.46],['CM',.27,.46],['RB',.85,.47],['LW',-.62,.78],['ST',0,.87],['RW',.62,.78]],
  '5-3-2': [['GK',0,.04],['LB',-.86,.3],['CB',-.46,.19],['CB',0,.16],['CB',.46,.19],['RB',.86,.3],['DM',0,.42],['CM',-.42,.52],['CM',.42,.52],['ST',-.26,.82],['ST',.26,.82]],
};
export const TACTICS = {
  mentality: { label: 'Anlayış', opts: ['Çok savunma','Savunma','Dengeli','Hücum','Tam hücum'] },
  press: { label: 'Pres', opts: ['Geride bekle','Orta blok','Önde bas'] },
  tempo: { label: 'Tempo', opts: ['Sakin','Normal','Hızlı'] },
  style: { label: 'Oyun tarzı', opts: ['Kısa pas','Kanatlardan','Uzun top','Kontra atak'] },
};
export const DEFAULT_TACTIC = () => ({ formation: '4-3-3', slots: FORMATIONS['4-3-3'], lineup: Array(11).fill(null), mentality: 2, press: 1, tempo: 1, style: 0 });
const NEAR = { LB:['RB','CB','LW'], RB:['LB','CB','RW'], CB:['DM','LB','RB'], DM:['CM','CB'], CM:['DM','AM'], AM:['CM','LW','RW','ST'], LW:['RW','AM','ST','LB'], RW:['LW','AM','ST','RB'], ST:['LW','RW','AM'], GK:[] };
export const fit = (p, slot) => p.pos === slot ? 1 : p.poss.includes(slot) ? .985 : (p.pos === 'GK' || slot === 'GK') ? .4 : NEAR[p.pos].includes(slot) ? .91 : .78;
// Sahada bırakılan noktanın mevkisi (x: sol -1, sağ 1; y: kendi kalesi 0, rakip kale 1)
export const posAt = (x, y) => { const a = Math.abs(x), l = x < 0; if (y < .34) return a > .56 ? (l ? 'LB' : 'RB') : 'CB'; if (y < .45) return a > .64 ? (l ? 'LB' : 'RB') : 'DM'; if (y < .6) return a > .62 ? (l ? 'LW' : 'RW') : 'CM'; if (y < .76) return a > .5 ? (l ? 'LW' : 'RW') : 'AM'; return a > .52 ? (l ? 'LW' : 'RW') : 'ST'; };
export const eff = (p, slot) => p.ovr * fit(p, slot);
export function autoLineup(squad, formation) {
  const slots = Array.isArray(formation) ? formation : FORMATIONS[formation], used = new Set(), out = Array(11).fill(null), pairs = [];
  slots.forEach((s, i) => squad.forEach(id => pairs.push([eff(P(id), s[0]) * (s[0] === 'GK' ? 2 : 1), i, id])));
  pairs.sort((a, b) => b[0] - a[0]);
  for (const [, i, id] of pairs) if (out[i] === null && !used.has(id)) { out[i] = id; used.add(id); }
  for (let pass = 0, ch = true; ch && pass < 6; pass++) { ch = false;
    for (let i = 0; i < 11; i++) for (let j = i + 1; j < 11; j++) { if (out[i] == null || out[j] == null) continue;
      const a = P(out[i]), b = P(out[j]), si = slots[i][0], sj = slots[j][0];
      if (eff(b, si) + eff(a, sj) > eff(a, si) + eff(b, sj) + .01) { [out[i], out[j]] = [out[j], out[i]]; ch = true; } }
    for (let i = 0; i < 11; i++) for (const id of squad) if (!out.includes(id) && (out[i] == null || eff(P(id), slots[i][0]) > eff(P(out[i]), slots[i][0]) + .01)) { out[i] = id; ch = true; }
  }
  return out;
}
export function bestTactic(squad) {
  let best = null, bs = -1;
  for (const f of Object.keys(FORMATIONS)) { const l = autoLineup(squad, f), s = l.reduce((t, id, i) => t + (id == null ? 0 : eff(P(id), FORMATIONS[f][i][0])), 0); if (s > bs) { bs = s; best = { formation: f, slots: FORMATIONS[f], lineup: l }; } }
  return best;
}
// Boş kalan yerleri kulübeden doldurur, dolu yerlere dokunmaz
export function fillLineup(t) { const l = [...t.tactic.lineup], sl = t.tactic.slots; for (;;) { let b = null, bs = -1; l.forEach((v, i) => { if (v == null) for (const id of t.squad) if (!l.includes(id)) { const q = eff(P(id), sl[i][0]) * (sl[i][0] === 'GK' ? 2 : 1); if (q > bs) { bs = q; b = [i, id]; } } }); if (!b) break; l[b[0]] = b[1]; } t.tactic = { ...t.tactic, lineup: l }; }
function place(t, id, slot) { const l = [...t.tactic.lineup], sl = t.tactic.slots, p = P(id); let i = Number.isInteger(slot) && slot >= 0 && slot < 11 ? slot : -1; if (i < 0) { let bs = .9; sl.forEach((s, k) => { if (l[k] == null) { const f = fit(p, s[0]); if (f > bs) { bs = f; i = k; } } }); } if (i < 0) return; const old = l[i]; l[i] = id; if (old != null) { let bs = .9, j = -1; sl.forEach((s, k) => { if (l[k] == null) { const f = fit(P(old), s[0]); if (f > bs) { bs = f; j = k; } } }); if (j >= 0) l[j] = old; } t.tactic = { ...t.tactic, lineup: l }; }

const DK = 300, LEAD = 2600; // bir oyun dakikası kaç motor adımı; görüntü kaç ms önceden hazır olmalı
const MIN_NEED = { GK: 1, D: 4, M: 3, F: 2 };
const WANT = { GK: 1, LB: 1, CB: 3, RB: 1, DM: 1, CM: 3, AM: 1, LW: 1, RW: 1, ST: 2 };
// İnsan oyuncu için mevki zorunluluğu yok; dengeli kadro yalnızca bot ve süre dolunca yapılan otomatik seçimde aranır
export function draftRule(team, settings, taken, auto = false) {
  const left = settings.squad - team.squad.length, have = { GK: 0, D: 0, M: 0, F: 0 };
  team.squad.forEach(id => have[GROUP[P(id).pos]]++);
  const miss = Object.keys(MIN_NEED).filter(g => have[g] < MIN_NEED[g]), need = miss.reduce((s, g) => s + MIN_NEED[g] - have[g], 0);
  const groups = auto && left <= need ? miss : null, max = Math.max(1, team.budget - Math.max(0, left - 1) * 2);
  let list = PLAYERS.filter(p => !taken.has(p.id) && (!groups || groups.includes(GROUP[p.pos])));
  const ok = list.filter(p => p.price <= max);
  // bütçe bitti ama kadro eksik: en ucuz oyuncu bedelsiz gelir
  if (!ok.length && list.length) { const c = list.reduce((a, b) => b.price < a.price ? b : a); return { max, groups, left, free: c.id, ids: new Set([c.id]) }; }
  return { max, groups, left, free: null, ids: new Set(ok.map(p => p.id)) };
}
const BOT_NAMES = [['Mahalle Gücü','MGU','#e5383b','#ffffff','cubuk'],['Çayırspor','ÇAY','#2d9d4f','#ffd23f','yatay'],['Demiryolu SK','DEM','#1d4ed8','#ffffff','capraz'],['Vapur İdman','VAP','#ff8c1a','#1b1b3a','yarim'],['Simitçiler','SİM','#8d4a1f','#ffe0a3','duz'],['Boğaz Yıldızı','BOĞ','#0fb5ae','#ffffff','kol'],['Karadağ United','KAR','#3a3a3a','#ff4d6d','cubuk'],['Liman FK','LİM','#6d28d9','#c4f000','yarim'],['Gazozcular','GAZ','#ff4fa0','#ffffff','yatay']];
const clean = (s, n) => String(s ?? '').replace(/[<>&"'`]/g, '').replace(/\s+/g, ' ').trim().slice(0, n);
const HEX = /^#[0-9a-f]{6}$/i, pick = (v, l) => l.includes(v) ? v : l[0];
export const PATTERNS = ['duz','cubuk','yatay','capraz','yarim','kol'], SHAPES = ['kalkan','daire','baklava','flama'], ICONS = ['yildiz','top','kartal','aslan','simsek','tac','capa','dag'];
export function cleanProfile(p = {}) {
  const c = (v, d) => HEX.test(v) ? v : d;
  return { name: clean(p.name, 20) || 'İsimsiz FK', short: clean(p.short, 3).toLocaleUpperCase('tr') || 'FK', manager: clean(p.manager, 16) || 'Hoca', c1: c(p.c1, '#e5383b'), c2: c(p.c2, '#ffffff'), c3: c(p.c3, '#ffffff'), pattern: pick(p.pattern, PATTERNS), shape: pick(p.shape, SHAPES), icon: pick(p.icon, ICONS) };
}
const clampI = (v, a, b, d) => Number.isFinite(+v) ? Math.max(a, Math.min(b, Math.round(+v))) : d;

export class Room {
  constructor(code, send, rand = Math.random) {
    this.code = code; this.send = send; this.r = rand; this.ids = 0; this.dirty = true;
    this.phase = 'lobby'; this.host = null; this.teams = []; this.draft = null; this.season = null; this.live = null;
    this.settings = { budget: 500, squad: 16, legs: 2, timer: 45, speed: 1 };
  }
  // ---- katılım
  join(profile, key) {
    let t = key && this.teams.find(t => t.key === key);
    if (t) { t.on = true; this.dirty = true; return t; }
    if (this.phase !== 'lobby') return { error: 'Bu odada lig başlamış. Yeni takım alınmıyor.' };
    if (this.teams.length >= 10) return { error: 'Oda dolu (en fazla 10 takım).' };
    t = this.mk(cleanProfile(profile), key); this.host ??= t.id; this.dirty = true; return t;
  }
  mk(p, key, bot = false) { const t = { id: ++this.ids, key, bot, on: true, p, budget: 0, squad: [], tactic: DEFAULT_TACTIC(), ready: false }; this.teams.push(t); return t; }
  leave(id, hard) {
    const t = this.T(id); if (!t) return;
    if (this.phase === 'lobby' && hard) this.teams = this.teams.filter(x => x !== t); else t.on = false;
    if (this.host === id) this.host = (this.teams.find(x => !x.bot && x.on) || { id: this.host }).id;
    this.dirty = true;
  }
  T(id) { return this.teams.find(t => t.id === id); }
  get taken() { const s = new Set(); this.teams.forEach(t => t.squad.forEach(i => s.add(i))); return s; }
  // ---- oyuncu komutları
  act(id, m, now) {
    const t = this.T(id); if (!t || !m || typeof m !== 'object') return; const host = id === this.host;
    switch (m.a) {
      case 'profile': if (this.phase === 'draft' || this.live) return; t.p = cleanProfile(m.p); break;
      case 'settings': if (!host || this.phase !== 'lobby') return; { const s = m.s || {}, o = this.settings;
        this.settings = { budget: clampI(s.budget, 100, 1500, o.budget), squad: clampI(s.squad, 11, 20, o.squad), legs: [1, 2, 4].includes(+s.legs) ? +s.legs : o.legs, timer: [20, 45, 90].includes(+s.timer) ? +s.timer : o.timer, speed: clampI(s.speed, 0, 2, o.speed) }; } break;
      case 'bot': if (!host || this.phase !== 'lobby' || this.teams.length >= 10) return; { const free = BOT_NAMES.filter(b => !this.teams.some(t => t.p.name === b[0])), b = free[Math.floor(this.r() * free.length)]; if (!b) return; const i = BOT_NAMES.indexOf(b);
        this.mk(cleanProfile({ name: b[0], short: b[1], c1: b[2], c2: b[3], c3: b[3], pattern: b[4], manager: 'Bot', shape: SHAPES[i % 4], icon: ICONS[i % 8] }), null, true).ready = true; } break;
      case 'kick': if (!host || this.phase !== 'lobby' || m.id === id) return; { const k = this.T(m.id); if (k) { this.teams = this.teams.filter(x => x !== k); this.send(k.id, { t: 'kicked' }); } } break;
      case 'start': if (!host || this.phase !== 'lobby' || this.teams.length < 2) return; this.startDraft(now); break;
      case 'pick': if (this.phase !== 'draft' || this.draft.order[this.draft.turn] !== id) return; if (!this.pick(t, +m.id, now, m.slot)) return this.send(id, { t: 'toast', x: 'Bu oyuncuyu şu an alamazsın.' }); break;
      case 'tactic': this.setTactic(t, m.x || {}); break;
      case 'ready': if (this.phase !== 'season' || this.live) return; t.ready = !!m.v; break;
      case 'watch': t.watch = clampI(m.i, 0, 9, 0); { const w = this.live?.[t.watch]; for (const c of [w?.old, w?.clip]) if (c) this.send(id, { t: 'clip', i: t.watch, c }); } return;
      case 'say': if (now - (t.said || 0) < 1200) return; t.said = now; return this.send(null, { t: 'say', id, i: clampI(m.i, 0, 7, 0) });
      case 'again': if (!host || this.phase !== 'done') return; this.phase = 'lobby'; this.season = this.draft = null; this.teams.forEach(t => { t.squad = []; t.ready = t.bot; t.tactic = DEFAULT_TACTIC(); }); this.teams = this.teams.filter(t => t.bot || t.on); break;
      default: return;
    }
    this.dirty = true;
  }
  setTactic(t, x) {
    if (this.phase !== 'season' && this.phase !== 'draft') return; const c = { ...t.tactic }, m = this.live?.find(m => (m.h === t.id || m.a === t.id) && m.st !== 'ft'), no = x => this.send(t.id, { t: 'toast', x });
    if (FORMATIONS[x.formation]) { c.formation = x.formation; c.slots = FORMATIONS[x.formation]; }
    if (Array.isArray(x.xy) && x.xy.length === 11) { c.slots = x.xy.map((q, i) => { if (!i) return ['GK', 0, .04]; const X = Math.max(-.95, Math.min(.95, +q?.[0] || 0)), Y = Math.max(.13, Math.min(.92, +q?.[1] || .5)); return [posAt(X, Y), +X.toFixed(3), +Y.toFixed(3)]; }); c.formation = Object.keys(FORMATIONS).find(f => FORMATIONS[f].every((s, i) => s[1] === c.slots[i][1] && s[2] === c.slots[i][2])) || 'Özel'; }
    for (const k of Object.keys(TACTICS)) if (x[k] !== undefined) c[k] = clampI(x[k], 0, TACTICS[k].opts.length - 1, c[k]);
    if (Array.isArray(x.lineup) && x.lineup.length === 11) { const L = x.lineup.map(i => i == null ? null : +i), F = L.filter(i => i != null);
      if (new Set(F).size === F.length && F.every(i => t.squad.includes(i)) && (!m || F.length === 11)) {
        if (m) { const s = m.h === t.id ? 0 : 1, inn = L.filter(i => !c.lineup.includes(i)), out = c.lineup.filter(i => !L.includes(i));
          if (m.subs[s] + inn.length > 5) return no('En fazla 5 değişiklik hakkın var.'); if (inn.some(i => m.off.includes(i))) return no('Oyundan çıkan oyuncu geri giremez.'); if (out.some(i => m.red.includes(i))) return no('Kırmızı kart gören oyuncunun yerine oyuncu giremez.');
          if (inn.length) { m.subs[s] += inn.length; m.off.push(...out); m.events.push({ k: 'sub', min: m.lab, s, inn, out }); } }
        c.lineup = L; } }
    t.tactic = c; if (m) m.sim.setTactic(m.h === t.id ? 0 : 1, c);
  }
  // ---- draft
  startDraft(now) {
    this.phase = 'draft'; const ids = this.teams.map(t => t.id); for (let i = ids.length - 1; i > 0; i--) { const j = Math.floor(this.r() * (i + 1)); [ids[i], ids[j]] = [ids[j], ids[i]]; }
    this.teams.forEach(t => { t.squad = []; t.budget = this.settings.budget; });
    this.draft = { base: ids, round: 0, turn: 0, order: ids, log: [], until: 0 }; this.nextTurn(now, 4000);
  }
  nextTurn(now, gap = 1800) { const d = this.draft, t = this.T(d.order[d.turn]); d.from = now + gap; d.until = d.from + this.settings.timer * 1000; d.auto = t.bot || !t.on ? d.from + 700 + this.r() * 1600 : d.until; }
  pick(t, id, now, slot) {
    const rule = draftRule(t, this.settings, this.taken); if (!rule.ids.has(id)) return false;
    const p = P(id), price = rule.free === id ? Math.min(p.price, t.budget) : p.price, d = this.draft;
    t.squad.push(id); t.budget -= price; place(t, id, slot); d.log.push({ id, team: t.id, price, round: d.round });
    if (++d.turn >= d.order.length) { d.turn = 0; d.round++; const n = d.base.length, k = d.round % n; d.order = [...d.base.slice(k), ...d.base.slice(0, k)]; } // her tur ilk seçen değişir
    if (d.round >= this.settings.squad) this.startSeason(now); else this.nextTurn(now);
    this.dirty = true; return true;
  }
  autoPick(t) {
    const rule = draftRule(t, this.settings, this.taken, true), have = {}; t.squad.forEach(i => have[P(i).pos] = (have[P(i).pos] || 0) + 1);
    const share = t.budget / rule.left; let best = null, bs = -1e9;
    for (const id of rule.ids) { const p = P(id), miss = (WANT[p.pos] || 0) - (have[p.pos] || 0), over = p.price - share * 2.6;
      const s = p.ovr + (miss > 0 ? 9 : miss === 0 ? -4 : -14) - (over > 0 ? over * .5 : 0) - (p.pos === 'GK' && rule.left > 9 ? 7 : 0) + this.r() * 7; if (s > bs) { bs = s; best = id; } }
    return best;
  }
  // ---- lig
  startSeason(now) {
    this.phase = 'season';
    this.teams.forEach(t => { t.ready = t.bot; if (!t.bot) fillLineup(t); else { t.tactic = { ...DEFAULT_TACTIC(), ...bestTactic(t.squad) }; t.tactic.mentality = 1 + Math.floor(this.r() * 3); t.tactic.press = Math.floor(this.r() * 3); t.tactic.style = Math.floor(this.r() * 4); } });
    const ids = this.teams.map(t => t.id); if (ids.length % 2) ids.push(0); const n = ids.length, base = [];
    for (let r = 0; r < n - 1; r++) { const w = []; for (let i = 0; i < n / 2; i++) { const a = ids[i], b = ids[n - 1 - i]; if (a && b) w.push(r % 2 ? [b, a] : [a, b]); } base.push(w); ids.splice(1, 0, ids.pop()); }
    const weeks = []; for (let l = 0; l < this.settings.legs; l++) for (const w of base) weeks.push(w.map(([h, a]) => l % 2 ? { h: a, a: h } : { h, a }));
    this.season = { week: 0, weeks, stats: {} }; this.dirty = true;
  }
  table() {
    const T = Object.fromEntries(this.teams.map(t => [t.id, { id: t.id, o: 0, g: 0, b: 0, m: 0, af: 0, ag: 0, p: 0, form: [] }]));
    for (const w of this.season.weeks) for (const f of w) if (f.sc) { const [x, y] = f.sc, H = T[f.h], A = T[f.a]; H.o++; A.o++; H.af += x; H.ag += y; A.af += y; A.ag += x;
      if (x > y) { H.g++; A.m++; H.p += 3; H.form.push('G'); A.form.push('M'); } else if (x < y) { A.g++; H.m++; A.p += 3; A.form.push('G'); H.form.push('M'); } else { H.b++; A.b++; H.p++; A.p++; H.form.push('B'); A.form.push('B'); } }
    return Object.values(T).sort((a, b) => b.p - a.p || (b.af - b.ag) - (a.af - a.ag) || b.af - a.af || a.id - b.id);
  }
  startWeek(now) {
    this.teams.forEach(fillLineup); const Tn = f => [this.T(f.h).tactic, this.T(f.a).tactic], at = now + 2600;
    this.live = this.season.weeks[this.season.week].map((f, i) => { const m = { i, h: f.h, a: f.a, min: 0, lab: '0', sc: [0, 0], ss: [0, 0], st: 'play', events: [], subs: [0, 0], off: [], red: [], en: {}, stat: null, sim: new Sim(Tn(f), this.r), q: [], seen: 0, wi: 0, we: [], carry: [], end: at, plan: at }; m.sim.cap = 9000; m.hv = ['', '', '', 'yagmur', 'aksam'][Math.floor(this.r() * 5)]; if (m.hv === 'yagmur') m.sim.rain(); this.win(m); return m; });
    this.teams.forEach(t => { const k = this.live.findIndex(m => m.h === t.id || m.a === t.id); t.watch = Math.max(0, k); }); this.live.forEach(m => this.snap(m)); this.endAt = 0; this.dirty = true;
  }
  // ---- maç akışı: her yarı 5 pencere. Pencere önce tam simüle edilir, sonra yayına çevrilir (yayin.js)
  get len() { return [146, 82, 54][this.settings.speed]; }
  hs(m) { return m.sim.h2 || 0; }
  win(m) { const last = m.wi % 5 === 4, two = m.wi > 4; if (last) m.add = Math.min(two ? 5 : 3, (two ? 2 : 1) + Math.floor((m.ss[0] + m.ss[1] + m.subs[0] + m.subs[1]) / 3 + this.r() * 1.4)); m.w = { b: this.hs(m) + (m.wi % 5 + 1) * 9 * DK + (last ? m.add * DK : 0), last }; m.busy = true; }
  half(m, n) { const h = this.hs(m), two = h && n >= h; return [two ? 45 : 0, Math.floor((n - (two ? h : 0)) / DK)]; }
  minOf(m, n) { const [o, k] = this.half(m, n); return o + Math.min(45, k + 1); }
  label(m, n) { const [o, k] = this.half(m, n); return k < 45 ? String(o + k + 1) : `${o + 45}+${k - 44}`; }
  snap(m) { m.stat = this.stats(m); }
  tired(m) { m.sim.P.forEach(q => m.en[q.id] = Math.round(q.en * 100)); }
  stats(m) { this.tired(m); const p = m.sim.st, tot = p.pos[0] + p.pos[1]; return { poss: tot ? Math.round(100 * p.pos[0] / tot) : 50, shots: [...p.shots], on: [...p.on], xg: p.xg.map(x => +x.toFixed(2)), pass: [0, 1].map(k => p.pass[k] ? Math.round(100 * p.ok[k] / p.pass[k]) : 0), cor: [...p.cor], foul: [...p.foul] }; }
  apply(m, e) { const x = { k: e.k, min: e.lab, s: e.s, sh: e.sh, as: e.as, how: e.how, gk: e.gk, v: e.v, inn: e.inn, out: e.out }; if (e.k === 'gol') { m.sc[e.s]++; x.sc = [...m.sc]; const z = i => this.season.stats[i] ??= { g: 0, a: 0 }; z(e.sh).g++; if (e.as != null) z(e.as).a++; } if (e.k === 'kirmizi') m.red.push(e.sh); m.events.push(x); }
  run(m, now) {
    while (m.q.length && now >= m.q[0].at) { m.q.shift().f(); m.ch = true; }
    if (m.done) return; const s = m.sim;
    if (!m.busy) { if (m.wi === 5 && !s.h2) { s.secondHalf(); s.frames = []; m.lastF = null; m.clkN = s.h2; } this.win(m); }
    // hesap, eldeki süreye yayılır: yavaş sunucuda da sonraki görüntü vaktinden önce hazır olur
    const left = Math.max(1, (m.end - LEAD - now) / 150), need = Math.max(60, Math.ceil((m.w.b - s.n) / left)), t0 = performance.now();
    for (let i = 0; i < need + 400; i++) {
      s.step(); while (m.seen < s.ev.length) { const e = s.ev[m.seen++]; if (e.k === 'ofsayt' || e.k === 'pen') continue; if (e.k === 'gol') m.ss[e.s]++; m.we.push(e); }
      if (s.n % 60 === 0) { const min = this.minOf(m, s.n); if (min !== m.lm) { m.lm = min; this.bench(m, min); this.react(m, min); } if (i > 60 && performance.now() - t0 > 60) return; }
      if (s.n >= m.w.b && !s.shot && !s.goal) { m.busy = false; return this.build(m, now); }
      if (i >= need) return;
    }
  }
  build(m, now) {
    const s = m.sim, w = m.w, base = this.len / 10, at = Math.max(now + 150, m.end); m.plan += (base + (w.last ? m.add * .9 : 0)) * 1000; // plan: bu pencerenin bitmesi gereken an
    const sec = Math.min(base * 1.4, Math.max(base * .6, (m.plan - at) / 1000)), c = cut({ F: s.frames, events: m.we, sec, first: m.wi % 5 === 0, last: w.last, clk0: m.clkN ?? this.hs(m), lastF: m.lastF, hist: m.hist ??= [] });
    const acts = [], by = new Map(); s.acts.forEach(a => by.has(a[0]) ? by.get(a[0]).push(a) : by.set(a[0], [a])); let pv = -9; c.src.forEach((x, i) => { if (x < 0) { pv = -9; return; } if (x !== pv) for (let k = pv > 0 && x > pv && x - pv < 9 ? pv + 1 : x; k <= x; k++) (by.get(k) || []).forEach(a => acts.push([i, a[1], a[2], a[3] ?? -1])); pv = x; });
    const h = this.hs(m), sc = N => +((h ? 2700 : 0) + (N - h) * 60 / DK).toFixed(1); m.id = (m.id || 0) + 1;
    m.old = m.clip; m.clip = { id: m.id, at, n: c.n, ids: s.P.map(p => p.id), f: b64(c.buf), w: c.spd, acts, pts: c.pts.map(p => [p[0], sc(p[1])]), key: c.key, h2: h ? 1 : 0, goal: c.H.filter(e => e.k === 'gol').map(e => ({ n: c.show(e), p: e.pi })) };
    const E = [...m.carry, ...m.we.filter(e => e.xg == null || weight(e) > 1.2)], Q = []; m.carry = []; m.we = []; // gösterilmeyen olaylar, saat o dakikaya gelince yazılır
    for (const e of E) { e.lab ??= this.label(m, e.n); if (e.n > c.endN) { m.carry.push(e); continue; } Q.push({ at: at + (c.H.includes(e) ? c.show(e) * 100 + 60 : c.frameOf(e.n) * 100), f: () => this.apply(m, e) }); }
    for (let i = 0; i < c.n; i += 8) { const N = c.clockAt(i), k = this.minOf(m, N), l = this.label(m, N); Q.push({ at: at + i * 100, f: () => { m.min = k; m.lab = l; } }); }
    const st = this.stats(m); m.end = at + c.n * 100; Q.push({ at: m.end - 600, f: () => { m.stat = st; } }); m.clkN = c.endN; m.lastF = c.lastF;
    if (w.last) { const ht = m.wi === 4, l = this.label(m, c.endN); Q.push({ at: m.end - 40, f: () => { m.min = ht ? 45 : 90; m.st = ht ? 'ht' : 'ft'; m.events.push({ k: ht ? 'dv' : 'ms', min: l }); } }); if (ht) { m.end += 2600; m.plan = m.end; Q.push({ at: m.end - 20, f: () => { m.st = 'play'; m.events.push({ k: '2y', min: '45' }); } }); } else { m.done = true; m.doneAt = m.end + 3000; } }
    m.q.push(...Q); m.q.sort((a, b) => a.at - b.at); m.wi++; s.frames.splice(0, s.frames.length - 1); s.acts = []; m.ch = true;
    for (const t of this.teams) if (!t.bot && t.on && t.watch === m.i) this.send(t.id, { t: 'clip', i: m.i, c: m.clip });
  }
  react(m, min) { [this.T(m.h), this.T(m.a)].forEach((t, k) => { if (!t.bot || min < 60 || min % 5) return; const df = m.ss[k] - m.ss[1 - k], w = df < 0 ? (min >= 75 || df < -1 ? 4 : 3) : df > 0 && min >= 72 ? 1 : 2; if (w === t.tactic.mentality) return; t.tactic = { ...t.tactic, mentality: w, press: df < 0 ? 2 : df > 0 ? 0 : t.tactic.press }; m.sim.setTactic(k, t.tactic); m.we.push({ k: 'tak', n: m.sim.n, t0: m.sim.n, s: k, v: w }); }); }
  bench(m, min) { [this.T(m.h), this.T(m.a)].forEach((t, k) => { if ((t.bot || !t.on) && min >= 58 && min % 8 === 0 && m.subs[k] < 5) this.botSub(t, m, k); }); }
  botSub(t, m, k) {
    const x = t.tactic; let best = null, bs = 1.2; this.tired(m);
    x.lineup.forEach((id, i) => { if (!i || id == null || m.red.includes(id)) return; const cur = eff(P(id), x.slots[i][0]) * (.78 + .22 * m.en[id] / 100); for (const b of t.squad) if (!x.lineup.includes(b) && !m.off.includes(b)) { const g = eff(P(b), x.slots[i][0]) - cur; if (g > bs) { bs = g; best = [i, id, b]; } } });
    if (!best) return; const [i, out, inn] = best; t.tactic = { ...x, lineup: x.lineup.map((v, j) => j === i ? inn : v) }; m.sim.setTactic(k, t.tactic); m.subs[k]++; m.off.push(out); m.we.push({ k: 'sub', n: m.sim.n, t0: m.sim.n, s: k, inn: [inn], out: [out] });
  }
  endWeek() {
    const w = this.season.weeks[this.season.week]; this.live.forEach((m, i) => { w[i].sc = m.sc; w[i].goals = m.events.filter(e => e.k === 'gol').map(e => ({ min: e.min, s: e.s, sh: e.sh })); });
    this.live = null; this.season.week++; this.teams.forEach(t => { t.ready = t.bot; const l = t.tactic.lineup; if (t.bot) t.tactic = { ...t.tactic, lineup: autoLineup(t.squad, t.tactic.slots) }; });
    if (this.season.week >= this.season.weeks.length) this.phase = 'done'; this.dirty = true;
  }
  // ---- saat: ~5 kez/sn çağrılır
  tick(now) {
    if (this.phase === 'draft') { const d = this.draft, t = this.T(d.order[d.turn]); if (!t.on && !t.bot && d.auto === d.until && now > d.from + 6000) d.auto = now; if (now >= d.auto || now >= d.until) this.pick(t, this.autoPick(t), now); }
    else if (this.phase === 'season') {
      if (!this.live) { const hum = this.teams.filter(t => !t.bot && t.on); if (hum.length && hum.every(t => t.ready)) this.startWeek(now); }
      else { let ch = false; 
        for (const m of [...this.live].sort((a, b) => (a.busy ? 0 : 1) - (b.busy ? 0 : 1) || a.end - b.end)) { if (m.st !== 'ft') this.run(m, now); if (m.ch) { m.ch = false; ch = true; } }
        if (this.live.every(m => m.st === 'ft' && now >= m.doneAt)) { if (!this.endAt) this.endAt = now + 2500; else if (now >= this.endAt) this.endWeek(); }
        if (ch && !this.dirty) this.send(null, { t: 'live', live: this.liveView() }); }
    }
    if (this.dirty) { this.dirty = false; this.send(null, { t: 'state', s: this.view(now) }); }
  }
  liveView() { return this.live && this.live.map(({ i, h, a, min, sc, st, events, subs, off, red, en, stat, lab, hv }) => ({ i, h, a, min, sc, st, events, subs, off, red, en, stat, lab, hv })); }
  view(now) {
    return { code: this.code, phase: this.phase, host: this.host, settings: this.settings, now, teams: this.teams.map(({ key, said, watch, ...t }) => t),
      draft: this.phase === 'draft' ? this.draft : null, season: this.season, table: this.season ? this.table() : null, live: this.liveView() };
  }
}
