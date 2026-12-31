/**
 * Langkah rekam ep16 (simulasi dropship Shopee), dijalankan reel.cjs sebagai pembeli contoh "Rani" (Keep kosong). k = nomor kalimat, w = kata.
 * Bagian Shopee = papan tiruan bertuliskan "Tampilan contoh" (papan-hp.cjs), bukan akun seller sungguhan. Potongan bertanda SEKALI mengubah data toko contoh.
 * Env: SATU = isi resi (14-resi.cjs), PDF = PDF satu halaman dari resi itu, ID = id pelanggan Rani.
 */
const fs = require('fs'), path = require('path');
const { GAYA: GR, resi } = require('./14-resi.cjs'), { CSS, papan, kepala } = require('./papan-hp.cjs');
const b = (t, n = 0) => ({ css: 'button, a, [role=button]', t, n });
const S = (R, d, k, w, nama, o = {}) => R.sorot(d, { k, w, nama, ...o });
const K = (R, d, k, w, nama, o = {}) => R.klik(d, { k, w, nama, ...o });
const G = (R, d, k, w, y = 400, ms = 600) => R.gulir(d, y, { k, w, ms });
const mati = async () => {}, BR = '<style>.brs{background:#fff;border-radius:4px;box-shadow:4px 5px 0 rgba(39,34,143,.1);padding:18px;margin-bottom:14px;font-size:19px;font-weight:700}.brs small{display:block;font-weight:500;font-size:15px;margin-top:5px;color:#222126b0}.htg{display:flex;justify-content:space-between;align-items:center}.htg i{font-style:normal;font-size:21px}.untung{background:#27228F;color:#fff}.tmb{display:block;width:100%;border:0;border-radius:6px;background:#27228F;color:#fff;font:700 18px Inter,Roboto,sans-serif;padding:16px;margin-top:14px;text-align:center}.tabs{display:flex;gap:8px;margin-bottom:16px}.tabs u{text-decoration:none;flex:1;text-align:center;font-size:14.5px;font-weight:700;padding:12px 4px;background:#fff;border-radius:4px;white-space:nowrap}.tabs .on{background:#27228F;color:#fff}.krt{background:#fff;border-radius:4px;box-shadow:4px 5px 0 rgba(39,34,143,.1);padding:16px;margin-bottom:14px}.krt .psn{box-shadow:none;padding:0;margin:0 0 12px}.dt{display:flex;justify-content:space-between;font-size:16px;padding:9px 0;border-top:1px solid #2221261a}.dt b{font-size:16px}.blb{max-width:86%;padding:14px 16px;border-radius:10px;font-size:17px;line-height:1.45;margin-bottom:14px;background:#fff}.blb.aku{margin-left:auto;background:#DDEFE3}</style>';
const FOTO = `data:image/jpeg;base64,${fs.readFileSync(path.join(__dirname, 'aset/16/tunik.jpg')).toString('base64')}`, TNK = 'Tunik Alnaira';
const P = (R, j, s, isi) => papan(R, `${BR}${kepala(j, s)}<div class="isi">${isi}</div>`), SC = (R, isi, j = 'Seller Centre') => P(R, j, 'Tampilan contoh', isi);
const brs = (t, s = '') => `<div class="brs">${t}${s ? `<small>${s}</small>` : ''}</div>`, htg = (t, a, s = '', c = '') => `<div class="brs htg ${c}"><div>${t}${s ? `<small>${s}</small>` : ''}</div><i>${a}</i></div>`;
const psn = (a, s, i) => `<div class="psn"><img src="${FOTO}"><div><b>${a}</b><p>${s}</p>${i ? `<i>${i}</i>` : ''}</div></div>`, dt = (a, c) => `<div class="dt"><span>${a}</span><b>${c}</b></div>`;
const JUAL = htg('Harga di Shopee', 'Rp 91.000'), POT = htg('Potongan Shopee', '− Rp 13.000', 'contoh, cek punya tokomu'), MSK = htg('Masuk ke kamu', 'Rp 78.000'), TOKO = htg('Harga dari toko', '− Rp 65.000'), UNT = htg('Untungmu', 'Rp 13.000', '', 'untung');
const tabs = (on) => `<div class="tabs">${['Belum Bayar', 'Perlu Dikirim', 'Dikirim', 'Selesai'].map((t) => `<u class="${t === on ? 'on' : ''}">${t}</u>`).join('')}</div>`;
const order = (tmb = true) => `<div class="krt">${psn('Dina', 'Semarang')}${dt('Barang', `${TNK} × 1`)}${dt('Warna', 'Army')}${dt('Ukuran', 'XL')}${dt('Kirim sebelum', 'besok, 23.59')}${tmb ? '<div class="tmb">Atur Pengiriman</div>' : ''}</div>`;
const br = (n) => ({ css: '.brs', n }), berkas = (n, s) => `<div class="brk"><u>PDF</u><div><b>${n}</b><small>${s}</small></div></div>`;
const label = (R) => papan(R, `${kepala('resi-dina.pdf', '1 halaman')}<div class="isi"><div class="lembar">${resi(0)}</div></div>`);
const pemilih = (R) => R.page.evaluate(([c, h]) => { const d = document.createElement('div'); d.id = 'pilih'; d.innerHTML = `<style>#pilih{position:fixed;inset:0;z-index:2147483600;background:#ECEBEF;font-family:Inter,Roboto,sans-serif;color:#222126}${c.replace(/(^|\})\s*body\{[^}]*\}/, '$1').replace(/\*\{box-sizing:border-box\}/, '')}#pilih *{box-sizing:border-box}</style>${h}`; document.body.appendChild(d); }, [CSS.replace(GR, ''), `${kepala('Pilih file', 'Unduhan')}<div class="isi">${berkas('resi-dina.pdf', '1 halaman, hari ini')}</div>`]);
const unggah = async (R) => { await R.page.locator('input[type=file]').first().setInputFiles(process.env.PDF); await R.el({ t: '1 resi' }, 20000); await R.jeda(600); };
const HRG = { css: 'main *', t: 'Rp 65.000', n: 1 }, PROD = '/product/tunik-alnaira-2', ISI = 'input[placeholder^="Cari produk"]', KRJ = b(/^Tambah ke Keranjang/);
const keep = async (R) => { R.jawabDialog = true; await R.buka('/orders'); await R.page.evaluate(() => Object.keys(sessionStorage).filter((k) => k.startsWith('mitrahub:cart-action-draft')).forEach((k) => sessionStorage.removeItem(k))); await R.jeda(1200); };
const keY = async (R, d, y) => { await (await R.el(d)).evaluate((e, y) => { const b = e.getBoundingClientRect(); scrollTo(0, scrollY + b.top + b.height / 2 - y); }, y); await R.jeda(300); };

