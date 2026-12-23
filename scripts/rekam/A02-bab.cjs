/**
 * Isi 11 bab A02: apa yang diklik (X) dan disorot (S) pada kata mana. Dipakai A02-isi-menu-akun.cjs.
 * HANYA MELIHAT: tombol yang menyimpan atau mengubah data hanya disorot. Langganan Toko, Backup & Restore,
 * Reset Data, dan Riwayat Update Website tidak pernah dibuka, hanya barisnya yang disorot.
 */
const A = 'https://contoh.kelolify.com/admin/';
const isi = { css: 'main' };
const baris = (t) => ({ t, naik: 'tombol', dalam: isi });
const tab = (t) => ({ t: new RegExp(`^${t}( ?\\d+)?$`), naik: 'tombol', dalam: isi });
const label = (t, naik = 1) => ({ t: new RegExp(`^${t}`, 'i'), naik, dalam: isi });
const pas = { tepi: 0 };
/** Buka menu Akun (di luar jam video) dengan baris `t` di tengah layar. */
const keMenu = ({ luar, page, el }) => (t, y = 360) => luar(async () => {
  await page.goto(`${A}account`, { waitUntil: 'domcontentloaded', timeout: 60000 });
  await el(/^ADMIN CONTOH$/i, 25000); await el('99+', 25000); // nama toko dan angka merah sudah tampil
  const h = await el(t instanceof RegExp ? { t, dalam: isi } : baris(t), 25000);
  await h.evaluate((e, y) => window.scrollTo(0, scrollY + e.getBoundingClientRect().top - y), y);
});
const ke = ({ luar, page, el }) => (rute, siap, atur) => luar(async () => {
  await page.goto(A + rute, { waitUntil: 'domcontentloaded', timeout: 60000 }); await el(siap, 25000); await el(/^ADMIN CONTOH$/i, 25000); await el('99+', 25000); if (atur) await atur();
});
module.exports = {
  awal: [1, 14, 29, 39, 53, 77, 96, 109, 124, 141, 158, 179],
  // 1. Mengenal menu Akun
  1: async (m) => {
    const { K, S, X, buka, gulir, nav, page } = m, menu = keMenu(m);
    const cari = { css: 'main input', n: 0 };
    await buka('/admin', 'Butuh Tindakan');
    await K(1); await S([nav('Produk'), nav('Akun')], 'bawah', undefined, { tepi: -1, nama: 'Menu bawah' });
    await K(2); await S(nav('Akun'), 'Akun', undefined, { tepi: -2, nama: 'Akun' });
    await K(3); await gulir(420, 2200);
    await K(4); await gulir(0, 2000);
    await K(5); await X(nav('Akun'), 'Akun', 'Akun Saya', { nama: 'Akun' });
    await K(6); await S({ t: 'Email', naik: 'kartu', lebar: 340, dalam: isi }, 'nama', undefined, { tepi: 0, nama: 'Akun admin' });
    await K(7); await gulir(1700, 2700);
    await K(8); await gulir(0, 900); await S(cari, 'kotak', undefined, { tepi: 2, nama: 'Kotak pencarian' });
    await K(9); await X(cari, 'ketik', undefined, { nama: 'Kotak pencarian' });
    for (const c of 'kode unik') await page.keyboard.type(c, { delay: 45 });
    await K(10); await S(baris('Pengaturan Rekening'), 'cocok', 'lengkap', { ...pas, nama: 'Pengaturan Rekening' }); await S({ t: 'Kode Unik Transfer', dalam: isi }, 'lengkap', undefined, { nama: 'Kode Unik Transfer' });
    await K(11); await X({ t: 'Kode Unik Transfer', dalam: isi }, 'bagian', /^Total transfer tiap pembayaran/, { nama: 'Kode Unik Transfer' });
    await S({ t: 'Kode Unik Transfer', naik: 1, dalam: isi }, 'sampai', undefined, { nama: 'Kode Unik Transfer', tepi: 6 });
    await menu('Pusat Tindakan', 420);
    await K(12); await gulir(1500, 2500);
    await K(13); await S(baris('Manajemen Admin'), 'izin', undefined, { ...pas, nama: 'Manajemen Admin' });
  },
  // 2. Pelanggan
  2: async (m) => {
    const { K, S, X, gulir, btn, page, luar } = m, menu = keMenu(m), buka = ke(m);
    await menu('Pusat Tindakan', 330);
    await K(14); await S({ t: /^UTAMA$/i, dalam: isi }, 'Utama', undefined, { nama: 'Utama', tepi: 6 });
    await K(15); await S([baris('Pusat Tindakan'), baris('Dashboard')], 'Pusat', 'jadi', { ...pas, nama: 'Pusat Tindakan dan Dashboard' }); await X(baris('Pelanggan'), 'Pelanggan', /^Menampilkan \d/, { nama: 'Pelanggan' });
    await K(16); await gulir(360, 1500); await gulir(0, 1300);
    await K(17); await S([tab('Reseller'), tab('Agen')], 'level', 'dan', { ...pas, nama: 'Tab level' }); await S(tab('Nonaktif'), 'dan', -0.9, { ...pas, nama: 'Nonaktif' });
    await K(18); await S(tab('Pending'), 'isinya', undefined, { ...pas, nama: 'Pending' });
    const nama = await page.evaluate(() => window.__ganti('UJI T5 1209 Rina'));
    const kartu = { t: nama, naik: 'kartu', dalam: isi };
    await K(19); await S({ t: 'Customer', dalam: kartu }, 'level', 'total', { nama: 'Level' }); await S({ t: /belanja$/, dalam: kartu }, 'total', 'order', { nama: 'Total belanja' }); await S({ t: /^Order terakhir/, dalam: kartu }, 'order', undefined, { nama: 'Order terakhir' });
    await K(20); await S(btn('Tambah Pelanggan'), 'Tambah', undefined, { ...pas, nama: 'Tambah Pelanggan' });
    await K(21); await S({ t: 'Buat Pesanan', naik: 'tombol', dalam: kartu }, 'mencatat', undefined, { ...pas, nama: 'Buat Pesanan' });
    await K(22); await X({ t: 'Edit', naik: 'tombol', dalam: kartu }, 'Edit', 'Admin Handler', { nama: 'Edit' });
    await K(23); await S(label('NAMA$'), 'nama', 'nomor', { nama: 'Nama' }); await S(label('NO HP / WHATSAPP$'), 'nomor', 'levelnya', { nama: 'Nomor WA' }); await S(label('LEVEL PELANGGAN$'), 'levelnya', undefined, { nama: 'Level' });
    await K(24); await S(/^Menentukan diskon harga/, 'menentukan', undefined, { nama: 'Penjelasan level' });
    await K(25); await S({ t: 'Alamat Utama', naik: 'kartu', dalam: isi }, 'Alamat', undefined, { ...pas, nama: 'Alamat Utama' });
    await K(26); await S({ t: 'Admin Handler', naik: 'kartu', dalam: isi }, 'Admin', undefined, { ...pas, nama: 'Admin Handler' });
    await K(27); await S(btn('Reset Password'), 'Reset', undefined, { ...pas, nama: 'Reset Password' });
    await K(28); await S(/^Pelanggan lupa password/, 'langsung', undefined, { nama: 'Password baru lewat WhatsApp' });
  },
  // 3. Stok
  3: async (m) => {
    const { K, S, X, gulir, btn, luar, klikLuar, page } = m, menu = keMenu(m);
    await menu('Stok');
    await K(29); await X(baris('Stok'), 'Stok', 'Total Nilai Aset Stok', { nama: 'Stok' }); await gulir(260, 1100);
    await K(30); await gulir(0, 500); await S(['Total Nilai Aset Stok', /^Rp [\d.]+$/, /^Barang milik toko/], 'nilai', undefined, { nama: 'Total Nilai Aset Stok' });
    await K(31); await S(/^Barang milik toko/, 'HPP', undefined, { nama: 'Dihitung dari HPP' });
    await K(32); await S(tab('Ready Stock'), 'Stok', undefined, { ...pas, paksa: true, y: 200, nama: 'Ready Stock' });
    await K(33); await X(tab('PO Datang'), 'Datang', undefined, { nama: 'PO Datang' });
    await luar(async () => { await klikLuar(tab('Ready Stock')); await m.el(/^dipesan \d+$/); });
    await page.addStyleTag({ content: 'html,body{overflow-x:clip!important}' });
    const n = await page.evaluate(() => { const q = [...document.querySelectorAll('main *')].filter((e) => !e.children.length || /^dipesan \d+$/.test(e.innerText)).filter((e) => /^dipesan \d+$/.test((e.innerText || '').trim()) && e.getBoundingClientRect().height && ![...e.children].some((c) => /^dipesan/.test(c.innerText))); return Math.max(0, q.findIndex((e) => /^dipesan [1-9]/.test(e.innerText.trim()))); });
    await luar(async () => { const h = await m.el({ t: /^dipesan \d+$/, n, dalam: isi }); await h.evaluate((e) => window.scrollTo(0, scrollY + e.getBoundingClientRect().top - 330)); });
    await K(34); await S({ t: /^\d+ ?pcs bebas$/, n, dalam: isi }, 'bebas', undefined, { nama: 'Bebas' });
    await K(35); await S({ t: /^dipesan \d+$/, n, dalam: isi }, 'dipesan', undefined, { nama: 'Dipesan' });
    await K(36); await S({ ...btn('Tambah'), n }, 'Tambah', 'Kurangi', { ...pas, nama: 'Tambah' }); await S({ ...btn('Kurangi'), n }, 'Kurangi', undefined, { ...pas, nama: 'Kurangi' });
    // Halaman stok sangat berat (651 varian): lembar Kartu Stok sudah terisi di DOM tetapi gambarnya tertinggal di rekaman.
    // Kartu produk di luar layar disembunyikan dari pelukis, lalu lembarnya dipaksa tergambar ulang.
    const kartuTerisi = async () => {
      await m.el(/^\d+ (Nov|Des) 2026, \d/, 25000); await m.jeda(1200);
      await page.evaluate(async () => { const r = () => new Promise((ok) => requestAnimationFrame(ok)); document.body.style.opacity = '0.99'; await r(); await r(); document.body.style.opacity = ''; await r(); }); await m.jeda(1500);
    };
    await K(37); await X({ ...btn('Kartu'), n }, 'Kartu', kartuTerisi, { nama: 'Kartu' });
    await K(38); await S({ t: /^(Penjualan|Retur\/Batal|Saldo Awal)$/, naik: 'tombol', n: 0 }, 'barang', 'lengkap', { ...pas, nama: 'Barang keluar' }); await S({ t: /^\d+ (Nov|Des) 2026, \d/, n: 0 }, 'tanggalnya', undefined, { nama: 'Tanggal' });
  },
  // 4. Promo & Diskon
  4: async (m) => {
    const { K, S, X, btn } = m, menu = keMenu(m), buka = ke(m), daftar = () => buka('promo-diskon', 'Hadiah Pembelian');
    await menu('Promo & Diskon');
    await K(39); await X(baris('Promo & Diskon'), 'Diskon', 'Diskon Grosir', { nama: 'Promo & Diskon' }); await S([baris('Promo / Cuci Gudang'), baris('Diskon Grosir')], 'lima', undefined, { ...pas, nama: 'Lima jenis promo' });
    await K(40); await X(baris('Promo / Cuci Gudang'), 'Gudang', 'Buat Kampanye Promo', { nama: 'Promo / Cuci Gudang' }); await S(/^Kampanye Promo mengubah harga/, 'banyak', undefined, { nama: 'Harga banyak produk' });
    await buka('promo/new', 'Berakhir');
    await K(41); await S(label('Berakhir$'), 'Tanggal', 'jadi', { nama: 'Berakhir' }); await S(/^Kosongkan salah satunya/, 'promonya', undefined, { nama: 'Promo berhenti sendiri' });
    await daftar();
    await K(42); await X(baris('Voucher'), 'Voucher', 'Buat Voucher', { nama: 'Voucher' });
    await K(43); await S({ css: 'main button:not(nav *)', t: 'Produk' }, 'produk', 'ada#2', { ...pas, nama: 'Voucher produk' }); await S(btn('Ongkir'), 'ongkir', undefined, { ...pas, nama: 'Voucher ongkir' });
    await K(44); await S(/^Voucher memiliki dua metode/, 'tampil', 'bisa#2', { nama: 'Tampil di Daftar' }); await S({ css: 'main button', t: 'Pakai Kode' }, 'kode', undefined, { ...pas, nama: 'Pakai Kode' });
    await daftar();
    await K(45); await X(baris('Bundling'), 'Bundling', 'Buat Bundling', { nama: 'Bundling' });
    await K(46); await S(/^Dengan Bundling, Anda/, 'gamis', undefined, { nama: 'Contoh bundling' });
    await daftar();
    await K(47); await X(baris('Hadiah Pembelian'), 'Pembelian', 'Buat Aturan Hadiah', { nama: 'Hadiah Pembelian' });
    await K(48); await S(/^• Pemberian Hadiah/, 'otomatis', undefined, { nama: 'Hadiah otomatis masuk keranjang' });
    await daftar();
    await K(49); await X(baris('Diskon Grosir'), 'Grosir', 'Buat Aturan Diskon Grosir', { nama: 'Diskon Grosir' });
    await K(50); await S(/^12 pcs −Rp 5\.000/, 0.6, undefined, { nama: '12 pcs' });
    await K(51); await S(/^• Perhitungan Jumlah/, 'Warna', undefined, { nama: 'Perhitungan jumlah' });
    await K(52); await S(/^• Potongan Harga/, 'khusus', undefined, { nama: 'Untuk pelanggan ber-level' });
  },
  // 5. Laporan dan uang
  5: async (m) => {
    const { K, S, X, gulir, btn, luar, klikLuar, el, page } = m, menu = keMenu(m), buka = ke(m);
    await menu('Laporan');
    await K(53); await X(baris('Laporan'), 'Laporan', 'Laporan Laba Rugi', { nama: 'Laporan' });
    await K(54); await S({ t: 'Keuangan', naik: 1, dalam: isi }, 'Keuangan', 'Penjualan', { nama: 'Keuangan' }); await m.geserKe({ t: 'Penjualan', naik: 1, dalam: isi }, 300, 700); await m.sampai(m.W('sampai', 1)); await m.geserKe({ t: 'Operasional', naik: 1, dalam: isi }, 300, 700); await m.sampai(m.akhir());
    await luar(async () => { await page.evaluate(() => window.scrollTo(0, 0)); });
    await K(55); await X(baris('Laporan Laba Rugi'), 'Rugi#2', 'Export PDF', { nama: 'Laporan Laba Rugi' });
    await buka('laporan', 'Laporan Laba Rugi', async () => { const h = await el(baris('Piutang per Pelanggan')); await h.evaluate((e) => e.scrollIntoView({ block: 'center' })); });
    await K(56); await X(baris('Piutang per Pelanggan'), 'Pelanggan', 'Export PDF', { nama: 'Piutang per Pelanggan' });
    await buka('laporan', 'Laporan Laba Rugi', async () => { const h = await el(baris('Produk Terlaris')); await h.evaluate((e) => e.scrollIntoView({ block: 'center' })); });
    await K(57); await X(baris('Produk Terlaris'), 'Terlaris', 'Export PDF', { nama: 'Produk Terlaris' });
    await K(58); await S([btn('Hari Ini'), btn('Bulan Ini')], 'tanggalnya', 'lalu', { ...pas, nama: 'Pilihan tanggal' }); await S(btn('Export PDF'), 'Export', undefined, { ...pas, nama: 'Export PDF' });
    await menu('Biaya Operasional');
    await K(59); await X(baris('Biaya Operasional'), 'Operasional', 'Prive / Ambil Pemilik', { nama: 'Biaya Operasional' });
    await K(60); await S(btn('Catat Biaya'), 'Catat', undefined, { ...pas, nama: 'Catat Biaya' });
    await K(61); await S(baris('Biaya Rutin'), 'Biaya#2', undefined, { ...pas, nama: 'Biaya Rutin' });
    await K(62); await S(baris('Barang Keluar'), 'Barang#2', undefined, { ...pas, nama: 'Barang Keluar' });
    await K(63); await S(baris('Prive / Ambil Pemilik'), 'Ambil#2', undefined, { ...pas, nama: 'Prive / Ambil Pemilik' });
    await K(64); await S(/^Uang yang diambil pemilik/, 'pribadi', undefined, { nama: 'Bukan biaya toko' });
    await menu('Saldo Bank / Kas');
    await K(65); await X(baris('Saldo Bank / Kas'), 'Kas', 'Total Saldo Tercatat', { nama: 'Saldo Bank / Kas' });
    await K(66); await S({ t: /^BCA 1234567890/, naik: 'tombol', dalam: isi }, 'rekening', 'uang#2', { ...pas, nama: 'Rekening BCA' }); await S({ t: 'Tunai / Kas Toko', naik: 'tombol', dalam: isi }, 'tunai', undefined, { ...pas, nama: 'Tunai' });
    await K(67); await X(btn('Riwayat Semua'), 'otomatis', undefined, { nama: 'Riwayat Semua' });
    await buka('saldo-bank', 'Total Saldo Tercatat');
    await K(68); await X(btn('Mutasi'), 'Mutasi', 'Mutasi Antar Rekening', { nama: 'Mutasi' });
    await buka('saldo-bank', 'Total Saldo Tercatat');
    await K(69); await S(['Total Saldo Tercatat', /^\d+ rekening & kas/], 'catatan', undefined, { nama: 'Total Saldo Tercatat' });
    await K(70); await gulir(330, 1900);
    await K(71); await X({ t: /^BCA 1234567890/, naik: 'tombol', dalam: isi }, 'rekeningnya', 'Rekonsiliasi Saldo', { nama: 'Rekening BCA' });
    await S(label('Saldo Aktual$'), 'saldo', 'lalu', { nama: 'Saldo Aktual', y: 330, ms: 300 }); await S(btn('Cocokkan Saldo'), 'Cocokkan', undefined, { ...pas, nama: 'Cocokkan Saldo' });
    await menu('Terminal Cek Transfer Otomatis');
    await K(72); await X(baris('Terminal Cek Transfer Otomatis'), 'Otomatis', 'HP pembaca notifikasi', { nama: 'Terminal Cek Transfer Otomatis' });
    await K(73); await gulir(160, 1800);
    await K(74); await S('HP pembaca notifikasi', 'membaca', 'dari', { nama: 'HP pembaca notifikasi', tepi: 6 }); await S({ t: /Sobat BRI!/, n: 0 }, 'transfer', undefined, { nama: 'Isi notifikasi bank', y: 420 });
    await K(75); await S({ t: /^Tagihan #\d+/, n: 0, dalam: isi }, 'dicocokkan', undefined, { nama: 'Tagihan yang cocok' });
    await K(76); await X(tab('Perlu tindakan'), 'tindakan', undefined, { nama: 'Perlu tindakan' });
  },
  // 6. Penjualan & Pembelian
  6: async (m) => {
    const { K, S, X, gulir, btn, luar } = m, menu = keMenu(m), buka = ke(m);
    await menu(/^PENJUALAN & PEMBELIAN$/i, 250);
    await K(77); await S({ t: /^PENJUALAN & PEMBELIAN$/i, dalam: isi }, 'Penjualan', undefined, { nama: 'Penjualan & Pembelian', tepi: 6 });
    await K(78); await X(baris('Kasir (POS)'), 'Kasir', 'Lihat Riwayat Kasir', { nama: 'Kasir (POS)', tunda: 0.6 });
    await K(79); await S(/^Halaman kasir dioptimalkan/, 'dibuka', undefined, { nama: 'Buka lewat laptop' });
    await K(80); await X(btn('Lihat Riwayat Kasir'), 'Kasir', /^#\d+$/, { nama: 'Lihat Riwayat Kasir' });
    await menu('Kasir Marketplace');
    await K(81); await X(baris('Kasir Marketplace'), 'Marketplace', /^Siap memindai/, { nama: 'Kasir Marketplace' }); await S(btn('Shopee Reguler'), 'Shopee', 'dan', { ...pas, nama: 'Shopee' }); await S(btn('TikTok Shop'), 'TikTok', undefined, { ...pas, nama: 'TikTok Shop' });
    await K(82); await S(/^Siap memindai/, 'nomor', undefined, { nama: 'Scan nomor pesanan dan label' });
    await K(83); await X(btn('Input Biaya'), 'Biaya', 'Impor laporan resmi', { nama: 'Input Biaya' });
    await menu('Scan Packing');
    await K(84); await X(baris('Scan Packing'), 'Packing', 'Cek isi paket sebelum ditutup', { nama: 'Scan Packing' }); await S('Cek isi paket sebelum ditutup', 'mengecek', undefined, { nama: 'Cek isi paket' });
    await K(85); await S(/^Scan QR di Surat Jalan \(atau/, 'surat', 'lalu', { nama: 'Scan surat jalan' }); await S(/^Scan label tiap pcs yang masuk dus/, 'label', undefined, { nama: 'Scan label barang' });
    await K(86); await S({ t: /^Belum discan/, n: 1 }, 'ketahuan', undefined, { nama: 'Barang yang belum discan' });
    await menu('Retur');
    await K(87); await X(baris('Retur'), 'Retur', 'Retur Produksi', { nama: 'Retur' });
    await K(88); await S(btn('Retur Pelanggan'), 'Retur', undefined, { ...pas, nama: 'Retur Pelanggan' });
    await K(89); await X(btn('Riwayat'), 'dibayar', 'refund saldo', { nama: 'Riwayat' }); await S({ t: 'refund saldo', n: 0, naik: 1 }, 'saldo', undefined, { nama: 'Masuk ke saldo pelanggan' });
    await K(90); await X(btn('Retur Produksi'), 'Produksi', 'Retur Produksi', { nama: 'Retur Produksi' });
    await luar(async () => { await m.klikLuar(btn('Proses Retur')); await m.el(/^Mengembalikan stok produk/); });
    await K(91); await S(/^Mengembalikan stok produk/, 'Saldo', undefined, { nama: 'Masuk ke Saldo Merek' });
    await menu('Biaya Produksi');
    await K(92); await X(baris('Biaya Produksi'), 'Produksi', 'Laporan Biaya Produksi', { nama: 'Biaya Produksi' }); await X(baris('Laporan Biaya Produksi'), 'dibayar', 'Total Dibayar', { nama: 'Laporan Biaya Produksi' });
    await K(93); await S({ t: 'Belum Lunas', n: 0, dalam: isi }, 'belum', undefined, { nama: 'Belum Lunas', tepi: 5 });
    await menu('Pembelian Stok');
    await K(94); await X(baris('Pembelian Stok'), 'Stok', 'Beli Stok', { nama: 'Pembelian Stok' }); await S(btn('Beli Stok'), 'mencatat', undefined, { ...pas, nama: 'Beli Stok' });
    await K(95); await S(/^Beli barang untuk ready stock/, 'Stoknya', undefined, { nama: 'Stok bertambah, uang keluar tercatat' });
  },
  // 7. Katalog
  7: async (m) => {
    const { K, S, X, gulir, btn } = m, menu = keMenu(m);
    await menu(/^KATALOG$/i, 250);
    await K(96); await S({ t: /^KATALOG$/i, dalam: isi }, 'Katalog', undefined, { nama: 'Katalog', tepi: 6 });
    await K(97); await X(baris('Daftar Merek'), 'Merek', /^\d+ data · ketuk/, { nama: 'Daftar Merek' });
    await K(98); await S({ t: 'Siska', n: 1, dalam: isi }, 'admin', undefined, { nama: 'Admin pemegang merek', tepi: 5 });
    await menu('Kategori & Segmen');
    await K(99); await X(baris('Kategori & Segmen'), 'Segmen', 'Gamis', { nama: 'Kategori & Segmen' });
    await K(100); await S({ t: 'Gamis', n: 0, dalam: isi }, 'Gamis', 1.95, { nama: 'Gamis', tepi: 8 }); await S({ t: 'Tunik', n: 0, dalam: isi }, 'Tunik', 'misalnya#2', { nama: 'Tunik', tepi: 8 }); await S({ t: 'Anak', n: 0, dalam: isi }, 'Anak', 'atau#2', { nama: 'Anak', tepi: 8, y: 330 }); await S({ t: 'Dewasa', n: 0, dalam: isi }, 'Dewasa', undefined, { nama: 'Dewasa', tepi: 8 });
    await K(101); await gulir(420, 1700);
    await menu('Rail Custom Beranda');
    await K(102); await X(baris('Rail Custom Beranda'), 'Beranda', 'Buat Rail Baru', { nama: 'Rail Custom Beranda' });
    await K(103); await S(/^Rail custom adalah baris produk/, 'Koleksi', 'Isinya', { nama: 'Contoh: Koleksi Lebaran' }); await S(/^• Isinya bisa produk/, 'Isinya', undefined, { nama: 'Isi rail' });
    await menu('Template Variasi');
    await K(104); await X(baris('Template Variasi'), 'Variasi', 'Buat Template Baru', { nama: 'Template Variasi' });
    await K(105); await S(btn('Buat Template Baru'), 'pilih', undefined, { ...pas, nama: 'Buat Template Baru' });
    await menu('Cetak Barcode');
    await K(106); await X(baris('Cetak Barcode'), 'Barcode', 'Hanya stok tersedia', { nama: 'Cetak Barcode' });
    await K(107); await X({ t: 'EARTH / 2', naik: 'tombol', dalam: isi }, 'variannya', undefined, { nama: 'Pilih varian' });
    await S({ css: 'main input:not([type=checkbox])', n: 1 }, 'isi', 'lalu', { ...pas, nama: 'Isi jumlah' }); await S({ t: /^Cetak \(\d+\)$/, naik: 'tombol' }, 'cetak', undefined, { ...pas, nama: 'Cetak' });
    await K(108); await S({ t: /^\d+ varian · \d+ label$/ }, 'Label', undefined, { nama: 'Label barang', tepi: 6 });
  },
  // 8. Pelanggan & Admin
  8: async (m) => {
    const { K, S, X, gulir, btn, luar } = m, menu = keMenu(m);
    await menu(/^PELANGGAN & ADMIN$/i, 250);
    await K(109); await S({ t: /^PELANGGAN & ADMIN$/i, dalam: isi }, 'Pelanggan', undefined, { nama: 'Pelanggan & Admin', tepi: 6 });
    await K(110); await X(baris('Grup Pelanggan'), 'Pelanggan', 'Admin Handler Otomatis', { nama: 'Grup Pelanggan' });
    await K(111); await S({ t: /^NAMA GRUP$/i, naik: 1, n: 0, dalam: isi }, 'levelnya', undefined, { nama: 'Nama grup', y: 330 });
    await K(112); await S({ t: /^AUTO NAIK KE GRUP INI$/i, n: 0, dalam: isi }, 'syarat', undefined, { nama: 'Auto naik ke grup ini', tepi: 6 });
    await K(113); await S({ t: 'Diskon per Merek', n: 1, dalam: isi }, 'Diskon#2', undefined, { nama: 'Diskon per Merek', tepi: 6 });
    await K(114); await S({ t: 'Admin Handler Otomatis', naik: 1, dalam: isi }, 'diatur', undefined, { nama: 'Admin Handler Otomatis', tepi: 6, y: 330 });
    await menu('Program Poin');
    await K(115); await X(baris('Program Poin'), 'Poin', 'Buat Program Poin', { nama: 'Program Poin' }); await S(/^Tiap Rp 200/, 'setiap', undefined, { nama: 'Aturan poin' });
    await K(116); await X(btn('Penukaran'), 'Poinnya', 'Tukar Poin ke Saldo', { nama: 'Penukaran' }); await S({ t: 'Tukar Poin ke Saldo', naik: 1, dalam: isi }, 'ditukar', undefined, { nama: 'Tukar poin' });
    await menu('Manajemen Admin');
    await K(117); await X(baris('Manajemen Admin'), 'Admin', 'Tambah Admin Baru', { nama: 'Manajemen Admin' });
    await K(118); await S(btn('Tambah Admin Baru'), 'Tambah', undefined, { ...pas, nama: 'Tambah Admin Baru' });
    await K(119); await gulir(520, 2600);
    await luar(async () => { await m.atas(); });
    await K(120); await X(btn('Perizinan Admin'), 'Admin', /izin$/, { nama: 'Perizinan Admin' });
    await K(121); await X({ t: 'Siska', naik: 'tombol', dalam: isi }, 'gudang', async () => { const h = await m.el('Keuangan & Laporan'); await h.evaluate((e) => e.scrollIntoView({ block: 'center' })); }, { nama: 'Siska' }); await S({ t: 'Keuangan & Laporan', naik: 'tombol' }, 'laporan', undefined, { ...pas, nama: 'Keuangan & Laporan' });
    await luar(async () => { await m.page.reload({ waitUntil: 'domcontentloaded', timeout: 60000 }); await m.el('Tambah Admin Baru', 25000); });
    await K(122); await X(btn('Log Aktivitas'), 'Aktivitas', 'Unduh CSV', { nama: 'Log Aktivitas' }); await S({ t: /^admin menandai lunas/, n: 0 }, 'siapa', 'jam', { nama: 'Siapa melakukan apa', y: 420 }); await S({ t: /^\d+ Des, \d\d\.\d\d$/, n: 0 }, 'jam', undefined, { nama: 'Jam' });
    await menu('Komisi Admin');
    await K(123); await X(baris('Komisi Admin'), 'Admin', 'Ubah setelan', { nama: 'Komisi Admin' }); await S(/^REKAP PER ADMIN$/i, 'tiap', undefined, { nama: 'Rekap per admin', tepi: 6 });
  },
  // 9. Pengaturan: tampilan dan aturan
  9: async (m) => {
    const { K, S, X, gulir, btn } = m, menu = keMenu(m), buka = ke(m);
    const setel = (t) => ({ t, dalam: isi, naik: 1 });
    await menu(/^PENGATURAN$/i, 250);
    await K(124); await S({ t: /^PENGATURAN$/i, dalam: isi }, 'Pengaturan', 'Kita', { nama: 'Pengaturan', tepi: 6 }); await X(baris('Pengaturan Website'), 'Website', 'Nama Toko & Logo', { nama: 'Pengaturan Website' });
    await K(125); await S([{ t: 'Nama toko', dalam: isi }, { css: 'main input', n: 0 }], 'Nama', 'logo', { nama: 'Nama toko' }); await S({ t: 'Ganti Logo', naik: 'tombol' }, 'logo', 'nomor', { ...pas, nama: 'Logo' }); await S([{ t: 'Nomor WhatsApp', dalam: isi }, { css: 'input', n: 0, dalam: { t: 'WhatsApp Admin', naik: 'kartu' } }], 'admin', undefined, { nama: 'Nomor WhatsApp' });
    await K(126); await S({ t: 'Pembeli', dalam: isi, n: 0 }, 'aturan', undefined, { nama: 'Pembeli', tepi: 6 });
    await K(127); await S(setel('Pendaftaran Pelanggan Baru'), 'Pendaftaran', undefined, { nama: 'Pendaftaran Pelanggan Baru' });
    await K(128); await S(setel('Pembeli Tanpa Akun'), 'Pembeli', -0.8, { nama: 'Pembeli Tanpa Akun' });
    await K(129); await S(setel('Batas Keep Ready Stock'), 'mengatur', undefined, { nama: 'Batas Keep Ready Stock' });
    await K(130); await S(/^Keep ready stock yang belum dibayar hangus/, 'lewat', undefined, { nama: 'Hangus otomatis' });
    await K(131); await S(setel('Tempo Bayar Tagihan'), 'Tempo', undefined, { nama: 'Tempo Bayar Tagihan' });
    await K(132); await S({ t: 'Simpan Setelan', naik: 'tombol' }, 'Simpan', undefined, { ...pas, nama: 'Simpan Setelan' });
    await menu('Tampilan Website');
    await K(133); await X(baris('Tampilan Website'), 'Website', 'Susunan Beranda', { nama: 'Tampilan Website' });
    await K(134); await S({ t: 'Warna Tema', naik: 1, dalam: isi }, 'warna', 'pasang', { nama: 'Warna Tema', tepi: 6 }); await S({ t: 'Banner Beranda', naik: 1, dalam: isi }, 'banner', 'atur', { nama: 'Banner Beranda', tepi: 6 }); await S({ t: 'Susunan Beranda', naik: 1, dalam: isi }, 'urutan', undefined, { nama: 'Susunan Beranda', tepi: 6 });
    await menu('Media Sosial & Marketplace');
    await K(135); await X(baris('Media Sosial & Marketplace'), 'Marketplace', 'Pixel Iklan', { nama: 'Media Sosial & Marketplace' }); await S(baris('Link Media Sosial & Marketplace'), 'link', undefined, { ...pas, nama: 'Link media sosial' });
    await K(136); await S(baris('Link Bio'), 'Link', undefined, { ...pas, nama: 'Link Bio' });
    await K(137); await S(baris('Posting Otomatis'), 'Posting', 'dan', { ...pas, nama: 'Posting Otomatis' }); await S(baris('Pixel Iklan'), 'Pixel', undefined, { ...pas, nama: 'Pixel Iklan' });
    await menu('Shopee');
    await K(138); await S([baris('Shopee'), baris('TikTok Shop')], 'Shopee', 'menghubungkan', { ...pas, nama: 'Shopee dan TikTok Shop' }); await X(baris('Shopee'), 'marketplace', 'Koneksi & Status', { nama: 'toko marketplace' });
    await K(139); await S(baris('Koneksi & Status'), 'terhubung', undefined, { ...pas, nama: 'Koneksi & Status' });
    await K(140); await S(baris('Ekspor ke Shopee (file Excel)'), 'Produknya', undefined, { ...pas, nama: 'Ekspor lewat file Excel' });
  },
  // 10. Pengaturan: rekening, ongkir, cetak
  10: async (m) => {
    const { K, S, X, gulir, btn } = m, menu = keMenu(m);
    await menu('Pengaturan Website', 300);
    await K(141); await gulir(await m.page.evaluate(() => scrollY + 380), 1500);
    await menu('Pengaturan Print');
    await K(142); await X(baris('Pengaturan Print'), 'Print', 'Cetak Contoh', { nama: 'Pengaturan Print' }); await S([btn('Label Resi'), btn('Surat Jalan'), btn('Struk Kasir'), btn('Detail Tagihan')], 'label', undefined, { ...pas, nama: 'Label, surat jalan, struk, tagihan' });
    await K(143); await S(btn('Cetak Contoh'), 'Cetak', undefined, { ...pas, nama: 'Cetak Contoh' });
    await menu('Template WhatsApp');
    await K(144); await X(baris('Template WhatsApp'), 'WhatsApp', 'Bagikan Tagihan ke WhatsApp', { nama: 'Template WhatsApp' });
    await K(145); await X({ t: 'Bagikan Tagihan ke WhatsApp', naik: 'tombol' }, 'diubah', undefined, { nama: 'Bagikan Tagihan ke WhatsApp' });
    await K(146); await S({ t: '[nama pelanggan]', n: 1, dalam: isi }, 'tulisan', undefined, { nama: 'Tulisan dalam kurung siku' });
    await K(147); await S({ t: '[total tagihan]', n: 0, dalam: isi }, 'otomatis', undefined, { nama: 'Diisi otomatis' });
    await menu('Pengaturan Ekspedisi');
    await K(148); await X(baris('Pengaturan Ekspedisi'), 'Ekspedisi', 'Kecamatan lokasi toko', { nama: 'Pengaturan Ekspedisi' });
    await K(149); await S([{ t: 'Kecamatan lokasi toko', dalam: isi }, { css: 'main input', n: 0 }], 'Lokasi', undefined, { nama: 'Kecamatan lokasi toko' });
    await menu('Pengaturan Rekening');
    await K(150); await X(baris('Pengaturan Rekening'), 'Rekening', 'Tambahkan Rekening', { nama: 'Pengaturan Rekening' });
    await K(151); await S(btn('Tambahkan Rekening'), 'Tambahkan', undefined, { ...pas, nama: 'Tambahkan Rekening' });
    await K(152); await S({ t: '1234567890', n: 0 }, 'nomornya', undefined, { nama: 'Nomor rekening', tepi: 6 });
    await K(153); await S({ t: 'Kode Unik Transfer', naik: 1, dalam: isi }, 'Kode', 'dan', { nama: 'Kode Unik Transfer', tepi: 6 }); await S({ t: 'Cek Transfer Otomatis', naik: 1, dalam: isi }, 'Cek', undefined, { nama: 'Cek Transfer Otomatis', tepi: 6 });
    await menu('Penomoran Dokumen');
    await K(154); await X(baris('Penomoran Dokumen'), 'Dokumen', 'Nomor Pengiriman', { nama: 'Penomoran Dokumen' }); await S({ t: /^Nomor Tagihan/, n: 0, dalam: isi }, 'tagihan', 'dan', { nama: 'Nomor tagihan' }); await S({ t: 'Nomor Pengiriman', dalam: isi }, 'pengiriman', undefined, { nama: 'Nomor pengiriman' });
    await menu('Halaman Tutorial');
    await K(155); await X(baris('Halaman Tutorial'), 'Tutorial', 'Tutorial & Panduan Pelanggan', { nama: 'Halaman Tutorial' }); await S(/^Konten ini tampil di halaman/, 'dibaca', undefined, { nama: 'Panduan untuk pelanggan' });
    await menu('Integrasi AI');
    await K(156); await X(baris('Integrasi AI'), 'AI', 'Sambungkan Claude atau ChatGPT', { nama: 'Integrasi AI', tunda: 0.3 });
    await K(157); await S(/^Tanya data toko langsung/, 'tanya', undefined, { nama: 'Tanya data toko', paksa: false });
  },
  // 11. Komunikasi, langganan, data
  11: async (m) => {
    const { K, S, X, gulir, btn, nav } = m, menu = keMenu(m);
    await menu(/^KOMUNIKASI$/i, 250);
    await K(158); await S({ t: /^KOMUNIKASI$/i, dalam: isi }, 'Komunikasi', undefined, { nama: 'Komunikasi', tepi: 6 });
    await K(159); await X(baris('Broadcast & Popup'), 'Up', 'Pemberitahuan Baru', { nama: 'Broadcast & Popup' });
    await K(160); await S(/^Muncul di bell/, 'notifikasi', undefined, { nama: 'Masuk ke notifikasi pelanggan' });
    await K(161); await X(btn('Popup Toko'), 'Toko', 'Buat Popup', { nama: 'Popup Toko' }); await S(/^Popup muncul di halaman/, 'muncul', undefined, { nama: 'Kapan popup muncul' });
    await menu('Kritik & Saran');
    await K(162); await X(baris('Kritik & Saran'), 'Saran', /^RATA-RATA BINTANG$/i, { nama: 'Kritik & Saran' });
    await menu(/^LANGGANAN & DATA$/i, 250);
    await K(163); await S({ t: /^LANGGANAN & DATA$/i, dalam: isi }, 'Langganan', undefined, { nama: 'Langganan & Data', tepi: 6 });
    await K(164); await S(baris('Langganan Toko'), 'Langganan', undefined, { ...pas, nama: 'Langganan Toko' });
    await K(165); await S(baris('Langganan Toko'), 'Nomor', undefined, { ...pas, nama: 'Langganan Toko' });
    await K(166); await S(baris('Riwayat Update Website'), 'Riwayat', undefined, { ...pas, nama: 'Riwayat Update Website' });
    await K(167); await X(baris('Import & Export Data'), 'Data', 'Data Pelanggan', { nama: 'Import & Export Data' }); await gulir(260, 900);
    await K(168); await S({ css: 'main button, main a', t: 'Template', n: 0 }, 'Template', 'isi', { ...pas, nama: 'Template' }); await S({ t: /^Pilih File Excel/, naik: 'tombol', n: 0 }, 'unggah', undefined, { ...pas, nama: 'Unggah file' });
    await menu('Stok Opname');
    await K(169); await X(baris('Stok Opname'), 'Opname', 'Scan Stok Opname', { nama: 'Stok Opname' });
    await K(170); await S({ t: 'Import & Export Stok Opname', naik: 'tombol' }, 'Excel', 'atau', { ...pas, nama: 'Lewat Excel' }); await S({ t: 'Scan Stok Opname', naik: 'tombol' }, 'scan', undefined, { ...pas, nama: 'Scan Stok Opname' });
    await menu('Backup & Restore Toko');
    await K(171); await S(baris('Backup & Restore Toko'), 'Backup', undefined, { ...pas, nama: 'Backup & Restore Toko' });
    await K(172); await S({ t: /^Cadangkan \/ pulihkan/, dalam: isi }, 'Restore', undefined, { nama: 'Cadangkan dan pulihkan' });
    await K(173); await S(baris('Reset Data'), 'Reset', undefined, { ...pas, nama: 'Reset Data' });
    await K(174); await S({ t: /^Hapus massal data/, dalam: isi }, 'dibuka', undefined, { nama: 'Hapus massal data toko' });
    await K(175); await S({ t: 'Logout', naik: 'tombol' }, 'Log', undefined, { ...pas, nama: 'Logout' });
    await K(176); await gulir(0, 1700);
    await K(177); await S(baris('Pengaturan Website'), 'Website', 'Rekening', { ...pas, nama: 'Pengaturan Website', ms: 600 }); await S([baris('Pengaturan Ekspedisi'), baris('Pengaturan Rekening')], 'Rekening', undefined, { ...pas, nama: 'Pengaturan Rekening dan Ekspedisi' });
    await K(178); await gulir(0, 1500); await S(nav('Akun'), 'berikutnya', undefined, { tepi: -2, nama: 'Akun' });
  },
};
