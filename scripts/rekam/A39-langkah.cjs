/**
 * Langkah rekam A39 (banyak paket dropship), dijalankan reel.cjs. Env: ID = id pelanggan contoh Rani (tagihannya diajukan lewat 14-langkah.cjs), D1 = id tagihan pertama, PDF = resi tiruan.
 * Potongan bertanda SEKALI mengubah data dan hanya bisa dipotret sekali. k = nomor kalimat, w = kata.
 */
const fs = require('fs'), path = require('path');
const { resi } = require('./14-resi.cjs'), { papan, kepala } = require('./papan-hp.cjs');
const b = (t, n = 0) => ({ css: 'button, a, [role=button]', t, n });
const S = (R, d, k, w, nama, o = {}) => R.sorot(d, { k, w, nama, ...o });
const K = (R, d, k, w, nama, o = {}) => R.klik(d, { k, w, nama, ...o });
const G = (R, d, k, w, y = 400, ms = 600) => R.gulir(d, y, { k, w, ms });
const RANI = `/admin/invoices/reseller/${process.env.ID}`, BARIS = (s) => `<div class="brs">${s}</div>`;
const GAYA = `<style>.brs{background:#fff;border-radius:4px;box-shadow:4px 5px 0 rgba(39,34,143,.1);padding:20px 18px;margin-bottom:14px;font-size:19px;font-weight:700}.brs small{display:block;font-weight:500;font-size:15px;margin-top:5px;color:#222126b0}</style>`;
/** Potret titipan: dipotret sekarang, dipakai di potongan lain. */
const map = () => { const d = path.join(process.env.REEL, 'titip'); fs.mkdirSync(d, { recursive: true }); return d; };
const titip = async (R, n, el = {}) => { await R.foto(`titip/${n}`); const k = {}; for (const [a, [d, t]] of Object.entries(el)) k[a] = await R.kotak(d, t ?? 4); fs.writeFileSync(path.join(map(), `${n}.json`), JSON.stringify(k)); console.log(`  titip ${n}`); };
const pakai = (R, seg, n, o) => { fs.copyFileSync(path.join(map(), `${n}.png`), path.join(process.env.REEL, seg, `t-${n}.png`)); R.tambah({ jenis: 'diam', ...o, gambar: `t-${n}.png` }); };
const sorotT = (R, n, a, o) => R.tambah({ jenis: 'sorot', label: o.nama || a, ...o, kotak: JSON.parse(fs.readFileSync(path.join(map(), `${n}.json`), 'utf8'))[a] });
const perlu = async (R) => { await R.buka(RANI); await R.ketuk(b(/^Perlu Tindakan/)); await R.jeda(800); };

// Pengiriman: paket Rani dari tiga tagihan tadi (A, B, C), paket bernomor resi saja (N), dan paket biasa (W).
const A = '4a66467f', B = '4372b903', BB = '4372b903-d71c-4a9f-b249-3ab8b46ec965', C = '52e312cd-0d78-4a52-9ff9-1b2da0c50288', N = 'b0068be0-bb5d-4854-b67b-bfa8d6910974', W = '5fda3644';
const kp = (id) => ({ t: new RegExp(`^No\\. Kirim: ?#${id.slice(0, 8)}`, 'i'), naik: 'kartu' }), di = (id, t) => ({ t, dalam: kp(id) }), cb = (id) => ({ css: 'input[type=checkbox]', dalam: kp(id) });
const D = (id) => `/admin/orders/pengiriman/${id}`;
const keY = async (R, d, y) => { await (await R.el(d)).evaluate((e, y) => { const b = e.getBoundingClientRect(); scrollTo(0, scrollY + b.top + b.height / 2 - y); }, y); await R.jeda(250); };
const dikemas = async (R) => { await R.buka('/admin/orders?tab=pengiriman&sub=dikemas'); await R.ketuk(b('Semua Orderan')); await R.el(kp(A), 25000); await R.jeda(1500); };
const buka = async (R, u, d) => { await R.buka(u); await R.el(d, 25000); await R.jeda(1200); };
const lembar = (n, judul, s) => `${kepala(judul, s)}<div class="isi">${n.map((i) => `<div class="lembar">${resi(i)}</div>`).join('')}</div>`;
const cr = b(/^Cetak Resi dari Pembeli/), gr = b(/^Ganti Resi/), cl = { css: 'button', t: /^Cetak Label/, n: 0 };

