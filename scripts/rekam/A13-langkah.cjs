/**
 * Langkah rekam A13 (dijalankan reel.cjs). `sNN` = potongan langkah NN. k = nomor kalimat, w = kata yang diucapkan atau detik.
 * Klik bertanda (*) menyimpan ke toko contoh: aturan khusus Tunik Kirana / Kerudung Kirana, dimatikan lagi sesudah direkam.
 */
const path = require('path');
const T = { tempat: true };
const tb = (t, n = 0) => ({ css: 'main button', t, n }), kolom = (p, n = 0) => ({ css: `main input[placeholder="${p}"]`, n });
/** Judul bagian ("2B · Cara berlaku untuk reseller") tampil huruf besar (CSS). */
const J = (t, n = 0) => ({ t: new RegExp(t, 'i'), n }), K = (t, n = 0) => ({ ...J(t, n), naik: 'kartu' });
const lab = (t) => ({ css: 'main label', t: t instanceof RegExp ? t : new RegExp(`^${t}`) });
const pilih = async (R, d) => (await R.el(d)).evaluate((e) => { e.focus(); e.select?.(); });
const isi = async (R, d, v) => { await pilih(R, d); await R.page.keyboard.press('Backspace'); if (v !== '') await R.page.keyboard.type(v); await R.jeda(150); };
const lepas = (R) => R.page.evaluate(() => document.activeElement?.blur());
const tap = async (R, d, ms = 250) => { await (await R.el(d)).evaluate((e) => e.scrollIntoView({ block: 'center' })); await (await R.el(d)).tap(); await R.jeda(ms); };
const keY = async (R, d, y) => { await (await R.el(d)).evaluate((e, y) => { const b = e.getBoundingClientRect(); scrollTo(0, scrollY + b.top + b.height / 2 - y); }, y); await R.jeda(200); };
const cek = (R, n) => R.foto(`cek-${n}`);

/** Kolom tanggal bawaan HP tidak ikut terpotret: kalendernya digambar tiruannya. */
const nilai = async (R, d, v) => { await (await R.el(d)).evaluate((e, v) => { Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set.call(e, v); e.dispatchEvent(new Event('input', { bubbles: true })); e.dispatchEvent(new Event('change', { bubbles: true })); e.blur(); }, v); await R.jeda(300); };
const kalender = (R, th, bl, nama) => R.page.evaluate(([th, bl, nama]) => {
  document.getElementById('kal')?.remove(); const d = document.createElement('div'); d.id = 'kal';
  d.innerHTML = `<style>#kal{position:fixed;inset:0;z-index:2147483647;background:rgba(0,0,0,.45);display:grid;place-items:center;font-family:Inter,Roboto,sans-serif}#kal>div{width:326px;background:#fff;border-radius:22px;padding:20px 18px 16px;color:#222126}
    #kal b{display:block;font-size:17px;margin:0 6px 12px}#kal section{display:grid;grid-template-columns:repeat(7,1fr);text-align:center}#kal u{text-decoration:none;font-size:12px;color:#7a7884;padding:6px 0}#kal i{font-style:normal;font-size:16px;line-height:40px;height:40px;border-radius:50%}</style><div><b>${nama} ${th}</b><section></section></div>`;
  const s = d.querySelector('section'); for (const h of ['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min']) { const u = document.createElement('u'); u.textContent = h; s.appendChild(u); }
  for (let i = 0; i < (new Date(th, bl - 1, 1).getDay() + 6) % 7; i++) s.appendChild(document.createElement('span'));
  for (let t = 1; t <= new Date(th, bl, 0).getDate(); t++) { const i = document.createElement('i'); i.dataset.t = t; i.textContent = t; s.appendChild(i); }
  document.body.appendChild(d);
}, [th, bl, nama]);
const tgl = (t) => ({ css: `#kal i[data-t="${t}"]` });
const pilihTgl = (R, d, v) => async () => { await R.page.evaluate(() => document.getElementById('kal')?.remove()); await nilai(R, d, v); };

/** Pemilih produk satu layar: sesudah terbuka semua halamannya dimuat dulu (barang selain contoh disembunyikan A13-samarkan.js). */
const buka = (R, cari) => async () => { await R.el({ t: 'Pilih Produk' }); for (let i = 0; i < 6 && !(await ada(R, cari)); i++) { await R.page.evaluate(() => [...document.querySelectorAll('div.fixed button')].find((b) => /^Muat lebih banyak/.test(b.innerText))?.click()); await R.jeda(900); } await R.page.evaluate(() => { for (const b of document.querySelectorAll('div.fixed button')) if (/^Muat lebih banyak/.test(b.innerText)) b.style.display = 'none'; }); await R.jeda(600); };
const ada = (R, t) => R.page.evaluate((t) => [...document.querySelectorAll('div.fixed *')].some((e) => e.children.length === 0 && e.textContent.trim() === t && e.getClientRects().length), t);
const barang = (t) => ({ t, naik: 'tombol', dalam: { css: 'div.fixed.inset-0', t: /Pilih Produk/ } });
const selesai = { t: /^Selesai ·/, naik: 'tombol' };

/** Halaman toko seperti yang dilihat pengunjung yang belum masuk: peramban terpisah tanpa sesi. */
let tamu;
const keTamu = async (R) => {
  const b = R.page.context().browser(), c = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 3, isMobile: true, hasTouch: true, serviceWorkers: 'block', locale: 'id-ID', timezoneId: 'Asia/Jakarta' });
  for (const f of ['reel-halaman.js', 'A13-samarkan.js']) await c.addInitScript({ path: path.join(__dirname, f) });
  tamu = c; const admin = R.page; await R.pindah(await c.newPage()); return async () => { await c.close(); await R.pindah(admin); };
};
// Tunggu gambar di layar saja; yang di bawah layar dimuat malas.
const gambar = async (R) => { await R.page.waitForFunction(() => [...document.images].every((i) => { const r = i.getBoundingClientRect(); return r.bottom < 0 || r.top > innerHeight || r.right < 0 || r.left > innerWidth || i.complete; })).catch(() => {}); await R.jeda(1500); };
/** Peringatan bentrok dengan aturan uji lama milik toko contoh, tidak ada hubungannya dengan contoh di video. */
const sembunyi = (R) => R.page.evaluate(() => { const f = () => { for (const e of document.querySelectorAll('main div, main p')) if (e.style.display !== 'none' && /^Bentrok dengan aturan “UJI/.test((e.innerText ?? '').trim())) { e.style.setProperty('display', 'none', 'important'); } for (const e of document.querySelectorAll('main section button')) if (/^UJI /.test((e.innerText ?? '').trim())) (e.closest('li') ?? e).style.setProperty('display', 'none', 'important'); }; f(); window.__bentrok ??= setInterval(f, 60); });
/** Tab toko dengan sesi mitra Ratna (A13-siapkan.cjs: masuk). */
const keRatna = async (R) => { const admin = R.page, p = await admin.context().newPage(); await R.pindah(p); return async () => { await p.close(); await R.pindah(admin); }; };

const PD = '/admin/promo-diskon', menu = (t) => ({ t, naik: 'tombol' });
const persen = tb('Diskon %'), rupiah = tb('Potongan Rp'), besar = { css: 'main input[inputmode]', dalam: K('^2 · Besar potongan') };
const final = tb(/^Harga promo final/), coret = tb(/^Diskon harga coret/);

