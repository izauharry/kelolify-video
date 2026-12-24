/**
 * Langkah rekam A18 (Pengaturan Rekening + Saldo Bank / Kas), dijalankan reel.cjs. Rekening, saldo, riwayat, dan setelan = tiruan (A18-tiruan.cjs);
 * tidak ada yang tersimpan di toko contoh, jadi tiap langkah boleh direkam ulang sendiri-sendiri. k = nomor kalimat, w = kata.
 */
const fs = require('fs'), path = require('path');
const tiruan = require('./A18-tiruan.cjs'), tiruanAdmin = require('./A15-tiruan.cjs');
const PR = '/admin/payment-accounts', SB = '/admin/saldo-bank', AKUN = '/admin/account', { ASET, TUNAI, BRI, NO_BRI } = tiruan;
// Nama uji dan email akun asli disamarkan; nomor di episode ini tiruan, jadi dibiarkan utuh.
const SAMAR = fs.readFileSync(path.join(__dirname, 'A01-samarkan.js'), 'utf8').split('\n').filter((b) => !b.includes('xx-xxxx') && !b.includes('12345${')).join('\n');
// Setelan yang tersimpan sesudah langkah 6 (biaya ditanggung toko) dan 7.
const BIAYA = { qris_fee_enabled: 'false', qris_fee_tiers: JSON.stringify([{ maxAmount: 500000, feePercent: 0.1 }, { maxAmount: null, feePercent: 0.3 }]) }, KODE = { ...BIAYA, unique_code_enabled: 'true', unique_code_mode: 'subtract' };
const siap = async (R, awal, u) => { await R.page.context().addInitScript({ content: SAMAR }); R.D = await tiruan(R.page, awal); if (u) { await R.page.evaluate(() => sessionStorage.clear()).catch(() => {}); await R.buka(u); } };
const Y = 380;
const I = (p, n = 0) => ({ css: `input[placeholder^="${p}"], textarea[placeholder^="${p}"]`, n });
const X = { css: '.fixed button', t: '', n: 0 };                    // tanda silang di lembar bawah
const rek = (n) => ({ css: 'article', t: new RegExp(n === 'QRIS' ? '^QRIS .*Toko Contoh' : `${n} \\d{6}`) });
const di = (n, t, naik) => ({ t, dalam: rek(n), naik });
const saklar = (n) => ({ css: 'button[role=switch]', dalam: rek(n) });
const set = (j) => ({ css: 'article', t: new RegExp(`^${j}`) });    // kartu setelan
const ds = (j, t, naik) => ({ t, dalam: set(j), naik });
const buku = (n) => ({ css: 'main button, .space-y-2 > button', t: new RegExp(`^${n}`) });
const menu = (t) => ({ css: 'main a, a', t: new RegExp(`^${t}`) });
const saldoTercatat = { t: 'Saldo Tercatat', naik: 1 }, total = { t: 'Total Saldo Tercatat', naik: 1 };
const baris = (t) => ({ css: '[data-list-anchor]', t: new RegExp(t) });
const lapis = (R, html) => R.page.evaluate((h) => { document.getElementById('lapis')?.remove(); if (!h) return; const d = document.createElement('div'); d.id = 'lapis'; d.style.cssText = 'position:fixed;inset:0;z-index:2147483647;font-family:Inter,Roboto,sans-serif'; d.innerHTML = h; document.body.appendChild(d); }, html);
const url = (f) => `data:image/${/png$/.test(f) ? 'png' : 'jpeg'};base64,${fs.readFileSync(f).toString('base64')}`;
const LAIN = ['tunik-mocca', 'tunik-olive', 'tunik-black', 'tunik-detail', 'tunik-tiga-warna'].map((x) => path.join(__dirname, 'aset/A04', `${x}.jpg`));
/** Pemilih foto HP tidak bisa dipotret, jadi dibuat tiruannya di atas halaman (pola A10). */
const bukaFoto = async (R, d, f, o) => { const p = R.page.waitForEvent('filechooser', { timeout: 15000 }); await R.klik(d, { ...o, muat: async () => { R.pemilih = await p; await lapis(R, `<div style="position:absolute;inset:0;background:rgba(0,0,0,.5)"></div><div style="position:absolute;left:0;right:0;bottom:0;height:560px;background:#fff;border-radius:22px 22px 0 0;padding:20px 14px;box-sizing:border-box"><b style="display:block;font-size:18px;color:#222126;padding:4px 4px 16px">Pilih foto</b><div style="display:grid;grid-template-columns:repeat(3,1fr);gap:6px">${[ASET(f), ...LAIN].map((x, i) => `<i data-n="${i}" style="display:block;aspect-ratio:1;border-radius:8px;background:#fff url(${url(x)}) center/${i ? 'cover' : 'contain'} no-repeat"></i>`).join('')}</div></div>`); await R.jeda(300); } }); };
const pilihFoto = async (R, f, tanda, o) => R.klik({ css: '#lapis i[data-n="0"]' }, { ...o, muat: async () => { await R.pemilih.setFiles({ name: f, mimeType: 'image/png', buffer: fs.readFileSync(ASET(f)) }); await R.el(tanda, 15000); await lapis(R, ''); await R.jeda(400); } });
const pilih = async (R, d, v, o) => { await R.sorot(d, { ...o, tepi: 0 }); await (await R.el(d)).selectOption(v); await R.diam({ k: o.k, w: o.isi, label: o.nama, tempat: true }); };
const bukaBuku = async (R, n) => { await R.ketuk(buku(n)); await R.el('Saldo Tercatat'); await R.tenang(); };

