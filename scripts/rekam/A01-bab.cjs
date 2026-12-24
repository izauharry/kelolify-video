/**
 * Isi 11 bab A01: apa yang diklik (X) dan disorot (S) pada kata mana. K(n) = kalimat ke-n mulai.
 * Dipakai A01-kenalan-halaman-admin.cjs. Tombol yang mengubah data hanya disorot.
 */
const SEMUA_MEREK = 'Semua Merek';
module.exports = {
  // 1. Menu admin
  1: async ({ K, S, X, buka, gulir, nav, kartu, jeda, atas }) => {
    await buka('/admin', 'Butuh Tindakan');
    await K(1); await gulir(520, 2600);
    await K(2); await gulir(1250, 2800);
    await K(3); await gulir(500, 2600);
    await K(4); await gulir(0, 2400);
    await K(5);
    await K(6); await S([nav('Produk'), nav('Akun')], 'enam', undefined, { tepi: -1, nama: 'Menu bawah' });
    await K(7);
    const N = [['Produk', 'Produk', 'PreOrder'], ['PreOrder', 'PreOrder', 'Keep'], ['Keep & Kirim', 'Keep', 'Tagihan'], ['Tagihan', 'Tagihan', 'Saldo'], ['Saldo', 'Saldo', 'Akun'], ['Akun', 'Akun', undefined]];
    for (const [t, a, b] of N) await S(nav(t), a, b, { tepi: -2 });
    await K(8); await S(nav('Tagihan'), 'merah', undefined, { tepi: -2, nama: 'Angka merah di Tagihan' });
    await K(9); await X({ css: 'button[aria-label*="otif"]' }, 'atas', /^Belum dibaca/, { nama: 'Lonceng' });
    await K(10);
    await S({ t: 'Pesanan PO Baru', naik: 2 }, 'pesanan', 'pengajuan', { nama: 'Pesanan PO Baru' });
    await S({ t: 'Pengajuan Tagihan', naik: 2 }, 'pengajuan', 'bukti', { nama: 'Pengajuan Tagihan' });
    await S({ t: 'Bukti transfer pembeli umum', naik: 2 }, 'bukti', undefined, { nama: 'Bukti transfer' });
    await K(11); await X({ t: 'Pengaturan', naik: 'tombol', n: -1 }, 'Pengaturan', 'Notifikasi HP (Push)');
    await K(12); await S({ t: 'Notifikasi HP (Push)', naik: 2 }, 'Notifikasi', undefined, { nama: 'Notifikasi HP (Push)' });
    await K(13); await S('Pengajuan tagihan', 'dimatikan', undefined, { y: 420 });
    await K(14); await S(/^Pilih notifikasi yang ingin/, 'dimatikan', undefined, { nama: 'Berlaku untuk semua admin' });
  },
  // 2. Dashboard
  2: async ({ K, S, X, buka, gulir, btn, kartu, atas, jeda }) => {
    await buka('/admin', 'Butuh Tindakan');
    await K(15); await S({ t: 'Dashboard', css: 'h1,h2' }, 'Dashboard', undefined, { nama: 'Dashboard' });
    await K(16); await gulir(420, 1700); await gulir(90, 1200);
    await K(17); await S(btn('Hari Ini'), 'hari', 'tujuh', { tepi: 0 }); await S(btn('7 Hari'), 'tujuh', 'bulan', { tepi: 0 }); await X(btn('Bulan Ini'), 'bulan', undefined, { tunda: 0.4 });
    await K(18); await S([kartu('Tagihan perlu ACC'), { t: 'Notifikasi bank berhenti', naik: 'kartu', lebar: 90 }].map((d) => ({ ...d, lebar: 90 })), 0.2, undefined, { nama: 'Butuh Tindakan', y: 340 });
    await K(19); await S({ t: 'Tagihan perlu ACC', naik: 'kartu', lebar: 90 }, 'tagihan', 'pembayaran'); await S({ t: 'Pembayaran Perlu Dikonfirmasi', naik: 'kartu', lebar: 90 }, 'pembayaran');
    await K(20); await S({ t: 'Tagihan perlu ACC', naik: 'kartu', lebar: 90 }, 'kotaknya');
    await K(21); await S(['Omset', /^Penjualan bersih/, /^dari Rp/], 'omzet', undefined, { y: 330, paksa: true, nama: 'Omset' });
    await K(22); await S(['Uang Masuk', /^Tagihan, DP, top-up/], 'Uang', undefined, { y: 260, paksa: true, nama: 'Uang Masuk' });
    await K(23); await S({ t: 'Tagihan terbayar', naik: 1 }, 'tagihan', 'DP'); await S({ t: 'DP masuk', naik: 1 }, 'DP', 'top'); await S({ t: 'Top-up saldo', naik: 1 }, 'top');
    await K(24); await S('Omset', 'omzet', 'Uang', { y: 180, paksa: true }); await S('Uang Masuk', 'Uang', undefined);
    await K(25); await S(kartu('Tagihan Belum Lunas'), 0.3, undefined, { y: 330, paksa: true, tepi: 0, nama: 'Tagihan Belum Lunas' });
    await K(26); await S(/^Sudah dikirim Rp/, 'terlihat', undefined, { nama: 'Sudah dikirim' });
    await K(27); await S(kartu('Total Deposit Pelanggan'), 0.3, undefined, { tepi: 0, nama: 'Total Deposit Pelanggan' });
    await K(28); await S('Operasional', 'Operasional', 'pesanan', { y: 200, paksa: true }); await S('Order Keep', 'pesanan', 'paket'); await S({ t: 'Pengiriman', css: 'p,h3,span,div', n: 0, dalam: { css: 'main' } }, 'paket', 'ongkirnya'); await S('Ongkir Paket', 'ongkirnya');
    await K(29); await S('Rincian', 'Rincian', 'penjualan', { y: 200, paksa: true }); await S('Penjualan per Admin', 'penjualan', 'pemasukan'); await S('Pemasukan per Metode', 'pemasukan');
    await K(30); await S('Produk Terlaris', 'Produk', 'Pelanggan', { y: 520 }); await S('Pelanggan Teratas', 'Pelanggan');
    await K(31); await gulir(0, 700); await S(btn('Laporan', 0), 'tombol', undefined, { tepi: 2, nama: 'Laporan' });
    await K(32); await S(['Omset', /^Penjualan bersih/, /^dari Rp/], 'uang', undefined, { y: 330, paksa: true, nama: 'Kartu soal uang' });
  },
  // 3. Pusat Tindakan
  3: async ({ K, S, X, buka, gulir, btn, kartu }) => {
    await buka('/admin', 'Butuh Tindakan');
    await K(33); await X({ t: 'Pusat Tindakan', naik: 'kartu', dalam: { css: 'main' } }, 'Pusat', 'Perlu ditindak', { tunda: 0.5, nama: 'Pusat Tindakan' });
    await K(34); await gulir(260, 1300); await gulir(0, 1000);
    await K(35); await S(btn('Orderan Saya'), 0.35, undefined, { tepi: 0 });
    await K(36); await X(btn('Semua'), 'Semua', /^Orderan semua pelanggan/, { nama: 'Semua' });
    await K(37); await S({ t: /^\d+ Tugas$/, dalam: { css: 'main' } }, 'besar', undefined, { nama: 'Jumlah tugas' });
    await K(38); await S(/lewat 7 hari$/, 'lewat', undefined, { nama: 'Lewat 7 hari' });
    await K(39); await S(['Kerjakan Dulu', /^Urut dari nominal/], 0.3, undefined, { nama: 'Kerjakan Dulu' });
    await K(40); await S(/^Rp [\d.]+ · \d+ tugas/, 'nominal', 'paling', { nama: 'Nominal' }); await S({ t: /^terlama \d+ hari$/, n: 0 }, 'paling', undefined, { nama: 'Paling lama' });
    await K(41); await S('Keep Produk', 'dikelompokkan', undefined, { y: 200, paksa: true });
    const baris = (t) => ({ t, naik: 'tombol' });
    await K(42); await S(baris('Keep Sudah Ready'), 0.35, undefined, { tepi: 0, nama: 'Keep Sudah Ready' });
    await K(43); await S(baris('Siap Packing'), 0.35, undefined, { tepi: 0, nama: 'Siap Packing' });
    await K(44); await S(baris('Alamat Belum Ada'), 0.35, undefined, { tepi: 0, nama: 'Alamat Belum Ada' });
    await K(45); await S(baris('Paket Belum Diterima'), 0.35, undefined, { tepi: 0, nama: 'Paket Belum Diterima' });
    await K(46); await S(baris('Perlu ACC'), 'perlu', 'belum', { tepi: 0, y: 260, paksa: true, nama: 'Perlu ACC' }); await S(baris('Belum Lunas'), 'belum', 'pembayaran', { tepi: 0, nama: 'Belum Lunas' }); await S(baris('Pembayaran Perlu Dikonfirmasi'), 'pembayaran', undefined, { tepi: 0, nama: 'Pembayaran Perlu Dikonfirmasi' });
    await K(47); await gulir(560, 450); await X(baris('Keep Sudah Ready'), 'kartu', /^Perlu dihubungi/, { nama: 'Keep Sudah Ready' });
    await K(48); await S(btn('Chat WA'), 'klik', undefined, { tepi: 0 });
    await K(49); await S({ css: 'button', t: /^$/, n: 0, dalam: { t: 'Chat WA', naik: 'kartu' } }, 'tandai', undefined, { tepi: 0, nama: 'Sudah dihubungi' });
    await K(50); await gulir(420, 2400);
  },
  // 4. Produk
  4: async ({ K, S, X, buka, gulir, nav, btn, kartu, luar, klikLuar, atas }) => {
    await buka('/admin/pusat-tindakan', 'Perlu ditindak');
    const tab = (t) => ({ t: new RegExp(`^${t} ?\\d+$`), naik: 'tombol', dalam: { css: 'main' } });
    await K(51); await X(nav('Produk'), 'Produk', 'Daftar Produk', { nama: 'Produk' });
    await K(52); await gulir(200, 1200); await gulir(0, 900);
    await K(53); await X(btn('Tambah Produk'), 'Tambah', 'TIPE PRODUK', { tunda: 0.45, nama: 'Tambah Produk' });
    await K(54); await S({ t: 'Pre-order', naik: 'tombol' }, 'Pre', 'Ready', { tepi: 0 }); await S({ t: 'Ready Stok', naik: 'tombol' }, 'Ready', undefined, { tepi: 0 });
    await K(55); await S(btn('Variasi'), 'Variasi', 'Harga', { tepi: -2 }); await S(btn('Harga'), 'Harga', 'Berat', { tepi: -2 }); await S(btn('Berat'), 'Berat', 'sampai', { tepi: -2 }); await S(btn('Stok'), 'Stok', undefined, { tepi: -2 });
    await buka('/admin/products', 'Daftar Produk');
    await K(56); await S({ css: 'main a, main button', t: /^Buat Produk Cepat/ }, 'Buat', undefined, { tepi: 1, nama: 'Buat Produk Cepat' });
    await K(57); await S('PO harga menyusul', 0.3, undefined, { tepi: 2 });
    await K(58); await S([tab('Pre-order'), tab('Arsip')], 'tiga', 'pre', { tepi: 0, nama: 'Daftar barang' }); await S(tab('Pre-order'), 'Pre', undefined, { tepi: 0, nama: 'Pre-order' });
    await K(59); await X(tab('Ready Stock'), 'Stock', /^Stok: /, { nama: 'Ready Stock' });
    await K(60); await S(/^Stok: \d+ pcs$/, 'sisa', 'berapa', { nama: 'Sisa stok' }); await S(/^\d+ reseller · \d+ pcs$/, 'berapa', undefined, { nama: 'Yang dipesan' });
    await K(61); await X(tab('Arsip'), 'Arsip', 'Closed PO', { nama: 'Arsip' });
    await luar(async () => { await klikLuar(tab('Ready Stock')); await atas(); });
    await K(62); await S([btn('Edit'), btn('Hapus')], 'lima', undefined, { tepi: -1, nama: 'Lima tombol' });
    await K(63); await S(btn('Edit'), 0.25, undefined, { tepi: -2 });
    await K(64); await S(btn('Duplikat'), 0.25, undefined, { tepi: -2 });
    await K(65); await S(btn('Order'), 0.25, undefined, { tepi: -2 });
    await K(66); await S(btn('Arsipkan'), 0.25, undefined, { tepi: -2 });
    await luar(async () => { await klikLuar(tab('Arsip')); await atas(); });
    await K(67); await S(btn('Publikasi'), 'Publikasi', undefined, { tepi: -2 });
    await K(68); await X(btn('Closed PO'), 'PO', 'Buka PO Lagi', { nama: 'Closed PO' }); await S(btn('Buka PO Lagi'), 'Buka', undefined, { tepi: -2 });
    await K(69); await S(btn('Hapus'), 'Hapus', undefined, { tepi: -2 });
  },
  // 5. PreOrder
  5: async ({ K, S, X, buka, gulir, nav, btn, kartu, luar, klikLuar, atas, el, page }) => {
    await buka('/admin/products', 'Daftar Produk');
    await K(70); await X(nav('PreOrder'), 'PreOrder', SEMUA_MEREK, { nama: 'PreOrder' }); await S(btn('PO'), 'PO', 'dan', { tepi: -2 }); await S(btn('Produksi'), 'Produksi', undefined, { tepi: -2 });
    await K(71); await S(btn('Merek Saya'), 0.35, undefined, { tepi: 0 });
    await K(72); await X(btn(SEMUA_MEREK), 'Merek', /^PO KAKADEDE/, { nama: 'Semua Merek' });
    await K(73); await S(btn('Open PO'), 0.35, undefined, { tepi: 0 });
    await K(74); await S({ t: /reseller · 3 pcs$/ }, 'jumlah', 'tanggal', { nama: 'Jumlah pesanan' }); await S({ t: /^Tutup PO: 11/ }, 'tanggal', undefined, { nama: 'Tanggal tutup PO' });
    await K(75); await X(/^PO KAKADEDE/, 'kartunya', 'Rekap Per Varian', { nama: 'Kartu PO' }); await gulir(120, 900);
    await K(76); await S(btn('Rekap Per Varian'), 0.35, 'warna', { tepi: -2, nama: 'Rekap Per Varian' }); await S({ t: 'DENIM', naik: 'kartu' }, 'warna', undefined, { tepi: 0, nama: 'Warna dan ukuran' });
    await K(77); await X(btn('Rekap Per Pelanggan'), 'Pelanggan', 'Rekap Excel', { nama: 'Rekap Per Pelanggan' });
    await K(78); await S(btn('Tambah Pesanan Manual'), 'Tambah', undefined, { tepi: 0 });
    await K(79); await S({ t: 'Tutup PO', naik: 'tombol', n: 0 }, 'Tutup', undefined, { tepi: 0, nama: 'Tutup PO' });
    await K(80); await gulir(0, 1200);
    await luar(async () => { await page.goto('https://contoh.kelolify.com/admin/preorder', { waitUntil: 'load' }); await klikLuar(btn(SEMUA_MEREK)); await el(/^PO KAKADEDE/); await atas(); });
    await K(81); await X(btn('Closed PO'), 'Closed', 'Gamis Raya', { tunda: 0.45, nama: 'Closed PO' });
    await luar(async () => { await klikLuar('Gamis Raya'); await el('Salin & Kirim WA', 25000); await page.evaluate(() => window.scrollTo(0, 210)); });
    await K(82); await S(btn('Salin & Kirim WA'), 'Salin', undefined, { tepi: 0 });
    await K(83); await X({ t: 'Pilih Semua Varian', css: 'label,span,p,div', n: -1 }, 'variannya', 'Submit ke Produksi', { nama: 'Centang varian' }); await S({ t: 'Submit ke Produksi', naik: 'tombol', n: -1 }, 'Submit', undefined, { tepi: 0, nama: 'Submit ke Produksi' });
    await K(84); await S(btn('Buka Kembali'), 'Buka', undefined, { tepi: 0 });
  },
  // 6. Produksi
  6: async ({ K, S, X, buka, gulir, btn, kartu, luar, klikLuar, atas, el }) => {
    await luar(async () => {});
    await buka('/admin/preorder', SEMUA_MEREK);
    await luar(async () => { await klikLuar(btn(SEMUA_MEREK)); await el(/^PO KAKADEDE/); await atas(); });
    await K(85); await X(btn('Produksi'), 'Produksi', 'Dalam Produksi', { nama: 'Produksi' });
    await luar(async () => { await klikLuar(btn(SEMUA_MEREK)); await el('Rossa Legging', 20000); await atas(); });
    await K(86); await S(btn('Dalam Produksi'), 0.35, undefined, { tepi: 0 });
    await K(87); await X(btn('Belum Ready'), 'Ready', /pcs belum ready/, { nama: 'Belum Ready' });
    await K(88); await S([/^Ready 9\/15 pcs$/, '60%'], 0.3, undefined, { nama: 'Pcs yang sudah datang', tepi: 5 });
    await K(89); await X(btn('Ready'), 'Ready', undefined, { nama: 'Ready' });
    await K(90); await X(btn('Selesai'), 'Selesai', undefined, { nama: 'Selesai' });
    await luar(async () => { await klikLuar(btn('Dalam Produksi')); await el('Rossa Legging', 20000); await atas(); });
    await K(91); await S({ t: /^Belum Lunas ?\d+$/, naik: 'tombol' }, 'Belum', undefined, { tepi: 0, nama: 'Belum Lunas' });
    await K(92); await S({ t: 'Belum Lunas', n: 0 }, 0.3, undefined, { tepi: 2, nama: 'Label Belum Lunas' });
    await K(93); await S({ t: /^HPP Belum Diisi ?\d+$/, naik: 'tombol' }, 0.35, undefined, { tepi: 0, nama: 'HPP Belum Diisi' });
    await K(94); await S(/^Biaya Produksi: HPP belum diisi/, 0.4, undefined, { nama: 'Biaya Produksi' });
  },
  // 7. Keep
  7: async ({ K, S, X, buka, gulir, nav, btn, kartu, luar, klikLuar, atas, el, page }) => {
    const Sari = { t: 'Sari', naik: 'kartu' };
    const sel = (t) => ({ t, naik: 1, dalam: Sari });
    await buka('/admin/preorder', SEMUA_MEREK);
    await K(95); await X(nav('Keep & Kirim'), 'Kirim', 'Sari', { nama: 'Keep & Kirim' });
    await K(96); await S(btn('Keep'), 'Keep', 'setiap', { tepi: -2, nama: 'Keep' }); await S({ t: 'Budi', naik: 'kartu' }, 'setiap', undefined, { tepi: 0, nama: 'Kartu pelanggan' });
    await K(97); await S({ t: 'Agen', dalam: { t: 'Budi', naik: 'kartu' } }, 'level', 'admin', { tepi: 0, nama: 'Level' }); await S({ t: 'admin', dalam: { t: 'Budi', naik: 'kartu' } }, 'admin', undefined, { tepi: 0, nama: 'Admin pemegang' });
    await K(98); await S(sel('Sudah Ready'), 0.35, undefined, { tepi: -1, nama: 'Sudah Ready' });
    await K(99); await S(sel('Belum Ready'), 0.35, undefined, { tepi: -1, nama: 'Belum Ready' });
    await K(100); await S(sel('Lunas'), 0.3, 'Belum', { tepi: -1, nama: 'Lunas' }); await S(sel('Belum lunas'), 'Belum', undefined, { tepi: -1, nama: 'Belum lunas' });
    await K(101); await S(sel('Belum ditagihkan'), 0.35, undefined, { tepi: -1, nama: 'Belum ditagihkan' });
    await K(102); await S({ t: /^Rp [\d.]+$/, dalam: Sari }, 'kanan', undefined, { nama: 'Nominal belum lunas' });
    await K(103); await X(btn('Filter'), 'Filter', 'Filter Keep', { nama: 'Filter' });
    await K(104); await S({ t: 'Lunas, belum dikirim', naik: 'kartu' }, 'Lunas', undefined, { tepi: 0, nama: 'Lunas, belum dikirim' });
    await luar(async () => { await page.goto('https://contoh.kelolify.com/admin/orders', { waitUntil: 'load' }); await el('Sari', 20000); });
    await K(105); await X('Sari', 'kartu', /^WA$/, { nama: 'Kartu Sari' });
    await K(106); await S(btn('WA'), 'WA', 'Tagihan', { tepi: 0 }); await S(btn('Tagihan'), 'Tagihan', 'Saldo', { tepi: 0 }); await S(btn('Saldo'), 'Saldo', 'tambah', { tepi: 0 }); await S(btn('Produk'), 'tambah', undefined, { tepi: 0 });
    const tab = (t) => ({ t: new RegExp(`^${t} ?\\d+$`), naik: 'tombol' });
    await K(107); await S(tab('Belum Ready'), 'Belum', 'dan', { tepi: 0, nama: 'Belum Ready' }); await X(tab('Sudah Ready'), 'Sudah', undefined, { tunda: 0.35, nama: 'Sudah Ready' });
    await K(108); await X({ css: 'input[type=checkbox],[role=checkbox]', n: 0 }, 'barangnya', /^Buat Tagihan \+ Kirim/, { nama: 'Centang barang' });
    const aksi = (t) => ({ t: new RegExp(`^${t.replace('+', '\\+')}`), naik: 'tombol', n: -1 });
    await K(109); await S(aksi('Buat Tagihan + Kirim'), 0.35, undefined, { tepi: 0, nama: 'Buat Tagihan + Kirim' });
    await K(110); await S(aksi('Buat Tagihan Saja'), 0.35, undefined, { tepi: 0, nama: 'Buat Tagihan Saja' });
    await K(111); await S(aksi('Request Kirim'), 0.35, undefined, { tepi: 0, nama: 'Request Kirim' });
    await K(112); await S(aksi('Cancel Produk'), 0.35, undefined, { tepi: 0, nama: 'Cancel Produk' });
    await luar(async () => { await page.goto('https://contoh.kelolify.com/admin/orders', { waitUntil: 'load' }); await el('Sari', 20000); });
    await K(113); await S({ t: 'Pesanan', naik: 'tombol' }, 'Pesanan', undefined, { tepi: 0 });
    await K(114); await S({ t: 'Riwayat', naik: 'tombol' }, 'tombol', undefined, { tepi: 0 });
  },
  // 8. Pengiriman
  8: async ({ K, S, X, buka, gulir, nav, btn, kartu, luar, klikLuar, atas, el, page }) => {
    await buka('/admin/orders', 'Sari');
    await K(115); await X(btn('Pengiriman'), 'Pengiriman', 'Dikemas', { nama: 'Pengiriman' });
    await luar(async () => { await klikLuar(btn('Semua Orderan')); await el(/^Menunggu Bayar Ongkir$/, 20000); await atas(); });
    const tab = (t) => ({ t: new RegExp(`^${t} ?\\d+$`), naik: 'tombol', dalam: { css: 'main' } });
    await K(116); await S(btn('Dikemas'), 'Dikemas', undefined, { tepi: 0 });
    await K(117); await S(tab('Ready Lengkap'), 0.35, undefined, { tepi: 0, nama: 'Ready Lengkap' });
    await K(118); await S(tab('Belum Ready'), 'Belum', undefined, { tepi: 0, nama: 'Belum Ready' });
    await K(119); await S({ t: 'Siap Packing', n: 0 }, 'Siap', undefined, { tepi: 2, y: 300 });
    await K(120); await S({ t: 'Menunggu Bayar Ongkir', n: 0 }, 0.7, undefined, { tepi: 2, y: 300 });
    const paket = { t: /^No\. Kirim: #FCAB00B5$/, naik: 'kartu' };
    await K(121); await X({ t: 'Detail', naik: 'tombol', dalam: paket }, 'Detail', 'Tujuan Pengiriman', { nama: 'Detail', tunda: 0.5 });
    await K(122); await S({ t: /^(Cetak|Cetak Ulang) Alamat/, naik: 'tombol' }, 'label', 'surat', { tepi: 0, nama: 'Cetak label alamat' }); await S({ t: /^Cetak (Ulang )?Surat Jalan/, naik: 'tombol' }, 'surat', undefined, { tepi: 0, nama: 'Surat jalan' });
    await K(123); await S({ t: /^Foto Isi Paket/, naik: 'kartu' }, 'isi', undefined, { tepi: 0, nama: 'Foto Isi Paket' });
    await K(124); await S({ t: /^Tandai Siap Kirim/, naik: 'tombol', n: -1 }, 'Tandai', undefined, { tepi: 0, nama: 'Tandai Siap Kirim' });
    await luar(async () => { await page.goto('https://contoh.kelolify.com/admin/orders?tab=pengiriman&sub=dikemas', { waitUntil: 'load' }); await klikLuar(btn('Semua Orderan')); await el(/^Menunggu Bayar Ongkir$/, 20000); await atas(); });
    await K(125); await X(btn('Siap Kirim'), 'Kirim', undefined, { nama: 'Siap Kirim' });
    await K(126); await X(btn('Sedang Dikirim'), 'Sedang', undefined, { nama: 'Sedang Dikirim', tunda: 0.5 });
    await K(127); await X(btn('Terkirim'), 'Terkirim', undefined, { nama: 'Terkirim' });
    await K(128); await X(btn('Tertinggal'), 'Tertinggal', /belum masuk paket mana pun · /, { nama: 'Tertinggal' });
    await K(129); await S(kartu(/^\d+ pcs · 1 baris$/), 'barang', undefined, { tepi: 0, nama: 'Barang tertinggal' });
    await K(130); await gulir(90, 1200);
  },
  // 9. Tagihan
  9: async ({ K, S, X, buka, gulir, nav, btn, kartu, luar, klikLuar, atas, el, page }) => {
    await buka('/admin/orders', 'Sari');
    await K(131); await X(nav('Tagihan'), 'Tagihan', 'Perlu ACC', { nama: 'Tagihan' }); await S({ t: 'Perlu ACC', n: 0, naik: 'kartu' }, 'satu', undefined, { tepi: 0, nama: 'Kartu pelanggan' });
    const K1 = { t: 'Perlu ACC', n: 0, naik: 'kartu' }, sel = (t) => ({ t, naik: 1, dalam: K1 });
    await K(132); await S(sel('Tagihan Barang'), 'tagihan', 'D', { tepi: -1, nama: 'Tagihan Barang' }); await S(sel('Tagihan DP'), 'D', 'ongkir', { tepi: -1, nama: 'Tagihan DP' }); await S(sel('Tagihan Ongkir'), 'ongkir', undefined, { tepi: -1, nama: 'Tagihan Ongkir' });
    await K(133); await S({ t: 'Perlu ACC', n: 0 }, 0.35, undefined, { tepi: 2 });
    await K(134); await S({ t: /^Pembayaran Perlu Dikonfirmasi/, n: 0 }, 0.35, undefined, { tepi: 2, nama: 'Pembayaran Perlu Dikonfirmasi' });
    await K(135); await S({ t: /^Lewat tempo/, n: 0 }, 0.35, undefined, { tepi: 2, nama: 'Lewat tempo' });
    await K(136); await X({ t: 'Perlu ACC', n: 1, naik: 'kartu' }, 'kartu', 'Lihat detail & aksi', { nama: 'Kartu pelanggan' });
    const tab = (t) => ({ t: new RegExp(`^${t}( ?\\d+)?$`), naik: 'tombol' });
    await K(137); await S(tab('Perlu Tindakan'), 0.35, undefined, { tepi: -2, nama: 'Perlu Tindakan' });
    await K(138); await S(tab('Terbuka'), 0.3, undefined, { tepi: -2, nama: 'Terbuka' });
    await K(139); await S(tab('Riwayat'), 'Riwayat', undefined, { tepi: -2, nama: 'Riwayat' });
    await K(140); await X({ t: 'Lihat detail & aksi', naik: 'tombol' }, 'aksi', /^ACC — Terbitkan/, { nama: 'Lihat detail & aksi' });
    await K(141); await S(/^Sarimbit Kasih — Mom$/, 'barang', 'harga', { y: 300, nama: 'Barang' }); await S({ t: 'Harga normal/pcs', naik: 1 }, 'harga', 'diskonnya', { nama: 'Harga' }); await S({ t: /^Diskon Rp 0/ }, 'diskonnya', undefined, { nama: 'Diskon' });
    await K(142); await S({ t: /^ACC — Terbitkan/, naik: 'tombol' }, 'ACC', 'Kalau#2', { tepi: 0, nama: 'ACC' }); await S({ t: 'Tolak', naik: 'tombol' }, 'Tolak', undefined, { tepi: 0 });
    await K(143); await S({ t: 'Cetak Tagihan', naik: 'tombol' }, 'dicetak', 'dikirim', { tepi: 0 }); await S({ t: /^Kirim PDF ke WhatsApp/, naik: 'tombol' }, 'dikirim', undefined, { tepi: 0, nama: 'Kirim ke WhatsApp' });
    await luar(async () => { await page.goto('https://contoh.kelolify.com/admin/invoices', { waitUntil: 'load' }); await el('Perlu ACC', 20000); });
    await K(144); await X({ t: 'Buat Tagihan', naik: 'tombol' }, 'Buat', 'Pelanggan', { tunda: 0.4, nama: 'Buat Tagihan' });
    await K(145); await S({ css: 'input', n: -1 }, 'nama', undefined, { tepi: 2, nama: 'Cari pelanggan' });
    await luar(async () => { await page.goto('https://contoh.kelolify.com/admin/invoices', { waitUntil: 'load' }); await el('Perlu ACC', 20000); });
    await K(146); await S(btn('Scan SKU'), 0.35, undefined, { tepi: 0 });
    await K(147); await S(btn('Aktivitas'), 0.35, undefined, { tepi: 0 });
  },
  // 10. Saldo
  10: async ({ K, S, X, buka, gulir, nav, btn, kartu, luar, klikLuar, atas, el, page }) => {
    const tab = (t) => ({ t: new RegExp(`^${t}( ?\\d+)?$`), naik: 'tombol', dalam: { css: 'main' } });
    const kotakAtas = (t) => ({ t, naik: 'kartu', lebar: 150 });
    await buka('/admin/invoices', 'Perlu ACC');
    await K(148); await X(nav('Saldo'), 'Saldo', 'Top-up perlu dicek', { nama: 'Saldo' });
    await luar(async () => { await klikLuar(btn('Semua Pelanggan')); await atas(); });
    await K(149); await S(/^Rp 3[\d.]+$/, 'memakainya', undefined, { nama: 'Saldo pelanggan' });
    await K(150); await S(kotakAtas('Saldo pelanggan'), 0.3, undefined, { tepi: 0, nama: 'Total saldo' });
    await K(151); await S(kotakAtas('Top-up perlu dicek'), 0.3, undefined, { tepi: 0, nama: 'Top-up perlu dicek' });
    await K(152); await X(tab('Perlu Dicek'), 'Dicek', 'Tolak', { nama: 'Perlu Dicek' }); await S({ css: 'main img', n: 0 }, 'bukti', 'lihat', { nama: 'Bukti transfer', tepi: 2 }); await S({ t: 'Rp 30.000' }, 'lihat', undefined, { nama: 'Nominal' });
    await K(153); await S({ t: 'Cek & Setujui', naik: 'tombol', n: 0 }, 'cek', undefined, { tepi: 0 });
    await K(154); await S({ t: 'Tolak', naik: 'tombol', n: 0 }, 'Tolak', undefined, { tepi: 0 });
    await K(155); await X(tab('Saldo Pelanggan'), 'Pelanggan', 'Budi', { nama: 'Saldo Pelanggan' });
    await K(156); await X('Budi', 'namanya', /RIWAYAT SALDO/, { nama: 'Budi' }); await S({ t: 'Masuk', naik: 'tombol' }, 'masuk', 'keluarnya', { tepi: 0 }); await S({ t: 'Keluar', naik: 'tombol' }, 'keluarnya', undefined, { tepi: 0 });
    await luar(async () => { await page.goto('https://contoh.kelolify.com/admin/saldo', { waitUntil: 'load' }); await el('Riwayat Top-up', 20000); });
    await K(157); await X(tab('Riwayat Top-up'), 'Riwayat', 'Disetujui', { tunda: 0.45, nama: 'Riwayat Top-up' }); await S({ t: 'Disetujui', naik: 'tombol' }, 'disetujui', 'atau', { tepi: 0 }); await S({ t: 'Ditolak', naik: 'tombol' }, 'ditolak', undefined, { tepi: 0 });
    await K(158); await S({ t: 'Top-up Saldo', naik: 'tombol' }, 'Top', undefined, { tepi: 0 });
    await K(159); await X({ t: 'Penyesuaian', naik: 'tombol' }, 'Penyesuaian', 'Penyesuaian Saldo', { nama: 'Penyesuaian' });
    await K(160); await S({ t: /^Alasan/, naik: 1 }, 0.35, undefined, { nama: 'Alasan', y: -1 });
  },
  // 11. Akun
  11: async ({ K, S, X, buka, gulir, nav, btn, kartu, luar, klikLuar, atas, el, page, tenang }) => {
    const baris = (t) => ({ t, naik: 'tombol', dalam: { css: 'main' } });
    const cari = { css: 'main input, input[type=search]', n: 0 };
    await buka('/admin/saldo', 'Riwayat Top-up');
    await K(161); await X(nav('Akun'), 'Akun', 'Akun Saya', { nama: 'Akun' });
    await K(162); await S(baris('Dashboard'), 'Dashboard', 'Pusat', { tepi: -1, nama: 'Dashboard' }); await S(baris('Pusat Tindakan'), 'Pusat', undefined, { tepi: -1, nama: 'Pusat Tindakan' });
    await K(163); await S(baris('Pelanggan'), 'Pelanggan', 'Stok', { tepi: -1, y: 280, paksa: true, nama: 'Pelanggan' }); await S(baris('Stok'), 'Stok', 'Laporan', { tepi: -1, nama: 'Stok' }); await S(baris('Laporan'), 'Laporan', 'sampai', { tepi: -1, nama: 'Laporan' }); await S(baris('Pengaturan Website'), 'Pengaturan', undefined, { tepi: -1, nama: 'Pengaturan' });
    await K(164); await gulir(0, 2600);
    await K(165); await X(cari, 'kotak', undefined, { nama: 'Kotak cari' });
    await K(166); await luar(async () => {}); for (const [i, c] of [...'rekening'].entries()) await page.keyboard.type(c, { delay: 40 });
    await S({ t: 'Pengaturan Rekening', naik: 'tombol' }, 'menunya', undefined, { tepi: -1, nama: 'Pengaturan Rekening' });
    await luar(async () => { await page.goto('https://contoh.kelolify.com/admin/account', { waitUntil: 'load' }); await el('Pusat Tindakan', 20000); });
    await K(167); await gulir(900, 1600); await gulir(0, 1300);
    await K(168); await S(baris('Pusat Tindakan'), 'Pusat', undefined, { tepi: -1, nama: 'Pusat Tindakan' });
    await K(169); await S(nav('Akun'), 'Akun', undefined, { tepi: -2, nama: 'Akun' });
  },
};
