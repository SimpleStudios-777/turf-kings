'use strict';
/* ---------- franchise model: players, teams, schedule, sim, draft, money ---------- */
let L = null;                       // the loaded career
let NID = 1;
const TI = i => (L && L.teams[i] && L.teams[i].cu) || TEAMS[i];
const has = (p, t) => p.tr && p.tr.includes(t);

/* ---- players ---- */
const calcOvr = p => { if (p.big) return 99; const w = ATT[p.p]; let s = 0; for (const k in w) s += p.r[k] * w[k]; return Math.round(s); };
const POSV = { QB: 1.7, WR: 1.05, RB: .85, TE: .8, OL: .95, DL: 1.1, LB: .9, DB: 1, K: .4 };
const salFor = (o, pos) => Math.max(.6, Math.round((.7 + 24 * Math.pow(clamp((o - 52) / 46, 0, 1), 2.1)) * POSV[pos] * 10) / 10);
function mkPlayer(pos, tgt, age, pot) {
  const an = pick(Object.keys(ARCH[pos])), off = ARCH[pos][an], r = {};
  for (const k in ATT[pos]) r[k] = clamp(Math.round(tgt + (off[k] || 0) + gauss() * 3.4), 25, 99);
  const p = { id: NID++, n: pick(FN) + ' ' + pick(LN), p: pos, a: age, r, ar: an, lv: 1, xp: 0, pt: 0, tr: [], c: { s: .6, y: 1 }, m: ri(62, 85), cd: 100, inj: 0, no: num(pos), sk: ri(0, 5), s: {}, k: {} };
  p.o = calcOvr(p); p.pot = clamp(Math.round(pot === undefined ? Math.max(p.o + 1, p.o + (27 - age) * 2.2 + gauss() * 4) : pot), p.o, 99);
  p.lv = clamp(1 + Math.floor((age - 21) * .8), 1, 9); if (p.o > 80 && chance(.6)) p.tr.push(rollTrait(p)); if (p.o > 88 && chance(.6)) p.tr.push(rollTrait(p));
  p.tr = p.tr.filter(Boolean); p.c = { s: salFor(p.o, pos), y: ri(1, 3) }; return p;
}
const num = pos => ({ QB: () => ri(1, 19), RB: () => ri(20, 38), WR: () => ri(10, 19) + (chance(.5) ? 70 : 0), TE: () => ri(80, 89), OL: () => ri(60, 79), DL: () => ri(90, 99), LB: () => ri(50, 59), DB: () => ri(20, 39), K: () => ri(1, 9) })[pos]();
const rollTrait = (p, not = []) => { const o = Object.keys(TRAITS).filter(t => TRAITS[t][2].includes(p.p) && !p.tr.includes(t) && !not.includes(t)); return o.length ? pick(o) : null; };
const lastN = p => p.n.split(' ').slice(1).join(' ');
const shortN = p => p.id ? p.n[0] + '. ' + lastN(p) : p.n;
// effective attribute on game day, with sensible fallbacks for attributes a position does not track
function att(p, k) {
  let v = p.r[k];
  if (v === undefined) {
    const r = p.r, g = (a, d) => r[a] !== undefined ? r[a] : d;
    switch (k) {
      case 'spd': v = p.p === 'QB' ? r.mob - 5 : p.p === 'OL' ? r.ath * .45 + 12 : 50; break;
      case 'elu': v = p.p === 'WR' ? r.yac : p.p === 'QB' ? r.mob - 8 : p.p === 'DB' ? r.spd - 12 : 45; break;
      case 'pow': v = p.p === 'WR' ? r.yac - 18 : p.p === 'DL' ? 78 : p.p === 'LB' ? 70 : 48; break;
      case 'cat': v = p.p === 'RB' ? r.hnd * .5 + 32 : p.p === 'DB' ? r.hnd - 10 : 40; break;
      case 'hnd': v = g('cat', g('awr', 55)); break; case 'arm': v = 52; break; case 'acc': v = 48; break; case 'awr': v = 55; break;
      case 'blk': v = p.p === 'RB' ? r.pow - 12 : p.p === 'WR' ? 45 : 50; break; case 'pbk': case 'rbk': v = g('blk', p.p === 'RB' ? r.pow - 12 : 45); break;
      case 'tkl': v = 45; break; case 'cov': v = 38; break; case 'rsh': v = 48; break; case 'rst': v = g('tkl', 55) - 6; break; case 'rte': v = p.p === 'TE' ? r.cat - 6 : p.p === 'RB' ? r.elu - 10 : 45; break; default: v = 50;
    }
  }
  return v + (p.m - 65) / 14 - (p.cd < 60 ? (60 - p.cd) / 6 : 0) - (p.ph ? 7 : 0);
}
const filler = pos => { const r = {}; for (const k in ATT[pos]) r[k] = 60; return { id: 0, n: 'Reserve', p: pos, r, o: 60, tr: [], m: 65, cd: 100, inj: 0, no: num(pos), sk: ri(0, 5), a: 25 }; };
const lvNeed = p => 90 + p.lv * 35;
function giveXp(p, n, log) {
  if (!p.id) return; p.xp += Math.round(n);
  while (p.xp >= lvNeed(p) && p.lv < 20) { p.xp -= lvNeed(p); p.lv++; p.pt++; if (log) log.push(p); if (p.lv % 3 === 0 && p.tr.length < 4) { const a = rollTrait(p), b = rollTrait(p, [a]); if (a) p.ch = b ? [a, b] : [a]; } }
}
function spendPt(p, k) { if (p.pt <= 0 || p.r[k] >= 99 || p.o >= p.pot) return false; p.pt--; p.r[k] = Math.min(99, p.r[k] + 3); p.o = calcOvr(p); return true; }
function autoSpend(p) { let g = 40; while (p.pt > 0 && p.o < p.pot && g--) { const ks = Object.keys(p.r).filter(k => p.r[k] < 99); if (!ks.length) break; ks.sort((a, b) => ATT[p.p][b] - ATT[p.p][a]); spendPt(p, chance(.6) ? ks[0] : pick(ks)); } if (p.ch) { p.tr.push(p.ch[0]); delete p.ch; } }

