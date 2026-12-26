/**
 * Langkah rekam A30 (patokan admin urus supplier), dijalankan reel.cjs. k = nomor kalimat, w = kata. Klik bertanda (*) menulis ke toko contoh dan
 * hanya dijalankan sekali, berurutan: s02b Admin Handler, s05b submit Gamis, s06b Tambahan stok, s11b DP 1, s13b Rok ready 6, s15b Gamis ready 10.
 * Tiruan: daftar pilihan `<select>`, galeri foto, WhatsApp (tidak pernah dibuka), jendela cetak, dan produk pembanding (A30-tiruan.cjs).
 */
const fs = require('fs'), path = require('path');
const siap = require('./A30-tiruan.cjs'), { ID, ALUNA } = siap;
const T = { tempat: true }, Y = 400, ASET = path.join(__dirname, 'aset/A30');
const tb = (t, n = -1) => ({ css: 'button,a', t: t instanceof RegExp ? t : new RegExp(`^${t}$`), n }), menu = (t) => ({ css: 'main a', t: new RegExp(`^${t}`) });
const chip = (t) => ({ css: 'main button', t: new RegExp(`^${t}( ?\\d+)?$`), n: 0 }), kp = (t) => ({ css: 'main *', t, n: -1, naik: 'kartu' }), dlm = (k, t, naik = 0) => ({ t, naik, dalam: kp(k) });
const lepas = (R) => R.page.evaluate(() => document.activeElement?.blur());
const keY = async (R, d, y) => { await (await R.el(d)).evaluate((e, y) => { const b = e.getBoundingClientRect(); scrollTo(0, scrollY + b.top + b.height / 2 - y); }, y); await R.tenang(); };
const so = (R, d, k, w, nama, tepi = 4, w2 = -0.05) => R.sorot(d, { k, w, nama, tepi, ...(w2 === null ? {} : { w2 }) });
const kl = (R, d, k, w, nama, muat, o = {}) => R.klik(d, { k, w, nama, ...(muat ? { muat } : {}), ...o });
const gu = (R, d, y, k, w = 0, ms = 550) => R.gulir(d, y, { k, w, ms });
const di = (R, k, w, label, tempat) => R.diam({ k, w, label, ...(tempat ? T : {}) });
const isi = async (R, d, v) => { await (await R.el(d)).evaluate((e) => { e.focus({ preventScroll: true }); e.select?.(); }); await R.page.keyboard.type(v); await R.jeda(200); };
const pilihSemua = (h) => h.evaluate((e) => { e.focus({ preventScroll: true }); e.select?.(); });
/** Klik kolom (isinya terblok) lalu ketik. */
const ketikDi = async (R, d, v, { k, w, w2, nama, per = 0.08 }) => { await R.klik(d, { k, w, nama, aksi: pilihSemua }); await R.ketik(v, { k, w: w2, per }); };
/** Bingkai pertama potongan ini = bingkai terakhir potongan sebelumnya, supaya sambungannya mulus. */
const sambung = async (R, n) => {
  await R.segmen(n); const A = process.env.REEL, l = String(+n - 1).padStart(2, '0'), f = path.join(A, l, 'reel.json'); if (!fs.existsSync(f)) return console.log(`  (belum ada potongan ${l})`);
  const x = JSON.parse(fs.readFileSync(f, 'utf8')).butir.filter((b) => b.gambar || b.bingkai).at(-1); fs.copyFileSync(path.join(A, l, x.gambar ?? x.bingkai.at(-1)), path.join(A, n, '001.png'));
};

/** Sisipkan butir kalimat `k` dari potongan lain (dipotret lebih dulu, sebelum datanya berubah). */
const sisip = (R, dari, ke, k) => {
  const A = process.env.REEL, B = JSON.parse(fs.readFileSync(path.join(A, dari, 'reel.json'), 'utf8')).butir.filter((b) => k.includes(b.k));
  for (const { no, ...b } of B) { const n = String(R.butir().length + 1).padStart(3, '0'), s = (f, g) => (fs.copyFileSync(path.join(A, dari, f), path.join(A, ke, g)), g); if (b.gambar) b.gambar = s(b.gambar, `${n}.png`); if (b.bingkai) b.bingkai = b.bingkai.map((f, i) => s(f, `${n}-${String(i + 1).padStart(3, '0')}.png`)); R.tambah(b); }
};

// Daftar pilihan HP digambar sendiri (daftar bawaan tidak ikut terpotret).
const opsi = (t) => ({ css: '#pilihan li', t: new RegExp(`^${t}`) });
const gambarPilihan = (s, pola) => {
  document.getElementById('pilihan')?.remove(); const e = document.createElement('div'), re = new RegExp(pola); e.id = 'pilihan'; window.__sel = s;
  e.innerHTML = `<style>#pilihan{position:fixed;inset:0;z-index:2147483647;background:rgba(0,0,0,.52);display:flex;align-items:center;justify-content:center;font-family:Inter,Roboto,sans-serif}#pilihan ul{list-style:none;margin:0;padding:10px 0;width:330px;background:#fff;border-radius:20px;color:#222126}
    #pilihan li{display:flex;align-items:center;gap:12px;padding:13px 20px;font-size:15px;line-height:1.35}#pilihan li i{flex:none;width:18px;height:18px;border-radius:50%;border:2px solid #777;box-sizing:border-box}#pilihan li.ya i{border:6px solid #2F5BB7}</style><ul></ul>`;
  const ul = e.querySelector('ul');
  for (const o of s.options) { const t = o.textContent.trim(); if (!re.test(t)) continue; const li = document.createElement('li'); li.className = o.selected ? 'ya' : ''; li.dataset.v = o.value; li.innerHTML = '<i></i><span></span>'; li.querySelector('span').textContent = t; ul.appendChild(li); }
  document.body.appendChild(e);
};
const bukaPilihan = (R, d, k, w, nama, pola = '.') => R.klik(d, { k, w, nama, muat: { css: '#pilihan li' }, aksi: (h) => h.evaluate(new Function('s', 'pola', `(${gambarPilihan})(s, pola)`), pola) });
const pilih = (R, t, k, w, nama) => R.klik(opsi(t), { k, w, nama, gerak: 'lebur', aksi: async (h) => { await h.evaluate((li) => { const s = window.__sel, v = li.dataset.v; document.getElementById('pilihan').remove(); Object.getOwnPropertyDescriptor(HTMLSelectElement.prototype, 'value').set.call(s, v); s.dispatchEvent(new Event('change', { bubbles: true })); }); await R.jeda(300); } });

