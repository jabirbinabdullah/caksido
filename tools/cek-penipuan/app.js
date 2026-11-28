import '../../assets/alat.js';
import { periksa } from './aturan.js';

const $ = (id) => document.getElementById(id);

const RINGKASAN = {
  bahaya: ['Sangat mungkin penipuan', 'Jangan klik tautan, jangan pasang aplikasi, dan jangan beri kode apa pun.'],
  waspada: ['Perlu waspada', 'Ada tanda yang sering dipakai penipu. Cek dulu lewat jalur resmi sebelum bertindak.'],
  aman: ['Belum ditemukan tanda penipuan yang umum', 'Ini bukan jaminan aman. Penipu terus mengganti caranya; bila ragu, cek lewat nomor atau aplikasi resmi.'],
};

function alert(kelas, judul, isi) {
  const div = document.createElement('div');
  div.className = `alert ${kelas}`;
  const s = document.createElement('strong');
  s.textContent = judul;
  div.append(s);
  if (isi) {
    const p = document.createElement('p');
    p.textContent = isi;
    div.append(p);
  }
  return div;
}

function tampilkan() {
  const hasil = periksa($('pesan').value);
  const out = $('hasil');
  out.replaceChildren();
  if (hasil.tingkat === 'kosong') {
    out.append(alert('waspada', 'Tempel pesan atau link dulu.'));
    return;
  }
  const [judul, isi] = RINGKASAN[hasil.tingkat];
  out.append(alert(hasil.tingkat, judul, isi));
  if (hasil.temuan.length) {
    const panel = document.createElement('div');
    panel.className = 'panel';
    const h = document.createElement('h2');
    h.textContent = `Tanda yang ditemukan (${hasil.temuan.length})`;
    const ul = document.createElement('ul');
    ul.className = 'list';
    for (const t of hasil.temuan) {
      const li = document.createElement('li');
      li.append(alert(t.tingkat, t.judul, t.penjelasan));
      ul.append(li);
    }
    panel.append(h, ul);
    out.append(panel);
  }
  out.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

$('periksa').addEventListener('click', tampilkan);

if (navigator.clipboard?.readText) {
  $('tempel').hidden = false;
  $('tempel').addEventListener('click', async () => {
    try {
      $('pesan').value = await navigator.clipboard.readText();
      tampilkan();
    } catch {
      $('pesan').focus();
    }
  });
}
