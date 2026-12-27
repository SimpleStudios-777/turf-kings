'use strict';
/* ---------- small helpers shared by every file ---------- */
const clamp = (v, a, b) => v < a ? a : v > b ? b : v;
const lerp = (a, b, t) => a + (b - a) * t;
const rnd = (a = 1, b) => b === undefined ? Math.random() * a : a + Math.random() * (b - a);
const ri = (a, b) => Math.floor(rnd(a, b + 1));
const pick = a => a[Math.floor(Math.random() * a.length)];
const chance = p => Math.random() < p;
const gauss = () => { let s = 0; for (let i = 0; i < 6; i++) s += Math.random(); return (s - 3) / 0.7071; };
const hyp = Math.hypot;
const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const sum = a => a.reduce((x, y) => x + y, 0);
const avg = a => a.length ? sum(a) / a.length : 0;
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const ord = n => n + (n % 100 > 10 && n % 100 < 14 ? 'th' : ['th', 'st', 'nd', 'rd'][n % 10] || 'th');
const wrapA = a => { while (a > Math.PI) a -= Math.PI * 2; while (a < -Math.PI) a += Math.PI * 2; return a; };
const hex = c => parseInt(c.slice(1), 16);
const lum = c => { const n = hex(c); return ((n >> 16) * .299 + ((n >> 8) & 255) * .587 + (n & 255) * .114) / 255; };
const inkOn = c => lum(c) > .56 ? '#17131f' : '#ffffff';
const mixc = (a, b, t) => { const x = hex(a), y = hex(b), f = s => Math.round(lerp((x >> s) & 255, (y >> s) & 255, t)); return '#' + ((1 << 24) | (f(16) << 16) | (f(8) << 8) | f(0)).toString(16).slice(1); };
const cdist = (a, b) => { const x = hex(a), y = hex(b); return hyp((x >> 16) - (y >> 16), ((x >> 8) & 255) - ((y >> 8) & 255), (x & 255) - (y & 255)); };

/* ---------- persistent settings ---------- */
const store = {
  get(k, d) { try { const v = localStorage.getItem('turfkings.' + k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem('turfkings.' + k, JSON.stringify(v)); return true; } catch (e) { return false; } },
  del(k) { try { localStorage.removeItem('turfkings.' + k); } catch (e) { } }
};
const OPT = Object.assign({ sfx: .8, music: .35, qlen: 2, diff: 1, cam: 0, defMode: 'play', pixel: false, quality: 2, batt: 0, replays: true, dance: '', tips: true, shake: true }, store.get('opt', {}));
const saveOpt = () => store.set('opt', OPT);