module.exports = {
  lihat: async (R) => { for (const [n, u] of process.env.LIHAT.split(',').map((x) => x.split('='))) { await R.buka(u); await R.foto(`lihat-${n}`); await R.teks(1500, 'main'); } },
  foto: async (R) => { await R.foto('sekarang'); await R.teks(3000, 'main'); },

  // 2. Promo: nama, tanggal, besar potongan.
  s02: async (R) => {
    const mulai = { css: 'main input[type=datetime-local]', n: 0 }, akhir = { css: 'main input[type=datetime-local]', n: 1 }, info = { t: /^Kampanye Promo mengubah/ }, nama = kolom('Cuci Gudang Agustus');
    await R.buka(PD); await R.segmen('02');
    await R.klik(menu('Promo / Cuci Gudang'), { k: 10, w: 'Cuci', nama: 'Promo / Cuci Gudang', muat: 'Buat Kampanye Promo' });
    await R.sorot(info, { k: 11, w: 'menghabiskan', w2: -0.05, nama: 'Promo / Cuci Gudang', tepi: 5 });
    await R.sorot(info, { k: 12, w: 'promo', w2: -0.05, nama: 'periode tertentu', tepi: 5 });
    await R.sorot(info, { k: 13, w: 'banyak', w2: -0.05, nama: 'banyak produk', tepi: 5 });
    await R.klik(menu('Buat Kampanye Promo'), { k: 14, w: 'Kampanye', nama: 'Buat Kampanye Promo', muat: async () => { await R.el(coret, 30000); await R.el(tb('Reseller'), 40000).catch(() => {}); } });
    await R.klik(nama, { k: 14, w: 'namanya,', nama: 'Nama Kampanye' }); await R.ketik('Cuci Gudang Kirana', { k: 14, w: 'Cuci', per: 0.055 }); await lepas(R);
    await R.klik(mulai, { k: 15, w: 'Mulai', nama: 'Mulai', muat: () => kalender(R, 2026, 12, 'Desember') });
    await R.klik(tgl(24), { k: 15, w: 1.4, nama: 'tanggal 24', muat: pilihTgl(R, mulai, '2026-12-24T00:00') });
    await R.klik(akhir, { k: 15, w: 2.4, nama: 'Berakhir', muat: () => kalender(R, 2026, 12, 'Desember') });
    await R.klik(tgl(31), { k: 15, w: 3.4, nama: 'tanggal 31', muat: pilihTgl(R, akhir, '2026-12-31T23:59') });
    await R.gulir(J('^2 · Besar potongan'), 300, { k: 16, w: 0.0, ms: 500 });
    await R.klik(persen, { k: 16, w: 'Diskon', nama: 'Diskon %' });
    await R.klik(besar, { k: 16, w: 'lalu', nama: 'besar potongan' }); await R.ketik('20', { k: 16, w: '20.', per: 0.12 }); await lepas(R);
    await R.diam({ k: 17, w: 0.0, ...T }); await R.sorot(besar, { k: 17, w: 'jadi', w2: -0.05, nama: 'potongan 20%', tepi: 3 });
    await R.klik(rupiah, { k: 18, w: 'Potongan', nama: 'Potongan Rp' });
    await R.klik(besar, { k: 19, w: 'isi', nama: 'besar potongan' }); await R.ketik('25000', { k: 19, w: '25', per: 0.09 }); await lepas(R);
    await R.sorot(besar, { k: 19, w: 'harganya', w2: -0.05, nama: 'potongan 25 ribu', tepi: 3 });
    await R.klik(persen, { k: 20, w: 'contoh', nama: 'Diskon %' }); await isi(R, besar, ''); await R.ketik('20', { k: 20, w: '20', per: 0.12 }); await lepas(R); await cek(R, 'akhir02');
  },
  // 3. Harga promo untuk mitra.
  s03: async (R) => {
    const b = K('Cara berlaku untuk reseller'), pos = lab('Berlaku juga di Kasir'), batas = lab('Promo tidak boleh lebih mahal'), kuota = kolom('tanpa batas');
    await R.segmen('03');
    await R.gulir(b, 440, { k: 21, w: 0.0, ms: 650 });
    await R.sorot([final, coret], { k: 21, w: 'dua', w2: -0.05, nama: 'dua cara', tepi: 3 });
    await R.klik(final, { k: 22, w: 'promo', nama: 'Harga promo final' });
    await R.sorot(final, { k: 22, w: 'Semua', w2: -0.05, nama: 'semua pembeli', tepi: 3 });
    await R.sorot(final, { k: 23, w: 'Diskon', w2: -0.05, nama: 'diskon level tidak dihitung', tepi: 3 });
    await R.klik(coret, { k: 24, w: 'harga', nama: 'Diskon harga coret' });
    await R.sorot(coret, { k: 24, w: 'Dipotong', w2: -0.05, nama: 'promo dulu, lalu diskon level', tepi: 3 });
    await R.sorot(coret, { k: 25, w: 'mitra', w2: -0.05, nama: 'dipotong lagi', tepi: 3 });
    await R.sorot(coret, { k: 26, w: 'Jadinya', w2: -0.05, nama: 'harga mitra', tepi: 3 });
    await R.sorot(coret, { k: 27, w: 'untungnya', w2: -0.05, nama: 'Diskon harga coret', tepi: 3 });
    await R.klik(final, { k: 28, w: 'Harga', nama: 'Harga promo final' });
    await R.gulir(batas, 430, { k: 29, w: 0.0, ms: 600 });
    await R.sorot(batas, { k: 29, w: 'Promo', w2: -0.05, nama: 'batas harga level', tepi: 4 });
    await R.sorot({ css: 'input', dalam: batas }, { k: 30, w: 'Biarkan', w2: -0.05, nama: 'centang', tepi: 6 });
    await R.sorot(batas, { k: 31, w: 'harga', w2: -0.05, nama: 'batas harga level', tepi: 4 });
    await R.sorot(batas, { k: 32, w: 'tetap', w2: -0.05, nama: 'yang lebih murah', tepi: 4 });
    await R.sorot(pos, { k: 33, w: 'Centang', w2: -0.05, nama: 'Berlaku juga di Kasir', tepi: 4 });
    await R.gulir(kuota, 420, { k: 34, w: 0.0, ms: 500 });
    await R.sorot(kuota, { k: 34, w: 'dikosongkan.', w2: 'Kalau', nama: 'Kuota kampanye', tepi: 3 });
    await R.klik(kuota, { k: 34, w: 'diisi', nama: 'Kuota kampanye' }); await R.ketik('50', { k: 34, w: '50,', per: 0.12 }); await lepas(R); await cek(R, 'akhir03');
  },
  // 4. Pilih produk, potongan per ukuran, pratinjau.
  s04: async (R) => {
    const cak = K('Produk yang kena'), pp = { css: 'main button', t: /^Pilih Produk…/ }, kec = { css: 'main button', t: /^Pilih Produk yang Dikecualikan/ }, siapa = K('Siapa yang dapat promo'), xl = kolom('ikut potongan utama', 2), prv = K('Pratinjau dampak');
    await R.segmen('04');
    await R.gulir(cak, 430, { k: 35, w: 0.0, ms: 600 });
    await R.sorot([{ css: 'button', t: 'Semua', n: 1, dalam: cak }, { css: 'button', t: 'Merek', n: 0, dalam: cak }], { k: 35, w: 'Bisa', w2: 'atau', nama: 'Cakupan', tepi: 3 });
    await R.klik({ css: 'button', t: 'Produk', n: 0, dalam: cak }, { k: 35, w: 5.25, nama: 'Produk', muat: pp });
    await R.klik(pp, { k: 36, w: 'Produk,', nama: 'Pilih Produk', muat: buka(R, 'Tunik Kirana') }); await cek(R, 'pemilih');
    await R.klik(barang('Tunik Kirana'), { k: 36, w: 'Kirana,', nama: 'Tunik Kirana' });
    await R.klik(selesai, { k: 36, w: 'Selesai.', nama: 'Selesai' });
    await R.gulir(kec, 430, { k: 37, w: 0.0, ms: 500 });
    await R.sorot([J('^Kecuali'), kec], { k: 37, w: 'masukkan', w2: -0.05, nama: 'Kecuali', tepi: 4 });
    await R.gulir(siapa, 430, { k: 38, w: 0.0, ms: 450 });
    await R.sorot(siapa, { k: 38, w: 'Dapat', w2: -0.05, nama: 'Siapa yang Dapat Promo', tepi: 0 });
    await R.gulir(xl, 460, { k: 39, w: 0.0, ms: 500 });
    await R.sorot([kolom('ikut potongan utama', 0), xl], { k: 39, w: 'potongannya', w2: -0.05, nama: 'Potongan per Ukuran', tepi: 4 });
    await R.klik(xl, { k: 40, w: 'XL', nama: 'potongan XL' }); await R.ketik('30', { k: 40, w: '30', per: 0.12 }); await lepas(R);
    await R.sorot(kolom('ikut potongan utama', 2), { k: 40, w: 'Dari', w2: -0.05, nama: 'potongan XL', tepi: 3 });
  },
  // Potongan XL dikosongkan lagi (hanya contoh) supaya sama dengan harga di Pratinjau Dampak, lalu simpan (*).
  s04b: async (R) => {
    const prv = K('Pratinjau dampak'), xl = kolom('ikut potongan utama', 2), hrg = { t: /^Rp 150\.000/, dalam: prv, naik: 'kartu', lebar: 250 };
    await R.segmen('04', true); R.potong(17);
    if (await R.page.evaluate(() => [...document.querySelectorAll('main input')].some((e) => e.placeholder === 'ikut potongan utama' && e.value))) { await isi(R, xl, ''); await lepas(R); }
    await keY(R, xl, 460); await R.jeda(1200); await R.diam({ k: 41, w: 0.0, ...T }); await R.gulir(prv, 430, { k: 41, w: 0.22, ms: 500 });
    await R.sorot(hrg, { k: 41, w: 'Ada', w2: -0.05, nama: 'harga lama dan harga promo', tepi: 2 });
    await R.sorot(hrg, { k: 42, w: 'peringatannya', w2: -0.05, nama: 'Pratinjau Dampak', tepi: 2 });
    await R.klik(menu('Simpan Kampanye'), { k: 43, w: 'Simpan', nama: 'Simpan Kampanye', muat: { t: 'Matikan', naik: 'tombol' } }); // (*)
    await cek(R, 'simpan04');
  },
  s04c: async (R) => {
    const mati = { t: 'Matikan', naik: 'tombol' }, harga = { t: 'Rp 120.000', naik: 1 };
    await R.segmen('04', true); const a = R.jumlah((b) => b.k < 44); R.potong(a + 1);
    const tutup = await keTamu(R); await R.buka('/product/tunik-kirana'); await R.el('Rp 120.000'); await gambar(R); await R.page.evaluate(() => scrollTo(0, 170)); await R.jeda(400);
    await R.diam({ k: 44, w: 0.1, label: 'halaman produk' }); await cek(R, 'toko04');
    await R.sorot({ t: 'Rp 150.000' }, { k: 44, w: 'harga', w2: 'dicoret,', nama: 'harga lama', tepi: 4 });
    await R.sorot({ t: 'Rp 120.000' }, { k: 44, w: 'harga#2', w2: -0.05, nama: 'harga promo', tepi: 4 });
    await tutup(); await R.buka('/admin/promo'); await R.el(mati); await R.diam({ k: 45, w: 0.1, label: 'daftar promo' });
    await R.klik(mati, { k: 45, w: 'Matikan', nama: 'Matikan', muat: { t: 'Nyalakan', naik: 'tombol' } }); // (*)
    await R.sorot({ t: /^• Harga Pesanan:/ }, { k: 46, w: 'tetap', w2: -0.05, nama: 'harga pesanan tetap', tepi: 4 });
  },

  // 5. Voucher Produk: cara pakai, potongan, minimum, kuota.
  s05: async (R) => {
    const info = { t: /^Voucher memiliki dua metode/ }, jp = tb('Voucher Produk'), jo = tb('Voucher Ongkir'), nama = kolom('Hemat 10% Reseller Baru'), daftar = tb('Tampil di Daftar'), kode = tb('Pakai Kode');
    const draf = tb(/^Draft/), aktif = tb(/^Aktif/), pot = kolom('10'), maks = kolom('Kosongkan = tanpa plafon'), min = kolom('0'), kuota = kolom('tak terbatas', 0), batas = kolom('tak terbatas', 1);
    await R.buka(PD); await R.segmen('05');
    await R.klik(menu('Voucher'), { k: 47, w: 'Voucher.', nama: 'Voucher', muat: 'Buat Voucher' }); await gambar(R);
    await R.sorot(info, { k: 48, w: 'Cocok', w2: -0.05, nama: 'Voucher', tepi: 5 });
    await R.klik(menu('Buat Voucher'), { k: 49, w: 'Buat', nama: 'Buat Voucher', muat: async () => { await R.el(jp, 30000); await R.el(tb(/^Reseller/), 40000).catch(() => {}); } });
    await R.sorot([jp, jo], { k: 49, w: 'dua,', w2: -0.05, nama: 'dua jenis voucher', tepi: 4 });
    await R.klik(jp, { k: 50, w: 'Voucher', nama: 'Voucher Produk' });
    await R.klik(nama, { k: 50, w: 'Namanya', nama: 'Nama Voucher' }); await R.ketik('Hemat 10 Persen', { k: 50, w: 'Hemat', per: 0.055 }); await lepas(R);
    await R.sorot(daftar, { k: 51, w: 'Tampil', w2: -0.05, nama: 'Tampil di Daftar', tepi: 3 });
    await R.klik(kode, { k: 52, w: 'Pakai', nama: 'Pakai Kode' }); await cek(R, 'kode05');
    const kk = kolom('HEMAT10');
    await R.sorot(kk, { k: 52, w: 'mengetik', w2: -0.05, nama: 'kode voucher', tepi: 3 });
    await R.klik(kk, { k: 53, w: 'Kode', nama: 'kode voucher' }); await isi(R, kk, ''); await R.ketik('HEMAT10', { k: 53, w: 'HEMAT10.', per: 0.09 }); await lepas(R);
    await R.gulir(aktif, 430, { k: 54, w: 0.0, ms: 450 });
    await R.sorot(draf, { k: 54, w: 'awalnya', w2: 'Ganti', nama: 'Draft', tepi: 3 });
    await R.klik(aktif, { k: 54, w: 'Aktif,', nama: 'Aktif' });
    await R.gulir(maks, 440, { k: 55, w: 0.0, ms: 420 });
    await R.klik(pot, { k: 55, w: 'potongannya', nama: 'potongan' }); await R.ketik('10', { k: 55, w: '10', per: 0.12 });
    await R.klik(maks, { k: 55, w: 'Maksimal', nama: 'Maksimal potongan' }); await R.ketik('20000', { k: 55, w: '20', per: 0.09 }); await lepas(R);
    await R.sorot(pot, { k: 56, w: 'Belanja', w2: -0.05, nama: 'potongan 10%', tepi: 3 });
    await R.sorot(maks, { k: 57, w: 'Belanja', w2: -0.05, nama: 'Maksimal potongan', tepi: 3 });
    await R.gulir(min, 440, { k: 58, w: 0.0, ms: 450 });
    await R.klik(min, { k: 58, w: 'Minimum', nama: 'Minimum pembelian' }); await R.ketik('100000', { k: 58, w: '100', per: 0.08 }); await lepas(R);
    await R.sorot(min, { k: 58, w: 'Di', w2: -0.05, nama: 'Minimum pembelian', tepi: 3 });
    await R.klik(kuota, { k: 59, w: 'Total', nama: 'Total kuota' }); await R.ketik('50', { k: 59, w: '50,', per: 0.12 });
    await R.klik(batas, { k: 59, w: 'Batas', nama: 'Batas per pelanggan' }); await R.ketik('1', { k: 59, w: 'satu', per: 0.12 }); await lepas(R); await cek(R, 'akhir05');
  },

  // 6. Aturan gabung dan simpan. Cakupan dibatasi ke dua produk Kirana di luar kamera, supaya tidak dipakai pembeli lain di toko contoh.
  s06a: async (R) => {
    const cak = K('Produk yang kena'), cari = kolom('Cari produk…'), gab = lab('Boleh digabung dengan harga promo');
    await tap(R, { css: 'button', t: 'Produk', n: 0, dalam: cak }); while (await R.page.evaluate(() => { const b = [...document.querySelectorAll('main button')].find((e) => /Kirana/.test(e.innerText)); b?.click(); return !!b; })) await R.jeda(300);
    for (const n of ['Tunik Kirana', 'Kerudung Kirana']) { await isi(R, cari, n); await R.jeda(2500); await cek(R, 'cari06'); await tap(R, { css: 'button', t: new RegExp(`^${n}`), n: -1, dalam: cak }, 600); }
    await lepas(R); await cek(R, 'cakupan06');
    await keY(R, gab, 330); if (!process.env.LANJUT) return; await R.segmen('06');
    await R.diam({ k: 65, w: 0.0, label: 'Aturan Gabung' });
    await R.sorot(gab, { k: 65, w: 'Boleh', w2: -0.05, nama: 'Boleh digabung', tepi: 4 });
    await R.sorot({ css: 'input', dalam: gab }, { k: 66, w: 'hilangkan', w2: -0.05, nama: 'centang', tepi: 6 });
    await R.gulir(menu('Simpan Voucher'), 640, { k: 67, w: 0.0, ms: 350 });
    await R.klik(menu('Simpan Voucher'), { k: 67, w: 'Simpan', nama: 'Simpan Voucher', muat: 'Hemat 10 Persen' }); // (*)
    await cek(R, 'daftar06'); await R.teks(2500, 'main');
  },

  // Keranjang mitra Ratna: tanpa voucher, mengetik kode, lalu hitungan dengan voucher.
  s06b: async (R) => {
    const br = (t) => ({ t, naik: 1 }), total = { t: 'Total', naik: 1 };
    await R.segmen('06', true); R.potong(7);
    await R.sorot({ css: 'main button', t: /HEMAT10|Salin/ }, { k: 67, w: 'kodenya', w2: -0.05, nama: 'Salin kode', tepi: 4 });
    const tutup = await keRatna(R); await R.buka('/keranjang'); await R.el(br('Diskon level / promo'), 20000); await gambar(R); await R.jeda(1500);
    await R.diam({ k: 60, w: 0.0, label: 'keranjang mitra' }); await cek(R, 'keranjang06');
    await R.sorot([{ t: 'Dusty / M' }, { t: 'Navy / L' }], { k: 61, w: 'membeli', w2: 'Harga', nama: 'dua tunik', tepi: 6 });
    await R.sorot(br('Harga umum'), { k: 61, w: 'Harga', w2: -0.05, nama: 'Harga umum', tepi: 4 });
    await R.diam({ k: 64, w: 0.0, label: 'tanpa voucher' }); await R.sorot(total, { k: 64, w: 'dia', w2: -0.05, nama: 'total tanpa voucher', tepi: 4 });
    await R.diam({ k: 68, w: 0.0, label: 'keranjang' });
    await R.klik({ t: 'Masukkan Kode', naik: 'tombol' }, { k: 68, w: 'login', nama: 'Masukkan Kode', muat: { css: 'input[placeholder="Masukkan kode voucher"]' } });
    await R.klik({ css: 'input[placeholder="Masukkan kode voucher"]' }, { k: 68, w: 'lalu', nama: 'kode voucher' }); await R.ketik('HEMAT10', { k: 68, w: 'mengetik', per: 0.07 }); await lepas(R);
    await R.klik({ t: 'Pakai', naik: 'tombol' }, { k: 68, w: 'keranjang.', nama: 'Pakai', muat: async () => { await R.el({ t: 'Lepas', naik: 'tombol' }, 20000); await gambar(R); } }); await cek(R, 'pakai06');
    await R.diam({ k: 62, w: 0.0, label: 'keranjang dengan voucher' });
    await R.sorot(br(/^Potongan voucher/), { k: 62, w: 'voucher', w2: -0.05, nama: 'Potongan voucher', tepi: 4 });
    await R.sorot(br('Diskon level / promo'), { k: 63, w: 'dipotong', w2: 'Yang', nama: 'Diskon level', tepi: 4 });
    await R.sorot(total, { k: 63, w: 'Yang', w2: -0.05, nama: 'total dengan voucher', tepi: 4 });
    await tap(R, { t: 'Lepas', naik: 'tombol' }, 1500); await tutup();
  },

  // 7. Voucher Ongkir: hanya formulirnya, tidak disimpan.
  s07: async (R) => {
    const jo = tb('Voucher Ongkir'), nom = tb('Nominal Rp'), bp = { css: 'input', n: 0, dalam: K('^2 · Besar potongan') }, toko = tb('Toko'), eks = tb('Ekspedisi'), sem = tb('Semua ekspedisi'), ter = tb('Ekspedisi tertentu'), ket = { t: /^Dipilih pembeli saat/ };
    await R.buka('/admin/voucher'); await R.el('Hemat 10 Persen'); await R.segmen('07');
    await R.sorot({ t: /^• Voucher Ongkir:/ }, { k: 69, w: 'Voucher', w2: -0.05, nama: 'Voucher Ongkir', tepi: 4 });
    await R.klik(menu('Buat Voucher'), { k: 70, w: 'voucher', nama: 'Buat Voucher', muat: async () => { await R.el(jo, 30000); await R.el(tb(/^Reseller/), 40000).catch(() => {}); } });
    await R.klik(jo, { k: 70, w: 'Voucher', nama: 'Voucher Ongkir' });
    await R.gulir(nom, 330, { k: 71, w: 0.0, ms: 380 });
    await R.klik(nom, { k: 71, w: 'Nominal', nama: 'Nominal Rp' });
    await R.klik(bp, { k: 71, w: 'lalu', nama: 'potongan ongkir' }); await R.ketik('10000', { k: 71, w: '10', per: 0.09 }); await lepas(R); await cek(R, 'ongkir07');
    await R.sorot(bp, { k: 72, w: 'ongkirnya', w2: -0.05, nama: 'potongan ongkir', tepi: 3 });
    await R.sorot([toko, eks], { k: 73, w: 'siapa', w2: -0.05, nama: 'siapa yang menanggung', tepi: 4 });
    await R.klik(toko, { k: 74, w: 'Toko', nama: 'Toko' });
    await R.klik(eks, { k: 75, w: 'Ekspedisi', nama: 'Ekspedisi' }); await cek(R, 'eks07');
    await R.gulir(sem, 430, { k: 76, w: 0.0, ms: 600 });
    await R.sorot(sem, { k: 76, w: 'semua', w2: 'atau', nama: 'Semua ekspedisi', tepi: 3 });
    await R.klik(ter, { k: 76, w: 'tertentu', nama: 'Ekspedisi tertentu' }); await cek(R, 'ter07');
    await R.gulir(ket, 180, { k: 77, w: 0.0, ms: 650 });
    await R.sorot(ket, { k: 77, w: 'saat', w2: -0.05, nama: 'saat Request Kirim', tepi: 4 });
  },

  // 8. Bundling: nama, tipe, pilih barang.
  s08: async (R) => {
    const nama = kolom('Couple Raya Aira'), rs = tb('Ready Stock'), po = tb('Pre-Order'), pp = { css: 'main button', t: /^Pilih Produk/ }, dup = { css: 'main button', t: 'Duplikat', n: -1 };
    await R.buka(PD); await R.segmen('08');
    await R.klik(menu('Bundling'), { k: 78, w: 'Bundling.', nama: 'Bundling', muat: 'Buat Bundling' }); await gambar(R); await cek(R, 'daftar08');
    await R.sorot({ t: /^Dengan Bundling, Anda/ }, { k: 79, w: 'Contohnya,', w2: -0.05, nama: 'Bundling', tepi: 5 });
    await R.klik(menu('Buat Bundling'), { k: 80, w: 'Buat', nama: 'Buat Bundling', muat: async () => { await R.el(rs, 30000); await R.jeda(6000); } });
    await R.klik(nama, { k: 80, w: 'namanya,', nama: 'Nama Bundling' }); await R.ketik('Paket Kirana', { k: 80, w: 'Paket', per: 0.055 }); await lepas(R);
    await R.gulir(rs, 400, { k: 81, w: 0.0, ms: 450 });
    await R.klik(rs, { k: 81, w: 'Ready', nama: 'Ready Stock' });
    await R.sorot([rs, po], { k: 82, w: 'ready', w2: -0.05, nama: 'Tipe Produk', tepi: 4 });
    await R.klik(pp, { k: 83, w: 'Pilih', nama: 'Pilih Produk', muat: buka(R, 'Kerudung Kirana') }); await cek(R, 'pemilih08');
    await R.klik(barang('Tunik Kirana'), { k: 83, w: 'tunik', nama: 'Tunik Kirana' });
    await R.klik(barang('Kerudung Kirana'), { k: 83, w: 'kerudungnya.', nama: 'Kerudung Kirana' });
    await R.klik(selesai, { k: 84, w: 0.1, nama: 'Selesai' });
    await R.gulir(dup, 560, { k: 84, w: 0.75, ms: 500 });
    await R.sorot([{ t: 'Tunik Kirana' }, dup], { k: 84, w: 'berisi', w2: -0.05, nama: 'isi paket', tepi: 6 });
    await R.sorot(dup, { k: 85, w: 'Duplikat', w2: -0.05, nama: 'Duplikat', tepi: 4 }); await cek(R, 'isi08');
  },

  // 9. Bundling: tiga cara mengisi harga, pratinjau, simpan.
  s09: async (R) => {
    const tetap = tb('Harga Tetap'), psn = tb('Potongan %'), prp = tb('Potongan Rp'), umum = kolom('399000'), nps = kolom('10'), nrp = kolom('50000');
    const prv = { t: /^Pratinjau Dampak$/i, naik: 1 }, re = { t: 'Reseller', dalam: prv, naik: 2 }, lv = (n) => ({ css: 'main input[placeholder^="Otomatis"]', n });
    for (const [a, b] of [[prp, nrp], [psn, nps], [tetap, umum]]) { await tap(R, a); await isi(R, b, ''); } await lepas(R);
    await keY(R, tetap, 215); await R.segmen('09');
    await R.sorot([tetap, prp], { k: 86, w: 'tiga', w2: -0.05, nama: 'tiga cara mengisi harga', tepi: 4 });
    await R.klik(tetap, { k: 87, w: 'Harga', nama: 'Harga Tetap' });
    await R.klik(umum, { k: 87, w: 'Isi', nama: 'Harga Umum' }); await R.ketik('180000', { k: 87, w: '180', per: 0.09 }); await lepas(R); await cek(R, 'tetap09');
    await R.sorot(lv(0), { k: 88, w: 'Untuk', w2: -0.05, nama: 'harga level pertama', tepi: 3 });
    await R.sorot([lv(0), lv(1)], { k: 89, w: 'Harga', w2: -0.05, nama: 'Harga khusus per level', tepi: 4 });
    await R.klik(psn, { k: 90, w: 'Potongan', nama: 'Potongan %' });
    await R.klik(nps, { k: 90, w: 'Misalnya', nama: 'potongan persen' }); await R.ketik('10', { k: 90, w: '10.', per: 0.12 }); await lepas(R); await cek(R, 'persen09');
    await R.gulir(re, 470, { k: 91, w: 0.0, ms: 400 });
    await R.sorot(prv, { k: 91, w: 'harga', w2: -0.05, nama: 'harga tiap pelanggan', tepi: 2 });
    await R.sorot(re, { k: 92, w: 'Mitra', w2: -0.05, nama: 'harga level pertama', tepi: 3 }); await cek(R, 're09');
    await R.gulir(prp, 215, { k: 93, w: 0.0, ms: 400 });
    await R.klik(prp, { k: 93, w: 'Potongan', nama: 'Potongan Rp' });
    await R.klik(nrp, { k: 93, w: 'Diisi', nama: 'potongan rupiah' }); await R.ketik('20000', { k: 93, w: '20', per: 0.09 }); await lepas(R);
    await R.gulir(re, 470, { k: 94, w: 0.0, ms: 400 });
    await R.sorot(re, { k: 94, w: 'mitra', w2: -0.05, nama: 'harga level pertama', tepi: 3 });
    await R.sorot(prv, { k: 95, w: 'Harga', w2: -0.05, nama: 'Pratinjau Dampak', tepi: 2 }); await cek(R, 'prv09');
    await R.sorot({ t: 'BERLAKU', dalam: re }, { k: 96, w: 'berlaku', w2: -0.05, nama: 'berlaku', tepi: 6 });
    await R.gulir(tetap, 215, { k: 97, w: 0.0, ms: 450 });
    await R.klik(tetap, { k: 97, w: 'Harga', nama: 'Harga Tetap' }); await cek(R, 'akhir09');
  },

  s09b: async (R) => {
    await R.segmen('09', true); R.potong(24);
    await R.gulir(menu('Simpan Bundling'), 600, { k: 97, w: 2.35, ms: 550 });
    await R.klik(menu('Simpan Bundling'), { k: 97, w: 'Simpan', nama: 'Simpan Bundling', muat: async () => { await R.el('Paket Kirana', 30000); await gambar(R); } }); await cek(R, 'daftar09'); // (*)
  },

  // Halaman toko dilihat mitra Ratna, lalu bundling dimatikan di luar kamera.
  s09c: async (R) => {
    const br = { t: 'Paket Kirana', naik: 'tombol' };
    await R.segmen('09', true); R.potong(26);
    const tutup = await keRatna(R); await R.buka('/product/tunik-kirana'); await R.el('Lebih hemat dalam bundling', 20000); await gambar(R); await keY(R, 'Lebih hemat dalam bundling', 420); await gambar(R);
    await R.diam({ k: 98, w: 0.0, label: 'halaman tunik' }); await cek(R, 'tunik09');
    await R.sorot(['Lebih hemat dalam bundling', br], { k: 98, w: 'ada', w2: -0.05, nama: 'Lebih hemat dalam bundling', tepi: 5 });
    await R.klik(br, { k: 99, w: 0.05, nama: 'Paket Kirana', muat: async () => { await R.el('Isi bundling', 20000); await gambar(R); } });
    await R.gulir('Isi bundling', 150, { k: 99, w: 0.5, ms: 450 });
    await R.klik({ t: 'Navy', naik: 'tombol', n: 0 }, { k: 99, w: 'warna', nama: 'warna tunik' });
    await R.klik({ t: 'L', naik: 'tombol', n: 0 }, { k: 99, w: 'ukuran', nama: 'ukuran tunik' });
    await R.klik({ t: 'Navy', naik: 'tombol', n: -1 }, { k: 99, w: 'barang.', nama: 'warna kerudung' }); await cek(R, 'paket09');
    await tutup(); await R.buka('/admin/bundling'); await tap(R, { t: 'Matikan', naik: 'tombol' }, 2500); await R.teks(1200, 'main'); // (*)
  },
  // 1. Pembuka dan harga contoh.
  s01: async (R) => {
    const st = (t) => ({ t, naik: 1 });
    await R.buka(PD); await R.segmen('01');
    await R.sorot([menu('Promo / Cuci Gudang'), menu('Diskon Grosir')], { k: 2, w: 'lima', w2: -0.05, nama: 'lima cara', tepi: 3 });
    await R.klik(R.nav('Akun'), { k: 4, w: 'Akun,', nama: 'Akun', muat: { t: 'Promo & Diskon', naik: 'tombol' } }); await cek(R, 'akun01');
    await R.gulir({ t: 'Promo & Diskon', naik: 'tombol' }, 430, { k: 4, w: 1.15, ms: 450 });
    await R.klik({ t: 'Promo & Diskon', naik: 'tombol' }, { k: 4, w: 'Promo', nama: 'Promo & Diskon', muat: menu('Hadiah Pembelian') });
    for (const [n, w] of [['Promo / Cuci Gudang', 'Promo,'], ['Voucher', 'Voucher,'], ['Bundling', 'Bundling,'], ['Hadiah Pembelian', 'Hadiah'], ['Diskon Grosir', 'Diskon']]) await R.sorot(menu(n), { k: 5, w, w2: { 'Promo,': 'Voucher,', 'Voucher,': 'Bundling,', 'Bundling,': 'Hadiah', Hadiah: 'Diskon', Diskon: -0.05 }[w], nama: n, tepi: 2 });
    const tutup = await keTamu(R);
    for (const [k, slug, n, h] of [[6, 'tunik-kirana', 'Tunik Kirana', 'Rp 150.000'], [7, 'kerudung-kirana', 'Kerudung Kirana', 'Rp 50.000']]) {
      await R.buka(`/product/${slug}`); await R.el(h, 20000); await gambar(R); await R.page.evaluate(() => scrollTo(0, 60)); await gambar(R); await R.diam({ k, w: 0.0, label: n }); await cek(R, `toko0${k}`);
      await R.sorot({ css: 'main h1, h1', t: n }, { k, w: k === 6 ? 'Tunik' : 'Kerudung', w2: 'harganya', nama: n, tepi: 5 }); await R.sorot({ css: 'h1', t: n }, { k, w: 'harganya', w2: -0.05, nama: h, tepi: 5 });
    }
    await tutup(); await R.buka('/admin/products/223f1ee7-428e-4956-9b1c-2134035d9e31/edit'); await R.jeda(2000); await R.ketuk({ css: '[role=tab]', t: 'Harga' }); await R.jeda(800);
    const bayar = J('^Yang dibayar pembeli$'); await keY(R, bayar, 420); await R.diam({ k: 8, w: 0.0, label: 'harga tiap level' }); await cek(R, 'harga01');
    const kotak = { ...bayar, naik: 1 }, re = { t: 'Reseller', naik: 2, dalam: kotak }, ag = { t: 'Agen', naik: 2, dalam: kotak };
    await R.sorot(re, { k: 8, w: 'Mitra', w2: 'level#2', nama: 'level pertama', tepi: 3 }); await R.sorot(ag, { k: 8, w: 'level#2', w2: -0.05, nama: 'level kedua', tepi: 3 });
    await R.sorot([re, ag], { k: 9, w: 'harga', w2: -0.05, nama: 'harga mitra', tepi: 4 });
  },

  // 10. Hadiah Pembelian: syarat, hadiah, kelipatan, kuota.
  s10: async (R) => {
    const pp = (n) => ({ css: 'main button', t: /^Pilih Produk/, n }), nama = kolom('Beli 2 Tas Merah gratis Dompet'), min = kolom('2'), jml = kolom('1'), bv = { css: 'main button', t: /^Batasi varian/, n: -1 }, kel = tb('Berlaku kelipatan'), kuota = kolom('Tanpa batas', 1), satu = tb('Satu produk');
    await R.buka(PD); await R.segmen('10');
    await R.klik(menu('Hadiah Pembelian'), { k: 100, w: 'Hadiah', nama: 'Hadiah Pembelian', muat: 'Buat Aturan Hadiah' }); await gambar(R); await cek(R, 'daftar10');
    await R.sorot({ t: /^Dengan Hadiah Pembelian/ }, { k: 101, w: 'beli', w2: -0.05, nama: 'Hadiah Pembelian', tepi: 5 });
    await R.klik(menu('Buat Aturan Hadiah'), { k: 102, w: 'Buat', nama: 'Buat Aturan Hadiah', muat: async () => { await R.el(kel, 30000); await R.jeda(5000); } });
    await R.klik(nama, { k: 102, w: 'lalu', nama: 'Nama aturan' }); await R.ketik('Beli 2 Gratis Kerudung', { k: 102, w: 'tulis', per: 0.05 }); await lepas(R);
    await R.gulir(satu, 330, { k: 103, w: 0.0, ms: 400 });
    await R.klik(pp(0), { k: 103, w: 'Pilih', nama: 'Pilih Produk', muat: buka(R, 'Tunik Kirana') }); await cek(R, 'pemilih10');
    await R.klik(barang('Tunik Kirana'), { k: 103, w: 'Tunik', nama: 'Tunik Kirana', muat: 'Ganti Produk' });
  },

  s10b: async (R) => {
    const min = { css: 'main input', n: 0, dalam: { css: 'main section', t: /Minimal beli/ } }, pp = { css: 'main button', t: 'Pilih Produk', n: 0 }, bv = { css: 'main button', t: /^Batasi varian/, n: -1 }, kel = tb('Berlaku kelipatan'), kuota = kolom('Tanpa batas', 1), ker = { t: 'Kerudung Kirana', naik: 2 };
    await R.segmen('10', true); R.potong(10);
    await R.sorot(min, { k: 104, w: 'Minimal', w2: -0.05, nama: 'Minimal beli', tepi: 4 });
    await R.gulir(pp, 360, { k: 105, w: 0.0, ms: 400 });
    await R.klik(pp, { k: 105, w: 'Hadiah,', nama: 'Pilih Produk', muat: buka(R, 'Kerudung Kirana') });
    await R.klik(barang('Kerudung Kirana'), { k: 105, w: 'Kerudung', nama: 'Kerudung Kirana', muat: 'Kerudung Kirana' });
    await R.sorot({ css: 'main input', n: 0, dalam: { css: 'main section', t: /Jumlah hadiah/ } }, { k: 105, w: 'jumlahnya', w2: -0.05, nama: 'Jumlah hadiah', tepi: 4 });
    await R.sorot({ t: /^Pembeli memilih dari/ }, { k: 106, w: 'Warna', w2: -0.05, nama: 'warna dipilih pembeli', tepi: 5 });
    await R.klik(bv, { k: 107, w: 'Batasi', nama: 'Batasi varian' }); await cek(R, 'batasi10');
  },

  s10c: async (R) => {
    const dus = tb('Dusty'), bv = { css: 'main button', t: /^Batasi varian/, n: -1 }, kel = tb('Berlaku kelipatan'), kuota = kolom('Tanpa batas', 1);
    await R.segmen('10', true); R.potong(17);
    await R.klik(dus, { k: 107, w: 'sisakan', nama: 'Dusty' }); await cek(R, 'dusty10');
    await tap(R, dus); await tap(R, bv, 500); await keY(R, kel, 640); await R.diam({ k: 108, w: 0.0 });
    await R.gulir(kel, 340, { k: 108, w: 0.05, ms: 380 });
    await R.klik(kel, { k: 108, w: 'Berlaku', nama: 'Berlaku kelipatan' });
    await R.sorot({ t: /^Contoh beli 2 gratis 1/ }, { k: 108, w: 'Beli', w2: -0.05, nama: 'contoh kelipatan', tepi: 4 });
    await R.klik(kuota, { k: 109, w: 'isi', nama: 'Kuota hadiah' }); await R.ketik('20', { k: 109, w: '20', per: 0.12 }); await lepas(R); await cek(R, 'kuota10');
  },
  // 11. Syarat nilai belanja (contoh), kembali ke dua tunik, simpan.
  s11: async (R) => {
    const satu = tb('Satu produk'), sem = tb('Semua produk'), pcs = tb('Jumlah pcs'), nil = tb('Nilai belanja');
    await tap(R, nil); await isi(R, kolom('500000'), ''); await lepas(R); await tap(R, pcs); await sembunyi(R); await keY(R, satu, 330); await R.segmen('11');
    await R.sorot([satu, sem], { k: 110, w: 'Syaratnya', w2: -0.05, nama: 'Barang yang dihitung', tepi: 4 });
    await R.klik(sem, { k: 111, w: 'Semua', nama: 'Semua produk' });
    await sembunyi(R); await R.gulir(nil, 330, { k: 111, w: 1.0, ms: 500 });
    await R.klik(nil, { k: 111, w: 'Nilai', nama: 'Nilai belanja' });
    const rp = kolom('500000');
    await R.klik(rp, { k: 111, w: 'Isi', nama: 'Minimal belanja' }); await R.ketik('500000', { k: 111, w: '500', per: 0.08 }); await lepas(R); await cek(R, 'nilai11');
    await R.sorot(kolom('500000'), { k: 112, w: 'Belanja', w2: -0.05, nama: 'Minimal belanja', tepi: 4 });
    await R.sorot({ t: /^Dihitung dari isi satu checkout/ }, { k: 113, w: 'harga', w2: -0.05, nama: 'harga yang dihitung', tepi: 4 });
    await R.gulir(satu, 330, { k: 114, w: 0.0, ms: 500 });
    await R.klik(satu, { k: 114, w: 'pakai', nama: 'Satu produk' }); 
    await R.klik(pcs, { k: 114, w: 'dua', nama: 'Jumlah pcs' });
    await R.gulir(menu('Simpan Aturan'), 640, { k: 114, w: 3.0, ms: 550 }); await cek(R, 'satu11');
  },

  s11b: async (R) => {
    await R.segmen('11', true); R.potong(14);
    await R.klik(menu('Simpan Aturan'), { k: 115, w: 'Simpan', nama: 'Simpan Aturan', muat: async () => { await R.el('Beli 2 Gratis Kerudung', 30000); await gambar(R); } }); await cek(R, 'daftar11'); await R.teks(2000, 'main'); // (*)
    const tutup = await keRatna(R); await R.buka('/keranjang'); await R.jeda(5000); await cek(R, 'keranjang11'); await R.teks(1500, 'main'); await tutup();
  },

  s11c: async (R) => {
    const had = { t: 'Hadiah untukmu', naik: 2 };
    await R.segmen('11', true); R.potong(15);
    const tutup = await keRatna(R); await R.buka('/keranjang'); await R.el('Hadiah untukmu', 20000); await gambar(R); await R.jeda(1500);
    await R.diam({ k: 116, w: 0.0, label: 'keranjang mitra' });
    await R.sorot([{ t: 'Hadiah untukmu' }, { t: 'Sisa 20 pcs' }, { t: /^Tambah 2 pcs lagi/ }, { t: /^Beli 2 Tunik Kirana, gratis/ }], { k: 116, w: 'kerudungnya', w2: -0.05, nama: 'hadiah di keranjang', tepi: 8 });
    await R.sorot({ t: /^Pilih varian hadiahnya/ }, { k: 117, w: 'Harganya', w2: 'tapi', nama: 'gratis', tepi: 5 });
    await R.sorot({ t: 'Sisa 20 pcs' }, { k: 117, w: 'stoknya', w2: -0.05, nama: 'sisa hadiah', tepi: 5 });
    await tutup(); await R.buka('/admin/hadiah'); await tap(R, { t: 'Matikan', naik: 'tombol' }, 2500); console.log((await R.page.evaluate(() => document.body.innerText)).match(/\d+ aturan hadiah sedang aktif|Nonaktif/g)); // (*)
  },
  // 12. Diskon Grosir: tingkat potongan dan contohnya.
  s12: async (R) => {
    const nama = kolom('Diskon Grosir Gamis'), qty = (n) => kolom('12', n), pot = (n) => kolom('5000', n);
    await R.buka(PD); await R.segmen('12');
    await R.klik(menu('Diskon Grosir'), { k: 118, w: 'Diskon', nama: 'Diskon Grosir', muat: { t: /^Buat Aturan/, naik: 'tombol' } }); await gambar(R); await cek(R, 'daftar12'); await R.teks(1500, 'main');
    await R.sorot({ css: 'main p, main li', t: /^•? ?Potongan Harga:/ }, { k: 119, w: 'khusus', w2: -0.05, nama: 'khusus mitra berlevel', tepi: 5 });
    await R.klik({ t: /^Buat Aturan/, naik: 'tombol' }, { k: 120, w: 'Buat', nama: 'Buat Aturan Diskon Grosir', muat: async () => { await R.el(nama, 30000); await R.jeda(5000); } });
    await R.klik(nama, { k: 120, w: 'lalu', nama: 'Nama aturan' }); await isi(R, nama, ''); await R.ketik('Grosir Tunik Kirana', { k: 120, w: 'tulis', per: 0.05 }); await lepas(R);
    await R.gulir(qty(0), 330, { k: 121, w: 0.0, ms: 450 }); await cek(R, 'tingkat12');
    const baris = (n) => [{ ...qty(n), naik: 1 }, { ...pot(n), naik: 1 }];
    await R.sorot(baris(0), { k: 121, w: '12', w2: -0.05, nama: 'baris pertama', tepi: 5 });
    await R.sorot(baris(1), { k: 122, w: '25', w2: 'Ini', nama: 'baris kedua', tepi: 5 });
    await R.sorot({ t: 'Potongan per pcs' }, { k: 122, w: 'potongan#1', w2: -0.05, nama: 'Potongan per pcs', tepi: 5 });
    await R.sorot(baris(0), { k: 123, w: 'Ambil', w2: -0.05, nama: 'ambil 12', tepi: 5 });
    await R.sorot({ ...pot(0), naik: 1 }, { k: 124, w: 'hematnya', w2: -0.05, nama: 'hemat 5.000 per pcs', tepi: 5 });
    await R.sorot(baris(1), { k: 125, w: 'ambil', w2: 'Hematnya', nama: 'ambil 25', tepi: 5 });
    await R.sorot({ ...pot(1), naik: 1 }, { k: 125, w: 'Hematnya', w2: -0.05, nama: 'hemat 10.000 per pcs', tepi: 5 });
    await R.gulir({ t: /^Pcs dihitung per model/ }, 430, { k: 126, w: 0.0, ms: 450 });
    await R.sorot({ t: /^Pcs dihitung per model/ }, { k: 126, w: 'Warna', w2: -0.05, nama: 'dihitung per model', tepi: 5 });
    await R.sorot({ t: /^Pcs dihitung per model/ }, { k: 127, w: 'Delapan', w2: -0.05, nama: 'model berbeda tidak digabung', tepi: 5 });
  },
  // 13. Diskon Grosir: barang, syarat tagihan, dan simpan.
  s13: async (R) => {
    const prod = tb('Produk'), semua = { css: 'main label', t: /^Semua tagihan/ }, hanya = { css: 'main label', t: /^Hanya Tagihan \+ Kirim/ };
    const cari = kolom('Cari produk…'), simpan = { css: 'main button', t: 'Simpan' };
    if (await ada(R, cari)) await isi(R, cari, ''); while (await R.page.evaluate(() => { const b = [...document.querySelectorAll('main section button')].find((e) => /Tunik Kirana/.test(e.innerText)); b?.click(); return !!b; })) await R.jeda(300); await tap(R, tb('Semua produk')); await lepas(R); await sembunyi(R); await keY(R, { t: /^Pcs dihitung per model/ }, 430);
    await R.segmen('13');
    await R.klik(prod, { k: 128, w: 'pilih', nama: 'Produk', muat: cari });
    await R.klik(cari, { k: 128, w: 1.75, nama: 'Cari produk' }); await R.ketik('Tunik Kirana', { k: 128, w: 1.95, per: 0.035 }); await R.jeda(2500); await R.diam({ k: 128, w: 2.5, label: 'hasil cari' });
    await R.klik({ css: 'main section button', t: /^Tunik Kirana/ }, { k: 128, w: 'Tunik', nama: 'Tunik Kirana' }); await lepas(R); await cek(R, 'pilih13');
    await R.gulir(semua, 330, { k: 129, w: 0.0, ms: 450 });
    await R.klik(semua, { k: 129, w: 'pilih', nama: 'Semua tagihan' });
    await R.sorot(hanya, { k: 130, w: 'Hanya', w2: -0.05, nama: 'Hanya Tagihan + Kirim', tepi: 5 });
    await R.gulir(simpan, 560, { k: 130, w: -0.25, ms: 400 }); 
    await R.klik(simpan, { k: 131, w: 'Simpan', nama: 'Simpan', muat: async () => { await R.el('Grosir Tunik Kirana', 30000); await gambar(R); } }); await cek(R, 'daftar13'); await R.teks(2500, 'main'); // (*)
  },

  // Sebelumnya di luar kamera: Ratna keep 12 tunik, lalu membuka Buat Tagihan sampai layar Konfirmasi. Tagihannya tidak diajukan.
  s13b: async (R) => {
    const admin = R.page.context().pages().find((q) => /\/admin/.test(q.url())), mitra = R.page.context().pages().find((q) => /tagihan-buat/.test(q.url())), pot = { t: /^12 pcs × Rp 5\.000/, naik: 1 };
    await R.pindah(mitra); await R.segmen('13', true); R.potong(12);
    await R.diam({ k: 131, w: 'Potongannya', label: 'tagihan mitra' });
    await R.sorot([{ t: 'Diskon Grosir', naik: 1 }, pot], { k: 131, w: 'muncul', w2: -0.05, nama: 'potongan di tagihan', tepi: 5 });
    await R.sorot({ t: /^Subtotal \(12 pcs\)/, naik: 1 }, { k: 132, w: 'isi', w2: -0.05, nama: 'isi satu tagihan', tepi: 5 });
    await R.pindah(admin); await R.diam({ k: 133, w: 0.0, label: 'Diskon Grosir' });
    await R.sorot({ css: 'main p, main li', t: /^•? ?Pengecualian:/ }, { k: 133, w: 'promo,', w2: -0.05, nama: 'tidak ikut dihitung', tepi: 5 });
    await tap(R, { t: 'Nonaktifkan', naik: 'tombol' }, 2500); await R.teks(1500, 'main'); // (*)
    await mitra.close();
  },
  // 14. Rangkuman.
  s14: async (R) => {
    await R.buka(PD); await R.segmen('14');
    for (const [k, n, w] of [[135, 'Promo / Cuci Gudang', 'pakai'], [136, 'Voucher', 'pakai'], [137, 'Bundling', 'pakai'], [138, 'Hadiah Pembelian', 'pakai'], [139, 'Diskon Grosir', 'pakai']]) await R.sorot(menu(n), { k, w, w2: -0.02, nama: n, tepi: 3 });
    await R.diam({ k: 140, w: 0.0, label: 'Promo & Diskon' });
    await R.buka('/admin/laporan'); await gambar(R); await R.diam({ k: 141, w: 'lalu', label: 'Laporan' }); await R.gulir({ t: 'Laporan Voucher' }, 330, { k: 141, w: 'lihat', ms: 700 }); await cek(R, 'laporan14');
  },
};
