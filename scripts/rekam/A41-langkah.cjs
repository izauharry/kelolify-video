/**
 * Langkah rekam A41 (pesanan marketplace batal), dijalankan reel.cjs. `sNN` = langkah NN; k = nomor kalimat, w = kata pemicu. Semua data dari
 * A41-tiruan.cjs (tidak ada tulisan ke toko contoh), jam halaman dari A41-jam.js, samaran di A41-samarkan.js. Layar kunci HP = mockup tanpa merek.
 */
const fs = require('fs'), path = require('path');
const T = require('./A41-tiruan.cjs');
const O = '/admin/marketplace/shopee', M = `${O}/massal`, RETUR = '/admin/marketplace/retur', KABAR = '/admin/notifications';
const tb = (t, n = 0) => ({ t, naik: 'tombol', n }), bt = (t, n = 0) => ({ css: 'button,a', t, n }), dl = (t, n = -1) => ({ css: '[role=dialog] button', t, n }), P = (t) => ({ css: '[role=dialog] p', t });
const so = (R, d, k, w, nama, tepi = 4, w2) => R.sorot(d, { k, w, nama, tepi, ...(w2 === undefined ? {} : { w2 }) });
const kl = (R, d, k, w, nama, muat, o = {}) => R.klik(d, { k, w, nama, ...(muat ? { muat } : {}), ...o });
const gu = (R, d, y, k, w = 0, ms = 600) => R.gulir(d, y, { k, w, ms });
const di = (R, k, w, label, tempat) => R.diam({ k, w, label, ...(tempat ? { tempat: true } : {}) });
const diTempat = { aksi: (h) => h.evaluate((e) => { const y = scrollY; e.click(); scrollTo(0, y); }) };
const keY = async (R, d, y) => { await (await R.el(d)).evaluate((e, y) => { const b = e.getBoundingClientRect(); scrollTo(0, scrollY + b.top + b.height / 2 - y); }, y); await R.jeda(300); };
let jamPasang = false;
const siap = async (R, url, o = {}, ms = 900) => {
  if (!jamPasang) { await R.page.context().addInitScript({ path: path.join(__dirname, 'A41-jam.js') }); jamPasang = true; }
  await R.page.evaluate(() => { for (const s of [localStorage, sessionStorage]) for (const k of Object.keys(s)) if (/mp[:_-]|kelolify:m|pick|scan|pack/i.test(k)) s.removeItem(k); }).catch(() => {});
  const D = await T(R.page, o); await R.buka(typeof url === 'function' ? url(D) : url); await R.jeda(ms); return D;
};
const krt = (nama) => ({ css: 'main li', t: new RegExp(`^${nama}`) }), c = (t, x = {}) => ({ t, ...x, dalam: krt('maya.putri') }), cd = (t, x = {}) => ({ t, ...x, dalam: krt('dewi_ayu88') });
const tab = (t) => ({ css: 'nav[aria-label] button', t: new RegExp(`^${t}`) }), tabMp = (t) => ({ css: 'main a', t: new RegExp(`^${t}`) });
const ISIAN = { css: 'input[placeholder^="Scan" i]', n: -1 }, ISI = { css: 'section', t: /^Isi pesanan/ }, LONCENG = { css: 'header button[aria-label*="otifikasi"]', n: -1 };
const terkirim = (R) => R.page.waitForFunction(() => !/menunggu terkirim|mengirim…/.test(document.body.innerText), null, { timeout: 12000 }).catch(() => console.log('  (belum terkirim)'));
const fokus = async (R) => (await R.el(ISIAN)).evaluate((e) => e.focus({ preventScroll: true }));
const scanDiam = async (R, kode) => { await fokus(R); await R.page.keyboard.type(kode); await R.page.keyboard.press('Enter'); await R.jeda(700); await terkirim(R); };
const panel = (D) => `${O}?buka=${D.oleh.maya.id}`, panelTt = (D) => `/admin/marketplace/tiktok?buka=${D.oleh.tt.id}`;
const BANNER = (t) => ({ t, naik: 1 });
const pilihan = async (R) => { await R.el(dl('Tolak')); await R.jeda(500); };
const jawabLembar = async (R) => { await siap(R, panel, { maya: 'minta' }); await R.ketuk(bt('Jawab Pembatalan', -1)); await pilihan(R); };

