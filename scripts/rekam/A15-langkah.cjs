/**
 * Langkah rekam A15 (Manajemen Admin), dijalankan reel.cjs. Semua data admin, mitra, dan log = tiruan (A15-tiruan.cjs); tidak ada yang tersimpan
 * di toko contoh. Langkah 05–10 dijalankan berurutan dalam satu panggilan (lembar izin tetap terbuka). Langkah 11 memakai halaman Pelanggan (tab Assignment kosong di toko contoh).
 */
const fs = require('fs'), path = require('path');
const tiruan = require('./A15-tiruan.cjs'), AM = '/admin/settings/admin-management';
// Nama uji di dashboard dan email akun asli disamarkan; nomor tiruan (0812000015xx) dibiarkan utuh.
const SAMAR = fs.readFileSync(path.join(__dirname, 'A01-samarkan.js'), 'utf8').split('\n').filter((b) => !b.includes('xx-xxxx')).join('\n');
const siap = async (R, awal, u = AM) => { if (u !== AM) await R.page.context().addInitScript({ content: SAMAR }); R.D = await tiruan(R.page, awal); if (u) await R.buka(u); };
const kartu = (n) => ({ css: 'article', t: new RegExp(`^${n}`) });
const di = (n, t, naik) => ({ t, dalam: kartu(n), naik });
const baris = (n) => ({ css: 'section button', t: new RegExp(`${n} (\\(Saya\\) )?(Admin|Super)`) });       // baris admin di tab Perizinan
const izin = (t) => ({ css: 'button[role=switch]', t: new RegExp(`^${t}`) });
const grup = (t) => ({ css: 'button[aria-expanded]', t: new RegExp(`^${t}`) });
const pilihRole = { css: '.fixed select' };
const tab = (t) => ({ css: '.sticky button', t });
const Y = 380; // pusat baris yang disorot, jauh dari bar langkah dan subtitle

/** Sorot satu baris izin sesudah digulir ke tengah. */
const bahas = async (R, t, k, w, w2, o = {}) => { await R.gulir(izin(t), o.y ?? Y, { k, w: o.g ?? 0, ms: o.ms ?? 450 }); await R.sorot(izin(t), { k, w, w2, nama: t.replace(/\\/g, ''), tepi: 0 }); };
const bukaGrup = async (R, t, k, w, y = 260) => { await R.gulir(grup(t), y, { k, w: 0, ms: 500 }); await R.klik(grup(t), { k, w, nama: t.replace(/\\/g, '') }); };

