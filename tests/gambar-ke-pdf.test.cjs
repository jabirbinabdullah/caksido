const { test, before, after } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const { siapkan, buatJpeg } = require('./helpers.cjs');

let env;
before(async () => { env = await siapkan(); });
after(async () => { await env.tutup(); });

/** Periksa struktur PDF: setiap offset di tabel xref harus menunjuk ke "N 0 obj". */
function periksaPdf(buf) {
  const teks = buf.toString('latin1');
  assert.ok(teks.startsWith('%PDF-1.4'));
  assert.ok(teks.trimEnd().endsWith('%%EOF'));
  const xref = Number(teks.match(/startxref\n(\d+)/)[1]);
  assert.ok(teks.startsWith('xref', xref), 'startxref tidak menunjuk ke tabel xref');
  const baris = teks.slice(xref).split('\n');
  const total = Number(baris[1].split(' ')[1]);
  for (let no = 1; no < total; no++) {
    const off = Number(baris[2 + no].slice(0, 10));
    assert.ok(teks.startsWith(`${no} 0 obj`, off), `offset objek ${no} salah`);
  }
  return {
    halaman: Number(teks.match(/\/Count (\d+)/)[1]),
    mediaBox: [...teks.matchAll(/\/MediaBox \[0 0 ([\d.]+) ([\d.]+)\]/g)].map((m) => [Number(m[1]), Number(m[2])]),
    lebarGambar: [...teks.matchAll(/\/Subtype \/Image \/Width (\d+)/g)].map((m) => Number(m[1])),
  };
}

test('tiga foto jadi PDF A4 tiga halaman, urutan bisa diubah, orientasi otomatis', async () => {
  const page = await env.browser.newPage({ viewport: { width: 360, height: 800 }, acceptDownloads: true });
  const galat = [];
  page.on('pageerror', (e) => galat.push(e.message));
  await page.goto(env.srv.url + 'tools/gambar-ke-pdf/');
  const potret1 = await buatJpeg(page, 600, 900);
  const lanskap = await buatJpeg(page, 1000, 500);
  const potret2 = await buatJpeg(page, 700, 1000);
  await page.setInputFiles('#file', [
    { name: 'satu.jpg', mimeType: 'image/jpeg', buffer: potret1 },
    { name: 'dua.jpg', mimeType: 'image/jpeg', buffer: lanskap },
    { name: 'tiga.jpg', mimeType: 'image/jpeg', buffer: potret2 },
  ]);
  assert.equal(await page.locator('#halaman .item').count(), 3);
  // Pindahkan "tiga" ke atas.
  await page.getByRole('button', { name: 'Naikkan: tiga.jpg' }).click();
  await page.getByRole('button', { name: 'Naikkan: tiga.jpg' }).click();
  assert.deepEqual(await page.locator('#halaman .nama').allTextContents(), ['tiga.jpg', 'satu.jpg', 'dua.jpg']);
  await page.fill('#nama', 'berkas cpns');

  const [dl] = await Promise.all([page.waitForEvent('download'), page.click('#buat')]);
  assert.equal(dl.suggestedFilename(), 'berkas cpns.pdf');
  const info = periksaPdf(fs.readFileSync(await dl.path()));
  assert.equal(info.halaman, 3);
  assert.deepEqual(info.lebarGambar, [700, 600, 1000]);
  const [a4w, a4h] = [595.28, 841.89];
  assert.deepEqual(info.mediaBox, [[a4w, a4h], [a4w, a4h], [a4h, a4w]]);
  assert.deepEqual(galat, []);
  await page.close();
});

test('kertas F4, hapus halaman, dan mode hemat memperkecil gambar', async () => {
  const page = await env.browser.newPage({ acceptDownloads: true });
  await page.goto(env.srv.url + 'tools/gambar-ke-pdf/');
  const besar = await buatJpeg(page, 3000, 4000);
  await page.setInputFiles('#file', [
    { name: 'a.jpg', mimeType: 'image/jpeg', buffer: besar },
    { name: 'b.jpg', mimeType: 'image/jpeg', buffer: besar },
  ]);
  await page.getByRole('button', { name: 'Hapus: b.jpg' }).click();
  await page.selectOption('#kertas', 'F4');
  await page.selectOption('#kualitas', 'hemat');
  const [dl] = await Promise.all([page.waitForEvent('download'), page.click('#buat')]);
  const info = periksaPdf(fs.readFileSync(await dl.path()));
  assert.equal(info.halaman, 1);
  assert.deepEqual(info.mediaBox, [[609.45, 935.43]]);
  assert.deepEqual(info.lebarGambar, [1050]); // 3000×4000 → sisi panjang 1400
  await page.close();
});
