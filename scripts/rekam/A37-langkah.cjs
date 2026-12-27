/**
 * Langkah rekam A37 (setelan toko dan produk Shopee), dijalankan reel.cjs dari salinan aplikasi. Semua isi marketplace = tiruan (A37-tiruan.cjs) dan tidak ada
 * tulisan yang sampai ke server, jadi tiap langkah berdiri sendiri dan boleh direkam ulang. k = nomor kalimat, w = kata (atau detik). Yang tidak punya layar
 * sendiri (stok di dua tempat, arah saklar, hitungan harga) digambar sebagai kertas di atas halaman (`kertas`), angkanya sama dengan naskah/A37-setelan-produk-shopee.md.
 */
const fs = require('fs'), path = require('path');
const T = require('./A37-tiruan.cjs'), tiruanAdmin = require('./A15-tiruan.cjs'), tiruanUang = require('./A36-tiruan.cjs');
const { UTAMA, CABANG, PRODUK } = T;
const SP = '/admin/settings/shopee', PETA = `${SP}/pemetaan`, BUAT = `${SP}/belum-di-shopee`, IMPOR = `${SP}/impor`, AKUN = '/admin/account', AM = '/admin/settings/admin-management', EDIT = (k) => `/admin/products/${PRODUK[k].id}/edit`;
const SAMAR = fs.readFileSync(path.join(__dirname, 'A01-samarkan.js'), 'utf8').split('\n').filter((b) => !b.includes('xx-xxxx') && !b.includes('12345${')).join('\n');
const siap = async (R, awal, u) => { await R.page.context().addInitScript({ content: SAMAR }); R.D = await T(R.page, awal); if (u) { await R.page.evaluate(() => sessionStorage.clear()).catch(() => {}); await R.buka(u); } };
const Y = 380, BERES = { gagal: 0, laku: false, minus: false }, MATI = { pesanan: false, stok: false, potong: false };
const P = (t, n = 0) => ({ t, n });
const btn = (t, n = 0) => ({ css: 'button, a', t: t instanceof RegExp ? t : new RegExp(`^${t}$`), n });
const lipat = (t, n = 0) => ({ css: 'button[aria-expanded]', t: new RegExp(`^(Penting: |Perlu dicek: )?${t}`), n });
const tab = (t) => ({ css: 'main a, main button', t: new RegExp(`^${t}( ?\\d.*)?$`) });
const chip = (t, n = 0) => ({ css: 'main button, main a', t: new RegExp(`^${t}( \\(?\\d+\\)?)?$`), n });
const lem = (t, n = 0) => ({ css: '[role=dialog] button', t: new RegExp(`^${t}`), n }), diLem = (t, n = 0) => ({ t, n, dalam: { css: '[role=dialog]' } });
const kartu = (t, n = 0, lebar = 300) => ({ t, n, naik: 'kartu', lebar });
const saklar = (n) => ({ css: 'main button[role=switch]', n });
const baris = (t, naik = 1, n = 0) => ({ t, n, naik });
const li = (t, n = 0) => ({ css: 'li', t, n });
const centang = (n) => ({ css: 'main input[type=checkbox]', n });
const izin = (t) => ({ css: 'button[role=switch]', t: new RegExp(`^${t}`) });
const grup = (t) => ({ css: 'button[aria-expanded]', t: new RegExp(`^${t}`) });
const admin = (n) => ({ css: 'section button', t: new RegExp(`${n} (\\(Saya\\) )?(Admin|Super)`) });
const S = (R, d, k, w, nama, o = {}) => R.sorot(d, { k, w, nama, tepi: 3, ...o });
const K = (R, d, k, w, nama, o = {}) => R.klik(d, { k, w, nama, ...o });
const G = (R, d, k, w = 0, y = Y, ms = 550) => R.gulir(d, y, { k, w, ms });
const taruh = async (R, d, y) => { await (await R.el(d)).evaluate((e, y) => scrollTo(0, scrollY + e.getBoundingClientRect().top - y), y); };
const L = (R, u, k, label, w = 0.05, f) => (async () => { await R.buka(u); if (f) await f(); await R.diam({ k, w, label }); })();

/** Kertas hitungan di atas halaman: [tulisan, angka, gaya?]; gaya: 'hasil' (garis dan tebal), 'min', 'ket'. `n` baris pertama yang tampil. */
const gambar = (b) => `data:image/jpeg;base64,${fs.readFileSync(path.join(__dirname, 'aset/A36', `${b}.jpg`)).toString('base64')}`;
const kertas = async (R, judul, isi, n = isi.length, foto = 'black', ket = '') => R.page.evaluate(([judul, isi, n, foto, ket]) => {
  let d = document.getElementById('kertas'); if (d) d.remove(); d = document.createElement('div'); d.id = 'kertas';
  d.innerHTML = `<style>#kertas{position:fixed;inset:0;z-index:2147483600;background:#ECEBEF;font-family:Inter,Roboto,sans-serif;color:#222126}
    #kertas .k{position:absolute;left:18px;right:18px;top:190px;background:#fff;border-radius:4px;box-shadow:5px 6px 0 rgba(39,34,143,.13);padding:20px 18px 16px}
    #kertas header{display:flex;gap:14px;align-items:center;padding-bottom:14px;border-bottom:2px solid #27228F}#kertas header img{width:58px;height:58px;border-radius:4px;object-fit:cover}
    #kertas b.j{display:block;font-size:19px;line-height:1.25;font-weight:800;color:#27228F}#kertas header small{display:block;font-size:13.5px;margin-top:3px;color:#222126b8}
    #kertas .b{display:flex;justify-content:space-between;align-items:center;gap:10px;min-height:50px;border-bottom:1px solid #22212618;font-size:16px;font-weight:600}
    #kertas .b span:last-child{font-size:18px;font-weight:700;white-space:nowrap;font-variant-numeric:tabular-nums}#kertas .min span:last-child{color:#B3261E}
    #kertas .hasil{border-top:2px solid #222126;border-bottom:0;margin-top:-1px;font-weight:800}#kertas .hasil span:last-child{font-size:21px;color:#27228F}#kertas .sembunyi{visibility:hidden}</style>
    <div class="k"><header>${foto ? `<img src="${foto}">` : ''}<div><b class="j">${judul}</b>${ket ? `<small>${ket}</small>` : ''}</div></header>
    ${isi.map(([t, a, g = ''], i) => `<div class="b ${g} ${i >= n ? 'sembunyi' : ''}" data-b="${i}"><span>${t}</span><span>${a}</span></div>`).join('')}</div>`;
  document.body.appendChild(d);
}, [judul, isi, n, foto ? gambar(foto) : '', ket]);
const tutup = (R) => R.page.evaluate(() => { document.getElementById('kertas')?.remove(); document.getElementById('lapis')?.remove(); });
const B = (i) => ({ css: `#kertas [data-b="${i}"]` });
/** Baris kertas yang muncul satu per satu: [[jumlah baris, k, w], …]. */
const tulis = async (R, k, tahap) => { let baru = !(await R.page.evaluate(() => !!document.getElementById('kertas'))); for (const [n, kal, w] of tahap) { await kertas(R, k.judul, k.isi, n, k.foto, k.ket); await R.diam({ k: kal, w, label: `${k.judul} ${n}`, tempat: !baru }); baru = false; } };

