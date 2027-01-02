/**
 * Langkah rekam A40 (Tutup Buku), dijalankan reel.cjs dari SALINAN aplikasi. Semua angka tiruan (A40-tiruan.cjs); buku toko contoh tidak pernah
 * ditutup atau dibuka, jadi tiap langkah boleh direkam ulang sendiri-sendiri. k = nomor kalimat, w = kata.
 * Halaman pesanan, tagihan, dan Pusat Tindakan memakai dunia A31 (tanggalnya digeser), Tandai Ready memakai A30.
 */
const fs = require('fs'), path = require('path'), Module = require('module');
const tiruan = require('./A40-tiruan.cjs');
const BO = '/admin/biaya', DB = `${BO}/pengeluaran`, LAP = '/admin/laporan', LR = `${LAP}/laba-rugi`, AKUN = '/admin/account', SB = '/admin/saldo-bank';
const SAMAR = fs.readFileSync(path.join(__dirname, 'A01-samarkan.js'), 'utf8').split('\n').filter((b) => !b.includes('xx-xxxx') && !b.includes('12345${')).join('\n');
/** Dunia A31 dengan hari lain: isinya sama, hanya `KINI` yang digeser. */
const dunia31 = (kini) => { const f = path.join(__dirname, 'A31-tiruan.cjs'), m = new Module(f, module); m.filename = f; m.paths = Module._nodeModulePaths(__dirname); m._compile(fs.readFileSync(f, 'utf8').replace('2026-12-26T08:30', kini), f); return m.exports; };
const siap = async (R, awal, u) => { await R.page.context().addInitScript({ content: SAMAR }); R.D = await tiruan(R.page, awal); if (u) { await R.page.evaluate(() => { sessionStorage.clear(); localStorage.removeItem('galea-admin-recent-reports'); }).catch(() => {}); await R.buka(u); } };
const siap31 = async (R, kini, awal) => { const m = dunia31(kini); await R.page.context().addInitScript({ content: SAMAR }); await R.page.context().unrouteAll({ behavior: 'ignoreErrors' }); R.D31 = await m(R.page, awal); await R.page.context().route(/tiruan-a31\/bukti-/, (r) => r.request().method() !== 'GET' ? r.fallback() : r.fulfill({ status: 200, contentType: 'image/png', headers: { 'access-control-allow-origin': '*' }, path: `${__dirname}/aset/A40/bukti-${kini < '2027' ? '30des' : '4jan'}.png` })); await R.page.evaluate(() => { for (const k of Object.keys(localStorage)) if (k.startsWith('kelolify:pusat-tindakan-ringkasan:')) localStorage.removeItem(k); }).catch(() => {}); return m; };
const Y = 380;
const I = (p, n = 0) => ({ css: `input[placeholder^="${p}"], textarea[placeholder^="${p}"]`, n });
const menu = (t) => ({ css: 'a', t: new RegExp(`^${t}`) });
const chip = (t, n = 0) => ({ css: 'button', t: new RegExp(`^${t}$`), n });
const P = (r, n = 0) => ({ t: r, n });
const tb = (t, n = 0) => ({ t, naik: 'tombol', n }), og = (n, k = 0) => ({ t: new RegExp(`^${n}( ·|$)`), naik: 'kartu', n: k });
const ringkas = (t) => ({ t: new RegExp(`^${t}$`, 'i'), naik: 'kartu', lebar: 120 });
const baris = (t) => ({ css: 'tr', t: new RegExp(`^${t}`) });
const taruh = async (R, d, y) => { await (await R.el(d)).evaluate((e, y) => scrollTo(0, scrollY + e.getBoundingClientRect().top - y), y); await R.jeda(250); };
/** Bulan di kartu Tutup Buku, kotak tindakannya, dan setelan otomatisnya. */
const bln = (t) => ({ css: '[aria-label="Pilih bulan"] button', t: new RegExp(`^${t} `) });
const TB = { css: 'h2', t: 'Tutup Buku', naik: 2 }, DERET = { css: '[aria-label="Pilih bulan"]' };
const kotak = (t) => ({ t: new RegExp(`^${t} (sudah|belum|masih)`), naik: 1 });
const OTO = { css: 'p', t: 'Tutup buku otomatis', naik: 2 }, SAKLAR = { css: 'button[role="switch"]' };
const btn = (t) => ({ css: 'button', t: new RegExp(`^${t}$`) }), LB = (t) => ({ css: '.fixed button', t: new RegExp(`^${t}$`) });
/** Satu catatan di Daftar Biaya, dikenali dari tulisannya. */
const catatan = (t) => ({ t: new RegExp(`^${t}$`), naik: 'kartu' });
const so = (R, d, k, w, nama, tepi = 0, w2) => R.sorot(d, { k, w, nama, tepi, ...(w2 === undefined ? {} : { w2 }) });
const kl = (R, d, k, w, nama, muat, x = {}) => R.klik(d, { k, w, nama, ...(muat ? { muat } : {}), ...x });
const gu = (R, d, y, k, w = 0, ms = 600) => R.gulir(d, y, { k, w, ms });
const di = (R, k, w, label, tempat) => R.diam({ k, w, label, ...(tempat ? { tempat: true } : {}) });
const ganti = (R, d = ringkas('Laba Bersih')) => async () => { await R.jeda(700); await R.el(d, 20000); await R.jeda(400); };
/** Laba Rugi bulan lalu (Desember), disiapkan di luar kamera. */
const des = async (R, d, y) => { await R.buka(LR); await R.ketuk(chip('Bulan Lalu')); await ganti(R)(); if (d) await taruh(R, d, y); };
const jan = async (R, d, y) => { await R.buka(LR); if (d) await taruh(R, d, y); };
const daftar = async (R, lalu, d, y) => { await R.buka(DB); if (lalu) { await R.ketuk(chip('Bulan Lalu')); await R.jeda(500); } await R.page.evaluate(() => scrollTo(0, 0)); if (d) await taruh(R, d, y); };
const tgl = (R, v) => R.page.locator('input[type=date]').fill(v);
/** Tanggal diisi lewat klik kolomnya (jendela kalender bawaan HP tidak ikut terpotret). */
const isiTanggal = (R, v, k, w, nama) => kl(R, { css: 'input[type=date]' }, k, w, nama, async () => R.jeda(500), { aksi: async () => { await tgl(R, v); await R.page.evaluate(() => document.activeElement?.blur()); } });
const lepas = (R) => R.page.evaluate(() => document.activeElement?.blur());
const pilihBCA = async (R, k, w, isi) => { await so(R, { css: 'select' }, k, w, 'Sumber Dana'); await (await R.el({ css: 'select' })).selectOption({ label: 'BCA' }); await di(R, k, isi, 'BCA', true); };
const isiForm = async (R, { t, kat, rp, note }) => { await R.buka(`${DB}/baru`); if (t) await tgl(R, t); if (kat) await R.ketuk(chip(kat)); if (rp) await R.page.locator('input[placeholder="0"]').first().fill(rp); if (note) await R.page.locator('textarea, input[placeholder^="Mis"]').first().fill(note); await (await R.el({ css: 'select' })).selectOption({ label: 'BCA' }); await lepas(R); await R.jeda(300); };
const SIMPAN = R => ({ muat: { t: /^Total biaya/i } });
const KOR = P(/^Koreksi bulan yang sudah ditutup/i), barisKor = baris('Biaya — Perlengkapan Packing'), pengaruh = baris('Pengaruh ke laba bersih');
const M = { pusat: menu('Pusat Tindakan'), lap: menu('Laporan Laporan'), lr: menu('Laporan Laba Rugi R'), retur: menu('Retur '), mp: menu('Pesanan Marketplace'), stok: menu('Stok Kelola') };

