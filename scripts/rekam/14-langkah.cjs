/**
 * Langkah rekam ep14 (kirim pakai PDF resi), dijalankan reel.cjs sebagai pembeli contoh "Rani". Langkah 1–6 boleh diulang; `kirim` (klik Buat Tagihan + Kirim)
 * mengubah data dan hanya bisa dipotret sekali. Env PDF = PDF tiruan dari 14-resi.cjs. k = nomor kalimat, w = kata.
 */
const fs = require('fs'), path = require('path');
const { GAYA, resi } = require('./14-resi.cjs');
const b = (t, n = 0) => ({ css: 'button, a, [role=button]', t, n });
const S = (R, d, k, w, nama, o = {}) => R.sorot(d, { k, w, nama, ...o });
const K = (R, d, k, w, nama, o = {}) => R.klik(d, { k, w, nama, ...o });
const G = (R, d, k, w, y = 400, ms = 600) => R.gulir(d, y, { k, w, ms });
const foto = (n) => `data:image/jpeg;base64,${fs.readFileSync(path.join(__dirname, 'aset/14', `${n}.jpg`)).toString('base64')}`;
const { CSS, papan, kepala } = require('./papan-hp.cjs');
const pesan = (n, kota, brg, f) => `<div class="psn"><img src="${foto(f)}"><div><b>${n}</b><p>${brg} × 1 · ${kota}</p><i>Perlu dikirim</i></div></div>`;
const form = (c) => `${kepala('Alamat pembeli', 'Nadia, pesanan 1 dari 3')}<div class="isi"><div class="f ${c}"><label>Nama penerima</label><div>Nadia</div><label>Nomor HP</label><div>0899•••••••</div><label>Alamat lengkap</label><div>Jl. ••••••••, Bandung</div></div></div>`;
const berkas = (n, s) => `<div class="brk" data-f="${n}"><u>PDF</u><div><b>${n}</b><small>${s}</small></div></div>`;
/** Pemilih berkas HP (tiruan, karena jendela aslinya tidak ikut terpotret). */
const pemilih = (R) => R.page.evaluate(([c, h]) => { const d = document.createElement('div'); d.id = 'pilih'; d.innerHTML = `<style>#pilih{position:fixed;inset:0;z-index:2147483600;background:#ECEBEF;font-family:Inter,Roboto,sans-serif;color:#222126}${c.replace(/(^|\})\s*body\{[^}]*\}/, '$1').replace(/\*\{box-sizing:border-box\}/, '')}#pilih *{box-sizing:border-box}</style>${h}`; document.body.appendChild(d); }, [CSS.replace(GAYA, ''), `${kepala('Pilih file', 'Unduhan')}<div class="isi">${berkas('resi-shopee.pdf', '3 halaman, hari ini')}</div>`]);
const PDF = process.env.PDF;
/** Keep Saya tanpa draf pengiriman dari rekaman sebelumnya (draf tersimpan di sessionStorage). */
const keep = async (R) => { R.jawabDialog = true; await R.buka('/orders'); await R.page.evaluate(() => Object.keys(sessionStorage).filter((k) => k.startsWith('mitrahub:cart-action-draft')).forEach((k) => sessionStorage.removeItem(k))); };
const keResi = async (R) => { await keep(R); await R.ketuk({ css: 'label, button', t: 'Semua' }); await R.ketuk(b(/^Buat Tagihan \+ Kirim Barang/)); await R.jeda(1200); await R.ketuk(b(/^Lanjut/)); };
const unggah = async (R) => { await R.page.locator('input[type=file]').first().setInputFiles(PDF); await R.el({ t: '3 resi' }, 20000); await R.jeda(500); };
const keOngkir = async (R) => { await keResi(R); await R.ketuk(b(/^Resi sendiri/)); await unggah(R); };
const keIsi = async (R) => { await keOngkir(R); await R.ketuk(b(/^Sudah dibayar/)); await R.ketuk(b(/^Lanjut/)); await R.jeda(1200); };
const tambah = (t) => ({ css: `button[aria-label="Tambah ${t}"]` });
const GMS = 'Gamis Navy', TNK = 'Tunik Kanaya';

