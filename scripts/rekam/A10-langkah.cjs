/**
 * Langkah rekam A10 (dijalankan reel.cjs). `sNN…` = di kamera, `siap…` = di luar kamera. k = nomor kalimat, w = kata.
 * Klik bertanda (*) mengubah data toko contoh dan hanya bisa direkam sekali untuk satu set data contoh.
 */
const LINA = '18f3ee30-2b9e-4b92-a8f3-6015c631d820', TARI = '68a54f19-1b13-408f-8b7e-b00963262ce7', WATI = '401dd290-866e-499c-ae95-ef74c6f2287e', PUTRI = '00462420-0d94-49d6-9c46-3cf734543432';
const TAG_LINA = '9f00fdd5-aad2-431e-8fe3-51c15631ca8d', TAG_WATI = '1687bd6b-b18b-45e1-9f83-d05dff1d4882';
const TAG_TARI = '7e6deb10-ae97-4038-a295-2408217be500';
const SALDO = '/admin/saldo', LEMBAR = { css: '[role=dialog]', n: -1 };
const tab = (t) => ({ css: 'main button', t: new RegExp(`^${t}( ?\\d+\u200b?)?$`) });
const K = (n, i = 0) => ({ t: n, naik: 'kartu', n: i });
const cek = (n, i) => ({ css: 'button', t: 'Cek & Setujui', dalam: K(n, i) });
const perluDicek = async (R) => { await R.buka(SALDO); await R.ketuk(tab('Perlu Dicek')); await R.el({ css: 'main button', t: 'Cek & Setujui' }, 20000); await R.tenang(); };
/** Buka rincian saldo satu pelanggan contoh lewat kolom cari, di luar kamera. */
const panel = async (R, n) => { await R.buka(SALDO); await R.ketuk(tab('Saldo Pelanggan')); await R.el('Hana', 20000); await (await R.el({ css: 'input[aria-label="Cari pelanggan"]' })).fill(n); await R.jeda(1200); await R.ketuk({ t: n, naik: 'tombol' }); await R.el('Bagikan ke WhatsApp', 15000); await R.jeda(1800); await R.tenang(); };
const TOAST = { t: /^Top-up .*\.$/, css: 'body *', n: -1 };
/** Tunggu lembar tertutup sesudah tombol akhir, lalu pesan hasilnya tampil. */
const tutup = (R, re) => async () => { for (let i = 0; i < 100 && (await R.page.evaluate((s) => new RegExp(s).test(document.body.innerText), re)); i++) await R.jeda(200); await R.jeda(700); };
const bukaCek = (R) => async () => { await R.el('Nominal disetujui', 15000); await R.jeda(2500); };
const fs = require('fs'), path = require('path'), ASET = (n) => path.join(__dirname, 'aset', n), url = (n) => `data:image/${/png$/.test(n) ? 'png' : 'jpeg'};base64,${fs.readFileSync(ASET(n)).toString('base64')}`;
/** Pemilih foto HP dan chat WhatsApp tidak bisa dipotret, jadi dibuat tiruannya di atas halaman. */
const lapis = (R, html) => R.page.evaluate((h) => { document.getElementById('lapis')?.remove(); if (!h) return; const d = document.createElement('div'); d.id = 'lapis'; d.style.cssText = 'position:fixed;inset:0;z-index:2147483647;font-family:Inter,Roboto,sans-serif'; d.innerHTML = h; document.body.appendChild(d); }, html);
const FOTO_LAIN = ['tunik-mocca', 'tunik-olive', 'tunik-black', 'tunik-detail', 'tunik-tiga-warna'];
const galeri = (R, n) => lapis(R, `<div style="position:absolute;inset:0;background:rgba(0,0,0,.5)"></div><div style="position:absolute;left:0;right:0;bottom:0;height:560px;background:#fff;border-radius:22px 22px 0 0;padding:20px 14px;box-sizing:border-box">
  <b style="display:block;font-size:18px;color:#222126;padding:4px 4px 16px">Pilih foto</b><div style="display:grid;grid-template-columns:repeat(3,1fr);gap:6px">${[n, ...FOTO_LAIN.map((x) => `A04/${x}.jpg`)].map((x) => `<i data-n="${path.basename(x)}" style="display:block;aspect-ratio:1;border-radius:8px;background:url(${url(x)}) center/cover"></i>`).join('')}</div></div>`);
const bukaBerkas = async (R, d, n, o) => { const p = R.page.waitForEvent('filechooser', { timeout: 15000 }); await R.klik(d, { ...o, muat: async () => { R.pemilih = await p; await galeri(R, n); await R.jeda(300); } }); };
const pilihBerkas = async (R, n, o) => R.klik({ css: `#lapis i[data-n="${path.basename(n)}"]` }, { ...o, muat: async () => { await R.pemilih.setFiles({ name: 'bukti-transfer.png', mimeType: 'image/png', buffer: fs.readFileSync(ASET(n)) }); await R.el({ t: 'bukti-transfer.png' }, 15000); await lapis(R, ''); await R.jeda(900); } });
const chat = (nama, jam, teks, gambar) => `<div style="position:absolute;inset:0;background:#EFEAE2"><div style="background:#1F6F5C;color:#fff;padding:26px 18px 14px;display:flex;align-items:center;gap:12px"><span style="width:38px;height:38px;border-radius:50%;background:#fff3;display:grid;place-items:center;font-weight:700">${nama[0]}</span><b style="font-size:17px">${nama}</b></div>
  <div style="margin:150px 70px 0 14px;background:#fff;border-radius:4px 14px 14px 14px;padding:8px;box-shadow:0 1px 2px #0003"><div style="height:210px;border-radius:9px;background:url(${url(gambar)}) top/cover"></div><p style="margin:9px 6px 2px;font-size:16px;line-height:1.4;color:#222126">${teks}</p><p style="margin:0 6px 2px;text-align:right;font-size:12px;color:#22212699">${jam}</p></div></div>`;
