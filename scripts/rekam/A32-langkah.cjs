/**
 * Langkah rekam A32 (dijalankan reel.cjs). `sNN` = potongan langkah NN di kamera, `siap…` = di luar kamera. k = nomor kalimat, w = kata.
 * Klik bertanda (*) mengubah data khusus video di toko contoh dan hanya bisa direkam sekali.
 */
const fs = require('fs'), path = require('path');
const FOTO = (n) => path.join(__dirname, 'aset/A32', n);
const tb = (t, n = 0) => ({ t, naik: 'tombol', n }), kt = (t, n = 0) => ({ t, naik: 'kartu', n });
const kolom = (p, n = 0) => ({ css: `input[placeholder="${p}"]`, n });
const tap = async (R, d, ms = 300) => { const e = await R.el(d); await e.scrollIntoViewIfNeeded(); await e.tap(); await R.jeda(ms); };
const isi = async (R, d, v) => { await (await R.el(d)).evaluate((e) => { e.focus(); e.select?.(); }); await R.page.keyboard.press('Backspace'); await R.page.keyboard.type(v); await R.jeda(150); };
const lepas = (R) => R.page.evaluate(() => document.activeElement?.blur());
const cek = (R, n) => R.foto(`cek-${n}`);
const kp = (id) => ({ t: new RegExp(`^No\\. Kirim: ?#${id.slice(0, 8)}`, 'i'), naik: 'kartu' }), di = (id, t, naik = 0, n = 0) => ({ t, dalam: kp(id), naik, n });
const keY = async (R, d, y) => { await (await R.el(d)).evaluate((e, y) => { const b = e.getBoundingClientRect(); scrollTo(0, scrollY + b.top + b.height / 2 - y); }, y); await R.jeda(250); };
/** Bingkai pertama potongan ini = bingkai terakhir potongan sebelumnya, supaya sambungannya mulus. */
const sambung = async (R, n) => {
  await R.segmen(n); const A = process.env.REEL, l = String(+n - 1).padStart(2, '0'), x = JSON.parse(fs.readFileSync(path.join(A, l, 'reel.json'), 'utf8')).butir.filter((b) => b.gambar || b.bingkai).at(-1);
  fs.copyFileSync(path.join(A, l, x.gambar ?? x.bingkai.at(-1)), path.join(A, n, '001.png'));
};
const so = (R, d, k, w, nama, tepi = 4, w2) => R.sorot(d, { k, w, nama, tepi, ...(w2 === undefined ? {} : { w2 }) });
const kl = (R, d, k, w, nama, muat) => R.klik(d, { k, w, nama, ...(muat ? { muat } : {}) });
const gu = (R, d, y, k, w = 0, ms = 600) => R.gulir(d, y, { k, w, ms });
const di2 = (R, k, w, label) => R.diam({ k, w, label, tempat: true });
const { PAKET: { vera: VERA, desi: DESI, rosa: ROSA, tami: TAMI } } = require('./A32-tiruan.cjs'), tiruan = require('./A32-tiruan.cjs');
const siap = async (R, o) => { if (!R.D) R.D = await tiruan(R.page); Object.assign(R.D, o ?? {}); }, Y = 380;
const LIST = '/admin/orders?tab=pengiriman&sub=siap-kirim', REKAP = '/admin/orders/pengiriman/rekap-produk?lihat=semua', a = (s, n = 0) => ({ css: `[aria-label="${s}"]`, n });
const buka = async (R, u, d) => { await R.buka(u); await R.el(d, 25000); await R.jeda(1200); await R.tenang(); };
const OS = tb(/^Orderan Saya/); const sub = (t) => ({ css: 'main button', t }), baris = (sku) => ({ css: 'div.grid', t: new RegExp(`^${sku}`), naik: 1 });
const RK = { t: /pcs perlu diambil/, naik: 2 }, dlm = (sku, t, naik = 0) => ({ t, naik, dalam: baris(sku) }), tombolIsi = (sku) => ({ css: '[aria-label="Isi jumlah yang ketemu di rak"]', dalam: baris(sku) }), kotakC = (v) => a(`Tandai ${v} sudah diambil semua`);
const bukaRekap = async (R) => { await buka(R, REKAP, a('Lihat paket penerima')); const u = await R.page.getByText('Urut: Pcs terbanyak').count(); if (u) await R.ketuk(tb(/^Urut:/)); await R.jeda(1200); };
const tutupCetak = { css: '[data-tutup]' }, bukaCetak = (R) => async () => { await R.el(tutupCetak, 15000); await R.jeda(1800); };
const kotakCetak = (R, sel, tepi = 4, n = 0) => R.page.evaluate(([sel, tepi, n]) => { const f = document.querySelector('#cetak iframe'), b = f.getBoundingClientRect(), sk = +f.dataset.skala, e = [...f.contentDocument.querySelectorAll(sel)].at(n).getBoundingClientRect(), r = (v) => Math.round(v * 100) / 100; return { x: r(b.left + e.left * sk - tepi), y: r(b.top + e.top * sk - tepi), w: r(e.width * sk + 2 * tepi), h: r(e.height * sk + 2 * tepi) }; }, [sel, tepi, n]);
const soCetak = async (R, sel, k, w, nama, o = {}) => R.tambah({ jenis: 'sorot', label: nama, k, w, ...(o.w2 === undefined ? {} : { w2: o.w2 }), kotak: await kotakCetak(R, sel, o.tepi ?? 4, o.n ?? 0) });
const lapis = (R, html) => R.page.evaluate((h) => { document.getElementById('lapis')?.remove(); if (!h) return; const d = document.createElement('div'); d.id = 'lapis'; d.style.cssText = 'position:fixed;inset:0;z-index:2147483600;font-family:Inter,Roboto,sans-serif'; d.innerHTML = h; document.body.appendChild(d); }, html);
/** Pinjam potret potongan lain: layar yang tampil saat butir `label` di potongan `seg`, lalu (kalau ada kata `ws`) kotaknya. */
const pinjam = (R, seg, label, k, w, ws, nama, hilang = {}) => {
  const A = process.env.REEL, b = JSON.parse(fs.readFileSync(path.join(A, seg, 'reel.json'), 'utf8')).butir, i = b.findIndex((x) => x.label === label && x.kotak); if (i < 0) throw Error(`tidak ada ${label} di ${seg}`);
  const x = b.slice(0, i).filter((y) => y.gambar || y.bingkai).at(-1), g = x.gambar ?? x.bingkai.at(-1), n = String(R.segNow), f = `p-${seg}-${g}`; fs.copyFileSync(path.join(A, seg, g), path.join(A, n, f));
  if (w !== null) R.tambah({ jenis: 'diam', label: nama, k, w, tempat: true, gambar: f }); if (ws !== undefined) R.tambah({ jenis: 'sorot', label: nama, k, w: ws, kotak: hilang.kotak ?? b[i].kotak });
};
/** Label barang PO asli dari halaman Produksi; nama adminnya diganti nama contoh. */
const ASET = path.join(__dirname, 'aset/A32'), SCAN = '/admin/orders/pengiriman/2b000ad8-5e6f-4883-a35c-a4e72dcdd073/scan', gbr = (f) => `data:image/${f.endsWith('png') ? 'png' : 'jpeg'};base64,${fs.readFileSync(path.join(ASET, f)).toString('base64')}`;
const kam = async (R, n, ms = 700) => { await R.page.evaluate((n) => __kam(n), n); await R.jeda(ms); }, scan = async (R, n) => { await kam(R, 'meja', 2600); await kam(R, n, 1600); };
const siapScan = async (R) => { await siap(R); await tiruan.kamera(R.page, ASET); };
const labelPO = async (R) => { await R.buka('/admin/orders/produksi/3d73c512-dd35-4038-ac20-a456d9f2d05c'); await R.ketuk(R.btn('Barcode')); await R.jeda(600); await R.ketuk({ css: '.fixed button', t: /^Cetak \d+ Label/ }); await bukaCetak(R)(); await R.page.evaluate(() => { const t = document.querySelector('#cetak iframe').contentDocument; [...t.querySelectorAll('.l-admin')].forEach((e, i) => { e.textContent = ['Sari', 'Rina', 'Sari'][i % 3]; if (i % 3 === 1) e.style.background = '#2563eb'; }); document.querySelector('#cetak b').textContent = 'Label barang PO'; }); await R.jeda(400); };
/** Produk contoh: nama, harga, modal, berat, foto, stok per warna. */
const PRODUK = {
  khimar: { nama: 'Khimar Adiba', desk: 'Khimar instan bahan jersey, adem dan tidak mudah kusut.', harga: '85000', modal: '52000', berat: '200', foto: 'khimar-adiba.jpg', warna: { Black: '12', Mocca: '8' } },
  tunik: { nama: 'Tunik Adiba', desk: 'Bahan katun, adem dan tidak menerawang. Kancing depan.', harga: '145000', modal: '92000', berat: '300', foto: 'tunik-adiba.jpg', warna: { Navy: '10' } },
};
module.exports = {
  lihat: async (R) => { for (const x of process.env.LIHAT.split(',')) { const i = x.indexOf('='); await R.buka(x.slice(i + 1)); await R.jeda(1500); await R.foto(`lihat-${x.slice(0, i)}`); await R.teks(+(process.env.N || 1500), 'main'); } },
  js: async (R) => { if (process.env.U) { await R.buka(process.env.U); await R.jeda(1500); } console.log(await R.page.evaluate(process.env.JS)); await R.foto('js'); },
  node: async (R) => { if (!process.env.POLOS) await siap(R); if (process.env.U) { await R.buka(process.env.U); await R.jeda(1500); } await new Function('R', 'tb', 'kt', 'kolom', 'tap', 'isi', 'lepas', 'cek', 'FOTO', `return (async()=>{${process.env.KODE}})()`)(R, tb, kt, kolom, tap, isi, lepas, cek, FOTO); await R.foto('js'); await R.teks(+(process.env.N || 1200), process.env.S || 'main'); },
  /** Tandai Siap Kirim berurutan (di luar kamera): SIAP=vera,desi,rosa. */
  siapTandai: async (R) => {
    await R.buka('/admin/orders?tab=pengiriman&sub=dikemas'); await R.ketuk(tb('Semua Orderan')); await R.jeda(1200);
    for (const n of process.env.SIAP.split(',')) { await (await (await R.el(kp(tiruan.PAKET[n]), 15000)).$('input[type=checkbox]')).click(); await R.jeda(600); await R.ketuk({ css: 'button', t: /Tandai Siap Kirim/, n: -1 }); await R.jeda(3000); }
  },
  /** Lepas centang Rekap Produk satu per satu (di luar kamera), tanpa menyentuh centang barang episode lain. */
  siapHapusCentang: async (R) => {
    await siap(R, { teman: null }); await bukaRekap(R);
    for (const v of ['Black', 'Mocca', 'Navy']) for (let i = 0; i < 3; i++) { const b = await R.el(kotakC(v)), ada = await b.evaluate((e) => /bg-(leaf|marigold)/.test(e.className)); if (!ada) break; await b.scrollIntoViewIfNeeded(); await b.tap(); await R.jeda(1500); }
    console.log(await R.page.evaluate(() => document.body.innerText.match(/Sudah dicek.*/)?.[0]));
  },
  s01: async (R) => {
    await siap(R); await buka(R, LIST, kp(VERA)); await tap(R, tb('Semua Orderan'), 1500); await R.page.evaluate(() => scrollTo(0, 0)); await R.segmen('01');
    const isiP = di(VERA, /^Tunik Adiba — Navy/), rk = tb('Rekap Produk'), st = di(VERA, /^Ditandai siap/);
    await so(R, isiP, 1, 'paket', 'isi paket Vera', 5); await so(R, rk, 2, 'sekali', 'Rekap Produk', 3);
    await gu(R, kp(VERA), 400, 3, 0, 500); await so(R, isiP, 3, 'barang', 'barang yang diambil', 5); await so(R, di(VERA, 'J&T EZ'), 3, 'kurir', 'kurir', 4);
    await so(R, st, 4, 'ditentukan', 'Ditandai siap', 5); await so(R, R.nav('Tagihan'), 5, 'tagihan', 'Tagihan', 0); await so(R, di(VERA, /^Ongkir/), 5, 'ongkir', 'ongkir', 5);
    await R.gulir(0, 0, { k: 6, w: 0, ms: 500 }); await so(R, st, 6, 'dua', 'tugas admin pembeli', 5); await so(R, rk, 6, 'satu', 'tugas admin gudang', 3); await so(R, kp(VERA), 7, 'urutan', 'satu paket', 0);
  },
  s02: async (R) => {
    await siap(R); await sambung(R, '02'); await buka(R, '/admin/orders?tab=pengiriman', OS); await tap(R, OS, 1200); await buka(R, '/admin/account', 'Dashboard'); await di2(R, 8, 0, 'menu bawah');
    await kl(R, R.nav('Keep & Kirim'), 8, 'Keep', 'Keep & Kirim', async () => { await R.el(OS, 20000); await R.jeda(2000); });
    await kl(R, tb('Pengiriman'), 8, 'Pengiriman', 'Pengiriman', async () => { await R.el(sub('Siap Kirim'), 20000); await R.jeda(2000); });
    await kl(R, tb('Semua Orderan'), 9, 'Semua', 'Semua Orderan', async () => R.jeda(1800)); await so(R, OS, 10, 'Orderan', 'Orderan Saya', 3);
    await kl(R, sub('Siap Kirim'), 11, 'Siap', 'Siap Kirim', async () => { await R.el(kp(VERA), 20000); await R.jeda(1500); });
    await gu(R, kp(VERA), 410, 12, 0, 500); await so(R, kp(VERA), 12, 'paket', 'paket Vera', 0); await so(R, di(VERA, /^Ditandai siap/), 13, 'siapa', 'Ditandai siap', 5);
    await R.gulir(0, 0, { k: 14, w: 0, ms: 400 }); await kl(R, sub('Dikemas'), 14, 'Dikemas', 'Dikemas', async () => { await R.el(kp(TAMI), 20000); await R.jeda(1500); }); await gu(R, kp(TAMI), 430, 15, 0, 500); await so(R, kp(TAMI), 15, 'dikirim', 'paket Tami masih menunggu', 0);
    await R.page.evaluate(() => scrollTo(0, 0)); await R.ketuk(sub('Siap Kirim')); await R.el(kp(ROSA), 20000); await R.jeda(1200); await keY(R, kp(VERA), 410); await di2(R, 16, 0, 'Siap Kirim'); await so(R, di(VERA, 'Vera'), 16, 'Vera', 'Vera', 6);
    await gu(R, di(DESI, 'Desi'), 300, 16, 'Desi', 300); await so(R, di(DESI, 'Desi'), 16, 'Desi', 'Desi', 6); await gu(R, di(ROSA, 'Rosa'), 300, 16, 'Rosa', 300); await so(R, di(ROSA, 'Rosa'), 16, 'Rosa', 'Rosa', 6);
  },
  s03: async (R) => {
    await siap(R); await sambung(R, '03'); await R.gulir(0, 0, { k: 17, w: 0, ms: 600 }); await kl(R, tb('Rekap Produk'), 17, 'Rekap', 'Rekap Produk', async () => { await R.el(a('Lihat paket penerima'), 25000); await R.jeda(2000); });
    const rk = RK; await so(R, { t: /^Barang yang perlu diambil/ }, 18, 'semua', 'paket di Siap Kirim', 5); await so(R, rk, 19, 'tertulis', '3 paket, 10 pcs', 4);
    const br = baris('KHMRT1'); await gu(R, br, 420, 20, 0, 450); await so(R, br, 20, 'Khimar', 'Khimar Adiba Black', 0); await so(R, a('Isi jumlah yang ketemu di rak'), 21, 'tertulis', '6 pcs', 7);
    await kl(R, a('Lihat paket penerima'), 22, 'panah', 'panah', async () => { await R.el({ t: /^Masuk ke/i }); await R.jeda(400); }); await so(R, { t: /^Masuk ke 3 paket/i, naik: 1 }, 23, 'nama', 'paket penerima', 2);
    const c = { css: 'input[aria-label="Cari produk, SKU, atau varian"]' }; await R.gulir(0, 0, { k: 24, w: 0, ms: 400 }); await kl(R, c, 24, 'Cari', 'cari'); await R.ketik('mocca', { k: 24, w: 'produk', per: .1 }); await so(R, baris('KHMRT2'), 24, 'warna', 'hasil Mocca', 0);
    await isi(R, c, ''); await R.page.keyboard.press('Backspace'); await lepas(R); await R.jeda(700); await di2(R, 25, 0, 'semua barang'); await kl(R, tb(/^Urut:/), 25, 'pcs', 'urutan', async () => R.jeda(500)); await so(R, tb(/^Urut:/), 25, 'terbanyak', 'pcs terbanyak', 3);
    await so(R, rk, 26, 'daftarnya', 'ringkasan per gudang', 4);
  },
  s04: async (R) => {
    await siap(R, { teman: null }); await sambung(R, '04'); await bukaRekap(R); await di2(R, 27, 0, 'Rekap Produk'); await so(R, RK, 27, 'barangnya', 'daftar ambil barang', 0);
    await labelPO(R); await di2(R, 28, 0, 'label barang PO'); await soCetak(R, '.l-admin', 28, 'admin', 'nama admin'); await soCetak(R, '.l-reseller-name', 29, 'pembeli#2', 'nama pembeli'); await soCetak(R, '.l-reseller', 30, 'label', 'nama di label');
    await bukaRekap(R); await keY(R, baris('TNKDB1'), 480); await di2(R, 31, 0, 'Rekap Produk'); await so(R, baris('TNKDB1'), 31, 'Navy', 'Tunik Adiba Navy', 0); await kl(R, kotakC('Navy'), 31, 'kotak', 'kotak centang', async () => R.jeda(1300));
    await so(R, baris('KHMRT2'), 32, 'Khimar', 'Khimar Adiba Mocca', 0); await kl(R, kotakC('Mocca'), 32, 'centang', 'centang Mocca', async () => R.jeda(1300));
    await R.gulir(0, 0, { k: 33, w: 0, ms: 400 }); await so(R, { t: /^Sudah dicek/ }, 33, 'Sudah', 'Sudah dicek 2 dari 3 SKU', 5); await so(R, { t: /^Sudah dicek/, naik: 2 }, 34, 'jenis', 'yang belum diambil', 0);
    await so(R, tb('Semua Orderan'), 35, 'Semua', 'Semua Orderan', 3);
    R.D.teman = 'Bayu'; await bukaRekap(R); await keY(R, baris('KHMRT2'), 430); await di2(R, 36, 'HP', 'layar HP teman'); await so(R, kotakC('Mocca'), 36, 'teman', 'centang terlihat', 4); await so(R, dlm('KHMRT2', /^Dicentang/), 37, 'nama', 'nama dan jam', 5);
    R.D.teman = null; await bukaRekap(R); await di2(R, 38, 0, 'layar Anda'); await so(R, tb('Orderan Saya'), 38, 'Orderan', 'Orderan Saya', 3); await so(R, tb('Hapus Centang'), 39, 'Hapus', 'Hapus Centang', 5);
  },
  s05: async (R) => {
    await siap(R); await sambung(R, '05'); await bukaRekap(R); const B = baris('KHMRT1'); await gu(R, B, 300, 40, 0, 500); await so(R, B, 40, 'Black', 'Khimar Adiba Black', 0); await kl(R, tombolIsi('KHMRT1'), 41, 'angka', '6 pcs', async () => { await R.el('Berapa pcs yang ketemu di rak?'); });
    await kl(R, a('Kurangi'), 42, 'minus', 'tombol minus', async () => { await R.el('Kurang 1 pcs'); await R.jeda(1500); }); await so(R, dlm('KHMRT1', 'Kurang 1 pcs'), 43, 'Kurang', 'Kurang 1 pcs', 4);
    const paket = { t: /^Masuk ke 3 paket/i, naik: 1 }, brs = (n) => ({ t: n, naik: 1, dalam: paket }); await gu(R, paket, 400, 44, 0, 400); await so(R, { t: /^Saran:/ }, 44, 'saran', 'saran paket', 4); await so(R, [brs('Vera'), brs('Desi')], 45, 'Vera', 'Vera dan Desi', 3); await so(R, brs('Rosa'), 45, 'Rosa', 'paket Rosa', 3); await so(R, brs('Rosa'), 46, 'Rosa', 'kabari untuk Rosa', 3);
    await so(R, brs('Rosa'), 47, 'Rosa', 'pilihan Rosa', 3);
    const kb = tb(/^Kurang barang/); await gu(R, kb, 330, 48, 0, 400); await kl(R, kb, 48, 'Kurang', 'Kurang barang', async () => R.jeda(700)); await so(R, { css: 'div.grid', t: /^KHMRT1/ }, 48, 'semuanya', 'yang kurang saja', 0);
    await so(R, tb('Ada semua'), 49, 'Ada', 'Ada semua', 5); await R.ketuk(kb);
    const st = { css: 'main a', t: /^Stok / }; await buka(R, '/admin/account', 'Dashboard'); await keY(R, st, 430); await di2(R, 50, 0, 'menu Akun'); await so(R, st, 50, 'Stok', 'Stok Opname', 0);
  },
  s06: async (R) => {
    await siap(R); await sambung(R, '06'); await buka(R, LIST, kp(TAMI)); await tap(R, tb('Semua Orderan'), 1200); await keY(R, kp(TAMI), 420); await di2(R, 51, 0, 'Siap Kirim'); await so(R, kp(TAMI), 51, 'Tami', 'paket Tami', 0); await so(R, di(TAMI, /^Khimar Adiba/), 52, 'Mocca', 'Khimar Adiba Mocca', 5);
    const M = baris('KHMRT2'); await bukaRekap(R); await keY(R, M, 430); await di2(R, 53, 0, 'Rekap Produk'); await so(R, kotakC('Mocca'), 53, 'lepas', 'centangnya lepas', 5); await so(R, dlm('KHMRT2', /^Tadi 1/), 53, 'Tadi', 'Tadi 1, sekarang 3', 5);
    await so(R, tombolIsi('KHMRT2'), 54, 'ambil', '3 pcs', 6); await kl(R, kotakC('Mocca'), 54, 'centang', 'centang ulang', async () => R.jeda(1500));
    await so(R, tombolIsi('KHMRT2'), 55, 'Angkanya', 'angka pcs', 6); await R.gulir(0, 0, { k: 56, w: 0, ms: 400 }); await so(R, RK, 56, 'sepakati', 'jumlah paket hari ini', 0); await so(R, { t: /^Diperbarui/ }, 57, 'siang', 'jam batas', 5);
    await kl(R, tb('Muat ulang'), 58, 'Muat', 'Muat ulang', async () => R.jeda(2500)); await so(R, RK, 58, 'berangkat', '4 paket, 12 pcs', 0);
  },
  s07: async (R) => {
    await siap(R); await sambung(R, '07'); await bukaRekap(R); const wa = tb('Salin untuk WA'), ct = tb('Cetak / PDF'); await so(R, wa, 59, 'daftarnya', 'kirim daftarnya', 3);
    await R.page.context().grantPermissions(['clipboard-read', 'clipboard-write'], { origin: R.B }); await kl(R, wa, 60, 'Salin', 'Salin untuk WA', async () => R.jeda(500)); const jam = (x) => x.replace(/(2026, )\d\d\.\d\d/, '$113.05'), t = jam(await R.page.evaluate(() => navigator.clipboard.readText()));
    const e = (x) => x.replace(/[&<>]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' })[c]).replace(/\*([^*\n]+)\*/g, '<b>$1</b>').replace(/_([^_\n]+)_/g, '<i>$1</i>');
    await lapis(R, `<div style="position:absolute;inset:0;background:#ECE7DF"></div><div style="position:absolute;left:0;right:0;top:0;height:92px;background:#fff;display:flex;align-items:flex-end;padding:0 18px 14px;gap:12px;box-shadow:0 1px 2px rgba(0,0,0,.12);color:#222126"><span style="font-size:22px">←</span><span style="width:36px;height:36px;border-radius:50%;background:#27228F;color:#fff;display:grid;place-items:center;font-weight:700">J</span><b style="font-size:17px;padding-bottom:7px">Joko Gudang</b></div><div id="gelembung" style="position:absolute;right:12px;top:150px;width:318px;background:#D9F5CF;border-radius:14px 4px 14px 14px;padding:12px 14px;font-size:14px;line-height:1.42;color:#222126;white-space:pre-wrap;box-shadow:0 1px 1px rgba(0,0,0,.12)">${e(t.trim())}</div>`);
    await di2(R, 60, 'tempel', 'chat WA'); await so(R, { css: '#gelembung' }, 61, 'nama', 'isi daftar', 2);
    await lapis(R, ''); await di2(R, 62, 0, 'Rekap Produk'); await kl(R, ct, 62, 'Cetak', 'Cetak / PDF', bukaCetak(R)); await R.page.evaluate(() => { const t = document.querySelector('#cetak iframe').contentDocument; for (const e of t.querySelectorAll('.meta div')) e.innerHTML = e.innerHTML.replace(/(2026, )\d\d\.\d\d/, '$113.05'); __besarkan(2.05, 0, 0); });
    await R.jeda(400); await di2(R, 63, 0, 'kertas diperbesar'); await soCetak(R, 'tbody .box', 63, 'kotak', 'kotak centang', { tepi: 5 }); await R.page.evaluate(() => __besarkan(2.05, 340, 0)); await R.jeda(400); await di2(R, 63, 'nomor', 'bagian kanan'); await soCetak(R, 'tbody td.sub', 63, 'paket', 'nomor paket', { tepi: 4 });
    await soCetak(R, '.sign', 64, 'mengambil', 'Diambil oleh, Dicek oleh', { tepi: 5 });
    await R.ketuk(tutupCetak); await R.jeda(600); await di2(R, 65, 0, 'Rekap Produk'); await so(R, RK, 65, 'berubah', 'isi daftar', 0); await so(R, [wa, ct], 65, 'Kirim', 'kirim ulang', 3);
  },
  /** Potret label asli (Barcode › Cetak) untuk adegan kamera, lalu jalankan A32-adegan-kamera.py. */
  siapLabel: async (R) => {
    await siap(R); await R.buka('/admin/barcode');
    for (const [q, ...w] of [['khimar adiba', 'black', 'mocca'], ['tunik adiba', 'navy']]) {
      await R.buka('/admin/barcode'); await isi(R, kolom('Cari nama produk…'), q); await R.jeda(1800); await R.ketuk({ css: 'button', t: 'Pilih semua' }); await R.ketuk(tb(/^Cetak \(/)); await bukaCetak(R)(); await R.jeda(500);
      const f = R.page.frameLocator('#cetak iframe'), t = await f.locator('.label').allInnerTexts();
      for (const n of w) await f.locator('.label').nth(t.findIndex((x) => x.toLowerCase().includes(n))).screenshot({ path: path.join(ASET, `label-${n}.png`) });
    }
  },
  s08: async (R) => {
    await siap(R); await sambung(R, '08'); await buka(R, LIST, kp(VERA)); await tap(R, tb('Semua Orderan'), 1200); await keY(R, kp(VERA), 420); await di2(R, 66, 0, 'Siap Kirim'); await so(R, kp(VERA), 66, 'paket', 'paket Vera', 0);
    await so(R, di(VERA, 'Vera'), 67, 'Kembali', 'Vera', 6); await kl(R, di(VERA, 'Detail', 'tombol'), 67, 'Detail', 'Detail', async () => { await R.el('Tujuan Pengiriman', 25000); await R.jeda(1500); });
    const K = { t: /Khimar Adiba$/, naik: 'kartu' }, T = { t: /Tunik Adiba$/, naik: 'kartu' }; await gu(R, { t: /^Isi Paket/ }, 220, 68, 0, 500);
    await so(R, K, 68, 'Khimar', 'Khimar Adiba Black 2 pcs', 0); await so(R, T, 68, 'Tunik', 'Tunik Adiba Navy 1 pcs', 0); await so(R, [T, K], 69, 'Cocokkan', 'isi paket', 3);
    await buka(R, LIST, kp(VERA)); await keY(R, kp(DESI), 430); await di2(R, 70, 0, 'Siap Kirim'); await so(R, kp(DESI), 70, 'Desi', 'paket Desi', 0); await gu(R, kp(ROSA), 420, 71, 0, 500); await so(R, kp(ROSA), 71, 'Rosa', 'paket Rosa', 0);
  },
  /** Kosongkan scan paket Vera supaya langkah 9 bisa direkam ulang; penanda Siap Kirim ikut lepas, jadi tandai lagi (SIAP=vera). */
  siapReset: async (R) => { await siap(R); await buka(R, SCAN, tb('Reset scan paket')); await R.ketuk(tb('Reset scan paket')); await R.jeda(900); await R.ketuk({ css: '.fixed button', t: /^Ya, reset/ }); await R.jeda(3000); await R.teks(150, 'main'); },
  s09: async (R) => {
    await siapScan(R); await sambung(R, '09'); await buka(R, LIST, kp(VERA)); await keY(R, kp(VERA), 420); await di2(R, 72, 0, 'Siap Kirim'); const sp = di(VERA, 'Scan Packing', 'tombol'); await so(R, di(VERA, /^Tunik Adiba — Navy/), 72, 'warnanya', 'isi paket', 5); await so(R, sp, 72, 'Scan', 'Scan Packing', 3); await so(R, sp, 73, 'opsional', 'opsional', 3);
    await lapis(R, `<div style="position:absolute;inset:0;background:#E3E4E8"></div><img id="lbl" src="${gbr('label-black.png')}" style="position:absolute;left:35px;top:290px;width:320px;background:#fff;padding:12px;box-shadow:0 6px 18px rgba(0,0,0,.18)">`); await R.jeda(300); await di2(R, 74, 0, 'label QR'); await so(R, { css: '#lbl' }, 74, 'label', 'label QR', 4); await lapis(R, '');
    await di2(R, 75, 0, 'Siap Kirim'); await kl(R, sp, 75, 'Scan', 'Scan Packing', async () => { await R.el(tb('Kamera'), 25000); await R.jeda(1800); });
    if (await R.page.evaluate(() => { const c = document.querySelector('main label input[type=checkbox]'); if (c?.checked) { c.click(); return true; } })) { await lepas(R); await R.jeda(500); await di2(R, 75, 'Packing', 'halaman Scan Packing'); }
    await kam(R, 'meja', 100); await kl(R, tb('Kamera'), 76, 'Kamera', 'Kamera', async () => { await R.el('Arahkan ke QR label'); await R.jeda(1500); }); const U = { css: '.fixed.inset-0 [role=status]' };
    await kam(R, 'black', 1700); await di2(R, 76, 'label', 'Black pertama'); await so(R, U, 77, 'Satu', '1 dari 2 pcs', 3); await scan(R, 'black2'); await di2(R, 77, 'masukkan', 'Black kedua');
    await scan(R, 'mocca'); await di2(R, 78, 'Mocca', 'Mocca'); await so(R, U, 79, 'peringatan', 'Bukan isi paket ini', 3); await scan(R, 'black'); await di2(R, 80, 'lebih', 'Black lagi'); await so(R, U, 80, 'Sudah', 'Sudah lengkap', 3);
    await scan(R, 'navy'); await R.foto('scan-navy'); await di2(R, 81, 'di-scan', 'Navy masuk'); await so(R, U, 81, 'Paket', 'Paket lengkap', 3);
    await kl(R, { css: '.fixed button[aria-label="Tutup kamera"]', n: -1 }, 82, 0, 'tutup kamera', async () => { await R.page.evaluate(() => scrollTo(0, 0)); await R.jeda(900); }); await so(R, { css: 'main p', t: /^Paket lengkap/ }, 82, 'ditutup', 'Paket lengkap', 5); await so(R, tb('Selesai & Kirim'), 83, 'Selesai', 'Selesai & Kirim', 3);
    const ql = tb('Cetak Label QR'); await gu(R, ql, 430, 84, 0, 500); await so(R, ql, 84, 'cetak', 'Cetak Label QR', 3);
  },
  /** (*) YA=1 benar-benar menandai Vera, Desi, dan Tami Sedang Dikirim (sekali saja); tanpa YA berhenti di lembar konfirmasi. */
  s10: async (R) => {
    await siap(R, { dicetak: [] }); await sambung(R, '10'); await buka(R, LIST, kp(VERA)); const cb = (id) => ({ css: 'input[type=checkbox]', dalam: kp(id) }), pilih = (id, nama) => kl(R, cb(id), 85, nama, `centang ${nama}`, async () => R.jeda(400));
    await keY(R, di(VERA, 'Vera'), 330); await di2(R, 85, 0, 'Siap Kirim'); await pilih(VERA, 'Vera'); await gu(R, di(DESI, 'Desi'), 330, 85, 'Desi', 300); await pilih(DESI, 'Desi'); await gu(R, di(TAMI, 'Tami'), 450, 85, 'Tami', 300); await pilih(TAMI, 'Tami');
    await gu(R, di(ROSA, 'Rosa'), 300, 86, 0, 400); await so(R, di(ROSA, 'Rosa'), 86, 'Rosa', 'Rosa tidak dicentang', 6);
    await kl(R, { css: 'button', t: /^Cetak Label Alamat/ }, 87, 'Cetak', 'Cetak Label Alamat', bukaCetak(R)); await R.jeda(1500); await di2(R, 87, 'tempel', 'label alamat');
    await soCetak(R, '.recipient', 88, 'nama', 'nama di label Vera', { tepi: 3 }); await soCetak(R, '.items', 88, 'isi', 'isi paket Vera', { tepi: 3 });
    R.D.dicetak = [VERA, DESI, TAMI]; await R.ketuk(tutupCetak); await R.jeda(1500); await di2(R, 89, 0, 'Siap Kirim');
    await kl(R, { css: 'button', t: /^Tandai Sedang Dikirim/, n: -1 }, 89, 'Tandai', 'Tandai Sedang Dikirim', { t: /^Ya, Tandai Dikirim/ }); await so(R, { t: /^Yang akan terjadi/, naik: 1 }, 90, 'keterangannya', 'yang akan terjadi', 2);
    if (!process.env.YA) return;
    await kl(R, tb(/^Ya, Tandai Dikirim/), 90, 'Ya', 'Ya, Tandai Dikirim', async () => { await R.page.waitForFunction(() => !/Ya, Tandai Dikirim/.test(document.body.innerText), null, { timeout: 40000 }); await R.jeda(2500); });
    await module.exports.s10b(R);
  },
  /** Sesudah paketnya ditandai: Sedang Dikirim (bisa dipotret ulang). */
  s10b: async (R) => {
    if (!R.D) { await siap(R, { dicetak: [VERA, DESI, TAMI] }); await R.segmen('10', true); const b = R.butir().find((x) => x.k === 91); if (b) R.potong(b.no); await buka(R, LIST, sub('Siap Kirim')); await tap(R, tb('Semua Orderan'), 1000); }
    await R.ketuk(sub('Sedang Dikirim')); await R.el(kp(VERA), 20000); await R.jeda(1500); await R.page.evaluate(() => scrollTo(0, 0)); await R.jeda(300); await di2(R, 91, 'pindah', 'Sedang Dikirim'); await so(R, kp(await R.page.evaluate(() => document.body.innerText.match(/No\. Kirim: ?#(\w{8})/)[1].toLowerCase())), 91, 'pelanggannya', 'paketnya pindah', 0);
    await gu(R, kp(DESI), 420, 92, 0, 600); await so(R, kp(DESI), 92, 'serahkan', 'serahkan ke kurir', 0); 
    await so(R, di(DESI, /^(No\. )?Resi/), 93, 'Resinya', 'resi belum diisi', 5); await so(R, di(DESI, 'Sari'), 93, 'Admin', 'admin pembeli', 4);
  },
  /** (*) Batalkan Siap Kirim paket Rosa. */
  s11: async (R) => {
    await siap(R); await sambung(R, '11'); await R.ketuk(sub('Siap Kirim')); await R.el(kp(ROSA), 20000); await R.jeda(1500); await R.page.evaluate(() => scrollTo(0, 0)); await R.jeda(300); await di2(R, 94, 0, 'Siap Kirim'); await so(R, kp(ROSA), 94, 'Rosa', 'tinggal paket Rosa', 0);
    await gu(R, kp(ROSA), 420, 95, 0, 500); await so(R, di(ROSA, /^Tunik Adiba — Navy/), 95, 'barangnya', 'barang belum lengkap', 5); await kl(R, di(ROSA, 'Detail', 'tombol'), 96, 'Detail', 'Detail', async () => { await R.el('Tujuan Pengiriman', 25000); await R.jeda(1500); });
    const bt = tb('Batalkan Siap Kirim'), pk = { t: /^Ditandai Siap Kirim/ }; await gu(R, bt, 480, 96, 'paketnya', 700); await R.foto('simpan-penanda'); fs.writeFileSync(path.join(process.env.REEL, 'simpan-penanda.json'), JSON.stringify(await R.kotak(pk, 0)));
    await kl(R, bt, 96, 'Batalkan', 'Batalkan Siap Kirim', async () => { await R.page.waitForFunction(() => !/Batalkan Siap Kirim/.test(document.body.innerText), null, { timeout: 30000 }); await R.jeda(1500); });
    await buka(R, '/admin/orders?tab=pengiriman&sub=dikemas', kp(ROSA)); await keY(R, kp(ROSA), 430); await di2(R, 97, 'Dikemas', 'Dikemas'); await so(R, kp(ROSA), 97, 'tidak', 'paket Rosa di Dikemas', 0); await so(R, di(ROSA, /^Tunik Adiba — Navy/), 98, 'Tunik', '2 Tunik Adiba', 5); await so(R, tb(/^Ready Lengkap/), 99, 'ditandai', 'ditandai lagi nanti', 3);
    await buka(R, LIST, sub('Siap Kirim')); await di2(R, 100, 0, 'Siap Kirim kosong'); await so(R, sub('Siap Kirim'), 100, 'hilang', 'Siap Kirim', 3);
    fs.copyFileSync(path.join(process.env.REEL, 'simpan-penanda.png'), path.join(process.env.REEL, '11', 's-penanda.png')); R.tambah({ jenis: 'diam', label: 'penanda Siap Kirim', k: 101, w: 0, tempat: true, gambar: 's-penanda.png' }); const k = JSON.parse(fs.readFileSync(path.join(process.env.REEL, 'simpan-penanda.json'), 'utf8'));
    R.tambah({ jenis: 'sorot', label: 'penanda hilang sendiri', k: 101, w: 'isi', kotak: k }); R.tambah({ jenis: 'sorot', label: 'tanya admin pembeli', k: 102, w: 'Tanya', kotak: k });
  },
  s12: async (R) => {
    if (!R.D) await siap(R); await sambung(R, '12'); R.segNow = '12';
    pinjam(R, '01', 'isi paket Vera', 103, 0); pinjam(R, '02', 'Siap Kirim', 104, 0); pinjam(R, '02', 'paket Tami masih menunggu', 104, 'bereskan', 'ongkirnya', 'ongkir dan paketnya'); pinjam(R, '02', 'Siap Kirim', 104, 'tandai', 'Siap', 'Siap Kirim');
    pinjam(R, '03', 'Rekap Produk', 105, 0, 'Rekap', 'Rekap Produk'); pinjam(R, '03', '3 paket, 10 pcs', 105, 'ambil', 'barangnya', 'ambil semuanya'); pinjam(R, '02', 'paket Vera', 106, 0, 'satu', 'baru satu paket');
    const izin = (t) => ({ css: 'button[role=switch]', t: new RegExp(`^${t}`) }), menu = { css: 'main a, a', t: /^Manajemen Admin/ }, tab = (t) => ({ css: '.sticky button', t });
    await require('./A15-tiruan.cjs')(R.page, { rani: true, izinRani: [] }); await buka(R, '/admin/account', 'Dashboard'); await keY(R, menu, 430); await di2(R, 107, 0, 'menu Akun');
    await kl(R, menu, 107, 'Manajemen', 'Manajemen Admin', async () => { await R.el('Tambah Admin Baru', 25000); await R.jeda(1500); }); await R.ketuk(tab('Perizinan Admin')); await R.ketuk({ css: 'section button', t: /Bayu Saputra/ }); await R.jeda(900);
    if (!(await R.page.getByText('Kelola pengiriman', { exact: true }).count())) await R.ketuk({ css: 'button[aria-expanded]', t: /^Pesanan/ }); await keY(R, izin('Scan packing pengiriman'), 400).catch(() => {}); await R.gulir(izin('Scan packing pengiriman'), 400, { k: 108, w: 0, ms: 100 }).catch(() => {}); await R.foto('izin');
    await di2(R, 108, 0, 'izin admin gudang'); await kl(R, izin('Kelola pengiriman'), 108, 'Kelola', 'Kelola pengiriman'); await kl(R, izin('Scan packing pengiriman'), 108, 'Scan', 'Scan packing pengiriman'); await kl(R, izin('Cetak dokumen pesanan'), 108, 'Cetak', 'Cetak dokumen pesanan');
    await so(R, izin('Scan packing pengiriman'), 109, 'Scan', 'Scan packing saja', 0); await so(R, izin('Kelola pengiriman'), 110, 'Kelola', 'Kelola pengiriman', 0);
  },
  s13: async (R) => {
    await sambung(R, '13'); R.segNow = '13'; pinjam(R, '03', 'Rekap Produk', 111, 0); pinjam(R, '02', 'Dikemas', 112, null, undefined); const list = (k, w, ws, n) => pinjam(R, '02', 'Dikemas', k, w, ws, n, { kotak: { x: 107, y: 170, w: 92, h: 30 } });
    list(112, 0, 'Siap', 'Siap Kirim'); pinjam(R, '03', 'Rekap Produk', 113, 0, 'Rekap', 'Rekap Produk'); pinjam(R, '03', '3 paket, 10 pcs', 113, 'ambil', 'barangnya', 'ambil semuanya'); pinjam(R, '05', 'Kurang 1 pcs', 114, 0, 'jumlahnya', 'Kurang 1 pcs');
    pinjam(R, '08', 'isi paket', 115, 0, 'Kemas', 'isi paket'); pinjam(R, '09', 'Paket lengkap', 115, 'cek', 'Scan', 'Paket lengkap'); pinjam(R, '10', 'nama di label Vera', 116, 0, 'alamatnya', 'label alamat'); pinjam(R, '10', 'Tandai Sedang Dikirim', 116, 'baru', 'Tandai', 'Tandai Sedang Dikirim');
    pinjam(R, '10', 'serahkan ke kurir', 117, 0, 'serahkan', 'serahkan ke kurir'); list(118, 0, 'Siap', 'Siap Kirim'); pinjam(R, '11', 'tinggal paket Rosa', 119, 0, 'paket', 'paket yang belum dikirim'); pinjam(R, '11', 'barang belum lengkap', 120, 0, 'alasannya', 'alasannya'); pinjam(R, '01', 'isi paket Vera', 121, 0);
  },
  /** (*) Produk ready stock P=khimar|tunik. YA=1 menyimpan. */
  siapProduk: async (R) => {
    const o = PRODUK[process.env.P], tab = (t) => ({ css: '[role=tab]', t }), T = (t, n = 0) => ({ t, naik: 'tombol', n });
    await R.buka('/admin/products/new'); await R.page.evaluate(() => { for (const k of Object.keys(localStorage)) if (/draft|draf/i.test(k)) localStorage.removeItem(k); }); await R.buka('/admin/products/new');
    await R.ketuk(T('Ready Stok')); await isi(R, kolom('Contoh: Helga Bag'), o.nama);
    await isi(R, kolom('Cari brand…'), 'Naura Daily'); await R.jeda(600); await R.ketuk({ css: 'main button', t: /^Naura Daily/ });
    await isi(R, { css: 'textarea' }, o.desk);
    await R.ketuk(tab('Variasi')); await R.ketuk(T('Tambah Grup Variasi')); await isi(R, kolom('Contoh: Warna, Ukuran, Bahan…', -1), 'Warna');
    for (const [i, v] of Object.keys(o.warna).entries()) { if (i) await R.ketuk(T('Tambah Opsi', -1)); await isi(R, kolom(`Opsi ${'ABC'[i]}`), v); }
    await R.ketuk(tab('Harga')); await isi(R, kolom('Contoh: 189000'), o.harga); await R.ketuk(T('Harga langsung')); await isi(R, kolom('Harga pokok produksi'), o.modal);
    await R.ketuk(tab('Berat')); await isi(R, kolom('Contoh: 450'), o.berat); await R.ketuk(tab('Stok')); await isi(R, kolom('Contoh: 50'), Object.values(o.warna)[0]);
    await R.ketuk(tab('Foto')); const p = R.page.waitForEvent('filechooser'); await (await R.el({ t: /^Tambah Foto/, naik: 'tombol' })).tap(); await (await p).setFiles([FOTO(o.foto)]); await R.el({ css: '[data-photo-index="0"]' }, 30000);
    for (const t of ['Variasi', 'Harga', 'Stok', 'Foto']) { await R.ketuk(tab(t)); await R.page.screenshot({ path: path.join(process.env.REEL, `sk-${t}.png`), fullPage: true }); }
    if (!process.env.YA) return;
    await (await R.el({ css: 'button', t: 'Simpan' })).tap(); await R.page.waitForFunction(() => /(Produk|Perubahan) tersimpan pukul/.test(document.body.innerText), null, { timeout: 120000 }); console.log(R.page.url());
  },
  siapPelanggan: async (R) => {
    for (const x of process.env.PELANGGAN.split(',')) {
      const [n, hp, pw] = x.split('|'); await R.buka('/admin/customers'); await R.ketuk({ t: /Tambah Pelanggan/, naik: 'tombol' });
      await isi(R, kolom('Nama lengkap *'), n); await isi(R, kolom('Nomor WhatsApp *'), hp);
      await isi(R, { css: 'input[placeholder*="assword"], input[placeholder*="andi"]' }, pw); await lepas(R); await cek(R, `pel-${n}`);
      await tap(R, { css: 'button', t: 'Simpan', n: -1 }); await R.jeda(3500); await cek(R, `pel2-${n}`); await R.teks(300, 'main');
    }
  },
  /** (*) Pesanan manual + tagihan barang lunas tunai: PESAN="<id pelanggan>|<dusty>|<black>;…". */
  siapPesan: async (R) => {
    for (const x of process.env.PESAN.split(';')) {
      const [hp, ...q] = x.split('|'), p = R.page; await R.buka('/admin/customers'); await isi(R, { css: 'main input[placeholder^="Cari nama"]' }, hp); await R.jeda(2500);
      await R.ketuk({ t: 'Buat Pesanan', naik: 'tombol' }); await R.jeda(1500); await isi(R, kolom('Cari nama produk…'), q[0]); await R.jeda(2000); await R.ketuk({ css: 'button', t: new RegExp(`^${q[0]}`) }); await R.jeda(800);
      for (const s of q.slice(1)) { const [v, n] = s.split('='); await p.getByLabel(`Qty ${v}`, { exact: true }).fill(n); }
      await R.ketuk({ css: 'button', t: /^Buat Pesanan/, n: -1 }); await R.jeda(4500); console.log(p.url()); await R.teks(400, 'main'); await cek(R, `ps-${hp}`);
    }
  },
  /** (*) Buat Tagihan Saja untuk semua yang sudah ready, lalu Catat Pembayaran tunai: KEEP="<id keep>,…". */
  siapLunas: async (R) => {
    const p = R.page;
    for (const c of process.env.KEEP.split(',')) {
      await R.buka(`/admin/orders/keranjang/${c}`); await p.getByText('Sudah Ready').first().click(); await R.jeda(700); await p.locator('main input[type=checkbox]').first().click(); await R.jeda(400);
      await p.getByRole('button', { name: /^Buat Tagihan Saja/ }).click(); await p.getByRole('button', { name: /^Lanjut/ }).last().click(); await R.jeda(1200); await cek(R, 'tg'); await p.getByRole('button', { name: 'Terbitkan Tagihan' }).last().click();
      await p.getByText(/^Catat Pembayaran$/).first().click({ timeout: 25000 }); await R.jeda(1200); await p.getByRole('button', { name: 'Tunai', exact: true }).click(); await R.jeda(500);
      await p.getByRole('button', { name: /^Catat Pembayaran/ }).last().click(); await R.jeda(5000); await cek(R, 'lunas'); await R.teks(500, 'main');
    }
  },
  /** (*) Request Kirim dari Keep sampai lembar konfirmasi (YA=1 = langsung dibuat): KIRIM="<keep>|<dusty>|<black>|<alamat>|<kecamatan>|<kodepos>|<kurir atau ?>|<nama pengirim dropship>". */
  siapKirim: async (R) => {
    const p = R.page, [c, d, b, al, kec, kp, kurir, drop] = process.env.KIRIM.split('|');
    const kk = (s) => p.evaluate((s) => { const e = [...document.querySelectorAll('a,button')].filter((e) => e.innerText.includes(s) && e.offsetParent); if (!e.length) throw Error('tak ada ' + s); e[e.length - 1].click(); }, s);
    await R.buka(`/admin/orders/keranjang/${c}`); await p.getByText('Sudah Ready').first().click(); await R.jeda(600); await p.locator('main input[type=checkbox]').first().click(); await p.getByRole('button', { name: /^Request Kirim/ }).click(); await R.jeda(3000); await cek(R, 'rk1');
    for (const [n, q] of d ? [['Dusty', +d], ['Black', +b]] : []) { const s = p.getByRole('spinbutton', { name: new RegExp(n) }); if (!(await s.count())) continue; if (q) await s.fill(String(q)); else await p.evaluate((n) => [...document.querySelectorAll('input[type=checkbox]')].find((e) => (e.closest('label') || e.parentElement).innerText.includes(n)).click(), n); }
    await p.getByRole('button', { name: 'Lanjut' }).click(); await R.jeda(1200);
    await p.getByRole('textbox', { name: 'Alamat lengkap' }).fill(al.replace(/~/g, '\n')); const k = p.locator('input[placeholder^="Ketik kecamatan"],input[placeholder*=", Jawa"]').first(); await k.click(); await k.pressSequentially(kec, { delay: 40 }); await R.jeda(2500);
    const o = p.locator('button', { hasText: kp }).last(); await o.dispatchEvent('mousedown'); await o.click({ force: true, timeout: 2500 }).catch(() => {}); await R.jeda(6000);
    if (drop) { if (!(await p.getByPlaceholder('Nama pengirim *').count())) await p.getByText(/Kirim sebagai dropship/i).first().click(); await R.jeda(700); await p.getByPlaceholder('Nama pengirim *').fill(drop); await p.getByPlaceholder('Nomor HP pengirim *').fill('08990000122434'); await cek(R, 'drop'); console.log(await p.evaluate(() => [...document.querySelectorAll('input,textarea')].filter((e) => e.offsetParent).map((e) => `${e.placeholder}|${e.ariaLabel}|${e.value}`).join(' ; '))); }
    if (process.env.HENTI) return cek(R, 'henti');
    if (kurir === '?' && (await p.getByText('Terpilih: J&T EZ').count())) console.log('ekspedisi dari draf'); else if (kurir === '?') { await kk('Pilih dari daftar ekspedisi'); await R.jeda(1000); await kk('Pilih ekspedisi'); await R.jeda(1000); await cek(R, 'eks'); await p.getByText(/^J&T EZ$/).last().click(); } else await p.locator('button', { hasText: kurir }).first().click();
    await R.jeda(900); await p.getByRole('button', { name: 'Lanjut' }).click(); await R.jeda(2000); await cek(R, 'konf'); await R.teks(900, 'main');
    if (process.env.YA) { await kk('Buat Request Kirim'); await p.getByText('Request kirim dibuat').waitFor({ timeout: 20000 }); await kk('Buka detail pengiriman'); await p.waitForURL(/pengiriman\//, { timeout: 20000 }); await R.jeda(2500); console.log(p.url()); }
  },
  /** (*) Catat Pembayaran Ongkir tunai di Detail (DETAIL=id, bawaan: halaman yang terbuka). */
  siapOngkir: async (R) => {
    const p = R.page; if (process.env.DETAIL) await R.buka(`/admin/orders/pengiriman/${process.env.DETAIL}`);
    await R.ketuk(tb('Catat Pembayaran Ongkir')); await p.getByRole('button', { name: 'Tunai', exact: true }).click(); await R.jeda(500); await p.getByRole('button', { name: /^Catat Pembayaran/ }).last().click(); await p.getByText('Pembayaran tercatat').waitFor({ timeout: 20000 });
    await p.getByRole('button', { name: 'Selesai', exact: true }).click(); await R.jeda(1500); await R.teks(500, 'main');
  },
};
