/**
 * Langkah rekam A27 (Pembelian Stok), dijalankan reel.cjs. k = nomor kalimat, w = kata. Klik bertanda (*) menulis ke toko contoh dan hanya
 * dijalankan sekali, berurutan: s09b beli 20 pcs, s12b edit Navy jadi 8, s13b beli 5 Black, s14b batalkan. Angka tiap tahap: naskah/A27-….md.
 * Tiruan: daftar pilihan `<select>` (digambar HP-nya sendiri), galeri foto, lembar Excel, saldo Tunai kecil (k51), penolakan pembatalan (k107).
 */
const fs = require('fs'), path = require('path');
const PRODUK = '6a6ce1f8-eb1c-4c30-a8b5-4997b0c585f4', V = { Mocca: 'b94ecca6-4983-423b-a8eb-247cd8445c3f', Navy: '92fedbc1-3f1d-4126-bbc5-3c063f91e584', Black: '781893db-3200-41de-aeda-ecfe9df3814f' };
const BCA = '6bfd5d6f-874a-4c47-a1fe-0fa35352925b', COBA = /^(2fbe5c76|79ab0692|616cdd73|e04aed61)-/, STRUK = path.join(__dirname, 'aset/A27/struk-1207.jpg'), T = { tempat: true }, Y = 330;
const beli = () => JSON.parse(fs.readFileSync(`${process.env.REEL}/../beli.json`, 'utf8')), catat = (o) => fs.writeFileSync(`${process.env.REEL}/../beli.json`, JSON.stringify({ ...(fs.existsSync(`${process.env.REEL}/../beli.json`) ? beli() : {}), ...o }));
const tombol = (t, n = -1) => ({ css: 'button,a', t: t instanceof RegExp ? t : new RegExp(`^${t}$`), n }), menu = (t) => ({ css: 'main a', t: new RegExp(`^${t} `) });
const lepas = (R) => R.page.evaluate(() => document.activeElement?.blur());
const keY = async (R, d, y) => { await (await R.el(d)).evaluate((e, y) => { const b = e.getBoundingClientRect(); scrollTo(0, scrollY + b.top + b.height / 2 - y); }, y); await R.tenang(); };

/** Penyaring jawaban server: pembelian percobaan sebelum episode tidak ikut terbaca. `o.tunai` = saldo Tunai tiruan, `o.tolak` = pembatalan ditolak. */
const siap = async (R, o = {}) => {
  const c = R.page.context(); await c.unrouteAll({ behavior: 'ignoreErrors' });
  const saring = (f) => async (r) => { if (r.request().method() === 'OPTIONS') return r.fallback(); const a = await r.fetch(); let b = await a.json().catch(() => null); if (Array.isArray(b)) b = f(b); await r.fulfill({ response: a, json: b }); };
  await c.route(/\/rest\/v1\/stock_purchases\?/, saring((b) => b.filter((x) => !COBA.test(x.id))));
  await c.route(/\/rpc\/report_purchase_lines/, saring((b) => b.filter((x) => /^KHMRQ/.test(x.sku))));
  await c.route(/\/rest\/v1\/bank_balances\?/, saring((b) => b.filter((x) => !x.payment_account_id || x.payment_account_id === BCA).map((x) => (x.payment_account_id || !o.tunai ? x : { ...x, balance: o.tunai })))); // rekening uji lain tidak ikut tampil
  await c.route(/\/rest\/v1\/product_brands\?/, saring((b) => b.filter((x) => !x.name || /^(Hawa|Kumala|Naura Daily|Silvi|Sita)$/.test(x.name))));
  await c.route(/\/rest\/v1\/bank_balance_transactions\?/, saring((b) => b.filter((x) => /purchase|pembelian/i.test(JSON.stringify([x.type, x.note, x.reference_type, x.source])) && new Date(x.created_at) > new Date('2026-12-25T10:40:00Z'))));
  await c.route(/\/rest\/v1\/(print_templates|barcode_templates)\?/, saring((b) => b.filter((x) => !/uji/i.test(x.name || ''))));
  if (o.tolak) await c.route(/\/rpc\/admin_void_stock_purchase/, (r) => (r.request().method() === 'OPTIONS' ? r.fallback() : r.fulfill({ status: 400, contentType: 'application/json', headers: { 'access-control-allow-origin': '*' }, body: JSON.stringify({ code: 'P0001', message: o.tolak }) })));
};
/** Pagar: selama merekam bagian yang tidak bertanda (*), semua tulisan pembelian diblokir. */
const pagar = async (R) => { await R.page.context().route(/\/rpc\/admin_(create|update|void|import)_stock_purchase/, (r) => (r.request().method() === 'OPTIONS' ? r.fallback() : (console.log('DIBLOKIR', r.request().url()), r.abort()))); };

// Halaman Stok
const cari = { css: 'input[placeholder^="Cari produk, varian"]' }, kartu = { css: 'article[data-list-anchor]', t: /^Khimar Medina/ };
const baris = (v) => ({ css: '.divide-y > div', t: new RegExp(`^${v}`), dalam: kartu }), di = (v, d) => ({ ...d, dalam: baris(v) });
const bebas = (v) => di(v, { t: /^\d+ ?pcs bebas$/ }), tbl = (v, t) => di(v, { css: 'button,a', t }), keranjang = (v) => di(v, { css: 'a[aria-label="Beli stok"]' });
const stok = async (R, y = 200) => {
  if (!/\/admin\/stok$/.test(R.page.url())) await R.buka('/admin/stok');
  await R.el(cari); await R.jeda(700); await (await R.el(cari)).fill('Khimar Medina'); await R.el(baris('Black'), 20000); await R.jeda(900); await lepas(R); await keY(R, { t: 'Khimar Medina', dalam: kartu }, y);
};
const angka = async (R, v, n) => { const t = await (await R.el(bebas(v))).innerText(); if (parseInt(t) !== n) throw new Error(`${v}: ${t}, seharusnya ${n}`); };

// Form pembelian
const FORM = '/admin/pembelian/new', kotak = (t) => ({ t, naik: 'kartu' }), SUPPLIER = { css: 'main select, section select', n: 0 }, DANA = { css: 'section select', n: 1 };
const CARI = { css: 'input[placeholder^="Cari nama produk"]' }, ONGKIR = { css: '#purchase-shipping' }, HPP = { css: 'label', t: /^Perbarui HPP/ }, SIMPAN = tombol('Simpan Pembelian');
const item = (v) => ({ css: 'div.rounded-lg.bg-shell.p-3', t: new RegExp(`^Khimar Medina — ${v}`) }), qty = (v) => ({ css: 'input[type=number]', dalam: item(v) }), harga = (v) => ({ css: 'input[inputmode=numeric]', dalam: item(v) }), sub = (v) => ({ t: /^Subtotal: /, dalam: item(v) });
const hasil = (v) => ({ css: 'button', t: new RegExp(`^Khimar Medina — ${v}`) }), TOTAL = { css: 'div.fixed div', t: /^Total Belanja/i, n: 1 };
const D = (n) => ({ css: `select[aria-label="Sumber dana ${n}"]` }), NOM = (n) => ({ css: `input[aria-label="Nominal sumber dana ${n}"]` }), KOMBI = tombol('Bayar dari beberapa sumber dana');
const isi = async (R, d, v) => { const h = await R.el(d); await h.evaluate((e) => { e.focus({ preventScroll: true }); e.select?.(); }); await R.page.keyboard.type(v); await R.jeda(120); };
const pilihNyata = async (R, d, v) => { await (await R.el(d)).selectOption({ label: v }); await R.jeda(250); };
const tambahItem = async (R, v, q, h) => { await isi(R, CARI, 'Khimar Medina'); await R.ketuk(hasil(v)); await isi(R, qty(v), q); await isi(R, harga(v), h); };
/** Form terisi sampai tahap `n`: 1 supplier, 2 Mocca + Navy, 3 ongkir, 4 sumber dana kombinasi, 5 catatan. */
const form = async (R, n = 0) => {
  await R.buka(FORM); await R.el(SUPPLIER); await R.page.waitForFunction(() => document.querySelectorAll('section select')[0]?.options.length > 5 && document.querySelectorAll('section select')[1]?.options.length > 2, null, { timeout: 15000 });
  if (n >= 1) await pilihNyata(R, SUPPLIER, 'Naura Daily');
  if (n >= 2) { await tambahItem(R, 'Mocca', '10', '52000'); await tambahItem(R, 'Navy', '10', '52000'); }
  if (n >= 3) await isi(R, ONGKIR, '60000');
  if (n >= 4) { await R.ketuk(KOMBI); await pilihNyata(R, D(1), 'Tunai / Kas Toko'); await isi(R, NOM(1), '500000'); await pilihNyata(R, D(2), 'BCA'); await R.ketuk(tombol('Isi sisa')); }
  if (n >= 5) { await isi(R, { css: 'section textarea' }, 'Tagihan no. 1207'); await R.page.locator('input[type=file]').setInputFiles(STRUK); }
  await lepas(R); await R.page.evaluate(() => scrollTo(0, 0)); await R.jeda(300);
};

