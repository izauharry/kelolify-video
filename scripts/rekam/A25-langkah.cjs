/**
 * Langkah rekam A25 (Tampilan Website + Rail Custom Beranda), dijalankan reel.cjs. k = nomor kalimat, w = kata. Semua setelan dan rail = tiruan
 * (A25-tiruan.cjs), jadi toko contoh tidak berubah dan tiap sNN boleh diulang sendiri-sendiri.
 */
const fs = require('fs'), path = require('path'), tiruan = require('./A25-tiruan.cjs');
const { HIJAU, SEKSI, kunciRail, banner, rail, susun } = tiruan, T = { tempat: true };
const TW = '/admin/settings/tampilan', RL = '/admin/rails', AK = '/admin/account';
const DUA = () => [banner('lebaran'), banner('gamis', { link: '/kategori?cat=Gamis' })];
const URUT = ['loyalty_strip', 'promo', 'bundles', 'newest', 'categories', 'brands', 'closing_soon', 'recent', 'social_marketplace'];
const atasi = (r) => ['loyalty_strip', kunciRail, ...URUT.slice(1)];
const tokoJadi = () => ({ warna: HIJAU, kolom: 'ready_stock', banners: DUA(), sections: susun(atasi(), ['brands']), rails: [rail()] });

const siap = async (R, awal) => { R.D = await tiruan(R.page, awal); };
const letak = async (R, d, y) => { await (await R.el(d)).evaluate((e, y) => { const b = e.getBoundingClientRect(); scrollBy(0, b.top + b.height / 2 - y); }, y); await R.jeda(250); };
/** Halaman depan toko; baris menyamping dikembalikan ke awal, banner bergantian dihentikan. */
const rapi = (R) => R.page.evaluate(() => { for (const e of document.querySelectorAll('main *')) if (e.scrollLeft && e.scrollWidth > e.clientWidth) { e.style.scrollBehavior = 'auto'; e.scrollLeft = 0; } });
const toko = async (R, d, y) => { await R.buka('/'); await R.page.evaluate(() => { const t = document.querySelector('section[aria-label="Banner promo"] .flex'); if (t) t.scrollTo = () => {}; }); if (d) await letak(R, d, y); await R.jeda(500); await rapi(R); await R.tenang(); await rapi(R); };
const tw = async (R, d, y = 330) => { await R.buka(TW); await R.el({ css: 'h2', t: 'Warna Tema' }, 30000); if (d) await letak(R, d, y); await R.tenang(); };
const lepas = (R) => R.page.evaluate(() => document.activeElement?.blur());
/** Pesan berhasil (3,5 detik) ditahan di samarkan.js supaya sempat terpotret; `hapus` langsung menghilangkannya. */
const pesan = async (R, t, hapus) => { await R.el({ css: 'p', t }, 15000); if (hapus) { await R.page.evaluate(() => window.__lepasPesan()); await R.jeda(200); } };
const simpan = (t, ps, hapus = true) => async (R, o) => R.klik({ css: 'button', t }, { nama: t, muat: () => pesan(R, ps, hapus), ...o });
const SB = simpan('Simpan Banner', 'Banner beranda disimpan.'), SS = simpan('Simpan Susunan', 'Susunan beranda disimpan.'), SK = simpan('Simpan Kolom Awal', /^Kolom awal disimpan/);
/** Sorot sepotong kalimat di dalam paragraf (kotaknya diukur dari hurufnya). */
const kata = async (R, d, potong, o) => {
  const b = await (await R.el(d)).evaluate((e, p) => {
    const w = document.createTreeWalker(e, NodeFilter.SHOW_TEXT), N = []; let s = ''; while (w.nextNode()) { N.push([w.currentNode, s.length]); s += w.currentNode.nodeValue; }
    const i = s.replace(/\s/g, ' ').indexOf(p); if (i < 0) return null; const cari = (k) => { const x = N.filter((n) => n[1] <= k).at(-1); return [x[0], k - x[1]]; };
    const r = document.createRange(); r.setStart(...cari(i)); r.setEnd(cari(i + p.length - 1)[0], cari(i + p.length - 1)[1] + 1); const q = r.getBoundingClientRect(); return { x: q.x, y: q.y, w: q.width, h: q.height };
  }, potong);
  if (!b) throw new Error(`potongan tidak ada: ${potong}`);
  R.tambah({ jenis: 'sorot', label: potong, ...o, kotak: { x: b.x - 4, y: b.y - 3, w: b.w + 8, h: b.h + 6 } });
};
const h2 = (t) => ({ css: 'h2', t }), kepala = (t) => ({ css: 'article h2', t, naik: 2 }), judulToko = (t) => ({ css: 'main h2', t }), barisToko = (t) => ({ css: 'main section', t: new RegExp(`^${t}`) });
const tombol = (t) => ({ css: 'button', t }), BN = { css: 'section[aria-label="Banner promo"] img', n: 0 }, BANNER = { css: 'section[aria-label="Banner promo"]' };
const tabKolom = (t) => ({ css: 'main button, main a, main [role=tab]', t: new RegExp(`^${t} \\d+ produk`) });
/** Baris banner ke-n di admin dan isinya. */
const bb = (n) => ({ css: 'article li', t: /Aktif$/, n }), rantai = (n) => ({ css: 'button[aria-label="Pilih link tujuan"]', n }), link = (n) => ({ css: 'input[placeholder^="Link tujuan"]', n }), diB = (n, css) => ({ css, dalam: bb(n) });
/** Baris Susunan Beranda. */
const br = (t) => ({ css: 'article li', t: new RegExp(`^${t}`) }), naik = (t) => ({ css: 'button[aria-label=Naik]', dalam: br(t) }), centang = (t) => ({ css: 'input[type=checkbox]', dalam: br(t) });
const menu = (t) => ({ css: 'main a, main button', t: new RegExp(`^${t}`) });
const lapis = (R, isi) => R.page.evaluate((h) => { document.getElementById('lapis')?.remove(); if (!h) return; const d = document.createElement('div'); d.id = 'lapis'; d.innerHTML = h; document.body.appendChild(d); }, isi);
const gbr = (n) => `data:image/jpeg;base64,${fs.readFileSync(path.join(__dirname, 'A25-gambar', `${n}.jpg`)).toString('base64')}`;
/** Contoh ukuran gambar banner: polos putih, bukan layar Kelolify. */
const GAYA = `<style>#lapis{position:fixed;inset:0;z-index:2147483000;background:#fff;font-family:Inter,sans-serif;color:#222126;padding:210px 20px 0}#lapis h3{font-size:20px;font-weight:800;margin:0 0 26px;text-align:center}
 #lapis .x{display:flex;align-items:center;gap:8px;margin-bottom:10px;margin-right:52px;font-weight:700;font-size:16px}#lapis .x i{flex:1;height:2px;background:#27228F}#lapis .r{display:flex;gap:10px}#lapis .y{display:flex;flex-direction:column;align-items:center;gap:6px;width:42px;font-weight:700;font-size:16px}#lapis .y i{flex:1;width:2px;background:#27228F}
 #lapis img{display:block;width:100%}#lapis .b{position:relative;flex:1;overflow:hidden;border-radius:10px}#lapis .g{position:absolute;left:0;right:0;background:rgba(20,18,40,.88);color:#fff;font-weight:700;font-size:15px;display:flex;align-items:center;justify-content:center}</style>`;
