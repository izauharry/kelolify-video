/**
 * Langkah rekam A35 (Penomoran Dokumen), dijalankan reel.cjs. `sNN` = potongan ke-NN (kalimat beruntun bertampilan layar); k = nomor kalimat, w = kata.
 * Setelan penomoran dan nomor PO/INV/KRM/TRX dari A35-tiruan.cjs, tidak pernah disimpan ke toko contoh. (*) = klik sekali jalan pada data khusus Nabila.
 */
const fs = require('fs'), path = require('path'), tiruan = require('./A35-tiruan.cjs');
const { NABILA, INV, KRM, TRX, RESI, RESI_LAYAR, nomor, catat } = tiruan, KEEP = `/admin/orders/keranjang/${NABILA}`, NOMOR = '/admin/settings/numbering';
const tb = (t, n = 0) => ({ t, naik: 'tombol', n }), kt = (t, n = 0) => ({ t, naik: 'kartu', n });
const lepas = (R) => R.page.evaluate(() => document.activeElement?.blur());
const so = (R, d, k, w, nama, tepi = 4, w2) => R.sorot(d, { k, w, nama, tepi, ...(w2 === undefined ? {} : { w2 }) });
const kl = (R, d, k, w, nama, muat, o = {}) => R.klik(d, { k, w, nama, ...(muat ? { muat } : {}), ...o });
const gu = (R, d, y, k, w = 0, ms = 600) => R.gulir(d, y, { k, w, ms });
const di = (R, k, w, label, tempat) => R.diam({ k, w, label, ...(tempat ? { tempat: true } : {}) });
const keY = async (R, d, y) => { await (await R.el(d)).evaluate((e, y) => { const b = e.getBoundingClientRect(); scrollTo(0, scrollY + b.top + b.height / 2 - y); }, y); await R.jeda(300); };
const ketikDi = async (R, d, v, k, w, w2, nama, per = 0.07, o = {}) => { await R.klik(d, { k, w, nama, aksi: (h) => h.evaluate((e) => { e.focus({ preventScroll: true }); e.select(); }) }); await R.ketik(v, { k, w: w2, per, ...o }); };
/** Sorot sebagian tulisan di dalam elemen `d` (mis. hanya 261227 di INV2612270001). */
const soTeks = async (R, d, sub, k, w, nama, w2, tepi = 3) => {
  const b = await (await R.el(d)).evaluate((e, sub) => { const t = document.createTreeWalker(e, NodeFilter.SHOW_TEXT); let isi = '', ns = []; while (t.nextNode()) { ns.push([isi.length, t.currentNode]); isi += t.currentNode.nodeValue; } const a = isi.indexOf(sub), z = a + sub.length; if (a < 0) return null; const di = (p) => ns.filter(([m]) => m <= p).at(-1), r = document.createRange(), x = di(a), y = di(z - 1); r.setStart(x[1], a - x[0]); r.setEnd(y[1], z - y[0]); const q = r.getBoundingClientRect(); return { x: q.x, y: q.y, w: q.width, h: q.height }; }, sub);
  if (!b) throw new Error(`tulisan ${sub} tidak ada`); R.tambah({ jenis: 'sorot', label: nama, nama, k, w, ...(w2 === undefined ? {} : { w2 }), kotak: { x: b.x - tepi, y: b.y - tepi, w: b.w + 2 * tepi, h: b.h + 2 * tepi } });
};
const siap = async (R, o = {}) => { if (!R.D) R.D = await tiruan(R.page); Object.assign(R.D, { atur: null, urut: [], ubah: null }, o); };

/** Daftar pilihan `<select>` digambar oleh HP-nya (tidak ikut terpotret): tiruan dengan isi yang sama (dari A34). */
const BOLEH = /./, opsi = (t) => ({ css: '#pilihan li', t: new RegExp(`^${t}`) });
const gambarPilihan = (s, pola) => {
  document.getElementById('pilihan')?.remove(); const e = document.createElement('div'), re = new RegExp(pola); e.id = 'pilihan'; window.__sel = s;
  e.innerHTML = `<style>#pilihan{position:fixed;inset:0;z-index:2147483647;background:rgba(0,0,0,.52);display:flex;align-items:center;justify-content:center;font-family:Inter,Roboto,sans-serif}#pilihan ul{list-style:none;margin:0;padding:10px 0;width:330px;background:#fff;border-radius:20px;color:#222126}
    #pilihan li{display:flex;align-items:center;gap:12px;padding:13px 20px;font-size:15px;line-height:1.35}#pilihan li.mati{opacity:.4}#pilihan li i{flex:none;width:18px;height:18px;border-radius:50%;border:2px solid #777}#pilihan li.ya i{border:6px solid #2F5BB7}#pilihan p{margin:0;padding:10px 20px 4px;font-size:12.5px;font-weight:700;color:#666}</style><ul></ul>`;
  const ul = e.querySelector('ul'); let g = null;
  for (const o of s.options) {
    if (!re.test(o.textContent.trim())) continue;
    if (o.parentElement.tagName === 'OPTGROUP' && o.parentElement !== g) { g = o.parentElement; const p = document.createElement('p'); p.textContent = g.label; ul.appendChild(p); }
    const li = document.createElement('li'); li.className = `${o.selected ? 'ya' : ''} ${o.disabled ? 'mati' : ''}`; li.dataset.v = o.value; li.innerHTML = '<i></i><span></span>'; li.querySelector('span').textContent = o.textContent.trim(); ul.appendChild(li);
  }
  document.body.appendChild(e);
};
const bukaPilihan = (R, d, o) => R.klik(d, { ...o, muat: { css: '#pilihan li' }, aksi: (h) => h.evaluate(new Function('s', 'pola', `(${gambarPilihan})(s, pola)`), BOLEH.source) });
const pilih = (R, t, o) => R.klik(opsi(t), { ...o, gerak: 'lebur', aksi: async (h) => { await h.evaluate((li) => { const s = window.__sel, v = li.dataset.v; document.getElementById('pilihan').remove(); Object.getOwnPropertyDescriptor(HTMLSelectElement.prototype, 'value').set.call(s, v); s.dispatchEvent(new Event('change', { bubbles: true })); }); await R.jeda(300); } });

