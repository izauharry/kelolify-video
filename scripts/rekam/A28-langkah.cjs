/**
 * Langkah rekam A28 (Link Bio, Posting Otomatis, Pixel Iklan), dijalankan reel.cjs. Layarnya dari salinan aplikasi di mesin perekam, datanya tiruan
 * (A28-tiruan.cjs), jadi tiap langkah boleh direkam ulang sendiri-sendiri. k = nomor kalimat, w = kata.
 */
const fs = require('fs'), path = require('path');
const tiruan = require('./A28-tiruan.cjs'), { AKUN, TAGLINE } = tiruan;
const SM = '/admin/settings/sosial-marketplace', LINK = `${SM}/link`, AUTO = `${SM}/autopostinstagram`, BIO = '/admin/link-bio', PX = '/admin/settings/pixel', IG = '/__a28/ig.html';
const EDIT = '/admin/products/ab5bc40d-0cad-43aa-bcf6-1a116618d8e0/edit';
const siap = async (R, awal, u) => { R.D = await tiruan(R.page, awal); if (u) await R.buka(u); };
const Y = 380;
const taruh = async (R, d, y = Y) => { const e = await R.el(d); await e.evaluate((x, y) => { window.__siapGeser(x, y); window.__posisi(1); }, y); await R.jeda(250); };
const menu = (t) => ({ css: 'main a, a', t: new RegExp(`^${t}`) });
const ar = (t, css = 'input,textarea,select,button') => ({ css: css.split(',').map((c) => `${c}[aria-label="${t}"]`).join(',') });
const ph = (t, n = 0) => ({ css: `input[placeholder^="${t}"], textarea[placeholder^="${t}"]`, n });
const h2 = (t) => ({ css: 'h2', t: new RegExp(`^${t}`) });
const kepala = (t) => ({ ...h2(t), naik: 2 });          // ikon + judul + keterangan kartu
const kanal = (t) => ({ css: `input[aria-label="Tampilkan ${t} di beranda"]` });
const blok = (t) => ({ css: 'li', t: new RegExp(`^${t}`) });
const di = (b, d) => ({ ...d, dalam: blok(b) });
const isi = (teks) => async (h) => { await h.fill(teks); };
const isiLepas = (teks) => async (h) => { await h.fill(teks); await h.evaluate((e) => e.blur()); };
const tambah = (t) => ({ css: 'button', t });
const pilih = async (R, d, v, o) => { await (await R.el(d)).selectOption(v); await R.diam({ ...o, tempat: true }); };
const tetap = (R) => R.page.evaluate(() => document.activeElement?.blur());
const testid = (t) => ({ css: `[data-testid=${t}]` });
const saklar = (t) => ({ css: `button[role=switch][aria-label="Posting otomatis ke ${t}"]` });
const pandu = (t, n = 0) => ({ css: '[data-testid=ig-guide] li', t: new RegExp(`^${t}`), n });
const bab = (t) => ({ css: '[data-testid=ig-guide] h3', t: new RegExp(`^${t}`) });
const gambar = (t) => ({ css: `[data-testid=ig-guide] img[alt^="${t}"]` });
const siapGambar = (R, id = 'ig-guide') => R.page.evaluate(async (id) => { const g = [...document.querySelectorAll(`[data-testid=${id}] img`)]; g.forEach((i) => { i.loading = 'eager'; }); await Promise.all(g.map((i) => i.decode().catch(() => {}))); }, id);
const angka = (t) => ({ t, naik: 'kartu', lebar: 120 }); // kartu angka di Statistik

