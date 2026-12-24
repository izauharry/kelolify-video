/**
 * Langkah rekam A05 (dijalankan reel.cjs). `sNN` = potongan langkah NN; akhiran `z` = bagian halaman toko yang ditambah sesudah produknya jadi.
 * k = nomor kalimat, w = kata. Klik bertanda (*) menyimpan data khusus video ke toko contoh dan hanya dijalankan sekali.
 */
const fs = require('fs'), path = require('path');
const FOTO = (n) => path.join(__dirname, 'aset/A05', `${n}.jpg`);
const tab = (t) => ({ css: '[role=tab]', t });
const tb = (t, n = 0) => ({ t, naik: 'tombol', n });
const ya = (n = 0) => tb('Ya, beda per varian', n), tidak = (n = 0) => tb('Tidak, sama semua', n), lanjut = (n = 0) => tb('Berikutnya', n);
const kolom = (p, n = 0) => ({ css: `input[placeholder="${p}"]`, n });
const harga = kolom('189000');
const T = { tempat: true };
const J = (t, n = 0) => ({ t: new RegExp(`^${t}`, 'i'), n }), K = (t, n = 0) => ({ ...J(t, n), naik: 'kartu' });
const grup = (t, n = 0) => ({ css: 'main button, main label', t, n });
const pilih = async (R, d) => (await R.el(d)).evaluate((e) => { e.focus(); e.select?.(); });
const isi = async (R, d, v) => { await pilih(R, d); await R.page.keyboard.press('Backspace'); if (v !== '') await R.page.keyboard.type(v); await R.jeda(150); };
const lepas = (R) => R.page.evaluate(() => document.activeElement?.blur());
const tap = async (R, d, ms = 250) => { await (await R.el(d)).tap(); await R.jeda(ms); };
const keY = async (R, d, y) => { await (await R.el(d)).evaluate((e, y) => { const b = e.getBoundingClientRect(); scrollTo(0, scrollY + b.top + b.height / 2 - y); }, y); await R.jeda(200); };
/** Isi kolom tanggal/jam/pilihan bawaan peramban (pemilihnya tidak ikut terpotret). */
const nilai = async (R, d, v) => { await (await R.el(d)).evaluate((e, v) => { const p = e.tagName === 'SELECT' ? HTMLSelectElement : HTMLInputElement; Object.getOwnPropertyDescriptor(p.prototype, 'value').set.call(e, v); e.dispatchEvent(new Event('input', { bubbles: true })); e.dispatchEvent(new Event('change', { bubbles: true })); e.blur(); }, v); await R.jeda(300); };
/** Tiruan kalender HP. Tanggal yang diketuk: { css: '#kal i[data-t="5"]' }. */
const BULAN = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];
const kalender = (R, th, bl) => R.page.evaluate(([th, bl, nama]) => {
  document.getElementById('kal')?.remove(); const d = document.createElement('div'); d.id = 'kal';
  d.innerHTML = `<style>#kal{position:fixed;inset:0;z-index:2147483647;background:rgba(0,0,0,.45);display:grid;place-items:center;font-family:Inter,Roboto,sans-serif}#kal>div{width:326px;background:#fff;border-radius:22px;padding:20px 18px 16px;color:#222126}
    #kal b{display:block;font-size:17px;margin:0 6px 12px}#kal section{display:grid;grid-template-columns:repeat(7,1fr);text-align:center}#kal u{text-decoration:none;font-size:12px;color:#7a7884;padding:6px 0}#kal i{font-style:normal;font-size:16px;line-height:40px;height:40px;border-radius:50%}</style><div><b>${nama} ${th}</b><section></section></div>`;
  const s = d.querySelector('section'); for (const h of ['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min']) { const u = document.createElement('u'); u.textContent = h; s.appendChild(u); }
  for (let i = 0; i < (new Date(th, bl - 1, 1).getDay() + 6) % 7; i++) s.appendChild(document.createElement('span'));
  for (let t = 1; t <= new Date(th, bl, 0).getDate(); t++) { const i = document.createElement('i'); i.dataset.t = t; i.textContent = t; s.appendChild(i); }
  document.body.appendChild(d);
}, [th, bl, BULAN[bl - 1]]);
const tgl = (t) => ({ css: `#kal i[data-t="${t}"]` });
const pilihTgl = (R, d, v) => async () => { await R.page.evaluate(() => document.getElementById('kal')?.remove()); await nilai(R, d, v); };
const cek = (R, n) => R.foto(`cek-${n}`);

const buka = { css: 'main input[type=date]', n: 0 }, tutup = { css: 'main input[type=date]', n: 1 }, jam = { css: 'main input[type=time]' };
const wdp = { css: '[aria-label="Wajib DP"]' }, dpIsi = { css: 'main input[placeholder^="Contoh: 30"], main input[placeholder="Contoh: 50000"]' }, nomP = tb('Nominal / Pcs'), pctP = tb('% dari harga /pcs');
const sel = (n) => ({ css: 'main select', n });

/** Kotak "Yang dibayar pembeli" / "Modal & margin" dan baris di dalamnya. */
const yb = { ...J('Yang dibayar pembeli'), naik: 1 }, mm = { ...J('Modal & margin'), naik: 1 };
const brs = (t, n = 0, nama = false, dalam = yb) => ({ t: new RegExp(`^${t}`), n, dalam, ...(nama ? {} : { naik: t === 'Umum' || dalam !== yb ? 1 : 2 }) });
const brsR = (t) => ({ t: new RegExp(`^${t} ?×`), dalam: K('Ringkasan harga'), naik: 'tombol' });
const kh = K('Harga jual per varian'), pd = K('Pengaturan diskon'), dv = grup(/^Diskon bervariasi per varian/), ht = grup(/^Harga tambahan/);
/** Pindah varian aktif tanpa kamera (modal = kartu Harga modal). */
const varian = async (R, ke, n = 0) => { for (let i = 0; i < 6; i++) { const m = (await R.page.evaluate((r) => document.body.innerText.match(new RegExp(r, 'i'))?.[1], n ? 'harga modal per varian · (\\d)' : 'harga jual per varian · (\\d)')) | 0; if (m === ke) return; await tap(R, { t: m < ke ? 'Berikutnya' : 'Sebelumnya', naik: 'tombol', n: n ? -1 : 0 }); } throw new Error('varian'); };

const NADIRA = '/admin/products/ab5bc40d-0cad-43aa-bcf6-1a116618d8e0/edit', PRODUK = '/product/gamis-nadira';
const opsi = (t) => ({ css: 'main button', t: new RegExp(`^${t}$`) });
/** Tiruan layar chat WhatsApp berisi pesan bawaan tombol Bagikan (tidak ada yang dikirim). */
const tiruWA = (R, teks) => R.page.evaluate((t) => { const d = document.createElement('div'); d.id = 'wa';
        d.innerHTML = `<style>#wa{position:fixed;inset:0;z-index:2147483647;background:#EFE7DE;font-family:Inter,Roboto,sans-serif;color:#222126;display:flex;flex-direction:column}
          #wa header{background:#fff;padding:18px 16px 14px;display:flex;align-items:center;gap:12px;font-weight:700;font-size:17px;border-bottom:1px solid #e4ddd4}#wa header i{width:40px;height:40px;border-radius:50%;background:#CFE9D6;display:grid;place-items:center;font-style:normal;font-size:15px;color:#1d6b3a}
          #wa section{flex:1}#wa footer{display:flex;gap:8px;align-items:flex-end;padding:8px 8px 130px}#wa pre{flex:1;margin:0;background:#fff;border-radius:20px;padding:14px 16px;font:400 14.5px/1.42 Inter,Roboto,sans-serif;white-space:pre-wrap;overflow-wrap:anywhere}
          #wa b.kirim{width:46px;height:46px;border-radius:50%;background:#25D366;display:grid;place-items:center}</style>
          <header><i>GP</i><span>Grup Pelanggan</span></header><section></section><footer><pre></pre><b class="kirim"><svg width="20" height="20" viewBox="0 0 24 24" fill="#222126"><path d="M3 20.5 21.5 12 3 3.5v6.6L15 12 3 13.9z"/></svg></b></footer>`;
        const pre = d.querySelector('pre'); for (const x of t.split(/(https?:\/\/\S+)/)) { const e = document.createElement(/^http/.test(x) ? 'a' : 'span'); e.textContent = x; if (e.tagName === 'A') { e.style.color = '#1B6FD0'; e.id = 'tautan'; } pre.appendChild(e); }
        document.body.appendChild(d); }, teks);
const kt2 = (t) => ({ t, naik: 'kartu' });
const varianQ = (R) => tap(R, lanjut());

