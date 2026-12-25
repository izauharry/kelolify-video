/**
 * Langkah rekam A33 (Buat Produk Cepat, harga menyusul), dijalankan reel.cjs. k = nomor kalimat, w = kata. Klik bertanda (*) menulis ke toko
 * contoh dan hanya dijalankan sekali, berurutan: s03b simpan produk, s06 tutup PO, s07/s08 Atur Harga. Data di luar kamera: A33-siapkan.cjs.
 */
const path = require('path');
const FOTO = (n) => path.join(__dirname, 'aset/A33', `${n}.jpg`);
const T = { tempat: true };
const tb = (t, n = 0) => ({ t, naik: 'tombol', n }), kolom = (p, n = 0) => ({ css: `input[placeholder="${p}"]`, n });
const J = (t, n = 0) => ({ t: new RegExp(`^${t}`, 'i'), n }), K = (t, n = 0) => ({ ...J(t, n), naik: 'kartu' });
const pilih = async (R, d) => (await R.el(d)).evaluate((e) => { e.focus({ preventScroll: true }); e.select?.(); });
const isi = async (R, d, v) => { await pilih(R, d); await R.page.keyboard.type(v); await R.jeda(120); };
const lepas = (R) => R.page.evaluate(() => document.activeElement?.blur());
const tap = async (R, d, ms = 250) => { await (await R.el(d)).tap(); await R.jeda(ms); };
const keY = async (R, d, y) => { await (await R.el(d)).evaluate((e, y) => { const b = e.getBoundingClientRect(); scrollTo(0, scrollY + b.top + b.height / 2 - y); }, y); await R.jeda(200); };
const nilai = async (R, d, v) => { await (await R.el(d)).evaluate((e, v) => { const p = e.tagName === 'SELECT' ? HTMLSelectElement : HTMLInputElement; Object.getOwnPropertyDescriptor(p.prototype, 'value').set.call(e, v); e.dispatchEvent(new Event('input', { bubbles: true })); e.dispatchEvent(new Event('change', { bubbles: true })); e.blur(); }, v); await R.jeda(250); };
const sel = (n) => ({ css: 'main select', n });
const pilihSel = async (R, n, teks) => { const v = await (await R.el(sel(n))).evaluate((e, t) => [...e.options].find((o) => o.textContent.trim() === t).value, teks); await nilai(R, sel(n), v); };
const NAMA = kolom('Contoh: Helga Bag'), BRAND = kolom('Cari brand…'), TUTUP = { css: 'main input[type=date]', n: 1 };
const GRUP = kolom('Contoh: Warna, Ukuran, Bahan…', -1), TG = tb('Tambah Grup Variasi');
const HPP = kolom('Cth: 30'), WDP = { css: '[role=switch]', n: 0 }, NOM = tb(/^Nominal \/ Pcs$/), PCT = tb(/^% dari harga/), N5 = kolom('Contoh: 50000'), N3 = kolom('Contoh: 30');
/** Satu grup variasi beserta opsinya, di luar kamera. */
const grup = async (R, nama, opsi) => { await tap(R, TG, 400); await isi(R, GRUP, nama); for (const [i, v] of opsi.entries()) { if (i) await tap(R, tb('Tambah Opsi', -1)); await isi(R, kolom(`Opsi ${'ABCD'[i]}`, -1), v); } await lepas(R); };
const MODEL = ['Gamis Ibu', 'Koko Ayah', 'Gamis Anak', 'Koko Anak'], UKURAN = ['S', 'M', 'L', 'XL'];
const isiMerek = async (R) => { await tap(R, BRAND); await R.page.keyboard.type('Naura Daily'); await R.jeda(800); await tap(R, { css: 'main button', t: /^Naura Daily/ }); await lepas(R); };
const S = '098ed7fb-457a-4bf5-883a-01e2a3662b48', G = 'bf78c9b8-3268-4b64-9f3a-0249ac8d7912', H = '679b8650-d372-438f-9d0d-0832ca8f0f0e', Y = 'b25f5047-a0b6-4fe2-8638-c50d38ac7a6d';
/** Keep satu pelanggan, digulir sampai kartu produknya di atas layar. */
const keepPelanggan = async (R, id, produk) => { await R.buka(`/admin/orders/keranjang/${id}`); await R.jeda(1200); if (produk) await (await R.el({ t: produk })).evaluate((e) => scrollTo(0, scrollY + e.getBoundingClientRect().top - 200)); await R.jeda(300); };
const galat = (R) => R.page.on('response', async (r) => { if (r.request().method() !== 'GET' && r.status() >= 400) console.log(r.status(), r.url().slice(0, 120), (await r.text().catch(() => '')).slice(0, 300)); });

