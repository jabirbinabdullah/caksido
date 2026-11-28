const { test, before, after } = require('node:test');
const assert = require('node:assert/strict');
const path = require('node:path');
const { pathToFileURL } = require('node:url');
const { siapkan } = require('./helpers.cjs');

let aturan;
before(async () => {
  aturan = await import(pathToFileURL(path.join(__dirname, '../tools/cek-penipuan/aturan.js')).href);
});

// Contoh pesan meniru pola penipuan yang beredar (nama dan nomor fiktif).
const BAHAYA = [
  ['apk', 'Assalamualaikum, kami mengundang Bapak/Ibu ke pernikahan kami. Lihat undangan: Undangan_Digital.apk'],
  ['apk', 'J&T Express: Paket Anda tertahan. Cek foto resi di sini https://bit.ly/3resi-jnt Lihat_Foto_Resi.apk'],
  ['otp', 'Halo kak, maaf kode OTP saya salah kirim ke nomor kakak, tolong kirimkan kode 6 digitnya ke saya ya'],
  ['tiruan-bca-tarif.online', 'Nasabah BCA Yth, mulai besok tarif transfer menjadi Rp150.000/bulan. Isi formulir di https://bca-tarif.online/form'],
  ['tarif', 'Info perubahan tarif transaksi BRI, silakan konfirmasi'],
  ['tiruan-klikbri-promo.xyz', 'Poin Anda akan hangus! Tukarkan di klikbri-promo.xyz sekarang'],
  ['kerja', 'Kerja paruh waktu dari rumah, cukup like dan subscribe YouTube, komisi Rp300.000 per hari'],
  ['hadiah', 'Selamat! Nomor Anda terpilih mendapatkan hadiah mobil. Hubungi kami untuk klaim, biaya admin Rp2.500.000'],
  ['ip-103.21.4.9', 'Verifikasi akun DANA Anda: http://103.21.4.9/dana/login'],
];

const WASPADA = [
  ['pendek-s.id', 'Daftar seminar gratis di s.id/seminar2027'],
  ['desak', 'Akun Anda akan dinonaktifkan dalam 1x24 jam'],
  ['uang', 'Ini nomor baru aku ya, bisa tf dulu 500rb? nanti aku ganti'],
];

const AMAN = [
  'Besok rapat jam 9 di kantor, jangan lupa bawa laptop.',
  'Transfer berhasil. Cek detail di aplikasi BCA mobile atau https://www.bca.co.id/id/promo',
  'Kode OTP Anda 482913. JANGAN BERIKAN kode ini kepada siapa pun, termasuk pihak bank.',
  'Promo tabungan di https://www.danamon.co.id dan https://bridge.com/docs',
  'Bayar tagihan lewat https://www.pln.co.id atau aplikasi PLN Mobile.',
];

for (const [id, pesan] of BAHAYA) {
  test(`[FR-012] bahaya: ${id}`, () => {
    const h = aturan.periksa(pesan);
    assert.equal(h.tingkat, 'bahaya', JSON.stringify(h.temuan.map((t) => t.id)));
    assert.ok(h.temuan.some((t) => t.id === id), `temuan "${id}" tidak ada: ${h.temuan.map((t) => t.id)}`);
  });
}

for (const [id, pesan] of WASPADA) {
  test(`[FR-012] waspada: ${id}`, () => {
    const h = aturan.periksa(pesan);
    assert.equal(h.tingkat, 'waspada', JSON.stringify(h.temuan.map((t) => t.id)));
    assert.ok(h.temuan.some((t) => t.id === id));
  });
}

for (const pesan of AMAN) {
  test(`[FR-014] aman: ${pesan.slice(0, 40)}`, () => {
    const h = aturan.periksa(pesan);
    assert.equal(h.tingkat, 'aman', JSON.stringify(h.temuan.map((t) => t.id)));
  });
}

test('merek resmi dan domain yang mirip-tapi-lain dibedakan', () => {
  assert.equal(aturan.merekDitiru('m.klikbca.com'), null);
  assert.equal(aturan.merekDitiru('danamon.co.id'), null);
  assert.equal(aturan.merekDitiru('brilliant.com'), null);
  assert.equal(aturan.merekDitiru('bca-care.com'), 'bca');
  assert.equal(aturan.merekDitiru('mandiri-livin.site'), 'mandiri');
  assert.equal(aturan.merekDitiru('mybpjs.net'), 'bpjs');
});

test('halaman: tempel pesan lalu periksa menampilkan hasil', async (t) => {
  const env = await siapkan();
  t.after(() => env.tutup());
  const page = await env.browser.newPage({ viewport: { width: 360, height: 800 } });
  page.setDefaultTimeout(10_000);
  const galat = [];
  page.on('pageerror', (e) => galat.push(e.message));
  await page.goto(env.srv.url + 'tools/cek-penipuan/');
  await page.fill('#pesan', BAHAYA[0][1]);
  await page.click('#periksa');
  await page.locator('#hasil .alert.bahaya').first().waitFor();
  assert.ok(await page.locator('#hasil li').count() >= 1);
  await page.fill('#pesan', AMAN[0]);
  await page.click('#periksa');
  await page.locator('#hasil .alert.aman').waitFor();
  // FR-014: hasil tanpa temuan tidak boleh berbunyi "pasti aman"
  const teksAman = await page.locator('#hasil .alert.aman').textContent();
  assert.match(teksAman, /Belum ditemukan/);
  assert.match(teksAman, /bukan jaminan/);
  const lebih = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  assert.ok(lebih <= 0);
  assert.deepEqual(galat, []);
});
