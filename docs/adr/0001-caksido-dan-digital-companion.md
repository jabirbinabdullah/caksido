# ADR-0001: CAKSIDO sebagai tahap awal Digital Companion

- Status: **Diterima** (2026-11-28)
- Konteks dokumen: paket perencanaan *Digital Companion* v0.1 (DC-00 s.d. DC-06, draft baseline 28 November 2026). Paket itu disimpan pemilik proyek, tidak di repositori ini.

## Konteks

CAKSIDO sudah terbit sebagai PWA statis: empat alat yang semuanya memproses data di perangkat pengguna, tanpa backend, tanpa akun, dan tanpa biaya operasional.

Paket Digital Companion (DC) merancang produk yang lebih besar: asisten Android native yang berbasis percakapan (chat-first), dengan backend, LLM, knowledge base terkurasi, Device Inspector, dan layanan reputasi URL. Banyak masalah prioritasnya (P03, P04, P10, P13–P17) sudah disentuh CAKSIDO, tetapi ada perbedaan mendasar:

| Aspek | CAKSIDO sekarang | Digital Companion (DC) |
| --- | --- | --- |
| Bentuk | PWA, jalan di HP dan PC | Aplikasi Android native |
| Antarmuka | Katalog alat | Chat-first + pintasan kategori |
| Privasi | Tidak ada data yang dikirim | Data minimum dikirim ke backend/LLM dengan persetujuan |
| Cakupan | HP, PC, rumah digital | Android saja di MVP |
| Biaya | Hosting statis gratis | Inference, server, threat intelligence (TBD-07) |

## Keputusan

Pilihan **(a)**: CAKSIDO menjadi **tahap awal dan pintu masuk**. Digital Companion menyusul sebagai aplikasi chat dengan **merek yang sama**, dan **Cak Sido** menjadi persona asistennya.

1. CAKSIDO tetap berjalan dan dipakai untuk **memvalidasi hipotesis DC-01 §7–8** (uji kegunaan dengan pengguna sasaran) sebelum biaya backend/LLM dikeluarkan.
2. Requirement DC yang cocok untuk aplikasi tanpa backend **diterapkan sekarang** dan ditandai ID-nya di tes (lihat `docs/keterlacakan.md`).
3. Aset CAKSIDO menjadi bahan awal DC: aturan `tools/cek-penipuan/aturan.js` → rule engine (DC-03 "AI bukan sumber kebenaran tunggal"); isi `tools/rumah-digital/data.js` → artikel knowledge base.
4. Keputusan teknis DC (TBD-01 s.d. TBD-07: framework Android, LLM, akun, retensi, threat intel, model bisnis) **ditunda** sampai hasil uji kegunaan tersedia, lalu masing-masing dicatat sebagai ADR baru.

## Konsekuensi

- Janji "tidak ada data yang dikirim" tetap berlaku untuk semua alat CAKSIDO. Fitur yang kelak mengirim data ke layanan AI harus diberi label jelas, meminta persetujuan spesifik (DC-05, NFR-005), dan tidak boleh mengubah perilaku alat yang sudah ada.
- Alat PC dan rumah digital tetap ada di CAKSIDO walaupun di luar MVP DC.
- Device Inspector (FR-008) tidak dibuat di PWA; fitur itu menunggu aplikasi native.
- Nama kerja "Digital Companion" diganti identitas CAKSIDO / Cak Sido.
