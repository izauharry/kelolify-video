/**
 * Data demo A27, di luar kamera: Khimar Medina (Naura Daily, HPP 50.000; Mocca 2, Navy 1, Black 6). Sekali jalan:
 *   LANGKAH=scripts/rekam/A27-siapkan.cjs REEL=… node scripts/rekam/reel.cjs A27 khimar simpan        ((*) = menyimpan ke toko contoh)
 */
const path = require('path');
const tab = (t) => ({ css: '[role=tab]', t }), kolom = (p, n = 0) => ({ css: `input[placeholder="${p}"]`, n }), T = (t, n = 0) => ({ t, naik: 'tombol', n });
const isi = async (R, d, v) => { await (await R.el(d)).evaluate((e) => { e.scrollIntoView({ block: 'center' }); e.focus(); e.select?.(); }); await R.page.keyboard.type(v); await R.jeda(200); };
module.exports = {
  khimar: async (R) => {
    await R.buka('/admin/products/new'); await R.page.evaluate(() => { for (const k of Object.keys(localStorage)) if (/draft|draf/i.test(k)) localStorage.removeItem(k); }); await R.buka('/admin/products/new');
    await R.ketuk(T('Ready Stok')); await isi(R, kolom('Contoh: Helga Bag'), 'Khimar Medina');
    await isi(R, kolom('Cari brand…'), 'Naura Daily'); await R.jeda(600); await R.ketuk({ css: 'main button', t: /^Naura Daily/ });
    await isi(R, { css: 'textarea' }, 'Khimar instan bahan jersey, adem dan tidak mudah kusut. Menutup dada.');
    await R.ketuk(tab('Variasi')); await R.ketuk(T('Tambah Grup Variasi')); await isi(R, kolom('Contoh: Warna, Ukuran, Bahan…', -1), 'Warna');
    for (const [i, v] of ['Mocca', 'Navy', 'Black'].entries()) { if (i) await R.ketuk(T('Tambah Opsi', -1)); await isi(R, kolom(`Opsi ${'ABC'[i]}`), v); }
    await R.ketuk(tab('Harga')); await isi(R, kolom('Contoh: 189000'), '75000'); await R.ketuk(T('Harga langsung')); await isi(R, kolom('Harga pokok produksi'), '50000');
    await R.ketuk(tab('Berat')); await isi(R, kolom('Contoh: 450'), '200');
    await R.ketuk(tab('Stok')); await R.ketuk(T('Ya, beda per varian', -1));
    for (const [i, v] of ['2', '1', '6'].entries()) { if (i) await R.ketuk(T('Berikutnya')); await isi(R, kolom('50'), v); }
    await R.ketuk(tab('Foto')); const p = R.page.waitForEvent('filechooser'); await (await R.el({ t: /^Tambah Foto/, naik: 'tombol' })).tap(); await (await p).setFiles([path.join(__dirname, 'aset/A27/khimar-medina.jpg')]); await R.el({ css: '[data-photo-index="0"]' }, 30000);
    for (const t of ['General', 'Variasi', 'Harga', 'Stok', 'Foto']) { await R.ketuk(tab(t)); await R.page.screenshot({ path: path.join(process.env.REEL, `sk-${t}.png`), fullPage: true }); }
  },
  simpan: async (R) => { // (*)
    R.page.on('response', async (r) => { if (r.request().method() !== 'GET' && r.status() >= 400) console.log(r.status(), r.url().slice(0, 120), (await r.text().catch(() => '')).slice(0, 300)); });
    await (await R.el({ css: 'button', t: 'Simpan' })).tap(); await R.page.waitForFunction(() => /(Produk|Perubahan) tersimpan pukul/.test(document.body.innerText), null, { timeout: 90000 }); console.log(R.page.url()); await R.foto('sk-simpan'); await R.teks(600);
  },
};
