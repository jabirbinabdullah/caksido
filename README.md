# new-enviro

Rumah bagi **CAKSIDO** (*Cakap Kelola Sistem Digital Optimal*): portal alat praktis untuk HP, PC, dan rumah digital, dibuat untuk pengguna di Indonesia. Semua alat berjalan di browser dan memproses file di perangkat pengguna. Rencana lengkapnya ada di [`plans/pending/portal-utility.md`](plans/pending/portal-utility.md).

## Identitas: Cak Sido

Nama CAKSIDO juga dibaca **"Cak Sido"**. "Cak" adalah sapaan akrab khas Jawa Timur yang dikenal luas di Indonesia. Portal ini akan punya **ikon dan maskot Cak Sido**: sosok yang terlihat muda, pintar, dan ramah, yang menemani pengguna membereskan urusan HP, PC, dan rumah digital. Ikon dan maskot masih dalam rencana; ikon sekarang adalah ikon sementara.

## Menjalankan

- Situs: buka `index.html` lewat server statis apa pun (mis. `npx serve .`). Tidak ada build step.
- Tes: `npm test` (butuh Node 22 dan pustaka `playwright`).
- Ikon PNG dibuat ulang dari `assets/icons/icon.svg` dengan `npm run ikon`.

## Latar belakang

Repositori ini juga eksperimen menjalankan **sesi Claude Code sepenuhnya dari ponsel Android**, tanpa laptop atau PC.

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
