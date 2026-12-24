/**
 * Data demo A13, di luar kamera: Tunik Kirana dan Kerudung Kirana (ready stock) di toko contoh. Dijalankan sekali:
 *   LANGKAH=scripts/rekam/A13-siapkan.cjs REEL=… node scripts/rekam/reel.cjs A13 tunik simpan   (lalu: kerudung simpan)
 */
const path = require('path');
const FOTO = (n) => path.join(__dirname, 'aset/A13', `${n}.jpg`);
const tab = (t) => ({ css: '[role=tab]', t }), kolom = (p, n = 0) => ({ css: `input[placeholder="${p}"]`, n }), T = (t, n = 0) => ({ t, naik: 'tombol', n });
const isi = async (R, d, v) => { await (await R.el(d)).evaluate((e) => { e.scrollIntoView({ block: 'center' }); e.focus(); e.select(); }); await R.page.keyboard.type(v); await R.jeda(200); };
const umum = async (R, nama, kat, desk) => {
  await R.buka('/admin/products/new'); await R.page.evaluate(() => { for (const k of Object.keys(localStorage)) if (/draft|draf/i.test(k)) localStorage.removeItem(k); }); await R.buka('/admin/products/new');
  await R.ketuk(T('Ready Stok')); await isi(R, kolom('Contoh: Helga Bag'), nama);
  await isi(R, kolom('Cari brand…'), 'Naura Daily'); await R.jeda(600); await R.ketuk({ css: 'main button', t: /^Naura Daily/ });
  await isi(R, kolom('Cari kategori…'), kat); await R.jeda(600); await R.foto('sk-kat');
  if (await R.page.evaluate((k) => [...document.querySelectorAll('main button')].some((b) => new RegExp(`^${k}( ?\\d+)?$`).test(b.innerText.replace(/\s+/g, ' ').trim())), kat)) await R.ketuk({ css: 'main button', t: new RegExp(`^${kat}( ?\\d+)?$`) }); else console.log('kategori tidak ada, dikosongkan');
  await isi(R, { css: 'textarea' }, desk);
};
const variasi = async (R, ukuran) => {
  const ng = kolom('Contoh: Warna, Ukuran, Bahan…', -1), to = T('Tambah Opsi', -1), up = (n) => ({ css: '[aria-label="Upload gambar opsi"]', n });
  await R.ketuk(tab('Variasi')); await R.ketuk(T('Tambah Grup Variasi')); await isi(R, ng, 'Warna');
  await isi(R, kolom('Opsi A'), 'Dusty'); await R.ketuk(to); await isi(R, kolom('Opsi B'), 'Sage'); await R.ketuk(to); await isi(R, kolom('Opsi C'), 'Navy');
  await R.ketuk({ css: '[aria-label="Gambar per opsi"]' });
  for (const [i, w] of ['dusty', 'sage', 'navy'].entries()) { const p = R.page.waitForEvent('filechooser'); await (await R.el(up(i))).tap(); await (await p).setFiles(FOTO(`${ukuran ? 'tunik' : 'kerudung'}-${w}`)); await R.el({ css: '[aria-label="Hapus gambar opsi"]', n: i }); }
  if (ukuran) { await R.ketuk(T('Tambah Grup Variasi')); await isi(R, ng, 'Ukuran'); await isi(R, kolom('Opsi A', 1), 'M'); await R.ketuk(to); await isi(R, kolom('Opsi B', 1), 'L'); await R.ketuk(to); await isi(R, kolom('Opsi C', 1), 'XL'); }
};
const akhir = async (R, foto, berat, stok) => {
  await R.ketuk(tab('Berat')); await isi(R, kolom('Contoh: 450'), berat); await R.ketuk(tab('Stok')); await isi(R, kolom('Contoh: 50'), stok);
  await R.ketuk(tab('Foto')); const p = R.page.waitForEvent('filechooser'); await (await R.el({ t: /^Tambah Foto/, naik: 'tombol' })).tap(); await (await p).setFiles(foto.map(FOTO)); await R.el({ css: `[data-photo-index="${foto.length - 1}"]` }, 30000);
  for (const t of ['General', 'Variasi', 'Harga', 'Berat', 'Stok', 'Foto']) { await R.ketuk(tab(t)); await R.page.screenshot({ path: path.join(process.env.REEL, `sk-${t}.png`), fullPage: true }); }
};
module.exports = {
  satu: async (R) => { for (let i = 0; i < 2; i++) await R.ketuk({ css: '[data-photo-index="1"] button', n: 1 }); await R.foto('sk-Foto'); },
  tunik: async (R) => {
    await umum(R, 'Tunik Kirana', 'Tunik', 'Bahan crepe, adem dan jatuh. Kancing depan tertutup. Ukuran M, L, dan XL.');
    await variasi(R, true); await R.ketuk(tab('Harga'));
    await R.ketuk(T('Ya, beda per varian')); await R.ketuk({ css: 'main button, main label', t: 'Warna' });
    for (const [i, h] of ['150000', '150000', '160000'].entries()) { await isi(R, kolom('189000'), h); if (i < 2) await R.ketuk(T('Berikutnya')); }
    await R.ketuk(T('Ya, beda per varian', 1)); await R.ketuk({ css: 'main button, main label', t: 'Warna', n: 1 }); await R.ketuk(T('Harga langsung')); for (const _ of [1, 2]) await R.ketuk(T('Sebelumnya', -1)); // kartu modal ikut varian aktif terakhir (XL)
    for (const [i, h] of ['100000', '100000', '108000'].entries()) { await isi(R, kolom('Harga pokok produksi'), h); if (i < 2) await R.ketuk(T('Berikutnya', -1)); }
    await akhir(R, ['tunik-dusty'], '300', '20');
  },
  kerudung: async (R) => {
    await umum(R, 'Kerudung Kirana', 'Kerudung', 'Bahan voal, ringan dan mudah dibentuk. Ukuran 175 x 75 cm.');
    await variasi(R, false); await R.ketuk(tab('Harga'));
    await isi(R, kolom('Contoh: 189000'), '50000'); await R.ketuk(T('Harga langsung')); await isi(R, kolom('Harga pokok produksi'), '28000');
    await akhir(R, ['kerudung-dusty'], '100', '40');
  },
  /** Simpan pertama Kerudung Kirana berhenti di tengah (varian belum masuk), jadi sisanya diisi dari form Edit. */
  lanjutKerudung: async (R) => {
    await R.buka('/admin/products/6905262a-d18b-4228-90a7-9dea4fe69feb/edit');
    await variasi(R, false); await R.ketuk(tab('Harga'));
    await isi(R, kolom('Contoh: 189000'), '50000'); await R.ketuk(T('Harga langsung')); await isi(R, kolom('Harga pokok produksi'), '28000');
    await R.ketuk(tab('Berat')); await isi(R, kolom('Contoh: 450'), '100'); await R.ketuk(tab('Stok')); await isi(R, kolom('Contoh: 50'), '40');
    R.page.on('response', async (r) => { if (r.request().method() !== 'GET' && r.status() >= 400) console.log(r.status(), r.url().slice(0, 120), (await r.text().catch(() => '')).slice(0, 300)); });
  },
  fotoKerudung: async (R) => {
    await R.buka('/admin/products/6905262a-d18b-4228-90a7-9dea4fe69feb/edit'); await R.jeda(2000); await R.ketuk(tab('Foto'));
    const p = R.page.waitForEvent('filechooser'); await (await R.el({ t: /^Tambah Foto/, naik: 'tombol' })).tap(); await (await p).setFiles(['kerudung-dusty'].map(FOTO)); await R.el({ css: '[data-photo-index="0"]' }, 30000); await R.foto('sk-Foto');
  },
  /** Mitra contoh level pertama (kata sandi acak, tidak dicatat; masuk lewat Login sebagai Pelanggan). */
  mitra: async (R) => { // (*)
    await R.buka('/admin/customers'); await R.ketuk(T('Tambah Pelanggan'));
    await isi(R, kolom('Nama lengkap *'), 'Ratna'); await isi(R, kolom('Nama toko (opsional)'), 'Ratna Hijab'); await isi(R, kolom('Nomor WhatsApp *'), '08990000122491');
    await R.ketuk(T('Buat otomatis'));
    const s = await R.page.evaluateHandle(() => [...document.querySelectorAll('select')].find((x) => /Reseller/.test(x.innerText)));
    const v = await s.evaluate((x) => [...x.options].find((o) => /^Reseller/.test(o.text)).value); await s.asElement().selectOption(v); await R.foto('mitra-form');
    await R.ketuk(T('Simpan')); await R.jeda(3000); await R.foto('mitra-jadi');
  },
  /** Tab pembeli: sesi pelanggan Ratna di peramban yang sama (cookie toko terpisah dari cookie admin). */
  masuk: async (R) => {
    await R.buka('/admin/customers'); await isi(R, kolom('Cari nama, toko, atau nomor WA'), '08990000122491'); await R.jeda(2500);
    await R.ketuk({ t: /^Edit$/, css: 'main a, main button' }); await R.jeda(2500); console.log(R.page.url());
    const b = R.page.context().waitForEvent('page', { timeout: 30000 }); await R.ketuk(T('Login sebagai Pelanggan')); const p = await b; await p.waitForLoadState('networkidle').catch(() => {}); await R.jeda(5000); console.log(p.url().split('?')[0].slice(0, 60), (await p.evaluate(() => document.body.innerText)).slice(0, 200)); await p.close();
  },
  simpan: async (R) => { // (*) menyimpan ke toko contoh
    await (await R.el({ css: 'button', t: 'Simpan' })).tap(); await R.page.waitForFunction(() => /(Produk|Perubahan) tersimpan pukul/.test(document.body.innerText), null, { timeout: 90000 });
    console.log(R.page.url()); await R.foto('sk-simpan'); await R.teks(600);
  },
};
