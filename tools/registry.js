// Daftar semua alat di portal. Tambah alat baru di sini.
// status: "siap" = sudah bisa dipakai, "segera" = sedang dibuat.
export const KATEGORI = [
  { id: 'hp', judul: 'Smartphone', ikon: '📱' },
  { id: 'rumah', judul: 'Rumah digital', ikon: '🏠' },
  { id: 'hidup', judul: 'Life-hack', ikon: '💡' },
  { id: 'pc', judul: 'PC', ikon: '💻' },
];

export const ALAT = [
  {
    slug: 'kompres-foto',
    judul: 'Kompres foto',
    deskripsi: 'Kecilkan foto KTP, KK, atau ijazah sampai batas upload (mis. maks 200 KB).',
    kategori: 'hp',
    kataKunci: ['kompres', 'resize', 'ukuran', 'kb', 'upload', 'cpns', 'ktp', 'jpg'],
    status: 'segera',
  },
  {
    slug: 'gambar-ke-pdf',
    judul: 'Gambar ke PDF',
    deskripsi: 'Gabungkan foto dokumen jadi satu file PDF ukuran A4 atau F4.',
    kategori: 'hp',
    kataKunci: ['pdf', 'scan', 'gabung', 'dokumen', 'berkas'],
    status: 'segera',
  },
  {
    slug: 'cek-penipuan',
    judul: 'Cek penipuan',
    deskripsi: 'Tempel pesan atau link mencurigakan, lihat tanda-tanda bahayanya.',
    kategori: 'hp',
    kataKunci: ['penipuan', 'scam', 'apk', 'phishing', 'link', 'hoaks', 'kurir', 'undangan'],
    status: 'segera',
  },
  {
    slug: 'rumah-digital',
    judul: 'Checklist rumah digital',
    deskripsi: 'Amankan dan optimalkan router Wi-Fi, HP, smart TV, dan CCTV di rumah.',
    kategori: 'rumah',
    kataKunci: ['router', 'wifi', 'indihome', 'cctv', 'tv', 'android', 'keamanan', 'password'],
    status: 'segera',
  },
];
