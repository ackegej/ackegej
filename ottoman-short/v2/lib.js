import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
export { THREE, RoundedBoxGeometry };

// ---------- math ----------
export const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
export const lerp = (a, b, k) => a + (b - a) * k;
export const ease = k => { k = clamp(k); return k < .5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2; };
export const easeOut = k => 1 - Math.pow(1 - clamp(k), 3);
export const easeIn = k => Math.pow(clamp(k), 3);
export const back = k => { k = clamp(k); const c = 1.7; return 1 + (c + 1) * Math.pow(k - 1, 3) + c * Math.pow(k - 1, 2); };
export const prog = (t, a, d) => clamp((t - a) / d);
export const rnd = i => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
export const V = (x, y, z) => new THREE.Vector3(x, y, z);
export const col = c => new THREE.Color(c);
export const lerpCol = (a, b, k) => new THREE.Color(a).lerp(new THREE.Color(b), clamp(k));

// ---------- geometry / material helpers ----------
const gc = {};
export const sphere = (r, w = 32, h = 24) => gc['s' + r + w] ??= new THREE.SphereGeometry(r, w, h);
export const capsule = (r, l) => gc['c' + r + '_' + l] ??= new THREE.CapsuleGeometry(r, l, 8, 20);
export const cyl = (rt, rb, h, s = 28) => gc['y' + rt + '_' + rb + '_' + h + '_' + s] ??= new THREE.CylinderGeometry(rt, rb, h, s);
export const box = (x, y, z) => gc['b' + x + '_' + y + '_' + z] ??= new THREE.BoxGeometry(x, y, z);
export const rbox = (x, y, z, r = .05) => gc['r' + x + '_' + y + '_' + z + '_' + r] ??= new RoundedBoxGeometry(x, y, z, 3, r);
export const cone = (r, h, s = 28) => gc['k' + r + '_' + h + '_' + s] ??= new THREE.ConeGeometry(r, h, s);
export const torus = (r, t, arc = Math.PI * 2) => gc['t' + r + '_' + t + '_' + arc] ??= new THREE.TorusGeometry(r, t, 12, 36, arc);

const mc = {};
export function mat(color, o = {}) {
  const key = color + JSON.stringify(o, (k, v) => (v && v.isTexture) ? v.uuid : v);
  if (o.unique || !mc[key]) {
    const m = new THREE.MeshStandardMaterial({ color, roughness: o.r ?? .72, metalness: o.m ?? 0, map: o.map ?? null, side: o.side ?? THREE.FrontSide, transparent: !!o.transparent, opacity: o.opacity ?? 1 });
    if (o.e) { m.emissive = new THREE.Color(o.e); m.emissiveIntensity = o.ei ?? 1; }
    if (o.unique) return m;
    mc[key] = m;
  }
  return mc[key];
}
export function mesh(geo, m, o = {}) {
  const me = new THREE.Mesh(geo, m);
  if (o.pos) me.position.set(...o.pos);
  if (o.rot) me.rotation.set(...o.rot);
  if (o.scale != null) typeof o.scale === 'number' ? me.scale.setScalar(o.scale) : me.scale.set(...o.scale);
  me.castShadow = o.cast ?? true; me.receiveShadow = o.recv ?? true;
  if (o.parent) o.parent.add(me);
  return me;
}
export function group(parent, pos, rot) { const g = new THREE.Group(); if (pos) g.position.set(...pos); if (rot) g.rotation.set(...rot); if (parent) parent.add(g); return g; }

