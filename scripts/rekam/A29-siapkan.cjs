/**
 * Data demo A29, di luar kamera. Produk PO dengan dua warna, satu pesanan manual, tutup PO, lalu submit ke produksi. Semua (*) = menyimpan ke toko contoh.
 *   LANGKAH=scripts/rekam/A29-siapkan.cjs REEL=… P='{"nama":"…","hpp":"90000","jual":"145000","warna":["Mocca","Navy"],"pcs":[12,8],"foto":"…jpg"}' node scripts/rekam/reel.cjs A29 produk simpan
 */
const path = require('path');
const P = JSON.parse(process.env.P || '{}');
const tab = (t) => ({ css: '[role=tab]', t }), kolom = (p, n = 0) => ({ css: `input[placeholder="${p}"]`, n }), T = (t, n = 0) => ({ t, naik: 'tombol', n });
const isi = async (R, d, v) => { await (await R.el(d)).evaluate((e) => { e.scrollIntoView({ block: 'center' }); e.focus(); e.select?.(); }); await R.page.keyboard.type(v); await R.jeda(200); };
const nilai = async (R, d, v) => { await (await R.el(d)).evaluate((e, v) => { Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set.call(e, v); e.dispatchEvent(new Event('input', { bubbles: true })); e.dispatchEvent(new Event('change', { bubbles: true })); e.blur(); }, v); await R.jeda(300); };
const log = (R) => R.page.on('response', async (r) => { if (r.request().method() !== 'GET' && r.status() >= 400) console.log(r.status(), r.url().slice(0, 120), (await r.text().catch(() => '')).slice(0, 300)); });
module.exports = {
  produk: async (R) => {
    log(R); await R.buka('/admin/products/new'); await R.page.evaluate(() => { for (const k of Object.keys(localStorage)) if (/draft|draf/i.test(k)) localStorage.removeItem(k); }); await R.buka('/admin/products/new');
    await R.foto('sk-0'); await R.teks(600, 'main');
    await isi(R, kolom('Contoh: Helga Bag'), P.nama);
    await isi(R, kolom('Cari brand…'), 'Naura Daily'); await R.jeda(600); await R.ketuk({ css: 'main button', t: /^Naura Daily/ });
    await nilai(R, { css: 'main input[type=date]', n: 1 }, '2027-01-20').catch((e) => console.log(e.message));
    await R.foto('sk-1');
    await R.ketuk(tab('Variasi')); await R.ketuk(T('Tambah Grup Variasi')); await isi(R, kolom('Contoh: Warna, Ukuran, Bahan…', -1), 'Warna');
    for (const [i, v] of P.warna.entries()) { if (i) await R.ketuk(T('Tambah Opsi', -1)); await isi(R, kolom(`Opsi ${'ABC'[i]}`), v); }
    await R.ketuk(tab('Harga')); await isi(R, { css: 'input[placeholder="Contoh: 189000"],input[placeholder="189000"]' }, P.jual);
    if (P.hpp) { await R.ketuk(T('Harga langsung')); await isi(R, kolom('Harga pokok produksi'), P.hpp); }
    await R.ketuk(tab('Berat')); await isi(R, kolom('Contoh: 450'), '400');
    await R.ketuk(tab('Foto')); const p = R.page.waitForEvent('filechooser'); await (await R.el({ t: /^Tambah Foto/, naik: 'tombol' })).tap(); await (await p).setFiles([path.join(__dirname, 'aset', P.foto)]); await R.el({ css: '[data-photo-index="0"]' }, 30000);
    for (const t of ['General', 'Harga', 'Foto']) { await R.ketuk(tab(t)); await R.page.screenshot({ path: path.join(process.env.REEL, `sk-${t}.png`), fullPage: true }); }
  },
  simpan: async (R) => { // (*)
    log(R); await (await R.el({ css: 'button', t: 'Simpan' })).tap(); await R.page.waitForFunction(() => /(Produk|Perubahan) tersimpan pukul/.test(document.body.innerText), null, { timeout: 90000 }); console.log(R.page.url()); await R.foto('sk-simpan'); await R.teks(500);
  },
  pelanggan: async (R) => { // (*) satu pelanggan contoh khusus A29, nomornya fiktif
    log(R); await R.buka('/admin/customers'); await R.ketuk({ t: /Tambah Pelanggan/, naik: 'tombol' });
    await isi(R, kolom('Nama lengkap *'), 'Nadin'); await isi(R, kolom('Nomor WhatsApp *'), '08990000122901'); await R.ketuk(T('Buat otomatis')); await R.foto('sk-pel');
    await R.ketuk({ css: 'button', t: 'Simpan', n: -1 }); await R.jeda(3500); await R.foto('sk-pel2'); await R.teks(300, 'main');
  },
  pesan: async (R) => { // (*) pesanan manual: 1 pcs tiap warna
    log(R); await R.buka(`/admin/orders/po/${P.id}`); await R.ketuk(T('Rekap Per Pelanggan')); await R.ketuk(T('Tambah Pesanan Manual'));
    { const c = kolom('Cari nama / no. HP pelanggan…'); await isi(R, c, 'Nadin'); await R.jeda(1500); } await R.ketuk({ css: 'button', t: /^Nadin .*122901/ }); for (const w of P.warna) { await R.ketuk(T('Tambah / Pilih Varian')); await R.ketuk({ css: 'button', t: w, n: -1 }); await R.ketuk({ t: /^Tambah ke Pesanan/, naik: 'tombol' }); }
    await R.foto('sk-ps1'); await R.ketuk({ t: /^(Buat Pesanan|Simpan Perubahan)$/, naik: 'tombol' }); await R.jeda(2500); await R.foto('sk-ps2'); await R.teks(400, 'main');
  },
  tutup: async (R) => { // (*)
    log(R); await R.buka(`/admin/orders/po/${P.id}`); await R.ketuk({ css: 'button', t: 'Tutup PO', n: 0 }); await R.ketuk(T('Ya, Tutup PO')); await R.jeda(2500); await R.foto('sk-tp'); await R.teks(900, 'main');
  },
  submit: async (R) => { // (*) jumlah pesanan ke supplier dinaikkan ke P.pcs, sisanya jadi Tambahan Stok
    log(R); await R.buka(`/admin/orders/po/${P.id}`); await R.ketuk({ css: '[aria-label="Pilih atau lepas semua varian"]' }); await R.ketuk({ css: 'button', t: 'Submit ke Produksi', n: -1 }); await R.el(/jumlah ini yang dipesan ke supplier/);
    for (const [i, w] of P.warna.entries()) await isi(R, { css: `.fixed input[aria-label="Jumlah ${w}"]` }, String(P.pcs[i])); await R.foto('sk-sb1');
    await R.ketuk({ css: '.fixed button', t: /^Submit \+ \d+ Tambahan/, n: -1 }); await R.jeda(400); if (await R.page.evaluate(() => /Lanjutkan\?/.test(document.body.innerText))) await R.ketuk({ css: '.fixed button', t: 'Lanjutkan', n: -1 }); await R.jeda(3500); console.log(R.page.url()); await R.foto('sk-sb2'); await R.teks(2500, 'main');
  },
};