module.exports = {
  // 2. Buat Produk Cepat (k10–k19), form belum disimpan.
  s02: async (R) => {
    const BPC = tb(/^Buat Produk Cepat/);
    await R.buka('/admin/preorder'); await R.page.evaluate(() => { for (const k of Object.keys(localStorage)) if (/draft|draf/i.test(k)) localStorage.removeItem(k); }); await tap(R, tb('Semua Merek'), 1500); await R.segmen('02');
    await R.klik(R.nav('Produk'), { k: 10, w: 'Produk,', nama: 'Produk', muat: async () => { await R.el(BPC, 20000); await R.jeda(1500); } });
    await R.klik(BPC, { k: 10, w: 'Cepat.', nama: 'Buat Produk Cepat', muat: async () => { await R.el(NAMA, 20000); await R.jeda(600); } });
    await R.sorot(K('Produk PO'), { k: 11, w: 'Contohnya', w2: 'buat', nama: 'Produk PO, Harga Menyusul', tepi: 0 });
    await pilih(R, NAMA); await R.ketik('Sarimbit Kinanti', { k: 11, w: 'Sarimbit', per: 0.06 });
    await isiMerek(R); await R.diam({ k: 11, w: 'Daily.', ...T });
    await R.sorot([K('Nama produk'), K('Brand')], { k: 12, w: 'nama,', w2: 'brand,', nama: 'nama dan brand', tepi: 0 });
    await R.gulir(K('Jadwal PO'), 400, { k: 12, w: 1.35, ms: 500 });
    await nilai(R, TUTUP, '2027-01-20'); await pilihSel(R, 0, 'Awal'); await pilihSel(R, 1, 'Februari'); await pilihSel(R, 2, '2027'); await R.diam({ k: 12, w: 'Tanggal', ...T });
    await R.sorot([J('Tanggal tutup PO'), TUTUP], { k: 12, w: 'tutup', w2: 'PO,', nama: 'Tanggal tutup PO', tepi: 4 });
    await R.sorot(K('Estimasi ready'), { k: 12, w: 'Estimasi', w2: -0.05, nama: 'Estimasi Ready', tepi: 0 });
    await R.gulir(TG, 330, { k: 13, w: 0.0, ms: 600 });
    await R.klik(TG, { k: 13, w: 'Grup', nama: 'Tambah Grup Variasi', muat: GRUP });
  },
  s02b: async (R) => {
    await R.segmen('02', true); await isi(R, GRUP, 'Model'); for (const [i, v] of MODEL.entries()) { if (i) await tap(R, tb('Tambah Opsi', -1)); await isi(R, kolom(`Opsi ${'ABCD'[i]}`, -1), v); } await lepas(R);
    await keY(R, GRUP, 200); await R.diam({ k: 13, w: 'Variasi.', label: 'Model', ...T });
    await grup(R, 'Ukuran', UKURAN); const PRE = K('Preview kombinasi'), DIS = K('Pengaturan diskon'), HP = K('Pengaturan HPP');
    await keY(R, PRE, 420); await R.diam({ k: 14, w: 0.0, label: '16 varian', ...T });
    await R.sorot(J('Preview kombinasi'), { k: 14, w: 'form', w2: 'memang', nama: '16 varian', tepi: 5 });
    await R.gulir(DIS, 380, { k: 14, w: 'isian', ms: 600 });
    await R.sorot(DIS, { k: 15, w: 'Diskonnya', w2: -0.05, nama: 'Pengaturan Diskon dikosongkan', tepi: 0 });
    await R.gulir(HP, 400, { k: 16, w: 0.0, ms: 450 });
    await R.klik(tb('Diskon %'), { k: 16, w: 'Diskon', nama: 'Diskon %' });
    await pilih(R, HPP); await R.ketik('40', { k: 16, w: 'misalnya', per: 0.14 }); await lepas(R);
    await R.sorot(HPP, { k: 17, w: 'modal', w2: -0.05, nama: 'modal 60 persen dari harga jual', tepi: 3 });
    await R.sorot({ t: /^Berlaku untuk semua varian/ }, { k: 18, w: 'terhitung', w2: -0.05, nama: 'terhitung sesudah harga jual diisi', tepi: 5 });
    await R.gulir(0, 0, { k: 19, w: 0.1, ms: 900 });
    await R.sorot(K('Produk PO'), { k: 19, w: 'form', w2: -0.05, nama: 'Produk PO, Harga Menyusul', tepi: 0 });
  },
  // 3. DP nominal, foto (k20–k25); s03b (*) menyimpan produknya.
  s03: async (R) => {
    const DP = K('Uang muka'); await R.page.evaluate(() => scrollTo(0, 0)); await R.segmen('03');
    await R.gulir(DP, 420, { k: 20, w: 0.0, ms: 700 });
    await R.klik(WDP, { k: 20, w: 'DP,', nama: 'Wajib DP', muat: NOM });
    await R.sorot([NOM, PCT], { k: 20, w: 'jangan', w2: -0.05, nama: 'cara hitung DP', tepi: 3 });
    await R.klik(NOM, { k: 21, w: 'Nominal', nama: 'Nominal / Pcs', muat: N5 });
    await pilih(R, N5); await R.ketik('50000', { k: 21, w: 'misalnya', per: 0.12 }); await lepas(R);
    await R.sorot(N5, { k: 22, w: 'nominal', w2: -0.05, nama: 'DP Rp50.000 per pcs', tepi: 3 });
    await R.klik(PCT, { k: 23, w: 'persen,', nama: '% dari harga', muat: N3 });
    await R.sorot(PCT, { k: 23, w: 'persen#2', w2: -0.05, nama: 'persen dari harga berapa', tepi: 3 });
    await R.klik(NOM, { k: 24, w: 'lihat', nama: 'Nominal / Pcs', muat: N5 }); await R.foto('cek-dp');
    await isi(R, N5, '50000'); await lepas(R); await R.diam({ k: 24, w: 'bedanya', ...T });
    const FT = tb(/^Tambah Foto/); await R.gulir(FT, 330, { k: 25, w: 0.0, ms: 450 });
    await R.klik(FT, { k: 25, w: 'fotonya,', nama: 'Tambah Foto', gerak: 'lebur', aksi: async (h) => { const p = R.page.waitForEvent('filechooser'); await h.tap(); await (await p).setFiles([FOTO('sarimbit-kinanti')]); await R.jeda(3500); } });
    await R.foto('cek-foto'); await R.page.screenshot({ path: path.join(process.env.REEL, 'cek-form-f.png'), fullPage: true });
  },
  s03b: async (R) => { // (*)
    galat(R); await R.segmen('03', true);
    await R.klik(tb('Simpan'), { k: 25, w: 'Simpan.', nama: 'Simpan', muat: async () => { await R.jeda(6000); } }); console.log(R.page.url()); await R.teks(600);
  },

  // 1. Sehari buka 20 PO baru (k1–k9). Contoh model dan ukuran dari produk yang sudah tersimpan; centang harga tidak disimpan.
  s01: async (R) => {
    const tab = (t) => ({ css: '[role=tab],button', t }), daftar = async () => { R.jawabDialog = true; await R.buka('/admin/preorder'); await R.page.evaluate(() => localStorage.setItem('a33-belum', '1')); await R.buka('/admin/preorder'); await tap(R, tb('Semua Merek'), 1500); };
    await daftar(); await R.segmen('01');
    await R.sorot(tb('Open PO'), { k: 1, w: 'buka', w2: -0.05, nama: 'Open PO', tepi: 3 });
    await R.gulir(K('Gamis Nadira'), 420, { k: 2, w: 'sehari', ms: 1400 });
    await R.buka(`/admin/products/${S}/edit-v2`); await R.jeda(600); await R.diam({ k: 3, w: 0.0, label: 'Sarimbit Kinanti', ...T });
    await R.sorot(K('Nama produk'), { k: 3, w: 'sarimbit,', w2: -0.05, nama: 'produk sarimbit', tepi: 0 });
    await tap(R, tab('Variasi'), 500); const OP = (h, n) => ({ css: `input[placeholder="Opsi ${h}"]`, n });
    await keY(R, OP('A', 0), 330); await R.diam({ k: 4, w: 0.0, label: 'Model', ...T });
    for (const [h, w, v] of [['A', 'ibu,', 'Gamis Ibu'], ['B', 'ayah,', 'Koko Ayah'], ['C', 'anak,', 'Gamis Anak'], ['D', 'koko#2', 'Koko Anak']]) await R.sorot(OP(h, 0), { k: 4, w, nama: v, tepi: 3 });
    await R.gulir(OP('B', 1), 400, { k: 5, w: 0.0, ms: 700 });
    await R.sorot([OP('A', 1), OP('D', 1)], { k: 5, w: 'ukuran,', w2: -0.05, nama: 'S, M, L, XL', tepi: 4 });
    await tap(R, tab('Harga & Stok'), 500); await tap(R, tb('Harga jual bervariasi'), 700); await keY(R, { t: /^16 kombinasi$/ }, 190); await R.diam({ k: 6, w: 0.0, label: '16 harga', ...T });
    await R.sorot({ t: /^16 kombinasi$/ }, { k: 6, w: '16', w2: -0.05, nama: '16 kombinasi harga', tepi: 5 });
    await R.gulir(await R.page.evaluate(() => scrollY + 380), 0, { k: 7, w: 0.0, ms: 900 });
    await R.sorot([{ t: 'Gamis Ibu / S' }, { t: 'Koko Ayah / XL' }], { k: 7, w: 'harga', w2: -0.05, nama: 'harga yang harus diisi', tepi: 6 });
    await daftar(); await keY(R, K('Gamis Nayra'), 420); await R.diam({ k: 8, w: 0.0, label: 'belum ada yang pesan', ...T });
    await R.sorot({ t: /^0 reseller/, dalam: K('Gamis Nayra') }, { k: 8, w: 'belum', w2: -0.05, nama: 'belum ada yang pesan', tepi: 5 });
    await R.gulir(0, 0, { k: 9, w: 0.0, ms: 600 });
    await R.sorot(tb('Open PO'), { k: 9, w: 'PO-nya', w2: -0.05, nama: 'Open PO', tepi: 3 });
    await R.page.evaluate(() => localStorage.removeItem('a33-belum'));
  },
  // 4. Dari HP pelanggan (k26–k31), pembeli tanpa login; pesanan Hesti dan Yuni dibuat lewat A33-siapkan.cjs.
  s04: async (R) => {
    R.jawabDialog = true; await R.buka('/product/sarimbit-kinanti'); await R.jeda(1500); await R.segmen('04');
    await R.gulir({ t: /^Harga menyusul/ }, 420, { k: 26, w: 'lihat', ms: 800 });
    await R.sorot({ t: /^Harga menyusul/ }, { k: 27, w: 'tertulis', w2: -0.05, nama: 'Harga menyusul', tepi: 5 });
    await R.gulir({ css: 'button', t: 'Koko Anak' }, 330, { k: 28, w: 0.0, ms: 700 });
    await R.sorot([{ css: 'button', t: 'Gamis Ibu' }, { css: 'button', t: 'Koko Anak' }, { css: 'button', t: 'Gamis Anak' }], { k: 28, w: 'model,', nama: 'model', tepi: 5 });
    await R.klik({ css: 'button', t: 'M' }, { k: 28, w: 'ukuran,', nama: 'M' });
    await R.sorot(tb('Tambah ke Keranjang'), { k: 28, w: 'pesan', w2: -0.05, nama: 'Tambah ke Keranjang', tepi: 3 });
    await R.buka(`/admin/orders/po/${S}`); await tap(R, tb('Rekap Per Pelanggan'), 700); const PEL = (n) => ({ t: n, naik: 'kartu' });
    await keY(R, PEL('Hesti'), 330); await R.diam({ k: 29, w: 0.0, label: 'Rekap Per Pelanggan', ...T });
    await R.sorot(PEL('Hesti'), { k: 29, w: 'Hesti,', w2: 'pesan', nama: 'pesanan Hesti', tepi: 0 });
    await R.sorot([{ t: 'Gamis Ibu / M' }, { t: 'Koko Ayah / XL' }], { k: 29, w: 'gamis', w2: -0.05, nama: 'gamis ibu dan koko ayah', tepi: 6 });
    await R.gulir(PEL('Yuni'), 420, { k: 30, w: 0.0, ms: 450 });
    await R.sorot(PEL('Yuni'), { k: 30, w: 'Yuni,', w2: 'pesan', nama: 'pesanan Yuni', tepi: 0 });
    await R.sorot([{ t: 'Gamis Ibu / M', n: 1 }, { t: 'Gamis Anak / S' }], { k: 30, w: 'gamis', w2: -0.05, nama: 'gamis ibu dan gamis anak', tepi: 6 });
    await R.page.evaluate(() => scrollTo(0, 0)); await tap(R, tb('Rekap Per Varian'), 600); await keY(R, { t: 'Koko Ayah' }, 480); await R.diam({ k: 31, w: 0.0, label: 'Rekap Per Varian', ...T });
    await R.sorot([K('Gamis Ibu'), K('Gamis Anak')], { k: 31, w: 'dipesan', w2: -0.05, nama: 'cuma 3 varian', tepi: 3 });
  },
  // 5. Selama harga kosong (k32–k39). Tagihan hanya diketik, tidak dilanjutkan.
  s05: async (R) => {
    await R.buka('/admin/products'); await R.segmen('05'); const KARTU = K('Sarimbit Kinanti');
    await R.klik(R.nav('PreOrder'), { k: 32, w: 'PreOrder,', nama: 'PreOrder', muat: async () => { await R.el(tb('Semua Merek'), 20000); await R.jeda(1500); await tap(R, tb('Semua Merek'), 1500); await keY(R, KARTU, 430); } });
    await R.klik(KARTU, { k: 32, w: 'Sarimbit', nama: 'Sarimbit Kinanti', aksi: async (h) => { await h.tap({ position: { x: 150, y: 20 } }); }, muat: async () => { await R.el(J('Total Transaksi'), 20000); await R.jeda(1500); } });
    const SEL = (t) => ({ ...J(t), naik: 1 });
    await R.sorot(SEL('Total PCS'), { k: 33, w: '4', nama: 'Total PCS 4', tepi: 4 });
    await R.sorot(SEL('Total Transaksi'), { k: 33, w: 'Total', w2: -0.05, nama: 'Total Transaksi Rp0', tepi: 4 });
    await R.sorot(SEL('Estimasi Profit'), { k: 34, w: 'Estimasi', w2: -0.05, nama: 'Estimasi Profit', tepi: 4 });
    await R.sorot([SEL('Total Transaksi'), SEL('Estimasi Profit')], { k: 35, w: 'angka', w2: -0.05, nama: 'angka penjualan', tepi: 4 });
    await keepPelanggan(R, H, 'Sarimbit Kinanti'); await R.diam({ k: 36, w: 0.0, label: 'Keep Hesti', ...T });
    await R.sorot([{ t: 'Gamis Ibu / M ×1', naik: 1 }, { t: 'Harga menyusul', n: 1 }, { t: 'Harga menyusul', n: 2 }, { t: 'Koko Ayah / XL ×1' }], { k: 36, w: 'barangnya', w2: -0.05, nama: 'Harga menyusul', tepi: 5 });
    await tap(R, { css: 'input[aria-label="Tandai semua varian Sarimbit Kinanti"]' }, 700); await R.diam({ k: 37, w: 0.0, label: '2 pcs dipilih', ...T });
    await R.klik(tb(/^Buat Tagihan Saja/), { k: 37, w: 'tagihan', nama: 'Buat Tagihan Saja', muat: async () => { await R.el(J('Harga /pcs'), 20000); await R.jeda(800); } });
    const HP1 = { css: 'input[aria-label="Harga per pcs Sarimbit Kinanti"]', n: 0 };
    await R.foto('cek-tg'); await R.teks(500);
    await R.sorot(HP1, { k: 37, w: 'mengetik', w2: -0.05, nama: 'Harga /pcs', tepi: 4 });
    await R.sorot({ t: /^Isi harga per pcs untuk item/, naik: 'kartu' }, { k: 38, w: 'angka', w2: -0.05, nama: '0 = digratiskan', tepi: 2 });
    await R.klik({ css: 'button,a', n: 0 }, { k: 39, w: 'aman', nama: 'kembali', muat: async () => { await R.jeda(2500); } });
    await R.teks(200);
  },
  // 13 bagian Harga Perkiraan (k83–k84) dipotret selagi semua harga masih kosong; s13b (*) menyimpannya, tampil di toko sesudah ±7 menit.
  s13a: async (R) => {
    R.jawabDialog = true; await R.buka('/admin/products'); await R.page.evaluate(() => scrollTo(0, 0)); await R.segmen('13a'); const KP = { css: 'input[placeholder="Kosongkan bila tak perlu"]' };
    await R.klik({ css: 'main button, main a', t: 'Edit', dalam: K('Tunik Kinanti') }, { k: 83, w: 'Edit,', nama: 'Edit', muat: async () => { await R.jeda(5000); await R.teks(300); await keY(R, KP, 380); } });
    await pilih(R, KP); await R.ketik('165000', { k: 83, w: 'isi', per: 0.1 }); await lepas(R);
    await R.sorot(KP, { k: 83, w: 'Harga', w2: -0.05, nama: 'Harga Perkiraan', tepi: 4 });
    if (process.env.SIMPAN) { galat(R); await tap(R, tb('Simpan'), 6000); await R.foto('cek-perk'); await R.teks(300); }
  },
};