/* ---- teams ---- */
const team = i => L.teams[i], me = () => L.teams[L.user];
const byDepth = (t, pos) => t.ro.filter(p => p.p === pos).sort((a, b) => benched(a) - benched(b) || ((b.f || 0) - (a.f || 0)) || b.o - a.o);
function lineup(t) { const lu = {}; for (const pos in SLOTS) { const a = byDepth(t, pos).filter(p => !benched(p)).slice(0, SLOTS[pos]); while (a.length < SLOTS[pos]) a.push(filler(pos)); lu[pos] = a; } return lu; }
function teamOvr(t) { const u = lineup(t), a = k => avg(u[k].map(p => p.o - (p.ph ? 6 : 0))); const off = a('QB') * .32 + a('WR') * .2 + a('RB') * .14 + a('TE') * .08 + a('OL') * .26, def = a('DL') * .35 + a('LB') * .28 + a('DB') * .37; return { off: Math.round(off), def: Math.round(def), o: Math.round(off * .52 + def * .45 + a('K') * .03) }; }
const payroll = t => Math.round(sum(t.ro.map(p => p.c.s)) * 10) / 10;
const capRoom = () => Math.round((L.cap - payroll(me())) * 10) / 10;
const morale = t => Math.round(avg(t.ro.map(p => p.m)));
// a player with fixed ratings built around a known overall and archetype
function mkStar(s, tgt, extra) { const p = mkPlayer(s.p, tgt, s.a || 27, Math.max(tgt, Math.min(99, tgt + Math.max(0, (27 - (s.a || 27)) * 1.6)))), an = ARI[s.p][s.arch ?? STAR_ARCH[s.n] ?? hash(s.n) % ARI[s.p].length], off = ARCH[s.p][an], R = seeded(s.n + s.p); p.ar = an; for (const k in ATT[s.p]) p.r[k] = clamp(Math.round(tgt + (off[k] || 0) * .8 + (R() - .5) * 5), 30, 99); for (let g = 0; g < 60 && calcOvr(p) !== tgt; g++) { const d = tgt > calcOvr(p) ? 1 : -1, ks = Object.keys(p.r).filter(k => d > 0 ? p.r[k] < 99 : p.r[k] > 30); if (!ks.length) break; const k = ks[g % ks.length]; p.r[k] += d; } p.o = calcOvr(p); p.pot = Math.max(p.o, p.pot); p.n = s.n; p.no = s.no; p.sk = +s.k[0]; if (s.k.length > 1) p.lc = s.k.slice(1); p.c = { s: salFor(p.o, p.p), y: ri(1, 4) }; p.rl = 1; const T = Object.keys(TRAITS).filter(t => TRAITS[t][2].includes(p.p)); p.tr = []; const nt = p.o >= 94 ? 3 : p.o >= 87 ? 2 : p.o >= 79 ? 1 : 0; while (p.tr.length < nt && p.tr.length < T.length) { const t = T[Math.floor(R() * T.length)]; if (!p.tr.includes(t)) p.tr.push(t); } return Object.assign(p, extra); }
function genRoster(str, ab) {
  const base = 58.5 + str * 2.6, ro = [];
  for (const pos in STOCK) for (let j = 0; j < STOCK[pos]; j++) {
    const st = j < SLOTS[pos], age = ri(22, 33); let o = st ? base + gauss() * 6 + 3 : base - 8 + gauss() * 4;
    if (pos === 'QB' && st) o = Math.max(o, 62 + str * 1.5);
    ro.push(mkPlayer(pos, clamp(o, 46, 95), age));
  }
  // drop this season's real names into the starting jobs
  if (ab && STARS[ab]) { const seen = {}; for (const s of starsOf(ab)) { const mine = ro.filter(p => p.p === s.p && !p.rl).sort((a, b) => b.o - a.o); if (mine.length) ro.splice(ro.indexOf(mine[0]), 1); ro.push(mkStar(s, s.r)); } for (const p of ro) if (!p.rl) { const top = Math.min(...ro.filter(q => q.p === p.p && q.rl).map(q => q.o), 99); if (p.o > top - 1) { const d = p.o - top + 2; for (const k in p.r) p.r[k] = clamp(p.r[k] - d, 25, 99); p.o = calcOvr(p); p.c.s = salFor(p.o, p.p); } } }
  return ro;
}
function newLeague(o) { // o:{user, custom, weeks, diff, slot, coach}
  NID = 1; const y = 2026;
  L = { v: 1, slot: o.slot, coach: o.coach || 'Coach', user: o.user, yr: y, y0: y, weeks: o.weeks || 14, wk: 0, phase: 'reg', cap: 112, tok: 12, fans: 45 + TEAMS[o.user].str * 4, fac: { stad: 1, train: 1, rehab: 1, scout: 1 }, teams: [], fa: [], picks: [], log: [], hist: [], troph: [], rec: { w: 0, l: 0, t: 0 }, news: [], pend: null, sch: [], best: {}, scPts: 0 };
  for (const t of TEAMS) L.teams.push({ i: t.i, ro: genRoster(t.str, t.ab), w: 0, l: 0, t: 0, pf: 0, pa: 0, dw: 0, dl: 0, st: 0 });
  if (o.custom) L.teams[o.user].cu = { ...TEAMS[o.user], ...o.custom };
  for (let i = 0; i < 44; i++) L.fa.push(faPlayer());
  L.cap = Math.round(avg(L.teams.map(payroll)) * 1.1); addPicks(y); addPicks(y + 1); makeSchedule(); setGoal(); fitCap(); news('Welcome to the ' + LEAGUE + ', ' + L.coach + '. The ' + TI(L.user).city + ' faithful are ready.'); return L;
}
function fitCap() { const t = me(); let g = 20; while (payroll(t) > L.cap - 6 && g--) { const p = t.ro.slice().sort((a, b) => b.c.s - a.c.s)[ri(0, 4)]; p.c.s = Math.round(p.c.s * .85 * 10) / 10; } }
const faPlayer = () => { const p = mkPlayer(pick(POS.concat(['WR', 'DB', 'OL', 'DL', 'LB'])), clamp(62 + gauss() * 6.5, 48, 82), ri(23, 34)); p.c.y = ri(1, 3); return p; };
const news = s => { L.news.unshift([L.yr, L.wk, s]); L.news.length = Math.min(L.news.length, 24); };
const addPicks = y => { for (let r = 1; r <= 4; r++) for (let i = 0; i < 32; i++) L.picks.push({ y, r, o: i, w: i }); };
function setGoal() { const o = teamOvr(me()).o, r = L.teams.filter(t => teamOvr(t).o > o).length, W = L.weeks; L.goal = r < 7 ? { t: 'Win a playoff game', k: 'pw', n: 1, tok: 10 } : r < 18 ? { t: 'Make the playoffs', k: 'po', n: 1, tok: 9 } : { t: 'Win ' + Math.round(W * .42) + ' games', k: 'w', n: Math.round(W * .42), tok: 8 }; L.po = 0; L.pw = 0; }

