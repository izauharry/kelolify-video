/**
 * Langkah rekam A12 (dijalankan reel.cjs). `sNN` = potongan langkah NN; k = nomor kalimat, w = kata. Daftar pelanggan lain fiktif (A12-data.cjs).
 * Klik bertanda (*) menyimpan data Maya Safitri ke toko contoh dan hanya dijalankan sekali. Chat WA, halaman bayar, dan label = gambar tiruan.
 */
const D = require('./A12-data.cjs'), fs = require('fs'), path = require('path');
const T = { tempat: true };
const cari = { css: 'input[placeholder^="Cari nama"]' }, kol = (p, n = 0) => ({ css: `input[placeholder^="${p}"]`, n });
const tambahBtn = { t: 'Tambah Pelanggan', naik: 'tombol' }, simpan = { t: 'Simpan', naik: 'tombol' };
const tab = (t) => ({ css: 'main button, button', t: new RegExp(`^${t}( ?\\d+)?$`) });
const kartu = (n) => ({ css: `article[data-list-anchor]`, t: new RegExp(`^${n}`) });
const di = (n, d) => ({ ...d, dalam: kartu(n) });
const lencana = (n, t) => di(n, { css: 'span.rounded-full', t: new RegExp(`^${t}`) });
const M = 'Maya Safitri';
const label = (t, n = 0) => ({ css: 'label', t: new RegExp(`^${t}`, 'i'), n });
const seksi = (t) => ({ css: 'main section, section', t: new RegExp(`^${t}`) });
const siap = (R) => D.pasang(R.page);
/** Daftar dari server pertama kali datang bersama halaman; pencarian sebentar di luar kamera membuatnya dimuat ulang lewat data ganti. */
const muatDaftar = async (R) => { await R.el(cari); await R.jeda(900); const i = await R.el(cari); await i.fill('zzz'); await R.jeda(1300); await i.fill(''); await R.jeda(1300); await R.page.evaluate(() => { document.activeElement?.blur(); }); await R.el({ css: 'article[data-list-anchor]' }); await R.tenang(); };
const daftar = async (R) => { await R.buka('/admin/customers'); await muatDaftar(R); };
const edit = async (R) => { const m = await R.page.evaluate(() => localStorage.getItem('a12-maya')); await R.buka(m); await R.el({ t: 'Info Akun' }, 30000); await R.tenang(); };
const atas = (R, y = 0) => R.page.evaluate((y) => scrollTo(0, y), y);
const keY = async (R, d, y) => { await (await R.el(d)).evaluate((e, y) => { const b = e.getBoundingClientRect(); scrollTo(0, scrollY + b.top + b.height / 2 - y); }, y); await R.tenang(); };
/** Daftar pilihan bawaan HP tidak ikut terpotret, jadi digambar tiruannya. Pilihan yang diklik benar-benar dipasang ke kolomnya. */
const bukaPilih = async (R, d) => (await R.el(d)).evaluate((s) => {
  document.getElementById('pilih')?.remove(); const o = document.createElement('div'); o.id = 'pilih';
  o.innerHTML = '<style>#pilih{position:fixed;inset:0;z-index:2147483646;background:rgba(0,0,0,.5);display:flex;align-items:center;justify-content:center}#pilih>div{width:322px;background:#fff;border-radius:18px;padding:10px 0;box-shadow:0 12px 40px rgba(0,0,0,.3)}#pilih button{display:flex;align-items:center;justify-content:space-between;gap:12px;width:100%;border:0;background:none;padding:15px 20px;font:600 15px Inter,sans-serif;color:#222126;text-align:left}#pilih i{flex:none;width:20px;height:20px;border-radius:50%;border:2px solid #9a9aa2;box-sizing:border-box}#pilih button.ya i{border:6px solid #ee4d2d}</style><div></div>';
  for (const p of s.options) { if (p.disabled) continue; const b = document.createElement('button'); b.type = 'button'; b.className = p.selected ? 'ya' : ''; b.append(p.text, document.createElement('i'));
    b.addEventListener('click', () => { o.remove(); Object.getOwnPropertyDescriptor(HTMLSelectElement.prototype, 'value').set.call(s, p.value); s.dispatchEvent(new Event('change', { bubbles: true })); }); o.lastElementChild.append(b); }
  document.body.append(o);
});
const opsi = (t) => ({ css: '#pilih button', t: t instanceof RegExp ? t : new RegExp(`^${t}`) });
const klikPilih = async (R, d, o) => { await (await R.el(d)).evaluate((x) => { x.style.pointerEvents = ''; for (const t of ['mousedown', 'touchend']) x.addEventListener(t, (e) => e.preventDefault(), { once: true }); }); await R.klik(d, { ...o, muat: () => bukaPilih(R, d) }); };
const tutupPilih = (R) => R.page.evaluate(() => document.getElementById('pilih')?.remove());
/** Gambar tiruan satu layar penuh. */
const lapis = (R, html) => R.page.evaluate((h) => {
  document.getElementById('lapis')?.remove(); if (!h) return; const o = document.createElement('div'); o.id = 'lapis';
  o.innerHTML = `<style>#lapis{position:fixed;inset:0;z-index:2147483645;background:#fff;font-family:Inter,sans-serif;color:#222126}#lapis *{box-sizing:border-box}
  #lapis .c{position:absolute;inset:0;background:#efe9e1}#lapis .c header{height:104px;padding:44px 16px 12px;background:#0b6b5c;color:#fff;display:flex;gap:12px;align-items:center}#lapis .c header i{width:38px;height:38px;border-radius:50%;background:#d8efe9;color:#0b6b5c;font:800 16px/38px Inter;text-align:center}#lapis .c header b{font-size:17px}
  #lapis .c main{padding:92px 14px;display:flex;flex-direction:column;gap:14px}#lapis p{margin:0}#lapis .m{max-width:292px;border-radius:14px;padding:12px 14px;font-size:16px;line-height:1.45;background:#fff;box-shadow:0 1px 2px rgba(0,0,0,.14);white-space:pre-line}#lapis .k{align-self:flex-end;background:#d7f5cf}
  #lapis .b{position:absolute;inset:0;background:#f5f5f5}#lapis .b header{height:92px;padding:44px 16px 0;background:#fff;font:800 19px Inter;border-bottom:1px solid #eee}#lapis .b section{margin:16px;padding:18px;border-radius:14px;background:#fff;border:1px solid #eee}#lapis .b small{display:block;font:600 13px Inter;color:#77777f}#lapis .b strong{display:block;font:800 26px Inter;margin-top:4px}#lapis .b .r{display:flex;justify-content:space-between;font:700 15px Inter;padding:9px 0}
  #lapis .wa{display:flex;width:100%;justify-content:center;align-items:center;height:50px;border:0;border-radius:12px;background:#26aa99;color:#fff;font:800 14.5px Inter}
  #lapis .l{position:absolute;inset:0;background:#e9e9ec;padding:120px 24px}#lapis .lb{background:#fff;border-radius:4px;padding:18px;display:flex;justify-content:space-between;gap:12px;box-shadow:0 6px 18px rgba(0,0,0,.14);margin-bottom:22px}#lapis .lb b{display:block;font:800 18px Inter}#lapis .lb span{font:600 14px Inter}#lapis .lb .p{display:flex;gap:8px;align-items:center;margin-top:14px;font:800 16px Inter}#lapis .lb .h{color:#fff;border-radius:6px;padding:4px 9px;font:800 14px Inter}#lapis svg{display:block;width:96px;height:96px}</style>${h}`;
  document.body.append(o);
}, html);
const chat = (nama, pesan) => `<div class="c"><header><i>${nama[0]}</i><b>${nama}</b></header><main>${pesan.map(([s, t], i) => `<p class="m ${s} p${i}">${t}</p>`).join('')}</main></div>`;
const P1 = ['', 'Halo Kak, aku Maya. Mau rutin belanja di sini, daftarnya gimana ya?'], P2 = ['k', 'Halo Kak Maya! Saya buatkan akunnya dulu ya, nanti tinggal login.'];
const bayar = (n) => `<div class="b"><header>Pembayaran</header><section><small>Total yang dibayar</small><strong>Rp 270.000</strong></section><section><small>Rincian tagihan Maya Safitri</small><div class="r"><span>Gamis Aisyah, 2 pcs</span><span>Rp 270.000</span></div><div class="r"><span>Ongkir</span><span>Belum termasuk</span></div></section><section><small>Ada yang mau ditanyakan soal tagihan ini?</small><button class="wa" type="button" style="margin-top:12px">Hubungi Admin${n ? ` (${n})` : ''} via WhatsApp</button></section></div>`;
const qr = (s) => { let r = '', x = s; for (let j = 0; j < 21; j++) for (let i = 0; i < 21; i++) { x = (x * 1103515245 + 12345) % 2147483648; const f = (a, b) => i >= a && i < a + 7 && j >= b && j < b + 7; const q = [[0, 0], [14, 0], [0, 14]].find(([a, b]) => f(a, b)); const on = q ? (() => { const u = i - q[0], v = j - q[1]; return u === 0 || v === 0 || u === 6 || v === 6 || (u > 1 && u < 5 && v > 1 && v < 5); })() : x % 7 < 3; if (on) r += `<rect x="${i}" y="${j}" width="1.03" height="1.03"/>`; } return `<svg viewBox="0 0 21 21">${r}</svg>`; };
const lab = (a, v, p, h, w, s) => `<div class="lb"><div><b>${a}</b><span>${v}</span><div class="p"><em style="font-style:normal">${p}</em><span class="h" style="background:${w}">${h}</span></div></div>${qr(s)}</div>`;
const LABEL = `<div class="l">${lab('Gamis Aisyah', 'Mocca / M', 'Maya', 'Dewi', '#4c1d95', 77)}${lab('Hijab Voal', 'Dusty', 'Ratna', 'Siska', '#0f766e', 991)}</div>`;

