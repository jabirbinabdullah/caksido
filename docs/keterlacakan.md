# Keterlacakan CAKSIDO ↔ Digital Companion

Memetakan fitur CAKSIDO ke masalah prioritas (DC-01) dan requirement (DC-02). Tes yang membuktikan requirement diberi ID di namanya, misalnya `[FR-012]`. Lihat juga [ADR-0001](adr/0001-caksido-dan-digital-companion.md).

## Masalah prioritas (DC-01) yang sudah disentuh

| Masalah | Fitur CAKSIDO | Cakupan |
| --- | --- | --- |
| P03 Izin aplikasi | Checklist HP → "Periksa izin aplikasi" | Panduan |
| P04 Memori penuh | Checklist HP → "Bersihkan penyimpanan" | Panduan dasar |
| P10 Instal/update/hapus aplikasi | Checklist HP → "Perbarui sistem dan aplikasi", "Hapus aplikasi yang tidak dipakai" | Panduan |
| P11 Wi-Fi | Checklist router → "Optimalkan sinyal" | Sebagian |
| P13 Pesan asli vs penipuan | Cek penipuan | Aturan di perangkat |
| P14 Tautan aman? | Cek penipuan (domain tiruan, tautan pendek, alamat IP, punycode) | Aturan di perangkat, tanpa reputasi online |
| P15 APK tidak tepercaya | Cek penipuan + Checklist HP → "Larang pemasangan aplikasi dari sumber tak dikenal" | Ya |
| P16 Sudah jadi korban | Cek penipuan → "Kalau sudah terlanjur" | Dasar |
| P17 OTP, password, pengambilalihan akun | Cek penipuan (permintaan OTP) + Checklist HP → "Verifikasi dua langkah WhatsApp" | Ya |

Belum disentuh: P01, P02, P05–P09, P12, P18.

## Requirement (DC-02)

| ID | Status di CAKSIDO | Bukti |
| --- | --- | --- |
| FR-012 Analisis pesan + alasan | ✅ teks; screenshot belum | `tests/cek-penipuan.test.cjs` `[FR-012]` |
| FR-013 URL tidak dibuka otomatis | ✅ hanya dibaca sebagai teks | `tools/cek-penipuan/aturan.js` |
| FR-014 Tidak menjamin aman | ✅ "Belum ditemukan… bukan jaminan aman" | `tests/cek-penipuan.test.cjs` `[FR-014]` |
| FR-015 Panduan APK | ✅ | Cek penipuan, Checklist HP |
| FR-016 Workflow insiden | ⚠️ dasar (panel statis) | Cek penipuan |
| FR-017 Jangan bagikan OTP/PIN | ✅ | Cek penipuan; tidak ada kolom isian OTP |
| FR-018 Rujukan kanal resmi | ⚠️ IASC & cekrekening.id, perlu dicek ulang sebelum peluncuran | Cek penipuan |
| FR-022 Mode teks besar | ✅ tombol "Aa" di semua halaman | `tests/aksesibilitas.test.cjs` `[FR-022]` |
| NFR-001 Bahasa sederhana | ✅ | Semua halaman |
| NFR-002 Target sentuh, teks dapat diperbesar | ✅ tombol ≥ 44px | `tests/aksesibilitas.test.cjs` `[NFR-002]` |
| NFR-005 Data minimum | ✅ tidak ada data yang dikirim | Arsitektur tanpa backend |
| FR-001–011, FR-019–021, FR-023–024 | ⏳ menunggu aplikasi chat / native | ADR-0001 |
