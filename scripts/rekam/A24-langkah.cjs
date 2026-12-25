/**
 * Langkah rekam A24 (Kasir di laptop, LAYAR=laptop), dijalankan reel.cjs. `sNN` = potongan langkah NN; k = nomor kalimat, w = kata di A24-waktu-kata.json atau detik.
 * Transaksi hanya sampai ke toko contoh kalau BAYAR=1 (s05, s08, s12, s13) dan pembatalan kalau BATAL=1 (s15): masing-masing sekali saja. Tanpa itu jawabannya tiruan
 * (latihan). Rekening QRIS dan E-Wallet, izin admin (s16), dan saldo bank = tiruan; tidak ada setelan toko yang disimpan.
 */
const tiruanAdmin = require('./A15-tiruan.cjs');
const KASIR = '/admin/kasir', ADMIN = 'contoh.kelolify.com/admin', TOKO = 'contoh.kelolify.com', CITRA = '3369ce69-478c-4878-9d96-46e1b7ef8763';
const T = { tempat: true };
const SCAN = { css: 'input[placeholder^="Scan barcode"]' }, kolom = (p, n = 0) => ({ css: `input[placeholder^="${p}"]`, n }), aria = (a, n = 0) => ({ css: `[aria-label="${a}"]`, n });
const b = (t, n = 0) => ({ css: 'button, a', t, n }), KANAN = { css: '[class*="grid-cols-[1fr_400px]"] > div:last-child' }, KIRI = { css: '[class*="grid-cols-[1fr_400px]"] > div:first-child' };
const baris = (n) => ({ css: 'div.items-center[class*="92px"]', n }), diBaris = (n, x) => ({ ...x, dalam: baris(n) }), harga = (n) => diBaris(n, { css: 'input[inputmode=numeric]', n: 0 }), disk = (n) => diBaris(n, { css: 'input[inputmode=numeric]', n: 1 });
const metode = (t) => ({ css: '.grid-cols-3 button', t }), bayar = { css: 'button', t: /^Bayar Rp/ }, TERIMA = { css: 'input[placeholder="0"].h-11' }, totalBesar = { t: 'Total', naik: 1, dalam: KANAN }, DISKON = { css: 'input.w-28.h-8' };
const wadah = { css: '[class*="shopeeSoft/50"]', dalam: KANAN }, NOMINAL = (n) => ({ css: 'input[placeholder="Nominal"]', n }), pilih = (n) => ({ css: 'select', n, dalam: KANAN }), struk = (t) => ({ t, dalam: { struk: true } });
const jawab = (r, isi) => r.fulfill({ status: 200, headers: { 'access-control-allow-origin': r.request().headers().origin || '*', 'access-control-allow-credentials': 'true', 'access-control-allow-headers': '*' }, contentType: 'application/json', body: JSON.stringify(isi) });
const rek = (n, type, name, no) => ({ id: `24a24a24-0000-4000-8000-00000000000${n}`, type, name, account_number: no, account_holder: 'Toko Contoh', qris_image_url: null, is_active: true, buyer_visible: true });

