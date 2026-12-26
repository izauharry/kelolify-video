/**
 * Data demo A30, di luar kamera. Produk PO dengan dua warna, satu pesanan manual, tutup PO, lalu submit ke produksi. Semua (*) = menyimpan ke toko contoh.
 *   LANGKAH=scripts/rekam/A30-siapkan.cjs REEL=… P='{"nama":"…","hpp":"90000","jual":"145000","warna":["Mocca","Navy"],"pcs":[12,8],"foto":"…jpg"}' node scripts/rekam/reel.cjs A30 produk simpan
 */
const path = require('path');
const P = JSON.parse(process.env.P || '{}');
const tab = (t) => ({ css: '[role=tab]', t }), kolom = (p, n = 0) => ({ css: `input[placeholder="${p}"]`, n }), T = (t, n = 0) => ({ t, naik: 'tombol', n });
const isi = async (R, d, v) => { await (await R.el(d)).evaluate((e) => { e.scrollIntoView({ block: 'center' }); e.focus(); e.select?.(); }); await R.page.keyboard.type(v); await R.jeda(200); };
const nilai = async (R, d, v) => { await (await R.el(d)).evaluate((e, v) => { Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set.call(e, v); e.dispatchEvent(new Event('input', { bubbles: true })); e.dispatchEvent(new Event('change', { bubbles: true })); e.blur(); }, v); await R.jeda(300); };
const log = (R) => R.lognya || (R.lognya = 1, R.page.on('response', async (r) => { if (r.request().method() !== 'GET' && r.status() >= 400) console.log(r.status(), r.url().slice(0, 120), (await r.text().catch(() => '')).slice(0, 300)); }));
module.exports = {
  lihat: async (R) => { log(R); await R.buka(process.env.U); if (process.env.K) await R.ketuk(eval('(' + process.env.K + ')')); await R.foto('lihat'); await R.teks(Number(process.env.N || 2500), 'body'); },
  merek: async (R) => { // (*)
    log(R); await R.buka('/admin/brands'); await isi(R, kolom('Cari atau tambah merek baru'), 'Aluna Daily'); await R.jeda(800); await R.foto('merek-1'); await R.teks(900, 'main');
    await R.ketuk({ css: 'main button', t: /^Buat merek/ }); await R.jeda(2500); console.log(R.page.url()); await R.foto('merek-2'); await R.teks(900, 'main');
  },
  produk: async (R) => {
    log(R); await R.buka('/admin/products/new'); await R.page.evaluate(() => { for (const k of Object.keys(localStorage)) if (/draft|draf/i.test(k)) localStorage.removeItem(k); }); await R.buka('/admin/products/new');
    
    await isi(R, kolom('Contoh: Helga Bag'), P.nama);
    await isi(R, kolom('Cari brand…'), 'Aluna Daily'); await R.jeda(600); await R.ketuk({ css: 'main button', t: /^Aluna Daily/ });
    await nilai(R, { css: 'main input[type=date]', n: 1 }, P.tutup || '2026-12-27').catch((e) => console.log(e.message));
    await R.foto('sk-1');
    if (P.est) for (const [i, v] of P.est.entries()) await (await R.el({ css: 'main select', n: i + (P.selAwal ?? 0) })).evaluate((e, v) => { const o = [...e.options].find((x) => x.text.trim() === v); if (!o) throw new Error('opsi ' + v + ' tidak ada di ' + e.innerText); e.value = o.value; e.dispatchEvent(new Event('change', { bubbles: true })); }, v);
    await R.ketuk(tab('Variasi'));
    for (const [g, [nm, ops]] of P.grup.entries()) {
      await R.ketuk({ t: /^Tambah Grup/, naik: 'tombol', n: -1 }); await isi(R, kolom('Contoh: Warna, Ukuran, Bahan…', -1), nm);
      for (const [i, v] of ops.entries()) { if (i) await R.ketuk(T('Tambah Opsi', -1)); await isi(R, kolom(`Opsi ${'ABCD'[i]}`, -1), v); }
    }
    await R.foto('sk-var'); await R.teks(500, 'main');
    await R.ketuk(tab('Harga')); await isi(R, { css: 'input[placeholder="Contoh: 189000"],input[placeholder="189000"]' }, P.jual);
    if (P.hpp) { await R.ketuk(T('Harga langsung')); await isi(R, kolom('Harga pokok produksi'), P.hpp); }
    await R.ketuk(tab('Berat')); await isi(R, kolom('Contoh: 450'), '400');
    await R.ketuk(tab('Foto')); const p = R.page.waitForEvent('filechooser'); await (await R.el({ t: /^Tambah Foto/, naik: 'tombol' })).tap(); await (await p).setFiles([path.join(__dirname, 'aset', P.foto)]); await R.el({ css: '[data-photo-index="0"]' }, 30000);
  },
  simpan: async (R) => { // (*)
    log(R); await (await R.el({ css: 'button', t: 'Simpan' })).tap(); await R.page.waitForFunction(() => /(Produk|Perubahan) tersimpan pukul/.test(document.body.innerText), null, { timeout: 90000 }); console.log(R.page.url()); await R.foto('sk-simpan'); await R.teks(500);
  },
  pelanggan: async (R) => { // (*) pelanggan contoh khusus A30, nomornya fiktif. P.pel = [[nama, nomor, admin handler]]
    log(R);
    for (const [nm, no, adm] of P.pel) {
      await R.buka('/admin/customers'); await R.ketuk({ t: /Tambah Pelanggan/, naik: 'tombol' });
      await isi(R, kolom('Nama lengkap *'), nm); await isi(R, kolom('Nomor WhatsApp *'), no); await R.ketuk(T('Buat otomatis'));
      await (await R.el({ css: 'select', t: /^Admin handler/ })).evaluate((e, v) => { const o = [...e.options].find((x) => x.text.trim().startsWith(v)); if (!o) throw new Error([...e.options].map((x) => x.text).join('|')); e.value = o.value; e.dispatchEvent(new Event('change', { bubbles: true })); }, adm);
      await R.foto('sk-pel'); await R.ketuk({ css: 'button', t: 'Simpan', n: -1 }); await R.jeda(3000); await R.teks(420, 'main');
    }
  },
  pesan: async (R) => { // (*) pesanan manual. P.pesan = [[nama, nomor, { varian: pcs }]]
    log(R);
    for (const [nm, no, isian] of P.pesan) {
      await R.buka(`/admin/orders/po/${P.id}`); await R.ketuk(T('Rekap Per Pelanggan')); await R.ketuk(T('Tambah Pesanan Manual'));
      await isi(R, kolom('Cari nama / no. HP pelanggan…'), no); await R.jeda(1500); await R.ketuk({ css: 'button', t: new RegExp(`^${nm} .*${no.slice(-6)}`) });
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
  tutup: async (R) => { // (*)
    log(R); await R.buka(`/admin/orders/po/${P.id}`); await R.ketuk({ css: 'button', t: 'Tutup PO', n: 0 }); await R.ketuk(T('Ya, Tutup PO')); await R.jeda(2500); await R.foto('sk-tp'); await R.teks(900, 'main');
  },
  submit: async (R) => { // (*) semua varian, tanpa tambahan
    log(R); await R.buka(`/admin/orders/po/${P.id}`); await R.ketuk({ css: '[aria-label="Pilih atau lepas semua varian"]' }); await R.ketuk({ css: 'button', t: 'Submit ke Produksi', n: -1 }); await R.el(/jumlah ini yang dipesan ke supplier/);
    await R.foto('sk-sb1'); await R.ketuk({ css: '.fixed button', t: /^Submit \d+|^Submit$|^Submit ke Produksi$/, n: -1 }); await R.jeda(3500); console.log(R.page.url()); await R.foto('sk-sb2'); await R.teks(700, 'main');
  },
  /** (*) Satu produk dari nol sampai keadaan awalnya di video. P.submit = true bila sudah disetor. */
  semua: async (R) => {
    const M = module.exports; await M.produk(R); await M.simpan(R); P.id = R.page.url().match(/products\/([0-9a-f-]{36})/)[1]; console.log('ID', P.nama, P.id);
    await M.pesan(R); await M.tutup(R); if (P.submit) await M.submit(R);
  },
};
