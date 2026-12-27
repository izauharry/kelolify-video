/**
 * Langkah rekam A20 baru (Pesanan Marketplace untuk admin harian), dijalankan reel.cjs dengan kode A20h. `sNN` = langkah NN; k = nomor
 * kalimat, w = kata pemicu. Semua data dari A20h-tiruan.cjs (tidak ada tulisan ke toko contoh); samaran di A20h-samarkan.js.
 */
const fs = require('fs'), path = require('path');
const T = require('./A20h-tiruan.cjs');
const O = '/admin/marketplace/shopee', M = `${O}/massal`, REKAP = '/admin/marketplace/rekap-produk', RETUR = '/admin/marketplace/retur';
const tb = (t, n = 0) => ({ t, naik: 'tombol', n }), bt = (t, n = 0) => ({ css: 'button,a', t, n }), dl = (t, n = -1) => ({ css: '[role=dialog] button', t, n });
const so = (R, d, k, w, nama, tepi = 4, w2) => R.sorot(d, { k, w, nama, tepi, ...(w2 === undefined ? {} : { w2 }) });
const kl = (R, d, k, w, nama, muat, o = {}) => R.klik(d, { k, w, nama, ...(muat ? { muat } : {}), ...o });
const gu = (R, d, y, k, w = 0, ms = 600) => R.gulir(d, y, { k, w, ms });
const di = (R, k, w, label, tempat) => R.diam({ k, w, label, ...(tempat ? { tempat: true } : {}) });
const keY = async (R, d, y) => { await (await R.el(d)).evaluate((e, y) => { const b = e.getBoundingClientRect(); scrollTo(0, scrollY + b.top + b.height / 2 - y); }, y); await R.jeda(300); };
const tengah = async (R, d) => { await (await R.el(d)).evaluate((e) => e.scrollIntoView({ block: 'center' })); await R.jeda(300); };
const lepas = (R) => R.page.evaluate(() => document.activeElement?.blur());
/** Pilihan tab, toko, bunyi, dan dokumen yang diingat peramban dibuang, lalu halamannya dibuka dengan dunia tiruan `o`. */
const siap = async (R, url, o = {}, ms = 900) => {
  await R.page.evaluate(() => { for (const s of [localStorage, sessionStorage]) for (const k of Object.keys(s)) if (/mp[:_-]|kelolify:m|pick|scan|pack/i.test(k)) s.removeItem(k); }).catch(() => {});
  await R.page.context().unrouteAll({ behavior: 'ignoreErrors' }).catch(() => {});
  const D = await T(R.page, o); await R.buka(typeof url === 'function' ? url(D) : url); await R.jeda(ms); return D;
};
const krt = (nama) => ({ css: 'main li', t: new RegExp(`^${nama}`) }), dlm = (nama, t, x = {}) => ({ t, ...x, dalam: krt(nama) });
const NAMA = { rina: 'rina.kurnia', wati: 'wati.hijab', sari: 'sari.olshop', dewi: 'dewi_ayu88', lina: 'lina.marlina', maya: 'maya.putri' };
const tab = (t) => ({ css: 'nav[aria-label] button', t: new RegExp(`^${t}`) }), tabMp = (t) => ({ css: 'main a', t: new RegExp(`^${t}`) });
const BATAS = (n) => ({ css: 'main li p', t: /^Mohon kirim|^Lewat|^Terlambat|batas kirim/i, n });
const OVER = { css: 'main button', t: /overselling$/ }, PERLU = { css: 'main button', t: /perlu perhatian$/ }, URUT = { css: 'main select[aria-label="Urutkan"], main select', n: -1 };

/** Daftar `<select>` digambar oleh HP-nya dan tidak ikut terpotret: tiruan dengan isi yang sama (dari A34). */
const gambarPilihan = (s) => {
  document.getElementById('pilihan')?.remove(); const e = document.createElement('div'); e.id = 'pilihan'; window.__sel = s;
  e.innerHTML = `<style>#pilihan{position:fixed;inset:0;z-index:2147483647;background:rgba(0,0,0,.52);display:flex;align-items:center;justify-content:center;font-family:Inter,Roboto,sans-serif}#pilihan ul{list-style:none;margin:0;padding:10px 0;width:330px;background:#fff;border-radius:20px;color:#222126}
    #pilihan li{display:flex;align-items:center;gap:12px;padding:13px 20px;font-size:15px;line-height:1.35}#pilihan li i{flex:none;width:18px;height:18px;border-radius:50%;border:2px solid #777}#pilihan li.ya i{border:6px solid #2F5BB7}</style><ul></ul>`;
  for (const o of s.options) { const li = document.createElement('li'); li.className = o.selected ? 'ya' : ''; li.dataset.v = o.value; li.innerHTML = '<i></i><span></span>'; li.querySelector('span').textContent = o.textContent.trim(); e.querySelector('ul').appendChild(li); }
  document.body.appendChild(e);
};
const opsi = (t) => ({ css: '#pilihan li', t: new RegExp(`^${t}`) });
const bukaPilihan = (R, d, k, w, nama) => R.klik(d, { k, w, nama, muat: { css: '#pilihan li' }, aksi: (h) => h.evaluate(new Function('s', `(${gambarPilihan})(s)`)) });
const pilih = (R, t, k, w, nama = t) => R.klik(opsi(t), { k, w, nama, gerak: 'lebur', aksi: async (h) => { await h.evaluate((li) => { const s = window.__sel, v = li.dataset.v; document.getElementById('pilihan').remove(); Object.getOwnPropertyDescriptor(HTMLSelectElement.prototype, 'value').set.call(s, v); s.dispatchEvent(new Event('change', { bubbles: true })); }); await R.jeda(700); } });
/** Klik yang tidak menggulung halaman (Playwright tap menggulung elemen yang tertutup bilah bawah). */
const barisKlik = { aksi: (h) => h.evaluate((e) => { const y = scrollY; e.querySelector('button').click(); scrollTo(0, y); }) };
const diTempat = { aksi: (h) => h.evaluate((e) => { const y = scrollY; e.click(); scrollTo(0, y); }) };

// Panel kemas
const ISIAN = { css: 'input[placeholder^="Scan" i]', n: -1 }, terkirim = (R) => R.page.waitForFunction(() => !/menunggu terkirim|mengirim…/.test(document.body.innerText), null, { timeout: 12000 }).catch(() => console.log('  (belum terkirim)'));
const scanDiam = async (R, kode) => { await (await R.el(ISIAN)).evaluate((e) => e.focus({ preventScroll: true })); await R.page.keyboard.type(kode); await R.page.keyboard.press('Enter'); await R.jeda(700); await terkirim(R); };
/** Alat scan mengetik kodenya sekejap lalu Enter: `a` = kata saat kodenya masuk, `b` = kata saat hasilnya tampil. */
const scan = async (R, kode, k, a, b, label) => {
  await (await R.el(ISIAN)).evaluate((e) => e.focus({ preventScroll: true }));
  await R.ketik(kode, { k, w: a, per: 0.02 }); await R.page.keyboard.press('Enter'); await R.jeda(700); await terkirim(R);
  await R.diam({ ...(typeof b === 'object' ? b : { k, w: b }), label, tempat: true });
};
const ISI = { css: 'section', t: /^Isi pesanan/ }, FOTO = { css: '[data-testid="shopee-pack-photo-section"] > *', n: 0 };
const panel = (nm) => (D) => `${O}?buka=${D.oleh[nm].id}`;
const DAFTAR = [{ css: 'section[aria-label="Gamis Aruna"]' }, { css: 'section[aria-label="Khimar Naura"]' }];
const empatDok = async (R) => { for (const n of ['WT40', 'SR20', 'DW30', 'LN50']) await R.ketuk({ css: 'input[type=checkbox]', dalam: krt(`261227${n}`) }); await R.ketuk(bt(/^Buat Dokumen \(4\)$/, -1)); await R.jeda(500); };