/** Pagar di peramban perekam: tulisan ke server diblokir kecuali transaksi yang memang direkam. */
async function pagar(R) {
  const ctx = R.page.context(); await ctx.unrouteAll({ behavior: 'ignoreErrors' });
  // SEBELUM=<nomor struk>: potret ulang pembatalan yang sudah tersimpan. Struk itu tampil seperti sebelum dibatalkan sampai "Ya, Batalkan" diklik.
  let sebelum = Number(process.env.SEBELUM) || null;
  await ctx.route('**/rest/v1/**', async (r) => {
    const q = r.request(), u = new URL(q.url()), m = q.method(), [, rpc, t] = u.pathname.match(/\/rest\/v1\/(rpc\/)?(\w+)$/) || [];
    if (m === 'OPTIONS') return r.fallback();
    if (rpc) {
      if (t === 'pos_checkout') { const x = q.postDataJSON(); console.log(`  ${process.env.BAYAR ? 'BAYAR SUNGGUHAN' : 'bayar tiruan'} ${JSON.stringify(x.p_payments)} diskon ${x.p_discount}`); if (process.env.BAYAR) return r.fallback(); const total = x.p_payments.reduce((a, p) => a + p.amount, 0); return jawab(r, { sale_id: '24a24a24-0000-4000-8000-000000000099', sale_no: 999, subtotal: total + x.p_discount, discount: x.p_discount, total, change: Math.max(0, (x.p_payments[0].tendered ?? 0) - total) }); }
      if (/void/.test(t)) { sebelum = null; console.log(process.env.BATAL ? '  BATAL SUNGGUHAN' : '  batal tiruan'); return process.env.BATAL ? r.fallback() : jawab(r, null); }
      if (/^(log_|set_|save_|update_|delete_|create_|mark_|admin_(set|save|update|delete|create|mark|adjust))/.test(t)) { console.log(`  DIBLOKIR rpc ${t}`); return jawab(r, null); }
      return r.fallback();
    }
    if (m !== 'GET' && m !== 'HEAD') { console.log(`  DIBLOKIR ${m} ${t}`); return jawab(r, []); }
    if (t === 'payment_accounts') { const h = await r.fetch(), a = await h.json(); if (!Array.isArray(a)) return r.fulfill({ response: h, json: a }); const c = a.find((x) => x.name === 'BCA' && x.is_active); return r.fulfill({ response: h, json: [c, { ...c, ...rek(1, 'qris', 'QRIS Toko Contoh', null) }, { ...c, ...rek(2, 'ewallet', 'DANA', '081200001500') }].filter(Boolean) }); }
    if (t === 'pos_sales' && sebelum) {
      if (!u.searchParams.has('id')) u.searchParams.append('sale_no', 'not.in.(193,253,254)');
      const st = u.searchParams.get('status'); if (st === 'eq.voided') u.searchParams.append('sale_no', 'eq.-1'); if (st === 'eq.completed') u.searchParams.delete('status');
      if (m === 'HEAD') return r.fallback({ url: u.toString() });
      const h = await r.fetch({ url: u.toString() }), a = await h.json(), n = (x) => (x && x.status === 'voided' ? { ...x, status: 'completed', voided_at: null, void_reason: null } : x);
      return r.fulfill({ response: h, json: Array.isArray(a) ? a.map(n) : n(a) });
    }
    if (t === 'pos_sales' && !u.searchParams.has('id')) { u.searchParams.append('sale_no', 'not.in.(193,253,254)'); return r.fallback({ url: u.toString() }); }
    if (t === 'customer_summary') { u.searchParams.append('full_name', 'not.ilike.*UJI*'); return r.fallback({ url: u.toString() }); }
    if (t === 'bank_balances' && m === 'GET') { const h = await r.fetch(), a = await h.json(); return r.fulfill({ response: h, json: Array.isArray(a) ? a.filter((x) => x.kind === 'cash' || /^BCA/.test(x.label)) : a }); }
    return r.fallback();
  });
}
const kasir = async (R) => { await R.buka(KASIR); await R.el(SCAN); await R.jeda(2500); await R.tenang(); };
/** Scan di luar kamera. */
const scan = async (R, sku) => { const h = await R.el(SCAN); await h.fill(sku); await h.press('Enter'); await R.jeda(1300); await R.tenang(); };
const isi = async (R, d, v) => { const h = await R.el(d); await h.evaluate((e) => { e.focus(); e.select?.(); }); await R.page.keyboard.type(v); await R.jeda(150); };
const kanan = (R, y) => R.page.evaluate((y) => { document.querySelector('[class*="grid-cols-[1fr_400px]"] > div:last-child').scrollTop = y; }, y);
const orang = async (R, n) => { await R.ketuk(b(/^Pembeli Umum/)); await isi(R, kolom('Cari nama, toko'), n); await R.jeda(1500); await R.ketuk({ css: '.max-h-72 button', t: new RegExp(`^${n}`) }); await R.jeda(1500); };
/** Halaman lain dibuka di tab kedua supaya isi Kasir tidak hilang. */
const tab2 = async (R, u, siap) => { R.kasir = R.page; const p = await R.page.context().newPage(); await p.setViewportSize({ width: 1120, height: 640 }); await R.pindah(p); await R.buka(u); if (siap) await R.el(siap, 20000); await R.jeda(1500); };
const tutup2 = async (R) => { const p = R.page; await R.pindah(R.kasir); await p.close(); };
const klikPilih = (R, d, o) => R.klik(d, { ...o, aksi: (h) => h.evaluate((e) => window.__pilihan(e)) });
const klikOpsi = (R, d, t, o) => R.klik({ css: '#pilihan div', t }, { ...o, aksi: async (h) => { const teks = await h.innerText(); await (await R.el(d)).selectOption({ label: teks }); await R.page.evaluate(() => document.getElementById('pilihan')?.remove()); } });

