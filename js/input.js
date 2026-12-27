'use strict';
/* ---------- keyboard + mouse + touch + gamepad, merged into one snapshot ---------- */
const KEYMAP = { Space: 'a', Enter: 'a', KeyE: 'spin', KeyF: 'stiff', KeyQ: 'dive', Tab: 'switch', KeyR: 'aud', KeyT: 'to', KeyC: 'cam', KeyP: 'pause', Escape: 'pause', KeyO: 'alt', Digit1: 'r1', Digit2: 'r2', Digit3: 'r3', Digit4: 'r4', Digit5: 'r5', Numpad1: 'r1', Numpad2: 'r2', Numpad3: 'r3', Numpad4: 'r4', Numpad5: 'r5' };
const Input = {
  k: {}, hit: new Set(), rel: new Set(), held: {}, mx: 0, my: 0, sprint: false, dev: 'key', pad: null, pb: [], navT: 0,
  p: { x: 0, y: 0, nx: 0, ny: 0, down: false, r: false, hit: false, up: false, t: 0, type: 'mouse' }, stick: null,
  init(cv) {
    addEventListener('keydown', e => { if (e.target.matches && e.target.matches('input,textarea,select')) return; Snd.init(); if (['Space', 'Tab', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.code)) e.preventDefault(); if (e.repeat) { if (UI.menuOpen() && e.code.startsWith('Arrow')) UI.key(e.code); return; } this.dev = 'key'; this.k[e.code] = true; if (UI.menuOpen()) { if (UI.key(e.code)) { e.preventDefault(); return; } } const a = KEYMAP[e.code]; if (a) { this.hit.add(a); this.held[a] = performance.now(); } });
    addEventListener('keyup', e => { this.k[e.code] = false; const a = KEYMAP[e.code]; if (a) { this.rel.add(a); delete this.held[a]; } });
    addEventListener('blur', () => { this.k = {}; this.held = {}; this.p.down = this.p.r = false; this.stick = null; if (G.m && !G.m.demo && !G.m.o.noPause && G.m.ph !== 'over') UI.pause(true); });
    const mv = e => { this.p.x = e.clientX; this.p.y = e.clientY; this.p.nx = e.clientX / innerWidth * 2 - 1; this.p.ny = 1 - e.clientY / innerHeight * 2; this.p.type = e.pointerType; };
    cv.addEventListener('pointerdown', e => { Snd.init(); mv(e); this.dev = e.pointerType === 'mouse' ? 'mouse' : 'touch'; document.body.classList.toggle('touch', this.dev === 'touch'); if (e.button === 2) { this.p.r = true; this.p.rhit = true; return; } if (this.dev === 'touch' && G.m && G.m.wantStick()) { this.stick = { id: e.pointerId, x: e.clientX, y: e.clientY, dx: 0, dy: 0, t: performance.now() }; return; } this.p.down = true; this.p.hit = true; this.p.t = performance.now(); this.pid = e.pointerId; });
    addEventListener('pointermove', e => { if (this.stick && e.pointerId === this.stick.id) { const s = this.stick; s.dx = clamp((e.clientX - s.x) / 46, -1, 1); s.dy = clamp((e.clientY - s.y) / 46, -1, 1); return; } if (this.p.down && this.pid !== undefined && e.pointerId !== this.pid) return; mv(e); });
    const up = e => { if (this.stick && e.pointerId === this.stick.id) { this.stick = null; return; } if (e.button === 2) { this.p.r = false; return; } if (this.p.down) { this.p.down = false; this.p.up = true; this.p.dur = performance.now() - this.p.t; } }; addEventListener('pointerup', up); addEventListener('pointercancel', up); cv.addEventListener('contextmenu', e => e.preventDefault());
    addEventListener('gamepadconnected', e => { UI.toast('Controller connected'); });
  },
  poll() {
    const k = this.k; let x = (k.KeyD || k.ArrowRight ? 1 : 0) - (k.KeyA || k.ArrowLeft ? 1 : 0), y = (k.KeyW || k.ArrowUp ? 1 : 0) - (k.KeyS || k.ArrowDown ? 1 : 0); this.sprint = !!(k.ShiftLeft || k.ShiftRight);
    if (this.stick) { x = this.stick.dx; y = -this.stick.dy; this.sprint = true; }
    const gp = navigator.getGamepads ? [...navigator.getGamepads()].find(g => g && g.connected) : null;
    if (gp) {
      const b = gp.buttons.map(z => z.pressed), was = this.pb, ax = gp.axes[0] || 0, ay = gp.axes[1] || 0; if (hyp(ax, ay) > .22) { x = ax; y = -ay; this.dev = 'pad'; } if (b[12]) y = 1; if (b[13]) y = -1; if (b[14]) x = -1; if (b[15]) x = 1; if ((gp.buttons[7] && gp.buttons[7].value > .3) || b[6]) this.sprint = true;
      const pas = G.m && G.m.isPassing(), M = pas ? { 0: 'r1', 1: 'r2', 2: 'r3', 3: 'r4', 5: 'r5', 9: 'pause', 8: 'cam' } : { 0: 'a', 1: 'spin', 2: 'stiff', 3: 'dive', 4: 'switch', 5: 'aud', 8: 'cam', 9: 'pause', 10: 'to' };
      if (UI.menuOpen()) { const now = performance.now(), dir = Math.abs(x) > .5 || Math.abs(y) > .5; if (dir && now > this.navT) { UI.key(Math.abs(x) > Math.abs(y) ? (x > 0 ? 'ArrowRight' : 'ArrowLeft') : y > 0 ? 'ArrowUp' : 'ArrowDown'); this.navT = now + 190; } if (!dir) this.navT = 0; if (b[0] && !was[0]) UI.key('Enter'); if (b[1] && !was[1]) UI.key('Escape'); if (b[4] && !was[4]) UI.key('PrevTab'); if (b[5] && !was[5]) UI.key('NextTab'); }
      else b.forEach((v, i) => { if (v && !was[i]) { this.dev = 'pad'; const a = M[i]; if (a) { this.hit.add(a); this.held[a] = performance.now(); this.pa = this.pa || {}; this.pa[i] = a; } } else if (!v && was[i] && this.pa && this.pa[i]) { this.rel.add(this.pa[i]); delete this.held[this.pa[i]]; } }); this.pb = b;
    }
    const l = hyp(x, y); if (l > 1) { x /= l; y /= l; } this.mx = x; this.my = y;
  },
  end() { this.tapA = 0; this.hit.clear(); this.rel.clear(); this.p.hit = this.p.up = this.p.rhit = false; }
};
