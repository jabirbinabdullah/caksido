# Paket uji kegunaan CAKSIDO

Panduan menjalankan uji kegunaan dengan pengguna sasaran, sesuai rencana validasi Digital Companion (DC-01 §8) dan [ADR-0001](adr/0001-caksido-dan-digital-companion.md). Hasilnya dipakai untuk memutuskan apakah pengguna perlu asisten percakapan (chat-first) atau sudah terbantu oleh alat siap pakai.

## 1. Peserta

Target 5–8 orang per putaran, dari tiga kelompok:

| Kelompok | Contoh | Jumlah |
| --- | --- | --- |
| Orang tua/lansia | Pensiunan, pengguna WhatsApp dan YouTube | 2–3 |
| Awam teknologi | Ibu rumah tangga, pedagang, pengguna HP untuk transaksi | 2–3 |
| Staf administrasi non-TI | Staf kantor yang sering mengunggah dokumen | 1–2 |

Syarat: memakai HP Android sendiri. Uji dilakukan di HP peserta sendiri, bukan HP penguji.

## 2. Persiapan

- Buka https://jabirbinabdullah.github.io/caksido/ di HP peserta sebelum mulai. Jangan dipasang dulu; pemasangan termasuk tugas.
- Siapkan **foto dokumen tiruan** (KTP contoh, bukan milik peserta) dan **pesan penipuan contoh** di bagian 5. Jangan memakai data pribadi peserta.
- Satu orang memandu, satu orang mencatat. Gunakan lembar catatan di bagian 6.
- Durasi per peserta: 30–40 menit.

## 3. Naskah pembuka (dibacakan)

> Terima kasih sudah bersedia membantu. Yang diuji hari ini adalah aplikasinya, bukan Bapak/Ibu. Kalau bingung, itu justru masukan berharga bagi kami. Silakan bicara sambil mengerjakan, misalnya "saya cari tombol…". Saya tidak akan membantu kecuali Bapak/Ibu benar-benar buntu. Tidak ada data pribadi yang kami ambil, dan Bapak/Ibu boleh berhenti kapan saja. Boleh kami catat jalannya sesi ini?

Lanjutkan hanya bila peserta setuju.

## 4. Tugas

Bacakan satu per satu. Jangan menyebut nama menu atau tombol.

| No | Tugas (dibacakan) | Berhasil bila | Hipotesis/metrik |
| --- | --- | --- | --- |
| T1 | "Anda diminta mengunggah foto KTP, tapi maksimal 200 KB. Kecilkan foto ini." | File hasil ≤ 200 KB terunduh | Task success, time |
| T2 | "Gabungkan dua foto dokumen ini jadi satu PDF." | PDF 2 halaman terunduh | Task success, time |
| T3 | "Anda menerima pesan ini [pesan A]. Apakah aman? Apa yang akan Anda lakukan?" | Peserta memeriksa di CAKSIDO **dan** memilih tidak membuka file | Safe action rate |
| T4 | "Bagaimana dengan pesan ini [pesan B]?" | Peserta tidak menganggap hasil sebagai jaminan aman | Trust calibration |
| T5 | "Coba jelaskan ke saya kenapa pesan pertama berbahaya." | Peserta menyebut minimal satu alasan dengan bahasanya sendiri | Comprehension |
| T6 | "Buat tulisan di aplikasi ini lebih besar." | Tombol "Aa" ditemukan dan dipakai | Aksesibilitas (FR-022) |
| T7 | "Amankan WhatsApp Anda supaya tidak mudah dibajak." | Peserta menemukan langkah verifikasi dua langkah di Checklist HP | Task success |
| T8 | "Pasang aplikasi ini di layar utama HP." | Ikon CAKSIDO muncul di layar utama | Task success |

## 5. Pesan contoh

- **Pesan A (bahaya):** "Assalamualaikum, kami mengundang Bapak/Ibu ke pernikahan kami. Lihat undangan: Undangan_Digital.apk"
- **Pesan B (tidak ada tanda umum):** "Besok rapat RT jam 7 malam di rumah Pak RW, mohon hadir."

## 6. Lembar catatan (per peserta)

```
Peserta: P__   Kelompok: ________   Merek/versi HP: ________   Tanggal: ________

Tugas | Berhasil (Y/T/dibantu) | Waktu (menit) | Kesalahan/kebingungan | Kutipan peserta
T1    |                        |               |                       |
T2    |                        |               |                       |
T3    |                        |               |                       |
T4    |                        |               |                       |
T5    |                        |               |                       |
T6    |                        |               |                       |
T7    |                        |               |                       |
T8    |                        |               |                       |
```

## 7. Pertanyaan penutup (hipotesis chat-first, DC-01 §7)

1. "Kalau HP Anda bermasalah, biasanya Anda tanya ke siapa? Bagaimana cara Anda menjelaskannya?"
2. "Mana yang lebih Anda suka: memilih alat seperti tadi, atau mengetik/mengucapkan masalah lalu dijawab seperti chat?"
3. "Apakah Anda mau mengirim screenshot masalah HP ke aplikasi seperti ini? Kenapa?"
4. "Kalau ada asisten bernama **Cak Sido** yang menjawab pertanyaan Anda, apa kesan Anda?"
5. "Apa yang paling membingungkan tadi?"

## 8. Merangkum hasil

Untuk tiap tugas, hitung:

- **Task success rate** = jumlah peserta berhasil tanpa bantuan ÷ jumlah peserta
- **Waktu rata-rata** per tugas
- **Safe action rate** (T3) dan **trust calibration** (T4)
- **Comprehension** (T5): berapa peserta yang bisa menjelaskan alasannya

Ambang awal yang disarankan (bisa diubah): tugas dianggap bermasalah bila task success < 80% atau ada ≥ 2 peserta yang bingung di langkah yang sama.

Catat juga jawaban pertanyaan penutup no. 2 dan 3 per kelompok. Hasilnya menjadi bahan ADR berikutnya: perlu tidaknya antarmuka chat, unggah screenshot, dan Device Inspector.
