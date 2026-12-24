/**
 * Langkah rekam A04 (dijalankan reel.cjs). `sNN` = potongan langkah NN, di form yang sama dari awal sampai Simpan. k = nomor kalimat, w = kata.
 * Klik bertanda (*) menyimpan data ke toko contoh (merek Naura Daily, produk Tunik Alesha) dan hanya dijalankan sekali.
 */
const fs = require('fs'), path = require('path');
const FOTO = (n) => path.join(__dirname, 'aset/A04', `${n}.jpg`);
const tab = (t) => ({ css: '[role=tab]', t });
const ya = (n = 0) => ({ t: 'Ya, beda per varian', naik: 'tombol', n }), tidak = (n = 0) => ({ t: 'Tidak, sama semua', naik: 'tombol', n });
const lanjut = (n = 0) => ({ t: 'Berikutnya', naik: 'tombol', n });
const kolom = (p, n = 0) => ({ css: `input[placeholder="${p}"]`, n });
const harga = kolom('189000');
const T = { tempat: true };
/** Judul kartu di form tampil huruf besar (CSS). */
const J = (t, n = 0) => ({ t: new RegExp(`^${t}`, 'i'), n }), K = (t, n = 0) => ({ ...J(t, n), naik: 'kartu' });
/** Kosongkan/pilih isi kolom di luar kamera supaya ketikan berikutnya menggantikannya. */
const pilih = async (R, d) => (await R.el(d)).evaluate((e) => { e.focus(); e.select(); });
const isi = async (R, d, v) => { await pilih(R, d); if (v === '') await R.page.keyboard.press('Backspace'); else await R.page.keyboard.type(v); await R.jeda(150); };
const lepas = (R) => R.page.evaluate(() => document.activeElement?.blur());
/** Pemilih foto HP tidak ikut terpotret, jadi dibuat tiruannya: lembar "Pilih foto" berisi foto contoh. */
const galeri = async (R, nama) => R.page.evaluate((fs_) => {
  document.getElementById('galeri')?.remove();
  const d = document.createElement('div'); d.id = 'galeri';
  d.innerHTML = `<style>#galeri{position:fixed;inset:0;z-index:2147483647;background:rgba(0,0,0,.5);font-family:Inter,Roboto,sans-serif}#galeri>div{position:absolute;left:0;right:0;bottom:0;background:#fff;border-radius:22px 22px 0 0;padding:20px 14px 40px;height:560px;box-sizing:border-box}
    #galeri header{display:flex;justify-content:space-between;align-items:center;padding:0 4px 14px}#galeri b{font-size:18px;color:#222126}#galeri header button{border:0;background:#222126;color:#fff;font:700 14px Inter,sans-serif;border-radius:18px;padding:9px 18px}
    #galeri main{display:grid;grid-template-columns:repeat(3,1fr);gap:6px}#galeri i{position:relative;display:block;aspect-ratio:1;border-radius:8px;background-size:cover;background-position:center}#galeri i.ya::after{content:"";position:absolute;inset:0;border:4px solid #2F6BDE;border-radius:8px}</style>
    <div><header><b>Pilih foto</b><button type="button">Selesai</button></header><main></main></div>`;
  for (const [n, u] of fs_) { const i = document.createElement('i'); i.dataset.n = n; i.style.backgroundImage = `url(${u})`; i.addEventListener('click', () => i.classList.toggle('ya')); d.querySelector('main').appendChild(i); }
  document.body.appendChild(d);
}, nama.map((n) => [n, `data:image/jpeg;base64,${fs.readFileSync(FOTO(n)).toString('base64')}`]));
const SEMUA = ['tunik-mocca', 'tunik-olive', 'tunik-black', 'tunik-detail', 'tunik-tiga-warna', 'tabel-ukuran', 'tunik-lengan'];
const tutupGaleri = (R) => R.page.evaluate(() => document.getElementById('galeri')?.remove());
/** Klik di kamera yang membuka pemilih foto: hasil = fungsi untuk memasukkan berkasnya. */
const bukaFoto = async (R, d, o) => { const p = R.page.waitForEvent('filechooser', { timeout: 15000 }); await R.klik(d, { ...o, muat: async () => { const c = await p; R.pemilih = c; await galeri(R, SEMUA); } }); return (n) => R.pemilih.setFiles([].concat(n).map(FOTO)); };
const cek = (R, n) => R.foto(`cek-${n}`);

/** Kotak "Yang dibayar pembeli" / "Modal & margin" dan baris di dalamnya. */
const yb = { ...J('Yang dibayar pembeli'), naik: 1 }, mm = { ...J('Modal & margin'), naik: 1 };
const brs = (t, n = 0, nama = false, dalam = yb) => ({ t: new RegExp(`^${t}`), n, dalam, ...(nama ? {} : { naik: t === 'Umum' || dalam !== yb ? 1 : 2 }) });
/** Baris varian di Ringkasan Harga. */
const brsR = (t) => ({ t: new RegExp(`^${t} ?×`), dalam: K('Ringkasan harga'), naik: 'tombol' });
const grup = (t, n = 0) => ({ css: 'main button, main label', t, n });

/** Tab Harga dikembalikan ke keadaan kosong (dipakai kalau langkah 6–9 direkam ulang). */
const ulangHarga = async (R) => {
  const ada = (re) => R.page.evaluate((r) => new RegExp(r, 'i').test(document.body.innerText), re);
  await R.ketuk(ya()); if (await ada('harga jual per varian · \\d/8')) await R.ketuk(grup('Warna'));
  if (await ada('kosong = 10% bawaan grup')) await R.ketuk(grup(/^Diskon bervariasi per varian/));
  for (let i = 0; i < 3; i++) if (!(await ada('harga jual per varian · 1/3'))) await R.ketuk({ t: 'Sebelumnya', naik: 'tombol' });
  for (let i = 0; i < 3; i++) { await isi(R, harga, ''); if (i < 2) await R.ketuk(lanjut()); }
  if (!(await ada('3 belum diisi'))) throw new Error('harga belum kosong');
  if (!(await ada('harga modal per varian'))) await R.ketuk(ya(1));
  if (await ada('harga modal per varian · \\d/3')) await R.ketuk(grup('Warna', 1));
  await R.ketuk(tidak(1)); await R.ketuk({ t: 'Harga langsung', naik: 'tombol' }); await isi(R, kolom('Harga pokok produksi'), ''); await R.ketuk({ t: 'Diskon Rp', naik: 'tombol' }); await isi(R, kolom('Cth: 20000'), ''); await R.ketuk({ t: 'Diskon %', naik: 'tombol' }); await isi(R, kolom('Cth: 30'), '');
  await R.ketuk(grup('Warna')); await R.ketuk(tidak()); await isi(R, kolom('Contoh: 189000'), '');
};

const PRODUK = '/product/tunik-alesha';
/** Tombol pilihan warna/ukuran di halaman produk toko. */
const opsi = (t) => ({ css: 'main button', t: new RegExp(`^${t}$`) });
/** Halaman produk toko: geser supaya fotonya dan pilihan warna sama-sama tampak, lalu klik Olive. */
const klikOlive = async (R, k) => { await R.gulir(opsi('Olive'), 640, { k, w: 0.0, ms: 600 }); await R.klik(opsi('Olive'), { k, w: 'Olive', nama: 'Olive' }); };

