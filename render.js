const { chromium } = require('/opt/node22/lib/node_modules/playwright');
const fs = require('fs');
(async () => {
  const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome' });
  const svg = fs.readFileSync(__dirname + '/icon.svg', 'utf8');
  fs.mkdirSync(__dirname + '/../dist/icons', { recursive: true });
  for (const s of [180, 192, 512]) {
    const p = await b.newPage({ viewport: { width: s, height: s } });
    await p.setContent(`<style>html,body{margin:0}svg{width:${s}px;height:${s}px;display:block}</style>${svg}`);
    await p.screenshot({ path: `${__dirname}/../dist/icons/icon-${s}.png` });
  }
  await b.close();
})();
