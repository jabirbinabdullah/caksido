// Penyusun PDF minimal: setiap halaman berisi satu gambar JPEG (DCTDecode).
// Tanpa pustaka luar, jadi tetap jalan offline.

const MM = 72 / 25.4;
export const KERTAS = {
  A4: [210 * MM, 297 * MM],
  F4: [215 * MM, 330 * MM],
  Letter: [612, 792],
};

/**
 * @param {{jpeg: Uint8Array, w: number, h: number}[]} gambar
 * @param {{kertas?: 'A4'|'F4'|'Letter', orientasi?: 'otomatis'|'potret'|'lanskap', marginMm?: number}} opsi
 * @returns {Uint8Array}
 */
export function buatPdf(gambar, { kertas = 'A4', orientasi = 'otomatis', marginMm = 10 } = {}) {
  const enc = new TextEncoder();
  const potongan = [];
  const offset = [];
  let posisi = 0;
  const tulis = (x) => {
    const b = typeof x === 'string' ? enc.encode(x) : x;
    potongan.push(b);
    posisi += b.length;
  };
  const angka = (n) => (Math.round(n * 100) / 100).toString();

  const jumlah = gambar.length;
  // Nomor objek: 1 katalog, 2 daftar halaman, lalu per gambar: halaman, gambar, isi.
  const noHalaman = (i) => 3 + i * 3;
  const mulaiObj = (no) => { offset[no] = posisi; tulis(`${no} 0 obj\n`); };

  tulis('%PDF-1.4\n%\xE2\xE3\xCF\xD3\n');
  mulaiObj(1);
  tulis('<< /Type /Catalog /Pages 2 0 R >>\nendobj\n');
  mulaiObj(2);
  const kids = gambar.map((_, i) => `${noHalaman(i)} 0 R`).join(' ');
  tulis(`<< /Type /Pages /Kids [${kids}] /Count ${jumlah} >>\nendobj\n`);

  gambar.forEach((g, i) => {
    let [pw, ph] = KERTAS[kertas] || KERTAS.A4;
    const lanskap = orientasi === 'lanskap' || (orientasi === 'otomatis' && g.w > g.h);
    if (lanskap) [pw, ph] = [ph, pw];
    const m = Math.max(0, marginMm) * MM;
    const skala = Math.min((pw - 2 * m) / g.w, (ph - 2 * m) / g.h);
    const dw = g.w * skala;
    const dh = g.h * skala;
    const x = (pw - dw) / 2;
    const y = (ph - dh) / 2;
    const [nPage, nImg, nIsi] = [noHalaman(i), noHalaman(i) + 1, noHalaman(i) + 2];

    mulaiObj(nPage);
    tulis(`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${angka(pw)} ${angka(ph)}] ` +
      `/Resources << /XObject << /Im0 ${nImg} 0 R >> >> /Contents ${nIsi} 0 R >>\nendobj\n`);

    mulaiObj(nImg);
    tulis(`<< /Type /XObject /Subtype /Image /Width ${g.w} /Height ${g.h} /ColorSpace /DeviceRGB ` +
      `/BitsPerComponent 8 /Filter /DCTDecode /Length ${g.jpeg.length} >>\nstream\n`);
    tulis(g.jpeg);
    tulis('\nendstream\nendobj\n');

    const isi = `q ${angka(dw)} 0 0 ${angka(dh)} ${angka(x)} ${angka(y)} cm /Im0 Do Q`;
    mulaiObj(nIsi);
    tulis(`<< /Length ${enc.encode(isi).length} >>\nstream\n${isi}\nendstream\nendobj\n`);
  });

  const totalObj = 3 + jumlah * 3;
  const xref = posisi;
  let tabel = `xref\n0 ${totalObj}\n0000000000 65535 f \n`;
  for (let no = 1; no < totalObj; no++) tabel += `${String(offset[no]).padStart(10, '0')} 00000 n \n`;
  tulis(tabel);
  tulis(`trailer\n<< /Size ${totalObj} /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF\n`);

  const hasil = new Uint8Array(posisi);
  let p = 0;
  for (const b of potongan) { hasil.set(b, p); p += b.length; }
  return hasil;
}
