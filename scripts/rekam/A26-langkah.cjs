/**
 * Langkah rekam A26 (Broadcast, Popup Toko, Template WhatsApp), dijalankan reel.cjs. k = nomor kalimat, w = kata. Semua tulisan ke server dijawab A26-tiruan.cjs,
 * jadi tiap sNN boleh diulang. s08–s14 memakai form popup yang sama: jalankan berurutan dalam satu panggilan.
 */
const fs = require('fs'), path = require('path');
const T = require('./A26-tiruan.cjs'), { JUDUL, ISI, LINK, TUTUP, GAMBAR } = T;
const SAMAR = fs.readFileSync(path.join(__dirname, 'A01-samarkan.js'), 'utf8').split('\n').filter((b) => !b.includes('xx-xxxx')).join('\n');
const BC = '/admin/broadcast', PT = '/admin/popups', WA = '/admin/settings/whatsapp', di = { tempat: true };
const RATNA = '9a41d354-3b5b-4c7b-883b-bf818af5822b'; // mitra contoh A13, tampil sebagai Bu Rina
/** Jeda antar muat halaman; berhenti begitu situs menampilkan cek robot (jangan diklik atau diakali: tunggu beberapa menit). */
const JARAK = process.env.PORT_CDP === '9444' ? 0 : 6000; // 9444 = salinan aplikasi di mesin sendiri (scripts/rekam/lokal)
 let muatAkhir = 0;
const pelan = async (R) => { const s = JARAK - (Date.now() - muatAkhir); if (s > 0) await R.jeda(s); muatAkhir = Date.now(); };
const robot = async (R) => { if (/not a robot|bukan robot/i.test(await R.page.evaluate(() => document.body?.innerText ?? '').catch(() => ''))) throw new Error('CEK ROBOT: berhenti, tunggu'); };
const siap = async (R, awal, u) => {
  if (!R.__siap) { R.__siap = true; await R.page.context().addInitScript({ content: SAMAR }); await R.page.context().addInitScript({ content: "document.addEventListener('DOMContentLoaded',()=>{const g=document.createElement('style');g.textContent='input[type=number]::-webkit-inner-spin-button{-webkit-appearance:none;margin:0}';document.head.appendChild(g)});window.open=()=>null;const __st=window.setTimeout;window.setTimeout=(f,ms,...x)=>ms===3500?0:__st(f,ms,...x);" }); }
  if (!R.__asli) { R.__asli = R.buka; R.buka = async (u) => { await pelan(R); await R.__asli(u); await robot(R); }; }
  if (awal || !R.D) R.D = await T(R.page, { ...(R.D ? { popup: R.D.popup, riwayat: R.D.riwayat, wa: R.D.wa, grup: R.D.grup } : {}), ...awal }); if (u) await R.buka(u);
};
const pil = (t) => ({ css: 'section button.rounded-full', t }), tab = (t) => ({ css: 'section a, section button', t });
const isian = (l) => ({ css: 'label', t: new RegExp(`^${l}`), naik: 0 });
const kJudul = { css: 'input[placeholder^="mis. Promo"]' }, kIsi = { css: 'textarea[placeholder^="Tulis isi pemb"]' }, kLink = { css: 'input[placeholder="/product/tas-luna"]' }, kJadwal = { css: 'section input[type=datetime-local]' };
const valid = { css: 'div.bg-shell', t: /^Penerima valid/ }, kirim = (n = 9) => ({ css: 'button', t: new RegExp(`^(Kirim|Jadwalkan) ke ${n} penerima$`) });
const penting = { css: 'button', t: /^Tandai Penting/ }, pesan = { css: 'p.font-bold.shadow-sm', t: /^Broadcast terkirim/ };
const kartu = (t) => ({ css: 'article', t: new RegExp(`^${t}`, 'i') });
const blok = (n) => ({ css: 'article div.border.bg-shell', t: /^(Teks|Hitung Mundur|Tombol Link)/i, n }), isiBlok = (n, i, css = 'input:not([type=color]):not([type=checkbox]),textarea') => ({ css, dalam: blok(n), n: i });
const teksBlok = (n, t) => ({ css: 'button,label', t, dalam: blok(n) });
const radio = (t) => ({ css: 'label.items-start', t: new RegExp(`^${t}`) }), hal = (t) => ({ css: 'label', t, dalam: kartu('Muncul di Halaman') });
const kf = kartu('Frekuensi'), pilihFrek = { css: 'select', dalam: kf }, jeda = { css: 'input[type=number]', dalam: kf }, tgl = (n) => ({ css: 'input[type=datetime-local]', dalam: kf, n });
const nilai = async (R, d, v) => { await (await R.el(d)).evaluate((e, v) => { const p = e.tagName === 'SELECT' ? HTMLSelectElement : HTMLInputElement; const x = e.tagName === 'SELECT' ? [...e.options].find((o) => o.textContent.trim() === v)?.value ?? v : v; Object.getOwnPropertyDescriptor(p.prototype, 'value').set.call(e, x); e.dispatchEvent(new Event('input', { bubbles: true })); e.dispatchEvent(new Event('change', { bubbles: true })); }, v); await R.jeda(250); };
const letak = async (R, d, y) => { if (d) await (await R.el(d)).evaluate((e, y) => { const b = e.getBoundingClientRect(); scrollBy(0, b.top + b.height / 2 - y); }, y); else await R.page.evaluate(() => scrollTo(0, 0)); await R.jeda(300); };
const lepas = (R) => R.page.evaluate(() => document.activeElement?.blur());
/** Daftar pilihan bawaan HP tidak ikut terpotret, jadi digambar tiruannya (pola A14). */
const siapPilihan = async (R, d) => (await R.el(d)).evaluate((e) => {
  document.getElementById('pemicu')?.remove(); const b = e.getBoundingClientRect(), k = document.createElement('div'); k.id = 'pemicu'; k.style.cssText = `position:absolute;z-index:99999;left:${b.left}px;top:${b.top + scrollY}px;width:${b.width}px;height:${b.height}px`;
  k.addEventListener('click', () => {
    k.remove(); const L = document.createElement('div'); L.id = 'daftar';
    L.innerHTML = '<style>#daftar{position:fixed;inset:0;z-index:2147483647;background:rgba(0,0,0,.5);display:flex;align-items:center;justify-content:center;font-family:Inter,Roboto,sans-serif}#daftar ul{list-style:none;margin:0;padding:10px 0;width:320px;background:#fff;border-radius:20px}#daftar li{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:15px 22px;font-size:16px;color:#222126}#daftar i{flex:none;width:20px;height:20px;border-radius:50%;border:2px solid #8a8a8f;box-sizing:border-box}#daftar li.ya i{border:6px solid #2F5BB7}</style><ul></ul>';
    for (const o of e.options) { const li = document.createElement('li'); const s = document.createElement('span'); s.textContent = o.textContent.trim(); li.append(s, document.createElement('i')); if (o.selected) li.className = 'ya';
      li.addEventListener('click', () => { L.remove(); Object.getOwnPropertyDescriptor(HTMLSelectElement.prototype, 'value').set.call(e, o.value); e.dispatchEvent(new Event('change', { bubbles: true })); }); L.querySelector('ul').appendChild(li); }
    document.body.appendChild(L);
  }); document.body.appendChild(k);
});
const baris = (t) => ({ css: '#daftar li', t });
const bukaPilihan = async (R, d, o) => { await siapPilihan(R, d); await R.klik({ css: '#pemicu' }, { ...o, muat: { css: '#daftar ul' }, gerak: 'lebur' }); };
const ambil = (R, t, o) => R.klik(baris(t), { nama: String(o.nama ?? t), ...o, gerak: 'lebur', muat: async () => { await R.jeda(400); await lepas(R); } });
const tikInput = async (R, d, teks, o) => { await R.klik(d, { k: o.k, w: o.k0 ?? 0.1, nama: o.nama }); await R.ketik(teks, { k: o.k, w: o.w, per: o.per ?? 0.07 }); };
const isiForm = async (R, x = {}) => { // form broadcast terisi di luar kamera
  await R.ketuk(pil('Per grup reseller')); await nilai(R, { css: 'section select' }, 'Agen'); R.D.grup = await (await R.el({ css: 'section select' })).evaluate((e) => e.value);
  if (x.judul !== false) await (await R.el(kJudul)).fill(JUDUL); if (x.isi !== false) await (await R.el(kIsi)).fill(ISI); if (x.link !== false) await (await R.el(kLink)).fill(LINK); await lepas(R); await R.jeda(600);
};
const toko = async (R, u) => { await R.page.evaluate(() => { for (const s of [localStorage, sessionStorage]) for (const k of Object.keys(s)) if (/popup/i.test(k)) s.removeItem(k); }).catch(() => {}); await pelan(R); await R.page.goto(R.B + u, { waitUntil: 'domcontentloaded', timeout: 60000 }); await R.page.waitForFunction(() => document.querySelector('a[href="/notifications"]') || document.querySelector('h1')?.textContent === 'Notifikasi' || /robot/.test(document.body.innerText), null, { timeout: 25000 }).catch(() => console.log('  AWAS lonceng belum aktif')); await robot(R); await R.jeda(1200);
  // Baris "Coming Soon" (Gamis Nayra di video sudah Open PO) dan ajakan isi alamat disembunyikan di layar rekaman.
  await R.page.addStyleTag({ content: 'section:has(#rail-coming-soon),[data-sembunyi]{display:none!important}' });
  await R.page.evaluate(() => { const h = [...document.querySelectorAll('h2,h3')].find((x) => x.textContent.trim() === 'Coming Soon'), s = h?.closest('section') ?? h?.parentElement?.parentElement; if (s) s.dataset.sembunyi = 1;
    let e = [...document.querySelectorAll('*')].find((x) => x.textContent.trim() === 'Alamat utama belum diisi.'); while (e && e.parentElement && e.parentElement.getBoundingClientRect().height < 420 && e.parentElement.innerText.length < 220) e = e.parentElement; if (e) e.dataset.sembunyi = 1; });
  await R.tenang(); };