// ---------- textures ----------
export function canvasTex(w, h, draw, repeat) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  if (repeat) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(...repeat); }
  return t;
}
export function noiseFill(ctx, w, h, base, amt = 18, n = 4000, seed = 1) {
  ctx.fillStyle = base; ctx.fillRect(0, 0, w, h);
  for (let i = 0; i < n; i++) { const v = (rnd(i * 3 + seed) - .5) * amt; ctx.fillStyle = `rgba(${v > 0 ? '255,255,255' : '0,0,0'},${Math.abs(v) / 100})`; ctx.fillRect(rnd(i + seed * 7) * w, rnd(i * 5 + seed) * h, 3 + rnd(i) * 10, 3 + rnd(i * 2) * 10); }
}
export function textTex(lines, o = {}) {
  const w = o.w || 1024, h = o.h || 512;
  return canvasTex(w, h, (c) => {
    if (o.bg) { c.fillStyle = o.bg; c.fillRect(0, 0, w, h); }
    if (o.drawBg) o.drawBg(c, w, h);
    c.textAlign = 'center'; c.textBaseline = 'middle';
    lines.forEach(([txt, size, color, y, font]) => {
      c.font = `${font || 900} ${size}px Montserrat`; c.fillStyle = color || '#fff';
      if (o.stroke) { c.lineWidth = size * .16; c.strokeStyle = o.stroke; c.lineJoin = 'round'; c.strokeText(txt, w / 2, y); }
      c.fillText(txt, w / 2, y);
    });
  });
}
export function labelSprite(text, o = {}) {
  const t = textTex([[text, o.size || 110, o.color || '#fff', 128]], { w: o.w || 1024, h: 256, stroke: o.stroke || '#1a1010' });
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, transparent: true, depthWrite: false, depthTest: o.depthTest ?? true }));
  s.scale.set(o.scale || 2, (o.scale || 2) / 4, 1);
  return s;
}
export const softTex = canvasTex(128, 128, (c) => {
  const g = c.createRadialGradient(64, 64, 0, 64, 64, 64);
  g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(.4, 'rgba(255,255,255,.55)'); g.addColorStop(1, 'rgba(255,255,255,0)');
  c.fillStyle = g; c.fillRect(0, 0, 128, 128);
});

// ---------- sky dome ----------
export function skyDome(scene, top, mid, bot) {
  const m = new THREE.ShaderMaterial({
    side: THREE.BackSide, depthWrite: false, fog: false,
    uniforms: { top: { value: col(top) }, mid: { value: col(mid) }, bot: { value: col(bot) }, sunDir: { value: V(0, .1, -1).normalize() }, sunCol: { value: col('#fff2c0') }, sunAmt: { value: 0 } },
    vertexShader: `varying vec3 vP; void main(){ vP = normalize(position); gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }`,
    fragmentShader: `uniform vec3 top, mid, bot, sunCol, sunDir; uniform float sunAmt; varying vec3 vP;
      void main(){ float y = vP.y; vec3 c = y > 0. ? mix(mid, top, pow(clamp(y*1.6,0.,1.), .8)) : mix(mid, bot, clamp(-y*4.,0.,1.));
      float d = max(dot(vP, sunDir), 0.); c += sunCol * (pow(d, 400.) * 1.2 + pow(d, 12.) * .35) * sunAmt;
      gl_FragColor = vec4(c, 1.);
#include <colorspace_fragment>
      }`
  });
  const s = new THREE.Mesh(new THREE.SphereGeometry(400, 32, 16), m); s.renderOrder = -10; scene.add(s);
  return m;
}

// ---------- particles ----------
export function particles(n, o = {}) {
  const g = new THREE.BufferGeometry();
  const pos = new Float32Array(n * 3), size = new Float32Array(n), alpha = new Float32Array(n), color = new Float32Array(n * 3).fill(1);
  g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setAttribute('size', new THREE.BufferAttribute(size, 1));
  g.setAttribute('alpha', new THREE.BufferAttribute(alpha, 1)); g.setAttribute('pcolor', new THREE.BufferAttribute(color, 3));
  const m = new THREE.ShaderMaterial({
    uniforms: { map: { value: softTex } }, transparent: true, depthWrite: false,
    blending: o.additive ? THREE.AdditiveBlending : THREE.NormalBlending,
    vertexShader: `attribute float size; attribute float alpha; attribute vec3 pcolor; varying float vA; varying vec3 vC;
      void main(){ vA = alpha; vC = pcolor; vec4 mv = modelViewMatrix*vec4(position,1.); gl_PointSize = size*projectionMatrix[1][1]*960./max(-mv.z,.1); gl_Position = projectionMatrix*mv; }`,
    fragmentShader: `uniform sampler2D map; varying float vA; varying vec3 vC; void main(){ vec4 c = texture2D(map, gl_PointCoord); gl_FragColor = vec4(vC, c.a*vA); }`
  });
  const p = new THREE.Points(g, m); p.frustumCulled = false;
  p.set = (i, x, y, z, s, a, c) => { pos[i * 3] = x; pos[i * 3 + 1] = y; pos[i * 3 + 2] = z; size[i] = s; alpha[i] = a; if (c) { color[i * 3] = c.r; color[i * 3 + 1] = c.g; color[i * 3 + 2] = c.b; } };
  p.commit = () => { for (const k of ['position', 'size', 'alpha', 'pcolor']) g.attributes[k].needsUpdate = true; };
  p.n = n;
  return p;
}
const SMOKE = col('#8a8580');
// smoke column emitter: deterministic in t
export function smokeColumn(p, from, to, t, o = {}) {
  const life = o.life || 4, rise = o.rise || 3, spread = o.spread || 1, sz = o.size || 1.2, c = o.color ? col(o.color) : SMOKE;
  for (let i = from; i < to; i++) {
    const j = i - from, n = to - from;
    const k = ((t / life) + j / n) % 1;
    const sx = (rnd(i * 7) - .5) * .3, drift = o.wind || .6;
    p.set(i, o.x + sx + k * drift * rise + Math.sin(k * 6 + j) * .2 * spread * k, o.y + k * rise, o.z + (rnd(i * 3) - .5) * .3 * spread * k * 2,
      sz * (0.4 + k * 1.6), (o.alpha ?? .55) * Math.sin(Math.PI * Math.min(1, k * 1.2)) * (o.on ?? 1), c);
  }
}

