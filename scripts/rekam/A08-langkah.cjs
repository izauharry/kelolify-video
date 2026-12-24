/**
 * Langkah rekam A08 (dijalankan reel.cjs). `sNN` = potongan langkah NN di kamera, `siap…` = di luar kamera. k = nomor kalimat, w = kata.
 * Klik bertanda (*) mengubah data khusus video (Tika, Nisa) di toko contoh dan hanya bisa direkam sekali.
 * Urutan merekam: s01 s02 s03, lalu s04 s05 … s14, lalu s15.
 */
const fs = require('fs'), path = require('path');
const TIKA = '/admin/orders/keranjang/644f4e0c-943c-40ab-86d9-e1369b8f480a', NISA = '/admin/orders/keranjang/9d7ee829-999e-44c4-8767-9128b905442e', DAFTAR = '/admin/orders?tab=po';
const tb = (t, n = 0) => ({ t, naik: 'tombol', n }), kt = (t, n = 0) => ({ t, naik: 'kartu', n }), T = { tempat: true };
const di = (d, dalam) => ({ ...d, dalam });
const kr = (n) => ({ css: 'a[data-list-anchor^="cart:"]', t: new RegExp(`^${n} `) });
/** Satu kotak angka di kartu daftar Keep. */
const sel = (t, n = 'Tika') => ({ t, naik: 1, dalam: kr(n) });
/** Baris varian di halaman Keep pelanggan: wadah terkecil yang memuat nama varian dan tombol Ubah. */
const baris = (v) => ({ css: 'div.rounded-lg, div.rounded-md, div', t: new RegExp(`^${v} ×\\d.*Ubah`), n: -1 });
const tap = async (R, d, ms = 300) => { const e = await R.el(d); await e.scrollIntoViewIfNeeded(); await e.tap(); await R.jeda(ms); };
const lepas = (R) => R.page.evaluate(() => document.activeElement?.blur());
const keY = async (R, d, y) => { await (await R.el(d)).evaluate((e, y) => { const b = e.getBoundingClientRect(); scrollTo(0, scrollY + b.top + b.height / 2 - y); }, y); await R.jeda(250); };
const fokus = async (R, d) => (await R.el(d)).evaluate((e) => { e.focus(); e.select?.(); });
/** Buka halaman sampai isi `d` tampil; dimuat ulang sekali bila macet. */
const bukaS = async (R, u, d) => { R.jawabDialog = true; await R.page.evaluate(() => { for (const k of Object.keys(sessionStorage)) if (k !== 'a08M') sessionStorage.removeItem(k); }).catch(() => {}); await R.buka(u); R.jawabDialog = false; try { await R.el(d, 12000); } catch { console.log('  dimuat ulang'); await R.buka(u); await R.el(d, 30000); } await R.jeda(700); };
const daftar = async (R, mode = 'Orderan Saya') => { await bukaS(R, DAFTAR, /^(Orderan Saya|Semua Orderan)/); await tap(R, tb(new RegExp(`^${mode}`)), 2500); await R.el(kr('Tika'), 30000); await R.el(kr('Putri'), 30000).catch(() => console.log('  Putri belum termuat')); await R.page.evaluate(() => scrollTo(0, 0)); await R.jeda(500); };
const cek = (R, n) => R.foto(`cek-${n}`);
/** Titipan: potret + letak elemen dari keadaan yang nanti sudah berubah, dipakai lagi di langkah lain. */
const TITIP = () => { const d = path.join(process.env.REEL, 'titip'); fs.mkdirSync(d, { recursive: true }); return d; };
const titip = async (R, n, el = {}) => { await R.tenang(); await R.foto(`titip/${n}`); const k = {}; for (const [a, [d, t]] of Object.entries(el)) k[a] = await R.kotak(d, t ?? 4); fs.writeFileSync(path.join(TITIP(), `${n}.json`), JSON.stringify(k)); console.log(`  titip ${n}`, Object.keys(k).join(',')); };
const pakai = (R, seg, n, o) => { fs.copyFileSync(path.join(TITIP(), `${n}.png`), path.join(process.env.REEL, seg, `t-${n}.png`)); R.tambah({ jenis: 'diam', ...o, gambar: `t-${n}.png` }); };
const sorotT = (R, n, a, o) => R.tambah({ jenis: 'sorot', label: o.nama || a, ...o, kotak: JSON.parse(fs.readFileSync(path.join(TITIP(), `${n}.json`), 'utf8'))[a] });
const klikT = (R, seg, n, a, ke, o) => { fs.copyFileSync(path.join(TITIP(), `${ke}.png`), path.join(process.env.REEL, seg, `t-${ke}.png`)); R.tambah({ jenis: 'klik', label: o.nama || a, ...o, kotak: JSON.parse(fs.readFileSync(path.join(TITIP(), `${n}.json`), 'utf8'))[a], gambar: `t-${ke}.png` }); };
/** Tiruan layar chat WhatsApp. `masuk` = pesan dari pelanggan; tanpa itu isinya pesan bawaan tombol yang baru diklik (tidak ada yang dikirim). */
const chatWA = (R, nama, masuk) => async () => {
  if (!masuk) await R.page.waitForFunction(() => window.__wa, null, { timeout: 20000 });
  const teks = masuk ?? new URL(await R.page.evaluate(() => window.__wa)).searchParams.get('text')?.replace(/(kelolify\.com\/[\w-]+(?:\/tagihan)?\/)[0-9a-f-]{20,}/g, '$1…') ?? ''; console.log(teks);
  await R.page.evaluate(([t, nama, masuk]) => {
    window.__wa = null; document.getElementById('wa')?.remove(); const d = document.createElement('div'); d.id = 'wa';
    d.innerHTML = `<style>#wa{position:fixed;inset:0;z-index:2147483647;background:#EFE7DE;font-family:Inter,Roboto,sans-serif;color:#222126;display:flex;flex-direction:column}
      #wa header{background:#fff;padding:18px 16px 14px;display:flex;align-items:center;gap:12px;font-weight:700;font-size:17px;border-bottom:1px solid #e4ddd4}#wa header i{width:40px;height:40px;border-radius:50%;background:#CFE9D6;display:grid;place-items:center;font-style:normal;font-size:15px;color:#1d6b3a}
      #wa section{flex:1}#wa section p{margin:150px 60px 0 14px;background:#fff;border-radius:4px 18px 18px 18px;padding:14px 16px;font-size:17px;line-height:1.4;box-shadow:0 1px 2px rgba(0,0,0,.12)}
      #wa footer{display:flex;gap:8px;align-items:flex-end;padding:8px 8px 130px}#wa pre{flex:1;margin:0;background:#fff;border-radius:20px;padding:14px 16px;font:400 13.5px/1.4 Inter,Roboto,sans-serif;white-space:pre-wrap;overflow-wrap:anywhere}
      #wa b.kirim{width:46px;height:46px;border-radius:50%;background:#25D366;display:grid;place-items:center}</style>
      <header><i></i><span></span></header><section></section>${masuk ? '' : '<footer><pre></pre><b class="kirim"><svg width="20" height="20" viewBox="0 0 24 24" fill="#222126"><path d="M3 20.5 21.5 12 3 3.5v6.6L15 12 3 13.9z"/></svg></b></footer>'}`;
    d.querySelector('i').textContent = nama[0]; d.querySelector('span').textContent = nama;
    if (masuk) { const p = document.createElement('p'); p.textContent = t; d.querySelector('section').appendChild(p); } else d.querySelector('pre').textContent = t;
    document.body.appendChild(d);
  }, [teks, nama, !!masuk]);
};
const tutupWA = (R) => R.page.evaluate(() => document.getElementById('wa')?.remove());
const PIL = 'shrink-0 rounded-full px-2 py-0.5 text-[10px] font-bold ';

