# CAKSIDO (Cakap Kelola Sistem Digital Optimal): portal alat life-hack, smartphone-hack, dan PC-hack
Ticket: belum ada (repositori belum memakai issue tracker)
Status: **Disetujui 2026-11-27**, sedang dikerjakan.

## Latar belakang

Repositori `caksido` (dulu `new-enviro`) adalah portal berisi alat kecil yang berguna
untuk kebanyakan pengguna ponsel dan PC di Indonesia. Stack-nya sengaja sederhana:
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

### D. Rumah digital (usulan pemilik repo)
| # | Alat | Masalah yang diselesaikan | Dampak | Usaha |
| --- | --- | --- | --- | --- |
| D1 | **Checklist optimasi & keamanan perangkat rumah** | Router, HP, smart TV, dan CCTV dibiarkan dengan password dan pengaturan bawaan: rawan dibobol, boros, lambat | Sangat tinggi | M |

### Gelombang pertama (MVP, sudah dipilih)
1. **A1 Kompres foto/dokumen + A3 Gambar → PDF**
2. **A4 Cek penipuan**
3. **D1 Checklist rumah digital**: router Wi-Fi, HP Android, smart TV/Android TV, CCTV/kamera IP

Gelombang kedua (urutan ditinjau ulang setelah MVP): B1 cicilan/pinjol, A5+A6 WA &
USSD, D1 untuk PC Windows/printer/IoT, lalu sisanya.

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
- Verifikasi: `npm test` (tests/portal.test.cjs)
- Diblokir oleh: tidak ada

#### Langkah 1.2: PWA offline (Ukuran: S)
- Kriteria: manifest valid; service worker meng-cache halaman; halaman terbuka saat offline
- Verifikasi: `npm test` (tests/pwa.test.cjs)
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
#### Langkah 2.4: D1 Mesin checklist + router Wi-Fi (Ukuran: M)
- Kriteria: data checklist per perangkat dalam berkas data terpisah (mudah ditambah); centang tersimpan di localStorage; skor per perangkat
- Isi router: login admin per ISP/merek umum (IndiHome/ZTE/Huawei/Fiberhome, Biznet, First Media, MyRepublic, dll.), ganti password admin & Wi-Fi, WPA2/WPA3, matikan WPS, update firmware, pilihan kanal
- Verifikasi: `npx playwright test tests/rumah-digital.spec.js`
- Diblokir oleh: 1.1
#### Langkah 2.5: D1 isi HP Android, smart TV, CCTV (Ukuran: S)
- Kriteria: tiap perangkat 8–15 langkah dengan alasan singkat dan lokasi menu; tanpa klaim yang tidak bisa diverifikasi
- Verifikasi: `npx playwright test tests/rumah-digital.spec.js` + tinjauan isi
- Diblokir oleh: 2.4

Langkah 2.1, 2.2, 2.3, dan 2.4 bisa dikerjakan paralel setelah 1.1 selesai; 2.5 menunggu 2.4.

### Fase 3: Publikasi
Selesai bila: situs bisa dibuka dari URL publik di ponsel.
#### Langkah 3.1: Deploy otomatis (Ukuran: S)
- Kriteria: repo dijadikan publik (cek dulu tidak ada data rahasia di riwayat git); GitHub Pages aktif; push ke `main` → situs ter-update; tes jalan di CI
- Verifikasi: workflow GitHub Actions hijau + URL terbuka
- Diblokir oleh: Fase 1, keputusan hosting

#### Langkah 3.2: Pemeriksaan akhir sebelum peluncuran (Ukuran: XS)
- Kriteria: pemilik memastikan iasc.ojk.go.id dan cekrekening.id masih aktif; tautan diperbarui bila berubah
- Verifikasi: konfirmasi pemilik
- Diblokir oleh: 3.1

### Fase 4: Selaras dengan Digital Companion (ADR-0001)
Selesai bila: requirement DC yang cocok untuk PWA diterapkan dan ditandai di tes; paket uji kegunaan siap dipakai; keputusan arah dicatat.

#### Langkah 4.1: Catat keputusan dan keterlacakan (Ukuran: XS)
- Kriteria: `docs/adr/0001-caksido-dan-digital-companion.md`, `docs/keterlacakan.md`
- Diblokir oleh: tidak ada
#### Langkah 4.2: Mode teks besar + target sentuh 44px (Ukuran: S)
- Kriteria: FR-022, NFR-002; pilihan tersimpan di perangkat; tidak ada scroll samping di 360px
- Verifikasi: `npm test` (tests/aksesibilitas.test.cjs)
- Diblokir oleh: tidak ada
#### Langkah 4.3: Paket uji kegunaan (Ukuran: S)
- Kriteria: `docs/uji-kegunaan.md` (naskah, 8 tugas, lembar catatan, metrik DC-01 §9)
- Verifikasi: dipakai pemilik dengan 5–8 peserta
- Diblokir oleh: tidak ada
#### Langkah 4.4: Uji kegunaan putaran 1 (dikerjakan pemilik)
- Kriteria: hasil dirangkum sesuai bagian 8 paket uji
- Diblokir oleh: 4.3
#### Langkah 4.5: ADR teknis Digital Companion (TBD-01 s.d. 07)
- Diblokir oleh: 4.4