// ---------- characters ----------
const SKIN = '#f2c9a2', INK = '#2a1d16';
export function person(o = {}) {
  const P = { o };
  const root = new THREE.Group(); P.root = root;
  const skin = mat(o.skin || SKIN, { r: .55 });
  const coat = mat(o.coat || '#2f5d8a', { r: .78 });
  const trim = mat(o.trim || '#d9a83a', { r: .35, m: .5 });
  const hairM = mat(o.hair || '#2a1d16', { r: .8 });
  const hips = group(root, [0, .85, 0]); P.hips = hips;
  // legs
  P.legs = [-1, 1].map(s => {
    const g = group(hips, [s * .13, 0, 0]);
    mesh(capsule(.085, .6), mat(o.pants || '#3b2f2a'), { pos: [0, -.4, 0], parent: g });
    mesh(sphere(.1), mat(o.boots || '#5e2617', { r: .45 }), { pos: [0, -.8, .07], scale: [1.05, .62, 1.7], parent: g });
    return g;
  });
  // torso (lathe robe)
  const robe = o.robe ?? .5, hem = -.08 - .62 * robe;
  const prof = [[0, hem], [.31 + .07 * robe, hem], [.3, hem + .05], [.27, .08], [.26, .16], [.3, .36], [.285, .48], [.2, .57], [.08, .62], [0, .62]].map(([x, y]) => new THREE.Vector2(x, y));
  P.torso = mesh(gc['lathe' + robe] ??= new THREE.LatheGeometry(prof, 32), coat, { parent: hips, scale: [1, 1, .86] });
  if (o.sash) mesh(cyl(.275, .275, .1), mat(o.sash, { r: .6 }), { pos: [0, .13, 0], scale: [1, 1, .88], parent: hips });
  if (o.front) mesh(box(.06, .5, .02), trim, { pos: [0, .3, .25], parent: hips });
  if (o.buttons) for (let i = 0; i < 4; i++) mesh(sphere(.026, 12, 8), trim, { pos: [0, .46 - i * .1, .262], parent: hips });
  if (o.collar) mesh(cone(.12, .14, 3), mat(o.collar), { pos: [0, .53, .21], rot: [Math.PI + .3, 0, 0], parent: hips });
  if (o.tie) mesh(box(.05, .2, .02), mat(o.tie), { pos: [0, .44, .255], parent: hips });
  // arms
  P.arms = [-1, 1].map(s => {
    const sh = group(hips, [s * .29, .51, 0]);
    mesh(capsule(.075, .25), coat, { pos: [0, -.16, 0], parent: sh });
    const el = group(sh, [0, -.34, 0]);
    mesh(capsule(.068, .2), coat, { pos: [0, -.13, 0], parent: el });
    if (o.cuffs) mesh(cyl(.078, .078, .05), trim, { pos: [0, -.26, 0], parent: el });
    const hand = group(el, [0, -.33, 0]);
    mesh(sphere(.082), skin, { parent: hand, scale: [1, 1.1, .9] });
    return { sh, el, hand, s };
  });
  // neck + head
  mesh(cyl(.075, .085, .12), skin, { pos: [0, .66, 0], parent: hips });
  const head = group(hips, [0, 1.0, 0]); P.head = head;
  mesh(sphere(.34, 40, 30), skin, { parent: head, scale: [1, 1.03, .97] });
  for (const s of [-1, 1]) mesh(sphere(.075), skin, { pos: [s * .33, -.01, -.01], scale: [.55, 1, .8], parent: head });
  mesh(sphere(.07), skin, { pos: [0, -.03, .33], scale: [1, .95, 1.1], parent: head });
  // eyes
  P.eyes = [-1, 1].map(s => {
    const g = group(head, [s * .125, .07, .285]);
    mesh(sphere(.078), mat('#ffffff', { r: .25 }), { parent: g, scale: [1, 1.18, .55], cast: false });
    const pu = mesh(sphere(.046), mat('#17110d', { r: .15 }), { pos: [0, -.005, .032], parent: g, scale: [1, 1.1, .6], cast: false });
    mesh(sphere(.013, 8, 6), mat('#ffffff', { e: '#ffffff' }), { pos: [.014, .02, .058], parent: g, cast: false });
    g.userData.pu = pu;
    return g;
  });
  P.brows = [-1, 1].map(s => mesh(capsule(.024, .1), hairM, { pos: [s * .125, .2, .31], rot: [0, 0, Math.PI / 2], parent: head, cast: false }));
  // mouths
  const mg = group(head, [0, -.15, .315]); P.mouth = {};
  const lip = mat('#5a2418', { r: .5 });
  P.mouth.smile = mesh(torus(.07, .016, Math.PI), lip, { rot: [0, 0, Math.PI], parent: mg, cast: false });
  P.mouth.frown = mesh(torus(.06, .016, Math.PI), lip, { pos: [0, -.05, 0], parent: mg, cast: false });
  P.mouth.flat = mesh(capsule(.016, .08), lip, { rot: [0, 0, Math.PI / 2], parent: mg, cast: false });
  P.mouth.open = mesh(sphere(.065), mat('#4a1610', { r: .6 }), { scale: [1, .85, .35], parent: mg, cast: false });
  // facial hair
  if (o.beard) {
    P.beard = group(head, [0, -.27, .1]);
    mesh(sphere(.3), mat(o.beard, { r: .9 }), { parent: P.beard, scale: [.82, .72, .7] });
  }
  if (o.mustache || o.beard) {
    for (const s of [-1, 1]) mesh(capsule(.032, .09), mat(o.mustache || o.beard, { r: .9 }), { pos: [s * .065, -.095, .33], rot: [0, 0, s * 1.15], parent: head, cast: false });
  }
  if (o.monocle) mesh(torus(.085, .011), mat('#d9a83a', { m: .8, r: .3 }), { pos: [.125, .07, .33], parent: head, cast: false });
  // hats
  const hat = group(head, [0, 0, 0]); P.hat = hat;
  const white = mat('#f6f1e7', { r: .85 });
  if (!o.hat || o.hat === 'hair') mesh(new THREE.SphereGeometry(.355, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2.3), hairM, { pos: [0, .02, -.02], parent: hat });
  if (o.hat === 'turban') {
    const ts = o.turbanScale || 1; const tg = group(hat, [0, .3 + (ts - 1) * .12, -.02]);
    tg.scale.set(ts, ts * .9, ts);
    mesh(sphere(.4), white, { parent: tg, scale: [1, .72, 1] });
    for (let i = 0; i < 3; i++) mesh(torus(.3 + i * .02, .085), mat(i % 2 ? '#ece5d6' : '#fbf8f1', { r: .85 }), { pos: [0, -.06 + i * .1, 0], rot: [Math.PI / 2 + (i - 1) * .22, 0, (i - 1) * .1], parent: tg });
    mesh(sphere(.15), mat(o.turbanTop || '#b3262e', { r: .6 }), { pos: [0, .28, 0], scale: [1, .8, 1], parent: tg });
    mesh(sphere(.06), mat('#1fa36a', { r: .1, m: .3, e: '#0a3a20' }), { pos: [0, .1, .38], parent: tg });
    mesh(sphere(.04), mat('#d9a83a', { r: .3, m: .8 }), { pos: [0, .02, .39], parent: tg });
    mesh(capsule(.035, .32), white, { pos: [.04, .32, .3], rot: [-.4, 0, -.25], parent: tg });
  } else if (o.hat === 'bork') {
    mesh(cyl(.35, .35, .13), mat('#d9a83a', { r: .35, m: .6 }), { pos: [0, .2, 0], parent: hat });
    mesh(cyl(.28, .33, .28), white, { pos: [0, .39, -.02], parent: hat });
    mesh(cyl(.17, .26, .5), white, { pos: [0, .7, -.12], rot: [-.35, 0, 0], parent: hat });
    mesh(rbox(.34, 1.05, .07, .03), white, { pos: [0, .42, -.48], rot: [.28, 0, 0], parent: hat });
    mesh(cyl(.05, .05, .34), mat('#d9a83a', { r: .35, m: .6 }), { pos: [0, .44, .33], rot: [.12, 0, 0], parent: hat });
  } else if (o.hat === 'fez') {
    mesh(cyl(.22, .27, .3), mat('#b0182a', { r: .75 }), { pos: [0, .34, 0], rot: [-.08, 0, 0], parent: hat });
    mesh(capsule(.02, .22), mat('#111', { r: .9 }), { pos: [.14, .38, -.05], rot: [0, 0, .5], parent: hat });
  } else if (o.hat === 'tophat') {
    mesh(cyl(.25, .25, .5), mat('#1c1c1f', { r: .45 }), { pos: [0, .52, 0], parent: hat });
    mesh(cyl(.255, .255, .08), mat('#6a1420', { r: .5 }), { pos: [0, .33, 0], parent: hat });
    mesh(cyl(.42, .42, .03), mat('#1c1c1f', { r: .45 }), { pos: [0, .29, 0], parent: hat });
  } else if (o.hat === 'pickel') {
    mesh(new THREE.SphereGeometry(.37, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2), mat('#18181a', { r: .25, m: .3 }), { pos: [0, .12, 0], parent: hat });
    mesh(cone(.05, .25), mat('#d9a83a', { m: .9, r: .25 }), { pos: [0, .58, 0], parent: hat });
  } else if (o.hat === 'kabalak') {
    mesh(sphere(.38), mat('#8a7a52', { r: .9 }), { pos: [0, .17, 0], scale: [1, .62, 1], parent: hat });
    for (let i = 0; i < 3; i++) mesh(torus(.33 - i * .04, .045), mat('#7a6a46', { r: .9 }), { pos: [0, .1 + i * .08, 0], rot: [Math.PI / 2 + (i - 1) * .3, 0, 0], parent: hat });
  } else if (o.hat === 'smallturban') {
    const tg = group(hat, [0, .16, 0]);
    mesh(sphere(.36), white, { parent: tg, scale: [1, .55, 1] });
    mesh(torus(.3, .07), mat('#efe7d6'), { rot: [Math.PI / 2, 0, 0], parent: tg });
    mesh(sphere(.11), mat(o.turbanTop || '#6b2d8a'), { pos: [0, .17, 0], parent: tg });
  }
  root.traverse(m => { if (m.isMesh) m.receiveShadow = false; });

  P.pose = (p = {}) => {
    const t = p.t || 0, sd = o.seed || 0;
    const breathe = Math.sin(t * 2.1 + sd) * .012;
    const wa = p.walk != null ? (p.walkAmt ?? 1) : 0, ph = p.walk || 0;
    const sit = p.sit || 0;
    P.legs.forEach((g, i) => { g.rotation.x = (i ? -1 : 1) * Math.sin(ph) * .6 * wa - sit * 1.5 - (p.kick && i ? p.kick * 1.4 : 0); g.rotation.z = (i ? 1 : -1) * sit * .18; });
    hips.position.y = .85 + Math.abs(Math.cos(ph)) * .07 * wa + breathe - sit * .55 + (p.jump || 0);
    hips.rotation.set((p.lean || 0) + Math.sin(t * 1.3 + sd) * .015, p.turn || 0, (p.leanZ || 0) + Math.sin(t * .9 + sd) * .02);
    P.arms.forEach((a, i) => {
      const q = (i ? p.armR : p.armL) || {};
      const swing = Math.sin(ph) * .5 * wa * (i ? 1 : -1);
      a.sh.rotation.set(-(q.x ?? 0) + swing, q.y ?? 0, a.s * (q.z ?? .1));
      a.el.rotation.set(-(q.el ?? .15), 0, 0);
    });
    const h = p.head || {};
    head.rotation.set((h.pitch || 0) + Math.sin(t * 1.7 + sd) * .03, (h.yaw || 0) + Math.sin(t * .7 + sd) * .05, (h.roll || 0));
    // face
    const mood = p.mood || 'neutral';
    const cyc = (t + sd * 1.37) % 3.9; const bl = p.eyesClosed ? .08 : (cyc < .13 ? .1 : 1);
    const big = mood === 'shock' ? 1.25 : 1;
    P.eyes.forEach(e => { e.scale.set(big, bl * big, 1); const l = p.look || [0, 0]; e.userData.pu.position.x = l[0] * .03; e.userData.pu.position.y = -.005 + l[1] * .03; });
    const k = { neutral: [0, 0], angry: [.45, -.03], sad: [-.4, .02], shock: [-.1, .06], smug: [.18, 0], happy: [-.1, .03] }[mood] || [0, 0];
    P.brows[0].rotation.z = Math.PI / 2 - k[0]; P.brows[1].rotation.z = Math.PI / 2 + k[0];
    P.brows.forEach(b => b.position.y = .2 + k[1]);
    const mm = p.mouth || { neutral: 'flat', angry: 'frown', sad: 'frown', shock: 'open', smug: 'smile', happy: 'smile' }[mood];
    for (const [n, m] of Object.entries(P.mouth)) m.visible = n === mm;
    if (p.talk != null) { P.mouth.open.visible = p.talk > .15; P.mouth.flat.visible = p.talk <= .15; P.mouth.open.scale.y = .35 + p.talk * .7; }
  };
  P.pose({});
  return P;
}

