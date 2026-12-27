'use strict';
/* ---------- the card index, and signing a card to a franchise for good ---------- */
const GRP = { QB: 'Passers', RB: 'Runners', WR: 'Catchers', TE: 'Catchers', OL: 'Trenches', DL: 'Trenches', LB: 'Stoppers', DB: 'Ball hawks', K: 'Stoppers' };
const SETS = (() => {
  const S = [], by = {}, put = (id, n, c, I, v, kind) => { (by[id] = by[id] || (S.push({ id, n, I, v, kind, cs: [] }), S[S.length - 1])).cs.push(c); };
  for (const c of CARDS) if (c.set === 'L' || c.set === 'C') put(c.set + '.' + GRP[c.p], `${c.set === 'L' ? 'Legendary' : 'College'} ${GRP[c.p].toLowerCase()}`, c, null, c.set === 'L' ? 6000 : 4000, c.set);
  for (const c of CARDS) if (c.t === 'goat') put('G', 'The GOAT club', c, null, 10000, 'L');
  for (const c of CARDS) if (c.set === 'X') put('X', 'Secret players', c, null, 2500, 'X');
  for (const c of CARDS) if (c.set === 'S') { const t = abT(c.ab); put('S.' + c.ab, t.city + ' ' + t.name, c, t, 600, 'S'); }
  return S;
})();
const cardPay = c => Math.min(4, salFor(c.r, c.p));
// takes one copy out of the collection. u counts signed copies so an older cloud save can never hand one back
function useCard(id) { const B = Bank.get(); if (!B.k[id]) return false; Bank.seen(); B.u = B.u || {}; B.u[id] = (B.u[id] || 0) + 1; if (--B.k[id] < 1) { delete B.k[id]; const d = B.dt; if (d) for (const p in d.lu) d.lu[p] = d.lu[p].filter(x => x !== id); } Bank.save(); return true; }
function mergeCards(o, d) { // o: the cloud copy, d: this device
  const u = o.u = o.u || {}, m = d.u || {}; for (const k of new Set([...Object.keys(o.k), ...Object.keys(d.k), ...Object.keys(u), ...Object.keys(m)])) { const all = Math.max((o.k[k] || 0) + (u[k] || 0), (d.k[k] || 0) + (m[k] || 0)); u[k] = Math.max(u[k] || 0, m[k] || 0); if (!u[k]) delete u[k]; const n = all - (u[k] || 0); if (n > 0) o.k[k] = n; else delete o.k[k]; }
  if (d.sn || o.sn) o.sn = { ...(d.sn || {}), ...(o.sn || {}) }; o.ix = { ...(o.ix || {}), ...(d.ix || {}) }; if (d.cl) { o.cl = o.cl || {}; for (const k in d.cl) o.cl[k] = Math.max(o.cl[k] || 0, d.cl[k]); }
}
function whyNot(c) { const T = me(); return L.story ? 'Cards cannot be used in story mode' : T.ro.some(p => p.cid === c.id) ? 'This player is already on that team' : T.ro.length >= ROSTER_MAX ? 'The roster is full. Release someone first' : capRoom() < cardPay(c) ? `You need ${money(cardPay(c))} of cap room` : ''; }
function joinClub(c) {
  if (whyNot(c) || !useCard(c.id)) return null; const T = me(), p = mkStar({ n: c.n, p: c.p, no: c.no, a: c.a, k: c.k, arch: c.arch }, c.r, { cid: c.id, cj: 1, m: 90, cd: 100, inj: 0 }); if (c.big) beBig(p);
  p.a = Math.min(p.a, 26); p.c = { s: cardPay(c), y: 4 }; const o = T.ro.find(q => q.no === p.no); if (o) { const u = new Set(T.ro.map(q => q.no)); let n = 1; while (u.has(n)) n++; o.no = n; } T.ro.push(p); news(`${c.n} signs with the ${TI(L.user).name} for good!`); Save.write(); return p;
}
Object.assign(Scr, {
  /* ---- the index ---- */
  idxHtml() {
    const B = Bank.get(), ix = B.ix = B.ix || {}, all = CARDS.length, got = Bank.count(), cnt = s => s.cs.filter(c => Bank.seen(c.id)).length, f = this.ixs && SETS.find(s => s.id === this.ixs);
    if (f) { const n = cnt(f); return `<div class="ixg"><div class="row"><button class="b s" data-ix="">All sets</button><h2>${esc(f.n)}</h2><span class="tag ${n === f.cs.length ? 'y' : ''}">${n} of ${f.cs.length}</span></div><div class="pcs mt">${f.cs.slice().sort((a, b) => b.r - a.r).map(c => cardEl(c, { own: !!Bank.seen(c.id), n: B.k[c.id] })).join('')}</div></div>`; }
    const box = s => { const n = cnt(s), full = n === s.cs.length, best = s.cs.slice().sort((a, b) => b.r - a.r).slice(0, 4); return `<div class="ixs ${full ? 'full' : ''}" style="--c1:${s.I ? s.I.c1 : { L: '#6a2fc0', C: '#c4541a', X: '#17805a' }[s.kind]}"><button class="ixo" data-ix="${s.id}" aria-label="Open ${esc(s.n)}">${s.I ? `<img src="${helmURL(s.I)}" alt="">` : pxI({ L: 'crown', C: 'cap', X: 'star' }[s.kind], '#ffd23e', '#fff', '#17131f')}<span><b>${esc(s.n)}</b><i>${n} of ${s.cs.length}</i><em class="pbar"><u style="width:${n / s.cs.length * 100}%"></u></em></span></button>${full ? (ix[s.id] ? '<small class="ixr">Set complete</small>' : `<button class="b s p" data-ic="${s.id}">Claim ${coinS(s.v)}</button>`) : `<small class="ixr">Finish it for ${coinS(s.v)}</small>`}</div>`; };
    return `<div class="ixg"><div class="ixh"><div><h2>${got} of ${all} players found</h2><p>Every player you pull stays in the index, even after you sign the card to a franchise.</p></div><em class="pbar big"><u style="width:${got / all * 100}%"></u></em></div>${[['L', 'All-time greats'], ['C', 'College greats'], ['X', 'Secrets'], ['S', 'Current teams']].map(([k, n]) => `<h3 class="ixt">${n}</h3><div class="ixl">${SETS.filter(s => s.kind === k).map(box).join('')}</div>`).join('')}</div>`;
  },
  idxOn() { this.on('[data-ix]', d => { this.ixs = d.ix; Snd.play('move'); this.packs('index'); $('#screen').scrollTop = 0; }); this.on('[data-ic]', d => { const s = SETS.find(x => x.id === d.ic), B = Bank.get(); if (B.ix[s.id]) return; B.ix[s.id] = 1; Bank.add(s.v); Snd.play('fanfare'); UI.toast(`${s.n} complete: +${s.v} coins`); this.packs('index'); }); this.on('[data-cd]', d => { Snd.play('ok'); this.card(d.cd); }); },
  /* ---- sign a card for good ---- */
  signCard(c, inHub) {
    const run = () => {
      const w = whyNot(c), I = TI(L.user), n = Bank.own(c.id); if (w) { Snd.play('bad'); return UI.toast(w); }
      UI.mc = null; UI.modal(`<div class="sgn"><div>${cardEl(c)}</div><div><p><b>${esc(c.n)}</b> joins the ${esc(I.city)} ${esc(I.name)} on a 4 year deal at ${money(cardPay(c))} a year.</p><p class="warn"><b>This is permanent.</b> The card leaves your collection and you cannot get it back, even if you release or trade the player.${n > 1 ? ` You have ${n} copies, so ${n - 1} will be left.` : ''}</p><div class="row mt"><button class="b p" id="sgy">Sign for good</button><button class="b" id="sgn">Keep the card</button></div></div></div>`, { t: 'Add to your franchise?', I, w: 620, close: inHub ? undefined : () => this.packs('coll') });
      $('#sgn').onclick = () => { Snd.play('back'); UI.closeModal(); }; $('#sgy').onclick = () => { const p = joinClub(c); if (!p) return; UI.mc = null; UI.closeModal(); Snd.play('fanfare'); Snd.play('bigcheer'); if (inHub) this.hub(); else this.packs('coll'); this.reveal(p, 'Yours for good. The card has left your collection.', 'Welcome to the team'); };
    };
    if (inHub) return run(); const ss = Save.slots().map((m, i) => m && { m, i }).filter(Boolean); if (!ss.length) { Snd.play('bad'); return UI.toast('Start a franchise first, then come back'); }
    const go = i => { if (Save.load(i)) run(); }; if (ss.length === 1) return go(ss[0].i);
    UI.mc = null; UI.modal(`<p>Which franchise gets ${esc(c.n)}?</p><div class="opts">${ss.map(({ m, i }) => `<button class="b" data-sl="${i}">${esc(m.nm)}<small>Season ${m.yr}, ${m.w}-${m.l}</small></button>`).join('')}</div>`, { t: 'Pick a franchise', w: 480, close: () => this.packs('coll') }); $$('#modal [data-sl]').forEach(b => b.onclick = () => go(+b.dataset.sl));
  },
  cardJoinHtml() {
    const on = new Set(me().ro.map(p => p.cid).filter(Boolean)), f = this.cjf || 'All', ls = Object.keys(Bank.get().k).map(k => CARD[k]).filter(c => c && !on.has(c.id) && (f === 'All' || c.p === f)).sort((a, b) => TIER[b.t].i - TIER[a.t].i || b.r - a.r), n = this.cjn || 30;
    return `<p class="cjx" style="margin-bottom:14px">Add any player from your cards to this team for good. <b>The card leaves your collection and never comes back.</b> Card deals are cheap: ${money(4)} a year at most. You have ${money(capRoom())} of cap room and ${ROSTER_MAX - me().ro.length} open roster spots.</p><div class="tabs sub">${['All', ...POS].map(p => `<button data-cj="${p}" class="${p === f ? 'on' : ''}">${p}</button>`).join('')}</div>${ls.length ? `<div class="pcs">${ls.slice(0, n).map(c => `<div>${cardEl(c, { n: Bank.own(c.id) })}<button class="b s p" data-lg="${esc(c.id)}">Sign, ${money(cardPay(c))}</button></div>`).join('')}</div>${ls.length > n ? '<div class="mt"><button class="b" id="cjm">Show more</button></div>' : ''}` : '<div class="pn"><h3>No cards to sign here</h3><p>Open packs from the main menu. Coins come from every game you play.</p></div>'}`;
  },
  cardJoinOn() { this.on('[data-cj]', d => { this.cjf = d.cj; this.cjn = 30; Snd.play('move'); this.hub('office'); }); this.on('[data-lg]', d => this.signCard(CARD[d.lg], 1)); const m = $('#cjm'); if (m) m.onclick = () => { this.cjn = (this.cjn || 30) + 40; const y = $('#screen').scrollTop; this.hub('office'); $('#screen').scrollTop = y; }; },
  /* ---- codes that only pay coins ---- */
  moneyShow(code) {
    const B = Bank.get(); Bank.save(); const N = code.cd.c; this.set(`<div class="opn fin mny" style="--tc:#ffd23e"><div class="rays"></div><h1>${esc(code.cd.n)}!</h1><div class="mnc">${coinS(0)}</div><p class="cdw">${N.toLocaleString('en-US')} coins are yours. Spend them well.</p><div class="row"><button class="b p" id="dn">Go to packs</button></div><div class="rain">${[...Array(28)].map((_, i) => `<i style="left:${(i * 37) % 100}%;animation-delay:${(i * .13) % 2.2}s;animation-duration:${1.6 + (i % 5) * .25}s"></i>`).join('')}</div></div>`);
    Snd.play('fanfare'); let k = 0; const id = setInterval(() => { const e = $('.mnc'); if (!e) return clearInterval(id); k = Math.min(1, k + .03); e.innerHTML = coinS(Math.round(N * (1 - Math.pow(1 - k, 3)))); if (Math.round(k * 100) % 9 < 3) Snd.play('coin'); if (k >= 1) { clearInterval(id); Snd.play('level'); } }, 50); $('#dn').onclick = () => { Snd.play('back'); this.packs('shop'); };
  }
});
