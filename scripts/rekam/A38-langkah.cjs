/**
 * Langkah rekam A38 (Program Poin), dijalankan reel.cjs dari salinan aplikasi. Semua isi poin = tiruan (A38-tiruan.cjs) dan tidak ada tulisan yang sampai ke server,
 * jadi tiap langkah berdiri sendiri dan boleh direkam ulang. k = nomor kalimat, w = kata (atau detik). Hitungan (Salma, Wulan, biaya, tagihan batal) digambar sebagai
 * kertas di atas halaman (`kertas`), angkanya sama dengan naskah/A38-program-poin.md.
 */
const fs = require('fs'), path = require('path');
const T = require('./A38-tiruan.cjs'), tiruanAdmin = require('./A15-tiruan.cjs');
const LP = '/admin/loyalty', AKUN = '/admin/account', TAGIH = `/orders/tagihan/${T.TAGIHAN}`, JAN = { hari: '2027-01-15', jam: '10:15' };
const SAMAR = fs.readFileSync(path.join(__dirname, 'A01-samarkan.js'), 'utf8').split('\n').filter((b) => !b.includes('xx-xxxx') && !b.includes('12345${')).join('\n');
const siap = async (R, awal, u) => { await R.page.context().addInitScript({ content: SAMAR }); R.D = await T(R.page, awal); if (u) await R.buka(u); };
const Y = 380, EMPAT = [T.LEBARAN, T.BELANJA, T.GAMIS, T.AGUSTUS];
const btn = (t, n = 0) => ({ css: 'button, a', t: t instanceof RegExp ? t : new RegExp(`^${t}$`), n });
const tab = (t) => ({ css: '.sticky button', t });
const kartu = (t, n = 0, lebar = 300) => ({ t, n, naik: 'kartu', lebar });
const art = (t, n = 0) => ({ css: 'article', t: new RegExp(`^(\\d+ )?${t}`), n });
const di = (d, t, n = 0, naik) => ({ t, n, naik, dalam: d });
/** Kolom formulir: `ruas` = label + isinya, `kol` = kotak isiannya. */
const ruas = (t, n = 0) => ({ css: 'label', t, n, naik: 1 });
const kol = (t, n = 0) => ({ css: 'input, textarea', dalam: ruas(t, n) });
const saklar = (l) => ({ css: `button[aria-label="${l}"]` });
const S = (R, d, k, w, nama, o = {}) => R.sorot(d, { k, w, nama, tepi: 3, ...o });
const K = (R, d, k, w, nama, o = {}) => R.klik(d, { k, w, nama, ...o });
const G = (R, d, k, w = 0, y = Y, ms = 550) => R.gulir(d, y, { k, w, ms });
const L = async (R, u, k, label, w = 0.05, f) => { await R.buka(u); if (f) await f(); await R.diam({ k, w, label }); };
/** Klik kotak isian (isinya terpilih), lalu ketik per huruf. */
const isi = async (R, d, teks, k, w, w2, nama, o = {}) => { await K(R, d, k, w, nama, { aksi: async (h) => { await h.tap(); await h.evaluate((e) => { e.focus(); e.select?.(); }); } }); await R.ketik(teks, { k, w: w2, ...o }); };
/** Isi kolom tanggal lewat tiruan kalender HP. */
const tanggal = async (R, d, [th, bl, t], k, w, w2, nama) => { const v = `${th}-${String(bl).padStart(2, '0')}-${String(t).padStart(2, '0')}`; await K(R, d, k, w, nama, { gerak: 'lebur', aksi: async () => {}, muat: () => kalender(R, th, bl) }); await K(R, tgl(t), k, w2, `tanggal ${t}`, { gerak: 'lebur', aksi: async () => {}, muat: pilihTgl(R, d, v) }); };
/** Tiruan `prompt()` peramban untuk tombol Tolak: teksnya sama, isiannya diketik huruf demi huruf. */
const tiruPrompt = (R, t, teks) => R.page.evaluate(([t, teks]) => {
  const b = [...document.querySelectorAll('button')].filter((e) => e.innerText.trim() === t).at(-1);
  const cegat = (ev) => {
    ev.preventDefault(); ev.stopImmediatePropagation(); const d = document.createElement('div'); d.id = 'tiruan';
    d.innerHTML = `<style>#tiruan{position:fixed;inset:0;z-index:2147483647;background:rgba(0,0,0,.52);display:flex;align-items:center;justify-content:center;font-family:Inter,Roboto,sans-serif}#tiruan>div{width:314px;background:#fff;border-radius:24px;padding:24px 22px 14px;color:#222126}
      #tiruan b{display:block;font-size:17px;font-weight:600;margin-bottom:12px}#tiruan p{font-size:15.5px;line-height:1.45;margin:0}#tiruan input{width:100%;box-sizing:border-box;margin-top:14px;border:1.5px solid #2F5BB7;border-radius:8px;padding:11px 12px;font:500 16px Inter,Roboto,sans-serif;color:#222126;outline:0}
      #tiruan footer{display:flex;justify-content:flex-end;gap:6px;margin-top:14px}#tiruan button{border:0;background:none;color:#2F5BB7;font:600 15.5px Inter,Roboto,sans-serif;padding:11px 16px;border-radius:20px}</style><div><b></b><p></p><input type="text"><footer><button type="button">Batal</button><button type="button">Oke</button></footer></div>`;
    d.querySelector('b').textContent = `${location.host} menyatakan`; d.querySelector('p').textContent = teks; document.body.appendChild(d); d.querySelector('input').focus();
    d.querySelectorAll('button')[1].addEventListener('click', () => { const v = d.querySelector('input').value; d.remove(); b.removeEventListener('click', cegat, true); window.prompt = () => v; b.click(); });
  };
  b.addEventListener('click', cegat, true);
}, [t, teks]);
const OKE = { css: '#tiruan button', t: 'Oke' };
/** Isi kolom tanggal/jam/pilihan bawaan peramban (pemilihnya tidak ikut terpotret). */
const nilai = async (R, d, v) => { await (await R.el(d)).evaluate((e, v) => { const p = e.tagName === 'SELECT' ? HTMLSelectElement : HTMLInputElement; Object.getOwnPropertyDescriptor(p.prototype, 'value').set.call(e, v); e.dispatchEvent(new Event('input', { bubbles: true })); e.dispatchEvent(new Event('change', { bubbles: true })); e.blur(); }, v); await R.jeda(300); };
/** Tiruan kalender HP. Tanggal yang diketuk: { css: '#kal i[data-t="5"]' }. */
const BULAN = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];
const kalender = (R, th, bl) => R.page.evaluate(([th, bl, nama]) => {
  document.getElementById('kal')?.remove(); const d = document.createElement('div'); d.id = 'kal';
  d.innerHTML = `<style>#kal{position:fixed;inset:0;z-index:2147483647;background:rgba(0,0,0,.45);display:grid;place-items:center;font-family:Inter,Roboto,sans-serif}#kal>div{width:326px;background:#fff;border-radius:22px;padding:20px 18px 16px;color:#222126}
    #kal b{display:block;font-size:17px;margin:0 6px 12px}#kal section{display:grid;grid-template-columns:repeat(7,1fr);text-align:center}#kal u{text-decoration:none;font-size:12px;color:#7a7884;padding:6px 0}#kal i{font-style:normal;font-size:16px;line-height:40px;height:40px;border-radius:50%}</style><div><b>${nama} ${th}</b><section></section></div>`;
  const s = d.querySelector('section'); for (const h of ['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min']) { const u = document.createElement('u'); u.textContent = h; s.appendChild(u); }
  for (let i = 0; i < (new Date(th, bl - 1, 1).getDay() + 6) % 7; i++) s.appendChild(document.createElement('span'));
  for (let t = 1; t <= new Date(th, bl, 0).getDate(); t++) { const i = document.createElement('i'); i.dataset.t = t; i.textContent = t; s.appendChild(i); }
  document.body.appendChild(d);
}, [th, bl, BULAN[bl - 1]]);
const tgl = (t) => ({ css: `#kal i[data-t="${t}"]` });
const pilihTgl = (R, d, v) => async () => { await R.page.evaluate(() => document.getElementById('kal')?.remove()); await nilai(R, d, v); };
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

