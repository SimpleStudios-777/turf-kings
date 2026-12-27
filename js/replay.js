'use strict';
/* ---------- replays: camera angles, slow motion, watch the last play again, and a highlight reel after the game ---------- */
const RCAM = ['Sideline cam', 'End zone cam', 'Sky cam', 'Chase cam'];
{
  const M = Match.prototype, wrap = (k, f) => { const o = M[k]; M[k] = function (...a) { return f.call(this, o, ...a); }; };
  const stain = (m, p) => { const w = World.wx, q = ((m.q || 1) - 1 + .15) / 4, k = { OL: 1.25, DL: 1.25, LB: 1.1, RB: 1.3, QB: .7, K: .15 }[p.p] || .9; return clamp(q * k * (.7 + (hash(p.n) % 60) / 100) * (w === 'rain' ? 1.5 : w === 'dome' ? .45 : w === 'snow' ? .6 : 1), 0, 1); };
  const looks = (m, ents) => ents.forEach((e, i) => World.rig.look(i, { ...teamLook(m.T[e.tm].info, m.T[e.tm].home, e.p, m.T[1 - e.tm].info), dirt: stain(m, e.p) }));
  const label = (v, t) => { $('#rep').innerHTML = `${t}<small>${RCAM[v]}. Press any key to skip</small>`; };
  const cut = () => { const f = $('#rfl'); if (!f) return; f.className = ''; void f.offsetWidth; f.className = 'go'; Snd.play('camera'); };
  // keep the frames of every play, and remember the best ones
  wrap('resolve', function (o) {
    const P = this.P; if (P && !this.demo && !this.kind && this.rec.length > 40 && P.by) {
      const c = P.carrier, k = P.end, gn = c ? Math.round(clamp(P.dx ?? c.x, -50, 50) - P.los) : 0, n = c && c.p ? shortN(c.p) : '', late = this.q >= 4 && this.clock < 30 ? 3 : 0; let s = 0, t = '';
      if (k === 'td') { s = 6 + Math.abs(gn) / 18 + late; t = `Touchdown, ${n}${c.tm === P.off && gn > 0 ? `, ${gn} yards` : ''}`; } else if (P.int) { s = 5 + late; t = `Interception, ${shortN(P.int.p)}`; } else if (P.carrier && c.tm === P.off && gn >= 20 && k !== 'inc') { s = 2 + gn / 14 + late; t = `${n}, ${gn} yards`; } else if (P.sack && P.tk) { s = 2.2; t = `Sack, ${shortN(P.tk.p)}`; } else if (k === 'fumrec') { s = 3 + late; t = 'Fumble'; }
      if (P.lats) { s += 3; t += ', after a pitch'; } if (c && c.bt2 > 1) { s += c.bt2 * .6; if (!t) t = `${n} breaks ${c.bt2} tackles`; } if (P.play.cat === 'Trick' && s) { s += 1.5; t = `${P.play.n}: ${t}`; }
      const h = { rec: this.rec.slice(-210), ents: this.ents.slice(), odir: this.odir, t: t || (n ? `${n}, ${gn} yards` : 'Last play'), s, q: this.q, n: this.hn = (this.hn || 0) + 1 }; this.lastPl = h; if (s > 0) { (this.hl = this.hl || []).push(h); if (this.hl.length > 6) { this.hl.sort((a, b) => b.s - a.s); this.hl.length = 6; } }
    } return o.call(this);
  });
  wrap('maybeReplay', function (o, on, fn) { if (!on || !OPT.replays || this.rec.length < 40 || this.demo) return fn(); const h = this.lastPl, big = h && h.s > 7.4, v = h && /^Touch/.test(h.t) ? [1, 0] : /^Inter/.test(h && h.t) ? [0, 3] : [3, 0]; this.startRep(big ? v : [v[0]], fn, 'Instant replay'); });
  M.startRep = function (an, fn, t) { this.ph = 'replay'; this.rp = { i: Math.max(0, this.rec.length - 116), fn, an, k: 0, t }; World.cam.snap = true; this.ui.replay(true); label(an[0], t); cut(); };
  M.replayTick = function (dt) {
    const R = this.rp, n = this.rec.length, l = n - R.i, sp = l < 22 ? .34 : l < 52 ? .62 : 1.15; R.i += dt * 30 * sp; World.ts = sp; const i = Math.floor(R.i), f = this.rec[i], g = this.rec[Math.min(i + 1, n - 1)]; if (f) { this.rv = R.an[R.k]; this.drawF(f, g, R.i - i, dt); this.rv = 0; }
    if (!f || R.i >= n - 2) { if (++R.k < R.an.length) { R.i = Math.max(0, n - 62); World.cam.snap = true; label(R.an[R.k], R.t); cut(); } else this.endReplay(); }
  };
  // see any stored play again without disturbing the game
  M.watch = function (h, an = [2, 1]) { const sv = { ph: this.ph, rec: this.rec, ents: this.ents, odir: this.odir }, call = !$('#call').hidden; if (call) $('#call').style.visibility = 'hidden'; this.rec = h.rec; this.ents = h.ents; this.odir = h.odir; looks(this, h.ents); World.hideMarks(); this.startRep(an, () => { Object.assign(this, sv); looks(this, this.ents); if (call) $('#call').style.visibility = ''; }, h.t); };
  { const p = UI.pause; UI.pause = function (a) { p.call(this, a); const m = G.m, r = $('#modal #pr'); if (!m || !r || !m.lastPl || !['pre', 'call'].includes(m.ph) || m.kind) return; const b = document.createElement('button'); b.className = 'b'; b.id = 'pw'; b.textContent = 'Watch last play'; r.after(b); b.onclick = () => { this.closeModal(true); m.paused = false; Snd.play('ok'); m.watch(m.lastPl); }; }; }
  // highlight reel after a game
  class Reel {
    constructor(m, done) { this.m = m; this.done = done; this.k = Object.create(m); this.l = m.hl.slice().sort((a, b) => a.n - b.n); this.i = -1; this.ph = 'reel'; this.u = m.u; this.T = m.T; let e = $('#reel'); if (!e) { e = document.createElement('div'); e.id = 'reel'; document.body.append(e); } e.hidden = false; this.next(); }
    next() { if (++this.i >= this.l.length) return this.stop(); const h = this.h = this.l[this.i]; this.k.ents = h.ents; this.k.odir = h.odir; this.k.fx0 = { x: 0, z: 0 }; looks(this.m, h.ents); this.v = [this.i % 2 ? 0 : 1, 3]; this.a = 0; this.f = Math.max(0, h.rec.length - 120); World.cam.snap = true; cut(); Snd.excite = 1; const I = this.m.T[h.ents[0].tm].info; $('#reel').innerHTML = `<div style="--c:${I.c1};--k:${inkOn(I.c1)}"><b>${esc(h.t)}</b><small>Play ${this.i + 1} of ${this.l.length}, ${h.q > 4 ? 'overtime' : 'quarter ' + h.q}</small></div><button class="b s" id="rn">Next</button><button class="b s" id="rx">Close</button>`; $('#rn').onclick = () => { Snd.play('move'); this.next(); }; $('#rx').onclick = () => this.stop(); if (/^Touch|: Touch/.test(h.t)) Snd.play('bigcheer'); }
    update(dt) { if (this.end) return; const r = this.h.rec, n = r.length, l = n - this.f, sp = l < 24 ? .36 : l < 56 ? .7 : 1.15; this.f += dt * 30 * sp; World.ts = sp; const i = Math.floor(this.f), f = r[i]; if (f) { this.k.rv = this.v[this.a]; this.k.drawF(f, r[Math.min(i + 1, n - 1)], this.f - i, dt); } if (!f || this.f >= n - 2) { if (this.a++ < 1) { this.f = Math.max(0, n - 60); World.cam.snap = true; cut(); } else this.next(); } }
    stop() { if (this.end) return; this.end = 1; $('#reel').hidden = true; World.ts = 1; this.done(); }
    wantStick() { return false; } isPassing() { return false; }
  }
  const bg = Game => { const b = Game.begin; Game.begin = function (m, st) { m.stg = st; return b.call(this, m, st); }; };
  window.hlBtn = m => m && m.hl && m.hl.length && !m.quit ? '<button class="b" data-hl>Highlights</button>' : '';
  window.hlOn = (m, G2 = G) => { const b = $('#modal [data-hl]'); if (!b) return; b.onclick = () => { Snd.play('ok'); const md = $('#modal'), sc = $('#screen'), key = Game.bgKey, look = Game.look; md.style.display = sc.style.display = 'none'; $('#vig').style.zIndex = 0; World.stadium({ venue: m.o.venue, coach: Game.coach(), coachSide: m.u, ...m.stg }); World.hideMarks(); World.los.visible = World.fst.visible = false; G2.demo = null; G2.m = new Reel(m, () => { G2.m = null; md.style.display = sc.style.display = ''; if (key === 'demo') Game.demo(); else { Game.bgKey = ''; Game.look = look; } }); }; };
  window.reelInit = bg;
}
