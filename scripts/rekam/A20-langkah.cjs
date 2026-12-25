/**
 * Langkah rekam A20 (Shopee dan TikTok Shop), dijalankan reel.cjs. Semua isi marketplace = tiruan (A20-tiruan.cjs, A20-tiruan-kasir.cjs); tidak ada
 * yang tersimpan di toko contoh dan tidak ada akun marketplace yang tersentuh. Tiap langkah berdiri sendiri, kecuali 04 (lanjutan 03).
 */
const fs = require('fs'), path = require('path');
const T = require('./A20-tiruan.cjs'), kasir = require('./A20-tiruan-kasir.cjs');
const ASET = path.join(__dirname, 'aset/A20'), MP = '/admin/marketplace', EDIT = (tab) => `/admin/products/${T.PROD}/edit?tab=${tab}`;
const SAMAR = fs.readFileSync(path.join(__dirname, 'A01-samarkan.js'), 'utf8').split('\n').filter((b) => !b.includes('xx-xxxx')).join('\n');
/** Pasang tiruan (k = keadaan kasir/TikTok Shop, d = keadaan tab Shopee), lalu buka halamannya. */
const siap = async (R, u, k = {}, d = {}) => { const x = kasir({ foto: `${T.FOTO}produk.jpg`, ...k }); R.K = x.K; R.D = await T(R.page, { ...d, rpc: { ...x.rpc, ...(d.rpc || {}) }, rute: { ...x.rute, ...(d.rute || {}) } }); if (u) { await R.buka(u); await R.jeda(900); await R.tenang(); } };
/** Kartu pesanan Kasir di layar 390 px: label status panjang menimpa tanggalnya, jadi labelnya diturunkan ke baris berikutnya (hanya di rekaman). */
const RAPI = `addEventListener('DOMContentLoaded',()=>{const s=document.createElement('style');s.textContent='main article>div:first-child{flex-wrap:wrap}main article>div:first-child>div:first-child{flex:1 1 225px}main article>div:first-child>div:nth-child(2){align-items:flex-start}';document.head.appendChild(s)})`;
const siapSamar = async (R, ...a) => { await R.page.context().addInitScript({ content: SAMAR }); await R.page.context().addInitScript({ content: RAPI }); await siap(R, ...a); };
const Y = 400, V2 = T.V;
const kartu = (t, n = 0) => ({ t, n, naik: 'kartu' });
const tab = (t) => ({ css: 'button, a', t: new RegExp(`^${t}( \\d+)?$`) });
const mt = (t) => ({ css: 'main a', t: new RegExp(`^${t} ?\\d*$`) });
const sel = (l) => ({ css: `select[aria-label^="${l}"]` });
const isi = (p) => ({ css: `input[placeholder^="${p}"]` });
const baca = async (R, d, y, k, w = 0, ms = 500) => R.gulir(d, y, { k, w, ms });

/**
 * Daftar pilihan `<select>` digambar oleh HP-nya (tidak ikut terpotret), jadi dibuat tiruannya dengan isi pilihan yang sama persis.
 * buka = klik select-nya, lalu pilih = klik salah satu barisnya (nilai aslinya ikut diganti).
 */
const bukaPilihan = async (R, d, o) => R.klik(d, { ...o, muat: { css: '#pilihan li' }, aksi: async (h) => h.evaluate((s) => {
  const e = document.createElement('div'); e.id = 'pilihan'; window.__sel = s;
  e.innerHTML = `<style>#pilihan{position:fixed;inset:0;z-index:2147483647;background:rgba(0,0,0,.52);display:flex;align-items:center;justify-content:center;font-family:Inter,Roboto,sans-serif}#pilihan ul{list-style:none;margin:0;padding:10px 0;width:330px;max-height:560px;background:#fff;border-radius:20px;color:#222126;overflow:hidden}
    #pilihan li{display:flex;align-items:center;gap:12px;padding:13px 20px;font-size:15px;line-height:1.35}#pilihan li i{flex:none;width:18px;height:18px;border-radius:50%;border:2px solid #777}#pilihan li.ya i{border:6px solid #2F5BB7}#pilihan p{margin:0;padding:10px 20px 4px;font-size:12.5px;font-weight:700;color:#666}</style><ul></ul>`;
  const ul = e.querySelector('ul'); let g = null;
  for (const o of s.options) { if (o.parentElement.tagName === 'OPTGROUP' && o.parentElement !== g) { g = o.parentElement; const p = document.createElement('p'); p.textContent = g.label; ul.appendChild(p); } const li = document.createElement('li'); li.className = o.selected ? 'ya' : ''; li.dataset.v = o.value; li.innerHTML = '<i></i><span></span>'; li.querySelector('span').textContent = o.textContent.trim(); ul.appendChild(li); }
  document.body.appendChild(e);
}) });
const pilih = async (R, t, o) => R.klik({ css: '#pilihan li', t }, { ...o, gerak: 'lebur', aksi: async (h) => { await h.evaluate((li) => { const s = window.__sel, v = li.dataset.v; document.getElementById('pilihan').remove(); Object.getOwnPropertyDescriptor(HTMLSelectElement.prototype, 'value').set.call(s, v); s.dispatchEvent(new Event('change', { bubbles: true })); }); await R.jeda(o.tunggu ?? 300); } });
const tautan = (items = [T.ITEM], sumber = 'sku_otomatis') => items.flatMap((it, n) => T.V.map((v, i) => ({ id: T.id(10 + n * 2 + i), variantId: v, itemId: it, modelId: it * 10 + i, sumber })));

const J = (t) => ({ css: 'main button, main a', t: new RegExp(`^${t} ?\\d*$`) }), psn = (n) => ({ t: n, naik: 'kartu' }), SCAN = { css: 'main input[placeholder^="Scan" i]' }, PAKET = (pf, n) => `${MP}/${pf}/${T.id(n)}`;
const BANNER = (t) => ({ css: 'main section', t: new RegExp(`^${t.replace(/\./g, '\\.')}`) }), KU = { css: 'main .min-h-24, main [aria-live], main [role=status]', n: 0 };
const tengah = async (R, d) => { await (await R.el(d)).evaluate((e) => e.scrollIntoView({ inline: 'center', block: 'nearest' })); await R.jeda(300); };
const centang = async (h) => h.evaluate((e) => e.querySelector('input').click());
/** Klik tanpa menggeser halaman (kolom scan yang fokus lagi menarik halaman ke atas). */
const tetap = (R, muat) => async (h) => { const y = await R.page.evaluate(() => scrollY); await h.click(); await R.el(muat); await R.jeda(700); await R.page.evaluate((y) => scrollTo(0, y), y); await R.jeda(200); };
const enter = async (R, muat) => { await R.page.keyboard.press('Enter'); await R.el(muat, 20000); await R.jeda(700); await R.page.waitForFunction(() => !/menunggu terkirim|mengirim…/.test(document.body.innerText), null, { timeout: 15000 }); await R.jeda(300); };
/** Meniru alat scan: kodenya masuk cepat ke kolom scan, lalu Enter; layar sesudahnya dipotret pada waktu `b`. */
const scan = async (R, kode, muat, a, b) => { await (await R.el(SCAN)).focus(); await R.ketik(kode, { ...a, per: .02 }); await enter(R, muat); await R.diam({ ...b, label: `sesudah scan ${kode}`, tempat: true }); };

