/**
 * Langkah rekam A19 (dijalankan reel.cjs). `sNN` = potongan langkah NN; k = nomor kalimat, w = kata.
 * Klik bertanda (*) mengubah stok Khimar Hanum di toko contoh dan hanya dijalankan sekali, berurutan. Angka tiap tahap: naskah/A19-….md.
 * Tiruan: isi Kartu Stok untuk label yang tidak dimiliki Khimar Hanum (s08c), pilihan gudang (s11), lembar Excel (s14).
 */
const PRODUK = 'faa1c0b7-c4f6-40cc-a903-550dafc9b174', T = { tempat: true };
const cari = { css: 'input[placeholder^="Cari produk, varian"]' }, tab = (t) => ({ css: 'button', t: new RegExp(`^${t}\\s*\\d+$`) });
const kartu = { css: 'article[data-list-anchor]', t: /^Khimar Hanum/ };
const baris = (v) => ({ css: '.divide-y > div', t: new RegExp(`^${v}`), dalam: kartu });
const di = (v, d) => ({ ...(typeof d === 'string' ? { t: d } : d instanceof RegExp ? { t: d } : d), dalam: baris(v) });
const tbl = (v, t) => di(v, { css: 'button,a', t }), bebas = (v) => di(v, /^\d+ ?pcs bebas$/), dipesan = (v) => di(v, /^dipesan \d+$/), keranjang = (v) => di(v, { css: 'a[aria-label="Beli stok"]' });
const tombol = (t) => ({ css: 'button,a', t: t instanceof RegExp ? t : new RegExp(`^${t}$`), n: -1 });
const keY = async (R, d, y) => { await (await R.el(d)).evaluate((e, y) => { const b = e.getBoundingClientRect(); scrollTo(0, scrollY + b.top + b.height / 2 - y); }, y); await R.tenang(); };
const lepas = (R) => R.page.evaluate(() => document.activeElement?.blur());
/** Halaman Stok dengan Khimar Hanum sudah dicari. Bawaan: tab di y 190; `y` = letak nama produknya. */
const stok = async (R, y) => {
  await R.buka('/admin/stok'); await R.el(cari); await R.jeda(700); await (await R.el(cari)).fill('Khimar Hanum'); await R.el(baris('Black'), 20000);
  await R.jeda(900); await R.el(kartu); await lepas(R); await (y ? keY(R, { t: 'Khimar Hanum', dalam: kartu }, y) : keY(R, tab('Ready Stock'), 190));
};
const akun = async (R) => { await R.el({ css: 'main a', t: /^Stok Kelola stok/ }, 20000); };

