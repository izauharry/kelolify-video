/**
 * Data demo A24, di luar kamera: Tunik Salma, Pashmina Kaira, Anisa (level Reseller 10%, saldo 300.000), Citra (satu pesanan di Keep).
 * Layar HP, dijalankan sekali: LANGKAH=scripts/rekam/A24-siapkan.cjs REEL=… node scripts/rekam/reel.cjs A24 tunik simpan   (lalu: pashmina simpan, anisa, citra)
 * Bertanda (*) = menyimpan ke toko contoh.
 */
const path = require('path');
const FOTO = (n) => path.join(__dirname, 'aset/A24', `${n}.jpg`);
const tab = (t) => ({ css: '[role=tab]', t }), kolom = (p, n = 0) => ({ css: `input[placeholder="${p}"]`, n }), T = (t, n = 0) => ({ t, naik: 'tombol', n });
const isi = async (R, d, v) => { await (await R.el(d)).evaluate((e) => { e.scrollIntoView({ block: 'center' }); e.focus(); e.select?.(); }); await R.page.keyboard.type(v); await R.jeda(200); };
const produk = async (R, o) => {
  await R.buka('/admin/products/new'); await R.page.evaluate(() => { for (const k of Object.keys(localStorage)) if (/draft|draf/i.test(k)) localStorage.removeItem(k); }); await R.buka('/admin/products/new');
  await R.ketuk(T('Ready Stok')); await isi(R, kolom('Contoh: Helga Bag'), o.nama);
  await isi(R, kolom('Cari brand…'), 'Naura Daily'); await R.jeda(600); await R.ketuk({ css: 'main button', t: /^Naura Daily/ });
  await isi(R, { css: 'textarea' }, o.desk);
  await R.ketuk(tab('Variasi'));
  for (const [g, [judul, opsi]] of o.variasi.entries()) {
    await R.ketuk(T('Tambah Grup Variasi')); await isi(R, kolom('Contoh: Warna, Ukuran, Bahan…', -1), judul);
    for (const [i, v] of opsi.entries()) { if (i) await R.ketuk(T('Tambah Opsi', -1)); await isi(R, kolom(`Opsi ${'ABC'[i]}`, g), v); }
  }
  await R.ketuk(tab('Harga')); await isi(R, kolom('Contoh: 189000'), o.harga); await R.ketuk(T('Harga langsung')); await isi(R, kolom('Harga pokok produksi'), o.modal);
  await R.ketuk(tab('Berat')); await isi(R, kolom('Contoh: 450'), o.berat); await R.ketuk(tab('Stok')); await isi(R, kolom('Contoh: 50'), o.stok);
  await R.ketuk(tab('Foto')); const p = R.page.waitForEvent('filechooser'); await (await R.el({ t: /^Tambah Foto/, naik: 'tombol' })).tap(); await (await p).setFiles([FOTO(o.foto)]); await R.el({ css: '[data-photo-index="0"]' }, 30000);
  for (const t of ['General', 'Variasi', 'Harga', 'Stok', 'Foto']) { await R.ketuk(tab(t)); await R.page.screenshot({ path: path.join(process.env.REEL, `sk-${t}.png`), fullPage: true }); }
};
const pelanggan = async (R, nama, toko, hp, level) => { // (*)
  await R.buka('/admin/customers'); await R.ketuk(T('Tambah Pelanggan'));
  await isi(R, kolom('Nama lengkap *'), nama); if (toko) await isi(R, kolom('Nama toko (opsional)'), toko); await isi(R, kolom('Nomor WhatsApp *'), hp); await R.ketuk(T('Buat otomatis'));
  if (level) { const s = await R.page.evaluateHandle(() => [...document.querySelectorAll('select')].find((x) => /Reseller/.test(x.innerText))); await s.asElement().selectOption(await s.evaluate((x, l) => [...x.options].find((o) => o.text.startsWith(l)).value, level)); }
  await R.foto(`form-${nama}`); await R.ketuk(T('Simpan')); await R.jeda(3000); await R.foto(`jadi-${nama}`);
};
module.exports = {
  cek: async (R) => { for (const c of ['Anisa', 'Citra', '0899000012254']) { await R.buka('/admin/customers'); await isi(R, kolom('Cari nama, toko, atau nomor WA'), c); await R.jeda(2500); console.log('>>', c); await R.teks(700, 'main'); } },
  tunik: (R) => produk(R, { nama: 'Tunik Salma', desk: 'Bahan katun, adem dan tidak menerawang. Kancing depan, bisa untuk menyusui.', variasi: [['Warna', ['Denim', 'Black']], ['Ukuran', ['M', 'L']]], harga: '175000', modal: '110000', berat: '300', stok: '20', foto: 'tunik-salma' }),
  pashmina: (R) => produk(R, { nama: 'Pashmina Kaira', desk: 'Bahan voal, ringan dan mudah dibentuk. Ukuran 175 x 75 cm.', variasi: [['Warna', ['Dusty', 'Sage']]], harga: '45000', modal: '25000', berat: '100', stok: '30', foto: 'pashmina-kaira' }),
  simpan: async (R) => { // (*)
    R.page.on('response', async (r) => { if (r.request().method() !== 'GET' && r.status() >= 400) console.log(r.status(), r.url().slice(0, 120), (await r.text().catch(() => '')).slice(0, 300)); });
    await (await R.el({ css: 'button', t: 'Simpan' })).tap(); await R.page.waitForFunction(() => /(Produk|Perubahan) tersimpan pukul/.test(document.body.innerText), null, { timeout: 90000 }); console.log(R.page.url()); await R.foto('sk-simpan'); await R.teks(600);
  },
  anisa: (R) => pelanggan(R, 'Anisa', 'Anisa Hijab', '08990000122541', 'Reseller'),
  citra: (R) => pelanggan(R, 'Citra', '', '08990000122542'),
  saldo: async (R) => { // siap sampai tombol akhir; `saldoYa` (*) menekannya
    const d = { css: '[role=dialog]', n: -1 }, cari = { css: 'input[aria-label="Cari pelanggan"]', dalam: d };
    await R.buka('/admin/saldo'); await R.ketuk({ css: 'main button', t: 'Top-up Saldo' }); await isi(R, cari, 'Anisa'); await R.jeda(2000);
    await R.ketuk({ css: 'li button', t: /Anisa/, dalam: d }); await isi(R, { css: '#saldo-nominal' }, '300000'); await R.ketuk({ css: 'button[aria-pressed]', t: /^Tunai/, dalam: d }); await R.foto('saldo');
  },
  saldoYa: async (R) => { // (*)
    await R.ketuk({ css: 'button', t: 'Top-up Rp 300.000' }); await R.ketuk({ css: 'button', t: 'Ya, Top-up', dalam: { css: '[role=alertdialog]' } }); await R.jeda(2500); await R.foto('saldo2');
  },
  pesan: async (R) => {
    await R.buka('/admin/customers'); await isi(R, kolom('Cari nama, toko, atau nomor WA'), '08990000122542'); await R.jeda(2500); await R.ketuk({ t: 'Buat Pesanan', css: 'main a, main button', n: 0 }); await R.jeda(2500); console.log(R.page.url()); await R.teks(900); await R.foto('pesan1');
    await isi(R, kolom('Cari nama produk…'), 'Pashmina Kaira').catch(() => isi(R, { css: 'input[placeholder^="Cari nama produk"]' }, 'Pashmina Kaira')); await R.jeda(1500); await R.ketuk({ css: 'button', t: /^Pashmina Kaira/, n: -1 }); await R.jeda(1500); await R.foto('pesan2'); await R.teks(600, '[role=dialog]');
  },
  pesanYa: async (R) => { await R.ketuk({ css: 'button[aria-label="Tambah qty Sage"]' }); await R.ketuk({ css: 'button', t: /^Buat Pesanan/, n: -1 }); await R.jeda(4000); await R.foto('pesan3'); await R.teks(500); }, // (*)
};
