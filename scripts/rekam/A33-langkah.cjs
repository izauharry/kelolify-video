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
  // 6. DP nominal atau persen (k40–k45). (*) Menutup PO dua produk itu, sekali saja.
  s06: async (R) => {
    galat(R); const YA = tb('Ya, Tutup PO'), TP = { css: 'button', t: 'Tutup PO', n: 0 }, siap = async () => { await R.el(/Tagihan DP (terbit )?untuk \d/, 15000); await R.jeda(700); };
    await R.buka(`/admin/orders/po/${S}`); await R.segmen('06');
    await R.klik(TP, { k: 40, w: 0.1, nama: 'Tutup PO', gerak: 'lebur', muat: siap });
    await R.sorot({ t: /^Tagihan DP terbit untuk 2 pembeli$/ }, { k: 40, w: 'DP', w2: -0.05, nama: 'Tagihan DP terbit', tepi: 5 });
    await R.klik(YA, { k: 40, w: 'ditagih.', nama: 'Ya, Tutup PO', muat: async () => { await R.jeda(5000); } }); await R.teks(400);
    await keepPelanggan(R, H, 'Sarimbit Kinanti'); await R.foto('cek-dpn'); await R.teks(1600);
  },
  s06b: async (R) => {
    galat(R); await R.segmen('06', true); const YA = tb('Ya, Tutup PO'), TP = { css: 'button', t: 'Tutup PO', n: 0 }, siap = async () => { await R.el(/Tagihan DP (terbit )?untuk \d/, 15000); await R.jeda(700); };
    await R.diam({ k: 41, w: 0.0, label: 'Keep Hesti', ...T });
    await R.sorot([{ t: 'Gamis Ibu / M ×1' }, { t: 'Koko Ayah / XL ×1' }], { k: 41, w: '2', w2: 'jadi', nama: '2 pcs', tepi: 6 });
    await R.sorot({ t: /^Wajib DP Rp 100\.000/, naik: 'kartu' }, { k: 41, w: 'tagihan', w2: -0.05, nama: 'Tagihan DP Rp100.000', tepi: 2 });
    await R.buka(`/admin/orders/po/${G}`); await R.diam({ k: 42, w: 0.0, label: 'Gamis Kinanti', ...T });
    await R.sorot(K('Gamis Kinanti'), { k: 42, w: 'Gamis', w2: 'DP-nya', nama: 'Gamis Kinanti', tepi: 0 });
    await R.klik(TP, { k: 42, w: 'persen.', nama: 'Tutup PO', gerak: 'lebur', muat: siap });
    await R.sorot({ t: /^Tagihan DP untuk 1 pembeli belum terbit/ }, { k: 43, w: 'Harganya', w2: 'jadi', nama: 'harganya belum diisi', tepi: 5 });
    await R.klik(YA, { k: 43, w: 'jadi', nama: 'Ya, Tutup PO', muat: async () => { await R.jeda(5000); await keepPelanggan(R, H, 'Gamis Kinanti'); } });
    await R.foto('cek-dpp'); await R.teks(1300);
  },
  s06c: async (R) => {
    await R.segmen('06', true);
    await R.sorot({ t: /^DP terhitung Rp 0/, naik: 'kartu' }, { k: 43, w: 'DP-nya', w2: -0.05, nama: 'DP terhitung Rp0', tepi: 2 });
    await R.sorot({ t: 'DP Belum Ditagih' }, { k: 44, w: 'tidak', w2: -0.05, nama: 'DP Belum Ditagih', tepi: 5 });
    const W = { t: /^Wajib DP Rp 100\.000/, naik: 'kartu' }; await R.gulir(W, 480, { k: 45, w: 0.0, ms: 700 });
    await R.sorot(W, { k: 45, w: 'nominal', w2: -0.05, nama: 'DP nominal sudah ditagih', tepi: 2 });
  },
  // 7. Atur Harga di Produksi (k46–k52), belum disimpan.
  s07: async (R) => {
    galat(R); await R.buka('/admin/preorder'); await tap(R, { ...tb('PO'), t: /^PO$/ }, 800); await tap(R, tb('Semua Merek'), 1500); await R.segmen('07'); const KARTU = K('Sarimbit Kinanti');
    await R.klik({ t: 'Produksi', naik: 'tombol' }, { k: 47, w: 'sudah#2', nama: 'Produksi', muat: async () => { await R.el(KARTU, 20000); await R.jeda(1500); await keY(R, KARTU, 440); } });
    await R.sorot({ t: 'Harga Belum Ditentukan', dalam: KARTU }, { k: 47, w: 'Produksi.', w2: -0.05, nama: 'Harga Belum Ditentukan', tepi: 4 });
    await R.klik(KARTU, { k: 48, w: 'produknya,', nama: 'Sarimbit Kinanti', aksi: async (h) => { await h.tap({ position: { x: 150, y: 20 } }); }, muat: async () => { await R.el(tb('Atur Harga'), 20000); await R.jeda(1500); } });
    const HD = (v) => ({ css: `input[aria-label="Harga dasar ${v}"]` }), HT = (v) => ({ css: `input[aria-label="Harga tambahan ${v}"]` }), KV = (v) => ({ css: '.fixed *', t: v, naik: 'kartu' });
    await R.klik(tb('Atur Harga'), { k: 48, w: 'Atur', nama: 'Atur Harga', gerak: 'lebur', muat: HD('Gamis Ibu / M') });
    await R.sorot([HD('Gamis Ibu / M'), HT('Gamis Anak / S')], { k: 49, w: '3', w2: -0.05, nama: 'cuma 3 varian', tepi: 24 });
    await pilih(R, HD('Gamis Ibu / M')); await R.ketik('285000', { k: 50, w: 'isi', per: 0.12 }); await lepas(R);
    await R.sorot(HD('Gamis Ibu / M'), { k: 50, w: 'Rp285.000.', w2: -0.05, nama: 'Gamis Ibu Rp285.000', tepi: 5 });
    await pilih(R, HD('Koko Ayah / XL')); await R.ketik('195000', { k: 51, w: 'Rp195.000,', per: 0.12 }); await lepas(R);
    await pilih(R, HT('Koko Ayah / XL')); await R.ketik('15000', { k: 51, w: 'Rp15.000', per: 0.12 }); await lepas(R);
    await R.sorot(HT('Koko Ayah / XL'), { k: 51, w: 'kolom', w2: -0.05, nama: 'Tambahan Rp15.000', tepi: 5 });
    await pilih(R, HD('Gamis Anak / S')); await R.ketik('175000', { k: 52, w: 'harganya', per: 0.12 });
    await R.sorot(HD('Gamis Anak / S'), { k: 52, w: 'Rp175.000.', w2: -0.05, nama: 'Gamis Anak Rp175.000', tepi: 5 });
  },
  // 8. Nolnya kelebihan (k53–k57). s08b (*) menyimpan harganya.
  s08: async (R) => {
    galat(R); const HD = { css: 'input[aria-label="Harga dasar Gamis Anak / S"]' }; await (await R.el(HD)).evaluate((e) => e.focus()); await R.segmen('08');
    await R.page.keyboard.press('End'); await R.ketik('0', { k: 54, w: 'terketik', per: 0.12 });
    await R.sorot(HD, { k: 54, w: 'Rp1.750.000.', w2: -0.05, nama: 'kelebihan satu nol', tepi: 5 });
    await R.klik({ css: '.fixed button', t: 'Simpan', n: -1 }, { k: 55, w: 'Simpan,', nama: 'Simpan', gerak: 'lebur', muat: tb('Perbaiki') });
    await R.sorot({ t: 'Harganya sudah benar?' }, { k: 55, w: 'Harganya', w2: -0.05, nama: 'Harganya sudah benar?', tepi: 6 }); await R.teks(3000, '[role=alertdialog]');
    await R.klik(tb('Perbaiki'), { k: 56, w: 'Perbaiki,', nama: 'Perbaiki', gerak: 'lebur' });
    await pilih(R, HD); await R.ketik('175000', { k: 56, w: 'betulkan', per: 0.09 }); await R.foto('cek-ah');
  },
  s08b: async (R) => {
    galat(R); await R.segmen('08', true);
    await R.klik({ css: '.fixed button', t: 'Simpan', n: -1 }, { k: 56, w: 'Simpan', nama: 'Simpan', gerak: 'lebur', muat: async () => { await R.jeda(3500); } });
    await R.foto('cek-ah2'); await R.teks(700);
  },
  // Butir terakhir bagian 8 (sorot "Harga tersimpan. 4 barang terisi.", k57) ditambahkan langsung di reel.json.
  // 9. Sebelum dan sesudah (k58–k65).
  s09: async (R) => {
    const TOT = (rp) => ({ t: rp, n: -1 }), HRG = (v) => ({ t: v });
    await R.buka(`/admin/orders/keranjang/${H}`); await R.jeda(1200); await R.page.evaluate(() => scrollTo(0, 0)); await R.segmen('09');
    await R.sorot({ t: 'Hesti' }, { k: 58, w: 'Hesti.', w2: -0.05, nama: 'Keep Hesti', tepi: 6 });
    await R.gulir(TOT('Rp 447.000'), 560, { k: 59, w: 0.0, ms: 900 });
    await R.sorot(TOT('Rp 447.000'), { k: 59, w: 'totalnya', w2: -0.05, nama: 'Total Rp447.000', tepi: 6 });
    await R.sorot([HRG('Rp 190.500'), HRG('Rp 256.500'), { t: '-10%', n: 1 }], { k: 60, w: 'Diskon', w2: -0.05, nama: 'Diskon Reseller 10 persen', tepi: 6 });
    await R.buka(`/admin/orders/keranjang/${Y}`); await R.jeda(1200); await keY(R, { t: 'Rp 391.000', n: -1 }, 560); await R.diam({ k: 61, w: 0.0, label: 'Keep Yuni', ...T });
    await R.sorot([HRG('Rp 148.750'), HRG('Rp 242.250'), { t: '-15%', n: 1 }], { k: 61, w: 'diskonnya', w2: 'persen,', nama: 'Diskon Agen 15 persen', tepi: 6 });
    await R.sorot(TOT('Rp 391.000'), { k: 61, w: 'totalnya', w2: -0.05, nama: 'Total Rp391.000', tepi: 6 });
    await R.sorot([{ t: 'Gamis Ibu / M ×1' }, HRG('Rp 242.250'), { t: 'Rp 285.000' }], { k: 62, w: 'ibunya', w2: 0.5, nama: 'harga gamis ibu untuk Agen', tepi: 6 });
    await keepPelanggan(R, H); await keY(R, { t: 'Rp 447.000', n: -1 }, 560); await R.diam({ k: 62, w: 'tapi', label: 'Keep Hesti', ...T });
    await R.sorot([{ t: 'Gamis Ibu / M ×1' }, HRG('Rp 256.500'), { t: 'Rp 285.000' }], { k: 62, w: 'harga', w2: -0.05, nama: 'harga gamis ibu untuk Reseller', tepi: 6 });
    await R.sorot([HRG('Rp 190.500'), HRG('Rp 256.500'), { t: 'Rp 285.000' }], { k: 63, w: 'menghitung', w2: -0.05, nama: 'sudah terhitung', tepi: 6 });
    const SEL = (t) => ({ ...J(t), naik: 1 });
    await R.buka(`/admin/orders/po/${S}`); await R.diam({ k: 64, w: 0.0, label: 'Detail Pre-order', ...T });
    await R.sorot(SEL('Total Transaksi'), { k: 64, w: 'Total', w2: -0.05, nama: 'Total Transaksi Rp838.000', tepi: 4 });
    await R.sorot(SEL('Estimasi Profit'), { k: 65, w: 'Estimasi', w2: -0.05, nama: 'Estimasi Profit Rp259.000', tepi: 4 });
  },
  // 10. Telanjur DP persen (k66–k70). (*) Simpan harga dan Terbitkan Tagihan DP, sekali saja.
  s10: async (R) => {
    galat(R); await R.buka(`/admin/orders/produksi/${G}`); await R.jeda(1000); await R.segmen('10'); const HD = { css: 'input[aria-label="Harga dasar M"]' };
    await R.sorot(K('Gamis Kinanti'), { k: 66, w: 'Gamis', w2: 'tadi,', nama: 'Gamis Kinanti', tepi: 0 });
    await R.klik(tb('Atur Harga'), { k: 66, w: 'DP-nya', nama: 'Atur Harga', gerak: 'lebur', muat: HD });
    await pilih(R, HD); await R.ketik('200000', { k: 66, w: 'persen?', per: 0.07 }); await lepas(R);
    await R.klik({ css: '.fixed button', t: 'Simpan', n: -1 }, { k: 67, w: 0.1, nama: 'Simpan', gerak: 'lebur', muat: async () => { await R.jeda(3500); } });
    await keepPelanggan(R, H, 'Gamis Kinanti'); await R.diam({ k: 67, w: 'diisi,', label: 'Keep Hesti', ...T }); await R.teks(1100); await R.foto('cek-dp54');
  },
  s10b: async (R) => {
    galat(R); await R.segmen('10', true); const TT = tb('Terbitkan Tagihan DP');
    await R.sorot({ t: 'Wajib DP Rp 54.000' }, { k: 67, w: 'terhitung', w2: -0.05, nama: 'Wajib DP Rp54.000', tepi: 5 });
    await R.sorot({ t: 'DP Belum Ditagih' }, { k: 68, w: 'tidak', w2: -0.05, nama: 'DP Belum Ditagih', tepi: 5 });
    await R.sorot({ t: 'Hesti' }, { k: 69, w: 'keep', w2: 'lalu', nama: 'Keep Hesti', tepi: 6 });
    await R.klik(TT, { k: 69, w: 'Terbitkan', nama: 'Terbitkan Tagihan DP', muat: async () => { await R.jeda(4000); } });
    await R.foto('cek-tdp'); await R.teks(1100);
  },
  s10c: async (R) => {
    await R.segmen('10', true); const W = { t: /^Wajib DP Rp 54\.000/, naik: 'kartu' };
    await R.sorot(W, { k: 70, w: 'ini', w2: -0.05, nama: 'Tagihan DP terbit', tepi: 2 });
  },
  // 11. Kapan harga harus diisi (k71–k75).
  s11: async (R) => {
    await keepPelanggan(R, H, 'Sarimbit Kinanti'); await tap(R, { css: 'input[aria-label="Tandai semua varian Sarimbit Kinanti"]' }, 700); await R.segmen('11');
    await R.sorot([{ t: 'Rp 190.500' }, { t: 'Rp 256.500' }], { k: 71, w: 'harganya', w2: 'sebelum', nama: 'harga sudah terisi', tepi: 6 });
    await R.sorot(tb(/^Buat Tagihan Saja/), { k: 71, w: 'tagihan', w2: -0.05, nama: 'Buat Tagihan Saja', tepi: 3 });
    await R.buka(`/admin/orders/produksi/${S}`); await R.diam({ k: 72, w: 0.0, label: 'Detail Produksi', ...T });
    await R.sorot(tb('Atur Harga'), { k: 72, w: 'isi', w2: -0.05, nama: 'Atur Harga', tepi: 3 });
    const HB = { t: 'Harga Belum Diisi', naik: 'tombol' };
    await R.buka('/admin/pusat-tindakan'); await R.jeda(1500); await R.page.evaluate(() => scrollTo(0, 0)); await R.diam({ k: 73, w: 0.0, label: 'Pusat Tindakan', ...T });
    await R.sorot({ css: 'header h1, h1', t: 'Pusat Tindakan' }, { k: 73, w: 'Pusat', w2: 'lalu', nama: 'Pusat Tindakan', tepi: 6 });
    await R.klik(HB, { k: 73, w: 'Belum', nama: 'Harga Belum Diisi', muat: async () => { await R.el({ css: 'main article' }, 20000); await R.jeda(1200); } });
    await R.sorot({ css: 'main article', t: /Khimar Kinanti/ }, { k: 74, w: 'barang', w2: -0.05, nama: 'sudah ready, harganya kosong', tepi: 0 });
    await R.klik({ css: 'main article a', t: 'Atur Harga' }, { k: 75, w: 'Atur', nama: 'Atur Harga', muat: async () => { await R.el(J('Total Pcs Aktif'), 20000); await R.jeda(1500); } });
    await R.sorot(K('Khimar Kinanti', 0), { k: 75, w: 'produknya.', w2: -0.05, nama: 'produknya', tepi: 0 });
  },
  // 12. Untungnya (k76–k80).
  s12: async (R) => {
    R.jawabDialog = true; await R.buka('/admin/preorder'); await tap(R, { ...tb('PO'), t: /^PO$/ }, 800); await tap(R, tb('Semua Merek'), 1500); await keY(R, K('Tunik Kinanti'), 470); await R.segmen('12');
    await R.sorot(tb('Open PO'), { k: 77, w: 'dibuka', w2: -0.05, nama: 'Open PO', tepi: 3 });
    await R.sorot({ t: /^0 reseller/, dalam: K('Tunik Kinanti') }, { k: 78, w: 'tidak#2', w2: -0.05, nama: 'belum ada yang pesan', tepi: 5 });
    await R.buka(`/admin/products/${S}/edit-v2`); await tap(R, { css: '[role=tab],button', t: 'Harga & Stok' }, 700); await R.diam({ k: 79, w: 0.0, label: 'Harga 3/16', ...T });
    await R.sorot(K('Status isian'), { k: 79, w: '16', w2: -0.05, nama: 'Harga 3 dari 16', tepi: 0 });
    await R.buka(`/admin/orders/keranjang/${Y}`); await R.jeda(1200); await keY(R, { t: 'Rp 391.000', n: -1 }, 560); await R.diam({ k: 80, w: 0.0, label: 'Keep Yuni', ...T });
    await R.sorot([{ t: 'Rp 148.750' }, { t: 'Rp 242.250' }, { t: 'Rp 175.000' }, { t: 'Rp 285.000' }], { k: 80, w: 'terhitung', w2: -0.05, nama: 'harga level Agen', tepi: 6 });
  },
  // 13. Yang perlu dijaga (k81–k87). Harga Perkiraan Tunik Kinanti sudah disimpan lebih dulu; di sini hanya diketik ulang tanpa Simpan.
  s13: async (R) => {
    R.jawabDialog = true; const KP = { css: 'input[placeholder="Kosongkan bila tak perlu"]' }; await R.buka('/admin/products'); await R.page.evaluate(() => scrollTo(0, 0)); await R.segmen('13');
    await R.sorot(K('Tunik Kinanti'), { k: 82, w: 'belum', w2: -0.05, nama: 'produk tanpa harga', tepi: 0 });
    await R.klik({ css: 'main button, main a', t: 'Edit', dalam: K('Tunik Kinanti') }, { k: 83, w: 'Edit,', nama: 'Edit', muat: async () => { await R.el(KP, 20000); await R.jeda(1500); await nilai(R, KP, ''); await keY(R, KP, 380); } });
    await pilih(R, KP); await R.ketik('165000', { k: 83, w: 'isi', per: 0.08 }); await lepas(R);
    await R.sorot(KP, { k: 83, w: 'Harga', w2: -0.05, nama: 'Harga Perkiraan', tepi: 4 });
    await R.buka('/product/tunik-kinanti'); await R.jeda(1200); await R.page.evaluate(() => scrollTo(0, 120)); await R.jeda(400); await R.diam({ k: 84, w: 0.0, label: 'Halaman produk', ...T });
    await R.sorot({ t: 'Perkiraan Rp 165.000' }, { k: 84, w: 'tampil', w2: 'dan', nama: 'Perkiraan Rp165.000', tepi: 6 });
    await R.sorot({ t: /^Harga final dikonfirmasi admin/ }, { k: 84, w: 'tidak', w2: -0.05, nama: 'harga final menyusul', tepi: 5 });
    await R.buka(`/admin/orders/keranjang/${H}`); await R.jeda(1200); await R.page.evaluate(() => scrollTo(0, 0)); await R.diam({ k: 85, w: 0.0, label: 'Keep Hesti', ...T });
    await R.sorot(tb('WA'), { k: 85, w: 'Kabari', w2: 'setelah', nama: 'WA', tepi: 4 });
    await R.sorot({ t: /^total belum lunas/, naik: 'kartu' }, { k: 85, w: 'harganya', w2: -0.05, nama: 'harganya sudah diisi', tepi: 2 });
    await R.buka('/admin/promo-diskon'); await R.diam({ k: 86, w: 0.0, label: 'Promo & Diskon', ...T });
    await R.sorot({ t: 'Promo / Cuci Gudang', naik: 'tombol' }, { k: 86, w: 'tidak', w2: -0.05, nama: 'Promo / Cuci Gudang', tepi: 0 });
    await R.buka('/admin/products/new'); await tap(R, { css: '[role=tab]', t: 'Harga' }, 700); await R.diam({ k: 87, w: 0.0, label: 'Tambah Produk', ...T });
    const HN = { css: 'input[placeholder="Contoh: 189000"]' }; await R.sorot(HN, { k: 87, w: 'isi', w2: -0.05, nama: 'harga dari awal', tepi: 4 });
  },
  // 14. Pilih cara yang pas (k88–k91).
  s14: async (R) => {
    R.jawabDialog = true; await R.buka('/admin/products'); await R.page.evaluate(() => scrollTo(0, 0)); await R.segmen('14'); const BPC = tb(/^Buat Produk Cepat/);
    await R.sorot(tb('Tambah Produk'), { k: 88, w: 'pakai', w2: -0.05, nama: 'Tambah Produk', tepi: 3 });
    await R.sorot(BPC, { k: 89, w: 'pakai', w2: -0.05, nama: 'Buat Produk Cepat', tepi: 3 });
    await R.klik(BPC, { k: 90, w: 'dulu', nama: 'Buat Produk Cepat', muat: async () => { await R.el(NAMA, 20000); await R.jeda(800); } });
    await R.sorot(K('Nama produk'), { k: 90, w: 'sarimbit', w2: -0.05, nama: 'Nama produk', tepi: 0 });
  },
};
