const { test, before, after } = require('node:test');
const assert = require('node:assert/strict');
const { siapkan } = require('./helpers.cjs');

let env;
before(async () => { env = await siapkan(); });
after(async () => { await env.tutup(); });

const HALAMAN = ['', 'tools/kompres-foto/', 'tools/gambar-ke-pdf/', 'tools/cek-penipuan/', 'tools/rumah-digital/'];

test('[FR-022] teks besar: aktif, tersimpan antarhalaman, dan bisa dimatikan', async () => {
  const ctx = await env.browser.newContext({ viewport: { width: 360, height: 800 } });
  const page = await ctx.newPage();
  page.setDefaultTimeout(10_000);
  const galat = [];
  page.on('pageerror', (e) => galat.push(e.message));
  const ukuranAkar = () => page.evaluate(() => parseFloat(getComputedStyle(document.documentElement).fontSize));

  await page.goto(env.srv.url);
  const tombol = page.getByRole('button', { name: 'Teks besar' });
  assert.equal(await tombol.getAttribute('aria-pressed'), 'false');
  const normal = await ukuranAkar();
  await tombol.click();
  assert.equal(await tombol.getAttribute('aria-pressed'), 'true');
  assert.ok(await ukuranAkar() >= normal * 1.2, 'teks tidak membesar');

  for (const h of HALAMAN) {
    await page.goto(env.srv.url + h);
    await page.getByRole('button', { name: 'Teks besar' }).waitFor();
    assert.ok(await ukuranAkar() >= normal * 1.2, `${h || 'beranda'}: teks besar tidak terbawa`);
    const lebih = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    assert.ok(lebih <= 0, `${h || 'beranda'}: melebar ${lebih}px dengan teks besar`);
  }

  await page.getByRole('button', { name: 'Teks besar' }).click();
  await page.reload();
  assert.equal(await ukuranAkar(), normal);
  assert.deepEqual(galat, []);
  await ctx.close();
});

test('[NFR-002] tombol ikon dan tombol teks besar minimal 44px', async () => {
  const page = await env.browser.newPage({ viewport: { width: 360, height: 800 } });
  await page.goto(env.srv.url + 'tools/gambar-ke-pdf/');
  const { buatJpeg } = require('./helpers.cjs');
  await page.setInputFiles('#file', { name: 'a.jpg', mimeType: 'image/jpeg', buffer: await buatJpeg(page, 200, 300) });
  for (const sel of ['.icon-btn', '#teks-besar']) {
    const kotak = await page.locator(sel).first().boundingBox();
    assert.ok(kotak.width >= 44 && kotak.height >= 44, `${sel}: ${kotak.width}×${kotak.height}`);
  }
  await page.close();
});
