'use strict';
/* ---------- injuries: only on All-Pro and Legend. A hurt player leaves the game and can miss a few more ---------- */
const HURTS = [[0, .22, ['Got the wind knocked out', 'Leg cramps', 'Jammed finger', 'Rolled ankle']], [1, .3, ['Bruised ribs', 'Tweaked ankle', 'Sore shoulder', 'Bruised thigh']], [2, .25, ['Sprained ankle', 'Pulled hamstring', 'Sprained wrist', 'Sore knee']], [3, .13, ['Sprained knee', 'Strained calf', 'Sprained shoulder']], [4, .07, ['High ankle sprain', 'Strained hip', 'Hurt elbow']], [6, .03, ['Broken finger', 'Broken toe', 'Torn calf muscle']]];
const HURTR = [0, 0, .35, .5]; // chance per game that a team loses a player, by difficulty
const lgDiff = () => clamp(L.diff ?? OPT.diff, 0, 3), hurtOn = () => !!L && lgDiff() >= 2, benched = p => p.inj > 0 && !p.ph, gms = n => `${n} game${n === 1 ? '' : 's'}`;
const rehabK = () => 1 - (L.fac.rehab - 1) * .07; // each rehab level makes injuries rarer, and sometimes shorter
const rollHurt = mine => { const h = wpick(HURTS, HURTS.map(x => x[1])); let g = h[0]; if (mine && g > 1 && chance((L.fac.rehab - 1) * .09)) g--; return { g, b: pick(h[2]) }; };
const healUp = p => { p.inj = 0; delete p.ib; delete p.ph; delete p.tx; };
const hurtW = p => (p.hid ? 0 : 1) * (p.p === 'QB' ? .55 : p.p === 'K' ? 0 : 1) * (has(p, 'iron') ? .3 : 1) * (1 + Math.max(0, 60 - p.cd) / 30); // tired players get hurt more
const setHurt = (p, h, mine) => { if (!h.g) return; p.inj = h.g; p.ib = h.b; delete p.ph; delete p.tx; if (mine) news(`${p.n} (${h.b.toLowerCase()}) will miss ${gms(h.g)}.`); };
function clearHurt() { for (const t of L.teams) for (const p of t.ro) if (p.inj || p.ph) healUp(p); } // Rookie and Pro have no injuries
function wear(t, mine, played) { // after every game: condition, healing, and new injuries for games that were not played by hand
  const on = hurtOn(), rh = mine ? L.fac.rehab : 3, lu = Object.values(lineup(t)).flat().filter(p => p.id);
  for (const p of t.ro) {
    if (p.inj > 0) { if (!on) healUp(p); else if (p.ph) { delete p.ph; if (chance(.3)) { p.inj++; if (mine) news(`${p.n} made the ${(p.ib || 'injury').toLowerCase()} worse. Out ${gms(p.inj)}.`); } } else { delete p.tx; if (!--p.inj) { healUp(p); p.cd = 80; if (mine) news(`${p.n} is healthy again.`); } continue; } }
    p.cd = clamp(p.cd + 9 + rh * 2.2, 0, 100);
  }
  for (const p of lu) p.cd = clamp(p.cd - rnd(9, 20) * (has(p, 'iron') ? .5 : 1), 15, 100);
  if (on && !played && chance(HURTR[lgDiff()] * (mine ? rehabK() : .8))) { const f = lu.filter(p => !p.inj && !p.boss); if (f.length) setHurt(wpick(f, f.map(hurtW)), rollHurt(mine), mine); }
}
const restWeek = t => { for (const p of t.ro) if (p.inj > 0) { delete p.ph; delete p.tx; if (!--p.inj) { healUp(p); p.cd = 90; if (t.i === L.user) news(`${p.n} is healthy again.`); } } }; // a playoff bye

/* ---- during a match ---- */
Object.assign(Match.prototype, {
  initHurt() { const o = this.o, d = o.diff ?? OPT.diff; this.hurt = []; if (this.demo || o.mo || this.kind || d < 2) return; this.T.forEach((t, i) => { const r = HURTR[d] * (o.league && i === this.u ? rehabK() : 1); t.ha = [r, r * .22].filter(x => chance(x)).map(() => rnd(.05, .97)).sort((a, b) => a - b); t.gone = new Set(); }); },
  hurtCheck() { // between plays: has somebody been shaken up on the last tackle?
    const l = this.lastHit; this.lastHit = null; if (!l || this.two) return false; const pg = this.q > 4 ? 1 : (this.q - this.clock / this.ql) / 4;
    for (const t of [0, 1]) {
      const T = this.T[t]; if (!T.ha || !T.ha.length || pg < T.ha[0]) continue; const st = Object.values(T.lu).flat(), es = l.es.filter(e => e.tm === t && e.p.id && !e.p.boss && st.includes(e.p)); if (!es.length) continue; T.ha.shift();
      const e = wpick(es, es.map(e => hurtW(e.p) * (e === l.c ? 7 : e === l.d ? 3 : 1))); if (hurtW(e.p) > 0) { this.goDown(t, e.p); return true; }
    } return false;
  },
  goDown(t, p) {
    const T = this.T[t], mine = t === this.u, lg = !!(this.o.league || this.o.sty), h = { t, p, ...rollHurt(!!this.o.league && mine) }, st = Object.values(T.lu).flat(), sub = byDepth(this.o.team[t], p.p).find(q => !benched(q) && !T.gone.has(q) && !st.includes(q) && q !== p) || filler(p.p), a = T.lu[p.p]; T.gone.add(p); a[a.indexOf(p)] = sub; if (p.p !== 'QB') a.sort((x, y) => y.o - x.o); T.U = units(T.lu); this.hurt.push(h);
    this.run = false; this.ph = 'wait'; this.snd('whistle'); if (mine || T.home) this.snd('ooh'); this.say(`${shortN(p)} is hurt. ${sub.id ? shortN(sub) : 'A reserve'} comes in`); const out = lg && h.g ? `Out ${gms(h.g)}` : 'Out for the rest of this game', go = () => { this.ph = 'wait'; this.next(); };
    if (mine) this.after(.5, () => this.ui.injury(this, h, sub, out, go)); else { this.ui.banner(`${shortN(p)} is hurt`, `${T.info.name} ${POSN[p.p].toLowerCase()}. ${out}`, 2.3, T.info); this.after(2.4, go); }
  }
});