/** Layar kunci HP tiruan: `k` = kunci KABAR di A41-tiruan (null = belum ada notifikasi). */
const kunci = async (R, k, jam = '09.41', tgl = 'Sabtu, 2 Januari') => {
  if (R.page.url() !== 'about:blank') await R.page.goto('about:blank');
  await R.page.evaluate(([jam, tgl, kabar]) => {
    document.head.innerHTML = `<meta name="viewport" content="width=390"><style>*{box-sizing:border-box}body{margin:0;height:844px;overflow:hidden;background:linear-gradient(165deg,#27228F,#15124F);font-family:Inter,Roboto,sans-serif;color:#fff;text-align:center}
      time{display:block;padding-top:120px;font-size:84px;font-weight:600;line-height:1;letter-spacing:-2px}small{display:block;margin-top:12px;font-size:18px;font-weight:500;color:#ffffffd0}
      article{margin:52px 14px 0;background:#fff;color:#222126;border-radius:20px;padding:16px 16px 18px;text-align:left;box-shadow:0 10px 26px rgba(0,0,0,.28)}header{display:flex;align-items:center;gap:9px;font-size:13px;font-weight:600;color:#222126b0}
      header i{width:26px;height:26px;border-radius:7px;background:#27228F;display:grid;place-items:center}h1{font-size:17.5px;line-height:1.3;font-weight:800;margin:12px 0 5px}p{font-size:14.5px;line-height:1.45;margin:0;color:#222126d0}</style>`;
    document.body.innerHTML = `<time>${jam}</time><small>${tgl}</small>${kabar ? `<article><header><i><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/></svg></i>Admin Toko<span style="margin-left:auto;font-weight:500">sekarang</span></header><h1></h1><p></p></article>` : ''}`;
    if (kabar) { document.querySelector('h1').textContent = kabar[0]; document.querySelector('p').textContent = kabar[1]; }
  }, [jam, tgl, k && T.KABAR[k]]); await R.jeda(200);
};
const JUDUL = { css: 'h1' }, ISIKABAR = { css: 'p' };
const MENUNGGU = (t) => ({ css: 'main p, main h3, main div', t, n: -1 });

