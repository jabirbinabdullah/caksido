# new-enviro

Repositori eksperimen untuk menjalankan **sesi Claude Code sepenuhnya dari ponsel Android** — tanpa laptop atau PC.

## Tujuan

- Menguji sejauh mana alur kerja pengembangan bisa dilakukan hanya dari ponsel.
- Mencoba sesi Claude Code di cloud (dibuka lewat aplikasi Claude atau browser di Android).
- Mencatat apa yang berjalan lancar, apa yang merepotkan, dan batasan yang ditemui.

## Cara kerja

1. Sesi Claude Code dimulai dari aplikasi Claude di Android.
2. Claude berjalan di container cloud yang berisi salinan repositori ini.
3. Semua perubahan (file, commit, push, pull request) dikerjakan Claude di container tersebut.
4. Hasilnya ditinjau dan digabungkan langsung dari ponsel.

## Yang ingin diuji

- [ ] Membuat dan mengedit file
- [ ] Commit, push, dan pull request
- [ ] Menjalankan perintah, build, dan tes
- [ ] Meninjau dan menggabungkan PR dari ponsel
- [ ] Kenyamanan membaca kode dan diff di layar kecil

## Catatan

Repositori ini bersifat eksperimen; isinya bisa berubah atau dihapus kapan saja.
