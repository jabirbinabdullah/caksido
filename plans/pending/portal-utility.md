# Portal Utility "new-enviro": alat life-hack, smartphone-hack, dan PC-hack
Ticket: belum ada (repositori belum memakai issue tracker)
Status: **DRAF, menunggu persetujuan**. Belum ada kode yang dibuat.

## Latar belakang

Repositori ini akan menjadi portal berisi alat kecil yang berguna untuk kebanyakan
pengguna ponsel dan PC di Indonesia. Pengembangannya sendiri dilakukan dari ponsel
Android lewat sesi Claude Code di cloud. Karena itu stack-nya harus sederhana:
mudah ditinjau di layar kecil dan tanpa langkah build yang rumit.

## Katalog ide

Tingkat dampak dinilai dari seberapa sering masalahnya dialami pengguna di Indonesia.
Usaha: S = kecil, M = sedang.

### A. Smartphone-hack
| # | Alat | Masalah yang diselesaikan | Dampak | Usaha |
| --- | --- | --- | --- | --- |
| A1 | **Kompres & ubah ukuran foto/dokumen** | Upload KTP/KK/ijazah ke portal CPNS, SNBP, BPJS, bank, dan lain-lain sering ditolak karena "maks 200 KB / 1 MB" | Sangat tinggi | M |
| A2 | **Pembuat pas foto** (3x4, 4x6, 2x3) | Crop dan atur ukuran pas foto untuk lamaran/pendaftaran tanpa ke studio | Tinggi | M |
| A3 | **Gambar → PDF & gabung PDF** | Hasil "scan" dokumen dari kamera harus dijadikan satu PDF | Sangat tinggi | M |
| A4 | **Cek pesan/link penipuan** | Modus file .apk "undangan nikah", "resi J&T", "tagihan BPJS"; link phishing tiruan bank | Sangat tinggi | M |
| A5 | **Chat WA tanpa simpan nomor** | Mengubah 08xx menjadi wa.me/628xx, dengan teks pesan siap kirim | Tinggi | S |
| A6 | **Contekan kode USSD operator** | Cek kuota, pulsa, dan nomor sendiri di Telkomsel, Indosat, XL/Axis, Tri, Smartfren, dan by.U; bisa langsung ditekan | Tinggi | S |
| A7 | **Kode rahasia & pengaturan Android** | Daftar kode (*#*#4636#*#*, dll.), cara cek kesehatan baterai, opsi developer | Sedang | S |

### B. Life-hack
| # | Alat | Masalah yang diselesaikan | Dampak | Usaha |
| --- | --- | --- | --- | --- |
| B1 | **Kalkulator cicilan, paylater & pinjol** | Menunjukkan bunga efektif per tahun dan total yang dibayar; membandingkan dengan batas bunga OJK | Sangat tinggi | S |
| B2 | **Patungan / split bill** | Bagi tagihan makan bersama, termasuk pajak, service charge, dan diskon | Tinggi | S |
| B3 | **Token listrik PLN: rupiah → kWh** | Estimasi kWh yang didapat per golongan tarif (R1 900 VA, 1300 VA, dll.) | Tinggi | S |
| B4 | **Terbilang rupiah + kuitansi** | Angka → "satu juta dua ratus ribu rupiah"; cetak kuitansi sederhana | Sedang | S |
| B5 | **Kalkulator zakat & THR** | Zakat penghasilan/mal (nisab) dan THR proporsional | Sedang (musiman) | S |
| B6 | **Hitung hari & libur nasional** | Hitung mundur, selisih tanggal, daftar libur dan cuti bersama | Sedang | S |

### C. PC-hack (Windows)
| # | Alat | Masalah yang diselesaikan | Dampak | Usaha |
| --- | --- | --- | --- | --- |
| C1 | **Pembuat password + cek kekuatan** | Password kuat, dibuat di perangkat sendiri | Sedang | S |
| C2 | **Panduan perintah Windows siap salin** | Lihat password Wi-Fi tersimpan (netsh), cek kesehatan disk/baterai, bersihkan file sementara | Sedang | S |
| C3 | **Rename file massal** (Chrome/Edge desktop) | Ganti nama banyak file sekaligus lewat File System Access API | Sedang | M |
| C4 | **QR Wi-Fi** | Buat QR untuk berbagi Wi-Fi rumah ke tamu | Sedang | S |

### Rekomendasi gelombang pertama (MVP)
1. **A1 Kompres foto/dokumen**: dampak paling luas dan sering dibutuhkan mendesak.
2. **A3 Gambar → PDF**: pasangan alami A1 untuk berkas pendaftaran.
3. **A4 Cek penipuan**: dampak sosial besar dan kasusnya sangat sering di Indonesia.
4. **B1 Kalkulator cicilan & pinjol**: literasi keuangan, mudah dibuat.
5. **A5 + A6 WA tanpa simpan & kode USSD**: kecil, sering dipakai, dan pengguna cenderung kembali.

## Arsitektur (rekomendasi)

- **PWA statis**: satu situs yang berjalan di Android maupun PC, bisa di-"install" ke
  layar utama, dan tetap jalan offline.
- **HTML + CSS + JavaScript biasa (ES modules), tanpa build step**: mudah diedit dan
  ditinjau dari ponsel, tanpa node_modules di produksi.
- **Semua diproses di perangkat pengguna**: foto KTP tidak pernah diunggah ke server.
  Ini juga yang membuat alatnya layak dipercaya.
- Pustaka pihak ketiga hanya bila perlu, dimuat dari CDN dengan versi terkunci
  (misalnya pdf-lib untuk A3).
- Bahasa Indonesia.
- Struktur:
  ```
  index.html            # beranda portal: kategori + pencarian alat
  assets/               # css, ikon, js bersama (layout, util)
  tools/<slug>/index.html  # satu folder per alat
  tools/registry.js     # daftar alat (judul, kategori, kata kunci)
  manifest.webmanifest, sw.js   # PWA + offline
  tests/                # tes Playwright per alat
  ```

## Fase

### Fase 1: Kerangka portal
Selesai bila: beranda tampil dengan daftar kategori; PWA bisa di-install; lolos tes
Playwright di viewport ponsel (360px) dan desktop.
File: `index.html`, `assets/*`, `tools/registry.js`, `manifest.webmanifest`, `sw.js`, `tests/portal.spec.js`, `package.json` (hanya untuk tes)

#### Langkah 1.1: Beranda + registry alat (Ukuran: S)
- Kriteria: kartu alat per kategori; pencarian; tanpa scroll horizontal di 360px
- Verifikasi: `npx playwright test tests/portal.spec.js`
- Diblokir oleh: tidak ada

#### Langkah 1.2: PWA offline (Ukuran: S)
- Kriteria: manifest valid; service worker meng-cache halaman; halaman terbuka saat offline
- Verifikasi: `npx playwright test tests/pwa.spec.js`
- Diblokir oleh: 1.1

### Fase 2: Alat gelombang pertama (satu alat = satu irisan vertikal)
Selesai bila: setiap alat punya halaman, terdaftar di registry, dan lolos tesnya sendiri.

#### Langkah 2.1: A1 Kompres foto (Ukuran: M), risiko tertinggi, dikerjakan pertama
- Kriteria: target ukuran (100/200/500 KB/1 MB atau angka sendiri) tercapai ±5%; EXIF/lokasi dihapus; hasil bisa diunduh
- Verifikasi: `npx playwright test tests/kompres-foto.spec.js`
- Diblokir oleh: 1.1
#### Langkah 2.2: A3 Gambar → PDF (Ukuran: M)
- Kriteria: banyak gambar → satu PDF; urutan bisa diatur; ukuran A4/F4
- Verifikasi: `npx playwright test tests/gambar-ke-pdf.spec.js`
- Diblokir oleh: 1.1
#### Langkah 2.3: A4 Cek penipuan (Ukuran: M)
- Kriteria: tempel teks/link → daftar tanda bahaya (ekstensi .apk, domain mirip bank, link pemendek, kata kunci desakan) dengan penjelasan
- Verifikasi: `npx playwright test tests/cek-penipuan.spec.js` (kumpulan contoh pesan asli yang sudah dianonimkan)
- Diblokir oleh: 1.1
#### Langkah 2.4: B1 Kalkulator cicilan & pinjol (Ukuran: S)
- Kriteria: bunga efektif tahunan dan total bayar sesuai rumus anuitas/flat; peringatan bila melewati batas OJK
- Verifikasi: `npx playwright test tests/cicilan.spec.js`
- Diblokir oleh: 1.1
#### Langkah 2.5: A5 WA tanpa simpan + A6 kode USSD (Ukuran: S)
- Kriteria: normalisasi 08/+62/62; tautan tel: untuk USSD
- Verifikasi: `npx playwright test tests/wa-ussd.spec.js`
- Diblokir oleh: 1.1

Langkah 2.1 sampai 2.5 bisa dikerjakan paralel setelah 1.1 selesai.

### Fase 3: Publikasi
Selesai bila: situs bisa dibuka dari URL publik di ponsel.
#### Langkah 3.1: Deploy otomatis (Ukuran: S)
- Kriteria: push ke branch utama → situs ter-update; tes jalan di CI
- Verifikasi: workflow GitHub Actions hijau + URL terbuka
- Diblokir oleh: Fase 1, keputusan hosting

## Log keputusan
| Keputusan | Pilihan | Alasan |
| --- | --- | --- |
| Format aplikasi | PWA statis (usulan) | Satu kode untuk Android dan PC, bisa offline, bisa dikembangkan dari ponsel |
| Stack | HTML/JS biasa tanpa build (usulan) | Mudah ditinjau di layar kecil; tanpa rantai build |
| Privasi | Semua diproses di perangkat (usulan) | Dokumen pribadi (KTP/KK) tidak boleh keluar dari perangkat |
| Hosting | *menunggu jawaban* | Repo privat; GitHub Pages untuk repo privat butuh paket berbayar |

## Belum ditentukan
- Fase 3: hosting (lihat pertanyaan).
- Gelombang kedua (A2, A7, B2–B6, C1–C4): diurutkan ulang setelah MVP dipakai.
- A2 pas foto dengan ganti latar merah/biru otomatis: butuh model segmentasi di perangkat; masih kabur, diriset saat diambil.

## Selalu / Tidak pernah
- Selalu: berbahasa Indonesia; ramah ponsel (360px); berjalan offline; diproses di perangkat.
- Tidak pernah: akun/login, backend, iklan, pelacakan/analitik, mengunggah file pengguna,
  aplikasi Android native (APK) di tahap ini, membuat QRIS (butuh izin penyelenggara).

## Progres
| Fase | Status |
| --- | --- |
| 1 Kerangka portal | Belum mulai |
| 2 Alat gelombang pertama | Belum mulai |
| 3 Publikasi | Belum mulai |
