// node preview.js t1 t2 ...  -> build/p-<t>.jpg + contact sheet build/sheet.jpg
const { chromium } = require('playwright'); const path = require('path'); const { execFileSync } = require('child_process');
(async () => {
  const ts = process.argv.slice(2);
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  p.on('pageerror', e => console.error('PAGEERR', e.message)); p.on('console', m => { if (m.type() === 'error') console.error('CONSOLE', m.text()); });
  await p.goto('http://127.0.0.1:8123/v2/index.html'); await p.waitForFunction(() => window.ready, null, { timeout: 60000 });
  const files = [];
  for (const t of ts) { const t0 = Date.now(); await p.evaluate(t => render(t), +t); const f = path.join(__dirname, 'build', `p-${t}.jpg`); await p.screenshot({ path: f, type: 'jpeg', quality: 85 }); files.push(f); console.log(t, Date.now() - t0, 'ms'); }
  await b.close();
  execFileSync('python3', ['-c', `
import sys
from PIL import Image
fs=sys.argv[2:]; ims=[Image.open(f).resize((360,640)) for f in fs]; c=min(len(ims),5); r=(len(ims)+c-1)//c
S=Image.new('RGB',(360*c,640*r)); [S.paste(im,((i%c)*360,(i//c)*640)) for i,im in enumerate(ims)]; S.save(sys.argv[1],quality=85)`, path.join(__dirname, 'build', 'sheet.jpg'), ...files]);
})();
