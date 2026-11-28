import '../../assets/alat.js';
import { PERANGKAT } from './data.js';

const KUNCI = 'rumah-digital:v1';
const $ = (id) => document.getElementById(id);

function bacaCentang() {
  try {
    const data = JSON.parse(localStorage.getItem(KUNCI) || '{}');
    return data && typeof data === 'object' ? data : {};
  } catch {
    return {};
  }
}

function simpanCentang(data) {
  try { localStorage.setItem(KUNCI, JSON.stringify(data)); } catch { /* mode privat: abaikan */ }
}

let centang = bacaCentang();
let aktif = PERANGKAT.some((p) => `#${p.id}` === location.hash) ? location.hash.slice(1) : PERANGKAT[0].id;

/** Skor 0–100, langkah penting berbobot lebih besar. */
export function skor(perangkat, selesai) {
  const total = perangkat.langkah.reduce((n, l) => n + l.bobot, 0);
  const dapat = perangkat.langkah.filter((l) => selesai.includes(l.id)).reduce((n, l) => n + l.bobot, 0);
  return Math.round((dapat / total) * 100);
}

function renderTabs() {
  $('tabs').replaceChildren(...PERANGKAT.map((p) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'chip';
    b.role = 'tab';
    b.dataset.id = p.id;
    b.setAttribute('aria-selected', String(p.id === aktif));
    b.setAttribute('aria-pressed', String(p.id === aktif));
    b.textContent = `${p.ikon} ${p.judul} · ${skor(p, centang[p.id] || [])}%`;
    b.addEventListener('click', () => {
      aktif = p.id;
      history.replaceState(null, '', `#${p.id}`);
      render();
    });
    return b;
  }));
}

function renderIsi() {
  const p = PERANGKAT.find((x) => x.id === aktif);
  const selesai = centang[p.id] || [];
  const isi = $('isi');
  isi.replaceChildren();

  const h = document.createElement('h2');
  h.textContent = `${p.ikon} ${p.judul}`;
  const pengantar = document.createElement('p');
  pengantar.className = 'note';
  pengantar.textContent = p.pengantar;

  const nilai = skor(p, selesai);
  const s = document.createElement('div');
  s.className = 'skor';
  s.innerHTML = '<span class="angka"></span><div class="bar"><div></div></div><span class="note"></span>';
  s.querySelector('.angka').textContent = `${nilai}%`;
  s.querySelector('.angka').id = 'skor';
  s.querySelector('.bar > div').style.width = `${nilai}%`;
  s.querySelector('.note').textContent = `${selesai.length}/${p.langkah.length} langkah`;

  const ul = document.createElement('ul');
  ul.className = 'list';
  for (const l of p.langkah) {
    const sudah = selesai.includes(l.id);
    const li = document.createElement('li');
    const d = document.createElement('details');
    d.className = `cek${sudah ? ' selesai' : ''}`;
    d.dataset.id = l.id;
    const sum = document.createElement('summary');
    const cb = document.createElement('input');
    cb.type = 'checkbox';
    cb.checked = sudah;
    cb.setAttribute('aria-label', `Sudah: ${l.judul}`);
    cb.addEventListener('click', (e) => e.stopPropagation());
    cb.addEventListener('change', () => {
      const set = new Set(centang[p.id] || []);
      if (cb.checked) set.add(l.id); else set.delete(l.id);
      centang = { ...centang, [p.id]: [...set] };
      simpanCentang(centang);
      render();
    });
    const teks = document.createElement('div');
    teks.className = 'teks';
    const j = document.createElement('div');
    j.className = 'judul';
    j.textContent = l.judul;
    teks.append(j);
    if (l.bobot === 3) {
      const b = document.createElement('div');
      b.className = 'bobot';
      b.textContent = 'Penting';
      teks.append(b);
    }
    sum.append(cb, teks);
    const body = document.createElement('div');
    body.className = 'isi';
    const p1 = document.createElement('p');
    p1.innerHTML = '<b>Kenapa:</b> ';
    p1.append(l.kenapa);
    const p2 = document.createElement('p');
    p2.innerHTML = '<b>Caranya:</b> ';
    p2.append(l.cara);
    body.append(p1, p2);
    d.append(sum, body);
    li.append(d);
    ul.append(li);
  }

  const reset = document.createElement('button');
  reset.type = 'button';
  reset.className = 'btn secondary';
  reset.id = 'reset';
  reset.style.marginTop = '16px';
  reset.textContent = 'Ulangi dari awal';
  reset.disabled = selesai.length === 0;
  reset.addEventListener('click', () => {
    if (!confirm(`Hapus semua centang untuk ${p.judul}?`)) return;
    centang = { ...centang, [p.id]: [] };
    simpanCentang(centang);
    render();
  });

  isi.append(h, pengantar, s, ul, reset);
}

function render() {
  // Pertahankan langkah yang sedang terbuka saat render ulang.
  const terbuka = new Set([...document.querySelectorAll('.cek[open]')].map((d) => d.dataset.id));
  renderTabs();
  renderIsi();
  for (const d of document.querySelectorAll('.cek')) if (terbuka.has(d.dataset.id)) d.open = true;
}

render();
