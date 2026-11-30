import { THREE, clamp, lerp, back, easeOut, prog, rnd } from './lib.js';
import * as SC from './scenes.js';

await document.fonts.load('900 80px Montserrat'); await document.fonts.load('800 80px Montserrat');
const TL = await (await fetch('build/timeline.json?' + Date.now())).json();
const renderer = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true });
renderer.setPixelRatio(1); renderer.setSize(1080, 1920);
renderer.outputColorSpace = THREE.SRGBColorSpace; renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.05;
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
document.getElementById('stage').prepend(renderer.domElement);
const cam = new THREE.PerspectiveCamera(38, 1080 / 1920, .1, 900);

// scene objects
TL.scenes.forEach((s, i) => { if (i) s.start = TL.scenes[i - 1].end; else s.start = 0; });
const built = TL.scenes.map(s => {
  s.P = i => s.phrases[Math.min(i, s.phrases.length - 1)].start;
  const words = s.phrases.flatMap(p => p.words);
  s.W = w => (words.find(x => x.w.toLowerCase().replace(/[^a-z']/g, '') === w.toLowerCase()) || words[0]).s;
  return SC[s.id](s);
});

// captions: chunk words (max 3 words / 16 chars, break after punctuation)
const chunks = [];
for (const s of TL.scenes) for (const p of s.phrases) {
  let cur = [];
  const flush = () => { if (cur.length) chunks.push(cur); cur = []; };
  p.words.forEach((w, i) => {
    const len = cur.reduce((a, x) => a + x.w.length + 1, 0) + w.w.length;
    if (cur.length && (cur.length >= 3 || len > 16)) flush();
    cur.push(w);
    if (/[,.:;?!]$/.test(w.w)) flush();
  });
  flush();
  chunks.forEach(c => c.end ??= p.end);
}
chunks.forEach((c, i) => { c.show = c[0].s - .03; c.hide = Math.min(chunks[i + 1] ? chunks[i + 1][0].s - .03 : 1e9, c[c.length - 1].e + .45); });
const capEl = document.getElementById('cap');
let lastChunk = null;
function captions(t) {
  const c = chunks.find(c => t >= c.show && t < c.hide);
  if (!c) { capEl.innerHTML = ''; lastChunk = null; return; }
  if (c !== lastChunk) { capEl.innerHTML = '<span class="ln">' + c.map(w => `<span class="w">${w.w.replace(/</g, '')}</span>`).join('') + '</span>'; lastChunk = c; }
  const ln = capEl.firstChild; const pk = prog(t, c.show, .14);
  ln.style.transform = `scale(${lerp(.78, 1, back(pk))})`; ln.style.opacity = clamp(pk * 3);
  let act = 0; c.forEach((w, i) => { if (t >= w.s - .03) act = i; });
  [...ln.children].forEach((el, i) => {
    el.className = 'w' + (i === act ? ' on' : '');
    const wk = prog(t, c[i].s - .03, .12);
    el.style.transform = i === act ? `scale(${lerp(1.12, 1.05, wk)}) translateY(${lerp(-6, 0, wk)}px)` : 'scale(1)';
  });
}
// grain
const gc = document.getElementById('grain').getContext('2d'); const grains = [];
for (let k = 0; k < 6; k++) { const im = gc.createImageData(540, 960); for (let i = 0; i < im.data.length; i += 4) { const v = rnd(i * .37 + k * 999) * 255; im.data[i] = im.data[i + 1] = im.data[i + 2] = v; im.data[i + 3] = 255; } grains.push(im); }
const $ = id => document.getElementById(id);
const lastPhraseEnd = TL.scenes.at(-1).phrases.at(-1).end;

window.render = (t) => {
  let si = TL.scenes.findIndex(s => t >= s.start && t < s.end); if (si < 0) si = TL.scenes.length - 1;
  const S = TL.scenes[si];
  const r = built[si].update(t, cam) || {};
  renderer.render(r.scene, cam);
  const ov = r.overlay || {};
  // year chip
  const yk = easeOut(prog(t, S.start + .15, .45));
  $('year').textContent = S.year; $('year').style.transform = `translateX(${lerp(-420, 0, yk)}px)`; $('year').style.opacity = t > lastPhraseEnd ? 0 : 1;
  // counter
  $('counter').style.display = ov.counter ? 'block' : 'none';
  if (ov.counter) { $('counter').querySelector('.lab').textContent = ov.counter.label; $('counter').querySelector('.val').textContent = ov.counter.value; }
  // stamp
  $('stamp').style.display = ov.stamp ? 'block' : 'none';
  if (ov.stamp) { const k = ov.stamp.k; $('stamp').querySelector('.t').textContent = ov.stamp.text; $('stamp').querySelector('.sub').textContent = ov.stamp.sub || ''; $('stamp').querySelector('.box').style.transform = `rotate(-7deg) scale(${lerp(2.6, 1, back(k))})`; $('stamp').style.opacity = clamp(k * 3); }
  // end card
  const ek = prog(t, lastPhraseEnd + .25, .7);
  $('end').style.display = ek > 0 ? 'block' : 'none'; $('end').style.opacity = ek; $('end').style.transform = `scale(${lerp(.9, 1, easeOut(ek))})`;
  captions(t);
  // fades: from black at scene start, to black at end
  const fin = 1 - prog(t, S.start, .22), fout = prog(t, TL.duration - .7, .7);
  $('fade').style.opacity = Math.max(si === 0 ? 1 - prog(t, 0, .5) : fin * .9, fout);
  gc.putImageData(grains[Math.floor(t * 30) % 6], 0, 0);
};
window.TL = TL;
window.ready = true;