const L = module.exports = {
  /** Coba-coba di luar kamera: `JS` = isi fungsi (R). */
  coba: async (R) => { await pagar(R); await eval(`(async()=>{${require('fs').readFileSync(process.env.JS, 'utf8')}})()`); await R.foto('sekarang'); },
  mulai: async (R) => { await pagar(R); await kasir(R); await R.page.evaluate(() => localStorage.removeItem('galea-pos-parked')); await R.foto('sekarang'); await R.teks(600); },

  // 1. Kapan memakai Kasir.
  s01: async (R) => {
    await pagar(R); await kasir(R); for (const s of ['TNKSA1', 'TNKSA1', 'PSHMN1']) await scan(R, s); await R.ketuk(metode('Tunai')); await kanan(R, 0);
    await R.segmen('01'); R.butir()[0].situs = ADMIN;
    await R.sorot([baris(0), baris(1)], { k: 2, w: 'Barangnya', w2: 'dipilih,', nama: 'barang', tepi: -3 });
    await R.sorot(wadah, { k: 2, w: 'dibayar,', w2: -0.05, nama: 'total', tepi: 0 });
    await tab2(R, '/product/tunik-salma', /^Stok tersedia/); await R.jeda(2500); await R.diam({ k: 3, w: 'buku,', label: 'halaman toko', situs: TOKO });
    await R.sorot({ t: /^Stok tersedia/ }, { k: 3, w: 'stok', w2: -0.05, nama: 'stok di web', tepi: 6 });
    await R.sorot(b(/^Tambah ke Keranjang$/), { k: 4, w: 'masih', w2: -0.05, nama: 'Tambah ke Keranjang', tepi: 4 });
    await tutup2(R); await kasir(R); await R.diam({ k: 5, w: 'kita', label: 'Kasir', situs: ADMIN });
    await R.sorot({ ...SCAN, naik: 1 }, { k: 5, w: 'dari', w2: -0.05, nama: 'kolom scan', tepi: 3 });
    await R.klik(b('Cari'), { k: 6, w: 'hanya', nama: 'Cari' });
    await R.sorot(kolom('Cari nama produk'), { k: 6, w: 'Ready', w2: -0.05, nama: 'barang ready stock', tepi: 3 });
    await tab2(R, '/admin/customers', kolom('Cari nama, toko')); await isi(R, kolom('Cari nama, toko'), 'Citra'); await R.jeda(3000); await R.diam({ k: 7, w: 'Kalau', label: 'Daftar Pelanggan' });
    await R.sorot(b(/^Buat Pesanan/), { k: 7, w: 'catat', w2: -0.05, nama: 'Buat Pesanan', tepi: 4 }); await tutup2(R);
  },
  // 2. Buka Kasir.
  s02: async (R) => {
    await pagar(R); await R.buka('/admin'); await R.jeda(2500); await R.segmen('02');
    const menu = { css: 'aside a, nav a', t: 'Kasir (POS)' }, judul = { css: 'aside *, nav *', t: /^Penjualan & Pembelian$/i, n: -1 };
    await R.sorot({ css: 'aside, nav', t: /Panel Admin/i }, { k: 8, w: 'laptop', w2: -0.05, nama: 'halaman admin', tepi: -2 });
    await R.gulir(judul, 250, { k: 9, w: 'cari', ms: 700 });
    await R.sorot(judul, { k: 9, w: 'Penjualan', w2: 'Pembelian,', nama: 'Penjualan & Pembelian', tepi: 4 });
    await R.klik(menu, { k: 9, w: 'Kasir', nama: 'Kasir (POS)', muat: async () => { await R.el(SCAN, 30000); await R.jeda(2500); } });
    await R.sorot(KIRI, { k: 10, w: 'Di', w2: 'belanjaan.', nama: 'barang belanjaan', tepi: 2 });
    await R.sorot(KANAN, { k: 10, w: 'kanan', w2: -0.05, nama: 'pelanggan dan pembayaran', tepi: 2 });
    await R.sorot({ t: /^Hari Ini$/i, naik: 1 }, { k: 11, w: 'Hari', w2: -0.05, nama: 'Hari Ini', tepi: 5 });
  },
  // 3. Scan.
  s03: async (R) => {
    await pagar(R); await kasir(R); await R.segmen('03');
    const label = (...a) => R.page.evaluate((a) => window.__label(...a), a);
    await label('Tunik Salma', 'Denim / M', 'TNKSA1', true); await R.diam({ k: 12, w: 'Tunik', label: 'Tunik Salma', ...T });
    await label('Pashmina Kaira', 'Dusty', 'PSHMN1', true); await R.diam({ k: 12, w: 'Pashmina', label: 'Pashmina Kaira', ...T });
    await label(); await R.diam({ k: 13, w: 0.05, label: 'Kasir', ...T });
    await R.sorot({ ...SCAN, naik: 1 }, { k: 13, w: 'scan', w2: 'barcode', nama: 'kolom scan', tepi: 3 });
    await label('Tunik Salma', 'Denim / M', 'TNKSA1'); await R.diam({ k: 13, w: 'lalu', label: 'label barang', ...T });
    await label(); await scan(R, 'TNKSA1'); await R.diam({ k: 14, w: 'langsung', label: 'Tunik Salma masuk', ...T });
    await R.sorot(baris(0), { k: 14, w: 'lengkap', w2: -0.05, nama: 'warna, ukuran, harga', tepi: -3 });
    await label('Tunik Salma', 'Denim / M', 'TNKSA1'); await R.diam({ k: 15, w: 'cukup', label: 'label lagi', ...T });
    await label(); await scan(R, 'TNKSA1'); await R.diam({ k: 15, w: 'Jumlahnya', label: 'jumlah 2', ...T });
    await R.sorot(diBaris(0, { css: 'input.w-10' }), { k: 15, w: 'jadi', w2: -0.02, nama: 'jumlah 2', tepi: 4 });
    await R.sorot(aria('Kurangi'), { k: 16, w: 'klik', w2: 'minus.', nama: 'minus', tepi: 3 });
    await R.sorot(aria('Hapus'), { k: 16, w: 'klik#2', w2: -0.05, nama: 'hapus', tepi: 3 });
    await R.sorot(diBaris(0, { t: /^stok 20$/ }), { k: 17, w: 'Jumlahnya', w2: -0.05, nama: 'sisa stok', tepi: 5 });
    await R.klik(SCAN, { k: 18, w: 'Belum', nama: 'kolom scan' });
    await R.ketik('TNKSA9', { k: 18, w: 'Ketik', per: .12 });
    await R.sorot({ ...SCAN, naik: 1 }, { k: 18, w: 'tekan', w2: -0.05, nama: 'tekan Enter', tepi: 3 });
    await R.sorot({ ...SCAN, naik: 1 }, { k: 19, w: 'pastikan', w2: -0.05, nama: 'kolom scan', tepi: 3 });
    await scan(R, 'TNKSA9'); await R.diam({ k: 20, w: 'muncul', label: 'tulisan merah', ...T });
    await R.sorot({ css: '.bg-rose-50.text-rose-600' }, { k: 20, w: 'baca', w2: -0.05, nama: 'tulisan merah', tepi: 3 });
  },
  // 4. Cari.
  s04: async (R) => {
    await R.segmen('04'); const Q = kolom('Cari nama produk'), hasil = (t) => ({ css: '.max-h-56 button', t });
    await R.klik(b('Cari'), { k: 21, w: 'Cari.', nama: 'Cari' });
    await (await R.el(Q)).click(); await R.ketik('pashmina kaira', { k: 22, w: 'Ketik', per: .08 });
    await R.jeda(1500); await R.el(hasil(/Dusty/)); await R.diam({ k: 22, w: 'lalu', label: 'hasil', ...T });
    await R.sorot([hasil(/Dusty/), hasil(/Sage/)], { k: 23, w: 'Di', w2: -0.05, nama: 'stok dan harga', tepi: -1 });
    await R.klik(hasil(/Dusty/), { k: 24, w: 'Sekarang', nama: 'Dusty' });
    await R.sorot({ t: /^2 jenis · 3 pcs/ }, { k: 24, w: 'ada', w2: 'pcs,', nama: '3 pcs', tepi: 5 });
    await R.sorot(totalBesar, { k: 24, w: 'totalnya', w2: -0.05, nama: 'total', tepi: 2 });
  },
  // 5. Tunai.
  s05: async (R) => {
    await pagar(R); await R.segmen('05'); const kembali = { css: '[class*="bg-leaf/10"]', t: /^Kembalian/ };
    await R.sorot([{ t: /^Metode Pembayaran/i }, metode('Saldo')], { k: 25, w: 'Metode', w2: 'dulu.', nama: 'Metode Pembayaran', tepi: 4 });
    await R.klik(metode('Tunai'), { k: 26, w: 'Tunai.', nama: 'Tunai' });
    await R.gulir(TERIMA, 330, { k: 26, w: 'Uang', ms: 450 });
    await R.klik(TERIMA, { k: 26, w: 'Rp400.000,', nama: 'Uang Diterima' });
    await R.ketik('400000', { k: 26, w: 'ketik', per: .16 });
    await R.sorot(kembali, { k: 27, w: 'Kembaliannya', w2: -0.05, nama: 'Kembalian', tepi: 2 });
    await isi(R, TERIMA, '300000'); await R.gulir(bayar, 575, { k: 28, w: 0.0, ms: 300 }); await R.diam({ k: 28, w: 'uangnya', label: 'uang kurang', ...T });
    await R.sorot(bayar, { k: 28, w: 'tombol', w2: -0.05, nama: 'Bayar belum bisa', tepi: 2 });
    await isi(R, TERIMA, '400000'); await R.diam({ k: 29, w: 'Cek', label: 'uang cukup', ...T });
    await R.sorot(totalBesar, { k: 29, w: 'barang', w2: 'totalnya,', nama: 'total', tepi: 2 });
    await R.klik(bayar, { k: 29, w: 'Bayar.', nama: 'Bayar', muat: /^Transaksi .* Berhasil$/ });
    await R.sorot({ t: /^Transaksi .* Berhasil$/ }, { k: 30, w: 'Transaksi', w2: 'berhasil,', nama: 'berhasil', tepi: 5 });
    await tab2(R, '/product/tunik-salma', /^Stok tersedia/); await R.jeda(2500); await R.diam({ k: 30, w: 'dan', label: 'halaman toko', situs: TOKO });
    await R.sorot({ t: /^Stok tersedia/ }, { k: 30, w: 'stok', w2: -0.05, nama: 'stok berkurang', tepi: 6 }); await tutup2(R);
    await tab2(R, '/admin/saldo-bank', /^Tunai \/ Kas Toko$/); await R.diam({ k: 31, w: 'Uang', label: 'Saldo Bank', situs: ADMIN });
    await R.sorot({ t: 'Tunai / Kas Toko', naik: 'kartu' }, { k: 31, w: 'otomatis', w2: -0.05, nama: 'Tunai / Kas Toko', tepi: 1 }); await tutup2(R);
  },
  // 6. Struk.
  s06: async (R) => {
    await pagar(R); await R.segmen('06');
    await R.klik(b('Cetak Struk'), { k: 32, w: 'Cetak', nama: 'Cetak Struk', muat: struk(/Kembalian$/) });
    await R.sorot([{ css: 'tr.item', n: 0, dalam: { struk: true } }, { css: 'tr.item', n: -1, dalam: { struk: true } }], { k: 33, w: 'daftar', w2: 'barang,', nama: 'daftar barang', tepi: 3 });
    await R.sorot([{ css: 'tr', t: /^(↳ )?Diterima/, dalam: { struk: true } }, { css: 'tr', t: /^(↳ )?Kembalian/, dalam: { struk: true } }], { k: 33, w: 'uang', w2: -0.05, nama: 'uang dan kembalian', tepi: 3 });
    await tab2(R, '/admin/settings/print', b('Struk Kasir')); await R.ketuk(b('Struk Kasir')); await R.diam({ k: 34, w: 'Ukuran', label: 'Pengaturan Print' });
    await R.sorot(b('Struk Kasir'), { k: 34, w: 'diatur', w2: -0.05, nama: 'Struk Kasir', tepi: 3 }); await tutup2(R);
    await R.page.evaluate(() => document.getElementById('struk')?.remove()); await R.diam({ k: 35, w: 'Setelah', label: 'kembali' });
    await R.klik(b('Transaksi Baru'), { k: 35, w: 'Baru', nama: 'Transaksi Baru' });
  },
  // 7. Pelanggan.
  s07: async (R) => {
    await pagar(R); await kasir(R); await R.segmen('07');
    await R.sorot(b(/^Pembeli Umum/), { k: 36, w: 'Anisa,', w2: -0.05, nama: 'Pembeli Umum', tepi: 3 });
    await scan(R, 'TNKSA1'); await R.diam({ k: 37, w: 'Tunik', label: 'Tunik Salma', ...T });
    await scan(R, 'PSHMN1'); await scan(R, 'PSHMN1'); await R.diam({ k: 37, w: 'Pashmina', label: '2 Pashmina', ...T });
    await R.klik(b(/^Pembeli Umum/), { k: 38, w: 'Pembeli', nama: 'Pembeli Umum' });
    await R.ketik('Anisa', { k: 38, w: 'ketik', per: .13 }); await R.jeda(1500); await R.el({ css: '.max-h-72 button', t: /^Anisa/ }); await R.diam({ k: 38, w: 'lalu', label: 'hasil', ...T });
    await R.klik({ css: '.max-h-72 button', t: /^Anisa/ }, { k: 38, w: 'namanya.', nama: 'Anisa', muat: async () => { await R.el(b('Ganti')); await R.jeda(2000); } });
    await R.sorot({ t: /^Anisa/, dalam: KANAN, naik: 1 }, { k: 39, w: 'Bisa', w2: -0.05, nama: 'data pelanggan', tepi: 4 });
    await R.sorot(harga(0), { k: 40, w: 'tuniknya', w2: -0.05, nama: 'harga tunik', tepi: 4 });
    await R.sorot(harga(1), { k: 41, w: 'Pashminanya', w2: -0.05, nama: 'harga pashmina', tepi: 4 });
    await R.sorot(totalBesar, { k: 42, w: 'Totalnya', w2: 'Rp238.500.', nama: 'total', tepi: 2 });
    await R.sorot([{ t: 'Reseller', dalam: KANAN }, { t: /diskon 10%$/, dalam: KANAN }], { k: 42, w: 'Diskon', w2: -0.05, nama: 'level Anisa', tepi: 4 });
    await R.sorot(b('Ganti'), { k: 43, w: 'Klik', w2: -0.05, nama: 'Ganti', tepi: 3 });
  },
  // 8. Saldo atau rekening.
  s08: async (R) => {
    await pagar(R); await R.segmen('08'); const rekening = { t: /^Rekening Tujuan$/i, naik: 1 }, sisa = { t: /^Sisa setelah bayar/ };
    await R.sorot({ t: /Saldo Rp 300\.000/, dalam: KANAN }, { k: 44, w: 'punya', w2: 'Anda.', nama: 'saldo Anisa', tepi: 4 });
    await R.klik(metode('Saldo'), { k: 44, w: 'Saldo#2', nama: 'Saldo' });
    await R.sorot(sisa, { k: 45, w: 'Sisanya', w2: -0.05, nama: 'sisa saldo', tepi: 5 });
    await R.sorot(metode('Saldo'), { k: 46, w: 'Tombol', w2: -0.05, nama: 'Saldo', tepi: 3 });
    await R.klik(metode('Transfer'), { k: 47, w: 'Transfer,', nama: 'Transfer' });
    await R.klik({ css: 'button', t: /^BCA/, dalam: KANAN }, { k: 47, w: 'rekening', nama: 'BCA' });
    await R.klik(metode('QRIS'), { k: 48, w: 'QRIS.', nama: 'QRIS' });
    await R.klik(metode('E-Wallet'), { k: 48, w: 'E-Wallet.', nama: 'E-Wallet' });
    await R.sorot(rekening, { k: 49, w: 'Pilihan', w2: -0.05, nama: 'Rekening Tujuan', tepi: 3 });
    await R.gulir(bayar, 575, { k: 50, w: 'mutasi.', ms: 500 });
    await R.sorot(bayar, { k: 50, w: 'sebelum', w2: -0.05, nama: 'Bayar', tepi: 2 });
    await R.klik(metode('Saldo'), { k: 51, w: 'Saldo#2', nama: 'Saldo' });
    await R.klik(bayar, { k: 51, w: 'Bayar.', nama: 'Bayar', muat: /^Transaksi .* Berhasil$/ });
  },
  // 9. Citra masih punya pesanan.
  s09: async (R) => {
    await pagar(R); await kasir(R); await R.segmen('09'); const kuning = { css: '.border-amber-300' };
    await R.klik(b(/^Pembeli Umum/), { k: 52, w: 'Citra', nama: 'Pembeli Umum' });
    await R.ketik('Citra', { k: 52, w: 'datang.', per: .09 }); await R.jeda(1500); await R.el({ css: '.max-h-72 button', t: /^Citra/ }); await R.diam({ k: 52, w: 'Setelah', label: 'hasil', ...T });
    await R.klik({ css: '.max-h-72 button', t: /^Citra/ }, { k: 52, w: 'dipilih,', nama: 'Citra', muat: kuning });
    await R.sorot(kuning, { k: 52, w: 'muncul', w2: -0.05, nama: 'kotak kuning', tepi: 2 });
    await R.sorot({ t: /^Pelanggan ini punya pesanan/ }, { k: 53, w: 'Artinya,', w2: -0.05, nama: 'punya pesanan', tepi: 4 });
    await R.sorot({ css: 'p', t: /jangan jual ulang/, dalam: kuning }, { k: 54, w: 'jangan', w2: -0.05, nama: 'jangan jual ulang', tepi: 4 });
    await R.sorot({ css: 'p', t: /jangan jual ulang/, dalam: kuning }, { k: 55, w: 'stoknya', w2: -0.05, nama: 'stok berkurang dua kali', tepi: 4 });
    const T2 = b(/^Buka Keep/);
    await R.klik(T2, { k: 56, w: 'Buka', nama: 'Buka Keep & Buat Tagihan', aksi: async () => { await tab2(R, `/admin/orders/keranjang/${CITRA}`, /Pashmina Kaira/); await R.jeda(2000); } });
    await R.sorot(b(/Tagihan/, -1), { k: 56, w: 'selesaikan', w2: -0.05, nama: 'buat tagihan', tepi: 3 }); await R.teks(1500);
    await tutup2(R); await R.diam({ k: 57, w: 'Kalau', label: 'kembali ke Kasir' });
    await R.sorot({ ...SCAN, naik: 1 }, { k: 57, w: 'beli', w2: -0.05, nama: 'kolom scan', tepi: 3 });
  },
  // 10. Harga nego dan diskon.
  s10: async (R) => {
    await pagar(R); await kasir(R); await scan(R, 'TNKSA1'); await scan(R, 'PSHMN1'); await R.segmen('10');
    const mode = (n) => diBaris(n, { css: 'button.w-8.shrink-0' });
    await R.sorot([baris(0), baris(1)], { k: 58, w: 'menawar.', w2: -0.05, nama: 'belanjaan', tepi: -3 });
    await R.sorot([harga(0), harga(1)], { k: 59, w: 'ubah', w2: -0.05, nama: 'kolom Harga', tepi: 5 });
    await R.klik(harga(1), { k: 60, w: 'Pashmina', nama: 'harga Pashmina', aksi: (h) => h.click({ clickCount: 3 }) });
    await R.ketik('40000', { k: 60, w: 'jadi', per: .14 });
    await R.sorot({ t: 'Harga nego' }, { k: 60, w: 'muncul', w2: -0.05, nama: 'Harga nego', tepi: 5 });
    await R.sorot([mode(0), disk(1)], { k: 61, w: 'isi', w2: -0.05, nama: 'kolom Diskon', tepi: 4 });
    await R.klik(mode(0), { k: 62, w: 'Rp', nama: 'Rp' });
    await R.klik(disk(0), { k: 62, w: 'persen,', nama: 'diskon Tunik Salma' });
    await R.ketik('10', { k: 62, w: 'isi', per: .16 });
    await R.sorot({ t: /^−Rp 17\.500/ }, { k: 63, w: 'dipotong', w2: -0.05, nama: 'potongan', tepi: 4 });
    await R.sorot(mode(0), { k: 64, w: 'klik', w2: -0.05, nama: 'ganti persen atau Rp', tepi: 4 });
    await R.sorot({ t: 'Diskon (Rp)', naik: 1, dalam: KANAN }, { k: 65, w: 'isi', w2: -0.05, nama: 'Diskon (Rp)', tepi: 3 });
    await R.sorot([baris(0), baris(1)], { k: 66, w: 'berlaku', w2: -0.05, nama: 'seluruh belanjaan', tepi: -3 });
    await R.sorot(diBaris(0, { t: /^Denim \/ M/ }), { k: 67, w: 'misalnya', w2: -0.05, nama: 'ukuran', tepi: 4 });
  },
  // 11. Item Manual.
  s11: async (R) => {
    await pagar(R); await R.segmen('11'); const N = kolom('Nama produk non-katalog'), H = { css: 'label input[placeholder="0"]', n: 0 }, M = kolom('Opsional');
    await R.sorot(b('Item Manual'), { k: 68, w: 'Barang', w2: -0.05, nama: 'Item Manual', tepi: 3 });
    await R.klik(b('Item Manual'), { k: 69, w: 'Manual,', nama: 'Item Manual' });
    await (await R.el(N)).click(); await R.ketik('Paper bag', { k: 69, w: 'isi', per: .07 });
    await (await R.el(H)).click(); await R.ketik('5000', { k: 69, w: 'harganya,', per: .15 });
    await R.sorot({ ...M, naik: 1 }, { k: 70, w: 'Modal', w2: -0.05, nama: 'Modal per pcs', tepi: 4 });
    await R.klik(b('Tambah'), { k: 71, w: 'Tambah.', nama: 'Tambah' });
    await R.sorot({ t: 'MANUAL' }, { k: 71, w: 'dengan', w2: -0.02, nama: 'MANUAL', tepi: 5 });
    await R.sorot(baris(2), { k: 72, w: 'tidak', w2: -0.05, nama: 'Paper bag', tepi: -3 });
    await R.klik(DISKON, { k: 73, w: 'isi', nama: 'Diskon (Rp)' });
    await R.ketik('2500', { k: 73, w: 'belanjanya', per: .2 });
    await R.sorot(totalBesar, { k: 73, w: 'Totalnya', w2: -0.05, nama: 'total', tepi: 2 });
  },
  // 12. Tahan dan Parkir.
  s12: async (R) => {
    await pagar(R); await R.segmen('12'); const metodeSemua = [{ t: /^Metode Pembayaran/i }, metode('Saldo')];
    await R.sorot([baris(0), baris(2)], { k: 74, w: 'mau', w2: 'lain,', nama: 'belanjaan', tepi: -3 });
    await R.klik(b('Tahan'), { k: 75, w: 'Tahan.', nama: 'Tahan' });
    await R.sorot(KIRI, { k: 75, w: 'layar', w2: -0.05, nama: 'layar kosong', tepi: 2 });
    await scan(R, 'PSHMN1'); await R.diam({ k: 76, w: 'beli', label: '1 Pashmina', ...T });
    await R.klik(metode('Tunai'), { k: 77, w: 0.15, nama: 'Tunai' });
    await R.klik(b('Uang Pas'), { k: 77, w: 'Uang', nama: 'Uang Pas' });
    await R.gulir(bayar, 575, { k: 77, w: 'lalu', ms: 300 });
    await R.klik(bayar, { k: 77, w: 'Bayar.', nama: 'Bayar', muat: /^Transaksi .* Berhasil$/ });
    await R.klik(b('Transaksi Baru'), { k: 78, w: 'Transaksi', nama: 'Transaksi Baru' });
    await R.klik(b(/^Parkir/), { k: 78, w: 'Parkir.', nama: 'Parkir', muat: b('Lanjutkan') });
    await R.sorot({ t: /^3 jenis · 3 pcs/, naik: 2 }, { k: 79, w: 'Belanjaan', w2: 'ada.', nama: 'belanjaan tadi', tepi: 0 });
    await R.klik(b('Lanjutkan'), { k: 79, w: 'Lanjutkan.', nama: 'Lanjutkan' });
    await R.sorot({ t: 'Diskon (Rp)', naik: 1, dalam: KANAN }, { k: 80, w: 'Diskonnya', w2: 'ada,', nama: 'diskon', tepi: 3 });
    await R.sorot(metodeSemua, { k: 80, w: 'tinggal', w2: -0.05, nama: 'Metode Pembayaran', tepi: 4 });
    await R.sorot(diBaris(0, { t: /^stok \d+$/ }), { k: 81, w: 'barang', w2: -0.05, nama: 'stok', tepi: 5 });
    await R.sorot(b(/^Parkir/), { k: 82, w: 'Daftarnya', w2: 'ini,', nama: 'Parkir', tepi: 3 });
  },
  // 13. Campuran.
  s13: async (R) => {
    await pagar(R); await R.segmen('13'); const S = pilih, sisa = { t: 'Sisa', naik: 1, dalam: KANAN };
    await R.sorot(totalBesar, { k: 83, w: 'Totalnya', w2: 'Rp200.000.', nama: 'total', tepi: 2 });
    await R.sorot(metode('Tunai'), { k: 83, w: 'Separuhnya', w2: 'tunai,', nama: 'separuh tunai', tepi: 3 });
    await R.sorot(metode('Transfer'), { k: 83, w: 'separuhnya#2', w2: -0.05, nama: 'separuh transfer', tepi: 3 });
    await R.klik(b('Bayar Campuran (Split)'), { k: 84, w: 'Campuran', nama: 'Bayar Campuran (Split)' });
    await klikPilih(R, S(0), { k: 84, w: 1.75, nama: 'Pilih metode' });
    await klikOpsi(R, S(0), 'Tunai', { k: 84, w: 'Tunai.', nama: 'Tunai' });
    await R.klik(NOMINAL(0), { k: 85, w: 'nominalnya', nama: 'nominal', aksi: (h) => h.click({ clickCount: 3 }) });
    await R.ketik('100000', { k: 85, w: 'jadi', per: .14 });
    await R.klik(b('+ Tambah Porsi'), { k: 86, w: 'Tambah', nama: 'Tambah Porsi' });
    await R.gulir(NOMINAL(1), 330, { k: 86, w: 'Porsi.', ms: 450 });
    await R.sorot(NOMINAL(1), { k: 86, w: 'Sisanya,', w2: 'Rp100.000,', nama: 'sisanya', tepi: 4 });
    await klikPilih(R, S(1), { k: 86, w: 'terisi.', nama: 'metode kedua' });
    await klikOpsi(R, S(1), 'Transfer', { k: 87, w: 'Transfer,', nama: 'Transfer' });
    await klikPilih(R, S(2), { k: 87, w: 'pilih#2', nama: 'rekening' });
    await klikOpsi(R, S(2), /^BCA/, { k: 87, w: 'tujuannya.', nama: 'BCA' });
    await R.gulir(bayar, 575, { k: 88, w: -0.2, ms: 350 });
    await R.sorot(sisa, { k: 88, w: 'Kalau', w2: 'Rp0,', nama: 'Sisa', tepi: 3 });
    await R.klik(bayar, { k: 88, w: 'Bayar.', nama: 'Bayar', muat: /^Transaksi .* Berhasil$/ });
  },
  // 14. Riwayat.
  s14: async (R) => {
    await pagar(R); await kasir(R); await R.segmen('14'); const tr = (t) => ({ css: 'tbody tr', t }), chip = (t) => ({ css: 'section button', t }), kartu = (t) => ({ t: new RegExp(`^${t}$`, 'i'), naik: 'kartu', lebar: 200 }), angka = async () => { await R.jeda(400); await R.page.waitForFunction(() => /OMZET\s*Rp/i.test(document.body.innerText), null, { timeout: 15000 }); await R.jeda(400); };
    await R.klik(b('Riwayat'), { k: 89, w: 'Riwayat', nama: 'Riwayat', muat: async () => { await R.el(tr(/Anisa/), 30000); await R.jeda(1500); } });
    await R.klik(chip('7 Hari'), { k: 90, w: '7', nama: '7 Hari', muat: angka });
    await R.klik(chip('Bulan Ini'), { k: 90, w: 'Bulan', nama: 'Bulan Ini', muat: angka });
    await R.sorot(kartu('Omzet'), { k: 91, w: 'Omzet', w2: 'penjualan,', nama: 'Omzet', tepi: 1 });
    await R.sorot(kartu('Dibatalkan'), { k: 91, w: 'tanpa', w2: -0.05, nama: 'Dibatalkan', tepi: 1 });
    await R.klik(tr(/Rp 200\.000/), { k: 92, w: 'satu', nama: 'transaksi campuran', muat: { t: /^Subtotal$/ } });
    await R.sorot({ css: '.divide-y' }, { k: 92, w: 'barang,', w2: 'barang,', nama: 'barang', tepi: 1 });
    await R.sorot({ t: 'Kasir', naik: 1, dalam: { css: '[class*="z-[60]"]' } }, { k: 92, w: 'kasir,', w2: 'kasir,', nama: 'kasir', tepi: 3 });
    await R.gulir({ t: /^Tunai/, dalam: { css: '[class*="z-[60]"]' } }, 380, { k: 92, w: 'dan', ms: 250 });
    await R.sorot([{ t: /^Tunai/, naik: 1, dalam: { css: '[class*="z-[60]"]' } }, { t: /^Transfer — BCA/, naik: 1, dalam: { css: '[class*="z-[60]"]' } }], { k: 92, w: 'cara', w2: -0.02, nama: 'cara bayar', tepi: 2 });
    await R.klik(b('Cetak Ulang Struk'), { k: 93, w: 'Ulang', nama: 'Cetak Ulang Struk', muat: struk(/^CETAK ULANG/) }); await R.diam({ k: 93, w: 'Struk.', label: 'struk cetak ulang', ...T });
    await R.page.evaluate(() => document.getElementById('struk')?.remove()); await R.ketuk({ css: '[class*="z-[60]"] .sticky button' }); await R.diam({ k: 94, w: 'Riwayat', label: 'Riwayat Kasir' });
    await R.sorot(b('Riwayat Kasir', -1), { k: 94, w: 'Kasir', w2: -0.05, nama: 'Riwayat Kasir', tepi: 3 });
  },
  // 15. Batalkan.
  s15: async (R) => {
    await pagar(R); await R.segmen('15'); const tr = (t) => ({ css: 'tbody tr', t });
    await R.sorot(tr(/Rp 45\.000/), { k: 95, w: 'pembeli', w2: -0.05, nama: 'pembeli pashmina', tepi: -2 });
    await R.klik(tr(/Rp 45\.000/), { k: 96, w: 'Buka', nama: 'transaksi pashmina', muat: b('Batalkan') });
    await R.klik(b('Batalkan'), { k: 96, w: 'Batalkan.', nama: 'Batalkan', muat: kolom('Alasan pembatalan') });
    await R.klik(kolom('Alasan pembatalan'), { k: 97, w: 'Tulis', nama: 'alasan' });
    await R.ketik('Tidak jadi beli', { k: 97, w: 'alasannya,', per: .09 });
    await R.gulir(b('Ya, Batalkan'), 520, { k: 97, w: 'dicek.', ms: 300 });
    await R.klik(b('Ya, Batalkan'), { k: 98, w: 'Batalkan.', nama: 'Ya, Batalkan', muat: async () => { await R.el({ css: 'tbody tr', t: /Batal/ }, 30000); await R.page.waitForFunction(() => /DIBATALKAN\s*1/i.test(document.body.innerText), null, { timeout: 15000 }); await R.jeda(500); } });
    await R.sorot(tr(/Batal/), { k: 98, w: 'Stoknya', w2: -0.05, nama: 'dibatalkan', tepi: -2 });
    await R.sorot({ css: 'td:nth-child(5)', dalam: tr(/Rp 45\.000/) }, { k: 99, w: 'Uang', w2: 'transfer', nama: 'Tunai', tepi: -3 });
    await R.sorot({ css: 'td:nth-child(5)', dalam: tr(/Anisa/) }, { k: 100, w: 'bayarnya', w2: -0.05, nama: 'Saldo', tepi: -3 });
    await R.sorot({ t: 'Batal', css: 'tbody span' }, { k: 101, w: 'tetap', w2: -0.05, nama: 'Batal', tepi: 4 });
  },
  // 16. Izin (tiruan A15).
  s16: async (R) => {
    const izin = (t) => ({ css: 'button[role=switch]', t: new RegExp(`^${t}`) }), Y = 330; const D = R.D = await tiruanAdmin(R.page, { rani: true });
    await R.buka('/admin'); await R.jeda(1500); await R.segmen('16'); const menu = { css: 'aside a, nav a', t: 'Manajemen Admin' };
    await R.gulir(menu, 330, { k: 102, w: 'atur', ms: 600 });
    await R.klik(menu, { k: 102, w: 'Manajemen', nama: 'Manajemen Admin', muat: 'Tambah Admin Baru' });
    await R.ketuk(b('Perizinan Admin')); await R.ketuk({ css: 'section button', t: /Rani Amelia/ }); await R.jeda(800); await R.ketuk({ css: 'button[aria-expanded]', t: /^Kasir \(POS/ });
    await (await R.el(izin('Akses kasir'))).evaluate((e) => window.__siapGeser(e, 300)); await R.page.evaluate(() => window.__posisi(1)); await R.diam({ k: 103, w: 0.0, label: 'izin kasir' });
    await R.sorot(izin('Akses kasir'), { k: 103, w: 'Akses', w2: -0.05, nama: 'Akses kasir (POS)', tepi: 0 });
    await R.gulir(izin('Batalkan transaksi'), Y, { k: 104, w: -0.2, ms: 300 }); await R.sorot(izin('Batalkan transaksi'), { k: 104, w: 'Batalkan', w2: -0.05, nama: 'Batalkan transaksi kasir', tepi: 0 });
    await R.gulir(izin('Ubah harga & diskon di Kasir'), Y, { k: 105, w: -0.2, ms: 300 }); await R.sorot(izin('Ubah harga & diskon di Kasir'), { k: 105, w: 'Ubah', w2: -0.05, nama: 'Ubah harga & diskon', tepi: 0 });
    D.izinSaya = [...tiruanAdmin.UMUM]; await kasir(R); await scan(R, 'TNKSA1'); await scan(R, 'PSHMN1'); await R.diam({ k: 106, w: 'Tanpa', label: 'Kasir terkunci' });
    await R.sorot([harga(0), disk(1)], { k: 106, w: 'harga,', w2: 'diskon,', nama: 'harga dan diskon', tepi: 4 });
    await R.sorot(b('Item Manual'), { k: 106, w: 'Item', w2: -0.05, nama: 'Item Manual', tepi: 3 });
    D.izinSaya = null; await R.page.context().unrouteAll({ behavior: 'ignoreErrors' });
  },
  // 17. Tutup toko.
  s17: async (R) => {
    await pagar(R); await kasir(R); await R.segmen('17');
    await R.klik(b(/^Parkir/), { k: 107, w: 'Parkir.', nama: 'Parkir', muat: { t: 'Belum ada transaksi ditahan.' } });
    await R.sorot({ t: 'Belum ada transaksi ditahan.' }, { k: 107, w: 'tidak', w2: -0.05, nama: 'tidak ada yang tertinggal', tepi: 6 });
    await tab2(R, '/admin/saldo-bank', /^Tunai \/ Kas Toko$/); await R.diam({ k: 108, w: 'Lalu', label: 'Saldo Bank' });
    await R.sorot({ t: 'Tunai / Kas Toko', naik: 'kartu' }, { k: 108, w: 'cocokkan', w2: -0.05, nama: 'Tunai / Kas Toko', tepi: 1 }); await tutup2(R);
    await kasir(R); await R.diam({ k: 109, w: 'Sekarang', label: 'Kasir' });
    await R.sorot({ ...SCAN, naik: 1 }, { k: 109, w: 'coba', w2: -0.05, nama: 'kolom scan', tepi: 3 });
  },
};
