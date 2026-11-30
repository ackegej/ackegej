// node render.js [workers] [--mux-only] -> out/ottoman-empire-fall.mp4
const { chromium } = require('playwright'); const fs = require('fs'); const path = require('path'); const { spawn, execFileSync } = require('child_process');
const FPS = 30, WORKERS = +(process.argv[2] || 3), B = path.join(__dirname, 'build');
const tl = JSON.parse(fs.readFileSync(path.join(B, 'timeline.json'))); const N = Math.ceil(tl.duration * FPS);
async function worker(w) {
  const a = Math.floor(N * w / WORKERS), b = Math.floor(N * (w + 1) / WORKERS);
  const browser = await chromium.launch();
  const p = await browser.newPage({ viewport: { width: 1080, height: 1920 } });
  p.on('pageerror', e => console.error('PAGEERR', e.message));
  await p.goto('http://127.0.0.1:8123/v2/index.html'); await p.waitForFunction(() => window.ready, null, { timeout: 120000 });
  const seg = path.join(B, `seg${w}.mp4`);
  const ff = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', String(FPS), '-c:v', 'mjpeg', '-i', '-', '-c:v', 'libx264', '-preset', 'slow', '-crf', '16', '-pix_fmt', 'yuv420p', '-r', String(FPS), seg]);
  const t0 = Date.now();
  for (let f = a; f < b; f++) {
    await p.evaluate(t => render(t), f / FPS);
    const buf = await p.screenshot({ type: 'jpeg', quality: 94 });
    if (!ff.stdin.write(buf)) await new Promise(r => ff.stdin.once('drain', r));
    if ((f - a) % 150 === 0) console.log(`w${w} ${f - a}/${b - a} ${((Date.now() - t0) / Math.max(1, f - a)).toFixed(0)}ms/f`);
  }
  ff.stdin.end(); await new Promise(r => ff.on('close', r)); await browser.close(); return seg;
}
(async () => {
  const t0 = Date.now();
  let segs = [...Array(WORKERS).keys()].map(w => path.join(B, `seg${w}.mp4`));
  if (!process.argv.includes('--mux-only')) segs = await Promise.all(segs.map((_, w) => worker(w)));
  fs.writeFileSync(path.join(B, 'segs.txt'), segs.map(s => `file '${s}'`).join('\n'));
  fs.mkdirSync(path.join(__dirname, 'out'), { recursive: true });
  const out = path.join(__dirname, 'out', 'ottoman-empire-fall.mp4');
  execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'concat', '-safe', '0', '-i', path.join(B, 'segs.txt'), '-i', path.join(B, 'voice.wav'), '-i', path.join(B, 'fx.wav'),
    '-filter_complex',
    '[1:a]aresample=48000,highpass=f=75,equalizer=f=180:t=q:w=1:g=2,equalizer=f=3200:t=q:w=1.2:g=2.5,deesser=i=.4,acompressor=threshold=-22dB:ratio=3:attack=4:release=90:makeup=2,loudnorm=I=-16:TP=-2:LRA=6,aresample=48000,pan=stereo|c0=c0|c1=c0,apad[v];' +
    `[2:a]volume=${process.env.FXGAIN || '1.0'}[f];[v][f]amix=inputs=2:duration=longest:normalize=0,alimiter=limit=0.89:level=false[a]`,
    '-map', '0:v', '-map', '[a]', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '256k', '-ar', '48000', '-movflags', '+faststart', '-t', tl.duration.toFixed(3), out]);
  console.log('done', N, 'frames', ((Date.now() - t0) / 1000).toFixed(0) + 's', out);
})();