/** Pilihan `<select>` digambar HP (tidak ikut terpotret), jadi dibuat tiruannya dengan isi yang sama (pola A20). */
const bukaPilihan = async (R, d, o) => R.klik(d, { ...o, gerak: 'lebur', muat: { css: '#pilihan li' }, aksi: async (h) => h.evaluate((s) => {
  const e = document.createElement('div'); e.id = 'pilihan'; window.__sel = s;
  e.innerHTML = `<style>#pilihan{position:fixed;inset:0;z-index:2147483647;background:rgba(0,0,0,.52);display:flex;align-items:center;justify-content:center;font-family:Inter,Roboto,sans-serif}#pilihan ul{list-style:none;margin:0;padding:10px 0;width:320px;background:#fff;border-radius:20px;color:#222126}
    #pilihan li{display:flex;align-items:center;gap:12px;padding:14px 20px;font-size:16px}#pilihan li i{flex:none;width:18px;height:18px;border-radius:50%;border:2px solid #777}#pilihan li.ya i{border:6px solid #2F5BB7}</style><ul></ul>`;
  for (const o of s.options) { const l = document.createElement('li'); l.className = o.selected ? 'ya' : ''; l.dataset.v = o.value; l.innerHTML = '<i></i><span></span>'; l.querySelector('span').textContent = o.textContent.trim(); e.querySelector('ul').appendChild(l); }
  document.body.appendChild(e);
}) });
const pilih = async (R, t, o) => R.klik({ css: '#pilihan li', t }, { ...o, gerak: 'lebur', aksi: async (h) => { await h.evaluate((l) => { const s = window.__sel, v = l.dataset.v; document.getElementById('pilihan').remove(); Object.getOwnPropertyDescriptor(HTMLSelectElement.prototype, 'value').set.call(s, v); s.dispatchEvent(new Event('change', { bubbles: true })); }); await R.jeda(900); } });

const DUA = { judul: 'Khimar Naura, Cream', ket: 'Stok dicatat di dua tempat', foto: 'naura', isi: [['Stok website', 'Habis'], ['Stok di Shopee', '4 pcs'], ['Pesanan Shopee masuk', 'Dibatalkan', 'min']] };
const SAMA = { judul: 'Khimar Naura, Cream', ket: 'Stok website dan Shopee disamakan', foto: 'naura', isi: [['Stok website', '0 pcs'], ['Stok di Shopee', '0 pcs', 'hasil']] };
const DARI = { judul: 'Pesanan Shopee', ket: 'Arahnya dari Shopee ke website', foto: 'black', isi: [['Laku di Shopee', '1 pcs'], ['Stok website semula', '8 pcs'], ['Stok website jadi', '7 pcs', 'hasil']] };
const KE = { judul: 'Sinkron stok', ket: 'Arahnya dari website ke Shopee', foto: 'black', isi: [['Laku di website atau toko', '1 pcs'], ['Stok website 8, jadi', '7 pcs'], ['Stok di Shopee ikut jadi', '7 pcs', 'hasil'], ['Barang baru datang', '+10 pcs'], ['Stok website dan Shopee', '17 pcs', 'hasil'], ['Harga di Shopee', 'Tidak berubah']] };
const HARGA = { judul: 'Gamis Aruna', ket: 'Kenaikan harga 10%', foto: 'black', isi: [['Harga di website', 'Rp200.000'], ['Kenaikan 10%', '+Rp20.000'], ['Harga di Shopee', 'Rp220.000', 'hasil']] };
const MODAL = { judul: 'HPP saat diimpor', ket: 'Diisi 45%', foto: '', isi: [['Harga jual', 'Rp200.000'], ['Dikurangi 45%', '−Rp90.000', 'min'], ['Modal dicatat', 'Rp110.000', 'hasil']] };
const JADWAL = { judul: 'Jadwal cek Shopee', ket: 'Usulan untuk pemilik toko', foto: '', isi: [['Tiap pagi', 'Ringkasan'], ['Ada produk baru', 'Tertaut semua'], ['Sebelum flash sale', 'Jeda produknya'], ['Sesudah flash sale', 'Lanjutkan'], ['Tiap awal bulan', 'Koneksi']] };
const RSW = (n) => ({ ...saklar(n), naik: 2 });
const setelan = async (R, awal, cabang) => { await siap(R, awal, `${SP}?tab=setelan`); if (cabang) await R.ketuk(chip('Toko Contoh Cabang')); };
const mpTab = { css: 'main button, main a', t: 'Marketplace' };
const produk = async (R, k, awal) => { await siap(R, awal, EDIT(k)); await R.ketuk(mpTab); await R.el({ css: 'main button', t: /^Shopee Toko Contoh Utama/ }); };
const varian = (t) => ({ css: 'li > button[aria-expanded]', t: new RegExp(`^${t}`) });
const logo = (t, n = 0) => ({ css: 'main a', t, n });
const NYALA = { cabang: { pesanan: true, stok: true, potong: false } };

