/**
 * Langkah rekam A23 (Biaya Operasional + Laporan), dijalankan reel.cjs. Semua angka = tiruan (A23-tiruan.cjs); tidak ada yang tersimpan di toko
 * contoh, jadi tiap langkah boleh direkam ulang sendiri-sendiri. k = nomor kalimat, w = kata.
 */
const fs = require('fs'), path = require('path');
const tiruan = require('./A23-tiruan.cjs'), tiruanAdmin = require('./A15-tiruan.cjs');
const BO = '/admin/biaya', LAP = '/admin/laporan', LR = `${LAP}/laba-rugi`;
const ARUNA = { id: '62a0917a-4677-4744-b264-17206d66d369', name: 'Gamis Aruna' }; // produk toko contoh yang modalnya memang kosong
// Nama uji dan email akun asli disamarkan; nomor di episode ini tiruan, jadi dibiarkan utuh.
const SAMAR = fs.readFileSync(path.join(__dirname, 'A01-samarkan.js'), 'utf8').split('\n').filter((b) => !b.includes('xx-xxxx') && !b.includes('12345${')).join('\n');
/** `awal.baru` = laporan yang tampil di "Terakhir dibuka". */
const siap = async (R, awal, u) => { await R.page.context().addInitScript({ content: SAMAR }); R.D = await tiruan(R.page, awal); if (u) { await R.page.evaluate((r) => { sessionStorage.clear(); localStorage.setItem('galea-admin-recent-reports', JSON.stringify(r)); }, awal.baru ?? []).catch(() => {}); await R.buka(u); } };
const Y = 380;
const I = (p, n = 0) => ({ css: `input[placeholder^="${p}"], textarea[placeholder^="${p}"]`, n });
const menu = (t) => ({ css: 'a', t: new RegExp(`^${t}`) });
const chip = (t, n = 0) => ({ css: 'button', t: new RegExp(`^${t}$`), n });
const ikon = (nama, n = 0) => ({ css: `button[aria-label="${nama}"], a[aria-label="${nama}"]`, n });
const kembali = { css: 'a', t: 'Biaya Operasional' };
const P = (r, n = 0) => ({ t: r, n });
const kartu = (r) => ({ css: 'div.rounded-xl, div.rounded-2xl, div.rounded-lg', t: r });
const pilih = async (R, d, v, o) => { await R.sorot(d, { ...o, tepi: 0 }); await (await R.el(d)).selectOption(v); await R.diam({ k: o.k, w: o.isi, label: o.nama, tempat: true }); };
const taruh = async (R, d, y) => { await (await R.el(d)).evaluate((e, y) => scrollTo(0, scrollY + e.getBoundingClientRect().top - y), y); };
const total = { css: 'p', t: /^Rp.\d\.\d{3}\.\d{3}$/ };
const hub = async (R, k, w = 0.05) => { await R.buka(BO); await R.diam({ k, w, label: 'Biaya Operasional' }); };
/** Kartu ringkasan laporan (judul kapital kecil di atas angkanya). */
const ringkas = (t) => ({ t: new RegExp(`^${t}$`, 'i'), naik: 'kartu', lebar: 120 });
const baris = (t) => ({ css: 'tr', t: new RegExp(`^${t}`) });

