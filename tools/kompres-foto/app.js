import { formatUkuran, unduh, namaTanpaEkstensi, muatGambar, keJpeg, pasangDrop } from '../../assets/alat.js';

const $ = (id) => document.getElementById(id);
const hasilSiap = [];

$('target').addEventListener('change', () => { $('field-lain').hidden = $('target').value !== 'lain'; });

function targetByte() {
  const v = $('target').value === 'lain' ? Number($('target-lain').value) : Number($('target').value);
  return Math.max(20, v || 200) * 1024;
}

/**
 * Cari JPEG terbesar yang tidak melebihi target:
 * cari biner pada kualitas; bila kualitas minimum masih terlalu besar, perkecil dimensi.
 */
export async function kompres(sumber, target, sisiMaks) {
  let w = sumber.width;
  let h = sumber.height;
  if (sisiMaks && Math.max(w, h) > sisiMaks) {
    const s = sisiMaks / Math.max(w, h);
    w = Math.round(w * s);
    h = Math.round(h * s);
  }
  for (let putaran = 0; putaran < 12; putaran++) {
    let rendah = 0.3, tinggi = 0.95, terbaik = null;
    const awal = await keJpeg(sumber, w, h, tinggi);
    if (awal.size <= target) return { blob: awal, w, h };
    for (let i = 0; i < 7; i++) {
      const q = (rendah + tinggi) / 2;
      const b = await keJpeg(sumber, w, h, q);
      if (b.size <= target) { terbaik = b; rendah = q; } else { tinggi = q; }
    }
    if (terbaik) return { blob: terbaik, w, h };
    const kecil = await keJpeg(sumber, w, h, 0.3);
    const s = Math.max(0.5, Math.min(0.9, Math.sqrt(target / kecil.size) * 0.95));
    w = Math.max(1, Math.round(w * s));
    h = Math.max(1, Math.round(h * s));
  }
  throw new Error('Tidak bisa mencapai ukuran sekecil itu');
}

function baris(file) {
  const li = document.createElement('li');
  li.className = 'item';
  li.innerHTML = '<img alt=""><div class="info"><div class="nama"></div><div class="meta">Memproses…</div></div>';
  li.querySelector('.nama').textContent = file.name;
  $('hasil').append(li);
  return li;
}

async function proses(files) {
  if (!files.length) return;
  $('hasil-panel').hidden = false;
  const target = targetByte();
  const sisi = Number($('dimensi').value);
  for (const file of files) {
    const li = baris(file);
    const meta = li.querySelector('.meta');
    try {
      const gambar = await muatGambar(file);
      const { blob, w, h } = await kompres(gambar, target, sisi);
      gambar.close?.();
      const nama = `${namaTanpaEkstensi(file.name)}-kecil.jpg`;
      li.querySelector('img').src = URL.createObjectURL(blob);
      meta.innerHTML = '';
      meta.append(`${formatUkuran(file.size)} → `);
      const b = document.createElement('span');
      b.className = 'ok';
      b.textContent = formatUkuran(blob.size);
      meta.append(b, ` · ${w}×${h} px`);
      li.dataset.ukuran = String(blob.size);
      const tombol = document.createElement('button');
      tombol.type = 'button';
      tombol.className = 'btn';
      tombol.textContent = 'Unduh';
      tombol.addEventListener('click', () => unduh(blob, nama));
      li.append(tombol);
      hasilSiap.push({ blob, nama });
      $('unduh-semua').hidden = hasilSiap.length < 2;
    } catch (e) {
      meta.textContent = `Gagal: ${e.message || 'format foto tidak didukung'}`;
      li.dataset.gagal = '1';
    }
  }
}

$('unduh-semua').addEventListener('click', async () => {
  for (const { blob, nama } of hasilSiap) {
    unduh(blob, nama);
    await new Promise((r) => setTimeout(r, 300));
  }
});

pasangDrop($('drop'), $('file'), proses);