module.exports = {
  s01: async (R) => {
    await siap(R, {}, '/admin'); await R.segmen('01');
    await R.klik(R.nav('Akun'), { k: 6, w: 'Akun', muat: 'Akun Saya' });
    const menu = { css: 'main a, a', t: /^Manajemen Admin/ };
    await R.gulir(menu, Y, { k: 7, w: 'Geser', ms: 900 });
    await R.klik(menu, { k: 7, w: 'Manajemen', nama: 'Manajemen Admin', muat: 'Tambah Admin Baru' });
    await R.sorot([tab('Daftar Admin'), tab('Perizinan Admin')], { k: 8, w: 'empat', w2: 'tab.', nama: 'empat tab', tepi: 2 });
    await R.sorot(tab('Daftar Admin'), { k: 8, w: 'pertama,', nama: 'Daftar Admin', tepi: 2 });
    await R.sorot(tab('Assignment'), { k: 9, w: 'Assignment', nama: 'Assignment', tepi: 2 });
    await R.sorot(tab('Perizinan Admin'), { k: 10, w: 'Perizinan', nama: 'Perizinan Admin', tepi: 2 });
    await R.gulir(tab('Log Aktivitas'), -1, { k: 11, w: 0, ms: 350 });
    await R.sorot(tab('Log Aktivitas'), { k: 11, w: 'Log', nama: 'Log Aktivitas', tepi: 2 });
  },
  s02: async (R) => {
    await siap(R, {}); await R.segmen('02');
    await R.klik(tab('Perizinan Admin'), { k: 12, w: 'kenali', nama: 'Perizinan Admin', muat: '16 dari 56 izin' });
    const S = 'Sari Wijaya', A = 'Andi Pratama', N = 'Nia Kartika';
    await R.sorot([baris(A), baris(N), baris(S)], { k: 13, w: 'Role', nama: 'tiga role', tepi: 4 });
    await R.sorot(baris(S), { k: 14, w: 'Super', nama: 'Super Admin', tepi: 0 });
    await R.sorot({ t: 'Semua izin' }, { k: 15, w: 'Biasanya', nama: 'Semua izin' });
    await R.sorot(baris(A), { k: 16, w: 'Admin', nama: 'Admin Umum', tepi: 0 });
    await R.sorot(baris(N), { k: 17, w: 'Admin', nama: 'Admin Biaya', tepi: 0 });
    await R.sorot({ t: /^16 dari 56 izin$/ }, { k: 18, w: 'Admin', nama: '16 dari 56 izin' });
    await R.sorot({ t: /^21 dari 56 izin$/ }, { k: 19, w: 'Izinnya', nama: '21 dari 56 izin' });
    await R.sorot(baris(S), { k: 20, w: 'Super', nama: 'Super Admin', tepi: 0 });
  },
  s03: async (R) => {
    await siap(R, {}); await R.ketuk(tab('Perizinan Admin')); await R.segmen('03');
    const A = 'Andi Pratama';
    await R.klik(tab('Daftar Admin'), { k: 22, w: 'Daftar', nama: 'Daftar Admin', muat: 'Tambah Admin Baru' });
    await R.sorot(kartu(A), { k: 22, w: 'Satu', nama: 'kartu admin', tepi: 0 });
    await R.sorot([di(A, A), di(A, /andi@.*1501/)], { k: 23, w: 'nama,', w2: 'WhatsApp,', nama: 'nama dan kontak' });
    await R.sorot(di(A, 'Admin Umum'), { k: 23, w: 'role-nya', nama: 'role' });
    await R.gulir(kartu('Sari Wijaya'), 420, { k: 24, w: 0, ms: 600 });
    await R.sorot(di('Sari Wijaya', '(Saya)'), { k: 24, w: 'Saya', nama: '(Saya)', tepi: 5 });
    await R.gulir(kartu(A), 330, { k: 25, w: 0, ms: 500 });
    await R.sorot(di(A, 'Pelanggan di-handle', 1), { k: 25, w: 'Pelanggan', nama: 'Pelanggan di-handle', tepi: 0 });
    await R.sorot(di(A, 'Order aktif', 1), { k: 26, w: 'Order', nama: 'Order aktif', tepi: 0 });
    await R.sorot([di(A, 'Pelanggan di-handle', 1), di(A, 'Order aktif', 1)], { k: 27, w: 'dua', nama: 'dua angka', tepi: 2 });
    await R.klik(di(A, 'Lihat Pelanggan', 'tombol'), { k: 28, w: 'Lihat', nama: 'Lihat Pelanggan', muat: 'Bunga Hijab' });
    await R.sorot({ t: /^\d order aktif$/ }, { k: 29, w: 'jumlah', w2: 'aktifnya.', nama: 'order aktif' });
    await R.klik(R.btn('Tutup'), { k: 29, w: 'Tutup.', nama: 'Tutup' });
  },
  s04: async (R) => {
    await siap(R, {}); await R.segmen('04');
    const isi = (p) => ({ css: `input[placeholder^="${p}"]` });
    await R.klik(R.btn('Tambah Admin Baru'), { k: 31, w: 'Tambah', nama: 'Tambah Admin Baru', muat: 'Simpan Admin' });
    await R.klik(isi('Nama admin'), { k: 32, w: 'Isi', nama: 'Nama admin' }); await R.ketik('Rani Amelia', { k: 32, w: 'namanya.' });
    await R.klik(isi('Email / No'), { k: 33, w: 'isi', nama: 'Email / No. WhatsApp' }); await R.ketik('081200001503', { k: 33, w: 'email' });
    await R.sorot(isi('Email / No'), { k: 34, w: 'cek', nama: 'nomor WhatsApp', tepi: 0 });
    await R.klik(isi('Password'), { k: 35, w: 'isi', nama: 'Password' }); await R.ketik('rani2026', { k: 35, w: 'password.' });
    await R.sorot({ t: /^Kosongkan password jika/ }, { k: 36, w: 'nomornya', nama: 'password dikosongkan' });
    await R.sorot({ css: 'section select' }, { k: 38, w: 'Role', nama: 'Role Admin', tepi: 0 });
    await R.klik(R.btn('Simpan Admin'), { k: 39, w: 'Simpan', nama: 'Simpan Admin', muat: 'Rani Amelia' });
    await R.gulir(kartu('Rani Amelia'), 400, { k: 40, w: 0, ms: 600 });
    await R.sorot(kartu('Rani Amelia'), { k: 40, w: 'Rani', nama: 'kartu Rani', tepi: 0 });
    await R.sorot(di('Rani Amelia', '081200001503'), { k: 41, w: 'nomor', nama: 'nomor Rani', tepi: 5 });
  },
  s05: async (R) => {
    await siap(R, { rani: true }); await R.segmen('05');
    await R.klik(tab('Perizinan Admin'), { k: 44, w: 'Perizinan', nama: 'Perizinan Admin', muat: '16 dari 56 izin' });
    await R.klik(baris('Rani Amelia'), { k: 44, w: 'Rani.', nama: 'Rani Amelia', muat: 'Kelola pesanan & Keep reseller' });
    await R.sorot(pilihRole, { k: 45, w: 'Admin', nama: 'Role Admin', tepi: 0 });
    await R.gulir(grup('Saldo'), 330, { k: 46, w: 0, ms: 700 });
    await R.sorot([grup('Tagihan'), grup('Katalog')], { k: 46, w: 'dua', nama: 'kelompok izin', tepi: 0 });
    await R.sorot({ t: /^\d\/6$/, dalam: grup('Katalog') }, { k: 47, w: 'Angka', nama: 'jumlah izin', tepi: 5 });
    await R.gulir(grup('Tagihan'), 240, { k: 48, w: 0, ms: 450 });
    await R.klik(grup('Tagihan'), { k: 48, w: 'nama', nama: 'Tagihan & Pembayaran', muat: 'Kelola dana masuk' });
    await R.klik(izin('Kelola tagihan'), { k: 49, w: 'saklarnya', nama: 'Kelola tagihan' });
    const semua = (t) => ({ css: 'button', t, dalam: { css: '.fixed section', t: /^Tagihan/ } });
    await R.klik(semua('Centang semua'), { k: 50, w: 'Centang', nama: 'Centang semua' });
    await R.klik(semua('Kosongkan semua'), { k: 51, w: 'Kosongkan', nama: 'Kosongkan semua' });
    const cari = { css: 'input[placeholder^="Cari izin"]' };
    await R.gulir(cari, 300, { k: 52, w: 0, ms: 600 });
    await R.klik(cari, { k: 52, w: 'kotak', nama: 'Cari izin' }); await R.ketik('saldo', { k: 52, w: 'saldo.' });
    await R.gulir(izin('Tambah & kurangi saldo'), Y, { k: 53, w: 0, ms: 400 });
    await R.sorot({ t: 'Sensitif', dalam: izin('Tambah & kurangi saldo') }, { k: 53, w: 'Sensitif.', nama: 'Sensitif', tepi: 4 });
    await R.sorot(izin('Tambah & kurangi saldo'), { k: 54, w: 'mengubah', nama: 'izin sensitif', tepi: 0 });
  },
  s06: async (R) => {
    await R.segmen('06');
    await R.gulir({ css: 'button[aria-label="Bersihkan pencarian"]' }, 330, { k: 55, w: 0, ms: 300 });
    await R.klik({ css: 'button[aria-label="Bersihkan pencarian"]' }, { k: 55, w: 'bahas', nama: 'hapus pencarian' });
    await R.gulir(grup('Pesanan'), 200, { k: 55, w: 'mulai', ms: 400 });
    await R.sorot(grup('Pesanan'), { k: 55, w: 'Pesanan', nama: 'Pesanan & Pengiriman', tepi: 0 });
    await bahas(R, 'Kelola pesanan', 56, 'Kelola'); await bahas(R, 'Kelola pengiriman', 57, 'Kelola'); await bahas(R, 'Scan packing', 58, 'Scan', undefined);
    await bahas(R, 'Ubah harga & diskon pesanan', 60, 'Ubah');
    await R.gulir(grup('Tagihan'), 240, { k: 62, w: 0, ms: 600 }); await R.sorot(grup('Tagihan'), { k: 62, w: 'Tagihan', nama: 'Tagihan & Pembayaran', tepi: 0 });
    await bahas(R, 'Kelola tagihan', 63, 'Kelola'); await bahas(R, 'Konfirmasi pembayaran', 64, 'Konfirmasi'); await bahas(R, 'Kirim barang belum lunas', 66, 'Kirim');
  },
  s07: async (R) => {
    await R.segmen('07');
    await bukaGrup(R, 'Saldo', 68, 'Saldo'); await bahas(R, 'Verifikasi top-up', 69, 'Verifikasi'); await bahas(R, 'Tambah & kurangi saldo', 70, 'Tambah');
    await bukaGrup(R, 'Stok', 71, 'Stok,'); await R.sorot(izin('Lihat halaman stok'), { k: 71, w: 'Lihat', nama: 'Lihat halaman stok', tepi: 0 });
    await bahas(R, 'Edit stok', 73, 'Edit'); await bahas(R, 'Melihat nilai aset', 74, 'nilai');
    await bukaGrup(R, 'Katalog', 75, 'Katalog', 230); await bahas(R, 'Kelola produk', 76, 'Kelola');
    await R.gulir(izin('Kelola bundling'), 390, { k: 77, w: 0, ms: 450 });
    await R.sorot([izin('Kelola promo'), izin('Kelola hadiah')], { k: 77, w: 'Promo,', nama: 'promo sampai hadiah', tepi: 0 });
  },
  s08: async (R) => {
    await R.segmen('08');
    await bukaGrup(R, 'Pelanggan', 78, 'Pelanggan'); await bahas(R, 'Kelola pelanggan', 79, 'Kelola'); await bahas(R, 'Login sebagai', 80, 'Login');
    await R.sorot({ t: 'Sensitif', dalam: izin('Login sebagai') }, { k: 81, w: 'Sensitif,', nama: 'Sensitif', tepi: 4 });
    await bukaGrup(R, 'Kasir \\(POS', 82, 'Kasir'); await bahas(R, 'Akses kasir', 83, 'Akses'); await bahas(R, 'Batalkan transaksi', 84, 'Batalkan');
    await bukaGrup(R, 'Kasir Marketplace', 85, 'Kasir'); await R.sorot(izin('Catat pesanan marketplace'), { k: 85, w: 'mencatat', nama: 'Catat pesanan marketplace', tepi: 0 });
  },
  s09: async (R) => {
    await R.segmen('09');
    await bukaGrup(R, 'Keuangan', 86, 'Keuangan'); await bahas(R, 'Laporan penjualan', 87, 'laporan'); await bahas(R, 'Lihat komisi', 89, 'Lihat');
    await R.gulir(izin('Kelola Saldo Bank'), Y, { k: 90, w: 0, ms: 450 });
    await R.sorot([izin('Lihat Saldo Bank'), izin('Kelola Saldo Bank')], { k: 90, w: 'dua', nama: 'Saldo Bank', tepi: 0 });
    await R.klik(izin('Kelola Saldo Bank'), { k: 91, w: 'Kelola', nama: 'Kelola Saldo Bank' });
    await R.sorot(izin('Lihat Saldo Bank'), { k: 91, w: 'Lihat', nama: 'Lihat Saldo Bank', tepi: 0 });
    await R.klik(izin('Lihat Saldo Bank'), { k: 92, w: 'cukup', nama: 'Lihat Saldo Bank' }); // melepas Lihat ikut melepas Kelola; Kas Tunai tetap menyala
    await R.gulir(izin('Kelola Kas Tunai'), Y, { k: 92, w: 'izin', ms: 350 });
    await R.sorot([izin('Lihat Kas Tunai'), izin('Kelola Kas Tunai')], { k: 92, w: 'Kas', w2: 'Tunai.', nama: 'Kas Tunai', tepi: 0 });
    await bukaGrup(R, 'Pengaturan Toko', 93, 'Pengaturan'); await R.gulir(izin('Pengaturan ekspedisi'), 390, { k: 93, w: 'untuk', ms: 350 }); await R.sorot([izin('Pengaturan & tampilan'), izin('Template WhatsApp')], { k: 93, w: 'website,', nama: 'isi Pengaturan Toko', tepi: 0 });
    await bahas(R, 'Pengaturan rekening', 94, 'izin');
    await bukaGrup(R, 'Data', 95, 'Data'); await R.gulir(izin('Backup'), 370, { k: 95, w: 'berisi', ms: 350 }); await R.sorot([izin('Backup'), izin('Reset Data')], { k: 95, w: 'backup,', nama: 'Backup dan Reset', tepi: 0 });
    await bahas(R, 'Reset Data', 96, 'Reset');
    await bukaGrup(R, 'Manajemen Admin', 97, 'Manajemen', 330); await bahas(R, 'Manajemen admin', 98, 'izin');
    await R.gulir(grup('Khusus Super'), 280, { k: 100, w: 0, ms: 450 });
    await R.klik(grup('Khusus Super'), { k: 100, w: 'Khusus', nama: 'Khusus Super Admin', muat: 'Laporan keuangan lengkap' });
    await R.sorot({ t: 'Laporan keuangan lengkap', naik: 2 }, { k: 100, w: 'Laba', nama: 'Laba Rugi dan Neraca', tepi: 4 });
    await R.sorot({ t: /^Fitur yang tidak bisa/ }, { k: 101, w: 'tidak', nama: 'tidak bisa diberikan', tepi: 5 });
  },
  s10: async (R) => {
    await R.segmen('10');
    await R.gulir(izin('Scan packing'), Y, { k: 102, w: 'Ini', ms: 900 });
    await R.sorot([izin('Kelola pengiriman'), izin('Cetak dokumen')], { k: 103, w: 'scan', w2: 'dokumen,', nama: 'izin orang gudang', tepi: 0 });
    await R.gulir(izin('Lihat halaman stok'), Y, { k: 103, w: 'dan', ms: 400 });
    await R.sorot(izin('Lihat halaman stok'), { k: 103, w: 'lihat', nama: 'Lihat halaman stok', tepi: 0 });
    await R.gulir(izin('Kelola pesanan'), Y, { k: 104, w: 0, ms: 500 }); await R.sorot(izin('Kelola pesanan'), { k: 104, w: 'kelola', w2: 'pesanan,', nama: 'Kelola pesanan', tepi: 0 });
    await R.gulir(izin('Kelola tagihan'), Y, { k: 104, w: 'kelola#2', ms: 350 }); await R.klik(izin('Kelola tagihan'), { k: 104, w: 'tagihan,', nama: 'Kelola tagihan' });
    await R.gulir(izin('Kelola pelanggan'), Y, { k: 104, w: 'dan', ms: 350 }); await R.sorot(izin('Kelola pelanggan'), { k: 104, w: 'kelola#3', nama: 'Kelola pelanggan', tepi: 0 });
    await R.gulir(izin('Akses kasir'), Y, { k: 105, w: 0, ms: 400 }); await R.sorot(izin('Akses kasir'), { k: 105, w: 'akses', w2: 'kasir,', nama: 'Akses kasir', tepi: 0 });
    await R.gulir(izin('Lihat Kas Tunai'), Y, { k: 105, w: 'ditambah', ms: 400 }); await R.sorot([izin('Lihat Kas Tunai'), izin('Kelola Kas Tunai')], { k: 105, w: 'kas', nama: 'Kas Tunai', tepi: 0 });
    await R.gulir(pilihRole, 300, { k: 106, w: 0, ms: 900 }); await R.sorot(pilihRole, { k: 106, w: 'role', nama: 'Role Admin', tepi: 0 });
    await R.klik(R.btn('Simpan Perizinan'), { k: 108, w: 'Simpan', nama: 'Simpan Perizinan', muat: 'Tidak ada perubahan' });
    const D = R.D; D.izinSaya = D.izinRani; await R.buka('/admin/payment-accounts'); await R.el('Akses dibatasi'); await R.diam({ k: 110, w: 0.05, label: 'Akses dibatasi' });
    await R.sorot({ t: 'Akses dibatasi' }, { k: 110, w: 'Akses', nama: 'Akses dibatasi', tepi: 6 });
    await R.sorot({ t: /^“Pengaturan rekening/ }, { k: 111, w: 'nama', nama: 'nama izin', tepi: 5 });
    D.izinSaya = null; await R.buka(AM); await R.ketuk(tab('Perizinan Admin')); await R.ketuk(baris('Rani Amelia')); await R.diam({ k: 112, w: 0.05, label: 'izin Rani' });
    await R.sorot(pilihRole, { k: 112, w: 'mengganti', nama: 'Role Admin', tepi: 0 });
    await R.sorot({ t: /^Ganti role = izin/ }, { k: 113, w: 'Izin', nama: 'izin kembali ke bawaan', tepi: 4 });
    await R.sorot(pilihRole, { k: 114, w: 'role', w2: 'dulu,', nama: 'pilih role', tepi: 0 });
    await R.sorot(grup('Pesanan'), { k: 114, w: 'atur', nama: 'atur izinnya', tepi: 0 });
  },
  s11: async (R) => {
    await R.page.context().addInitScript({ content: SAMAR }); await siap(R, { rani: true }); await R.segmen('11'); const A = 'Andi Pratama';
    await R.sorot(kartu(A), { k: 115, w: 'admin', nama: 'kartu admin', tepi: 0 });
    await R.sorot(di(A, 'Pelanggan di-handle', 1), { k: 116, w: 'melayani', nama: 'Pelanggan di-handle', tepi: 0 });
    await R.sorot(di(A, 'Order aktif', 1), { k: 117, w: 'Pesanan', nama: 'Order aktif', tepi: 0 });
    await R.klik(R.nav('Akun'), { k: 118, w: 'Akun,', nama: 'Akun', muat: 'Akun Saya' });
    const menu = (t) => ({ css: 'main a, a', t: new RegExp(`^${t}`) }), pilih = { css: 'select[aria-label="Admin handler"]' }, massal = { css: '.fixed select' }, tetapkan = { css: 'button', t: /Tetapkan Admin Handler$/ };
    await R.gulir(menu('Pelanggan'), Y, { k: 118, w: 'lalu', ms: 500 });
    await R.klik(menu('Pelanggan'), { k: 118, w: 'Pelanggan.', nama: 'Pelanggan', muat: 'Tambah Pelanggan' });
    const cari = { css: 'input[placeholder^="Cari"]' };
    await R.klik(cari, { k: 119, w: 'Cari', nama: 'Cari pelanggan' }); await R.ketik('Lina', { k: 119, w: 'mitranya,' });
    await R.klik({ css: 'article a', t: /^Edit$/ }, { k: 119, w: 'Edit', nama: 'Edit', muat: 'Admin Handler' });
    await R.gulir(pilih, Y, { k: 120, w: 'Geser', ms: 900 });
    await R.sorot({ css: 'section', t: /^Admin Handler/ }, { k: 120, w: 'Admin', nama: 'Admin Handler', tepi: 0 });
    await R.sorot(pilih, { k: 121, w: 'Pilih', nama: 'pilih admin', tepi: 0 });
    await (await R.el(pilih)).selectOption(tiruan.RANI); await R.el('Admin handler diperbarui.'); await R.diam({ k: 121, w: 'Rani.', label: 'Rani dipilih', tempat: true });
    await R.sorot({ t: 'Admin handler diperbarui.' }, { k: 121, w: 'langsung', nama: 'langsung tersimpan' });
    await R.page.evaluate(() => sessionStorage.clear()); await R.ketuk(R.nav('Akun')); await R.el('Akun Saya'); await R.ketuk(menu('Pelanggan')); await R.el('Tia Rahma');  await R.diam({ k: 122, w: 'Kembali', label: 'halaman Pelanggan' });
    const pel = (n) => ({ css: 'button[aria-label="Pilih"]', dalam: { css: 'article', t: new RegExp(n) } });
    await R.gulir(pel('Bunga'), 300, { k: 122, w: 'halaman', ms: 600 });
    await R.klik(pel('Bunga'), { k: 123, w: 'Centang', nama: 'centang' }); await R.klik(pel('Dewi'), { k: 123, w: 'namanya,', nama: 'centang' });
    await R.klik(R.btn('Aksi Masal'), { k: 123, w: 'Aksi', nama: 'Aksi Masal', muat: tetapkan });
    await R.klik(tetapkan, { k: 123, w: 'Tetapkan', nama: 'Tetapkan Admin Handler', muat: 'Terapkan ke 2 akun' });
    await R.sorot(massal, { k: 124, w: 'Pilih', nama: 'pilih admin', tepi: 0 });
    await (await R.el(massal)).selectOption(tiruan.RANI); await R.diam({ k: 124, w: 'adminnya,', label: 'Rani dipilih', tempat: true });
    await R.tiruDialog('Terapkan ke 2 akun', 'Ganti admin handler 2 akun?');
    await R.klik(R.btn('Terapkan ke 2 akun'), { k: 124, w: 'klik', nama: 'Terapkan', muat: 'Ganti admin handler 2 akun?' });
    await R.klik(R.btn('Oke'), { k: 124, w: 'Terapkan.', nama: 'Oke', muat: { css: '[role=status]' } });
    await R.buka('/admin/account'); await R.diam({ k: 125, w: 0.05, label: 'menu Akun' }); await R.gulir(menu('Grup Pelanggan'), Y, { k: 125, w: 'otomatis', ms: 600 }); await R.sorot(menu('Grup Pelanggan'), { k: 125, w: 'Grup', nama: 'Grup Pelanggan', tepi: 0 });
  },
  s12: async (R) => {
    const izinBaru = [...tiruan.UMUM, 'tagihan.kelola', 'keuangan.kas-tunai-lihat', 'keuangan.kas-tunai']; // sama dengan yang disimpan di langkah 10
    await siap(R, { rani: true, izinRani: izinBaru }); await R.ketuk(tab('Perizinan Admin')); await R.segmen('12');
    await R.klik(tab('Daftar Admin'), { k: 127, w: 'Daftar', nama: 'Daftar Admin', muat: 'Tambah Admin Baru' });
    await R.gulir(kartu('Rani Amelia'), 400, { k: 127, w: 'lalu', ms: 450 });
    await R.klik(di('Rani Amelia', 'Edit Akun', 'tombol'), { k: 127, w: 'Edit', nama: 'Edit Akun', muat: 'Simpan Perubahan' });
    const I = (p) => ({ css: `input[placeholder^="${p}"]` });
    await R.sorot([I('Nama admin'), I('08')], { k: 128, w: 'Nama,', w2: 'WhatsApp,', nama: 'nama, email, WhatsApp', tepi: 4 });
    await R.sorot({ css: 'section select' }, { k: 128, w: 'role', nama: 'role', tepi: 0 });
    await R.sorot(I('08'), { k: 129, w: 'nomor', nama: 'WhatsApp', tepi: 0 });
    await R.gulir(I('Password'), Y, { k: 132, w: 'geser', ms: 600 });
    await R.klik(R.btn('Buat otomatis'), { k: 133, w: 'Buat', nama: 'Buat otomatis' });
    await R.klik(R.btn('Simpan Perubahan'), { k: 133, w: 'Simpan', nama: 'Simpan Perubahan', muat: 'Kirim via WhatsApp' });
    await R.gulir({ t: /^Password sementara/, naik: 1 }, 400, { k: 134, w: 0, ms: 350 });
    await R.sorot({ css: 'p.font-mono' }, { k: 134, w: 'Password', w2: 'muncul.', nama: 'password sementara', tepi: 6 });
    await R.sorot({ t: 'Kirim via WhatsApp', naik: 'tombol' }, { k: 134, w: 'Kirim', nama: 'Kirim via WhatsApp', tepi: 3 });
    await R.sorot({ t: /^Kirim sekarang\. Begitu/ }, { k: 135, w: 'setelah', nama: 'tidak bisa dilihat lagi', tepi: 4 });
    await R.sorot({ css: 'p', t: /perangkat/, n: -1 }, { k: 136, w: 'keluar', nama: 'keluar dari semua perangkat', tepi: 4 });
    R.D.wajibGanti = true; R.D.izinSaya = izinBaru; await R.buka('/admin/preorder'); await R.el('Buat Password Baru'); await R.diam({ k: 137, w: 0.05, label: 'Buat Password Baru' });
    await R.sorot({ css: '[role=dialog] form' }, { k: 137, w: 'membuat', nama: 'Buat Password Baru', tepi: 0 });
  },
  s13: async (R) => {
    await siap(R, { rani: true }); await R.segmen('13'); const A = 'Andi Pratama', N = di(A, 'Nonaktifkan', 'tombol'), H = di(A, 'Hapus', 'tombol');
    await R.sorot(kartu(A), { k: 138, w: 'karyawan', nama: 'kartu admin', tepi: 0 });
    await R.sorot(di(A, 'Pelanggan di-handle', 1), { k: 139, w: 'mitra', nama: 'Pelanggan di-handle', tepi: 0 });
    await R.sorot([N, H], { k: 140, w: 'dua', nama: 'dua tombol', tepi: 3 });
    await R.sorot(N, { k: 141, w: 'Nonaktifkan', nama: 'Nonaktifkan', tepi: 3 });
    await R.sorot(R.btn('Tambah Admin Baru'), { k: 142, w: 'tambahkan', nama: 'Tambah Admin Baru', tepi: 2 });
    await R.klik(H, { k: 144, w: 'Hapus,', nama: 'Hapus', muat: 'Hapus Admin Permanen' });
    const L = { css: 'ul', t: /Akun login/, n: -1 };
    await R.sorot({ t: /^Tindakan ini/ }, { k: 144, w: 'tidak', nama: 'tidak dapat dibatalkan', tepi: 4 });
    await R.sorot(L, { k: 145, w: 'akibatnya', nama: 'akibatnya', tepi: 4 });
    await R.sorot({ css: 'li', t: /^Data pesanan/ }, { k: 146, w: 'Data', nama: 'data tetap aman', tepi: 3 });
    await R.sorot({ t: /^Cuma ingin mencabut/ }, { k: 148, w: 'pakai', nama: 'pakai Nonaktifkan', tepi: 2 });
    await R.klik(R.btn('Batal'), { k: 149, w: 'ragu,', nama: 'Batal' });
    await R.sorot(N, { k: 149, w: 'Nonaktifkan', nama: 'Nonaktifkan', tepi: 3 });
  },
  s14: async (R) => {
    await siap(R, { rani: true }); await R.segmen('14');
    await R.gulir(tab('Log Aktivitas'), -1, { k: 150, w: 0, ms: 350 });
    await R.klik(tab('Log Aktivitas'), { k: 150, w: 'Log', nama: 'Log Aktivitas', muat: 'Unduh CSV' });
    const b = (t) => ({ css: 'ul > li', t });
    await R.sorot(b(/^Tandai lunas/), { k: 151, w: 'tercatat', nama: 'satu catatan', tepi: 0 });
    await R.sorot(b(/^Tandai lunas/), { k: 152, w: 'menandai', w2: 'lunas', nama: 'Tandai lunas', tepi: 0 });
    await R.sorot(b(/^Tambah saldo/), { k: 152, w: 'menambah', nama: 'Tambah saldo', tepi: 0 });
    await R.sorot({ t: 'Sensitif', n: 0 }, { k: 153, w: 'label', nama: 'Sensitif', tepi: 5 });
    await R.sorot([R.btn('7 hari'), R.btn('1 tahun')], { k: 154, w: 'rentangnya,', nama: 'rentang tanggal', tepi: 3 });
    await R.klik(R.btn('Filter admin & jenis aktivitas'), { k: 155, w: 'Filter', nama: 'Filter admin & jenis aktivitas', muat: { css: 'select' } });
    await R.sorot({ css: 'select' }, { k: 156, w: 'nama', w2: 'adminnya,', nama: 'nama admin', tepi: 2 });
    await R.sorot([{ css: 'button.rounded-full', t: 'Batalkan item pesanan' }, { css: 'button.rounded-full', t: 'Tandai sudah dihubungi' }], { k: 156, w: 'jenis', nama: 'jenis aktivitas', tepi: 3 });
    await R.klik(R.btn('Filter admin & jenis aktivitas'), { k: 157, w: 'Kalau', nama: 'Filter admin & jenis aktivitas' });
    await R.sorot(R.btn('Unduh CSV'), { k: 157, w: 'Unduh', nama: 'Unduh CSV', tepi: 3 });
    await R.sorot({ t: /^Log disimpan 365 hari/ }, { k: 158, w: 'Catatannya', nama: 'disimpan 365 hari', tepi: 4 });
    await R.klik(R.btn(/^Log disimpan 365 hari/), { k: 160, w: 'Lihat', nama: 'Lihat aktivitas apa saja yang tercatat', muat: async () => R.jeda(400) });
  },
  s15: async (R) => {
    await siap(R, { rani: true }); await R.segmen('15');
    const S = 'Sari Wijaya';
    await R.sorot([kartu('Andi Pratama'), kartu('Nia Kartika')], { k: 162, w: 'Satu', w2: 'akun,', nama: 'satu orang satu akun', tepi: 0 });
    await R.gulir(kartu(S), 400, { k: 163, w: 0, ms: 600 }); await R.sorot(kartu(S), { k: 163, w: 'Super', nama: 'Super Admin', tepi: 0 });
    await R.gulir(0, 0, { k: 165, w: 0, ms: 400 }); await R.gulir(tab('Log Aktivitas'), -1, { k: 165, w: 0.45, ms: 300 }); await R.klik(tab('Log Aktivitas'), { k: 165, w: 'Log', nama: 'Log Aktivitas', muat: 'Unduh CSV' });
    await R.gulir(tab('Daftar Admin'), -1, { k: 166, w: 0, ms: 350 }); await R.klik(tab('Daftar Admin'), { k: 166, w: 'berhenti,', nama: 'Daftar Admin', muat: 'Tambah Admin Baru' });
    await R.sorot(di('Andi Pratama', 'Nonaktifkan', 'tombol'), { k: 166, w: 'Nonaktifkan', nama: 'Nonaktifkan', tepi: 3 });
    await R.sorot(R.btn('Tambah Admin Baru'), { k: 167, w: 'buat', nama: 'Tambah Admin Baru', tepi: 2 });
  },
};