module.exports = {
  l1: async (R) => {
    await papan(R, `${kepala('Pesanan Shopee', '3 pesanan baru hari ini')}<div class="isi">${pesan('Nadia', 'Bandung', GMS, 'gamis')}${pesan('Fitri', 'Semarang', GMS, 'gamis')}${pesan('Laila', 'Surabaya', TNK, 'tunik')}</div>`);
    await R.segmen('01');
    await S(R, { css: '.isi .psn', n: 0 }, 1, 'tiga', 'tiga pesanan', { w2: 'masuk?' });
    await papan(R, form('')); await R.diam({ k: 2, w: 0.05, label: 'alamat pembeli' });
    await papan(R, form('coret')); await R.diam({ k: 2, w: 'nggak', label: 'nggak perlu diketik', tempat: true });
    await papan(R, `${kepala('resi-shopee.pdf', '3 halaman')}<div class="isi">${[0, 1, 2].map((i) => `<div class="lembar">${resi(i)}</div>`).join('')}</div>`);
    await R.diam({ k: 3, w: 'kirim', label: 'PDF resi' });
    await S(R, { css: '.atas b' }, 4, 'Unduh', 'resi-shopee.pdf', { w2: 'Center.' });
    await G(R, { css: '.lembar', n: 1 }, 4, 'Satu', 420, 900); await G(R, { css: '.lembar', n: 2 }, 4, 'berisi', 420, 900);
    await G(R, { css: '.pickup', n: 2 }, 5, 0.05, 400, 500);
    await S(R, { css: '.pickup', n: 2 }, 5, 'alamat', 'alamat pickup', { w2: 'barangnya.' });
    await papan(R, `${kepala('File resi', 'Unduhan')}<div class="isi">${berkas('resi-shopee.pdf', '3 halaman, hari ini')}${berkas('resi-tiktok-shop.pdf', '2 halaman, hari ini')}</div>`);
    await R.diam({ k: 6, w: 0.05, label: 'file resi' });
    await S(R, { css: '.brk', n: 1 }, 6, 'TikTok', 'resi-tiktok-shop.pdf', { w2: 'sama.' });
  },
  l2: async (R) => {
    await keep(R); await R.segmen('02');
    await S(R, { css: 'a, button', t: /^Keep Saya/ }, 7, 'ada', 'Keep Saya');
    await S(R, { css: 'main *', t: GMS, naik: 1 }, 8, 'dua', GMS); await S(R, { css: 'main *', t: TNK, naik: 1 }, 8, 'satu', TNK);
    await K(R, { css: 'label, button', t: 'Semua' }, 8, 'Centang', 'Semua');
    await K(R, b(/^Buat Tagihan \+ Kirim Barang/), 9, 'Buat', 'Buat Tagihan + Kirim Barang', { muat: () => R.el(b(/^Lanjut/), 20000) });
    await S(R, [{ t: 'Qty tagihan & kirim', naik: 1 }, { t: /^Qty tagihan & kirim \(maks 2\)$/, naik: 1 }], 10, 'Cek', 'jumlah');
    await K(R, b(/^Lanjut/), 10, 'Lanjut.', 'Lanjut');
  },
  l3: async (R) => {
    await keResi(R); await R.segmen('03');
    await S(R, { t: 'Dikirim pakai apa?' }, 11, 'dikirim', 'Dikirim pakai apa?');
    await K(R, b(/^Resi sendiri/), 11, 'Resi', 'Resi sendiri');
    await S(R, { css: 'textarea', n: 0 }, 12, 'Tempel', 'Tempel nomor resi');
    await K(R, { css: 'label, button', t: /Unggah PDF resi/ }, 13, 'Unggah', 'Unggah PDF resi', { aksi: async () => {}, muat: () => pemilih(R) });
    await K(R, { css: '#pilih .brk' }, 13, 'pilih', 'resi-shopee.pdf', { aksi: async () => {}, muat: async () => { await unggah(R); await R.page.evaluate(() => document.getElementById('pilih')?.remove()); } });
    await S(R, { t: '3 resi', naik: 1 }, 14, 'tiga', '3 resi');
    await K(R, b('Lihat daftar'), 14, 'resi.', 'Lihat daftar');
    await G(R, { t: /^Alamat dan nama pengirim mengikuti resi/ }, 15, 0.05, 480, 450);
    await S(R, { t: /^Alamat dan nama pengirim mengikuti resi/ }, 15, 'Alamat', 'alamat mengikuti resi', { w2: 'resi.' });
    await S(R, b('Tambah PDF'), 16, 'baru', 'Tambah PDF');
  },
  l4: async (R) => {
    await keOngkir(R); await R.segmen('04');
    await G(R, { t: 'Ongkir resinya' }, 17, 0.05, 330);
    await S(R, { t: 'Ongkir resinya' }, 17, 'Ongkir', 'Ongkir resinya');
    await K(R, b(/^Sudah dibayar/), 18, 'Sudah', 'Sudah dibayar');
    await S(R, b(/^Belum dibayar/), 19, 'Belum', 'Belum dibayar');
    await K(R, b(/^Lanjut/), 20, 'Lanjut.', 'Lanjut', { muat: () => R.el(b(/^Paket Berikutnya/), 20000) });
  },
  l5: async (R) => {
    await keIsi(R); await R.segmen('05');
    await S(R, [{ css: 'button[aria-label^="Paket 1"]' }, { css: 'button[aria-label^="Paket 3"]' }], 21, 'tiga', 'tiga paket');
    await S(R, { css: 'main canvas, main img', n: 0 }, 22, 'Gambar', 'gambar resi');
    await G(R, tambah(GMS), 22, 'pesanan', 430);
    await K(R, tambah(GMS), 23, 'tambah', 'tanda tambah');
    await K(R, b(/^Paket Berikutnya/), 24, 'Berikutnya,', 'Paket Berikutnya');
    await G(R, tambah(GMS), 24, 'lalu', 430, 300);
    await K(R, tambah(GMS), 24, 'kedua', 'tanda tambah');
    await R.ketuk(b(/^Paket Berikutnya/)); await R.page.evaluate(() => scrollTo(0, 0));
    await (await R.el(tambah(TNK))).evaluate((e) => e.scrollIntoView({ block: 'center' })); await R.diam({ k: 24, w: 'dan', label: 'paket 3' });
    await K(R, tambah(TNK), 24, 'ketiga.', 'tanda tambah');
    await S(R, { t: TNK, naik: 'kartu', lebar: 250 }, 25, 'Sisanya', 'sisa barang');
    await K(R, b(/^Cek Paket/), 26, 'Cek', 'Cek Paket');
  },
  /** Isi ketiga paket di luar kamera sampai Konfirmasi, potret Cek (k27–29). `kirim` melanjutkan dari sini. */
  l6: async (R) => {
    await keIsi(R); for (const t of [GMS, GMS]) { await R.ketuk(tambah(t)); await R.ketuk(b(/^Paket Berikutnya/)); await R.jeda(500); } await R.ketuk(tambah(TNK)); await R.ketuk(b(/^Cek Paket/)); await R.jeda(900);
    await R.page.evaluate(() => scrollTo(0, 0)); await R.segmen('06');
    await S(R, [{ t: /^1\. SPX/ }, { t: '1x Gamis Navy', n: 0 }], 27, 'nomor', 'resi dan isi paket 1'); await S(R, [{ t: /^3\. SPX/ }, { t: '1x Tunik Kanaya' }], 27, 'isi', 'resi dan isi paket 3');
    await S(R, b('Ubah', 0), 28, 'Ubah', 'Ubah');
    await S(R, { t: '3 paket, 3 tagihan', n: 0 }, 29, 'Tiga', '3 paket, 3 tagihan'); await S(R, { t: 'Total semua tagihan', naik: 1 }, 29, 'bayarnya', 'Total semua tagihan');
  },
  /** SEKALI SAJA: mengajukan 3 tagihan. */
  kirim: async (R) => { await R.segmen('06', true); await K(R, b(/^Buat Tagihan \+ Kirim/, -1), 30, 'Buat', 'Buat Tagihan + Kirim', { muat: () => R.el({ t: /^3 tagihan/ }, 40000) }); await R.teks(700); },
  /** Lanjutan `kirim` tanpa memuat ulang halaman; tagihannya disetujui admin di tab lain sebelum menu Tagihan dibuka. Env ID = id pelanggan. */
  l7: async (R) => {
    await R.segmen('07'); await S(R, { t: /^Admin memeriksa/ }, 31, 'Admin', 'Admin memeriksa tagihannya dulu');
    const asli = R.page, adm = await asli.context().newPage(); await R.pindah(adm); await R.buka(`/admin/invoices/reseller/${process.env.ID}`); await R.ketuk(b(/^Perlu Tindakan/)); await R.ketuk(b(/^Setujui 3 tagihan sekaligus/)); await R.jeda(800); await R.foto('adm-setujui'); await R.ketuk(b('Setujui', -1)); await R.jeda(4000); await R.foto('adm-sesudah');
    await R.pindah(asli); await adm.close(); await asli.bringToFront();
    await K(R, b(/^Buka menu Tagihan/), 32, 'menu', 'Buka menu Tagihan', { muat: () => R.el(b(/Bayar Semua/), 30000) }); await R.teks(900);
    await K(R, b(/Bayar Semua/), 32, 'Bayar', 'Bayar Semua', { muat: () => R.jeda(3000) }); await R.teks(900);
  },
  /** Sesudah ketiga tagihan lunas (dicatat admin) dan ada satu barang lunas lain di Keep. Boleh diulang. */
  l7b: async (R) => {
    await R.segmen('07', true); R.potong(5);
    await R.buka('/orders?tab=pengiriman'); await R.diam({ k: 33, w: 0.05, label: 'Pengiriman' });
    await S(R, { t: 'Siap dikirim', n: 0 }, 33, 'cetak', 'Siap dikirim');
    await K(R, b(/^Lihat Detail/), 34, 'Buka', 'Lihat Detail', { muat: () => R.el(b(/Ganti Resi/), 20000) });
    await G(R, b(/Ganti Resi/), 34, 'paketnya,', 430, 500); await K(R, b(/Ganti Resi/), 34, 'Ganti', 'Ganti Resi');
    await S(R, { t: 'Resi pengganti, isi salah satu' }, 35, 'sebelum', 'Resi pengganti');
    await keep(R); await R.ketuk({ css: 'label, button', t: 'Semua' }); await R.diam({ k: 36, w: 0.05, label: 'barang lunas di Keep' });
    await S(R, { t: 'Lunas', n: 0 }, 36, 'lunas', 'Lunas'); await K(R, b(/^Request Kirim/), 36, 'Request', 'Request Kirim', { muat: () => R.el(b(/^Lanjut/), 20000) });
    await R.ketuk(b(/^Lanjut/)); await R.ketuk(b(/^Resi sendiri/)); await R.diam({ k: 37, w: 0.05, label: 'Request Kirim, Resi sendiri' });
    await S(R, { css: 'label, button', t: /Unggah PDF resi/ }, 37, 'sampai', 'banyak resi sekaligus');
    await R.buka('/orders?tab=pengiriman'); await R.diam({ k: 38, w: 0.05, label: 'Pengiriman' });
    await S(R, { css: 'a, button', t: /^Dikemas/ }, 38, 'resinya', 'tiga paket');
  },
  cek: async (R) => { await R.foto('l6'); await R.teks(1600); },
  /** Langkah terakhir ep11 (k52–k58) di jendela 600 × 540: UKURAN=600x540. Berhenti sebelum tagihan dibuat. */
  ep11: async (R) => {
    await R.page.setViewportSize({ width: 600, height: 540 });
    await keep(R); await R.segmen('08');
    await K(R, { css: 'label, button', t: 'Semua' }, 52, 'centang', 'Semua');
    await K(R, b(/^Buat Tagihan \+ Kirim Barang/), 52, 'Buat', 'Buat Tagihan + Kirim Barang', { muat: async () => { await R.jeda(1200); await R.ketuk(b(/^Lanjut/)); await R.el(b(/^Resi sendiri/), 20000); await R.jeda(500); } });
    await K(R, b(/^Resi sendiri/), 53, 'Resi', 'Resi sendiri'); await G(R, { css: 'label, button', t: /Unggah PDF resi/ }, 53, 'lalu', 300, 400);
    await K(R, { css: 'label, button', t: /Unggah PDF resi/ }, 53, 'Unggah', 'Unggah PDF resi', { aksi: async () => {}, muat: () => unggah(R) });
    const u = R.page.url();
    await papan(R, `${kepala('resi-shopee.pdf', '3 halaman')}<div class="isi" style="max-width:420px;margin:0 auto">${[0, 1, 2].map((i) => `<div class="lembar">${resi(i)}</div>`).join('')}</div>`);
    await R.diam({ k: 54, w: 'PDF', label: 'PDF resi' }); await S(R, { css: '.atas b' }, 54, 'PDF', 'resi-shopee.pdf', { w2: 'Shop.' });
    await S(R, { css: '.tuju', n: 0 }, 55, 'Alamat', 'alamat pembeli', { w2: 'pembeli' }); await S(R, { css: '.kirim', n: 0 }, 55, 'nama', 'nama toko', { w2: 'situ.' });
  },
  ep11b: async (R) => {
    await R.page.setViewportSize({ width: 600, height: 540 });
    await keOngkir(R); await R.segmen('08', true); if (process.env.POTONG) R.potong(+process.env.POTONG);
    await (await R.el({ t: 'Ongkir resinya' })).evaluate((e) => scrollTo(0, scrollY + e.getBoundingClientRect().top - 200)); await R.diam({ k: 56, w: 0.05, label: 'Ongkir resinya' });
    await K(R, b(/^Sudah dibayar/), 56, 'Sudah#2', 'Sudah dibayar'); await R.foto('ongkir');
    await K(R, b(/^Lanjut/), 57, 'fokus', 'Lanjut', { muat: () => R.el(b(/^Paket Berikutnya/), 20000) }); await R.foto('isi');
    await R.page.setViewportSize({ width: 390, height: 844 });
  },
};
