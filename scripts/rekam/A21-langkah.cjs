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
const NAMA = process.env.NAMA || 'Khimar Aisha';
module.exports = {
  lihat: async (R) => { for (const x of process.env.LIHAT.split(',')) { const i = x.indexOf('='); await R.buka(x.slice(i + 1)); await R.jeda(1500); await R.foto(`lihat-${x.slice(0, i)}`); await R.teks(+(process.env.N || 1500), 'main'); } },
  js: async (R) => { if (process.env.U) { await R.buka(process.env.U); await R.jeda(1500); } console.log(await R.page.evaluate(process.env.JS)); await R.foto('js'); },
  /** Potongan coba-coba di Node: KODE="await R.ketuk(...)". */
  node: async (R) => { if (process.env.U) { await R.buka(process.env.U); await R.jeda(1500); } await new Function('R', 'tb', 'kt', 'kolom', 'tap', 'isi', 'lepas', 'cek', 'FOTO', `return (async()=>{${process.env.KODE}})()`)(R, tb, kt, kolom, tap, isi, lepas, cek, FOTO); await R.foto('js'); await R.teks(+(process.env.N || 1200), process.env.S || 'main'); },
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

};
