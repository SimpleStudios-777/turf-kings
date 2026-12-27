'use strict';
/* ---------- skill challenges, built on the match engine ---------- */
class KickDrill extends Match {
  start() { this.kind = 'kick'; this.miss = 0; this.made = 0; this.pts = 0; this.nextKick(); }
  nextKick() { const d = Math.min(64, 22 + this.made * 3 + ri(0, 3)); this.wind = clamp(rnd(-1, 1) * (.4 + this.made * .13), -2.4, 2.4); this.poss = 0; this.spot = 117 - d; this.setupKick('FG', 0, this.spot - 50); this.ui.drill(`Made ${this.made}`, `${3 - this.miss} misses left`, `${Math.round(this.mt.d)} yards`); }
  resolve() { const ok = this.P.end === 'fg'; if (ok) { this.made++; this.pts += Math.round(this.mt.d); this.snd('cheer'); this.excite(.4); } else { this.miss++; this.snd('ooh'); } this.ui.pop(ok ? 'GOOD!' : 'NO GOOD', ok ? 'gold' : 'bad'); this.ph = 'wait'; this.after(1, () => this.miss >= 3 ? this.o.onEnd(this, this.made, 'kicks made') : this.nextKick()); }
}
class RunDrill extends Match { // one back against waves of tacklers
  start() { this.kind = 'run'; this.lv = 0; this.total = 0; this.wave(); }
  wave() {
    this.lv++; this.poss = 0; this.spot = 5; this.down = 1; this.dist = 10; const play = PLAYS[0]; this.lineup(play, DPLAYS[0]); const P = this.P, E = this.ents, r = E[1]; for (let i = 0; i < 11; i++) if (i !== 1) { E[i].dn = 1; E[i].x = E[i].tx0 = -58; E[i].z = E[i].tz0 = -400; } for (let i = 11; i < 22; i++) { const e = E[i], k = i - 11; e.x = e.tx0 = -28 + k * 7.2; e.z = e.tz0 = rnd(-15, 15); e.top *= .84 + this.lv * .035; e.job = 'x'; e.an = 'ready'; e.react2 = 0; e.h = Math.PI; } r.x = r.tx0 = -45; r.z = r.tz0 = 0; r.h = 0; r.st = 100; r.job = 'back'; P.gave = 1; P.gaveT = -9; P.mode = 'run'; P.carrier = r; P.ctrl = r; P.los = -45; P.noblk = 1; this.ph = 'live'; World.hideMarks(); World.los.visible = World.fst.visible = false; World.cam.snap = true; this.ui.live(this); this.ui.pop('WAVE ' + this.lv, 'gold'); this.snd('whistle');
  }
  think(e, dt) { const c = this.P.carrier; if (e !== c && e.tm !== c.tm && hyp(e.x - c.x, e.z - c.z) > 13) return; super.think(e, dt); }
  tick() { const c = this.P && this.P.carrier; this.ui.drill(`${this.total + (c ? Math.max(0, Math.round(c.x + 45)) : 0)} yards`, 'Wave ' + this.lv, 'Do not get tackled'); }
  update(dt) { super.update(dt); if (this.ph === 'live') this.tick(); }
  resolve() { const P = this.P, td = P.end === 'td'; this.total += Math.max(0, Math.round(clamp(P.dx ?? P.carrier.x, -45, 50) + 45)); this.tick(); this.P.carrier = null; if (td) { this.snd('bigcheer'); this.ui.pop('TOUCHDOWN!', 'gold'); World.confetti(['#ffd23e', '#fff', '#d8342b'], 55, 0, 120); this.after(1.4, () => this.wave()); } else this.after(1, () => this.o.onEnd(this, this.total, 'yards')); this.ph = 'wait'; }
}
class PassDrill extends Match { // hit moving targets against the clock
  start() {
    this.kind = 'pass'; this.pts = 0; this.time = 45; this.combo = 0; this.lineup(PLAYS.find(p => p.id === 'verts'), DPLAYS[0]); const E = this.ents; for (let i = 1; i < 22; i++) { E[i].dn = 1; E[i].x = -58; E[i].z = -400; } const q = E[0]; q.x = q.tx0 = -30; q.z = 0; q.h = 0; this.P.los = -26; this.ph = 'live'; this.P.mode = 'drop'; this.P.passer = q; this.P.recv = []; this.P.order = []; this.P.ctrl = q; World.los.visible = World.fst.visible = false; World.hideMarks(); this.ui.live(this); this.tg = World.tgts.map((m, i) => { const t = { m, i }; this.place(t); return t; }); World.cam.snap = true; this.snd('whistle'); this.fly = [];
  }
  place(t) { t.x = -30 + [11, 17, 24, 31, 40, 50][t.i] + rnd(-2, 2); t.z = rnd(-19, 19); t.v = (chance(.5) ? 1 : -1) * rnd(0, 2 + (45 - (this.time || 45)) * .09); t.y = 2.3; t.s = 1; t.w = rnd(6); t.dead = 0; t.pv = [3, 4, 5, 7, 9, 12][t.i]; }
  isPassing() { return true; } wantStick() { return false; }
  update(dt) {
    if (this.paused || this.done) { this.cam(dt); return; } for (const t of this.tm.splice(0)) { t.t -= dt; if (t.t <= 0) t.f(); else this.tm.push(t); } const q = this.ents[0], I = Input, b = this.B; this.time -= dt; World.ts = 1;
    if (!this.air) { if (I.p.hit) this.aim = { ptr: 1 }; if (this.aim) { const g = World.ground(I.p.nx, I.p.ny); if (g) { this.aimAt(g.x, g.z, I.p.r || I.sprint); this.aim.tgt = null; } if (I.p.up || !I.p.down) { const A = this.aim; this.aim = null; if (A.ok) { const d = hyp(A.x - q.x, A.z - q.z), T = this.flightT(q, d, A.bul), er = d * .008; this.air = 1; Object.assign(b, { t: 0, T, bul: A.bul, x0: q.x, z0: q.z, tx: A.x + gauss() * er, tz: A.z + gauss() * er }); b.vx = (b.tx - q.x) / T; b.vz = (b.tz - q.z) / T; b.vy = (1.9 - 2.35) / T + GRAV * T / 2; q.an = 'throw'; q.at = 0; this.snd('throw'); this.P.mode = 'air'; } } } }
    q.at += dt; if (!this.air && q.at > .4) q.an = this.aim ? 'wind' : 'qb'; q.sp = 0;
    for (const t of this.tg) { t.w += dt; t.z += t.v * dt; if (Math.abs(t.z) > 21) t.v = -Math.sign(t.z) * Math.abs(t.v); if (t.dead > 0 && (t.dead -= dt) <= 0) this.place(t); t.m.visible = !(t.dead > 0); t.m.position.set(t.x, t.y + Math.sin(t.w * 2) * .2, t.z); t.m.rotation.y = -Math.PI / 2; }
    if (this.air) { const px = b.x; b.t += dt; b.x = b.x0 + b.vx * b.t; b.z = b.z0 + b.vz * b.t; b.y = 2.35 + b.vy * b.t - GRAV / 2 * b.t * b.t; for (const t of this.tg) if (!(t.dead > 0) && px <= t.x && b.x >= t.x) { const r = hyp(b.z - t.z, b.y - t.y); if (r < 2.15) { const bull = r < .8; this.combo++; const p = (t.pv + (bull ? 3 : 0)) * Math.min(4, this.combo); this.pts += p; this.ui.pop((bull ? "BULLSEYE! +" : '+') + p, bull ? 'gold' : 'hot'); this.snd('coin'); World.confetti(['#d8342b', '#fff', '#ffd23e'], t.x, t.z, 26); t.dead = .7; World.ring(t.x, t.z, '#ffd23e'); this.hitT = 1; } } if (b.y < .1) { if (!this.hitT) { this.combo = 0; World.turf(b.x, b.z, 6); } this.hitT = 0; this.air = 0; this.P.mode = 'drop'; } }
    this.ui.drill(`${this.pts} points`, `Streak x${Math.min(4, Math.max(1, this.combo))}`, `${Math.max(0, Math.ceil(this.time))} s`); if (this.time <= 0) { this.done = true; this.snd('horn'); World.tgts.forEach(m => m.visible = false); this.o.onEnd(this, this.pts, 'points'); } this.ui.hudTick(this); this.draw(dt); World.sel.visible = World.arrow.visible = false; this.cam(dt);
  }
  cam(dt) { const A = this.aim; World.camera(dt, { mode: 'behind', x: -30 + (A && A.ok ? (A.x + 30) * .12 : 0), z: A && A.ok ? A.z * .25 : 0, dir: 1, cut: 1 }); }
}
const DRILLS = [{ id: 'pass', n: 'Target practice', c: PassDrill, d: 'Hit moving targets for 45 seconds. Far targets score more and streaks multiply.', m: [40, 110, 220], u: 'points', cam: 'behind' }, { id: 'kick', n: 'Ice the kicker', c: KickDrill, d: 'Longer kicks, stronger wind, three misses.', m: [5, 9, 13], u: 'kicks made' }, { id: 'run', n: 'Juke gauntlet', c: RunDrill, d: 'One back, eleven tacklers per wave. How far can you get?', m: [60, 150, 300], u: 'yards' }];
