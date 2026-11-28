// FR-022 / NFR-002: tombol "teks besar" di bilah atas setiap halaman.
// Pilihan disimpan di perangkat ini saja. Atribut awal dipasang oleh skrip kecil di <head>
// agar halaman tidak berkedip saat dibuka.
const KUNCI = 'caksido:teks';

function besar() {
  return document.documentElement.dataset.teks === 'besar';
}

function terapkan(nyala) {
  if (nyala) document.documentElement.dataset.teks = 'besar';
  else delete document.documentElement.dataset.teks;
  try { localStorage.setItem(KUNCI, nyala ? 'besar' : 'normal'); } catch { /* mode privat */ }
}

export function pasangTombolTeks() {
  const tempat = document.querySelector('.topbar .wrap');
  if (!tempat || tempat.querySelector('.teks-btn')) return;
  const b = document.createElement('button');
  b.type = 'button';
  b.className = 'teks-btn';
  b.id = 'teks-besar';
  b.textContent = 'Aa';
  b.title = 'Teks besar';
  b.setAttribute('aria-label', 'Teks besar');
  b.setAttribute('aria-pressed', String(besar()));
  b.addEventListener('click', () => {
    terapkan(!besar());
    b.setAttribute('aria-pressed', String(besar()));
  });
  tempat.append(b);
}

pasangTombolTeks();
