import { THREE, clamp, lerp, ease, easeOut, easeIn, back, prog, rnd, V, col, lerpCol, sphere, capsule, cyl, box, rbox, cone, torus, mat, mesh, group, canvasTex, noiseFill, textTex, labelSprite, skyDome, particles, smokeColumn, person, flag, tent, mosque, cypress, shot, stdLights } from './lib.js';

const PI = Math.PI;
function ground(scene, color, tex, size = 400, rep = 60) {
  const t = tex || canvasTex(256, 256, (c, w, h) => noiseFill(c, w, h, color, 22, 2500, 3), [rep, rep]);
  const g = mesh(new THREE.PlaneGeometry(size, size), mat('#ffffff', { map: t, r: .95 }), { rot: [-PI / 2, 0, 0], cast: false, recv: true });
  scene.add(g); return g;
}
const stoneTex = (base, line, rep) => canvasTex(512, 512, (c, w, h) => {
  noiseFill(c, w, h, base, 16, 3000, 5);
  c.strokeStyle = line; c.lineWidth = 6;
  for (let y = 0; y < 4; y++) for (let x = 0; x < 4; x++) { c.strokeRect(x * 128 + (y % 2) * 64, y * 128, 128, 128); }
}, rep);
const iznikTex = (rep) => canvasTex(256, 256, (c, w, h) => {
  c.fillStyle = '#f4f1ea'; c.fillRect(0, 0, w, h);
  c.strokeStyle = '#1f4f9a'; c.lineWidth = 6; c.strokeRect(3, 3, w - 6, h - 6);
  c.fillStyle = '#1f4f9a'; c.beginPath(); c.arc(128, 128, 54, 0, 7); c.fill();
  c.fillStyle = '#f4f1ea'; c.beginPath(); c.arc(128, 128, 36, 0, 7); c.fill();
  c.fillStyle = '#c0392b'; for (let i = 0; i < 8; i++) { const a = i * PI / 4; c.beginPath(); c.ellipse(128 + Math.cos(a) * 20, 128 + Math.sin(a) * 20, 12, 6, a, 0, 7); c.fill(); }
  c.fillStyle = '#2a8a7a'; for (const [x, y] of [[0, 0], [256, 0], [0, 256], [256, 256]]) { c.beginPath(); c.arc(x, y, 40, 0, 7); c.fill(); }
  c.fillStyle = '#1f4f9a'; for (const [x, y] of [[128, 0], [0, 128], [256, 128], [128, 256]]) { c.beginPath(); c.ellipse(x, y, 16, 30, x === 128 ? 0 : PI / 2, 0, 7); c.fill(); }
}, rep);
const woodTex = (base = '#6b4325', rep) => canvasTex(256, 256, (c, w, h) => { noiseFill(c, w, h, base, 10, 600, 9); c.strokeStyle = 'rgba(30,15,5,.35)'; c.lineWidth = 2; for (let i = 0; i < 40; i++) { c.beginPath(); const y = rnd(i) * h; c.moveTo(0, y); c.bezierCurveTo(w * .3, y + 6, w * .6, y - 6, w, y + 3); c.stroke(); } }, rep);

function fire(parent, pos, scale = 1) {
  const g = group(parent, pos); g.scale.setScalar(scale);
  const fl = [];
  for (let i = 0; i < 6; i++) {
    const m = mesh(cone(.18 + rnd(i) * .12, .9, 10), mat(i % 2 ? '#ffb030' : '#ff6a1a', { e: i % 2 ? '#ffb030' : '#ff5010', ei: 2.2, unique: true }), { pos: [(rnd(i * 3) - .5) * .5, .4, (rnd(i * 5) - .5) * .5], parent: g, cast: false });
    fl.push(m);
  }
  for (let i = 0; i < 4; i++) mesh(capsule(.06, .7), mat('#3a2414'), { pos: [0, .06, 0], rot: [PI / 2, i * .8, 0], parent: g });
  const light = new THREE.PointLight('#ff8a3a', 8, 9, 1.6); light.position.set(0, .8, 0); g.add(light);
  g.update = (t, on = 1) => {
    fl.forEach((m, i) => { const f = .75 + .35 * Math.sin(t * (9 + i) + i * 2) * Math.sin(t * 5.3 + i); m.scale.set(on, f * on + .001, on); m.visible = on > .02; });
    light.intensity = (6 + Math.sin(t * 17) * 1.5 + Math.sin(t * 7.3) * 1.2) * on;
  };
  return g;
}

// ===================================================================== 1. VIENNA
export function vienna(S) {
  const sc = new THREE.Scene();
  const sky = skyDome(sc, '#4c5f9e', '#f5a066', '#e9b588'); sky.uniforms.sunDir.value = V(-.45, .07, -1).normalize(); sky.uniforms.sunAmt.value = 1;
  sc.fog = new THREE.Fog('#eea676', 30, 170);
  const L = stdLights(sc, { sun: '#ffc08a', sunI: 3.2, sunPos: [-16, 12, -6], sky: '#ffdcb8', ground: '#6a4a30', hemi: 1.15, rim: '#ffcf99', rimPos: [8, 6, 12], rimI: .7, shadowSize: 24, target: [0, 0, -6] });
  ground(sc, '#b49a62');
  // Vienna walls
  const stone = mat('#bba893', { r: .9 }), roof = mat('#8a4b3a', { r: .8 });
  mesh(box(150, 9, 4), stone, { pos: [0, 4.5, -72], parent: sc });
  for (let x = -74; x < 75; x += 3.2) mesh(box(1.6, 1.4, 4.2), stone, { pos: [x, 9.7, -72], parent: sc });
  for (const x of [-46, -18, 12, 40]) { mesh(cyl(4, 4.4, 17, 16), stone, { pos: [x, 8.5, -70], parent: sc }); mesh(cone(5, 6, 16), roof, { pos: [x, 20, -70], parent: sc }); }
  mesh(box(10, 24, 14), stone, { pos: [-4, 12, -88], parent: sc }); mesh(cone(4.5, 44, 8), mat('#a39282', { r: .9 }), { pos: [-4, 46, -84], parent: sc });
  for (let i = 0; i < 18; i++) mesh(box(5 + rnd(i) * 4, 8 + rnd(i * 2) * 8, 6), stone, { pos: [-60 + i * 7, 6, -80 - rnd(i * 3) * 8], parent: sc });
  // tents
  const tents = [];
  for (let i = 0; i < 22; i++) {
    const x = (rnd(i * 11) - .5) * 70, z = -10 - rnd(i * 7) * 48;
    if (Math.abs(x) < 20 && z > -36) continue;
    const t = tent(i % 3 ? '#b3262e' : '#1f6b4f'); t.position.set(x, 0, z); t.scale.setScalar(.9 + rnd(i) * .5); sc.add(t); tents.push(t);
  }
  for (const [x, z] of [[-14, 2], [15, -2], [-24, -6], [24, -12]]) { const t = tent(); t.position.set(x, 0, z); sc.add(t); tents.push(t); }
  // army (instanced)
  const rows = 13, cols = 21, N = rows * cols;
  const bodyI = new THREE.InstancedMesh(cyl(.3, .4, 1.35, 12), mat('#ffffff', { r: .8 }), N);
  const headI = new THREE.InstancedMesh(sphere(.26, 16, 12), mat('#f2c9a2', { r: .6 }), N);
  const hatI = new THREE.InstancedMesh(cyl(.17, .27, .7, 12), mat('#f6f1e7', { r: .85 }), N);
  const spearI = new THREE.InstancedMesh(cyl(.025, .025, 3.4, 6), mat('#6b4a2b'), N);
  const tipI = new THREE.InstancedMesh(cone(.07, .3, 6), mat('#cfd3d6', { m: .9, r: .3 }), N);
  const army = [bodyI, headI, hatI, spearI, tipI]; army.forEach(m => { m.castShadow = true; sc.add(m); });
  const coats = ['#b3262e', '#2f5d8a', '#1f6b4f', '#b3262e', '#8a2a5a'];
  const pos = [];
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
    const i = r * cols + c; const x = -18 + c * 1.8 + (rnd(i) - .5) * .3, z = -8 - r * 2.2 + (rnd(i * 2) - .5) * .3;
    pos.push([x, z, r]); bodyI.setColorAt(i, col(coats[(r + (c > 10 ? 1 : 0)) % coats.length]));
  }
  const M = new THREE.Matrix4(), Q = new THREE.Quaternion(), E = new THREE.Euler(), SV = V(1, 1, 1);
  // cannons
  const bronze = mat('#a8742e', { m: .85, r: .32 });
  for (const [x, z, ry] of [[-6, 1, .3], [8, -1, -.25]]) {
    const g = group(sc, [x, 0, z], [0, ry, 0]);
    mesh(cyl(.22, .32, 2.8, 20), bronze, { pos: [0, .9, .2], rot: [PI / 2 - .15, 0, 0], parent: g });
    for (const s of [-1, 1]) mesh(cyl(.55, .55, .12, 20), mat('#5b3d24'), { pos: [s * .45, .55, -.2], rot: [0, 0, PI / 2], parent: g });
    mesh(box(.7, .3, 1.6), mat('#5b3d24'), { pos: [0, .55, -.4], parent: g });
  }
  // flags
  const flags = [[-3.2, 3, '#b3262e'], [5.5, 1.5, '#1f6b4f'], [-12, -6, '#b3262e'], [12, -8, '#b3262e'], [0, -30, '#1f6b4f']].map(([x, z, c], i) => { const f = flag(c, 'crescent', { pole: 5.5 }); f.position.set(x, 0, z); f.rotation.y = -.3; sc.add(f); return f; });
  // characters
  const pasha = person({ coat: '#1d6a4c', hat: 'turban', turbanScale: 1.25, beard: '#2b1d14', sash: '#d9a83a', robe: 1, front: true, cuffs: true, seed: 1 });
  pasha.root.position.set(1.6, 0, 5); sc.add(pasha.root);
  const jan = person({ coat: '#b3262e', hat: 'bork', mustache: '#2b1d14', sash: '#2f5d8a', robe: .7, seed: 2 });
  jan.root.position.set(-1.8, 0, 3); jan.root.rotation.y = .4; sc.add(jan.root);
  // dust motes & puffs
  const motes = particles(80, { additive: true }); sc.add(motes);
  const puffs = particles(120); sc.add(puffs);
  const puffIdx = Array.from({ length: 120 }, (_, i) => Math.floor(rnd(i * 13) * N));

  const C = S.cues, P = S.P;
  return {
    update(t, cam) {
      const gone = C.gone;
      // army
      for (let i = 0; i < N; i++) {
        const [x, z, r] = pos[i];
        const vt = gone - .3 + (rows - r) * .03 + rnd(i * 5) * .25;
        const s = 1 - easeOut(prog(t, vt, .22));
        const bob = Math.abs(Math.sin(t * 3 + r * .4)) * .06 * (t > P(1) && t < P(2) ? 1 : .2);
        const sc3 = Math.max(s, 0.0001);
        const set = (m, y, ox = 0, rx = 0) => { E.set(rx, 0, 0); Q.setFromEuler(E); SV.set(sc3, sc3, sc3); M.compose(V(x + ox * sc3, y * sc3 + bob, z), Q, SV); m.setMatrixAt(i, M); };
        set(bodyI, .68); set(headI, 1.62); set(hatI, 2.05, 0, -.3); set(spearI, 1.7, .45); set(tipI, 3.45, .45);
      }
      army.forEach(m => m.instanceMatrix.needsUpdate = true);
      bodyI.instanceColor.needsUpdate = true;
      tents.forEach((tn, i) => { const k = easeOut(prog(t, gone - .1 + rnd(i) * .4, .3)); tn.scale.y = Math.max(.001, (1 - k)) * (.9 + rnd(i) * .5); });
      flags.forEach((f, i) => { f.wave(t + i, 1 - prog(t, gone, 1)); f.scale.y = Math.max(.001, 1 - easeOut(prog(t, gone + i * .08, .3))); });
      // dusk
      const dk = ease(prog(t, gone - .2, 1.6));
      sky.uniforms.top.value = lerpCol('#4c5f9e', '#141a36', dk); sky.uniforms.mid.value = lerpCol('#f5a066', '#4a3550', dk); sky.uniforms.bot.value = lerpCol('#e9b588', '#2a2030', dk);
      sky.uniforms.sunAmt.value = 1 - dk; sc.fog.color = lerpCol('#eea676', '#2e2638', dk);
      L.sun.intensity = lerp(3.2, .5, dk); L.hemi.intensity = lerp(1.15, .45, dk); L.rim.color = lerpCol('#ffcf99', '#7a8acf', dk);
      // puffs
      for (let j = 0; j < 120; j++) {
        const i = puffIdx[j], [x, z, r] = pos[i]; const vt = gone - .3 + (rows - r) * .03 + rnd(i * 5) * .25;
        const k = prog(t, vt + .1, 1.4);
        puffs.set(j, x + k * .6, .8 + k * 1.2, z, (k > 0 && k < 1) ? 1.4 + k * 2.5 : 0, .5 * (1 - k), col('#c9b48f'));
      }
      puffs.commit();
      for (let j = 0; j < 80; j++) { const k = (t * .05 + rnd(j)) % 1; motes.set(j, -6 + rnd(j * 3) * 14, .5 + k * 5, -2 + rnd(j * 7) * 10, .08, .45 * Math.sin(k * PI) * (1 - dk), col('#ffd9a0')); }
      motes.commit();
      // characters
      const lookCam = t > C.hit && t < P(1);
      pasha.pose({ t, mood: t > P(3) - .2 ? 'shock' : (t > gone ? 'sad' : 'smug'), head: { yaw: t > P(3) ? Math.sin((t - P(3)) * 2.2) * .7 : (lookCam ? .35 : -.2), pitch: t > gone && t < P(3) ? .2 : 0 }, armR: lookCam ? { x: .9, z: .9, el: .3 } : { x: .1, z: .15 }, armL: { x: .3, z: .1, el: .9 } });
      jan.pose({ t, mood: t > gone ? 'shock' : 'angry', armR: { x: 2.7 * (t > P(1) && t < P(2) ? 1 : 0) + .1, z: .2 }, head: { yaw: -.3 } });
      jan.root.visible = t < gone - .1;
      if (t > gone + .3) {} // pasha left alone
      shot(cam, t, [
        { at: S.start, p: [0, 17, 32], q: [0, 10, 19], l: [0, 1, -26], l2: [0, 3, -40], fov: 42 },
        { at: C.hit - .15, p: [3.6, 2.2, 10.4], q: [3.0, 2.1, 9.2], l: [1.4, 1.6, 5], fov: 34 },
        { at: P(1), p: [-17, 2.6, 1], q: [-8, 2.9, -1], l: [-3, 1.5, -10], l2: [4, 1.6, -14], fov: 38 },
        { at: P(2), p: [0, 19, 28], q: [0, 23, 34], l: [0, 0, -18], fov: 42 },
        { at: P(3) + .35, p: [1.7, 2.0, 10], q: [1.65, 1.95, 8.6], l: [1.6, 1.7, 5], fov: 32 },
      ]);
      return { scene: sc };
    }
  };
}

