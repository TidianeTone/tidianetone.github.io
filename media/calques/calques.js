/* The layers of four drawings. At rest, only the finished ones; under the pointer, the way each one came to be. D.p: the sheet that gathers every figure of the second drawing; it only exists flat, the 3D timelapse stops at the last figure. Each sheet was made out of the one before: turned, shrunk, mirrored, pasted.
   Those gestures were measured on the real layers (work/calques.py); the ink replays them, grain by grain. */
const PAPIER = [194 / 255, 194 / 255, 196 / 255], sheets = [];
const TEINTES = [[.45, .42, 1], [.76, .36, .92], [1, .42, .58], [1, .76, .4]];   /* indigo, plum, rose, amber: the older the sheet, the colder */
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), lisse = (a, b, x) => { x = clamp((x - a) / (b - a)); return x * x * (3 - 2 * x); }, mix = (a, b, t) => a + (b - a) * t;

const VUE = `#version 300 es
precision highp float; uniform vec4 uCam; uniform vec2 uRot; uniform float uPx; uniform vec4 uSouris;
vec4 vue(vec3 p){ p=vec3(p.x-uCam.x,uCam.y-p.y,p.z); float c=cos(uRot.x),s=sin(uRot.x); p=vec3(c*p.x+s*p.z,p.y,c*p.z-s*p.x); c=cos(uRot.y);s=sin(uRot.y); p=vec3(p.x,c*p.y-s*p.z,c*p.z+s*p.y);
  float w=1.-p.z/(uCam.z*2.6); return w<.12?vec4(9.,9.,9.,1.):vec4(p.x*2./(uCam.z*uCam.w),p.y*2./uCam.z,0.,w); }
float trou(vec2 p){ return uSouris.w*(1.-smoothstep(.35,1.,distance(p,uSouris.xy)/uSouris.z)); }
`;
const ENCRE = `vec4 encre(vec4 t,vec3 teinte,float nuit,float f){ float d=t.a*clamp(1.25-dot(t.rgb,vec3(.333))*1.6,0.,1.); return mix(vec4(t.rgb*t.a,t.a),vec4(teinte*d*1.25,0.),nuit)*f; }`;
const PROG = {
  feuille: [VUE + `in vec2 p; uniform vec4 uB; uniform vec2 uDec; uniform float uZ; out vec2 uv,q; void main(){ uv=p; q=uB.xy+p*uB.zw; gl_Position=vue(vec3(q+uDec,uZ)); }`,
    `#version 300 es
precision highp float; in vec2 uv,q; uniform sampler2D A; uniform vec3 uTa; uniform float uNuit,uF; uniform vec4 uSouris; out vec4 o; ${ENCRE}
void main(){ float h=uSouris.w*(1.-smoothstep(.35,1.,distance(q,uSouris.xy)/uSouris.z)); o=encre(texture(A,uv),uTa,uNuit,uF*(1.-h)); }`],
  grain: [VUE + `in vec2 p; uniform sampler2D A,B; uniform vec4 uBa,uBb,uL,uC; uniform vec2 uD,uDec; uniform float uT,uF,uNuit,uZ,uTaille,uTemps; uniform int uMode; uniform vec3 uTa,uTb; out vec4 v; ${ENCRE}
float hash(float n){ return fract(sin(n*12.9898)*43758.5453); }
vec4 lit(sampler2D s,vec4 b,vec2 p){ vec2 u=(p+.5-b.xy)/b.zw; return any(lessThan(u,vec2(0.)))||any(greaterThan(u,vec2(1.)))?vec4(0.):textureLod(s,u,0.); }
vec2 vent(vec2 p){ return vec2(sin(p.y*.011+uTemps*.7)+sin(p.y*.027-p.x*.008+1.7),cos(p.x*.012-uTemps*.6)+sin(p.x*.023+p.y*.009+4.1)); }
/* uMode 0: seeded on the old sheet, 1: seeded on the new one, 2: ink that appears, 3: ink left behind, 4: at rest under the pointer */
void main(){ float id=float(gl_VertexID),h=hash(id),g=hash(id+.37),traine=step(.8,g),t=clamp(uT*1.42-mix(.05*h,.12+.3*h,traine),0.,1.); t=t*t*(3.-2.*t);
  float S=length(uL.xy),taille=1.,al=1.,z=0.; bool mir=uL.x*uL.w-uL.y*uL.z<0.; vec2 a=p,b=p,q=p; vec4 ca,cb;
  if(uMode<2){ if(uMode==0) b=mat2(uL.xy,uL.zw)*p+uD; else a=inverse(mat2(uL.xy,uL.zw))*(p-uD);
    vec2 r=a-uC.xy; float k=pow(S,t); if(mir){ float w=.5*atan(uL.y,uL.x),f=3.14159*t; vec2 e=vec2(cos(w),sin(w)),n=vec2(-e.y,e.x); float m=dot(r,n); q=(e*dot(r,e)+n*m*cos(f))*k; z=m*sin(f)*k; }
    else { float w=atan(uL.y,uL.x)*t,c=cos(w),s=sin(w); q=vec2(c*r.x-s*r.y,s*r.x+c*r.y)*k; }
    q+=mix(uC.xy,uC.zw,t); taille=uMode==0?k:k/S; float vol=sin(3.14159*t),li=.03+traine*pow(h,2.)*1.3; q+=vent(q+h*90.)*vol*li*46.; z+=vol*li*(h-.4)*190.;
    ca=lit(A,uBa,a); cb=lit(B,uBb,b); }
  else if(uMode==2){ float e=1.-t; q=p+vent(p+g*160.)*e*(10.+70.*g*g)+vec2(0.,-70.*e*h); z=e*(h-.3)*260.; al=t*t; ca=cb=lit(B,uBb,p); }
  else if(uMode==3){ q=p+vent(p+g*160.)*t*(8.+56.*g*g)+vec2(0.,t*t*(120.+230.*h)); z=t*(g-.5)*180.; al=(1.-t)*(1.-t); ca=cb=lit(A,uBa,p); }
  else { al=trou(p); ca=cb=lit(A,uBa,p); }
  vec2 d=q-uSouris.xy; float f=trou(q); q+=(normalize(d+.001)*(12.+66.*g*g)+vec2(-d.y,d.x)*.34*(h-.2)+vent(q*2.+h*60.)*13.)*f*(uMode==4?1.:.5); z+=f*g*70.;
  gl_Position=vue(vec3(q+uDec,uZ+z)); float s=taille*uTaille*uPx/gl_Position.w; gl_PointSize=max(s*1.35,1.4); al*=min(1.,s*s/(gl_PointSize*gl_PointSize)*1.9);
  v=encre(mix(ca,cb,t),mix(uTa,uTb,t),uNuit,uF*al*mix(1.,.6,uNuit)); if(uF*al*max(ca.a,cb.a)<.004) gl_Position=vec4(9.,9.,9.,1.); }`,
    `#version 300 es
precision mediump float; in vec4 v; out vec4 o; void main(){ vec2 c=gl_PointCoord*2.-1.; o=v*(1.-smoothstep(.55,1.15,dot(c,c))); }`],
  fil: [VUE + `in vec3 p; in vec3 c; uniform float uU,uV,uF,uG; out vec4 v; void main(){ gl_Position=vue(vec3(p.xy,(p.z-uV)*uG)); v=vec4(c*uF*(.16+.84*exp(-abs(p.z-uU)*1.5)),0.); }`,
    `#version 300 es
precision mediump float; in vec4 v; out vec4 o; void main(){ o=v; }`]};