/* ---- schedule ---- */
function makeSchedule() {
  const W = L.weeks, wk = [], D = [...Array(8)].map((_, d) => shuffle(L.teams.filter(t => TEAMS[t.i].div === d).map(t => t.i)));
  const rr = [[[0, 1], [2, 3]], [[0, 2], [1, 3]], [[0, 3], [1, 2]]], nd = W >= 14 ? 6 : 3;
  const dv = []; for (let k = 0; k < nd; k++) dv.push(D.flatMap(d => rr[k % 3].map(([a, b]) => k < 3 ? [d[a], d[b]] : [d[b], d[a]])));
  // inter-division weeks: circle method on 8 divisions x 4 rotations
  const opt = []; for (let r = 0; r < 7; r++) for (let s = 0; s < 4; s++) opt.push([r, s]);
  const it = shuffle(opt).slice(0, W - nd).map(([r, s], n) => { const ring = [0]; for (let i = 0; i < 7; i++) ring.push(1 + (i + r) % 7); const g = []; for (let i = 0; i < 4; i++) { const A = D[ring[i]], B = D[ring[7 - i]]; for (let j = 0; j < 4; j++) g.push((n + j) % 2 ? [A[j], B[(j + s) % 4]] : [B[(j + s) % 4], A[j]]); } return g; });
  const last = dv.pop(), mid = shuffle(dv.concat(it)); mid.push(last); L.sch = mid.map(g => g.map(([h, a]) => [h, a, -1, -1]));
}
const gameOf = (wk, i) => (L.sch[wk] || []).find(g => g[0] === i || g[1] === i);
const isRival = (a, b) => (a ^ 1) === b;
const pct = t => { const g = t.w + t.l + t.t; return g ? (t.w + t.t / 2) / g : 0; };
const stSort = (a, b) => pct(b) - pct(a) || (b.dw - b.dl) - (a.dw - a.dl) || (b.pf - b.pa) - (a.pf - a.pa) || a.i - b.i;
const divTable = d => L.teams.filter(t => TEAMS[t.i].div === d).sort(stSort);
function seeds(c) { const ds = [0, 1, 2, 3].map(d => divTable(c * 4 + d)), w = ds.map(x => x[0]).sort(stSort), r = ds.flatMap(x => x.slice(1)).sort(stSort).slice(0, 3); return w.concat(r).map(t => t.i); }
// condition for a matchup: driven by climate and time of season
function gameWx(h, wk, night) {
  const c = TI(h).clim, late = wk / L.weeks; if (c === 'dome') return 'dome';
  const r = Math.random(); if (c === 'cold') { if (late > .6 && r < .55) return 'snow'; if (r < .2) return 'rain'; } if (c === 'rain' && r < .5) return 'rain'; if (c === 'mild' && (late > .85 ? r < .3 : false)) return 'snow'; if (r < .15) return 'rain';
  return night ? 'night' : pick(['day', 'day', 'dusk', 'night']);
}

