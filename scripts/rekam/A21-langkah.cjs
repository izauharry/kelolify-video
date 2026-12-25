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
  // Tanpa tiruan, tombol Simpan mengubah toko contoh sungguhan (pernah terjadi 25 Des): langkah yang bersambung dijalankan dalam satu panggilan (s03 s04 s05).
  if (!R.D) throw Error('data tiruan belum dipasang');
  await R.segmen(n); const A = process.env.REEL, l = String(+n - 1).padStart(2, '0'), x = JSON.parse(fs.readFileSync(path.join(A, l, 'reel.json'), 'utf8')).butir.filter((b) => b.gambar || b.bingkai).at(-1);
  fs.copyFileSync(path.join(A, l, x.gambar ?? x.bingkai.at(-1)), path.join(A, n, '001.png'));
};
/** Potret keadaan yang nanti tidak bisa dibuka lagi, dipakai lewat `pasang` di potongan yang sama (pola A09). */
const simpanan = async (R, n, sorot) => { await R.foto(`simpan-${n}`); const k = []; for (const [d, tepi] of sorot) k.push(await R.kotak(d, tepi)); fs.writeFileSync(path.join(process.env.REEL, `simpan-${n}.json`), JSON.stringify(k)); };
const pasang = (R, seg, n, o) => { fs.copyFileSync(path.join(process.env.REEL, `simpan-${n}.png`), path.join(process.env.REEL, seg, `s-${n}.png`)); R.tambah({ jenis: 'diam', label: n, ...o, gambar: `s-${n}.png` }); return JSON.parse(fs.readFileSync(path.join(process.env.REEL, `simpan-${n}.json`), 'utf8')); };
/** Elemen di lembar yang sedang terbuka (halaman di belakangnya punya teks yang sama). */
const L = (t, naik = 0, n = 0) => ({ t, naik, n, dalam: { css: '.fixed.inset-0' } }), JADI = !!process.env.JADI;
const NAMA = process.env.NAMA || 'Khimar Aisha', tiruan = require('./A21-tiruan.cjs'), { A4, ROLL, T } = tiruan, RESI = T(3, 'shipping_label', 'Label Resi 10 × 15', { is_default: true, paper_width_mm: 100, paper_height_mm: 150, label_width_mm: 100, label_height_mm: 150, columns: 1, margin_top_mm: 5, margin_right_mm: 5, margin_bottom_mm: 5, margin_left_mm: 5 });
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
const SCAN = '/admin/orders/pengiriman/scan', RATIH = process.env.RATIH || '', ASET = path.join(__dirname, 'aset/A21');
const URL_SCAN = `/admin/orders/pengiriman/${RATIH}/scan`;
/** Antrean Scan Packing: paket Ratih + beberapa baris contoh (isi aslinya paket uji). */
const CONTOH = [['Salma', 'Kota Bandung', 6, 0], ['Nadia', 'Kota Bekasi', 4, 2], ['Farah', 'Kabupaten Sleman', 8, 0], ['Winda', 'Kota Surabaya', 3, 3]];
const antrean = (j) => { const a = Array.isArray(j) ? j : j.rows ?? j.items, r = a.find((x) => x.id === RATIH), lain = a.filter((x) => x.id !== RATIH).slice(0, 4); const baru = lain.map((x, i) => { const [n, k, q, s] = CONTOH[i]; return { ...x, resellerName: n, recipientName: n, city: k, required: q, scanned: s, extra: 0, complete: s === q, started: s > 0, lastScanAt: s ? new Date(Date.now() - 9e5).toISOString() : null, lastScanByName: s ? 'Sari Wijaya' : null, readyToShipAt: s === q ? new Date(Date.now() - 9e5).toISOString() : null }; }); const h = r ? [baru[0], r, ...baru.slice(1)] : baru; return Array.isArray(j) ? h : { ...j, [j.rows ? 'rows' : 'items']: h }; };
const kam = async (R, n, ms = 700) => { await R.page.evaluate((n) => __kam(n), n); await R.jeda(ms); };
/** Angkat label dulu (meja kosong), lalu arahkan ke label berikutnya: aplikasi menunggu label sebelumnya lepas dari kamera. */
const scan = async (R, n) => { await kam(R, 'meja', 2600); await kam(R, n, 1600); };
const siapScan = async (R, u = URL_SCAN) => { await pakaiTiruan(R, { print: [A4, ROLL, RESI], tulis: true, ubah: { admin_packing_queue: antrean } }); await tiruan.kamera(R.page, ASET); if (u) await R.buka(u); };
const lapis = (R, html) => R.page.evaluate((h) => { document.getElementById('lapis')?.remove(); if (!h) return; const d = document.createElement('div'); d.id = 'lapis'; d.style.cssText = 'position:fixed;inset:0;z-index:2147483600;font-family:Inter,Roboto,sans-serif'; d.innerHTML = h; document.body.appendChild(d); }, html);
const dataUrl = (f) => `data:image/jpeg;base64,${fs.readFileSync(path.join(ASET, f)).toString('base64')}`;
/** Sesudah Selesai & Kirim: Sedang Dikirim (143–144), potret tombol (145–146), potret Siap Kirim (147). */
const s18b = async (R) => {
  await daftar(R, 'dikirim', kp(RATIH)); await keY(R, kp(RATIH), 400); await di2(R, 143, 0, 'Sedang Dikirim'); await so(R, kp(RATIH), 143, 'Ratih', 'paket Ratih', 0); await so(R, di(RATIH, /^(No\. )?Resi/), 144, 'resinya', 'resi diisi belakangan', 5);
  const [k] = pasang(R, '18', 'kirim', { k: 145, w: 0, label: 'tombol Selesai & Kirim', tempat: true }); R.tambah({ jenis: 'sorot', label: 'Selesai & Kirim', k: 145, w: 'Tombolnya', kotak: k }); R.tambah({ jenis: 'sorot', label: 'jangan diklik dulu', k: 146, w: 'Jangan', kotak: k });
  const [s] = pasang(R, '18', 'siapkirim', { k: 147, w: 0, label: 'Siap Kirim', tempat: true }); R.tambah({ jenis: 'sorot', label: 'menunggu di Siap Kirim', k: 147, w: 'menunggu', kotak: s });
};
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
    await so(R, [{ t: /^Ukuran QR/ }, q], 32, 1.2, 'Ukuran QR', 5, 'QR'); await geserKe(R, q, 1.1); await di2(R, 32, 'kanan', 'QR lebih besar');
    await so(R, [{ t: /^Ukuran Huruf/ }, f], 33, 'Tulisannya', 'Ukuran Huruf', 5, 'Geser'); await geserKe(R, f, 1.1); await di2(R, 33, 'Ukuran', 'huruf lebih besar'); await so(R, [{ t: /^Ukuran Huruf/ }, f], 33, 'Huruf', 'Ukuran Huruf', 5);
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
    const c = { css: 'main button', t: /^Cetak Contoh/ }, kd = { t: /^Pada kiriman dropship/ }; await gu(R, c, 440, 64, 0, 800); await kl(R, c, 64, 'Contoh', 'Cetak Contoh', async () => { await bukaCetak(R)(); await R.page.evaluate(() => __besarkan(4, 0, 0)); await R.jeda(400); }); await R.foto('th'); await soCetak(R, '.ruler, [class*=ruler]', 64, 'garis', 'garis ukur');
    await R.ketuk(tutupCetak); await R.jeda(400); await keY(R, kd, 380); await di2(R, 65, 0, 'kiriman dropship'); await so(R, kd, 65, 'Logo', 'otomatis disembunyikan', 5);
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
    const cara = { css: 'summary', t: /^Cara menyiapkan/ }; await gu(R, cara, 300, 79, 0, 450); await kl(R, cara, 79, 'menyiapkan', 'Cara menyiapkan PC'); await so(R, { css: 'details ol li', n: 0 }, 79, 'lengkap', 'cara menyiapkan', 5);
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
  /** Potret label asli buatan aplikasi (satu per warna) untuk adegan kamera. Jalankan sesudah s12 selagi pratinjaunya terbuka. */
  siapLabel: async (R) => {
    await R.page.evaluate(() => __besarkan(2.4)); await R.jeda(400); const f = R.page.frameLocator('#cetak iframe');
    for (const [n, i] of [['dusty', 0], ['black', 10], ['navy', 20]]) await f.locator('.label').nth(i).screenshot({ path: path.join(ASET, `label-${n}.png`) });
  },
  s13: async (R) => {
    if (!R.D) await pakaiTiruan(R, { print: [A4, ROLL] }, AKUN); await sambung(R, '13'); await R.buka('/admin/orders/produksi/3d73c512-dd35-4038-ac20-a456d9f2d05c'); const B = R.btn('Barcode'); await R.el(B, 25000); await R.jeda(900); await di2(R, 103, 0, 'detail produksi');
    await so(R, { css: 'h1, main h2', n: 0 }, 104, 'detail', 'detail produksi', 5); const C = { css: '.fixed button', t: /^Cetak \d+ Label/ }; await kl(R, B, 104, 'Barcode', 'Barcode', C); await kl(R, C, 105, 0, 'Cetak 6 Label', bukaCetak(R)); await R.page.evaluate(() => __besarkan(2.6, 0, 0));
    await R.jeda(300); await di2(R, 105, 'labelnya', 'label barang PO'); await soCetak(R, '.l-reseller', 105, 'nama', 'nama pemesan');
    await R.buka('/admin/stok'); const c = kolom('Cari produk, varian, atau SKU…'); await isi(R, c, 'khimar aisha'); await R.el('Dusty', 25000); await lepas(R); await R.jeda(900); const i = { css: 'a[aria-label="Cetak barcode"]', n: 0 }; await keY(R, i, Y); await di2(R, 106, 0, 'halaman Stok'); await so(R, i, 106, 'Cetak', 'cetak barcode', 3);
  },
  s14: async (R) => {
    await siapScan(R, '/admin/stok'); await sambung(R, '14'); await kl(R, R.nav('Akun'), 108, 'Akun', 'Akun', 'Akun Saya');
    const m = { css: 'main a', t: /^Scan Packing/ }; await gu(R, m, Y, 108, 1.05, 500); const daf = { css: 'main li a', t: /Ratih/ };
    await kl(R, m, 108, 'Packing', 'Scan Packing', daf); await gu(R, { css: 'main ul' }, 470, 109, .3, 500); await so(R, { css: 'main p', t: /paket perlu dipacking/ }, 109, 'semua', 'paket yang belum dikirim', 5);
    const F = (t) => ({ css: 'main button', t }); await so(R, F('Perlu dipacking'), 110, 'Perlu', 'Perlu dipacking', 3); await kl(R, F('Lengkap'), 111, 'Lengkap', 'Lengkap');
    await R.ketuk(F('Perlu dipacking')); const s = kolom('Scan QR Surat Jalan / ketik no. pengiriman…'); await gu(R, s, Y, 112, 0, 500); await so(R, s, 112, 'scan', 'scan QR surat jalan', 2);
    const c = kolom('Cari no. pengiriman / nama reseller / kota…'); await gu(R, c, 300, 113, 0, 450); await kl(R, c, 113, 'Cari', 'Cari namanya'); await R.ketik('ratih', { k: 113, w: 'namanya', per: .07 }); await lepas(R);
    await so(R, daf, 113, 'klik', 'paket Ratih', 0);
    await daftar(R, 'dikemas', kp(RATIH)); await keY(R, di(RATIH, /^Scan Packing|^Packing/), Y); await R.diam({ k: 114, w: .15, label: 'halaman Pengiriman' }); await so(R, di(RATIH, /^Scan Packing|^Packing/, 'tombol'), 114, 'tombolnya', 'Scan Packing');
    await R.buka(URL_SCAN); await R.el('Kamera'); await R.jeda(700); await R.diam({ k: 115, w: .2, label: 'paket Ratih' }); await so(R, kt(/^#/), 115, 'Ratih', 'paket Ratih', 0, 'Ratih');
    const b = (t) => ({ css: 'main li', t: new RegExp(t) }); await gu(R, b('Dusty'), 400, 115, 'Isinya', 400); await so(R, [b('Dusty'), b('Black')], 115, 'Dusty', 'isi paket', 3);
  },
  s15: async (R) => {
    if (!R.D) await siapScan(R); await sambung(R, '15'); await R.gulir(0, 0, { k: 116, w: 0, ms: 350 }); await kam(R, 'meja', 100); const K = { css: '.fixed.inset-0' };
    await kl(R, tb('Kamera'), 116, 'Kamera', 'Kamera', async () => { await R.el('Arahkan ke QR label'); await R.jeda(1500); });
    const inp = kolom('Scan label / ketik SKU lalu Enter…'), X = { css: '.fixed button[aria-label="Tutup kamera"]', n: -1 }; await R.ketuk(X); await di2(R, 117, 0, 'tanpa kamera'); await so(R, inp, 117, 'scanner', 'langsung scan', 3);
    await R.ketuk(tb('Kamera')); await R.jeda(1200); await di2(R, 118, 0, 'kamera'); await scan(R, 'dusty'); await R.foto('kam1'); await di2(R, 118, 'masuk', 'Dusty pertama'); await R.teks(400, '.fixed.inset-0');
    const U = { css: '.fixed.inset-0 [role=status]' }; await so(R, U, 118, 'Tulisannya', '1 dari 2 pcs', 3);
    await kam(R, 'meja', 2600); await di2(R, 119, 0, 'angkat label'); await kam(R, 'dusty2', 1600); await di2(R, 119, 'kedua', 'Dusty kedua'); await so(R, U, 119, 'Satu', 'Dusty kedua', 3);
    await scan(R, 'navy'); await di2(R, 120, 'Navy', 'Navy'); await so(R, U, 121, 'peringatan', 'Bukan isi paket ini', 3);
    await scan(R, 'dusty'); await di2(R, 122, 'di-scan', 'Dusty lagi'); await so(R, U, 122, 'Sudah', 'Sudah lengkap', 3); await so(R, U, 123, 'kelebihan', 'kelebihan ketahuan', 3);
    await kl(R, X, 124, 0, 'tutup kamera', async () => R.jeda(600)); const T = { css: 'main button', t: 'Tersinkron' }; await so(R, T, 124, 'Tersinkron', 'Tersinkron', 4);
    await R.page.evaluate(() => { Object.defineProperty(navigator, 'onLine', { configurable: true, get: () => false }); dispatchEvent(new Event('offline')); }); await R.jeda(300); await di2(R, 125, 'putus', 'internet putus'); await so(R, { t: /^Jaringan putus/ }, 125, 'Jangan', 'jangan tutup halaman', 4);
    await R.page.evaluate(() => { Object.defineProperty(navigator, 'onLine', { configurable: true, get: () => true }); dispatchEvent(new Event('online')); }); await R.jeda(900); await di2(R, 125, 'sampai', 'tersambung lagi'); await so(R, T, 125, 'Tersinkron', 'Tersinkron', 4);
  },
  /** Kosongkan hasil scan paket Ratih supaya potongan 15–17 bisa direkam ulang (hanya sebelum Selesai & Kirim). */
  siapReset: async (R) => {
    await R.buka(URL_SCAN); await R.el('Kamera', 25000); await R.jeda(800); await R.ketuk(tb('Reset scan paket')); await R.jeda(900); await R.foto('reset'); await R.ketuk({ css: '.fixed button', t: /^Ya, reset/ }); await R.jeda(3000); console.log('ketik manual', await R.page.evaluate(() => { const c = document.querySelector('main label input[type=checkbox]'); if (c.checked) c.click(); return c.checked; })); await R.jeda(600); await R.teks(200, 'main');
  },
  /** Hapus foto dan batalkan scan Black supaya potongan 17 bisa direkam ulang. */
  siapUlang17: async (R) => {
    await R.buka(URL_SCAN); await R.el('Kamera', 25000); await R.jeda(2500); await R.page.evaluate(() => { window.confirm = () => true; }); const x = await R.page.$('main section button[aria-label*="apus"], main button[aria-label*="apus foto"]'); console.log('foto', !!x); if (x) { await x.scrollIntoViewIfNeeded(); await x.tap(); await R.jeda(3500); }
    await R.ketuk(tb('Batalkan')); await R.jeda(900); if (await R.page.evaluate(() => /Ya, batalkan/.test(document.body.innerText))) await R.ketuk(tb('Ya, batalkan')); await R.jeda(3500); console.log(await R.page.evaluate(() => document.body.innerText.match(/\d\s*\/ 3 pcs terscan|\d\/5/g)));
  },
  s16: async (R) => {
    if (!R.D) await siapScan(R); await sambung(R, '16'); await R.page.evaluate(() => scrollTo(0, 0)); const hit = { css: 'main p', t: /pcs terscan$/ };
    await kl(R, tb('Batalkan'), 126, 'Batalkan', 'Batalkan', async () => { await R.el('Scan dibatalkan'); await R.jeda(700); }); await so(R, hit, 126, 'hitungannya', 'hitungan berkurang', 5);
    const rs = tb('Reset scan paket'); await gu(R, rs, 440, 127, 0, 900); await so(R, rs, 127, 'Reset', 'Reset scan paket');
    const kt2 = tb(/^Ketik manual/), inp = kolom('Scan label / ketik SKU lalu Enter…'); await gu(R, kt2, 440, 128, 0, 800); await kl(R, kt2, 128, 'Ketik', 'Ketik manual');
    await kl(R, inp, 128, 'ketik#2', 'ketik SKU'); await R.ketik('KHMRK1', { k: 128, w: 'SKU', per: .1 }); await R.page.keyboard.press('Enter'); await R.jeda(3500); await lepas(R); await di2(R, 128, 'bawah', 'SKU masuk');
    await R.ketuk(kt2); const ql = tb('Cetak Label QR'); await gu(R, ql, Y, 129, 0, 500); await kl(R, ql, 129, 'Cetak', 'Cetak Label QR', { css: '[role=dialog]' }); await R.jeda(600);
    await so(R, { css: '[role=dialog] li', t: /Black/ }, 130, 'otomatis', 'yang belum di-scan', 3);
    // Contoh barang tanpa SKU dan barang yang belum datang: hanya di jawaban yang dibaca layar ini.
    R.D.ubah.admin_packing_state = (j) => { const b = j.items.find((x) => /Black/.test(x.variantName)); if (b) { b.sku = null; delete b.lineKey; } return j; }; await R.buka(URL_SCAN); const cm = tb('Centang manual 1 pcs'); await R.el(cm); await keY(R, cm, Y); await di2(R, 131, 0, 'barang tanpa SKU');
    await so(R, { t: /tanpa SKU$/ }, 131, 'tanpa', 'tanpa SKU', 4, 'SKU'); await so(R, cm, 131, 'Centang', 'Centang manual');
    R.D.ubah.admin_packing_state = (j) => { j.waiting = [{ orderItemId: 'a21', productId: null, productName: 'Gamis Nayra', isManual: false, variantName: 'Mocca / M', qty: 1 }]; j.summary = { ...j.summary, waitingPcs: 1 }; return j; }; await R.buka(URL_SCAN); const mb = kt(/^Menunggu barang/); await R.el(mb); await keY(R, mb, Y); await di2(R, 132, 0, 'Menunggu barang');
    await so(R, mb, 132, 'Menunggu', 'Menunggu barang', 0); await so(R, { t: /^Belum ada di gudang/ }, 133, 'belum', 'belum bisa dikirim', 5); delete R.D.ubah.admin_packing_state;
  },
  s17: async (R) => {
    if (!R.D) await siapScan(R, null); await sambung(R, '17'); await R.buka(URL_SCAN); await kam(R, 'meja', 100); await R.ketuk(tb('Kamera')); await R.jeda(1500); await di2(R, 134, 0, 'kamera'); await scan(R, 'black'); await di2(R, 134, 'Black', 'Black masuk'); await R.foto('kam2');
    await R.ketuk({ css: '.fixed button[aria-label="Tutup kamera"]', n: -1 }); await R.page.evaluate(() => scrollTo(0, 0)); await R.jeda(900); await di2(R, 134, 'muncul', 'Paket lengkap'); const FI = tb('Foto Isi Paket'); await so(R, { css: 'main p', t: /^Paket lengkap|lengkap ✓/ }, 134, 'Paket', 'Paket lengkap', 5);
    const pf = R.page.waitForEvent('filechooser', { timeout: 20000 }); let ch; await kl(R, FI, 135, 'Foto', 'Foto Isi Paket', async () => { ch = await pf; await lapis(R, `<div style="position:absolute;inset:0;background:#000"></div><img src="${dataUrl('dus34.jpg')}" style="position:absolute;left:0;top:170px;width:390px"><i id="rana" style="position:absolute;left:159px;top:690px;width:72px;height:72px;border-radius:50%;background:#fff;box-shadow:0 0 0 5px #000,0 0 0 8px #fff"></i>`); await R.jeda(300); });
    await di2(R, 136, 0, 'foto isi dus'); await so(R, { css: '#lapis img' }, 136, 'dilewati', 'foto isi dus', -8); await kl(R, { css: '#rana' }, 136, 'fotonya', 'jepret', async () => { await ch.setFiles({ name: 'isi-paket.jpg', mimeType: 'image/jpeg', buffer: fs.readFileSync(path.join(ASET, 'dus34.jpg')) }); await lapis(R, ''); await R.el({ t: '1/5' }, 40000); await R.jeda(1500); await keY(R, { t: '1/5' }, 300); });
    await so(R, { t: '1/5' }, 137, 'sampai', 'maksimal 5 foto', 5); await R.teks(2500, 'main'); await so(R, { css: 'main section img, main figure img, main img', n: -1 }, 138, 'melihat', 'foto isi paket', 2);
    await so(R, { css: 'main p, main span, main figcaption', t: /^\d+ \w+ \d\d\.\d\d · / }, 139, 'terhapus', 'tanggal foto', 5);
    await R.gulir(0, 0, { k: 140, w: 0, ms: 500 }); await kl(R, tb('Cetak Label Resi'), 140, 'Label', 'Cetak Label Resi', bukaCetak(R)); await R.foto('resi'); await R.diam({ k: 141, w: 0, label: 'label resi', tempat: true });
  },
  s18: async (R) => {
    if (!process.env.YA) throw Error('Selesai & Kirim hanya sekali: jalankan dengan YA=1');
    // Potret Siap Kirim diambil selagi paket Ratih masih menunggu di sana (dipakai kalimat 147).
    if (!R.D) await siapScan(R, null); await daftar(R, 'siap-kirim', kp(RATIH)); await keY(R, kp(RATIH), 400); await simpanan(R, 'siapkirim', [[kp(RATIH), 0]]);
    await sambung(R, '18'); await R.buka(URL_SCAN); const SK = { css: 'main button', t: /^Selesai & Kirim/, n: 0 }; await R.el(SK, 25000); await R.jeda(900); await di2(R, 142, 0, 'paket lengkap'); await simpanan(R, 'kirim', [[SK, 4]]);
    await kl(R, SK, 142, 'Selesai', 'Selesai & Kirim', async () => { await R.jeda(6000); await R.foto('sesudah-kirim'); }); await R.teks(500, 'main'); await s18b(R);
  },
  /** Potret ulang Sedang Dikirim (potongan 18, gambar 4–6) tanpa menekan Selesai & Kirim lagi: salin 18c ke 18. */
  s18c: async (R) => { await siapScan(R, null); await R.segmen('18c'); await daftar(R, 'dikirim', kp(RATIH)); await keY(R, kp(RATIH), 400); await di2(R, 143, 0, 'Sedang Dikirim'); await so(R, kp(RATIH), 143, 'Ratih', 'paket Ratih', 0); await so(R, di(RATIH, /^(No\. )?Resi/), 144, 'resinya', 'resi diisi belakangan', 5); },
  s19: async (R) => {
    if (!R.D) await siapScan(R, null); /* riwayat hanya scan yang berlaku: percobaan rekam yang dibatalkan tidak ikut tampil */ R.D.ubah.admin_packing_state = (j) => { const x = new Set(j.events.map((e) => e.undoOfScanId).filter(Boolean)); j.events = j.events.filter((e) => e.qty > 0 && !x.has(e.scanId)); return j; }; await sambung(R, '19'); await daftar(R, 'dikirim', kp(RATIH)); await keY(R, kp(RATIH), 400); await di2(R, 148, 0, 'Sedang Dikirim'); await so(R, kp(RATIH), 148, 'Ratih', 'paket Ratih', 0);
    const li = { t: /^Buka Scan Packing · jam/ }; await kl(R, di(RATIH, 'Detail', 'tombol'), 149, 'Detail', 'Detail', li); await gu(R, li, Y, 149, 'lalu', 450); const RW = { css: 'main button', t: /^Riwayat scan/ };
    await kl(R, li, 149, 'Buka#2', 'Buka Scan Packing', RW); await gu(R, RW, 300, 150, 0, 450); await kl(R, RW, 150, 'Riwayat', 'Riwayat scan'); const br = { css: 'main ul li', t: /KHMRK\d/ };
    await so(R, { ...br, n: -1 }, 150, 'jam', 'jam dan nama admin', 3); const ft = { css: 'main section img, main figure img, main img', n: -1 }; await gu(R, ft, Y, 151, 0, 500); await so(R, ft, 151, 'foto', 'foto isi paket', 3); await so(R, RW, 152, 'scan', 'hasil scan', 3);
  },
  s20: async (R) => {
    const AM = '/admin/settings/admin-management', tab = (t) => ({ css: '.sticky button', t }), iz = (t) => ({ css: 'button[role=switch]', t: new RegExp(`^${t}`) }); R.D = await require('./A15-tiruan.cjs')(R.page, {}); await sambung(R, '20'); await R.buka(AM); await R.jeda(800); await di2(R, 153, 0, 'Manajemen Admin');
    await kl(R, tab('Perizinan Admin'), 153, 'membuka', 'Perizinan Admin', 'Andi Pratama'); const b = { css: 'section button', t: /Andi Pratama/ }; await kl(R, b, 154, 0, 'Andi Pratama', iz('Scan packing')); await gu(R, iz('Scan packing'), Y, 154, 'Admin', 400);
    await so(R, iz('Scan packing'), 154, 'Scan', 'Scan packing pengiriman', 0); await so(R, iz('Cetak dokumen'), 155, 'Cetak', 'Cetak dokumen pesanan', 0);
    const [m] = pasang(R, '20', 'menu', { k: 156, w: 0, label: 'menu Scan Packing', tempat: true }); R.tambah({ jenis: 'sorot', label: 'Scan Packing', k: 156, w: 'menu', kotak: m });
  },
  /** Potret menu Akun untuk kalimat 156; jalankan sebelum s20. */
  siapMenu: async (R) => { await pakaiTiruan(R, { print: [A4, ROLL] }, AKUN); const m = { css: 'main a', t: /^Scan Packing/ }; await R.el(m); await keY(R, m, Y); await simpanan(R, 'menu', [[m, 0]]); },
  /** Rangkuman: potret layar yang sudah direkam di potongan lain (tanpa membuka toko lagi) dan foto dus. */
  s21: async (R) => {
    R.D ??= {}; /* hanya menyalin potret, tidak menyentuh toko */ await sambung(R, '21'); const dari = (n, i, o) => { const f = path.join(process.env.REEL, n), x = JSON.parse(fs.readFileSync(path.join(f, 'reel.json'), 'utf8')).butir.find((b) => b.label === i && (b.gambar || b.bingkai)); if (!x) throw Error(`potongan ${n}: "${i}" tidak ada`); const g = x.gambar ?? x.bingkai.at(-1); fs.copyFileSync(path.join(f, g), path.join(process.env.REEL, '21', `r-${n}-${g}`)); R.tambah({ jenis: 'diam', label: i, ...o, tempat: true, gambar: `r-${n}-${g}` }); };
    dari('05', 'di atas kertas stiker', { k: 158, w: 0 }); dari('12', 'satu label', { k: 159, w: 0 }); dari('14', 'paket Ratih', { k: 160, w: 0 }); dari('15', 'Dusty pertama', { k: 160, w: 'lalu' }); dari('17', 'foto isi dus', { k: 161, w: 0 }); dari('17', 'label resi', { k: 161, w: 'tempel' }); dari('18', 'Sedang Dikirim', { k: 161, w: 'kirim' }); dari('11', 'Khimar Aisha', { k: 162, w: 0 });
  },
  /** Pembuka: foto dus, layar scan, label, dan produk contoh; direkam terakhir (memakai potongan 12 dan 15), berakhir di layar awal potongan 02. */
  s01: async (R) => {
    await pakaiTiruan(R, { print: [A4, ROLL] }, BC); await isi(R, kolom('Cari nama produk…'), 'Khimar Aisha'); await R.el('Dusty'); await lepas(R); await R.jeda(600); await R.segmen('01'); const A = process.env.REEL, ambil = (n, i, k, w) => { const x = JSON.parse(fs.readFileSync(path.join(A, n, 'reel.json'), 'utf8')).butir.find((b) => b.label === i && (b.gambar || b.bingkai)), g = x.gambar ?? x.bingkai.at(-1); fs.copyFileSync(path.join(A, n, g), path.join(A, '01', `r-${n}-${g}`)); R.tambah({ jenis: 'diam', label: i, k, w, tempat: true, gambar: `r-${n}-${g}` }); };
    const F = `<div style="position:absolute;inset:0;background:url(${dataUrl('dus34.jpg')}) center/cover"></div>`; await lapis(R, F); await R.jeda(400); await di2(R, 1, 0, 'isi dus');
    ambil('14', 'halaman Pengiriman', 2, 0); ambil('12', 'satu label', 3, 0); ambil('15', 'Dusty pertama', 3, 'di-scan'); ambil('12', 'dua lembar A4', 4, 0); ambil('17', 'label resi', 4, 'sampai');
    await lapis(R, ''); await R.jeda(300); await di2(R, 5, 0, 'Khimar Aisha'); await so(R, kt('Khimar Aisha'), 5, 'Dusty', 'tiga warna', 0);
  },
};