/* a sheet: its picture, and the map of where its ink is */
function feuille(D, k) {
  return sheets[k] ??= (async () => {
    const lien = new URL(k + '.webp', import.meta.url), r = await fetch(lien).catch(() => new Promise(f => setTimeout(f, 900)).then(() => fetch(lien))); if (!r.ok) throw new Error(`calque ${k}: ${r.status}`);
    const im = await createImageBitmap(await r.blob()), [x, y, w, h] = D.e[k].b, c = new OffscreenCanvas(w, h).getContext('2d', {willReadFrequently: true}); c.drawImage(im, 0, 0);
    const d = c.getImageData(0, 0, w, h).data, m = new Uint8Array(w * h); let n = 0; for (let i = 0; i < m.length; i++) if (d[i * 4 + 3] > 15) { m[i] = 1; n++; }
    const p = new Int16Array(n * 2); for (let i = 0, j = 0; i < m.length; i++) if (m[i]) { p[j++] = x + i % w; p[j++] = y + (i / w | 0); }
    return {im, p, x, y, w, h, a: (X, Y) => { X = Math.round(X) - x; Y = Math.round(Y) - y; return X >= 0 && Y >= 0 && X < w && Y < h && m[Y * w + X]; }};
  })().catch(e => { sheets[k] = undefined; throw e; });
}
const pres = (f, x, y) => f.a(x, y) || f.a(x + 2, y) || f.a(x - 2, y) || f.a(x, y + 2) || f.a(x, y - 2);

