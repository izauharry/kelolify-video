/**
 * Langkah rekam A22 (dijalankan reel.cjs). `sNN` = potongan langkah NN di kamera, `siap…` = di luar kamera. k = nomor kalimat, w = kata.
 * Klik bertanda (*) mengubah data khusus video di toko contoh dan hanya bisa direkam sekali.
 */
const path = require('path');
const FOTO = (n) => path.join(__dirname, 'aset/A22', `${n}.jpg`);
const tb = (t, n = 0) => ({ t, naik: 'tombol', n }), kt = (t, n = 0) => ({ t, naik: 'kartu', n }), tab = (t) => ({ css: '[role=tab]', t });
const kolom = (p, n = 0) => ({ css: `input[placeholder="${p}"]`, n });
const tap = async (R, d, ms = 300) => { const e = await R.el(d); await e.scrollIntoViewIfNeeded(); await e.tap(); await R.jeda(ms); };
const isi = async (R, d, v) => { await (await R.el(d)).evaluate((e) => { e.scrollIntoView({ block: 'center' }); e.focus(); e.select?.(); }); await R.page.keyboard.press('Backspace'); await R.page.keyboard.type(v); await R.jeda(200); };
const nilai = async (R, d, v) => (await R.el(d)).evaluate((e, v) => { Object.getOwnPropertyDescriptor(Object.getPrototypeOf(e), 'value').set.call(e, v); e.dispatchEvent(new Event('input', { bubbles: true })); e.dispatchEvent(new Event('change', { bubbles: true })); }, v);
const lepas = (R) => R.page.evaluate(() => document.activeElement?.blur());
const cek = (R, n) => R.foto(`cek-${n}`);
const foto = async (R, n) => { const p = R.page.waitForEvent('filechooser'); await (await R.el({ t: /^Tambah Foto/, naik: 'tombol' })).tap(); await (await p).setFiles([FOTO(n)]); await R.jeda(2500); };
const merek = async (R) => { await tap(R, kolom('Cari brand…')); await R.page.keyboard.type('Naura Daily'); await R.jeda(900); await tap(R, { css: 'main button', t: /^Naura Daily/ }); await lepas(R); };
const opsi = async (R, grup, a, b) => { await tap(R, tb('Tambah Grup Variasi')); await isi(R, kolom('Contoh: Warna, Ukuran, Bahan…', -1), grup); await isi(R, kolom('Opsi A'), a); await tap(R, { t: 'Tambah Opsi', naik: 'tombol', n: -1 }); await isi(R, kolom('Opsi B'), b); await lepas(R); };
const simpanProduk = async (R, n) => { await tap(R, { css: 'button', t: 'Simpan', n: 0 }); await R.page.waitForFunction(() => /Bagikan ke WhatsApp|Produk tersimpan/.test(document.body.innerText), null, { timeout: 90000 }); await R.jeda(1500); await cek(R, n); console.log(R.page.url()); await R.teks(500, 'main'); };
const fs = require('fs');
const WINDA = process.env.ORANG || 'c6377520-ee9d-460c-9139-82df4f6d1599', VINA = '2e5161a8-55e0-46df-a5d7-9a1b7c823054', NAMA = process.env.NAMA_ORANG || 'Winda';
const PAKET = '/admin/orders/pengiriman/f8dceef0-c4bf-4acf-ab88-0de8f53d23ea', TAGIHAN = '/admin/invoices/8293d4f7-bd0b-4e79-9469-f0dbc03ebdfe', TAGIHAN_VINA = '/admin/invoices/7e317114-db91-4843-b282-46b5a2376107';
const TUKAR = '/admin/invoices/ab62206c-0d60-437e-a9c5-10b7cfa3210b';
const KOTAK = 'main div.rounded-lg.border.shadow-sm', H = -0.05, T = { tempat: true };
const kg = { css: KOTAK, t: /^Gamis Sabrina — M/ }, kk = { css: KOTAK, t: /^Khimar Sabrina — Mocca/ }, alasan = { css: KOTAK, t: /^Alasan retur/ }, nasib = { css: KOTAK, t: /^Nasib barang/ };
const di = (k, d) => ({ ...(typeof d === 'string' || d instanceof RegExp ? { t: d } : d), dalam: k });
const plus = (k) => di(k, { css: 'button[aria-label^="Tambah qty"]' }), pil = (k, t) => di(k, { css: 'button', t }), btn = (t, n = 0) => ({ css: 'button', t, n }), mb = (t, n = 0) => ({ css: 'main button, main a', t, n });
const PROSES = btn(/^Proses Retur \(1\)/), SHEET = { css: '.fixed.inset-0', n: -1 }, YA = btn('Ya, Proses Retur'), CARI = { css: 'main input[placeholder^="Cari nama"]' };
const keY = async (R, d, y) => { await (await R.el(d)).evaluate((e, y) => { const b = e.getBoundingClientRect(); scrollTo(0, scrollY + b.top + b.height / 2 - y); }, y); await R.tenang(); };
const atas = (R) => R.page.evaluate(() => scrollTo(0, 0));
/** Halaman Retur dengan pelanggan sudah dipilih. */
const retur = async (R, id = WINDA) => { await R.buka(`/admin/retur?customer=${id}`); await R.el(kg, 20000); await lepas(R); await atas(R); await R.jeda(500); };
const ada = (R, d, ms = 700) => async () => { await R.el(d, 40000); await R.jeda(ms); };
/** Potret yang disimpan untuk langkah lain (keadaannya nanti berubah). */
const simpan = async (R, n) => { fs.writeFileSync(path.join(process.env.REEL, `titip-${n}.png`), await R.tenang()); };
const titip = (R, seg, n, o) => { const g = `titip-${n}.png`; fs.copyFileSync(path.join(process.env.REEL, g), path.join(process.env.REEL, seg, g)); R.tambah({ jenis: 'diam', ...o, gambar: g }); };
/** Kotak elemen saat ini, untuk sorot di atas potret titipan. */
const simpanKotak = async (R, n, d, tepi = 4) => fs.writeFileSync(path.join(process.env.REEL, `titip-${n}.json`), JSON.stringify(await R.kotak(d, tepi)));
const sorotTitip = (R, n, o) => R.tambah({ jenis: 'sorot', label: o.nama, ...o, kotak: JSON.parse(fs.readFileSync(path.join(process.env.REEL, `titip-${n}.json`))) });
/** (*) Ya, Proses Retur: hanya dijalankan bila JADI diisi. */
const ya = async (R, k, w) => { if (!process.env.JADI) { console.log('  (berhenti sebelum Ya, Proses Retur)'); process.exit(0); } await R.klik(YA, { k, w, nama: 'Ya, Proses Retur', muat: ada(R, { t: 'Retur diproses' }, 1500) }); };
const isiPengganti = async (R, c, L) => {
  await R.klik(c, { k: 44, w: 'Cari', nama: 'cari produk' }); await R.ketik('Gamis Sabrina', { k: 44, w: 'Gamis', per: 0.045 });
  const g = { css: '.fixed button', t: /^Gamis Sabrina/ }; await R.el(g, 15000); await R.jeda(900); await R.diam({ k: 44, w: 1.25, ...T });
  await R.klik(g, { k: 44, w: 'Sabrina,', nama: 'Gamis Sabrina', muat: ada(R, L, 900) });
  await R.klik(L, { k: 44, w: '1', nama: 'jumlah ukuran L' }); await R.page.keyboard.press('Control+A'); await R.ketik('1', { k: 44, w: 'di', per: 0.1 }); await lepas(R);
};
module.exports = {
  // 1. Kapan retur dicatat.
  s01: async (R) => {
    await retur(R); await R.segmen('01');
    await R.sorot(kg, { k: 1, w: 'paket', w2: H, nama: 'barang yang balik', tepi: 0 });
    await R.sorot([di(kg, /^SKU GMSSD1/), di(kg, /^Harga Rp/)], { k: 2, w: 'stok', w2: H, nama: 'jumlah dan harga', tepi: 4 });
    await R.sorot([mb('Retur Pelanggan'), mb('Retur Produksi')], { k: 3, w: 'retur', w2: H, nama: 'halaman Retur', tepi: 4 });
    await R.gulir(nasib, 420, { k: 4, w: 0.02, ms: 550 });
    await R.sorot(pil(nasib, 'Kembali ke stok'), { k: 4, w: 0.72, w2: 'kembali,', nama: 'Kembali ke stok', tepi: 3 });
    await R.sorot(nasib, { k: 4, w: 'dan', w2: H, nama: 'stok dan uang', tepi: 0 });
    await R.buka(PAKET); const b = { css: 'main div.rounded-lg.border', t: /^NAURA DAILY ?Gamis Sabrina/ }; await R.el(b); await R.diam({ k: 5, w: 0.05, label: 'paket Winda' });
    await R.sorot(b, { k: 5, w: 'empat', w2: 'M,', nama: 'empat Gamis Sabrina', tepi: 0 });
    await R.sorot(di(b, '(Lunas)'), { k: 5, w: 'sudah', w2: H, nama: 'sudah lunas', tepi: 5 });
    await R.sorot(di(b, '4 pcs'), { k: 6, w: 'Satu', w2: H, nama: '4 pcs', tepi: 6 });
    await R.buka('/admin/account'); await R.diam({ k: 7, w: 0.05, label: 'Akun' });
  },
  // 2. Dari paketnya.
  s02: async (R) => {
    await R.buka('/admin/account'); await R.segmen('02'); const win = { css: 'main *', t: /^Winda .*No\. Kirim: #F8DCEEF0/, n: -1 }, rb = mb('Retur Barang');
    await R.klik({ css: 'nav a, nav button', t: /Keep & Kirim$/, n: -1 }, { k: 9, w: 'Keep', nama: 'Keep & Kirim', muat: ada(R, mb('Pengiriman'), 1500) });
    await R.klik(mb('Pengiriman'), { k: 9, w: 'Pengiriman.', nama: 'Pengiriman', muat: ada(R, { t: /^No\. Kirim/ }, 1500) });
    await R.gulir(mb('Terkirim'), -1, { k: 10, w: 0.05, ms: 350 });
    await R.klik(mb('Terkirim'), { k: 10, w: 'Terkirim,', nama: 'Terkirim', muat: ada(R, win, 1500) });
    await R.klik(di({ t: 'Winda', naik: 'kartu' }, { css: 'a,button', t: 'Detail' }), { k: 10, w: 'Winda.', nama: 'Detail', muat: ada(R, rb, 1200) });
    await R.gulir(rb, 430, { k: 11, w: 0.05, ms: 700 });
    await R.klik(rb, { k: 11, w: 'Retur', nama: 'Retur Barang', muat: async () => { await R.el(kg, 30000); await lepas(R); await R.jeda(800); } });
    await R.sorot([kg, kk], { k: 12, w: 'berisi', w2: H, nama: 'barang milik Winda', tepi: 0 });
    await R.buka(PAKET); await keY(R, rb, 430); await R.diam({ k: 13, w: 0.05, label: 'Detail Pengiriman' });
    await R.sorot(rb, { k: 13, w: 'muncul', w2: H, nama: 'Retur Barang', tepi: 3 });
  },
  s02b: async (R) => { await R.segmen('02', true); R.potong(+process.env.POTONG); titip(R, '02', 'cancel', { k: 14, w: 0.05, label: 'Keep' }); sorotTitip(R, 'cancel', { k: 14, w: 'Cancel', w2: 'Produk', nama: 'Cancel Produk' }); },
  // 3. Akun › Retur.
  s03: async (R) => {
    await retur(R); await R.segmen('03'); const r = { css: 'main a', t: /^Retur / };
    await R.klik(R.nav('Akun'), { k: 15, w: 'Akun,', nama: 'Akun', muat: ada(R, r, 1500) });
    await R.gulir(r, 420, { k: 15, w: 1.95, ms: 500 });
    await R.klik(r, { k: 15, w: 'Retur.', nama: 'Retur', muat: async () => { await R.el(CARI, 20000); await R.el(btn(/^Anisa/), 20000); await lepas(R); await R.jeda(800); } });
    await R.sorot([mb('Retur Pelanggan'), mb('Retur Produksi')], { k: 16, w: 'atas', w2: H, nama: 'dua pilihan', tepi: 4 });
    await R.sorot(mb('Retur Pelanggan'), { k: 17, w: 'Retur', w2: H, nama: 'Retur Pelanggan', tepi: 2 });
    await R.sorot(mb('Retur Produksi'), { k: 18, w: 'Retur', w2: H, nama: 'Retur Produksi', tepi: 2 });
    await R.sorot(mb('Retur Pelanggan'), { k: 19, w: 'Retur', w2: H, nama: 'Retur Pelanggan', tepi: 2 });
    await R.klik(CARI, { k: 20, w: 'Ketik', nama: 'kolom pencarian' });
    await R.ketik('Winda', { k: 20, w: 'nama,', per: 0.1 }); await R.jeda(1200); await R.el(btn(/^Winda/)); await R.diam({ k: 20, w: 'atau', ...T });
    await R.klik(btn(/^Winda/), { k: 20, w: 'Winda.', nama: 'Winda', muat: async () => { await R.el(kg, 30000); await lepas(R); await R.jeda(800); } });
  },
  // 4. Isi kartu barang.
  s04: async (R) => {
    await retur(R); await R.segmen('04'); const g = { css: 'main p', t: /^Kiriman 25 Des/ }, sku = { css: 'main input[placeholder^="Scan"]' };
    await R.sorot(g, { k: 21, w: 'kiriman,', w2: H, nama: 'tanggal dan resi', tepi: 3 });
    await R.sorot(g, { k: 22, w: 'paket', w2: H, nama: 'dari paket mana', tepi: 3 });
    await R.sorot(di(kg, 'Ready'), { k: 23, w: 'Label', w2: 'stock,', nama: 'Ready', tepi: 4 });
    await R.sorot(di(kk, 'PO'), { k: 23, w: 'PO', w2: H, nama: 'PO', tepi: 4 });
    await R.sorot(di(kg, /^SKU GMSSD1/), { k: 24, w: 'Dikirim', w2: H, nama: 'Dikirim 4 pcs', tepi: 4 });
    await R.sorot(di(kg, 'sisa 4'), { k: 25, w: 'Sisa', w2: H, nama: 'sisa 4', tepi: 4 });
    await R.sorot({ ...sku, naik: 1 }, { k: 26, w: 'scan', w2: 'SKU-nya,', nama: 'Scan / ketik SKU', tepi: 3 });
    await R.sorot(mb('Cari'), { k: 26, w: 'klik', w2: H, nama: 'Cari', tepi: 3 });
  },
  // 5. Tukar ukuran. Lembar Konfirmasi dibiarkan terbuka untuk langkah 6.
  s05: async (R) => {
    await retur(R); await R.segmen('05'); const lain = di(alasan, { css: 'input' }), cat = di(alasan, { css: 'textarea' });
    await R.sorot(kg, { k: 27, w: 'kekecilan.', w2: H, nama: 'Gamis Sabrina M', tepi: 0 });
    await R.gulir(kg, 330, { k: 28, w: 0.05, ms: 450 });
    await R.klik(plus(kg), { k: 28, w: 'tambah', nama: 'tambah', muat: { t: /^1 pcs · 1 item/ } });
    await R.sorot(di(kg, 'Rp 150.000'), { k: 29, w: 'sebelahnya', w2: H, nama: 'Rp 150.000', tepi: 5 });
    await R.gulir(alasan, 330, { k: 30, w: 0.05, ms: 500 });
    await R.klik(pil(alasan, 'Tukar ukuran / model'), { k: 30, w: 'ukuran', nama: 'Tukar ukuran / model' });
    await R.sorot(lain, { k: 31, w: 'Ketik', w2: H, nama: 'Alasan lain', tepi: 3 });
    await R.klik(cat, { k: 32, w: 'Catatan', nama: 'Catatan internal' }); await R.ketik('barang sudah dicek, masih bagus', { k: 32, w: 'barang', per: 0.06 }); await lepas(R);
    await R.gulir(nasib, 430, { k: 33, w: 0.05, ms: 500 });
    await R.sorot(di(nasib, 'Nasib barang'), { k: 33, w: 'Nasib', w2: 'barang.', nama: 'Nasib barang', tepi: 4 });
    await R.sorot(pil(nasib, 'Kembali ke stok'), { k: 33, w: 'terpilih', w2: H, nama: 'Kembali ke stok', tepi: 3 });
    await R.sorot(di(nasib, /^Stok bertambah/), { k: 34, w: 'gamis', w2: H, nama: 'bisa dijual lagi', tepi: 4 });
    await R.klik(PROSES, { k: 35, w: 'Proses', nama: 'Proses Retur', muat: ada(R, { t: 'Konfirmasi Retur' }) });
  },
  // 6. Konfirmasi (*).
  s06: async (R) => {
    await R.el({ t: 'Konfirmasi Retur' }); await R.segmen('06'); const isiK = di(SHEET, { css: '.bg-shell.rounded-lg, .rounded-lg.bg-shell' }), uang = di(SHEET, { t: 'Refund ke saldo', naik: 1 }), stok = di(SHEET, /kembali ke gudang/);
    await R.sorot(isiK, { k: 36, w: 'barang,', w2: H, nama: 'barang, jumlah, uang', tepi: 2 });
    await R.sorot(uang, { k: 37, w: 'Refund', w2: 'Rp150.000,', nama: 'Refund ke saldo', tepi: 3 });
    await R.sorot(stok, { k: 37, w: 'stok', w2: H, nama: 'stok kembali ke gudang', tepi: 4 });
    await R.sorot(di(SHEET, 'Konfirmasi Retur'), { k: 38, w: 'Teliti', w2: H, nama: 'teliti dulu', tepi: 5 });
    await R.sorot(isiK, { k: 39, w: 'Barangnya', w2: H, nama: 'barang sudah diterima', tepi: 2 });
    await ya(R, 40, 'Ya,'); await atas(R); await R.jeda(400); await R.foto('s06');
  },
  s06b: async (R) => { // sesudah retur jadi: halaman di atas, pesan hijau terlihat
    await R.segmen('06', true); R.potong(+process.env.POTONG); const h = { t: 'Retur diproses', naik: 'kartu' }; await keY(R, nasib, 571);
    await R.gulir(0, 0, { k: 41, w: 0.05, ms: 600 });
    await R.sorot(h, { k: 41, w: 'Stok', w2: H, nama: 'stok dan saldo', tepi: 0 });
    await R.sorot({ css: KOTAK, t: new RegExp(`^${NAMA} `) }, { k: 42, w: 'Winda', w2: H, nama: 'Winda', tepi: 0 });
    await simpan(R, 'pengganti'); await simpanKotak(R, 'pengganti', mb('Buat Pesanan Pengganti'), 3);
  },
  // 7. Pesanan pengganti (*). Dibagi supaya klik yang mengubah data bisa dilanjutkan sendiri.
  s07: async (R) => {
    const p = mb('Buat Pesanan Pengganti'), c = { css: '.fixed input[placeholder^="Cari nama produk"]' }, L = { css: '.fixed input[aria-label="Qty L"]' }; await R.el(p); await R.segmen('07');
    await R.sorot(p, { k: 43, w: 'tombol', w2: 'Pengganti.', nama: 'Buat Pesanan Pengganti', tepi: 3 });
    await R.klik(p, { k: 43, w: 'Klik', nama: 'Buat Pesanan Pengganti', muat: async () => { await R.el(c, 30000); await lepas(R); await R.jeda(1500); } });
    await isiPengganti(R, c, L);
  },
  s07a: async (R) => { // daftar produknya sudah disaring: potret butir 3 diganti, sisanya dipotret ulang
    const c = { css: '.fixed input[placeholder^="Cari nama produk"]' }, L = { css: '.fixed input[aria-label="Qty L"]' }; await R.segmen('07', true); R.potong(4);
    await R.buka(`/admin/orders/keranjang/${WINDA}?tambah=1`); await R.el(c, 30000); await lepas(R); await R.jeda(1500); fs.writeFileSync(path.join(process.env.REEL, '07', R.butir()[2].gambar), await R.tenang());
    await isiPengganti(R, c, L);
  },
  s07b: async (R) => { // (*) Buat Pesanan
    await R.segmen('07', true); R.potong(+process.env.POTONG); const sr = { css: 'main button', t: /^Sudah Ready/ };
    await R.klik({ css: '.fixed button', t: /^Buat Pesanan/ }, { k: 45, w: 'Pesanan,', nama: 'Buat Pesanan', muat: async () => { await R.el({ css: 'main *', t: /^L ×1/ }, 40000); await R.jeda(3000); } }); await R.foto('s07b'); await R.teks(900, 'main');
  },
  s07c: async (R) => { // layar Keep Winda juga disimpan untuk kalimat 14 (Cancel Produk)
    const c = btn(/^Cancel Produk/); await simpan(R, 'cancel'); await simpanKotak(R, 'cancel', c, 3); await R.segmen('07', true); R.potong(11); const kr = { t: 'Gamis Sabrina', css: 'main *', n: -1, naik: 'kartu' };
    await R.sorot(kr, { k: 45, w: 'masuk', w2: H, nama: 'masuk ke Keep Winda', tepi: 0 });
    await R.klik(btn(/^Buat Tagihan \+ Kirim/), { k: 46, w: 'Tagihan', nama: 'Buat Tagihan + Kirim', muat: async () => { await R.el({ t: /^Total Rp 150/ }, 20000); await R.jeda(1000); } });
    await R.klik(btn('Lanjut'), { k: 46, w: 'Lanjut.', nama: 'Lanjut', muat: async () => { await R.el('Alamat tujuan', 20000); await R.jeda(6000); } });
    await R.foto('s07c'); await R.teks(1800, 'main'); await R.page.screenshot({ path: `${process.env.REEL}/s07c-penuh.png`, fullPage: true });
  },
  s07d: async (R) => {
    const jt = { css: 'button', t: /^J&T · EZ/ }; await R.segmen('07', true); R.potong(14);
    await R.sorot({ css: 'main *', t: /^Winda — Winda ?Utama .*40132$/, n: -1, naik: 'kartu' }, { k: 47, w: 'alamatnya,', w2: 1.2, nama: 'alamat', tepi: 0 });
    await R.gulir(jt, 400, { k: 47, w: 1.25, ms: 450 });
    await R.klik(jt, { k: 47, w: 'ekspedisinya,', nama: 'J&T EZ', muat: () => R.jeda(900) });
    await R.klik(btn('Lanjut'), { k: 47, w: 'Lanjut.', nama: 'Lanjut', muat: ada(R, btn(/^Terbitkan Tagihan/), 1500) });
    await R.foto('s07d'); await R.teks(1200, 'main'); await R.page.screenshot({ path: `${process.env.REEL}/s07d-penuh.png`, fullPage: true });
  },
  s07e: async (R) => { // (*) Terbitkan Tagihan + Kirim
    await R.segmen('07', true); R.potong(18);
    await R.sorot({ t: /^Winda punya saldo/ }, { k: 48, w: 'tertulis', w2: H, nama: 'saldo Winda', tepi: 6 });
    await R.klik(btn(/^Terbitkan Tagihan/), { k: 49, w: 'Tagihan', nama: 'Terbitkan Tagihan + Kirim', muat: ada(R, mb('Buka tagihan'), 2500) }); await R.foto('s07e'); console.log(await R.page.evaluate(() => [...document.querySelectorAll('main a')].map((a) => a.href).join(' ')));
  },
  // 8. Potong Saldo + sisanya transfer (*).
  s08: async (R) => {
    const c = mb('Catat Pembayaran'); await R.el(c); await R.segmen('08');
    await R.klik(c, { k: 50, w: 'Catat', nama: 'Catat Pembayaran', muat: ada(R, btn('Potong Saldo'), 2500) });
    await R.klik(btn('Potong Saldo'), { k: 50, w: 'Potong', nama: 'Potong Saldo', muat: () => R.jeda(1500) });
    await R.foto('s08'); await R.teks(1500, '.fixed.inset-0'); console.log(await R.page.evaluate(() => [...document.querySelectorAll('.fixed input,.fixed select,.fixed button')].map((e) => e.tagName + '|' + (e.getAttribute('aria-label') || e.placeholder || '') + '|' + (e.value || e.innerText)).join(' ; ')));
  },
  s08b: async (R) => {
    const n = { css: '.fixed input[aria-label="Nominal dipotong dari saldo"]' }; await R.segmen('08', true); R.potong(4);
    await R.sorot({ ...n, naik: 1 }, { k: 51, w: 'terisi', w2: 'Rp150.000.', nama: 'Rp 150.000', tepi: 3 });
    await R.sorot({ t: 'Saldo Winda', naik: 1 }, { k: 51, w: 'tertutup', w2: H, nama: 'Saldo Winda', tepi: 3 });
    await R.sorot({ t: 'Sisa tagihan', css: '.fixed *', n: -1, naik: 1 }, { k: 52, w: 'tersisa', w2: H, nama: 'sisa Rp 12.000', tepi: 4 });
    await R.klik(btn('Tambah metode lain (kombinasi)'), { k: 53, w: 'Tambah', nama: 'Tambah metode lain', muat: () => R.jeda(1200) });
    await R.foto('s08b'); await R.teks(1500, '.fixed.inset-0'); console.log(await R.page.evaluate(() => [...document.querySelectorAll('.fixed input,.fixed select,.fixed button')].map((e) => e.tagName + '|' + (e.getAttribute('aria-label') || e.placeholder || '') + '|' + (e.value || e.innerText)).slice(8).join(' ; ')));
  },
  s08c: async (R) => {
    const sel = { css: '.fixed select', n: -1 }, n2 = { css: '.fixed input[aria-label="Nominal metode 2"]' }, st = { t: 'Status', css: '.fixed *', n: -1, naik: 1 }; await R.segmen('08', true); R.potong(8);
    await R.klik(sel, { k: 53, w: 'rekening', nama: 'pilih rekening', aksi: async (h) => { await h.selectOption({ label: 'BCA ··7890' }); }, muat: () => R.jeda(700) }); await lepas(R);
    await R.klik(n2, { k: 54, w: 'Isi', nama: 'nominal ongkir' }); await R.ketik('12000', { k: 54, w: 'sebesar', per: 0.09 }); await lepas(R);
    await R.gulir(st, 560, { k: 54, w: 'ongkirnya,', ms: 500 });
    await R.sorot(st, { k: 54, w: 'statusnya', w2: 'Lunas,', nama: 'Status Lunas', tepi: 4 });
    await R.foto('s08c'); await R.teks(1500, '.fixed.inset-0');
  },
  s08d: async (R) => { // (*) Catat Pembayaran
    await R.segmen('08', true); R.potong(+process.env.POTONG);
    await R.klik({ css: '.fixed button', t: /^Catat Pembayaran/, n: -1 }, { k: 54, w: 'Pembayaran.', nama: 'Catat Pembayaran', muat: async () => { await R.page.waitForFunction(() => !document.querySelector('.fixed input[aria-label="Nominal metode 2"]') && /Lunas/.test(document.body.innerText), null, { timeout: 40000 }); await R.jeda(2500); } }); await R.foto('s08d'); await R.teks(900, 'main');
  },
  s08e: async (R) => {
    await R.segmen('08', true); R.potong(14); const w = { t: 'Winda', css: 'main *', n: 0, naik: 'kartu' };
    await R.buka('/admin/orders?tab=pengiriman&sub=dikemas'); await R.el(w, 20000); await R.jeda(1500); await keY(R, w, 420); await R.diam({ k: 55, w: 0.05, label: 'Dikemas' });
    await R.sorot(di(w, /^Gamis Sabrina — L/), { k: 55, w: 'Gamis', w2: 'L', nama: 'Gamis Sabrina L', tepi: 5 });
    await R.sorot(di(w, 'Siap Packing'), { k: 55, w: 'siap', w2: H, nama: 'Siap Packing', tepi: 5 });
    await R.buka(TUKAR); const r = { t: /^Ringkasan Pembayaran$/i, naik: 'kartu' }; await keY(R, r, 400); await R.diam({ k: 56, w: 0.05, label: 'tagihan pengganti' });
    await R.sorot({ t: 'Total tagihan', naik: 1 }, { k: 56, w: 'Penggantinya', w2: 'mahal?', nama: 'Total tagihan', tepi: 4 });
    await R.sorot({ t: 'Transfer terkonfirmasi', naik: 1 }, { k: 56, w: 'membayar', w2: H, nama: 'bayar selisihnya', tepi: 4 });
  },
  // 9. Barang rusak: tidak dijual lagi (*).
  s09: async (R) => {
    const b = { css: 'main div.rounded-lg.border', t: /^NAURA DAILY ?Gamis Sabrina/ }, w = btn(/^Winda/); await R.buka(PAKET); await R.el(b); await R.segmen('09');
    await R.sorot(b, { k: 57, w: 'gamis', w2: H, nama: 'gamis yang kena noda', tepi: 0 });
    await R.buka('/admin/retur'); await (await R.el(CARI)).fill('Winda'); await R.page.waitForFunction(() => !/Anisa/.test(document.body.innerText), null, { timeout: 15000 }); await R.el(w, 15000); await lepas(R); await R.jeda(900); await R.diam({ k: 58, w: 0.6, label: 'Retur' });
    await R.klik(w, { k: 58, w: 'Winda,', nama: 'Winda', muat: async () => { await R.el(kg, 30000); await lepas(R); await R.jeda(900); } });
    await R.klik(plus(kg), { k: 58, w: '1.', nama: 'tambah', muat: { t: /^1 pcs · 1 item/ } });
    await R.sorot(di(kg, /^SKU GMSSD1/), { k: 59, w: 'diretur', w2: '1,', nama: 'diretur 1', tepi: 4 });
    await R.sorot(di(kg, 'sisa 3'), { k: 59, w: 'sisanya', w2: H, nama: 'sisa 3', tepi: 4 });
    await R.gulir(alasan, 330, { k: 60, w: 0.05, ms: 550 });
    await R.klik(pil(alasan, 'Barang rusak/cacat'), { k: 60, w: 'rusak/cacat.', nama: 'Barang rusak/cacat', muat: () => R.jeda(400) });
    await R.sorot(pil(nasib, 'Tidak dijual lagi (rusak)'), { k: 61, w: 'Tidak', w2: H, nama: 'Tidak dijual lagi (rusak)', tepi: 3 });
    await R.sorot({ t: /^Refund ke saldo Rp/ }, { k: 62, w: 'Uang', w2: 'kembali,', nama: 'Refund ke saldo', tepi: 5 });
    const ket = di(nasib, /^Stok tidak bertambah/);
    await R.sorot(ket, { k: 62, w: 'stoknya', w2: H, nama: 'stok tidak bertambah', tepi: 4 });
    await R.sorot(ket, { k: 63, w: 'Modalnya', w2: H, nama: 'Modal Barang Terjual', tepi: 4 });
    await R.klik(PROSES, { k: 64, w: 'Proses', nama: 'Proses Retur', muat: ada(R, { t: 'Konfirmasi Retur' }) });
    await R.sorot(di(SHEET, { t: 'Refund ke saldo', naik: 1 }), { k: 64, w: 'cek', w2: 'lagi,', nama: 'cek sekali lagi', tepi: 3 }); await R.foto('s09');
  },
  s09b: async (R) => { // (*)
    await R.segmen('09', true); R.potong(+process.env.POTONG); await ya(R, 64, 'Ya,'); await R.foto('s09b');
  },
  // 10. Barang PO (*).
  s10: async (R) => {
    await retur(R); await R.segmen('10');
    await R.sorot(di(kk, 'PO'), { k: 65, w: 'preorder', w2: H, nama: 'PO', tepi: 4 });
    await R.sorot(kk, { k: 66, w: 'Khimar', w2: H, nama: 'Khimar Sabrina', tepi: 0 });
    await R.gulir(kk, 270, { k: 66, w: 'kirim', ms: 450 });
    await R.klik(plus(kk), { k: 67, w: '1,', nama: 'tambah', muat: { t: /^1 pcs · 1 item/ } });
    await R.klik(pil(alasan, 'Salah kirim'), { k: 67, w: 'kirim,', nama: 'Salah kirim', muat: () => R.jeda(400) });
    await R.klik(PROSES, { k: 67, w: 'Retur.', nama: 'Proses Retur', muat: ada(R, { t: 'Konfirmasi Retur' }) });
    await R.foto('s10'); await R.teks(400, '.fixed.inset-0.z-50, [role=dialog]'); console.log(await R.page.evaluate(() => document.body.innerText.slice(-400)));
  },
  s10b: async (R) => { // (*)
    await R.segmen('10', true); R.potong(8); await R.sorot(di(SHEET, /Ready Stok/), { k: 68, w: 'barang', w2: H, nama: 'pindah ke Ready Stok', tepi: 4 });
    await ya(R, 69, 'Ya,'); await R.foto('s10b'); await R.teks(700, 'main');
  },
  s10c: async (R) => {
    const l = { css: 'main a', t: /^Masuk Ready Stok: / }; await R.segmen('10', true); R.potong(10); await R.page.evaluate(() => scrollTo(0, 191)); await R.tenang();
    await R.gulir(0, 0, { k: 70, w: 0.05, ms: 450 });
    await R.sorot(l, { k: 70, w: 'Ready', w2: H, nama: 'Masuk Ready Stok', tepi: 4 });
    await R.klik(l, { k: 71, w: 'tulisannya', nama: 'buka produknya', muat: async () => { await R.page.waitForURL(/products/, { timeout: 30000 }); await R.jeda(4000); } }); await R.foto('s10c'); console.log(R.page.url()); await R.teks(900, 'main');
  },
  s10d: async (R) => {
    await R.segmen('10', true); R.potong(13); await R.buka('/admin/products/47b39f75-fffe-42d1-97cc-27ffc41f3e89/edit'); const st = mb(/^Stok$/); await R.el(st); await R.jeda(3000);
    await R.klik(st, { k: 71, w: 'mengecek', nama: 'Stok', muat: ada(R, { t: /^KHMRF2$/ }, 800) });
    await R.sorot({ t: /^Stok \(pcs\)$/i, naik: 1 }, { k: 71, w: 'stoknya.', w2: H, nama: 'stok', tepi: 4 });
    await R.buka('/admin/settings/website'); const p = { t: 'Sisa PO Otomatis Jadi Ready Stok' }; await keY(R, p, 330); await R.diam({ k: 72, w: 0.05, label: 'Pengaturan Website' });
    await R.sorot([p, { t: /^Barang PO yang batal atau diretur/ }], { k: 72, w: 'tertahan', w2: H, nama: 'Sisa PO', tepi: 5 });
    await R.sorot({ t: /^Masuk ke varian ready stock/, naik: 2 }, { k: 73, w: 'setelan', w2: H, nama: 'setelannya', tepi: 0 });
  },
  // 11. Uangnya.
  s11: async (R) => {
    const bar = (t) => ({ t, naik: 1 }), kv = { css: KOTAK, t: /^Gamis Sabrina — M/ };
    await retur(R); await R.segmen('11'); await R.sorot(di(kg, /^Harga Rp/), { k: 74, w: 'harga', w2: H, nama: 'harga barang', tepi: 4 });
    await R.buka(TAGIHAN); await keY(R, bar('Total tagihan'), 380); await R.diam({ k: 75, w: 0.05, label: 'tagihan Winda' }); await R.sorot({ t: /^Ongkir$/, n: -1, naik: 1 }, { k: 75, w: 'Ongkir', w2: H, nama: 'Ongkir', tepi: 3 });
    await R.buka('/admin/saldo'); await isi(R, { css: 'main input[placeholder^="Cari nama"]' }, 'Winda'); await R.jeda(2000); await tap(R, btn(/Winda/), 2500); await lepas(R); await atas(R); await R.diam({ k: 76, w: 0.05, label: 'Saldo Winda' });
    await R.klik(btn('Penyesuaian', -1), { k: 76, w: 'diganti,', nama: 'Penyesuaian', muat: ada(R, btn('Refund ongkir'), 900) });
    await R.sorot(btn('Refund ongkir'), { k: 76, w: 'Refund', w2: H, nama: 'Refund ongkir', tepi: 4 });
    await R.buka(TAGIHAN_VINA); await R.diam({ k: 77, w: 0.05, label: 'tagihan Vina' });
    await R.sorot({ t: 'Dikirim' }, { k: 77, w: 'sudah', w2: 'dikirim,', nama: 'Dikirim', tepi: 5 }); await R.sorot({ t: 'Belum dibayar' }, { k: 77, w: 'belum', w2: H, nama: 'Belum dibayar', tepi: 5 });
    await retur(R, VINA); await tap(R, plus(kv), 600); await tap(R, pil(alasan, 'Tidak sesuai pesanan'), 400); await atas(R); await tap(R, PROSES, 1500); await R.diam({ k: 78, w: 0.05, label: 'retur Vina' });
    await R.sorot(di(SHEET, { t: 'Refund ke saldo', naik: 1 }), { k: 78, w: 'Refund', w2: H, nama: 'Refund Rp0', tepi: 3 });
  },
  s11b: async (R) => { // (*) retur Vina di luar kamera, lalu tagihannya
    const bar = (t) => ({ t, naik: 1 }), e = mb('Edit Tagihan'); await R.segmen('11', true); R.potong(13);
    if (process.env.JADI) { await tap(R, YA, 500); await R.el({ t: 'Retur diproses' }, 40000); await R.jeda(1500); await R.foto('vina-jadi'); }
    await R.buka(TAGIHAN_VINA); await R.diam({ k: 79, w: 0.05, label: 'tagihan Vina' });
    await R.sorot(bar('Total tagihan'), { k: 79, w: 'total', w2: H, nama: 'Total tagihan', tepi: 4 });
    await R.gulir(e, 380, { k: 80, w: 0.05, ms: 700 });
    await R.klik(e, { k: 80, w: 'Edit', nama: 'Edit Tagihan', muat: ada(R, { t: 'Perkiraan total' }, 900) });
    await tap(R, { t: /Tambah Diskon/, naik: 'tombol' }, 800); const n = { css: 'main input[placeholder^="Mis: Diskon"]' }; await isi(R, n, 'Retur Gamis M'); await R.page.keyboard.press('Tab'); await R.page.keyboard.type('150000'); await lepas(R);
    /* kolom nominal di layar HP terlalu sempit untuk 6 angka (perbaikan-aplikasi): lebarkan supaya terbaca */ await (await R.el(n)).evaluate((e) => { let w = e; while (w.parentElement.querySelectorAll('input').length < 2) w = w.parentElement; e.style.minWidth = '0'; w.style.flex = '1 1 0'; const o = [...w.parentElement.children].find((x) => x !== w && x.querySelector('input')); o.style.flex = '0 0 118px'; o.style.width = '118px'; }); await R.jeda(500);
    const j = { t: /^Diskon \/ Promo \(potongan\)/i, naik: 1 }; await keY(R, j, 340); await R.diam({ k: 80, w: 'beri', label: 'diskon' });
    await R.sorot(j, { k: 80, w: 'diskon', w2: 'sebesar', nama: 'Diskon', tepi: 3 }); await R.sorot(bar('Perkiraan total'), { k: 80, w: 'harga', w2: H, nama: 'Perkiraan total', tepi: 3 });
    await R.buka('/admin/invoices/dana-kembali'); await R.el({ t: 'Rahma' }); await R.diam({ k: 81, w: 0.05, label: 'Dana Perlu Dikembalikan' });
    await R.sorot({ t: 'Rahma' }, { k: 81, w: 'umum', w2: H, nama: 'pembeli umum', tepi: 6 });
    await R.sorot({ t: 'Dana Perlu Dikembalikan' }, { k: 82, w: 'Dana', w2: 'Dikembalikan,', nama: 'Dana Perlu Dikembalikan', tepi: 4 });
    await R.sorot({ t: 'Rp 100.000' }, { k: 82, w: 'transfer', w2: H, nama: 'yang ditransfer', tepi: 5 });
  },
  // 12. Riwayat.
  s12: async (R) => {
    const r = (a, b) => ({ css: 'main div', t: new RegExp(`^${a}[^]*${b}[^]*refund saldo$`), n: -1 }), KH = r('Khimar Sabrina — Mocca', 'Salah kirim'), GR = r('Gamis Sabrina — M', 'Barang rusak/cacat');
    const b = { css: 'main input[placeholder^="Cari produk"]' };
    await retur(R); await R.segmen('12');
    await R.klik(mb('Riwayat'), { k: 83, w: 'Riwayat.', nama: 'Riwayat', muat: ada(R, KH, 900) });
    await R.sorot(KH, { k: 84, w: 'nama', w2: H, nama: 'satu catatan retur', tepi: 9 });
    await R.sorot({ t: /stok kembali · Salah kirim/ }, { k: 85, w: 'Stok', w2: H, nama: 'stok kembali', tepi: 4 });
    await R.sorot({ t: /tidak dijual lagi · Barang/ }, { k: 86, w: 'Tidak', w2: H, nama: 'tidak dijual lagi', tepi: 4 });
    await R.klik(b, { k: 87, w: 'Ketik', nama: 'cari retur' }); await R.ketik('tukar', { k: 87, w: 'nama', per: 0.09 }); await R.page.waitForFunction(() => !/Salah kirim/.test(document.querySelector('main').innerText), null, { timeout: 15000 }); await R.jeda(900); await R.diam({ k: 87, w: 'pelanggan,', ...T });
    await R.sorot({ t: /Tukar ukuran \/ model/ }, { k: 87, w: 'alasannya.', w2: H, nama: 'Tukar ukuran / model', tepi: 4 });
    const t = { t: /^Retur · \d pcs$/i }; await R.buka(TAGIHAN); await keY(R, t, 95); await R.diam({ k: 88, w: 0.05, label: 'tagihan lama Winda' });
    await R.sorot({ ...t, naik: 'kartu' }, { k: 88, w: 'bagian', w2: H, nama: 'bagian Retur', tepi: 0 });
    await R.sorot({ t: /^Total tagihan tidak berubah/ }, { k: 89, w: 'Total', w2: H, nama: 'total tagihannya tetap', tepi: 4 });
  },
  // 13. Salah produksi: masuk stok dulu (*).
  s13: async (R) => {
    await retur(R); await R.segmen('13');
    await R.sorot(kg, { k: 90, w: 'gamis', w2: H, nama: 'gamis yang jahitannya lepas', tepi: 0 });
    await R.sorot(mb('Retur Produksi'), { k: 91, w: 'menerimanya,', w2: H, nama: 'Retur Produksi', tepi: 3 });
    await R.sorot(mb('Retur Pelanggan'), { k: 92, w: 'masuk', w2: 'dulu,', nama: 'masuk stok dulu', tepi: 3 });
    await R.sorot(mb('Retur Produksi'), { k: 92, w: 'dikembalikan', w2: H, nama: 'baru ke supplier', tepi: 3 });
    await R.klik(plus(kg), { k: 93, w: '1,', nama: 'tambah', muat: { t: /^1 pcs · 1 item/ } });
    await R.gulir(alasan, 330, { k: 93, w: 'lalu', ms: 400 });
    await R.klik(pil(alasan, 'Barang rusak/cacat'), { k: 93, w: 'rusak/cacat.', nama: 'Barang rusak/cacat', muat: () => R.jeda(400) });
    await R.klik(pil(nasib, 'Kembali ke stok'), { k: 94, w: 'Kembali', nama: 'Kembali ke stok', muat: () => R.jeda(400) });
    await R.klik(PROSES, { k: 95, w: 'Proses', nama: 'Proses Retur', muat: ada(R, { t: 'Konfirmasi Retur' }) }); await R.foto('s13');
    if (process.env.JADI) { await ya(R, 95, 'Ya,'); const j = { t: 'Retur diproses', naik: 2 }; await R.gulir(0, 0, { k: 96, w: 0.05, ms: 450 }); await R.sorot(j, { k: 96, w: 'saat', w2: 'juga,', nama: 'Retur diproses', tepi: 0 }); await R.sorot(mb('Retur Produksi'), { k: 96, w: 'supaya', w2: H, nama: 'lanjut Retur Produksi', tepi: 3 }); }
  },
  // 14. Retur Produksi (*).
  s14: async (R) => {
    const L = '^Gamis Sabrina — M', km = { css: KOTAK, t: new RegExp(L) }, c = { css: 'main input[placeholder^="Cari"]', n: 0 }, al = { css: KOTAK, t: /^Alasan retur/ };
    const nl = di(km, { css: 'input', n: -1 }), RM = btn(/^Retur ke Merek \(1\)/);
    await retur(R); await R.segmen('14');
    await R.klik(mb('Retur Produksi'), { k: 97, w: 'Retur', nama: 'Retur Produksi', muat: ada(R, c, 1500) });
    await R.klik(c, { k: 97, w: 'cari', nama: 'cari barang' }); await R.ketik('Gamis Sabrina', { k: 97, w: 'Gamis', per: 0.045 }); await R.el(km, 15000); await R.jeda(1200); await R.diam({ k: 97, w: 'Sabrina.', ...T });
    await R.sorot(di(km, /^SKU GMSSD1/), { k: 98, w: 'stoknya', w2: 'sudah', nama: 'ada stoknya', tepi: 4 });
    await R.sorot(di(km, /^Merek Naura Daily/), { k: 98, w: 'punya', w2: H, nama: 'sudah punya merek', tepi: 4 });
    await R.sorot([btn('Pre-Order'), btn('Ready Stock')], { k: 99, w: 'saring', w2: H, nama: 'saringan', tepi: 4 });
    await R.klik(di(km, { css: 'button[aria-label^="Tambah qty"]' }), { k: 100, w: '1.', nama: 'tambah', muat: { t: /^Retur ke Merek \(1\)/ } });
    await R.sorot(di(km, { css: 'input', n: -1, naik: 1 }), { k: 101, w: 'Nilai', w2: H, nama: 'nilai per pcs', tepi: 4 });
    await R.sorot(di(km, { css: 'input', n: -1, naik: 1 }), { k: 102, w: 'Ubah', w2: H, nama: 'ubah nilainya', tepi: 4 });
    await R.gulir(al, 380, { k: 103, w: 0.05, ms: 550 });
    await R.klik(pil(al, 'Barang cacat/rusak dari pabrik'), { k: 103, w: 'Barang', nama: 'Barang cacat/rusak dari pabrik', muat: () => R.jeda(400) });
    await R.klik(RM, { k: 104, w: 'Retur', nama: 'Retur ke Merek', muat: ada(R, btn('Ya, Retur ke Merek')) }); await R.teks(400, '.fixed.inset-0');
    await R.sorot(di(SHEET, { t: /^Saldo Naura Daily/, naik: 1 }), { k: 104, w: 'nilainya,', w2: 'lalu', nama: 'nilainya', tepi: 3 }); await R.foto('s14');
    if (process.env.JADI) { const j = { t: /^Retur produksi diproses/i }; await R.klik(btn('Ya, Retur ke Merek'), { k: 104, w: 'Ya,', nama: 'Ya, Retur ke Merek', muat: ada(R, j, 1500) }); await R.gulir(0, 0, { k: 105, w: 0.05, ms: 450 }); await R.sorot({ ...j, naik: 2 }, { k: 105, w: 'berkurang', w2: H, nama: 'Retur produksi diproses', tepi: 0 }); await R.foto('s14b'); }
  },
  // 15. Saldo Merek.
  s15: async (R) => {
    const bp = { css: 'main a', t: /^Biaya Produksi/ }, sm = { css: 'main a', t: /^Saldo Merek/ }, nd = { t: /^Naura Daily/, naik: 'tombol' }, bt = mb('Batalkan');
    const rp = async () => { await R.buka('/admin/retur'); await R.el(mb('Retur Produksi'), 20000); await R.jeda(800); await tap(R, mb('Retur Produksi'), 2500); await lepas(R); await atas(R); };
    await rp(); await R.segmen('15');
    await R.sorot({ t: 'Retur barang ke merek / pabrik', naik: 1 }, { k: 106, w: 'Merek', w2: H, nama: 'Saldo Merek', tepi: 0 });
    await R.klik(R.nav('Akun'), { k: 107, w: 'Akun,', nama: 'Akun', muat: ada(R, bp, 1500) });
    await R.gulir(bp, 420, { k: 107, w: 'Biaya', ms: 300 });
    await R.klik(bp, { k: 107, w: 'Produksi,', nama: 'Biaya Produksi', muat: ada(R, sm, 1200) });
    await R.klik(sm, { k: 107, w: 'Merek,', nama: 'Saldo Merek', muat: ada(R, nd, 1800) });
    await R.klik(nd, { k: 107, w: 'Naura', nama: 'Naura Daily', muat: ada(R, { t: /^Riwayat Saldo$/i }, 1800) });
    await R.sorot({ t: /^Retur produksi Gamis Sabrina/, naik: 2 }, { k: 108, w: 'Rp90.000', w2: H, nama: 'masuk dari retur', tepi: 0 });
    await R.sorot({ t: 'Saldo Saat Ini', naik: 1 }, { k: 109, w: 'Saldonya', w2: H, nama: 'Saldo Saat Ini', tepi: 0 });
    await rp(); await R.diam({ k: 110, w: 0.05, label: 'Retur Produksi' });
    await R.klik(mb('Riwayat'), { k: 110, w: 'Riwayat', nama: 'Riwayat', muat: ada(R, bt, 1200) });
    await R.klik(bt, { k: 110, w: 'Batalkan.', nama: 'Batalkan', muat: ada(R, btn('Ya, Batalkan Retur'), 900) });
    await R.sorot(di(SHEET, { t: 'Kredit ditarik', naik: 1 }), { k: 111, w: 'saldo', w2: H, nama: 'saldo mereknya ditarik', tepi: 4 });
    await R.sorot(di(SHEET, { t: /^Stok varian dikembalikan/ }), { k: 112, w: 'saldonya', w2: H, nama: 'tidak bisa bila sudah terpakai', tepi: 4 });
  },
  // 16. Ringkasan.
  s16: async (R) => {
    await retur(R); await R.segmen('16');
    await R.sorot(kg, { k: 113, w: 'Terima', w2: 'periksa,', nama: 'barangnya', tepi: 0 });
    await R.sorot(mb('Proses Retur'), { k: 113, w: 'catat', w2: H, nama: 'catat returnya', tepi: 3 });
    await R.gulir(nasib, 420, { k: 114, w: 0.02, ms: 500 });
    await R.sorot(pil(nasib, 'Kembali ke stok'), { k: 114, w: 'pilih', w2: H, nama: 'Kembali ke stok', tepi: 3 });
    await R.sorot(pil(nasib, 'Tidak dijual lagi (rusak)'), { k: 115, w: 'pilih', w2: H, nama: 'Tidak dijual lagi (rusak)', tepi: 3 });
    await R.sorot(pil(nasib, 'Kembali ke stok'), { k: 116, w: 'masukkan', w2: 'stok,', nama: 'masuk stok', tepi: 3 });
    await R.gulir(0, 0, { k: 116, w: 'lalu', ms: 400 });
    await R.sorot(mb('Retur Produksi'), { k: 116, w: 'Retur', w2: H, nama: 'Retur Produksi', tepi: 3 });
    titip(R, '16', 'pengganti', { k: 117, w: 0.05, label: 'Buat Pesanan Pengganti' }); sorotTitip(R, 'pengganti', { k: 117, w: 'Buat', w2: H, nama: 'Buat Pesanan Pengganti' });
    await tap(R, mb('Riwayat'), 2500); await atas(R); await R.diam({ k: 118, w: 0.05, label: 'Riwayat' });
    await R.sorot({ t: /stok kembali · Barang rusak/ }, { k: 118, w: 'hari', w2: 'sama,', nama: 'tanggal retur', tepi: 4 });
    await retur(R); await R.diam({ k: 119, w: 0.05, label: 'Retur' }); await R.sorot([mb('Retur Pelanggan'), mb('Retur Produksi')], { k: 119, w: 'Stok', w2: 'jelas.', nama: 'halaman Retur', tepi: 4 });
  },
  /** Coba-coba: U=/admin/… KODE="…" N=1500 */
  node: async (R) => { if (process.env.U) { await R.buka(process.env.U); await R.jeda(1500); } if (process.env.KODE) await new Function('R', 'tb', 'kt', 'tab', 'kolom', 'tap', 'isi', 'nilai', 'lepas', 'cek', 'keY', 'mb', 'di', 'btn', 'plus', 'kg', 'pil', 'alasan', 'PROSES', 'SHEET', `return (async()=>{${process.env.KODE}})()`)(R, tb, kt, tab, kolom, tap, isi, nilai, lepas, cek, keY, mb, di, btn, plus, kg, pil, alasan, PROSES, SHEET); console.log(R.page.url()); await R.foto('js'); await R.teks(+(process.env.N || 1500), process.env.S || 'body'); },
  /** (*) Gamis Sabrina: ready stock, M dan L, 150.000, HPP 90.000, stok 20 per ukuran. */
  siapGamis: async (R) => {
    await R.buka('/admin/products/new'); await R.ketuk(tb('Ready Stok')); await isi(R, kolom('Contoh: Helga Bag'), 'Gamis Sabrina'); await merek(R);
    await R.ketuk(tab('Variasi')); await opsi(R, 'Ukuran', 'M', 'L');
    await R.ketuk(tab('Harga')); await isi(R, kolom('Contoh: 189000'), '150000'); await lepas(R); await tap(R, tb('Harga langsung')); await isi(R, kolom('Harga pokok produksi'), '90000'); await lepas(R); await cek(R, 'g-Harga');
    await R.ketuk(tab('Berat')); await isi(R, kolom('Contoh: 450'), '400'); await R.ketuk(tab('Stok')); await isi(R, kolom('Contoh: 50'), '20'); await lepas(R); await cek(R, 'g-Stok');
    await R.ketuk(tab('Foto')); await foto(R, 'gamis-sabrina'); await cek(R, 'g-Foto'); if (process.env.JADI) await simpanProduk(R, 'g-jadi');
  },
  /** (*) Khimar Sabrina: Open PO, Sage dan Mocca, 80.000. */
  siapKhimar: async (R) => {
    await R.buka('/admin/products/new'); await isi(R, kolom('Contoh: Helga Bag'), 'Khimar Sabrina'); await merek(R); await nilai(R, { css: 'main input[type=date]', n: 1 }, '2026-12-31'); await cek(R, 'k-General');
    await R.ketuk(tab('Variasi')); await opsi(R, 'Warna', 'Sage', 'Mocca');
    await R.ketuk(tab('Harga')); await isi(R, kolom('Contoh: 189000'), '80000'); await lepas(R); await tap(R, tb('Harga langsung')); await isi(R, kolom('Harga pokok produksi'), '45000'); await lepas(R); await cek(R, 'k-Harga');
    await R.ketuk(tab('Berat')); await isi(R, kolom('Contoh: 450'), '200'); await lepas(R); await R.ketuk(tab('Foto')); await foto(R, 'khimar-sabrina'); await cek(R, 'k-Foto'); if (process.env.JADI) await simpanProduk(R, 'k-jadi');
  },
  /** (*) Pelanggan contoh, sandi dibuat acak oleh aplikasi: PELANGGAN="Winda|08990000122552,…". */
  siapPelanggan: async (R) => {
    for (const x of process.env.PELANGGAN.split(',')) {
      const [n, hp] = x.split('|'); await R.buka('/admin/customers'); await R.ketuk({ t: /Tambah Pelanggan/, naik: 'tombol' });
      await isi(R, kolom('Nama lengkap *'), n); await isi(R, kolom('Nomor WhatsApp *'), hp); await R.ketuk(tb('Buat otomatis')); await lepas(R); await cek(R, `pel-${hp.slice(-4)}`);
      await tap(R, { css: 'button', t: 'Simpan', n: -1 }); await R.jeda(3500); await isi(R, { css: 'main input[placeholder^="Cari nama"]' }, hp); await R.jeda(2500); await R.teks(420, 'main');
      console.log(await R.page.evaluate(() => [...document.querySelectorAll('main a')].map((a) => a.getAttribute('href')).filter((h) => /customers|keranjang/.test(h)).join(' ')));
    }
  },
  /** (*) Pesanan manual: PESAN="<id pelanggan>|Gamis Sabrina|M|4;…". */
  siapPesan: async (R) => {
    for (const x of process.env.PESAN.split(';')) {
      const [id, n, v, j] = x.split('|'); await R.buka(`/admin/orders/keranjang/${id}?tambah=1`); await R.jeda(1500);
      await (await R.el({ css: '.fixed input[placeholder^="Cari nama produk"]' })).fill(n); await R.jeda(1800); await R.ketuk({ css: '.fixed button', t: new RegExp(`^${n}`) }); await R.jeda(700);
      const q = R.page.getByLabel(`Qty ${v}`, { exact: true }); if (await q.count()) await q.first().fill(j); else { await R.ketuk({ css: '.fixed button', t: v }); for (let i = 1; i < +j; i++) await R.ketuk({ css: '.fixed button[aria-label="Tambah qty"]' }); await R.ketuk({ css: '.fixed button', t: /^Tambah ke Pesanan/ }); await R.jeda(600); }
      await lepas(R); await cek(R, `ps-${id.slice(0, 4)}`); await R.ketuk({ css: '.fixed button', t: /^(Buat|Tambahkan ke) Pesanan/ }); await R.jeda(4000); await cek(R, `ps2-${id.slice(0, 4)}`); await R.teks(500, 'main');
    }
  },
  /** (*) Buat Tagihan + Kirim semua barang ready: KIRIM="<id>|<alamat, ~ = baris baru>|<kecamatan>|<kode pos>", UTANG=1 = kirim sebelum lunas, YA=1 = diterbitkan. */
  siapKirim: async (R) => {
    R.jawabDialog = true; const p = R.page, [id, al, kec, kp] = process.env.KIRIM.split('|'), lanjut = { css: 'button', t: 'Lanjut' };
    await R.buka(`/admin/orders/keranjang/${id}`); await R.ketuk({ css: 'main button', t: /^Sudah Ready/ }); await R.jeda(600); await p.locator('main input[type=checkbox]').first().click(); await R.jeda(500);
    await R.ketuk({ css: 'button', t: /^Buat Tagihan \+ Kirim/ }); await R.el({ t: /^Total Rp [1-9]/ }, 20000); await R.jeda(800); await cek(R, 'kr1'); await R.ketuk(lanjut); await R.jeda(1500);
    await p.locator('textarea').first().fill(al.replace(/~/g, '\n')); const k = p.locator(`input[placeholder^="Ketik kecamatan"],input[placeholder*="${kec}"]`).first(); await k.click(); await k.pressSequentially(kec, { delay: 40 }); await R.jeda(2500);
    const o = p.locator('button', { hasText: kp }).last(); await o.dispatchEvent('mousedown'); await o.click({ force: true, timeout: 2500 }).catch(() => {}); await R.jeda(5000); await cek(R, 'kr2');
    await p.getByText('Simpan ke alamat tersimpan pembeli').last().click(); if (process.env.UTANG) await p.getByText('Kirim sekarang, tanpa menunggu lunas').last().click(); await R.jeda(700); await R.teks(2500, 'main'); await p.screenshot({ path: `${process.env.REEL}/kr2-penuh.png`, fullPage: true });
    await p.locator('button', { hasText: /^J&T/ }).first().click().catch((e) => console.log(e.message.slice(0, 200))); await R.jeda(900);
    await R.ketuk(lanjut); await R.jeda(2500); await cek(R, 'kr3'); await R.teks(1500, 'main');
    if (process.env.YA) { await R.ketuk({ css: 'button', t: /^Terbitkan Tagihan \+ Kirim/ }); await R.jeda(6000); await cek(R, 'kr4'); console.log(p.url()); await R.teks(900, 'main'); }
  },
  /** (*) Input Resi & Kirim lalu diterima: RESI="<nomor HP>|<resi fiktif>;…". */
  siapResi: async (R) => {
    for (const x of process.env.RESI.split(';')) {
      const [hp, resi] = x.split('|'), p = R.page; await R.buka('/admin/orders?tab=pengiriman&sub=dikemas'); await tap(R, tb('Semua Orderan'), 1500); await p.locator('main input[placeholder^="Cari nama"]').first().fill(hp); await R.jeda(2500);
      await p.locator('main a,main button').filter({ hasText: /^Detail$/ }).first().click(); await R.jeda(3000); if (!(await p.evaluate((h) => document.body.innerText.includes(h), hp))) throw new Error('paket beda');
      await R.ketuk({ css: 'button', t: /^Input Resi & Kirim/ }); await isi(R, { css: '.fixed input[placeholder^="Masukkan nomor resi"]' }, resi); await lepas(R); await R.ketuk({ css: '.fixed button', t: /^(Kirim Sekarang|Simpan|Kirim)/, n: -1 }); await R.jeda(4500); console.log(p.url());
      console.log(await p.evaluate(() => [...document.querySelectorAll('button,a')].filter((e) => e.offsetParent).map((e) => e.innerText.replace(/\n/g, ' ')).slice(-14).join(' | '))); await cek(R, `resi-${hp.slice(-4)}`);
    }
  },
};