// ===================================================================== 2. CAGE
export function cage(S) {
  // exterior
  const ex = new THREE.Scene();
  const sky = skyDome(ex, '#3d7fd0', '#a9d1f0', '#e6efe9'); sky.uniforms.sunDir.value = V(.5, .4, -1).normalize(); sky.uniforms.sunAmt.value = .6;
  ex.fog = new THREE.Fog('#cfe3ef', 40, 160);
  stdLights(ex, { sun: '#fff1d6', sunI: 3, sunPos: [10, 16, 10], sky: '#d8ecff', ground: '#7a6a50', shadowSize: 20 });
  ground(ex, '#c2b49a', stoneTex('#c9bba2', 'rgba(90,70,50,.35)', [50, 50]));
  const wallM = mat('#efe6d6', { r: .85 }), leadM = mat('#6e777e', { r: .45, m: .3 });
  mesh(box(46, 9, 2), wallM, { pos: [0, 4.5, -12], parent: ex });
  for (let x = -22; x <= 22; x += 2.2) mesh(box(1.1, 1, 2.2), wallM, { pos: [x, 9.4, -12], parent: ex });
  for (const s of [-1, 1]) { mesh(cyl(2.3, 2.3, 14, 8), wallM, { pos: [s * 4.2, 7, -11.5], parent: ex }); mesh(cone(2.9, 5.5, 8), leadM, { pos: [s * 4.2, 16.7, -11.5], parent: ex }); mesh(cyl(.05, .05, 1.4), mat('#d9a83a', { m: .8, r: .3 }), { pos: [s * 4.2, 20, -11.5], parent: ex }); }
  mesh(box(4.4, 6.2, .3), mat('#2a1d16'), { pos: [0, 3.1, -10.85], parent: ex });
  mesh(torus(2.2, .35, PI), mat('#d9a83a', { m: .6, r: .4 }), { pos: [0, 6.1, -10.7], parent: ex });
  for (const x of [-12, -9, 9, 12, 16, -16]) { const c = cypress(6 + rnd(x) * 2); c.position.set(x, 0, -8 + rnd(x * 3) * 2); ex.add(c); }
  const pf = flag('#b3262e', 'crescent', { pole: 6 }); pf.position.set(4.2, 14, -11.5); ex.add(pf);
  const g1 = person({ coat: '#2f5d8a', hat: 'bork', mustache: '#2b1d14', robe: .7, seed: 5 }); g1.root.position.set(-1.8, 0, -9.6); ex.add(g1.root);
  const g2 = person({ coat: '#2f5d8a', hat: 'bork', beard: '#3a2a1c', robe: .7, seed: 6 }); g2.root.position.set(1.8, 0, -9.6); ex.add(g2.root);

  // interior
  const sc = new THREE.Scene(); sc.background = col('#0d0a08');
  const hemi = new THREE.HemisphereLight('#c8d8ff', '#3a2a1a', .55); sc.add(hemi);
  const roomL = new THREE.PointLight('#ffd2a0', 10, 14, 1.3); roomL.position.set(1, 4.5, 3); sc.add(roomL);
  const floorT = canvasTex(512, 512, (c, w, h) => { for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) { c.fillStyle = (x + y) % 2 ? '#b9a07a' : '#a68a62'; c.fillRect(x * 64, y * 64, 64, 64); } }, [3, 3]);
  mesh(new THREE.PlaneGeometry(12, 10), mat('#fff', { map: floorT, r: .7 }), { rot: [-PI / 2, 0, 0], cast: false, recv: true, parent: sc });
  const rug = canvasTex(512, 340, (c, w, h) => { c.fillStyle = '#8a1f24'; c.fillRect(0, 0, w, h); c.strokeStyle = '#d9a83a'; c.lineWidth = 14; c.strokeRect(20, 20, w - 40, h - 40); c.fillStyle = '#1f3f6a'; c.beginPath(); c.ellipse(w / 2, h / 2, 120, 70, 0, 0, 7); c.fill(); c.fillStyle = '#d9a83a'; c.beginPath(); c.ellipse(w / 2, h / 2, 50, 28, 0, 0, 7); c.fill(); });
  mesh(new THREE.PlaneGeometry(4.2, 2.8), mat('#fff', { map: rug, r: .95 }), { rot: [-PI / 2, 0, 0], pos: [0, .01, .2], cast: false, recv: true, parent: sc });
  const tileM = mat('#fff', { map: iznikTex([6, 3]), r: .4 });
  const tileM2 = mat('#fff', { map: iznikTex([5, 3]), r: .4 });
  // back wall with window opening x[-1.1,1.1] y[2,4.4]
  const bw = (w, h, x, y) => mesh(box(w, h, .4), tileM, { pos: [x, y, -4], parent: sc, recv: true });
  bw(4.9, 6, -3.55, 3); bw(4.9, 6, 3.55, 3); bw(2.2, 2, 0, 1); bw(2.2, 1.6, 0, 5.2);
  for (let i = 0; i < 5; i++) mesh(cyl(.035, .035, 2.4, 8), mat('#2b2b2b', { m: .7, r: .4 }), { pos: [-.88 + i * .44, 3.2, -3.9], parent: sc });
  mesh(new THREE.PlaneGeometry(4, 4), mat('#000', { e: '#cfe6ff', ei: 1.4 }), { pos: [0, 3.2, -5.6], cast: false, recv: false, parent: sc });
  // side walls (left has door opening z[-1.1,1.1], y[0,3.6])
  const lw = (d, h, z, y) => mesh(box(.4, h, d), tileM2, { pos: [-5, y, z], parent: sc, recv: true });
  lw(2.9, 6, -2.55, 3); lw(2.9, 6, 2.55, 3); lw(2.2, 2.4, 0, 4.8);
  mesh(box(.4, 6, 8), tileM2, { pos: [5, 3, 0], parent: sc, recv: true });
  mesh(box(10.4, .3, 8.4), mat('#3a2616', { r: .8 }), { pos: [0, 6.1, 0], parent: sc });
  const corridor = mesh(new THREE.PlaneGeometry(3, 4), mat('#000', { e: '#ffd79a', ei: 1.2, unique: true }), { pos: [-6.2, 1.8, 0], rot: [0, PI / 2, 0], cast: false, recv: false, parent: sc });
  const hinge = group(sc, [-4.85, 0, -1.1]);
  mesh(box(.18, 3.6, 2.2), mat('#fff', { map: woodTex('#5a361c', [1, 2]), r: .7 }), { pos: [0, 1.8, 1.1], parent: hinge });
  for (const y of [.8, 2.8]) mesh(box(.22, .14, 2.25), mat('#2b2b2b', { m: .8, r: .4 }), { pos: [0, y, 1.1], parent: hinge });
  const doorLight = new THREE.PointLight('#ffcc88', 0, 14, 1.4); doorLight.position.set(-4, 2.2, 0); sc.add(doorLight);
  const win = new THREE.SpotLight('#dfeeff', 60, 30, .5, .5, 1.2); win.position.set(0, 7.5, -10); win.target.position.set(0, 0, 1.2); win.castShadow = true; win.shadow.mapSize.set(1024, 1024); win.shadow.bias = -.001; sc.add(win); sc.add(win.target);
  // cushion, table, candle
  mesh(rbox(1.6, .35, 1.3, .15), mat('#7a1f2e', { r: .8 }), { pos: [0, .18, 0], parent: sc });
  mesh(rbox(1.5, .4, .3, .12), mat('#8a2a3a', { r: .8 }), { pos: [0, .5, -.6], parent: sc });
  mesh(cyl(.5, .5, .08, 24), mat('#fff', { map: woodTex('#7a4a28'), r: .5 }), { pos: [1.6, .45, .4], parent: sc });
  mesh(cyl(.08, .1, .45, 12), mat('#7a4a28'), { pos: [1.6, .2, .4], parent: sc });
  const candle = mesh(cyl(.06, .06, .4, 16), mat('#f3ead8', { r: .6 }), { pos: [1.6, .69, .4], parent: sc });
  const flame = mesh(sphere(.05), mat('#ffcc66', { e: '#ffaa33', ei: 3 }), { pos: [1.6, .95, .4], scale: [1, 2, 1], cast: false, parent: sc });
  const cl = new THREE.PointLight('#ffb766', 3, 7, 1.5); cl.position.set(1.6, 1.2, .4); sc.add(cl);
  // globe
  const gTex = canvasTex(512, 256, (c, w, h) => { c.fillStyle = '#2c6fa8'; c.fillRect(0, 0, w, h); c.fillStyle = '#5a9a4a'; for (let i = 0; i < 14; i++) { c.beginPath(); c.ellipse(rnd(i) * w, 40 + rnd(i * 3) * (h - 80), 20 + rnd(i * 5) * 60, 15 + rnd(i * 7) * 40, rnd(i) * 3, 0, 7); c.fill(); } c.strokeStyle = 'rgba(255,255,255,.3)'; c.lineWidth = 2; for (let i = 1; i < 6; i++) { c.beginPath(); c.moveTo(0, i * h / 6); c.lineTo(w, i * h / 6); c.stroke(); } });
  const globe = group(sc, [-1.5, 0, .9]);
  const gstand = mesh(cyl(.06, .2, .9, 12), mat('#7a4a28'), { pos: [0, .45, 0], parent: globe });
  const gball = mesh(sphere(.3), mat('#fff', { map: gTex, r: .4 }), { pos: [0, 1.15, 0], parent: globe });
  // characters
  const pr = person({ coat: '#5a2a7a', hat: 'turban', turbanScale: 1.2, sash: '#d9a83a', robe: 1, front: true, cuffs: true, beard: '#3a2a1c', seed: 7 });
  const hair = mesh(new THREE.SphereGeometry(.355, 32, 16, 0, PI * 2, 0, PI / 2.3), mat('#2a1d16', { r: .8 }), { pos: [0, .02, -.02], parent: pr.head });
  pr.root.position.set(0, .3, .1); sc.add(pr.root);
  const ga = person({ coat: '#2f5d8a', hat: 'bork', mustache: '#2b1d14', robe: .7, seed: 8 }); sc.add(ga.root);
  const gb = person({ coat: '#1f6b4f', hat: 'bork', beard: '#3a2a1c', robe: .7, seed: 9 }); sc.add(gb.root);
  const q = labelSprite('?', { size: 220, color: '#ffd84d', scale: 2.4 }); q.position.set(.3, 3.0, .2); sc.add(q);
  const dust = particles(60, { additive: true }); sc.add(dust);
  const C = S.cues, P = S.P;
  return {
    update(t, cam) {
      if (t < P(1)) {
        pf.wave(t); g1.pose({ t, head: { yaw: .1 } }); g2.pose({ t, head: { yaw: -.1 } });
        shot(cam, t, [{ at: S.start, p: [0, 2.5, 24], q: [0, 4.5, 13], l: [0, 6, -12], l2: [0, 8, -12], fov: 40 }]);
        return { scene: ex };
      }
      const door = C.door, dec = C.decades, crown = C.crown;
      // door: open -> slam shut -> burst open
      const shut = easeIn(prog(t, door - .35, .35)), burst = easeOut(prog(t, crown - .3, .5));
      hinge.rotation.y = lerp(-1.6 * (1 - shut), -1.9, burst);
      corridor.material.emissiveIntensity = 1.2 * (1 - shut) + 2.5 * burst;
      doorLight.intensity = 25 * burst;
      // guards walk out
      const gw = prog(t, P(1) + .3, door - P(1) - .6);
      [[ga, -2.4, 1.2], [gb, -2.8, -.8]].forEach(([g, x, z], i) => {
        const k = clamp(gw * 1.2 - i * .15);
        g.root.position.set(lerp(x, -7.5, k), 0, lerp(z, 0, k)); g.root.rotation.y = k > 0 ? -PI / 2 : PI / 2 - .4;
        g.pose({ t, walk: k > 0 && k < 1 ? t * 9 : null, mood: 'neutral' });
        g.root.visible = k < .98;
      });
      // timelapse
      const tl = prog(t, dec, crown - dec - .2);
      const cyc = tl > 0 && tl < 1 ? (Math.sin(tl * PI * 14) * .5 + .5) : 1;
      win.intensity = 60 * (.15 + .85 * cyc);
      win.color = lerpCol('#7c8cff', '#fff0d8', cyc);
      hemi.intensity = .5 + .35 * cyc; roomL.intensity = 6 + 6 * cyc;
      candle.scale.y = Math.max(.15, 1 - tl * .85); candle.position.y = .49 + .2 * candle.scale.y; flame.position.y = .49 + .4 * candle.scale.y + .06;
      flame.scale.set(1, 2 + Math.sin(t * 20) * .3, 1); cl.intensity = 2.5 + Math.sin(t * 13) * .4;
      cl.position.y = flame.position.y + .2;
      // beard growth + turban drop
      pr.beard.scale.setScalar(lerp(.02, 1.15, ease(tl)));
      pr.beard.children[0].material.color = lerpCol('#3a2a1c', '#9a9590', ease(tl));
      const td = easeOut(prog(t, crown + .2, .7));
      pr.hat.visible = t > crown; pr.hat.position.y = lerp(3, 0, td);
      hair.visible = true;
      const stand = ease(prog(t, crown + .6, .8));
      pr.root.position.y = lerp(.3, 0, stand);
      // globe handover
      const gk = ease(prog(t, crown + 1.6, .8)), flip = ease(prog(t, crown + 2.6, .9));
      globe.position.set(lerp(-1.5, -.05, gk), lerp(0, -.05, gk), lerp(.9, .8, gk));
      gstand.visible = gk < .5;
      gball.rotation.set(flip * PI, t * .6, 0);
      q.visible = t > crown + 3.2; q.scale.setScalar(2.4 * back(prog(t, crown + 3.2, .4))); q.position.y = 3.0 + Math.sin(t * 3) * .05;
      pr.pose({ t, sit: 1 - stand, lean: tl > 0 && tl < 1 ? .25 * tl : 0, mood: t > crown ? (t > crown + 2.6 ? 'shock' : 'happy') : (t > door ? 'sad' : 'neutral'), head: { yaw: t < door ? -.6 : 0, pitch: tl > 0 && tl < 1 ? .25 : (t > crown + 2.6 ? .25 : 0), roll: t > crown + 3 ? .25 : 0 }, armL: gk > 0 ? { x: 1.1, z: .3, el: .6 } : { x: .5, z: .3, el: 1.3 }, armR: gk > 0 ? { x: 1.1, z: .3, el: .6 } : { x: .5, z: .3, el: 1.3 }, look: t > crown + 2.6 ? [0, -.6] : [0, 0] });
      for (let j = 0; j < 60; j++) { const k = (t * .03 + rnd(j)) % 1; dust.set(j, -1 + rnd(j * 3) * 2, 1 + k * 3, -3.5 + rnd(j * 5) * 3 + k * 2, .03, .6 * Math.sin(k * PI) * cyc, col('#fff2d8')); }
      dust.commit();
      const slam = t > door && t < door + .4 ? .06 * (1 - prog(t, door, .4)) : 0;
      shot(cam, t, [
        { at: P(1), p: [4.2, 3.6, 7.6], q: [3.2, 3.2, 6.4], l: [-1.4, 1.4, -.4], fov: 38 },
        { at: door - .7, p: [-.6, 2.3, 4.6], q: [-.9, 2.2, 4.1], l: [-4.8, 1.7, -.1], fov: 44 },
        { at: door + 1.1, p: [2.6, 2.6, 6.4], q: [2.2, 2.4, 5.6], l: [0, 1.2, 0], fov: 36 },
        { at: P(2) - .2, p: [0, 2.0, 5.4], q: [0, 1.85, 4.4], l: [0, 1.35, 0], fov: 34 },
        { at: crown - .4, p: [2.8, 3.1, 6.4], q: [1.8, 2.8, 5.4], l: [-.8, 1.7, 0], fov: 38 },
        { at: crown + 2.4, p: [.9, 2.1, 3.4], q: [.6, 2.05, 3.0], l: [0, 1.75, 0], fov: 34 },
      ], slam);
      return { scene: sc, overlay: tl > 0 && t < crown ? { counter: { label: 'YEARS IN THE CAGE', value: String(Math.round(ease(tl) * 39)) } } : null };
    }
  };
}