const lonceng = { css: 'a[href="/notifications"]' }, kabar = { css: 'button', t: new RegExp(`${JUDUL}`) };
const riw = (t) => ({ css: 'li', t: new RegExp(`^${t}`) }), diRiw = (t, x) => ({ css: 'span,button', t: x, dalam: riw(t) });
const item = (t) => ({ css: '[data-list-anchor]', t: new RegExp(`^${t}`) }), ikon = (t, l) => ({ css: `[aria-label="${l}"]`, dalam: item(t) });
const wt = (t) => ({ css: 'button[aria-pressed]', t: new RegExp(`^${t}$`) }), chip = (t) => ({ css: 'article button.font-mono', t }), kotakPesan = { css: 'article textarea' }, kResi = { css: 'article', t: /^Kabar resi paket/ };
const G0 = async (R, awal = {}) => siap(R, { popup: T.POPUP, riwayat: T.RIWAYAT().slice(1), ...awal });

module.exports = {
  /** Sekali saja: sesi mitra contoh di peramban perekam (Login sebagai Pelanggan). */
  masuk: async (R) => {
    await R.buka('/admin'); const u = await R.page.evaluate(async (id) => (await (await fetch(`/api/admin/customers/${id}/impersonate`, { method: 'POST' })).json()).url, RATNA); if (!u) throw new Error('tautan gagal');
    const p = await R.page.context().newPage(); await p.goto(u, { waitUntil: 'domcontentloaded', timeout: 60000 }); await p.waitForTimeout(5000); console.log(p.url().split('?')[0]); await p.close();
  },
  coba: async (R) => {
    await G0(R, { notif: T.NOTIF() }); await toko(R, '/'); await R.foto('c-beranda'); await toko(R, '/product/gamis-nayra'); await R.foto('c-produk'); await toko(R, '/notifications'); await R.foto('c-notif');
    R.D.popup = [T.POPUP_NAYRA()]; await toko(R, '/'); await R.foto('c-popup');
  },
  s01: async (R) => {
    await G0(R, { notif: T.NOTIF() }); await R.buka('/admin'); await R.segmen('01');
    await R.sorot(R.nav('Akun'), { k: 2, w: 'Kelolify', w2: 'cara,', nama: 'menu Akun', tepi: 0 });
    await toko(R, '/notifications'); await R.diam({ k: 3, w: 0.1, label: 'notifikasi pelanggan' });
    await R.sorot(kabar, { k: 3, w: 'kabar', nama: 'kabar broadcast', tepi: -4 });
    R.D.popup = [T.POPUP_NAYRA()]; await toko(R, '/'); await R.el({ css: '[role=dialog]' }); await R.diam({ k: 4, w: 0.1, label: 'popup di toko' });
    await R.sorot({ css: '[role=dialog] > div' }, { k: 4, w: 'pengumuman', nama: 'popup', tepi: 0 });
    await R.buka(WA); await R.ketuk({ css: 'article button', t: /^Kabar resi paket/ }); await letak(R, kotakPesan, 380); await R.diam({ k: 5, w: 0.1, label: 'Template WhatsApp' });
    await R.sorot(kotakPesan, { k: 5, w: 'isi', nama: 'isi pesan', tepi: 2 });
    R.D.popup = []; await toko(R, '/product/gamis-nayra'); await letak(R, { t: 'TUTUP PO' }, 480); await R.diam({ k: 6, w: 0.1, label: 'Gamis Nayra' });
    await R.sorot({ t: 'Gamis Nayra' }, { k: 6, w: 'Gamis', nama: 'Gamis Nayra', tepi: 6 });
    await R.sorot({ t: 'TUTUP PO', naik: 1 }, { k: 7, w: 0.4, nama: 'tanggal tutup PO', tepi: 2 });
  },
  s02: async (R) => {
    await G0(R); await R.buka('/admin'); await R.segmen('02');
    await R.klik(R.nav('Akun'), { k: 8, w: 'Akun', nama: 'Akun', muat: 'Akun Saya' });
    const m = { css: 'main a, a', t: /^Broadcast & Popup/ };
    await R.gulir(m, 380, { k: 9, w: 'Geser', ms: 900 });
    await R.klik(m, { k: 9, w: 'Broadcast', nama: 'Broadcast & Popup', muat: 'Pemberitahuan Baru' });
    await R.sorot([tab('Broadcast'), tab('Popup Toko')], { k: 10, w: 'dua', nama: 'dua tab', tepi: 2 });
    await R.sorot(tab('Broadcast'), { k: 11, w: 'Broadcast.', nama: 'Broadcast', tepi: 2 });
    await R.sorot({ css: 'p', t: /^Muncul di bell/ }, { k: 13, w: 'lonceng', nama: 'lonceng notifikasi', tepi: 4 });
    await R.sorot({ css: 'section div.flex-wrap', n: 0 }, { k: 14, w: 'tentukan', nama: 'Penerima', tepi: 4 });
    await R.sorot(pil('Semua pengguna'), { k: 15, w: 'Semua', nama: 'Semua pengguna', tepi: 2 });
    await R.sorot(pil('Per grup reseller'), { k: 16, w: 'sebelahnya', nama: 'per grup', tepi: 2 });
    await R.sorot(pil('Per admin handler'), { k: 17, w: 'Per', nama: 'Per admin handler', tepi: 2 });
    await R.klik(pil('Orang tertentu'), { k: 18, w: 'Orang', nama: 'Orang tertentu', muat: 'Bunga Lestari' });
    await R.sorot({ css: 'ul.max-h-56' }, { k: 18, w: 'cari', nama: 'daftar nama', tepi: 2 });
    await R.klik(pil('Per grup reseller'), { k: 19, w: 'klik', nama: 'per grup', muat: { css: 'section select' } });
    await bukaPilihan(R, { css: 'section select' }, { k: 20, w: 'pilih', nama: 'pilih grup' });
    await ambil(R, 'Agen', { k: 20, w: 'daftarnya.' });
    await R.gulir(valid, 420, { k: 21, w: 0, ms: 700 }); await R.sorot(valid, { k: 21, w: 'menunjukkan', nama: 'Penerima valid', tepi: 2 });
    await R.sorot({ css: 'span', t: '(aktif & punya akun login)' }, { k: 22, w: 'punya', nama: 'punya akun login', tepi: 4 });
  },
  s03: async (R) => {
    await G0(R); await R.buka(BC); await isiForm(R, { judul: false, isi: false, link: false }); await letak(R, valid, 420); await R.segmen('03');
    await R.gulir(kJudul, 300, { k: 23, w: 0, ms: 700 });
    await R.klik(kJudul, { k: 24, w: 'Isi', nama: 'Judul' }); await R.ketik(JUDUL, { k: 24, w: 'Judul:', per: 0.08 });
    await R.sorot(kJudul, { k: 25, w: 'pendek', nama: 'judul pendek', tepi: 2 });
    await R.klik(kIsi, { k: 26, w: 'Isi,', nama: 'Isi' }); await R.ketik(ISI, { k: 27, w: 'Misalnya,', per: 0.065 });
    await R.sorot({ css: 'p', t: /^\d+\/500$/ }, { k: 28, w: 'paling', nama: 'jumlah huruf', tepi: 5 });
  },
  s04: async (R) => {
    await G0(R); await R.buka(BC); await isiForm(R, { link: false }); await letak(R, kJudul, 300); await R.segmen('04');
    await R.gulir(kLink, 380, { k: 29, w: 0, ms: 500 });
    await R.klik(kLink, { k: 29, w: 'Link', nama: 'Link tujuan' });
    const asal = R.page, p = await asal.context().newPage(); await R.pindah(p); R.D.popup = []; await toko(R, '/product/gamis-nayra');
    await p.evaluate(() => { document.documentElement.style.transform = 'translateY(54px)'; document.documentElement.style.background = '#fff'; const d = document.createElement('div'); d.id = 'alamat'; d.style.cssText = 'position:fixed;top:-54px;left:0;right:0;height:54px;background:#fff;border-bottom:1px solid #dcdce2;z-index:2147483647;display:flex;align-items:center;padding:0 12px;font:500 14.5px Inter,Roboto,sans-serif;color:#6b6870'; d.innerHTML = '<div style="flex:1;background:#eff0f4;border-radius:20px;padding:10px 14px;white-space:nowrap"><span>contoh.kelolify.com</span><b id="jalur" style="font-weight:600;color:#222126">/product/gamis-nayra</b></div>'; document.body.appendChild(d); scrollTo(0, 0); });
    await R.diam({ k: 30, w: 0.1, label: 'halaman produk' });
    await R.sorot({ css: '#alamat > div' }, { k: 30, w: 'salin', nama: 'alamat produk', tepi: 1 });
    await R.sorot({ css: '#jalur' }, { k: 31, w: 'bagian', nama: 'mulai garis miring', tepi: 4 });
    await R.pindah(asal); await p.close(); await R.diam({ k: 32, w: 0.05, label: 'kembali ke form' });
    await (await R.el(kLink)).focus(); await R.ketik(LINK, { k: 32, w: 'isinya:', per: 0.13 });
    await R.sorot(kLink, { k: 33, w: 'dikosongkan,', nama: 'Link tujuan', tepi: 2 }); await lepas(R);
    await R.gulir(penting, 380, { k: 34, w: 0, ms: 500 }); await R.sorot(penting, { k: 34, w: 'Tandai', nama: 'Tandai Penting', tepi: 2 });
    await R.sorot({ css: 'span', t: /^Tetap tampil walau/ }, { k: 35, w: 'mematikan', nama: 'pengumuman dimatikan', tepi: 4 });
    await R.klik(penting, { k: 36, w: 'dinyalakan,', nama: 'Tandai Penting', muat: () => R.jeda(400) });
    await R.sorot(penting, { k: 37, w: 'penting,', nama: 'yang memang penting', tepi: 2 });
    await R.klik(penting, { k: 38, w: 'tidak', nama: 'dimatikan lagi', muat: () => R.jeda(400) });
  },
  s05: async (R) => {
    await G0(R, { notif: T.NOTIF() }); await R.buka(BC); await isiForm(R); await letak(R, penting, 380); await R.segmen('05');
    await R.gulir(kIsi, 400, { k: 39, w: 0, ms: 600 }); await R.sorot([kJudul, kIsi], { k: 39, w: 'judul', nama: 'judul dan isi', tepi: 3 });
    await R.gulir(kirim(), 430, { k: 40, w: 0.6, ms: 700 }); await R.sorot(kirim(), { k: 40, w: 'tidak', nama: 'tombol Kirim', tepi: 3 });
    const b = kirim(); await R.tiruDialog('Kirim ke 9 penerima', 'Kirim / jadwalkan broadcast ini? Notifikasi (dan WA bila aktif) tidak bisa ditarik setelah terkirim.');
    await R.page.evaluate(() => { const a = document.createElement('style'); document.head.appendChild(a); new MutationObserver(() => { const o = [...document.querySelectorAll('#tiruan button')].at(-1); if (o && o.textContent === 'Oke') o.textContent = 'OK'; }).observe(document.body, { childList: true }); });
    await R.klik(b, { k: 41, w: 'Kirim', nama: 'Kirim ke 9 penerima', muat: { css: '#tiruan p' }, gerak: 'lebur' });
    await R.sorot({ css: '#tiruan p' }, { k: 42, w: 'konfirmasi,', nama: 'kotak konfirmasi', tepi: 6 });
    await R.klik({ css: '#tiruan button', t: 'OK' }, { k: 42, w: 'OK.', nama: 'OK', gerak: 'lebur', muat: () => R.jeda(1500) });
    await R.gulir(0, 0, { k: 43, w: 0, ms: 700 }); await R.sorot(pesan, { k: 43, w: 'Broadcast', nama: 'Broadcast terkirim', tepi: 0 });
    R.D.popup = []; await toko(R, '/'); await R.diam({ k: 44, w: 0.1, label: 'HP Bu Rina' });
    await R.sorot(lonceng, { k: 45, w: 'loncengnya', nama: 'lonceng', tepi: 1 });
    await R.klik(lonceng, { k: 45, w: 'baru.', nama: 'lonceng', muat: JUDUL });
    await R.klik(kabar, { k: 46, w: 'klik', nama: 'kabar PO', muat: async () => { await R.page.waitForURL(/product/); await R.el({ t: 'TUTUP PO' }, 30000); } });
    await R.gulir({ t: 'TUTUP PO' }, 480, { k: 46, w: 'masuk', ms: 600 });
    await R.page.evaluate(([j, i]) => { const d = document.createElement('div'); d.id = 'kunci'; d.style.cssText = 'position:fixed;inset:0;z-index:2147483647;background:#1d1a5e;color:#fff;font-family:Inter,Roboto,sans-serif;text-align:center'; d.innerHTML = '<div style="margin-top:150px;font-size:17px;font-weight:500">Jumat, 25 Desember</div><div style="font-size:78px;font-weight:600;line-height:1.1">09.41</div><div id="pop" style="margin:46px 16px 0;background:#fff;color:#222126;border-radius:22px;padding:15px 17px;text-align:left"><div style="font-size:12.5px;color:#6b6870;font-weight:600;margin-bottom:5px">Toko Contoh · baru saja</div><div style="font-size:16px;font-weight:700;margin-bottom:3px"></div><div style="font-size:15px;line-height:1.4"></div></div>'; const q = d.querySelectorAll('#pop > div'); q[1].textContent = j; q[2].textContent = i; document.body.appendChild(d); }, [JUDUL, ISI]);
    await R.diam({ k: 47, w: 0.1, label: 'layar HP' }); await R.sorot({ css: '#pop' }, { k: 47, w: 'kabarnya', nama: 'notifikasi HP', tepi: 2 });
  },
  s06: async (R) => {
    await G0(R); await R.buka(BC); await isiForm(R); await letak(R, kJadwal, 330); await R.segmen('06');
    await R.sorot(kJadwal, { k: 48, w: 'Jadwalkan.', nama: 'Jadwalkan', tepi: 2 });
    await R.klik(kJadwal, { k: 49, w: 'tanggal', nama: 'tanggal dan jam', aksi: () => nilai(R, kJadwal, '2026-12-26T09:00'), ...di });
    await R.sorot(kirim(), { k: 49, w: 'tombol', nama: 'tombol Jadwalkan', tepi: 2 });
    const h = { css: 'p', t: /^Kosongkan untuk kirim sekarang/ }; await R.sorot(h, { k: 51, w: 'dicek', nama: 'jadwal dicek harian', tepi: 4 });
    await R.sorot({ css: 'h1,h2,header *', t: 'Broadcast Notifikasi' }, { k: 52, w: 'membuka', nama: 'halaman Broadcast', tepi: 5 });
    await R.klik(kJadwal, { k: 53, w: 'jam', nama: 'jam 1 siang', aksi: () => nilai(R, kJadwal, '2026-12-26T13:00'), ...di });
    await R.sorot(h, { k: 54, w: 'baru', nama: 'terkirim besok paginya', tepi: 4 });
    await R.klik(kJadwal, { k: 55, w: 'pas,', nama: 'kosongkan jadwal', aksi: () => nilai(R, kJadwal, ''), ...di });
    await R.sorot(kirim(), { k: 55, w: 'langsung', nama: 'kirim langsung', tepi: 2 });
  },
  s07: async (R) => {
    await siap(R, {}); await R.buka(BC); await isiForm(R); const g = R.D.grup; R.D.riwayat = [T.TERJADWAL, ...T.RIWAYAT(g)]; R.D.baca = { [T.id(301)]: [6, 9], [T.id(303)]: [118, 152] };
    await R.buka(BC); await isiForm(R); await letak(R, kJadwal, 330); await R.segmen('07');
    const N = JUDUL, J = 'Rok Laila sudah ready', P = 'Promo akhir tahun', H = { css: 'h2', t: 'Riwayat Broadcast' };
    await R.gulir(H, 250, { k: 56, w: 0, ms: 800 }); await R.sorot(H, { k: 56, w: 'Riwayat', nama: 'Riwayat Broadcast', tepi: 5 });
    await R.sorot(diRiw(N, 'Terkirim'), { k: 57, w: 'Terkirim:', nama: 'Terkirim', tepi: 4 });
    await R.sorot(diRiw(J, 'Terjadwal'), { k: 58, w: 'Terjadwal:', nama: 'Terjadwal', tepi: 4 });
    await R.sorot(diRiw(P, 'Dibatalkan'), { k: 59, w: 'Dibatalkan:', nama: 'Dibatalkan', tepi: 4 });
    await R.sorot(diRiw(J, 'Batalkan'), { k: 60, w: 'Batalkan.', nama: 'Batalkan', tepi: 3 });
    await R.sorot({ css: 'p', t: /dibaca 6\/9/, dalam: riw(N) }, { k: 61, w: 'berapa', nama: 'jumlah yang membaca', tepi: 4 });
    await R.sorot({ css: 'p', t: N, dalam: riw(N) }, { k: 62, w: 'judul', nama: 'judul', tepi: 4 });
    await R.klik(diRiw(N, 'Kirim Ulang'), { k: 63, w: 'Kirim', nama: 'Kirim Ulang', aksi: async (h) => { await R.page.evaluate(() => { window.scrollTo = () => {}; }); await h.tap(); } });
    await R.gulir(0, 0, { k: 64, w: 0, ms: 900 }); await R.sorot(kJudul, { k: 64, w: 'belum', nama: 'judul terisi', tepi: 2 });
    await R.sorot([kJudul, kIsi], { k: 65, w: 'masuk', nama: 'isi masuk ke kolom', tepi: 3 });
  },
  s08: async (R) => {
    await G0(R); R.D.riwayat = T.RIWAYAT(R.D.grup); await R.buka(BC); await isiForm(R); await letak(R, null); await R.segmen('08');
    await R.sorot(tab('Broadcast'), { k: 66, w: 'Broadcast', nama: 'Broadcast', tepi: 2 });
    await R.sorot(tab('Popup Toko'), { k: 67, w: 'popup.', nama: 'Popup Toko', tepi: 2 });
    await R.klik(tab('Popup Toko'), { k: 68, w: 'Popup', nama: 'Popup Toko', muat: 'Info ganti rekening' });
    await R.klik({ css: 'a', t: 'Buat Popup' }, { k: 68, w: 'Buat', nama: 'Buat Popup', muat: 'Unggah Gambar Popup' });
    const n = { css: 'input[placeholder^="Promo Lebaran"]' }; await R.klik(n, { k: 69, w: 'Nama', nama: 'Nama Popup' }); await R.ketik('PO Gamis Nayra', { k: 69, w: 'misalnya', per: 0.1 });
    await R.sorot({ css: 'label', t: /^Nama Popup/ }, { k: 70, w: 'catatan', nama: 'tidak tampil ke pembeli', tepi: 4 });
    const a = { css: 'label', t: /^Aktif \(tampil/ }; await R.sorot(a, { k: 71, w: 'centang', nama: 'Aktif', tepi: 4 });
    await R.sorot(a, { k: 72, w: 'langsung', nama: 'langsung tampil', tepi: 4 }); await lepas(R);
    const u = { css: 'button', t: 'Unggah Gambar Popup' }; await R.gulir(u, 330, { k: 73, w: 0, ms: 500 });
    await R.klik(u, { k: 73, w: 'Unggah', nama: 'Unggah Gambar Popup', aksi: async (h) => { const p = R.page.waitForEvent('filechooser'); await h.tap(); await (await p).setFiles([GAMBAR]); }, muat: 'Ganti Gambar' });
    await R.sorot({ css: 'article img' }, { k: 74, w: 'Gambarnya', nama: 'gambar popup', tepi: 2 });
    const l = { css: 'input[placeholder^="/cari"]' }; await R.klik(l, { k: 75, w: 'kolom', nama: 'Gambar diklik ke' }); await R.ketik(LINK, { k: 75, w: 'Gambar', per: 0.05 }); await lepas(R);
    await R.sorot({ css: 'h2', t: /^gambar \(opsional\)$/i }, { k: 76, w: 'tidak', nama: 'gambar tidak wajib', tepi: 5 });
  },
  s09: async (R) => {
    await siap(R); await R.segmen('09'); const K = kartu('Konten');
    await R.gulir({ css: 'button', t: 'Tambah Teks' }, 330, { k: 77, w: 0, ms: 600 });
    await R.klik({ css: 'button', t: 'Tambah Teks' }, { k: 77, w: 'Tambah', nama: 'Tambah Teks', muat: { css: 'textarea', dalam: K } });
    await R.klik(isiBlok(0, 0), { k: 78, w: 'Tulis:', nama: 'kolom teks' }); await R.ketik('PO Gamis Nayra segera tutup', { k: 78, w: 'PO', per: 0.07 }); await lepas(R);
    await R.sorot([teksBlok(0, 'Kecil'), teksBlok(0, 'Besar')], { k: 79, w: 'Kecil,', nama: 'ukuran teks', tepi: 3 });
    await R.klik(teksBlok(0, 'Besar'), { k: 80, w: 'Besar', nama: 'Besar' }); await R.klik(teksBlok(0, 'Tebal'), { k: 80, w: 'Tebal.', nama: 'Tebal' });
    await R.sorot([teksBlok(0, 'Kiri'), teksBlok(0, 'Kanan')], { k: 81, w: 'Kiri,', nama: 'letak teks', tepi: 3 });
    await R.klik(teksBlok(0, 'Tengah'), { k: 81, w: 'Tengah,', nama: 'Tengah' });
    await R.sorot(teksBlok(0, 'Warna'), { k: 82, w: 'Warna', nama: 'Warna', tepi: 3 });
  },
  s10: async (R) => {
    await siap(R); await R.segmen('10');
    await R.klik({ css: 'button', t: 'Hitung Mundur' }, { k: 83, w: 'Hitung', nama: 'Hitung Mundur', muat: 'Teks saat waktu habis' });
    const w = isiBlok(1, 0), a = isiBlok(1, 1), h = isiBlok(1, 2);
    await R.gulir(a, 380, { k: 84, w: 0, ms: 500 }); await R.klik(w, { k: 84, w: 'Target', nama: 'Target Waktu', aksi: () => nilai(R, w, TUTUP), ...di });
    const kosong = async (d) => { await (await R.el(d)).evaluate((e) => { e.focus({ preventScroll: true }); e.select(); }); };
    await R.klik(a, { k: 85, w: 'atas', nama: 'Teks di atas' }); await kosong(a); await R.ketik('PO tutup dalam', { k: 85, w: 'PO', per: 0.06 });
    await R.klik(h, { k: 86, w: 'waktu', nama: 'Teks saat waktu habis' }); await kosong(h); await R.ketik('PO sudah ditutup', { k: 86, w: 'PO', per: 0.06 }); await lepas(R);
    await R.sorot(blok(1), { k: 87, w: 'hanya', nama: 'hanya tampilan', tepi: 0 });
    const t = { css: 'button', t: 'Tambah Tombol' }; await R.gulir(t, 400, { k: 88, w: 0, ms: 450 }); await R.klik(t, { k: 88, w: 'Tambah', nama: 'Tambah Tombol', muat: 'Tulisan Tombol' });
    const b = isiBlok(2, 0); await R.gulir(b, 330, { k: 89, w: 0, ms: 400 }); await R.klik(b, { k: 89, w: 'Tulisan', nama: 'Tulisan Tombol' }); await kosong(b); await R.ketik('Pesan Sekarang', { k: 89, w: 'misalnya', per: 0.08 }); await lepas(R);
    await R.klik(teksBlok(2, 'Pilih'), { k: 90, w: 'Pilih,', nama: 'Pilih', muat: 'Pilih Tujuan Link' });
    const pt = (t) => ({ css: 'button.rounded-full', t }); await R.sorot([pt('Halaman'), pt('Produk'), pt('Kategori'), pt('Merek')], { k: 91, w: 'Halaman,', nama: 'pilihan tujuan', tepi: 3 });
    await R.sorot(pt('URL Manual'), { k: 92, w: 'URL', nama: 'URL Manual', tepi: 3 });
    await R.klik(pt('Produk'), { k: 93, w: 'Produk,', nama: 'Produk', muat: 'Tunik Alnaira' });
    await R.ketik('Gamis', { k: 93, w: 'cari', per: 0.09 }); await R.klik({ css: 'button', t: /^Gamis Nayra/ }, { k: 93, w: 'namanya.', nama: 'Gamis Nayra' });
    await R.sorot([{ css: '[aria-label="Naikkan blok"]', dalam: blok(2) }, { css: '[aria-label="Turunkan blok"]', dalam: blok(2) }], { k: 94, w: 'panah', nama: 'panah atas dan bawah', tepi: 3 });
    await R.sorot({ css: '[aria-label="Hapus blok"]', dalam: blok(2) }, { k: 95, w: 'tempat', nama: 'tempat sampah', tepi: 4 });
  },
  s11: async (R) => {
    await siap(R); await R.segmen('11'); const H = { css: 'h2', t: /^kondisi muncul/i };
    await R.gulir(H, 230, { k: 96, w: 0, ms: 700 }); await R.sorot(H, { k: 97, w: 'Kondisi', nama: 'Kondisi Muncul', tepi: 5 });
    for (const [k, t, w] of [[98, 'Semua pengunjung', 'Semua'], [99, 'Belum login', 'Belum'], [100, 'Sudah login', 'Sudah']]) await R.sorot(radio(t), { k, w, nama: t, tepi: 0 });
    await R.klik(radio('Grup reseller'), { k: 101, w: 'terakhir', nama: 'grup tertentu', muat: 'Pilih grup reseller:' });
    await R.sorot({ css: 'label', t: 'Agen' }, { k: 101, w: 'Agen.', nama: 'Agen', tepi: 3 });
    await R.klik(radio('Semua pengunjung'), { k: 102, w: 'Semua', nama: 'Semua pengunjung' });
  },
  s12: async (R) => {
    await siap(R); await R.segmen('12'); const K = 'Semua halaman storefront', H = { css: 'h2', t: /^muncul di halaman/i };
    await R.gulir(H, 220, { k: 103, w: 0, ms: 700 }); await R.sorot(H, { k: 103, w: 'halaman', nama: 'Muncul di Halaman', tepi: 5 });
    await R.sorot(hal(K), { k: 104, w: 'semua', nama: K, tepi: 0 });
    await R.sorot({ css: 'div.grid', dalam: kartu('Muncul di Halaman') }, { k: 105, w: 'terganggu', nama: 'pilihan halaman', tepi: 2 });
    await R.klik(hal('Beranda'), { k: 106, w: 'Beranda', nama: 'Beranda' });
    await R.sorot({ css: 'div.grid', dalam: kartu('Muncul di Halaman') }, { k: 107, w: 'keranjang,', nama: 'keranjang tidak ada di sini', tepi: 2 });
    await R.sorot(hal('Tagihan'), { k: 108, w: 'Tagihan.', nama: 'Tagihan', tepi: 1 });
  },
  s13: async (R) => {
    await siap(R); await R.segmen('13');
    await R.gulir(pilihFrek, 300, { k: 109, w: 0, ms: 700 }); await bukaPilihan(R, pilihFrek, { k: 109, w: 'muncul', nama: 'frekuensi tampil' });
    await R.sorot(baris(/^Sekali per sesi/), { k: 110, w: 'Sekali', nama: 'Sekali per sesi', tepi: 0 });
    await R.sorot(baris('Sekali per hari'), { k: 111, w: 'Sekali', nama: 'Sekali per hari', tepi: 0 });
    await R.sorot(baris('Setiap membuka halaman'), { k: 112, w: 'Setiap', nama: 'Setiap membuka halaman', tepi: 0 });
    await ambil(R, 'Sekali per hari', { k: 113, w: 'Sekali' });
    await R.sorot({ css: 'label', t: /^Jeda tampil/, dalam: kf }, { k: 114, w: 'Jeda', nama: 'Jeda tampil', tepi: 4 });
    await R.klik(jeda, { k: 115, w: 0.15, nama: 'jeda' }); await (await R.el(jeda)).evaluate((e) => e.select()); await R.ketik('3', { k: 115, w: '3,' }); await lepas(R);
    await R.gulir(tgl(1), 420, { k: 116, w: 0, ms: 400 }); await R.sorot([{ css: 'label', t: /^Mulai tampil/, dalam: kf }, tgl(1)], { k: 116, w: 'Mulai', nama: 'Mulai tampil dan Berakhir', tepi: 4 });
    await R.klik(tgl(1), { k: 117, w: 'Berakhir', nama: 'Berakhir', aksi: () => nilai(R, tgl(1), TUTUP), ...di });
    await R.sorot({ css: 'p', t: /^Kosongkan keduanya/, dalam: kf }, { k: 118, w: 'berhenti', nama: 'berhenti sendiri', tepi: 4 });
  },
  s14: async (R) => {
    await siap(R); await R.segmen('14'); const P = kartu('Pratinjau'), pop = { css: 'div.rounded-2xl', dalam: P }, sim = { css: 'button', t: 'Simpan Popup' }, dlg = { css: '[role=dialog] > div' };
    await R.gulir(pop, 400, { k: 119, w: 0, ms: 800 }); await R.sorot({ css: 'h2', t: /^pratinjau$/i }, { k: 119, w: 'Pratinjau.', nama: 'Pratinjau', tepi: 5 });
    await R.sorot({ css: 'div.space-y-3', dalam: pop }, { k: 120, w: 'tulisannya', nama: 'tulisan dan tombol', tepi: 0 });
    await R.gulir(sim, 480, { k: 121, w: 0, ms: 450 }); await R.klik(sim, { k: 121, w: 'Simpan', nama: 'Simpan Popup', muat: 'Ajakan daftar akun' });
    R.D.tunda = 9999; await toko(R, '/'); await R.diam({ k: 122, w: 'tokonya', label: 'toko' });
    R.D.tunda = 0; await toko(R, '/'); await R.el(dlg); await R.diam({ k: 123, w: 'popupnya', ...di });
    await R.sorot(dlg, { k: 123, w: 'muncul', nama: 'popup', tepi: 0 });
    await R.klik({ css: '[role=dialog] button', t: 'Pesan Sekarang' }, { k: 124, w: 'Pesan', nama: 'Pesan Sekarang', muat: async () => { await R.page.waitForURL(/product/); await R.el({ t: 'TUTUP PO' }, 30000); } });
    await toko(R, '/'); await R.el(dlg); await R.diam({ k: 125, w: 0.05, label: 'popup lagi' });
    await R.klik({ css: '[aria-label="Tutup popup"]' }, { k: 125, w: 'silang', nama: 'tanda silang', gerak: 'lebur' }); R.D.tunda = null;
  },
  s15: async (R) => {
    await G0(R, { popup: [T.POPUP_NAYRA({ delay_seconds: 3 }), ...T.POPUP] }); await R.buka(PT); await R.segmen('15'); const N = 'PO Gamis Nayra';
    await R.sorot(item(N), { k: 126, w: 'popup', nama: 'popup tadi', tepi: 0 });
    await R.sorot({ css: 'p', t: /^Beranda/, dalam: item(N) }, { k: 127, w: 'halaman,', nama: 'halaman dan penerima', tepi: 3 });
    await R.sorot({ css: 'p', t: /^Sekali per hari/, dalam: item(N) }, { k: 127, w: 'jadwal', nama: 'jadwal tampil', tepi: 3 });
    await R.sorot({ css: 'p', t: /^Popup muncul di halaman/ }, { k: 128, w: 'hanya', nama: 'satu popup dulu', tepi: 0 });
    await R.sorot(item(N), { k: 129, w: 'atas', nama: 'yang paling atas', tepi: 0 });
    await R.sorot([ikon(N, 'Naikkan prioritas'), ikon(N, 'Turunkan prioritas')], { k: 130, w: 'panah', nama: 'panah urutan', tepi: 3 });
    await R.klik({ css: 'button', t: /^Aktif/, dalam: item(N) }, { k: 131, w: 'Aktif', nama: 'Aktif', muat: { css: 'button', t: /^Nonaktif/, dalam: item(N) } });
    await R.sorot(ikon(N, 'Edit'), { k: 132, w: 'pensil', nama: 'pensil', tepi: 2 });
    await R.klik(ikon(N, 'Duplikat'), { k: 133, w: 'salinan', nama: 'salinan', muat: { t: /salinan/ } });
    await R.sorot({ css: 'button', t: /^Nonaktif/, dalam: item(`${N} \\(sal`) }, { k: 134, w: 'Nonaktif,', nama: 'Nonaktif', tepi: 3 });
    await R.sorot(ikon(`${N} \\(sal`, 'Hapus'), { k: 135, w: 'tempat', nama: 'tempat sampah', tepi: 2 });
  },
  s16: async (R) => {
    await siap(R); await R.segmen('16');
    await R.klik(R.nav('Akun'), { k: 137, w: 'Akun', nama: 'Akun', muat: 'Akun Saya' });
    const m = { css: 'main a, a', t: /^Template WhatsApp/ }; await R.gulir(m, 380, { k: 137, w: 'lagi,', ms: 600 });
    await R.klik(m, { k: 137, w: 'Template', nama: 'Template WhatsApp', muat: 'Kabar resi paket' });
    await R.sorot({ css: 'article', t: /^Isi pesan semua tombol/ }, { k: 138, w: 'membuka', nama: 'isi pesan semua tombol', tepi: 0 });
    await R.sorot({ css: 'p', t: 'Isi pesan semua tombol WhatsApp' }, { k: 139, w: 'isi', nama: 'isi pesan', tepi: 5 });
    await R.sorot({ css: 'p', t: /^Tiap tombol WhatsApp/ }, { k: 140, w: 'tetap', nama: 'pesan sudah terisi', tepi: 3 });
    await R.sorot({ css: 'div.grid-cols-2' }, { k: 141, w: 'empat', nama: 'empat kelompok', tepi: 2 });
    for (const [k, t, w, m] of [[142, 'Admin → Pembeli', 'Admin'], [143, 'Pembeli → Admin Toko', 'Pembeli', 'k'], [144, 'Bagikan & Katalog', 'Bagikan', 'k'], [145, 'Pusat Tindakan', 'Pusat', 'k']]) await (m ? R.klik(wt(t), { k, w, nama: t, ...di }) : R.sorot(wt(t), { k, w, nama: t, tepi: 1 }));
    await R.sorot({ css: 'p,span', t: /^Pesan ke pelanggan dari tombol Chat WA/ }, { k: 145, w: 'tombol', nama: 'tombol Chat WA', tepi: 3 });
    await R.sorot({ css: 'span', t: /^Dipakai di:/ }, { k: 146, w: 'tertulis', nama: 'tombol pemakainya', tepi: 4 });
  },
  s17: async (R) => {
    await siap(R); await R.segmen('17'); const b = { css: 'button', t: /^Kabar resi paket/, dalam: kResi };
    await R.klik(wt('Admin → Pembeli'), { k: 147, w: 0.1, nama: 'Admin ke Pembeli', ...di });
    await R.gulir(b, 260, { k: 147, w: 'coba', ms: 700 }); await R.sorot(b, { k: 147, w: 'Kabar', nama: 'Kabar resi paket', tepi: 0 });
    await R.klik(b, { k: 148, w: 'Klik', nama: 'Kabar resi paket', muat: { css: 'article textarea' }, ...di });
    await R.sorot(kotakPesan, { k: 148, w: 'isi', nama: 'isi pesan', tepi: 2 });
    await R.sorot({ css: 'div.flex-wrap', dalam: kResi }, { k: 149, w: 'kurung', nama: 'tulisan kurung siku', tepi: 3 });
    await R.sorot(chip('[nama pelanggan]'), { k: 150, w: '[nama', nama: '[nama pelanggan]', tepi: 3 });
    await R.sorot(kotakPesan, { k: 151, w: 'bebas', nama: 'bebas diganti', tepi: 2 });
    await R.klik(kotakPesan, { k: 152, w: 'akhir,', nama: 'akhir pesan', aksi: (h) => h.evaluate((e) => { e.focus({ preventScroll: true }); e.setSelectionRange(e.value.length, e.value.length); }) });
    await R.page.keyboard.press('Enter'); await R.ketik('Jangan lupa rekam video saat buka paketnya ya, Kak.', { k: 153, w: 0.05, per: 0.052 }); await lepas(R);
    const p = { css: 'p.bg-emerald-50', dalam: kResi }; await R.gulir(p, 400, { k: 154, w: 0, ms: 600 }); await R.sorot(p, { k: 154, w: 'begini', nama: 'Pratinjau', tepi: 1 });
  },
  s18: async (R) => {
    await siap(R); await R.segmen('18'); const sim = { css: 'header button, button', t: 'Simpan' }, bdg = (t) => ({ css: 'span', t, dalam: kResi });
    await R.gulir(kotakPesan, 380, { k: 155, w: 0, ms: 600 }); await R.sorot({ css: 'div.flex-wrap', dalam: kResi }, { k: 155, w: 'kurung', nama: 'tulisan kurung siku', tepi: 3 });
    await R.sorot(kotakPesan, { k: 156, w: 'tempat', nama: 'kotak pesan', tepi: 2 }); await R.sorot({ css: 'div.flex-wrap', dalam: kResi }, { k: 156, w: 'tombolnya', nama: 'tombol di atas', tepi: 3 });
    await R.sorot([chip('[ekspedisi]'), chip('[nomor resi]')], { k: 157, w: 'gelap', nama: 'wajib ada', tepi: 3 });
    const g = await (await R.el(kotakPesan)).evaluate((e) => { const i = e.value.indexOf('[nomor resi]'); e.focus({ preventScroll: true }); e.setSelectionRange(i, i + 12); return i; }); if (g < 0) throw new Error('token tidak ada');
    await R.page.keyboard.press('Delete'); await R.el(bdg('perlu dibetulkan')); await R.diam({ k: 158, w: 'terhapus.', ...di, label: 'terhapus' });
    await R.sorot(bdg('perlu dibetulkan'), { k: 159, w: 'tanda', nama: 'perlu dibetulkan', tepi: 4 });
    await R.klik(chip('[nomor resi]'), { k: 160, w: '[nomor', nama: '[nomor resi]', ...di }); await lepas(R);
    await R.klik(sim, { k: 161, w: 'Simpan', nama: 'Simpan', muat: { t: /^Tersimpan\. 1 template/ } });
    await R.gulir(0, 0, { k: 162, w: 0, ms: 600 }); await R.sorot({ css: 'p', t: /^Tersimpan\./ }, { k: 162, w: 'menyimpan', nama: 'Tersimpan', tepi: 0 });
    await R.gulir({ css: 'button', t: /^Kabar resi paket/, dalam: kResi }, 300, { k: 163, w: 0, ms: 600 }); await R.sorot(bdg('diubah'), { k: 163, w: 'tanda', nama: 'diubah', tepi: 4 });
    const d = { css: 'button', t: 'Pakai Teks Bawaan', dalam: kResi }; await R.gulir(d, 430, { k: 164, w: 0, ms: 700 }); await R.sorot(d, { k: 164, w: 'Pakai', nama: 'Pakai Teks Bawaan', tepi: 2 });
    await R.gulir(0, 0, { k: 165, w: 0, ms: 800 }); await R.sorot({ css: 'p', t: /^Tersimpan\./ }, { k: 165, w: 'pesan', nama: 'pesan baru menyusul', tepi: 0 });
  },
  s19: async (R) => {
    await siap(R, { popup: [T.POPUP_NAYRA({ delay_seconds: 3 }), ...T.POPUP], notif: T.NOTIF() }); await letak(R, null); await R.segmen('19');
    await siap(R); await R.buka(BC); await R.diam({ k: 167, w: 0.1, label: 'Broadcast' }); await R.sorot(tab('Broadcast'), { k: 167, w: 'Broadcast.', nama: 'Broadcast', tepi: 2 });
    await R.klik(tab('Popup Toko'), { k: 168, w: 'Popup', nama: 'Popup Toko', muat: 'Info ganti rekening' });
    await R.buka(WA); await R.diam({ k: 169, w: 0.1, label: 'Template WhatsApp' }); const b = { css: 'button', t: /^Kabar resi paket/ }; await R.gulir(b, 380, { k: 169, w: 'satu', ms: 600 }); await R.sorot(b, { k: 169, w: 'resi,', nama: 'Kabar resi paket', tepi: 0 });
    await toko(R, '/notifications'); await R.diam({ k: 170, w: 0.1, label: 'notifikasi pelanggan' }); await R.sorot(kabar, { k: 170, w: 'PO', nama: 'broadcast PO', tepi: -4 });
    R.D.popup = [T.POPUP_NAYRA()]; await toko(R, '/'); await R.el({ css: '[role=dialog]' }); await R.diam({ k: 170, w: 'popup', label: 'popup PO' }); await R.sorot({ css: '[role=dialog] > div' }, { k: 171, w: 'pelanggan', nama: 'popup', tepi: 0 });
    R.D.popup = []; await toko(R, '/'); await R.diam({ k: 172, w: 0.1, label: 'toko' });
  },
};
