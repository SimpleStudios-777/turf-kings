'use strict';
/* ---------- keeps the game smooth and the device cool: frame rate, body detail, shadows and resolution ---------- */
const Pw = {
  touch: false, rs: 1, n: 0, sum: 0, bad: 0, shT: 0, hid: false, hc: 0, last: 0,
  init() {
    this.touch = isTouch() || (window.matchMedia && matchMedia('(pointer:coarse)').matches && !matchMedia('(any-pointer:fine)').matches);
    if (!OPT.pw) { OPT.pw = 1; if (this.touch && OPT.quality > 1) OPT.quality = 1; saveOpt(); }
  },
  live() { const m = G.m; return !!m && !m.paused && !UI.menuOpen() && !['call', 'idle', 'over', 'sim'].includes(m.ph); },
  cap() { const b = OPT.batt | 0, L = this.live(), film = G.m && G.m.cine; if (b === 2) return 0; if (b === 1) return L ? 30 : 24; if (document.hidden) return 10; return this.touch ? (L && !film ? 60 : 30) : L || film ? 0 : 60; },
  // true when this screen refresh should be skipped
  skip(t) { const c = this.cap(); if (!c) return false; return t - this.last < 1000 / c - 3; },
  // a full page covers the field: nothing behind it needs drawing
  covered() { if (this.hc-- > 0) return this.hid; this.hc = 12; const e = $('#screen').firstElementChild; if (!e || World.alt) return this.hid = false; const r = e.getBoundingClientRect(), c = getComputedStyle(e); return this.hid = /^rgb\(/.test(c.backgroundColor) && +c.opacity === 1 && r.top <= 1 && r.left <= 1 && r.right >= innerWidth - 24 && r.bottom >= innerHeight - 1; },
  shadow(r, dt) { this.shT += dt; const g = OPT.batt === 2 ? 0 : OPT.batt === 1 ? .06 : this.touch ? .03 : .0155; r.shadowMap.autoUpdate = false; if (this.shT >= g) { this.shT = 0; r.shadowMap.needsUpdate = true; } },
  // if frames keep arriving late, draw a little smaller before giving up any detail
  watch(dt) {
    if (!this.live() || document.hidden || OPT.batt === 2) { this.n = this.sum = 0; return; } this.sum += dt; if (++this.n < 80) return; const a = this.sum / this.n, w = Math.max(1 / (this.cap() || 60), 1 / 60); this.n = this.sum = 0;
    if (a > w * 1.28) { if (this.rs > .66) { this.rs = Math.max(.62, this.rs - .13); World.quality(); } else if (++this.bad > 2 && OPT.quality > 0) { this.bad = 0; OPT.quality--; this.rs = 1; saveOpt(); World.quality(); UI.toast('Graphics lowered for a smoother game'); } }
  }
};
// far players use a light body; anybody big on the screen gets the full one
World.bodies = function () {
  const c = this.c, e = c.matrixWorld.elements, P = c.position, k = innerHeight * this.r.getPixelRatio() * .95 / Math.tan(c.fov * Math.PI / 360); for (const r of [this.rig, this.rig2]) { if (!r || !r.G[1]) continue; let d = 1e9; for (let i = 0; i < r.cap; i++) { const s = r.sk[i]; if (s.off !== 0) continue; const q = s.root.position, x = q.x - P.x, y = q.y + 1 - P.y, z = q.z - P.z, f = -(x * e[8] + y * e[9] + z * e[10]); if (f < 0) continue; const l = Math.abs(x * e[0] + y * e[1] + z * e[2]); if (l > f * 1.6 + 2) continue; d = Math.min(d, f); } const px = k / d, far = r.isFar ? px < 205 : px < 165; if (far !== r.isFar) r.lod(far); }
};
World.render = function () { this.bodies(); Pw.shadow(this.r, this.dt || .016); this.r.render(this.s, this.c); };
const PwRs = window.PwRs = k => k ? Pw.touch && OPT.quality < 2 || OPT.batt === 1 : Pw.rs;