/* ---- fast statistical simulator (AI games and simmed drives) ---- */
const bump = (box, p, k, v = 1) => { if (!p || !p.id || !box) return; let o = box.get(p); if (!o) box.set(p, o = {}); o[k] = (o[k] || 0) + v; };
function units(lu) {
  const A = (a, k) => avg(a.map(p => att(p, k))), q = lu.QB[0];
  return { lu, pO: (att(q, 'acc') * .6 + att(q, 'arm') * .25 + att(q, 'awr') * .15) * .5 + (A(lu.WR, 'cat') + A(lu.WR, 'rte') + A(lu.WR, 'spd')) / 3 * .38 + att(lu.TE[0], 'cat') * .12, pb: A(lu.OL, 'pbk'), rO: (att(lu.RB[0], 'spd') + att(lu.RB[0], 'elu') + att(lu.RB[0], 'pow')) / 3 * .5 + A(lu.OL, 'rbk') * .5, pD: A(lu.DB, 'cov') * .7 + A(lu.LB, 'cov') * .3, ru: A(lu.DL, 'rsh') * .75 + A(lu.LB, 'rsh') * .25, rD: A(lu.DL, 'rst') * .5 + A(lu.LB, 'tkl') * .35 + A(lu.DB, 'tkl') * .15 };
}
const wpick = (a, w) => { let s = sum(w) * Math.random(); for (let i = 0; i < a.length; i++) if ((s -= w[i]) <= 0) return a[i]; return a[a.length - 1]; };
class QSim { // one possession at a time. spot = yards from own goal
  constructor(U, box, wx) { this.U = U; this.box = box; this.wx = wx || 'day'; }
  begin(off, spot) { this.off = off; this.spot = spot; this.down = 1; this.dist = Math.min(10, 100 - spot); this.done = null; }
  step(left, margin) { // returns {t:text, y:yards, sec}, sets this.done = {pts, next:spot, side}
    const o = this.U[this.off], d = this.U[1 - this.off], b = this.box, lu = o.lu, dl = d.lu, B = (p, k, v) => bump(b, p, k, v), wet = this.wx === 'rain' || this.wx === 'snow';
    const tackler = () => wpick([...dl.LB, ...dl.DL, ...dl.DB], [4, 4, 2, 2, 2.2, 2, 2]), sec = rnd(9, 15), end = (pts, next, k) => this.done = { pts, next, k };
    if (this.down === 4) {
      const kd = 117 - this.spot, rng = 36 + att(lu.K[0], 'pwr') * .26, late = left < 50 && margin < 0;
      if (kd <= rng && !(this.dist <= 1 && this.spot > 90 && margin < 0) && !(late && margin < -3)) {
        const good = chance(clamp(1.12 - kd / 120 - (90 - att(lu.K[0], 'acc')) / 170 - (wet ? .06 : 0), .1, .99)); B(lu.K[0], 'fga'); if (good) { B(lu.K[0], 'fgm'); B(lu.K[0], 'kp', 3); }
        end(good ? 3 : 0, good ? null : Math.min(80, 100 - this.spot + 7), good ? 'FG' : 'MISS'); return { t: `${shortN(lu.K[0])} ${kd}-yard field goal is ${good ? 'good' : 'no good'}`, y: 0, sec: 5, big: 1 };
      }
      if (!(this.dist <= 2 && this.spot > 50) && !late) { const n = Math.round(clamp(rnd(36, 52), 0, 95 - this.spot)); end(0, clamp(100 - this.spot - n + ri(0, 9), 6, 95), 'PUNT'); return { t: `Punt, ${n} yards`, y: 0, sec: 6 }; }
    }
    let y = 0, t = '', td = false; const pass = chance(clamp(.55 + (this.dist > 7 ? .13 : 0) - (this.dist < 3 ? .2 : 0) + (left < 60 && margin < 0 ? .25 : 0) - (margin > 10 ? .12 : 0) - (wet ? .07 : 0), .1, .95));
    if (pass) {
      const q = lu.QB[0];
      if (chance(clamp(.06 + (d.ru - o.pb) / 420, .015, .2))) { y = -ri(4, 10); const s = wpick([...dl.DL, ...dl.LB], [4, 3.4, 1.6, 1.2]); B(s, 'sk'); B(s, 'tk'); t = `Sack! ${shortN(s)} drops ${shortN(q)} for ${y}`; if (this.spot + y <= 0) { end(-2, 30, 'SAFETY'); return { t: 'Safety!', y, sec, big: 1 }; } }
      else {
        const r = wpick([...lu.WR, lu.TE[0], lu.RB[0]], [3.6, 3, 2.1, 1.8, 1.4]), k = Math.random(), dp = k < .58 ? Math.max(1, 5 + gauss() * 3) : k < .87 ? 13 + gauss() * 4 : 27 + gauss() * 9, m = (o.pO - d.pD) / 150;
        B(q, 'pa'); B(r, 'tg');
        if (chance(clamp(.024 - m * .06 + (dp > 20 ? .025 : 0), .006, .1))) {
          const s = wpick([...dl.DB, ...dl.LB], [3, 3, 2.6, 1, .8]); B(q, 'in'); B(s, 'di'); const at = clamp(100 - this.spot - dp + ri(0, 14), 3, 97);
          if (chance(.09)) { end(-6, null, 'PICK6'); B(s, 'dtd'); return { t: `Pick six! ${shortN(s)} takes it back`, y: 0, sec, big: 1 }; }
          end(0, Math.round(at), 'INT'); return { t: `Intercepted by ${shortN(s)}`, y: 0, sec, big: 1 };
        }
        if (chance(clamp((dp < 9 ? .76 : dp < 20 ? .6 : .42) + m - (wet ? .05 : 0), .15, .93))) { y = Math.round(dp + (chance(.55) ? rnd(0, 5) : 0) + (chance(.05 + (att(r, 'spd') - 70) / 500) ? rnd(8, 40) : 0)); y = Math.min(y, 100 - this.spot); td = this.spot + y >= 100; B(q, 'pc'); B(q, 'py', y); B(r, 'rc'); B(r, 'ry2', y); if (td) { B(q, 'pt'); B(r, 'rt2'); } else B(tackler(), 'tk'); t = `${shortN(q)} to ${shortN(r)} for ${y}`; }
        else t = `${shortN(q)} incomplete to ${shortN(r)}`;
      }
    } else {
      const r = chance(.08) ? lu.QB[0] : lu.RB[0]; y = Math.round(3.9 + (o.rO - d.rD) / 13 + gauss() * 3.1 + (chance(.05 + (att(r, 'spd') - 70) / 600) ? rnd(8, 45) : 0)); y = clamp(y, -4, 100 - this.spot); if (this.spot + y < 1) y = 1 - this.spot; td = this.spot + y >= 100; B(r, 'ra'); B(r, 'ry', y);
      if (td) B(r, 'rt'); else { const k = tackler(); B(k, 'tk'); if (chance(.009 + (wet ? .008 : 0))) { B(r, 'fl'); B(k, 'ff'); end(0, clamp(100 - this.spot - y, 2, 98), 'FUM'); return { t: `Fumble! ${shortN(k)} knocks it loose`, y, sec, big: 1 }; } } t = `${shortN(r)} runs for ${y}`;
    }
    this.spot += y; if (td) { t += ', touchdown!'; end(6, null, 'TD'); return { t, y, sec, big: 1 }; }
    this.dist -= y; if (this.dist <= 0) { this.down = 1; this.dist = Math.min(10, 100 - this.spot); } else if (++this.down > 4) { end(0, 100 - this.spot, 'DOWNS'); t += '. Turnover on downs'; }
    return { t, y, sec };
  }
}
function simGame(h, a, playoff) {
  const box = new Map(), tm = i => playoff ? bossTeam(i) : team(i), U = [units(lineup(tm(h))), units(lineup(tm(a)))], s = [0, 0]; for (const k of ['pO', 'rO', 'pb', 'pD', 'ru', 'rD']) U[0][k] += 1.2;
  const q = new QSim(U, box); let left = 1080, off = ri(0, 1), spot = ri(20, 32); const first = off; let half = false, ot = 0;
  for (let g = 0; g < 400; g++) {
    q.begin(off, spot); while (!q.done && left > 0) left -= q.step(left, s[off] - s[1 - off]).sec;
    const r = q.done; let nx = 1 - off;
    if (r) { if (r.pts > 0) s[off] += r.pts; if (r.pts < 0) s[1 - off] -= r.pts; if (r.k === 'TD' || r.k === 'PICK6') { const w = r.k === 'TD' ? off : 1 - off, K = U[w].lu.K[0]; if (chance(.86 + att(K, 'acc') / 900)) { s[w]++; bump(box, K, 'xp'); bump(box, K, 'kp'); } } if (r.k === 'PICK6') nx = off; spot = r.next || ri(20, 33); } else spot = ri(20, 32);
    off = nx; if (!half && left < 540) { half = true; off = 1 - first; spot = ri(20, 32); }
    if (left <= 0) { if (s[0] !== s[1]) break; if (!playoff && ot) break; ot++; left = 130; off = ri(0, 1); spot = 25; }
    else if (ot && s[0] !== s[1]) break;
  } return { s, box: unboss(box) };
}