module.exports = {
  s01: async (R) => {
    await siap(R, { kejadian: 12 }, LR); await taruh(R, ringkas('Penjualan Bersih'), 170); await R.segmen('01');
    await R.sorot(ringkas('Penjualan Bersih'), { k: 1, w: 'ramai,', nama: 'orderan ramai', tepi: 0 });
    await R.sorot(ringkas('Laba Bersih'), { k: 1, w: 'untungnya', nama: 'untungnya berapa', tepi: 0 });
    await R.sorot(ringkas('Biaya Operasional'), { k: 2, w: 'biayanya', nama: 'biaya', tepi: 0 });
    await R.gulir(baris('Listrik'), Y, { k: 3, w: 0, ms: 700 });
    await R.sorot([baris('Gaji Karyawan'), baris('Perlengkapan Packing')], { k: 3, w: 'gaji,', w2: 'lakban.', nama: 'biaya kecil', tepi: 0 });
    await R.sorot(baris('Total Beban'), { k: 3, w: 'dijumlah', nama: 'kalau dijumlah', tepi: 0 });
    await hub(R, 4); await R.sorot(total, { k: 4, w: 'catat', nama: 'catat biaya', tepi: 6 });
    await R.sorot(menu('Daftar Biaya'), { k: 4, w: 'Biaya', nama: 'Biaya Operasional', tepi: 0 });
    await R.buka(LR); await taruh(R, ringkas('Penjualan Bersih'), 170); await R.diam({ k: 5, w: 0.05, label: 'Laporan Laba Rugi' });
    await R.sorot([ringkas('Penjualan Bersih'), ringkas('Modal Barang Terjual')], { k: 5, w: 'baca', nama: 'Laporan Laba Rugi', tepi: 0 });
    await R.sorot([ringkas('Laba Kotor'), ringkas('Biaya Operasional')], { k: 6, w: 'satu', nama: 'satu toko', tepi: 0 });
    await R.sorot(ringkas('Laba Bersih'), { k: 6, w: 'sisa', nama: 'sisa laba', tepi: 0 });
  },
  s02: async (R) => {
    await siap(R, {}, LR); await taruh(R, ringkas('Penjualan Bersih'), 170); await R.segmen('02');
    await R.klik(R.nav('Akun'), { k: 7, w: 'Akun', nama: 'Akun', muat: 'Akun Saya' });
    await R.gulir(menu('Biaya Operasional'), Y, { k: 7, w: 'lalu', ms: 700 });
    await R.klik(menu('Biaya Operasional'), { k: 7, w: 'Operasional.', nama: 'Biaya Operasional', muat: menu('Daftar Biaya') });
    await R.sorot({ t: /^Biaya Desember 2026$/i, naik: 1 }, { k: 8, w: 'total', nama: 'total biaya bulan ini', tepi: 5 });
    await R.sorot(total, { k: 8, w: 'Rp4.030.000.', nama: 'Rp4.030.000', tepi: 6 });
    await R.sorot({ css: 'p', t: /dari November 2026$/ }, { k: 9, w: 'naik', nama: 'naik atau turun', tepi: 5 });
    await R.sorot({ css: '[role=img], .grid, div.flex.items-end', t: /^07 08 09 10 11 12$/ }, { k: 10, w: 'Grafik', nama: 'enam bulan terakhir', tepi: 6 });
    await R.sorot(menu('Daftar Biaya'), { k: 11, w: 'menu,', nama: 'Daftar Biaya', tepi: 0 });
    await R.gulir(menu('Kategori Biaya'), 470, { k: 11, w: 'sampai', ms: 650 });
    await R.sorot(menu('Kategori Biaya'), { k: 11, w: 'Kategori', nama: 'Kategori Biaya', tepi: 0 });
    await R.gulir(0, 0, { k: 12, w: 'satu', ms: 700 });
    await R.sorot({ css: 'a', t: 'Catat Biaya' }, { k: 12, w: 'catat', nama: 'Catat Biaya', tepi: 4 });
  },
  s03: async (R) => {
    await siap(R, {}, BO); await R.segmen('03');
    await R.sorot(total, { k: 13, w: 'bayar', nama: 'biaya bulan ini', tepi: 6 });
    await R.klik({ css: 'a', t: 'Catat Biaya' }, { k: 14, w: 'Catat', nama: 'Catat Biaya', muat: 'Simpan Biaya' });
    await R.sorot({ css: 'input[type=date]' }, { k: 15, w: 'Tanggal', nama: 'Tanggal', tepi: 0 });
    await R.klik(chip('Listrik'), { k: 16, w: 'Listrik.', nama: 'Listrik' });
    await R.klik(I('0'), { k: 17, w: 'Nominal', nama: 'Nominal' }); await R.ketik('450000', { k: 17, w: 'Rp450.000.' });
    await R.gulir({ css: 'select' }, Y, { k: 18, w: 0, ms: 600 });
    await R.sorot([P('Sumber Dana (bayar dari)'), { css: 'select' }], { k: 18, w: 'Sumber', nama: 'Sumber Dana (bayar dari)', tepi: 5 });
    await pilih(R, { css: 'select' }, { label: 'BCA' }, { k: 19, w: 'Pilih', isi: 'BCA', nama: 'BCA' });
    await R.sorot(P(/^Wajib dipilih/), { k: 20, w: 'wajib,', nama: 'wajib dipilih', tepi: 5 });
    await R.sorot(P(/^Wajib dipilih/), { k: 21, w: 'dicatat', nama: 'tercatat otomatis', tepi: 5 });
    await R.gulir(I('Mis: gaji'), Y, { k: 22, w: 0, ms: 400 });
    await R.klik(I('Mis: gaji'), { k: 22, w: 'Catatan,', nama: 'Catatan' }); await R.ketik('listrik Desember', { k: 22, w: 'listrik', per: 0.06 });
    await R.sorot(R.btn('Pilih foto struk/nota'), { k: 23, w: 'lampirkan', nama: 'Pilih foto struk/nota', tepi: 3 });
    await R.klik(R.btn('Simpan Biaya'), { k: 24, w: 'Simpan', nama: 'Simpan Biaya', muat: { t: /^Total biaya/i } });
    await R.sorot(total, { k: 24, w: 'Rp4.480.000.', nama: 'Rp4.480.000', tepi: 6 });
  },
  s04: async (R) => {
    await siap(R, { kejadian: 1, matikan: 'Air' }, `${BO}/pengeluaran`); await R.segmen('04'); const J = (n) => ({ css: `select[aria-label="Jenis kategori ${n}"]` }), rk = (n) => ({ ...J(n), naik: 2 });
    await R.sorot({ t: 'Gaji Karyawan', naik: 3 }, { k: 25, w: 'Kategori', nama: 'kategori', tepi: 5 });
    await R.klik(kembali, { k: 26, w: 'Biaya', nama: 'Biaya Operasional', muat: menu('Daftar Biaya') });
    await R.gulir(menu('Kategori Biaya'), 430, { k: 26, w: 'lalu', ms: 600 });
    await R.klik(menu('Kategori Biaya'), { k: 26, w: 'Kategori', nama: 'Kategori Biaya', muat: 'Daftar Kategori' });
    await R.sorot([rk('Gaji Karyawan'), rk('Internet')], { k: 27, w: 'Gaji', nama: 'kategori bawaan', tepi: 0 });
    await R.klik(I('Nama kategori baru'), { k: 28, w: 'Tulis', nama: 'Nama kategori baru' }); await R.ketik('Foto Produk', { k: 28, w: 'namanya,', per: 0.05 });
    await R.klik(R.btn('Tambah'), { k: 28, w: 'Tambah.', nama: 'Tambah', muat: J('Foto Produk') });
    await R.sorot(J('Air'), { k: 29, w: 'pilihan', nama: 'pilihan jenis', tepi: 4 });
    await R.sorot([J('Air'), J('ATK')], { k: 29, w: 'Biasa.', nama: 'Biasa', tepi: 4 });
    await R.sorot(J('Beban Ongkir Penjualan'), { k: 30, w: 'Ongkir', nama: 'Ongkir Jual', tepi: 4 });
    await R.gulir(rk('Ongkir Produksi / Supplier'), 430, { k: 31, w: 0, ms: 600 });
    await R.sorot(J('Ongkir Produksi / Supplier'), { k: 31, w: 'Masuk', nama: 'Ongkir Masuk', tepi: 4 });
    await R.gulir(rk('Foto Produk'), Y, { k: 32, w: 0, ms: 450 });
    await pilih(R, J('Foto Produk'), { label: 'Biaya Produksi' }, { k: 32, w: 'Produksi', isi: 'foto', nama: 'Biaya Produksi' });
    await R.gulir(0, 0, { k: 33, w: 0, ms: 600 });
    await R.sorot({ css: 'p', t: /^Jenis menentukan letak/ }, { k: 33, w: 'dihitung', nama: 'modal barang', tepi: 5 });
    await R.klik({ css: 'button', t: 'Aktif', n: 0 }, { k: 34, w: 'Aktif', nama: 'Aktif', muat: R.btn('Nonaktif') });
    await R.sorot(rk('Air'), { k: 35, w: 'lama', nama: 'Nonaktif', tepi: 0 });
  },
  s05: async (R) => {
    const isi = { kejadian: 1, kategoriBaru: true, jenisBaru: true, matikan: 'Air', nonaktif: 'Air' };
    await siap(R, isi, `${BO}/kategori`); await R.segmen('05'); const K = 'Listrik', b = (t) => ({ t, naik: 1, css: 'span' });
    await hub(R, 36); await R.klik(menu('Daftar Biaya'), { k: 36, w: 'Daftar', nama: 'Daftar Biaya', muat: { t: /^Total biaya/i } });
    await R.sorot(chip('Bulan Ini'), { k: 37, w: 'Bulan', nama: 'Bulan Ini', tepi: 3 });
    await R.sorot(chip('Bulan Lalu'), { k: 37, w: 'Lalu,', nama: 'Bulan Lalu', tepi: 3 });
    await R.sorot(chip('Kustom'), { k: 37, w: 'Kustom.', nama: 'Kustom', tepi: 3 });
    await R.sorot([{ css: 'span', t: 'Gaji Karyawan', naik: 2 }, { css: 'span', t: 'Perlengkapan Packing', naik: 2 }], { k: 38, w: 'biaya', nama: 'per kategori', tepi: 4 });
    await R.sorot({ css: 'span', t: 'Gaji Karyawan', naik: 2 }, { k: 39, w: 'Gaji', nama: 'Gaji Karyawan', tepi: 4 });
    await R.gulir(I('Cari kategori'), 200, { k: 40, w: 0, ms: 600 });
    await R.klik(I('Cari kategori'), { k: 40, w: 'Ketik', nama: 'Cari kategori / catatan' }); await R.ketik('listrik', { k: 40, w: 'kategori' });
    await R.sorot(ikon('Filter'), { k: 41, w: 'corong', nama: 'gambar corong', tepi: 3 });
    await R.sorot(ikon('Edit'), { k: 42, w: 'pensil,', nama: 'gambar pensil', tepi: 4 });
    await R.sorot({ css: 'p', t: /^Rp.450\.000$/, n: -1 }, { k: 43, w: 'dibetulkan', nama: 'saldo bank ikut', tepi: 5 });
    await R.sorot(ikon('Salin'), { k: 44, w: 'salin,', nama: 'gambar salin', tepi: 4 });
    await R.sorot(ikon('Hapus'), { k: 45, w: 'tempat', nama: 'gambar tempat sampah', tepi: 4 });
  },
  s06: async (R) => {
    await siap(R, { kejadian: 1, matikan: 'Air', nonaktif: 'Air' }, `${BO}/pengeluaran`); await R.segmen('06'); const r = (n) => ({ css: 'p', t: n, naik: 2 });
    await R.sorot([{ css: 'span', t: 'Gaji Karyawan', naik: 2 }, { css: 'span', t: 'Internet', naik: 2 }], { k: 46, w: 'Gaji,', nama: 'biaya tiap bulan', tepi: 4 });
    await hub(R, 47); await R.klik(menu('Biaya Rutin'), { k: 47, w: 'Biaya', nama: 'Biaya Rutin', muat: R.btn('Tambah Biaya Rutin') });
    await R.sorot([r('Gaji Karyawan'), r('Internet')], { k: 48, w: 'Gaji', nama: 'gaji dan internet', tepi: 4 });
    await R.klik(R.btn('Tambah Biaya Rutin'), { k: 49, w: 'Tambah', nama: 'Tambah Biaya Rutin', muat: chip('Sewa Toko') });
    await R.gulir(chip('Sewa Toko'), Y, { k: 49, w: 'lalu', ms: 450 });
    await R.klik(chip('Sewa Toko'), { k: 49, w: 'Sewa', nama: 'Sewa Toko' });
    await R.klik(I('0'), { k: 50, w: 'Nominal', nama: 'Nominal' }); await R.ketik('1000000', { k: 50, w: 'Rp1.000.000,', per: 0.08 });
    await R.klik({ css: 'input[type=number]' }, { k: 50, w: 'tgl', nama: 'Tiap tgl', aksi: async (h) => { await h.tap(); await h.evaluate((e) => e.select()); } }); await R.ketik('5', { k: 50, w: '5.' });
    await R.gulir({ css: 'select' }, Y, { k: 51, w: 0, ms: 400 });
    await pilih(R, { css: 'select' }, { label: 'BCA' }, { k: 51, w: 'Sumber', isi: 'BCA,', nama: 'BCA' });
    await R.klik({ ...R.btn('Tambah Biaya Rutin'), n: -1 }, { k: 51, w: 'Tambah', nama: 'Tambah Biaya Rutin', muat: r('Sewa Toko') });
    await R.gulir(r('Sewa Toko'), Y, { k: 52, w: 0, ms: 400 });
    await R.sorot(r('Sewa Toko'), { k: 52, w: 'tersimpan,', nama: 'sewa tersimpan', tepi: 0 });
    await R.sorot(P('Belum masuk bulan ini'), { k: 52, w: 'Belum', nama: 'Belum masuk bulan ini', tepi: 4 });
    R.D.buatSekarang = true; await R.klik(R.btn('Buat Sekarang'), { k: 53, w: 'Buat', nama: 'Buat Sekarang', muat: P('Semua template sudah masuk') });
    await R.sorot({ t: 'Sudah masuk bulan ini', dalam: r('Sewa Toko') }, { k: 53, w: 'langsung', nama: 'Sudah masuk bulan ini', tepi: 4 });
    await R.sorot(P('Semua template sudah masuk'), { k: 54, w: 'otomatis', nama: 'dibuat otomatis', tepi: 5 });
    await R.sorot({ t: /^tiap tanggal 5/, dalam: r('Sewa Toko') }, { k: 55, w: 'berkurang', nama: 'BCA berkurang otomatis', tepi: 4 });
    await R.sorot({ ...ikon('Edit'), dalam: r('Sewa Toko') }, { k: 56, w: 'Edit', nama: 'Edit', tepi: 4 });
    await R.sorot({ css: 'button', t: 'Aktif', dalam: r('Sewa Toko') }, { k: 57, w: 'Aktif', nama: 'Aktif', tepi: 3 });
  },
  s07: async (R) => {
    await siap(R, { kejadian: 3, matikan: 'Air', nonaktif: 'Air' }, `${BO}/rutin`); await R.segmen('07');
    await hub(R, 58); await R.sorot(total, { k: 58, w: 'kebablasan', nama: 'biaya bulan ini', tepi: 6 });
    await R.klik(menu('Anggaran'), { k: 59, w: 'Anggaran.', nama: 'Anggaran', muat: R.btn('Tambah Anggaran') });
    await R.klik(R.btn('Tambah Anggaran'), { k: 60, w: 'Tambah', nama: 'Tambah Anggaran', muat: chip('Biaya Iklan') });
    await R.klik(chip('Biaya Iklan'), { k: 60, w: 'Iklan.', nama: 'Biaya Iklan' });
    await R.gulir(I('0'), Y, { k: 60, w: 3.3, ms: 380 });
    await R.klik(I('0'), { k: 61, w: 'Batas', nama: 'Batas per bulan' }); await R.ketik('1000000', { k: 61, w: 'Rp1.000.000.', per: 0.08 });
    await R.klik(chip('Tiap bulan'), { k: 62, w: 'Tiap', nama: 'Tiap bulan' });
    await R.klik({ ...R.btn('Tambah Anggaran'), n: -1 }, { k: 62, w: 'Tambah', nama: 'Tambah Anggaran', muat: P(/sisa Rp.400\.000/) });
    await R.sorot(P(/^Rp.600\.000 dari/), { k: 63, w: 'terpakai', nama: 'terpakai Rp600.000', tepi: 5 });
    await R.sorot(P(/^Rp.600\.000 dari/), { k: 63, w: 'sisa', nama: 'sisa Rp400.000', tepi: 5 });
    await R.buka(`${BO}/pengeluaran/baru`); await R.diam({ k: 64, w: 0.05, label: 'Catat Biaya' });
    await R.klik(chip('Biaya Iklan'), { k: 64, w: 'iklan', nama: 'Biaya Iklan' });
    await R.ketuk(I('0')); await R.ketik('250000', { k: 64, w: 'Rp250.000', per: 0.09 });
    await R.gulir({ css: 'select' }, 470, { k: 64, w: 'dari', ms: 300 });
    await pilih(R, { css: 'select' }, { label: 'BCA' }, { k: 64, w: 'BCA.', isi: 3.9, nama: 'BCA' });
    const sisa = P(/150\.000/, -1);
    await R.sorot(sisa, { k: 65, w: 'sisa', nama: 'sisa anggaran', tepi: 5 });
    await R.sorot(sisa, { k: 66, w: 'kuning', nama: 'kuning, lewat 80 persen', tepi: 5 });
    await R.sorot(sisa, { k: 67, w: 'merah,', nama: 'merah kalau lewat batas', tepi: 5 });
    await R.klik(R.btn('Simpan Biaya'), { k: 68, w: 'Simpan', nama: 'Simpan Biaya', muat: { t: /^Total biaya/i } });
  },
  s08: async (R) => {
    await siap(R, { kejadian: 5, matikan: 'Air', nonaktif: 'Air' }, `${BO}/pengeluaran`); await R.segmen('08');
    await hub(R, 69); await R.gulir(menu('Barang Keluar'), Y, { k: 69, w: 0.6, ms: 450 });
    await R.sorot(menu('Barang Keluar'), { k: 69, w: 'endorse', nama: 'Barang Keluar', tepi: 0 });
    await R.sorot(P(/^Stok untuk endorse/), { k: 70, w: 'stok', nama: 'modalnya jadi biaya', tepi: 5 });
    await R.klik(menu('Barang Keluar'), { k: 71, w: 'Barang', nama: 'Barang Keluar', muat: I('Scan') });
    await R.klik(I('Scan'), { k: 71, w: 'scan', nama: 'cari produk' }); await R.ketik('gamis zahra', { k: 71, w: 'ketik', per: 0.07 });
    await R.klik(R.btn('Cari'), { k: 72, w: 0.15, nama: 'Cari', muat: { t: /^Pilih barang/ } });
    await R.klik({ css: 'li button', t: 'Tambah', n: 0 }, { k: 72, w: 'Zahra,', nama: 'Tambah', muat: { css: 'button[aria-label^="Tambah qty"]' } });
    await R.klik({ css: 'button[aria-label^="Tambah qty"]' }, { k: 72, w: 2.3, nama: 'tambah jumlah' });
    await R.sorot(P(/90\.000/), { k: 72, w: 'Rp90.000', nama: 'modal per pcs', tepi: 5 });
    await R.klik(chip('Endorse'), { k: 73, w: 'Endorse,', nama: 'Endorse' });
    await R.klik(I('Catatan (opsional)'), { k: 73, w: 'tulis', nama: 'Catatan' }); await R.ketik('endorse @nauradaily.id', { k: 73, w: 'nama', per: 0.045 });
    await R.klik(R.btn('Proses', -1), { k: 74, w: 'Proses,', nama: 'Proses', muat: 'Ya, Keluarkan' });
    await R.sorot({ t: /×2$/, naik: 1 }, { k: 74, w: 'cek', nama: 'cek jumlahnya', tepi: 5 });
    await R.klik(R.btn('Ya, Keluarkan'), { k: 74, w: 'Ya,', nama: 'Ya, Keluarkan', muat: 'Barang keluar dicatat' });
    await R.sorot({ css: 'p', t: /^2 pcs · biaya/ }, { k: 75, w: 'Stoknya', w2: 'Operasional.', nama: 'masuk Biaya Operasional', tepi: 5 });
    await R.sorot({ t: 'Barang keluar dicatat', naik: 2 }, { k: 76, w: 'Saldo', nama: 'saldo bank tetap', tepi: 0 });
    await R.klik(R.btn('Riwayat'), { k: 77, w: 'Riwayat,', nama: 'Riwayat', muat: R.btn('Batalkan') });
    await R.sorot(R.btn('Batalkan'), { k: 77, w: 'Batalkan.', nama: 'Batalkan', tepi: 4 });
  },
  s09: async (R) => {
    await siap(R, { kejadian: 6, matikan: 'Air', nonaktif: 'Air' }, `${BO}/barang-keluar`); await R.ketuk(R.btn('Riwayat')); await R.segmen('09'); const A = 'Aset Tetap & Penyusutan';
    await hub(R, 78); await R.sorot({ css: 'a', t: 'Catat Biaya' }, { k: 78, w: 'Jangan', nama: 'bukan di Catat Biaya', tepi: 4 });
    await R.gulir(menu(A), Y, { k: 79, w: 0, ms: 600 });
    await R.sorot(P(/^Etalase, laptop, mesin/), { k: 79, w: 'dipakai', nama: 'disusutkan tiap bulan', tepi: 5 });
    await R.klik(menu(A), { k: 80, w: 'Aset', nama: A, muat: R.btn('Pembelian Aset') });
    await R.klik(R.btn('Pembelian Aset'), { k: 80, w: 'Pembelian', nama: 'Pembelian Aset', muat: I('Mis: Etalase') });
    await R.gulir(I('Mis: Etalase'), 300, { k: 80, w: 3.55, ms: 400 });
    await R.klik(I('Mis: Etalase'), { k: 81, w: 'Nama', nama: 'Nama Aset' }); await R.ketik('Etalase kaca', { k: 81, w: 'etalase', per: 0.08 });
    await R.klik(I('0', 0), { k: 82, w: 'Harga', nama: 'Harga Beli' }); await R.ketik('3600000', { k: 82, w: 'Rp3.600.000,', per: 0.09 });
    await pilih(R, { css: 'select' }, { label: 'BCA' }, { k: 82, w: 'sumber', isi: 'BCA.', nama: 'Sumber Dana' });
    await R.sorot(P(/^Nilai Residu/), { k: 83, w: 'Residu', nama: 'Nilai Residu', tepi: 5 });
    await R.klik(I('0', 1), { k: 83, w: 'Isi', nama: 'Nilai Residu' }); await R.ketik('0', { k: 83, w: 'nol' });
    await R.klik({ css: 'input[type=number]' }, { k: 84, w: '(bln)', nama: 'Masa (bln)', aksi: async (h) => { await h.tap(); await h.evaluate((e) => e.select()); } }); await R.ketik('36', { k: 84, w: '36,' });
    await R.sorot({ css: 'input[type=number]' }, { k: 84, w: 'artinya', nama: 'dipakai tiga tahun', tepi: 4 });
    await R.sorot(I('0', 0), { k: 85, w: 'masuk', nama: 'harga dibagi 36 bulan', tepi: 4 });
    await R.klik(R.btn('Simpan Pembelian'), { k: 86, w: 'Simpan', nama: 'Simpan Pembelian', muat: R.btn('Lepas/Jual') });
    await R.sorot(P(/^Dibeli dari BCA/), { k: 86, w: 'Saldo', nama: 'dibeli dari BCA', tepi: 5 });
    await R.sorot(R.btn('Lepas/Jual'), { k: 87, w: 'Lepas/Jual', nama: 'Lepas/Jual', tepi: 4 });
  },
  s10: async (R) => {
    await siap(R, { kejadian: 7, matikan: 'Air', nonaktif: 'Air' }, `${BO}/aset`); await R.segmen('10');
    await hub(R, 88); await R.gulir(menu('Prive'), Y, { k: 88, w: 0.6, ms: 500 });
    await R.sorot(menu('Prive'), { k: 88, w: 'belanja', nama: 'uang untuk rumah', tepi: 0 });
    await R.klik(menu('Prive'), { k: 89, w: 'Prive', nama: 'Prive / Ambil Pemilik', muat: R.btn('Catat Prive') });
    await R.klik(I('0'), { k: 90, w: 'nominalnya,', nama: 'Nominal' }); await R.ketik('500000', { k: 90, w: 1.0, per: 0.07 });
    await pilih(R, { css: 'select' }, { label: 'Tunai / Kas Toko' }, { k: 90, w: 'Diambil', isi: 'dari,', nama: 'Diambil dari' });
    await R.klik(R.btn('Catat Prive'), { k: 90, w: 'Catat', nama: 'Catat Prive', muat: { css: 'p', t: /^Rp.500\.000$/ } });
    await R.sorot(P(/^Pengambilan pribadi pemilik/, -1), { k: 91, w: 'Labanya', w2: 'berkurang#2', nama: 'tidak mengurangi laba', tepi: 5 });
    await hub(R, 92); await R.gulir(menu('Setoran Modal'), Y, { k: 92, w: 0.6, ms: 500 });
    await R.sorot(menu('Setoran Modal'), { k: 92, w: 'menambah', nama: 'Setoran Modal', tepi: 0 });
    await R.klik(menu('Setoran Modal'), { k: 93, w: 'Setoran', nama: 'Setoran Modal', muat: R.btn('Catat Setoran Modal') });
    await R.klik(I('0'), { k: 93, w: 1.55, nama: 'Nominal' }); await R.ketik('1000000', { k: 93, w: 1.75, per: 0.05 });
    await pilih(R, { css: 'select' }, { label: 'Tunai / Kas Toko' }, { k: 93, w: 'Masuk', isi: 'mana.', nama: 'Masuk ke' });
    await R.klik(R.btn('Catat Setoran Modal'), { k: 94, w: 0.35, nama: 'Catat Setoran Modal', muat: { css: 'p', t: /^Rp.1\.000\.000$/ } });
    await R.sorot({ css: 'p', t: /^Rp.1\.000\.000$/ }, { k: 94, w: 'menambah', nama: 'menambah kas toko', tepi: 6 });
    await R.sorot(P(/Tidak muncul sebagai omzet/), { k: 95, w: 'omzetnya', nama: 'bukan omzet', tepi: 5 });
  },
  s11: async (R) => {
    await siap(R, { kejadian: 9, matikan: 'Air', nonaktif: 'Air' }, `${BO}/modal`); await R.segmen('11');
    await hub(R, 96); await R.gulir(menu('Saldo Ekspedisi'), Y, { k: 96, w: 0.6, ms: 450 });
    await R.klik(menu('Saldo Ekspedisi'), { k: 96, w: 'Saldo', nama: 'Saldo Ekspedisi', muat: R.btn('Buat Saldo') });
    await R.klik(R.btn('Buat Saldo'), { k: 97, w: 'Buat', nama: 'Buat Saldo', muat: { css: '#se-nama' } });
    await R.klik({ css: '#se-nama' }, { k: 97, w: 'isi', nama: 'Nama saldo' }); await R.ketik('Deposit J&T', { k: 97, w: 'namanya,', per: 0.06 });
    await R.klik({ css: 'label', t: /J&T EZ/ }, { k: 97, w: 'centang', nama: 'J&T EZ' });
    await R.klik(R.btn('Simpan'), { k: 97, w: 'ekspedisinya.', nama: 'Simpan', muat: menu('Deposit J&T') });
    await R.klik(menu('Deposit J&T'), { k: 98, w: 0.25, nama: 'Deposit J&T', muat: R.btn('Top Up') });
    await R.klik(R.btn('Top Up'), { k: 98, w: 'Top', nama: 'Top Up', muat: { css: '#se-nominal' } });
    await R.ketuk({ css: '#se-nominal' }); await R.ketik('500000', { k: 98, w: 2.05, per: 0.06 });
    await pilih(R, { css: 'select' }, { label: 'BCA' }, { k: 98, w: 2.35, isi: 2.55, nama: 'Dibayar dari' });
    await R.sorot(P(/^Uang pindah dari rekening/), { k: 98, w: 'biaya.', nama: 'belum dihitung biaya', tepi: 5 });
    await R.klik(R.btn('Catat Top Up'), { k: 99, w: 0.35, nama: 'Catat Top Up', muat: { css: 'p', t: /^Rp.500\.000$/ } });
    R.D.kejadian = 12; await R.page.reload(); await R.tenang(); await R.diam({ k: 99, w: 'dikirim,', label: 'paket dikirim', tempat: true });
    await R.sorot({ t: /PKT-2043/, naik: 2 }, { k: 99, w: 'otomatis', nama: 'dipotong otomatis', tepi: 5 });
    await R.sorot({ t: /PKT-2043/, naik: 2 }, { k: 100, w: 'Potongan', nama: 'masuk Laba Rugi', tepi: 5 });
    await hub(R, 101); await R.sorot({ css: 'a', t: 'Catat Biaya' }, { k: 101, w: 'jangan', nama: 'jangan dicatat dua kali', tepi: 4 });
    await R.gulir(menu('Saldo Ekspedisi'), Y, { k: 102, w: 0, ms: 450 });
    await R.sorot(menu('Saldo Ekspedisi'), { k: 102, w: 'deposit,', nama: 'boleh dilewati', tepi: 0 });
  },
  s12: async (R) => {
    await siap(R, { kejadian: 12, matikan: 'Air', nonaktif: 'Air' }, BO); await R.page.evaluate(() => localStorage.setItem('galea-admin-recent-reports', JSON.stringify(['laba_rugi', 'piutang', 'produk']))); await R.segmen('12');
    await R.sorot(total, { k: 103, w: 'lengkap.', nama: 'biaya sudah lengkap', tepi: 6 });
    await R.klik(R.nav('Akun'), { k: 104, w: 'Akun,', nama: 'Akun', muat: 'Akun Saya' });
    await R.gulir({ css: 'a', t: /^Laporan(?! Kasir)/ }, Y, { k: 104, w: 'lalu', ms: 500 });
    await R.klik({ css: 'a', t: /^Laporan(?! Kasir)/ }, { k: 104, w: 'Laporan.', nama: 'Laporan', muat: I('Cari laporan') });
    await R.gulir(1500, 0, { k: 105, w: 'banyak,', ms: 1500 });
    await R.gulir(P('Keuangan'), 200, { k: 106, w: 0, ms: 700 });
    await R.sorot(P('Keuangan'), { k: 106, w: 'Keuangan,', nama: 'Keuangan', tepi: 6 });
    await R.gulir(P('Penjualan', -1), 240, { k: 106, w: 'Penjualan,', ms: 500 });
    await R.gulir(P('Produk & Katalog'), 240, { k: 106, w: 'Produk', ms: 500 });
    await R.gulir(P('Operasional', -1), 300, { k: 106, w: 'sampai', ms: 600 });
    await R.gulir(0, 0, { k: 107, w: 0, ms: 600 });
    await R.klik(I('Cari laporan'), { k: 107, w: 'Cari', nama: 'Cari laporan' }); await R.ketik('laba', { k: 107, w: 'laba.' });
    await R.klik(ikon('Hapus pencarian'), { k: 108, w: 0.15, nama: 'hapus pencarian', muat: P(/^Terakhir dibuka$/i) });
    await R.sorot({ t: /^Terakhir dibuka$/i, naik: 1 }, { k: 108, w: 'Terakhir', nama: 'Terakhir dibuka', tepi: 5 });
    await R.klik(menu('Laporan Laba Rugi R'), { k: 109, w: 'Laba', nama: 'Laporan Laba Rugi', muat: ringkas('Laba Bersih') });
  },
  s13: async (R) => {
    await siap(R, { kejadian: 12 }, LR); await R.segmen('13');
    await R.sorot([chip('Hari Ini'), { css: 'input[type=date]', n: 1 }], { k: 110, w: 'tanggalnya.', nama: 'pilih tanggal', tepi: 5 });
    await R.sorot(chip('Bulan Ini'), { k: 110, w: 'satu', nama: 'satu bulan penuh', tepi: 3 });
    await R.klik(chip('Bulan Lalu'), { k: 111, w: 'Lalu', nama: 'Bulan Lalu', muat: async () => { await R.jeda(600); await R.el(ringkas('Laba Bersih')); } });
    await R.klik(chip('Bulan Ini'), { k: 111, w: 'sebelumnya.', nama: 'Bulan Ini', muat: async () => { await R.jeda(600); await R.el(ringkas('Laba Bersih')); } });
    await R.sorot([{ css: 'input[type=date]', n: 0 }, { css: 'input[type=date]', n: 1 }], { k: 112, w: 'Dari', nama: 'Dari dan Sampai', tepi: 4 });
    const utama = R.page; let cetak; await R.page.context().addInitScript(() => { window.print = () => {}; });
    await R.klik(R.btn('Export PDF'), { k: 113, w: 'Export', nama: 'Export PDF', aksi: async (h) => { const p = utama.waitForEvent('popup'); await h.tap(); cetak = await p; } });
    await cetak.setViewportSize({ width: 390, height: 844 }); await R.pindah(cetak); await R.diam({ k: 113, w: 2.7, label: 'siap dicetak' });
    await R.gulir(500, 0, { k: 114, w: 'dicetak', ms: 900 });
    await R.pindah(utama); await cetak.close();
  },
  s14: async (R) => {
    await siap(R, { kejadian: 12 }, LR); await R.segmen('14');
    await R.gulir(ringkas('Penjualan Bersih'), 260, { k: 115, w: 0, ms: 800 });
    await R.sorot(ringkas('Penjualan Bersih'), { k: 116, w: 'Penjualan', nama: 'Penjualan Bersih', tepi: 0 });
    await R.sorot(ringkas('Penjualan Bersih'), { k: 117, w: 'lunas', nama: 'lunas dan tersedia', tepi: 0 });
    await R.sorot(ringkas('Modal Barang Terjual'), { k: 118, w: 'Modal', nama: 'Modal Barang Terjual', tepi: 0 });
    await R.sorot(ringkas('Modal Barang Terjual'), { k: 119, w: 'laku,', nama: 'modal yang laku', tepi: 0 });
    await R.gulir(ringkas('Laba Kotor'), 330, { k: 120, w: 0, ms: 450 });
    await R.sorot(ringkas('Laba Kotor'), { k: 120, w: 'Laba', nama: 'Laba Kotor', tepi: 0 });
    await R.sorot(ringkas('Laba Kotor'), { k: 121, w: 'belum', nama: 'belum dipotong biaya', tepi: 0 });
    await R.sorot(ringkas('Biaya Operasional'), { k: 122, w: 'Biaya', nama: 'Biaya Operasional', tepi: 0 });
    await R.gulir(ringkas('Laba Bersih'), 340, { k: 123, w: 0, ms: 450 });
    await R.sorot(ringkas('Laba Bersih'), { k: 123, w: 'Laba', nama: 'Laba Bersih', tepi: 0 });
    await R.sorot(P(/Margin 16,9%\.?$/, -1), { k: 124, w: 'Margin', nama: 'Margin 16,9%', tepi: 5 });
  },
  s15: async (R) => {
    await siap(R, { kejadian: 12 }, LR); await taruh(R, ringkas('Laba Bersih'), 280); await R.segmen('15'); const jdl = P(/^Rincian Desember 2026$/i);
    await R.gulir(jdl, 170, { k: 125, w: 0, ms: 800 });
    await R.sorot(jdl, { k: 125, w: 'Rincian', nama: 'Rincian Desember 2026', tepi: 5 });
    await R.sorot([baris('Penjualan Reseller'), baris('Pendapatan Ongkir')], { k: 126, w: 'dipisah,', nama: 'penjualan dipisah', tepi: 0 });
    await R.gulir(baris('Biaya Iklan'), Y, { k: 127, w: 0, ms: 600 });
    await R.sorot(baris('Beban Operasional'), { k: 127, w: 'Beban', nama: 'Beban Operasional', tepi: 0 });
    await R.sorot([baris('Gaji Karyawan'), baris('Biaya Iklan')], { k: 128, w: 'gaji,', nama: 'gaji, sewa, iklan', tepi: 0 });
    await R.sorot(baris('Penyusutan Aset'), { k: 128, w: 'Penyusutan', nama: 'Penyusutan Aset', tepi: 0 });
    await R.sorot(baris('Barang Keluar'), { k: 129, w: 'Barang', nama: 'Barang Keluar', tepi: 0 });
    await R.gulir(baris('Prive'), 430, { k: 130, w: 0, ms: 500 });
    await R.sorot(baris('Prive'), { k: 130, w: 'Prive', nama: 'Prive', tepi: 0 });
    await R.gulir(baris('Biaya Iklan'), Y, { k: 131, w: 0.3, ms: 600 });
    await R.sorot([baris('Gaji Karyawan'), baris('Beban Ongkir')], { k: 131, w: 'Bandingkan', nama: 'bandingkan per baris', tepi: 0 });
  },
  s16: async (R) => {
    await siap(R, { kejadian: 12, modalKosong: ARUNA }, LR); const kuning = { t: 'Modal produk belum lengkap', naik: 1 }; await taruh(R, ringkas('Laba Kotor'), 200); await R.segmen('16');
    await R.gulir({ t: 'Modal produk belum lengkap' }, 260, { k: 132, w: 0, ms: 700 });
    await R.sorot({ t: 'Modal produk belum lengkap' }, { k: 132, w: 'Modal', nama: 'Modal produk belum lengkap', tepi: 6 });
    await R.sorot(P(/^Ada produk terjual yang/), { k: 133, w: 'barang', nama: 'modal masih kosong', tepi: 5 });
    await R.gulir(ringkas('Laba Bersih'), 340, { k: 134, w: 0, ms: 500 });
    await R.sorot(ringkas('Laba Bersih'), { k: 134, w: 'labanya', nama: 'laba terlalu besar', tepi: 0 });
    await R.gulir({ css: 'a', t: ARUNA.name }, Y, { k: 134, w: 4.2, ms: 380 });
    await R.klik({ css: 'a', t: ARUNA.name }, { k: 135, w: 'nama', nama: 'nama produk', muat: { css: 'button', t: 'Harga' } });
    await R.klik({ css: 'button', t: 'Harga' }, { k: 135, w: 1.55, nama: 'Harga', muat: async () => R.jeda(500) });
    await R.gulir(I('Harga pokok'), 420, { k: 135, w: 1.85, ms: 450 }); await R.sorot(I('Harga pokok'), { k: 135, w: 'modal', nama: 'isi modal', tepi: 5 });
    R.D.modalKosong = null; await R.buka(LR); await taruh(R, ringkas('Penjualan Bersih'), 170); await R.diam({ k: 136, w: 'buka', label: 'Laporan Laba Rugi' });
    await R.sorot(ringkas('Laba Bersih'), { k: 136, w: 'Labanya', nama: 'laba lebih akurat', tepi: 0 });
  },
  s17: async (R) => {
    await siap(R, { kejadian: 12 }, LR); await taruh(R, ringkas('Penjualan Bersih'), 170); await R.segmen('17');
    await R.sorot(ringkas('Laba Bersih'), { k: 137, w: 'labanya', nama: 'labanya ada', tepi: 0 });
    await R.gulir(0, 0, { k: 138, w: 0, ms: 600 });
    await R.sorot([chip('Laba \\(Akrual\\)'), chip('Uang Masuk \\(Kas\\)')], { k: 138, w: 'tidak', nama: 'laba dan uang beda', tepi: 4 });
    await R.sorot(chip('Uang Masuk \\(Kas\\)'), { k: 139, w: 'bayar', nama: 'uang masuk hari ini', tepi: 3 });
    await R.sorot(chip('Laba \\(Akrual\\)'), { k: 139, w: 'barang', nama: 'barang datang nanti', tepi: 3 });
    await R.sorot(P(/^Laba dihitung berdasarkan/), { k: 140, w: 'belum', nama: 'belum dihitung penjualan', tepi: 5 });
    await R.klik(chip('Uang Masuk \\(Kas\\)'), { k: 141, w: 'Uang', nama: 'Uang Masuk (Kas)', muat: P(/23\.500\.000/) });
    await R.gulir(P(/23\.500\.000/), Y, { k: 142, w: 0, ms: 500 });
    await R.sorot({ ...P(/^Rp.23\.500\.000/), naik: 1 }, { k: 142, w: 'uang', nama: 'uang masuk Rp23.500.000', tepi: 0 });
    await R.gulir(P(/^Penjualan bulan ini \(reseller/), Y, { k: 143, w: 0, ms: 500 });
    await R.sorot({ css: 'tr', t: /^Penjualan bulan ini/ }, { k: 143, w: 'Penjualan', nama: 'penjualan Rp24.400.000', tepi: 0 });
    await R.sorot([{ css: 'tr', t: /^− Dibayar di bulan lain/ }, { css: 'tr', t: /^\+ Dari DP/ }], { k: 143, w: 'Beda', nama: 'beda Rp900.000', tepi: 0 });
    await R.gulir(menu('Penjualan vs Uang Masuk'), Y, { k: 144, w: 0.2, ms: 700 });
    await R.klik(menu('Penjualan vs Uang Masuk'), { k: 144, w: 'Penjualan', nama: 'Penjualan vs Uang Masuk', muat: ringkas('Selisih') });
    await R.gulir(P(/^Kenapa beda/), 230, { k: 144, w: 'Masuk.', ms: 500 });
    await R.sorot({ t: /^Dibayar sebelum bulan ini \(/, naik: 1 }, { k: 145, w: 'bulan', nama: 'dibayar bulan sebelumnya', tepi: 5 });
    await R.sorot({ t: /^Dibayar pakai saldo pelanggan \(/, naik: 1 }, { k: 145, w: 'pakai', nama: 'pakai saldo', tepi: 5 });
    await R.gulir(P(/^Tagihan yang jadi penjualan/i), 200, { k: 146, w: 0, ms: 900 });
    await R.sorot([baris('#30810'), baris('#30824')], { k: 146, w: 'daftar', nama: 'daftar tagihan', tepi: 0 });
  },
  // Kartu Tutup Buku tampilan 2 Jan 2027: pilih bulannya dulu, tindakannya baru muncul di bawahnya.
  s18: async (R) => {
    await siap(R, { kejadian: 12 }, `${LAP}/penjualan-vs-uang-masuk`); await R.segmen('18'); const TB = { css: 'h2', t: 'Tutup Buku', naik: 2 };
    const bulan = (t) => ({ css: '[aria-label="Pilih bulan"] button', t: new RegExp(`^${t} `) }), li = (n) => ({ css: '.fixed li', n });
    await R.buka(LR); await R.diam({ k: 147, w: 0.1, label: 'Laporan Laba Rugi' });
    await R.gulir(TB, 312, { k: 147, w: 'atas', ms: 550 });
    await R.sorot(TB, { k: 147, w: 'Tutup', nama: 'Tutup Buku', tepi: 0 });
    await R.sorot({ css: 'p', t: 'Tutup buku otomatis', naik: 2 }, { k: 148, w: 'tanggal', nama: 'otomatis tiap tanggal 1', tepi: 7 });
    await R.sorot(bulan('Nov 2026'), { k: 149, w: 'ditutup,', nama: 'bulan yang ditutup', tepi: 0 });
    await R.gulir(ringkas('Biaya Operasional'), 420, { k: 150, w: 0, ms: 700 });
    await R.sorot(ringkas('Biaya Operasional'), { k: 150, w: 'biaya', nama: 'lengkapi biaya', tepi: 0 });
    await R.sorot(ringkas('Modal Barang Terjual'), { k: 150, w: 'modal', nama: 'lengkapi modal', tepi: 0 });
    await R.gulir(TB, 312, { k: 151, w: 0, ms: 600 });
    await R.sorot({ t: /^Desember 2026 masih/, naik: 1 }, { k: 151, w: 'Selisihnya', nama: 'masuk bulan berikutnya', tepi: 0 });
    await R.klik(bulan('Nov 2026'), { k: 152, w: 'bulannya,', nama: 'bulannya', muat: { css: 'button', t: /^Buka Kembali November 2026$/ } });
    await R.klik({ css: 'button', t: /^Buka Kembali November 2026$/ }, { k: 152, w: 'Kembali.', nama: 'Buka Kembali', muat: { css: '.fixed textarea' } });
    await R.sorot({ css: '.fixed textarea' }, { k: 153, w: 'Alasannya', nama: 'alasan wajib diisi', tepi: 0 });
    await R.sorot(li(1), { k: 153, w: 'ditutup', nama: 'tutup manual lagi', tepi: 10 });
  },
  s19: async (R) => {
    await siap(R, { kejadian: 12 }, LR); await R.segmen('19'); const salma = (n) => ({ css: 'tr', t: /^Khimar Salma/, n });
    await R.sorot([chip('Laba \\(Akrual\\)'), chip('Uang Masuk \\(Kas\\)')], { k: 154, w: 'untung,', nama: 'laba toko', tepi: 4 });
    await R.buka(LAP); await R.diam({ k: 155, w: 0.1, label: 'Laporan' });
    await R.gulir(menu('Analisa Laba per Produk'), Y, { k: 155, w: 'Laporan,', ms: 900 });
    await R.klik(menu('Analisa Laba per Produk'), { k: 155, w: 'Laba', nama: 'Analisa Laba per Produk', muat: salma(0) });
    await R.gulir(P(/varian terjual di bawah HPP$/), 260, { k: 156, w: 0, ms: 600 });
    await R.sorot([salma(0), salma(1)], { k: 156, w: 'bawah', nama: 'urutan paling atas', tepi: 0 });
    await R.sorot({ css: 'td', t: /^Khimar Salma/, n: 0 }, { k: 157, w: 'Khimar', nama: 'Khimar Salma', tepi: 0 });
    await R.gulir({ css: 'td', t: /^Rp.60\.000$/ }, -1, { k: 157, w: 'Salma.', ms: 500 });
    await R.sorot({ css: 'td', t: /^Rp.60\.000$/, n: 0 }, { k: 157, w: 'Modalnya', nama: 'modal Rp60.000', tepi: 0 });
    await R.sorot({ css: 'td', t: /^Rp.55\.000$/, n: 0 }, { k: 157, w: 'dijual', nama: 'dijual Rp55.000', tepi: 0 });
    await R.sorot(P(/^Rugi Rp.50\.000 dari/), { k: 158, w: 'rugi', nama: 'rugi Rp50.000', tepi: 5 });
    await R.sorot(P(/^Rugi Rp.50\.000 dari/), { k: 159, w: 'Cek', nama: 'cek harga jual', tepi: 5 });
    await R.buka(LAP); await R.diam({ k: 160, w: 0.1, label: 'Laporan' });
    await R.sorot(menu('Laba per Tagihan Lunas'), { k: 160, w: 'buka', nama: 'Laba per Tagihan Lunas', tepi: 0 });
  },
  s20: async (R) => {
    await siap(R, { kejadian: 12, baru: ['analisa_laba', 'laba_rugi'] }, LAP); await R.segmen('20');
    await R.gulir(menu('Produk Terlaris'), Y, { k: 161, w: 0.2, ms: 1200 });
    await R.klik(menu('Produk Terlaris'), { k: 161, w: 'Produk', nama: 'Produk Terlaris', muat: P('Gamis Zahra', -1) });
    await R.gulir(chip('Pcs'), 260, { k: 162, w: 0, ms: 450 });
    await R.sorot(chip('Pcs'), { k: 162, w: 'Pcs', nama: 'Pcs', tepi: 3 });
    await R.klik(chip('Nilai'), { k: 162, w: 'Nilai,', nama: 'Nilai' });
    await R.klik({ css: 'button', t: /Gamis Zahra/ }, { k: 162, w: 'buka', nama: 'Gamis Zahra', muat: P(/Hitam \/ M/) });
    await R.buka(LAP); await R.gulir(menu('Piutang per Pelanggan'), Y); R.potong(R.butir().length); await R.diam({ k: 163, w: 0.1, label: 'Laporan' });
    await R.klik(menu('Piutang per Pelanggan'), { k: 163, w: 'Piutang', nama: 'Piutang per Pelanggan', muat: ringkas('Total Piutang') });
    await R.gulir(P(/^Piutang per pelanggan$/i, -1), 330, { k: 164, w: 0, ms: 500 });
    await R.sorot([baris('Laila Rahma'), baris('Yuni Astuti')], { k: 164, w: 'siapa', nama: 'siapa yang belum lunas', tepi: 0 });
    await R.klik(chip('Sudah terkirim'), { k: 165, w: 'Sudah', nama: 'Sudah terkirim', muat: async () => R.jeda(500) });
    await R.sorot([baris('Laila Rahma'), baris('Tari Puspita')], { k: 165, w: 'barang', nama: 'dikirim tapi belum dibayar', tepi: 0 });
    await R.sorot(baris('Laila Rahma'), { k: 166, w: 'Tagih', nama: 'tagih duluan', tepi: 0 });
  },
  s21: async (R) => {
    const baru = ['piutang', 'produk', 'analisa_laba', 'laba_rugi'];
    await siap(R, { kejadian: 12, baru }, `${LAP}/piutang`); await R.ketuk(chip('Sudah terkirim')); await R.segmen('21');
    await R.buka(LAP); await R.diam({ k: 167, w: 0.1, label: 'Laporan' });
    await R.sorot([menu('Neraca'), menu('Arus Kas')], { k: 167, w: 'Arus', nama: 'Arus Kas dan Neraca', tepi: 0 });
    await R.klik(menu('Arus Kas'), { k: 168, w: 'Arus', nama: 'Arus Kas', muat: ringkas('Arus Kas Bersih') });
    await R.sorot([ringkas('Kas Masuk'), ringkas('Kas Keluar')], { k: 168, w: 'masuk', nama: 'uang masuk dan keluar', tepi: 0 });
    await R.sorot(ringkas('Arus Kas Bersih'), { k: 169, w: 'hasilnya', nama: 'Arus Kas Bersih', tepi: 0 });
    await R.buka(`${LAP}/neraca`); await R.diam({ k: 170, w: 0.1, label: 'Neraca' });
    await R.sorot([ringkas('Total Aset'), ringkas('Ekuitas')], { k: 170, w: 'kekayaan', nama: 'kekayaan toko', tepi: 0 });
    await R.sorot(ringkas('Total Aset'), { k: 171, w: 'Total', nama: 'Total Aset', tepi: 0 });
    await R.gulir(baris('Persediaan'), 330, { k: 171, w: 'berisi', ms: 500 });
    await R.sorot(baris('Persediaan'), { k: 171, w: 'stok,', nama: 'uang dan stok', tepi: 0 });
    await R.sorot(baris('Aset Tetap'), { k: 171, w: 'etalase', nama: 'Aset Tetap', tepi: 0 });
    await R.gulir(baris('Total Kewajiban'), 450, { k: 172, w: 0, ms: 600 });
    await R.sorot([baris('Saldo Pelanggan'), baris('DP lunas')], { k: 172, w: 'titipan', nama: 'titipan pelanggan', tepi: 0 });
    await R.gulir(baris('Jumlah Ekuitas'), 420, { k: 173, w: 0, ms: 500 });
    await R.sorot(baris('Jumlah Ekuitas'), { k: 173, w: 'Ekuitas,', nama: 'Ekuitas', tepi: 0 });
  },
  s22: async (R) => {
    await siap(R, { kejadian: 12, baru: ['neraca', 'arus_kas', 'piutang', 'produk'] }, `${LAP}/neraca`); await taruh(R, baris('Jumlah Ekuitas'), 400); await R.segmen('22');
    const tab = { css: '.sticky button', t: 'Perizinan Admin' }, izin = (t) => ({ css: 'button[role=switch]', t: new RegExp(`^${t}`) }), grup = { css: 'button[aria-expanded]', t: /^Keuangan & Laporan/ };
    await R.buka(LAP); await R.diam({ k: 174, w: 0.1, label: 'Laporan' });
    await R.sorot(menu('Laporan Laba Rugi'), { k: 174, w: 'Rugi,', nama: 'Laba Rugi', tepi: 0 });
    await R.sorot([menu('Neraca'), menu('Arus Kas')], { k: 174, w: 'Neraca', nama: 'Arus Kas dan Neraca', tepi: 0 });
    R.D = await tiruanAdmin(R.page, { rani: true }); await R.buka('/admin/settings/admin-management'); await R.ketuk(tab); await R.ketuk({ css: 'section button', t: /Rani Amelia (\(Saya\) )?Admin/ }); await R.ketuk(grup);
    await (await R.el(izin('Biaya operasional'))).evaluate((e) => e.scrollIntoView({ block: 'center' })); await R.diam({ k: 175, w: 0.1, label: 'Perizinan Admin' });
    await R.klik(izin('Biaya operasional'), { k: 175, w: 'izin', nama: 'Biaya operasional' });
    await R.sorot(izin('Biaya operasional'), { k: 176, w: 'Manajemen', nama: 'Manajemen Admin', tepi: 0 });
    await siap(R, { kejadian: 12, matikan: 'Air', nonaktif: 'Air' }, BO); await R.diam({ k: 177, w: 0.1, label: 'Biaya Operasional' });
    await R.sorot({ css: 'a', t: 'Catat Biaya' }, { k: 177, w: 'catat', nama: 'Catat Biaya', tepi: 4 });
    await R.sorot(menu('Daftar Biaya'), { k: 178, w: 'Daftar', nama: 'Daftar Biaya', tepi: 0 });
    await R.sorot(menu('Anggaran'), { k: 178, w: 'Anggaran.', nama: 'Anggaran', tepi: 0 });
    await R.buka(LR); await taruh(R, ringkas('Penjualan Bersih'), 170); await R.diam({ k: 179, w: 0.1, label: 'Laporan Laba Rugi' });
    await R.sorot(ringkas('Modal Barang Terjual'), { k: 179, w: 'modal', nama: 'cek modal', tepi: 0 });
    await R.sorot(ringkas('Laba Bersih'), { k: 179, w: 'baca', nama: 'baca Laba Rugi', tepi: 0 });
    await R.sorot(ringkas('Laba Bersih'), { k: 180, w: 'untungnya', nama: 'untungnya', tepi: 0 });
    await R.sorot(ringkas('Penjualan Bersih'), { k: 180, w: 'omzetnya.', nama: 'omzetnya', tepi: 0 });
  },
};
