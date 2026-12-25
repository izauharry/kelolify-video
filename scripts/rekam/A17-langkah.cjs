/**
 * Langkah rekam A17 (Pengaturan Ekspedisi), dijalankan reel.cjs. Semua tulisan dijawab A17-tiruan.cjs, jadi setelan ekspedisi dan gudang toko
 * contoh tidak berubah. Tiap langkah menyiapkan keadaannya sendiri, jadi boleh dijalankan terpisah atau bersamaan di beberapa peramban.
 * "Sinkron katalog Biteship" hanya disorot: berlaku untuk semua toko.
 */
const fs = require('fs'), path = require('path');
const tiruan = require('./A17-tiruan.cjs'), EK = '/admin/settings/expeditions';
const SAMAR = fs.readFileSync(path.join(__dirname, 'A01-samarkan.js'), 'utf8');
const siap = async (R, awal, u = EK, samar) => { if (samar) await R.page.context().addInitScript({ content: SAMAR }); R.D = await tiruan(R.page, awal); if (u) await R.buka(u); if (u === EK) await R.el({ css: 'h3', t: /^EKSPEDISI OTOMATIS/i }, 40000); };
const Y = 380, YB = 418, BERAT = { css: 'input[placeholder$="450"]', n: 0 };
const art = (n) => ({ css: 'article', n });
const di = (n, d) => ({ ...(typeof d === 'string' || d instanceof RegExp ? { t: d } : d), dalam: art(n) });
const ASAL = { css: '#shipping-origin' }, SAKLAR = { css: 'button[role=switch]', dalam: art(0) }, TOL = { css: '#shipping-weight-tolerance' };
const TUJUAN = { css: 'input[placeholder^="Kecamatan tujuan"], article input[id]:not(#shipping-origin):not(#shipping-weight-tolerance)', dalam: art(0), n: -1 };
const SIMPAN = { css: 'button', t: /^Simpan Setelan Ongkir/ }, TES = { css: 'button', t: 'Tes ongkir', dalam: art(0) };
const opsi = (t) => ({ css: '[role=option]', t });
const baris = (n) => ({ css: '.rounded-lg.bg-shell', t: new RegExp(`^${n}\\b`) });
const saklar = (n) => ({ css: 'button[role=switch]', dalam: baris(n) });
const label = (n) => ({ css: `button[role=switch] span`, t: /^(Tampil|Disembunyikan)$/, dalam: baris(n) });
const pilih = (n, i) => ({ css: 'select', n: i, dalam: baris(n) });
const MULTI = { css: 'button[role=switch]', dalam: art(1) };
const HITUNG = { t: /^\d+ otomatis · \d+ manual · \d+ aktif$/ }, OTO = { css: 'h3', t: /^EKSPEDISI OTOMATIS/i }, MAN = { css: 'h3', t: /^EKSPEDISI MANUAL/i };
const menu = (t) => ({ css: 'main a, a', t: new RegExp(`^${t}`) });
const cari = async (R, d, q, o) => { await R.klik(d, o.klik); await R.ketik(q, { ...o.ketik, per: o.per }); await R.el({ css: '[role=option]' }, 20000); await R.tenang(); await R.diam({ ...o.hasil, label: 'hasil cari', tempat: true }); };
/** Pindahkan gulir tanpa kamera (menyiapkan potret berikutnya). */
const taruh = async (R, d, y) => { await (await R.el(d)).evaluate((e, y) => { window.__siapGeser(e, y); window.__posisi(1); }, y); await R.tenang(); };
const kosongkan = async (R) => { await R.page.evaluate(() => { const e = document.activeElement; e.select?.(); }); };

