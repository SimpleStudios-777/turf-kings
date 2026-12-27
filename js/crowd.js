'use strict';
/* ---------- the people in the stands ----------
   Every fan is a real character model: 24 different people are photographed from five sides in four poses, once per
   stadium, and the stands are filled with those pictures. Fans sit, clap, jump, hold up signs and do the wave. */
const Fans = {
  N: 24, PO: ['sit', 'fanclap', 'fanup', 'fanwave'], COL: 32, ROW: 16, CW: 1.7, CH: 3.4,
  init() {
    const s = this.s = new THREE.Scene(); this.hm = new THREE.HemisphereLight(0xffffff, 0x556655, 1.6); this.sn = new THREE.DirectionalLight(0xffffff, 2.4); this.sn.position.set(2.4, 5, 4); s.add(this.hm, this.sn);
    this.rig = new Rig(s, this.N, .42, 512); this.rig.n = this.N; this.rig.U.uRim.value = .1; this.pr = new THREE.Group(); s.add(this.pr); const t = 12 * RAD, u = this.u = new V3(0, Math.cos(t), -Math.sin(t)), b = new V3(0, Math.sin(t), Math.cos(t));
    const c = this.c = new THREE.OrthographicCamera(0, this.COL * this.CW, 0, -this.ROW * this.CH, 1, 60); c.up.copy(u); c.position.copy(b).multiplyScalar(30); c.lookAt(0, 0, 0); c.updateMatrixWorld();
  },
  target() { const w = [1536, 2048, 2048][OPT.quality]; if (this.rt && this.rt.width === w) return; if (this.rt) this.rt.dispose(); this.rt = new THREE.WebGLRenderTarget(w, w, { samples: 4, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter, magFilter: THREE.LinearFilter, colorSpace: THREE.SRGBColorSpace, anisotropy: 2 }); this.rt.texture.colorSpace = THREE.SRGBColorSpace; },
  person(i, h, a, R, wx) { // dress fan i: 0-16 home, 17-19 neutral, 20-23 visitors
    const rg = this.rig, T = i > 19 ? a : h, w = R(), P = (k, c) => rg.put(i, k, c), pk = l => l[Math.floor(R() * l.length)], sk = [0, 1, 2, 3, 4, 5, 1, 4][i % 8], hair = [2, 6, 3, 1, 5, 10, 4, 2, 8, 6, 9, 0][(i * 5 + 2) % 12], cold = wx === 'snow', wet = wx === 'rain', l = coachLook({ n: 'fan' + i, sk, hair, hc: [0, 1, 4, 2, 5, 0, 3, 6][(i * 3) % 8], beard: hair === 6 || hair === 10 ? 0 : [0, 1, 0, 3, 0, 4, 2, 0][i % 8], hat: 0, hs: 0, bd: i % 3, out: 0 }, T); rg.look(i, l); const jeans = pk(['#39507e', '#2b3a5c', '#4b5a6e', '#24262e', '#8a7a5c']); P('slack', jeans); P('shoe', pk(['#f1f1ee', '#22222a', T.c1])); P('coatT', null); P('belt', null); P('ring', null);
    const kind = i > 16 && i < 20 ? 3 : [0, 0, 1, 2, 0, 4, 0, 1, 0, 1, 5, 0, 0, 2, 0, 1, 0][i % 17], S = SKIN[sk], tee = (c, t) => { P('coat', c); P('coatA', null); P('coatF', null); P('sleeve', c); P('cuff', t); P('arm', S); P('fore', S); }, jac = (c, t) => { P('coat', c); P('coatA', c); P('coatF', c); P('coatT', t); };
    if (cold || wet && i % 2) jac(wet ? pk(['#f2d24b', '#dfe8ee', T.c1]) : kind === 3 ? pk(['#4a5060', '#7a5a44', '#2f4a44']) : i % 3 ? T.c1 : T.c2, kind === 3 ? '#d8dbe2' : T.c2); else if (kind === 0) tee(T.c1, T.c2); else if (kind === 1) jac(T.c1, T.c2); else if (kind === 2) tee(T.c2, T.c1); else if (kind === 3) tee(pk(['#f1efe8', '#8d929e', '#31353f', '#c9b48a']), '#c9ccd4'); else if (kind === 4) { P('coat', T.c1); P('coatA', null); P('coatF', null); P('arm', T.c1); P('fore', T.c1); P('skin', mixc(S, T.c1, .55)); } else { jac('#2a2c36', '#3a3d48'); P('gScf', T.c1); P('gScfB', T.c2); }
    if (!cold && (kind === 0 || kind === 2) && PAL.jersey !== undefined) { const K = rg.sk[i]; K.num = true; const no = [12, 87, 15, 4, 10, 80, 99, 1, 52, 23][i % 10], c = rg._c, bg = kind ? T.c2 : T.c1, ink = cdist(kind ? T.c1 : T.c2, bg) > 110 ? (kind ? T.c1 : T.c2) : inkOn(bg); rg.uonum.setXY(i, no % 10 * .1, 1 - ((no / 10 | 0) + 1) / 11); rg.m.num.setColorAt(i, c.set(ink)); c.set(ink); rg.ocnum.setXYZ(i, c.r, c.g, c.b); rg.uonum.needsUpdate = rg.ocnum.needsUpdate = rg.m.num.instanceColor.needsUpdate = true; }
    if (cold || i % 6 === 4) { for (const k of ['hAfro', 'hCurl', 'hRows', 'hMohawk', 'hTop', 'hShort', 'hBun']) P(k, null); P('gBean', T.c1); P('gBeanB', T.c2); P('gPomB', '#f7f7f3'); } else if (i % 5 === 0) { for (const k of ['hAfro', 'hCurl', 'hRows', 'hMohawk', 'hTop', 'hShort', 'hBun']) P(k, null); P('hBuzz', HAIRC[1]); P('cap', T.c1); P('capB', T.c2); } void w;
  },
  props(h, a) {
    this.pr.traverse(m => { if (m.geometry) m.geometry.dispose(); if (m.material) { if (m.material.map) m.material.map.dispose(); m.material.dispose(); } }); this.pr.clear(); this.P = []; const L = c => new THREE.MeshLambertMaterial({ color: c });
    const foam = (i, t) => { const g = new THREE.Mesh(mergeGeo([box(.42, .46, .16, 0, .26, 0), box(.15, .5, .15, .02, .7, 0), xf(new THREE.SphereGeometry(.09, 8, 6), .02, .95, 0), box(.13, .26, .14, -.24, .34, 0, 0, 0, .5)]), L(mixc(t.c2, '#ffffff', .1))); this.P.push([i, 'foam', g]); this.pr.add(g); };
    const sign = (i, t, tx) => { const m = L('#ffffff'); m.map = canvasTex(256, 128, (g, W, H) => { g.fillStyle = '#fbf6e6'; g.fillRect(0, 0, W, H); g.fillStyle = t.c1; g.fillRect(0, 0, W, 10); g.fillRect(0, H - 10, W, 10); g.fillStyle = lum(t.c1) > .75 ? '#17131f' : t.c1; g.textAlign = 'center'; g.textBaseline = 'middle'; let f = 84; do g.font = `${f}px ${PXF}`; while (g.measureText(tx).width > W - 24 && (f -= 4) > 20); g.fillText(tx, W / 2, H / 2 + 3); }); const g = new THREE.Mesh(new THREE.PlaneGeometry(1.6, .8), m), k = new THREE.Mesh(new THREE.PlaneGeometry(1.6, .8).rotateY(Math.PI), L('#c9a878')); g.add(k); this.P.push([i, 'sign', g]); this.pr.add(g); };
    const flag = (i, t) => { const g = new THREE.Mesh(mergeGeo([box(.05, 1.5, .05, 0, .5, 0)]), L('#d9dbe2')), k = new THREE.Mesh(box(.95, .6, .03, .5, .95, 0), L(t.c1)), q = new THREE.Mesh(box(.95, .2, .04, .5, .95, 0), L(t.c2)); g.add(k, q); this.P.push([i, 'flag', g]); this.pr.add(g); };
    foam(6, h); foam(12, h); sign(9, h, 'GO ' + h.ab); sign(14, h, 'LOUDER!'); flag(2, h); foam(21, a); sign(23, a, a.ab + '!');
  },
  shoot(r, h, a, P, wx) { // one photo session: every fan, pose and side in one picture
    if (!this.s) this.init(); this.target(); const R = seeded((h.ab || h.name) + wx), rg = this.rig; this.hm.color.set(P.hs); this.hm.groundColor.set(P.hg).lerp(new C3('#8a8894'), .5); this.hm.intensity = P.hi * 1.08; this.sn.color.set(P.sun); this.sn.intensity = P.si * .86; rg.U.uSky.value.set(P.sun).lerp(new C3(P.bot), .45).multiplyScalar(.7);
    for (let i = 0; i < this.N; i++) this.person(i, h, a || h, R, wx); this.props(h, a || h); const o0 = r.getRenderTarget(), ac = r.autoClear, sh = r.shadowMap.autoUpdate, cc = r.getClearColor(new C3()), ca = r.getClearAlpha(); r.shadowMap.autoUpdate = false; r.setRenderTarget(this.rt); r.setClearColor(0, 0); r.clear(); r.autoClear = false; const v = new V3();
    for (let p = 0; p < 4; p++) for (let y = 0; y < 5; y++) {
      for (let i = 0; i < this.N; i++) { const n = (p * 5 + y) * this.N + i, X = (n % this.COL + .5) * this.CW, Y = -(Math.floor(n / this.COL) + 1) * this.CH + .16; rg.sk[i].first = true; rg.pose(i, { x: X, y: Y * this.u.y, z: Y * this.u.z, f: -y * Math.PI / 4, an: this.PO[p], at: i * .37 + .2, ph: i, sp: 0 }, 1); }
      rg.flush(); rg.face(0, 0, 0, 1, 0); for (let i = 0; i < this.N; i++) rg.face(i, p > 1 ? .9 : p ? .35 : 0, p > 1 ? .5 : .1, 1, 0);
      for (const [i, k, g] of this.P) { g.visible = p > 0 && !(k === 'flag' && p === 1); if (!g.visible) continue; rg.hand(i, 0, v); const f = -y * Math.PI / 4; if (k === 'sign') { const w = v.clone(); rg.hand(i, 1, v); v.add(w).multiplyScalar(.5); v.y += p > 1 ? .3 : .2; v.x += Math.sin(f) * .14; v.z += Math.cos(f) * .14; } if (k === 'sign') { const m = g.material, t = g.userData.t || (g.userData.t = m.map); const w = y ? null : t; if (m.map !== w) { m.map = w; m.needsUpdate = true; } } g.position.copy(v); g.rotation.set(0, f, k === 'foam' && p > 1 ? .12 : 0); }
      r.render(this.s, this.c);
    }
    r.setRenderTarget(o0); r.autoClear = ac; r.shadowMap.autoUpdate = sh; r.setClearColor(cc, ca); return this.rt.texture;
  },
  mat() {
    return this.m || (this.m = new THREE.ShaderMaterial({ fog: true, uniforms: { ...THREE.UniformsUtils.clone(THREE.UniformsLib.fog), map: { value: null }, uT: { value: 0 }, uE: { value: 0 }, uW: { value: 0 }, uK: { value: 1 } }, vertexShader: `attribute vec4 iP,iC;uniform float uT,uE,uW;varying vec2 vU;varying float vS;
#include <fog_pars_vertex>
void main(){vec3 w=iP.xyz;vec2 d=cameraPosition.xz-w.xz;float l=max(.001,length(d));d/=l;float rel=atan(d.x,d.y)-iP.w;rel=mod(rel+3.14159265,6.2831853)-3.14159265;float yw=floor(abs(rel)/.78539816+.5);
float h=abs(iC.y),h2=fract(h*57.31),out_=step(iC.y,-.5);h=fract(h);float sp=5.+h2*4.,wv=smoothstep(.86,1.,sin(atan(w.z*1.7,w.x)-uT*1.25))*uW,e=uE*1.15+wv*1.4,up=step(h,e-.12)*(1.-out_),ps=step(.8,fract(h*13.7+floor(uT*.11+h*9.)*.31));
float cl=floor(fract(uT*(1.1+h2)+h*7.)*2.);ps=mix(max(ps,out_),2.+cl,up);
w.y+=up*abs(sin(uT*sp+h*40.))*(.1+.34*h2)*min(1.,e);w.xz+=vec2(-d.y,d.x)*sin(uT*(1.+h2)+h*30.)*.035;
vec3 rt=vec3(d.y,0.,-d.x),cu=vec3(viewMatrix[0][1],viewMatrix[1][1],viewMatrix[2][1]),u=normalize(mix(vec3(0.,1.,0.),cu,.45));
w+=(rt*position.x*1.7+u*(position.y*3.4-.16))*iC.z;float n=(ps*5.+yw)*24.+iC.x,x=mod(n,32.),y=floor(n/32.);vec2 q=vec2(rel<0.&&yw>.5?.5-position.x:.5+position.x,position.y);q=clamp(q,vec2(.012),vec2(.988));vU=vec2((x+q.x)/32.,1.-(y+1.-q.y)/16.);vS=iC.w;
vec4 mvPosition=viewMatrix*vec4(w,1.);gl_Position=projectionMatrix*mvPosition;
#include <fog_vertex>
}`, fragmentShader: `uniform sampler2D map;uniform float uK;varying vec2 vU;varying float vS;
#include <fog_pars_fragment>
void main(){vec4 c=texture2D(map,vU);if(c.a<.42)discard;gl_FragColor=vec4(c.rgb/c.a*vS*uK,1.);
#include <colorspace_fragment>
#include <fog_fragment>
}` }));
  }
};
Object.assign(POSES, {
  fanclap(T, t) { T[7] = T[10] = -1.15; T[9] = T[12] = -1.05; T[8] = -.2; T[11] = .2; T[17] = .08; T[4] = .03; return 40; },
  fanup(T, t) { const k = Math.sin(t * 9) * .18; T[7] = T[10] = -2.85; T[8] = .3 + k; T[11] = -.3 + k; T[9] = -.25; T[12] = -.2; T[17] = .14; T[6] = -.12; return 40; },
  fanwave(T, t) { const k = Math.sin(t * 7) * .25; T[7] = -2.6; T[8] = .62 + k; T[9] = -.5; T[10] = -2.95; T[11] = -.12 - k; T[12] = -.1; T[17] = .2; T[2] = k * .3; T[13] = -.25; T[14] = .4; T[6] = -.1; return 40; }
});