/** Daftar pilihan `<select>` digambar oleh HP-nya (tidak ikut terpotret): tiruan dengan isi yang sama. Merek lain di toko contoh tidak ditampilkan. */
const BOLEH = /^(— Tanpa Supplier —|Hawa|Kumala|Naura Daily|Silvi|Sita|— Pilih dulu —|Tunai \/ Kas Toko.*|BCA.*)$/, opsi = (t) => ({ css: '#pilihan li', t: new RegExp(`^${t}`) });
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
const pilihSemua = async (h) => { await h.evaluate((e) => { e.focus({ preventScroll: true }); e.select(); }); };
/** Klik kolom (isinya terblok) lalu ketik. */
const ketikDi = async (R, d, v, { k, w, w2, nama, per = 0.08 }) => { await R.klik(d, { k, w, nama, aksi: pilihSemua }); await R.ketik(v, { k, w: w2, per }); };

// Saldo Bank, detail, daftar
const rek = (t) => ({ css: 'main button', t: new RegExp(`^${t}`) });
const saldo = async (R) => { await R.buka('/admin/saldo-bank'); await R.el(rek('Tunai / Kas Toko')); await R.jeda(600); await keY(R, rek('Tunai / Kas Toko'), 300); };
const detail = async (R, id = beli().satu) => { await R.buka(`/admin/pembelian/${id}`); await R.el({ t: 'Isi Pembelian' }, 20000); await R.jeda(500); };
const rinci = (t, n = 0) => ({ css: 'dl > div', t: t instanceof RegExp ? t : new RegExp(`^${t}`), n });
const akun = async (R, d, y) => { await R.el({ css: 'main a', t: /^Stok Kelola stok/ }, 20000); if (d) await keY(R, d, y); };
const nota = (t) => ({ css: 'a[data-list-anchor]', t }), chip = (t) => ({ css: 'button', t: new RegExp(`^${t}$`) }), ringkas = (t) => ({ css: 'div.rounded-xl', t: new RegExp(`^${t}`, 'i') });
/** Klik yang membuka tab baru (cetak, bukti): tab barunya yang dipotret, lalu kembali ke tab admin. */
const tabBaru = async (R, d, o, sesudah) => {
  const admin = R.page; await admin.context().addInitScript(() => { window.print = () => {}; });
  let p; await R.klik(d, { ...o, muat: async () => { p = await janji; await p.waitForLoadState('load').catch(() => {}); await p.setViewportSize({ width: 390, height: 844 }).catch(() => {}); await R.pindah(p); if (o.rapikan) await o.rapikan(p); await R.jeda(700); }, aksi: async (h) => { janji = admin.context().waitForEvent('page', { timeout: 20000 }); await h.tap(); }, rapikan: undefined });
  if (sesudah) await sesudah(p); return async () => { await p.close(); await R.pindah(admin); };
};
let janji;