// ===================================================================== 3. JANISSARIES
export function janissary(S) {
  const sc = new THREE.Scene();
  const sky = skyDome(sc, '#3d7fd0', '#b8d6ee', '#f0e6d8'); sky.uniforms.sunDir.value = V(.6, .5, -1).normalize(); sky.uniforms.sunAmt.value = .5;
  sc.fog = new THREE.Fog('#d9e4ea', 30, 120);
  const L = stdLights(sc, { sun: '#fff0d8', sunI: 3, sunPos: [9, 14, 9], sky: '#e8f2ff', ground: '#8a7458', hemi: 1.1, shadowSize: 14 });
  ground(sc, '#c2ad8e', stoneTex('#c9b69a', 'rgba(80,60,40,.35)', [40, 40]));
  const wallM = mat('#efe3cf', { r: .85 }), tileM = mat('#fff', { map: iznikTex([12, 3]), r: .5 });
  mesh(box(34, 8, .6), tileM, { pos: [0, 4, -9], parent: sc });
  for (let x = -12; x <= 12; x += 3) {
    mesh(cyl(.28, .33, 4, 16), mat('#e9e2d6', { r: .5 }), { pos: [x, 2, -6], parent: sc });
    mesh(cyl(.45, .45, .3, 16), mat('#d9a83a', { r: .4, m: .5 }), { pos: [x, 4.1, -6], parent: sc });
    if (x < 12) mesh(torus(1.5, .22, PI), wallM, { pos: [x + 1.5, 4.1, -6], parent: sc });
  }
  mesh(box(28, 1.8, .7), wallM, { pos: [0, 6, -6], parent: sc });
  mesh(box(28, .3, 3.5), mat('#9a5a3a', { r: .8 }), { pos: [0, 7, -7.5], parent: sc });
  for (const [x, r] of [[-8, 3], [0, 4.5], [8, 3]]) mesh(new THREE.SphereGeometry(r, 32, 16, 0, PI * 2, 0, PI / 2), mat('#7a838a', { r: .45, m: .3 }), { pos: [x, 7, -12], parent: sc });
  for (const x of [-15, 15]) { const c = cypress(7); c.position.set(x, 0, -4); sc.add(c); }
  // cauldron + fire
  const pivot = group(sc, [1.25, 0, 1.6]);
  const caul = group(pivot, [-.95, .55, 0]);
  const copper = mat('#b8662e', { m: .85, r: .3 });
  const prof = [[0, 0], [.55, .02], [.85, .25], [.95, .6], [.98, .95], [1.06, 1.0], [1.06, 1.06], [.94, 1.04]].map(([x, y]) => new THREE.Vector2(x, y));
  mesh(new THREE.LatheGeometry(prof, 40), copper, { parent: caul });
  mesh(new THREE.LatheGeometry(prof.map(v => new THREE.Vector2(v.x * .97, v.y + .01)), 40), mat('#7a3a18', { m: .7, r: .4, side: THREE.BackSide }), { parent: caul });
  for (const s of [-1, 1]) mesh(torus(.18, .04), copper, { pos: [s * 1.05, .9, 0], rot: [0, PI / 2, 0], parent: caul });
  const soup = mesh(cyl(.9, .9, .02, 32), mat('#c98a3a', { r: .3 }), { pos: [0, .9, 0], parent: caul, cast: false });
  for (let i = 0; i < 3; i++) { const a = i * PI * 2 / 3; mesh(cyl(.04, .04, .9, 8), mat('#2b2b2b', { m: .7 }), { pos: [.3 + Math.cos(a) * .8, .45, 1.6 + Math.sin(a) * .8], rot: [Math.sin(a) * .2, 0, -Math.cos(a) * .2], parent: sc }); }
  const fr = fire(sc, [.3, 0, 1.6], .9);
  const puddle = mesh(cyl(1, 1, .02, 32), mat('#b87a30', { r: .2 }), { pos: [2.6, .02, 1.9], parent: sc, cast: false });
  // gold chest
  const chest = group(sc, [-4.2, 0, -.8]);
  mesh(rbox(1.4, .8, .9, .06), mat('#fff', { map: woodTex('#6b3a1a'), r: .6 }), { pos: [0, .4, 0], parent: chest });
  const gold = mat('#f0b93a', { m: .95, r: .22 });
  for (let i = 0; i < 26; i++) mesh(cyl(.09, .09, .025, 16), gold, { pos: [(rnd(i) - .5) * 1.1, .82 + rnd(i * 3) * .12, (rnd(i * 5) - .5) * .6], rot: [rnd(i) * .6, 0, rnd(i * 2) * .6], parent: chest, cast: false });
  // janissaries
  const J1 = person({ coat: '#b3262e', hat: 'bork', mustache: '#2b1d14', sash: '#2f5d8a', robe: .7, cuffs: true, seed: 11 });
  const J2 = person({ coat: '#2f5d8a', hat: 'bork', beard: '#3a2a1c', sash: '#b3262e', robe: .7, seed: 12 });
  const J3 = person({ coat: '#1f6b4f', hat: 'bork', mustache: '#4a3224', sash: '#d9a83a', robe: .7, seed: 13 });
  const J4 = person({ coat: '#8a2a5a', hat: 'bork', beard: '#2b1d14', sash: '#d9a83a', robe: .7, seed: 14 });
  [J1, J2, J3, J4].forEach(j => sc.add(j.root));
  const coin = mesh(cyl(.09, .09, .025, 16), gold, { parent: J3.arms[1].hand, pos: [0, -.08, .05], rot: [PI / 2, 0, 0], cast: false });
  // Selim + new army
  const sel = person({ coat: '#5a2a7a', hat: 'turban', turbanTop: '#5a2a7a', turbanScale: 1.15, beard: '#2a1d14', sash: '#d9a83a', robe: 1, front: true, cuffs: true, seed: 15 }); sc.add(sel.root);
  const scroll = mesh(cyl(.07, .07, .6, 12), mat('#f0e2c0', { r: .8 }), { rot: [0, 0, PI / 2], pos: [0, -.05, .08], parent: sel.arms[1].hand });
  const nz = [0, 1].map(i => { const p = person({ coat: '#1d2f5a', hat: 'fez', mustache: '#2b1d14', robe: .1, buttons: true, cuffs: true, pants: '#e8e0d0', boots: '#151515', seed: 16 + i }); sc.add(p.root); mesh(cyl(.03, .03, 1.9, 8), mat('#4a3020'), { pos: [0, .3, .05], parent: p.arms[1].hand }); return p; });
  const splash = particles(140); sc.add(splash);
  const steam = particles(50); sc.add(steam);
  const W = S.W, C = S.cues, P = S.P;
  return {
    update(t, cam) {
      const flip = C.flip, kick = prog(t, flip - .35, .3) * (1 - prog(t, flip + .3, .4));
      const tip = back(prog(t, flip - .05, .75));
      pivot.rotation.z = -1.95 * tip;
      soup.visible = tip < .2;
      fr.update(t, 1 - prog(t, flip + .2, .6));
      puddle.scale.set(easeOut(prog(t, flip + .25, .8)) * 1.6 + .001, 1, easeOut(prog(t, flip + .25, .8)) * 1.1 + .001);
      for (let i = 0; i < 140; i++) {
        const k = prog(t, flip + .1 + rnd(i) * .15, .9); const a = (rnd(i * 3) - .5) * 1.6, v = 2 + rnd(i * 7) * 3;
        splash.set(i, 1 + Math.cos(a) * v * k * 1.2, 1.2 + v * k * 1.3 - 6 * k * k, 1.6 + Math.sin(a) * v * k, k > 0 && k < 1 ? .12 + rnd(i) * .1 : 0, .95, col('#c98a3a'));
      }
      splash.commit();
      for (let i = 0; i < 50; i++) { const k = ((t * .4) + i / 50) % 1; const burst = prog(t, flip + .2, 1.5); steam.set(i, .3 + (rnd(i) - .5) * (1 + burst * 3), 1.8 + k * 2.5, 1.6 + (rnd(i * 2) - .5), .5 + k * 1.2 + burst * .8, (.3 * (1 - prog(t, flip + .1, .3)) + .5 * (burst > 0 && burst < 1 ? 1 - burst : 0)) * Math.sin(k * PI), col('#f4f4f4')); }
      steam.commit();
      const angry = t > flip - .4;
      const ov = C.overthrow, charge = ease(prog(t, ov - .1, .9));
      const fist = { x: 2.6 + Math.sin(t * 10) * .15, z: .3, el: .4 };
      J1.root.position.set(-1.25 + charge * 3.6, 0, 1.3); J1.root.rotation.y = PI / 2 - .5 + (charge > 0 ? .3 : 0);
      J1.pose({ t, kick, mood: angry ? 'angry' : 'smug', armR: angry && t > flip + .4 ? fist : { x: .2, z: .2 }, armL: { x: .1, z: .3, el: .9 }, walk: charge > 0 && charge < 1 ? t * 11 : null, head: { yaw: angry ? 0 : .3 } });
      J2.root.position.set(2.9 + charge * 1.0, 0, .4); J2.root.rotation.y = -PI / 2 + .6 - (t > C.selim ? 1.2 : 0);
      J2.pose({ t, mood: angry ? 'angry' : 'neutral', armL: angry && t > flip + .5 ? fist : { x: .1 }, armR: angry && t > flip + .6 ? fist : { x: .1 }, head: { yaw: -.2 } });
      J3.root.position.set(-4.2 + charge * 4, t < flip ? .45 : 0, -.4); J3.root.rotation.y = .5;
      J3.pose({ t, sit: t < flip ? 1 : 0, mood: t < flip ? 'happy' : 'angry', armR: t < flip ? { x: 1.2 + Math.sin(t * 6) * .25, z: .1, el: 1.2 } : fist, armL: { x: .8, el: 1.2 }, head: { pitch: t < flip ? .35 : 0 }, look: t < flip ? [0, -.7] : [0, 0], walk: charge > 0 && charge < 1 ? t * 11 : null });
      coin.visible = t < flip;
      J4.root.position.set(4.2 + charge * .6, 0, -1.8); J4.root.rotation.y = -.6;
      J4.pose({ t, mood: t < flip ? 'smug' : 'angry', armR: t < flip ? { x: 1.6 + Math.sin(t * 4) * .3, el: 1.6 } : fist, head: { pitch: .05 } });
      // Selim enters
      const se = C.selim, ent = prog(t, se, 2.2);
      const fall = ease(prog(t, ov + .45, .7));
      sel.root.position.set(lerp(12, 5.2, ent) + fall * .8, 0, 1.4); sel.root.rotation.set(0, -PI / 2 + .45, -fall * 1.25);
      sel.pose({ t, walk: ent < 1 ? t * 8 : null, mood: t > ov ? 'shock' : 'happy', armR: { x: 1.3, z: .3, el: .5 }, armL: { x: t > ov ? 2.4 : .1, z: .4 } });
      sel.hat.position.set(fall * .5, fall * 2.2 - fall * fall * 1.6, 0); sel.hat.rotation.set(0, 0, fall * 2.4);
      scroll.visible = fall < .5;
      sel.root.visible = t > se;
      nz.forEach((p, i) => { p.root.position.set(lerp(14.5 + i * 1.4, 7 + i * .7, prog(t, se + .3, 2.2)), 0, .2 + i * 1.7); p.root.rotation.y = -PI / 2 + .4; p.pose({ t, walk: prog(t, se + .3, 2.2) < 1 ? t * 8 + i : null, mood: t > ov ? 'shock' : 'neutral', armR: { x: .3, z: .1, el: .9 } }); p.root.visible = t > se; });
      shot(cam, t, [
        { at: S.start, p: [0, 9, 22], q: [0, 5.5, 15], l: [0, 1.6, -1], fov: 42 },
        { at: W('rich') - .3, p: [-2.6, 1.9, 2.6], q: [-2.9, 1.8, 1.8], l: [-4.1, 1.15, -.5], fov: 36 },
        { at: P(1), p: [1.3, 1.15, 7.6], q: [1.0, 1.1, 6.6], l: [-.4, 1.25, 1.4], fov: 36 },
        { at: flip + 1.1, p: [-.4, 2.1, 5.6], q: [-.5, 2.1, 4.8], l: [-1.25, 1.85, 1.3], fov: 36 },
        { at: se, p: [-1, 3, 13], q: [-.4, 2.8, 11.8], l: [3.6, 1.6, .6], fov: 40 },
        { at: ov - .25, p: [3.2, 2.4, 9], q: [3.6, 2.6, 9.8], l: [4.4, 1.3, .8], fov: 40 },
      ], t > ov + .4 && t < ov + 1 ? .08 : (t > flip && t < flip + .35 ? .07 : 0));
      return { scene: sc, overlay: t > ov + .6 ? { stamp: { text: 'OVERTHROWN', sub: '1807', k: prog(t, ov + .6, .35) } } : null };
    }
  };
}