const s = {
  s01: async (R) => {
    await siap(R, O, { maya: 'jalan' }); await R.segmen('01'); await gu(R, krt('wati'), 430, 1, 'telanjur', 1500);
    await siap(R, (D) => `${RETUR}?cari=${D.oleh.dewi.sn}`); const GK = { t: 'Paket kembali (gagal kirim)' }; await keY(R, GK, 440); await di(R, 2, 0.05, 'Retur'); await so(R, GK, 2, 'menunggu', 'paket gagal kirim', 6);
    await siap(R, O, { maya: 'jalan' }); await di(R, 3, 0.05, 'Pesanan Marketplace'); await so(R, tab('Perlu Dikirim'), 3, 'sebelum', 'Perlu Dikirim', 2);
    await gu(R, c('Gamis Aruna'), 400, 4, -0.2, 700); await so(R, c('maya.putri'), 4, 0.6, 'maya.putri', 5, 'pesan'); await so(R, [c('Gamis Aruna'), c('Variasi: Navy, L')], 4, 'gamis', 'Gamis Aruna Navy', 5);
    await gu(R, c('Resi dicetak'), 440, 5, 0.05, 500); await so(R, c('Resi dicetak'), 5, 'dicetak', 'Resi dicetak', 5, 'dan'); await so(R, c('Belum dikemas'), 5, 'sedang', 'Belum dikemas', 5);
    await kunci(R, null); await di(R, 6, 0.05, 'layar HP'); await kunci(R, 'minta'); await di(R, 6, 'bunyi', 'notifikasi masuk', true); await so(R, JUDUL, 6, 'Pembeli', 'Pembeli minta batal', 6);
    await siap(R, O, { maya: 'minta', lonceng: ['minta'] }); await di(R, 7, 0.05, 'halaman admin'); await kl(R, LONCENG, 7, 'lonceng', 'lonceng', async () => { await R.el({ t: T.KABAR.minta[0] }); await R.jeda(900); });
    await so(R, { t: T.KABAR.minta[0] }, 7, 'admin', 'Pembeli minta batal', 5); await so(R, { css: 'header *', t: 'Notifikasi', n: -1 }, 8, 1.5, 'halaman Notifikasi', 4, 'klik'); await kl(R, { css: 'button,a', t: 'Pengaturan', n: -1 }, 8, 'Pengaturan', 'Pengaturan', async () => { await R.el({ t: 'Notifikasi HP (Push)' }); await R.jeda(700); });
    await kl(R, { css: 'button[role=switch][aria-label="Notifikasi HP"]' }, 8, 'HP', 'Notifikasi HP (Push)', () => R.jeda(300), { aksi: (h) => h.evaluate((e) => { e.className = e.className.replace('bg-zinc-300', 'bg-shopee'); e.firstElementChild.className = e.firstElementChild.className.replace('left-0.5', 'left-[22px]'); }) });
    await siap(R, O, { maya: 'minta' }); await keY(R, c('Pembeli minta batal'), 440); await di(R, 9, 0.05, 'pesanan Maya'); await so(R, c('Pembeli minta batal'), 9, 'Maya', 'Pembeli minta batal', 5);
  },
  s02: async (R) => {
    await siap(R, O, { maya: 'minta' }); await R.segmen('02'); await so(R, { t: 'Pesanan Marketplace' }, 10, 'Pesanan', 'Pesanan Marketplace', 4, 'Marketplace'); await kl(R, ISIAN, 10, 'kolom', 'kolom scan', () => R.jeda(200), { aksi: (h) => h.evaluate((e) => e.focus({ preventScroll: true })) });
    await R.ketik(T.NO.maya, { k: 10, w: 'scan#2', per: .02 }); await R.page.keyboard.press('Enter'); await R.el(ISI); await R.jeda(900); await di(R, 10, 'paketnya', 'pesanan Maya');
    await so(R, { t: 'Menunggu jawaban Anda', n: -1 }, 11, 'menanyakan', 'status terbaru', 5); await so(R, BANNER('Pembeli minta batal.'), 12, 'peringatan', 'peringatan kuning', 2); await so(R, bt('Selesai Dikemas', -1), 13, 'paket', 'Selesai Dikemas', 2);
  },
  s03: async (R) => {
    await siap(R, panel, { maya: 'minta' }); await R.segmen('03'); await so(R, { css: 'section', t: /^Pengiriman/ }, 14, 0.25, 'Pengiriman', 0, 'Pengiriman'); await kl(R, bt('Jawab Pembatalan', -1), 14, 'Jawab', 'Jawab Pembatalan', () => pilihan(R));
    await so(R, P(/^Alasan pembeli/), 15, 'alasan', 'alasan pembeli', 6); await so(R, [dl('Tolak'), dl('Terima')], 16, 'dua', 'Terima atau Tolak', 3);
    await R.ketuk(dl('Terima')); await R.jeda(500); await di(R, 17, 0.1, 'Terima pembatalan?', true); await so(R, P(/^Jawaban tidak bisa/), 17, 'jawabannya', 'jawaban tidak bisa diubah', 5);
    await R.ketuk(dl('Kembali')); await pilihan(R); await di(R, 18, 0.1, 'Pembeli minta batal', true); await so(R, P(/^Tanpa jawaban/), 18, 'Lewat', '24 jam', 5);
  },
  s04: async (R) => {
    await jawabLembar(R); await R.segmen('04'); await kl(R, dl('Terima'), 19, 'Terima', 'Terima', () => R.jeda(500)); await kl(R, dl('Terima Pembatalan'), 19, 'Pembatalan', 'Terima Pembatalan', async () => { await R.el({ t: 'Hasil jawaban' }); await R.jeda(500); });
    await so(R, P(/^Pembatalan diterima/), 20, 'membayar', 'Pembatalan diterima', 6);
    await siap(R, panel, { maya: 'batal' }); await di(R, 21, 0.05, 'pesanan batal'); await so(R, { t: /^Stoknya sudah kembali/ }, 21, 'otomatis', 'stoknya sudah kembali', 5); await so(R, { css: 'li', t: /ARN-NAVY-L/, dalam: ISI }, 22, 'kembalikan', 'Gamis Aruna', 3);
    await siap(R, panel, { maya: 'bongkar' }); await di(R, 23, 0.05, 'sudah dikemas'); await so(R, { t: /^Paketnya sudah dikemas, jadi/ }, 23, 'Selesai', 'stok belum kembali', 5); await R.teks(1500, 'body'); await so(R, tb(/Catat Manual$/, -1), 24, 'batalkan', 'Catat Manual', 3);
  },
  s05: async (R) => {
    await jawabLembar(R); await R.segmen('05'); await kl(R, dl('Tolak'), 25, 'Tolak', 'Tolak', () => R.jeda(500)); await kl(R, dl('Tolak Pembatalan'), 25, 'Pembatalan', 'Tolak Pembatalan', async () => { await R.el({ t: 'Hasil jawaban' }); await R.jeda(500); });
    await siap(R, panelTt, { tiktok: 'minta' }); await R.ketuk(bt('Jawab Pembatalan', -1)); await pilihan(R); await R.ketuk(dl('Tolak')); await R.jeda(600); await di(R, 26, 0.1, 'TikTok Shop'); await kl(R, { css: '[role=dialog] label', t: 'Barang sudah dikemas' }, 26, 'alasan', 'alasan menolak', () => R.jeda(300), { gerak: 'lebur' });
    await jawabLembar(R); await R.ketuk(dl('Tolak')); await R.jeda(600); await R.ketuk(dl('Tolak Pembatalan')); await R.el({ t: 'Hasil jawaban' }); await R.jeda(500); await di(R, 27, 0.05, 'pembatalan ditolak'); await so(R, P(/^Pembatalan ditolak/), 27, 'jalan', 'Pembatalan ditolak', 6);
    await kunci(R, null); await di(R, 28, 0.05, 'layar HP'); await kunci(R, 'lanjut'); await di(R, 28, 'notifikasi', 'notifikasi masuk', true); await so(R, JUDUL, 28, 'Tidak', 'Tidak jadi batal', 6);
    await siap(R, panel, { maya: 'jalan' }); await scanDiam(R, 'ARN-NAVY-L'); await di(R, 29, 0.05, 'pesanan Maya'); await kl(R, bt('Selesai Dikemas', -1), 29, 'selesaikan', 'Selesai Dikemas', async () => { await R.el(tb('Buka lagi'), 15000); await R.jeda(900); }); await so(R, { css: 'main div', t: /^Selesai dikemas/, n: 0 }, 29, 'serahkan', 'Selesai dikemas', 2);
  },
  s06: async (R) => {
    await siap(R, O, { maya: 'batal' }); await R.ketuk(tab('Pengembalian/Pembatalan')); await R.el(krt('maya')); await R.page.evaluate(() => scrollTo(0, 0)); await R.jeda(700); await keY(R, c('Gamis Aruna'), 430); await R.segmen('06'); await so(R, c('Dibatalkan'), 30, 'langsung', 'Dibatalkan', 5);
    await kunci(R, null); await di(R, 31, 0.05, 'layar HP'); await kunci(R, 'batal'); await di(R, 31, 'notifikasinya', 'notifikasi masuk', true); await so(R, JUDUL, 31, 'Pesanan', 'Pesanan batal', 6);
    await siap(R, O, { maya: 'batal' }); await di(R, 32, 0.0, 'Pesanan Marketplace'); await fokus(R); await R.ketik(T.NO.maya, { k: 32, w: 'di-scan', per: .02 }); await R.page.keyboard.press('Enter'); await R.el(ISI); await R.jeda(900); await di(R, 32, 'peringatannya', 'pesanan Maya'); const MERAH = BANNER('Pesanan dibatalkan pembeli. Jangan dikirim.'); await so(R, MERAH, 32, 'Pesanan', 'peringatan merah', 2);
    await siap(R, panelTt, { tiktok: 'batal' }); await di(R, 33, 0.05, 'TikTok Shop'); await so(R, BANNER('Pesanan dibatalkan. Jangan dikirim.'), 33, 'tulisannya', 'peringatan TikTok Shop', 2);
    await siap(R, KABAR, { lonceng: ['batal', 'lanjut', 'minta'] }); await di(R, 34, 0.05, 'Notifikasi'); await so(R, { t: T.KABAR.batal[1] }, 34, 'ambil', 'ambil lagi paketnya', 5);
    const D = await siap(R, panel, { maya: 'jalan' }); await scanDiam(R, 'ARN-NAVY-L'); await di(R, 35, 0.05, 'pesanan Maya'); await so(R, { css: 'li', t: /ARN-NAVY-L/, dalam: ISI }, 35, 'sekali', 'Gamis Aruna 1 dari 1', 3, 'waktu'); D.rute['orders/status'] = () => ({ live: { status: 'CANCELLED', cancelRequested: false } }); await R.jeda(11000); // jawaban status dipakai ulang 10 detik
    await kl(R, bt('Selesai Dikemas', -1), 35, 'Selesai', 'Selesai Dikemas', async () => { await R.el(MERAH); await R.jeda(900); }, diTempat); await so(R, MERAH, 36, 'baru', 'peringatan merah', 2);
    await siap(R, panel, { maya: 'jalan', langsung: null }); await di(R, 37, 0.05, 'belum bisa dicek'); await so(R, { t: /^Status terbaru dari Shopee belum bisa dicek/ }, 37, 'tulisan', 'belum bisa dicek', 6);
  },
  s07: async (R) => {
    const cen = async (ns) => { for (const n of ns) await R.ketuk({ css: 'input[type=checkbox]', dalam: krt(n) }); await R.page.evaluate(() => scrollTo(0, 0)); await R.jeda(400); };
    const EMPAT = [T.NO.maya, '261227RN10AB21', '261227WT40GH54', '261227SR20CD32'];
    const D = await siap(R, M, { tahap: 0, maya: 'jalan', atur: (x) => Object.assign(x.maya, { ship: 'bisa_diatur', sub: 'belum', status: 'READY_TO_SHIP', last: null, print: 0 }) }); const lama = D.rute['shipping/options'], m = D.oleh.maya, sr = D.oleh.sari;
    D.rute['shipping/options'] = (b) => ({ ...lama({ ...b, ids: b.ids.filter((x) => x !== m.id && x !== sr.id) }), skipped: [{ id: m.id, orderSn: m.sn, reason: 'minta_batal', note: null }, { id: sr.id, orderSn: sr.sn, reason: 'dibatalkan', note: null }] });
    await cen(EMPAT); await R.segmen('07'); await kl(R, bt(/^Atur Pengiriman/, -1), 38, 'Pengiriman', 'Atur Pengiriman', async () => { await R.el({ t: /pesanan dilewati$/ }); await R.jeda(600); }, diTempat); const LW = { t: /pesanan dilewati$/, naik: 1 }; await gu(R, LW, 480, 38, 1.4, 600); await so(R, LW, 38, 'minta', 'pesanan dilewati', 3);
    const E = await siap(R, `${M}?mode=dokumen`, { tahap: 2, maya: 'jalan' }); const lb = E.rute['shipping/label'], m2 = E.oleh.maya, s2 = E.oleh.sari; E.rute['shipping/label'] = (b) => ({ ...lb({ ...b, ids: b.ids.filter((x) => x !== m2.id && x !== s2.id) }), failed: [{ id: m2.id, orderSn: m2.sn, reason: 'minta_batal', note: null }, { id: s2.id, orderSn: s2.sn, reason: 'dibatalkan', note: null }] });
    if (!(await R.page.$('text=Status Cetak'))) await R.ketuk(tb(/^Buat Dokumen \(/)); await cen(EMPAT); await R.ketuk(bt(/^Buat Dokumen \(4\)$/, -1)); await R.el(dl('Buat Dokumen Terpilih')); await R.jeda(900); await R.ketuk(dl('Buat Dokumen Terpilih')); await R.el({ t: /pesanan dilewati$/ }); await R.jeda(900); await di(R, 39, 0.05, 'Cetak Resi'); await R.teks(1500, '[role=dialog]');
    await gu(R, LW, 480, 39, 0.3, 500); await so(R, LW, 39, 'sama', 'resi tidak dicetak', 3); const BK = { css: '[role=dialog] li', t: /2 pesanan/, n: 0 }; await gu(R, BK, 430, 40, 0, 450); await so(R, BK, 40, 'lain', 'pesanan lain', 3);
  },
  s08: async (R) => {
    await siap(R, O, {}); await R.ketuk(tab('Pengiriman Gagal')); await R.el(krt('dewi')); await R.jeda(700); await keY(R, cd('Gamis Aruna'), 430); await R.segmen('08'); await so(R, { ...tab('Pengiriman Gagal') }, 41, 'setelah', 'Pengiriman Gagal', 2).catch(() => {}); await so(R, cd('dewi_ayu88'), 42, 'paket', 'dewi_ayu88', 5, 'Dewi');
    await kunci(R, 'gagal'); await di(R, 42, 'Notifikasinya', 'notifikasi masuk'); await so(R, JUDUL, 42, 'Paket#2', 'Paket gagal kirim', 6);
    const cari = (D) => `${RETUR}?cari=${D.oleh.dewi.sn}`; await siap(R, cari); const KET = { t: /^Shopee membatalkan pesanan ini sesudah/ }; await keY(R, KET, 440); await di(R, 43, 0.05, 'Retur'); await so(R, KET, 43, 'karena', 'stok kembali saat diterima', 5);
    await siap(R, KABAR, { lonceng: ['gagal', 'batal', 'lanjut'] }); await di(R, 44, 0.05, 'Notifikasi'); await kl(R, { t: T.KABAR.gagal[0] }, 44, 'notifikasi', 'Paket gagal kirim', async () => { await R.el(tb('Terima Barang'), 20000); await R.jeda(1000); });
    await so(R, { css: 'main p, main div, main span', t: new RegExp(`^No\\. Pesanan ${T.NO.dewi}`), n: -1 }, 45, 'pesanan', 'pesanan Dewi', 4, 'Dewi'); await so(R, tabMp('Retur'), 45, 'tab', 'tab Retur', 0); const GK = { t: 'Paket kembali (gagal kirim)' }; await gu(R, GK, 420, 46, 0.1, 500); await so(R, GK, 46, 'Paket', 'paket gagal kirim', 6, 'kirim');
    await kl(R, tb('Terima Barang'), 46, 'Terima', 'Terima Barang', async () => { await R.el(tb('Semua barang kembali layak')); await R.jeda(800); }, diTempat);
    const LY = (a, b) => ({ css: `button[aria-label="${a} 1 pcs ${b}"]` }); await so(R, { css: 'p', t: /^ARN-NAVY-L · sisa/, naik: 1 }, 47, 'kondisinya', 'Gamis Aruna', 4, 'lalu'); await fokus(R); await R.ketik('ARN-NAVY-L', { k: 47, w: 'label', per: 0.02 }); await R.page.keyboard.press('Enter'); await R.jeda(700); await terkirim(R); await di(R, 47, 'SKU-nya', 'scan gamis Navy', true);
    await so(R, [LY('Kurangi', 'layak'), LY('Tambah', 'layak')], 48, 'masuk', 'Layak', 5, 'Layak'); await so(R, LY('Tambah', 'rusak'), 48, 'tambah', 'Rusak', 5);
    await kl(R, tb('Simpan Gagal Kirim'), 49, 'Kirim', 'Simpan Gagal Kirim', () => R.jeda(1500)); await R.teks(1200, 'body'); await R.foto('s08-akhir'); await so(R, { css: 'div', t: /^Gagal Kirim tersimpan|tersimpan/, n: -1 }, 49, 'layak', 'layak kembali ke stok', 4);
    await kunci(R, null, '09.41', 'Senin, 18 Januari'); await di(R, 50, 0.05, 'dua minggu kemudian'); await kunci(R, 'ingat', '09.41', 'Senin, 18 Januari'); await di(R, 50, 'belum', 'pengingat masuk', true); await so(R, JUDUL, 50, 'Kelolify', 'belum diterima', 6); await so(R, ISIKABAR, 51, 'belum', 'tanyakan ke kurir', 6);
  },
  s09: async (R) => {
    await siap(R, O, { maya: 'jalan', lonceng: ['lanjut', 'minta'] }); await R.segmen('09'); await so(R, tab('Perlu Dikirim'), 52, 'sebelum', 'Perlu Dikirim', 2); await so(R, LONCENG, 53, 'notifikasi', 'lonceng', 3, 'lonceng'); await so(R, ISIAN, 53, 'scan', 'kolom scan', 3);
    await siap(R, panel, { maya: 'minta' }); await di(R, 54, 0.05, 'kuning'); await so(R, BANNER('Pembeli minta batal.'), 54, 'tahan', 'kuning: tahan', 2, 'jawab'); await siap(R, panel, { maya: 'batal' }); await di(R, 54, 'Merah', 'merah', true); await so(R, BANNER('Pesanan dibatalkan pembeli. Jangan dikirim.'), 54, 'jangan', 'merah: jangan dikirim', 2);
    await siap(R, RETUR); await di(R, 55, 0.05, 'Retur'); await so(R, tabMp('Retur'), 55, 'terima', 'tab Retur', 0); await siap(R, O, { maya: 'jalan' }); await di(R, 56, 0.05, 'Pesanan Marketplace'); await so(R, tab('Perlu Dikirim'), 56, 'paket', 'Perlu Dikirim', 2);
  },
};
module.exports = s;