const s = {
  // 1. Kenapa belanja harus dicatat.
  s01: async (R) => {
    await siap(R); await stok(R); for (const [v, n] of [['Mocca', 2], ['Navy', 1], ['Black', 6]]) await angka(R, v, n); await R.segmen('01');
    await R.sorot(kartu, { k: 1, w: 'Barang', w2: -0.05, nama: 'barang baru datang', tepi: -2 });
    await R.sorot(tbl('Mocca', 'Tambah'), { k: 2, w: 'cuma', w2: 'ditambah,', nama: 'Tambah stok', tepi: 3 });
    await saldo(R); await R.diam({ k: 3, w: 'saldo', label: 'Saldo Bank / Kas' });
    await R.sorot([rek('Tunai / Kas Toko'), rek('BCA')], { k: 3, w: 'beda', w2: -0.05, nama: 'saldo di catatan', tepi: 2 });
    await R.buka('/admin/pembelian'); await R.diam({ k: 4, w: 0.05, label: 'Pembelian Stok' });
    await R.sorot({ css: 'main h1, h1', t: 'Pembelian Stok' }, { k: 4, w: 'Pembelian', w2: -0.05, nama: 'Pembelian Stok', tepi: 4 });
    await R.sorot({ t: /^Beli barang untuk ready stock/ }, { k: 5, w: 'Stok', w2: -0.05, nama: 'stok bertambah, uang keluar tercatat', tepi: 4 });
    await stok(R); await R.diam({ k: 6, w: 0.05, label: 'Khimar Medina' });
    await R.sorot({ t: 'Khimar Medina', dalam: kartu }, { k: 6, w: 'Khimar', w2: 'Medina.', nama: 'Khimar Medina', tepi: 4 });
    await R.sorot(baris('Mocca'), { k: 6, w: 'Mocca', w2: '2,', nama: 'Mocca 2', tepi: -2 });
    await R.sorot(baris('Navy'), { k: 6, w: 'Navy', w2: '1,', nama: 'Navy 1', tepi: -2 });
    await R.sorot(baris('Black'), { k: 6, w: 'Black', w2: -0.05, nama: 'Black 6', tepi: -2 });
    await R.sorot([baris('Mocca'), baris('Navy')], { k: 7, w: '10', w2: -0.05, nama: 'belanja 10 Mocca dan 10 Navy', tepi: -2 });
  },
  // 2. Barang mana yang dicatat di sini.
  s02: async (R) => {
    await siap(R); await R.buka('/admin/pembelian'); await R.segmen('02');
    await R.sorot({ t: /^Beli barang untuk ready stock/ }, { k: 8, w: 'khusus', w2: -0.05, nama: 'khusus ready stock', tepi: 4 });
    await R.buka('/admin/biaya-produksi'); await R.diam({ k: 10, w: 'supplier', label: 'Biaya Produksi' });
    await R.sorot(menu('Laporan Biaya Produksi'), { k: 10, w: 'Biaya', w2: -0.05, nama: 'Biaya Produksi', tepi: 0 });
    const kolom = (p) => ({ css: `input[placeholder="${p}"]` });
    await R.buka('/admin/products/new'); await R.ketuk({ t: 'Ready Stok', naik: 'tombol' }); await isi(R, kolom('Contoh: Helga Bag'), 'Khimar Aira'); await lepas(R); await R.page.evaluate(() => scrollTo(0, 0)); await R.diam({ k: 11, w: 'Buat', label: 'Tambah Produk' });
    await R.klik({ css: '[role=tab]', t: 'Stok' }, { k: 11, w: 'produknya,', nama: 'tab Stok' });
    await ketikDi(R, kolom('Contoh: 50'), '0', { k: 11, w: 'isi', w2: '0.', nama: 'Stok' });
    await R.page.evaluate(() => { for (const k of Object.keys(localStorage)) if (/draft|draf/i.test(k)) localStorage.removeItem(k); });
    await R.buka('/admin/pembelian'); await R.diam({ k: 12, w: 'baru', label: 'Pembelian Stok' });
    await R.sorot(tombol('Beli Stok'), { k: 12, w: 'catat', w2: -0.05, nama: 'baru catat belanjanya', tepi: 3 });
    await form(R); await R.diam({ k: 13, w: 0.05, label: 'form pembelian' });
    await R.sorot([{ t: 'Tanggal Pembelian' }, { css: 'input[type=date]' }], { k: 13, w: 'datang', w2: 'datang', nama: 'tanggal barang datang', tepi: 4 });
    await R.sorot([{ t: /^Sumber Dana/ }, DANA], { k: 13, w: 'dibayar.', w2: -0.05, nama: 'sudah dibayar', tepi: 4 });
  },
  // 3. Buka Pembelian Stok.
  s03: async (R) => {
    await siap(R); await stok(R); await R.segmen('03');
    await R.klik(R.nav('Akun'), { k: 14, w: 'Akun', nama: 'Akun', muat: () => akun(R) });
    await R.gulir(menu('Pembelian Stok'), Y, { k: 14, w: 'bawah,', ms: 700 });
    await R.klik(menu('Pembelian Stok'), { k: 14, w: 'Pembelian', nama: 'Pembelian Stok', muat: { t: 'Belanja Stok' } });
    await R.sorot(ringkas('Total Belanja'), { k: 15, w: 'Total', w2: 'Belanja,', nama: 'Total Belanja', tepi: 2 });
    await R.sorot(ringkas('Total Pcs'), { k: 15, w: 'Total#2', w2: 'Pcs,', nama: 'Total Pcs', tepi: 2 });
    await R.sorot(ringkas('Tagihan'), { k: 15, w: 'jumlah', w2: -0.05, nama: 'jumlah Tagihan', tepi: 2 });
    await R.sorot([chip('Bulan Ini'), chip('Bulan Lalu')], { k: 16, w: 'Bulan', w2: 'Lalu,', nama: 'Bulan Ini, Bulan Lalu', tepi: 2 });
    await R.gulir(chip('Kustom'), -1, { k: 16, w: 'atau', ms: 300 });
    await R.sorot(chip('Kustom'), { k: 16, w: 'Kustom.', w2: -0.05, nama: 'Kustom', tepi: 2 });
    await R.klik(tombol('Beli Stok'), { k: 17, w: 'Beli', nama: 'Beli Stok', muat: async () => { await R.el(SUPPLIER); await R.el({ css: 'select option', n: 0 }, 1000).catch(() => {}); await R.jeda(1200); } });
  },
  // 4. Tanggal dan supplier.
  s04: async (R) => {
    await siap(R); await form(R); await R.segmen('04');
    await R.sorot([{ t: 'Tanggal Pembelian' }, { css: 'input[type=date]' }], { k: 18, w: 'Tanggal', w2: -0.05, nama: 'Tanggal Pembelian', tepi: 4 });
    await R.sorot({ css: 'input[type=date]' }, { k: 19, w: 'ganti', w2: -0.05, nama: 'ganti tanggal', tepi: 2 });
    await bukaPilihan(R, SUPPLIER, { k: 20, w: 'Supplier,', nama: 'Supplier' });
    await pilih(R, 'Naura Daily', { k: 20, w: 'Daily.', nama: 'Naura Daily' });
    await R.sorot({ t: /^Pilihan supplier diambil/ }, { k: 21, w: 'diambil', w2: -0.05, nama: 'Daftar Merek', tepi: 4 });
    await R.buka('/admin/brands'); await R.jeda(600); await R.diam({ k: 22, w: 'tambahkan', label: 'Daftar Merek' });
    await R.sorot({ css: 'input[placeholder="Cari atau tambah merek baru"]' }, { k: 22, w: 'mereknya', w2: -0.05, nama: 'tambah merek baru', tepi: 2 });
    await form(R, 1); await R.diam({ k: 23, w: 0.05, label: 'form pembelian' });
    await R.sorot(SUPPLIER, { k: 23, w: 'pasar', w2: 'grosir?', nama: 'Supplier', tepi: 2 });
    await (await R.el(SUPPLIER)).evaluate(new Function('s', 'pola', `(${gambarPilihan})(s, pola)`), BOLEH.source); await R.diam({ k: 23, w: 'pilih', label: 'pilihan supplier', ...T });
    await R.sorot(opsi('— Tanpa Supplier'), { k: 23, w: 'Tanpa', w2: -0.05, nama: 'Tanpa Supplier', tepi: 0 });
    await R.page.evaluate(() => document.getElementById('pilihan').remove()); await R.diam({ k: 24, w: 0.0, label: 'form', ...T });
    await R.sorot([{ t: /^Sumber Dana/ }, DANA], { k: 24, w: 'Sumber', w2: -0.05, nama: 'Sumber Dana', tepi: 4 });
  },
  // 5. Produk yang dibeli.
  s05: async (R) => {
    await siap(R); await form(R, 1); await R.segmen('05');
    await R.gulir({ t: 'Produk yang Dibeli' }, 200, { k: 25, w: 'Turun', ms: 600 });
    await R.sorot({ t: 'Produk yang Dibeli' }, { k: 25, w: 'Produk', w2: 'Dibeli,', nama: 'Produk yang Dibeli', tepi: 4 });
    await R.klik(CARI, { k: 25, w: 'ketik', nama: 'kolom pencarian' }); await R.ketik('Khimar Medina', { k: 25, w: 'Khimar', per: 0.06 });
    await R.el(hasil('Black')); await R.jeda(700); await R.diam({ k: 25, w: 3.55, ...T, label: 'hasil pencarian' });
    const ket = (v) => ({ css: 'span', t: /^KHMRQ/, dalam: hasil(v) });
    await R.sorot(ket('Mocca'), { k: 26, w: 'SKU', w2: -0.05, nama: 'SKU dan merek', tepi: 4 });
    await R.sorot([hasil('Mocca'), hasil('Black')], { k: 27, w: 'muncul', w2: 'stock,', nama: 'barang ready stock', tepi: -1 });
    await R.sorot([ket('Mocca'), ket('Black')], { k: 27, w: 'sisa', w2: -0.05, nama: 'sisa stok', tepi: 4 });
    await R.klik(hasil('Mocca'), { k: 28, w: 'Mocca.', nama: 'Mocca', muat: item('Mocca') });
    await R.sorot(item('Mocca'), { k: 28, w: 'langsung', w2: -0.05, nama: 'masuk daftar', tepi: 0 });
    await ketikDi(R, qty('Mocca'), '10', { k: 29, w: 'jumlahnya', w2: '10.', nama: 'jumlah', per: 0.1 }); await lepas(R);
    await R.sorot(harga('Mocca'), { k: 30, w: 'Harga', w2: -0.05, nama: 'harga beli Rp50.000', tepi: 3 });
    await ketikDi(R, harga('Mocca'), '52000', { k: 31, w: 'ganti', w2: 'Rp52.000.', nama: 'harga beli' }); await lepas(R);
    await R.sorot(harga('Mocca'), { k: 32, w: 'per', w2: -0.05, nama: 'harga per pcs', tepi: 3 });
    await R.klik(CARI, { k: 33, w: 'Cari', nama: 'kolom pencarian' }); await R.ketik('Khimar Medina', { k: 33, w: 'Khimar', per: 0.05 });
    await R.el(hasil('Black')); await R.jeda(700); await R.diam({ k: 33, w: 'lagi,', ...T, label: 'hasil pencarian' });
    await R.klik(hasil('Navy'), { k: 33, w: 'Navy.', nama: 'Navy', muat: item('Navy') });
    await R.gulir(item('Navy'), 400, { k: 34, w: 0.0, ms: 400 }).catch(() => {});
    await ketikDi(R, qty('Navy'), '10', { k: 34, w: 'Isi', w2: '10', nama: 'jumlah Navy', per: 0.1 });
    await ketikDi(R, harga('Navy'), '52000', { k: 34, w: 'harga', w2: 'Rp52.000.', nama: 'harga beli Navy' }); await lepas(R);
    await R.sorot(sub('Mocca'), { k: 35, w: 'Subtotal', w2: 'warna', nama: 'Subtotal Mocca', tepi: 4 });
    await R.sorot(sub('Navy'), { k: 35, w: 'Rp520.000.', w2: -0.05, nama: 'Subtotal Navy', tepi: 4 });
    await R.sorot({ css: 'button[aria-label="Hapus"]', dalam: item('Navy') }, { k: 36, w: 'gambar', w2: -0.05, nama: 'tempat sampah', tepi: 6 });
  },
  // 6. Ongkir.
  s06: async (R) => {
    await siap(R); await form(R, 2); await keY(R, item('Navy'), 400); await R.segmen('06');
    await R.gulir(ONGKIR, 380, { k: 37, w: 'dari', ms: 600 });
    await R.klik(ONGKIR, { k: 37, w: 'Ongkir#2', nama: 'Ongkir Pembelian' }); await R.ketik('60000', { k: 38, w: 'Rp60.000.', per: 0.09 }); await lepas(R);
    await R.sorot(TOTAL, { k: 39, w: 'Total', w2: -0.05, nama: 'Total Belanja Rp1.100.000', tepi: 5 });
    await R.sorot({ t: /^Ongkir dari supplier ke toko/ }, { k: 40, w: 'masuk', w2: -0.05, nama: 'Ongkir Barang Masuk', tepi: 4 });
    await R.buka('/admin/biaya'); await R.diam({ k: 41, w: 'di', label: 'Biaya Operasional' });
    await R.sorot(tombol(/Catat Biaya$/), { k: 41, w: 'Biaya', w2: -0.05, nama: 'jangan dicatat lagi di sini', tepi: 3 });
  },
  // 7. Perbarui HPP.
  s07: async (R) => {
    await siap(R); await form(R, 3); await keY(R, ONGKIR, 380); await R.segmen('07');
    await R.gulir(HPP, 380, { k: 42, w: 'lagi', ms: 700 });
    await R.sorot(HPP, { k: 42, w: 'centang', w2: -0.05, nama: 'Perbarui HPP', tepi: 5 });
    await R.gulir(item('Mocca'), 380, { k: 44, w: 'dicentang,', ms: 600 });
    await R.sorot([harga('Mocca'), harga('Navy')], { k: 44, w: 'Mocca', w2: -0.05, nama: 'modal jadi Rp52.000', tepi: 3 });
    await stok(R); await R.diam({ k: 45, w: 0.05, label: 'halaman Stok' });
    await R.sorot([baris('Mocca'), baris('Navy')], { k: 45, w: 'lama', w2: -0.05, nama: 'stok lama', tepi: -2 });
    await form(R, 3); await keY(R, HPP, 380); await R.diam({ k: 46, w: 0.05, label: 'form pembelian' });
    await R.sorot(HPP, { k: 46, w: 'Biarkan', w2: -0.05, nama: 'tetap dicentang', tepi: 5 });
    await R.klik({ css: 'input[type=checkbox]', dalam: HPP }, { k: 47, w: 'centangnya.', nama: 'hilangkan centang' });
    await R.klik({ css: 'input[type=checkbox]', dalam: HPP }, { k: 48, w: 'biarkan', nama: 'centang lagi' });
    await R.sorot(HPP, { k: 48, w: 'tercentang.', w2: -0.05, nama: 'tercentang', tepi: 5 });
  },
  // 8. Sumber dana.
  s08: async (R) => {
    await siap(R, { tunai: 300000 }); await form(R, 3); await R.segmen('08');
    await R.sorot([{ t: /^Sumber Dana/ }, DANA], { k: 49, w: 'Sumber', w2: -0.05, nama: 'Sumber Dana', tepi: 4 });
    await bukaPilihan(R, DANA, { k: 50, w: 'satu', nama: 'Sumber Dana' });
    await R.sorot(opsi('Tunai'), { k: 50, w: 'Tunai', w2: 'Toko,', nama: 'Tunai / Kas Toko', tepi: 0 });
    await R.sorot(opsi('BCA'), { k: 50, w: 'atau', w2: -0.05, nama: 'rekening', tepi: 0 });
    await pilih(R, 'Tunai', { k: 51, w: 'saldonya', nama: 'Tunai / Kas Toko' }); await R.el({ t: /^Saldo tercatat/ });
    await R.sorot({ t: /^Saldo tercatat/ }, { k: 51, w: 'muncul', w2: -0.05, nama: 'saldo jadi minus', tepi: 4 });
    await siap(R); await form(R, 3); await R.diam({ k: 52, w: 0.05, label: 'form pembelian', ...T });
    await R.sorot(TOTAL, { k: 52, w: 'dibayar', w2: -0.05, nama: 'dibayar dua kali', tepi: 5 });
    await R.klik(KOMBI, { k: 53, w: 'Bayar', nama: 'Bayar dari beberapa sumber dana', muat: D(2) });
    await R.gulir(D(1), 330, { k: 53, w: 'dana.', ms: 450 });
    await bukaPilihan(R, D(1), { k: 54, w: 'pertama,', nama: 'sumber dana 1' }); await pilih(R, 'Tunai', { k: 54, w: 'Tunai', nama: 'Tunai / Kas Toko' });
    await ketikDi(R, NOM(1), '500000', { k: 54, w: 'isi', w2: 'Rp500.000.', nama: 'Nominal' }); await lepas(R);
    await R.sorot({ t: /^Kurang Rp/ }, { k: 55, w: 'masih', w2: -0.05, nama: 'kurang Rp600.000', tepi: 5 });
    await bukaPilihan(R, D(2), { k: 56, w: 'kedua,', nama: 'sumber dana 2' }); await pilih(R, 'BCA', { k: 56, w: 'BCA,', nama: 'BCA' });
    await R.klik(tombol('Isi sisa'), { k: 56, w: 'Isi', nama: 'Isi sisa' });
    await R.sorot(NOM(2), { k: 57, w: 'Nominalnya', w2: 'Rp600.000,', nama: 'terisi Rp600.000', tepi: 3 });
    await R.sorot({ t: 'Pas' }, { k: 57, w: 'berubah', w2: -0.05, nama: 'Pas', tepi: 7 });
    await R.sorot(SIMPAN, { k: 58, w: 'pembeliannya', w2: -0.05, nama: 'Simpan Pembelian', tepi: 2 });
    await R.sorot(tombol('Tambah sumber dana'), { k: 59, w: 'Tambah', w2: -0.05, nama: 'Tambah sumber dana', tepi: 2 });
  },
  // 9. Catatan dan bukti; s09b (*) menyimpan.
  s09: async (R) => {
    await siap(R); await pagar(R); await form(R, 4); await keY(R, D(2), 330); await R.segmen('09'); const NOTE = { css: 'section textarea' }, FILE = tombol('Pilih File');
    await R.gulir(NOTE, 330, { k: 60, w: 0.0, ms: 600 });
    await R.klik(NOTE, { k: 60, w: 'Catatan,', nama: 'Catatan' }); await R.ketik('Tagihan no. 1207', { k: 60, w: 'tulis', per: 0.09 }); await lepas(R);
    await R.sorot(NOTE, { k: 61, w: 'gampang', w2: -0.05, nama: 'Catatan', tepi: 3 });
    await R.sorot({ t: /^Bukti Belanja/ }, { k: 62, w: 'Bukti', w2: 'Belanja,', nama: 'Bukti Belanja', tepi: 4 });
    const b64 = fs.readFileSync(STRUK).toString('base64');
    await R.klik(FILE, { k: 62, w: 'Pilih', nama: 'Pilih File', aksi: async () => R.page.evaluate((b) => { const d = document.createElement('div'); d.id = 'galeri'; d.style.cssText = 'position:fixed;inset:0;z-index:2147483647;background:#fff;font-family:Inter,sans-serif;color:#222126';
      d.innerHTML = `<div style="height:92px;display:flex;align-items:flex-end;padding:0 18px 14px;border-bottom:1px solid #e5e5e8;font-size:18px;font-weight:700">Pilih file</div><div style="display:grid;grid-template-columns:repeat(3,1fr);gap:4px;padding:120px 4px 4px"><img id="struk" src="data:image/jpeg;base64,${b}" style="width:100%;aspect-ratio:1;object-fit:cover;object-position:50% 30%">${'<span style="aspect-ratio:1;background:#eceaf0"></span>'.repeat(8)}</div>`; document.body.appendChild(d); }, b64), muat: { css: '#struk' } });
    await R.klik({ css: '#struk' }, { k: 63, w: 'struk', nama: 'foto struk', gerak: 'lebur', aksi: async () => { await R.page.evaluate(() => document.getElementById('galeri').remove()); await R.page.locator('input[type=file]').setInputFiles(STRUK); }, muat: { t: 'struk-1207.jpg' } });
    await R.sorot({ t: 'struk-1207.jpg', naik: 1 }, { k: 63, w: 'bukti', w2: -0.05, nama: 'berkas terpilih', tepi: 4 });
    await R.gulir(item('Mocca'), 330, { k: 64, w: 0.1, ms: 600 });
    await R.sorot([item('Mocca'), item('Navy')], { k: 64, w: 'jumlah', w2: 'harganya,', nama: 'jumlah dan harga', tepi: 0 });
  },
  s09b: async (R) => { // (*)
    await siap(R); if (fs.existsSync(`${process.env.REEL}/../beli.json`) && beli().satu) throw new Error('sudah pernah disimpan'); await R.segmen('09', true); R.potong(12);
    await R.klik(SIMPAN, { k: 64, w: 'Simpan', nama: 'Simpan Pembelian', muat: async () => { await R.page.waitForURL(/pembelian\/[0-9a-f-]{36}$/, { timeout: 30000 }); await R.el({ t: 'Isi Pembelian' }, 20000); catat({ satu: R.page.url().split('/').pop() }); } });
  },
  // 10. Hasilnya di Detail, Stok, dan Saldo Bank.
  s10: async (R) => {
    await siap(R); await pagar(R); await detail(R); await R.segmen('10');
    await R.sorot({ css: 'h1', t: 'Detail Pembelian' }, { k: 65, w: 'Detail', w2: -0.05, nama: 'Detail Pembelian', tepi: 4 });
    await R.sorot(rinci('Nilai Barang'), { k: 66, w: 'Nilai', w2: 'Rp1.040.000,', nama: 'Nilai Barang', tepi: 4 });
    await R.sorot(rinci('Ongkir'), { k: 66, w: 'Ongkir', w2: -0.05, nama: 'Ongkir', tepi: 4 });
    await R.sorot(rinci('Tunai'), { k: 67, w: 'Tunai', w2: 'Rp500.000', nama: 'Tunai Rp500.000', tepi: 4 });
    await R.sorot(rinci('BCA'), { k: 67, w: 'BCA', w2: -0.05, nama: 'BCA Rp600.000', tepi: 4 });
    await R.klik(R.nav('Akun'), { k: 68, w: 'Akun,', nama: 'Akun', muat: () => akun(R, { css: 'main a', t: /^Stok Kelola stok/ }, 420) });
    await R.klik({ css: 'main a', t: /^Stok Kelola stok/ }, { k: 68, w: 'Stok.', nama: 'Stok', muat: async () => { await R.page.waitForURL(/admin\/stok$/); await stok(R); await angka(R, 'Mocca', 12); await angka(R, 'Navy', 11); } });
    await R.sorot(bebas('Mocca'), { k: 69, w: 'Mocca', w2: '12,', nama: 'Mocca 12 pcs', tepi: 4 });
    await R.sorot(bebas('Navy'), { k: 69, w: 'Navy', w2: -0.05, nama: 'Navy 11 pcs', tepi: 4 });
    await R.klik(tbl('Mocca', 'Kartu'), { k: 70, w: 'Kartu', nama: 'Kartu', muat: async () => { await R.el({ t: /^\+ ?10$/ }, 15000).catch(() => {}); await R.jeda(900); } });
    await R.sorot({ t: /^Pembelian/, naik: 'kartu', lebar: 200 }, { k: 71, w: 'Pembelian,', w2: -0.05, nama: 'Pembelian, plus 10', tepi: 2 });
    await saldo(R); await R.diam({ k: 72, w: 'Di', label: 'Saldo Bank / Kas' });
    await R.sorot(rek('Tunai / Kas Toko'), { k: 72, w: 'tunai', w2: 'tunai', nama: 'Tunai', tepi: 2 });
    await R.klik(rek('BCA'), { k: 72, w: 'BCA', nama: 'BCA', muat: async () => { await R.jeda(2000); } });
    const tx = { css: '[data-list-anchor^="banktx:"]', n: 0 };
    await R.gulir(tx, 420, { k: 72, w: 'juga', ms: 500 });
    await R.sorot(tx, { k: 72, w: 'berkurang.', w2: -0.05, nama: 'BCA berkurang Rp600.000', tepi: 2 });
    await R.gulir({ css: 'main button', t: 'Kas Keluar', n: 0 }, 330, { k: 73, w: 0.0, ms: 500 });
    await R.sorot({ css: 'main button', t: 'Kas Keluar', n: 0 }, { k: 73, w: 'mencatat', w2: -0.05, nama: 'tidak perlu Kas Keluar', tepi: 3 });
  },
  // 11. Label, tagihan, bukti.
  s11: async (R) => {
    await siap(R); await pagar(R); await detail(R); await R.segmen('11');
    await R.sorot({ css: 'h1', t: 'Detail Pembelian' }, { k: 74, w: 'Detail', w2: -0.05, nama: 'Detail Pembelian', tepi: 4 });
    await R.klik(tombol('Cetak Barcode'), { k: 75, w: 'Cetak', nama: 'Cetak Barcode', muat: async () => { await R.el(tombol('Cetak 20 Label')); await R.jeda(600); } });
    await R.sorot({ t: '20 label', naik: 'kartu' }, { k: 76, w: 'sama', w2: -0.05, nama: '20 label', tepi: 2 });
    await R.sorot([{ css: 'button[aria-label="Kurangi jumlah"]', n: 0 }, { css: 'button[aria-label="Kurangi jumlah"]', n: 1 }], { k: 77, w: 'Kurangi', w2: -0.05, nama: 'kurangi jumlah label', tepi: 3 });
    await R.sorot({ css: 'label', t: /^Label 40/ }, { k: 78, w: 'template', w2: 'kertas,', nama: 'template kertas', tepi: 2 });
    let tutup = await tabBaru(R, tombol('Cetak 20 Label'), { k: 78, w: 'Cetak', nama: 'Cetak 20 Label' }); await tutup();
    await detail(R); await R.diam({ k: 79, w: 0.05, label: 'Detail Pembelian' });
    tutup = await tabBaru(R, tombol('Cetak Tagihan'), { k: 79, w: 'Cetak', nama: 'Cetak Tagihan' }); await tutup();
    await detail(R); await R.diam({ k: 80, w: 0.05, label: 'Detail Pembelian' });
    tutup = await tabBaru(R, tombol('Lihat Bukti Belanja'), { k: 80, w: 'Lihat', nama: 'Lihat Bukti Belanja', rapikan: (p) => p.addStyleTag({ content: 'html,body{margin:0;background:#0e0e0e}img{position:absolute!important;left:0!important;top:188px!important;width:390px!important;height:auto!important;margin:0!important;transform:none!important}' }) }); await tutup();
  },
  // 12. Navy cuma datang 8: Edit Pembelian; s12b (*) menyimpan.
  s12: async (R) => {
    await siap(R); await pagar(R); await stok(R); await angka(R, 'Navy', 11); await R.segmen('12');
    await R.sorot(baris('Navy'), { k: 81, w: 'Navy', w2: -0.05, nama: 'Navy cuma 8', tepi: -2 });
    await detail(R); await R.diam({ k: 82, w: 0.05, label: 'Detail Pembelian' });
    await R.sorot(rinci('BCA'), { k: 82, w: 'mengembalikan', w2: -0.05, nama: 'uang kembali ke BCA', tepi: 4 });
    await stok(R); await R.diam({ k: 83, w: 0.05, label: 'halaman Stok' });
    await R.sorot(tbl('Navy', 'Kurangi'), { k: 83, w: 'kurangi', w2: -0.05, nama: 'jangan dari sini', tepi: 3 });
    await detail(R); await R.diam({ k: 84, w: 0.05, label: 'Detail Pembelian' });
    await R.klik(tombol('Edit Pembelian'), { k: 84, w: 'Edit', nama: 'Edit Pembelian', muat: async () => { await R.el(item('Navy'), 20000); await R.jeda(900); } });
    await R.gulir(item('Navy'), 380, { k: 84, w: 'lalu', ms: 500 });
    await ketikDi(R, qty('Navy'), '8', { k: 84, w: 'dari', w2: '8.', nama: 'jumlah Navy' }); await lepas(R);
    await R.gulir({ t: 'Ringkasan Perubahan' }, 300, { k: 85, w: 0.0, ms: 500 });
    await R.sorot({ t: 'Ringkasan Perubahan' }, { k: 85, w: 'Ringkasan', w2: 'Perubahan.', nama: 'Ringkasan Perubahan', tepi: 4 });
    await R.sorot({ t: /^Stok −2 pcs/, naik: 1 }, { k: 85, w: 'Stok', w2: -0.05, nama: 'Navy −2 pcs', tepi: 4 });
    await R.sorot({ t: /^Total belanja Rp/ }, { k: 86, w: 'Total', w2: -0.05, nama: 'jadi Rp996.000', tepi: 4 });
    await R.gulir(NOM(2), 380, { k: 87, w: 0.0, ms: 700 });
    await R.sorot({ t: /^Lebih Rp/ }, { k: 87, w: 'kelebihan', w2: -0.05, nama: 'kelebihan Rp104.000', tepi: 5 });
    await ketikDi(R, NOM(2), '496000', { k: 88, w: 'ubah', w2: 'Rp496.000.', nama: 'nominal BCA' }); await lepas(R);
    await R.sorot({ t: 'Pas' }, { k: 89, w: 'sudah', w2: 'pas,', nama: 'Pas', tepi: 7 });
  },
  s12b: async (R) => { // (*)
    await siap(R); await R.segmen('12', true); const n = R.butir().findIndex((b) => b.k === 89 && b.jenis === 'klik'); if (n > 0) throw new Error('sudah disimpan');
    await R.klik(tombol('Simpan Perubahan'), { k: 89, w: 'Simpan', nama: 'Simpan Perubahan', muat: async () => { await R.page.waitForURL(/pembelian\/[0-9a-f-]{36}$/, { timeout: 30000 }); await R.el({ t: 'Isi Pembelian' }, 20000); } });
  },
  s12c: async (R) => {
    await siap(R); await pagar(R); await R.segmen('12', true); const n = R.butir().find((b) => b.k === 90); if (n) R.potong(n.no);
    await stok(R); await angka(R, 'Navy', 9); await R.diam({ k: 90, w: 0.05, label: 'halaman Stok' });
    await R.sorot(bebas('Navy'), { k: 90, w: 'Navy', w2: '9,', nama: 'Navy 9 pcs', tepi: 4 });
    await saldo(R); await R.ketuk(rek('BCA')); await R.jeda(2000); const tx = { css: '[data-list-anchor^="banktx:"]', n: 0 }; await keY(R, tx, 400); await R.diam({ k: 90, w: 'saldo', label: 'riwayat BCA' });
    await R.sorot(tx, { k: 90, w: 'bertambah', w2: -0.05, nama: 'BCA bertambah Rp104.000', tepi: 2 });
    await detail(R); await R.diam({ k: 91, w: 0.05, label: 'Detail Pembelian' });
    await R.sorot(rinci('Ongkir'), { k: 91, w: 'ongkir,', w2: 'supplier?', nama: 'harga, ongkir, supplier', tepi: 4 });
    await R.sorot(tombol('Edit Pembelian'), { k: 91, w: 'Dibetulkan', w2: -0.05, nama: 'Edit Pembelian', tepi: 3 });
    await stok(R); await R.diam({ k: 92, w: 0.05, label: 'halaman Stok' });
    await R.sorot([bebas('Mocca'), bebas('Navy')], { k: 92, w: 'dikurangi', w2: -0.05, nama: 'sebanyak stok yang ada', tepi: 4 });
  },
  // 13. Beli lagi dari halaman Stok; s13b (*) menyimpan.
  s13: async (R) => {
    await siap(R); await pagar(R); await stok(R); await angka(R, 'Black', 6); await R.segmen('13');
    await R.sorot([keranjang('Mocca'), keranjang('Navy'), keranjang('Black')], { k: 93, w: 'langsung', w2: -0.05, nama: 'gambar keranjang', tepi: 3 });
    await R.sorot(bebas('Black'), { k: 94, w: 'Black', w2: '6.', nama: 'Black 6 pcs', tepi: 4 });
    await R.klik(keranjang('Black'), { k: 94, w: 'keranjang', nama: 'gambar keranjang', muat: async () => { await R.el(item('Black'), 20000); await R.page.waitForFunction(() => document.querySelectorAll('section select')[1]?.options.length > 2); await R.jeda(900); } });
    await R.gulir(item('Black'), 330, { k: 95, w: 'dan', ms: 500 });
    await R.sorot(item('Black'), { k: 95, w: 'sudah', w2: -0.05, nama: 'Black sudah masuk', tepi: 0 });
    await ketikDi(R, qty('Black'), '5', { k: 96, w: 'jumlahnya', w2: '5.', nama: 'jumlah' }); await lepas(R);
    await ketikDi(R, harga('Black'), '45000', { k: 96, w: 'harganya', w2: 'Rp45.000.', nama: 'harga beli' }); await lepas(R);
    await R.gulir(HPP, 420, { k: 97, w: 0.0, ms: 500 });
    await R.klik(HPP, { k: 97, w: 'centang', nama: 'Perbarui HPP', muat: () => R.jeda(300) });
    await R.sorot(HPP, { k: 98, w: 'tetap', w2: -0.05, nama: 'HPP tidak ikut turun', tepi: 4 });
    await bukaPilihan(R, DANA, { k: 99, w: 'Pilih', nama: 'Sumber Dana' }); await pilih(R, 'Tunai', { k: 99, w: 'Kas', nama: 'Tunai / Kas Toko' }); await R.jeda(500);
  },
  s13b: async (R) => { // (*)
    await siap(R); if (beli().dua) throw new Error('sudah pernah disimpan'); await R.segmen('13', true);
    await R.klik(SIMPAN, { k: 99, w: 'Simpan', nama: 'Simpan Pembelian', muat: async () => { await R.page.waitForURL(/pembelian\/[0-9a-f-]{36}$/, { timeout: 30000 }); await R.el({ t: 'Isi Pembelian' }, 20000); catat({ dua: R.page.url().split('/').pop() }); } });
    await R.sorot({ t: /^Rp 225\.000$/, n: 0 }, { k: 100, w: 'Totalnya', w2: 'Rp225.000,', nama: 'Total Rp225.000', tepi: 5 });
    await stok(R); await angka(R, 'Black', 11); await R.diam({ k: 100, w: 'dan', label: 'halaman Stok' });
    await R.sorot(bebas('Black'), { k: 100, w: 'Black', w2: -0.05, nama: 'Black 11 pcs', tepi: 4 });
  },
  // 14. Batalkan pembelian; s14b (*) membatalkan.
  s14: async (R) => {
    await siap(R); await pagar(R); await stok(R); await angka(R, 'Black', 11); await R.segmen('14'); const BATAL = tombol('Batalkan Pembelian');
    await R.sorot(baris('Black'), { k: 101, w: 'Black-nya', w2: -0.05, nama: 'Black cacat semua', tepi: -2 });
    await R.buka('/admin/pembelian'); await R.el(nota(/Khimar Medina — Black|225\.000/)); await R.jeda(600); await keY(R, nota(/225\.000/), 400); await R.diam({ k: 102, w: 0.05, label: 'daftar pembelian' });
    await R.klik(nota(/225\.000/), { k: 102, w: 'pembeliannya,', nama: 'kartu pembelian', muat: async () => { await R.el(BATAL, 20000); await R.jeda(700); } });
    await R.gulir(BATAL, 430, { k: 102, w: 'turun', ms: 500 });
    await R.klik(BATAL, { k: 102, w: 'klik', nama: 'Batalkan Pembelian', muat: async () => { await R.el(tombol('Ya, Batalkan')); await R.jeda(600); } });
    await R.sorot({ css: 'p', t: /^Batalkan pembelian ini/ }, { k: 103, w: 'keterangannya,', w2: 'keterangannya,', nama: 'keterangan pembatalan', tepi: 4 });
  },
  s14b: async (R) => { // pembelian kedua sudah benar-benar dibatalkan 25 Des 17.5x; bagian ini memutar ulang layarnya: "belum batal" dan jawaban RPC ditiru
    await siap(R); const keadaan = { batal: false }, c = R.page.context(), ubah = (x) => (x?.id === beli().dua && !keadaan.batal ? { ...x, voided_at: null, voidedAt: null } : x);
    await c.route(/\/rest\/v1\/stock_purchases\?/, async (r) => { if (r.request().method() !== 'GET') return r.fallback(); const a = await r.fetch(), b = await a.json(); await r.fulfill({ response: a, json: Array.isArray(b) ? b.filter((x) => !COBA.test(x.id)).map(ubah) : ubah(b) }); });
    await c.route(/\/rpc\/admin_void_stock_purchase/, (r) => { if (r.request().method() === 'OPTIONS') return r.fallback(); keadaan.batal = true; return r.fulfill({ status: 200, contentType: 'application/json', headers: { 'access-control-allow-origin': '*' }, body: 'null' }); });
    await detail(R, beli().dua); await keY(R, tombol('Batalkan Pembelian'), 430); await R.ketuk(tombol('Batalkan Pembelian')); await R.el(tombol('Ya, Batalkan')); await R.jeda(500); await R.segmen('14', true); R.potong(8);
    await R.klik(tombol('Ya, Batalkan'), { k: 103, w: 'Ya,', nama: 'Ya, Batalkan', muat: async () => { await R.el({ t: /sudah DIBATALKAN/ }, 20000); await R.jeda(400); } });
    await siap(R);
    await stok(R); await angka(R, 'Black', 6); await R.diam({ k: 104, w: 0.05, label: 'halaman Stok' });
    await R.sorot(bebas('Black'), { k: 104, w: 'Black', w2: '6,', nama: 'Black kembali 6', tepi: 4 });
    await saldo(R); await R.ketuk(rek('Tunai / Kas Toko')); await R.jeda(2000); const tx = { css: '[data-list-anchor^="banktx:"]', n: 0 }; await keY(R, tx, 400); await R.diam({ k: 104, w: 'uang', label: 'riwayat Tunai' });
    await R.sorot(tx, { k: 104, w: 'kembali#2', w2: -0.05, nama: 'uang kembali Rp225.000', tepi: 2 });
  },
  s14c: async (R) => {
    await siap(R); await pagar(R); await R.segmen('14', true); const n = R.butir().find((b) => b.k === 105); if (n) R.potong(n.no);
    await R.buka('/admin/pembelian'); await R.el(nota(/Dibatalkan/)); await R.jeda(700); await R.diam({ k: 105, w: 0.05, label: 'daftar pembelian' });
    await R.sorot(nota(/Dibatalkan/), { k: 105, w: 'Catatannya', w2: 'daftar,', nama: 'tetap di daftar', tepi: 2 });
    await R.sorot({ t: /^Dibatalkan$/, dalam: nota(/Dibatalkan/) }, { k: 105, w: 'label', w2: -0.05, nama: 'label Dibatalkan', tepi: 5 });
    await R.sorot(ringkas('Total Belanja'), { k: 106, w: 'Total', w2: -0.05, nama: 'Total Belanja Rp996.000', tepi: 2 });
    await siap(R, { tolak: 'Tidak bisa membatalkan: stok "Navy" tinggal 3 pcs (perlu 8 pcs). Sebagian mungkin sudah terjual.' }); await detail(R); await R.ketuk(tombol('Batalkan Pembelian')); await R.ketuk(tombol('Ya, Batalkan'));
    const E = { t: /^Tidak bisa membatalkan/ }; await R.el(E); await R.page.evaluate(() => scrollTo(0, 0)); await R.jeda(600); await R.diam({ k: 107, w: 0.05, label: 'pembatalan ditolak' });
    await R.sorot(E, { k: 107, w: 'stoknya', w2: -0.05, nama: 'pembatalan ditolak', tepi: 4 });
    await siap(R); await R.buka(`/admin/products/${PRODUK}/edit`); const H = { css: 'button', t: /^Harga$/ }, JUD = { t: /^Harga Modal \(HPP\)$/i }; await R.el(H, 20000); await R.jeda(2000); await R.ketuk(H); await R.el(JUD); await R.jeda(700); await keY(R, JUD, 230); await R.diam({ k: 108, w: 0.05, label: 'Edit Produk, tab Harga' });
    await R.sorot(JUD, { k: 108, w: 'HPP', w2: -0.05, nama: 'HPP', tepi: 5 });
    const M = { t: /^Harga Modal \(Rp\)$/i, naik: 1 }; await R.gulir(M, 420, { k: 109, w: 0.0, ms: 500 });
    await R.sorot(M, { k: 109, w: 'betulkan', w2: -0.05, nama: 'betulkan di Edit Produk', tepi: 4 });
    await R.buka('/admin/retur'); await R.el(tombol('Retur Produksi')); await R.jeda(1500); await R.diam({ k: 110, w: 0.05, label: 'halaman Retur' });
    await R.klik(tombol('Retur Produksi'), { k: 110, w: 'Retur', nama: 'Retur Produksi', muat: async () => { await R.jeda(2000); } });
  },
  // 15. Lewat Excel. Lembarnya digambar (A27-lembar.js); berkas yang diunggah asli, berhenti di hasil pemeriksaan.
  s15: async (R) => {
    await siap(R); await pagar(R); await R.buka('/admin/pembelian'); await R.el(nota(/Dibatalkan/)); await R.jeda(700); await R.segmen('15');
    const IE = { css: 'main a', t: /^Import & Export Data/ }, TPL = { css: 'button', t: /^Template$/, n: 7 }, PIL = { css: 'button,label', t: /^Pilih File Excel untuk Import/, n: 7 }, KARTU = { css: 'main p, main h2, main h3', t: /^Pembelian Stok$/ };
    await R.sorot({ css: 'main a, main button', t: /^Beli Stok$/ }, { k: 111, w: 'puluhan', w2: 'sekaligus?', nama: 'catat satu per satu', tepi: 3 });
    await R.klik(R.nav('Akun'), { k: 112, w: 'Akun,', nama: 'Akun', muat: () => akun(R, IE, 420) });
    await R.klik(IE, { k: 112, w: 'Export', nama: 'Import & Export Data', muat: async () => { await R.el(TPL, 20000); await R.jeda(900); await R.page.evaluate(() => scrollTo(0, 0)); } });
    await R.gulir(TPL, 430, { k: 113, w: 0.0, ms: 900 });
    await R.sorot(KARTU, { k: 113, w: 'Pembelian', w2: 'Stok,', nama: 'Pembelian Stok', tepi: 4 });
    await R.klik(TPL, { k: 113, w: 'Template.', nama: 'Template', aksi: async (h) => { const [d] = await Promise.all([R.page.waitForEvent('download', { timeout: 30000 }), h.click()]); console.log('  unduhan', d.suggestedFilename()); } });
    await R.page.evaluate(fs.readFileSync(path.join(__dirname, 'A27-lembar.js'), 'utf8'));
    const DATA = [['KHMRQ1', '12', '52000', 'Naura Daily', 'Tunai', 'Ya'], ['KHMRQ2', '12', '52000', 'Naura Daily', 'BCA', 'Ya'], ['KHMRQ3', '6', '45000', 'Naura Daily', 'Tunai', 'Tidak']];
    const lembar = (n) => R.page.evaluate((i) => window.__lembar(i), n === null ? null : DATA.map((b) => b.map((t, i) => (i < n ? t : '')))), kol = (i) => [{ css: `#lembar .kepala [data-k="${i}"]` }, { css: `#lembar [data-b="2"] [data-k="${i}"]` }];
    await lembar(0); await R.diam({ k: 114, w: 0.05, label: 'template kosong' });
    let n = 0; for (const w of ['SKU,', 'jumlah,', 'harga', 'supplier,', 'dananya.']) { await lembar(++n); await R.diam({ k: 114, w, ...T, label: `kolom ${w}` }); }
    await R.sorot(kol(4), { k: 115, w: 'Sumber', w2: 'dana', nama: 'Sumber Dana', tepi: 0 });
    await R.sorot({ css: '#lembar [data-b="0"] [data-k="4"]' }, { k: 115, w: 'Tunai,', w2: 'Tunai,', nama: 'Tunai', tepi: 0 });
    await R.sorot({ css: '#lembar [data-b="1"] [data-k="4"]' }, { k: 115, w: 'nama', w2: -0.05, nama: 'BCA', tepi: 0 });
    await lembar(6); await R.diam({ k: 116, w: 0.05, ...T, label: 'Update HPP' });
    await R.sorot(kol(5), { k: 116, w: 'Update', w2: -0.05, nama: 'Update HPP', tepi: 0 });
    await lembar(null); await R.diam({ k: 117, w: 'lalu', label: 'kembali ke halaman' });
    await R.klik(PIL, { k: 117, w: 'Pilih', nama: 'Pilih File Excel untuk Import', aksi: async (h) => { const [f] = await Promise.all([R.page.waitForEvent('filechooser'), h.click()]); await f.setFiles(path.join(__dirname, 'aset/A27/pembelian-stok.xlsx')); }, muat: async () => { await R.el({ t: /^Hasil pemeriksaan/ }, 40000); await R.jeda(600); await keY(R, { t: /^Hasil pemeriksaan/ }, 200); } });
    await R.sorot([{ t: /^Hasil pemeriksaan/ }, { t: /^Belum ada data yang disimpan/ }], { k: 118, w: 'Hasil', w2: -0.05, nama: 'stok belum berubah', tepi: 5 });
    await R.sorot(tombol(/^Import Sekarang/), { k: 119, w: 'klik', w2: -0.05, nama: 'Import Sekarang', tepi: 3 });
    await R.sorot([{ t: /^Baris 2/ }, { t: /^Baris 4/ }], { k: 120, w: 'Satu', w2: -0.05, nama: 'satu baris, satu pembelian', tepi: 5 });
    await R.sorot({ t: /^Hasil pemeriksaan/ }, { k: 121, w: 'file', w2: 'kali,', nama: 'jangan impor dua kali', tepi: 5 });
  },
  // 16. Laporan Pembelian Stok.
  s16: async (R) => {
    await siap(R); await pagar(R); await R.buka('/admin/pembelian'); await R.el(nota(/Dibatalkan/)); await R.jeda(700); await R.segmen('16');
    const LAP = { css: 'main a', t: /^Laporan Laporan/ }, LP = { css: 'main a', t: /^Laporan Pembelian Stok \S/ }, KOTAK = (t) => ({ t: new RegExp(`^${t}$`, 'i'), n: 0, naik: 2 });
    await R.sorot(nota(/996\.000/), { k: 122, w: 'supplier', w2: -0.05, nama: 'belanja ke Naura Daily', tepi: 2 });
    await R.klik(R.nav('Akun'), { k: 123, w: 'Akun,', nama: 'Akun', muat: () => akun(R, LAP, 420) });
    await R.klik(LAP, { k: 123, w: 'Laporan,', nama: 'Laporan', muat: async () => { await R.el(LP, 20000); await R.jeda(700); await R.page.evaluate(() => scrollTo(0, 0)); } });
    await R.gulir(LP, 420, { k: 123, w: 'dan', ms: 700 });
    await R.klik(LP, { k: 123, w: 'Pembelian', nama: 'Laporan Pembelian Stok', muat: async () => { await R.el({ t: /^Rp 936\.000$/ }, 20000); await R.jeda(1000); } });
    await R.sorot(KOTAK('Nilai Barang'), { k: 124, w: 'Nilai', w2: 'Rp936.000', nama: 'Nilai Barang', tepi: 2 });
    await R.sorot(KOTAK('Total Pcs'), { k: 124, w: 'untuk', w2: 'pcs.', nama: '18 pcs', tepi: 2 });
    const PS = { t: /^Per Supplier$/i }, PD = { t: /^Per Sumber Dana$/i }, PDF = tombol('Export PDF');
    await R.gulir(PS, 330, { k: 125, w: 0.0, ms: 700 });
    await R.sorot(PS, { k: 125, w: 'Per', w2: 'Supplier', nama: 'Per Supplier', tepi: 5 });
    await R.sorot({ css: 'tr', t: /^Naura Daily 18/ }, { k: 125, w: 'total', w2: -0.05, nama: 'Naura Daily', tepi: 0 });
    await R.sorot(PD, { k: 126, w: 'Per', w2: 'Dana', nama: 'Per Sumber Dana', tepi: 5 });
    await R.sorot({ css: 'tr', t: /^Tunai \+ BCA.* 18/, n: -1 }, { k: 126, w: 'uangnya', w2: -0.05, nama: 'Tunai + BCA', tepi: 0 });
    await R.gulir(PDF, 330, { k: 127, w: 0.0, ms: 700 });
    await R.sorot(PDF, { k: 127, w: 'klik', w2: -0.05, nama: 'Export PDF', tepi: 4 });
  },
  // 17. Belanja stok bukan rugi.
  s17: async (R) => {
    await siap(R); await pagar(R); await R.buka('/admin/pembelian'); await R.el(nota(/Dibatalkan/)); await R.jeda(700); await R.segmen('17');
    await R.sorot(ringkas('Total Belanja'), { k: 128, w: 'Belanja', w2: 'Rp996.000,', nama: 'Total Belanja Rp996.000', tepi: 2 });
    await stok(R); await R.diam({ k: 129, w: 0.05, label: 'halaman Stok' });
    await R.sorot([baris('Mocca'), baris('Navy')], { k: 129, w: 'barang', w2: -0.05, nama: 'jadi barang di gudang', tepi: -2 });
    await R.buka('/admin/laporan/laba-rugi'); const O = { css: 'tr', t: /^Ongkir Barang Masuk/ }, M = { css: 'tr', t: /^Modal Barang Terjual/ }; await R.el(O, 20000); await R.jeda(900); await keY(R, O, 400); await R.diam({ k: 130, w: 0.05, label: 'Laporan Laba Rugi' });
    await R.sorot(M, { k: 130, w: 'dihitung', w2: -0.05, nama: 'Modal Barang Terjual', tepi: 0 });
    await R.sorot(O, { k: 131, w: 'hanya', w2: -0.05, nama: 'Ongkir Barang Masuk Rp60.000', tepi: 0 });
    await R.buka('/admin/biaya'); await R.jeda(3000); await R.diam({ k: 132, w: 0.05, label: 'Biaya Operasional' });
    await R.sorot({ css: 'h1', t: /^Biaya Operasional/ }, { k: 132, w: 'Biaya', w2: -0.05, nama: 'Biaya Operasional', tepi: 4 });
  },
  // 18. Izin karyawan (hanya dilihat, tidak ada yang disimpan), lalu kebiasaan.
  s18: async (R) => {
    await siap(R); await pagar(R); await R.buka('/admin/settings/admin-management'); const TAB = { css: 'button', t: /^Perizinan Admin$/ }, SISKA = { css: 'button,a', t: /^S Siska/ }, GRUP = { css: 'button', t: /^Stok, Pembelian & Retur/ }, IZIN = { t: /^Pembelian stok/i, n: -1 };
    await R.el(TAB, 20000); await R.ketuk(TAB); await R.ketuk(SISKA); await R.el(GRUP); await R.jeda(600); await R.ketuk(GRUP); await R.jeda(700); const IZ = { css: 'label, div.rounded-xl, div.rounded-lg, button', t: /^Pembelian stok\s*Catat/i, n: -1 }; await (await R.el(IZ)).evaluate((e) => e.scrollIntoView({ block: 'center' })); await R.jeda(500); await R.segmen('18');
    await R.sorot(IZ, { k: 133, w: 'izin', w2: -0.05, nama: 'izin Pembelian stok', tepi: 0 });
    await R.buka('/admin/settings/admin-management'); await R.el(TAB, 20000); await R.jeda(1500); await R.page.evaluate(() => scrollTo(0, 0)); await R.diam({ k: 134, w: 0.05, label: 'Manajemen Admin' });
    await R.klik(TAB, { k: 134, w: 'Perizinan', nama: 'Perizinan Admin', muat: async () => { await R.el(SISKA); await R.page.evaluate(() => [...document.querySelectorAll('main button, main a')].filter((e) => /UJI /.test(e.innerText)).forEach((e) => { e.style.display = 'none'; })); await R.jeda(500); } });
    await form(R, 5); await keY(R, item('Mocca'), 330); await R.diam({ k: 135, w: 0.05, label: 'form pembelian' });
    await R.sorot([item('Mocca'), item('Navy')], { k: 135, w: 'Hitung', w2: 'dulu,', nama: 'hitung barangnya', tepi: 0 });
    await R.sorot(SIMPAN, { k: 135, w: 'simpan', w2: -0.05, nama: 'baru simpan', tepi: 2 });
    const B = { t: 'struk-1207.jpg', naik: 1 }; await R.gulir(B, 400, { k: 136, w: 0.0, ms: 600 });
    await R.sorot([{ t: /^Bukti Belanja/ }, B], { k: 136, w: 'lampirkan', w2: 'struk,', nama: 'foto struk', tepi: 4 });
    const TGL = { css: 'input[type=date]' }; await R.gulir(TGL, 260, { k: 137, w: 0.0, ms: 700 });
    await R.sorot(TGL, { k: 137, w: 'hari', w2: 'datang,', nama: 'Tanggal Pembelian', tepi: 3 });
    await R.buka('/admin/pembelian'); await R.el(nota(/996\.000/)); await R.jeda(700); await R.diam({ k: 138, w: 0.05, label: 'daftar pembelian' });
    await R.sorot({ css: 'main a, main button', t: /^Beli Stok$/ }, { k: 138, w: 'mulai', w2: -0.05, nama: 'Beli Stok', tepi: 3 });
  },
};
module.exports = s;
