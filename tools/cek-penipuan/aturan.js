// Aturan pendeteksi tanda penipuan. Murni (tanpa DOM) agar mudah dites.
// Tiap temuan: { id, tingkat: 'bahaya' | 'waspada', judul, penjelasan }.

// Merek yang sering ditiru, beserta domain resminya. Domain lain yang memuat
// nama merek ini (mis. "bca-promo.xyz") dianggap tiruan.
export const MEREK = {
  bca: ['bca.co.id', 'klikbca.com'],
  bri: ['bri.co.id'],
  bni: ['bni.co.id'],
  mandiri: ['bankmandiri.co.id', 'livin.id'],
  bsi: ['bankbsi.co.id'],
  btn: ['btn.co.id'],
  cimb: ['cimbniaga.co.id'],
  danamon: ['danamon.co.id'],
  permata: ['permatabank.com'],
  ocbc: ['ocbc.id'],
  jenius: ['jenius.com'],
  seabank: ['seabank.co.id'],
  dana: ['dana.id'],
  ovo: ['ovo.id'],
  gopay: ['gopay.co.id'],
  gojek: ['gojek.com'],
  grab: ['grab.com'],
  shopee: ['shopee.co.id', 'shopee.com'],
  tokopedia: ['tokopedia.com'],
  lazada: ['lazada.co.id'],
  bpjs: ['bpjs-kesehatan.go.id', 'bpjsketenagakerjaan.go.id'],
  pln: ['pln.co.id'],
  pajak: ['pajak.go.id'],
  telkomsel: ['telkomsel.com'],
  indihome: ['indihome.co.id', 'telkom.co.id'],
  jnt: ['jet.co.id'],
  jne: ['jne.co.id'],
  sicepat: ['sicepat.com'],
  posindonesia: ['posindonesia.co.id'],
  ojk: ['ojk.go.id'],
};

const PEMENDEK = ['bit.ly', 's.id', 'tinyurl.com', 'cutt.ly', 'shorturl.at', 'rebrand.ly', 't.ly',
  'is.gd', 'ow.ly', 'rb.gy', 'tiny.cc', 'v.gd', 'shorturl.asia', 'linktr.ee', 'bitly.ws', 'urlz.fr'];

const TLD_MURAH = ['xyz', 'top', 'icu', 'click', 'buzz', 'rest', 'cfd', 'sbs', 'monster', 'lol',
  'cyou', 'quest', 'bond', 'online', 'site', 'live', 'vip', 'info', 'tk', 'ml', 'ga', 'cf', 'gq'];