const s = {
  // 1. Chat Maya, lalu Akun › Pelanggan dan mencari namanya.
  s01: async (R) => {
    await siap(R); await R.buka('/admin/pusat-tindakan'); await lapis(R, chat('Maya', [P1])); await R.segmen('01');
    await R.sorot({ css: '#lapis .p0' }, { k: 1, w: 'pelanggan', w2: -0.05, nama: 'chat pelanggan baru', tepi: 4 });
    await lapis(R, chat('Maya', [P1, P2])); await R.diam({ k: 2, w: 'kita', ...T });
    await R.sorot({ css: '#lapis .p1' }, { k: 2, w: 'daftarkan', w2: -0.05, nama: 'balasan admin', tepi: 4 });
    await lapis(R, ''); await daftar(R); await R.diam({ k: 3, w: 'Sekalian', label: 'Daftar Pelanggan' });
    await R.sorot(kartu('Ratna Dewanti'), { k: 3, w: 'datanya,', w2: 'levelnya,', nama: 'kartu pelanggan', tepi: 0 });
    await R.sorot([lencana('Ratna Dewanti', 'Customer'), lencana('Ratna Dewanti', 'Dewi')], { k: 3, w: 'admin', w2: -0.02, nama: 'admin yang memegangnya', tepi: 4 });
    await lapis(R, chat('Maya', [P1, P2])); await R.diam({ k: 4, w: 0.02, label: 'chat Maya' });
    await R.sorot({ css: '#lapis .p0' }, { k: 4, w: 'Dia', w2: 'belanja', nama: 'chat Maya', tepi: 4 });
    await lapis(R, ''); await R.buka('/admin/pusat-tindakan'); await R.diam({ k: 4, w: 3.35, label: 'admin' });
    await R.klik(R.nav('Akun'), { k: 5, w: 'bawah,', nama: 'Akun', muat: { t: 'Pelanggan' } });
    await R.klik({ t: 'Pelanggan', naik: 'tombol' }, { k: 5, w: 'Pelanggan.', nama: 'Pelanggan', muat: () => muatDaftar(R) });
    await R.klik(cari, { k: 6, w: 'cari', nama: 'kotak cari' });
    await R.ketik('Maya', { k: 6, w: 'nama', per: 0.12 });
    await R.jeda(1500); await R.diam({ k: 7, w: 0.0, ...T });
    await R.sorot(cari, { k: 7, w: 'dia', w2: -0.02, nama: 'kotak cari', tepi: 2 });
    await R.sorot({ t: /^Tidak ada pelanggan cocok/ }, { k: 8, w: 'Nama', w2: 'ada,', nama: 'nama Maya belum ada', tepi: 2 });
  },
  // 2. Tambah Pelanggan: nama, nama toko, nomor WA, email.
  s02: async (R) => {
    await siap(R); await R.segmen('02');
    await R.klik(tambahBtn, { k: 9, w: 'Pelanggan.', nama: 'Tambah Pelanggan', muat: async () => { await R.el(kol('Nama lengkap')); await R.jeda(2500); } });
    await R.sorot(kol('Nama lengkap'), { k: 10, w: 'bertanda', w2: 'diisi.', nama: 'yang wajib diisi', tepi: 3 });
    await R.sorot(kol('Nama toko'), { k: 10, w: 'Sisanya', w2: -0.02, nama: 'boleh kosong', tepi: 3 });
    await R.klik(kol('Nama lengkap'), { k: 11, w: 'nama', nama: 'Nama lengkap' });
    await R.ketik('Maya Safitri', { k: 11, w: 'Maya', per: 0.08 });
    await R.sorot(kol('Nama toko'), { k: 12, w: 'toko', w2: -0.05, nama: 'Nama toko', tepi: 3 });
    await R.klik(kol('Nomor WhatsApp'), { k: 13, w: 'WhatsApp.', nama: 'Nomor WhatsApp' });
    await R.ketik(D.HP_MAYA, { k: 13, w: 'Pastikan', per: 0.09 });
    await R.sorot(kol('Nomor WhatsApp'), { k: 14, w: 'Nomor', w2: 'login', nama: 'Nomor WhatsApp', tepi: 3 });
    await R.sorot(kol('Nomor WhatsApp'), { k: 15, w: 'nomor', w2: -0.05, nama: 'satu nomor satu akun', tepi: 3 });
    await R.sorot(kol('Email'), { k: 16, w: 'Email', w2: -0.05, nama: 'Email', tepi: 3 });
  },
  // 3. Password, level, handler, Simpan (*).
  s03: async (R) => {
    await siap(R); await (await R.el(kol('Password sementara'))).fill(''); await R.page.evaluate(() => document.activeElement?.blur()); await R.segmen('03'); const pw = kol('Password sementara'), lv = { css: 'form select', n: 0 }, hd = { css: 'form select', n: 1 };
    await R.sorot(pw, { k: 17, w: 'password', w2: -0.05, nama: 'Password sementara', tepi: 3 });
    await R.klik({ t: 'Buat otomatis', naik: 'tombol' }, { k: 18, w: 'Buat', nama: 'Buat otomatis' });
    await R.sorot(pw, { k: 19, w: 'Salin', w2: -0.05, nama: 'password', tepi: 3 });
    await R.sorot(pw, { k: 20, w: 'password', w2: -0.05, nama: 'password', tepi: 3 });
    await klikPilih(R, lv, { k: 21, w: 'pilihan', nama: 'level pelanggan' });
    await R.sorot(opsi('Customer Biasa'), { k: 22, w: 'Customer', w2: -0.05, nama: 'Customer Biasa', tepi: -3 });
    await R.sorot([opsi('Reseller'), opsi('Agen')], { k: 23, w: 'Level', w2: -0.05, nama: 'level lainnya', tepi: -3 });
    await R.klik(opsi('Customer Biasa'), { k: 24, w: 'Customer', nama: 'Customer Biasa', tepi: -3 });
    await R.sorot(hd, { k: 25, w: 'admin', w2: -0.05, nama: 'admin handler', tepi: 3 });
    await R.sorot({ t: /^Pelanggan ini masuk Orderan Saya/ }, { k: 26, w: 'Biarkan', w2: -0.05, nama: 'admin handler', tepi: 6 });
    await R.foto('cek-form');
  },
  s03b: async (R) => { // (*) membuat akun Maya
    await siap(R); await R.segmen('03', true); R.potong(12);
    fs.writeFileSync(path.join(process.env.REEL, 'sandi.txt'), await (await R.el(kol('Password sementara'))).inputValue());
    await R.klik(simpan, { k: 27, w: 'Simpan.', nama: 'Simpan', muat: async () => { await R.el({ t: /berhasil ditambahkan & aktif/ }, 40000); await R.el(kartu(M), 20000); } });
    const h = await (await R.el(di(M, { css: 'a[aria-label^="Edit pelanggan"]' }))).getAttribute('href'); await R.page.evaluate((h) => localStorage.setItem('a12-maya', h), h); fs.writeFileSync(path.join(process.env.REEL, 'maya.txt'), h);
    await R.sorot({ t: /berhasil ditambahkan & aktif/ }, { k: 28, w: 'Akunnya', w2: 'aktif,', nama: 'langsung aktif', tepi: 2 });
    await R.sorot(lencana(M, 'Aktif'), { k: 28, w: 'tanpa', w2: -0.05, nama: 'Aktif', tepi: 4 });
  },
  s03c: async (R) => {
    await siap(R); await R.segmen('03', true); R.potong(15); const pw = fs.readFileSync(path.join(process.env.REEL, 'sandi.txt'), 'utf8');
    await lapis(R, chat('Maya', [['k', 'Kak Maya, akunnya sudah jadi.'], ['k', `Nomor WA: ${D.HP_MAYA}\nPassword: ${pw}`]])); await R.diam({ k: 29, w: 0.05, label: 'chat ke Maya' });
    await R.sorot({ css: '#lapis .p1' }, { k: 29, w: 'nomor', w2: -0.05, nama: 'nomor WA dan password', tepi: 4 });
    await lapis(R, chat('Maya', [['k', 'Kak Maya, akunnya sudah jadi.'], ['k', `Nomor WA: ${D.HP_MAYA}\nPassword: ${pw}`], ['', 'Sudah bisa login Kak, makasih ya. Aku lihat-lihat dulu.']])); await R.diam({ k: 30, w: 'tinggal', ...T });
    await R.sorot({ css: '#lapis .p2' }, { k: 30, w: 'login,', w2: -0.05, nama: 'Maya bisa login', tepi: 4 });
    await lapis(R, '');
  },
  // 4. Isi kartu di Daftar Pelanggan.
  s04: async (R) => {
    await siap(R); await daftar(R); await R.segmen('04');
    await R.sorot(kartu(M), { k: 31, w: 'nama', w2: -0.05, nama: 'kartu Maya', tepi: 0 });
    await R.sorot([di(M, { css: 'h2' }), di(M, { css: 'a[href*="wa.me"]' })], { k: 32, w: 'nama', w2: -0.05, nama: 'nama dan nomor WA', tepi: 3 });
    await R.sorot(di(M, { css: 'a[href*="wa.me"]' }), { k: 33, w: 'nomornya', w2: -0.05, nama: 'nomor WA', tepi: 3 });
    await R.sorot(lencana(M, 'Aktif'), { k: 34, w: 'Aktif', w2: -0.05, nama: 'Aktif', tepi: 4 });
    await R.sorot([lencana(M, 'Customer'), lencana(M, 'Dewi')], { k: 35, w: 'Label', w2: -0.05, nama: 'level dan admin handler', tepi: 4 });
    await R.sorot(di('Ratna Dewanti', { css: 'div.mt-1\\.5', n: 1 }), { k: 36, w: 'total', w2: -0.05, nama: 'total belanja dan order terakhir', tepi: 3 });
    await R.sorot(di(M, { t: 'Belum pernah order' }), { k: 37, w: 'tulisannya', w2: -0.05, nama: 'Belum pernah order', tepi: 3 });
    await R.sorot(di(M, { t: 'Buat Pesanan', naik: 'tombol' }), { k: 38, w: 'klik', w2: -0.05, nama: 'Buat Pesanan', tepi: 3 });
  },
  // 5. Edit: nama toko, Simpan (*), nomor WA, tab lain.
  s05: async (R) => {
    await siap(R); await daftar(R); await R.segmen('05'); const inp = (n) => ({ css: 'main section input, section input', n });
    await R.sorot(kartu(M), { k: 39, w: 'salah', w2: 'nomor?', nama: 'kartu Maya', tepi: 0 });
    await R.klik(di(M, { css: 'a', t: 'Edit' }), { k: 39, w: 'Edit.', nama: 'Edit', muat: async () => { await R.el({ t: 'Info Akun' }, 30000); await R.jeda(800); } });
    await R.sorot(tab('General'), { k: 40, w: 'tab', w2: 'General', nama: 'General', tepi: 2 });
    await R.sorot([inp(0), inp(3)], { k: 40, w: 'nama,', w2: -0.05, nama: 'data pelanggan', tepi: 4 });
    await R.klik(inp(3), { k: 41, w: 'nama', nama: 'Nama Toko' });
    await R.ketik('Maya Collection', { k: 41, w: 'Maya', per: 0.065 });
    await R.klik(simpan, { k: 42, w: 'Simpan', nama: 'Simpan', muat: { t: 'Berhasil disimpan.' } }); // (*)
    await R.sorot({ t: 'Berhasil disimpan.' }, { k: 43, w: 'muncul', w2: -0.05, nama: 'Berhasil disimpan', tepi: 4 });
    await R.sorot(inp(1), { k: 44, w: 'nomor', w2: -0.05, nama: 'nomor WA', tepi: 3 });
    await R.klik(tab('Keranjang'), { k: 45, w: 'Keranjang', nama: 'Keranjang' });
    await R.klik(tab('Laporan'), { k: 46, w: 'Laporan', nama: 'Laporan' }); await R.foto('cek-lap');
  },
  // 6. Alamat Utama (*).
  s06: async (R) => {
    await siap(R); await edit(R); const al = seksi('Alamat Utama'), f = (n) => ({ css: '.fixed input:not([type=checkbox])', n });
    await R.segmen('06'); await R.gulir(al, 400, { k: 47, w: 'General,', ms: 700 });
    await R.sorot(al, { k: 47, w: 'bagian', w2: -0.05, nama: 'Alamat Utama', tepi: 0 });
    await R.sorot({ t: /^Belum ada Alamat Utama/ }, { k: 48, w: 'Maya', w2: -0.05, nama: 'belum ada alamat', tepi: 4 });
    await R.klik({ t: 'Tambah Alamat Utama', naik: 'tombol' }, { k: 49, w: 'Alamat', nama: 'Tambah Alamat Utama', muat: { t: 'Simpan Alamat' } }); await R.foto('cek-alamat');
    console.log(await R.page.$$eval('input,textarea', (a) => a.map((e) => `${e.placeholder}=${e.value}`)));
  },
  s06b: async (R) => {
    await siap(R); await R.segmen('06', true); R.potong(6); const f = (n) => ({ css: '.fixed input:not([type=checkbox])', n }), ar = { css: '.fixed textarea' }, kc = { css: '.fixed input[placeholder^="Ketik nama kecamatan"]' };
    const np = { css: '.fixed input', n: 1 }, hp = { css: '.fixed input', n: 2 };
    await R.sorot([np, hp], { k: 50, w: 'nama', w2: 'HP,', nama: 'nama penerima dan nomor HP', tepi: 4 });
    await R.klik(ar, { k: 50, w: 'alamat', nama: 'Alamat lengkap' });
    await R.ketik('Jl. Anggrek No. 12 RT 02/RW 05', { k: 50, w: 'lengkapnya.', per: 0.03 });
    await R.klik(kc, { k: 51, w: 'Ketik', nama: 'Kecamatan' });
    await R.ketik('Lengkong', { k: 51, w: 'kecamatannya,', per: 0.08 }); await R.jeda(4000); await R.foto('cek-kec'); await R.teks(900, '.fixed');
  },
  s06c: async (R) => {
    await siap(R); await R.segmen('06', true); R.potong(11);
    const p = { css: '.fixed button', t: /Lengkong.*Bandung/ };
    await R.diam({ k: 51, w: 'lalu', ...T });
    await R.klik(p, { k: 51, w: 'cocok', nama: 'kecamatan Lengkong' }); await R.foto('cek-kec2'); await R.teks(900, '.fixed');
  },
  s06d: async (R) => { // (*)
    await siap(R); await R.segmen('06', true); R.potong(13);
    const kota = { t: /^Kabupaten\/Kota/, naik: 1 }, prov = { t: /^Provinsi/, naik: 1 };
    await R.sorot([kota, prov], { k: 52, w: 'Kota', w2: -0.05, nama: 'kota dan provinsi', tepi: 3 });
    await R.klik({ t: 'Simpan Alamat', naik: 'tombol' }, { k: 53, w: 'Simpan', nama: 'Simpan Alamat', muat: async () => { await R.el({ t: 'Default' }, 30000); await keY(R, seksi('Alamat Utama'), 400); } });
    await R.sorot(seksi('Alamat Utama'), { k: 54, w: 'alamat', w2: -0.05, nama: 'Alamat Utama', tepi: 0 });
  },
  // 7. Level pelanggan (*).
  s07: async (R) => {
    await siap(R); await daftar(R); await R.segmen('07'); const lv = { css: 'section select', n: 0 };
    await R.sorot(kartu(M), { k: 55, w: 'Maya', w2: 'belanja.', nama: 'kartu Maya', tepi: 0 });
    await R.sorot(lencana(M, 'Customer'), { k: 55, w: 'Saatnya', w2: -0.25, nama: 'level Maya', tepi: 4 });
    await edit(R); await R.diam({ k: 56, w: 0.05, label: 'Edit Pelanggan' });
    await klikPilih(R, lv, { k: 56, w: 'Pelanggan.', nama: 'Level Pelanggan' });
    await R.sorot([opsi('Reseller'), opsi('Agen')], { k: 57, w: 'Persen', w2: -0.05, nama: 'diskon tiap level', tepi: -3 });
    await R.klik(opsi('Reseller'), { k: 58, w: 'level', nama: 'level pertama' });
    await R.sorot(lv, { k: 58, w: 'diskonnya', w2: -0.05, nama: 'level pertama, 10 persen', tepi: 3 });
    await R.klik(simpan, { k: 59, w: 'Simpan.', nama: 'Simpan', muat: { t: 'Berhasil disimpan.' } }); // (*)
    await R.sorot({ t: 'Berhasil disimpan.' }, { k: 59, w: 'levelnya', w2: -0.02, nama: 'Berhasil disimpan', tepi: 4 });
    await R.sorot(lv, { k: 60, w: 'Maya', w2: -0.05, nama: 'harga level baru', tepi: 3 });
    await R.sorot({ t: /^Menentukan diskon harga/ }, { k: 61, w: 'Tagihan', w2: -0.05, nama: 'tagihan lama tetap', tepi: 3 });
    await R.sorot(lv, { k: 62, w: 'Levelnya', w2: -0.05, nama: 'Level Pelanggan', tepi: 3 });
  },
  // 8. Apa itu Admin Handler.
  s08: async (R) => {
    await siap(R); await edit(R); const ah = seksi('Admin Handler'); await R.segmen('08');
    await R.gulir(ah, 420, { k: 63, w: 0.1, ms: 700 });
    await R.sorot(ah, { k: 63, w: 'Admin', w2: -0.02, nama: 'Admin Handler', tepi: 0 });
    await R.sorot({ css: 'select[aria-label="Admin handler"]' }, { k: 64, w: 'admin#2', w2: -0.05, nama: 'admin yang memegang', tepi: 3 });
    await lapis(R, chat('Maya', [['', 'Kak, barangku sudah ready belum?'], ['k', 'Sudah Kak Maya, ini tagihannya ya.'], ['k', 'Begitu lunas, langsung saya kirim.']])); await R.diam({ k: 65, w: 0.05, label: 'chat Maya' });
    await R.sorot({ css: '#lapis .p1' }, { k: 65, w: 'chat,', w2: 'menagih,', nama: 'menagih', tepi: 4 });
    await R.sorot({ css: '#lapis .p2' }, { k: 65, w: 'mengurus', w2: -0.05, nama: 'mengirim', tepi: 4 });
    await lapis(R, ''); await R.buka('/admin/settings/admin-management'); await R.diam({ k: 66, w: 0.05, label: 'Manajemen Admin' });
    const ka = (n) => ({ t: n, naik: 'kartu' });
    await R.sorot(ka('Dewi'), { k: 66, w: 'Dewi', w2: 'dan', nama: 'Dewi', tepi: 0 });
    await daftar(R); await R.diam({ k: 67, w: 0.05, label: 'Daftar Pelanggan' });
    await R.sorot({ t: /^Menampilkan \d+ dari/ }, { k: 67, w: 'Pelanggannya', w2: 'ratusan.', nama: 'jumlah pelanggan', tepi: 5 });
    await R.gulir(700, 0, { k: 67, w: 'Siapa', ms: 1100 });
    await R.foto('cek-handler');
  },
  s08b: async (R) => {
    await siap(R); await R.segmen('08', true); R.potong(14);
    const l = (n) => ({ css: 'article span.rounded-full', t: n });
    // lencana handler yang tampil di layar (dihitung dari atas layar)
    const urut = await R.page.evaluate(() => [...document.querySelectorAll('article span.rounded-full')].filter((e) => /^(Dewi|Siska)$/.test(e.innerText.trim())).map((e) => ({ t: e.innerText.trim(), y: e.getBoundingClientRect().y })));
    const no = (n) => { const a = urut.filter((x) => x.t === n), i = a.findIndex((x) => x.y > 230 && x.y < 560); return { ...l(n), n: i }; }; console.log(urut.filter((x) => x.y > 0 && x.y < 800));
    await R.sorot(no('Dewi'), { k: 68, w: 'handler,', w2: 'admin', nama: 'pelanggan Dewi', tepi: 4 });
    await R.sorot(no('Siska'), { k: 68, w: 'punya', w2: -0.05, nama: 'pelanggan Siska', tepi: 4 });
    await R.gulir(0, 0, { k: 69, w: 0.1, ms: 800 });
    await R.sorot(lencana(M, 'Dewi'), { k: 69, w: 'ditagih', w2: -0.05, nama: 'satu pelanggan satu admin', tepi: 4 });
  },
  // 9. Guna handler.
  s09: async (R) => {
    await siap(R); await R.buka('/admin/pusat-tindakan'); const mine = { css: 'button', t: 'Orderan Saya' }, semua = { css: 'button', t: 'Semua' };
    await R.ketuk(semua); await R.jeda(2500); await atas(R); await R.segmen('09');
    await R.sorot([mine, semua], { k: 70, w: 'Guna', w2: -0.05, nama: 'saklar Orderan Saya', tepi: 4 });
    await R.klik(mine, { k: 71, w: 'Orderan', nama: 'Orderan Saya', muat: async () => { await R.el({ t: /^Orderan dari/ }, 20000); await R.jeda(1500); } });
    await R.sorot({ t: /^Orderan dari/ }, { k: 72, w: 'Yang', w2: 'pesanan', nama: 'pelanggan yang Anda pegang', tepi: 4 });
    await R.sorot({ t: 'Kerjakan Dulu', naik: 'kartu' }, { k: 72, w: 'dari', w2: -0.05, nama: 'daftar pesanan', tepi: 0 });
    await R.buka('/admin/orders?tab=keep'); await R.jeda(1500); await R.diam({ k: 73, w: 0.05, label: 'Keep & Kirim' });
    await R.sorot([{ css: 'button', t: /^Orderan Saya/ }, { css: 'button', t: /^Semua Orderan/ }], { k: 73, w: 'sama', w2: 'Kirim', nama: 'Orderan Saya di Keep & Kirim', tepi: 4 });
  },
  s09a: async (R) => {
    await siap(R); await R.segmen('09', true); R.potong(8);
    await R.buka('/admin/invoices'); await R.jeda(1500); await R.diam({ k: 73, w: 'dan', label: 'Tagihan' });
    await R.sorot([{ css: 'button', t: /^Orderan Saya/ }, { css: 'button', t: /^Semua Orderan/ }], { k: 73, w: 'Tagihan.', w2: -0.02, nama: 'Orderan Saya di Tagihan', tepi: 4 });
  },
  s09b: async (R) => {
    await siap(R); await R.segmen('09', true); R.potong(11); const semua = { css: 'button', t: 'Semua' }, mine = { css: 'button', t: 'Orderan Saya' };
    await R.buka('/admin/pusat-tindakan'); await R.ketuk(mine); await R.el({ t: /^Orderan dari/ }, 20000); await R.tenang(); await R.diam({ k: 74, w: -0.05, label: 'Pusat Tindakan' });
    await R.klik(semua, { k: 74, w: 'Semua', nama: 'Semua', muat: () => R.jeda(3000) }); await R.foto('cek-semua');
    await R.sorot({ t: 'Kerjakan Dulu', naik: 'kartu' }, { k: 75, w: 'handler', w2: -0.05, nama: 'data semua admin', tepi: 0 });
    await lapis(R, bayar('Dewi')); await R.diam({ k: 76, w: 0.05, label: 'halaman bayar' });
    const wa = { css: '#lapis .wa' };
    await R.sorot(wa, { k: 76, w: 'chat', w2: -0.05, nama: 'tombol WhatsApp', tepi: 3 });
    await R.klik(wa, { k: 77, w: 'WhatsApp', nama: 'WhatsApp', muat: () => lapis(R, chat('Dewi', [['k', 'Kak Dewi, aku mau tanya tagihan Rp 270.000 ya.']])) });
    await R.sorot({ css: '#lapis header' }, { k: 78, w: 'nomor', w2: -0.05, nama: 'WA admin handler', tepi: -4 });
  },
  s09d: async (R) => {
    await siap(R); await R.segmen('09', true); R.potong(17);
    await lapis(R, ''); await R.buka('/admin/settings/admin-management'); await (await R.el({ t: 'Edit Akun', n: 1 }, 20000)).tap(); await R.jeda(2500);
    // Hanya tampilan (tidak disimpan): email domain lama dan nomor WA contoh.
    for (const [kol0, isi] of [['Email', 'siska@tokocontoh.id'], ['WhatsApp', '089900005502']]) await (await R.el({ t: kol0, naik: 1 })).evaluate((x, v) => { x.querySelector('input').value = v; }, isi);
    await R.diam({ k: 79, w: 0.05, label: 'Edit Akun' }); await R.foto('cek-edadm'); await R.teks(900, 'body');
  },
  s09c: async (R) => {
    await siap(R); await R.segmen('09', true); R.potong(18);
    await R.sorot({ t: 'WhatsApp', naik: 1 }, { k: 79, w: 'nomor', w2: -0.05, nama: 'nomor WA admin', tepi: 3 });
    await lapis(R, bayar('')); await R.diam({ k: 80, w: 0.05, label: 'halaman bayar' });
    await R.sorot({ css: '#lapis .wa' }, { k: 80, w: 'chatnya', w2: -0.05, nama: 'ke WA toko', tepi: 3 });
    await lapis(R, LABEL); await R.diam({ k: 81, w: 0.05, label: 'label barcode' });
    await R.sorot({ css: '#lapis .lb' }, { k: 81, w: 'paket', w2: -0.05, nama: 'label barcode', tepi: 0 });
    await R.sorot({ css: '#lapis .h' }, { k: 82, w: 'Nama', w2: -0.05, nama: 'nama handler', tepi: 4 });
    await lapis(R, ''); await R.buka('/admin/settings/komisi-admin'); await R.diam({ k: 83, w: 0.05, label: 'Setelan Komisi' });
    await R.sorot({ t: 'Komisi admin handler & kasir', naik: 'kartu' }, { k: 83, w: 'menghitung', w2: -0.02, nama: 'komisi admin handler', tepi: 0 });
    await R.sorot({ t: 'Komisi aktif', naik: 'kartu' }, { k: 84, w: 'Komisi', w2: 'dipakai,', nama: 'Komisi aktif', tepi: 0 });
    await R.sorot({ t: /^Dicatat otomatis untuk admin handler/ }, { k: 84, w: 'masuk', w2: -0.05, nama: 'masuk ke handler', tepi: 4 });
  },
  // 10. Ganti handler ke Siska (*).
  s10: async (R) => {
    await siap(R); await daftar(R); await R.segmen('10'); const sel = { css: 'select[aria-label="Admin handler"]' };
    await R.sorot(kartu(M), { k: 85, w: 'Maya', w2: -0.05, nama: 'kartu Maya', tepi: 0 });
    await R.klik(di(M, { css: 'a', t: 'Edit' }), { k: 86, w: 'Edit', nama: 'Edit', muat: async () => { await R.el({ t: 'Info Akun' }, 30000); await R.jeda(800); } });
    await R.gulir(seksi('Admin Handler'), 420, { k: 86, w: 'turun', ms: 700 });
    await klikPilih(R, sel, { k: 86, w: 'Handler.', nama: 'Admin Handler' });
    await R.sorot([opsi('Dewi'), opsi('Siska')], { k: 87, w: 'Angka', w2: -0.05, nama: 'jumlah pelanggan', tepi: -3 });
  },
  s10b: async (R) => { // (*)
    await siap(R); await R.segmen('10', true); R.potong(7);
    await R.klik(opsi('Siska'), { k: 88, w: 'Siska.', nama: 'Siska', muat: { t: 'Admin handler diperbarui.' } });
    await R.sorot({ t: 'Admin handler diperbarui.' }, { k: 89, w: 'langsung', w2: -0.05, nama: 'langsung tersimpan', tepi: 4 });
  },
  s10c: async (R) => {
    await siap(R); await R.segmen('10', true); R.potong(9); const sel = { css: 'select[aria-label="Admin handler"]' };
    await daftar(R); await R.diam({ k: 90, w: 0.15, label: 'Daftar Pelanggan' });
    await R.sorot(lencana(M, 'Siska'), { k: 90, w: 'label', w2: -0.05, nama: 'label Siska', tepi: 4 });
    await R.sorot(kartu(M), { k: 91, w: 'Maya', w2: -0.05, nama: 'pelanggan Siska', tepi: 0 });
    await edit(R); await keY(R, seksi('Admin Handler'), 420); await bukaPilih(R, sel); await R.diam({ k: 92, w: 0.05, label: 'pilihan handler' });
    await R.sorot(opsi('Tidak ada handler'), { k: 92, w: 'pilihan', w2: -0.05, nama: 'Tidak ada handler', tepi: -3 });
    await R.sorot(opsi('Tidak ada handler'), { k: 93, w: 'pesanannya', w2: -0.05, nama: 'Tidak ada handler', tepi: -3 });
    await tutupPilih(R); await R.diam({ k: 94, w: 0.05, ...T });
    await R.sorot(seksi('Admin Handler'), { k: 94, w: 'pelanggan', w2: -0.05, nama: 'Admin Handler', tepi: 0 });
    await R.buka('/admin/settings/admin-management'); await R.diam({ k: 95, w: 0.05, label: 'Manajemen Admin' });
    await R.sorot({ t: 'Super Admin' }, { k: 95, w: 'Super', w2: -0.02, nama: 'Super Admin', tepi: 4 });
  },
  // 11. Aksi Masal: pelanggan fiktif, jawaban servernya dibuat di perekam.
  s11: async (R) => {
    await siap(R); await daftar(R); const c = (n) => di(n, { css: '[aria-label="Pilih"]' }), am = { t: 'Aksi Masal', naik: 'tombol' };
    const nm = await R.page.evaluate(() => [...document.querySelectorAll('article[data-list-anchor]')].map((a) => [a.querySelector('h2').innerText, a.innerText.includes('Siska')])); console.log(nm);
    await R.ketuk(cari); await R.page.keyboard.type('a'); await R.jeda(1500); await (await R.el(cari)).fill(''); await R.jeda(1500); await R.page.evaluate(() => document.activeElement?.blur()); await atas(R); await R.tenang(); await R.segmen('11');
    await R.sorot(kartu('Ratna Dewanti'), { k: 96, w: 'pelanggannya', w2: -0.05, nama: 'pelanggan yang dipindah', tepi: 0 });
    await R.sorot(lencana('Ratna Dewanti', 'Dewi'), { k: 97, w: 'perlu', w2: -0.02, nama: 'handler lama', tepi: 4 });
    await R.klik(c('Ratna Dewanti'), { k: 98, w: 0.25, nama: 'centang' });
    await R.klik(c('Bella Maharani'), { k: 98, w: 'pelanggannya,', nama: 'centang' });
    await R.klik(am, { k: 98, w: 'Aksi', nama: 'Aksi Masal', muat: { t: /Tetapkan Admin Handler$/ } });
    await R.klik({ css: 'button', t: /Tetapkan Admin Handler$/ }, { k: 99, w: 'Admin', nama: 'Tetapkan Admin Handler', muat: async () => { await R.el({ t: /^Terapkan ke/ }); await R.page.waitForFunction(() => [...document.querySelectorAll('.fixed select')].at(-1)?.options.length > 2, null, { timeout: 15000 }); } });
    const sel = { css: '.fixed select', n: -1 };
    await klikPilih(R, sel, { k: 99, w: 'nama', nama: 'admin pengganti' });
    await R.klik(opsi('Siska'), { k: 99, w: 'penggantinya.', nama: 'Siska' });
    await R.tiruDialog('Terapkan ke 2 akun', 'Ganti admin handler 2 akun?');
    await R.klik({ t: 'Terapkan ke 2 akun', naik: 'tombol' }, { k: 100, w: 'Terapkan,', nama: 'Terapkan', muat: { t: 'Oke' } });
    await R.klik({ t: 'Oke' }, { k: 100, w: 'handler', nama: 'Oke', muat: async () => { await R.jeda(3000); } }); await R.foto('cek-masal');
  },
  s11b: async (R) => {
    await siap(R); await R.segmen('11', true); R.potong(12); const c = (n) => di(n, { css: '[aria-label="Pilih"]' });
    await R.sorot([lencana('Ratna Dewanti', 'Siska'), lencana('Bella Maharani', 'Siska')], { k: 100, w: 'langsung', w2: -0.02, nama: 'handler berganti', tepi: 4 });
    await (await R.el(c('Ratna Dewanti'))).tap(); await (await R.el(c('Bella Maharani'))).tap(); await (await R.el({ t: 'Aksi Masal', naik: 'tombol' })).tap(); await R.jeda(600);
    await R.diam({ k: 101, w: 0.1, ...T });
    await R.sorot({ css: 'button', t: /Tetapkan Grup Pelanggan$/ }, { k: 101, w: 'level', w2: -0.02, nama: 'ganti level', tepi: 2 });
    await R.sorot({ css: 'button', t: /Tetapkan Grup Pelanggan$/ }, { k: 102, w: 'Tetapkan', w2: -0.02, nama: 'Tetapkan Grup Pelanggan', tepi: 2 });
    await R.buka('/admin/reseller-groups'); await R.diam({ k: 103, w: 0.05, label: 'Grup Pelanggan' });
    await R.sorot({ t: 'Admin Handler Otomatis', naik: 2 }, { k: 103, w: 'handler', w2: -0.02, nama: 'Admin Handler Otomatis', tepi: 4 });
    await R.sorot({ t: 'Admin Handler Otomatis', naik: 2 }, { k: 104, w: 'Aturannya', w2: 'Pelanggan,', nama: 'Grup Pelanggan', tepi: 4 });
  },
  // 12. Pending dan Buatkan Akun (hanya disorot).
  s12: async (R) => {
    D.keadaan.pending = true; await siap(R); await daftar(R); await R.segmen('12');
    await R.sorot(kartu('Fira Nabila'), { k: 105, w: 'pelanggan', w2: -0.05, nama: 'pelanggan daftar sendiri', tepi: 0 });
    await R.klik(tab('Pending'), { k: 106, w: 'Pending.', nama: 'Pending', muat: () => R.jeda(2500) });
    const F = 'Fira Nabila';
    await R.sorot([di(F, { css: 'select', n: 0 }), di(F, { css: 'select', n: 1 })], { k: 107, w: 'level', w2: 'handlernya,', nama: 'level dan handler', tepi: 3 });
    await R.sorot(di(F, { t: 'Simpan & Approve', naik: 'tombol' }), { k: 107, w: 'klik', w2: -0.02, nama: 'Simpan & Approve', tepi: 3 });
    await R.sorot(di(F, { t: 'Tolak', naik: 'tombol' }), { k: 108, w: 'klik', w2: -0.02, nama: 'Tolak', tepi: 3 });
    D.keadaan.pending = false; D.keadaan.tamu = true; await daftar(R); const N = 'Rina Marlina'; await R.jeda(1500); await R.diam({ k: 109, w: 0.05, label: 'Daftar Pelanggan' });
    await R.sorot(kartu(N), { k: 109, w: 'pernah', w2: -0.05, nama: 'pernah pesan tanpa akun', tepi: 0 });
    await R.sorot(lencana(N, 'Pembeli umum'), { k: 110, w: 'tulisan', w2: -0.05, nama: 'Pembeli umum, tanpa akun', tepi: 4 });
    await R.sorot(di(N, { css: 'a[href*="wa.me"]' }), { k: 111, w: 'Nomornya', w2: 'tercatat,', nama: 'nomor sudah tercatat', tepi: 3 });
    await R.sorot(tambahBtn, { k: 111, w: 'jangan', w2: -0.05, nama: 'Tambah Pelanggan', tepi: 2 });
    await R.klik(di(N, { css: 'a', t: 'Edit' }), { k: 112, w: 'Edit,', nama: 'Edit', muat: async () => { await R.el({ t: 'Akun Login' }, 30000); await keY(R, seksi('Akun Login'), 420); } });
    await R.sorot({ css: '#buatkan-akun-password' }, { k: 112, w: 'password', w2: 'awalnya,', nama: 'Password awal', tepi: 3 });
    await R.sorot({ t: 'Buatkan Akun', naik: 'tombol' }, { k: 112, w: 'klik', w2: -0.05, nama: 'Buatkan Akun', tepi: 3 });
    await R.sorot({ t: /^Pelanggan ini belum punya akun/ }, { k: 113, w: 'Riwayat', w2: -0.02, nama: 'riwayat tetap utuh', tepi: 4 });
  },
  // 13. Nonaktifkan (hanya disorot) dan ringkasan.
  s13: async (R) => {
    D.keadaan.tamu = false; await siap(R); await daftar(R); const NA = tab('Nonaktif');
    await R.segmen('13');
    await R.sorot(kartu('Ratna Dewanti'), { k: 114, w: 'pelanggan', w2: 'bermasalah?', nama: 'kartu pelanggan', tepi: 0 });
    await R.sorot(di('Ratna Dewanti', { t: 'Nonaktifkan', naik: 'tombol' }), { k: 114, w: 'Nonaktifkan', w2: -0.05, nama: 'Nonaktifkan', tepi: 3 });
    await R.gulir(NA, -1, { k: 115, w: 0.3, ms: 700 });
    await R.klik(NA, { k: 115, w: 'Nonaktif.', nama: 'Nonaktif', muat: () => R.jeda(2500) });
    await R.sorot({ t: 'Aktifkan Kembali', naik: 'tombol' }, { k: 116, w: 'klik', w2: -0.05, nama: 'Aktifkan Kembali', tepi: 3 });
    await daftar(R); await R.diam({ k: 117, w: 0.1, label: 'Daftar Pelanggan' });
    await R.sorot(tambahBtn, { k: 118, w: 'pakai', w2: -0.05, nama: 'Tambah Pelanggan', tepi: 2 });
    await R.sorot(di(M, { css: 'a', t: 'Edit' }), { k: 119, w: 'lewat', w2: -0.05, nama: 'Edit', tepi: 3 });
    await R.sorot(lencana(M, 'Siska'), { k: 120, w: 'Admin', w2: -0.05, nama: 'Admin Handler', tepi: 4 });
    await R.sorot(tambahBtn, { k: 121, w: 'daftarkan', w2: 'Anda.', nama: 'Tambah Pelanggan', tepi: 2 });
  },
};
module.exports = s;