// ===================================================================== 4. MONEY
export function money(S) {
  // --- Europe industrial
  const eu = new THREE.Scene();
  const sky = skyDome(eu, '#6f8399', '#b9c2c8', '#c9c6be'); sky.uniforms.sunAmt.value = .2;
  eu.fog = new THREE.Fog('#b4b8b8', 25, 130);
  stdLights(eu, { sun: '#ffe9cf', sunI: 2.2, sunPos: [10, 12, 8], sky: '#d0dae4', ground: '#5a5040', hemi: 1.2, shadowSize: 18 });
  ground(eu, '#6f7a52');
  const railM = mat('#8a8f96', { m: .8, r: .35 });
  for (const z of [-.75, .75]) mesh(box(300, .12, .1), railM, { pos: [0, .2, z], parent: eu });
  const sl = new THREE.InstancedMesh(box(.3, .12, 2.2), mat('#4a3424'), 300); for (let i = 0; i < 300; i++) sl.setMatrixAt(i, new THREE.Matrix4().makeTranslation(-150 + i, .08, 0)); sl.receiveShadow = true; eu.add(sl);
  mesh(box(300, .1, 3.4), mat('#7a7066', { r: 1 }), { pos: [0, .03, 0], parent: eu, cast: false });
  const brick = mat('#fff', { map: canvasTex(256, 256, (c, w, h) => { c.fillStyle = '#8a4a36'; c.fillRect(0, 0, w, h); c.strokeStyle = '#5e2e20'; c.lineWidth = 3; for (let y = 0; y < 16; y++) { c.beginPath(); c.moveTo(0, y * 16); c.lineTo(w, y * 16); c.stroke(); for (let x = 0; x < 8; x++) { c.beginPath(); c.moveTo(x * 32 + (y % 2) * 16, y * 16); c.lineTo(x * 32 + (y % 2) * 16, y * 16 + 16); c.stroke(); } } }, [4, 2]), r: .9 });
  const chim = [];
  for (let i = 0; i < 6; i++) {
    const x = -24 + i * 10, z = -16 - rnd(i) * 10;
    mesh(box(8, 5 + rnd(i) * 3, 6), brick, { pos: [x, 3, z], parent: eu });
    for (let k = 0; k < 3; k++) mesh(box(2.7, 1.2, 6.1), mat('#4a4f57', { r: .8 }), { pos: [x - 2.7 + k * 2.7, 6.2 + rnd(i) * 1.5, z], rot: [0, 0, .5], parent: eu });
    const h = 12 + rnd(i * 3) * 6; mesh(cyl(.6, .9, h, 16), brick, { pos: [x + 2.5, h / 2, z - 2], parent: eu }); chim.push([x + 2.5, h, z - 2]);
  }
  const smoke = particles(chim.length * 26 + 90); eu.add(smoke);
  const loco = group(eu, [0, 0, 0]);
  const green = mat('#1f4a32', { r: .4, m: .3 }), black = mat('#1a1a1a', { r: .5, m: .4 }), brass = mat('#d9a83a', { m: .9, r: .25 }), red = mat('#9a1f1f', { r: .5 });
  mesh(cyl(.85, .85, 4.2, 28), green, { pos: [.5, 1.9, 0], rot: [0, 0, PI / 2], parent: loco });
  mesh(cyl(.88, .88, .6, 28), black, { pos: [2.7, 1.9, 0], rot: [0, 0, PI / 2], parent: loco });
  mesh(cyl(.25, .35, 1.1, 16), black, { pos: [2.5, 3.1, 0], parent: loco });
  mesh(sphere(.35), brass, { pos: [.8, 2.8, 0], scale: [1, .8, 1], parent: loco });
  mesh(rbox(1.8, 2.4, 2.1, .08), green, { pos: [-2.4, 2.4, 0], parent: loco });
  mesh(rbox(2, .2, 2.3, .05), black, { pos: [-2.4, 3.65, 0], parent: loco });
  mesh(box(6.6, .35, 2.1), red, { pos: [0, .95, 0], parent: loco });
  const wheels = [];
  for (const x of [-1.8, -.3, 1.2]) for (const s of [-1, 1]) { const w = mesh(cyl(.7, .7, .14, 24), mat('#8a1f1f', { r: .5 }), { pos: [x, .75, s * .95], rot: [PI / 2, 0, 0], parent: loco }); wheels.push(w); }
  const tender = group(loco, [-5.4, 0, 0]); mesh(rbox(3.2, 1.8, 2.1, .08), green, { pos: [0, 1.8, 0], parent: tender }); mesh(box(3.3, .3, 2.1), black, { pos: [0, .85, 0], parent: tender });
  for (const x of [-1, 1]) for (const s of [-1, 1]) mesh(cyl(.45, .45, .12, 20), black, { pos: [x, .5, s * .95], rot: [PI / 2, 0, 0], parent: tender });
  for (let c = 0; c < 2; c++) { const g = group(loco, [-10 - c * 5.4, 0, 0]); mesh(rbox(4.8, 2.4, 2.2, .1), mat('#6b2a1e', { r: .6 }), { pos: [0, 2.1, 0], parent: g }); mesh(rbox(5, .2, 2.4, .08), black, { pos: [0, 3.35, 0], parent: g }); for (let k = 0; k < 4; k++) for (const s of [-1, 1]) mesh(box(.6, .6, .02), mat('#ffe9b0', { e: '#ffd27a', ei: .6 }), { pos: [-1.6 + k * 1.05, 2.4, s * 1.11], parent: g, cast: false }); }
  // --- treasury office
  const sc = new THREE.Scene(); sc.background = col('#140e0a');
  const hemi = new THREE.HemisphereLight('#ffe6c8', '#3a2a1a', .7); sc.add(hemi);
  const key = new THREE.DirectionalLight('#ffe3b8', 2.6); key.position.set(5, 8, 6); key.castShadow = true; key.shadow.mapSize.set(2048, 2048); Object.assign(key.shadow.camera, { left: -8, right: 8, top: 8, bottom: -8 }); key.shadow.bias = -.0005; sc.add(key);
  const fill = new THREE.PointLight('#ffb070', 6, 12, 1.5); fill.position.set(-3, 3, 2); sc.add(fill);
  const wood = mat('#fff', { map: woodTex('#5a3418', [2, 2]), r: .55 });
  mesh(new THREE.PlaneGeometry(16, 12), mat('#fff', { map: woodTex('#4a2c16', [4, 4]), r: .6 }), { rot: [-PI / 2, 0, 0], cast: false, recv: true, parent: sc });
  mesh(box(16, 7, .3), mat('#fff', { map: iznikTex([8, 4]), r: .5 }), { pos: [0, 3.5, -4], parent: sc, recv: true });
  mesh(box(16, 1.4, .35), wood, { pos: [0, .7, -3.9], parent: sc });
  mesh(rbox(5.2, .16, 2, .04), wood, { pos: [0, 1.05, 0], parent: sc });
  mesh(box(5, .95, .1), wood, { pos: [0, .5, .9], parent: sc });
  // coin stacks + IOUs
  const gold = mat('#f0b93a', { m: .95, r: .22 });
  const stacks = Array.from({ length: 8 }, (_, i) => mesh(cyl(.12, .12, 1, 20), gold, { pos: [-1.55 + (i % 4) * .28, 1.13, .1 + Math.floor(i / 4) * .3], parent: sc }));
  const iouT = textTex([['IOU', 220, '#8a1f24', 240]], { w: 512, h: 512, bg: '#f3ead6' });
  const ious = Array.from({ length: 14 }, (_, i) => mesh(box(.75, .04, .55), [mat('#efe5cf'), mat('#efe5cf'), mat('#fff', { map: iouT }), mat('#efe5cf'), mat('#efe5cf'), mat('#efe5cf')], { pos: [1.8 + (rnd(i) - .5) * .08, 1.15 + i * .045, .25], rot: [0, (rnd(i * 3) - .5) * .4, 0], parent: sc }));
  const chest = group(sc, [-1.7, 0, 1.6]);
  mesh(rbox(1.3, .75, .85, .05), wood, { pos: [0, .38, 0], parent: chest });
  mesh(box(1.15, .02, .7), mat('#111'), { pos: [0, .74, 0], parent: chest, cast: false });
  const lid = group(chest, [0, .76, -.42]); mesh(rbox(1.32, .14, .86, .05), wood, { pos: [0, 0, .42], parent: lid }); mesh(box(.2, .2, .05), brass, { pos: [0, -.05, .86], parent: lid });
  const sack = group(sc, [-2.3, 0, .5]);
  mesh(sphere(.42), mat('#b89a6a', { r: 1 }), { pos: [0, .34, 0], scale: [1, .95, .9], parent: sack });
  mesh(cone(.18, .3, 12), mat('#b89a6a', { r: 1 }), { pos: [0, .82, 0], parent: sack });
  mesh(torus(.12, .03), mat('#6b4a2b'), { pos: [0, .74, 0], rot: [PI / 2, 0, 0], parent: sack });
  const tt = textTex([['TAXES', 150, '#3a2414', 128]], { w: 512, h: 256 });
  mesh(new THREE.PlaneGeometry(.62, .31), mat('#fff', { map: tt, transparent: true }), { pos: [0, .35, .39], parent: sack, cast: false });
  const sul = person({ coat: '#1d2238', hat: 'fez', beard: '#2b1d14', robe: .35, buttons: true, cuffs: true, seed: 21 }); sul.root.position.set(-.8, 0, -1.1); sul.root.rotation.y = .3; sc.add(sul.root);
  const bank = person({ coat: '#1c1c1f', hat: 'tophat', mustache: '#7a6040', monocle: true, robe: .25, collar: '#ffffff', tie: '#6a1420', pants: '#2a2a2a', boots: '#111', seed: 22, skin: '#f4d3b5' }); bank.root.position.set(.85, 0, -1.1); bank.root.rotation.y = -.3; sc.add(bank.root);
  const moths = particles(40); sc.add(moths);
  const C = S.cues, P = S.P;
  return {
    update(t, cam) {
      if (t < P(1)) {
        const k = prog(t, C.train - 1.2, 5.2); const x = lerp(-34, 30, k);
        loco.position.x = x; wheels.forEach(w => w.rotation.y = -x / .7);
        chim.forEach(([cx, h, cz], i) => smokeColumn(smoke, i * 26, i * 26 + 26, t + i, { x: cx, y: h, z: cz, rise: 9, spread: 2.5, size: 3, life: 6, alpha: .5, wind: .5, color: '#6f6f72' }));
        const base = chim.length * 26;
        for (let i = 0; i < 90; i++) { const age = (i / 90) * 2.4; const te = t - age; const xe = lerp(-34, 30, prog(te, C.train - 1.2, 5.2)); const a = age / 2.4; smoke.set(base + i, xe + 2.5 - age * 1.2, 3.6 + age * 2.2, (rnd(i) - .5) * age * 1.4, .9 + a * 3.5, .7 * (1 - a) * (te > C.train - 1.2 ? 1 : 0), col('#e9e9ea')); }
        smoke.commit();
        shot(cam, t, [{ at: S.start, p: [9, 1.3, 9], q: [6, 1.6, 8], l: [-2, 2, -1], l2: [2, 2.2, -2], fov: 38 }], k > .3 && k < .7 ? .02 : 0);
        return { scene: eu };
      }
      const b1 = C.borrow1, b2 = C.borrow2, br = C.bankrupt, tx = C.taxes;
      const g1 = ease(prog(t, b1, 1)), g2 = ease(prog(t, b2, 1)), spend = ease(prog(t, br - 1.4, 1.2));
      stacks.forEach((s, i) => { const h = Math.max(.02, ((i < 4 ? g1 : g2) * (.22 + rnd(i) * .25)) * (1 - spend)); s.scale.y = h; s.position.y = 1.13 + h / 2; });
      const n = Math.floor(lerp(0, 7, g1) + lerp(0, 7, g2));
      ious.forEach((m, i) => m.visible = i < n);
      lid.rotation.x = -1.9 * back(prog(t, br, .6));
      const sk = ease(prog(t, tx, .9));
      sack.position.set(lerp(-2.3, 1.55, sk), lerp(0, 1.13, sk) + Math.sin(sk * PI) * .9, lerp(.5, -.25, sk));
      for (let i = 0; i < 40; i++) { const k = prog(t, br + .2 + rnd(i) * .5, 1.8); moths.set(i, -1.7 + (rnd(i * 3) - .5) * k * 2.4, .8 + k * 1.6, 1.6 + (rnd(i * 5) - .5) * k * 1.5, k > 0 && k < 1 ? .25 + k * .6 : 0, .5 * (1 - k), col('#8a7a66')); }
      moths.commit();
      const sad = t > br;
      sul.pose({ t, mood: sad ? (t < br + 1.2 ? 'shock' : 'sad') : 'happy', armL: t < br ? { x: .9, z: .3, el: 1 } : { x: .3 }, armR: t > b1 && t < br ? { x: 1.1, z: .1, el: .5 } : { x: .2 }, head: { yaw: sad ? -.5 : .25, pitch: sad ? .25 : 0 }, look: sad ? [-.5, -.6] : [.4, 0] });
      bank.pose({ t, mood: 'smug', armR: t > tx ? { x: 1.2, z: .3, el: .7 } : { x: t > b1 && t < b1 + 1 || t > b2 && t < b2 + 1 ? 1.3 : .2, z: .1, el: .3 }, armL: t > tx ? { x: 1.2, z: .3, el: .7 } : { x: .2, z: .2, el: 1.4 }, head: { yaw: t > tx ? .2 : -.3 } });
      shot(cam, t, [
        { at: P(1), p: [0, 2.6, 7.6], q: [0, 2.4, 6.4], l: [0, 1.55, -1], fov: 38 },
        { at: br - .2, p: [-.3, 2.0, 5.2], q: [-.4, 1.9, 4.5], l: [-1.15, 1.35, .3], fov: 38 },
        { at: tx - .5, p: [1.6, 2.5, 5.4], q: [1.4, 2.4, 4.7], l: [1.1, 1.7, -.6], fov: 40 },
      ], t > br && t < br + .3 ? .05 : 0);
      const debt = Math.round(lerp(0, 90, g1) + lerp(0, 110, g2));
      const ov = {};
      if (t > b1 - .2 && t < br + .3) ov.counter = { label: 'OTTOMAN DEBT', value: `£${debt} million` };
      if (t > br + .3 && t < tx - .6) ov.stamp = { text: 'BANKRUPT', sub: '1875', k: prog(t, br + .3, .35) };
      return { scene: sc, overlay: ov };
    }
  };
}

