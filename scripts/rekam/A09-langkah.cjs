/**
 * Langkah rekam A09 (dijalankan reel.cjs). `sNN` = potongan langkah NN di kamera, `siap…` = di luar kamera. k = nomor kalimat, w = kata.
 * Klik bertanda (*) mengubah data khusus video di toko contoh dan hanya bisa direkam sekali.
 */
const path = require('path');
const FOTO = (n) => path.join(__dirname, 'aset/A09', n);
const tb = (t, n = 0) => ({ t, naik: 'tombol', n }), kt = (t, n = 0) => ({ t, naik: 'kartu', n });
const tab = (t) => ({ css: '[role=tab]', t }), kolom = (p, n = 0) => ({ css: `input[placeholder="${p}"]`, n });
const tap = async (R, d, ms = 300) => { const e = await R.el(d); await e.scrollIntoViewIfNeeded(); await e.tap(); await R.jeda(ms); };
const isi = async (R, d, v) => { await (await R.el(d)).evaluate((e) => { e.focus(); e.select?.(); }); await R.page.keyboard.press('Backspace'); await R.page.keyboard.type(v); await R.jeda(150); };
const lepas = (R) => R.page.evaluate(() => document.activeElement?.blur());
const cek = (R, n) => R.foto(`cek-${n}`);
const MAYA = 'a0588998-eab0-4f4f-927b-017b9a42dd76', WULAN = 'ba9b9e1c-d0ab-4c37-90b4-ca39e8df167f', RATNA = 'c436676e-d6a3-4fd7-bf0e-265425e9d658';
const T_MAYA = '67097812-3b1e-433b-a436-6afd25c8d5c8', T_WULAN = '400bf6d1-25f2-4c01-9c32-48e18ac9b842', T_RATNA = '7227922b-f14e-4e8d-ae93-5bfda93aa85f';
const DAFTAR = '/admin/invoices', orang = (id) => `/admin/invoices/reseller/${id}`, tagihan = (id) => `/admin/invoices/${id}`;
/** Kartu pelanggan di daftar Tagihan, dan satu kotak di dalamnya. */
const kp = (id) => ({ css: `main a[href*="${id}"]` }), CITRA = '7e8788de-18d7', RANI = '0b6e7998-25ed', NADIA = '82801e8a-2c80';
const sel = (id, t, naik = 1) => ({ t, dalam: kp(id), naik });
const DETAIL = tb('Lihat detail & aksi');
const keY = async (R, d, y) => { await (await R.el(d)).evaluate((e, y) => { const b = e.getBoundingClientRect(); scrollTo(0, scrollY + b.top + b.height / 2 - y); }, y); await R.jeda(250); };
const daftar = async (R) => { await R.buka(DAFTAR); await R.el(tb('Orderan Saya'), 25000); await tap(R, tb('Orderan Saya'), 500); await R.el(kp(CITRA), 25000); await R.jeda(1500); await R.tenang(); };
const buka = async (R, u, d) => { await R.buka(u); await R.el(d, 25000); await R.jeda(1200); await R.tenang(); };
const fs = require('fs');
/** Potret keadaan yang nanti tidak bisa dibuka lagi (mis. Tolak sesudah di-ACC), dipakai lewat `pasang` di potongan yang sama. */
const simpanan = async (R, n, sorot) => { await R.foto(`simpan-${n}`); const k = []; for (const [d, tepi] of sorot) k.push(await R.kotak(d, tepi)); fs.writeFileSync(path.join(process.env.REEL, `simpan-${n}.json`), JSON.stringify(k)); };
const pasang = (R, seg, n, o) => { fs.copyFileSync(path.join(process.env.REEL, `simpan-${n}.png`), path.join(process.env.REEL, seg, `s-${n}.png`)); R.tambah({ jenis: 'diam', label: n, ...o, gambar: `s-${n}.png` }); return JSON.parse(fs.readFileSync(path.join(process.env.REEL, `simpan-${n}.json`), 'utf8')); };
const hilang = (R, re) => async () => { await R.page.waitForFunction((s) => !new RegExp(s).test(document.body.innerText), re, { timeout: 40000 }); await R.jeda(1500); };
const ada = (R, d, ms = 1200) => async () => { await R.el(d, 30000); await R.jeda(ms); };
const nominal = { t: /^Nominal ke tagihan$/i, naik: 1 };
/** Foto bukti ukuran penuh: aslinya tab baru berisi foto saja, di sini lapisan hitam dengan foto yang sama. */
const fotoPenuh = (R) => R.page.evaluate(() => { const a = [...document.querySelectorAll('main a')].find((e) => /Buka ukuran penuh/.test(e.textContent)); a.addEventListener('click', (ev) => { ev.preventDefault(); ev.stopPropagation(); const d = document.createElement('div'); d.id = 'fp'; d.style.cssText = 'position:fixed;inset:0;z-index:2147483647;background:#111;display:flex;align-items:center;justify-content:center'; const i = new Image(); i.src = a.href; i.style.cssText = 'max-width:100%;max-height:100%'; d.appendChild(i); document.body.appendChild(d); }, true); });
/** Tiruan layar chat WhatsApp berisi pesan bawaan tombolnya (tidak ada yang dikirim). */
const tiruWA = (R, nama) => async () => {
  await R.page.waitForFunction(() => window.__wa, null, { timeout: 9000 });
  const teks = new URL(await R.page.evaluate(() => window.__wa)).searchParams.get('text'); console.log(teks);
  await R.page.evaluate(([t, nama]) => {
    window.__wa = null; const d = document.createElement('div'); d.id = 'wa';
    d.innerHTML = `<style>#wa{position:fixed;inset:0;z-index:2147483647;background:#EFE7DE;font-family:Inter,Roboto,sans-serif;color:#222126;display:flex;flex-direction:column}
      #wa header{background:#fff;padding:18px 16px 14px;display:flex;align-items:center;gap:12px;font-weight:700;font-size:17px;border-bottom:1px solid #e4ddd4}#wa header i{width:40px;height:40px;border-radius:50%;background:#CFE9D6;display:grid;place-items:center;font-style:normal;font-size:15px;color:#1d6b3a}
      #wa section{flex:1}#wa footer{display:flex;gap:8px;align-items:flex-end;padding:8px 8px 130px}#wa pre{flex:1;margin:0;background:#fff;border-radius:20px;padding:14px 16px;font:400 14.5px/1.42 Inter,Roboto,sans-serif;white-space:pre-wrap;overflow-wrap:anywhere}
      #wa b.kirim{width:46px;height:46px;border-radius:50%;background:#25D366;display:grid;place-items:center}</style>
      <header><i></i><span></span></header><section></section><footer><pre></pre><b class="kirim"><svg width="20" height="20" viewBox="0 0 24 24" fill="#222126"><path d="M3 20.5 21.5 12 3 3.5v6.6L15 12 3 13.9z"/></svg></b></footer>`;
    d.querySelector('i').textContent = nama[0]; d.querySelector('span').textContent = nama; d.querySelector('pre').textContent = t; document.body.appendChild(d);
  }, [teks, nama]);
};
const tutupWA = (R) => R.page.evaluate(() => document.getElementById('wa')?.remove());
/** Kartu dan kotak centang tagihan Ratna di halaman orangnya (1 = #30724, 2 = #30721). */
const tagR = (n) => ({ css: 'main a[href*="/admin/invoices/"]', t: n === 1 ? /#30724/ : /#30721/ }), cb = (n) => ({ css: 'main input[type=checkbox]', n });
const NOM = { css: '.fixed input[type=number]', n: 0 };
const T_GAB = '59688d2a-d242-4528-bca9-43189f273ef7';
const ratna2 = () => fs.readFileSync(path.join(process.env.REEL, 'ratna2.txt'), 'utf8');
const formRatna = async (R) => { await daftar(R); await R.ketuk(tb('Buat Tagihan')); await isi(R, kolom('Cari nama atau nomor telepon…'), 'Ratna'); await R.ketuk({ css: '.fixed button', t: /Ratna/ }); await R.el({ t: 'Item belum dibayar' }); await lepas(R); await R.jeda(1200); };
module.exports = {
  lihat: async (R) => { for (const x of process.env.LIHAT.split(',')) { const i = x.indexOf('='); await R.buka(x.slice(i + 1)); await R.jeda(1200); await R.foto(`lihat-${x.slice(0, i)}`); await R.teks(1500, 'main'); } },
  js: async (R) => { if (process.env.U) { await R.buka(process.env.U); await R.jeda(1500); } console.log(await R.page.evaluate(process.env.JS)); },
  /** (*) Produk ready stock tanpa varian: NAMA, HARGA, GAMBAR. */
  siapProduk: async (R) => {
    const { page } = R, [nama, harga, hpp, berat, foto] = process.env.PRODUK.split('|'); await R.buka('/admin/products/new'); await R.ketuk(tb('Ready Stok'));
    await isi(R, kolom('Contoh: Helga Bag'), nama); await tap(R, kolom('Cari brand…')); await page.keyboard.type('Naura Daily'); await R.jeda(900); await tap(R, { css: 'main button', t: /^Naura Daily/ }); await lepas(R); await cek(R, 'p-General');
    await R.ketuk(tab('Harga')); await isi(R, kolom('Contoh: 189000'), harga); await lepas(R); await R.jeda(500); await tap(R, tb('Harga langsung')).catch((e) => console.log(e.message)); await isi(R, kolom('Harga pokok produksi'), hpp); await lepas(R); await cek(R, 'p-Harga'); await R.teks(1800, 'main');
    await R.ketuk(tab('Berat')); await isi(R, kolom('Contoh: 450'), berat); await R.ketuk(tab('Stok')); await isi(R, kolom('Contoh: 50'), '50'); await lepas(R);
    await R.ketuk(tab('Foto')); const p = page.waitForEvent('filechooser'); await (await R.el({ t: /^Tambah Foto/, naik: 'tombol' })).tap(); await (await p).setFiles([FOTO(foto)]); await R.jeda(2500); await cek(R, 'p-Foto');
    if (!process.env.JADI) return;
    await tap(R, { css: 'button', t: 'Simpan', n: 0 }); await page.waitForFunction(() => !/products\/new/.test(location.pathname) || /Bagikan ke WhatsApp/.test(document.body.innerText), null, { timeout: 40000 }); await R.jeda(1500); await cek(R, 'p-jadi'); console.log(page.url()); await R.teks(500, 'main');
  },
  /** (*) Tiga pelanggan contoh, nomor fiktif berakhiran 2511–2513. Tanpa JADI hanya mengisi formulir. */
  siapPelanggan: async (R) => {
    for (const x of process.env.PELANGGAN.split(',')) {
      const [n, hp, pw] = x.split('|'); await R.buka('/admin/customers'); await R.ketuk({ t: /Tambah Pelanggan/, naik: 'tombol' });
      await isi(R, kolom('Nama lengkap *'), n); await isi(R, kolom('Nomor WhatsApp *'), hp); await cek(R, `pel-${n}`); console.log(await R.page.evaluate(() => [...document.querySelectorAll('.fixed input,.fixed select')].map((e) => `${e.placeholder ?? ''}${e.tagName}=${e.tagName === 'SELECT' ? [...e.options].map((o) => o.text) : e.value}`).join(' | '))); await R.teks(900, '.fixed.inset-0');
      if (!process.env.JADI) continue;
      await isi(R, { css: 'input[placeholder*="assword"], input[placeholder*="andi"]' }, pw); await lepas(R);
      await tap(R, { css: 'button', t: 'Simpan', n: -1 }); await R.jeda(3500); await cek(R, `pel2-${n}`); await R.teks(300, 'main');
    }
  },
  /** (*) Pesanan manual: PESAN="<id pelanggan>|Gamis Zahra:2,Hijab Paris:1". */
  siapPesan: async (R) => {
    for (const x of process.env.PESAN.split(';')) {
      const [id, n, j] = x.split('|'), c = { css: '.fixed input[placeholder^="Cari nama produk"]' };
      await R.buka(`/admin/orders/keranjang/${id}`); await R.ketuk({ css: 'button', t: 'Produk' });
      await (await R.el(c)).fill(n); await R.jeda(1500); await R.ketuk({ css: '.fixed button', t: new RegExp(`^${n}`) }); await R.jeda(700);
      for (let i = 0; i < +j; i++) await R.ketuk({ css: 'button[aria-label^="Tambah qty"]' });
      await R.teks(300, '.fixed.inset-0'); await R.ketuk({ css: '.fixed button', t: /^(Buat|Tambahkan ke) Pesanan/ }); await R.jeda(3500); await cek(R, `ps-${id.slice(0, 4)}`); await R.teks(700, 'main');
    }
  },
  /** (*) Buat Tagihan Saja untuk semua barang di Keep: TAGIH="<id>|Rp 200.000;…". */
  siapTagih: async (R) => {
    for (const x of process.env.TAGIH.split(';')) {
      const [id, tot] = x.split('|'); await R.buka(`/admin/orders/keranjang/${id}`); await R.el({ css: 'main *', t: /^(Hijab Paris|Gamis Zahra)$/ }, 20000); await R.jeda(1500);
      await R.page.evaluate(() => { for (const c of document.querySelectorAll('main input[aria-label^="Tandai"]')) if (!c.checked) c.click(); }); await R.jeda(700);
      await R.ketuk({ css: 'button', t: /^Buat Tagihan Saja/ }); await R.ketuk({ css: 'button', t: 'Lanjut' }); await R.el({ css: 'button', t: 'Terbitkan Tagihan' }); await cek(R, `tg-${id.slice(0, 4)}`);
      if (!(await R.page.evaluate((t) => document.body.innerText.replace(/\s+/g, ' ').includes(`Total tagihan ${t}`), tot))) { await R.teks(2500); throw new Error('nominal beda'); }
      await R.ketuk({ css: 'button', t: 'Terbitkan Tagihan' }); await R.el({ css: 'button,a', t: /WhatsApp/ }, 20000); await cek(R, `tg2-${id.slice(0, 4)}`); console.log(R.page.url()); await R.teks(500, 'main');
    }
  },

  // 1. Kenalan (k1–k7): daftar Tagihan, Keep Ratna, kartu tiga pelanggan, lalu klik menu Tagihan.
  s01: async (R) => {
    await daftar(R); await R.segmen('01');
    await R.gulir(520, 0, { k: 1, w: 'pelanggan', ms: 1900 }); await R.gulir(0, 0, { k: 2, w: 0.1, ms: 1200 });
    await R.sorot(R.nav('Tagihan'), { k: 2, w: 'menu', w2: -0.05, nama: 'menu Tagihan', tepi: 2 });
    await buka(R, `/admin/orders/keranjang/${RATNA}`, 'Gamis Zahra'); await R.diam({ k: 3, w: 'sudah', label: 'Keep' }); await cek(R, '1a');
    await R.sorot([tb(/^Belum Ready/), tb(/^Sudah Ready/)], { k: 3, w: 'halaman', w2: -0.05, nama: 'halaman Keep', tepi: 2 });
    await R.gulir({ t: /^Tagihan #\d+$/ }, 440, { k: 4, w: 0.0, ms: 600 });
    await R.sorot({ t: /^Tagihan #\d+$/ }, { k: 4, w: 'dibuatkan', w2: 'tagihan,', nama: 'sudah jadi tagihan', tepi: 5 });
    await daftar(R); await R.diam({ k: 4, w: 'bayarnya', label: 'daftar Tagihan' });
    await R.sorot(R.nav('Tagihan'), { k: 4, w: 'pindah', w2: -0.05, nama: 'menu Tagihan', tepi: 2 });
    await R.sorot(kp(MAYA), { k: 5, w: 'baca', w2: 'kartunya,', nama: 'kartu pelanggan', tepi: 2 });
    await R.sorot(sel(MAYA, 'Tagihan belum lunas'), { k: 5, w: 'terima', w2: -0.05, nama: 'Tagihan belum lunas', tepi: 1 });
    await R.sorot(sel(MAYA, 'Maya', 0), { k: 6, w: 'Maya,', nama: 'Maya', tepi: 5, w2: 'Maya,' }); await R.sorot(sel(WULAN, 'Wulan', 0), { k: 6, w: 'Wulan,', w2: -0.05, nama: 'Wulan', tepi: 5 });
    await R.buka('/admin/products'); await R.jeda(1500); await R.diam({ k: 7, w: 0.0, label: 'Produk' }); await cek(R, '1b');
    await R.klik(R.nav('Tagihan'), { k: 7, w: 'Tagihan', nama: 'Tagihan', muat: ada(R, kp(MAYA), 2500) }); await cek(R, '1c');
  },
  // 2. Baca kartu (k8–k18).
  s02: async (R) => {
    await daftar(R); await R.segmen('02'); const m = MAYA;
    await R.sorot(kp(m), { k: 8, w: 'satu', w2: -0.05, nama: 'satu kartu satu pelanggan', tepi: 2 });
    await R.sorot(sel(m, 'Customer', 0), { k: 9, w: 'level', w2: 'pelanggan', nama: 'level pelanggan', tepi: 4 });
    await R.sorot(sel(m, 'admin', 0), { k: 9, w: 'admin', w2: -0.05, nama: 'admin yang memegang', tepi: 4 });
    await R.sorot([sel(m, 'Tagihan Barang'), sel(m, 'Tagihan DP'), sel(m, 'Tagihan Ongkir')], { k: 10, w: 'tiga', w2: 'tagihan.', nama: 'tiga jenis tagihan', tepi: 0 });
    await R.sorot(sel(m, 'Tagihan Barang'), { k: 10, w: 'Barang', w2: -0.05, nama: 'Tagihan Barang', tepi: 0 });
    await R.sorot(sel(m, 'Tagihan DP'), { k: 11, w: 0.1, w2: -0.05, nama: 'Tagihan DP', tepi: 0 });
    await R.sorot(sel(m, 'Tagihan Ongkir'), { k: 12, w: 0.1, w2: -0.05, nama: 'Tagihan Ongkir', tepi: 0 });
    await R.sorot({ t: /^1 ?belum lunas$/, dalam: kp(m) }, { k: 13, w: 'Angkanya', w2: -0.05, nama: '1 belum lunas', tepi: 5 });
    await R.sorot(sel(m, 'Belum ditagihkan'), { k: 14, w: 'Belum', w2: -0.05, nama: 'Belum ditagihkan', tepi: 0 });
    await R.sorot(sel(m, 'Tagihan belum lunas'), { k: 15, w: 'Angka', w2: -0.05, nama: 'Tagihan belum lunas', tepi: 0 }); await cek(R, '2a');
    await R.gulir(kp(RANI), 430, { k: 16, w: 0.0, ms: 700 }); await cek(R, '2b');
    await R.sorot(sel(RANI, 'Tagihan belum lunas'), { k: 16, w: 'Lunas', w2: -0.05, nama: 'Lunas semua', tepi: 0 });
    await R.gulir(kp(CITRA), 430, { k: 17, w: 0.0, ms: 600 }); await cek(R, '2c');
    await R.sorot({ t: /^Saldo Rp/, dalam: kp(CITRA) }, { k: 17, w: 'Saldo', w2: -0.05, nama: 'Saldo bisa dipakai', tepi: 5 });
    await R.sorot({ t: /^Saldo Rp/, dalam: kp(CITRA) }, { k: 18, w: 0.1, w2: 'bisa', nama: 'Saldo bisa dipakai', tepi: 5 });
    await R.sorot(sel(CITRA, 'Tagihan belum lunas'), { k: 18, w: 'membayar', w2: -0.05, nama: 'Tagihan belum lunas', tepi: 0 });
  },
  // 3. Label dan saringan (k19–k26).
  s03: async (R) => {
    const acc = { t: 'Perlu ACC', dalam: kp(MAYA) }, kon = { t: /^Pembayaran Perlu Dikonfirmasi/, dalam: kp(WULAN) }, cari = { css: 'main input[placeholder^="Cari nama"]' };
    await daftar(R); await R.segmen('03');
    await R.sorot([acc, kon], { k: 19, w: 'kadang', w2: -0.05, nama: 'label berwarna', tepi: 5 });
    await R.sorot(acc, { k: 20, w: 'Perlu', w2: -0.05, nama: 'Perlu ACC', tepi: 5 });
    await R.sorot(kon, { k: 21, w: 'Pembayaran', w2: -0.05, nama: 'Pembayaran Perlu Dikonfirmasi', tepi: 5 });
    await R.gulir(kp(CITRA), 400, { k: 22, w: 0.0, ms: 600 }); await R.sorot({ t: /^Lewat tempo/, dalam: kp(CITRA) }, { k: 22, w: 'tempo', w2: -0.05, nama: 'Lewat tempo', tepi: 5 });
    await R.gulir(0, 0, { k: 23, w: 0.0, ms: 600 }); await R.sorot([kp(MAYA), kp(WULAN)], { k: 23, w: 'selalu', w2: -0.05, nama: 'kartu berlabel di atas', tepi: 0 });
    await R.sorot(tb('Orderan Saya'), { k: 24, w: 'Orderan', w2: -0.05, nama: 'Orderan Saya', tepi: 1 });
    await R.klik(tb('Semua Orderan'), { k: 25, w: 'Semua', nama: 'Semua Orderan', muat: ada(R, kp(NADIA), 2500) }); await cek(R, '3a');
    await R.sorot(cari, { k: 26, w: 'Cari', w2: 'Ketik', nama: 'kolom pencarian', tepi: 2 });
    await (await R.el(cari)).evaluate((e) => e.focus()); await R.ketik('Ratna', { k: 26, w: 'nama,', per: 0.1 }); await lepas(R); await R.jeda(2500); await R.diam({ k: 26, w: 2.6, tempat: true, label: 'hasil cari Ratna' }); await cek(R, '3b');
    await R.sorot(kp(RATNA), { k: 26, w: 'nomor#2', w2: -0.05, nama: 'Ratna', tepi: 2 });
  },

  // 4. Perlu ACC (k27–k36). Klik ACC (*).
  s04: async (R) => {
    const item = [{ t: 'Gamis Zahra' }, { t: /^✓? ?Harga jual akhir di atas/, n: 0 }];
    await daftar(R); await R.segmen('04');
    await R.sorot(kp(MAYA), { k: 27, w: 'Maya.', w2: 'mengajukan', nama: 'Maya', tepi: 2 });
    await R.sorot(sel(MAYA, 'Tagihan belum lunas'), { k: 27, w: 'tagihan', w2: -0.05, nama: 'Rp 300.000', tepi: 0 });
    await R.klik(kp(MAYA), { k: 28, w: 'kartunya.', nama: 'Maya', muat: ada(R, DETAIL) });
    await R.sorot(tb(/^Perlu Tindakan/), { k: 28, w: 'Perlu', w2: -0.05, nama: 'Perlu Tindakan', tepi: 0 });
    await R.klik(DETAIL, { k: 29, w: 'detail', nama: 'Lihat detail & aksi', muat: ada(R, tb('ACC — Terbitkan Tagihan'), 2000) }); await cek(R, '4a');
    await R.gulir({ t: /^Harga normal\/pcs$/ }, 420, { k: 30, w: 0.0, ms: 500 }); await cek(R, '4b');
    await R.sorot(item, { k: 30, w: 'barang,', w2: -0.05, nama: 'barang, jumlah, harga, diskon', tepi: 6 });
    await R.sorot([{ css: 'main input', n: 0 }, { css: 'main input', n: 1 }], { k: 31, w: 'bisa', w2: -0.05, nama: 'jumlah dan harga', tepi: 4 });
    await R.gulir(tb('Tambah Diskon / Promo'), 330, { k: 32, w: 0.0, ms: 600 }); await cek(R, '4c');
    await R.sorot(tb('Tambah Diskon / Promo'), { k: 32, w: 'Pakai', w2: -0.05, nama: 'Tambah Diskon / Promo', tepi: 3 });
    await R.sorot(tb('Potong Saldo Pelanggan'), { k: 33, w: 'Potong', w2: -0.05, nama: 'Potong Saldo Pelanggan', tepi: 3 });
  },
  siap04: async (R) => { // panel Tolak dibuka lalu ditutup lagi, tidak dikirim
    const al = { css: 'main textarea[placeholder^="Alasan penolakan"]' };
    await buka(R, tagihan(T_MAYA), tb('ACC — Terbitkan Tagihan')); await keY(R, tb('Tambah Diskon / Promo'), 330); await simpanan(R, 'acc-tolak', [[tb('Tolak'), 4]]);
    await R.ketuk(tb('Tolak')); await R.jeda(600); await isi(R, al, 'Stok gamisnya tinggal 1, ajukan lagi ya'); await lepas(R); await keY(R, al, 380); await simpanan(R, 'acc-alasan', [[al, 4]]); await R.ketuk(tb('Batal'));
  },
  s04b: async (R) => { // (*)
    const acc = tb('ACC — Terbitkan Tagihan'); await buka(R, tagihan(T_MAYA), acc); await keY(R, tb('Tambah Diskon / Promo'), 330); await R.segmen('04', true); R.potong(13);
    await R.klik(acc, { k: 34, w: 'Terbitkan', nama: 'ACC — Terbitkan Tagihan', muat: hilang(R, 'TINJAU & ACC|Memproses') }); await cek(R, '4e'); await R.teks(900, 'main');
  },
  s04c: async (R) => {
    await R.segmen('04', true); R.potong(14); await buka(R, tagihan(T_MAYA), 'Belum dibayar'); await R.diam({ k: 35, w: 0.15, tempat: true, label: 'tagihan terbit' }); await cek(R, '4f');
    await R.sorot({ t: 'Belum dibayar' }, { k: 35, w: 'statusnya', w2: 'dibayar,', nama: 'Belum dibayar', tepi: 5 });
    await R.sorot({ t: /^Jatuh tempo/ }, { k: 35, w: 'sudah', w2: -0.05, nama: 'Jatuh tempo', tepi: 5 });
    let [k] = pasang(R, '04', 'acc-tolak', { k: 36, w: 0.1 }); R.tambah({ jenis: 'sorot', k: 36, w: 'Tolak', w2: 'Tolak', label: 'Tolak', kotak: k });
    [k] = pasang(R, '04', 'acc-alasan', { k: 36, w: 'dan', tempat: true }); R.tambah({ jenis: 'sorot', k: 36, w: 'tulis', w2: -0.05, label: 'alasan penolakan', kotak: k });
  },
  // 5. Konfirmasi bukti transfer Wulan (k37–k49).
  s05: async (R) => {
    const bk = tb('Buka ukuran penuh'), kf = { css: 'main button', t: 'Konfirmasi' };
    await daftar(R); await R.segmen('05');
    await R.sorot(kp(WULAN), { k: 37, w: 'Wulan.', w2: 'transfer', nama: 'Wulan', tepi: 2 });
    await R.sorot(sel(WULAN, 'Tagihan belum lunas'), { k: 37, w: 'tagihan', w2: -0.05, nama: 'Rp 200.000', tepi: 0 });
    await R.klik(kp(WULAN), { k: 38, w: 'kartunya,', nama: 'Wulan', muat: ada(R, DETAIL) });
    await R.klik(DETAIL, { k: 38, w: 'detail', nama: 'Lihat detail & aksi', muat: ada(R, bk, 3000) }); await cek(R, '5a');
    await R.sorot({ css: 'main img', n: 0 }, { k: 39, w: 'foto', w2: 'dan', nama: 'foto bukti transfer', tepi: 3 });
    await R.sorot({ t: /^Bukti diunggah/ }, { k: 39, w: 'rekening', w2: -0.05, nama: 'rekening tujuan', tepi: 4 });
    await fotoPenuh(R); await R.klik(bk, { k: 40, w: 'penuh', nama: 'Buka ukuran penuh', muat: ada(R, { css: '#fp img' }, 700) });
    await R.sorot({ css: '#fp img' }, { k: 41, w: 'Cocokkan', w2: -0.05, nama: 'foto bukti', tepi: -30 }); await R.page.evaluate(() => document.getElementById('fp').remove());
    await keY(R, kf, 330); await R.diam({ k: 42, w: 0.1, tempat: true, label: 'tombol Konfirmasi' }); await cek(R, '5b');
    await R.klik(kf, { k: 42, w: 'Konfirmasi.', nama: 'Konfirmasi', muat: ada(R, { t: /^Nominal ke tagihan$/i }) });
    await R.gulir(nominal, 330, { k: 43, w: 0.05, ms: 400 }); await cek(R, '5c');
    await R.sorot([nominal, { t: 'Uang masuk rekening', naik: 1 }], { k: 43, w: 'nominalnya,', w2: -0.05, nama: 'nominal ke tagihan', tepi: 5 });
  },
  siap05: async (R) => { // keadaan bukti sebelum dikonfirmasi; tidak ada yang dikirim
    const kf = { css: 'main button', t: 'Konfirmasi' }, tl = { css: 'main button', t: 'Tolak' }, al = { css: 'main textarea[placeholder^="Mis: bukti"]' };
    await buka(R, tagihan(T_WULAN), kf); await keY(R, kf, 330); await simpanan(R, 'kf-tolak', [[tl, 4]]); await R.ketuk(tl); await isi(R, al, 'Uangnya belum masuk, tolong kirim bukti yang jelas ya'); await lepas(R); await keY(R, al, 380); await simpanan(R, 'kf-alasan', [[al, 4]]);
    for (const [n, v] of [['kf-kurang', '150000'], ['kf-lebih', '250000']]) { await buka(R, tagihan(T_WULAN), kf); await R.ketuk(kf); await isi(R, { css: 'input', dalam: nominal, n: 0 }, v); await lepas(R); await keY(R, nominal, 330); await R.jeda(500); await simpanan(R, n, [[nominal, 5]]); }
  },
  s05b: async (R) => { // (*)
    const kf = { css: 'main button', t: 'Konfirmasi' }, ok = { css: 'main button', t: /^Konfirmasi Rp/ };
    await buka(R, tagihan(T_WULAN), kf); await R.ketuk(kf); await keY(R, nominal, 330); await R.jeda(400); await R.segmen('05', true); R.potong(14);
    await R.klik(ok, { k: 44, w: 'Konfirmasi', nama: 'Konfirmasi Rp 200.007', muat: hilang(R, 'Konfirmasi Rp|Memproses') }); await cek(R, '5d'); await R.teks(600, 'main');
  },
  s05c: async (R) => {
    await R.segmen('05', true); R.potong(15); await buka(R, tagihan(T_WULAN), 'Lunas'); await R.diam({ k: 45, w: 0.1, tempat: true, label: 'tagihan Lunas' }); await cek(R, '5e');
    await R.sorot({ t: 'Lunas' }, { k: 45, w: 'Lunas,', w2: 'Lunas,', nama: 'Lunas', tepi: 5 });
    await R.buka(`/admin/orders/keranjang/${WULAN}`); await R.el({ css: 'main *', t: 'Gamis Zahra' }, 20000); await R.jeda(1500); await R.diam({ k: 45, w: 'barangnya', label: 'Keep Wulan' }); await cek(R, '5f'); await R.teks(700, 'main');
    for (const [n, k, w, w2] of [['kf-kurang', 46, 'uangnya', 'kurang,'], ['kf-lebih', 47, 'transfernya', 'lebih,'], ['kf-tolak', 48, 'pilih', -0.05], ['kf-alasan', 49, 'Tulis', 'alasannya,']]) { const [kt1] = pasang(R, '05', n, { k, w: n === 'kf-alasan' ? 0 : 0.1 }); R.tambah({ jenis: 'sorot', k, w, w2, label: n, kotak: kt1 }); }
  },
  // 6. Buat tagihan Ratna dari halaman Tagihan (k50–k59). Klik Masukkan ke Tagihan (*).
  s06: async (R) => {
    const d = '.fixed ', cari = kolom('Cari nama atau nomor telepon…'), kirim = { css: '.fixed label', t: /^Kirim Barang \(Tagihan/ };
    await buka(R, `/admin/orders/keranjang/${RATNA}`, { css: 'main *', t: 'Gamis Zahra' }); await R.segmen('06'); await cek(R, '6k');
    await R.sorot(kt('Gamis Zahra'), { k: 50, w: 'Barangnya', w2: -0.05, nama: 'Gamis Zahra', tepi: 2 });
    await daftar(R); await R.diam({ k: 51, w: 0, label: 'daftar Tagihan' });
    await R.sorot(tb('Buat Tagihan'), { k: 51, w: 'tagihannya', w2: -0.05, nama: 'Buat Tagihan', tepi: 4 });
    await R.klik(tb('Buat Tagihan'), { k: 52, w: 'Buat', nama: 'Buat Tagihan', muat: ada(R, cari, 700) });
    await (await R.el(cari)).evaluate((e) => e.focus()); await R.ketik('Ratna', { k: 52, w: 'ketik' }); await R.jeda(1200);
    const pil = { css: d + 'button', t: /Ratna/ }; await R.el(pil); await R.diam({ k: 52, w: 'Ratna.', tempat: true, label: 'hasil cari' });
    await R.klik(pil, { k: 52, w: -0.05, nama: 'Ratna', muat: ada(R, { t: 'Item belum dibayar' }, 1500) }); await lepas(R); await R.diam({ k: 53, w: 0.15, tempat: true, label: 'formulir' }); await cek(R, '6m');
    await R.sorot([{ css: d + 'button', t: /^Semua/ }, { css: d + 'label', t: /^1 pcs/ }], { k: 53, w: 'Barang', w2: 'muncul.', nama: 'barang belum dibayar', tepi: 6 });
    await R.sorot([{ css: d + 'button', t: /^Ready/ }, { css: d + 'button', t: /^Belum Ready/ }], { k: 53, w: 'Ready', w2: -0.05, nama: 'Ready dan Belum Ready', tepi: 4 });
    await R.klik({ css: d + 'label', t: /^1 pcs/ }, { k: 54, w: 'Centang', nama: 'Gamis Zahra' });
    await R.gulir(kirim, 330, { k: 54, w: 'mau', ms: 600 }); await cek(R, '6n');
    await R.sorot({ t: 'Perkiraan total', naik: 1 }, { k: 54, w: 'Perkiraan', w2: -0.05, nama: 'Perkiraan total Rp 150.000', tepi: 4 });
    await R.sorot(kirim, { k: 55, w: 'Buka', w2: -0.05, nama: 'Kirim Barang', tepi: 4 });
  },
  siap06: async (R) => { await formRatna(R); const s = { css: '.fixed button', t: 'Scan SKU' }; await simpanan(R, 'form', [[s, 4]]); await R.ketuk(s); await R.jeda(800); await simpanan(R, 'scan', [[{ css: '.fixed input[placeholder*="SKU"]' }, 5]]); },
  s06b: async (R) => { // (*)
    const kirim = { css: '.fixed label', t: /^Kirim Barang \(Tagihan/ };
    await formRatna(R); await R.ketuk({ css: '.fixed label', t: /^1 pcs/ }); await (await R.el(kirim)).evaluate((e) => { window.__siapGeser(e, 330); window.__posisi(1); }); await R.jeda(400); await cek(R, '6p');
    await R.segmen('06', true); R.potong(16);
    await R.klik({ css: '.fixed button', t: 'Masukkan ke Tagihan' }, { k: 56, w: 'Masukkan', nama: 'Masukkan ke Tagihan', muat: async () => { await R.page.waitForURL(/invoices\/[0-9a-f-]{36}/, { timeout: 40000 }); await R.el('Belum dibayar', 30000); await R.jeda(1500); } });
    fs.writeFileSync(path.join(process.env.REEL, 'ratna2.txt'), R.page.url().match(/invoices\/([0-9a-f-]{36})/)[1]); console.log(R.page.url()); await cek(R, '6q'); await R.teks(400, 'main');
  },
  s06c: async (R) => {
    await R.segmen('06', true); R.potong(17); await buka(R, tagihan(ratna2()), 'Belum dibayar');
    await R.sorot({ t: /^Ringkasan Pembayaran$/i, naik: 'kartu' }, { k: 57, w: 'halaman', w2: -0.05, nama: 'halaman detail', tepi: 3 });
    const [k] = pasang(R, '06', 'form', { k: 58, w: 0.05 }); fs.copyFileSync(path.join(process.env.REEL, 'simpan-scan.png'), path.join(process.env.REEL, '06', 's-scan.png')); R.tambah({ jenis: 'klik', k: 58, w: 'Scan', label: 'Scan SKU', kotak: k, gambar: 's-scan.png' });
    const [q] = JSON.parse(fs.readFileSync(path.join(process.env.REEL, 'simpan-scan.json'), 'utf8')); R.tambah({ jenis: 'sorot', k: 59, w: 'Scan', w2: -0.05, label: 'kolom scan', kotak: q });
  },
  // 7. Isi tagihan (k60–k70).
  s07: async (R) => {
    const kartu = (t) => ({ t, naik: 'kartu' }), ring = kartu(/^Ringkasan Pembayaran$/i);
    await buka(R, tagihan(ratna2()), 'Belum dibayar'); await R.segmen('07'); await cek(R, '7a');
    await R.sorot([{ t: /^Dibuat/ }, { t: /^Jatuh tempo/ }], { k: 61, w: 'namanya', w2: -0.05, nama: 'tanggal dibuat dan Jatuh tempo', tepi: 5 });
    await R.sorot({ t: 'Tagihan saja' }, { k: 62, w: 'Tagihan', w2: 'saja', nama: 'Tagihan saja', tepi: 5 });
    await R.sorot({ t: /^Rincian$/i, naik: 'kartu' }, { k: 64, w: 'Rincian', w2: -0.05, nama: 'Rincian', tepi: 2 });
    await R.gulir({ t: /^Ringkasan Pembayaran$/i }, 230, { k: 65, w: 0, ms: 500 });
    await R.sorot([{ t: /^Total tagihan \(/, naik: 1 }, { t: 'Sisa tagihan', naik: 1 }], { k: 65, w: 'Ringkasan', w2: -0.05, nama: 'Ringkasan Pembayaran', tepi: 6 });
    await R.sorot({ t: 'Transfer ke bank', naik: 2 }, { k: 66, w: 'Transfer', w2: -0.05, nama: 'Transfer ke bank', tepi: 4 }); await cek(R, '7b');
    await R.gulir({ t: /^Cek HPP$/i }, 230, { k: 68, w: 0, ms: 500 });
    await R.sorot({ t: /^Cek HPP$/i, naik: 'kartu' }, { k: 68, w: 'Cek', w2: -0.05, nama: 'Cek HPP', tepi: 2 }); await cek(R, '7c');
    await R.gulir(tb(/^Atur Pengiriman/), 330, { k: 69, w: 0, ms: 500 });
    await R.sorot(tb(/^Atur Pengiriman/), { k: 69, w: 'pakai', w2: -0.05, nama: 'Atur Pengiriman', tepi: 4 });
    await R.sorot({ t: /^Catatan Tagihan$/i, naik: 'kartu' }, { k: 70, w: 'Simpan', w2: -0.05, nama: 'Catatan Tagihan', tepi: 2 }); await cek(R, '7d');
  },
  // 8. Kirim ke pelanggan (k71–k76).
  s08: async (R) => {
    const bagi = tb(/^Bagikan Tagihan ke WhatsApp/);
    await buka(R, tagihan(ratna2()), 'Belum dibayar'); await keY(R, bagi, 560); await R.segmen('08'); await cek(R, '8a');
    await R.sorot(bagi, { k: 71, w: 'kirim', w2: -0.05, nama: 'Bagikan Tagihan ke WhatsApp', tepi: 4 });
    await R.klik(bagi, { k: 72, w: 'Bagikan', nama: 'Bagikan Tagihan ke WhatsApp', muat: tiruWA(R, 'Ratna') }); await cek(R, '8b');
    await R.sorot({ css: '#wa pre' }, { k: 73, w: 'rincian', w2: -0.05, nama: 'isi pesan', tepi: 3 }); await tutupWA(R);
    await R.diam({ k: 74, w: 0.05, label: 'kembali ke tagihan' });
    await R.sorot(tb(/^Kirim PDF ke WhatsApp/), { k: 74, w: 'Kirim', w2: -0.05, nama: 'Kirim PDF ke WhatsApp', tepi: 3 });
    await R.sorot([tb(/^Printer Biasa/), tb(/^Thermal/)], { k: 75, w: 'pilih', w2: -0.05, nama: 'Printer Biasa atau Thermal', tepi: 4 });
    await R.sorot(tb('Cetak Tagihan'), { k: 76, w: 'klik', w2: -0.05, nama: 'Cetak Tagihan', tepi: 3 });
  },
  // 9. Tab Terbuka (k77–k82) dan 10. Tagih via WhatsApp (k83–k88).
  s09: async (R) => {
    const jenis = (t) => ({ css: 'main button', t });
    await buka(R, orang(RATNA), tb(/^Terbuka/)); await R.jeda(800); await R.ketuk(tb('Perlu Tindakan')); await R.jeda(900); await R.segmen('09'); await cek(R, '9c');
    await R.klik(tb(/^Terbuka/), { k: 77, w: 'Terbuka.', nama: 'Terbuka', muat: ada(R, tagR(1)) });
    await R.sorot([tagR(1), tagR(2)], { k: 78, w: 'semua', w2: -0.05, nama: 'dua tagihan Ratna', tepi: 3 });
    await R.sorot([{ t: 'Total tagihan', naik: 1 }, { t: 'Belum lunas', naik: 1 }], { k: 79, w: 'Total', w2: -0.05, nama: 'Total tagihan, Dibayar, Belum lunas', tepi: 5 });
    await R.sorot([jenis('Tagihan Barang'), jenis('Semua')], { k: 80, w: 'pilih', w2: -0.05, nama: 'jenis tagihan', tepi: 5 });
    await R.sorot(jenis('Tagihan DP'), { k: 81, w: 'DP-nya', w2: -0.05, nama: 'Tagihan DP', tepi: 5 });
  },
  s10: async (R) => {
    await buka(R, orang(RATNA), tagR(1)); await R.segmen('10');
    await R.gulir(cb(2), 460, { k: 83, w: 0.05, ms: 450 });
    await R.sorot(tagR(2), { k: 83, w: 'masih', w2: -0.05, nama: 'tagihan lama Rp 100.000', tepi: 3 });
    await R.klik(cb(1), { k: 84, w: 'Centang', nama: 'centang #30724' }); await R.klik(cb(2), { k: 84, w: -0.1, nama: 'centang #30721' }); await cek(R, '10a'); await R.teks(400, 'main');
    await R.klik(tb('Tagih via WhatsApp'), { k: 85, w: 'Tagih', nama: 'Tagih via WhatsApp', muat: ada(R, tb('Buka WhatsApp'), 1200) }); await cek(R, '10b');
    await R.sorot({ css: 'textarea', n: -1 }, { k: 86, w: 'Pesannya', w2: -0.05, nama: 'isi pesan', tepi: 3 });
    await R.klik(tb('Buka WhatsApp'), { k: 88, w: 'Buka', nama: 'Buka WhatsApp', muat: tiruWA(R, 'Ratna') }); await cek(R, '10c');
  },
  // 11. Gabung dua tagihan (k89–k96). Klik Oke (*), hanya bila JADI diisi.
  s11: async (R) => {
    const g = tb('Gabungkan 2 Tagihan');
    await buka(R, orang(RATNA), tagR(1)); await keY(R, cb(2), 460); await R.segmen('11');
    await R.sorot([tagR(1), tagR(2)], { k: 89, w: 'satu', w2: -0.05, nama: 'dua tagihan', tepi: 3 });
    await R.klik(cb(1), { k: 90, w: 'Centang', nama: 'centang #30724' }); await R.klik(cb(2), { k: 90, w: 'dua', nama: 'centang #30721' });
    await R.klik(tb(/^Gabung/), { k: 90, w: 'Gabung.', nama: 'Gabung', muat: ada(R, g, 1500) });
    await R.sorot([{ t: /^Hijab Paris — Standar/ }, { t: 'Subtotal', naik: 1 }], { k: 91, w: 'rincian', w2: -0.05, nama: 'rincian gabungan Rp 250.000', tepi: 8 });
    await R.sorot({ t: /^2 tagihan Ratna dilebur/ }, { k: 92, w: 'setelah', w2: -0.05, nama: 'tidak bisa dipisah lagi', tepi: 6 });
    if (!process.env.JADI) return;
    await R.tiruDialog('Gabungkan 2 Tagihan', 'Gabungkan 2 tagihan jadi satu tagihan baru?\nTagihan lama ditutup (Digabung) dan tidak bisa dipisah lagi.');
    await R.klik(g, { k: 93, w: 'Gabungkan', nama: 'Gabungkan 2 Tagihan', muat: { t: 'Oke' } }); await cek(R, '11c');
    await R.klik({ css: '#tiruan button', t: 'Oke' }, { k: 93, w: -0.05, nama: 'Oke', muat: async () => { await R.page.waitForURL((u) => !/gabung/.test(u.href), { timeout: 40000 }); await R.jeda(3000); } });
    console.log(R.page.url(), await R.page.evaluate(() => window.__ditanya)); await cek(R, '11d'); await R.teks(900, 'main');
  },
  s11b: async (R) => {
    await R.segmen('11', true); R.potong(10); const dig = { css: 'main a[href*="/admin/invoices/"]', t: /Digabung/ };
    await buka(R, orang(RATNA), tb(/^Riwayat/)); await R.ketuk(tb(/^Riwayat/)); await R.el(dig); await R.jeda(900); await R.diam({ k: 94, w: 0.05, label: 'Riwayat Ratna' }); await cek(R, '11e'); await R.teks(900, 'main');
    await R.sorot([{ ...dig, n: 0 }, { ...dig, n: 1 }], { k: 94, w: 'lamanya', w2: 'Digabung,', nama: 'label Digabung', tepi: 3 });
    await buka(R, tagihan(T_GAB), 'Belum dibayar'); await R.diam({ k: 94, w: 'jadi', label: 'tagihan baru' }); await cek(R, '11f');
    await R.sorot({ t: /^Jatuh tempo/ }, { k: 95, w: 'waktu', w2: -0.05, nama: 'Jatuh tempo', tepi: 5 });
  },
  // 12. Catat Pembayaran (k97–k110). Dua kali simpan (*), hanya bila JADI diisi.
  s12: async (R) => {
    const catat = tb(/^Catat Pembayaran/), l = '.fixed ';
    await buka(R, orang(RATNA), { css: 'main a', t: /#30725/ }); await R.segmen('12'); await cek(R, '12a');
    await R.klik({ css: 'main a[href*="/admin/invoices/"]', t: /#30725/ }, { k: 98, w: 'tagihannya,', nama: 'tagihan Ratna', muat: ada(R, catat, 2500) });
    await R.klik(catat, { k: 98, w: 'Catat', nama: 'Catat Pembayaran', muat: ada(R, { css: l + 'button', t: 'Potong Saldo' }) }); await cek(R, '12b');
    await R.sorot([{ css: l + 'button', t: 'Transfer' }, { css: l + 'button', t: 'Potong Saldo' }], { k: 99, w: 'metodenya.', w2: -0.05, nama: 'Transfer, Tunai, Potong Saldo', tepi: 5 });
    await R.klik({ css: l + 'button', t: 'Potong Saldo', n: 0 }, { k: 100, w: 'Potong', nama: 'Potong Saldo' }); await cek(R, '12c');
    await R.sorot({ t: /^Saldo Ratna$/, naik: 1 }, { k: 101, w: 'saldonya', w2: 'kelihatan,', nama: 'Saldo Ratna', tepi: 4 });
    await R.klik({ css: l + 'button', t: 'Tunai' }, { k: 102, w: 'Tunai', nama: 'Tunai' }); await cek(R, '12d');
    await (await R.el(NOM)).evaluate((e) => { e.focus(); e.select(); }); await R.ketik('100000', { k: 102, w: 'isi' }); await lepas(R); await R.diam({ k: 102, w: -0.05, tempat: true, label: 'nominal terisi' }); await cek(R, '12e');
    await R.sorot({ t: /^Setelah dicatat$/i, naik: 1 }, { k: 103, w: 'Setelah', w2: -0.05, nama: 'Setelah Dicatat', tepi: 4 });
    if (!process.env.JADI) return;
    await R.klik({ css: l + 'button', t: 'Catat Pembayaran Rp 100.000' }, { k: 104, w: 'Catat', nama: 'Catat Pembayaran Rp 100.000', muat: async () => { await R.page.waitForFunction(() => !/Setelah dicatat/i.test(document.body.innerText) && /Dibayar sebagian/.test(document.body.innerText), null, { timeout: 40000 }); await R.jeda(2500); } }); await cek(R, '12f'); await R.teks(900, 'main');
  },
  s12b: async (R) => {
    const catat = tb(/^Catat Pembayaran/), l = '.fixed ', cp = { css: l + 'button', t: /^Catat Pembayaran Rp/ };
    await R.segmen('12', true); R.potong(12); await buka(R, tagihan(T_GAB), 'Dibayar sebagian'); await R.diam({ k: 105, w: 0.05, tempat: true, label: 'dibayar sebagian' }); await cek(R, '12g');
    await R.sorot({ t: 'Dibayar sebagian' }, { k: 105, w: 'Dibayar', w2: 'sebagian.', nama: 'Dibayar sebagian', tepi: 5 });
    await R.klik(catat, { k: 106, w: 'Catat', nama: 'Catat Pembayaran', muat: ada(R, { css: l + 'button', t: 'Tunai' }) }); await R.ketuk({ css: l + 'button', t: 'Tunai' }); await R.jeda(500); await R.diam({ k: 107, w: 0.05, tempat: true, label: 'metode Tunai' }); await cek(R, '12h');
    await R.klik({ css: l + 'button', t: /^Lunasi/ }, { k: 107, w: 'Lunasi,', nama: 'Lunasi Rp 150.000' });
    await R.sorot(NOM, { k: 107, w: 'nominal', w2: -0.05, nama: 'Rp 150.000', tepi: 5 });
    await R.sorot({ css: l + 'button', t: /^Tambah metode lain/ }, { k: 108, w: 'Pakai', w2: -0.05, nama: 'Tambah metode lain', tepi: 4 });
    if (!process.env.JADI) return;
    await R.ketuk(cp); await R.page.waitForFunction(() => !/Setelah dicatat/i.test(document.body.innerText) && /Lunas/.test(document.body.innerText), null, { timeout: 40000 }); await R.jeda(2500); await cek(R, '12i'); await R.teks(900, 'main');
  },
  s12c: async (R) => {
    const b = tb(/^Batalkan Pembayaran/); await R.segmen('12', true); R.potong(19);
    await buka(R, tagihan(fs.readFileSync(path.join(process.env.REEL, 'ratna3.txt'), 'utf8')), b); await keY(R, b, 330); await R.diam({ k: 109, w: 0.05, label: 'pembayaran tercatat' }); await cek(R, '12j');
    await R.sorot(b, { k: 109, w: 'Klik', w2: -0.05, nama: 'Batalkan Pembayaran', tepi: 4 });
    await R.klik(b, { k: 109, w: 'Batalkan', nama: 'Batalkan Pembayaran', muat: ada(R, tb('Ya, Batalkan'), 700) });
    await R.sorot({ t: /kembali ke saldo Ratna\. Uang/ }, { k: 110, w: 'uangnya', w2: -0.05, nama: 'uang kembali ke saldo', tepi: 6 }); await R.ketuk(tb('Kembali'));
  },
  /** (*) Tagihan Ratna kedua yang sama isinya, dibayar sebagian: tombolnya bernama Batalkan Pembayaran hanya selama belum lunas. Tidak dibatalkan. */
  siap12: async (R) => {
    await formRatna(R); const c = { css: '.fixed label', t: /^\d pcs/ }; const n = await R.page.evaluate(() => [...document.querySelectorAll('.fixed label')].filter((e) => /^\d pcs/.test(e.innerText.trim())).length); for (let i = 0; i < n; i++) await R.ketuk({ ...c, n: i });
    await R.jeda(500); await R.teks(900, '.fixed.inset-0'); await cek(R, '12s'); if (!(await R.page.evaluate(() => /Perkiraan total\s*Rp\s*250\.000/.test(document.body.innerText)))) throw new Error('nominal beda');
    await R.ketuk({ css: '.fixed button', t: 'Masukkan ke Tagihan' }); await R.page.waitForURL(/invoices\/[0-9a-f-]{36}/, { timeout: 40000 }); await R.el('Belum dibayar', 30000); console.log(R.page.url()); fs.writeFileSync(path.join(process.env.REEL, 'ratna3.txt'), R.page.url().match(/invoices\/([0-9a-f-]{36})/)[1]);
    await R.ketuk(tb(/^Catat Pembayaran/)); await R.ketuk({ css: '.fixed button', t: 'Tunai' }); await isi(R, NOM, '100000'); await lepas(R); await R.ketuk({ css: '.fixed button', t: 'Catat Pembayaran Rp 100.000' }); await R.el('Pembayaran tercatat', 30000); await cek(R, '12t');
  },
  // 13. Edit lalu batalkan tagihan Maya (k111–k119). Simpan dan Oke (*), hanya bila JADI diisi.
  s13: async (R) => {
    const e = tb('Edit Tagihan'), d = tb('Tambah Diskon / Promo'), rp = { css: 'main input[type=number]', n: -1 }, nm = { css: 'main input[placeholder^="Mis: Diskon"]' }, sp = tb('Simpan Perubahan'), km = { css: 'main a[href*="/admin/invoices/"]', t: /#30723/ };
    await buka(R, orang(MAYA), km); await R.segmen('13'); await cek(R, '13a');
    await R.sorot(km, { k: 111, w: 'Maya.', w2: -0.05, nama: 'tagihan Maya', tepi: 3 });
    await R.klik(km, { k: 112, w: 'tagihannya,', nama: 'tagihan Maya', muat: ada(R, e, 2500) });
    await R.gulir(e, 250, { k: 112, w: 'lalu', ms: 450 });
    await R.klik(e, { k: 112, w: 'Edit', nama: 'Edit Tagihan', muat: ada(R, sp, 700) }); await cek(R, '13b');
    await R.sorot([{ t: 'Qty (pcs)', naik: 1 }, { t: /^Harga normal\/pcs/, naik: 1 }], { k: 113, w: 'ubah', w2: 'harga,', nama: 'jumlah dan harga', tepi: 4 });
    await R.gulir(d, 380, { k: 113, w: 'harga,', ms: 500 });
    await R.sorot(tb('Tambah Ongkir / Biaya Lain'), { k: 113, w: 'tambah', w2: -0.05, nama: 'Tambah Ongkir / Biaya Lain', tepi: 4 });
    await R.klik(d, { k: 114, w: 'Tambah', nama: 'Tambah Diskon / Promo', muat: ada(R, nm, 400) });
    await isi(R, nm, 'Diskon'); await (await R.el(rp)).evaluate((x) => { x.focus(); x.select(); }); await R.ketik('20000', { k: 114, w: 'isi' }); await lepas(R); await cek(R, '13c');
    await R.sorot({ t: 'Perkiraan total', naik: 1 }, { k: 115, w: 'Totalnya', w2: 'Rp280.000.', nama: 'Rp 280.000', tepi: 4 });
    if (!process.env.JADI) return;
    await R.klik(sp, { k: 115, w: 'Simpan', nama: 'Simpan Perubahan', muat: async () => { await R.page.waitForFunction(() => !/Simpan Perubahan|Menyimpan/.test(document.body.innerText) && /280\.000/.test(document.body.innerText), null, { timeout: 40000 }); await R.jeda(2500); } }); await cek(R, '13d'); await R.teks(900, 'main');
  },
  s13b: async (R) => {
    const b = tb('Batalkan Tagihan'); await buka(R, tagihan(T_MAYA), b); await R.segmen('13', true); R.potong(process.env.POTONG * 1); await R.diam({ k: 116, w: 0.05, tempat: true, label: 'tagihan Rp 280.000' }); await cek(R, '13e');
    await R.sorot({ t: /^Ringkasan Pembayaran$/i, naik: 'kartu' }, { k: 116, w: 'Maya', w2: -0.05, nama: 'Total Rp 280.000', tepi: 2 });
    await R.gulir(b, 330, { k: 117, w: 0, ms: 500 }); if (!process.env.JADI) return;
    await R.tiruDialog('Batalkan Tagihan', 'Batalkan Tagihan Barang #30723 milik Maya?');
    await R.klik(b, { k: 117, w: 'Batalkan', nama: 'Batalkan Tagihan', muat: { t: 'Oke' } }); await cek(R, '13f');
    await R.klik({ css: '#tiruan button', t: 'Oke' }, { k: 117, w: -0.05, nama: 'Oke', muat: async () => { await R.page.waitForFunction(() => /Dibatalkan/.test(document.body.innerText), null, { timeout: 40000 }); await R.jeda(2500); } }); console.log(await R.page.evaluate(() => window.__ditanya)); await cek(R, '13g');
    await R.buka(`/admin/orders/keranjang/${MAYA}`); await R.el({ css: 'main *', t: 'Gamis Zahra' }, 20000); await R.jeda(1500); await R.diam({ k: 118, w: 'Barangnya', label: 'Keep Maya' }); await cek(R, '13h');
    await R.sorot(kt('Gamis Zahra'), { k: 118, w: 'masih', w2: -0.05, nama: 'Gamis Zahra di Keep', tepi: 2 });
  },
  s13c: async (R) => {
    const p = { t: /^Sudah ada pembayaran masuk/ }; await R.segmen('13', true); R.potong(20);
    await buka(R, tagihan(fs.readFileSync(path.join(process.env.REEL, 'ratna3.txt'), 'utf8')), p); await keY(R, p, 640); await R.diam({ k: 119, w: 0.05, label: 'tagihan yang sudah ada pembayarannya' }); await cek(R, '13i');
    await R.sorot([tb('Batalkan Tagihan'), p], { k: 119, w: 'pembayaran', w2: 'masuk,', nama: 'Batalkan Tagihan terkunci', tepi: 4 });
    await R.sorot(tb(/^Batalkan Pembayaran/), { k: 119, w: 'batalkan', w2: -0.05, nama: 'Batalkan Pembayaran', tepi: 4 });
  },
  // 14. Tempo bayar (k120–k125). Pengaturan Website hanya dilihat, tidak disimpan.
  s14: async (R) => {
    const t3 = tagihan(fs.readFileSync(path.join(process.env.REEL, 'ratna3.txt'), 'utf8')), jud = { t: 'Tempo Bayar Tagihan' }, bagian = { t: 'Tempo Bayar Tagihan', naik: 'kartu' };
    const setelan = async () => { await R.buka('/admin/settings/website'); await R.el(jud, 25000); await R.jeda(1000); await keY(R, jud, 230); };
    await buka(R, t3, 'Dibayar sebagian'); await R.segmen('14');
    await R.sorot([{ t: /^Dibuat/ }, { t: /^Jatuh tempo/ }], { k: 120, w: 'batas', w2: -0.05, nama: 'Jatuh tempo', tepi: 5 });
    await setelan(); await R.diam({ k: 121, w: 0, label: 'Tempo Bayar Tagihan' }); await cek(R, '14c');
    await R.sorot({ t: 'Batalkan otomatis', naik: 1 }, { k: 121, w: 'tagihannya', w2: -0.05, nama: 'Batalkan otomatis', tepi: 4 });
    await R.sorot({ t: /^Keep ready stock di tagihan yang batal/ }, { k: 122, w: 'Barang', w2: -0.05, nama: 'barang ready stock dan PO', tepi: 6 });
    await buka(R, t3, 'Dibayar sebagian'); const kn = { t: /^⏳? ?Tagihan ini sudah dibayar sebagian/ }; await keY(R, kn, 380); await R.diam({ k: 124, w: 0, label: 'tagihan dibayar sebagian' }); await cek(R, '14d');
    await R.sorot(kn, { k: 124, w: 'dibayar', w2: -0.05, nama: 'tidak dibatalkan otomatis', tepi: 4 });
    await setelan(); await R.diam({ k: 125, w: 0, label: 'Pengaturan Website' });
    await R.sorot({ css: 'header h1, header *', t: 'Pengaturan Website' }, { k: 125, w: 'Pengaturan', w2: 'Website,', nama: 'Pengaturan Website', tepi: 5 });
    await R.sorot(jud, { k: 125, w: 'Tempo', w2: -0.05, nama: 'Tempo Bayar Tagihan', tepi: 5 });
  },
  // 15. Riwayat dan Aktivitas (k126–k133).
  s15: async (R) => {
    const riw = tb(/^Riwayat/), semua = { css: 'main button', t: 'Semua pembuat' }, bar = (t) => ({ css: 'main a[href*="/admin/invoices/"]', t }), akt = (t) => ({ css: 'main [data-list-anchor^="act:"]', t });
    await buka(R, orang(RATNA), riw); await R.segmen('15');
    await R.sorot(riw, { k: 126, w: 'pindah', w2: -0.05, nama: 'Riwayat', tepi: 0 });
    await R.klik(riw, { k: 127, w: 'Riwayat,', nama: 'Riwayat', muat: ada(R, bar(/#30725/)) }); await cek(R, '15b');
    await R.sorot([{ css: 'main button', t: 'Bulan Ini' }, { css: 'main button', t: 'Kustom' }], { k: 127, w: 'pilih', w2: -0.05, nama: 'pilihan bulan', tepi: 5 });
    await R.sorot({ t: 'Lunas', dalam: bar(/#30725 /) }, { k: 128, w: 'Lunas', w2: 'Lunas', nama: 'Lunas', tepi: 5 });
    await buka(R, orang(MAYA), riw); await R.ketuk(riw); await R.el(bar(/#30723/)); await R.jeda(800); await R.diam({ k: 129, w: 0, label: 'Riwayat Maya' }); await cek(R, '15c');
    await R.sorot({ t: 'Dibatalkan', dalam: bar(/#30723/) }, { k: 129, w: 'Dibatalkan', w2: 'Ditolak', nama: 'Dibatalkan', tepi: 5 });
    await R.sorot(kolom('Cari no. tagihan / produk / catatan…'), { k: 130, w: 'ketik', w2: -0.05, nama: 'kotak cari', tepi: 4 });
    await daftar(R); await R.diam({ k: 131, w: 0, label: 'daftar Tagihan' });
    await R.klik(tb('Aktivitas'), { k: 131, w: 'Aktivitas.', nama: 'Aktivitas', muat: ada(R, akt(/#30723/), 2500) }); await cek(R, '15d');
    await R.sorot(akt(/#30723/), { k: 132, w: 'tagihan', w2: -0.05, nama: 'tagihan dari Maya', tepi: 2 });
    await R.klik(semua, { k: 133, w: 'Semua', nama: 'Semua pembuat', muat: ada(R, akt(/#3072[58]/), 2000) }); await cek(R, '15e'); await R.teks(900, 'main');
  },
  /**
   * 16. Pembeli umum (k134–k140). Order tanpa akun dimatikan di toko contoh dan setelannya tidak diubah, jadi satu kartu contoh (Siti Rahma)
   * disisipkan ke jawaban server hanya di browser perekam; tampilannya dari aplikasi asli. Konfirmasi dan Tolak diblokir.
   */
  s16: async (R) => {
    const c = R.page.context(), baris = {
      id: '00000000-0000-4000-8000-00000000a09a', code: 'PU-7KQ2MD', status: 'menunggu', createdAt: new Date(Date.now() - 42 * 6e4).toISOString(), waitingSince: new Date(Date.now() - 42 * 6e4).toISOString(), buyerName: 'Siti Rahma', phone: '089900001225',
      address: { recipient_name: 'Siti Rahma', phone: '089900001225', address_line: 'Jl. Melati No. 8', district: 'Lengkong', city: 'Kota Bandung', province: 'Jawa Barat', postal_code: '40261' }, expedition: 'JNE', courierCode: 'jne', serviceName: 'REG', weightGram: 500, itemsTotal: 150000, ongkir: 18000, grandTotal: 168000,
      methodLabel: 'BCA 1234567890 a.n. Toko Contoh', paymentAccountId: null, proofPath: 'a09/bukti-siti.png', canConfirm: true, missingPermissions: [], shortages: [], poBlocked: false,
      lines: [{ productId: 'fd0bbc56-ecf4-441d-9c3c-57f899ee2958', variantId: 'a09', productName: 'Gamis Zahra', variantName: 'Standar', productType: 'ready_stock', qty: 1, unitPrice: 150000, lineTotal: 150000, holdState: 'ditahan' }] };
    const h = { 'access-control-allow-origin': '*', 'access-control-allow-headers': '*' }, js = (r, b) => r.fulfill({ status: 200, headers: h, contentType: 'application/json', body: JSON.stringify(b) });
    const pasangan = [
      [/rpc\/admin_guest_checkout_(confirm|reject)/, (r) => (r.request().method() === 'OPTIONS' ? r.continue() : r.abort())],
      [/rpc\/admin_guest_checkout_list/, async (r) => { if (r.request().method() === 'OPTIONS') return r.continue(); const st = r.request().postDataJSON().p_status; if (st === 'menunggu') return js(r, { rows: [baris], missingPermissions: [], nextCursor: null }); const d = await (await r.fetch()).json(); return js(r, { ...d, rows: d.rows.filter((x) => !/UJI|Uji/.test(x.buyerName)), nextCursor: null }); }],
      [/storage\/v1\/object\/sign\/[^/]+(\?|$)/, async (r) => { const q = r.request(); if (q.method() !== 'POST' || !(q.postData() || '').includes('a09/bukti-siti')) return r.continue(); return js(r, q.postDataJSON().paths.map((p) => ({ path: p, error: null, signedURL: `/object/sign/a09x/${p}?token=x` }))); }],
      [/object\/sign\/a09x\//, (r) => r.fulfill({ status: 200, headers: h, contentType: 'image/png', path: FOTO('bukti-siti.png') })],
    ];
    for (const [u, f] of pasangan) await c.route(u, f);
    try {
      const pu = { css: 'main button', t: /^Pembeli umum/ }, kf = { css: 'main button', t: /^Konfirmasi/ }, tl = { css: 'main button', t: /^Tolak/ }, dana = tb(/^Dana pembeli umum/);
      await daftar(R); await R.el(pu); await R.segmen('16'); await cek(R, '16a');
      await R.sorot(pu, { k: 134, w: 'ada', w2: -0.05, nama: 'Pembeli umum', tepi: 4 });
      await R.klik(pu, { k: 135, w: 'Pembeli', nama: 'Pembeli umum', muat: ada(R, { t: 'Siti Rahma' }, 2500) }); await cek(R, '16b'); await R.teks(1300, 'main');
      await R.sorot({ css: 'main button', t: /^Perlu Konfirmasi/ }, { k: 135, w: 'Perlu', w2: -0.05, nama: 'Perlu Konfirmasi', tepi: 4 });
      await R.sorot({ css: 'main img', n: 0 }, { k: 136, w: 'bukti', w2: 'transfernya,', nama: 'bukti transfer', tepi: 3 });
      await R.gulir(tl, 480, { k: 136, w: 'lalu', ms: 550 });
      await R.sorot([kf, tl], { k: 136, w: 'Konfirmasi', w2: -0.05, nama: 'Konfirmasi atau Tolak', tepi: 4 }); await cek(R, '16d');
      const dk = { css: 'main button', t: 'Dikonfirmasi' }; await R.gulir(dk, 220, { k: 137, w: 0, ms: 450 });
      await R.klik(dk, { k: 137, w: 'dikonfirmasi,', nama: 'Dikonfirmasi', muat: ada(R, { t: 'Rina Marlina' }, 2000) }); await cek(R, '16e'); await R.teks(700, 'main');
      await R.buka(DAFTAR + '?perlu=pembeli-umum'); await R.el(dana, 20000); await R.jeda(2000); await R.diam({ k: 138, w: 0.05, label: 'tab Pembeli umum' });
      await R.klik(dana, { k: 139, w: 'Dana', nama: 'Dana pembeli umum perlu dikembalikan', muat: ada(R, tb('Tandai Sudah Dikembalikan'), 2000) }); await cek(R, '16f');
      await R.sorot({ t: /^Gagal produksi$/ }, { k: 140, w: 0.05, w2: 'uangnya,', nama: 'Gagal produksi', tepi: 5 });
      await R.sorot(tb('Tandai Sudah Dikembalikan'), { k: 140, w: 'Tandai', w2: -0.05, nama: 'Tandai Sudah Dikembalikan', tepi: 4 });
    } finally { for (const [u, f] of pasangan) await c.unroute(u, f); }
  },
  // 17. Ringkasnya (k141–k145). Potret Perlu ACC dan bukti transfer dipinjam dari potongan 02 dan 05.
  s17: async (R) => {
    const pinjam = (dari, ke) => fs.copyFileSync(path.join(process.env.REEL, dari), path.join(process.env.REEL, '17', ke)), k5 = JSON.parse(fs.readFileSync(path.join(process.env.REEL, '05/reel.json'), 'utf8')).butir.find((b) => b.no === 11).kotak;
    await R.buka('/admin/products'); await R.jeda(1500); await R.segmen('17'); await daftar(R); await R.buka('/admin/products'); await R.jeda(1500);
    await R.klik(R.nav('Tagihan'), { k: 141, w: 'Tagihan.', nama: 'menu Tagihan', muat: ada(R, kp(CITRA), 1500) }); await cek(R, '17a');
    pinjam('02/001.png', 's-acc.png'); R.tambah({ jenis: 'diam', k: 142, w: 0, label: 'Perlu ACC dan bukti transfer', gambar: 's-acc.png' });
    R.tambah({ jenis: 'sorot', k: 142, w: 'Perlu', w2: 'ACC', label: 'Perlu ACC', kotak: { x: 14, y: 317.5, w: 362, h: 165.67 } }); R.tambah({ jenis: 'sorot', k: 142, w: 'bukti', w2: -0.05, label: 'bukti transfer', kotak: { x: 14, y: 491.17, w: 362, h: 165.67 } });
    await R.diam({ k: 143, w: 0, label: 'daftar Tagihan' }); await R.sorot(kp(CITRA), { k: 143, w: 'Lewat', w2: -0.05, nama: 'Lewat tempo', tepi: 2 });
    pinjam('05/010.png', 's-kf.png'); R.tambah({ jenis: 'diam', k: 144, w: 0, label: 'tombol Konfirmasi', gambar: 's-kf.png' }); R.tambah({ jenis: 'sorot', k: 144, w: 'klik', w2: -0.05, label: 'Konfirmasi', kotak: k5 });
    await R.diam({ k: 145, w: 0, label: 'daftar Tagihan' }); await R.sorot(R.nav('Saldo'), { k: 145, w: 'Saldo.', w2: 'Saldo.', nama: 'menu Saldo', tepi: 0 });
  },
};