World.fanChunk = function (G, L) {
  const g = new THREE.InstancedBufferGeometry(), P = new Float32Array(L.length * 4), C = new Float32Array(L.length * 4), b = new THREE.Box3(), v = new V3(); L.forEach((o, i) => { P.set(o.slice(0, 4), i * 4); C.set(o.slice(4), i * 4); b.expandByPoint(v.set(o[0], o[1], o[2])); }); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array([-.5, 0, 0, .5, 0, 0, .5, 1, 0, -.5, 1, 0]), 3)); g.setIndex([0, 1, 2, 0, 2, 3]); g.setAttribute('iP', new THREE.InstancedBufferAttribute(P, 4)); g.setAttribute('iC', new THREE.InstancedBufferAttribute(C, 4)); g.instanceCount = L.length; b.expandByScalar(3); g.boundingSphere = b.getBoundingSphere(new THREE.Sphere()); const q = new THREE.Mesh(g, Fans.mat()); q.keep = 1; G.add(q); return q;
};
// people on the plaza and at the tailgates: always on their feet
World.fanMesh = function (G, L, tod) { const b = {}; for (const [x, y, z, f] of L) { const k = (x > 0 ? 1 : 0) + (z > 0 ? 2 : 0); (b[k] = b[k] || []).push([x, y, z, f, chance(.12) ? ri(20, 23) : ri(0, 19), -1 - Math.random(), chance(.1) ? .72 : rnd(.86, .96), tod === 'night' ? .62 : .95]); } for (const k in b) this.fanChunk(G, b[k]); };