module.exports = {
  s01: async (R) => {
    await siap(R, {}, IG); await R.segmen('01');
    await R.sorot({ css: '#kosong' }, { k: 1, w: 'Link', w2: 'Anda', nama: 'link di bio', tepi: 5 });
    await R.buka('/bio'); await R.diam({ k: 2, w: 'tiga', label: 'Link Bio toko' });
    await R.buka(SM); await R.diam({ k: 3, w: 'Ada', label: 'Media Sosial & Marketplace' });
    await R.sorot(menu('Link Bio'), { k: 4, w: 'Link', nama: 'Link Bio', tepi: 0 });
    await R.sorot(menu('Posting Otomatis'), { k: 5, w: 'Posting', nama: 'Posting Otomatis', tepi: 0 });
    await R.sorot(menu('Pixel Iklan'), { k: 6, w: 'Pixel', nama: 'Pixel Iklan', tepi: 0 });
    await R.klik(R.nav('Akun'), { k: 7, w: 'Akun', nama: 'Akun', muat: 'Akun Saya' });
    await R.gulir(menu('Media Sosial'), Y, { k: 8, w: -.35, ms: 700 });
    await R.klik(menu('Media Sosial'), { k: 8, w: 'Sosial', nama: 'Media Sosial & Marketplace', muat: menu('Pixel Iklan') });
    await R.sorot([menu('Link Media Sosial'), menu('Link Bio')], { k: 9, w: 'menunya', nama: 'menu media sosial', tepi: 0 });
  },
  s02: async (R) => {
    await siap(R, { sosial: 'tiktok' }, SM); await R.segmen('02');
    await R.sorot(menu('Link Media Sosial'), { k: 10, w: 'isi', nama: 'Link Media Sosial & Marketplace', tepi: 0 });
    await R.klik(menu('Link Media Sosial'), { k: 11, w: 'Sosial', nama: 'Link Media Sosial & Marketplace', muat: kanal('Instagram') });
    await R.gulir(ar('Link Instagram'), Y, { k: 12, w: 0, ms: 450 });
    await R.klik(kanal('Instagram'), { k: 12, w: 'Tampil,', nama: 'Tampil' });
    await R.klik(ar('Link Instagram'), { k: 12, w: 'tempel', nama: 'link Instagram', aksi: isi('https://instagram.com/tokocontoh.id') });
    await R.gulir(ar('Link WhatsApp'), Y, { k: 13, w: 0, ms: 350 });
    await (await R.el(kanal('WhatsApp'))).evaluate((e) => e.checked || e.click());
    await R.klik(ar('Link WhatsApp'), { k: 13, w: 'cukup', nama: 'nomor WhatsApp' });
    await R.ketik('081200001111', { k: 13, w: 'isi', per: 0.06 });
    await R.sorot({ t: /^Boleh diisi NOMOR/ }, { k: 13, w: 'dibuat', nama: 'otomatis jadi link', tepi: 3 });
    await R.gulir(R.btn('Simpan Media Sosial'), Y, { k: 14, w: 0, ms: 500 });
    await R.klik(R.btn('Simpan Media Sosial'), { k: 14, w: 'Media', nama: 'Simpan Media Sosial', muat: { t: /^Tersimpan/ } });
    await R.gulir(ar('Link TikTok Shop'), 330, { k: 15, w: 0, ms: 500 });
    const k = (t) => ({ ...ar(`Link ${t}`), naik: 1 });
    await R.sorot(k('Shopee'), { k: 15, w: 'Shopee,', w2: 'Shopee,', nama: 'Shopee', tepi: 3 });
    await R.sorot(k('TikTok Shop'), { k: 15, w: 'TikTok', nama: 'TikTok Shop', tepi: 3 });
    await R.gulir(R.btn('Simpan Marketplace'), Y, { k: 16, w: 0, ms: 800 });
    await R.sorot(R.btn('Simpan Marketplace'), { k: 16, w: 'tombol', nama: 'Simpan Marketplace', tepi: 2 });
    const logo = { css: 'a[href*="instagram.com/tokocontoh"]' };
    await R.buka('/'); await taruh(R, logo, 400); await R.diam({ k: 17, w: 'otomatis', label: 'beranda toko' });
    await R.sorot([logo, { css: 'a[href*="tiktok.com/@tokocontoh"]' }], { k: 17, w: 'beranda', nama: 'logo media sosial', tepi: 6 });
  },
  s03: async (R) => {
    await siap(R, {}, SM); await R.buka(LINK); await R.segmen('03');
    await R.klik({ css: 'header a, header button', n: 0 }, { k: 18, w: 'kembali,', nama: 'kembali', muat: menu('Link Bio') });
    await R.klik(menu('Link Bio'), { k: 18, w: 'Bio.', nama: 'Link Bio', muat: h2('Profil') });
    await R.sorot({ t: 'Atur Link Bio', naik: 1 }, { k: 19, w: 'tidak', nama: 'Atur Link Bio', tepi: 0 });
    await R.buka('/bio'); await R.diam({ k: 21, w: 'buat', label: 'Link Bio toko' });
    await R.sorot([{ t: 'Toko Contoh' }, { t: new RegExp(`^${TAGLINE}`) }], { k: 21, w: 'website', nama: 'nama toko', tepi: 6 });
    await R.sorot([{ css: 'a', t: 'Chat WhatsApp' }, { css: 'a', t: 'Lihat Semua Produk' }], { k: 22, w: 'Gratis,', nama: 'tanpa iklan', tepi: 4 });
    await R.buka(BIO); await R.diam({ k: 23, w: 'gampang', label: 'Atur Link Bio' });
    await R.sorot({ t: /\/bio$/, css: 'a' }, { k: 23, w: 'alamat', nama: 'alamat Link Bio', tepi: 5 });
    await R.gulir(ar('Nama tampilan'), Y, { k: 24, w: 0, ms: 500 });
    await R.sorot(ar('Nama tampilan'), { k: 24, w: 'Nama', nama: 'Nama tampilan', tepi: 0 });
    await R.sorot({ t: /^Kosongkan untuk memakai nama/ }, { k: 25, w: 'dipakai', nama: 'nama toko', tepi: 1 });
    await R.klik(ar('Bio singkat'), { k: 26, w: 'singkat,', nama: 'Bio singkat' });
    await R.ketik(TAGLINE, { k: 27, w: 'grosir', per: 0.06 });
    await R.sorot({ t: /^Logo diambil otomatis/ }, { k: 28, w: 'diambil', nama: 'logo toko', tepi: 5 });
    await R.sorot(ar('Bentuk logo'), { k: 29, w: 'Bentuknya', nama: 'bentuk logo', tepi: 0 });
    await pilih(R, ar('Bentuk logo'), 'rounded', { k: 29, w: 'kotak', label: 'kotak membulat' });
  },
  s04: async (R) => {
    await siap(R, { bio: 'profil' }, BIO); await R.segmen('04');
    const t = (n) => ({ css: 'button', t: n }), S = (a) => ar(a, 'select');
    await R.gulir(t('Malam Grosir'), 400, { k: 30, w: 0, ms: 900 });
    await R.sorot([t('Warna Toko'), t('Denim')], { k: 30, w: 'enam', nama: 'enam template', tepi: 3 });
    await R.sorot(t('Warna Toko'), { k: 31, w: 'Warna', nama: 'Warna Toko', tepi: 2 });
    await R.sorot(t('Kertas Krem'), { k: 32, w: 'Kertas', nama: 'Kertas Krem', tepi: 2 });
    await R.tiruDialog('Kertas Krem', 'Terapkan template ini? Warna, font, dan bentuk logo akan diganti. Tombol dan isi blok TIDAK berubah.', 'OK');
    R.jawabDialog = true;
    await R.klik(t('Kertas Krem'), { k: 33, w: 'templatenya,', nama: 'Kertas Krem', muat: { css: '#tiruan button', t: 'OK' } });
    await R.klik({ css: '#tiruan button', t: 'OK' }, { k: 33, w: 'OK', nama: 'OK' });
    await R.gulir(S('Warna teks'), 400, { k: 34, w: 0, ms: 500 });
    await R.sorot([{ t: 'Warna latar', naik: 1 }, S('Font')], { k: 34, w: 'warna,', nama: 'warna dan font', tepi: 2 });
    await R.gulir({ t: /^Template siap pakai/ }, Y, { k: 35, w: 0, ms: 400 });
    await R.sorot({ t: /^Template siap pakai/ }, { k: 35, w: 'tetap', nama: 'tombolmu tetap', tepi: 5 });
    await R.gulir(S('Jenis latar'), 360, { k: 36, w: 0, ms: 450 });
    await R.sorot(S('Jenis latar'), { k: 36, w: 'Latarnya', w2: 'polos,', nama: 'jenis latar', tepi: 0 });
    await pilih(R, S('Jenis latar'), 'gradient', { k: 36, w: 'gradient,', label: 'gradient' });
    await pilih(R, S('Jenis latar'), 'image', { k: 36, w: 'gambar.', label: 'gambar' });
    await pilih(R, S('Jenis latar'), 'solid', { k: 37, w: .1, label: 'warna polos' });
    await R.sorot(S('Warna teks'), { k: 37, w: 'pilih', nama: 'Teks terang', tepi: 0 });
    await R.sorot([S('Gaya tombol'), S('Font')], { k: 38, w: 'Gaya', nama: 'gaya tombol dan font', tepi: 2 });
  },
  s05: async (R) => {
    await siap(R, { bio: 'tema' }, BIO); await R.segmen('05');
    const T = (t) => tambah(t);
    await R.gulir(T('Katalog Produk'), Y, { k: 39, w: 0, ms: 1100 });
    await R.sorot([T('Tombol'), T('WhatsApp'), T('Teks')], { k: 39, w: 'enam', nama: 'enam jenis blok', tepi: 4 });
    await R.sorot(T('Tombol'), { k: 40, w: 'Tombol,', nama: 'Tombol', tepi: 2 });
    await R.klik(T('Tombol'), { k: 41, w: 'Tombol,', nama: 'Tombol', muat: blok('Tombol') });
    await R.klik(ar('Nama tombol'), { k: 41, w: 'namanya,', nama: 'Nama tombol' });
    await R.ketik('Lihat Semua Produk', { k: 41, w: 'Lihat', per: 0.065 });
    await R.klik({ css: 'button', t: /^Pilih/, dalam: blok('Tombol') }, { k: 42, w: 'Pilih', nama: 'Pilih', muat: 'Pilih Tujuan Link' });
    await R.sorot({ css: '.fixed button', t: /^Beranda/ }, { k: 43, w: 'Beranda,', w2: 'Beranda,', nama: 'Beranda', tepi: 0 });
    await R.sorot([{ css: '.fixed button', t: 'Produk' }, { css: '.fixed button', t: 'Kategori' }, { css: '.fixed button', t: 'Merek' }], { k: 43, w: 'produk', nama: 'Produk, Kategori, Merek', tepi: 3 });
    await R.klik({ css: '.fixed button', t: /^Hasil Pencarian/ }, { k: 44, w: .1, nama: 'Hasil Pencarian' });
    await R.sorot(di('Tombol', { css: 'input[value^="/cari"]' }), { k: 44, w: 'tempel', nama: 'kotak link', tepi: 0 });
    await R.gulir(ar('Ikon shopping-bag'), Y, { k: 45, w: 0, ms: 350 });
    await R.klik(ar('Ikon shopping-bag'), { k: 45, w: 'gambar', nama: 'gambar tombol' });
    await R.gulir(T('WhatsApp'), Y, { k: 46, w: 0, ms: 350 });
    await R.klik(T('WhatsApp'), { k: 46, w: 'WhatsApp.', nama: 'WhatsApp', muat: blok('WhatsApp') });
    await R.gulir(ar('Nomor WhatsApp'), Y, { k: 46, w: 'Pilih', ms: 300 });
    await R.sorot(ar('Nomor WhatsApp'), { k: 46, w: 'nomor', w2: 'toko,', nama: 'Nomor WhatsApp', tepi: 0 });
    await pilih(R, ar('Nomor WhatsApp'), tiruan.WA, { k: 46, w: 'atau', label: 'nomor toko' });
    await R.klik(ar('Pesan otomatis WhatsApp'), { k: 47, w: 'Pesan', nama: 'Pesan otomatis', aksi: async (h) => { await h.fill(''); await h.tap(); } });
    await R.ketik('Halo Kak, saya mau tanya grosir', { k: 47, w: 'Halo', per: 0.06 });
    await R.sorot(ar('Pesan otomatis WhatsApp'), { k: 48, w: 'tinggal', nama: 'pesan otomatis', tepi: 0 });
    await R.gulir(T('Katalog Produk'), Y, { k: 48, w: 'perlu', ms: 450 });
    await R.klik(T('Katalog Produk'), { k: 49, w: 'Produk', nama: 'Katalog Produk', muat: blok('Katalog Produk') });
    await R.gulir(ar('Sumber produk'), 340, { k: 49, w: 'barang', ms: 450 });
    await R.sorot(ar('Sumber produk'), { k: 50, w: 'produk', w2: 'terbaru,', nama: 'sumber produk', tepi: 0 });
    await pilih(R, ar('Sumber produk'), 'category', { k: 50, w: 'kategori', label: 'kategori' });
    await pilih(R, ar('Sumber produk'), 'rail', { k: 50, w: 'etalase', label: 'etalase' });
    await pilih(R, ar('Sumber produk'), 'all', { k: 50, w: 'semuanya.', label: 'semuanya' });
    await R.sorot(ar('Cakupan tipe produk'), { k: 51, w: 'pilih', nama: 'tipe produk', tepi: 0 });
    await R.sorot(ar('Jumlah produk'), { k: 52, w: 'Jumlahnya', nama: 'jumlah produk', tepi: 0 });
    await R.gulir(T('Media Sosial'), Y, { k: 52, w: 'banyak', ms: 450 });
    await R.klik(T('Media Sosial'), { k: 53, w: 'Sosial', nama: 'Media Sosial', muat: blok('Media Sosial') });
    await R.sorot(blok('Media Sosial'), { k: 53, w: 'link', nama: 'blok Media Sosial', tepi: 0 });
    await R.gulir(T('Banner Promo'), Y, { k: 54, w: -.3, ms: 350 });
    await R.klik(T('Banner Promo'), { k: 54, w: 'Promo', nama: 'Banner Promo', muat: blok('Banner Promo') });
    await R.gulir({ css: 'input[type=file]', dalam: blok('Banner Promo') }, Y, { k: 54, w: 'untuk', ms: 350 });
    await (await R.el({ css: 'input[type=file]', dalam: blok('Banner Promo') })).setInputFiles(path.join(__dirname, 'aset/A28/promo.jpg'));
    await R.el(di('Banner Promo', { css: 'img' })); await R.diam({ k: 54, w: 'gambar', label: 'gambar promo', tempat: true });
    await R.gulir(T('Teks'), Y, { k: 55, w: -.4, ms: 450 });
    await R.klik(T('Teks'), { k: 55, w: 'Teks,', nama: 'Teks', muat: blok('Teks') });
    await R.klik(ar('Isi teks'), { k: 55, w: 'info', nama: 'isi teks' });
    await R.ketik('Minimal pembelian 3 pcs', { k: 55, w: 'singkat', per: 0.06 });
  },
  s06: async (R) => {
    await siap(R, { bio: 'blok' }, BIO); await taruh(R, blok('Tombol'), 330); await R.segmen('06');
    await R.gulir(di('WhatsApp', ar('Naikkan blok')), Y, { k: 56, w: 0, ms: 450 });
    await R.sorot([di('WhatsApp', ar('Naikkan blok')), di('WhatsApp', ar('Turunkan blok'))], { k: 56, w: 'diubah', nama: 'panah naik dan turun', tepi: 3 });
    await R.klik(di('WhatsApp', ar('Naikkan blok')), { k: 57, w: 'atas,', nama: 'panah naik' });
    await R.gulir(blok('WhatsApp'), 400, { k: 57, w: 'misalnya', ms: 400 });
    await R.gulir(di('Teks', { css: 'input[type=checkbox]' }), Y, { k: 58, w: 0, ms: 900 });
    await R.klik(di('Teks', { css: 'input[type=checkbox]' }), { k: 58, w: 'centang', nama: 'Tampil' });
    await R.sorot(di('Teks', ar('Hapus blok')), { k: 59, w: 'Tombol', nama: 'tempat sampah', tepi: 3 });
    await R.gulir({ css: 'summary, button', t: /Atur jadwal tampil/, dalam: blok('Banner Promo') }, 330, { k: 60, w: 0, ms: 500 });
    await R.klik({ css: 'summary, button', t: /Atur jadwal tampil/, dalam: blok('Banner Promo') }, { k: 60, w: 'jadwal', nama: 'Atur jadwal tampil' });
    const J = (n) => ({ css: 'input[type="datetime-local"]', n, dalam: blok('Banner Promo') });
    await R.gulir(J(0), 340, { k: 60, w: 'tampil.', ms: 350 });
    await R.klik(J(0), { k: 61, w: 'mulai', nama: 'Tampil mulai', aksi: isiLepas('2026-12-28T00:00') });
    await R.klik(J(1), { k: 61, w: 'Sampai,', nama: 'Sampai', aksi: isiLepas('2026-12-31T23:59') });
    await R.sorot([J(0), J(1)], { k: 62, w: 'waktunya', nama: 'jadwal tampil', tepi: 4 });
  },
  s07: async (R) => {
    await siap(R, { bio: 'jadwal' }, BIO); await taruh(R, blok('Teks'), 330); await R.segmen('07');
    // Pesan hijau aslinya hilang sesudah 4 detik; di sini ditahan sampai lepas() supaya tidak hilang di tengah pemotretan.
    await R.page.evaluate(() => { const a = window.setTimeout; window.__tahan = []; window.setTimeout = (f, ms, ...r) => (ms === 4000 ? (window.__tahan.push(f), 0) : a(f, ms, ...r)); });
    const lepas = () => R.page.evaluate(() => { window.__tahan.splice(0).forEach((f) => f()); });
    await R.gulir(h2('Pratinjau'), 210, { k: 63, w: 0, ms: 900 });
    await R.sorot([h2('Pratinjau'), { t: /^Yang akan tayang/ }], { k: 63, w: 'cek', nama: 'Pratinjau', tepi: 8 });
    await R.klik({ css: 'header button', t: /Simpan Draft/ }, { k: 64, w: 'Draft,', nama: 'Simpan Draft', muat: async () => { await R.jeda(900); } });
    await R.gulir(0, 0, { k: 64, w: 'lanjutkan', ms: 800 });
    await R.sorot({ t: /^Draft tersimpan/ }, { k: 65, w: 'draft,', nama: 'Belum tayang', tepi: 0 });
    await R.klik(R.btn('Publikasikan'), { k: 66, w: 'Publikasikan.', nama: 'Publikasikan', muat: { t: /^Tayang!/ } });
    await R.sorot({ t: /^Tayang!/ }, { k: 67, w: 'langsung', nama: 'Tayang!', tepi: 0 });
    await lepas(); await R.jeda(300); await R.diam({ k: 68, w: 0.05, label: 'pesan hilang', tempat: true });
    await R.tiruDialog('Batalkan perubahan', 'Buang semua perubahan yang belum dipublikasikan dan kembali ke versi yang sedang tayang?', 'OK'); R.jawabDialog = true;
    await R.klik(R.btn('Batalkan perubahan'), { k: 68, w: 'Batalkan', nama: 'Batalkan perubahan', muat: { css: '#tiruan button', t: 'OK' } });
    await R.klik({ css: '#tiruan button', t: 'OK' }, { k: 69, w: .15, nama: 'OK', muat: { t: /^Kembali ke versi/ } });
    await R.sorot({ t: /^Kembali ke versi/ }, { k: 69, w: 'versi', nama: 'kembali ke versi tayang', tepi: 0 });
    await lepas(); await R.jeda(300); await R.diam({ k: 70, w: 0.05, label: 'pesan hilang', tempat: true });
    await R.klik(R.btn('Salin link'), { k: 70, w: 'Salin', nama: 'Salin link', aksi: async (h) => { await R.page.context().grantPermissions(['clipboard-write', 'clipboard-read'], { origin: R.B }).catch(() => {}); await h.tap(); }, muat: { t: 'Tersalin' } });
    await R.buka(IG); await R.diam({ k: 71, w: 'profil', label: 'profil Instagram' });
    await R.klik(R.btn('Edit profil'), { k: 71, w: 'Edit', nama: 'Edit profil', muat: { css: '#link' } });
    await R.klik({ css: '#link' }, { k: 71, w: 'tempel', nama: 'link', aksi: isi('contoh.kelolify.com/bio') });
    await R.sorot({ css: '#link' }, { k: 72, w: 'sama', nama: 'link yang sama', tepi: 0 });
  },
  s08: async (R) => {
    await siap(R, { bio: 'tayang' }, BIO); await R.segmen('08');
    await R.klik({ css: 'a, button', t: 'Statistik' }, { k: 73, w: 'Statistik.', nama: 'Statistik', muat: { t: 'Pengunjung' } });
    await R.klik(R.btn('7 hari'), { k: 74, w: '7', nama: '7 hari', muat: async () => R.jeda(500) });
    await R.klik(R.btn('90 hari'), { k: 74, w: '90', nama: '90 hari', muat: async () => R.jeda(500) });
    await R.sorot(angka('Pengunjung'), { k: 75, w: 'Pengunjung', nama: 'Pengunjung', tepi: 0 });
    await R.sorot(angka('Total ketukan'), { k: 76, w: 'Total', nama: 'Total ketukan', tepi: 0 });
    await R.sorot(angka('Pengunjung yang mengetuk'), { k: 77, w: 'Pengunjung', nama: 'Pengunjung yang mengetuk', tepi: 0 });
    await R.gulir({ ...h2('Produk paling banyak'), naik: 'kartu' }, 480, { k: 78, w: 0, ms: 900 });
    await R.sorot({ ...h2('Tombol paling sering'), naik: 'kartu' }, { k: 78, w: 'tombol', nama: 'tombol paling sering diklik', tepi: 0 });
    await R.sorot({ ...h2('Produk paling banyak'), naik: 'kartu' }, { k: 78, w: 'produk', nama: 'produk paling banyak diklik', tepi: 0 });
    await R.gulir({ ...h2('Datang dari'), naik: 'kartu' }, 400, { k: 79, w: 0, ms: 600 });
    await R.sorot({ ...h2('Datang dari'), naik: 'kartu' }, { k: 79, w: 'asalnya,', nama: 'Datang dari', tepi: 0 });
    await R.gulir({ ...h2('Tombol paling sering'), naik: 'kartu' }, 400, { k: 80, w: 0, ms: 600 });
    await R.sorot({ css: 'li, div', t: /^Media Sosial \d/ }, { k: 80, w: 'jarang', nama: 'tombol yang jarang diklik', tepi: 5 });
  },
  s09: async (R) => {
    await siap(R, {}, SM); await R.segmen('09');
    await R.klik(menu('Posting Otomatis'), { k: 81, w: 'Otomatis.', nama: 'Posting Otomatis', muat: { t: 'Kode akses dari Meta' } });
    await R.buka('/admin/products'); await R.diam({ k: 82, w: 'setiap', label: 'Daftar Produk' });
    const kartu = { t: 'Gamis Nadira', naik: 'kartu' };
    await R.sorot(kartu, { k: 82, w: 'produk', nama: 'produk baru', tepi: 0 });
    await R.sorot([{ t: 'Gamis Nadira' }, { css: 'p, span, div', t: /^Rp 195\.000$/ }], { k: 83, w: 'Nama,', nama: 'nama dan harga', tepi: 6 });
    await R.buka(EDIT); await R.diam({ k: 84, w: 'ini,', label: 'Edit Produk' });
    await R.sorot({ css: 'header button', t: 'Simpan' }, { k: 84, w: 'simpan', nama: 'Simpan', tepi: 3 });
    await R.sorot({ css: 'input', n: 0 }, { k: 85, w: 'nama,', nama: 'nama produk', tepi: 0 });
    await R.buka(AUTO); await R.diam({ k: 86, w: 'agak', label: 'Posting Otomatis' });
    await R.sorot({ t: /^Belum tersambung ke Instagram/, naik: 'kartu' }, { k: 86, w: 'dikerjakan', nama: 'belum tersambung', tepi: 0 });
    await R.ketuk('Cara mendapatkan kode akses'); await siapGambar(R); await taruh(R, pandu('Halaman Facebook'), 350);
    await R.diam({ k: 88, w: 'akun', label: 'syarat sebelum mulai' });
    await R.sorot(pandu('Akun Instagram Profesional'), { k: 88, w: 'profesional.', w2: -0.02, nama: 'akun profesional', tepi: 5 });
    await R.sorot(pandu('Halaman Facebook'), { k: 89, w: 'Halaman', nama: 'Halaman Facebook', tepi: 5 });
    await R.sorot(pandu('Portofolio bisnis'), { k: 90, w: 'satu', nama: 'portofolio bisnis', tepi: 5 });
    await R.sorot(pandu('Akses admin penuh'), { k: 91, w: 'akses', nama: 'akses admin penuh', tepi: 5 });
  },
  s10: async (R) => {
    await siap(R, {}, AUTO); await R.segmen('10');
    await R.klik({ css: 'summary', t: 'Cara mendapatkan kode akses' }, { k: 92, w: 'mendapatkan', nama: 'Cara mendapatkan kode akses', muat: async () => { await siapGambar(R); await R.jeda(300); } });
    await R.gulir(gambar('Pengaturan Bisnis'), Y, { k: 93, w: 0, ms: 800 });
    await R.sorot(gambar('Pengaturan Bisnis'), { k: 93, w: 'gambar,', nama: 'gambar panduan', tepi: 2 });
    await R.gulir(bab('Langkah 1'), 330, { k: 94, w: 0, ms: 500 });
    await R.sorot([bab('Langkah 1'), pandu('Buka developers')], { k: 94, w: 'aplikasi', nama: 'Langkah 1', tepi: 5 });
    await R.gulir(gambar('Buat aplikasi, langkah Contoh'), 400, { k: 95, w: 0, ms: 800 });
    await R.sorot(pandu('Contoh penggunaan'), { k: 95, w: 'pesan', nama: 'Kelola pesan & konten', tepi: 4 });
    await R.sorot(gambar('Buat aplikasi, langkah Contoh'), { k: 95, w: 'gambar', nama: 'gambar panduan', tepi: 2 });
    await R.gulir(pandu('pages_show_list'), 360, { k: 96, w: 0, ms: 900 });
    await R.sorot([pandu('instagram_basic'), pandu('pages_read_engagement')], { k: 96, w: 'enam', nama: 'enam izin', tepi: 2 });
    await R.gulir(pandu('Buka menu Terbitkan'), 330, { k: 96, w: 'tabel,', ms: 600 });
    await R.sorot(pandu('Buka menu Terbitkan'), { k: 96, w: 'aplikasinya.', w2: .75, nama: 'Terbitkan', tepi: 4 });
    await R.gulir(bab('Langkah 3'), 330, { k: 97, w: 0, ms: 600 });
    await R.sorot([bab('Langkah 3'), pandu('Buka Pengaturan Bisnis')], { k: 97, w: 'Pengguna', nama: 'Langkah 3', tepi: 5 });
    await R.sorot({ t: /^Pengguna Sistem adalah/ }, { k: 98, w: 'karyawan', nama: 'karyawan khusus', tepi: 5 });
    await R.gulir(pandu('Akun Instagram Pilih'), 400, { k: 99, w: 0, ms: 800 });
    await R.sorot(bab('Langkah 4'), { k: 99, w: 'beri', nama: 'Langkah 4', tepi: 5 });
    await R.sorot(pandu('Halaman Facebook Pilih'), { k: 100, w: 'Halaman', w2: 'Facebook,', nama: 'Halaman Facebook', tepi: 2 });
    await R.sorot([pandu('Akun Instagram Pilih'), pandu('Aplikasi Pilih')], { k: 100, w: 'akun', nama: 'akun Instagram dan aplikasi', tepi: 2 });
    await R.gulir(bab('Langkah 5'), 320, { k: 101, w: 0, ms: 800 });
    await R.sorot(pandu('Di Pengguna sistem, pilih'), { k: 101, w: 'Buat', nama: 'Buat token', tepi: 4 });
    await R.gulir(pandu('Kedaluwarsa token'), Y, { k: 102, w: 0, ms: 500 });
    await R.sorot(pandu('Kedaluwarsa token'), { k: 102, w: 'masa', w2: -.05, nama: 'Jangan pernah', tepi: 4 });
    await R.sorot(pandu('Kedaluwarsa token'), { k: 103, w: '60', nama: '60 hari', tepi: 4 });
    await R.gulir(pandu('Pilih izin'), Y, { k: 104, w: 0, ms: 350 });
    await R.sorot(pandu('Pilih izin'), { k: 104, w: 'izinnya,', nama: 'enam izin', tepi: 4 });
    await R.sorot(pandu('Klik Buat token'), { k: 105, w: 'hanya', nama: 'salin dan tempel', tepi: 4 });
    await R.gulir({ t: /^Kode akses setara kunci/ }, Y, { k: 106, w: 0, ms: 350 });
    await R.sorot({ t: /^Kode akses setara kunci/ }, { k: 106, w: 'kirim', nama: 'jangan dibagikan', tepi: 0 });
  },
  s11: async (R) => {
    await siap(R, {}, AUTO); await R.segmen('11');
    await R.klik({ css: '#ig-kode-akses' }, { k: 107, w: 'akses', nama: 'Kode akses dari Meta', aksi: isi('contoh-bukan-kode-asli-a28') });
    await R.klik(R.btn('Sambungkan'), { k: 108, w: 'Sambungkan,', nama: 'Sambungkan', muat: testid('ig-chooser') });
    await R.gulir(testid('ig-chooser'), Y, { k: 109, w: 0, ms: 350 });
    await R.klik({ css: 'label', t: `@${AKUN}` }, { k: 109, w: 'akun#2', nama: `@${AKUN}` });
    await R.klik({ css: '[data-testid=ig-chooser] button', n: -1 }, { k: 109, w: 'toko', nama: 'Sambungkan', muat: testid('ig-status-card') });
    await R.gulir(testid('ig-status-card'), 330, { k: 110, w: 0, ms: 300 });
    await R.sorot(testid('ig-status-card'), { k: 110, w: 'tulisannya', nama: 'Tersambung', tepi: 0 });
    await R.klik(saklar('Instagram'), { k: 111, w: 'otomatis', nama: 'Posting otomatis ke Instagram', muat: { css: 'button[role=switch][aria-label="Posting otomatis ke Instagram"][aria-checked=true]' } });
    await R.klik(saklar('Facebook'), { k: 112, w: 'saklarnya', nama: 'Posting otomatis ke Facebook', muat: { css: 'button[role=switch][aria-label="Posting otomatis ke Facebook"][aria-checked=true]' } });
    const ket = { t: /^Produk baru yang Anda simpan akan langsung diposting ke Instagram/ };
    await R.sorot(ket, { k: 113, w: 'produk', nama: 'produk baru langsung diposting', tepi: 1 });
    await R.buka('/admin/products'); await R.diam({ k: 114, w: 'produknya', label: 'Daftar Produk' });
    await R.sorot({ t: 'Gamis Nadira', naik: 'kartu' }, { k: 114, w: 'toko', nama: 'produk tampil dan berfoto', tepi: 0 });
    await R.buka(AUTO); await R.diam({ k: 115, w: 'impor', label: 'Posting Otomatis' });
    await R.sorot(R.btn('Ganti kode akses'), { k: 116, w: 'Ganti', w2: 'akses,', nama: 'Ganti kode akses', tepi: 0 });
    await R.sorot(R.btn('Putuskan'), { k: 117, w: 'Putuskan', nama: 'Putuskan', tepi: 0 });
  },
  s12: async (R) => {
    await siap(R, { ig: 'siap', autopost: true, fb: true }, '/admin/products'); await R.segmen('12');
    const kartu = { t: 'Gamis Nadira', naik: 'kartu' }, ig = testid('ig-status'), fb = testid('fb-status'), st = async (o, d) => { Object.assign(R.D, d); await R.buka(EDIT); await ruang(); await taruh(R, { t: /^Postingan Instagram/i }, 330); await R.diam({ tempat: true, ...o }); };
    // Ruang di bawah supaya kartunya selalu berhenti di tempat yang sama walaupun tinggi statusnya berbeda.
    const ruang = () => R.page.evaluate(() => { let e = document.elementFromPoint(3, 400); while (e !== document.body && /, 0\)$/.test(getComputedStyle(e).backgroundColor)) e = e.parentElement; e.style.paddingBottom = '700px'; });
    await R.sorot(kartu, { k: 118, w: 'produk', nama: 'produk lama', tepi: 0 });
    await R.klik({ css: 'a, button', t: 'Edit', dalam: { t: 'Gamis Nadira', naik: 'kartu', lebar: 340 } }, { k: 119, w: 'Edit,', nama: 'Edit', muat: async () => { await R.el({ t: /^Postingan Instagram/i }, 30000); await ruang(); } });
    await R.gulir({ t: /^Postingan Instagram/i }, 330, { k: 119, w: 'cari', ms: 900 });
    await R.sorot(R.btn('Posting ke Instagram'), { k: 120, w: 'Posting', w2: 'Instagram,', nama: 'Posting ke Instagram', tepi: 0 });
    await R.sorot(R.btn('Posting ke Facebook'), { k: 120, w: 'Posting#2', nama: 'Posting ke Facebook', tepi: 0 });
    await R.sorot({ t: 'Belum diposting' }, { k: 122, w: 'Belum', nama: 'Belum diposting', tepi: 5 });
    await st({ k: 123, w: 'Menunggu,', label: 'Menunggu' }, { pos: 'menunggu' });
    await R.sorot({ t: /^Menunggu/ }, { k: 123, w: 'sedang', nama: 'Menunggu', tepi: 5 });
    await st({ k: 124, w: .05, label: 'Sudah di Instagram' }, { pos: 'tayang' });
    await R.sorot({ t: 'Sudah di Instagram', naik: 1 }, { k: 124, w: 'Instagram,', nama: 'Sudah di Instagram', tepi: 2 });
    await st({ k: 125, w: .05, label: 'Gagal' }, { pos: 'gagal' });
    await R.sorot([{ t: 'Gagal' }, { t: /^Foto produk ini tidak bisa/ }], { k: 125, w: 'Gagal,', nama: 'alasan gagal', tepi: 5 });
    await R.klik(R.btn('Coba lagi'), { k: 125, w: 'Coba', nama: 'Coba lagi', aksi: async (h) => { R.D.pos = 'menunggu'; await h.tap(); }, muat: async () => { await R.jeda(1200); } });
    await st({ k: 126, w: .05, label: 'Sudah di Instagram' }, { pos: 'tayang' });
    await R.sorot(R.btn('Posting ulang'), { k: 126, w: 'Klik', nama: 'Posting ulang', tepi: 0 });
  },
  s13: async (R) => {
    await siap(R, { ig: 'siap', autopost: true, fb: true }, AUTO); await R.segmen('13');
    const g = (t) => ({ css: '[data-testid=th-guide] li, [data-testid=th-guide] p', t });
    await R.gulir({ css: '#th-kode-akses' }, Y, { k: 127, w: 0, ms: 700 });
    await R.sorot([{ css: 'h2', t: 'Threads' }, { t: /^Sambungkan akun Threads toko/ }], { k: 127, w: 'kartu', nama: 'Threads', tepi: 6 });
    await R.sorot({ css: '#th-kode-akses' }, { k: 128, w: 'khusus', nama: 'Kode akses Threads', tepi: 0 });
    await R.klik({ css: 'summary', t: 'Cara mendapatkan kode akses Threads' }, { k: 129, w: 'mendapatkan', nama: 'Cara mendapatkan kode akses Threads', muat: async () => { await siapGambar(R, 'th-guide'); await R.jeda(300); } });
    console.log(await R.page.evaluate(() => [...document.querySelectorAll('[data-testid=th-guide] li')].map((e) => e.innerText.slice(0, 90)).join('\n')));
    await R.gulir(g(/publik/i), Y, { k: 130, w: 0, ms: 500 });
    await R.sorot(g(/publik/i), { k: 130, w: 'sama', nama: 'akun sama dan publik', tepi: 5 });
    await R.gulir({ css: '#th-kode-akses' }, 330, { k: 130, w: 'publik.', ms: 450 });
    await R.klik({ css: '#th-kode-akses' }, { k: 131, w: 'kodenya,', nama: 'Kode akses Threads', aksi: isi('contoh-bukan-kode-asli-threads') });
    await R.klik(R.btn('Sambungkan Threads'), { k: 131, w: 'Sambungkan', nama: 'Sambungkan Threads', muat: { css: '#th-topik' } });
    await R.klik(saklar('Threads'), { k: 131, w: 'saklarnya.', nama: 'Posting otomatis ke Threads', muat: { css: 'button[role=switch][aria-label="Posting otomatis ke Threads"][aria-checked=true]' } });
    await R.sorot({ t: /^Kode berlaku sampai/ }, { k: 132, w: 'diperpanjang', nama: 'diperpanjang otomatis', tepi: 3 });
    await R.klik({ css: '#th-topik' }, { k: 133, w: 'Topik', nama: 'Topik Threads' });
    await R.ketik('Gamis Grosir', { k: 133, w: 'Gamis', per: 0.07 });
  },
  s14: async (R) => {
    await siap(R, {}, SM); await R.segmen('14');
    const b = (t) => ({ css: 'li', t });
    await R.klik(menu('Pixel Iklan'), { k: 134, w: 'Iklan.', nama: 'Pixel Iklan', muat: h2('Meta Pixel') });
    await R.sorot(kepala('Lacak hasil iklan'), { k: 135, w: 'bayar', nama: 'Lacak hasil iklan toko ini', tepi: 5 });
    await R.sorot(b(/^Event yang dikirim/), { k: 136, w: 'mencatat', nama: 'yang dicatat', tepi: 5 });
    await R.sorot(b(/^Tanpa data pribadi/), { k: 138, w: 'dikirim', nama: 'tanpa data pribadi', tepi: 5 });
    await R.gulir(ph('1234567890123456'), Y, { k: 139, w: 0, ms: 600 });
    await R.klik(ph('1234567890123456'), { k: 139, w: 'Pixel', nama: 'Meta Pixel ID' });
    await R.ketik('123456789012345', { k: 140, w: 'isinya', per: 0.07 });
    await R.gulir(ph('C1234'), Y, { k: 141, w: 0, ms: 450 });
    await R.klik(ph('C1234'), { k: 141, w: 'Pixel', nama: 'TikTok Pixel ID' });
    await R.ketik('12345', { k: 141, w: 'dari', per: 0.1 });
    await tetap(R);
    await R.sorot({ css: 'p.text-shopee', n: -1 }, { k: 142, w: 'muncul', nama: 'tulisan merah', tepi: 5 });
    await (await R.el(ph('C1234'))).fill(''); await R.diam({ k: 143, w: 'Kosongkan', label: 'dikosongkan', tempat: true });
    await R.gulir(b(/^Pixel hanya berjalan/), Y, { k: 144, w: 0, ms: 600 });
    await R.sorot(b(/^Pixel hanya berjalan/), { k: 144, w: 'tidak', nama: 'tidak di Katalog Pelanggan', tepi: 5 });
  },
  s15: async (R) => {
    await siap(R, { pixel: true }, PX); await taruh(R, ph('C1234'), 330); await R.segmen('15');
    const kuning = { css: 'p', t: /^Kalau GA4 sudah dimuat/ }, uji = ph('TEST12345');
    await R.gulir(ph('GTM-'), 400, { k: 145, w: 0, ms: 600 });
    await R.sorot(ph('G-'), { k: 145, w: 'Google', w2: '4', nama: 'Google Analytics 4', tepi: 0 });
    await R.sorot(ph('GTM-'), { k: 145, w: 'Tag', nama: 'Tag Manager', tepi: 0 });
    await R.gulir(kuning, Y, { k: 146, w: 0, ms: 350 });
    await R.sorot(kuning, { k: 146, w: 'sudah', nama: 'isi salah satu', tepi: 0 });
    await R.sorot(kuning, { k: 147, w: 'dua-duanya', nama: 'bisa dobel', tepi: 0 });
    await R.gulir(h2('Server-side'), 330, { k: 148, w: 0, ms: 500 });
    await R.sorot(kepala('Server-side'), { k: 148, w: 'Server-side.', nama: 'Server-side', tepi: 4 });
    await R.sorot({ css: 'p', t: /^Event pesanan dibuat/ }, { k: 149, w: 'pesanan', nama: 'pesanan tetap tercatat', tepi: 0 });
    await R.gulir(ph('EAAB'), Y, { k: 150, w: 0, ms: 450 });
    await R.sorot(ph('EAAB'), { k: 150, w: 'tempel', nama: 'Access Token', tepi: 0 });
    await R.gulir(uji, Y, { k: 151, w: 0, ms: 300 });
    await R.klik(uji, { k: 151, w: 'kode', nama: 'kode test', aksi: isi('TEST12345') });
    await R.gulir(R.btn('Kirim Event Uji'), Y, { k: 151, w: 'simpan,', ms: 550 });
    await R.klik(R.btn('Kirim Event Uji'), { k: 151, w: 'Event', nama: 'Kirim Event Uji', muat: { t: /Event uji diterima/ } });
    await R.gulir(uji, Y, { k: 152, w: 0, ms: 500 });
    await R.klik(uji, { k: 152, w: 'kosongkan', nama: 'kode test', aksi: isi('') });
    await R.sorot({ css: 'p', t: /^Dari tab Test Events di Events Manager/ }, { k: 153, w: 'pesanan', nama: 'kosongkan lagi', tepi: 4 });
  },
  s16: async (R) => {
    await siap(R, { pixel: true }, PX); await taruh(R, R.btn('Kirim Event Uji'), 330); await R.segmen('16');
    await R.gulir(h2('Link Kampanye'), 320, { k: 154, w: 0, ms: 600 });
    await R.sorot(kepala('Link Kampanye'), { k: 154, w: 'Kampanye.', nama: 'Link Kampanye', tepi: 4 });
    await R.sorot({ t: /^Link ber-penanda/ }, { k: 155, w: 'pengunjung', nama: 'link berpenanda', tepi: 1 });
    await R.sorot([R.btn('Iklan Meta (FB/IG)'), R.btn('QR cetak (brosur/label)'), R.btn('Iklan Google')], { k: 156, w: 'promo', nama: 'pilihan kanal', tepi: 4 });
    await R.klik(R.btn('Status WhatsApp'), { k: 157, w: 'Status', nama: 'Status WhatsApp' });
    await R.gulir(ph('lebaran-2026'), Y, { k: 158, w: 0, ms: 300 });
    await R.klik(ph('lebaran-2026'), { k: 158, w: 'kampanye,', nama: 'Nama kampanye' });
    await R.ketik('promo-januari', { k: 158, w: 'tulis', per: 0.07 });
    await R.sorot(ph('/product/'), { k: 159, w: 'tujuan', nama: 'Halaman tujuan', tepi: 0 });
    await R.gulir(R.btn('Salin Link'), Y, { k: 159, w: 'beranda', ms: 400 });
    await R.klik(R.btn('Salin Link'), { k: 160, w: 'Salin', nama: 'Salin Link', aksi: async (h) => { await R.page.context().grantPermissions(['clipboard-write', 'clipboard-read'], { origin: R.B }).catch(() => {}); await h.tap(); }, muat: { t: /^Tersalin/ } });
    await R.klik(R.btn('Buat QR'), { k: 161, w: 'Buat', nama: 'Buat QR', muat: { css: '[aria-label="QR code link kampanye"]' } });
    await R.gulir({ css: '[aria-label="QR code link kampanye"]' }, 400, { k: 161, w: 'QR.', ms: 400 });
    await R.buka('/admin/laporan'); await taruh(R, { t: /^Laporan Iklan/ }, 400); await R.diam({ k: 162, w: 'menu', label: 'Laporan' });
    await R.sorot({ css: 'a', t: /^Laporan Iklan/ }, { k: 162, w: 'Laporan#2', nama: 'Laporan Iklan', tepi: 0 });
  },
  s17: async (R) => {
    await siap(R, { pixel: true }, PX); await taruh(R, ph('/product/'), 330); await R.segmen('17');
    const S = { css: 'button[role=switch]', n: -1 };
    await R.gulir(S, 400, { k: 163, w: 0, ms: 600 });
    await R.sorot(kepala('Banner Privasi'), { k: 163, w: 'Banner', nama: 'Banner Privasi', tepi: 4 });
    await R.sorot({ t: /^Banner tampil sekali/ }, { k: 164, w: 'pemberitahuan', nama: 'pemberitahuan pixel', tepi: 5 });
    await R.klik(S, { k: 165, w: 'saklarnya,', nama: 'Tampilkan banner privasi', muat: { css: 'textarea' } });
    await R.sorot({ css: 'textarea', n: -1 }, { k: 165, w: 'bawaannya', nama: 'teks bawaan', tepi: 0 });
    await R.gulir(R.btn('Simpan Setelan'), Y, { k: 166, w: 0, ms: 400 });
    await R.klik(R.btn('Simpan Setelan'), { k: 166, w: 'Setelan.', nama: 'Simpan Setelan', muat: { t: /^Setelan pixel tersimpan/ } });
    await R.gulir(0, 0, { k: 167, w: 0, ms: 900 });
    await R.sorot({ t: /^Setelan pixel tersimpan/ }, { k: 167, w: '5', nama: 'aktif sekitar 5 menit', tepi: 0 });
  },
  s18: async (R) => {
    await siap(R, { bio: 'tayang', ig: 'siap' }, SM); await R.segmen('18');
    await R.sorot(menu('Link Bio'), { k: 168, w: 'Link', nama: 'Link Bio', tepi: 0 });
    await R.sorot(menu('Posting Otomatis'), { k: 169, w: 'Posting', nama: 'Posting Otomatis', tepi: 0 });
    await R.sorot(menu('Pixel Iklan'), { k: 170, w: 'Pixel', nama: 'Pixel Iklan', tepi: 0 });
  },
};
