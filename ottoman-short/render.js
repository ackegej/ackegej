// node render.js <voice>  -> out/ottoman-empire-<voice>.mp4
const { chromium } = require('playwright'); const fs = require('fs'); const path = require('path'); const { spawn, execFileSync } = require('child_process');
const voice = process.argv[2], FPS = 30, WORKERS = 4;
const bd = path.join(__dirname, 'build', voice), tl = JSON.parse(fs.readFileSync(path.join(bd, 'timeline.json')));
const N = Math.ceil(tl.duration * FPS);
async function worker(w, browser) {
  const a = Math.floor(N * w / WORKERS), b = Math.floor(N * (w + 1) / WORKERS);
  const p = await browser.newPage({ viewport: { width: 1080, height: 1920 } });
  p.on('pageerror', e => console.error('PAGEERR', e.message));
  await p.goto('file://' + path.join(__dirname, 'scenes.html')); await p.evaluate(tl => setup(tl), tl); await p.evaluate(() => document.fonts.ready);
  const seg = path.join(bd, `seg${w}.mp4`);
  const ff = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', String(FPS), '-c:v', 'mjpeg', '-i', '-', '-c:v', 'libx264', '-preset', 'medium', '-crf', '18', '-pix_fmt', 'yuv420p', seg]);
  for (let f = a; f < b; f++) {
    await p.evaluate(t => render(t), f / FPS);
    const buf = await p.screenshot({ type: 'jpeg', quality: 95 });
    if (!ff.stdin.write(buf)) await new Promise(r => ff.stdin.once('drain', r));
  }
  ff.stdin.end(); await new Promise(r => ff.on('close', r)); return seg;
}
(async () => {
  const t0 = Date.now();
  let segs = [...Array(WORKERS).keys()].map(w => path.join(bd, `seg${w}.mp4`));
  if (!process.argv.includes('--mux-only')) { const browser = await chromium.launch(); segs = await Promise.all(segs.map((_, w) => worker(w, browser))); await browser.close(); }
  fs.writeFileSync(path.join(bd, 'segs.txt'), segs.map(s => `file '${s}'`).join('\n'));
  const out = path.join(__dirname, 'out', `ottoman-empire-${voice}.mp4`);
  // soft ambient drone (D minor-ish) under the voice, ducked low
  const music = `aevalsrc='0.5*sin(2*PI*73.4*t)*(0.6+0.4*sin(2*PI*0.1*t))+0.35*sin(2*PI*110*t)*(0.6+0.4*sin(2*PI*0.13*t+1))+0.25*sin(2*PI*174.6*t)*(0.5+0.5*sin(2*PI*0.07*t+2))+0.15*sin(2*PI*220*t)*(0.5+0.5*sin(2*PI*0.17*t))':s=44100:d=${tl.duration}`;
  execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'concat', '-safe', '0', '-i', path.join(bd, 'segs.txt'), '-i', path.join(bd, 'voice.wav'), '-f', 'lavfi', '-i', music,
    '-filter_complex', `[1:a]aresample=44100,highpass=f=70,acompressor=threshold=-20dB:ratio=3:attack=5:release=80,loudnorm=I=-15:TP=-1.5:LRA=7,aresample=44100,apad[v];[2:a]lowpass=f=900,volume=0.045,afade=t=in:d=2,afade=t=out:st=${(tl.duration - 2).toFixed(2)}:d=2[m];[v][m]amix=inputs=2:duration=longest:normalize=0[a]`,
    '-map', '0:v', '-map', '[a]', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-ar', '44100', '-movflags', '+faststart', '-t', tl.duration.toFixed(3), out]);
  console.log(voice, 'frames', N, 'time', ((Date.now() - t0) / 1000).toFixed(0) + 's', out);
})();