/* from one sheet to the next: which grains travel, which appear, which stay behind */
export function passage(A, B, gestes, max) {
  const lots = [], part = Math.min(1, max / ((A.p.length + B.p.length) / 2)), tri = i => part === 1 || (Math.imul(i, 2654435761) >>> 0) / 4294967296 < part, prisA = new Uint8Array(A.p.length / 2), prisB = new Uint8Array(B.p.length / 2);
  for (const [a, b, c, d, e, f] of gestes) {
    const det = a * d - b * c, reduit = Math.abs(det) < 1, q = []; let x = 0, y = 0;
    for (let i = 0; i < prisA.length; i++) { const X = A.p[2 * i], Y = A.p[2 * i + 1]; if (!pres(B, a * X + c * Y + e, b * X + d * Y + f)) continue; prisA[i] = 1; if (reduit && tri(i)) { q.push(X, Y); x += X; y += Y; } }
    for (let i = 0; i < prisB.length; i++) { const U = B.p[2 * i] - e, V = B.p[2 * i + 1] - f, X = (d * U - c * V) / det, Y = (a * V - b * U) / det; if (!pres(A, X, Y)) continue; prisB[i] = 1; if (!reduit && tri(i)) { q.push(B.p[2 * i], B.p[2 * i + 1]); x += X; y += Y; } }
    const n = q.length / 2; if (n) { x /= n; y /= n; lots.push({mode: reduit ? 0 : 1, p: q, L: [a, b, c, d], D: [e, f], C: [x, y, a * x + c * y + e, b * x + d * y + f]}); }
  }
  const reste = (P, pris) => { const q = []; for (let i = 0; i < pris.length; i++) if (!pris[i] && tri(i)) q.push(P[2 * i], P[2 * i + 1]); return q; };
  lots.push({mode: 2, p: reste(B.p, prisB)}, {mode: 3, p: reste(A.p, prisA)});
  return {lots: lots.filter(l => l.p.length), taille: 1 / Math.sqrt(part)};
}