/* ---- applying results ---- */
function applyBox(box) { for (const [p, o] of box) { for (const k in o) p.s[k] = (p.s[k] || 0) + o[k]; } }
function applyGame(h, a, hs, as, box, post, played) {
  const H = team(h), A = team(a), dv = TEAMS[h].div === TEAMS[a].div; applyBox(box);
  for (const t of [H, A]) for (const p of Object.values(lineup(t)).flat()) if (p.id) p.s.gp = (p.s.gp || 0) + 1;
  if (!post) {
    H.pf += hs; H.pa += as; A.pf += as; A.pa += hs;
    const W = (t, r) => { t[r]++; if (dv && r !== 't') t['d' + r]++; t.st = r === 'w' ? (t.st > 0 ? t.st + 1 : 1) : r === 'l' ? (t.st < 0 ? t.st - 1 : -1) : 0; }; W(H, hs > as ? 'w' : hs < as ? 'l' : 't'); W(A, as > hs ? 'w' : as < hs ? 'l' : 't');
  }
  for (const t of [H, A]) wear(t, t.i === L.user, played);
}
const xpOf = o => 26 + (o.py || 0) * .16 + (o.pt || 0) * 14 - (o.in || 0) * 5 + (o.ry || 0) * .5 + (o.rt || 0) * 16 + (o.ry2 || 0) * .45 + (o.rt2 || 0) * 16 + (o.rc || 0) * 3 + (o.tk || 0) * 5 + (o.sk || 0) * 16 + (o.di || 0) * 26 + (o.ff || 0) * 15 + (o.fgm || 0) * 10;
// Finish the user's game: rewards + rest of the league week. info={h,a,hs,as,box}
function finishUserGame(g) {
  const u = L.user, mine = g.h === u ? g.hs : g.as, opp = g.h === u ? g.as : g.hs, win = mine > opp, tie = mine === opp, op = g.h === u ? g.a : g.h, post = L.phase === 'post', rv = isRival(u, op), out = { win, tie, mine, opp, op, tok: 0, lvl: [], xp: [], lines: [] };
  applyGame(g.h, g.a, g.hs, g.as, g.box, post, !!g.played);
  const lu = Object.values(lineup(me())).flat(), mult = 1 + (L.fac.train - 1) * .12 + (win ? .15 : 0);
  for (const p of me().ro) { const o = g.box.get(p) || {}, st = lu.includes(p); const x = Math.round((st ? xpOf(o) : 9) * mult * (p.a < 25 ? 1.2 : 1)); giveXp(p, x, out.lvl); if (st) out.xp.push([p, x]); const good = xpOf(o) > 60; p.m = clamp(p.m + (win ? ri(1, 4) : tie ? 0 : -ri(1, 4)) + (good ? 3 : 0) + (st ? 0 : -1), 5, 100); }
  if (me().ro.some(p => has(p, 'capt'))) me().ro.forEach(p => p.m = clamp(p.m + 1, 5, 100));
  const T = (n, s) => { out.tok += n; out.lines.push([s, n]); }; T(win ? 3 : 1, win ? 'Win bonus' : 'Game check'); if (g.h === u) T(Math.floor(L.fac.stad / 2) + (L.fans > 65 ? 1 : 0), 'Home gate, stadium level ' + L.fac.stad); if (rv && win) T(2, 'Rivalry win'); if (post && win) T(3, 'Playoff win'); out.lines = out.lines.filter(x => x[1]);
  L.tok += out.tok; L.fans = clamp(L.fans + (win ? ri(2, 4) + (rv ? 3 : 0) : -ri(2, 4) - (rv ? 2 : 0)) + (mine > 27 ? 1 : 0), 5, 100); if (win) L.rec.w++; else if (tie) L.rec.t++; else L.rec.l++;
  news(`${win ? 'Win' : tie ? 'Tie' : 'Loss'} ${mine}-${opp} ${g.h === u ? 'vs' : 'at'} ${TI(op).ab}${rv ? ' in the rivalry game' : ''}.`);
  for (const h of g.hurt || []) setHurt(h.p, h, me().ro.includes(h.p));
  if (post) { const pg = L.post.g.find(x => x.h === g.h && x.a === g.a); pg.hs = g.hs; pg.as = g.as; if (win) L.pw++; playRound(); } else { const s = gameOf(L.wk, u); s[2] = g.hs; s[3] = g.as; playWeek(); }
  return out;
}
function playWeek() { for (const g of L.sch[L.wk]) if (g[2] < 0) { const r = simGame(g[0], g[1]); g[2] = r.s[0]; g[3] = r.s[1]; applyGame(g[0], g[1], r.s[0], r.s[1], r.box); } L.wk++; L.pend = null; faDrift(); if (L.wk >= L.weeks) startPost(); }
function faDrift() { if (chance(.5)) L.fa.push(faPlayer()); if (L.fa.length > 46) L.fa.sort((a, b) => b.o - a.o).splice(ri(5, 30), 1); }
/* playoffs */
const RND = ['Wild card', 'Divisional', 'Conference final', BOWL];
function startPost() {
  L.phase = 'post'; const s = [seeds(0), seeds(1)]; L.post = { r: 0, s, alive: [s[0].slice(), s[1].slice()], g: [], h: [] };
  if (s[0].includes(L.user) || s[1].includes(L.user)) { L.po = 1; news('Playoff bound! The ' + TI(L.user).name + ' are in.'); } else news('Season over. The playoffs go on without you.'); buildRound();
}
function buildRound() {
  const P = L.post; P.g = [];
  if (P.r === 3) { const [a, b] = [P.alive[0][0], P.alive[1][0]]; P.g.push({ h: a, a: b, hs: -1, as: -1, c: 2 }); if (a === L.user) pickBoss(b); else if (b === L.user) pickBoss(a); return; }
  for (const c of [0, 1]) { const al = P.alive[c].slice().sort((x, y) => P.s[c].indexOf(x) - P.s[c].indexOf(y)); if (P.r === 0) al.shift(); while (al.length > 1) P.g.push({ h: al.shift(), a: al.pop(), hs: -1, as: -1, c }); }
}
const postGame = () => L.phase === 'post' && L.post.g.find(g => (g.h === L.user || g.a === L.user) && g.hs < 0);
function playRound() {
  const P = L.post; if (P.r < 3) for (const i of P.alive.flat()) if (!P.g.some(g => g.h === i || g.a === i)) restWeek(team(i)); for (const g of P.g) { if (g.hs < 0) { const r = simGame(g.h, g.a, true); g.hs = r.s[0]; g.as = r.s[1]; applyGame(g.h, g.a, g.hs, g.as, r.box, true); } const l = g.hs > g.as ? g.a : g.h, w = g.hs > g.as ? g.h : g.a; if (g.c < 2) P.alive[g.c] = P.alive[g.c].filter(x => x !== l); else { P.champ = w; P.ru = l; } }
  P.h.push(P.g); P.r++; L.pend = null; if (P.r > 3) endSeason(); else buildRound();
}
/* season end */
const mvpS = p => (p.s.py || 0) * .04 + (p.s.pt || 0) * 5 - (p.s.in || 0) * 3 + (p.s.ry || 0) * .1 + (p.s.rt || 0) * 6 + (p.s.ry2 || 0) * .1 + (p.s.rt2 || 0) * 6 + (p.s.tk || 0) * .5 + (p.s.sk || 0) * 4 + (p.s.di || 0) * 6 + (p.s.ff || 0) * 3;
function endSeason() {
  const P = L.post, all = L.teams.flatMap(t => t.ro.map(p => [p, t.i])), top = f => all.filter(x => f(x[0])).sort((a, b) => mvpS(b[0]) - mvpS(a[0]))[0], D = ['DL', 'LB', 'DB'];
  const pk = x => x && { n: x[0].n, p: x[0].p, t: x[1], id: x[0].id }; const aw = { MVP: pk(top(p => !D.includes(p.p))), 'Defensive player': pk(top(p => D.includes(p.p))), 'Rookie of the year': pk(top(p => p.dy === L.yr - 0 || p.a <= 22)) };
  const t = me(), h = { y: L.yr, w: t.w, l: t.l, t: t.t, pf: t.pf, pa: t.pa, champ: P.champ, ru: P.ru, aw, res: !L.po ? 'Missed playoffs' : P.champ === L.user ? 'Champions' : P.ru === L.user ? 'Lost the ' + BOWL : 'Out in the ' + RND[clamp(P.h.findIndex(g => g.some(x => (x.h === L.user && x.hs < x.as) || (x.a === L.user && x.as < x.hs))), 0, 3)].toLowerCase() };
  L.hist.unshift(h); if (P.champ === L.user) L.troph.push({ y: L.yr, n: BOWL }); if (divTable(TEAMS[L.user].div)[0].i === L.user) L.troph.push({ y: L.yr, n: divName(TEAMS[L.user].div) + ' title' }); if (P.champ === L.user || P.ru === L.user) L.troph.push({ y: L.yr, n: CONFS[TEAMS[L.user].div >> 2] + ' Conference title' });
  for (const k in aw) if (aw[k] && aw[k].t === L.user) L.troph.push({ y: L.yr, n: k + ': ' + aw[k].n });
  const g = L.goal, ok = g.k === 'w' ? t.w >= g.n : g.k === 'po' ? L.po : L.pw >= 1 || P.champ === L.user; L.goalOk = !!ok; if (ok) L.tok += g.tok; if (P.champ === L.user) L.tok += 15;
  // best single seasons for the record book
  for (const p of t.ro) for (const [k] of BOARD) if ((p.s[k] || 0) > ((L.best[k] || [0])[0])) L.best[k] = [p.s[k], p.n, L.yr];
  L.phase = 'review';
}
const BOARD = [['py', 'Passing yards'], ['pt', 'Passing TDs'], ['ry', 'Rushing yards'], ['rt', 'Rushing TDs'], ['ry2', 'Receiving yards'], ['rt2', 'Receiving TDs'], ['tk', 'Tackles'], ['sk', 'Sacks'], ['di', 'Interceptions'], ['kp', 'Kicking points']];
const DECL = { QB: 36, RB: 29, K: 40 };
function rollover() { // review -> resign: age everyone, bank stats, retirements
  L.ret = [];
  for (const t of L.teams) {
    t.ro = t.ro.filter(p => {
      const mine = t.i === L.user; if (p.leg) return false; if (mine) { p.h = (p.h || []).slice(-9); p.h.push([L.yr, { ...p.s }, p.o]); }
      for (const k in p.s) p.k[k] = (p.k[k] || 0) + p.s[k]; p.s = {}; p.a++; healUp(p); p.cd = 100; delete p.f;
      const dec = DECL[p.p] || 31; let d = p.a <= 24 ? rnd(.5, 3.6) : p.a <= 26 ? rnd(0, 2.4) : p.a < dec ? rnd(-.8, 1) : -rnd(.8, 3.6); if (d > 0) d = Math.min(d * (mine ? .7 : 1.15), Math.max(0, p.pot - p.o)); for (const k in p.r) p.r[k] = clamp(Math.round(p.r[k] + d + rnd(-.8, .8)), 25, 99); p.o = calcOvr(p); p.pot = Math.max(p.o, p.pot - (p.a > 28 ? 1 : 0));
      if (p.a > dec + 3 && chance((p.a - dec - 2) * .24) || (p.a > dec && p.o < 60)) { if (mine) L.ret.push(p); return false; } p.c.y--; return true;
    });
  }
  L.phase = 'resign';
}
const askPrice = p => Math.round(Math.max(.6, salFor(p.o, p.p) * (1.12 - (p.m - 50) / 260)) * 10) / 10;
function aiContracts() { for (const t of L.teams) if (t.i !== L.user) t.ro = t.ro.filter(p => { if (p.c.y > 0) return true; if (chance(p.o > 68 ? .84 : .5)) { p.c = { s: salFor(p.o, p.p), y: ri(2, 4) }; return true; } p.c = { s: salFor(p.o, p.p), y: ri(1, 3) }; L.fa.push(p); return false; }); }
/* ---- draft ---- */
const pickVal = n => Math.round(1000 * Math.exp(-.042 * (n - 1)) + 24);
const futVal = r => Math.round(pickVal(r * 32 - 16) * .8);
function startDraft() {
  me().ro = me().ro.filter(p => { if (p.c.y > 0) return true; p.c = { s: salFor(p.o, p.p), y: 2 }; L.fa.push(p); return false; }); aiContracts();
  const cls = []; for (let i = 0; i < 168; i++) { const pos = wpick(POS, [10, 11, 22, 9, 22, 18, 17, 23, 4]), q = 74.5 - 15.5 * Math.pow(i / 168, .62) + gauss() * 3; const age = ri(21, 23), p = mkPlayer(pos, clamp(q, 46, 83), age, clamp(q + 14 - i * .035 + gauss() * 7, q + 2, 99)); p.lv = 1; p.tr = chance(.2) ? [rollTrait(p)] : []; p.so = rnd(-.8, .8); p.sp = rnd(-.8, .8); p.sc = 0; p.dy = L.yr + 1; p.cmb = combine(p); cls.push(p); }
  const P = L.post, rk = L.teams.slice().sort((a, b) => stSort(b, a)).map(t => t.i).filter(i => i !== P.champ && i !== P.ru).concat([P.ru, P.champ]); const pk = L.picks.filter(p => p.y === L.yr); pk.sort((a, b) => a.r - b.r || rk.indexOf(a.o) - rk.indexOf(b.o)); pk.forEach((p, i) => p.n = i + 1);
  cls.forEach(p => p.bv = boardV(p) + gauss() * 1.6); cls.sort((a, b) => b.bv - a.bv); cls.forEach((p, i) => p.rk = i + 1); L.dr = { cls, pk, i: 0, log: [] }; L.scPts = 3 + L.fac.scout * 2; L.phase = 'draft';
}
const boardV = p => p.o * .5 + p.pot * .5 + ({ QB: 3, K: -19, TE: -1, RB: -.5 }[p.p] || 0);
function combine(p) { const s = p.r.spd !== undefined ? p.r.spd : p.p === 'QB' ? p.r.mob : p.p === 'OL' ? p.r.ath * .5 + 5 : 50; return { f: (5.22 - s * .0092 + gauss() * .03).toFixed(2), b: Math.round(8 + (p.r.pow || p.r.rst || p.r.rbk || p.r.tkl || 50) * .24 + gauss() * 2), v: Math.round(24 + (p.r.elu || p.r.ath || s) * .17 + gauss() * 1.5) }; }
// what the user sees for a prospect: a range that narrows with scouting
const scRange = p => { const w = p.sc ? 0 : Math.max(2, 10 - L.fac.scout * 1.1), f = (v, o) => { const c = v + o * w * .5; return [Math.round(clamp(c - w / 2, 30, 99)), Math.round(clamp(c + w / 2, 30, 99))]; }; return { o: f(p.o, p.so), p: f(p.pot, p.sp) }; };
function aiPick(ti) { const D = L.dr, t = team(ti), c = D.cls.slice(0, 14); let b = null, bv = -1; for (const p of c) { const d = byDepth(t, p.p), need = d.length < STOCK[p.p] && (p.p !== 'K' || D.pk[D.i].r > 2) ? 4 : 0, wk = p.p === 'K' ? 0 : d[SLOTS[p.p] - 1] ? clamp((74 - d[SLOTS[p.p] - 1].o) * .25, -4, 4) : 5, v = p.bv + need + wk + gauss() * 1.2 - (p.p === 'QB' && d[0] && d[0].o > 78 ? 9 : 0); if (v > bv) { bv = v; b = p; } } return b; }
function makePick(p) { const D = L.dr, k = D.pk[D.i]; D.cls.splice(D.cls.indexOf(p), 1); const n = k.n; p.c = { s: Math.round(Math.max(.7, 7.5 * Math.exp(-n * .03)) * 10) / 10, y: 4 }; p.dn = n; p.sc = 1; delete p.bv; team(k.w).ro.push(p); D.log.unshift({ n, w: k.w, p: p.n, ps: p.p, o: p.o, id: p.id }); D.i++; if (k.w === L.user) news(`Drafted ${p.p} ${p.n} with pick ${n}.`); return p; }
function endDraft() { const D = L.dr; for (const p of D.cls.slice(0, 26)) { delete p.bv; p.c = { s: salFor(p.o, p.p), y: 2 }; L.fa.push(p); } L.picks = L.picks.filter(p => p.y !== L.yr); L.dr = null; for (let i = 0; i < 14; i++) L.fa.push(faPlayer()); L.phase = 'fa'; }
function aiFill() {
  L.fa.sort((a, b) => b.o - a.o);
  for (const t of L.teams) { if (t.i === L.user) continue; for (const pos in STOCK) { let d = byDepth(t, pos); while (d.length < STOCK[pos]) { const f = L.fa.findIndex((p, i) => p.p === pos && chance(.6)); let p; if (f >= 0) p = L.fa.splice(f, 1)[0]; else p = mkPlayer(pos, 58, 24); p.c.y = Math.max(1, p.c.y); t.ro.push(p); d = byDepth(t, pos); } while (d.length > STOCK[pos] + 1) { const x = d.pop(); t.ro.splice(t.ro.indexOf(x), 1); if (x.o > 60) L.fa.push(x); } } }
  L.fa = L.fa.filter(p => p.a < 36).sort((a, b) => b.o - a.o).slice(0, 46);
}
function newSeason() { aiFill(); L.yr++; L.wk = 0; L.cap = Math.round(L.cap * 1.03); for (const t of L.teams) Object.assign(t, { w: 0, l: 0, t: 0, pf: 0, pa: 0, dw: 0, dl: 0, st: 0 }); addPicks(L.yr + 1); makeSchedule(); L.phase = 'reg'; L.post = null; L.pend = null; setGoal(); news(`The ${L.yr} season is here. Owner goal: ${L.goal.t.toLowerCase()}.`); }
const tradeVal = p => { const o = clamp((p.o - 54) / 42, 0, 1), po = clamp((p.pot - 60) / 38, 0, 1); return Math.round((1250 * Math.pow(o, 2.3) + 420 * Math.pow(po, 2) * clamp((29 - p.a) / 7, 0, 1)) * clamp(1.25 - Math.max(0, p.a - 26) * .1, .15, 1.1) * Math.min(1.5, POSV[p.p])); };
function shopPlayer(p) { const v = tradeVal(p) * rnd(.8, 1.06), y = L.phase === 'reg' || L.phase === 'post' || L.phase === 'review' || L.phase === 'resign' ? L.yr : L.yr + 1; let best = null; for (const k of L.picks) { if (k.w === L.user || k.y < y || k.n && L.dr && k.n <= L.dr.i) continue; const pv = pv2(k); if (pv <= v && (!best || pv > pv2(best))) best = k; } return best && { k: best, t: best.w }; }
const pv2 = k => k.n && k.y === L.yr ? pickVal(k.n) : futVal(k.r) * (1.25 - pct(team(k.o)) * .5);
const facCost = lv => [0, 5, 8, 12, 16, 21, 27, 34, 42, 50][lv] || 99;

