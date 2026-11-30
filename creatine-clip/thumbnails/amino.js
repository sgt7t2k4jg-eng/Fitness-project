// Renders amino.html slides 1-2 to Exports/amino-acids/01.png, 02.png (no text). Usage: node creatine-clip/thumbnails/amino.js
const fs = require('fs');
const { chromium } = require('playwright');
(async () => {
  const out = '/home/user/Fitness-project/Exports/amino-acids'; fs.mkdirSync(out, { recursive: true });
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  for (const s of [1, 2]) {
    await p.goto(`file:///home/user/Fitness-project/creatine-clip/thumbnails/amino.html?slide=${s}`); await p.evaluate(() => window.ready);
    await p.screenshot({ path: `${out}/0${s}.png` }); console.log('wrote', s);
  }
  await b.close();
})();