// ===================================================================== 5. NATIONS
function proj(lon, lat) { return [(lon - 33) * .79 * .36, -(lat - 37) * .36]; }
export function nations(S) {
  const sc = new THREE.Scene(); sc.background = col('#120d0a'); sc.fog = new THREE.Fog('#120d0a', 34, 70);
  const hemi = new THREE.HemisphereLight('#ffe2c0', '#2a1a10', 1.1); sc.add(hemi);
  const lamp = new THREE.SpotLight('#ffe0b0', 700, 30, .7, .6, 1.3); lamp.position.set(1, 14, 5); lamp.target.position.set(0, 0, -.5); lamp.castShadow = true; lamp.shadow.mapSize.set(2048, 2048); lamp.shadow.bias = -.0008; sc.add(lamp); sc.add(lamp.target);
  mesh(rbox(14, .5, 10, .1), mat('#fff', { map: woodTex('#4a2a14', [3, 2]), r: .5 }), { pos: [0, -.25, 0], parent: sc, recv: true });
  const mapT = canvasTex(1024, 720, (c, w, h) => {
    const g = c.createLinearGradient(0, 0, w, h); g.addColorStop(0, '#cfe0d8'); g.addColorStop(1, '#a9c6c4'); c.fillStyle = g; c.fillRect(0, 0, w, h);
    c.strokeStyle = 'rgba(60,80,90,.25)'; c.lineWidth = 2; for (let i = 0; i < 12; i++) { c.beginPath(); c.moveTo(i * w / 12, 0); c.lineTo(i * w / 12, h); c.stroke(); c.beginPath(); c.moveTo(0, i * h / 8); c.lineTo(w, i * h / 8); c.stroke(); }
    c.fillStyle = 'rgba(40,70,90,.45)'; c.font = 'italic 800 34px Montserrat'; c.textAlign = 'center'; c.fillText('BLACK SEA', w * .66, h * .27); c.fillText('MEDITERRANEAN', w * .36, h * .78);
    c.strokeStyle = '#6b4a2b'; c.lineWidth = 16; c.strokeRect(8, 8, w - 16, h - 16);
  });
  mesh(new THREE.PlaneGeometry(11.5, 8.1), mat('#fff', { map: mapT, r: .9 }), { rot: [-PI / 2, 0, 0], pos: [0, .01, 0], cast: false, recv: true, parent: sc });
  const extr = (pts) => { const sh = new THREE.Shape(pts.map(([lo, la]) => { const [x, z] = proj(lo, la); return new THREE.Vector2(x, -z); })); const g = new THREE.ExtrudeGeometry(sh, { depth: .16, bevelEnabled: true, bevelSize: .04, bevelThickness: .04, bevelSegments: 2 }); g.rotateX(-PI / 2); return g; };
  const ottoR = '#b51f2c';
  const core = [
    [[26, 40], [26.6, 41.1], [29, 41.2], [31.5, 41.2], [35, 42], [38, 41], [41.5, 41.5], [43.5, 41], [44.5, 39.5], [44, 37.2], [42, 37.2], [38, 36.8], [36, 36.2], [35, 36.6], [32, 36.1], [30, 36.2], [28, 36.7], [27, 37.5], [26.3, 38.5]],
    [[19.4, 42], [20.5, 42.3], [22.5, 42.6], [22.9, 42.1], [24, 41.6], [26, 41.7], [26.8, 41.3], [26, 40.6], [24, 40.8], [23.4, 40.2], [22.5, 40.4], [22.3, 39.4], [20.4, 39.4], [19.5, 40.2], [19.4, 41.5]],
  ];
  core.forEach(p => mesh(extr(p), mat(ottoR, { r: .55 }), { parent: sc }));
  const regs = [
    ['GREECE · 1830', 'greeks', '#2f74c0', [[20.6, 39.2], [22.3, 39.3], [23.3, 38.6], [24.1, 38.1], [23, 36.5], [22.4, 36.4], [21.6, 36.9], [21.2, 37.8]]],
    ['SERBIA · 1878', 'serbs', '#8a3fa0', [[19, 45], [21.4, 45], [22.7, 44.3], [22.6, 42.7], [21, 42.4], [19.4, 43], [19, 44.3]]],
    ['BULGARIA · 1908', 'bulgarians', '#e0a02a', [[22.8, 44.2], [25, 43.7], [28, 43.8], [28.4, 43.2], [27.7, 42.1], [26, 41.8], [24, 41.7], [22.9, 42.2], [22.7, 42.8]]],
    ['ARAB LANDS · 1918', 'arabs', '#2a8a4a', [[36, 36], [38, 36.6], [42, 37], [44.3, 36.9], [46, 35], [47.5, 31.5], [47, 29.6], [40, 29.2], [36.5, 29.4], [34.8, 29.6], [34.3, 31.2], [35, 33], [35.8, 35.2]]],
  ].map(([lab, cue, c, pts]) => {
    const g = group(sc); const m = mesh(extr(pts), mat(ottoR, { r: .55, unique: true }), { parent: g });
    const cx = pts.reduce((a, p) => a + p[0], 0) / pts.length, cy = pts.reduce((a, p) => a + p[1], 0) / pts.length; const [x, z] = proj(cx, cy);
    const s = labelSprite(lab, { size: 86, scale: 3.2, w: 1400 }); s.position.set(x, .9, z); g.add(s);
    return { g, m, cue, c, x, z, s };
  });
  const of = flag(ottoR, 'star', { pole: 1.4, w: .8, h: .55 }); of.position.set(proj(33, 39)[0], .2, proj(33, 39)[1]); sc.add(of);
  // bedroom
  const bd = new THREE.Scene(); bd.background = col('#0b0a12');
  bd.add(new THREE.HemisphereLight('#a0aad8', '#3a2a1a', .95));
  const lamp2 = new THREE.PointLight('#ffb766', 34, 14, 1.3); lamp2.position.set(1.8, 3.2, 2.2); lamp2.castShadow = true; bd.add(lamp2);
  const moon = new THREE.DirectionalLight('#8aa0ff', 1.2); moon.position.set(4, 6, -4); bd.add(moon);
  mesh(new THREE.PlaneGeometry(14, 12), mat('#fff', { map: woodTex('#3a2414', [4, 4]), r: .6 }), { rot: [-PI / 2, 0, 0], cast: false, recv: true, parent: bd });
  mesh(box(14, 7, .3), mat('#fff', { map: iznikTex([8, 4]), r: .5 }), { pos: [0, 3.5, -3], parent: bd, recv: true });
  mesh(box(2.6, 3.6, .2), mat('#3a2a5a', { e: '#20284a', ei: 1 }), { pos: [3.2, 3.5, -2.8], parent: bd, cast: false });
  mesh(rbox(3.2, .6, 4.6, .08), mat('#fff', { map: woodTex('#5a3418'), r: .5 }), { pos: [0, .45, 0], parent: bd });
  mesh(rbox(3.3, 2.2, .25, .08), mat('#fff', { map: woodTex('#5a3418'), r: .5 }), { pos: [0, 1.1, -2.3], parent: bd });
  mesh(rbox(3, .35, 4.3, .15), mat('#f2eee6', { r: .9 }), { pos: [0, .9, .05], parent: bd });
  mesh(rbox(1.6, .35, .7, .15), mat('#ffffff', { r: .9 }), { pos: [0, 1.25, -1.6], parent: bd });
  const sick = person({ coat: '#e8e2d6', hat: 'fez', beard: '#6a6660', robe: .2, seed: 31, skin: '#e2d2b0' });
  sick.root.position.set(0, 1.12, .55); sick.root.rotation.x = -PI / 2; bd.add(sick.root);
  const blanket = mesh(rbox(3.1, .35, 2.6, .15), mat('#7a2a3a', { r: .9 }), { pos: [0, 1.2, 1.0], parent: bd });
  mesh(cyl(.02, .02, .35, 8), mat('#ffffff', { r: .1 }), { pos: [.12, -.18, .45], rot: [1.2, 0, -.6], parent: sick.head, cast: false });
  const dips = [person({ coat: '#1c1c1f', hat: 'tophat', mustache: '#7a6040', monocle: true, robe: .25, collar: '#fff', tie: '#6a1420', seed: 32, skin: '#f4d3b5' }), person({ coat: '#3a4a6a', hat: 'pickel', mustache: '#c7a46a', robe: .25, buttons: true, cuffs: true, seed: 33, skin: '#f4d3b5' }), person({ coat: '#2a4a2a', hat: 'hair', beard: '#8a6a40', robe: .4, buttons: true, cuffs: true, seed: 34, skin: '#f4d3b5' })];
  dips.forEach((d, i) => { d.root.position.set(-2.4 - (i === 1 ? .3 : 0), 0, -.6 + i * 1.3); d.root.rotation.y = PI / 2 + (i - 1) * -.25; bd.add(d.root); });
  const C = S.cues, P = S.P;
  return {
    update(t, cam) {
      if (t < C.sick) {
        regs.forEach((r, i) => {
          const k = ease(prog(t, C[r.cue] - .1, 1.0));
          const dx = r.x - proj(33, 39)[0], dz = r.z - proj(33, 39)[1], d = Math.hypot(dx, dz);
          r.g.position.set(dx / d * k * 1.1, k * .5 + Math.sin(k * PI) * .6, dz / d * k * 1.1);
          r.m.material.color = lerpCol(ottoR, r.c, k);
          r.s.material.opacity = prog(t, C[r.cue] + .2, .4); r.s.scale.set(3.2 * back(prog(t, C[r.cue] + .1, .4)) + .001, .8 * back(prog(t, C[r.cue] + .1, .4)) + .001, 1);
        });
        of.wave(t, .6);
        const a = (t - S.start) * .05;
        shot(cam, t, [{ at: S.start, p: [Math.sin(a) * 1.5, 24, 8.5], q: [.4, 22, 7.6], l: [.2, 0, .2], fov: 40 }]);
        return { scene: sc };
      }
      sick.pose({ t, mood: 'sad', eyesClosed: (t % 2.6) < 1.4, armL: { x: 0, z: .1 }, armR: { x: .3, z: .1 } });
      sick.root.position.y = 1.12 + Math.max(0, Math.sin(t * 7)) * .03 * (Math.sin(t * 1.3) > .6 ? 1 : 0);
      dips.forEach((d, i) => d.pose({ t, mood: 'smug', armL: { x: .9, z: .2, el: 1.4 + Math.sin(t * 6 + i) * .2 }, armR: { x: .9, z: .2, el: 1.4 + Math.sin(t * 6 + i + 1) * .2 }, head: { pitch: .25, roll: i === 0 ? .2 : (i === 2 ? -.2 : 0), yaw: (i - 1) * .3 }, look: [0, -.5] }));
      shot(cam, t, [{ at: C.sick, p: [3.6, 3.3, 6.4], q: [3.0, 3.0, 5.5], l: [-.9, 1.3, .2], fov: 40 }]);
      return { scene: bd };
    }
  };
}