// Halaman Penomoran Dokumen
const JUDUL = { order: 'No Pesanan / PO', invoice: 'Nomor Tagihan / Tagihan', shipment: 'Nomor Pengiriman', pos: 'Nomor Transaksi Kasir' };
const K = (j) => ({ css: 'article', t: new RegExp(`^${JUDUL[j]}`) }), dl = (j, d) => ({ ...d, dalam: K(j) });
const AKTIF = (j) => dl(j, { t: 'Aktif', naik: 'tombol' }), PREFIX = (j) => dl(j, { css: 'input.admin-input', n: 0 }), DIGIT = dl('invoice', { css: 'select', n: 0 }), TANGGAL = dl('invoice', { css: 'select', n: 1 });
const CONTOH = (j = 'invoice') => dl(j, { css: '.bg-shell p.text-shopee' }), LEMBAR = dl('invoice', { css: 'input.font-mono' }), OTOMATIS = dl('invoice', { t: /^Nomor urut reset otomatis/, css: 'label' }), KURUNG = dl('invoice', { css: 'label span span' });
const SIMPAN = { css: 'button', t: 'Simpan Pengaturan' }, RESET = dl('invoice', { css: 'button', t: 'Reset Nomor Urut' }), MULAI = { css: 'input[placeholder^="Kosongkan"]' }, KET = { css: 'article p', t: /^Contoh: prefix INV/ };
const atur = (invoice = {}, lain = false) => { const c = (prefix, o) => ({ enabled: true, prefix, dateFormat: 'YYMMDD', padding: 4, autoReset: true, template: '', ...o }), mati = (p) => c(p, { enabled: false }); return JSON.stringify({ order: lain ? c('PO') : mati('PO'), invoice: c('INV', invoice), shipment: lain ? c('KRM') : mati('SJ'), pos: lain ? c('TRX') : mati('TRX') }); };
const TAGIHAN_NABILA = `/admin/invoices/reseller/${NABILA}`, CARI_TAGIHAN = { css: 'main input[placeholder^="Cari nama"]' };
const buka = async (R, u, d) => { await R.buka(u); await R.el(d, 25000); await R.jeda(900); await R.tenang(); };
const penomoran = (R) => buka(R, NOMOR, SIMPAN);
const CARI_KEEP = { css: 'main input[placeholder^="Cari nama reseller"]' }, CARI_AKUN = { css: 'input[placeholder^="Cari menu"]' }, MENU = { css: 'main a', t: /^Penomoran Dokumen/ };

const KIRIM = '/admin/orders?tab=pengiriman&sub=', CARI_KIRIM = { css: 'main input[placeholder^="Cari nama, no. HP"]' }, tab = (t) => ({ css: 'main button, main a', t }), NOKIRIM = { css: 'main p, main div, main span', t: `No. Kirim: ${KRM}` };
/** Label pengiriman 10 × 10 asli dari tombol Cetak Alamat: isinya ditangkap (tanpa dialog cetak), lalu ditampilkan di layar abu. */
const label = async (R) => {
  await R.page.evaluate(() => { window.open = () => ({ document: { write: (h) => { window.__label = h; }, close() {} }, focus() {}, print() {} }); });
  await R.ketuk({ css: 'button', t: /^Cetak (Ulang )?Alamat/ }); await R.page.waitForFunction(() => window.__label, null, { timeout: 15000 }); const h = await R.page.evaluate(() => window.__label);
  await R.page.goto('about:blank'); await R.page.setContent(h.replace(/<script[\s\S]*?<\/script>/g, '')); await R.page.addStyleTag({ content: 'body{background:#e9e9ec!important;min-height:100vh}.label{background:#fff;width:366px!important;height:366px;max-width:none!important;margin:150px auto 0!important;padding:16px;box-shadow:0 6px 22px rgba(0,0,0,.18)}' });
  await R.page.evaluate(() => { const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT); while (w.nextNode()) w.currentNode.nodeValue = w.currentNode.nodeValue.replace(/\b(08\d\d)\d{5,}\b/g, '$1•••••••').replace(/Jl\. Melati No\. 5/g, 'Jl. ••••••'); }); await R.jeda(500);
};

/** Akun Nabila (sisi pembeli) di konteks peramban terpisah, lewat "Login sebagai Pelanggan" di luar kamera, supaya sesi admin tidak terganggu. */
const pembeli = async (R, tulis = false) => {
  R.D.tulis = true; const u = await R.page.evaluate(async (id) => (await (await fetch(`/api/admin/customers/${id}/impersonate`, { method: 'POST' })).json()).url, NABILA); R.D.tulis = tulis; if (!u) throw new Error('tautan Login sebagai Pelanggan gagal');
  const c = await R.page.context().browser().newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 3, isMobile: true, hasTouch: true, locale: 'id-ID', timezoneId: 'Asia/Jakarta' }), admin = R.page, p = await c.newPage();
  for (const f of ['reel-halaman.js', 'A35-samarkan.js']) await c.addInitScript({ path: path.join(__dirname, f) }); await p.goto(u, { waitUntil: 'load' }); await p.waitForTimeout(3500); await tiruan(p); return { p, balik: async () => { R.page = admin; await R.pindah(admin); await c.close(); } };
};

