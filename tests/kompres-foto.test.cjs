const { test, before, after } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const { siapkan, buatJpeg, sisipkanExif } = require('./helpers.cjs');

let env;
before(async () => { env = await siapkan(); });
after(async () => { await env.tutup(); });

async function bukaAlat() {
  const page = await env.browser.newPage({ viewport: { width: 360, height: 800 }, acceptDownloads: true });
  const galat = [];
  page.on('pageerror', (e) => galat.push(e.message));
  await page.goto(env.srv.url + 'tools/kompres-foto/');
  return { page, galat };
}

test('foto besar dikompres di bawah 200 KB dan EXIF hilang', async () => {
  const { page, galat } = await bukaAlat();
  const asli = sisipkanExif(await buatJpeg(page, 2400, 1600));
  assert.ok(asli.length > 1024 * 1024, `foto uji harus > 1 MB, dapat ${asli.length}`);
  assert.ok(asli.includes('Exif'));
  assert.ok(await page.locator('#field-lain').isHidden(), 'kolom ukuran kustom harus tersembunyi');

  await page.setInputFiles('#file', { name: 'ktp.jpg', mimeType: 'image/jpeg', buffer: asli });
  await page.setInputFiles('#file', { name: 'foto-ktp-dengan-nama-file-yang-sangat-panjang-sekali.jpg', mimeType: 'image/jpeg', buffer: await buatJpeg(page, 300, 300, 0.6) });
  const item = page.locator('.item[data-ukuran]').first();
  await page.locator('.item[data-ukuran]').nth(1).waitFor({ timeout: 60_000 });
  const lebih = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  assert.ok(lebih <= 0, `halaman melebar ${lebih}px`);
  const ukuran = Number(await item.getAttribute('data-ukuran'));
  assert.ok(ukuran <= 200 * 1024, `hasil ${ukuran} B melebihi 200 KB`);
  assert.ok(ukuran >= 100 * 1024, `hasil ${ukuran} B terlalu jauh di bawah target (kualitas terbuang)`);

  const [dl] = await Promise.all([page.waitForEvent('download'), item.getByRole('button', { name: 'Unduh' }).click()]);
  assert.equal(dl.suggestedFilename(), 'ktp-kecil.jpg');
  const isi = fs.readFileSync(await dl.path());
  assert.equal(isi.length, ukuran);
  assert.ok(!isi.includes('Exif') && !isi.includes('FAKE-PHONE-MODEL'), 'EXIF masih ada di hasil');
  assert.deepEqual(galat, []);
  await page.close();
});

test('target kustom dan batas dimensi dipatuhi', async () => {
  const { page } = await bukaAlat();
  const asli = await buatJpeg(page, 3000, 1000);
  await page.selectOption('#target', 'lain');
  await page.fill('#target-lain', '60');
  await page.selectOption('#dimensi', '800');
  await page.setInputFiles('#file', { name: 'a.jpg', mimeType: 'image/jpeg', buffer: asli });
  const item = page.locator('.item[data-ukuran]');
  await item.waitFor({ timeout: 60_000 });
  assert.ok(Number(await item.getAttribute('data-ukuran')) <= 60 * 1024);
  const [w] = (await item.locator('.meta').textContent()).match(/(\d+)×(\d+)/).slice(1).map(Number);
  assert.ok(w <= 800, `lebar ${w} melebihi 800 px`);
  await page.close();
});

test('foto yang sudah kecil tidak diperbesar dan file rusak ditolak dengan pesan', async () => {
  const { page } = await bukaAlat();
  const kecil = await buatJpeg(page, 200, 200, 0.7);
  await page.setInputFiles('#file', [
    { name: 'kecil.jpg', mimeType: 'image/jpeg', buffer: kecil },
    { name: 'rusak.jpg', mimeType: 'image/jpeg', buffer: Buffer.from('bukan gambar') },
  ]);
  await page.locator('.item[data-gagal]').waitFor({ timeout: 30_000 });
  const ok = page.locator('.item[data-ukuran]');
  assert.equal(await ok.count(), 1);
  assert.ok(Number(await ok.getAttribute('data-ukuran')) <= 200 * 1024);
  assert.match(await page.locator('.item[data-gagal] .meta').textContent(), /Gagal/);
  await page.close();
});
