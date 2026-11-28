# CAKSIDO

**Cakap Kelola Sistem Digital Optimal**, dibaca *"Cak Sido"*.

CAKSIDO adalah kumpulan alat praktis gratis untuk urusan HP, PC, dan rumah digital sehari-hari, dibuat untuk pengguna di Indonesia. Cukup buka di browser, tanpa daftar akun, dan tetap bisa dipakai saat offline. Tulisan bisa diperbesar dengan tombol **Aa** di pojok kanan atas.

> **Privasi lebih dulu.** Semua alat berjalan di perangkat Anda sendiri. Foto KTP, dokumen, dan pesan yang Anda periksa tidak pernah dikirim ke server mana pun. Tanpa akun, iklan, atau pelacakan.

## Alat yang tersedia

| Alat | Kegunaan |
| --- | --- |
| 📱 **Kompres foto** | Kecilkan foto KTP, KK, atau ijazah sampai batas upload (mis. "maks 200 KB") untuk pendaftaran CPNS, sekolah, bank, dan lain-lain. Data lokasi dan info kamera ikut dihapus. |
| 📱 **Gambar ke PDF** | Gabungkan foto dokumen menjadi satu PDF ukuran A4 atau F4, dengan urutan halaman yang bisa diatur. |
| 📱 **Cek penipuan** | Tempel pesan atau link mencurigakan. CAKSIDO menandai modus umum: file APK "undangan" atau "resi paket", permintaan kode OTP, situs tiruan bank, tautan pendek, dan tawaran hadiah palsu. |
| 🏠 **Checklist rumah digital** | Langkah demi langkah mengamankan dan mengoptimalkan router Wi-Fi, HP Android, smart TV, dan CCTV, lengkap dengan skor. |

### Segera hadir
- Kalkulator cicilan, paylater, dan pinjol (bunga efektif dan total bayar)
- Chat WhatsApp tanpa simpan nomor dan contekan kode USSD semua operator
- Checklist rumah digital untuk PC Windows, printer, dan perangkat pintar lain
- Patungan/split bill, token listrik PLN ke kWh, terbilang rupiah, dan lainnya

Daftar lengkap ide dan urutannya ada di [rencana pengembangan](plans/pending/portal-utility.md).

## Cak Sido

"Cak" adalah sapaan akrab khas Jawa Timur yang dikenal luas di Indonesia. CAKSIDO akan punya **ikon dan maskot Cak Sido**: sosok yang terlihat muda, pintar, dan ramah, yang menemani pengguna membereskan urusan digitalnya. Ikon yang dipakai sekarang masih sementara.

## Arah ke depan

Kumpulan alat ini adalah tahap awal. Berikutnya direncanakan **asisten percakapan Cak Sido**: pengguna cukup menceritakan masalah HP-nya dengan bahasa sehari-hari dan dipandu langkah demi langkah, dengan perhatian khusus pada orang tua dan pengguna yang awam teknologi. Sebelum dibangun, ide ini diuji dulu bersama calon pengguna. Lihat [keputusan arah produk](docs/adr/0001-caksido-dan-digital-companion.md), [keterlacakan kebutuhan](docs/keterlacakan.md), dan [panduan uji kegunaan](docs/uji-kegunaan.md).

Alat yang sudah ada akan tetap memproses data di perangkat Anda. Fitur yang kelak memakai layanan AI akan diberi tanda jelas dan selalu meminta persetujuan Anda lebih dulu.

## Cara memakai

Situs: **https://jabirbinabdullah.github.io/caksido/**

CAKSIDO adalah aplikasi web progresif (PWA). Anda bisa:
- membukanya langsung di browser HP atau PC, atau
- memasangnya ke layar utama HP: buka menu browser lalu pilih **"Tambahkan ke layar utama"** atau **"Instal aplikasi"**. Setelah itu alat tetap bisa dipakai tanpa internet.

## Untuk pengembang

Situs ini sengaja dibuat sederhana: HTML, CSS, dan JavaScript biasa (ES modules), **tanpa build step dan tanpa dependensi** di sisi situs.

```
index.html               Beranda: kategori dan pencarian alat
assets/                  Gaya, ikon, dan utilitas bersama (alat.js)
tools/registry.js        Daftar semua alat yang tampil di beranda
tools/<nama-alat>/       Satu folder per alat (index.html + app.js)
manifest.webmanifest     Manifest PWA
sw.js                    Service worker untuk mode offline
tests/                   Tes otomatis (node:test + Playwright)
docs/                    Keputusan arah (ADR), keterlacakan, uji kegunaan
plans/                   Rencana pengembangan
```

**Menjalankan secara lokal:** sajikan folder ini dengan server statis apa pun, misalnya `npx serve .`, lalu buka alamat yang ditampilkan.

**Tes:** `npm test` (butuh Node 22 dan pustaka `playwright`). Tes mencakup tampilan di layar 360px, hasil tiap alat, dan akses offline.

**Menambah alat baru:**
1. Buat folder `tools/<nama-alat>/` berisi `index.html` dan `app.js` (contoh: `tools/kompres-foto/`).
2. Daftarkan alat di `tools/registry.js`.
3. Tambahkan berkasnya ke daftar `BERKAS` di `sw.js` dan naikkan `VERSI`.
4. Tulis tesnya di `tests/<nama-alat>.test.cjs`.

**Penerbitan:** setiap perubahan di `main` dites lalu diterbitkan otomatis ke GitHub Pages oleh `.github/workflows/situs.yml`. Hanya berkas situs (`index.html`, `manifest.webmanifest`, `sw.js`, `assets/`, `tools/`) yang ikut terbit.

**Ikon:** PNG dibuat ulang dari `assets/icons/icon.svg` dengan `npm run ikon`.

Prinsip yang selalu dipegang: berbahasa Indonesia, nyaman di layar HP, berjalan offline, dan semua data diproses di perangkat pengguna.