module.exports = {
  s01: async (R) => {
    await siap(R, { asal: false, aktif: false }, '/admin', true); await R.segmen('01');
    await R.sorot({ t: 'Pusat Tindakan', naik: 'tombol' }, { k: 1, w: 'ongkir', nama: 'Pusat Tindakan', tepi: 0 });
    await R.gulir({ t: 'Butuh Tindakan' }, 260, { k: 2, w: 'atur', ms: 900 });
    await R.sorot(R.nav('Akun'), { k: 3, w: 'menu', nama: 'Akun', tepi: 0 });
    await R.klik(R.nav('Akun'), { k: 3, w: 'Akun,', nama: 'Akun', muat: 'Akun Saya' });
    await R.gulir(menu('Pengaturan Ekspedisi'), Y, { k: 3, w: 'geser', ms: 1100 });
    await R.sorot(menu('Pengaturan Ekspedisi'), { k: 4, w: 'Pengaturan', nama: 'Pengaturan Ekspedisi', tepi: 0 });
    await R.klik(menu('Pengaturan Ekspedisi'), { k: 4, w: 'izinnya', nama: 'Pengaturan Ekspedisi', muat: OTO });
    await R.sorot([di(0, /^Asal Pengiriman/), ASAL], { k: 5, w: 'lokasi', w2: 'toko,', nama: 'lokasi toko', tepi: 4 });
    await R.gulir(di(1, 'Multigudang'), 330, { k: 5, w: 'gudang,', ms: 600 });
    await R.gulir(di(3, 'Ekspedisi'), 330, { k: 5, w: 'daftar', ms: 700 });
    await R.sorot([di(3, 'Ekspedisi'), HITUNG], { k: 5, w: 'yang', nama: 'daftar ekspedisi', tepi: 4 });
    await R.gulir(0, 0, { k: 6, w: 0, ms: 900 });
    await R.sorot(di(0, /^Asal Pengiriman/), { k: 6, w: 'tiga', nama: 'Asal Pengiriman', tepi: 4 });
    await R.sorot(ASAL, { k: 7, w: 'Isi', w2: 'toko,', nama: 'lokasi toko', tepi: 2 });
    await R.sorot({ t: 'Cek ongkir otomatis', naik: 1 }, { k: 7, w: 'aktifkan', w2: 'ongkir,', nama: 'Cek ongkir otomatis', tepi: 0 });
    await R.gulir(OTO, 330, { k: 7, w: 'lalu', ms: 700 });
    await R.sorot(baris('JNE REG'), { k: 7, w: 3.8, nama: 'ekspedisi', tepi: 0 });
    await R.gulir(di(1, 'Multigudang'), 330, { k: 8, w: 'dan', ms: 700 });
    await R.sorot(di(1, { css: 'button', t: /^Tambah Gudang/ }), { k: 8, w: 1.9, nama: 'gudang cabang', tepi: 2 });
  },
  s02: async (R) => {
    await siap(R, { asal: false, aktif: false }); await R.segmen('02');
    await R.sorot(di(0, /^Asal Pengiriman/), { k: 9, w: 'Asal', nama: 'Asal Pengiriman', tepi: 4 });
    await R.sorot(ASAL, { k: 10, w: 'jadi', nama: 'Kecamatan lokasi toko', tepi: 2 });
    await cari(R, ASAL, 'Coblong', { klik: { k: 11, w: 0.1, nama: 'Kecamatan lokasi toko' }, ketik: { k: 11, w: 'nama' }, hasil: { k: 11, w: 'misalnya' } });
    await R.sorot([opsi(/Coblong/), { css: '[role=option]', n: 2 }], { k: 12, w: 'bisa', nama: 'nama kecamatan sama', tepi: 0 });
    await R.sorot(opsi(/Coblong/), { k: 12, w: 'cek', nama: 'kota dan provinsi', tepi: 0 });
    await R.klik(opsi(/Coblong/), { k: 13, w: 'Klik', nama: 'Coblong', muat: async () => R.jeda(500) });
    await R.sorot(ASAL, { k: 14, w: 'gudangnya', nama: 'lokasi terisi', tepi: 2 });
  },
  s03: async (R) => {
    await siap(R, { asal: false, aktif: false });
    await R.ketuk(ASAL); await R.page.keyboard.type('Coblong', { delay: 40 }); await R.el(opsi(/Coblong/), 20000); await R.ketuk(opsi(/Coblong/)); await R.segmen('03');
    await R.sorot({ t: 'Cek ongkir otomatis', naik: 1 }, { k: 15, w: 'saklar', w2: 'otomatis.', nama: 'Cek ongkir otomatis', tepi: 0 });
    await R.klik(SAKLAR, { k: 15, w: 'Aktifkan', nama: 'Cek ongkir otomatis' });
    await R.sorot(di(0, /^Tarif kurir ditampilkan/), { k: 16, w: 'langsung', nama: 'tarif tampil otomatis', tepi: 0 });
    await R.sorot({ t: 'Cek ongkir otomatis', naik: 1 }, { k: 17, w: 'melihat', nama: 'Cek ongkir otomatis', tepi: 0 });
    // Keterangan penolakan saklar: diperagakan dengan lokasi yang dikosongkan.
    await R.ketuk({ css: 'button[aria-label="Hapus kecamatan"]', dalam: art(0) });
    if ((await (await R.el(SAKLAR)).getAttribute('aria-checked')) === 'true') await R.ketuk(SAKLAR);
    await R.diam({ k: 18, w: 0.05, label: 'lokasi kosong', tempat: true });
    await R.klik(SAKLAR, { k: 18, w: 'aktif?', nama: 'Cek ongkir otomatis', muat: { t: /^Lengkapi dulu/ } });
    await R.sorot({ t: /^Lengkapi dulu/ }, { k: 18, w: 'Baca', nama: 'keterangan', tepi: 0 });
    await R.ketuk(ASAL); await R.page.keyboard.type('Coblong', { delay: 40 }); await R.el(opsi(/Coblong/), 20000); await R.ketuk(opsi(/Coblong/)); await R.ketuk(SAKLAR); await R.jeda(400);
    await R.diam({ k: 19, w: 0.05, label: 'lokasi terisi lagi', tempat: true });
    await R.sorot(ASAL, { k: 19, w: 'lokasi', w2: 'terisi,', nama: 'lokasi toko', tepi: 2 });
    await R.gulir(OTO, 330, { k: 19, w: 'dan', ms: 700 });
    await R.sorot(baris('JNE REG'), { k: 19, w: 'ekspedisi', nama: 'ekspedisi otomatis', tepi: 0 });
    await R.gulir(0, 0, { k: 20, w: 0, ms: 700 });
    await R.sorot({ t: 'Cek ongkir otomatis', naik: 1 }, { k: 20, w: 'dimatikan,', nama: 'Cek ongkir otomatis', tepi: 0 });
  },
  s04: async (R) => {
    await siap(R, { asal: false, aktif: false });
    await R.ketuk(ASAL); await R.page.keyboard.type('Coblong', { delay: 40 }); await R.el(opsi(/Coblong/), 20000); await R.ketuk(opsi(/Coblong/)); await R.ketuk(SAKLAR); await R.segmen('04');
    await R.gulir(TOL, Y, { k: 21, w: 0, ms: 500 });
    await R.sorot(di(0, 'Toleransi berat'), { k: 21, w: 'Toleransi', nama: 'Toleransi berat', tepi: 5 });
    await R.sorot(di(0, /^Tanpa toleransi/), { k: 22, w: 'membulatkan', nama: 'berat dibulatkan', tepi: 0 });
    await R.klik(TOL, { k: 23, w: 'toleransinya', nama: 'Toleransi berat', aksi: async (h) => { await h.tap(); await kosongkan(R); } });
    await R.ketik('250', { k: 23, w: '250' });
    await R.sorot(di(0, /^Toleransi 250 g/), { k: 24, w: 'Paket', nama: 'dihitung 1 kg', tepi: 0 });
    await R.sorot(di(0, /^Toleransi 250 g/), { k: 25, w: 'tetap', nama: 'selisih ditanggung toko', tepi: 0 });
    await R.klik(TOL, { k: 26, w: 'yakin?', nama: 'Toleransi berat', aksi: async (h) => { await h.tap(); await kosongkan(R); } });
    await R.ketik('0', { k: 26, w: '0,' });
    await R.sorot(di(0, /^Biarkan 0/), { k: 26, w: 'supaya', nama: 'biarkan 0', tepi: 2 });
    // Berat produk: layar form produk (dibuka saja, tidak disimpan), lalu kembali ke setelan yang sama.
    await R.buka('/admin/products'); const u = await (await R.el({ css: 'a[href*="/admin/products/"]', t: 'Edit' }, 30000)).getAttribute('href');
    await R.buka(u); await R.ketuk({ css: 'button', t: 'Berat' }); await R.jeda(600); await R.diam({ k: 27, w: 'butuh', label: 'berat produk' });
    await R.sorot(BERAT, { k: 28, w: 'beratnya', nama: 'Berat', tepi: 3 });
    await siap(R, { asal: false, aktif: false });
    await R.ketuk(ASAL); await R.page.keyboard.type('Coblong', { delay: 40 }); await R.el(opsi(/Coblong/), 20000); await R.ketuk(opsi(/Coblong/)); await R.ketuk(SAKLAR); await taruh(R, SIMPAN, 500); await R.diam({ k: 29, w: 0.05, label: 'kembali ke setelan' });
    await R.gulir(SIMPAN, Y, { k: 29, w: 0.6, ms: 500 });
    await R.klik(SIMPAN, { k: 29, w: 'Simpan', nama: 'Simpan Setelan Ongkir', muat: 'Setelan ongkir tersimpan.' });
    await R.sorot(di(0, /^Menyimpan lokasi toko/), { k: 30, w: 'menyimpan', nama: 'yang tersimpan', tepi: 3 });
  },
  s05: async (R) => {
    await siap(R, {}); await R.segmen('05');
    await R.gulir(TES, Y, { k: 31, w: 0, ms: 700 });
    await R.sorot(di(0, { css: 'h3, p, div', t: 'Tes ongkir', n: 0 }), { k: 31, w: 'Tes', nama: 'Tes ongkir', tepi: 6 });
    await R.gulir(SIMPAN, Y, { k: 32, w: 0, ms: 450 });
    await R.sorot(SIMPAN, { k: 32, w: 0.6, nama: 'Simpan Setelan Ongkir', tepi: 2 });
    await R.gulir(TUJUAN, 300, { k: 33, w: 0, ms: 450 });
    await cari(R, TUJUAN, 'Umbulharjo', { klik: { k: 33, w: 'kecamatan', nama: 'kecamatan tujuan' }, ketik: { k: 33, w: 'tujuan,' }, per: 0.06, hasil: { k: 33, w: 'misalnya' } });
    await R.klik(opsi(/Umbulharjo/), { k: 33, w: 'di', nama: 'Umbulharjo', muat: async () => R.jeda(500) });
    await R.klik(TES, { k: 34, w: 'Tes', nama: 'Tes ongkir', muat: { t: /tarif · berat ditagih/ } });
    await R.sorot({ t: /tarif · berat ditagih/ }, { k: 34, w: 'paketnya', nama: 'berat 1 kg', tepi: 4 });
    await R.gulir({ t: /tarif · berat ditagih/ }, 250, { k: 35, w: 0, ms: 500 });
    const hasil = (i) => ({ t: /^Rp [\d.]+$/, dalam: art(0), n: i, naik: 1 });
    await R.sorot(hasil(0), { k: 35, w: 'nama', nama: 'satu tarif', tepi: 0 });
    await R.sorot([hasil(0), hasil(3)], { k: 36, w: 'paling', nama: 'dari yang termurah', tepi: 0 });
    await R.sorot([hasil(0), hasil(5)], { k: 37, w: 'melayani', nama: 'kurir yang melayani', tepi: 0 });
    await R.gulir(TUJUAN, 300, { k: 38, w: 0, ms: 500 });
    await R.sorot(TUJUAN, { k: 38, w: 'kecamatan', w2: 'lain,', nama: 'kecamatan tujuan', tepi: 2 });
    await R.gulir(di(3, 'Ekspedisi'), 330, { k: 38, w: 'lalu', ms: 700 });
    await R.sorot(di(3, 'Ekspedisi'), { k: 38, w: 3.95, nama: 'daftar ekspedisi', tepi: 6 });
  },
  s06: async (R) => {
    await siap(R, {}); await taruh(R, di(3, 'Ekspedisi'), 330); await R.segmen('06');
    await R.sorot(di(3, 'Ekspedisi'), { k: 39, w: 'kartu', nama: 'kartu Ekspedisi', tepi: 6 });
    await R.sorot(HITUNG, { k: 40, w: 'jumlah', nama: 'jumlah ekspedisi', tepi: 5 });
    await R.gulir(OTO, 300, { k: 41, w: 0.3, ms: 600 });
    await R.sorot({ t: '45', dalam: OTO }, { k: 41, w: '45', nama: '45 layanan', tepi: 6 });
    await R.sorot(OTO, { k: 42, w: 'Ekspedisi', nama: 'Ekspedisi Otomatis', tepi: 4 });
    await R.sorot({ t: /^Ongkir diambil dari cek ongkir/ }, { k: 43, w: 'Biteship,', nama: 'cek ongkir Biteship', tepi: 4 });
    await R.gulir(HITUNG, 330, { k: 44, w: 0, ms: 600 });
    await R.sorot([di(3, 'Ekspedisi'), HITUNG], { k: 44, w: 0.8, nama: 'ekspedisi manual', tepi: 4 });
    await R.gulir(baris('JNE YES'), YB, { k: 45, w: 0, ms: 700 });
    await R.sorot(baris('JNE REG'), { k: 45, w: 'JNE', w2: 'REG', nama: 'JNE REG', tepi: 0 });
    await R.sorot(baris('JNE YES'), { k: 45, w: 'JNE#2', nama: 'JNE YES', tepi: 0 });
    await R.sorot(pilih('JNE YES', 0), { k: 46, w: 'Kurir', nama: 'Kurir', tepi: 2 });
    await R.sorot(pilih('JNE YES', 1), { k: 47, w: 'Layanan', nama: 'Layanan', tepi: 2 });
    await R.sorot([pilih('JNE YES', 0), pilih('JNE YES', 1)], { k: 48, w: 'isian', nama: 'Kurir dan Layanan', tepi: 2 });
  },
  s07: async (R) => {
    await siap(R, {}); await taruh(R, baris('JNE YES'), YB); await R.segmen('07'); const N = 'NINJA STANDARD';
    await R.gulir(baris(N), Y, { k: 49, w: 0.6, ms: 1300 });
    await R.sorot({ t: N }, { k: 50, w: 'toko', nama: 'Ninja', tepi: 6 });
    await R.klik(saklar(N), { k: 51, w: 'saklar', nama: 'saklar Ninja' });
    await R.sorot(label(N), { k: 51, w: 'tulisannya', nama: 'Disembunyikan', tepi: 5 });
    await R.sorot(baris(N), { k: 52, w: 'Ninja', nama: 'Ninja disembunyikan', tepi: 0 });
    await R.sorot(saklar(N), { k: 53, w: 'langsung', nama: 'langsung tersimpan', tepi: 5 });
    await R.klik(saklar(N), { k: 54, w: 'saklarnya', nama: 'saklar Ninja' });
    await R.sorot(label(N), { k: 54, w: 'tulisannya', nama: 'Tampil', tepi: 5 });
    await R.gulir(baris('JNE YES'), YB, { k: 55, w: 0, ms: 1200 });
    await R.sorot([baris('JNE REG'), baris('JNE YES')], { k: 55, w: 'layanannya', nama: 'layanan JNE', tepi: 0 });
    await R.klik(saklar('JNE YES'), { k: 56, w: 'Mematikan', nama: 'saklar JNE YES' });
    await R.sorot(label('JNE REG'), { k: 56, w: 'belum', nama: 'JNE lain masih tampil', tepi: 6 });
    await R.sorot(label('JNE YES'), { k: 57, w: 'JNE', nama: 'JNE YES disembunyikan', tepi: 5 });
    await R.sorot([baris('JNE REG'), baris('JNE YES')], { k: 57, w: 'semua', nama: 'semua baris JNE', tepi: 0 });
    await R.sorot(label('JNE YES'), { k: 58, w: 'disembunyikan', nama: 'JNE YES disembunyikan', tepi: 5 });
    await R.sorot({ css: 'button[aria-label="Hapus"]', dalam: baris('JNE YES') }, { k: 58, w: 'dihapus,', nama: 'Hapus', tepi: 2 });
    await R.klik(saklar('JNE YES'), { k: 58, w: 'dipakai', nama: 'saklar JNE YES' });
  },
  s08: async (R) => {
    await siap(R, {}); await taruh(R, baris('JNE YES'), YB); await R.segmen('08'); const N = 'JNE YES';
    await R.sorot({ t: N }, { k: 59, w: 'paling', nama: 'kurir yang sering dipakai', tepi: 6 });
    const tb = (a) => ({ css: `button[aria-label="${a}"]`, dalam: baris(N) });
    await R.klik(tb('Naikkan urutan'), { k: 60, w: 'panah', nama: 'panah naik' });
    await R.sorot(tb('Turunkan urutan'), { k: 60, w: 'turun', nama: 'panah turun', tepi: 3 });
    await R.sorot([baris(N), baris('JNE REG')], { k: 61, w: 'Urutan', nama: 'urutan ekspedisi', tepi: 0 });
    await R.klik(tb('Edit'), { k: 62, w: 'ikon', nama: 'Edit', muat: { css: 'button', t: 'Simpan' } });
    const nm = { css: 'input[placeholder^="TIKI REG"]' };
    await R.gulir(nm, 330, { k: 62, w: 2.3, ms: 300 });
    await R.klik({ css: 'button', t: 'Simpan' }, { k: 62, w: 'Simpan.', nama: 'Simpan', muat: OTO });
    await R.gulir(baris(N), Y, { k: 63, w: 0, ms: 600 });
    await R.sorot(tb(`Unggah logo ${N}`), { k: 63, w: 0.75, nama: 'logo kurir', tepi: 4 });
    await R.sorot(tb(`Unggah logo ${N}`), { k: 64, w: 'Klik', nama: 'ganti logo', tepi: 4 });
    await R.sorot(tb('Hapus'), { k: 65, w: 'tempat', nama: 'Hapus', tepi: 2 });
    const SK = { css: 'button', t: 'Sinkron katalog Biteship' };
    await R.gulir(SK, Y, { k: 66, w: 0, ms: 600 });
    await R.sorot(SK, { k: 66, w: 'Sinkron', nama: 'Sinkron katalog Biteship', tepi: 2 });
    await R.sorot({ t: /^Katalog kurir terakhir/ }, { k: 67, w: 'sesekali,', nama: 'terakhir dimuat', tepi: 4 });
  },
  s09: async (R) => {
    await siap(R, { tukar: true }); await taruh(R, { css: 'button', t: 'Sinkron katalog Biteship' }, Y); await R.segmen('09');
    const K = { t: /^Ekspedisi Khusus/i };
    await R.gulir(K, 330, { k: 68, w: 0, ms: 600 });
    await R.sorot(K, { k: 68, w: 'Ekspedisi', nama: 'Ekspedisi Khusus', tepi: 4 });
    await R.sorot({ t: 'Ambil di Tempat' }, { k: 69, w: 'Ambil', nama: 'Ambil di Tempat', tepi: 3 });
    await R.sorot({ t: 'Ongkir COD' }, { k: 70, w: 'Ongkir', nama: 'Ongkir COD', tepi: 3 });
    await R.sorot({ t: 'Ongkir COD' }, { k: 71, w: 'hanya', nama: 'hanya ongkirnya', tepi: 3 });
    await R.sorot({ t: /^Selalu muncul sebagai pilihan/ }, { k: 72, w: 'selalu', nama: 'selalu tersedia', tepi: 3 });
  },
  s10: async (R) => {
    await siap(R, { tukar: true }); await taruh(R, di(3, 'Ekspedisi'), 330); await R.segmen('10');
    await R.sorot(OTO, { k: 73, w: 'tidak', nama: 'daftar ekspedisi', tepi: 4 });
    await R.sorot(HITUNG, { k: 74, w: 'cari', nama: 'belum ada ekspedisi manual', tepi: 5 });
    const BUAT = { css: 'button', t: 'Buat Ekspedisi' }, NM = { css: 'input[placeholder^="TIKI REG"]' }, FORM = { css: 'button', t: 'Simpan' };
    await R.klik(BUAT, { k: 75, w: 'Buat', nama: 'Buat Ekspedisi', muat: 'Ekspedisi Baru' });
    await R.gulir(NM, 330, { k: 76, w: 0, ms: 450 });
    await R.klik(NM, { k: 76, w: 'Ekspedisi,', nama: 'Nama Ekspedisi' }); await R.ketik('Kargo Langganan', { k: 76, w: 'misalnya', per: 0.07 });
    await R.sorot({ css: '#expedition-courier' }, { k: 77, w: 'Kode', nama: 'Kode Kurir Biteship', tepi: 2 });
    await R.gulir(FORM, 420, { k: 78, w: 0, ms: 350 });
    await R.sorot({ t: /^Aktif \(muncul/, naik: 1 }, { k: 78, w: 'Aktif', w2: 'tercentang,', nama: 'Aktif', tepi: 4 });
    await R.klik(FORM, { k: 78, w: 'Simpan.', nama: 'Simpan', muat: { css: 'a', t: /^Atur wilayah/ } });
    const KG = { css: '.rounded-lg.bg-shell', t: /Kargo Langganan/ };
    await R.gulir({ t: 'Kargo Langganan' }, 340, { k: 79, w: 0, ms: 1200 });
    await R.sorot(MAN, { k: 79, w: 'Ekspedisi', w2: 'Manual,', nama: 'Ekspedisi Manual', tepi: 4 });
    await R.sorot({ css: 'button[role=switch]', dalam: { ...KG, n: -1 } }, { k: 79, w: 'sudah', nama: 'Tampil', tepi: 5 });
    await R.sorot({ t: /^Tanpa zona, ekspedisi ini/ }, { k: 80, w: 'ongkirnya', nama: 'ongkir lewat Set Ongkir', tepi: 3 });
    await R.klik({ css: 'a', t: /^Atur wilayah/ }, { k: 81, w: 'Atur', nama: 'Atur wilayah & tarif', muat: { css: 'button', t: 'Tambah Zona' } });
  },
  s11: async (R) => {
    await siap(R, { kargo: true }, TARIF); await R.el(TZ, 40000); await R.segmen('11');
    await R.sorot(di(0, { css: 'p', t: /^Belum ada zona/ }), { k: 82, w: 'Di', nama: 'belum ada zona', tepi: 0 });
    await R.sorot(di(0, /^Zona & tarif/), { k: 83, w: 'kargo', nama: 'Zona & tarif', tepi: 5 });
    await R.klik({ ...TZ, n: 0 }, { k: 84, w: 'Tambah', nama: 'Tambah Zona', muat: 'Zona Baru' });
    const P = { css: '#zone-province' }, K = { css: '#zone-city' };
    await R.sorot(P, { k: 84, w: 'Provinsi', nama: 'Provinsi', tepi: 2 });
    await (await R.el(P)).selectOption({ label: 'Jawa Barat' }); await R.el(K); await R.diam({ k: 84, w: 'Jawa', label: 'Jawa Barat dipilih', tempat: true });
    await R.sorot(K, { k: 85, w: 'biarkan', nama: 'Kabupaten/Kota', tepi: 2 });
    await R.sorot(K, { k: 86, w: 'Pilih', nama: 'pilih kota', tepi: 2 });
    const W = { css: '#zone-warm' }; await R.gulir(W, Y, { k: 87, w: 0, ms: 500 });
    await R.sorot(W, { k: 87, w: 'Cari', nama: 'Cari kecamatan', tepi: 3 });
    await R.sorot({ t: /^Zona ini akan berlaku untuk/ }, { k: 88, w: 'Zona', w2: 'untuk,', nama: 'Zona ini akan berlaku untuk', tepi: 4 });
    await R.klik({ ...TZ, n: -1 }, { k: 88, w: 'Tambah', nama: 'Tambah Zona', muat: TT });
    await R.gulir(TT, Y, { k: 89, w: 0, ms: 350 });
    await R.klik(TT, { k: 89, w: 'Tambah', nama: 'Tambah tangga', muat: isi('maksimum', 1) });
    await R.gulir(isi('maksimum', 1), 360, { k: 90, w: 0, ms: 300 });
    await R.sorot([isi('minimum', 1), harga(1)], { k: 90, w: 0.45, nama: 'satu tangga', tepi: 4 });
    await isikan(R, isi('maksimum', 1), '10000', { k: 91, w: 'sampai' }, { k: 91, w: '10.000' });
    await isikan(R, harga(1), '40000', { k: 91, w: 'kilo,' }, { k: 91, w: 'harganya' });
    await R.sorot(harga(1), { k: 92, w: 'satu', nama: 'harga satu paket', tepi: 4 });
    await R.klik(TT, { k: 93, w: 'Tambah', nama: 'Tambah tangga', muat: isi('maksimum', 2) });
    await R.sorot(isi('minimum', 2), { k: 93, w: 'otomatis', nama: 'berat awal', tepi: 4 });
    await isikan(R, isi('maksimum', 2), '20000', { k: 94, w: 'Isi' }, { k: 94, w: '20.000' });
    await isikan(R, harga(2), '70000', { k: 94, w: 'harganya' }, { k: 94, w: 'Rp70.000.' });
    await R.klik(ST, { k: 95, w: 'Simpan', nama: 'Simpan Tarif', muat: { css: 'button', t: 'Tersimpan' } });
    await R.sorot({ t: /^Tarif .* tersimpan\.$/ }, { k: 95, w: 'belum', nama: 'tarif tersimpan', tepi: 0 });
    // Contoh rentang yang terlewat: diperagakan, tidak disimpan.
    await (await R.el(isi('minimum', 2))).fill('12001'); await R.el({ css: 'li', t: /tidak punya tarif|celah|terlewat|10\.001/ }); await R.diam({ k: 96, w: 'rentang', label: 'rentang terlewat', tempat: true });
    await R.sorot({ css: 'article li' }, { k: 96, w: 'muncul', nama: 'peringatan rentang', tepi: 0 });
    await (await R.el(isi('minimum', 2))).fill('10001'); await R.el({ css: 'button', t: 'Tersimpan' }); await R.diam({ k: 96, w: -0.3, label: 'rentang benar', tempat: true });
  },
  s12: async (R) => {
    await siap(R, { kargo: true, zona: 1 }, TARIF); await R.el(TZ, 40000); await R.segmen('12'); const Z = (t) => ({ css: '.bg-shell.rounded-lg', t: new RegExp(`^${t}`) });
    await R.gulir({ ...TZ, n: 0 }, 250, { k: 97, w: 0.6, ms: 500 });
    await R.klik({ ...TZ, n: 0 }, { k: 98, w: 'Tambah', nama: 'Tambah Zona', muat: 'Zona Baru' });
    await R.sorot({ css: '#zone-province' }, { k: 98, w: 'pilih', nama: 'Semua wilayah', tepi: 2 });
    await R.klik({ ...TZ, n: -1 }, { k: 98, w: 'Indonesia).', nama: 'Tambah Zona', muat: { t: 'Semua wilayah', css: 'p' } });
    const s = (d) => ({ ...d, dalam: Z('Semua wilayah') });
    await R.gulir(s(TT), 420, { k: 99, w: 0, ms: 350 });
    await (await R.el(s(TT))).tap(); await R.el(s(isi('maksimum', 1))); await (await R.el(s(isi('maksimum', 1)))).fill('10000'); await (await R.el(s(harga(1)))).fill('90000');
    await taruh(R, s(isi('maksimum', 1)), 340); await R.diam({ k: 99, w: 'Rp90.000,', label: 'tangga pertama', tempat: true });
    await R.sorot([s(isi('minimum', 1)), s(harga(1))], { k: 99, w: 1.65, nama: 'sampai 10 kilo', tepi: 4 });
    await (await R.el(s(TT))).tap(); await R.el(s(isi('maksimum', 2))); await (await R.el(s(harga(2)))).fill('150000'); await R.diam({ k: 99, w: 'atas', label: 'tangga kedua', tempat: true });
    await R.sorot([s(isi('minimum', 2)), s(harga(2))], { k: 99, w: 'itu', nama: 'di atas 10 kilo', tepi: 4 });
    await R.sorot(s(isi('maksimum', 2)), { k: 100, w: 'batas', nama: 'tanpa batas', tepi: 4 });
    await R.klik(s(ST), { k: 101, w: 'Simpan', nama: 'Simpan Tarif', muat: s({ css: 'button', t: 'Tersimpan' }) });
    await R.gulir(Z('Jawa Barat'), 330, { k: 101, w: 'Sekarang', ms: 500 });
    await R.sorot(Z('Jawa Barat'), { k: 102, w: 'Bandung', nama: 'zona Jawa Barat', tepi: 0 });
    await R.sorot({ t: /^Yang paling spesifik menang/ }, { k: 103, w: 0.2, nama: 'paling khusus menang', tepi: 3 });
    await R.gulir(Z('Semua wilayah'), 380, { k: 104, w: 0, ms: 500 });
    await R.sorot(Z('Semua wilayah'), { k: 104, w: 'jangan', nama: 'zona Semua wilayah', tepi: 0 });
    await R.sorot({ t: 'Semua wilayah', dalam: Z('Semua wilayah') }, { k: 105, w: 'lain,', nama: 'tujuan lain', tepi: 5 });
  },
  s13: async (R) => {
    await siap(R, { kargo: true, zona: 2 }, TARIF); await R.el({ css: '#uji-kecamatan' }, 40000); await R.segmen('13');
    const KC = { css: '#uji-kecamatan' }, BR = { css: '#uji-berat' }, U = { css: 'article', t: /^Uji zona/ }, H = { css: '.rounded-lg.p-3.mt-3, .mt-3.rounded-lg', dalam: U, n: -1 };
    const lama = { css: 'button[aria-label="Hapus kecamatan"]', dalam: U };
    await R.gulir(KC, 300, { k: 106, w: 0, ms: 800 });
    await R.sorot({ t: 'Uji zona' }, { k: 106, w: 'Uji', nama: 'Uji zona', tepi: 6 });
    await cari(R, KC, 'Coblong', { klik: { k: 107, w: 0.2, nama: 'Kecamatan tujuan' }, ketik: { k: 107, w: 0.36 }, per: 0.05, hasil: { k: 107, w: 0.95 } });
    await R.klik(opsi(/Coblong/), { k: 107, w: 'Bandung.', nama: 'Coblong', muat: async () => R.jeda(400) });
    await isikan(R, BR, '12000', { k: 107, w: 'isi' }, { k: 107, w: '12.000' });
    await R.sorot(H, { k: 108, w: 'zona', nama: 'hasil Rp70.000', tepi: 0 });
    await R.ketuk(lama); await cari(R, KC, 'Umbulharjo', { klik: { k: 109, w: 0.2, nama: 'Kecamatan tujuan' }, ketik: { k: 109, w: 'tujuannya' }, per: 0.05, hasil: { k: 109, w: 'Umbulharjo,' } });
    await R.klik(opsi(/Umbulharjo/), { k: 109, w: 'Yogyakarta,', nama: 'Umbulharjo', muat: async () => R.jeda(400) });
    await isikan(R, BR, '5000', { k: 109, w: 'beratnya' }, { k: 109, w: '5.000' });
    await R.sorot(H, { k: 110, w: 'zona', nama: 'hasil Rp90.000', tepi: 0 });
    await R.ketuk(lama); await R.ketuk(KC); await R.page.keyboard.type('Coblong', { delay: 40 }); await R.el(opsi(/Coblong/), 20000); await R.ketuk(opsi(/Coblong/)); await taruh(R, KC, 300);
    await R.diam({ k: 111, w: 'Coblong', label: 'Coblong lagi', tempat: true });
    await isikan(R, BR, '25000', { k: 111, w: 'tapi' }, { k: 111, w: '25.000' });
    await R.sorot(H, { k: 112, w: 'peringatan,', nama: 'di luar tarif', tepi: 0 });
    await R.sorot(H, { k: 113, w: 'tidak', nama: 'tidak muncul di pilihan', tepi: 0 });
    const J = { css: '.bg-shell.rounded-lg', t: /^Jawa Barat/ }, j = (d) => ({ ...d, dalam: J });
    await R.gulir(j(TT), 400, { k: 114, w: 0, ms: 350 });
    await R.klik(j(TT), { k: 114, w: 'tangga,', nama: 'Tambah tangga', muat: j(isi('maksimum', 3)) });
    await R.sorot(j(isi('maksimum', 3)), { k: 114, w: 'kosongkan', w2: 'atasnya,', nama: 'tanpa batas', tepi: 4 });
    await isikan(R, j(harga(3)), '100000', { k: 114, w: 'isi' }, { k: 114, w: 'Rp100.000,' });
    await R.klik(j(ST), { k: 114, w: 'simpan.', nama: 'Simpan Tarif', muat: j({ css: 'button', t: 'Tersimpan' }) });
    // Uji zona kosong lagi sesudah tarif disimpan: isi ulang tujuan dan beratnya.
    const y = await R.page.evaluate(() => scrollY); await R.ketuk(KC); await R.page.keyboard.type('Coblong', { delay: 40 }); await R.el(opsi(/Coblong/), 20000); await R.ketuk(opsi(/Coblong/)); await (await R.el(BR)).fill('25000'); await R.el({ t: 'Rp 100.000', dalam: U }); await R.page.evaluate((y) => { document.activeElement.blur(); scrollTo(0, y); }, y);
    await R.gulir(KC, 300, { k: 115, w: 0, ms: 600 });
    await R.sorot(H, { k: 115, w: 'sekarang', nama: 'hasil Rp100.000', tepi: 0 });
  },
  s14: async (R) => {
    await siap(R, { kargo: true, zona: 3, tukar: true }, EK, true); await taruh(R, di(1, 'Multigudang'), 330); await R.segmen('14'); const TG = di(1, { css: 'button', t: /^Tambah Gudang/ });
    await R.sorot(di(1, { css: 'p', t: /^Gudang Utama/ }), { k: 116, w: 'satu', nama: 'Gudang Utama', tepi: 6 });
    await R.sorot(di(1, { t: 'Multigudang', n: 0 }), { k: 117, w: 'punya', nama: 'Multigudang', tepi: 6 });
    await R.gulir(TG, Y, { k: 117, w: 'Multigudang.', ms: 400 });
    await R.klik(TG, { k: 118, w: 'Tambah', nama: 'Tambah Gudang', muat: { css: '#warehouse-name' } });
    await R.klik({ css: '#warehouse-name' }, { k: 118, w: 'isi', nama: 'Nama gudang' }); await R.ketik('Gudang Surabaya', { k: 118, w: 'misalnya', per: 0.07 });
    await R.sorot({ t: /^Tampil ke pembeli/ }, { k: 119, w: 'dilihat', nama: 'Dikirim dari Gudang Surabaya', tepi: 4 });
    await cari(R, { css: '#warehouse-district' }, 'Wonokromo', { klik: { k: 120, w: 'Isi', nama: 'Kecamatan gudang' }, ketik: { k: 120, w: 0.4 }, per: 0.06, hasil: { k: 120, w: 'karena' } });
    await R.klik(opsi(/Wonokromo/), { k: 120, w: 'dihitung', nama: 'Wonokromo', muat: async () => R.jeda(400) });
    await R.sorot({ css: '#warehouse-address' }, { k: 121, w: 'Alamat', nama: 'Alamat lengkap', tepi: 2 });
    const IS = { t: 'Ikut Perhitungan Stok', naik: 1 }; await R.gulir(IS, Y, { k: 122, w: 0, ms: 350 });
    await R.sorot(IS, { k: 122, w: 'Ikut', nama: 'Ikut Perhitungan Stok', tepi: 0 });
    const S = { css: 'button[role=switch]', dalam: IS };
    await R.klik(S, { k: 123, w: 'Matikan,', nama: 'Ikut Perhitungan Stok' });
    await R.sorot(IS, { k: 124, w: 0, nama: 'Ikut Perhitungan Stok', tepi: 0 });
    await R.klik(S, { k: 124, w: 'Super', nama: 'Ikut Perhitungan Stok' });
    const PE = { t: 'Pilih ekspedisi', naik: 'tombol' };
    await R.gulir(PE, 330, { k: 125, w: 0, ms: 400 });
    await R.klik(PE, { k: 125, w: 'tersedia,', nama: 'Pilih ekspedisi' });
    // Kurir lain dilepas, supaya kartu gudangnya ringkas.
    const ST2 = '[role=dialog] label, .fixed label', cek = (n) => ({ css: ST2, t: n });
    await R.page.evaluate((s) => [...document.querySelectorAll(s)].filter((l) => l.querySelector('input[type=checkbox]:checked') && !/^(JNE REG|JNE YES)$/.test(l.textContent.trim())).forEach((l) => l.querySelector('input').click()), ST2); await R.jeda(300);
    await R.gulir(cek('JNE REG'), 400, { k: 125, w: 'pilih', ms: 400 });
    await R.sorot([cek('JNE YES'), cek('JNE REG')], { k: 125, w: 'bisa', nama: 'kurir gudang', tepi: 0 });
    const SG = { css: 'button', t: 'Simpan Gudang' }; await R.gulir(SG, 600, { k: 126, w: 0, ms: 400 });
    await R.klik(SG, { k: 126, w: 'Gudang,', nama: 'Simpan Gudang', muat: /tersimpan\.$/ });
    const DP = di(1, { css: 'a', t: 'Daftar Produk' }); await R.gulir(DP, Y, { k: 126, w: 'lalu', ms: 350 });
    await R.sorot(DP, { k: 126, w: 'Daftar', nama: 'Daftar Produk', tepi: 4 });
    await R.buka('/admin/products'); await R.el({ css: '[aria-label^="Pilih "]' }, 30000); await R.diam({ k: 127, w: 0.05, label: 'Daftar Produk' });
    const c = (n) => ({ css: '[aria-label^="Pilih "]', n });
    await R.klik(c(0), { k: 127, w: 'produknya,', nama: 'centang produk' });
    await R.klik({ css: 'button', t: 'Pindah Gudang' }, { k: 127, w: 'Pindah', nama: 'Pindah Gudang', muat: 'Pindahkan ke Gudang' });
    await (await R.el({ css: '#move-warehouse' })).selectOption({ label: 'Gudang Surabaya' }); await R.jeda(300); await R.diam({ k: 127, w: 'Produk', label: 'Gudang Surabaya dipilih', tempat: true });
    await R.sorot({ css: '#move-warehouse' }, { k: 127, w: 'lain', nama: 'Gudang tujuan', tepi: 2 });
    await siap(R, { kargo: true, zona: 3, tukar: true, gudang: 'isi', kurirGudang: R.D.kurirGudang }); await taruh(R, di(1, 'Gudang Surabaya'), 420); await R.diam({ k: 128, w: 0.05, label: 'kembali ke Multigudang' });
    await R.klik(MULTI, { k: 128, w: 'saklar', nama: 'saklar Multigudang', muat: /^Barang dari beberapa gudang/ });
    await R.sorot({ t: /^Barang dari beberapa gudang/ }, { k: 129, w: 'dua', nama: 'ongkir per gudang', tepi: 0 });
    await R.sorot({ t: 'Multigudang', dalam: { css: 'label', dalam: art(1) }, naik: 1 }, { k: 130, w: 'saklarnya', nama: 'saklar Multigudang', tepi: 0 });
  },
  s15: async (R) => {
    await siap(R, { kargo: true, zona: 3, tukar: true, gudang: 'isi', multi: true }); await R.segmen('15');
    await R.sorot(ASAL, { k: 132, w: 'Isi', w2: 'toko,', nama: 'lokasi toko', tepi: 2 });
    await R.sorot({ t: 'Cek ongkir otomatis', naik: 1 }, { k: 132, w: 'aktifkan', w2: 'ongkir,', nama: 'Cek ongkir otomatis', tepi: 0 });
    await R.gulir(OTO, 330, { k: 132, w: 'lalu', ms: 600 });
    await R.sorot(saklar('JNE REG'), { k: 132, w: 'kurir', nama: 'saklar kurir', tepi: 5 });
    await R.gulir(TES, Y, { k: 133, w: 0, ms: 700 });
    await R.sorot(TES, { k: 133, w: 'Tes', nama: 'Tes ongkir', tepi: 2 });
    await R.gulir({ t: 'Kargo Langganan' }, 340, { k: 134, w: 0, ms: 1200 });
    await R.sorot(MAN, { k: 134, w: 'ekspedisi', nama: 'Ekspedisi Manual', tepi: 4 });
    await R.sorot({ css: 'a', t: /^Atur wilayah/ }, { k: 134, w: 'isi', nama: 'Atur wilayah & tarif', tepi: 2 });
    await R.klik({ css: 'a', t: /^Atur wilayah/ }, { k: 135, w: 'Tarif', nama: 'Atur wilayah & tarif', muat: harga(1) });
    await R.sorot([harga(1), harga(2)], { k: 135, w: 'ubah', nama: 'ubah tarif', tepi: 4 });
    await R.buka('/admin/account'); await taruh(R, menu('Pengaturan Rekening'), Y); await R.diam({ k: 136, w: 0.05, label: 'menu Akun' });
    await R.sorot(menu('Pengaturan Rekening'), { k: 136, w: 'rekening', nama: 'Pengaturan Rekening', tepi: 0 });
  },
};
const TARIF = `/admin/settings/expeditions/${tiruan.KARGO}/tarif`;
const TZ = { css: 'button', t: 'Tambah Zona' }, TT = { css: 'button', t: 'Tambah tangga' }, ST = { css: 'button', t: /^Simpan Tarif/ };
const isi = (m, i) => ({ css: `input[aria-label="Berat ${m} baris ${i}"]` }), harga = (i) => ({ css: `input[aria-label="Harga baris ${i}"]` });
/** Klik satu isian, blok isinya, lalu ketik angka barunya. */
const isikan = async (R, d, teks, k, t) => { await R.klik(d, { ...k, nama: teks, aksi: async (h) => { await h.tap(); await kosongkan(R); } }); await R.ketik(teks, { ...t, per: 0.07 }); };