// WhatsApp digambar sendiri: daftar kontak, lalu isi pesan buatan aplikasi yang belum dikirim.
const lapis = (R, html) => R.page.evaluate((h) => { document.getElementById('lapis')?.remove(); if (!h) return; const d = document.createElement('div'); d.id = 'lapis'; d.style.cssText = 'position:fixed;inset:0;z-index:2147483600;font-family:Inter,Roboto,sans-serif;color:#222126'; d.innerHTML = h; document.body.appendChild(d); }, html);
const e0 = (x) => x.replace(/[&<>]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' })[c]).replace(/\*([^*\n]+)\*/g, '<b>$1</b>').trim();
const bulat = (n, w) => `<span style="flex:none;width:42px;height:42px;border-radius:50%;background:${w};color:#fff;display:grid;place-items:center;font-weight:700;font-size:16px">${n[0]}</span>`;
const kontak = (R) => lapis(R, `<div style="position:absolute;inset:0;background:#fff"></div><div style="position:absolute;left:0;right:0;top:0;height:92px;background:#fff;display:flex;align-items:flex-end;padding:0 18px 16px;border-bottom:1px solid #e5e5e8;font-size:18px;font-weight:700">Kirim ke…</div><div style="position:absolute;left:0;right:0;top:132px">${[['Supplier Aluna', '#27228F'], ['Konveksi Bu Tini', '#0F766E'], ['Dewi Gudang', '#9A3412'], ['Siska Admin', '#6D28D9']].map(([n, w], i) => `<div id="kontak${i}" style="display:flex;align-items:center;gap:14px;padding:13px 18px;font-size:16px;font-weight:600">${bulat(n, w)}<span>${n}</span></div>`).join('')}</div>`);
const chat = async (R, nama = 'Supplier Aluna', warna = '#27228F') => { const p = new URL(await R.page.evaluate(() => window.__wa || localStorage.getItem('a30wa'))).searchParams.get('text'), n = p.length > 420 ? 12.5 : 14;
  await lapis(R, `<div style="position:absolute;inset:0;background:#ECE7DF"></div><div id="kepala" style="position:absolute;left:0;right:0;top:0;height:96px;background:#fff;display:flex;align-items:flex-end;padding:0 18px 10px;gap:12px;box-sizing:border-box;box-shadow:0 1px 2px rgba(0,0,0,.12)"><span id="balik" style="font-size:22px;padding:6px 4px 10px 0">←</span>${bulat(nama, warna)}<b id="nama" style="font-size:17px;padding-bottom:10px">${nama}</b></div><div id="gelembung" style="position:absolute;right:12px;top:150px;width:300px;box-sizing:border-box;background:#D9F5CF;border-radius:14px 4px 14px 14px;padding:12px 14px;font-size:${n}px;line-height:1.42;color:#222126;white-space:pre-wrap">${e0(p)}</div>`); };

// Halaman
const CEN = (t) => ({ css: 'input[type=checkbox],[role=checkbox]', dalam: kp(t) }), JUDUL = (t) => ({ css: 'h1', t });
const po = async (R, sub = 'closed', saya = true) => { await R.buka(`/admin/preorder?tab=po&sub=${sub}`); await R.jeda(900); const d = tb(saya ? 'Merek Saya' : 'Semua Merek'); if (await R.el(d, 1500).catch(() => null)) await R.ketuk(d); await R.jeda(700); };
const produksi = async (R, sub = 'dalam-produksi', nama = 'Tunik Aluna') => { await R.buka(`/admin/preorder?tab=produksi&sub=${sub}`); await R.el(tb('Semua Merek'), 20000); await R.jeda(600); await R.ketuk(tb('Merek Saya')); await R.el({ css: 'main *', t: nama, n: -1 }, 20000); await R.jeda(700); };
const detailPo = async (R, id) => { await R.buka(`/admin/orders/po/${id}`); await R.el(/^Rekap Per Varian$/, 20000); await R.el({ t: 'Pilih Semua Varian' }, 20000); await R.jeda(700); };
const buka = async (R, u, d) => { await R.buka(u); if (d) await R.el(d, 25000); await R.jeda(900); };
const prod = async (R, id, d, y = 300) => { await buka(R, `/admin/orders/produksi/${id}`, 'Rekap Varian'); if (d) await keY(R, d, y); };
const VAR = (v, naik = 1) => ({ css: `main [aria-label="Pilih varian ${v}"]`, naik }), TAMBAH = { css: 'main *', t: 'Tambahan stok', n: -1, naik: 'kartu' }, ATUR = { css: 'main button', t: /^Atur$/ };
const TOTAL = (t) => ({ css: 'main div', t: new RegExp(`^${t}.*Rp [\\d.]+$`), n: -1 }), laci = (t) => ({ t, naik: 'tombol' }), PT = '/admin/pusat-tindakan';
const modalIsi = (n) => ({ css: '.fixed input:not([type=checkbox])', n });
const adaTeks = (R, re, ada = true, ms = 30000) => R.page.waitForFunction(([s, a]) => new RegExp(s).test(document.body.innerText) === a, [re.source, ada], { timeout: ms });

const ISI = { css: 'main input[placeholder="0"]', n: 0 }, DANA = { css: 'main select', n: 0 }, BUKTI = { t: /^Lampirkan bukti transfer/, naik: 'tombol' };
/** Galeri foto HP (tiruan), lalu berkasnya dipasang ke kolom unggah. */
const lampirkan = async (R, d, foto, o1, o2) => {
  const b64 = fs.readFileSync(path.join(ASET, foto)).toString('base64');
  await R.klik(d, { ...o1, muat: { css: '#foto' }, aksi: () => R.page.evaluate((b) => { const d = document.createElement('div'); d.id = 'galeri'; d.style.cssText = 'position:fixed;inset:0;z-index:2147483647;background:#fff;font-family:Inter,sans-serif;color:#222126';
    d.innerHTML = `<div style="height:92px;display:flex;align-items:flex-end;padding:0 18px 14px;border-bottom:1px solid #e5e5e8;font-size:18px;font-weight:700">Pilih file</div><div style="display:grid;grid-template-columns:repeat(3,1fr);gap:4px;padding:120px 4px 4px"><img id="foto" src="data:image/png;base64,${b}" style="width:100%;aspect-ratio:1;object-fit:cover;object-position:50% 40%">${'<span style="aspect-ratio:1;background:#eceaf0"></span>'.repeat(8)}</div>`; document.body.appendChild(d); }, b64) });
  await R.klik({ css: '#foto' }, { ...o2, nama: 'foto bukti', gerak: 'lebur', aksi: async () => { await R.page.evaluate(() => document.getElementById('galeri').remove()); const p = R.page.waitForEvent('filechooser'); await (await R.el(d)).tap(); await (await p).setFiles([path.join(ASET, foto)]); await R.jeda(900); } });
};
const BIAYA = { t: /^Biaya Produksi \(Internal\)$/ }, MODE = (t) => ({ css: 'main button', t });
// Label dari tombol Barcode, dibuka di jendela cetak tiruan.
const tutupCetak = { css: '[data-tutup]' }, bukaCetak = async (R) => { await R.el(tutupCetak, 15000); await R.jeda(1800); };
const kotakCetak = (R, sel, tepi = 4, n = 0) => R.page.evaluate(([sel, tepi, n]) => { const f = document.querySelector('#cetak iframe'), b = f.getBoundingClientRect(), sk = +f.dataset.skala, e = [...f.contentDocument.querySelectorAll(sel)].at(n).getBoundingClientRect(), r = (v) => Math.round(v * 100) / 100; return { x: r(b.left + e.left * sk - tepi), y: r(b.top + e.top * sk - tepi), w: r(e.width * sk + 2 * tepi), h: r(e.height * sk + 2 * tepi) }; }, [sel, tepi, n]);
const soCetak = async (R, sel, k, w, nama, o = {}) => R.tambah({ jenis: 'sorot', label: nama, k, w, w2: o.w2 ?? -0.05, kotak: await kotakCetak(R, sel, o.tepi ?? 3, o.n ?? 0) });
const labelPO = async (R, id, jenis = 'Cetak Semua') => { await prod(R, id); await R.ketuk(tb('Barcode')); await R.jeda(900); await R.ketuk({ css: '.fixed label', t: new RegExp(`^${jenis}`) }); await R.ketuk({ css: '.fixed button', t: /^Cetak \d+ Label/ }); await bukaCetak(R); };

const CARI = { css: 'main input[placeholder*=Cari]', n: 0 }, stok = async (R, q = 'Gamis Aluna') => { await buka(R, '/admin/stok', CARI); if (q) { await isi(R, CARI, q); await R.jeda(2500); await lepas(R); } await keY(R, CARI, 345); };
const SUDAH = { hitung: { ready_sebagian: [2, 16, 0] } }; // sesudah Gamis Aluna ditandai ready sebagian
const HIJAU = { css: '.fixed *', t: /^Dibagikan ke pemesan/, n: -1, naik: 1 }, SISA15 = { css: '.fixed *', t: /^Termasuk \d+ pcs/, n: -1 };

module.exports = {
  lihat: async (R) => { await siap(R, JSON.parse(process.env.O || '{}')); for (const x of process.env.LIHAT.split(' ')) { const i = x.indexOf('='); await R.buka(x.slice(i + 1)); await R.jeda(1500); if (process.env.KODE) await new Function('R', 'tb', 'isi', `return (async()=>{${process.env.KODE}})()`)(R, tb, isi); await R.foto(`lihat-${x.slice(0, i)}`); await R.teks(+(process.env.N || 700), process.env.SEL || 'main'); } },
  // 2. Pegang merek Anda dulu; s02b (*) menyimpan Admin Handler.
  s02: async (R) => {
    await siap(R); await buka(R, '/admin/account', menu('Dashboard')); await R.buka('/admin/preorder?tab=po&sub=closed'); await R.el(kp('Gamis Aluna')); await R.jeda(800); await R.segmen('02');
    await so(R, [kp('Outer Aluna'), kp('Gamis Aluna')], 13, 'satu#2', 'satu merek', 0); await so(R, dlm('Gamis Aluna', 'Aluna Daily'), 14, 'siapa', 'siapa yang mengurus', 5);
    await kl(R, R.nav('Akun'), 15, 'Akun,', 'Akun', async () => { await R.el(menu('Dashboard'), 20000); await R.jeda(900); });
    await gu(R, menu('Daftar Merek'), Y, 15, 'Akun,', 380);
    await kl(R, menu('Daftar Merek'), 15, 'Merek,', 'Daftar Merek', async () => { await R.el(/^\d+ data/, 20000); await R.jeda(900); });
    await kl(R, { css: 'a[aria-label="Edit merek Aluna Daily"]' }, 15, 'Aluna', 'Aluna Daily', async () => { await R.el({ css: 'main select' }, 20000); await R.jeda(800); });
    await bukaPilihan(R, { css: 'main select' }, 16, 'Handler,', 'Admin Handler', '^(Tanpa|admin|Maya|Dewi|Siska)'); await pilih(R, 'Maya', 16, 'nama', 'Maya');
  },
  s02b: async (R) => { // (*)
    await siap(R, { tulis: true }); await R.segmen('02', true); await kl(R, tb('Simpan'), 16, 'Simpan.', 'Simpan', async () => { await R.jeda(2500); console.log(R.page.url()); });
  },
  s02c: async (R) => {
    await siap(R); await R.segmen('02', true); const H = { css: 'main select', naik: 1 };
    await so(R, H, 17, 'admin', 'Admin Handler', 4); await so(R, H, 18, 'dipegang', 'sudah dipegang', 4);
    await R.page.evaluate(() => { for (const k of Object.keys(localStorage)) if (/scope|merek|brand/i.test(k)) console.log(k); });
    await kl(R, R.nav('PreOrder'), 19, 'PreOrder,', 'PreOrder', async () => { await R.el(tb('Merek Saya'), 20000); await R.jeda(1800); });
    await kl(R, tb('Merek Saya'), 19, 'Merek', 'Merek Saya', async () => { await R.jeda(1200); });
    await so(R, [kp('Rok Plisket Aluna'), kp('Tunik Kancing Aluna')], 20, 'produk', 'produk merek Anda', 0);
    await kl(R, tb('Semua Merek'), 21, 'Semua', 'Semua Merek', async () => { await R.el(kp('Gamis Nayra')); await R.jeda(900); });
  },
  // 3. Belum disetor ada di Closed PO.
  s03: async (R) => {
    await siap(R, { sebagian: true }); await po(R, 'open', false); await sambung(R, '03');
    await kl(R, tb('Closed PO'), 22, 'Closed', 'Closed PO', async () => { await R.el(kp('Outer Aluna'), 20000); await R.jeda(900); });
    await so(R, kp('Gamis Aluna'), 23, 'produknya', 'masih di Closed PO', 0);
    await so(R, tb('Tutup PO terlama'), 24, 'paling', 'yang ditutup paling lama', 3, 'atas.'); await so(R, kp('Blouse Kirana'), 24, 'Kerjakan', 'kerjakan itu dulu', 0);
    const C = { css: 'main input[placeholder^="Cari nama produk"]' };
    await kl(R, C, 25, 'Ketik', 'kolom pencarian', null, { aksi: pilihSemua }); await R.ketik('aluna', { k: 25, w: 'nama', per: 0.1 }); await R.jeda(500);
    await so(R, dlm('Outer Aluna', /pcs belum disubmit$/), 26, 'pcs', 'pcs belum disubmit', 5);
  },
  // 4. Kirim pesanan dari Closed PO.
  s04: async (R) => {
    await siap(R); await po(R); await sambung(R, '04'); await di(R, 27, 0.02, 'Closed PO', true);
    await so(R, dlm('Gamis Aluna', /pcs · 3 pembeli$/), 27, '20', '20 pcs', 5, 'pcs.');
    await kl(R, kp('Gamis Aluna'), 27, 'Klik', 'Gamis Aluna', async () => { await R.el({ t: 'Pilih Semua Varian' }, 20000); await R.jeda(1200); }, { aksi: async () => (await R.el({ css: 'main *', t: 'Gamis Aluna', n: -1 })).tap() });
    await gu(R, { t: 'Navy / L', css: 'main *', n: -1 }, 560, 28, 0, 700).catch(async (e) => { console.log(e.message); await gu(R, { t: 'Navy', css: 'main *', n: 0 }, 420, 28, 0, 700); });
    await so(R, [{ css: 'main *', t: 'Hitam', n: 0, naik: 'kartu' }, { css: 'main *', t: 'Navy', n: 0, naik: 'kartu' }], 28, 'jumlah', 'jumlah tiap warna dan ukuran', 0);
    await gu(R, tb('Salin & Kirim WA'), Y, 29, 0, 450);
    await kl(R, tb('Salin & Kirim WA'), 29, 'Salin', 'Salin & Kirim WA', async () => { await R.jeda(1800); console.log('WA', await R.page.evaluate(() => { if (window.__wa) localStorage.setItem('a30wa', window.__wa); return decodeURIComponent(window.__wa || '-'); })); await kontak(R); });
    await kl(R, { css: '#kontak0' }, 29, 'kontak', 'kontak supplier', async () => { await chat(R); });
    await so(R, { css: '#gelembung' }, 30, 'jumlah', 'isi pesannya', 0);
    await lapis(R, ''); await R.page.evaluate(() => scrollTo(0, scrollY)); await di(R, 31, 0.02, 'Detail PO');
    await so(R, tb('Download PDF'), 31, 'Download', 'Download PDF', 3);
  },
  // 5. Sudah setor? Submit ke Produksi; s05b (*) submit Gamis Aluna 20 pcs.
  s05: async (R) => {
    await siap(R); await po(R); await detailPo(R, ID.gamis); await sambung(R, '05'); await R.gulir(0, 0, { k: 32, w: 0, ms: 500 });
    await so(R, { t: 'CLOSED PO' }, 32, 'Masih', 'masih Closed PO', 4);
    await po(R); await di(R, 33, 0.02, 'Closed PO'); await so(R, tb('Closed PO'), 33, 'Closed', 'Closed PO', 3, 'PO,');
    await kl(R, CEN('Gamis Aluna'), 33, 'centang', 'centang Gamis Aluna');
    await kl(R, tb(/^Submit ke Produksi/), 34, 'Submit', 'Submit ke Produksi', async () => { await R.el(tb(/^Submit 1 Produk/)); await R.jeda(600); });
    await so(R, { css: '.fixed *', t: /20 pcs/, n: -1 }, 34, 'cek', 'cek jumlahnya', 5, 'jumlahnya,');
  },
  s05b: async (R) => { // (*)
    await siap(R, { tulis: true }); await R.segmen('05', true); await kl(R, tb(/^Submit 1 Produk/), 34, 'Submit#2', 'Submit 1 Produk', async () => { await R.jeda(5000); });
  },
  s05c: async (R) => {
    await siap(R); await R.segmen('05', true); await R.potong(R.butir().filter((b) => b.k <= 34 || !b.k).length + 1);
    await po(R, 'closed', false); await di(R, 35, 0.02, 'Closed PO'); await kl(R, { css: 'main label, main button', t: /^Pilih Semua/ }, 35, 'Centang', 'Pilih Semua');
    await so(R, tb(/^Submit ke Produksi/), 35, 'submit', 'submit sekali', 3);
    await produksi(R, 'dalam-produksi', 'Gamis Aluna'); await di(R, 36, 0.02, 'Produksi'); await so(R, kp('Gamis Aluna'), 36, 'pindah', 'Gamis Aluna di Produksi', 0);
    await so(R, dlm('Gamis Aluna', /^Submit: /), 37, 'hari', 'tanggal submit', 5);
    await po(R); await di(R, 38, 0.02, 'Closed PO'); await so(R, kp('Outer Aluna'), 38, 'yang', 'yang belum disetor', 0); await so(R, tb('Closed PO'), 39, 'admin', 'admin lain melihat Closed PO', 3);
  },
  // 6. Tambahan stok: jatah toko; s06b (*) menyimpan Hitam L 5 pcs.
  s06: async (R) => {
    await siap(R); await produksi(R, 'dalam-produksi', 'Gamis Aluna'); await sambung(R, '06'); await di(R, 40, 0.02, 'Produksi', true);
    await prod(R, ID.gamis, TAMBAH, 330); await di(R, 41, 0.02, 'Detail Produksi'); await so(R, TAMBAH, 41, 'Tambahan', 'Tambahan stok', 0); await so(R, VAR('Hitam / L'), 42, 'Hitam', 'Hitam L 8 pcs', 7);
    await produksi(R, 'dalam-produksi', 'Gamis Aluna'); await di(R, 43, 0.02, 'Produksi');
    await kl(R, kp('Gamis Aluna'), 43, 'Gamis', 'Gamis Aluna', async () => { await R.el('Rekap Varian', 20000); await R.jeda(1200); }, { aksi: async () => (await R.el({ css: 'main *', t: 'Gamis Aluna', n: -1 })).tap() });
    await gu(R, TAMBAH, 330, 44, 0, 800); await kl(R, ATUR, 44, 'Atur.', 'Atur', async () => { await R.el(modalIsi(1)); await R.jeda(700); });
    await ketikDi(R, modalIsi(1), '5', { k: 45, w: 'Isi', w2: '5', nama: 'Hitam L' });
  },
  s06b: async (R) => { // (*)
    await siap(R, { tulis: true }); await R.segmen('06', true); await kl(R, tb('Simpan Tambahan'), 45, 'Simpan', 'Simpan Tambahan', async () => { await R.jeda(3500); });
  },
  s06c: async (R) => {
    await siap(R); await R.segmen('06', true); await R.potong(R.butir().filter((b) => b.k <= 45 || !b.k).length + 1);
    await prod(R, ID.gamis, TAMBAH, 330); await di(R, 46, 0.02, 'Detail Produksi'); await so(R, VAR('Hitam / L'), 46, 'Hitam', 'Hitam L 13 pcs', 7);
    await gu(R, tb('Salin & Kirim WA'), Y, 47, 0, 450);
    await kl(R, tb('Salin & Kirim WA'), 47, 'Salin', 'Salin & Kirim WA', async () => { await R.jeda(1800); await chat(R); }); await so(R, { css: '#gelembung' }, 47, 'supaya', 'pesan baru', 0);
    await detailPo(R, ID.outer); await R.page.evaluate(() => scrollTo(0, 0)); await keY(R, { t: 'Pilih Semua Varian' }, 420); await di(R, 48, 0.02, 'Detail PO');
    await kl(R, { css: '[aria-label="Pilih atau lepas semua varian"]' }, 48, 'awal,', 'Pilih Semua Varian'); await kl(R, tb(/^Submit ke Produksi/), 48, 'submit', 'Submit ke Produksi', async () => { await R.el(modalIsi(1)); await R.jeda(700); });
    await ketikDi(R, modalIsi(1), '6', { k: 49, w: 'naikkan', w2: 'jumlah', nama: 'jumlah varian' });
    await prod(R, ID.gamis, TAMBAH, 330); await di(R, 50, 0.02, 'Detail Produksi'); await so(R, TAMBAH, 50, 'Tambahan', 'Tambahan stok', 0);
    await keY(R, 'Biaya Produksi (Internal)', 200); await di(R, 51, 0.02, 'Biaya Produksi'); await so(R, TOTAL('Total Produksi \\(HPP\\)'), 51, 'dihitung', 'Total Produksi', 4);
    await keY(R, TAMBAH, 330); await di(R, 52, 0.02, 'Detail Produksi'); await so(R, VAR('Hitam / L'), 52, 'Hitam', 'Hitam L', 7);
  },
  // 7. Yang terlewat ada di Pusat Tindakan.
  s07: async (R) => {
    await siap(R); await buka(R, PT, 'Perlu ditindak'); await R.ketuk(tb('Semua', 0)); await R.jeda(800); await buka(R, '/admin/account', menu('Pusat Tindakan')); await sambung(R, '07'); await di(R, 53, 0.02, 'Akun', true);
    await kl(R, menu('Pusat Tindakan'), 53, 'Pusat', 'Pusat Tindakan', async () => { await R.el('Perlu ditindak', 20000); await R.jeda(1500); });
    const M = { css: 'main a', t: /^PO Menunggu Produksi/ }; await gu(R, M, 430, 54, 0, 800); await so(R, { css: 'main *', t: /^Produksi (&|dan) Stok$/, n: -1 }, 54, 'Produksi', 'Produksi & Stok', 5, 'Stok,');
    await kl(R, M, 54, 'klik', 'PO Menunggu Produksi', async () => { await R.el(/Outer Aluna/i, 20000); await R.jeda(900); });
    await kl(R, tb('Orderan Saya'), 55, 'Orderan', 'Orderan Saya', async () => { await R.jeda(1500); });
    await so(R, { css: 'main *', t: /^3 pesanan dari 3 pelanggan, 8 pcs/, n: -1, naik: 'kartu' }, 56, 'Outer', 'Outer Aluna', 0);
    await kl(R, tb('Submit ke Produksi di Detail PO'), 57, 'Submit', 'Submit ke Produksi di Detail PO', async () => { await R.el({ t: 'Pilih Semua Varian' }, 20000); await R.jeda(1200); });
    await gu(R, tb('Salin & Kirim WA'), Y, 58, 0, 450); await so(R, tb('Salin & Kirim WA'), 58, 'dikirim', 'sudah dikirim ke supplier', 3);
  },
  s07b: async (R) => {
    await siap(R, { lewat: true, besok: true }); await R.segmen('07', true); await R.potong(R.butir().filter((b) => b.k <= 58 || !b.k).length + 1);
    await buka(R, `${PT}/po-menunggu-produksi?cakupan=saya`, /Outer Aluna/); await di(R, 59, 0.02, 'PO Menunggu Produksi'); await so(R, tb(/^Lewat jadwal tutup/), 59, 'Lewat', 'Lewat jadwal tutup', 3);
    await buka(R, PT, 'Perlu ditindak'); const H = { css: 'main a', t: /^Closed PO Hari Ini/ }; await keY(R, H, 430); await di(R, 60, 0.02, 'Pusat Tindakan');
    await kl(R, H, 60, 'Closed', 'Closed PO Hari Ini', async () => { await R.el(tb(/^Besok/), 20000); await R.jeda(900); }); await kl(R, tb(/^Besok/), 60, 'Besok.', 'Besok', async () => { await R.jeda(1200); });
    await so(R, [/^3 reseller · 11 pcs/, /^3 reseller · 7 pcs/].map((t) => ({ css: 'main *', t, n: -1, naik: 'kartu' })), 61, 'daftar', 'PO yang tutup besok', 0);
  },
  // 8. Yang sudah disetor ada di Produksi; estimasinya hanya diisi, tidak disimpan.
  s08: async (R) => {
    await siap(R, { besok: true }); await buka(R, `${PT}/closed-po-hari-ini?cakupan=saya`, tb(/^Besok/)); await sambung(R, '08');
    await kl(R, R.nav('PreOrder'), 62, 'PreOrder,', 'PreOrder', async () => { await R.el(tb('Produksi'), 20000); await R.jeda(1500); });
    await kl(R, tb('Produksi'), 62, 'Produksi.', 'Produksi', async () => { await R.el(kp('Gamis Aluna'), 20000); await R.jeda(900); });
    await so(R, tb('Dalam Produksi'), 63, 'Dalam', 'Dalam Produksi', 3); await so(R, [dlm('Rok Aluna', /^Submit: /), dlm('Rok Aluna', /^Estimasi Ready: /)], 64, 'tanggal', 'tanggal submit dan Estimasi Ready', 5);
    await so(R, dlm('Rok Aluna', /^Estimasi Ready: /), 65, 'Estimasi', 'Estimasi Ready', 5); await so(R, dlm('Gamis Aluna', /^Estimasi Ready: /), 66, 'kosong?', 'masih kosong', 5, 'supplier,');
    await kl(R, kp('Gamis Aluna'), 66, 'buka', 'Gamis Aluna', async () => { await R.el('Rekap Varian', 20000); await R.jeda(1200); }, { aksi: async () => (await R.el({ css: 'main *', t: 'Gamis Aluna', n: -1 })).tap() });
    await kl(R, tb('Edit'), 66, 'Edit.', 'Edit', async () => { await R.el({ css: 'main select' }, 25000); await R.jeda(3500); });
    const P = (n) => ({ css: 'main select', n }); await gu(R, P(0), Y, 67, 0, 700); await bukaPilihan(R, P(0), 67, 'pilih', 'periode', '^(Awal|Tengah|Akhir)'); await pilih(R, 'Akhir', 67, 'Akhir,', 'Akhir');
    await R.page.selectOption('main select >> nth=1', { label: 'Januari' }).catch((e) => console.log(e.message)); await R.page.selectOption('main select >> nth=2', { label: '2027' }).catch((e) => console.log(e.message)); await lepas(R); await R.jeda(500);
    await R.diam({ k: 67, w: 'bulan', label: 'bulan dan tahun', tempat: true }); await so(R, [P(1), P(2)], 67, 'bulan', 'bulan dan tahun', 4);
    await bukaPilihan(R, P(0), 68, 'Awal', 'periode', '^(Awal|Tengah|Akhir)'); await so(R, [opsi('Awal'), opsi('Tengah')], 68, 'sampai', 'Awal dan Tengah', 0); await so(R, opsi('Akhir'), 69, 'Akhir,', 'Akhir', 0);
  },
  // 9. Cetak label untuk konveksi sebelum barangnya datang.
  s09: async (R) => {
    await siap(R); await labelPO(R, ID.gamis); await sambung(R, '09'); await di(R, 70, 0.02, 'label barang PO', true); await soCetak(R, '.labels', 70, 'labelnya', 'label barang'); await soCetak(R, '.label', 71, 'menempel', 'label ditempel ke barang');
    await produksi(R, 'dalam-produksi', 'Gamis Aluna'); await di(R, 72, 0.02, 'Produksi');
    await kl(R, kp('Gamis Aluna'), 72, 'Gamis', 'Gamis Aluna', async () => { await R.el('Rekap Varian', 20000); await R.jeda(1200); }, { aksi: async () => (await R.el({ css: 'main *', t: 'Gamis Aluna', n: -1 })).tap() });
    await kl(R, tb('Barcode'), 72, 'Barcode.', 'Barcode', async () => { await R.el({ css: '.fixed button', t: /^Cetak \d+ Label/ }, 15000); await R.jeda(900); });
    const L = (t) => ({ css: '.fixed label', t: new RegExp(`^${t}`) }); await kl(R, L('Cetak Semua'), 73, 'Cetak', 'Cetak Semua'); await so(R, { css: '.fixed *', t: /^20 label$/, n: -1, naik: 1 }, 74, 'Satu', '20 label', 4);
    await kl(R, L('A4 tiga kolom'), 75, 'template', 'template kertas'); await (await R.el({ css: '.fixed button', t: /^Cetak \d+ Label/ })).evaluate((e) => e.scrollIntoView({ block: 'end' })); await R.jeda(400); await di(R, 75, 'lalu', 'tombol cetak', true); await kl(R, { css: '.fixed button', t: /^Cetak \d+ Label/ }, 75, 'Cetak', 'Cetak 20 Label', async () => { await bukaCetak(R); });
    await R.page.evaluate(() => __besarkan(2.2)); await R.jeda(500); await di(R, 76, 0.02, 'label diperbesar'); await soCetak(R, '.l-variant', 76, 'warna,', 'warna dan ukuran', { w2: 'nama' }); await soCetak(R, '.l-reseller', 76, 'nama', 'nama pelanggan dan admin');
    await soCetak(R, '.l-admin', 77, 'admin', 'nama admin'); await R.page.evaluate(() => __besarkan(1)); await R.jeda(500); await di(R, 78, 0.02, 'semua label'); await soCetak(R, '.labels', 78, 'labelnya', 'semua label');
    await R.page.evaluate(() => __besarkan(2.2)); await R.jeda(500); await di(R, 79, 0.02, 'label diperbesar'); await soCetak(R, '.l-reseller-name', 79, 'pelanggan.', 'nama pelanggan'); await R.page.evaluate(() => __besarkan(1)); await R.jeda(500); await di(R, 80, 0.02, 'semua label'); await soCetak(R, '.labels', 80, 'barangnya', 'tinggal dibagi');
    await prod(R, ID.gamis); await di(R, 81, 0.02, 'Detail Produksi'); await so(R, tb('Barcode'), 81, 'Cetak', 'Barcode', 3);
  },
  // 10. Dua pilihan Biaya Produksi; s10b = Produksi Sendiri (tiruan), s10c = pindah pilihan (tidak dijalankan) dan setelan (hanya dilihat).
  s10: async (R) => {
    await siap(R); await produksi(R, 'dalam-produksi', 'Tunik Aluna'); await keY(R, kp('Tunik Aluna'), 480); await sambung(R, '10'); await di(R, 82, 0.02, 'Produksi', true);
    await kl(R, kp('Tunik Aluna'), 82, 'Tunik', 'Tunik Aluna', async () => { await R.el('Rekap Varian', 20000); await R.jeda(1200); }, { aksi: async () => (await R.el({ css: 'main *', t: 'Tunik Aluna', n: -1 })).tap() });
    await gu(R, BIAYA, 200, 82, 'turun', 800); await so(R, BIAYA, 82, 'Biaya', 'Biaya Produksi', 5); await so(R, [MODE('Belanja Supplier'), MODE('Produksi Sendiri')], 83, 'dua', 'dua pilihan', 4); await so(R, MODE('Belanja Supplier'), 84, 'Belanja', 'Belanja Supplier', 4);
    await so(R, [laci('DP 1'), laci('DP 2'), laci('DP 3')], 85, 'DP', 'DP', 3, 'lalu'); await so(R, laci('Pelunasan'), 85, 'lalu', 'Pelunasan', 3); await so(R, MODE('Belanja Supplier'), 86, 'pilihan', 'Belanja Supplier', 4); await so(R, MODE('Belanja Supplier'), 87, 'pakai', 'Belanja Supplier', 4);
    await so(R, MODE('Produksi Sendiri'), 88, 'Produksi', 'Produksi Sendiri', 4);
  },
  s10b: async (R) => {
    await siap(R, { sendiri: 'produksi' }); await R.segmen('10', true); await R.potong(R.butir().filter((b) => b.k <= 88 || !b.k).length + 1); await prod(R, ID.tunik, BIAYA, 200);
    await di(R, 89, 0.02, 'Produksi Sendiri'); await so(R, [laci('Bahan Baku'), laci('Ongkir')], 89, 'Kolomnya', 'kolom Produksi Sendiri', 3); await so(R, laci('Bahan Baku'), 90, 'Bahan', 'Bahan Baku', 3, 'Kancing'); await so(R, laci('Aksesoris'), 90, 'Kancing', 'Aksesoris', 3);
    await so(R, laci('Produksi'), 91, 'jahit', 'Produksi', 3); await so(R, tb('Hitung HPP'), 92, 'klik', 'Hitung HPP', 4); await so(R, { t: /^HPP \/ pcs$/, naik: 2 }, 93, 'modal', 'HPP per pcs', 5);
  },
  s10c: async (R) => {
    await siap(R); await R.segmen('10', true); await R.potong(R.butir().filter((b) => b.k <= 93 || !b.k).length + 1); await prod(R, ID.tunik, BIAYA, 200); await di(R, 94, 0.02, 'Belanja Supplier');
    const YA = { css: 'button', t: /^Ya, pindah/ }; await kl(R, MODE('Produksi Sendiri'), 94, 'pilihannya,', 'Produksi Sendiri', async () => { await R.el(YA, 8000); await R.jeda(600); }); await so(R, YA, 94, 'Ya,', 'Ya, pindah', 4);
    await so(R, { t: 'Tunik Aluna', n: 0 }, 95, 'produk', 'hanya produk ini', 5); await R.ketuk({ css: 'main button', t: 'Batal' }); await R.jeda(600); await di(R, 96, 0.02, 'Belanja Supplier');
    await kl(R, { css: 'main a', t: 'Ubah default toko' }, 96, 'Atur', 'Ubah default toko', async () => { await R.jeda(3500); }); await so(R, [{ css: 'main *', t: 'Belanja Supplier', n: 0, naik: 'kartu' }, { css: 'main *', t: 'Produksi Sendiri', n: 0, naik: 'kartu' }], 96, 'Setelan', 'Setelan Biaya Produksi', 0);
  },
  // 11. DP pertama Tunik Aluna; s11b (*) menyimpan Rp300.000 dari BCA.
  s11: async (R) => {
    await siap(R); await prod(R, ID.tunik, BIAYA, 200); await sambung(R, '11'); await di(R, 97, 0.02, 'Detail Produksi', true); await so(R, MODE('Belanja Supplier'), 97, 'Belanja', 'Belanja Supplier', 4); await gu(R, laci('DP 1'), 420, 98, 0, 400);
    await kl(R, laci('DP 1'), 98, 'klik', 'DP 1', async () => { await R.el(ISI); await R.jeda(500); }); await ketikDi(R, ISI, '300000', { k: 98, w: 'isi', w2: 'Rp300.000.', nama: 'nominal', per: 0.06 }); await lepas(R);
    await gu(R, DANA, 440, 99, 0, 350); await bukaPilihan(R, DANA, 99, 'Sumber', 'Sumber Dana'); await pilih(R, 'BCA', 99, 'Dana,', 'BCA');
    await lampirkan(R, BUKTI, 'bukti-dp1.png', { k: 99, w: 'lampirkan', nama: 'Lampirkan bukti transfer' }, { k: 99, w: 'transfernya,' });
  },
  s11b: async (R) => { // (*)
    await siap(R, { tulis: true }); await R.segmen('11', true);
    await kl(R, tb('Simpan DP 1'), 99, 'Simpan', 'Simpan DP 1', async () => { await R.el({ t: /^Rp 540\.000$/ }, 30000); await R.jeda(900); });
  },
  s11c: async (R) => {
    await siap(R); await R.segmen('11', true); await R.potong(R.butir().filter((b) => b.k <= 99 || !b.k).length + 1); await prod(R, ID.tunik, BIAYA, 200); await di(R, 100, 0.02, 'Detail Produksi');
    await so(R, TOTAL('Total Produksi \\(HPP\\)'), 100, 'Tadinya', 'Total Produksi Rp840.000', 4, 'sekarang'); await so(R, TOTAL('Kekurangan'), 100, 'sekarang', 'Kekurangan Rp540.000', 4);
    await so(R, laci('DP 2'), 101, 'Catat', 'DP 2', 3); await so(R, [laci('Pelunasan'), laci('Ongkir')], 102, 'Pelunasan,', 'Pelunasan dan Ongkir', 3);
  },
  // 12. Riwayat DP dan Laporan Biaya Produksi.
  s12: async (R) => {
    await siap(R); await prod(R, ID.tunik, laci('DP 1'), 330); await sambung(R, '12'); await di(R, 103, 0.02, 'Detail Produksi', true); await so(R, laci('DP 1'), 103, 'DP-nya', 'DP 1', 3);
    await kl(R, laci('DP 1'), 104, 'DP', 'DP 1', async () => { await R.el(ISI); await R.jeda(800); }); const B = { css: 'main *', t: /^26 Des 2026$/, n: -1 }, BR = { ...B, naik: 'kartu' };
    await so(R, [B, { css: 'main button,main a', t: /^Bukti/, n: 0 }, { css: 'main *', t: /^Rp 300\.000$/, n: -1 }], 104, 'Riwayat', 'riwayat pembayaran', 6); await so(R, B, 105, 'tanggal,', 'tanggal', 4, 'nominal,'); await so(R, { css: 'main *', t: /^Rp 300\.000$/, n: -1 }, 105, 'nominal,', 'nominal', 4, 'sumber');
    await so(R, { css: 'main span', t: /^BCA \d+$/, n: 0 }, 105, 'sumber', 'sumber dana', 4, 'bukti'); await so(R, { css: 'main button,main a', t: /^Bukti/, n: 0 }, 105, 'bukti', 'bukti transfer', 4);
    const M = menu('Biaya Produksi'); await buka(R, '/admin/account', M); await di(R, 106, 0.02, 'Akun'); await gu(R, M, 430, 106, 'satu', 800);
    await kl(R, M, 107, 'Biaya', 'Biaya Produksi', async () => { await R.el(menu('Laporan Biaya Produksi'), 20000); await R.jeda(800); }); await kl(R, menu('Laporan Biaya Produksi'), 107, 'Laporan', 'Laporan Biaya Produksi', async () => { await R.el('Arus Kas Keluar', 20000); await R.jeda(1500); });
    const C = { css: 'main input[placeholder^="Cari merek"]' }; await gu(R, C, 190, 108, 0, 500); await ketikDi(R, C, 'aluna daily', { k: 108, w: 'Ketik', w2: 'Aluna', nama: 'kolom pencarian' }); await lepas(R); await R.jeda(700);
    await so(R, { css: 'main *', t: /^DP 1 Rp 300\.000$/, n: -1 }, 109, 'DP', 'DP yang sudah dibayar', 4, 'Kekurangan'); await so(R, { css: 'main *', t: /^Kekurangan Rp 540\.000$/, n: -1 }, 109, 'Kekurangan', 'Kekurangan', 4); await so(R, { css: 'main a', t: /^Tunik Aluna/ }, 110, 'produk', 'produk yang sudah dicatat', 2);
    await R.gulir(0, 0, { k: 111, w: 0, ms: 500 }); await so(R, tb('PDF'), 111, 'PDF', 'PDF', 4); await buka(R, '/admin/account', M); await keY(R, M, 430); await di(R, 112, 0.02, 'Akun'); await so(R, M, 112, 'Biaya', 'Biaya Produksi', 0);
  },
  // 13. Barang datang sebagian: Rok Aluna 6 dari 10; s13b (*) menyimpan M 4, L 2.
  s13: async (R) => {
    await siap(R); await produksi(R, 'dalam-produksi', 'Rok Aluna'); await sambung(R, '13'); await di(R, 113, 0.02, 'Produksi', true); await so(R, kp('Rok Aluna'), 114, 'Rok', 'Rok Aluna', 0, '10'); await so(R, dlm('Rok Aluna', /^10 pcs/), 114, '10', 'dipesan 10 pcs', 5, 'baru');
    await kl(R, kp('Rok Aluna'), 115, 'klik', 'Rok Aluna', async () => { await R.el('Rekap Varian', 20000); await R.jeda(1200); }, { aksi: async () => (await R.el({ css: 'main *', t: 'Rok Aluna', n: -1 })).tap() });
    await gu(R, TAMBAH, 330, 116, 0, 700); const V = (v) => ({ css: `main [aria-label="Pilih varian ${v}"]` }); await kl(R, V('M'), 116, 'centang', 'centang M'); await kl(R, V('L'), 116, 'varian', 'centang L');
    await kl(R, tb(/^Tandai Ready/), 116, 'Tandai', 'Tandai Ready', async () => { await R.jeda(1200); });
    const Q = (n) => ({ css: '.fixed input[placeholder^="0 –"]', n }), N = { css: '.fixed input[placeholder^="Catatan kedatangan"]' }; await ketikDi(R, Q(1), '2', { k: 117, w: 'Isi', w2: 'datang.', nama: 'jumlah yang datang' }); await ketikDi(R, N, 'Paket SJ-0412', { k: 117, w: 'Catatan', w2: 'kedatangan.', nama: 'Catatan kedatangan', per: 0.05 });
  },
  s13b: async (R) => { // (*)
    await siap(R, { tulis: true }); await R.segmen('13', true); await kl(R, { css: '.fixed button', t: /^Tandai Ready$/, n: -1 }, 118, 'Tandai', 'Tandai Ready', async () => { await R.jeda(5000); });
  },
  s13c: async (R) => {
    await siap(R); await R.segmen('13', true); await R.potong(R.butir().filter((b) => b.k <= 118 || !b.k).length + 1); await produksi(R, 'dalam-produksi', 'Rok Aluna'); await di(R, 119, 0.02, 'Produksi');
    await kl(R, tb('Belum Ready'), 119, 'Belum', 'Belum Ready', async () => { await R.el(kp('Rok Aluna'), 20000); await R.jeda(1000); }); await so(R, dlm('Rok Aluna', /Ready 6\/10 pcs/), 120, 'Ready', 'Ready 6/10 pcs', 5);
  },
  // 14. Bagi barang pakai label: tempel per variasi, sortir per admin, bagi per pelanggan.
  s14: async (R) => {
    await siap(R); await prod(R, ID.rok); const RP = { css: 'main button', t: 'Rekap Per Pelanggan' }; await keY(R, RP, 180); await sambung(R, '14'); await di(R, 121, 0.02, 'Detail Produksi', true);
    await kl(R, RP, 121, 'dibagi', 'Rekap Per Pelanggan', async () => { await R.el(/^Sari/, 15000); await R.jeda(1000); }); const O = (n) => ({ css: 'main *', t: new RegExp(`^${n}$`), n: -1, naik: 'kartu' }); await gu(R, O('Nita'), 200, 122, 0, 600); await so(R, [O('Nita'), O('Sari')], 122, 'siapa', 'siapa saja yang pesan', 0);
    await prod(R, ID.rok); await di(R, 123, 0.02, 'Detail Produksi'); await kl(R, tb('Barcode'), 123, 'Barcode.', 'Barcode', async () => { await R.el({ css: '.fixed button', t: /^Cetak \d+ Label/ }, 15000); await R.jeda(900); });
    const C = { css: '.fixed button', t: /^Cetak \d+ Label/ }; await kl(R, { css: '.fixed label', t: /^Hanya yang Sudah Ready/ }, 124, 'Hanya', 'Hanya yang Sudah Ready'); await (await R.el(C)).evaluate((e) => e.scrollIntoView({ block: 'end' })); await R.jeda(400); await di(R, 124, 'Ready.', 'tombol cetak', true);
    await kl(R, C, 124, 'tercetak', 'Cetak 6 Label', async () => { await bukaCetak(R); }); await soCetak(R, '.labels', 124, '6', '6 label'); await R.page.evaluate(() => __besarkan(2.2)); await R.jeda(500); await di(R, 125, 0.02, 'label diperbesar');
    await soCetak(R, '.l-variant', 125, 'variasi.', 'variasi di label'); await soCetak(R, '.l-reseller-name', 126, 'Namanya', 'nama pemesan'); await soCetak(R, '.l-admin', 127, 'nama', 'nama admin'); await soCetak(R, '.l-reseller-name', 128, 'nama', 'nama pelanggan');
    await produksi(R, 'dalam-produksi', 'Gamis Aluna'); await di(R, 129, 0.02, 'Produksi'); await kl(R, CEN('Gamis Aluna'), 129, 'Centang', 'centang Gamis Aluna'); await kl(R, CEN('Rok Aluna'), 129, 'daftar', 'centang Rok Aluna');
    await kl(R, { css: 'button', t: /^Barcode/, n: -1 }, 129, 'Barcode.', 'Barcode', async () => { await R.jeda(2500); });
    await so(R, { css: '.fixed *', t: /^30 label$/, n: -1, naik: 1 }, 130, 'semua', 'semua pesanan', 4); await so(R, { css: '.fixed *', t: /per pcs ber-SKU$/, n: -1 }, 131, 'SKU', 'hanya varian ber-SKU', 5); await so(R, [{ css: '.fixed label', t: /^A4 tiga kolom/ }, { css: '.fixed label', t: /^Label 40/ }], 132, 'kertas', 'template kertas', 3);
  },
  // 15. Barang datang isinya pesanan pelanggan dan stok toko; s15b (*) menyimpan Hitam L 10 pcs.
  s15: async (R) => {
    await siap(R); await prod(R, ID.gamis, TAMBAH, 330); await sambung(R, '15'); await di(R, 133, 0.02, 'Detail Produksi', true); await so(R, TAMBAH, 133, 'stok', 'Tambahan stok', 0); await so(R, VAR('Hitam / L'), 134, 'Hitam', 'Hitam L 13 pcs', 7);
    await kl(R, { css: 'main [aria-label="Pilih varian Hitam / L"]' }, 135, 'Centang', 'centang Hitam L'); await kl(R, tb(/^Tandai Ready/), 135, 'Tandai', 'Tandai Ready', async () => { await R.el({ css: '.fixed input[inputmode=numeric],.fixed input[type=number]' }); await R.jeda(1000); });
    const Q = { css: '.fixed input[inputmode=numeric],.fixed input[type=number]', n: 0 }; await ketikDi(R, Q, '10', { k: 135, w: 'isi', w2: '10.', nama: 'jumlah yang datang' }); await lepas(R); await R.jeda(500); await so(R, Q, 136, 'semua', 'semua yang datang', 3);
    await so(R, HIJAU, 137, 'dipenuhi', 'dibagi ke pemesan', 4, 'pcs.'); await so(R, HIJAU, 137, 'duluan,', 'pemesan terdepan', 4); await so(R, SISA15, 138, '2', '2 pcs masuk Ready Stok', 5, 'otomatis');
  },
  // Isi 6 dan isi 15 dipotret sebelum s15b menyimpan, lalu disisipkan s15c.
  s15y: async (R) => {
    await siap(R); await prod(R, ID.gamis, TAMBAH, 330); await R.ketuk({ css: 'main [aria-label="Pilih varian Hitam / L"]' }); await R.ketuk(tb(/^Tandai Ready/)); await R.jeda(1000); await R.segmen('15y');
    const Q = { css: '.fixed input[inputmode=numeric],.fixed input[type=number]', n: 0 }; await di(R, 141, 0.02, 'Tandai Ready', true); await ketikDi(R, Q, '6', { k: 141, w: 'datang', w2: 'cuma', nama: 'jumlah yang datang' }); await so(R, HIJAU, 141, 'Semuanya', 'semua untuk pelanggan', 4); 
    await R.ketuk(Q); await isi(R, Q, '10'); await di(R, 144, 0.02, 'Tandai Ready', true); await ketikDi(R, Q, '15', { k: 144, w: 'Isi', w2: 'sesuai', nama: 'jumlah yang datang' }); await lepas(R); await R.jeda(400); await so(R, { css: '.fixed *', t: /^Lebih 2 pcs/, n: -1 }, 145, 'masuk', 'lebihnya masuk stok', 5);
  },
  s15b: async (R) => { // (*)
    await siap(R, { tulis: true }); await R.segmen('15', true); await kl(R, { css: '.fixed button', t: /^Tandai Ready$/, n: -1 }, 138, 'otomatis', 'Tandai Ready', async () => { await R.jeda(6000); });
  },
  s15c: async (R) => {
    await siap(R); await R.segmen('15', true); await R.potong(R.butir().filter((b) => b.k <= 138 || !b.k).length + 1); await stok(R); await di(R, 139, 0.02, 'Stok'); await so(R, { css: 'main *', t: 'Gamis Aluna (Ready)', n: -1 }, 139, 'Nama', 'Gamis Aluna (Ready)', 5);
    await prod(R, ID.gamis, VAR('Hitam / L'), 480); await di(R, 140, 0.02, 'Detail Produksi'); await so(R, { css: 'main *', t: /^Tambahan stok 3 pcs belum datang/, n: -1 }, 140, 'tinggal', 'tambahan 3 pcs belum datang', 5);
    sisip(R, '15y', '15', [141]); await labelPO(R, ID.gamis, 'Hanya yang Sudah Ready'); await di(R, 142, 0.02, 'label barang', true); await soCetak(R, '.labels', 142, 'pelanggan.', 'label pesanan pelanggan', { w2: -0.02 }); await R.foto('s15'); 
    await prod(R, ID.gamis, VAR('Hitam / L'), 480); await di(R, 143, 0.02, 'Detail Produksi', true); await so(R, { css: 'main *', t: /^aktif 8 pcs · tiba 8\/8/, n: -1 }, 143, 'stok', 'tambahan stok 2 datang', 5);
    sisip(R, '15y', '15', [144, 145]);
  },
  s15d: async (R) => {
    await siap(R, { belumPindah: true }); await R.segmen('15', true); await R.potong(R.butir().filter((b) => b.k <= 145 || !b.k).length + 1); await prod(R, ID.gamis, { css: '#sisa-po' }, 420); await di(R, 146, 0.02, 'Detail Produksi'); await so(R, { css: '#sisa-po' }, 146, 'kartu', 'kartu Sisa PO', 0);
    await kl(R, tb(/^Pindahkan Otomatis/), 147, 'Pindahkan', 'Pindahkan Otomatis', async () => { await R.jeda(2500); }); await R.teks(3000);
  },
  // 16. Cari sisanya: Rekap Varian, Ready Sebagian, lalu tagih lewat WhatsApp.
  s16: async (R) => {
    await siap(R, SUDAH); await produksi(R, 'belum-ready', 'Rok Aluna'); await sambung(R, '16'); await di(R, 148, 0.02, 'Belum Ready', true); await kl(R, kp('Rok Aluna'), 148, 'Klik', 'Rok Aluna', async () => { await R.el('Rekap Varian', 20000); await R.jeda(1200); }, { aksi: async () => (await R.el({ css: 'main *', t: 'Rok Aluna', n: -1 })).tap() });
    await gu(R, { css: 'main button', t: 'Rekap Varian' }, 200, 148, 'lalu', 700); await so(R, { css: 'main button', t: 'Rekap Varian' }, 148, 'Rekap', 'Rekap Varian', 2); await kl(R, tb(/^Sebagian \(/), 149, 'Sebagian', 'Sebagian'); await kl(R, tb(/^Belum \(/), 150, 'Belum', 'Belum');
    await buka(R, PT, 'Perlu ditindak'); const H = { css: 'main a', t: /^Ready Sebagian/ }; await keY(R, H, 430); await di(R, 151, 0.02, 'Pusat Tindakan'); const K = { css: 'main *', t: /Rok Aluna[^]*Buka Detail Produksi$/, n: -1 };
    await kl(R, H, 151, 'Ready', 'Ready Sebagian', async () => { await R.el(K, 25000); await R.jeda(1000); }); await R.foto('s16'); await so(R, [{ css: 'main *', t: /^L · 2 pcs$/, n: 0 }, { css: 'main *', t: /^XL · 2 pcs$/, n: 0 }], 152, 'Varian', 'varian yang kurang', 5); await so(R, { css: 'main *', t: /^2 pelanggan masih menunggu/, n: 0 }, 153, 'pelanggan', 'pelanggan masih menunggu', 5);
    await kl(R, tb('Buka Detail Produksi', 0), 154, 'Klik', 'Buka Detail Produksi', async () => { await R.el('Rekap Varian', 25000); await R.jeda(1500); }); await gu(R, tb('Salin & Kirim WA'), Y, 155, 0, 450);
    await kl(R, tb('Salin & Kirim WA'), 155, 'Salin', 'Salin & Kirim WA', async () => { await R.jeda(1800); console.log('WA', await R.page.evaluate(() => { if (window.__wa) localStorage.setItem('a30wa', window.__wa); return decodeURIComponent(window.__wa || '-'); })); await kontak(R); });
    await kl(R, { css: '#kontak0' }, 155, 'suppliernya.', 'kontak supplier', async () => { await chat(R); }); await so(R, { css: '#gelembung' }, 156, 'berapa', 'berapa yang sudah datang', 0);
  },
  // 17. Khimar Aluna telat: PO Lewat Estimasi Ready, Ubah Estimasi Ready (tidak disimpan).
  s17: async (R) => {
    await siap(R, SUDAH); await buka(R, PT, 'Perlu ditindak'); const H = { css: 'main a', t: /^PO Lewat Estimasi Ready/ }; await keY(R, H, 430); await sambung(R, '17'); await di(R, 157, 0.02, 'Pusat Tindakan'); const E = (t) => ({ css: 'main *', t, n: 0 });
    await kl(R, H, 158, 'Lewat', 'PO Lewat Estimasi Ready', async () => { await R.el(/^Belum ada barang yang datang/, 25000); await R.jeda(1000); }); await so(R, E(/^Estimasi ready Awal Desember/), 159, 'estimasinya', 'estimasi Awal Desember', 5, 'tapi'); await so(R, E(/^Belum ada barang yang datang/), 159, 'belum', 'belum datang satu pun', 5); await so(R, E(/^16 hari$/), 160, 'lewat', 'lewat 16 hari', 5);
    await so(R, E(/^Tanyakan kabar ke supplier/), 162, 'Tanya', 'tanyakan ke supplier', 5); await kl(R, tb('Ubah Estimasi Ready'), 163, 'Ubah', 'Ubah Estimasi Ready', async () => { await R.jeda(1500); });
    await R.page.evaluate(() => { const e = [...document.querySelectorAll('main input[type=date]')].find((x) => x.value === '2026-12-27'); if (e) e.value = '2026-11-20'; }); const P = (t) => ({ css: 'main select', t: new RegExp(`^${t}…`), n: 0 }); await gu(R, P('Periode'), Y, 164, 0, 600); await bukaPilihan(R, P('Periode'), 164, 'periode', 'Periode', '^(Awal|Tengah|Akhir)$'); await pilih(R, 'Akhir', 164, 'atau', 'Akhir'); await so(R, tb('Simpan', 0), 164, 'simpan.', 'Simpan', 3);
    R.jawabDialog = true; await produksi(R, 'dalam-produksi', 'Gamis Aluna'); R.jawabDialog = false; await di(R, 165, 0.02, 'Produksi'); await so(R, dlm('Gamis Aluna', /^Estimasi Ready: —/), 165, 'tanpa', 'Estimasi Ready kosong', 5); await so(R, dlm('Rok Aluna', /^Estimasi Ready: Tengah/), 166, 'cek', 'Estimasi Ready sudah diisi', 5);
  },
  // 18. Riwayat: kapan barang datang dan siapa yang mencatat.
  s18: async (R) => {
    await siap(R, SUDAH); await produksi(R, 'dalam-produksi', 'Rok Aluna'); await sambung(R, '18'); await di(R, 167, 0.02, 'Produksi'); await kl(R, kp('Rok Aluna'), 168, 'Buka', 'Rok Aluna', async () => { await R.el('Rekap Varian', 20000); await R.jeda(1200); }, { aksi: async () => (await R.el({ css: 'main *', t: 'Rok Aluna', n: -1 })).tap() });
    const RW = { css: 'main button', t: 'Riwayat', n: -1 }; await gu(R, RW, 200, 168, 0.4, 600); await kl(R, RW, 168, 'tab', 'Riwayat', async () => { await R.jeda(2500); }); await kl(R, tb('Produksi & barang'), 168, 'Produksi', 'Produksi & barang', async () => { await R.jeda(700); });
    const D = { css: 'main *', t: /^Barang datang/, n: 0, naik: 'kartu' }; await so(R, D, 169, 'Barang', 'Barang datang', 0); await so(R, { css: 'main *', t: /^11.10 · oleh Maya/, n: 0 }, 171, 'Tanggal,', 'jam dan nama admin', 5); await so(R, D, 172, 'dicocokkan', 'cocokkan dengan surat jalan', 0);
  },
  // 19. Riwayat tambahan stok: Atur, kartu Sisa PO, Kartu stok.
  s19: async (R) => {
    await siap(R, SUDAH); await prod(R, ID.gamis, TAMBAH, 330); await sambung(R, '19'); await di(R, 173, 0.02, 'Detail Produksi'); await so(R, TAMBAH, 173, 'menambah', 'Tambahan stok', 0); await kl(R, ATUR, 174, 'Atur', 'Atur', async () => { await R.el(modalIsi(1)); await R.jeda(700); });
    await kl(R, { css: '.fixed summary', t: /^Riwayat/ }, 174, 'Riwayat', 'Riwayat'); await so(R, { css: '.fixed *', t: /^Hitam \/ L 0 → 5 pcs.*Maya$/, n: -1 }, 175, 'Hitam', 'Hitam L dari 0 jadi 5 pcs', 5);
    await prod(R, ID.gamis, { css: '#sisa-po' }, 420); await di(R, 176, 0.02, 'Detail Produksi'); await kl(R, { css: '#sisa-po button', t: /^Riwayat/ }, 176, 'Buka', 'Riwayat Sisa PO'); await so(R, { css: '#sisa-po li', t: /Dipindah otomatis ke Ready Stok/ }, 177, 'Jumlah', 'dipindah ke Ready Stok', 3);
    await stok(R, ''); await di(R, 178, 0.02, 'Stok'); await ketikDi(R, CARI, 'Gamis Aluna', { k: 178, w: 'Cari', w2: 'barangnya,', nama: 'cari barang', per: 0.05 }); await R.jeda(1500); await lepas(R); await di(R, 178, 'lalu', 'hasil cari', true); await kl(R, tb('Kartu'), 178, 'Kartu.', 'Kartu', async () => { await R.jeda(2500); });
    await so(R, { css: 'body *', t: /^Masuk dari Sisa PO.*11.14$/, n: -1 }, 179, 'Masuk', 'Masuk dari Sisa PO', 5);
  },
  // 20. Sudah lengkap: cek Belum Lunas sebelum ditinggal (Rok Aluna seolah sudah datang semua).
  s20: async (R) => {
    await siap(R, { ...SUDAH, lengkap: true }); await produksi(R, 'dalam-produksi', 'Rok Aluna'); await sambung(R, '20'); await di(R, 180, 0.02, 'Produksi'); await kl(R, { css: 'main button', t: /^Ready$/ }, 180, 'Ready.', 'Ready', async () => { await R.el(kp('Rok Aluna'), 20000); await R.jeda(1200); });
    await kl(R, chip('Belum Lunas'), 181, 'Belum', 'Belum Lunas', async () => { await R.jeda(700); }); await so(R, kp('Rok Aluna'), 182, 'muncul', 'masih ada kekurangan', 0); await so(R, dlm('Rok Aluna', /10 pcs|10\/10/), 183, 'jumlah', 'cocokkan jumlah barang', 5, 'dulu,');
    await R.foto('s20'); await R.teks(900, 'main'); await prod(R, ID.rok, laci('Pelunasan'), 430); await di(R, 183, 'baru', 'Detail Produksi'); await kl(R, laci('Pelunasan'), 183, 'Pelunasan.', 'Pelunasan', async () => { await R.jeda(900); });
  },
  // 21. Urutan cek tiap pagi.
  s21: async (R) => {
    await siap(R, SUDAH); await po(R); await sambung(R, '21'); await di(R, 184, 0.02, 'Closed PO'); await so(R, tb('Closed PO'), 184, 'Closed', 'Closed PO', 3); await so(R, kp('Outer Aluna'), 184, 'Ada', 'belum disetor', 0);
    await buka(R, PT, 'Perlu ditindak'); const H = (t) => ({ css: 'main a', t: new RegExp(`^${t}`) }); await keY(R, H('PO Lewat Estimasi Ready'), 430); await di(R, 185, 0.02, 'Pusat Tindakan'); await so(R, H('PO Lewat Estimasi Ready'), 185, 'telat', 'PO Lewat Estimasi Ready', 4, 'atau'); await so(R, H('Ready Sebagian'), 185, 'baru', 'Ready Sebagian', 4);
    await po(R); await R.ketuk(CEN('Outer Aluna')); await di(R, 186, 0.02, 'Closed PO'); await so(R, tb(/^Submit ke Produksi/), 186, 'submit.', 'Submit ke Produksi', 3, -0.02);
    await prod(R, ID.tunik, laci('DP 1'), 430); await di(R, 186, 'Habis#2', 'Detail Produksi'); await so(R, laci('DP 1'), 186, 'catat.', 'DP 1 sudah dicatat', 0, -0.02);
    await prod(R, ID.gamis, TAMBAH, 330); await R.ketuk({ css: 'main [aria-label="Pilih varian Navy / L"]' }); await di(R, 187, 0.02, 'Detail Produksi'); await so(R, tb(/^Tandai Ready/), 187, 'tandai', 'Tandai Ready', 3); await labelPO(R, ID.gamis, 'Hanya yang Sudah Ready'); await di(R, 187, 'lalu', 'label Barcode', true);
    await po(R); await di(R, 188, 0.02, 'Closed PO'); await so(R, tb('Closed PO'), 188, 'Closed', 'Closed PO', 3);
  },
  // 1. Pembuka: di mana melihat yang belum disetor, belum datang, dan telat (direkam terakhir).
  s01: async (R) => {
    await siap(R, SUDAH); await detailPo(R, ID.outer); await R.ketuk(tb('Salin & Kirim WA')); await R.jeda(1500); await R.page.evaluate(() => { if (window.__wa) localStorage.setItem('a30wa', window.__wa); });
    await produksi(R, 'dalam-produksi', 'Gamis Aluna'); await R.segmen('01'); await po(R); await di(R, 4, 0.02, 'Closed PO'); await so(R, tb('Closed PO'), 4, 'Closed', 'Closed PO', 3); await detailPo(R, ID.outer); await keY(R, tb('Salin & Kirim WA'), Y); await di(R, 5, 0.02, 'Detail PO'); await so(R, tb('Salin & Kirim WA'), 5, 'mengirim', 'Salin & Kirim WA', 3);
    await chat(R, 'Supplier Aluna', '#27228F'); await di(R, 6, 0.02, 'chat supplier'); await so(R, { css: '#nama' }, 6, 'supplier.', 'supplier', 5, -0.02); await chat(R, 'Konveksi Bu Tini', '#0F766E'); await di(R, 7, 0.02, 'chat konveksi', true); await so(R, { css: '#nama' }, 7, 'konveksi.', 'konveksi', 5, -0.02); await lapis(R, '');
    await produksi(R, 'dalam-produksi', 'Gamis Aluna'); await di(R, 9, 0.02, 'Produksi'); await so(R, { css: 'main button,main a', t: /^Produksi$/, n: 0 }, 9, 'Produksi.', 'Produksi', 0, -0.02); await produksi(R, 'belum-ready', 'Rok Aluna'); await di(R, 10, 0.02, 'Belum Ready', true); await so(R, tb('Belum Ready'), 10, 'Belum', 'Belum Ready', 3);
    await buka(R, PT, 'Perlu ditindak'); await keY(R, { css: 'main a', t: /^PO Lewat Estimasi Ready/ }, 430); await di(R, 11, 0.02, 'Pusat Tindakan'); await so(R, [{ css: 'main a', t: /^PO Menunggu Produksi/ }, { css: 'main a', t: /^Ready Sebagian/ }], 11, 'telat', 'yang telat atau terlewat', 4);
    await po(R); await di(R, 12, 0.02, 'Closed PO'); await so(R, dlm('Outer Aluna', /^Aluna Daily$/), 12, 'Aluna', 'merek Aluna Daily', 5);
  },
};
