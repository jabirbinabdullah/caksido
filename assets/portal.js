import './teks.js';
import { KATEGORI, ALAT } from '../tools/registry.js';

const $cari = document.getElementById('cari');
const $chips = document.getElementById('kategori');
const $daftar = document.getElementById('daftar');
let kategoriAktif = 'semua';

function normal(s) {
  return s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
}

function cocok(alat, kueri) {
  if (!kueri) return true;
  const teks = normal([alat.judul, alat.deskripsi, ...alat.kataKunci].join(' '));
  return normal(kueri).split(/\s+/).filter(Boolean).every((k) => teks.includes(k));
}

function kartu(alat) {
  const siap = alat.status === 'siap';
  const el = document.createElement(siap ? 'a' : 'div');
  el.className = 'card';
  el.dataset.slug = alat.slug;
  if (siap) el.href = `tools/${alat.slug}/`;
  else el.setAttribute('aria-disabled', 'true');
  const h = document.createElement('h3');
  h.textContent = alat.judul;
  if (!siap) {
    const b = document.createElement('span');
    b.className = 'badge';
    b.textContent = 'Segera';
    h.append(b);
  }
  const p = document.createElement('p');
  p.textContent = alat.deskripsi;
  el.append(h, p);
  return el;
}

function render() {
  const kueri = $cari.value.trim();
  $daftar.replaceChildren();
  let total = 0;
  for (const kat of KATEGORI) {
    if (kategoriAktif !== 'semua' && kategoriAktif !== kat.id) continue;
    const hasil = ALAT.filter((a) => a.kategori === kat.id && cocok(a, kueri));
    if (!hasil.length) continue;
    total += hasil.length;
    const judul = document.createElement('h2');
    judul.className = 'section-title';
    judul.textContent = `${kat.ikon} ${kat.judul}`;
    const grid = document.createElement('div');
    grid.className = 'grid';
    grid.append(...hasil.map(kartu));
    $daftar.append(judul, grid);
  }
  if (!total) {
    const p = document.createElement('p');
    p.className = 'empty';
    p.textContent = 'Tidak ada alat yang cocok. Coba kata lain.';
    $daftar.append(p);
  }
}

function chip(id, label) {
  const b = document.createElement('button');
  b.type = 'button';
  b.className = 'chip';
  b.dataset.kategori = id;
  b.textContent = label;
  b.setAttribute('aria-pressed', String(id === kategoriAktif));
  b.addEventListener('click', () => {
    kategoriAktif = id;
    for (const c of $chips.children) c.setAttribute('aria-pressed', String(c.dataset.kategori === id));
    render();
  });
  return b;
}

$chips.append(
  chip('semua', 'Semua'),
  ...KATEGORI.filter((k) => ALAT.some((a) => a.kategori === k.id)).map((k) => chip(k.id, `${k.ikon} ${k.judul}`)),
);
$cari.addEventListener('input', render);
render();

if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('sw.js').catch(() => {});
}