const PILIH = { css: 'button', t: /^Pilih File Excel/ };
/** Berkas import asli (tiga baris Khimar Hanum): BERKAS=folder berisi x1/ dan x2/. */
const berkas = (R, n) => async () => { await R.page.locator('main input[type="file"]').setInputFiles(`${process.env.REEL}/../x${n}/stok-opname-2026-12-24.xlsx`); };
/** Kartu riwayat opname berlabel `l`. */
const log = (l) => ({ css: 'main ul.space-y-2 > li', t: new RegExp(`^${l} `), n: 0 });
const tutupLaporan = async (R) => { const b = R.page.locator('main button', { hasText: /^Batal$/ }); if (await b.count()) await b.first().click(); await R.el(PILIH); await keY(R, tombol('Export Stok'), 380); };
const lembar = async (R, isi) => { await R.page.evaluate(require('fs').readFileSync(__dirname + '/A19-lembar.js', 'utf8')); await R.page.evaluate((i) => window.__lembar(i), isi ?? null); };
const HANUM = (a = '', b = '', c = '') => [['KHMRE1', 'Khimar Hanum', 'Mocca', 12, 0, 12, a], ['KHMRE2', 'Khimar Hanum', 'Navy', 6, 3, 9, b], ['KHMRE3', 'Khimar Hanum', 'Black', 8, 0, 8, c]];
const SEMUA = [['HJBVL1', 'Hijab Voal', 'Dusty', 3, 1, 4, ''], ['HJBVL2', 'Hijab Voal', 'Sage', 5, 0, 5, ''], ['HJBVL3', 'Hijab Voal', 'Krem', 5, 0, 5, ''], ...HANUM(), ['KHMRA1', 'Khimar Salma', 'Dusty', 23, 7, 30, ''], ['KHMRA2', 'Khimar Salma', 'Black', 29, 1, 30, ''], ['TNKLS1', 'Tunik Alesha', 'Mocca / M', 10, 0, 10, ''], ['TNKLS2', 'Tunik Alesha', 'Mocca / L', 12, 0, 12, ''], ['TNKLS3', 'Tunik Alesha', 'Mocca / XL', 8, 0, 8, '']];
/** Kolom ke-k dari kepala tabel sampai baris `sku` (bawaan: Khimar Hanum Black). */
const sel = (k, sku = 'KHMRE3') => [{ css: `#lembar .baris-kepala [data-k="${k}"]` }, { css: `#lembar [data-sku="${sku}"] [data-k="${k}"]` }];
const PAD = { css: 'input[placeholder^="Scan barcode"]' };
const s = {
  // 1. Kenapa stok harus dicocokkan.
  s01: async (R) => {
    await stok(R, 200); await R.segmen('01');
    await R.sorot(baris('Black'), { k: 1, w: 'web', w2: '10,', nama: 'stok di web', tepi: -2 });
    await R.sorot(bebas('Black'), { k: 1, w: 'rak', w2: -0.05, nama: '10 pcs bebas', tepi: 4 });
    await R.buka(`/admin/orders/ready/${PRODUK}`); await R.ketuk({ t: 'Semua Orderan', naik: 'tombol' }); await R.el({ t: /^Wulan/ }); await R.diam({ k: 2, w: 0.05, label: 'pesanan pelanggan' });
    await R.sorot({ t: /^Wulan/ }, { k: 2, w: 'memesan', w2: -0.05, nama: 'pelanggan yang memesan', tepi: 5 });
    await R.buka('/admin/stok/opname'); await R.diam({ k: 3, w: 'stok', label: 'Stok Opname' });
    await R.sorot({ t: 'Stok Opname via Excel', naik: 'kartu' }, { k: 3, w: 'rutin', w2: -0.05, nama: 'cara mencocokkan stok', tepi: 0 });
    await R.sorot({ t: 'Scan Stok Opname', naik: 'kartu' }, { k: 4, w: 'cocokkan', w2: -0.05, nama: 'Stok Opname', tepi: 2 });
    await R.sorot({ t: /^Hitung fisik di gudang/ }, { k: 5, w: 'menghitung', w2: 'asli,', nama: 'hitung barang asli', tepi: 4 });
    await R.sorot({ t: /^Upload kembali/ }, { k: 5, w: 'membetulkan', w2: -0.05, nama: 'betulkan angka di web', tepi: 4 });
    await stok(R, 200); await R.diam({ k: 6, w: 0.05, label: 'Khimar Hanum' });
    await R.sorot({ t: 'Khimar Hanum', dalam: kartu }, { k: 6, w: 'Khimar', w2: 'Hanum:', nama: 'Khimar Hanum', tepi: 4 });
    await R.sorot([baris('Mocca'), baris('Black')], { k: 6, w: 'Mocca,', w2: -0.05, nama: 'tiga warna', tepi: -2 });
  },
  // 2. Akun › Stok dan ringkasan di atasnya.
  s02: async (R) => {
    await R.buka('/admin/stok/opname'); await R.segmen('02');
    const nilai = (t) => ({ t }), kot = { t: 'Total Nilai Aset Stok', naik: 'kartu' };
    await R.klik(R.nav('Akun'), { k: 7, w: 'Akun', nama: 'Akun', muat: () => akun(R) });
    await R.klik({ css: 'main a', t: /^Stok Kelola stok/ }, { k: 7, w: 'Stok.', nama: 'Stok', muat: { t: 'Total Nilai Aset Stok' } });
    await R.sorot([nilai('Total Nilai Aset Stok'), nilai(/^Rp \d{3}\.\d{3}\.\d{3}$/)], { k: 8, w: 'Total', w2: -0.05, nama: 'Total Nilai Aset Stok', tepi: 4 });
    await R.sorot(nilai(/^Barang milik toko/), { k: 9, w: 'jumlah', w2: -0.05, nama: 'jumlah barang x HPP', tepi: 4 });
    await R.sorot(nilai(/^Termasuk \d+ varian/), { k: 10, w: 'Varian', w2: -0.05, nama: 'varian tanpa HPP', tepi: 4 });
    await R.sorot(nilai(/^Tidak dihitung:/), { k: 11, w: 'Barang', w2: -0.05, nama: 'sudah lunas, belum dikirim', tepi: 4 });
    await R.sorot(kot, { k: 12, w: 'Kartu', w2: -0.05, nama: 'butuh izin', tepi: 0 });
    await R.sorot([{ css: 'main *', t: /^\d+ Produk$/, n: -1 }, { css: 'main *', t: /^\d+ Total Pcs$/, n: -1 }], { k: 13, w: 'jumlah', w2: -0.05, nama: 'Produk, Varian, Total Pcs', tepi: 2 });
  },
  // 3. Tab Ready Stock dan PO Datang.
  s03: async (R) => {
    await R.buka('/admin/stok'); await R.segmen('03'); const g = (n) => ({ css: 'article[data-list-anchor]', t: new RegExp(`^${n}`) });
    await R.gulir(tab('Ready Stock'), 190, { k: 14, w: 0.05, ms: 450 });
    await R.sorot(tab('Ready Stock'), { k: 14, w: 0.75, w2: -0.05, nama: 'Ready Stock', tepi: 2 });
    await R.klik(tab('PO Datang'), { k: 15, w: 'Datang', nama: 'PO Datang', muat: async () => { await R.el(g('Gamis Safira'), 20000); await R.jeda(1200); } });
    await R.sorot(g('Gamis Safira'), { k: 15, w: 'sudah', w2: -0.05, nama: 'barang PO yang sampai', tepi: 0 });
    await R.sorot({ t: /^Barang PO yang sudah datang/ }, { k: 16, w: 'sudah', w2: -0.05, nama: 'sudah punya pemesan', tepi: 4 });
    await R.sorot({ t: /^Datang \d+/, dalam: g('Gamis Safira') }, { k: 17, w: 'Datang', w2: -0.05, nama: 'Datang', tepi: 4 });
    await R.gulir({ t: 'Gamis Aisyah', dalam: g('Gamis Aisyah') }, 380, { k: 18, w: 0.05, ms: 450 });
    await R.sorot({ t: /^Datang \d+/, dalam: g('Gamis Aisyah') }, { k: 18, w: 0.75, w2: -0.05, nama: 'Terkirim', tepi: 4 });
    await R.sorot({ css: '.divide-y > div', n: 1, dalam: g('Gamis Aisyah') }, { k: 19, w: 'masih', w2: 'gudang.', nama: 'sisa di gudang', tepi: -2 });
    await R.sorot(g('Gamis Aisyah'), { k: 19, w: 'Angkanya', w2: -0.05, nama: 'tidak bisa diubah', tepi: 0 });
  },
  // 4. Bebas dan dipesan.
  s04: async (R) => {
    await R.buka('/admin/stok'); await R.ketuk(tab('PO Datang')); await R.jeda(1500); await keY(R, tab('Ready Stock'), 190); await R.segmen('04');
    await R.klik(tab('Ready Stock'), { k: 20, w: 'Stock,', nama: 'Ready Stock', muat: async () => { await R.el(cari); await R.jeda(1500); await keY(R, tab('Ready Stock'), 190); } });
    await R.klik(cari, { k: 20, w: 'ketik', nama: 'kolom pencarian' });
    await R.ketik('Khimar Hanum', { k: 20, w: 'Khimar', per: 0.07 });
    await R.el(baris('Black'), 20000); await R.jeda(1200); await lepas(R); await R.diam({ k: 20, w: 'pencarian.', ...T });
    await R.sorot(bebas('Navy'), { k: 21, w: '7', w2: 'bebas,', nama: '7 pcs bebas', tepi: 4 });
    await R.sorot(dipesan('Navy'), { k: 21, w: 'dan', w2: -0.05, nama: 'dipesan 3', tepi: 4 });
    await R.sorot(bebas('Navy'), { k: 22, w: 'Bebas', w2: -0.05, nama: 'bebas', tepi: 4 });
    await R.sorot(dipesan('Navy'), { k: 23, w: 'Dipesan', w2: -0.05, nama: 'dipesan', tepi: 4 });
    await R.sorot([bebas('Navy'), dipesan('Navy')], { k: 24, w: 'Navy', w2: -0.05, nama: 'total 10 pcs', tepi: 4 });
    await R.sorot(baris('Navy'), { k: 25, w: 'bedanya,', w2: -0.05, nama: 'bebas dan dipesan', tepi: -2 });
    await R.klik({ css: 'a', t: 'Pemesan', dalam: kartu }, { k: 26, w: 'Pemesan.', nama: 'Pemesan', muat: async () => { await R.ketuk({ t: 'Semua Orderan', naik: 'tombol' }); await R.el({ t: /^Wulan/ }); } });
    await R.sorot({ t: /^Wulan/, naik: 'kartu' }, { k: 27, w: 'nama', w2: 'pcs.', nama: 'Wulan, 3 pcs', tepi: 0 });
    await R.klik({ css: 'header a, header button', n: 0 }, { k: 27, w: 'Tutup', nama: 'kembali', aksi: async () => {}, muat: () => stok(R) });
    await R.sorot({ t: /kombinasi nonaktif/, naik: 'kartu' }, { k: 28, w: 'varian', w2: -0.05, nama: 'varian nonaktif', tepi: 0 });
    await R.klik({ t: 'Tampilkan', naik: 'tombol' }, { k: 29, w: 'Tampilkan', nama: 'Tampilkan', muat: async () => { await R.el('Sembunyikan'); await R.jeda(1500); } });
    await R.sorot({ t: /ikut tampil/ }, { k: 29, w: 'varian', w2: -0.05, nama: 'varian nonaktif ikut tampil', tepi: 4 });
  },
  // 5. Tambah 2 Mocca (*).
  s05: async (R) => {
    await stok(R); await cekAngka(R, 'Mocca', 10); await R.segmen('05');
    await R.sorot(baris('Mocca'), { k: 30, w: 'Mocca', w2: -0.05, nama: 'Mocca belum tercatat', tepi: -2 });
    await R.klik(tbl('Mocca', 'Tambah'), { k: 31, w: 'Tambah.', nama: 'Tambah', muat: { css: 'textarea' } });
    await R.klik(qty, { k: 32, w: 'Qty', nama: 'Qty' }); await R.ketik('2', { k: 32, w: '2.', per: 0.1 });
    await R.sorot({ t: /^Stok menjadi: / }, { k: 33, w: 'stok', w2: -0.05, nama: 'stok menjadi 12', tepi: 4 });
    await R.klik({ css: 'textarea' }, { k: 34, w: 'Catatan', nama: 'Catatan' }); await R.ketik('tertinggal di rak belakang', { k: 34, w: 'tertinggal', per: 0.055 });
    await R.sorot({ t: /^Catatan \(wajib\)/ }, { k: 35, w: 'dikosongkan,', w2: -0.05, nama: 'Catatan wajib', tepi: 4 });
  },
  s05b: async (R) => {
    await R.segmen('05', true); R.potong(10);
    await R.klik(tombol('Tambah Stok'), { k: 36, w: 'Stok.', nama: 'Tambah Stok', muat: async () => { await tungguAngka(R, 'Mocca', 12); } });
    await R.sorot(bebas('Mocca'), { k: 36, w: 'Mocca', w2: -0.05, nama: 'Mocca 12 pcs', tepi: 2 });
  },
  s05c: async (R) => { // sesudah Tambah: halaman sempat bergulir, potretnya diganti keadaan yang sama di letak semula
    await cekAngka(R, 'Mocca', 12); await cekAngka(R, 'Black', 10); await keY(R, tab('Ready Stock'), 190); await R.segmen('05', true); const b = R.butir();
    require('fs').writeFileSync(`${process.env.REEL}/05/${b.find((x) => x.no === 10).gambar}`, await R.tenang()); R.potong(11);
    await R.sorot(bebas('Mocca'), { k: 36, w: 'Mocca', w2: -0.05, nama: 'Mocca 12 pcs', tepi: 2 });
  },
  // 6. Kurangi 1 Black (*), lalu coba 99.
  s06: async (R) => {
    await stok(R); await cekAngka(R, 'Mocca', 12); await cekAngka(R, 'Black', 10); await R.segmen('06');
    await R.sorot(baris('Black'), { k: 37, w: 'Black', w2: -0.05, nama: 'Black sobek 1 pcs', tepi: -2 });
    await R.klik(tbl('Black', 'Kurangi'), { k: 38, w: 'Kurangi.', nama: 'Kurangi', muat: { css: 'textarea' } });
    await R.klik(qty, { k: 39, w: 'Isi', nama: 'Qty' }); await R.ketik('1', { k: 39, w: '1,', per: 0.1 });
    await R.klik({ css: 'textarea' }, { k: 39, w: 'catatannya:', nama: 'Catatan' }); await R.ketik('sobek di jahitan', { k: 39, w: 'sobek', per: 0.06 });
  },
  s06b: async (R) => {
    await R.segmen('06', true); R.potong(8);
    await R.klik(tombol('Kurangi Stok'), { k: 40, w: 'Stok.', nama: 'Kurangi Stok', muat: () => tungguAngka(R, 'Black', 9) });
    await R.sorot(bebas('Black'), { k: 40, w: 'Black', w2: -0.05, nama: 'Black 9 pcs', tepi: 2 });
    await R.klik(tbl('Black', 'Kurangi'), { k: 41, w: 'dikurangi', nama: 'Kurangi', muat: { css: 'textarea' } });
    await R.klik(qty, { k: 42, w: 'isi', nama: 'Qty' }); await R.ketik('99', { k: 42, w: '99,', per: 0.12 });
    await (await R.el({ css: 'textarea' })).fill('sobek di jahitan'); await lepas(R); await R.diam({ k: 42, w: 1.9, ...T });
    await R.klik(tombol('Kurangi Stok'), { k: 42, w: 'pesan', nama: 'Kurangi Stok', muat: { t: /^Stok tidak boleh minus/ } });
    await R.sorot({ t: /^Stok tidak boleh minus/ }, { k: 42, w: 'Stok', w2: -0.05, nama: 'Stok tidak boleh minus', tepi: 4 });
  },
  // 7. Kapan jangan pakai Tambah.
  s07: async (R) => {
    await stok(R); await cekAngka(R, 'Black', 9); await R.segmen('07');
    await R.sorot([tbl('Mocca', 'Tambah'), tbl('Mocca', 'Kurangi')], { k: 43, w: 'Tambah', w2: -0.05, nama: 'Tambah dan Kurangi', tepi: 3 });
    await R.sorot({ t: /pcs · ≈ Rp/, dalam: kartu }, { k: 44, w: 'Uang', w2: -0.05, nama: 'uang tidak ikut tercatat', tepi: 4 });
    await R.klik(keranjang('Mocca'), { k: 45, w: 'keranjang', nama: 'ikon keranjang', muat: async () => { await R.el(/^Khimar Hanum/, 20000); await R.jeda(700); } });
    await R.sorot({ css: 'h1', t: /Pembelian Stok/ }, { k: 46, w: 'Pembelian', w2: 'Stok,', nama: 'Pembelian Stok', tepi: 4 });
    await R.sorot({ t: /^Sumber Dana/, naik: 1 }, { k: 46, w: 'uang', w2: -0.05, nama: 'uang keluar dicatat', tepi: 5 });
    await R.buka('/admin/biaya'); await R.el('Barang Keluar'); await R.diam({ k: 47, w: 0.05, label: 'Biaya Operasional' });
    await R.sorot({ t: /^Stok untuk endorse/ }, { k: 47, w: 'endorse,', w2: -0.05, nama: 'endorse, giveaway, sampel', tepi: 4 });
    await R.klik({ css: 'main a', t: /^Barang Keluar/ }, { k: 48, w: 'Keluar', nama: 'Barang Keluar', muat: { t: 'Proses' } });
    await R.sorot({ t: /^Catat barang yang diambil/ }, { k: 49, w: 'Stoknya', w2: -0.05, nama: 'stok berkurang, modal jadi biaya', tepi: 4 });
    await stok(R); await R.diam({ k: 50, w: 0.05, label: 'Stok' });
    await R.sorot([bebas('Navy'), dipesan('Navy')], { k: 50, w: 'laku,', w2: 'sendiri.', nama: 'berkurang sendiri', tepi: 4 });
    await R.sorot(baris('Navy'), { k: 50, w: 'Tidak', w2: -0.05, nama: 'tidak perlu diubah manual', tepi: -2 });
  },
  // 8. Kartu Stok Navy, lalu contoh label lain (tiruan di popup yang sama).
  s08: async (R) => {
    await stok(R); await R.segmen('08');
    await R.sorot(baris('Navy'), { k: 51, w: 'berubah,', w2: 'sebabnya?', nama: 'Navy', tepi: -2 });
    await R.klik(tbl('Navy', 'Kartu'), { k: 51, w: 'Kartu', nama: 'Kartu', muat: { t: 'Saldo Awal' } });
    await R.page.evaluate(() => { const e = [...document.querySelectorAll('p,span,div')].filter((x) => x.innerText?.trim() === 'Saldo Awal').at(-1); let r = e; while (r && !/saldo \d/.test(r.innerText)) r = r.parentElement; while (r.parentElement.children.length < 2) r = r.parentElement; r.parentElement.id = 'kartuisi'; [...r.parentElement.children].forEach((c, i) => c.dataset.no = i); });
    const b = (n) => ({ css: `#kartuisi > [data-no="${n}"]` });
    await R.sorot(b(0), { k: 52, w: 'paling', w2: -0.05, nama: 'catatan terbaru', tepi: 2 });
    await R.sorot({ t: '+10', dalam: b(1) }, { k: 53, w: 'plus', w2: 'masuk,', nama: 'plus = masuk', tepi: 4 });
    await R.sorot({ t: /^[-−]3$/, dalam: b(0) }, { k: 53, w: 'minus', w2: -0.05, nama: 'minus = keluar', tepi: 4 });
    await R.sorot({ t: /^saldo 7$/, dalam: b(0) }, { k: 54, w: 'Saldo', w2: -0.05, nama: 'saldo', tepi: 4 });
    await R.sorot(b(0), { k: 55, w: 'Penjualan', w2: -0.05, nama: 'Penjualan', tepi: 2 });
    await R.sorot(b(1), { k: 56, w: 'Saldo', w2: -0.05, nama: 'Saldo Awal', tepi: 2 });
  },
  s08b: async (R) => { // contoh semua keterangan: tiruan di popup yang sama, judulnya menyebut ini contoh
    await R.segmen('08', true); R.potong(10);
    await R.page.evaluate(() => {
      const L = [['Penyesuaian', 2, 'tertinggal di rak belakang'], ['Pembelian', 20, 'Pembelian Stok'], ['Retur/Batal', 1, 'pesanan dibatalkan'], ['Stok Opname', -1, 'hitung rak depan'], ['Edit Manual', 3, 'diubah dari Edit Produk'], ['Barang Keluar', -1, 'sampel foto'],
        ['Keep Pembeli Umum', -2, 'pesanan tanpa akun'], ['Masuk dari Sisa PO', 4, 'sisa PO jadi stok toko'], ['Pindah ke PO', -3, 'memenuhi pesanan PO'], ['Retur Produksi', -5, 'dikembalikan ke supplier'], ['Batal Barang Keluar', 1, 'sampel tidak jadi dipakai'], ['Lepas Keep Pembeli Umum', 2, 'pesanan tanpa akun ditolak']];
      const a = document.getElementById('kartuisi'), masuk = a.children[1], turun = a.children[0]; let saldo = 10; const S = []; for (const x of [...L].reverse()) S.unshift(saldo += x[1]);
      const R_ = L.map(([n, q, c], i) => {
        const e = masuk.cloneNode(true), d = e.children; e.dataset.no = `c${i}`;
        if (q < 0) { d[0].replaceWith(turun.children[0].cloneNode(true)); d[2].children[0].className = turun.children[2].children[0].className; }
        const [p, w] = d[1].children; p.textContent = n; const k = w.cloneNode(true); k.style.fontSize = '11px'; k.textContent = c; p.after(k); w.textContent = `${24 - Math.floor(i / 2)} Des 2026, ${i % 2 ? '09.15' : '14.40'}`;
        d[2].children[0].textContent = (q > 0 ? '+' : '') + q; d[2].children[1].textContent = `saldo ${S[i]}`; return e;
      });
      for (const c of [...a.children]) c.style.display = 'none'; a.append(...R_);
      const h = [...a.parentElement.querySelectorAll('p')].find((x) => x.innerText.trim() === 'Khimar Hanum'); h.textContent = 'Contoh keterangan di Kartu Stok'; const v = h.nextElementSibling; v.style.fontSize = '12px'; v.textContent = 'Ini contoh, bukan riwayat satu barang';
    });
    const b = (n) => ({ css: `#kartuisi > [data-no="c${n}"]` }), sr = (n, k, w, nama) => R.sorot(b(n), { k, w, w2: -0.05, nama, tepi: 1 });
    await R.diam({ k: 57, w: 0.02, ...T, label: 'contoh keterangan' });
    await sr(0, 57, 0.4, 'Penyesuaian'); await sr(1, 58, 'Pembelian', 'Pembelian'); await sr(2, 59, 'Retur/Batal', 'Retur/Batal'); await sr(3, 60, 'Stok', 'Stok Opname'); await sr(4, 61, 'Edit', 'Edit Manual'); await sr(5, 62, 'Barang', 'Barang Keluar');
    await R.gulir(b(9), 560, { k: 63, w: 0.02, ms: 500 });
    await sr(6, 63, 0.7, 'Keep Pembeli Umum'); await sr(7, 64, 'Masuk', 'Masuk dari Sisa PO'); await sr(8, 65, 'Pindah', 'Pindah ke PO'); await sr(9, 66, 'Retur', 'Retur Produksi');
    await R.gulir(b(11), 700, { k: 67, w: 0.02, ms: 400 });
    await R.sorot([b(10), b(11)], { k: 67, w: 0.6, w2: -0.05, nama: 'diawali Batal atau Lepas', tepi: 1 });
    await R.sorot({ css: '#kartuisi' }, { k: 68, w: 'angka', w2: -0.05, nama: 'periksa dari kartu ini', tepi: 2 });
  },
  // 9. Sebelum mulai menghitung.
  s09: async (R) => {
    await stok(R); await cekAngka(R, 'Black', 9); await R.segmen('09');
    await R.sorot(tombol('Stok Opname'), { k: 69, w: 'pentingnya,', w2: -0.05, nama: 'Stok Opname', tepi: 3 });
    await R.sorot([baris('Mocca'), baris('Black')], { k: 70, w: 'semua', w2: -0.05, nama: 'hitung semua barang', tepi: -2 });
    await R.sorot(dipesan('Navy'), { k: 71, w: 'dipesan', w2: -0.05, nama: 'yang dipesan ikut dihitung', tepi: 3 });
    await R.sorot(baris('Navy'), { k: 72, w: '3', w2: 'Wulan.', nama: '3 pcs milik Wulan', tepi: -2 });
    await R.sorot([bebas('Navy'), dipesan('Navy')], { k: 72, w: 'Selama', w2: -0.05, nama: 'bebas + dipesan', tepi: 4 });
    await R.buka(`/admin/orders/ready/${PRODUK}`); await R.ketuk({ t: 'Semua Orderan', naik: 'tombol' }); await R.el({ t: /^Wulan/ }); await R.diam({ k: 73, w: 0.02, label: 'Pesanan Ready Stock' });
    await R.sorot({ t: /^Sudah Dikirim/, naik: 'tombol' }, { k: 73, w: 'dikirim', w2: -0.05, nama: 'Sudah Dikirim', tepi: 2 });
    await stok(R); await R.diam({ k: 74, w: 0.02, label: 'Stok' });
    await R.sorot([bebas('Mocca'), dipesan('Black')], { k: 74, w: 'supaya', w2: -0.05, nama: 'stok tidak berubah', tepi: 4 });
    await R.sorot(tab('PO Datang'), { k: 75, w: 'PO', w2: 'ikut,', nama: 'PO tidak ikut', tepi: 2 });
    await R.sorot(tab('Ready Stock'), { k: 75, w: 'khusus', w2: -0.05, nama: 'khusus Ready Stock', tepi: 2 });
  },
  // 10. Cara 1: opname di halaman Stok, Navy 10 -> 9 (*).
  s10: async (R) => {
    await stok(R); await cekAngka(R, 'Navy', 7); await R.segmen('10'); const F = (v) => di(v, { css: 'input' });
    await R.sorot([baris('Mocca'), baris('Black')], { k: 76, w: 'cocok', w2: -0.05, nama: 'barang sedikit', tepi: -2 });
    await R.klik(tombol('Stok Opname'), { k: 77, w: 'Opname.', nama: 'Stok Opname', muat: F('Mocca') });
    await R.gulir({ t: 'Khimar Hanum', dalam: kartu }, 175, { k: 78, w: 0.02, ms: 500 });
    await R.sorot([{ t: /^Fisik \(total\)/, dalam: baris('Mocca') }, F('Mocca')], { k: 78, w: 'kolom', w2: -0.05, nama: 'Fisik (total)', tepi: 4 });
    await R.klik(F('Mocca'), { k: 79, w: 'dihitung', nama: 'kotak Mocca' }); await R.ketik('12', { k: 79, w: '12,', per: 0.12 });
    await R.sorot(di('Mocca', /^sesuai$/i), { k: 79, w: 'tulisan', w2: -0.05, nama: 'sesuai', tepi: 4 });
    await R.sorot(di('Navy', /^Sistem:/), { k: 80, w: 'sistem', w2: -0.05, nama: 'sistem 10', tepi: 4 });
    await R.klik(F('Navy'), { k: 81, w: 'cuma', nama: 'Fisik (total)' }); await R.ketik('9', { k: 81, w: '9,', per: 0.12 });
    await R.sorot(di('Navy', /^[-−]1$/), { k: 81, w: 'selisihnya', w2: -0.05, nama: 'minus 1', tepi: 5 });
    await R.sorot(di('Navy', /^Sistem:/), { k: 82, w: 'Kelolify', w2: -0.05, nama: 'dipesan dihitung sistem', tepi: 4 });
    await R.sorot(F('Black'), { k: 83, w: 'Biarkan', w2: -0.05, nama: 'Black dikosongkan', tepi: 3 });
    const c = { css: 'input[placeholder^="Catatan opname"]' };
    await R.klik(c, { k: 84, w: 'Catatan', nama: 'Catatan opname' }); await R.ketik('hitung rak depan', { k: 84, w: 'hitung', per: 0.06 });
    await R.klik(tombol(/^Terapkan Opname/), { k: 85, w: 'Opname,', nama: 'Terapkan Opname', muat: tombol('Ya, Terapkan') });
    await R.foto('ya');
  },
  s10b: async (R) => {
    await R.segmen('10', true); R.potong(18);
    await R.klik(tombol('Ya, Terapkan'), { k: 85, w: 'Terapkan#2', nama: 'Ya, Terapkan', muat: async () => { for (let i = 0; i < 80 && (await angka(R, 'Navy')) !== 6; i++) await R.jeda(250); await cekAngka(R, 'Navy', 6); await R.jeda(1200); await stok(R); } });
    await R.sorot(bebas('Navy'), { k: 86, w: '6', w2: 'bebas,', nama: 'Navy 6 pcs bebas', tepi: 2 });
    await R.sorot(dipesan('Navy'), { k: 86, w: 'pesanan', w2: -0.05, nama: 'pesanan Wulan tetap 3', tepi: 2 });
  },
  s10c: async (R) => {
    await R.segmen('10', true); R.potong(21); const F = (v) => di(v, { css: 'input' });
    await stok(R); await R.ketuk(tombol('Stok Opname')); await R.el(F('Mocca')); await keY(R, tab('Ready Stock'), 190); await (await R.el(F('Mocca'))).fill('12'); await lepas(R); await R.diam({ k: 87, w: 0.02, ...T });
    await R.klik(tombol('Batal Opname'), { k: 87, w: 'Batal', nama: 'Batal Opname', muat: tombol('Stok Opname') });
    await R.sorot(baris('Navy'), { k: 88, w: 'diterapkan,', w2: -0.05, nama: 'sudah diterapkan', tepi: -2 });
    await R.sorot(tombol('Stok Opname'), { k: 89, w: 'hitung', w2: -0.05, nama: 'hitung lagi', tepi: 3 });
  },
  // 11. Cara 2: buat sesi scan (*).
  s11: async (R) => {
    await stok(R); await cekAngka(R, 'Navy', 6); await R.segmen('11'); const nama = { css: 'main input', n: 0 }, pil = (t) => ({ css: 'main button', t: new RegExp(`^${t}$`) });
    await R.sorot([baris('Mocca'), baris('Black')], { k: 90, w: 'Mengetik', w2: -0.05, nama: 'ketik satu per satu', tepi: -2 });
    await R.sorot(di('Mocca', { css: 'a[aria-label="Cetak barcode"]' }), { k: 91, w: 'label', w2: -0.05, nama: 'label barcode', tepi: 4 });
    await R.sorot(di('Mocca', 'KHMRE1'), { k: 92, w: 'barang', w2: -0.05, nama: 'SKU', tepi: 4 });
    await R.sorot(di('Navy', { css: 'a[aria-label="Cetak barcode"]' }), { k: 93, w: 'Cetak', w2: 'Barcode,', nama: 'Cetak Barcode', tepi: 4 });
    await R.klik(R.nav('Akun'), { k: 94, w: 'Akun,', nama: 'Akun', muat: () => akun(R) });
    const so = { css: 'main a', t: /^Stok Opname/ };
    await R.gulir(so, 400, { k: 94, w: 1.6, ms: 450 });
    await R.klik(so, { k: 94, w: 'Opname.', nama: 'Stok Opname', muat: { t: 'Import & Export Stok Opname' } });
    await R.klik({ t: 'Scan Stok Opname', naik: 'tombol' }, { k: 95, w: 'Scan', nama: 'Scan Stok Opname', muat: tombol('Mulai Sesi Scan Baru') });
    await R.klik(tombol('Mulai Sesi Scan Baru'), { k: 95, w: 'Baru.', nama: 'Mulai Sesi Scan Baru', muat: nama });
    await R.gulir({ t: 'Sesi Scan Baru' }, 160, { k: 96, w: 0.02, ms: 400 });
    await R.klik(nama, { k: 96, w: 'sesi,', nama: 'Nama sesi' }); await R.ketik('Rak Khimar', { k: 96, w: 'Rak', per: 0.08 });
    await R.sorot([pil('Seluruh toko'), pil('Per produk')], { k: 97, w: 'Cakupan', w2: -0.05, nama: 'Cakupan', tepi: 4 });
    for (const [c, a, z] of [['Seluruh toko', 'Seluruh', 'toko,'], ['Per merek', 'Per', 'merek,'], ['Per kategori', 'Per#2', 'kategori,'], ['Per produk', 'Per#3', 'produk.']]) await R.sorot(pil(c), { k: 98, w: a, w2: z, nama: c, tepi: 2 });
    await R.klik(pil('Per produk'), { k: 99, w: 'Per', nama: 'Per produk', muat: { css: 'input[placeholder^="Cari produk atau pindai"]' } });
    await R.klik({ css: 'input[placeholder^="Cari produk atau pindai"]' }, { k: 99, w: 'cari', nama: 'cari produk' }); await R.ketik('Khimar Hanum', { k: 99, w: 'Khimar', per: 0.05 });
    const p = { css: 'main button', t: /^Khimar Hanum Naura Daily/ };
    await R.el(p); await R.jeda(600); await R.diam({ k: 99, w: 'Hanum,', ...T });
    await R.klik(p, { k: 99, w: 'produknya.', nama: 'Khimar Hanum' });
  },
  s11b: async (R) => { // gudang cabang: toko contoh tidak punya, jadi pilihannya digambar seperti di layar toko yang punya
    await R.segmen('11', true); R.potong(24);
    await R.page.evaluate(() => {
      const p = [...document.querySelectorAll('main p')].find((x) => x.innerText.trim() === 'Cakupan'), d = document.createElement('div'); d.id = 'gudang'; d.className = 'mt-3';
      d.innerHTML = '<p class="flex items-center gap-1 text-xs font-extrabold text-ink">Gudang yang dihitung</p><div class="mt-1 flex flex-wrap gap-1.5"><button type="button" class="rounded-lg px-2.5 py-2 text-left text-xs font-extrabold bg-neutral-100 text-muted">Semua gudang</button><button type="button" class="rounded-lg px-2.5 py-2 text-left text-xs font-extrabold bg-shopee text-white">Gudang Utama</button><button type="button" class="rounded-lg px-2.5 py-2 text-left text-xs font-extrabold bg-neutral-100 text-muted">Gudang Cabang</button></div>';
      p.before(d);
    });
    await R.diam({ k: 100, w: 0.05, ...T, label: 'pilihan gudang' });
    await R.sorot({ css: '#gudang' }, { k: 100, w: 'Punya', w2: 'cabang?', nama: 'Gudang yang dihitung', tepi: 4 });
    await R.sorot({ css: '#gudang button', n: 1 }, { k: 100, w: 'Pilih', w2: -0.05, nama: 'pilih gudang', tepi: 3 });
    await R.page.evaluate(() => document.getElementById('gudang').remove()); await R.diam({ k: 101, w: 0.02, ...T });
    await R.foto('sesi');
  },
  s11c: async (R) => {
    await R.segmen('11', true); R.potong(28);
    await R.klik(tombol('Mulai Scan'), { k: 101, w: 'Scan.', nama: 'Mulai Scan', muat: async () => { await R.el(PAD, 30000); await R.jeda(1200); } });
  },
  // 12. Scan: Mocca 12, Navy 9 (*). Black sengaja terlewat.
  s12: async (R) => {
    const kt = { css: 'main div.rounded-xl.border-2' }; await R.el(PAD); await keY(R, kt, 220); await R.segmen('12');
    await pindai(R, 'KHMRE1', 1); await R.diam({ k: 102, w: 'pindai', ...T, label: '1 pcs' });
    await R.sorot(kt, { k: 102, w: 'dihitung', w2: -0.05, nama: '1 pindaian = 1 pcs', tepi: 2 });
    for (let i = 2; i <= 12; i++) { await pindai(R, 'KHMRE1', 1); await R.diam({ k: 103, w: +(0.35 + (i - 2) * 0.27).toFixed(2), ...T, label: `${i} pcs` }); }
    await R.sorot(PAD, { k: 104, w: 'alat', w2: 'scanner,', nama: 'alat scanner', tepi: 2 });
    await R.sorot(tombol('Kamera'), { k: 104, w: 'klik', w2: -0.05, nama: 'Kamera', tepi: 2 });
    await R.klik(PAD, { k: 105, w: 'Ketik', nama: 'ketik SKU' }); await R.ketik('KHMRE2', { k: 105, w: 'SKU-nya,', per: 0.08 });
    await R.page.keyboard.press('Enter'); await R.jeda(300); await R.diam({ k: 105, w: 'Enter.', ...T, label: 'Navy 1 pcs' });
    await pindai(R, 'KHMRE2', 9); await R.diam({ k: 106, w: 0.05, ...T, label: 'Navy 10 pcs' });
    await R.sorot(kt, { k: 106, w: 'Kepindai', w2: 'kali?', nama: 'kepindai dua kali', tepi: 2 });
    await R.klik(tombol('Undo'), { k: 106, w: 'Undo', nama: 'Undo' });
    await R.sorot(kt, { k: 107, w: 'Navy', w2: -0.05, nama: 'Navy 9 pcs', tepi: 2 });
    await R.sorot(tombol('Bunyi'), { k: 108, w: 'Bunyi', w2: 'pindaian.', nama: 'Bunyi', tepi: 2 });
    await R.klik(tombol('Bunyi'), { k: 108, w: 'Klik', nama: 'ganti ke Senyap' });
    await R.ketuk(tombol('Senyap')); await R.el({ t: 'Tersinkron' }, 20000);
  },
  s12b: async (R) => {
    await R.segmen('12', true); R.potong(30); const gab = tombol('Gabung & Scan');
    await R.buka('/admin/stok/opname/scan'); await R.el(gab, 20000); await R.jeda(700); await keY(R, gab, 470); await R.diam({ k: 109, w: 0.05, label: 'daftar sesi' });
    await R.sorot({ t: 'Rak Khimar', naik: 'kartu' }, { k: 109, w: 'Buka', w2: -0.05, nama: 'sesi yang sama', tepi: 0 });
    await R.klik(gab, { k: 110, w: 'Scan.', nama: 'Gabung & Scan', muat: async () => { await R.el(PAD, 30000); await R.el({ t: /^Sesi: 21 pcs/ }, 20000); await keY(R, { css: 'main div.rounded-xl.border-2' }, 260); } });
    await R.sorot({ t: /^Sesi: 21 pcs/ }, { k: 110, w: 'Hitungan', w2: -0.05, nama: 'jumlah semua HP', tepi: 3 });
    await R.sorot({ css: 'main span', t: /^Rak Khimar$/ }, { k: 111, w: 'raknya', w2: -0.05, nama: 'bagi raknya', tepi: 3 });
    await R.sorot({ t: 'Tersinkron', naik: 'tombol' }, { k: 112, w: 'Jangan', w2: -0.05, nama: 'Tersinkron', tepi: 3 });
  },
  // 13. Laporan: Black terlewat, dipindai lagi (8), lalu diterapkan (*).
  s13: async (R) => {
    await R.segmen('13'); const chip = (n) => ({ css: 'main div.grid-cols-3 > div', n });
    await R.klik(tombol('Selesai & Lihat Laporan'), { k: 113, w: 'Laporan.', nama: 'Selesai & Lihat Laporan', muat: async () => { await R.el({ t: /^Terhitung \(2\)/ }, 30000); await R.jeda(900); await R.page.evaluate(() => window.scrollTo(0, 0)); } });
    await R.sorot({ css: 'main button', t: /^Terapkan \(/ }, { k: 114, w: 'belum', w2: -0.05, nama: 'belum diterapkan', tepi: 2 });
    await R.sorot({ t: /^Terhitung \(2\)/, naik: 'kartu' }, { k: 115, w: 'Terhitung', w2: -0.05, nama: 'Terhitung', tepi: 0 });
    await R.sorot(chip(1), { k: 116, w: 'Belum', w2: -0.05, nama: 'Belum discan', tepi: 2 });
    await R.sorot(chip(2), { k: 117, w: 'Belum', w2: -0.05, nama: 'Belum terpetakan', tepi: 2 });
  },
  s13a: async (R) => {
    await R.segmen('13', true); R.potong(7);
    await R.gulir({ t: /^Belum discan · sistem bilang ADA/ }, 260, { k: 118, w: 0.05 });
    await R.sorot({ css: 'main label', t: /Black/ }, { k: 118, w: 'Black', w2: -0.05, nama: 'Black belum dipindai', tepi: 2 });
    await R.sorot({ css: 'main label input[type="checkbox"]', n: 0 }, { k: 119, w: 'dicentang,', w2: -0.05, nama: 'jangan dicentang', tepi: 6 });
    await R.foto('laporan');
  },
  s13b: async (R) => {
    await R.segmen('13', true); R.potong(10); const kt = { css: 'main div.rounded-xl.border-2' };
    await R.sorot({ t: /^Bisa berarti habis/ }, { k: 120, w: 'Centang', w2: -0.05, nama: 'hanya yang habis', tepi: 4 });
    await R.klik(tombol('Lanjut Scan'), { k: 121, w: 'Scan,', nama: 'Lanjut Scan', muat: async () => { await R.el(PAD, 30000); await R.el({ t: /^Sesi: 21 pcs/ }, 20000); await keY(R, kt, 220); } });
    for (let i = 1; i <= 8; i++) { await pindai(R, 'KHMRE3', 1); await R.diam({ k: 121, w: +(1.95 + (i - 1) * 0.2).toFixed(2), ...T, label: `Black ${i} pcs` }); }
    await R.sorot(kt, { k: 122, w: 'Hasilnya', w2: '9.', nama: 'Black 8 pcs', tepi: 2 });
    await R.el({ t: 'Tersinkron' }, 20000); await keY(R, kt, 220); await R.diam({ k: 122, w: 'Berarti', ...T, label: 'tersinkron' });
    await R.klik(tombol('Selesai & Lihat Laporan'), { k: 123, w: 'laporannya', nama: 'buka laporannya', muat: async () => { await R.el({ t: /^Terhitung \(3\)/ }, 30000); await R.jeda(900); await R.page.evaluate(() => window.scrollTo(0, 0)); } });
    const li = (v) => ({ css: 'main li', t: new RegExp(`^Khimar Hanum · ${v}`) });
    await R.sorot([li('Mocca'), li('Navy')], { k: 123, w: 'Mocca', w2: -0.05, nama: 'Mocca dan Navy cocok', tepi: 2 });
    await R.sorot({ css: 'main div.grid-cols-3 > div', n: 2 }, { k: 124, w: 'SKU', w2: -0.05, nama: 'SKU asing', tepi: 2 });
    await R.foto('laporan2');
  },
  s13c: async (R) => { // Terapkan (*): Black 9 → 8
    await R.segmen('13', true); R.potong(25);
    await R.klik({ css: 'main button', t: /^Terapkan \(1 varian\)/ }, { k: 125, w: 'Terapkan,', nama: 'Terapkan', muat: { t: 'Terapkan opname ini?' } });
    await R.klik(tombol('Ya, terapkan'), { k: 125, w: 'terapkan#2', nama: 'Ya, terapkan', muat: { t: 'Opname diterapkan' } });
    await stok(R); await cekAngka(R, 'Black', 8); await R.diam({ k: 126, w: 0.05, label: 'halaman Stok' });
    await R.sorot(bebas('Black'), { k: 126, w: '8,', w2: -0.05, nama: 'Black 8 pcs', tepi: 4 });
  },
  // 14. Lewat Excel. Lembar Excel digambar di atas halaman (A19-lembar.js); berkas yang diunggah asli.
  s14: async (R) => {
    await stok(R); await R.segmen('14');
    await R.sorot({ css: 'main a', t: /^Import \/ Export Stok Opname/ }, { k: 127, w: 'ketiga', w2: 'cocok', nama: 'cara ketiga, lewat Excel', tepi: 2 });
    await R.klik(R.nav('Akun'), { k: 128, w: 0.2, nama: 'Akun', muat: async () => { await akun(R); await keY(R, { css: 'main a', t: /^Stok Opname/ }, 420); } });
    await R.klik({ css: 'main a', t: /^Stok Opname/ }, { k: 128, w: 1.2, nama: 'Stok Opname', muat: { t: 'Scan Stok Opname' } });
    await R.klik({ css: 'main a', t: /^Import & Export Stok Opname/ }, { k: 128, w: 'Export', nama: 'Import & Export Stok Opname', muat: async () => { await R.el(tombol('Export Stok'), 30000); await R.jeda(1500); await keY(R, tombol('Export Stok'), 380); } });
    await R.klik(tombol('Export Stok'), { k: 129, w: 'Stok', nama: 'Export Stok', aksi: async (h) => { const [d] = await Promise.all([R.page.waitForEvent('download', { timeout: 60000 }), h.click()]); await d.saveAs(process.env.REEL + '/export.xlsx'); console.log('  unduhan', d.suggestedFilename()); } });
    await R.foto('excel');
  },
  s14b: async (R) => {
    await tutupLaporan(R); await R.segmen('14', true); R.potong(7); await lembar(R, SEMUA);
    await R.diam({ k: 130, w: 'filenya.', label: 'berkas dibuka' });
    await R.sorot(sel(0), { k: 130, w: 'Ada', w2: 'SKU,', nama: 'SKU', tepi: 0 });
    await R.sorot([...sel(1), ...sel(2)], { k: 130, w: 'nama', w2: 'varian,', nama: 'nama produk dan varian', tepi: 0 });
    await R.sorot(sel(5), { k: 130, w: 'stok', w2: -0.05, nama: 'stok sistem', tepi: 0 });
    await R.sorot(sel(6, 'KHMRE3'), { k: 131, w: 'kolom', w2: -0.05, nama: 'Stok Fisik', tepi: 0 });
    await R.sorot(sel(0, 'KHMRE3'), { k: 132, w: 'Kolom', w2: -0.05, nama: 'jangan ubah SKU', tepi: 0 });
    await R.sorot([{ css: '#lembar [data-sku="HJBVL1"]' }, { css: '#lembar [data-sku="HJBVL3"]' }], { k: 133, w: 'baris', w2: 'tidak', nama: 'hapus baris lain', tepi: 0 });
    await lembar(R, HANUM()); await R.diam({ k: 133, w: 'dihitung.', ...T, label: 'baris lain dihapus' });
    await R.sorot(sel(6, 'KHMRE3'), { k: 134, w: 'tulis', w2: '0.', nama: 'habis tulis 0', tepi: 0 });
    await R.sorot({ css: '#lembar [data-sku="KHMRE3"] [data-k="6"]' }, { k: 134, w: 'Jangan', w2: -0.05, nama: 'jangan kosong', tepi: 0 });
    await lembar(R, HANUM(11)); await R.diam({ k: 135, w: '11,', ...T, label: 'Mocca 11' });
    await lembar(R, HANUM(11, 9)); await R.diam({ k: 135, w: '9,', ...T, label: 'Navy 9' });
    await R.sorot({ css: '#lembar [data-sku="KHMRE3"] [data-k="6"]' }, { k: 135, w: 'Black', w2: -0.05, nama: 'Black kosong', tepi: 0 });
    await lembar(R); await R.diam({ k: 136, w: 'lalu', label: 'kembali ke halaman' });
    await R.klik(PILIH, { k: 136, w: 'Excel', nama: 'Pilih File Excel untuk Import', aksi: berkas(R, 1), muat: async () => { await R.el({ t: /^Hasil pemeriksaan/ }, 40000); await keY(R, { t: /^Hasil pemeriksaan/ }, 200); } });
    await R.foto('periksa');
  },
  s14c: async (R) => {
    await R.segmen('14', true); R.potong(22); const br = (n) => ({ css: 'main div.max-h-56 > div', n });
    await R.sorot({ t: /^Belum ada yang disimpan/ }, { k: 137, w: 'Hasil', w2: -0.05, nama: 'belum disimpan', tepi: 3 });
    await R.sorot(br(0), { k: 138, w: 'Mocca', w2: -0.05, nama: 'Mocca: Ubah', tepi: 2 });
    await R.sorot(br(1), { k: 139, w: 'Navy', w2: -0.05, nama: 'Navy: Lewati', tepi: 2 });
    await R.sorot(br(2), { k: 140, w: 'Black', w2: -0.05, nama: 'Black: Error', tepi: 2 });
    await tutupLaporan(R); await lembar(R, HANUM(11, 9)); await R.diam({ k: 141, w: 0.55, label: 'berkas dibuka lagi' });
    await R.sorot({ css: '#lembar [data-sku="KHMRE3"] [data-k="6"]' }, { k: 141, w: 'isi', w2: '8,', nama: 'isi Black', tepi: 0 });
    await lembar(R, HANUM(11, 9, 8)); await R.diam({ k: 141, w: '8,', ...T, label: 'Black 8' });
    await lembar(R); await R.diam({ k: 141, w: 'lalu', label: 'kembali ke halaman' });
    await R.klik(PILIH, { k: 141, w: 'filenya', nama: 'Pilih File Excel untuk Import', aksi: berkas(R, 2), muat: async () => { await R.el({ t: /^Hasil pemeriksaan/ }, 40000); await keY(R, { t: /^Hasil pemeriksaan/ }, 200); } });
    await R.foto('periksa2');
  },
  s14d: async (R) => { // Terapkan import (*): Mocca 12 → 11
    await R.segmen('14', true); R.potong(31);
    await R.sorot({ css: 'main div.max-h-56' }, { k: 142, w: 'Kalau', w2: 'benar,', nama: 'sudah benar', tepi: 2 });
    await R.klik({ css: 'main button', t: /^Terapkan \(1\)/ }, { k: 142, w: 'Terapkan.', nama: 'Terapkan', muat: { t: /^Hasil import/ } });
    await stok(R); await cekAngka(R, 'Mocca', 11); await R.diam({ k: 142, w: 'Mocca', label: 'halaman Stok' });
    await R.sorot(bebas('Mocca'), { k: 142, w: '11', w2: -0.05, nama: 'Mocca 11 pcs', tepi: 4 });
  },
  // 15. Riwayat dan Batalkan Import (*): Mocca 11 → 12.
  s15: async (R) => {
    await stok(R); await cekAngka(R, 'Mocca', 11); await R.segmen('15');
    await R.sorot(baris('Mocca'), { k: 143, w: 'Mocca', w2: -0.05, nama: 'Mocca kurang 1', tepi: 0 });
    await R.buka('/admin/stok/opname'); await R.el(log('Import'), 30000); await R.jeda(1200); await keY(R, { t: /^Riwayat Import, Export/ }, 170);
    await R.diam({ k: 144, w: 'Lihat', label: 'riwayat' }); const chip = (l, t) => ({ css: 'span.rounded-full', t: new RegExp(`^${t}$`), dalam: log(l) });
    await R.sorot(chip('Import', 'Import'), { k: 145, w: 'Label', w2: 'Excel,', nama: 'label Import', tepi: 3 });
    await R.sorot(chip('Scan Opname', 'Scan Opname'), { k: 145, w: 'Scan', w2: -0.05, nama: 'label Scan Opname', tepi: 3 });
    await R.sorot(log('Export'), { k: 146, w: 'Export', w2: -0.05, nama: 'Export hanya catatan', tepi: 2 });
    await R.sorot(chip('Import', 'Diterapkan'), { k: 147, w: 'Diterapkan', w2: -0.05, nama: 'Diterapkan', tepi: 3 });
    await R.foto('riwayat');
  },
  s15b: async (R) => {
    await R.segmen('15', true); R.potong(8); const chip = (l, t) => ({ css: 'span.rounded-full', t: new RegExp(`^${t}$`), dalam: log(l) });
    await R.klik({ css: 'button', t: /^Batalkan Import/, dalam: log('Import') }, { k: 148, w: 'Import,', nama: 'Batalkan Import', muat: { t: 'Batalkan Import?' } });
    await R.klik(tombol('Ya, Batalkan'), { k: 148, w: 'Batalkan#2', nama: 'Ya, Batalkan', muat: async () => { await R.el(chip('Import', 'Dibatalkan'), 30000); await R.jeda(900); } });
    await stok(R); await cekAngka(R, 'Mocca', 12); await R.diam({ k: 149, w: 0.05, label: 'halaman Stok' });
    await R.sorot(bebas('Mocca'), { k: 149, w: 'kembali', w2: '12,', nama: 'Mocca 12 pcs', tepi: 4 });
    await R.buka('/admin/stok/opname'); await R.el(log('Import'), 30000); await R.jeda(1200); await keY(R, { t: /^Riwayat Import, Export/ }, 170);
    await R.diam({ k: 149, w: 'dan', label: 'riwayat' });
    await R.sorot(chip('Import', 'Dibatalkan'), { k: 149, w: 'labelnya', w2: -0.05, nama: 'Dibatalkan', tepi: 3 });
    await R.klik({ css: 'button', t: /^Batalkan Opname/, dalam: log('Scan Opname') }, { k: 150, w: 'Opname', nama: 'Batalkan Opname', muat: { t: 'Batalkan Opname?' } });
    await R.sorot({ t: /^Bila ada varian yang stoknya/ }, { k: 151, w: 'stoknya', w2: -0.05, nama: 'pembatalan ditolak', tepi: 2 });
    await R.ketuk({ css: 'div.fixed button', t: /^Batal$/ });
  },
  // 16. Laporan Stok Opname.
  s16: async (R) => {
    await R.buka('/admin/stok/opname'); await R.el(log('Import'), 30000); await R.jeda(1200); await keY(R, { t: /^Riwayat Import, Export/ }, 170); await R.segmen('16');
    await R.sorot(log('Scan Opname'), { k: 152, w: 'kerugian', w2: 'hilang?', nama: 'barang yang hilang', tepi: 0 });
    await R.klik(R.nav('Akun'), { k: 152, w: 'laporannya.', nama: 'Akun', muat: async () => { await akun(R); await keY(R, { css: 'main a', t: /^Laporan/ }, 400); } });
    await R.klik({ css: 'main a', t: /^Laporan/ }, { k: 153, w: 'Laporan,', nama: 'Laporan', muat: async () => { await R.el({ css: 'main a', t: /^Laporan Stok Opname/, n: -1 }, 30000); await R.jeda(900); await keY(R, { css: 'main a', t: /^Laporan Stok Opname/, n: -1 }, 400); } });
    await R.klik({ css: 'main a', t: /^Laporan Stok Opname/, n: -1 }, { k: 153, w: 'Opname.', nama: 'Laporan Stok Opname', muat: async () => { await R.el({ t: /^selisih kurang$/i }, 30000); await R.el({ t: 'Rak Khimar' }, 30000); await R.jeda(900); await keY(R, { t: /^selisih kurang$/i }, 210); } });
    await R.foto('lap');
    for (const [k, n] of [[154, 'Selisih Kurang'], [155, 'Selisih Lebih']]) await R.sorot({ css: 'main div', t: new RegExp(`^${n}\\s+\\d pcs`, 'i'), n: -1 }, { k, w: 'Selisih', w2: -0.05, nama: n, tepi: 0 });
    await R.sorot({ css: 'main div', t: /^masuk laba rugi\s+−Rp/i, n: -1 }, { k: 156, w: 'Nilainya', w2: -0.05, nama: 'Masuk Laba Rugi', tepi: 0 });
    const scan = { css: 'main li button[aria-expanded]', t: /Rak Khimar/ };
    await R.gulir(scan, 330, { k: 157, w: 0.05 });
    await R.klik(scan, { k: 157, w: 'opname', nama: 'opname Rak Khimar', muat: { t: /^Menampilkan 1 dari 1/ } });
    await R.sorot({ css: 'main li li', t: /Black/ }, { k: 157, w: 'selisih', w2: -0.05, nama: 'selisih Black', tepi: 0 });
    await R.sorot({ css: 'main li li p.shrink-0', t: /−1 pcs/ }, { k: 158, w: 'sering', w2: -0.05, nama: 'sering kurang', tepi: 4 });
  },
  // 17. Ringkasan tiga cara.
  s17: async (R) => {
    const menu = async () => { await R.buka('/admin/stok-opname'); await R.el({ t: 'Scan Stok Opname' }, 20000); await R.jeda(700); };
    const X = { css: 'main a', t: /^Import & Export Stok Opname/ }, Y = { css: 'main a', t: /^Scan Stok Opname/ };
    await menu(); await R.segmen('17');
    await R.sorot([X, Y], { k: 159, w: 'cara', w2: -0.05, nama: 'cara yang dipakai', tepi: 0 });
    await stok(R); await R.diam({ k: 160, w: 0.05, label: 'halaman Stok' });
    await R.sorot(tombol('Stok Opname'), { k: 160, w: 'hitung', w2: -0.05, nama: 'halaman Stok', tepi: 2 });
    await menu(); await R.diam({ k: 161, w: 0.05, label: 'menu Stok Opname' });
    await R.sorot(Y, { k: 161, w: 'sudah', w2: -0.05, nama: 'pakai scan', tepi: 0 });
    await R.sorot(X, { k: 162, w: 'Hitungannya', w2: -0.05, nama: 'lewat Excel', tepi: 0 });
    await stok(R); await R.diam({ k: 163, w: 0.05, label: 'halaman Stok' });
    await R.sorot([{ t: 'Khimar Hanum', dalam: kartu }, baris('Mocca')], { k: 163, w: 'barang', w2: 'sekali,', nama: 'barang laris', tepi: 0 });
    await R.sorot(tab('Ready Stock'), { k: 163, w: 'semua', w2: -0.05, nama: 'semua barang', tepi: 0 });
    await R.sorot(tombol('Stok Opname'), { k: 164, w: 'Mulai', w2: 'ini.', nama: 'mulai hari ini', tepi: 2 });
  },
};
// Isian Qty di popup; angka bebas suatu varian (dibaca dari kartunya).
const qty = { css: 'input[placeholder="0"]' };
const angka = async (R, v) => Number(/(\d+) ?pcs bebas/.exec((await (await R.el(baris(v))).innerText()).replace(/\s+/g, ' '))[1]);
const cekAngka = async (R, v, n) => { const a = await angka(R, v); if (a !== n) throw new Error(`${v} ${a}, seharusnya ${n}`); };
const tungguAngka = async (R, v, n) => { for (let i = 0; i < 80; i++) { if (await angka(R, v).catch(() => 0) === n && !(await R.page.locator('textarea').count())) { await R.jeda(700); await keY(R, tab('Ready Stock'), 190); return; } await R.jeda(250); } throw new Error(`${v} belum ${n}`); };
const pindai = async (R, sku, n) => { const i = await R.el(PAD); for (let j = 0; j < n; j++) { await i.fill(sku); await i.press('Enter'); await R.jeda(160); } };
module.exports = s;