// ===================================================================== 6. WAR
export function war(S) {
  // dice table
  const dt = new THREE.Scene(); dt.background = col('#0c0908'); dt.fog = new THREE.Fog('#0c0908', 6, 16);
  dt.add(new THREE.HemisphereLight('#ffe2c0', '#2a1a10', .45));
  const sp = new THREE.SpotLight('#ffe0b0', 70, 14, .55, .6, 1.4); sp.position.set(0, 6, 1); sp.target.position.set(0, 0, 0); sp.castShadow = true; sp.shadow.mapSize.set(1024, 1024); dt.add(sp); dt.add(sp.target);
  const mapT = canvasTex(1024, 1024, (c, w, h) => { noiseFill(c, w, h, '#d8c49a', 20, 3000, 4); c.strokeStyle = 'rgba(90,60,30,.35)'; c.lineWidth = 3; for (let i = 0; i < 10; i++) { c.beginPath(); c.moveTo(i * 110, 0); c.lineTo(i * 110, h); c.stroke(); } c.fillStyle = 'rgba(160,40,40,.5)'; c.beginPath(); c.ellipse(700, 600, 220, 120, .3, 0, 7); c.fill(); c.fillStyle = 'rgba(60,60,70,.45)'; c.beginPath(); c.ellipse(350, 300, 260, 160, -.2, 0, 7); c.fill(); c.fillStyle = 'rgba(70,40,20,.8)'; c.font = '900 44px Montserrat'; c.fillText('1914', 80, 960); });
  mesh(new THREE.PlaneGeometry(10, 10), mat('#fff', { map: mapT, r: .9 }), { rot: [-PI / 2, 0, 0], cast: false, recv: true, parent: dt });
  const pip = (n) => canvasTex(256, 256, (c, w, h) => { c.fillStyle = '#f6f2ea'; c.fillRect(0, 0, w, h); c.fillStyle = n === 1 ? '#b51f2c' : '#1a1a1a'; const P = { 1: [[.5, .5]], 2: [[.25, .25], [.75, .75]], 3: [[.25, .25], [.5, .5], [.75, .75]], 4: [[.25, .25], [.75, .25], [.25, .75], [.75, .75]], 5: [[.25, .25], [.75, .25], [.5, .5], [.25, .75], [.75, .75]], 6: [[.25, .22], [.75, .22], [.25, .5], [.75, .5], [.25, .78], [.75, .78]] }[n]; P.forEach(([x, y]) => { c.beginPath(); c.arc(x * w, y * h, n === 1 ? 34 : 24, 0, 7); c.fill(); }); });
  const dm = [3, 4, 1, 6, 2, 5].map(n => mat('#fff', { map: pip(n), r: .3 }));
  const dice = [0, 1].map(i => { const d = mesh(rbox(.5, .5, .5, .08), dm, { parent: dt }); return d; });
  // flags pinned
  [['#b51f2c', 'star', -1.4, -1.2], ['#222', null, -2.4, -1.8], ['#d9c45a', null, -2, -.8]].forEach(([c, e, x, z]) => { const f = flag(c, e, { pole: .9, w: .5, h: .34 }); f.position.set(x, 0, z); f.wave(0, .3); dt.add(f); });
  // trenches
  const sc = new THREE.Scene();
  const sky = skyDome(sc, '#3b3a40', '#a0745a', '#6a5a4a'); sky.uniforms.sunAmt.value = 0;
  sc.fog = new THREE.Fog('#7a6050', 12, 70);
  const L = stdLights(sc, { sun: '#ffd8b0', sunI: 1.8, sunPos: [-6, 9, 4], sky: '#c8b0a0', ground: '#3a2a20', hemi: .9, shadowSize: 12 });
  const gg = new THREE.PlaneGeometry(200, 200, 100, 100); const ga = gg.attributes.position.array; for (let i = 0; i < ga.length; i += 3) ga[i + 2] = (Math.sin(ga[i] * .7) * Math.cos(ga[i + 1] * .5) + rnd(i) * .6) * .35; gg.computeVertexNormals();
  mesh(gg, mat('#fff', { map: canvasTex(256, 256, (c, w, h) => noiseFill(c, w, h, '#5a4430', 30, 3000, 7), [40, 40]), r: 1 }), { rot: [-PI / 2, 0, 0], cast: false, recv: true, parent: sc });
  const bag = mat('#9a8a64', { r: 1 });
  for (let r = 0; r < 3; r++) for (let i = 0; i < 18; i++) mesh(capsule(.22, .5), bag, { pos: [-8 + i * .9 + (r % 2) * .45, .25 + r * .38, -1.2], rot: [0, 0, PI / 2], scale: [1, 1, .8], parent: sc });
  for (let i = 0; i < 12; i++) { const x = -10 + i * 2; mesh(cyl(.05, .05, 1.3, 6), mat('#3a2a1a'), { pos: [x, .65, -5], parent: sc }); }
  const wire = new THREE.TorusKnotGeometry(.4, .015, 200, 6, 30, 1); for (let i = 0; i < 11; i++) mesh(wire, mat('#2a2a2a', { m: .6, r: .5 }), { pos: [-9 + i * 2, .8, -5], scale: [2.6, 1, 1], rot: [0, 0, 0], parent: sc, cast: false });
  for (let i = 0; i < 6; i++) { const x = -14 + i * 6 + rnd(i) * 2, z = -14 - rnd(i * 3) * 14; mesh(cyl(.12, .2, 3 + rnd(i) * 2, 6), mat('#2a2018'), { pos: [x, 1.5, z], rot: [0, 0, (rnd(i) - .5) * .5], parent: sc }); }
  const soldiers = [0, 1, 2].map(i => { const p = person({ coat: '#7a7350', hat: 'kabalak', mustache: '#2b1d14', robe: .25, buttons: true, pants: '#6a6548', boots: '#3a2a1a', seed: 41 + i }); p.root.position.set(-2.2 + i * 2.2, 0, -.1 + (i === 1 ? .4 : 0)); sc.add(p.root); mesh(cyl(.035, .035, 1.6, 8), mat('#3a2616'), { pos: [0, .2, .05], rot: [.1, 0, 0], parent: p.arms[1].hand }); return p; });
  const wf = flag('#f4f4f0', null, { pole: 2.6, w: 1.1, h: .75 }); wf.position.set(.3, 0, -.6); sc.add(wf);
  const boom = particles(160); sc.add(boom); const glow = particles(10, { additive: true }); sc.add(glow);
  const flash = new THREE.PointLight('#ffb060', 0, 60, 1.2); flash.position.set(0, 4, -18); sc.add(flash);
  const C = S.cues, P = S.P;
  const booms = Array.from({ length: 10 }, (_, i) => ({ t: C.war - .3 + i * .55 + rnd(i) * .3, x: -12 + rnd(i * 3) * 24, z: -12 - rnd(i * 7) * 18 }));
  return {
    update(t, cam) {
      if (t < C.war) {
        const r0 = S.start + .25;
        dice.forEach((d, i) => {
          const k = prog(t, r0 + i * .12, 1.9), e = 1 - Math.pow(1 - k, 2.6);
          d.position.set(lerp(-3.5 - i * .3, -.35 + i * .75, e), .25 + Math.abs(Math.sin(e * PI * 3)) * (1 - e) * 1.0, lerp(1.5 + i * .2, .1 - i * .25, e));
          d.rotation.set((1 - e) * 14 + i, .4 + i * .7 + (1 - e) * 3, (1 - e) * 9);
        });
        shot(cam, t, [{ at: S.start, p: [.6, 1.9, 3.4], q: [.3, 1.3, 2.3], l: [0, .25, 0], fov: 34 }]);
        return { scene: dt };
      }
      const lost = C.lost, lk = ease(prog(t, lost, 1));
      for (let i = 0; i < 160; i++) {
        const b = booms[i % 10], k = prog(t, b.t, 2.2);
        const a = rnd(i * 3) * PI * 2, v = rnd(i * 5);
        boom.set(i, b.x + Math.cos(a) * v * 2.2 * easeOut(k), .5 + rnd(i * 7) * 3.5 * easeOut(k) + k * 1.5, b.z + Math.sin(a) * v * 1.5 * easeOut(k), k > 0 && k < 1 ? 2 + k * 4 : 0, (1 - k) * .75, lerpCol('#ffb050', '#4a4038', clamp(k * 4)));
      }
      boom.commit();
      let fl = 0; booms.forEach((b, i) => { const k = prog(t, b.t, .35); const f = k > 0 && k < 1 ? 1 - k : 0; fl = Math.max(fl, f); glow.set(i, b.x, 1.5, b.z, f * 9, f, col('#ffc070')); });
      glow.commit(); flash.intensity = fl * 400 * (1 - lk * .8);
      soldiers.forEach((s, i) => s.pose({ t, mood: t > lost ? 'sad' : (fl > .3 ? 'shock' : 'angry'), head: { pitch: lk * .45, yaw: (i - 1) * -.2 }, armR: { x: lerp(1.1, .2, lk), z: .2, el: lerp(.9, .2, lk) }, armL: { x: lerp(1.3, .1, lk), el: lerp(1.2, .2, lk) }, lean: lk * .15, look: [0, -lk] }));
      wf.position.y = lerp(-2.6, 0, ease(prog(t, lost + .3, 1.2))); wf.wave(t, .7);
      shot(cam, t, [
        { at: C.war, p: [2.8, 2.0, 6.4], q: [2.0, 1.9, 5.4], l: [0, 1.6, -1], fov: 38 },
        { at: lost - .1, p: [0, 1.9, 4.6], q: [0, 2.1, 5.4], l: [0, 1.6, 0], fov: 36 },
      ], fl * .12);
      return { scene: sc, overlay: t > lost + .5 ? { stamp: { text: 'DEFEATED', sub: '1918', k: prog(t, lost + .5, .35) } } : null };
    }
  };
}

