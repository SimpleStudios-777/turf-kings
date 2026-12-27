'use strict';
/* ---------- tells each player's body what the play is doing: who to watch, what to reach for, how to react ---------- */
{
  const P0 = Match.prototype, st0 = P0.step, ct0 = P0.contest, in0 = P0.intercept, df0 = P0.deflect, hit0 = P0.hit, dn0 = P0.downed, gv0 = P0.give, tb0 = P0.throwBall;
  const snag = (m, e, b) => { e.ct = 0; const c = Math.cos(e.h), s = Math.sin(e.h); let x = b.x - e.x, z = b.z - e.z; const d = Math.hypot(x, z), k = d > .85 ? .85 / d : 1; x *= k; z *= k; if (x * c + z * s < .15) { x = c * .3 + x * .5; z = s * .3 + z * .5; } e.cr = [x, clamp(b.y, .9, 3.5), z]; };
  P0.contest = function (r, d, dd) { const b = { ...this.B }, P = this.P, was = P.carrier; if (dd < 1.7 && d) { r.jp = d.jp = 0; } const o = ct0.call(this, r, d, dd); if (P.carrier === r && was !== r) snag(this, r, b); return o; };
  P0.intercept = function (d) { const b = { ...this.B }, o = in0.call(this, d); snag(this, d, b); this.P.robbed = b.tgt; return o; };
  P0.deflect = function (d, t) { const b = this.B, g = b.tgt; if (d) { d.swat = 0; d.sw2 = .3; } this.P.brk = d; this.P.miss = g; return df0.call(this, d, t); };
  P0.hit = function (d, c, f) { d.wr = c.i; d.wb = f ? 0 : 1; c.wr = null; return hit0.call(this, d, c, f); };
  P0.give = function (r) { const q = this.P.passer || this.P.by('Q'); r.ho = 0; r.hq = q ? q.i : -1; return gv0.call(this, r); };
  P0.step = function (dt) {
    st0.call(this, dt); const P = this.P; if (!P) return; for (const e of this.ents) { if (e.ct !== undefined && (e.ct += dt) > .7) e.ct = undefined; if (e.ho !== undefined && (e.ho += dt) > .4) e.ho = undefined; if (e.sw2 > 0) e.sw2 -= dt; if (this.ph === 'dead' && e.dn && P.over) e.upT = (e.upT || 0) + dt; } if (this.ph === 'dead') P.et = (P.et || 0) + dt;
    if (P.mode === 'kick' && P.kick !== 'FG') P.kb = { x: this.B.x, y: this.B.y, z: this.B.z }; if (P.ret && P.kb && P.carrier && !P.rcu) { P.rcu = 1; snag(this, P.carrier, P.kb); }
  };
  const pos = (A, x, y, z, w) => { A[1] = x; A[2] = y; A[3] = z; A[4] = w; }, hnd = (A, k, x, y, z, w, p = -1, t = 0) => { A[6] = k; A[7] = x; A[8] = y; A[9] = z; A[10] = w; A[11] = p; A[12] = t; };
  /* everything the body needs to know, in the play's own coordinates: 0 pose, 1-4 eyes, 5 -, 6 hand job, 7-9 place, 10 strength, 11 partner, 12 time or side, 13 extra, 14 on their feet */
  P0.motion = function (e) {
    const P = this.P, b = this.B, A = e._mo || (e._mo = new Array(15).fill(0)); A[0] = 0; A[4] = 0; A[6] = 0; A[10] = 0; A[11] = -1; A[12] = 0; A[13] = 0; A[14] = e.dn && P && P.over && !e.hurtX ? Math.max(0, (e.upT || 0) - (e === P.tk ? .3 : .5)) : 0; if (!P || e.cel) return A; const live = this.ph === 'live', off = e.tm === P.off, ho = this.holderOf(), air = P.mode === 'air', C = this.ents;
    // eyes
    if (this.ph === 'pre') { if (!off) { const q = P.by('Q'); if (q) pos(A, q.x, 2.4, q.z, .55); } else if (e.key === 'Q') pos(A, P.los + 12, 2.2, Math.sin(this.preT * 1.6) * 15, .9); }
    else if (e.eng) pos(A, e.eng.x, 2.5, e.eng.z, .8); else if ((air || P.mode === 'kick' || P.mode === 'loose' || P.mode === 'loose0' && (P.et || 0) < .5)) pos(A, b.x, b.y, b.z, e === P.thrower ? .8 : 1);
    else if (ho && ho !== e) { if (!off || P.mode !== 'drop' || !e.rt || e.ri > 0 || e.sit) pos(A, ho.x, 2.2, ho.z, off ? .6 : .95); } else if (ho === e && P.mode === 'drop' && !P.play.run) { const t = this.aim && this.aim.tgt, r = t || P.recv && P.recv.length && P.recv[Math.floor(P.t / .55) % P.recv.length]; if (r) pos(A, r.x, 2, r.z, .95); }
    // hands
    const pop = e.ct !== undefined && e.ct < .62; if (e.dn) { if (e.wr != null && e.at < .75) hnd(A, 5, 0, 0, 0, 1 - sst(.45, .75, e.at), e.wr, e.wb); if (pop && e.ct < .5) hnd(A, 3, e.cr[0], e.cr[1], e.cr[2], 1, -1, e.ct); }
    else if (pop) { hnd(A, 3, e.cr[0], e.cr[1], e.cr[2], 1, -1, e.ct); if (e.ct < .2) pos(A, b.x, e.cr[1], b.z, 1); }
    else if (e.ho !== undefined && e.ho < .32) { hnd(A, 8, 0, 0, 0, 1 - sst(.2, .32, e.ho)); }
    else if (e.eng) { const d = off ? e.eng : e; hnd(A, 4, 0, 0, 0, 1, e.eng.i, off ? 0 : (e.i & 1) + 1); if (!off && d.shed > .72) A[13] = clamp((d.shed - .72) / .28, 0, 1); }
    else if (e.sw2 > 0) hnd(A, 2, b.x, Math.max(2.6, b.y), b.z, 1);
    else if (air && live && e.stun <= 0) {
      const tl = b.T - b.t, q = Math.hypot(e.x - b.x, e.z - b.z), n = Math.hypot(e.x - b.tx, e.z - b.tz); if (e.swat > 0) hnd(A, 2, b.x, Math.max(b.y, 2.9), b.z, 1); else if (e !== P.thrower && e.key[0] !== 'L' && (e.job !== 'rush') && tl < .5 && b.t > .08 && n < 3 && (e === b.tgt || e === P.ctrl || e.pick > 0 || n < 2)) {
        const k = clamp(1.5 - q * .5, 0, 1), dv = e.dv > 0; hnd(A, 1, lerp(b.tx, b.x, k), lerp(1.75, b.y, k), lerp(b.tz, b.z, k), e.pick > 0 || dv ? 1 : sst(.46, .2, tl)); if (!dv && tl < .24 && n < 1.7) { let near = 9; for (const d of C) if (d.tm !== e.tm && !d.dn) near = Math.min(near, Math.hypot(d.x - e.x, d.z - e.z)); if (near < 1.9 || b.y > 2.7) A[0] = 'leap'; }
      }
    } else if (P.mode === 'kick' && e.key === 'RET' && P.kT - b.t < .6) hnd(A, 1, b.x, b.y, b.z, sst(.6, .25, P.kT - b.t));
    else if (P.pitch) { const q = P.pitch, t = clamp(q.t / q.T, 0, 1); if (q.a === e) A[0] = 'toss2'; else if (q.b === e) hnd(A, 1, lerp(q.a.x, q.b.x, t), 1.2 + Math.sin(t * 3.14) * .6, lerp(q.a.z, q.b.z, t), sst(.2, .6, t)); }
    else if (P.mode === 'drop' && P.play.run && !P.gave && off && !P.play.toss) { const Q = P.by('Q'), r = P.by(P.play.rev ? 'A' : 'R'); if (Q && r && P.passer === Q) { const d = Math.hypot(Q.x - r.x, Q.z - r.z), w = sst(3.1, 1.7, d); if (e === Q && w > 0) hnd(A, 7, lerp(Q.x, r.x, .55), 1.5, lerp(Q.z, r.z, .55), w); if (e === r && w > 0) hnd(A, 8, 0, 0, 0, w); } }
    else if (off && P.mode === 'drop' && (e.job === 'pblock') && live && P.t > .1) A[0] = 'pset';
    if (live && e.stiff > 0 || live && e === P.carrier && !pop) { let nb = null, nd = 2.5; for (const d of C) if (d.tm !== e.tm && !d.dn && d.stun <= .5) { const q = Math.hypot(d.x - e.x, d.z - e.z); if (q < nd) { nd = q; nb = d; } } if (nb) { if (e.stiff > 0) hnd(A, 6, 0, 0, 0, sst(2.5, 1.7, nd), nb.i); else if (!(e.juke > 0 || e.spin > 0)) A[13] = sst(2.3, 1.2, nd) * .9; } }
    // how the play felt
    if (this.ph === 'dead' && !e.dn && P.et > .12) { const k = P.end, u = P.et - (e.i % 4) * .07; if (u > 0) { if (k === 'inc') { if (e === P.miss) A[0] = 'ohno'; else if (e === P.brk) A[0] = 'nono'; } else if (P.int && k !== 'td') { if (e.tm === P.int.tm) A[0] = e === P.int ? 'point' : e.i % 3 ? 'cheer' : 'fdown'; else if (e === P.thrower) A[0] = 'ohno'; } else if (P.sack && k === 'down') { if (e.tm !== P.off && e.i % 2) A[0] = 'cheer'; } else if (k === 'down' && P.carrier && P.carrier.tm === P.off && !P.kick && P.dx - P.los >= this.dist && off && e.key !== 'Q' && e.i % 3 === 0) A[0] = 'fdown'; } }
    return A;
  };
  P0.view = function (o, A, d) { const M = o.m || (o.m = new Array(15).fill(0)); for (let i = 0; i < 15; i++) M[i] = A[i]; if (d < 0) { M[1] = -M[1]; M[3] = -M[3]; M[7] = -M[7]; M[9] = -M[9]; } if (A[0]) o.an = A[0]; o.up = A[14]; };
  // the ball: in somebody's hands, just leaving them, or on its own
  P0.held = function (i, o, p, dv, dt) { World.rig.ballAt(i, o, p, dv); const L = this.lb || (this.lb = { i: -1, t: 0, x: 0, y: 0, z: 0 }), v = this.lp; if (L.i !== i) { L.i = i; L.t = v && Math.hypot(v.x - p.x, v.y - p.y, v.z - p.z) < 3 ? .13 : 0; if (v) { L.x = v.x; L.y = v.y; L.z = v.z; } } if (L.t > 0) { L.t -= dt; const k = sst(0, .13, L.t); p.x = lerp(p.x, L.x, k); p.y = lerp(p.y, L.y, k); p.z = lerp(p.z, L.z, k); } this.keep(p); };
  P0.keep = function (p) { const v = this.lp || (this.lp = { x: 0, y: 0, z: 0 }); v.x = p.x; v.y = p.y; v.z = p.z; };
  const W = new V3(); P0.loose = function (V, p) { if (this.lb) this.lb.i = -1; for (let i = 0; i < 22; i++) { const o = V[i]; if (o && o.an === 'throw' && o.at < .085) { World.rig.hand(i, 0, W); p.lerp(W, 1 - o.at / .085); break; } } this.keep(p); };
}