const ukuran = `${GAYA}<h3>Ukuran gambar banner</h3><div class=x><i></i><span id=lbr>1500 piksel</span><i></i></div><div class=r><div class=b id=bn><img src="${gbr('gamis')}"></div><div class=y><i></i><span id=tgi>600</span><i></i></div></div>`;
/** Lembar pilih gambar di HP (tiruan). */
const galeri = `<style>#lapis{position:fixed;inset:0;z-index:2147483000;background:rgba(0,0,0,.5);font-family:Inter,sans-serif;color:#222126}#lapis>div{position:absolute;left:0;right:0;bottom:0;background:#fff;border-radius:20px 20px 0 0;padding:18px 16px 190px}#lapis h3{font-size:17px;font-weight:800;margin:0 0 14px}
 #lapis button{display:block;width:100%;border:0;background:#f4f4f6;border-radius:12px;padding:8px;margin-bottom:10px;text-align:left;font:600 13px Inter}#lapis img{display:block;width:100%;aspect-ratio:5/2;object-fit:cover;border-radius:8px;margin-bottom:6px}</style><div><h3>Pilih gambar</h3><button id=g-gamis><img src="${gbr('gamis')}">banner-gamis.jpg</button><button id=g-lebaran><img src="${gbr('lebaran')}">banner-lebaran.jpg</button></div>`;
const pilihGambar = async (R, n, o1, o2) => {
  R.D.unggah = n; const jml = await R.page.evaluate(() => document.querySelectorAll('article li img').length);
  await R.klik(tombol('Tambah Banner'), { nama: 'Tambah Banner', ...o1, aksi: () => lapis(R, galeri) });
  await R.klik({ css: `#g-${n}` }, { nama: `gambar banner ${n}`, ...o2, aksi: async () => { await lapis(R, null); await R.page.locator('article input[type=file]').setInputFiles(path.join(__dirname, 'A25-gambar', `${n}.jpg`)); }, muat: () => R.el({ css: 'article li img', n: jml }, 15000) });
};
/** Halaman rail: dibangun dari kartu barang asli halaman depan dengan susunan halaman rail Kelolify (alamat rail aslinya belum ada di toko contoh). */
const halamanRail = async (R) => {
  await toko(R, barisToko('Koleksi Lebaran'), 400);
  const h = await R.page.evaluate(() => { for (let i = 0; i < 3; i++) [...document.querySelectorAll('button')].find((b) => /^Muat Lebih/.test(b.innerText))?.click(); return document.querySelector('main header') ? 1 : 0; });
  await R.jeda(1500); await R.page.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 500) { scrollTo(0, y); await new Promise((r) => setTimeout(r, 120)); } }); await R.tenang();
  const isi = await R.page.evaluate(() => {
    const G = [...document.querySelectorAll('main .grid.grid-cols-2')].at(-1), K = [...G.children], k = ['Gamis Zahira', 'Gamis Zahra', 'Tunik Kirana', 'Khimar Hanum'].map((n) => K.find((e) => e.innerText.includes(n + '\n') || e.innerText.includes(n))?.outerHTML);
    const ikon = [...document.querySelectorAll('main h2')].find((e) => e.innerText.trim() === 'Koleksi Lebaran').querySelector('svg').outerHTML; return { k, ikon };
  });
  if (isi.k.some((x) => !x)) throw new Error('kartu rail kurang');
  await R.buka('/promo');
  await R.page.evaluate(({ k, ikon }) => {
    const m = document.querySelector('main'), H = m.querySelector('header'); H.querySelector('h1').textContent = 'Koleksi Lebaran'; const w = H.parentElement; w.style.minHeight = '100vh'; [...w.children].forEach((e) => { if (e !== H) e.remove(); });
    const d = document.createElement('div'); d.innerHTML = `<section class="mx-3 mt-3 rounded-xl bg-white p-3 shadow-sm"><div class="flex items-start gap-2"><span class="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-shopeeSoft">${ikon}</span><div class="min-w-0 flex-1"><h2 class="min-w-0 break-words text-sm font-extrabold text-ink">Koleksi Lebaran</h2><p class="mt-0.5 text-[11px] font-semibold text-muted">4 produk · Ready Stock</p></div></div></section><section class="px-3 pb-10 pt-3"><div class="grid grid-cols-2 gap-2 lg:grid-cols-4 lg:gap-3 xl:grid-cols-5">${k.join('')}</div></section>`;
    w.append(...d.children); scrollTo(0, 0);
  }, isi);
  await R.tenang();
};
/** Formulir Rail Baru yang sudah terisi sampai bagian tertentu (untuk mengulang satu langkah saja). */
const nama = { css: 'input[placeholder="Koleksi Lebaran"]' }, slug = { css: 'input[placeholder="koleksi-lebaran"]' }, cari = { css: 'input[placeholder="Cari produk…"]' }, opsi = (t) => ({ css: 'button', t: new RegExp(`^${t}`) });
const hasil = (t) => ({ css: '.max-h-44 button', t: new RegExp(`^${t}( |$)`) }), chip = (t) => ({ css: 'span.rounded-full', t }), kolom = (l) => ({ css: 'label', t: l, naik: 1 });
const tulis = async (R, d, v) => { await (await R.el(d)).evaluate((e) => { e.focus({ preventScroll: true }); e.select?.(); }); await R.page.keyboard.type(v); await R.jeda(700); };
const pilihEmpat = async (R) => { for (const n of ['Gamis Zahira', 'Gamis Zahra', 'Tunik Kirana', 'Khimar Hanum']) { await tulis(R, cari, n); await (await R.el(hasil(n))).evaluate((e) => e.click()); await R.jeda(200); } await lepas(R); };
const formulir = async (R, sampai) => {
  await siap(R, { ...tokoJadi(), sections: susun(URUT, ['brands']), rails: [] }); await R.buka('/admin/rails/new'); if (sampai < 1) return;
  await tulis(R, nama, 'Koleksi Lebaran'); await lepas(R); await (await R.el({ css: 'button[aria-label=star]' })).evaluate((e) => e.click()); if (sampai < 2) return;
  await (await R.el(opsi('Produk tertentu'))).evaluate((e) => e.click()); await R.jeda(200);
  await pilihEmpat(R); if (sampai < 3) return;
  await (await R.el(opsi('Ready Stock'))).evaluate((e) => e.click()); if (sampai < 4) return;
  await (await R.el(opsi('Urutan pilihan saya'))).evaluate((e) => e.click()); await R.jeda(500);
};
const kartuRail = { css: 'main div.rounded-xl', t: /^Koleksi Lebaran/ }, label = (t) => ({ css: 'main span.rounded-full', t });

