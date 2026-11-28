const { test, before, after } = require('node:test');
const assert = require('node:assert/strict');
const path = require('node:path');
const { pathToFileURL } = require('node:url');
const { siapkan } = require('./helpers.cjs');

let env, data;
before(async () => {
  env = await siapkan();
  data = await import(pathToFileURL(path.join(__dirname, '../tools/rumah-digital/data.js')).href);
});
after(async () => { await env.tutup(); });

test('data: empat perangkat, 8–15 langkah, id unik, semua kolom terisi', () => {
  assert.deepEqual(data.PERANGKAT.map((p) => p.id), ['router', 'hp', 'tv', 'cctv']);
  for (const p of data.PERANGKAT) {
    assert.ok(p.langkah.length >= 8 && p.langkah.length <= 15, `${p.id}: ${p.langkah.length} langkah`);
    assert.equal(new Set(p.langkah.map((l) => l.id)).size, p.langkah.length, `${p.id}: id ganda`);
    for (const l of p.langkah) {
      assert.ok([1, 2, 3].includes(l.bobot), `${p.id}/${l.id}: bobot`);
      for (const k of ['judul', 'kenapa', 'cara']) assert.ok(l[k] && l[k].length > 10, `${p.id}/${l.id}: ${k}`);
    }
  }
});

test('halaman: centang menaikkan skor, tersimpan setelah muat ulang, dan bisa diulang', async () => {
  const ctx = await env.browser.newContext({ viewport: { width: 360, height: 800 } });
  const page = await ctx.newPage();
  page.setDefaultTimeout(10_000);
  const galat = [];
  page.on('pageerror', (e) => galat.push(e.message));
  await page.goto(env.srv.url + 'tools/rumah-digital/');
  assert.equal(await page.textContent('#skor'), '0%');
  assert.equal(await page.locator('.cek').count(), data.PERANGKAT[0].langkah.length);

  // Router: total bobot dihitung dari data, langkah "admin" berbobot 3.
  const router = data.PERANGKAT[0];
  const total = router.langkah.reduce((n, l) => n + l.bobot, 0);
  await page.getByRole('checkbox', { name: 'Sudah: Ganti password admin router' }).check();
  assert.equal(await page.textContent('#skor'), `${Math.round((3 / total) * 100)}%`);

  // Pindah ke CCTV lewat tab, lalu muat ulang: tab dan centang tetap.
  await page.click('[data-id="cctv"]');
  assert.match(page.url(), /#cctv$/);
  await page.locator('.cek').first().getByRole('checkbox').check();
  await page.reload();
  assert.equal(await page.locator('.chip[aria-selected="true"]').getAttribute('data-id'), 'cctv');
  assert.ok(await page.locator('.cek').first().getByRole('checkbox').isChecked());
  await page.click('[data-id="router"]');
  assert.ok(await page.getByRole('checkbox', { name: 'Sudah: Ganti password admin router' }).isChecked());

  // Ketuk judul membuka penjelasan; ulangi dari awal menghapus centang router saja.
  await page.locator('.cek .judul').nth(2).click();
  assert.ok(await page.locator('.cek').nth(2).evaluate((d) => d.open));
  page.once('dialog', (d) => d.accept());
  await page.click('#reset');
  assert.equal(await page.textContent('#skor'), '0%');
  await page.click('[data-id="cctv"]');
  assert.notEqual(await page.textContent('#skor'), '0%');

  const lebih = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  assert.ok(lebih <= 0, `melebar ${lebih}px`);
  assert.deepEqual(galat, []);
  await ctx.close();
});