// ===================================================================== 7. END
export function end(S) {
  const sc = new THREE.Scene();
  const sky = skyDome(sc, '#2b2f5e', '#f08a5a', '#f6b67e'); sky.uniforms.sunDir.value = V(.15, .03, -1).normalize(); sky.uniforms.sunAmt.value = 1; sky.uniforms.sunCol.value = col('#ffd890');
  sc.fog = new THREE.Fog('#e89a70', 40, 180);
  const L = stdLights(sc, { sun: '#ffb27a', sunI: 2.4, sunPos: [6, 6, -30], sky: '#ffc8a0', ground: '#2a2a40', hemi: 1.0, rim: '#ffb27a', rimPos: [0, 4, -20], rimI: 1, shadowSize: 30, target: [0, 0, -8] });
  const wg = new THREE.PlaneGeometry(260, 260, 130, 130); const wbase = wg.attributes.position.array.slice();
  const water = mesh(wg, mat('#2a4868', { r: .18, m: .35 }), { rot: [-PI / 2, 0, 0], cast: false, recv: true, parent: sc });
  // far shore
  mesh(sphere(1, 48, 24), mat('#3a2e3a', { r: 1 }), { pos: [0, -14, -70], scale: [120, 20, 30], parent: sc, cast: false });
  const m1 = mosque({ color: '#c9b4a4', dome: '#7d8590' }); m1.position.set(-14, 5.8, -56); m1.scale.setScalar(1.25); sc.add(m1);
  const m2 = mosque({ color: '#c9b4a4', dome: '#7d8590', minarets: 6 }); m2.position.set(16, 4.5, -60); m2.scale.setScalar(1.4); sc.add(m2);
  const m3 = mosque({ color: '#bba898', dome: '#7d8590', minarets: 2 }); m3.position.set(1, 6, -66); m3.scale.setScalar(.9); sc.add(m3);
  const winM = mat('#000', { e: '#ffcf70', ei: 2, unique: true });
  const winN = 70; const wins = new THREE.InstancedMesh(box(.5, .7, .1), winM, winN); const winPos = [];
  const houseM = mat('#a98f84', { r: .9 });
  for (let i = 0; i < 26; i++) { const x = -40 + i * 3.2 + rnd(i) * 1.2, z = -48 - rnd(i * 3) * 8, h = 2 + rnd(i * 5) * 2.5, y = 3 + Math.cos(x / 40) * 3.5; mesh(box(2.6, h, 2.2), houseM, { pos: [x, y + h / 2, z], parent: sc }); mesh(cone(2, 1.2, 4), mat('#8a3e30'), { pos: [x, y + h + .6, z], rot: [0, PI / 4, 0], parent: sc }); }
  for (let i = 0; i < winN; i++) { const x = -40 + rnd(i * 9) * 80, z = -46.7 - rnd(i * 13) * 6, y = 3.6 + Math.cos(x / 40) * 3.5 + rnd(i * 4) * 2; winPos.push([x, y, z]); }
  sc.add(wins);
  for (let i = 0; i < 12; i++) { const c = cypress(5 + rnd(i) * 3); c.position.set(-36 + i * 6.5, 3 + rnd(i) * 2, -45); sc.add(c); }
  const otf = flag('#b51f2c', 'star', { pole: 9, w: 3.4, h: 2.3 }); otf.position.set(-7, 6, -50); sc.add(otf);
  // ship
  const ship = group(sc, [0, 0, -9]);
  const grey = mat('#9aa3ae', { r: .5, m: .2 }), dark = mat('#5d6672', { r: .55 });
  const hs = new THREE.Shape([[-7, -1.3], [5.5, -1.3], [8.4, 0], [5.5, 1.3], [-7, 1.3], [-7.6, 0]].map(([x, y]) => new THREE.Vector2(x, y)));
  const hg = new THREE.ExtrudeGeometry(hs, { depth: 1.8, bevelEnabled: false }); hg.rotateX(-PI / 2); hg.translate(0, -.7, 0);
  mesh(hg, dark, { parent: ship });
  mesh(box(13, .1, 2.4), mat('#8a7a62', { r: .9 }), { pos: [-.5, 1.12, 0], parent: ship });
  mesh(rbox(5, 1.4, 1.8, .08), grey, { pos: [-.5, 1.8, 0], parent: ship });
  mesh(rbox(2, 1.1, 1.4, .06), grey, { pos: [.3, 3, 0], parent: ship });
  const funnels = [[-1.4], [-3]].map(([x]) => { mesh(cyl(.42, .45, 2.4, 20), mat('#2e2e30', { r: .6 }), { pos: [x, 3.6, 0], parent: ship }); return x; });
  for (const [x, ry] of [[4.2, 0], [-5.4, PI]]) { const tg = group(ship, [x, 1.5, 0], [0, ry, 0]); mesh(cyl(.8, .9, .6, 20), grey, { parent: tg }); for (const s of [-.25, .25]) mesh(cyl(.08, .08, 2.6, 10), dark, { pos: [1.3, .1, s], rot: [0, 0, PI / 2], parent: tg }); }
  mesh(cyl(.08, .08, 6, 8), dark, { pos: [1.4, 4.5, 0], parent: ship }); mesh(box(.06, .06, 2.4), dark, { pos: [1.4, 6.2, 0], parent: ship });
  const sul = person({ coat: '#1d2238', hat: 'fez', beard: '#7a7670', robe: .35, buttons: true, seed: 51 }); sul.root.scale.setScalar(.55); sul.root.position.set(-5.8, 1.17, .7); ship.add(sul.root);
  const smoke = particles(80); sc.add(smoke);
  const wake = particles(70); sc.add(wake);
  const stars = particles(120, { additive: true }); sc.add(stars);
  const C = S.cues, P = S.P;
  const shipX = t => lerp(-1, 30, ease(prog(t, S.start + .3, 15)));
  return {
    update(t, cam) {
      const wa = wg.attributes.position.array;
      for (let i = 0; i < wa.length; i += 3) { const x = wbase[i], y = wbase[i + 1]; wa[i + 2] = Math.sin(x * .35 + t * 1.3) * .12 + Math.sin(y * .5 - t * 1.7 + x * .2) * .1; }
      wg.attributes.position.needsUpdate = true; wg.computeVertexNormals();
      const sx = shipX(t); ship.position.x = sx; ship.rotation.z = Math.sin(t * .9) * .015; ship.position.y = Math.sin(t * 1.1) * .06;
      sul.pose({ t, mood: 'sad', armR: { x: 2.5, z: .6 + Math.sin(t * 5) * .35, el: .4 }, head: { yaw: -.6, pitch: .05 } });
      sul.root.rotation.y = .35;
      funnels.forEach((fx, j) => { for (let i = 0; i < 40; i++) { const age = (i / 40) * 3.2, te = t - age, a = age / 3.2; smoke.set(j * 40 + i, shipX(te) + fx - age * .6, 4.8 + age * 1.6, -9 + (rnd(i + j) - .5) * age, .8 + a * 3, .55 * (1 - a), col('#4a4a50')); } });
      smoke.commit();
      for (let i = 0; i < 70; i++) { const age = (i / 70) * 4, te = t - age, a = age / 4; wake.set(i, shipX(te) - 7.5, .1, -9 + (i % 2 ? 1 : -1) * (1 + age * .9), .5 + a * 1.5, .5 * (1 - a), col('#e8f0f4')); }
      wake.commit();
      const lo = ease(prog(t, C.lightsout - .3, 3.5)), dk = ease(prog(t, C.lightsout - .5, 5));
      const M4 = new THREE.Matrix4();
      winPos.forEach(([x, y, z], i) => { const off = rnd(i * 17) < lo ? 0 : 1; M4.makeScale(off + .0001, off + .0001, 1).setPosition(x, y, z); wins.setMatrixAt(i, M4); });
      wins.instanceMatrix.needsUpdate = true;
      otf.wave(t, .5); otf.userData.cloth.position.y = lerp(9 - 1.25, 1.4, ease(prog(t, C.lightsout - .2, 3)));
      sky.uniforms.top.value = lerpCol('#2b2f5e', '#05060f', dk); sky.uniforms.mid.value = lerpCol('#f08a5a', '#1a1830', dk); sky.uniforms.bot.value = lerpCol('#f6b67e', '#1a1a2a', dk); sky.uniforms.sunAmt.value = 1 - dk;
      sc.fog.color = lerpCol('#e89a70', '#151525', dk); L.sun.intensity = lerp(2.4, .2, dk); L.hemi.intensity = lerp(1, .25, dk); L.rim.intensity = lerp(1, .2, dk);
      for (let i = 0; i < 120; i++) { const a = rnd(i) * PI - PI / 2, e = .15 + rnd(i * 3) * .9; stars.set(i, Math.sin(a) * 300, Math.sin(e) * 300, -Math.cos(a) * 300 * Math.cos(e), 1.4 + rnd(i * 7) * 1.5, dk * (.5 + .5 * Math.sin(t * 2 + i)), col('#ffffff')); }
      stars.commit();
      const hx = shipX(t);
      shot(cam, t, [
        { at: S.start, p: [-4, 3.4, 15], q: [-2, 3.3, 13], l: [2, 2.5, -14], fov: 42 },
        { at: C.horn + 1.4, p: [hx - 4.6, 2.5, -4.4], q: [hx - 4.8, 2.45, -4.9], l: [hx - 5.7, 2.05, -8.3], fov: 34 },
        { at: P(1) - .1, p: [0, 4, 17], q: [0, 5, 22], l: [-2, 5, -40], fov: 40 },
        { at: C.outro, p: [0, 5, 22], q: [0, 14, 30], l: [-2, 5, -40], l2: [0, 22, -40], fov: 40 },
      ]);
      return { scene: sc, overlay: t > S.end - 3.6 ? { endcard: prog(t, S.end - 3.6, .8) } : null };
    }
  };
}