/* ---- the Super Bowl superstar: one random opponent plays the final with every rating maxed ---- */
function pickBoss(i) { const lu = lineup(team(i)), g = shuffle(['QB', 'RB', 'WR', 'TE', 'DL', 'LB', 'DB']).map(k => lu[k].filter(p => p.id)).find(a => a.length); if (!g) return; const p = pick(g); L.boss = { y: L.yr, t: i, id: p.id }; news(`${p.n} has been unstoppable all week. Every rating looks maxed for the ${BOWL}.`); }
const bossOf = i => L && L.boss && L.boss.y === L.yr && L.boss.t === i && L.post && L.post.r === 3 ? team(i).ro.find(p => p.id === L.boss.id) : null;
function bossTeam(i) { const t = team(i), b = bossOf(i); if (!b) return t; const r = { ...b.r, spd: 99, elu: 99, pow: 99, hnd: 99, awr: 99 }; for (const k in r) r[k] = 99; const x = { ...b, r, o: 99, pot: 99, m: 100, cd: 100, inj: 0, f: 1, boss: 1, src: b, tr: Object.keys(TRAITS).filter(k => TRAITS[k][2].includes(b.p)) }; return { ...t, ro: t.ro.map(p => p === b ? x : p) }; }
const unboss = box => { for (const [p, o] of [...box]) if (p.src) { const q = box.get(p.src) || {}; for (const k in o) q[k] = (q[k] || 0) + o[k]; box.set(p.src, q); box.delete(p); } return box; };