const HOOK = { judul: 'Salma', ket: 'Pelanggan toko Anda', foto: 'black', isi: [['Belanja pertama', '12 Agustus'], ['Sesudah itu', 'Belum kembali', 'min'], ['Tagihan lunas', '+120 poin', 'hasil']] };
const HITUNG = { judul: 'Hitungan poin Salma', ket: 'Program Poin Belanja', foto: 'black', isi: [['Gamis Aruna, 5 pcs', 'Rp1.000.000'], ['Khimar Kaira, 2 pcs', 'Rp250.000'], ['Tagihan barang', 'Rp1.250.000', 'hasil'], ['Rp100.000 × 12', 'Rp1.200.000'], ['12 × 10 poin', '120 poin', 'hasil'], ['Sisa Rp50.000', 'Tidak dihitung', 'min']] };
const KAPAN = { judul: 'Kapan poinnya masuk?', ket: '', foto: '', isi: [['Tagihan barang lunas', 'Poin masuk'], ['Baru bayar DP', 'Belum masuk', 'min'], ['Harga grosir, promo barang', 'Ikut dihitung'], ['Diskon di tagihan', 'Belum dikurangi', 'min']] };
const DISKON = { judul: 'Tagihan yang didiskon', ket: '', foto: '', isi: [['Harga barang', 'Rp500.000'], ['Diskon di tagihan', '−Rp50.000', 'min'], ['Poin dihitung dari', 'Rp500.000', 'hasil']] };
const TANPA = { judul: 'Yang tidak dapat poin', ket: '', foto: '', isi: [['Ongkir dan biaya lain', 'Tanpa poin', 'min'], ['Belanja lewat Kasir', 'Tanpa poin', 'min'], ['Order tanpa akun', 'Tanpa poin', 'min']] };
const WULAN = { judul: 'Belanja Wulan', ket: 'Naura Daily, 4 pcs, bulan Januari', foto: 'navy', isi: [['Total belanja', 'Rp600.000'], ['Poin Belanja, 6 × 10', '60 poin'], ['Reward Lebaran, 4 × 20', '80 poin'], ['Totalnya', '140 poin', 'hasil']] };
const BIAYA = { judul: 'Biaya poin buat toko', ket: '1 poin = Rp100', foto: '', isi: [['Belanja', 'Rp100.000'], ['Dapat', '10 poin'], ['Nilai poinnya', 'Rp1.000', 'hasil'], ['Dibanding belanjanya', '1%', 'hasil']] };
const BATAL = { judul: 'Tagihan Salma dibatalkan', ket: 'Tagihan barang Rp1.250.000', foto: 'black', isi: [['Harus ditarik', '120 poin'], ['Sisa poin Salma', '20 poin'], ['Sudah jadi saldo', '100 poin'], ['Ditarik dari poin', '−20 poin', 'min'], ['Ditarik dari saldo', '−Rp10.000', 'min']] };

/** Formulir Reward Lebaran yang sudah terisi (tanpa kamera), kecuali Masa Penukaran. */
const formLebaran = async (R) => {
  await R.ketuk(btn('Buat Program Poin')); await nilai(R, kol('Nama Program'), 'Reward Lebaran'); await nilai(R, kol('Mulai'), '2027-01-01'); await nilai(R, kol('Berakhir'), '2027-02-28');
  await R.ketuk(btn('Ready Stock')); await R.ketuk(btn('Merek tertentu')); await nilai(R, { css: 'input[placeholder^="Cari merek"]' }, 'naura'); await R.ketuk(btn('Naura Daily')); await nilai(R, kol('Dapat poin'), '20');
};
const modal = (R, y) => R.page.evaluate((y) => { document.querySelector('.fixed .overflow-y-auto').scrollTop = y; }, y);
const taruh = async (R, d, y) => { const n = await (await R.el(d)).evaluate((e, y) => window.__siapGeser(e, y), y); if (n) await R.page.evaluate(() => window.__posisi(1)); await R.jeda(200); };

