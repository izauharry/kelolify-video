/**
 * Langkah rekam ep15 (kirim ke banyak alamat), dijalankan reel.cjs sebagai pembeli contoh "Rani". l1–l7 boleh diulang; `kirim` mengubah data (sekali saja).
 * Alamat dan nomor karangan; yang tampil disamarkan 15-samarkan.js. l6 dan l7 memakai cek ongkir (berkuota). k = nomor kalimat, w = kata.
 */
const { papan, kepala } = require('./papan-hp.cjs');
const b = (t, n = 0) => ({ css: 'button, a, [role=button]', t, n });
const S = (R, d, k, w, nama, o = {}) => R.sorot(d, { k, w, nama, ...o });
const K = (R, d, k, w, nama, o = {}) => R.klik(d, { k, w, nama, ...o });
const G = (R, d, k, w, y = 400, ms = 600) => R.gulir(d, y, { k, w, ms });
const GMS = 'Gamis Navy', TNK = 'Tunik Kanaya', ZHR = 'Gamis Zahira';
const ORANG = [['Bu Sinta', '08990000122911', 'Jl. Kenanga No. 12', 'Coblong', 'Kota Bandung'], ['Bu Wati', '08990000122912', 'Jl. Cempaka No. 8', 'Ngaliyan', 'Kota Semarang'], ['Mbak Dewi', '08990000122913', 'Jl. Anggrek No. 21', 'Gubeng', 'Kota Surabaya']];
const DAFTAR = ORANG.map(([n, hp, jl, kec, kota]) => `${n}\n${hp}\n${jl}, Kec. ${kec}, ${kota}`).join('\n\n') + '\nPengirim: Dewi Collection 08990000122915';
const SEMUA = { css: 'label, button', t: 'Semua' };
const kotakCentang = (t) => ({ css: `input[aria-label="Tandai semua varian ${t}"]` });
const tambah = (t) => ({ css: `button[aria-label="Tambah ${t}"]` });
const kolom = { css: '#kirim-alamat-tempel' };

const GAYA = `<style>.org{display:flex;gap:14px;align-items:center;background:#fff;border-radius:4px;box-shadow:4px 5px 0 rgba(39,34,143,.1);padding:16px;margin-bottom:14px}.org u{text-decoration:none;width:50px;height:50px;border-radius:50%;background:#27228F;color:#fff;font-weight:800;font-size:19px;display:grid;place-items:center}
.org b{display:block;font-size:18px}.org p{margin:3px 0 0;font-size:15px;color:#222126c0}.cat{background:#fff;border-radius:4px;box-shadow:4px 5px 0 rgba(39,34,143,.1);padding:18px;font-size:17px;line-height:1.55}.cat div.k{height:26px}.pilih .a,.pilih .k{background:#27228F26}
.salin{position:absolute;right:16px;top:54px;white-space:nowrap;background:#222126;color:#fff;border-radius:10px;display:flex;font-size:16px;font-weight:600;z-index:9}.salin span{padding:13px 20px}.salin span+span{border-left:1px solid #ffffff33}</style>`;
const orang = `${GAYA}${kepala('Kirim hari ini', '3 pelanggan, 3 kota')}<div class="isi">${ORANG.map(([n, , , , kota], i) => `<div class="org"><u>${n.split(' ')[1][0]}</u><div><b>${n}</b><p>${[GMS, GMS, TNK][i]} × 1 · ${kota.replace('Kota ', '')}</p></div></div>`).join('')}</div>`;
const catatan = (n, pilih = '') => `${GAYA}${kepala('Catatan', 'Alamat kirim hari ini')}<div class="isi"><div class="cat ${pilih}">${ORANG.slice(0, n).map(([a, , , , kota], i) => `${i ? '<div class="k"></div>' : ''}<div class="a">${a}<br>0899•••••••<br>Jl. ••••••••, Kec. ••••••, ${kota}${i === 2 ? '<br>Pengirim: Dewi Collection 0899•••••••' : ''}</div>`).join('')}</div></div>${pilih ? '<div class="salin"><span>Pilih semua</span><span id="salin">Salin</span></div>' : ''}`;

