/**
 * Langkah rekam A36 (uang Shopee untuk pemilik), dijalankan reel.cjs dari salinan aplikasi. Semua isi marketplace = tiruan (A36-tiruan.cjs), jadi
 * tiap langkah berdiri sendiri dan boleh direkam ulang. k = nomor kalimat, w = kata. Hitungan yang tidak punya layar sendiri (contoh satu pesanan,
 * akibat retur, PPN iklan) digambar sebagai kertas hitungan di atas halaman (`kertas`), angkanya sama dengan naskah/A36-uang-shopee.md.
 */
const fs = require('fs'), path = require('path');
const T = require('./A36-tiruan.cjs'), tiruanAdmin = require('./A15-tiruan.cjs');
const MP = '/admin/marketplace', AKUN = '/admin/account', AM = '/admin/settings/admin-management', L = `${MP}/laporan`;
const SAMAR = fs.readFileSync(path.join(__dirname, 'A01-samarkan.js'), 'utf8').split('\n').filter((b) => !b.includes('xx-xxxx') && !b.includes('12345${')).join('\n');
const siap = async (R, awal, u) => { await R.page.context().addInitScript({ content: SAMAR }); R.D = await T(R.page, awal); if (u) { await R.page.evaluate(() => sessionStorage.clear()).catch(() => {}); await R.buka(u); } };
const Y = 380;
const tab = (t) => ({ css: 'main a', t: new RegExp(`^${t} ?\\d*$`) });
const P = (r, n = 0) => ({ t: r, n });
const kartu = (r, n = 0) => ({ t: r, n, naik: 'kartu', lebar: 300 });
const chip = (t, n = 0) => ({ css: 'main button', t: new RegExp(`^${t}`), n });
const baris = (t, dalam, n = 0) => ({ t, n, naik: 1, ...(dalam ? { dalam } : {}) });
const bidang = (j) => ({ css: 'main section', t: new RegExp(`^${j}`) });
const li = (r, n = 0) => ({ css: 'li', t: r, n });
const izin = (t) => ({ css: 'button[role=switch]', t: new RegExp(`^${t}`) });
const grup = (t) => ({ css: 'button[aria-expanded]', t: new RegExp(`^${t}`) });
const admin = (n) => ({ css: 'section button', t: new RegExp(`${n} (\\(Saya\\) )?(Admin|Super)`) });
const S = (R, d, k, w, nama, o = {}) => R.sorot(d, { k, w, nama, tepi: 3, ...o });
const G = (R, d, k, w = 0, y = Y, ms = 550) => R.gulir(d, y, { k, w, ms });
const taruh = async (R, d, y) => { await (await R.el(d)).evaluate((e, y) => scrollTo(0, scrollY + e.getBoundingClientRect().top - y), y); };
const tengah = async (R, d) => { await (await R.el(d)).evaluate((e) => { const p = e.closest('nav,div'); e.scrollIntoView({ inline: 'center', block: 'nearest' }); return !!p; }); };

/** Kertas hitungan di atas halaman: [tulisan, angka, gaya?]; gaya: 'hasil' (garis dan tebal), 'min', 'ket'. `n` baris pertama yang tampil. */
const gambar = (b) => `data:image/jpeg;base64,${fs.readFileSync(path.join(__dirname, 'aset/A36', `${b}.jpg`)).toString('base64')}`;
const kertas = async (R, judul, isi, n = isi.length, foto = 'black', ket = '') => R.page.evaluate(([judul, isi, n, foto, ket]) => {
  let d = document.getElementById('kertas'); if (d) d.remove(); d = document.createElement('div'); d.id = 'kertas';
  d.innerHTML = `<style>#kertas{position:fixed;inset:0;z-index:2147483600;background:#ECEBEF;font-family:Inter,Roboto,sans-serif;color:#222126}
    #kertas .k{position:absolute;left:18px;right:18px;top:190px;background:#fff;border-radius:4px;box-shadow:5px 6px 0 rgba(39,34,143,.13);padding:20px 18px 16px}
    #kertas header{display:flex;gap:14px;align-items:center;padding-bottom:14px;border-bottom:2px solid #27228F}#kertas header img{width:58px;height:58px;border-radius:4px;object-fit:cover}
    #kertas b.j{display:block;font-size:19px;line-height:1.25;font-weight:800;color:#27228F}#kertas header small{display:block;font-size:13.5px;margin-top:3px;color:#222126b8}
    #kertas .b{display:flex;justify-content:space-between;align-items:center;gap:10px;min-height:50px;border-bottom:1px solid #22212618;font-size:16px;font-weight:600}
    #kertas .b span:last-child{font-size:18px;font-weight:700;white-space:nowrap;font-variant-numeric:tabular-nums}#kertas .min span:last-child{color:#B3261E}
    #kertas .hasil{border-top:2px solid #222126;border-bottom:0;margin-top:-1px;font-weight:800}#kertas .hasil span:last-child{font-size:21px;color:#27228F}#kertas .sembunyi{visibility:hidden}</style>
    <div class="k"><header>${foto ? `<img src="${foto}">` : ''}<div><b class="j">${judul}</b>${ket ? `<small>${ket}</small>` : ''}</div></header>
    ${isi.map(([t, a, g = ''], i) => `<div class="b ${g} ${i >= n ? 'sembunyi' : ''}" data-b="${i}"><span>${t}</span><span>${a}</span></div>`).join('')}</div>`;
  document.body.appendChild(d);
}, [judul, isi, n, foto ? gambar(foto) : '', ket]);
const tutup = (R) => R.page.evaluate(() => { document.getElementById('kertas')?.remove(); document.getElementById('lapis')?.remove(); });
const B = (i) => ({ css: `#kertas [data-b="${i}"]` });
/** Baris kertas yang muncul satu per satu: [[jumlah baris, k, w], …]. */
const tulis = async (R, k, tahap) => { let baru = !(await R.page.evaluate(() => !!document.getElementById('kertas'))); for (const [n, kal, w] of tahap) { await kertas(R, k.judul, k.isi, n, k.foto, k.ket); await R.diam({ k: kal, w, label: `${k.judul} ${n}`, tempat: !baru }); baru = false; } };
const lapis = (R, html) => R.page.evaluate((h) => { document.getElementById('lapis')?.remove(); const d = document.createElement('div'); d.id = 'lapis'; d.style.cssText = 'position:fixed;inset:0;z-index:2147483500;font-family:Inter,Roboto,sans-serif;color:#222126'; d.innerHTML = h; document.body.appendChild(d); }, html);
/** Lembar Excel laporan Penghasilan (tiruan, tanpa merek): nomor pesanan yang sama dengan daftar Perlu laporan. */
const EXCEL = `<div style="position:absolute;inset:0;background:#fff;font-weight:600;font-size:13px"><div style="height:150px;background:#1f6f43;color:#fff;display:flex;flex-direction:column;justify-content:flex-end;padding:0 16px 16px"><small style="opacity:.85">Excel</small><b data-judul style="font-size:16px">Income.sudah_dilepas.xlsx</b></div>
  <div class="r" style="display:grid;grid-template-columns:134px 84px 76px 96px;background:#e6f1ea;font-weight:800;height:58px;align-items:center;border-bottom:1px solid #d5d8dc"><span>No. Pesanan</span><span>Harga jual</span><span>Biaya</span><span>Penghasilan</span></div>
  ${[['261203T8LM4X', '200.000', '-30.000', '170.000'], ['261205X2JC9M', '200.000', '-30.000', '170.000'], ['261209R6VN2H', '200.000', '-30.000', '170.000'], [T.PERLU, '200.000', '-30.000', '170.000'], ['261216Q3BZ7F', '200.000', '-30.000', '170.000']].map((b, i) => `<div data-x="${i}" style="display:grid;grid-template-columns:134px 84px 76px 96px;height:54px;align-items:center;border-bottom:1px solid #d5d8dc">${b.map((x) => `<span>${x}</span>`).join('')}</div>`).join('')}
  <style>#lapis span{padding:0 8px;border-right:1px solid #e4e6e9;height:100%;display:flex;align-items:center}</style></div>`;
