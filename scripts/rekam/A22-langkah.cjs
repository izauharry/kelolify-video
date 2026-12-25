/**
 * Langkah rekam A22 (dijalankan reel.cjs). `sNN` = potongan langkah NN di kamera, `siap…` = di luar kamera. k = nomor kalimat, w = kata.
 * Klik bertanda (*) mengubah data khusus video di toko contoh dan hanya bisa direkam sekali.
 */
const path = require('path');
const FOTO = (n) => path.join(__dirname, 'aset/A22', `${n}.jpg`);
const tb = (t, n = 0) => ({ t, naik: 'tombol', n }), kt = (t, n = 0) => ({ t, naik: 'kartu', n }), tab = (t) => ({ css: '[role=tab]', t });
const kolom = (p, n = 0) => ({ css: `input[placeholder="${p}"]`, n });
const tap = async (R, d, ms = 300) => { const e = await R.el(d); await e.scrollIntoViewIfNeeded(); await e.tap(); await R.jeda(ms); };
const isi = async (R, d, v) => { await (await R.el(d)).evaluate((e) => { e.scrollIntoView({ block: 'center' }); e.focus(); e.select?.(); }); await R.page.keyboard.press('Backspace'); await R.page.keyboard.type(v); await R.jeda(200); };
const nilai = async (R, d, v) => (await R.el(d)).evaluate((e, v) => { Object.getOwnPropertyDescriptor(Object.getPrototypeOf(e), 'value').set.call(e, v); e.dispatchEvent(new Event('input', { bubbles: true })); e.dispatchEvent(new Event('change', { bubbles: true })); }, v);
const lepas = (R) => R.page.evaluate(() => document.activeElement?.blur());
const cek = (R, n) => R.foto(`cek-${n}`);
const foto = async (R, n) => { const p = R.page.waitForEvent('filechooser'); await (await R.el({ t: /^Tambah Foto/, naik: 'tombol' })).tap(); await (await p).setFiles([FOTO(n)]); await R.jeda(2500); };
const merek = async (R) => { await tap(R, kolom('Cari brand…')); await R.page.keyboard.type('Naura Daily'); await R.jeda(900); await tap(R, { css: 'main button', t: /^Naura Daily/ }); await lepas(R); };
const opsi = async (R, grup, a, b) => { await tap(R, tb('Tambah Grup Variasi')); await isi(R, kolom('Contoh: Warna, Ukuran, Bahan…', -1), grup); await isi(R, kolom('Opsi A'), a); await tap(R, { t: 'Tambah Opsi', naik: 'tombol', n: -1 }); await isi(R, kolom('Opsi B'), b); await lepas(R); };
const simpanProduk = async (R, n) => { await tap(R, { css: 'button', t: 'Simpan', n: 0 }); await R.page.waitForFunction(() => /Bagikan ke WhatsApp|Produk tersimpan/.test(document.body.innerText), null, { timeout: 90000 }); await R.jeda(1500); await cek(R, n); console.log(R.page.url()); await R.teks(500, 'main'); };
module.exports = {
  /** Coba-coba: U=/admin/… KODE="…" N=1500 */
  node: async (R) => { if (process.env.U) { await R.buka(process.env.U); await R.jeda(1500); } if (process.env.KODE) await new Function('R', 'tb', 'kt', 'tab', 'kolom', 'tap', 'isi', 'nilai', 'lepas', 'cek', `return (async()=>{${process.env.KODE}})()`)(R, tb, kt, tab, kolom, tap, isi, nilai, lepas, cek); console.log(R.page.url()); await R.foto('js'); await R.teks(+(process.env.N || 1500), process.env.S || 'body'); },
  /** (*) Gamis Sabrina: ready stock, M dan L, 150.000, HPP 90.000, stok 20 per ukuran. */
  siapGamis: async (R) => {
    await R.buka('/admin/products/new'); await R.ketuk(tb('Ready Stok')); await isi(R, kolom('Contoh: Helga Bag'), 'Gamis Sabrina'); await merek(R);
    await R.ketuk(tab('Variasi')); await opsi(R, 'Ukuran', 'M', 'L');
    await R.ketuk(tab('Harga')); await isi(R, kolom('Contoh: 189000'), '150000'); await lepas(R); await tap(R, tb('Harga langsung')); await isi(R, kolom('Harga pokok produksi'), '90000'); await lepas(R); await cek(R, 'g-Harga');
    await R.ketuk(tab('Berat')); await isi(R, kolom('Contoh: 450'), '400'); await R.ketuk(tab('Stok')); await isi(R, kolom('Contoh: 50'), '20'); await lepas(R); await cek(R, 'g-Stok');
    await R.ketuk(tab('Foto')); await foto(R, 'gamis-sabrina'); await cek(R, 'g-Foto'); if (process.env.JADI) await simpanProduk(R, 'g-jadi');
  },
  /** (*) Khimar Sabrina: Open PO, Sage dan Mocca, 80.000. */
  siapKhimar: async (R) => {
    await R.buka('/admin/products/new'); await isi(R, kolom('Contoh: Helga Bag'), 'Khimar Sabrina'); await merek(R); await nilai(R, { css: 'main input[type=date]', n: 1 }, '2026-12-31'); await cek(R, 'k-General');
    await R.ketuk(tab('Variasi')); await opsi(R, 'Warna', 'Sage', 'Mocca');
    await R.ketuk(tab('Harga')); await isi(R, kolom('Contoh: 189000'), '80000'); await lepas(R); await tap(R, tb('Harga langsung')); await isi(R, kolom('Harga pokok produksi'), '45000'); await lepas(R); await cek(R, 'k-Harga');
    await R.ketuk(tab('Berat')); await isi(R, kolom('Contoh: 450'), '200'); await lepas(R); await R.ketuk(tab('Foto')); await foto(R, 'khimar-sabrina'); await cek(R, 'k-Foto'); if (process.env.JADI) await simpanProduk(R, 'k-jadi');
  },
  /** (*) Pelanggan contoh, sandi dibuat acak oleh aplikasi: PELANGGAN="Winda|08990000122552,…". */
  siapPelanggan: async (R) => {
    for (const x of process.env.PELANGGAN.split(',')) {
      const [n, hp] = x.split('|'); await R.buka('/admin/customers'); await R.ketuk({ t: /Tambah Pelanggan/, naik: 'tombol' });
      await isi(R, kolom('Nama lengkap *'), n); await isi(R, kolom('Nomor WhatsApp *'), hp); await R.ketuk(tb('Buat otomatis')); await lepas(R); await cek(R, `pel-${hp.slice(-4)}`);
      await tap(R, { css: 'button', t: 'Simpan', n: -1 }); await R.jeda(3500); await isi(R, { css: 'main input[placeholder^="Cari nama"]' }, hp); await R.jeda(2500); await R.teks(420, 'main');
      console.log(await R.page.evaluate(() => [...document.querySelectorAll('main a')].map((a) => a.getAttribute('href')).filter((h) => /customers|keranjang/.test(h)).join(' ')));
    }
  },
  /** (*) Pesanan manual: PESAN="<id pelanggan>|Gamis Sabrina|M|4;…". */
  siapPesan: async (R) => {
    for (const x of process.env.PESAN.split(';')) {
      const [id, n, v, j] = x.split('|'); await R.buka(`/admin/orders/keranjang/${id}?tambah=1`); await R.jeda(1500);
      await (await R.el({ css: '.fixed input[placeholder^="Cari nama produk"]' })).fill(n); await R.jeda(1800); await R.ketuk({ css: '.fixed button', t: new RegExp(`^${n}`) }); await R.jeda(700);
      const q = R.page.getByLabel(`Qty ${v}`, { exact: true }); if (await q.count()) await q.first().fill(j); else { await R.ketuk({ css: '.fixed button', t: v }); for (let i = 1; i < +j; i++) await R.ketuk({ css: '.fixed button[aria-label="Tambah qty"]' }); await R.ketuk({ css: '.fixed button', t: /^Tambah ke Pesanan/ }); await R.jeda(600); }
      await lepas(R); await cek(R, `ps-${id.slice(0, 4)}`); await R.ketuk({ css: '.fixed button', t: /^(Buat|Tambahkan ke) Pesanan/ }); await R.jeda(4000); await cek(R, `ps2-${id.slice(0, 4)}`); await R.teks(500, 'main');
    }
  },
  /** (*) Buat Tagihan + Kirim semua barang ready: KIRIM="<id>|<alamat, ~ = baris baru>|<kecamatan>|<kode pos>", UTANG=1 = kirim sebelum lunas, YA=1 = diterbitkan. */
  siapKirim: async (R) => {
    R.jawabDialog = true; const p = R.page, [id, al, kec, kp] = process.env.KIRIM.split('|'), lanjut = { css: 'button', t: 'Lanjut' };
    await R.buka(`/admin/orders/keranjang/${id}`); await R.ketuk({ css: 'main button', t: /^Sudah Ready/ }); await R.jeda(600); await p.locator('main input[type=checkbox]').first().click(); await R.jeda(500);
    await R.ketuk({ css: 'button', t: /^Buat Tagihan \+ Kirim/ }); await R.el({ t: /^Total Rp [1-9]/ }, 20000); await R.jeda(800); await cek(R, 'kr1'); await R.ketuk(lanjut); await R.jeda(1500);
    await p.locator('textarea').first().fill(al.replace(/~/g, '\n')); const k = p.locator(`input[placeholder^="Ketik kecamatan"],input[placeholder*="${kec}"]`).first(); await k.click(); await k.pressSequentially(kec, { delay: 40 }); await R.jeda(2500);
    const o = p.locator('button', { hasText: kp }).last(); await o.dispatchEvent('mousedown'); await o.click({ force: true, timeout: 2500 }).catch(() => {}); await R.jeda(5000); await cek(R, 'kr2');
    await p.getByText('Simpan ke alamat tersimpan pembeli').last().click(); if (process.env.UTANG) await p.getByText('Kirim sekarang, tanpa menunggu lunas').last().click(); await R.jeda(700); await R.teks(2500, 'main'); await p.screenshot({ path: `${process.env.REEL}/kr2-penuh.png`, fullPage: true });
    await p.locator('button', { hasText: /^J&T/ }).first().click().catch((e) => console.log(e.message.slice(0, 200))); await R.jeda(900);
    await R.ketuk(lanjut); await R.jeda(2500); await cek(R, 'kr3'); await R.teks(1500, 'main');
    if (process.env.YA) { await R.ketuk({ css: 'button', t: /^Terbitkan Tagihan \+ Kirim/ }); await R.jeda(6000); await cek(R, 'kr4'); console.log(p.url()); await R.teks(900, 'main'); }
  },
  /** (*) Input Resi & Kirim lalu diterima: RESI="<nomor HP>|<resi fiktif>;…". */
  siapResi: async (R) => {
    for (const x of process.env.RESI.split(';')) {
      const [hp, resi] = x.split('|'), p = R.page; await R.buka('/admin/orders?tab=pengiriman&sub=dikemas'); await tap(R, tb('Semua Orderan'), 1500); await p.locator('main input[placeholder^="Cari nama"]').first().fill(hp); await R.jeda(2500);
      await p.locator('main a,main button').filter({ hasText: /^Detail$/ }).first().click(); await R.jeda(3000); if (!(await p.evaluate((h) => document.body.innerText.includes(h), hp))) throw new Error('paket beda');
      await R.ketuk({ css: 'button', t: /^Input Resi & Kirim/ }); await isi(R, { css: '.fixed input[placeholder^="Masukkan nomor resi"]' }, resi); await lepas(R); await R.ketuk({ css: '.fixed button', t: /^(Kirim Sekarang|Simpan|Kirim)/, n: -1 }); await R.jeda(4500); console.log(p.url());
      console.log(await p.evaluate(() => [...document.querySelectorAll('button,a')].filter((e) => e.offsetParent).map((e) => e.innerText.replace(/\n/g, ' ')).slice(-14).join(' | '))); await cek(R, `resi-${hp.slice(-4)}`);
    }
  },
};