const chat = `${GAYA}<style>.gl{background:#fff;border-radius:4px 16px 16px 16px;padding:14px 16px;margin:0 50px 14px 0;font-size:16px;line-height:1.5;box-shadow:0 1px 2px #0002}.gl.s{background:#dcf5d5;margin:0 0 14px 110px;border-radius:16px 4px 16px 16px}</style>${kepala('Bu Sinta', 'Chat')}<div class="isi"><div class="gl">Bu Sinta<br>0899•••••••<br>Jl. ••••••••, Kec. ••••••, Kota Bandung</div><div class="gl">Kirim ke alamat ini ya, Kak.</div><div class="gl s">Siap, Bu. Dikirim hari ini.</div></div>`;

/** Keep Saya tanpa draf pengiriman dari rekaman sebelumnya. */
const keep = async (R) => { R.jawabDialog = true; await R.buka('/orders'); await R.page.evaluate(() => Object.keys(sessionStorage).filter((k) => k.startsWith('mitrahub:cart-action-draft')).forEach((k) => sessionStorage.removeItem(k))); };
const centang = async (R, t) => { await (await R.el(kotakCentang(t))).evaluate((e) => e.click()); await R.jeda(250); };
const keAlamat = async (R) => { await keep(R); await centang(R, GMS); await centang(R, TNK); await R.ketuk(b(/^Buat Tagihan \+ Kirim Barang/)); await R.jeda(900); await R.ketuk(b(/^Lanjut/)); await R.jeda(400); };
const tempel = async (R) => { await (await R.el(kolom)).fill(DAFTAR); await R.el({ t: '3 alamat, jadi 3 paket' }, 15000); await R.jeda(2200); await (await R.el(kolom)).evaluate((e) => { e.scrollTop = 0; e.blur(); }); await R.jeda(200); };
const CB = { css: 'input[type=checkbox]', n: -1 }, DS = { css: '[aria-label="Nama pengirim dropship"]' }, DH = { css: '[aria-label="Nomor HP pengirim dropship"]' };
const dropship = async (R) => { await (await R.el(CB)).evaluate((e) => e.click()); await (await R.el(DS)).fill('Rani Hijab'); await (await R.el(DH)).fill('08990000122914'); await R.jeda(300); };
const keIsi = async (R) => { await keAlamat(R); await tempel(R); await dropship(R); await R.ketuk(b(/^Lanjut/)); await R.jeda(900); };
const isiSemua = async (R) => { for (const t of [GMS, GMS]) { await R.ketuk(tambah(t)); await R.ketuk(b(/^Paket Berikutnya/)); await R.jeda(400); } await R.ketuk(tambah(TNK)); };
const TERMURAH = b(/^Termurah tiap paket/);
const keKurir = async (R) => { await keIsi(R); await isiSemua(R); await R.ketuk(b(/^Pilih Kurir/)); await R.el(TERMURAH, 25000); await R.jeda(700); await R.page.evaluate(() => scrollTo(0, 0)); };

