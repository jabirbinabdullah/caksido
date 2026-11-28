// Isi checklist per perangkat. Tambah perangkat baru cukup di sini.
// bobot: 3 = penting sekali, 2 = disarankan, 1 = tambahan.

export const PERANGKAT = [
  {
    id: 'router',
    judul: 'Router Wi-Fi',
    ikon: '📶',
    pengantar: 'Router adalah pintu masuk semua perangkat di rumah. Kalau router dibobol, HP, laptop, dan CCTV ikut terbuka.',
    langkah: [
      {
        id: 'masuk', bobot: 1, judul: 'Masuk ke halaman pengaturan router',
        kenapa: 'Hampir semua langkah di bawah dilakukan dari halaman ini.',
        cara: 'Cari alamatnya: di HP buka Setelan → Wi-Fi → ketuk jaringan rumah → lihat "Gateway" atau "Router". ' +
          'Di Windows ketik "ipconfig" di Command Prompt dan lihat "Default Gateway". Biasanya 192.168.1.1, 192.168.0.1, atau 192.168.100.1. ' +
          'Buka alamat itu di browser. Username dan password awal tertulis di stiker bawah/belakang modem.',
      },
      {
        id: 'admin', bobot: 3, judul: 'Ganti password admin router',
        kenapa: 'Password bawaan pabrik sama untuk ribuan modem dan daftarnya mudah dicari di internet.',
        cara: 'Cari menu Administration / Management / Maintenance → User/Account. Pakai password panjang dan catat di tempat aman.',
      },
      {
        id: 'wifi-pass', bobot: 3, judul: 'Pakai password Wi-Fi yang panjang',
        kenapa: 'Password pendek (tanggal lahir, nomor HP, "12345678") bisa ditebak dalam hitungan menit.',
        cara: 'Menu WLAN / Wireless → Security. Pakai minimal 12 karakter, misalnya gabungan 3–4 kata acak: "kopi-hujan-sepeda-77".',
      },
      {
        id: 'wpa', bobot: 3, judul: 'Pilih keamanan WPA2 (AES) atau WPA3',
        kenapa: 'WEP dan WPA lama sudah bisa dibobol. "Open" berarti siapa pun bisa masuk.',
        cara: 'Di menu Wireless Security pilih "WPA2-PSK" dengan enkripsi "AES", atau "WPA2/WPA3" bila tersedia. Hindari "TKIP".',
      },
      {
        id: 'wps', bobot: 2, judul: 'Matikan WPS',
        kenapa: 'WPS (sambung pakai PIN atau tombol) punya celah yang memungkinkan orang lain masuk tanpa password.',
        cara: 'Menu WLAN → WPS → Disable.',
      },
      {
        id: 'remote', bobot: 2, judul: 'Matikan akses pengaturan dari internet',
        kenapa: 'Fitur "Remote Management" membuat halaman admin router bisa dibuka dari luar rumah.',
        cara: 'Cari Remote Management / WAN Access / Remote Web → Disable. Jangan matikan akses dari LAN.',
      },
      {
        id: 'firmware', bobot: 2, judul: 'Perbarui firmware router',
        kenapa: 'Pembaruan menutup celah keamanan yang sudah diketahui.',
        cara: 'Menu System / Maintenance → Firmware Upgrade. Modem dari ISP biasanya diperbarui otomatis; router milik sendiri cek di situs mereknya.',
      },
      {
        id: 'perangkat', bobot: 2, judul: 'Cek perangkat yang tersambung',
        kenapa: 'Perangkat asing di daftar berarti ada yang memakai Wi-Fi Anda tanpa izin.',
        cara: 'Menu Status / DHCP Clients / Connected Devices. Bila ada yang tidak dikenal, ganti password Wi-Fi.',
      },
      {
        id: 'tamu', bobot: 1, judul: 'Buat Wi-Fi tamu terpisah',
        kenapa: 'Tamu dan perangkat murah (lampu pintar, CCTV) tidak bisa mengakses HP dan laptop keluarga.',
        cara: 'Menu Guest Network / SSID kedua → aktifkan dengan password berbeda.',
      },
      {
        id: 'upnp', bobot: 1, judul: 'Matikan UPnP bila tidak perlu',
        kenapa: 'UPnP membuat perangkat bisa membuka "pintu" ke internet sendiri tanpa sepengetahuan Anda.',
        cara: 'Menu Advanced / NAT → UPnP → Disable. Nyalakan lagi bila konsol game atau aplikasi tertentu bermasalah.',
      },
      {
        id: 'sinyal', bobot: 1, judul: 'Optimalkan sinyal',
        kenapa: 'Posisi dan frekuensi yang tepat membuat internet lebih cepat tanpa ganti paket.',
        cara: 'Taruh router di tengah rumah, agak tinggi, jauh dari lemari besi dan microwave. Pakai jaringan 5 GHz untuk perangkat dekat (lebih cepat), 2,4 GHz untuk yang jauh.',
      },
    ],
  },
  {
    id: 'hp',
    judul: 'HP Android',
    ikon: '📱',
    pengantar: 'HP menyimpan rekening, chat, dan foto dokumen. Beberapa pengaturan kecil menutup jalan masuk penipu yang paling umum.',
    langkah: [
      {
        id: 'kunci', bobot: 3, judul: 'Pasang kunci layar',
        kenapa: 'HP hilang tanpa kunci = aplikasi bank, WhatsApp, dan email langsung bisa dibuka.',
        cara: 'Setelan → Keamanan → Kunci layar. Pakai PIN 6 digit atau lebih, plus sidik jari.',
      },
      {
        id: 'apk', bobot: 3, judul: 'Larang pemasangan aplikasi dari sumber tak dikenal',
        kenapa: 'Penipuan APK "undangan" atau "resi paket" hanya bisa jalan kalau izin ini terbuka.',
        cara: 'Setelan → Aplikasi → Akses aplikasi khusus → Instal aplikasi tidak dikenal. Pastikan WhatsApp, browser, dan file manager "Tidak diizinkan".',
      },
      {
        id: 'protect', bobot: 3, judul: 'Pastikan Google Play Protect aktif',
        kenapa: 'Play Protect memindai aplikasi berbahaya secara otomatis.',
        cara: 'Buka Play Store → ketuk foto profil → Play Protect → Setelan → aktifkan "Pindai aplikasi dengan Play Protect".',
      },
      {
        id: 'wa2fa', bobot: 3, judul: 'Aktifkan verifikasi dua langkah WhatsApp',
        kenapa: 'Akun WA yang dibajak dipakai untuk meminta uang ke semua kontak Anda.',
        cara: 'WhatsApp → Setelan → Akun → Verifikasi dua langkah → Aktifkan, buat PIN 6 digit dan isi email cadangan.',
      },
      {
        id: 'update', bobot: 2, judul: 'Perbarui sistem dan aplikasi',
        kenapa: 'Pembaruan keamanan menutup celah yang dipakai aplikasi jahat.',
        cara: 'Setelan → Sistem (atau Tentang ponsel) → Pembaruan perangkat lunak. Di Play Store → Kelola aplikasi → Perbarui semua.',
      },
      {
        id: 'temukan', bobot: 2, judul: 'Aktifkan "Temukan Perangkat"',
        kenapa: 'Bila HP hilang, Anda bisa melacak, mengunci, atau menghapus isinya dari jauh.',
        cara: 'Setelan → Google → Temukan Perangkat Saya → aktifkan. Coba sekali di android.com/find.',
      },
      {
        id: 'izin', bobot: 2, judul: 'Periksa izin aplikasi',
        kenapa: 'Aplikasi senter atau game tidak butuh akses SMS, kontak, atau lokasi.',
        cara: 'Setelan → Privasi → Pengelola izin. Cabut izin SMS, Kontak, dan Lokasi dari aplikasi yang tidak memerlukannya.',
      },
      {
        id: 'hapus', bobot: 2, judul: 'Hapus aplikasi yang tidak dipakai',
        kenapa: 'Lebih sedikit aplikasi = lebih sedikit celah, baterai lebih awet, penyimpanan lebih lega. Hapus juga aplikasi pinjaman yang tidak terdaftar di OJK.',
        cara: 'Play Store → foto profil → Kelola aplikasi & perangkat → Kelola → urutkan "Paling jarang digunakan".',
      },
      {
        id: 'cadangan', bobot: 2, judul: 'Cadangkan foto dan kontak',
        kenapa: 'HP rusak atau hilang tidak membuat kenangan dan kontak ikut hilang.',
        cara: 'Setelan → Google → Cadangan → aktifkan. Untuk chat: WhatsApp → Setelan → Chat → Cadangan chat.',
      },
      {
        id: 'ruang', bobot: 1, judul: 'Bersihkan penyimpanan',
        kenapa: 'Penyimpanan yang hampir penuh membuat HP lambat dan gagal update.',
        cara: 'Pakai aplikasi Files by Google → Bersihkan. Di WhatsApp: Setelan → Penyimpanan dan data → Kelola penyimpanan.',
      },
      {
        id: 'kuota', bobot: 1, judul: 'Hemat kuota',
        kenapa: 'Aplikasi di latar belakang diam-diam menghabiskan kuota.',
        cara: 'Setelan → Jaringan → Penghemat Data → aktifkan. Di WhatsApp matikan unduh media otomatis saat pakai data seluler.',
      },
      {
        id: 'iklan', bobot: 1, judul: 'Hapus ID iklan',
        kenapa: 'Mengurangi pelacakan iklan antar-aplikasi.',
        cara: 'Setelan → Google → Iklan → Hapus ID iklan (Android 12 ke atas). Di HP lain bisa bernama "Privasi → Iklan".',
      },
    ],
  },
  {
    id: 'tv',
    judul: 'Smart TV / Android TV',
    ikon: '📺',
    pengantar: 'Smart TV juga komputer yang tersambung internet: bisa melacak tontonan dan jadi lambat bila dibiarkan.',
    langkah: [
      {
        id: 'update', bobot: 3, judul: 'Perbarui firmware TV',
        kenapa: 'Menutup celah keamanan dan sering memperbaiki aplikasi yang lambat.',
        cara: 'Setelan → Dukungan / Sistem / Tentang → Pembaruan perangkat lunak → aktifkan pembaruan otomatis.',
      },
      {
        id: 'sideload', bobot: 3, judul: 'Jangan pasang aplikasi TV dari luar toko resmi',
        kenapa: 'APK "TV gratis" atau IPTV ilegal sering menyisipkan malware yang bisa menyerang perangkat lain di jaringan rumah.',
        cara: 'Hanya pasang dari Google Play / toko aplikasi bawaan TV. Matikan "Sumber tidak dikenal" di Setelan → Keamanan.',
      },
      {
        id: 'acr', bobot: 2, judul: 'Matikan pelacakan tontonan (ACR)',
        kenapa: 'Banyak smart TV merekam apa yang Anda tonton, termasuk dari antena atau set-top box, untuk iklan.',
        cara: 'Cari di menu Privasi: "Informasi tayangan", "Viewing Information", "Live Plus", "ACR", atau "Smart Interactivity", lalu matikan.',
      },
      {
        id: 'iklan', bobot: 2, judul: 'Matikan iklan yang dipersonalisasi',
        kenapa: 'Mengurangi pelacakan dan iklan di layar beranda.',
        cara: 'Android/Google TV: Setelan → Privasi → Iklan → matikan personalisasi dan hapus ID iklan. Merek lain: cari "Iklan" atau "Interest-based ads".',
      },
      {
        id: 'mic', bobot: 2, judul: 'Matikan mikrofon dan asisten suara bila tidak dipakai',
        kenapa: 'Mengurangi rekaman suara yang tidak perlu.',
        cara: 'Setelan → Privasi → Mikrofon, atau matikan asisten suara di menu Asisten / Suara.',
      },
      {
        id: 'bawaan', bobot: 1, judul: 'Nonaktifkan aplikasi bawaan yang tidak dipakai',
        kenapa: 'Aplikasi bawaan makan memori sehingga menu dan YouTube terasa lambat.',
        cara: 'Setelan → Aplikasi → pilih aplikasi → Nonaktifkan / Paksa berhenti.',
      },
      {
        id: 'gambar', bobot: 1, judul: 'Pakai mode gambar yang tepat',
        kenapa: 'Mode "Dinamis/Vivid" bawaan toko terlalu terang dan warnanya berlebihan.',
        cara: 'Setelan → Gambar → pilih "Film", "Bioskop", "Standar", atau "Kalibrasi". Untuk film, matikan penghalus gerakan (Motion Smoothing / TruMotion / MEMC) bila gambar terasa seperti sinetron.',
      },
      {
        id: 'energi', bobot: 1, judul: 'Aktifkan hemat energi',
        kenapa: 'TV sering menyala atau siaga lama; pengaturan ini mengurangi tagihan listrik.',
        cara: 'Setelan → Umum / Daya → Hemat energi atau Matikan otomatis bila tidak ada sinyal.',
      },
      {
        id: 'kabel', bobot: 1, judul: 'Pakai kabel LAN bila streaming sering putus',
        kenapa: 'Kabel lebih stabil daripada Wi-Fi, terutama bila TV jauh dari router.',
        cara: 'Sambungkan kabel LAN dari router ke TV, atau gunakan jaringan Wi-Fi 5 GHz bila TV mendukung.',
      },
    ],
  },
  {
    id: 'cctv',
    judul: 'CCTV / kamera IP',
    ikon: '📹',
    pengantar: 'Kamera yang tidak diamankan bisa ditonton orang lain dari internet. Ada situs yang menayangkan ribuan kamera rumah yang masih memakai password bawaan.',
    langkah: [
      {
        id: 'password', bobot: 3, judul: 'Ganti password bawaan kamera dan DVR/NVR',
        kenapa: 'Password bawaan (admin/admin, 123456, atau kosong) adalah cara utama kamera dibobol.',
        cara: 'Di aplikasi kamera atau menu DVR/NVR: Pengaturan → Pengguna/Akun → ganti password admin. Pakai password panjang yang berbeda dari Wi-Fi.',
      },
      {
        id: 'akun', bobot: 3, judul: 'Amankan akun aplikasi kamera',
        kenapa: 'Siapa pun yang masuk ke akun aplikasi bisa menonton semua kamera Anda.',
        cara: 'Pakai email dan password unik, aktifkan verifikasi dua langkah bila ada, dan periksa daftar "perangkat yang dibagikan" atau "pengguna bersama".',
      },
      {
        id: 'firmware', bobot: 3, judul: 'Perbarui firmware kamera dan DVR/NVR',
        kenapa: 'Banyak kamera murah punya celah keamanan yang hanya ditutup lewat pembaruan.',
        cara: 'Di aplikasi: Pengaturan perangkat → Versi firmware → Perbarui. Untuk DVR: menu Sistem → Upgrade.',
      },
      {
        id: 'port', bobot: 3, judul: 'Jangan buka port kamera di router',
        kenapa: 'Port forwarding membuat kamera bisa diakses langsung dari internet oleh siapa pun yang menemukannya.',
        cara: 'Di router, menu NAT / Port Forwarding / Virtual Server: hapus aturan yang mengarah ke kamera atau DVR. Pakai aplikasi resmi atau VPN untuk melihat dari luar rumah.',
      },
      {
        id: 'jaringan', bobot: 2, judul: 'Pisahkan kamera dari jaringan utama',
        kenapa: 'Bila kamera dibobol, penyerang tidak bisa langsung menjangkau HP dan laptop.',
        cara: 'Sambungkan kamera ke Wi-Fi tamu (lihat checklist router) atau jaringan khusus.',
      },
      {
        id: 'upnp', bobot: 2, judul: 'Matikan UPnP di kamera/DVR dan router',
        kenapa: 'UPnP bisa membuka port ke internet secara otomatis tanpa Anda sadari.',
        cara: 'Menu Jaringan di DVR/kamera → UPnP → Nonaktifkan. Lakukan juga di router.',
      },
      {
        id: 'pengguna', bobot: 2, judul: 'Hapus akun tamu atau akun lama',
        kenapa: 'Teknisi pemasang atau penghuni lama mungkin masih punya akses.',
        cara: 'Menu Pengguna/Berbagi: hapus akun dan perangkat yang tidak dikenal.',
      },
      {
        id: 'waktu', bobot: 1, judul: 'Atur tanggal dan jam yang benar',
        kenapa: 'Rekaman dengan jam yang salah sulit dipakai sebagai bukti.',
        cara: 'Pengaturan → Waktu → zona WIB/WITA/WIT dan sinkron otomatis (NTP).',
      },
      {
        id: 'simpan', bobot: 1, judul: 'Atur penyimpanan rekaman',
        kenapa: 'Kartu memori atau harddisk penuh membuat rekaman penting tidak tersimpan.',
        cara: 'Aktifkan "timpa otomatis" (overwrite) dan cek rekaman seminggu sekali untuk memastikan kamera masih merekam.',
      },
      {
        id: 'arah', bobot: 1, judul: 'Arahkan kamera dengan sopan',
        kenapa: 'Kamera yang menyorot jendela atau kamar tetangga bisa melanggar privasi dan memicu sengketa.',
        cara: 'Fokuskan ke pintu masuk, pagar, dan area milik sendiri. Pakai fitur "masking/privasi zona" bila ada.',
      },
    ],
  },
];