module.exports = {
  s01: async (R) => {
    await siap(R, { program: [T.BELANJA], setelan: T.SETELAN, hadiah: [T.KHIMAR], pembeli: T.SALMA.masuk }, '/poin'); await kertas(R, HOOK.judul, HOOK.isi, 1, HOOK.foto, HOOK.ket); await R.segmen('01');
    await S(R, B(0), 1, 'belanja', 'belanja pertama', { w2: 'sekali,' }); await tulis(R, HOOK, [[2, 1, 'lalu']]); await S(R, B(1), 1, 'lama', 'belum kembali');
    await tulis(R, HOOK, [[3, 2, 0.05]]); await S(R, B(2), 2, 'poin', 'poin tiap tagihan lunas');
    await tutup(R); await taruh(R, 'Tukar Poin ke Saldo', 300); await R.diam({ k: 3, w: 0.05, label: 'Poin Saya' }); await S(R, kartu('Tukar Poin ke Saldo'), 3, 'saldo', 'Tukar Poin ke Saldo'); await S(R, { ...art('Khimar Gratis') }, 3, 'hadiah', 'Tukar Hadiah');
    await L(R, '/', 4, 'beranda toko'); await S(R, btn(/^Poin Belanja/), 4, 'alasan', 'program di beranda');
    await L(R, LP, 5, 'Program Poin'); await S(R, btn('Buat Program Poin'), 5, 'nol,', 'Buat Program Poin'); await S(R, art('Poin Belanja'), 5, 'contoh', 'contoh program');
  },
  s02: async (R) => {
    await siap(R, { ...JAN, program: [T.LEBARAN, T.BELANJA], setelan: T.SETELAN, hadiah: [T.KHIMAR], klaim: [T.klaim(201, 'Wulan', '2027-01-15', '09:40')] }, '/admin/laporan'); await R.segmen('02');
    await K(R, R.nav('Akun'), 6, 'Akun,', 'Akun', { muat: 'Akun Saya' }); const m = { css: 'main a', t: /^Program Poin/ };
    await G(R, m, 6, 'bagian', 400, 900); await S(R, { css: 'p, h2, h3', t: /^Pelanggan & Admin$/i }, 6, 'Pelanggan', 'Pelanggan & Admin');
    await K(R, m, 7, 'Program', 'Program Poin', { muat: tab('Program') });
    await S(R, [tab('Program'), tab('Penukaran'), tab('Klaim Hadiah'), tab('Poin Pelanggan')], 8, 'empat', 'empat tab');
    await S(R, tab('Program'), 9, 'Program,', 'tab Program'); await S(R, art('Reward Lebaran'), 9, 'aturan', 'aturan program');
    await K(R, tab('Penukaran'), 10, 'Penukaran,', 'tab Penukaran', { muat: 'Tukar Poin ke Saldo' }); await S(R, 'Tukar Poin ke Saldo', 10, 'ditukar', 'Tukar Poin ke Saldo');
    await K(R, tab('Klaim Hadiah'), 11, 'Klaim', 'tab Klaim Hadiah', { muat: 'Penuhi' }); await S(R, art('Khimar Gratis'), 11, 'minta', 'klaim hadiah', { w: 'pelanggan' });
    await R.gulir(tab('Poin Pelanggan'), -1, { k: 12, w: 0, ms: 400 }); await K(R, tab('Poin Pelanggan'), 12, 'Poin', 'tab Poin Pelanggan', { muat: 'Atur' }); await S(R, art('Bunga Lestari'), 12, 'tiap', 'poin tiap orang');
  },
  s03: async (R) => {
    await siap(R, {}, LP); await R.segmen('03');
    await S(R, tab('Program'), 13, 'tab', 'tab Program'); await K(R, btn('Buat Program Poin'), 13, 'Buat', 'Buat Program Poin', { muat: 'Nama Program' });
    await isi(R, kol('Nama Program'), 'Poin Belanja', 14, 'Nama', 'Poin', 'Nama Program', { per: 0.08 }); await S(R, ruas('Nama Program'), 15, 'tampil', 'nama yang gampang dimengerti');
    await S(R, ['Periode dapat poin (opsional)', ruas('Mulai'), ruas('Berakhir')], 16, 'Periode', 'Periode dapat poin', { w2: 'poin' });
    await G(R, ruas('Ketentuan (opsional)'), 17, 0); await S(R, ruas('Ketentuan (opsional)'), 17, 'Ketentuan', 'Ketentuan');
    await G(R, ruas('Dihitung dari'), 18, 0); await S(R, ruas('Dihitung dari'), 18, 'dua', 'Dihitung dari'); await S(R, btn('Jumlah pcs'), 19, 'Jumlah', 'Jumlah pcs'); await S(R, btn('Nominal belanja'), 20, 'Nominal', 'Nominal belanja');
    await K(R, btn('Nominal belanja'), 21, 'Nominal', 'Nominal belanja', { muat: 'Tiap nominal (Rp)' });
    await isi(R, kol('Tiap nominal (Rp)'), '100000', 22, 'Tiap', 'seratus', 'Tiap nominal', { per: 0.07 }); await isi(R, kol('Dapat poin'), '10', 22, 'Dapat', 'sepuluh.', 'Dapat poin', { per: 0.12 });
    await G(R, saklar('Program aktif'), 23, 0, 560); await S(R, { t: 'Program aktif', naik: 1 }, 23, 'aktif', 'Program aktif'); await K(R, btn('Simpan Program'), 23, 'Simpan', 'Simpan Program', { muat: art('Poin Belanja') });
  },
  s04: async (R) => {
    await siap(R, {}, LP); await kertas(R, HITUNG.judul, HITUNG.isi, 0, HITUNG.foto, HITUNG.ket); await R.segmen('04');
    await S(R, { css: '#kertas header' }, 24, 'hitung,', 'hitungan Salma'); await tulis(R, HITUNG, [[2, 25, 0.05], [3, 25, 'barang']]); await S(R, B(2), 25, 2.2, 'tagihan Rp1.250.000');
    await tulis(R, HITUNG, [[4, 26, 0.05]]); await S(R, B(3), 26, 'sini', '12 kali Rp100.000'); await tulis(R, HITUNG, [[5, 27, 0.05]]); await S(R, B(4), 27, 'yaitu', '120 poin');
    await tulis(R, HITUNG, [[6, 28, 0.05]]); await S(R, B(5), 28, 'belum', 'sisa tidak dihitung'); await S(R, B(5), 29, 'tidak', 'sisa tidak disimpan'); await S(R, [B(2), B(4)], 30, 'selalu', 'hitungan tiap tagihan');
  },
  s05: async (R) => {
    await siap(R, {}, LP); await kertas(R, KAPAN.judul, KAPAN.isi, 0, '', ''); await R.segmen('05');
    await tulis(R, KAPAN, [[1, 31, 0.3]]); await S(R, B(0), 31, 'saat', 'masuk saat lunas'); await tulis(R, KAPAN, [[2, 32, 0.05]]); await S(R, B(1), 32, 'belum', 'DP belum masuk');
    await tulis(R, KAPAN, [[3, 33, 0.05]]); await S(R, B(2), 33, 'sudah', 'harga grosir dan promo'); await tulis(R, KAPAN, [[4, 34, 0.05]]); await S(R, B(3), 34, 'belum', 'diskon belum dikurangi');
    await kertas(R, DISKON.judul, DISKON.isi, 1, '', ''); await R.diam({ k: 35, w: 0.05, label: 'contoh diskon' }); await S(R, B(0), 35, 'barang', 'barang Rp500.000'); await tulis(R, DISKON, [[2, 35, 'lalu']]); await S(R, B(1), 35, 'diskon', 'diskon Rp50.000');
    await tulis(R, DISKON, [[3, 36, 0.05]]); await S(R, B(2), 36, 'dihitung', 'tetap dari Rp500.000');
    await kertas(R, TANPA.judul, TANPA.isi, 1, '', ''); await R.diam({ k: 37, w: 0.05, label: 'tidak dapat poin' }); await S(R, B(0), 37, 'tidak', 'ongkir dan biaya lain'); await tulis(R, TANPA, [[2, 38, 0.05]]); await S(R, B(1), 38, 'tidak', 'lewat Kasir'); await tulis(R, TANPA, [[3, 39, 0.05]]); await S(R, B(2), 39, 'tidak', 'order tanpa akun');
  },
  s06: async (R) => {
    await siap(R, {}, LP); await R.ketuk(btn('Buat Program Poin')); await nilai(R, kol('Nama Program'), 'Stok Gudang'); await taruh(R, ruas('Dihitung berdasarkan'), 330); await R.segmen('06');
    await S(R, [ruas('Status Produk'), ruas('Dihitung berdasarkan')], 40, 'dibatasi', 'pilihan barang');
    await S(R, ruas('Status Produk'), 41, 'Status', 'Status Produk', { w2: 'Produk,' }); await S(R, btn('Semua'), 41, 'Semua,', 'Semua'); await S(R, btn('Pre-Order'), 41, 'Pre-Order,', 'Pre-Order'); await S(R, btn('Ready Stock'), 41, 'Ready', 'Ready Stock');
    await K(R, btn('Ready Stock'), 42, 'Ready', 'Ready Stock'); await S(R, ruas('Dihitung berdasarkan'), 43, 'Dihitung', 'Dihitung berdasarkan', { w2: 'pilihan.' }); await S(R, btn('Semua produk'), 44, 'Semua', 'Semua produk');
    const c = { css: 'input[placeholder^="Cari "]' };
    await K(R, btn('Produk tertentu'), 45, 'Produk', 'Produk tertentu', { muat: c }); await isi(R, c, 'gamis', 45, 'misalnya', 'hanya', 'Cari produk', { per: 0.1, tunggu: false }); await R.jeda(600); await R.diam({ k: 45, w: 'baru', label: 'hasil cari gamis', tempat: true });
    await nilai(R, c, ''); await K(R, btn('Kategori tertentu'), 46, 'Kategori', 'Kategori tertentu', { muat: { css: 'input[placeholder^="Cari kategori"]' } }); await isi(R, c, 'khimar', 46, 'misalnya', 'hanya', 'Cari kategori', { per: 0.08 });
    await nilai(R, c, ''); await K(R, btn('Merek tertentu'), 47, 'Merek', 'Merek tertentu', { muat: { css: 'input[placeholder^="Cari merek"]' } });
    await isi(R, c, 'naura', 48, 'cari', 'namanya,', 'Cari merek', { per: 0.08 }); await K(R, btn('Naura Daily'), 48, 'klik.', 'Naura Daily', { muat: { css: 'span.inline-flex', t: 'Naura Daily' } }); await S(R, { css: 'span.inline-flex', t: 'Naura Daily' }, 48, 'lebih', 'merek terpilih');
  },
  s07: async (R) => {
    await siap(R, { program: [T.BELANJA] }, LP); await R.segmen('07'); await S(R, art('Poin Belanja'), 49, 'kedua,', 'program pertama', { w: 'program' });
    await K(R, btn('Buat Program Poin'), 50, 'Buat', 'Buat Program Poin', { muat: 'Nama Program' }); await isi(R, kol('Nama Program'), 'Reward Lebaran', 50, 'beri', 'Reward', 'Nama Program', { per: 0.07 });
    await tanggal(R, kol('Mulai'), [2027, 1, 1], 51, 'Periodenya', 'Januari', 'Mulai'); await tanggal(R, kol('Berakhir'), [2027, 2, 28], 51, 'sampai', 'Februari.', 'Berakhir');
    await G(R, ruas('Dihitung berdasarkan'), 52, 0, 330, 450); await K(R, btn('Ready Stock'), 52, 'Ready', 'Ready Stock'); await K(R, btn('Merek tertentu'), 52, 'Merek', 'Merek tertentu', { muat: { css: 'input[placeholder^="Cari merek"]' } });
    await isi(R, { css: 'input[placeholder^="Cari merek"]' }, 'naura', 52, 'cari', 'Naura', 'Cari merek', { per: 0.06 }); await K(R, btn('Naura Daily'), 52, 4.75, 'Naura Daily', { muat: { css: 'span.inline-flex', t: 'Naura Daily' } });
    await G(R, ruas('Dihitung dari'), 53, 0.2, 330, 450); await S(R, btn('Jumlah pcs'), 53, 'Jumlah', 'Jumlah pcs'); await S(R, ruas('Tiap jumlah (pcs)'), 53, 'Setiap', 'Tiap jumlah 1 pcs'); await isi(R, kol('Dapat poin'), '20', 53, 'dapat', 'poin.', 'Dapat poin', { per: 0.1 });
    await S(R, { t: /^Contoh: tiap 1 pcs/ }, 54, 'dapat', 'contoh hitungan');
  },
  s08: async (R) => {
    await siap(R, { program: [T.BELANJA] }, LP); await formLebaran(R); await modal(R, 0); const kt = { css: 'p', t: 'Masa Penukaran (opsional)', naik: 1 }, ket = { css: 'p', t: /^Poin program ini terkunci/ }, a = kol('Mulai tukar'), z = kol('Berakhir (lalu hangus)');
    await taruh(R, kt, 360); await R.segmen('08'); await S(R, kt, 55, 'Masa', 'Masa Penukaran');
    await tanggal(R, a, [2027, 3, 1], 56, 'Mulai', 'Maret,', 'Mulai tukar'); await tanggal(R, z, [2027, 3, 7], 56, 'Berakhir', 'Maret#2', 'Berakhir');
    await S(R, ruas('Mulai tukar'), 57, 'Sebelum', 'mulai tukar 1 Maret', { w2: 'terkunci.' }); await S(R, [a, z], 58, 'tanggal', 'tanggal 1 sampai 7 Maret'); await S(R, ruas('Berakhir (lalu hangus)'), 59, 'Lewat', 'lewat 7 Maret hangus', { w2: 'hangus.' });
    await S(R, [ruas('Mulai tukar'), ruas('Berakhir (lalu hangus)')], 60, 'kosongkan', 'boleh dikosongkan'); await S(R, ket, 61, 'poin', 'keterangan Masa Penukaran', { w2: 'berubah.' }); await S(R, ket, 62, 'hangus', 'poin hangus tidak kembali');
    await G(R, btn('Simpan Program'), 63, 0, 700, 700); await K(R, btn('Simpan Program'), 63, 'Simpan', 'Simpan Program', { muat: art('Reward Lebaran') });
  },
  s09: async (R) => {
    await siap(R, { program: EMPAT }, LP); await R.segmen('09'); const lb = (t) => ({ css: 'article span', t });
    await S(R, lb('Terjadwal'), 64, 'label', 'label status'); await S(R, lb('Berjalan'), 65, 'Berjalan,', 'Berjalan', { w2: 'artinya' }); await S(R, art('Poin Belanja'), 65, 'belanja', 'program Berjalan');
    await S(R, lb('Terjadwal'), 66, 'Terjadwal,', 'Terjadwal'); await S(R, di(art('Reward Lebaran'), /^1 Jan 2027/), 66, 'tanggal', 'tanggal mulai'); await S(R, lb('Berakhir'), 67, 'Berakhir,', 'Berakhir'); await S(R, di(art('Promo Gamis'), /^1 Nov 2026/), 67, 'periode', 'periode sudah lewat'); await S(R, lb('Nonaktif'), 68, 'Nonaktif,', 'Nonaktif'); await S(R, art('Poin Agustus'), 68, 'mematikan', 'program dimatikan');
    await S(R, [art('Reward Lebaran'), art('Poin Belanja')], 69, 'dua', 'dua program');
    await kertas(R, WULAN.judul, WULAN.isi, 1, WULAN.foto, WULAN.ket); await R.diam({ k: 70, w: 0.05, label: 'belanja Wulan' }); await S(R, { css: '#kertas header' }, 70, 'Wulan', '4 pcs Naura Daily'); await S(R, B(0), 70, 4, 'Rp600.000');
    await tulis(R, WULAN, [[2, 71, 0.05]]); await S(R, B(1), 71, 'dapat', '60 poin'); await tulis(R, WULAN, [[3, 71, 'dari']]); await S(R, B(2), 71, 'dapat#2', '80 poin'); await tulis(R, WULAN, [[4, 72, 0.05]]); await S(R, B(3), 72, 'Totalnya', '140 poin', { w2: 'dulu' });
  },
  s10: async (R) => {
    await siap(R, { program: EMPAT.slice(0, 2) }, LP); await R.segmen('10'); const kurs = kol('1 poin = Rp'), min = kol('Min. tukar (poin)');
    await K(R, tab('Penukaran'), 73, 'Penukaran.', 'tab Penukaran', { muat: 'Tukar Poin ke Saldo' }); await S(R, 'Tukar Poin ke Saldo', 74, 'Tukar', 'Tukar Poin ke Saldo'); await K(R, saklar('Aktifkan penukaran saldo'), 74, 'Aktifkan', 'Aktifkan penukaran saldo');
    await isi(R, kurs, '100', 75, 'Isi', 2.1, '1 poin = Rp', { per: 0.15 }); await isi(R, min, '100', 76, 'Min.', 'diisi', 'Min. tukar', { per: 0.15 }); await S(R, [ruas('1 poin = Rp'), ruas('Min. tukar (poin)')], 77, 'menukar', '100 poin jadi Rp10.000');
    await kertas(R, BIAYA.judul, BIAYA.isi, 0, '', BIAYA.ket); await R.diam({ k: 78, w: 0.05, label: 'biaya toko' }); await tulis(R, BIAYA, [[1, 79, 0.05]]); await S(R, B(0), 79, 'Belanja', 'belanja Rp100.000', { w2: 'dapat' }); await tulis(R, BIAYA, [[3, 79, 'poin,']]); await S(R, B(2), 79, 'nilainya', 'nilainya Rp1.000'); await tulis(R, BIAYA, [[4, 80, 0.05]]); await S(R, B(3), 80, 'satu', 'satu persen');
    await tutup(R); await R.diam({ k: 81, w: 0.05, label: 'kembali ke setelan' }); await S(R, ruas('1 poin = Rp'), 81, 'turunkan', 'nilai rupiahnya'); await S(R, saklar('Aktifkan penukaran saldo'), 82, 0.1, 'penukaran saldo', { w2: 'dibiarkan' }); await S(R, ruas('1 poin = Rp'), 82, 'kosong,', '1 poin jangan kosong');
  },
  s11: async (R) => {
    await siap(R, { program: EMPAT.slice(0, 2), setelan: { ...T.SETELAN, loyalty_points_expiry_enabled: 'false', loyalty_points_expiry_days: '' } }, LP); await R.ketuk(tab('Penukaran')); await R.segmen('11'); const kd = saklar('Kedaluwarsa Poin');
    await S(R, 'Kedaluwarsa Poin', 83, 'Kedaluwarsa', 'Kedaluwarsa Poin'); await K(R, kd, 84, 'dinyalakan,', 'saklar Kedaluwarsa Poin', { muat: 'Masa berlaku (hari)' });
    await isi(R, kol('Masa berlaku (hari)'), '180', 85, 'Masa', 'diisi', 'Masa berlaku', { per: 0.15 }); await S(R, ruas('Masa berlaku (hari)'), 85, 'sekitar', '180 hari');
    await S(R, { t: /^Hanya berlaku untuk poin/ }, 86, 'hanya', 'hanya untuk poin sesudahnya'); await S(R, { t: /^Poin hangus otomatis/ }, 87, 'ikut', 'ikut Masa Penukaran'); await S(R, ruas('Masa berlaku (hari)'), 88, 'Sehari', 'sehari sebelum hangus'); await K(R, btn('Simpan Setelan'), 89, 'Simpan', 'Simpan Setelan', { muat: 'Setelan penukaran tersimpan.' });
  },
  s12: async (R) => {
    const awal = { program: EMPAT.slice(0, 2), setelan: T.SETELAN, hadiah: [T.KHIMAR], pembeli: T.SALMA.masuk };
    await siap(R, awal, LP); await R.ketuk(tab('Penukaran')); await taruh(R, kartu('Tier Poin'), Y); await R.segmen('12'); const nm = (n) => ({ css: 'input:not([type=color]):not([type=number])', n, dalam: kartu('Tier Poin') }), ang = (n) => ({ css: 'input[type=number]', n, dalam: kartu('Tier Poin') }), wrn = (n) => ({ css: 'input[type=color]', n, dalam: kartu('Tier Poin') });
    await S(R, 'Tier Poin', 90, 'Tier', 'Tier Poin'); for (const [n, w] of ['Bronze,', 'Silver,', 'Gold,', 'Platinum.'].entries()) await S(R, nm(n), 91, w, w.replace(/\W/g, ''));
    await S(R, [ang(0), ang(3)], 92, 'Angka', 'angka total poin'); await S(R, { t: /^Status pembeli dari total/ }, 93, 'semua', 'total poin terkumpul'); await S(R, [nm(1), ang(1)], 94, 'tingkatnya', 'tingkat tidak turun');
    await L(R, '/poin', 95, 'label tier pelanggan'); await S(R, { t: /Bronze$/ }, 95, 'label', 'label tier di akun pelanggan');
    await L(R, LP, 96, 'Tier Poin', 0.05, async () => { await R.ketuk(tab('Penukaran')); await taruh(R, kartu('Tier Poin'), Y); }); await S(R, nm(0), 96, 'Nama,', 'nama tier'); await S(R, wrn(0), 96, 'warna,', 'warna tier'); await S(R, ang(0), 96, 'angkanya', 'angka tier'); await K(R, btn('Simpan Tier'), 96, 'Simpan', 'Simpan Tier');
    await S(R, [{ css: 'button', n: 0, dalam: kartu('Tier Poin') }, { css: 'button', n: 3, dalam: kartu('Tier Poin') }], 97, 'hapus', 'hapus tier'); await S(R, btn('Simpan Tier'), 97, 'Simpan', 'Simpan Tier');
  },
  s13: async (R) => {
    await siap(R, { program: EMPAT.slice(0, 2), setelan: T.SETELAN }, LP); await R.ketuk(tab('Penukaran')); await taruh(R, btn(/^Hadiah$/), 420); await R.segmen('13');
    await K(R, btn(/^Hadiah$/), 98, 'Hadiah.', 'tombol Hadiah', { muat: 'Nama Hadiah' }); await isi(R, kol('Nama Hadiah'), 'Khimar Gratis', 99, 'Contohnya', 'Khimar', 'Nama Hadiah', { per: 0.07 }); await isi(R, kol('Biaya poin'), '500', 99, 'Biaya', 'poin', 'Biaya poin', { per: 0.15 });
    await K(R, { css: 'label', t: 'Stok tak terbatas' }, 100, 'centang', 'Stok tak terbatas'); await isi(R, kol('Stok'), '10', 100, 'isi', 'stoknya', 'Stok', { per: 0.2 }); await S(R, ruas('Stok'), 101, 'stoknya', 'stok berkurang sendiri');
    await K(R, btn('Upload gambar'), 102, 'gambarnya', 'Upload gambar', { aksi: async () => { await R.page.setInputFiles('.fixed input[type=file]', path.join(__dirname, 'aset/A36/naura.jpg')); }, muat: 'Ganti gambar' }); await G(R, btn('Simpan Hadiah'), 102, 'menarik,', 640, 400); await K(R, btn('Simpan Hadiah'), 102, 'Simpan', 'Simpan Hadiah', { muat: 'Stok: 10' });
    R.D.hadiah = [T.KHIMAR, T.VOUCHER]; await L(R, LP, 103, 'hadiah voucher', 0.05, async () => { await R.ketuk(tab('Penukaran')); await taruh(R, 'Voucher Belanja Rp50.000', 420); }); const v = { t: 'Voucher Belanja Rp50.000', naik: 'kartu' }; await S(R, v, 103, 'voucher', 'voucher belanja'); await S(R, v, 104, 'tidak', 'kode tidak otomatis');
    const m = { css: 'main a', t: /^Promo & Diskon/ }; await L(R, AKUN, 105, 'menu Promo & Diskon', 0.05, () => taruh(R, m, Y)); await S(R, m, 105, 'Promo', 'Promo & Diskon');
  },
  s14: async (R) => {
    await siap(R, { program: [T.BELANJA], setelan: T.SETELAN, hadiah: [T.KHIMAR] }, '/'); await R.segmen('14'); const st = btn(/^Poin Belanja/);
    await S(R, { t: /Halo, Salma/ }, 106, 'akun', 'akun Salma'); await S(R, st, 107, 'nama', 'nama program di beranda'); await K(R, st, 108, 'Klik', 'kartu program', { muat: 'Potensi Poin' }); await S(R, { t: /menunggu pelunasan/ }, 109, 'belum', '120 poin menunggu'); await S(R, kartu('Potensi Poin'), 109, 'Potensi', 'Potensi Poin');
    await K(R, btn(/^Tagihan INV/), 110, 'tagihannya', 'tagihan Salma', { muat: { t: /Lunasi tagihan ini/ } }); await S(R, { t: /Lunasi tagihan ini/, naik: 1 }, 110, 'lunasi', 'lunasi dapat 120 poin');
    R.D.pembeli = structuredClone(T.SALMA.masuk); await L(R, '/notifications', 111, 'notifikasi Salma'); await S(R, { t: 'Poin Bertambah', naik: 2 }, 111, 'notifikasi', 'Poin Bertambah'); await L(R, '/poin', 112, 'Riwayat Poin', 0.05, () => taruh(R, 'Riwayat Poin', 330)); await S(R, { t: 'Poin dari pembelian', naik: 'kartu' }, 112, 'masuk', 'Riwayat Poin');
  },
  s15: async (R) => {
    await siap(R, { program: [T.BELANJA], setelan: T.SETELAN, hadiah: [T.KHIMAR], pembeli: T.SALMA.masuk }, '/poin'); await R.segmen('15'); const kt = kartu('Tukar Poin ke Saldo'), inp = { css: 'input[placeholder="Jumlah poin"]' };
    await S(R, { t: /^120 ?poin$/ }, 113, 'menukar', '120 poin'); await G(R, inp, 113, 'jadi', Y, 500); await isi(R, inp, '100', 114, 'mengisi', 1.25, 'Jumlah poin', { per: 0.15 }); await S(R, kt, 114, 'kelihatan', 'jadi Rp10.000');
    await R.tiruDialog('Tukar', 'Tukar 100 poin menjadi saldo? Konversi ini tidak bisa dibatalkan.'); await K(R, { css: 'button', t: 'Tukar', dalam: kt }, 115, 'Tukar,', 'Tukar', { muat: OKE }); await K(R, OKE, 115, 'masuk', 'Oke', { muat: { t: /^Berhasil!/ } });
    await R.gulir(0, 0, { k: 115, w: 2.7, ms: 500 }); await S(R, { t: /^Berhasil!/ }, 116, 'tidak', 'Rp10.000 masuk ke saldo'); await S(R, { t: /^20 ?poin$/ }, 117, 'tinggal', 'poin tinggal 20'); await L(R, '/', 117, 'saldo Salma', 'saldonya'); await S(R, { t: /^Rp ?10\.000$/ }, 117, 'dipakai', 'saldo Rp10.000'); await S(R, { t: /^Rp ?10\.000$/ }, 118, 'saldo', 'saldo hasil tukar');
  },
  s16: async (R) => {
    await siap(R, { ...JAN, program: [T.BELANJA, T.LEBARAN], setelan: T.SETELAN, hadiah: [T.KHIMAR], pembeli: T.WULAN, notifAdmin: [T.KABAR(410, 'Khimar Gratis diklaim pelanggan (500 poin).', '2027-01-15', '10:12')], klaim: [T.klaim(201, 'Wulan', '2027-01-15', '10:12')] }, '/poin'); const h = art('Khimar Gratis'); await taruh(R, h, Y); await R.segmen('16'); await S(R, h, 119, 'hadiah,', 'tukar hadiah'); await G(R, 0, 120, 0, Y, 500);
    await S(R, { t: /^680 ?poin$/ }, 120, 'punya', '680 poin Wulan', { w2: 'poin,' }); await S(R, kartu('Poin Terkunci'), 120, 'masih', '80 poin terkunci'); await G(R, h, 121, 0, Y, 500);
    await R.tiruDialog('Tukar', 'Tukar 500 poin untuk "Khimar Gratis"?'); await K(R, { css: 'button', t: 'Tukar', n: -1 }, 121, 'menukar', 'Tukar', { muat: OKE }); await K(R, OKE, 121, 'Khimar', 'Oke');
    await L(R, '/admin/notifications', 122, 'notifikasi admin'); const n = { t: 'Klaim Hadiah Poin', naik: 2 }; await K(R, n, 122, 'notifikasi,', 'Klaim Hadiah Poin', { muat: tab('Klaim Hadiah') }); await K(R, tab('Klaim Hadiah'), 122, 'Klaim', 'tab Klaim Hadiah', { muat: 'Penuhi' });
    await S(R, di(h, 'Khimar Gratis'), 123, 'nama', 'nama hadiah'); await S(R, di(h, '500 poin'), 123, 'poinnya,', '500 poin'); await S(R, di(h, /^Wulan/), 123, 'siapa', 'yang minta'); await S(R, h, 124, 'khimarnya,', 'klaim Wulan');
    await R.tiruDialog('Penuhi', 'Tandai klaim hadiah ini sudah DIPENUHI? Pembeli langsung diberi tahu dan tidak bisa dibatalkan.'); await K(R, btn('Penuhi'), 125, 'Penuhi.', 'Penuhi', { muat: OKE }); await S(R, { css: '#tiruan p' }, 126, 'tidak', 'tidak bisa dibatalkan'); await K(R, OKE, 126, 'siap.', 'Oke', { muat: { t: /^Tidak ada klaim/ } });
    R.D.klaim = [T.klaim(202, 'Bunga Lestari', '2027-01-15', '10:14')]; await L(R, LP, 127, 'klaim Bunga', 0.05, () => R.ketuk(tab('Klaim Hadiah'))); await tiruPrompt(R, 'Tolak', 'Tolak klaim ini? Poin dikembalikan & stok hadiah dipulihkan. Isi alasan (opsional), atau Cancel untuk batal:');
    await K(R, btn('Tolak'), 127, 'Tolak', 'Tolak', { muat: OKE }); await R.ketik('Khimar habis', { k: 127, w: 'tulis', per: 0.07 }); await S(R, { css: '#tiruan p' }, 128, 'Poinnya', 'poin dan stok kembali', { w2: 'pelanggan,' }); await K(R, OKE, 128, 'stok', 'Oke', { muat: { t: /^Tidak ada klaim/ } });
  },
  s17: async (R) => {
    await siap(R, { ...JAN, program: [T.BELANJA, T.LEBARAN] }, LP); await R.segmen('17'); const w = art('Wulan');
    await R.gulir(tab('Poin Pelanggan'), -1, { k: 129, w: 1, ms: 400 }); await K(R, tab('Poin Pelanggan'), 129, 'Poin#2', 'tab Poin Pelanggan', { muat: 'Atur' }); await S(R, btn('Poin terbanyak'), 130, 'Poin', 'Poin terbanyak'); await S(R, art('Bunga Lestari'), 130, 'paling', 'poin paling besar');
    await G(R, w, 131, 0); await S(R, di(w, /180 poin/), 131, 'ada', '180 poin dari total 680'); await S(R, di(w, /^Terkunci/), 132, 'Terkunci', 'Terkunci 80 poin'); await G(R, 0, 133, 0, Y, 300); await K(R, btn('Potensi terbanyak'), 133, 'Potensi', 'Potensi terbanyak');
    await S(R, di(art('Dewi Anggraini'), /^Potensi/), 134, 'akan', 'poin yang akan masuk'); await S(R, art('Dewi Anggraini'), 135, 'mengingatkan,', 'ingatkan pelanggan');
  },
  s18: async (R) => {
    await siap(R, { ...JAN, program: [T.BELANJA, T.LEBARAN] }, LP); await R.ketuk(tab('Poin Pelanggan')); await R.segmen('18'); const c = { css: 'input[placeholder^="Cari pelanggan"]' }, w = art('Wulan');
    await S(R, { css: 'button', t: 'Atur', dalam: art('Bunga Lestari') }, 136, 'diubah', 'ubah manual'); await isi(R, c, 'wulan', 137, 'Cari', 'namanya,', 'Cari pelanggan', { per: 0.08, tunggu: true }); await K(R, { css: 'button', t: 'Atur', dalam: w }, 137, 'Atur.', 'Atur', { muat: 'Jumlah poin' });
    await K(R, btn('Tambah poin'), 138, 'Tambah', 'Tambah poin'); await isi(R, kol('Jumlah poin'), '50', 138, 'isi', 3.4, 'Jumlah poin', { per: 0.2 }); await isi(R, kol('Catatan (wajib)'), 'Bonus ulang tahun', 139, 'Catatan', 'misalnya', 'Catatan', { per: 0.07 });
    await S(R, btn('Kurangi poin'), 140, 'Kurangi', 'Kurangi poin'); await K(R, btn('Simpan'), 141, 0.6, 'Simpan', { muat: art('Wulan') }); await S(R, di(w, /poin · total/), 141, 'tidak', 'poin bertambah 50');
  },
  s19: async (R) => {
    await siap(R, { ...JAN, program: [T.BELANJA, T.LEBARAN], tarik: [T.tarik(501, 120, 20, 100, '2027-01-15'), T.tarik(502, 500, 60, 0, '2027-01-12')] }, LP); await kertas(R, BATAL.judul, BATAL.isi, 0, BATAL.foto, BATAL.ket); await R.segmen('19');
    await S(R, { css: '#kertas header' }, 142, 'dibatalkan?', 'tagihan dibatalkan', { w: 'tagihan' }); await tulis(R, BATAL, [[1, 143, 0.05]]); await S(R, B(0), 143, 'ditarik', 'poin ditarik lagi'); await S(R, B(0), 144, 'jadi', '120 poin harus kembali'); await tulis(R, BATAL, [[2, 145, 0.05]]); await S(R, B(1), 145, 'tinggal', 'sisa 20 poin', { w2: 'karena' }); await tulis(R, BATAL, [[3, 145, 'yang']]); await S(R, B(2), 145, 'sudah', '100 poin jadi saldo');
    await tulis(R, BATAL, [[4, 146, 0.05]]); await S(R, B(3), 146, 'ditarik', 'ditarik 20 poin'); await tulis(R, BATAL, [[5, 146, 'ditambah']]); await S(R, B(4), 146, 'saldo', 'ditarik saldo Rp10.000');
    await tutup(R); await L(R, LP, 147, 'Program Poin'); await K(R, tab('Klaim Hadiah'), 147, 'Klaim', 'tab Klaim Hadiah', { muat: 'Penarikan Poin Tak Tertutup' }); await S(R, 'Penarikan Poin Tak Tertutup', 147, 'Penarikan', 'Penarikan Poin Tak Tertutup'); const a = { t: 'Harus ditarik 120 poin', naik: 'kartu' }, z = { t: 'Harus ditarik 500 poin', naik: 'kartu' };
    await S(R, di(a, 'Tertutup'), 148, 'Tertutup', 'Tertutup', { w2: 'artinya' }); await S(R, a, 148, 'semuanya', 'semuanya kembali'); await S(R, di(z, 'Perlu koreksi'), 149, 'Perlu', 'Perlu koreksi', { w2: 'artinya' }); await S(R, di(z, /^Belum tertutup/), 149, 'sisa,', 'masih ada sisa'); await S(R, z, 150, 'bicarakan', 'bicarakan dengan pelanggan');
  },
  s20: async (R) => {
    await siap(R, { program: [T.BELANJA, T.GAMIS] }, LP); await R.segmen('20'); const b = art('Poin Belanja'), ik = (t) => ({ css: `button[title="${t}"]`, dalam: b }), rt = saklar('Terapkan juga ke tagihan yang sudah lunas');
    await K(R, ik('Edit'), 151, 'pensil', 'tombol pensil', { muat: 'Nama Program' }); await S(R, [ruas('Nama Program'), ruas('Mulai'), ruas('Berakhir')], 152, 'Nama', 'nama dan tanggal'); await G(R, ruas('Dihitung dari'), 153, 0, 360, 600); await S(R, [ruas('Dihitung dari'), ruas('Tiap nominal (Rp)'), ruas('Dapat poin')], 153, 'aturan', 'aturan poin');
    await isi(R, kol('Dapat poin'), '15', 154, 'poin', 'jadi', 'Dapat poin', { per: 0.2 }); await G(R, rt, 155, 0, 470, 500); await K(R, rt, 155, 'Terapkan', 'Terapkan juga'); await S(R, { t: /^Poin tagihan yang lunas selama/ }, 156, 'tagihan', 'dihitung ulang');
    await R.tiruDialog('Simpan Program', 'Terapkan mundur akan menambah 620 poin ke 12 tagihan lunas (7 pelanggan). Pelanggan menerima notifikasi "Poin Bertambah"; poin yang sudah diberikan tidak pernah dikurangi. Lanjutkan simpan?');
    await K(R, btn('Simpan Program'), 157, 'Poin', 'Simpan Program', { muat: OKE }); await S(R, { css: '#tiruan p' }, 157, 'ditampilkan', 'poin yang ditambahkan'); await S(R, { css: '#tiruan p' }, 158, 'hanya', 'hanya bertambah'); await K(R, OKE, 158, 'dikurangi.', 'Oke', { muat: { t: /^Program tersimpan/ } });
    await S(R, ik('Nonaktifkan'), 159, 'matikan', 'matikan program'); await S(R, btn('Buat Program Poin'), 159, 'buat', 'buat yang baru'); await K(R, ik('Nonaktifkan'), 160, 'daya', 'tombol daya', { muat: di(b, 'Nonaktif') }); await S(R, di(b, 'Nonaktif'), 160, 'Statusnya', 'Nonaktif'); await S(R, b, 161, 'tetap', 'poin tetap bisa ditukar'); await S(R, ik('Hapus'), 162, 'hapus', 'tombol hapus');
  },
  s21: async (R) => {
    await siap(R, { hari: '2027-01-31', jam: '16:30', program: [T.BELANJA, T.LEBARAN], laporan: T.LAPORAN }, AKUN); const lp = { css: 'main a', t: /^Laporan (?!P)/ }, lpp = { css: 'main a', t: /^Laporan Poin/ }, bc = { css: 'main a', t: /^Broadcast/ }; await taruh(R, lp, Y); await R.segmen('21');
    await K(R, lp, 163, 'Laporan,', 'Laporan', { muat: lpp }); await G(R, lpp, 163, 'lalu', Y, 450); await K(R, lpp, 163, 'Poin.', 'Laporan Poin', { muat: { t: /^Poin Masuk$/i } });
    await S(R, { t: /^Poin Masuk$/i, naik: 'kartu', lebar: 100 }, 164, 'Poin', 'Poin Masuk', { w2: 'diberikan,' }); await S(R, { t: /^Poin Keluar$/i, naik: 'kartu', lebar: 100 }, 164, 'Keluar', 'Poin Keluar'); await L(R, AKUN, 165, 'menu Broadcast', 'ingatkan', () => taruh(R, bc, Y)); await S(R, bc, 165, 'Broadcast.', 'Broadcast');
    await tiruanAdmin(R.page, {}); await L(R, '/admin/settings/admin-management', 166, 'Manajemen Admin', 0.05, () => R.ketuk({ css: '.sticky button', t: 'Perizinan Admin' })); await S(R, { css: 'section button', t: /Andi Pratama (\(Saya\) )?(Admin|Super)/ }, 166, 'admin', 'izin Andi');
    await K(R, { css: 'section button', t: /Andi Pratama (\(Saya\) )?(Admin|Super)/ }, 167, 'Manajemen', 'Andi Pratama', { muat: { css: 'input[placeholder^="Cari izin"]' }, aksi: async (h) => { await h.tap(); const c = await R.el({ css: 'input[placeholder^="Cari izin"]' }); await c.fill('poin'); await R.jeda(400); } }); await S(R, { css: 'button[role=switch]', t: /^Kelola poin/ }, 167, 'Kelola', 'Kelola poin & program poin');
  },
  s22: async (R) => {
    await siap(R, { program: [T.BELANJA] }, LP); await R.segmen('22'); await S(R, art('Poin Belanja'), 168, 'satu', 'satu program dulu'); R.D.program = [T.LEBARAN, T.BELANJA]; await L(R, LP, 169, 'program musiman'); await S(R, art('Reward Lebaran'), 169, 'musiman', 'Reward Lebaran'); await S(R, btn('Buat Program Poin'), 170, 'buat', 'Buat Program Poin');
  },
};