module.exports = {
  l1: async (R) => {
    await papan(R, orang); await R.segmen('01');
    await S(R, [{ css: '.org', n: 0 }, { css: '.org', n: 2 }], 1, 'tiga', 'tiga pelanggan', { w2: 'kota,' });
    await papan(R, catatan(3)); await R.diam({ k: 2, w: 0.05, label: 'daftar alamat' }); await S(R, { css: '.cat' }, 2, 'sekaligus,', 'semua alamat', { w2: 'sekali.' });
    await papan(R, chat); await R.diam({ k: 3, w: 0.05, label: 'chat pelanggan' }); await S(R, { css: '.gl', n: 0 }, 3, 'alamatnya', 'alamat di chat');
    await papan(R, catatan(1)); await R.diam({ k: 3, w: 'misalnya', label: 'catatan HP' });
    await S(R, { css: '.a', n: 0 }, 4, 'nama,', 'nama, nomor HP, alamat');
    await papan(R, catatan(3)); await R.diam({ k: 5, w: 0.05, label: 'tiga alamat', tempat: true });
    await S(R, { css: '.k', n: 0 }, 5, 'satu#2', 'baris kosong');
    await papan(R, catatan(3, 'pilih')); await R.diam({ k: 6, w: 'rapi,', label: 'pilih semua', tempat: true });
    await K(R, { css: '#salin' }, 6, 'salin', 'Salin', { aksi: async () => {} });
  },
  l2: async (R) => {
    await keep(R); await R.segmen('02');
    await K(R, kotakCentang(GMS), 7, 'centang', GMS, { aksi: (h) => h.evaluate((e) => e.click()) });
    await G(R, kotakCentang(TNK), 7, 'buat', 350, 400); await K(R, kotakCentang(TNK), 7, 'tadi.', TNK, { aksi: (h) => h.evaluate((e) => e.click()) });
    await S(R, { css: 'main *', t: GMS, naik: 1 }, 8, 'dua', GMS); await S(R, { css: 'main *', t: TNK, naik: 1 }, 8, 'satu', TNK);
    await K(R, b(/^Buat Tagihan \+ Kirim Barang/), 9, 'Buat', 'Buat Tagihan + Kirim Barang', { muat: () => R.el(b(/^Lanjut/), 20000) });
    await S(R, [{ t: 'Qty tagihan & kirim', naik: 1 }, { t: /^Qty tagihan & kirim \(maks 2\)$/, naik: 1 }], 10, 'barang', 'barang yang belum ditagih');
    await K(R, b(/^Lanjut/), 10, 'Lanjut.', 'Lanjut');
    await keep(R); await centang(R, ZHR); await (await R.el(kotakCentang(ZHR))).evaluate((e) => e.scrollIntoView({ block: 'center' })); await R.diam({ k: 11, w: 0.05, label: 'barang lunas' });
    await S(R, b(/^Request Kirim/), 11, 'Request', 'Request Kirim');
  },
  l3: async (R) => {
    await keAlamat(R); await R.segmen('03');
    await K(R, b(/^Kurir toko/), 12, 'Kurir', 'Kurir toko'); await K(R, b(/^Alamat Baru/), 12, 'Alamat', 'Alamat Baru');
    await S(R, kolom, 13, 'kolomnya,', 'kolom alamat');
    await K(R, b('Tempel'), 13, 'Tempel.', 'Tempel', { aksi: async () => {}, muat: () => tempel(R) });
    await G(R, { t: '3 alamat, jadi 3 paket' }, 14, 0.05, 250); await S(R, { t: '3 alamat, jadi 3 paket' }, 14, 'tiga', '3 alamat, jadi 3 paket');
    await S(R, { t: /^1\. Bu Sinta/, naik: 'kartu' }, 15, 'Nama,', 'alamat Bu Sinta');
    await S(R, b('Ubah', 0), 16, 'Klik', 'Ubah');
    await S(R, { t: /^Kec\. \S+, Semarang, Jawa Tengah/ }, 17, 'kecamatannya', 'kecamatan');
    await G(R, kolom, 18, 0.05, 330); await S(R, kolom, 18, 'Tempel', 'kolom alamat');
  },
  l4: async (R) => {
    await keAlamat(R); await tempel(R); await (await R.el(CB)).evaluate((e) => scrollTo(0, scrollY + e.getBoundingClientRect().top - 330)); await R.segmen('04');
    await K(R, CB, 19, 'centang', 'Kirim sebagai dropship', { aksi: (h) => h.evaluate((e) => e.click()) });
    const fokus = async (h) => { await h.tap(); };
    await K(R, DS, 20, 'Isi', 'Nama pengirim', { aksi: fokus }); await R.ketik('Rani Hijab', { k: 20, w: 'nama', per: 0.06 });
    await K(R, DH, 20, 'dan', 'Nomor HP pengirim', { aksi: fokus }); await R.ketik('08990000122914', { k: 20, w: 'HP', per: 0.05 });
    await (await R.el(DH)).evaluate((e) => e.blur());
    await G(R, { t: /^Pengirim: Dewi Collection/, n: -1 }, 21, 0.05, 330); await S(R, { t: /^Pengirim: Dewi Collection/, n: -1 }, 21, 'Tulis', 'Pengirim');
    await G(R, b(/Ada juga paket yang sudah punya resi/), 22, 0.05, 450); await S(R, b(/Ada juga paket yang sudah punya resi/), 22, 'Ada#2', 'Ada juga paket yang sudah punya resi');
    await K(R, b(/^Lanjut/), 23, 'Lanjut.', 'Lanjut', { muat: () => R.el(b(/^Paket Berikutnya/), 20000) });
  },
  l5: async (R) => {
    await keIsi(R); await R.page.evaluate(() => scrollTo(0, 0)); await R.segmen('05');
    await S(R, { t: 'Bu Sinta', naik: 'kartu' }, 24, 'Paket', 'Bu Sinta');
    await K(R, tambah(GMS), 25, 'tambah', 'tanda tambah');
    await K(R, b(/^Paket Berikutnya/), 26, 'Paket', 'Paket Berikutnya'); await K(R, tambah(GMS), 26, 'isi', 'tanda tambah');
    await R.ketuk(b(/^Paket Berikutnya/)); await R.diam({ k: 26, w: 'Wati', label: 'paket 3', tempat: true }); await K(R, tambah(TNK), 26, 'Dewi.', 'tanda tambah');
    await S(R, { t: 'Semua barang sudah masuk' }, 27, 'Barang', 'semua barang sudah masuk');
    await K(R, b(/^Pilih Kurir/), 28, 'Pilih', 'Pilih Kurir', { muat: async () => { await R.el(TERMURAH, 25000); await R.page.evaluate(() => scrollTo(0, 0)); } });
  },
  l6: async (R) => {
    await keKurir(R); await R.segmen('06'); await R.foto('kurir'); await R.teks(500);
    await K(R, TERMURAH, 29, 'Termurah', 'Termurah tiap paket');
    await S(R, { t: 'Kurirnya bisa beda tiap alamat' }, 30, 'Kurirnya', 'Kurirnya bisa beda tiap alamat');
    await S(R, b(/^TIKI REG/), 31, 'langsung', 'TIKI REG');
    await G(R, { t: 'Rinciannya' }, 32, 0.05, 250); await S(R, { css: 'select', n: 1 }, 32, 'ganti', 'kurir paket 2');
    await K(R, b(/^Cek Paket/), 33, 'Cek', 'Cek Paket', { muat: async () => { await R.el({ t: 'Total semua tagihan' }, 20000); await R.page.evaluate(() => scrollTo(0, 0)); } });
  },
  l7: async (R) => {
    await keKurir(R); await R.ketuk(b(/^Cek Paket/)); await R.jeda(700); await R.page.evaluate(() => scrollTo(0, 0)); await R.segmen('07'); await R.teks(1500); await R.foto('cek');
    await S(R, { t: /^1\. Bu Sinta/ }, 34, 'alamat,', 'alamat paket 1');
    await S(R, { t: '3 paket, 3 tagihan', n: 0 }, 35, 'satu', '3 paket, 3 tagihan');
    await G(R, { t: 'Total semua tagihan' }, 36, 0.05, 450); await S(R, { t: 'Total semua tagihan', naik: 1 }, 36, 'Total', 'Total semua tagihan');
  },
  /** SEKALI SAJA: mengajukan 3 tagihan. */
  kirim: async (R) => { await R.segmen('07', true); await K(R, b(/^Buat Tagihan \+ Kirim/, -1), 37, 'Buat', 'Buat Tagihan + Kirim', { muat: () => R.el({ t: /^3 tagihan/ }, 40000) }); await R.teks(500); },
  /** Sesudah `kirim`: admin menyetujui di tab lain (sekali saja), lalu pembeli membuka Bayar Semua. */
  l8: async (R) => {
    await R.segmen('08'); await S(R, { t: /^Admin memeriksa/ }, 38, 'Admin', 'Admin memeriksa tagihannya dulu');
    const asli = R.page, adm = await asli.context().newPage(); await R.pindah(adm); await R.buka(`/admin/invoices/reseller/${process.env.ID}`); await R.ketuk(b(/^Perlu Tindakan/)); await R.ketuk(b(/^Setujui 3 tagihan sekaligus/)); await R.jeda(800); await R.ketuk(b('Setujui', -1)); await R.jeda(4000); await R.foto('adm');
    await R.pindah(asli); await adm.close(); await asli.bringToFront();
    await K(R, b(/^Buka menu Tagihan/), 39, 'menu', 'Buka menu Tagihan', { muat: () => R.el(b(/Bayar Semua/), 30000) });
    await K(R, b(/Bayar Semua/), 39, 'Bayar', 'Bayar Semua', { muat: () => R.jeda(3000) }); await R.teks(1100); await R.foto('bayar');
  },
  /** Dari halaman Pembayaran yang dibuka l8, sebelum admin mencatat lunas. Tidak ada yang dikirim. */
  l8b: async (R) => {
    await R.segmen('08', true); await R.page.evaluate(() => scrollTo(0, 0));
    await G(R, { t: 'Total 3 tagihan' }, 40, 0.05, 250); await S(R, { t: 'Total 3 tagihan', naik: 1 }, 40, 'nominal', 'Total 3 tagihan');
    await G(R, { t: 'Upload Bukti Transfer' }, 40, 'lalu', 350, 500); await S(R, { t: /^Pilih foto/, naik: 'tombol' }, 40, 'unggah', 'Upload Bukti Transfer');
  },
  /** Sesudah ketiga tagihan lunas (dicatat admin). Boleh diulang. */
  l8c: async (R) => {
    await R.segmen('08', true); R.potong(9);
    await R.buka('/orders?tab=pengiriman'); await R.diam({ k: 41, w: 0.05, label: 'Pengiriman' }); await R.teks(900); await R.foto('kirim');
    await S(R, { t: 'Siap dikirim', n: 0 }, 41, 'disiapkan', 'Siap dikirim');
    await S(R, [{ css: 'button, a', t: /^Lihat Detail/, n: 0, naik: 'kartu' }, { css: 'button, a', t: /^Lihat Detail/, n: 1, naik: 'kartu' }], 42, 'nomor', 'tiap paket');
    await keep(R); await R.ketuk({ css: 'label, button', t: 'Semua' }); await R.ketuk(b(/^Request Kirim/)); await R.jeda(900); await R.ketuk(b(/^Lanjut/)); await R.ketuk(b(/^Kurir toko/)); await R.jeda(300); await R.diam({ k: 43, w: 0.05, label: 'Kurir toko' });
    await S(R, b(/^Kurir toko/), 43, 'cara', 'Kurir toko');
    await R.ketuk(b(/^Alamat Baru/)); await R.jeda(300); await S(R, { t: /^Banyak alamat boleh sekaligus/ }, 44, 'dua', 'banyak alamat sekaligus');
    await R.buka('/orders?tab=pengiriman'); await R.diam({ k: 45, w: 0.05, label: 'Pengiriman' });
    await S(R, [{ css: 'button, a', t: /^Lihat Detail/, n: 0, naik: 'kartu' }, { css: 'button, a', t: /^Lihat Detail/, n: 1, naik: 'kartu' }], 45, 'tiga', 'paket sekali jalan');
  },
};
