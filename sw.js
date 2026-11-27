// Service worker: simpan halaman portal agar bisa dibuka offline.
// Naikkan VERSI setiap kali daftar BERKAS berubah.
const VERSI = 'v1';
const CACHE = `kotak-alat-${VERSI}`;
const BERKAS = [
  './',
  'index.html',
  'manifest.webmanifest',
  'assets/style.css',
  'assets/portal.js',
  'assets/icons/icon.svg',
  'assets/icons/icon-192.png',
  'tools/registry.js',
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(BERKAS)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith('kotak-alat-') && k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

// Jaringan dulu (agar selalu terbaru), cache bila offline.
self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== self.location.origin) return;
  e.respondWith(
    fetch(req)
      .then((res) => {
        if (res.ok) {
          const salinan = res.clone();
          caches.open(CACHE).then((c) => c.put(req, salinan));
        }
        return res;
      })
      .catch(() => caches.match(req, { ignoreSearch: true }).then((r) => r || caches.match('index.html'))),
  );
});
