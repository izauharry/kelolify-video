/**
 * Langkah rekam A07 (dijalankan reel.cjs). `sNN` = potongan langkah NN di kamera, `siap…` = di luar kamera. k = nomor kalimat, w = kata.
 * Klik bertanda (*) mengubah data khusus video di toko contoh dan hanya bisa direkam sekali.
 */
const SAFIRA = '3d73c512-dd35-4038-ac20-a456d9f2d05c', NABILA = '974faf91-c9b8-4ed8-a2e5-354f0c7f030d';
const PO = `/admin/orders/po/${SAFIRA}`, PRODUKSI = `/admin/orders/produksi/${SAFIRA}`;
const tb = (t, n = 0) => ({ t, naik: 'tombol', n }), kt = (t, n = 0) => ({ t, naik: 'kartu', n });
const di = (t, nama) => ({ ...tb(t), dalam: kt(nama) });
const T = { tempat: true };
const tap = async (R, d, ms = 300) => { const e = await R.el(d); await e.scrollIntoViewIfNeeded(); await e.tap(); await R.jeda(ms); };
const isi = async (R, d, v) => { await (await R.el(d)).evaluate((e) => { e.focus(); e.select?.(); }); await R.page.keyboard.press('Backspace'); await R.page.keyboard.type(v); await R.jeda(150); };
const lepas = (R) => R.page.evaluate(() => document.activeElement?.blur());
const keY = async (R, d, y) => { await (await R.el(d)).evaluate((e, y) => { const b = e.getBoundingClientRect(); scrollTo(0, scrollY + b.top + b.height / 2 - y); }, y); await R.jeda(200); };
/** Isi kolom tanggal/pilihan bawaan peramban (pemilihnya tidak ikut terpotret). */
const nilai = async (R, d, v) => { await (await R.el(d)).evaluate((e, v) => { const p = e.tagName === 'SELECT' ? HTMLSelectElement : HTMLInputElement; Object.getOwnPropertyDescriptor(p.prototype, 'value').set.call(e, v); e.dispatchEvent(new Event('input', { bubbles: true })); e.dispatchEvent(new Event('change', { bubbles: true })); e.blur(); }, v); await R.jeda(300); };
/** Buka halaman sampai isi `d` tampil; dimuat ulang sekali bila macet. */
const bukaS = async (R, u, d) => { await R.buka(u); try { await R.el(d, 12000); } catch { console.log('  dimuat ulang'); await R.buka(u); await R.el(d, 30000); } await R.jeda(800); };
/** Sorot sepotong kalimat di dalam teks yang panjang (kotaknya mengikuti baris-baris yang memuat potongan itu). */
const sorotTeks = async (R, d, dari, sampai, o) => {
  const b = await (await R.el(d)).evaluate((e, [dari, sampai]) => {
    const w = document.createTreeWalker(e, NodeFilter.SHOW_TEXT), n = []; let s = ''; while (w.nextNode()) { n.push([w.currentNode, s.length]); s += w.currentNode.nodeValue; }
    const a = s.indexOf(dari), z = s.indexOf(sampai, a) + sampai.length; if (a < 0 || z < sampai.length) throw new Error(`teks tidak ada: ${s}`);
    const titik = (i) => { const [x, m] = n.filter(([, m]) => m <= i).at(-1); return [x, i - m]; };
    const r = document.createRange(); r.setStart(...titik(a)); const [x, i] = titik(z - 1); r.setEnd(x, i + 1);
    const k = r.getBoundingClientRect(); return { x: k.x, y: k.y, w: k.width, h: k.height };
  }, [dari, sampai]);
  const t = o.tepi ?? 4, { tepi, nama, ...sisa } = o, r = (v) => Math.round(v * 100) / 100;
  R.tambah({ jenis: 'sorot', label: nama, ...sisa, kotak: { x: r(b.x - t), y: r(b.y - t), w: r(b.w + 2 * t), h: r(b.h + 2 * t) } });
};
const DALAM = '/admin/preorder?tab=produksi&sub=dalam-produksi', BIAYA = /^Biaya Produksi/i;
/** Geser deretan tab Produksi ke kanan supaya tab Selesai tampil utuh. */
const relKanan = async (R) => { await (await R.el(tb('Selesai'))).evaluate((e) => { let p = e.parentElement; while (p && p.scrollWidth <= p.clientWidth + 2) p = p.parentElement; if (p) p.scrollLeft = 999; }); await R.jeda(300); };
const cek = (R, n) => R.foto(`cek-${n}`);
/** Tiruan layar chat WhatsApp berisi pesan bawaan tombolnya (tidak ada yang dikirim). */
const tiruWA = (R, nama) => async () => {
  await R.page.waitForFunction(() => window.__wa, null, { timeout: 9000 });
  const teks = new URL(await R.page.evaluate(() => window.__wa)).searchParams.get('text'); console.log(teks);
  await R.page.evaluate(([t, nama]) => {
    window.__wa = null; const d = document.createElement('div'); d.id = 'wa';
    d.innerHTML = `<style>#wa{position:fixed;inset:0;z-index:2147483647;background:#EFE7DE;font-family:Inter,Roboto,sans-serif;color:#222126;display:flex;flex-direction:column}
      #wa header{background:#fff;padding:18px 16px 14px;display:flex;align-items:center;gap:12px;font-weight:700;font-size:17px;border-bottom:1px solid #e4ddd4}#wa header i{width:40px;height:40px;border-radius:50%;background:#CFE9D6;display:grid;place-items:center;font-style:normal;font-size:15px;color:#1d6b3a}
      #wa section{flex:1}#wa footer{display:flex;gap:8px;align-items:flex-end;padding:8px 8px 130px}#wa pre{flex:1;margin:0;background:#fff;border-radius:20px;padding:14px 16px;font:400 14.5px/1.42 Inter,Roboto,sans-serif;white-space:pre-wrap;overflow-wrap:anywhere}
      #wa b.kirim{width:46px;height:46px;border-radius:50%;background:#25D366;display:grid;place-items:center}</style>
      <header><i></i><span></span></header><section></section><footer><pre></pre><b class="kirim"><svg width="20" height="20" viewBox="0 0 24 24" fill="#222126"><path d="M3 20.5 21.5 12 3 3.5v6.6L15 12 3 13.9z"/></svg></b></footer>`;
    d.querySelector('i').textContent = nama[0]; d.querySelector('span').textContent = nama; d.querySelector('pre').textContent = t; document.body.appendChild(d);
  }, [teks, nama]);
};
const tutupWA = (R) => R.page.evaluate(() => document.getElementById('wa')?.remove());
/** Buka detail Gamis Safira di tab Rekap Per Pelanggan (semua orderan). */
const pelanggan = async (R, u = PO) => { await bukaS(R, u, 'Rekap Per Pelanggan'); await tap(R, tb('Rekap Per Pelanggan'), 700); };