const pil = (t) => ({ css: '[role=dialog] label', t: new RegExp(`^${t}`) }), SEL = (label) => ({ css: 'main select', dalam: { css: 'main div.min-w-0, main label', t: new RegExp(`^${label}`) } });
const baris = (nm) => ({ css: 'main section[aria-label] > ul > li', t: new RegExp(`^${nm}`) }), rinci = (nm) => ({ css: `main button[aria-label^="Rincian"][aria-label*="${nm}"]` }), tabR = (t) => ({ css: 'main button', t: new RegExp(`^${t}( \\(|$)`) });
const MAJU = { css: 'section[aria-label] p', t: /pcs sudah diambil$/ }, UMPAN = { css: 'main div, [role=dialog] div, div', t: /^(Bukan isi|Jumlahnya|Semua barang lengkap|Gamis Aruna · |Selesai dikemas|\d+ pesanan menunggu)/, n: -1 };
/** Label contoh bikinan sendiri (alamat, HP, resi disamarkan), pengganti berkas PDF dari Shopee. */
const gambarLabel = () => { const e = document.createElement('div'); e.id = 'label'; const bar = (n, h) => `<svg width="${n * 3}" height="${h}" style="display:block;margin:0 auto">${[...Array(n)].map((_, i) => ((i * 7919) % 5 < 3 ? `<rect x="${i * 3}" width="${1 + ((i * 31) % 3) * .8}" height="${h}"/>` : '')).join('')}</svg>`;
  e.innerHTML = `<style>#label{position:fixed;inset:0;z-index:2147483647;background:#525659;display:flex;flex-direction:column;align-items:center;font-family:Inter,Roboto,sans-serif;color:#111}#label header{width:100%;height:60px;background:#323639;color:#fff;display:flex;align-items:center;padding:0 18px;font-size:15px}#label section{width:318px;height:452px;background:#fff;margin-top:70px;padding:14px;box-sizing:border-box;border:1.5px solid #111;font-size:12px;line-height:1.45}#label h4{margin:0;display:flex;justify-content:space-between;font-size:15px;padding-bottom:9px;border-bottom:1.5px solid #111}#label p{margin:9px 0 0}#label b{font-size:13px}#label hr{border:0;border-top:1.5px dashed #111;margin:11px 0}</style>
  <header>label-pengiriman.pdf</header><section><h4><span>Label Pengiriman</span><span>SPX Standard</span></h4><p style="text-align:center">${bar(84, 52)}Resi SPXID••••••••</p><hr><p><b>Penerima: Sari</b><br>HP 08••••••••••<br>Jl. ••••••, Surabaya</p><p><b>Pengirim: Toko Contoh Utama</b><br>Jl. ••••••, Bandung</p><hr><p>No. Pesanan <b>261227SR20CD32</b></p><p style="text-align:center">${bar(70, 34)}</p><p>Gamis Aruna, Black, M · ARN-BLACK-M · 2 pcs</p></section>`; document.body.appendChild(e); };