// ---------- props ----------
export function flag(color, emblem, o = {}) {
  const w = o.w || 2.4, h = o.h || 1.6;
  const tex = canvasTex(512, 340, (c, W, H) => {
    c.fillStyle = color; c.fillRect(0, 0, W, H);
    if (emblem) {
      c.fillStyle = '#fff'; c.beginPath(); c.arc(W * .42, H / 2, H * .25, 0, 7); c.fill();
      c.fillStyle = color; c.beginPath(); c.arc(W * .46, H / 2, H * .2, 0, 7); c.fill();
      if (emblem === 'star') { c.fillStyle = '#fff'; c.beginPath(); for (let i = 0; i < 10; i++) { const r = i % 2 ? H * .045 : H * .11, a = i * Math.PI / 5 - Math.PI / 2 + .3; c.lineTo(W * .62 + Math.cos(a) * r, H / 2 + Math.sin(a) * r); } c.fill(); }
    }
  });
  const g = new THREE.Group();
  mesh(cyl(.04, .05, o.pole || 4.5), mat('#5b3d24'), { pos: [0, (o.pole || 4.5) / 2, 0], parent: g });
  mesh(sphere(.08), mat('#d9a83a', { m: .8, r: .3 }), { pos: [0, (o.pole || 4.5) + .05, 0], parent: g });
  const geo = new THREE.PlaneGeometry(w, h, 16, 8); const base = geo.attributes.position.array.slice();
  const cloth = mesh(geo, mat('#ffffff', { map: tex, side: THREE.DoubleSide, r: .9, unique: true }), { pos: [w / 2 + .04, (o.pole || 4.5) - h / 2 - .1, 0], parent: g });
  g.userData.cloth = cloth;
  g.wave = (t, amt = 1) => {
    const a = geo.attributes.position.array;
    for (let i = 0; i < a.length; i += 3) { const x = base[i] + w / 2; a[i + 2] = Math.sin(x * 2.2 - t * 5) * .14 * x / w * 2 * amt; a[i + 1] = base[i + 1] - x * x * .03 * (1 - amt); }
    geo.attributes.position.needsUpdate = true; geo.computeVertexNormals();
  };
  return g;
}
export function tent(c1 = '#b3262e', c2 = '#f1e4c6', r = 2.6, h = 3.4) {
  const tex = canvasTex(512, 64, (c, W, H) => { for (let i = 0; i < 16; i++) { c.fillStyle = i % 2 ? c1 : c2; c.fillRect(i * W / 16, 0, W / 16 + 1, H); } });
  const g = new THREE.Group();
  mesh(cone(r, h, 24), mat('#fff', { map: tex, r: .9 }), { pos: [0, h / 2, 0], parent: g });
  mesh(cyl(r * 1.01, r * 1.01, .5, 24), mat(c1, { r: .9 }), { pos: [0, .25, 0], parent: g });
  mesh(sphere(.12), mat('#d9a83a', { m: .8, r: .3 }), { pos: [0, h + .1, 0], parent: g });
  return g;
}
export function mosque(o = {}) {
  const g = new THREE.Group(), st = mat(o.color || '#d9c7b0', { r: .85 }), lead = mat(o.dome || '#8e969c', { r: .5, m: .2 });
  mesh(box(6, 3, 6), st, { pos: [0, 1.5, 0], parent: g });
  mesh(cyl(2.6, 2.7, 1, 24), st, { pos: [0, 3.4, 0], parent: g });
  mesh(new THREE.SphereGeometry(2.6, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2), lead, { pos: [0, 3.9, 0], parent: g });
  mesh(cyl(.06, .06, .9), mat('#d9a83a', { m: .9, r: .3 }), { pos: [0, 6.8, 0], parent: g });
  for (const s of [-1, 1]) {
    mesh(new THREE.SphereGeometry(1.8, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2), lead, { pos: [s * 3, 2.9, 0], parent: g });
    mesh(new THREE.SphereGeometry(.9, 20, 10, 0, Math.PI * 2, 0, Math.PI / 2), lead, { pos: [s * 2.2, 3, 2.6], parent: g });
  }
  const mins = o.minarets ?? 4;
  [[-4.6, -4], [4.6, -4], [-4.6, 4], [4.6, 4], [-6, 0], [6, 0]].slice(0, mins).forEach(([x, z]) => {
    mesh(cyl(.28, .32, 10, 12), st, { pos: [x, 5, z], parent: g });
    mesh(cyl(.45, .3, .25, 12), st, { pos: [x, 7.5, z], parent: g });
    mesh(cyl(.42, .28, .2, 12), st, { pos: [x, 9, z], parent: g });
    mesh(cone(.32, 2.2, 12), lead, { pos: [x, 11.1, z], parent: g });
  });
  return g;
}
export function cypress(h = 5) { const g = new THREE.Group(); mesh(cone(.6, h, 10), mat('#2f4a2a', { r: .9 }), { pos: [0, h / 2 + .3, 0], scale: [1, 1, 1], parent: g }); mesh(cyl(.1, .12, .6), mat('#4a3322'), { pos: [0, .3, 0], parent: g }); return g; }

