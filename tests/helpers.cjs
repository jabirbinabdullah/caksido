const { chromium } = require('playwright');
const { mulai } = require('./server.cjs');

async function siapkan() {
  const srv = await mulai();
  const browser = await chromium.launch();
  return { srv, browser, tutup: async () => { await browser.close(); srv.tutup(); } };
}

/** Buat JPEG berisi noise (sulit dikompres) di browser, kembalikan Buffer. */
async function buatJpeg(page, lebar, tinggi, kualitas = 0.95) {
  const b64 = await page.evaluate(async ([w, h, q]) => {
    const c = document.createElement('canvas');
    c.width = w; c.height = h;
    const ctx = c.getContext('2d');
    const data = ctx.createImageData(w, h);
    let s = 12345;
    for (let i = 0; i < data.data.length; i += 4) {
      s = (s * 1103515245 + 12345) & 0x7fffffff;
      const x = (i / 4) % w;
      data.data[i] = (x * 255) / w;
      data.data[i + 1] = s & 255;
      data.data[i + 2] = (s >> 8) & 255;
      data.data[i + 3] = 255;
    }
    ctx.putImageData(data, 0, 0);
    const blob = await new Promise((r) => c.toBlob(r, 'image/jpeg', q));
    const buf = new Uint8Array(await blob.arrayBuffer());
    let bin = '';
    for (const b of buf) bin += String.fromCharCode(b);
    return btoa(bin);
  }, [lebar, tinggi, kualitas]);
  return Buffer.from(b64, 'base64');
}

/** Sisipkan segmen APP1 "Exif" (berisi teks GPS palsu) setelah penanda SOI. */
function sisipkanExif(jpeg) {
  const isi = Buffer.concat([Buffer.from('Exif\0\0'), Buffer.from('GPS -6.2088,106.8456 FAKE-PHONE-MODEL')]);
  const seg = Buffer.alloc(4);
  seg.writeUInt16BE(0xffe1, 0);
  seg.writeUInt16BE(isi.length + 2, 2);
  return Buffer.concat([jpeg.subarray(0, 2), seg, isi, jpeg.subarray(2)]);
}

module.exports = { siapkan, buatJpeg, sisipkanExif };
