/**
 * Langkah rekam A06 (LAYAR=laptop, dijalankan reel.cjs). `sNN` = potongan langkah NN; s02–s12 di form v2 yang sama dari awal sampai Simpan.
 * k = nomor kalimat, w = kata di A06-waktu-kata.json (ejaan speech-to-text) atau detik. s12 menyimpan produk ke toko contoh: hanya sekali.
 */
const fs = require('fs'), path = require('path');
const FOTO = (n) => path.join(__dirname, 'aset/A06', `gamis-${n}.jpg`);
const T = { tempat: true };
const tab = (t) => ({ css: '[role=tab]', t }), btn = (t, n = 0) => ({ css: 'button', t, n }), aria = (a, n = 0) => ({ css: `[aria-label="${a}"]`, n }), kolom = (p, n = 0) => ({ css: `input[placeholder="${p}"]`, n });
const stok = (v) => aria(`Stok (pcs) ${v}`), harga = (v) => aria(`Harga Jual ${v}`), jual = (v) => aria(`Dijual: ${v}`);
/** Baris centang di "Bervariasi per varian?" (kartu berisi kotak centangnya). */
const centang = (t) => aria(t);
const isi = async (R, d, v) => { await (await R.el(d)).evaluate((e) => { e.focus(); e.select?.(); }); await R.page.keyboard.type(v); await R.jeda(120); };
/** Judul tabel tepat di bawah bilah atas, supaya 7 baris tabel terlihat. */
const keTabel = async (R) => { await (await R.el({ t: /^\d+ (dari 20 )?kombinasi$/ })).evaluate((e) => { const b = e.getBoundingClientRect(); scrollTo(0, scrollY + b.top + b.height / 2 - 95); }); await R.jeda(300); };
/** Tunggu pesan hitam di kanan bawah hilang sendiri. */
const sepi = (R) => R.page.waitForFunction(() => ![...document.querySelectorAll('.fixed')].some((e) => /supaya tersimpan|diurungkan|sel diisi|ditempel|disalin/i.test(e.innerText.replace(/\s+/g, ' '))), null, { timeout: 15000 }).catch(() => console.log('  pesan belum hilang'));
/** Lembar Excel tiruan: xl(R, (x, a) => x.pilih(...a), arg). Sel dicari dengan sel('A1'). */
const siapXl = async (R) => { await R.page.evaluate(fs.readFileSync(path.join(__dirname, 'excel-tiruan.js'), 'utf8')); await R.page.evaluate(() => window.__xl.tutup()); };
const xl = (R, nama, ...a) => R.page.evaluate(([n, a]) => window.__xl[n](...a), [nama, a]);
const sel = (a) => ({ css: `#lembar td[data-s=${a}]` });
/** Stok hasil hitungan gudang yang diketik di Excel: [baris lembar (0 = judul), angka]. */
const GUDANG = [[1, '12'], [2, '8'], [8, '9'], [14, '5']];
const ZAHIRA = '2ef1d86c-7385-43e3-81ae-c9c4876b4e11'; // produk hasil s12b di toko contoh
const EXCEL = 'Excel', ADMIN = 'contoh.kelolify.com/admin';
/** Kotak tabel (70% tinggi layar) terlihat utuh sampai baris paling bawahnya. */
const seluruhTabel = async (R) => { await R.page.evaluate(() => { const e = document.querySelector('main table').parentElement; e.scrollTop = 0; scrollTo(0, scrollY + e.getBoundingClientRect().bottom - 628); }); await R.jeda(300); };
const atas = (R, y = 0) => R.page.evaluate((y) => scrollTo(0, y), y);
/** Jendela pilih berkas laptop tidak ikut terpotret, jadi dibuat tiruannya: kisi foto contoh + tombol Buka. */
const jendela = async (R, nama) => R.page.evaluate((fs_) => {
  document.getElementById('berkas')?.remove();
  const d = document.createElement('div'); d.id = 'berkas';
  d.innerHTML = `<style>#berkas{position:fixed;inset:0;z-index:2147483647;background:rgba(0,0,0,.35);display:grid;place-items:center;font-family:Inter,Roboto,sans-serif;color:#222126}#berkas>div{width:720px;background:#fff;border-radius:12px;box-shadow:0 24px 60px rgba(0,0,0,.35);overflow:hidden}
    #berkas header{padding:14px 20px;font-weight:700;font-size:17px;border-bottom:1px solid #e6e5ea}#berkas main{display:grid;grid-template-columns:repeat(5,1fr);gap:12px;padding:18px 20px}#berkas figure{margin:0;padding:6px;border-radius:8px;text-align:center;font-size:13px;font-weight:600;border:2px solid transparent}
    #berkas i{display:block;aspect-ratio:1;border-radius:5px;background-size:cover;background-position:center;margin-bottom:6px}#berkas figure.ya{border-color:#2F6BDE;background:#E8F0FD}#berkas footer{display:flex;justify-content:flex-end;gap:10px;padding:12px 20px;border-top:1px solid #e6e5ea}
    #berkas button{border:1px solid #cfced6;background:#fff;border-radius:7px;font:600 15px Inter,sans-serif;padding:8px 22px;color:#222126}#berkas button.buka{background:#2F6BDE;color:#fff;border-color:#2F6BDE}</style>
    <div><header>Pilih foto</header><main></main><footer><button type="button">Batal</button><button type="button" class="buka">Buka</button></footer></div>`;
  for (const [n, u] of fs_) { const f = document.createElement('figure'); f.dataset.n = n; f.innerHTML = `<i style="background-image:url(${u})"></i>${n}`; f.addEventListener('click', () => f.classList.toggle('ya')); d.querySelector('main').appendChild(f); }
  document.body.appendChild(d);
}, nama.map((n) => [n, `data:image/jpeg;base64,${fs.readFileSync(FOTO(n)).toString('base64')}`]));
const SEMUA = ['empat-warna', 'black', 'navy', 'olive', 'mocca'];
const tutupJendela = (R) => R.page.evaluate(() => document.getElementById('berkas')?.remove());
const pemilih = async (R, picu) => { const p = R.page.waitForEvent('filechooser', { timeout: 15000 }); await picu(); return p; };