const WARNA = { lunas: 'bg-leaf/15 text-leaf', sebagian: 'bg-sky-100 text-sky-700', dpBelum: 'bg-orange-100 text-orange-600', abu: 'bg-zinc-100 text-zinc-600', gagal: 'bg-red-100 text-red-600', batal: 'bg-zinc-100 text-zinc-500', tutup: 'bg-zinc-800 text-white' };
/** Label yang tidak ada di data contoh digambar di layar dengan teks dan warna yang sama dengan aplikasinya (tidak tersimpan). `d` = pil yang diganti. */
const pil = async (R, d, teks, warna, lain = {}) => {
  await (await R.el(d)).evaluate((e, [t, w, dasar]) => { const n = document.createElement('span'); n.className = w.startsWith('bg-zinc-800') ? 'inline-flex h-6 items-center rounded-full px-2.5 text-[10px] font-bold ' + w : dasar + w; n.textContent = t; n.id = 'pil'; e.replaceWith(n); }, [teks, WARNA[warna], PIL]);
  await R.page.evaluate((l) => { for (const [a, b] of Object.entries(l)) { const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT); while (w.nextNode()) if (w.currentNode.nodeValue.trim() === a) w.currentNode.nodeValue = b; const e = a.startsWith('p:') && [...document.querySelectorAll('main p')].find((e) => e.innerText.replace(/\s+/g, ' ').trim() === a.slice(2)); if (e) e.textContent = b; } }, lain);
  await R.jeda(150);
};

