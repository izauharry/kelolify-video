/**
 * Langkah rekam A29 (Biaya Produksi), dijalankan reel.cjs. k = nomor kalimat, w = kata. Klik bertanda (*) menulis ke toko contoh dan hanya
 * dijalankan sekali, berurutan: s05b DP 1, s06b DP 2, s09 biaya tambahan, s10 pelunasan + ongkir, s11b dua produk, s12b jahit, s13b kain,
 * s14b HPP. Angka tiap tahap: naskah/A29-….md.
 * Tiruan: daftar pilihan `<select>` (digambar HP-nya sendiri), galeri foto, harga borongan (k20), Perlu HPP (k109), Setelan (langkah 16,
 * tidak tersimpan), Laba Rugi dan Biaya Operasional (A23-tiruan), Perizinan Admin (A15-tiruan).
 */
const fs = require('fs'), path = require('path');
const GAMIS = '2822f6e5-6aa5-4d12-9f85-be4df22f8df8', TUNIK = '46ddb961-bcf3-4382-bedc-faec5bb0e85d', ROK = '872421f1-0007-4aa1-b17c-7e58aee65e4f', KHIMAR = 'c51f7f32-43bf-4811-8a8c-d9bb7fecaf27';
const ARUNA = '62a0917a-4677-4744-b264-17206d66d369', SAFIRA = '3d73c512-dd35-4038-ac20-a456d9f2d05c', BCA = '6bfd5d6f-874a-4c47-a1fe-0fa35352925b';
const COBA = /^(2fbe5c76|79ab0692|616cdd73|e04aed61)-/, PRODUK = /^(Gamis (Raisa|Aruna|Safira)|Tunik (Raisa|Salwa)|Rok (Raisa|Nabila|Amira)|Khimar (Raisa|Medina))$/, MEREK = /^(Hawa|Kumala|Naura Daily|Silvi|Sita)$/;
const T = { tempat: true }, Y = 380, ASET = path.join(__dirname, 'aset/A29');
const tombol = (t, n = -1) => ({ css: 'button,a', t: t instanceof RegExp ? t : new RegExp(`^${t}$`), n }), menu = (t) => ({ css: 'main a', t: new RegExp(`^${t}`) });
const lepas = (R) => R.page.evaluate(() => document.activeElement?.blur());
const keY = async (R, d, y) => { await (await R.el(d)).evaluate((e, y) => { const b = e.getBoundingClientRect(); scrollTo(0, scrollY + b.top + b.height / 2 - y); }, y); await R.tenang(); };

