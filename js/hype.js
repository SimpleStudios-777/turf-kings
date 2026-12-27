'use strict';
/* ---------- match extras: the hype meter, the halftime talk, milestone callouts and touchdown dances ---------- */
const DANCE = [['spike', 'Spike'], ['dance', 'Shuffle'], ['flex', 'Flex'], ['plane', 'Airplane'], ['salute', 'Salute'], ['floss', 'Floss'], ['robot', 'Robot'], ['rock', 'Rock the baby'], ['guitar', 'Air guitar'], ['bow', 'Take a bow']];
const FIRE_N = 6; // plays that the fire lasts
const TALK = { air: ['Air it out', 'Your receivers catch more'], run: ['Ground and pound', 'Bigger holes, more broken tackles'], def: ['Lock it down', 'Faster pass rush, surer tackles'] };
const STARM = [['ry', [100, 150, 200], v => `${v} rushing yards`], ['ry2', [100, 150, 200], v => `${v} receiving yards`], ['py', [200, 300, 400], v => `${v} passing yards`], ['pt', [3, 4, 5], v => `${v} touchdown passes`], ['rt', [2, 3, 4], v => `${v} rushing touchdowns`], ['rt2', [2, 3, 4], v => `${v} touchdown catches`], ['sk', [2, 3, 4], v => `${v} sacks`], ['di', [2, 3], v => `${v} interceptions`]];
{
  const M = Match.prototype, wrap = (k, f) => { const o = M[k]; M[k] = function (...a) { return f.call(this, o, ...a); }; };
  M.hype = function (v) { // the user's team only
    if (this.demo || this.u < 0 || this.kind || this.fire) return; const h = this.heat || 0; this.heat = clamp(h + v, 0, 100); if (this.heat !== h) this.ui.hud(this);
  };
  M.hot = function (t) { return this.fire > 0 && t === this.u; };
  wrap('gain', function (o, g, inc) { const P = this.P, mine = this.poss === this.u; if (P && !P.two) { if (mine) this.hype(g >= 28 ? 20 : g >= 15 ? 12 : g >= this.dist ? 8 : P.sack ? -12 : g >= 6 ? 4 : 0); else if (P.sack) this.hype(22); else if (g <= 0) this.hype(4); } return o.call(this, g, inc); });
  wrap('touchdown', function (o, c, t, yd, P) { this.hype(t === this.u ? 25 : -20); return o.call(this, c, t, yd, P); });
  wrap('intercept', function (o, d) { this.hype(d.tm === this.u ? 45 : -32); return o.call(this, d); });
  wrap('turnDowns', function (o) { if (this.poss !== this.u) this.hype(26); return o.call(this); });
  wrap('resolve', function (o) { const P = this.P; if (P && P.end === 'fumrec' && !P.ons && P.fumT !== undefined && P.recBy !== P.fumT) this.hype(P.recBy === this.u ? 40 : -26); if (P && this.fire > 0 && !P.two && P.kick !== 'KO' && P.kick !== 'FG') this.fire--; return o.call(this); });
  wrap('next', function (o) {
    if (this.fire === 0) { delete this.fire; this.heat = 0; if (this.u >= 0) this.ui.hud(this); }
    if (!this.demo && this.u >= 0 && !this.fire && (this.heat || 0) >= 100 && this.clock > 0 && !this.over) { this.fire = FIRE_N; this.fires = (this.fires || 0) + 1; this.ui.hud(this); const I = this.T[this.u].info; this.ui.banner('On fire!', `${I.name} get ${FIRE_N} hot plays`, 1.7, { c1: '#ff6a1f', c2: '#ffd23e' }); this.snd('fanfare'); this.snd('bigcheer'); this.excite(1); this.ph = 'wait'; return this.after(1.6, () => this.next()); }
    return o.call(this);
  });
  wrap('st', function (o, e, k, v = 1) { // milestone callouts
    const p = e.p && e.p.r ? e.p : e, b = this.box.get(p), a0 = b && b[k] || 0; o.call(this, e, k, v); if (this.demo || !p.id || this.ph === 'sim' || v <= 0) return; const s = STARM.find(s => s[0] === k); if (!s) return; const a1 = a0 + v; let hit = 0; for (const th of s[1]) if (a0 < th && a1 >= th) hit = th; if (!hit) return;
    const t = this.o.team.findIndex(q => q.ro.includes(p)), I = this.T[Math.max(0, t)].info; this.after(.5, () => this.ui.star(I, p, s[2](a1)));
  });
}
/* ---- HUD pieces ---- */
Object.assign(UI, {
  star(I, p, tx) { const e = $('#lt'); e.style.setProperty('--c', I.c1); e.style.setProperty('--k', inkOn(I.c1)); e.style.setProperty('--d', I.c2); e.innerHTML = `${Face.img({ ...teamLook(I, 1, p), helm: 0 }, { cls: 'pf' })}<div><b>${esc(p.n)}</b><span>${tx} today</span></div>`; e.className = 'on'; Snd.play('coin'); clearTimeout(this.ltt); this.ltt = setTimeout(() => e.className = '', 3600); },
  half(m, f) { // stats, then one adjustment for the second half
    const u = m.u, T = m.T[u] || m.T[0], O = m.T[1 - Math.max(0, u)], best = O.s.yd > T.s.yd * 1.15 ? 'def' : T.s.pa >= T.s.ru ? 'air' : 'run'; m.talk = u >= 0 ? best : ''; const how = T.score > O.score ? 'You lead. Keep it going.' : T.score < O.score ? 'You trail. Time to fix it.' : 'All square. Win the second half.';
    this.modal(`${u >= 0 ? `<h3>Locker room talk</h3><p>${how} Pick one thing to push.</p><div class="talk">${Object.entries(TALK).map(([k, [n, d]]) => `<button data-tk="${k}" class="${k === best ? 'on' : ''}"><b>${n}</b><span>${d}</span></button>`).join('')}</div>` : ''}<div class="row mt"><button class="b p" id="hg">Start the third quarter</button></div><div class="mt">${this.statTable(m)}</div>`, { t: 'Halftime', x: false, w: 660 });
    $$('#modal [data-tk]').forEach(b => b.onclick = () => { m.talk = b.dataset.tk; Snd.play('move'); $$('#modal [data-tk]').forEach(x => x.classList.toggle('on', x === b)); }); $('#hg').onclick = () => { this.closeModal(true); f(); };
  }
});
/* ---- player-for-player trades ---- */
function swapOffers(p) { // teams that would start p, offering someone who helps you, for about the same value
  const v = tradeVal(p), T = me(), out = []; for (const t of shuffle(L.teams.slice())) {
    if (t === T) continue; const w = byDepth(t, p.p)[SLOTS[p.p] - 1]; if (w && w.o >= p.o) continue;
    for (const q of t.ro) { if (q.leg || q.boss || q.inj > 0 || q.p === 'K') continue; const k = tradeVal(q); if (k > v * 1.02 || k < v * .68 || capRoom() < q.c.s - p.c.s) continue; if (q.p === p.p ? q.o <= p.o && q.pot < p.pot + 5 : byDepth(t, q.p).length <= SLOTS[q.p]) continue; const mn = byDepth(T, q.p).filter(x => x !== p)[SLOTS[q.p] - 1], g = q.o - (mn ? mn.o : 50); if (g >= 1) out.push({ t: t.i, q, g, mn }); }
  }
  out.sort((a, b) => b.g - a.g); const res = []; for (const o of out) { if (res.length === 3) break; if (!res.some(r => r.t === o.t || r.q.p === o.q.p)) res.push(o); } return res;
}
function doSwap(p, o) { const T = me(), t = team(o.t), q = o.q, free = (ro, x) => { const u = new Set(ro.map(y => y.no)); if (u.has(x.no)) { let n = x.no; do n = (n + 1) % 100; while (u.has(n)); x.no = n; } }; T.ro.splice(T.ro.indexOf(p), 1); t.ro.splice(t.ro.indexOf(q), 1); delete p.f; delete q.f; free(T.ro, q); free(t.ro, p); T.ro.push(q); t.ro.push(p); q.m = Math.max(q.m, 65); L.sw = L.yr + '_' + L.wk + '_' + L.phase; news(`Traded ${p.p} ${p.n} to ${TI(o.t).ab} for ${q.p} ${q.n}.`); }
Object.assign(Scr, {
  trade(p) {
    const T = me(), I = TI(L.user), id = p.id; if (L.phase === 'review' || L.phase === 'post') return UI.toast('Trades reopen after the season'); const wk = L.yr + '_' + L.wk + '_' + L.phase, key = id + '_' + wk + '_' + (L.dr ? L.dr.i : 0); if (!this.shop || this.shop.key !== key) this.shop = { key, o: shopPlayer(p), s: swapOffers(p) }; const { o, s } = this.shop, used = L.sw === wk; UI.mc = null;
    const done = () => { this.shop = null; UI.mc = null; UI.closeModal(); Snd.play('coin'); Save.write(); this.hub(); };
    UI.modal(`<p>Offers for <b>${p.p} ${esc(p.n)}</b>, ${p.o} overall, ${money(p.c.s)} a year.</p>${o ? `<div class="tof">${him(o.t)}<div><b>${o.k.y} ${ord(o.k.r)}-round pick</b><small>${esc(TI(o.t).city)} ${esc(TI(o.t).name)}${o.k.n && o.k.y === L.yr ? `, number ${o.k.n}` : ''}</small></div><button class="b s p" id="ty">Accept</button></div>` : ''}${s.map((x, i) => `<div class="tof">${this.face(x.q, TI(x.t))}<div><b>${x.q.p} ${esc(x.q.n)}, ${x.q.o}</b><small>${TI(x.t).ab}. Age ${x.q.a}, potential ${x.q.pot}, ${money(x.q.c.s)} a year. ${x.mn ? `${x.g} better than ${esc(shortN(x.mn))}` : 'Fills a hole'}</small></div><button class="b s p" data-sw="${i}" ${used ? 'disabled' : ''}>Accept</button></div>`).join('')}${!o && !s.length ? `<p class="mt">Nobody is calling about ${esc(p.n)} right now.</p>` : ''}${used && s.length ? '<p class="mt"><small>One player swap a week. You have made yours.</small></p>' : ''}<div class="row mt"><button class="b" id="tn">Keep ${esc(lastN(p))}</button></div>`, { t: 'Trade talks', I, w: 560, close: () => this.player(id) });
    $('#tn').onclick = () => UI.closeModal(); const y = $('#ty'); if (y) y.onclick = () => { T.ro.splice(T.ro.indexOf(p), 1); team(o.t).ro.push(p); delete p.f; o.k.w = L.user; T.ro.forEach(q => q.m = clamp(q.m - (p.o > 80 ? 4 : 1), 5, 100)); news(`Traded ${p.p} ${p.n} to ${TI(o.t).ab}.`); done(); }; this.on('#modal [data-sw]', d => { const x = s[+d.sw]; doSwap(p, x); UI.toast(`${x.q.n} joins the team`); done(); });
  },
  danceOn() { // settings: choose and preview the touchdown dance
    const e = $('#dn3'); if (!e) return; const p = { n: 'Dance model', p: 'WR', no: 1, sk: 3, lc: 'h9b0' }, t = TEAMS[Math.floor(Math.random() * TEAMS.length)], sh = () => View.mount(e, teamLook(t, 1, p), { an: OPT.dance || pick(DANCE)[0], helm: 0, glow: t.c2, yaw: .35, reset: false }); sh();
    $$('#dnl button').forEach(b => b.onclick = () => { OPT.dance = b.dataset.v; saveOpt(); Snd.play('move'); $$('#dnl button').forEach(x => x.classList.toggle('on', x === b)); sh(); });
  }
});