module.exports = {
  lihat: async (R) => { for (const x of process.env.LIHAT.split(',')) { const i = x.indexOf('='); await R.buka(x.slice(i + 1)); await R.jeda(1200); await R.foto(`lihat-${x.slice(0, i)}`); await R.teks(1500, 'main'); } },
  foto: async (R) => { await R.foto('sekarang'); await R.teks(3000); },
  /** Titipan sebelum Tika berubah: baris ber-Batas keep, lembar batal barang PO dan barang lunas. */
  siap00: async (R) => {
    await bukaS(R, TIKA, 'Khimar Salma'); await keY(R, kt('Khimar Salma'), 480);
    await titip(R, 'batas', { batas: [{ t: /^Batas keep:/, naik: 0, n: 0 }, 3], baris: [kt('Khimar Salma'), 0] });
    await tap(R, tb(/^Belum Ready/), 900); await titip(R, 'belum', { gamis: [kt('Gamis Aruna'), 0], rok: [kt('Rok Laila'), 0], tab: [tb(/^Belum Ready/), 3] });
    await bukaS(R, TIKA, 'Khimar Salma'); await tap(R, { css: 'input[type=checkbox]', n: 1 }); await tap(R, tb(/^Cancel Produk/), 900);
    await titip(R, 'batal-po', { baris: [{ t: /^Barang PO yang sudah datang/ }, 4] });
    await bukaS(R, NISA, 'Khimar Salma'); await tap(R, { css: 'input[type=checkbox]', n: -1 }); await tap(R, tb(/^Cancel Produk/), 900);
    await titip(R, 'batal-lunas', { baris: [{ t: /^Baris yang dibatalkan seluruhnya/ }, 4] });
  },

  // 1. Kenalan (k1–k7).
  s01: async (R) => {
    await daftar(R); await R.segmen('01');
    await R.gulir(kr('Lina'), 420, { k: 1, w: 'pelanggan', ms: 1500 });
    await R.gulir(0, 0, { k: 2, w: 'kita', ms: 1200 });
    await R.sorot(di({ t: 'Keep' }, { css: 'main', n: 0 }), { k: 2, w: 'Keep.', w2: 0.2, nama: 'Keep' }).catch((e) => console.log(e.message));
    await R.sorot(kr('Tika'), { k: 3, w: 'Tiap', w2: -0.05, nama: 'kartu Tika', tepi: 0 });
    await R.sorot([sel('Sudah Ready'), sel('Belum lunas')], { k: 4, w: 'Barang', w2: 'sini,', nama: 'isi kartu Tika', tepi: 1 });
    await R.buka('/admin/products'); await R.jeda(800); await R.diam({ k: 5, w: 0.0, label: 'halaman Produk' }); await cek(R, '1a');
    await R.klik({ css: 'nav a, nav button', t: /Keep & Kirim$/, n: -1 }, { k: 5, w: 'Keep', nama: 'Keep & Kirim', muat: async () => { await R.el(kr('Tika'), 30000); await R.jeda(1500); } });
    await R.klik({ css: 'button, a', t: 'Keep', n: 0 }, { k: 5, w: 'Keep.#2', nama: 'Keep' }); await cek(R, '1b');
    await R.sorot(tb(/^Orderan Saya/), { k: 6, w: 'Orderan', w2: -0.05, nama: 'Orderan Saya', tepi: 3 });
    await R.klik(tb('Semua Orderan'), { k: 7, w: 'Semua', nama: 'Semua Orderan', muat: async () => { await R.jeda(2500); await R.el(kr('Tika'), 30000); } }); await cek(R, '1c');
  },

  // 2. Isi kartu Keep (k8–k17).
  s02: async (R) => {
    await daftar(R, 'Semua Orderan'); await R.el(kr('Rima'), 20000).catch(() => {}); await R.segmen('02');
    const s = (t, k, w, w2 = -0.05) => R.sorot(sel(t), { k, w, w2, nama: t, tepi: 1 });
    await R.sorot(kr('Tika'), { k: 8, w: 'Satu', w2: -0.05, nama: 'kartu Tika', tepi: 0 });
    await R.sorot([di({ t: 'Customer' }, kr('Tika')), di({ t: 'admin' }, kr('Tika'))], { k: 9, w: 'level', w2: -0.05, nama: 'level dan admin', tepi: 4 });
    await s('Sudah Ready', 10, 'Sudah'); await s('Belum Ready', 11, 'Belum');
    await s('Lunas', 12, 'Lunas', 'Lunas'); await s('Belum lunas', 12, 'Belum');
    await s('Belum ditagihkan', 13, 'Belum'); await s('Nominal belum lunas', 14, 'Nominal');
    await R.sorot(di({ t: /^Rp 580/ }, kr('Tika')), { k: 15, w: 'Angkanya', w2: -0.05, nama: 'Rp580.000', tepi: 4 });
    await R.gulir(kr('Lestari'), 400, { k: 16, w: -0.25, ms: 400 });
    await R.sorot(di({ t: /harga menyusul$/ }, kr('Lestari')), { k: 16, w: 'harga', w2: -0.05, nama: 'harga menyusul', tepi: 4 });
    await R.gulir(0, 0, { k: 17, w: -0.25, ms: 400 });
    await R.sorot(di({ t: /^Batas keep/ }, kr('Tika')), { k: 17, w: 'Batas', w2: -0.05, nama: 'Batas keep', tepi: 3 }); await cek(R, '2a');
  },

  // 3. Cari, Filter, Riwayat (k18–k30).
  s03: async (R) => {
    const cari = { css: 'main input[placeholder^="Cari nama"], input[placeholder^="Cari nama"]', n: 0 }, f = (t) => ({ css: 'button, label', t: new RegExp(`^${t}`), n: -1 });
    await daftar(R, 'Semua Orderan'); await R.el(kr('Rima'), 20000).catch(() => {}); await R.segmen('03');
    await R.sorot(cari, { k: 18, w: 0.4, w2: 1.9, nama: 'kotak pencarian', tepi: 2 });
    await fokus(R, cari); await R.ketik('Tika', { k: 18, w: 'nama', per: 0.14 }); await R.jeda(1500); await cek(R, '3a');
    await R.sorot(kr('Tika'), { k: 18, w: 'nomor', w2: -0.05, nama: 'hasil pencarian', tepi: 0 });
    await fokus(R, cari); await R.page.keyboard.press('Backspace'); await lepas(R); await R.jeda(2500); await R.el(kr('Rima'), 20000).catch(() => {}); await R.diam({ k: 19, w: 0.1, ...T });
    await R.klik(tb('Filter'), { k: 19, w: 'Filter.', nama: 'Filter', muat: 'Filter Keep' }); await cek(R, '3b');
    await R.sorot([di({ t: /^\d+ pembeli$/, n: 0 }, f('Semua pembeli')), di({ t: /^\d+ pcs$/, n: 0 }, f('Belum ready, belum lunas'))], { k: 20, w: 'jumlah', w2: -0.05, nama: 'jumlah pelanggan dan pcs', tepi: 4 });
    for (const [k, w, t] of [[21, 'Lunas,', 'Lunas, belum dikirim'], [22, 'Ready,', 'Ready, belum lunas'], [23, 'Ready,', 'Ready, belum ditagih'], [24, 'Lunas,', 'Lunas, belum ready'], [25, 'Belum', 'Belum ready, belum lunas'], [26, 'Hangus', 'Hangus dalam 24 jam']])
      await R.sorot(f(t), { k, w, w2: -0.05, nama: t, tepi: 0 });
    await titip(R, 'filter', { hangus: [f('Hangus dalam 24 jam'), 0], ditagih: [f('Ready, belum ditagih'), 0], lunas: [f('Lunas, belum dikirim'), 0] });
    await R.klik(f('Ready, belum ditagih'), { k: 27, w: 'ditagih.', nama: 'Ready, belum ditagih', muat: () => R.jeda(2500) }); await cek(R, '3c');
    await R.klik(tb(/^Filter/), { k: 28, w: 'Filter,', nama: 'Filter', muat: 'Filter Keep' });
    await R.klik(f('Semua pembeli'), { k: 28, w: 'pembeli.', nama: 'Semua pembeli', muat: () => R.jeda(2500) }); await cek(R, '3d');
    await R.klik(tb('Riwayat'), { k: 29, w: 'Riwayat,', nama: 'Riwayat', muat: async () => { await R.el(/^admin menambahkan .* ke pesanan Tika$/, 30000); await R.jeda(1200); } }); await cek(R, '3e');
    const r = { t: /^admin menambahkan Khimar Salma — Dusty ×2 ke pesanan Tika/ };
    await R.gulir(r, 330, { k: 29, w: 'barang', ms: 1200 });
    await R.sorot({ ...r, naik: 2 }, { k: 30, w: 'siapa', w2: -0.05, nama: 'siapa, barang apa, kapan', tepi: 3 }); await cek(R, '3f');
  },

  // 4. Pesanan dari chat (k31–k41). s04 aman diulang; s04b (*) menambah 1 Khimar Black ke Tika.
  siap04: async (R) => { await bukaS(R, DAFTAR, /^(Orderan Saya|Semua Orderan)/); await tap(R, R.nav('Akun'), 2500); await titip(R, 'akun', { pelanggan: [{ css: 'a, button', t: /^Pelanggan/, n: 0 }, 2], akun: [R.nav('Akun'), 2] }); },
  s04: async (R) => {
    const cariP = { css: 'input[placeholder^="Cari nama atau nomor"]' }, cariB = { css: 'input[placeholder^="Cari nama produk"]' };
    await daftar(R, 'Semua Orderan'); await chatWA(R, 'Tika', 'Kak, aku mau tambah Khimar Salma warna Black 1 ya')(); await R.segmen('04');
    await R.sorot({ css: '#wa section p' }, { k: 31, w: 'mau', w2: -0.05, nama: 'chat Tika', tepi: 4 });
    await tutupWA(R); await R.diam({ k: 32, w: 0.0, label: 'daftar Keep' });
    await R.klik({ css: 'button', t: /Pesanan$/ }, { k: 32, w: 'Pesanan.', nama: 'Pesanan', muat: 'Pilih Pelanggan' });
    await fokus(R, cariP); await R.ketik('Tika', { k: 33, w: 'nama', per: 0.14 }); await lepas(R); await R.jeda(2000); await R.diam({ k: 33, w: 'WA-nya,', ...T });
    await R.klik({ css: 'button', t: /^Tika/, n: -1 }, { k: 33, w: 'Tika.', nama: 'Tika', muat: async () => { await R.el(cariB, 20000); await R.jeda(1500); } });
    pakai(R, '04', 'akun', { k: 34, w: 0.0, label: 'menu Akun' }); sorotT(R, 'akun', 'akun', { k: 34, w: 'Akun,', w2: 'Akun,', nama: 'Akun' }); sorotT(R, 'akun', 'pelanggan', { k: 34, w: 'menu', w2: -0.05, nama: 'Pelanggan' });
    await R.diam({ k: 35, w: 0.0, label: 'Tambah Produk' });
    await fokus(R, cariB); await R.ketik('Khimar', { k: 35, w: 'Cari', per: 0.1 }); await lepas(R); await R.jeda(2000); await R.diam({ k: 35, w: 'lalu', ...T });
    await R.klik({ css: 'button', t: /^Khimar Salma/, n: -1 }, { k: 35, w: 'Khimar', nama: 'Khimar Salma', muat: 'Buat Pesanan' }); await cek(R, '4a');
    await R.klik({ css: 'button[aria-label="Tambah qty Black"]' }, { k: 36, w: '1', nama: 'Black 1' }); await cek(R, '4b');
  },
  s04b: async (R) => {
    await R.segmen('04', true);
    await R.klik(tb(/^Tambahkan ke Pesanan/), { k: 36, w: 'Tambahkan', nama: 'Tambahkan ke Pesanan', muat: async () => { await R.jeda(5000); } }); await cek(R, '4c'); await R.teks(1500);
  },
  s04c: async (R) => {
    await bukaS(R, TIKA, 'Khimar Salma'); await tap(R, { css: 'main input[type=checkbox]', n: 2 }, 800); await R.segmen('04', true); R.potong(17);
    await R.sorot(baris('Black'), { k: 37, w: 0.1, w2: 'Tika,', nama: 'Khimar Black di Keep Tika', tepi: 0 });
    await tap(R, { css: 'main input[type=checkbox]', n: 2 }, 600); await R.diam({ k: 37, w: 'dan', label: 'Keep Tika' });
    await R.sorot(tb('Produk'), { k: 38, w: 'tombol', w2: -0.05, nama: 'Produk', tepi: 2 });
    await R.klik(tb('Tambah Produk Non Web'), { k: 39, w: 'Tambah', nama: 'Tambah Produk Non Web', muat: /^Nama Produk/ }); await cek(R, '4d');
    const i = (p) => ({ css: `input[placeholder="${p}"]` });
    await R.gulir(i('cth. Gamis Lebaran Premium'), 330, { k: 40, w: -0.3, ms: 350 });
    await fokus(R, i('cth. Gamis Lebaran Premium')); await R.ketik('Bros Mutiara', { k: 40, w: 'nama,', per: 0.05 });
    await fokus(R, i('cth. 25000')); await R.ketik('25000', { k: 40, w: 'harga,', per: 0.05 });
    await fokus(R, i('cth. 5')); await R.ketik('2', { k: 40, w: 'jumlahnya,', per: 0.1 }); await lepas(R);
    await R.sorot([tb('Ready', -1), tb('Belum Ready', -1)], { k: 40, w: 'pilih', w2: -0.05, nama: 'Ready atau Belum Ready', tepi: 3 });
    await R.gulir(0, 0, { k: 41, w: -0.25, ms: 400 });
    await R.sorot({ t: /^Untuk produk yang belum diupload/ }, { k: 41, w: 'hanya', w2: -0.05, nama: 'hanya masuk ke Keep', tepi: 0 }); await cek(R, '4e');
  },

  // 5. Tombol di atas halaman Keep (k42–k47).
  s05: async (R) => {
    await daftar(R, 'Semua Orderan'); await R.segmen('05');
    await R.klik(kr('Tika'), { k: 42, w: 'kartu', nama: 'kartu Tika', muat: async () => { await R.el('Khimar Salma', 30000); await R.jeda(1500); } });
    await R.sorot(tb('WA'), { k: 43, w: 0.1, w2: -0.05, nama: 'WA', tepi: 2 });
    await R.sorot(tb('Tagihan'), { k: 44, w: 0.1, w2: -0.05, nama: 'Tagihan', tepi: 2 });
    await R.sorot(tb('Saldo'), { k: 45, w: 0.1, w2: -0.05, nama: 'Saldo', tepi: 2 });
    await R.sorot(tb('Login Ke Akun Pelanggan'), { k: 46, w: 'Login', w2: -0.05, nama: 'Login Ke Akun Pelanggan', tepi: 2 });
    await R.sorot(tb('Login Ke Akun Pelanggan'), { k: 47, w: 0.1, w2: -0.05, nama: 'Login Ke Akun Pelanggan', tepi: 2 });
  },

  /** Langkah 6–7 yang direkam ulang sesudah langkah 8: Rok Laila ditulis lagi ukuran M seperti sebelum diganti. */
  rokM: async (R) => { await R.page.evaluate(() => { sessionStorage.a08M = '1'; }); }, rokL: async (R) => { await R.page.evaluate(() => { delete sessionStorage.a08M; }); },

  // 6. Sudah Ready dan Belum Ready (k48–k57).
  s06: async (R) => {
    const badge = (t) => ({ css: 'span', t, n: 0 });
    await bukaS(R, TIKA, 'Khimar Salma'); await R.segmen('06');
    await R.sorot([tb(/^Belum Ready/), tb(/^Sudah Ready/)], { k: 48, w: 'dibagi', w2: -0.05, nama: 'Belum Ready dan Sudah Ready', tepi: 3 });
    await R.sorot(tb(/^Sudah Ready/), { k: 49, w: 0.1, w2: 'Ready', nama: 'Sudah Ready', tepi: 3 });
    await R.gulir(kt('Gamis Aruna'), 480, { k: 49, w: 'isinya', ms: 500 });
    await R.sorot(kt('Gamis Aruna'), { k: 49, w: 'barang#2', w2: -0.05, nama: 'barang PO yang sudah datang', tepi: 0 });
    await R.sorot(di({ t: /^Ready sejak: / }, kt('Gamis Aruna')), { k: 50, w: 'Ready', w2: -0.05, nama: 'Ready sejak', tepi: 4 });
    await R.gulir(0, 0, { k: 51, w: -0.25, ms: 400 });
    await R.sorot({ t: /^total belum lunas = /, naik: 1 }, { k: 51, w: 'Kotak', w2: -0.05, nama: 'ringkasan', tepi: 0 });
    await R.sorot({ t: /^sudah dipotong DP terbayar/ }, { k: 52, w: 'DP', w2: -0.05, nama: 'sudah dipotong DP', tepi: 3 });
    await R.klik(tb(/^Belum Ready/), { k: 53, w: 'Belum', nama: 'Belum Ready' }); await cek(R, '6a');
    await R.sorot(badge('Open PO'), { k: 54, w: 'Label', w2: -0.05, nama: 'label tahap PO', tepi: 4 });
    await R.sorot(badge('Open PO'), { k: 55, w: 'Open', w2: 'buka.', nama: 'Open PO', tepi: 4 });
    await pil(R, badge('Open PO'), 'PO Ditutup', 'tutup'); await R.diam({ k: 55, w: 'PO#3', label: 'PO Ditutup' });
    await R.sorot({ css: '#pil' }, { k: 55, w: 'Ditutup', w2: -0.05, nama: 'PO Ditutup', tepi: 4 });
    await R.gulir(kt('Gamis Aruna'), 480, { k: 56, w: -0.3, ms: 450 });
    await R.sorot(badge('Sedang Produksi'), { k: 56, w: 'Sedang', w2: -0.05, nama: 'Sedang Produksi', tepi: 4 });
    await R.sorot(kt('Gamis Aruna'), { k: 57, w: 0.3, w2: -0.05, nama: 'Gamis Aruna', tepi: 0 }); await cek(R, '6b');
  },

  // 7. Arti label (k58–k69).
  s07: async (R) => {
    const P = { css: '#pil' }, awal = async () => { await bukaS(R, TIKA, 'Khimar Salma'); await tap(R, tb(/^Belum Ready/), 900); }, rok = { css: 'span.rounded-full', t: 'Belum Lunas', n: 0 }, dp = { t: /^DP Lunas/, naik: 'tombol' };
    const ganti = async (d, k, teks, warna, w, lain, w2 = -0.05) => { await pil(R, d, teks, warna, lain); await R.diam({ k, w: 0.0, label: teks }); await R.sorot(P, { k, w, w2, nama: teks, tepi: 4 }); };
    await awal(); await keY(R, kt('Rok Laila'), 335); await R.segmen('07');
    await R.sorot(rok, { k: 58, w: 'label.', w2: -0.05, nama: 'label barang', tepi: 4 });
    await R.sorot(rok, { k: 59, w: 0.1, w2: -0.05, nama: 'Belum Lunas', tepi: 4 });
    await ganti(rok, 60, '2/3 Lunas', 'sebagian', 'tertulis', { 'Black / M ×1': 'Black / M ×3', 'p:Total 1 pcs': 'Total 3 pcs', 'p:Rp 120.000': 'Rp 360.000' });  await cek(R, '7a');
    await ganti(P, 61, 'Lunas', 'lunas', 0.15);
    await awal(); await keY(R, kt('Gamis Aruna'), 480); await R.diam({ k: 62, w: 0.0, label: 'Gamis Aruna' });
    await R.sorot(dp, { k: 62, w: 0.15, w2: -0.05, nama: 'DP Lunas', tepi: 4 });
    await R.klik(dp, { k: 63, w: 'labelnya', nama: 'DP Lunas', muat: async () => { await R.jeda(4500); } }); await cek(R, '7b'); await R.teks(500);
    await awal(); await keY(R, kt('Gamis Aruna'), 480);
    await R.page.evaluate(() => { [...document.querySelectorAll('main [class*=border]')].filter((e) => /^DP Lunas ✓/.test(e.innerText || '')).at(-1)?.style.setProperty('display', 'none'); });
    await ganti(dp, 64, 'DP Belum Lunas', 'dpBelum', 0.15); await ganti(P, 65, 'DP Belum Ditagih', 'abu', 0.15); await ganti(P, 66, 'Ditagih di Tagihan Barang', 'abu', 0.15);
    await ganti(P, 67, 'Gagal Produksi', 'gagal', 0.15); await cek(R, '7c');
    await (await R.el({ t: /^Olive \/ L ×1$/ })).evaluate((e) => { e.classList.add('line-through', 'text-muted'); });
    await ganti(P, 68, 'Batal', 'batal', 'Batal,'); await cek(R, '7d');
    await bukaS(R, NISA, 'Khimar Salma'); await R.diam({ k: 69, w: 0.0, label: 'Keep Nisa' });
    await R.klik({ t: /^Tagihan #30720/, naik: 'tombol' }, { k: 69, w: 'klik', nama: 'Tagihan #30720', muat: async () => { await R.jeda(4500); } }); await cek(R, '7e');
  },

  // 8. Catatan dan Edit Variasi (k70–k76). (*) Rok Laila M jadi L, lalu catatan.
  s08: async (R) => {
    await bukaS(R, TIKA, 'Khimar Salma'); await tap(R, tb(/^Belum Ready/), 900); await keY(R, kt('Rok Laila'), 335); await R.segmen('08');
    await R.sorot(kt('Rok Laila'), { k: 70, w: 0.2, w2: -0.05, nama: 'Rok Laila', tepi: 0 });
    await R.sorot({ css: 'span', t: 'Open PO', n: 0 }, { k: 71, w: 'belum', w2: -0.05, nama: 'Open PO', tepi: 4 });
    await R.klik(tb('Edit Variasi'), { k: 72, w: 'Edit', nama: 'Edit Variasi', muat: 'Pilih Variasi' });
    await R.klik(tb('Hapus'), { k: 73, w: 'Hapus', nama: 'Hapus ukuran M' });
    await R.klik({ css: 'button', t: 'L', n: -1 }, { k: 73, w: 'tambahkan', nama: 'L' });
    await R.klik(tb('Tambah ke Pesanan'), { k: 73, w: 'L,', nama: 'Tambah ke Pesanan' }); await cek(R, '8a');
    if (!/Black \/ L/.test(await R.page.evaluate(() => document.body.innerText))) throw new Error('L belum masuk');
    await R.klik(tb('Simpan'), { k: 73, w: 'Simpan.', nama: 'Simpan', muat: async () => { await R.el(/^Black \/ L ×1$/, 20000); await R.jeda(4000); } }); await cek(R, '8b'); await R.teks(900);
  },
  s08b: async (R) => {
    await bukaS(R, TIKA, 'Khimar Salma'); await tap(R, tb(/^Belum Ready/), 900); await keY(R, kt('Gamis Aruna'), 480); await R.segmen('08', true); R.potong(9);
    await R.diam({ k: 74, w: 0.0, label: 'Gamis Aruna' });
    await R.sorot({ t: /^Variasi terkunci/ }, { k: 74, w: 'Variasi', w2: -0.05, nama: 'Variasi terkunci', tepi: 2 });
    await keY(R, kt('Rok Laila'), 335); await R.diam({ k: 75, w: 0.0, label: 'Rok Laila' });
    await R.klik(di(tb('Catatan'), kt('Rok Laila')), { k: 75, w: 'Klik', nama: 'Catatan', muat: 'Edit Catatan' });
    await fokus(R, { css: 'input[placeholder^="Catatan (kosongkan"]' }); await R.ketik('titipan Bu Rani', { k: 75, w: 'titipan', per: 0.05 }); await lepas(R); await cek(R, '8c');
    await R.klik(tb('Simpan Catatan'), { k: 76, w: 'Simpan', nama: 'Simpan Catatan', muat: async () => { await R.el(/titipan Bu Rani/, 20000); await R.jeda(4000); } });
    await R.sorot({ t: /titipan Bu Rani/, n: -1 }, { k: 76, w: 'langsung', w2: -0.05, nama: 'catatan titipan Bu Rani', tepi: 4 }); await cek(R, '8d');
  },

  // 9. Ubah Pcs, harga, dan diskon (k77–k93). s09 (*) Dusty 2 jadi 3; s09b (*) harga akhir Rp70.000; s09c sesudah s12 (halaman Edit Tagihan).
  siap09: async (R) => {
    await bukaS(R, TIKA, 'Khimar Salma'); await tap(R, di(tb('Ubah'), baris('Dusty')), 500); await keY(R, baris('Dusty'), 400);
    await titip(R, 'ubah', { voucher: [tb('Tambahkan Voucher'), 2], harga: [[tb('Ubah Harga'), tb('Ubah Diskon')], 2], ubahHarga: [tb('Ubah Harga'), 2] });
  },
  s09: async (R) => {
    await bukaS(R, TIKA, 'Khimar Salma'); await tap(R, tb(/^Belum Ready/), 900); await R.segmen('09');
    await R.klik(tb(/^Sudah Ready/), { k: 77, w: 'Sudah', nama: 'Sudah Ready' });
    await R.gulir(baris('Dusty'), 400, { k: 77, w: 'tambah', ms: 500 });
    await R.klik(di(tb('Ubah'), baris('Dusty')), { k: 78, w: 'Ubah,', nama: 'Ubah' });
    await R.klik(tb('Ubah Pcs'), { k: 78, w: 'Ubah#2', nama: 'Ubah Pcs', muat: 'Jumlah pcs' });
    await R.klik({ css: 'button[aria-label="Tambah pcs"]' }, { k: 79, w: '3,', nama: 'tambah jadi 3 pcs' });
    await R.sorot({ t: /^Tambah 1 pcs — yang akan terjadi/, naik: 1 }, { k: 79, w: 'baca', w2: -0.05, nama: 'yang akan terjadi', tepi: 0 });
    await R.sorot({ css: 'li', t: /^Stok gudang berkurang 1 pcs$/ }, { k: 80, w: 'stok', w2: '1', nama: 'stok berkurang 1', tepi: 3 });
    await R.sorot({ css: 'li', t: /^Nilai pesanan naik/ }, { k: 80, w: 'nilai', w2: -0.05, nama: 'nilai pesanan naik', tepi: 3 }); await cek(R, '9a');
    await R.klik(tb('Simpan 3 pcs'), { k: 81, w: 'Simpan', nama: 'Simpan 3 pcs', muat: async () => { await R.el(/^Dusty ×3$/, 20000); await R.jeda(4000); } }); await cek(R, '9b');
  },
  s09b: async (R) => {
    const isian = { css: 'input[placeholder^="cth."]', n: -1 }, jadi = { t: /^Jadi \/ pcs/, naik: 1 };
    await bukaS(R, TIKA, 'Khimar Salma'); await R.segmen('09', true); R.potong(11); await keY(R, baris('Dusty'), 400); await R.diam({ k: 82, w: 0.0, label: 'Dusty ×3' });
    await R.klik(di(tb('Ubah'), baris('Dusty')), { k: 82, w: 'minta', nama: 'Ubah' });
    await R.klik(tb('Ubah Diskon'), { k: 82, w: 'Ubah', nama: 'Ubah Diskon', muat: 'Simpan Diskon' });
    await R.sorot([tb('Persen %'), tb('Harga akhir')], { k: 83, w: 'tiga', w2: 'cara.', nama: 'tiga cara diskon', tepi: 3 });
    await fokus(R, isian); await R.ketik('10', { k: 83, w: '10,', per: 0.12 }); await lepas(R); await cek(R, '9c');
    await R.sorot(jadi, { k: 83, w: 'harganya', w2: -0.05, nama: 'jadi Rp72.000', tepi: 1 });
    await R.klik(tb('Nominal Rp'), { k: 84, w: 'Nominal', nama: 'Nominal Rp' }); await fokus(R, isian); await R.ketik('10000', { k: 84, w: 'dipotong', per: 0.08 }); await lepas(R);
    await R.sorot(jadi, { k: 84, w: 'harganya', w2: -0.05, nama: 'jadi Rp70.000', tepi: 1 }); await cek(R, '9d');
    await R.klik(tb('Harga akhir'), { k: 85, w: 'Harga', nama: 'Harga akhir' }); await fokus(R, isian); await R.ketik('70000', { k: 85, w: 'Ketik', per: 0.08 }); await lepas(R); await cek(R, '9e');
    await R.sorot({ t: /^YANG DIBAYAR PEMBELI/i, naik: 1 }, { k: 86, w: 'Hasilnya', w2: 'Pembeli.', nama: 'Yang Dibayar Pembeli', tepi: 0 });
  },
  s09c: async (R) => {
    await R.segmen('09', true);
    await R.klik(tb('Simpan Diskon'), { k: 86, w: 'Simpan', nama: 'Simpan Diskon', muat: async () => { await R.el(/^✏️ Diskon manual/, 20000); await R.jeda(4000); } }); await cek(R, '9f');
    await R.sorot({ t: /^✏️ Diskon manual/ }, { k: 87, w: 'tanda', w2: -0.05, nama: 'tanda diskon manual', tepi: 4 });
    await bukaS(R, TIKA, 'Khimar Salma'); await keY(R, baris('Dusty'), 400); await R.diam({ k: 88, w: 0.0, label: 'Khimar Salma' });
    await R.klik(di(tb('Ubah'), baris('Dusty')), { k: 88, w: 'Mau', nama: 'Ubah' });
    await R.klik(tb('Ubah Diskon'), { k: 88, w: 'Buka', nama: 'Ubah Diskon', muat: 'Simpan Diskon' });
  },
  s09d: async (R) => { // melanjutkan lembar Ubah Diskon yang masih terbuka
    const bukaDiskon = { t: /^Pakai diskon otomatis/, naik: 'tombol' }; await R.segmen('09', true); R.potong(28);
    await R.sorot(bukaDiskon, { k: 88, w: 'Pakai', w2: -0.05, nama: 'Pakai diskon otomatis', tepi: 3 }); await cek(R, '9g');
    await R.klik(tb('Batal'), { k: 89, w: 0.1, nama: 'Batal' });
    await R.klik(tb('Ubah Harga'), { k: 89, w: 'Ubah', nama: 'Ubah Harga', muat: 'Simpan Harga' });
    await R.sorot({ t: /^Harga katalog:/ }, { k: 90, w: 'Harga', w2: -0.05, nama: 'harga katalog', tepi: 4 }); await cek(R, '9h');
    pakai(R, '09', 'ubah', { k: 91, w: 0.0, label: 'Tambahkan Voucher' }); sorotT(R, 'ubah', 'voucher', { k: 91, w: 'Tambahkan', w2: -0.05, nama: 'Tambahkan Voucher' });
    sorotT(R, 'ubah', 'harga', { k: 92, w: 'harga', w2: -0.05, nama: 'Ubah Harga dan Ubah Diskon' });
  },

  // 10. Cancel Produk (k94–k101). s10b (*) membatalkan 1 Khimar Black.
  s10: async (R) => {
    await bukaS(R, TIKA, 'Khimar Salma'); await R.segmen('10');
    await R.klik({ css: 'main input[type=checkbox]', n: 2 }, { k: 94, w: 'Centang', nama: 'centang Black' });
    await R.sorot({ t: /^1 pcs dipilih/, naik: 2 }, { k: 95, w: 'Tombol', w2: 'bawah.', nama: 'tombol pilihan', tepi: 0 }); await cek(R, '10a');
    await R.klik(tb(/^Cancel Produk/), { k: 95, w: 'Cancel', nama: 'Cancel Produk', muat: 'Yang akan terjadi:' });
    await R.sorot({ t: /^Yang akan terjadi:/, naik: 1 }, { k: 96, w: 'Baca', w2: -0.05, nama: 'Yang akan terjadi', tepi: 0 });
    await R.sorot({ css: 'li', t: /^Stok ready stock dikembalikan/ }, { k: 97, w: 'Stok', w2: -0.05, nama: 'stok kembali', tepi: 2 });
    pakai(R, '10', 'batal-po', { k: 98, w: 0.0, label: 'batal barang PO' }); sorotT(R, 'batal-po', 'baris', { k: 98, w: 'dialihkan', w2: -0.05, nama: 'dialihkan ke pembeli lain' });
    pakai(R, '10', 'batal-lunas', { k: 99, w: 0.0, label: 'batal barang lunas' }); sorotT(R, 'batal-lunas', 'baris', { k: 99, w: 'uangnya', w2: -0.05, nama: 'uang kembali ke saldo' });
    await R.diam({ k: 100, w: 0.0, label: 'Cancel Item' });
    await R.klik(tb('Permintaan pembeli'), { k: 100, w: 'Permintaan', nama: 'Permintaan pembeli' }); await cek(R, '10b'); await R.teks(3000);
  },
  s10b: async (R) => {
    await R.segmen('10', true);
    await R.klik(tb(/^Ya, Cancel 1 Pcs/), { k: 101, w: 'Ya,', nama: 'Ya, Cancel 1 Pcs', muat: async () => { await R.jeda(6000); } }); await cek(R, '10c'); await R.teks(900);
  },

  // 11. Rekap Barang ke WhatsApp (k102–k107).
  s11: async (R) => {
    const rek = tb(/^Rekap (Barang|Terpilih)/);
    await bukaS(R, TIKA, 'Khimar Salma'); await R.segmen('11');
    await R.sorot(rek, { k: 102, w: 'kirim', w2: -0.05, nama: 'Rekap Barang', tepi: 3 });
    await R.klik(rek, { k: 103, w: 'Rekap', nama: 'Rekap Barang' }); await cek(R, '11a');
    await R.sorot({ t: /^Versi Detail/, naik: 'tombol' }, { k: 104, w: 'Versi', w2: -0.05, nama: 'Versi Detail', tepi: 0 });
    await R.sorot({ t: /^Versi Ringkas/, naik: 'tombol' }, { k: 105, w: 'Versi', w2: -0.05, nama: 'Versi Ringkas', tepi: 0 });
    await R.klik({ t: /^Versi Ringkas/, naik: 'tombol' }, { k: 106, w: 'Pilih', nama: 'Versi Ringkas', muat: chatWA(R, 'Tika') });
    await R.sorot({ css: '#wa pre' }, { k: 106, w: 'pesannya', w2: -0.05, nama: 'pesan rekap', tepi: 0 }); await cek(R, '11b');
    await tutupWA(R); await bukaS(R, TIKA, 'Khimar Salma'); await R.diam({ k: 107, w: 0.0, label: 'Keep Tika' });
    await R.klik(di({ css: 'input[type=checkbox]', n: 0 }, kt('Khimar Salma')), { k: 107, w: 'Centang', nama: 'centang Khimar' });
    await R.sorot(rek, { k: 107, w: 'Rekap', w2: -0.05, nama: 'Rekap Terpilih', tepi: 3 }); await cek(R, '11c');
    await titip(R, 'tiga', { saja: [tb(/^Buat Tagihan Saja/), 3], kirim: [tb(/^Buat Tagihan \+ Kirim/), 3], bar: [{ t: /pcs dipilih/, naik: 2 }, 0] });
  },

  // 12. Buat Tagihan Saja (k108–k118). s12b (*) menerbitkan tagihan 2 Khimar Dusty.
  s12: async (R) => {
    await bukaS(R, TIKA, 'Khimar Salma'); await R.segmen('12');
    await R.gulir(kt('Khimar Salma'), 400, { k: 109, w: 0.1, ms: 700 });
    await R.klik(di({ css: 'input[type=checkbox]', n: 1 }, kt('Khimar Salma')), { k: 109, w: 'Centang', nama: 'centang Dusty' });
    await R.klik(tb(/^Buat Tagihan Saja/), { k: 110, w: 'Buat', nama: 'Buat Tagihan Saja', muat: async () => { await R.el(/^Qty ditagihkan/, 20000); await R.jeda(1500); } });
    await R.sorot({ t: /^Qty ditagihkan/, naik: 1 }, { k: 111, w: 'Ubah', w2: 'ditagihkan', nama: 'Qty ditagihkan', tepi: 0 });
    await R.klik({ css: 'button[aria-label^="Kurangi qty"]' }, { k: 111, w: '3', nama: 'kurangi jadi 2' }); if ((await (await R.el({ css: 'input[aria-label^="Qty Khimar"]' })).inputValue()) !== '2') throw new Error('qty bukan 2');
    await R.klik(tb('Lanjut'), { k: 111, w: 'Lanjut.', nama: 'Lanjut', muat: 'Baris tagihan' });
    await R.sorot({ t: /^Khimar Salma — Dusty × 2/, naik: 1 }, { k: 112, w: 'Dua', w2: 'Rp70.000,', nama: '2 pcs Dusty', tepi: 3 });
    await R.sorot({ t: /^Total tagihan$/, naik: 1 }, { k: 112, w: 'totalnya', w2: -0.05, nama: 'total Rp140.000', tepi: 3 }); await cek(R, '12a');
  },
  s12b: async (R) => {
    await R.segmen('12', true);
    await R.klik(tb('Terbitkan Tagihan'), { k: 113, w: 'Terbitkan', nama: 'Terbitkan Tagihan', muat: async () => { await R.el(/^Bagikan Tagihan ke WhatsApp/, 30000); await R.jeda(2000); } }); await cek(R, '12b'); await R.teks(900);
  },
  s12c: async (R) => {
    await R.segmen('12', true);
    await R.klik(tb('Bagikan Tagihan ke WhatsApp'), { k: 114, w: 'Bagikan', nama: 'Bagikan Tagihan ke WhatsApp', muat: chatWA(R, 'Tika') }); await cek(R, '12c');
    await R.sorot({ css: '#wa pre' }, { k: 114, w: 'kirim', w2: -0.05, nama: 'pesan tagihan', tepi: 0 });
    await tutupWA(R); await R.diam({ k: 115, w: 0.0, label: 'tagihan terbit' });
    await R.klik(tb('Kembali ke Keep'), { k: 115, w: 'Kembali', nama: 'Kembali ke Keep', muat: async () => { await R.el('Khimar Salma', 30000); await R.jeda(3000); } }); await cek(R, '12d'); await R.teks(1100);
  },
  s12d: async (R) => {
    // Pesan tagihan digambar ulang dengan tautan yang dipendekkan (kode tautan aslinya tidak perlu tampil di video).
    const f = path.join(process.env.REEL, '12', 'reel.json');
    await bukaS(R, TIKA, 'Khimar Salma'); await R.page.evaluate((t) => { window.__wa = 'https://wa.me/?text=' + encodeURIComponent(t); }, process.env.PESAN); await chatWA(R, 'Tika')();
    await R.foto('12/011'); const k = await R.kotak({ css: '#wa pre' }, 0), d = JSON.parse(fs.readFileSync(f, 'utf8')); d.butir.find((b) => b.no === 12).kotak = k; fs.writeFileSync(f, JSON.stringify(d, null, 1)); await tutupWA(R);
    await R.segmen('12', true); R.potong(15);
    await R.gulir(kt('Khimar Salma'), 420, { k: 115, w: 'Barangnya', ms: 600 });
    await R.sorot({ t: /^Tagihan #30726/, naik: 'tombol' }, { k: 115, w: 'bernomor', w2: -0.05, nama: 'nomor tagihan', tepi: 4 });
    await R.sorot({ t: /^Ditahan tagihan/ }, { k: 116, w: 'Ditahan', w2: -0.05, nama: 'Ditahan tagihan', tepi: 4 });
    await R.sorot(baris('Dusty'), { k: 117, w: 0.2, w2: -0.05, nama: 'Khimar Dusty', tepi: 0 });
    await R.sorot({ t: /^Dusty ×3$/ }, { k: 118, w: 0.2, w2: -0.05, nama: 'sisa 1 pcs', tepi: 4 }); await cek(R, '12e');
  },
  s09e: async (R) => {
    await bukaS(R, TIKA, 'Khimar Salma'); await tap(R, { t: /^Tagihan #30726/, naik: 'tombol' }, 5000); await R.el(/^Edit Tagihan/, 20000); await R.segmen('09', true); R.potong(35);
    await R.diam({ k: 93, w: 0.0, label: 'Tagihan #30726' }); await R.gulir(tb(/^Edit Tagihan/), 420, { k: 93, w: 0.6, ms: 900 }); await R.sorot(tb(/^Edit Tagihan/), { k: 93, w: 'Edit', w2: -0.05, nama: 'Edit Tagihan', tepi: 3 }); await cek(R, '9i');
  },

  // 13. Buat Tagihan + Kirim (k119–k135). s13b (*) menerbitkan tagihan gabungan.
  s13: async (R) => {
    await bukaS(R, TIKA, 'Khimar Salma'); await R.segmen('13');
    await R.sorot([kt('Gamis Aruna'), kt('Khimar Salma')], { k: 119, w: 'Semua', w2: -0.05, nama: 'semua barang Tika', tepi: 0 });
    await R.klik({ css: 'main input[type=checkbox]', n: 0 }, { k: 120, w: 'Semua,', nama: 'Semua' });
    await R.klik(tb(/^Buat Tagihan \+ Kirim/), { k: 120, w: 'Buat', nama: 'Buat Tagihan + Kirim', muat: async () => { await R.el(/^Tagihan #30726 digabung/, 20000); await R.jeda(1500); } });
    await R.sorot({ t: /^Tagihan #30726 digabung/ }, { k: 121, w: 'Tagihan', w2: -0.05, nama: 'tagihan digabung', tepi: 0 }); await cek(R, '13a');
    await R.klik(tb('Lanjut'), { k: 123, w: 'Lanjut,', nama: 'Lanjut', muat: async () => { await R.el(/^J&T · EZ/, 40000); await R.jeda(1500); } });
    await R.sorot(tb(/^Alamat Tersimpan/), { k: 124, w: 'Alamat', w2: 'Tersimpan,', nama: 'Alamat Tersimpan', tepi: 0 });
    await R.sorot(tb(/^Alamat Baru/), { k: 124, w: 'Alamat#2', w2: -0.05, nama: 'Alamat Baru', tepi: 0 });
    await R.sorot({ t: /^Lowokwaru, Malang/ }, { k: 125, w: 'kecamatannya,', w2: -0.05, nama: 'kecamatan', tepi: 3 });
    await R.sorot({ css: 'label', t: /Kirim sebagai dropship/ }, { k: 126, w: 'pilih', w2: -0.05, nama: 'Kirim sebagai dropship', tepi: 0 });
    await R.gulir(tb(/^J&T · EZ/), 400, { k: 127, w: -0.3, ms: 700 });
    await R.klik(tb(/^J&T · EZ/), { k: 127, w: 'ekspedisinya,', nama: 'J&T EZ' });
    await R.sorot(tb(/^J&T · EZ/), { k: 127, w: 'ongkirnya', w2: -0.05, nama: 'ongkir J&T', tepi: 2 }); await cek(R, '13b');
    await R.gulir(tb(/^Ambil di Tempat/), 430, { k: 128, w: -0.3, ms: 700 });
    await R.sorot(tb(/^Ambil di Tempat/), { k: 128, w: 'Ambil', w2: -0.05, nama: 'Ambil di Tempat', tepi: 2 });
    await R.sorot(tb(/^Punya Resi Sendiri/), { k: 129, w: 'Punya', w2: -0.05, nama: 'Punya Resi Sendiri', tepi: 2 });
    await R.gulir({ css: 'label', t: /^Kirim sekarang, tanpa/ }, 480, { k: 130, w: -0.3, ms: 700 });
    await R.sorot({ css: 'label', t: /^Kirim sekarang, tanpa/ }, { k: 130, w: 'Kirim', w2: -0.05, nama: 'Kirim sekarang, tanpa menunggu lunas', tepi: 0 });
    await R.sorot({ css: 'label', t: /^Kirim sekarang, tanpa/ }, { k: 131, w: 0.1, w2: -0.05, nama: 'Kirim sekarang, tanpa menunggu lunas', tepi: 0 });
    await R.klik(tb('Lanjut'), { k: 132, w: 'Lanjut,', nama: 'Lanjut', muat: 'Baris tagihan' });
    await R.sorot({ t: 'Baris tagihan', naik: 1 }, { k: 132, w: 'cek', w2: -0.05, nama: 'rincian tagihan', tepi: 0 }); await cek(R, '13c'); await R.teks(1500);
    await R.page.evaluate(() => scrollTo(0, 9999)); await R.jeda(400); await cek(R, '13d'); await R.page.evaluate(() => scrollTo(0, 0));
  },
  s13b: async (R) => {
    await titip(R, 'konfirm', { dp: [{ t: 'Kredit DP terbayar', naik: 1 }, 3] }); await R.segmen('13', true);
    await R.klik(tb('Terbitkan Tagihan + Kirim'), { k: 133, w: 'Terbitkan', nama: 'Terbitkan Tagihan + Kirim', muat: async () => { await R.el(/^Kembali ke Keep/, 40000); await R.jeda(2000); } }); await cek(R, '13e'); await R.teks(900);
    await R.klik(tb('Kembali ke Keep'), { k: 134, w: 0.1, nama: 'Kembali ke Keep', muat: async () => { await R.el('Khimar Salma', 30000); await R.jeda(3000); } }); await cek(R, '13f'); await R.teks(1300);
  },
  s13c: async (R) => {
    await bukaS(R, TIKA, 'Khimar Salma'); await R.segmen('13', true); R.potong(24);
    await R.sorot({ t: /^Kirim otomatis saat lunas/ }, { k: 134, w: 'Kirim', w2: -0.05, nama: 'Kirim otomatis saat lunas', tepi: 5 });
    await daftar(R, 'Semua Orderan'); await R.diam({ k: 135, w: 0.0, label: 'daftar Keep' });
    await R.sorot({ css: 'button, a', t: 'Pengiriman', n: 0 }, { k: 135, w: 'langsung', w2: -0.05, nama: 'tab Pengiriman', tepi: 0 });
    // Kalimat 122: potongan DP baru terlihat di Konfirmasi, jadi potret Konfirmasi disisipkan sebelum klik Lanjut.
    const f = path.join(process.env.REEL, '13', 'reel.json'), d = JSON.parse(fs.readFileSync(f, 'utf8')), B = d.butir;
    if (!B.some((b) => b.k === 122)) {
      fs.copyFileSync(path.join(TITIP(), 'konfirm.png'), path.join(process.env.REEL, '13', 't-konfirm.png'));
      const kotak = JSON.parse(fs.readFileSync(path.join(TITIP(), 'konfirm.json'), 'utf8')).dp, sebelum = B[3].gambar;
      B.splice(5, 0, { jenis: 'diam', k: 122, w: 0.0, label: 'Konfirmasi', gambar: 't-konfirm.png' }, { jenis: 'sorot', k: 122, w: 'Rp50.000', w2: -0.05, label: 'DP dipotong', nama: 'DP dipotong', tepi: 3, kotak }, { jenis: 'diam', k: 123, w: 0.0, label: 'Item & Qty', gambar: sebelum });
      B[1].kotak.h = 380; B.forEach((b, i) => { b.no = i + 1; }); fs.writeFileSync(f, JSON.stringify(d, null, 1));
    }
  },

  // 14. Request Kirim untuk yang lunas (k136–k147). s14b (*) membuat paket Nisa.
  s14: async (R) => {
    await bukaS(R, NISA, 'Khimar Salma'); await titip(R, 'nitip', { barang: [kt('Khimar Salma'), 0] });
    await tap(R, { css: 'main input[type=checkbox]', n: 1 }, 800); await titip(R, 'req', { req: [tb(/^Request Kirim/), 3] });
    await daftar(R, 'Semua Orderan'); await R.segmen('14');
    await R.gulir(kr('Nisa'), 420, { k: 136, w: 'lunas,', ms: 900 });
    await R.sorot(kr('Nisa'), { k: 137, w: 0.2, w2: 'Nisa.', nama: 'kartu Nisa', tepi: 0 });
    await R.sorot(sel('Lunas', 'Nisa'), { k: 137, w: 'dibayar,', w2: -0.05, nama: 'Lunas 2 pcs', tepi: 1 }); await cek(R, '14a');
    await R.klik(kr('Nisa'), { k: 138, w: 'kartu', nama: 'kartu Nisa', muat: async () => { await R.el('Khimar Salma', 30000); await R.jeda(1500); } });
    await R.klik({ css: 'main input[type=checkbox]', n: 1 }, { k: 138, w: 'centang', nama: 'centang Khimar' });
    await R.klik(tb(/^Request Kirim/), { k: 138, w: 'Request', nama: 'Request Kirim', muat: async () => { await R.el(/^Qty kirim/, 20000); await R.jeda(1500); } });
    await R.sorot({ t: /^Qty kirim/, naik: 1, n: 0 }, { k: 139, w: 'Qty', w2: -0.05, nama: 'Qty kirim', tepi: 0 });
    await R.klik(tb('Lanjut'), { k: 140, w: 0.1, nama: 'Lanjut', muat: async () => { await R.el(/^J&T · EZ/, 40000); await R.jeda(1500); } });
    await R.sorot(tb(/^Alamat Tersimpan/), { k: 140, w: 'alamat', w2: 'alamat', nama: 'alamat', tepi: 0 });
    await R.gulir(tb(/^J&T · EZ/), 400, { k: 140, w: 'dan', ms: 400 });
    await R.klik(tb(/^J&T · EZ/), { k: 140, w: 'kurirnya.', nama: 'J&T EZ' });
    await R.klik(tb('Lanjut'), { k: 141, w: 0.05, nama: 'Lanjut', muat: 'Isi paket' }); await cek(R, '14b');
  },
  s14b: async (R) => {
    await R.segmen('14', true);
    await R.klik(tb('Buat Request Kirim'), { k: 141, w: 'Buat', nama: 'Buat Request Kirim', muat: async () => { await R.jeda(6000); } }); await cek(R, '14c'); await R.teks(900);
  },
  s14c: async (R) => {
    const paket = { css: '[data-list-anchor^="ship"]', t: /^Nisa/ };
    await daftar(R, 'Semua Orderan'); await R.segmen('14', true); R.potong(15); await R.diam({ k: 142, w: 0.0, label: 'daftar Keep' });
    await R.klik({ css: 'button, a', t: 'Pengiriman', n: 0 }, { k: 142, w: 'pindah', nama: 'Pengiriman', muat: async () => { await R.el(paket, 40000); await R.jeda(2500); } }); await cek(R, '14d');
    await R.sorot(paket, { k: 142, w: 'Pengiriman.', w2: -0.05, nama: 'paket Nisa', tepi: 0 });
    pakai(R, '14', 'nitip', { k: 143, w: 0.0, label: 'Keep Nisa' }); sorotT(R, 'nitip', 'barang', { k: 143, w: 'nitip', w2: -0.05, nama: 'barang lunas di Keep' });
    pakai(R, '14', 'tiga', { k: 144, w: 0.0, label: 'tombol pilihan' }); sorotT(R, 'tiga', 'bar', { k: 144, w: 'tiga', w2: -0.05, nama: 'tiga tombol' });
    sorotT(R, 'tiga', 'saja', { k: 145, w: 'Buat', w2: -0.05, nama: 'Buat Tagihan Saja' });
    sorotT(R, 'tiga', 'kirim', { k: 146, w: 'Buat', w2: -0.05, nama: 'Buat Tagihan + Kirim' });
    pakai(R, '14', 'req', { k: 147, w: 0.0, label: 'Request Kirim' }); sorotT(R, 'req', 'req', { k: 147, w: 'Request', w2: -0.05, nama: 'Request Kirim' });
  },
  /** Aktivitas Pesanan (k29–k30) dipotret ulang sesudah baris pelanggan lain disembunyikan. */
  s03b: async (R) => {
    await daftar(R, 'Semua Orderan'); await R.segmen('03', true); R.potong(17);
    await R.klik(tb('Riwayat'), { k: 29, w: 'Riwayat,', nama: 'Riwayat', muat: async () => { await R.el(/^admin menambahkan .* ke pesanan Tika$/, 30000); await R.jeda(1200); } });
    const r = { t: /^admin menambahkan Khimar Salma — Dusty ×\d ke pesanan Tika/ };
    await R.gulir(r, 330, { k: 29, w: 'barang', ms: 500 });
    await R.sorot({ ...r, naik: 2 }, { k: 30, w: 'siapa', w2: -0.05, nama: 'siapa, barang apa, kapan', tepi: 3 }); await cek(R, '3f');
  },
  // 15. Batas keep dan kebiasaan harian (k148–k159).
  s15: async (R) => {
    const f = (t) => ({ css: 'button, label', t: new RegExp(`^${t}`), n: -1 });
    await bukaS(R, TIKA, 'Khimar Salma'); await keY(R, kt('Khimar Salma'), 480); await R.segmen('15');
    pakai(R, '15', 'batas', { k: 148, w: 0.0, label: 'Batas keep' }); sorotT(R, 'batas', 'batas', { k: 148, w: 'Batas', w2: -0.05, nama: 'Batas keep' }); sorotT(R, 'batas', 'baris', { k: 149, w: 'barangnya', w2: -0.05, nama: 'barang yang dilepas' });
    await R.diam({ k: 150, w: 0.0, label: 'barang di tagihan' });
    await R.sorot({ t: /^Ditahan tagihan/, naik: 0, n: -1 }, { k: 150, w: 'tagihan', w2: -0.05, nama: 'Ditahan tagihan', tepi: 3 }); await cek(R, '15a');
    // Contoh "Keep hangus" digambar di layar (toko contoh belum punya barang hangus), bentuk dan teksnya sama dengan ExpiredKeepsNote.
    await (await R.el(kt('Khimar Salma'))).evaluate((e) => {
      const d = document.createElement('section'); d.id = 'hangus'; d.className = 'rounded-lg border border-neutral-100 bg-white p-3 shadow-sm'; d.style.marginTop = '12px';
      d.innerHTML = '<p class="flex items-center gap-1.5 text-xs font-extrabold text-ink"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="text-shopee"><path d="M10 2h4M4.6 11a8 8 0 0 0 1.7 8.7 8 8 0 0 0 8.7 1.7M7.4 7.4a8 8 0 0 1 10.3 1 8 8 0 0 1 .9 10.2M2 2l20 20M12 12v-2"/></svg>Keep hangus · 7 hari terakhir</p><ul class="mt-2 space-y-1.5"><li class="text-[11px] leading-snug text-ink"><span class="font-bold">22 Des, 18.00 · 1 pcs</span><span class="block text-muted">Khimar Salma — Dusty ×1</span></li></ul><p class="mt-2 text-[10px] font-semibold text-muted">Belum dibayar sampai batas waktu. Barangnya sudah kembali ke stok.</p>';
      e.after(d);
    });
    await R.gulir({ css: '#hangus' }, 470, { k: 151, w: -0.2, ms: 500 });
    await R.sorot({ css: '#hangus' }, { k: 151, w: 'tercatat', w2: -0.05, nama: 'Keep hangus', tepi: 3 }); await cek(R, '15b');
    pakai(R, '15', 'belum', { k: 152, w: 0.0, label: 'Belum Ready' }); sorotT(R, 'belum', 'rok', { k: 152, w: 'PO', w2: -0.05, nama: 'barang PO tanpa batas keep' });
    const kartu = { t: 'Batas Keep Ready Stock', naik: 'kartu' };
    await bukaS(R, '/admin/settings/website', 'Batas Keep Ready Stock'); await keY(R, kartu, 400); await R.diam({ k: 153, w: 0.0, label: 'Pengaturan Website' });
    await R.sorot(kartu, { k: 153, w: 'ubah', w2: -0.05, nama: 'Batas Keep Ready Stock', tepi: 0 }); await cek(R, '15c');
    await daftar(R, 'Semua Orderan'); await R.diam({ k: 154, w: 0.0, label: 'daftar Keep' });
    await R.klik(tb('Filter'), { k: 154, w: 'Filter.', nama: 'Filter', muat: 'Filter Keep' });
    await R.sorot(f('Hangus dalam 24 jam'), { k: 155, w: 'Hangus', w2: -0.05, nama: 'Hangus dalam 24 jam', tepi: 0 });
    await R.sorot(f('Ready, belum ditagih'), { k: 156, w: 'Ready,', w2: -0.05, nama: 'Ready, belum ditagih', tepi: 0 });
    await R.sorot(f('Lunas, belum dikirim'), { k: 157, w: 'Lunas,', w2: -0.05, nama: 'Lunas, belum dikirim', tepi: 0 }); await cek(R, '15d');
    await daftar(R, 'Semua Orderan'); await R.diam({ k: 158, w: 0.0, label: 'daftar Keep' }); await cek(R, '15e');
  },
};