World.crowd = function (G, path, seg, decks, h, a, dens, fill) {
  const chunks = {}, all = [], sun = this.P.pos, sl = hyp(sun[0], sun[2]) || 1, step = .98 / Math.max(.3, dens); this.aisle = []; let D = 0, c0;
  path.forEach((A, i) => { A.d0 = D; const B = path[(i + 1) % path.length]; D += hyp(B.x - A.x, B.z - A.z); });
  decks.forEach(([p, n], di) => { for (let k = 0; k < n; k++) { const y = p[2 + k * 2][1], of = p[2 + k * 2][0] - .62; let d = rnd(.6); for (let i = 0; i < path.length; i++) { if (!seg(i)) continue; const A = path[i], B = path[(i + 1) % path.length], ax = A.x + A.nx * of, az = A.z + A.nz * of, bx = B.x + B.nx * of, bz = B.z + B.nz * of, l = hyp(bx - ax, bz - az), fl = hyp(B.x - A.x, B.z - A.z); for (; d < l; d += step) {
    const u = d / l, at = A.d0 + u * fl, q = (at % 15.5 + 15.5) % 15.5; if (q < 1.15 || !chance(fill)) continue; const x = ax + (bx - ax) * u, z = az + (bz - az) * u, nx = lerp(A.nx, B.nx, u), nz = lerp(A.nz, B.nz, u), aw = x > 30 && z > 10 || chance(.025), c = aw ? ri(20, 23) : chance(.12) ? ri(17, 19) : (c0 = ri(0, 16)) === 9 || c0 === 14 || c0 === 2 ? (chance(.35) ? c0 : ri(0, 1)) : c0, kid = chance(.09), sh = clamp(.9 + (nx * -sun[0] + nz * -sun[2]) / sl * -.1, .74, 1.02) * (di ? .96 : 1) * (1 - .16 * (k / n)) * rnd(.93, 1.05); const o = [x, y, z, Math.atan2(-nx, -nz), c, Math.random(), kid ? .56 : rnd(.68, .76), sh]; all.push(o); (chunks[Math.floor(i / 6)] = chunks[Math.floor(i / 6)] || []).push(o); } d -= l; } } });
  const m = Fans.mat(); m.uniforms.map.value = Fans.shoot(this.r, h, a, this.P, this.wx); m.uniforms.uK.value = this.P.fl > .8 ? .92 : 1; this.crU = m.uniforms; this.crowdN = all.length;
  for (const k in chunks) this.fanChunk(G, chunks[k]);
  // camera flashes
  const fl = [], N = 200; for (let i = 0; i < N; i++) { const o = pick(all); if (o) fl.push(o[0], o[1] + 1.3, o[2]); } const fg = new THREE.BufferGeometry(); fg.setAttribute('position', new THREE.Float32BufferAttribute(fl, 3)); this.flM = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { uT: this.crU.uT, uE: this.crU.uE }, vertexShader: 'uniform float uT,uE;varying float a;void main(){float h=fract(sin(dot(position.xz,vec2(12.98,78.2)))*43758.5);float k=floor(uT*9.+h*90.);a=step(.985-uE*.05,fract(sin(k*12.7+h*311.)*4375.));vec4 p=modelViewMatrix*vec4(position,1.);gl_Position=a>0.?projectionMatrix*p:vec4(2.,2.,2.,1.);gl_PointSize=a*900./-p.z;}', fragmentShader: 'varying float a;void main(){vec2 q=gl_PointCoord-.5;float d=length(q);float s=smoothstep(.5,0.,d);s=s*s*.8+smoothstep(.06,0.,min(abs(q.x),abs(q.y)))*s;gl_FragColor=vec4(vec3(1.),s*a);}' }); const pt = new THREE.Points(fg, this.flM); pt.frustumCulled = false; G.add(pt);
};