// ---------- shots / camera ----------
// list: [{at, p:[x,y,z], q:[x,y,z] (to), l:[x,y,z] look, l2, fov, fov2}]
export function shot(cam, t, list, shake = 0) {
  let i = 0; for (let j = 0; j < list.length; j++) if (t >= list[j].at) i = j;
  const s = list[i], end = list[i + 1] ? list[i + 1].at : s.at + (s.dur || 6);
  const k = (s.ease || ease)(prog(t, s.at, end - s.at));
  const p = V(...s.p).lerp(V(...(s.q || s.p)), k), l = V(...s.l).lerp(V(...(s.l2 || s.l)), k);
  if (shake) { p.x += (rnd(Math.floor(t * 60)) - .5) * shake; p.y += (rnd(Math.floor(t * 60) + 9) - .5) * shake; }
  cam.position.copy(p); cam.fov = lerp(s.fov || 35, s.fov2 || s.fov || 35, k); cam.updateProjectionMatrix(); cam.lookAt(l);
  return { i, k, cut: t - s.at };
}

export function stdLights(scene, o = {}) {
  const hemi = new THREE.HemisphereLight(o.sky || '#ffe6c8', o.ground || '#5a4030', o.hemi ?? 1.1); scene.add(hemi);
  const sun = new THREE.DirectionalLight(o.sun || '#fff0d8', o.sunI ?? 2.6); sun.position.set(...(o.sunPos || [8, 14, 8])); sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048); const sc = o.shadowSize || 14; Object.assign(sun.shadow.camera, { left: -sc, right: sc, top: sc, bottom: -sc, near: 1, far: 80 });
  sun.shadow.bias = -.0005; sun.shadow.normalBias = .03; sun.shadow.radius = 4;
  sun.target.position.set(...(o.target || [0, 0, 0])); scene.add(sun); scene.add(sun.target);
  const rim = new THREE.DirectionalLight(o.rim || '#ffd2a0', o.rimI ?? 1.2); rim.position.set(...(o.rimPos || [-6, 6, -10])); scene.add(rim);
  return { hemi, sun, rim };
}
