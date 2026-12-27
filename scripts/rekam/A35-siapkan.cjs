/**
 * Data contoh A35, di luar kamera: dua produk ready stock dan pelanggan Nabila. (*) = menyimpan ke toko contoh, YA=1 untuk benar-benar menyimpan.
 *   LANGKAH=scripts/rekam/A35-siapkan.cjs REEL=… YA=1 node scripts/rekam/reel.cjs A35 produk pelanggan pesan
 */
const path = require('path');
const PRODUK = { gamis: ['Gamis Navy', '185000', '110000', '500', 'gamis-navy.jpg'], khimar: ['Khimar Pink', '65000', '35000', '200', 'khimar-pink.jpg'] };
const T = (t, n = 0) => ({ t, naik: 'tombol', n }), tab = (t) => ({ css: '[role=tab]', t }), kolom = (p, n = 0) => ({ css: `input[placeholder="${p}"]`, n });
const isi = async (R, d, v) => { await (await R.el(d)).evaluate((e) => { e.scrollIntoView({ block: 'center' }); e.focus(); e.select?.(); }); await R.page.keyboard.type(v); await R.jeda(250); };
module.exports = {
  produk: async (R) => {
    for (const k of (process.env.P || 'gamis,khimar').split(',')) {
      const [nama, harga, hpp, berat, foto] = PRODUK[k];
      await R.buka('/admin/products/new'); await R.page.evaluate(() => { for (const k of Object.keys(localStorage)) if (/draft|draf/i.test(k)) localStorage.removeItem(k); }); await R.buka('/admin/products/new');
      await R.ketuk(T('Ready Stok')); await isi(R, kolom('Contoh: Helga Bag'), nama); await isi(R, kolom('Cari brand…'), 'Naura Daily'); await R.jeda(900); await R.ketuk({ css: 'main button', t: /^Naura Daily/ });
      await R.ketuk(tab('Harga')); await isi(R, kolom('Contoh: 189000'), harga); await R.ketuk(T('Harga langsung')); await isi(R, kolom('Harga pokok produksi'), hpp);
      await R.ketuk(tab('Berat')); await isi(R, kolom('Contoh: 450'), berat); await R.ketuk(tab('Stok')); await isi(R, kolom('Contoh: 50'), '30');
      await R.ketuk(tab('Foto')); const p = R.page.waitForEvent('filechooser'); await (await R.el({ t: /^Tambah Foto/, naik: 'tombol' })).tap(); await (await p).setFiles([path.join(__dirname, 'aset/A35', foto)]); await R.el({ css: '[data-photo-index="0"]' }, 30000); await R.foto(`sk-${k}`);
      if (!process.env.YA) continue;
      await (await R.el({ css: 'button', t: 'Simpan' })).tap(); await R.page.waitForFunction(() => /(Produk|Perubahan) tersimpan pukul/.test(document.body.innerText), null, { timeout: 90000 }); console.log(R.page.url());
    }
  },
  pelanggan: async (R) => {
    await R.buka('/admin/customers'); await R.ketuk({ t: /Tambah Pelanggan/, naik: 'tombol' }); await isi(R, kolom('Nama lengkap *'), 'Nabila'); await isi(R, kolom('Nomor WhatsApp *'), '08990000123501'); await R.ketuk(T('Buat otomatis')); await R.foto('sk-pel');
    if (!process.env.YA) return; await R.ketuk({ css: 'button', t: 'Simpan', n: -1 }); await R.jeda(3000); await R.foto('sk-pel2'); await R.teks(500, 'main');
  },
  /** (*) Pesanan manual lewat Keep. ID=<id pelanggan> BARANG="Gamis Navy,Khimar Pink" (satu pesanan per barang). */
  pesan: async (R) => {
    for (const n of process.env.BARANG.split(',')) {
      const c = { css: '.fixed input[placeholder^="Cari nama produk"]' };
      await R.buka(`/admin/orders/keranjang/${process.env.ID}`); await R.ketuk({ css: 'button', t: 'Produk' }); await (await R.el(c)).fill(n); await R.jeda(1500); await R.ketuk({ css: '.fixed button', t: new RegExp(`^${n}`) }); await R.jeda(700);
      await R.ketuk({ css: 'button[aria-label^="Tambah qty"]' }); await R.foto('sk-ps'); await R.teks(400, '.fixed.inset-0'); if (!process.env.YA) return;
      await R.ketuk({ css: '.fixed button', t: /^(Buat|Tambahkan ke) Pesanan/ }); await R.jeda(3500); await R.foto('sk-ps2'); await R.teks(700, 'main');
    }
  },
  /** (*) Terbitkan Tagihan Barang untuk dua pesanan Nabila (Rp 250.000). */
  tagih: async (R) => {
    const p = R.page; await R.buka(`/admin/orders/keranjang/${process.env.ID}`); await R.jeda(1200); await R.page.evaluate(() => { for (const c of document.querySelectorAll('main input[aria-label^="Tandai"]')) if (!c.checked) c.click(); }); await R.jeda(700);
    await R.ketuk({ css: 'button', t: /^Buat Tagihan Saja/ }); await R.ketuk({ css: 'button', t: 'Lanjut' }); await R.el({ css: 'button', t: 'Terbitkan Tagihan' }); await R.foto('sk-tg'); await R.teks(1500);
    if (!process.env.YA) return; await R.ketuk({ css: 'button', t: 'Terbitkan Tagihan' }); await R.jeda(5000); await R.foto('sk-tg2'); console.log(p.url()); await R.teks(700, 'main');
  },
  /** (*) Lunasi tagihan TAGIHAN=<id> secara tunai. */
  lunas: async (R) => {
    const p = R.page; await R.buka(`/admin/invoices/${process.env.TAGIHAN}`); await R.jeda(1500); await p.getByText(/^Catat Pembayaran$/).first().click(); await R.jeda(1200); await p.getByRole('button', { name: 'Tunai', exact: true }).click(); await R.jeda(500); await R.foto('sk-ln'); await R.teks(900);
    if (!process.env.YA) return; await p.getByRole('button', { name: /^Catat Pembayaran/ }).last().click(); await R.jeda(5000); await R.foto('sk-ln2'); await R.teks(500, 'main');
  },
};