const URL_RE = /\b((?:https?:\/\/|www\.)[^\s<>"']+|(?:[a-z0-9-]+\.)+[a-z]{2,}(?:\/[^\s<>"']*)?)/gi;

/** Ambil semua tautan/domain dari teks. */
export function ambilTautan(teks) {
  const hasil = [];
  for (const m of teks.matchAll(URL_RE)) {
    let mentah = m[1].replace(/[),.;:!?]+$/, '');
    // Lewati alamat email dan nama file biasa (mis. "foto.jpg"), tapi tetap tangkap .apk
    if (teks[m.index - 1] === '@') continue;
    if (/\.(jpe?g|png|pdf|docx?|xlsx?|mp4)$/i.test(mentah) && !/^https?:|^www\./i.test(mentah)) continue;
    const denganSkema = /^https?:\/\//i.test(mentah) ? mentah : `http://${mentah}`;
    try {
      const u = new URL(denganSkema);
      hasil.push({ mentah, url: u, host: u.hostname.toLowerCase().replace(/^www\./, '') });
    } catch { /* abaikan */ }
  }
  return hasil;
}

function domainResmi(host, daftar) {
  return daftar.some((d) => host === d || host.endsWith(`.${d}`));
}

const AKHIRAN = ['id', 'indonesia', 'online', 'promo', 'mobile', 'care', 'cs', 'official', 'tarif', 'bank', 'app', 'apps', 'login', 'verifikasi', 'hadiah', 'poin'];
const AWALAN = ['klik', 'my', 'm', 'e', 'cs', 'info', 'promo', 'official', 'login', 'web'];

/** Nama merek yang ditiru oleh host, atau null. Host resmi milik merek mana pun tidak dicurigai. */
export function merekDitiru(host) {
  const semuaResmi = Object.values(MEREK).flat();
  if (domainResmi(host, semuaResmi)) return null;
  const token = host.split(/[-.]/);
  for (const merek of Object.keys(MEREK)) {
    const kena = token.some((t) => t === merek
      || (t.startsWith(merek) && AKHIRAN.includes(t.slice(merek.length)))
      || (t.endsWith(merek) && AWALAN.includes(t.slice(0, -merek.length))));
    if (kena) return merek;
  }
  return null;
}

function adaKata(teks, pola) {
  return pola.some((p) => p.test(teks));
}

export function periksa(teksAsli) {
  const teks = (teksAsli || '').trim();
  const kecil = teks.toLowerCase();
  const temuan = [];
  const tambah = (id, tingkat, judul, penjelasan) => {
    if (!temuan.some((t) => t.id === id)) temuan.push({ id, tingkat, judul, penjelasan });
  };
  if (!teks) return { tingkat: 'kosong', temuan };

  // 1. File aplikasi (APK) — modus "undangan nikah", "resi paket", "tagihan".
  if (/\.apk\b/i.test(teks) || /\b(download|unduh|instal|install)\b[^.\n]{0,40}\baplikasi\b/i.test(teks)) {
    tambah('apk', 'bahaya', 'Meminta Anda memasang file aplikasi (APK)',
      'File .apk yang dikirim lewat chat bisa membaca SMS dan kode OTP, lalu menguras rekening. ' +
      'Undangan, resi paket, atau tagihan asli tidak pernah dikirim sebagai aplikasi. Jangan dibuka.');
  }

  // 2. Meminta kode OTP / PIN / kata sandi.
  // Abaikan kalimat larangan seperti "JANGAN BERIKAN kode ini" yang ada di SMS OTP asli.
  const tanpaLarangan = kecil.replace(/jangan\s+(pernah\s+)?(berikan|beritahu|bagikan|sebutkan|kirim|kirimkan|share|infokan)[^.\n]*/g, '');
  if (adaKata(tanpaLarangan, [
    /\b(kirim|kirimkan|berikan|beritahu|sebutkan|bacakan|infokan|share)\b[^.\n]{0,40}\b(otp|kode|pin|password|kata sandi)\b/,
    /\b(otp|kode verifikasi|kode aktivasi)\b[^.\n]{0,40}\b(kirim|kirimkan|berikan|balas|sebutkan)\b/,
  ])) {
    tambah('otp', 'bahaya', 'Meminta kode OTP, PIN, atau kata sandi',
      'Bank, e-wallet, kurir, dan instansi resmi tidak pernah meminta kode OTP atau PIN. Siapa pun yang meminta adalah penipu.');
  }

  // 3. Periksa setiap tautan.
  const tautan = ambilTautan(teks);
  for (const { mentah, url, host } of tautan) {
    if (/^\d{1,3}(\.\d{1,3}){3}$/.test(host)) {
      tambah(`ip-${host}`, 'bahaya', `Tautan memakai alamat angka (${host})`,
        'Situs resmi memakai nama domain, bukan deretan angka.');
    }
    if (host.includes('xn--')) {
      tambah(`puny-${host}`, 'bahaya', `Nama domain menyamar dengan huruf mirip (${host})`,
        'Domain ini memakai huruf dari alfabet lain yang tampak sama dengan huruf biasa.');
    }
    if (url.username || mentah.includes('@')) {
      tambah(`at-${host}`, 'bahaya', 'Tautan berisi tanda "@" yang menipu',
        `Bagian sebelum "@" hanya hiasan; tautan sebenarnya menuju ${host}.`);
    }
    const merek = merekDitiru(host);
    if (merek) {
      const resmi = MEREK[merek];
      tambah(`tiruan-${host}`, 'bahaya', `Domain meniru ${merek.toUpperCase()}: ${host}`,
        `Situs resmi ${merek.toUpperCase()} hanya ${resmi.join(' atau ')}. Domain lain yang memakai namanya hampir pasti palsu.`);
    }
    if (PEMENDEK.includes(host)) {
      tambah(`pendek-${host}`, 'waspada', `Tautan disingkat (${host})`,
        'Tautan pendek menyembunyikan alamat tujuan sebenarnya. Instansi dan bank biasanya memakai domain resminya sendiri.');
    }
    const tld = host.split('.').pop();
    if (TLD_MURAH.includes(tld) && !Object.values(MEREK).flat().some((d) => domainResmi(host, [d]))) {
      tambah(`tld-${host}`, 'waspada', `Domain berakhiran ".${tld}" (${host})`,
        `Akhiran ".${tld}" murah dan sering dipakai situs penipuan sekali pakai. Bank dan instansi Indonesia umumnya memakai .co.id, .go.id, atau .id.`);
    }
    if (/\.apk(\?|$)/i.test(url.pathname)) {
      tambah('apk', 'bahaya', 'Tautan mengunduh file aplikasi (APK)',
        'Tautan ini langsung mengunduh aplikasi di luar Play Store. Jangan dipasang.');
    }
  }

  // 4. Pola kalimat penipuan umum.
  if (adaKata(kecil, [/\btarif\b[^.\n]{0,40}\b(transfer|transaksi|bulanan)\b/, /perubahan tarif/, /rp ?150\.?000\s*(\/|per)\s*bulan/])) {
    tambah('tarif', 'bahaya', 'Kabar "perubahan tarif bank"',
      'Modus terkenal: korban diminta mengisi formulir agar tidak kena tarif baru, lalu data dan OTP dicuri. ' +
      'Cek kabar tarif hanya di aplikasi atau situs resmi bank.');
  }
  if (adaKata(kecil, [/\b(like|follow|subscribe|rating|ulasan)\b[^.\n]{0,60}\b(komisi|dibayar|gaji|bayaran)\b/, /\bkerja (paruh waktu|sampingan|dari rumah)\b[^.\n]{0,80}\b(per ?hari|sehari|\/hari)\b/])) {
    tambah('kerja', 'bahaya', 'Tawaran kerja mudah dengan bayaran besar',
      'Modus "tugas like/subscribe": awalnya dibayar kecil, lalu Anda diminta setor uang untuk "tugas berikutnya" dan uangnya tidak kembali.');
  }
  if (adaKata(kecil, [/\bselamat\b[^.\n]{0,40}\b(anda|kamu|nomor)\b[^.\n]{0,60}\b(menang|terpilih|mendapatkan)\b/, /\b(undian|pemenang|hadiah)\b[^.\n]{0,60}\b(transfer|biaya|pajak|admin|klaim)\b/])) {
    tambah('hadiah', 'bahaya', 'Kabar menang hadiah atau undian',
      'Hadiah asli tidak meminta Anda membayar pajak, biaya admin, atau transfer apa pun terlebih dulu.');
  }
  if (adaKata(kecil, [/\b(segera|secepatnya|sekarang juga|hari ini)\b/, /\b(diblokir|dibekukan|dinonaktifkan|ditutup|hangus|kedaluwarsa)\b/, /\b(batas waktu|1x24 jam|24 jam)\b/])) {
    tambah('desak', 'waspada', 'Bahasa mendesak atau mengancam',
      'Penipu membuat Anda panik ("akun diblokir", "batas hari ini") agar tidak sempat berpikir. Tenang dulu, lalu cek lewat jalur resmi.');
  }
  if (adaKata(kecil, [/\b(transfer|tf)\b[^.\n]{0,40}\b(dulu|terlebih dahulu|biaya|admin|ongkir)\b/, /\bpinjam (uang|dulu)\b/, /\bganti nomor\b/, /\bnomor baru\b/])) {
    tambah('uang', 'waspada', 'Meminta transfer uang',
      'Bila pengirim mengaku kerabat, teman, atau "nomor baru", telepon langsung nomor lama mereka sebelum mengirim uang.');
  }
  if (adaKata(kecil, [/\b(cek|lihat|lacak)\b[^.\n]{0,30}\b(resi|paket|kiriman)\b/, /\bpaket\b[^.\n]{0,40}\b(tertahan|gagal dikirim|alamat tidak lengkap)\b/])) {
    if (tautan.length || temuan.some((t) => t.id === 'apk')) {
      tambah('paket', 'waspada', 'Mengaku dari kurir atau soal paket',
        'Cek resi hanya di aplikasi atau situs resmi kurir dengan mengetik nomor resinya sendiri, bukan lewat tautan di chat.');
    }
  }

  const tingkat = temuan.some((t) => t.tingkat === 'bahaya') ? 'bahaya'
    : temuan.length ? 'waspada' : 'aman';
  temuan.sort((a, b) => (a.tingkat === b.tingkat ? 0 : a.tingkat === 'bahaya' ? -1 : 1));
  return { tingkat, temuan, jumlahTautan: tautan.length };
}
