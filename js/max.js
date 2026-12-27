'use strict';
/* ---------- Big Boy Max: 1,000 pounds, and one ten-second roll a game that flattens everybody ---------- */
const ROLL_T = 10, ROLL_R = 1.18;
PXI.roll = '...111111...|.1111111111.|.1122112211.|111222222111|11.......311|1122222222.1|112222222211|11.......311|111222222111|.1122112211.|.1111111111.|...111111...';
{
  const M = Match.prototype, wrap = (k, f) => { const o = M[k]; M[k] = function (...a) { return f.call(this, o, ...a); }; };
  // the roller on the field for a team, and whether the move is still there
  M.maxOf = function (t) { return this.P && !this.P.kick && this.ents.find(e => e.tm === t && e.p.big) || null; };
  M.canRoll = function (t = this.u) { const e = this.ph === 'live' && !this.demo && !this.kind && this.maxOf(t); return !!(e && this.P.off === t && !this.P.over && !e.dn && !(this.rolled && this.rolled[e.p.id])) && e; };
  M.startRoll = function (t = this.u) {
    const e = this.canRoll(t); if (!e) return false; (this.rolled = this.rolled || {})[e.p.id] = 1; this.rl = { p: e.p, t: ROLL_T, n: 0, tm: t }; if (e.eng) this.unlock(e.eng.eng === e ? e : e.eng); e.eng = null; e.stun = e.dv = e.spin = e.juke = e.stiff = 0;
    Snd.play('charge'); Snd.play('bigcheer'); this.slowmo(.3, .55); this.excite(1); World.shake = .9; this.ui.banner('Big Boy Max!', t === this.u ? 'Ten seconds. Roll them flat.' : 'Get out of the way!', 1.5, this.T[t].info); World.ring(e.x * this.P.dir, e.z * this.P.dir, '#ff7a1a', 2.4); return true;
  };
  wrap('ent', function (o, ...a) { const e = o.apply(this, a); if (e.p.big) { e.top *= .96; e.hv = 1; } return e; });
  wrap('control', function (o) {
    if (this.ph === 'live' && this.P && !this.demo && (Input.hit.has('roll') || Input.hit.has('aud'))) this.startRoll(); return o.call(this);
  });
  wrap('step', function (o, dt) {
    const R = this.rl, P = this.P, live = this.ph === 'live'; let e = null;
    if (!R && live && P && !this.demo && this.u >= 0 && P.off !== this.u) { const m = this.canRoll(P.off); if (m && m === P.carrier && this.q >= 2 && this.nearTo(m, this.u, 3)) this.startRoll(P.off); } // yes, a traded Max will use it on you
    if (R && P) {
      e = this.ents.find(x => x.p === R.p); if (e && live && !P.over && R.t > 0) {
        R.t -= dt; e.dn = 0; e.eng = null; e.stun = 0; e.dv = 0; e.imm = .3; e.mcd = .3; e.cd = 0; e.st = 100; e.brk = 0; e.t0 = e.t0 || e.top; e.top = 11.4;
        if (Math.abs(e.z) > SIDE - 1.3) { e.z = Math.sign(e.z) * (SIDE - 1.3); e.vz = -e.vz * .75; this.snd('boing'); World.shake = Math.max(World.shake, .4); }
        for (const d of this.ents) {
          if (d === e || d.sq > 0 && d.stun > 0) continue; const q = hyp(d.x - e.x, d.z - e.z); if (q > 2.15) continue;
          if (d.tm === e.tm) { const k = 1.8 / Math.max(.3, q); d.vx += (d.x - e.x) * k * 3; d.vz += (d.z - e.z) * k * 3; continue; }
          if (d.eng) this.unlock(d.eng.eng === d ? d.eng : d); d.eng = null; d.sq = 1; d.gu = 1; d.stun = 3.1; d.an = 'back'; d.at = 0; d.dv = 0; d.lock = 0; d.vx = e.vx * .22; d.vz = e.vz * .22; d.sr = 0; R.n++; this.snd('crush'); World.shake = Math.max(World.shake, .8); World.turf(d.x * P.dir, d.z * P.dir, 18, 1.4); World.ring(d.x * P.dir, d.z * P.dir, '#ffd23e', 1.5); if (R.n % 3 === 1) this.slowmo(.4, .16); this.excite(.2);
          this.ui.pop(R.n === 1 ? 'FLATTENED!' : R.n < 4 ? pick(['PANCAKE!', 'SQUISH!', 'SPLAT!']) + ' x' + R.n : `${R.n} FLAT!`, 'hot');
        }
        if (R.t <= 0) { e.top = e.t0; e.mcd = 0; e.imm = .5; this.ui.pop('ROLL OVER', 'cold'); this.snd('boing'); }
      } else if (e && (!live || R.t <= 0) && e.t0) { e.top = e.t0; e.t0 = 0; e.lock = 0; }
    }
    for (const d of this.ents) if (d.sq > 0 && d.stun < .5) d.sq = Math.max(0, d.sq - dt * 3.2);
    o.call(this, dt);
    if (e && R.t > 0 && this.ph === 'live' && !P.over && !e.dn) { e.an = 'roll'; e.lock = .05; if (e.sp > 2) { World.turf(e.x * P.dir, e.z * P.dir, 2, .8); if ((R.dst = (R.dst || 0) + e.sp * dt) > 3.4) { R.dst = 0; this.snd('rumble'); World.shake = Math.max(World.shake, .22); } } }
  });
  // even without the roll, four men are needed to bring him down
  wrap('carrierChecks', function (o, dt, c) { if (c && c.hv && !(this.rl && this.rl.p === c.p && this.rl.t > 0) && !c.dn && (c.hvn || 0) < 2 && c.key !== 'Q') { const d = this.ents.find(d => d.tm !== c.tm && !d.dn && !d.eng && d.stun <= 0 && d.cd <= 0 && hyp(d.x - c.x, d.z - c.z) < 1.15); if (d && !(c.imm > 0) && Math.abs(c.z) < SIDE - .5) { c.hvn = (c.hvn || 0) + 1; d.stun = 1; d.cd = 1.5; d.sd = d.z > c.z ? 1 : -1; c.imm = .25; c.vx *= .6; c.vz *= .6; this.snd('bighit'); World.shake = Math.max(World.shake, .4); World.ring(d.x * this.P.dir, d.z * this.P.dir, '#ffffff', 1); if (c.tm === this.u) this.ui.pop('TOO BIG!', 'hot'); } } return o.call(this, dt, c); });
}
/* ---- the big button and its ten-second bar ---- */
UI.rollTick = function (m) {
  const b = $('#rollb'); if (!b) return; const R = m.rl, e = R && R.t > 0 && R.tm === m.u, c = !e && m.u >= 0 && m.ph === 'live' && m.canRoll(m.u), k = e ? 'on' + Math.ceil(R.t * 4) : c ? 'rd' + Input.dev : ''; if (this.rlk === k) return; this.rlk = k; b.hidden = !k; if (!k) return; b.className = e ? 'on' : 'rd'; b.style.setProperty('--p', e ? R.t / ROLL_T : 1);
  b.innerHTML = `${pxI('roll', '#7a2d0c', '#ff7a1a', '#fff1c9')}<span><b>${e ? R.t.toFixed(1) + 's' : 'Roll!'}</b><small>${e ? `${R.n} flattened` : isTouch() ? 'Once a game' : `${Input.dev === 'pad' ? 'RB' : 'X'}, once a game`}</small></span><i></i>`;
};
{ const o = UI.hudTick; UI.hudTick = function (m) { o.call(this, m); this.rollTick(m); }; }
KEYMAP.KeyX = 'roll';
