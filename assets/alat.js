import './teks.js';

// Utilitas bersama untuk halaman alat.

export function formatUkuran(byte) {
  if (byte < 1024) return `${byte} B`;
  if (byte < 1024 * 1024) return `${(byte / 1024).toFixed(byte < 10240 ? 1 : 0)} KB`;
  return `${(byte / 1024 / 1024).toFixed(2)} MB`;
}

export function unduh(blob, nama) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = nama;
  document.body.append(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 60_000);
}

export function namaTanpaEkstensi(nama) {
  return nama.replace(/\.[^.]+$/, '') || 'berkas';
}

/** Muat gambar dari File, dengan orientasi EXIF diterapkan. */
export async function muatGambar(file) {
  try {
    return await createImageBitmap(file, { imageOrientation: 'from-image' });
  } catch {
    const url = URL.createObjectURL(file);
    try {
      const img = new Image();
      img.src = url;
      await img.decode();
      return img;
    } finally {
      URL.revokeObjectURL(url);
    }
  }
}

/** Gambar ulang ke JPEG. Hasil canvas tidak membawa EXIF (lokasi, model HP, dll.). */
export function keJpeg(sumber, lebar, tinggi, kualitas) {
  const canvas = document.createElement('canvas');
  canvas.width = lebar;
  canvas.height = tinggi;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#ffffff'; // PNG transparan → latar putih
  ctx.fillRect(0, 0, lebar, tinggi);
  ctx.imageSmoothingQuality = 'high';
  ctx.drawImage(sumber, 0, 0, lebar, tinggi);
  return new Promise((ok, gagal) =>
    canvas.toBlob((b) => (b ? ok(b) : gagal(new Error('Gagal membuat JPEG'))), 'image/jpeg', kualitas));
}

/** Area seret-lepas + pilih file. onFiles menerima array File. */
export function pasangDrop(label, input, onFiles) {
  input.addEventListener('change', () => { onFiles([...input.files]); input.value = ''; });
  for (const ev of ['dragenter', 'dragover']) {
    label.addEventListener(ev, (e) => { e.preventDefault(); label.classList.add('aktif'); });
  }
  for (const ev of ['dragleave', 'drop']) {
    label.addEventListener(ev, () => label.classList.remove('aktif'));
  }
  label.addEventListener('drop', (e) => {
    e.preventDefault();
    onFiles([...e.dataTransfer.files].filter((f) => f.type.startsWith('image/')));
  });
}

if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register(new URL('../sw.js', import.meta.url)).catch(() => {});
}