module.exports = {
  s01: async (R) => {
    await siapSamar(R, MP); await R.segmen('01');
    const dua = [kartu('Pesanan Shopee'), kartu('Pesanan TikTok Shop')];
    await R.sorot(dua, { k: 1, w: 'Shopee', w2: 'Shop,', nama: 'Shopee dan TikTok Shop', tepi: 2 });
    await R.ketuk(R.nav('Produk')); await R.ketuk(tab('Ready Stock')); await R.el('Gamis Aruna'); await R.jeda(800); await R.diam({ k: 1, w: 'stoknya', label: 'daftar Produk' });
    const A = kartu('Gamis Aruna'), stok = { t: 'Stok: 21 pcs' };
    await R.gulir(A, Y, { k: 2, w: 0, ms: 450 });
    await R.sorot(stok, { k: 2, w: 'dikurangi', nama: 'stok', tepi: 5 });
    await R.sorot(A, { k: 3, w: 'ketiganya', nama: 'satu stok', tepi: 0 });
    const pil = (n) => ({ css: 'a', t: 'Tertaut semua', n });
    await R.sorot([pil(0), pil(1)], { k: 4, w: 'Shopee', nama: 'logo Shopee dan TikTok Shop', tepi: 4 });
    await R.sorot(stok, { k: 5, w: 'cara', nama: 'stok', tepi: 5 });
    await R.sorot({ t: 'Edit', naik: 'tombol' }, { k: 6, w: 'tautkan', nama: 'Edit', tepi: 0 });
    await R.buka(MP); await R.diam({ k: 7, w: 'pesanan', label: 'Kasir Marketplace' });
    await R.sorot(dua, { k: 7, w: 'diurus', nama: 'Kasir Marketplace', tepi: 2 });
  },
  s02: async (R) => {
    await siapSamar(R, MP); await R.segmen('02');
    await R.klik(R.nav('Produk'), { k: 8, w: 'Produk', nama: 'Produk', muat: 'Rok Laila' });
    await R.klik(tab('Ready Stock'), { k: 8, w: 'cari', nama: 'Ready Stock', muat: async () => { await R.el('Gamis Aruna'); await R.el({ css: 'a', t: 'Tertaut semua' }); } });
    await R.klik({ t: 'Edit', naik: 'tombol' }, { k: 8, w: 'Edit', nama: 'Edit', muat: 'Bagikan ke WhatsApp' });
    await R.sorot({ css: 'input[value="Gamis Aruna"]' }, { k: 9, w: 'Gamis', w2: 'Aruna', nama: 'Gamis Aruna', tepi: 2 });
    const tb = (t) => ({ css: 'button, a, [role=tab]', t });
    await R.klik(tb('Variasi'), { k: 9, w: 'warna', nama: 'Variasi' });
    await R.gulir(tb('TikTok Shop'), -1, { k: 10, w: 'Geser', ms: 800 });
    await R.sorot([tb('Shopee'), tb('TikTok Shop')], { k: 10, w: 'Shopee', nama: 'tab Shopee dan TikTok Shop', tepi: 2 });
    await R.sorot([tb('Shopee'), tb('TikTok Shop')], { k: 11, w: 'Dua', w2: 'tab', nama: 'dua tab', tepi: 2 });
    await R.sorot({ t: 'Simpan', naik: 'tombol' }, { k: 11, w: 'disimpan', nama: 'Simpan', tepi: 2 });
    await R.sorot([tb('Shopee'), tb('TikTok Shop')], { k: 12, w: 'tabnya', nama: 'dua tab', tepi: 2 });
    await R.sorot(tb('Shopee'), { k: 13, w: 'ready', nama: 'tab Shopee', tepi: 2 });
    await R.klik(tb('Shopee'), { k: 14, w: 'Shopee', nama: 'Shopee', muat: 'Tautan Shopee' });
    await R.sorot(kartu('Tautan Shopee'), { k: 14, w: 'pilih', nama: 'Tautan Shopee', tepi: 0 });
  },
  s03: async (R) => {
    await siapSamar(R, EDIT('shopee'), {}, { ketiga: true }); await R.segmen('03');
    const tambah = R.btn('Tambah produk Shopee'), hasil = async () => { await R.page.keyboard.press('Enter'); await R.el('Gamis Aruna Premium'); }, tb = { css: 'button', t: 'Tambah' }, blk = sel('Variasi Shopee untuk Black'), nvy = sel('Variasi Shopee untuk Navy');
    await R.gulir({ t: 'Produk Shopee yang ditautkan' }, 300, { k: 15, w: 'gamis', ms: 700 });
    await R.sorot(kartu('Produk Shopee yang ditautkan'), { k: 15, w: 'dijual', nama: 'Produk Shopee yang ditautkan', tepi: 0 });
    await R.klik(tambah, { k: 16, w: 'Tambah', nama: 'Tambah produk Shopee' });
    await R.klik(isi('Cari nama atau SKU'), { k: 16, w: 'ketik', nama: 'nama atau SKU' }); await R.ketik('Gamis Aruna', { k: 16, w: 'nama', per: .07 });
    await hasil(); await R.diam({ k: 17, w: .1, label: 'hasil pencarian', tempat: true });
    await R.sorot({ t: 'Gamis Aruna Premium' , naik: 2 }, { k: 17, w: 'produknya', nama: 'Gamis Aruna Premium', tepi: 0 });
    await R.klik(tb, { k: 17, w: 'Tambah', nama: 'Tambah' });
    await R.gulir({ t: 'Varian website' }, 260, { k: 18, w: 'bawahnya', ms: 700 });
    await R.sorot({ t: 'Varian website' }, { k: 18, w: 'Varian', nama: 'Varian website', tepi: 5 });
    await R.sorot([blk, nvy], { k: 18, w: 'pilihan', nama: 'pilihan tiap varian', tepi: 2 });
    await R.klik(R.btn('Cocokkan otomatis lewat SKU'), { k: 19, w: 'Cocokkan', nama: 'Cocokkan otomatis lewat SKU' });
    await R.sorot([blk, nvy], { k: 20, w: 'Black', nama: 'Black dan Navy terisi', tepi: 2 });
    await R.sorot({ t: 'Cocok SKU', n: 0 }, { k: 20, w: 'Cocok', nama: 'Cocok SKU', tepi: 5 });
    const y = await R.page.evaluate(() => scrollY); // SKU Navy di Shopee berbeda: muat ulang dengan keadaan itu di tempat yang sama
    R.D.navyBeda = true; await R.buka(EDIT('shopee')); await R.ketuk(tambah); const h = await R.el(isi('Cari nama atau SKU')); await h.fill('Gamis Aruna'); await hasil(); await R.ketuk(tb); await R.ketuk(R.btn('Cocokkan otomatis lewat SKU')); await R.page.evaluate((y) => scrollTo(0, y), y);
    await R.diam({ k: 21, w: .15, label: 'SKU Navy beda', tempat: true });
    await R.sorot({ t: 'Belum tertaut' }, { k: 21, w: 'SKU-nya', w2: 'beda', nama: 'Belum tertaut', tepi: 5 });
    await bukaPilihan(R, nvy, { k: 21, w: 'pilih', nama: 'pilihan Navy' });
    await pilih(R, /^Navy/, { k: 21, w: 'sesuai', nama: 'Navy' });
    await R.sorot({ t: 'Dipilih manual' }, { k: 22, w: 'Tandanya', nama: 'Dipilih manual', tepi: 5 });
    await bukaPilihan(R, nvy, { k: 23, w: 'Dipakai', nama: 'pilihan Navy' });
    await R.sorot({ css: '#pilihan li', t: /Maroon/ }, { k: 23, w: 'variasi', nama: 'dipakai varian lain', tepi: 0 });
    await pilih(R, /^Navy/, { k: 24, w: 'tertukar', nama: 'Navy' });
    await R.sorot([blk, nvy], { k: 24, w: 'stok', nama: 'pilihan tiap varian', tepi: 2 });
    await R.gulir(R.btn('Simpan tautan'), 520, { k: 25, w: 0, ms: 400 });
    await R.klik(R.btn('Simpan tautan'), { k: 25, w: 'tautan', nama: 'Simpan tautan', muat: 'Ya, simpan' });
    await R.gulir({ t: 'Perubahan stok Shopee' }, 380, { k: 25, w: 'Sebelum', ms: 500 });
    await R.sorot({ t: 'Perubahan stok Shopee', naik: 1 }, { k: 25, w: 'perubahan', nama: 'Perubahan stok Shopee', tepi: 3 });
    await R.sorot({ t: /Black.*5.*12/ }, { k: 26, w: 'Shopee', nama: 'stok 5 jadi 12', tepi: 5 });
    await R.klik(R.btn('Ya, simpan'), { k: 27, w: 'Ya', nama: 'Ya, simpan', muat: /^Tautan disimpan/ });
    await R.gulir({ t: 'Varian website' }, 250, { k: 28, w: 0, ms: 500 });
    await R.sorot({ t: /^Stok website 12/ }, { k: 28, w: 'stok', nama: 'stok website dan Shopee', tepi: 5 });
  },
  s04: async (R) => {
    await R.segmen('04'); const blk = sel('Variasi Shopee untuk Black');
    await R.gulir({ t: 'Samakan SKU di Shopee' }, 330, { k: 29, w: 'Geser', ms: 800 });
    await R.sorot(kartu('Samakan SKU di Shopee'), { k: 29, w: 'Samakan', nama: 'Samakan SKU di Shopee', tepi: 0 });
    await R.klik(R.btn('Lihat SKU yang berbeda'), { k: 30, w: 'berbeda', nama: 'Lihat SKU yang berbeda', muat: 'Samakan 1 SKU' });
    await R.sorot({ css: 'li', t: /^Navy Shopee ARN/ }, { k: 30, w: 'centang', nama: 'SKU Navy', tepi: 0 });
    await R.klik(R.btn('Samakan 1 SKU'), { k: 30, w: 'samakan', nama: 'Samakan 1 SKU', muat: 'Berhasil' });
    await R.gulir({ t: 'Produk Shopee yang ditautkan' }, 280, { k: 31, w: 0, ms: 900 });
    await R.sorot({ t: 'Gamis Aruna Premium', naik: 2 }, { k: 31, w: 'gamis', nama: 'etalase pertama', tepi: 2 });
    const cr = isi('Cari nama atau SKU'); await R.klik(cr, { k: 31, w: 'juga', nama: 'cari produk Shopee' }); await (await R.el(cr)).fill(''); await R.ketik('Aruna Busui', { k: 31, w: 'atau', per: .07 });
    await R.page.keyboard.press('Enter'); await R.jeda(600);
    await R.klik({ css: 'button', t: 'Tambah' }, { k: 32, w: 'kedua', nama: 'Tambah' });
    await R.gulir({ t: 'Tautkan produk Shopee lain' }, 400, { k: 32, w: 'lalu', ms: 600 });
    await R.klik(R.btn('Tautkan produk Shopee lain'), { k: 32, w: 'lain', nama: 'Tautkan produk Shopee lain', muat: sel('Tautkan produk Shopee lain') });
    await bukaPilihan(R, sel('Tautkan produk Shopee lain'), { k: 33, w: .35, nama: 'Pilih produk Shopee' });
    await pilih(R, /Busui · Black/, { k: 33, w: 'satu', nama: 'Gamis Aruna Busui' });
    await R.sorot({ t: /^Satu stok dipakai/, naik: 1 }, { k: 33, w: 'hati-hati', nama: 'satu stok dipakai bersama', tepi: 0 });
    const riw = { css: 'button', t: 'Riwayat' };
    await R.gulir(riw, 420, { k: 34, w: 0, ms: 450 });
    await R.klik(riw, { k: 34, w: 'Riwayat', nama: 'Riwayat', muat: /^Stok dikirim ke Shopee: 12/ });
    await R.sorot({ t: /^Stok dikirim ke Shopee: 12/, naik: 2 }, { k: 34, w: 'variannya', nama: 'riwayat stok', tepi: 3 });
    await R.gulir({ t: 'Segarkan dari Shopee' }, 330, { k: 35, w: 0, ms: 700 });
    await R.klik(R.btn('Segarkan dari Shopee'), { k: 35, w: 'Segarkan', nama: 'Segarkan dari Shopee', muat: /^Data Shopee disegarkan/ });
  },
  s05: async (R) => {
    await siapSamar(R, EDIT('shopee'), {}, { tautan: tautan() }); await R.segmen('05'); const J = 'Jeda Sinkron stok produk ini';
    await R.gulir({ t: J }, 320, { k: 36, w: 'Anda', ms: 800 });
    await R.sorot(kartu(J), { k: 36, w: 'stoknya', nama: J, tepi: 0 });
    await R.klik({ css: 'button', t: J }, { k: 37, w: 'Jeda', nama: J, muat: 'Jeda sekarang' });
    await R.klik(R.btn('Promo / flash sale Shopee'), { k: 37, w: 'alasannya', nama: 'alasan' });
    await R.klik(R.btn('Jeda sekarang'), { k: 37, w: 'sekarang', nama: 'Jeda sekarang', muat: /^Dijeda sejak/ });
    await R.gulir({ t: /^Dijeda sejak/ }, 400, { k: 38, w: 0, ms: 300 });
    await R.sorot({ t: /^Dijeda sejak/ }, { k: 38, w: 'dijeda', nama: 'Dijeda', tepi: 4 });
    await R.klik(R.btn('Lanjutkan Sinkron stok'), { k: 39, w: 'Lanjutkan', nama: 'Lanjutkan Sinkron stok', muat: 'Ya, lanjutkan' });
    await R.sorot({ t: /^Stok yang dikirim saat/, naik: 1 }, { k: 40, w: 'angka', nama: 'stok yang akan dikirim', tepi: 2 });
    await R.klik(R.btn('Ya, lanjutkan'), { k: 40, w: 'Ya', nama: 'Ya, lanjutkan', muat: /^Sinkron stok dilanjutkan/ });
    await R.gulir({ css: 'button', t: 'Lepas tautan' }, 380, { k: 41, w: 0, ms: 500 });
    await R.sorot({ css: 'button', t: 'Lepas tautan' }, { k: 41, w: 'Lepas', nama: 'Lepas tautan', tepi: 2 });
  },
  s06: async (R) => {
    await siapSamar(R, EDIT('shopee')); await R.segmen('06'); const KT = kartu('Kategori Shopee'), PU = kartu('Panduan Ukuran'), sr = { css: 'button', t: 'Fashion Muslim > Pakaian Muslim Wanita > Set Muslim' };
    await R.gulir({ t: 'Kategori Shopee' }, 280, { k: 42, w: 0, ms: 600 });
    await R.sorot(KT, { k: 42, w: 'kartu', nama: 'Kategori Shopee', tepi: 0 });
    await R.sorot({ t: /^Kategori Shopee: Fashion/ }, { k: 43, w: 'terisi', nama: 'kategori terisi', tepi: 4 });
    await R.klik(R.btn('Ubah'), { k: 44, w: 'Ubah', nama: 'Ubah', muat: sr });
    await R.sorot([{ css: 'button', t: 'Fashion Muslim > Pakaian Muslim Wanita > Gamis' }, sr], { k: 44, w: 'saran', nama: 'saran', tepi: 2 });
    await R.sorot({ css: 'input[id^="cari-kategori"]' }, { k: 44, w: 'cari', nama: 'cari sendiri', tepi: 2 });
    await R.klik(sr, { k: 45, w: 'Pilihan', nama: 'Set Muslim', muat: 'Kategori Shopee disimpan.' });
    await R.sorot({ t: /khusus produk ini$/, css: 'p' }, { k: 45, w: 'hanya', nama: 'khusus produk ini', tepi: 4 });
    await R.klik(R.btn('Ubah'), { k: 46, w: 'semula', nama: 'Ubah', muat: 'Pakai kategori website lagi' });
    await R.klik(R.btn('Pakai kategori website lagi'), { k: 46, w: 'lagi', nama: 'Pakai kategori website lagi', muat: /^Produk ini kembali/ });
    await R.gulir({ t: 'Panduan Ukuran' }, 300, { k: 47, w: 0, ms: 500 });
    await R.sorot(PU, { k: 47, w: 'Panduan', nama: 'Panduan Ukuran', tepi: 0 });
    await R.sorot({ t: 'Wajib untuk kategori ini' }, { k: 47, w: 'mewajibkannya', nama: 'Wajib untuk kategori ini', tepi: 5 });
    await R.klik(R.btn('Unggah Panduan Ukuran'), { k: 48, w: 'Ukuran', nama: 'Unggah Panduan Ukuran', aksi: async () => R.page.setInputFiles('input[type=file][accept*="webp"]', path.join(ASET, 'ukuran.jpg')), muat: { css: 'button', t: 'Batal' } });
    await R.sorot({ css: 'img[src^="blob:"]' }, { k: 48, w: 'gambarnya', nama: 'gambarnya', tepi: 2 });
    const smp = { t: 'Simpan', naik: 'tombol', dalam: PU };
    await R.klik(smp, { k: 48, w: 'Simpan', nama: 'Simpan', muat: 'Panduan ukuran disimpan.' });
    await R.sorot(PU, { k: 49, w: 'Gambar', nama: 'Panduan Ukuran tersimpan', tepi: 0 });
    await R.sorot([KT, PU], { k: 50, w: 'Dua', nama: 'dua kartu', tepi: 0 });
  },
  s07: async (R) => {
    const kurang = [{ code: 'sku', text: 'Varian Navy belum punya SKU.' }, { code: 'berat', text: 'Berat produk belum diisi.' }, { code: 'foto', text: 'Minimal ada 1 foto produk.' }];
    await siapSamar(R, EDIT('shopee'), {}, { panduan: `${T.FOTO}ukuran.jpg`, halang: kurang, cekKosong: true }); await R.segmen('07');
    const KB = kartu('Buat di Shopee'), belum = /^belum bisa dibuat di shopee$/i, PR = { t: /^pratinjau$/i }, baris = (t) => ({ t, naik: 1 });
    await R.gulir({ t: 'Buat di Shopee' }, 300, { k: 51, w: 'barangnya', ms: 800 });
    await R.sorot(KB, { k: 52, w: 'Pakai', nama: 'Buat di Shopee', tepi: 0 });
    await R.klik(R.btn('Periksa Kesiapan'), { k: 53, w: 'Kesiapan', nama: 'Periksa Kesiapan', muat: { t: belum } });
    await R.sorot({ t: belum }, { k: 54, w: 'Belum', nama: 'Belum bisa dibuat di Shopee', tepi: 5 });
    const h = ['Varian Navy belum punya SKU.', 'Berat produk belum diisi.', 'Minimal ada 1 foto produk.'];
    await R.sorot({ t: h[0] }, { k: 55, w: 'SKU,', nama: 'SKU', tepi: 4 }); await R.sorot({ t: h[1] }, { k: 55, w: 'berat', nama: 'berat', tepi: 4 }); await R.sorot({ t: h[2] }, { k: 55, w: 'fotonya', nama: 'foto', tepi: 4 });
    R.D.halang = null; await R.klik(R.btn('Periksa Kesiapan'), { k: 56, w: 'lengkap', nama: 'Periksa Kesiapan', muat: PR });
    await R.gulir(PR, 230, { k: 56, w: 'ada', ms: 500 });
    await R.sorot(PR, { k: 56, w: 'Pratinjau', nama: 'Pratinjau', tepi: 5 });
    const S7 = (t, w, o = {}) => R.sorot({ t, naik: 1, ...o }, { k: 57, w, nama: w.replace(/\W/g, ''), tepi: 2 });
    await S7('Kategori Shopee', 'kategori,', { n: -1 }); const hrg = { t: /^harga di shopee ·/i };
    await R.sorot([hrg, { t: /^Navy Rp 168/ }], { k: 57, w: 'harga', nama: 'harga di Shopee', tepi: 2 });
    await S7('Berat & ukuran paket', 'berat,'); await S7('Jasa kirim', 'jasa'); 
    await R.gulir({ t: 'Stok awal' }, 250, { k: 57, w: 'foto,', ms: 350 });
    await R.sorot({ css: 'main img', n: -1 }, { k: 57, w: 'foto,', nama: 'foto', tepi: 2 }); await S7('Stok awal', 'stoknya.');
    await R.sorot({ t: /^Rp 168.000 → Rp 185.000$/ }, { k: 58, w: 'berbeda', nama: 'harga website dan Shopee', tepi: 4 });
    await R.sorot(hrg, { k: 58, w: 'markup', nama: 'markup', tepi: 4 });
    await R.sorot({ t: /^Status awal/ }, { k: 59, w: 'disembunyikan', nama: 'Tersembunyi di Shopee', tepi: 4 });
    const ct = (t) => ({ css: 'label', t: new RegExp(`^${t}`) });
    await R.gulir(ct('Langsung tampilkan'), 380, { k: 60, w: 0, ms: 350 });
    await R.klik(ct('Langsung tampilkan'), { k: 60, w: 'Langsung', nama: 'Langsung tampilkan sesudah dibuat', aksi: async (h) => h.evaluate((e) => e.querySelector('input').click()) });
    const buat = { css: 'button', t: 'Buat di Shopee' }, IJ = R.btn('Izinkan & Jalankan');
    const langkah = [['upload_image', 'Mengunggah foto ke Shopee', '/api/v2/media_space/upload_image', 'foto'], ['add_item', 'Membuat produk di Shopee', '/api/v2/product/add_item', 'mengirim'], ['init_tier_variation', 'Membuat variasi di Shopee', '/api/v2/product/init_tier_variation', 'variasi']];
    R.D.paksa = (b) => { // kiriman ditahan di langkah pertama sampai adegannya terpotret, lalu contoh izin per langkah, lalu selesai
      if (b.action === 'cek') return null; const st = R.D.tahap ?? 0;
      if (st === 'selesai') { R.D.tautan = tautan(); return { status: 'selesai', origin: R.D.asal('selesai', { itemId: T.ITEM, linkResult: { status: 'aktif' } }), pending: null, message: null }; }
      if (b.action === 'izinkan') R.D.tahap = st + 1; const l = langkah[R.D.tahap ?? 0];
      if (!R.D.izinPer) return { status: 'berjalan', origin: R.D.asal('mengirim'), pending: null, message: null, retryInMs: 30000 };
      return { status: 'menunggu_izin', origin: R.D.asal(l[3], { itemId: (R.D.tahap ?? 0) > 1 ? T.ITEM : null, mode: 'langkah' }), pending: { step: l[0], label: l[1], path: l[2], body: {}, hash: 'x' }, message: null };
    };
    await R.klik(buat, { k: 61, w: 'Buat', nama: 'Buat di Shopee', muat: 'Membuat produk di Shopee' });
    await R.gulir({ css: 'ol', t: /Mengunggah foto/ }, 330, { k: 61, w: 'lalu', ms: 350 });
    await R.sorot({ css: 'ol', t: /Mengunggah foto/ }, { k: 61, w: 'tunggu', nama: 'tahapnya', tepi: 4 });
    R.D.izinPer = true; await R.ketuk(R.btn('Lanjutkan')); await R.el(IJ); await R.diam({ k: 62, w: .2, label: 'Izin per langkah', tempat: true });
    await R.sorot({ t: /^Langkah berikutnya/, naik: 1 }, { k: 62, w: 'Izin', nama: 'Izin per langkah', tepi: 0 });
    await R.klik(IJ, { k: 62, w: 'Izinkan', nama: 'Izinkan & Jalankan', muat: { t: /^Langkah berikutnya: Membuat produk/ } });
    R.D.tahap = 'selesai'; await R.ketuk(IJ); await R.el('Lihat produk di Shopee'); await R.jeda(500);
    await R.page.evaluate(() => 0); await R.diam({ k: 63, w: .2, label: 'selesai', tempat: true });
    await R.gulir({ t: 'Varian website' }, 330, { k: 63, w: 'variannya', ms: 550 });
    await R.sorot({ t: 'Cocok SKU', n: 0 }, { k: 63, w: 'tertaut.', nama: 'otomatis tertaut', tepi: 5 });
    await R.gulir({ t: 'Lihat produk di Shopee' }, 380, { k: 64, w: 0, ms: 400 });
    await R.sorot({ css: 'a', t: /^Lihat produk di Shopee/ }, { k: 64, w: 'Lihat', nama: 'Lihat produk di Shopee', tepi: 0 });
  },
  s08: async (R) => {
    await siapSamar(R, EDIT('shopee'), {}, { tautan: tautan() }); const tb = (t) => ({ css: 'button, a, [role=tab]', t }); await R.gulir(tb('TikTok Shop'), -1, { ms: 100 }).catch(() => {}); await R.segmen('08');
    await R.klik(tb('TikTok Shop'), { k: 65, w: 'TikTok', nama: 'TikTok Shop', muat: 'Tautan TikTok Shop' });
    await R.sorot(kartu('Tautan TikTok Shop'), { k: 65, w: 'mirip,', nama: 'Tautan TikTok Shop', tepi: 0 });
    const tambah = R.btn('Tambah produk TikTok Shop');
    await R.gulir(tambah, 360, { k: 66, w: 0, ms: 700 });
    await R.klik(tambah, { k: 66, w: 'Tambah', nama: 'Tambah produk TikTok Shop' });
    const h = await R.el({ css: 'input[placeholder^="Cari"]' }); await h.fill('Gamis Aruna'); await R.page.keyboard.press('Enter'); await R.el('Gamis Aruna Naura Daily'); await R.ketuk({ css: 'button', t: 'Tambah' });
    await R.diam({ k: 67, w: .1, label: 'produk ditambah', tempat: true });
    await R.gulir({ t: 'Varian website' }, 260, { k: 67, w: .15, ms: 400 });
    await R.klik(R.btn('Cocokkan otomatis'), { k: 67, w: 'Cocokkan', nama: 'Cocokkan otomatis', muat: /^Diisi dari nama varian/ });
    await R.sorot({ t: /^Diisi dari nama varian/ }, { k: 67, w: 'nama', nama: 'Diisi dari nama varian', tepi: 4 });
    await R.sorot({ css: 'select', n: -1 }, { k: 68, w: 'periksa', nama: 'periksa dulu', tepi: 2 });
    await R.gulir(R.btn('Simpan tautan'), 480, { k: 68, w: 'dulu,', ms: 300 });
    await R.klik(R.btn('Simpan tautan'), { k: 68, w: 'Simpan', nama: 'Simpan tautan', muat: 'Ya, simpan' });
    await R.ketuk(R.btn('Ya, simpan')); await R.el(/^Tautan disimpan/); await R.jeda(400); const J = 'Jeda Sinkron stok produk ini';
    await R.gulir({ t: J }, 330, { k: 69, w: 0, ms: 600 });
    await R.sorot(kartu(J), { k: 69, w: 'Jeda', nama: J, tepi: 0 });
    await R.klik({ css: 'button', t: J }, { k: 70, w: 'dijeda,', nama: J, muat: 'Jeda sekarang' });
    await R.sorot({ t: /^Selama dijeda, tautan tetap ada/ }, { k: 70, w: 'tidak', nama: 'pesanan tidak memotong stok otomatis', tepi: 4 });
    await R.sorot(R.btn('Jeda sekarang'), { k: 71, w: 'scan', nama: 'Jeda sekarang', tepi: 2 });
    await R.gulir({ t: 'Samakan SKU di TikTok Shop' }, 300, { k: 72, w: 0, ms: 700 });
    await R.klik(R.btn(/^Lihat SKU/), { k: 72, w: 'SKU-nya', nama: 'Samakan SKU', muat: { css: 'input[type=checkbox]', n: -1 } });
    await R.sorot({ css: 'p.bg-amber-50', n: -1 }, { k: 72, w: 'meninjau', nama: 'ditinjau ulang', tepi: 2 });
    await R.sorot([{ css: 'p.bg-amber-50', n: -1 }, { css: 'label', t: /^Saya mengerti/ }], { k: 73, w: 'jangan', nama: 'jangan waktu ramai', tepi: 4 });
  },
  s09: async (R) => {
    await siapSamar(R, EDIT('tiktok'), { ttJudul: 'Gamis Aruna', ttBelumTaut: true, ttLolos: false }); await R.segmen('09'); const PU = kartu('Panduan Ukuran'), judul = { css: 'label', t: /^Judul di TikTok Shop/ }, impor = { css: 'select', n: 0 };
    await R.sorot(kartu('Kategori TikTok Shop'), { k: 74, w: 'kategorinya,', nama: 'Kategori TikTok Shop', tepi: 0 });
    await R.klik(R.btn('Unggah Panduan Ukuran'), { k: 74, w: 'Panduan', nama: 'Unggah Panduan Ukuran', aksi: async () => R.page.setInputFiles('input[type=file][accept*="webp"]', path.join(ASET, 'ukuran.jpg')), muat: { css: 'button', t: 'Batal' } });
    R.D.saatPanduan = () => { R.K.ttPanduan = `${T.FOTO}ukuran.jpg`; }; await R.ketuk({ css: 'button', t: /^Unggah panduan ukuran$/ }); await R.el(/^Dipakai: foto panduan/); await R.jeda(700);
    const inp = { css: 'main label input:not([type=checkbox])' }; await R.gulir(judul, 330, { k: 75, w: 0, ms: 600 });
    await R.sorot(inp, { k: 75, w: 'judulnya.', nama: 'Judul di TikTok Shop', tepi: 2 });
    await R.sorot({ t: /^Minimal 25 karakter/ }, { k: 75, w: 'pendek,', nama: 'Minimal 25 karakter', tepi: 4 });
    await R.ketuk(inp); await (await R.el(inp)).press('End'); await R.jeda(200); await R.diam({ k: 75, w: 'TikTok', label: 'kolom judul', tempat: true }); await R.ketik(' Black Navy', { k: 75, w: 'Shop', per: .03 });
    await bukaPilihan(R, impor, { k: 76, w: 'impor,', nama: 'Barang impor' });
    await R.sorot([{ css: '#pilihan li', n: 1 }, { css: '#pilihan li', n: 2 }], { k: 76, w: 'Ya', nama: 'Ya atau Tidak', tepi: 0 });
    await pilih(R, /^Tidak, bukan/, { k: 76, w: 'sesuai', nama: 'Tidak, bukan barang impor' });
    const PR = { t: /^pratinjau$/i }; await R.gulir(PR, 200, { k: 77, w: 0, ms: 450 });
    await R.sorot(PR, { k: 77, w: 'Pratinjau-nya.', nama: 'Pratinjau', tepi: 4 });
    await R.gulir(R.btn('Periksa lagi'), 470, { k: 77, w: 'Kalau', ms: 450 });
    await R.klik(R.btn('Periksa lagi'), { k: 77, w: 'Periksa', nama: 'Periksa lagi' });
    await R.klik({ css: 'button', t: 'Buat di TikTok Shop' }, { k: 78, w: 'Buat', nama: 'Buat di TikTok Shop', aksi: async (h) => { await h.click(); await R.page.waitForFunction(() => /Mengunggah foto|Mengirim produk/.test(document.body.innerText)); } });
    await R.el('Periksa status', 60000); 
    await R.sorot({ t: /^Sedang ditinjau TikTok Shop/ }, { k: 79, w: 'ditinjau', nama: 'Sedang ditinjau', tepi: 4 });
    R.K.ttLolos = true; await R.klik(R.btn('Periksa status'), { k: 80, w: 'Periksa', nama: 'Periksa status', muat: 'Aktif di TikTok Shop.' });
    await siapSamar(R, EDIT('tiktok'), { ttBelumTaut: true, ttBuat: { state: 'perlu_cek', stateLabel: 'Perlu dicek', active: false, message: 'Jawaban TikTok Shop tidak diterima.', remoteItemKey: null, finishedAt: null, audit: null, zeroVariants: [] } }); await R.el('Lanjutkan');
    await (await R.el(R.btn('Lanjutkan'))).evaluate((h) => scrollBy(0, h.getBoundingClientRect().top - 400)); await R.jeda(400); await R.diam({ k: 81, w: .1, label: 'berhenti di tengah jalan', tempat: true });
    await R.klik(R.btn('Lanjutkan'), { k: 81, w: 'Lanjutkan.', nama: 'Lanjutkan', aksi: async () => {} });
    await R.sorot({ t: /^Lanjutkan aman diulang/ }, { k: 81, w: 'tidak', nama: 'tidak dibuat dua kali', tepi: 4 });
  },
  s10: async (R) => {
    await siapSamar(R, EDIT('shopee'), {}, { tautan: tautan() }); const tb = (t) => ({ css: 'button, a, [role=tab]', t }), ingat = { css: 'div.border-amber-200' };
    await R.ketuk(tb('Variasi')); await R.jeda(700); await R.segmen('10');
    await R.sorot([{ css: 'input[value="Black"]' }, { css: 'input[value="Navy"]' }], { k: 82, w: 'mengubah', nama: 'varian yang tertaut', tepi: 2 });
    await R.klik({ css: 'input[value="Navy"] ~ button, input[value="Navy"] ~ * button', n: -1 }, { k: 83, w: 'dihapus', nama: 'hapus Navy', muat: ingat });
    await R.sorot(ingat, { k: 83, w: 'stoknya', nama: 'peringatan stok jadi nol', tepi: 2 });
    await R.page.goto(`https://contoh.kelolify.com${EDIT('shopee')}`); await R.el('Tautan Shopee'); await R.jeda(900); await R.ketuk(tb('Variasi')); await R.jeda(500); await R.diam({ k: 84, w: .1, label: 'varian dikembalikan', tempat: true });
    await R.klik(tb('Stok'), { k: 84, w: .4, nama: 'Stok' }); const sku = { css: 'input[value="GMSRA1"]' };
    await R.klik(sku, { k: 84, w: 'SKU', nama: 'KODE SKU' }); await R.page.keyboard.press('End'); await R.page.keyboard.press('Backspace'); await R.ketik('7', { k: 84, w: 'diganti,', per: .1 });
    await R.sorot(ingat, { k: 84, w: 'tidak', nama: 'SKU tidak ikut berubah', tepi: 2 });
    await R.klik(tb('Harga'), { k: 85, w: 'Harga', nama: 'Harga' }); const h = { css: 'input[value="168000"]' };
    await R.klik(h, { k: 85, w: 'Kalau', nama: 'HARGA NORMAL' }); await R.page.keyboard.press('Control+A'); await R.page.keyboard.press('Backspace'); await R.ketik('175000', { k: 85, w: 'website', per: .08 });
    await R.sorot(ingat, { k: 86, w: 'peringatan', nama: 'peringatan di form', tepi: 2 });
    await R.sorot({ css: 'button', t: 'Simpan' }, { k: 86, w: 'muncul', nama: 'Simpan', tepi: 2 });
  },
  s11: async (R) => {
    await siapSamar(R, EDIT('shopee'), {}, { tautan: tautan() }); await R.segmen('11');
    await R.klik(R.nav('Produk'), { k: 87, w: 'Produk', nama: 'Produk', muat: 'Rok Laila' });
    await R.klik(tab('Ready Stock'), { k: 87, w: 'Ready', nama: 'Ready Stock', muat: async () => { await R.el('Gamis Aruna'); await R.el({ css: 'a', t: 'Tertaut semua' }); } });
    const baris = (nm) => kartu(nm), pl = (nm, n) => ({ css: 'a[aria-label]', n, dalam: kartu(nm) });
    await R.gulir(kartu('Gamis Aruna'), 330, { k: 88, w: 0, ms: 450 });
    await R.sorot([pl('Gamis Aruna', 0), pl('Gamis Aruna', 1)], { k: 88, w: 'logo', nama: 'logo Shopee dan TikTok Shop', tepi: 4 });
    await R.gulir(kartu('Kerudung Kirana'), 380, { k: 89, w: 0, ms: 600 });
    await R.sorot(kartu('Kerudung Kirana'), { k: 89, w: 'berarti', nama: 'belum ditautkan', tepi: 0 });
    await R.gulir(kartu('Gamis Aruna'), 330, { k: 90, w: 0, ms: 700 });
    const st = (nm, t) => ({ css: 'a', t, dalam: kartu(nm) });
    await R.sorot([pl('Gamis Aruna', 0), pl('Gamis Aruna', 1)], { k: 90, w: 'statusnya.', nama: 'status', tepi: 4 });
    await R.sorot({ css: 'a', t: 'Tertaut semua', n: 0 }, { k: 91, w: 'Tertaut', nama: 'Tertaut semua', tepi: 4 });
    await R.sorot({ css: 'a', t: 'Sebagian', n: 0 }, { k: 92, w: 'Sebagian', nama: 'Sebagian', tepi: 4 });
    await R.gulir(kartu('Gamis Zahra'), 400, { k: 93, w: 0, ms: 450 });
    await R.sorot({ css: 'a', t: 'Dijeda' }, { k: 93, w: 'kuning,', nama: 'Dijeda', tepi: 4 });
    await R.gulir(kartu('Tunik Kirana'), 420, { k: 94, w: 0, ms: 450 });
    await R.sorot({ css: 'a', t: 'Bermasalah', n: 0 }, { k: 94, w: 'merah,', nama: 'Bermasalah', tepi: 4 });
    await R.sorot(kartu('Tunik Kirana'), { k: 95, w: 'variannya', nama: 'produk bermasalah', tepi: 0 });
    await R.klik({ css: 'a', t: 'Bermasalah', n: 0 }, { k: 96, w: 'logo', nama: 'logo Shopee', aksi: async () => R.page.goto(`https://contoh.kelolify.com${EDIT('shopee')}`), muat: 'Tautan Shopee' });
    await R.sorot(kartu('Tautan Shopee'), { k: 96, w: 'tab', nama: 'tab Shopee', tepi: 0 });
    await R.ketuk(R.nav('Produk')); await R.ketuk(tab('Ready Stock')); await R.el('Gamis Aruna'); await R.el({ css: 'a', t: 'Tertaut semua' }); await R.jeda(700); await R.diam({ k: 97, w: .1, label: 'daftar Produk' });
    const sr = (n) => ({ css: 'label:has(select[aria-label])', n }), sh = { css: 'select[aria-label*="Shopee"]' };
    await R.gulir({ css: 'button', t: 'Terbaru' }, 330, { k: 97, w: .25, ms: 350 });
    await R.sorot([sr(0), sr(1)], { k: 97, w: 'logo,', nama: 'saringan logo', tepi: 4 });
    await bukaPilihan(R, sh, { k: 98, w: 'logo', nama: 'logo Shopee' });
    await pilih(R, 'Belum tertaut', { k: 98, w: 'Belum', nama: 'Belum tertaut', tunggu: 1500 });
    await R.sorot({ css: 'label:has(select[aria-label*="Shopee"])' }, { k: 99, w: 0, nama: 'Belum tertaut', tepi: 4 });
    await R.sorot(kartu('Kerudung Kirana'), { k: 99, w: 'belum', nama: 'belum ditautkan ke Shopee', tepi: 0 });
    await bukaPilihan(R, sh, { k: 100, w: 'Pilih', nama: 'logo Shopee' });
    await pilih(R, 'Bermasalah', { k: 100, w: 'Bermasalah', nama: 'Bermasalah', tunggu: 1500 });
    await R.sorot([kartu('Tunik Kirana'), kartu('Gamis Zahira')], { k: 100, w: 'semua', nama: 'yang perlu diperbaiki', tepi: 0 });
  },
  s12: async (R) => {
    await siapSamar(R, '/admin/products'); await R.ketuk(tab('Ready Stock')); await R.el('Gamis Aruna'); await R.el({ css: 'a', t: 'Tertaut semua' }); await R.page.evaluate(() => scrollTo(0, 260)); await R.segmen('12');
    await R.sorot([{ css: 'a', t: 'Tertaut semua', n: 0 }, { css: 'a', t: 'Tertaut semua', n: 1 }], { k: 101, w: 'tertaut.', nama: 'sudah tertaut', tepi: 4 });
    await R.klik(R.nav('Akun'), { k: 102, w: 'Akun,', nama: 'Akun', muat: 'Akun Saya' }); const KM = { css: 'a', t: /^Kasir Marketplace/ };
    await R.gulir(KM, 400, { k: 102, w: 'geser', ms: 700 });
    await R.sorot({ t: /^Penjualan & Pembelian$/i }, { k: 102, w: 'Penjualan', nama: 'Penjualan & Pembelian', tepi: 5 });
    await R.klik(KM, { k: 102, w: 'Kasir', nama: 'Kasir Marketplace', muat: 'Shopee Reguler' });
    await R.sorot({ ...mt('Scan Pesanan'), naik: 1 }, { k: 103, w: 'delapan', nama: 'delapan tab', tepi: 0 });
    await R.sorot(mt('Scan Pesanan'), { k: 104, w: 'Scan', nama: 'Scan Pesanan', tepi: 2 });
    await R.sorot(mt('Pesanan Shopee'), { k: 105, w: .05, nama: 'Pesanan Shopee', tepi: 2 });
    await R.gulir(mt('Pesanan TikTok Shop'), -1, { k: 105, w: 'dan', ms: 350 });
    await R.sorot(mt('Pesanan TikTok Shop'), { k: 105, w: 'TikTok', nama: 'Pesanan TikTok Shop', tepi: 2 });
    await R.gulir(mt('Retur'), -1, { k: 106, w: 0, ms: 450 });
    await R.sorot(mt('Input Biaya'), { k: 106, w: 'Input', nama: 'Input Biaya', tepi: 2 });
    await R.sorot(mt('Retur'), { k: 107, w: 'Retur', nama: 'Retur', tepi: 2 });
    await R.gulir(mt('Laporan'), -1, { k: 107, w: 'kembali,', ms: 400 });
    await R.sorot(mt('Saldo'), { k: 107, w: 'Saldo', nama: 'Saldo', tepi: 2 });
    await R.sorot(mt('Laporan'), { k: 108, w: 'Laporan', nama: 'Laporan', tepi: 2 });
    await R.sorot(mt('Toko'), { k: 108, w: 'Toko', nama: 'Toko', tepi: 2 });
    await R.gulir(mt('Scan Pesanan'), -1, { k: 109, w: 0, ms: 600 });
    await R.sorot({ css: 'main a span', t: '12' }, { k: 109, w: 'Angka', nama: 'angka di tab', tepi: 4 });
    await R.sorot([kartu('Pesanan Shopee'), kartu('Pesanan TikTok Shop')], { k: 109, w: 'perlu', nama: 'yang perlu dikerjakan', tepi: 0 });
  },
  s13: async (R) => {
    await siapSamar(R, MP); await R.segmen('13'); const J = (t) => ({ css: 'main button, main a', t: new RegExp(`^${t} ?\\d*$`) }), psn = (n) => ({ t: n, naik: 'kartu' });
    await R.klik(mt('Pesanan Shopee'), { k: 110, w: 'Pesanan', nama: 'Pesanan Shopee', muat: '261225KR10MN20' });
    await R.gulir(psn('261224JK90LM12'), 520, { k: 111, w: 0, ms: 500 });
    await R.sorot(psn('261224JK90LM12'), { k: 111, w: 'muncul', nama: 'pesanan siap dikirim', tepi: 0 });
    await R.sorot({ ...J('Perlu dikemas'), naik: 1 }, { k: 112, w: 'lima', nama: 'lima bagian', tepi: 2 });
    await R.sorot(J('Perlu dikemas'), { k: 112, w: 'Perlu', nama: 'Perlu dikemas', tepi: 2 });
    await R.klik(J('Sudah dikemas'), { k: 113, w: 'Sudah', nama: 'Sudah dikemas', muat: '261225ST78UV90' });
    await R.gulir(J('Dibatalkan'), -1, { k: 114, w: 0, ms: 450 });
    await R.sorot(J('Dikirim/Selesai'), { k: 114, w: 'Dikirim/Selesai', nama: 'Dikirim/Selesai', tepi: 2 });
    await R.sorot(J('Dibatalkan'), { k: 114, w: 'Dibatalkan.', nama: 'Dibatalkan', tepi: 2 });
    await R.klik(J('Perlu perhatian'), { k: 115, w: 'Perlu', nama: 'Perlu perhatian', muat: '261225KR10MN20' });
    await R.gulir(J('Perlu dikemas'), -1, { k: 115, w: 'kita', ms: 400 });
    await R.klik(J('Perlu dikemas'), { k: 116, w: 0, nama: 'Perlu dikemas', muat: '261225AB12CD34' });
    await R.sorot({ t: '261225EF56GH78' }, { k: 116, w: 'nomor', nama: 'nomor pesanan', tepi: 4 });
    await R.sorot({ t: /^Resi SPXID05612255678/ }, { k: 116, w: 'resi,', nama: 'resi dan jumlah barang', tepi: 4 });
    await R.sorot({ t: /^Kirim sebelum/, n: 1 }, { k: 116, w: 'batas', nama: 'batas kirim', tepi: 4 });
    await R.sorot({ t: /^Kirim sebelum/, n: 1 }, { k: 117, w: 'kuning', nama: 'kuning, hampir habis', tepi: 4 });
    await R.sorot({ t: /^Kirim sebelum/, n: 0 }, { k: 117, w: 'Merah', nama: 'merah, sudah lewat', tepi: 4 });
    await R.sorot([psn('261224JK90LM12'), psn('261225EF56GH78')], { k: 118, w: 'merah', nama: 'dikerjakan lebih dulu', tepi: 0 });
    const cr = { css: 'main input[placeholder^="Cari No"]' }; await R.klik(cr, { k: 119, w: 'Ketik', nama: 'Cari' }); await R.ketik('261225AB12CD34', { k: 119, w: 'nomor', per: .05 });
    await R.klik({ css: 'main button', t: 'Cari' }, { k: 119, w: 'nama', nama: 'Cari' });
  },
  s14: async (R) => {
    await siapSamar(R, MP + '/shopee'); if (await R.page.evaluate(() => [...document.querySelectorAll('main label')].find((l) => l.innerText.trim() === 'Ketik').querySelector('input').checked)) await centang(await R.el({ css: 'main label', t: 'Ketik' })); await R.jeda(400); await R.segmen('14'); const A = psn('261225AB12CD34'), isiP = kartu('Isi pesanan');
    await R.gulir(A, 470, { k: 120, w: 0, ms: 600 });
    await R.sorot(A, { k: 120, w: 'pesanan', nama: 'pesanan dua gamis', tepi: 0 });
    await R.sorot({ t: /^Resi SPXID05612251234/ }, { k: 121, w: 'label', nama: 'resi di label', tepi: 4 });
    await R.gulir(SCAN, 262, { k: 122, w: 0, ms: 450 });
    await R.sorot(SCAN, { k: 122, w: 'scan', nama: 'kolom scan', tepi: 0 });
    await R.sorot(R.btn('Kamera'), { k: 123, w: 'Kamera,', nama: 'Kamera', tepi: 0 });
    await R.klik({ css: 'main label', t: 'Ketik' }, { k: 123, w: 'Ketik', nama: 'Ketik', aksi: centang });
    await R.ketuk(SCAN); await R.ketik('261225AB12CD34', { k: 123, w: 'mengetik', per: .06 });
    await enter(R, 'Isi pesanan'); await R.diam({ k: 124, w: .1, label: 'pesanan terbuka' });
    await R.sorot(isiP, { k: 124, w: 'lengkap', nama: 'isi pesanan', tepi: 0 });
    await R.sorot(SCAN, { k: 125, w: 'scan', nama: 'scan label SKU', tepi: 0 });
    await scan(R, 'GMSRA1', '1/2 pcs', { k: 125, w: 'tiap' }, { k: 125, w: 'satu#2' });
    await scan(R, 'GMSRA2', 'Semua barang lengkap', { k: 126, w: .1 }, { k: 126, w: 'dari' });
    await R.sorot({ t: '2/2 pcs', n: -1 }, { k: 126, w: '2', nama: '2 dari 2 pcs', tepi: 4 });
    await R.sorot({ t: 'Semua barang lengkap', naik: 'kartu' }, { k: 127, w: 'Semua', nama: 'Semua barang lengkap', tepi: 0 });
    await R.klik({ css: 'button', t: 'Selesai Dikemas' }, { k: 127, w: 'Selesai', nama: 'Selesai Dikemas', muat: /^Foto Paket/ }); await R.page.evaluate(() => scrollTo(0, 0));
    await R.diam({ k: 128, w: .1, label: 'sudah dikemas', tempat: true });
    await R.sorot(BANNER('Sudah dikemas.'), { k: 128, w: 'Sudah', nama: 'Sudah dikemas', tepi: 0 });
    await R.sorot({ t: /^Sari Wijaya, / }, { k: 128, w: 'siapa', nama: 'yang mengemas', tepi: 4 });
    await R.gulir(isiP, 430, { k: 129, w: 0, ms: 450 });
    await R.sorot(isiP, { k: 129, w: 'mencocokkan', nama: 'isi paket cocok', tepi: 0 });
  },
  s15: async (R) => {
    await siapSamar(R, PAKET('shopee', 100)); await R.el('Isi pesanan'); await R.segmen('15');
    await R.sorot(kartu('Isi pesanan'), { k: 130, w: 'salah', nama: 'isi pesanan', tepi: 0 });
    await scan(R, 'KHMNR2', 'Bukan isi pesanan ini', { k: 130, w: 'dari' }, { k: 131, w: .1 });
    await R.sorot({ t: 'Bukan isi pesanan ini', naik: 'kartu' }, { k: 131, w: 'Bukan', nama: 'Bukan isi pesanan ini', tepi: 0 });
    await scan(R, 'GMSRA1', '1/2 pcs', { k: 131, w: 'barangnya' }, { k: 131, w: 'ke' });
    await scan(R, 'GMSRA1', 'Jumlahnya sudah cukup', { k: 132, w: .1 }, { k: 132, w: 'muncul' });
    await R.sorot({ t: 'Jumlahnya sudah cukup', naik: 'kartu' }, { k: 132, w: 'Jumlahnya', nama: 'Jumlahnya sudah cukup', tepi: 0 });
    await R.sorot({ t: '1/2 pcs', n: -1 }, { k: 133, w: 'tidak', nama: 'tetap 1 dari 2 pcs', tepi: 4 });
    const bt = R.btn('Batalkan Scan Terakhir'); await R.gulir(bt, 560, { k: 133, w: 'tinggal', ms: 500 });
    await R.klik(bt, { k: 134, w: 'Batalkan', nama: 'Batalkan Scan Terakhir', muat: '0/2 pcs' });
    await R.klik(R.btn('Ulang Scan'), { k: 135, w: 'Ulang', nama: 'Ulang Scan', muat: { css: '[role=dialog]' } });
    await R.ketuk({ css: '[role=dialog] button', t: 'Ulang Scan' });
    await R.buka(PAKET('shopee', 104)); await R.el('Batalkan Kemas'); await R.diam({ k: 136, w: .1, label: 'paket yang sudah dikemas' });
    const bk = R.btn('Batalkan Kemas'); await R.gulir(bk, 480, { k: 136, w: 'tapi', ms: 450 });
    await R.klik(bk, { k: 136, w: 'Batalkan', nama: 'Batalkan Kemas', muat: { css: '[role=dialog]' } });
    await R.klik({ css: '[role=dialog] button', t: 'Batalkan Kemas' }, { k: 137, w: .15, nama: 'Batalkan Kemas', muat: 'Selesai Dikemas' }); await R.page.evaluate(() => scrollTo(0, 0));
    await R.diam({ k: 137, w: 'kembali', label: 'belum dikemas', tempat: true });
    await R.sorot({ t: 'Kemas dibatalkan', naik: 'kartu' }, { k: 137, w: 'Perlu', nama: 'kembali ke Perlu dikemas', tepi: 0 });
    await R.sorot(R.btn('Ulang Scan'), { k: 137, w: 'scan', nama: 'Ulang Scan', tepi: 2 });
  },
  s16: async (R) => {
    await siapSamar(R, PAKET('shopee', 104), { chatB: false }); await R.el(/^Foto Paket/); await R.segmen('16'); const F = { t: /^Foto Paket/ };
    await R.gulir(F, 330, { k: 138, w: 0, ms: 600 });
    await R.sorot({ t: /^Foto Paket/, naik: 'kartu' }, { k: 138, w: 'Foto', nama: 'Foto Paket', tepi: 0 });
    const foto = async () => { await R.page.setInputFiles('input[type=file]', path.join(ASET, 'paket.jpg')); await R.el('Kirim ke Pembeli', 20000); await R.jeda(900); };
    await R.klik(R.btn('Ambil Foto'), { k: 139, w: 'Ambil', nama: 'Ambil Foto', aksi: async () => {} });
    await R.klik(R.btn('Galeri'), { k: 139, w: 'Galeri.', nama: 'Galeri', aksi: foto });
    await R.sorot({ css: 'main img[alt^="Foto paket"]' }, { k: 140, w: 'bukti', nama: 'bukti isi paket', tepi: 4 });
    const kb = { css: 'main button', t: 'Kirim ke Pembeli' }; await R.gulir(kb, 330, { k: 141, w: 0, ms: 450 });
    await R.klik(kb, { k: 141, w: 'dikirim', nama: 'Kirim ke Pembeli', muat: 'Simpan Foto & Salin Pesan' });
    const sf = R.btn('Simpan Foto & Salin Pesan'); await R.gulir(sf, 470, { k: 142, w: 0, ms: 400 });
    await R.klik(sf, { k: 142, w: 'Simpan', nama: 'Simpan Foto & Salin Pesan', aksi: async () => {} });
    await R.sorot({ t: 'Buka di Shopee', naik: 'tombol' }, { k: 142, w: 'Buka', nama: 'Buka di Shopee', tepi: 2 });
    await R.sorot({ t: /^Buka Shopee, lalu cari pembeli/ }, { k: 143, w: 'Cari', nama: 'cari pembelinya', tepi: 4 });
    await R.sorot({ t: /^Tempel pesan dan lampirkan/ }, { k: 143, w: 'tempel', nama: 'tempel pesan, lampirkan foto', tepi: 4 });
    await siapSamar(R, PAKET('shopee', 104), { chatB: true }); await R.el(/^Foto Paket/); await foto(); await R.ketuk(kb); await R.el('Kirim lewat Shopee Chat'); const ch = R.btn('Kirim lewat Shopee Chat');
    await (await R.el(ch)).evaluate((h) => scrollBy(0, h.getBoundingClientRect().top - 420)); await R.jeda(300); await R.diam({ k: 144, w: .1, label: 'Shopee Chat', tempat: true });
    await R.sorot(ch, { k: 144, w: 'Kirim', nama: 'Kirim lewat Shopee Chat', tepi: 2 });
  },
  s17: async (R) => {
    await siapSamar(R, MP + '/shopee'); await tengah(R, mt('Pesanan TikTok Shop')); await R.segmen('17'); const A = psn('580123456789012345');
    await R.klik(mt('Pesanan TikTok Shop'), { k: 145, w: 'Pesanan', nama: 'Pesanan TikTok Shop', muat: '580123456789012345' });
    await R.sorot({ ...J('Perlu dikemas'), naik: 1 }, { k: 146, w: 'Bagian', nama: 'bagian yang sama', tepi: 0 });
    await R.sorot(SCAN, { k: 147, w: 'di-scan', nama: 'scan ID Pesanan atau resi', tepi: 0 });
    await R.gulir({ t: '580123456789012345' }, 430, { k: 147, w: 'ID', ms: 400 });
    await R.sorot({ t: '580123456789012345' }, { k: 147, w: 'Pesanan', nama: 'ID Pesanan', tepi: 4 });
    await R.sorot({ t: /^Atur pengiriman dan cetak label/ }, { k: 148, w: 'cetak', nama: 'cetak label di TikTok Shop', tepi: 4 });
    await R.klik(A, { k: 149, w: .4, nama: 'buka pesanan', muat: 'Isi pesanan' });
    await R.sorot(kartu('Isi pesanan'), { k: 149, w: 'isi', nama: 'scan isi paket', tepi: 0 });
  },
  s18: async (R) => {
    await siapSamar(R, MP + '/shopee'); await R.ketuk(J('Perlu perhatian')); await R.el('261225KR10MN20'); await R.page.evaluate(() => scrollTo(0, 0)); await R.jeda(400); await R.segmen('18');
    await R.sorot(J('Perlu perhatian'), { k: 150, w: 'batal?', nama: 'Perlu perhatian', tepi: 2 });
    const M = psn('261225KR10MN20'); await R.gulir(M, 430, { k: 150, w: 'tiga', ms: 450 });
    await R.sorot({ t: 'Pembeli minta batal' }, { k: 151, w: 'Pembeli', nama: 'Pembeli minta batal', tepi: 5 });
    await R.klik(M, { k: 152, w: .3, nama: 'buka pesanan', muat: 'Pembeli minta batal.' });
    await R.sorot(BANNER('Pembeli minta batal.'), { k: 152, w: 'pembatalannya', nama: 'tunggu keputusannya', tepi: 0 });
    await R.buka(PAKET('shopee', 107)); await R.el('Pesanan dibatalkan pembeli. Jangan dikirim.'); await R.diam({ k: 153, w: .1, label: 'batal sebelum dikemas' });
    const D = BANNER('Pesanan dibatalkan pembeli. Jangan dikirim.');
    await R.sorot(D, { k: 153, w: 'batal', nama: 'batal sebelum dikemas', tepi: 0 });
    await R.sorot(kartu('Isi pesanan'), { k: 154, w: 'kembalikan', nama: 'kembalikan ke rak', tepi: 0 });
    await R.buka(MP + '/shopee'); await R.ketuk(J('Perlu perhatian')); const P = psn('261224PS30TU40'); await (await R.el(P)).evaluate((h) => scrollBy(0, h.getBoundingClientRect().top - 330)); await R.jeda(300); await R.diam({ k: 155, w: .1, label: 'Perlu perhatian' });
    await R.sorot({ t: /^Batal, stok belum kembali/ }, { k: 155, w: 'Batal,', nama: 'Batal, stok belum kembali', tepi: 5 });
    await R.klik(P, { k: 156, w: 'paketnya,', nama: 'buka pesanan', muat: 'Buka di Kasir Marketplace' });
    await R.klik(R.btn('Buka di Kasir Marketplace'), { k: 156, w: 'Buka', nama: 'Buka di Kasir Marketplace', muat: /^Hasil cari/ });
    const B = { css: 'main article button', t: 'Batal' }; await (await R.el(B)).evaluate((h) => scrollBy(0, h.getBoundingClientRect().top - 470)); await R.jeda(300); await R.diam({ k: 156, w: 'Marketplace.', label: 'kartu pesanan', tempat: true });
    await R.klik(B, { k: 157, w: 'Batal', nama: 'Batal', muat: 'Batalkan pesanan ini?' });
    await R.klik(R.btn('Batalkan Pesanan'), { k: 157, w: 'Batalkan', nama: 'Batalkan Pesanan', muat: /stok sudah kembali/ });
    await R.sorot({ t: /stok sudah kembali/ }, { k: 158, w: 'kembali', nama: 'stok sudah kembali', tepi: 4 });
    await R.gulir(mt('Retur'), 97, { k: 159, w: 0, ms: 500 });
    await R.gulir(mt('Retur'), -1, { k: 159, w: 'jangan', ms: 500 });
    await R.klik(mt('Retur'), { k: 160, w: 'Retur.', nama: 'Retur', muat: 'Retur Shopee' });
  },
  s19: async (R) => {
    await siapSamar(R, MP + '/shopee'); await R.ketuk(J('Perlu perhatian')); await R.el('261225VB50NM60'); await R.page.evaluate(() => scrollTo(0, 0)); await R.jeda(400); await R.segmen('19'); const L = (t) => ({ css: 'main li *, main a *', t: new RegExp(`^${t}`), n: -1 });
    await R.sorot(J('Perlu perhatian'), { k: 161, w: 'Perlu', nama: 'Perlu perhatian', tepi: 2 });
    await R.gulir(psn('261225VB50NM60'), 380, { k: 162, w: 0, ms: 450 });
    await R.sorot(L('Ada barang belum tertaut'), { k: 162, w: 'barang', nama: 'Ada barang belum tertaut', tepi: 5 });
    await R.sorot(L('Stok belum dipotong'), { k: 163, w: 'belum', nama: 'Stok belum dipotong', tepi: 5 });
    await R.klik(psn('261225GH70JK80'), { k: 164, w: 'dua', nama: 'buka pesanan', muat: 'Catat di Scan Pesanan' });
    await R.sorot(R.btn('Catat di Scan Pesanan'), { k: 164, w: 'Scan', nama: 'Catat di Scan Pesanan', tepi: 2 });
    await R.sorot(kartu('Isi pesanan'), { k: 165, w: 'tautkan', nama: 'tautkan produknya', tepi: 0 });
    await R.buka(MP + '/shopee'); await R.ketuk(J('Perlu perhatian')); const Q = psn('261225QW90ER10'); await (await R.el(Q)).evaluate((h) => scrollBy(0, h.getBoundingClientRect().top - 330)); await R.jeda(300); await R.diam({ k: 166, w: .1, label: 'Perlu perhatian' });
    await R.sorot(L('Stok jadi minus'), { k: 166, w: 'minus', nama: 'Stok jadi minus', tepi: 5 });
    await R.sorot(Q, { k: 167, w: 'Hitung', nama: 'hitung barangnya', tepi: 0 });
    await R.buka(MP + '/tiktok'); await R.ketuk(J('Perlu perhatian')); await R.el('580123456789011111'); const ke = (sn, y = 330) => R.el(psn(sn)).then((h) => h.evaluate((h, y) => scrollBy(0, h.getBoundingClientRect().top - y), y)); await ke('580123456789033333', 250); await R.jeda(400); await R.diam({ k: 168, w: .1, label: 'Pesanan TikTok Shop' });
    await R.sorot(L('Sebagian barang dibatalkan'), { k: 168, w: 'Sebagian', nama: 'Sebagian barang dibatalkan', tepi: 5 });
    await R.sorot(psn('580123456789011111'), { k: 169, w: 'batal,', nama: 'jangan kemas yang batal', tepi: 0 });
    await R.gulir(L('Koneksi diputus'), 480, { k: 170, w: 0, ms: 450 });
    await R.sorot(L('Koneksi diputus'), { k: 170, w: 'diputus', nama: 'Koneksi diputus', tepi: 5 });
    await R.sorot(psn('580123456789022222'), { k: 171, w: 'statusnya', nama: 'cek statusnya', tepi: 0 });
    await R.gulir(L('Dibuat saat terputus'), 330, { k: 172, w: 0, ms: 450 });
    await R.sorot(L('Dibuat saat terputus'), { k: 172, w: 'saat', nama: 'Dibuat saat terputus', tepi: 5 });
    await R.sorot(L('Stok disisihkan'), { k: 173, w: 'disisihkan', nama: 'Stok disisihkan', tepi: 5 });
    await R.gulir(L('Status belum dikenali'), 480, { k: 174, w: 0, ms: 450 });
    await R.sorot(L('Status belum dikenali'), { k: 174, w: 'belum', nama: 'Status belum dikenali', tepi: 5 });
  },
  s20: async (R) => {
    await siapSamar(R, MP + '/shopee'); await R.segmen('20'); const SK = SCAN, jenis = [R.btn('Shopee Reguler'), { css: 'main button', t: /^TikTok Shop$/ }];
    await R.klik(mt('Scan Pesanan'), { k: 175, w: 'Scan', nama: 'Scan Pesanan', muat: 'Shopee Reguler' });
    await R.sorot(jenis, { k: 176, w: 'jenisnya:', nama: 'jenis pesanan', tepi: 0 });
    await R.klik(R.btn('Shopee Reguler'), { k: 176, w: 'Shopee', nama: 'Shopee Reguler' });
    await R.sorot({ css: 'main button', t: /Instan/ }, { k: 176, w: 'Instan/Kilat,', nama: 'Shopee Instan/Kilat', tepi: 0 });
    await scan(R, '261225SC21AN34', 'Pesanan Shopee dibuka', { k: 177, w: .1 }, { k: 177, w: 'pesanannya,' });
    await scan(R, 'GMSRA1', { t: /^1 pcs di pesanan ini/ }, { k: 177, w: 'lalu' }, { k: 177, w: 'label' });
    await scan(R, 'GMSRA2', { css: 'main li', t: /Gamis Aruna · Navy/ }, { k: 177, w: 'SKU' }, { k: 177, w: 'barang.' });
    const plus = { css: 'main button[aria-label="Tambah 1 pcs"]' }, min = { css: 'main button[aria-label="Kurangi 1 pcs"]' }, SP = R.btn('Simpan Pesanan');
    await R.gulir(SP, 560, { k: 178, w: 0, ms: 450 });
    await R.klik(plus, { k: 178, w: 'tambah', nama: 'tambah' }); await R.klik(min, { k: 178, w: 'kurang.', nama: 'kurang' });
    await R.klik(SP, { k: 179, w: 'Simpan', nama: 'Simpan Pesanan', aksi: async (h) => { await h.click(); await R.el('261225SC21AN34'); await R.jeda(700); await R.page.evaluate(() => scrollTo(0, 0)); } });
    await R.diam({ k: 179, w: 'Di', label: 'pesanan tersimpan', tempat: true }); await R.sorot(KU, { k: 179, w: 'stoknya', nama: 'tersimpan', tepi: 0 });
    await scan(R, '261225SC56AN78', 'Pesanan Shopee dibuka', { k: 180, w: .1 }, { k: 180, w: 'tinggal' });
    await scan(R, 'GMSRA1', { t: /^1 pcs di pesanan ini/ }, { k: 180, w: 'di-scan.' }, { k: 180, w: 'Yang' });
    const nt = { t: /^Scan No\. Pesanan berikutnya atau/ }; await R.gulir(nt, 600, { k: 180, w: 'tadi', ms: 300 }); await R.sorot(nt, { k: 180, w: 'otomatis', nama: 'otomatis tersimpan', tepi: 4 });
    const dn = { css: 'main label', t: /^Dana Diterima \(boleh kosong\)/ }; await R.sorot(dn, { k: 181, w: 'Dana', nama: 'Dana Diterima', tepi: 2 });
    await R.gulir(0, 0, { k: 181, w: 'boleh#2', ms: 400 });
    await scan(R, '261225NP34QR56', 'Isi pesanan', { k: 182, w: .3 }, { k: 182, w: 'Anda' });
    await R.sorot({ t: '261225NP34QR56', naik: 'kartu' }, { k: 182, w: 'diarahkan', nama: 'halaman pesanannya', tepi: 0 });
  },
  s21: async (R) => {
    await siapSamar(R, MP); await R.segmen('21'); const A = { css: 'main article', n: 0 };
    await R.gulir({ t: 'Hari ini' }, 200, { k: 183, w: 0, ms: 500 });
    await R.sorot({ t: 'Hari ini' }, { k: 183, w: 'Hari', nama: 'Hari ini', tepi: 5 });
    await R.klik({ css: 'main article button', t: 'Hapus Scan', n: 0 }, { k: 184, w: 'Hapus', nama: 'Hapus Scan', muat: 'Hapus Scan pesanan ini?' });
    await R.sorot({ t: /^Untuk salah scan\./ }, { k: 184, w: 'Nomornya', nama: 'bisa di-scan ulang', tepi: 4 });
    await R.klik(R.btn('Kembali'), { k: 185, w: .1, nama: 'Kembali' });
    await R.klik({ css: 'main article button', t: 'Batal', n: 0 }, { k: 185, w: 'Batal.', nama: 'Batal', muat: 'Batalkan pesanan ini?' });
    await R.sorot({ t: /^Untuk pembeli yang batal/ }, { k: 186, w: 'semua', nama: 'semua kembali ke stok', tepi: 4 });
  },
  s22: async (R) => {
    await siapSamar(R, MP + '?cari=261220', { pesananBiaya: true }); await R.el(/^Hasil cari/); await R.el('261220FN11AL22'); await (await R.el('261220FN11AL22')).evaluate((h) => scrollBy(0, h.getBoundingClientRect().top - 260)); await R.jeda(400); await R.segmen('22');
    const A = { css: 'main article', t: /261220FN11AL22/ }, uang = { t: /^Dana Rp 318\.000/ };
    await R.sorot(A, { k: 187, w: 'uang.', nama: 'pesanan yang sudah dibayar', tepi: 0 });
    await R.sorot(uang, { k: 188, w: 'terjual', nama: 'harga jual dan dana', tepi: 4 });
    await R.klik({ css: 'main article summary' }, { k: 189, w: .3, nama: 'Rincian biaya' });
    await R.sorot({ css: 'main article details' }, { k: 189, w: 'biaya', nama: 'biaya marketplace', tepi: 4 });
    await R.sorot({ css: 'main article span', t: 'Menunggu Biaya' }, { k: 190, w: 'Menunggu', nama: 'Menunggu Biaya', tepi: 4 });
    await R.sorot({ css: 'main article span', t: /^Biaya Final/ }, { k: 191, w: 'Biaya', nama: 'Biaya Final', tepi: 4 });
    await R.sorot(uang, { k: 192, w: 'terisi', nama: 'terisi sendiri', tepi: 4 });
    await R.gulir(0, 0, { k: 193, w: 0, ms: 400 }); await R.gulir(mt('Input Biaya'), -1, { k: 193, w: 'ada', ms: 400 });
    await R.klik(mt('Input Biaya'), { k: 193, w: 'Input', nama: 'Input Biaya', muat: 'Impor laporan resmi' });
    await R.sorot(kartu('Impor laporan resmi'), { k: 194, w: 'pertama,', nama: 'Impor laporan resmi', tepi: 0 });
    await R.klik(R.btn('Pilih file laporan (.xlsx)'), { k: 195, w: 'Pilih', nama: 'Pilih file laporan (.xlsx)', aksi: async () => { await R.page.setInputFiles('input[type=file]', { name: 'Income.sudah_dilepas.xlsx', mimeType: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet', buffer: fs.readFileSync(path.join(ASET, 'kosong.xlsx')) }); }, muat: 'Simpan impor' });
    await R.sorot({ t: /pesanan jadi Biaya Final/ }, { k: 195, w: 'cek', nama: 'cek hasilnya', tepi: 3 }); R.K.impor = 'simpan';
    await R.klik(R.btn('Simpan impor'), { k: 195, w: 'Simpan', nama: 'Simpan impor', muat: /^Impor tersimpan/ });
    await R.sorot({ t: /^Impor tersimpan/ }, { k: 196, w: 'paling', nama: 'paling disarankan', tepi: 4 });
    const TP = { css: 'main textarea' }; await R.gulir(TP, 300, { k: 197, w: 0, ms: 450 });
    await R.klik(TP, { k: 197, w: 'tempel', nama: 'Tempel Dana Diterima', aksi: async (h) => { await h.fill('580123456789077777\t159.000\n580123456789066666\t159.000'); } });
    await R.klik(R.btn('Cocokkan'), { k: 198, w: 'Cocokkan,', nama: 'Cocokkan', muat: /^Hasil cocok/ });
    const S2 = { css: 'main button', t: /^Simpan 2 pesanan/ }; await R.gulir(S2, 520, { k: 198, w: 'cek', ms: 350 });
    await R.klik(S2, { k: 198, w: 'simpan.', nama: 'Simpan', aksi: async (h) => { await h.click(); await R.el(/pesanan jadi Biaya Final/); await R.jeda(600); } });
    const QC = { css: 'main input[placeholder^="Scan / ketik"]' }; await (await R.el(QC)).evaluate((h) => scrollBy(0, h.getBoundingClientRect().top - 330)); await R.jeda(400); await R.diam({ k: 199, w: .1, label: 'Ketik cepat' });
    await R.sorot(kartu('Ketik cepat'), { k: 199, w: 'Ketik', nama: 'Ketik cepat', tepi: 0 });
    await R.ketuk(QC); await R.ketik('261220RT11SN22', { k: 200, w: .1, per: .05 }); await R.page.keyboard.press('Enter'); await R.jeda(900); await R.diam({ k: 200, w: 'ketik', label: 'pesanan ditemukan' });
    await R.ketik('318000', { k: 200, w: 'Dana', per: .08 }); await R.page.keyboard.press('Enter'); await R.el(/^261220RT11SN22 jadi Biaya Final/); await R.jeda(700); await R.diam({ k: 200, w: 'Enter.', label: 'tersimpan' });
    const g1 = { t: /^Lebih dari 14 hari/ }; await R.gulir(g1, 250, { k: 201, w: 0, ms: 400 });
    await R.sorot([g1, { t: /^8–14 hari/ }], { k: 201, w: 'dibagi', nama: 'dibagi menurut umur', tepi: 4 });
    await R.sorot(g1, { k: 202, w: 'lebih', nama: 'Lebih dari 14 hari', tepi: 5 });
  },
  s23: async (R) => {
    await siapSamar(R, MP + '/tiktok', {}); await R.segmen('23'); const A = { css: 'main li', t: /261219GK11RM22/ };
    await R.gulir(mt('Retur'), -1, { k: 203, w: 'kembali', ms: 500 });
    await R.klik(mt('Retur'), { k: 204, w: 'Retur.', nama: 'Retur', muat: '261219GK11RM22' });
    await R.gulir({ css: 'main button', t: /^Menunggu barang/, n: 0 }, 320, { k: 204, w: 'Lihat', ms: 400 });
    await R.sorot({ css: 'main button', t: /^Menunggu barang/, n: 0 }, { k: 204, w: 'Menunggu', nama: 'Menunggu barang', tepi: 2 });
    await R.gulir(A, 420, { k: 205, w: 0, ms: 400 });
    await R.sorot(A, { k: 205, w: 'paket', nama: 'paket gagal kirim', tepi: 0 });
    await R.sorot({ t: /^Shopee membatalkan pesanan ini/ }, { k: 206, w: 'belum', nama: 'stok belum bertambah', tepi: 4 });
    await R.klik({ css: 'main li button', t: 'Terima Barang', n: 0 }, { k: 207, w: 'Terima', nama: 'Terima Barang', aksi: async (h) => { await h.click(); await R.el('Semua pcs sisa kembali layak'); await R.jeda(900); await R.page.evaluate(() => scrollTo(0, 0)); } });
    await R.sorot(R.btn('Gagal Kirim'), { k: 208, w: 'Gagal', nama: 'Gagal Kirim', tepi: 2 });
    await R.sorot(SCAN, { k: 208, w: 'Scan', nama: 'scan semua barang', tepi: 0 });
    const SM = R.btn('Semua pcs sisa kembali layak'); await R.gulir(SM, 430, { k: 209, w: 0, ms: 450 });
    await R.klik(SM, { k: 209, w: 'Semua', nama: 'Semua pcs sisa kembali layak' });
    const SG = R.btn('Simpan Gagal Kirim'); await R.gulir(SG, 560, { k: 209, w: 'layak.', ms: 300 });
    await R.klik(SG, { k: 210, w: 'Simpan.', nama: 'Simpan Gagal Kirim', aksi: async (h) => { await h.click(); await R.jeda(1500); await R.page.evaluate(() => scrollTo(0, 0)); } });
    await R.sorot(KU, { k: 210, w: 'kembali', nama: 'kembali jadi stok', tepi: 0 });
    const TB = { css: 'main article', n: -1 }; await R.gulir(TB, 440, { k: 211, w: 0, ms: 600 }); await R.sorot(TB, { k: 211, w: 'nol', nama: 'tidak dihitung penjualan', tepi: 0 });
  },
  s24: async (R) => {
    await siapSamar(R, MP + '/retur', { fotoRetur: true, tersembunyi: [] }); await R.el('261220RT11SN22'); await R.jeda(700); const A = { css: 'main li', t: /261220RT11SN22/ }; await (await R.el(A)).evaluate((h) => scrollBy(0, h.getBoundingClientRect().top - 190)); await R.jeda(400); await R.segmen('24');
    await R.sorot({ t: /^Barang rusak/ }, { k: 212, w: 'sobek.', nama: 'alasan returnya', tepi: 4 });
    const foto = { css: 'main li', t: /261220RT11SN22/ };
    await R.sorot(foto, { k: 213, w: .1, nama: 'retur pembeli', tepi: 0 });
    await R.klik({ css: 'main li button', t: 'Terima Barang', n: 1 }, { k: 213, w: 'Terima', nama: 'Terima Barang', aksi: async (h) => { await h.click(); await R.el('Isi Sesuai Daftar Retur'); await R.jeda(900); await R.page.evaluate(() => scrollTo(0, 0)); } });
    const DR = { css: 'main section', t: /^Retur Pembeli · Shopee/ }; await R.gulir({ css: 'main button[aria-label="Tambah 1 pcs layak"]', n: 0 }, 330, { k: 213, w: 'cocokkan', ms: 450 });
    await R.sorot({ t: 'Isi retur Shopee', naik: 1 }, { k: 213, w: 'alasan', nama: 'isi retur Shopee', tepi: 2 });
    const im = { css: 'main li img' }; await R.gulir(im, 430, { k: 214, w: 0, ms: 500 });
    await R.sorot({ t: 'Bukti Pengemasan', n: -1, naik: 1 }, { k: 214, w: 'bandingkan', nama: 'foto paket', tepi: 2 });
    const pl = { css: 'main button[aria-label="Tambah 1 pcs layak"]', n: 0 }, pr = { css: 'main button[aria-label="Tambah 1 pcs rusak"]', n: 1 };
    await R.gulir(pl, 330, { k: 215, w: 0, ms: 500 });
    await R.klik(pl, { k: 215, w: 'Layak.', nama: 'Layak' });
    await R.klik(pr, { k: 216, w: 'tambah', nama: 'Rusak' });
    await R.sorot({ t: /1 rusak/, n: -1 }, { k: 216, w: 'tidak', nama: '1 rusak', tepi: 4 });
    const ct = { css: 'main input[placeholder^="Contoh: COD"]' }, SR = R.btn('Simpan Retur Pembeli'); await R.gulir(SR, 560, { k: 217, w: 0, ms: 350 });
    await R.klik(ct, { k: 217, w: 'catatannya,', nama: 'Catatan' }); await R.ketik('Sobek di lengan', { k: 217, w: 'sobek', per: .06 });
    await R.klik(SR, { k: 217, w: 'Simpan.', nama: 'Simpan Retur Pembeli', aksi: async (h) => { await h.click(); await R.jeda(1500); await R.page.evaluate(() => scrollTo(0, 0)); } });
    await R.sorot(R.btn('Refund Saja'), { k: 218, w: 'Refund', nama: 'Refund Saja', tepi: 2 });
    const tb = { css: 'main button', t: /^Tanpa barang kembali/ }; await R.gulir(tb, 300, { k: 218, w: 'uangnya', ms: 500 });
    await R.klik(tb, { k: 218, w: 'barangnya', nama: 'Tanpa barang kembali', muat: '580123456789088888' });
    const C = { css: 'main li', t: /580123456789088888/ }; await R.gulir(C, 420, { k: 219, w: 0, ms: 350 }); await R.sorot(C, { k: 219, w: 'kasus', nama: 'refund tanpa barang', tepi: 0 });
    const ts = { css: 'main li button', t: 'Tandai Selesai', n: -1 }; await R.klik(ts, { k: 220, w: 'Tandai', nama: 'Tandai Selesai', aksi: tetap(R, /^Alasan tandai selesai/) });
    const al = { css: 'main input[placeholder^="Contoh: barang tidak dikirim"]' }; await R.klik(al, { k: 221, w: .15, nama: 'alasan' }); await R.ketik('Paket hilang di kurir', { k: 221, w: 'alasannya.', per: .05 });
    await R.sorot({ t: 'Stok tidak berubah.' }, { k: 221, w: 'Stoknya', nama: 'stok tidak berubah', tepi: 5 });
    await R.klik({ css: 'main li button', t: 'Simpan' }, { k: 222, w: .2, nama: 'Simpan', aksi: async (h) => { await h.click(); await R.jeda(1200); } });
    await R.sorot([{ css: 'main button', t: /^Sudah diterima/, n: -1 }, { css: 'main button', t: /^Selesai\/Ditolak/, n: -1 }], { k: 222, w: 'Sudah', nama: 'yang sudah beres', tepi: 3 });
  },
  s25: async (R) => {
    await siapSamar(R, MP + '/retur'); await tengah(R, mt('Saldo')); await R.segmen('25'); const K = (n) => ({ t: 'Naura Daily Shopee', n: 0, naik: 'kartu' });
    await R.klik(mt('Saldo'), { k: 223, w: 'Saldo.', nama: 'Saldo', muat: 'Naura Daily Shopee' });
    const TS = { css: 'main button', t: 'Tarik Dana', n: 0 }; await R.gulir(TS, 560, { k: 223, w: 'Satu', ms: 450 });
    await R.sorot(K(), { k: 223, w: 'toko', nama: 'kartu toko Shopee', tepi: 0 });
    await R.sorot({ t: /^Saldo di Seller Centre$/i, n: -2, naik: 1 }, { k: 224, w: 'perkiraan', nama: 'saldo di marketplace', tepi: 3 });
    await R.klik(TS, { k: 225, w: 'Tarik', nama: 'Tarik Dana', muat: 'Simpan Tarik Dana' });
    const rek = { css: 'main select', n: 1 }, jm = { css: 'main input[placeholder="1.500.000"]' }, ST = R.btn('Simpan Tarik Dana'), SP = R.btn('Simpan potongan'), PS = { css: 'main p, main div', t: /tersimpan/, n: -1 };
    await R.gulir(ST, 600, { k: 225, w: 'Dana.', ms: 500 });
    await R.sorot(rek, { k: 226, w: 'rekeningnya,', nama: 'Rekening tujuan', tepi: 2 });
    await R.klik(jm, { k: 226, w: 'jumlah', nama: 'Jumlah masuk rekening' }); await R.ketik('2.000.000', { k: 226, w: 'yang', per: .07 });
    const kePesan = (y) => async (h) => { await h.click(); await R.el(PS); await R.jeda(900); await (await R.el(PS)).evaluate((h, y) => scrollBy(0, h.getBoundingClientRect().top - y), y); await R.jeda(300); };
    await R.klik(ST, { k: 226, w: 'simpan.', nama: 'Simpan Tarik Dana', aksi: kePesan(250) });
    await R.sorot(PS, { k: 227, w: 'masuk', nama: 'Tarik Dana tersimpan', tepi: 2 });
    await R.sorot(PS, { k: 227, w: 'Saldo', nama: 'Saldo Bank ikut naik', tepi: 2 });
    const RW = { t: /^Tarik Dana · Naura/, n: 0, naik: 2 }; await R.gulir(RW, 430, { k: 228, w: 0, ms: 600 });
    await R.sorot(RW, { k: 228, w: 'dicatat', nama: 'sudah tercatat', tepi: 3 });
    const CP = { css: 'main button', t: 'Catat Potongan', n: 0 }; await R.gulir(CP, 420, { k: 229, w: 0, ms: 600 });
    await R.klik(CP, { k: 229, w: 'Catat', nama: 'Catat Potongan', muat: 'Simpan potongan' });
    await R.gulir(SP, 600, { k: 229, w: 'Potongan.', ms: 500 });
    await R.klik({ css: 'main button', t: 'Iklan' }, { k: 230, w: 'Iklan,', nama: 'Iklan' });
    const jp = { css: 'main input[placeholder="50.000"]' }; await R.klik(jp, { k: 230, w: 'isi', nama: 'Jumlah' }); await R.ketik('100.000', { k: 230, w: 'jumlah', per: .06 });
    await R.klik(SP, { k: 230, w: 'simpan.', nama: 'Simpan potongan', aksi: kePesan(250) });
    await R.ketuk(CP); await R.el('Simpan potongan'); await (await R.el(SP)).evaluate((h) => scrollBy(0, h.getBoundingClientRect().top - 580)); await R.jeda(400); await R.diam({ k: 231, w: .1, label: 'jenis potongan' });
    await R.sorot([{ css: 'main button', t: 'Biaya tarik dana' }, { css: 'main button', t: 'Penyesuaian lain' }, { css: 'main button', t: 'Kompensasi' }], { k: 231, w: 'Biaya', nama: 'jenis potongan lain', tepi: 3 });
    const BT = { css: 'main li button', t: 'Batalkan', n: 0 }; await R.gulir(BT, 400, { k: 232, w: 0, ms: 450 });
    await R.klik(BT, { k: 232, w: 'Batalkan,', nama: 'Batalkan', muat: 'Ketuk lagi', aksi: tetap(R, 'Ketuk lagi') });
    await R.klik({ css: 'main li button', t: 'Ketuk lagi', n: 0 }, { k: 232, w: 'sekali', nama: 'Ketuk lagi', aksi: tetap(R, /^Dibatalkan/) });
    const NR = { t: /^Saldo Marketplace di Neraca$/i, n: 0, naik: 'kartu' }; await R.gulir(NR, 260, { k: 233, w: 0, ms: 600 });
    await R.sorot({ t: /^Cocokkan Saldo di Seller Centre/ }, { k: 233, w: 'Cocokkan', nama: 'cocokkan saldonya', tepi: 4 });
  },
  s26: async (R) => {
    await siapSamar(R, MP + '/saldo'); await tengah(R, mt('Laporan')); await R.segmen('26'); const b = (t) => ({ css: 'main button', t }), H = (t) => ({ css: 'main p, main h2, main h3', t });
    await R.klik(mt('Laporan'), { k: 234, w: 'Laporan,', nama: 'Laporan', muat: 'Unduh Excel' });
    await R.klik(b('Bulan Ini'), { k: 234, w: 'tanggalnya.', nama: 'Bulan Ini' });
    await R.klik(b('Tanggal Dana Diterima'), { k: 235, w: 'Tanggal', nama: 'Tanggal Dana Diterima' });
    await R.klik(b('Tanggal kemas'), { k: 236, w: 'Tanggal', nama: 'Tanggal kemas' });
    const kt = (t) => ({ t: new RegExp(`^${t}$`, 'i'), naik: 'kartu' }), ka = (t) => ({ t: new RegExp(`^${t}$`, 'i'), naik: 2 }); await R.gulir(kt('Penjualan bersih'), 260, { k: 237, w: 0, ms: 500 });
    await R.sorot([ka('Penjualan bersih'), ka('Dana diterima'), ka('Biaya marketplace')], { k: 237, w: 'penjualan', nama: 'penjualan, dana, dan biaya', tepi: 2 });
    await R.sorot(ka('Laba marketplace'), { k: 237, w: 'laba.', nama: 'laba', tepi: 2 });
    await R.sorot([ka('Iklan & potongan saldo'), ka('HPP \\(modal barang\\)'), ka('Laba marketplace')], { k: 238, w: 'dikurangi', nama: 'laba sudah bersih', tepi: 2 });
    await R.gulir(kt('Perlu ditindak'), 420, { k: 239, w: 0, ms: 450 }); await R.sorot(kt('Perlu ditindak'), { k: 239, w: 'Perlu', nama: 'Perlu ditindak', tepi: 0 });
    await R.gulir(kt('Per toko'), 330, { k: 240, w: 0, ms: 400 }); await R.sorot(kt('Per toko'), { k: 240, w: 'toko,', nama: 'per toko', tepi: 0 });
    await R.gulir(H('Per admin (tanggal kemas)'), 480, { k: 240, w: 'per#2', ms: 700 }); await R.sorot({ t: /^Per admin/, naik: 'kartu' }, { k: 240, w: 'admin.', nama: 'per admin', tepi: 0 });
    await R.gulir(R.btn('Unduh Excel'), 400, { k: 241, w: 0, ms: 600 }); await R.klik(R.btn('Unduh Excel'), { k: 241, w: 'Unduh', nama: 'Unduh Excel', aksi: async () => {} });
  },
  s27: async (R) => {
    await siapSamar(R, MP + '/laporan'); await tengah(R, mt('Toko')); await R.segmen('27'); const nm = { css: 'main input:not([type=checkbox])', n: 0 }, ak = { css: 'main label', t: /^Aktif — pesanan Shopee/ }, sm = { css: 'main button', t: 'Simpan', n: 0 };
    await R.klik(mt('Toko'), { k: 242, w: 'Toko.', nama: 'Toko', muat: 'Toko Marketplace' });
    await R.sorot(nm, { k: 242, w: 'nama', nama: 'Nama toko', tepi: 2 });
    await R.sorot({ t: /^Nama toko tampil di daftar/ }, { k: 243, w: 'tampil', nama: 'tampil di Kasir Marketplace', tepi: 4 });
    await R.sorot(ak, { k: 244, w: 'centang', nama: 'Aktif', tepi: 4 });
    await R.klik(ak, { k: 245, w: 'dinonaktifkan,', nama: 'Aktif', aksi: centang });
    await R.klik(ak, { k: 245, w: 'tapi', nama: 'Aktif', aksi: centang });
    await R.klik(sm, { k: 246, w: 'Simpan.', nama: 'Simpan', aksi: async (h) => { await h.click(); await R.jeda(900); } });
  },
  s28: async (R) => {
    await siapSamar(R, MP); await R.segmen('28');
    await R.sorot([kartu('Pesanan Shopee'), kartu('Pesanan TikTok Shop')], { k: 247, w: 'kerja', nama: 'pekerjaan harian', tepi: 2 });
    await R.klik(mt('Pesanan Shopee'), { k: 247, w: 'sederhana.', nama: 'Pesanan Shopee', muat: '261225KR10MN20' });
    await R.gulir(J('Perlu perhatian'), -1, { k: 248, w: 0, ms: 400 });
    await R.klik(J('Perlu perhatian'), { k: 248, w: 'Perlu', nama: 'Perlu perhatian', muat: '261225KR10MN20' });
    await R.gulir(J('Perlu dikemas'), -1, { k: 249, w: 0, ms: 400 });
    await R.klik(J('Perlu dikemas'), { k: 249, w: 'Perlu', nama: 'Perlu dikemas', muat: '261224JK90LM12' });
    await R.gulir(mt('Retur'), -1, { k: 250, w: 0, ms: 400 });
    await R.klik(mt('Retur'), { k: 250, w: 'Retur', nama: 'Retur', muat: 'Retur Shopee' });
    await R.sorot(mt('Input Biaya'), { k: 251, w: 'Input', nama: 'Input Biaya', tepi: 2 });
    await R.gulir(mt('Laporan'), -1, { k: 251, w: 'Biaya,', ms: 300 });
    await R.sorot(mt('Saldo'), { k: 251, w: 'Saldo,', nama: 'Saldo', tepi: 2 }); await R.sorot(mt('Laporan'), { k: 251, w: 'Laporan.', nama: 'Laporan', tepi: 2 });
    await siapSamar(R, EDIT('shopee'), {}, { tautan: tautan() }); await R.el('Tautan Shopee'); await R.diam({ k: 252, w: .1, label: 'Edit Produk' });
    await R.sorot(kartu('Tautan Shopee'), { k: 252, w: 'tautkan', nama: 'Tautan Shopee', tepi: 0 });
    await siap(R, '/admin/products'); await R.ketuk(tab('Ready Stock')); await R.el('Gamis Aruna'); await R.el({ css: 'a', t: 'Tertaut semua' }); await R.page.evaluate(() => scrollTo(0, 260)); await R.jeda(300); await R.diam({ k: 253, w: .1, label: 'daftar Produk' });
    await R.sorot([{ css: 'a', t: 'Tertaut semua', n: 0 }, { css: 'a', t: 'Tertaut semua', n: 1 }], { k: 253, w: 'tautkan', nama: 'tautkan satu produk', tepi: 4 });
  },
  coba: async (R) => {
    for (const [n, u, k] of [['kasir', '', {}], ['shopee', '/shopee', {}], ['tiktok', '/tiktok', {}], ['dana', '/dana', {}], ['retur', '/retur', {}], ['saldo', '/saldo', {}], ['laporan', '/laporan', {}], ['toko', '/toko', {}]]) {
      await siapSamar(R, MP + u, k); await R.jeda(700); const t = await R.page.evaluate(() => (document.querySelector('main') || document.body).innerText); fs.writeFileSync(`${process.env.S}/in/t-${n}.txt`, t.replace(/\n+/g, ' ¶ ')); await R.page.screenshot({ path: `${process.env.S}/in/k-${n}.png`, fullPage: true });
    }
  },
};