module.exports = {
  lihat: async (R) => { await siap(R, eval(`(${process.env.D || '{}'})`)); for (const x of process.env.LIHAT.split(',')) { const i = x.indexOf('='); await R.buka(x.slice(i + 1)); await R.jeda(900); await R.foto(`lihat-${x.slice(0, i)}`); await R.teks(+(process.env.N || 1200), 'main'); } },
  s01: async (R) => {
    await siap(R, { kejadian: 4 }); await des(R, ringkas('Penjualan Bersih'), 170); await R.segmen('01');
    await so(R, ringkas('Laba Bersih'), 1, 'Laba', 'laba Desember', 0, 'juta,');
    R.D.kejadian = 9; await des(R, ringkas('Penjualan Bersih'), 170); await di(R, 1, 'sekarang', 'laba berubah', true); await so(R, ringkas('Laba Bersih'), 1, 'angkanya', 'laba yang berubah');
    R.D.kejadian = 5; await daftar(R, true, catatan('plastik packing'), 300); await di(R, 2, 0.02, 'Daftar Biaya'); await so(R, catatan('plastik packing'), 2, 'biaya', 'biaya yang baru dicatat');
    R.D.kejadian = 4; await jan(R, TB, 170); await di(R, 3, 0.02, 'Laporan Laba Rugi'); await so(R, TB, 3, 'Tutup', 'Tutup Buku');
    R.D.kejadian = 0; R.D.hari = '2026-12-30'; await siap(R, { kejadian: 3 }); await jan(R, TB, 170); await di(R, 4, 0.02, 'sebelum ditutup', true); await so(R, kotak('Desember 2026'), 4, 'sebelum', 'sebelum ditutup', 0, 'dan');
    await siap(R, { kejadian: 4 }); await des(R, TB, 170); await di(R, 4, 'sesudah', 'sesudah ditutup', true); await so(R, kotak('Desember 2026'), 4, 'ditutup', 'sesudah ditutup');
    await daftar(R, false, null); await di(R, 5, 0.02, 'Daftar Biaya Januari'); await so(R, catatan('iklan Desember'), 5, 'biaya', 'biaya Desember yang ketinggalan');
  },
  s02: async (R) => {
    await siap(R, { kejadian: 4 }, BO); await R.segmen('02');
    await kl(R, R.nav('Akun'), 6, 'Akun,', 'Akun', async () => { await R.el(M.lap, 20000); await R.jeda(900); }); await gu(R, M.lap, 420, 6, 0.75, 400);
    await kl(R, M.lap, 6, 'Laporan,', 'Laporan', async () => { await R.el(M.lr, 20000); await R.jeda(900); }); await kl(R, M.lr, 6, 'Laba', 'Laporan Laba Rugi', ringkas('Laba Bersih'));
    await gu(R, TB, 400, 7, 0.3, 700); await so(R, TB, 7, 'bagian', 'Tutup Buku');
    await kl(R, bln('Des 2026'), 8, 'buku', 'Desember 2026', ganti(R)); await so(R, kotak('Desember 2026'), 8, 'dikunci.', 'angka dikunci', 0, 3.55);
    await so(R, P(/^Ditutup otomatis 1 Jan 2027/), 9, 'otomatis', 'ditutup otomatis 1 Jan 00.05', 0); await so(R, P(/^Ditutup otomatis 1 Jan 2027/), 10, 'tanggal', 'ditutup 1 Januari', 0);
    R.D.kejadian = 8; await jan(R, TB, 180); await di(R, 11, 0.02, 'deretan bulan', true); await so(R, DERET, 11, 'kotak', 'kotak tiap bulan', 2, 'sendiri.'); await so(R, bln('Nov 2026'), 11, 'bergembok', 'November ditutup', 2);
    await so(R, bln('Des 2026'), 12, 'kuning', 'Desember belum ditutup', 2, 1.3); await kl(R, bln('Des 2026'), 12, 'bulannya', 'klik bulannya', ganti(R)); await gu(R, ringkas('Laba Kotor'), 520, 12, 2.5, 500); 
    R.D.kejadian = 4; await jan(R, TB, 180); await di(R, 13, 0.02, 'Tutup Buku', true); await so(R, OTO, 13, 'saklar', 'Tutup buku otomatis', 7); await so(R, TB, 14, 'hanya', 'khusus Super Admin');
  },
  s03: async (R) => {
    await siap(R, { kejadian: 4 }); await daftar(R, true); await R.page.evaluate(() => scrollTo(0, 104)); await R.jeda(300); await R.segmen('03');
    await so(R, { css: 'a', t: 'Catat Biaya' }, 15, 'mencatat', 'Catat Biaya', 2);
    await des(R, P(/^Rincian Desember 2026/i), 520); await di(R, 16, 0.02, 'Laporan Laba Rugi'); await so(R, ringkas('Laba Bersih'), 16, 'angka', 'angka yang dikunci');
    R.D.kejadian = 5; await jan(R, KOR, 380); await di(R, 17, 0.02, 'Laba Rugi Januari'); await so(R, barisKor, 17, 'selisihnya', 'dicatat di Januari'); await so(R, KOR, 18, 'Selisih', 'Koreksi Bulan yang Sudah Ditutup', 2);
    await so(R, pengaruh, 19, 'terhitung,', 'masuk bulan berikutnya');
    await siap(R, { kejadian: 3 }); await jan(R, TB, 180); await di(R, 20, 0.02, 'Tutup Buku'); await so(R, kotak('Desember 2026'), 20, 'semuanya', 'dibereskan dulu', 0, 'dibereskan'); await so(R, OTO, 20, 'sebelum', 'ditutup tanggal 1', 7);
  },
  s04: async (R) => {
    await siap(R, { kejadian: 0 }, LR); await taruh(R, TB, 180); await R.segmen('04');
    await so(R, kotak('Desember 2026'), 21, 'sekarang', 'Desember masih berjalan', 0);
    await R.gulir(0, 0, { k: 22, w: 0, ms: 600 }); await so(R, chip('Bulan Ini'), 22, 'Laba', 'Bulan Ini', 3);
    await gu(R, ringkas('Laba Bersih'), 480, 23, 0, 700); await so(R, ringkas('Laba Bersih'), 23, 'sekarang', 'Laba Bersih Rp6.300.000');
    await so(R, ringkas('Biaya Operasional'), 24, 'belum', 'biaya belum lengkap', 0, 'karena'); await so(R, ringkas('Modal Barang Terjual'), 24, 'datanya', 'modal belum lengkap');
    await so(R, [ringkas('Penjualan Bersih'), ringkas('Laba Bersih'), ringkas('Modal Barang Terjual')], 25, 'lima', 'yang perlu dicek', 3);
  },
  s05: async (R) => {
    const KINI = '2026-12-30T10:00', m = await siap31(R, KINI, { raraLunas: false }), PT = '/admin/pusat-tindakan?cakupan=saya', K = tb('Pembayaran Perlu Dikonfirmasi'), KON = tb('Konfirmasi'), RARA = `/admin/invoices/${m.tagihan('rara')}`;
    const tunggu = (d, ms = 1200) => async () => { await R.el(d, 20000); await R.jeda(ms); };
    await R.buka(AKUN); await R.jeda(1200); await taruh(R, M.pusat, 330); await R.segmen('05'); await so(R, M.pusat, 26, 'pembayaran', 'Pusat Tindakan', 0, 2.2);
    await kl(R, M.pusat, 26, 'Pusat', 'Pusat Tindakan', tunggu('Kerjakan Dulu', 1500)); await gu(R, K, 380, 27, -0.3, 500); await kl(R, K, 27, 'Dikonfirmasi.', 'Pembayaran Perlu Dikonfirmasi', tunggu(og('Rara')), { tepi: 6 });
    await R.buka(RARA); await R.el(KON, 20000); await R.jeda(1500); await taruh(R, { css: 'main img' }, 230); await di(R, 28, 0.02, 'tagihan Rara'); await so(R, { css: 'main img' }, 28, 'mutasi', 'bukti transfer', 3, 'bank.');
    await gu(R, KON, 430, 28, 1.9, 450); await kl(R, KON, 28, 'Konfirmasi.', 'Konfirmasi', async () => { R.D31.raraLunas = true; await R.jeda(2500); });
    R.D31.raraLunas = false; await R.buka(PT); await R.el('Kerjakan Dulu', 20000); await R.jeda(1500); await taruh(R, K, 350); await di(R, 29, 0.02, 'Pusat Tindakan'); await so(R, K, 29, 'belum', 'belum dikonfirmasi', 6);
    const a30 = require('./A30-tiruan.cjs'); await R.page.context().unrouteAll({ behavior: 'ignoreErrors' }); await a30(R); await R.buka('/admin/preorder?tab=produksi&sub=dalam-produksi'); await R.el(tb('Semua Merek'), 20000); await R.jeda(600); await R.ketuk(tb('Merek Saya')); await R.el({ css: 'main *', t: 'Rok Aluna', n: -1 }, 20000); await R.jeda(700);
    await (await R.el({ css: 'main *', t: 'Rok Aluna', n: -1 })).tap(); await R.el('Rekap Varian', 20000); await R.jeda(1200); for (const v of ['M', 'L']) await R.ketuk({ css: `main [aria-label="Pilih varian ${v}"]` }); await R.jeda(500);
    await di(R, 30, 0.02, 'Produksi'); await so(R, tb(/^Tandai Ready/), 30, 'ditandai', 'Tandai Ready', 2);
    await siap31(R, KINI, { raraLunas: true }); await R.buka('/admin/invoices'); await R.jeda(2000); await di(R, 31, 0.02, 'Tagihan'); await so(R, og('Yuli'), 31, 'barangnya', 'harus lunas dan tersedia');
  },
  s06: async (R) => {
    await siap(R, { kejadian: 0 }, BO); await R.segmen('06');
    await kl(R, menu('Daftar Biaya'), 32, 'Daftar', 'Daftar Biaya', { t: /^Total biaya/i }); const KAT = { t: /^Total biaya/i, naik: 'kartu' };
    await gu(R, catatan('internet toko'), 420, 33, 0.1, 1100); await R.gulir(0, 0, { k: 34, w: -0.3, ms: 600 }); await so(R, KAT, 34, 'belum', 'belum ada listrik dan packing');
    await kl(R, { css: 'a', t: 'Catat Biaya' }, 35, 'Catat', 'Catat Biaya', 'Simpan Biaya'); await isiTanggal(R, '2026-12-28', 35, 'Desember,', 'Tanggal');
    await kl(R, chip('Listrik'), 36, 'Listrik,', 'Listrik'); await kl(R, I('0'), 36, 'isi', 'Nominal'); await R.ketik('450000', { k: 36, w: 'Rp450.000.' });
    await lepas(R); await gu(R, { css: 'select' }, 400, 37, -0.25, 400); await pilihBCA(R, 37, 'Sumber', 'BCA,'); await kl(R, R.btn('Simpan Biaya'), 37, 'Simpan', 'Simpan Biaya', { t: /^Total biaya/i });
    await isiForm(R, { t: '2026-12-30', kat: 'Perlengkapan Packing', note: 'lakban dan kardus' }); await taruh(R, chip('Perlengkapan Packing'), 250); await di(R, 38, 0.02, 'Catat Biaya'); await so(R, chip('Perlengkapan Packing'), 38, 'perlengkapan', 'Perlengkapan Packing', 3, 1.5);
    await kl(R, I('0'), 38, 1.75, 'Nominal'); await R.ketik('200000', { k: 38, w: 'Rp200.000,' }); await lepas(R); await kl(R, R.btn('Simpan Biaya'), 38, 'sama.', 'Simpan Biaya', { t: /^Total biaya/i });
    await so(R, KAT, 39, 'Total', 'total biaya Desember');
  },
  s07: async (R) => {
    await siap(R, { kejadian: 2 }, BO); await R.segmen('07'); const kartu = (t) => ({ t, naik: 'kartu' });
    await kl(R, menu('Biaya Rutin'), 40, 'Biaya', 'Biaya Rutin', 'Sewa Toko'); const SB3 = (n) => P('Sudah masuk bulan ini', n);
    await so(R, [kartu('Sewa Toko'), kartu('Gaji Karyawan')], 41, 'Gaji,', 'gaji, sewa, internet', 0, 'harus'); await so(R, SB3(0), 41, 'Sudah', 'Sudah masuk bulan ini', 3);
    R.D.tanpaInternet = true; await R.buka(`${BO}/rutin`); await di(R, 42, 0.02, 'Biaya Rutin', true); await so(R, P(/^Belum masuk bulan ini/), 42, 'Belum', 'Belum masuk bulan ini', 3, 1.7); await so(R, btn('Buat Sekarang'), 42, 'Buat', 'Buat Sekarang', 2);
    R.D.tanpaInternet = false; await R.buka(`${BO}/rutin`); await di(R, 43, 0.02, 'Biaya Rutin', true); await so(R, kartu('Gaji Karyawan'), 43, 'nominalnya.', 'nominal gaji');
  },
  s08: async (R) => {
    await siap(R, { kejadian: 2 }, LAP); await R.segmen('08'); const J = P('Modal produk belum lengkap'), RR = { css: 'a', t: 'Rok Raisa' };
    await kl(R, M.lr, 44, 'Laba', 'Laporan Laba Rugi', ringkas('Laba Bersih')); await gu(R, J, 330, 45, -0.2, 800); await so(R, { ...J, naik: 'kartu' }, 45, 'Modal', 'Modal produk belum lengkap');
    await so(R, RR, 46, 'Rok', 'Rok Raisa'); await gu(R, ringkas('Laba Bersih'), 400, 47, 0, 500); await so(R, ringkas('Laba Bersih'), 47, 'labanya', 'laba terlalu besar');
    await gu(R, RR, 420, 48, -0.25, 300); await kl(R, RR, 48, 'nama', 'Rok Raisa', async () => { await R.el({ css: 'button', t: 'Harga' }, 30000); await R.jeda(2500); });
    await R.ketuk({ css: 'button', t: 'Harga' }); await R.jeda(500); await taruh(R, I('Harga pokok'), 380); await di(R, 48, 1.4, 'Harga', true); await kl(R, I('Harga pokok'), 48, 'modal', 'harga modal'); await R.ketik('60000', { k: 48, w: 'Rp60.000,' }); await lepas(R);
    await kl(R, { css: 'button', t: 'Simpan', n: -1 }, 48, 'simpan.', 'Simpan', async () => { await R.el(P(/^Perubahan tersimpan/), 30000); await R.jeda(1500); }); await di(R, 48, 4.45, 'tersimpan', true).catch(() => {});
    if (R.D.kejadian < 3) { console.log('  AWAS modal belum tersimpan'); R.D.kejadian = 3; } await jan(R, ringkas('Penjualan Bersih'), 180); await di(R, 49, 0.1, 'Laporan Laba Rugi'); await so(R, ringkas('Modal Barang Terjual'), 49, 'barang', 'modal bertambah Rp600.000');
  },
  s09: async (R) => {
    await siap(R, { kejadian: 3 }, AKUN); await taruh(R, M.mp, 360); await R.segmen('09');
    await so(R, [M.mp, M.retur], 50, 'hal', 'yang mungkin belum selesai'); await kl(R, M.mp, 51, 'Shopee?', 'Pesanan Marketplace', async () => { await R.el(menu('Input Biaya'), 20000).catch(() => {}); await R.jeda(1500); });
    await R.buka('/admin/marketplace/dana'); await R.jeda(900); await di(R, 51, 1.25, 'Input Biaya', true); await so(R, { t: 'Impor laporan resmi', naik: 'kartu' }, 51, 'Impor', 'Impor laporan resmi');
    await R.buka('/admin/retur'); await R.jeda(1500); await di(R, 52, 0.02, 'Retur'); await so(R, btn('Proses Retur'), 52, 'selesaikan', 'Proses Retur', 3);
    await R.buka('/admin/stok/opname'); const D_ = P('Diterapkan'); await R.el(D_, 20000); await R.jeda(1000); await taruh(R, D_, 330); await di(R, 53, 0.02, 'Stok Opname'); await so(R, D_, 53, 'selisihnya', 'Diterapkan', 5);
    await R.buka(AKUN); await taruh(R, M.mp, 360); await di(R, 54, 0.02, 'Akun'); await so(R, [M.mp, M.retur], 54, 'bagian', 'boleh dilewati');
  },
  s10: async (R) => {
    await siap(R, { kejadian: 3 }, LAP); await R.segmen('10'); const EX = R.btn('Export PDF');
    await kl(R, M.lr, 55, 'Laba', 'Laporan Laba Rugi', ringkas('Laba Bersih')); await gu(R, ringkas('Laba Kotor'), 400, 56, -0.25, 600);
    await so(R, ringkas('Penjualan Bersih'), 56, 'Penjualan', 'Penjualan Bersih Rp26.000.000', 0, 'Rp26.000.000,'); await so(R, ringkas('Modal Barang Terjual'), 56, 'modalnya', 'modal Rp15.600.000');
    await so(R, ringkas('Biaya Operasional'), 57, 'Biaya', 'Biaya Operasional Rp5.350.000'); await so(R, ringkas('Laba Bersih'), 58, 'Laba', 'Laba Bersih Rp5.050.000');
    await R.gulir(0, 0, { k: 59, w: 0.1, ms: 700 }); await so(R, EX, 59, 'Klik', 'Export PDF', 3);
    await gu(R, TB, 400, 60, 0, 500); await so(R, TB, 60, 'tidak', 'tidak perlu menekan apa-apa'); await so(R, kotak('Desember 2026'), 61, 'Tombol', 'belum ada tombol Tutup Buku');
    await so(R, P(/^Bisa ditutup mulai/), 62, 'bisa', 'Bisa ditutup mulai 1 Januari 2027', 2); await so(R, OTO, 63, 'Tanggal', 'ditutup sendiri tanggal 1', 7);
  },
  s11: async (R) => {
    await siap(R, { kejadian: 4 }); await jan(R, TB, 180); await R.segmen('11');
    await so(R, TB, 64, 'kedua.', 'sudah Januari'); await R.gulir(0, 0, { k: 65, w: 0, ms: 600 }); await kl(R, chip('Bulan Lalu'), 65, 'Lalu.', 'Bulan Lalu', ganti(R));
    const RD = P(/^Rincian Desember 2026/i); await gu(R, RD, 470, 66, -0.2, 900); await so(R, RD, 66, 'rincian', 'Buku ditutup', 4); await so(R, ringkas('Laba Bersih'), 67, 'Bersihnya', 'Laba Bersih terkunci');
    await daftar(R, true); await di(R, 68, 0.02, 'Daftar Biaya Desember'); await so(R, { t: /^Total biaya/i, naik: 'kartu' }, 68, 'masih', 'biaya Desember');
    await so(R, baris0('Perlengkapan Packing'), 69, 'Plastik', 'packing belum lengkap', 4, 'dan'); await so(R, baris0('Gaji Karyawan'), 69, 'lembur', 'lembur belum ada', 4);
    await daftar(R, false); await di(R, 70, 0.02, 'Daftar Biaya Januari'); await so(R, catatan('iklan Desember'), 70, 'iklan', 'iklan di tanggal 2 Januari');
    R.D.kejadian = 4; await des(R, TB, 180); await di(R, 71, 0.02, 'Tutup Buku'); await so(R, kotak('Desember 2026'), 71, 'Dibiarkan', 'tetap ditutup', 0, 'koreksi,'); await so(R, btn('Buka Kembali Desember 2026'), 71, 'bukunya', 'Buka Kembali', 2);
  },
  s12: async (R) => {
    await siap(R, { kejadian: 4 }); await daftar(R, true); await R.page.evaluate(() => scrollTo(0, 104)); await R.jeda(300); await R.segmen('12'); const KN = P(/^Desember 2026 sudah tutup buku/);
    await so(R, { css: 'a', t: 'Catat Biaya' }, 72, 'kecil,', 'biaya kecil', 2); await kl(R, { css: 'a', t: 'Catat Biaya' }, 73, 'Catat', 'Catat Biaya', 'Simpan Biaya'); await isiTanggal(R, '2026-12-31', 73, '31', 'Tanggal');
    await so(R, KN, 74, 'catatan', 'Desember 2026 sudah tutup buku', 2); await so(R, KN, 75, 'masuk', 'masuk Laba Rugi Januari', 2);
    await R.ketuk(chip('Perlengkapan Packing')); await (await R.el({ css: 'select' })).selectOption({ label: 'BCA' }); await R.page.locator('textarea, input[placeholder^="Mis"]').first().fill('plastik packing'); await lepas(R); await taruh(R, I('0'), 400); await di(R, 76, 0.02, 'kategori dan catatan diisi', true);
    await kl(R, I('0'), 76, 'Isi', 'Nominal'); await R.ketik('50000', { k: 76, w: 'Rp50.000,' }); await lepas(R); await kl(R, R.btn('Simpan Biaya'), 76, 'Simpan', 'Simpan Biaya', { t: /^Total biaya/i });
    await daftar(R, true, catatan('plastik packing'), 330); await di(R, 77, 0.02, 'Daftar Biaya Desember'); await so(R, P(/^Koreksi → Jan 2027$/), 77, 'labelnya', 'Koreksi → Jan 2027', 4); await so(R, catatan('plastik packing'), 78, 'menandakan', 'dihitung di laba Januari');
  },
  s13: async (R) => {
    await siap(R, { kejadian: 5 }); await des(R); await R.page.evaluate(() => scrollTo(0, 0)); await R.segmen('13');
    await kl(R, chip('Bulan Ini'), 79, 'Bulan', 'Bulan Ini', ganti(R)); await gu(R, KOR, 360, 80, -0.1, 1100); await so(R, KOR, 80, 'Bulan', 'Koreksi Bulan yang Sudah Ditutup', 2);
    await so(R, barisKor, 81, 'biaya', 'biaya dari Desember'); await so(R, pengaruh, 82, 'Pengaruh', 'Pengaruh ke laba bersih'); await so(R, [barisKor, pengaruh], 83, 'sudah', 'sudah termasuk');
    await R.gulir(0, 0, { k: 84, w: -0.35, ms: 700 }); await kl(R, chip('Bulan Lalu'), 84, 'Lalu.', 'Bulan Lalu', ganti(R)); await gu(R, ringkas('Laba Bersih'), 470, 84, 1.05, 700); await so(R, ringkas('Laba Bersih'), 84, 'tetap', 'laba Desember tetap');
  },
  s14: async (R) => {
    await siap(R, { kejadian: 5 }); await daftar(R, false); await R.segmen('14'); const B = btn('Buka Kembali Desember 2026'), li = (n) => ({ css: '.fixed li', n });
    await so(R, { css: 'a', t: 'Catat Biaya' }, 85, 'besar', 'biaya besar', 2).catch(() => {}); await so(R, catatan('iklan Desember'), 86, 'iklan', 'iklan dan lembur');
    await des(R, TB, 180); await di(R, 87, 0.02, 'Tutup Buku Desember'); await so(R, TB, 87, 'Tutup', 'Tutup Buku', 0, 1.6); await kl(R, B, 87, '2026.', 'Buka Kembali Desember 2026', { css: '.fixed textarea' });
    await so(R, li(0), 88, 'Angka', 'dihitung ulang', 4); await so(R, li(1), 89, 'tidak', 'tidak ditutup otomatis', 4); await so(R, li(1), 90, 'Anda', 'Anda yang menutupnya', 4);
    await kl(R, { css: '.fixed textarea' }, 91, 'alasannya,', 'Alasan', null, { aksi: async (h) => { await h.tap(); await h.focus(); } }); await R.ketik('biaya iklan dan lembur belum masuk', { k: 91, w: 'misalnya', per: 0.07 });
    await lepas(R); await so(R, li(2), 92, 'tersimpan', 'tercatat di Log Aktivitas', 4); await kl(R, LB('Buka Kembali'), 93, 'Kembali.', 'Buka Kembali', ganti(R));
  },
  s15: async (R) => {
    await siap(R, { kejadian: 6 }); await des(R, TB, 180); await R.segmen('15');
    await so(R, kotak('Desember 2026'), 94, 'Desember', 'Desember terbuka', 0, 'terbuka.'); await gu(R, ringkas('Laba Bersih'), 470, 94, 1.5, 600); await so(R, ringkas('Laba Bersih'), 94, 'Bersihnya,', 'Laba Bersih Rp5.000.000');
    await daftar(R, true, catatan('plastik packing'), 330); await di(R, 95, 0.02, 'Daftar Biaya Desember'); await so(R, catatan('plastik packing'), 95, 'Plastik', 'plastik packing di Desember');
    await jan(R, P(/^Rincian Januari 2027/i), 220); await di(R, 96, 0.02, 'Laba Rugi Januari'); await so(R, [baris('Beban Operasional'), baris('Biaya Iklan')], 96, 'Koreksinya', 'koreksi Januari hilang');
  },
  s16: async (R) => {
    await siap(R, { kejadian: 6 }); await daftar(R, false); await R.segmen('16'); const IK = catatan('iklan Desember'), PENSIL = { css: '[aria-label="Edit"]', n: 0 };
    await so(R, IK, 97, 'iklan', 'iklan di Januari'); await so(R, IK, 98, 'dicatat', 'jangan dicatat ulang'); await so(R, chip('Bulan Ini'), 99, 'bulan', 'Bulan Ini', 3, 2.1); await kl(R, PENSIL, 99, 'pensil.', 'gambar pensil', async () => { await R.el(R.btn('Simpan Perubahan'), 20000); await R.jeda(900); });
    await isiTanggal(R, '2026-12-31', 100, '31', 'Tanggal'); await kl(R, R.btn('Simpan Perubahan'), 100, 'Perubahan.', 'Simpan Perubahan', { t: /^Total biaya/i });
    await daftar(R, true, IK, 330); await di(R, 101, 0.1, 'Daftar Biaya Desember'); await so(R, IK, 101, 'pindah', 'iklan di 31 Desember');
  },
  s17: async (R) => {
    await siap(R, { kejadian: 7 }); await daftar(R, true); await R.page.evaluate(() => scrollTo(0, 104)); await R.jeda(300); await R.segmen('17'); const KT = P(/^Tanggal$/);
    await so(R, baris0('Gaji Karyawan'), 102, 'lembur', 'lembur belum dicatat', 4); await kl(R, { css: 'a', t: 'Catat Biaya' }, 103, 'Lemburnya', 'Catat Biaya', 'Simpan Biaya'); await so(R, { css: 'input[type=date]' }, 103, 'dibayar', 'Tanggal', 3);
    await isiTanggal(R, '2026-12-31', 104, '31', 'Tanggal');
    await kl(R, chip('Gaji Karyawan'), 105, 'Gaji', 'Gaji Karyawan'); await gu(R, I('0'), 400, 105, 1.3, 350); await kl(R, I('0'), 105, 'isi', 'Nominal'); await R.ketik('250000', { k: 105, w: 'Rp250.000.' });
    await lepas(R); const C = { css: 'textarea, input[placeholder^="Mis"]' }; await gu(R, C, 380, 106, -0.25, 400); await kl(R, C, 106, 'Catatan,', 'Catatan'); await R.ketik('lembur Desember, dibayar 4 Januari', { k: 106, w: 'tulis', per: 0.075 });
    await lepas(R); await gu(R, { css: 'select' }, 400, 107, -0.25, 400); await pilihBCA(R, 107, 'Sumber', 'BCA,'); await kl(R, R.btn('Simpan Biaya'), 107, 'Simpan', 'Simpan Biaya', { t: /^Total biaya/i });
    await R.buka(SB); await R.jeda(900); await di(R, 108, 0.02, 'Saldo Bank'); await so(R, { t: /^BCA/, naik: 'kartu' }, 108, 'BCA', 'saldo BCA');
    await isiForm(R, { t: '2026-12-31', kat: 'Gaji Karyawan' }); await R.page.evaluate(() => scrollTo(0, 0)); await di(R, 109, 0.02, 'Catat Biaya'); await so(R, { css: 'input[type=date]' }, 109, 'kuningnya', 'tanpa catatan kuning', 4);
  },
  s18: async (R) => {
    await siap(R, { kejadian: 8 }, LR); await R.segmen('18'); const T = btn('Tutup Buku Desember 2026'), DL = { css: '.fixed dl' };
    await kl(R, chip('Bulan Lalu'), 110, 'Desember.', 'Bulan Lalu', ganti(R)); await gu(R, ringkas('Laba Kotor'), 400, 111, -0.35, 700); await so(R, ringkas('Biaya Operasional'), 111, 'Biaya', 'Biaya Operasional Rp5.950.000', 0, 'Rp5.950.000,'); await so(R, ringkas('Laba Bersih'), 111, 'Laba', 'Laba Bersih Rp4.450.000');
    await gu(R, T, 400, 112, -0.2, 600); await kl(R, T, 112, 'Tutup', 'Tutup Buku Desember 2026', async () => { await R.el(DL, 20000); await R.jeda(1200); }); await so(R, DL, 113, 'sini', 'ringkasan yang dikunci', 2);
    R.D.periksa = true; await des(R, T, 380); await R.ketuk(T); await R.el(DL, 20000); await R.jeda(1200); await di(R, 114, 0.02, 'Periksa dulu', true); await so(R, { css: '.fixed p', t: 'Periksa dulu', naik: 1 }, 114, 'muncul', 'Periksa dulu', 2);
    R.D.periksa = false; await des(R, T, 380); await R.ketuk(T); await R.el(DL, 20000); await R.jeda(1200); await di(R, 115, 0.02, 'lembar Tutup Buku', true); await kl(R, LB('Tambah catatan'), 115, 'Tambah', 'Tambah catatan', { css: '.fixed textarea' }); await R.ketuk({ css: '.fixed textarea' }); await R.ketik('iklan dan lembur sudah lengkap', { k: 115, w: 'tulis', per: 0.08 }); await lepas(R);
    await so(R, DL, 116, 'angkanya', 'angka sudah pas', 2, 1.5); await kl(R, LB('Tutup Buku'), 116, 'Tutup', 'Tutup Buku', ganti(R)); await gu(R, TB, 400, 117, 0, 400); await so(R, kotak('Desember 2026'), 117, 'terkunci', 'Desember terkunci lagi');
    await daftar(R, true, catatan('plastik packing'), 330); await di(R, 118, 0.02, 'Daftar Biaya Desember'); await so(R, catatan('plastik packing'), 118, 'label', 'label koreksi hilang');
  },
  s19: async (R) => {
    await siap(R, { kejadian: 8 }); await des(R, TB, 180); await R.segmen('19'); await so(R, btn('Tutup Buku Desember 2026'), 119, 'terakhir', 'Tutup Buku Desember 2026', 2); await so(R, kotak('Desember 2026'), 120, 'Selama', 'Desember belum ditutup');
    await siap(R, { kejadian: 8, hari: '2027-02-01', tahan: true }); await jan(R, TB, 180); await di(R, 121, 0.02, '1 Februari', true); await so(R, bln('Jan 2027'), 121, 'buku', 'Januari belum ditutup', 2); await so(R, OTO, 122, 'Tutup', 'menunggu Desember 2026', 7);
    await kl(R, bln('Jan 2027'), 123, 'Tutup', 'Januari 2027', ganti(R)); await so(R, kotak('Januari 2027'), 123, 'dulu', 'tutup Desember dulu');
  },
  s20: async (R) => {
    await siap(R, { kejadian: 10 }); await jan(R, TB, 180); await R.segmen('20'); await so(R, bln('Feb 2027'), 124, 'bulan', 'sudah Februari', 2); await so(R, [bln('Jan 2027'), bln('Des 2026')], 125, 'Desember', 'Desember dan Januari ditutup', 2);
    await kl(R, bln('Jan 2027'), 126, 'terakhir', 'Januari 2027', ganti(R)); await so(R, kotak('Januari 2027'), 126, 'ditutup,', 'bulan terakhir yang ditutup'); await so(R, btn('Buka Kembali Januari 2027'), 127, 'klik', 'Buka Kembali Januari 2027', 2, 'dulu,');
    await kl(R, bln('Des 2026'), 127, 'Desember.', 'Desember 2026', ganti(R)); await so(R, kotak('Desember 2026'), 128, 'Betulkan', 'buka dulu Januari', 0, 1.7); await so(R, [bln('Jan 2027'), bln('Des 2026')], 128, 'tutup', 'Desember dulu, baru Januari', 2);
    await jan(R, TB, 180); await di(R, 129, 0.02, 'Februari', true); await so(R, kotak('Februari 2027'), 129, 'praktis', 'jadi koreksi di Februari');
  },
  s21: async (R) => {
    await siap(R, { kejadian: 5, rincian: true }); await jan(R, KOR, 380); await R.segmen('21'); await so(R, barisKor, 130, 'koreksi', 'koreksi biaya'); const RK = btn('Rincian koreksi penjualan per tagihan'), IN = { css: '.fixed a, .fixed button', t: /^INV-30817/ };
    await gu(R, RK, 420, 131, 0, 900); await so(R, kotak('Januari 2027'), 131, 'modal', 'Januari masih berjalan'); await kl(R, RK, 132, 'Rincian', 'Rincian koreksi penjualan per tagihan', async () => { await R.el(IN, 20000); await R.jeda(900); });
    await so(R, IN, 133, 'situ', 'tagihan yang berubah', 2); await so(R, { css: '.fixed *', t: /^Koreksi penjualan \(1 tagihan\)/ }, 134, 'laba', 'pengaruhnya ke laba', 4);
  },
  s22: async (R) => {
    const KINI = '2027-01-04T10:00'; await siap(R, { kejadian: 4 }); await des(R, TB, 180); await R.segmen('22'); await so(R, TB, 135, 'pertanyaan', 'soal Tutup Buku'); await so(R, kotak('Desember 2026'), 136, 'ditutup,', 'Desember sudah ditutup');
    const m = await siap31(R, KINI, { raraLunas: false }); await R.buka('/admin/orders'); await R.jeda(2000); await di(R, 137, 0.02, 'Keep & Kirim'); await so(R, R.nav('Tagihan'), 137, 'Tagihan,', 'Tagihan', 0, 'dan'); await so(R, tb('Pengiriman'), 137, 'pengiriman,', 'Pengiriman', 2).catch(() => {});
    const KON = tb('Konfirmasi'); await R.buka(`/admin/invoices/${m.tagihan('rara')}`); await R.el(KON, 20000); await R.jeda(1500);
    await R.page.evaluate(() => { const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT); while (w.nextNode()) w.currentNode.nodeValue = w.currentNode.nodeValue.replace(/\b3 Jan 2027/, '29 Des 2026'); }); /* tagihan Desember (k138) */ await taruh(R, { css: 'main img' }, 230); await di(R, 138, 0.02, 'tagihan Rara'); await so(R, { css: 'main img' }, 138, 'baru', 'baru dibayar', 3);
    await gu(R, KON, 430, 139, 0.6, 600); await so(R, { t: /^Rincian$/i, naik: 'kartu' }, 139, 'barangnya', 'barangnya sudah Ready'); await so(R, KON, 140, 'tanggal', 'tanggal dikonfirmasi', 2);
    await siap(R, { kejadian: 4 }); await R.buka('/admin/marketplace/laporan'); await R.jeda(1200); await di(R, 141, 0.02, 'Laporan marketplace'); await so(R, P(/^1 Januari 2027 – 31 Januari 2027/), 141, 'dananya', 'dana diterima di Januari', 4); await so(R, btn('Tanggal Dana Diterima'), 142, 'Patokannya', 'Tanggal Dana Diterima', 3);
  },
  s23: async (R) => {
    await siap(R, { kejadian: 5 }); await daftar(R, true, catatan('listrik Desember'), 330); await R.segmen('23'); const LS = catatan('listrik Desember'); await so(R, LS, 143, 'salah', 'biaya yang salah catat');
    const dl = (s) => ({ css: `[aria-label="${s}"]`, dalam: LS }); await so(R, dl('Edit'), 144, 'Betulkan', 'gambar pensil', 2, 'atau'); await so(R, dl('Hapus'), 144, 'hapus', 'hapus', 2);
    await jan(R, KOR, 380); await di(R, 145, 0.02, 'Laba Rugi Januari'); await so(R, [barisKor, pengaruh], 145, 'Selisihnya', 'koreksi di Januari');
    await R.buka(SB); await R.jeda(900); await di(R, 146, 0.02, 'Saldo Bank'); await so(R, { t: /^Total saldo tercatat/i, naik: 'kartu' }, 146, 'mengubah', 'Saldo Bank'); await so(R, { t: /^BCA/, naik: 'kartu' }, 147, 'tidak', 'saldo tidak disentuh'); await so(R, tb('Mutasi'), 148, 'uang', 'Mutasi', 2);
    R.D.kejadian = 9; await des(R); await R.page.evaluate(() => scrollTo(0, 0)); await di(R, 149, 0.02, 'Laporan Laba Rugi'); await so(R, R.btn('Export PDF'), 149, 'PDF', 'PDF yang sudah dikirim', 3); await so(R, { css: 'input[type=date]', n: 0, naik: 'kartu' }, 150, 'lama', 'laporan Desember'); await so(R, R.btn('Export PDF'), 151, 'klik', 'Export PDF', 3);
  },
  s24: async (R) => {
    await siap(R, { kejadian: 4, biasa: ['pesanan.kelola', 'stok.lihat', 'produk.kelola', 'pelanggan.kelola', 'kasir.akses', 'keuangan.laporan'] }, LAP); await R.segmen('24'); await so(R, [menu('Laba per Tagihan'), menu('Pembayaran & Piutang')], 152, 'tidak', 'tidak ada Laba Rugi');
    await siap(R, { kejadian: 4 }); await R.buka(LAP); await di(R, 153, 0.02, 'akun Super Admin', true); await so(R, M.lr, 153, 'khusus', 'Laporan Laba Rugi'); await jan(R, TB, 180); await di(R, 154, 0.02, 'Tutup Buku'); await so(R, OTO, 154, 'otomatisnya', 'Tutup buku otomatis', 7);
    await kl(R, SAKLAR, 155, 'saklar', 'saklar', LB('Matikan')); await kl(R, LB('Matikan'), 155, 'Matikan.', 'Matikan', async () => { await R.jeda(1500); }); await so(R, OTO, 156, 'sendiri', 'Anda tutup sendiri', 7);
    R.D.otomatis = false; await jan(R, ringkas('Penjualan Bersih'), 180); await di(R, 157, 0.02, 'laba'); await so(R, ringkas('Laba Bersih'), 157, 'laba', 'laba masih bisa berubah');
    await siap(R, { kejadian: 8, hari: '2027-02-01', tahan: true }); await jan(R, TB, 180); await di(R, 158, 0.02, 'bulan yang kuning', true); await so(R, [bln('Jan 2027'), bln('Des 2026')], 158, 'bulan', 'bulan yang kuning', 2); await so(R, [bln('Jan 2027'), bln('Des 2026')], 159, 'belum', 'belum pernah ditutup', 2);
    await kl(R, bln('Des 2026'), 160, 'bulannya,', 'klik bulannya', ganti(R)); await so(R, btn('Tutup Buku Desember 2026'), 160, 'klik#2', 'Tutup Buku', 2); await kl(R, bln('Jan 2027'), 161, 'belum', 'Januari 2027', ganti(R)); await so(R, P(/^Tutup Desember 2026 dulu/), 161, 'tertulis', 'bulan yang ditutup dulu', 4);
    await siap(R, { kejadian: 4 }); await des(R, TB, 180); await di(R, 162, 0.02, 'Tutup Buku', true); const B = btn('Buka Kembali Desember 2026'); await so(R, B, 162, 'bukunya', 'Buka Kembali', 2); await kl(R, B, 163, 'dibatasi.', 'Buka Kembali', { css: '.fixed textarea' }); await so(R, { css: '.fixed textarea' }, 163, 'alasannya', 'alasan wajib diisi');
    R.D.kejadian = 9; await R.buka('/admin/settings/admin-management'); await R.ketuk(R.btn('Log Aktivitas')); await R.jeda(1200); const LG = P(/membuka kembali buku/); await taruh(R, LG, 380); await di(R, 164, 0.02, 'Log Aktivitas'); await so(R, LG, 164, 'tercatat,', 'siapa yang membuka', 5);
    R.D.kejadian = 4; await R.buka(`${LAP}/komisi-admin`); await R.ketuk(chip('Bulan Lalu')); await R.jeda(1200); await taruh(R, P(/^Rekap per Admin/i), 330); await di(R, 165, 0.02, 'Komisi Admin'); await so(R, [baris('Andi Pratama'), baris('Nia Kartika')], 165, 'Komisi', 'komisi Desember');
    R.D.kejadian = 5; await R.buka(`${LAP}/komisi-admin`); await R.jeda(1200); const KK = P(/Koreksi Komisi Bulan Tertutup/); await taruh(R, KK, 330); await di(R, 166, 0.02, 'Komisi Admin Januari', true); await so(R, KK, 166, 'masuk', 'Koreksi Komisi Bulan Tertutup', 4);
    R.D.kejadian = 6; await R.buka(`${LAP}/komisi-admin`); await R.ketuk(chip('Bulan Lalu')); await R.jeda(1200); await taruh(R, P(/^Rekap per Admin/i), 330); await di(R, 167, 0.02, 'Komisi Admin Desember', true); await so(R, [baris('Andi Pratama'), baris('Nia Kartika')], 167, 'komisinya', 'komisi dihitung ulang');
  },
  s25: async (R) => {
    await siap(R, { kejadian: 3 }); await jan(R, TB, 180); await R.segmen('25'); await so(R, kotak('Desember 2026'), 168, 'Tanggal', 'sebelum tanggal 1', 0, '31,'); await so(R, OTO, 168, 'cek', 'sebelum ditutup otomatis', 7);
    await R.buka(AKUN); await taruh(R, M.pusat, 330); await di(R, 169, 0.02, 'Akun'); await so(R, M.pusat, 169, 'Pembayaran,', 'pembayaran', 0, 0.9); await R.buka(BO); await di(R, 169, 'biaya,', 'Biaya Operasional', true); await so(R, menu('Daftar Biaya'), 169, 1.35, 'biaya', 0, 1.85); await so(R, menu('Biaya Rutin'), 169, 'Rutin,', 'Biaya Rutin', 0, 3.0);
    await jan(R, ringkas('Penjualan Bersih'), 180); await di(R, 169, 'modal', 'modal produk', true); await so(R, ringkas('Modal Barang Terjual'), 169, 'produk,', 'modal produk', 0, 4.15); await R.buka(AKUN); await taruh(R, M.mp, 360); await di(R, 169, 'lalu', 'Akun', true); await so(R, [M.mp, M.retur], 169, 'Shopee', 'Shopee dan retur');
    await siap(R, { kejadian: 5 }); await daftar(R, true, catatan('plastik packing'), 330); await di(R, 170, 0.02, 'Daftar Biaya'); await so(R, catatan('plastik packing'), 170, 'Catat', 'jadi koreksi'); await des(R, TB, 180); await di(R, 171, 0.02, 'Tutup Buku'); await so(R, btn('Buka Kembali Desember 2026'), 171, 'buka', 'Buka Kembali', 2, 'bukunya,');
    R.D.kejadian = 8; await des(R, TB, 180); await di(R, 171, 'lengkapi,', 'Tutup Buku', true); await so(R, btn('Tutup Buku Desember 2026'), 171, 'lalu', 'Tutup Buku', 2); R.D.kejadian = 9; await des(R, ringkas('Penjualan Bersih'), 180); await di(R, 172, 0.02, 'laba Desember'); await so(R, ringkas('Laba Bersih'), 172, 'laba', 'laba bisa dipercaya');
  },
};
/** Baris ringkasan per kategori di kartu Total Biaya. */
function baris0(t) { return { css: 'main button, main li, main div', t: new RegExp(`^${t} Rp.[\\d.]+$`), n: -1 }; }
