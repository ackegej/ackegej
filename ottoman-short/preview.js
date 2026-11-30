// node preview.js <voice> t1 t2 ... -> build/preview-<t>.png
const { chromium } = require('playwright'); const fs = require('fs'); const path = require('path');
(async () => {
  const [voice, ...ts] = process.argv.slice(2);
  const tl = JSON.parse(fs.readFileSync(path.join(__dirname, 'build', voice, 'timeline.json')));
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  p.on('pageerror', e => console.error('PAGEERR', e.message));
  await p.goto('file://' + path.join(__dirname, 'scenes.html')); await p.evaluate(tl => setup(tl), tl);
  await p.evaluate(() => document.fonts.ready);
  for (const t of ts) { await p.evaluate(t => render(t), +t); await p.screenshot({ path: path.join(__dirname, 'build', `preview-${t}.png`) }); }
  console.log(tl.scenes.map(s => `${s.id}:${s.start.toFixed(1)}-${s.end.toFixed(1)} [${s.phrases.map(p=>p.start.toFixed(1)).join(',')}]`).join('\n'));
  await b.close();
})();