module.exports = {
  s01: async (R) => {
    await siap(R, {}, SP); await kertas(R, DUA.judul, DUA.isi, 1, DUA.foto, DUA.ket); await R.segmen('01');
    await S(R, B(0), 1, 'habis', 'stok website habis', { w2: 'website,' });
    await tulis(R, DUA, [[2, 1, 'Shopee']]); await S(R, B(1), 1, 'dibeli?', 'masih bisa dibeli', { w: 'masih' });
    await tulis(R, DUA, [[3, 2, 0.05]]); await S(R, B(2), 2, 'dibatalkan,', 'dibatalkan');
    await S(R, [B(0), B(1)], 3, 'dua', 'dua tempat', { w: 'dicatat', w2: 'tempat,' });
    await kertas(R, SAMA.judul, SAMA.isi, 2, SAMA.foto, SAMA.ket); await R.diam({ k: 4, w: 0.05, label: 'stok disamakan' });
    await S(R, [B(0), B(1)], 4, 'selalu', 'stok selalu sama', { w: 'stok' });
    await L(R, BUAT, 5, 'Belum ada di Shopee'); await S(R, btn('Pilih Semua yang Siap'), 5, 'masukkan', 'masukkan sekaligus');
    await tiruanUang(R.page, { kejadian: 0 }); await L(R, '/admin/marketplace', 6, 'Pesanan Marketplace'); await S(R, tab('Pesanan Shopee'), 6, 'pesanannya', 'Pesanan Shopee');
    R.D = await T(R.page, {}); await K(R, R.nav('Akun'), 7, 'Akun,', 'Akun', { muat: 'Akun Saya' });
    const m = { css: 'main a', t: /^Shopee/ }; await G(R, m, 7, 'lalu', 380, 500);
    await K(R, m, 7, 'Shopee.', 'Shopee', { muat: 'Perlu dikerjakan' });
    await S(R, tab('Ringkasan'), 8, 'Ringkasan,', 'Ringkasan'); await S(R, tab('Setelan'), 8, 'Setelan,', 'Setelan'); await S(R, tab('Koneksi'), 8, 'Koneksi.', 'Koneksi');
    await tiruanAdmin(R.page, {}); await R.buka(AM); await R.ketuk({ css: '.sticky button', t: 'Perizinan Admin' }); await R.ketuk(admin('Nia Kartika')); await R.el('Kelola pesanan & Keep reseller');
    const s = izin('Hubungkan & atur sinkron marketplace'); if (!(await R.el(s, 1500).catch(() => null))) await R.ketuk(grup('Pesanan Marketplace')); await (await R.el(s)).evaluate((e) => e.scrollIntoView({ block: 'center' }));
    await R.diam({ k: 9, w: 0.05, label: 'Perizinan Admin' }); await S(R, s, 9, 'Hubungkan', 'Hubungkan & atur sinkron marketplace', { w2: 'marketplace.', tepi: 0 }); await S(R, s, 10, 'stok', 'izin yang bisa mengubah stok', { tepi: 0 });
    const p = izin('Kelola produk'), g = grup('Katalog Produk'); await G(R, g, 11, 0, 200, 500); await K(R, g, 11, 'membuat', 'Katalog Produk', { muat: p });
    await S(R, p, 11, 'Kelola', 'Kelola produk', { tepi: 0 });
  },
  s02: async (R) => {
    await siap(R, { minus: false }, SP); await R.segmen('02');
    await S(R, tab('Ringkasan'), 12, 'Ringkasan.', 'Ringkasan'); await S(R, P('Perlu dikerjakan'), 12, 'Perlu', 'Perlu dikerjakan', { tepi: 5 });
    const g = lipat('Gagal dikirim'), b = lipat('2 produk terjual');
    await S(R, g, 13, 'merah', 'yang merah', { tepi: 0 }); await S(R, b, 13, 'kuning.', 'yang kuning', { tepi: 0 });
    await K(R, g, 14, 'Gagal', 'Gagal dikirim ke Shopee', { muat: 'Kirim Ulang Semua' }); await S(R, li(/^Tunik Kirana · Sage/), 14, 'terbarunya', 'stok terbaru belum sampai', { tepi: 0 });
    await K(R, btn('Kirim Ulang Semua'), 15, 'Kirim', 'Kirim Ulang Semua', { muat: async () => { await R.jeda(1500); } });
    await S(R, b, 16, 'kuning', 'produk terjual belum tertaut', { tepi: 0 });
    await K(R, b, 16, 'laku,', 'produk terjual belum tertaut', { muat: 'Buka Tautan produk' });
    await S(R, li(/^Pashmina Kaira · Mauve/), 17, 'laku', 'laku di Shopee', { tepi: 0 }); await S(R, li(/^Pashmina Kaira · Mauve/), 17, 'berkurang.', 'stok website tidak ikut', { w: 'stok', tepi: 0 });
    await K(R, btn('Buka Tautan produk'), 18, 'Buka', 'Buka Tautan produk', { muat: 'Daftar produk Shopee' });
    Object.assign(R.D, { gagal: 0, laku: false, minus: true }); await L(R, SP, 19, 'Ringkasan'); const m = lipat('Stok website minus');
    await S(R, m, 19, 'Stok', 'Stok website minus', { w2: 'minus.', tepi: 0 }); await K(R, m, 19, 'terjual', 'Stok website minus', { muat: 'Perbarui Stok' });
    await S(R, btn('Perbarui Stok'), 20, 'Perbarui', 'Perbarui Stok', { w2: 'Stok.' });
    R.D.minus = false; await L(R, SP, 21, 'Ringkasan beres'); await S(R, P(/^Tidak ada yang perlu dikerjakan/), 21, 'Tidak', 'Tidak ada yang perlu dikerjakan', { tepi: 6 });
  },
  s03: async (R) => {
    await siap(R, BERES, SP); await R.segmen('03'); const c = P('Toko Contoh Cabang');
    await S(R, P('Toko Shopee'), 22, 'daftar', 'Toko Shopee', { tepi: 5 });
    await S(R, P('Toko Contoh Utama'), 23, 'Toko', 'Toko Contoh Utama', { w2: 'Utama', tepi: 5 }); await S(R, P('Pesanan menyala'), 23, 'Pesanan', 'Pesanan menyala', { w2: 'menyala,', tepi: 0 }); await S(R, P('Sinkron stok menyala'), 23, 'Sinkron', 'Sinkron stok menyala', { tepi: 0 });
    await S(R, [c, P('Pesanan mati'), P('Sinkron stok mati')], 24, 'Cabang', 'belum dinyalakan', { tepi: 5 });
    const r = lipat('Rincian sinkron'); await K(R, r, 25, 'Rincian', 'Rincian sinkron', { muat: 'Lihat kiriman stok' });
    await G(R, btn('Lihat kiriman stok'), 26, 0, 520, 500); await K(R, btn('Lihat kiriman stok'), 26, 'Lihat', 'Lihat kiriman stok', { muat: 'Kiriman stok' });
    await S(R, lem('Menunggu'), 27, 'Menunggu', 'Menunggu', { tepi: 0 }); await S(R, lem('Gagal'), 27, 'Gagal', 'Gagal', { tepi: 0 });
    await R.buka(SP); await R.ketuk(r); await taruh(R, btn('Periksa Semua Sekarang'), 430); await R.diam({ k: 28, w: 0.05, label: 'Rincian sinkron' });
    await K(R, btn('Periksa Semua Sekarang'), 28, 'Periksa', 'Periksa Semua Sekarang', { muat: async () => { await R.jeda(900); } });
    const q = P(/^Pemeriksaan membaca stok/); await S(R, q, 29, 'diganti', 'diganti dengan stok website', { tepi: 5 }); await S(R, q, 30, 'otomatis,', 'diperiksa otomatis tiap malam', { tepi: 5 });
  },
  s04: async (R) => {
    await siap(R, { ...BERES, cabang: { ...MATI } }, SP); await R.segmen('04');
    await K(R, tab('Setelan'), 31, 'Setelan,', 'Setelan', { muat: 'Sinkron otomatis' }); await K(R, chip('Toko Contoh Cabang'), 31, 'tokonya.', 'Toko Contoh Cabang');
    await S(R, RSW(0), 32, 'dua', 'dua saklar', { w: 'ada', w2: 'saklar,', tepi: 0 }); await S(R, RSW(1), 32, 'berlawanan.', 'Sinkron stok', { tepi: 0 });
    await tulis(R, DARI, [[0, 33, 0.05]]); await S(R, { css: '#kertas header' }, 33, 'dari', 'dari Shopee ke website', { tepi: 6 });
    await tulis(R, DARI, [[1, 34, 'beli'], [3, 34, 'stok']]); await S(R, B(2), 34, 'berkurang.', 'stok website berkurang');
    await tutup(R); await R.diam({ k: 35, w: 0.05, label: 'Setelan' });
    await K(R, saklar(0), 35, 'saklarnya,', 'Pesanan Shopee', { muat: lem('Nyalakan') }); await S(R, diLem(/^Pesanan yang dibuat mulai/), 35, 'keterangannya,', 'keterangan', { tepi: 5 });
    await S(R, diLem(/^Pesanan yang dibuat mulai/), 36, 'siap', 'saat siap dikirim', { tepi: 5 }); await S(R, diLem(/^Pesanan yang dibuat mulai/), 37, 'dibuat', 'pesanan mulai sekarang', { tepi: 5 });
    await K(R, lem('Nyalakan'), 38, 0.03, 'Nyalakan', { muat: async () => { await R.jeda(1200); } }); await tiruanUang(R.page, { kejadian: 0 }); await L(R, '/admin/marketplace', 38, 'Pesanan Marketplace', 'dimasukkan');
    await S(R, { css: 'main a, main button', t: /^Catat Manual/ }, 38, 'Catat', 'Catat Manual', { w2: 'Manual.', tepi: 2 });
  },
  s05: async (R) => {
    await setelan(R, { ...BERES, cabang: { ...MATI, pesanan: true } }, true); await R.segmen('05');
    await S(R, RSW(1), 39, 'Sinkron', 'Sinkron stok', { w2: 'stok.', tepi: 0 });
    await tulis(R, KE, [[0, 39, 'Arahnya']]); await S(R, { css: '#kertas header' }, 39, 'website', 'dari website ke Shopee', { tepi: 6 });
    await tulis(R, KE, [[2, 40, 0.3], [3, 40, 'stok']]); await S(R, B(2), 40, 'berkurang.', 'stok Shopee ikut berkurang');
    await tulis(R, KE, [[4, 41, 0.3], [5, 41, 'Shopee']]); await S(R, B(4), 41, 'bertambah.', 'Shopee ikut bertambah');
    await tulis(R, KE, [[6, 42, 'Harga']]); await S(R, B(5), 42, 'berubah.', 'harga tidak berubah');
    await tutup(R); await R.diam({ k: 43, w: 0.05, label: 'Setelan' }); await S(R, RSW(1), 43, 'Saklar', 'Sinkron stok', { tepi: 0 }); await S(R, RSW(0), 43, 'Pesanan', 'Pesanan Shopee menyala', { tepi: 0 });
    await S(R, RSW(0), 44, 'Pesanan', 'Pesanan Shopee', { tepi: 0 }); await S(R, RSW(1), 44, 'Sinkron', 'Sinkron stok', { tepi: 0 });
  },
  s06: async (R) => {
    await setelan(R, { ...BERES, cabang: { ...MATI, pesanan: true } }, true); await R.segmen('06');
    await K(R, saklar(1), 45, 'saklarnya.', 'Sinkron stok', { muat: { css: '[role=dialog] table' } }); await S(R, { css: '[role=dialog] th', n: 0 }, 45, 'Stok', 'Stok berbeda', { tepi: 5 });
    const br = (t) => ({ css: '[role=dialog] tr', t: new RegExp(`^${t}`) });
    await S(R, { css: '[role=dialog] th', n: 1 }, 46, 'Sekarang', 'Sekarang', { tepi: 5 }); await S(R, { css: '[role=dialog] th', n: 2 }, 46, 'Jadi', 'Jadi', { tepi: 5 });
    await S(R, br('Gamis Aruna · Black M'), 47, '12,', 'Black M, 12 jadi 8', { w: 'Black', tepi: 4 }); await S(R, br('Gamis Aruna · Navy L'), 48, '3,', 'Navy L, 3 jadi 5', { w: 'Navy', tepi: 4 }); await S(R, br('Khimar Naura · Cream'), 49, '4,', 'Khimar Naura, 4 jadi 0', { w: 'Naura', tepi: 4 });
    await S(R, { css: '[role=dialog] table' }, 50, 'stok', 'patokannya stok website', { tepi: 5 });
    await S(R, lem('Batal'), 51, 'tutup', 'Batal', { tepi: 2 }); await K(R, lem('Nyalakan'), 52, 'Nyalakan.', 'Nyalakan', { muat: async () => { await R.jeda(1200); } });
    await S(R, RSW(1), 53, 0.2, 'Sinkron stok menyala', { tepi: 0 }); await L(R, SP, 53, 'Ringkasan', 'Tautkan', () => taruh(R, P('Tautan produk'), 480)); await S(R, baris('Tautan produk', 1), 53, 'dulu', 'Tautan produk', { tepi: 5 });
  },
  s07: async (R) => {
    await setelan(R, { ...BERES, ...NYALA, markup: { [UTAMA.kon]: 10, [CABANG.kon]: null } }, true); await R.segmen('07');
    const h = lipat('Kenaikan harga'); await G(R, P('Produk baru di Shopee'), 54, 0, 230, 600); await S(R, P('Produk baru di Shopee'), 54, 'Produk', 'Produk baru di Shopee', { w2: 'Shopee.', tepi: 5 });
    await K(R, h, 55, 'Kenaikan', 'Kenaikan harga'); const i = { css: 'main input[inputmode], main input[type=number], main input[type=text]', n: 0 }; await S(R, h, 55, 'memotong', 'Kenaikan harga', { tepi: 0 });
    await K(R, i, 56, 'kita', 'kolom persen'); await R.ketik('10', { k: 56, w: '10', per: 0.2 });
    await tulis(R, HARGA, [[1, 57, 0.3], [2, 57, 'website'], [3, 57, 'Shopee']]); await S(R, B(2), 57, 'Rp220.000.', 'Rp220.000 di Shopee');
    await tutup(R); await R.diam({ k: 58, w: 0.05, label: 'Kenaikan harga' }); await S(R, i, 58, 'isi', 'isi 0 kalau harganya sama', { tepi: 3 });
    await S(R, h, 59, 'kosong,', 'jangan dikosongkan', { tepi: 0 });
  },
  s08: async (R) => {
    await setelan(R, { ...BERES, ...NYALA }, true); await taruh(R, P('Produk baru di Shopee'), 230); await R.segmen('08'); const h = lipat('Sesudah dibuat');
    await K(R, h, 60, 'Sesudah', 'Sesudah dibuat', { muat: { css: 'main button, main label', t: /^Langsung tampil/ } }); const o = (t) => ({ css: 'main button:not([aria-expanded]), main label', t: new RegExp(`^${t}`) });
    await S(R, [o('Tersembunyi dulu'), o('Langsung tampil')], 60, 'dua.', 'dua pilihan', { tepi: 3 });
    await S(R, o('Tersembunyi dulu'), 61, 'Tersembunyi', 'Tersembunyi dulu', { tepi: 2 }); await S(R, o('Tersembunyi dulu'), 62, 'baru', 'pilih kalau baru mulai', { tepi: 2 });
    await S(R, o('Langsung tampil'), 63, 'Langsung', 'Langsung tampil', { tepi: 2 }); await S(R, o('Langsung tampil'), 64, 'stoknya', 'stok 0 tetap tersembunyi', { tepi: 2 });
  },
  s09: async (R) => {
    await setelan(R, { ...BERES, ...NYALA }, true); await taruh(R, P('Produk baru di Shopee'), 200); await R.segmen('09'); const h = lipat('Deskripsi'), c = (t) => ({ css: 'main label', t });
    await K(R, h, 65, 'Deskripsi.', 'Deskripsi', { muat: c('Nomor WA') }); await S(R, c('Nomor WA'), 65, 'WA.', 'Nomor WA', { w: 'nomor', tepi: 3 }); await S(R, [c('Daftar harga'), c('Tautan')], 66, 'Centang', 'baris yang dibuang', { tepi: 4 });
    await S(R, c('Daftar harga'), 67, 'daftar', 'Daftar harga', { tepi: 3 }); await K(R, c('Minimal order'), 67, 'minimal', 'Minimal order'); await K(R, c('Harga grosir'), 67, 'grosir,', 'Harga grosir'); await S(R, [c('Nomor WA'), c('Tautan')], 67, 'nomor', 'Nomor WA dan Tautan', { tepi: 3 });
    await S(R, P(/^Baris yang dicentang/), 68, 'utuh.', 'berlaku untuk semua toko Shopee', { tepi: 5 });
    const u = lipat('Ukuran paket'), g = lipat('Panduan ukuran'); await K(R, h, 69, 0.05, 'Deskripsi'); await K(R, u, 69, 'paket', 'Ukuran paket', { muat: 'Panjang (cm)' }); await S(R, [baris('Panjang (cm)', 1), baris('Tinggi (cm)', 1)], 69, 'panjang,', 'panjang, lebar, tinggi', { w2: 'tinggi', tepi: 4 });
    await G(R, g, 70, 0, 330, 500); await K(R, g, 70, 'ukuran', 'Panduan ukuran', { muat: 'Ganti Gambar' }); await S(R, { css: 'main img', n: 0 }, 70, 'gambar', 'gambar tabel ukuran', { tepi: 4 });
    await S(R, [u, g], 71, 'kategorinya', 'dipakai kalau diwajibkan', { tepi: 0 }).catch((e) => console.log(e.message));
    await K(R, btn('Simpan'), 72, 'Simpan', 'Simpan', { muat: async () => { await R.jeda(1200); } });
  },
  s10: async (R) => {
    await setelan(R, { ...BERES, ...NYALA }); await taruh(R, P('Produk baru di Shopee'), 200); await R.segmen('10'); const r = RSW(2), m = RSW(3);
    await G(R, P('Halaman produk website'), 73, 0, 260, 700); await S(R, P('Halaman produk website'), 73, 'Halaman', 'Halaman produk website', { w2: 'website.', tepi: 5 }); await S(R, r, 73, 'Tombol', 'Tombol Order Via Shopee', { tepi: 0 });
    await K(R, saklar(2), 74, 'tombol', 'Tombol Order Via Shopee', { muat: async () => { await R.jeda(900); } }); await S(R, P(/^Pembeli bisa membuka/), 74, 'langsung', 'pembeli dibawa ke Shopee', { tepi: 5 });
    await S(R, P(/^Pembeli bisa membuka/), 75, 'tertaut,', 'syarat tombol muncul', { tepi: 5 }); await S(R, r, 76, 'satu', 'hanya satu toko', { tepi: 0 });
    await S(R, m, 77, 'saklar', 'pembeli dengan harga khusus', { tepi: 0 }); await S(R, m, 78, 'umum,', 'harga umum', { w2: 'mitra', tepi: 0 }); await K(R, saklar(3), 78, 'dimatikan.', 'dimatikan', { muat: async () => { await R.jeda(900); } });
  },
  s11: async (R) => {
    await setelan(R, { ...BERES, ...NYALA, tombol: UTAMA.kon, mitra: false, bukti: { [UTAMA.kon]: false, [CABANG.kon]: false } }); await taruh(R, P('Halaman produk website'), 220); await R.segmen('11'); const r = RSW(4);
    await G(R, P('Foto paket'), 79, 0, 300, 600); await S(R, P('Foto paket'), 79, 'Foto', 'Foto paket', { w2: 'paket.', tepi: 5 }); await S(R, P(/^Foto diambil di halaman pesanan/), 79, 'Selesai', 'sesudah Selesai Dikemas', { tepi: 5 });
    await K(R, saklar(4), 80, 'Lampirkan', 'Lampirkan sebagai bukti retur', { muat: async () => { await R.jeda(900); } }); await S(R, P(/^Terkirim sendiri/), 81, 'terkirim', 'terkirim sendiri', { tepi: 5 });
    await S(R, r, 82, 'memotret', 'foto isi paket', { tepi: 0 });
  },
  s12: async (R) => {
    await setelan(R, { ...BERES, ...NYALA }); await R.segmen('12');
    await S(R, chip('Toko Contoh Utama'), 83, 'Setelan', 'setelan selesai', { tepi: 2 }); await S(R, R.nav('Produk'), 83, 'produknya.', 'Produk');
    await K(R, R.nav('Produk'), 84, 'Produk,', 'Produk', { muat: 'Daftar Produk' }); await K(R, tab('Ready Stock'), 84, 'Ready', 'Ready Stock', { muat: logo('Tertaut semua') });
    await G(R, logo('Sebagian'), 85, 0, 260, 500); await S(R, logo('Sebagian'), 85, 'logo', 'logo Shopee', { w2: 'Shopee', tepi: 4 }); await S(R, logo('Tertaut semua'), 85, 'empat.', 'tulisan status', { tepi: 4 });
    await S(R, logo('Tertaut semua'), 86, 'Tertaut', 'Tertaut semua', { tepi: 4 }); await S(R, logo('Sebagian'), 87, 'Sebagian:', 'Sebagian', { tepi: 4 });
    await G(R, logo('Dijeda'), 88, 0, 330, 500); await S(R, logo('Dijeda'), 88, 'Dijeda:', 'Dijeda', { tepi: 4 }); await G(R, logo('Bermasalah'), 89, 0, 380, 450); await S(R, logo('Bermasalah'), 89, 'Bermasalah:', 'Bermasalah', { tepi: 4 });
    await G(R, kartu('Khimar Naura'), 90, 0, 380, 450); await S(R, kartu('Khimar Naura'), 90, 'Tidak', 'belum tertaut', { w2: 'logonya?', tepi: 0 }); const sh = { css: 'select[aria-label*="Shopee"]' };
    await G(R, sh, 91, 0, 260, 600); await bukaPilihan(R, sh, { k: 91, w: 'saringan', nama: 'saringan logo' }); await pilih(R, 'Belum tertaut', { k: 91, w: 'Belum', nama: 'Belum tertaut', tunggu: 1500 }); await S(R, [kartu('Khimar Naura'), kartu('Gamis Aruna')], 91, 'terkumpul', 'yang belum tertaut', { tepi: 0 });
  },
  s13: async (R) => {
    await siap(R, BERES, '/admin/products'); await R.ketuk(tab('Ready Stock')); await R.el(logo('Tertaut semua')); await R.page.locator('select[aria-label*="Shopee"]').selectOption({ label: 'Belum tertaut' }); await R.jeda(1500); await taruh(R, P('Gamis Aruna'), 330); await R.segmen('13');
    const U = { css: 'main button', t: /^Shopee Toko Contoh Utama/ }, a = { css: 'main button', t: /^Buat produk baru di Shopee/ }, b = { css: 'main button', t: /^Tautkan ke produk yang sudah ada/ };
    await S(R, P('Gamis Aruna'), 92, 'Gamis', 'Gamis Aruna', { w2: 'Aruna.', tepi: 6 }); await K(R, { css: 'a, button', t: 'Edit', dalam: kartu('Gamis Aruna') }, 92, 'produknya,', 'Edit', { muat: mpTab }); await R.gulir(mpTab, -1, { k: 92, w: 'lalu', ms: 350 }); await K(R, mpTab, 92, 'Marketplace.', 'Marketplace', { muat: U });
    await S(R, U, 93, 'tokonya', 'Toko Contoh Utama', { tepi: 2 }); await S(R, { css: 'main button *', t: 'Belum ada', n: 0 }, 93, 'Belum', 'Belum ada', { tepi: 4 });
    await S(R, [a, b], 94, 'dua', 'dua cara', { tepi: 3 }); await S(R, a, 95, 'Buat', 'Buat produk baru di Shopee', { tepi: 2 }); await S(R, b, 96, 'Tautkan', 'Tautkan ke produk yang sudah ada', { tepi: 2 }); await S(R, b, 97, 'penilaian', 'produk lama punya penilaian', { tepi: 2 });
    await S(R, [a, b], 98, 'ready', 'hanya ready stock', { tepi: 3 });
  },
  s14: async (R) => {
    await produk(R, 'aruna', BERES); await R.segmen('14'); const a = { css: 'main button', t: /^Buat produk baru di Shopee/ }, f = (t) => baris(t, 2);
    await K(R, a, 99, 'Buat', 'Buat produk baru di Shopee'); await G(R, P('Data yang dikirim'), 100, 0, 230, 600); await S(R, P('Data yang dikirim'), 100, 'Data', 'Data yang dikirim', { w2: 'dikirim.', tepi: 5 });
    await S(R, { css: 'main li', t: /^Foto/ }, 101, 'foto,', 'Foto', { tepi: 0 }); await S(R, { css: 'main li', t: /^Judul/ }, 101, 'judul,', 'Judul', { tepi: 0 }); await S(R, lipat('Kategori'), 101, 'kategori,', 'Kategori', { tepi: 0 });
    await S(R, P('1 belum lengkap'), 102, 'tanda.', '1 belum lengkap', { tepi: 5 }); await G(R, btn('Pilih kategori dulu'), 102, 'Tombol', 620, 700); await S(R, btn('Pilih kategori dulu'), 102, 'memberi', 'tombol di bawah', { tepi: 2 });
    await S(R, btn('Pilih kategori dulu'), 103, 'Pilih', 'Pilih kategori dulu', { tepi: 2 }); const c = { css: 'main button', t: /Pakaian Muslim Wanita > Gamis$/, n: -1 }; await G(R, c, 103, 'Klik,', 400, 500); await K(R, c, 103, 'cocok.', 'kategori yang cocok', { muat: btn('Buat di Shopee') });
    await G(R, P('Hasilnya di Shopee'), 104, 0, 330, 600); await S(R, P('Hasilnya di Shopee'), 104, 'Hasilnya', 'Hasilnya di Shopee', { tepi: 5 });
    await S(R, P(/^Rp 220\.000/), 105, 'naik', 'harga naik 10%', { tepi: 6 }); await S(R, P(/^13 pcs dari/), 105, 'stoknya', 'stok sama', { tepi: 5 });
    await S(R, baris('Langsung tampilkan', 2), 106, 'Langsung', 'Langsung tampilkan', { tepi: 2 }); R.D.tahan = 1;
    await K(R, btn('Buat di Shopee'), 107, 'Buat', 'Buat di Shopee', { muat: async () => { await R.jeda(3500); } }); R.D.tahan = undefined; await R.el('Semua tertaut', 30000); await R.page.evaluate(() => scrollTo(0, 0)); await R.diam({ k: 108, w: 0.05, label: 'selesai dibuat' });
    await S(R, P('2 dari 2 tertaut'), 108, 'langsung', '2 dari 2 tertaut', { tepi: 5 }); await S(R, P(/^Tersembunyi di Shopee/), 109, 'ditampilkan.', 'Tersembunyi di Shopee', { tepi: 5 });
  },
  s15: async (R) => {
    await produk(R, 'naura', BERES); await R.segmen('15'); const b = { css: 'main button', t: /^Tautkan ke produk yang sudah ada/ };
    await S(R, { css: 'main button *', t: 'Belum ada', n: 0 }, 110, 'belum', 'belum tertaut', { tepi: 4 }); await K(R, b, 111, 'Tautkan', 'Tautkan ke produk yang sudah ada', { muat: 'Khimar Naura Premium' });
    await S(R, { css: 'main input[type=search]' }, 112, 'nama,', 'cari produk di Shopee', { tepi: 2 }); await S(R, baris('Khimar Naura Premium', 2), 112, 'produknya,', 'Khimar Naura Premium', { tepi: 2 }); await K(R, btn('Tautkan'), 112, 'Tautkan.', 'Tautkan', { muat: 'Akan ditautkan' });
    await S(R, P('2 dari 2 varian cocok'), 113, 'otomatis,', '2 dari 2 varian cocok', { tepi: 5 }); await S(R, varian('Cream'), 114, 'Cream', 'Cream', { tepi: 0 }); await S(R, varian('Mocca'), 114, 'Mocca.', 'Mocca', { tepi: 0 });
    await K(R, btn('Simpan Tautan'), 115, 'Simpan', 'Simpan Tautan', { muat: async () => { await R.jeda(1500); } }); const l = await R.el(lem('.*(Simpan|Tautkan)'), 1200).catch(() => null); if (l) await K(R, lem('.*(Simpan|Tautkan)'), 116, 0.05, 'Simpan', { muat: async () => { await R.jeda(1500); } });
    await S(R, [varian('Cream'), varian('Mocca')], 116, 'mengikuti', 'stok sudah sama', { tepi: 0 });
  },
  s16: async (R) => {
    await siap(R, BERES, '/admin/products'); await R.ketuk(tab('Ready Stock')); await R.el(logo('Sebagian')); await taruh(R, P('Tunik Kirana'), 300); await R.segmen('16');
    await S(R, logo('Sebagian'), 117, 'Sebagian', 'Sebagian', { tepi: 4 }); await S(R, P('Tunik Kirana'), 117, 'Tunik', 'Tunik Kirana', { tepi: 6 }); await S(R, kartu('Tunik Kirana'), 118, 'warna', 'warna baru', { tepi: 0 });
    await R.buka(EDIT('kirana')); await R.diam({ k: 119, w: 0.05, label: 'Edit Produk' }); await R.gulir(mpTab, -1, { k: 119, w: 0.1, ms: 350 }); await K(R, mpTab, 119, 'Marketplace,', 'Marketplace', { muat: 'Varian dan stok' }); await S(R, P('Varian dan stok'), 119, 'Varian', 'Varian dan stok', { tepi: 5 });
    await S(R, [P('Website'), P('Shopee', -1)], 120, 'stok', 'stok website dan Shopee', { w2: 'berdampingan.', tepi: 6 });
    await K(R, btn('Tautkan Otomatis'), 121, 'Tautkan', 'Tautkan Otomatis', { muat: 'Belum disimpan' }); await S(R, varian('Navy'), 121, 'dicocokkan.', 'Navy dicocokkan', { tepi: 0 });
    await G(R, varian('Olive'), 122, 0, 400, 400); await K(R, varian('Olive'), 122, 'variannya,', 'Olive', { muat: 'Pilih Variasi' }); await K(R, btn('Pilih Variasi'), 122, 'Pilih', 'Pilih Variasi', { muat: { css: '[role=dialog] button, [role=dialog] label', t: /^Army/ } });
    await K(R, { css: '[role=dialog] button, [role=dialog] label', t: /^Army/ }, 123, 0.05, 'Army', { muat: async () => { await R.jeda(700); } }); const p = await R.el(lem('(Pilih|Tautkan|Pakai)'), 700).catch(() => null); if (p) await R.ketuk(lem('(Pilih|Tautkan|Pakai)'));
    await S(R, btn('Ganti Tautan'), 123, 'Ganti', 'Ganti Tautan', { tepi: 2 }); await K(R, btn('Simpan Tautan'), 123, 'Simpan', 'Simpan Tautan', { muat: async () => { await R.jeda(1800); } });
    const l = await R.el(lem('.*(Simpan|Tautkan)'), 1200).catch(() => null); if (l) await K(R, lem('.*(Simpan|Tautkan)'), 124, 0.02, 'Simpan', { muat: async () => { await R.jeda(1800); } });
    await R.page.evaluate(() => scrollTo(0, 60)); await R.ketuk(varian('Dusty')); await R.page.evaluate(() => document.querySelector('[role=status] button[aria-label="Tutup"], button[aria-label^="Tutup"]')?.click()); await R.jeda(300); await R.diam({ k: 124, w: 0.6, label: 'Dusty' }); await K(R, btn('Riwayat Stok Varian Ini'), 124, 'Riwayat', 'Riwayat Stok Varian Ini', { muat: async () => { await R.jeda(900); } });
  },
  s17: async (R) => {
    await produk(R, 'kirana', { ...BERES, tautan: { aruna: [0, 1], naura: [0, 1], kirana: [0, 1, 2, 3] } }); await R.segmen('17'); const l = lipat('Lainnya');
    await S(R, P('Tunik Kirana'), 125, 'flash', 'ikut flash sale', { tepi: 6 }); await S(R, P('Varian dan stok'), 125, 'stok', 'stok promo diatur khusus', { w2: 'khusus.', tepi: 5 }); await S(R, P(/^Sinkron stok menyala/), 126, 'tertimpa', 'Sinkron stok menyala', { tepi: 5 });
    await K(R, l, 127, 'Lainnya,', 'Lainnya', { muat: 'Jeda Sinkron Stok Produk Ini' }); await K(R, btn('Jeda Sinkron Stok Produk Ini'), 127, 'Jeda', 'Jeda Sinkron Stok Produk Ini', { muat: lem('Jeda') });
    await K(R, lem('Promo / flash sale'), 128, 'Promo', 'Promo / flash sale Shopee'); await K(R, lem('Jeda$'), 128, 'Jeda.', 'Jeda', { muat: 'Lanjutkan Sinkron Stok Produk Ini' });
    await S(R, P('Stok dijeda'), 129, 'berhenti', 'Stok dijeda', { tepi: 5 }); await S(R, P(/^Tampil di Shopee/), 129, 'Tautannya', 'tautan tetap ada', { tepi: 5 }).catch(() => {});
    await S(R, P(/^Sinkron stok produk ini dijeda\. /), 130, 'pantau', 'pantau stoknya', { tepi: 5 }); await K(R, btn('Lanjutkan Sinkron Stok Produk Ini'), 131, 'Lanjutkan', 'Lanjutkan Sinkron Stok Produk Ini', { muat: async () => { await R.jeda(1300); } });
    const j = await R.el(lem('.*Lanjutkan'), 1200).catch(() => null); if (j) await K(R, lem('.*Lanjutkan'), 131, 'Produk', 'Lanjutkan', { muat: async () => { await R.jeda(1500); } });
    R.D.jeda = {}; await R.buka('/admin/products'); await R.ketuk(tab('Ready Stock')); await R.el(logo('Tertaut semua')); await taruh(R, P('Tunik Kirana'), 300); await R.diam({ k: 132, w: 0.05, label: 'daftar Produk' }); await G(R, logo('Dijeda'), 132, 'Cek', 380, 500); await S(R, logo('Dijeda'), 132, 'Dijeda', 'Dijeda', { tepi: 4 });
  },
  s18: async (R) => {
    await produk(R, 'kirana', { ...BERES, tautan: { aruna: [0, 1], naura: [0, 1], kirana: [0, 1, 2, 3] } }); await R.ketuk(lipat('Lainnya')); await R.segmen('18');
    await S(R, btn('Lepas Tautan Produk Ini'), 133, 'Lepas', 'Lepas Tautan Produk Ini', { tepi: 0 }); await K(R, btn('Lepas Tautan Produk Ini'), 133, 'Ini.', 'Lepas Tautan Produk Ini', { muat: lem('Lepas Tautan') });
    await S(R, diLem(/^Produknya di Shopee tidak dihapus/), 134, 'Produk', 'produk tidak dihapus', { tepi: 5 }); await S(R, diLem(/tautan dilepas/), 135, 'tidak', 'stok tidak lagi mengikuti website', { tepi: 5 });
    await K(R, lem('Batal'), 136, 0.05, 'Batal'); await R.gulir({ css: 'main button, main a', t: /^Variasi/ }, -1, { k: 136, w: 0.3, ms: 350 }); await K(R, { css: 'main button, main a', t: /^Variasi/ }, 136, 'varian', 'Variasi', { muat: async () => { await R.jeda(700); } });
  },
  s19: async (R) => {
    await siap(R, { ...BERES, tarik: 'belum', tahanTarik: true }, AKUN); await R.segmen('19'); const f = (t) => chip(t), pt = async (t, k, w0, w) => { await R.gulir(f(t), -1, { k, w: w0, ms: 350 }); await K(R, f(t), k, w, t); };
    await S(R, R.nav('Produk'), 137, 'ratusan?', 'produk banyak'); const m = { css: 'main a', t: /^Shopee/ }; await G(R, m, 138, 0, 380, 500); await K(R, m, 138, 'Shopee,', 'Shopee', { muat: 'Toko Shopee' });
    await taruh(R, P('Tautan produk'), 480); await R.diam({ k: 138, w: 'lalu', label: 'Produk' }); await K(R, { css: 'main a', t: /^Tautan produk/ }, 138, 'Tautan', 'Tautan produk', { muat: btn('Tarik Produk') });
    await K(R, btn('Tarik Produk'), 139, 'Tarik', 'Tarik Produk', { muat: async () => { await R.jeda(2200); } }); R.D.tahanTarik = false; await R.el(btn(/^Tautkan Semua yang Cocok/), 20000); await R.jeda(600); await R.diam({ k: 139, w: 'selesai.', label: 'produk Shopee sudah ditarik' });
    await K(R, btn(/^Tautkan Semua yang Cocok/), 140, 'Tautkan', 'Tautkan Semua yang Cocok', { muat: lem('Tautkan') }); await S(R, diLem(/^Hanya variasi yang SKU/), 140, 'SKU-nya', 'hanya yang SKU-nya sama', { w: 'dipilih', tepi: 5 }); await K(R, lem('Tautkan'), 141, 0.05, 'Tautkan', { muat: async () => { await R.jeda(1500); } });
    await G(R, f('Perlu tindakan'), 141, 0.35, 210, 600); await S(R, f('Perlu tindakan'), 141, 'Perlu', 'Perlu tindakan', { tepi: 2 });
    await pt('Tanpa SKU', 142, 0, 'SKU,'); await S(R, btn('Pilih Varian'), 142, 'website:', 'Pilih Varian', { tepi: 2 }); await R.gulir(f('Tidak ada di website'), -1, { k: 142, w: 'klik', ms: 250 }); await K(R, f('Tidak ada di website'), 142, 'Pilih', 'Tidak ada di website');
    await pt('SKU sama di website', 143, 0, 'website:'); await S(R, btn('Pilih'), 143, 'Pilih', 'Pilih yang benar', { tepi: 2 });
    await pt('SKU sama di Shopee', 144, 0, 'Shopee:'); await S(R, P(/^SKU-nya dipakai lebih dari satu/), 144, 'lebih', 'SKU dipakai dua variasi', { tepi: 5 });
    await pt('Kembar', 145, 0, 'Kembar:'); await taruh(R, P('Produk Shopee kembar'), 210); await R.diam({ k: 145, w: 'yang', label: 'Produk Shopee kembar' }); await S(R, [P('Gamis Zahra'), P('Gamis Zahra Terlaris')], 145, 'dua', 'dua produk yang sama', { w: 'dibuat', tepi: 6 }); await K(R, centang(0), 146, 'ditautkan,', 'pilih yang kembar'); await S(R, btn(/^Tautkan yang Dipilih/), 146, 'sama.', 'Tautkan yang Dipilih', { w: 'memakai', tepi: 2 });
    await taruh(R, f('Kembar'), 190); await R.diam({ k: 147, w: 0.03, label: 'saringan' }); await pt('Bukan ready stock', 147, 0.05, 'Bukan'); await S(R, kartu(/^Tunik Alesha$/), 147, 'PO', 'belum bisa ditautkan', { tepi: 0 });
    await pt('Tidak ada di website', 148, 0, 'dijual'); const ak = { css: 'main button[aria-label^="Aksi lain"]', n: -1 }; await G(R, ak, 148, 'di', 380, 350); const ab = { css: 'button, [role=menuitem]', t: 'Abaikan' }; await K(R, ak, 148, 'website?', 'Aksi lain', { muat: ab }); await K(R, ab, 148, 'Abaikan', 'Abaikan', { muat: async () => { await R.jeda(1300); } });
    await R.page.evaluate(() => scrollTo(0, scrollY)); await taruh(R, f('Semua'), 190).catch(() => {}); await R.diam({ k: 149, w: 0.03, label: 'saringan' }); await pt('Stok beda', 149, 0.05, 'beda'); await pt('Stok belum terkirim', 149, 'dan', 'terkirim');
  },
  s20: async (R) => {
    await siap(R, BERES, SP); await taruh(R, P('Tautan produk'), 420); await R.segmen('20'); const a = { css: 'main a', t: /^Belum ada di Shopee/ };
    await S(R, a, 150, 'belum', 'Belum ada di Shopee', { tepi: 0 }); await K(R, a, 151, 'Belum', 'Belum ada di Shopee', { muat: 'Pilih Semua yang Siap' });
    await S(R, chip('Tersembunyi'), 152, 'berhasil', 'Gamis Aruna sudah dibuat', { tepi: 2 }); await K(R, chip('Siap'), 153, 'Siap,', 'Siap'); await K(R, btn('Pilih Semua yang Siap'), 153, 'Semua', 'Pilih Semua yang Siap', { muat: 'Batal Pilih' });
    await R.ketuk(btn('Batal Pilih')); await K(R, chip('Belum siap'), 154, 'Belum', 'Belum siap', { muat: 'Pashmina Kaira' }); await S(R, P('Belum ada kategori', 1), 154, 'kategori.', 'Belum ada kategori', { w: 'misalnya', tepi: 5 });
    await K(R, centang(0), 155, 'Pilih', 'Pashmina Kaira'); await R.ketuk(centang(1)); await R.diam({ k: 155, w: 'produknya,', label: 'dua produk dipilih' }); await K(R, btn('Atur'), 155, 'Atur.', 'Atur', { muat: lem('Kategori Shopee') });
    await R.buka(BUAT); await R.ketuk(btn('Pilih Semua yang Siap')); await R.el('Batal Pilih'); await taruh(R, P('Tunik Alesha'), 260); await R.diam({ k: 156, w: 0.05, label: 'produk siap' }); await S(R, P(/^Mirip produk Shopee/), 156, 'Mirip', 'Mirip produk Shopee', { tepi: 5 });
    await K(R, btn(/^Buat 3 Produk/), 157, 'Buat', 'Buat 3 Produk', { muat: lem('Buat Produk') }); await K(R, lem('Buat Produk'), 157, 'Halamannya', 'Buat Produk', { muat: 'Sedang dibuat dan hasilnya' }); await G(R, P('Sedang dibuat dan hasilnya'), 157, 'tetap', 300, 450);
    R.D.banyak = 'selesai'; await L(R, BUAT, 158, 'selesai dibuat'); await K(R, chip('Tersembunyi'), 158, 'Tersembunyi,', 'Tersembunyi', { muat: 'Gamis Safira' }); await K(R, centang(0), 158, 'produknya,', 'Gamis Aruna', { muat: btn(/^Tampilkan 1 Produk/) }); await K(R, btn(/^Tampilkan 1 Produk/), 158, 'Tampilkan.', 'Tampilkan 1 Produk', { muat: lem('Tampilkan') });
    await L(R, SP, 159, 'Ringkasan', 0.05, () => taruh(R, P('Tautan produk'), 380)); await S(R, { css: 'main a', t: /^Atribut kategori/ }, 159, 'Atribut', 'Atribut kategori', { w: 'isi', tepi: 0 });
  },
  s21: async (R) => {
    await siap(R, { ...BERES, tahanImpor: true }, SP); await taruh(R, P('Tautan produk'), 420); await R.segmen('21'); const a = { css: 'main a', t: /^Impor dari Shopee/ };
    await S(R, a, 160, 'baru', 'Impor dari Shopee', { tepi: 0 }); await K(R, a, 161, 'Impor', 'Impor dari Shopee', { muat: 'Tunik Salwa Original' }); await S(R, btn('Ubah di Setelan'), 161, 'Setelan.', 'Ubah di Setelan', { w: 'diisi', tepi: 5 });
    const h = lipat('HPP'), g = lipat('Diskon grup'), k = lipat('Kata dibuang'); await R.buka(`${SP}?tab=setelan`); await R.ketuk(h); await taruh(R, h, 260); await R.diam({ k: 162, w: 0.03, label: 'Impor produk ke website' }); await S(R, h, 162, 'HPP', 'HPP', { tepi: 0 });
    await tulis(R, MODAL, [[1, 163, 0.05], [2, 163, '45,'], [3, 163, 'modalnya']]); await S(R, B(2), 163, 'Rp110.000.', 'modal Rp110.000');
    await tutup(R); await R.diam({ k: 164, w: 0.03, label: 'Setelan impor' }); await K(R, g, 164, 'Diskon', 'Diskon grup', { muat: 'Mitra Utama' }); await S(R, [baris('Mitra', 1), baris('Mitra Utama', 1)], 164, 'awal', 'diskon awal untuk mitra', { tepi: 4 });
    await K(R, k, 165, 'dibuang', 'Kata dibuang dari nama', { muat: { css: 'main textarea' } }); await S(R, { css: 'main textarea' }, 165, 'Original', 'Original, Termurah', { tepi: 3 });
    await L(R, IMPOR, 166, 'Impor dari Shopee'); await K(R, centang(0), 166, 'produknya,', 'Tunik Salwa'); await K(R, btn(/^Periksa 1 Produk/), 166, 'Periksa,', 'Periksa 1 Produk', { muat: { css: 'main select' } }); await bukaPilihan(R, { css: 'main select' }, { k: 166, w: 'kategori', nama: 'Pilih kategori' }); await pilih(R, 'Tunik', { k: 167, w: 0.03, nama: 'Tunik' });
    await S(R, baris('Tunik Salwa', 2), 167, 'nama,', 'nama, harga, dan stok', { w: 'nama,', w2: 'stoknya,', tepi: 4 }); await K(R, btn(/^Impor 1 Produk/), 167, 'Impor.', 'Impor 1 Produk', { muat: async () => { await R.jeda(1500); } });
    R.D.tahanImpor = false; await R.el('Sudah di website', 20000); await taruh(R, P('Khimar Adiba'), 260); await R.diam({ k: 168, w: 0.05, label: 'selesai diimpor' }); await S(R, baris('Tunik Salwa', 1), 168, 'tertaut,', 'sudah di website', { tepi: 4 });
    await S(R, P(/^Sudah ada di website/), 169, 'Sudah', 'Sudah ada di website', { w2: 'website,', tepi: 5 }); await S(R, btn('Tautkan'), 169, 'Tautkan,', 'Tautkan', { tepi: 5 });
  },
  s22: async (R) => {
    await siap(R, { ...BERES, ...NYALA, izinTua: true }, SP); await R.segmen('22'); const hu = btn('Hubungkan Ulang', 1);
    await K(R, tab('Koneksi'), 170, 'Koneksi.', 'Koneksi', { muat: 'Hubungkan Ulang' }); await S(R, [P('Izin toko'), P(/^Berlaku sampai 20 Nov/)], 170, 'batas', 'batas waktu izin', { tepi: 4 }); await S(R, P(/^Berlaku sampai 20 Nov/), 171, 'Tanggalnya', 'tanggal izin', { tepi: 5 });
    await G(R, P(/^Berlaku sampai 9 Jan/), 171, 'Kalau', 430, 500); await S(R, P(/^Berlaku sampai 9 Jan/), 171, 'peringatan.', 'hampir habis', { w: 'hampir', tepi: 5 });
    await S(R, hu, 172, 'Hubungkan', 'Hubungkan Ulang', { w2: 'Ulang,', tepi: 2 }); await S(R, P(/^Ketuk Hubungkan Ulang, lalu/), 172, 'paling', 'masa izin terpanjang', { w: 'pilih', tepi: 5 }); await S(R, [P('Izin toko', 1), P(/^Berlaku sampai 9 Jan/)], 173, 'berakhir,', 'izin toko', { tepi: 4 });
    Object.assign(R.D, { dijeda: true, izinTua: false }); await L(R, `${SP}?tab=koneksi`, 174, 'Koneksi dijeda', 0.05, () => taruh(R, P('Toko Contoh Cabang'), 220)); await S(R, P(/^Koneksi dijeda\./), 174, 'dijeda?', 'Koneksi dijeda', { w: 'Koneksi', tepi: 6 }); await K(R, btn('Aktifkan Lagi'), 174, 'Aktifkan', 'Aktifkan Lagi', { muat: async () => { await R.jeda(1500); } });
    const z = lipat('Kunci aplikasi', 1); await R.ketuk(z); await taruh(R, btn('Putuskan Toko'), 520); await R.diam({ k: 175, w: 0.03, label: 'Kunci aplikasi dan putuskan toko' }); await S(R, btn('Putuskan Toko'), 175, 'Putuskan', 'Putuskan Toko', { w2: 'Toko', tepi: 2 });
    await K(R, btn('Putuskan Toko'), 176, 0.05, 'Putuskan Toko', { muat: lem('Batal') }); await S(R, { css: '[role=dialog] p', n: -1 }, 176, 'tautan', 'pesanan dan tautan tetap ada', { tepi: 5 });
    await R.ketuk(lem('Batal')); await R.page.evaluate(() => scrollTo(0, 0)); await R.diam({ k: 177, w: 0.03, label: 'Koneksi' }); await S(R, { css: 'main a, main button', t: 'TikTok Shop' }, 177, 'TikTok', 'TikTok Shop', { tepi: 2 });
  },
  s23: async (R) => {
    await siap(R, { ...BERES, gagal: 2 }, SP); await kertas(R, JADWAL.judul, JADWAL.isi, 0, '', JADWAL.ket); await R.segmen('23'); await S(R, { css: '#kertas header' }, 178, 'jadwal', 'jadwal cek', { tepi: 6 });
    for (const [n, k, w, l] of [[1, 179, 'pagi,', 'Tiap pagi, Ringkasan'], [2, 180, 'produk', 'Produk baru, Tertaut semua'], [3, 181, 'Sebelum', 'Sebelum flash sale'], [4, 181, 'Sesudahnya,', 'Sesudah flash sale'], [5, 182, 'awal', 'Awal bulan, Koneksi']]) { await tulis(R, JADWAL, [[n, k, w]]); await S(R, B(n - 1), k, { 1: 'Ringkasan,', 2: 'Tertaut', 3: 'jeda', 4: 'lagi.', 5: 'Koneksi,' }[n], l, n === 1 || n === 5 ? { w2: { 1: 'merah.', 5: 'tokonya.' }[n] } : {}); }
    await tutup(R); await R.diam({ k: 183, w: 0.05, label: 'Ringkasan' }); await S(R, tab('Ringkasan'), 183, 'Ringkasan', 'Ringkasan', { tepi: 2 }); await S(R, lipat('Gagal dikirim'), 183, 'merah', 'yang merah', { tepi: 0 });
  },
};
