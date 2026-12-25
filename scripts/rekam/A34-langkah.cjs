/**
 * Langkah rekam A34 (Produk Non Web), dijalankan reel.cjs. `sNN` = potongan langkah NN; k = nomor kalimat, w = kata.
 * Bagian bertanda (*) menulis ke toko contoh (Keep pelanggan Rahma) dan hanya dijalankan sekali, berurutan.
 * Tiruan: catatan Excel/buku (A34-lembar.js), daftar pilihan `<select>`, kotak konfirmasi peramban, template impor.
 */
const fs = require('fs'), path = require('path');
const RAHMA = '081bdb6d-5e5c-4801-967f-3934d7fac64a', KEEP = `/admin/orders/keranjang/${RAHMA}`;
const tb = (t, n = 0) => ({ t, naik: 'tombol', n }), kt = (t, n = 0) => ({ t, naik: 'kartu', n });
const kolom = (p, n = 0) => ({ css: `input[placeholder="${p}"]`, n });
const isi = async (R, d, v) => { await (await R.el(d)).evaluate((e) => { e.scrollIntoView({ block: 'center' }); e.focus(); e.select?.(); }); await R.page.keyboard.press('Backspace'); await R.page.keyboard.type(v); await R.jeda(200); };
const lepas = (R) => R.page.evaluate(() => document.activeElement?.blur());
const so = (R, d, k, w, nama, tepi = 4, w2) => R.sorot(d, { k, w, nama, tepi, ...(w2 === undefined ? {} : { w2 }) });
const kl = (R, d, k, w, nama, muat, o = {}) => R.klik(d, { k, w, nama, ...(muat ? { muat } : {}), ...o });
const gu = (R, d, y, k, w = 0, ms = 600) => R.gulir(d, y, { k, w, ms });
const di = (R, k, w, label, tempat) => R.diam({ k, w, label, ...(tempat ? { tempat: true } : {}) });
const keY = async (R, d, y) => { await (await R.el(d)).evaluate((e, y) => { const b = e.getBoundingClientRect(); scrollTo(0, scrollY + b.top + b.height / 2 - y); }, y); await R.jeda(300); };
/** Klik kolom, lalu ketik. */
const ketikDi = async (R, d, v, k, w, w2, nama, per = 0.07) => { await R.klik(d, { k, w, nama, aksi: (h) => h.evaluate((e) => { e.focus({ preventScroll: true }); e.select(); }) }); await R.ketik(v, { k, w: w2, per }); };
/** Bingkai pertama potongan ini = bingkai terakhir potongan sebelumnya, supaya sambungannya mulus. */
const sambung = async (R, n) => {
  await R.segmen(n); const A = process.env.REEL, l = String(+n - 1).padStart(2, '0'), x = JSON.parse(fs.readFileSync(path.join(A, l, 'reel.json'), 'utf8')).butir.filter((b) => b.gambar || b.bingkai).at(-1);
  fs.copyFileSync(path.join(A, l, x.gambar ?? x.bingkai.at(-1)), path.join(A, n, '001.png'));
};

const EXCEL = [['Rahma', 'Gamis Aleena Navy L', '3', 'Barang sudah ada'], ['Rahma', 'Abaya Alma Hitam M', '2', 'Belum datang, DP 100rb'], ['Rahma', 'Koko Fathan', '4', 'Belum datang, harga belum pasti']];
const BUKU = ['Pesanan Rahma', '', 'Gamis Aleena Navy L, 3 pcs', '- sudah ada', 'Abaya Alma Hitam M, 2 pcs', '- belum datang, DP 100rb', 'Koko Fathan, 4 pcs', '- belum datang', '- harga belum pasti'];
const TEMPLATE = [['081200003401', 'Gamis Aleena Navy L', '250000', '3', 'Ready'], ['081200003401', 'Abaya Alma Hitam M', '200000', '2', 'Belum Ready'], ['081200003401', 'Koko Fathan', '', '4', 'Belum Ready']];
const ISI = { excel: EXCEL, buku: BUKU, template: TEMPLATE };
const catatan = async (R, jenis) => {
  if (!(await R.page.evaluate(() => !!window.__catatan))) {
    await R.page.evaluate(fs.readFileSync(path.join(__dirname, 'A34-lembar.js'), 'utf8'));
    const b = fs.readFileSync(path.join(__dirname, '../../public/font/PlusJakartaSans-variable.ttf')).toString('base64');
    await R.page.evaluate(async (b) => { const f = new FontFace('Jakarta A34', Uint8Array.from(atob(b), (c) => c.charCodeAt(0)).buffer, { weight: '200 800' }); await f.load(); document.fonts.add(f); }, b);
  }
  await R.page.evaluate(([j, i]) => window.__catatan(j, i), [jenis, ISI[jenis]]); await R.jeda(250);
};
const bar = (n, k) => ({ css: `#catatan [data-b="${n}"]${k === undefined ? '' : ` [data-k="${k}"]`}` });

