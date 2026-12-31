/**
 * Langkah rekam A16 (dijalankan reel.cjs). `sNN` = potongan langkah NN di kamera, `siap…` = di luar kamera. k = nomor kalimat, w = kata.
 * Klik bertanda (*) mengubah data khusus video di toko contoh dan hanya bisa direkam sekali.
 */
const fs = require('fs'), path = require('path');
const FOTO = (n) => path.join(__dirname, 'aset/A16', n);
const tb = (t, n = 0) => ({ t, naik: 'tombol', n }), kt = (t, n = 0) => ({ t, naik: 'kartu', n });
const kolom = (p, n = 0) => ({ css: `input[placeholder="${p}"]`, n });
const tap = async (R, d, ms = 300) => { const e = await R.el(d); await e.scrollIntoViewIfNeeded(); await e.tap(); await R.jeda(ms); };
const isi = async (R, d, v) => { await (await R.el(d)).evaluate((e) => { e.focus(); e.select?.(); }); await R.page.keyboard.press('Backspace'); await R.page.keyboard.type(v); await R.jeda(150); };
const lepas = (R) => R.page.evaluate(() => document.activeElement?.blur());
const cek = (R, n) => R.foto(`cek-${n}`);
const D = (id) => `/admin/orders/pengiriman/${id}`, LIST = (s) => `/admin/orders?tab=pengiriman&sub=${s}`;
const SINTA = 'f75e2fd2-2047-42a2-88a1-a56f4a02ec00', WATI = '4b3c4107-c991-477a-b3e4-1dd3c5d09379';
const INTAN = '33886569-7b07-4ae6-90ff-09ab767966f4', SALWA = '7c405627-d17f-4dc3-99e7-9c4457891430', INTAN1 = '5ee6d50d-88b9-47d1-b4aa-080bd942ac76', INTAN2 = '3cb55cba-db1c-4048-b9ee-9e2cce444465', FIRA = '2c8a3efd-c7d6-4a9f-9869-dcd1f43b9c10', BELLA = 'ebe69956-446d-40a7-9cb5-86bf46bc99f3';
/** Kartu paket di daftar (nomor kirim 8 huruf) dan elemen di dalamnya. */
const kp = (id) => ({ t: new RegExp(`^No\\. Kirim: ?#${id.slice(0, 8)}`, 'i'), naik: 'kartu' }), di = (id, t, naik = 0) => ({ t, dalam: kp(id), naik });
const sub = (t) => ({ css: 'main button', t }), RL = tb(/^Ready Lengkap/), BR = { css: 'main button', t: /^Belum Ready/ }, cari = { css: 'main input[placeholder^="Cari nama, no. HP"]' };
const keY = async (R, d, y) => { await (await R.el(d)).evaluate((e, y) => { const b = e.getBoundingClientRect(); scrollTo(0, scrollY + b.top + b.height / 2 - y); }, y); await R.jeda(250); };
const ada = (R, d, ms = 1200) => async () => { await R.el(d, 30000); await R.jeda(ms); };
const hilang = (R, re) => async () => { await R.page.waitForFunction((s) => !new RegExp(s).test(document.body.innerText), re, { timeout: 40000 }); await R.jeda(1500); };
const buka = async (R, u, d) => { await R.buka(u); await R.el(d, 25000); await R.jeda(1200); await R.tenang(); };
const tampil = (R, v) => R.page.evaluate((v) => (v ? localStorage.setItem('a16tampil', v) : localStorage.removeItem('a16tampil')), v);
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
/** Halaman label 10 × 10: di layar diberi latar abu supaya terlihat sebagai selembar label; nomor toko disamarkan. */
const rapiLabel = async (p) => { await p.addStyleTag({ content: 'body{background:#e9e9ec!important;min-height:100vh}.label{background:#fff;width:366px!important;height:366px;max-width:none!important;margin:70px auto 0!important;padding:16px;box-shadow:0 6px 22px rgba(0,0,0,.18)}' }); await p.evaluate(() => { document.querySelectorAll('.label p').forEach((e) => { const s = e.innerHTML.replace(/\b0\d{5,}(\d{4})\b/g, '08xx-xxxx-$1'); if (s !== e.innerHTML) e.innerHTML = s; }); }); };
module.exports = {
  lihat: async (R) => { for (const x of process.env.LIHAT.split(',')) { const i = x.indexOf('='); await R.buka(x.slice(i + 1)); await R.jeda(1500); await R.foto(`lihat-${x.slice(0, i)}`); await R.teks(+(process.env.N || 1500), 'main'); } },
  js: async (R) => { if (process.env.U) { await R.buka(process.env.U); await R.jeda(1500); } console.log(await R.page.evaluate(process.env.JS)); await R.foto('js'); },
  /** Potongan coba-coba di Node: KODE="await R.ketuk(...)". */
  node: async (R) => { if (process.env.U) { await R.buka(process.env.U); await R.jeda(1500); } await new Function('R', 'tb', 'kt', 'kolom', 'tap', 'isi', 'lepas', 'cek', 'FOTO', `return (async()=>{${process.env.KODE}})()`)(R, tb, kt, kolom, tap, isi, lepas, cek, FOTO); await R.foto('js'); await R.teks(+(process.env.N || 1200), process.env.S || 'main'); },
  /** (*) Pelanggan contoh, nomor fiktif 08990000122434 dan …435. */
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
      await R.ketuk({ t: 'Buat Pesanan', naik: 'tombol' }); await R.jeda(1500); await R.ketuk({ css: 'button', t: /^Khimar Nara/ }); await R.jeda(800);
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

  // 1. Kenalan (k1–k11): tab Pengiriman dan lima bagiannya.
  s01: async (R) => {
    await tampil(R, '609A9C39'); await daftar(R, 'dikemas', kp(SALWA), /^Orderan Saya/); await R.segmen('01');
    await R.gulir(520, 0, { k: 1, w: 'Paket', ms: 1700 }); await R.gulir(0, 0, { k: 2, w: 0.1, ms: 900 });
    await R.sorot(tb('Pengiriman'), { k: 2, w: 'yaitu', w2: -0.05, nama: 'Pengiriman', tepi: -2 });
    await R.buka('/admin/products'); await R.jeda(1500); await R.diam({ k: 3, w: 0, label: 'Produk' });
    await R.klik(R.nav('Keep & Kirim'), { k: 3, w: 'Keep', nama: 'Keep & Kirim', muat: ada(R, tb('Pengiriman'), 3000) });
    await R.klik(tb('Pengiriman'), { k: 3, w: 'Pengiriman.', nama: 'Pengiriman', muat: ada(R, kp(SALWA), 1500) }); await cek(R, '1a');
    await R.sorot([sub('Dikemas'), sub('Sedang Dikirim')], { k: 4, w: 'lima', w2: -0.05, nama: 'lima bagian', tepi: 5 });
    await R.sorot(sub('Dikemas'), { k: 5, w: 'Dikemas', w2: -0.05, nama: 'Dikemas', tepi: 4 });
    await R.klik(sub('Siap Kirim'), { k: 6, w: 'Kirim', nama: 'Siap Kirim', muat: ada(R, tb('Rekap Produk'), 2500) });
    await R.klik(sub('Sedang Dikirim'), { k: 7, w: 'Dikirim', nama: 'Sedang Dikirim', muat: ada(R, tb('Ekspor Excel'), 2500) });
    await R.gulir(sub('Terkirim'), -1, { k: 8, w: 0, ms: 300 });
    await R.klik(sub('Terkirim'), { k: 8, w: 'Terkirim', nama: 'Terkirim', muat: ada(R, { t: /^Diterima: / }, 2000) });
    await R.gulir(sub('Tertinggal'), -1, { k: 9, w: 0, ms: 300 });
    await R.klik(sub('Tertinggal'), { k: 9, w: 'Tertinggal', nama: 'Tertinggal', muat: ada(R, { t: /sudah dibayar tapi belum masuk/ }, 2000) }); await cek(R, '1b');
    await R.sorot(tb(/^Orderan Saya/), { k: 10, w: 'Orderan', w2: -0.05, nama: 'Orderan Saya', tepi: 1 });
    await R.klik(tb('Semua Orderan'), { k: 11, w: 'Semua', nama: 'Semua Orderan', muat: ada(R, { t: /sudah dibayar tapi belum masuk/ }, 2500) }); await cek(R, '1c'); await tampil(R);
  },
  // 2. Baca kartu (k12–k22).
  s02: async (R) => {
    const WINA = 'A84B9C3C', DESI = '5DCAEADB', RIKA = '2B500AC6';
    await tampil(R); await daftar(R, 'tertinggal', { t: /sudah dibayar tapi belum masuk/ }); await (await R.el(sub('Tertinggal'))).evaluate((e) => { window.__siapGeser(e, -1); window.__posisi(1); }); await sambung(R, '02');
    await R.gulir(sub('Dikemas'), -1, { k: 12, w: 'mulai', ms: 350 });
    await R.klik(sub('Dikemas'), { k: 12, w: 'Dikemas.', nama: 'Dikemas', muat: ada(R, kp(SALWA), 2000) });
    await R.sorot([RL, BR], { k: 12, w: 'dibagi', w2: -0.05, nama: 'Ready Lengkap dan Belum Ready', tepi: 4 });
    await R.sorot(RL, { k: 13, w: 'Ready', w2: -0.05, nama: 'Ready Lengkap', tepi: 3 });
    await R.klik(BR, { k: 14, w: 'Ready', nama: 'Belum Ready', muat: ada(R, kp(RIKA), 1500) }); await cek(R, '2a');
    await R.ketuk(RL); await R.el(kp(SALWA)); await R.jeda(1000); await R.diam({ k: 15, w: 0.1, tempat: true, label: 'Ready Lengkap' });
    await R.gulir(kp(SALWA), 420, { k: 15, w: 0.4, ms: 650 }); await R.sorot(kp(SALWA), { k: 15, w: 'satu#2', w2: -0.05, nama: 'paket Salwa', tepi: 1 });
    await R.sorot(di(SALWA, /^No\. Kirim/), { k: 16, w: 'nomor', w2: 'kirim,', nama: 'No. Kirim', tepi: 4 });
    await R.sorot(di(SALWA, /^Khimar Nara — Black/), { k: 16, w: 'isi', w2: 'paket,', nama: 'isi paket', tepi: 3 });
    await R.sorot([di(SALWA, /^Tujuan/), di(SALWA, /^Berat/)], { k: 16, w: 'tujuan,', w2: -0.05, nama: 'tujuan, ongkir, berat', tepi: 4 }); await cek(R, '2b');
    const lb = (id, t) => di(id, t);
    await R.sorot(lb(SALWA, 'Atur Ongkir'), { k: 17, w: 'Label', w2: -0.05, nama: 'label', tepi: 5 });
    await R.sorot(lb(SALWA, 'Atur Ongkir'), { k: 18, w: 'Atur', w2: -0.05, nama: 'Atur Ongkir', tepi: 5 });
    await R.gulir(kp(WINA), 430, { k: 19, w: 0, ms: 900 }); await R.sorot(lb(WINA, 'Menunggu Bayar Ongkir'), { k: 19, w: 'Ongkir', w2: -0.05, nama: 'Menunggu Bayar Ongkir', tepi: 5 }); await cek(R, '2c');
    await R.gulir(kp(INTAN2), 430, { k: 20, w: 0, ms: 900 }); await R.sorot(lb(INTAN2, 'Siap Packing'), { k: 20, w: 'Packing', w2: -0.05, nama: 'Siap Packing', tepi: 5 });
    await R.gulir(kp(DESI), 430, { k: 21, w: 0, ms: 900 }); await R.sorot(lb(DESI, /Piutang$/), { k: 21, w: 'Piutang,', w2: -0.05, nama: 'Piutang', tepi: 5 }); await cek(R, '2d');
    await R.gulir(0, 0, { k: 22, w: 0, ms: 550 }); await R.klik(BR, { k: 22, w: 'Ready,', nama: 'Belum Ready', muat: ada(R, kp(RIKA), 1500) });
    await R.sorot(lb(RIKA, 'Tunggu Barang'), { k: 22, w: 'Tunggu', w2: -0.02, nama: 'Tunggu Barang', tepi: 5 }); await cek(R, '2e');
  },
  // 3. Cari dan Filter (k23–k27).
  s03: async (R) => {
    const f = tb('Filter'), chip = (t) => ({ css: 'main button', t });
    await daftar(R, 'dikemas', kp(SALWA)); await sambung(R, '03');
    await R.diam({ k: 23, w: 0.1, tempat: true, label: 'Ready Lengkap' }); await R.sorot(cari, { k: 23, w: 'Ketik', w2: 'nomor', nama: 'kolom pencarian', tepi: 3 });
    await (await R.el(cari)).evaluate((e) => e.focus()); await R.ketik('Salwa', { k: 23, w: 'HP,', per: 0.1 }); await lepas(R); await R.jeda(2500); await R.diam({ k: 23, w: 'kirim,', tempat: true, label: 'hasil cari' }); await cek(R, '3a');
    await R.sorot(di(SALWA, 'Salwa', 1), { k: 23, w: 'resinya.', w2: -0.02, nama: 'Salwa', tepi: 3 });
    await daftar(R, 'dikemas', kp(SALWA)); await R.diam({ k: 24, w: 0.1, tempat: true, label: 'semua paket' });
    await R.klik(f, { k: 24, w: 'Filter.', nama: 'Filter', muat: ada(R, { t: 'Status' }, 700) });
    await R.gulir({ t: 'Penanda' }, 560, { k: 25, w: 0, ms: 400 });
    await R.klik(chip(/^Siap Packing/), { k: 25, w: 'Packing,', nama: 'Siap Packing', muat: async () => R.jeda(2500) }); await cek(R, '3b');
    await R.sorot(chip(/^Siap Packing/), { k: 25, w: 'melihat', w2: -0.05, nama: 'Siap Packing', tepi: 3 });
    await R.sorot([{ t: 'Ekspedisi' }, chip(/^Ambil di Tempat/), chip(/^J&T EZ \(COD\)/)], { k: 26, w: 'Ekspedisi', w2: -0.05, nama: 'Ekspedisi', tepi: 6 });
    await R.sorot([chip(/^Atur Ongkir/), chip(/^Menunggu Bayar/), chip(/^Siap Packing/)], { k: 27, w: 'tertulis', w2: -0.05, nama: 'jumlah paket', tepi: 4 });
  },
  // 4. Isi Detail (k28–k34).
  s04: async (R) => {
    const det = { css: 'main button,main a', t: 'Detail', dalam: kp(SALWA) }, kr = (t) => ({ t, naik: 'kartu' });
    await daftar(R, 'dikemas', kp(SALWA)); await keY(R, kp(SALWA), 420); await sambung(R, '04');
    await R.diam({ k: 28, w: 0.05, tempat: true, label: 'paket Salwa' }); await R.klik(det, { k: 28, w: 'Detail', nama: 'Detail', muat: ada(R, 'Ganti Alamat', 2500) }); await cek(R, '4a');
    await R.sorot([{ t: 'Atur Ongkir' }, { t: 'Detail Pengiriman' }], { k: 29, w: 'status', w2: 'dan', nama: 'status paket', tepi: 4 });
    await R.sorot({ t: /^Tentukan ongkir/ }, { k: 29, w: 'petunjuk', w2: -0.05, nama: 'petunjuk', tepi: 0 });
    await R.sorot(kr('Tujuan Pengiriman'), { k: 30, w: 'alamat', w2: 'tujuan,', nama: 'alamat tujuan', tepi: 0 });
    await R.gulir({ t: 'Detail Pembayaran' }, 560, { k: 30, w: 'isi', ms: 500 });
    await R.sorot({ t: 'Detail Pembayaran', naik: 2 }, { k: 30, w: 'rincian', w2: -0.05, nama: 'Detail Pembayaran', tepi: 3 }); await cek(R, '4b');
    await R.gulir({ t: /^Foto Isi Paket/ }, 260, { k: 31, w: 0, ms: 600 }); await R.sorot(kr(/^Foto Isi Paket/), { k: 31, w: 'Foto', w2: -0.05, nama: 'Foto Isi Paket', tepi: 0 }); await cek(R, '4c');
    await R.sorot({ t: /^Foto isi dus/ }, { k: 32, w: 'dilihat', w2: -0.05, nama: 'pembeli bisa melihatnya', tepi: 5 });
    await R.gulir({ t: 'Ekspedisi' }, 420, { k: 33, w: 0, ms: 500 }); await R.sorot([{ t: 'Ongkir' }, { t: '25 Des 2026' }], { k: 33, w: 'ongkir,', w2: -0.05, nama: 'ongkir, berat, ekspedisi', tepi: 6 }); await cek(R, '4d');
    await R.gulir(9999, 0, { k: 34, w: 0, ms: 500 }); await R.sorot(tb(/^Cetak Alamat/), { k: 34, w: 'mencetak', w2: 'label', nama: 'Cetak Alamat', tepi: 3 });
    await R.sorot(tb('Set Ongkir'), { k: 34, w: 'tombol', w2: -0.05, nama: 'Set Ongkir', tepi: 3 }); await cek(R, '4e');
  },
  // 5. Set Ongkir (k35–k46). (*) Simpan & Terbitkan Tagihan.
  s05: async (R) => {
    const radio = (t) => L(t, 'tombol');
    await buka(R, D(SALWA), 'Ganti Alamat'); await R.page.evaluate(() => scrollTo(0, 99999)); await R.jeda(300); if (JADI) await sambung(R, '05'); else await R.segmen('05');
    await R.gulir({ t: 'Belum ditentukan' }, 430, { k: 35, w: 0, ms: 550 }); await R.sorot({ t: 'Belum ditentukan' }, { k: 35, w: 'belum', w2: 'ongkir.', nama: 'Belum ditentukan', tepi: 6 });
    await R.gulir(9999, 0, { k: 35, w: 'Klik', ms: 400 });
    await R.klik(tb('Set Ongkir'), { k: 35, w: 'Ongkir.', nama: 'Set Ongkir', muat: ada(R, L('Penagihan ongkir'), 900) });
    await R.sorot([L(/^Berat Kiriman/), L(/^Otomatis dari berat produk/)], { k: 36, w: 'Berat', w2: 'otomatis.', nama: 'Berat Kiriman', tepi: 6 });
    await R.sorot(L(/^Otomatis dari berat produk/), { k: 36, w: 'totalnya', w2: -0.05, nama: '600 gram', tepi: 5 });
    await R.klik(L('Cek ongkir', 'tombol'), { k: 37, w: 'ongkir,', nama: 'Cek ongkir', muat: ada(R, L('J&T · EZ'), 1500) });
    await R.sorot([L('J&T · EZ', 'tombol'), L('Pos Indonesia · Pos Reguler', 'tombol')], { k: 37, w: 'pilih', w2: 'kurirnya.', nama: 'daftar kurir', tepi: 3 });
    await R.klik(L('J&T · EZ', 'tombol'), { k: 37, w: 'J&T,', nama: 'J&T EZ Rp12.000', muat: async () => R.jeda(900) }); await cek(R, '5a');
    const ok = { css: '.fixed.inset-0 input[placeholder="0"], .fixed.inset-0 input[inputmode="numeric"]', n: -1 }; console.log(await R.kotak(ok));
    await R.sorot([L('Ongkos Kirim'), ok], { k: 38, w: 'Ongkirnya', w2: -0.05, nama: 'Ongkos Kirim', tepi: 3 });
    await R.gulir(L('Dibayarkan Pembeli'), 470, { k: 39, w: 0, ms: 700 }); await cek(R, '5b');
    await R.sorot([radio('Terbitkan Tagihan Ongkir'), radio('Gratis / Tanpa Tagihan')], { k: 39, w: 'Ada', w2: -0.05, nama: 'tiga pilihan', tepi: 4 });
    await R.sorot(radio('Terbitkan Tagihan Ongkir'), { k: 40, w: 'Terbitkan', w2: -0.05, nama: 'Terbitkan Tagihan Ongkir', tepi: 2 });
    await R.klik(radio('Dibayarkan Pembeli'), { k: 41, w: 'Pembeli,', nama: 'Dibayarkan Pembeli' });
    await R.klik(radio('Gratis / Tanpa Tagihan'), { k: 42, w: 'Tagihan,', nama: 'Gratis / Tanpa Tagihan' }); await cek(R, '5c');
    await R.sorot(L(/^Pembeli tidak ditagih/), { k: 43, w: 'biaya', w2: -0.05, nama: 'biaya kurir', tepi: 5 });
    await R.klik(radio('Terbitkan Tagihan Ongkir'), { k: 44, w: 'Ongkir,', nama: 'Terbitkan Tagihan Ongkir' });
    const sp = L('Simpan & Terbitkan Tagihan', 'tombol'); if (!JADI) return cek(R, '5z');
    await R.klik(sp, { k: 44, w: 'Tagihan.', nama: 'Simpan & Terbitkan Tagihan', muat: async () => { await hilang(R, 'Penagihan ongkir')(); await R.jeda(2500); } }); await cek(R, '5d');
    await R.page.evaluate(() => scrollTo(0, 0)); await R.jeda(3500); await R.diam({ k: 45, w: 0.05, label: 'Detail Salwa' });
    await R.sorot({ t: 'Menunggu Bayar Ongkir' }, { k: 45, w: 'Menunggu', w2: -0.05, nama: 'Menunggu Bayar Ongkir', tepi: 5 });
    await R.gulir(tb('Edit Ongkir'), 480, { k: 46, w: 0, ms: 700 }); await R.sorot(tb('Edit Ongkir'), { k: 46, w: 'Edit', w2: -0.05, nama: 'Edit Ongkir', tepi: 4 }); await cek(R, '5e');
  },
  /** Sesudah s05, sebelum s06: tombol dan lembar Kirim Tanpa Lunas (k50–k52), tidak dikonfirmasi. */
  siap06: async (R) => {
    const b = tb('Kirim Tanpa Lunas'); await buka(R, D(process.env.PAKET || SALWA), 'Ganti Alamat'); await keY(R, b, 470); await simpanan(R, 'ktl', [[b, 4]]);
await R.ketuk(b); await R.el(L('Ya, Kirim Duluan')); await R.jeda(1200); await simpanan(R, 'ktl2', [[L(/^Paket langsung masuk/), 3], [L('Kirim Tanpa Lunas', 1), 5]]);
  },
  // 6. Catat Pembayaran Ongkir (k47–k52). (*) Catat Pembayaran.
  s06: async (R) => {
    const b = tb('Catat Pembayaran Ongkir');
    await buka(R, D(SALWA), 'Ganti Alamat'); await keY(R, tb('Edit Ongkir'), 480); if (JADI) await sambung(R, '06'); else await R.segmen('06');
    await R.gulir(b, 470, { k: 47, w: 0, ms: 500 }); await R.klik(b, { k: 47, w: 'Ongkir.', nama: 'Catat Pembayaran Ongkir', muat: ada(R, L('Tunai', 'tombol'), 1500) }); await cek(R, '6a'); await R.teks(900, '.fixed.inset-0');
    await R.klik(L('Tunai', 'tombol'), { k: 48, w: 'bayarnya,', nama: 'Tunai', muat: async () => R.jeda(700) });
    await R.sorot({ css: '.fixed.inset-0 input', n: 0 }, { k: 48, w: 'cek', w2: 'nominalnya,', nama: 'nominal', tepi: 4 }); await cek(R, '6b');
    if (!JADI) return;
    await R.klik({ css: '.fixed.inset-0 button', t: /^Catat Pembayaran/, n: -1 }, { k: 48, w: 'Pembayaran.', nama: 'Catat Pembayaran', muat: ada(R, { t: 'Pembayaran tercatat' }, 1500) }); await cek(R, '6c');
    await R.ketuk({ css: 'button', t: 'Selesai' }); await R.jeda(2500); await R.page.evaluate(() => scrollTo(0, 0)); await R.diam({ k: 49, w: 0.6, label: 'Detail Salwa' });
    await R.sorot({ t: 'Siap Packing' }, { k: 49, w: 'Siap', w2: -0.05, nama: 'Siap Packing', tepi: 5 }); await cek(R, '6d');
    let [k] = pasang(R, '06', 'ktl', { k: 50, w: 0.1 }); R.tambah({ jenis: 'sorot', k: 50, w: 'tombol', w2: -0.05, label: 'Kirim Tanpa Lunas', kotak: k });
    const [k1, k2] = pasang(R, '06', 'ktl2', { k: 51, w: 0.05, tempat: true }); R.tambah({ jenis: 'sorot', k: 51, w: 'langsung', w2: -0.05, label: 'keterangan piutang', kotak: k1 });
    R.tambah({ jenis: 'sorot', k: 52, w: 'Pakai', w2: -0.05, label: 'Kirim Tanpa Lunas', kotak: k2 });
  },
  // 7. Ganti Alamat (k53–k61). (*) Simpan Alamat.
  s07: async (R) => {
    const al = { css: '.fixed.inset-0 input[placeholder^="cth. pembeli"]' };
    await buka(R, D(SALWA), 'Ganti Alamat'); await R.segmen('07');
    await R.sorot({ t: 'Tujuan Pengiriman', naik: 'kartu' }, { k: 53, w: 'paketnya', w2: -0.05, nama: 'alamat sekarang', tepi: 0 });
    await R.sorot({ t: /^Siap Packing$/ }, { k: 54, w: 'belum', w2: -0.05, nama: 'belum dikirim', tepi: 5 });
    await R.klik(tb('Ganti Alamat'), { k: 55, w: 'Alamat.', nama: 'Ganti Alamat', muat: ada(R, L('Tersimpan', 'tombol'), 1500) });
    await R.klik(L('Tersimpan', 'tombol'), { k: 56, w: 'tersimpan,', nama: 'Tersimpan', muat: ada(R, L(/^Rumah Ibu/), 5000) }); await cek(R, '7a'); await R.teks(1500, '.fixed.inset-0');
    await R.sorot(L('Alamat Baru', 'tombol'), { k: 56, w: 'alamat#2', w2: -0.05, nama: 'Alamat Baru', tepi: 4 });
    await R.gulir(L(/^Ongkir setelah pindah/i, 1), 430, { k: 57, w: 0, ms: 600 }); await cek(R, '7b');
    await R.sorot(L(/^Ongkir setelah pindah/i, 1), { k: 57, w: 'Di', w2: -0.05, nama: 'ongkir baru', tepi: 0 });
    await R.sorot(L(/^Ongkir naik/), { k: 58, w: 'Selisih', w2: -0.05, nama: 'selisih ditagihkan', tepi: 6 });
    await R.gulir(al, 560, { k: 60, w: 0, ms: 400 }); await (await R.el(al)).evaluate((e) => e.focus({ preventScroll: true })); await R.ketik('Dikirim ke rumah ibu', { k: 60, w: 'Isi', per: 0.045 }); await lepas(R); await cek(R, '7c');
    if (!JADI) return;
    await R.klik(L('Simpan Alamat', 'tombol'), { k: 60, w: 'Alamat.', nama: 'Simpan Alamat', muat: async () => { await hilang(R, 'Alamat sekarang|ALAMAT SEKARANG')(); await R.jeda(3500); } }); await cek(R, '7d');
    await R.gulir(tb(/^Cetak Alamat/), 470, { k: 61, w: 0, ms: 700 }); await R.sorot(tb(/^Cetak Alamat/), { k: 61, w: 'cetak', w2: -0.05, nama: 'Cetak Alamat', tepi: 3 }); await cek(R, '7e');
  },
  // 8. Revisi Isi (k62–k68). (*) Simpan Revisi.
  s08: async (R) => {
    const black = L(/^Khimar Nara$/, 'kartu');
    await buka(R, D(SALWA), 'Ganti Alamat'); await R.segmen('08');
    await R.sorot({ t: /^Black · /, naik: 'kartu' }, { k: 62, w: 'Khimar', w2: -0.05, nama: 'Khimar Nara Black', tepi: 0 });
    await R.klik(tb('Revisi Isi'), { k: 63, w: 'Isi.', nama: 'Revisi Isi', muat: ada(R, L('Simpan Revisi'), 1800) }); await cek(R, '8a');
    await R.klik({ css: '.fixed.inset-0 button[aria-label^="Kurangi"]' }, { k: 64, w: 'Kurangi', nama: 'Kurangi Black', muat: ada(R, L(/kembali ke Keep/), 900) }); await cek(R, '8b');
    await R.sorot(L(/^Dikeluarkan/), { k: 64, w: 'Barangnya', w2: -0.05, nama: 'kembali ke Keep', tepi: 4 });
    await R.sorot([L('Tambah dari pesanan pembeli'), L(/^Tidak ada barang lain/)], { k: 65, w: 'Pilih', w2: -0.05, nama: 'Tambah dari pesanan pembeli', tepi: 5 });
    await R.gulir(L('Simpan Revisi', 'tombol'), 560, { k: 66, w: 0, ms: 500 }); await cek(R, '8c');
    if (!JADI) return;
    await R.klik(L('Simpan Revisi', 'tombol'), { k: 66, w: 'Revisi.', nama: 'Simpan Revisi', muat: async () => { await hilang(R, 'Tambah dari pesanan pembeli')(); await R.jeda(2500); } }); await cek(R, '8d'); await R.teks(2500, 'main');
    const hu = { t: 'Hitung Ulang Ongkir' };
    await R.gulir(hu, 330, { k: 67, w: 0, ms: 500 }); await R.sorot({ ...hu, naik: 1 }, { k: 67, w: 'turun', w2: -0.05, nama: 'berat 400 gram, ongkir tetap', tepi: 2 });
    await R.klik(hu, { k: 68, w: 'Ongkir,', nama: 'Hitung Ulang Ongkir', muat: ada(R, L(/^Ongkir setelah revisi$/i), 4000) }); await cek(R, '8e');
    await R.sorot(L(/^Ongkir setelah revisi$/i, 1), { k: 68, w: 'cek', w2: -0.05, nama: 'selisih ongkir', tepi: 0 });
  },
  // 9. Gabungkan Kiriman (k69–k81). (*) Gabungkan 2 Kiriman.
  s09: async (R) => {
    const cb = (id) => ({ css: 'input[type=checkbox]', dalam: kp(id) }), gb = { css: 'button', t: 'Gabungkan 2 Kiriman' }, ct = { css: 'main textarea[placeholder^="Mis: packing"], main input[placeholder^="Mis: packing"]' };
    await daftar(R, 'dikemas', kp(INTAN2)); await keY(R, kp(INTAN2), 330); await R.segmen('09');
    await R.sorot([kp(INTAN2)], { k: 69, w: 'Intan.', w2: 'dua', nama: 'paket Intan', tepi: 0 });
    await R.sorot([di(INTAN2, /^Tujuan/)], { k: 69, w: 'padahal', w2: -0.05, nama: 'alamat sama', tepi: 4 }); await cek(R, '9a');
    await R.sorot(di(INTAN2, /^Ongkir/), { k: 70, w: 'ongkirnya', w2: -0.05, nama: 'ongkir', tepi: 4 });
    await R.klik(cb(INTAN2), { k: 71, w: 'Centang', nama: 'centang paket pertama', muat: async () => R.jeda(700) });
    await R.gulir(kp(INTAN1), 380, { k: 71, w: 'kedua', ms: 350 }); await R.klik(cb(INTAN1), { k: 71, w: 'paketnya,', nama: 'centang paket kedua', muat: async () => R.jeda(700) }); await cek(R, '9b');
    await R.klik({ css: 'button', t: /^Gabungkan Kiriman/ }, { k: 71, w: 'Kiriman.', nama: 'Gabungkan Kiriman', muat: ada(R, { t: /^Rumah — Intan/ }, 5000) });
    await R.sorot({ t: /^Rumah — Intan/, naik: 'kartu' }, { k: 72, w: 'Pilih', w2: 'alamatnya,', nama: 'alamat', tepi: 1 }); await cek(R, '9c');
    await R.gulir({ t: 'J&T · EZ', naik: 'tombol' }, 560, { k: 72, w: 'lalu', ms: 450 }); await R.sorot({ css: 'main input[value="800"]' }, { k: 72, w: 'berat', w2: 'dan', nama: 'berat', tepi: 3 }); await cek(R, '9d');
    await R.klik({ t: 'J&T · EZ', naik: 'tombol' }, { k: 72, w: 'ekspedisinya.', nama: 'J&T EZ Rp12.000', muat: async () => R.jeda(1200) });
    await R.gulir({ t: /^Uang ongkir$/i }, 430, { k: 73, w: 'dua', ms: 900 }); await R.sorot({ t: /^Ongkir yang sudah dibayar/ }, { k: 73, w: 'Setelah', w2: -0.05, nama: 'ongkir gabungan', tepi: 5 }); await cek(R, '9e');
    await R.klik({ css: 'main input[type=checkbox]', n: -1 }, { k: 74, w: 'setujunya.', nama: 'setuju kembali ke saldo', muat: async () => R.jeda(700) }); await cek(R, '9f');
    await R.gulir(ct, 430, { k: 76, w: 0, ms: 900 }); await (await R.el(ct)).evaluate((e) => e.focus({ preventScroll: true })); await R.ketik('Kirim tanggal 28', { k: 76, w: 'Tulis', per: 0.07 }); await lepas(R); await cek(R, '9g');
    if (!JADI) return R.ketuk(gb); // confirm() asli dijawab Batal, teksnya tercetak di log
    await R.tiruDialog('Gabungkan 2 Kiriman', 'Gabungkan 2 kiriman jadi satu paket? Paket sumber ditutup permanen dan tidak bisa dipisah lagi. Ongkir yang sudah dibayar dipakai untuk ongkir paket gabungan.');
    await R.klik(gb, { k: 77, w: '2', nama: 'Gabungkan 2 Kiriman', muat: async () => R.jeda(500) }); await cek(R, '9h');
    await R.klik({ css: '#tiruan button', n: 1 }, { k: 77, w: 'Kiriman.', nama: 'Oke', muat: async () => { await R.page.waitForURL(/pengiriman\/[0-9a-f]{8}-/, { timeout: 40000 }); await R.jeda(4500); } }); console.log(R.page.url(), await R.page.evaluate(() => window.__ditanya)); await cek(R, '9i'); await R.teks(2000, 'main');
    await R.sorot({ t: /^Intan · #/ }, { k: 78, w: 'nomor', w2: -0.05, nama: 'nomor kirim baru', tepi: 4 });
    await R.sorot({ t: /^Digabung dari 2 paket/i, naik: 'kartu' }, { k: 79, w: 'digabung', w2: 'lagi,', nama: 'isi paket gabungan', tepi: 2 });
    await daftar(R, 'dikemas', kp(SALWA)); await R.diam({ k: 80, w: 0.05, label: 'Dikemas' }); await R.sorot({ t: /pembeli punya lebih dari satu paket/ }, { k: 80, w: 'satu', w2: -0.05, nama: 'paket satu pelanggan', tepi: 4 });
    await R.sorot(tb('Riwayat Gabung'), { k: 81, w: 'Riwayat', w2: -0.05, nama: 'Riwayat Gabung', tepi: 3 }); await cek(R, '9j');
  },
  // 10. Pilah di Dikemas (k82–k92). (*) Tandai Siap Kirim dua kali: Salwa, lalu Fira dan Bella.
  s10: async (R) => {
    const cb = (id) => ({ css: 'input[type=checkbox]', dalam: kp(id) }), sk = { css: 'button', t: /^Tandai Siap Kirim/ }, det = (id) => ({ css: 'main button,main a', t: 'Detail', dalam: kp(id) });
    const tandai = async () => { await R.page.waitForFunction(() => ![...document.querySelectorAll('button')].some((e) => /^Tandai Siap Kirim/.test(e.innerText.trim()) && e.getClientRects().length), null, { timeout: 30000 }); await R.jeda(5000); };
    if (!process.env.BAGIAN) {
      await daftar(R, 'dikemas', kp(INTAN)); await R.segmen('10');
      await R.gulir(kp(INTAN), 420, { k: 82, w: 0, ms: 600 }); await R.sorot(di(INTAN, 'Siap Packing'), { k: 82, w: 'Siap', w2: -0.05, nama: 'Siap Packing', tepi: 5 }); await cek(R, '10a');
      await R.sorot(kp(INTAN), { k: 83, w: 'pelanggan', w2: -0.05, nama: 'paket Intan', tepi: 0 });
      await R.sorot(di(INTAN, /^Khimar Nara — /), { k: 84, w: 'menunggu', w2: -0.05, nama: 'isi paket', tepi: 4 });
      await R.sorot(sub('Dikemas'), { k: 85, w: 'pilah', w2: -0.05, nama: 'Dikemas', tepi: 4 });
      await R.klik(det(INTAN), { k: 86, w: 'Detail,', nama: 'Detail', muat: ada(R, 'Ganti Alamat', 2500) });
      await R.gulir({ t: 'Catatan' }, 420, { k: 86, w: 'lalu', ms: 600 }); await R.sorot({ t: 'Catatan', naik: 'kartu' }, { k: 86, w: 'Catatan.', w2: -0.05, nama: 'Catatan', tepi: 0 }); await cek(R, '10b');
      await R.sorot({ t: 'Kirim tanggal 28' }, { k: 87, w: 'kirimnya', w2: -0.05, nama: 'Kirim tanggal 28', tepi: 5 });
      await daftar(R, 'dikemas', kp(INTAN)); await keY(R, kp(INTAN), 420); await R.diam({ k: 88, w: 0.1, label: 'Dikemas' }); await R.sorot(kp(INTAN), { k: 88, w: 'paket', w2: -0.05, nama: 'paket Intan', tepi: 0 });
      await R.gulir(kp(SALWA), 330, { k: 89, w: 0, ms: 600 }); await R.sorot(di(SALWA, 'Salwa', 1), { k: 89, w: 'Salwa', w2: 'apa-apa,', nama: 'Salwa', tepi: 4 });
      await R.klik(cb(SALWA), { k: 90, w: 'Centang', nama: 'centang paket Salwa', muat: async () => R.jeda(700) }); await cek(R, '10c');
      if (!JADI) return;
      await R.klik(sk, { k: 90, w: 'Siap', nama: 'Tandai Siap Kirim (1)', muat: tandai }); await cek(R, '10d');
    }
    // Sesudah Salwa pindah, daftar dimuat ulang.
    if (process.env.BAGIAN) await R.segmen('10', true);
    await daftar(R, 'dikemas', kp(BELLA)); await keY(R, kp(BELLA), 330); await R.diam({ k: 91, w: 0.05, tempat: true, label: 'Dikemas' });
    await R.klik(cb(BELLA), { k: 91, w: 'mau', nama: 'centang Bella', muat: async () => R.jeda(700) }); await R.gulir(kp(FIRA), 330, { k: 91, w: 'dikirim,', ms: 400 });
    await R.klik(cb(FIRA), { k: 91, w: 'semuanya,', nama: 'centang Fira', muat: async () => R.jeda(700) }); await cek(R, '10e');
    if (!JADI) return;
    await R.klik(sk, { k: 91, w: 'sekaligus.', nama: 'Tandai Siap Kirim (2)', muat: tandai }); await cek(R, '10f'); await R.teks(500, 'main');
  },
  // 11. Siap Kirim dan Rekap Produk (k93–k102).
  s11: async (R) => {
    const amb = { css: 'button[aria-label^="Tandai"]' };
    await daftar(R, 'dikemas', kp(INTAN)); await R.segmen('11');
    await R.sorot(sub('Siap Kirim'), { k: 93, w: 'cukup', w2: -0.05, nama: 'Siap Kirim', tepi: 4 });
    await R.klik(sub('Siap Kirim'), { k: 94, w: 'Kirim.', nama: 'Siap Kirim', muat: ada(R, kp(SALWA), 2500) }); await cek(R, '11a');
    await R.sorot(di(SALWA, 'Salwa', 1), { k: 94, w: 'Paket', w2: -0.05, nama: 'Salwa', tepi: 4 });
    await R.gulir(kp(BELLA), 400, { k: 95, w: 0.1, ms: 900 }); await R.gulir(9999, 0, { k: 95, w: 'jadi', ms: 800 }); await cek(R, '11b');
    await R.gulir(0, 0, { k: 96, w: 0, ms: 700 }); await R.sorot(sub('Siap Kirim'), { k: 96, w: 'Siap', w2: -0.05, nama: 'Siap Kirim', tepi: 4 });
    await R.klik(tb('Rekap Produk'), { k: 97, w: 'Produk.', nama: 'Rekap Produk', muat: ada(R, { t: /^Isi paket|KHMRB1/ }, 4000) }); await cek(R, '11c'); await R.teks(900, 'main');
    await R.sorot({ t: /pcs isi paket$/, naik: 1 }, { k: 98, w: 'jumlah', w2: -0.05, nama: 'jumlah barang', tepi: 6 });
    await R.klik(amb, { k: 99, w: 'Centang', nama: 'centang yang sudah diambil', muat: async () => R.jeda(1800) }); await R.klik({ ...amb, n: 1 }, { k: 99, w: 'supaya', nama: 'centang berikutnya', muat: async () => R.jeda(1800) }); await cek(R, '11d');
    await R.sorot(tb('Salin untuk WA'), { k: 100, w: 'disalin', w2: 'WhatsApp', nama: 'Salin untuk WA', tepi: 3 }); await R.sorot(tb('Cetak / PDF'), { k: 100, w: 'dicetak', w2: -0.05, nama: 'Cetak / PDF', tepi: 3 });
    await buka(R, D(FIRA), 'Ganti Alamat'); await keY(R, { css: 'main button', t: 'Batalkan Siap Kirim' }, 470); await R.diam({ k: 101, w: 'Buka', label: 'Detail Fira' });
    await R.sorot({ css: 'main button', t: 'Batalkan Siap Kirim' }, { k: 101, w: 'Batalkan', w2: -0.05, nama: 'Batalkan Siap Kirim', tepi: 4 }); await cek(R, '11e');
    await daftar(R, 'dikemas', kp(INTAN)); await R.diam({ k: 102, w: 0.3, label: 'Dikemas' }); await R.sorot(sub('Dikemas'), { k: 102, w: 'Dikemas,', w2: -0.05, nama: 'Dikemas', tepi: 4 });
  },
  // 12. Scan Packing (k103–k111). (*) dua kali scan KHMRB1; KHMRB2 sengaja salah.
  s12: async (R) => {
    const k = { css: 'main input[placeholder^="Scan label"]' }, scan = async (sku) => { await (await R.el(k)).evaluate((e) => e.focus({ preventScroll: true })); await R.page.keyboard.type(sku, { delay: 15 }); await R.page.keyboard.press('Enter'); await R.jeda(2200); }; // alat scan QR = mengetik SKU lalu Enter
    const hit = { t: /^\d+ ?\/ ?2 pcs terscan$/ }, sc = (id) => ({ css: 'main button,main a', t: 'Scan Packing', dalam: kp(id) });
    await daftar(R, 'siap-kirim', kp(SALWA)); await keY(R, kp(SALWA), 420); await R.segmen('12');
    await R.sorot(kp(SALWA), { k: 103, w: 'sekarang', w2: -0.05, nama: 'paket Salwa', tepi: 0 }); await cek(R, '12a');
    await R.klik(sc(SALWA), { k: 104, w: 'Packing.', nama: 'Scan Packing', muat: ada(R, hit, 2500) });
    await R.sorot(tb('Kamera'), { k: 105, w: 'kamera', w2: 'barangnya.', nama: 'Kamera', tepi: 3 }); if (!JADI) return cek(R, '12b');
    await scan('KHMRB1'); await R.diam({ k: 105, w: 'dihitung', tempat: true, label: 'scan 1' }); await R.sorot(hit, { k: 105, w: 'satu#2', w2: -0.05, nama: '1 dari 2', tepi: 5 }); await cek(R, '12c');
    await scan('KHMRB1'); await R.diam({ k: 106, w: 'sampai', tempat: true, label: 'scan 2' }); await R.sorot(hit, { k: 106, w: 2.4, w2: -0.05, nama: '2 dari 2', tepi: 5 }); await cek(R, '12d');
    await scan('KHMRB2'); await R.diam({ k: 107, w: 'salah,', tempat: true, label: 'barang salah' }); await R.sorot({ t: 'Bukan isi paket ini', naik: 'kartu' }, { k: 107, w: 'Bukan', w2: -0.05, nama: 'Bukan isi paket ini', tepi: 1 }); await cek(R, '12e');
    await daftar(R, 'siap-kirim', kp(SALWA)); await keY(R, kp(SALWA), 420); await R.diam({ k: 108, w: 'lengkap,', label: 'Siap Kirim' }); await R.sorot(di(SALWA, /^Packing/), { k: 108, w: 'tanda', w2: -0.05, nama: 'tanda Packing', tepi: 5 }); await cek(R, '12f');
    await R.sorot(di(SALWA, /^Khimar Nara — /), { k: 109, w: 'Cocokkan', w2: -0.05, nama: 'isi paket', tepi: 4 });
    await daftar(R, 'dikemas', kp(INTAN)); await keY(R, kp(INTAN), 420); await R.diam({ k: 110, w: 'dari', label: 'Dikemas' }); await R.sorot(sc(INTAN), { k: 110, w: 'tapi', w2: -0.05, nama: 'Scan Packing', tepi: 4 }); await cek(R, '12g');
    await R.sorot(sub('Dikemas'), { k: 111, w: 'pilah', w2: -0.05, nama: 'Dikemas', tepi: 4 });
  },
  // 13. Cetak Alamat (k112–k119). (*) tanda Label Dicetak.
  s13: async (R) => {
    const det = (id) => ({ css: 'main button,main a', t: 'Detail', dalam: kp(id) }), ca = tb(/^Cetak (Ulang )?Alamat/), utama = R.page;
    if (process.env.BAGIAN) await R.segmen('13', true); else {
    await daftar(R, 'siap-kirim', kp(SALWA)); await keY(R, kp(SALWA), 420); await R.segmen('13');
    await R.sorot(kp(SALWA), { k: 112, w: 'sekarang', w2: -0.05, nama: 'paket Salwa', tepi: 0 });
    await R.klik(det(SALWA), { k: 113, w: 'Detail,', nama: 'Detail', muat: ada(R, 'Ganti Alamat', 2000) }); await R.gulir(ca, 470, { k: 113, w: 'lalu', ms: 500 });
    if (!JADI) return cek(R, '13a');
    const baru = R.page.context().waitForEvent('page', { timeout: 20000 });
    await R.klik(ca, { k: 113, w: 'Alamat.', nama: 'Cetak Alamat', muat: async () => { await R.pindah(await baru); await R.jeda(2500); await rapiLabel(R.page); } }); await cek(R, '13b'); await R.teks(600);
    await R.page.close(); await R.pindah(utama); await R.jeda(1500);
    await daftar(R, 'siap-kirim', kp(SALWA)); await keY(R, kp(SALWA), 420); await R.diam({ k: 114, w: 'Di', label: 'Siap Kirim' }); await R.sorot(di(SALWA, /^Label Dicetak/), { k: 114, w: 'tanda', w2: -0.05, nama: 'Label Dicetak', tepi: 5 }); await cek(R, '13c');
    }
    await buka(R, D(SALWA), 'Ganti Alamat'); await keY(R, ca, 330); await R.diam({ k: 115, w: 0.1, label: 'Detail Salwa' });
    await R.sorot(tb('Cetak Surat Jalan'), { k: 115, w: 'Cetak', w2: -0.05, nama: 'Cetak Surat Jalan', tepi: 3 });
    await R.sorot([tb(/^Printer Biasa/), tb(/^Thermal/)], { k: 116, w: 'kertas', w2: -0.05, nama: 'A5 atau thermal', tepi: 4 }); await cek(R, '13d');
    await R.sorot(tb(/^Kirim Surat Jalan/), { k: 117, w: 'dikirim', w2: -0.05, nama: 'Kirim Surat Jalan (PDF)', tepi: 3 });
    const cb = (id) => ({ css: 'input[type=checkbox]', dalam: kp(id) });
    await daftar(R, 'siap-kirim', kp(BELLA)); await R.diam({ k: 118, w: 'Kembali', label: 'Siap Kirim' }); await R.gulir(kp(BELLA), 330, { k: 118, w: 'Siap', ms: 500 });
    await R.klik(cb(BELLA), { k: 118, w: 'centang', nama: 'centang Bella', muat: async () => R.jeda(700) }); await R.gulir(kp(FIRA), 330, { k: 119, w: 0, ms: 400 });
    await R.klik(cb(FIRA), { k: 119, w: 'muncul', nama: 'centang Fira', muat: async () => R.jeda(700) });
    await R.sorot({ css: 'button', t: /^Cetak Label Alamat/ }, { k: 119, w: 'Cetak', w2: -0.05, nama: 'Cetak Label Alamat (2)', tepi: 3 }); await cek(R, '13e');
  },
  /** Potret ulang halaman label saja (gambar butir 5 langkah 13). */
  label13: async (R) => {
    await buka(R, D(SALWA), 'Ganti Alamat'); const baru = R.page.context().waitForEvent('page', { timeout: 20000 }); await R.ketuk(tb(/^Cetak (Ulang )?Alamat/)); const p = await baru; await R.jeda(3000); await rapiLabel(p); await R.jeda(300);
    await p.screenshot({ path: path.join(process.env.REEL, '13/005.png') }); await p.close();
  },
  /** Sesudah s13, sebelum s14: label Fira dan Bella dicetak juga, di luar kamera. */
  siap14: async (R) => {
    const utama = R.page; for (const id of [FIRA, BELLA]) { await buka(R, D(id), 'Ganti Alamat'); const baru = R.page.context().waitForEvent('page', { timeout: 20000 }); await R.ketuk(tb(/^Cetak Alamat/)); const p = await baru; await R.jeda(3000); await p.close(); }
    await R.pindah(utama); await daftar(R, 'siap-kirim', kp(FIRA)); await R.teks(1600, 'main');
  },
  // 14. Tandai dikirim (k120–k125). (*) Ya, Tandai Dikirim (3).
  s14: async (R) => {
    const cb = (id) => ({ css: 'input[type=checkbox]', dalam: kp(id) }), TIARA = '609a9c39';
    if (!process.env.BAGIAN) {
      await daftar(R, 'siap-kirim', kp(SALWA)); await keY(R, kp(SALWA), 420); await R.segmen('14');
      await R.sorot(di(SALWA, /^Label Dicetak/), { k: 120, w: 'alamatnya', w2: -0.05, nama: 'Label Dicetak', tepi: 5 });
      await R.klik(cb(SALWA), { k: 121, w: 'centang', nama: 'centang Salwa', muat: async () => R.jeda(700) }); await R.gulir(kp(BELLA), 330, { k: 121, w: 'semua', ms: 350 });
      await R.klik(cb(BELLA), { k: 121, w: 'yang', nama: 'centang Bella', muat: async () => R.jeda(700) }); await R.gulir(kp(FIRA), 330, { k: 121, w: 'sudah', ms: 350 });
      await R.klik(cb(FIRA), { k: 121, w: 'ditempel', nama: 'centang Fira', muat: async () => R.jeda(700) }); await cek(R, '14a');
      await R.klik({ css: 'button', t: /^Tandai Sedang Dikirim/ }, { k: 122, w: 'Dikirim,', nama: 'Tandai Sedang Dikirim (3)', muat: ada(R, L(/^Ya, Tandai Dikirim/), 1200) }); await cek(R, '14b'); await R.teks(900, '.fixed.inset-0');
      await R.sorot({ css: '.fixed.inset-0 ul' }, { k: 122, w: 'baca', w2: 'keterangannya,', nama: 'keterangan', tepi: 6 });
      if (!JADI) return;
      await R.klik({ css: '.fixed.inset-0 button', t: /^Ya, Tandai Dikirim/ }, { k: 122, w: 'Dikirim.', nama: 'Ya, Tandai Dikirim (3)', muat: async () => { await hilang(R, 'Ya, Tandai Dikirim|Menandai…')(); await R.jeda(3500); } }); await cek(R, '14c');
    }
    if (process.env.BAGIAN) await R.segmen('14', true);
    await daftar(R, 'dikirim', kp(SALWA)); await R.teks(1500, 'main'); await cek(R, '14d'); if (process.env.BAGIAN === 'lihat') return;
    await keY(R, kp(SALWA), 420); await R.diam({ k: 123, w: 0.1, label: 'Sedang Dikirim' }); await R.sorot(di(SALWA, /^(No\. )?Resi/), { k: 123, w: 'tidak', w2: -0.05, nama: 'resi belum ada', tepi: 5 });
    await R.sorot(kp(SALWA), { k: 124, w: 'pindah', w2: 'Dikirim,', nama: 'paket Salwa', tepi: 0 });
    await tampil(R, '609A9C39'); await daftar(R, 'siap-kirim', kp(TIARA)); await R.diam({ k: 125, w: 0.1, label: 'Siap Kirim' }); await R.sorot(kp(TIARA), { k: 125, w: 'masih', w2: -0.05, nama: 'belum selesai', tepi: 0 }); await cek(R, '14e'); await tampil(R);
  },
  /** Berkas Excel resi untuk Impor: hasil Ekspor asli, hanya baris Salwa, Bella, Fira, kolom Nomor Resi diisi (scripts/rekam/A16-isi-resi.py). */
  siap15: async (R) => {
    await daftar(R, 'dikirim', kp(SALWA));
    const b64 = await R.page.evaluate(async () => { const r = await fetch('/api/admin/orders/resi-excel', { cache: 'no-store' }); const b = new Uint8Array(await r.arrayBuffer()); let s = ''; for (const x of b) s += String.fromCharCode(x); return btoa(s); });
    fs.writeFileSync(path.join(process.env.REEL, 'ekspor.xlsx'), Buffer.from(b64, 'base64')); console.log(b64.length);
  },
  // 15. Resi (k126–k136). (*) Simpan Resi (3) dari hasil Impor.
  s15: async (R) => {
    const cb = (id) => ({ css: 'input[type=checkbox]', dalam: kp(id) }), det = (id) => ({ css: 'main button,main a', t: 'Detail', dalam: kp(id) }), ir = tb('Input Resi (Menyusul)');
    const kr = { css: '.fixed.inset-0 input[placeholder^="Resi"]' }, sp = { css: '.fixed.inset-0 button', t: /^Simpan Resi/ };
    await tampil(R); await daftar(R, 'dikirim', kp(SALWA)); await keY(R, kp(SALWA), 420); await R.segmen('15');
    await R.sorot(sub('Sedang Dikirim'), { k: 126, w: 'Sedang', w2: -0.05, nama: 'Sedang Dikirim', tepi: 4 });
    await R.klik(det(SALWA), { k: 127, w: 'Detail,', nama: 'Detail', muat: ada(R, ir, 2000) }); await R.gulir(ir, 470, { k: 127, w: 'lalu', ms: 450 });
    await R.klik(ir, { k: 127, w: 'Resi', nama: 'Input Resi (Menyusul)', muat: ada(R, { css: '.fixed.inset-0 input' }, 1200) }); await cek(R, '15a'); await R.teks(500, '.fixed.inset-0');
    await daftar(R, 'dikirim', kp(BELLA)); await keY(R, kp(BELLA), 330); await R.diam({ k: 128, w: 0.1, label: 'Sedang Dikirim' });
    await R.klik(cb(BELLA), { k: 128, w: 'centang', nama: 'centang Bella', muat: async () => R.jeda(700) }); await R.gulir(kp(FIRA), 330, { k: 128, w: 'paketnya,', ms: 350 }); await R.klik(cb(FIRA), { k: 128, w: 'lalu', nama: 'centang Fira', muat: async () => R.jeda(700) }); await cek(R, '15b');
    await R.klik({ css: 'button', t: /^Isi Resi/, n: -1 }, { k: 128, w: 'Resi.', nama: 'Isi Resi (2)', muat: ada(R, kr, 1200) });
    await (await R.el({ ...kr, n: 0 })).evaluate((e) => e.focus()); await R.ketik('JX0000160012', { k: 129, w: 'Tempel', per: 0.03 }); await R.page.keyboard.press('Enter'); await R.jeda(300); await R.ketik('JX0000160013', { k: 129, w: 'tekan', per: 0.03 }); await lepas(R); await cek(R, '15c');
    await R.sorot(sp, { k: 129, w: 'Simpan', w2: -0.05, nama: 'Simpan Resi (2)', tepi: 3 });
    const xb = [tb('Ekspor Excel'), tb('Impor Resi')];
    await daftar(R, 'dikirim', kp(SALWA)); await R.diam({ k: 130, w: 0.4, label: 'Sedang Dikirim' }); await R.sorot(xb, { k: 130, w: 'sekaligus', w2: -0.05, nama: 'Ekspor Excel dan Impor Resi', tepi: 4 }); await cek(R, '15d');
    await R.klik(xb[0], { k: 131, w: 'Excel.', nama: 'Ekspor Excel', muat: async () => R.jeda(3500) });
    const T = [['No. Kirim', 'Nama Penerima', 'Kota', 'Ekspedisi', 'Tanggal Kirim', 'Nomor Resi'], ['#EBE69956', 'Rani', 'Bandung', 'J&T EZ', '25 Des', ''], ['#7C405627', 'Salwa', 'Yogyakarta', 'J&T EZ', '25 Des', ''], ['#2C8A3EFD', 'Fira', 'Bandung', 'J&T EZ', '25 Des', '']];
    await R.page.evaluate(fs.readFileSync(path.join(__dirname, 'excel-tiruan.js'), 'utf8'));
    const xl = async (f, ...a) => { await R.page.evaluate(([f, a]) => { window.__xl[f](...a); const e = document.getElementById('lembar'); e.style.zoom = '0.64'; e.insertAdjacentHTML('beforeend', '<style>#lembar td,#lembar th{height:46px!important}</style>'); }, [f, a]); await R.jeda(250); };
    await xl('buka', T, { nama: 'Resi Sedang Dikirim', lebar: [76, 104, 84, 70, 98, 112] }); await R.diam({ k: 131, w: 'Isinya', label: 'file Excel' }); await cek(R, '15e');
    await xl('pilih', 0, 5, 3, 5); await R.diam({ k: 132, w: 'kolom', tempat: true, label: 'kolom Nomor Resi' }); const N = ['JX0000160012', 'JX0000160011', 'JX0000160013'];
    for (const [i, v] of N.entries()) { await xl('isi', i + 1, 5, v); await xl('pilih', i + 1, 5); await R.diam({ k: 132, w: 1.5 + i * 0.5, tempat: true, label: v }); }
    await daftar(R, 'dikirim', kp(SALWA)); await R.diam({ k: 133, w: 'Sedang', label: 'Sedang Dikirim' });
    const berkas = path.join(process.env.W, 'reel/resi-isi.xlsx'); if (!fs.existsSync(berkas)) return console.log('belum ada resi-isi.xlsx');
    await R.klik(xb[1], { k: 133, w: 'Resi,', nama: 'Impor Resi', aksi: async () => { await R.page.locator('input[aria-label="File Excel resi"]').setInputFiles(berkas); }, muat: ada(R, sp, 1500) }); await cek(R, '15f'); await R.teks(900, '.fixed.inset-0');
    await R.sorot([{ ...kr, n: 0 }, { ...kr, n: 2 }], { k: 134, w: 'resinya', w2: 'terisi.', nama: 'resi terisi', tepi: 5 });
    if (!JADI) return;
    await R.klik(sp, { k: 134, w: 'Resi.', nama: 'Simpan Resi (3)', muat: ada(R, { css: '.fixed.inset-0 button', t: 'Kabari' }, 1500) }); await cek(R, '15g');
    await R.klik({ css: '.fixed.inset-0 button', t: 'Kabari' }, { k: 135, w: 'Kabari.', nama: 'Kabari', muat: tiruWA(R, 'Fira') }); await cek(R, '15h'); await tutupWA(R);
    await buka(R, D(INTAN), 'Ganti Alamat'); await keY(R, tb('Input Resi & Kirim'), 470); await R.diam({ k: 136, w: 0.6, label: 'Detail Intan' }); await R.sorot(tb('Input Resi & Kirim'), { k: 136, w: 'Input', w2: -0.05, nama: 'Input Resi & Kirim', tepi: 4 }); await cek(R, '15i');
  },
  // 16. Paket khusus (k137–k143): Resi Sendiri dan COD milik "UJI A16 Coba", hanya tampil di langkah ini.
  s16: async (R) => {
    const YULI = 'efd6e65c', NITA = '8bbded62', MEGA = '543e443b-aa03-4421-9a65-16359e71e8a3', utama = R.page, kh = (v) => R.page.evaluate((v) => (v ? localStorage.setItem('a16khusus', '1') : localStorage.removeItem('a16khusus')), v);
    await kh(1); const baru = async (id) => { await daftar(R, 'dikemas', kp(id)); await keY(R, kp(id), 420); };
    await baru(YULI); await R.segmen('16');
    await R.sorot([di(YULI, 'Resi Sendiri')], { k: 137, w: 'caranya', w2: -0.05, nama: 'label khusus', tepi: 5 });
    await R.sorot(di(YULI, 'Resi Sendiri'), { k: 138, w: 'Resi', w2: 'artinya', nama: 'Resi Sendiri', tepi: 5 }); await R.sorot(di(YULI, /^Ongkir/), { k: 138, w: 'memesan', w2: -0.05, nama: 'Ongkir dibayarkan pembeli', tepi: 4 }); await cek(R, '16a');
    await R.klik({ css: 'main button,main a', t: 'Detail', dalam: kp(YULI) }, { k: 139, w: 'cetak', nama: 'Detail', muat: ada(R, 'Ganti Alamat', 2000) }); await cek(R, '16b'); await R.teks(2200, 'main');
    await R.gulir(tb(/^Cetak Label Resi Saja/), 470, { k: 139, w: 'resi', ms: 500 }); await R.sorot(tb(/^Cetak Label Resi Saja/), { k: 139, w: 'dari', w2: -0.05, nama: 'Cetak Label Resi Saja', tepi: 4 }); await cek(R, '16c');
    await baru(MEGA); await R.diam({ k: 140, w: 0.05, label: 'Dikemas' }); await R.sorot(di(MEGA, 'Ambil di Tempat'), { k: 140, w: 'Ambil', w2: -0.05, nama: 'Ambil di Tempat', tepi: 5 }); await cek(R, '16d');
    await buka(R, D(MEGA), 'Ganti Alamat'); await keY(R, tb('Sudah Diambil'), 490); await R.diam({ k: 141, w: 'Kalau', label: 'Detail Mega' }); await R.sorot(tb('Sudah Diambil'), { k: 141, w: 'klik', w2: -0.05, nama: 'Sudah Diambil', tepi: 4 });
    await buka(R, D(BELLA), 'Dokumen & Cetak'); const pg = R.page.context().waitForEvent('page', { timeout: 20000 }); await R.ketuk(tb(/^Cetak (Ulang )?Alamat/)); await R.pindah(await pg); await R.jeda(2500); await rapiLabel(R.page); await R.diam({ k: 142, w: 0.1, label: 'label dropship' }); await cek(R, '16e'); await R.teks(500);
    await R.sorot({ css: '.sender' }, { k: 142, w: 'nama', w2: -0.05, nama: 'nama pengirim', tepi: 5 }); await R.page.close(); await R.pindah(utama);
    await baru(NITA); await R.diam({ k: 143, w: 0.05, label: 'Dikemas' }); await R.sorot(di(NITA, 'J&T EZ (COD)'), { k: 143, w: 'COD', w2: 'ongkirnya', nama: 'COD', tepi: 5 }); await R.sorot(di(NITA, /^COD · tagih/), { k: 143, w: 'dibayar', w2: -0.05, nama: 'dibayar saat sampai', tepi: 4 }); await cek(R, '16f'); await kh(0);
  },
  // 17. Terkirim dan Tertinggal (k144–k151). (*) Tandai Diterima paket Salwa; Tandai Terkirim (2) hanya disorot.
  s17: async (R) => {
    const td = tb('Tandai Diterima'), cb = (id) => ({ css: 'input[type=checkbox]', dalam: kp(id) }), nm = (n) => ({ css: 'main button,main a', t: new RegExp(`^${n}`) });
    if (!process.env.BAGIAN) {
      await daftar(R, 'dikirim', kp(SALWA)); await keY(R, kp(SALWA), 420); await R.segmen('17');
      await R.sorot(di(SALWA, 'Salwa', 1), { k: 144, w: 'Paket', w2: 'sampai?', nama: 'Salwa', tepi: 4 }); await R.sorot(di(SALWA, 'Sedang Dikirim'), { k: 144, w: 'mengonfirmasinya', w2: -0.05, nama: 'Sedang Dikirim', tepi: 5 });
      await R.klik({ css: 'main button,main a', t: 'Detail', dalam: kp(SALWA) }, { k: 145, w: 'membuka', nama: 'Detail', muat: ada(R, td, 2000) }); await R.gulir(td, 470, { k: 145, w: 'paketnya,', ms: 450 }); await cek(R, '17a');
      if (JADI) {
        await R.tiruDialog('Tandai Diterima', 'Tandai paket ini sudah diterima pembeli? Status ini tidak bisa dikembalikan ke Sedang Dikirim.');
        await R.klik(td, { k: 145, w: 'Diterima.', nama: 'Tandai Diterima', muat: async () => R.jeda(500) }); await cek(R, '17b');
        await R.klik({ css: '#tiruan button', n: 1 }, { k: 146, w: 0.1, nama: 'Oke', muat: async () => { await R.el({ t: 'Kembalikan ke Siap Packing' }).catch(() => {}); await R.page.waitForFunction(() => ![...document.querySelectorAll('main button')].some((e) => /^(Tandai Diterima|Menandai)/.test(e.innerText)), null, { timeout: 40000 }); await R.jeda(3500); } }); await cek(R, '17c'); console.log(await R.page.evaluate(() => window.__ditanya));
      } else await R.sorot(td, { k: 145, w: 'klik', w2: -0.05, nama: 'Tandai Diterima', tepi: 4 });
    } else { await R.segmen('17', true); R.potong(+process.env.BAGIAN); }
    if (JADI) { await daftar(R, 'terkirim', kp(SALWA)); await R.page.evaluate(() => document.querySelectorAll('main *').forEach((e) => { if (e.scrollWidth > e.clientWidth + 40 && /Terkirim/.test(e.innerText) && e.clientHeight < 80) e.scrollLeft = 220; })); await R.jeda(400); await R.diam({ k: 146, w: 'pindah', label: 'Terkirim' }); await R.sorot(sub('Terkirim'), { k: 146, w: 'Terkirim,', w2: -0.05, nama: 'Terkirim', tepi: 4 }); await cek(R, '17d'); }
    await daftar(R, 'dikirim', kp(BELLA)); await keY(R, kp(BELLA), 330); await R.diam({ k: 147, w: 0.1, label: 'Sedang Dikirim' });
    await R.klik(cb(BELLA), { k: 147, w: 'centang', nama: 'centang Bella', muat: async () => R.jeda(700) }); await R.gulir(kp(FIRA), 330, { k: 147, w: 'di', ms: 350 }); await R.klik(cb(FIRA), { k: 147, w: 'Dikirim,', nama: 'centang Fira', muat: async () => R.jeda(700) });
    await R.sorot({ css: 'button', t: /^Tandai Terkirim/, n: -1 }, { k: 147, w: 'klik', w2: -0.05, nama: 'Tandai Terkirim (2)', tepi: 4 }); await cek(R, '17e');
    await daftar(R, 'dikemas', kp(INTAN)); await R.diam({ k: 148, w: 0.1, label: 'Dikemas' }); await R.gulir(sub('Tertinggal'), -1, { k: 148, w: 0.3, ms: 300 });
    await R.klik(sub('Tertinggal'), { k: 148, w: 'Tertinggal.', nama: 'Tertinggal', muat: ada(R, nm('Winda'), 2000) }); await cek(R, '17f');
    await R.sorot({ t: /^4 pcs sudah dibayar/ }, { k: 148, w: 'barang', w2: -0.05, nama: 'barang lunas belum masuk paket', tepi: 5 });
    await R.sorot(['Vina', 'Gita', 'Winda'].map((n, i) => ({ t: [/^42 hari/, /^31 hari/, /^28 hari/][i] })), { k: 149, w: 'berapa', w2: -0.05, nama: 'berapa hari menunggu', tepi: 5 });
    await R.klik(nm('Winda'), { k: 150, w: 'namanya', nama: 'Winda', muat: async () => R.jeda(2500) }); await cek(R, '17g');
    await R.sorot({ t: /ajukan Request Kirim baru/ }, { k: 150, w: 'cara', w2: -0.05, nama: 'cara mengirimnya', tepi: 5 });
    await R.sorot({ t: /^Sudah dibayar pembeli tapi belum masuk/ }, { k: 151, w: 'kosongkan', w2: -0.05, nama: 'kosongkan sampai nol', tepi: 5 });
  },
  // 18. Batal, kembalikan, retur (k152–k159): semua hanya dilihat, tidak dikonfirmasi.
  s18: async (R) => {
    const bt = tb('Batalkan Pengiriman'), ks = tb('Kembalikan ke Siap Packing'), rt = tb('Retur Barang');
    await daftar(R, 'dikemas', kp(INTAN)); await keY(R, kp(INTAN), 420); await R.segmen('18');
    await R.sorot(di(INTAN, 'Intan', 1), { k: 152, w: 'paketnya', w2: -0.05, nama: 'Intan', tepi: 4 });
    await R.klik({ css: 'main button,main a', t: 'Detail', dalam: kp(INTAN) }, { k: 153, w: 'Detail,', nama: 'Detail', muat: ada(R, bt, 2000) }); await R.gulir(bt, 470, { k: 153, w: 'lalu', ms: 450 });
    await R.klik(bt, { k: 153, w: 'Batalkan', nama: 'Batalkan Pengiriman', muat: ada(R, L('Ya, Batalkan'), 2500) }); await cek(R, '18a');
    await R.sorot(L(/^Semua barang akan/), { k: 154, w: 'Semua', w2: -0.05, nama: 'barang kembali ke Keep', tepi: 5 });
    await R.sorot(L(/^Tagihan ongkir/, 1), { k: 155, w: 'Tagihan', w2: -0.05, nama: 'tagihan ongkir', tepi: 5 });
    await R.sorot(L(/sudah dibayar Rp/), { k: 156, w: 'sudah', w2: -0.05, nama: 'batalkan pelunasannya dulu', tepi: 5 });
    await buka(R, D(FIRA), 'Kembalikan ke Siap Packing'); await R.diam({ k: 157, w: 0.1, label: 'Detail Fira' }); await R.gulir(ks, 500, { k: 157, w: 'padahal', ms: 700 }); await cek(R, '18b');
    await R.sorot(ks, { k: 157, w: 'Klik', w2: -0.05, nama: 'Kembalikan ke Siap Packing', tepi: 4 });
    await R.gulir({ t: /^JX0000160013$/ }, 400, { k: 158, w: 0.2, ms: 700 }); await R.sorot({ t: /^JX0000160013$/ }, { k: 158, w: 'resinya', w2: -0.05, nama: 'resi tetap', tepi: 5 }); await cek(R, '18c');
    await R.gulir(rt, 500, { k: 159, w: 0.2, ms: 700 }); await R.sorot(rt, { k: 159, w: 'pakai', w2: -0.05, nama: 'Retur Barang', tepi: 4 });
  },
  // 19. Urutan harian (k160–k169).
  s19: async (R) => {
    const TIARA = '609a9c39', cb = { css: 'input[type=checkbox]', dalam: kp(TIARA) }, pb = { t: /^Paket Belum Diterima$/ }, bar = (t) => ({ css: 'button', t, n: -1 });
    await tampil(R, '609A9C39'); await daftar(R, 'dikemas', kp(INTAN)); await R.segmen('19');
    await R.sorot(tb('Pengiriman'), { k: 160, w: 'Supaya', w2: 'terlewat,', nama: 'Pengiriman', tepi: 2 }); await R.sorot(sub('Dikemas'), { k: 161, w: 'Dikemas.', w2: 'ongkir', nama: 'Dikemas', tepi: 4 });
    await R.gulir(kp(INTAN), 400, { k: 161, w: 'belum', ms: 600 }); await R.sorot(di(INTAN, 'Siap Packing'), { k: 161, w: 'pilah', w2: -0.05, nama: 'Siap Packing', tepi: 5 }); await cek(R, '19a');
    await buka(R, D(INTAN), 'Ganti Alamat'); await keY(R, tb('Tandai Siap Kirim'), 470); await R.diam({ k: 162, w: 0.1, label: 'Detail Intan' }); await R.sorot(tb('Tandai Siap Kirim'), { k: 162, w: 'tandai', w2: -0.05, nama: 'Tandai Siap Kirim', tepi: 4 });
    await daftar(R, 'siap-kirim', kp(TIARA)); await R.diam({ k: 163, w: 0.1, label: 'Siap Kirim' }); await R.sorot(tb('Rekap Produk'), { k: 163, w: 'ambil', w2: 'barangnya,', nama: 'Rekap Produk', tepi: 4 });
    await R.klik(cb, { k: 163, w: 'kemas,', nama: 'centang Tiara', muat: async () => R.jeda(900) }); await R.sorot(bar(/^Cetak Label Alamat/), { k: 163, w: 'cetak', w2: -0.05, nama: 'Cetak Label Alamat', tepi: 3 }); await cek(R, '19b');
    await R.sorot(bar(/^Tandai Sedang Dikirim/), { k: 164, w: 'tandai', w2: -0.05, nama: 'Tandai Sedang Dikirim', tepi: 4 }); await tampil(R);
    await daftar(R, 'dikirim', kp(FIRA)); await R.diam({ k: 165, w: 0.1, label: 'Sedang Dikirim' }); await R.sorot(tb('Impor Resi'), { k: 165, w: 'isi', w2: 'resinya,', nama: 'Impor Resi', tepi: 4 });
    await buka(R, D(FIRA), 'Kembalikan ke Siap Packing'); await keY(R, tb('Kabari Resi ke WhatsApp'), 440); await R.diam({ k: 165, w: 'lalu', label: 'Detail Fira' }); await R.sorot(tb('Kabari Resi ke WhatsApp'), { k: 165, w: 'kabari', w2: -0.05, nama: 'Kabari Resi ke WhatsApp', tepi: 3 }); await cek(R, '19c');
    await R.buka('/admin/orders?tab=pengiriman&sub=tertinggal'); await R.el({ t: /^4 pcs sudah dibayar/ }, 25000); await R.jeda(1500); await R.page.evaluate(() => document.querySelectorAll('main *').forEach((e) => { if (e.scrollWidth > e.clientWidth + 40 && /Terkirim/.test(e.innerText) && e.clientHeight < 80) e.scrollLeft = 220; })); await R.jeda(400); await R.diam({ k: 166, w: 0.1, label: 'Tertinggal' }); await R.sorot(sub('Tertinggal'), { k: 166, w: 'cek', w2: 'Tertinggal,', nama: 'Tertinggal', tepi: 3 }); await cek(R, '19d');
    await R.buka('/admin/pusat-tindakan'); await R.el(pb, 25000); await R.jeda(3000); await keY(R, pb, 440); await R.diam({ k: 166, w: 'dan', label: 'Pusat Tindakan' }); await R.sorot(pb, { k: 166, w: 'Belum', w2: -0.05, nama: 'Paket Belum Diterima', tepi: 5 }); await cek(R, '19e');
    await R.klik(pb, { k: 167, w: 0.3, nama: 'Paket Belum Diterima', muat: ada(R, tb('Detail Pengiriman'), 2500) }); await cek(R, '19f'); await R.sorot({ t: /^Paket Dikirim 14 hari lalu/ }, { k: 167, w: '14', w2: -0.05, nama: '14 hari lebih', tepi: 5 });
    await daftar(R, 'dikemas', kp(INTAN)); await R.diam({ k: 168, w: 0.1, label: 'Dikemas' }); await R.klik(sub('Siap Kirim'), { k: 168, w: 'semua', nama: 'Siap Kirim', muat: async () => R.jeda(2500) }); await R.klik(sub('Sedang Dikirim'), { k: 168, w: 'jelas', nama: 'Sedang Dikirim', muat: ada(R, kp(FIRA), 1500) }); await cek(R, '19g');
    await R.gulir(kp(FIRA), 400, { k: 169, w: 0.2, ms: 1200 });
  },
  /** Pengganti alur kirim baru (29 Des 2026), paket Rani dari ep14 dan ep15. k = nomor kalimat SESUDAH tiga kalimat baru disisipkan (lama 140 = 143). */
  gSiap: async (R) => { for (const id of [SINTA, WATI]) { await R.buka(D(id)); await R.ketuk(tb('Tandai Siap Kirim')); await R.jeda(3500); await cek(R, id.slice(0, 4)); } },
  g13: async (R) => {
    const cb = (id) => ({ css: 'input[type=checkbox]', dalam: kp(id) });
    await daftar(R, 'siap-kirim', kp(SINTA)); await R.segmen('13'); await R.diam({ k: 118, w: 'Kembali', label: 'Siap Kirim' }); await R.gulir(kp(WATI), 330, { k: 118, w: 'Siap', ms: 500 });
    await R.klik(cb(WATI), { k: 118, w: 'centang', nama: 'centang Bu Wati', muat: async () => R.jeda(700) }); await R.gulir(kp(SINTA), 330, { k: 119, w: 0, ms: 400 });
    await R.klik(cb(SINTA), { k: 119, w: 'muncul', nama: 'centang Bu Sinta', muat: async () => R.jeda(700) });
    await R.sorot({ css: 'button', t: /^Cetak Label/ }, { k: 119, w: 'Cetak', w2: -0.05, nama: 'Cetak Label (2)', tepi: 3 }); await cek(R, '13e');
  },
  g16: async (R) => {
    const PDF = '686b0a42-39f7-4643-bc59-9259e4e262ef', NOMOR = 'b0068be0-bb5d-4854-b67b-bfa8d6910974', cr = tb(/^Cetak Resi dari Pembeli/), cl = tb(/^Cetak Label Resi 10/), gr = tb('Ganti Resi');
    await daftar(R, 'dikemas', kp(PDF)); await keY(R, kp(PDF), 420); await R.segmen('16');
    await R.sorot([di(PDF, 'Resi Sendiri')], { k: 137, w: 'caranya', w2: -0.05, nama: 'label khusus', tepi: 5 });
    await R.sorot(di(PDF, 'Resi Sendiri'), { k: 138, w: 'Resi', w2: 'artinya', nama: 'Resi Sendiri', tepi: 5 }); await R.sorot(di(PDF, /^Ongkir/), { k: 138, w: 'memesan', w2: -0.05, nama: 'Ongkir dibayarkan pembeli', tepi: 4 }); await cek(R, '16a');
    await R.klik({ css: 'main button,main a', t: 'Detail', dalam: kp(PDF) }, { k: 139, w: 'Detail,', nama: 'Detail', muat: ada(R, cr, 2000) });
    await R.gulir(cr, 470, { k: 139, w: 'lalu', ms: 500 }); await R.sorot(cr, { k: 139, w: 'Cetak', w2: -0.05, nama: 'Cetak Resi dari Pembeli (PDF)', tepi: 4 }); await cek(R, '16b');
    await buka(R, D(PDF), cr); await R.diam({ k: 140, w: 0.05, label: 'Tujuan Pengiriman' }); await R.sorot({ t: /^Nama penerima, alamat, dan pengirimnya/ }, { k: 140, w: 'sudah', w2: -0.05, nama: 'alamat ada di resi', tepi: 5 });
    await buka(R, D(NOMOR), cl); await keY(R, cl, 470); await R.diam({ k: 141, w: 0.05, label: 'Detail paket bernomor resi' }); await R.sorot({ t: /^SPX•+04$/ }, { k: 141, w: 'nomor', w2: 'resinya,', nama: 'nomor resi', tepi: 5 }); await R.sorot(cl, { k: 141, w: 'Cetak', w2: -0.05, nama: 'Cetak Label Resi 10×10', tepi: 4 }); await cek(R, '16c');
    await R.sorot(gr, { k: 142, w: 'Ganti', w2: -0.05, nama: 'Ganti Resi', tepi: 4 });
  },
  g19: async (R) => {
    const cb = { css: 'input[type=checkbox]', dalam: kp(SINTA) }, bar = (t) => ({ css: 'button', t, n: -1 });
    await daftar(R, 'siap-kirim', kp(SINTA)); await R.segmen('19'); await R.diam({ k: 166, w: 0.1, label: 'Siap Kirim' }); await R.sorot(tb('Rekap Produk'), { k: 166, w: 'ambil', w2: 'barangnya,', nama: 'Rekap Produk', tepi: 4 });
    await R.klik(cb, { k: 166, w: 'kemas,', nama: 'centang Bu Sinta', muat: async () => R.jeda(900) }); await R.sorot(bar(/^Cetak Label/), { k: 166, w: 'cetak', w2: -0.05, nama: 'Cetak Label', tepi: 3 });
    await R.sorot(bar(/^Tandai Sedang Dikirim/), { k: 167, w: 'tandai', w2: -0.05, nama: 'Tandai Sedang Dikirim', tepi: 4 }); await cek(R, '19b');
  },
};
