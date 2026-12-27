'use strict';
/* ---------- real plays: named concepts, read option, tush push, Philly Special, double pass, laterals, new defenses ---------- */
Object.assign(ROUTES, {
  shallow: { p: [[1.4, -2], [3, -32]] }, snag: { p: [[3.5, -1], [5.6, -5]], sit: 1 }, banana: { p: [[4, 1], [6, 6], [9.5, 15]] }, deepx: { p: [[8, 0], [17, -9], [23, -34]] }, sail: { p: [[9, 0], [16.5, 13]] }, backsh: { p: [[8, 1], [13.5, 3], [11.6, 4.4]], sit: 1 },
  trail: { p: [[2, -5], [7, -8], [10, -12], [12, -30]] }, scis: { p: [[13, 0], [36, 12]] }, late: { p: [[3, 1], [5, 1.5], [45, 0]] }, tunnel: { p: [[2.5, 0], [-1.2, -6], [-.6, -8.5]], sit: 1, delay: .3 }, leak: { p: [[-.5, 1.2], [1, 7], [22, 14]], delay: .8 }
});
Object.assign(FORMS, {
  tush: { Q: [-1.4, 0], R: [-3.2, -.8], A: [-1.4, -8], B: [-1.4, 8], C: [-1.2, -5.8], T: [-3.2, .8] }, jet: { Q: [-5.5, 0], R: [-5.5, -2.2], A: [-4.6, -6], B: [-.7, 21], C: [-1.4, 12], T: [-1.2, 5.8] },
  wild: { Q: [-5.2, -1.7], R: [-5.2, .8], A: [-.7, -20], B: [-.7, 20], C: [-1.4, -9], T: [-1.2, 5.8] }, phil: { Q: [-5.5, 0], R: [-5.5, -1.7], A: [-1.6, -8.6], B: [-.7, -21], C: [-1.4, -13], T: [-1.2, 5.8] }
});
{
  const add = (after, ...ps) => PLAYS.splice(PLAYS.findIndex(p => p.id === after) + 1, 0, ...ps);
  add('draw',
    { id: 'zread', cat: 'Run', n: 'Zone read', f: 'gun', run: 1, zr: 1, lane: -2.5, d: 'Watch the ringed end. If he crashes, press Space to keep it', y: 6 },
    { id: 'tush', cat: 'Run', n: 'Tush push', f: 'tush', run: 1, snk: 1, lane: 0, d: 'Everybody shoves. One yard, almost every time', y: 1 },
    { id: 'jet', cat: 'Run', n: 'Jet sweep', f: 'jet', run: 1, rev: 1, jet: 1, lane: 13, d: 'Receiver takes it at full speed', y: 6 },
    { id: 'trap', cat: 'Run', n: 'Trap', f: 'iform', run: 1, lane: 1.6, d: 'Let one through, then wall him off', y: 5 },
    { id: 'wild', cat: 'Run', n: 'Wildcat', f: 'wild', run: 1, wc: 1, lane: 3.2, d: 'Snap it straight to the back', y: 5 });
  add('outs',
    { id: 'shal', cat: 'Short', n: 'Shallow cross', f: 'gun', r: ['shallow', 'post', 'dig', 'curl', 'swing'], d: 'Fast man underneath, big window behind', y: 7 },
    { id: 'snag', cat: 'Short', n: 'Snag', f: 'bunch', r: ['slant', 'corner', 'snag', 'flat', 'block'], d: 'Corner, flat and a soft spot in between', y: 7 },
    { id: 'spid', cat: 'Short', n: 'Spider 2 Y banana', f: 'iform', pa: 1, roll: 6, r: ['post', 'go', 'drag', 'banana', 'flat'], d: 'The famous one. Tight end bends to the pylon', y: 9 });
  add('ycro',
    { id: 'sail', cat: 'Medium', n: 'Sail', f: 'trips', r: ['dig', 'go', 'sail', 'flat', 'block'], d: 'Clear the corner out, sail in behind him', y: 16 },
    { id: 'driv', cat: 'Medium', n: 'Drive', f: 'bunch', r: ['post', 'dig', 'shallow', 'dig', 'flat'], d: 'Shallow and dig from the same side', y: 13 });
  add('whel',
    { id: 'scis', cat: 'Deep', n: 'Scissors', f: 'trips', r: ['dig', 'post', 'scis', 'flat', 'block'], d: 'Post and corner cross. Somebody gets lost', y: 27 },
    { id: 'bshl', cat: 'Deep', n: 'Back shoulder', f: 'spread', r: ['backsh', 'backsh', 'seam', 'stick', 'block'], d: 'Throw it where only your guy can turn', y: 13 });
  add('pagl',
    { id: 'yank', cat: 'Play action', n: 'Yankee', f: 'iform', pa: 1, r: ['post', 'deepx', 'block', 'flat', 'block'], d: 'Two deep crossers, seven blockers', y: 28 },
    { id: 'leak', cat: 'Play action', n: 'Leak', f: 'iform', pa: 1, roll: -7, r: ['cross', 'post', 'drag', 'leak', 'block'], d: 'Tight end hides, then sneaks away', y: 22 },
    { id: 'rpo', cat: 'Play action', n: 'RPO glance', f: 'gun', pa: 1, r: ['slant', 'slant', 'bubble', 'seam', 'block'], d: 'Freeze a linebacker, hit the slant behind him', y: 8 });
  add('wrsc', { id: 'tunl', cat: 'Screen', n: 'Tunnel screen', f: 'gun', scr: 'A', r: ['tunnel', 'go', 'stalk', 'go', 'block'], d: 'Receiver comes back inside the wall', y: 7 });
  add('hbp',
    { id: 'phil', cat: 'Trick', n: 'Philly Special', f: 'phil', phl: 1, r: ['block', 'post', 'cross', 'block', 'block'], d: 'Direct snap, reverse, and throw it to the quarterback', y: 14 },
    { id: 'dblp', cat: 'Trick', n: 'Double pass', f: 'trips', dbl: 1, r: ['post', 'late', 'block', 'seam', 'block'], d: 'Backward to the receiver, who goes deep', y: 26 },
    { id: 'hook', cat: 'Trick', n: 'Hook and ladder', f: 'gun', r: ['go', 'go', 'curl', 'flat', 'trail'], d: 'Hit the curl, then press G to pitch it back', y: 18 },
    { id: 'stat', cat: 'Trick', n: 'Statue of Liberty', f: 'gun', run: 1, sol: 1, slow: .7, lane: -9, d: 'Fake the throw, hand it off behind your back', y: 9 });
  DPLAYS.push(
    { id: 'quar', n: 'Quarters', look: 'Four across the back', cov: 'c4', q4: 1, blitz: 0, d: 'Four deep, quick to help on runs' },
    { id: 'dbla', n: 'Double A gap', look: 'Two linebackers over the ball', cov: 'man', aa: 1, blitz: 2, d: 'Straight up the middle, fast' },
    { id: 'cat', n: 'Corner blitz', look: 'Corner cheating in', cov: 'c3', cat: 1, blitz: 0, d: 'He comes from where nobody looks' },
    { id: 'spy', n: 'QB spy', look: 'One linebacker staring at the QB', cov: 'man', spy: 1, blitz: 0, d: 'Somebody shadows a running quarterback' });
}
KEYMAP.KeyG = 'pitch';
{
  const M = Match.prototype, wrap = (k, f) => { const o = M[k]; M[k] = function (...a) { return f.call(this, o, ...a); }; }, CD = ['quar', 'dbla', 'cat', 'spy'], ALIAS = { quar: 'c2', dbla: 'blz', cat: 'zblz', spy: 'man' };
  wrap('suggest', function (o) { const d = this.dp; if (d && ALIAS[d.id]) this.dp = { ...d, id: ALIAS[d.id] }; const s = o.call(this); this.dp = d; if (this.down !== 4 || this.dist <= 1.5) { if (this.dist <= 1.5 || this.spot > 98) { s.splice(1, 0, PLAYS.find(p => p.id === 'tush')); } else if (this.down < 4 && chance(.4)) s.push(pick(PLAYS.filter(p => ['zread', 'spid', 'sail', 'rpo', 'yank', 'shal', 'jet'].includes(p.id)))); } return [...new Set(s)].slice(0, 6); });
  wrap('cpuDef', function (o) { if (!this.two && chance(.2)) { const mob = this.T[this.poss].lu.QB[0], long = this.dist >= 8, w = CD.map(k => ({ quar: long ? 2 : .7, dbla: this.down === 3 ? 1.6 : .5, cat: 1, spy: mob && att(mob, 'mob') > 80 ? 2 : .3 })[k]); const id = wpick(CD, w); return DPLAYS.find(p => p.id === id); } return o.call(this); });
  wrap('cpuOff', function (o) { if (!this.demo && this.dist <= 1 && this.down >= 3 && this.spot > 45 && chance(.55) && !(this.q >= 4 && this.clock < 8)) return PLAYS.find(p => p.id === 'tush'); let p = o.call(this); for (let i = 0; i < 4 && p.id === 'tush' && this.dist > 2; i++) p = o.call(this); return p; });
  wrap('lineup', function (o, play, dp) {
    const r = o.call(this, play, dp), P = this.P; if (!P || !P.by) return r; const by = P.by, pl = P.play, D = P.dp, los = P.los, put = (k, f, l) => { const e = by(k); if (!e) return; const dx = los + f - e.tx0, dz = clamp(l, -SIDE + 1.6, SIDE - 1.6) - e.tz0; e.tx0 += dx; e.tz0 += dz; e.x += dx; e.z += dz; e.hx = e.tx0; e.hz = e.tz0; }, zn = (k, f, l, w) => { const q = by(k); q.job = 'zone'; q.zx = f; q.zz = l; q.zr = w; };
    if (D.aa) { put('M', 1.7, -.8); put('W', 1.7, .8); } if (D.cat) { const s = by('CA').tz0 < 0 ? -1 : 1; put('CA', 2.4, s * 10.5); by('CA').job = 'rush'; zn('SS', 18, s * 15, 13); zn('W', 7, s * 10, 9); } if (D.q4) { zn('CA', 15, -17, 12); zn('CB', 15, 17, 12); zn('FS', 15, -6, 12); zn('SS', 15, 6, 12); zn('W', 7, -11, 10); zn('M', 9, 0, 10); zn('S', 7, 11, 10); } if (D.spy) { zn('W', 4.5, 0, 0); by('W').spy = 1; }
    if (pl.zr) { const e = P.rd = by('D3'); P.crash = chance(.52); const b = this.ents.find(q => q.tm === P.off && q.bt === e); if (b) b.bt = by('M'); if (P.off !== this.u) P.keep = P.crash ? chance(.55) : chance(.08); }
    if (pl.phl) { const q = by('Q'); q.job = 'route'; q.rn = 'flat'; q.rt = [[los - 3, 6], [los + 1.5, 13], [los + 14, 15]]; q.ri = 0; q.dl = 0; by('A').job = 'phA'; by('R').job = 'phR'; P.recv.push(q); P.order.push(q); q.num = P.order.length; }
    if (pl.sol) for (const d of this.ents) if (d.tm !== P.off && d.job !== 'rush') d.react += .7; if (pl.jet) for (const d of this.ents) if (d.tm !== P.off) d.react += .2;
    if (pl.dbl) by('C').job = 'dbC'; if ((pl.phl || pl.dbl) && P.off === this.u && !this.demo) this.showRoutes(true);
    if (D.aa || D.cat || pl.zr || pl.phl) { const z = P.zrB; void z; } return r;
  });
  wrap('offDrop', function (o, e, dt) {
    const P = this.P, pl = P.play, los = P.los;
    if (pl.phl && !P.phd) { if (e.key === 'R') return this.go(e, los - 6.2, -3.6, .55); if (e.key === 'A') return this.go(e, los - 6.6, 5, 1); if (e.key === 'Q') { if (P.t < .55) { this.go(e, e.x, e.z + .1, .1); return; } const [x, z] = e.rt[Math.min(e.ri, 2)]; if (hyp(x - e.x, z - e.z) < 1 && e.ri < 2) e.ri++; return this.go(e, x, z, .8); } }
    if (pl.phl && e.key === 'Q') { const [x, z] = e.rt[Math.min(e.ri, 2)]; if (hyp(x - e.x, z - e.z) < 1) { if (e.ri < 2) e.ri++; else return this.scram(e); } return this.go(e, x, z, .92); }
    if (pl.dbl && e.key === 'C' && e !== P.passer) return this.go(e, los - 4.6, Math.sign(e.hz) * Math.min(Math.abs(e.hz), 14), .8);
    if (pl.wc && e.key === 'Q' && !P.gave) return this.go(e, los - 5.5, -6, .5);
    o.call(this, e, dt); if (pl.sol && e.key === 'Q' && !P.gave && P.t > .3) { e.an = 'wind'; e.lock = .05; e.face = 0; }
  });
  wrap('control', function (o) {
    const P = this.P, I = Input, live = this.ph === 'live' && P && !this.demo;
    if (live && P.play && P.play.zr && !P.gave && P.off === this.u && (I.hit.has('a') || I.p.hit) && P.t > .06) { P.keep = 1; I.hit.delete('a'); I.p.hit = false; }
    if (live && P.carrier && P.carrier === P.ctrl && P.mode === 'run' && (I.hit.has('pitch') || I.hit.has('switch'))) { this.lateral(); I.hit.delete('switch'); }
    return o.call(this);
  });
  wrap('defRead', function (o, e, dt) {
    const P = this.P; if (P.play.zr && e === P.rd && !P.gave) { const r = P.by('R'); return P.crash ? this.go(e, r.x + 1.2, r.z - .6, .95) : this.go(e, P.los + .2, 5.4, .5); }
    if (P.play.zr && e === P.rd && P.gave && P.kept && P.crash && P.t < P.gaveT + .75) return this.go(e, P.by('R').x, P.by('R').z, .8);
    if (e.spy && !P.gave) { const q = P.passer || P.by('Q'); return q.x > P.los - 1.5 || q.key !== 'Q' ? this.go(e, q.x + 1.5, q.z, 1.05) : this.go(e, P.los + 4.5, q.z, .7); } return o.call(this, e, dt);
  });
  wrap('sequence', function (o, dt) {
    const P = this.P, pl = P.play, Q = P.passer; if (P.mode !== 'drop') return o.call(this, dt); const uo = P.off === this.u && !this.demo;
    if (pl.snk && !P.gave) { if (P.t > .17) { this.give(P.by('Q')); const n = k => { const a = this.ents.filter(e => e.key[0] === k); return avg(a.map(e => att(e.p, k === 'L' ? 'rbk' : 'rst'))); }; P.psh = P.t + 1.25; P.pv = clamp(2.75 + (n('L') - n('D')) / 24 + gauss() * .55, 1.1, 3.9); this.snd('crush'); if (uo) this.ui.pop('PUSH!', 'hot'); World.shake = Math.max(World.shake, .4); } return; }
    if (pl.wc && !P.gave) { if (P.t > .2) this.give(P.by('R')); return; }
    if (pl.zr && !P.gave) {
      const r = P.by('R'); if (uo && !P.sl && P.t > .1) { P.sl = 1; this.slowmo(.42, .5); } if (hyp(r.x - Q.x, r.z - Q.z) < 1.35 && P.t > .3 || P.t > 3) { if (P.keep) { P.kept = 1; P.play = { ...pl, lane: 8.5 }; this.give(Q); if (uo) this.ui.pop(P.crash ? 'GREAT READ!' : 'KEEP!', P.crash ? 'gold' : 'soft'); for (const d of this.ents) if (d.tm !== P.off && !d.eng) d.react2 = P.t + (P.crash ? rnd(.25, .7) : rnd(.05, .3)); } else { this.give(r); if (uo && !P.crash) this.ui.pop('GOOD READ', 'soft'); } } return;
    }
    if (pl.phl && !P.phd) {
      const R = P.by('R'), A = P.by('A'); if (P.t > .05 && !P.ph1) { P.ph1 = 1; P.passer = R; P.holder = R; for (const d of this.ents) if (d.tm !== P.off && d.job !== 'rush' && chance(.8)) d.bite = rnd(.5, 1.1); }
      if (!P.pitch && !P.ph2 && (hyp(A.x - R.x, A.z - R.z) < 1.7 || P.t > 1.6)) { P.ph2 = 1; P.holder = null; P.pitch = { a: R, b: A, t: 0, T: .22, hb: 1 }; this.snd('throw'); if (uo) this.ui.pop('REVERSE!', 'soft'); } if (P.pitch) { P.pitch.t += dt; if (P.pitch.t >= P.pitch.T) { P.pitch = null; P.phd = 1; P.passer = A; A.job = 'back'; if (uo) P.ctrl = A; P.canThrow = 1; R.job = 'pblock'; } } return;
    }
    if (pl.dbl && !P.tossed && P.t > .5) { P.tossed = 1; P.pitch = { a: Q, b: P.by('C'), t: 0, T: .62, hb: 1 }; this.snd('throw'); if (uo) this.ui.pop('BACKWARD PASS', 'soft'); for (const d of this.ents) if (d.tm !== P.off && d.job !== 'rush' && chance(.72)) d.bite = rnd(.55, 1.05); }
    if (pl.dbl && P.passer === P.by('Q') && !P.pitch && P.off !== this.u) return; return o.call(this, dt);
  });
  for (const k of ['throwBall', 'keyThrow']) wrap(k, function (o, ...a) { const P = this.P; if (P.play && (P.play.phl && !P.phd || P.play.dbl && P.passer === P.by('Q'))) return; return o.apply(this, a); });
  // passers who are not quarterbacks hold the same rollout spot on either side
  wrap('step', function (o, dt) {
    const P = this.P; if (P && P.pitch && P.pitch.lat && (P.pitch.t += dt) >= P.pitch.T) { const q = P.pitch; P.pitch = null; if (this.ph === 'live') this.latDone(q); }
    o.call(this, dt); if (!P || this.ph !== 'live') return;
    if (P.psh > P.t && P.carrier && P.carrier.key === 'Q') { const q = P.carrier, k = P.pv; q.vx = k; q.vz *= .5; q.imm = .06; for (const [n, z] of [['R', -.55], ['T', .55]]) { const e = P.by(n); if (e.dn) continue; e.vx = (q.x - 1.05 - e.x) * 8; e.vz = (q.z + z - e.z) * 8; e.h = 0; e.face = 0; e.an = 'block'; e.lock = .05; e.eng = null; } for (const e of this.ents) if (e.key[0] === 'L') { e.vx = Math.max(e.vx, k * .8); } if (chance(.2)) World.turf(q.x * P.dir, q.z * P.dir, 3, .7); }
    // the other team gets desperate too
    if (P.carrier && P.carrier.tm !== this.u && this.u >= 0 && P.mode === 'run' && !P.pitch && this.q >= 4 && this.clock <= 0 && this.T[P.carrier.tm].score < this.T[this.u].score && this.T[P.carrier.tm].score + 8 >= this.T[this.u].score && this.nearTo(P.carrier, this.u, 1.9) && (P.lats || 0) < 5 && chance(.16)) this.lateral();
  });
  M.latTo = function () { // the best teammate who is level or behind
    const P = this.P, c = P && P.carrier; if (!c || P.mode !== 'run' || P.pitch || c.dn || c.dv > 0 || P.over || P.t < (P.latT || 0) || P.psh > P.t) return null; const g = this.goal(c); let b = null, bv = 99; for (const e of this.ents) { if (e.tm !== c.tm || e === c || e.dn || e.stun > 0 || e.key[0] === 'L' || (e.x - c.x) * g > .3) continue; const d = hyp(e.x - c.x, e.z - c.z); if (d < 1 || d > 13) continue; let o = 6; for (const q of this.ents) if (q.tm !== c.tm && !q.dn) o = Math.min(o, hyp(q.x - e.x, q.z - e.z)); const v = d * .6 - o * 1.4 - (this.iz && Math.sign(e.z - c.z) === Math.sign(this.iz) ? 4 : 0); if (v < bv) { bv = v; b = e; } } return b;
  };
  M.lateral = function () {
    const P = this.P, c = P.carrier, b = this.latTo(); if (!b) { if (c === P.ctrl) { this.ui.pop('NOBODY BEHIND YOU', 'cold'); this.snd('bad'); } return false; } const d = hyp(b.x - c.x, b.z - c.z); P.lats = (P.lats || 0) + 1; P.latT = P.t + .5; P.pitch = { a: c, b, t: 0, T: .16 + d / 24, lat: 1 }; this.unlock(b); b.eng = null; b.imm = P.pitch.T + .22; b.st = Math.max(b.st, 60); b.job = 'x'; b.mvN = 0; b.brk = 0; c.job = 'rblock'; P.carrier = b; if (c.tm === this.u) P.ctrl = b; this.snd('throw'); if (c.tm === this.u) { this.ui.pop('PITCH!', 'gold'); this.hype(6); } this.excite(.35); for (const e of this.ents) if (e.tm !== c.tm && !e.eng) e.react2 = P.t + rnd(.15, .45); return true;
  };
  M.latDone = function (q) {
    const P = this.P, b = q.b; let near = 9; for (const e of this.ents) if (e.tm !== b.tm && !e.dn) near = Math.min(near, hyp(e.x - b.x, e.z - b.z)); const p = .035 + (near < 1.6 ? .09 : 0) + Math.max(0, 75 - att(b.p, 'hnd')) / 420 + (this.wet ? .05 : 0) + (P.lats > 2 ? .05 : 0); if (P.over || P.two || !chance(p)) return;
    P.fumT = b.tm; P.fumX = b.x; P.carrier = null; P.mode = 'loose'; P.lt = 0; this.st(b, 'fl'); const B = this.B; Object.assign(B, { x: b.x, z: b.z, y: 1.2, vx: rnd(-2, 3), vz: rnd(-3, 3), vy: 4 }); for (const e of this.ents) { e.eng = null; e.sr = 0; } this.slowmo(.4, .5); this.ui.pop('DROPPED THE PITCH!', b.tm === this.u ? 'bad' : 'gold'); this.snd('ooh');
  };
  // the ringed defender to read, and the pitch prompt
  wrap('draw', function (o, ...a) { o.apply(this, a); const P = this.P, d = P && P.dir; if (P && P.rd && !this.demo && P.off === this.u && (this.ph === 'pre' || this.ph === 'live' && !P.gave)) { World.land.visible = World.land2.visible = true; World.land.position.set(P.rd.x * d, .06, P.rd.z * d); World.land2.position.copy(World.land.position); } });
  const h = UI.hints; UI.hints = function (m) { h.call(this, m); const P = m.P; if (!P || !OPT.tips || isTouch()) return; let x = ''; if (P.play && P.play.zr && P.off === m.u && (m.ph === 'pre' || m.ph === 'live' && !P.gave)) x = '<span>Watch the ringed defender</span><span><k>Space</k>keep it if he crashes in</span>'; else if (m.ph === 'live' && P.carrier && P.carrier === P.ctrl && P.mode === 'run' && m.latTo()) x = (this.lh || '') + `<span><k>${Input.dev === 'pad' ? 'LB' : 'G'}</k>pitch</span>`; if (x && this.lx !== x) { $('#hint').innerHTML = this.lx = x; } else if (!x && this.lx) { this.lx = ''; $('#hint').innerHTML = this.lh; } };
}
