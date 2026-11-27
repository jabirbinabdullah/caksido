// Membuat ikon PNG dari assets/icons/icon.svg. Jalankan: npm run ikon
const fs = require('node:fs');
const path = require('node:path');
const { chromium } = require('playwright');

const dir = path.resolve(__dirname, '../assets/icons');
const svg = fs.readFileSync(path.join(dir, 'icon.svg'), 'utf8');

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  const keluaran = [
    ['icon-192.png', 192, svg],
    ['icon-512.png', 512, svg],
    // Maskable: latar penuh tanpa sudut membulat, isi dikecilkan ke zona aman.
    ['icon-512-maskable.png', 512, svg.replace('rx="112"', 'rx="0"').replace('<rect x="112"', '<g transform="translate(51 51) scale(0.8)"><rect x="112"').replace('</svg>', '</g></svg>')],
  ];
  for (const [nama, ukuran, isi] of keluaran) {
    await page.setViewportSize({ width: ukuran, height: ukuran });
    await page.setContent(`<style>html,body{margin:0}svg{display:block;width:${ukuran}px;height:${ukuran}px}</style>${isi}`);
    await page.screenshot({ path: path.join(dir, nama), omitBackground: true });
  }
  await browser.close();
})();