## Log keputusan
| Keputusan | Pilihan | Alasan |
| --- | --- | --- |
| Format aplikasi | PWA statis (usulan) | Satu kode untuk Android dan PC, bisa offline, bisa dikembangkan dari ponsel |
| Stack | HTML/JS biasa tanpa build (usulan) | Mudah ditinjau di layar kecil; tanpa rantai build |
| Privasi | Semua diproses di perangkat (usulan) | Dokumen pribadi (KTP/KK) tidak boleh keluar dari perangkat |
| Format aplikasi (disetujui) | PWA | Dijawab pemilik repo |
| Runner tes | `node --test` + pustaka `playwright` yang sudah terpasang | Tanpa memasang dependensi baru; `npx playwright test` di rencana awal butuh @playwright/test |
| Nama portal | **CAKSIDO**, dibaca "Cak Sido" (Cakap Kelola Sistem Digital Optimal) | Dipilih pemilik repo 2026-11-28; "Cak" sapaan akrab khas Jawa Timur |
| Penyusun PDF (A3) | Ditulis sendiri (`tools/gambar-ke-pdf/pdf.js`), bukan pdf-lib dari CDN | Gambar JPEG cukup disematkan langsung; tanpa dependensi dan tetap offline. Divalidasi dengan pdfinfo/pdftoppm |
| Login router (D1) | Cara mencari alamat gateway + alamat umum, **tanpa** daftar password bawaan per ISP | Daftar password per ISP tidak bisa diverifikasi dan cepat usang; stiker di modem adalah sumber yang benar |
| Alur PR | Fase 2 ikut masuk PR #1 | Diminta pemilik repo ("lanjut fase 2 sekarang") sebelum PR #1 digabung |
| CI Playwright | `npm install --no-save playwright@1.63.0` di CI, bukan devDependency | Situs tetap tanpa dependensi; versi sama dengan lingkungan pengembangan |
| Arah produk (2026-11-28) | ADR-0001 pilihan (a): CAKSIDO = tahap awal Digital Companion, merek sama, Cak Sido = persona asisten | Diterima pemilik setelah meninjau paket DC v0.1 |
| Paket DC di repo | Tidak disalin ke repo publik; hanya dirujuk | Dokumen kerja internal pemilik |
| Hosting (disetujui) | Repo publik + GitHub Pages | Gratis; kode terbuka menambah kepercayaan bahwa file tidak diunggah |
| Alur kerja (disetujui) | Branch `main` (default) + satu PR per fase | Bisa ditinjau dari ponsel |
| MVP (disetujui) | A1+A3, A4, D1 | Dipilih pemilik repo; B1 dan A5/A6 ke gelombang kedua |
| Bentuk D1 (disetujui) | Checklist interaktif + skor, progres di perangkat | Dipilih pemilik repo |
| Cakupan D1 (disetujui) | Router, HP Android, smart TV, CCTV; PC/printer/IoT nanti | Dipilih pemilik repo |

## Belum ditentukan
- Ikon dan maskot "Cak Sido" (muda, pintar, ramah): gaya visual, pose, dan siapa pembuatnya belum ditentukan; ikon sekarang sementara.
- Tautan pelaporan di Cek penipuan (iasc.ojk.go.id, cekrekening.id): dicek pemilik pada langkah terakhir sebelum peluncuran (lihat Langkah 3.2).
- Pengaturan repo selesai (2026-11-28): repo `caksido` publik, default `main`, Pages dari GitHub Actions, environment `github-pages` mengizinkan `main`.
- Gelombang kedua (A2, A7, B2–B6, C1–C4): diurutkan ulang setelah MVP dipakai.
- A2 pas foto dengan ganti latar merah/biru otomatis: butuh model segmentasi di perangkat; masih kabur, diriset saat diambil.

## Selalu / Tidak pernah
- Selalu: berbahasa Indonesia; ramah ponsel (360px); berjalan offline; diproses di perangkat.
- Tidak pernah: akun/login, backend, iklan, pelacakan/analitik, mengunggah file pengguna,
  aplikasi Android native (APK) di tahap ini, membuat QRIS (butuh izin penyelenggara).

## Progres
| Fase | Status |
| --- | --- |
| 1 Kerangka portal | Selesai, PR #1 digabung 2026-11-28 |
| 2 Alat gelombang pertama | Selesai, PR #1 digabung 2026-11-28; 34 tes lolos |
| 4 Selaras Digital Companion | 4.1–4.3 dikerjakan (PR berikutnya); 4.4 menunggu pemilik |
| 3 Publikasi | 3.1 selesai 2026-11-28: situs terbit di https://jabirbinabdullah.github.io/caksido/ (PR #2). 3.2 (cek tautan) menunggu pemilik |