/** Penyaring jawaban server: produk, merek, rekening, dan mutasi uji lain tidak ikut terbaca. `o.tanpaDp1` = seolah DP 1 sudah dihapus (k44). `o.borongan` = harga total tiruan Gamis Raisa, `o.perluHpp` = Gamis Aruna seolah sudah di-DP. */
const siap = async (R, o = {}) => {
  const c = R.page.context(); await c.unrouteAll({ behavior: 'ignoreErrors' });
  const saring = (f) => async (r) => { if (r.request().method() !== 'GET') return r.fallback(); const a = await r.fetch(); let b = await a.json().catch(() => null); if (Array.isArray(b)) b = f(b, r.request().url()); else if (b && b.id) b = f([b], r.request().url())[0] ?? null; await r.fulfill({ response: a, json: b }); };
  await c.route(/\/rest\/v1\/(admin_)?products\?/, saring((b) => b.filter((x) => !x.name || PRODUK.test(x.name)).map((x) => (o.borongan && x.id === GAMIS ? { ...x, production_target_cost: o.borongan } : x))));
  await c.route(/\/rest\/v1\/production_costs\?/, saring((b, u) => { const h = b.filter((x) => !x.product_id || [GAMIS, TUNIK, ROK, KHIMAR, SAFIRA].includes(x.product_id)); if (o.tanpaDp1) return h.filter((x) => x.cost_type !== 'dp1' || (x.product_id && x.product_id !== GAMIS)); return o.perluHpp && /paid_at/.test(u) && !/product_id=eq/.test(u) ? [...h, { id: 'a29a29a2-0000-4000-8000-000000000001', product_id: ARUNA, cost_type: 'dp1', category_id: null, amount: 200000, refunded_amount: 0, note: null, fund_source: 'tunai', payment_account_id: null, fund_source_label: 'Tunai', paid_at: '2026-12-22', created_at: '2026-12-22T03:00:00Z' }] : h; }));
  await c.route(/\/rest\/v1\/bank_balances\?/, saring((b) => b.filter((x) => !x.payment_account_id || x.payment_account_id === BCA).map((x) => (o.tanpaDp1 && x.payment_account_id ? { ...x, balance: Number(x.balance) + 600000 } : x))));
  await c.route(/\/rest\/v1\/payment_accounts\?/, saring((b) => b.filter((x) => !x.id || x.id === BCA)));
  await c.route(/\/rest\/v1\/product_brands\?/, saring((b) => b.filter((x) => !x.name || MEREK.test(x.name))));
  await c.route(/\/rest\/v1\/brand_balance_transactions\?/, saring((b) => b.filter((x) => !x.created_at || new Date(x.created_at) > new Date('2026-12-25T15:00:00Z') || (/^Retur/.test(x.note || '') && new Date(x.created_at) > new Date('2026-12-25T10:00:00Z')))));
  await c.route(/\/rest\/v1\/stock_purchases\?/, saring((b) => b.filter((x) => !COBA.test(x.id))));
  await c.route(/\/rpc\/report_purchase_lines/, async (r) => { if (r.request().method() === 'OPTIONS') return r.fallback(); const a = await r.fetch(); const b = await a.json().catch(() => null); await r.fulfill({ response: a, json: Array.isArray(b) ? b.filter((x) => /^KHMRQ/.test(x.sku)) : b }); });
  await c.route(/\/rest\/v1\/bank_balance_transactions\?/, saring((b) => b.filter((x) => /Raisa/.test(JSON.stringify(x)) || /production|produksi/i.test(`${x.type} ${x.note}`) && new Date(x.created_at) > new Date('2026-12-25T15:00:00Z'))));
};
/** Pagar: selama merekam bagian yang tidak bertanda (*), semua tulisan diblokir (baca-lewat-RPC tetap jalan). */
const TULIS = /\/rpc\/(?!admin_update_new_count)(admin_(record|pay|set|save|delete|refund|create|update|void|add|upsert)|post_|copy_|refund_|set_|update_|delete_)/;
const pagar = async (R) => { await R.page.context().route((u) => /\/rest\/v1\//.test(u.href), (r) => { const q = r.request(), m = q.method(); if (m === 'GET' || m === 'HEAD' || m === 'OPTIONS' || (m === 'POST' && /\/rpc\//.test(q.url()) && !TULIS.test(q.url()))) return r.fallback(); console.log('DIBLOKIR', m, q.url().slice(0, 120)); return r.abort(); }); };
const buka = async (R, o = {}) => { await siap(R, o); if (!o.tulis) await pagar(R); };

// Detail Produksi
const detail = async (R, id = GAMIS, d, y = 200) => { await R.buka(`/admin/orders/produksi/${id}`); await R.el({ t: /^(Kekurangan|Selisih|Lunas)/ }, 20000); await R.jeda(500); if (d) await keY(R, d, y); };
const JUDUL = { t: /^Biaya Produksi \(Internal\)$/ }, JENIS = { t: 'Belanja Supplier', css: 'main button' }, SENDIRI = { t: 'Produksi Sendiri', css: 'main button' };
/** Baris ringkasan (label + angkanya). */
const ringkas = (t, naik = 2) => ({ t, naik }), TOTAL = (t) => ({ css: 'main div', t: new RegExp(`^${t}.*Rp [\\d.]+$`), n: -1 });
const laci = (t) => ({ t, naik: 'tombol' });
const ISI = { css: 'main input[placeholder="0"]', n: 0 }, TGL = { css: 'main input[type=date]', n: 0 }, DANA = { css: 'main select', n: 0 }, BUKTI = { t: /^Lampirkan bukti transfer/, naik: 'tombol' };
const SUMBER = (n) => ({ t: new RegExp(`^Sumber ${n}$`, 'i'), naik: 'kartu', lebar: 250 });
const invoice = async (R, d, y) => { await R.buka(`/admin/orders/produksi/${GAMIS}/invoice-supplier`); await R.el(tombol('Edit Harga'), 20000); await R.jeda(900); if (d) await keY(R, d, y); };
const ANGKA = (n) => ({ css: 'main input[inputmode=numeric], main input[inputmode=decimal]', n });
const board = async (R, y) => { await R.buka('/admin/preorder?tab=produksi&sub=dalam-produksi'); await R.el(tombol('Semua Merek'), 20000); await R.jeda(800); if (!(await R.el('Khimar Raisa', 3000).catch(() => null))) { await R.ketuk(tombol('Semua Merek')); await R.el('Khimar Raisa', 15000); } if (y) await keY(R, 'Gamis Raisa', y); };
const kartu = (t) => ({ t, naik: 'kartu' });

const BOLEH = /^(— Pilih sumber dana —|Tunai.*|BCA.*|Saldo Merek: Naura Daily.*)$/, opsi = (t) => ({ css: '#pilihan li', t: new RegExp(`^${t}`) });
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
const daftar = async (R, d) => (await R.el(d)).evaluate(new Function('s', 'pola', `(${gambarPilihan})(s, pola)`), BOLEH.source);
const bukaPilihan = (R, d, o, pola = BOLEH) => R.klik(d, { ...o, muat: { css: '#pilihan li' }, aksi: (h) => h.evaluate(new Function('s', 'pola', `(${gambarPilihan})(s, pola)`), pola.source) });
const pilih = (R, t, o) => R.klik(opsi(t), { ...o, gerak: 'lebur', aksi: async (h) => { await h.evaluate((li) => { const s = window.__sel, v = li.dataset.v; document.getElementById('pilihan').remove(); Object.getOwnPropertyDescriptor(HTMLSelectElement.prototype, 'value').set.call(s, v); s.dispatchEvent(new Event('change', { bubbles: true })); }); await R.jeda(300); } });
const pilihSemua = async (h) => { await h.evaluate((e) => { e.focus({ preventScroll: true }); e.select(); }); };
/** Klik kolom (isinya terblok) lalu ketik. */
const ketikDi = async (R, d, v, { k, w, w2, nama, per = 0.08 }) => { await R.klik(d, { k, w, nama, aksi: pilihSemua }); await R.ketik(v, { k, w: w2, per }); };
/** Galeri foto HP (tiruan), lalu berkasnya dipasang ke kolom unggah. */
const lampirkan = async (R, d, foto, o1, o2) => {
  const b64 = fs.readFileSync(path.join(ASET, foto)).toString('base64');
  await R.klik(d, { ...o1, muat: { css: '#foto' }, aksi: () => R.page.evaluate((b) => { const d = document.createElement('div'); d.id = 'galeri'; d.style.cssText = 'position:fixed;inset:0;z-index:2147483647;background:#fff;font-family:Inter,sans-serif;color:#222126';
    d.innerHTML = `<div style="height:92px;display:flex;align-items:flex-end;padding:0 18px 14px;border-bottom:1px solid #e5e5e8;font-size:18px;font-weight:700">Pilih file</div><div style="display:grid;grid-template-columns:repeat(3,1fr);gap:4px;padding:120px 4px 4px"><img id="foto" src="data:image/png;base64,${b}" style="width:100%;aspect-ratio:1;object-fit:cover;object-position:50% 40%">${'<span style="aspect-ratio:1;background:#eceaf0"></span>'.repeat(8)}</div>`; document.body.appendChild(d); }, b64) });
  await R.klik({ css: '#foto' }, { ...o2, nama: 'foto bukti', gerak: 'lebur', aksi: async () => { await R.page.evaluate(() => document.getElementById('galeri').remove()); const p = R.page.waitForEvent('filechooser'); await (await R.el(d)).tap(); await (await p).setFiles([path.join(ASET, foto)]); await R.jeda(900); } });
};

const s = {
  // 1. Kenapa uang supplier dicatat.
  s01: async (R) => {
    await buka(R); await detail(R, GAMIS, JUDUL, 200); await R.segmen('01');
    await R.sorot(TOTAL('Sudah Dibayarkan'), { k: 1, w: 'dicatat', w2: -0.05, nama: 'sudah dicatat belum', tepi: 4 });
    await R.sorot(TOTAL('Kekurangan'), { k: 2, w: 'Kurang', w2: -0.05, nama: 'kurang bayarnya', tepi: 4 });
    await R.sorot(JUDUL, { k: 3, w: 'Biaya', w2: 'Produksi.', nama: 'Biaya Produksi', tepi: 4 });
    await R.sorot(TOTAL('Kekurangan'), { k: 3, w: 'Sisanya', w2: -0.05, nama: 'sisanya kelihatan', tepi: 4 });
    await R.buka('/admin/saldo-bank'); await R.el(rek('BCA')); await R.jeda(600); await keY(R, rek('BCA'), 380); await R.diam({ k: 4, w: 0.05, label: 'Saldo Bank / Kas' });
    await R.sorot(rek('BCA'), { k: 4, w: 'Saldo', w2: -0.05, nama: 'saldo BCA', tepi: 2 });
    await detail(R, GAMIS, JUDUL, 240); await R.diam({ k: 5, w: 0.05, label: 'Gamis Raisa' });
    await R.sorot({ t: /^Pembukuan (pembayaran|modal)/ }, { k: 5, w: 'pelanggan', w2: -0.05, nama: 'pelanggan tidak bisa melihat', tepi: 4 });
  },
  // 2. Bedanya dengan Pembelian Stok.
  s02: async (R) => {
    await buka(R); await R.buka('/admin/pembelian'); await R.segmen('02');
    await R.sorot({ t: /^Beli barang untuk ready stock/ }, { k: 6, w: 'ready', w2: 'stock', nama: 'belanja ready stock', tepi: 4 });
    await R.sorot({ css: "h1", t: "Pembelian Stok" }, { k: 6, w: 'Pembelian', w2: -0.05, nama: 'Pembelian Stok', tepi: 4 });
    await detail(R, GAMIS, JUDUL, 420); await R.diam({ k: 7, w: 0.05, label: 'Detail Produksi' });
    await R.sorot(JUDUL, { k: 7, w: 'uang', w2: -0.05, nama: 'Biaya Produksi', tepi: 4 });
    await R.sorot(ringkas(/^Pembukuan (pembayaran|modal)/, 1), { k: 8, w: 'satu', w2: -0.05, nama: 'pilih salah satu', tepi: 4 });
    await detail(R); await R.diam({ k: 9, w: 0.05, label: 'Gamis Raisa' });
    await R.sorot({ t: 'Gamis Raisa', css: 'main *', n: -1, naik: 1 }, { k: 9, w: 'Gamis', w2: 'Daily.', nama: 'Gamis Raisa, Naura Daily', tepi: 4 });
    await R.sorot({ t: 'Pesan ke Supplier', naik: 1 }, { k: 9, w: '20', w2: -0.05, nama: '20 pcs', tepi: 4 });
  },
  // 3. Buka catatan biayanya.
  s03: async (R) => {
    await buka(R); await board(R); await R.buka('/admin/pembelian'); await R.segmen('03');
    await R.klik(R.nav('PreOrder'), { k: 10, w: 'PreOrder', nama: 'PreOrder', muat: async () => { await R.el(tombol('Produksi', 0), 20000); await R.jeda(1200); } });
    await R.klik(tombol('Produksi', 0), { k: 10, w: 'Produksi.', nama: 'Produksi', muat: async () => { await R.el('Gamis Raisa', 20000); await R.jeda(900); } });
    await R.gulir('Gamis Raisa', 420, { k: 11, w: 0, ms: 500 });
    await R.klik(kartu('Gamis Raisa'), { k: 11, w: 'Gamis', nama: 'Gamis Raisa', aksi: async () => (await R.el('Gamis Raisa')).tap(), muat: async () => { await R.el(JUDUL, 20000); await R.jeda(800); } });
    await R.gulir(JUDUL, 220, { k: 12, w: 'Turun', ms: 900 });
    await R.sorot(JUDUL, { k: 12, w: 'Biaya', w2: -0.05, nama: 'Biaya Produksi', tepi: 4 });
    await R.sorot(JENIS, { k: 13, w: 'Belanja', w2: 'Supplier', nama: 'Belanja Supplier', tepi: 2 });
    await R.sorot(SENDIRI, { k: 13, w: 'Produksi', w2: -0.05, nama: 'Produksi Sendiri', tepi: 2 });
    await R.sorot(JENIS, { k: 14, w: 'Pakai', w2: -0.05, nama: 'dibuatkan supplier', tepi: 2 });
    await R.sorot(SENDIRI, { k: 15, w: 'Pakai', w2: 'Sendiri.', nama: 'jahit sendiri', tepi: 2 });
  },
  // 4. Baca total dan kekurangannya.
  s04: async (R) => {
    await buka(R); await detail(R, GAMIS, JUDUL, 180); await R.segmen('04');
    await R.sorot(TOTAL('Total Produksi \\(HPP\\)'), { k: 16, w: 'Total', w2: -0.05, nama: 'Total Produksi', tepi: 4 });
    await R.sorot({ t: 'estimasi dari HPP varian' }, { k: 17, w: 'HPP', w2: 'pcs.', nama: 'HPP dikali pcs', tepi: 5 });
    await R.sorot(TOTAL('Sudah Dibayarkan'), { k: 18, w: 'Sudah', w2: 'Rp0,', nama: 'Sudah Dibayarkan', tepi: 4 });
    await R.sorot(TOTAL('Kekurangan'), { k: 18, w: 'Kekurangan', w2: -0.05, nama: 'Kekurangan', tepi: 4 });
    const PENSIL = { css: 'main button', dalam: { ...TOTAL('Total Produksi \\(HPP\\)') } };
    await R.klik(PENSIL, { k: 19, w: 'gambar', nama: 'gambar pensil' });
    await R.page.evaluate(() => document.activeElement?.select?.()); await R.ketik('1700000', { k: 19, w: 'isi', per: 0.08 });
    await siap(R, { borongan: 1700000 }); await pagar(R); await detail(R, GAMIS, JUDUL, 180); await R.ketuk(PENSIL); await lepas(R); await R.diam({ k: 20, w: 0.05, label: 'harga borongan', ...T });
    await R.sorot(tombol('Pakai Estimasi'), { k: 20, w: 'Pakai', w2: -0.05, nama: 'Pakai Estimasi', tepi: 3 });
  },
  // 5. Catat DP pertama; s05b (*) menyimpan Rp600.000 dari BCA.
  s05: async (R) => {
    await buka(R); await detail(R, GAMIS, laci('DP 1'), 420); await R.segmen('05');
    await R.klik(laci('DP 1'), { k: 21, w: 'DP#2', nama: 'DP 1' });
    await R.gulir(DANA, 440, { k: 22, w: 0.0, ms: 400 });
    await ketikDi(R, ISI, '600000', { k: 22, w: 'Isi', w2: 'nominalnya,', nama: 'nominal' }); await lepas(R);
    await R.sorot(TGL, { k: 22, w: 'tanggal', w2: -0.05, nama: 'tanggal bayar', tepi: 2 });
    await R.sorot(TGL, { k: 23, w: 'ganti', w2: -0.05, nama: 'ganti tanggal', tepi: 2 });
    await bukaPilihan(R, DANA, { k: 24, w: 'Sumber', nama: 'Sumber Dana' });
    await R.sorot(opsi('BCA'), { k: 24, w: 'mana.', w2: 'Contohnya', nama: 'sumber dana', tepi: 0 });
    await pilih(R, 'BCA', { k: 24, w: 'BCA.', nama: 'BCA' });
    await daftar(R, DANA); await R.diam({ k: 25, w: 0.1, label: 'pilihan sumber dana', ...T });
    await R.sorot(opsi('Tunai'), { k: 25, w: 'Pilih', w2: -0.05, nama: 'Tunai', tepi: 0 });
    await R.page.evaluate(() => document.getElementById('pilihan').remove()); await R.diam({ k: 26, w: 0.0, label: 'form DP 1', ...T });
    await lampirkan(R, BUKTI, 'bukti-dp1.png', { k: 26, w: 'Lampirkan', nama: 'Lampirkan bukti transfer' }, { k: 26, w: 'fotonya.' });
  },
  s05b: async (R) => { // (*)
    await buka(R, { tulis: true }); await R.segmen('05', true);
    await R.klik(tombol('Simpan DP 1'), { k: 27, w: 'Simpan', nama: 'Simpan DP 1', muat: async () => { await R.el({ t: /^Rp 1\.200\.000$/ }, 30000); await R.jeda(900); } });
    await R.gulir(TOTAL('Kekurangan'), 330, { k: 28, w: 0.0, ms: 600 });
    await R.sorot(TOTAL('Kekurangan'), { k: 28, w: 'Kekurangan', w2: -0.05, nama: 'Kekurangan Rp1.200.000', tepi: 4 });
    await R.buka('/admin/saldo-bank'); await R.el(rek('BCA')); await R.jeda(600); await keY(R, rek('BCA'), 380); await R.diam({ k: 29, w: 0.05, label: 'Saldo Bank / Kas' });
    await R.sorot(rek('BCA'), { k: 29, w: 'BCA', w2: -0.05, nama: 'saldo BCA berkurang', tepi: 2 });
  },
  // 6. Bayar pakai Saldo Merek; s06b (*) menyimpan DP 2 Rp90.000 Saldo Merek + Rp410.000 BCA.
  s06: async (R) => {
    await buka(R); await detail(R, GAMIS, laci('DP 2'), 420); await R.segmen('06');
    await R.sorot(laci('DP 2'), { k: 30, w: 'DP', w2: -0.05, nama: 'supplier minta DP lagi', tepi: 0 });
    await R.buka('/admin/saldo-merek'); await R.ketuk({ css: 'main button, main a', t: /^Naura Daily/ }); await R.jeda(1200); await R.diam({ k: 31, w: 0.05, label: 'Saldo Merek Naura Daily' });
    await R.sorot({ t: /^Retur produksi Gamis/, naik: 'kartu' }, { k: 31, w: 'mengembalikan', w2: -0.05, nama: 'barang dikembalikan', tepi: 0 });
    await R.sorot({ t: 'Rp 90.000', css: 'main p, main span, main div', n: -1, naik: 1 }, { k: 32, w: 'uang', w2: 'supplier.', nama: 'uang Rp90.000', tepi: 4 });
    await R.sorot({ css: 'h1', t: 'Saldo Merek' }, { k: 32, w: 'Saldo', w2: -0.05, nama: 'Saldo Merek', tepi: 4 });
    await detail(R, GAMIS, laci('DP 2'), 420); await R.diam({ k: 33, w: 0.02, label: 'Gamis Raisa' });
    await R.klik(laci('DP 2'), { k: 33, w: 'DP', nama: 'DP 2' });
    await ketikDi(R, ISI, '500000', { k: 33, w: 'isi', w2: 'Rp500.000,', nama: 'nominal' }); await lepas(R);
    await bukaPilihan(R, DANA, { k: 33, w: 'pilih', nama: 'Sumber Dana' });
    await pilih(R, 'Saldo Merek', { k: 33, w: 'Naura', nama: 'Saldo Merek Naura Daily' });
    await R.klik(tombol('Simpan DP 2'), { k: 34, w: 'Simpan', nama: 'Simpan DP 2', muat: tombol('Kombinasikan dengan sumber lain') });
    await R.gulir(tombol('Kombinasikan dengan sumber lain'), 520, { k: 34, w: 'Muncul', ms: 450 });
    await R.sorot({ t: /^Saldo merek hanya/ }, { k: 34, w: 'saldonya', w2: -0.05, nama: 'saldonya hanya Rp90.000', tepi: 5 });
    await R.sorot(tombol(/^Bayar Sebagian/), { k: 35, w: 'Bayar', w2: -0.05, nama: 'Bayar Sebagian', tepi: 2 });
    await R.klik(tombol('Kombinasikan dengan sumber lain'), { k: 36, w: 'Kombinasikan', nama: 'Kombinasikan dengan sumber lain', muat: { t: /^Sumber 2$/i } });
    await R.gulir({ t: /^Sumber 2$/i }, 420, { k: 37, w: 0.0, ms: 450 });
    await R.sorot(SUMBER(1), { k: 37, w: 'Sumber', w2: 'Rp90.000,', nama: 'sumber pertama', tepi: 0 });
    await R.sorot(SUMBER(2), { k: 37, w: 'sumber#2', w2: -0.05, nama: 'sumber kedua', tepi: 0 });
    await bukaPilihan(R, { css: 'select', dalam: SUMBER(2) }, { k: 38, w: 'pilih', nama: 'sumber kedua' });
    await pilih(R, 'BCA', { k: 38, w: 'BCA,', nama: 'BCA' });
    await R.gulir(tombol(/^Simpan DP 2/), 500, { k: 38, w: 'lalu', ms: 400 });
  },
  s06b: async (R) => { // (*)
    await buka(R, { tulis: true }); await R.segmen('06', true);
    await R.klik(tombol(/^Simpan DP 2/), { k: 38, w: 'Simpan', nama: 'Simpan DP 2', muat: async () => { await R.el({ t: /^Rp 700\.000$/ }, 30000); await R.jeda(900); } });
    await pagar(R); await R.gulir(TOTAL('Kekurangan'), 300, { k: 39, w: 0.0, ms: 550 });
    await R.sorot(TOTAL('Kekurangan'), { k: 39, w: 'Kekurangan', w2: -0.05, nama: 'Kekurangan Rp700.000', tepi: 4 });
  },
  s06c: async (R) => {
    await buka(R); await R.segmen('06', true); const K = tombol(/^Bayar kombinasi/, 0);
    await R.gulir(K, 520, { k: 40, w: 0.0, ms: 700 });
    await R.klik(K, { k: 40, w: 'Bayar#2', nama: 'Bayar kombinasi', muat: tombol('Tambah sumber dana') });
    await R.gulir(tombol('Tambah sumber dana'), 480, { k: 41, w: 0.0, ms: 300 });
    await R.sorot(tombol('Tambah sumber dana'), { k: 41, w: 'sampai', w2: -0.05, nama: 'sampai sepuluh sumber dana', tepi: 2 });
  },
  // 7. Salah catat? Hapus dulu (hanya diperagakan: catatan asli tidak dihapus, layar sesudahnya tiruan).
  s07: async (R) => {
    await buka(R); await detail(R); await R.ketuk(laci('DP 1')); await keY(R, laci(/^DP 1/), 260); 
    await R.segmen('07'); const ENTRI = { css: 'main div', t: /^25 Des 2026 BCA 1234567890 .*Rp 600\.000$/, n: -1 }, SAMPAH = { css: 'button', n: -1, dalam: ENTRI };
    await R.sorot(ENTRI, { k: 42, w: 'nominal', w2: 'rekening?', nama: 'salah nominal atau rekening', tepi: 0 });
    await R.sorot(ENTRI, { k: 42, w: 'Catatannya', w2: -0.05, nama: 'tidak bisa diedit', tepi: 0 });
    await R.klik(SAMPAH, { k: 43, w: 'gambar', nama: 'gambar tempat sampah' });
    await R.klik(tombol(/^Yakin/), { k: 43, w: 'Yakin.', nama: 'Yakin', aksi: async () => {} }); // tidak benar-benar dihapus
    await siap(R, { tanpaDp1: true }); await pagar(R);
    await R.buka('/admin/saldo-bank'); await R.el(rek('BCA')); await R.jeda(600); await keY(R, rek('BCA'), 380); await R.diam({ k: 44, w: 0.05, label: 'Saldo Bank / Kas' });
    await R.sorot(rek('BCA'), { k: 44, w: 'kembali', w2: 'Bank.', nama: 'uang kembali ke Saldo Bank', tepi: 2 });
    await detail(R, GAMIS); await R.ketuk(laci('DP 1')); await keY(R, laci(/^DP 1/), 200); await R.diam({ k: 44, w: 'Setelah', label: 'Gamis Raisa' });
    await R.sorot([ISI, TGL, DANA], { k: 44, w: 'catat', w2: -0.05, nama: 'catat lagi yang benar', tepi: 6 });
    await siap(R); await pagar(R); await detail(R, GAMIS); await R.ketuk(laci('DP 2')); await keY(R, laci(/^DP 2/), 260); await R.diam({ k: 45, w: 0.05, label: 'Gamis Raisa' });
    await R.sorot({ css: 'main button, main label', t: /Bukti$/, n: -1 }, { k: 45, w: 'klik', w2: -0.05, nama: 'Bukti', tepi: 3 });
  },
  // 8. Cocokkan tagihan supplier.
  s08: async (R) => {
    await buka(R); await detail(R, GAMIS, TOTAL('Kekurangan'), 330); await R.segmen('08'); const V = (t) => ({ css: 'main tr', t: new RegExp(`^\\d\\. ${t}`) });
    await R.sorot(TOTAL('Kekurangan'), { k: 46, w: 'supplier', w2: -0.05, nama: 'tagihan supplier', tepi: 4 });
    await R.klik(tombol('Lihat Detail Invoice Supplier'), { k: 47, w: 'Lihat', nama: 'Lihat Detail Invoice Supplier', muat: async () => { await R.el(tombol('Edit Harga'), 20000); await R.jeda(900); } });
    await R.gulir('Rincian per Varian', 260, { k: 48, w: 0.0, ms: 600 });
    await R.sorot([V('Mocca'), V('Navy')], { k: 48, w: 'jumlah', w2: -0.05, nama: 'jumlah dan harga tiap warna', tepi: 0 });
    await R.sorot(V('Mocca'), { k: 49, w: 'Mocca', w2: 'pcs,', nama: 'Mocca 12 pcs', tepi: 0 });
    await R.sorot(V('Navy'), { k: 49, w: 'Navy', w2: 'pcs,#2', nama: 'Navy 8 pcs', tepi: 0 });
    await R.sorot({ css: 'main tr, main div', t: /^Total · 20 pcs 1\.800\.000$/, n: -1 }, { k: 49, w: 'totalnya', w2: -0.05, nama: 'total Rp1.800.000', tepi: 0 });
    await R.gulir(tombol('Edit Harga'), 300, { k: 50, w: 0.0, ms: 500 });
    await R.sorot(tombol('Edit Harga'), { k: 50, w: 'Edit', w2: -0.05, nama: 'Edit Harga', tepi: 2 });
    await R.sorot(tombol('Download PDF'), { k: 51, w: 'Download', w2: -0.05, nama: 'Download PDF', tepi: 2 });
  },
  // 9. Tambah biaya lain dan ongkir; s09b (*) menyimpan tambahan size, s09d (*) ongkir supplier.
  s09: async (R) => {
    await buka(R); await invoice(R, 'Biaya Tambahan', 260); await R.segmen('09');
    await R.sorot({ t: 'Biaya Tambahan', naik: 1 }, { k: 52, w: 'tambahan', w2: -0.05, nama: 'biaya tambahan', tepi: 4 });
    await R.klik(tombol('Tambah Biaya Lain'), { k: 53, w: 'Tambah', nama: 'Tambah Biaya Lain' });
    await R.klik(tombol('Tambahan size'), { k: 53, w: 'Tambahan', nama: 'Tambahan size' });
    await R.gulir(ANGKA(0), 400, { k: 54, w: 0.0, ms: 250 });
    await ketikDi(R, ANGKA(0), '2', { k: 54, w: 'jumlahnya', w2: '2', nama: 'jumlah' });
    await ketikDi(R, ANGKA(1), '10000', { k: 54, w: 'harganya', w2: 'Rp10.000,', nama: 'harga' }); await lepas(R);
  },
  s09b: async (R) => { // (*)
    await buka(R, { tulis: true }); await R.segmen('09', true);
    await R.klik(tombol('Simpan Biaya'), { k: 54, w: 'Simpan', nama: 'Simpan Biaya', muat: async () => { await R.el({ t: '2 × 10.000' }, 30000); await R.jeda(900); } });
  },
  s09c: async (R) => {
    await buka(R); await R.segmen('09', true); const RAD = (t) => ({ css: 'main label, main [role=radio], main button', t: new RegExp(`^${t} —`) });
    await R.gulir(tombol('Ongkir Produksi'), 300, { k: 55, w: 0.0, ms: 450 });
    await R.klik(tombol('Ongkir Produksi'), { k: 55, w: 'Ongkir#2', nama: 'Ongkir Produksi' });
    await R.sorot([RAD('Supplier'), RAD('Ekspedisi / kurir')], { k: 56, w: 'siapa', w2: -0.05, nama: 'siapa yang menagih ongkirnya', tepi: 4 });
    await R.sorot(RAD('Supplier'), { k: 57, w: 'pilih', w2: -0.05, nama: 'Supplier', tepi: 3 });
    await R.sorot(RAD('Ekspedisi / kurir'), { k: 58, w: 'pilih', w2: -0.05, nama: 'Ekspedisi', tepi: 3 });
    await R.klik(RAD('Supplier'), { k: 59, w: 'supplier', nama: 'Supplier' });
  },
  s09x: async (R) => {
    await buka(R); await R.segmen('09', true); R.potong(17); const N = { ...ISI, n: -1 }; await pilihSemua(await R.el(N)); await R.page.keyboard.press('Delete'); await lepas(R); await R.jeda(300);
    await R.gulir(N, 470, { k: 59, w: 'menagih.', ms: 300 });
    await ketikDi(R, N, '80000', { k: 59, w: 'Isi', w2: 'Rp80.000,', nama: 'nominal ongkir' }); await lepas(R);
  },
  s09d: async (R) => { // (*)
    await buka(R, { tulis: true }); await R.segmen('09', true);
    await R.klik(tombol('Simpan Ongkir'), { k: 59, w: 'Simpan', nama: 'Simpan Ongkir', muat: async () => { await R.el(TOTAL('Total Tagihan Supplier'), 30000); await R.el(/^Rp 1\.900\.000$/, 30000); await R.jeda(900); } });
    await R.gulir(TOTAL('Total Tagihan Supplier'), 300, { k: 60, w: 0.0, ms: 550 });
    await R.sorot(TOTAL('Total Tagihan Supplier'), { k: 60, w: 'Total', w2: 'Rp1.900.000,', nama: 'Total Tagihan Supplier', tepi: 4 });
    await R.gulir(TOTAL('Sisa Tagihan'), 460, { k: 60, w: 'dan', ms: 450 });
    await R.sorot(TOTAL('Sisa Tagihan'), { k: 60, w: 'sisanya', w2: -0.05, nama: 'sisa Rp800.000', tepi: 4 });
  },
  // 10. Lunasi supplier; s10b (*) pelunasan Rp720.000, s10d (*) ongkir Rp80.000, keduanya dari BCA.
  s10: async (R) => {
    await buka(R); await invoice(R, tombol('Catat Pembayaran'), 300); await R.segmen('10');
    await R.klik(tombol('Catat Pembayaran'), { k: 61, w: 'Catat', nama: 'Catat Pembayaran' });
    await R.klik({ css: 'main button', t: /^Pelunasan$/, n: -1 }, { k: 62, w: 'Pelunasan.', nama: 'Pelunasan' });
    await R.sorot(USUL('Sisa Tagihan'), { k: 62, w: 'tombol', w2: -0.05, nama: 'usulan Rp720.000', tepi: 3 });
    await R.klik(USUL('Sisa Tagihan'), { k: 63, w: 'Klik', nama: 'usulan Rp720.000' });
    await R.sorot(ISI, { k: 63, w: 'nominalnya', w2: -0.05, nama: 'nominal terisi', tepi: 2 }).catch((e) => console.log(e.message));
    await bukaPilihan(R, DANA, { k: 64, w: 'Pilih', nama: 'Sumber Dana' });
    await pilih(R, 'BCA', { k: 64, w: 'BCA,', nama: 'BCA' });
    await R.gulir(BUKTI, 400, { k: 64, w: 'BCA,', ms: 300 });
    await lampirkan(R, BUKTI, 'bukti-pelunasan.png', { k: 64, w: 'lampirkan', nama: 'Lampirkan bukti transfer' }, { k: 64, w: 'buktinya,' });
  },
  s10b: async (R) => { // (*)
    await buka(R, { tulis: true }); await R.segmen('10', true);
    await R.klik(tombol(/^Simpan Pelunasan/), { k: 64, w: 'simpan.', nama: 'Simpan Pelunasan', muat: async () => { await R.el({ css: 'main tr', t: /^Pelunasan/ }, 30000); await R.jeda(1200); } });
  },
  s10c: async (R) => {
    await buka(R); await R.segmen('10', true);
    await R.klik({ css: 'main button', t: /^Ongkir$/, n: -1 }, { k: 65, w: 'Ongkir,', nama: 'Ongkir' });
    await R.klik(USUL('Ongkir'), { k: 65, w: 'usulan', nama: 'usulan Rp80.000' });
    await bukaPilihan(R, DANA, { k: 65, w: 'Rp80.000,', nama: 'Sumber Dana' });
    await pilih(R, 'BCA', { k: 65, w: 'lalu', nama: 'BCA' });
  },
  s10d: async (R) => { // (*)
    await buka(R, { tulis: true }); await R.segmen('10', true);
    await R.klik(tombol(/^Simpan Ongkir/), { k: 65, w: 'simpan.', nama: 'Simpan Ongkir', muat: async () => { await R.el({ css: 'main tr', t: /^Ongkir/ }, 30000); await R.jeda(1200); } });
    await R.sorot({ t: /Masuk Laba Rugi sebagai Ongkir Barang Masuk/i }, { k: 66, w: 'masuknya', w2: -0.05, nama: 'Ongkir Barang Masuk', tepi: 4 });
  },
  s10e: async (R) => {
    await buka(R); await R.segmen('10', true); await keY(R, { t: /Masuk Laba Rugi sebagai Ongkir Barang Masuk/i }, 189);
    await R.gulir('Lunas', 420, { k: 67, w: 0.0, ms: 800 });
    await R.sorot({ t: 'Lunas', naik: 1 }, { k: 67, w: 'muncul', w2: -0.05, nama: 'Lunas', tepi: 4 });
  },
  // 11. Bayar banyak produk sekaligus; s11b (*) melunasi Tunik + Rok Rp1.220.000 dari BCA.
  s11: async (R) => {
    await buka(R); await board(R); await keY(R, 'Tunik Raisa', 480); await R.segmen('11'); const CEK = (t) => ({ css: 'input[type=checkbox]', dalam: kartu(t) });
    await R.sorot([kartu('Rok Raisa'), kartu('Tunik Raisa')], { k: 68, w: 'beberapa', w2: -0.05, nama: 'beberapa produk', tepi: 0 });
    await R.klik(CEK('Tunik Raisa'), { k: 69, w: 'Tunik', nama: 'Tunik Raisa' });
    await R.klik(CEK('Rok Raisa'), { k: 69, w: 'Rok', nama: 'Rok Raisa' });
    await R.klik(BAYAR, { k: 70, w: 'Bayar', nama: 'Bayar', muat: { t: 'Bayar Biaya Produksi' } });
    await R.sorot({ css: 'li', t: /^Tunik Raisa/, dalam: LEMBAR }, { k: 71, w: 'Tunik', w2: 'Rp700.000', nama: 'Tunik kurang Rp700.000', tepi: 0 });
    await R.sorot({ css: 'li', t: /^Rok Raisa/, dalam: LEMBAR }, { k: 71, w: 'Rok', w2: -0.05, nama: 'Rok kurang Rp520.000', tepi: 0 });
    await R.sorot({ t: /^2 produk akan dilunasi/, dalam: LEMBAR }, { k: 72, w: 'otomatis', w2: -0.05, nama: 'yang dilunasi saja', tepi: 4 });
    const S = { css: 'select', dalam: LEMBAR };
    await bukaPilihan(R, S, { k: 73, w: 'Pilih', nama: 'Sumber Dana' }); await pilih(R, 'BCA', { k: 73, w: 'BCA.', nama: 'BCA' });
    await R.sorot(S, { k: 73, w: 'Saldonya', w2: -0.05, nama: 'saldonya harus cukup', tepi: 2 });
    await lampirkan(R, BUKTI, 'bukti-dua-produk.png', { k: 74, w: 'Lampirkan', nama: 'Lampirkan bukti transfer' }, { k: 74, w: 'lalu' });
  },
  s11b: async (R) => { // (*)
    await buka(R, { tulis: true }); await R.segmen('11', true);
    await R.klik({ css: '.fixed button', t: /^Bayar Rp 1\.220\.000$/, n: -1 }, { k: 74, w: 'Bayar', nama: 'Bayar Rp1.220.000', muat: async () => { await R.page.waitForFunction(() => !/Bayar Biaya Produksi/.test(document.body.innerText), null, { timeout: 30000 }); await R.jeda(2000); } });
  },
  s11c: async (R) => {
    await buka(R); await R.segmen('11', true);
    await R.sorot(kartu('Rok Raisa'), { k: 75, w: 'langsung', w2: 'lunas', nama: 'Rok Raisa Lunas', tepi: 0 });
    await R.sorot(kartu('Tunik Raisa'), { k: 75, w: 'dengan', w2: -0.05, nama: 'Tunik Raisa Lunas', tepi: 0 });
    await detail(R, NABILA, laci('DP 1'), 420); await R.diam({ k: 76, w: 'Kalau', label: 'Rok Nabila' });
    await R.sorot([laci('DP 1'), laci('DP 3')], { k: 76, w: 'catat', w2: -0.05, nama: 'DP dicatat di produknya', tepi: 0 });
  },
  // 12. Kalau produksi sendiri; s12b (*) memindah mode Khimar Raisa, s12d (*) upah jahit Rp130.000 Tunai.
  s12: async (R) => {
    await buka(R); await board(R); await keY(R, kartu('Khimar Raisa'), 380); await R.segmen('12');
    await R.sorot(kartu('Khimar Raisa'), { k: 77, w: 'Khimar', w2: -0.05, nama: 'Khimar Raisa', tepi: 0 });
    await R.klik(kartu('Khimar Raisa'), { k: 78, w: 'Buka', nama: 'Khimar Raisa', aksi: async () => (await R.el('Khimar Raisa')).tap(), muat: async () => { await R.el(JUDUL, 20000); await R.jeda(800); } });
    await R.gulir(JENIS, 330, { k: 78, w: 'produknya,', ms: 600 });
    await R.klik(SENDIRI, { k: 78, w: 'Produksi', nama: 'Produksi Sendiri', muat: tombol('Ya, pindah') });
  },
  s12b: async (R) => { // (*)
    await buka(R, { tulis: true }); await R.segmen('12', true);
    await R.klik(tombol('Ya, pindah'), { k: 79, w: 'Ya,', nama: 'Ya, pindah', muat: async () => { await R.el({ t: /^Khusus produk ini/ }, 30000); await R.jeda(1200); } });
    await R.sorot({ t: /^Khusus produk ini/ }, { k: 79, w: 'hanya', w2: -0.05, nama: 'khusus produk ini', tepi: 4 });
  },
  s12c: async (R) => {
    await buka(R); await R.segmen('12', true);
    await R.gulir(laci('Aksesoris'), 400, { k: 80, w: 0.0, ms: 500 });
    await R.sorot(laci('Bahan Baku'), { k: 80, w: 'Bahan', w2: 'Baku,', nama: 'Bahan Baku', tepi: 0 });
    await R.sorot(laci('Aksesoris'), { k: 80, w: 'Aksesoris,', w2: 'Aksesoris,', nama: 'Aksesoris', tepi: 0 });
    await R.sorot(PRODUKSI, { k: 80, w: 'Produksi,', w2: 'Produksi,', nama: 'Produksi', tepi: 0 });
    await R.sorot(laci('Lain-lain'), { k: 80, w: 'Lain-lain,', w2: 'Lain-lain,', nama: 'Lain-lain', tepi: 0 });
    await R.sorot(laci('Ongkir'), { k: 80, w: 'Ongkir.', w2: -0.05, nama: 'Ongkir', tepi: 0 });
    await R.sorot(laci('Bahan Baku'), { k: 81, w: 'Kain', w2: 'Baku.', nama: 'kain', tepi: 0 });
    await R.sorot(laci('Aksesoris'), { k: 81, w: 'Kancing', w2: -0.05, nama: 'kancing dan label', tepi: 0 });
    await R.sorot(PRODUKSI, { k: 82, w: 'penjahit', w2: -0.05, nama: 'bayar penjahit', tepi: 0 });
    await R.klik(PRODUKSI, { k: 83, w: 'Produksi,', nama: 'Produksi' });
    await R.gulir(DANA, 440, { k: 83, w: 'isi', ms: 300 });
    await ketikDi(R, ISI, '130000', { k: 83, w: 'isi', w2: 'nominalnya.', nama: 'nominal' }); await lepas(R);
    await bukaPilihan(R, DANA, { k: 84, w: 'Pilih', nama: 'Sumber Dana' }); await pilih(R, 'Tunai', { k: 84, w: 'Tunai,', nama: 'Tunai' });
  },
  s12d: async (R) => { // (*)
    await buka(R, { tulis: true }); await R.segmen('12', true);
    await R.klik(tombol(/^Simpan (Biaya )?Produksi/), { k: 84, w: 'simpan.', nama: 'Simpan Biaya Produksi', muat: async () => { await R.el({ css: 'main div', t: /^25 Des 2026 Tunai .*Rp 130\.000$/ }, 30000); await R.jeda(1000); } });
  },
  // 13. Rincian belanja kain; s13b (*) menyimpan barisnya, s13d (*) mencatat Rp220.000 dari Tunai.
  s13: async (R) => {
    const LINK = { css: 'main a, main button', t: /^Rincian biaya/ }, K = (a) => ({ css: `main input[placeholder^="${a}"]` });
    await buka(R); await detail(R, KHIMAR, LINK, 480); await R.segmen('13');
    await R.sorot(LINK, { k: 85, w: 'aplikasi', w2: -0.05, nama: 'aplikasi yang menghitung', tepi: 4 });
    await R.klik(LINK, { k: 86, w: 'Rincian', nama: 'Rincian biaya', muat: async () => { await R.el(tombol('Salin dari Produk Lain'), 20000); await R.jeda(800); } });
    await R.klik(laci('Bahan Baku'), { k: 86, w: 'Bahan', nama: 'Bahan Baku' });
    await R.klik(tombol('Tambah Item'), { k: 86, w: 'Tambah', nama: 'Tambah Item', muat: K('Nama bahan') });
    await ketikDi(R, K('Nama bahan'), 'Kain voal', { k: 87, w: 'Tulis', w2: 'Kain', nama: 'nama bahan', per: 0.06 });
    await ketikDi(R, K('Jumlah'), '10', { k: 87, w: 'jumlahnya', w2: '10', nama: 'jumlah' }); await lepas(R);
    await bukaPilihan(R, { css: 'main select' }, { k: 87, w: '10', nama: 'satuan' }, /./); await pilih(R, 'meter$', { k: 87, w: 'meter,', nama: 'meter' });
    await ketikDi(R, K('Harga satuan'), '22000', { k: 87, w: 'harganya', w2: 'Rp22.000.', nama: 'harga' }); await lepas(R);
    await R.sorot({ t: /^Subtotal Rp/ }, { k: 88, w: 'Subtotalnya', w2: 'Rp220.000.', nama: 'Subtotal Rp220.000', tepi: 4 });
  },
  s13b: async (R) => { // (*)
    await buka(R, { tulis: true }); await R.segmen('13', true);
    await R.klik(tombol('Tambah'), { k: 88, w: 'Tambah.', nama: 'Tambah', muat: async () => { await R.el(tombol(/^Catat Rp 220\.000/), 30000); await R.jeda(900); } });
  },
  s13c: async (R) => {
    await buka(R); await R.segmen('13', true); const C = tombol(/^Catat Rp 220\.000/);
    await R.sorot({ t: /^1 baris belum dibukukan/ }, { k: 89, w: 'belum', w2: -0.05, nama: 'uangnya belum tercatat', tepi: 4 });
    await R.klik(C, { k: 90, w: 'Catat', nama: 'Catat Rp220.000 ke Biaya Produksi', muat: { t: 'Catat Bahan Baku' } });
    await bukaPilihan(R, { css: '.fixed select' }, { k: 91, w: 'Pilih', nama: 'Sumber Dana' }); await pilih(R, 'Tunai', { k: 91, w: 'Tunai,', nama: 'Tunai' });
  },
  s13d: async (R) => { // (*)
    await buka(R, { tulis: true }); await R.segmen('13', true);
    await R.klik(tombol('Catat Sekarang'), { k: 91, w: 'Catat', nama: 'Catat Sekarang', muat: async () => { await R.el('Sudah dibukukan', 30000); await R.jeda(1200); } });
    await R.gulir(tombol('Salin dari Produk Lain'), 330, { k: 92, w: 0.0, ms: 400 });
    await R.sorot(tombol('Salin dari Produk Lain'), { k: 92, w: 'Salin', w2: -0.05, nama: 'Salin dari Produk Lain', tepi: 2 });
  },
  // 14. Hitung modal per pcs; s14b (*) menerapkan HPP Rp35.000.
  s14: async (R) => {
    await buka(R); await detail(R, KHIMAR, TOTAL('Total Biaya Tercatat'), 330); await R.segmen('14'); const H = { css: '.fixed', t: /Hitung HPP Otomatis/, n: -1 };
    await R.sorot(TOTAL('Total Biaya Tercatat'), { k: 93, w: 'Total', w2: 'Rp350.000', nama: 'Total Biaya Rp350.000', tepi: 4 });
    await R.sorot({ t: 'HPP / pcs', naik: 2 }, { k: 93, w: 'Berapa', w2: -0.05, nama: 'modal satu khimar', tepi: 4 });
    await R.klik(tombol('Hitung HPP'), { k: 94, w: 'Hitung', nama: 'Hitung HPP', muat: { t: 'Hitung HPP Otomatis' } });
    await R.sorot({ t: /^HPP \/ pcs$/i, dalam: H, naik: 1 }, { k: 95, w: 'Rp35.000', w2: -0.05, nama: 'HPP Rp35.000 per pcs', tepi: 0 });
    await R.sorot({ t: /^jual Rp 60\.000/, dalam: H, naik: 1 }, { k: 96, w: 'Rp60.000,', w2: -0.05, nama: 'dijual Rp60.000, untung Rp25.000', tepi: 5 });
    await R.sorot({ css: 'input', dalam: H, n: -1 }, { k: 97, w: 'Ubah', w2: -0.05, nama: 'HPP tiap warna', tepi: 3 });
  },
  s14b: async (R) => { // (*)
    await buka(R, { tulis: true }); await R.segmen('14', true);
    await R.klik(tombol('Terapkan ke Varian'), { k: 98, w: 'Terapkan', nama: 'Terapkan ke Varian', muat: async () => { await R.page.waitForFunction(() => !/Hitung HPP Otomatis/.test(document.body.innerText), null, { timeout: 30000 }); await R.jeda(1500); } });
    await pagar(R); await R.gulir(TOTAL('Total Produksi \\(HPP\\)'), 300, { k: 99, w: 0.0, ms: 300 });
    await R.sorot(TOTAL('Total Produksi \\(HPP\\)'), { k: 99, w: 'HPP,', w2: -0.05, nama: 'HPP sudah terisi', tepi: 4 });
    await R.sorot(TOTAL('Total Biaya Tercatat'), { k: 100, w: 'semua', w2: 'tercatat', nama: 'semua biaya tercatat dulu', tepi: 4 });
    await R.sorot(tombol('Hitung HPP'), { k: 100, w: 'hitung', w2: -0.05, nama: 'baru Hitung HPP', tepi: 3 });
  },
  // 15. Lihat semua kekurangan.
  s15: async (R) => {
    await buka(R, { perluHpp: true }); await board(R); await R.segmen('15'); const chip = (t) => ({ css: 'main button', t: new RegExp(`^${t}`), n: 0 });
    await R.sorot(chip('Belum Lunas'), { k: 101, w: 'belum', w2: -0.05, nama: 'yang belum lunas', tepi: 3 });
    await R.klik(R.nav('Akun'), { k: 102, w: 'Akun,', nama: 'Akun', muat: async () => { await R.el(menu('Biaya Produksi'), 20000); await R.jeda(700); } });
    await R.gulir(menu('Biaya Produksi'), 400, { k: 102, w: 'Akun,', ms: 450 });
    await R.klik(menu('Biaya Produksi'), { k: 102, w: 'Biaya', nama: 'Biaya Produksi', muat: async () => { await R.el(menu('Laporan Biaya Produksi'), 20000); await R.jeda(500); } });
    await R.klik(menu('Laporan Biaya Produksi'), { k: 102, w: 'Laporan', nama: 'Laporan Biaya Produksi', muat: async () => { await R.el('Arus Kas Keluar', 20000); await R.jeda(1500); } });
    await R.klik(chip('Bulan Ini'), { k: 103, w: 'bulannya.', nama: 'Bulan Ini', muat: async () => { await R.jeda(900); } });
    await R.sorot({ t: 'Arus Kas Keluar', naik: 3 }, { k: 103, w: 'uang', w2: -0.05, nama: 'uang yang keluar bulan ini', tepi: 4 });
    await R.sorot([{ t: /^Produksi Rp/ }, { t: /^Ongkir Rp/ }], { k: 104, w: 'Produksi', w2: 'dipisah,', nama: 'Produksi dan Ongkir', tepi: 4 });
    await R.sorot({ t: 'Sumber Dana', naik: 1 }, { k: 104, w: 'sumber', w2: -0.05, nama: 'sumber dana', tepi: 4 });
    await R.gulir({ t: /^Posisi di luar toko$/i }, 160, { k: 105, w: 'Turun', ms: 900 });
    await R.sorot({ t: /^Posisi di luar toko$/i }, { k: 105, w: 'Posisi', w2: -0.05, nama: 'Posisi di luar toko', tepi: 4 });
  },
  s15b: async (R) => {
    await buka(R, { perluHpp: true }); await R.segmen('15', true);
    const P = (n) => ({ css: 'main a, main button, main div', t: new RegExp(`^${n}.*Jumlah Rp`), n: -1 });
    await R.gulir({ t: 'Gamis Raisa' }, 330, { k: 106, w: 0.0, ms: 400 });
    await R.sorot(P('Gamis Raisa'), { k: 106, w: 'produk', w2: 'dibayar,', nama: 'sudah dibayar, belum datang', tepi: 2 });
    await R.sorot([{ t: 'Belum Lunas', n: 0 }, { t: 'Belum Ready', n: 0 }], { k: 106, w: 'belum', w2: -0.05, nama: 'Belum Lunas, Belum Ready', tepi: 4 });
    await R.gulir({ t: 'Total Kekurangan' }, 300, { k: 107, w: 0.0, ms: 250 });
    await R.sorot({ t: 'Total Kekurangan', naik: 1 }, { k: 107, w: 'Kekurangan', w2: -0.05, nama: 'Total Kekurangan', tepi: 5 });
    await board(R); await R.diam({ k: 108, w: 0.02, label: 'Pre Order, tab Produksi' });
    await R.sorot({ css: 'button', t: /^Produksi$/, n: 0 }, { k: 108, w: 'Produksi,', w2: -0.02, nama: 'Produksi', tepi: 0 });
    await R.klik({ css: 'main button', t: /^Belum Lunas/, n: 0 }, { k: 108, w: 'Belum', nama: 'Belum Lunas', muat: async () => { await R.jeda(900); } });
  },
  s15c: async (R) => {
    await buka(R, { perluHpp: true }); await R.segmen('15', true); R.potong(21); await board(R); await R.ketuk({ css: 'main button', t: /^Belum Lunas/, n: 0 }); await R.jeda(900); await R.diam({ k: 108, w: 'Lunas.', label: 'Belum Lunas', ...T });
    await R.buka('/admin/laporan/biaya-produksi'); await R.el('Arus Kas Keluar', 20000); await R.jeda(1200); await R.ketuk({ css: 'main button', t: /^Bulan Ini/, n: 0 }); await R.jeda(900); await keY(R, { css: 'main button', t: /^Perlu HPP/ }, 250);
    await R.diam({ k: 109, w: 0.02, label: 'Laporan Biaya Produksi' });
    await R.sorot({ css: 'main button', t: /^Perlu HPP/ }, { k: 109, w: 'Perlu', w2: 'HPP?', nama: 'Perlu HPP', tepi: 3 });
    await R.klik(tombol('Atur HPP', 0), { k: 109, w: 'Atur', nama: 'Atur HPP', muat: async () => { await R.jeda(1200); } });
    await R.sorot({ css: '.fixed input', n: 0 }, { k: 109, w: 'lengkapi', w2: -0.05, nama: 'total modalnya', tepi: 3 });
  },
  s15d: async (R) => {
    await buka(R, { perluHpp: true }); await R.segmen('15', true);
    await R.buka('/admin/laporan/biaya-produksi'); await R.el('Arus Kas Keluar', 20000); await R.jeda(1200); await R.ketuk({ css: 'main button', t: /^Bulan Ini/, n: 0 }); await R.jeda(900);
    await R.diam({ k: 110, w: 0.02, label: 'Laporan Biaya Produksi' });
    await R.sorot(tombol('PDF'), { k: 110, w: 'PDF', w2: 'PDF', nama: 'PDF', tepi: 3 }); await R.sorot(tombol('Excel'), { k: 110, w: 'Excel.', w2: -0.05, nama: 'Excel', tepi: 3 });
  },
  // 16. Setelan Biaya Produksi. Pilihan dan kategori TIDAK tersimpan: semua tulisan dijawab tiruan.
  s16: async (R) => {
    await buka(R); await R.page.context().route((u) => /\/rest\/v1\//.test(u.href), (r) => { const m = r.request().method(); if (m === 'GET' || m === 'HEAD' || m === 'OPTIONS' || /\/rpc\//.test(r.request().url())) return r.fallback(); console.log('  TIRUAN', m, r.request().url().slice(0, 100)); return r.fulfill({ status: 201, headers: { 'access-control-allow-origin': '*' }, json: [] }); });
    await R.buka('/admin/biaya-produksi'); await R.el(menu('Setelan Biaya Produksi'), 20000); await R.jeda(600); await R.segmen('16');
    await R.klik(menu('Setelan Biaya Produksi'), { k: 111, w: 'Setelan', nama: 'Setelan Biaya Produksi', muat: async () => { await R.el('Mode Default Toko', 20000); await R.jeda(1500); } });
    const mode = (t) => ({ css: 'main button', t: new RegExp(`^${t} \\S+ `), n: 0 });
    await R.klik(mode('Produksi Sendiri'), { k: 112, w: 'Produksi', nama: 'Produksi Sendiri', muat: async () => { await R.el({ t: /^Mode default toko: Produksi Sendiri/ }, 15000); await R.jeda(300); } });
    await R.sorot({ t: /^Mode default toko: Produksi Sendiri/ }, { k: 112, w: 'langsung', w2: -0.05, nama: 'langsung tersimpan', tepi: 5 });
    await R.sorot(mode('Produksi Sendiri'), { k: 113, w: 'ikut', w2: -0.05, nama: 'produk lain ikut pilihan ini', tepi: 0 });
    await R.gulir({ t: 'Kategori Biaya' }, 180, { k: 114, w: 0.0, ms: 500 });
    await R.sorot({ t: 'Kategori Biaya' }, { k: 114, w: 'Kategori', w2: 'Biaya,', nama: 'Kategori Biaya', tepi: 5 });
    await R.sorot({ css: 'button[aria-label="Ganti nama"]', n: 0 }, { k: 114, w: 'nama', w2: -0.05, nama: 'ganti nama', tepi: 6 });
    await R.gulir(tombol('Tambah Kategori'), 420, { k: 115, w: 0.0, ms: 550 });
    await R.klik(tombol('Tambah Kategori'), { k: 115, w: 'Tambah', nama: 'Tambah Kategori', muat: async () => { await R.el({ css: 'input[placeholder^="Nama kategori"]' }, 8000); await R.jeda(400); } });
    await R.klik({ css: 'input[placeholder^="Nama kategori"]' }, { k: 115, w: 'tulis', nama: 'Nama kategori' }); await R.ketik('Biaya Sablon', { k: 115, w: 'Biaya', per: 0.06 });
  },
  // 17. Laba Rugi, Biaya Operasional, izin karyawan. Semua angkanya tiruan.
  s17: async (R) => {
    const c = R.page.context(); await c.unrouteAll({ behavior: 'ignoreErrors' }); await R.page.unrouteAll({ behavior: 'ignoreErrors' }); await require('./A23-tiruan.cjs')(R.page, { kejadian: 12, ongkirProduksi: 80000 });
    const rk = (t) => ({ t: new RegExp(`^${t}$`, 'i'), naik: 'kartu', lebar: 120, n: 0 });
    await R.buka('/admin/laporan/laba-rugi'); await R.el(rk('Laba Bersih'), 20000); await R.jeda(1200); await keY(R, rk('Modal Barang Terjual'), 300); await R.segmen('17');
    await R.sorot(rk('Laba Bersih'), { k: 116, w: 'labanya', w2: -0.05, nama: 'Laba Bersih', tepi: 0 });
    await R.sorot(rk('Modal Barang Terjual'), { k: 117, w: 'Biaya', w2: -0.05, nama: 'Modal Barang Terjual', tepi: 0 });
    const O = { css: 'tr', t: /^Ongkir Barang Masuk/, n: 0 }; await R.gulir(O, 380, { k: 118, w: 0.0, ms: 700 });
    await R.sorot(O, { k: 118, w: 'Laba', w2: -0.05, nama: 'Ongkir Barang Masuk', tepi: 0 });
    await R.buka('/admin/biaya'); await R.el(tombol(/Catat Biaya$/), 20000); await R.jeda(1500); await R.diam({ k: 119, w: 0.02, label: 'Biaya Operasional' });
    await R.sorot({ t: /^Biaya Desember/i, naik: 'kartu', lebar: 250 }, { k: 119, w: 'Biaya', w2: -0.05, nama: 'Biaya Operasional', tepi: 0 });
  },
  s17b: async (R) => {
    const c = R.page.context(); await c.unrouteAll({ behavior: 'ignoreErrors' }); await R.page.unrouteAll({ behavior: 'ignoreErrors' }); await require('./A23-tiruan.cjs')(R.page, { kejadian: 1, kategoriBaru: true, jenisBaru: true });
    const J = { css: 'select[aria-label="Jenis kategori Foto Produk"]' }; await R.segmen('17', true);
    await R.buka('/admin/biaya/kategori'); await R.el(J, 20000); await R.jeda(1200); await keY(R, J, 380); await R.diam({ k: 120, w: 0.02, label: 'Kategori Biaya' });
    await R.sorot(J, { k: 120, w: 'Biaya', w2: 'juga,', nama: 'Biaya Produksi', tepi: 4 });
    await R.sorot({ ...J, naik: 2 }, { k: 120, w: 'foto', w2: -0.05, nama: 'foto dan sampel', tepi: 0 });
  },
  s17c: async (R) => {
    const c = R.page.context(); await c.unrouteAll({ behavior: 'ignoreErrors' }); await R.page.unrouteAll({ behavior: 'ignoreErrors' }); await require('./A15-tiruan.cjs')(R.page, { rani: true });
    const tab = { css: '.sticky button', t: 'Perizinan Admin' }, rani = { css: 'section button', t: /Rani Amelia (\(Saya\) )?Admin/ }, G = { css: 'button[aria-expanded]', t: /^Keuangan & Laporan/ }, I = { css: 'button[role=switch]', t: /^Biaya produksi & HPP/ };
    const buka2 = async () => { await R.buka('/admin/settings/admin-management'); await R.el(tab, 20000); await R.jeda(900); }, izin = async () => { await R.ketuk(rani); await R.el(G, 10000); await R.ketuk(G); await R.jeda(700); await (await R.el(I)).evaluate((e) => e.scrollIntoView({ block: 'center' })); await R.jeda(500); };
    await buka2(); await R.ketuk(tab); await izin(); await R.segmen('17', true); R.potong(11); await R.diam({ k: 121, w: 0.02, label: 'izin Rani Amelia' });
    await R.klik(I, { k: 121, w: 'Biaya', nama: 'Biaya produksi & HPP' }); await R.jeda(500); await R.diam({ k: 121, w: 'HPP.', label: 'izin menyala', ...T });
    await buka2(); await R.diam({ k: 122, w: 0.02, label: 'Manajemen Admin' });
    await R.sorot({ t: /^Manajemen & Perizinan Admin$/, n: 0 }, { k: 122, w: 'Manajemen', w2: 'Admin,', nama: 'Manajemen Admin', tepi: 4 });
    await R.klik(tab, { k: 122, w: 'Perizinan', nama: 'Perizinan Admin', muat: 'Rani Amelia' });
    await izin(); await R.diam({ k: 123, w: 0.02, label: 'izin Rani Amelia' });
    await R.sorot(I, { k: 123, w: 'izin', w2: -0.05, nama: 'izin Biaya produksi & HPP', tepi: 0 });
  },
  // 18. Kebiasaan yang disarankan.
  s18: async (R) => {
    await R.page.unrouteAll({ behavior: 'ignoreErrors' }); const DP1 = { css: 'main button', t: /^DP 1 Rp/, n: 0 }; await buka(R, { perluHpp: true }); await detail(R, GAMIS); await R.ketuk(DP1); await R.jeda(900); await keY(R, DP1, 260); await R.segmen('18');
    await R.sorot(DP1, { k: 124, w: 'langsung', w2: 'catat', nama: 'catat DP 1', tepi: 2 });
    await R.sorot({ css: 'main button, main label', t: /Bukti$/, n: -1 }, { k: 124, w: 'lampirkan', w2: -0.05, nama: 'bukti transfer', tepi: 5 });
    await invoice(R); await R.diam({ k: 125, w: 0.02, label: 'Tagihan supplier' });
    await R.sorot({ t: 'Rincian per Varian', naik: 'kartu', lebar: 250 }, { k: 125, w: 'cocokkan', w2: -0.05, nama: 'cocokkan tagihan', tepi: 0 });
    await R.buka('/admin/laporan/biaya-produksi'); await R.el('Arus Kas Keluar', 20000); await R.jeda(1500); await keY(R, 'Total Kekurangan', 330); await R.diam({ k: 126, w: 0.02, label: 'Laporan Biaya Produksi' });
    await R.sorot({ t: 'Total Kekurangan', naik: 1 }, { k: 126, w: 'Total', w2: -0.05, nama: 'Total Kekurangan', tepi: 5 });
    await board(R); await R.diam({ k: 127, w: 0.02, label: 'Pre Order, tab Produksi' });
    await R.sorot(kartu('Khimar Raisa'), { k: 127, w: 'satu', w2: -0.05, nama: 'satu produk dulu', tepi: 0 });
    await R.diam({ k: 128, w: 0.02, label: 'Selamat bekerja' });
  },
};
const PRODUKSI = { css: 'main button', t: /^Produksi (Belum|Rp)/, n: -1 }, NABILA = '974faf91-c9b8-4ed8-a2e5-354f0c7f030d';
const LEMBAR = { css: '.fixed', t: /Bayar Biaya Produksi/, n: -1 }, BAYAR = { css: '.fixed button, .sticky button, button', t: /^Bayar$/, n: -1 };
const USUL = (t) => ({ css: 'main button', t: new RegExp(`^= ${t}`) });
const rek = (t) => ({ css: 'main button', t: new RegExp(`^${t}`) });
module.exports = s;