const ORANG = [['Bu Sinta', '08990000122911', 'Jl. Kenanga No. 12', 'Coblong', 'Kota Bandung'], ['Bu Wati', '08990000122912', 'Jl. Cempaka No. 8', 'Ngaliyan', 'Kota Semarang'], ['Mbak Dewi', '08990000122913', 'Jl. Anggrek No. 21', 'Gubeng', 'Kota Surabaya']];
const DAFTAR = ORANG.map(([n, hp, jl, kec, kota]) => `${n}\n${hp}\n${jl}, Kec. ${kec}, ${kota}`).join('\n\n'), sv = (t) => ({ css: `input[aria-label="Tandai semua varian ${t}"]` }), klk = (h) => h.evaluate((e) => e.click());
const keepRani = async (R) => { R.jawabDialog = true; await R.buka(`/admin/orders/keranjang/${process.env.ID}`); await R.page.evaluate(() => { for (const g of [sessionStorage, localStorage]) for (const k of Object.keys(g)) if (/draft/.test(k)) { console.log(k); g.removeItem(k); } }); await R.el(sv('Gamis Navy'), 30000); await R.jeda(1500); }, cent = async (R, t) => { await klk(await R.el(sv(t))); await R.jeda(300); };
const BTK = b(/^Buat Tagihan \+ Kirim/), LJ = b(/^Lanjut/), tbh = (t) => ({ css: `button[aria-label="Tambah ${t}"]` });
const chatRani = `<style>.gl{background:#fff;border-radius:4px 16px 16px 16px;padding:14px 16px;margin:0 40px 14px 0;font-size:16.5px;line-height:1.5;box-shadow:0 1px 2px #0002}.gl.pd{display:flex;gap:12px;align-items:center;font-weight:700}.gl u{text-decoration:none;width:40px;height:48px;border-radius:4px;background:#B3261E;color:#fff;font-weight:800;font-size:13px;display:grid;place-items:center}</style>${kepala('Rani', 'Chat')}<div class="isi"><div class="gl">Kak, ini kiriman hari ini ya.</div><div class="gl pd"><u>PDF</u>resi-shopee.pdf</div><div class="gl">${ORANG.map((o) => `${o[0]}<br>0899•••••••<br>Jl. ••••••••, ${o[4]}`).join('<br><br>')}</div></div>`;