module.exports = {
  lihat: async (R) => { for (const [n, u] of process.env.LIHAT.split(',').map((x) => x.split('='))) { await R.buka(u); await R.jeda(1200); await R.foto(`lihat-${n}`); await R.teks(1800, 'main'); } },
  foto: async (R) => { await R.foto('sekarang'); await R.teks(3000, 'main'); },
  siapSimpan: async (R) => { await R.ketuk(tab('Harga')); await keY(R, K('Ringkasan harga'), 460); await cek(R, 'r1'); await R.ketuk(tab('Stok')); await keY(R, { ...J('Semua varian'), naik: 1 }, 420); await cek(R, 'r2'); await R.ketuk(tab('Foto')); await cek(R, 'r3'); await R.ketuk(tab('General')); await keY(R, K('Estimasi ready'), 400); await cek(R, 'r4'); },
  baru: async (R) => { await R.buka('/admin/products'); await R.page.evaluate(() => { for (const k of Object.keys(localStorage)) if (/draft|draf/i.test(k)) localStorage.removeItem(k); }); await R.buka('/admin/products/new'); await R.el(J('Tipe Produk')); },

  // 2. Tipe Produk, nama, brand, kategori (k7–k11).
  s02: async (R) => {
    const po = tb('Pre-order'), rs = tb('Ready Stok');
    await module.exports.baru(R); await R.segmen('02');
    await R.sorot(K('Tipe Produk'), { k: 7, w: 'tipe', w2: 'produk,', nama: 'Tipe Produk', tepi: 0 });
    await R.klik(po, { k: 7, w: 'preorder.', nama: 'Pre-order' });
    await R.sorot(po, { k: 8, w: 0.1, w2: 'pesan', nama: 'Pre-order', tepi: 2 });
    await R.sorot({ t: 'Buka/tutup PO, estimasi ready' }, { k: 8, w: 'barangnya', w2: -0.05, nama: 'barang datang belakangan', tepi: 4 });
    await R.sorot(rs, { k: 9, w: 'barangnya', w2: -0.05, nama: 'Ready Stok', tepi: 2 });
    await R.sorot(K('Tipe Produk'), { k: 10, w: 'tipenya', w2: -0.05, nama: 'Tipe Produk', tepi: 0 });
    await R.gulir(kolom('Cari brand…'), 380, { k: 11, w: 0.0, ms: 550 });
    const n = kolom('Contoh: Helga Bag'); await pilih(R, n); await R.ketik('Gamis Nadira', { k: 11, w: 'isi', per: 0.055 });
    const b = kolom('Cari brand…'); await tap(R, b); await R.page.keyboard.type('Naura Daily'); await R.jeda(700); await cek(R, 'brand');
    await tap(R, { css: 'main button', t: /^Naura Daily/ }); await lepas(R); await R.diam({ k: 11, w: 'brand,', ...T });
    const c = kolom('Cari kategori…'); await tap(R, c); await R.page.keyboard.type('Gamis'); await R.jeda(700); await cek(R, 'kategori');
  },
  s02b: async (R) => {
    await tap(R, { css: 'main button', t: /^Gamis( ?\d+)?$/ }); await lepas(R); await R.segmen('02', true); R.potong(10); await R.diam({ k: 11, w: 'kategori', ...T });
    await R.sorot([K('Nama produk'), K('Kategori')], { k: 11, w: 3.0, w2: -0.02, nama: 'nama, brand, kategori', tepi: 0 }); await cek(R, 'akhir02');
  },
  // 3. Jadwal PO (k12–k22; k23 = halaman toko, s03z).
  s03: async (R) => {
    const kj = K('Jadwal PO'); await R.jeda(300);
    for (const d of [buka, jam, tutup, sel(0), sel(1), sel(2)]) await nilai(R, d, ''); // bersih lagi bila direkam ulang
    if (await R.page.evaluate(() => /cara hitung dp/i.test(document.body.innerText))) await tap(R, wdp);
    await keY(R, kolom('Cari brand…'), 380); await R.segmen('03');
    await R.gulir(kj, 400, { k: 12, w: 0.0, ms: 700 }); await cek(R, 'jadwal');
    await R.sorot(kj, { k: 12, w: 'jadwal', w2: -0.02, nama: 'Jadwal PO', tepi: 0 });
    await R.sorot(buka, { k: 13, w: 'buka', w2: -0.05, nama: 'Buka PO', tepi: 3 });
    await R.sorot(buka, { k: 14, w: 'kosongkan', w2: -0.02, nama: 'Buka PO', tepi: 3 });
    await R.klik(buka, { k: 15, w: 'tanggal', nama: 'Buka PO', muat: () => kalender(R, 2026, 12) });
    await R.klik(tgl(25), { k: 15, w: 'besok', nama: 'tanggal 25', muat: pilihTgl(R, buka, '2026-12-25') });
    await R.klik(jam, { k: 15, w: 5.0, nama: 'Jam buka', muat: () => nilai(R, jam, '10:00') }); await cek(R, 'jam');
    await R.sorot({ t: /^Tampil sebagai Coming Soon/ }, { k: 16, w: 'keterangan,', w2: -0.05, nama: 'Tampil sebagai Coming Soon', tepi: 4 });
    await R.sorot({ t: /^Tampil sebagai Coming Soon/ }, { k: 17, w: 'pelanggan', w2: -0.05, nama: 'belum bisa memesan', tepi: 4 });
    await nilai(R, jam, ''); await R.diam({ k: 18, w: 'dikosongkan,', ...T }); await cek(R, 'jam0');
    await R.sorot({ t: /00[.:]00/ }, { k: 18, w: 'dibuka', w2: -0.05, nama: 'jam 00.00', tepi: 4 });
    await nilai(R, jam, '10:00'); await R.diam({ k: 19, w: 0.0, ...T });
    await R.sorot([J('Jam buka'), jam], { k: 19, w: 'memakai', w2: 'WIB.', nama: 'Jam buka (WIB)', tepi: 3 });
    await R.sorot(jam, { k: 19, w: 'sesuaikan', w2: -0.05, nama: 'Jam buka', tepi: 3 });
    await R.sorot([J('Tutup PO'), tutup], { k: 20, w: 'tutup', w2: -0.05, nama: 'Tutup PO', tepi: 4 });
    await R.klik(tutup, { k: 21, w: 'pilih', nama: 'Tutup PO', muat: () => kalender(R, 2027, 1) });
    await R.klik(tgl(5), { k: 21, w: 'Januari.', nama: 'tanggal 5', muat: pilihTgl(R, tutup, '2027-01-05') });
    await R.sorot(tutup, { k: 22, w: 'PO', w2: -0.05, nama: 'Tutup PO', tepi: 3 }); await cek(R, 'tutup');
  },
  // 4. Estimasi Ready (k24–k26; k27–k28 = halaman toko, s04z).
  s04: async (R) => {
    await R.segmen('04'); const ke = K('Estimasi ready');
    await R.gulir(ke, 420, { k: 24, w: 0.0, ms: 600 });
    await R.sorot(ke, { k: 24, w: 'estimasi', w2: -0.05, nama: 'Estimasi Ready', tepi: 0 });
    await R.sorot(sel(0), { k: 25, w: 'Awal,', w2: -0.05, nama: 'Awal, Tengah, Akhir', tepi: 3 });
    await R.sorot([sel(1), sel(2)], { k: 26, w: 'bulan', w2: 'tahunnya.', nama: 'bulan dan tahun', tepi: 3 });
    for (const [n, v, w] of [[0, 'Awal', 'awal'], [1, 'Februari', 'Februari'], [2, '2027', '2027.']]) {
      const x = await (await R.el(sel(n))).evaluate((e, v) => [...e.options].find((o) => o.textContent.trim() === v).value, v); await nilai(R, sel(n), x); await R.diam({ k: 26, w, ...T });
    }
    await cek(R, 'estimasi');
  },
  // 5. Uang muka (k29–k39).
  s05: async (R) => {
    await R.segmen('05'); const kd = K('Uang muka');
    await R.gulir(kd, 380, { k: 29, w: 0.0, ms: 600 });
    await R.sorot(kd, { k: 29, w: 'uang', w2: 'Kalau', nama: 'Uang Muka (DP)', tepi: 0 });
    await R.klik(wdp, { k: 29, w: 'wajib', nama: 'Wajib DP', muat: nomP }); await cek(R, 'dp1');
    await R.sorot([nomP, pctP], { k: 30, w: 'dua', w2: 'hitung.', nama: 'dua cara hitung', tepi: 3 });
    await R.klik(nomP, { k: 30, w: 'nominal', nama: 'Nominal / Pcs' });
    const n5 = kolom('Contoh: 50000'), n3 = kolom('Contoh: 30');
    await R.sorot(n5, { k: 31, w: 'sama', w2: 'barang.', nama: 'DP per pcs', tepi: 3 }); await pilih(R, n5); await R.ketik('50000', { k: 31, w: '50.000', per: 0.09 }); await lepas(R);
    await R.klik(pctP, { k: 32, w: 'persen', nama: '% dari harga /pcs', muat: n3 });
    await R.sorot(n3, { k: 32, w: 'DP-nya', w2: -0.05, nama: 'DP persen', tepi: 3 });
    await pilih(R, n3); await R.ketik('30', { k: 33, w: '30%.', per: 0.12 }); await lepas(R); await cek(R, 'dp30');
    await R.sorot(n3, { k: 33, w: 'harganya', w2: -0.05, nama: 'DP 30%', tepi: 3 });
    await R.sorot(n3, { k: 34, w: 'harganya', w2: -0.05, nama: 'DP 30%', tepi: 3 });
    await isi(R, n3, ''); await R.klik(nomP, { k: 35, w: 'nominal', nama: 'Nominal / Pcs', muat: n5 });
    await pilih(R, n5); await R.ketik('50000', { k: 35, w: 3.3, per: 0.09 }); await lepas(R); await cek(R, 'dp50');
    await R.sorot(n5, { k: 36, w: 'pesan', w2: -0.05, nama: 'DP Rp50.000 per pcs', tepi: 3 });
    await R.sorot({ t: /^Tagihan DP terbit/ }, { k: 37, w: 'dibuat', w2: -0.05, nama: 'Tagihan DP otomatis', tepi: 4 });
    await R.sorot(n5, { k: 38, w: 'dibayar', w2: -0.05, nama: 'DP', tepi: 3 });
    await R.sorot(wdp, { k: 39, w: 'tanpa', w2: 'dilewati', nama: 'Wajib DP', tepi: 3 });
    await R.gulir(0, 0, { k: 39, w: 2.95, ms: 700 }); await R.teks(2500, 'main');
  },
  // 6. Variasi (k40–k51; foto warna di toko k46 = s06z).
  s06: async (R) => {
    const { page } = R, tg = tb('Tambah Grup Variasi'), to = { t: 'Tambah Opsi', naik: 'tombol', n: -1 }, ng = kolom('Contoh: Warna, Ukuran, Bahan…', -1), sk = { css: '[aria-label="Gambar per opsi"]' }, up = (n) => ({ css: '[aria-label="Upload gambar opsi"]', n });
    await R.segmen('06');
    await R.klik(tab('Variasi'), { k: 40, w: 'Variasi', nama: 'Variasi', muat: 'Belum ada variasi' });
    await R.sorot(K('Belum ada variasi'), { k: 40, w: 'tergantung', w2: -0.05, nama: 'Variasi', tepi: 0 });
    await R.sorot(tab('Variasi'), { k: 41, w: 'tab', w2: -0.05, nama: 'Variasi', tepi: -2 });
    await R.sorot(tg, { k: 42, w: 'cukup', w2: -0.05, nama: 'satu grup', tepi: 2 });
    await R.klik(tg, { k: 43, w: 'buat', nama: 'Tambah Grup Variasi', muat: ng });
    await pilih(R, ng); await R.ketik('Warna', { k: 43, w: 'warna', per: 0.07 });
    await pilih(R, kolom('Opsi A')); await R.ketik('Olive', { k: 44, w: 'olive', per: 0.07 });
    await tap(R, to); await pilih(R, kolom('Opsi B')); await R.ketik('Mocca', { k: 44, w: 'mocca.', per: 0.07 }); await lepas(R);
    await tap(R, tg); await isi(R, ng, 'Ukuran'); await isi(R, kolom('Opsi A', 1), 'M'); await tap(R, to); await isi(R, kolom('Opsi B', 1), 'L'); await tap(R, to);
  },
  s06b: async (R) => {
    const { page } = R, tg = tb('Tambah Grup Variasi'), ng = kolom('Contoh: Warna, Ukuran, Bahan…', -1), sk = { css: '[aria-label="Gambar per opsi"]' }, up = (n) => ({ css: '[aria-label="Upload gambar opsi"]', n });
    await R.segmen('06', true); R.potong(10); await isi(R, kolom('Opsi C', -1), 'XL'); await lepas(R); await keY(R, ng, 420);
    await R.diam({ k: 44, w: 'Ukurannya', ...T }); await cek(R, 'ukuran');
    await R.sorot([kolom('Opsi A', 1), kolom('Opsi C', -1)], { k: 44, w: 'M,', w2: -0.05, nama: 'M, L, XL', tepi: 4 });
    await keY(R, { t: 'Grup 1', naik: 1 }, 300); await R.diam({ k: 45, w: 0.0, ...T });
    await R.klik(sk, { k: 45, w: 'opsi,', nama: 'Gambar per opsi', muat: up(1) });
    for (const [n, f] of [[0, 'gamis-olive'], [1, 'gamis-mocca']]) { const p = page.waitForEvent('filechooser'); await (await R.el(up(n))).tap(); await (await p).setFiles(FOTO(f)); await R.el({ css: '[aria-label="Hapus gambar opsi"]', n }); }
    await R.diam({ k: 45, w: 'foto', ...T }); await R.sorot([up(0), up(1)], { k: 45, w: 4.1, w2: -0.02, nama: 'foto tiap warna', tepi: 6 }); await cek(R, 'fotowarna');
    await R.diam({ k: 47, w: 0.0, ...T }); await R.sorot([up(0), up(1)], { k: 47, w: 'foto', w2: 'dulu.', nama: 'foto warna', tepi: 6 });
    await R.gulir(J('Kombinasi yang dijual'), 240, { k: 48, w: 0.0, ms: 700 }); await cek(R, 'kombinasi');
    const cb = (w, u) => ({ css: `[aria-label="Warna · ${w} · ${u}"]` }), judul = (t) => ({ css: 'main button[role=checkbox]', t: new RegExp(`^Warna · ${t}`, 'i') });
    await R.sorot([judul('Olive'), cb('Mocca', 'XL')], { k: 48, w: 'enam', w2: -0.05, nama: 'enam varian', tepi: 3 });
    await R.klik(cb('Mocca', 'XL'), { k: 49, w: 'centangnya.', nama: 'Mocca XL' }); await cek(R, 'moccaxl');
    await tap(R, cb('Mocca', 'XL')); await R.jeda(6000); await keY(R, tg, 400); await R.diam({ k: 50, w: 0.0, ...T });
    await R.sorot(tg, { k: 50, w: 'tambahkan', w2: -0.05, nama: 'Tambah Grup Variasi', tepi: 3 });
    await R.sorot({ t: '2/3 grup' }, { k: 51, w: 'maksimal', w2: -0.05, nama: 'maksimal 3 grup', tepi: 5 }); await cek(R, 'akhir06');
  },
  // 7. Harga jual (k52–k62).
  s07: async (R) => {
    const { page } = R, penentu = K('Varian apa yang mempengaruhi harga jual'), kartu = K('Harga jual per varian');
    await page.evaluate(() => scrollTo(0, 0)); await R.jeda(300); await R.segmen('07');
    await R.klik(tab('Harga'), { k: 52, w: 'harga.', nama: 'Harga', muat: J('Harga jual bervariasi') });
    await R.sorot([tidak(), ya()], { k: 52, w: 'satu', w2: -0.05, nama: 'harga jual', tepi: 3 });
    await R.sorot(tidak(), { k: 53, w: 'semua', w2: -0.05, nama: 'Tidak, sama semua', tepi: 2 });
    await R.klik(tidak(), { k: 54, w: 'semua,', nama: 'Tidak, sama semua' });
    const h = kolom('Contoh: 189000'); await pilih(R, h); await R.sorot(h, { k: 54, w: 'isi', w2: -0.05, nama: 'Harga Normal', tepi: 3 }); await R.ketik('195000', { k: 54, w: 'harga', per: 0.09 }); await lepas(R);
    await R.klik(ya(), { k: 55, w: 'ya,', nama: 'Ya, beda per varian', muat: J('Varian apa yang') }); await cek(R, 'penentu');
    await R.sorot(penentu, { k: 56, w: 'tentukan', w2: 'apa,', nama: 'penentu harga', tepi: 0 });
    await R.sorot([grup('Warna'), grup('Ukuran')], { k: 56, w: 'warna,', w2: -0.05, nama: 'Warna dan Ukuran', tepi: 2 });
    await R.klik(grup('Warna'), { k: 57, w: 'mahal,', nama: 'Warna' }); await R.sorot(grup('Ukuran'), { k: 57, w: 'centang', w2: -0.05, nama: 'Ukuran', tepi: 2 });
    await R.gulir(kartu, 400, { k: 58, w: 0.0, ms: 600 }); await cek(R, 'kartuharga');
    await pilih(R, harga); await R.ketik('195000', { k: 58, w: 1.9, per: 0.07 });
    await tap(R, lanjut()); await pilih(R, harga); await R.diam({ k: 58, w: 2.55, ...T }); await R.ketik('195000', { k: 58, w: '195.000,', per: 0.07 });
    await R.klik(lanjut(), { k: 58, w: 'lalu', nama: 'Berikutnya' }); await pilih(R, harga); await R.ketik('210000', { k: 58, w: '210.000.', per: 0.08 }); await lepas(R); await cek(R, 'xl');
    await R.gulir(penentu, 330, { k: 59, w: 0.0, ms: 600 });
    await R.sorot(grup('Warna'), { k: 59, w: 'warnanya,', w2: -0.05, nama: 'Warna', tepi: 2 });
    await R.sorot([grup('Warna'), grup('Ukuran')], { k: 60, w: 'warna', w2: -0.05, nama: 'Warna dan Ukuran', tepi: 2 });
  },
  // Pengganti butir 10–11 dan 18–20 langkah 6 (letaknya terlalu rendah); yang lama dibuang lewat geser.
  s06c: async (R) => {
    const { page } = R, cb = (w, u) => ({ css: `[aria-label="Warna · ${w} · ${u}"]` }), judul = (t) => ({ css: 'main button[role=checkbox]', t: new RegExp(`^Warna · ${t}`, 'i') }), ng = kolom('Contoh: Warna, Ukuran, Bahan…', -1);
    await page.evaluate(() => scrollTo(0, 0)); await R.ketuk(tab('Variasi')); await R.segmen('06', true); R.potong(24);
    await keY(R, ng, 250); await R.diam({ k: 44, w: 'Ukurannya', ...T });
    await R.sorot([kolom('Opsi A', 1), kolom('Opsi C', -1)], { k: 44, w: 'M,', w2: -0.05, nama: 'M, L, XL', tepi: 4 });
    await page.evaluate(() => scrollTo(0, 0)); await R.jeda(200);
    await R.gulir(J('Kombinasi yang dijual'), 260, { k: 48, w: 0.0, ms: 750 });
    await R.sorot(J('Kombinasi yang dijual'), { k: 48, w: 'enam', w2: -0.05, nama: 'Kombinasi yang Dijual', tepi: 6 });
    await R.gulir(cb('Mocca', 'M'), 480, { k: 49, w: 0.0, ms: 700 });
    await R.sorot([judul('Mocca'), cb('Mocca', 'XL')], { k: 49, w: 'misalnya', w2: 'hilangkan', nama: 'Mocca', tepi: 3 });
    await R.klik(cb('Mocca', 'XL'), { k: 49, w: 'centangnya.', nama: 'Mocca XL' }); await tap(R, cb('Mocca', 'XL')); await cek(R, 'baru06');
    await page.evaluate(() => scrollTo(0, 0)); await R.ketuk(tab('Harga'));
  },
  s07b: async (R) => {
    const penentu = K('Varian apa yang mempengaruhi harga jual'), kartu = K('Harga jual per varian');
    await keY(R, penentu, 330); await R.segmen('07', true); R.potong(21);
    await R.klik(grup('Warna'), { k: 60, w: 'centang', nama: 'Warna' }); await R.sorot([grup('Warna'), grup('Ukuran')], { k: 60, w: 'dua-duanya.', w2: -0.02, nama: 'Warna dan Ukuran', tepi: 2 });
    await R.gulir(kartu, 420, { k: 61, w: 0.0, ms: 600 }); await cek(R, 'enam');
    await R.sorot([J('Harga jual per varian'), { ...J('Varian aktif'), naik: 1 }], { k: 61, w: 'variannya', w2: 'lalu', nama: 'enam varian', tepi: 4 });
    await R.klik(lanjut(), { k: 61, w: 'satu', nama: 'Berikutnya' });
    await R.sorot(harga, { k: 62, w: 'harga', w2: 'ada,', nama: 'Harga Normal', tepi: 3 }); await cek(R, 'enam2'); await R.teks(1800, 'main');
  },
  // 8. Diskon (k63–k75).
  s08: async (R) => {
    const persen = tb('Persen (%)'), nominal = tb('Nominal (Rp)'), lv1 = { css: 'input', dalam: pd, n: 0 }, lv2 = { css: 'input', dalam: pd, n: 1 }, khusus = { css: 'main input[placeholder*="bawaan grup"]', n: 0 };
    if (await R.page.evaluate(() => /jual per varian · \d\/6/i.test(document.body.innerText))) await tap(R, grup('Warna'));
    if (await R.page.evaluate(() => !!document.querySelector('main input[placeholder*="bawaan grup"]') && /kosong = 10%/i.test(document.body.innerText))) await tap(R, dv);
    await varian(R, 1); await tap(R, persen); await isi(R, lv1, ''); await lepas(R); await keY(R, kh, 420); await R.segmen('08');
    await R.sorot(yb, { k: 63, w: 'dibayar', w2: 'harga', nama: 'Yang dibayar pembeli', tepi: 0 });
    await R.sorot([brs('Umum'), brs('Agen')], { k: 63, w: 'tiap', w2: -0.05, nama: 'harga tiap level', tepi: 4 });
    await R.gulir(pd, 540, { k: 64, w: 0.0, ms: 600 }); await cek(R, 'diskon');
    await R.sorot([lv1, lv2], { k: 64, w: 'dikosongkan,', w2: -0.05, nama: 'diskon bawaan level', tepi: 3 });
    await R.sorot(brs('Reseller'), { k: 65, w: 'level', w2: -0.05, nama: 'harga level 10%', tepi: 4 });
    await R.sorot(pd, { k: 66, w: 'isi', w2: -0.05, nama: 'Pengaturan Diskon', tepi: 0 });
    await R.klik(persen, { k: 67, w: 'persen,', nama: 'Persen' }); await pilih(R, lv1); await R.ketik('12', { k: 67, w: '12%.', per: 0.12 });
    await R.sorot(brs('Reseller'), { k: 67, w: 'dibayar', w2: -0.05, nama: 'harga sesudah diskon', tepi: 4 }); await cek(R, 'd12');
    await R.klik(nominal, { k: 68, w: 'nominal,', nama: 'Nominal' }); await pilih(R, lv1); await R.ketik('20000', { k: 68, w: '20.000,', per: 0.09 });
    await R.sorot(brs('Reseller'), { k: 68, w: 'dibayar', w2: -0.05, nama: 'harga sesudah potongan', tepi: 4 }); await cek(R, 'd20');
    await R.sorot(lv1, { k: 69, w: 'level', w2: 'jadi', nama: 'kolom level pertama', tepi: 3 });
    await R.sorot(lv2, { k: 69, w: 'angkanya', w2: -0.05, nama: 'kolom level kedua', tepi: 3 });
    await isi(R, lv1, ''); await tap(R, persen); await isi(R, lv1, ''); await lepas(R); await varian(R, 3); await keY(R, kh, 400);
    await R.diam({ k: 70, w: 0.0, ...T }); await R.klik(dv, { k: 70, w: 'bervariasi', nama: 'Diskon bervariasi per varian', muat: khusus });
    await R.gulir(khusus, 330, { k: 71, w: 0.0, ms: 550 }); await pilih(R, khusus); await R.sorot(khusus, { k: 71, w: 'khusus', w2: 'cuma', nama: 'diskon khusus XL', tepi: 3 }); await R.ketik('5', { k: 71, w: '5%.', per: 0.12 }); await lepas(R); await cek(R, 'd5');
    await R.sorot(brs('Umum'), { k: 72, w: 'XL', w2: '210.000.', nama: 'harga XL', tepi: 4 });
    await R.sorot(brs('Reseller'), { k: 72, w: 'level', w2: -0.05, nama: 'harga level untuk XL', tepi: 4 });
    await R.gulir(pd, 440, { k: 73, w: 0.4, ms: 600 });
    await R.sorot(pd, { k: 73, w: 'tetap', w2: -0.05, nama: 'Pengaturan Diskon', tepi: 0 });
    await R.sorot({ t: /^Dipakai varian yang kolom/ }, { k: 74, w: 'diskon', w2: -0.05, nama: 'diskon merek', tepi: 4 }); await cek(R, 'pd');
    await R.sorot([lv1, lv2], { k: 75, w: 'keterangannya', w2: -0.05, nama: 'kolom diskon', tepi: 3 });
    await isi(R, khusus, ''); await tap(R, dv); await lepas(R);
  },
  // 9. Harga tambahan (k76–k83).
  s09: async (R) => {
    const tam = { css: 'main input[type=number]', n: 1 }, buangT = async () => { await isi(R, tam, ''); await tap(R, ht); await isi(R, harga, '210000'); await lepas(R); };
    if (await R.page.evaluate(() => /harga tambahan \(rp/i.test(document.body.innerText))) await buangT();
    await varian(R, 3); await keY(R, pd, 440); await R.segmen('09');
    await R.gulir(kh, 410, { k: 76, w: 0.0, ms: 650 });
    await R.sorot(ht, { k: 76, w: 'harga', w2: -0.05, nama: 'Harga tambahan', tepi: 1 });
    await pilih(R, harga); await R.sorot(harga, { k: 77, w: 'normal', w2: 'tetap', nama: 'Harga Normal', tepi: 2 }); await R.ketik('195000', { k: 77, w: '195.000.', per: 0.09 });
    await R.klik(ht, { k: 77, w: 'harga#2', nama: 'Harga tambahan', muat: J('Harga tambahan \\(Rp') }); await pilih(R, tam); await R.ketik('15000', { k: 77, w: '15.000.', per: 0.09 }); await lepas(R); await keY(R, kh, 410); await cek(R, 'tam');
    await R.sorot({ t: /^dasar Rp/, dalam: yb }, { k: 78, w: 'tambahan', w2: -0.05, nama: 'dasar dan tambahan', tepi: 4 });
    await buangT(); await keY(R, kh, 410); await R.diam({ k: 79, w: 0.0, ...T });
    await R.sorot(harga, { k: 79, w: 'ditulis', w2: '210.000,', nama: 'Harga Normal 210.000', tepi: 3 });
    await R.sorot(brs('Reseller'), { k: 79, w: 'membuatnya', w2: -0.05, nama: 'harga level', tepi: 4 });
    await isi(R, harga, '195000'); await tap(R, ht); await isi(R, tam, '15000'); await lepas(R); await keY(R, kh, 410); await R.diam({ k: 80, w: 0.0, ...T });
    await R.sorot(tam, { k: 80, w: 'harga', w2: 'tambahan,', nama: 'Harga tambahan', tepi: 3 });
    await R.sorot(brs('Reseller'), { k: 80, w: 'dibayar', w2: -0.05, nama: 'harga level', tepi: 4 });
    await R.sorot(tam, { k: 81, w: 'tambahannya', w2: -0.05, nama: 'Harga tambahan', tepi: 3 });
    await varian(R, 1); await keY(R, kh, 410); await R.diam({ k: 82, w: 0.0, ...T });
    await R.sorot(tam, { k: 82, w: 'kolom', w2: -0.05, nama: 'tambahan dikosongkan', tepi: 3 }); await cek(R, 'tamM');
    await varian(R, 3); await buangT(); await keY(R, kh, 410); await R.diam({ k: 83, w: 0.3, ...T });
    await R.sorot(harga, { k: 83, w: 'pakai', w2: -0.05, nama: 'Harga Normal XL', tepi: 3 }); await cek(R, 'akhir09');
  },
  // 10. Harga modal (k84–k101).
  s10: async (R) => {
    const pm = K('Pengaturan harga modal'), cara = tb, hl = kolom('Harga pokok produksi'), ps = kolom('Cth: 30'), rp = kolom('Cth: 20000'), penentu = K('Varian apa yang mempengaruhi harga modal'), km = K('Harga modal per varian'), rh = K('Ringkasan harga');
    const lagi = { t: 'Berikutnya', naik: 'tombol', n: -1 }, W = grup('Warna', 1), U = grup('Ukuran', 1), m = (t) => brs(t, 0, false, mm);
    await varian(R, 1); await keY(R, kh, 410); await R.segmen('10');
    await R.gulir(J('Harga modal \\(HPP'), 200, { k: 84, w: 0.0, ms: 750 });
    await R.sorot(J('Harga modal \\(HPP'), { k: 84, w: 'harga', w2: 'HPP.', nama: 'Harga Modal (HPP)', tepi: 4 });
    await R.sorot({ t: /^Modal\/harga pokok/ }, { k: 84, w: 'Pelanggan', w2: -0.05, nama: 'tidak tampil ke pembeli', tepi: 4 });
    await R.sorot(tidak(1), { k: 85, w: 'semua', w2: 'sama,', nama: 'Tidak, sama semua', tepi: 2 });
    await R.sorot([cara('Harga langsung'), cara('Diskon Rp')], { k: 85, w: 'tiga', w2: -0.05, nama: 'tiga cara', tepi: 3 });
    await R.klik(cara('Harga langsung'), { k: 86, w: 'langsung,', nama: 'Harga langsung', muat: hl }); await pilih(R, hl); await R.ketik('120000', { k: 86, w: '120.000.', per: 0.08 }); await cek(R, 'm1');
    await R.klik(cara('Diskon %'), { k: 87, w: 'persen,', nama: 'Diskon %', muat: ps }); await R.sorot(ps, { k: 87, w: 'potongan', w2: -0.05, nama: 'potongan persen', tepi: 3 });
    await pilih(R, ps); await R.ketik('40', { k: 88, w: '40%,', per: 0.12 }); await R.sorot(m('Modal'), { k: 88, w: 'modalnya', w2: -0.05, nama: 'modal', tepi: 4 }); await cek(R, 'm2');
    await R.klik(cara('Diskon Rp'), { k: 89, w: 'rupiah', nama: 'Diskon Rp', muat: rp }); await R.sorot(rp, { k: 89, w: 'potongannya', w2: -0.05, nama: 'potongan rupiah', tepi: 3 });
    await pilih(R, rp); await R.ketik('70000', { k: 90, w: '70.000,', per: 0.09 }); await R.sorot(m('Modal'), { k: 90, w: 'modalnya', w2: -0.05, nama: 'modal', tepi: 4 });
    await R.sorot([cara('Diskon %'), cara('Diskon Rp')], { k: 91, w: 'dua', w2: -0.05, nama: 'dua cara potongan', tepi: 3 });
    await isi(R, rp, ''); await tap(R, cara('Harga langsung')); await isi(R, hl, ''); await lepas(R); await keY(R, J('Harga modal \\(HPP'), 200); await R.diam({ k: 92, w: 0.0, ...T });
    await R.klik(ya(1), { k: 92, w: 'ya,', nama: 'Ya, beda per varian', muat: J('Varian apa yang mempengaruhi harga modal') }); await cek(R, 'm3');
    await R.sorot(penentu, { k: 93, w: 'penyebab', w2: -0.05, nama: 'penentu modal', tepi: 0 });
    await R.sorot(W, { k: 94, w: 'kain', w2: -0.05, nama: 'Warna', tepi: 2 });
    await R.klik(U, { k: 95, w: 'dicentang', nama: 'Ukuran' }); await R.sorot(W, { k: 95, w: 'cukup', w2: -0.02, nama: 'Warna saja', tepi: 2 });
    await tap(R, U); await R.diam({ k: 96, w: 0.0, ...T });
    await R.klik(W, { k: 96, w: 'ukurannya,', nama: 'Warna' }); await R.sorot(U, { k: 96, w: 'centang', w2: -0.05, nama: 'Ukuran saja', tepi: 2 });
    await R.gulir(km, 420, { k: 97, w: 0.0, ms: 550 }); await cek(R, 'm4');
    await tap(R, cara('Harga langsung')); await pilih(R, hl); await R.ketik('120000', { k: 97, w: 0.75, per: 0.06 });
    await tap(R, lagi); await pilih(R, hl); await R.diam({ k: 97, w: 1.3, ...T }); await R.ketik('120000', { k: 97, w: '120.000,', per: 0.07 });
    await R.klik(lagi, { k: 97, w: 'sedangkan', nama: 'Berikutnya' }); await pilih(R, hl); await R.ketik('130000', { k: 97, w: '130.000.', per: 0.08 }); await lepas(R); await cek(R, 'm5');
    await R.sorot(hl, { k: 98, w: 'boleh', w2: -0.05, nama: 'kolom modal', tepi: 3 });
    await R.gulir(rh, 460, { k: 99, w: 0.0, ms: 650 }); await R.sorot(rh, { k: 99, w: 'ringkasan', w2: -0.05, nama: 'Ringkasan Harga', tepi: 0 }); await cek(R, 'ringkasan');
    await R.sorot([brsR('M'), brsR('XL')], { k: 100, w: 'harga', w2: -0.05, nama: 'jual, modal, margin', tepi: 1 });
    const pc = (n) => ({ t: /^\d+%$/, dalam: rh, n }); await R.sorot([pc(0), pc(-1)], { k: 101, w: 0.1, w2: -0.05, nama: 'margin', tepi: 5 });
  },
  // 11. Berat (k102–k103).
  s11: async (R) => {
    const b = kolom('Contoh: 450'); await R.page.evaluate(() => scrollTo(0, 0)); await R.jeda(300); await R.segmen('11');
    await R.klik(tab('Berat'), { k: 102, w: 'berat.', nama: 'Berat', muat: b }); await pilih(R, b); await R.sorot(b, { k: 102, w: 'berat#2', w2: -0.05, nama: 'berat', tepi: 3 }); await R.ketik('450', { k: 102, w: 'piece', per: 0.12 }); await lepas(R);
    await R.sorot(ya(), { k: 103, w: 'pilih', w2: -0.05, nama: 'Ya, beda per varian', tepi: 2 }); await cek(R, 'berat');
  },
  // 12. Stok PO (k104–k114).
  s12: async (R) => {
    const bt = { css: '[aria-label="Batasi jumlah pesanan"]' }, q = kolom('Contoh: 50'), q1 = kolom('50'), ket = { t: /^Angka kuota adalah/ }, ada = (r) => R.page.evaluate((r) => new RegExp(r, 'i').test(document.body.innerText), r);
    await R.ketuk(tab('Stok')); if (await ada('kuota po')) { await tap(R, tidak()); await isi(R, q, ''); await tap(R, bt); } // bersih lagi bila direkam ulang
    await R.ketuk(tab('Berat')); await R.segmen('12');
    await R.klik(tab('Stok'), { k: 104, w: 'stock', nama: 'Stok', muat: bt });
    await R.sorot(K('Stok PO Terbatas'), { k: 104, w: 'beda', w2: -0.05, nama: 'Stok PO', tepi: 0 });
    await R.sorot({ t: /^PO tanpa batas/ }, { k: 105, w: 'ada', w2: -0.05, nama: 'tidak ada isian stok', tepi: 8 });
    await R.sorot({ t: /^PO tanpa batas/ }, { k: 106, w: 'pelanggan', w2: -0.05, nama: 'PO tanpa batas', tepi: 8 });
    await R.klik(bt, { k: 107, w: 'batasi', nama: 'Batasi jumlah pesanan', muat: q });
    await R.sorot([J('Kuota PO \\('), q], { k: 108, w: 'kuota', w2: 'kita', nama: 'Kuota PO', tepi: 4 }); await pilih(R, q); await R.ketik('20', { k: 108, w: '20.', per: 0.12 }); await lepas(R);
    await R.sorot({ t: /^Kuota ini berlaku/ }, { k: 109, w: 'setiap', w2: -0.05, nama: 'berlaku setiap varian', tepi: 4 });
    await R.klik(ya(), { k: 110, w: 'ya,', nama: 'Ya, beda per varian', muat: q1 }); await cek(R, 'kuota0');
    const v0 = await (await R.el(q1)).evaluate((e) => e.value); console.log('isi awal', v0);
    await R.gulir(q1, 250, { k: 111, w: 0.0, ms: 400 });
    await pilih(R, q1); await R.ketik('20', { k: 111, w: 'M', per: 0.1 }); await varianQ(R); await pilih(R, q1); await R.diam({ k: 111, w: 'dan', ...T }); await R.ketik('20', { k: 111, w: '20,', per: 0.1 });
    await R.klik(lanjut(), { k: 111, w: 'tapi', nama: 'Berikutnya' }); await pilih(R, q1); await R.ketik('10', { k: 111, w: '10.', per: 0.12 }); await cek(R, 'kuota1');
    for (const v of ['20', '20', '10']) { await varianQ(R); await isi(R, q1, v); } await lepas(R);
    const daftar = { ...J('Semua varian'), naik: 1 }; await R.gulir(daftar, 420, { k: 112, w: 0.0, ms: 600 }); await cek(R, 'kuota2');
    await R.sorot([{ t: /^Olive \/ M/, naik: 'tombol' }, { t: /^Mocca \/ XL/, n: -1, naik: 'tombol' }], { k: 112, w: 'varian', w2: -0.05, nama: 'kuota tiap varian', tepi: 3 });
    await R.gulir(ket, 440, { k: 113, w: 0.0, ms: 550 });
    await R.sorot(ket, { k: 113, w: 'jangan', w2: -0.05, nama: 'jangan dikurangi sendiri', tepi: 5 });
    await R.sorot(ket, { k: 114, w: 'dihitung', w2: -0.05, nama: 'sisa dihitung otomatis', tepi: 5 });
  },
  // 13. Foto (k115); Simpan ada di s13b.
  s13: async (R) => {
    const { page } = R, f = (n) => ({ css: `[data-photo-index="${n}"]` }); await page.evaluate(() => scrollTo(0, 0)); await R.jeda(300); await R.segmen('13');
    await R.klik(tab('Foto'), { k: 115, w: 'foto.', nama: 'Foto', muat: /^Tambah Foto/ });
    const c = page.waitForEvent('filechooser'); await (await R.el({ t: /^Tambah Foto/, naik: 'tombol' })).tap(); await (await c).setFiles(['gamis-dua-warna', 'gamis-olive', 'gamis-mocca', 'gamis-detail'].map(FOTO)); await R.el(f(3), 30000);
    await R.diam({ k: 115, w: 'Foto#2', ...T }); await R.sorot(f(0), { k: 115, w: 'pertama', w2: -0.05, nama: 'cover', tepi: 3 }); await cek(R, 'foto');
    await R.ketuk(tab('General')); await R.jeda(300); await keY(R, K('Estimasi ready'), 400); await R.diam({ k: 116, w: 0.05, ...T }); await cek(R, 'cekulang');
    await R.sorot([J('Buka PO'), tutup], { k: 116, w: 'jadwal', w2: 'PO', nama: 'Jadwal PO', tepi: 0 }); await R.sorot(K('Uang muka'), { k: 116, w: 'DP-nya,', w2: 'lalu', nama: 'Uang Muka (DP)', tepi: 0 });
  },
  // 13b. (*) Simpan Gamis Nadira: hanya sekali.
  s13b: async (R) => {
    const { page } = R, map = path.join(process.env.REEL, '13'), sp = { css: 'button', t: 'Simpan' };
    fs.writeFileSync(path.join(process.env.REEL, 'draf.json'), JSON.stringify(await page.evaluate(() => Object.fromEntries(Object.entries(localStorage).filter(([k]) => /draft|draf/i.test(k))))));
    await R.segmen('13', true); R.potong(8);
    await page.route('**/storage/v1/object/**', async (r) => { if (r.request().method() !== 'GET') await new Promise((ok) => setTimeout(ok, 700)); await r.continue(); });
    const b = await R.kotak(sp), pot = []; await (await R.el(sp)).tap();
    for (let i = 1; i < 60; i++) {
      const t = await page.evaluate(() => document.body.innerText), f = `simpan-${String(i).padStart(2, '0')}.png`;
      if (/Produk tersimpan pukul/.test(t)) break;
      fs.writeFileSync(path.join(map, f), await page.screenshot({ type: 'png', caret: 'hide' })); pot.push(f); await R.jeda(250);
    }
    await page.unroute('**/storage/v1/object/**');
    fs.writeFileSync(path.join(map, 'simpan.json'), JSON.stringify({ kotak: b, pot }));
    R.tambah({ jenis: 'klik', k: 116, w: 'simpan.', label: 'Simpan', kotak: b, gambar: pot[0] });
    await R.diam({ k: 117, w: 0.1, ...T }); await cek(R, 'tersimpan');
    console.log(R.dialog, page.url(), pot.length); await R.teks(1500);
  },
  // 13c. Bagikan ke WhatsApp (tiruan chat).
  s13c: async (R) => {
    const { page } = R, bg = tb('Bagikan ke WhatsApp'); await R.buka(NADIRA); await R.jeda(2500); await keY(R, K('Estimasi ready'), 400);
    await page.evaluate(() => { window.open = (u) => { window.__wa = u; return null; }; }); await R.segmen('13', true); R.potong(9);
    await R.sorot({ t: /^Tampil sebagai Coming Soon/ }, { k: 117, w: 'tampil', w2: -0.05, nama: 'Coming Soon', tepi: 4 });
    await R.sorot(bg, { k: 118, w: 'ada', w2: -0.2, nama: 'Bagikan ke WhatsApp', tepi: 1 });
    await R.klik(bg, { k: 118, w: 'WhatsApp.', nama: 'Bagikan ke WhatsApp', muat: async () => { await page.waitForFunction(() => window.__wa, null, { timeout: 8000 }); const t = new URL(await page.evaluate(() => window.__wa)).searchParams.get('text'); console.log(t); await tiruWA(R, t); } });
    await R.sorot({ css: '#wa pre' }, { k: 119, w: 'pesannya', w2: 'dan', nama: 'pesan', tepi: 3 });
    await R.sorot({ css: '#tautan' }, { k: 119, w: 'link', w2: -0.05, nama: 'link produk', tepi: 5 });
    await R.sorot({ css: '#wa header' }, { k: 120, w: 'grup', w2: -0.05, nama: 'grup pelanggan', tepi: 0 }); await cek(R, 'wa');
  },
  // 14a. Coming Soon dilihat dari HP pelanggan (k121–k126).
  s14: async (R) => {
    const { page } = R; await R.buka('/'); await page.evaluate(() => scrollTo(0, 0)); await R.jeda(3500); await R.segmen('14');
    const krt = { css: 'a[href*="/product/gamis-nadira"]' }, cs = { t: 'Coming Soon', n: 0 };
    await R.sorot(krt, { k: 123, w: 'tampil', w2: 'sini,', nama: 'Gamis Nadira', tepi: 2 });
    await R.sorot(cs, { k: 122, w: 'bagian', w2: -0.05, nama: 'Coming Soon', tepi: 6 });
    await R.sorot({ t: /^\d\d:\d\d:\d\d$/, dalam: krt }, { k: 123, w: 'hitung', w2: -0.05, nama: 'hitung mundur', tepi: 5 });
    await R.klik(krt, { k: 124, w: 'produknya.', nama: 'Gamis Nadira', muat: 'TUTUP PO' });
    await R.sorot({ css: 'main img', n: 0 }, { k: 124, w: 'Foto', w2: 'dan', nama: 'foto', tepi: -6 });
    await R.gulir('TUTUP PO', 420, { k: 124, w: 'tanggal', ms: 500 }); await cek(R, 'po1');
    await R.sorot({ t: 'TUTUP PO', naik: 1 }, { k: 124, w: 'sudah', w2: -0.05, nama: 'Tutup PO', tepi: 5 });
    const pb = { t: 'PO Belum Dibuka', naik: 'tombol' }; await R.gulir(pb, 470, { k: 125, w: 0.0, ms: 550 }); await cek(R, 'po2');
    await R.sorot(pb, { k: 125, w: 'tombolnya', w2: -0.05, nama: 'PO Belum Dibuka', tepi: 3 });
    const pd_ = { t: 'PO dibuka dalam', naik: 1 }; await R.gulir(pd_, 400, { k: 126, w: 0.0, ms: 550 });
    await R.sorot(pd_, { k: 126, w: 'jam', w2: -0.05, nama: 'PO dibuka dalam', tepi: 4 }); await cek(R, 'po3');
  },
  // 6z. Klik Olive di halaman produk (k46).
  s06z: async (R) => {
    await R.buka(PRODUK); await R.jeda(3500); await R.segmen('06', true); R.potong(31);
    await tap(R, opsi('Mocca')); await R.jeda(900); await keY(R, opsi('Olive'), 660); await R.diam({ k: 46, w: 0.1, label: 'halaman produk' }); await cek(R, 'ol1');
    await R.klik(opsi('Olive'), { k: 46, w: 'olive,', nama: 'Olive', muat: () => R.jeda(900) }); await R.gulir(0, 0, { k: 46, w: 'yang', ms: 500 }); await cek(R, 'ol2');
    await R.sorot({ css: 'main img', n: 0 }, { k: 46, w: 'warna', w2: -0.02, nama: 'foto Olive', tepi: -6 });
  },
  // 14b. Buka PO dikosongkan lewat Edit (simpannya di s14c).
  s14b: async (R) => {
    const { page } = R, kt = { ...J('Gamis Nadira'), naik: 'kartu' }; await R.buka('/admin/products'); await R.jeda(500); await R.segmen('14', true); R.potong(13);
    await R.diam({ k: 127, w: 0.1, label: 'daftar Produk' });
    await R.klik({ t: 'Edit', n: 0, naik: 'tombol' }, { k: 127, w: 'edit,', nama: 'Edit', muat: async () => { await R.el(buka); await R.jeda(2500); await keY(R, K('Jadwal PO'), 400); } }); console.log(page.url());
    await R.klik(buka, { k: 127, w: 'kosongkan', nama: 'Buka PO', muat: async () => { await nilai(R, buka, ''); } }); await cek(R, 'kosong');
  },
  // 14c. (*) Simpan: Gamis Nadira langsung Open PO.
  s14c: async (R) => {
    const { page } = R, sp = { css: 'button', t: 'Simpan' }; if (!/ab5bc40d/.test(page.url())) throw new Error('bukan Gamis Nadira'); await R.segmen('14', true); R.potong(16);
    await R.klik(sp, { k: 127, w: 'simpan.', nama: 'Simpan', muat: async () => { await page.waitForFunction(() => /Perubahan tersimpan pukul/.test(document.body.innerText), null, { timeout: 30000 }); await R.jeda(600); } }); await cek(R, 'simpan2'); await R.teks(600);
  },
  // 14d. Sesudah Open PO: beranda lalu halaman produk (k128–k130).
  s14d: async (R) => {
    const krt = { css: 'a[href*="/product/gamis-nadira"]', n: 0 }; await R.buka('/'); await R.jeda(3500); await (await R.el(krt)).evaluate((e) => e.scrollIntoView({ inline: 'center', block: 'center' })); await R.jeda(600); await keY(R, krt, 420); await R.segmen('14', true); R.potong(17);
    await R.diam({ k: 128, w: 0.1, label: 'halaman depan toko' }); await cek(R, 'open1');
    await R.sorot({ t: /^OPEN PO$/i, dalam: krt }, { k: 128, w: 'labelnya', w2: 'dengan', nama: 'Open PO', tepi: 5 });
    await R.sorot({ t: /hari lagi$/, dalam: krt }, { k: 128, w: 'sisa', w2: -0.05, nama: 'sisa hari', tepi: 5 });
  },
  s14e: async (R) => {
    await R.segmen('14', true); R.potong(20);
    await R.buka(PRODUK); await R.jeda(3500); await keY(R, 'TUTUP PO', 500); await R.diam({ k: 129, w: 0.1, label: 'halaman produk' }); await cek(R, 'open2');
    await R.sorot({ t: 'TUTUP PO', naik: 1 }, { k: 129, w: 'Tanggal', w2: 'dan', nama: 'Tutup PO', tepi: 5 });
    await R.sorot({ t: /DP Rp 50\.000/ }, { k: 129, w: 'DP-nya', w2: -0.05, nama: 'DP Rp50.000/pcs', tepi: 5 });
    await R.gulir(opsi('XL'), 470, { k: 130, w: 0.0, ms: 450 }); await R.klik(opsi('XL'), { k: 130, w: 'dipilih,', nama: 'XL' });
    await R.sorot({ t: /kuota/i, css: 'main p, main span' }, { k: 130, w: 'sisa', w2: -0.05, nama: 'sisa kuota', tepi: 5 }); await cek(R, 'open3');
  },
  // 3z. Sisa hari PO di halaman depan (k23).
  s03z: async (R) => {
    const krt = { css: 'a[href*="/product/gamis-nadira"]', n: 0 }; await R.buka('/'); await R.jeda(3500); await (await R.el(krt)).evaluate((e) => e.scrollIntoView({ inline: 'center', block: 'center' })); await R.jeda(600); await keY(R, krt, 420); await R.segmen('03', true); R.potong(20);
    await R.diam({ k: 23, w: 0.2, label: 'halaman depan toko' }); await cek(R, 'sisa'); await R.sorot({ t: /hari lagi$/, dalam: krt }, { k: 23, w: 'tinggal', w2: -0.05, nama: 'sisa hari', tepi: 5 });
  },
  // 4z. Estimasi Ready di halaman produk (k27–k28).
  s04z: async (R) => {
    const e = { t: 'ESTIMASI', naik: 1 }; await R.buka(PRODUK); await R.jeda(3500); await keY(R, e, 480); await R.segmen('04', true); R.potong(9);
    await R.diam({ k: 27, w: 0.3, label: 'halaman produk' }); await R.sorot(e, { k: 27, w: 'halaman', w2: -0.05, nama: 'Estimasi', tepi: 5 }); await R.sorot(e, { k: 28, w: 'dilebihkan', w2: -0.05, nama: 'Estimasi', tepi: 5 }); await cek(R, 'est');
  },
  /** Tombol Simpan di 14c sudah ditekan sekali tetapi potretnya terlewat; layarnya sama persis, jadi butirnya ditulis di sini. */
  s14c2: async (R) => { await R.segmen('14', true); R.potong(16); await R.foto('../reel/14/016'); R.tambah({ jenis: 'klik', k: 127, w: 'simpan.', label: 'Simpan', kotak: await R.kotak({ css: 'button', t: 'Simpan' }), gambar: '016.png' }); },
  // 15. Buat Produk Cepat (k131–k146). k135–k137 = halaman toko harga menyusul (s15z).
  s15: async (R) => {
    const { page } = R, bpc = { css: 'main a, main button', t: /^Buat Produk Cepat/ }; await R.buka('/admin/products'); await R.el('Duplikat', 40000); await R.jeda(800); await R.segmen('15');
    const krt = (t) => ({ ...J(t), naik: 'kartu' });
    await R.sorot([krt('Gamis Nadira'), krt('Gamis Nayra')], { k: 131, w: 'tiap', w2: -0.05, nama: 'produk PO baru', tepi: 0 });
    await R.gulir(krt('Tunik Alena'), 520, { k: 132, w: 0.0, ms: 800 });
    await R.sorot({ t: 'Edit', n: 0, naik: 'tombol' }, { k: 133, w: 'mengisi', w2: -0.05, nama: 'Edit satu per satu', tepi: 1 });
    await R.gulir(0, 0, { k: 134, w: 0.0, ms: 600 });
    await R.sorot(bpc, { k: 134, w: 'buat', w2: -0.05, nama: 'Buat Produk Cepat', tepi: 2 });
    await page.evaluate(() => scrollTo(0, 0)); await R.diam({ k: 138, w: 0.1, label: 'daftar Produk' });
    await R.sorot(R.nav('Produk'), { k: 138, w: 'menu', w2: 'lalu', nama: 'Produk', tepi: 0 });
    await R.klik(bpc, { k: 138, w: 'buat', nama: 'Buat Produk Cepat', muat: J('Produk PO') });
    await R.sorot({ ...J('Produk PO'), naik: 'kartu' }, { k: 139, w: 'tidak', w2: -0.05, nama: 'Harga Menyusul', tepi: 1 }); await cek(R, 'qa');
    const n = kolom('Contoh: Helga Bag'); await pilih(R, n); await R.ketik('Tunik Salwa', { k: 140, w: 'nama,', per: 0.05 });
    const b = kolom('Cari brand…'); await tap(R, b); await page.keyboard.type('Naura Daily'); await R.jeda(700); await tap(R, { css: 'main button', t: /^Naura Daily/ }); const c = kolom('Cari kategori…'); await tap(R, c); await page.keyboard.type('Tunik'); await R.jeda(700); await tap(R, { css: 'main button', t: /^Tunik( ?\d+)?$/ }); await lepas(R); await R.diam({ k: 140, w: 'brand,', ...T });
    await nilai(R, tutup, '2026-12-31'); for (const [i, v] of [[0, 'Awal'], [1, 'Februari'], [2, '2027']]) { const x = await (await R.el(sel(i))).evaluate((e, v) => [...e.options].find((o) => o.textContent.trim() === v).value, v); await nilai(R, sel(i), x); }
    await keY(R, K('Estimasi ready'), 520); await R.diam({ k: 140, w: 'tanggal', ...T });
    await R.sorot([{ ...J('Tanggal tutup PO') }, tutup], { k: 140, w: 'tutup', w2: 'PO,', nama: 'Tanggal Tutup PO', tepi: 4 });
    await R.sorot(K('Estimasi ready'), { k: 140, w: 'estimasi', w2: -0.05, nama: 'Estimasi Ready', tepi: 0 }); await cek(R, 'qb');
    await R.sorot([J('Buka PO'), jam], { k: 141, w: 'Buka', w2: -0.05, nama: 'Buka PO', tepi: 4 });
  },
  s15b: async (R) => {
    const { page } = R, tg = tb('Tambah Grup Variasi'), to = { t: 'Tambah Opsi', naik: 'tombol', n: -1 }, ng = kolom('Contoh: Warna, Ukuran, Bahan…', -1), kf = K('Foto Produk'); await R.segmen('15', true); R.potong(18);
    if (!(await page.evaluate(() => /1\/3 grup/.test(document.body.innerText)))) { await tap(R, tg); await isi(R, ng, 'Ukuran'); await isi(R, kolom('Opsi A'), 'M'); await tap(R, to); await isi(R, kolom('Opsi B'), 'L'); await tap(R, to); await isi(R, kolom('Opsi C'), 'XL'); await lepas(R);
      const p = page.waitForEvent('filechooser'); await (await R.el({ t: /^Tambah Foto/, naik: 'tombol' })).tap(); await (await p).setFiles([FOTO('tunik-salwa')]); await R.el({ css: '[data-photo-index="0"], main img' }, 20000); await R.jeda(800); }
    await keY(R, ng, 330); await R.diam({ k: 142, w: 0.0, ...T }); await R.sorot([ng, kolom('Opsi C')], { k: 142, w: 0.1, w2: 'dan', nama: 'Variasi', tepi: 5 }); await cek(R, 'qc');
    await keY(R, kf, 420); await R.diam({ k: 142, w: 'foto', ...T }); await R.sorot(kf, { k: 142, w: 'juga', w2: -0.05, nama: 'Foto Produk', tepi: 0 }); await cek(R, 'qd');
    const w = { css: 'button[role=switch]', dalam: K('Uang muka') }, nom = tb('Nominal / Pcs'); await keY(R, K('Uang muka'), 380); await tap(R, w); await cek(R, 'qe'); await R.diam({ k: 143, w: 0.0, ...T });
  },
  s15c: async (R) => {
    const nom = tb('Nominal / Pcs'), pct = tb('% dari harga /pcs'), kd = K('Pengaturan diskon'), kh_ = K('Pengaturan HPP'); await R.segmen('15', true); R.potong(22);
    await R.klik(nom, { k: 143, w: 'nominal', nama: 'Nominal / Pcs' });
    await R.sorot(pct, { k: 144, w: 'persen', w2: -0.05, nama: '% dari harga /pcs', tepi: 3 });
    await keY(R, K('Uang muka'), 380); await tap(R, { css: 'button[role=switch]', dalam: K('Uang muka') }); await keY(R, kd, 290); await R.diam({ k: 145, w: 0.0, ...T }); await cek(R, 'qf');
    await R.sorot(kd, { k: 145, w: 0.1, w2: 'dan', nama: 'Pengaturan Diskon', tepi: 0 }); await R.sorot(kh_, { k: 145, w: 'HPP', w2: -0.05, nama: 'Pengaturan HPP', tepi: 0 });
  },
  // 15d. (*) Simpan Tunik Salwa: hanya sekali.
  s15d: async (R) => {
    const { page } = R; await R.segmen('15', true); R.potong(28); const b = await R.kotak({ css: 'button', t: 'Simpan', n: 0 });
    await (await R.el({ css: 'button', t: 'Simpan', n: 0 })).tap(); await page.waitForFunction(() => !/quicknew/.test(location.pathname) || /tersimpan|berhasil/i.test(document.body.innerText), null, { timeout: 40000 }); await R.jeda(500); await R.foto('../reel/15/028');
    R.tambah({ jenis: 'klik', k: 146, w: 'simpan.', label: 'Simpan', kotak: b, gambar: '028.png' }); fs.copyFileSync(path.join(process.env.REEL, '15/028.png'), path.join(process.env.REEL, 'cek-qg.png')); console.log(page.url()); await R.teks(900, 'main');
  },
  /** (*) Rok Amira: produk cepat kedua, dibuat di luar kamera. */
  siapRok: async (R) => {
    const { page } = R, tg = tb('Tambah Grup Variasi'), to = { t: 'Tambah Opsi', naik: 'tombol', n: -1 }, ng = kolom('Contoh: Warna, Ukuran, Bahan…', -1);
    await R.buka('/admin/products/quicknew'); await isi(R, kolom('Contoh: Helga Bag'), 'Rok Amira');
    await tap(R, kolom('Cari brand…')); await page.keyboard.type('Naura Daily'); await R.jeda(700); await tap(R, { css: 'main button', t: /^Naura Daily/ }); await lepas(R);
    await nilai(R, tutup, '2026-12-31'); for (const [i, v] of [[0, 'Awal'], [1, 'Februari'], [2, '2027']]) { const x = await (await R.el(sel(i))).evaluate((e, v) => [...e.options].find((o) => o.textContent.trim() === v).value, v); await nilai(R, sel(i), x); }
    await tap(R, tg); await isi(R, ng, 'Ukuran'); await isi(R, kolom('Opsi A'), 'M'); await tap(R, to); await isi(R, kolom('Opsi B'), 'L'); await lepas(R);
    const p = page.waitForEvent('filechooser'); await (await R.el({ t: /^Tambah Foto/, naik: 'tombol' })).tap(); await (await p).setFiles([FOTO('rok-amira')]); await R.jeda(1500); await R.foto('cek-rok');
    await tap(R, { css: 'button', t: 'Simpan', n: 0 }); await page.waitForFunction(() => /Bagikan ke WhatsApp/.test(document.body.innerText), null, { timeout: 40000 }); await R.jeda(500); await R.foto('cek-rok2');
  },
  /** (*) Dua pelanggan contoh khusus A05, di luar kamera. Nomornya fiktif. */
  siapPelanggan: async (R) => {
    for (const [n, hp] of [['Wulan', '08990000122501'], ['Lestari', '08990000122502']]) {
      await R.buka('/admin/customers'); await R.ketuk({ t: /Tambah Pelanggan/, naik: 'tombol' });
      await isi(R, kolom('Nama lengkap *'), n); await isi(R, kolom('Nomor WhatsApp *'), hp); await R.ketuk(tb('Buat otomatis'));
      const s = { css: 'select', n: 0 }; const v = await (await R.el(s)).evaluate((e) => { console.log(e.innerText); return [...e.options].find((o) => /Reseller/.test(o.textContent))?.value; }); await nilai(R, s, v); await lepas(R); await R.foto(`cek-pel-${n}`);
      await tap(R, { css: 'button', t: 'Simpan', n: -1 }); await R.jeda(3500); await R.foto(`cek-pel2-${n}`); await R.teks(400, 'main');
    }
  },
  /** (*) Pesanan manual lalu tutup PO: PESAN="Tunik Salwa|Wulan|M|2;…". */
  siapPesan: async (R) => {
    for (const x of process.env.PESAN.split(';')) {
      const [pr, pl, uk, jml] = x.split('|'); await R.buka('/admin/preorder'); await R.ketuk(tb('Semua Merek')); await R.ketuk({ t: pr, naik: 'kartu' }); await R.el('Rekap Per Varian'); await R.ketuk(tb('Rekap Per Pelanggan')); await R.ketuk(tb('Tambah Pesanan Manual'));
      const hpr = { Wulan: '2501', Lestari: '2502' }[pl]; { const c = kolom('Cari nama / no. HP pelanggan…'); await tap(R, c); await R.page.keyboard.type(pl); await R.jeda(1500); } await R.ketuk({ css: 'button', t: new RegExp(`^${pl} .*${hpr}`) }); await R.ketuk(tb('Tambah / Pilih Varian')); await R.ketuk({ css: 'button', t: uk, n: -1 });
      for (let i = 1; i < +jml; i++) await R.ketuk({ css: 'button[aria-label="Tambah"]' }); await R.foto('cek-ps1'); await R.ketuk({ t: /^Tambah ke Pesanan/, naik: 'tombol' }); await R.foto('cek-ps2'); console.log(R.page.url());
      if (process.env.JADI) { await R.ketuk(tb('Buat Pesanan')); await R.jeda(2500); await R.foto(`cek-ps3`); await R.teks(500, 'main'); }
    }
  },
  // 15z. Halaman toko Tunik Salwa: harga menyusul, tetap bisa dipesan (k135–k137, k146).
  s15z: async (R) => {
    const hm = { t: /^Harga menyusul/i }, tk = tb('Tambah ke Keranjang'); await R.buka('/product/tunik-salwa'); await R.jeda(3500); await R.teks(500, 'main'); await keY(R, hm, 470); await R.segmen('15', true); R.potong(28);
    await R.diam({ k: 135, w: 0.1, label: 'halaman produk' }); await cek(R, 'hm1');
    await R.sorot({ t: /^OPEN PO$/i }, { k: 135, w: 'dibuka', w2: 'dulu,', nama: 'Open PO', tepi: 5 }); await R.sorot(hm, { k: 135, w: 'harganya', w2: -0.05, nama: 'Harga menyusul', tepi: 5 });
    await R.gulir(tk, 520, { k: 136, w: 0.2, ms: 700 }); await cek(R, 'hm2'); await R.sorot(tk, { k: 136, w: 'cocok', w2: -0.05, nama: 'tetap bisa dipesan', tepi: 3 });
    await R.gulir(hm, 420, { k: 137, w: 0.2, ms: 700 }); await R.sorot(hm, { k: 137, w: 'harga', w2: -0.05, nama: 'Harga menyusul', tepi: 5 });
    await R.diam({ k: 146, w: 1.2, label: 'halaman produk' }); await R.sorot(hm, { k: 146, w: 'harganya', w2: -0.02, nama: 'Harga menyusul', tepi: 5 });
  },
  // 15y. Pengganti butir 1–7 langkah 15: daftar Produk sebelum Tunik Salwa dan Rok Amira ada (digabung ke 15 lewat gabung15).
  s15y: async (R) => {
    const { page } = R, bpc = { css: 'main a, main button', t: /^Buat Produk Cepat/ }, krt = (t) => ({ ...J(t), naik: 'kartu' }); await page.evaluate(() => localStorage.setItem('tanpaSalwa', '1'));
    await R.buka('/admin/products'); await R.el('Duplikat', 40000); await R.jeda(800); await R.segmen('15y'); await cek(R, 'y1');
    await R.sorot([krt('Gamis Nadira'), krt('Gamis Nayra')], { k: 131, w: 'tiap', w2: -0.05, nama: 'produk PO baru', tepi: 0 });
    await R.gulir(krt('Gamis Nadira'), 380, { k: 132, w: 0.0, ms: 500 });
    await R.sorot({ t: 'Rp 195.000' }, { k: 132, w: 0.3, w2: 'yang', nama: 'harga', tepi: 5 });
    await R.sorot([{ t: 'Edit', n: 0, naik: 'tombol' }, { t: 'Edit', n: 1, naik: 'tombol' }], { k: 133, w: 'mengisi', w2: -0.05, nama: 'Edit satu per satu', tepi: 1 });
    await R.gulir(0, 0, { k: 134, w: 0.0, ms: 500 });
    await R.sorot(bpc, { k: 134, w: 'buat', w2: -0.05, nama: 'Buat Produk Cepat', tepi: 2 });
    await R.diam({ k: 138, w: 0.1, label: 'daftar Produk' }); await page.evaluate(() => localStorage.removeItem('tanpaSalwa'));
  },
  /** (*) Tutup PO Tunik Salwa dan Rok Amira, di luar kamera. */
  siapTutup: async (R) => {
    for (const id of ['a18e207c-226a-4371-88ef-4825c79e5785', '6e1019c8-0104-4913-ab70-ac6ba4e68089']) {
      await R.buka(`/admin/orders/po/${id}`); await R.ketuk({ css: 'button', t: 'Tutup PO', n: 0 }); await R.foto('cek-tp1'); await R.teks(700); await R.ketuk(tb('Ya, Tutup PO')); await R.jeda(3000); await R.foto('cek-tp2');
    }
    await R.buka('/admin/preorder'); await R.ketuk(tb('Semua Merek')); await R.ketuk(tb('Closed PO')); await R.foto('cek-cl'); await R.teks(1200, 'main');
  },
  // 16. Atur Harga untuk yang ada pesanannya (k147–k164).
  s16: async (R) => {
    const { page } = R, kt = (t) => ({ t, naik: 'kartu' }), pl = { t: 'Pilih Semua', naik: 'tombol' };
    await R.buka('/admin/orders/po/a18e207c-226a-4371-88ef-4825c79e5785'); await R.el('Rekap Per Varian'); await R.segmen('16'); await cek(R, 'c0');
    await R.sorot({ t: 'Total Transaksi', naik: 1 }, { k: 147, w: 'mengisi', w2: 'untuk', nama: 'harga belum ada', tepi: 5 });
    await R.sorot([{ t: 'Total PCS', naik: 1 }, { t: 'Total Pelanggan', naik: 1 }], { k: 147, w: 'produk', w2: -0.05, nama: 'ada pesanannya', tepi: 5 });
    await R.buka('/admin/products'); await R.el('Duplikat', 40000); await R.jeda(800); await R.diam({ k: 148, w: 0.3, label: 'daftar Produk' });
    await R.klik(R.nav('PreOrder'), { k: 148, w: 'preorder,', nama: 'PreOrder', muat: async () => { await R.ketuk(tb('Semua Merek')); await R.ketuk(tb('Open PO')); } });
    await R.klik(tb('Closed PO'), { k: 148, w: 'closed', nama: 'Closed PO', muat: 'Tunik Salwa' }); await cek(R, 'c1');
    await R.sorot([{ t: /^3 pcs · 2 pembeli/ }, { t: /^1 pcs · 1 pembeli/ }], { k: 149, w: 'ada', w2: -0.02, nama: 'ada pesanannya', tepi: 5 });
    await R.sorot([kt('Tunik Salwa'), kt('Rok Amira')], { k: 150, w: 'tersaring', w2: -0.05, nama: 'produk yang ada pesanannya', tepi: 2 });
  },
  s16b: async (R) => {
    const { page } = R; await R.segmen('16', true); R.potong(9);
    const ck = (t) => ({ css: 'input[type=checkbox], [role=checkbox], button[aria-pressed], label, button[aria-label^="Pilih"]', dalam: kt2(t) }), sb = { css: 'button', t: /^Submit ke Produksi/, n: 0 };
    console.log(await (await R.el(kt2('Tunik Salwa'))).evaluate((e) => e.outerHTML.slice(0, 700)));
    await R.klik(ck('Tunik Salwa'), { k: 151, w: 'centang', nama: 'Tunik Salwa' }); await R.klik(ck('Rok Amira'), { k: 151, w: 'produknya,', nama: 'Rok Amira' }); await cek(R, 'c2');
    await R.klik(sb, { k: 151, w: 'submit', nama: 'Submit ke Produksi', muat: tb('Submit 2 Produk') }); await cek(R, 'c3');
    await R.sorot([{ t: /pcs → produksi$/, n: 0, naik: 2 }, { t: /pcs → produksi$/, n: -1, naik: 2 }], { k: 152, w: 'jumlah', w2: 'lalu', nama: 'jumlah pcs', tepi: 3 });
  },
  // (*) Submit 2 Produk: hanya sekali.
  s16c: async (R) => {
    const { page } = R; await R.segmen('16', true); R.potong(13);
    await R.klik(tb('Submit 2 Produk'), { k: 152, w: 'Submit', nama: 'Submit 2 Produk', muat: async () => { await page.waitForFunction(() => !/Yang akan terjadi|Mengirim/.test(document.body.innerText), null, { timeout: 40000 }); } }); await cek(R, 'c4'); await R.teks(900);
  },
  s16d: async (R) => {
    const { page } = R, hj = { t: /^Harga Jual Belum Diisi/, naik: 'tombol' }; await R.segmen('16', true); R.potong(14); await R.buka('/admin/preorder?tab=po'); await R.ketuk(tb('Semua Merek')); await R.ketuk(tb('Closed PO')); await R.jeda(1500);
    await R.klik(tb('Produksi'), { k: 153, w: 'Produksi,', nama: 'Produksi', muat: async () => { await R.el('Tunik Salwa', 20000); await page.evaluate(() => scrollTo(0, 0)); } }); await cek(R, 'c5'); await R.teks(1300, 'main');
    await R.klik(hj, { k: 153, w: 'Jual', nama: 'Harga Jual Belum Diisi' }); await cek(R, 'c6');
    await R.sorot([kt2('Tunik Salwa'), kt2('Rok Amira')], { k: 154, w: 'langsung', w2: -0.05, nama: 'harga masih kosong', tepi: 2 });
  },
  s16e: async (R) => {
    const { page } = R; await R.segmen('16', true); R.potong(17);
    await R.klik(kt2('Tunik Salwa'), { k: 155, w: 'Buka', nama: 'buka Tunik Salwa', muat: async () => { await R.el(tb('Atur Harga'), 30000); await R.jeda(1500); } }); await cek(R, 'd1'); await R.teks(1500, 'main');
  },
  s16f: async (R) => {
    const { page } = R; await R.segmen('16', true); R.potong(18);
    await R.klik(tb('Atur Harga'), { k: 155, w: 'Atur', nama: 'Atur Harga', muat: async () => { await R.jeda(1500); } }); await cek(R, 'd2'); await R.teks(2500);
  },
  s16g: async (R) => {
    const { page } = R, f = (t) => ({ css: `input[aria-label="${t}"]` }), brs = (t) => ({ ...f('Harga dasar ' + t), naik: 4 }); await R.segmen('16', true); R.potong(19);
    await R.sorot([{ t: '2 pcs', n: -1 }, { t: '1 pcs', n: -1 }], { k: 156, w: 'varian', w2: -0.05, nama: 'varian yang dipesan', tepi: 6 });
    await R.klik({ ...f('Harga dasar M'), naik: 1 }, { k: 157, w: 'dasar', nama: 'Harga dasar M' }); await R.ketik('165000', { k: 157, w: 'dasar' });
    await R.klik({ ...f('Harga dasar XL'), naik: 1 }, { k: 157, w: 'boleh', nama: 'Harga dasar XL' }); await R.ketik('170000', { k: 157, w: 'boleh' });
    await R.klik({ ...f('Harga tambahan XL'), naik: 1 }, { k: 158, w: 'kolom', nama: 'Tambahan XL' }); await R.ketik('10000', { k: 158, w: 'kolom' }); await cek(R, 'd3');
  },
  // (*) Simpan harga Tunik Salwa: hanya sekali.
  s16h: async (R) => {
    const { page } = R; await R.segmen('16', true); R.potong(26);
    await R.klik(tb('Simpan', -1), { k: 159, w: 'Simpan.', nama: 'Simpan', muat: async () => { await page.waitForFunction(() => !document.querySelector('input[aria-label="Harga dasar M"]'), null, { timeout: 40000 }); await R.jeda(700); } }); await cek(R, 'd4'); await R.teks(3200, 'body');
  },
  // 16 lanjutan: harga di Keep pelanggan, produk berikutnya, lewat Edit (k160–k164).
  s16i: async (R) => {
    const { page } = R; await R.segmen('16', true); R.potong(27);
    fs.copyFileSync(path.join(process.env.REEL, 'cek-d4.png'), path.join(process.env.REEL, '16/027a.png')); R.tambah({ jenis: 'sorot', k: 159, w: 'Pesanan', w2: -0.05, label: 'pesanan ikut terisi', kotak: { x: 14, y: 151, w: 362, h: 45 }, gambar: '027a.png' });
    await R.buka('/admin/orders/keranjang/d151e9b5-cab0-4268-a78a-e3772c3551b1'); await R.el('Rp 148.500', 20000); await R.jeda(1500); await R.diam({ k: 160, w: 0.1, label: 'Keep Wulan' }); await cek(R, 'e1');
    await R.sorot({ t: 'Reseller', n: 0 }, { k: 160, w: 'tiap', w2: 'dihitung', nama: 'level pelanggan', tepi: 5 });
    await R.sorot({ t: 'Rp 148.500', n: 0, naik: 2 }, { k: 160, w: 'dihitung', w2: -0.05, nama: 'diskon dihitung otomatis', tepi: 5 });
  },
  s16j: async (R) => {
    const { page } = R; await R.segmen('16', true); R.potong(31);
    await R.buka('/admin/preorder?tab=produksi&sub=dalam-produksi'); await R.ketuk(tb('Semua Merek')); await R.el(kt2('Rok Amira'), 20000); await R.ketuk({ t: /^Harga Jual Belum Diisi/, naik: 'tombol' }); await R.jeda(1500);
    await R.diam({ k: 161, w: 0.1, label: 'tinggal Rok Amira' }); await cek(R, 'e2');
    await R.sorot([kt2('Rok Amira')], { k: 161, w: 'berikutnya', w2: -0.05, nama: 'produk berikutnya', tepi: 2 });
    await R.sorot({ t: /^Harga Jual Belum Diisi/, naik: 'tombol' }, { k: 162, w: 'Produk', w2: -0.05, nama: 'hanya yang ada pesanannya', tepi: 3 });
  },
  s16k: async (R) => {
    const { page } = R; await R.segmen('16', true); R.potong(34);
    await R.buka('/admin/products'); await R.el('Duplikat', 40000); await R.jeda(1200); await R.diam({ k: 163, w: 0.1, label: 'daftar Produk' }); await cek(R, 'e3');
    await R.klik({ t: 'Edit', n: 0, naik: 'tombol' }, { k: 163, w: 'edit.', nama: 'Edit', muat: async () => { await R.el(buka); await R.jeda(2500); } }); console.log(page.url()); await R.foto('cek-e4'); await R.teks(500, 'main');
  },
  s16l: async (R) => {
    const { page } = R, b = { ...K('Berat'), n: 0 }; await R.buka('/admin/products'); await R.el('Duplikat', 40000); await R.jeda(1200); for (const n of ['004', '034']) await R.foto(`../reel/16/${n}`);
    await R.buka(NADIRA); await R.el(buka); await R.jeda(2500); await R.segmen('16', true); R.potong(36);
    await R.klik(tab('Berat'), { k: 164, w: 'beratnya', nama: 'Berat', muat: async () => { await R.jeda(700); } }); await cek(R, 'f1');
    await R.sorot({ t: /^Berat \(gram\)/i, naik: 'kartu' }, { k: 164, w: 'ongkirnya', w2: -0.05, nama: 'berat', tepi: 3 });
  },
  // 17. Perpanjang PO dan penutup (k165–k173). s17b menyimpan (*).
  s17: async (R) => {
    const { page } = R; await R.buka('/admin/products'); await R.el('Duplikat', 40000); await R.jeda(1200); await R.segmen('17');
    await R.sorot({ ...J('Gamis Nadira'), naik: 'kartu' }, { k: 165, w: 'PO-nya', w2: -0.05, nama: 'Gamis Nadira', tepi: 0 });
    await R.klik({ t: 'Edit', n: 0, naik: 'tombol' }, { k: 166, w: 'edit,', nama: 'Edit', muat: async () => { await R.el(buka); await R.jeda(2500); await keY(R, tutup, 420); } });
    await R.klik(tutup, { k: 166, w: 'Tutup', nama: 'Tutup PO', muat: () => kalender(R, 2027, 1) });
    await R.klik(tgl(12), { k: 166, w: 'PO,', nama: '12 Januari', muat: pilihTgl(R, tutup, '2027-01-12') }); await cek(R, 'f2');
  },
  // (*) Simpan perpanjangan Gamis Nadira.
  s17b: async (R) => {
    const { page } = R; if (!/ab5bc40d/.test(page.url())) throw new Error('bukan Gamis Nadira'); await R.segmen('17', true); R.potong(6);
    await R.klik({ css: 'button', t: 'Simpan' }, { k: 166, w: 'simpan.', nama: 'Simpan', muat: async () => { await page.waitForFunction(() => /Perubahan tersimpan pukul/.test(document.body.innerText), null, { timeout: 30000 }); await R.jeda(600); } }); await cek(R, 'f3');
  },
  // Di luar kamera (*): PO Gamis Nadira ditutup supaya tombol Buka PO Lagi bisa ditunjukkan.
  siapNadira: async (R) => {
    await R.buka('/admin/orders/po/ab5bc40d-0cad-43aa-bcf6-1a116618d8e0'); await R.ketuk({ css: 'button', t: 'Tutup PO', n: 0 }); await R.foto('cek-n1'); await R.teks(600); await R.ketuk(tb('Ya, Tutup PO')); await R.jeda(3000); await R.foto('cek-n2');
    await R.page.evaluate(() => localStorage.setItem('nadiraTutup', '1'));
  },
  s17c: async (R) => {
    const { page } = R, ln = { css: 'input[type=date]', n: 0 }, bl = tb('Buka PO Lagi'); await R.buka('/admin/products'); await R.el('Duplikat', 40000); await R.jeda(1200); await R.segmen('17', true); R.potong(7);
    await R.diam({ k: 167, w: 0.1, label: 'daftar Produk' });
    await R.klik({ t: /^Arsip/, naik: 'tombol', n: 0 }, { k: 167, w: 'Arsip.', nama: 'Arsip', muat: J('Gamis Nadira') });
    await R.klik({ css: 'main button', t: 'Closed PO' }, { k: 167, w: 3.35, nama: 'Closed PO', muat: async () => { await R.jeda(900); } }); await cek(R, 'g1');
    await R.klik(bl, { k: 168, w: 'Buka', nama: 'Buka PO Lagi', muat: ln }); await cek(R, 'g2');
    await R.klik(ln, { k: 168, w: 'isi', nama: 'Deadline PO baru', muat: () => kalender(R, 2027, 1) });
    await R.klik(tgl(12), { k: 168, w: 'baru.', nama: '12 Januari', muat: pilihTgl(R, ln, '2027-01-12') }); await cek(R, 'g3');
    await R.sorot(tb('Buka PO Lagi', -1), { k: 169, w: 'tidak', w2: -0.05, nama: 'tidak bisa dibuka lagi', tepi: 3 });
  },
  // Di luar kamera (*): Gamis Nadira dibuka lagi (kembali Open PO), lalu adegan penutup.
  s17d: async (R) => {
    const { page } = R; await R.ketuk(tb('Buka PO Lagi', -1)); await page.waitForFunction(() => !/Deadline PO baru/.test(document.body.innerText), null, { timeout: 30000 }); await page.evaluate(() => localStorage.removeItem('nadiraTutup'));
  },
  s17e: async (R) => {
    const { page } = R; await R.buka('/admin/products'); await R.el('Duplikat', 40000); await R.jeda(1200); await R.segmen('17', true); R.potong(14); await cek(R, 'h1');
    await R.diam({ k: 170, w: 0.1, label: 'daftar Produk' });
    await R.sorot({ t: 'Edit', n: 0, naik: 'tombol' }, { k: 170, w: 'diperpanjang', w2: 'sebelum', nama: 'Edit', tepi: 3 });
    await R.sorot({ t: 'Open PO', n: 0 }, { k: 170, w: 'sebelum', w2: -0.05, nama: 'selama Open PO', tepi: 6 });
    await R.sorot({ ...J('Gamis Nadira'), naik: 'kartu' }, { k: 171, w: 'produk', w2: -0.05, nama: 'produk PreOrder', tepi: 0 });
    await R.klik(R.nav('PreOrder'), { k: 172, w: 'preorder.', nama: 'PreOrder', muat: async () => { await R.ketuk(tb('Semua Merek')); await R.ketuk(tb('Open PO')); await R.jeda(1500); } }); await cek(R, 'h2');
    await R.sorot({ ...J('Gamis Nadira'), naik: 'kartu' }, { k: 172, w: 3.0, w2: -0.02, nama: 'Gamis Nadira', tepi: 2 });
    await R.buka('/admin/products'); await R.el('Duplikat', 40000); await R.jeda(1200); await R.diam({ k: 173, w: 0.1, label: 'daftar Produk' });
    await R.sorot({ t: /^Tambah Produk v2/, naik: 'tombol' }, { k: 173, w: 'laptop', w2: 'Selamat', nama: 'Tambah Produk v2', tepi: 2 });
  },
  // 1. Pembuka (k1–k6).
  s01: async (R) => {
    const { page } = R, krt = { css: 'a[href*="/product/gamis-nadira"]', n: 0 }; await R.buka('/'); await R.jeda(3500); await (await R.el(krt)).evaluate((e) => e.scrollIntoView({ inline: 'center', block: 'center' })); await R.jeda(600); await keY(R, krt, 420); await R.segmen('01'); await cek(R, 'i1');
    await R.sorot(krt, { k: 1, w: 'PO', w2: -0.05, nama: 'PO baru', tepi: 0 });
    await R.buka('/admin/products/new'); await R.el(J('Tipe Produk'), 30000); await R.jeda(1500); await R.diam({ k: 2, w: 'dari', label: 'form' });
    await R.gulir(500, 0, { k: 2, w: 'form', ms: 900 });
    await R.buka(PRODUK); await R.jeda(3000); await R.diam({ k: 2, w: 'tampil', label: 'di toko' }); await cek(R, 'i2');
    await R.buka('/product/tunik-alesha'); await R.jeda(3000); await R.diam({ k: 3, w: 0.1, label: 'ready stock' }); await cek(R, 'i3');
    await R.gulir(260, 0, { k: 3, w: 'membuat', ms: 1000 });
    await R.buka('/admin/products/new'); await R.el(J('Tipe Produk'), 30000); await R.jeda(1500); await R.diam({ k: 4, w: 0.1, label: 'form' });
    await R.sorot([tab('General'), tab('Stok')], { k: 4, w: 'sama.', w2: 'sekarang', nama: 'form yang sama', tepi: -2 });
    await R.sorot(tb('Pre-order'), { k: 4, w: 'khusus', w2: -0.05, nama: 'khusus PO', tepi: 3 }); await cek(R, 'i4');
  },
  s01b: async (R) => {
    const { page } = R; await R.segmen('01', true); R.potong(12); await R.buka(PRODUK); await R.jeda(3000); await keY(R, 'TUTUP PO', 500); await R.diam({ k: 5, w: 0.1, label: 'Gamis Nadira' }); await cek(R, 'i5');
    await R.buka('/admin/products'); await R.el('Duplikat', 40000); await R.jeda(1200); await R.diam({ k: 6, w: 0.05, label: 'menu Produk' });
    await R.sorot(R.nav('Produk'), { k: 6, w: 'menu', w2: 'klik', nama: 'menu Produk', tepi: 0 });
    await R.klik({ css: 'main a, main button', t: 'Tambah Produk' }, { k: 6, w: 'Tambah', nama: 'Tambah Produk', muat: J('Tipe Produk') });
  },
};