const s = {
  s01: async (R) => {
    await siap(R, O); await R.segmen('01');
    await gu(R, dlm(NAMA.rina, 'Dibayar Pembeli'), 330, 1, 'tapi', 1300); await gu(R, dlm(NAMA.wati, 'Khimar Naura'), 330, 2, 'paket', 1200); await gu(R, 0, 0, 3, 'rapikan', 900);
    await so(R, tab('Perlu Dikirim'), 4, 'tujuh', 'Perlu Dikirim', 2); await so(R, [OVER, PERLU], 5, 'cek', 'peringatan', 3);
    await gu(R, dlm(NAMA.rina, 'Atur Pengiriman'), 480, 6, 0, 500); await so(R, dlm(NAMA.rina, 'Atur Pengiriman', { naik: 'tombol' }), 6, 'atur', 'Atur Pengiriman', 3, 'pengirimannya');
    await siap(R, `${M}?mode=dokumen`, { tahap: 2, belumCetak: true }); if (!(await R.page.$('text=Status Cetak'))) await R.ketuk(tb(/^Buat Dokumen \(/)); await empatDok(R);
    await di(R, 6, 'Ketiga', 'Buat Dokumen'); await so(R, { css: '[role=dialog] label', t: /^Label Pengiriman/ }, 6, 'cetak', 'Label Pengiriman', 3);
    await siap(R, REKAP, { tahap: 2 }); await di(R, 7, 'Keempat', 'Rekap Produk'); await so(R, DAFTAR, 7, 'barangnya', 'daftar barang', 2);
    await siap(R, panel('rina'), { tahap: 2 }); await scanDiam(R, 'ARN-BLACK-M'); await di(R, 8, 'Kelima', 'Scan Kemas'); await so(R, ISI, 8, 'isi', 'isi pesanan', 3);
    await siap(R, panel('rina'), { tahap: 3 }); await tengah(R, FOTO); await di(R, 9, 'Keenam', 'Foto Paket'); await so(R, FOTO, 9, 'foto', 'Foto Paket', 3);
    await siap(R, RETUR, { tahap: 3 }); await di(R, 10, 'Terakhir', 'Retur'); await so(R, tb(/^Menunggu barang/), 10, 'terima', 'Menunggu barang', 2);
    await siap(R, O); await di(R, 11, 'Kita', 'Pesanan Marketplace');
  },
  s02: async (R) => {
    await R.buka('/admin/preorder'); await R.jeda(900); await R.segmen('02');
    const menu = { css: 'main a', t: /^Pesanan Marketplace/ };
    await siap(R, '/admin/preorder'); await kl(R, R.nav('Akun'), 12, 'Akun', 'Akun', async () => { await R.el(menu, 20000); await R.jeda(900); });
    await gu(R, menu, 470, 12, 'cari', 900); await so(R, { css: 'main h2, main h3, main p', t: /^Penjualan & Pembelian$/i }, 12, 'Penjualan', 'Penjualan & Pembelian', 5);
    await kl(R, menu, 13, 'Marketplace', 'Pesanan Marketplace', async () => { await R.el(krt('rina'), 20000); await R.jeda(900); });
    await so(R, tabMp('Pesanan Shopee'), 14, 'tab', 'Pesanan Shopee', 0); await so(R, { css: 'span', t: /^\d+$/, dalam: tabMp('Pesanan Shopee') }, 15, 'Angka', 'jumlah perlu diproses', 5); await so(R, { css: 'svg', n: -1, dalam: tabMp('Pesanan Shopee') }, 16, 'tanda', 'tanda peringatan', 6);
    await so(R, { css: 'main nav[aria-label="Status"], main nav:has(button)', n: -1 }, 17, 'mirip', 'tab status', 0);
    const T_ = async (t, k, w, nama = t) => { await gu(R, tab(t), -1, k, 0, 350).catch(() => {}); await kl(R, tab(t), k, w, nama, () => R.jeda(900), diTempat); };
    await T_('Belum Bayar', 18, 'Bayar'); await T_('Perlu Dikirim', 19, 'Dikirim'); await T_('Dikirim', 20, 'Dikirim'); await T_('Selesai', 21, 'Selesai');
    await T_('Pengembalian', 22, 'Pengembalian/Pembatalan', 'Pengembalian/Pembatalan'); await T_('Pengiriman Gagal', 23, 'Gagal'); await T_('Perlu Dikirim', 24, 'Dikirim');
    await so(R, [tb(/^Perlu diproses/), tb(/^Telah diproses/)], 24, 'bagian', 'dua bagian', 3);
    await kl(R, tb(/^Perlu diproses/), 25, 'diproses', 'Perlu diproses', () => R.jeda(900), diTempat); await kl(R, tb(/^Telah diproses/), 26, 'diproses', 'Telah diproses', () => R.jeda(900), diTempat);
    await so(R, [tb(/^Semua Toko/), tb(/^Toko Contoh Utama \(/)], 27, 'Pilih', 'pilihan toko', 2);
  },
  s03: async (R) => {
    await siap(R, O, { label: 1 }); await R.segmen('03');
    const c = (t, x) => dlm(NAMA.rina, t, x), L = (nm, t) => ({ t, dalam: krt(nm) });
    await gu(R, c('Gamis Aruna'), 300, 28, 'baca', 800); await so(R, c(NAMA.rina), 28, 'Rina', 'nama pembeli', 5);
    await kl(R, c(/^Tampilkan 1/, { naik: 'tombol' }), 29, 'gamis', 'Tampilkan 1 barang lagi', () => R.jeda(400), diTempat);
    await so(R, [c('Gamis Aruna'), c(/^SKU: ARN-NAVY/)], 29, 'Black', 'isi pesanan', 6);
    await gu(R, c('Dibayar Pembeli'), 430, 30, 0, 450); await so(R, [c('Dibayar Pembeli'), c('Transfer Bank')], 30, 'Dibayar', 'Dibayar Pembeli', 5);
    await so(R, c(/^Mohon kirim/), 31, 'Tanggal', 'batas kirim', 5); await so(R, [c('SPX Standard'), c(/^Resi SPX/)], 32, 'jasa', 'jasa kirim dan resi', 5); await so(R, c(/^Pesan pembeli/, { naik: 1 }), 33, 'Pesan', 'pesan pembeli', 4);
    await so(R, c(/^Kak, tolong|^Pesan pembeli/, { naik: 1 }), 34, 'permintaan', 'pesan pembeli', 4);
    await gu(R, c('Perlu Dikirim'), 330, 35, 0, 500); await so(R, c('Perlu Dikirim'), 35, 'Perlu', 'Perlu Dikirim', 5);
    // Kartu contoh lain ada di tab Semua: dibuka di luar kamera.
    await R.ketuk(tab('Semua')); await R.jeda(900);
    const ke = async (nm, t, k, w, nama, first) => { if (first) { await keY(R, L(nm, t), 420); await di(R, k, 0, nama); } else await gu(R, L(nm, t), 420, k, 0, 420); await so(R, L(nm, t), k, w, nama, 5); };
    await ke('citra', /^Sedang diperiksa/, 36, 'diperiksa', 'Sedang diperiksa Shopee', true); await ke('dian', /^Dibatalkan$/, 37, 'Dibatalkan', 'Dibatalkan'); await gu(R, L('eka', /^Pengembalian diajukan/), 420, 37, 'dikirim', 420); await so(R, L('eka', /^Pengembalian diajukan/), 37, 'diajukan', 'Pengembalian diajukan', 5);
    await ke('gita', 'Belum dikemas', 38, 'Belum', 'Belum dikemas'); await so(R, L('gita', 'Belum diatur'), 39, 'sebelahnya', 'label pengiriman', 5); await so(R, L('gita', 'Belum diatur'), 40, 'diatur', 'Belum diatur', 5);
    for (const [nm, t, k, w] of [['hani', 'Sedang diatur', 41, 'diatur'], ['indah', 'Gagal diatur', 42, 'diatur'], ['jihan', 'Perlu dicek', 43, 'dicek'], ['kirana', 'Resi belum dicetak', 44, 'belum'], ['laila', 'Resi dicetak', 45, 'dicetak'], ['mira', 'Gagal dijemput', 46, 'dijemput'], ['nina', 'Jadwal diubah', 47, 'diubah']]) await ke(nm, t, k, w, t);
  },
  s04: async (R) => {
    await siap(R, O, { atur: (o, { jam }) => { o.rina.batas = jam(-0.4); } }); await R.page.selectOption('main select', { label: 'Pesanan terbaru' }).catch(() => {}); await R.jeda(700); await R.page.evaluate(() => scrollTo(0, 0)); await R.jeda(300); await R.segmen('04');
    await gu(R, BATAS(0), 430, 48, 'duluan', 700); await so(R, BATAS(0), 48, 'batas', 'batas kirim', 5);
    await gu(R, { css: 'main select' }, 380, 49, 0, 350); await bukaPilihan(R, { css: 'main select' }, 49, 'urutan', 'menu urutan'); await pilih(R, 'Batas terdekat', 49, 'terdekat');
    await so(R, dlm(NAMA.rina, NAMA.rina), 50, 'mendesak', 'pesanan paling mendesak', 5);
    await gu(R, BATAS(0), 480, 51, 0, 450); await so(R, BATAS(0), 51, 'merah', 'batas kirim merah', 5);
    await gu(R, tb('Cari dan saring'), 440, 52, 0, 450); await kl(R, tb('Cari dan saring'), 52, 'Cari', 'Cari dan saring', () => R.jeda(500), diTempat);
    const CARI = { css: 'main form select' }, JASA = { css: 'main select[aria-label="Jasa Kirim"]' }, KEMAS = { css: 'main select[aria-label="Status Kemas"]' };
    await bukaPilihan(R, CARI, 53, 'nomor', 'cari dari'); for (const [t, w] of [['No. Pesanan', 'pesanan'], ['No. Resi', 'resi'], ['Produk', 'produk']]) await so(R, opsi(t), 53, w, t, 0, w); await pilih(R, 'SKU', 53, 'SKU');
    await bukaPilihan(R, JASA, 54, 'Kirim', 'Jasa Kirim'); await pilih(R, 'J&T', 54, 'datang', 'J&T Express');
    await bukaPilihan(R, KEMAS, 55, 'Kemas', 'Status Kemas'); await pilih(R, 'Belum dikemas', 55, 'belum');
    await kl(R, tb('Reset'), 56, 'Reset', 'Reset', () => R.jeda(900), diTempat);
  },
  s05: async (R) => {
    await siap(R, O); await R.segmen('05');
    await so(R, [OVER, PERLU], 57, 'dua', 'dua peringatan', 3); await so(R, OVER, 58, 'merah', 'overselling', 3, 'Overselling');
    await kl(R, OVER, 58, 'Artinya', 'overselling', () => R.jeda(900), diTempat);
    const n = (t, x) => dlm('nisa', t, x);
    await gu(R, n(/^Overselling, kurang/), 420, 58, 'terjual', 500); await so(R, n(/^Overselling, kurang/), 58, 'melebihi', 'kurang 2 pcs', 5); await so(R, [n('Khimar Naura'), n('x3')], 59, 'barangnya', 'barangnya', 6);
    await kl(R, n(/^Kemas Pesanan|^Periksa Rincian/, { naik: 'tombol' }), 60, 'Kalau', 'Kemas Pesanan', () => R.jeda(900)); const SHORT = { css: 'p', t: /^Overselling, kurang.*lewat Seller Centre/, n: -1 };
    await so(R, SHORT, 60, 'betulkan', 'perbarui stok', 4); await so(R, SHORT, 61, 'kabari', 'kabari pembelinya', 4);
    // Panel ditutup dan saringannya dilepas di luar kamera.
    await siap(R, O); await di(R, 62, 0, 'dua peringatan'); await kl(R, PERLU, 62, 'Klik', 'perlu perhatian', () => R.jeda(900), diTempat);
    const P = async (nm, t, k, w) => { await gu(R, dlm(nm, t), 420, k, 0, 420); await so(R, dlm(nm, t), k, w, String(t.source ?? t).replace(/[\^$]/g, ''), 5); };
    await P('maya', 'Pembeli minta batal', 63, 'minta'); await P('hana', 'Batal, stok belum kembali', 64, 'Batal'); await P('fitri', 'Stok belum dipotong', 65, 'Stok'); await P('ayu', 'Ada barang belum tertaut', 66, 'barang');
    await gu(R, tb('Catat Manual'), 380, 67, 0, 700); await so(R, tb('Catat Manual'), 67, 'Catat', 'Catat Manual', 3);
    const D = await siap(R, panel('putri')); await di(R, 68, 0, 'pesanan Putri'); await so(R, { t: /^Stok jadi minus/ }, 68, 'minus', 'Stok jadi minus', 6);
    await siap(R, O); await R.ketuk(PERLU); await R.jeda(700); await keY(R, dlm('putri', 'Stok sempat minus'), 420); await di(R, 69, 0, 'Perlu perhatian'); await so(R, dlm('putri', 'Stok sempat minus'), 69, 'sempat', 'Stok sempat minus', 5);
    await siap(R, O, { tanpaPerhatian: true }); await di(R, 70, 0, 'pesanan normal'); await gu(R, dlm(NAMA.rina, 'Belum dikemas'), 420, 70, 'normal', 600); await so(R, krt(NAMA.rina), 71, 'terpotong', 'pesanan Rina', 0);
  },
  s06: async (R) => {
    await siap(R, O, { instan: 1 }); await R.segmen('06'); const c = (t, x) => dlm(NAMA.rina, t, x), g = (t) => ({ css: '[role=dialog] p, [role=dialog] legend, [role=dialog] h3', t });
    await gu(R, c('Atur Pengiriman'), 500, 72, 0, 800); await so(R, c(/^No. Pesanan/), 72, 'pesanan', 'pesanan Rina', 5);
    await kl(R, c('Atur Pengiriman', { naik: 'tombol' }), 73, 'Pengiriman', 'Atur Pengiriman', async () => { await R.el(pil('Dijemput')); await R.jeda(600); }, diTempat);
    await so(R, [pil('Dijemput'), pil('Kurir Toko')], 74, 'pilihan', 'pilihan kirim', 3); await so(R, pil('Dijemput'), 75, 'Dijemput', 'Dijemput Kurir', 2);
    await so(R, [g('Alamat jemput'), pil('Toko Depan')], 76, 'Alamat', 'Alamat jemput', 3, 'jemput'); await so(R, [g('Jadwal jemput'), pil('Senin')], 76, 'Jadwal', 'Jadwal jemput', 3);
    await so(R, pil('Gudang Utama'), 77, 'alamatnya', 'alamat jemput', 2); await so(R, pil('Antar'), 78, 'Antar', 'Antar ke Counter', 2);
    await kl(R, pil('Kurir Toko'), 79, 'Toko', 'Kurir Toko Sendiri', () => R.jeda(400)); await so(R, { css: '[role=dialog] input:not([type=radio])' }, 79, 'isi', 'nomor resi', 5);
    await so(R, [pil('Dijemput'), pil('Kurir Toko')], 80, 'cara', 'cara kirim', 3); await kl(R, pil('Dijemput'), 81, 'Dijemput', 'Dijemput Kurir', () => R.jeda(400)); await kl(R, dl('Lanjut'), 81, 'Lanjut', 'Lanjut', () => R.jeda(500));
    await so(R, g(/^Dijemput kurir/), 82, 'alamat', 'alamat dan jadwal', 6); await so(R, g(/^Sesudah diatur/), 83, 'dibatalkan', 'tidak bisa dibatalkan', 6);
    await kl(R, dl('Atur Pengiriman'), 84, 'Atur', 'Atur Pengiriman', async () => { await R.el(dl('Cetak Resi')); await R.jeda(500); }); await so(R, g(/sudah diatur/), 85, 'Selesai', 'sudah diatur', 6, 'Labelnya'); await so(R, dl('Cetak Resi'), 85, 'Cetak', 'Cetak Resi', 3);
    await R.ketuk(dl('Tutup')); await R.jeda(600); const f = (t, x) => dlm('fira', t, x); await keY(R, f('SPX Instant'), 380); await di(R, 86, 0, 'pesanan kurir instan'); await so(R, f('SPX Instant'), 86, 'instan', 'kurir instan', 6);
    await so(R, f('Kemas Pesanan', { naik: 'tombol' }), 87, 'siapkan', 'Kemas Pesanan', 3); await so(R, f(/^Waktu pesanan/), 88, 'jam', 'waktu pesanan', 5);
  },
  s07: async (R) => {
    const D = await siap(R, O, { tahap: 1, tundaKirim: true, instan: 1 }); await R.segmen('07');
    await gu(R, dlm(NAMA.sari, 'Dibayar Pembeli'), 400, 89, 'puluhan', 1200); await gu(R, tb('Pengiriman Massal'), 420, 90, 0, 600); await kl(R, tb('Pengiriman Massal'), 90, 'Massal', 'Pengiriman Massal', async () => { await R.el({ t: 'Pilih semua di halaman ini' }, 20000); await R.jeda(700); }, diTempat);
    await so(R, [tb(/^Semua Toko/), tb(/^Toko Contoh Utama \(/)], 91, 'semua', 'semua toko', 2);
    await bukaPilihan(R, SEL('Batas Pengiriman'), 92, 'Pengiriman', 'Batas Pengiriman'); await pilih(R, 'Kurang dari 24 jam', 92, '24');
    await so(R, SEL('Jasa Kirim'), 93, 'Jasa', 'Jasa Kirim', 3); await bukaPilihan(R, SEL('Tipe Pesanan'), 94, 'Tipe', 'Tipe Pesanan'); await so(R, opsi('1 Produk'), 94, 'satu', '1 Produk', 0, 'produk'); await so(R, opsi('Beberapa Produk'), 94, 'beberapa', 'Beberapa Produk', 0);
    await so(R, opsi('1 Produk'), 95, 'satu', '1 Produk', 0); await pilih(R, 'Semua', 95, 'dikemas');
    const SEMUA = tb(/^Pilih semua/); await gu(R, SEMUA, 200, 96, 0, 450); await kl(R, SEMUA, 96, 'semua', 'Pilih semua di halaman ini', () => R.jeda(400), diTempat);
    await gu(R, krt('261227SR20'), 260, 97, 0, 500); await so(R, [krt('261227SR20'), krt('261227DW30')], 97, 'empat', 'pesanan tercentang', 2);
    await kl(R, bt(/^Atur Pengiriman \(4\)$/, -1), 98, 'Atur', 'Atur Pengiriman', async () => { await R.el(dl('Lanjut')); await R.jeda(600); });
    const grup = (t) => ({ css: '[role=dialog] *', t: new RegExp(`^${t}.*\\d pesanan$`), n: -1 }); await so(R, grup('Toko Contoh Utama'), 99, 'toko', 'kelompok toko utama', 5, 'toko');
    await gu(R, grup('Toko Contoh Cabang'), 300, 99, 'dan', 500); await so(R, grup('Toko Contoh Cabang'), 99, 'kurir', 'kelompok toko cabang', 5); await so(R, { ...pil('Dijemput'), n: 1 }, 100, 'cara', 'cara kirim', 2); await kl(R, dl('Lanjut'), 100, 'Lanjut', 'Lanjut', () => R.jeda(500));
    await so(R, { css: '[role=dialog] p', t: /^Dijemput kurir/ }, 101, 'Cek', 'alamat dan jadwal', 6, 'lagi');
    // Lingkaran putar diganti kelasnya supaya layar "tunggu" terpotret, lalu jawabannya dilepas.
    await kl(R, dl('Atur Pengiriman'), 101, 'Atur', 'Atur Pengiriman', async () => { await R.jeda(500); await R.page.evaluate(() => document.querySelectorAll('.animate-spin').forEach((e) => e.classList.replace('animate-spin', 'putar'))); });
    await so(R, { css: '[role=dialog] p', t: /\S/ }, 102, 'Tunggu', 'tunggu sampai selesai', 6); D.lepasKirim(); await R.el(dl('Buat Dokumen')); await R.jeda(500); await di(R, 103, 'hasilnya', 'Hasil', true);
    await so(R, { css: '[role=dialog] p', t: /sudah diatur/ }, 103, 'berhasil', '4 pesanan sudah diatur', 6); await so(R, { css: '[role=dialog] p', t: /sudah diatur/ }, 104, 'banyak', '4 pesanan sudah diatur', 6);
    const f = (t, x) => dlm('fira', t, x); await siap(R, O, { tahap: 1, instan: 1 }); await keY(R, f('SPX Instant'), 380); await di(R, 105, 0, 'pesanan kurir instan'); await so(R, f('SPX Instant'), 105, 'instan', 'kurir instan', 5, 'instan'); await so(R, f('Atur Pengiriman', { naik: 'tombol' }), 105, 'satu', 'Atur Pengiriman', 3);
  },
  s08: async (R) => {
    await siap(R, M, { tahap: 1 }); await R.page.selectOption('main select', { index: 2 }); await R.jeda(700); await R.ketuk(tb(/^Pilih semua/)); await R.ketuk(bt(/^Atur Pengiriman \(4\)$/, -1)); await R.jeda(500); await R.ketuk(dl('Lanjut')); await R.jeda(700); await R.ketuk(dl('Atur Pengiriman')); await R.el(dl('Buat Dokumen'),20000); await R.jeda(500); await R.segmen('08');
    await kl(R, dl('Buat Dokumen'), 106, 'Dokumen', 'Buat Dokumen', async () => { await R.el(bt(/^Buat Dokumen \(4\)$/, -1)); await R.jeda(900); });
    await gu(R, krt('261227SR20'), 420, 107, 0, 500); await so(R, [krt('261227WT40'), krt('261227SR20')], 107, 'Empat', 'sudah tercentang', 2, 'tercentang'); await kl(R, bt(/^Buat Dokumen \(4\)$/, -1), 107, 'dicari', 'Buat Dokumen', async () => { await R.el(dl('Buat Dokumen Terpilih')); await R.jeda(600); });
    await so(R, [pil('Label Pengiriman'), pil('Daftar Pesanan I')], 108, 'tiga', 'tiga dokumen', 3); await so(R, pil('Label Pengiriman'), 109, 'Label', 'Label Pengiriman', 2); await so(R, pil('Daftar Pesanan per'), 110, 'Daftar', 'Daftar Pesanan per Produk', 2); await so(R, pil('Daftar Pesanan I'), 111, 'Daftar', 'Daftar Pesanan', 2);
    await so(R, [pil('Label Pengiriman'), pil('Daftar Pesanan I')], 112, 'Centang', 'dokumen yang diperlukan', 3, 'diperlukan'); await kl(R, dl('Buat Dokumen Terpilih'), 112, 'Terpilih', 'Buat Dokumen Terpilih', async () => { await R.el({ t: 'Rincian Hasil' }); await R.jeda(900); });
    const HASIL = { t: 'Rincian Hasil' }, BUKA = (n) => ({ css: '[role=dialog] a, [role=dialog] button', t: 'Buka PDF', n }); await gu(R, HASIL, 330, 113, 0, 400); await so(R, HASIL, 113, 'Rincian', 'Rincian Hasil', 6, 'Hasil');
    await kl(R, BUKA(0), 113, 'Buka', 'Buka PDF', () => R.page.evaluate(gambarLabel), { gerak: 'lebur' }); await so(R, { css: '#label section' }, 113, 'cetak', 'label pengiriman', 3);
    await R.page.evaluate(() => document.getElementById('label').remove()); await di(R, 114, 0, 'Rincian Hasil', true); await so(R, [{ ...BUKA(0), naik: 1 }, { ...BUKA(1), naik: 1 }], 114, 'dipisah', 'label per toko dan kurir', 4);
    await siap(R, `${M}?mode=dokumen`, { tahap: 2, atur: (o) => { for (const k of ['dewi', 'lina']) o[k].print = 0; } }); if (!(await R.page.$('text=Status Cetak'))) await R.ketuk(tb(/^Buat Dokumen \(/)); await R.jeda(500);
    const RD = { css: 'main li *', t: /^Resi dicetak/, n: 0 }; await keY(R, RD, 480); await di(R, 115, 0, 'Buat Dokumen'); await so(R, RD, 115, 'tercetak', 'Resi dicetak', 5); await gu(R, SEL('Status Cetak'), 262, 116, 0, 400); await bukaPilihan(R, SEL('Status Cetak'), 116, 'Cetak', 'Status Cetak'); await pilih(R, 'Belum Dicetak', 116, 'Belum');
    await so(R, { css: 'main li *', t: 'Resi belum dicetak', n: -1 }, 117, 'dihitung', 'Resi belum dicetak', 5); await so(R, SEL('Status Cetak'), 118, 'mencetak', 'Status Cetak', 3);
  },
  s09: async (R) => {
    await siap(R, `${M}?mode=dokumen`, { tahap: 2 }); if (!(await R.page.$('text=Status Cetak'))) await R.ketuk(tb(/^Buat Dokumen \(/)); await empatDok(R); await R.ketuk(dl('Buat Dokumen Terpilih')); const AMBIL = { css: '[role=dialog] a', t: /^Ambil Barang/ }; await R.el(AMBIL); await R.jeda(900); await tengah(R, AMBIL); await R.segmen('09');
    await so(R, AMBIL, 119, 'mengambil', 'Ambil Barang', 3); await kl(R, AMBIL, 120, 'Buka', 'Buka Rekap Produk', async () => { await R.el(baris('Black'), 20000); await R.jeda(900); });
    await so(R, tabMp('Rekap Produk'), 121, 'tab', 'Rekap Produk', 0); await so(R, { t: '5 pesanan' }, 122, 'lima', '5 pesanan', 6); await so(R, DAFTAR, 123, 'sama', 'daftar barang', 0);
    await so(R, baris('Black'), 124, 'Black', 'Gamis Aruna Black', 0, 'empat'); await so(R, baris('Navy'), 124, 'Navy', 'Gamis Aruna Navy', 0, 'dua'); await so(R, baris('Cream'), 124, 'Khimar', 'Khimar Naura', 0); await so(R, MAJU, 125, 'sembilan', '9 pcs', 6);
    const j = () => R.jeda(900); await kl(R, baris('Black'), 126, 'Klik', 'Black, M', j, barisKlik); await kl(R, tabR('Diambil'), 127, 'Diambil', 'Diambil', j, diTempat); await so(R, MAJU, 127, 'hitungannya', 'sudah diambil', 6);
    await so(R, tabR('Diambil'), 128, 'tab', 'Diambil', 3, 'Diambil'); await kl(R, baris('Black'), 128, 'barisnya', 'Black, M', j, barisKlik);
    const L = (at) => ({ n: at[0], mine: false, at: new Date(Date.now() - 12 * 6e4).toISOString() }); await siap(R, REKAP, { tahap: 2, tanda: { 'rina/B': L([1]), 'sari/B': L([2]), 'lina/B': L([1]) } }); await R.ketuk(tabR('Diambil')); await R.jeda(700);
    await di(R, 129, 0, 'Diambil', true); await so(R, baris('Black'), 129, 'siapa', 'diambil admin lain', 0); await so(R, MAJU, 130, 'dua', 'sudah diambil', 6);
    await siap(R, REKAP, { tahap: 2 }); await di(R, 131, 0, 'Rekap Produk', true); await kl(R, tb(/^Kirim hari ini/), 131, 'hari', 'Kirim hari ini', j, diTempat); await so(R, MAJU, 131, 'mendesak', 'yang mendesak', 6);
    await R.ketuk(tb(/^Kirim hari ini/)); await R.jeda(500); await di(R, 132, 0, 'Rekap Produk', true); await so(R, { css: 'p', t: /belum diatur pengirimannya|belum dihitung/ }, 132, 'belum', 'belum dihitung', 6); await kl(R, tb('Sertakan'), 133, 'Sertakan', 'Sertakan', j, diTempat); await kl(R, tb('Lepas'), 134, 'Lepas', 'Lepas', j, diTempat);
    await kl(R, bt('Salin untuk WA', -1), 135, 'Salin', 'Salin untuk WA', () => R.jeda(500)); await so(R, bt('Cetak', -1), 136, 'Cetak', 'Cetak', 3); const TT = tb(/^Toko Contoh TikTok/); await gu(R, TT, -1, 137, 0, 600); await so(R, TT, 137, 'TikTok', 'Toko Contoh TikTok', 2); await so(R, DAFTAR, 138, 'tanda', 'catatan kerja', 0);
  },
  s10: async (R) => {
    const m = (n) => ({ n, at: new Date(Date.now() - 5 * 6e4).toISOString() }), tanda = { 'rina/B': m(1), 'rina/N': m(1), 'sari/B': m(2), 'dewi/N': m(1), 'lina/B': m(1) }, j = () => R.jeda(900);
    await siap(R, REKAP, { tahap: 2, tanda }); await R.segmen('10'); await so(R, baris('Cream'), 139, 'Khimar', 'Khimar Naura', 0); await kl(R, rinci('Khimar'), 140, 'Rincian', 'Rincian', j, diTempat);
    await kl(R, { css: 'main button[aria-label="Kurangi"]' }, 141, 'Isi', 'tombol kurang', () => R.jeda(300), diTempat); await kl(R, tb('Catat kurang 1'), 142, 'kurang', 'Catat kurang 1', j, diTempat); await kl(R, tabR('Kurang'), 143, 'Kurang', 'Kurang', j, diTempat);
    if (!(await R.page.$('text=Pesanan yang butuh barang ini'))) await kl(R, rinci('Khimar'), 144, 'Rincian', 'Rincian', j, diTempat); const L = (sn) => ({ css: 'main li li', t: new RegExp(`${sn}`) });
    await gu(R, L('WT40'), 430, 144, 'terlihat', 400); await so(R, [L('WT40'), L('LN50')], 144, 'siapa', 'pesanan yang butuh', 5); await so(R, L('WT40'), 145, 'batas', 'batas kirim terdekat', 5);
    await so(R, L('WT40'), 146, 'Wati', 'Wati', 5, 'Kebagian'); await so(R, L('LN50'), 146, 'Lina', 'Lina', 5); await so(R, L('WT40'), 147, 'Wati', 'Wati', 5); await so(R, L('LN50'), 148, 'Lina', 'Lina', 5);
    const H = tb('Hapus catatan kurang'); await gu(R, H, 420, 149, 0, 350); await kl(R, H, 149, 'Hapus', 'Hapus catatan kurang', j, diTempat); await kl(R, tabR('Belum diambil'), 150, 'ketemu', 'Belum diambil', j, diTempat); await kl(R, baris('Cream'), 150, 'klik', 'Khimar Naura', j, barisKlik);
    await siap(R, REKAP, { tahap: 2, tanda: { ...tanda, 'wati/K': m(1), 'lina/K': m(2) }, kembali: [['hana', 'N', 1, 'batal']] }); const K = { css: 'section[aria-label="Kembalikan ke rak"]' }; await di(R, 151, 0, 'Rekap Produk', true); await so(R, K, 151, 'kartu', 'Kembalikan ke rak', 3); await so(R, { t: 'Pesanannya dibatalkan.' }, 152, 'batal', 'pesanannya dibatalkan', 6); await kl(R, tb(/^Sudah kembali/), 153, 'Sudah', 'Sudah kembali', j, diTempat);
  },
  s11: async (R) => {
    const m = (n) => ({ n, at: new Date(Date.now() - 5 * 6e4).toISOString() }); await siap(R, REKAP, { tahap: 2, tanda: { 'rina/B': m(1), 'rina/N': m(1), 'sari/B': m(2), 'dewi/N': m(1), 'lina/B': m(1), 'wati/K': m(1), 'lina/K': m(2) } }); await R.segmen('11');
    await so(R, MAJU, 154, 'sudah', '9 dari 9 pcs', 6); await kl(R, bt('Scan Kemas', -1), 155, 'Kemas', 'Scan Kemas', async () => { await R.el(krt('rina'), 20000); await R.jeda(900); });
    await so(R, ISIAN, 156, 'Scan', 'kolom scan', 3, 'nomor'); await R.page.evaluate(() => scrollTo(0, 0)); await (await R.el(ISIAN)).evaluate((e) => e.focus({ preventScroll: true })); await R.ketik('261227RN10AB21', { k: 156, w: 'resi', per: .02 }); await R.page.keyboard.press('Enter'); await R.el(ISI); await R.jeda(700); await di(R, 157, 'langsung', 'pesanan Rina');
    await so(R, ISI, 157, 'daftar', 'isi pesanan', 2); await scan(R, 'ARN-BLACK-M', 158, 'gamis', 'Satu', 'scan gamis Black'); await so(R, { css: 'li', t: /ARN-BLACK-M/, dalam: ISI }, 158, 'pcs', 'Black 1 dari 1', 4); await so(R, UMPAN, 159, 'satu', '1 dari 2', 2);
    await scan(R, 'ARN-NAVY-L', 160, 'Navy', { k: 161, w: 0 }, 'scan gamis Navy'); await so(R, UMPAN, 161, 'Semua', 'Semua barang lengkap', 2); await kl(R, tb('Selesai Dikemas'), 162, 'Dikemas', 'Selesai Dikemas', async () => { await R.el(tb('Buka lagi'), 15000); await R.jeda(900); });
    await so(R, { css: 'main div', t: /^Selesai dikemas/, n: 0 }, 163, 'scan', 'Selesai dikemas', 2); await so(R, ISIAN, 164, 'tangan', 'kolom scan', 3);
    await R.ketik('261227SR20CD32', { k: 165, w: 'berikutnya', per: .02 }); await R.page.keyboard.press('Enter'); await R.el(ISI); await R.jeda(700); await di(R, 165, 'langsung', 'pesanan Sari'); const KAM = tb('Kamera', -1), KET = { css: 'label', t: 'Ketik', n: -1 }; await gu(R, KAM, 450, 166, 0, 500); await so(R, KAM, 166, 'Kamera', 'Kamera', 3);
    await kl(R, KET, 167, 'Ketik', 'Ketik', () => R.jeda(300), diTempat); await so(R, tb('Bunyi', -1), 168, 'Bunyi', 'Bunyi', 3); await siap(R, O, { tahap: 2 }); await di(R, 169, 0, 'Pesanan Marketplace'); await so(R, ISIAN, 169, 'lupa', 'kolom scan', 3);
    await scan(R, 'ARN-BLACK-M', 170, 'SKU-nya', 'membuka', 'scan SKU'); await so(R, UMPAN, 171, 'Pesanan', 'pesanan yang menunggu', 2, 'itu'); await gu(R, dlm(NAMA.sari, 'Gamis Aruna'), 380, 171, 'muncul', 700); await so(R, dlm(NAMA.sari, 'Kemas Pesanan', { naik: 'tombol' }), 172, 'mencocokkan', 'Kemas Pesanan', 3);
  },
  s12: async (R) => {
    await siap(R, panel('rina'), { tahap: 2 }); await scanDiam(R, 'ARN-BLACK-M'); await R.segmen('12');
    await scan(R, 'NAURA-CREAM', 173, 'salah', { k: 174, w: 0 }, 'scan barang salah'); await so(R, UMPAN, 174, 'Bukan', 'Bukan isi pesanan ini', 2); await so(R, UMPAN, 175, 'Jangan', 'jangan masukkan ke paket', 2);
    await scan(R, 'ARN-BLACK-M', 176, 0, 'Jumlahnya', 'scan barang lebih'); await so(R, UMPAN, 176, 'cukup', 'Jumlahnya sudah cukup', 2); await so(R, ISI, 177, 'dihitung', 'tetap 1 dari 2', 2);
    const BST = tb('Batalkan Scan Terakhir'); await gu(R, BST, 430, 178, 0, 500); await kl(R, BST, 178, 'Batalkan', 'Batalkan Scan Terakhir', async () => { await R.jeda(700); await terkirim(R); }, diTempat);
    await gu(R, tb('Ulang Scan'), 430, 179, 0, 200).catch(() => {}); await kl(R, tb('Ulang Scan'), 179, 'Ulang', 'Ulang Scan', () => R.jeda(400), { ...diTempat, gerak: 'lebur' });
    await siap(R, panel('rina'), { tahap: 3 }); await di(R, 180, 0, 'paket sudah dikemas', true); await kl(R, tb('Batalkan Kemas'), 180, 'Batalkan', 'Batalkan Kemas', () => R.jeda(400), { gerak: 'lebur' }); await so(R, { css: 'p, div, span', t: /^Pesanan kembali ke Perlu/, n: -1 }, 181, 'sebelum', 'sebelum diambil kurir', 6);
    const D = await siap(R, panel('sari'), { tahap: 2 }); D.putus = true; await R.page.evaluate(() => { Object.defineProperty(navigator, 'onLine', { configurable: true, get: () => false }); window.dispatchEvent(new Event('offline')); }); await R.jeda(500); await di(R, 182, 0, 'internet putus', true);
    await so(R, { css: 'p', t: /^Sedang offline/ }, 182, 'putus', 'sedang offline', 3, 'putus'); await (await R.el(ISIAN)).evaluate((e) => e.focus({ preventScroll: true })); await R.ketik('ARN-BLACK-M', { k: 182, w: 'saja', per: .02 }); await R.page.keyboard.press('Enter'); await R.jeda(600); await R.diam({ k: 183, w: 0, label: 'tersimpan di HP', tempat: true }); await so(R, { css: 'p', t: /menunggu terkirim$/ }, 183, 'tersimpan', 'menunggu terkirim', 4);
    D.putus = false; await R.page.evaluate(() => { Object.defineProperty(navigator, 'onLine', { configurable: true, get: () => true }); window.dispatchEvent(new Event('online')); }); await terkirim(R); await R.jeda(400); await R.diam({ k: 183, w: 'kembali', label: 'terkirim', tempat: true });
  },
  s13: async (R) => {
    const D = await siap(R, panel('rina'), { tahap: 2 }); await scanDiam(R, 'ARN-BLACK-M'); await scanDiam(R, 'ARN-NAVY-L'); await R.ketuk(tb('Selesai Dikemas')); await R.el(tb('Buka lagi'), 15000); await R.jeda(900); await R.segmen('13');
    await kl(R, tb('Buka lagi'), 184, 'dikemas', 'Buka lagi', async () => { await R.el(FOTO); await R.jeda(700); }); await gu(R, FOTO, 480, 184, 'bagian', 450); await so(R, FOTO, 184, 'Foto', 'Foto Paket', 2); await so(R, { t: '(opsional)', dalam: FOTO }, 185, 'dilewati', 'opsional', 5);
    await so(R, tb('Ambil Foto'), 186, 'Ambil', 'Ambil Foto', 2, 'Foto'); await kl(R, tb('Galeri'), 186, 'Galeri', 'Galeri', async () => { await R.page.setInputFiles('[data-testid="shopee-pack-photo-section"] input[type=file][multiple]', path.join(__dirname, 'aset/A20h/paket.jpg')); await R.el(tb(/^Kirim ke Pembeli/)); await R.jeda(1500); }, { aksi: () => {} });
    await gu(R, FOTO, 480, 187, 0, 350); await so(R, { css: 'img', dalam: FOTO }, 187, 'barang', 'foto paket', 3); await so(R, FOTO, 188, 'bukti', 'bukti isi paket', 2);
    const KP = tb(/^Kirim ke Pembeli/); await kl(R, KP, 189, 'dikirim', 'Kirim ke Pembeli', () => R.jeda(700)); const SF = tb(/^Simpan Foto/), BS = tb(/^Buka di Shopee/); await gu(R, SF, 560, 189, 'ke', 450);
    await kl(R, SF, 190, 'Simpan', 'Simpan Foto & Salin Pesan', () => R.jeda(700), diTempat); await kl(R, BS, 190, 'Buka', 'Buka di Shopee', () => R.jeda(400), diTempat); await so(R, { css: 'textarea', n: -1 }, 191, 'pesannya', 'pesan untuk pembeli', 5);
    await siap(R, panel('rina'), { tahap: 3, atur: (o) => { o.rina.kunciFoto = true; o.rina.foto = [{ id: 'a20b20a2-0000-4000-8000-000000000801', path: 'rina/1.jpg', bytes: 180000, width: 900, height: 900, takenAt: new Date(Date.now() - 36e5).toISOString(), createdAt: new Date(Date.now() - 36e5).toISOString(), createdByName: 'Sari Wijaya' }]; } }); await tengah(R, FOTO); await di(R, 192, 0, 'foto dikunci', true); await so(R, { t: /^Pesanan ini punya retur/ }, 192, 'fotonya', 'foto dikunci', 5);
  },
  s14: async (R) => {
    await siap(R, O, { tahap: 3 }); await R.ketuk(tb('Cari dan saring')); await R.page.selectOption('main select[aria-label="Status Kemas"]', 'sudah'); await R.jeda(900); await R.page.evaluate(() => scrollTo(0, 0)); await R.jeda(300); await R.segmen('14');
    const JML = { css: 'main p[role=status]', t: /Pesanan$/ }; await gu(R, JML, 330, 193, 'harinya', 700); await so(R, JML, 194, 'jumlah', 'jumlah paket', 6); const PIL = (n) => dlm(n, /^Sudah dikemas/); await gu(R, PIL(NAMA.rina), 420, 195, 0, 500); await so(R, PIL(NAMA.rina), 195, 'menandai', 'Sudah dikemas', 5);
    const kirim = (o) => { for (const k of ['rina', 'wati', 'sari', 'dewi', 'lina', 'tia']) Object.assign(o[k], { tab: 'dikirim', status: 'SHIPPED', sub: null, bucket: 'dikirim', ship: 'sudah_dikirim' }); };
    await siap(R, O, { tahap: 3, atur: kirim }); await di(R, 196, 0, 'Pesanan Marketplace'); const TB = async (t, k, w) => { await gu(R, tab(t), -1, k, 0.3, 350); await kl(R, tab(t), k, w, t, () => R.jeda(900), diTempat); }; await TB('Dikirim', 196, 'Dikirim'); await TB('Selesai', 197, 'Selesai');
    await siap(R, O, { tahap: 3, atur: (o) => Object.assign(o.sari, { status: 'RETRY_SHIP', ship: 'jemput_ulang' }) }); const g = (t, x) => dlm(NAMA.sari, t, x); await keY(R, g('Gagal dijemput'), 440); await di(R, 198, 0, 'pesanan Sari'); await so(R, g('Gagal dijemput'), 198, 'Gagal', 'Gagal dijemput', 5);
    await kl(R, g('Ubah Jadwal Jemput', { naik: 'tombol' }), 199, 'Jadwal', 'Ubah Jadwal Jemput', async () => { await R.el(pil('Senin')); await R.jeda(500); }, diTempat); await so(R, { css: '[role=dialog] label', t: /^Senin/ }, 199, 'pilih', 'jadwal baru', 3);
    await siap(R, O, { tahap: 3, atur: kirim }); await di(R, 200, 0, 'Pesanan Marketplace'); await so(R, tab('Perlu Dikirim'), 200, 'Perlu', 'Perlu Dikirim', 2); const B2 = { css: 'main li p', t: /^Mohon kirim/ }; await gu(R, B2, 440, 201, 0, 500); await so(R, B2, 201, 'batas', 'batas kirim', 5);
  },
  s15: async (R) => {
    await siap(R, O, { tahap: 3 }); await R.segmen('15'); const c = (t, x) => dlm(NAMA.maya, t, x), P = (t) => ({ css: '[role=dialog] p', t }); await gu(R, c('Belum dikemas'), 480, 202, 'kalau', 1000); await so(R, c('Pembeli minta batal'), 202, 'minta', 'Pembeli minta batal', 5);
    await so(R, c(NAMA.maya), 203, 'Maya', 'maya.putri', 5, 'batal'); await so(R, c('Belum dikemas'), 203, 'belum', 'Belum dikemas', 5); const pilihan = async () => { await R.el(dl('Tolak')); await R.jeda(500); }; await kl(R, c('Jawab Pembatalan', { naik: 'tombol' }), 204, 'Pembatalan', 'Jawab Pembatalan', pilihan, diTempat);
    await so(R, P(/^Alasan pembeli/), 205, 'Alasan', 'Alasan pembeli', 6); await so(R, [dl('Tolak'), dl('Terima')], 206, 'dua', 'Terima atau Tolak', 3); await kl(R, dl('Terima'), 207, 'diterima', 'Terima', () => R.jeda(500)); const ISINYA = P(/^Pesanan ini batal/); await so(R, ISINYA, 207, 'batal', 'pesanannya batal', 6); await so(R, ISINYA, 208, 'uangnya', 'uang dikembalikan Shopee', 6); await so(R, ISINYA, 209, 'Stoknya', 'stok kembali sendiri', 6);
    await kl(R, dl('Kembali'), 210, 0.15, 'Kembali', pilihan); await kl(R, dl('Tolak'), 210, 'tetap', 'Tolak', () => R.jeda(500)); const T2 = P(/^Pesanan ini jalan/); await so(R, T2, 210, 'dikirim', 'tetap wajib dikirim', 6); await so(R, T2, 211, 'Maya', 'tidak bisa minta batal lagi', 6);
    await kl(R, dl('Kembali'), 212, 0.1, 'Kembali', pilihan); await kl(R, dl('Terima'), 212, 'terima', 'Terima', () => R.jeda(500)); await kl(R, dl('Terima Pembatalan'), 212, 'Pembatalan', 'Terima Pembatalan', async () => { await R.el({ t: 'Hasil jawaban' }); await R.jeda(500); }); await so(R, P(/^Pembatalan diterima/), 213, 'jawabannya', 'pembatalan diterima', 6);
    await siap(R, O, { tahap: 3 }); await keY(R, c('Belum dikemas'), 480); await R.ketuk(c('Jawab Pembatalan', { naik: 'tombol' })); await pilihan(); await di(R, 214, 0, 'pembeli minta batal', true); await so(R, P(/^Jawab sebelum/), 215, 'dijawab', 'batas menjawab', 6);
  },
  s16: async (R) => {
    const w = { tahap: 3, atur: (o) => { Object.assign(o.hana, { attention: [], tab: 'selesai', status: 'COMPLETED', bucket: 'dikirim' }); Object.assign(o.dewi, { status: 'CANCELLED', tab: 'batal', sub: null, bucket: 'dibatalkan', ship: 'dibatalkan', attention: ['batal_stok_belum_kembali'], cancelBy: 'buyer', alasan: 'Berubah pikiran' }); } };
    const c = (t, x) => dlm(NAMA.dewi, t, x); await siap(R, O, w); await R.ketuk(PERLU); await R.jeda(900); await R.page.evaluate(() => scrollTo(0, 0)); await R.jeda(300); await R.segmen('16'); await gu(R, c('Batal, stok belum kembali'), 440, 216, 'sudah', 900);
    await so(R, c(NAMA.dewi), 217, 'Dewi', 'dewi_ayu88', 5, 'Dewi'); await so(R, c('Batal, stok belum kembali'), 217, 'Batal', 'Batal, stok belum kembali', 5); await so(R, c('Dibatalkan'), 218, 'pisahkan', 'Dibatalkan', 5); await so(R, [c('Gamis Aruna'), c(/^SKU/)], 219, 'barangnya', 'barangnya', 6);
    await kl(R, c('Periksa Rincian', { naik: 'tombol' }), 220, 'buka', 'Periksa Rincian', async () => { await R.el(tb('Cari di Catat Manual')); await R.jeda(700); }, diTempat); await kl(R, tb('Cari di Catat Manual'), 220, 'Cari', 'Cari di Catat Manual', async () => { await R.el({ css: 'button', t: 'Batal', n: -1 }); await R.jeda(900); });
    await kl(R, { css: 'button', t: 'Batal', n: -1 }, 221, 'Batal', 'Batal', async () => { await R.el(tb('Batalkan Pesanan', -1)); await R.jeda(500); }, { gerak: 'lebur' }); await kl(R, tb('Batalkan Pesanan', -1), 221, 'Batalkan', 'Batalkan Pesanan', () => R.jeda(1500), { gerak: 'lebur' }); await R.teks(2500, 'body'); await R.foto('s16-akhir');
    await so(R, { css: 'div', t: /dibatalkan.*kembali|kembali ke stok/i, n: -1 }, 222, 'stok', 'stok kembali', 3); const GK = { t: 'Paket kembali (gagal kirim)' }; await siap(R, RETUR, { tahap: 3 }); await keY(R, GK, 440); await di(R, 223, 0, 'Retur'); await so(R, GK, 223, 'dibawa', 'paket gagal kirim', 6); await gu(R, 0, 0, 224, 0, 700); await so(R, tabMp('Retur'), 224, 'terima', 'tab Retur', 0);
  },
  s17: async (R) => {
    const U = '261227UM71JJ32'; await siap(R, O, { tahap: 3 }); await R.segmen('17'); await scan(R, U, 226, 0, 'belum', 'nomor belum dikenal'); await so(R, { css: 'p, div', t: /^Nomor ini belum ada/, n: -1 }, 226, 'tunggu', 'nomor belum dikenal', 6); await siap(R, O, { tahap: 3 }); await di(R, 227, 0, 'Pesanan Marketplace');
    const CM = tb('Catat Manual'), REG = tb('Shopee Reguler'), INS = tb('Shopee Instan/Kilat'), TOK = { css: 'button', t: 'Toko Contoh Utama', n: -1 }; await kl(R, CM, 227, 'Catat', 'Catat Manual', async () => { await R.el(REG); await R.jeda(900); }, diTempat); await so(R, REG, 228, 'Reguler', 'Shopee Reguler', 2, 'Reguler'); await so(R, INS, 228, 'Instan/Kilat', 'Shopee Instan/Kilat', 2);
    await scan(R, U, 229, 0, 'nomor', 'nomor pesanan'); await kl(R, TOK, 229, 'pesanannya', 'Toko Contoh Utama', () => R.jeda(400), diTempat); await scan(R, 'ARN-BLACK-M', 229, 'scan#2', 'SKU', 'scan Black'); await scan(R, 'ARN-NAVY-L', 229, 'tiap', { k: 230, w: 0 }, 'scan Navy');
    const li = { css: 'li, div', t: /^Gamis Aruna · Navy, L ARN.*\d$/, n: -1 }; const PLUS = { css: 'button[aria-label^="Tambah"]', n: -1 }, MIN = { css: 'button[aria-label^="Kurangi"]', n: -1 }; await gu(R, PLUS, 480, 230, 0.2, 350); await kl(R, PLUS, 230, 'tambah', 'tombol tambah', () => R.jeda(300), diTempat); await kl(R, MIN, 230, 'kurang', 'tombol kurang', () => R.jeda(300), diTempat);
    const SP = tb(/^Simpan Pesanan/, -1); await gu(R, SP, 560, 231, 0, 300); await kl(R, SP, 231, 'Pesanan', 'Simpan Pesanan', () => R.jeda(1500), diTempat);
    const TUT = dlm('ayu', 'Ada barang belum tertaut'), scanK = async (kode) => { await (await R.el(ISIAN)).evaluate((e) => e.focus({ preventScroll: true })); await R.page.keyboard.type(kode); await R.page.keyboard.press('Enter'); await R.jeda(900); };
    await siap(R, O, { tahap: 3 }); await keY(R, TUT, 440); await di(R, 232, 0, 'barang belum tertaut'); await so(R, TUT, 232, 'barangnya', 'Ada barang belum tertaut', 5); await so(R, [dlm('ayu', 'Gamis Aruna'), dlm('ayu', /^SKU/)], 233, 'tautkan', 'produk yang belum tertaut', 6);
    await R.buka(`${O}?catat=`); await R.jeda(700); await scanK(U); await scanK('ARN-BLACK-M'); await R.page.evaluate(() => [...document.querySelectorAll('button')].filter((e) => /tutup/i.test(e.getAttribute('aria-label') || '')).at(-1).click()); await R.el(tb('Lanjutkan')); await R.page.evaluate(() => scrollTo(0, 0)); await R.jeda(500);
    await di(R, 234, 0, 'belum disimpan'); await kl(R, tb('Lanjutkan'), 234, 'Lanjutkan', 'Lanjutkan', () => R.jeda(900), diTempat);
    await siap(R, `${O}?catat=`, { tahap: 3 }); const HS = tb('Hapus Scan'); await tengah(R, HS); await di(R, 235, 0, 'hasil scan'); await so(R, HS, 235, 'Hapus', 'Hapus Scan', 3);
    await siap(R, O, { tahap: 3 }); await di(R, 236, 0, 'Pesanan Marketplace'); await scan(R, '261227DW30EF43', 237, 0, 'langsung', 'pesanan Dewi terbuka'); await so(R, { css: 'section', t: /^Isi pesanan/ }, 237, 'pesanannya#2', 'pesanan yang sudah masuk', 2);
  },
  s18: async (R) => {
    await siap(R, O, { tahap: 3 }); await R.segmen('18'); const TR = tabMp('Retur'); await gu(R, TR, -1, 238, 'paket', 700); await kl(R, TR, 238, 'Retur', 'Retur', async () => { await R.el(tb('Terima Barang'), 20000); await R.jeda(900); });
    await so(R, { css: 'span', t: /^\d+$/, dalam: TR }, 239, 'Angkanya', 'retur ditunggu', 6); await so(R, tb(/^Menunggu barang/), 240, 'Menunggu', 'Menunggu barang', 2); await so(R, tb(/^Sudah diterima/), 241, 'Sudah', 'Sudah diterima', 2); await so(R, ISIAN, 242, 'Scan', 'kolom scan', 2, 'resinya');
    const TB = tb('Terima Barang'); await gu(R, TB, 480, 242, 'atau', 450); await kl(R, TB, 242, 'Terima', 'Terima Barang', async () => { await R.el(tb('Semua barang kembali layak')); await R.jeda(800); }, diTempat);
    const J = (t) => ({ css: 'button', t, n: -1 }); await so(R, [J('Gagal Kirim'), J('Refund Saja')], 243, 'tiga', 'tiga jenis retur', 3); await so(R, J('Gagal Kirim'), 244, 'Gagal', 'Gagal Kirim', 2); await so(R, J('Retur Pembeli'), 245, 'Retur', 'Retur Pembeli', 2); await so(R, J('Refund Saja'), 246, 'Refund', 'Refund Saja', 2);
    const B2 = { css: 'p', t: /^ARN-BLACK-M · sisa/ }, LY = (a, b) => ({ css: `button[aria-label="${a} 1 pcs ${b}"]` }); await so(R, B2, 247, 'dua', 'dua gamis Black', 2); await so(R, [LY('Kurangi', 'layak'), LY('Tambah', 'rusak')], 248, 'kondisinya', 'Layak atau Rusak', 5);
    await scan(R, 'ARN-BLACK-M', 249, 'Scan', 'dan', 'scan gamis Black'); await so(R, [LY('Kurangi', 'layak'), LY('Tambah', 'layak')], 249, 'Layak', 'Layak', 5); await kl(R, LY('Tambah', 'rusak'), 250, 'tambah', 'Rusak', () => R.jeda(400), diTempat); await so(R, [LY('Kurangi', 'rusak'), LY('Tambah', 'rusak')], 250, 'Rusak', 'Rusak', 5);
    const CT = { css: 'textarea, input[placeholder*="atatan"], input[placeholder^="Contoh"], input[placeholder^="cth"]', n: -1 }; await gu(R, CT, 420, 251, 0, 350); await kl(R, CT, 251, 'catatannya', 'catatan', () => R.jeda(200), { aksi: (h) => h.evaluate((e) => e.focus({ preventScroll: true })) }); await R.ketik('Sobek di lengan', { k: 251, w: 'kalau', per: 0.05 }); await kl(R, tb(/^Simpan Retur/), 251, 'Simpan', 'Simpan', () => R.jeda(1500));
    await so(R, { css: 'div', t: /^Retur Pembeli tersimpan/, n: -1 }, 252, 'layak', 'layak kembali ke stok', 4); await siap(R, RETUR, { tahap: 3 }); await tengah(R, tb('Terima Barang')); await R.ketuk(tb('Terima Barang')); const SL = tb('Semua barang kembali layak'); await R.el(SL); await R.jeda(700); await di(R, 253, 0, 'terima retur'); await kl(R, SL, 253, 'Semua', 'Semua barang kembali layak', () => R.jeda(400), diTempat);
    await siap(R, RETUR, { tahap: 3 }); const TG = { t: /^Tanggapi sebelum/ }; await keY(R, TG, 440); await di(R, 254, 0, 'pengajuan retur'); await so(R, TG, 254, 'Tanggapi', 'Tanggapi sebelum', 6); await so(R, tb('Seller Centre', -1), 255, 'Seller', 'Seller Centre', 3); await gu(R, 0, 0, 256, 0, 700); const LP = tabMp('Laporan'); await gu(R, LP, -1, 256, 'uang', 400); await so(R, LP, 256, 'laporannya', 'Laporan', 0);
  },
  s19: async (R) => {
    await siap(R, O); await R.segmen('19'); await so(R, tab('Perlu Dikirim'), 257, 'tujuh', 'Perlu Dikirim', 2); await so(R, [OVER, PERLU], 258, 'Overselling', 'Overselling dan Perlu perhatian', 3); await so(R, { css: 'main select' }, 259, 'Batas', 'Batas terdekat', 3);
    await siap(R, `${M}?mode=dokumen`, { tahap: 2, belumCetak: true }); if (!(await R.page.$('text=Status Cetak'))) await R.ketuk(tb(/^Buat Dokumen \(/)); await empatDok(R); await di(R, 260, 0, 'Buat Dokumen'); await so(R, pil('Label Pengiriman'), 260, 'cetak', 'Label Pengiriman', 3);
    await siap(R, REKAP, { tahap: 2 }); await di(R, 261, 0, 'Rekap Produk'); await so(R, DAFTAR, 261, 'ambil', 'daftar barang', 0); await siap(R, panel('rina'), { tahap: 2 }); await scanDiam(R, 'ARN-BLACK-M'); await scanDiam(R, 'ARN-NAVY-L'); await di(R, 262, 0, 'Scan Kemas'); await so(R, ISI, 262, 'isi', 'isi pesanan', 2, 'paketnya'); await so(R, tb('Selesai Dikemas'), 262, 'Selesai', 'Selesai Dikemas', 2);
    await siap(R, panel('rina'), { tahap: 3 }); await tengah(R, FOTO); await di(R, 263, 0, 'Foto Paket'); await so(R, FOTO, 263, 'foto', 'Foto Paket', 2); await siap(R, RETUR, { tahap: 3 }); await di(R, 264, 0, 'Retur'); await so(R, tb(/^Menunggu barang/), 264, 'terima', 'Menunggu barang', 2);
    await siap(R, O); await di(R, 265, 0, 'Pesanan Marketplace'); await gu(R, dlm(NAMA.rina, /^Mohon kirim/), 440, 265, 'dari', 600); await so(R, dlm(NAMA.rina, /^Mohon kirim/), 265, 'mendesak', 'batas kirim', 5);
  },
};
module.exports = s;