module.exports = {
  lihat: async (R) => { for (const [n, u] of process.env.LIHAT.split(',').map((x) => x.split('='))) { await R.buka(u); await R.foto(`lihat-${n}`); await R.teks(1800, 'main'); } },
  foto: async (R) => { await R.foto('sekarang'); await R.teks(3000, 'main'); },
  /** Lihat isi beberapa tab tanpa merekam: TAB=General,Harga … intip (kembali ke tab AKHIR). */
  intip: async (R) => { for (const t of (process.env.TAB || 'General,Variasi,Harga').split(',')) { await R.ketuk(tab(t)); await R.foto('intip-' + t); console.log(await R.page.evaluate(() => [...document.querySelectorAll('main input:not([type=file]),main textarea')].map((e) => `${e.placeholder}=${e.value}`).join(' | '))); } await R.ketuk(tab(process.env.AKHIR || 'Foto')); await R.page.evaluate(() => scrollTo(0, 0)); },
  buang: async (R) => { await R.buka('/admin/preorder'); await R.page.evaluate(() => { for (const k of Object.keys(localStorage)) if (/draft|draf/i.test(k)) localStorage.removeItem(k); }); },

  // 1. Dari beranda toko ke Tambah Produk (direkam sesudah produknya jadi, karena k3 memperlihatkan halamannya).
  s01: async (R) => {
    const { nav, btn } = R;
    await R.buka('/'); await R.ketuk({ t: /^Ready Stock/, naik: 'tombol' }); await R.page.evaluate(() => scrollTo(0, 0)); await R.jeda(400); await R.segmen('01');
    await R.sorot({ t: /^Ready Stock/, naik: 'tombol' }, { k: 1, w: 'ready,', w2: 'masuk', nama: 'Ready Stock', tepi: -2 });
    await R.gulir(700, 0, { k: 2, w: 'dari', ms: 1500 });
    await R.buka(PRODUK); await R.page.evaluate(() => scrollTo(0, 420)); await R.diam({ k: 3, w: 0.05, label: 'halaman produk' });
    await R.sorot([opsi('Mocca'), opsi('Black')], { k: 3, w: 'tiga', w2: 'dengan', nama: 'tiga warna', tepi: 5 });
    await R.sorot([opsi('M'), opsi('XL')], { k: 3, w: 'ukuran', w2: -0.05, nama: 'ukuran', tepi: 5 });
    await R.buka('/admin/account'); await R.diam({ k: 4, w: 0.05, label: 'admin' });
    await R.klik(nav('Produk'), { k: 4, w: 'Produk', nama: 'Produk', muat: 'Tambah Produk' });
    await R.klik({ css: 'main a, main button', t: 'Tambah Produk' }, { k: 5, w: 'Tambah', nama: 'Tambah Produk', muat: J('Tipe Produk') });
    await R.sorot([tab('General'), tab('Stok')], { k: 6, w: 'enam', w2: 'General', nama: 'enam tab', tepi: -2 });
    await R.gulir(tab('Foto'), -1, { k: 6, w: 'sampai', ms: 500 });
    await R.sorot(tab('Foto'), { k: 6, w: 3.0, w2: -0.02, nama: 'Foto', tepi: -2 });
    await R.gulir(tab('General'), -1, { k: 7, w: 'dari', ms: 600 });
  },
  // 2. General.
  s02: async (R) => {
    const { btn, kartu, page } = R; await R.segmen('02');
    const po = { t: 'Pre-order', naik: 'tombol' }, rs = { t: 'Ready Stok', naik: 'tombol' };
    await R.sorot(K('Tipe Produk'), { k: 8, w: 'Tipe', w2: -0.05, nama: 'Tipe Produk', tepi: 0 });
    await R.sorot(po, { k: 9, w: 0.1, w2: -0.1, nama: 'Pre-order', tepi: 2 });
    await R.sorot(rs, { k: 10, w: 0.1, w2: -0.1, nama: 'Ready Stok', tepi: 2 });
    await R.klik(rs, { k: 11, w: 'Ready', nama: 'Ready Stok' });
    await R.sorot(rs, { k: 12, w: 'tipenya', w2: 'disimpan', nama: 'Ready Stok', tepi: 2 });
    await R.klik(kolom('Contoh: Helga Bag'), { k: 13, w: 'nama', nama: 'Nama Produk' });
    await R.ketik('Tunik Alesha', { k: 13, w: 'Tunik', per: 0.085 });
    await R.klik(kolom('Cari brand…'), { k: 14, w: 'Brand,', nama: 'Brand' }); await cek(R, 'brand');
    await R.gulir(kolom('Cari brand…'), 300, { k: 14, w: 'mereknya', ms: 450 });
    await R.ketik('Naura Daily', { k: 15, w: 0.05, per: 0.08 }); await cek(R, 'brand2');
  },
  s02b: async (R) => {
    const { page } = R; await R.segmen('02', true);
    await R.klik({ t: /^Buat brand/, naik: 'tombol' }, { k: 15, w: 'Buat', nama: 'Buat brand', muat: async () => { for (let i = 0; i < 40 && (await page.evaluate(() => /Buat brand/.test(document.body.innerText))); i++) await R.jeda(250); } }); // (*)
    await cek(R, 'brand3');
  },
  s02c: async (R) => {
    const { page } = R; await R.segmen('02', true);
    await R.gulir(J('Kategori'), 260, { k: 16, w: 0.0, ms: 450 });
    await R.klik(kolom('Cari kategori…'), { k: 16, w: 'jenis', nama: 'Kategori' });
    await R.ketik('Tunik', { k: 16, w: 'contoh', per: 0.08 }); await cek(R, 'kategori');
  },
  s02d: async (R) => {
    const { page } = R; await R.segmen('02', true); R.potong(16);
    await R.klik({ t: /^Tunik( ?0)?$/, css: 'main button' }, { k: 16, w: 'Tunik.', nama: 'Tunik' });
    await R.klik(kolom('Cari segmen…'), { k: 17, w: 'Segmen', nama: 'Segmen' }); await cek(R, 'segmen');
  },
  s02e: async (R) => {
    const { page } = R; await R.segmen('02', true); R.potong(18);
    await R.ketik('Dewasa', { k: 17, w: 'misalnya', per: 0.08 }); await cek(R, 'segmen2');
  },
  s02f: async (R) => {
    const { page } = R; await R.segmen('02', true); R.potong(19);
    await R.klik({ t: /^Dewasa( ?0)?$/, css: 'main button' }, { k: 17, w: 'Dewasa', nama: 'Dewasa' });
    await R.sorot([K('Kategori'), K('Segmen')], { k: 18, w: 'Kategori', w2: 'kosong', nama: 'Kategori dan Segmen', tepi: 0 });
    await R.gulir(J('Deskripsi \\('), 230, { k: 19, w: 1.4, ms: 700 });
    await R.klik({ css: 'textarea' }, { k: 20, w: 'Deskripsi,', nama: 'Deskripsi' });
    await R.ketik('Bahan crinkle, adem dan tidak menerawang. Ukuran M, L, dan XL. Cuci dengan tangan, jangan diperas.', { k: 20, w: 'tulis', per: 0.032 });
    await R.sorot({ css: 'textarea' }, { k: 21, w: 'pelanggan', w2: -0.05, nama: 'Deskripsi', tepi: 3 });
    await lepas(R); await cek(R, 'akhir02');
  },
  // 3. Variasi: grup dan opsinya.
  s03: async (R) => {
    const { page } = R, tg = { t: 'Tambah Grup Variasi', naik: 'tombol' }, to = { t: 'Tambah Opsi', naik: 'tombol', n: -1 }, ng = kolom('Contoh: Warna, Ukuran, Bahan…', -1);
    await R.segmen('03');
    await R.klik(tab('Variasi'), { k: 22, w: 'Variasi.', nama: 'Variasi', muat: 'Belum ada variasi' });
    const kosong = { t: 'Belum ada variasi', naik: 'kartu' };
    await R.sorot(kosong, { k: 22, w: 'pilihan', w2: -0.05, nama: 'Variasi', tepi: 0 });
    await R.sorot(tab('Variasi'), { k: 23, w: 'Tab', w2: -0.05, nama: 'Variasi', tepi: -2 });
    await R.sorot(tg, { k: 24, w: 'Cukup', w2: -0.05, nama: 'Tambah Grup Variasi', tepi: 2 });
    await R.sorot({ t: 'Tambah grup seperti Warna, Ukuran, atau Bahan' }, { k: 25, w: 'warna', w2: 'ukuran', nama: 'Warna dan Ukuran', tepi: 5 });
    await R.sorot({ t: '0/3 grup' }, { k: 26, w: 'paling', w2: -0.05, nama: 'paling banyak 3 grup', tepi: 5 });
    await R.klik(tg, { k: 27, w: 'Grup', nama: 'Tambah Grup Variasi', muat: ng });
    await R.klik(ng, { k: 27, w: 'tulis', nama: 'Nama Grup' }); await R.ketik('Warna', { k: 27, w: 'Warna', per: 0.08 });
    await R.klik(kolom('Opsi A'), { k: 28, w: 'pilihannya', nama: 'Opsi A' }); await R.ketik('Mocca', { k: 28, w: 'Mocca', per: 0.08 });
    await R.klik(to, { k: 29, w: 'Opsi', nama: 'Tambah Opsi', muat: kolom('Opsi B') }); await pilih(R, kolom('Opsi B')); await R.ketik('Olive', { k: 29, w: 'Olive', per: 0.07 });
    await R.klik(to, { k: 29, w: 'lalu', nama: 'Tambah Opsi', muat: kolom('Opsi C') }); await pilih(R, kolom('Opsi C')); await R.ketik('Black', { k: 29, w: 'Black', per: 0.07 });
    await R.sorot([{ css: '[aria-label="Naikkan opsi"]' }, { css: '[aria-label="Turunkan opsi"]', n: -1 }], { k: 30, w: 'tanda', w2: 'panah', nama: 'tanda panah', tepi: 3 });
    await R.sorot({ css: '[aria-label="Hapus opsi"]', n: -1 }, { k: 31, w: 'tanda', w2: 'silang', nama: 'tanda silang', tepi: 3 });
    await R.klik(tg, { k: 32, w: 'Grup', nama: 'Tambah Grup Variasi', muat: '2/3 grup' }); await cek(R, 'grup2');
    await R.gulir(ng, 330, { k: 32, w: 'sekali', ms: 550 });
    await pilih(R, ng); await R.ketik('Ukuran', { k: 33, w: 'Ukuran,', per: 0.06 });
    await pilih(R, kolom('Opsi A', 1)); await R.ketik('M', { k: 33, w: 'M,', per: 0.1 });
    await (await R.el(to)).tap(); await pilih(R, kolom('Opsi B', 1)); await R.ketik('L', { k: 33, w: 'L,', per: 0.1 });
    await (await R.el(to)).tap(); await pilih(R, kolom('Opsi C', 1)); await R.ketik('XL', { k: 33, w: 'XL.', per: 0.1 }); await lepas(R);
    await R.sorot([kolom('Opsi A', 1), kolom('Opsi C', 1)], { k: 34, w: 'ukuran', w2: 'sama', nama: 'ukuran M, L, XL', tepi: 4 });
    await cek(R, 'akhir03');
  },
  s03b: async (R) => { // baris Template Variasi di menu Akun dilihat dari tab kedua, supaya isian form tetap utuh
    const { page } = R, tg = { t: 'Tambah Grup Variasi', naik: 'tombol' }; await R.segmen('03', true); R.potong(40);
    const p2 = await page.context().newPage(); await R.pindah(p2); await R.buka('/admin/account');
    const tv = { t: 'Template Variasi', naik: 'tombol' }; await (await R.el(tv)).evaluate((e) => scrollTo(0, scrollY + e.getBoundingClientRect().top - 330));
    await R.diam({ k: 34, w: 'Template', label: 'Akun' }); await R.sorot(tv, { k: 34, w: 'Variasi.', w2: -0.02, nama: 'Template Variasi', tepi: 0 });
    await R.sorot(R.nav('Akun'), { k: 35, w: 'di', w2: 'Akun.', nama: 'Akun', tepi: 0 });
    await p2.close(); await R.pindah(page); await page.evaluate(() => scrollTo(0, 0));
    await R.diam({ k: 35, w: 'Nanti', label: 'Variasi' }); await R.sorot(tg, { k: 35, w: 'muncul', w2: -0.05, nama: 'tempat tombol template', tepi: 3 });
  },
  s02g: async (R) => { // kembali ke atas supaya baris tab terlihat; potret pertama langkah 3 diambil dari sini
    const { page } = R; await page.evaluate(() => scrollTo(0, 0)); await R.ketuk(tab('General')); await (await R.el({ css: 'textarea' })).evaluate((e) => scrollTo(0, scrollY + e.getBoundingClientRect().top - 176)); await R.tenang();
    await R.segmen('02', true); R.potong(25); await R.gulir(0, 0, { k: 21, w: 1.9, ms: 800 });
    const g = JSON.parse(fs.readFileSync(path.join(process.env.REEL, '03/reel.json'), 'utf8')), k = await R.kotak(tab('Variasi'));
    fs.writeFileSync(path.join(process.env.REEL, '03', g.butir[0].gambar), await R.tenang()); g.butir[1].kotak = k; fs.writeFileSync(path.join(process.env.REEL, '03/reel.json'), JSON.stringify(g, null, 1));
    await R.ketuk(tab('Variasi'));
  },
  // 4. Foto tiap warna (k44–k46 = halaman toko, ditambah sesudah produknya jadi: s04z).
  s04: async (R) => {
    const { page } = R, sk = { css: '[aria-label="Gambar per opsi"]' }, up = (n) => ({ css: '[aria-label="Upload gambar opsi"]', n });
    await R.segmen('04');
    await R.sorot([{ t: 'Grup 1', naik: 1 }, kolom('Opsi C')], { k: 36, w: 'tiap', w2: 'warna,', nama: 'grup Warna', tepi: 0 });
    await R.klik(sk, { k: 37, w: 'opsi.', nama: 'Gambar per opsi', muat: up(2) });
    await R.sorot([up(0), up(2)], { k: 38, w: 'sekarang', w2: 'foto.', nama: 'kotak foto', tepi: 4 });
    const pasang = await bukaFoto(R, up(0), { k: 39, w: 'kiri', nama: 'kotak foto Mocca' });
    await R.klik({ css: '#galeri i[data-n=tunik-mocca]' }, { k: 39, w: 'warna', nama: 'foto Mocca', muat: async () => { await tutupGaleri(R); await pasang('tunik-mocca'); await R.el({ css: '[aria-label="Hapus gambar opsi"]' }); } });
    const isiFoto = async (n, f) => { const p = page.waitForEvent('filechooser'); await (await R.el(up(n))).tap(); await (await p).setFiles(FOTO(f)); await R.el({ css: '[aria-label="Hapus gambar opsi"]', n }); };
    await isiFoto(1, 'tunik-olive'); await R.diam({ k: 40, w: 'Olive', ...T }); await isiFoto(2, 'tunik-black'); await R.diam({ k: 40, w: 'Black.', ...T });
    await R.sorot([up(0), up(2)], { k: 41, w: 'satu', w2: -0.05, nama: 'foto tiap warna', tepi: 6 });
    await R.sorot({ css: '[aria-label="Hapus gambar opsi"]' }, { k: 42, w: 'silang', w2: 'fotonya,', nama: 'silang kecil', tepi: 4 });
    await R.gulir({ ...sk, n: 1 }, 330, { k: 43, w: 'Grup', ms: 700 });
    await R.sorot({ t: 'Gambar per opsi', n: 1, naik: 2 }, { k: 43, w: 'perlu', w2: -0.05, nama: 'grup Ukuran tanpa foto', tepi: 0 });
    await page.evaluate(() => scrollTo(0, 0)); await R.diam({ k: 47, w: 0, label: 'Variasi' });
    await R.sorot([up(0), up(2)], { k: 47, w: 'Kosongkan', w2: 'dulu,', nama: 'kotak foto', tepi: 6 });
  },
  // 5. Kombinasi yang Dijual.
  s05: async (R) => {
    await R.segmen('05');
    await R.gulir(J('Kombinasi yang dijual'), 240, { k: 48, w: 0.0, ms: 750 });
    await R.sorot(J('Kombinasi yang dijual'), { k: 48, w: 'Kombinasi', w2: -0.05, nama: 'Kombinasi yang Dijual', tepi: 6 });
  },
  s05b: async (R) => {
    const papan = (t) => ({ css: `[aria-label^="Warna · ${t} · "]` }), sel = (w, u) => ({ css: `[aria-label="Warna · ${w} · ${u}"]` }), judul = (t) => ({ css: 'main button[role=checkbox]', t: new RegExp(`^Warna · ${t}`, 'i') });
    const chip = { css: 'main button', t: 'L' };
    await R.segmen('05', true); R.potong(4);
    await R.gulir(sel('Olive', 'M'), 400, { k: 49, w: 0.05, ms: 800 });
    await R.sorot([judul('Mocca'), sel('Black', 'XL')], { k: 49, w: 'otomatis', w2: -0.05, nama: 'sembilan varian', tepi: 3 });
    await R.sorot([judul('Black'), sel('Black', 'XL')], { k: 50, w: 'Black', w2: -0.05, nama: 'Warna Black', tepi: 3 });
    await R.klik(sel('Black', 'XL'), { k: 51, w: 'XL', nama: 'XL di tabel Black' });
    await R.sorot({ t: /^8 dari 9 kombinasi akan dibuat/i }, { k: 51, w: 'tinggal', w2: -0.05, nama: 'delapan varian', tepi: 4 });
    await R.sorot(sel('Black', 'XL'), { k: 52, w: 'tanpa', w2: 'muncul', nama: 'varian tanpa centang', tepi: 1 });
    await R.gulir(chip, 330, { k: 53, w: 0.0, ms: 700 });
  },
  s05c: async (R) => {
    const { page } = R, chip = { css: 'main button', t: 'L' }, judul = (t) => ({ css: 'main button[role=checkbox]', t: new RegExp(`^Warna · ${t}`, 'i') }), urung = { css: '[aria-label="Urungkan centang"]' };
    await R.ketuk(tab('Variasi')); await R.segmen('05', true); R.potong(10);
    if (await page.evaluate(() => /7 dari 9 kombinasi/.test(document.body.innerText))) await R.ketuk(urung);
    await (await R.el(judul('Olive'))).evaluate((e) => scrollTo(0, scrollY + e.getBoundingClientRect().top - 312)); // sama dengan akhir potret 9
    await R.gulir(chip, 330, { k: 53, w: 0.0, ms: 700 });
    await R.klik(chip, { k: 53, w: 'centangnya', nama: 'L di semua warna' });
    await R.sorot([judul('Mocca'), { css: '[aria-label="Warna · Olive · XL"]' }], { k: 54, w: 'semua', w2: -0.02, nama: 'semua warna', tepi: 3 });
    await (await R.el(urung)).tap(); await R.jeda(7000); await (await R.el({ t: 'Salin pola', naik: 'tombol' })).evaluate((e) => scrollTo(0, scrollY + e.getBoundingClientRect().top - 330));
    await R.diam({ k: 55, w: 0.1, label: 'Variasi', ...T });
    await R.sorot({ t: 'Salin pola', naik: 'tombol' }, { k: 55, w: 'Pakai', w2: -0.02, nama: 'Salin pola', tepi: 3 });
    await R.gulir(0, 0, { k: 55, w: 2.45, ms: 600 });
  },
  // 6. Harga jual sama semua.
  s06: async (R) => {
    const { page } = R;
    await page.evaluate(() => scrollTo(0, 0)); await R.ketuk(tab('Harga'));
await ulangHarga(R); await R.ketuk(tab('Variasi')); await page.evaluate(() => scrollTo(0, 0)); await R.jeda(300); await R.segmen('06');
    await R.klik(tab('Harga'), { k: 56, w: 'Harga.', nama: 'Harga', muat: J('Harga jual bervariasi') });
    await R.sorot(J('Harga jual$'), { k: 56, w: 'pertama,', w2: -0.02, nama: 'Harga Jual', tepi: 5 });
    await R.klik(tidak(), { k: 57, w: 'Tidak,', nama: 'Tidak, sama semua' });
    const h = kolom('Contoh: 189000'); await R.klik(h, { k: 58, w: 'Normal,', nama: 'Harga Normal' }); await R.ketik('150000', { k: 58, w: '150', per: 0.09 }); await lepas(R);
    await R.sorot(h, { k: 59, w: 'pelanggan', w2: -0.05, nama: 'Harga Normal', tepi: 3 });
    await R.sorot(yb, { k: 60, w: 'Yang', w2: -0.02, nama: 'Yang dibayar pembeli', tepi: 0 });
    await R.sorot(brs('Umum'), { k: 61, w: 'umum', w2: 'ribu.', nama: 'harga umum', tepi: 4 });
    await R.sorot([brs('Reseller'), brs('Agen')], { k: 61, w: 'harga', w2: -0.02, nama: 'harga mitra', tepi: 4 });
    await R.sorot([brs('Reseller'), brs('Agen')], { k: 62, w: 'dua', w2: -0.05, nama: 'dua level mitra', tepi: 4 });
    await R.sorot(brs('Reseller'), { k: 63, w: 'pertama', w2: -0.05, nama: 'level pertama', tepi: 4 });
    await R.sorot(brs('Agen'), { k: 64, w: 'kedua', w2: -0.05, nama: 'level kedua', tepi: 4 });
    await R.sorot([brs('Reseller', 0, true), brs('Agen', 0, true)], { k: 65, w: 'Nama', w2: 'level', nama: 'nama level', tepi: 4 });
  },
  // 7. Harga jual beda per varian: penentu = Ukuran.
  s07: async (R) => {
    const { page } = R, penentu = K('Varian apa yang mempengaruhi harga jual'), kartu = K('Harga jual per varian');
    await R.segmen('07');
    await R.klik(ya(), { k: 67, w: 'Ya,', nama: 'Ya, beda per varian', muat: J('Varian apa yang') });
    await R.sorot(penentu, { k: 67, w: 'tentukan', w2: -0.05, nama: 'yang membedakan harga', tepi: 0 });
    await R.klik(grup('Warna'), { k: 68, w: 'Warna.', nama: 'Warna' });
    await R.gulir(kartu, 400, { k: 69, w: 0.0, ms: 700 });
    await R.sorot({ ...J('Varian aktif'), naik: 1 }, { k: 69, w: 'cukup', w2: -0.05, nama: 'Varian aktif', tepi: 0 });
    await R.klik(harga, { k: 70, w: 'M', nama: 'Harga Normal' }); await R.ketik('150000', { k: 70, w: '150', per: 0.08 });
    await R.klik(lanjut(), { k: 70, w: 'Berikutnya.', nama: 'Berikutnya' }); await pilih(R, harga); await R.ketik('150000', { k: 71, w: '150', per: 0.08 });
    await R.klik(lanjut(), { k: 71, w: 'itu,', nama: 'Berikutnya' }); await pilih(R, harga); await R.ketik('160000', { k: 71, w: '160', per: 0.08 });
    await R.sorot(brs('Reseller'), { k: 72, w: 'pertama', w2: -0.05, nama: 'harga mitra XL', tepi: 4 });
    await R.gulir(penentu, 330, { k: 73, w: 0.0, ms: 650 });
    await R.sorot(grup('Warna'), { k: 73, w: 'warnanya,', w2: -0.05, nama: 'Warna', tepi: 2 });
    await R.sorot([grup('Warna'), grup('Ukuran')], { k: 74, w: 'warna', w2: -0.05, nama: 'Warna dan Ukuran', tepi: 2 });
    await R.sorot(penentu, { k: 75, w: 'harganya', w2: -0.05, nama: 'yang membedakan harga', tepi: 0 });
  },
  // 8. Harga tambahan.
  s08: async (R) => {
    const { page } = R, ht = grup(/^Harga tambahan/), kartu = K('Harga jual per varian'), tambahan = { css: 'main input[type=number]', n: 1 };
    await R.segmen('08');
    await R.gulir(kartu, 400, { k: 76, w: 0.0, ms: 650 });
    await R.sorot(ht, { k: 76, w: 'Harga', w2: -0.05, nama: 'Harga tambahan', tepi: 1 });
    await R.sorot(ht, { k: 77, w: 'harga', w2: -0.05, nama: 'Harga tambahan', tepi: 1 });
    await pilih(R, harga); await R.sorot(harga, { k: 78, w: 'XL', w2: 'isi', nama: 'Harga Normal', tepi: 2 }); await R.ketik('150000', { k: 78, w: '150', per: 0.09 });
    await R.klik(ht, { k: 79, w: 'Harga', nama: 'Harga tambahan', muat: J('Harga tambahan \\(Rp') }); await pilih(R, tambahan); await R.ketik('10000', { k: 79, w: '10', per: 0.09 });
    await cek(R, 'tambahan');
    await R.gulir(yb, 480, { k: 80, w: 0.0, ms: 500 });
    await R.sorot(brs('Umum'), { k: 80, w: 'umum', w2: -0.05, nama: 'harga umum', tepi: 4 });
    await R.sorot(brs('Reseller'), { k: 81, w: 'pertama', w2: -0.05, nama: 'harga mitra', tepi: 4 });
    await R.sorot({ t: /^dasar Rp/, dalam: yb }, { k: 82, w: 'didiskon', w2: -0.05, nama: 'dasar dan tambahan', tepi: 4 });
    await R.sorot(ht, { k: 83, w: 'salah', w2: -0.05, nama: 'Harga tambahan', tepi: 1 });
    await isi(R, tambahan, ''); await (await R.el(ht)).tap(); await R.jeda(300); await isi(R, harga, '160000'); await lepas(R); await (await R.el(kartu)).evaluate((e) => { const b = e.getBoundingClientRect(); scrollTo(0, scrollY + b.top + b.height / 2 - 400); });
    await R.diam({ k: 84, w: 0.1, label: 'Harga', ...T }); await R.sorot(harga, { k: 84, w: 'XL', w2: -0.05, nama: 'Harga Normal XL', tepi: 3 });
  },
  // 9. Diskon khusus produk ini.
  s09: async (R) => {
    const { page } = R, pd = K('Pengaturan diskon'), persen = { t: 'Persen (%)', naik: 'tombol' }, nominal = { t: 'Nominal (Rp)', naik: 'tombol' }, dv = grup(/^Diskon bervariasi per varian/);
    const lv1 = { css: 'input', dalam: pd, n: 0 }, lv2 = { css: 'input', dalam: pd, n: 1 }, khusus = { css: 'main input[placeholder*="bawaan grup"]', n: 0 };
    const keY = async (d, y) => (await R.el(d)).evaluate((e, y) => { const b = e.getBoundingClientRect(); scrollTo(0, scrollY + b.top + b.height / 2 - y); }, y);
    await R.segmen('09');
    await R.gulir(pd, 540, { k: 85, w: 0.0, ms: 650 });
    await R.sorot(pd, { k: 85, w: 'Pengaturan', w2: -0.02, nama: 'Pengaturan Diskon', tepi: 0 });
    await R.sorot([lv1, lv2], { k: 86, w: 'dikosongkan,', w2: 'bawaan', nama: 'diskon bawaan level', tepi: 3 });
    await (await R.el({ t: 'Sebelumnya', naik: 'tombol' })).tap(); await R.jeda(250); await (await R.el({ t: 'Sebelumnya', naik: 'tombol' })).tap(); await keY(pd, 540);
    await R.diam({ k: 87, w: 0.0, label: 'varian M', ...T });
    await R.sorot([lv1, lv2], { k: 87, w: 'Isi', w2: -0.02, nama: 'diskon tiap level', tepi: 3 });
    await R.klik(persen, { k: 88, w: 'Persen,', nama: 'Persen' }); await pilih(R, lv1); await R.ketik('20', { k: 88, w: '20', per: 0.12 });
    await R.sorot(brs('Reseller'), { k: 89, w: 'mereka', w2: -0.05, nama: 'harga mitra', tepi: 4 });
    await R.klik(nominal, { k: 90, w: 'Nominal,', nama: 'Nominal' }); await pilih(R, lv1); await R.ketik('20000', { k: 90, w: '20', per: 0.09 });
    await R.sorot(brs('Reseller'), { k: 91, w: 'mereka', w2: -0.05, nama: 'harga mitra', tepi: 4 });
    await isi(R, lv1, ''); await (await R.el(persen)).tap(); await R.jeda(200); await isi(R, lv1, ''); await lepas(R);
    await (await R.el(lanjut())).tap(); await R.jeda(250); await (await R.el(lanjut())).tap(); await R.jeda(250); await keY(K('Harga jual per varian'), 400);
    await R.diam({ k: 92, w: 0.0, label: 'varian XL', ...T });
    await R.klik(dv, { k: 92, w: 'bervariasi', nama: 'Diskon bervariasi per varian', muat: khusus });
    await R.gulir(khusus, 330, { k: 93, w: 0.0, ms: 550 }); await pilih(R, khusus); await R.sorot(khusus, { k: 93, w: 'XL.', w2: 'Isi', nama: 'diskon khusus XL', tepi: 3 }); await R.ketik('5', { k: 93, w: '5', per: 0.12 });
    await R.sorot(brs('Reseller'), { k: 94, w: 'mereka', w2: -0.05, nama: 'harga mitra XL', tepi: 4 });
    await R.gulir(pd, 440, { k: 95, w: 0.0, ms: 600 });
    await R.sorot(pd, { k: 95, w: 'jadi', w2: -0.05, nama: 'Pengaturan Diskon', tepi: 0 });
    await R.gulir(ya(), 330, { k: 96, w: 0.0, ms: 700 });
    await R.sorot(ya(), { k: 96, w: 'Ya,', w2: -0.05, nama: 'Ya, beda per varian', tepi: 2 });
    await R.gulir(pd, 440, { k: 97, w: 0.0, ms: 700 });
    await R.sorot(pd, { k: 97, w: 'diskon', w2: -0.05, nama: 'Pengaturan Diskon', tepi: 0 });
    await isi(R, khusus, ''); await (await R.el(dv)).tap(); await R.jeda(300); for (const _ of [1, 2]) { await (await R.el({ t: 'Sebelumnya', naik: 'tombol' })).tap(); await R.jeda(250); } await lepas(R); await keY(pd, 540);
    await R.diam({ k: 98, w: 0.1, label: 'Harga', ...T });
    await R.sorot([lv1, lv2], { k: 98, w: 'kosongkan', w2: -0.05, nama: 'diskon dikosongkan', tepi: 3 });
  },
  // 10. Harga modal: tiga cara mengisi (varian aktif M, 150.000).
  s10: async (R) => {
    const { page } = R, pm = K('Pengaturan harga modal'), cara = (t) => ({ t, naik: 'tombol' }), hl = kolom('Harga pokok produksi'), ps = kolom('Cth: 30'), rp = kolom('Cth: 20000');
    const m = (t) => brs(t, 0, false, mm);
    await R.segmen('10');
    await R.gulir(pm, 440, { k: 99, w: 0.0, ms: 700 });
    await R.sorot(J('Harga modal \\(HPP'), { k: 99, w: 'Harga', w2: -0.05, nama: 'Harga Modal (HPP)', tepi: 4 });
    await R.sorot({ t: /^Modal\/harga pokok/ }, { k: 100, w: 'Pelanggan', w2: -0.05, nama: 'tidak tampil ke pembeli', tepi: 4 });
    await R.sorot(tidak(1), { k: 101, w: 'semua', w2: 'sama,', nama: 'Tidak, sama semua', tepi: 2 });
    await R.sorot([cara('Harga langsung'), cara('Diskon Rp')], { k: 101, w: 'tiga', w2: -0.05, nama: 'tiga cara', tepi: 3 });
    await R.klik(cara('Harga langsung'), { k: 102, w: 'langsung.', nama: 'Harga langsung', muat: hl }); await pilih(R, hl); await R.ketik('100000', { k: 102, w: '100', per: 0.09 });
    await R.sorot(m('Margin'), { k: 103, w: 'untungnya', w2: -0.05, nama: 'margin', tepi: 4 });
    await R.klik(cara('Diskon %'), { k: 104, w: 'Diskon', nama: 'Diskon %', muat: ps });
    await R.sorot(ps, { k: 104, w: 'potongan', w2: -0.05, nama: 'potongan persen', tepi: 3 }); await pilih(R, ps); await R.ketik('30', { k: 105, w: '30.', per: 0.12 });
    await R.sorot(mm, { k: 105, w: 'Modalnya', w2: -0.05, nama: 'modal dan margin', tepi: 2 });
    await R.klik(cara('Diskon Rp'), { k: 106, w: 'Diskon', nama: 'Diskon Rp', muat: rp });
    await R.sorot(rp, { k: 106, w: 'potongan', w2: -0.05, nama: 'potongan rupiah', tepi: 3 }); await pilih(R, rp); await R.ketik('40000', { k: 107, w: '40', per: 0.09 });
    await R.sorot(mm, { k: 107, w: 'Modalnya', w2: -0.05, nama: 'modal dan margin', tepi: 2 });
    await R.gulir(K('Ringkasan harga'), 520, { k: 108, w: 0.0, ms: 700 });
    await R.sorot(brsR('XL'), { k: 108, w: 'modal', w2: -0.05, nama: 'modal XL', tepi: 1 });
    await R.sorot({ ...rp, naik: 1 }, { k: 109, w: 'supplier', w2: -0.05, nama: 'diskon dari supplier', tepi: 3 });
  },
  // 11. Harga modal beda per varian, lalu Ringkasan Harga.
  s11: async (R) => {
    const { page } = R, penentu = K('Varian apa yang mempengaruhi harga modal'), kartu = K('Harga modal per varian'), cara = (t) => ({ t, naik: 'tombol' }), hl = kolom('Harga pokok produksi'), ps = kolom('Cth: 30'), rh = K('Ringkasan harga');
    const lagi = { t: 'Berikutnya', naik: 'tombol', n: -1 }, mundur = async () => { for (const _ of [1, 2]) { await (await R.el({ t: 'Sebelumnya', naik: 'tombol', n: -1 })).tap(); await R.jeda(250); } };
    const keY = async (d, y) => (await R.el(d)).evaluate((e, y) => { const b = e.getBoundingClientRect(); scrollTo(0, scrollY + b.top + b.height / 2 - y); }, y);
    const isiTiga = async (d, v) => { for (const [i, x] of v.entries()) { await isi(R, d, x); if (i < 2) { await (await R.el(lagi)).tap(); await R.jeda(250); } } await lepas(R); };
    await R.segmen('11');
    await R.gulir(ya(1), 230, { k: 110, w: 0.0, ms: 600 });
    await R.klik(ya(1), { k: 110, w: 'Ya,', nama: 'Ya, beda per varian', muat: J('Varian apa yang mempengaruhi harga modal') });
    await R.sorot(penentu, { k: 111, w: 'apa', w2: 'modalnya.', nama: 'yang membedakan modal', tepi: 0 });
    await R.klik(grup('Warna', 1), { k: 112, w: 'Warna,', nama: 'Warna' });
    await R.gulir(kartu, 420, { k: 113, w: 0.0, ms: 600 }); await cek(R, 'modalvarian');
    await R.klik(cara('Harga langsung'), { k: 113, w: 'langsung.', nama: 'Harga langsung', muat: hl });
    await pilih(R, hl); await R.ketik('100000', { k: 114, w: 'M', per: 0.07 });
    await R.klik(lagi, { k: 114, w: 'masing-masing', nama: 'Berikutnya' }); await pilih(R, hl); await R.ketik('100000', { k: 114, w: '100', per: 0.07 });
    await R.klik(lagi, { k: 114, w: 'Untuk', nama: 'Berikutnya' }); await pilih(R, hl); await R.ketik('108000', { k: 114, w: '108', per: 0.07 });
    await mundur(); await keY(kartu, 420); await R.diam({ k: 115, w: 0.0, label: 'varian M', ...T });
    await R.klik(cara('Diskon %'), { k: 115, w: 'Diskon', nama: 'Diskon %', muat: ps });
    await pilih(R, ps); await R.ketik('30', { k: 116, w: 'M', per: 0.1 });
    await R.klik(lagi, { k: 116, w: 'L', nama: 'Berikutnya' }); await pilih(R, ps); await R.ketik('30', { k: 116, w: '30', per: 0.1 });
    await R.klik(lagi, { k: 116, w: 'sedangkan', nama: 'Berikutnya' }); await pilih(R, ps); await R.ketik('25', { k: 116, w: '25', per: 0.1 });
    await R.sorot(mm, { k: 117, w: 'jadi', w2: -0.05, nama: 'modal XL', tepi: 2 });
    await mundur(); await (await R.el(cara('Harga langsung'))).tap(); await R.jeda(250); await isiTiga(hl, ['100000', '100000', '108000']); await keY(kartu, 420);
    await R.diam({ k: 118, w: 0.1, label: 'Harga', ...T });
    await R.sorot(hl, { k: 118, w: 'kembalikan', w2: -0.05, nama: 'modal XL', tepi: 3 });
    await R.gulir(penentu, 400, { k: 119, w: 0.0, ms: 550 });
    await R.sorot(penentu, { k: 119, w: 'boleh', w2: -0.05, nama: 'penentu modal', tepi: 0 });
    await R.sorot([grup('Warna', 1), grup('Ukuran', 1)], { k: 120, w: 'modal', w2: -0.05, nama: 'Warna dan Ukuran', tepi: 2 });
    await R.gulir(rh, 500, { k: 121, w: 0.0, ms: 700 }); await cek(R, 'ringkasan');
    await R.sorot(rh, { k: 121, w: 'Ringkasan', w2: -0.05, nama: 'Ringkasan Harga', tepi: 0 });
    await R.sorot([brsR('M'), brsR('XL')], { k: 122, w: 'harga', w2: -0.05, nama: 'jual, modal, margin', tepi: 1 });
    const persen = (n) => ({ t: /^\d+%$/, dalam: rh, n });
    await R.sorot([persen(0), persen(-1)], { k: 123, w: 'Margin', w2: -0.05, nama: 'margin', tepi: 5 });
    await R.sorot([persen(0), persen(-1)], { k: 124, w: 'untungnya', w2: -0.05, nama: 'margin', tepi: 5 });
    await R.sorot([brsR('M'), brsR('XL')], { k: 125, w: 'harga', w2: -0.05, nama: 'harga dan modal', tepi: 1 });
    await R.gulir(0, 0, { k: 126, w: 'jadi', ms: 800 });
  },
  // Pembantu: sisa langkah 11 saja.
  s11z: async (R) => {
    const rh = K('Ringkasan harga'), persen = (n) => ({ t: /^\d+%$/, dalam: rh, n });
    await R.segmen('11', true); R.potong(29);
    await R.sorot([persen(0), persen(-1)], { k: 123, w: 'Margin', w2: -0.05, nama: 'margin', tepi: 5 });
    await R.sorot([persen(0), persen(-1)], { k: 124, w: 'untungnya', w2: -0.05, nama: 'margin', tepi: 5 });
    await R.sorot([brsR('M'), brsR('XL')], { k: 125, w: 'harga', w2: -0.05, nama: 'harga dan modal', tepi: 1 });
    await R.gulir(0, 0, { k: 126, w: 'jadi', ms: 800 });
  },
  // 12. Berat.
  s12: async (R) => {
    const b = kolom('Contoh: 450');
    await R.segmen('12');
    await R.klik(tab('Berat'), { k: 127, w: 'Berat.', nama: 'Berat', muat: b });
    await R.sorot(K('Berat \\(gram'), { k: 127, w: 'Angka', w2: -0.05, nama: 'berat', tepi: 0 });
    await R.klik(b, { k: 128, w: 'gram,', nama: 'kolom berat' }); await R.ketik('300', { k: 128, w: 'ditulis', per: 0.12 });
    await R.sorot(b, { k: 129, w: 'Timbang', w2: -0.05, nama: 'berat', tepi: 3 });
    await R.sorot(tidak(), { k: 130, w: 'beratnya', w2: 'semua,', nama: 'Tidak, sama semua', tepi: 2 });
    await R.sorot(b, { k: 130, w: 'cukup', w2: -0.05, nama: 'isi sekali', tepi: 3 });
    await R.sorot(ya(), { k: 131, w: 'pilih', w2: -0.05, nama: 'Ya, beda per varian', tepi: 2 });
  },
  // 13a. Stok sama semua.
  s13: async (R) => {
    const s = kolom('Contoh: 50');
    await R.segmen('13');
    await R.klik(tab('Stok'), { k: 132, w: 'Stok.', nama: 'Stok', muat: s });
    await R.sorot(K('Stok \\(pcs'), { k: 132, w: 'Isi', w2: -0.05, nama: 'stok', tepi: 0 });
    await R.sorot(tidak(), { k: 133, w: 'jumlahnya', w2: 'isi', nama: 'Tidak, sama semua', tepi: 2 });
    await R.klik(s, { k: 133, w: 'satu', nama: 'kolom stok' });
    await R.sorot({ t: /^Stok ini akan/ }, { k: 134, w: 'berlaku', w2: -0.05, nama: 'berlaku per varian', tepi: 4 });
    await R.ketik('10', { k: 135, w: '10', per: 0.12 });
    await R.sorot(s, { k: 135, w: 'berarti', w2: -0.05, nama: 'stok tiap varian', tepi: 3 });
    await R.klik(ya(), { k: 136, w: 'Ya,', nama: 'Ya, beda per varian' });
  },
  // 13b. Stok beda per varian.
  s13b: async (R) => {
    const s = kolom('50'), daftar = { ...J('Semua varian'), naik: 1 }, isiNext = async (v) => { await isi(R, s, v); await (await R.el(lanjut())).tap(); await R.jeda(250); };
    await R.segmen('13', true); R.potong(10);
    await R.sorot([J('Stok per varian'), s], { k: 137, w: 'Mocca', w2: 'Isi', nama: 'Mocca M', tepi: 0 });
    await pilih(R, s); await R.ketik('10', { k: 137, w: '10,', per: 0.12 });
    await R.klik(lanjut(), { k: 137, w: 'Berikutnya.', nama: 'Berikutnya' });
    await pilih(R, s); await R.ketik('12', { k: 138, w: 'Lanjutkan', per: 0.12 });
    await R.klik(lanjut(), { k: 138, w: 'semua', nama: 'Berikutnya' });
    await isiNext('8'); await isiNext('10'); await lepas(R); await R.diam({ k: 138, w: 2.6, label: 'varian terisi', ...T });
    await R.gulir(daftar, 460, { k: 139, w: 0.0, ms: 600 });
    await R.sorot([{ t: /^Belum diisi/, n: 0 }, { t: /^Belum diisi/, n: -1 }], { k: 139, w: 'varian', w2: -0.05, nama: 'belum diisi', tepi: 5 });
    await isiNext('10'); await isiNext('6'); await isiNext('10'); await isi(R, s, '10'); await lepas(R);
    await (await R.el(daftar)).evaluate((e) => { const b = e.getBoundingClientRect(); scrollTo(0, scrollY + b.top + b.height / 2 - 460); });
    await R.diam({ k: 140, w: 0.1, label: 'semua terisi', ...T }); await R.sorot([{ t: /^Mocca \/ M/, naik: 'tombol' }, { t: /^Black \/ L/, n: -1, naik: 'tombol' }], { k: 140, w: 'stoknya', w2: -0.05, nama: 'stok tiap varian', tepi: 3 });
    await R.gulir(K('Stok per varian'), 560, { k: 141, w: 0.0, ms: 600 });
    await R.sorot({ ...J('Kode SKU'), naik: 1 }, { k: 141, w: 'SKU', w2: -0.05, nama: 'Kode SKU', tepi: 3 });
    await R.sorot(s, { k: 142, w: 'stoknya', w2: -0.05, nama: 'stok', tepi: 3 });
    await R.gulir(0, 0, { k: 143, w: 'setelah', ms: 700 });
    await R.teks(2500, 'main');
  },
  // 14. Foto (k150 = halaman toko, ditambah sesudah produknya jadi: s14z).
  s14: async (R) => {
    const { page } = R, g = (n) => ({ css: `#galeri i[data-n=${n}]` }), f = (n) => ({ css: `[data-photo-index="${n}"]` }), a = (t) => ({ css: `[aria-label="${t}"]` });
    await R.segmen('14');
    await R.klik(tab('Foto'), { k: 144, w: 'Foto.', nama: 'Foto', muat: /^Tambah Foto/ });
    const pasang = await bukaFoto(R, { t: /^Tambah Foto/, naik: 'tombol' }, { k: 144, w: 'Tambah', nama: 'Tambah Foto' });
    await R.klik(g('tunik-detail'), { k: 144, w: 'pilih', nama: 'foto 1' }); await R.klik(g('tunik-lengan'), { k: 145, w: 'Bisa', nama: 'foto 2' });
    await R.klik(g('tunik-tiga-warna'), { k: 145, w: 'beberapa', nama: 'foto 3' }); await R.klik(g('tabel-ukuran'), { k: 145, w: 'sekaligus,', nama: 'foto 4' });
    await R.klik({ css: '#galeri header button' }, { k: 145, w: 'maksimal', nama: 'Selesai', muat: async () => { await tutupGaleri(R); await pasang(['tunik-detail', 'tunik-lengan', 'tunik-tiga-warna', 'tabel-ukuran']); await R.el(f(3), 30000); } });
    await R.sorot(f(0), { k: 146, w: 'pertama', w2: -0.05, nama: 'Cover', tepi: 3 });
    await R.klik(a('Jadikan foto 3 sebagai foto utama'), { k: 147, w: 'bintang', nama: 'bintang' });
    // Tahan lalu seret foto 3 ke tempat foto 2.
    const c = await page.context().newCDPSession(page), t3 = await R.kotak(f(2)), t2 = await R.kotak(f(1)), pt = (b) => ({ x: b.x + b.w / 2, y: b.y + b.h / 2 - 6 });
    await R.sorot(f(2), { k: 148, w: 'Tahan', w2: 'lalu', nama: 'foto digeser', tepi: 3 });
    const p3 = pt(t3), p2 = pt(t2), T_ = (type, p) => c.send('Input.dispatchTouchEvent', { type, touchPoints: p ? [p] : [] });
    await T_('touchStart', p3); await R.jeda(700); await R.diam({ k: 148, w: 'fotonya,', label: 'foto ditahan', ...T });
    for (let i = 1; i <= 10; i++) { await T_('touchMove', { x: p3.x + ((p2.x - p3.x) * i) / 10, y: p3.y }); await R.jeda(30); }
    await R.diam({ k: 148, w: 'seret.', label: 'foto digeser', ...T }); await T_('touchEnd'); await R.jeda(200); await R.diam({ k: 148, w: 4.0, label: 'foto dilepas', ...T });
    await R.klik(a('Jadikan foto 4 sebagai panduan ukuran'), { k: 149, w: 'penggaris', nama: 'penggaris' });
  },
  // 15a. (*) Simpan produk: hanya sekali. Potret selama mengunggah diambil berurutan, unggahannya diperlambat supaya sempat terpotret.
  s15: async (R) => {
    const { page } = R, map = path.join(process.env.REEL, '15'), sp = { css: 'button', t: 'Simpan' };
    fs.writeFileSync(path.join(process.env.REEL, 'draf.json'), JSON.stringify(await page.evaluate(() => Object.fromEntries(Object.entries(localStorage).filter(([k]) => /draft|draf/i.test(k))))));
    await R.segmen('15');
    await page.route('**/storage/v1/object/**', async (r) => { if (r.request().method() !== 'GET') await new Promise((ok) => setTimeout(ok, 700)); await r.continue(); });
    const b = await R.kotak(sp), pot = []; await (await R.el(sp)).tap();
    for (let i = 1; i < 60; i++) {
      const t = await page.evaluate(() => document.body.innerText), f = `simpan-${String(i).padStart(2, '0')}.png`;
      if (/Produk tersimpan pukul/.test(t)) break;
      fs.writeFileSync(path.join(map, f), await page.screenshot({ type: 'png', caret: 'hide' })); pot.push(f); await R.jeda(250);
    }
    await page.unroute('**/storage/v1/object/**');
    fs.writeFileSync(path.join(map, 'simpan.json'), JSON.stringify({ kotak: b, pot }));
    R.tambah({ jenis: 'klik', k: 151, w: 'Simpan', label: 'Simpan', kotak: b, gambar: pot[0] });
    await R.diam({ k: 153, w: 0.1, label: 'tersimpan' });
    console.log(R.dialog, page.url()); await R.teks(1500);
  },
  // 4z. Foto warna di halaman produk toko (k44–46). Butirnya ditaruh sebelum k47.
  s04z: async (R) => {
    await R.buka(PRODUK); await R.segmen('04', true);
    await R.diam({ k: 44, w: 0.05, label: 'halaman produk' });
    await R.sorot({ css: 'main img', n: 0 }, { k: 44, w: 'deretan', w2: -0.05, nama: 'deretan foto', tepi: -6 });
    await klikOlive(R, 46);
    await R.sorot({ css: 'main img', n: 0 }, { k: 46, w: 'fotonya', w2: -0.05, nama: 'foto Olive', tepi: -6 });
    await R.foto('intip-olive');
  },
  // 14z. Tombol Panduan Ukuran di halaman produk toko (k150).
  s14z: async (R) => {
    await R.buka(PRODUK); await R.segmen('14', true); R.potong(16);
    await (await R.el('Panduan Ukuran')).evaluate((e) => { const b = e.getBoundingClientRect(); scrollTo(0, scrollY + b.top - 520); });
    await R.diam({ k: 150, w: 0.1, label: 'halaman produk' });
    await R.sorot({ t: 'Panduan Ukuran', naik: 'tombol' }, { k: 150, w: 'tombol', w2: -0.05, nama: 'Panduan Ukuran', tepi: 4 });
  },
  // 15b. Halaman toko dan Bagikan ke WhatsApp (tiruan chat, tidak ada yang dikirim).
  s15b: async (R) => {
    const { page } = R;
    await R.buka(PRODUK); await R.segmen('15', true); R.potong(11);
    await R.diam({ k: 154, w: 0.7, label: 'halaman produk' });
    await R.sorot({ t: 'Tunik Alesha', naik: 1 }, { k: 154, w: 'Tunik', w2: -0.05, nama: 'Tunik Alesha', tepi: 4 });
    await R.gulir(420, 0, { k: 155, w: -0.1, ms: 500 });
    await R.sorot([opsi('Mocca'), opsi('Black')], { k: 155, w: 'Warna,', w2: 'ukuran,', nama: 'warna', tepi: 4 });
    await R.sorot([opsi('M'), opsi('XL')], { k: 155, w: 'ukuran,', w2: 'harga,', nama: 'ukuran', tepi: 4 });
    await R.sorot('Rp 150.000', { k: 155, w: 'harga,', w2: 'stoknya', nama: 'harga', tepi: 4 });
    await R.sorot(/^Stok tersedia/, { k: 155, w: 'stoknya', w2: -0.05, nama: 'stok', tepi: 4 });
    await klikOlive(R, 156);
    await R.sorot({ css: 'main img', n: 0 }, { k: 156, w: 'Fotonya', w2: -0.05, nama: 'foto Olive', tepi: -6 });
  },
  s15c: async (R) => {
    const { page } = R;
    await R.buka('/admin/products/f84655f8-2265-497b-8533-c0578b32f2c1/edit'); await R.jeda(2500);
    await page.evaluate(() => { window.open = (u) => { window.__wa = u; return null; }; });
    await R.segmen('15', true); R.potong(20);
    await R.diam({ k: 157, w: 0.1, label: 'admin' });
    await R.klik({ t: 'Bagikan ke WhatsApp', naik: 'tombol' }, { k: 157, w: 'Bagikan', nama: 'Bagikan ke WhatsApp', muat: async () => {
      await page.waitForFunction(() => window.__wa, null, { timeout: 8000 });
      const teks = new URL(await page.evaluate(() => window.__wa)).searchParams.get('text'); console.log(teks);
      await page.evaluate((t) => {
        const d = document.createElement('div'); d.id = 'wa';
        d.innerHTML = `<style>#wa{position:fixed;inset:0;z-index:2147483647;background:#EFE7DE;font-family:Inter,Roboto,sans-serif;color:#222126;display:flex;flex-direction:column}
          #wa header{background:#fff;padding:18px 16px 14px;display:flex;align-items:center;gap:12px;font-weight:700;font-size:17px;border-bottom:1px solid #e4ddd4}#wa header i{width:40px;height:40px;border-radius:50%;background:#CFE9D6;display:grid;place-items:center;font-style:normal;font-size:15px;color:#1d6b3a}
          #wa section{flex:1}#wa footer{display:flex;gap:8px;align-items:flex-end;padding:8px 8px 130px}#wa pre{flex:1;margin:0;background:#fff;border-radius:20px;padding:14px 16px;font:400 14.5px/1.42 Inter,Roboto,sans-serif;white-space:pre-wrap;overflow-wrap:anywhere}
          #wa b.kirim{width:46px;height:46px;border-radius:50%;background:#25D366;display:grid;place-items:center}</style>
          <header><i>MT</i><span>Mitra Toko</span></header><section></section><footer><pre></pre><b class="kirim"><svg width="20" height="20" viewBox="0 0 24 24" fill="#222126"><path d="M3 20.5 21.5 12 3 3.5v6.6L15 12 3 13.9z"/></svg></b></footer>`;
        const pre = d.querySelector('pre'); for (const x of t.split(/(https?:\/\/\S+)/)) { const e = document.createElement(/^http/.test(x) ? 'a' : 'span'); e.textContent = x; if (e.tagName === 'A') { e.style.color = '#1B6FD0'; e.id = 'tautan'; } pre.appendChild(e); }
        document.body.appendChild(d);
      }, teks);
    } });
    await R.sorot({ css: '#wa pre' }, { k: 158, w: 'Pesannya', w2: 'lengkap', nama: 'pesan', tepi: 3 });
    await R.sorot({ css: '#tautan' }, { k: 158, w: 'link', w2: -0.05, nama: 'link produk', tepi: 5 });
  },
  // 15d. Edit, Duplikat, dan Pulihkan Draf (draf yang sama dengan isian tadi, disimpan sebelum Simpan).
  s15d: async (R) => {
    const { page } = R, kt = { t: 'Tunik Alesha', naik: 'kartu' };
    await R.buka('/admin/products'); await R.ketuk({ css: 'main button', t: /^Ready Stock/ }); await R.jeda(800);
    await R.segmen('15', true); const awal = JSON.parse(fs.readFileSync(path.join(process.env.REEL, '15/reel.json'))).butir.findIndex((b) => b.k >= 159); if (awal >= 0) R.potong(awal + 1);
    await R.diam({ k: 159, w: 0.1, label: 'daftar Produk' });
    await R.sorot({ css: 'main a, main button', t: 'Edit', dalam: kt }, { k: 159, w: 'Edit', w2: -0.05, nama: 'Edit', tepi: 0 });
    await R.sorot({ css: 'main a, main button', t: 'Duplikat', dalam: kt }, { k: 160, w: 'Pakai', w2: -0.05, nama: 'Duplikat', tepi: 0 });
    const draf = JSON.parse(fs.readFileSync(path.join(process.env.REEL, 'draf.json')));
    for (const k in draf) { const v = JSON.parse(draf[k]); v.savedAt = new Date(Date.now() - 6 * 60000).toISOString(); draf[k] = JSON.stringify(v); }
    await page.evaluate((d) => { for (const k in d) localStorage.setItem(k, d[k]); }, draf);
    await R.buka('/admin/products/new'); await R.el('Pulihkan Draf'); await R.diam({ k: 161, w: 0.1, label: 'Tambah Produk' });
    await R.klik({ t: 'Pulihkan Draf', naik: 'tombol' }, { k: 161, w: 'Pulihkan', nama: 'Pulihkan Draf', muat: async () => { await page.waitForFunction(() => document.querySelector('input[placeholder="Contoh: Helga Bag"]')?.value === 'Tunik Alesha'); await R.jeda(5000); } });
    await R.sorot([K('Nama produk'), K('Brand')], { k: 162, w: 'kembali', w2: 'tinggal', nama: 'isian kembali', tepi: 0 });
    for (const [t, w, w2] of [['General', 'General,', 'Variasi,'], ['Variasi', 'Variasi,', 'Harga,'], ['Harga', 'Harga,', 'Berat,'], ['Berat', 'Berat,', 'Stok,'], ['Stok', 'Stok,', 'lalu']]) await R.sorot(tab(t), { k: 163, w, w2, nama: t, tepi: -2 });
    await R.gulir(tab('Foto'), -1, { k: 163, w: 'lalu', ms: 400 });
    await R.sorot(tab('Foto'), { k: 163, w: 'Foto.', w2: -0.02, nama: 'Foto', tepi: -2 });
    await R.sorot({ t: 'Pre-order', naik: 'tombol' }, { k: 164, w: 'produk', w2: 'Selamat', nama: 'Pre-order', tepi: 3 });
    await page.evaluate(() => { for (const k of Object.keys(localStorage)) if (/draft|draf/i.test(k)) localStorage.removeItem(k); });
  },
};
