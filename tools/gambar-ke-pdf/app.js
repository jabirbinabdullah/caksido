import { formatUkuran, unduh, muatGambar, keJpeg, pasangDrop } from '../../assets/alat.js';
import { buatPdf } from './pdf.js';

const $ = (id) => document.getElementById(id);
let daftar = []; // { file, url }

const KUALITAS = { standar: { sisi: 2000, q: 0.85 }, hemat: { sisi: 1400, q: 0.7 } };

function render() {
  const ul = $('halaman');
  ul.replaceChildren();
  daftar.forEach((d, i) => {
    const li = document.createElement('li');
    li.className = 'item';
    const img = document.createElement('img');
    img.src = d.url;
    img.alt = '';
    const info = document.createElement('div');
    info.className = 'info';
    info.innerHTML = '<div class="nama"></div><div class="meta"></div>';
    info.querySelector('.nama').textContent = d.file.name;
    info.querySelector('.meta').textContent = `Halaman ${i + 1} · ${formatUkuran(d.file.size)}`;
    const tombol = (label, judul, aksi, mati) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'icon-btn';
      b.textContent = label;
      b.title = judul;
      b.setAttribute('aria-label', `${judul}: ${d.file.name}`);
      b.disabled = mati;
      b.addEventListener('click', aksi);
      return b;
    };
    li.append(
      img, info,
      tombol('↑', 'Naikkan', () => tukar(i, i - 1), i === 0),
      tombol('↓', 'Turunkan', () => tukar(i, i + 1), i === daftar.length - 1),
      tombol('✕', 'Hapus', () => hapus(i), false),
    );
    ul.append(li);
  });
  const ada = daftar.length > 0;
  $('halaman-panel').hidden = !ada;
  $('opsi-panel').hidden = !ada;
  $('status').textContent = '';
}

function tukar(a, b) {
  [daftar[a], daftar[b]] = [daftar[b], daftar[a]];
  render();
}

function hapus(i) {
  URL.revokeObjectURL(daftar[i].url);
  daftar.splice(i, 1);
  render();
}

function tambah(files) {
  for (const file of files) daftar.push({ file, url: URL.createObjectURL(file) });
  render();
}

async function siapkanGambar(file, { sisi, q }) {
  const sumber = await muatGambar(file);
  const s = Math.min(1, sisi / Math.max(sumber.width, sumber.height));
  const w = Math.max(1, Math.round(sumber.width * s));
  const h = Math.max(1, Math.round(sumber.height * s));
  const blob = await keJpeg(sumber, w, h, q);
  sumber.close?.();
  return { jpeg: new Uint8Array(await blob.arrayBuffer()), w, h };
}

$('buat').addEventListener('click', async () => {
  const tombol = $('buat');
  tombol.disabled = true;
  const status = $('status');
  try {
    const k = KUALITAS[$('kualitas').value];
    const halaman = [];
    for (let i = 0; i < daftar.length; i++) {
      status.textContent = `Menyiapkan halaman ${i + 1} dari ${daftar.length}…`;
      try {
        halaman.push(await siapkanGambar(daftar[i].file, k));
      } catch {
        throw new Error(`"${daftar[i].file.name}" tidak bisa dibaca. Hapus foto itu lalu coba lagi.`);
      }
    }
    const pdf = buatPdf(halaman, {
      kertas: $('kertas').value,
      orientasi: $('orientasi').value,
      marginMm: Number($('margin').value),
    });
    const blob = new Blob([pdf], { type: 'application/pdf' });
    const nama = `${($('nama').value.trim() || 'dokumen').replace(/[\\/:*?"<>|]+/g, '-').replace(/\.pdf$/i, '')}.pdf`;
    status.textContent = `Selesai: ${halaman.length} halaman, ${formatUkuran(blob.size)}.`;
    status.dataset.ukuran = String(blob.size);
    unduh(blob, nama);
  } catch (e) {
    status.textContent = e.message;
  } finally {
    tombol.disabled = false;
  }
});

pasangDrop($('drop'), $('file'), tambah);