module.exports = {
  coba: async (R) => { await siap(R, tokoJadi()); await halamanRail(R); await R.foto('c1'); },
  s01: async (R) => {
    await siap(R, {}); await toko(R); await R.segmen('01');
    await R.gulir(330, 0, { k: 1, w: 'jadi,', ms: 1500 });
    await siap(R, tokoJadi()); await toko(R); await R.diam({ k: 2, w: 'ganti', label: 'toko sesudah diatur', ...T });
    await R.sorot(BANNER, { k: 2, w: 'pasang', w2: 'banner,', nama: 'banner', tepi: 0 });
    await R.gulir(barisToko('Koleksi Lebaran'), 420, { k: 3, w: 0.4, ms: 900 });
    await R.sorot(barisToko('Koleksi Lebaran'), { k: 3, w: 'baris', nama: 'Koleksi Lebaran', tepi: 0 });
    await siap(R, {}); await R.buka('/admin'); await R.diam({ k: 4, w: 0.05, label: 'halaman admin' });
    await R.klik(R.nav('Akun'), { k: 4, w: 'Akun', nama: 'Akun', muat: () => R.el({ t: 'admin@tokocontoh.id' }, 20000) });
    await R.gulir(menu('Tampilan Website'), 400, { k: 5, w: 'Geser', ms: 1000 });
    await R.klik(menu('Tampilan Website'), { k: 5, w: 'Tampilan', nama: 'Tampilan Website', muat: h2('Warna Tema') });
    await R.gulir(tombol('Simpan Susunan'), 480, { k: 6, w: 'empat', ms: 1700 });
    await R.sorot(tombol('Simpan Susunan'), { k: 6, w: 'tombol', nama: 'Simpan Susunan' });
    await R.gulir(0, 0, { k: 7, w: 'setiap', ms: 1200 });
    await R.sorot(tombol('Simpan Warna'), { k: 7, w: 'langsung', nama: 'Simpan Warna' });
    await R.buka(AK); await letak(R, menu('Tampilan Website'), 400); await R.diam({ k: 8, w: 0.05, label: 'Akun' });
    await R.sorot(menu('Tampilan Website'), { k: 8, w: 'menunya', nama: 'Tampilan Website', tepi: 0 });
  },
  s02: async (R) => {
    await siap(R, {}); await tw(R); await R.segmen('02');
    const kode = { css: 'article input[type=text], article input:not([type])', n: 0 }, warna = { css: 'input[type=color]' }, contoh = { css: 'button, span, p', t: 'Tombol', naik: 2 };
    await R.sorot(kepala('Warna Tema'), { k: 9, w: 'Warna', nama: 'Warna Tema', tepi: 2 });
    await R.sorot([{ t: 'Tombol' }, { t: 'Chip / Badge' }], { k: 10, w: 'Tombol', nama: 'tombol dan label', tepi: 5 });
    await R.sorot([{ css: 'button[aria-label^="Pakai warna"]', n: 0 }, { css: 'button[aria-label^="Pakai warna"]', n: -1 }], { k: 11, w: 'delapan', w2: 'pakai.', nama: 'delapan warna', tepi: 5 });
    await R.klik({ css: `button[aria-label="Pakai warna ${HIJAU}"]` }, { k: 11, w: 'hijau.', nama: 'hijau' });
    await R.sorot(contoh, { k: 12, w: 'langsung', nama: 'contoh', tepi: 2 });
    await R.sorot(warna, { k: 13, w: 'kotak', nama: 'kotak warna', tepi: 5 });
    await (await R.el(kode)).evaluate((e) => { e.focus({ preventScroll: true }); e.select(); });
    await R.ketik('#FDE047', { k: 14, w: 'ketik', per: 0.16, label: 'kode warna' }); await lepas(R);
    await R.sorot([{ t: 'Tombol' }, { t: 'Chip / Badge' }], { k: 15, w: 'warna', nama: 'warna terlalu muda', tepi: 5 });
    await R.klik({ css: `button[aria-label="Pakai warna ${HIJAU}"]` }, { k: 16, w: 0.35, nama: 'hijau' });
    await R.klik(tombol('Simpan Warna'), { k: 16, w: 'Simpan', nama: 'Simpan Warna', muat: () => pesan(R, /^Warna tema disimpan/) });
    await R.sorot({ css: 'p', t: /^Warna tema disimpan/ }, { k: 17, w: 'sekitar', nama: 'pesan tersimpan', tepi: 0 });
    await R.jeda(300); await toko(R); await R.diam({ k: 18, w: 0.05, label: 'toko hijau' });
    await R.sorot({ t: 'Masuk', naik: 'tombol' }, { k: 18, w: 'tokonya', w2: 'ganti.', nama: 'tombol toko' });
    await tw(R); await R.diam({ k: 18, w: 'Tombol', label: 'admin hijau' });
    await R.sorot(tombol('Simpan Warna'), { k: 18, w: 'admin', nama: 'tombol admin' });
    await R.sorot(tombol('Reset ke Bawaan'), { k: 19, w: 'Klik', nama: 'Reset ke Bawaan' });
    await R.sorot(tombol('Reset ke Bawaan'), { k: 20, w: 'langsung', w2: 'diklik', nama: 'Reset ke Bawaan' });
  },
  s03: async (R) => {
    await siap(R, { warna: HIJAU }); await tw(R, kepala('Banner Beranda'), 300); await R.segmen('03');
    await R.sorot(kepala('Banner Beranda'), { k: 21, w: 'Banner', nama: 'Banner Beranda', tepi: 2 });
    R.D.banners = [banner('gamis')]; await toko(R); await R.diam({ k: 22, w: 0.05, label: 'toko berbanner' });
    await R.sorot(BANNER, { k: 22, w: 'gambar', nama: 'banner', tepi: 0 });
    R.D.banners = DUA(); await toko(R); await R.diam({ k: 23, w: 'koleksi', label: 'contoh banner lain', ...T });
    await R.sorot(BANNER, { k: 23, w: 'promo,', nama: 'banner', tepi: 0 });
    R.D.banners = []; await lapis(R, ukuran); await R.diam({ k: 24, w: 0.05, label: 'ukuran banner' });
    await R.sorot({ css: '#lbr' }, { k: 24, w: 3.9, w2: 4.8, nama: '1500 piksel', tepi: 8 });
    await R.sorot({ css: '#tgi' }, { k: 24, w: 5.25, nama: '600 piksel', tepi: 8 });
    await R.page.evaluate(() => { document.querySelector('#lapis h3').textContent = 'Kalau gambarnya kotak'; document.querySelector('#lapis .x').style.visibility = document.querySelector('#lapis .y').style.visibility = 'hidden'; document.querySelector('#bn').insertAdjacentHTML('beforeend', '<div class=g style="top:0;height:30%">terpotong</div><div class=g style="bottom:0;height:30%">terpotong</div>'); const i = document.querySelector('#bn img'); i.style.cssText = 'aspect-ratio:1;object-fit:cover'; });
    await R.diam({ k: 25, w: 'lain,', label: 'gambar kotak terpotong', ...T });
    await R.sorot({ css: '#bn .g', n: 0 }, { k: 25, w: 'pinggir', nama: 'pinggir terpotong', tepi: 0 });
    await lapis(R, ukuran); await R.page.evaluate(() => { document.querySelector('#lapis h3').textContent = 'Tulisan penting di tengah'; document.querySelector('#bn').insertAdjacentHTML('beforeend', '<div id=tgh style="position:absolute;left:29%;right:29%;top:14%;bottom:12%"></div>'); });
    await R.diam({ k: 26, w: 0.1, label: 'tulisan di tengah', ...T });
    await R.sorot({ css: '#tgh' }, { k: 26, w: 'tulisan', nama: 'tulisan di tengah', tepi: 0 });
    await tw(R, kepala('Banner Beranda'), 300); await R.diam({ k: 27, w: 0, label: 'Banner Beranda' });
    await pilihGambar(R, 'gamis', { k: 27, w: 'Tambah' }, { k: 27, w: 'gambarnya.' });
    await R.sorot(bb(0), { k: 28, w: 'daftar,', nama: 'banner di daftar', tepi: 0 });
    await SB(R, { k: 29, w: 'Simpan' });
    await toko(R); await R.diam({ k: 29, w: 'pelanggan', label: 'banner tampil' });
  },
  s04: async (R) => {
    await siap(R, { warna: HIJAU, banners: [banner('gamis')] }); await tw(R, bb(0), 330); await R.segmen('04');
    const tab = (t) => ({ css: '.fixed button.rounded-full', t }), isian = { css: '.fixed input' };
    await R.sorot(link(0), { k: 30, w: 'link', nama: 'Link tujuan', tepi: 3 });
    await R.klik(rantai(0), { k: 31, w: 'rantai', nama: 'gambar rantai', muat: 'Pilih Tujuan Link' });
    await R.sorot(['Halaman', 'Produk', 'Kategori', 'Merek', 'URL Manual'].map(tab), { k: 32, w: 'lima', nama: 'lima pilihan', tepi: 5 });
    await R.sorot(tab('Halaman'), { k: 33, w: 'Halaman,', w2: 'membuka', nama: 'Halaman' });
    await R.gulir({ css: '.fixed button', t: /^Cari Mitra/ }, 560, { k: 33, w: 'menu', ms: 450 });
    await R.sorot({ css: '.fixed button', t: /^Cari Mitra/ }, { k: 33, w: 'misalnya', nama: 'Cari Mitra', tepi: 0 });
    await R.klik(tab('Produk'), { k: 34, w: 'Produk,', nama: 'Produk', muat: () => R.el({ css: '.fixed button', t: /^Gamis Zahira/ }, 20000) });
    await (await R.el(isian)).evaluate((e) => e.focus({ preventScroll: true }));
    await R.ketik('zahira', { k: 34, w: 'Ketik', per: 0.12, tunggu: true, label: 'cari produk' });
    await R.sorot({ css: '.fixed button', t: /^Gamis Zahira/ }, { k: 34, w: 'lalu', nama: 'Gamis Zahira', tepi: 0 });
    await R.klik(tab('Kategori'), { k: 35, w: 'Kategori', nama: 'Kategori' });
    await R.klik(tab('Merek'), { k: 35, w: 'Merek,', nama: 'Merek' });
    await R.klik(tab('URL Manual'), { k: 36, w: 'URL', nama: 'URL Manual', muat: isian });
    await (await R.el(isian)).evaluate((e) => e.focus({ preventScroll: true }));
    await R.ketik('https://instagram.com/toko', { k: 36, w: 'misalnya', per: 0.06, label: 'link Instagram' });
    await R.klik(tab('Kategori'), { k: 37, w: 'Kategori,', nama: 'Kategori', muat: { css: '.fixed button', t: 'Gamis' } });
    await R.klik({ css: '.fixed button', t: 'Gamis' }, { k: 37, w: 'Gamis.', nama: 'Gamis' });
    await R.sorot(link(0), { k: 38, w: 'Linknya', w2: 'sendiri.', nama: 'link terisi', tepi: 3 });
    await SB(R, { k: 38, w: 'Simpan' });
    await R.sorot(link(0), { k: 39, w: 'linknya', nama: 'link tujuan', tepi: 3 });
  },
  s05: async (R) => {
    await siap(R, { warna: HIJAU, banners: [banner('gamis', { link: '/kategori?cat=Gamis' })] }); await tw(R, bb(0), 330); await R.segmen('05');
    await kata(R, { css: 'article p', t: /^Carousel gambar/ }, 'maks 8', { k: 40, w: 'maksimal', nama: 'maksimal 8' });
    await pilihGambar(R, 'lebaran', { k: 41, w: 'tambah' }, { k: 41, w: 'Lebaran.' });
    R.D.banners = DUA().reverse(); await toko(R); await R.diam({ k: 42, w: 0.05, label: 'dua banner di toko' });
    await R.gulir({ css: 'section[aria-label="Banner promo"] img', n: 1 }, -1, { k: 42, w: 'bergantian', ms: 600 });
    R.D.banners = DUA().reverse(); await tw(R, bb(1), 380); await R.diam({ k: 43, w: 0.05, label: 'dua banner di daftar' });
    await R.sorot([diB(1, 'button[aria-label=Naik]'), diB(1, 'button[aria-label=Turun]')], { k: 43, w: 'panah', nama: 'panah naik dan turun', tepi: 3 });
    await R.klik(diB(1, 'button[aria-label=Naik]'), { k: 44, w: 'atas', nama: 'panah atas' });
    await R.sorot(bb(0), { k: 44, w: 'tampil', nama: 'banner paling atas', tepi: 0 });
    await R.klik(diB(1, 'label'), { k: 45, w: 'Aktif.', nama: 'Aktif' });
    await R.sorot(bb(1), { k: 46, w: 'masih', nama: 'banner nonaktif', tepi: 0 });
    await R.sorot(diB(1, 'button[aria-label=Hapus]'), { k: 47, w: 'klik', nama: 'tempat sampah', tepi: 3 });
    await R.klik(diB(1, 'label'), { k: 48, w: 'selesai', nama: 'Aktif' });
    await SB(R, { k: 48, w: 'Simpan' });
  },
  s06: async (R) => {
    await siap(R, { warna: HIJAU, banners: DUA() }); await tw(R, kepala('Kolom Awal Beranda'), 300); await R.segmen('06');
    const tb = (t) => ({ css: 'article button[aria-pressed]', t: new RegExp(`^${t}`) });
    await R.sorot(kepala('Kolom Awal Beranda'), { k: 49, w: 'Kolom', nama: 'Kolom Awal Beranda', tepi: 2 });
    await toko(R, tabKolom('Pre-Order'), 360); await R.diam({ k: 50, w: 0.05, label: 'dua kolom di toko' });
    await R.sorot([tabKolom('Pre-Order'), tabKolom('Ready Stock')], { k: 50, w: 'dua', nama: 'dua kolom', tepi: 2 });
    await tw(R, tb('Pre-Order'), 380); await R.diam({ k: 51, w: 0.05, label: 'pilihan kolom awal' });
    await R.sorot([tb('Pre-Order'), tb('Ready Stock')], { k: 51, w: 'pilih', nama: 'pilihan kolom', tepi: 2 });
    await R.sorot(tb('Pre-Order'), { k: 52, w: 'jualan', nama: 'Pre-Order', tepi: 0 });
    await R.klik(tb('Ready Stock'), { k: 53, w: 'Ready', nama: 'Ready Stock' });
    await R.sorot(tb('Ready Stock'), { k: 54, w: 'pakai', w2: 'Stock.', nama: 'Ready Stock', tepi: 0 });
    await SK(R, { k: 54, w: 'Simpan' });
    await kata(R, { css: 'article p', t: /^Kolom yang terbuka/ }, 'katalog reseller', { k: 55, w: 'katalog', nama: 'katalog mitra' });
  },
  s07: async (R) => {
    await siap(R, { warna: HIJAU, banners: DUA(), kolom: 'ready_stock' }); await tw(R, kepala('Susunan Beranda'), 300); await R.segmen('07');
    const bahas = async (ts, k, w, w2, g = 0, ms = 400) => { await R.gulir(br(ts[0]), 390, { k, w: g, ms }); await R.sorot(ts.map(br), { k, w, w2, nama: ts[0].replace(/\\/g, ''), tepi: 1 }); };
    await R.sorot(kepala('Susunan Beranda'), { k: 56, w: 'Susunan', nama: 'Susunan Beranda', tepi: 2 });
    await R.gulir(br('Rail PO'), 480, { k: 57, w: 'beberapa', ms: 1300 });
    await bahas(['Strip Program Poin'], 58, 'Strip'); await bahas(['Rail Promo'], 59, 'Promo,'); await bahas(['Bundling Hemat'], 60, 'Hemat,'); await bahas(['Tile Kategori', 'Chip Merek'], 61, 'Kategori');
    await bahas(['Rail PO'], 62, 'PO'); await bahas(['Rail Terakhir'], 63, 'Terakhir'); await bahas(['Rail Produk Terbaru'], 64, 'Produk'); await bahas(['Logo Media'], 65, 'Media');
    await R.gulir(br('Rail Promo'), 330, { k: 66, w: 0, ms: 600 });
    await R.sorot([br('Rail Promo'), br('Bundling Hemat')], { k: 66, w: 'bundling,', w2: 'tampil', nama: 'Promo dan bundling', tepi: 1 });
    await R.gulir(br('Logo Media'), 480, { k: 66, w: 'kalau', ms: 600 });
    await R.sorot(br('Logo Media'), { k: 66, w: 'isinya', nama: 'Logo Media Sosial', tepi: 1 });
  },
  s08: async (R) => {
    await siap(R, { warna: HIJAU, banners: DUA(), kolom: 'ready_stock' }); await tw(R, br('Rail PO'), 380); await R.segmen('08');
    const N = 'Rail Produk Terbaru';
    await R.sorot([naik('Tile Kategori'), { css: 'button[aria-label=Turun]', dalam: br(N) }], { k: 67, w: 'bisa', nama: 'panah urutan', tepi: 3 });
    await R.sorot(br(N), { k: 68, w: 'Produk', w2: 'taruh', nama: N, tepi: 1 });
    await R.sorot(br('Tile Kategori'), { k: 68, w: 'atas', nama: 'Tile Kategori', tepi: 1 });
    for (const w of [0.7, 1.62, 2.54, 3.46]) await R.klik(naik(N), { k: 69, w, nama: 'panah atas', gerak: 'lebur' });
    await R.sorot(centang('Chip Merek'), { k: 70, w: 'Hilangkan', nama: 'centang', tepi: 6 });
    await R.klik(centang('Chip Merek'), { k: 71, w: 'Chip', nama: 'Chip Merek' });
    await R.gulir(br('Strip Program Poin'), 380, { k: 72, w: 0, ms: 500 });
    await R.sorot({ t: 'posisi tetap' }, { k: 72, w: 'tidak', nama: 'posisi tetap', tepi: 5 });
    await kata(R, { css: 'article p', t: /^Nyalakan\/matikan/ }, 'selalu tampil paling bawah', { k: 73, w: 'Rekomendasi', nama: 'Rekomendasi paling bawah' });
    await R.gulir(tombol('Simpan Susunan'), 480, { k: 74, w: 0, ms: 800 });
    await SS(R, { k: 74, w: 'Simpan' });
    await toko(R, judulToko('Kategori'), 520); await R.diam({ k: 75, w: 0.05, label: 'susunan baru di toko' });
    await R.sorot(judulToko('Produk Terbaru'), { k: 75, w: 'Produk', w2: 'ada', nama: 'Produk Terbaru', tepi: 6 });
    await R.sorot(judulToko('Kategori'), { k: 75, w: 'atas', nama: 'Kategori', tepi: 6 });
  },
  s09: async (R) => {
    const D = { warna: HIJAU, banners: DUA(), kolom: 'ready_stock', sections: susun(URUT, ['brands']) };
    await siap(R, D); await toko(R, barisToko('Produk Terbaru'), 400); await R.segmen('09');
    await R.sorot(barisToko('Produk Terbaru'), { k: 76, w: 'baris', nama: 'Produk Terbaru', tepi: 0 });
    await R.sorot(judulToko('Produk Terbaru'), { k: 77, w: 'diatur', nama: 'Produk Terbaru', tepi: 6 });
    await R.gulir({ css: 'main h2', t: 'Rekomendasi' }, 210, { k: 78, w: 'kalanya', ms: 1200 });
    await siap(R, { ...tokoJadi() }); await toko(R, barisToko('Koleksi Lebaran'), 400); await R.diam({ k: 79, w: 'koleksi', label: 'rail Koleksi Lebaran' });
    await R.sorot(barisToko('Koleksi Lebaran'), { k: 79, w: 'Lebaran,', nama: 'Koleksi Lebaran', tepi: 0 });
    await R.sorot(judulToko('Koleksi Lebaran'), { k: 80, w: 'Rail', nama: 'Koleksi Lebaran', tepi: 6 });
    await R.gulir({ css: 'main section a', t: /Khimar Hanum/ }, -1, { k: 81, w: 'digeser', ms: 900 });
    await siap(R, D); await R.buka(TW); await R.diam({ k: 82, w: 0.05, label: 'Tampilan Website' });
    await R.klik(R.nav('Akun'), { k: 82, w: 'Akun,', nama: 'Akun', muat: () => R.el({ t: 'admin@tokocontoh.id' }, 20000) });
    await R.gulir(menu('Rail Custom Beranda'), 400, { k: 82, w: 'geser', ms: 1000 });
    await R.klik(menu('Rail Custom Beranda'), { k: 83, w: 'Rail', nama: 'Rail Custom Beranda', muat: 'Belum ada rail custom' });
    await R.klik(opsi('Buat Rail Baru').css ? { css: 'main a', t: 'Buat Rail Baru' } : 0, { k: 83, w: 'Buat', nama: 'Buat Rail Baru', muat: nama });
  },
  s10: async (R) => {
    await formulir(R, 0); await letak(R, nama, 260); await R.segmen('10');
    await (await R.el(nama)).evaluate((e) => e.focus({ preventScroll: true }));
    await R.sorot(nama, { k: 84, w: 'Nama', w2: 'dulu,', nama: 'Nama rail', tepi: 3 });
    await R.ketik('Koleksi Lebaran', { k: 84, w: 'misalnya', per: 0.1, label: 'nama rail' }); await lepas(R);
    await kata(R, { css: 'p', t: /^Judul yang tampil di beranda/ }, 'Judul yang tampil di beranda', { k: 85, w: 'judul', nama: 'judul di beranda' });
    await R.sorot(slug, { k: 86, w: 'halaman', nama: 'Alamat halaman', tepi: 3 });
    await kata(R, { css: 'p', t: /^Huruf kecil/ }, 'bisa dibagikan ke pembeli', { k: 87, w: 'linknya', nama: 'bisa dibagikan' });
    await R.sorot([{ t: '/rail/' }, slug], { k: 88, w: 'alamatnya', nama: 'alamat jangan diganti', tepi: 3 });
    await R.sorot(slug, { k: 89, w: 'link', nama: 'alamat lama', tepi: 3 });
    await R.gulir({ css: 'textarea' }, 380, { k: 90, w: 0, ms: 450 });
    await R.sorot({ css: 'textarea' }, { k: 90, w: 'boleh', nama: 'Keterangan', tepi: 3 });
    await R.klik({ css: 'button[aria-label=star]' }, { k: 91, w: 'gambar', nama: 'gambar kecil' });
  },
  s11: async (R) => {
    await formulir(R, 1); await letak(R, { css: 'textarea' }, 380); await R.segmen('11');
    const P = opsi('Produk tertentu'), K = opsi('Kategori tertentu'), M = opsi('Merek tertentu');
    await R.gulir(h2('2 · Isi Rail'), 200, { k: 92, w: 0, ms: 700 });
    await R.sorot([P, K, M], { k: 92, w: 'tiga', nama: 'tiga cara', tepi: 3 });
    await R.klik(P, { k: 93, w: 'Produk', nama: 'Produk tertentu', muat: cari });
    await R.gulir(cari, 420, { k: 94, w: 0, ms: 350 });
    await (await R.el(cari)).evaluate((e) => e.focus({ preventScroll: true }));
    await R.ketik('gamis zahira', { k: 94, w: 0.5, per: 0.12, label: 'cari produk' });
    await R.el(hasil('Gamis Zahira')); await R.diam({ k: 94, w: 2.0, label: 'hasil cari' }); await R.klik(hasil('Gamis Zahira'), { k: 94, w: 'klik', nama: 'Gamis Zahira' });
    for (const [n, w0, w] of [['Gamis Zahra', 1.9, 'Zahra,'], ['Tunik Kirana', 3.1, 'Kirana,'], ['Khimar Hanum', 4.35, 'Hanum.']]) {
      await tulis(R, cari, n.toLowerCase()); await R.el(hasil(n)); await R.diam({ k: 95, w: w0, label: `cari ${n}`, ...T }); await R.klik(hasil(n), { k: 95, w, nama: n });
    }
    await lepas(R);
    await R.sorot({ css: 'button', dalam: chip('Khimar Hanum') }, { k: 96, w: 'tanda', nama: 'tanda silang', tepi: 5 });
    await R.sorot(['Gamis Zahira', 'Gamis Zahra', 'Tunik Kirana', 'Khimar Hanum'].map(chip), { k: 97, w: 'barang', nama: 'empat barang', tepi: 4 });
  },
  s12: async (R) => {
    await formulir(R, 2); await letak(R, opsi('Kategori tertentu'), 320); await R.segmen('12');
    const P = opsi('Produk tertentu'), K = opsi('Kategori tertentu'), M = opsi('Merek tertentu'), isian = (j) => ({ css: `input[placeholder="Cari ${j}…"]` });
    await R.klik(K, { k: 98, w: 'Kategori', nama: 'Kategori tertentu', muat: isian('kategori') });
    await (await R.el(isian('kategori'))).evaluate((e) => e.focus({ preventScroll: true }));
    await R.ketik('gamis', { k: 98, w: 'Misalnya', per: 0.1, label: 'cari kategori' });
    await R.klik(hasil('Gamis'), { k: 98, w: 'Gamis.', nama: 'Gamis' }); await lepas(R);
    await R.sorot(chip('Gamis'), { k: 99, w: 'kategori', nama: 'Gamis', tepi: 4 });
    await R.klik(M, { k: 100, w: 'Merek', nama: 'Merek tertentu', muat: isian('merek') });
    await (await R.el(isian('merek'))).evaluate((e) => e.focus({ preventScroll: true }));
    await R.ketik('naura', { k: 100, w: 'sama,', per: 0.1, label: 'cari merek' });
    await R.klik(hasil('Naura Daily'), { k: 100, w: 'mereknya.', nama: 'Naura Daily' }); await lepas(R);
    await R.sorot([K, M], { k: 101, w: 'boleh', nama: 'boleh lebih dari satu', tepi: 3 });
    await R.sorot(chip('Naura Daily'), { k: 102, w: 'barang', w2: 'kategori', nama: 'Naura Daily', tepi: 4 });
    await R.sorot([K, M], { k: 102, w: 'merek', nama: 'ikut masuk sendiri', tepi: 3 });
    await R.klik(P, { k: 103, w: 'Produk', nama: 'Produk tertentu', muat: cari });
    // aplikasi membuang pilihan produk begitu kategori/merek dipilih, jadi empat produk dipilih lagi di luar kamera
    await pilihEmpat(R); await letak(R, K, 320); await R.diam({ k: 103, w: 2.75, label: 'empat produk dipilih lagi', ...T });
  },
  s13: async (R) => {
    await formulir(R, 2); await letak(R, opsi('Kategori tertentu'), 320); await R.segmen('13');
    const A = opsi('Keduanya'), B = opsi('Pre-Order'), C = opsi('Ready Stock');
    await R.gulir(h2('3 · Penempatan di Beranda'), 230, { k: 104, w: 0, ms: 800 });
    await R.sorot(h2('3 · Penempatan di Beranda'), { k: 104, w: 'Penempatan', w2: 'Beranda.', nama: 'Penempatan di Beranda', tepi: 6 });
    await R.sorot({ css: 'label', t: 'Tampil di kolom' }, { k: 104, w: 'Tampil', nama: 'Tampil di kolom', tepi: 5 });
    await R.sorot(A, { k: 105, w: 'barisnya', nama: 'Keduanya', tepi: 1 }); await R.sorot(B, { k: 106, w: 'isinya', nama: 'Pre-Order', tepi: 1 }); await R.sorot(C, { k: 107, w: 'isinya', nama: 'Ready Stock', tepi: 1 });
    await R.klik(C, { k: 108, w: 'Ready', nama: 'Ready Stock' });
  },
  s14: async (R) => {
    await formulir(R, 3); await letak(R, h2('3 · Penempatan di Beranda'), 230); await R.segmen('14');
    const A = opsi('Urutan pilihan saya'), B = opsi('Terbaru'), C = opsi('PO segera ditutup'), J = { css: 'input[inputmode=numeric]' };
    await R.gulir(B, 400, { k: 109, w: 0, ms: 500 });
    await R.sorot([A, B, C], { k: 109, w: 'tiga', nama: 'Urutan produk', tepi: 3 });
    await R.klik(A, { k: 110, w: 'pilihan', nama: 'Urutan pilihan saya' });
    await R.sorot(A, { k: 110, w: 'sesuai', nama: 'Urutan pilihan saya', tepi: 1 });
    await R.gulir(chip('Tunik Kirana'), 400, { k: 111, w: 0.2, ms: 700 });
    await R.sorot(['Gamis Zahira', 'Gamis Zahra', 'Tunik Kirana', 'Khimar Hanum'].map(chip), { k: 111, w: 'produknya,', nama: 'produk pilihan', tepi: 4 });
    await R.sorot(opsi('Produk tertentu'), { k: 112, w: 'khusus', nama: 'Produk tertentu', tepi: 1 });
    await R.gulir(B, 400, { k: 113, w: 0, ms: 600 });
    await R.sorot(B, { k: 113, w: 'barang', nama: 'Terbaru', tepi: 1 }); await R.sorot(C, { k: 114, w: 'PO#2', nama: 'PO segera ditutup', tepi: 1 });
    await R.gulir(J, 400, { k: 115, w: 0, ms: 450 });
    await R.sorot(J, { k: 115, w: 'produk', nama: 'Jumlah produk di beranda', tepi: 3 });
    await kata(R, { css: 'p', t: /Halaman rail selalu menampilkan semuanya/ }, 'Halaman rail selalu menampilkan semuanya', { k: 116, w: 'Sisanya', nama: 'halaman rail menampilkan semuanya' });
  },
  s15: async (R) => {
    await formulir(R, 4); await letak(R, { css: 'input[inputmode=numeric]' }, 400); await R.el({ css: 'li', t: /Khimar Hanum/ }, 15000); await R.segmen('15');
    const pr = { css: 'section li', t: /Ready$/, n: 0 }, pz = { css: 'section li', t: /Ready$/, n: -1 }, aktif = { css: 'label', t: 'Rail aktif' };
    await R.gulir(h2('4 · Pratinjau Isi Rail'), 230, { k: 117, w: 0.2, ms: 800 });
    await R.sorot(h2('4 · Pratinjau Isi Rail'), { k: 117, w: 'Pratinjau', nama: 'Pratinjau Isi Rail', tepi: 6 });
    await R.sorot([pr, pz], { k: 118, w: 'contoh', nama: 'contoh barang', tepi: 3 });
    await kata(R, { css: 'p', t: /^Beberapa contoh produk/ }, 'Produk PO yang sudah ditutup & produk nonaktif', { k: 119, w: 'PO', nama: 'PO ditutup dan produk nonaktif' });
    await R.sorot([pr, pz], { k: 120, w: 'isinya', w2: 'muncul', nama: 'isi rail', tepi: 3 });
    await R.gulir(aktif, 330, { k: 121, w: 0, ms: 450 });
    await R.sorot(aktif, { k: 121, w: 'Rail', w2: 'dicentang,', nama: 'Rail aktif', tepi: 5 });
    await R.gulir(tombol('Simpan Rail'), 480, { k: 121, w: 'lalu', ms: 350 });
    await R.klik(tombol('Simpan Rail'), { k: 121, w: 3.75, nama: 'Simpan Rail', muat: 'Tampil di beranda' });
    await R.sorot(kartuRail, { k: 122, w: 'Koleksi', w2: 'daftar,', nama: 'Koleksi Lebaran', tepi: 1 });
    await R.sorot(label('Tampil di beranda'), { k: 122, w: 'labelnya', nama: 'Tampil di beranda', tepi: 5 });
  },
  s16: async (R) => {
    const D = { ...tokoJadi(), sections: susun(URUT, ['brands']) }; await siap(R, D); await R.buka(RL); await R.segmen('16');
    await toko(R); await R.diam({ k: 123, w: 'lalu', label: 'halaman depan toko' });
    await R.gulir(barisToko('Koleksi Lebaran'), 400, { k: 124, w: 0, ms: 1100 });
    await R.sorot(barisToko('Koleksi Lebaran'), { k: 124, w: 'ada', nama: 'Koleksi Lebaran', tepi: 0 });
    await R.gulir({ css: 'main section a', t: /Khimar Hanum/ }, -1, { k: 125, w: 'menggesernya', ms: 700 });
    await R.klik({ css: 'button', t: 'Lihat Semua', dalam: barisToko('Koleksi Lebaran') }, { k: 125, w: 'Lihat', nama: 'Lihat Semua', aksi: () => halamanRail(R) });
    await R.gulir(200, 0, { k: 126, w: 'isinya', ms: 900 });
    await siap(R, D); await R.buka(RL); await R.diam({ k: 127, w: 0.05, label: 'daftar rail' });
    await R.sorot({ css: 'main a', t: 'Lihat' }, { k: 127, w: 'lewat', nama: 'Lihat' });
    await R.sorot({ css: 'main p', t: '/rail/koleksi-lebaran' }, { k: 128, w: 'linknya,', nama: 'alamat rail', tepi: 4 });
  },
  s17: async (R) => {
    const D = { ...tokoJadi(), sections: [...susun(URUT, ['brands']), { key: kunciRail, enabled: true }] }, N = 'Rail: Koleksi Lebaran'; await siap(R, D); await toko(R, barisToko('Koleksi Lebaran'), 400); await R.segmen('17');
    await R.sorot(barisToko('Koleksi Lebaran'), { k: 129, w: 'urutan', nama: 'rail paling bawah', tepi: 0 });
    await R.buka(AK); await letak(R, menu('Tampilan Website'), 400); await R.diam({ k: 130, w: 0.05, label: 'Akun' });
    await R.klik(menu('Tampilan Website'), { k: 130, w: 'Tampilan', nama: 'Tampilan Website', muat: h2('Warna Tema') });
    await R.gulir(br(N), 420, { k: 131, w: 0, ms: 1200 });
    await R.sorot(br(N), { k: 131, w: 'Rail:', nama: N, tepi: 1 });
    await R.klik(naik(N), { k: 132, w: 'panah', nama: 'panah atas', gerak: 'lebur' });
    for (let i = 0; i < 7; i++) { await R.page.evaluate(() => { scrollBy(0, 0); }); await (await R.el(naik(N))).evaluate((e) => e.click()); await letak(R, br(N), 356); await R.diam({ k: 132, w: 1.25 + i * .28, label: `naik ${i + 2}`, ...T }); }
    await R.sorot(br(N), { k: 132, w: 'atas', nama: 'di atas Rail Promo', tepi: 1 });
    await R.gulir(tombol('Simpan Susunan'), 480, { k: 133, w: 0, ms: 600 });
    await SS(R, { k: 133, w: 'Simpan' });
    await toko(R, barisToko('Koleksi Lebaran'), 480); await R.diam({ k: 133, w: 'Sekarang', label: 'rail di atas' });
    await R.sorot(judulToko('Koleksi Lebaran'), { k: 133, w: 'terlihat', nama: 'Koleksi Lebaran', tepi: 6 });
  },
  s18: async (R) => {
    await siap(R, tokoJadi()); await toko(R); await R.segmen('18');
    const isian = { css: '.fixed input' };
    await R.sorot(BANNER, { k: 134, w: 'Banner', nama: 'banner Lebaran', tepi: 0 });
    await tw(R, bb(0), 330); await R.diam({ k: 135, w: 0.05, label: 'Banner Beranda' });
    await R.klik(rantai(0), { k: 135, w: 'rantai', nama: 'gambar rantai', muat: 'Pilih Tujuan Link' });
    await R.klik({ css: '.fixed button.rounded-full', t: 'URL Manual' }, { k: 135, w: 'URL', nama: 'URL Manual', muat: isian });
    await (await R.el(isian)).evaluate((e) => e.focus({ preventScroll: true }));
    await R.ketik('/rail/koleksi-lebaran', { k: 136, w: 1.6, per: 0.2, label: 'alamat rail' }); await lepas(R);
    await R.klik(tombol('Pakai Link Ini'), { k: 137, w: 'Pakai', nama: 'Pakai Link Ini' });
    await SB(R, { k: 137, w: 'Simpan' });
    await toko(R); await R.diam({ k: 138, w: 0.05, label: 'halaman depan toko' });
    await R.klik(BANNER, { k: 138, w: 'diklik,', nama: 'banner Lebaran', aksi: () => halamanRail(R) });
    await siap(R, tokoJadi()); await toko(R); await R.diam({ k: 139, w: 0.05, label: 'halaman depan toko' });
    await R.sorot(BANNER, { k: 139, w: 0.5, w2: 'tampil', nama: 'banner', tepi: 0 });
    await R.gulir(barisToko('Koleksi Lebaran'), 420, { k: 139, w: 'toko', ms: 700 });
  },
  s19: async (R) => {
    await siap(R, tokoJadi()); const N = 'Rail: Koleksi Lebaran', D = R.D;
    await R.buka(RL); await R.segmen('19');
    await R.sorot(kartuRail, { k: 140, w: 'tiga', nama: 'Koleksi Lebaran', tepi: 1 });
    await tw(R, br(N), 330); await R.diam({ k: 141, w: 0.05, label: 'Susunan Beranda' });
    await R.klik(centang(N), { k: 141, w: 'centangnya', nama: 'centang rail' });
    await R.gulir(tombol('Simpan Susunan'), 480, { k: 141, w: 'Beranda,', ms: 450 });
    await SS(R, { k: 141, w: 3.95 });
    await toko(R, judulToko('Produk Terbaru'), 380); await R.diam({ k: 142, w: 0.1, label: 'rail tidak tampil' });
    D.sections = susun(atasi(), ['brands']); await halamanRail(R); await R.diam({ k: 142, w: 'linknya', label: 'halaman rail masih terbuka' });
    D.sections = susun(atasi(), ['brands', kunciRail]); await R.buka(RL); await R.diam({ k: 143, w: 0.05, label: 'daftar rail' });
    await R.sorot(label('Disembunyikan di beranda'), { k: 143, w: 'labelnya', nama: 'Disembunyikan di beranda', tepi: 5 });
    D.sections = susun(atasi(), ['brands']);
    await R.klik(tombol('Matikan'), { k: 144, w: 'Matikan', nama: 'Matikan', muat: label('Nonaktif') });
    await R.sorot(label('Nonaktif'), { k: 144, w: 'Labelnya', nama: 'Nonaktif', tepi: 5 });
    await toko(R, judulToko('Produk Terbaru'), 380); await R.diam({ k: 145, w: 0.1, label: 'rail hilang' });
    await R.page.goto(`${R.B}/rail/koleksi-lebaran`, { waitUntil: 'domcontentloaded' }); await R.tenang(); await R.diam({ k: 145, w: 'linknya', label: 'halaman rail tidak ada' });
    await R.buka(RL); await R.diam({ k: 146, w: 0.1, label: 'daftar rail' });
    await R.klik(tombol('Nyalakan'), { k: 146, w: 'Nyalakan,', nama: 'Nyalakan', muat: tombol('Matikan') });
    await R.sorot({ css: 'main a', t: 'Edit' }, { k: 146, w: 'isinya', nama: 'Edit' });
    await R.sorot(tombol('Hapus'), { k: 147, w: 'Hapus,', nama: 'Hapus' });
    await toko(R, { css: 'main h2', t: 'Rekomendasi' }, 220); await R.diam({ k: 148, w: 'Produknya', label: 'produk tetap ada' });
  },
  s20: async (R) => {
    await siap(R, tokoJadi()); await toko(R); await R.segmen('20');
    await R.sorot(BANNER, { k: 150, w: 'banner,', nama: 'banner', tepi: 0 });
    await R.gulir(barisToko('Koleksi Lebaran'), 420, { k: 151, w: 0, ms: 700 });
    await R.sorot(judulToko('Koleksi Lebaran'), { k: 151, w: 'paling', nama: 'baris paling atas', tepi: 6 });
    await R.sorot(barisToko('Koleksi Lebaran'), { k: 152, w: 'rail', nama: 'Koleksi Lebaran', tepi: 0 });
    await R.gulir({ css: 'main h2', t: 'Rekomendasi' }, 300, { k: 153, w: 'buka', ms: 1800 });
    await R.gulir(0, 0, { k: 154, w: 0, ms: 900 });
  },
};
