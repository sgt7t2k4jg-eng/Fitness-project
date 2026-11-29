// Saves one still per scene of a clip, without captions, to Exports/<name>-scenes/NN.png.
// Usage: node creatine-clip/stills.js 10-macros
const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');

const CLIP = process.argv[2];
const TL = require(path.join(__dirname, 'clips', CLIP, 'timeline.js'));
const C = TL.cues;
const starts = Object.keys(C).filter((k) => /^s\d+$/.test(k)).sort((a, b) => +a.slice(1) - +b.slice(1)).map((k) => C[k]);
// each scene is captured just before it starts to leave (fully built); the last one after the final line
const times = starts.map((s, i) => (i + 1 < starts.length ? starts[i + 1] - 0.25 : Math.min(TL.DURATION - 0.05, C.end + 0.8)));
const OUT = path.resolve(__dirname, '..', 'Exports', `${TL.OUT.replace(/\.mp4$/, '')}-scenes`);

(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: 1 });
  await page.goto('file://' + path.join(__dirname, 'clips', CLIP, 'index.html'));
  await page.evaluate(() => window.ready);
  await page.addStyleTag({ content: '#caption, #capbg { display: none !important; }' });
  for (let i = 0; i < times.length; i++) {
    await page.evaluate((t) => window.setTime(t), times[i]);
    const file = path.join(OUT, `${String(i + 1).padStart(2, '0')}.png`);
    await page.screenshot({ path: file });
    console.log(`wrote ${file} (t=${times[i].toFixed(2)})`);
  }
  await browser.close();
})();