const lapis = (R, html) => R.page.evaluate((h) => { document.getElementById('lapis')?.remove(); if (!h) return; const d = document.createElement('div'); d.id = 'lapis'; d.style.cssText = 'position:fixed;inset:0;z-index:2147483600;font-family:Inter,Roboto,sans-serif'; d.innerHTML = h; document.body.appendChild(d); }, html);
const aman = (x) => x.replace(/[&<>]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' })[c]).replace(/\*([^*\n]+)\*/g, '<b>$1</b>').replace(/ ?\p{Extended_Pictographic}\uFE0F?/gu, '').trim();
const TANYA = 'Kak, paketku yang ini sampai mana, ya?', SS = () => 'data:image/png;base64,' + fs.readFileSync(path.join(process.env.REEL, 'ss-nabila.png')).toString('base64');
/** Chat WhatsApp gambaran sendiri (tidak ada pesan yang dikirim): pesan Nabila, lalu screenshot-nya, lalu balasan buatan aplikasi. */
const chat = async (R, { gambar, balas } = {}) => {
  const masuk = 'background:#fff;border-radius:4px 14px 14px 14px;color:#222126;box-shadow:0 1px 1px rgba(0,0,0,.12)';
  await lapis(R, `<div style="position:absolute;inset:0;background:#ECE7DF"></div><div style="position:absolute;left:0;right:0;top:0;height:92px;background:#fff;display:flex;align-items:flex-end;padding:0 18px 14px;gap:12px;box-shadow:0 1px 2px rgba(0,0,0,.12);color:#222126;z-index:2"><span style="font-size:22px;padding:4px 6px">←</span><span style="width:36px;height:36px;border-radius:50%;background:#27228F;color:#fff;display:grid;place-items:center;font-weight:700">N</span><b style="font-size:17px;padding-bottom:7px">Nabila</b></div>
    <div style="position:absolute;left:12px;right:12px;top:${balas ? 'auto' : '150px'};${balas ? 'bottom:120px' : ''};display:flex;flex-direction:column;gap:10px;align-items:flex-start"><div id="masuk" style="${masuk};max-width:300px;padding:12px 14px;font-size:16px;line-height:1.42">${TANYA}</div>
    ${gambar ? `<div id="kiriman" style="${masuk};padding:5px"><div style="width:230px;height:${balas ? 150 : 300}px;border-radius:4px 10px 10px 10px;overflow:hidden"><img src="${SS()}" style="width:100%;display:block"></div></div>` : ''}
    ${balas ? `<div id="gelembung" style="align-self:flex-end;width:322px;box-sizing:border-box;background:#D9F5CF;border-radius:14px 4px 14px 14px;padding:12px 14px;font-size:14px;line-height:1.42;color:#222126;white-space:pre-wrap;overflow-wrap:anywhere;box-shadow:0 1px 1px rgba(0,0,0,.12)">${aman(balas)}</div>` : ''}</div>`);
  await R.page.evaluate(() => Promise.all([...document.querySelectorAll('#lapis img')].map((i) => i.decode()))); await R.jeda(300);
};

/** Screenshot dibuka penuh di WhatsApp; daerah `#no` (nomor) dan `#st` (status) untuk disorot. */
const lihatSS = async (R) => { await lapis(R, `<div style="position:absolute;inset:0;background:#111"></div><div style="position:absolute;left:0;right:0;top:0;height:74px;color:#fff;display:flex;align-items:flex-end;gap:12px;padding:0 18px 12px;font-size:17px;font-weight:600"><span style="font-size:22px">←</span>Nabila</div><div style="position:absolute;left:21px;top:82px;width:348px"><img src="${SS()}" style="width:100%;display:block"><i id="no" style="position:absolute;left:7%;top:10.9%;width:44%;height:6.2%"></i><i id="st" style="position:absolute;left:78%;top:10.7%;width:14.2%;height:2.6%"></i></div>`); await R.page.evaluate(() => document.querySelector('#lapis img').decode()); await R.jeda(300); };

module.exports = {
  s01: async (R) => { // k9-15
    await siap(R); await penomoran(R); await R.segmen('01');
    await so(R, { css: 'h1', t: 'Penomoran Dokumen' }, 9, 'satu', 'satu halaman', 5);
    await buka(R, '/admin/orders', CARI_KEEP); await di(R, 10, 0.05, 'halaman admin'); await kl(R, R.nav('Akun'), 10, 'Akun,', 'menu Akun', async () => { await R.el(CARI_AKUN, 20000); await R.jeda(1200); });
    await gu(R, MENU, 430, 10, 'geser', 1100); await kl(R, MENU, 11, 'Penomoran', 'Penomoran Dokumen', async () => { await R.el(SIMPAN, 25000); await R.jeda(600); });
    await buka(R, '/admin/account', CARI_AKUN); await di(R, 12, 0.1, 'menu Akun'); await kl(R, CARI_AKUN, 12, 'Ketik', 'kotak cari'); await R.ketik('penomoran', { k: 12, w: '"penomoran"', per: 0.08 }); await R.jeda(600); await so(R, MENU, 12, 'cari.', 'Penomoran Dokumen', 2);
    await penomoran(R); await di(R, 13, 0.05, 'Penomoran Dokumen'); await gu(R, K('order'), 260, 13, 0.35, 500);
    for (const [j, w] of [['order', 'pesanan,'], ['invoice', 'tagihan,'], ['shipment', 'pengiriman,'], ['pos', 'kasir.']]) await so(R, dl(j, { css: 'h3' }), 13, w, JUDUL[j], 5, w);
    await so(R, AKTIF('invoice'), 14, 'Aktif', 'Aktif', 5, 'dicentang,'); await so(R, dl('invoice', { t: /^Tanpa setelan/ }), 14, 'nomornya', 'nomor bawaan', 5);
    await so(R, K('order'), 15, 'satu', 'satu per satu', 0);
  },
  s02: async (R) => { // k19-24
    await siap(R); await penomoran(R); await keY(R, K('order'), 330); await R.segmen('02');
    await so(R, dl('order', { css: 'h3' }), 19, 'bernama', 'No Pesanan / PO', 5); await soTeks(R, dl('order', { t: /^Tanpa setelan/ }), 'PO-XXXXXXXXXX', 20, 'PO,', 'depannya PO', 'PO,'); await so(R, dl('order', { t: /^Kode pesanan/ }), 20, 'ready', 'semua pesanan', 5);
    await kl(R, R.nav('Keep & Kirim'), 21, 'Keep', 'Keep & Kirim', async () => { await R.el(CARI_KEEP, 25000); await R.jeda(1500); });
    await kl(R, CARI_KEEP, 21, 'ketik', 'kotak cari'); await R.ketik('Nabila', { k: 21, w: 'Nabila.', per: 0.08, tunggu: true }); await R.jeda(900);
    await kl(R, kt(/^Nabila$/), 22, 'kartunya.', 'kartu Nabila', async () => { await R.el('Gamis Navy', 25000); await R.jeda(1200); });
    await so(R, { t: 'PO2612270002' }, 22, 'Nomor', 'nomor pesanan', 5, 'pesanan'); await so(R, { t: 'PO2612270001' }, 22, 'di', 'nomor pesanan', 5);
    await buka(R, '/admin/orders', CARI_KEEP); await di(R, 23, 0.05, 'daftar Keep'); await so(R, CARI_KEEP, 23, 'diketik', 'kotak cari Keep', 3);
    await (await R.el(CARI_KEEP)).tap(); await R.ketik('Nabila', { k: 24, w: 'carinya', per: 0.08, tunggu: true }); await so(R, CARI_KEEP, 24, 'nama', 'nama pelanggan', 3);
  },
  s07: async (R) => { // k63-70
    await siap(R); await penomoran(R); await R.segmen('07'); await so(R, { css: 'h1', t: 'Penomoran Dokumen' }, 63, 'Penomoran', 'Penomoran Dokumen', 5, 'Dokumen.');
    await gu(R, K('invoice'), 300, 63, 1.35, 450); await so(R, dl('invoice', { css: 'h3' }), 63, 'Nomor', 'Nomor Tagihan', 5, 'Tagihan,'); await kl(R, AKTIF('invoice'), 63, 'Aktif.', 'Aktif');
    await so(R, dl('invoice', { t: 'Prefix (huruf)', naik: 1 }), 64, 'Prefix', 'Prefix', 3, 'depannya.'); await so(R, PREFIX('invoice'), 64, 'terisi', 'INV', 3);
    await bukaPilihan(R, DIGIT, { k: 65, w: 'urut,', nama: 'Panjang nomor urut' }); await pilih(R, '4 digit', { k: 65, w: 'digit.', nama: '4 digit' });
    await soTeks(R, CONTOH(), '0001', 66, 'pertama', 'tagihan pertama');
    await bukaPilihan(R, TANGGAL, { k: 67, w: 'tanggal,', nama: 'Komponen tanggal' }); await pilih(R, 'Tahun\\+Bulan\\+Tanggal', { k: 67, w: 'Tahun+Bulan+Tanggal.', nama: 'Tahun+Bulan+Tanggal' });
    await so(R, dl('invoice', { css: '.bg-shell', t: /^Contoh nomor/ }), 68, 'terlihat', 'Contoh nomor berikutnya', 2);
    await soTeks(R, CONTOH(), 'INV', 69, 'INV,', 'INV', 'INV,'); await soTeks(R, CONTOH(), '261227', 69, '27', '27 Desember 2026', '2026,'); await soTeks(R, CONTOH(), '0001', 69, 'urutan', 'urutan pertama');
    await bukaPilihan(R, TANGGAL, { k: 70, w: 'kepanjangan?', nama: 'Komponen tanggal' }); await pilih(R, 'Tanpa tanggal', { k: 70, w: 'tanggal.', nama: 'Tanpa tanggal' });
  },
  s08: async (R) => { // k72-78
    await siap(R, { atur: atur() }); await penomoran(R); await keY(R, K('shipment'), 360); await R.segmen('08');
    await kl(R, AKTIF('pos'), 72, 0.9, 'Aktif di kartu kasir'); await kl(R, AKTIF('shipment'), 72, 1.85, 'Aktif di kartu pengiriman'); await gu(R, K('order'), 300, 72, 1.98, 550); await kl(R, AKTIF('order'), 72, 2.95, 'Aktif di kartu pesanan');
    await so(R, PREFIX('order'), 73, 'PO,', 'PO', 3, 'PO,'); await gu(R, PREFIX('pos'), 380, 73, 1.75, 650); await so(R, PREFIX('pos'), 73, 'TRX.', 'TRX', 3);
    await gu(R, PREFIX('shipment'), 330, 74, 0, 500); await so(R, PREFIX('shipment'), 74, 'terisi', 'SJ', 3);
    await ketikDi(R, PREFIX('shipment'), 'KRM', 75, 'ganti.', 'KRM,', 'ganti huruf depan', 0.15); await soTeks(R, CONTOH('shipment'), 'KRM', 75, 'supaya', 'KRM'); await lepas(R);
    await gu(R, SIMPAN, 560, 76, 0, 700); await kl(R, SIMPAN, 76, 'Simpan', 'Simpan Pengaturan', async () => { await R.jeda(900); });
    await gu(R, 0, 0, 77, 0, 600); await soTeks(R, KET, 'Berlaku hanya untuk dokumen BARU', 77, 'berlaku', 'dokumen baru'); await soTeks(R, KET, 'nomor lama tidak berubah', 78, 'lama', 'nomor lama tetap');
  },
  s09: async (R) => { // k81-84
    await siap(R, { atur: atur() }); await penomoran(R); await keY(R, dl('invoice', { t: /^Format kustom/ }), 400); await R.segmen('09');
    await so(R, OTOMATIS, 81, 'otomatis', 'reset otomatis', 4, 'kalau'); await bukaPilihan(R, TANGGAL, { k: 81, w: 'tanggal.', nama: 'Komponen tanggal' }); await pilih(R, 'Tahun\\+Bulan —', { k: 82, w: 'Tahun+Bulan,', nama: 'Tahun+Bulan' });
    await so(R, KURUNG, 82, 'mulai', 'reset tiap bulan', 4, 'ganti'); await bukaPilihan(R, TANGGAL, { k: 82, w: 'bulan.', nama: 'Komponen tanggal' }); await pilih(R, 'Tahun\\+Bulan\\+Tanggal', { k: 83, w: 'tanggal,', nama: 'Tahun+Bulan+Tanggal' });
    await so(R, KURUNG, 83, 'mulai', 'reset tiap hari', 4); await kl(R, OTOMATIS, 84, 'centang', 'hapus centang'); await so(R, KURUNG, 84, 'otomatisnya.', 'berjalan terus', 4);
  },
  s10: async (R) => { // k87-92
    await siap(R, { atur: atur() }); await penomoran(R); await keY(R, dl('invoice', { t: /^Format kustom/ }), 400); await R.segmen('10');
    await bukaPilihan(R, TANGGAL, { k: 87, w: 0.15, nama: 'Komponen tanggal' }); await pilih(R, 'Tanpa tanggal', { k: 87, w: 1.15, nama: 'Tanpa tanggal' });
    await gu(R, SIMPAN, 560, 87, 1.3, 500); await kl(R, SIMPAN, 87, 'Pengaturan', 'Simpan Pengaturan', async () => { await R.jeda(900); });
    await gu(R, RESET, 380, 88, 0, 700); await kl(R, RESET, 88, 'Reset', 'Reset Nomor Urut'); await ketikDi(R, MULAI, '500', 89, 0.15, '500,', 'mulai dari', 0.12); await lepas(R);
    await kl(R, { css: 'button', t: 'Ya, Reset Sekarang' }, 89, 'Reset', 'Ya, Reset Sekarang', async () => { await R.jeda(900); }); await soTeks(R, CONTOH(), (await (await R.el(CONTOH())).innerText()).trim(), 90, 'berikutnya', 'nomor berikutnya 501');
    await kl(R, RESET, 91, 0.75, 'Reset Nomor Urut'); await so(R, MULAI, 91, 'kolomnya', 'kolom kosong', 3); await so(R, RESET, 92, 'Tombol', 'Reset Nomor Urut', 3);
  },
  s11: async (R) => { // k94-97
    await siap(R, { atur: atur() }); await penomoran(R); await keY(R, dl('invoice', { t: /^Format kustom/ }), 330); await R.segmen('11');
    await kl(R, dl('invoice', { css: 'button', t: 'Pakai format bulan Romawi' }), 94, 'format', 'Pakai format bulan Romawi'); await so(R, LEMBAR, 94, 'Susunannya', 'susunan nomor', 3);
    for (const [t, w, w2] of [['0001', 'nomor', 'urut,'], ['INV', 'INV,', 'INV,'], ['XII', 'bulan,', 'bulan,'], ['2026', 'tahun.', -0.05]]) await soTeks(R, CONTOH(), t, 95, w, t, w2);
    await soTeks(R, CONTOH(), 'XII', 96, 'ditulis', 'XII'); await R.klik(LEMBAR, { k: 97, w: 'kolomnya,', nama: 'kosongkan', aksi: async (h) => { await h.evaluate((e) => { e.focus({ preventScroll: true }); e.select(); }); await R.page.keyboard.press('Backspace'); } }); await lepas(R); await so(R, CONTOH(), 97, 'kembali', 'kembali seperti tadi', 4);
  },
  /** Bagian Tagihan sebelum lunas (k28-33). Tagihan DP dan Ongkir di k28-29 = tiruan, supaya tiga jenis nomor terlihat berdampingan. */
  s03: async (R) => {
    const ganda = (t, j) => { if (t !== 'invoices' || !Array.isArray(j)) return; const x = j.find((y) => y.invoice_no === nomor().inv && y.invoice_lines); if (!x) return; const k = (kind, no, amt, z) => ({ ...structuredClone(x), id: x.id.slice(0, -1) + z, kind, invoice_no: no, invoice_code: `INV261227000${z}`, invoice_lines: [{ ...structuredClone(x.invoice_lines[0]), id: x.id.slice(0, -1) + z, kind, amount: amt, order_item_id: null }] }); return [...j, k('dp', 900002, 50000, '2'), k('ongkir', 900003, 18000, '3')]; };
    const NO = (n) => ({ css: 'h2,h3,p,span', t: new RegExp(`^Tagihan (Barang|DP|Ongkir) INV261227000${n}$`) });
    await siap(R, { ubah: ganda }); await R.buka(TAGIHAN_NABILA); await R.ketuk({ css: 'main button', t: 'Semua' }); await R.el(NO(3)); await keY(R, NO(1), 330); await R.segmen('03');
    await so(R, NO(1), 28, 'judul', 'nomor di judul tagihan', 4); await gu(R, NO(1), 230, 29, -0.35, 350); await so(R, NO(1), 29, 'Tagihan', 'Tagihan Barang', 4, 'Barang,'); await so(R, NO(2), 29, 'Tagihan#2', 'Tagihan DP', 4, 'DP,'); await so(R, NO(3), 29, 'Tagihan#3', 'Tagihan Ongkir', 4);
    R.D.ubah = null; await kl(R, R.nav('Tagihan'), 30, 'Tagihan,', 'menu Tagihan', async () => { await R.el(CARI_TAGIHAN, 25000); await R.jeda(2500); });
    await kl(R, CARI_TAGIHAN, 30, 'ketik', 'kotak cari'); await R.ketik(INV, { k: 30, w: 'nomornya.', per: 0.05 }); await R.jeda(2000); await R.el({ t: `Tagihan Barang ${INV}` }); await di(R, 31, 0.15, 'hasil cari', 1);
    const kartu = { css: 'main a, main div, main button', t: /^Nabila Customer admin/, naik: 'kartu' }; await so(R, kartu, 31, 'kartu', 'kartu Nabila', 2);
    await kl(R, kartu, 32, 'kartunya,', 'kartu Nabila', async () => { await R.el(NO(1), 25000); await R.jeda(1200); }); await so(R, NO(1), 32, 'ada', 'tagihannya di dalam', 4);
  },
  s03b: async (R) => { // k33, lanjutan
    await siap(R); await buka(R, '/admin/invoices', CARI_TAGIHAN); await R.jeda(1500); await R.segmen('03', true); R.potong(14); await di(R, 33, 0.05, 'daftar Tagihan'); await kl(R, { css: 'main button', t: /^Semua Orderan/ }, 33, 'Semua', 'Semua Orderan', async () => { await R.jeda(3000); }); await so(R, { css: 'main button', t: /^Semua Orderan/ }, 33, 'siapa', 'Semua Orderan', 3);
  },
  s03c: async (R) => { // k34-36, sesudah tagihannya lunas
    const HASIL = { css: 'main a', t: /^Tagihan Barang INV/ };
    await siap(R); await buka(R, '/admin/invoices', CARI_TAGIHAN); await R.ketuk({ css: 'main button', t: 'Semua Orderan' }); await R.jeda(1500); await R.segmen('03', true); R.potong(17);
    await kl(R, CARI_TAGIHAN, 35, 'Ketik', 'kotak cari'); await R.ketik(INV, { k: 35, w: 'nomornya', per: 0.055 }); await R.jeda(2000); await R.el(HASIL, 25000); await di(R, 35, 'sini,', 'hasil cari', 1);
    await kl(R, HASIL, 35, 'klik', 'tagihannya', async () => { await R.el({ t: 'Rincian' }, 25000).catch(() => {}); await R.jeda(1500); });
    await so(R, { css: 'main p, main span', t: /^Dibuat 27 Des/ }, 36, 'bulan', 'tanggal tagihan', 4);
  },
  s04: async (R) => { // k41-46, paket Nabila masih Dikemas
    await siap(R); await buka(R, KIRIM + 'dikemas', NOKIRIM); await keY(R, NOKIRIM, 430); await R.segmen('04');
    await so(R, NOKIRIM, 41, 'No.', 'No. Kirim', 5);
    await buka(R, '/admin/invoices', CARI_TAGIHAN); await di(R, 42, 0.05, 'halaman admin'); await kl(R, R.nav('Keep & Kirim'), 42, 'Keep', 'menu Keep & Kirim', async () => { await R.el(CARI_KEEP, 25000); await R.jeda(900); }); await kl(R, tab('Pengiriman'), 42, 'Pengiriman.', 'Pengiriman', async () => { await R.el(CARI_KIRIM, 25000); await R.jeda(1200); });
    const semua = tab('Semua Orderan'); await R.ketuk(semua); await R.el(NOKIRIM, 20000); await R.jeda(700); await gu(R, NOKIRIM, 430, 43, 0, 500); await so(R, NOKIRIM, 43, 'kartu', 'No. Kirim di kartu', 5);
    await buka(R, `/admin/orders/pengiriman/${nomor().krm}`, { css: 'button', t: /^Cetak (Ulang )?Alamat/ }); await label(R); await di(R, 43, 'label.', 'label pengiriman', 1); await R.foto('label'); await R.teks(500);
    await buka(R, KIRIM + 'dikemas', NOKIRIM); await di(R, 44, 0.05, 'Pengiriman', 1); await kl(R, CARI_KIRIM, 44, 'mencarinya?', 'kotak cari'); await R.ketik(KRM, { k: 44, w: 'nomor', per: 0.06 }); await R.jeda(3000); await di(R, 44, 'cari.', 'hasil cari', 1);
    for (const [t, w] of [['Dikemas', 'paketnya'], ['Siap Kirim', 'sedang'], ['Sedang Dikirim', 'bagian']]) await so(R, tab(t), 45, w, t, 4);
  },
  s04b: async (R) => { // k46, sambungan s04
    await siap(R); await buka(R, KIRIM + 'dikemas', NOKIRIM); await R.ketuk(CARI_KIRIM); await R.page.keyboard.type(KRM); await R.jeda(2500); await R.segmen('04', true); R.potong(16);
    await kl(R, tab('Siap Kirim'), 46, 'Siap', 'Siap Kirim', async () => { await R.el('Ditemukan di kolom lain', 25000); await R.jeda(800); }); await so(R, { t: KRM, naik: 'kartu', n: -1 }, 46, 'Dikemas', 'paket di kolom lain', 2);
  },
  s03d: async (R) => { // k37, akun Nabila
    await siap(R); const N = await pembeli(R); await R.segmen('03', true); R.potong(22); await R.pindah(N.p);
    try { const T = { css: 'main p, main h3, main span, main a', t: new RegExp(`^Tagihan Barang.*${INV}`) }; await buka(R, '/tagihan', tb('Sudah Lunas')); await R.ketuk(tb('Sudah Lunas')); await R.el(T, 20000); await R.jeda(900); await di(R, 37, 0.05, 'akun Nabila', 1); await soTeks(R, T, `Tagihan Barang ${INV}`, 37, 'nomor', 'nomor yang sama', undefined, 4); await R.teks(500); } finally { await N.balik(); }
  },
  s05: async (R) => { // k49-50, lalu (*) paket Nabila dikirim: hanya sekali
    const KRMT = { css: 'button', t: 'Input Resi & Kirim' }, KOLOM = { css: 'input[placeholder^="Masukkan nomor resi"]' };
    await siap(R); await penomoran(R); await R.segmen('05'); await gu(R, K('order'), 260, 49, 0.35, 500); for (const [j, w] of [['order', 'resi'], ['invoice', 'tidak'], ['shipment', 'di'], ['pos', 'Dokumen.']]) await so(R, dl(j, { css: 'h3' }), 49, w, JUDUL[j], 5, w);
    await buka(R, `/admin/orders/pengiriman/${nomor().krm}`, KRMT); await di(R, 50, 0.05, 'Detail Pengiriman', 1); await gu(R, KRMT, 560, 50, 0.4, 900); await kl(R, KRMT, 50, 'Input', 'Input Resi & Kirim', async () => { await R.el(KOLOM, 15000); await R.jeda(800); });
    await (await R.el(KOLOM)).fill(RESI_LAYAR); await lepas(R); await R.jeda(400); await di(R, 50, 'Kirim.', 'nomor resi terisi', 1); await R.foto('resi'); await R.teks(3000);
  },
  s05kirim: async (R) => { // (*) menyimpan resi, sekali jalan, sheet dari s05 masih terbuka
    const KOLOM = { css: 'input[placeholder^="Masukkan nomor resi"]' }; R.D ??= await tiruan(R.page); await (await R.el(KOLOM)).fill(RESI); await lepas(R); R.D.tulis = true; await R.ketuk({ css: 'button', t: 'Kirim Sekarang' }); await R.jeda(4000); await R.foto('kirim'); await R.teks(500); R.D.tulis = false;
  },
  s05b: async (R) => { // k51-52, sesudah paketnya dikirim
    await siap(R); await buka(R, KIRIM + 'dikemas', CARI_KIRIM); await R.jeda(1500); await R.segmen('05', true); R.potong(11); await di(R, 51, 0.05, 'Pengiriman', 1);
    await kl(R, tab('Sedang Dikirim'), 51, 'Sedang', 'Sedang Dikirim', async () => { await R.el(NOKIRIM, 20000); await R.jeda(700); }); await kl(R, CARI_KIRIM, 51, 'ketik', 'kotak cari'); await R.ketik(RESI_LAYAR, { k: 51, w: 'nomor', per: 0.07 }); await R.jeda(2500); await di(R, 52, 0, 'hasil cari', 1);
    await R.teks(1500, 'main'); await so(R, { css: 'main p, main span, main div', t: 'Nabila', n: 0 }, 52, 'Nabila', 'paket Nabila', 5);
  },
  ss: async (R) => { // layar akun Nabila yang dikirim sebagai screenshot
    await siap(R); const N = await pembeli(R); await R.pindah(N.p); try { await buka(R, `/orders/pengiriman/${nomor().krm}`, { t: /^nomor pengiriman$/i }); await R.jeda(1000); await R.foto('ss-nabila'); await R.teks(900); } finally { await N.balik(); }
  },
  s12: async (R) => { // k103-113, simulasi: Nabila chat membawa screenshot (ss dulu)
    const RESI_ = { css: 'main span, main p, main a', t: RESI_LAYAR }, KABARI = { css: 'button', t: 'Kabari Resi ke WhatsApp' }, BUKA = tb('Detail');
    await siap(R); await buka(R, '/admin/account', CARI_AKUN); await chat(R); await R.segmen('12');
    await so(R, { css: '#masuk' }, 103, '"Kak,', 'chat Nabila', 0); await chat(R, { gambar: true }); await di(R, 104, 'mengirim', 'screenshot masuk', 1); await kl(R, { css: '#kiriman' }, 104, 'akunnya.', 'screenshot', async () => { await lihatSS(R); });
    await so(R, { css: '#no' }, 105, 'Nomor', 'Nomor Pengiriman', 4); await so(R, { css: '#st' }, 106, 'status', 'Dikirim', 4);
    await buka(R, KIRIM + 'dikemas', CARI_KIRIM); await R.jeda(1500); await di(R, 107, 'Pengiriman,', 'Pengiriman', 1); await kl(R, tab('Sedang Dikirim'), 107, 'Sedang', 'Sedang Dikirim', async () => { await R.el(NOKIRIM, 20000); await R.jeda(700); });
    await kl(R, CARI_KIRIM, 108, 'Ketik', 'kotak cari'); await R.ketik(KRM, { k: 108, w: 'nomornya', per: 0.09 }); await R.jeda(2500); await so(R, { css: 'main h3, main p, main span', t: '1 hasil pencarian' }, 109, 'satu', 'satu hasil', 5); await soTeks(R, { css: 'main p, main span, main div', t: 'Nabila', n: 0 }, 'Nabila', 109, 'namanya,', 'nama Nabila', undefined, 5);
    await R.page.evaluate(() => scrollTo(0, 0)); await gu(R, BUKA, 560, 110, 0, 250); await kl(R, BUKA, 110, 'Klik', 'Detail', async () => { await R.el(KABARI, 25000); await R.jeda(900); });
  },
  s12b: async (R) => { // k110-113
    const RESI_ = { css: 'main span, main p, main a', t: RESI_LAYAR }, KABARI = { css: 'button', t: 'Kabari Resi ke WhatsApp' };
    await siap(R); await buka(R, `/admin/orders/pengiriman/${nomor().krm}`, KABARI); await R.segmen('12', true); R.potong(R.butir().findIndex((b) => b.jenis === 'klik' && b.k === 110) + 2);
    await so(R, { t: /^Isi Paket · 2 item/ }, 110, 'Isi', 'Isi Paket', 6); await gu(R, RESI_, 430, 110, 'dan', 700); await so(R, RESI_, 110, 'resinya', 'nomor resi', 6); await gu(R, KABARI, 560, 111, 0, 400);
    await R.page.evaluate(() => { window.open = (u) => { window.__wa = u; return null; }; }); await kl(R, KABARI, 111, 'Kabari', 'Kabari Resi ke WhatsApp', async () => { await R.page.waitForFunction(() => window.__wa); const t = new URL(await R.page.evaluate(() => window.__wa)).searchParams.get('text'); console.log(t); await chat(R, { gambar: true, balas: t }); }); await so(R, { css: '#gelembung' }, 111, 'membalas', 'balasan', 0);
    await buka(R, KIRIM + 'dikirim', NOKIRIM); await di(R, 112, 0.05, 'Pengiriman', 1); await kl(R, R.nav('Tagihan'), 112, 'menu', 'menu Tagihan', async () => { await R.el(CARI_TAGIHAN, 40000); await R.jeda(1000); }, { }); await so(R, CARI_TAGIHAN, 112, 'Tagihan.', 'kotak cari', 3);
    await buka(R, '/admin/account', CARI_AKUN); await lihatSS(R); await di(R, 113, 0.05, 'screenshot', 1); await R.page.evaluate(() => { const e = document.querySelector('#no').cloneNode(); e.id = 'huruf'; Object.assign(e.style, { left: '7.6%', top: '13.8%', width: '10.8%', height: '2.8%' }); document.querySelector('#no').after(e); }); await so(R, { css: '#huruf' }, 113, 'huruf', 'huruf depan KRM', 4);
    await lapis(R, ''); await R.jeda(300); await di(R, 113, 'buka', 'menu admin', 1); await so(R, R.nav('Keep & Kirim'), 113, 'menunya.', 'Keep & Kirim', 2);
  },
  s06: async (R) => { // k55-59, struk kasir
    const KS = { css: 'main a', t: /^Kasir \(POS\)/ }, RW = { css: 'a,button', t: 'Lihat Riwayat Kasir' }, STRUK = { css: 'main p, main span, main div', t: TRX }, HARI = { css: 'main button', t: '7 Hari' };
    await siap(R); await buka(R, '/admin/orders', CARI_KEEP); await R.segmen('06'); await kl(R, R.nav('Akun'), 55, 'Akun,', 'menu Akun', async () => { await R.el(CARI_AKUN, 20000); await R.jeda(1200); });
    await gu(R, KS, 430, 55, 0.9, 700); await kl(R, KS, 55, 'Kasir', 'Kasir (POS)', async () => { await R.el(RW, 20000); await R.jeda(700); }); await kl(R, RW, 56, 'Lihat', 'Lihat Riwayat Kasir', async () => { await R.el(STRUK, 30000); await R.jeda(900); });
    for (const [t, w] of [['Bulan Ini', 'jadi'], ['Bulan Lalu', 'pilih'], ['7 Hari', 'dulu']]) await so(R, { css: 'main button', t }, 57, w, t, 3, w); await kl(R, HARI, 58, '7', '7 Hari', async () => { await R.jeda(2000); await R.el(STRUK, 20000); });
    await soTeks(R, STRUK, TRX, 58, 'nomor', 'nomor struk', undefined, 5); await kl(R, { t: TRX, naik: 'kartu' }, 59, 'Klik', 'transaksinya', async () => { await R.jeda(2500); }); await di(R, 59, 'melihat', 'isi transaksi', 1); await R.teks(900);
  },
};