module.exports = {
  // 1. Kenalan: daftar saldo, menu Saldo, dua kotak, saringan, tiga tab (k1–k12).
  s01a: async (R) => {
    await R.buka(SALDO); await R.ketuk(tab('Saldo Pelanggan')); await R.el('Hana', 20000); await R.segmen('01');
    await R.gulir(320, 0, { k: 1, w: 1.9, ms: 1900 }); await R.gulir(0, 0, { k: 2, w: 0.9, ms: 1900 });
    await R.sorot([K('Hana'), K('Citra')], { k: 3, w: 'disimpan', w2: -0.05, nama: 'saldo tiap pelanggan', tepi: 3 });
  },
  s01b: async (R) => {
    const { nav } = R; await R.segmen('01', true); R.potong(5);
    await R.buka('/admin/account'); await R.diam({ k: 4, w: 0.7, label: 'Akun' });
    await R.klik(nav('Saldo'), { k: 5, w: 'Saldo', nama: 'Saldo', muat: 'Hana' });
    await R.sorot({ t: 'Saldo pelanggan', naik: 1 }, { k: 6, w: 'kiri', w2: -0.05, nama: 'Saldo pelanggan', tepi: 3 });
    await R.sorot({ t: /^Rp 3\.\d{3}\.\d{3}$/ }, { k: 7, w: 'uang', w2: -0.05, nama: 'total uang titipan', tepi: 5 });
    await R.sorot({ t: 'Top-up perlu dicek', naik: 1 }, { k: 8, w: 'kanan', w2: -0.05, nama: 'Top-up perlu dicek', tepi: 3 });
    await R.sorot({ t: /^\d+\u200b? pengajuan$/ }, { k: 9, w: 'kuning', w2: -0.05, nama: 'jumlah pengajuan', tepi: 5 });
    await R.klik({ css: 'main button', t: 'Pelanggan Saya' }, { k: 10, w: 'Saya', nama: 'Pelanggan Saya', muat: () => R.jeda(900) });
    await R.klik({ css: 'main button', t: 'Semua Pelanggan' }, { k: 11, w: 'Pelanggan', nama: 'Semua Pelanggan', muat: () => R.jeda(900) });
    await R.sorot([tab('Perlu Dicek'), tab('Riwayat Top-up')], { k: 12, w: 'tiga', w2: 'mulai', nama: 'tiga tab', tepi: 4 });
    await R.klik(tab('Perlu Dicek'), { k: 12, w: 'Perlu', nama: 'Perlu Dicek', muat: 'Lina' });
  },
  // 2. Perlu Dicek: isi kartu Lina, foto bukti, Tanpa bukti (k13–k20).
  s02a: async (R) => {
    const dalam = K('Lina'); await perluDicek(R); await R.segmen('02');
    await R.sorot(K('Lina'), { k: 13, w: 'top-up', w2: -0.05, nama: 'pengajuan Lina', tepi: 2 });
    await R.sorot([{ t: 'Lina' }, { t: 'Rp 500.000', dalam }], { k: 14, w: 'Lina', w2: 'ribu', nama: 'Lina Rp 500.000', tepi: 5 });
    await R.sorot({ t: /^BCA 1234567890/, dalam }, { k: 14, w: 'transfer', w2: -0.05, nama: 'transfer BCA', tepi: 5 });
    await R.sorot([{ t: 'Lina' }, { t: 'Rp 500.000', dalam }], { k: 15, w: 'nama', w2: 'nominal', nama: 'nama dan nominal', tepi: 5 });
    await R.sorot({ t: /^BCA 1234567890/, dalam }, { k: 15, w: 'rekening', w2: 'tujuan', nama: 'rekening tujuan', tepi: 5 });
    await R.sorot({ t: /lalu$|^Baru saja$/, dalam }, { k: 15, w: 'waktu', w2: -0.02, nama: 'waktu kirim', tepi: 5 });
    await R.sorot({ t: /kode unik \+1$/, dalam }, { k: 16, w: 'tulisan', w2: 7.8, nama: 'kode unik', tepi: 5 });
    await R.sorot({ t: 'Rp 500.000', dalam }, { k: 18, w: 'masuk', w2: -0.05, nama: 'Rp 500.000', tepi: 5 });
    const foto = { css: 'button', dalam }; await R.sorot(foto, { k: 19, w: 'Foto', w2: 'bukti', nama: 'bukti transfer', tepi: 3 });
    await R.klik(foto, { k: 19, w: 'Klik', nama: 'bukti transfer', muat: async () => { await R.jeda(2500); } });
  },
  s02b: async (R) => {
    await R.segmen('02', true); R.potong(12); const dalam = K('Tari');
    await R.klik({ css: '.fixed button', t: 'Tutup', n: -1 }, { k: 20, w: 'Kalau', nama: 'Tutup', muat: () => R.jeda(500) });
    await R.sorot({ t: /^Tanpa bukti$/, dalam }, { k: 20, w: 'Tanpa', w2: 'biasanya', nama: 'Tanpa bukti', tepi: 8 });
    await R.sorot({ t: 'Tunai', dalam }, { k: 20, w: 'bayar', w2: -0.02, nama: 'Tunai', tepi: 5 });
  },
  // 3. Cek & Setujui Lina (k21–k29).
  s03a: async (R) => {
    await perluDicek(R); await R.segmen('03');
    await R.klik(cek('Lina'), { k: 21, w: 'Setujui', nama: 'Cek & Setujui', muat: async () => { await R.el('Nominal disetujui', 15000); await R.jeda(2500); } });
  },
  s03b: async (R) => {
    await R.segmen('03', true); R.potong(3); const d = LEMBAR, baris = (t) => ({ t, naik: 1, dalam: d });
    await R.sorot({ css: 'button[aria-label="Perbesar bukti transfer"]', dalam: d }, { k: 22, w: 'bukti', w2: -0.05, nama: 'bukti transfer', tepi: 2 });
    await R.sorot(baris('Diajukan'), { k: 23, w: 'nominal', w2: 'nominal', nama: 'Diajukan', tepi: 3 });
    await R.sorot(baris('Ke rekening'), { k: 23, w: 'rekening', w2: 'rekening', nama: 'Ke rekening', tepi: 3 });
    await R.sorot(baris('Waktu'), { k: 23, w: 'waktunya', w2: -0.02, nama: 'Waktu', tepi: 3 });
    await R.sorot({ t: 'Nominal disetujui', naik: 1, dalam: d }, { k: 24, w: 'Nominal', w2: -0.05, nama: 'Nominal disetujui', tepi: 5 });
    await R.sorot({ css: 'textarea', dalam: d }, { k: 25, w: 'Catatan', w2: -0.05, nama: 'Catatan untuk pelanggan', tepi: 4 });
    await R.sorot({ css: 'button', t: /^Setujui Rp/, dalam: d }, { k: 26, w: 'Setujui', w2: 5.8, nama: 'Setujui', tepi: 3 });
  },
  s03c: async (R) => { // (*)
    await R.segmen('03', true); R.potong(10);
    await R.klik({ css: 'button', t: /^Setujui Rp/, dalam: LEMBAR }, { k: 27, w: 'unik', nama: 'Setujui', muat: async () => { for (let i = 0; i < 80 && (await R.page.evaluate(() => /Cek Top-up/.test(document.body.innerText))); i++) await R.jeda(200); await R.jeda(700); } });
  },
  tambal03: async (R) => { await perluDicek(R); await R.foto('tambal03'); },
  // 4. Tari: 300 ribu tunai, disetujui 250 ribu (k30–k36).
  s04a: async (R) => {
    const { page } = R, d = LEMBAR; await perluDicek(R); await R.segmen('04');
    await R.sorot(K('Tari'), { k: 30, w: 'Tari', w2: 'mengajukan', nama: 'pengajuan Tari', tepi: 2 });
    await R.sorot({ t: 'Rp 300.000', dalam: K('Tari') }, { k: 30, w: '300', w2: 'ribu', nama: 'Rp 300.000', tepi: 5 });
    await R.sorot({ t: 'Tunai', dalam: K('Tari') }, { k: 30, w: 'tunai', w2: -0.02, nama: 'Tunai', tepi: 5 });
    await R.sorot({ t: 'Rp 300.000', dalam: K('Tari') }, { k: 31, w: 'uang', w2: -0.05, nama: 'Rp 300.000', tepi: 5 });
    await R.klik(cek('Tari'), { k: 32, w: 'Setujui', nama: 'Cek & Setujui', muat: bukaCek(R) });
    const isian = { css: 'input[inputmode=numeric], input[type=text]', dalam: d }; console.log(await (await R.el(isian)).evaluate((e) => e.outerHTML.slice(0, 200)));
    await R.klik(isian, { k: 33, w: 'Nominal', nama: 'Nominal disetujui', muat: async () => { await page.keyboard.press('Control+a'); await R.jeda(200); await page.evaluate(() => getSelection().removeAllRanges()); await page.keyboard.press('End'); for (let i = 0; i < 8; i++) await page.keyboard.press('Backspace'); await R.jeda(200); } });
    await R.ketik('250000', { k: 33, w: '250', per: 0.11 }); await page.evaluate(() => document.activeElement.blur());
  },
  s04b: async (R) => {
    await R.segmen('04', true); R.potong(9); const d = LEMBAR, ket = { t: /^Berbeda dari pengajuan/, dalam: d };
    await R.sorot(ket, { k: 34, w: 'Muncul', w2: -0.05, nama: 'Berbeda dari pengajuan', tepi: 4 });
    await R.sorot({ css: 'input[inputmode=numeric]', dalam: d }, { k: 35, w: 'nominal', w2: 'aslinya', nama: 'Nominal disetujui', tepi: 3 });
    await R.sorot(ket, { k: 35, w: 'tersimpan', w2: -0.02, nama: 'nominal asli dicatat', tepi: 4 });
    await R.klik({ css: 'button', t: 'Setujui Rp 250.000', dalam: d }, { k: 36, w: 'Setujui', nama: 'Setujui', muat: tutup(R, 'Cek Top-up') }); // (*)
    await R.sorot(TOAST, { k: 36, w: 'masuk', w2: -0.02, nama: 'top-up disetujui', tepi: 2 });
  },
  // 5. Wati: dua pengajuan kembar, satu disetujui, satu ditolak; lalu tanda Pendaftaran Mitra (k37–k49).
  s05a: async (R) => {
    await perluDicek(R); await R.segmen('05'); const kuning = (i) => ({ t: /^Ada pengajuan kembar/, dalam: K('Wati', i) });
    await R.gulir(K('Wati', 1), 560, { k: 37, w: 0.35, ms: 700 });
    await R.sorot([K('Wati'), K('Wati', 1)], { k: 37, w: 'dua', w2: -0.05, nama: 'dua pengajuan Wati', tepi: 2 });
    await R.sorot(kuning(0), { k: 38, w: 'tanda', w2: -0.05, nama: 'tanda pengajuan kembar', tepi: 2 });
    await R.sorot({ t: /kode unik \+5$/, dalam: K('Wati') }, { k: 39, w: 'Wati', w2: 'kali', nama: 'transfer pertama', tepi: 5 });
    await R.sorot({ t: /kode unik \+6$/, dalam: K('Wati', 1) }, { k: 39, w: 'memang', w2: -0.02, nama: 'transfer kedua', tepi: 5 });
    await R.sorot({ t: /kode unik \+5$/, dalam: K('Wati') }, { k: 40, w: 'mutasi', w2: 'uang', nama: 'jumlah transfer', tepi: 5 });
    await R.klik(cek('Wati'), { k: 40, w: 'satu', nama: 'Cek & Setujui', muat: bukaCek(R) });
  },
  s05b: async (R) => { // (*)
    await R.segmen('05', true); R.potong(9);
    await R.klik({ css: 'button', t: 'Setujui Rp 200.005', dalam: LEMBAR }, { k: 41, w: 'pengajuan', nama: 'Setujui', muat: tutup(R, 'Cek Top-up') });
    await R.klik({ css: 'button', t: 'Tolak', dalam: K('Wati') }, { k: 41, w: 'Tolak', nama: 'Tolak', muat: async () => { await R.el(/^Alasan penolakan/, 9000); await R.jeda(1500); } });
  },
  tambal05: async (R) => { await R.foto('tambal05'); },
  s05c: async (R) => {
    await R.segmen('05', true); R.potong(11); const d = LEMBAR, chip = (t) => ({ css: 'button', t, dalam: d });
    await R.sorot({ t: /^Alasan penolakan/, dalam: d }, { k: 42, w: 'Alasannya', w2: 'diisi', nama: 'Alasan penolakan', tepi: 5 });
    await R.klik(chip('Dana belum masuk'), { k: 42, w: 'masuk', nama: 'Dana belum masuk' });
    await R.sorot({ css: 'textarea', dalam: d }, { k: 43, w: 'tulis', w2: -0.05, nama: 'tulis alasan sendiri', tepi: 4 });
  },
  s05d: async (R) => { // (*)
    await R.segmen('05', true); R.potong(14);
    await R.klik({ css: 'button', t: 'Tolak Top-up', dalam: LEMBAR }, { k: 44, w: 'Top-up', nama: 'Tolak Top-up', muat: async () => { await tutup(R, 'Alasan penolakan')(); await R.jeda(1500); } });
    await R.teks(200, 'main'); await R.sorot({ t: /^Top-up Wati .*\.$/ }, { k: 45, w: 'otomatis', w2: -0.05, nama: 'top-up ditolak', tepi: 4 }).catch((e) => console.log(e.message));
  },
  s05e: async (R) => {
    await R.segmen('05', true); R.potong(16); await R.jeda(4000); const d = K('Nabila'), ungu = { t: /^Pendaftaran Mitra Reseller, syarat/, dalam: d };
    await R.diam({ k: 46, w: 0.1, label: 'pesan hilang', tempat: true });
    await R.sorot(ungu, { k: 46, w: 'tanda', w2: -0.05, nama: 'Pendaftaran Mitra', tepi: 2 });
    await R.sorot({ t: 'Nabila', dalam: d }, { k: 47, w: 'pelanggan', w2: -0.05, nama: 'pelanggan yang mendaftar', tepi: 5 });
    await R.sorot({ css: 'button', t: 'Cek & Setujui', dalam: d }, { k: 48, w: 'disetujui', w2: -0.05, nama: 'Cek & Setujui', tepi: 3 });
    await R.sorot({ css: 'button', t: 'Tolak', dalam: d }, { k: 49, w: 'ditolak', w2: 'ditolak#2', nama: 'Tolak', tepi: 3 });
    await R.sorot(ungu, { k: 49, w: 'cek', w2: -0.02, nama: 'syarat pendaftaran', tepi: 2 });
  },
  // 6. Putri titip 300 ribu lewat WhatsApp, dicatat admin lewat Top-up Saldo (k50–k61).
  s06a: async (R) => {
    const { page } = R, d = LEMBAR; await R.buka(SALDO); await R.ketuk(tab('Saldo Pelanggan')); await R.el('Hana', 20000); await R.segmen('06');
    await R.sorot(tab('Perlu Dicek'), { k: 50, w: 'mengajukan', w2: -0.05, nama: 'Perlu Dicek', tepi: 2 });
    await lapis(R, chat('Putri', '17.42', 'Kak, aku titip saldo dulu ya, 300 ribu. Ini bukti transfernya.', 'A10/bukti-putri.png')); await R.diam({ k: 51, w: 'Putri', label: 'chat Putri' });
    await R.sorot({ css: '#lapis > div > div:nth-child(2)' }, { k: 51, w: 'kirim', w2: -0.05, nama: 'bukti dari Putri', tepi: 3 });
    await lapis(R, ''); await R.diam({ k: 52, w: 0.3, label: 'Saldo' });
    await R.klik({ css: 'main button', t: 'Top-up Saldo' }, { k: 52, w: 'Saldo', nama: 'Top-up Saldo', muat: async () => { await R.el({ css: 'input[aria-label="Cari pelanggan"]', dalam: d }); await R.jeda(700); } });
    const cari = { css: 'input[aria-label="Cari pelanggan"]', dalam: d };
    await R.klik({ ...cari, naik: 1 }, { k: 53, w: 'nama', nama: 'Cari pelanggan' }); await R.ketik('Putri', { k: 53, w: 'nomor', per: 0.12 });
    const hasil = { css: 'li button', t: /^P ?Putri/, dalam: d }; await R.el(hasil, 15000); await R.jeda(600); await R.diam({ k: 53, w: 'Putri', label: 'hasil cari', tempat: true });
    await R.klik(hasil, { k: 53, w: 'orangnya', nama: 'Putri', muat: async () => { await R.el({ t: /^Saldo sekarang/ }, 15000); await R.jeda(500); } });
    const nominal = { css: '#saldo-nominal' };
    await R.klik(nominal, { k: 54, w: 'nominalnya', nama: 'Nominal' }); await R.ketik('300000', { k: 54, w: '300', per: 0.09 }); await page.evaluate(() => document.activeElement.blur());
  },
  s06b: async (R) => {
    const d = LEMBAR, dana = (t) => ({ css: 'button[aria-pressed]', t: new RegExp(`^${t}`), dalam: d }); await R.segmen('06', true); R.potong(13);
    await R.sorot({ t: /^Uang masuk ke/, dalam: d }, { k: 55, w: 'Uang', w2: 'pilih', nama: 'Uang masuk ke', tepi: 5 });
    await R.klik(dana('BCA'), { k: 55, w: 'menerima', nama: 'BCA' });
    await bukaBerkas(R, { css: 'button', t: /^Pilih foto atau PDF/, dalam: d }, 'A10/bukti-putri.png', { k: 56, w: 'Pilih', nama: 'Pilih foto atau PDF' });
    await pilihBerkas(R, 'A10/bukti-putri.png', { k: 56, w: 'PDF', nama: 'foto bukti' });
    await R.sorot(dana('Tunai'), { k: 57, w: 'pilih', w2: 'Tunai', nama: 'Tunai', tepi: 3 });
    await R.sorot({ t: /^Bukti transfer/, dalam: d }, { k: 57, w: 'Buktinya', w2: -0.05, nama: 'Bukti transfer', tepi: 5 });
    const baris = { t: 'Saldo Putri', naik: 1, dalam: d };
    await R.sorot(baris, { k: 58, w: 'lihat', w2: -0.05, nama: 'Saldo Putri', tepi: 4 });
    await R.sorot(baris, { k: 59, w: 'Saldo', w2: 'ribu', nama: 'Rp 0 jadi Rp 300.000', tepi: 4 });
    await R.klik({ css: 'button', t: 'Top-up Rp 300.000', dalam: d }, { k: 60, w: 'Top-up', nama: 'Top-up', muat: async () => { await R.el({ css: '[role=alertdialog]' }); await R.jeda(400); } });
  },
  s06c: async (R) => { // (*)
    await R.segmen('06', true); R.potong(22);
    await R.klik({ css: 'button', t: 'Ya, Top-up', dalam: { css: '[role=alertdialog]' } }, { k: 60, w: 'Top-up#2', nama: 'Ya, Top-up', muat: async () => { await tutup(R, 'Uang masuk ke')(); await R.jeda(900); } });
  },
  s06d: async (R) => {
    await R.segmen('06', true); R.potong(23);
    await R.sorot({ t: /^Rp 300\.000$/ }, { k: 61, w: 'Saldo', w2: 'masuk', nama: 'Saldo saat ini', tepi: 5 });
    await R.sorot(tab('Perlu Dicek'), { k: 61, w: 'tab', w2: -0.02, nama: 'Perlu Dicek', tepi: 2 });
  },
  // 7. Tab Saldo Pelanggan: daftar, cari, rincian Lina (k62–k69).
  s07: async (R) => {
    const { page } = R, cari = { css: 'input[aria-label="Cari pelanggan"]' }; await perluDicek(R); await R.segmen('07');
    await R.klik(tab('Saldo Pelanggan'), { k: 62, w: 'Pelanggan', nama: 'Saldo Pelanggan', muat: 'Hana' });
    await R.sorot([K('Hana'), K('Citra')], { k: 63, w: 'punya', w2: 'sini', nama: 'pelanggan bersaldo', tepi: 3 });
    await R.klik({ ...cari, naik: 1 }, { k: 64, w: 'mengetik', nama: 'Cari pelanggan' }); await R.ketik('Lina', { k: 64, w: 'nama', per: 0.12 });
    const hasil = { t: 'Lina', naik: 'tombol' }; await R.el(hasil, 15000); await R.jeda(900); await page.evaluate(() => document.activeElement.blur()); await R.diam({ k: 64, w: 'nomor', label: 'hasil cari', tempat: true });
    await R.sorot({ ...cari, naik: 1 }, { k: 65, w: 'kosong', w2: -0.05, nama: 'kolom cari', tepi: 3 });
    await R.klik(hasil, { k: 66, w: 'Lina', nama: 'Lina', muat: async () => { await R.el('Bagikan ke WhatsApp', 15000); await R.jeda(1500); } });
    for (const [t, w, w2] of [['Tagihan', 'Tagihan', 'Keep'], ['Keep', 'Keep', 'Data'], ['Data', 'Data', -0.02]]) await R.sorot({ css: 'main a, main button', t }, { k: 67, w, w2, nama: t, tepi: 2 });
    await R.sorot({ t: 'Rp 350.000' }, { k: 68, w: 'Kotak', w2: -0.05, nama: 'Saldo saat ini', tepi: 6 });
    await R.sorot({ css: 'main button', t: 'Top-up Saldo', n: -1 }, { k: 69, w: 'klik', w2: -0.05, nama: 'Top-up Saldo', tepi: 3 });
  },
  // 8. Riwayat Saldo Lina, lalu contoh Pengembalian Dana di saldo Wati (k70–k77).
  s08a: async (R) => {
    await panel(R, 'Lina'); await R.segmen('08'); const bayar = { t: 'Bayar Tagihan', css: 'main *' };
    await R.gulir({ t: /^Riwayat Saldo$/i }, 330, { k: 70, w: 0.6, ms: 800 });
    await R.sorot({ ...bayar, naik: 'tombol' }, { k: 70, w: 'membayar', w2: -0.05, nama: 'Bayar Tagihan', tepi: 3 });
    await R.sorot({ t: 'Rp 350.000' }, { k: 71, w: 'sisanya', w2: 'ribu', nama: 'sisa saldo', tepi: 6 });
    await R.sorot({ t: /^Riwayat Saldo$/i }, { k: 71, w: 'Catatannya', w2: -0.05, nama: 'Riwayat Saldo', tepi: 6 });
    await R.sorot({ t: /^\+ ?Rp 500\.000$/ }, { k: 72, w: 'hijau', w2: 'masuk', nama: 'uang masuk', tepi: 6 });
    await R.sorot({ t: /^[−-] ?Rp 150\.000$/ }, { k: 72, w: 'merah', w2: -0.05, nama: 'uang keluar', tepi: 6 });
    await R.sorot(bayar, { k: 73, w: 'Bayar', w2: 'melunasi', nama: 'Bayar Tagihan', tepi: 6 });
    await R.klik({ ...bayar, naik: 'tombol' }, { k: 74, w: 'barisnya', nama: 'baris Bayar Tagihan', muat: async () => { await R.el(/^Tagihan Barang #30714$/, 20000).catch((e) => console.log(e.message)); await R.jeda(2500); } });
  },
  s08b: async (R) => {
    await R.segmen('08', true); R.potong(10); await panel(R, 'Wati'); await R.page.evaluate(() => 0); await R.gulir({ t: /^Riwayat Saldo$/i }, 330, { ms: 60 }); R.potong(10);
    await R.diam({ k: 75, w: 0, label: 'saldo Wati' });
    await R.sorot({ css: 'main *', t: 'Pengembalian Dana', naik: 'tombol' }, { k: 75, w: 'Pengembalian', w2: -0.05, nama: 'Pengembalian Dana', tepi: 3 });
    await R.sorot({ t: 'Refund pembatalan item' }, { k: 76, w: 'barang', w2: -0.05, nama: 'barang dibatalkan', tepi: 6 });
    for (const t of ['Masuk', 'Keluar']) await R.klik({ css: 'main button', t }, { k: 77, w: t, nama: t, muat: () => R.jeda(500) });
  },
  // 9. Bagikan sisa saldo Lina lewat WhatsApp (k78–k81). Chat-nya tiruan, isinya sama dengan tautan aslinya.
  s09: async (R) => {
    const { page } = R; await panel(R, 'Lina'); const href = await page.evaluate(() => { const a = [...document.querySelectorAll('main a')].find((x) => /Bagikan ke WhatsApp/.test(x.textContent)); a.addEventListener('click', (e) => e.preventDefault()); a.removeAttribute('target'); return a.href; });
    const pesan = new URL(href).searchParams.get('text').replace(/\*(.+?)\*/g, '<b>$1</b>').split('\n');
    await R.segmen('09'); const wa = (isi, bawah) => `<div style="position:absolute;inset:0;background:#EFEAE2"><div style="background:#1F6F5C;color:#fff;padding:26px 18px 14px;display:flex;align-items:center;gap:12px"><span style="width:38px;height:38px;border-radius:50%;background:#fff3;display:grid;place-items:center;font-weight:700">L</span><b style="font-size:17px">Lina</b></div>
      <div style="margin:150px 90px 0 14px;background:#fff;border-radius:4px 14px 14px 14px;padding:10px 12px;font-size:16px;line-height:1.4;color:#222126;width:fit-content">Kak, sisa saldoku berapa ya?<p style="margin:2px 0 0;text-align:right;font-size:12px;color:#22212699">18.20</p></div>${isi}${bawah}</div>`;
    await lapis(R, wa('', '')); await R.diam({ k: 78, w: 'sering', label: 'chat Lina' }); await lapis(R, ''); await R.diam({ k: 79, w: 0, label: 'saldo Lina' });
    const isi = `<div id="draf" style="margin:14px 12px 0 40px;background:#fff;border-radius:18px;padding:14px 16px;font-size:16px;line-height:1.45;color:#222126;box-shadow:0 1px 3px #0003">${pesan.map((b) => `<div data-b>${b || '&nbsp;'}</div>`).join('')}</div>`;
    const kirim = '<div id="kirim" style="margin:12px 12px 0 auto;width:54px;height:54px;border-radius:50%;background:#1FA855;display:grid;place-items:center"><svg width="26" height="26" viewBox="0 0 24 24" fill="#fff"><path d="M2 21 23 12 2 3v7l15 2-15 2z"/></svg></div>';
    await R.klik({ css: 'main a', t: 'Bagikan ke WhatsApp' }, { k: 79, w: 'WhatsApp', nama: 'Bagikan ke WhatsApp', muat: async () => { await lapis(R, wa(isi, kirim)); await R.jeda(500); } });
    await R.sorot({ css: '#draf' }, { k: 80, w: 'Pesannya', w2: 'jadi', nama: 'pesan siap kirim', tepi: 2 });
    await R.sorot({ css: '#draf [data-b]', t: /^saldo kamu/ }, { k: 80, w: 'sisa', w2: 'dan', nama: 'sisa saldo', tepi: 4 });
    await R.sorot([{ css: '#draf [data-b]', t: /^Transaksi terakhir/ }, { css: '#draf [data-b]', n: -1 }], { k: 80, w: 'lima', w2: -0.02, nama: 'transaksi terakhir', tepi: 4 });
    await R.sorot({ css: '#kirim' }, { k: 81, w: 'Tinggal', w2: 'kirim', nama: 'kirim', tepi: 4 });
    await R.sorot({ css: '#draf' }, { k: 81, w: 'Catatan', w2: -0.05, nama: 'isi pesan', tepi: 2 });
  },
  // 10. Saldo dipakai membayar tagihan: sendiri oleh pelanggan, atau dibantu admin (k82–k87). Tidak ada yang disimpan.
  s10: async (R) => {
    await R.page.context().addCookies(JSON.parse(fs.readFileSync(process.env.SESI_TARI, 'utf8')).cookies.filter((c) => !/admin|platform/.test(c.name)));
    await R.buka(`/orders/pay?inv=${TAG_TARI}`); await R.el(/^Gunakan saldo/, 20000); await R.segmen('10'); const d = { css: '.fixed.inset-0', n: -1 };
    await R.sorot({ t: /^Sisa tagihan ini$/, naik: 1 }, { k: 82, w: 'dipakai', w2: -0.05, nama: 'tagihan pelanggan', tepi: 3 });
    await R.sorot({ css: 'button', t: /^Gunakan saldo/ }, { k: 83, w: 'memakainya', w2: -0.05, nama: 'Gunakan saldo', tepi: 3 });
    await R.buka(`/admin/invoices/reseller/${TARI}`); await R.el({ t: /^Lihat detail & aksi/ }, 20000); await R.diam({ k: 84, w: 0, label: 'tagihan Tari' });
    await R.klik({ t: /^Lihat detail & aksi/, naik: 'tombol' }, { k: 84, w: 'tagihannya', nama: 'Lihat detail & aksi', muat: async () => { await R.el({ css: 'button', t: 'Catat Pembayaran', n: -1 }, 20000); await R.jeda(1500); } });
    await R.klik({ css: 'button', t: 'Catat Pembayaran', n: -1 }, { k: 84, w: 'Pembayaran', nama: 'Catat Pembayaran', muat: async () => { await R.el({ css: 'button', t: 'Potong Saldo' }); await R.jeda(900); } });
    await R.sorot({ t: /^Metode$/i, dalam: d }, { k: 85, w: 'bagian', w2: 'pilih', nama: 'Metode', tepi: 6 });
    await R.klik({ css: 'button', t: 'Potong Saldo' }, { k: 85, w: 'Saldo', nama: 'Potong Saldo', muat: () => R.jeda(900) });
    await R.sorot({ css: 'button', t: 'Potong Saldo' }, { k: 86, w: 'harus', w2: -0.05, nama: 'Potong Saldo', tepi: 3 });
    await R.sorot({ t: /^Setelah dicatat$/i, naik: 1 }, { k: 87, w: 'mencatat', w2: 'ada', nama: 'Setelah dicatat', tepi: 2 });
  },
  // 11. Lina minta 100 ribu dikembalikan: Penyesuaian › Kurangi Saldo › Tarik saldo ke rekening (k88–k96).
  s11a: async (R) => {
    const { page } = R, d = LEMBAR, nominal = { css: '#saldo-nominal' }; await panel(R, 'Lina'); await R.segmen('11');
    await R.sorot({ t: 'Rp 350.000' }, { k: 88, w: 'saldonya', w2: -0.05, nama: 'saldo Lina', tepi: 6 });
    await R.klik({ css: 'main button', t: 'Penyesuaian', n: -1 }, { k: 89, w: 'Penyesuaian', nama: 'Penyesuaian', muat: async () => { await R.el(nominal); await R.jeda(700); } });
    await R.klik({ css: 'button', t: /Kurangi Saldo/, dalam: d }, { k: 90, w: 'Saldo', nama: 'Kurangi Saldo', muat: () => R.jeda(400) });
    await R.klik(nominal, { k: 90, w: 'isi', nama: 'Nominal' }); await R.ketik('100000', { k: 90, w: '100', per: 0.08 }); await page.evaluate(() => document.activeElement.blur());
    await R.sorot({ t: /^Alasan \(wajib\)$/, dalam: d }, { k: 91, w: 'Alasannya', w2: 'wajib', nama: 'Alasan', tepi: 5 });
    await R.klik({ css: 'button', t: 'Tarik saldo ke rekening', dalam: d }, { k: 91, w: 'saldo', nama: 'Tarik saldo ke rekening', muat: () => R.jeda(400) });
    await R.gulir({ t: /^Uang keluar dari/, dalam: d }, 390, { k: 91, w: 'rekening', ms: 700 });
    await R.sorot({ t: /^Uang keluar dari/, dalam: d }, { k: 92, w: 'Uang', w2: 'dari', nama: 'Uang keluar dari', tepi: 5 });
    await R.klik({ css: 'button[aria-pressed]', t: /^BCA/, dalam: d }, { k: 92, w: 'rekening', nama: 'BCA' });
    await bukaBerkas(R, { css: 'button', t: /^Pilih foto atau PDF/, dalam: d }, 'A10/bukti-tarik.png', { k: 93, w: 'boleh', nama: 'Pilih foto atau PDF' });
    await pilihBerkas(R, 'A10/bukti-tarik.png', { k: 93, w: 'supaya', nama: 'foto bukti' });
    await R.sorot({ t: 'Saldo Lina', naik: 1, dalam: d }, { k: 94, w: 'Sisa', w2: 'ribu', nama: 'Rp 350.000 jadi Rp 250.000', tepi: 4 });
    await R.klik({ css: 'button', t: 'Kurangi Rp 100.000', dalam: d }, { k: 94, w: 'Kurangi', nama: 'Kurangi', muat: async () => { await R.el({ css: '[role=alertdialog]' }); await R.jeda(400); } });
  },
  s11b: async (R) => { // (*)
    await R.segmen('11', true); R.potong(16);
    await R.klik({ css: 'button', t: 'Ya, Kurangi', dalam: { css: '[role=alertdialog]' } }, { k: 95, w: 'Ya', nama: 'Ya, Kurangi', muat: async () => { await tutup(R, 'Uang keluar dari')(); await R.el('Rp 250.000', 15000); await R.jeda(900); } });
  },
  s11c: async (R) => {
    await R.segmen('11', true); R.potong(17); await R.jeda(5000); await R.diam({ k: 96, w: 0, label: 'saldo Lina', tempat: true });
    await R.sorot({ t: 'Rp 250.000' }, { k: 96, w: 'melebihi', w2: -0.05, nama: 'Saldo saat ini', tepi: 6 });
  },
  // 12. Top-up Putri tercatat dua kali: Kurangi Saldo › Koreksi top-up ganda (k97–k105).
  s12a: async (R) => {
    const { page } = R, d = LEMBAR, nominal = { css: '#saldo-nominal' }; await panel(R, 'Putri'); await R.segmen('12');
    await R.sorot({ css: 'main button', t: 'Penyesuaian', n: -1 }, { k: 97, w: 'Penyesuaian', w2: -0.05, nama: 'Penyesuaian', tepi: 3 });
    await R.gulir({ t: /^Riwayat Saldo$/i }, 330, { k: 98, w: 0.1, ms: 800 });
    await R.sorot([{ css: 'main *', t: /^\+ ?Rp 300\.000$/ }, { css: 'main *', t: /^\+ ?Rp 300\.000$/, n: -1 }], { k: 98, w: '300', w2: -0.05, nama: 'dua kali tercatat', tepi: 6 });
    await R.sorot({ t: 'Rp 600.000' }, { k: 99, w: 'saldonya', w2: 'padahal', nama: 'saldo jadi Rp 600.000', tepi: 6 });
    await R.klik({ css: 'main button', t: 'Penyesuaian', n: -1 }, { k: 100, w: 'Penyesuaian', nama: 'Penyesuaian', muat: async () => { await R.el(nominal); await R.jeda(700); } });
    await R.klik({ css: 'button', t: /Kurangi Saldo/, dalam: d }, { k: 100, w: 'Saldo', nama: 'Kurangi Saldo', muat: () => R.jeda(400) });
    await R.klik(nominal, { k: 101, w: 'Isi', nama: 'Nominal' }); await R.ketik('300000', { k: 101, w: '300', per: 0.08 }); await page.evaluate(() => document.activeElement.blur());
    await R.klik({ css: 'button', t: 'Koreksi top-up ganda', dalam: d }, { k: 101, w: 'top-up', nama: 'Koreksi top-up ganda', muat: () => R.jeda(400) });
    await R.gulir({ t: /^Uang keluar dari/, dalam: d }, 390, { k: 102, w: 0, ms: 600 });
    await R.klik({ css: 'button[aria-pressed]', t: /^BCA/, dalam: d }, { k: 102, w: 'rekening', nama: 'BCA' });
    await R.sorot({ t: /^Tercatat di Saldo Bank/, dalam: d }, { k: 102, w: 'Saldo', w2: -0.05, nama: 'Tercatat di Saldo Bank', tepi: 5 });
    await R.klik({ css: 'button', t: 'Kurangi Rp 300.000', dalam: d }, { k: 103, w: 'Kurangi', nama: 'Kurangi', muat: async () => { await R.el({ css: '[role=alertdialog]' }); await R.jeda(400); } });
  },
  s12b: async (R) => { // (*)
    await R.segmen('12', true); R.potong(15);
    await R.klik({ css: 'button', t: 'Ya, Kurangi', dalam: { css: '[role=alertdialog]' } }, { k: 103, w: 'Ya', nama: 'Ya, Kurangi', muat: async () => { await tutup(R, 'Uang keluar dari')(); await R.el('Rp 300.000', 15000); await R.jeda(900); } });
  },
  s12c: async (R) => {
    await R.segmen('12', true); R.potong(16); await R.jeda(5000); await R.teks(900, 'main');
    await R.sorot({ t: 'Rp 300.000' }, { k: 103, w: 'Saldonya', w2: -0.05, nama: 'Saldo saat ini', tepi: 6 });
    await R.diam({ k: 104, w: 0, label: 'riwayat Putri', tempat: true });
    await R.sorot({ css: 'main *', t: /^\+ ?Rp 300\.000$/ }, { k: 104, w: 'terlihat', w2: 'riwayat', nama: 'catatan yang salah', tepi: 6 });
    await R.sorot({ css: 'main *', t: 'Koreksi top-up ganda' }, { k: 104, w: 'begitu', w2: -0.05, nama: 'koreksinya', tepi: 6 });
    await R.sorot({ t: /^Riwayat Saldo$/i }, { k: 105, w: 'Anda', w2: -0.05, nama: 'Riwayat Saldo', tepi: 6 });
  },
  // 13. Ongkir Tari kelebihan 15 ribu: Tambah Saldo › Refund ongkir + nomor paket (k106–k113).
  s13a: async (R) => {
    const { page } = R, d = LEMBAR, nominal = { css: '#saldo-nominal' }; await panel(R, 'Tari'); await R.segmen('13');
    await R.sorot({ css: 'main button', t: 'Penyesuaian', n: -1 }, { k: 106, w: 'Tambah', w2: 'mengembalikan', nama: 'Penyesuaian', tepi: 3 });
    await R.klik({ css: 'main button', t: 'Penyesuaian', n: -1 }, { k: 106, w: 'uang', nama: 'Penyesuaian', nama: 'Penyesuaian', muat: async () => { await R.el(nominal); await R.jeda(700); } });
    await R.sorot({ t: 'Tari', dalam: d, naik: 1 }, { k: 107, w: 'Tari', w2: -0.05, nama: 'Tari', tepi: 5 });
    await R.sorot({ css: 'button', t: /Tambah Saldo/, dalam: d }, { k: 108, w: 'Tambah', w2: 'isi', nama: 'Tambah Saldo', tepi: 3 });
    await R.klik(nominal, { k: 108, w: 'isi', nama: 'Nominal' }); await R.ketik('15000', { k: 108, w: '15', per: 0.08 }); await page.evaluate(() => document.activeElement.blur());
    await R.klik({ css: 'button', t: 'Refund ongkir', dalam: d }, { k: 108, w: 'ongkir', nama: 'Refund ongkir', muat: () => R.jeda(400) });
    const alasan = { css: '#saldo-alasan' }; await R.klik(alasan, { k: 109, w: 'Tulis', nama: 'Alasan' }); await page.keyboard.press('End'); await R.ketik(' paket KRM-2612240031', { k: 109, w: 'nomor', per: 0.05 }); await page.evaluate(() => document.activeElement.blur());
    await R.sorot(alasan, { k: 110, w: 'membaca', w2: -0.05, nama: 'alasan', tepi: 3 });
    await R.gulir({ t: /^Uang masuk ke/, dalam: d }, 390, { k: 111, w: 0, ms: 600 });
    await R.klik({ css: 'button[aria-pressed]', t: /^BCA/, dalam: d }, { k: 111, w: 'menambah', nama: 'BCA' });
    await R.sorot({ t: /Saldo Bank/, css: '[role=dialog] p' }, { k: 111, w: 'Saldo', w2: -0.05, nama: 'Tercatat di Saldo Bank', tepi: 5 });
    await R.sorot({ t: /Saldo Bank/, css: '[role=dialog] p' }, { k: 112, w: 'cocokkan', w2: -0.05, nama: 'Rekonsiliasi', tepi: 5 });
  },
  s13b: async (R) => { // (*) Tambah disimpan di luar kamera, lalu saldo Tari tampil Rp 265.000
    const d = LEMBAR; await R.segmen('13', true); R.potong(16); await R.ketuk({ css: 'button', t: 'Tambah Rp 15.000', dalam: d }); await R.foto('s13b-dialog');
    await R.ketuk({ css: '[role=alertdialog] button', t: /^Ya, Tambah/ }); await R.el('Rp 265.000', 15000); await R.jeda(6000); await R.diam({ k: 113, w: 0, label: 'saldo Tari' });
  },
  s13c: async (R) => {
    await R.segmen('13', true); R.potong(17);
    await R.sorot({ css: 'main button', t: 'Top-up Saldo', n: -1 }, { k: 113, w: 'pakai', w2: 'bukan', nama: 'Top-up Saldo', tepi: 3 });
    await R.sorot({ css: 'main button', t: 'Penyesuaian', n: -1 }, { k: 113, w: 'bukan', w2: -0.02, nama: 'Penyesuaian', tepi: 3 });
  },
  // 14. Riwayat Top-up: siapa mengajukan, siapa mengecek, bukti, saringan Ditolak (k114–k119).
  s14: async (R) => {
    const wati = K('Wati'), putri = K('Putri', 1); await R.buka(SALDO); await R.ketuk(tab('Saldo Pelanggan')); await R.el('Hana', 20000); await R.segmen('14');
    await R.klik(tab('Riwayat Top-up'), { k: 114, w: 'Top-up', nama: 'Riwayat Top-up', muat: async () => { await R.el('Dana belum masuk', 15000); await R.jeda(900); } });
    await R.sorot({ t: 'Disetujui', dalam: K('Putri') }, { k: 115, w: 'disetujui', w2: 'atau', nama: 'Disetujui', tepi: 6 });
    await R.sorot({ t: 'Ditolak', dalam: wati }, { k: 115, w: 'ditolak', w2: -0.05, nama: 'Ditolak', tepi: 6 });
    await R.gulir(wati, 480, { k: 116, w: 0, ms: 600 });
    await R.sorot({ t: /^Diajukan pelanggan/, dalam: wati }, { k: 116, w: 'mengajukan', w2: -0.02, nama: 'Diajukan pelanggan, dicek admin', tepi: 6 });
    await R.sorot({ t: /^Dicatat admin/, dalam: putri }, { k: 117, w: 'Dicatat', w2: -0.05, nama: 'Dicatat admin', tepi: 6 });
    await R.klik({ css: 'button', t: 'Bukti', dalam: putri }, { k: 118, w: 'Bukti', nama: 'Bukti', muat: () => R.jeda(2500) });
    await R.klik({ css: '.fixed button', t: 'Tutup', n: -1 }, { k: 119, w: 'Mau', nama: 'Tutup', muat: () => R.jeda(500) });
    await R.gulir(0, 0, { k: 119, w: 'cari', ms: 500 });
    await R.klik({ css: 'main button', t: 'Ditolak' }, { k: 119, w: 'Ditolak', nama: 'Ditolak', muat: () => R.jeda(900) });
  },
  // 15. Izin admin (hanya dilihat) dan penutup (k120–k125).
  s15: async (R) => {
    const atur = '/admin/settings/admin-management', { nav } = R; await R.buka(atur); await R.ketuk({ css: 'main button', t: 'Perizinan Admin' }); await R.el('Siska', 15000); await R.jeda(900); await R.segmen('15');
    await R.sorot({ t: /^42 dari 56 izin$/, n: -1 }, { k: 120, w: 'semua', w2: -0.05, nama: 'izin admin', tepi: 6 });
    await R.ketuk({ t: 'Siska', naik: 'tombol' }); await (await R.el({ css: 'input[placeholder^="Cari izin"]' })).fill('saldo pelanggan'); await R.jeda(900); await R.page.evaluate(() => document.activeElement.blur()); await R.diam({ k: 121, w: 0, label: 'izin saldo' });
    await R.sorot({ t: 'Verifikasi top-up saldo', naik: 1 }, { k: 121, w: 'top-up', w2: 'satu', nama: 'Verifikasi top-up saldo', tepi: 5 });
    await R.sorot({ t: /^Tambah & kurangi saldo pelanggan/, naik: 1 }, { k: 121, w: 'menambah', w2: -0.02, nama: 'Tambah & kurangi saldo', tepi: 5 });
    await R.buka('/admin/account'); const menu = { css: 'main a, main button', t: /^Manajemen Admin/ }; await R.el(menu, 15000); await R.gulir(menu, 420, { ms: 60 }); R.potong(6); await R.diam({ k: 122, w: 0, label: 'Akun' });
    await R.klik(menu, { k: 122, w: 'Manajemen', nama: 'Manajemen Admin', muat: async () => { await R.el('Aulia', 20000); await R.jeda(1200); } });
    await R.klik({ css: 'main button', t: 'Perizinan Admin' }, { k: 122, w: 'Perizinan', nama: 'Perizinan Admin', muat: async () => { await R.el(/^42 dari 56 izin$/, 15000); await R.jeda(500); } });
    await perluDicek(R); await R.diam({ k: 123, w: 0, label: 'Kelola Saldo' });
    await R.sorot(tab('Perlu Dicek'), { k: 123, w: 'Perlu', w2: 'dan', nama: 'Perlu Dicek', tepi: 3 });
    await R.sorot([{ t: 'Nabila' }, { t: 'Rp 100.000', dalam: K('Nabila') }], { k: 123, w: 'cocokkan', w2: -0.05, nama: 'cocokkan nominal', tepi: 5 });
    await R.sorot({ css: 'main button', t: 'Top-up Saldo' }, { k: 124, w: 'Top-up', w2: 'koreksi', nama: 'Top-up Saldo', tepi: 3 });
    await R.sorot({ css: 'main button', t: 'Penyesuaian' }, { k: 124, w: 'lewat#2', w2: -0.02, nama: 'Penyesuaian', tepi: 3 });
    await R.klik(tab('Saldo Pelanggan'), { k: 125, w: 'saldonya', nama: 'Saldo Pelanggan', muat: 'Hana' });
  },
  // Pesanan Lina dan Wati (1 Tunik Kanaya, Rp 150.000) lalu tagihannya, di luar kamera. (*)
  siap10a: async (R) => {
    for (const [n, id] of Object.entries({ Lina: LINA, Wati: WATI, Tari: TARI })) {
      if (process.env.HANYA && process.env.HANYA !== n) continue;
      await R.buka(`/admin/orders/keranjang/${id}`); await R.ketuk({ css: 'button', t: 'Produk' });
      await (await R.el({ css: '.fixed input[placeholder^="Cari nama produk"]' })).fill('Tunik Kanaya'); await R.jeda(1500);
      await R.ketuk({ css: '.fixed button', t: /^Tunik Kanaya/ }); await R.jeda(800); await R.ketuk({ css: 'button[aria-label^="Tambah qty"]' }); await R.foto(`siap10-${n}-0`);
      await R.ketuk({ css: '.fixed button', t: /^Buat Pesanan/ }); await R.el({ css: 'main *', t: 'Tunik Kanaya' }, 20000); await R.tenang();
    }
  },
  siap10b: async (R) => {
    for (const [n, id] of Object.entries({ Lina: LINA, Wati: WATI, Tari: TARI })) {
      if (process.env.HANYA && process.env.HANYA !== n) continue;
      await R.buka(`/admin/orders/keranjang/${id}`); await R.el({ css: 'main *', t: 'Tunik Kanaya' }, 20000); await R.jeda(1500);
      await R.ketuk({ css: 'main input[aria-label^="Tandai semua produk"]' }); await R.jeda(600); await R.ketuk({ css: 'button', t: /^Buat Tagihan Saja/ }); await R.ketuk({ css: 'button', t: 'Lanjut' });
      await R.el({ css: 'button', t: 'Terbitkan Tagihan' }); await R.foto(`siap10-${n}-1`); if (!/Total tagihan\s*Rp 150\.000/.test(await R.page.evaluate(() => document.body.innerText))) throw new Error('nominal bukan Rp 150.000');
      await R.ketuk({ css: 'button', t: 'Terbitkan Tagihan' }); await R.el({ css: 'button,a', t: /WhatsApp/ }, 20000); await R.foto(`siap10-${n}-2`);
    }
  },
  // Lina dan Wati melunasi tagihannya dari saldo, di luar kamera. (*)
  siap08: async (R) => {
    for (const [n, id] of Object.entries({ Lina: TAG_LINA, Wati: TAG_WATI })) {
      if (process.env.HANYA && process.env.HANYA !== n) continue;
      await R.buka(`/admin/invoices/${id}`); await R.ketuk({ css: 'button', t: 'Catat Pembayaran', n: -1 }); await R.ketuk({ css: 'button', t: 'Potong Saldo' }); await R.jeda(900);
      await R.ketuk({ css: 'button', t: 'Potong Saldo Rp 150.000' }); await R.el('Pembayaran tercatat', 15000).catch((e) => console.log(e.message)); await R.jeda(1500); await R.foto(`siap08-${n}`);
    }
  },
  // Barang Wati dibatalkan, uangnya kembali ke saldo, di luar kamera. (*)
  siap08b: async (R) => {
    const dalam = { css: '.fixed.inset-0', n: -1 };
    await R.buka(`/admin/orders/keranjang/${WATI}`); await R.el({ css: 'main *', t: 'Tunik Kanaya' }, 20000); await R.jeda(1500);
    await R.ketuk({ css: 'main input[aria-label^="Tandai semua produk"]' }); await R.jeda(600); await R.ketuk({ css: 'button', t: /^Cancel Produk/ }); await R.el('Yang akan terjadi:'); await R.foto('siap08b-1');
    await R.ketuk({ css: 'button', t: 'Permintaan pembeli', dalam }); await R.ketuk({ css: 'button', t: /^Ya, Cancel/, dalam }); await R.jeda(4000); await R.foto('siap08b-2');
  },
  // Top-up Putri yang tercatat dua kali, di luar kamera. (*)
  siap12: async (R) => {
    const d = LEMBAR; await panel(R, 'Putri'); await R.ketuk({ css: 'main button', t: 'Top-up Saldo', n: -1 }); await (await R.el({ css: '#saldo-nominal' })).fill('300000');
    await R.ketuk({ css: 'button[aria-pressed]', t: /^BCA/, dalam: d }); const p = R.page.waitForEvent('filechooser'); await R.ketuk({ css: 'button', t: /^Pilih foto atau PDF/, dalam: d });
    await (await p).setFiles({ name: 'bukti-transfer.png', mimeType: 'image/png', buffer: fs.readFileSync(process.env.BUKTI2) }); await R.el({ t: 'bukti-transfer.png' }, 15000); await R.jeda(1500);
    await R.ketuk({ css: 'button', t: 'Top-up Rp 300.000', dalam: d }); await R.foto('siap12-1'); await R.ketuk({ css: '[role=alertdialog] button', t: 'Ya, Top-up' }); await R.jeda(5000); await R.foto('siap12-2');
  },
};