/* cv: the canvas; R: the strip; o: {arret, calme, petit, ouvert(bool), change(group), dit(i, n), fini, halo} */
export default function monte(cv, R, D, o) {
  const gl = cv.getContext('webgl2', {premultipliedAlpha: true, antialias: false, powerPreference: 'high-performance'}); if (!gl) return null;
  const N = D.e.length, deb = D.s, dec = D.e.map(e => [877 - e.c[0], 620 - e.c[1]]), groupe = k => { let g = deb.length - 1; while (deb[g] > k) g--; return g; }, bout = g => (deb[g + 1] ?? N) - 1, max = o.petit ? 70000 : 230000, haut = g => bout(g) - (bout(g) === D.p), nb = g => haut(g) - deb[g];
  const teinte = k => { const g = groupe(k), x = (k - deb[g]) / nb(g) * 3, i = Math.min(2, x | 0); return TEINTES[i].map((c, j) => mix(c, TEINTES[i + 1][j], Math.min(1, x - i))); }, couleurs = D.e.map((_, k) => teinte(k));
  const prog = {}; for (const [n, src] of Object.entries(PROG)) {
    const p = gl.createProgram(); src.forEach((s, i) => { const h = gl.createShader(i ? gl.FRAGMENT_SHADER : gl.VERTEX_SHADER); gl.shaderSource(h, s); gl.compileShader(h); if (!gl.getShaderParameter(h, gl.COMPILE_STATUS) && !gl.isContextLost()) throw new Error(n + ': ' + gl.getShaderInfoLog(h)); gl.attachShader(p, h); });
    gl.bindAttribLocation(p, 0, 'p'); gl.bindAttribLocation(p, 1, 'c'); gl.linkProgram(p); const u = {}; for (let i = 0; i < gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); i++) { const a = gl.getActiveUniform(p, i); u[a.name] = [gl.getUniformLocation(p, a.name), a.type]; }
    prog[n] = v => { if (v) for (const k in v) { const l = u[k]; if (!l) continue; const x = v[k]; l[1] === gl.INT || l[1] === gl.SAMPLER_2D ? gl.uniform1i(l[0], x) : l[1] === gl.FLOAT ? gl.uniform1f(l[0], x) : gl[`uniform${x.length}fv`](l[0], x); } else gl.useProgram(p); };
  }
  const tampon = (d, n, type, pas = 0, off = 0) => { const a = gl.createVertexArray(), b = gl.createBuffer(); gl.bindVertexArray(a); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, d, gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, n, type, false, pas, 0); if (off) { gl.enableVertexAttribArray(1); gl.vertexAttribPointer(1, 3, type, false, pas, off); } return a; };
  const carre = tampon(new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]), 2, gl.FLOAT), T = [], G = [], F = [];   /* textures, grains, threads */
  gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);

  const pose = (k, f) => { const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, f.im); gl.generateMipmap(gl.TEXTURE_2D);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    const part = Math.min(1, max / (f.p.length / 2)), q = part === 1 ? f.p : f.p.filter((_, i) => (Math.imul(i >> 1, 2654435761) >>> 0) / 4294967296 < part); T[k] = {t, b: D.e[k].b, repos: tampon(q, 2, gl.SHORT), n: q.length / 2, taille: 1 / Math.sqrt(part)}; };
  function lie(k, A, B) {
    const p = passage(A, B, D.g[k], max); p.lots.forEach(l => { l.n = l.p.length / 2; if (l.mode < 2 && k + 1 !== D.p) { const v = [], ca = couleurs[k], cb = couleurs[k + 1], [a, b, c, d] = l.L, [e, f] = l.D, det = a * d - b * c;
        for (let i = 0; i < 110; i++) { const j = (Math.random() * l.n | 0) * 2; let x = l.p[j], y = l.p[j + 1]; if (l.mode) { const U = x - e, V = y - f; x = (d * U - c * V) / det; y = (a * V - b * U) / det; } v.push(x + dec[k][0], y + dec[k][1], k, ...ca, a * x + c * y + e + dec[k + 1][0], b * x + d * y + f + dec[k + 1][1], k + 1, ...cb); }
        F.push({k, a: tampon(new Float32Array(v), 3, gl.FLOAT, 24, 12), n: v.length / 6}); }
      l.a = tampon(new Int16Array(l.p), 2, gl.SHORT); l.p = null; }); G[k] = p; }
  const saut = {}, lieSaut = async (a, b) => { const c = a + '-' + b; if (saut[c]) return; saut[c] = {lots: [], taille: 1}; const A = await feuille(D, a), B = await feuille(D, b); if (!vivant()) return; const p = passage(A, B, [], max * .8); p.lots.forEach(l => { l.n = l.p.length / 2; l.a = tampon(new Int16Array(l.p), 2, gl.SHORT); l.p = null; }); saut[c] = p; reveil(); };   /* from one drawing to another: dust */
  const vivant = () => cv.isConnected && !gl.isContextLost(), souffle = () => new Promise(r => setTimeout(r, 12));
  async function charge() {      /* the picture on show first, then its neighbours, outwards */
    const file = [...Array(N).keys()].sort((a, b) => Math.abs(a - depart) - Math.abs(b - depart)); let i = 0;
    const un = async () => { while (i < file.length && vivant()) { const k = file[i++]; let f; try { f = await feuille(D, k); } catch (e) { console.warn(e.message); continue; } if (!vivant()) return; pose(k, f); reveil();
      for (const j of [k - 1, k]) if (j >= 0 && groupe(j) === groupe(j + 1) && T[j] && T[j + 1] && !G[j]) { G[j] = {lots: [], taille: 1}; const A = await feuille(D, j), B = await feuille(D, j + 1); await souffle(); if (!vivant()) return; lie(j, A, B); } } };
    await Promise.all([un(), un(), un()]); for (let g = 0; g < deb.length && vivant(); g++) await lieSaut(bout(g), bout((g + 1) % deb.length)); cv.dataset.pret = 1; reveil();
  }

  /* state. u: where we are among the sheets; ouv: how far apart they are */
  const depart = bout(D.d); let g = D.d, vol = null, coup = 0, conte = 0, recit = 0, plan = 0, seulO = 0, joue = false, u = depart, but = depart, ouv = 0, ouvre = 0, yaw = 0, pit = 0, byaw = 0, bpit = 0, tenu = null, main = false, libre = 0, t0 = 0, dort = true, vu = false, temps = 0, vite = 0, halo = 0, piv = depart, vieux = '', survol = [0, 0], attente = 4, sale = true;
  const souris = {x: 0, y: 0, f: 0, X: 0, Y: 0}, voile = D.e.map(() => 0), cam = {x: 877, y: 620, h: 1240};
  const cadre = (k, asp) => { const [x, y, w, h] = D.e[k].c, H = clamp(Math.max(h * (k === bout(groupe(k)) ? 1.4 : 1.28), w * 1.24 / asp), 790, 1900) * 1.1; return [x, y + H * .05, H]; };
  const reveil = () => { sale = true; if (dort && vu && vivant()) { dort = false; t0 = performance.now(); requestAnimationFrame(boucle); } };
  const touche = () => { libre = performance.now() + 7000; attente = .6; seulO = 0; reveil(); };

  /* to another drawing: the ink of the one falls to dust, the other settles */
  const vers = k => { k = clamp(k, 0, N - 1); const h = groupe(Math.round(k)); if (ouvre) k = Math.min(k, haut(h)); if (h === g) { but = k; return; } const b = Math.round(k), a = vol && vol.t < .5 ? vol.a : Math.round(u); if (a !== b) { vol = {a, b, t: 0}; lieSaut(a, b); } g = h; u = b; but = k; joue = false; o.change(g); };
  function boucle(ms) {
    if (!vivant()) return fin(); if (!vu) { dort = true; return; }
    const dt = Math.min(.05, (ms - t0) / 1000 || .016); t0 = ms; temps += dt; const arret = o.arret(), pret = cv.dataset.pret, seul = !arret && !o.calme && !main && !tenu && !ouvre && !coup, auto = seul && ms > libre && pret;
    if (vol) { vol.t += dt / (main ? .7 : 1.5); if (vol.t >= 1 || o.calme) vol = null; }
    if (auto && !vol && u === but) { attente -= dt; if (attente < 0) { if ((g === D.d || bout(g) === D.p) && !joue) { joue = true; bascule(true); seulO = 4.5; } else { attente = 6.5; vers(bout((g + 1) % deb.length)); } } }      /* nobody around: the finished drawings take turns, and the two main ones play their timelapse */
    if (conte && !vol && !main && u === but) { conte -= dt; if (conte <= 0) { conte = 0; if (but < haut(g)) { but++; conte = but < haut(g) ? .3 : 0; } } }      /* just opened: it tells its own story once, figure by figure */
    if (recit && (main || clavier || !conte && u === but)) recit = 0;
    if (seulO && (arret || !recit && u === but && (seulO -= dt) <= 0)) { bascule(false); attente = 2; }
    plan += (recit - plan) * (o.calme ? 1 : 1 - Math.exp(-dt * 2)); if (Math.abs(recit - plan) < .002) plan = recit;
    const e = but - u, vmax = conte || (ouvre && !main) ? 1.15 : Math.max(1.5, Math.abs(e) * (main ? 9 : 3.6)); u = o.calme ? but : u + clamp(e * (1 - Math.exp(-dt * (main ? 11 : 6))), -vmax * dt, vmax * dt); if (Math.abs(but - u) < .0015) u = but;
    const voulu = ouvre || (coup ? .5 : 0); ouv += (voulu - ouv) * (o.calme ? 1 : 1 - Math.exp(-dt * 4.2)); if (Math.abs(voulu - ouv) < .001) ouv = voulu;
    const r = o.calme ? 1 : 1 - Math.exp(-dt * 7), sway = ouvre && !tenu && !arret && !o.calme ? Math.sin(temps * .35) * .1 : 0, ty = ouvre ? byaw + sway + (nb(g) > 6 ? -.17 : 0) * (1 - plan) - plan * .45 : voulu ? .5 : o.calme ? 0 : survol[0] * .07, tp = ouvre ? bpit : voulu ? .1 : o.calme ? 0 : survol[1] * .05; yaw += (ty - yaw) * r; pit += (tp - pit) * r;
    souris.f *= Math.exp(-dt * 2.6); if (souris.f < .004) souris.f = 0; souris.x += (souris.X - souris.x) * (1 - Math.exp(-dt * 16)); souris.y += (souris.Y - souris.y) * (1 - Math.exp(-dt * 16));
    vite = mix(vite, dt, .05); let plie = false; const large = main || ouvre || clavier ? g : -1; deplie.forEach((v, i) => { const c = i === large || bout(i) === D.p ? 1 : 0; if (v !== c) { plie = true; deplie[i] = o.calme || Math.abs(c - v) < .004 ? c : v + (c - v) * (1 - Math.exp(-dt * 9)); } });
    const neuf = [u, ouv, plan, vol?.t, yaw.toFixed(4), pit.toFixed(4), souris.f, piv.toFixed(2), cv.clientWidth, cv.clientHeight].join(); if (sale || plie || neuf !== vieux || voile.some(v => v > 0 && v < 1)) { dessine(); R && frise(); } vieux = neuf;
    const calme = u === but && ouv === voulu && !vol && !conte && !recit && !seulO && plan === recit && !souris.f && !plie && Math.abs(ty - yaw) + Math.abs(tp - pit) < .0004 && !sway && !seul && !voile.some(v => v > .001 && v < .999); sale = false;
    if (calme) dort = true; else requestAnimationFrame(boucle);
  }

  const pas = () => mix(clamp((nb(g) > 6 ? 3700 : 2650) / nb(g), 250, 760), 880, plan) * ouv;      /* from one sheet to the next */
  function dessine() {
    const dpr = Math.min(devicePixelRatio || 1, o.petit ? 2 : 1.75), W = Math.round(cv.clientWidth * dpr), H = Math.round(cv.clientHeight * dpr); if (!W || !H) return; if (cv.width !== W || cv.height !== H) { cv.width = W; cv.height = H; }
    const asp = W / H, k = vol ? vol.a : Math.min(Math.max(deb[g], bout(g) - 1), u | 0), k2 = vol ? vol.b : k + 1, t = vol ? lisse(.02, .98, vol.t) : lisse(.14, .86, u - k), GR = vol ? saut[k + '-' + k2] : G[k], A = cadre(k, asp), B = cadre(k2, asp); gl.viewport(0, 0, W, H);
    const voulu = [0, 1, 2].map(i => mix(mix(A[i], B[i], t), mix((nb(g) > 6 ? [1000, 640, Math.max(2050, 3900 / asp)] : [877, 640, 1900])[i], [877, 640, mix(A[2], B[2], t) * 1.12][i], plan), ouv)); cam.x = voulu[0]; cam.y = voulu[1]; cam.h = voulu[2];
    const milieu = mix(u, mix((deb[g] + haut(g)) / 2, u, plan), ouv); piv = ouv < .02 ? milieu : piv + (milieu - piv) * .14; const jour = 1 - lisse(0, .42, ouv); gl.clearColor(PAPIER[0] * jour, PAPIER[1] * jour, PAPIER[2] * jour, jour); gl.clear(gl.COLOR_BUFFER_BIT);
    const nuit = lisse(0, .3, ouv), G0 = pas(), S = o.calme || ouv > .5 ? 0 : clamp(souris.f), com = {uCam: [cam.x, cam.y, cam.h, asp], uRot: [yaw, pit], uPx: H / cam.h, uSouris: [souris.x, souris.y, cam.h * .15, S], uNuit: nuit, A: 0, B: 1};
    const lie = tex => { gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, tex); }, ka = !T[k] ? 0 : 1 - lisse(.0, .13, t), kb = !T[k2] ? 0 : lisse(.87, 1, t), grains = GR?.lots.length && t > 0 && t < 1;
    if (ouv > .02) { prog.fil(); prog.fil({...com, uU: u, uV: piv, uG: G0, uF: .15 * lisse(.72, 1, ouv)}); for (const x of F) if (groupe(x.k) === g) { const f = recit ? lisse(.8, 1, u - x.k) : 1; if (!f) continue; prog.fil({uF: .15 * lisse(.72, 1, ouv) * f * mix(1, .5, plan)}); gl.bindVertexArray(x.a); gl.drawArrays(gl.LINES, 0, x.n); } }
    prog.feuille(); prog.feuille(com); gl.bindVertexArray(carre);
    const ordre = Math.cos(yaw) < 0 ? -1 : 1;
    for (let j = 0; j < N; j++) { const i = ordre > 0 ? j : N - 1 - j, membre = groupe(i) === g ? 1 : 0; voile[i] += (membre - voile[i]) * .12; if (Math.abs(membre - voile[i]) < .002) voile[i] = membre; if (!T[i]) continue;
      const net = i === k ? (grains ? ka : 1 - t) : i === k2 ? (grains ? kb : t) : 0, a = i === D.p || recit && i > k ? net : Math.max(net, voile[i] * .62 * lisse(bout(g) === D.p ? .52 : .1, .8, ouv) * mix(1, .55, clamp(Math.abs(i - u) / (5 - 3 * plan))));      /* while it plays, what is not born yet stays out of sight */ if (a < .004) continue;
      lie(T[i].t); prog.feuille({uB: T[i].b, uDec: dec[i].map(x => x * ouv), uZ: vol && ouv < .5 ? 0 : (i - piv) * G0, uF: a, uTa: couleurs[i]}); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); }
    prog.grain(); prog.grain({...com, uTemps: temps});
    if (grains) { lie(T[k].t); gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, T[k2].t); const fo = Math.min(1 - ka, 1 - kb);
      prog.grain({uBa: T[k].b, uBb: T[k2].b, uT: t, uF: fo, uDec: [0, 1].map(i => mix(dec[k][i], dec[k2][i], t) * ouv), uTaille: GR.taille, uZ: vol ? 0 : (k + t - piv) * G0, uTa: couleurs[k], uTb: couleurs[k2]});
      for (const l of GR.lots) { prog.grain({uMode: l.mode, uL: l.L || [1, 0, 0, 1], uD: l.D || [0, 0], uC: l.C || [0, 0, 0, 0]}); gl.bindVertexArray(l.a); gl.drawArrays(gl.POINTS, 0, l.n); } }
    const i = Math.round(u), s = T[i]; if (S > .004 && s && !vol && (i === k ? ka : kb) > .5) { lie(s.t); prog.grain({uBa: s.b, uBb: s.b, uT: 0, uF: 1, uDec: dec[i].map(x => x * ouv), uTaille: s.taille, uZ: 0, uMode: 4, uL: [1, 0, 0, 1], uD: [0, 0], uTa: couleurs[i], uTb: couleurs[i]}); gl.bindVertexArray(s.repos); gl.drawArrays(gl.POINTS, 0, s.n); }
    etiquette(asp);
    if (o.halo && !(halo++ % 12)) { const c = o.halo.getContext('2d'); c.clearRect(0, 0, 32, 18); c.drawImage(cv, 0, 0, 32, 18); }
  }

  /* a number under each sheet, so the row reads as steps */
  const bulles = D.e.map((_, i) => { const e = document.createElement('span'); e.textContent = i === haut(groupe(i)) ? o.fini : i - deb[groupe(i)] + 1; e.style.color = `rgb(${couleurs[i].map(c => Math.round(mix(c, 1, .35) * 255))})`; o.bulles?.append(e); return e; });
  function etiquette(asp) {
    const f = lisse(.75, 1, ouv), W = cv.clientWidth, H = cv.clientHeight, cy = Math.cos(yaw), sy = Math.sin(yaw), cp = Math.cos(pit), sp = Math.sin(pit), Z = pas();
    bulles.forEach((b, i) => { const a = groupe(i) === g && i !== D.p && !(recit && i > Math.round(u)) ? f * (i === Math.round(u) ? 1 : .62) : 0; b.style.opacity = a; if (!a) return;
      const x = 877 - cam.x, y = cam.y - (620 + D.e[i].c[3] / 2 + 75), z = (i - piv) * Z, X = cy * x + sy * z, z1 = cy * z - sy * x, Y = cp * y - sp * z1, w = 1 - (cp * z1 + sp * y) / (cam.h * 2.6); b.style.transform = `translate(${(X * 2 / (cam.h * asp) / w + 1) / 2 * W}px,${(1 - Y * 2 / cam.h / w) / 2 * H}px) translate(-50%,-50%)`; });
  }

  /* the strip: one tile per finished drawing; the one you point at unfolds into its steps */
  const tuiles = R ? [...R.querySelectorAll('i')] : [], regle = R?.querySelector('input'), deplie = deb.map(() => 0), J = 10; let clavier = false;
  /* the drawing with many figures has a wide tile, always unfolded; on a phone, a row of its own */
  const places = () => { const W = R.clientWidth, n = deb.length; let x = 0; if (o.petit) { const w = (W - J * (n - 2)) / (n - 1); return deb.map((_, h) => { if (bout(h) === D.p) return [0, 74, W]; const q = [x, 0, w]; x += w + J; return q; }); } const l = (W - J * (n - 1)) / (n + 2); return deb.map((_, h) => { const q = [x, 0, bout(h) === D.p ? 3 * l : l]; x += q[2] + J; return q; }); };
  function frise() {
    const Q = places();
    tuiles.forEach((e, i) => { const h = groupe(i), [X, y, l] = Q[h], n = bout(h) - deb[h] + 1, v = deplie[h], pas = l / n, x = X + (i - deb[h]) * pas * v, w = i === bout(h) ? mix(l, pas - 2, v) : (pas - 2) * v; e.style.transform = `translate(${x}px,${y}px)`; e.style.width = Math.max(0, w) + 'px';
      e.style.opacity = i === bout(h) && v < .5 ? (h === g ? 1 : .55) : v * (h === g ? .6 + .4 * Math.exp(-((i - u) ** 2) * 2.2) : .5); });
    const i = Math.round(u); if (+regle.value !== i) regle.value = i; regle.setAttribute('aria-valuetext', o.dit(i - deb[g] + 1, bout(g) - deb[g] + 1));
  }
  const ac = new AbortController(), ecoute = (e, n, f) => e.addEventListener(n, f, {signal: ac.signal});
  if (R) {
    const vise = e => { const q = R.getBoundingClientRect(), Q = places(), x = clamp(e.clientX - q.left, 0, q.width - 1), y = e.clientY - q.top; let h = 0; Q.forEach(([X, Y], i) => { if (x >= X - J / 2 && (!o.petit || (y >= 69) === !!Y)) h = i; }); const n = bout(h) - deb[h] + 1; main = true; conte = 0; clavier = false; vers(clamp(deb[h] - .5 + (x - Q[h][0]) / Q[h][2] * n, deb[h], bout(h))); touche(); };
    const lache = () => { if (main) { main = false; vers(ouvre ? Math.round(but) : bout(g)); touche(); } };      /* let go: back to the finished drawing */
    ecoute(R, 'pointermove', e => { if (e.pointerType !== 'touch' || main) vise(e); }); ecoute(R, 'pointerdown', e => { vise(e); if (e.pointerType === 'touch') R.setPointerCapture(e.pointerId); }); ['pointerleave', 'pointercancel'].forEach(n => ecoute(R, n, lache)); ecoute(R, 'pointerup', e => e.pointerType === 'touch' && lache());
    ecoute(regle, 'input', () => { clavier = true; conte = 0; vers(+regle.value); touche(); }); ecoute(regle, 'blur', () => { if (clavier) { clavier = false; if (!ouvre) vers(bout(g)); touche(); } });
  }
  const bascule = v => { ouvre = +(v ?? !ouvre); coup = 0; joue = true; recit = 0; if (ouvre) { byaw = .95; bpit = .16; if (o.calme) but = haut(g); else { vol = null; u = but = deb[g]; conte = 1.1; recit = plan = 1; } } else { conte = 0; vers(bout(g)); } o.ouvert(!!ouvre); touche(); };
  ecoute(cv, 'pointerdown', e => { if (e.button) return; tenu = {x: e.clientX, y: e.clientY, a: byaw, b: bpit, loin: false}; cv.setPointerCapture(e.pointerId); reveil(); });
  ecoute(cv, 'pointermove', e => {
    const q = cv.getBoundingClientRect(), x = (e.clientX - q.left) / q.width * 2 - 1, y = (e.clientY - q.top) / q.height * 2 - 1, X = cam.x + x * cam.h * q.width / q.height / 2, Y = cam.y + y * cam.h / 2; survol = e.pointerType === 'mouse' ? [x, y] : [0, 0];
    if (tenu) { const dx = e.clientX - tenu.x, dy = e.clientY - tenu.y; if (!tenu.loin && Math.hypot(dx, dy) > 7) { tenu.loin = true; if (!ouvre) { bascule(true); tenu.a = .95; tenu.b = .16; } } if (tenu.loin) { byaw = tenu.a + dx / q.width * 3.4; bpit = clamp(tenu.b + dy / q.height * 1.6, -.7, .8); } }
    else if (e.pointerType === 'mouse') { if (!souris.f) { souris.x = X; souris.y = Y; } souris.f = Math.min(1, souris.f + Math.hypot(X - souris.X, Y - souris.Y) / cam.h * 2.6); }
    souris.X = X; souris.Y = Y; reveil(); });
  ecoute(cv, 'pointerup', () => { if (tenu && !tenu.loin) bascule(); tenu = null; touche(); }); ecoute(cv, 'pointercancel', () => { tenu = null; touche(); }); ecoute(cv, 'pointerleave', () => { survol = [0, 0]; reveil(); });
  const taille = new ResizeObserver(reveil), oeil = new IntersectionObserver(([e]) => { vu = e.isIntersecting; if (vu) { charge2(); reveil(); } }, {rootMargin: '15% 0px'}); let lance = false; const charge2 = () => { if (!lance) { lance = true; charge(); } };
  o.change(g); taille.observe(cv); oeil.observe(cv);
  function fin() { ac.abort(); taille.disconnect(); oeil.disconnect(); gl.getExtension('WEBGL_lose_context')?.loseContext(); }
  return {bascule, coup: v => { coup = +(v && !ouvre); touche(); }, reveil, fin, va: x => { vers(x); touche(); }, fige: (x, ouvert, y, p) => { vol = null; conte = recit = plan = seulO = 0; joue = true; g = groupe(Math.round(x)); but = u = ouvert ? Math.min(x, haut(g)) : x; deplie.fill(0); deb.forEach((_, i) => { if (bout(i) === D.p) deplie[i] = 1; }); deplie[g] = 1; voile.forEach((_, i) => voile[i] = +(groupe(i) === g)); ouvre = ouv = +!!ouvert; if (ouvert) { byaw = yaw = y ?? .95; bpit = pit = p ?? .16; } libre = 1 / 0; reveil(); dessine(); R && frise(); }, etat: () => ({u, but, g, recit, plan, seulO, vol: !!vol, ouv, yaw, dort, ms: vite * 1000, pret: !!cv.dataset.pret, passages: G.filter(g => g?.lots.length).length, grains: G.map(g => g.lots.map(l => [l.mode, l.n]))})};
}
