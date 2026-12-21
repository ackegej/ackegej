const { chromium } = require('playwright');
const fs = require('fs');
const [,, pagesPath, outDir, fontDir] = process.argv;
const pages = JSON.parse(fs.readFileSync(pagesPath, 'utf8'));
const ff = [500,600,700,800].map(w => `@font-face{font-family:Montserrat;font-weight:${w};src:url(data:font/ttf;base64,${fs.readFileSync(fontDir+"/mont"+w+".ttf").toString("base64")})}`).join('');
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ deviceScaleFactor: 1 });
  for (const [name, svg] of Object.entries(pages)) {
    const m = svg.match(/width="(\d+)" height="(\d+)"/);
    await p.setViewportSize({ width: +m[1], height: +m[2] });
    await p.setContent(`<html><head><style>${ff}html,body{margin:0;background:transparent}</style></head><body>${svg}</body></html>`, { waitUntil: 'load' });
    await p.evaluate(() => document.fonts.ready);
    await p.locator('svg').screenshot({ path: `${outDir}/${name}.png`, omitBackground: true });
  }
  await b.close();
})();