/* ---- save slots ---- */
const Save = {
  cloud: null,
  slots() { return [0, 1, 2].map(i => store.get('meta' + i, null)); },
  write() { if (!L) return false; const m = { slot: L.slot, t: L.user, nm: TI(L.user).city + ' ' + TI(L.user).name, c1: TI(L.user).c1, c2: TI(L.user).c2, hc: TI(L.user).hc, yr: L.yr, wk: L.wk, ph: L.phase, w: me().w, l: me().l, tr: L.troph.filter(x => x.n === BOWL).length, coach: L.coach, at: Date.now() }; L.nid = NID; const ok = store.set('save' + L.slot, L); if (ok) store.set('meta' + L.slot, m); if (this.cloud) this.cloud.push(L.slot, m); return ok; },
  load(i) { const s = store.get('save' + i, null); if (!s) return false; L = s; L.slot = i; NID = s.nid || 1e6; if (!hurtOn()) clearHurt(); return true; },
  del(i) { store.del('save' + i); store.del('meta' + i); if (this.cloud) this.cloud.del(i); },
  exp() { return L ? 'TK1' + btoa(unescape(encodeURIComponent(JSON.stringify(L)))) : ''; },
  imp(s, slot) { const o = JSON.parse(decodeURIComponent(escape(atob(s.trim().replace(/^TK1/, ''))))); if (!o.teams || o.teams.length !== 32) throw 0; L = o; L.slot = slot; NID = o.nid || 1e6; this.write(); }
};