// Form Tambah Produk Non Web
const F = { nama: kolom('cth. Gamis Lebaran Premium'), harga: kolom('cth. 25000'), hpp: kolom('cth. 18000'), jumlah: kolom('cth. 5'), sku: kolom('otomatis bila kosong') };
const TAMBAH = tb('Tambah Produk Non Web'), SIMPAN = { css: 'button', t: 'Tambah ke Keep' }, KETERANGAN = { css: 'main p, main div', t: /^Untuk produk yang belum diupload/, n: -1 };
const JENIS = (t) => ({ css: 'button[aria-pressed]', t }), DISKON = { css: 'section', t: /^Pengaturan Diskon/ }, mode = (t) => ({ css: 'section button', t }), DR = { css: 'input[placeholder="Ikut grup (10%)"]' };
const BAYAR = { css: 'section div.border-dashed', t: /^Yang dibayar pembeli/i }, BARIS = { css: 'div.justify-between', t: /pembeli ini/ };
const TAB = (t) => ({ css: 'main button', t: new RegExp(`^${t} Ready`) }), TOTAL = { t: /^total belum lunas = / };
/** Saldo Bank: rekening uji lain tidak ikut tampil. */
const saring = async (R) => { const c = R.page.context(); await c.unrouteAll({ behavior: 'ignoreErrors' }); await c.route(/\/rest\/v1\/bank_balances\?/, async (r) => { if (r.request().method() === 'OPTIONS') return r.fallback(); const a = await r.fetch(); let b = await a.json().catch(() => null); if (Array.isArray(b)) b = b.filter((x) => !x.payment_account_id || x.payment_account_id === '6bfd5d6f-874a-4c47-a1fe-0fa35352925b'); await r.fulfill({ response: a, json: b }); }); };
const CENTANG_BROS = { css: 'main input[type=checkbox]', dalam: { t: /^Bros Mutiara$/, naik: 'kartu' } }, BATAL = { css: 'button', t: /^Ya, Cancel/ };
const keep = async (R) => { await R.buka(KEEP); await R.el(TAMBAH, 20000); await R.jeda(1500); };
const form = async (R, { nama, harga, hpp, jumlah, belum } = {}) => {
  await keep(R); await R.ketuk(TAMBAH); await R.el(DR, 20000);
  if (nama) await isi(R, F.nama, nama); if (harga) await isi(R, F.harga, harga); if (hpp) await isi(R, F.hpp, hpp); if (jumlah) await isi(R, F.jumlah, jumlah); if (belum) await R.ketuk(JENIS('Belum Ready'));
  await lepas(R); await R.page.evaluate(() => scrollTo(0, 0)); await R.jeda(300);
};
const GAMIS = { nama: 'Gamis Aleena Navy L', harga: '250000', hpp: '165000', jumlah: '3' };

/** Daftar pilihan `<select>` digambar oleh HP-nya (tidak ikut terpotret): tiruan dengan isi yang sama (dari A27). */
const BOLEH = /^(— Pilih dulu —|Tunai \/ Kas Toko.*|BCA.*)$/, opsi = (t) => ({ css: '#pilihan li', t: new RegExp(`^${t}`) });
const gambarPilihan = (s, pola) => {
  document.getElementById('pilihan')?.remove(); const e = document.createElement('div'), re = new RegExp(pola); e.id = 'pilihan'; window.__sel = s;
  e.innerHTML = `<style>#pilihan{position:fixed;inset:0;z-index:2147483647;background:rgba(0,0,0,.52);display:flex;align-items:center;justify-content:center;font-family:Inter,Roboto,sans-serif}#pilihan ul{list-style:none;margin:0;padding:10px 0;width:330px;background:#fff;border-radius:20px;color:#222126}
    #pilihan li{display:flex;align-items:center;gap:12px;padding:13px 20px;font-size:15px;line-height:1.35}#pilihan li.mati{opacity:.4}#pilihan li i{flex:none;width:18px;height:18px;border-radius:50%;border:2px solid #777}#pilihan li.ya i{border:6px solid #2F5BB7}#pilihan p{margin:0;padding:10px 20px 4px;font-size:12.5px;font-weight:700;color:#666}</style><ul></ul>`;
  const ul = e.querySelector('ul'); let g = null;
  for (const o of s.options) {
    if (!re.test(o.textContent.trim())) continue;
    if (o.parentElement.tagName === 'OPTGROUP' && o.parentElement !== g) { g = o.parentElement; const p = document.createElement('p'); p.textContent = g.label; ul.appendChild(p); }
    const li = document.createElement('li'); li.className = `${o.selected ? 'ya' : ''} ${o.disabled ? 'mati' : ''}`; li.dataset.v = o.value; li.innerHTML = '<i></i><span></span>'; li.querySelector('span').textContent = o.textContent.trim(); ul.appendChild(li);
  }
  document.body.appendChild(e);
};
const bukaPilihan = (R, d, o) => R.klik(d, { ...o, muat: { css: '#pilihan li' }, aksi: (h) => h.evaluate(new Function('s', 'pola', `(${gambarPilihan})(s, pola)`), BOLEH.source) });
const pilih = (R, t, o) => R.klik(opsi(t), { ...o, gerak: 'lebur', aksi: async (h) => { await h.evaluate((li) => { const s = window.__sel, v = li.dataset.v; document.getElementById('pilihan').remove(); Object.getOwnPropertyDescriptor(HTMLSelectElement.prototype, 'value').set.call(s, v); s.dispatchEvent(new Event('change', { bubbles: true })); }); await R.jeda(300); } });
const DANA = { css: 'select', n: -1 }, NOMINAL = { css: 'input[placeholder="0"]' };