const L = module.exports = {
  /** Perbaikan di luar kamera: `JS` dijalankan sebagai isi fungsi (R, alat pencari). */
  coba: async (R) => { await eval(`(async()=>{${fs.readFileSync(process.env.JS, 'utf8')}})()`); await R.foto('sekarang'); },
  foto: async (R) => { await R.foto('sekarang'); await R.teks(2500, 'main'); },

  // 2. General.
  s02: async (R) => {
    const { page } = R; await R.buka('/admin/products/new-v2'); await atas(R); await R.jeda(500); await R.segmen('02');
    const rs = { css: 'main button', t: /^Ready Stok/ }, po = { css: 'main button', t: /^Pre-order/ };
    await R.sorot(tab('General'), { k: 13, w: 'general.', w2: 'sama', nama: 'General', tepi: -2 });
    await R.klik(rs, { k: 14, w: 'ready', nama: 'Ready Stok' });
    await R.klik(kolom('Contoh: Helga Bag'), { k: 15, w: 'nama', nama: 'Nama produk' });
    await R.ketik('Gamis Zahira', { k: 15, w: 'Gamis', per: .07 });
    await R.klik(kolom('Cari brand…'), { k: 16, w: 0.45, nama: 'Brand' });
    await R.ketik('Naura', { k: 16, w: 'ketik', per: .1 });
    await R.klik({ css: 'main button', t: /^Naura Daily/ }, { k: 16, w: 'pilih', nama: 'Naura Daily' });
    await R.gulir(kolom('Cari kategori…'), 300, { k: 17, w: -0.25, ms: 400 });
    await R.klik(kolom('Cari kategori…'), { k: 17, w: 'kategori', nama: 'Kategori' });
    await R.ketik('Gamis', { k: 17, w: 'jenis', per: .1 });
    await R.klik({ css: 'main button', t: /^Gamis/ }, { k: 17, w: 'gamis.', nama: 'Gamis' });
    const des = { css: 'main textarea', n: 0 };
    await R.gulir(des, 330, { k: 18, w: -0.25, ms: 400 });
    await R.klik(des, { k: 18, w: 'tulis', nama: 'Deskripsi' });
    const baris = ['Bahan crinkle premium, adem dan tidak menerawang.\n', 'Ukuran S, M, L, XL, dan XXL.\n', 'Cuci dengan air dingin, jangan pakai pemutih.'];
    for (const [i, w] of ['bahan,', 'ukuran,', 'cara'].entries()) { await page.keyboard.type(baris[i]); await R.diam({ k: 18, w, label: `deskripsi ${i + 1}`, ...T }); }
    await R.gulir(0, 0, { k: 19, w: 0.05, ms: 500 });
    await R.sorot(po, { k: 19, w: 'Tinggal', w2: -0.05, nama: 'Pre-order', tepi: 2 });
  },
  // 3. Variasi dan foto tiap warna.
  s03: async (R) => {
    const { page } = R, nm = (n) => kolom('Contoh: Warna, Ukuran, Bahan…', n);
    await R.buka; await R.segmen('03');
    await R.klik(tab('Variasi'), { k: 20, w: 'Variasi.', nama: 'Variasi' });
    await R.klik({ t: 'Tambah Grup Variasi', naik: 'tombol' }, { k: 20, w: 'Tambah', nama: 'Tambah Grup Variasi' });
    await (await R.el(nm(0))).click(); await R.ketik('Warna', { k: 20, w: 'tulis', per: .09 });
  },
  s03b: async (R) => {
    const { page } = R, op = (h, n = 0) => kolom(`Opsi ${h}`, n), nm = (n) => kolom('Contoh: Warna, Ukuran, Bahan…', n), tambahOpsi = (n) => ({ t: 'Tambah Opsi', naik: 'tombol', n });
    await R.segmen('03', true); R.potong(5);
    const isiOpsi = async (n, daftar, k) => {
      for (const [i, [v, w]] of daftar.entries()) { if (i) await R.ketuk(tambahOpsi(n)); await isi(R, op('ABCDEF'[i], n), v); await R.diam({ k, w, label: v, ...T }); }
    };
    await isiOpsi(0, [['Black', 'black,'], ['Navy', 'navy,'], ['Olive', 'olive,'], ['Mocca', 'mocha.']], 21);
    await R.gulir(0, 0, { k: 22, w: -0.3, ms: 350 });
    await R.klik({ t: 'Tambah Grup Variasi', naik: 'tombol' }, { k: 22, w: 'Tambah', nama: 'Tambah Grup Variasi' });
    await R.gulir(nm(1), 230, { k: 22, w: 'lagi', ms: 350 });
    await isi(R, nm(1), 'Ukuran'); await R.diam({ k: 22, w: 'ukuran.', label: 'Ukuran', ...T });
    // Grup 2 punya kolom opsinya sendiri; urutan n mengikuti grup.
    for (const [i, [v, w]] of [['S', 'S,'], ['M', 'M,'], ['L', 'L,'], ['XL', 'XL,'], ['XXL', 'XXL.']].entries()) {
      if (i) await (await R.el(tambahOpsi(1))).click(); await isi(R, op('ABCDE'[i], i < 4 ? 1 : 0), v); await R.diam({ k: 23, w, label: v, ...T });
    }
    await R.foto('intip-03'); 
  },
  s03c: async (R) => {
    const { page } = R; await R.segmen('03', true); R.potong(18);
    await R.gulir({ t: 'Gambar per opsi', n: 0 }, 200, { k: 24, w: 0.1, ms: 600 });
    await R.klik({ css: 'main button[role=switch]', n: 0 }, { k: 24, w: 'gambar', nama: 'Gambar per opsi' });
    await R.gulir({ t: 'Gambar per opsi', n: 0 }, 130, { k: 24, w: 'per', ms: 350 });
  },
  s03d: async (R) => {
    const { page } = R, kot = (n) => ({ css: 'main label[title="Upload gambar opsi"], main label[aria-label="Upload gambar opsi"]', n }); await R.segmen('03', true); R.potong(20);
    let c; const h = await R.el(kot(0));
    await R.klik(kot(0), { k: 25, w: 'kotak', nama: 'kotak foto', aksi: async () => { c = await pemilih(R, () => h.click()); await jendela(R, SEMUA); } });
    await R.klik({ css: '#berkas figure[data-n=black]' }, { k: 25, w: 'pilih', nama: 'foto black' });
    await R.klik({ css: '#berkas .buka' }, { k: 25, w: 'fotonya.', nama: 'Buka', aksi: async () => { await tutupJendela(R); await c.setFiles(FOTO('black')); await R.jeda(800); } });
    for (const [i, w] of ['navy', 'olive', 'mocca'].entries()) { const c2 = await pemilih(R, async () => { const a = await page.$$('main label[title="Upload gambar opsi"], main label[aria-label="Upload gambar opsi"]'); await a[i + 1].click(); }); await c2.setFiles(FOTO(w)); await R.jeda(700); }
    await R.diam({ k: 26, w: 0.0, label: 'empat foto', ...T });
    await R.sorot([kolom('Opsi A', 0), kolom('Opsi D', 0)], { k: 26, w: 'warna', w2: 'lima', nama: 'empat warna', tepi: 2 });
    await R.gulir({ t: /^Kombinasi yang dijual/i }, 180, { k: 26, w: 'lima', ms: 700 });
    await R.sorot({ t: /^Kombinasi yang dijual/i }, { k: 26, w: 'jadi', w2: -0.05, nama: '20 varian', tepi: 4 });
    await R.foto('intip-03');
  },
  // 4. Centang yang berbeda. Kartu tiap baris centang = induk #var-….
  s04: async (R) => {
    const { page } = R, baris = (id) => ({ css: `#var-${id}`, naik: 'kartu' }), cek = (id) => ({ css: `#var-${id}` });
    await atas(R); await R.jeda(300); await R.segmen('04');
    await R.klik(tab('Harga & Stok'), { k: 27, w: 'Harga', nama: 'Harga & Stok' });
    await R.gulir(cek('hpp'), 260, { k: 28, w: 0.0, ms: 400 });
    for (const [id, w, w2] of [['price', 'harga,', 'modal,'], ['hpp', 'modal,', 'diskon,'], ['discount', 'diskon,', 'berat,'], ['weight', 'berat,', 'dan'], ['stock', 'stok.', -0.02]]) await R.sorot(baris(id), { k: 28, w, w2, nama: id, tepi: 0 });
    await R.sorot(aria('Harga jual semua varian'), { k: 29, w: 'isi', w2: -0.05, nama: 'isian harga', tepi: 3 });
    await R.sorot(cek('price'), { k: 30, w: 'centang', w2: -0.05, nama: 'kotak centang', tepi: 5 });
    await R.klik(aria('Harga jual semua varian'), { k: 31, w: 'Harga', nama: 'Harga jual' });
    await R.ketik('185000', { k: 31, w: '185.000,', per: .12 });
    await R.klik(cek('price'), { k: 31, w: 'centang.', nama: 'centang harga jual' });
    await R.gulir({ t: '20 kombinasi' }, 95, { k: 32, w: -0.1, ms: 700 });
    await R.sorot([jual('Black / S'), harga('Black / S')], { k: 32, w: 'Satu', w2: -0.05, nama: 'satu baris', tepi: 2 });
    await R.sorot([harga('Black / S'), harga('Navy / S')], { k: 33, w: 'Kolom', w2: -0.05, nama: 'kolom Harga Jual', tepi: 1 });
    await R.gulir(cek('hpp'), 230, { k: 34, w: -0.25, ms: 500 });
    await R.klik(cek('hpp'), { k: 34, w: 'modal,', nama: 'centang modal' });
    await R.sorot(baris('discount'), { k: 34, w: 'diskon,', w2: 'diskon,', nama: 'baris diskon', tepi: 0 });
    await R.klik(cek('weight'), { k: 34, w: 'berat,', nama: 'centang berat' });
    await R.klik(cek('stock'), { k: 34, w: 'stok.', nama: 'centang stok' });
    await R.foto('intip-04');
  },
  s04b: async (R) => {
    const { page } = R, baris = (id) => ({ css: `#var-${id}`, naik: 'kartu' }), cek = (id) => ({ css: `#var-${id}` });
    await R.segmen('04', true); R.potong(22);
    const J = (t) => ({ css: 'main th, main [role=columnheader]', t: new RegExp(`^${t}`, 'i') });
    await R.gulir({ t: '20 kombinasi' }, 95, { k: 35, w: -0.1, ms: 600 });
    await R.sorot([J('Harga Jual'), J('Stok')], { k: 35, w: 'menambah', w2: -0.05, nama: 'judul kolom', tepi: 0 });
    await R.gulir(cek('discount'), 300, { k: 36, w: -0.25, ms: 500 });
    await R.klik({ css: 'button', t: '%', dalam: baris('discount') }, { k: 36, w: 'persen', nama: '%' });
    await R.sorot({ css: 'button', t: 'Rp', dalam: baris('discount') }, { k: 36, w: 'rupiah', w2: 'dulu', nama: 'Rp', tepi: 3 });
    await R.klik(cek('discount'), { k: 36, w: 'dicentang.', nama: 'centang diskon' });
    await R.gulir({ t: '20 kombinasi' }, 95, { k: 37, w: 0.4, ms: 700 });
    await R.sorot([aria('Diskon Reseller (%) Black / S'), aria('Diskon Agen (%) Navy / S')], { k: 37, w: 'angkanya', w2: -0.05, nama: 'kolom diskon', tepi: 1 });
    await R.sorot([J('Diskon Reseller'), J('Diskon Agen')], { k: 38, w: 'Kolom', w2: -0.05, nama: 'level mitra', tepi: 0 });
    await R.foto('intip-04');
    console.log(await page.evaluate(() => [...document.querySelectorAll('main [aria-label]')].map((e) => e.ariaLabel).filter((x) => /Black \/ S$/.test(x)).join(' | ')));
  },
  /** Kembalikan tabel ke keadaan sebelum langkah 5 (untuk merekam ulang langkah 5 dan 6). */
  ulang05: async (R) => {
    const { page } = R, v = () => page.evaluate(() => ['Harga Jual Black / XXL', 'Harga Jual Black / S', 'HPP Black / S'].map((a) => document.querySelector(`[aria-label="${a}"]`)?.value).join('|'));
    for (let i = 0; i < 60 && (await v()) !== '185.000|185.000|'; i++) { await (await R.el({ css: 'main button', t: 'Urungkan' })).click(); await R.jeda(60); }
    await R.ketuk({ css: 'main button', t: 'Isi otomatis' });
    for (const x of ['XL', 'XXL']) if (await page.$(`[aria-label="Tambahan ${x}"]`)) { await isi(R, aria(`Tambahan ${x}`), '0'); await page.keyboard.press('Backspace'); await page.keyboard.press('Tab'); }
    for (const i of [1, 2, 3]) if (await page.$(`[role=dialog] section:nth-of-type(${i}) [aria-label="Tambahan XL"]`)) { await (await R.el({ css: `[role=dialog] section:nth-of-type(${i}) button`, t: 'Ukuran', n: 1 })).click(); await R.jeda(120); }
    await R.ketuk({ css: '[role=dialog] button', t: 'Selesai' }); await (await R.el(aria('Kolom isi massal'))).selectOption({ label: 'Harga Jual' });
    console.log(await v()); await sepi(R);
  },
  // 5. Isi otomatis: harga, modal, berat.
  s05: async (R) => {
    const { page } = R, bg = (i, t, n = 0) => ({ css: `[role=dialog] section:nth-of-type(${i}) button`, t, n }), tb = (v, n) => aria(`Tambahan ${v}`, n), sel = { css: '[role=dialog] button', t: 'Selesai' };
    const io = { css: 'main button', t: 'Isi otomatis' };
    await page.addStyleTag({ content: '.fixed.inset-0{margin:0!important}' });
    await keTabel(R); await R.segmen('05');
    await R.klik(io, { k: 39, w: 'Klik', nama: 'Isi otomatis' });
    await R.sorot(bg(1, 'Ukuran', 1), { k: 40, w: 'ukuran', w2: -0.05, nama: 'tambahan per Ukuran', tepi: 3 });
    await R.sorot(aria('Harga Jual dasar'), { k: 41, w: 'Harga', w2: '185.000.', nama: 'harga dasar', tepi: 2 });
    await R.klik(bg(1, 'Ukuran', 1), { k: 41, w: 'ukuran.', nama: 'Ukuran' });
    await isi(R, tb('XL', 0), '10000'); await R.diam({ k: 42, w: '10.000', label: 'XL', ...T });
    await isi(R, tb('XXL', 0), '20000'); await R.diam({ k: 42, w: '20.000.', label: 'XXL', ...T });
    await R.sorot([tb('S', 0), tb('L', 0)], { k: 43, w: 'Ukuran', w2: -0.05, nama: 'ukuran lain', tepi: 3 });
    await R.gulir(aria('Harga Modal dasar'), 250, { k: 44, w: 0.0, ms: 600 });
    await R.klik(aria('Harga Modal dasar'), { k: 44, w: 'Dasarnya', nama: 'modal dasar' });
    await R.ketik('120000', { k: 44, w: '120.000,', per: .12 });
    await R.klik(bg(2, 'Ukuran', 1), { k: 44, w: 'ukuran', nama: 'Ukuran' });
    await isi(R, tb('XL', 1), '6000'); await R.diam({ k: 45, w: '6.000', label: 'XL', ...T });
    await isi(R, tb('XXL', 1), '12000'); await R.diam({ k: 45, w: '12.000.', label: 'XXL', ...T });
    await R.gulir(aria('Berat dasar'), 250, { k: 46, w: 0.0, ms: 600 });
    await R.klik(aria('Berat dasar'), { k: 46, w: 'Dasarnya', nama: 'berat dasar' });
    await R.ketik('500', { k: 46, w: '500', per: .12 });
    await R.klik(bg(3, 'Ukuran', 1), { k: 46, w: 'gram.', nama: 'Ukuran' });
    await isi(R, tb('XL', 2), '50'); await R.diam({ k: 47, w: '50', label: 'XL', ...T });
    await isi(R, tb('XXL', 2), '100'); await R.diam({ k: 47, w: '100', label: 'XXL', ...T });
    await R.gulir(sel, 560, { k: 48, w: -0.35, ms: 300 });
    await R.klik(sel, { k: 48, w: 'selesai,', nama: 'Selesai' });
    await R.foto('intip-05');
    await R.sorot([harga('Black / S'), harga('Navy / S')], { k: 49, w: 'Harga,', w2: 'modal,', nama: 'harga', tepi: 1 });
    await R.sorot([aria('HPP Black / S'), aria('HPP Navy / S')], { k: 49, w: 'modal,', w2: 'dan', nama: 'modal', tepi: 1 });
    await R.sorot([aria('Berat (gram) Black / S'), aria('Berat (gram) Navy / S')], { k: 49, w: 'berat', w2: -0.05, nama: 'berat', tepi: 1 });
    await R.sorot(harga('Black / XL'), { k: 50, w: 'XL', w2: '195.000', nama: 'harga XL', tepi: 1 });
    await R.sorot(harga('Black / XXL'), { k: 50, w: 'XXL', w2: -0.05, nama: 'harga XXL', tepi: 1 });
    await R.klik(io, { k: 51, w: 'yang', nama: 'Isi otomatis' });
    await R.sorot(bg(1, 'Warna', 1), { k: 51, w: 'pilih', w2: -0.02, nama: 'Warna', tepi: 3 });
    const sa = { css: '[role=dialog] button', t: 'Salin aturan dari produk lain' };
    await R.gulir(sa, 560, { k: 52, w: 0.1, ms: 800 });
    await R.klik(sa, { k: 53, w: 'aturan', nama: 'Salin aturan dari produk lain', muat: { css: '[role=dialog] li', t: /^Gamis/ } });
    await R.sorot({ css: '[role=dialog] ul' }, { k: 53, w: 'pilih', w2: -0.02, nama: 'pilih produknya', tepi: 1 });
    await R.ketuk({ css: '[role=dialog] button', t: 'Batal' }); await R.ketuk(sel);
  },
  // 6. Filter + Terapkan ke semua.
  s06: async (R) => {
    const { page } = R, chip = (t) => ({ css: 'main button', t }), kol = aria('Kolom isi massal'), nilai = kolom('Nilai'), kosong = { css: 'main button', t: 'Isi yang kosong' }, timpa = { css: 'main button', t: 'Timpa semua' };
    const res = (v) => aria(`Diskon Reseller (%) ${v}`), age = (v) => aria(`Diskon Agen (%) ${v}`), hapus = { css: 'main button', t: 'Hapus saringan' };
    const pilih = (t) => async (h) => { await h.selectOption({ label: t }); };
    const angka = async (v, o) => { await (await R.el(nilai)).evaluate((e) => { e.focus(); e.select(); }); await R.ketik(v, o); };
    await keTabel(R); await R.segmen('06');
    await R.sorot([chip('Black'), chip('Mocca'), chip('S'), chip('XXL')], { k: 54, w: 'pakai', w2: 'filter.', nama: 'filter', tepi: 3 });
    await R.sorot([aria('Diskon Reseller (%) Black / S'), age('Navy / S')], { k: 54, w: 'coba', w2: -0.05, nama: 'kolom diskon', tepi: 1 });
    await R.sorot([aria('Dijual: Black / XXL'), aria('Berat (gram) Black / XXL')], { k: 55, w: 'khusus', w2: -0.05, nama: 'baris XXL', tepi: 0 });
    await R.klik(chip('XXL'), { k: 56, w: 'XXL', nama: 'XXL' });
    await R.sorot([jual('Black / XXL'), aria('Berat (gram) Mocca / XXL')], { k: 56, w: 'Tabelnya', w2: -0.05, nama: 'empat baris', tepi: 2 });
    await R.klik(kol, { k: 57, w: 'pilih', nama: 'pilih kolom', aksi: pilih('Diskon Reseller (%)') });
    await R.sorot(kol, { k: 57, w: 2.0, w2: -0.05, nama: 'diskon level pertama', tepi: 3 });
    await angka('5', { k: 58, w: 'lima,' });
    await R.klik(kosong, { k: 58, w: 'yang', nama: 'Isi yang kosong' });
    await R.sorot([res('Black / XXL'), res('Mocca / XXL')], { k: 59, w: 'Keempat', w2: -0.05, nama: 'terisi 5 persen', tepi: 2 });
    await R.klik(kol, { k: 60, w: 'kolom', nama: 'pilih kolom', aksi: pilih('Diskon Agen (%)') });
    await angka('8', { k: 60, w: 'delapan,' });
    await R.klik(kosong, { k: 60, w: 'klik', nama: 'Isi yang kosong' });
    await sepi(R); await R.klik(hapus, { k: 61, w: 'Hapus', nama: 'Hapus saringan' });
    await R.sorot(chip('Mocca'), { k: 62, w: 'warna', w2: 'mau', nama: 'Mocca', tepi: 3 });
    await R.klik(chip('Mocca'), { k: 63, w: 'Moka,', nama: 'Mocca' });
    await R.klik(kol, { k: 63, w: 'isi', nama: 'pilih kolom', aksi: pilih('Diskon Reseller (%)') });
    await angka('20', { k: 63, w: 'di', per: .12 });
    await R.klik(kosong, { k: 64, w: 'yang', nama: 'Isi yang kosong' });
    await R.sorot(timpa, { k: 64, w: 'jangan', w2: -0.02, nama: 'Timpa semua', tepi: 3 });
    await sepi(R); await R.diam({ k: 65, w: 0.0, label: 'pesan hilang', ...T });
    await R.sorot(res('Mocca / XXL'), { k: 65, w: 'ukuran', w2: -0.05, nama: 'tetap 5 persen', tepi: 2 });
    await R.sorot(timpa, { k: 66, w: 'Timpa', w2: -0.05, nama: 'Timpa semua', tepi: 3 });
    await R.sorot(chip('Mocca'), { k: 67, w: 'misalnya', w2: 'dengan', nama: 'Mocca', tepi: 3 });
    await R.klik(chip('XL'), { k: 67, w: 'XL', nama: 'XL' });
    await R.klik(chip('XXL'), { k: 67, w: 'XXL.', nama: 'XXL' });
    await R.klik(hapus, { k: 68, w: 'cari', nama: 'Hapus saringan' });
    await R.klik(aria('Cari varian'), { k: 68, w: 'Ketik', nama: 'Cari varian' });
    await R.ketik('Navy / L', { k: 68, w: 'kolom', per: .1 });
    await R.sorot([res('Navy / L'), age('Navy / L')], { k: 69, w: 'diskon', w2: -0.05, nama: 'diskon kosong', tepi: 2 });
    await isi(R, aria('Cari varian'), 'x'); await page.keyboard.press('Backspace'); await R.tenang(); await R.foto('intip-06');
  },
  /** Kosongkan stok lagi (untuk merekam ulang langkah 7). */
  ulang07: async (R) => {
    const v = () => R.page.evaluate(() => [...document.querySelectorAll('[aria-label^="Stok (pcs)"]')].map((e) => e.value).join(''));
    await (await R.el(stok('Black / S'))).click();
    for (let i = 0; i < 30 && (await v()); i++) { await R.page.keyboard.press('Control+z'); await R.jeda(80); }
    await (await R.el(stok('Olive / M'))).click(); await (await R.el(stok('Navy / M'))).click();
    console.log(`stok: "${await v()}"`); await R.page.evaluate(() => document.activeElement.blur()); await sepi(R);
  },
  // 7. Tarik ke bawah: stok.
  s07: async (R) => {
    const { page } = R, peg = aria('Tarik untuk mengisi ke bawah'), S = (v) => stok(v);
    const gulung = () => page.evaluate(() => { const e = document.querySelector('main table').parentElement; return [e.scrollTop, e.scrollHeight - e.clientHeight]; });
    await seluruhTabel(R); await R.segmen('07');
    await R.sorot([S('Black / S'), S('Olive / S')], { k: 70, w: 'tarik', w2: -0.05, nama: 'kolom stok', tepi: 1 });
    await R.klik(S('Black / S'), { k: 71, w: 'stok#2', nama: 'stok Black S' });
    await R.ketik('10', { k: 72, w: '10.', per: .15 });
    await R.sorot(peg, { k: 72, w: 'kotak', w2: -0.05, nama: 'kotak kecil', tepi: 5 });
    await R.seret(peg, S('Black / L'), { k: 73, w: 'Tahan', lama: 2.9, tahan: true, nama: 'tarik sampai L' });
    await page.mouse.up(); await R.diam({ k: 74, w: 'Lepas', label: 'lepas', ...T });
    await R.sorot([S('Black / S'), S('Black / L')], { k: 74, w: 'angka', w2: -0.05, nama: 'tersalin', tepi: 1 });
    await sepi(R); await R.diam({ k: 75, w: 0.0, label: 'pesan hilang', ...T });
    await R.klik(S('Black / XL'), { k: 75, w: 'XL,', nama: 'stok XL' });
    await R.ketik('6', { k: 75, w: 'enam' });
    await page.keyboard.press('Enter'); await R.diam({ k: 75, w: 'enter.', label: 'Enter', ...T });
    await R.sorot(S('Black / XXL'), { k: 76, w: 'turun', w2: 'Ketik', nama: 'turun ke XXL', tepi: 2 });
    await R.ketik('4', { k: 76, w: 'empat.' });
    await R.sorot([S('Black / S'), S('Black / XXL')], { k: 77, w: 'Stok', w2: 'Warna', nama: 'stok Black', tepi: 1 });
    await R.klik(S('Black / S'), { k: 78, w: 'stok', nama: 'stok Black S' });
    await R.klik(S('Black / XXL'), { k: 78, w: 'klik', nama: 'stok Black XXL', aksi: async (h) => h.click({ modifiers: ['Shift'] }) });
    await R.sorot([S('Black / S'), S('Black / XXL')], { k: 79, w: 'Lima', w2: -0.05, nama: 'lima sel', tepi: 1 });
    const b = await page.evaluate(() => document.querySelector('main table').parentElement.getBoundingClientRect().bottom);
    await R.seret(peg, S('Olive / S'), { k: 80, w: 'kotak', lama: .85, tahan: true, nama: 'tarik ke bawah', y: b - 8 });
    await R.ikut(async () => { const [a, m] = await gulung(); return a >= m - 1; }, { k: 80, w: 1.25, lama: 1.35 });
    await R.jeda(200); await page.mouse.up(); await R.diam({ k: 80, w: 2.75, label: 'lepas', ...T });
    await sepi(R); await R.diam({ k: 81, w: 0.3, label: 'pesan hilang', ...T });
    await R.sorot([S('Navy / S'), S('Navy / XXL')], { k: 81, w: 'stoknya', w2: 'navy,', nama: 'pola berulang', tepi: 1 });
    await R.gulir(S('Mocca / XXL'), 600, { k: 81, w: 'navy,', ms: 1100 });
    await page.keyboard.press('Control+z'); await R.jeda(200);
    await page.evaluate(() => { document.querySelector('main table').parentElement.scrollTop = 0; });
    await (await R.el(S('Black / S'))).click(); await (await R.el(S('Black / XXL'))).click({ modifiers: ['Shift'] }); await sepi(R);
    await R.diam({ k: 82, w: 0.0, label: 'dikosongkan lagi', ...T });
    await R.klik(peg, { k: 82, w: 'dua', nama: 'klik dua kali', aksi: (h) => h.dblclick() });
    await sepi(R); await R.diam({ k: 83, w: 0.0, label: 'pesan hilang', ...T });
    await R.sorot([S('Navy / S'), S('Olive / S')], { k: 83, w: 'Semua', w2: 'bawahnya', nama: 'terisi', tepi: 1 });
    await R.gulir(S('Mocca / XXL'), 600, { k: 83, w: 'bawahnya', ms: 800 });
    await R.gulir(S('Black / S'), 240, { k: 84, w: 0.05, ms: 600 });
    await R.sorot([harga('Black / S'), aria('Diskon Agen (%) Olive / S')], { k: 84, w: 'termasuk', w2: -0.05, nama: 'harga dan diskon', tepi: 1 });
    console.log(await page.evaluate(() => [...document.querySelectorAll('[aria-label^="Stok (pcs)"]')].map((e) => e.value).join(',')));
  },
  // 8. Salin tabel, isi di Excel.
  s08: async (R) => {
    const { page } = R, st = { css: 'main button', t: 'Salin tabel' }, te = { css: 'main button', t: 'Tempel dari Excel' };
    await siapXl(R); await page.evaluate(() => { document.activeElement.blur(); document.querySelector('main table').parentElement.scrollTop = 0; });
    await page.evaluate(() => { navigator.clipboard.writeText = async (t) => { window.__tsv = t; }; });
    await sepi(R); await keTabel(R); await R.segmen('08');
    await R.sorot([te, st], { k: 85, w: 'Bisa', w2: -0.05, nama: 'Tempel dari Excel dan Salin tabel', tepi: 3 });
    await R.klik(st, { k: 86, w: 'salin', nama: 'Salin tabel' });
    const T0 = await page.evaluate(() => window.__tsv.split(/\r?\n/).map((b) => b.split('\t'))); console.log(T0.length, JSON.stringify(T0.slice(0, 2)));
    fs.writeFileSync(path.join(process.env.REEL, 'tabel.json'), JSON.stringify(T0));
    const H = 'ABCDEFGHIJ', n = T0[0].length, akhir = H[n - 1];
    await sepi(R); await xl(R, 'buka', []); await xl(R, 'pilih', 3, 3); await R.diam({ k: 86, w: 'buka', label: 'Excel', situs: EXCEL });
    await R.klik(sel('A1'), { k: 87, w: 'sel', nama: 'sel A1', aksi: () => xl(R, 'pilih', 0, 0) });
    await xl(R, 'buka', T0); await xl(R, 'pilih', 0, 0, T0.length - 1, n - 1); await R.diam({ k: 87, w: 'V.', label: 'tertempel', ...T });
    await R.sorot([sel('A1'), sel(`${akhir}1`)], { k: 88, w: 'Judul', w2: 'warna,', nama: 'judul kolom', tepi: 1 });
    await R.sorot([sel('A2'), sel('A21')], { k: 88, w: 'warna,', w2: 'ukuran,', nama: 'warna', tepi: 1 });
    await R.sorot([sel('B2'), sel('B21')], { k: 88, w: 'ukuran,', w2: 'dan', nama: 'ukuran', tepi: 1 });
    await R.sorot([sel('C2'), sel(`${akhir}21`)], { k: 88, w: 'semua', w2: -0.05, nama: 'angka', tepi: 1 });
    await xl(R, 'pilih', 1, n - 1); await R.diam({ k: 89, w: 'bebas', label: 'pilih stok', ...T });
    await R.sorot([sel(`${akhir}2`), sel(`${akhir}21`)], { k: 89, w: 'mengisinya,', w2: -0.05, nama: 'kolom stok', tepi: 1 });
    for (const [i, w] of ['ganti', 'stoknya', 'sesuai', 'hitungan'].entries()) { await xl(R, 'isi', GUDANG[i][0], n - 1, GUDANG[i][1]); await xl(R, 'pilih', GUDANG[i][0], n - 1); await R.diam({ k: 90, w, label: `stok ${GUDANG[i][1]}`, ...T }); }
    await R.sorot([sel('A1'), sel(`${akhir}1`)], { k: 91, w: 'judul,', w2: 'nama', nama: 'baris judul', tepi: 1 });
    await xl(R, 'isi', 16, 0, 'Moka');
    await R.sorot([sel('A2'), sel('B21')], { k: 91, w: 'warna,', w2: -0.05, nama: 'nama warna dan ukuran', tepi: 1 });
    await R.diam({ k: 92, w: 0.1, label: 'nama', ...T });
    await R.sorot([sel('A2'), sel('B21')], { k: 92, w: 'dipakai', w2: -0.05, nama: 'nama pencocok', tepi: 1 });
    fs.writeFileSync(path.join(process.env.REEL, 'tempel.json'), JSON.stringify(await page.evaluate(() => window.__xl.d)));
  },
  // 9. Tempel dari Excel.
  s09: async (R) => {
    const { page } = R, D = JSON.parse(fs.readFileSync(path.join(process.env.REEL, 'tempel.json'), 'utf8')), n = D[0].length, akhir = 'ABCDEFGHIJ'[n - 1], tsv = D.map((b) => b.join('\t')).join('\n');
    const te = { css: 'main button', t: 'Tempel dari Excel' }, ko = aria('Tabel yang ditempel'), P = (re) => ({ css: '[role=dialog] p', t: re });
    await siapXl(R); await sepi(R); await keTabel(R); await xl(R, 'buka', D); await xl(R, 'pilih', 14, n - 1); await R.segmen('09');
    await R.seret(sel(`${akhir}21`), sel('A1'), { k: 93, w: 'blok', lama: 1.7, lurus: false, nama: 'blok tabel', tiap: (u) => xl(R, 'pilih', Math.round(20 * (1 - u)), Math.round((n - 1) * (1 - u)), 20, n - 1) });
    await xl(R, 'pilih', 0, 0, 20, n - 1, true); await R.diam({ k: 94, w: 'C', label: 'disalin', ...T });
    await xl(R, 'tutup'); await R.diam({ k: 95, w: 'Kembali', label: 'kembali', situs: ADMIN });
    await R.klik(te, { k: 95, w: 'Tempel', nama: 'Tempel dari Excel' });
    await R.klik(ko, { k: 96, w: 'kotaknya,', nama: 'kotak tempel' });
    await (await R.el(ko)).fill(tsv); await R.diam({ k: 96, w: 'V.', label: 'tertempel', ...T });
    await R.sorot(P(/baris cocok/), { k: 97, w: 'tertulis', w2: -0.05, nama: 'baris cocok', tepi: 3 });
    await R.sorot(P(/tidak ditemukan/), { k: 98, w: 'satu', w2: -0.05, nama: 'baris tidak ditemukan', tepi: 3 });
    await (await R.el(ko)).evaluate((e) => { const i = e.value.indexOf('Moka'); e.scrollTop = (e.scrollHeight / 21) * 13; e.focus(); e.setSelectionRange(i, i + 4); });
    await R.diam({ k: 99, w: 0.4, label: 'baris Moka', ...T });
    await R.ketik('Mocca', { k: 100, w: 'Betulkan', per: .13 });
    await R.sorot(P(/baris cocok/), { k: 100, w: '20', w2: -0.05, nama: '20 baris cocok', tepi: 3 });
    await R.klik({ css: '[role=dialog] button', t: 'Terapkan' }, { k: 101, w: 'Terapkan', nama: 'Terapkan' });
    await sepi(R); await R.diam({ k: 101, w: 1.45, label: 'pesan hilang', ...T });
    await R.sorot([stok('Black / S'), stok('Black / M')], { k: 101, w: 'stoknya', w2: -0.05, nama: 'stok baru', tepi: 1 });
    await R.sorot([harga('Black / S'), stok('Navy / S')], { k: 102, w: 'menghapus', w2: -0.05, nama: 'angka di tabel', tepi: 1 });
    // Daftar harga sendiri: urutan baris berbeda, hanya kolom yang perlu.
    const HJ = { S: 185000, M: 185000, L: 185000, XL: 195000, XXL: 205000 };
    const daftar = [['Warna', 'Ukuran', 'Harga'], ...Object.keys(HJ).flatMap((u) => ['Navy', 'Black', 'Mocca', 'Olive'].map((w) => [w, u, String(HJ[u])]))];
    await xl(R, 'buka', daftar, { nama: 'Daftar harga' }); await R.diam({ k: 103, w: 'daftar', label: 'daftar harga', situs: EXCEL });
    await R.sorot(sel('A1'), { k: 104, w: 'warna,', w2: 'ukuran,', nama: 'Warna', tepi: 2 });
    await R.sorot(sel('B1'), { k: 104, w: 'ukuran,', w2: 'dan', nama: 'Ukuran', tepi: 2 });
    await R.sorot(sel('C1'), { k: 104, w: 'judul', w2: -0.05, nama: 'Harga', tepi: 2 });
    await R.sorot([sel('A2'), sel('B21')], { k: 105, w: 'Urutan', w2: -0.05, nama: 'urutan bebas', tepi: 1 });
    await xl(R, 'tutup'); await (await R.el({ css: '#var-hpp' })).evaluate((e) => scrollTo(0, scrollY + e.getBoundingClientRect().top - 230)); await R.jeda(300);
    await R.diam({ k: 106, w: 0.05, label: 'daftar centang', situs: ADMIN });
    await R.sorot([{ css: '#var-price', naik: 'kartu' }, { css: '#var-stock', naik: 'kartu' }], { k: 106, w: 'dicentang', w2: -0.05, nama: 'daftar centang', tepi: 1 });
    const D2 = D.map((b) => [...b]); D2[16][0] = 'Mocca'; for (const [r, v] of [[1, '14'], [2, '9'], [3, '7'], [6, '11'], [7, '8']]) D2[r][n - 1] = v;
    await xl(R, 'buka', D2); await xl(R, 'pilih', 1, n - 1, 20, n - 1, true); await R.diam({ k: 107, w: 0.05, label: 'satu kolom', situs: EXCEL });
    await R.sorot([sel(`${akhir}2`), sel(`${akhir}21`)], { k: 107, w: 'satu', w2: -0.05, nama: 'satu kolom', tepi: 1 });
    await xl(R, 'tutup'); await keTabel(R); await R.diam({ k: 108, w: -0.12, label: 'kembali', situs: ADMIN });
    await R.klik(stok('Black / S'), { k: 108, w: 'sel', nama: 'stok Black S' });
    await (await R.el(stok('Black / S'))).evaluate((e, t) => { const d = new DataTransfer(); d.setData('text/plain', t); e.dispatchEvent(new ClipboardEvent('paste', { clipboardData: d, bubbles: true, cancelable: true })); }, D2.slice(1).map((b) => b[n - 1]).join('\n'));
    await R.diam({ k: 108, w: 'Ctrl+V.', label: 'tertempel', ...T });
    console.log(await page.evaluate(() => [...document.querySelectorAll('[aria-label^="Stok (pcs)"]')].map((e) => e.value).join(',')));
  },
  /** Isi lagi stok akhir langkah 9 (bila langkah 10 atau 11 direkam ulang). */
  stokAkhir: async (R) => {
    await (await R.el(stok('Black / S'))).click();
    await (await R.el(stok('Black / S'))).evaluate((e, t) => { const d = new DataTransfer(); d.setData('text/plain', t); e.dispatchEvent(new ClipboardEvent('paste', { clipboardData: d, bubbles: true, cancelable: true })); }, '14,9,7,6,4,11,8,9,6,4,10,10,10,5,4,10,10,10,6,4'.replace(/,/g, '\n'));
    await R.page.evaluate(() => document.activeElement.blur()); await sepi(R);
  },
  // 10. Modal persen dan harga tambahan.
  s10: async (R) => {
    const { page } = R, kart = (id) => ({ css: `#var-${id}`, naik: 'kartu' }), kaki = { t: 'Harga tambahan bervariasi', naik: 'kartu' }, dm = aria('Diskon Modal (%) Black / XL'), bg = (t) => ({ css: 'button', t, dalam: kart('hpp') });
    const kombi = { t: /^\d+ (dari 20 )?kombinasi$/ };
    await siapXl(R); await sepi(R); await (await R.el(stok('Black / S'))).click(); await page.evaluate(() => document.activeElement.blur());
    await keTabel(R); await R.segmen('10');
    await R.gulir(kart('hpp'), 230, { k: 109, w: 0.05, ms: 600 });
    await R.sorot([kart('price'), kart('stock')], { k: 109, w: 'dua', w2: -0.05, nama: 'daftar centang', tepi: 1 });
    await R.sorot(kart('hpp'), { k: 110, w: 'modal', w2: 'supplier.', nama: 'baris modal', tepi: 0 });
    await R.klik(bg('% dari harga jual'), { k: 110, w: 'persen', nama: '% dari harga jual' });
    await R.gulir(kombi, 95, { k: 111, w: 0.05, ms: 700 });
    await R.sorot([jual('Black / XL'), harga('Black / XL')], { k: 111, w: 'Black', w2: '195.000,', nama: 'harga Black XL', tepi: 0 });
    await R.klik(dm, { k: 111, w: 'isi', nama: 'persen modal' });
    await (await R.el(dm)).evaluate((e) => e.select()); await R.ketik('30', { k: 111, w: '30%.', per: .15 });
    await page.keyboard.press('Enter'); await R.diam({ k: 112, w: 0.0, label: 'jadi rupiah', ...T });
    await R.sorot({ css: 'main td', t: /^(Rp ?)?136\.500$/ }, { k: 112, w: 'otomatis', w2: -0.05, nama: 'modal rupiah', tepi: 1 });
    await R.gulir(kart('hpp'), 230, { k: 113, w: 0.6, ms: 600 });
    await R.klik(bg('Rp'), { k: 113, w: 'rupiah', nama: 'Rp' });
    await R.gulir(kombi, 95, { k: 113, w: 2.6, ms: 450 });
    await isi(R, aria('HPP Black / XL'), '126000'); await page.keyboard.press('Tab');
    await page.evaluate(() => document.activeElement.blur()); await sepi(R); await R.diam({ k: 113, w: 3.08, label: 'angka semula', ...T });
    await R.sorot(aria('HPP Black / XL'), { k: 113, w: 3.12, w2: -0.02, nama: 'modal semula', tepi: 2 });
    await R.gulir(kart('hpp'), 230, { k: 114, w: 0.05, ms: 600 });
    await R.sorot(kaki, { k: 114, w: 'harga', w2: -0.05, nama: 'Harga tambahan bervariasi', tepi: 1 });
    await R.sorot({ t: /ditambahkan setelah diskon/ }, { k: 115, w: 'jadi', w2: -0.05, nama: 'ditambahkan setelah diskon', tepi: 4 });
    await R.sorot({ css: 'input[type=checkbox]', dalam: kaki }, { k: 116, w: 'dicentang,', w2: 'muncul', nama: 'kotak centang', tepi: 5 });
    await R.sorot([kart('price'), kart('stock')], { k: 116, w: 'kolom', w2: -0.05, nama: 'kolom di tabel', tepi: 1 });
    await R.sorot(kaki, { k: 117, w: 'tidak', w2: -0.05, nama: 'tidak dipakai', tepi: 1 });
    console.log(await page.evaluate(() => [...document.querySelectorAll('[aria-label^="HPP "]')].map((e) => e.value).join(',')));
  },
  // 11. Periksa sebelum disimpan.
  s11: async (R) => {
    const { page } = R, kombi = { t: /^\d+ (dari 20 )?kombinasi$/ }, si = { t: /^Status isian$/i, naik: 'kartu' }, pr = { t: /^Periksa$/i, naik: 'kartu' }, chip = { css: 'main button', t: 'Stok (pcs)' };
    const st = () => page.evaluate(() => [...document.querySelectorAll('[aria-label^="Stok (pcs)"]')].map((e) => e.value));
    await sepi(R); await (await R.el({ css: '#var-hpp', naik: 'kartu' })).evaluate((e) => scrollTo(0, scrollY + e.getBoundingClientRect().top - 205)); await R.jeda(300);
    await R.segmen('11');
    await R.gulir(si, 180, { k: 118, w: 'cek', ms: 600 });
    await R.sorot(si, { k: 118, w: 'status', w2: -0.05, nama: 'Status isian', tepi: 1 });
    await R.sorot(si, { k: 119, w: 'terisi', w2: -0.05, nama: '20 dari 20', tepi: 1 });
    const awal = await st(); await R.gulir(kombi, 95, { k: 120, w: 0.05, ms: 700 });
    for (const v of ['Olive / XL', 'Mocca / M']) { const h = await R.el(stok(v)); await h.evaluate((e) => { e.focus({ preventScroll: true }); e.select(); }); await page.keyboard.press('Backspace'); await R.jeda(80); }
    await page.evaluate(() => { document.activeElement.blur(); document.querySelector('main table').parentElement.scrollTop = 0; }); await keTabel(R);
    await R.diam({ k: 120, w: 0.9, label: 'dua stok kosong', ...T });
    await R.klik(chip, { k: 120, w: 'nama', nama: 'Stok (pcs)' });
    await R.sorot([{ t: /^Hanya yang kosong$/i }, chip], { k: 120, w: '"Hanya', w2: -0.05, nama: 'Hanya yang kosong', tepi: 5 });
    await R.sorot([jual('Olive / XL'), stok('Mocca / M')], { k: 121, w: 'baris', w2: -0.05, nama: 'baris kosong', tepi: 1 });
    await R.ketuk({ css: 'main button', t: 'Hapus saringan' }); await (await R.el(stok('Black / S'))).click();
    for (let i = 0; i < 10 && (await st()).join() !== awal.join(); i++) { await page.keyboard.press('Control+z'); await R.jeda(120); }
    console.log((await st()).join()); await page.evaluate(() => { document.activeElement.blur(); document.querySelector('main table').parentElement.scrollTop = 0; }); await sepi(R); await keTabel(R);
    await R.diam({ k: 122, w: 0.0, label: 'terisi semua', ...T });
    const hl = harga('Black / L');
    await R.klik(hl, { k: 122, w: 'Misalnya', nama: 'harga Black L' });
    await (await R.el(hl)).evaluate((e) => e.select()); await R.ketik('18500', { k: 122, w: '185.000', per: .2 });
    await page.keyboard.press('Enter'); await R.jeda(400); await R.diam({ k: 122, w: 'nol.', label: 'Enter', ...T });
    await R.sorot(hl, { k: 123, w: 'Selnya', w2: 'berwarna', nama: 'sel kuning', tepi: 2 });
    await R.gulir(pr, 200, { k: 123, w: 1.85, ms: 600 });
    await R.sorot(pr, { k: 123, w: 'peringatan', w2: -0.05, nama: 'Periksa', tepi: 1 });
    await R.gulir(kombi, 95, { k: 124, w: 0.3, ms: 700 });
    await R.klik({ css: 'main button', t: 'Urungkan' }, { k: 124, w: 'Urungkan', nama: 'Urungkan' });
    for (let i = 0; i < 6 && (await (await R.el(hl)).inputValue()) !== '185.000'; i++) await R.ketuk({ css: 'main button', t: 'Urungkan' });
    await sepi(R); await keTabel(R); await R.diam({ k: 124, w: 2.95, label: 'kembali 185.000', ...T });
    await R.sorot(hl, { k: 124, w: 'mengembalikannya.', w2: -0.02, nama: 'harga kembali', tepi: 2 });
    await R.sorot([jual('Black / S'), jual('Navy / M')], { k: 125, w: 'varian', w2: 'dijual?', nama: 'kolom centang', tepi: 5 });
    await R.klik(jual('Navy / M'), { k: 125, w: 'centang', nama: 'centang Navy M' });
    await R.foto('intip-11'); await (await R.el(jual('Navy / M'))).click(); await R.tenang(); await sepi(R); await keTabel(R);
    await R.diam({ k: 126, w: 0.0, label: 'dicentang lagi', ...T });
    await R.klik({ css: 'main button', t: 'Pintasan' }, { k: 126, w: 'pintasan', nama: 'Pintasan' });
    await R.sorot({ css: '[role=dialog] dl' }, { k: 126, w: 'semua', w2: -0.05, nama: 'daftar pintasan', tepi: 4 });
    await R.ketuk(aria('Tutup'));
    console.log(await page.evaluate(() => [...document.querySelectorAll('main [aria-label*="Dijual:"]')].filter((e) => e.checked).length), (await st()).join());
  },
  // 12. Foto.
  s12: async (R) => {
    const { page } = R, ta = { t: /^Tambah Foto/, naik: 'tombol' }, f = (n) => ({ css: `[data-photo-index="${n}"]` });
    await sepi(R); await keTabel(R); await R.segmen('12'); let c;
    await R.gulir(0, 0, { k: 127, w: 0.1, ms: 700 });
    await R.klik(tab('Foto'), { k: 127, w: 'foto.', nama: 'Foto', muat: { t: /^Tambah Foto/ } });
    await R.klik(ta, { k: 127, w: 'tambah', nama: 'Tambah Foto', aksi: async (h) => { c = await pemilih(R, () => h.click()); await jendela(R, SEMUA); } });
    await R.klik({ css: '#berkas figure[data-n=empat-warna]' }, { k: 127, w: 'pilih', nama: 'foto empat warna' });
    await R.klik({ css: '#berkas figure[data-n=black]' }, { k: 127, w: 'dari', nama: 'foto black' });
    await R.klik({ css: '#berkas .buka' }, { k: 127, w: 'laptop.', nama: 'Buka', muat: f(1), aksi: async () => { await tutupJendela(R); await c.setFiles(['empat-warna', 'black'].map(FOTO)); } });
    await R.sorot(f(0), { k: 128, w: 'pertama', w2: -0.05, nama: 'Cover', tepi: 3 });
    await R.foto('intip-12'); await R.teks(3000, 'main');
  },
  /** Buang foto produk yang sudah dipasang dan kembali ke tab Harga & Stok (untuk merekam langkah 1, 13, lalu 12). */
  ulang12: async (R) => {
    const { page } = R; await atas(R); await R.ketuk(tab('Foto'));
    for (let i = 0; i < 10; i++) { const b = await page.$('[data-photo-index="0"] button[aria-label^="Hapus"]'); if (!b) break; await b.click(); await R.jeda(200); }
    await R.teks(200, '[role=tabpanel]'); await R.ketuk(tab('Harga & Stok')); await keTabel(R);
  },
  // 1a. Pembuka: tabel yang sudah jadi (direkam sebelum Simpan).
  s01: async (R) => {
    const { page } = R, diskon = [aria('Diskon Reseller (%) Black / S'), aria('Diskon Agen (%) Navy / S')];
    await page.evaluate(() => { document.activeElement?.blur(); document.querySelector('main table').parentElement.scrollTop = 0; }); await sepi(R); await keTabel(R);
    await R.segmen('01');
    await R.sorot([harga('Black / S'), harga('Navy / S')], { k: 1, w: 'harganya', w2: -1.9, nama: 'kolom harga', tepi: 1 });
    await R.sorot(diskon, { k: 1, w: 'Diskonnya', w2: -0.05, nama: 'kolom diskon', tepi: 1 });
    await R.gulir(stok('Mocca / XXL'), 600, { k: 2, w: 'satu', ms: 1600 });
    await R.gulir(stok('Black / S'), 430, { k: 3, w: 0.0, ms: 700 });
    await R.sorot({ t: 'Tambah Produk (v2)' }, { k: 3, w: 'tambah', w2: -0.05, nama: 'Tambah Produk (v2)', tepi: 5 });
    await R.sorot([jual('Black / S'), stok('Navy / S')], { k: 4, w: 'tabel', w2: 'jadi', nama: 'tabel', tepi: 1 });
    await R.sorot([{ css: 'main button', t: 'Black' }, { css: 'main button', t: 'Mocca' }], { k: 5, w: 'empat', w2: 'dengan', nama: 'empat warna', tepi: 3 });
    await R.sorot([{ css: 'main button', t: 'S' }, { css: 'main button', t: 'XXL' }], { k: 5, w: 'lima', w2: -0.05, nama: 'lima ukuran', tepi: 3 });
    await R.sorot({ t: '20 kombinasi' }, { k: 6, w: '20', w2: 'dan', nama: '20 varian', tepi: 5 });
    await R.sorot([harga('Black / S'), harga('Black / XXL')], { k: 6, w: 'harganya', w2: -0.05, nama: 'harga tiap ukuran', tepi: 1 });
  },
  // 13. Ringkasan empat cara (direkam sebelum Simpan).
  s13: async (R) => {
    const { page } = R, B = (t) => ({ css: 'main button', t }), peg = aria('Tarik untuk mengisi ke bawah');
    await page.evaluate(() => { document.activeElement?.blur(); document.querySelector('main table').parentElement.scrollTop = 0; }); await sepi(R); await keTabel(R);
    await R.segmen('13');
    await R.sorot([jual('Black / S'), stok('Navy / S')], { k: 138, w: 'empat', w2: -0.05, nama: 'tabel', tepi: 1 });
    await R.klik(B('Isi otomatis'), { k: 139, w: 'otomatis', nama: 'Isi otomatis' });
    await R.sorot({ css: '[role=dialog] section' }, { k: 139, w: 'punya', w2: -0.05, nama: 'tambahan per ukuran', tepi: 3 });
    await R.ketuk({ css: '[role=dialog] button', t: 'Selesai' }); await sepi(R); await keTabel(R); await R.diam({ k: 140, w: 0.0, label: 'tabel', ...T });
    await R.sorot([B('Black'), B('Mocca'), B('S'), B('XXL')], { k: 140, w: 'kalau', w2: 'diisi', nama: 'filter', tepi: 3 });
    await R.klik(B('XXL'), { k: 140, w: 'ukuran', nama: 'XXL' });
    await R.sorot([jual('Black / XXL'), stok('Mocca / XXL')], { k: 140, w: 'warna', w2: -0.05, nama: 'empat baris', tepi: 1 });
    await R.ketuk(B('Hapus saringan')); await keTabel(R); await (await R.el(stok('Black / S'))).click(); await R.diam({ k: 141, w: 0.0, label: 'sel aktif', ...T });
    await R.seret(peg, stok('Black / XXL'), { k: 141, w: 'Tarik', lama: 1.4, tahan: true, nama: 'tarik ke bawah' });
    await page.keyboard.press('Escape'); await page.mouse.up(); await page.evaluate(() => document.activeElement?.blur()); await R.jeda(200);
    await R.diam({ k: 142, w: 0.0, label: 'tabel', ...T });
    await R.klik(B('Tempel dari Excel'), { k: 142, w: 'Excel', nama: 'Tempel dari Excel' });
    await R.sorot(aria('Tabel yang ditempel'), { k: 142, w: 'datanya', w2: -0.05, nama: 'kotak tempel', tepi: 3 });
    await R.ketuk({ css: '[role=dialog] button', t: 'Batal' }); await R.diam({ k: 143, w: 0.0, label: 'tabel', ...T });
    await R.sorot({ css: 'button', t: 'Simpan' }, { k: 143, w: 'satu', w2: 'dulu,', nama: 'Simpan', tepi: 3 });
    console.log(await page.evaluate(() => [...document.querySelectorAll('[aria-label^="Stok (pcs)"]')].map((e) => e.value).join(',')));
  },
  // 12b. (*) Simpan produk: hanya sekali. Potret selama mengunggah diambil berurutan, unggahannya diperlambat supaya sempat terpotret.
  s12b: async (R) => {
    const { page } = R, map = path.join(process.env.REEL, '12'), sp = { css: 'button', t: 'Simpan' };
    if (fs.existsSync(path.join(map, 'simpan.json'))) throw new Error('sudah pernah disimpan');
    await R.segmen('12', true);
    await page.route('**/storage/v1/object/**', async (r) => { if (r.request().method() !== 'GET') await new Promise((ok) => setTimeout(ok, 700)); await r.continue(); });
    const b = await R.kotak(sp), pot = []; await (await R.el(sp)).click(); fs.writeFileSync(path.join(map, 'simpan.json'), '{}');
    for (let i = 1; i < 70; i++) {
      const t = await page.evaluate(() => document.body.innerText), f = `simpan-${String(i).padStart(2, '0')}.png`;
      if (/Produk tersimpan/.test(t)) break;
      fs.writeFileSync(path.join(map, f), await page.screenshot({ type: 'png', caret: 'hide' })); pot.push(f); await R.jeda(250);
    }
    await page.unroute('**/storage/v1/object/**');
    fs.writeFileSync(path.join(map, 'simpan.json'), JSON.stringify({ kotak: b, pot }));
    R.tambah({ jenis: 'klik', k: 129, w: 'simpan', label: 'Simpan', kotak: b, gambar: pot[0] });
    await R.diam({ k: 130, w: 'muncul', label: 'tersimpan', ...T });
    console.log(R.dialog, page.url(), pot.length); await R.teks(3000, 'main');
  },
  // 12c. Potret unggahan, halaman toko, lalu Edit → Buka Form Tabel (v2). Tidak ada yang disimpan.
  s12c: async (R) => {
    const { page } = R, ops = (t) => ({ css: 'button', t }), hg = { t: /^Rp (185|205)\.000$/ }, TOKO = 'contoh.kelolify.com';
    await R.segmen('12', true); R.potong(10); const { pot } = JSON.parse(fs.readFileSync(path.join(process.env.REEL, '12/simpan.json'), 'utf8'));
    for (const [n, k, w] of [[5, 129, 1.15], [11, 129, 1.6], [16, 129, 2.05], [20, 129, 2.5], [25, 129, 2.95], [33, 129, 3.4], [41, 130, 0.0]]) R.tambah({ jenis: 'diam', k, w, label: `unggah ${n}`, ...T, gambar: pot[n - 1] });
    R.tambah({ jenis: 'diam', k: 130, w: 'muncul', label: 'tersimpan', ...T, gambar: '010.png' });
    await R.buka(`/admin/products/${ZAHIRA}/edit-v2`);
    R.tambah({ jenis: 'sorot', k: 130, w: '"Produk', w2: -0.05, label: 'Produk tersimpan', kotak: { x: 272, y: 113, w: 832, h: 36 } });
    await R.buka('/product/gamis-zahira'); await R.el('Gamis Zahira'); await R.jeda(3500); await R.diam({ k: 131, w: 0.65, label: 'halaman toko', situs: TOKO });
    await R.sorot({ t: 'Gamis Zahira' }, { k: 131, w: 'gamis', w2: -0.05, nama: 'Gamis Zahira', tepi: 5 });
    await R.klik(ops('S'), { k: 132, w: 'S,', nama: 'S' }); await R.sorot(hg, { k: 132, w: 'harganya', w2: -0.05, nama: 'harga S', tepi: 5 });
    await R.klik(ops('XXL'), { k: 133, w: 'XXL,', nama: 'XXL' }); await R.sorot(hg, { k: 133, w: 'harganya', w2: -0.05, nama: 'harga XXL', tepi: 5 });
    await R.sorot({ t: /^Stok tersedia/ }, { k: 134, w: 'Stoknya', w2: -0.05, nama: 'stok', tepi: 5 });
    await R.buka('/admin/products'); await R.ketuk({ css: 'main button', t: /^Ready Stock/ });
    const kt = { t: 'Gamis Zahira', naik: 'kartu', lebar: 500 }, ed = { css: `a[href="/admin/products/${ZAHIRA}/edit"]` };
    await (await R.el(ed)).evaluate((e) => scrollTo(0, scrollY + e.getBoundingClientRect().top - 470)); await R.diam({ k: 135, w: 0.05, label: 'daftar produk', situs: ADMIN });
    await R.sorot(kt, { k: 135, w: 'bisa', w2: -0.05, nama: 'Gamis Zahira', tepi: 1 });
    await R.klik(ed, { k: 136, w: 'edit', nama: 'Edit', muat: 'Buka Form Tabel (v2)' });
    const bt = { t: 'Buka Form Tabel (v2)', naik: 'tombol' };
    await R.tiruDialog('Buka Form Tabel (v2)', 'Perubahan yang belum disimpan di halaman ini TIDAK ikut pindah. Buka form v2 — tabel Harga & Stok?');
    await R.klik(bt, { k: 136, w: 'form', nama: 'Buka Form Tabel (v2)', muat: { css: '#tiruan p' } });
    await R.sorot({ css: '#tiruan p' }, { k: 137, w: 'Simpan', w2: 'form,', nama: 'peringatan pindah form', tepi: 4 });
    await R.klik({ css: '#tiruan button', t: 'Oke' }, { k: 137, w: 'supaya', nama: 'Oke', muat: { t: 'Edit Produk (v2)' } });
    await R.foto('intip-12');
  },
  // 1b. Halaman toko, lalu Dashboard → Produk → Tambah Produk v2.
  s01b: async (R) => {
    const { page } = R, v2 = { css: 'main a', t: /^Tambah Produk v2/ }, menu = { css: 'aside a, nav a', t: 'Produk' };
    await R.segmen('01', true); R.potong(12); const x = R.butir()[0]; x.situs = ADMIN;
    await R.buka('/product/gamis-zahira'); await R.el('Gamis Zahira'); await R.jeda(3500); await R.diam({ k: 7, w: 'sampai', label: 'halaman toko', situs: 'contoh.kelolify.com' });
    await R.sorot([{ t: 'Gamis Zahira' }, { t: /^Rp 185\.000$/ }], { k: 7, w: 'produknya', w2: -0.05, nama: 'produk jadi', tepi: 5 });
    await R.buka('/admin'); await R.diam({ k: 8, w: 0.6, label: 'Dashboard', situs: ADMIN });
    await R.klik(menu, { k: 9, w: 'produk', nama: 'Produk', muat: v2 });
    await R.klik(v2, { k: 10, w: 'Versi', nama: 'Tambah Produk v2', muat: tab('General') });
    await R.sorot([tab('General'), tab('Foto')], { k: 11, w: 'empat', w2: 'dari', nama: 'empat tab', tepi: -1 });
    await R.sorot(tab('General'), { k: 11, w: 'General', w2: 'sampai', nama: 'General', tepi: -1 });
    await R.sorot(tab('Foto'), { k: 11, w: 'Foto.', w2: -0.01, nama: 'Foto', tepi: -1 });
    await R.sorot(tab('Harga & Stok'), { k: 12, w: 'satu', w2: -0.05, nama: 'Harga & Stok', tepi: -1 });
  },
};
