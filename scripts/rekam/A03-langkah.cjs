/**
 * Langkah rekam A03 (dijalankan reel.cjs). Nama `sNN…` = di kamera, `siap…` = di luar kamera. k = nomor kalimat, w = kata.
 * Klik bertanda (*) mengubah data toko contoh dan hanya bisa direkam sekali untuk satu set data contoh.
 */
const PO = '/admin/orders/po/bbe424d8-c7b0-4d7c-a2c7-e9ca01455578';
const PRODUKSI = '/admin/orders/produksi/bbe424d8-c7b0-4d7c-a2c7-e9ca01455578';
const PAKET = '/admin/orders/pengiriman/e7158fcc-b59b-4467-876e-99ffcb68eaee';
const RINA = 'fa65358e-68f7-412e-8790-57ee334fca08', SARI = '7d329ad7-7a08-429e-bf69-f1331752f18c', DEWI = '0b6e7998-25ed-4417-b49c-1b206c002873';
module.exports = {
  lihat: async (R) => { // melihat halaman tanpa merekam: LIHAT="nama=/admin/…,nama2=/admin/…"
    for (const [n, u] of (process.env.LIHAT || 'produk=/admin/products').split(',').map((x) => x.split('='))) { await R.buka(u); await R.foto(`lihat-${n}`); }
  },

  // 1. Open PO: PreOrder, rekap per pelanggan, pesanan manual Sari (k10–k18).
  s01a: async (R) => {
    const { nav, btn, kartu } = R;
    await R.buka('/admin/products'); await R.segmen('01');
    await R.klik(nav('PreOrder'), { k: 10, w: 'PreOrder', nama: 'PreOrder', muat: 'Tutup PO terlama' });
    await R.sorot(btn('Open PO'), { k: 10, w: 'Open', w2: 'PO', nama: 'Open PO' });
    await R.klik({ t: 'Gamis Aisyah', naik: 'kartu' }, { k: 11, w: 'produknya', nama: 'Gamis Aisyah', muat: 'Rekap Per Varian' });
    await R.klik(btn('Rekap Per Pelanggan'), { k: 11, w: 'Pelanggan', nama: 'Rekap Per Pelanggan', muat: 'Rina' });
    await R.gulir(kartu('Rina'), 470, { k: 12, w: 0.05 });
    await R.sorot(kartu('Rina'), { k: 12, w: 'siapa', w2: -0.1, nama: 'pesanan Rina' });
    await R.klik(btn('Tambah Pesanan Manual'), { k: 14, w: 'Manual', nama: 'Tambah Pesanan Manual', muat: 'Budi' });
    await R.klik(btn('Sari'), { k: 14, w: 'Sari', nama: 'Sari', muat: 'Tambah / Pilih Varian' });
    await R.klik(btn('Tambah / Pilih Varian'), { k: 15, w: 'Varian', nama: 'Tambah / Pilih Varian', muat: 'Mocca' });
    await R.klik(btn('Mocca'), { k: 15, w: 'warna', nama: 'Mocca' });
    await R.klik(btn('M'), { k: 15, w: 'ukurannya', nama: 'M' });
  },
  s01b: async (R) => {
    const { btn } = R; await R.segmen('01', true);
    await R.sorot(['Jumlah', { css: 'button[aria-label="Tambah"]' }], { k: 16, w: 'Isi', w2: 'jumlahnya', nama: 'Jumlah', tepi: 6 });
    await R.klik(btn(/^Tambah ke Pesanan/), { k: 16, w: 'Pesanan', nama: 'Tambah ke Pesanan', muat: 'Rp 185.000/pcs' });
    await R.klik(btn('Buat Pesanan'), { k: 17, w: 'Pesanan', nama: 'Buat Pesanan', muat: () => R.el({ css: 'main *', t: '3 pcs' }, 30000) }); // (*)
  },
  s01c: async (R) => {
    const { btn, kartu, nav } = R; await R.segmen('01', true);
    await R.gulir(kartu('Sari'), 500, { k: 17, w: 2.3, ms: 400 });
    await R.sorot(kartu('Sari'), { k: 17, w: 'Sari', w2: -0.1, nama: 'pesanan Sari' });
  },
  s01d: async (R) => {
    const { btn, nav, page } = R; await R.segmen('01', true); R.potong(18);
    await R.buka('/admin/preorder'); await R.ketuk({ t: 'Gamis Aisyah', naik: 'kartu' }); await R.el('Rekap Per Varian'); await R.ketuk(btn('Rekap Per Pelanggan'));
    await R.klik({ css: 'button[aria-label="Kembali"], a[aria-label="Kembali"]' }, { k: 18, w: 'terdaftar', nama: 'Kembali', muat: async () => { await R.el('Tutup PO terlama'); await page.reload(); await R.el('2 reseller · 3 pcs', 20000); } });
    await R.klik(nav('Akun'), { k: 18, w: 'Akun', nama: 'Akun', muat: 'admin@tokocontoh.id' });
    await R.sorot({ t: 'Pelanggan', naik: 'tombol' }, { k: 18, w: 'bagian', w2: -0.1, nama: 'Pelanggan' });
  },

  // Pesanan Dewi 2 Mocca M (sesudah Sari, supaya Sari dapat duluan) dicatat di luar kamera. (*)
  siap02: async (R) => {
    const { btn, page } = R; await R.buka(PO); await R.ketuk(btn('Rekap Per Pelanggan')); await R.ketuk(btn('Tambah Pesanan Manual'));
    await R.ketuk(btn('Dewi')); await R.ketuk(btn('Tambah / Pilih Varian')); await R.ketuk(btn('Mocca')); await R.ketuk(btn('M'));
    await R.ketuk({ css: 'button[aria-label="Tambah"]' }); await R.ketuk(btn(/^Tambah ke Pesanan/)); await R.foto('siap02-a');
    await R.ketuk(btn('Buat Pesanan')); await R.el({ css: 'main *', t: '5 pcs' }, 30000); await R.tenang(); await R.foto('siap02-b');
  },
  // 2. Closed PO: tanggal tutup, Tutup PO, Closed PO, Edit, pesanan susulan (k22–k27).
  s02a: async (R) => {
    const { btn, kartu } = R;
    await R.buka('/admin/preorder'); await R.segmen('02');
    await R.sorot({ t: 'Tutup PO: 31 Des 2026' }, { k: 22, w: 'sehari', w2: -0.1, nama: 'Tutup PO: 31 Des 2026', tepi: 5 });
    await R.klik({ css: 'main button', t: 'Tutup PO' }, { k: 23, w: 'PO', nama: 'Tutup PO', muat: 'Yang akan terjadi:' });
    await R.sorot({ t: 'Yang akan terjadi:', naik: 'kartu' }, { k: 24, w: 'Baca', w2: 'keterangannya', nama: 'Yang akan terjadi' });
  },
  s02b: async (R) => {
    const { btn } = R; await R.segmen('02', true);
    await R.klik(btn('Ya, Tutup PO'), { k: 24, w: 'PO', nama: 'Ya, Tutup PO', muat: async () => { for (let i = 0; i < 60 && (await R.page.evaluate(() => /Yang akan terjadi/.test(document.body.innerText))); i++) await R.jeda(250); } }); // (*)
  },
  s02c: async (R) => {
    const { btn, kartu } = R; await R.segmen('02', true); R.potong(6);
    await R.klik(btn('Closed PO'), { k: 25, w: 'PO', nama: 'Closed PO', muat: 'Gamis Aisyah' });
    await R.klik({ t: 'Gamis Aisyah', naik: 'kartu' }, { k: 26, w: 'mengoreksi', nama: 'Gamis Aisyah', muat: 'Rekap Per Varian' });
    await R.klik(btn('Rekap Per Pelanggan'), { k: 26, w: 'Pelanggan', nama: 'Rekap Per Pelanggan', muat: 'Rina' });
  },
  s02d: async (R) => {
    const { btn, kartu } = R; await R.segmen('02', true); R.potong(9);
    await R.gulir(btn('Tambah Pesanan Manual'), 330, { k: 26, w: 3.2, ms: 500 });
  },
  s02e: async (R) => { // lembar Edit hanya dilihat, lalu ditutup dengan Batal
    const { btn } = R; await R.segmen('02', true); R.potong(10);
    if (await R.page.evaluate(() => /Edit Pesanan/.test(document.body.innerText))) await R.ketuk(btn('Batal'));
    await R.klik(btn('Edit'), { k: 26, w: 'Edit', nama: 'Edit', muat: 'Edit Pesanan' });
    await R.klik(btn('Batal'), { k: 27, w: 'susulan', nama: 'Batal', muat: async () => { for (let i = 0; i < 20 && (await R.page.evaluate(() => /Edit Pesanan/.test(document.body.innerText))); i++) await R.jeda(150); } });
    await R.sorot(btn('Tambah Pesanan Manual'), { k: 27, w: 'Tambah', w2: -0.05, nama: 'Tambah Pesanan Manual' });
  },

  // 3. Tagihan DP: contoh tagihannya, saklar Wajib DP di formulir produk (dilihat saja, tidak disimpan), daftar Tagihan (k30–k35).
  s03a: async (R) => {
    const { kartu } = R; await R.buka(`/admin/invoices/reseller/${RINA}`); await R.segmen('03');
    await R.sorot(kartu('Tagihan DP Gamis Aisyah'), { k: 30, w: 'Tagihan', w2: -0.05, nama: 'Tagihan DP Gamis Aisyah' });
    await R.buka('/admin/products/new'); await R.diam({ k: 31, w: 'satu', label: 'Tambah Produk' });
    await R.gulir({ t: 'Wajib DP' }, 400, { k: 32, w: 0.0, ms: 600 });
    await R.klik({ css: 'button[aria-label="Wajib DP"]' }, { k: 32, w: 'DP', nama: 'Wajib DP', muat: { css: 'input[placeholder="Contoh: 50000"]' } });
  },
  s03b: async (R) => {
    const { kartu, nav, page } = R; await R.segmen('03', true); R.potong(6);
    await (await R.el({ css: 'input[placeholder="Contoh: 50000"]' })).focus(); await R.ketik('50000', { k: 32, w: 'membuat', per: 0.1 });
    await R.buka('/admin/invoices'); await R.diam({ k: 33, w: 0, label: 'Tagihan' });
    await R.sorot([kartu('Dewi'), kartu('Rina'), kartu('Sari')], { k: 33, w: 'semua', w2: 'pemesan', nama: 'tagihan semua pemesan', tepi: 6 });
    await R.sorot({ t: /^Tagihan DP 1 ?belum lunas$/ }, { k: 34, w: 'belum', w2: 'DP', nama: 'Tagihan DP belum lunas', tepi: 2 });
    await R.sorot(nav('Tagihan'), { k: 34, w: 'menu', w2: -0.05, nama: 'Tagihan' });
  },
  // DP Rina, Sari, Dewi dicatat lunas di luar kamera (Transfer, rekening contoh). (*)
  siap03: async (R) => {
    const { btn, page } = R;
    for (const [n, id] of [['Rina', RINA], ['Sari', SARI], ['Dewi', DEWI]]) {
      await R.buka(`/admin/invoices/reseller/${id}`); await R.ketuk(btn('Lihat detail & aksi')); await R.el({ css: 'button', t: 'Catat Pembayaran', n: -1 }); console.log(n, page.url());
      await R.ketuk({ css: 'button', t: 'Catat Pembayaran', n: -1 }); await R.ketuk({ t: /Toko Contoh$/, naik: 'tombol' });
      await R.ketuk({ t: /\(tanpa kode unik\)$/, naik: 'tombol' }); await R.ketuk({ css: 'button', t: /^Langsung lunas/ });
      await R.ketuk({ css: 'button', t: /^Catat Bayar DP/ }); await R.el({ css: 'main *', t: 'Lunas' }, 20000); await R.tenang(); await R.foto(`siap03-${n}`);
    }
  },
  s03c: async (R) => {
    await R.segmen('03', true); R.potong(11);
    await R.buka('/admin/invoices/04ced33a-7e8e-4b26-9e08-51865f571ba6'); await R.diam({ k: 35, w: 0, label: 'Tagihan DP Rina' });
    await R.sorot({ t: 'DP Lunas' }, { k: 35, w: 'sudah', w2: 'dibayar', nama: 'DP Lunas', tepi: 3 });
    await R.sorot({ t: /^Sisa harganya ditagih/ }, { k: 35, w: 'dipotong', w2: -0.05, nama: 'DP otomatis dipotong', tepi: 6 });
  },

  // 4. Produksi: Rekap Per Varian, Salin & Kirim WA (disorot), centang varian, Submit ke Produksi (k38–k42).
  s04a: async (R) => {
    const { btn } = R; await R.buka(PO); await R.ketuk(btn('Rekap Per Pelanggan')); await R.segmen('04');
    await R.klik(btn('Rekap Per Varian'), { k: 38, w: 'Varian', nama: 'Rekap Per Varian', muat: 'Pilih Semua Varian' });
    await R.gulir(btn('Salin & Kirim WA'), 143, { k: 39, w: 0.05, ms: 550 });
    await R.sorot(btn('Salin & Kirim WA'), { k: 39, w: 'Salin', w2: -0.1, nama: 'Salin & Kirim WA' });
    await R.klik({ t: 'Pilih Semua Varian', n: 1, naik: 'kartu' }, { k: 40, w: 'variannya', nama: 'Pilih Semua Varian', muat: '2 varian dipilih' });
    await R.klik({ css: 'button', t: 'Submit ke Produksi' }, { k: 40, w: 'Produksi', nama: 'Submit ke Produksi' });
  },
  s04b: async (R) => {
    await R.segmen('04', true); R.potong(7);
    await R.sorot([{ t: 'Olive / M', naik: 'kartu' }, { t: 'Mocca / M', naik: 'kartu' }], { k: 41, w: 'Cek', w2: 'jumlahnya', nama: 'jumlah tiap varian' });
    await R.klik({ css: 'button', t: 'Submit ke Produksi', n: -1 }, { k: 41, w: 'Produksi', nama: 'Submit ke Produksi', muat: async () => { for (let i = 0; i < 60 && (await R.page.evaluate(() => /jumlah ini yang dipesan ke supplier/.test(document.body.innerText))); i++) await R.jeda(250); } }); // (*)
    console.log(R.page.url());
  },
  s04c: async (R) => {
    const { btn } = R; await R.segmen('04', true); R.potong(9);
    await R.buka('/admin/production'); await R.el('Gamis Aisyah'); await R.diam({ k: 42, w: 0, label: 'Pre Order, Produksi' });
    await R.sorot(btn('Produksi'), { k: 42, w: 'ada', w2: 'Produksi', nama: 'Produksi', tepi: -2 });
    await R.sorot([btn('Dalam Produksi')], { k: 42, w: 'Dalam', w2: -0.1, nama: 'Dalam Produksi' });
  },

  // 5. Barang datang: menu Produksi, centang varian, Tandai Ready, Mocca datang 2 dari 3 (k45–k49).
  s05a: async (R) => {
    const { btn } = R; await R.buka('/admin/preorder'); await R.el(btn('Produksi')); await R.segmen('05');
    await R.klik(btn('Produksi'), { k: 45, w: 'Produksi', nama: 'Produksi', muat: 'Dalam Produksi' });
    await R.klik({ t: 'Gamis Aisyah', naik: 'kartu' }, { k: 45, w: 'produknya', nama: 'Gamis Aisyah', muat: 'Olive' }); console.log(R.page.url()); await R.teks(1800, 'main');
  },
  s05b: async (R) => {
    const { btn } = R; await R.segmen('05', true); R.potong(4);
    await R.gulir({ t: 'Pilih semua (terfilter)' }, 330, { k: 46, w: -0.15, ms: 750 });
    await R.klik({ t: 'Pilih semua (terfilter)', naik: 'tombol' }, { k: 46, w: 'datang', nama: 'Pilih semua' });
  },
  s05c: async (R) => {
    await R.segmen('05', true); R.potong(6);
    await R.klik({ css: 'button', t: /^Tandai Ready/, n: -1 }, { k: 46, w: 'Ready', nama: 'Tandai Ready' });
  },
  s05d: async (R) => {
    const isian = { css: '.fixed input[type=number], .fixed input[inputmode=numeric]' }, { page } = R; await R.segmen('05', true); R.potong(7);
    await R.sorot(isian, { k: 47, w: 'Isi', w2: 'datang', nama: 'jumlah yang datang' });
    await R.klik({ ...isian, n: 1 }, { k: 47, w: 'sebagian', nama: 'jumlah Mocca' });
    await (await R.el({ ...isian, n: 1 })).evaluate((e) => e.select()); await R.ketik('2', { k: 47, w: 'angkanya' });
    const bagi = { t: 'Dibagikan ke pemesan terdepan:', n: 1, naik: 1 };
    await R.sorot(bagi, { k: 48, w: 'bawahnya', w2: 'kebagian', nama: 'Dibagikan ke pemesan terdepan' });
    await R.sorot({ t: 'Sari', naik: 1, dalam: bagi }, { k: 48, w: 'pesan', w2: -0.05, nama: 'Sari kebagian duluan', tepi: 3 });
  },
  s05e: async (R) => {
    await R.segmen('05', true); R.potong(12);
    await R.klik({ css: '.fixed button', t: 'Tandai Ready', n: -1 }, { k: 49, w: 'Ready', nama: 'Tandai Ready', muat: async () => { for (let i = 0; i < 80 && (await R.page.evaluate(() => /Masukkan qty yang tiba di gudang/.test(document.body.innerText))); i++) await R.jeda(250); } }); // (*)
  },

  // 6. Barcode: stiker bernama untuk pcs yang sudah ready (k52–k55). Tombol Cetak membuka tab baru berisi labelnya.
  s06a: async (R) => {
    await R.buka(PRODUKSI); await R.segmen('06');
    await R.klik({ css: 'button[title="Barcode"]' }, { k: 52, w: 'Barcode', nama: 'Barcode', muat: 'Pilih template kertas' });
    await R.klik({ t: 'Hanya yang Sudah Ready', naik: 'tombol' }, { k: 53, w: 'Ready', nama: 'Hanya yang Sudah Ready' });
    await R.sorot({ t: 'Hanya yang Belum Ready', naik: 'tombol' }, { k: 53, w: 'belum', w2: -0.05, nama: 'Hanya yang Belum Ready' });
    await R.klik({ t: /^Label 40/, naik: 'tombol' }, { k: 54, w: 'kertasnya', nama: 'ukuran kertas' });
    const [baru] = [R.page.context().waitForEvent('page', { timeout: 20000 })];
    await R.klik({ css: '.fixed button', t: /^Cetak 4 Label/ }, { k: 54, w: 'Cetak', nama: 'Cetak 4 Label', muat: async () => {
      await R.pindah(await baru); await R.jeda(600); await R.page.addStyleTag({ content: 'body > :not(.toolbar) { margin-left: 14px !important; margin-top: 12px !important }' }); await R.jeda(200); } }); // jarak tepi supaya kotak sorot tidak terpotong
    const { x, y, w, h } = await R.kotak([{ css: '.l-name' }, { css: '.l-sku', n: -1 }], 5); R.tambah({ jenis: 'sorot', label: 'satu pcs satu stiker', k: 55, w: 'Satu', w2: 'stiker', kotak: { x, y, w, h } });
    await R.sorot({ css: '.l-reseller' }, { k: 55, w: 'nama', w2: -0.05, nama: 'nama pemesan', tepi: 4 });
    await R.page.close();
  },

  // 7. Keep: kresek pesanan Dewi, Belum Ready dan Sudah Ready (k59–k63).
  s07a: async (R) => {
    const { nav, kartu } = R; await R.buka('/admin/production'); await R.el('Gamis Aisyah'); await R.segmen('07');
    await R.sorot(nav('Keep & Kirim'), { k: 59, w: 'namanya', w2: -0.05, nama: 'Keep & Kirim', tepi: 2 });
    await R.klik(nav('Keep & Kirim'), { k: 60, w: 'Kirim', nama: 'Keep & Kirim', muat: 'Rina' });
    await R.klik({ css: `main a[href$="${DEWI}"]` }, { k: 60, w: 'pelanggannya', nama: 'Dewi', muat: 'Sudah Ready' });
  },
  s07b: async (R) => {
    const { kartu, page } = R; await R.segmen('07', true); R.potong(5);
    const tab = (t) => ({ css: 'button', t: new RegExp(`^${t}\\s*\\d+$`) });
    await R.klik(tab('Belum Ready'), { k: 61, w: 'Ready', nama: 'Belum Ready', muat: /Belum Ready|PO-/ });
    await R.sorot({ t: 'Gamis Aisyah', naik: 'kartu' }, { k: 61, w: 'masih', w2: -0.1, nama: 'barang yang belum ready' });
    await R.klik(tab('Sudah Ready'), { k: 62, w: 'Ready', nama: 'Sudah Ready', muat: /^Ready sejak/ });
    await R.sorot({ t: 'Gamis Aisyah', naik: 'kartu' }, { k: 62, w: 'barangnya', w2: -0.1, nama: 'barang yang sudah ready' });
    await R.sorot({ t: /^Ready sejak/ }, { k: 63, w: 'Tandai', w2: 'sini', nama: 'Ready sejak' });
  },
  // Rina keep 1 Hijab Voal Dusty (dicatat di luar kamera; stok 5 jadi 4). (*)
  siap08: async (R) => {
    const { btn } = R; await R.buka(`/admin/orders/keranjang/${RINA}`); await R.ketuk({ css: 'button', t: 'Produk' });
    await R.ketuk({ t: 'Hijab Voal', naik: 'tombol', dalam: { css: '.fixed.inset-0', n: -1 } }); await R.ketuk({ css: 'button[aria-label="Tambah qty Dusty"]' }); await R.foto('siap08-a');
    await R.ketuk({ css: '.fixed button', t: /^Buat Pesanan/ }); await R.el({ css: 'main *', t: 'Hijab Voal' }, 20000); await R.tenang(); await R.foto('siap08-b');
  },
  // 8. Ready stock: Keep Rina, stok berkurang, pesanan WhatsApp Dewi lewat + Pesanan, batas keep (k66–k72).
  s08a: async (R) => {
    const { kartu, page } = R; await R.buka(`/admin/orders/keranjang/${RINA}`); await R.el('Hijab Voal'); await R.segmen('08');
    await R.sorot(kartu('Hijab Voal'), { k: 66, w: 'barangnya', w2: 'ke', nama: 'Hijab Voal di Keep Rina' });
    await R.sorot({ css: 'button', t: /^Sudah Ready\s*\d+$/ }, { k: 66, w: 'Sudah', w2: -0.05, nama: 'Sudah Ready' });
    await R.buka('/admin/stok'); await (await R.el({ css: 'main input[placeholder^="Cari produk"]' })).focus(); await page.keyboard.type('Hijab Voal'); await R.el({ t: 'Dusty' }, 20000); await R.jeda(900); await R.tenang();
    await (await R.el({ css: 'main input[placeholder^="Cari produk"]' })).evaluate((e) => { e.blur(); scrollTo(0, scrollY + e.getBoundingClientRect().top - 112); });
    await R.diam({ k: 67, w: 0, label: 'Stok' });
    await R.sorot([{ t: /^4 ?pcs bebas$/ }, { t: 'dipesan 1' }], { k: 67, w: 'berkurang', w2: -0.1, nama: 'stok Dusty tinggal 4', tepi: 6 });
  },
  s08b: async (R) => {
    const { page } = R; await R.segmen('08', true); R.potong(6);
    await R.buka('/admin/orders'); await R.el('Rina'); await R.diam({ k: 68, w: 0, label: 'Keep & Kirim' });
    await R.klik({ css: 'button', t: 'Pesanan' }, { k: 69, w: 'Pesanan', nama: '+ Pesanan', muat: 'Pilih Pelanggan' });
    await R.ketik('Dewi', { k: 69, w: 'lalu', per: 0.1 }); await R.el({ t: '08xx-xxxx-2403 · Customer' }); await R.diam({ k: 69, w: 2.35, label: 'hasil cari' });
    await R.klik({ t: '08xx-xxxx-2403 · Customer', naik: 'tombol' }, { k: 69, w: 'Dewi', nama: 'Dewi', muat: { css: '.fixed input[placeholder^="Cari nama produk"]' } });
    await R.klik({ css: '.fixed button', t: /^Hijab Voal/ }, { k: 70, w: 'produk', nama: 'Hijab Voal', muat: { css: 'button[aria-label="Tambah qty Dusty"]' } });
    await R.klik({ css: 'button[aria-label="Tambah qty Dusty"]' }, { k: 70, w: 'jumlahnya', nama: 'Dusty 1 pcs', muat: { css: '.fixed button', t: /^Buat Pesanan · 1/ } });
  },
  s08c: async (R) => {
    await R.segmen('08', true); R.potong(13);
    await R.klik({ css: '.fixed button', t: /^Buat Pesanan · 1/ }, { k: 70, w: 'Pesanan', nama: 'Buat Pesanan', muat: async () => { for (let i = 0; i < 80 && (await R.page.evaluate(() => /Tambah Produk\s+Dewi/.test(document.body.innerText))); i++) await R.jeda(250); await R.el({ css: 'main *', t: 'Hijab Voal' }, 20000); } }); // (*)
    await R.sorot({ t: /^Batas keep:/ }, { k: 71, w: 'batasnya', w2: -0.05, nama: 'Batas keep' });
  },

  // 9. Tagihan sampai lunas: Buat Tagihan Saja untuk Rina, bukti transfer, Konfirmasi, ACC pengajuan Dewi (k76–k84).
  s09a: async (R) => {
    await R.buka('/admin/orders'); await R.el('Rina'); await R.segmen('09');
    await R.klik({ css: `main a[href$="${RINA}"]` }, { k: 76, w: 'Rina', nama: 'Rina', muat: 'Hijab Voal' });
    await R.klik({ css: 'main input[aria-label^="Tandai semua produk"]' }, { k: 76, w: 'barangnya', nama: 'Semua', muat: { css: 'button', t: /^Buat Tagihan Saja/ } });
    await R.klik({ css: 'button', t: /^Buat Tagihan Saja/ }, { k: 77, w: 'Saja', nama: 'Buat Tagihan Saja', muat: { css: 'button', t: 'Lanjut' } });
  },
  s09b: async (R) => {
    const { kartu } = R; await R.segmen('09', true); R.potong(5);
    await R.sorot([kartu('Hijab Voal'), kartu('Gamis Aisyah')], { k: 78, w: 'Cek', w2: 'jumlahnya', nama: 'barang dan jumlahnya' });
    await R.klik({ css: 'button', t: 'Lanjut' }, { k: 78, w: 'Lanjut', nama: 'Lanjut', muat: { css: 'button', t: /^Terbitkan Tagihan/ } });
  },
  s09c: async (R) => {
    await R.segmen('09', true); R.potong(7);
    await R.sorot([{ t: 'Kredit DP terbayar', naik: 1 }, { t: 'Yang ditagih', naik: 1 }], { k: 79, w: 'Totalnya', w2: 'DP', nama: 'total dipotong DP', tepi: 5 });
    await R.klik({ css: 'button', t: 'Terbitkan Tagihan' }, { k: 79, w: 'Tagihan', nama: 'Terbitkan Tagihan', muat: { css: 'button,a', t: /WhatsApp/ } }); // (*)
  },
  s09d: async (R) => {
    await R.segmen('09', true); R.potong(9);
    await R.sorot({ css: 'button', t: 'Bagikan Tagihan ke WhatsApp' }, { k: 80, w: 'Bagikan', w2: 'WhatsApp', nama: 'Bagikan Tagihan ke WhatsApp' });
  },
  // Bukti transfer Rina dikirim dari akun pelanggannya di luar kamera (gambar bertulisan CONTOH, BUKTI = berkasnya).
  s09e: async (R) => {
    await R.segmen('09', true); R.potong(10);
    if (process.env.BUKTI) await R.page.route(/payment-proofs/, (r) => (r.request().resourceType() === 'image' ? r.fulfill({ path: process.env.BUKTI, contentType: 'image/png' }) : r.continue()));
    await R.buka('/admin/invoices'); await R.el('Pembayaran Perlu Dikonfirmasi', 20000); await R.diam({ k: 81, w: 0, label: 'Tagihan' });
    await R.sorot({ t: 'Pembayaran Perlu Dikonfirmasi', naik: 1 }, { k: 81, w: 'buktinya', w2: 'masuk', nama: 'Pembayaran Perlu Dikonfirmasi', tepi: 3 });
    await R.sorot(R.nav('Tagihan'), { k: 81, w: 'menu', w2: -0.05, nama: 'Tagihan', tepi: 2 });
    await R.klik({ css: `main a[href$="${RINA}"]` }, { k: 82, w: 'Buka', nama: 'Rina', muat: 'Lihat detail & aksi' });
    await R.klik({ css: 'main a, main button', t: /^Tagihan Barang #/ }, { k: 82, w: 'pembayarannya', nama: 'Tagihan Barang', muat: { css: 'button', t: 'Konfirmasi' } });
  },
  s09f: async (R) => {
    await R.segmen('09', true); R.potong(15); if (process.env.BUKTI) await R.page.evaluate(() => scrollTo(0, 0)); await R.tenang();
    await R.sorot({ t: /^Transfer yang diharapkan/ }, { k: 82, w: 'cocokkan', w2: 'bank', nama: 'Transfer yang diharapkan', tepi: 5 });
    await R.gulir({ css: 'button', t: 'Konfirmasi' }, 400, { k: 82, w: 3.0, ms: 600 });
    await R.klik({ css: 'button', t: 'Konfirmasi' }, { k: 82, w: 4.1, nama: 'Konfirmasi', muat: { css: 'button', t: /^Konfirmasi (Rp|Pembayaran|Batch)/ } });
  },
  s09g: async (R) => {
    await R.segmen('09', true); R.potong(18);
    await R.klik({ css: 'button', t: /^Konfirmasi Rp/ }, { k: 82, w: 4.85, nama: 'Konfirmasi', muat: async () => { for (let i = 0; i < 80 && (await R.page.evaluate(() => /Nominal ke tagihan/i.test(document.body.innerText))); i++) await R.jeda(250); } }); // (*)
    await R.sorot({ t: 'Lunas' }, { k: 83, w: 'Tagihannya', w2: 'Lunas', nama: 'Lunas' });
  },
  s09h: async (R) => {
    await R.segmen('09', true); R.potong(20);
    await R.buka(`/admin/orders/keranjang/${RINA}`); await R.el('Hijab Voal'); await R.page.evaluate(() => scrollTo(0, 130)); await R.diam({ k: 83, w: 'dan', label: 'Keep Rina' });
    await R.sorot({ t: 'Lunas' }, { k: 83, w: 'Keep', w2: 'ikut', nama: 'Lunas di Hijab Voal' });
    await R.sorot({ t: 'Lunas', n: 1 }, { k: 83, w: 'berlabel', w2: -0.05, nama: 'Lunas di Gamis Aisyah' });
  },
  // Dewi mengajukan tagihan dari akunnya di luar kamera (gamis yang sudah ready dan hijab, Rp 200.000).
  s09i: async (R) => {
    await R.segmen('09', true); R.potong(23);
    await R.buka('/admin/invoices'); await R.el('Perlu ACC', 20000); await R.diam({ k: 84, w: 0, label: 'Tagihan' });
    await R.sorot({ t: 'Perlu ACC', naik: 1 }, { k: 84, w: 'juga', w2: 'mengajukan', nama: 'Perlu ACC', tepi: 3 });
    await R.klik({ css: `main a[href$="${DEWI}"]` }, { k: 84, w: 'tagihan', nama: 'Dewi', muat: 'Lihat detail & aksi' });
    await R.klik({ css: 'main a, main button', t: /^Tagihan Barang #/ }, { k: 84, w: 'sendiri', nama: 'Tagihan Barang', muat: { css: 'button', t: /ACC/ } });
  },
  s09j: async (R) => {
    await R.segmen('09', true); R.potong(27);
    await R.gulir({ css: 'button', t: /^ACC/ }, 560, { k: 84, w: 2.75, ms: 950 });
  },
  s09k: async (R) => {
    await R.segmen('09', true); R.potong(28);
    await R.klik({ css: 'button', t: /^ACC/ }, { k: 84, w: 'ACC', nama: 'ACC', muat: async () => { for (let i = 0; i < 80 && (await R.page.evaluate(() => /Tinjau & ACC pengajuan/i.test(document.body.innerText))); i++) await R.jeda(250); } }); // (*)
  },

  // 10. Tagihan batal: Batalkan Tagihan Dewi, barang kembali ke Keep, batas keep dan tempo di Pengaturan Website (k89–k92).
  s10a: async (R) => {
    await R.buka(`/admin/invoices/reseller/${DEWI}`); await R.el({ css: 'main a, main button', t: /^Tagihan Barang #/ }, 20000); await R.segmen('10');
    await R.klik({ css: 'main a, main button', t: /^Tagihan Barang #/ }, { k: 89, w: 'tagihannya', nama: 'Tagihan Barang', muat: { css: 'button', t: 'Batalkan Tagihan' } });
    await R.gulir({ css: 'button', t: 'Batalkan Tagihan' }, 470, { k: 89, w: 2.42, ms: 700 });
  },
  s10b: async (R) => {
    await R.segmen('10', true); R.potong(4);
    await R.tiruDialog('Batalkan Tagihan', 'Batalkan Tagihan Barang #30631 milik Dewi?');
    await R.klik({ css: 'button', t: 'Batalkan Tagihan' }, { k: 89, w: 'Batalkan', nama: 'Batalkan Tagihan', muat: { css: '#tiruan button', t: 'Oke' } });
  },
  s10c: async (R) => {
    await R.segmen('10', true); R.potong(5);
    await R.klik({ css: '#tiruan button', t: 'Oke' }, { k: 89, w: 4.42, nama: 'Oke', muat: async () => { for (let i = 0; i < 80 && (await R.page.evaluate(() => /Membatalkan…|Belum dibayar/.test(document.querySelector('main').innerText))); i++) await R.jeda(250); } }); // (*)
  },
  s10d: async (R) => {
    const { kartu } = R; await R.segmen('10', true); R.potong(6);
    await R.gulir(0, null, { k: 89, w: 4.56, ms: 480 });
    await R.buka(`/admin/orders/keranjang/${DEWI}`); await R.el('Hijab Voal'); await R.page.evaluate(() => scrollTo(0, 120)); await R.diam({ k: 90, w: 0.86, label: 'Keep Dewi' });
    await R.sorot([kartu('Hijab Voal'), kartu('Gamis Aisyah')], { k: 90, w: 'Keep', w2: 'dan', nama: 'barang Dewi di Keep' });
    await R.klik({ css: 'main input[aria-label^="Tandai semua produk"]' }, { k: 90, w: 'bisa', nama: 'Semua', muat: { css: 'button', t: /^Buat Tagihan Saja/ } });
    await R.sorot({ css: 'button', t: /^Buat Tagihan Saja/ }, { k: 90, w: 'tagih', w2: -0.05, nama: 'Buat Tagihan Saja' });
  },
  s10e: async (R) => {
    await R.segmen('10', true); R.potong(11);
    await R.buka('/admin/settings/website'); await R.el('Tempo Bayar Tagihan'); await (await R.el('Keep & Tagihan')).evaluate((e) => scrollTo(0, scrollY + e.getBoundingClientRect().top - 100)); await R.diam({ k: 91, w: 0, label: 'Pengaturan Website' });
  },
  s10f: async (R) => {
    await R.segmen('10', true); R.potong(12); const hari = (n) => ({ css: 'main button', t: /^\d+ hari$/, n });
    await R.sorot([{ t: 'Tempo Bayar Tagihan' }, { t: /^Tagihan yang belum dibayar sama sekali/ }], { k: 91, w: 'lewat', w2: 'otomatis', nama: 'Tempo Bayar Tagihan', tepi: 6 });
    await R.sorot(hari(8), { k: 91, w: '3', w2: -0.05, nama: '3 hari' });
    await R.sorot([hari(0), hari(5)], { k: 92, w: 'Batas', w2: 'keep', nama: 'Lama keep' });
    await R.sorot([hari(6), hari(11)], { k: 92, w: 'tempo', w2: 'ini', nama: 'Lama tempo' });
    await R.sorot({ css: 'h1, header *', t: 'Pengaturan Website' }, { k: 92, w: 'Pengaturan', w2: -0.05, nama: 'Pengaturan Website', tepi: 5 });
  },

  // Sari keep 1 Hijab Voal Dusty, ditagih bersama gamisnya Rp 200.000, lalu dicatat lunas (di luar kamera). (*)
  siap11a: async (R) => {
    await R.buka(`/admin/orders/keranjang/${SARI}`); await R.ketuk({ css: 'button', t: 'Produk' });
    await R.ketuk({ t: 'Hijab Voal', naik: 'tombol', dalam: { css: '.fixed.inset-0', n: -1 } }); await R.ketuk({ css: 'button[aria-label="Tambah qty Dusty"]' });
    await R.ketuk({ css: '.fixed button', t: /^Buat Pesanan/ }); await R.el({ css: 'main *', t: 'Hijab Voal' }, 20000); await R.tenang(); await R.foto('siap11-a');
  },
  siap11b: async (R) => {
    await R.buka(`/admin/orders/keranjang/${SARI}`); await R.ketuk({ css: 'main input[aria-label^="Tandai semua produk"]' }); await R.ketuk({ css: 'button', t: /^Buat Tagihan Saja/ });
    await R.ketuk({ css: 'button', t: 'Lanjut' }); await R.el({ css: 'button', t: 'Terbitkan Tagihan' }); await R.foto('siap11-b');
    if (!/Yang ditagih\s*Rp 200\.000/.test(await R.page.evaluate(() => document.body.innerText))) throw new Error('nominal bukan Rp 200.000');
    await R.ketuk({ css: 'button', t: 'Terbitkan Tagihan' }); await R.el({ css: 'button,a', t: /WhatsApp/ }, 20000); await R.foto('siap11-c');
  },
  siap11c: async (R) => {
    const dalam = { css: '.fixed.inset-0', n: -1 }; await R.buka(`/admin/invoices/reseller/${SARI}`); await R.ketuk({ css: 'main a, main button', t: /^Tagihan Barang #/ }); await R.el({ css: 'button', t: 'Catat Pembayaran', n: -1 });
    await R.ketuk({ css: 'button', t: 'Catat Pembayaran', n: -1 }); await R.ketuk({ t: /^BCA .*Toko Contoh$/, naik: 'tombol', dalam }); await R.ketuk({ t: /\(tanpa kode unik\)$/, naik: 'tombol', dalam });
    await R.ketuk({ css: 'button', t: /^Langsung lunas/, dalam }); await R.foto('siap11-d'); await R.ketuk({ css: 'button', t: 'Catat Pembayaran Rp 200.000', dalam });
    await R.el({ css: 'main *', t: 'Lunas' }, 20000); await R.tenang(); await R.foto('siap11-e');
  },

  // 11. Cancel Produk: Sari batal beli, hijab balik ke stok, gamis pindah ke Dewi, uangnya ke Saldo (k97–k100).
  s11a: async (R) => {
    await R.buka(`/admin/orders/keranjang/${SARI}`); await R.el('Hijab Voal'); await R.segmen('11');
    await R.klik({ css: 'main input[aria-label^="Tandai semua produk"]' }, { k: 97, w: 'barangnya', nama: 'Semua', muat: { css: 'button', t: /^Cancel Produk/ } });
    await R.klik({ css: 'button', t: /^Cancel Produk/ }, { k: 97, w: 'Produk', nama: 'Cancel Produk', muat: 'Yang akan terjadi:' });
  },
  s11b: async (R) => {
    const dalam = { css: '.fixed.inset-0', n: -1 }; await R.segmen('11', true); R.potong(4);
    await R.sorot({ t: 'Yang akan terjadi:', naik: 1 }, { k: 98, w: 'Baca', w2: 'terjadi', nama: 'Yang akan terjadi', tepi: 0 });
    await R.gulir({ css: 'button', t: /^Ya, Cancel/, dalam }, 780, { k: 98, w: 1.5, ms: 550 });
    await R.klik({ css: 'button', t: 'Permintaan pembeli', dalam }, { k: 98, w: 'lalu', nama: 'Permintaan pembeli' });
  },
  // ● mengubah data: Cancel Produk Sari (hanya sekali jalan).
  s11c: async (R) => {
    const dalam = { css: '.fixed.inset-0', n: -1 }; await R.segmen('11', true); R.potong(7);
    await R.klik({ css: 'button', t: /^Ya, Cancel/, dalam }, { k: 98, w: 'Cancel', nama: 'Ya, Cancel' });
    await R.jeda(1500); await R.tenang(); await R.foto('s11c-sesudah'); await R.teks(900, 'main');
  },
  s11d: async (R) => {
    const { page } = R; await R.segmen('11', true); R.potong(8);
    await R.buka('/admin/stok'); await (await R.el({ css: 'main input[placeholder^="Cari produk"]' })).focus(); await page.keyboard.type('Hijab Voal'); await R.el({ t: 'dipesan 2' }, 20000); await R.jeda(900); await R.tenang();
    await (await R.el({ css: 'main input[placeholder^="Cari produk"]' })).evaluate((e) => { e.blur(); scrollTo(0, scrollY + e.getBoundingClientRect().top - 112); });
    // Halaman ini baru dibuka sesudah Cancel. Angka sebelum Cancel (2 bebas, dipesan 3) ditulis balik sebentar supaya terlihat bertambah.
    const tulis = (isi) => page.evaluate((isi) => {
      const w = document.createTreeWalker(document.querySelector('main'), NodeFilter.SHOW_TEXT), n = []; while (w.nextNode()) if (w.currentNode.data.trim() && w.currentNode.parentElement.getClientRects().length) n.push(w.currentNode);
      const awal = n.findIndex((t, i) => t.data === 'Hijab Voal' && /^\d+$/.test(n[i + 1]?.data)), baru = n.slice(awal, awal + 13); // Hijab Voal, 13, pcs, ·, nilai, Pemesan, Dusty, kode, nilai, 3, pcs bebas, dipesan, 2
      const lama = [1, 4, 8, 9, 12].map((i) => baru[i].data); [1, 4, 8, 9, 12].forEach((i, k) => { baru[i].data = isi[k]; }); return lama;
    }, isi);
    const kini = await tulis(['12', '≈ Rp 780.000', '≈ Rp 130.000', '2', '3']); console.log(kini.join(' | '));
    await R.diam({ k: 99, w: 'otomatis', label: 'Stok' });
    await tulis(kini); await R.diam({ k: 99, w: 'balik', label: 'stok Dusty bertambah', tempat: true });
    await R.sorot([{ t: /^3 ?pcs bebas$/ }, { t: 'dipesan 2' }], { k: 99, w: 'balik', w2: 'stok', nama: 'stok Dusty jadi 3', tepi: 6 });
  },
  s11e: async (R) => {
    await R.segmen('11', true); R.potong(11);
    await R.buka(`/admin/orders/keranjang/${DEWI}`); await R.el('Gamis Aisyah'); await R.diam({ k: 99, w: 'atau', label: 'Keep Dewi' });
    await R.sorot({ t: /^Mocca \/ M ?×1$/, n: 1, naik: 3 }, { k: 99, w: 'pindah', w2: -0.1, nama: 'gamis dari Sari pindah ke Dewi', tepi: 0 });
  },
  s11f: async (R) => {
    await R.segmen('11', true); R.potong(13);
    await R.buka('/admin/saldo'); await R.el('Sari'); await R.diam({ k: 100, w: 0, label: 'Saldo Pelanggan' });
    await R.sorot({ t: 'Sari', naik: 'kartu' }, { k: 100, w: 'Saldo', w2: -0.1, nama: 'saldo Sari', tepi: 0 });
  },

  // 12. Kirim: Request Kirim Rina, Dikemas, Tagihan Ongkir, Siap Kirim, resi, Sedang Dikirim, Terkirim, Buat Tagihan + Kirim (k104–k115).
  s12a: async (R) => {
    await R.buka(`/admin/orders/keranjang/${RINA}`); await R.el('Hijab Voal'); await R.segmen('12');
    await R.klik({ css: 'main input[aria-label^="Tandai semua produk"]' }, { k: 104, w: 'barang', nama: 'Semua', muat: { css: 'button', t: /^Request Kirim/ } });
    await R.klik({ css: 'button', t: /^Request Kirim/ }, { k: 104, w: 'Kirim', nama: 'Request Kirim', muat: { css: 'button', t: 'Lanjut' } });
  },
  s12b: async (R) => {
    const { kartu } = R; await R.segmen('12', true); R.potong(4);
    await R.sorot([kartu('Hijab Voal'), kartu('Gamis Aisyah')], { k: 105, w: 'Cek', w2: 'barangnya', nama: 'barang yang dikirim', tepi: 3 });
    await R.klik({ css: 'button', t: 'Lanjut' }, { k: 105, w: 'Lanjut', nama: 'Lanjut', muat: 'Jl. Melati No. 12' });
  },
  s12c: async (R) => {
    await R.segmen('12', true); R.potong(6);
    await R.sorot({ t: 'Jl. Melati No. 12', naik: 'tombol' }, { k: 105, w: 'pilih', w2: 'alamat', nama: 'alamat Rina', tepi: 0 });
    await R.gulir({ t: /^J&T · EZ/ }, 420, { k: 105, w: 3.36, ms: 520 });
    await R.klik({ t: /^J&T · EZ/, naik: 'tombol' }, { k: 105, w: 'kurirnya', nama: 'J&T EZ' });
  },
  s12d: async (R) => {
    await R.segmen('12', true); R.potong(9);
    await R.klik({ css: 'button', t: 'Lanjut' }, { k: 106, w: 'Lanjut', nama: 'Lanjut', muat: async () => { await R.el({ css: 'button', t: 'Buat Request Kirim' }); await R.jeda(700); await R.page.evaluate(() => scrollTo(0, 0)); } });
  },
  // ● mengubah data: paket Rina dibuat, Tagihan Ongkir terbit (hanya sekali jalan).
  s12e: async (R) => {
    await R.segmen('12', true); R.potong(10);
    await R.klik({ css: 'button', t: 'Buat Request Kirim' }, { k: 106, w: 'Kirim', nama: 'Buat Request Kirim', muat: async () => { await R.el('Request kirim dibuat', 30000); await R.jeda(2500); } });
    await R.teks(1500); console.log(await R.page.evaluate(() => [...document.querySelectorAll('a[href*="pengiriman"],a[href*="invoices"]')].map((a) => a.getAttribute('href')).join(' ')));
  },
  s12f: async (R) => {
    const { page } = R; await R.segmen('12', true); R.potong(11);
    await R.buka('/admin/orders?tab=pengiriman&sub=dikemas'); await R.el(/^No\. Kirim/); await R.jeda(800); await page.evaluate(() => scrollTo(0, 230)); await R.jeda(400);
    await R.diam({ k: 107, w: 'Paketnya', label: 'Pengiriman' });
    await R.sorot({ css: 'main button', t: 'Pengiriman' }, { k: 107, w: 'Pengiriman', w2: 'bagian', nama: 'Pengiriman', tepi: -2 });
    await R.sorot({ css: 'main button', t: 'Dikemas' }, { k: 107, w: 'Dikemas', w2: 'Dikemas', nama: 'Dikemas', tepi: 3 });
    await R.sorot({ t: /^No\. Kirim/, naik: 'kartu' }, { k: 107, w: 'Ini', w2: -0.1, nama: 'paket Rina', tepi: 0 });
    await R.sorot({ t: /^Tagihan ongkir #/ }, { k: 108, w: 'Tagihan', w2: -0.2, nama: 'Tagihan Ongkir', tepi: 5 });
  },
  // ○ Ongkir paket Rina dicatat lunas di luar kamera (hanya sekali jalan).
  siap12: async (R) => {
    const dalam = { css: '.fixed.inset-0', n: -1 }; await R.buka(PAKET); await R.ketuk({ css: 'button', t: 'Catat Pembayaran Ongkir' });
    await R.ketuk({ t: /^BCA .*Toko Contoh$/, naik: 'tombol', dalam }); await R.ketuk({ t: /\(tanpa kode unik\)$/, naik: 'tombol', dalam }); await R.ketuk({ css: 'button', t: /^Langsung lunas/, dalam }); await R.foto('siap12-a');
    await R.ketuk({ css: 'button', t: 'Catat Pembayaran Rp 24.000', dalam }); await R.el('Pembayaran tercatat', 20000);
  },
  // Papan sesudah ongkir lunas (lencana Siap Packing), lalu halaman detail sampai tombol Tandai Siap Kirim.
  s12g: async (R) => {
    const { page } = R; await R.segmen('12', true); R.potong(16);
    await R.buka('/admin/orders?tab=pengiriman&sub=dikemas'); const no = await R.el(/^No\. Kirim/); await R.jeda(800);
    await no.evaluate((e) => { Object.assign(document.body.style, { paddingBottom: '120px', background: '#f5f5f5' }); let k = e; while (!(parseFloat(getComputedStyle(k).borderTopLeftRadius) >= 8 && k.getBoundingClientRect().width >= 300)) k = k.parentElement; scrollTo(0, scrollY + k.getBoundingClientRect().top - 293.83); }); await R.jeda(400);
    await R.diam({ k: 109, w: 0, label: 'ongkir lunas', tempat: true });
    await R.sorot({ css: 'main *', t: 'Siap Packing' }, { k: 109, w: 'ongkirnya', w2: 'dibayar', nama: 'Siap Packing', tepi: 4 });
    await R.klik({ css: 'main button, main a', t: 'Detail' }, { k: 109, w: 'kemas', nama: 'Detail', muat: { css: 'button', t: 'Tandai Siap Kirim' } });
    await R.gulir({ css: 'button', t: 'Tandai Siap Kirim' }, 600, { k: 109, w: 2.62, ms: 750 });
  },
  // ● mengubah data: Tandai Siap Kirim, lalu nomor resi fiktif dan Kirim Sekarang (masing-masing sekali jalan).
  s12h: async (R) => {
    await R.segmen('12', true); R.potong(20);
    await R.klik({ css: 'button', t: 'Tandai Siap Kirim' }, { k: 110, w: 'Kirim', nama: 'Tandai Siap Kirim', muat: async () => { await R.el({ css: 'main *', t: 'Siap Kirim' }, 20000).catch(() => {}); await R.jeda(1800); } });
    await R.teks(300, 'main'); console.log(await R.page.evaluate(() => [...document.querySelectorAll('main button')].filter((e) => e.getClientRects().length && e.getBoundingClientRect().top > 400).map((e) => `${e.innerText.replace(/\s+/g, ' ')}@${Math.round(e.getBoundingClientRect().top)}`).join(' | ')));
  },
  s12i: async (R) => {
    await R.segmen('12', true); R.potong(21);
    await R.klik({ css: 'button', t: 'Input Resi & Kirim' }, { k: 111, w: 'Kirim', nama: 'Input Resi & Kirim', muat: { css: 'button', t: /^Kirim Sekarang/ } });
  },
  s12j: async (R) => {
    await R.segmen('12', true); R.potong(22);
    await (await R.el({ css: '.fixed input[placeholder^="Masukkan nomor resi"]' })).tap(); await R.jeda(300);
    await R.ketik('JP1234567890', { k: 112, w: 0.18, per: 0.07 });
    await R.klik({ css: 'button', t: 'Kirim Sekarang' }, { k: 112, w: 'Sekarang', nama: 'Kirim Sekarang', muat: async () => { await R.jeda(3500); } }); // (*)
    await R.teks(700); await R.teks(700, '.fixed.inset-0');
  },
  // Lembar "Paket dikirim" ditutup lewat Selesai (halamannya dibuka ulang, posisinya sama), lalu Tandai Diterima.
  s12k: async (R) => {
    await R.segmen('12', true); R.potong(24);
    await R.buka(PAKET); const b = await R.el({ css: 'button', t: 'Tandai Diterima' }); await b.evaluate((e) => { Object.assign(document.querySelector('main').style, { paddingBottom: '400px', background: '#f5f5f5' }); scrollTo(0, scrollY + e.getBoundingClientRect().top - 452.33); }); await R.jeda(400);
    await R.diam({ k: 113, w: 'Paketnya', label: 'Selesai' });
    await R.sorot({ css: 'main *', t: 'Sedang Dikirim' }, { k: 113, w: 'Sedang', w2: -0.1, nama: 'Sedang Dikirim', tepi: 4 });
  },
  // ● mengubah data: Tandai Diterima (tiruan jendela konfirmasi browser, teksnya sama persis).
  s12l: async (R) => {
    await R.segmen('12', true); R.potong(26);
    await R.tiruDialog('Tandai Diterima', 'Tandai paket ini sudah diterima pembeli? Status ini tidak bisa dikembalikan ke Sedang Dikirim.');
    await R.klik({ css: 'main button', t: 'Tandai Diterima' }, { k: 114, w: 'Diterima', nama: 'Tandai Diterima', muat: { css: '#tiruan button', t: 'Oke' } });
  },
  s12m: async (R) => {
    await R.segmen('12', true); R.potong(27);
    await R.klik({ css: '#tiruan button', t: 'Oke' }, { k: 114, w: 3.2, nama: 'Oke', muat: async () => { await R.jeda(3500); } }); // (*)
    await R.teks(300, 'main'); console.log('ditanya:', await R.page.evaluate(() => window.__ditanya));
  },
  s12n: async (R) => {
    await R.segmen('12', true); R.potong(28);
    await R.buka('/admin/orders?tab=pengiriman&sub=dikirim'); await R.ketuk({ css: 'main button', t: 'Terkirim' }); await R.el('Diterima ✓'); await R.jeda(900);
    await R.diam({ k: 114, w: 'masuk', label: 'Terkirim' });
    await R.sorot({ css: 'main button', t: 'Terkirim' }, { k: 114, w: 'Terkirim', w2: -0.05, nama: 'Terkirim', tepi: 0 });
    await R.buka(`/admin/orders/keranjang/${DEWI}`); await R.el('Hijab Voal'); await R.diam({ k: 115, w: 0, label: 'Keep Dewi' });
    await R.klik({ css: 'main input[aria-label^="Tandai semua produk"]' }, { k: 115, w: 'sekaligus', nama: 'Semua', muat: { css: 'button', t: /^Buat Tagihan \+ Kirim/ } });
    await R.sorot({ css: 'button', t: /^Buat Tagihan \+ Kirim/ }, { k: 115, w: 'Buat', w2: -0.05, nama: 'Buat Tagihan + Kirim', tepi: 3 });
  },
};