module.exports = {
  l1: async (R) => {
    await SC(R, psn('Dina', `${TNK} × 1 · Semarang`, 'Pesanan baru')); await R.segmen('01'); await S(R, { css: '.psn' }, 1, 'dropship', 'pesanan Shopee', { w2: 'Shopee' });
    await P(R, 'Yang kita ikuti', 'Satu pesanan sampai untung', brs('1. Pesanan masuk') + brs('2. Order ke toko') + brs('3. Kirim resinya') + brs('4. Hitung untungnya'));
    await R.diam({ k: 2, w: 0.05, label: 'jalannya satu pesanan' }); await S(R, br(0), 2, 'pesanan', 'Pesanan masuk'); await S(R, br(3), 2, 'untungnya.', 'Hitung untungnya');
    await SC(R, psn(TNK, 'Rp 91.000', 'Dijual'), 'Produk Saya'); await R.diam({ k: 3, w: 0.05, label: 'produk di Shopee' }); await S(R, { css: '.psn' }, 3, 'Tunik', TNK, { w2: 'Alnaira' });
    await R.buka(PROD); await R.el(KRJ, 25000); await R.jeda(1500); await R.diam({ k: 4, w: 0.05, label: 'website toko supplier' }); await G(R, { t: /^Stok tersedia/ }, 4, 'rumah.', 430, 700); await S(R, { t: /^Stok tersedia/ }, 4, 'ada', 'stok di toko');
    await P(R, 'Tonton dulu', 'Tutorial belanja', brs('Episode 11', 'Jual di Shopee dan TikTok Shop')); await R.diam({ k: 5, w: 0.05, label: 'Episode 11' }); await S(R, br(0), 5, 'episode', 'Episode 11', { w2: 'sebelas,' });
  },
  l2: async (R) => {
    await R.buka(PROD); await R.el(KRJ, 25000); await R.jeda(1500); await keY(R, HRG, 420); await R.segmen('02'); await S(R, HRG, 6, 'Harga', 'harga dari toko');
    const H = (x) => P(R, 'Hitung untung', `1 ${TNK}`, x);
    await H(JUAL); await R.diam({ k: 6, w: 'Di', label: 'harga jual' }); await S(R, br(0), 6, 'jual', 'harga di Shopee');
    await H(JUAL + POT); await R.diam({ k: 7, w: 0.05, label: 'potongan' }); await S(R, br(1), 7, 'potongan', 'Potongan Shopee');
    await H(JUAL + POT + MSK); await R.diam({ k: 7, w: 'yang', label: 'masuk', tempat: true }); await S(R, br(2), 7, 'masuk', 'Masuk ke kamu');
    await H(JUAL + POT + MSK + TOKO); await R.diam({ k: 8, w: 0.05, label: 'harga toko' }); await S(R, br(3), 8, 'harga', 'Harga dari toko');
    await H(JUAL + POT + MSK + TOKO + UNT); await R.diam({ k: 8, w: 'untungmu', label: 'untung', tempat: true }); await S(R, br(4), 8, 'untungmu', 'Untungmu');
    await S(R, br(1), 9, 'Potongan', 'Potongan Shopee', { w2: 'beda-beda,' });
  },
  l3: async (R) => {
    await SC(R, psn('Dina', 'Semarang', 'Pesanan baru') + brs('Pesanan Saya', '1 perlu dikirim')); await R.segmen('03'); await S(R, { css: '.psn' }, 10, 'Dina', 'pesanan Dina', { w2: 'Semarang' });
    await K(R, br(0), 11, 'Pesanan', 'Pesanan Saya', { aksi: mati, muat: () => SC(R, tabs('Belum Bayar') + brs('Belum ada pesanan'), 'Pesanan Saya') });
    await K(R, { css: '.tabs u', n: 1 }, 11, 'Perlu', 'Perlu Dikirim', { aksi: mati, muat: () => SC(R, tabs('Perlu Dikirim') + order(), 'Pesanan Saya') });
    await S(R, { css: '.dt', n: 1 }, 12, 'warna,', 'Warna'); await S(R, { css: '.dt', n: 2 }, 12, 'ukuran,', 'Ukuran'); await S(R, { css: '.dt', n: 3 }, 12, 'batas', 'batas kirim');
    await S(R, { css: '.tmb' }, 13, 'Jangan', 'jangan diatur dulu', { w2: 'dulu.' }); await R.buka('/'); await R.el({ css: ISI }, 25000); await R.jeda(2000); await R.diam({ k: 13, w: 'Kita', label: 'website toko' });
  },
  l4: async (R) => {
    await R.buka('/'); await R.el({ css: ISI }, 25000); await R.jeda(2500); await R.segmen('04');
    await R.klik({ css: ISI }, { k: 14, w: 'lalu', nama: 'Cari produk' }); await R.ketik('Alnaira', { k: 14, w: 'cari', per: 0.06, tunggu: true }); await R.page.keyboard.press('Enter'); await R.el({ t: /^Hasil untuk/ }, 20000); await R.jeda(1500);
    await K(R, { css: `a[data-product-id], main a`, t: /Tunik Alnaira/ }, 14, 'Alnaira.', TNK, { muat: async () => { await R.el(KRJ, 25000); await R.jeda(1500); await keY(R, b('Army'), 380); } });
    await K(R, b('Army'), 15, 'warna', 'Army', { muat: () => R.jeda(500) }); await K(R, b('XL'), 15, 'ukuran', 'XL', { muat: () => R.jeda(500) });
    await K(R, KRJ, 16, 'Tambah', 'Tambah ke Keranjang', { muat: () => R.jeda(1500) }); await G(R, b(/^Keep Produk/, -1), 16, 'Keranjang,', 460, 700);
  },
  /** Potret hasil pencarian saja (disisipkan lewat "tambah" di 16-geser.json). */
  l4d: async (R) => {
    await R.buka('/'); await R.el({ css: ISI }, 25000); await R.jeda(2500); await R.segmen('04d'); await R.klik({ css: ISI }, { k: 14, w: 'lalu', nama: 'Cari produk' }); await R.ketik('Alnaira', { k: 14, w: 'cari', per: 0.06, tunggu: true });
    await R.page.keyboard.press('Enter'); await R.el({ t: /^Hasil untuk/ }, 20000); await R.jeda(2500); await R.diam({ k: 14, w: 'Tunik', label: 'hasil pencarian' });
  },
  /** SEKALI: Keep satu tunik. Lanjut dari l4 tanpa memuat ulang. */
  l4b: async (R) => {
    await R.segmen('04', true); await K(R, b(/^Keep Produk/, -1), 16, 'Keep', 'Keep Produk', { muat: () => R.jeda(4000) }); await R.foto('keep'); await R.teks(900);
  },
  l4c: async (R) => {
    await keep(R); await R.segmen('04', true); R.potong(9); await R.diam({ k: 17, w: 0.05, label: 'Keep Saya' }); await S(R, { css: 'main *', t: TNK, naik: 1 }, 17, 'disimpan', 'tunik di Keep');
  },
  l5: async (R) => {
    await SC(R, tabs('Perlu Dikirim') + order(), 'Pesanan Saya'); await R.segmen('05');
    const AT = brs('Dijemput kurir', 'Pickup di alamat yang kamu isi') + brs('Diantar ke counter', 'Paket diantar ke counter kurir');
    await S(R, { css: '.psn' }, 18, 'pesanan', 'pesanan Dina'); await K(R, { css: '.tmb' }, 18, 'Atur', 'Atur Pengiriman', { aksi: mati, muat: () => SC(R, AT, 'Atur Pengiriman') });
    await S(R, br(0), 19, 'dijemput', 'dijemput kurir', { w2: 'kurir' }); await S(R, br(1), 19, 'diantar', 'diantar ke counter', { w2: 'counter?' });
    await SC(R, `<div class="f"><label>Alamat pickup</label><div>Toko Contoh</div><label>Alamat lengkap</label><div>Jl. ••••••••, Jakarta</div></div>`, 'Atur Pengiriman'); await R.diam({ k: 20, w: 0.05, label: 'alamat pickup' }); await S(R, { css: '.f' }, 20, 'alamat', 'alamat toko', { w2: 'toko,' });
    await label(R); await R.diam({ k: 21, w: 0.05, label: 'resi Dina' }); await S(R, { css: '.lembar' }, 21, 'cetak', 'label resi');
    await papan(R, `${kepala('Unduhan', 'File di HP kamu')}<div class="isi">${berkas('resi-dina.pdf', '1 halaman, hari ini')}</div>`); await R.diam({ k: 21, w: 'lalu', label: 'tersimpan' }); await S(R, { css: '.brk' }, 21, 'PDF.', 'resi-dina.pdf');
  },
  l6: async (R) => {
    await keep(R); await R.segmen('06');
    await K(R, { css: 'label, button', t: 'Semua' }, 22, 'centang', 'centang tuniknya'); await K(R, b(/^Buat Tagihan \+ Kirim Barang/), 22, 'Buat', 'Buat Tagihan + Kirim Barang', { muat: async () => { await R.el(b(/^Lanjut/), 20000); await R.jeda(900); } });
    await R.foto('lj'); await R.teks(700); await S(R, { t: /^Qty tagihan & kirim/, naik: 1 }, 23, 'jumlahnya,', 'jumlah'); await K(R, b(/^Lanjut/), 23, 'Lanjut,', 'Lanjut', { muat: () => R.el(b(/^Resi sendiri/), 20000) }); await K(R, b(/^Resi sendiri/), 23, 'Resi', 'Resi sendiri');
    await K(R, { css: 'label, button', t: /Unggah PDF resi/ }, 24, 'Unggah', 'Unggah PDF resi', { aksi: mati, muat: () => pemilih(R) });
    await K(R, { css: '#pilih .brk' }, 24, 'pilih', 'resi-dina.pdf', { aksi: mati, muat: async () => { await unggah(R); await R.page.evaluate(() => document.getElementById('pilih')?.remove()); } });
    await R.foto('up'); await S(R, { t: /^Alamat dan nama pengirim mengikuti resi/ }, 25, 'sudah', 'alamat mengikuti resi');
    await G(R, { t: 'Ongkir resinya' }, 26, 0.05, 330); await K(R, b(/^Sudah dibayar/), 26, 'Sudah', 'Sudah dibayar');
    await K(R, b(/^Lanjut/), 27, 'Lanjut,', 'Lanjut', { muat: () => R.jeda(2000) }); await R.foto('konf'); await R.teks(1500);
  },
  /** SEKALI: mengajukan tagihannya, lanjut dari l6. */
  l6b: async (R) => {
    await R.segmen('06', true); await S(R, { t: 'Perkiraan total', naik: 1 }, 27, 'cek', 'total'); await K(R, b(/^Buat Tagihan \+ Kirim/, -1), 27, 'Buat', 'Buat Tagihan + Kirim', { muat: () => R.el({ t: /^Tagihan diperiksa admin/ }, 40000) });
  },
  l7: async (R) => {
    await R.page.evaluate(() => scrollTo(0, 0)); await R.jeda(300); await R.segmen('07'); await S(R, { t: /^Tagihan diperiksa admin/ }, 28, 'Admin', 'tagihan diperiksa admin');
  },
  /** SEKALI: admin menyetujui di luar kamera. */
  adm: async (R) => { await R.buka(`/admin/invoices/reseller/${process.env.ID}`); await R.ketuk(b(/^Perlu Tindakan/)); await R.jeda(1200); await R.foto('adm'); await R.teks(1500, 'main'); },
  /** SEKALI: ACC tagihannya di luar kamera, lalu lihat dari akun pembeli. */
  acc: async (R) => { await R.page.getByText('Lihat detail & aksi').first().click(); await R.el(b(/^ACC — Terbitkan/), 30000); await R.jeda(1000); await R.ketuk(b(/^ACC — Terbitkan/)); await R.jeda(4500); await R.foto('acc'); await R.teks(500, 'main'); },
  l7b: async (R) => {
    await R.segmen('07', true); R.potong(3); await R.buka('/tagihan'); await R.el(b(/^Bayar Semua/), 25000); await R.jeda(1500); await R.diam({ k: 28, w: 'Setelah', label: 'menu Tagihan', tempat: true }); await S(R, b(/^Bayar Semua/), 28, 'bayar', 'Bayar Semua', { w2: 'Rp65.000' });
    const ur = (a) => ['1. Bayar ke toko', '2. Toko kirim barangnya', '3. Pesanan selesai', '4. Uang Shopee cair'].map((x) => brs(x)).join('') + a;
    await P(R, 'Kapan uangnya masuk?', 'Urutannya', ur('')); await R.diam({ k: 29, w: 0.05, label: 'urutan uang' }); await S(R, br(0), 29, 'bayar', 'Bayar ke toko', { w2: 'duluan?' }); await S(R, [br(2), br(3)], 29, 'cair', 'uang cair sesudah selesai');
    await P(R, 'Siapkan modal', 'Contoh untuk 3 pesanan', htg('Pesanan 1', 'Rp 65.000') + htg('Pesanan 2', 'Rp 65.000') + htg('Pesanan 3', 'Rp 65.000') + htg('Modal', 'Rp 195.000', '', 'untung')); await R.diam({ k: 30, w: 0.05, label: 'modal' }); await S(R, br(3), 30, 'modal', 'Modal');
  },
  /** Sesudah tagihannya lunas (dicatat admin di luar kamera). */
  l8: async (R) => {
    const kirim = '/orders?tab=pengiriman'; await R.buka(kirim); await R.jeda(2500); await R.ketuk(b(/^Lihat Detail/)); await R.el({ t: 'LUNAS' }, 25000); await R.jeda(1500); await R.segmen('08'); await S(R, { t: 'LUNAS' }, 31, 'lunas?', 'LUNAS', { tepi: 6 });
    await G(R, b(/^Buka PDF Resi/), 31, 'Toko', 430, 700); await S(R, b(/^Buka PDF Resi/), 31, 'resimu,', 'PDF resi kamu');
    await label(R); await R.diam({ k: 32, w: 0.05, label: 'resi Dina' }); await S(R, { css: '.tuju' }, 32, 'Dina', 'Dina', { w2: 'paket' }); await S(R, { css: '.kirim' }, 32, 'nama', 'nama toko kamu', { w2: 'tokomu,' });
    await R.buka(kirim); await R.jeda(2500); await R.diam({ k: 33, w: 0.05, label: 'Keep' }); await S(R, b(/^Pengiriman/), 33, 'Pengiriman.', 'Pengiriman', { w2: 0.4 });
    await SC(R, tabs('Selesai') + `<div class="krt">${psn('Dina', `${TNK} × 1`, 'Selesai')}${dt('Masuk ke saldo', 'Rp 78.000')}</div>`, 'Pesanan Saya'); await R.diam({ k: 34, w: 0.05, label: 'pesanan selesai' }); await S(R, { css: '.psn' }, 34, 'selesai?', 'Selesai'); await S(R, { css: '.dt' }, 34, 'masuk', 'saldo Shopee');
    const H = (x) => P(R, 'Hitung untung', `1 ${TNK}`, x);
    await H(MSK + TOKO); await R.diam({ k: 35, w: 0.05, label: 'masuk dan bayar' }); await S(R, br(0), 35, 'Masuk', 'Masuk ke kamu'); await S(R, br(1), 35, 'tadi', 'Harga dari toko');
    await H(MSK + TOKO + UNT); await R.diam({ k: 35, w: 'Untungmu', label: 'untung', tempat: true }); await S(R, br(2), 35, 'Untungmu', 'Untungmu');
  },
  l9: async (R) => {
    await P(R, 'Admin toko', 'Chat', '<div class="blb aku">Kak, pesanan Dina batal. Paketnya jangan dikirim dulu ya.</div><div class="blb">Siap Kak, kami tahan paketnya.</div>'); await R.segmen('09'); await S(R, { css: '.blb', n: 0 }, 36, 'kabari', 'kabari admin', { w2: 'admin' });
    await P(R, 'Dina', 'Chat pembeli', '<div class="blb aku">Kak Dina, warna Army lagi habis. Mau ganti warna lain, atau pesanannya dibatalkan?</div>'); await R.diam({ k: 37, w: 0.05, label: 'chat Dina' }); await S(R, { css: '.blb', n: 0 }, 37, 'Hubungi', 'hubungi Dina dulu', { w2: 'dulu,' });
    await SC(R, `<div class="krt">${psn(TNK, 'Rp 91.000')}${dt('Army, L', 'stok 4')}${dt('Army, XL', 'stok 0')}${dt('Coksu, L', 'stok 6')}</div>`, 'Produk Saya'); await R.diam({ k: 38, w: 0.05, label: 'stok Shopee' }); await S(R, { css: '.dt', n: 1 }, 38, 'perbarui', 'perbarui stok', { w2: 'stok' });
    await papan(R, `${kepala('Unduhan', 'File di HP kamu')}<div class="isi">${berkas('resi-shopee.pdf', '3 halaman, 3 pesanan')}</div>`); await R.diam({ k: 39, w: 0.05, label: 'banyak resi' }); await S(R, { css: '.brk' }, 39, 'satu', 'satu PDF', { w2: 'PDF.' });
    await P(R, 'Rangkuman', 'Dropship Shopee', brs('Pesanan masuk? Keep di website toko') + brs('Kirim PDF resi Shopee ke toko') + brs('Bayar, lalu toko yang kirim')); await R.diam({ k: 40, w: 0.05, label: 'rangkuman' }); await S(R, [br(0), br(2)], 40, 'satu', 'coba satu pesanan');
  },
};