module.exports = {
  s1: async (R) => {
    map(); await perlu(R); await titip(R, 'tiga', { tiga: [[{ t: /^Tagihan Barang #/, naik: 'kartu', n: 0 }, { t: /^Tagihan Barang #/, naik: 'kartu', n: 1 }], 0], setujui: [b(/^Setujui 3 tagihan/), 3] });
    await papan(R, `${GAYA}${kepala('Kiriman dari Rani', '3 paket dropship')}<div class="isi">${['Nadia, Bandung', 'Fitri, Semarang', 'Laila, Surabaya'].map((s, i) => BARIS(`Paket ${i + 1}<small>${s}</small>`)).join('')}</div>`);
    await R.segmen('01'); await S(R, [{ css: '.brs', n: 0 }, { css: '.brs', n: 2 }], 1, 'tiga', 'tiga paket', { w2: 'paket?' });
    pakai(R, '01', 'tiga', { k: 2, w: 0.05, label: 'tiga tagihan' });
    const pdf = `${kepala('resi-shopee.pdf', '3 halaman')}<div class="isi">${[0, 1, 2].map((i) => `<div class="lembar">${resi(i)}</div>`).join('')}</div>`;
    await papan(R, pdf); await R.diam({ k: 2, w: 'resinya', label: 'tiga resi' }); await G(R, { css: '.lembar', n: 1 }, 2, 'tiga.', 420, 900);
    await papan(R, `${GAYA}${kepala('Yang kita kerjakan', 'Pelanggan: Rani')}<div class="isi">${BARIS('1. Setujui tagihannya')}${BARIS('2. Cetak resinya')}${BARIS('3. Ganti resi yang salah')}</div>`);
    await R.diam({ k: 3, w: 0.05, label: 'tiga pekerjaan' });
    for (const [n, w, t] of [[0, 'setujui', 'Setujui tagihannya'], [1, 'cetak', 'Cetak resinya'], [2, 'ganti', 'Ganti resi yang salah']]) await S(R, { css: '.brs', n }, 3, w, t, n < 2 ? { w2: ['tagihannya,', 'resinya,'][n] } : {});
    await papan(R, pdf); await R.diam({ k: 4, w: 0.05, label: 'PDF resi Rani' }); await S(R, { css: '.atas b' }, 4, 'PDF', 'resi-shopee.pdf', { w2: 'sendiri.' });
  },
  s2: async (R) => {
    await R.buka('/admin/pusat-tindakan'); await R.jeda(2500); await R.segmen('02');
    await K(R, R.nav('Tagihan'), 5, 'Tagihan,', 'Tagihan', { muat: async () => { await R.el({ css: 'main *', t: /^Perlu ACC/ }, 40000); await R.jeda(2500); } });
    const cari = { css: 'input[placeholder^="Cari nama"]' };
    await R.klik(cari, { k: 5, w: 'cari', nama: 'Cari nama' }); await R.ketik('Rani', { k: 5, w: 'Rani,', per: 0.07, tunggu: true });
    await K(R, { css: 'main *', t: /^Rani$/, naik: 'kartu' }, 5, 'kartunya.', 'kartu Rani', { muat: () => R.el(b(/^Setujui 3 tagihan/), 30000) });
    await S(R, b(/^Perlu Tindakan/), 6, 'Perlu', 'Perlu Tindakan', { w2: 'Tindakan,' });
    await S(R, [{ t: /^Tagihan Barang #/, naik: 'kartu', n: 0 }, { t: /^Tagihan Barang #/, naik: 'kartu', n: 1 }], 6, 'tiga', 'tiga tagihan');
    await R.buka(`/admin/invoices/${process.env.D1}`); await R.el(b(/^ACC — Terbitkan/), 30000); await R.jeda(800); await R.diam({ k: 7, w: 0.05, label: 'detail tagihan' });
    await S(R, { css: 'main *', t: 'Gamis Navy', n: 0 }, 7, 'barang,', 'barang', { w2: 'barang,' }); await S(R, { t: /^Harga normal\/pcs/, naik: 1 }, 7, 'harga,', 'harga');
    await G(R, { t: /^Resi sendiri — ongkir sudah/ }, 7, 'ongkirnya.', 430, 600);
    await S(R, { t: /^Resi sendiri — ongkir sudah/, naik: 1 }, 8, 'Sudah', 'ongkir sudah dibayar');
  },
  s2x: async (R) => { await R.buka('/admin/pusat-tindakan'); await R.jeda(2500); await R.foto('02/001'); },
  /** SEKALI: menyetujui ketiga tagihan. */
  s2b: async (R) => {
    await perlu(R); await R.segmen('02', true); await R.diam({ k: 9, w: 0.05, label: 'tiga tagihan' });
    await K(R, b(/^Setujui 3 tagihan sekaligus/), 9, 'Setujui', 'Setujui 3 tagihan sekaligus', { muat: () => R.jeda(900) }); await R.foto('dlg'); await R.teks(3000);
  },
  s2c: async (R) => {
    await R.segmen('02', true); await S(R, { t: /Rp 520\.000/, n: -1 }, 10, 'total', 'total ketiganya');
    await K(R, b('Setujui', -1), 10, 'Setujui.', 'Setujui', { muat: () => R.jeda(4500) }); await R.foto('acc'); await R.teks(900, 'main');
  },
  s2d: async (R) => {
    await R.segmen('02', true); R.potong(18);
    await R.buka('/tagihan'); await R.jeda(2500); await R.teks(600, 'main'); await R.diam({ k: 11, w: 'membayar', label: 'Tagihan di akun Rani' }); await S(R, b(/Bayar Semua/), 11, 'ketiganya', 'Bayar Semua');
    await R.buka(RANI); await R.ketuk(b(/^Terbuka/)); await R.jeda(1000); await titip(R, 'terbuka', { terbuka: [b(/^Terbuka/), 2] });
    await R.page.evaluate(() => document.querySelectorAll('main input[type=checkbox]')[0].click()); await R.jeda(800); await titip(R, 'catat', { catat: [b(/^Catat Pembayaran/, -1), 3] });
  },
  s4: async (R) => {
    await dikemas(R); await keY(R, kp(A), 400); await titip(R, 'dikemas', { tab: [b('Dikemas'), 4] });
    await R.segmen('04'); await R.page.evaluate(() => scrollTo(0, 0));
    fs.copyFileSync(path.join(map(), 'catat.png'), path.join(process.env.REEL, '04/001.png')); await sorotT(R, 'catat', 'catat', { k: 17, w: 'konfirmasi', nama: 'Catat Pembayaran' });
    await R.diam({ k: 18, w: 0.05, label: 'Pengiriman' }); await S(R, b('Pengiriman'), 18, 'Pengiriman,', 'Pengiriman', { w2: 'Pengiriman,' }); await S(R, b('Dikemas'), 18, 'Dikemas.', 'Dikemas', { w2: 0.3 });
    await G(R, kp(A), 19, 0.05, 400, 700); await S(R, di(A, 'Resi Sendiri'), 19, 'Resi', 'Resi Sendiri', { w2: 'Sendiri.', tepi: 6 }); await S(R, di(A, /^Tujuan:/), 19, 'resinya', 'Alamat sesuai resi');
  },
  s5: async (R) => {
    await dikemas(R); await keY(R, kp(C), 400); await R.segmen('05');
    await K(R, { css: 'main button,main a', t: 'Detail', dalam: kp(C) }, 20, 'Detail', 'Detail', { muat: async () => { await R.el(cr, 30000); await R.jeda(1500); } });
    await G(R, { t: 'Dokumen & Cetak' }, 20, 'lalu', 330, 800); await S(R, { t: 'Dokumen & Cetak' }, 20, 'Dokumen', 'Dokumen & Cetak');
    await K(R, cr, 21, 'Cetak', 'Cetak Resi dari Pembeli (PDF)', { aksi: async () => {}, muat: () => papan(R, lembar([0], 'Siap dicetak', '1 halaman, resi paket ini')) });
    await S(R, { css: '.lembar', n: 0 }, 22, 'hanya', 'resi paket ini');
    await S(R, { css: '.tuju', n: 0 }, 23, 'Nama', 'penerima dan alamat', { w2: 'alamat,' }); await S(R, { css: '.kirim', n: 0 }, 23, 'pengirimnya', 'pengirim');
    await buka(R, D(C), cr); await R.diam({ k: 24, w: 0.05, label: 'Detail Pengiriman' }); await S(R, { t: /^Nama penerima, alamat, dan pengirimnya/ }, 24, 'tidak', 'alamat ada di resi', { tepi: 6 });
  },
  s5b: async (R) => {
    await buka(R, D(C), cr); await R.segmen('05', true); R.potong(11); await S(R, { t: /Gamis Navy$/, n: -1 }, 25, 'cocokkan', 'isi paket');
    await buka(R, D(N), b(/^Cetak Label Resi 10/)); await keY(R, b(/^Cetak Label Resi 10/), 440); await R.diam({ k: 26, w: 0.05, label: 'paket bernomor resi' });
    await S(R, { t: /^SPX•+\d+$/ }, 26, 'nomor', 'nomor resi', { w2: 'resi?' }); await S(R, b(/^Cetak Label Resi 10/), 26, 'Cetak', 'Cetak Label Resi 10×10');
    await buka(R, D(C), cr); await keY(R, b(/^Buka PDF Resi/), 420); await R.diam({ k: 27, w: 0.05, label: 'PDF resi' }); await S(R, b(/^Buka PDF Resi/), 27, 'terhapus', 'Buka PDF Resi');
  },
  s6: async (R) => {
    await dikemas(R); await keY(R, kp(A), 420); await R.segmen('06'); await S(R, di(A, /^No\. Kirim/), 28, 'Tiga', 'paket Rani', { w2: 'paket' }); await G(R, kp(B), 28, 'dibuka', 420, 900);
    await R.page.evaluate(() => scrollTo(0, 0)); await R.diam({ k: 29, w: 0.05, label: 'Pengiriman' }); await S(R, b('Pengiriman'), 29, 'Pengiriman,', 'Pengiriman', { w2: 'Pengiriman,' });
    await keY(R, kp(A), 330); await R.diam({ k: 29, w: 'lalu', label: 'paket Rani', tempat: true }); await K(R, cb(A), 29, 'centang', 'centang paket');
    for (const id of [B, C]) { await keY(R, cb(id), 330); await R.ketuk(cb(id)); } await keY(R, kp(B), 330); await R.diam({ k: 29, w: 'ketiganya.', label: 'ketiganya tercentang', tempat: true }); await R.foto('c3'); await R.teks(200, 'footer');
    await K(R, cl, 30, 'Cetak', 'Cetak Label', { aksi: async () => {}, muat: () => papan(R, lembar([2, 1, 0], 'Siap dicetak', '3 halaman, jadi satu cetakan')) });
    await G(R, { css: '.lembar', n: 1 }, 30, 'jadi', 420, 1100);
  },
  s6b: async (R) => {
    await dikemas(R); for (const id of [A, B, C, W]) { await keY(R, cb(id), 330); await R.ketuk(cb(id)); } await keY(R, kp(W), 330);
    await R.segmen('06', true); R.potong(11); await R.diam({ k: 31, w: 0.05, label: 'paket biasa' }); await S(R, cb(W), 31, 'ikut', 'ikut dicentang', { w2: 'dicentang.', tepi: 6 }); await S(R, di(W, /^Tujuan:/), 31, 'label', 'alamat Mbak Dewi', { tepi: 6 });
  },
  /** SEKALI: mengganti resi paket B dengan PDF di env GANTI. */
  s7: async (R) => {
    const isi = { css: 'label, button', t: /Unggah PDF resi/ }, no = { css: '#resi-nomor' }, sp = b(/^Simpan Resi/);
    await dikemas(R); await keY(R, kp(B), 400); await R.segmen('07'); await R.sorot(di(B, /^No\. Kirim/), { k: 32, w: 'satu', w2: 'resinya', nama: 'paket Rani' });
    await K(R, { css: 'main button,main a', t: 'Detail', dalam: kp(B) }, 32, 'Detail', 'Detail', { muat: async () => { await R.el(gr, 30000); await R.jeda(1500); } });
    await G(R, gr, 32, 'paketnya.', 470, 700); await K(R, gr, 33, 'Ganti', 'Ganti Resi', { muat: () => R.jeda(1000) });
    await S(R, isi, 33, 'unggah', 'Unggah PDF resi'); await S(R, no, 33, 'tempel', 'Tempel nomor resi');
    await R.page.locator('input[type=file][accept*="pdf"]').first().setInputFiles(process.env.GANTI); await R.jeda(3500); await R.foto('ganti'); await R.teks(2000, 'main'); await R.diam({ k: 34, w: 0.05, label: 'PDF pengganti' });
    await K(R, sp, 34, 'Simpan', 'Simpan Resi', { muat: () => R.jeda(3500) }); await R.foto('sudah'); await R.teks(1500, 'main');
  },
  s7b: async (R) => {
    await buka(R, D(BB), gr); await keY(R, cr, 520); await R.segmen('07', true); R.potong(Number(process.env.DARI)); await R.diam({ k: 35, w: 0.05, label: 'resi baru' }); await S(R, { t: /^SPX•+\d+$/ }, 35, 'Resi', 'nomor resi', { w2: 'tercetak?' }); await S(R, cr, 35, 'cetak', 'Cetak Resi dari Pembeli (PDF)');
    await buka(R, `/orders/pengiriman/${BB}`, gr); await R.diam({ k: 36, w: 0.05, label: 'akun Rani' }); await G(R, gr, 36, 'juga', 450, 700); await S(R, gr, 36, 'sendiri', 'Ganti Resi');
    await buka(R, D(BB), gr); await R.diam({ k: 37, w: 0.05, label: 'Detail Pengiriman' }); await S(R, { t: 'Siap Packing' }, 37, 'sebelum', 'belum dikirim', { tepi: 5 });
  },
  /** SEKALI: tagihan ke-4 (ongkir resinya Belum dibayar) diisi ongkirnya lalu di-ACC. titip/belum = potret pilihan pelanggan di akunnya. */
  s3: async (R) => {
    const ok = { css: 'input[placeholder="Nominal ongkir"]' }, acc = b(/^ACC — Terbitkan/), kt = { t: /^Tagihan Barang #/, naik: 'kartu', n: 0 }, ld = { css: 'main *', t: /^Lihat detail & aksi/, n: -1 };
    await perlu(R); await R.jeda(1200); await R.segmen('03'); await S(R, kt, 12, 'ongkirnya', 'ongkirnya masih kosong', { w2: 'kosong' });
    pakai(R, '03', 'belum', { k: 13, w: 0.05, label: 'pilihan pelanggan' }); await sorotT(R, 'belum', 'belum', { k: 13, w: 'Belum', nama: 'Belum dibayar' });
    await R.diam({ k: 14, w: 0.02, label: 'Perlu Tindakan' }); await K(R, ld, 14, 'Lihat', 'Lihat detail & aksi', { muat: async () => { await R.el(acc, 30000); await R.jeda(2500); } });
    await G(R, ok, 14, 'lalu', 430, 700); await K(R, ok, 14, 'isi', 'Nominal ongkir'); await R.ketik('12000', { k: 14, w: 'ongkirnya.', per: 0.07, tunggu: true });
    await G(R, acc, 15, 0.05, 480, 500); await R.foto('isi'); await K(R, acc, 15, 'ACC', 'ACC — Terbitkan Tagihan', { muat: () => R.jeda(4500) }); await R.foto('sah'); await R.teks(900, 'main');
    pakai(R, '03', 'tiga', { k: 16, w: 0.05, label: 'dua tagihan lengkap' }); await sorotT(R, 'tiga', 'setujui', { k: 16, w: 'Setujui', nama: 'Setujui sekaligus' });
  },
  s8: async (R) => {
    await papan(R, chatRani); await R.segmen('08'); await S(R, { css: '.gl', n: 1 }, 38, 'resi', 'PDF resi', { w2: 'resi' }); await S(R, { css: '.gl', n: 2 }, 38, 'daftar', 'daftar alamat', { w2: 'alamatnya' });
    await keepRani(R); await R.diam({ k: 39, w: 'Buka', label: 'Keep Rani' }); await K(R, sv('Tunik Kanaya'), 39, 'centang', 'centang barang', { aksi: klk }); await cent(R, 'Gamis Navy'); await S(R, BTK, 40, 'Buat', 'Buat Tagihan + Kirim');
    await cent(R, 'Gamis Navy'); await cent(R, 'Tunik Kanaya'); await cent(R, 'Tunik Alnaira'); await R.diam({ k: 41, w: 0.05, label: 'barang lunas', tempat: true }); await S(R, b(/^Request Kirim/), 41, 'Request', 'Request Kirim');
    await cent(R, 'Tunik Alnaira'); await cent(R, 'Gamis Navy'); await cent(R, 'Tunik Kanaya'); await R.ketuk(BTK); await R.el(LJ, 20000); await R.jeda(700); await R.ketuk(LJ); await R.el(b(/^Resi sendiri/), 20000); await R.jeda(900); await R.diam({ k: 42, w: 0.05, label: 'Dikirim pakai apa?' });
    await K(R, b(/^Resi sendiri/), 42, 'Resi', 'Resi sendiri', { muat: () => R.jeda(700) }); await S(R, { css: 'label, button', t: /Unggah PDF resi/ }, 42, 'unggah', 'Unggah PDF resi');
    await K(R, b(/^Kurir toko/), 43, 'Kurir', 'Kurir toko', { muat: () => R.jeda(700) });
    await K(R, b('Tempel'), 43, 'tempel', 'Tempel', { aksi: async () => {}, muat: async () => { await R.page.locator('#kirim-alamat-tempel').fill(DAFTAR); await R.el({ t: '3 alamat, jadi 3 paket' }, 15000); await R.jeda(2200); await R.page.locator('#kirim-alamat-tempel').evaluate((e) => { e.scrollTop = 0; e.blur(); }); await R.jeda(300); } });
    await G(R, { t: '3 alamat, jadi 3 paket' }, 43, 'semua', 250, 700);
    await R.ketuk(LJ); await R.el(tbh('Gamis Navy'), 20000); await R.jeda(700); await R.page.evaluate(() => scrollTo(0, 0)); await R.jeda(300); await R.diam({ k: 44, w: 0.02, label: 'Isi Paket' }); await K(R, tbh('Gamis Navy'), 44, 'barang', 'tanda tambah', { muat: () => R.jeda(400) });
    await R.ketuk(b(/^Paket Berikutnya/)); await R.jeda(500); await R.ketuk(tbh('Gamis Navy')); await R.ketuk(b(/^Paket Berikutnya/)); await R.jeda(500); await R.ketuk(tbh('Tunik Kanaya')); await R.jeda(400); await R.ketuk(b(/^Pilih Kurir/)); await R.el(b(/^Termurah tiap paket/), 25000); await R.jeda(900); await R.ketuk(b(/^Termurah tiap paket/)); await R.jeda(900); await R.foto('kur'); await R.teks(900);
  },
  s8b: async (R) => { await R.ketuk(b(/^Cek Paket/)); await R.jeda(1800); await R.page.evaluate(() => scrollTo(0, 0)); await R.jeda(300); await R.foto('cek'); await R.teks(1500); },
  /** SEKALI: menerbitkan tiga tagihan + kiriman, lanjut dari s8b. */
  s8c: async (R) => {
    await R.segmen('08', true); await R.diam({ k: 44, w: 'lalu', label: 'Konfirmasi' }); await S(R, [{ t: /^1\. Bu Sinta/ }, { t: '1x Tunik Kanaya' }], 44, 'periksa', 'isi tiap paket');
    await R.ketuk(b(/^Terbitkan Tagihan \+ Kirim/)); await R.el(b(/Tagih via WhatsApp/), 40000); await R.jeda(2000); await R.page.evaluate(() => scrollTo(0, 0)); await R.jeda(300); await R.teks(600); await R.diam({ k: 45, w: 0.05, label: 'tagihan terbit' }); await S(R, b(/Tagih via WhatsApp/), 45, 'Tagih', 'Tagih via WhatsApp');
  },
  s9: async (R) => {
    await papan(R, `${GAYA}${kepala('Urutannya', 'Banyak paket dropship')}<div class="isi">${['1. Setujui sekaligus', '2. Tunggu lunas', '3. Cetak resi', '4. Kemas', '5. Kirim'].map((x) => BARIS(x)).join('')}</div>`); await R.segmen('09');
    for (const [n, w, t] of [[0, 'setujui', 'Setujui sekaligus'], [1, 'tunggu', 'Tunggu lunas'], [2, 'cetak', 'Cetak resi'], [3, 'kemas,', 'Kemas'], [4, 'kirim.', 'Kirim']]) await S(R, { css: '.brs', n }, 46, w, t);
    pakai(R, '09', 'tiga', { k: 47, w: 0.05, label: 'pelanggan dropship' }); await sorotT(R, 'tiga', 'setujui', { k: 47, w: 'hari', nama: 'Setujui sekaligus' });
  },
  /** Potret tambahan untuk k22 (dipasang lewat A39-geser.json, butir 5.2 dan 5.4). */
  s5c: async (R) => { await papan(R, lembar([0, 1, 2], 'resi-shopee.pdf', '3 halaman, dari Rani')); await R.page.evaluate(() => { for (const e of document.querySelectorAll('.lembar')) e.style.zoom = 0.42; }); await R.foto('05/t-pdf3'); },
};