module.exports = {
  lihat: async (R) => { for (const x of process.env.LIHAT.split(',')) { const i = x.indexOf('='); await R.buka(x.slice(i + 1)); await R.jeda(1200); await R.foto(`lihat-${x.slice(0, i)}`); await R.teks(1500, 'main'); } },
  foto: async (R) => { await R.foto('sekarang'); await R.teks(3000); },

  // 1. Open PO (k5–k18).
  s01: async (R) => {
    const cari = { css: 'main input', n: 0 };
    await R.buka('/admin/preorder'); await R.buka('/admin/products'); await R.jeda(1200); await R.segmen('01');
    await R.klik(R.nav('PreOrder'), { k: 5, w: 'PreOrder', nama: 'PreOrder', muat: 'Tutup PO terlama' });
    await R.sorot(tb('Open PO'), { k: 5, w: 'Open', w2: 'PO.', nama: 'Open PO' });
    await R.sorot({ t: '3 reseller · 6 pcs' }, { k: 6, w: 'jumlah', w2: 'pcs,', nama: '3 reseller · 6 pcs', tepi: 5 });
    await R.sorot({ t: 'Tutup PO: 30 Des 2026' }, { k: 6, w: 'tanggal', w2: -0.05, nama: 'Tutup PO: 30 Des 2026', tepi: 5 });
    await R.sorot(tb('Tutup PO terlama'), { k: 7, w: 'Tutup', w2: 'terlama', nama: 'Tutup PO terlama', tepi: 2 });
    await R.sorot(kt('Gamis Safira'), { k: 7, w: 'paling', w2: -0.05, nama: 'Gamis Safira paling atas', tepi: 0 });
    await R.klik(tb('Tutup PO terbaru'), { k: 8, w: 'terbaru.', nama: 'Tutup PO terbaru' }); await cek(R, '1a');
    await R.sorot(cari, { k: 9, w: 'Ketik', w2: -0.9, nama: 'kolom pencarian', tepi: 2 });
    await (await R.el(cari)).evaluate((e) => e.focus()); await R.ketik('Safira', { k: 9, w: 'kolom', per: 0.1 }); await lepas(R); await cek(R, '1b');
    await R.klik(kt('Gamis Safira'), { k: 10, w: 'Gamis', nama: 'Gamis Safira', muat: 'Rekap Per Varian' }); await cek(R, '1c');
    await R.sorot([{ t: 'Total PCS', naik: 1 }, { t: 'Total Pelanggan', naik: 1 }], { k: 11, w: '6', w2: -0.05, nama: '6 pcs dari 3 pelanggan', tepi: 5 });
    await R.sorot({ t: 'Estimasi Profit', naik: 1 }, { k: 12, w: 'Estimasi', w2: -0.05, nama: 'Estimasi Profit', tepi: 5 });
    await R.sorot(tb('Rekap Per Varian'), { k: 13, w: 'Rekap', w2: 'Varian', nama: 'Rekap Per Varian', tepi: 1 });
    await R.gulir(kt('Mocca'), 330, { k: 13, w: 'menghitung', ms: 500 });
    await R.sorot(kt('Mocca'), { k: 14, w: 'Mocca', w2: 'dan', nama: 'Mocca M 3 pcs', tepi: 0 });
    await R.sorot(kt('Navy'), { k: 14, w: 'Navy', w2: -0.05, nama: 'Navy L 3 pcs', tepi: 0 });
    await R.klik(tb('Rekap Per Pelanggan'), { k: 15, w: 'Pelanggan.', nama: 'Rekap Per Pelanggan', muat: 'Maya' }); await cek(R, '1d');
    await R.gulir(kt('Maya'), 400, { k: 15, w: 'Di', ms: 500 });
    await R.sorot([kt('Lina'), kt('Putri')], { k: 15, w: 'Maya,', w2: -0.05, nama: 'Maya, Lina, Putri', tepi: 0 }); await cek(R, '1e');
    await R.sorot({ t: 'Mocca / M', naik: 2, dalam: kt('Maya') }, { k: 16, w: 'barang', w2: -0.4, nama: 'pesanan Maya', tepi: 3 });
    await R.gulir(0, 0, { k: 17, w: -0.3, ms: 500 });
    await R.klik(tb('Riwayat'), { k: 17, w: 'Riwayat', nama: 'Riwayat', muat: 'Muat ulang' }); await cek(R, '1f');
    await R.sorot(kt('Pesanan diedit'), { k: 17, w: 'diubah.', w2: -0.02, nama: 'Pesanan diedit', tepi: 0 });
    await R.sorot({ t: /oleh admin/, n: 0 }, { k: 18, w: 'Waktu', w2: 'tercatat,', nama: 'waktu dan nama', tepi: 5 });
  },

  // 2. Konfirmasi (k19–k26). Tanda konfirmasi Maya dibuat dua kali (*), pesanannya diubah 2→3→2 di luar kamera supaya labelnya muncul.
  s02: async (R) => {
    const m = kt('Maya'), kf = di('Konfirmasi', 'Maya'); await pelanggan(R); await keY(R, m, 330); await R.segmen('02');
    await R.sorot({ t: 'Mocca / M', naik: 2, dalam: m }, { k: 19, w: 'pesanannya', w2: -0.05, nama: 'pesanan Maya', tepi: 3 });
    await R.klik(kf, { k: 20, w: 'Konfirmasi.', nama: 'Konfirmasi', muat: tiruWA(R, 'Maya') }); await cek(R, '2a');
    await R.sorot({ css: '#wa pre' }, { k: 21, w: 'isi', w2: -0.05, nama: 'isi pesanan', tepi: 2 });
    await R.jeda(1500); await tutupWA(R); await R.diam({ k: 22, w: 0.0, label: 'kembali ke daftar' }); await cek(R, '2b');
    await R.sorot(kf, { k: 22, w: 'tombolnya', w2: 'centang,', nama: 'tanda centang', tepi: 5 });
  },
  siap02b: async (R) => { // pesanan Maya 2 → 3 → 2, supaya jumlahnya tetap tetapi dianggap berubah
    for (const n of [1, 0]) { await pelanggan(R); await tap(R, di('Edit', 'Maya'), 1500); await tap(R, { css: '.fixed button.h-11.w-11', n }, 300); await R.foto(`edit-${n}`); await tap(R, { css: '.fixed button', t: 'Simpan', n: -1 }, 3500); }
  },
  s02c: async (R) => {
    const m = kt('Maya'), kf = di('Konfirmasi', 'Maya'); await pelanggan(R); await keY(R, m, 330); await R.segmen('02', true); R.potong(7);
    await R.diam({ k: 23, w: 0.0, ...T });
    await R.sorot({ t: 'Berubah sejak dikonfirmasi' }, { k: 23, w: 'Berubah', w2: -0.05, nama: 'Berubah sejak dikonfirmasi', tepi: 4 });
    await R.sorot(kf, { k: 24, w: 'Tombolnya', w2: 'hijau.', nama: 'Konfirmasi', tepi: 4 });
    await R.klik(kf, { k: 24, w: 'Konfirmasi', nama: 'Konfirmasi', muat: tiruWA(R, 'Maya') });
    await R.jeda(1500); await tutupWA(R); await R.diam({ k: 25, w: -0.1, label: 'kembali ke daftar' });
    await R.sorot(di('PDF', 'Maya'), { k: 25, w: 'PDF', w2: -0.05, nama: 'PDF', tepi: 4 });
    await R.klik(di('Edit', 'Maya'), { k: 26, w: 'Edit', nama: 'Edit', muat: 'Edit Variasi' }); await cek(R, '2d');
  },

  // 3. Tutup PO (k27–k32). Tombol "Tutup 2 PO" (*) menutup Gamis Safira dan Rok Nabila. Pilih Semua hanya disorot.
  s03: async (R) => {
    const pilih = (n) => ({ css: `[aria-label="Pilih ${n}"]` }), bar = { css: '.fixed button', t: 'Tutup PO', n: -1 };
    await bukaS(R, '/admin/preorder', 'Gamis Safira'); await R.segmen('03');
    await R.sorot(kt('Gamis Safira'), { k: 27, w: 'pesanannya', w2: -0.1, nama: 'Gamis Safira', tepi: 0 });
    await R.sorot(di('Tutup PO', 'Gamis Safira'), { k: 28, w: 'Tutup', w2: -0.05, nama: 'Tutup PO', tepi: 4 });
    await R.klik(pilih('Gamis Safira'), { k: 29, w: 'centang', nama: 'centang Gamis Safira' });
    await R.klik(pilih('Rok Nabila'), { k: 29, w: 'per', nama: 'centang Rok Nabila' }); await cek(R, '3a');
    await R.sorot([{ css: '[aria-label="Pilih semua produk Open PO"]' }, { t: /^Pilih Semua/ }], { k: 29, w: 'Pilih', w2: -0.02, nama: 'Pilih Semua', tepi: 4 });
    await R.klik(bar, { k: 30, w: 'Tutup', nama: 'Tutup PO', muat: 'Tutup 2 PO' }); await cek(R, '3b'); await R.teks(900, '.fixed.inset-0.z-50');
    await R.sorot([{ css: '.fixed p', t: 'Gamis Safira' }, { css: '.fixed p', t: 'Rok Nabila' }].map((d) => ({ ...d, naik: 2 })), { k: 30, w: 'sekali', w2: -0.05, nama: 'dua produk', tepi: 2 });
    await R.sorot({ t: 'Yang akan terjadi:', naik: 1 }, { k: 31, w: 'bagian', w2: 'lalu', nama: 'Yang akan terjadi', tepi: 2 });
  },
  s03b: async (R) => { // (*)
    await R.segmen('03', true); R.potong(9);
    await R.klik(tb('Tutup 2 PO'), { k: 31, w: 'Tutup', nama: 'Tutup 2 PO', muat: async () => { await R.page.waitForFunction(() => !/Yang akan terjadi|Menutup/.test(document.body.innerText), null, { timeout: 40000 }); await R.jeda(1500); } }); await cek(R, '3c'); await R.teks(900, 'main');
  },
  // Wajib DP: dilihat di produk Gamis Nadira (contoh A05), tidak ada yang disimpan.
  s03c: async (R) => {
    await bukaS(R, '/admin/products/ab5bc40d-0cad-43aa-bcf6-1a116618d8e0/edit', { css: '[aria-label="Wajib DP"]' }); await keY(R, { t: /^Uang muka/i, naik: 'kartu' }, 400);
    await R.segmen('03', true); R.potong(10); await R.diam({ k: 32, w: 0.0, label: 'Wajib DP' }); await cek(R, '3d');
    await R.sorot({ css: '[aria-label="Wajib DP"]' }, { k: 32, w: 'wajib', w2: 'DP,', nama: 'Wajib DP', tepi: 4 });
    await R.sorot({ t: /^Tagihan DP terbit/ }, { k: 32, w: 'Tagihan', w2: -0.05, nama: 'Tagihan DP', tepi: 4 });
  },

  // 4. Closed PO (k33–k38). Edit Catatan hanya dibuka, tidak disimpan; WhatsApp-nya tiruan.
  s04: async (R) => {
    const catat = { css: 'main input[type=checkbox]', n: 0 }, wa = tb('Salin & Kirim WA'), pdf = tb('Download PDF');
    await bukaS(R, '/admin/preorder', 'Gamis Nadira'); await R.segmen('04');
    await R.klik(tb('Closed PO'), { k: 33, w: 'Closed', nama: 'Closed PO', muat: 'Gamis Safira' }); await cek(R, '4a');
    await R.klik(kt('Gamis Safira'), { k: 33, w: 'kartunya.', nama: 'Gamis Safira', muat: 'Buka Kembali' });
    await R.gulir({ t: 'Belum diproses', n: 0 }, 400, { k: 34, w: 0.0, ms: 550 }); await cek(R, '4b');
    await R.sorot({ t: 'Belum diproses', n: 0 }, { k: 34, w: 'Belum', w2: -0.05, nama: 'Belum diproses', tepi: 5 });
    await R.gulir(wa, 330, { k: 35, w: 0.0, ms: 550 });
    await R.klik(catat, { k: 35, w: 'Centang', nama: 'Sertakan catatan variasi' });
    await R.sorot([catat, { t: 'Sertakan catatan variasi' }], { k: 35, w: 'catatan#2', w2: -0.05, nama: 'Sertakan catatan variasi', tepi: 5 });
    await R.gulir(tb('Edit Catatan'), 560, { k: 36, w: 0.0, ms: 600 });
    await R.klik(tb('Edit Catatan'), { k: 36, w: 'Edit', nama: 'Edit Catatan', muat: 'Simpan Catatan' }); await cek(R, '4c');
    await R.ketuk({ css: '.fixed button', t: 'Batal', n: -1 }); await keY(R, wa, 330); await R.diam({ k: 37, w: -0.1, ...T });
    await R.sorot(wa, { k: 37, w: 'Salin', w2: 'WA,', nama: 'Salin & Kirim WA', tepi: 3 });
    await R.sorot(pdf, { k: 37, w: 'Download', w2: -0.05, nama: 'Download PDF', tepi: 3 });
    await R.klik(wa, { k: 38, w: 'Rekap', nama: 'Salin & Kirim WA', muat: tiruWA(R, 'Supplier') }); await cek(R, '4d');
    await R.sorot({ css: '#wa pre' }, { k: 38, w: 'jumlah', w2: -0.05, nama: 'rekap jumlah barang', tepi: 2 }); await tutupWA(R);
  },
  // 5. Rekap Per Pelanggan (k39–k43): semuanya hanya disorot.
  s05: async (R) => {
    await bukaS(R, PO, 'Buka Kembali'); await R.segmen('05');
    await R.klik(tb('Rekap Per Pelanggan'), { k: 39, w: 'Rekap', nama: 'Rekap Per Pelanggan', muat: 'Maya' });
    await R.gulir(tb('Rekap Excel'), 400, { k: 40, w: -0.6, ms: 500 }); await cek(R, '5a');
    await R.sorot(tb('Rekap Excel'), { k: 40, w: 'Rekap', w2: -0.05, nama: 'Rekap Excel', tepi: 2 });
    await R.sorot(tb('Buat Tagihan'), { k: 41, w: 'Buat', w2: -0.05, nama: 'Buat Tagihan', tepi: 2 });
    await R.sorot(tb('Cetak Tagihan'), { k: 42, w: 'dicetak,', w2: -0.05, nama: 'Cetak Tagihan', tepi: 2 });
    await R.sorot({ t: /^Printer Biasa/, naik: 'tombol' }, { k: 43, w: 'Printer', w2: 'atau', nama: 'Printer Biasa', tepi: 2 });
    await R.sorot({ t: /^Thermal/, naik: 'tombol' }, { k: 43, w: 'Thermal', w2: -0.05, nama: 'Thermal', tepi: 2 });
  },
  // 6. Buka Kembali (k44–k48): lembarnya dibuka, tanggalnya diisi, lalu ditutup tanpa disimpan.
  s06: async (R) => {
    const tgl = { css: '.fixed input[type=date]' }, ya = { css: '.fixed button', t: 'Buka Kembali', n: -1 };
    await bukaS(R, PO, 'Buka Kembali'); await R.segmen('06');
    await R.klik(tb('Buka Kembali'), { k: 44, w: 'Buka', nama: 'Buka Kembali', muat: 'Deadline baru' });
    await R.klik(tgl, { k: 45, w: 'tanggal', nama: 'Deadline baru', muat: () => nilai(R, tgl, '2027-01-05') }); await cek(R, '6a');
    await R.sorot(tgl, { k: 45, w: 'baru,', w2: 'klik', nama: 'tanggal tutup baru', tepi: 3 });
    await R.sorot(ya, { k: 45, w: 'Buka', w2: -0.05, nama: 'Buka Kembali', tepi: 3 });
    await R.sorot({ t: /^Produk kembali ke/ }, { k: 46, w: 'Pelanggan', w2: -0.05, nama: 'pesanan terbuka lagi', tepi: 3 });
    await R.sorot({ t: /^PO ini sudah punya/ }, { k: 47, w: 'Tagihan', w2: -0.05, nama: 'Tagihan DP dibatalkan', tepi: 3 });
    await R.sorot({ t: /^PO ini sudah punya/ }, { k: 48, w: 'sudah', w2: -0.05, nama: 'DP sudah dibayar', tepi: 3 });
    await R.ketuk({ css: '.fixed button', t: 'Batal', n: -1 });
  },
  // 7. Submit ke Produksi (k49–k57). "Submit + 2 Tambahan" (*).
  s07: async (R) => {
    const m = { css: '[aria-label="Pilih varian M"]' }, semua = { css: '[aria-label="Pilih atau lepas semua varian"]' }, q = { css: '.fixed input', n: -1 };
    await bukaS(R, PO, 'Buka Kembali'); await keY(R, semua, 230); await R.segmen('07');
    await R.klik(m, { k: 49, w: 'centang', nama: 'centang Mocca M', muat: '1 varian dipilih' }); await cek(R, '7a');
    await R.klik(semua, { k: 50, w: 'Pilih', nama: 'Pilih Semua Varian', muat: '2 varian dipilih' });
    await R.klik({ css: 'button', t: 'Submit ke Produksi', n: -1 }, { k: 51, w: 'Submit', nama: 'Submit ke Produksi', muat: /jumlah ini yang dipesan ke supplier/ });
    await R.sorot([kt('Mocca / M'), kt('Navy / L')], { k: 52, w: 'Jumlahnya', w2: -0.05, nama: 'jumlah pesanan', tepi: 0 });
    await R.sorot(q, { k: 53, w: 'Naikkan', w2: -0.05, nama: 'jumlah Navy L', tepi: 3 });
    await R.sorot(kt('Navy / L'), { k: 54, w: 'Navy', w2: 'lalu', nama: 'Navy L', tepi: 0 });
    await (await R.el(q)).evaluate((e) => { e.focus(); e.select(); }); await R.ketik('5', { k: 54, w: '5.' }); await lepas(R); await cek(R, '7b'); await R.teks(5000);
  },
  s07b: async (R) => { // (*)
    const ya = { css: '.fixed button', t: 'Submit + 2 Tambahan', n: -1 }; await R.segmen('07', true); R.potong(9);
    await R.sorot({ t: /^Lebih 2 pcs dari pesanan/ }, { k: 55, w: '2', w2: -0.05, nama: 'tambahan stok 2 pcs', tepi: 5 });
    await R.sorot(ya, { k: 56, w: 'jadi', w2: 'Tambahan.', nama: 'Submit + 2 Tambahan', tepi: 2 });
    await R.klik(ya, { k: 56, w: 'Klik', nama: 'Submit + 2 Tambahan', muat: async () => { await R.page.waitForFunction(() => !/jumlah ini yang dipesan ke supplier/.test(document.body.innerText), null, { timeout: 40000 }); await R.jeda(2500); } });
    console.log(R.page.url()); await cek(R, '7c'); await R.teks(3000);
  },
  /** Rok Nabila disubmit di luar kamera (*), dipakai untuk memperlihatkan Batal Submit dan Gagal. */
  siapNabila: async (R) => {
    await bukaS(R, `/admin/orders/po/${NABILA}`, 'Buka Kembali'); await R.ketuk({ css: '[aria-label="Pilih atau lepas semua varian"]' }); await R.ketuk({ css: 'button', t: 'Submit ke Produksi', n: -1 }); await R.el(/jumlah ini yang dipesan ke supplier/); await R.foto('nab1');
    await R.ketuk({ css: '.fixed button', t: 'Submit ke Produksi', n: -1 }); await R.jeda(4000); await R.foto('nab2'); await R.teks(900);
  },
  s07c: async (R) => {
    const atur = tb('Atur'); await bukaS(R, PRODUKSI, BIAYA); await keY(R, atur, 330); await R.segmen('07', true); R.potong(12);
    await R.diam({ k: 57, w: 0.0, label: 'Detail Produksi' });
    await R.sorot(kt('Tambahan stok'), { k: 57, w: 'belakangan', w2: 'tombol', nama: 'Tambahan stok', tepi: 0 });
    await R.klik(atur, { k: 57, w: 'Atur', nama: 'Atur', muat: 'Simpan Tambahan' }); await cek(R, '7d');
    await R.sorot(kt('Navy / L'), { k: 57, w: 'Tambahan', w2: -0.02, nama: 'Tambahan Stok', tepi: 0 }).catch((e) => console.log(e.message));
    await R.ketuk({ css: '.fixed button', t: 'Batal', n: -1 });
  },
  // 8. Produksi: label dan saringan (k58–k65).
  s08: async (R) => {
    const dl = (t, n) => ({ t, dalam: kt(n) }), chip = (t) => ({ css: 'main button', t: new RegExp(`^${t} ?\\d+$`) });
    await bukaS(R, '/admin/preorder', 'Gamis Nadira'); await R.segmen('08');
    await R.klik(tb('Produksi'), { k: 58, w: 'Produksi,', nama: 'Produksi', muat: 'Gamis Safira' });
    await R.sorot(tb('Dalam Produksi'), { k: 58, w: 'Dalam', w2: -0.05, nama: 'Dalam Produksi', tepi: 0 }); await cek(R, '8a');
    await R.sorot([dl(/^Submit:/, 'Gamis Safira'), dl(/^6 pcs ·/, 'Gamis Safira')], { k: 59, w: 'tanggal', w2: -0.05, nama: 'tanggal, estimasi, pcs', tepi: 6 });
    await R.sorot(dl('Belum Lunas', 'Gamis Safira'), { k: 60, w: 'Belum', w2: -0.05, nama: 'Belum Lunas', tepi: 4 });
    await R.sorot(chip('Lunas'), { k: 61, w: 'labelnya', w2: -0.05, nama: 'Lunas', tepi: 3 });
    await R.gulir(kt('Rok Amira'), 420, { k: 62, w: -0.3, ms: 500 }); await cek(R, '8b');
    await R.sorot(dl('HPP Belum Diisi', 'Rok Amira'), { k: 62, w: 'HPP', w2: -0.05, nama: 'HPP Belum Diisi', tepi: 4 });
    await R.sorot(dl('Harga Belum Ditentukan', 'Rok Amira'), { k: 63, w: 'Harga', w2: -0.05, nama: 'Harga Belum Ditentukan', tepi: 4 });
    await R.gulir(0, 0, { k: 64, w: -0.3, ms: 500 });
    await R.sorot([chip('Semua'), chip('Harga Jual Belum Diisi')], { k: 64, w: 'Tombol', w2: -0.05, nama: 'saringan label', tepi: 4 });
    await R.klik(chip('Belum Lunas'), { k: 65, w: 'Belum', nama: 'Belum Lunas' }); await cek(R, '8c');
    await R.sorot([dl(/^Biaya Produksi/, 'Gamis Safira')], { k: 65, w: 'supplier', w2: -0.02, nama: 'kurang bayar', tepi: 5 });
  },
  // 13a. Batal Submit ke Produksi (k99–k100): lembarnya hanya dibuka. Direkam selagi Gamis Safira masih Dalam Produksi.
  s13: async (R) => {
    await bukaS(R, PRODUKSI, BIAYA); await R.segmen('13');
    await R.sorot({ t: 'Produk masih Dalam Produksi' }, { k: 99, w: 'Selama', w2: 'Produksi,', nama: 'Dalam Produksi', tepi: 5 });
    await R.klik(tb('Batal Submit ke Produksi'), { k: 99, w: 'Batal', nama: 'Batal Submit ke Produksi', muat: 'Ya, Batal Submit' }); await cek(R, '13a');
    await R.sorot({ t: /^Produk akan ditarik kembali/ }, { k: 100, w: 'kembali', w2: -0.05, nama: 'kembali ke Closed PO', tepi: 4 });
    await R.ketuk({ css: '.fixed button', t: 'Tidak', n: -1 });
  },

  // 9. Biaya Produksi (k66–k78). Simpan DP 1 (*); Bayar beberapa produk hanya dibuka lembarnya.
  s09: async (R) => {
    const nom = { css: 'main input[inputmode=numeric]' }, dana = { css: 'main select' };
    await bukaS(R, DALAM, 'Gamis Safira'); await R.segmen('09');
    await R.klik(kt('Gamis Safira'), { k: 66, w: 'kartu', nama: 'Gamis Safira', muat: BIAYA });
    await R.sorot([{ t: 'Pesan ke Supplier', naik: 1 }, { t: 'Tambahan Stok', naik: 1 }], { k: 67, w: 'Pesan', w2: -0.05, nama: 'Pesan ke Supplier, Tambahan Stok', tepi: 5 });
    await R.sorot({ t: 'Tiba', naik: 1 }, { k: 68, w: 'Tiba', w2: -0.05, nama: 'Tiba', tepi: 5 });
    await R.gulir({ t: BIAYA }, 210, { k: 69, w: 0.0, ms: 600 }); await cek(R, '9a');
    await R.sorot({ t: BIAYA }, { k: 69, w: 'Biaya', w2: -0.05, nama: 'Biaya Produksi', tepi: 6 });
    await R.sorot([{ t: 'estimasi dari HPP varian', naik: 1 }, { t: /^Rp 960\.000$/, n: 0 }], { k: 70, w: 'Total', w2: -0.05, nama: 'Total Produksi', tepi: 5 });
    await R.gulir({ t: 'DP 1', naik: 'tombol' }, 300, { k: 71, w: 0.0, ms: 600 });
    await R.klik({ t: 'DP 1', naik: 'tombol' }, { k: 71, w: 'DP#2', nama: 'DP 1', muat: dana }); await cek(R, '9b');
    await (await R.el(nom)).evaluate((e) => e.focus()); await R.ketik('400000', { k: 71, w: 'isi', per: 0.12 }); await lepas(R);
    await R.sorot(dana, { k: 72, w: 'Pilih', w2: 'misalnya', nama: 'Sumber Dana', tepi: 3 });
    await R.klik(dana, { k: 72, w: 'tunai', nama: 'Tunai', muat: () => nilai(R, dana, 'tunai') });
    await R.sorot({ t: /^Lampirkan bukti transfer/, naik: 'tombol' }, { k: 73, w: 'Bukti', w2: 'dilampirkan.', nama: 'Lampirkan bukti transfer', tepi: 2 }); await cek(R, '9c'); await R.teks(1500, 'main');
  },
  s09b: async (R) => { // (*)
    await R.segmen('09', true); R.potong(14);
    await R.klik(tb('Simpan DP 1'), { k: 73, w: 'Simpan', nama: 'Simpan DP 1', muat: async () => { await R.el(/^Rp 560\.000$/, 40000); await R.jeda(1500); } }); await cek(R, '9d'); await R.teks(2500, 'main');
  },
  s09c: async (R) => {
    const baris = (t) => ({ t, naik: 'tombol' }), kk = [{ t: 'Kekurangan' }, { t: /^Rp 560\.000$/, n: 0 }], hpp = tb('Hitung HPP');
    await bukaS(R, PRODUKSI, BIAYA); await tap(R, baris('DP 1'), 500); await keY(R, baris('DP 1'), 285); await R.segmen('09', true); R.potong(15);
    await R.sorot({ t: 'Rp 400.000', n: -1, naik: 1 }, { k: 74, w: 'DP-nya', w2: 'Rp400.000,', nama: 'DP 1 Rp400.000', tepi: 4 });
    await R.sorot(kk, { k: 74, w: 'Kekurangan', w2: -0.05, nama: 'Kekurangan Rp560.000', tepi: 5 });
    await R.gulir(baris('Pelunasan'), 380, { k: 75, w: 0.0, ms: 600 });
    await R.sorot(baris('Pelunasan'), { k: 75, w: 'Pelunasan,', w2: 'ongkirnya', nama: 'Pelunasan', tepi: 0 });
    await R.sorot(baris('Ongkir'), { k: 75, w: 'Ongkir.', w2: 0.6, nama: 'Ongkir', tepi: 0 }); await cek(R, '9e');
    await bukaS(R, DALAM, 'Gamis Safira'); await R.diam({ k: 76, w: 0.0, label: 'daftar Produksi' });
    await R.klik({ css: '[aria-label="Pilih Rok Nabila"]' }, { k: 76, w: 'sekaligus?', nama: 'centang Rok Nabila' });
    await R.klik({ css: '[aria-label="Pilih Gamis Safira"]' }, { k: 76, w: 'Centang', nama: 'centang Gamis Safira' });
    await R.klik({ css: '.fixed button', t: 'Bayar', n: -1 }, { k: 76, w: 'Bayar.', nama: 'Bayar', muat: 'Bayar Biaya Produksi' }); await cek(R, '9f');
    await bukaS(R, PRODUKSI, BIAYA); await keY(R, hpp, 330); await R.diam({ k: 77, w: 0.0, label: 'Detail Produksi' });
    await R.sorot([{ t: 'Sudah Dibayarkan' }, { t: /^Rp 400\.000$/, n: 0 }], { k: 77, w: 'Catat', w2: 'lalu', nama: 'biaya yang dicatat', tepi: 5 });
    await R.klik(hpp, { k: 77, w: 'Hitung', nama: 'Hitung HPP', muat: 'Terapkan ke Varian' }); await cek(R, '9g');
    await R.sorot([kt('Mocca / M'), kt('Navy / L')], { k: 78, w: 'dibagi', w2: -0.05, nama: 'HPP per varian', tepi: 0 });
    await R.ketuk({ css: '.fixed button', t: 'Batal', n: -1 });
  },
  // 10. Barang datang sebagian (k79–k86). Tandai Ready Mocca M 2 dari 3 (*).
  s10: async (R) => {
    const m = { css: '[aria-label="Pilih varian Mocca / M"]' }, q = { css: '.fixed input[inputmode=numeric], .fixed input[type=number]' };
    await bukaS(R, PRODUKSI, BIAYA); await keY(R, kt('Mocca'), 400); await R.segmen('10'); await cek(R, '10a');
    await R.sorot(kt('Mocca'), { k: 80, w: 'Mocca', w2: -0.05, nama: 'Mocca M', tepi: 0 });
    await R.klik(m, { k: 81, w: 'Mocca', nama: 'centang Mocca M', muat: '1 varian dipilih' });
    await R.klik({ css: '.fixed button', t: /^Tandai Ready/, n: -1 }, { k: 81, w: 'Tandai', nama: 'Tandai Ready', muat: q }); await cek(R, '10b'); await R.teks(400, '.fixed.inset-0.z-50');
    console.log(await R.page.evaluate(() => [...document.querySelectorAll('.fixed')].at(-1).innerText.replace(/\n+/g, ' ¶ ') + [...document.querySelectorAll('.fixed input,.fixed textarea')].map((e) => `${e.type} ${e.placeholder} ${e.value}`).join(' | ')));
  },
  s10b: async (R) => { // (*)
    const q = { css: '.fixed input[type=number]' }, c = { css: '.fixed input[placeholder^="Catatan kedatangan"]' }; await R.segmen('10', true); R.potong(5);
    await R.sorot(q, { k: 82, w: 'Isi', w2: 'angka', nama: 'jumlah yang datang', tepi: 3 });
    await (await R.el(q)).evaluate((e) => { e.focus(); e.select(); }); await R.ketik('2', { k: 82, w: '2.' }); await lepas(R);
    if (await (await R.el(q)).inputValue() !== '2') throw new Error('jumlah bukan 2');
    await R.sorot(c, { k: 82, w: 'Catatan', w2: -0.05, nama: 'Catatan kedatangan', tepi: 3 }); await cek(R, '10c');
    await R.klik({ css: '.fixed button', t: 'Tandai Ready', n: -1 }, { k: 83, w: 'Tandai', nama: 'Tandai Ready', muat: async () => { await R.page.waitForFunction(() => !/Masukkan qty yang tiba di gudang/.test(document.body.innerText), null, { timeout: 40000 }); await R.el('Sebagian', 20000); await R.jeda(2000); } });
    await cek(R, '10d'); await R.teks(3500, 'main');
  },
  s10c: async (R) => {
    const m = kt('Mocca'); await bukaS(R, PRODUKSI, BIAYA); await R.segmen('10', true); R.potong(9);
    await keY(R, m, 420); await R.diam({ k: 84, w: 0.0, ...T });
    await R.sorot({ t: 'Sebagian' }, { k: 84, w: 'Label', w2: 'Sebagian,', nama: 'Sebagian', tepi: 5 });
    await R.sorot({ t: /tiba 2\/3/ }, { k: 84, w: 'baru', w2: -0.05, nama: 'tiba 2/3', tepi: 5 });
    await bukaS(R, '/admin/preorder?tab=produksi&sub=belum-ready', 'Gamis Safira'); await R.diam({ k: 85, w: 0.0, label: 'Belum Ready' });
    await R.sorot(tb('Belum Ready'), { k: 85, w: 'pindah', w2: -0.05, nama: 'Belum Ready', tepi: 0 });
    await R.sorot([{ t: /^Ready 2\/6 pcs/ }, { t: '33%' }], { k: 86, w: 'Garis', w2: -0.05, nama: 'garis barang datang', tepi: 6 }); await cek(R, '10e');
  },
  // 11. Atur siapa yang dapat duluan (k87–k91): lembar Tandai Ready dan Pindahkan hanya dibuka.
  s11: async (R) => {
    const m = kt('Mocca'); await bukaS(R, PRODUKSI, BIAYA); await keY(R, m, 420); await R.segmen('11');
    await R.klik({ t: '2 pembeli', naik: 'tombol' }, { k: 87, w: 'otomatis', nama: '2 pembeli' }); await cek(R, '11a');
    await R.sorot({ t: /^Maya/, naik: 1 }, { k: 87, w: '2', w2: -0.05, nama: 'Maya 2 pcs', tepi: 2 });
    await R.gulir(tb('Rekap Per Pelanggan'), 230, { k: 88, w: 0.0, ms: 600 });
    await R.klik(tb('Rekap Per Pelanggan'), { k: 88, w: 'Rekap', nama: 'Rekap Per Pelanggan', muat: 'Pilih semua yang belum ready' });
    await R.gulir({ css: '[aria-label="Pilih barang belum ready Lina"]' }, 280, { k: 88, w: 'Pelanggan.', ms: 500 }); await cek(R, '11b');
    await R.klik({ css: '[aria-label="Pilih barang belum ready Lina"]' }, { k: 89, w: 'Centang', nama: 'centang Lina' }); await cek(R, '11c');
    await R.klik({ css: '.fixed button', t: /^Tandai Ready/, n: -1 }, { k: 89, w: 'Tandai', nama: 'Tandai Ready' }); await cek(R, '11d');
    await R.ketuk({ css: '.fixed button', t: 'Batal', n: -1 }); await R.ketuk({ css: '[aria-label="Pilih barang belum ready Lina"]' }); await keY(R, tb('Pindahkan'), 420); await R.diam({ k: 90, w: 0.0, ...T });
    await R.klik(tb('Pindahkan'), { k: 90, w: 'Pindahkan', nama: 'Pindahkan' }); await cek(R, '11e');
    console.log(await R.page.evaluate(() => [...document.querySelectorAll('.fixed')].at(-1).innerText.replace(/\n+/g, ' ¶ ') + [...document.querySelectorAll('.fixed input,.fixed select')].map((e) => e.outerHTML.replace(/ class="[^"]*"/, '').slice(0, 300)).join(' | ')));
  },
  s11b: async (R) => {
    await R.segmen('11', true); R.potong(11);
    await R.sorot({ t: 'Lina', n: -1, naik: 'tombol' }, { k: 91, w: 'pelanggan', w2: 'isi', nama: 'Lina', tepi: 2 });
    await R.sorot({ t: /^Jumlah/, n: -1, naik: 2 }, { k: 91, w: 'jumlahnya,', w2: 'klik', nama: 'Jumlah', tepi: 3 });
    await R.sorot({ css: '.fixed button', t: /^Pindahkan \(/, n: -1 }, { k: 91, w: 'Pindahkan.', w2: 0.7, nama: 'Pindahkan', tepi: 3 });
    await R.ketuk({ css: '.fixed button', t: 'Batal', n: -1 });
  },
  // 12. Gagal (k92–k98). Lembar Gagal Gamis Safira hanya dibuka. Batalkan Gagal diperlihatkan di Rok Nabila (ditandai gagal di luar kamera).
  s12: async (R) => {
    const l = { css: '[aria-label="Pilih varian Navy / L"]' }, merah = { css: '.fixed p, .fixed div', t: /^Pcs pembeli varian terpilih/, n: -1 };
    await bukaS(R, PRODUKSI, BIAYA); await keY(R, kt('Navy'), 480); await R.segmen('12');
    await R.sorot(kt('Navy'), { k: 92, w: 'salah', w2: -0.05, nama: 'Navy', tepi: 0 });
    await R.klik(l, { k: 93, w: 'Centang', nama: 'centang Navy L', muat: '1 varian dipilih' });
    await R.klik({ css: '.fixed button', t: /^Gagal/, n: -1 }, { k: 93, w: 'Gagal', nama: 'Gagal', muat: 'Tandai Gagal Produksi' }); await cek(R, '12a');
    await sorotTeks(R, merah, 'Pcs pembeli', 'dibatalkan,', { k: 94, w: 'Pesanan', w2: -0.05, nama: 'pesanan dibatalkan' });
    await sorotTeks(R, merah, 'dan uang', 'saldo pembeli', { k: 95, w: 'Uang', w2: -0.05, nama: 'kembali ke saldo' });
    await sorotTeks(R, merah, 'Pcs yang sudah datang', 'tidak ikut dibatalkan', { k: 96, w: 'Barang', w2: -0.05, nama: 'yang sudah datang' });
    await R.sorot(merah, { k: 97, w: 'Baca', w2: 'karena', nama: 'keterangan', tepi: 14 });
    await R.sorot({ css: '.fixed button', t: 'Tandai Gagal Produksi', n: -1 }, { k: 97, w: 'pesanannya', w2: -0.05, nama: 'Tandai Gagal Produksi', tepi: 3 });
    await R.ketuk({ css: '.fixed button', t: 'Batal', n: -1 });
    await bukaS(R, `/admin/orders/produksi/${NABILA}`, 'Batalkan Gagal'); await R.diam({ k: 98, w: 0.0, label: 'Rok Nabila gagal' }); await cek(R, '12b');
    await R.sorot(tb('Batalkan Gagal'), { k: 98, w: 'ada', w2: -0.05, nama: 'Batalkan Gagal', tepi: 5 });
  },
  s13b: async (R) => {
    const m = { css: '[aria-label="Pilih varian Mocca / M"]' };
    await bukaS(R, PRODUKSI, BIAYA); await keY(R, kt('Mocca'), 480); await R.segmen('13', true); R.potong(5); await R.diam({ k: 101, w: -0.1, label: 'Rekap Varian' });
    await R.klik(m, { k: 101, w: 'Centang', nama: 'centang Mocca M', muat: '1 varian dipilih' });
    await R.klik({ css: '.fixed button', t: /^Belum Ready/, n: -1 }, { k: 101, w: 'Belum', nama: 'Belum Ready', muat: 'Ya, Tandai Belum Ready' }); await cek(R, '13b');
    await sorotTeks(R, { css: '.fixed p, .fixed div', t: /^Item varian terpilih/, n: -1 }, 'Item varian', 'Belum Ready', { k: 102, w: 'kembali', w2: -0.05, nama: 'kembali Belum Ready' });
    await R.ketuk({ css: '.fixed button', t: 'Batal', n: -1 });
  },
  // 14. Barang datang semua (k103–k108). Tandai Ready sisanya sudah dijalankan di luar kamera. (*) Info Ready menandai Maya sudah dikabari.
  s14: async (R) => {
    const info = { t: 'Info Ready', naik: 'tombol', dalam: kt('Maya') };
    await bukaS(R, '/admin/preorder?tab=produksi&sub=dalam-produksi', 'Tunik Salwa'); await R.segmen('14');
    await R.klik(tb('Ready'), { k: 103, w: 'datang,', nama: 'Ready', muat: 'Gamis Safira' }); await cek(R, '14a');
    await R.sorot({ t: /^Ready 6\/6 pcs/ }, { k: 103, w: 'pindah', w2: -0.05, nama: 'Ready 6/6 pcs', tepi: 5 });
    await bukaS(R, '/admin/products', 'Duplikat'); await R.ketuk({ t: /^Ready Stock/, naik: 'tombol' }); await R.el('Gamis Safira (Ready)'); await R.jeda(900);
    await R.diam({ k: 104, w: 0.0, label: 'Produk Ready Stock' }); await cek(R, '14b');
    await R.sorot({ t: /^Stok:/ }, { k: 104, w: 'jadi', w2: -0.05, nama: 'Stok: 2 pcs', tepi: 6 });
  },
  s14b: async (R) => {
    const info = { t: 'Info Ready', naik: 'tombol', dalam: kt('Maya') };
    await bukaS(R, '/admin/preorder?tab=produksi&sub=ready', 'Gamis Safira'); await R.segmen('14', true); R.potong(5); await R.diam({ k: 105, w: 0.0, label: 'daftar Ready' });
    await R.klik({ t: 'Gamis Safira' }, { k: 105, w: 'produknya,', nama: 'Gamis Safira', muat: BIAYA });
    await R.gulir(tb('Rekap Per Pelanggan'), 200, { k: 105, w: 'lalu', ms: 500 });
    await R.klik(tb('Rekap Per Pelanggan'), { k: 105, w: 'Rekap', nama: 'Rekap Per Pelanggan', muat: 'Info Ready' });
    await R.gulir(info, 420, { k: 105, w: 'Pelanggan.', ms: 500 }); await cek(R, '14c');
    await R.klik(info, { k: 106, w: 'Info', nama: 'Info Ready', muat: tiruWA(R, 'Maya') }); await cek(R, '14d');
    await R.jeda(1500); await tutupWA(R); await R.diam({ k: 107, w: -0.1, label: 'kembali ke kartu' }); await cek(R, '14e');
    await R.teks(3000, 'main');
  },
  s14c: async (R) => {
    await R.segmen('14', true); R.potong(11);
    await R.sorot({ t: 'Info Ready', naik: 'tombol', dalam: kt('Maya') }, { k: 107, w: 'bertanda', w2: -0.05, nama: 'Info Ready bercentang', tepi: 7 });
    await bukaS(R, '/admin/preorder?tab=produksi&sub=ready', 'Gamis Safira'); await R.diam({ k: 108, w: 0.0, label: 'daftar Ready' });
    await R.sorot(R.nav('Keep & Kirim'), { k: 108, w: 'menu', w2: -0.05, nama: 'Keep & Kirim', tepi: 0 });
  },
  // 15. Selesai (k109–k113). (*) Tandai Selesai menggeser Gamis Safira ke Selesai; mengulang rekaman = Kembalikan ke Ready dulu.
  s15: async (R) => {
    const kartu = kt('Gamis Safira');
    await bukaS(R, '/admin/preorder?tab=produksi&sub=ready', 'Gamis Safira'); await relKanan(R); await R.segmen('15');
    await R.sorot(tb('Selesai'), { k: 109, w: 'Selesai.', w2: 0.9, nama: 'Selesai', tepi: 0 }); await cek(R, '15a');
    await R.klik(di('Tandai Selesai', 'Gamis Safira'), { k: 110, w: 'Tandai', nama: 'Tandai Selesai', muat: '1 produk ditandai selesai.' });
    await R.page.evaluate(() => { window.__semua = {}; document.body.append(document.createComment('')); }); await R.jeda(900); await R.diam({ k: 110, w: 'kartunya.', label: 'sudah ditandai selesai' }); await cek(R, '15b');
    await relKanan(R);
    await R.klik(tb('Selesai'), { k: 111, w: 'Selesai,', nama: 'Selesai', muat: 'Kembalikan ke Ready' }); await cek(R, '15c');
    await R.sorot(tb('Bulan Ini'), { k: 111, w: 'Bulan', w2: 'atau', nama: 'Bulan Ini', tepi: 2 });
    await R.sorot(tb('Bulan Lalu'), { k: 111, w: 'Bulan#2', w2: 0.8, nama: 'Bulan Lalu', tepi: 2 });
    await R.klik({ t: /^Belum Terkirim/, naik: 'tombol' }, { k: 112, w: 'Belum', nama: 'Belum Terkirim' }); await R.jeda(900);
    await R.sorot({ t: 'Masih ada barang belum terkirim' }, { k: 112, w: 'barang', w2: -0.05, nama: 'Masih ada barang belum terkirim', tepi: 5 }); await cek(R, '15d');
    await R.sorot(di('Kembalikan ke Ready', 'Gamis Safira'), { k: 113, w: 'Kembalikan', w2: 0.8, nama: 'Kembalikan ke Ready', tepi: 3 });
  },
  // 16. Ringkasan (k114–k117). Rok Nabila sudah datang 1 dari 2 pcs supaya Belum Ready berisi. Pencarian hanya mencari di bagian yang sedang dibuka.
  s16: async (R) => {
    const cari = { css: 'main input', n: 0 };
    await bukaS(R, '/admin/preorder', 'Gamis Nadira'); await R.segmen('16');
    await R.sorot(tb('Open PO'), { k: 114, w: 'Open', w2: 'PO,', nama: 'Open PO', tepi: 0 });
    await R.klik(tb('Closed PO'), { k: 114, w: 'Closed', nama: 'Closed PO' }); await R.jeda(900); await cek(R, '16a');
    await R.klik(tb('Produksi'), { k: 114, w: 'Produksi,', nama: 'Produksi', muat: 'Tunik Salwa' });
    await relKanan(R); await R.klik(tb('Ready'), { k: 114, w: 'Ready,', nama: 'Ready', muat: 'Gamis Aisyah' });
    await relKanan(R); await R.klik(tb('Selesai'), { k: 114, w: 'Selesai.', nama: 'Selesai', muat: 'Kembalikan ke Ready' }); await cek(R, '16b');
    await bukaS(R, '/admin/preorder', 'Gamis Nadira'); await R.diam({ k: 115, w: 0.0, label: 'Open PO' });
    await R.sorot(tb('Tutup PO terlama'), { k: 115, w: 'cek', w2: 'dekat', nama: 'Tutup PO terlama', tepi: 3 });
    await R.sorot({ t: /^Tutup PO:/ }, { k: 115, w: 'dekat', w2: -0.05, nama: 'tanggal Tutup PO', tepi: 5 });
    await bukaS(R, '/admin/preorder?tab=produksi&sub=belum-ready', 'Rok Nabila'); await R.diam({ k: 116, w: 0.0, label: 'Belum Ready' });
    await R.sorot(tb('Belum Ready'), { k: 116, w: 'Belum', w2: 'barangkali', nama: 'Belum Ready', tepi: 0 });
    await R.sorot([{ t: /^Ready 1\/2 pcs/ }, { t: '50%' }], { k: 116, w: 'barangkali', w2: -0.05, nama: 'Ready 1/2 pcs', tepi: 6 }); await cek(R, '16c');
  },
  s16b: async (R) => {
    const cari = { css: 'main input', n: 0 };
    await bukaS(R, '/admin/preorder?tab=produksi&sub=ready', 'Gamis Aisyah'); await relKanan(R); await R.segmen('16', true); R.potong(12); await R.diam({ k: 117, w: 0.0, label: 'daftar Ready' });
    await R.sorot(cari, { k: 117, w: 'bingung', w2: 'cari', nama: 'kolom pencarian', tepi: 2 });
    await (await R.el(cari)).evaluate((e) => e.focus()); await R.ketik('Safira', { k: 117, w: 'cari', per: 0.08 }); await lepas(R); await R.jeda(1200); await relKanan(R);
    await R.klik(tb('Selesai'), { k: 117, w: 'bagian.', nama: 'Selesai', muat: 'Kembalikan ke Ready' }); await cek(R, '16d');
    await R.sorot({ t: 'Gamis Safira' }, { k: 117, w: 'Selamat', w2: -0.05, nama: 'Gamis Safira', tepi: 6 });
  },
};
