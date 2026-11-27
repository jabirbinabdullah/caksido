const { test, before, after } = require('node:test');
const assert = require('node:assert/strict');
const { chromium } = require('playwright');
const { mulai } = require('./server.cjs');

let srv, browser;
before(async () => { srv = await mulai(); browser = await chromium.launch(); });
after(async () => { await browser.close(); srv.tutup(); });

test('manifest valid dan semua ikonnya ada', async () => {
  const ctx = await browser.newContext();
  const res = await ctx.request.get(srv.url + 'manifest.webmanifest');
  const m = await res.json();
  assert.equal(m.display, 'standalone');
  const ukuran = m.icons.map((i) => i.sizes);
  assert.ok(ukuran.includes('192x192') && ukuran.includes('512x512'));
  for (const i of m.icons) {
    const r = await ctx.request.get(srv.url + i.src);
    assert.equal(r.status(), 200, i.src);
  }
  await ctx.close();
});

test('semua berkas yang di-cache service worker benar-benar ada', async () => {
  const ctx = await browser.newContext();
  const isi = await (await ctx.request.get(srv.url + 'sw.js')).text();
  const daftar = JSON.parse(isi.match(/const BERKAS = (\[[\s\S]*?\]);/)[1].replace(/'/g, '"').replace(/,\s*\]/, ']'));
  for (const f of daftar) {
    const r = await ctx.request.get(srv.url + f.replace(/^\.\//, ''));
    assert.equal(r.status(), 200, f);
  }
  await ctx.close();
});

test('beranda tetap terbuka saat offline setelah kunjungan pertama', async () => {
  const ctx = await browser.newContext();
  const page = await ctx.newPage();
  await page.goto(srv.url);
  await page.evaluate(() => navigator.serviceWorker.ready);
  await page.reload();
  await page.waitForSelector('.card');
  await ctx.setOffline(true);
  await page.reload();
  await page.waitForSelector('.card');
  assert.ok(await page.locator('.card').count() > 0);
  await ctx.close();
});