const PEMILIH = `<div style="position:absolute;inset:0;background:rgba(0,0,0,.5)"></div><div style="position:absolute;left:0;right:0;bottom:0;height:560px;background:#fff;border-radius:22px 22px 0 0;padding:22px 18px;box-sizing:border-box"><b style="font-size:18px">Unduhan</b>
  <div data-berkas style="display:flex;gap:14px;align-items:center;margin-top:18px;padding:14px;border:1px solid #d9dadf;border-radius:12px"><i style="width:44px;height:52px;border-radius:5px;background:#1f6f43;color:#fff;display:flex;align-items:center;justify-content:center;font:800 13px Inter">XLSX</i><div><div style="font-size:15px;font-weight:700">Income.sudah_dilepas.xlsx</div><small style="color:#666">Hari ini 08.58</small></div></div></div>`;
const berkas = { name: 'Income.sudah_dilepas.xlsx', mimeType: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet', buffer: Buffer.from('tiruan') };
const kirimFile = (R) => R.page.locator('#impor-laporan input[type=file]').setInputFiles(berkas);

/** Pilihan `<select>` digambar HP (tidak ikut terpotret), jadi dibuat tiruannya dengan isi yang sama (pola A20). */
const bukaPilihan = async (R, d, o) => R.klik(d, { ...o, gerak: 'lebur', muat: { css: '#pilihan li' }, aksi: async (h) => h.evaluate((s) => {
  const e = document.createElement('div'); e.id = 'pilihan'; window.__sel = s;
  e.innerHTML = `<style>#pilihan{position:fixed;inset:0;z-index:2147483647;background:rgba(0,0,0,.52);display:flex;align-items:center;justify-content:center;font-family:Inter,Roboto,sans-serif}#pilihan ul{list-style:none;margin:0;padding:10px 0;width:320px;background:#fff;border-radius:20px;color:#222126}
    #pilihan li{display:flex;align-items:center;gap:12px;padding:14px 20px;font-size:16px}#pilihan li i{flex:none;width:18px;height:18px;border-radius:50%;border:2px solid #777}#pilihan li.ya i{border:6px solid #2F5BB7}</style><ul></ul>`;
  for (const o of s.options) { const l = document.createElement('li'); l.className = o.selected ? 'ya' : ''; l.dataset.v = o.value; l.innerHTML = '<i></i><span></span>'; l.querySelector('span').textContent = o.textContent.trim(); e.querySelector('ul').appendChild(l); }
  document.body.appendChild(e);
}) });
const pilih = async (R, t, o) => R.klik({ css: '#pilihan li', t }, { ...o, gerak: 'lebur', aksi: async (h) => { await h.evaluate((l) => { const s = window.__sel, v = l.dataset.v; document.getElementById('pilihan').remove(); Object.getOwnPropertyDescriptor(HTMLSelectElement.prototype, 'value').set.call(s, v); s.dispatchEvent(new Event('change', { bubbles: true })); }); await R.jeda(900); } });

const ONGKOS = { judul: 'Contoh satu pesanan', ket: 'Gamis Aruna, Black M', foto: 'black', isi: [['Harga jual', 'Rp200.000'], ['Biaya Shopee', '−Rp30.000', 'min'], ['Dana diterima', 'Rp170.000', 'hasil'], ['Modal gamis', '−Rp110.000', 'min'], ['Sisa', 'Rp60.000', 'hasil'], ['Sisa dari harga jual', '30%']] };
const GAGAL = { judul: 'Gagal Kirim', ket: 'Paket balik, tidak sampai ke pembeli', foto: 'navy', isi: [['Penjualan', 'Rp0'], ['Gamis utuh', 'Stok kembali'], ['Gamis rusak', 'Rugi Rp110.000', 'min'], ['Biaya Shopee', 'Ikut angka Shopee']] };
const RETUR = { judul: 'Retur Pembeli', ket: 'Beli dua, dikembalikan satu', foto: 'black', isi: [['Beli 2 gamis', 'Rp400.000'], ['Kembali 1 gamis', '−Rp200.000', 'min'], ['Yang terjual, 1 gamis', 'Rp200.000', 'hasil']] };
const REFUND = { judul: 'Refund Saja', ket: 'Tidak ada barang yang balik', foto: 'naura', isi: [['Uangnya', 'Kembali ke pembeli', 'min'], ['Barangnya', 'Tidak kembali', 'min'], ['Refund penuh', 'Hilang dua-duanya', 'min']] };
const PPN = { judul: 'Isi saldo iklan', ket: 'PPN 11 persen ikut dibayar', foto: '', isi: [['Biaya iklan', 'Rp100.000'], ['PPN 11%', 'Rp11.000'], ['Yang terpotong', 'Rp111.000', 'hasil']] };
const UNTUNG = { judul: 'Iklan Gamis Aruna', ket: 'Penjualan dari iklan Rp1.000.000', foto: 'black', isi: [['Sisa 30%', 'Rp300.000'], ['Iklan Rp200.000 + PPN', '−Rp222.000', 'min'], ['Masih untung', 'Rp78.000', 'hasil']] };
const RUGI = { judul: 'Iklan Khimar Naura', ket: 'Penjualan dari iklan Rp600.000', foto: 'naura', isi: [['Sisa 30%', 'Rp180.000'], ['Iklan Rp200.000 + PPN', '−Rp222.000', 'min'], ['Rugi per minggu', '−Rp42.000', 'hasil'], ['Batas biaya iklannya', '± Rp162.000']] };
const JALAN = { judul: 'Pilihannya tiga', ket: 'Diubah di aplikasi Shopee', foto: 'naura', isi: [['1. Naikkan target ROAS', ''], ['2. Cek harga jualnya', ''], ['3. Hentikan iklannya', '']] };

const SALDO = `${MP}/saldo`, U = kartu('Toko Contoh Utama'), dU = (t) => baris(t, U);
const tile = (t, n = 0) => ({ css: 'main button', t: new RegExp(`^${t} `), n });
const iklan = (n) => ({ css: 'main li, main article', t: new RegExp(`^${n}`) });
const angka = (t) => ({ t, naik: 1, dalam: bidang('Ringkasan') });
const toko = (n) => ({ css: 'main li', t: new RegExp(`^${n}`) });

module.exports = {
  s01: async (R) => {
    await siap(R, { kejadian: 4 }, L); await taruh(R, bidang('Ringkasan'), 190); await R.segmen('01');
    await S(R, angka('Penjualan bersih'), 1, 'ramai', 'penjualan ramai');
    await S(R, angka('Dana diterima'), 1, 'uang', 'uang di rekening');
    await S(R, angka('Dana diterima'), 2, 'uangnya', 'dana diterima');
    await R.buka(SALDO); await R.diam({ k: 3, w: 0.05, label: 'Saldo marketplace' });
    await S(R, baris('Perkiraan dana belum cair'), 3, 'ditahan', 'dana yang ditahan');
    await R.buka(L); await taruh(R, bidang('Ringkasan'), 190); await R.diam({ k: 4, w: 0.05, label: 'Ringkasan' });
    await S(R, angka('Biaya marketplace'), 4, 'biaya,', 'biaya Shopee');
    await S(R, angka('Iklan & potongan saldo'), 5, 'iklan,', 'potongan iklan');
    await S(R, angka('Laba marketplace'), 6, 'labanya.', 'Laba marketplace', { w: 'kelihatan' });
    await R.buka(MP); await R.diam({ k: 7, w: 0.05, label: 'Pesanan Marketplace' });
    await S(R, tab('Pesanan Shopee'), 7, 'pesanan', 'Pesanan Shopee');
  },
  s02: async (R) => {
    await siap(R, { kejadian: 4 }, MP); await R.segmen('02');
    await S(R, tab('Pesanan Shopee'), 8, 'siapa', 'Pesanan Marketplace', { w2: 1.9 });
    await S(R, tab('Input Biaya'), 8, 'angka', 'angka uang');
    await R.klik(R.nav('Akun'), { k: 9, w: 'Akun,', nama: 'Akun', muat: 'Akun Saya' });
    const m = { css: 'main a, a', t: /^Manajemen Admin/ }; await G(R, m, 9, 'buka', 380, 500);
    await tiruanAdmin(R.page, {});
    await R.klik(m, { k: 9, w: 'Manajemen', nama: 'Manajemen Admin', muat: 'Tambah Admin Baru' });
    await R.klik({ css: '.sticky button', t: 'Perizinan Admin' }, { k: 9, w: 'izin', nama: 'Perizinan Admin', muat: { t: /^\d+ dari \d+ izin$/ } });
    await R.klik(admin('Nia Kartika'), { k: 9, w: 'bersangkutan.', nama: 'Nia Kartika', muat: 'Kelola pesanan & Keep reseller' });
    const g = grup('Pesanan Marketplace'); await G(R, g, 10, 0, 200, 550);
    await R.klik(g, { k: 10, w: 'memproses', nama: 'Pesanan Marketplace', muat: izin('Catat pesanan marketplace') });
    await S(R, izin('Catat pesanan marketplace'), 10, 'Catat', 'Catat pesanan marketplace', { tepi: 0 });
    await S(R, izin('Keuangan marketplace'), 11, 'Keuangan', 'Keuangan marketplace', { tepi: 0 });
    await G(R, grup('Keuangan & Laporan'), 12, 0, 200, 600);
    await R.klik(grup('Keuangan & Laporan'), { k: 12, w: 'laba', nama: 'Keuangan & Laporan', muat: izin('Laporan penjualan') });
    await S(R, izin('Laporan penjualan'), 12, 'Laporan', 'Laporan penjualan & operasional', { tepi: 0 });
    await G(R, izin('Kelola Saldo Bank'), 13, 0, 380, 600);
    await S(R, izin('Kelola Saldo Bank'), 13, 'Kelola', 'Kelola Saldo Bank / Kas', { tepi: 0 });
    await R.buka(AM); await R.ketuk({ css: '.sticky button', t: 'Perizinan Admin' }); await R.diam({ k: 14, w: 0.05, label: 'Perizinan Admin' });
    await S(R, admin('Sari Wijaya'), 14, 'Super', 'Super Admin', { tepi: 0 });
  },
  s03: async (R) => {
    await R.page.context().addInitScript({ content: SAMAR }); await tiruanAdmin(R.page, {}); await R.buka(AM); await R.ketuk({ css: '.sticky button', t: 'Perizinan Admin' }); await R.segmen('03');
    await R.klik(R.nav('Akun'), { k: 15, w: 'Akun,', nama: 'Akun', muat: 'Akun Saya' });
    const m = { css: 'main a, a', t: /^Pesanan Marketplace/ }; await G(R, m, 15, 'lalu', 380, 600);
    R.D = await T(R.page, { kejadian: 0 });
    await R.klik(m, { k: 15, w: 'Pesanan', nama: 'Pesanan Marketplace', muat: '6 Pesanan' });
    await S(R, [tab('Pesanan Shopee'), tab('Rekap Produk')], 16, 'barisan', 'barisan tab', { w2: 'tab.' });
    await R.gulir(tab('Retur'), -1, { k: 17, w: 0, ms: 400 });
    await S(R, tab('Input Biaya'), 17, 'Input', 'Input Biaya', { w2: 'Shopee,' });
    await S(R, tab('Retur'), 17, 'Retur', 'Retur');
    await R.gulir(tab('Iklan'), -1, { k: 18, w: 0, ms: 350 });
    await S(R, tab('Saldo'), 18, 'Saldo', 'Saldo', { w2: 'Shopee,' });
    await S(R, tab('Iklan'), 18, 'Iklan', 'Iklan');
    await R.gulir(tab('Laporan'), -1, { k: 19, w: 0, ms: 300 });
    await S(R, tab('Laporan'), 19, 'Laporan,', 'Laporan');
    await S(R, chip('Toko Contoh Utama'), 20, 'Utama', 'Toko Contoh Utama', { w: 'dua', w2: 'Utama' });
    await R.gulir(chip('Toko Contoh Cabang'), -1, { k: 20, w: 'dan', ms: 300 });
    await S(R, chip('Toko Contoh Cabang'), 20, 'Cabang.', 'Toko Contoh Cabang', { w2: 0 });
  },
  s04: async (R) => {
    await siap(R, { kejadian: 0 }, MP); await R.segmen('04');
    await tulis(R, ONGKOS, [[0, 21, 'satu']]);
    await S(R, { css: '#kertas header' }, 21, 'pesanan', 'satu pesanan', { tepi: 6 });
    await tulis(R, ONGKOS, [[1, 22, 'dijual'], [2, 23, 'biaya'], [3, 23, 'dana'], [4, 24, 'Modal'], [5, 24, 'Berarti'], [6, 25, '30']]);
    await S(R, B(5), 25, 'persen', '30 persen'); await S(R, B(5), 26, 'menilai', '30 persen');
  },
  s05: async (R) => {
    await siap(R, { kejadian: 0 }, MP); await R.segmen('05');
    const b = bidang('Biaya otomatis'), t = (n) => ({ css: 'li', t: new RegExp(`^Shopee · ${n}`) });
    await R.klik(tab('Input Biaya'), { k: 27, w: 'Input', nama: 'Input Biaya', muat: 'Biaya otomatis' });
    await S(R, b, 27, 'kartu', 'Biaya otomatis', { tepi: 0 });
    await S(R, { t: /^Biaya pesanan terisi sendiri/ }, 28, 'terisi', 'terisi sendiri');
    await S(R, t('Toko Contoh Utama'), 29, 'jumlah', '35 pesanan terisi', { w2: 'terisi' });
    await S(R, t('Toko Contoh Cabang'), 29, 'kapan', 'terakhir dicek');
    R.D.kuning = true; await R.buka(`${MP}/dana`); await R.diam({ k: 30, w: 0.1, label: 'tanda kuning', tempat: true });
    await S(R, t('Toko Contoh Cabang'), 30, 'kuning,', 'tanda kuning', { w2: 'keterangannya,' });
    await S(R, P('Buka pengaturan'), 30, 'Buka', 'Buka pengaturan', { tepi: 4 });
    await S(R, { t: /^Toko ini perlu dihubungkan ulang/ }, 31, 'koneksinya', 'dihubungkan ulang');
  },
  s06: async (R) => {
    await siap(R, { kejadian: 0 }, `${MP}/dana`); await R.segmen('06');
    const lama = P(/^Lebih dari 14 hari/), dua = P(/^8–14 hari/), baru = P(/^0–7 hari/), no = { t: '261208K7QX2M' };
    await G(R, P(/^Menunggu Biaya \(/), 32, 'ke', 230, 900);
    await S(R, P(/^Menunggu Biaya \(/), 32, 'Isinya', 'Menunggu Biaya', { tepi: 5 });
    await G(R, dua, 33, 0, 430, 550); await S(R, [lama], 33, 'umur,', 'menurut umur', { tepi: 5, w2: 'umur,' }); await S(R, dua, 33, 'sejak', 'umur pesanan', { tepi: 5 });
    await G(R, baru, 34, 0, 300, 700); await S(R, baru, 34, 'wajar,', '0–7 hari', { tepi: 5 });
    await G(R, dua, 35, 0, 300, 650); await S(R, dua, 35, 'dilihat', '8–14 hari', { tepi: 5 });
    await G(R, lama, 36, 0, 300, 450); await S(R, lama, 36, 'Lebih', 'Lebih dari 14 hari', { tepi: 5, w2: 'hari,' }); await S(R, no, 36, 'pesanannya', 'nomor pesanan', { tepi: 5 });
    await S(R, { t: 'Shopee · 8 Des' }, 37, 'tertahan,', 'dikemas 8 Desember', { tepi: 5 });
    await S(R, { t: /^1 pcs · perkiraan/ }, 38, 'Uangnya', 'perkiraan uangnya', { tepi: 5 });
  },
  s07: async (R) => {
    await siap(R, { kejadian: 0 }, `${MP}/dana`); await taruh(R, P(/^Lebih dari 14 hari/), 290); await R.segmen('07');
    const perlu = bidang('Perlu laporan');
    await G(R, perlu, 39, 0, 400, 900); await S(R, perlu, 39, 'Perlu', 'Perlu laporan', { tepi: 0 });
    await S(R, baris(T.PERLU, perlu), 40, 'satu.', 'satu pesanan', { w: 'ada', w2: 'satu.' });
    await lapis(R, EXCEL); await R.diam({ k: 40, w: 'laporan', label: 'laporan Penghasilan' });
    await S(R, { css: '#lapis [data-judul]' }, 41, 'dilepas,', 'sudah dilepas', { w: 'dananya', w2: 'dilepas,', tepi: 6 });
    await S(R, { css: '#lapis [data-x="3"]' }, 41, 'filenya', 'file apa adanya', { tepi: 0 });
    await tutup(R); await R.diam({ k: 42, w: 0.05, label: 'Input Biaya' });
    await R.klik({ css: 'main button', t: 'Impor laporan' }, { k: 42, w: 'laporan,', nama: 'Impor laporan', muat: async () => { await R.jeda(900); } });
    await R.klik({ css: 'main button', t: 'Pilih file laporan (.xlsx)' }, { k: 42, w: 'file', nama: 'Pilih file laporan', aksi: () => lapis(R, PEMILIH) });
    await R.klik({ css: '#lapis [data-berkas]' }, { k: 43, w: 'Cek', nama: 'file laporan', aksi: async () => { await tutup(R); await kirimFile(R); await R.el('Simpan impor'); } });
    await S(R, P(/^1 pesanan jadi Biaya Final/), 43, 'satu', '1 pesanan jadi Biaya Final', { tepi: 4 });
    await R.klik({ css: 'main button', t: 'Simpan impor' }, { k: 44, w: 'Simpan', nama: 'Simpan impor', muat: { t: /^Impor tersimpan/ } });
    R.D.ulangImpor = true; await kirimFile(R); await R.el({ t: /^Tidak ada pesanan yang angkanya berubah/ }); await R.diam({ k: 45, w: 'mengimpor', label: 'file yang sama', tempat: true });
    await S(R, P(/^Tidak ada pesanan yang angkanya berubah/), 45, 'Aman,', 'aman, tidak dobel', { tepi: 5 });
  },
  s08: async (R) => {
    await siap(R, { kejadian: 1 }, `${MP}/dana`); const det = { css: 'summary', t: /^Impor laporan atau tempel/ };
    if (!(await R.page.evaluate(() => document.querySelector('details')?.open))) await R.ketuk(det);
    await taruh(R, det, 250); await R.segmen('08'); const ta = { css: 'main textarea' };
    await S(R, det, 46, 'filenya?', 'Impor laporan atau tempel dana', { w: 'laporannya?', tepi: 0 });
    await G(R, ta, 47, 0, 400, 600); await S(R, P('Tempel Dana Diterima'), 47, 'Tempel', 'Tempel Dana Diterima', { tepi: 5 });
    await R.page.locator('main textarea').fill('261216P8WD3C\t170.000\n261217M2VX6J\t170.000'); await R.page.evaluate(() => document.activeElement?.blur()); await R.diam({ k: 47, w: 'Salin', label: 'nomor dan dana ditempel', tempat: true });
    await S(R, ta, 47, 'nomor', 'nomor pesanan dan dana', { tepi: 0 });
    await R.klik({ css: 'main button', t: 'Cocokkan' }, { k: 48, w: 'Cocokkan,', nama: 'Cocokkan', muat: { t: /^Hasil cocok/ } });
    await G(R, P(/^Hasil cocok/), 48, 'cek', 280, 450); await S(R, { css: 'main button', t: /^Simpan 2 pesanan/ }, 48, 'simpan.', 'Simpan', { tepi: 0, w: 'baru', w2: 0 });
    const c = { css: 'main input[placeholder^="Scan / ketik"]' };
    await R.buka(`${MP}/dana`); await taruh(R, c, 330); await R.diam({ k: 49, w: 0.05, label: 'Ketik cepat' });
    await S(R, P('Ketik cepat'), 49, 'Ketik', 'Ketik cepat', { tepi: 5, w2: 'cepat.' });
    await R.klik(c, { k: 49, w: 'Tulis', nama: 'nomor pesanan' }); await R.ketik('261216P8WD3C', { k: 49, w: 'nomor', per: 0.05 });
    await R.page.keyboard.press('Enter'); await R.jeda(900); await R.diam({ k: 49, w: 'lalu', label: 'kolom dana', tempat: true });
    await R.ketik('170000', { k: 49, w: 'dananya', per: 0.07 });
    await R.buka(`${MP}/dana`); if (!(await R.page.evaluate(() => document.querySelector('details')?.open))) await R.ketuk(det); const r = P(/^Angka yang ditempel di sini/);
    await taruh(R, r, 440); await R.diam({ k: 50, w: 0.05, label: 'aturan angka laporan resmi' }); await S(R, r, 50, 'laporan', 'laporan resmi menang', { tepi: 5 });
    await R.gulir(0, 0, { k: 51, w: 0, ms: 700 }); await S(R, bidang('Biaya otomatis'), 51, 'terhubung,', 'Biaya otomatis', { tepi: 0 });
  },
  s09: async (R) => {
    await siap(R, { kejadian: 1 }, `${MP}/dana`); await R.segmen('09');
    await R.klik(tab('Retur'), { k: 52, w: 'Retur.', nama: 'Retur', muat: { t: /^Menunggu barang \(/ } });
    await S(R, chip('Terima Barang'), 52, 'diterima', 'barang diterima admin', { w2: 'admin,' }).catch(async () => {});
    await S(R, [chip('Menunggu barang'), chip('Sudah diterima')], 53, 'tiga', 'tab retur');
    const g = P('261214G3HK7R'); await R.gulir({ ...g, naik: 'kartu' }, 400, { k: 54, w: 0, ms: 600 });
    await S(R, P('Paket kembali (gagal kirim)'), 54, 'balik', 'Gagal Kirim', { tepi: 5 });
    await tulis(R, GAGAL, [[1, 55, 'jadi'], [2, 55, 'gamisnya'], [3, 56, 'rusak,'], [4, 57, 'tetap']]); await S(R, B(3), 57, 'angka', 'biaya ikut angka Shopee');
    await tulis(R, RETUR, [[0, 58, 'Retur'], [1, 58, 'beli'], [2, 58, 'dikembalikan']]); await S(R, B(1), 59, 'Uang', 'uang dikembalikan', { w2: 'pembeli,' }); await tulis(R, RETUR, [[3, 59, 'terjual']]);
    await tulis(R, REFUND, [[0, 60, 'Refund'], [1, 60, 'Uangnya'], [2, 60, 'barangnya'], [3, 61, 'penuh,']]); await S(R, B(2), 61, 'uang', 'hilang dua-duanya');
  },
  s10: async (R) => {
    await siap(R, { kejadian: 1 }, `${MP}/retur`); await R.segmen('10');
    const satu = { t: '261212N5QT8X', naik: 'kartu' }, d = (t, naik) => ({ t, naik, dalam: satu });
    await S(R, chip('Menunggu barang'), 62, 'Menunggu', 'Menunggu barang', { tepi: 0 });
    await S(R, P(/^Retur dan paket gagal kirim dari Shopee/), 63, 'retur', 'retur dan gagal kirim', { tepi: 5 });
    await S(R, P(/^Retur dan paket gagal kirim dari Shopee/), 64, 'stoknya', 'stok belum bertambah', { tepi: 5 });
    await G(R, P(/^Tanggapi sebelum/), 65, 0, 380, 650); await S(R, P(/^Tanggapi sebelum/), 65, 'batas', 'batas waktu', { tepi: 5 });
    await S(R, P('Resi retur belum ada'), 66, 'barangnya', 'paket retur', { tepi: 5 });
    await S(R, { css: 'main button', t: 'Terima Barang' }, 67, 'Terima', 'Terima Barang', { tepi: 0 });
    await S(R, [P('Ukuran tidak pas'), P(/Kekecilan, mau tukar/)], 68, 'alasan', 'alasan retur', { tepi: 5 });
  },
  s11: async (R) => {
    await siap(R, { kejadian: 1 }, `${MP}/retur`); await R.segmen('11');
    await R.klik(tab('Saldo'), { k: 69, w: 'Saldo.', nama: 'Saldo', muat: 'Saldo di website' });
    const web = { t: 'Saldo di website', n: 0, naik: 1 }, cair = { t: 'Perkiraan dana belum cair', naik: 1 };
    await S(R, web, 69, 'uang', 'uang di Shopee', { tepi: 5 }); await S(R, web, 70, 'Saldo', 'Saldo di website', { tepi: 5, w2: 'Kelolify,' }); await S(R, P(/^Masuk Neraca sebagai/), 70, 'Neraca.', 'masuk Neraca', { w: 'ikut', w2: 0, tepi: 5 });
    await S(R, cair, 71, 'Perkiraan', 'Perkiraan dana belum cair', { tepi: 5 });
    await S(R, P(/^12 pesanan Menunggu Biaya$/), 72, '12', '12 pesanan', { tepi: 5, w2: 'pesanan,' }); await S(R, P(/^Rp.2\.040\.000$/), 72, 'Rp2.040.000.', 'Rp2.040.000', { tepi: 5, w2: 0 });
    await R.gulir(P(/^Toko Contoh Utama$/), 215, { k: 73, w: 0, ms: 650 }); await S(R, P(/^Toko Contoh Utama$/), 73, 'Toko', 'Toko Contoh Utama', { tepi: 5 });
    await S(R, dU('Saldo di website'), 74, 'Rp4.840.000,', 'Saldo di website', { tepi: 3, w2: 'Rp4.840.000,', w: 'website' }); await S(R, dU(/^Saldo asli di Shopee/), 74, 'asli', 'Saldo asli di Shopee');
    await S(R, dU('Selisih'), 75, 'Selisihnya', 'Selisih');
  },
  s12: async (R) => {
    await siap(R, { kejadian: 1 }, SALDO); await taruh(R, P(/^Toko Contoh Utama$/), 205); await R.segmen('12');
    const pr = { css: 'main a', t: 'Pilih Rekening Tarik Dana' }, wadah = { css: '[data-testid="penarikan-belum-dicatat"]' };
    await S(R, dU('Selisih'), 76, 'tarik', 'selisih karena tarik dana');
    await G(R, pr, 77, 0, 430, 500); await S(R, P(/^Tarik Dana belum tercatat sendiri/), 77, 'rekening', 'rekening belum dipilih', { tepi: 5 });
    await R.klik(pr, { k: 78, w: 'Rekening', nama: 'Pilih Rekening Tarik Dana', muat: { css: 'main button', t: /^BCA/ } });
    await R.klik({ css: 'main button', t: /^BCA/ }, { k: 78, w: 'dipakai.', nama: 'rekening BCA', muat: wadah });
    await G(R, wadah, 79, 0, 380, 450);
    await S(R, P(/^1 penarikan belum dicatat/), 79, 'satu', '1 penarikan belum dicatat', { tepi: 5, w2: 'dicatat,' }); await S(R, li(/^22 Des/), 79, 'Rp3.000.000.', 'Rp3.000.000', { w: 'jumlahnya', w2: 0 });
    const cs = { css: 'main button', t: 'Catat Semua' };
    await S(R, cs, 80, 'Catat', 'Catat Semua', { tepi: 2 }); await S(R, { css: 'main button', t: 'Lewati' }, 81, 'Lewati.', 'Lewati', { tepi: 2, w: 'pilih', w2: 0 });
    await R.klik(cs, { k: 82, w: 'Semua,', nama: 'Catat Semua' });
    await R.klik({ css: 'main button', t: 'Pakai Rekening Ini' }, { k: 82, w: 'Pakai', nama: 'Pakai Rekening Ini', muat: { css: 'main button', t: 'Berhenti Catat Otomatis' } });
    await S(R, P(/^Penarikan dana dari Shopee tercatat sendiri/), 83, 'tercatat', 'tercatat sendiri', { tepi: 5 });
    await S(R, P(/^Penarikan dana dari Shopee tercatat sendiri/), 84, 'jangan', 'jangan lewat Kas Masuk', { tepi: 5 });
    await R.buka(SALDO); await R.diam({ k: 85, w: 0.05, label: 'Saldo marketplace' }); await S(R, P(/^Tarik Dana di halaman ini hanya catatan/), 85, 'tetap', 'hanya mencatat', { tepi: 5 });
  },
  s13: async (R) => {
    await siap(R, { kejadian: 2 }, SALDO); await R.segmen('13');
    await R.gulir(P(/^Toko Contoh Utama$/), 215, { k: 86, w: 0, ms: 600 }); await S(R, dU('Selisih'), 86, 'Selisihnya', 'Selisih Rp40.000');
    const rw = P('Riwayat saldo marketplace'), pc = { css: '[data-testid="wallet-review"]' };
    await R.gulir({ t: /^−Rp.555\.000$/, n: 0 }, 400, { k: 87, w: 0, ms: 800 }); await S(R, li(/^Iklan/), 87, 'tercatat', 'iklan tercatat otomatis');
    await R.gulir(pc, 380, { k: 88, w: 0, ms: 800 }); await S(R, pc, 88, 'belum', 'Perlu dicek', { tepi: 0 });
    await S(R, li(/^Penyesuaian saldo/), 89, 'potongan', 'potongan Rp25.000');
    await R.klik({ css: '[data-testid="wallet-review"] button', t: 'Catat' }, { k: 90, w: 'Catat.', nama: 'Catat', muat: 'Simpan potongan' });
    const f = { css: '.fixed input' }; await S(R, [{ css: '.fixed label', t: /^Jumlah/ }, { css: '.fixed label', t: /^Tanggal/ }], 90, 'Jumlah', 'jumlah dan tanggal');
    const pil = (t) => ({ css: '.fixed [aria-label="Jenis potongan"] button', t });
    await R.klik(pil('Iklan'), { k: 91, w: 'Iklan', nama: 'Iklan' }); await S(R, { css: '.fixed p', t: /saldo iklan/i }, 91, 'isi', 'isi saldo iklan', { w: 'untuk', tepi: 5 }).catch(() => {});
    await R.klik(pil('Biaya tarik dana'), { k: 92, w: 'tarik', nama: 'Biaya tarik dana' }); await R.klik(pil('Kompensasi'), { k: 93, w: 'Kompensasi', nama: 'Kompensasi' });
    await R.klik(pil('Penyesuaian lain'), { k: 94, w: 'Penyesuaian', nama: 'Penyesuaian lain' });
    const ket = { css: '.fixed label input', n: -1 }; await R.klik(ket, { k: 94, w: 'tulis', nama: 'Keterangan', aksi: async (h) => { await h.click({ clickCount: 3 }); await R.page.keyboard.press('Delete'); } }); await R.ketik('potongan program', { k: 94, w: 'keterangannya.', per: 0.04 });
    await R.klik({ css: '.fixed button', t: 'Simpan potongan' }, { k: 95, w: 'Simpan', nama: 'Simpan potongan', muat: { t: /tersimpan dan masuk Laba Rugi/ } });
    await S(R, P(/tersimpan dan masuk Laba Rugi/), 95, 'masuk', 'masuk Laba Rugi', { tepi: 5 }).catch(() => {});
  },
  s14: async (R) => {
    await siap(R, { kejadian: 3 }, SALDO); await taruh(R, { css: 'main button', t: 'Catat Potongan' }, 430); await R.segmen('14');
    await R.klik({ css: 'main button', t: 'Catat Potongan' }, { k: 96, w: 'Potongan,', nama: 'Catat Potongan', muat: 'Simpan potongan' });
    await S(R, { css: '.fixed p', t: /^Potongan toko ini sejak/ }, 96, 'potongan', 'potongan lama', { w: 'lama', tepi: 0 });
    const h = { css: '.fixed p', t: /^Hanya potongan yang diambil/ }; await S(R, h, 97, 'uangnya', 'dari saldo penjual', { tepi: 5 }); await S(R, h, 98, 'transfer', 'Biaya Operasional', { tepi: 5, w: 'lewat' });
    const j = R.page.locator('.fixed input[inputmode=numeric]'), t = R.page.locator('.fixed input[type=date]'); await j.fill('555000'); await t.fill('2026-12-16'); await t.blur();
    const w = { css: '.fixed *', t: /sudah tercatat\. Simpan hanya/, n: -1 }; await R.el(w); await (await R.el(w)).evaluate((e) => e.scrollIntoView({ block: 'end' })); await R.diam({ k: 99, w: 0.1, label: 'peringatan sudah tercatat', tempat: true }); await S(R, w, 99, 'peringatan', 'sudah tercatat', { tepi: 5 });
  },
  s15: async (R) => {
    await siap(R, { kejadian: 3 }, SALDO); await taruh(R, P(/^Toko Contoh Utama$/), 205); await R.segmen('15');
    const sm = { css: 'main button', t: 'Samakan Saldo' }, kaki = { css: '.fixed button', t: 'Samakan Saldo' }, br = (t) => ({ css: '.fixed dl > div', t: new RegExp(`^${t}`) });
    await S(R, dU('Selisih'), 100, 'selisihnya', 'Selisih Rp15.000'); await S(R, dU('Selisih'), 101, 'Sisa', 'sisa kecil');
    await R.klik(sm, { k: 102, w: 'Samakan', nama: 'Samakan Saldo', muat: kaki }); await S(R, [br('Saldo asli'), br('Selisih')], 102, 'saldo', 'saldo asli dan selisih', { w: 'asli' });
    R.D.kejadian = 1; await R.buka(SALDO); await R.ketuk(sm); await R.diam({ k: 103, w: 0.05, label: 'masih ada penarikan', tempat: true });
    await S(R, { css: '.fixed [data-testid="wallet-penarikan"] button', t: 'Catat' }, 103, 'Catat.', 'Catat', { w: 'catat', tepi: 4 });
    await S(R, { css: '.fixed *', t: /^Selesaikan dulu daftar Perlu dicek/, n: -1 }, 104, 'Perlu', 'masih ada Perlu dicek', { tepi: 5, w2: 'dicek,' }); await S(R, kaki, 104, 'tombolnya', 'belum bisa diklik', { tepi: 0 });
    R.D.kejadian = 3; await R.buka(SALDO); await taruh(R, P(/^Toko Contoh Utama$/), 205); await R.ketuk(sm); await R.diam({ k: 105, w: 0.05, label: 'Samakan Saldo', tempat: true });
    await R.klik(kaki, { k: 105, w: 'Samakan', nama: 'Samakan Saldo', muat: { t: /disamakan\. Selisih/ } });
    await S(R, P(/disamakan\. Selisih/), 106, 'Neraca.', 'hanya Neraca', { w: 'hanya', tepi: 5 }).catch(() => {});
    await R.gulir(P(/^Toko Contoh Utama$/), 215, { k: 107, w: 0, ms: 450 }); await S(R, dU('Selisih'), 107, 'sebabnya.', 'Sudah sama', { w: 'cari' });
    const s = li(/^Samakan saldo/); await R.gulir(s, 380, { k: 108, w: 'Geser', ms: 700 });
    await R.page.evaluate(() => { const a = window.setTimeout; window.setTimeout = (f, ms, ...x) => a(f, ms === 3000 ? 60000 : ms, ...x); });
    await R.klik({ css: 'li button', t: 'Batalkan' }, { k: 108, w: 'Batalkan', nama: 'Batalkan', muat: 'Ketuk lagi' }); await S(R, P('Ketuk lagi'), 108, 'dua', 'Ketuk lagi', { tepi: 6, w2: 0 });
  },
  s16: async (R) => {
    await siap(R, { kejadian: 4 }, SALDO); await R.segmen('16');
    await S(R, tab('Iklan'), 109, 'iklan.', 'Iklan', { w: 'uang,', w2: 0 });
    await R.klik(tab('Iklan'), { k: 110, w: 'Iklan.', nama: 'Iklan', muat: 'Daftar Iklan' });
    const s = P(/^Saldo iklan Rp/); await S(R, s, 110, 'saldo', 'saldo iklan', { tepi: 5 }); await S(R, s, 111, '6', 'diperbarui tiap 6 jam', { tepi: 5, w: 'tiap' });
    await bukaPilihan(R, { css: 'main select' }, { k: 112, w: 'periodenya.', nama: 'Periode' });
    await S(R, [{ css: '#pilihan li', t: '7 hari terakhir' }, { css: '#pilihan li', t: '30 hari terakhir' }], 112, '7', '7 atau 30 hari', { tepi: 0 });
    await pilih(R, '7 hari terakhir', { k: 113, w: '7', nama: '7 hari terakhir' });
    await S(R, [chip('Toko Contoh Utama'), chip('Semua toko')], 114, 'Pilih', 'pilih toko');
  },
  s17: async (R) => {
    await siap(R, { kejadian: 4 }, `${MP}/iklan`); await R.segmen('17'); const g = { css: '[aria-label="Pilih angka untuk grafik"]' }, t = tile;
    await R.gulir(g, 385, { k: 115, w: 0, ms: 450 }); await S(R, g, 115, 'delapan', 'delapan angka', { tepi: 4 });
    await S(R, t('Iklan Dilihat'), 116, 'Dilihat,', 'Iklan Dilihat', { w2: 'tampil.', w: 'Iklan', tepi: 0 }); await S(R, t('Jumlah Klik'), 116, 'Jumlah', 'Jumlah Klik', { tepi: 0 });
    await S(R, t('Persentase Klik'), 117, 'Persentase', 'Persentase Klik', { tepi: 0 }); await S(R, t('Persentase Klik'), 118, 'kecil,', 'Persentase Klik', { tepi: 0 });
    await S(R, t('Pesanan'), 119, 'Pesanan', 'Pesanan', { tepi: 0, w2: 'Pesanan' }); await S(R, t('Produk Terjual'), 119, 'Terjual,', 'Produk Terjual', { tepi: 0 });
    await S(R, t('Penjualan dari Iklan'), 120, 'Penjualan', 'Penjualan dari Iklan', { tepi: 0, w2: 'Rp2.000.000,' }); await S(R, t('Biaya Iklan'), 120, 'Biaya', 'Biaya Iklan', { tepi: 0 });
    await S(R, t('ROAS'), 121, 'ROAS', 'ROAS', { tepi: 0 }); await S(R, [t('Biaya Iklan'), t('ROAS')], 122, 'tiap', 'Rp1.000 jadi Rp4.000', { tepi: 0 });
    await R.klik(t('Penjualan dari Iklan'), { k: 123, w: 'salah', nama: 'Penjualan dari Iklan', muat: 'Penjualan dari Iklan per hari' });
    await R.gulir(P('Penjualan dari Iklan per hari'), 330, { k: 123, w: 'dan', ms: 500 }); await S(R, { css: 'main [role=img]' }, 123, 'per', 'grafik per hari', { tepi: 4 });
  },
  s18: async (R) => {
    await siap(R, { kejadian: 4 }, `${MP}/iklan`); await R.ketuk(tile('Penjualan dari Iklan')); await taruh(R, P('Penjualan dari Iklan per hari'), 320); await R.segmen('18');
    await R.klik(tile('ROAS'), { k: 124, w: 'ROAS', nama: 'ROAS', muat: 'ROAS per hari' }); await S(R, tile('ROAS'), 124, '4', 'ROAS 4', { tepi: 0 });
    await tulis(R, ONGKOS, [[4, 125, 'penjualan']]); await S(R, [B(1), B(3)], 125, 'modal', 'modal dan biaya Shopee');
    await tulis(R, ONGKOS, [[6, 126, 'contoh']]); await S(R, B(5), 126, '30', '30 persen', { w: 'cuma' });
    await tulis(R, PPN, [[1, 127, 0.1], [2, 127, 'PPN'], [3, 128, 'memotong']]); await S(R, B(2), 128, 'Rp111.000.', 'Rp111.000', { w2: 0.0, w: 'memotong' });
    const ket = P(/^Garis putus-putus menandai/); await tutup(R); await taruh(R, ket, 560); await R.diam({ k: 129, w: 0.05, label: 'ROAS impas' });
    await S(R, ket, 129, 'namanya', 'ROAS impas 3,7', { tepi: 5 }); await S(R, { css: 'main [role=img]' }, 130, 'garis', 'garis putus-putus', { tepi: 4 }); await S(R, { css: 'main [role=img]' }, 131, 'atas', 'di atas garis untung', { tepi: 4 });
  },
  s19: async (R) => {
    await siap(R, { kejadian: 4 }, `${MP}/iklan`); await taruh(R, P(/^Garis putus-putus menandai/), 560); await R.segmen('19'); const a = iklan('Gamis Aruna'), d = (t) => ({ t, naik: 1, dalam: a });
    await S(R, tile('ROAS'), 132, 'Rata-rata', 'ROAS toko 4', { tepi: 0, w2: 'aman?' }); await R.gulir(P('Daftar Iklan'), 230, { k: 132, w: 'Belum', ms: 700 }); await S(R, P('Daftar Iklan'), 132, 'Daftar', 'Daftar Iklan', { tepi: 5 });
    await S(R, d('Biaya Iklan'), 133, 'Biayanya', 'Biaya Iklan', { w2: 'Rp200.000,' }); await S(R, d('Penjualan'), 133, 'penjualannya', 'Penjualan');
    await S(R, [d('ROAS'), d('ROAS impas')], 134, 'ROAS-nya', 'ROAS 5, batas 3,7', { w2: '3,7,' }); await S(R, { t: 'Untung', dalam: a }, 134, 'labelnya', 'Untung', { tepi: 4 });
    await tulis(R, UNTUNG, [[0, 135, 'begini.'], [1, 135, '30'], [2, 136, 'Dikurangi'], [3, 136, 'masih']]); await S(R, B(2), 136, 'untung', 'untung Rp78.000');
  },
  s20: async (R) => {
    await siap(R, { kejadian: 4 }, `${MP}/iklan`); await taruh(R, P('Daftar Iklan'), 220); await R.segmen('20'); const a = iklan('Khimar Naura'), d = (t) => ({ t, naik: 1, dalam: a });
    await R.klik({ css: 'main button', t: /^Rugi \(1\)$/ }, { k: 137, w: 'Rugi,', nama: 'Rugi', muat: async () => { await R.jeda(500); } }); await S(R, a, 137, 'tampil', 'iklan yang rugi', { tepi: 0 });
    await S(R, d('Biaya Iklan'), 138, 'biaya', 'Biaya Iklan', { w2: 'sama,' }); await S(R, d('Penjualan'), 138, 'penjualannya', 'Penjualan');
    await S(R, [d('ROAS'), d('ROAS impas')], 139, 'ROAS-nya', 'ROAS 3', { w2: '3.' }); await tulis(R, RUGI, [[1, 139, 'Sisanya'], [2, 139, 'iklannya'], [3, 140, 'rugi']]); await S(R, B(2), 140, 'walaupun', 'rugi Rp42.000');
    await tulis(R, RUGI, [[4, 141, 'paling']]); await S(R, B(3), 141, 'sekitar', 'batas Rp162.000');
    await tulis(R, JALAN, [[0, 142, 'Pilihannya'], [1, 142, 'naikkan'], [2, 142, 'cek'], [3, 142, 'hentikan']]); await S(R, { css: '#kertas header' }, 143, 'aplikasi', 'di aplikasi Shopee', { tepi: 5 });
  },
  s21: async (R) => {
    await siap(R, { kejadian: 4 }, `${MP}/iklan`); const a = iklan('Tunik Kirana'); await taruh(R, a, 330); await R.segmen('21');
    await S(R, { t: 'Modal kosong', dalam: a }, 144, 'Modal', 'Modal kosong', { tepi: 5, w2: 'kosong.' }); await S(R, { t: 'ROAS impas', naik: 1, dalam: a }, 144, 'belum', 'belum bisa dihitung');
    await S(R, { css: 'main a', t: 'Isi modal' }, 145, 'Isi', 'Isi modal', { tepi: 4 }); await S(R, a, 146, 'pesanan', 'belum ada pesanan cair', { tepi: 0 });
    const s = P(/^Penjualan dari iklan masih bisa bertambah/); await G(R, s, 147, 0, 430, 600); await S(R, s, 147, 'menghentikan', 'jangan buru-buru', { tepi: 5 }); await S(R, s, 148, 'bertambah', 'sampai 7 hari', { tepi: 5 });
    const x = { css: 'main button', t: 'Unduh Excel' }; await G(R, x, 149, 0, 300, 600); await S(R, x, 149, 'Unduh', 'Unduh Excel', { tepi: 2 });
    const h = P(/^Halaman ini tidak menambah biaya/); await G(R, h, 150, 0, 430, 600); await S(R, h, 150, 'isi', 'isi saldo iklan', { tepi: 5 });
  },
  s22: async (R) => {
    await siap(R, { kejadian: 4 }, `${MP}/iklan`); await R.segmen('22'); await S(R, tab('Laporan'), 151, 'untung', 'Laporan', { tepi: 2 });
    await R.klik(tab('Laporan'), { k: 152, w: 'Laporan,', nama: 'Laporan', muat: 'Ringkasan' }); await R.klik(chip('Bulan Ini'), { k: 152, w: 'Ini.', nama: 'Bulan Ini' });
    const d = chip('Tanggal Dana Diterima'), k = chip('Tanggal kemas'); await S(R, [d, k], 153, 'dua', 'dua dasar tanggal', { tepi: 2 }); await S(R, d, 154, 'Tanggal', 'Tanggal Dana Diterima', { tepi: 2 });
    await S(R, P(/^1 Desember 2026/), 155, 'laba,', 'sama dengan Laba Rugi', { tepi: 5 }); await S(R, k, 156, 'Tanggal', 'Tanggal kemas', { tepi: 2 });
  },
  s23: async (R) => {
    await siap(R, { kejadian: 4 }, L); await R.segmen('23'); const m = (t) => ({ css: 'main dt, main p, main span, main div', t }), N = (t) => angka(t);
    await R.gulir(bidang('Ringkasan'), 420, { k: 157, w: 0, ms: 700 }); await S(R, N('Penjualan bersih'), 157, 'Penjualan', 'Penjualan bersih'); await S(R, N('Biaya marketplace'), 158, 'Biaya', 'Biaya marketplace'); await S(R, N('HPP (modal barang)'), 159, 'HPP,', 'HPP');
    await S(R, N('Iklan & potongan saldo'), 160, 'Iklan', 'Iklan & potongan saldo');
    const mu = bidang('Mutasi saldo marketplace'); await taruh(R, mu, 300); await R.diam({ k: 161, w: 0.05, label: 'Mutasi saldo marketplace' }); await S(R, baris('Iklan', mu), 161, 'iklan', 'isi saldo iklan', { w2: 'Rp1.110.000' }); await S(R, baris('Penyesuaian lain', mu), 161, 'potongan', 'potongan Rp25.000');
    await (await R.el(bidang('Ringkasan'))).evaluate((e) => scrollTo(0, scrollY + e.getBoundingClientRect().top + e.getBoundingClientRect().height / 2 - 420)); await R.diam({ k: 162, w: 0.05, label: 'Ringkasan' });
    await S(R, { t: /PPh 22 Rp.0/, dalam: bidang('Ringkasan') }, 162, 'PPh', 'PPh 22', { tepi: 5 }); await S(R, N('Laba marketplace'), 163, 'Laba', 'Laba marketplace'); await S(R, N('Penjualan bersih'), 164, 'penjualan', 'penjualan sepuluh juta', { w2: 'juta,' }); await S(R, N('Laba marketplace'), 164, 'benar-benar', 'yang benar-benar untung');
    await S(R, N('Laba marketplace'), 165, 'belum', 'belum dikurangi gaji'); const lr = P(/^Lihat di Laba Rugi/); await G(R, lr, 166, 0, 400, 500); await S(R, lr, 166, 'Lihat', 'Lihat di Laba Rugi', { tepi: 5 });
  },
  s24: async (R) => {
    await siap(R, { kejadian: 4 }, L); await taruh(R, P(/^Lihat di Laba Rugi/), 385); await R.segmen('24'); const p = bidang('Per toko'), u = { t: 'Toko Contoh Utama', dalam: p }, c = { t: 'Toko Contoh Cabang', dalam: p }, r = (t, n) => ({ t, n, naik: 1, dalam: p });
    await R.gulir(u, 280, { k: 167, w: 0, ms: 900 }); await S(R, P('Per toko'), 167, 'Per', 'Per toko', { tepi: 5 });
    await S(R, r('Penjualan bersih', 0), 168, 'penjualannya', 'Utama Rp7.000.000', { w2: 'Rp7.000.000,' }); await S(R, r('Laba', 0), 168, 'labanya', 'laba Rp965.000');
    await R.gulir(c, 280, { k: 169, w: 0, ms: 500 }); await S(R, r('Penjualan bersih', 1), 169, 'cuma', 'Cabang Rp3.000.000', { w2: 'Rp3.000.000,' }); await S(R, r('Laba', 1), 169, 'labanya', 'laba Rp900.000');
    await R.gulir(r('Potongan saldo', 0), 380, { k: 170, w: 0, ms: 450 }); await S(R, r('Potongan saldo', 0), 170, 'semua', 'iklan di Toko Utama'); await R.gulir(c, 420, { k: 171, w: 0, ms: 350 }); await S(R, r('Laba', 0), 171, 'Lihat', 'lihat labanya');
  },
  s25: async (R) => {
    await siap(R, { kejadian: 4 }, L); await (await R.el({ t: 'Toko Contoh Cabang', dalam: bidang('Per toko') })).evaluate((e) => scrollTo(0, scrollY + e.getBoundingClientRect().top - 420)); await R.segmen('25');
    const w = P(/^12 pesanan belum punya biaya/), pt = bidang('Perlu ditindak'), x = (t) => ({ t, naik: 1, dalam: pt });
    await R.gulir(w, 360, { k: 172, w: 0, ms: 900 }); await S(R, w, 172, 'peringatan', 'belum ada biayanya', { tepi: 5 }); await S(R, w, 173, 'labanya', 'laba belum lengkap', { tepi: 5 });
    await R.gulir(pt, 400, { k: 174, w: 0, ms: 700 }); await S(R, P(/^1 pesanan di-refund penuh/), 174, 'di-refund', 'di-refund penuh', { w: 'pesanan', tepi: 4 }); await S(R, x(/^Pastikan barang yang kembali/), 175, 'barangnya', 'barangnya sudah kembali', { tepi: 4 }); await S(R, x(/^Biasanya refund penuh/), 176, 'minus,', 'dananya minus', { w: 'dananya', tepi: 4 });
  },
  s26: async (R) => {
    await siap(R, { kejadian: 4 }, L); await (await R.el(bidang('Perlu ditindak'))).evaluate((e) => { const b = e.getBoundingClientRect(); scrollTo(0, scrollY + b.top + b.height / 2 - 400); }); await R.segmen('26'); const j = async (n, k, y, w = 0.05) => { await taruh(R, bidang(n), y); await R.diam({ k, w, label: n }); };
    await j('Per hari', 177, 200); await S(R, li(/^12 Des/), 177, 'ramai', 'tanggal ramai', { w: 'tanggal', w2: 'ramai' }).catch(() => {}); 
    await j('Per produk', 178, 260); await S(R, { t: 'Gamis Aruna', naik: 1, dalam: bidang('Per produk') }, 178, 'paling', 'Per produk');
    await R.gulir(bidang('Per admin'), 400, { k: 179, w: 0, ms: 500 }); await S(R, bidang('Per admin'), 179, 'pesanan', 'Per admin', { tepi: 0 });
    await R.gulir(P('Rincian biaya'), 220, { k: 180, w: 0, ms: 500 }); await S(R, { t: 'Biaya Administrasi', n: 0, naik: 1 }, 180, 'admin', 'Biaya Administrasi', { w: 'potongan', w2: 'admin' }); await S(R, { t: 'Biaya Layanan', n: 0, naik: 1 }, 180, 'layanan.', 'Biaya Layanan', { w: 'sampai', w2: 0 });
    await S(R, [{ t: 'Biaya Administrasi', n: 0, naik: 1 }, { t: 'Biaya Proses Pesanan', n: 0, naik: 1 }], 181, 'biaya', 'cek biaya yang naik');
    await R.gulir(bidang('Retur & pembatalan'), 400, { k: 182, w: 0, ms: 600 }); await S(R, P(/1 rusak \(modal/), 182, 'modal', 'modal barang rusak', { tepi: 5 });
    await R.page.evaluate(() => scrollTo(0, 0)); await R.diam({ k: 183, w: 0.05, label: 'Laporan' }); await S(R, { css: 'main button', t: 'Unduh Excel' }, 183, 'Unduh', 'Unduh Excel', { tepi: 2 });
  },
  s27: async (R) => {
    await siap(R, { kejadian: 4 }, L); await R.segmen('27'); await R.gulir(chip('Bulan Lalu'), -1, { k: 184, w: 0, ms: 400 }); await R.klik(chip('Bulan Lalu'), { k: 184, w: 'lalu.', nama: 'Bulan Lalu', muat: { t: /sudah ditutup buku$/ } });
    const b = bidang('November 2026 sudah'), q = P(/sudah ditutup buku$/); await R.gulir(b, 400, { k: 185, w: 0, ms: 600 }); await S(R, q, 185, 'tutup', 'sudah ditutup buku', { w: 'sudah', tepi: 5 }); await S(R, P(/^Laba Rugi memakai angka saat tutup buku/), 186, 'masuk', 'masuk bulan berikutnya', { tepi: 5 });
    await S(R, { css: 'tr', t: /^Angka/ }, 187, 'dua', 'dua angka berdampingan', { w2: 'berdampingan,' }); await S(R, { css: 'tr', t: /^Laba marketplace/ }, 187, 'selisihnya', 'selisihnya kelihatan');
  },
  s28: async (R) => {
    await siap(R, { kejadian: 4 }, L); await R.segmen('28'); const D = async (u, k, w, l, f) => { await R.buka(u); if (f) await f(); await R.diam({ k, w, label: l }); };
    await S(R, [tab('Saldo'), tab('Laporan')], 188, 'jadwal', 'jadwal cek');
    await D(`${MP}/iklan`, 189, 0.05, 'Iklan', () => taruh(R, P('Daftar Iklan'), 220)); await S(R, { css: 'main button', t: /^Rugi \(1\)$/ }, 189, 'Rugi.', 'Rugi', { w: 'labelnya', w2: 0 });
    await D(`${MP}/retur`, 190, 0.05, 'Retur'); await S(R, chip('Menunggu barang'), 190, 'Menunggu', 'Menunggu barang', { w2: 'barang,', tepi: 0 }); R.D.kejadian = 2; await D(SALDO, 190, 'dan', 'Saldo', () => taruh(R, P(/^Toko Contoh Utama$/), 205)); await S(R, P(/^Perlu dicek \(1/), 190, 'dicek', 'Perlu dicek', { tepi: 5 });
    R.D.kejadian = 4; await D(SALDO, 191, 0.05, 'Riwayat saldo', () => taruh(R, P('Riwayat saldo marketplace'), 230)); await S(R, li(/^Tarik Dana/), 191, 'tercatat', 'Tarik Dana tercatat');
    await D(`${MP}/dana`, 192, 0.05, 'Input Biaya', () => taruh(R, P(/^Lebih dari 14 hari/), 330)); await S(R, P(/^Lebih dari 14 hari/), 192, 'Lebih', 'Lebih dari 14 hari', { tepi: 5 });
    R.D.kejadian = 3; await D(SALDO, 193, 0.05, 'Saldo', () => taruh(R, P(/^Toko Contoh Utama$/), 205)); await S(R, { css: 'main button', t: 'Samakan Saldo' }, 193, 'Saldo', 'Samakan Saldo', { w: 'kalau', w2: 'selisih,', tepi: 2 }); R.D.kejadian = 4;
    await D(L, 194, 0.05, 'Laporan'); await R.gulir(tab('Toko'), -1, { k: 194, w: 0.1, ms: 400 }); await S(R, tab('Toko'), 194, 'toko', 'setelan toko', { tepi: 2 }).catch(() => {});
    await R.gulir(tab('Laporan'), -1, { k: 195, w: 0, ms: 350 }); await S(R, tab('Laporan'), 195, 'Laporan', 'Laporan', { tepi: 2 }); await R.gulir(bidang('Ringkasan'), 420, { k: 195, w: 'lihat', ms: 600 }); await S(R, angka('Laba marketplace'), 195, 'untungnya', 'Laba marketplace', { w2: 'berapa.' });
  },
};
