/**
 * Langkah rekam A21 (dijalankan reel.cjs). `sNN` = potongan langkah NN di kamera, `siap…` = di luar kamera. k = nomor kalimat, w = kata.
 * Klik bertanda (*) mengubah data khusus video di toko contoh dan hanya bisa direkam sekali.
 */
const fs = require('fs'), path = require('path');
const FOTO = (n) => path.join(__dirname, 'aset/A21', n);
const tb = (t, n = 0) => ({ t, naik: 'tombol', n }), kt = (t, n = 0) => ({ t, naik: 'kartu', n });
const kolom = (p, n = 0) => ({ css: `input[placeholder="${p}"]`, n });
const tap = async (R, d, ms = 300) => { const e = await R.el(d); await e.scrollIntoViewIfNeeded(); await e.tap(); await R.jeda(ms); };
const isi = async (R, d, v) => { await (await R.el(d)).evaluate((e) => { e.focus(); e.select?.(); }); await R.page.keyboard.press('Backspace'); await R.page.keyboard.type(v); await R.jeda(150); };
const lepas = (R) => R.page.evaluate(() => document.activeElement?.blur());
const cek = (R, n) => R.foto(`cek-${n}`);
const D = (id) => `/admin/orders/pengiriman/${id}`, LIST = (s) => `/admin/orders?tab=pengiriman&sub=${s}`;
/** Kartu paket di daftar (nomor kirim 8 huruf) dan elemen di dalamnya. */
const kp = (id) => ({ t: new RegExp(`^No\\. Kirim: ?#${id.slice(0, 8)}`, 'i'), naik: 'kartu' }), di = (id, t, naik = 0) => ({ t, dalam: kp(id), naik });
const sub = (t) => ({ css: 'main button', t }), RL = tb(/^Ready Lengkap/), BR = { css: 'main button', t: /^Belum Ready/ }, cari = { css: 'main input[placeholder^="Cari nama, no. HP"]' };
const keY = async (R, d, y) => { await (await R.el(d)).evaluate((e, y) => { const b = e.getBoundingClientRect(); scrollTo(0, scrollY + b.top + b.height / 2 - y); }, y); await R.jeda(250); };
const ada = (R, d, ms = 1200) => async () => { await R.el(d, 30000); await R.jeda(ms); };
const hilang = (R, re) => async () => { await R.page.waitForFunction((s) => !new RegExp(s).test(document.body.innerText), re, { timeout: 40000 }); await R.jeda(1500); };
const buka = async (R, u, d) => { await R.buka(u); await R.el(d, 25000); await R.jeda(1200); await R.tenang(); };
const daftar = async (R, s, d, siapa = 'Semua Orderan') => { await R.buka(LIST(s)); await tap(R, tb(siapa), 1500); if (d) await R.el(d, 25000); await R.jeda(1200); await R.tenang(); };
/** Bingkai pertama potongan ini = bingkai terakhir potongan sebelumnya, supaya sambungannya mulus. */
const sambung = async (R, n) => {
  await R.segmen(n); const A = process.env.REEL, l = String(+n - 1).padStart(2, '0'), x = JSON.parse(fs.readFileSync(path.join(A, l, 'reel.json'), 'utf8')).butir.filter((b) => b.gambar || b.bingkai).at(-1);
  fs.copyFileSync(path.join(A, l, x.gambar ?? x.bingkai.at(-1)), path.join(A, n, '001.png'));
};
/** Potret keadaan yang nanti tidak bisa dibuka lagi, dipakai lewat `pasang` di potongan yang sama (pola A09). */
const simpanan = async (R, n, sorot) => { await R.foto(`simpan-${n}`); const k = []; for (const [d, tepi] of sorot) k.push(await R.kotak(d, tepi)); fs.writeFileSync(path.join(process.env.REEL, `simpan-${n}.json`), JSON.stringify(k)); };
const pasang = (R, seg, n, o) => { fs.copyFileSync(path.join(process.env.REEL, `simpan-${n}.png`), path.join(process.env.REEL, seg, `s-${n}.png`)); R.tambah({ jenis: 'diam', label: n, ...o, gambar: `s-${n}.png` }); return JSON.parse(fs.readFileSync(path.join(process.env.REEL, `simpan-${n}.json`), 'utf8')); };
/** Elemen di lembar yang sedang terbuka (halaman di belakangnya punya teks yang sama). */
const L = (t, naik = 0, n = 0) => ({ t, naik, n, dalam: { css: '.fixed.inset-0' } }), JADI = !!process.env.JADI;
const NAMA = process.env.NAMA || 'Khimar Aisha', tiruan = require('./A21-tiruan.cjs'), { A4, ROLL } = tiruan;
const PP = '/admin/settings/print', ST = `${PP}/stasiun`, AKUN = '/admin/account', BC = '/admin/barcode', Y = 380;
/** Sorot ringkas: d, kalimat, kata, nama, tepi, w2. */
const so = (R, d, k, w, nama, tepi = 4, w2) => R.sorot(d, { k, w, nama, tepi, ...(w2 === undefined ? {} : { w2 }) });
const kl = (R, d, k, w, nama, muat) => R.klik(d, { k, w, nama, ...(muat ? { muat } : {}) });
const gu = (R, d, y, k, w = 0, ms = 600) => R.gulir(d, y, { k, w, ms });
const di2 = (R, k, w, label) => R.diam({ k, w, label, tempat: true });
const med = (t) => ({ t, naik: 1 }), kot = (t) => ({ css: 'main input', dalam: med(t) }), nm = { css: 'main input[placeholder^="cth"]' }, tambah = tb('Tambah Template');
const jenis = (t) => ({ css: 'main button', t }), kartuT = (n) => ({ css: 'main article', t: new RegExp(`^${n}`) }), diT = (n, t) => ({ css: 'button', t, dalam: kartuT(n) });
const tutupCetak = { css: '[data-tutup]' }, geserKe = (R, d, v) => R.el(d).then((e) => e.evaluate((x, v) => { Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set.call(x, String(v)); x.dispatchEvent(new Event('input', { bubbles: true })); x.dispatchEvent(new Event('change', { bubbles: true })); }, v)).then(() => R.jeda(250));
const pakaiTiruan = async (R, awal, u) => { R.D = await tiruan(R.page, awal); if (u) await R.buka(u); };
/** Kotak elemen di dalam dokumen pratinjau cetak (iframe yang diperkecil). */
const kotakCetak = (R, sel, tepi = 4, n = 0) => R.page.evaluate(([sel, tepi, n]) => { const f = document.querySelector('#cetak iframe'), b = f.getBoundingClientRect(), sk = +f.dataset.skala, e = [...f.contentDocument.querySelectorAll(sel)].at(n).getBoundingClientRect(), r = (v) => Math.round(v * 100) / 100; return { x: r(b.left + e.left * sk - tepi), y: r(b.top + e.top * sk - tepi), w: r(e.width * sk + 2 * tepi), h: r(e.height * sk + 2 * tepi) }; }, [sel, tepi, n]);
const soCetak = async (R, sel, k, w, nama, o = {}) => R.tambah({ jenis: 'sorot', label: nama, k, w, ...(o.w2 === undefined ? {} : { w2: o.w2 }), kotak: await kotakCetak(R, sel, o.tepi ?? 4, o.n ?? 0) });
const bukaCetak = (R) => async () => { await R.el(tutupCetak, 15000); await R.jeda(1500); };
/** Garis kertas stiker di bawah label contoh; dx, dy = melesetnya hasil cetak (mm). */
const stiker = (R, dx = 0, dy = 0) => R.page.evaluate(([dx, dy]) => { const t = document.querySelector('#cetak iframe').contentDocument; t.querySelectorAll('.stiker').forEach((e) => e.remove()); for (const g of t.querySelectorAll('.page')) { g.style.position = 'relative'; const L = g.querySelector('.labels'), s = L.cloneNode(false); s.className = 'labels stiker'; s.style.cssText = 'position:absolute;left:0;top:0'; for (const _ of L.children) { const i = t.createElement('i'); i.style.cssText = 'display:block;height:34mm;border:.5mm solid #8C93B8;border-radius:2mm;box-sizing:border-box'; s.appendChild(i); } L.style.position = 'relative'; L.style.left = `${dx}mm`; L.style.top = `${dy}mm`; g.prepend(s); } }, [dx, dy]);
const isiKet = async (R, d, teks, k, w, nama, per = 0.07, w3) => { await R.klik(d, { k, w, nama }); await (await R.el(d)).evaluate((e) => e.select()); await R.page.keyboard.press('Backspace'); await R.ketik(teks, { k, w: w3, per }); };
const LAMA_CETAK = (D) => [D.job(301, { job_title: 'Surat Jalan · Ratih', job_status: 'expired', job_kind: 'packing_list', job_error: null }), D.job(302, { job_title: 'Surat Jalan · Salma', job_kind: 'packing_list' })];
module.exports = {
  lihat: async (R) => { for (const x of process.env.LIHAT.split(',')) { const i = x.indexOf('='); await R.buka(x.slice(i + 1)); await R.jeda(1500); await R.foto(`lihat-${x.slice(0, i)}`); await R.teks(+(process.env.N || 1500), 'main'); } },
  js: async (R) => { if (process.env.U) { await R.buka(process.env.U); await R.jeda(1500); } console.log(await R.page.evaluate(process.env.JS)); await R.foto('js'); },
  /** Potongan coba-coba di Node: KODE="await R.ketuk(...)". */
  node: async (R) => { if (process.env.TIRU) R.D = await tiruan(R.page, new Function('A4', 'ROLL', `return ${process.env.TIRU}`)(A4, ROLL)); if (process.env.U) { await R.buka(process.env.U); await R.jeda(1500); } await new Function('R', 'tb', 'kt', 'kolom', 'tap', 'isi', 'lepas', 'cek', 'FOTO', 'keY', `return (async()=>{${process.env.KODE}})()`)(R, tb, kt, kolom, tap, isi, lepas, cek, FOTO, keY); await R.foto('js'); await R.teks(+(process.env.N || 1200), process.env.S || 'main'); },
  /** (*) Produk ready stock NAMA, warna Dusty/Black/Navy, harga 95.000, modal 60.000, 150 g, stok 10. YA=1 menyimpan. */
  siapProduk: async (R) => {
    const tab = (t) => ({ css: '[role=tab]', t }), T = (t, n = 0) => ({ t, naik: 'tombol', n }), to = T('Tambah Opsi', -1);
    await R.buka('/admin/products/new'); await R.page.evaluate(() => { for (const k of Object.keys(localStorage)) if (/draft|draf/i.test(k)) localStorage.removeItem(k); }); await R.buka('/admin/products/new');
    await R.ketuk(T('Ready Stok')); await isi(R, kolom('Contoh: Helga Bag'), NAMA);
    await isi(R, kolom('Cari brand…'), 'Naura Daily'); await R.jeda(600); await R.ketuk({ css: 'main button', t: /^Naura Daily/ });
    await isi(R, { css: 'textarea' }, 'Bahan voal, adem dan mudah dibentuk.');
    await R.ketuk(tab('Variasi')); await R.ketuk(T('Tambah Grup Variasi')); await isi(R, kolom('Contoh: Warna, Ukuran, Bahan…', -1), 'Warna');
    await isi(R, kolom('Opsi A'), 'Dusty'); await R.ketuk(to); await isi(R, kolom('Opsi B'), 'Black'); await R.ketuk(to); await isi(R, kolom('Opsi C'), 'Navy');
    await R.ketuk(tab('Harga')); await isi(R, kolom('Contoh: 189000'), '95000'); await R.ketuk(T('Harga langsung')); await isi(R, kolom('Harga pokok produksi'), '60000');
    await R.ketuk(tab('Berat')); await isi(R, kolom('Contoh: 450'), '150'); await R.ketuk(tab('Stok')); await isi(R, kolom('Contoh: 50'), '10'); await R.jeda(800);
    console.log(await R.page.evaluate(() => [...document.querySelectorAll('main input')].map((e) => `${e.placeholder}=${e.value}`).join(' ; '))); await R.page.screenshot({ path: path.join(process.env.REEL, 'produk.png'), fullPage: true });
    if (!process.env.YA) return;
    await (await R.el({ css: 'button', t: 'Simpan' })).tap(); await R.page.waitForFunction(() => /(Produk|Perubahan) tersimpan pukul/.test(document.body.innerText), null, { timeout: 120000 }); console.log(R.page.url());
  },
  /** (*) Pelanggan contoh, nomor fiktif 08990000122521 (coba) dan …522. */
  siapPelanggan: async (R) => {
    for (const x of process.env.PELANGGAN.split(',')) {
      const [n, hp, pw] = x.split('|'); await R.buka('/admin/customers'); await R.ketuk({ t: /Tambah Pelanggan/, naik: 'tombol' });
      await isi(R, kolom('Nama lengkap *'), n); await isi(R, kolom('Nomor WhatsApp *'), hp);
      await isi(R, { css: 'input[placeholder*="assword"], input[placeholder*="andi"]' }, pw); await lepas(R); await cek(R, `pel-${n}`);
      await tap(R, { css: 'button', t: 'Simpan', n: -1 }); await R.jeda(3500); await cek(R, `pel2-${n}`); await R.teks(300, 'main');
    }
  },
  /** (*) Pesanan manual + tagihan barang lunas tunai: PESAN="<id pelanggan>|<dusty>|<black>;…". */
  siapPesan: async (R) => {
    for (const x of process.env.PESAN.split(';')) {
      const [hp, d, b] = x.split('|'), p = R.page; await R.buka('/admin/customers'); await isi(R, { css: 'main input[placeholder^="Cari nama"]' }, hp); await R.jeda(2500);
      await R.ketuk({ t: 'Buat Pesanan', naik: 'tombol' }); await R.jeda(1500); await isi(R, kolom('Cari nama produk…'), NAMA); await R.jeda(2000); await R.ketuk({ css: 'button', t: new RegExp(`^${NAMA}`) }); await R.jeda(800);
      if (+d) await p.getByLabel('Qty Dusty', { exact: true }).fill(d); if (+b) await p.getByLabel('Qty Black', { exact: true }).fill(b);
      await R.ketuk({ css: 'button', t: /^Buat Pesanan/, n: -1 }); await R.jeda(4500); console.log(p.url()); await R.teks(400, 'main'); await cek(R, `ps-${hp}`);
    }
  },
  /** (*) Buat Tagihan Saja untuk semua yang sudah ready, lalu Catat Pembayaran tunai: KEEP="<id keep>,…". */
  siapLunas: async (R) => {
    const p = R.page;
    for (const c of process.env.KEEP.split(',')) {
      await R.buka(`/admin/orders/keranjang/${c}`); await p.getByText('Sudah Ready').first().click(); await R.jeda(700); await p.locator('main input[type=checkbox]').first().click(); await R.jeda(400);
      await p.getByRole('button', { name: /^Buat Tagihan Saja/ }).click(); await p.getByRole('button', { name: /^Lanjut/ }).last().click(); await R.jeda(1200); await cek(R, 'tg'); await p.getByRole('button', { name: 'Terbitkan Tagihan' }).last().click();
      await p.getByText(/^Catat Pembayaran$/).first().click({ timeout: 25000 }); await R.jeda(1200); await p.getByRole('button', { name: 'Tunai', exact: true }).click(); await R.jeda(500);
      await p.getByRole('button', { name: /^Catat Pembayaran/ }).last().click(); await R.jeda(5000); await cek(R, 'lunas'); await R.teks(500, 'main');
    }
  },
  /** (*) Request Kirim dari Keep sampai lembar konfirmasi (YA=1 = langsung dibuat): KIRIM="<keep>|<dusty>|<black>|<alamat>|<kecamatan>|<kodepos>|<kurir atau ?>|<nama pengirim dropship>". */
  siapKirim: async (R) => {
    const p = R.page, [c, d, b, al, kec, kp, kurir, drop] = process.env.KIRIM.split('|');
    const kk = (s) => p.evaluate((s) => { const e = [...document.querySelectorAll('a,button')].filter((e) => e.innerText.includes(s) && e.offsetParent); if (!e.length) throw Error('tak ada ' + s); e[e.length - 1].click(); }, s);
    await R.buka(`/admin/orders/keranjang/${c}`); await p.getByText('Sudah Ready').first().click(); await R.jeda(600); await p.locator('main input[type=checkbox]').first().click(); await p.getByRole('button', { name: /^Request Kirim/ }).click(); await R.jeda(3000); await cek(R, 'rk1');
    for (const [n, q] of [['Dusty', +d], ['Black', +b]]) { const s = p.getByRole('spinbutton', { name: new RegExp(n) }); if (!(await s.count())) continue; if (q) await s.fill(String(q)); else await p.evaluate((n) => [...document.querySelectorAll('input[type=checkbox]')].find((e) => (e.closest('label') || e.parentElement).innerText.includes(n)).click(), n); }
    await p.getByRole('button', { name: 'Lanjut' }).click(); await R.jeda(1200);
    await p.getByRole('textbox', { name: 'Alamat lengkap' }).fill(al.replace(/~/g, '\n')); const k = p.locator('input[placeholder^="Ketik kecamatan"],input[placeholder*=", Jawa"]').first(); await k.click(); await k.pressSequentially(kec, { delay: 40 }); await R.jeda(2500);
    const o = p.locator('button', { hasText: kp }).last(); await o.dispatchEvent('mousedown'); await o.click({ force: true, timeout: 2500 }).catch(() => {}); await R.jeda(6000);
    if (drop) { if (!(await p.getByPlaceholder('Nama pengirim *').count())) await p.getByText(/Kirim sebagai dropship/i).first().click(); await R.jeda(700); await p.getByPlaceholder('Nama pengirim *').fill(drop); await p.getByPlaceholder('Nomor HP pengirim *').fill('08990000122434'); await cek(R, 'drop'); console.log(await p.evaluate(() => [...document.querySelectorAll('input,textarea')].filter((e) => e.offsetParent).map((e) => `${e.placeholder}|${e.ariaLabel}|${e.value}`).join(' ; '))); }
    if (process.env.HENTI) return cek(R, 'henti');
    if (kurir === '?' && (await p.getByText('Terpilih: J&T EZ').count())) console.log('ekspedisi dari draf'); else if (kurir === '?') { await kk('Pilih dari daftar ekspedisi'); await R.jeda(1000); await kk('Pilih ekspedisi'); await R.jeda(1000); await cek(R, 'eks'); await p.getByText(/^J&T EZ$/).last().click(); } else await p.locator('button', { hasText: kurir }).first().click();
    await R.jeda(900); await p.getByRole('button', { name: 'Lanjut' }).click(); await R.jeda(2000); await cek(R, 'konf'); await R.teks(900, 'main');
    if (process.env.YA) { await kk('Buat Request Kirim'); await p.getByText('Request kirim dibuat').waitFor({ timeout: 20000 }); await kk('Buka detail pengiriman'); await p.waitForURL(/pengiriman\//, { timeout: 20000 }); await R.jeda(2500); console.log(p.url()); }
  },
  /** (*) Catat Pembayaran Ongkir tunai di Detail (DETAIL=id, bawaan: halaman yang terbuka). */
  siapOngkir: async (R) => {
    const p = R.page; if (process.env.DETAIL) await R.buka(`/admin/orders/pengiriman/${process.env.DETAIL}`);
    await R.ketuk(tb('Catat Pembayaran Ongkir')); await p.getByRole('button', { name: 'Tunai', exact: true }).click(); await R.jeda(500); await p.getByRole('button', { name: /^Catat Pembayaran/ }).last().click(); await p.getByText('Pembayaran tercatat').waitFor({ timeout: 20000 });
    await p.getByRole('button', { name: 'Selesai', exact: true }).click(); await R.jeda(1500); await R.teks(500, 'main');
  },
  s02: async (R) => {
    await pakaiTiruan(R, { print: [{ ...ROLL, is_default: true }] }, BC); await isi(R, kolom('Cari nama produk…'), 'Khimar Aisha'); await R.el('Dusty'); await lepas(R); await R.jeda(600);
    await R.segmen('02');
    await kl(R, R.nav('Akun'), 6, 'Akun', 'Akun', 'Akun Saya');
    const m = { css: 'main a', t: /^Pengaturan Print/ }; await gu(R, m, Y, 6, 'lalu', 550);
    await kl(R, m, 6, 'Print', 'Pengaturan Print', tambah);
    await so(R, [jenis('Barcode'), jenis('Surat Jalan'), jenis('Detail Tagihan')], 7, 'Jenis', 'Jenis Dokumen');
    for (const [k, w, t] of [[8, 'Barcode', 'Barcode'], [9, 'Label', 'Label Resi'], [10, 'Surat', 'Surat Jalan'], [11, 'Struk', 'Struk Kasir'], [12, 'Detail', 'Detail Tagihan']]) await so(R, jenis(t), k, w, t);
    await so(R, { t: /^Dipakai di:/ }, 13, 'Dipakai', 'Dipakai di', 5);
  },
  s03: async (R) => {
    if (!R.D) await pakaiTiruan(R, { print: [{ ...ROLL, is_default: true }] }, PP); await sambung(R, '03');
    await kl(R, jenis('Barcode'), 14, 'Barcode', 'Barcode'); await kl(R, tambah, 14, 'Tambah', 'Tambah Template', 'Template Baru');
    await kl(R, nm, 15, 'Nama', 'Nama Template'); await R.ketik('A4 tiga kolom', { k: 15, w: 'A4', per: .06 }); await lepas(R);
    const LK = [med('Lebar Kertas (mm)'), med('Tinggi Kertas (mm)')], LL = [med('Lebar Label (mm)'), med('Tinggi Label (mm)')];
    await gu(R, LL[0], Y, 16); await so(R, [...LK, ...LL], 16, 'isi', 'isi angkanya', 5);
    await so(R, LK, 17, 'Lebar', 'Lebar dan Tinggi Kertas', 5); await so(R, LL, 18, 'Lebar', 'Lebar dan Tinggi Label', 5);
    await so(R, med('Jumlah Kolom'), 19, 'Jumlah', 'Jumlah Kolom', 5); await so(R, med('Jarak Antar Label (mm)'), 20, 'Jarak', 'Jarak Antar Label', 5);
    await so(R, LK, 21, 'kertas', 'kertas A4', 5, 'A4'); await so(R, LL, 21, 'stikernya', 'stiker 64 × 34', 5, 'milimeter'); await so(R, med('Jumlah Kolom'), 21, 'tiga', 'tiga kolom', 5);
    const H = { t: '≈ 24 label / halaman' }; await gu(R, H, Y, 22, 0, 900); await so(R, H, 22, 'satu', '24 label', 5);
    await gu(R, LL[0], Y, 23, 0, 900); await so(R, [...LK, ...LL], 23, 'Samakan', 'ukuran kertas = ukuran label', 5);
    await isi(R, kot('Lebar Kertas (mm)'), '40'); await isi(R, kot('Tinggi Kertas (mm)'), '25'); await lepas(R); await di2(R, 24, 'kertas', 'kertas 40 × 25'); await so(R, LK, 24, 'kali', 'kertas 40 × 25', 5, '25');
    await isi(R, kot('Lebar Label (mm)'), '40'); await isi(R, kot('Tinggi Label (mm)'), '25'); await lepas(R); await di2(R, 24, 'label', 'label 40 × 25'); await so(R, LL, 24, 'kali#2', 'label 40 × 25', 5, '25#2');
    await isi(R, kot('Jumlah Kolom'), '1'); await lepas(R); await di2(R, 24, 'kolomnya', 'satu kolom'); await so(R, med('Jumlah Kolom'), 24, 'satu', 'kolomnya satu', 5, 0.2);
  },
  s04: async (R) => {
    await sambung(R, '04');
    for (const [t, v] of [['Lebar Kertas (mm)', '210'], ['Tinggi Kertas (mm)', '297'], ['Lebar Label (mm)', '64'], ['Tinggi Label (mm)', '34'], ['Jumlah Kolom', '3']]) await isi(R, kot(t), v);
    await lepas(R); await di2(R, 25, 0, 'kembali ke A4');
    const M = [med('Margin Atas (mm)'), med('Margin Kanan (mm)')], J = 'Margin Isi Label (mm)'; await gu(R, M[0], 400, 25, .25, 500);
    await so(R, { t: J, naik: 1 }, 25, 'Label', 'Margin Isi Label', 5); await so(R, M, 26, '0', 'biarkan 0', 5);
    const HP = tb('Harga produk'), KT = tb(/^Kode tempel \(/); await gu(R, HP, Y, 27);
    await so(R, HP, 27, 'Harga', 'Harga produk', 5, 'tidak'); await kl(R, HP, 27, 'centangnya', 'Harga produk');
    await so(R, { t: /^Matikan harga bila/ }, 28, 'dijual', 'matikan harga', 5);
    await so(R, KT, 29, 'Kode', 'Kode tempel', 5); const ket = { t: /^Kode tempel memberi/ }; await so(R, ket, 30, 'mulai', 'mulai dari 1', 5);
    await so(R, { css: 'main span', t: /^Andi 1/ }, 31, 'Andi', 'bagi tugas', 4);
    const q = { css: 'main input[type=range]', n: 0 }, f = { css: 'main input[type=range]', n: 1 }; await gu(R, q, Y, 32);
    await so(R, [{ t: /^Ukuran QR/ }, q], 32, 1.2, 'Ukuran QR', 5, 'QR'); await geserKe(R, q, 1.2); await di2(R, 32, 'kanan', 'QR lebih besar');
    await so(R, [{ t: /^Ukuran Huruf/ }, f], 33, 'Tulisannya', 'Ukuran Huruf', 5, 'Geser'); await geserKe(R, f, 1.2); await di2(R, 33, 'Ukuran', 'huruf lebih besar'); await so(R, [{ t: /^Ukuran Huruf/ }, f], 33, 'Huruf', 'Ukuran Huruf', 5);
  },
  s05: async (R) => {
    await sambung(R, '05'); const c = { css: 'main button', t: 'Cetak Contoh' }; await gu(R, c, Y, 34);
    await kl(R, c, 34, 'Contoh', 'Cetak Contoh', bukaCetak(R));
    await R.page.evaluate(() => __besarkan(1.45)); await stiker(R); await di2(R, 35, 'Tempelkan', 'di atas kertas stiker');
    await R.page.evaluate(() => __besarkan(1.45)); await stiker(R, 4, 5); await di2(R, 35, 'meleset', 'garisnya meleset');
    await kl(R, tutupCetak, 36, 'betulkan', 'kembali'); await R.page.evaluate(() => 0);
    await kl(R, c, 36, 'cetak', 'Cetak Contoh', async () => { await bukaCetak(R)(); await R.page.evaluate(() => __besarkan(1.45)); await stiker(R); await R.jeda(200); });
    await kl(R, tutupCetak, 37, 'Kalau', 'kembali'); await kl(R, { css: 'main button', t: 'Simpan' }, 37, 'Simpan', 'Simpan', diT('A4 tiga kolom', 'Pakai Ini'));
    await kl(R, diT('A4 tiga kolom', 'Pakai Ini'), 38, 'Ini', 'Pakai Ini', { css: 'main article', t: /^A4 tiga kolom Dipakai/ });
    await so(R, { t: 'Dipakai', naik: 0, dalam: kartuT('A4 tiga kolom') }, 39, 'Dipakai', 'Dipakai', 5); await so(R, diT('A4 tiga kolom', 'Duplikat'), 40, 'Duplikat', 'Duplikat');
  },
  s06: async (R) => {
    if (!R.D) await pakaiTiruan(R, { print: [A4, ROLL] }, PP); await sambung(R, '06'); if (await R.page.evaluate(() => scrollY > 4)) await R.gulir(0, 0, { k: 41, w: 0, ms: 450 });
    await kl(R, jenis('Label Resi'), 41, 'Label', 'Label Resi', 'Memakai bawaan sistem');
    await so(R, kt('Memakai bawaan sistem'), 42, 'ukurannya', 'bawaan 100 × 100 mm', 0);
    await kl(R, tambah, 43, 'Tambah', 'Tambah Template', async () => { await isi(R, nm, 'Label Resi 10 × 15'); await lepas(R); });
    await kl(R, tb(/^100 × 150/), 43, 'pilih', '100 × 150 mm');
    const M = [med('Margin Atas (mm)'), med('Margin Kanan (mm)')]; await gu(R, M[0], Y, 44); await so(R, { t: 'Margin Cetak (mm)', naik: 1 }, 44, 'Cetak', 'Margin Cetak', 5);
    const isian = [tb(/^Isi paket/), tb('Catatan pengiriman')], biaya = [tb(/^Berat total/), tb(/^Biaya ongkir/)]; await gu(R, isian[1], Y, 45);
    await so(R, { t: 'Bagian yang Dicetak' }, 45, 'centang', 'Bagian yang Dicetak', 5); await so(R, isian, 46, 'isi', 'empat centang', 5);
    await so(R, biaya, 47, 'Berat', 'berat dan ongkir', 5); await so(R, { t: /^Berat lalu ongkir/ }, 48, 'paket', 'hati-hati di dropship', 5);
    const c = tb('Contoh Alamat'); await gu(R, c, Y, 49, 0, 600); await so(R, [c, tb('Contoh Resi')], 49, .75, 'Contoh Alamat dan Contoh Resi', 4, 'Alamat'); await kl(R, c, 49, 'Resi', 'Contoh Alamat', bukaCetak(R));
  },
  s07: async (R) => {
    if (!R.D) await pakaiTiruan(R, { print: [A4, ROLL] }, PP); await sambung(R, '07'); if (await R.page.evaluate(() => !!document.getElementById('cetak'))) await R.ketuk(tutupCetak); await R.page.evaluate(() => scrollTo(0, 0)); await di2(R, 50, 0, 'Pengaturan Print');
    const mode = (t) => ({ css: 'main button[role=radio]', t: new RegExp(`^${t}`) }), km = kt(/^Mode Cetak Bawaan$/i);
    await kl(R, jenis('Surat Jalan'), 50, 'Jalan', 'Surat Jalan', mode('Printer Biasa')); await so(R, km, 50, 'pilih', 'Mode Cetak Bawaan', 0);
    await so(R, mode('Printer Biasa'), 51, 'Printer', 'Printer Biasa'); await so(R, mode('Printer Thermal'), 52, 'Printer', 'Printer Thermal'); await so(R, { t: /^Dipakai tombol/ }, 53, 'Waktu', 'bisa ganti waktu mencetak', 5);
    await gu(R, tambah, Y, 54, 0, 450); await kl(R, tambah, 54, 'Tambah', 'Tambah Template', async () => { await isi(R, nm, 'Surat Jalan A5'); await lepas(R); });
    await gu(R, tb('Kolom centang packer'), Y, 55, 0, 700); await so(R, [tb(/^Rincian tagihan/), tb(/^QR nomor paket/)], 55, 'rincian', 'isi surat jalan', 5);
    await so(R, tb('Kolom centang packer'), 56, 'Kolom', 'Kolom centang packer', 5); await so(R, tb(/^QR nomor paket/), 57, 'QR', 'QR nomor paket', 5);
    await R.foto('sj');
  },
  s08: async (R) => {
    if (!R.D) await pakaiTiruan(R, { print: [A4, ROLL] }, PP); await sambung(R, '08'); await R.buka(PP); await R.ketuk(jenis('Surat Jalan')); const th = jenis(/^Printer Thermal \(58/); await keY(R, th, 330); await di2(R, 59, 0, 'template surat jalan');
    await kl(R, th, 59, 'Thermal', 'Printer Thermal', { t: /^Struk surat jalan untuk/ }); await gu(R, tambah, Y, 59, 2.2, 350);
    await kl(R, tambah, 59, 'Template', 'Tambah Template', async () => { await isi(R, nm, 'Struk 80 mm'); await lepas(R); });
    const u = (n) => tb(`Struk Termal ${n} mm`); await gu(R, u(58), Y, 60, 0, 450); await so(R, [u(58), u(80)], 60, 'lebar', '58 atau 80 mm');
    const f = { css: 'main input[type=range]', n: 0 }; await so(R, [{ t: /^Ukuran Huruf/ }, f], 61, .3, 'Ukuran Huruf', 5, 'pudar'); await geserKe(R, f, 1.2); await di2(R, 61, 'Besarkan', 'huruf 120%'); await so(R, [{ t: /^Ukuran Huruf/ }, f], 61, 'Ukuran', 'Ukuran Huruf', 5);
    const br = (t) => ({ t, naik: 1 }), plus = (t) => ({ css: `button[aria-label="Tambah margin ${t}"]` }); await gu(R, br('Kanan'), Y, 62, 0, 500);
    await so(R, br('Kanan'), 62, 'kanan', 'Margin Kanan', 5, 'terpotong'); await kl(R, plus('kanan'), 62, 'Kanan#2', 'Tambah Margin Kanan');
    await so(R, br('Kiri'), 63, 'kiri', 'Margin Kiri', 5, 'terpotong'); await kl(R, plus('kiri'), 63, 'Kiri#2', 'Tambah Margin Kiri');
    const c = { css: 'main button', t: /^Cetak Contoh/ }, kd = { t: /^Pada kiriman dropship/ }; await gu(R, c, 440, 64, 0, 800); await kl(R, c, 64, 'Contoh', 'Cetak Contoh', bukaCetak(R)); await R.foto('th');
  },
  s09: async (R) => {
    if (!R.D) await pakaiTiruan(R, { print: [A4, ROLL] }, PP); await sambung(R, '09'); await R.buka(PP); await di2(R, 66, 0, 'Pengaturan Print');
    await kl(R, jenis('Struk Kasir'), 66, 'Kasir', 'Struk Kasir', { t: /^Struk penjualan di tempat/ }); await kl(R, tambah, 66, 'Pilihan', 'Tambah Template', async () => { await isi(R, nm, 'Struk kasir 80 mm'); await lepas(R); });
    await so(R, [tb('Struk Termal 58 mm'), tb('Struk Termal 80 mm')], 66, 'sama', 'pilihan kertas');
    const kop = { css: 'main textarea', n: 0 }, kaki = { css: 'main textarea', n: 1 }; await gu(R, kop, Y, 67, 0, 700); await kl(R, kop, 67, 'nama', 'Kop'); await R.ketik('Jl. Melati No. 12, Bandung', { k: 67, w: 'alamat', per: .05 }); await lepas(R);
    await so(R, kaki, 68, 'Kaki', 'Kaki'); 
    await gu(R, jenis('Detail Tagihan'), 236, 69, 0, 650); await kl(R, jenis('Detail Tagihan'), 69, 'Tagihan', 'Detail Tagihan', { t: 'Detail Tagihan (PDF)' }); await gu(R, tambah, Y, 69, 1.9, 450);
    await kl(R, tambah, 69, 'selalu', 'Tambah Template', async () => { await isi(R, nm, 'Tagihan A4'); await lepas(R); });
    const or = (t) => tb(new RegExp(`^${t} \\(`)); await gu(R, or('Landscape'), Y, 70, 0, 400); await so(R, or('Landscape'), 70, 'lebih', 'Landscape'); await so(R, or('Portrait'), 71, 'Portrait', 'Portrait');
    const z = { css: 'main input[type=range]', n: 0 }; await so(R, [{ t: /^Zoom Cetak/ }, z], 72, 'Zoom', 'Zoom Cetak', 5, 'Cetak'); await geserKe(R, z, 140); await di2(R, 72, 'membesarkan', 'zoom 140%'); await geserKe(R, z, 110); await di2(R, 72, 'mengecilkan', 'zoom 110%'); await so(R, [{ t: /^Zoom Cetak/ }, z], 72, 'seluruh', 'Zoom Cetak', 5);
    await geserKe(R, z, 125); const c = { css: 'main button', t: /^Lihat Contoh PDF/ }; await gu(R, c, Y, 73, 0, 650); await kl(R, c, 73, 'PDF', 'Lihat Contoh PDF', async () => { await R.el({ css: '#cetak img' }, 30000); await R.jeda(800); });
  },
  s10: async (R) => {
    await R.page.evaluate(() => { for (const k of Object.keys(localStorage)) if (/print|station|stasiun|thermal/i.test(k)) localStorage.removeItem(k); });
    await pakaiTiruan(R, { print: [A4, ROLL] }); R.D.jobs = LAMA_CETAK(R.D); await R.buka(PP); await sambung(R, '10'); await di2(R, 74, 0, 'Pengaturan Print');
    await so(R, jenis('Struk Kasir'), 74, 'kertas', 'kertas struk'); const tab = { t: 'Stasiun Cetak', naik: 'tombol' };
    await so(R, tab, 75, 'dikirim', 'Stasiun Cetak'); const J = { t: 'Jadikan perangkat ini Stasiun Cetak' }; await kl(R, tab, 76, 'Stasiun', 'Stasiun Cetak', J);
    await so(R, { t: /^Untuk PC Windows/ }, 77, 'PC', 'PC Windows', 5); const n = kolom('mis. PC Gudang'); await kl(R, n, 78, 'nama', 'nama stasiun'); await R.ketik('PC Gudang', { k: 78, w: 'PC', per: .08 }); await lepas(R);
    await kl(R, tb('Nyalakan Stasiun'), 78, 'Stasiun', 'Nyalakan Stasiun', { t: /^Menyala — menunggu/ });
    const cara = { css: 'summary', t: /^Cara menyiapkan/ }; await gu(R, cara, 300, 79, 0, 450); await kl(R, cara, 79, 'menyiapkan', 'Cara menyiapkan PC'); await so(R, { css: 'details ol' }, 79, 'lengkap', 'cara menyiapkan', 3);
    const ks = { css: 'button[role=radio]', t: /^Kirim ke Stasiun Cetak/ }; await R.gulir(0, 0, { k: 80, w: 0, ms: 600 }); await kl(R, ks, 80, 'Kirim', 'Kirim ke Stasiun Cetak');
    const tes = tb('Kirim Cetak Tes'); await gu(R, tes, Y, 81, 0, 500); await kl(R, tes, 81, 'Tes', 'Kirim Cetak Tes'); await so(R, { t: /^Menyala — menunggu/ }, 82, 'tetap', 'halaman tetap terbuka', 5);
    const br = { css: 'main li', t: /^Surat Jalan · Ratih/ }; await gu(R, br, Y, 83, 0, 800); await so(R, br, 83, 'menunggu', 'struk yang kedaluwarsa', 3); await so(R, { t: 'Cetak Ulang', naik: 'tombol', dalam: br }, 84, 'Cetak', 'Cetak Ulang');
  },
  s11: async (R) => {
    await pakaiTiruan(R, { print: [A4, ROLL] }, AKUN); await sambung(R, '11'); await R.buka(ST); await R.page.evaluate(() => scrollTo(0, 0)); await di2(R, 85, 0, 'Stasiun Cetak');
    await kl(R, R.nav('Akun'), 86, 'Akun', 'Akun', 'Akun Saya'); const m = { css: 'main a', t: /^Cetak Barcode/ }; await gu(R, m, Y, 86, 1.15, 550); await kl(R, m, 86, 'Barcode', 'Cetak Barcode', kolom('Cari nama produk…'));
    await kl(R, kolom('Cari nama produk…'), 87, 'Ketik', 'kolom pencarian'); await R.ketik('khimar aisha', { k: 87, w: .75, per: .07 }); await R.el('Dusty'); await lepas(R); await R.jeda(600); await R.diam({ k: 87, w: 1.8, label: 'Khimar Aisha', tempat: true });
    const st = kt('Hanya stok tersedia'), P = kt('Khimar Aisha'); await so(R, P, 88, 'hanya', 'stoknya masih ada', 0); await so(R, st, 89, 'Hilangkan', 'Hanya stok tersedia', 0);
    await kl(R, { css: 'button', t: 'Pilih semua' }, 90, 'semua', 'Pilih semua'); await so(R, P, 90, 'centang', 'warna yang dicentang', 0);
    const jml = (n) => ({ css: 'main input[inputmode], main input[type=number]', n }); await so(R, P, 91, 'labelnya', '10 label per warna', 0);
    await so(R, kolom('Cari nama produk…'), 92, 'cari', 'cari produk lain', 2);
    R.D.tanpaSku = 'KHMRK3'; await R.buka(BC); await isi(R, kolom('Cari nama produk…'), 'khimar aisha'); await R.el('Dusty'); await lepas(R); await R.jeda(600);
    await di2(R, 93, .2, 'contoh Tanpa SKU'); await so(R, { t: 'Tanpa SKU' }, 93, 'Tanpa', 'Tanpa SKU', 5); R.D.tanpaSku = null;
  },
  s12: async (R) => {
    if (!R.D) await pakaiTiruan(R, { print: [A4, ROLL] }, BC); await sambung(R, '12'); await R.buka(BC); await isi(R, kolom('Cari nama produk…'), 'khimar aisha'); await R.el('Dusty'); await lepas(R); await R.jeda(600); await R.ketuk({ css: 'button', t: 'Pilih semua' }); await di2(R, 94, 0, 'Khimar Aisha');
    const dalam = { css: '.fixed.inset-0' }; await kl(R, tb('Daftar'), 94, 'Daftar', 'Daftar', 'Daftar Cetak');
    await so(R, { css: '.fixed button', t: /^= ?Stok$/ }, 95, 'Stok', '= Stok'); await so(R, { css: '.fixed button', t: /^= ?1$/ }, 96, '1', '= 1');
    const pm = (n) => ({ css: `.fixed.inset-0 button[aria-label="${n}"]`, n: 0 }); await so(R, [pm('Kurangi jumlah'), pm('Tambah jumlah')], 97, 'Atur', 'plus dan minus', 3);
    await kl(R, { css: '.fixed.inset-0 button[aria-label^="Tutup"], .fixed.inset-0 header button', n: -1 }, 98, 'Tutup', 'tutup daftar', async () => R.jeda(500)); await so(R, { css: 'select' }, 98, 'pilih', 'pilih template', 2);
    await kl(R, tb('Cetak (30)'), 98, 'Cetak', 'Cetak (30)', bukaCetak(R)); await R.page.evaluate(() => __besarkan(.72, -50, 0)); await di2(R, 99, .25, 'dua lembar A4'); await soCetak(R, '.page', 99, '30', 'lembar pertama', { tepi: 2, w2: 'label' }); await soCetak(R, '.page', 99, 'dua', 'lembar kedua', { tepi: 2, n: 1 });
    await R.page.evaluate(() => __besarkan(2.6, 0, 0)); await di2(R, 100, 0, 'satu label'); await soCetak(R, '.l-text', 100, 'nama', 'nama dan warna', { w2: 'warna' }); await soCetak(R, '.l-qr', 100, 'SKU', 'QR dan SKU');
    await soCetak(R, '.label', 101, 'satu', 'satu label satu barang', { tepi: 0 }); await soCetak(R, '.l-qr', 102, 'Stok', 'dipakai juga di Stok Opname dan Kasir');
  },
};