const s = {
  s01: async (R) => {
    await R.buka('/'); await R.jeda(2500); await R.segmen('01');
    await catatan(R, 'excel'); await di(R, 2, 0.1, 'Excel'); await so(R, { css: '#catatan [data-judul]' }, 2, 'Excel', 'catatan di Excel', 6);
    await catatan(R, 'buku'); await di(R, 2, 'buku.', 'buku', 1);
    await catatan(R, 'excel'); await di(R, 3, 0.05, 'Excel'); await so(R, bar(0, 3), 3, 'siap,', 'sudah ada', -2); await so(R, bar(1, 3), 3, 'ditunggu.', 'belum datang', -2);
    await R.buka('/admin/products'); await R.jeda(1500); const c = { css: 'main input, header input', n: 0 }; await isi(R, c, 'Gamis Aleena'); await R.jeda(2000); await lepas(R); await di(R, 4, 0.05, 'menu Produk'); await so(R, c, 4, 'di-upload,', 'belum di-upload', 3);
    await form(R); await di(R, 5, 0.05, 'Tambah Produk Non Web'); await so(R, { css: 'h1,h2,p', t: 'Tambah Produk Non Web' }, 5, 'Produk', 'Produk Non Web', 5);
    await so(R, KETERANGAN, 6, 'langsung', 'langsung masuk Keep', 0); await so(R, { css: 'section', t: /^Nama Produk/ }, 7, 'simpel', 'isiannya', 0); await so(R, KETERANGAN, 8, 'konsekuensinya,', 'keterangan', 0);
  },
  s02: async (R) => {
    const cari = { css: 'input[placeholder^="Cari nama, toko"]' }; await R.buka('/admin/customers'); await R.el(cari); await R.jeda(1500); await isi(R, cari, 'Rahma'); await R.jeda(2500); await lepas(R); await R.segmen('02');
    const K = { css: 'main div', t: /^Rahma 0812/, n: -1 }; await so(R, { t: 'Rahma', n: 0 }, 9, 'Rahma,', 'Rahma', 5); await so(R, { t: /^Reseller · 10%$/ }, 9, 'level', 'Reseller 10%', 5);
    await so(R, { t: 'Aktif' }, 10, 'akun.', 'Aktif', 5); await so(R, tb('Tambah Pelanggan'), 10, 'menambahnya', 'Tambah Pelanggan', 3);
    const c = { css: 'input[placeholder^="Cari nama reseller"]' };
    await kl(R, R.nav('Keep & Kirim'), 11, 'Keep', 'Keep & Kirim', async () => { await R.el(c, 20000); await R.jeda(2500); });
    await kl(R, c, 11, 'cari', 'cari'); await R.ketik('Rahma', { k: 11, w: 'Rahma.', per: 0.1, tunggu: true }); await R.jeda(1200);
    await so(R, { t: /^Keep kosong/ }, 12, 'kosong.', 'Keep kosong', 5); await kl(R, kt(/^Keep kosong/), 12, 'kartunya.', 'kartu Rahma', async () => { await R.el(TAMBAH, 25000); await R.jeda(2000); });
    await kl(R, TAMBAH, 13, 'Tambah', 'Tambah Produk Non Web', async () => { await R.el(DR, 20000); await R.jeda(800); });
  },
  s03: async (R) => {
    await form(R); await sambung(R, '03'); await catatan(R, 'excel'); await di(R, 14, 0.05, 'catatan'); await so(R, bar(0), 14, '3', 'gamis Rahma', -2); await so(R, bar(0, 3), 14, 'sudah', 'sudah ada', -4);
    await catatan(R, ''); await di(R, 15, 0.05, 'form'); await ketikDi(R, F.nama, GAMIS.nama, 15, 'Nama', 'Gamis', 'Nama Produk'); await so(R, F.nama, 16, 'Warna', 'warna dan ukuran di nama', 4);
    await ketikDi(R, F.harga, GAMIS.harga, 17, 'Harga', 'Rp250.000.', 'Harga Jual', 0.1); await so(R, { t: /potongan level pembeli dihitung otomatis/ }, 18, 'level', 'dipotong otomatis', 5);
    await ketikDi(R, F.hpp, GAMIS.hpp, 19, 'HPP', 'pcs.', 'HPP', 0.1); await ketikDi(R, F.jumlah, '3', 20, 'Jumlahnya', '3.', 'Jumlah'); await so(R, F.sku, 20, 'SKU', 'SKU', 4); await lepas(R);
    await gu(R, JENIS('Ready'), 420, 21, 0); await kl(R, JENIS('Ready'), 21, 'Ready.', 'Ready');
  },
  /** (*) klik terakhir menyimpan gamis. */
  s04: async (R) => {
    await form(R, GAMIS); await keY(R, JENIS('Ready'), 420); await sambung(R, '04'); await gu(R, DR, 560, 22, 0); const atas = { css: 'section p', t: /^Pengaturan Diskon/ }, DA = { css: 'input[placeholder="Ikut grup (15%)"]' };
    await so(R, atas, 22, 'Pengaturan', 'Pengaturan Diskon', 5, 'Diskon,'); await so(R, [DR, DA], 22, 'dikosongkan.', 'boleh kosong', 5); await so(R, BARIS, 23, 'levelnya,', 'Rahma bayar 225.000', 5); await so(R, DR, 24, 'khususnya', 'diskon khusus', 5);
    await kl(R, mode('Persen (%)'), 25, 'Persen,', 'Persen'); await ketikDi(R, DR, '20', 25, 'isi', '20.', 'Diskon Reseller'); await so(R, BARIS, 25, 'Rp200.000.', '200.000', 5);
    await kl(R, mode('Nominal (Rp)'), 26, 'Nominal,', 'Nominal'); await ketikDi(R, DR, '30000', 26, 'isi', 'Rp30.000.', 'Diskon Reseller'); await so(R, BARIS, 26, 'Rp220.000.', '220.000', 5); await so(R, BAYAR, 27, 'Yang', 'Yang dibayar pembeli', 4);
    await R.klik(DR, { k: 28, w: 'kosongkan', nama: 'kosongkan', aksi: async (h) => { await h.evaluate((e) => { e.focus({ preventScroll: true }); e.select(); }); await R.page.keyboard.press('Backspace'); } }); await lepas(R);
  },
  s04b: async (R) => { // (*)
    await R.segmen('04', true); if (process.env.YA !== 'gamis') throw Error('YA=gamis'); const t = await (await R.el(BARIS)).innerText(); if (!/225\.000/.test(t)) throw Error(t);
    await kl(R, SIMPAN, 29, 'Tambah', 'Tambah ke Keep', async () => { await R.el(TAMBAH, 30000); await R.jeda(3000); });
  },
  s04c: async (R) => { await R.segmen('04', true); await so(R, TAB('Sudah'), 29, 'Sudah', 'Sudah Ready', 3); await so(R, TOTAL, 29, 'totalnya', 'total 675.000', 4); },
  s05: async (R) => {
    await sambung(R, '05'); await keep(R); await catatan(R, 'excel'); await di(R, 30, 0.05, 'catatan'); await so(R, bar(1), 30, 'abaya,', 'abaya Rahma', -2); await so(R, bar(1, 3), 30, 'barangnya', 'belum datang', -4);
    await catatan(R, ''); await di(R, 31, 0.05, 'Keep Rahma'); await kl(R, TAMBAH, 31, 'Tambah', 'Tambah Produk Non Web', async () => { await R.el(DR, 20000); await R.jeda(800); });
    await ketikDi(R, F.nama, 'Abaya Alma Hitam M', 32, 'Namanya', 'Abaya', 'Nama Produk', 0.05); await ketikDi(R, F.harga, '200000', 32, 'harganya', 'Rp200.000,', 'Harga Jual', 0.06); await ketikDi(R, F.hpp, '130000', 32, 'jumlahnya', 'jumlahnya', 'HPP', 0.06); await ketikDi(R, F.jumlah, '2', 32, '2.', '2.', 'Jumlah'); await lepas(R);
    await gu(R, JENIS('Belum Ready'), 420, 33, 0); await so(R, { css: 'section', t: /^Jenis/ }, 33, 'Jenis.', 'Jenis', 0); await kl(R, JENIS('Belum Ready'), 33, 'Belum', 'Belum Ready');
  },
  s05b: async (R) => { // (*)
    await R.segmen('05', true); if (process.env.YA !== 'abaya') throw Error('YA=abaya'); if ((await (await R.el(F.nama)).inputValue()) !== 'Abaya Alma Hitam M') throw Error('nama');
    await kl(R, SIMPAN, 34, 'disimpan,', 'Tambah ke Keep', async () => { await R.el(TAMBAH, 30000); await R.jeda(3000); });
  },
  s05c: async (R) => { await R.segmen('05', true); await so(R, TAB('Belum'), 34, 'Belum', 'Belum Ready', 3); await so(R, { t: 'Menunggu Barang' }, 34, 'Menunggu', 'Menunggu Barang', 4); },
  s06: async (R) => {
    await R.page.evaluate(() => scrollTo(0, 0)); if (await R.page.getByText('Yang akan terjadi').count()) await keep(R); await R.ketuk(TAB('Belum')); await sambung(R, '06');
    await so(R, { t: 'Abaya Alma Hitam M' }, 35, 'Rahma', 'abaya Rahma', 5); await gu(R, tb('Tetapkan DP'), 480, 35, 'DP'); await kl(R, tb('Tetapkan DP'), 36, 'Tetapkan', 'Tetapkan DP', NOMINAL);
    await kl(R, NOMINAL, 36, 'isi', 'Nominal DP'); await R.ketik('100000', { k: 36, w: 'nominalnya.', per: 0.08 });
    await bukaPilihan(R, DANA, { k: 37, w: 'Diterima', nama: 'Diterima ke' }); await so(R, opsi('BCA'), 37, 'rekening', 'rekening', -2); await pilih(R, 'Tunai', { k: 37, w: 'tunai.', nama: 'Tunai' }); await lepas(R);
  },
  s06b: async (R) => { // (*)
    await R.segmen('06', true); if (process.env.YA !== 'dp') throw Error('YA=dp'); console.log(await (await R.el(DANA)).evaluate((e) => e.selectedOptions[0].textContent), await (await R.el(NOMINAL)).inputValue());
    await kl(R, { css: 'button', t: 'Simpan DP (Lunas)' }, 38, 'Simpan', 'Simpan DP (Lunas)', async () => { await R.page.waitForFunction(() => !/Yang akan terjadi/.test(document.body.innerText), null, { timeout: 30000 }); await R.jeda(2500); });
  },
  s06c: async (R) => {
    await R.segmen('06', true); R.potong(11); await saring(R); await keep(R); await R.ketuk(TAB('Belum')); await keY(R, { t: /^DP Lunas/ }, 440); await di(R, 38, 'langsung', 'DP Lunas', 1); await so(R, { t: /^DP Lunas/, naik: 1 }, 38, 'tercatat', 'DP Lunas', 3); await so(R, { t: /^DP Lunas/, naik: 1 }, 39, 'sudah', 'DP Lunas', 3);
    const tunai = { css: 'main button,main a', t: /^Tunai \/ Kas/ }; await R.buka('/admin/saldo-bank'); await R.el(tunai); await R.jeda(1500); await di(R, 40, 0.05, 'Saldo Bank'); await so(R, tunai, 40, 'Saldo', 'saldo Tunai', 2);
    await (await R.el(tunai)).tap(); const MASUK = { t: /^Tandai Lunas Tagihan #/, naik: 1 }; await R.el(MASUK, 20000); await R.jeda(1000); await keY(R, MASUK, 420); await di(R, 40, 'hari', 'riwayat Tunai'); await so(R, { t: /^Tandai Lunas Tagihan #/, naik: 2 }, 40, 'mencatatnya.', 'masuk 100.000', 2);
    const AWAL = { t: /^Untuk saldo awal, koreksi/ }; await gu(R, AWAL, 430, 41, 0); await so(R, AWAL, 41, 'saldo', 'saldo awal', 5);
  },
  s07: async (R) => {
    await form(R, { nama: 'Koko Fathan', jumlah: '4' }); await sambung(R, '07'); await catatan(R, 'excel'); await di(R, 42, 0.05, 'catatan'); await so(R, bar(2), 42, 'koko,', 'koko Rahma', -2); await so(R, bar(2, 3), 42, 'harganya', 'harga belum pasti', -4);
    await catatan(R, ''); await di(R, 43, 0.05, 'form'); await so(R, [F.harga, F.hpp], 43, 'Harga', 'harga dan HPP kosong', 4); await gu(R, JENIS('Belum Ready'), 420, 43, 'HPP.', 400); await kl(R, JENIS('Belum Ready'), 43, 'Belum', 'Belum Ready');
  },
  s07b: async (R) => { // (*)
    await R.segmen('07', true); if (process.env.YA !== 'koko') throw Error('YA=koko'); if ((await (await R.el(F.nama)).inputValue()) !== 'Koko Fathan') throw Error('nama');
    await kl(R, SIMPAN, 44, 0.1, 'Tambah ke Keep', async () => { await R.el(TAMBAH, 30000); await R.jeda(3000); });
  },
  s07c: async (R) => {
    await R.segmen('07', true); R.potong(10); await keep(R); await R.ketuk(TAB('Belum')); const M = { css: 'main p, main span', t: 'Harga menyusul' }; await R.el(tb('Atur Harga')); await di(R, 44, 'jadi', 'Keep Rahma', 1); await so(R, M, 44, 'Harga', 'Harga menyusul', 5);
    await kl(R, tb('Atur Harga'), 45, 'Atur', 'Atur Harga', F.harga); await R.jeda(600); await kl(R, F.harga, 46, 'Isi', 'Harga Jual'); await R.ketik('150000', { k: 46, w: 'Rp150.000,', per: 0.08 });
  },
  s07d: async (R) => { // (*)
    await R.segmen('07', true); if (process.env.YA !== 'harga') throw Error('YA=harga'); if (!/Koko Fathan/.test(await R.page.evaluate(() => document.body.innerText)) || (await (await R.el(F.harga)).inputValue()) !== '150000') throw Error('isi');
    await lepas(R); await gu(R, { css: 'button', t: 'Simpan Harga' }, 700, 46, 'klik', 350); await kl(R, { css: 'button', t: 'Simpan Harga' }, 46, 'Simpan', 'Simpan Harga', async () => { await R.page.waitForFunction(() => /135\.000/.test(document.body.innerText) && !/Simpan Harga/.test(document.body.innerText), null, { timeout: 30000 }); await R.jeda(2500); });
  },
  s07e: async (R) => { await R.segmen('07', true); await so(R, { t: 'Rp 135.000' }, 47, 'Rp135.000', '135.000', 5); },
  s08: async (R) => {
    await R.page.evaluate(() => scrollTo(0, 0)); await R.jeda(300); await sambung(R, '08'); const TR = { css: 'main button', t: 'Tandai Ready', n: -1 };
    await gu(R, TR, 440, 48, 0); await so(R, { t: 'Abaya Alma Hitam M' }, 48, 'Abayanya', 'abaya Rahma', 5);
    await R.tiruDialog('Tandai Ready', 'Tandai "Abaya Alma Hitam M" (2 pcs) sudah Ready?\n\nBarang pindah ke Sudah Ready dan pembeli mendapat notifikasi.', 'OK'); await kl(R, TR, 48, 'Tandai', 'Tandai Ready', { css: '#tiruan button', t: 'OK' });
    await so(R, { css: '#tiruan > div' }, 49, 'kotak', 'kotak konfirmasi', 3);
  },
  s08b: async (R) => { // (*)
    await R.segmen('08', true); if (process.env.YA !== 'ready') throw Error('YA=ready');
    await kl(R, { css: '#tiruan button', t: 'OK' }, 49, 'OK.', 'OK', async () => { await R.el({ t: /ditandai Ready/ }, 30000); await R.jeda(2500); }); console.log(await R.page.evaluate(() => window.__ditanya));
  },
  s08c: async (R) => {
    await R.segmen('08', true); R.potong(7); await so(R, { css: 'main div,main p', t: /ditandai Ready — kini di Sudah Ready\.$/, n: -1 }, 50, 'pindah', 'pindah ke Sudah Ready', 0);
  },
  s08d: async (R) => {
    await R.segmen('08', true); R.potong(8); await R.buka('/notifications'); const N = { t: /^Barang Siap!/, naik: 2 }; await R.el({ t: 'Barang Siap!' }, 20000); await R.jeda(1200); await di(R, 50, 'dan', 'Notifikasi Rahma'); await so(R, { t: /^Abaya Alma Hitam M sudah ready/ }, 50, 'notifikasi.', 'notifikasi Rahma', 5);
    await keep(R); await R.ketuk(TAB('Sudah')); await keY(R, { css: 'main button', t: 'Tandai Belum Ready' }, 430); await di(R, 51, 0.05, 'Sudah Ready'); await so(R, { css: 'main button', t: 'Tandai Belum Ready' }, 51, 'Tandai', 'Tandai Belum Ready', 4);
  },
  s09: async (R) => {
    await keep(R); await R.ketuk(TAB('Sudah')); await sambung(R, '09'); await di(R, 52, 0.05, 'Keep Rahma', 1); await so(R, TAB('Sudah'), 52, 'Sudah', 'Sudah Ready', 3); const SAJA = { css: 'button', t: /^Buat Tagihan Saja/ };
    await kl(R, { css: 'main label', t: 'Semua' }, 52, 'Semua.', 'Semua', SAJA); await kl(R, SAJA, 53, 'Buat', 'Buat Tagihan Saja', async () => { await R.el({ t: 'Lanjut' }, 20000); await R.jeda(2000); });
    await so(R, { t: 'Rp 675.000' }, 54, 'Rp675.000', 'gamis 675.000', 5); await so(R, { t: 'Rp 360.000' }, 54, 'Rp360.000,', 'abaya 360.000', 5); await so(R, { t: 'Total Rp 1.035.000' }, 54, 'totalnya', 'total 1.035.000', 5);
    await kl(R, { css: 'button', t: 'Lanjut' }, 55, 'Lanjut.', 'Lanjut', async () => { await R.el({ css: 'button', t: /Terbitkan Tagihan/ }, 20000); await R.jeda(2000); });
  },
  s09b: async (R) => {
    await R.segmen('09', true); R.potong(9); await keep(R); await R.ketuk(TAB('Sudah')); await R.ketuk({ css: 'main label', t: 'Semua' }); await R.ketuk({ css: 'button', t: /^Buat Tagihan Saja/ }); await R.el({ css: 'button', t: 'Lanjut' }, 20000); await R.jeda(2000);
    await kl(R, { css: 'button', t: 'Lanjut' }, 55, 'Lanjut.', 'Lanjut', async () => { await R.el({ css: 'button', t: /Terbitkan Tagihan/ }, 20000); await R.jeda(2000); });
    await so(R, { t: 'Kredit DP terbayar', naik: 1 }, 55, 'dipotong', 'DP dipotong', 4); await so(R, { t: 'Yang ditagih', naik: 1 }, 56, 'ditagih', 'yang ditagih 935.000', 4);
  },
  s09c: async (R) => { // (*)
    await R.segmen('09', true); if (process.env.YA !== 'tagih') throw Error('YA=tagih'); await R.el({ t: 'Rp 935.000' });
    await kl(R, { css: 'button', t: 'Terbitkan Tagihan' }, 56, 'Terbitkan', 'Terbitkan Tagihan', async () => { await R.page.waitForFunction(() => !/Terbitkan Tagihan|Memproses|Menerbitkan/.test(document.body.innerText), null, { timeout: 40000 }); await R.jeda(3000); });
  },
  s09d: async (R) => {
    await R.segmen('09', true); R.potong(13); await R.buka('/orders'); await R.ketuk({ css: 'button', t: /^Sudah Ready/ }); await R.jeda(1500); await di(R, 57, 0.05, 'Keep Saya milik Rahma'); await so(R, { t: 'Abaya Alma Hitam M', naik: 'kartu' }, 57, 'pesanan', 'pesanan Rahma', 0);
    await R.buka('/tagihan'); await R.el({ t: /^Tagihan Barang #/ }, 20000); await R.jeda(1500); await di(R, 57, 'dan', 'Tagihan milik Rahma'); await so(R, { t: /^Tagihan Barang #/, naik: 'kartu' }, 57, 'tagihannya', 'tagihan Rahma', 0);
  },
  s10: async (R) => {
    await form(R); await sambung(R, '10'); await catatan(R, 'buku'); await di(R, 58, 0.05, 'buku'); await catatan(R, ''); await di(R, 58, 'lewat', 'form'); await so(R, { css: 'section', t: /^Nama Produk/ }, 58, 'form', 'form', 0);
    await catatan(R, 'excel'); await di(R, 59, 0.05, 'Excel'); await so(R, { css: '#catatan [data-judul]' }, 59, 'Excel,', 'Excel', 6);
    const IE = { css: 'main a', t: /^Import & Export Data/ }, J = { t: 'Produk Non Web → Keep' }, K = { ...J, naik: 'kartu' };
    await keep(R); await R.buka('/admin/orders?tab=keep'); await R.jeda(1500); await di(R, 60, 0.05, 'menu bawah'); await kl(R, R.nav('Akun'), 60, 'Akun,', 'Akun', async () => { await R.el(IE, 25000); await R.jeda(2000); });
    await gu(R, IE, 480, 60, 'lalu', 700); await kl(R, IE, 60, 'Import', 'Import & Export Data', async () => { await R.el(J, 25000); await R.jeda(2000); });
    await gu(R, J, 250, 61, 0, 800); await so(R, J, 61, 'Produk', 'Produk Non Web → Keep', 5); const w = R.page.waitForEvent('download', { timeout: 20000 }); await kl(R, { css: 'button,a', t: 'Template', dalam: K }, 61, 'Template.', 'Template', async () => { await (await w).cancel(); await R.jeda(1200); });
    await catatan(R, 'template'); await di(R, 62, 0.05, 'template'); await so(R, { css: '#catatan .kepala [data-k="0"]' }, 62, 'nomor', 'No WhatsApp', -1); await so(R, { css: '#catatan .kepala [data-k="1"]' }, 62, 'nama', 'Nama Produk', -1); await so(R, { css: '#catatan .kepala [data-k="2"]' }, 62, 'harga,', 'Harga', -1); await so(R, { css: '#catatan .kepala [data-k="3"]' }, 62, 'jumlah.', 'Jumlah', -1);
    await so(R, bar(0), 63, 'satu', 'satu baris satu produk', -2); await so(R, [bar(0, 0), bar(2, 0)], 64, 'WhatsApp-nya', 'nomor WhatsApp', -2); await so(R, [bar(0, 4), bar(2, 4)], 65, 'Jenis', 'Jenis', -2);
    await catatan(R, ''); await keY(R, { css: 'button,label', t: /^Pilih File/, dalam: K }, 430); await di(R, 66, 0.05, 'Import & Export Data');
    const f = R.page.waitForEvent('filechooser', { timeout: 20000 }); await kl(R, { css: 'button,label', t: /^Pilih File/, dalam: K }, 66, 'Pilih', 'Pilih File Excel untuk Import', async () => { await (await f).setFiles(path.join(__dirname, 'aset/A34/pesanan-rahma.xlsx')); await R.el({ t: /^Hasil pemeriksaan/ }, 30000); await R.jeda(1500); });
    await so(R, { t: /^Belum ada data yang disimpan/ }, 66, 'diperiksa', 'diperiksa dulu', 5); // berhenti di pemeriksaan: tombol "Import Sekarang" tidak diklik
    await keep(R); await R.ketuk(TAB('Belum')); await keY(R, tb('Tetapkan DP'), 440); await di(R, 67, 0.05, 'Keep Rahma'); await so(R, tb('Tetapkan DP'), 67, 'Tetapkan', 'Tetapkan DP', 4);
  },
  s11: async (R) => {
    await R.buka('/cari?q=Gamis%20Aleena'); await R.el({ t: /^Tidak ada hasil/ }, 20000); await R.jeda(800); await sambung(R, '11'); await di(R, 68, 'Pertama,', 'pencarian di toko'); await so(R, { css: 'header input, input', n: 0 }, 68, 'produknya', 'dicari di toko', 3); await so(R, { t: /^Tidak ada hasil/ }, 69, 'tidak', 'tidak ditemukan', 6);
    const c = { css: 'main input', n: 0 }; await R.buka('/admin/products'); await R.jeda(1500); await isi(R, c, 'Gamis Aleena'); await R.jeda(2500); await lepas(R); await R.page.evaluate(() => scrollTo(0, 0)); await di(R, 70, 0.05, 'menu Produk'); await so(R, c, 70, 'Produk', 'dicari di Produk', 3); await so(R, { t: /^Tidak ada produk cocok/ }, 70, 'foto.', 'tidak ada', 6);
    await form(R); await di(R, 71, 0.05, 'form Non Web'); await so(R, { css: 'section', t: /^Nama Produk/ }, 71, 'variasinya', 'tanpa merek dan variasi', 0);
    await R.buka('/admin/laporan/merek'); await R.jeda(2500); await R.ketuk({ css: 'button', t: 'Hari Ini' }); await R.jeda(2500); const TM = { css: 'main td, main th', t: 'Tanpa Merek' }; await keY(R, TM, 420); await di(R, 72, 0.05, 'Penjualan per Merek'); await so(R, TM, 72, 'Tanpa', 'Tanpa Merek', 0);
    await keep(R); await R.ketuk(TAB('Belum')); await R.ketuk({ css: 'main button', t: 'Ubah' }); await R.jeda(500); await keY(R, tb('Ubah Nama'), 540); await di(R, 73, 0.05, 'Keep Rahma'); await so(R, tb('Ubah Nama'), 73, 'Nama', 'Ubah Nama', 3); await so(R, tb('Ubah Harga'), 73, 'harganya', 'Ubah Harga', 3);
  },
  s12: async (R) => {
    const c = { css: 'main input[placeholder]', n: 0 }; await R.buka('/admin/orders?tab=keep'); await R.jeda(2500); await sambung(R, '12'); await di(R, 74, 0.05, 'Keep & Kirim'); const KP = (n) => ({ t: 'Sudah Ready', naik: 'kartu', lebar: 350, n });
    await so(R, KP(0), 74, 'satu', 'Keep satu pelanggan', 0); await gu(R, KP(3), 420, 75, 0, 1200); await so(R, KP(3), 75, 'Pesanannya', 'Keep tiap pelanggan', 0);
    await R.buka('/admin/preorder'); await R.jeda(1500); await R.ketuk(tb('Semua Merek')); await R.jeda(1500); await isi(R, c, 'Koko Fathan'); await R.jeda(2500); await lepas(R); await R.page.evaluate(() => scrollTo(0, 0)); await di(R, 76, 0.05, 'PreOrder'); await so(R, c, 76, 'PreOrder,', 'dicari di PreOrder', 3); await R.teks(400, 'main');
    await keep(R); await R.ketuk(TAB('Belum')); await keY(R, { css: 'main button', t: 'Tandai Ready' }, 430); await di(R, 77, 0.05, 'Keep Rahma'); await so(R, { css: 'main button', t: 'Tandai Ready' }, 77, 'Tandai', 'Tandai Ready', 4);
    await R.buka('/notifications'); await R.el({ t: 'Barang Siap!' }, 20000); await R.jeda(1200); await di(R, 78, 0.05, 'Notifikasi pelanggan'); await so(R, { t: /^Abaya Alma Hitam M sudah ready/ }, 78, 'notifikasi.', 'notifikasi', 5);
  },
  s13: async (R) => {
    const BERAT = { css: 'input', dalam: { css: 'div', t: /^Berat kiriman/, n: -1 } }, KET = { t: /^Berat sebagian produk belum diisi/ };
    await keep(R); await R.ketuk(TAB('Sudah')); await R.ketuk(CENTANG_BROS); await R.ketuk({ css: 'button', t: /^Buat Tagihan \+ Kirim/ }); await R.jeda(2500); await R.ketuk({ css: 'button', t: 'Lanjut' }); await R.el(KET, 20000); await R.jeda(1500); await keY(R, KET, 460);
    await sambung(R, '13'); await di(R, 79, 0.05, 'Pengiriman'); await so(R, KET, 79, 'berat', 'berat belum diisi', 5); await ketikDi(R, BERAT, '250', 80, 'Berat', 'kiriman', 'Berat kiriman', 0.1); await lepas(R);
    await keep(R); await R.ketuk(TAB('Sudah')); await di(R, 81, 0.05, 'Keep Rahma'); await so(R, { t: 'Bros Mutiara', naik: 'kartu' }, 82, 'Misalnya', 'bros Rahma', 0);
    await kl(R, CENTANG_BROS, 82, '5', 'centang bros', { css: 'button', t: /^Cancel Produk/ }); await kl(R, { css: 'button', t: /^Cancel Produk/ }, 82, 'dibatalkan.', 'Cancel Produk', { t: 'Cancel Item' });
  },
  s13b: async (R) => { // (*) pembatalan bros, di luar kamera
    if (process.env.YA !== 'batal') throw Error('YA=batal'); await R.ketuk({ css: 'button', t: 'Permintaan pembeli' }); await R.jeda(500); if (!/5 Pcs/.test(await (await R.el(BATAL)).innerText())) throw Error('jumlah'); await (await R.el(BATAL)).tap(); await R.jeda(5000); await R.foto('batal'); await R.teks(600);
  },
  s13c: async (R) => {
    await R.segmen('13', true); R.potong(10); const c = { css: 'input[placeholder^="Cari produk, varian"]' }, B = { t: 'Bros Mutiara', naik: 'kartu' };
    await R.buka('/admin/stok'); await R.jeda(1500); await isi(R, c, 'Bros Mutiara'); await R.el(B, 20000); await R.jeda(1500); await lepas(R); await keY(R, B, 430); await di(R, 83, 0.05, 'halaman Stok'); await so(R, { t: /^5 ?pcs bebas$/ }, 83, '5,', 'stok kembali 5', 5); await so(R, B, 83, 'terlihat', 'bros di Stok', 0);
    await R.buka(`/admin/orders/keranjang/${process.env.COBA}`); await R.el(tb('Produk')); await R.jeda(1500); await R.ketuk(tb('Produk')); await R.jeda(2000); const q = { css: 'input[placeholder^="Cari"]', n: -1 }; await isi(R, q, 'Bros Mutiara'); await R.jeda(3000); await lepas(R); await di(R, 84, 0.05, 'Tambah Produk'); await so(R, q, 84, 'dicari', 'cari bros', 3); await R.teks(900);
    await R.buka('/admin/products'); await R.jeda(1500); await di(R, 85, 0.05, 'menu Produk'); await so(R, tb('Tambah Produk'), 85, 'upload', 'Tambah Produk', 3);
  },
  s14: async (R) => {
    await form(R); await sambung(R, '14'); await di(R, 86, 0.05, 'Tambah Produk Non Web'); await so(R, { css: 'h1,h2,p', t: 'Tambah Produk Non Web' }, 86, 'yang', 'Non Web', 5);
    await catatan(R, 'excel'); await di(R, 87, 0.05, 'catatan'); await so(R, [bar(0), bar(2)], 87, 'pesanan', 'pesanan lama', -2); await catatan(R, ''); await di(R, 88, 0.05, 'form'); await so(R, { css: 'section', t: /^Nama Produk/ }, 88, 'simpel', 'barang simpel', 0);
    await R.buka('/admin/products/new'); await R.jeda(2000); await R.page.evaluate(() => scrollTo(0, 0)); await di(R, 89, 0.05, 'Tambah Produk'); await so(R, { css: 'h1', n: -1 }, 89, 'upload', 'Tambah Produk', 5);
    await keep(R); await di(R, 90, 0.05, 'Keep Rahma'); await so(R, { css: 'button,a', t: 'Produk', n: -1 }, 90, 'tombol', '+ Produk', 3);
    await R.buka('/admin/products'); await R.jeda(2000); await di(R, 91, 0.05, 'menu Produk'); await so(R, tb('Tambah Produk'), 91, 'upload', 'Tambah Produk', 3);
    await R.buka('/'); await R.jeda(2500); await di(R, 92, 'pesanan#2', 'website toko');
  },
};
module.exports = {
  ...s,
  /** Coba-coba di luar kamera: U=rute KODE='…' */
  node: async (R) => { if (process.env.U) { await R.buka(process.env.U); await R.jeda(1500); } await new Function('require', 'R', 'tb', 'kt', 'kolom', 'isi', 'form', 'keep', 'keY', 'catatan', `return (async()=>{${process.env.KODE || ''}})()`)(require, R, tb, kt, kolom, isi, form, keep, keY, catatan); await R.foto('js'); await R.teks(+(process.env.N || 1200), process.env.S || 'body'); },
};
