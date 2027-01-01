/**
 * Layar kirim baru (alur 29 Des 2026) untuk ep3, ep7, dan A08; disambung ke rekaman lama oleh P2-sambung.py.
 * k = nomor kalimat di potongan pengganti (daftarnya di P2-sambung.py). ep3/ep7: sesi pembeli contoh "Rima"; a81/a82: admin. Boleh diulang: tidak ada yang dikirim.
 */
const b = (t, n = 0) => ({ css: 'button, a, [role=button]', t, n });
const S = (R, d, k, w, nama, o = {}) => R.sorot(d, { k, w, nama, ...o });
const K = (R, d, k, w, nama, o = {}) => R.klik(d, { k, w, nama, ...o });
const G = (R, d, k, w, y = 400, ms = 600) => R.gulir(d, y, { k, w, ms });
const LANJUT = b(/^Lanjut/), KURIR = b(/^Kurir toko/), RESI = b(/^Resi sendiri/), JNT = b(/^J&T · EZ/), TERSIMPAN = b(/^Alamat Tersimpan/), BARU = b(/^Alamat Baru/), GANTI = b(/^Ganti Alamat/);
const CB = { css: 'input[type=checkbox]', n: 0 }, DS = { css: '[aria-label="Nama pengirim dropship"]' }, DH = { css: '[aria-label="Nomor HP pengirim dropship"]' }, KOLOM = { css: '#kirim-alamat-tempel' };
const kartu = (t) => ({ t, naik: 'kartu' }), DROPSHIP = { t: 'Kirim sebagai dropship', naik: 'kartu' };
const UNGGAH = b(/^Unggah PDF resi/), CATATAN = { css: 'textarea', n: -1 };
const mode = async (R, ep) => { R.jawabDialog = true; await R.page.evaluate((e) => { localStorage.__p2 = e; Object.keys(sessionStorage).filter((k) => /cart-action-draft/.test(k)).forEach((k) => sessionStorage.removeItem(k)); }, ep); };
const keep = async (R, ep) => { R.jawabDialog = true; await R.buka('/orders'); await mode(R, ep); await R.buka('/orders'); await R.ketuk(b(/^Sudah Ready/)).catch(() => {}); await (await R.el({ css: 'input[aria-label="Tandai semua varian Tunik Alnaira"]' })).evaluate((e) => e.click()); await R.jeda(300); };
const keAtas = (R) => R.page.evaluate(() => scrollTo(0, 0));
const fokus = async (h) => { await h.tap(); };
const lepas = async (R, d) => (await R.el(d)).evaluate((e) => e.blur());
const DAFTAR = 'Lina Marlina\n08990000122999\nJl. Anggrek No. 5, Kec. Lowokwaru, Kota Malang';
const isiDropship = async (R, k, n, h, hp) => {
  await K(R, DS, k, 'Isi', 'Nama pengirim', { aksi: fokus }); await R.ketik('Rima Hijab Store', { k, w: n, per: 0.045 });
  await K(R, DH, k, 'dan', 'Nomor HP pengirim', { aksi: fokus }); await R.ketik(hp, { k, w: h, per: 0.05 }); await lepas(R, DH);
};