module.exports = {
  s01: async (R) => {
    await siap(R, { bri: false, qris: false }, SB); await R.segmen('01');
    await R.sorot([buku('Tunai'), buku('BCA')], { k: 1, w: 'masuk', nama: 'uang masuk', tepi: 0 });
    await R.sorot(total, { k: 1, w: 'sisanya', nama: 'total saldo', tepi: 0 });
    await R.sorot(buku('BCA'), { k: 2, w: 'rekening,', nama: 'rekening', tepi: 0 });
    await R.sorot(buku('Tunai'), { k: 2, w: 'tunai', nama: 'tunai', tepi: 0 });
    await R.buka(PR); await R.diam({ k: 3, w: 'dua', label: 'Pengaturan Rekening' });
    await R.sorot(rek('BCA'), { k: 4, w: 'Pengaturan', nama: 'rekening untuk bayar', tepi: 0 });
    await R.buka(SB); await R.diam({ k: 5, w: 'Saldo', label: 'Saldo Bank / Kas' });
    await R.sorot([buku('Tunai'), buku('BCA')], { k: 5, w: 'catatan', nama: 'catatan uang', tepi: 0 });
    await R.klik(R.nav('Akun'), { k: 7, w: 'Akun', nama: 'Akun', muat: 'Akun Saya' });
    await R.klik(I('Cari menu'), { k: 7, w: 'ketik', nama: 'Cari menu' }); await R.ketik('rekening', { k: 7, w: 2.65, per: 0.07 });
    await R.klik(menu('Pengaturan Rekening'), { k: 8, w: 'Pengaturan', nama: 'Pengaturan Rekening', muat: 'Simpan Kode Unik Transfer' });
  },
  s02: async (R) => {
    await siap(R, { bri: false, qris: false }, PR); await R.segmen('02');
    await R.sorot(rek('BCA'), { k: 9, w: 'Satu', nama: 'kartu BCA', tepi: 0 });
    await R.klik(R.btn('Tambahkan Rekening'), { k: 10, w: 'Tambahkan', nama: 'Tambahkan Rekening', muat: 'Pilih Jenis Rekening' });
    await R.sorot([R.btn('Rekening Bank'), R.btn('E-Wallet')], { k: 11, w: 'ada', nama: 'tiga pilihan', tepi: 2 });
    await R.klik(R.btn('Rekening Bank'), { k: 11, w: 'Rekening', nama: 'Rekening Bank', muat: I('Nama Bank') });
    await R.klik(I('Nama Bank'), { k: 12, w: 'Nama', nama: 'Nama Bank' }); await R.ketik('BRI', { k: 12, w: 'BRI.' });
    await R.klik(I('Nomor Rekening'), { k: 13, w: 'isi', nama: 'Nomor Rekening' }); await R.ketik(NO_BRI, { k: 13, w: 'Rekening.' , per: 0.07 });
    await R.sorot(I('Nomor Rekening'), { k: 14, w: 'angka', nama: 'cek nomornya', tepi: 0 });
    await R.klik(I('Nama Pemilik'), { k: 15, w: 'Nama', nama: 'Nama Pemilik Rekening' }); await R.ketik('Toko Contoh', { k: 15, w: 'Rekening,' });
    await R.klik(R.btn('Simpan'), { k: 16, w: 'Simpan,', nama: 'Simpan', muat: rek('BRI') });
    await R.sorot(rek('BRI'), { k: 16, w: 'BRI', nama: 'kartu BRI', tepi: 0 });
    await R.sorot([di('BRI', 'BRI'), di('BRI', 'Toko Contoh')], { k: 17, w: 'memilih', nama: 'BRI', tepi: 6 });
  },
  s03: async (R) => {
    await siap(R, { qris: false }, PR); await R.segmen('03');
    await R.klik(R.btn('Tambahkan Rekening'), { k: 18, w: 'Tambahkan', nama: 'Tambahkan Rekening', muat: 'Pilih Jenis Rekening' });
    await R.klik(R.btn('QRIS Statis'), { k: 18, w: 'QRIS#2', nama: 'QRIS Statis', muat: I('Nama QRIS') });
    await R.sorot({ css: '.fixed h2' }, { k: 19, w: 'gambar', nama: 'QRIS Statis', tepi: 4 });
    await R.klik(I('Nama QRIS'), { k: 20, w: 'Isi', nama: 'Nama QRIS' }); await R.ketik('Toko Contoh', { k: 20, w: 'nama#2' });
    await bukaFoto(R, R.btn('Upload foto QRIS'), 'qris-contoh.png', { k: 21, w: 'Upload', nama: 'Upload foto QRIS' });
    await pilihFoto(R, 'qris-contoh.png', { css: 'img[alt="Pratinjau QRIS"]' }, { k: 21, w: 'pilih', nama: 'pilih gambar' });
    await R.sorot({ css: 'img[alt="Pratinjau QRIS"]' }, { k: 22, w: 'jelas', nama: 'gambar QRIS', tepi: 0 });
    await R.klik(R.btn('Simpan'), { k: 23, w: 'Simpan.', nama: 'Simpan', muat: rek('QRIS') });
    await R.klik(R.btn('Tambahkan Rekening'), { k: 24, w: 'caranya', nama: 'Tambahkan Rekening', muat: 'Pilih Jenis Rekening' });
    await R.klik(R.btn('E-Wallet'), { k: 24, w: 'E-Wallet.', nama: 'E-Wallet', muat: 'Kembali' });
    await R.sorot([{ css: '.fixed input', n: 0 }, { css: '.fixed input', n: 2 }], { k: 25, w: 'nama', nama: 'isian e-wallet', tepi: 4 });
  },
  s04: async (R) => {
    await siap(R, {}, PR); await R.segmen('04');
    await R.gulir(saklar('BRI'), 420, { k: 26, w: 0, ms: 800 });
    await R.sorot(di('BRI', 'Tampilkan ke pembeli', 2), { k: 26, w: 'saklar', nama: 'Tampilkan ke pembeli', tepi: 5 });
    await R.sorot({ t: /^Muncul di halaman bayar/, dalam: rek('BRI') }, { k: 27, w: 'muncul', nama: 'halaman bayar, top-up, tagihan', tepi: 5 });
    await R.gulir(saklar('QRIS'), 440, { k: 28, w: 0, ms: 600 });
    await R.klik(saklar('QRIS'), { k: 28, w: 'Matikan', nama: 'Tampilkan ke pembeli', muat: 'Tersembunyi dari pembeli' });
    await R.sorot({ t: 'Tersembunyi dari pembeli' }, { k: 29, w: 'muncul', nama: 'Tersembunyi dari pembeli', tepi: 4 });
    await R.sorot({ t: /^Hanya admin yang bisa/ }, { k: 30, w: 'Pelanggan', nama: 'hanya admin', tepi: 5 });
    await R.sorot(rek('QRIS'), { k: 31, w: 'mencatat', nama: 'kartu QRIS', tepi: 0 });
  },
  s05: async (R) => {
    await siap(R, { sembunyi: true }, PR); await R.page.evaluate(() => scrollTo(0, 0)); await R.segmen('05');
    const alat = (n, t) => ({ css: `button[title="${t} rekening"]`, dalam: rek(n) });
    await R.gulir(alat('BRI', 'Edit'), Y, { k: 32, w: 0, ms: 600 });
    await R.klik(alat('BRI', 'Edit'), { k: 32, w: 'gambar', nama: 'gambar pensil', muat: 'Simpan' });
    await R.sorot([{ css: '.fixed input', n: 0 }, { css: '.fixed input', n: 2 }], { k: 32, w: 'pensil.', w2: 0, nama: 'isian rekening', tepi: 4 });
    await R.klik({ css: '.fixed button.rounded-full' }, { k: 33, w: 'sudah', nama: 'tutup', muat: async () => R.jeda(300) });
    await R.gulir(alat('QRIS', 'Nonaktifkan'), 330, { k: 33, w: 1.1, ms: 450 });
    await R.klik(di('QRIS', 'Nonaktifkan'), { k: 33, w: 'Nonaktifkan.', nama: 'Nonaktifkan', muat: di('QRIS', 'Aktifkan') });
    await R.sorot(di('QRIS', 'Nonaktif'), { k: 34, w: 'hilang', nama: 'Nonaktif', tepi: 4 });
    await R.sorot(di('QRIS', 'Aktifkan'), { k: 35, w: 'tinggal', nama: 'Aktifkan', tepi: 4 });
    await R.sorot(alat('QRIS', 'Hapus'), { k: 36, w: 'tempat', nama: 'gambar tempat sampah', tepi: 3 });
    await R.sorot(rek('QRIS'), { k: 37, w: 'Riwayat', nama: 'riwayat tetap ada', tepi: 0 });
    await R.gulir(di('BRI', 'Nonaktifkan'), Y, { k: 38, w: 0, ms: 500 });
    await R.sorot(di('BRI', 'Nonaktifkan'), { k: 38, w: 'lebih', nama: 'Nonaktifkan', tepi: 4 });
  },
  s06: async (R) => {
    await siap(R, { sembunyi: true, nonaktif: true }, PR); await R.segmen('06'); const J = 'Biaya QRIS', batas = (n) => ({ css: 'input[placeholder^="500.000"]', n }), persen = (n) => ({ css: 'input[placeholder="0,1"]', n });
    await R.gulir({ css: 'h2', t: J }, 300, { k: 39, w: 0, ms: 1100 });
    await R.sorot({ css: 'h2', t: J }, { k: 39, w: 'Biaya', nama: J, tepi: 5 });
    await R.sorot({ t: /^Biaya tambahan otomatis/ }, { k: 40, w: 'membebankan', nama: 'biaya ke pelanggan', tepi: 5 });
    await R.sorot({ t: /^Biaya tambahan otomatis/ }, { k: 41, w: 'otomatis', nama: 'otomatis ditambahkan', tepi: 5 });
    await R.gulir(batas(0), Y, { k: 42, w: 0, ms: 450 });
    await R.klik(batas(0), { k: 42, w: 'Maksimal', nama: 'Transaksi Maksimal' }); await R.ketik('500.000', { k: 42, w: 'lima' });
    await R.klik(persen(0), { k: 42, w: 'biayanya', nama: 'Biaya (%)' }); await R.ketik('0,1', { k: 42, w: '0,1' });
    await R.klik(R.btn('Tambah Tier'), { k: 43, w: 'Tambah', nama: 'Tambah Tier', muat: batas(1) });
    await R.gulir(batas(1), Y, { k: 44, w: 0, ms: 350 });
    await R.sorot(batas(1), { k: 44, w: 'Kosongkan', w2: 'batasnya,', nama: 'batas dikosongkan', tepi: 0 });
    await R.klik(persen(1), { k: 44, w: 'biayanya', nama: 'Biaya (%)' }); await R.ketik('0,3', { k: 44, w: '0,3' });
    await R.sorot({ t: /^Tier tanpa batas/ }, { k: 45, w: 'berlaku', nama: 'tanpa batas', tepi: 5 });
    const hasil = (t) => ({ css: 'p', t: new RegExp(`^Tagihan Rp.${t}`) });
    await R.gulir(hasil('300'), Y, { k: 46, w: 0, ms: 600 });
    await R.sorot({ t: 'Pratinjau', naik: 1 }, { k: 46, w: 'Pratinjau.', w2: 'Pratinjau.', nama: 'Pratinjau', tepi: 0 });
    await R.sorot(hasil('300'), { k: 46, w: 'Tagihan', nama: 'tagihan Rp300.000', tepi: 3 });
    await R.sorot(hasil('750'), { k: 47, w: 'Tagihan', nama: 'tagihan Rp750.000', tepi: 3 });
    const S = { css: 'button[role=switch]', dalam: set(J) };
    await R.gulir(S, 260, { k: 48, w: 0, ms: 600 });
    await R.klik(S, { k: 48, w: 'saklarnya,', nama: 'saklar Biaya QRIS' });
    await R.gulir(R.btn('Simpan Biaya QRIS'), 470, { k: 48, w: 'lalu', ms: 550 });
    await R.klik(R.btn('Simpan Biaya QRIS'), { k: 48, w: 'Biaya', nama: 'Simpan Biaya QRIS', muat: 'Pengaturan biaya QRIS tersimpan.' });
    await R.sorot({ t: 'Pengaturan biaya QRIS tersimpan.' }, { k: 48, w: 'QRIS.', w2: 0, nama: 'tersimpan', tepi: 2 });
    await R.gulir(S, 260, { k: 49, w: 0, ms: 600 });
    await R.klik(S, { k: 49, w: 'biarkan', nama: 'saklar Biaya QRIS' });
  },
  s07: async (R) => {
    await siap(R, { sembunyi: true, nonaktif: true, set: { ...BIAYA } }, PR); const J = 'Kode Unik Transfer', S = { css: 'button[aria-label="Kode Unik Transfer"]' }, mode = (t) => ({ css: 'button[role=radio]', t: new RegExp(`^${t}`) }), ket = { css: 'p', t: /^Kode Rp.1 sampai/ };
    await (await R.el({ css: 'h2', t: J })).evaluate((e) => scrollTo(0, scrollY + e.getBoundingClientRect().top - 560)); await R.segmen('07');
    await R.gulir({ css: 'h2', t: J }, 280, { k: 50, w: 0, ms: 700 });
    await R.sorot({ css: 'h2', t: J }, { k: 50, w: 'Kode', nama: J, tepi: 5 });
    await R.sorot({ t: /^Kode Unik Transfer sedang nonaktif/ }, { k: 51, w: 'transfer', nama: 'transfer nominal bulat', tepi: 5 });
    await R.sorot({ t: /^Rp.150.000 jadi/, dalam: mode('Ditambahkan') }, { k: 52, w: 'kelihatan', nama: 'nominal sama', tepi: 4 });
    await R.sorot({ t: /^Total transfer tiap pembayaran/ }, { k: 53, w: 'nominal', nama: 'nominal dibuat beda', tepi: 5 });
    await R.sorot([mode('Ditambahkan'), mode('Dikurangi')], { k: 54, w: 'dua', w2: 'pilihan.', nama: 'dua pilihan', tepi: 4 });
    await R.sorot(mode('Ditambahkan'), { k: 54, w: 'Ditambahkan,', nama: 'Ditambahkan', tepi: 0 });
    await R.sorot(mode('Ditambahkan'), { k: 55, w: 'Contohnya,', nama: 'contoh Ditambahkan', tepi: 0 });
    await R.sorot({ t: /150.123/ , dalam: mode('Ditambahkan') }, { k: 55, w: 'Rp150.123.', nama: 'Rp150.123', tepi: 4 });
    await R.klik(mode('Dikurangi'), { k: 56, w: 'Dikurangi,', nama: 'Dikurangi' });
    await R.sorot({ t: /149.877/, dalam: mode('Dikurangi') }, { k: 56, w: 'Rp149.877.', nama: 'Rp149.877', tepi: 4 });
    await R.sorot(ket, { k: 57, w: 'dipilih', nama: 'kode Rp1 sampai Rp999', tepi: 0 });
    await R.sorot(ket, { k: 58, w: 'tetap', nama: 'nominal asli', tepi: 0 });
    await R.sorot(ket, { k: 59, w: 'Laba', nama: 'Selisih Kode Unik', tepi: 0 });
    await R.sorot(ket, { k: 60, w: 'transfer', nama: 'hanya transfer bank', tepi: 0 });
    await R.sorot(ket, { k: 61, w: 'QRIS,', nama: 'tanpa kode', tepi: 0 });
    await R.klik(S, { k: 62, w: 'saklarnya,', nama: 'saklar Kode Unik Transfer' });
    await R.klik(R.btn('Simpan Kode Unik Transfer'), { k: 62, w: 'Simpan', nama: 'Simpan Kode Unik Transfer', muat: 'Pengaturan kode unik transfer tersimpan.' });
    await R.sorot(S, { k: 63, w: 'dimatikan,', nama: 'saklar Kode Unik Transfer', tepi: 5 });
  },
  s08: async (R) => {
    await siap(R, { sembunyi: true, nonaktif: true, set: { ...KODE } }, PR); const J = 'Cek Transfer Otomatis';
    await (await R.el({ css: 'h2', t: J })).evaluate((e) => scrollTo(0, scrollY + e.getBoundingClientRect().top - 560)); await R.segmen('08');
    await R.gulir({ css: 'h2', t: J }, 260, { k: 64, w: 0, ms: 700 });
    await R.sorot({ css: 'h2', t: J }, { k: 64, w: 'Cek', nama: J, tepi: 5 });
    await R.sorot({ t: /^HP toko membaca/ }, { k: 65, w: 'membaca', nama: 'HP membaca notifikasi', tepi: 5 });
    await R.sorot({ t: /^HP toko membaca/ }, { k: 66, w: 'dicocokkan', nama: 'dicocokkan', tepi: 5 });
    await R.sorot({ t: /^Notifikasi 7 hari/ }, { k: 67, w: 'BRI,', nama: 'BRI, Mandiri, BCA', tepi: 5 });
    await R.sorot({ t: 'Terima otomatis', naik: 2 }, { k: 68, w: 'Terima', nama: 'Terima otomatis', tepi: 0 });
    await R.gulir({ css: 'button[aria-label="Kode Unik Transfer"]' }, 200, { k: 69, w: 0, ms: 600 });
    await R.sorot({ css: 'button[aria-label="Kode Unik Transfer"]' }, { k: 69, w: 'Kode', nama: 'saklar Kode Unik Transfer', tepi: 5 });
    await R.gulir(R.btn('Tambah HP'), Y, { k: 70, w: 0, ms: 600 });
    await R.sorot(R.btn('Tambah HP'), { k: 70, w: 'Tambah', nama: 'Tambah HP', tepi: 4 });
    await R.sorot(R.btn('Simpan Cek Transfer Otomatis'), { k: 71, w: 'mengubah', nama: 'Simpan Cek Transfer Otomatis', tepi: 2 });
  },
  s09: async (R) => {
    await siap(R, { sembunyi: true, nonaktif: true, set: { ...KODE } }, PR); await (await R.el(rek('BRI'))).evaluate((e) => scrollTo(0, scrollY + e.getBoundingClientRect().top - 230)); await R.segmen('09');
    await R.sorot(rek('BRI'), { k: 72, w: 'Rekening', w2: 'siap.', nama: 'rekening sudah siap', tepi: 0 });
    await R.klik(R.nav('Akun'), { k: 73, w: 'Akun,', nama: 'Akun', muat: 'Akun Saya' });
    await R.gulir(menu('Saldo Bank / Kas'), Y, { k: 73, w: 'lalu', ms: 700 });
    await R.klik(menu('Saldo Bank / Kas'), { k: 73, w: 'Bank', nama: 'Saldo Bank / Kas', muat: 'E-Wallet Lama' });
    await R.sorot(total, { k: 74, w: 'Total', nama: 'Total Saldo Tercatat', tepi: 0 });
    await R.sorot([buku('BCA'), buku('QRIS')], { k: 75, w: 'saldo', w2: 'rekening.', nama: 'saldo tiap rekening', tepi: 0 });
    await R.sorot(buku('Tunai'), { k: 75, w: 'Tunai', nama: 'Tunai / Kas Toko', tepi: 0 });
    await R.sorot({ t: /^Rp.1.250.000$/ }, { k: 76, w: 'uang', nama: 'uang di laci', tepi: 5 });
    await R.gulir(buku('E-Wallet'), 470, { k: 77, w: 0, ms: 500 });
    await R.sorot(buku('BRI'), { k: 77, w: 'BRI', nama: 'BRI', tepi: 0 });
    await R.sorot({ t: /Rekening nonaktif/ }, { k: 78, w: 'Rekening', nama: 'Rekening nonaktif', tepi: 5 });
    await R.sorot({ t: /Rekening dihapus/, css: 'span.text-red-500' }, { k: 79, w: 'Rekening', nama: 'Rekening dihapus', tepi: 5 });
    await R.sorot({ t: /Saldo minus/, css: 'span.text-red-500' }, { k: 80, w: 'Saldo', nama: 'Saldo minus', tepi: 5 });
    await R.gulir(total, 300, { k: 81, w: 0, ms: 500 });
    await R.sorot(total, { k: 81, w: 'catatan', nama: 'Total Saldo Tercatat', tepi: 0 });
  },
  s10: async (R) => {
    await siap(R, { sembunyi: true, nonaktif: true }, SB); await R.segmen('10');
    await R.sorot({ css: 'p', t: /^Buku saldo bank/ }, { k: 82, w: 'tercatat', nama: 'tercatat otomatis', tepi: 0 });
    await R.klik(R.btn('Riwayat Semua'), { k: 83, w: 'Pembayaran', nama: 'Riwayat Semua', muat: baris('#30712') });
    await R.gulir(baris('#30712'), Y, { k: 83, w: 'tagihan', ms: 600 });
    await R.sorot(baris('#30712'), { k: 83, w: 'dikonfirmasi,', nama: 'Pembayaran Tagihan', tepi: 0 });
    await R.sorot(baris('^Top-up'), { k: 84, w: 'Top-up', w2: 'pelanggan', nama: 'Top-up Saldo Pelanggan', tepi: 0 });
    await R.sorot(baris('^Penjualan Kasir'), { k: 84, w: 'penjualan', nama: 'Penjualan Kasir', tepi: 0 });
    await R.sorot(baris('^Biaya Operasional'), { k: 85, w: 'Biaya', nama: 'Biaya Operasional', tepi: 0 });
    await R.sorot([{ css: '.grid > div', t: /^Saldo awal / }, { css: '.grid > div', t: /^Saldo akhir / }], { k: 86, w: 'dicatat', nama: 'tidak dicatat lagi', tepi: 0 });
    await R.sorot(baris('^Top-up'), { k: 87, w: 'dicatat', nama: 'Top-up Saldo Pelanggan', tepi: 0 });
  },
  s11: async (R) => {
    await siap(R, { sembunyi: true, nonaktif: true }, SB); await R.segmen('11'); const kartu = { t: 'Penyesuaian (Kas Masuk / Kas Keluar)' };
    await R.sorot([buku('BCA'), buku('BRI')], { k: 88, w: 'saldo', nama: 'tiap rekening', tepi: 0 });
    await R.sorot(buku('BRI'), { k: 89, w: 'BRI', nama: 'BRI', tepi: 0 });
    await R.klik(buku('BRI'), { k: 90, w: 'BRI.', nama: 'BRI', muat: 'Penyesuaian (Kas Masuk / Kas Keluar)' });
    await R.sorot(saldoTercatat, { k: 90, w: 'Tercatat', nama: 'Saldo Tercatat', tepi: 0 });
    await R.gulir(kartu, 230, { k: 91, w: 0, ms: 700 });
    await R.klik(R.btn('Kas Masuk'), { k: 91, w: 'Kas', nama: 'Kas Masuk' });
    await R.klik(I('100000'), { k: 92, w: 'Isi', nama: 'Nominal' }); await R.ketik('2500000', { k: 92, w: 'dua' });
    await R.klik(I('Mis: saldo awal'), { k: 93, w: 'Alasan', nama: 'Alasan / Catatan' }); await R.ketik('saldo awal', { k: 93, w: 'saldo' });
    await R.sorot({ t: '(wajib)' }, { k: 93, w: 'ini', w2: 0, nama: 'wajib', tepi: 4 });
    await R.klik(R.btn('Catat Penyesuaian'), { k: 94, w: 'Catat', nama: 'Catat Penyesuaian', muat: 'Ya, Catat' });
    await R.sorot({ t: 'Nominal', naik: 1, dalam: { css: '.fixed', t: /^Konfirmasi/ } }, { k: 94, w: 'cek', nama: 'Nominal', tepi: 4 });
    await R.sorot({ t: /^Tindakan ini langsung/ }, { k: 95, w: 'Kalau', w2: 'benar,', nama: 'dicatat permanen', tepi: 0 });
    await R.klik(R.btn('Ya, Catat'), { k: 95, w: 'Ya,', nama: 'Ya, Catat', muat: 'Kas Masuk Rp 2.500.000 berhasil dicatat.' });
    await R.sorot({ t: /berhasil dicatat/ }, { k: 96, w: 'Catatan', nama: 'berhasil dicatat', tepi: 0 });
    await R.jeda(4500); await R.gulir(saldoTercatat, 300, { k: 97, w: 0, ms: 600 });
    await R.sorot(saldoTercatat, { k: 97, w: 'saldo', nama: 'Saldo Tercatat', tepi: 0 });
  },
  s12: async (R) => {
    await siap(R, { sembunyi: true, nonaktif: true, kejadian: 1 }, SB); await bukaBuku(R, 'BRI'); await R.segmen('12');
    await R.gulir({ t: 'Penyesuaian (Kas Masuk / Kas Keluar)' }, 230, { k: 98, w: 0, ms: 700 });
    await R.sorot(R.btn('Kas Keluar'), { k: 98, w: 'Kas', nama: 'Kas Keluar', tepi: 0 });
    await R.sorot({ t: /^Untuk saldo awal, koreksi/ }, { k: 99, w: 'biaya', nama: 'biaya admin bank', tepi: 4 });
    await R.klik(R.btn('Kas Keluar'), { k: 100, w: 'Kas', nama: 'Kas Keluar' });
    await R.klik(I('100000'), { k: 100, w: 'isi', nama: 'Nominal' }); await R.ketik('6500', { k: 100, w: 2.0, per: 0.08 });
    await R.klik(I('Mis: saldo awal'), { k: 100, w: 'tulis', nama: 'Alasan / Catatan' }); await R.ketik('biaya admin bank', { k: 100, w: 'biaya', per: 0.06 });
    await R.klik(R.btn('Catat Penyesuaian'), { k: 101, w: 'Catat', nama: 'Catat Penyesuaian', muat: 'Ya, Catat' });
    await R.klik(R.btn('Ya, Catat'), { k: 101, w: 'Ya,', nama: 'Ya, Catat', muat: 'Kas Keluar Rp 6.500 berhasil dicatat.' });
    await R.jeda(4500); await R.gulir(saldoTercatat, 300, { k: 102, w: 0, ms: 600 });
    await R.sorot(saldoTercatat, { k: 102, w: 'BRI', nama: 'Saldo Tercatat', tepi: 0 });
    await R.sorot(R.btn('Kas Keluar'), { k: 103, w: 'jangan', nama: 'bukan untuk biaya toko', tepi: 0 });
    await R.buka(AKUN); await R.diam({ k: 104, w: 0.05, label: 'menu Akun' });
    await R.gulir(menu('Biaya Operasional'), Y, { k: 104, w: 'menu', ms: 500 });
    await R.klik(menu('Biaya Operasional'), { k: 104, w: 'Operasional,', nama: 'Biaya Operasional', muat: 'Daftar Biaya' });
    await R.klik({ css: 'main a, a, button', t: /^Catat Biaya$/ }, { k: 105, w: 0.1, nama: 'Catat Biaya', muat: 'Sumber Dana (bayar dari)' });
    await R.gulir({ t: 'Sumber Dana (bayar dari)' }, Y, { k: 105, w: 'pilih', ms: 500 });
    await R.sorot([{ t: 'Sumber Dana (bayar dari)' }, { css: 'select' }], { k: 105, w: 'dipakai,', nama: 'Sumber Dana', tepi: 5 });
  },
  s13: async (R) => {
    await siap(R, { sembunyi: true, nonaktif: true, kejadian: 2 }, SB); await bukaBuku(R, 'BRI'); await R.segmen('13'); const s = (n) => ({ css: '.fixed select', n });
    await R.sorot(saldoTercatat, { k: 106, w: 'lalu', nama: 'setor ke bank', tepi: 0 });
    await R.sorot({ t: /^BRI \d+$/, naik: 3 }, { k: 107, w: 'cuma', nama: 'pindah tempat', tepi: 0 });
    await R.klik({ css: 'button', t: '', dalam: { t: /^BRI \d+$/, naik: 3 } }, { k: 108, w: 'silang', nama: 'tanda silang', muat: 'Riwayat Semua' });
    await R.klik(R.btn('Mutasi'), { k: 108, w: 'Mutasi.', nama: 'Mutasi', muat: 'Mutasi Antar Rekening' });
    await pilih(R, s(0), TUNAI, { k: 109, w: 'Dari,', isi: 'Tunai', nama: 'Dari' });
    await pilih(R, s(1), BRI, { k: 110, w: 'Ke,', isi: 'BRI.', nama: 'Ke' });
    await R.klik(I('500000'), { k: 111, w: 'Isi', nama: 'Nominal' }); await R.ketik('500000', { k: 111, w: 'Rp500.000,' });
    await R.klik(I('Mis: setoran'), { k: 111, w: 'catatan', nama: 'Catatan' }); await R.ketik('setoran tunai', { k: 111, w: 'setoran', per: 0.07 });
    await R.klik(R.btn('Mutasi Sekarang'), { k: 112, w: 'Mutasi', nama: 'Mutasi Sekarang', muat: { t: /^Rp.750.000$/ } });
    await R.sorot(buku('Tunai'), { k: 113, w: 'Tunai', nama: 'Tunai / Kas Toko', tepi: 0 });
    await R.sorot(buku('BRI'), { k: 114, w: 'BRI', w2: 'Rp2.993.500.', nama: 'BRI', tepi: 0 });
    await R.sorot(total, { k: 114, w: 'Totalnya', nama: 'Total Saldo Tercatat', tepi: 0 });
    await R.sorot(R.btn('Mutasi'), { k: 115, w: 'Tarik', nama: 'Mutasi', tepi: 2 });
  },
  s14: async (R) => {
    await siap(R, { sembunyi: true, nonaktif: true, kejadian: 3 }, SB); await R.segmen('14');
    await R.sorot(buku('BRI'), { k: 116, w: 'cocokkan', nama: 'BRI', tepi: 0 });
    await R.klik(buku('BRI'), { k: 117, w: 'BRI,', nama: 'BRI', muat: 'Rekonsiliasi Saldo' });
    await R.gulir({ css: 'h3', t: 'Rekonsiliasi Saldo' }, 260, { k: 117, w: 'turun', ms: 700 });
    await R.sorot({ css: 'h3', t: 'Rekonsiliasi Saldo' }, { k: 117, w: 'Rekonsiliasi', nama: 'Rekonsiliasi Saldo', tepi: 5 });
    await R.sorot({ t: /^Cocokkan dengan saldo nyata/ }, { k: 118, w: 'm-Banking', w2: 4.4, nama: 'saldo tercatat', tepi: 4 });
    await R.sorot({ css: 'input[placeholder="2993500"]' }, { k: 118, w: 'Beda', nama: 'beda Rp5.000', tepi: 0 });
    const isi = { css: 'input[placeholder="2993500"]' };
    await R.sorot({ t: /^Cocokkan dengan saldo nyata/ }, { k: 119, w: 0.3, nama: 'selisih saldo', tepi: 4 });
    await R.klik(isi, { k: 120, w: 'Isi', nama: 'Saldo Aktual' }); await R.ketik('2998500', { k: 120, w: 'Aktual' });
    await R.klik(I('Catatan (opsional)'), { k: 121, w: 'catatan,', nama: 'Catatan' }); await R.ketik('bunga bank', { k: 121, w: 'bunga' });
    await R.tiruDialog('Cocokkan Saldo', 'Cocokkan saldo bank ke angka aktual ini? Selisihnya dicatat sebagai penyesuaian PERMANEN di buku besar.');
    await R.klik(R.btn('Cocokkan Saldo'), { k: 122, w: 'Cocokkan', nama: 'Cocokkan Saldo', muat: 'Oke' });
    await R.klik(R.btn('Oke'), { k: 122, w: 'pertanyaannya.', nama: 'Oke', muat: { t: /^Selisih Rp/ } });
    await R.sorot({ t: /^Selisih Rp.5.000/ }, { k: 123, w: 'Selisih', w2: 'dicatat,', nama: 'selisih dicatat', tepi: 0 });
    await R.jeda(5500); await R.gulir(saldoTercatat, 300, { k: 123, w: 'dan', ms: 600 });
    await R.sorot(saldoTercatat, { k: 123, w: 'sekarang', nama: 'Saldo Tercatat', tepi: 0 });
    await R.gulir({ t: /^Riwayat Saldo$/i }, 170, { k: 124, w: 0, ms: 800 });
    await R.sorot(baris('^Rekonsiliasi'), { k: 124, w: 'besar,', nama: 'selisih besar', tepi: 0 });
    await R.sorot([baris('^Rekonsiliasi'), baris('saldo awal')], { k: 124, w: 'Cek', nama: 'riwayat saldo', tepi: 0 });
  },
  s15: async (R) => {
    await siap(R, { sembunyi: true, nonaktif: true, kejadian: 4 }, SB); await R.segmen('15');
    await R.klik(buku('Tunai'), { k: 125, w: 'Tunai', nama: 'Tunai / Kas Toko', muat: 'Catat Biaya Tunai' });
    await R.sorot({ t: /^Untuk biaya yang dibayar dari laci/ }, { k: 126, w: 'bensin', nama: 'biaya dari laci', tepi: 4 });
    await R.klik(R.btn('Catat Biaya'), { k: 126, w: 'Catat', nama: 'Catat Biaya', muat: 'Simpan Biaya' });
    await R.sorot({ css: '.fixed input[type=date]' }, { k: 127, w: 'Tanggal,', nama: 'Tanggal', tepi: 0 });
    await R.klik({ css: '.fixed input[inputmode=numeric]' }, { k: 127, w: 'Nominal', nama: 'Nominal' }); await R.ketik('50000', { k: 127, w: 'Rp50.000.' });
    await pilih(R, { css: '.fixed select' }, tiruan.KATEGORI, { k: 128, w: 'Pilih', isi: 'cocok.', nama: 'Kategori' });
    await R.klik(I('Contoh: bensin'), { k: 128, w: 'catatan,', nama: 'Catatan' }); await R.ketik('bensin motor kurir', { k: 128, w: 'bensin', per: 0.05 });
    await bukaFoto(R, { t: 'Foto struk atau nota', naik: 'tombol' }, 'struk-bensin.png', { k: 129, w: 'struknya,', nama: 'Foto Nota' });
    await pilihFoto(R, 'struk-bensin.png', 'struk-bensin.png', { k: 129, w: 'juga.', nama: 'pilih foto struk' });
    await R.tiruDialog('Simpan Biaya', 'Catat biaya Rp 50.000 dari Tunai / Kas Toko? Biaya yang sudah dicatat tidak bisa diubah dari sini.');
    await R.klik(R.btn('Simpan Biaya'), { k: 130, w: 'Simpan', nama: 'Simpan Biaya', muat: 'Oke' });
    await R.klik(R.btn('Oke'), { k: 130, w: 'pertanyaannya.', nama: 'Oke', muat: { t: /^Biaya Rp.50.000 dicatat/ } });
    await R.sorot(saldoTercatat, { k: 131, w: 'Saldo', w2: 'Rp700.000,', nama: 'Saldo Tercatat', tepi: 0 });
    await R.sorot({ t: /^Biaya Rp.50.000 dicatat/ }, { k: 131, w: 'biayanya', nama: 'biaya dicatat', tepi: 0 });
  },
  s16: async (R) => {
    await siap(R, { sembunyi: true, nonaktif: true, kejadian: 5 }, SB); await bukaBuku(R, 'Tunai'); await R.segmen('16'); const lbr = (n) => ({ css: '.fixed .divide-y input', n });
    await R.sorot({ css: 'section', t: /^Hitung Kas Laci/ }, { k: 132, w: 'hitung', w2: 'laci.', nama: 'Hitung Kas Laci', tepi: 0 });
    await R.klik(R.btn('Hitung Kas Laci', -1), { k: 132, w: 'Hitung#2', nama: 'Hitung Kas Laci', muat: 'Simpan Hitungan' });
    await R.klik(lbr(0), { k: 133, w: 'Seratus', nama: 'Rp100.000' }); await R.ketik('5', { k: 133, w: 'lima.' });
    await R.klik(lbr(1), { k: 134, w: 'puluh', nama: 'Rp50.000' }); await R.ketik('3', { k: 134, w: 'tiga,' });
    await R.klik(lbr(2), { k: 134, w: 'puluh#2', nama: 'Rp20.000' }); await R.ketik('2', { k: 134, w: 'dua#2' });
    await R.sorot([{ css: '.fixed .divide-y > div', n: 3 }, { css: '.fixed .divide-y > div', n: 5 }], { k: 135, w: 'kosongkan', nama: 'pecahan kosong', tepi: 0 });
    await R.gulir(I('Contoh: kembalian'), 520, { k: 136, w: 0, ms: 450 });
    await R.sorot({ t: 'Uang lainnya', naik: 2 }, { k: 136, w: 'ditotal', nama: 'Uang lainnya', tepi: 0 });
    const kotak = (t) => ({ t, naik: 1, dalam: { css: '.fixed .bg-shell', t: /^Tercatat/ } });
    await R.sorot([kotak('Tercatat'), kotak('Dihitung')], { k: 137, w: 'Tercatat', nama: 'Tercatat dan Dihitung', tepi: 5 });
    await R.sorot(kotak('Tercatat'), { k: 138, w: 'Tercatat', nama: 'Tercatat', tepi: 4 });
    await R.sorot(kotak('Dihitung'), { k: 138, w: 'dihitung', nama: 'Dihitung', tepi: 4 });
    await R.sorot(kotak('Selisih'), { k: 138, w: 'Berarti', nama: 'Selisih', tepi: 5 });
    await R.klik(I('Contoh: kembalian'), { k: 139, w: 'wajib.', nama: 'Catatan' }); await R.ketik('kembalian kelebihan', { k: 139, w: 'kembalian', per: 0.055 });
    await R.tiruDialog('Simpan Hitungan', 'Simpan hitungan ini? Kurang Rp 10.000 langsung dibukukan ke buku Tunai / Kas Toko.');
    await R.klik(R.btn('Simpan Hitungan'), { k: 140, w: 'Simpan', nama: 'Simpan Hitungan', muat: 'Oke' });
    await R.klik(R.btn('Oke'), { k: 140, w: 'pertanyaannya.', nama: 'Oke', muat: { t: /^Hitungan disimpan/ } });
    await R.sorot(saldoTercatat, { k: 141, w: 'Saldo', nama: 'Saldo Tercatat', tepi: 0 });
    await R.gulir({ t: /^Riwayat Hitung Kas$/i }, 300, { k: 142, w: 0, ms: 700 });
    await R.sorot({ css: 'section > .space-y-2 > div', t: /^Dihitung Rp.690.000/ }, { k: 142, w: 'menyimpan', nama: 'Riwayat Hitung Kas', tepi: 0 });
  },
  s17: async (R) => {
    await siap(R, { sembunyi: true, nonaktif: true, kejadian: 6 }, SB); await bukaBuku(R, 'Tunai'); await R.segmen('17'); const ringkas = (t) => ({ t, naik: 1, css: 'p' });
    await R.klik({ css: 'button', t: '', dalam: { t: 'Tunai / Kas Toko', naik: 3 } }, { k: 144, w: 'Kembali', nama: 'kembali', muat: 'Riwayat Semua' });
    await R.klik(R.btn('Riwayat Semua'), { k: 144, w: 'Riwayat', nama: 'Riwayat Semua', muat: 'Saldo awal' });
    await R.sorot(R.btn('Hari Ini'), { k: 145, w: 'tampil', nama: 'Hari Ini', tepi: 3 });
    await R.klik(R.btn('7 Hari'), { k: 146, w: '7', nama: '7 Hari', muat: async () => R.jeda(500) });
    await R.gulir(R.btn('Kustom'), -1, { k: 146, w: 'atau', ms: 350 });
    await R.sorot(R.btn('Kustom'), { k: 146, w: 'Kustom.', w2: 0, nama: 'Kustom', tepi: 3 });
    const sel = (t) => ({ css: '.grid > div', t: new RegExp(`^${t} `) });
    await R.sorot([sel('Saldo awal'), sel('Saldo akhir')], { k: 147, w: 'Saldo', nama: 'ringkasan', tepi: 0 });
    await R.klik(R.btn('Masuk'), { k: 148, w: 'Masuk', nama: 'Masuk', muat: async () => R.jeda(500) });
    await R.klik(R.btn('Keluar'), { k: 148, w: 1.6, nama: 'Keluar', muat: async () => R.jeda(500) });
    await R.klik(R.btn('Semua', 1), { k: 149, w: 'Di', nama: 'Semua', muat: async () => R.jeda(500) });
    await pilih(R, { css: 'section select' }, 'invoice_payment', { k: 149, w: 'Jenis,', isi: 'Pembayaran', nama: 'Semua Jenis' });
    await R.sorot(R.btn('Unduh CSV'), { k: 150, w: 'Unduh', nama: 'Unduh CSV', tepi: 2 });
    await R.klik({ css: 'button', t: /^Saldo$/ }, { k: 151, w: 'satu', nama: 'Saldo', muat: buku('BCA') });
    await R.klik(buku('BCA'), { k: 151, w: 'rekeningnya,', nama: 'BCA', muat: { t: /^Riwayat Saldo$/i } });
    await R.gulir({ t: /^Riwayat Saldo$/i }, 170, { k: 151, w: 'lihat', ms: 600 });
  },
  s18: async (R) => {
    await siap(R, { sembunyi: true, nonaktif: true, kejadian: 6 }, SB); await bukaBuku(R, 'BCA'); await (await R.el({ t: /^Riwayat Saldo$/i })).evaluate((e) => scrollTo(0, scrollY + e.getBoundingClientRect().top - 170)); await R.segmen('18');
    const A = baris('#30712'), B = baris('#30709'), d = (k, t, naik) => ({ t, dalam: k, naik });
    await R.klik({ css: 'button', dalam: A }, { k: 152, w: 'baris', nama: 'Pembayaran Tagihan', muat: { t: /^Lihat bukti transfer/ } });
    await R.gulir({ css: 'a', t: /^#30712/ }, 300, { k: 152, w: 'untuk', ms: 500 });
    await R.sorot({ css: 'a', t: /^#30712/ }, { k: 153, w: 'nomor', nama: 'nomor tagihan', tepi: 5 });
    await R.klik(R.btn(/^Lihat bukti transfer/), { k: 154, w: 'Lihat', nama: 'Lihat bukti transfer', muat: { css: 'img[alt]', dalam: A } });
    await R.sorot({ css: 'img[alt]', dalam: A }, { k: 154, w: 'mengecek', nama: 'bukti transfer', tepi: 0 });
    await R.sorot(d(A, /^Kelebihan → saldo/, 1), { k: 155, w: 'kelebihannya', nama: 'kelebihan masuk saldo', tepi: 4 });
    await R.klik(R.btn('Sembunyikan bukti transfer'), { k: 156, w: 'Salah', nama: 'Sembunyikan bukti transfer', muat: { t: /^Lihat bukti transfer/ } });
    await R.klik(R.btn(/^Batalkan Konfirmasi/), { k: 156, w: 'Batalkan', nama: 'Batalkan Konfirmasi', muat: 'Ya, batalkan' });
    await R.sorot({ t: /^Batalkan konfirmasi setoran/ }, { k: 157, w: 'Saldo', w2: 'menunggu', nama: 'akibat pembatalan', tepi: 4 });
    await R.klik({ css: 'button', t: 'Batal', dalam: A }, { k: 157, w: 'konfirmasi.', nama: 'Batal', muat: async () => R.jeda(300) });
    await R.klik({ css: 'button', dalam: B }, { k: 158, w: 'sendiri', nama: 'Pembayaran Tagihan', muat: { t: /^Batalkan Pencatatan/ } });
    await R.gulir({ t: /^Batalkan Pencatatan/ }, 420, { k: 158, w: 'mencatat,', ms: 350 });
    await R.sorot({ t: /^Batalkan Pencatatan/ }, { k: 158, w: 'Batalkan', nama: 'Batalkan Pencatatan', tepi: 0 });
    await R.klik({ t: /^Batalkan Pencatatan/ }, { k: 159, w: 'Barang', nama: 'Batalkan Pencatatan', muat: 'Ya, batalkan' });
    await R.sorot({ t: /^Batalkan pencatatan setoran/ }, { k: 159, w: 'tidak', nama: 'tidak bisa dibatalkan', tepi: 4 });
  },
  s19: async (R) => {
    await siap(R, { sembunyi: true, nonaktif: true, kejadian: 6 }, SB); await R.segmen('19'); const h = (n) => R.btn(`${n} hari`);
    await R.klik(R.btn('Cek Konsistensi'), { k: 160, w: 'Cek', nama: 'Cek Konsistensi', muat: { t: /^Semua konsisten/ } });
    await R.sorot({ t: /^Mencari transaksi sumber/ }, { k: 161, w: 'mencari', nama: 'mencari transaksi', tepi: 4 });
    await R.sorot([h(7), h(90)], { k: 162, w: 'Pilih', nama: '7, 30, 90 hari', tepi: 3 });
    await R.sorot({ t: /^Semua konsisten/, naik: 1 }, { k: 163, w: 'Semua', nama: 'Semua konsisten', tepi: 0 });
    await R.klik(h(90), { k: 164, w: 'ada', nama: '90 hari', muat: { t: /mungkin belum/ } });
    await R.sorot([{ t: /mungkin belum/ }, { t: 'Biaya operasional', naik: 2 }], { k: 164, w: 'jumlah', nama: 'belum tercatat', tepi: 4 });
    await R.sorot({ t: /^Cocokkan dulu dengan mutasi/ }, { k: 165, w: 'Cocokkan', nama: 'cocokkan dengan mutasi', tepi: 4 });
  },
  s20: async (R) => {
    const AM = '/admin/settings/admin-management', izin = (t) => ({ css: 'button[role=switch]', t: new RegExp(`^${t}`) });
    R.D = await tiruanAdmin(R.page, { rani: true }); await R.buka(AM); await R.segmen('20');
    await R.sorot({ css: '.sticky button', t: 'Perizinan Admin' }, { k: 166, w: 'perlu', nama: 'Perizinan Admin', tepi: 3 });
    await R.klik({ css: '.sticky button', t: 'Perizinan Admin' }, { k: 167, w: 'Perizinan', nama: 'Perizinan Admin', muat: '16 dari 56 izin' });
    await R.klik({ css: 'section button', t: /Rani Amelia (\(Saya\) )?Admin/ }, { k: 167, w: 'Admin.', nama: 'Rani Amelia', muat: 'Kelola pesanan & Keep reseller' });
    const grup = { css: 'button[aria-expanded]', t: /^Keuangan & Laporan/ };
    await R.gulir(grup, 260, { k: 168, w: 0, ms: 600 }); await R.klik(grup, { k: 168, w: 1.2, nama: 'izin keuangan', muat: izin('Kelola Kas Tunai') });
    await R.gulir(izin('Kelola Kas Tunai'), 480, { k: 168, w: 1.8, ms: 500 });
    await R.klik(izin('Kelola Kas Tunai'), { k: 168, w: 'Hitung', nama: 'Kelola Kas Tunai & Hitung Laci' });
    await R.sorot(izin('Kelola Kas Tunai'), { k: 169, w: 'mengurus', nama: 'mengurus laci', tepi: 0 });
    await R.sorot([izin('Lihat Saldo Bank'), izin('Kelola Saldo Bank')], { k: 169, w: 'tanpa', nama: 'tanpa rekening bank', tepi: 0 });
    await R.sorot(izin('Lihat Kas Tunai'), { k: 170, w: 'izin', nama: 'izin lihat saja', tepi: 0 });
    await siap(R, { sembunyi: true, nonaktif: true, kejadian: 6 }, SB); await bukaBuku(R, 'Tunai'); await R.diam({ k: 171, w: 0.1, label: 'Tunai / Kas Toko' });
    await R.sorot({ css: 'section', t: /^Hitung Kas Laci/ }, { k: 171, w: 'hitung', nama: 'Hitung Kas Laci', tepi: 0 });
    await R.buka(SB); await R.diam({ k: 172, w: 0.1, label: 'Saldo Bank / Kas' });
    await R.sorot([buku('BCA'), buku('BRI')], { k: 172, w: 'cocokkan', nama: 'tiap rekening', tepi: 0 });
    await R.sorot(R.btn('Cek Konsistensi'), { k: 173, w: 'klik', nama: 'Cek Konsistensi', tepi: 2 });
    await R.sorot(total, { k: 174, w: 'tahu', nama: 'Total Saldo Tercatat', tepi: 0 });
  },
};
