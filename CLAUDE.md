# CLAUDE.md — CAKSIDO

Portal alat praktis berbahasa Indonesia (PWA). HTML, CSS, JavaScript biasa, tanpa build step dan tanpa dependensi di sisi situs. Struktur dan cara menambah alat: `README.md`.

## Perintah
- Gate lokal (langkah sama dengan `.github/workflows/situs.yml`): `node scripts/ci-local.mjs`
- Tes saja: `npm test` (butuh Node 22 dan `playwright`)

## Aturan produk
- Semua data diproses di perangkat pengguna; jangan mengirimnya ke server.
- Setiap perubahan di `main` otomatis terbit ke GitHub Pages.

## Wajib /security-review
Jalankan `/security-review` sebelum PR bila menyentuh pemrosesan file pengguna, `sw.js`, atau menambah pustaka/permintaan ke luar.

## Cara kerja
- Rencana dulu untuk perubahan lebih dari satu file; tunggu persetujuan sebelum menulis kode.
- Satu tugas kecil per branch dan PR. Jangan commit atau push langsung ke branch utama.
- Jalankan tes setelah tiap tugas; commit setelah tugas selesai dan gate lokal hijau. Isi PR: Ringkasan, Bukti, Risiko merge.
- Jangan menghapus atau melewati tes yang gagal agar lulus; perbaiki penyebabnya.
- Bila sebuah perubahan membuat dokumen usang, perbarui dokumennya di perubahan yang sama.
- Pakai bahasa yang sederhana.

## Rahasia
- Kunci, token dan sandi hanya di `.env` (di-ignore Git). Jangan menulisnya di kode, tes, dokumen atau commit.
- Hook gitleaks: `pip install pre-commit && pre-commit install` sekali setelah clone. CI (`secret-scan.yml`) memindai seluruh riwayat.
- Temuan lama yang sudah diperiksa dicatat di `.gitleaksignore`; jangan menambah baris tanpa memeriksa isinya.
