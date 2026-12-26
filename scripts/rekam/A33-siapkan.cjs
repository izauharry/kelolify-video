/**
 * Data demo A33, di luar kamera. Produk PO dengan dua warna, satu pesanan manual, tutup PO, lalu submit ke produksi. Semua (*) = menyimpan ke toko contoh.
 *   LANGKAH=scripts/rekam/A33-siapkan.cjs REEL=… P='{"nama":"…","hpp":"90000","jual":"145000","warna":["Mocca","Navy"],"pcs":[12,8],"foto":"…jpg"}' node scripts/rekam/reel.cjs A33 produk simpan
 */
const path = require('path');
const P = JSON.parse(process.env.P || '{}');
const tab = (t) => ({ css: '[role=tab]', t }), kolom = (p, n = 0) => ({ css: `input[placeholder="${p}"]`, n }), T = (t, n = 0) => ({ t, naik: 'tombol', n });
const isi = async (R, d, v) => { await (await R.el(d)).evaluate((e) => { e.scrollIntoView({ block: 'center' }); e.focus(); e.select?.(); }); await R.page.keyboard.type(v); await R.jeda(200); };
const nilai = async (R, d, v) => { await (await R.el(d)).evaluate((e, v) => { Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set.call(e, v); e.dispatchEvent(new Event('input', { bubbles: true })); e.dispatchEvent(new Event('change', { bubbles: true })); e.blur(); }, v); await R.jeda(300); };
const log = (R) => R.lognya || (R.lognya = 1, R.page.on('response', async (r) => { if (r.request().method() !== 'GET' && r.status() >= 400) console.log(r.status(), r.url().slice(0, 120), (await r.text().catch(() => '')).slice(0, 300)); }));
module.exports = {
  lihat: async (R) => { log(R); await R.buka(process.env.U); if (process.env.K) await R.ketuk(eval('(' + process.env.K + ')')); await R.foto('lihat'); await R.teks(Number(process.env.N || 2500), 'body'); },
  /** (*) Gamis Kinanti lewat Buat Produk Cepat: ukuran saja, DP 30 persen. */
  gamis: async (R) => {
    log(R); await R.buka('/admin/products/quicknew'); await R.page.evaluate(() => { for (const k of Object.keys(localStorage)) if (/draft|draf/i.test(k)) localStorage.removeItem(k); }); await R.buka('/admin/products/quicknew');
    await isi(R, kolom('Contoh: Helga Bag'), P.nama ?? 'Gamis Kinanti'); await isi(R, kolom('Cari brand…'), 'Naura Daily'); await R.jeda(700); await R.ketuk({ css: 'main button', t: /^Naura Daily/ });
    await nilai(R, { css: 'main input[type=date]', n: 1 }, '2027-01-20');
    for (const [i, v] of ['Awal', 'Februari', '2027'].entries()) await (await R.el({ css: 'main select', n: i })).evaluate((e, v) => { e.value = [...e.options].find((x) => x.text.trim() === v).value; e.dispatchEvent(new Event('change', { bubbles: true })); }, v);
    await R.ketuk({ css: '[role=switch]', n: 0 }); await R.ketuk(T(/^% dari harga/)); await isi(R, kolom('Contoh: 30'), '30');
    await R.ketuk(T('Tambah Grup Variasi')); await isi(R, kolom('Contoh: Warna, Ukuran, Bahan…', -1), 'Ukuran');
    for (const [i, v] of ['S', 'M', 'L', 'XL'].entries()) { if (i) await R.ketuk(T('Tambah Opsi', -1)); await isi(R, kolom(`Opsi ${'ABCD'[i]}`, -1), v); }
    await R.ketuk(T('Diskon %')); await isi(R, kolom('Cth: 30'), '40');
    const p = R.page.waitForEvent('filechooser'); await (await R.el(T(/^Tambah Foto/))).tap(); await (await p).setFiles([path.join(__dirname, `aset/A33/${P.foto ?? 'gamis-kinanti'}.jpg`)]); await R.jeda(4000);
    await R.page.screenshot({ path: path.join(process.env.REEL, 'sk-gamis.png'), fullPage: true });
    if (process.env.HENTI) return; await R.ketuk(T('Simpan')); await R.jeda(6000); await R.teks(200);
  },
  pelanggan: async (R) => { // (*) pelanggan contoh khusus A33, nomornya fiktif. P.pel = [[nama, nomor, admin handler]]
    log(R);
    for (const [nm, no, adm] of P.pel) {
      await R.buka('/admin/customers'); await R.ketuk({ t: /Tambah Pelanggan/, naik: 'tombol' });
      await isi(R, kolom('Nama lengkap *'), nm); await isi(R, kolom('Nomor WhatsApp *'), no); await R.ketuk(T('Buat otomatis'));
await (await R.el({ css: 'select', t: /Customer Biasa/ })).evaluate((e, v) => { const o = [...e.options].find((x) => x.text.trim().startsWith(v)); if (!o) throw new Error([...e.options].map((x) => x.text).join('|')); e.value = o.value; e.dispatchEvent(new Event('change', { bubbles: true })); }, P.level[nm]);
      await R.foto('sk-pel'); if (process.env.HENTI) return; await R.ketuk({ css: 'button', t: 'Simpan', n: -1 }); await R.jeda(3000); await R.teks(420, 'main');
    }
  },
  pesan: async (R) => { // (*) pesanan manual. P.pesan = [[nama, nomor, { varian: pcs }]]
    log(R);
    for (const [nm, no, isian] of P.pesan) {
      await R.buka(`/admin/orders/po/${P.id}`); await R.ketuk(T('Rekap Per Pelanggan')); await R.ketuk(T('Tambah Pesanan Manual'));
      await isi(R, kolom('Cari nama / no. HP pelanggan…'), no); await R.jeda(1500); await R.ketuk({ css: 'button', t: new RegExp(`^${nm} .*${no.slice(-4)}`) });
      for (const [v, q] of Object.entries(isian)) {
        await R.ketuk(T('Tambah / Pilih Varian')); await R.foto('sk-ps0');
        if (process.env.HENTI) return R.teks(1500);
        for (const o of v.split(' / ')) await R.ketuk({ css: 'button', t: o, n: -1 });
        await isi(R, { css: 'input[inputmode=numeric]', n: -1 }, String(q)); await R.foto('sk-ps0c');
        await R.ketuk({ t: /^Tambah ke Pesanan/, naik: 'tombol' });
      }
      await R.foto('sk-ps1'); if (process.env.HENTI2) return; await R.ketuk({ t: /^(Buat Pesanan|Simpan Perubahan)$/, naik: 'tombol' }); await R.jeda(2500); await R.foto('sk-ps2'); await R.teks(500, 'main');
    }
  },
  submit: async (R) => { // (*) semua varian, tanpa tambahan
    log(R); await R.buka(`/admin/orders/po/${P.id}`); await R.ketuk({ css: '[aria-label="Pilih atau lepas semua varian"]' }); await R.ketuk({ css: 'button', t: 'Submit ke Produksi', n: -1 }); await R.el(/jumlah ini yang dipesan ke supplier/);
    await R.foto('sk-sb1'); await R.ketuk({ css: '.fixed button', t: /^Submit \d+|^Submit$|^Submit ke Produksi$/, n: -1 }); await R.jeda(3500); console.log(R.page.url()); await R.foto('sk-sb2'); await R.teks(700, 'main');
  },
};