module.exports = {
  ep3: async (R) => {
    await keep(R, '3'); await R.ketuk(b(/^Buat Tagihan \+ Kirim Barang/)); await R.el(LANJUT, 20000); await R.jeda(900); await R.segmen('3');
    await K(R, LANJUT, 1, 'Lanjut.', 'Lanjut', { muat: async () => { await R.el(JNT, 25000); await keAtas(R); } });
    await S(R, kartu('Dikirim pakai apa?'), 2, 'pilih', 'Dikirim pakai apa?', { w2: 'kirimnya.' }); await S(R, KURIR, 2, 'Biarkan', 'Kurir toko');
    await S(R, kartu(/^Rumah — Rima/), 3, 'utamamu', 'Alamat utama');
    await K(R, GANTI, 4, 'Ganti', 'Ganti Alamat', { muat: () => R.jeda(700) });
    await S(R, kartu(/^Bu Sinta — /), 5, 'alamat', 'Alamat tersimpan');
    await K(R, kartu(/^Bu Sinta — /), 6, 'Bu', 'Bu Sinta', { muat: () => R.el(JNT, 25000) });
    await G(R, DROPSHIP, 7, 0.1, 400); await K(R, CB, 7, 'Centang', 'Kirim sebagai dropship', { aksi: (h) => h.evaluate((e) => e.click()) });
    await isiDropship(R, 8, 'nama', 'nomor', '08990000121800');
    await S(R, LANJUT, 9, 'Lanjut', 'Lanjut'); await S(R, { t: /^Pilih ekspedisi dulu/ }, 9, 'keterangan', 'keterangan di atas Lanjut');
    await G(R, b(/^AnterAja · Reguler/), 10, 0.15, 400); await S(R, [b(/^Tiki · Reguler/), b(/^AnterAja · Reguler/)], 10, 'Ongkir', 'Ongkir tiap kurir');
    await G(R, 0, 11, 0.1, 0, 700); await K(R, RESI, 11, 'Resi#2', 'Resi sendiri');
    await S(R, UNGGAH, 12, 'Unggah', 'Unggah PDF resi', { w2: 'resinya,' }); await S(R, { css: 'textarea', n: 0 }, 12, 'tempel', 'Tempel nomor resi', { w2: 'nomornya.' }); await S(R, { t: /^Alamat dan nama pengirim mengikuti/ }, 12, 'Alamatnya', 'alamat mengikuti resi');
    await S(R, RESI, 13, 'episode', 'Resi sendiri');
    await K(R, KURIR, 14, 'Kurir', 'Kurir toko', { muat: () => R.el(JNT, 25000) }); await G(R, JNT, 14, 'lalu', 420, 500); await K(R, JNT, 14, 'J&T', 'J&T EZ');
    await G(R, CATATAN, 15, 0.1, 480); await K(R, CATATAN, 15, 'catatan,', 'Catatan untuk admin', { aksi: fokus }); await R.ketik('Kirim hari ini ya', { k: 15, w: 'misalnya', per: 0.05 }); await lepas(R, CATATAN);
    await K(R, LANJUT, 16, 'Lanjut.', 'Lanjut', { aksi: async () => {} });
  },
  ep7: async (R) => {
    await keep(R, '7'); await R.segmen('7');
    await K(R, b(/^Request Kirim/), 1, 'Request', 'Request Kirim', { muat: () => R.el(LANJUT, 20000) });
    await K(R, LANJUT, 1, 'Lanjut.', 'Lanjut', { muat: async () => { await R.el(JNT, 25000); await keAtas(R); } });
    await S(R, KURIR, 2, 'Kurir', 'Kurir toko', { w2: 'toko.' }); await S(R, kartu(/^Rumah Baru — Rima/), 2, 'Alamat', 'Alamat utama terpilih');
    await K(R, GANTI, 3, 'Ganti', 'Ganti Alamat', { muat: () => R.jeda(700) });
    await K(R, kartu(/^Bu Sinta — /), 4, 'Bu', 'Bu Sinta', { muat: () => R.el(JNT, 25000) }); await S(R, kartu(/^Bu Sinta — /), 4, 'Nggak', 'Alamat Bu Sinta terpilih');
    await G(R, DROPSHIP, 5, 0.1, 400); await K(R, CB, 5, 'centang', 'Kirim sebagai dropship', { aksi: (h) => h.evaluate((e) => e.click()) });
    await isiDropship(R, 6, 'nama', 'nomor', '081234567890');
    await S(R, DS, 7, 'nama', 'Nama pengirim');
    await G(R, JNT, 8, 0.1, 420); await K(R, JNT, 8, 'kurirnya,', 'J&T EZ');
    await G(R, 0, 9, 0.1, 0, 700); await K(R, BARU, 9, 'Alamat', 'Alamat Baru');
    await K(R, b('Tempel'), 9, 'tempel', 'Tempel', { aksi: async () => {}, muat: async () => { await (await R.el(KOLOM)).fill(DAFTAR); await lepas(R, KOLOM); await R.el({ t: /^Kec\. \S+, Malang, Jawa Timur/ }, 20000); await R.el(JNT, 25000); } });
    await G(R, { t: /^Kec\. \S+, Malang, Jawa Timur/ }, 10, 0.05, 420, 400); await S(R, { t: /^Kec\. \S+, Malang, Jawa Timur/ }, 10, 'kecamatannya', 'kecamatan', { w2: 'terisi,' }); await S(R, { t: /otomatis tersimpan di Alamat Dropship/ }, 10, 'otomatis', 'otomatis tersimpan');
    await G(R, KOLOM, 11, 0.1, 380, 500); await S(R, { t: /^Banyak alamat boleh sekaligus/ }, 11, 'ditempel', 'banyak alamat sekaligus');
    await G(R, 0, 12, 0.1, 0, 500); await K(R, TERSIMPAN, 12, 'mau', 'Alamat Tersimpan', { muat: () => R.jeda(700) }); // langsung membuka Pilih Alamat
  },
  a81: async (R) => {
    R.jawabDialog = true; await R.buka(`/admin/orders/keranjang/${process.env.TIKA}`); await mode(R, '8'); await R.buka(`/admin/orders/keranjang/${process.env.TIKA}`); await R.ketuk({ t: 'Semua', css: 'label,button' }); await R.ketuk(b(/^Buat Tagihan \+ Kirim/)); await R.el(LANJUT, 20000); await R.jeda(900); await R.segmen('81');
    const berat = { css: 'input[inputmode=numeric], input[type=number]', n: 0 };
    await K(R, LANJUT, 1, 'Lanjut,', 'Lanjut', { muat: async () => { await R.el(JNT, 25000); const h = await R.el(berat); console.log('berat', await h.evaluate((e) => e.value)); await h.fill('1100'); await h.evaluate((e) => e.blur()); await R.jeda(2500); await R.el(JNT, 25000); await keAtas(R); } });
    await S(R, KURIR, 2, 'biarkan', 'Kurir toko');
    await S(R, TERSIMPAN, 3, 'Alamat', 'Alamat Tersimpan', { w2: 'Tersimpan,' }); await S(R, BARU, 3, 'Alamat#2', 'Alamat Baru');
    await S(R, { t: /^•+ Malang, Jawa Timur/ }, 4, 'kecamatannya,', 'kecamatan');
    await G(R, DROPSHIP, 5, 0.1, 400); await S(R, DROPSHIP, 5, 'Kirim', 'Kirim sebagai dropship');
    await G(R, JNT, 6, 0.05, 400, 500); await K(R, JNT, 6, 'ekspedisinya,', 'J&T EZ'); await S(R, JNT, 6, 'ongkirnya', 'ongkir J&T');
    await G(R, b(/^Ambil di Tempat/), 7, 0.1, 420); await S(R, b(/^Ambil di Tempat/), 7, 'Ambil', 'Ambil di Tempat');
    await G(R, 0, 8, 0.1, 0, 900); await K(R, RESI, 8, 'Resi#2', 'Resi sendiri'); await S(R, UNGGAH, 8, 'unggah', 'Unggah PDF resi');
    await K(R, KURIR, 8, 5.1, 'Kurir toko', { muat: async () => { await R.el(JNT, 25000); await keAtas(R); } }); await G(R, JNT, 8, 5.4, 400, 450); await K(R, JNT, 8, 5.95, 'J&T EZ');
    const KS = { t: 'Kirim sekarang, tanpa menunggu lunas', naik: 'kartu' };
    await G(R, KS, 9, 0.1, 480, 800); await S(R, KS, 9, 'Kirim', 'Kirim sekarang, tanpa menunggu lunas'); await S(R, KS, 10, 'Centang', 'Kirim sekarang, tanpa menunggu lunas');
    await K(R, LANJUT, 11, 'Lanjut,', 'Lanjut', { aksi: async () => {} });
  },
  a82: async (R) => {
    R.jawabDialog = true; await R.buka(`/admin/orders/keranjang/${process.env.NISA}`); await mode(R, '9'); await R.buka(`/admin/orders/keranjang/${process.env.NISA}`); await R.el({ t: 'Semua', css: 'label,button' }, 25000); await R.ketuk({ t: 'Semua', css: 'label,button' }); await R.ketuk(b(/^Request Kirim/)); await R.el(LANJUT, 20000); await R.jeda(900); await R.segmen('82');
    await K(R, LANJUT, 1, 'Lanjut,', 'Lanjut', { muat: async () => { await R.el(JNT, 25000); await keAtas(R); } });
    await S(R, kartu(/^Rumah Nisa — Nisa/), 1, 'alamat', 'alamat', { w2: 'alamat' });
    await G(R, JNT, 1, 'dan', 420, 450); await K(R, JNT, 1, 'kurirnya.', 'J&T EZ');
    await K(R, LANJUT, 2, 0.45, 'Lanjut', { aksi: async () => {} });
  },
};
