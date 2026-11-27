const { test, before, after } = require('node:test');
const assert = require('node:assert/strict');
const { chromium } = require('playwright');
const { mulai } = require('./server.cjs');

let srv, browser;
before(async () => { srv = await mulai(); browser = await chromium.launch(); });
after(async () => { await browser.close(); srv.tutup(); });

async function buka(lebar) {
  const page = await browser.newPage({ viewport: { width: lebar, height: 800 } });
  const galat = [];
  page.on('pageerror', (e) => galat.push(e.message));
  await page.goto(srv.url);
  await page.waitForSelector('.card');
  return { page, galat };
}

test('beranda menampilkan semua alat dari registry, tanpa error', async () => {
  const { page, galat } = await buka(1280);
  const { ALAT } = await page.evaluate(() => import('./tools/registry.js'));
  assert.equal(await page.locator('.card').count(), ALAT.length);
  assert.deepEqual(galat, []);
  await page.close();
});

test('tidak ada scroll horizontal di layar 360px', async () => {
  const { page } = await buka(360);
  const lebih = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  assert.ok(lebih <= 0, `halaman melebar ${lebih}px`);
  await page.close();
});

test('pencarian menyaring alat dan menampilkan pesan kosong', async () => {
  const { page } = await buka(1280);
  await page.fill('#cari', 'router');
  assert.deepEqual(await page.locator('.card').evaluateAll((els) => els.map((e) => e.dataset.slug)), ['rumah-digital']);
  await page.fill('#cari', 'zzzz');
  assert.equal(await page.locator('.card').count(), 0);
  assert.equal(await page.locator('.empty').count(), 1);
  await page.close();
});

test('filter kategori hanya menampilkan alat kategori itu', async () => {
  const { page } = await buka(1280);
  await page.click('[data-kategori="rumah"]');
  assert.deepEqual(await page.locator('.card').evaluateAll((els) => els.map((e) => e.dataset.slug)), ['rumah-digital']);
  await page.click('[data-kategori="semua"]');
  assert.ok(await page.locator('.card').count() > 1);
  await page.close();
});
