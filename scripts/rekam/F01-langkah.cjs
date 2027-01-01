/**
 * Langkah rekam F01 (program affiliate), dijalankan reel.cjs dari salinan aplikasi (kelolify.com dan contoh.kelolify.com diarahkan ke mesin sendiri). Semua isi akun
 * = tiruan (F01-tiruan.cjs), tidak ada tulisan yang sampai ke server, jadi tiap langkah berdiri sendiri dan boleh direkam ulang. Chat = gambaran sendiri, bukan
 * aplikasi aslinya. k = nomor kalimat, w = kata (atau detik). Satu potongan per langkah naskah (`potongPerLangkah`).
 */
const T = require('./F01-tiruan.cjs');
const K0 = 'https://kelolify.com', AF = `${K0}/affiliate`, LINK = 'kelolify.com/r/MAYA01';
const PESAN = `Tih, kemarin kamu cerita sering begadang ngerekap pesanan gamis dari chat, kan? Coba Kelolify deh. Pembelimu pilih barang dan pesan sendiri di website tokomu, tagihannya langsung tercatat. Bisa coba gratis 30 hari. Daftarnya di sini: ${LINK}`;
const JAWAB = '30 hari tanpa bayar. Isi formulir di link tadi, lalu Kelolify menghubungi lewat WhatsApp dan menyiapkan tokonya. Bayarnya nanti, kalau mau lanjut.';
const Y = 400;
const ke = async (R, u) => { await R.page.goto(u, { waitUntil: 'domcontentloaded', timeout: 60000 }); await R.tenang(); };
const akun = async (R, awal, masuk = true) => {
  R.D = await T(R.page, awal); const c = R.page.context(); await c.clearCookies(); await R.page.evaluate(() => { try { localStorage.clear(); sessionStorage.clear(); } catch {} });
  if (masuk) { await c.addCookies([{ name: 'sb-kelolify-affiliate-auth-token', value: 'x', domain: 'kelolify.com', path: '/', secure: true }]); await ke(R, AF); await R.el(tab('Toko')); await R.jeda(300); }
};
/** Ganti keadaan akun Maya tanpa kamera (hari sudah berganti di cerita). */
const ganti = async (R, k, y = 0) => { R.D.akun = T.AKUN[k](); await ke(R, AF); await R.el(tab('Toko')); if (y) await R.page.evaluate((y) => scrollTo(0, y), y); await R.jeda(400); };
const btn = (t, n = 0) => ({ css: 'button, a, summary', t: t instanceof RegExp ? t : new RegExp(`^${t}$`), n });
const tab = (t) => ({ css: '[role=tab]', t });
const kol = (n) => ({ css: `input[name="${n}"]` });
const S = (R, d, k, w, nama, o = {}) => R.sorot(d, { k, w, nama, tepi: 4, ...o });
const K = (R, d, k, w, nama, o = {}) => R.klik(d, { k, w, nama, ...o });
const G = (R, d, k, w = 0, y = Y, ms = 600) => R.gulir(d, y, { k, w, ms });
const D = (R, k, w, label, o = {}) => R.diam({ k, w, label, ...o });
const isi = async (R, d, teks, k, w, w2, nama, o = {}) => { await K(R, d, k, w, nama); await R.ketik(teks, { k, w: w2, ...o }); };
const taruh = async (R, d, y) => { if (await (await R.el(d)).evaluate((e, y) => window.__siapGeser(e, y), y)) await R.page.evaluate(() => window.__posisi(1)); await R.jeda(300); };

// ───────── Lapisan gambaran: chat, daftar teman, bilah alamat, kertas ─────────
const e0 = (x) => x.replace(/[&<>]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' })[c]).replace(/(https:\/\/)?kelolify\.com\/r\/MAYA01/g, (m) => `<u class="lk">${m}</u>`);
const lapis = async (R, html) => { await R.page.evaluate((h) => {
  document.getElementById('lapis')?.remove(); if (!h) return; const d = document.createElement('div'); d.id = 'lapis';
  d.innerHTML = `<style>#lapis{position:fixed;inset:0;z-index:2147483600;font-family:Inter,Roboto,sans-serif;color:#222126;background:#ECE7DF;overflow:hidden}#lapis *{box-sizing:border-box}
    #lapis .kp{position:absolute;left:0;right:0;top:0;height:96px;background:#fff;display:flex;align-items:flex-end;gap:12px;padding:0 18px 14px;box-shadow:0 1px 2px rgba(0,0,0,.12);z-index:2}#lapis .kp b{font-size:18px;line-height:42px}
    #lapis .av{width:42px;height:42px;border-radius:50%;color:#fff;display:grid;place-items:center;font-weight:700;font-size:18px;flex:none}
    #lapis .bb{max-width:312px;padding:11px 14px;font-size:16px;line-height:1.42;white-space:pre-wrap;overflow-wrap:anywhere;box-shadow:0 1px 1px rgba(0,0,0,.12)}#lapis .ms{align-self:flex-start;background:#fff;border-radius:4px 14px 14px 14px}#lapis .kl{align-self:flex-end;background:#D9F5CF;border-radius:14px 4px 14px 14px}
    #lapis .is{position:absolute;left:0;right:0;top:112px;padding:0 12px;display:flex;flex-direction:column;gap:10px}#lapis .lk{color:#1F5FBF;text-decoration:underline}
    #lapis .tl{position:absolute;left:10px;right:10px;bottom:150px;display:flex;gap:8px;align-items:flex-end}#lapis #tulis{flex:1;background:#fff;border-radius:22px;padding:12px 16px;min-height:48px;font-size:16px;line-height:1.42;white-space:pre-wrap;overflow-wrap:anywhere;box-shadow:0 1px 2px rgba(0,0,0,.15)}
    #lapis #kirim{width:48px;height:48px;border-radius:50%;background:#25D366;display:grid;place-items:center;flex:none}#lapis .kr{display:inline-block;width:2px;height:20px;background:#27228F;vertical-align:-4px;margin-left:1px}</style>${h}`;
  document.body.appendChild(d);
}, html); await R.jeda(150); };
const WARNA = { Ratih: '#8C3B5A', 'Bu Sari': '#3F6B57', Maya: '#27228F', 'Tim Kelolify': '#27228F' };
const av = (n, w = WARNA[n] ?? '#7A7884') => `<span class="av" style="background:${w}">${n.replace(/^Bu /, '')[0]}</span>`;
const PESAWAT = '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#222126" stroke-width="2" stroke-linejoin="round"><path d="M4 12 L20 4 L14 20 L11 13 Z"/></svg>';
/** Chat dengan `nama`: [[pengirim 'ms' masuk | 'kl' keluar, teks], …]; `tulis` = pesan yang sedang disunting (string kosong = kolom kosong). */
const chat = (R, nama, isi, tulis) => lapis(R, `<div class="kp"><span style="font-size:24px;line-height:42px">←</span>${av(nama)}<b>${nama}</b></div><div class="is">${isi.map(([s, t], i) => `<div class="bb ${s}" data-c="${i}">${e0(t)}</div>`).join('')}</div>${tulis === undefined ? '' : `<div class="tl"><div id="tulis">${tulis ? e0(tulis) : '<span style="color:#7a7884">Tulis pesan</span>'}${tulis ? '<i class="kr"></i>' : ''}</div><div id="kirim">${PESAWAT}</div></div>`}`);
const C = (i) => ({ css: `#lapis [data-c="${i}"]` }), TULIS = { css: '#tulis' }, KIRIM = { css: '#kirim' };
const TEMAN = ['Ratih', 'Bu Sari', 'Tante Lina', 'Grup Arisan RT', 'Mbak Wulan'];
const pilihTeman = (R) => lapis(R, `<div class="kp"><span style="font-size:24px;line-height:42px">←</span><b>Kirim ke…</b></div><div style="position:absolute;inset:96px 0 0;background:#fff;padding-top:8px">${TEMAN.map((n, i) => `<div data-t="${i}" style="display:flex;align-items:center;gap:14px;height:72px;padding:0 18px;border-bottom:1px solid #22212614">${av(n)}<span style="font-size:17px;font-weight:600">${n}</span></div>`).join('')}</div>`);
const TM = (i) => ({ css: `#lapis [data-t="${i}"]` });
/** Browser HP: bilah alamat di atas; `badan` = isi di bawahnya. */
const bilah = (alamat, kr) => `<div style="position:absolute;left:0;right:0;top:0;height:84px;background:#fff;display:flex;align-items:flex-end;padding:0 14px 12px;box-shadow:0 1px 3px rgba(0,0,0,.15);z-index:3"><div id="alamat" style="flex:1;height:44px;border-radius:22px;background:#ECEBEF;display:flex;align-items:center;padding:0 18px;font-size:17px;font-weight:600">${alamat}${kr ? '<i class="kr"></i>' : ''}</div></div>`;
/** Kertas di atas halaman: [tulisan, keterangan, gaya?]; `n` baris pertama yang tampil, `aktif` = baris yang ditebalkan. */
const kertas = (R, judul, baris, n = baris.length, aktif = -1) => lapis(R, `<div style="position:absolute;inset:0;background:#ECEBEF"></div><div id="kertas" style="position:absolute;left:18px;right:18px;top:200px;background:#fff;border-radius:4px;box-shadow:5px 6px 0 rgba(39,34,143,.13);padding:22px 20px 10px"><div style="font-size:21px;line-height:1.25;font-weight:800;color:#27228F;padding-bottom:14px;border-bottom:2px solid #27228F">${judul}</div>${baris.map(([a, b, g = ''], i) => `<div data-b="${i}" style="visibility:${i < n ? 'visible' : 'hidden'};padding:15px 0;border-bottom:${i < baris.length - 1 ? '1px solid #2221261f' : '0'};opacity:${aktif >= 0 && aktif !== i ? 0.42 : 1}"><div style="font-size:18px;font-weight:700;${g === 'min' ? 'color:#B3261E' : ''}">${a}</div>${b ? `<div style="font-size:16px;line-height:1.4;margin-top:4px;color:#222126cc">${b}</div>` : ''}</div>`).join('')}</div>`);
const B = (i) => ({ css: `#lapis [data-b="${i}"]` });
const baris = (nama) => ({ css: 'li', t: new RegExp(`^${nama}`) }), diBaris = (nama, t) => ({ t, dalam: baris(nama) });
const SALDO = { css: 'section[aria-labelledby="saldo-judul"] p.platform-cond' };
const DUA = ['Dua cara supaya teman tercatat', [['Cara 1: teman isi formulir', 'Dia membuka link Anda, lalu mengisi datanya sendiri.'], ['Cara 2: Kenalkan teman', 'Anda yang mengisi datanya di akun affiliate.']]];

module.exports = {
  s01: async (R) => {
    await akun(R, 'baru', false); await ke(R, AF); await lapis(R, `<div style="position:absolute;inset:0;background:#fff"></div>${bilah('', true)}`); await R.segmen('01');
    const no = R.butir().length; void no;
    const A = 'kelolify.com/affiliate'; for (const [i, w] of [[4, 0.45], [8, 0.8], [12, 1.2], [15, 1.7], [19, 2.2], [22, 2.7]]) { await lapis(R, `<div style="position:absolute;inset:0;background:#fff"></div>${bilah(A.slice(0, i), true)}`); await D(R, 11, w, `alamat ${i}`, { tempat: true }); }
    await lapis(R, ''); await D(R, 11, 'HP', 'halaman affiliate');
    await K(R, btn('Daftar Affiliate Gratis'), 12, 'Affiliate', 'Daftar Affiliate Gratis', { muat: async () => { await R.jeda(900); } });
    await S(R, { t: 'Ambil link pribadi Anda' }, 13, 'daftar', 'formulir daftar');
    await isi(R, kol('name'), 'Maya', 14, 'nama', 0.68, 'Nama', { per: 0.07 }); await isi(R, kol('whatsapp'), T.WA, 14, 'nomor', 'WhatsApp', 'Nomor WhatsApp', { per: 0.06 });
    await isi(R, kol('password'), 'gamisku2027', 15, 0.5, 0.7, 'Password', { per: 0.09 }); await S(R, { t: /^Minimal 8 karakter/ }, 15, 'minimal', 'Minimal 8 karakter', { w2: 'saldo.' });
    await K(R, btn('Ambil Link Saya'), 16, 'Ambil', 'Ambil Link Saya', { muat: tab('Bagikan') });
    await S(R, { css: 'h1', t: 'Maya' }, 17, 'Maya', 'akun Maya'); const L = { t: LINK };
    await G(R, L, 17, 'lengkap', 420, 450); await S(R, { t: 'Link pribadi Anda', naik: 2 }, 17, 'link', 'Link pribadi Anda'); await S(R, L, 18, 'link', 'link Maya', { w2: 'Maya.' });
  },
  s02: async (R) => {
    await akun(R, 'baru'); await R.segmen('02'); const os = btn('Online shop'), bs = btn('Brand sendiri'), kw = btn('Kirim ke WhatsApp');
    await S(R, tab('Bagikan'), 23, 'tab', 'tab Bagikan'); await G(R, 'Ajak lewat WhatsApp', 24, 'Gulir', 150, 800); await S(R, 'Ajak lewat WhatsApp', 24, 'Ajak', 'Ajak lewat WhatsApp'); await S(R, [os, bs], 24, 'pilih', 'usaha teman Anda');
    await K(R, os, 25, 'Online', 'Online shop'); await K(R, bs, 26, 'Brand', 'Brand sendiri'); await S(R, { css: 'p.whitespace-pre-line' }, 26, 'Pesannya', 'pesan untuk brand');
    await K(R, os, 27, -0.05, 'Online shop', { gerak: 'lebur' }).catch(() => {}); await G(R, kw, 27, 0.1, 470, 300);
    await K(R, kw, 27, 'Kirim', 'Kirim ke WhatsApp', { gerak: 'lebur', muat: () => pilihTeman(R) }); const asli = `Halo Kak, aku mau sharing nih.\n\nAda website yang menurutku cocok buat membantu mengelola online shop Kakak. Namanya Kelolify.\n\nCoba cek juga website Kelolify:\n${LINK}`;
    await K(R, TM(0), 27, 'nama', 'Ratih', { gerak: 'lebur', muat: () => chat(R, 'Ratih', [], asli) });
    await S(R, TULIS, 28, 'pesannya', 'pesan yang disiapkan'); await chat(R, 'Ratih', [], LINK); await D(R, 28, 'ubah', 'pesan dikosongkan', { tempat: true });
    const awal = PESAN.replace(LINK, ''), kata = awal.trim().split(' '); // pesan baru muncul kata demi kata di depan link
    const tulis = async (n, k, w) => { await chat(R, 'Ratih', [], `${kata.slice(0, n).join(' ')} ${LINK}`); await D(R, k, w, `ketik ${n} kata`, { tempat: true }); };
    await tulis(1, 29, 'namanya,'); await tulis(4, 29, 'sebut'); await tulis(7, 29, 'kerepotan'); await tulis(10, 29, 'pernah'); await tulis(13, 29, 'ceritakan.');
    await S(R, TULIS, 30, 'sering', 'begadang merekap pesanan gamis');
    for (const [n, w] of [[16, 0.2], [21, 0.7], [26, 1.2], [31, 1.7], [36, 2.2], [kata.length, 2.6]]) await tulis(n, 31, w);
    await S(R, { css: '#tulis .lk' }, 32, 'link-nya', 'link tetap ada', { w2: 'diubah.' });
    await lapis(R, ''); const J = 'Gambar dengan QR link Anda'; await R.page.evaluate(() => scrollTo(0, 900)); await taruh(R, J, 330); await R.jeda(500); await D(R, 33, 0.05, 'gambar QR');
    await S(R, { css: 'img[alt^="Gambar promosi"]' }, 33, 'gambar', 'gambar ber-QR'); const url = await R.page.evaluate(() => document.querySelector('img[alt^="Gambar promosi"]').src);
    await K(R, btn('Bagikan Gambar'), 34, 'Bagikan', 'Bagikan Gambar', { gerak: 'lebur', muat: async () => { await lapis(R, `<div class="kp"><span style="font-size:24px;line-height:42px">←</span><b>Status saya</b></div><div style="position:absolute;inset:96px 0 0;background:#222126"><img id="promo" src="${url}" style="position:absolute;left:25px;top:60px;width:340px;border-radius:4px"></div><div id="qr" style="position:absolute;left:0;top:0"></div>`); await R.jeda(400); } });
    await R.page.evaluate(() => { const b = document.getElementById('promo').getBoundingClientRect(), q = document.getElementById('qr'); Object.assign(q.style, { left: `${b.x + b.width * 0.055}px`, top: `${b.y + b.height * 0.755}px`, width: `${b.width * 0.27}px`, height: `${b.height * 0.205}px` }); });
    await S(R, { css: '#qr' }, 34, 'QR', 'QR link pribadi', { tepi: 0 });
  },
  s03: async (R) => {
    const P = [['kl', PESAN], ['ms', 'Coba gratisnya bagaimana?']]; await akun(R, 'baru'); await taruh(R, 'Coba gratisnya bagaimana?', 420); await chat(R, 'Ratih', P.slice(0, 1), ''); await R.segmen('03');
    await chat(R, 'Ratih', P, ''); await D(R, 35, 'membalas,', 'balasan Ratih', { tempat: true }); await S(R, C(1), 35, 'Coba', 'pertanyaan Ratih');
    await lapis(R, ''); await D(R, 36, 'jawabannya', 'akun Maya'); await S(R, 'Kalau teman bertanya', 36, 'Kalau', 'Kalau teman bertanya');
    const Q = btn('Coba gratisnya bagaimana\\?'), sj = { ...btn('Salin Jawaban') }; await K(R, Q, 37, 'Buka', 'buka pertanyaan', { muat: sj });
    await K(R, sj, 37, 'Salin', 'Salin Jawaban', { aksi: async (h) => { await h.evaluate((e) => { navigator.clipboard.writeText = async () => {}; e.click(); }); }, muat: async () => { await R.jeda(250); } });
    await chat(R, 'Ratih', P, JAWAB); await D(R, 37, 'tempel', 'jawaban ditempel'); await K(R, KIRIM, 38, 'Anda', 'kirim jawaban', { muat: () => chat(R, 'Ratih', [...P, ['kl', JAWAB]], '') });
    await S(R, C(2), 38, 'hafal', 'jawaban siap pakai'); await chat(R, 'Ratih', [...P.slice(1), ['kl', JAWAB], ['ms', 'Oh gitu. Kalau mau tanya lebih banyak?'], ['kl', 'Nanti tim Kelolify yang jelasin, Tih.']], ''); await D(R, 39, 0.05, 'tanya lebih banyak', { tempat: true }); await S(R, C(3), 39, 'tim', 'tim Kelolify yang menjelaskan');
  },
  s04: async (R) => {
    await akun(R, 'baru', false); await ke(R, `${K0}/r/MAYA01`); await chat(R, 'Ratih', [['kl', JAWAB], ['ms', 'Boleh deh, aku mau coba.']], ''); await R.segmen('04');
    await S(R, C(1), 40, 'tertarik.', 'Ratih tertarik'); await kertas(R, ...DUA); await D(R, 40, 'Sekarang', 'dua cara'); await S(R, B(0), 40, 'dua', 'cara 1', { w2: 'cara' }); await S(R, B(1), 40, 'supaya', 'cara 2');
    await kertas(R, ...DUA, 2, 0); await D(R, 41, 0.05, 'cara 1', { tempat: true }); await S(R, B(0), 41, 'Ratih', 'Ratih mengisi formulir');
    await chat(R, 'Maya', [['ms', PESAN]], ''); await D(R, 42, -0.1, 'HP Ratih'); await K(R, { css: '#lapis .lk' }, 42, 'link', 'link dari Maya', { muat: () => lapis(R, '') });
    await K(R, btn(/^Coba Gratis 30 Hari/), 42, 'Coba', 'Coba Gratis 30 Hari', { muat: async () => { await R.jeda(900); await R.page.addStyleTag({ content: '.fixed.bottom-0{display:none!important}' }); await taruh(R, kol('organization'), 330); } });
    await isi(R, kol('name'), 'Ratih', 43, 0.6, 0.82, 'Nama', { per: 0.07 }); await isi(R, kol('organization'), 'Gamis Ratih', 43, 'nama#2', 'toko,', 'Nama toko', { per: 0.05 }); await isi(R, kol('whatsapp'), '081388005678', 43, 'nomor', 'WhatsApp-nya.', 'WhatsApp', { per: 0.045 });
    const kode = { t: /^Kode rekomendasi MAYA01/ }; await G(R, kode, 44, 0.05, 420, 500); await S(R, kode, 44, 'kode', 'kode rekomendasi'); await S(R, kode, 45, 'tulisan', 'tulisan kode rekomendasi');
    await K(R, btn(/^Daftar & Jadwalkan/), 46, 'Daftar', 'Daftar & Jadwalkan Penyiapan', { muat: async () => { await R.el(kol('alamat-toko')); await R.jeda(900); } });
    const al = kol('alamat-toko'); await G(R, al, 47, 0.05, 330, 450); await K(R, al, 47, 'mengisi', 'Alamat toko', { aksi: async (h) => { await h.tap(); await h.evaluate((e) => { Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set.call(e, ''); e.dispatchEvent(new Event('input', { bubbles: true })); }); } });
    await R.ketik('gamisratih', { k: 47, w: 'alamat', per: 0.09 }); await R.jeda(900); await D(R, 47, 'dia#2', 'alamat bisa dipakai', { tempat: true }); await isi(R, kol('email'), 'ratih@contoh.id', 48, 'Email', 'admin', 'Email admin', { per: 0.06 }); await S(R, { t: /^Dipakai untuk masuk/ }, 48, 'dipakai', 'Dipakai untuk masuk');
    const sd = btn('Simpan Data Toko'); await G(R, btn('Pilih Logo'), 49, 0.02, 360, 350); await S(R, { css: '[aria-labelledby="logo-toko-label"]' }, 49, 'boleh', 'Logo toko (opsional)'); await K(R, sd, 49, 'Simpan', 'Simpan Data Toko', { muat: async () => { await R.el(/^Alamat gamisratih/); await R.jeda(700); } });
    await S(R, { t: /^Alamat gamisratih/, naik: 1 }, 50, 'sudah', 'pendaftaran diterima');
  },
  s05: async (R) => {
    await akun(R, 'dibagikan'); await kertas(R, ...DUA, 2, 1); await R.segmen('05'); await S(R, B(1), 51, 'Anda', 'cara 2'); await S(R, B(1), 52, 'cocok', 'cocok kalau belum sempat isi');
    const P = [['ms', 'Aku berminat, Maya. Tapi belum sempat isi formulirnya.'], ['kl', 'Boleh nomornya dihubungi tim Kelolify?'], ['ms', 'Boleh, silakan.']];
    await chat(R, 'Bu Sari', P.slice(0, 1), ''); await D(R, 53, 0.05, 'chat Bu Sari'); await S(R, C(0), 53, 'pemilik', 'Bu Sari berminat'); await chat(R, 'Bu Sari', P.slice(0, 2), ''); await D(R, 54, 'izin', 'minta izin', { tempat: true }); await S(R, C(1), 54, 'Boleh', 'minta izin dulu');
    await chat(R, 'Bu Sari', P, ''); await D(R, 55, 0.05, 'Bu Sari setuju', { tempat: true }); await lapis(R, ''); await D(R, 55, 'buka', 'akun Maya', { w: 0.95 });
    await K(R, tab('Bagikan'), 55, 'Bagikan,', 'tab Bagikan', { muat: 'Kenalkan teman' }); await G(R, kol('friend-store'), 55, 'gulir', 400, 1100); await S(R, 'Kenalkan teman', 55, 'Kenalkan', 'Kenalkan teman');
    await isi(R, kol('friend-name'), 'Bu Sari', 56, 'nama', 'Bu', 'Nama teman', { per: 0.07 }); await isi(R, kol('friend-store'), 'Sari Hijab', 56, 'nama#2', 'brand,', 'Nama brand atau toko', { per: 0.05 }); await isi(R, kol('friend-whatsapp'), '081299004321', 56, 'nomor', 'WhatsApp-nya.', 'Nomor WhatsApp teman', { per: 0.045 });
    const ct = { css: 'input[type=checkbox]' }, kr = btn('Kirim'); await G(R, kr, 57, 0, 480, 350); await K(R, ct, 57, 'kalau', 'setuju dihubungi'); await K(R, kr, 57, 'Kirim.', 'Kirim', { muat: /^Teman Anda sudah tercatat/ });
    await S(R, { t: /^Teman Anda sudah tercatat/ }, 58, 'sudah', 'sudah tercatat'); await kertas(R, ...DUA); await D(R, 59, 0.05, 'pilih satu cara'); await S(R, [B(0), B(1)], 59, 'salah', 'salah satu cara');
  },
  s06: async (R) => {
    await akun(R, 'tercatat'); await R.ketuk(tab('Bagikan')); await R.segmen('06'); await K(R, tab('Toko'), 60, 'tab', 'tab Toko', { muat: 'Hasil ajakan Anda' });
    await G(R, baris('Sari Hijab'), 61, 0, 380, 450); await S(R, baris('Gamis Ratih'), 61, 'Ratih', 'Gamis Ratih'); await S(R, baris('Sari Hijab'), 61, 'Bu', 'Sari Hijab');
    await S(R, diBaris('Gamis Ratih', 'Belum membuka toko'), 62, 'Belum', 'Belum membuka toko'); await S(R, diBaris('Gamis Ratih', /^Rekomendasi Anda berlaku/), 63, 'berlaku', 'berlaku 90 hari');
    await chat(R, 'Tim Kelolify', [['ms', 'Halo Kak Ratih, kami dari Kelolify. Tokonya kami siapkan, ya.'], ['kl', 'Siap, terima kasih.']], ''); await D(R, 64, 0.05, 'HP Ratih'); await S(R, C(0), 64, 'menghubungi', 'dihubungi tim Kelolify');
    await ke(R, 'https://contoh.kelolify.com/'); await R.jeda(700); const foto = (await R.page.screenshot({ type: 'png' })).toString('base64');
    await lapis(R, `<img src="data:image/png;base64,${foto}" style="position:absolute;left:0;top:84px;width:390px">${bilah('gamisratih.kelolify.com')}`); await R.jeda(500); await D(R, 65, 'toko', 'toko Ratih', { w: 'kemudian,' });
    const bn = await R.page.evaluate(() => { const b = [...document.querySelectorAll('div')].find((e) => /aspect-\[5\/2\]/.test(e.className)).getBoundingClientRect(); return [b.x, b.y + 84, b.width, b.height]; });
    await R.page.evaluate(([x, y, w, h]) => { for (const [id, a, b, c, d] of [['bn', 0, 0, 1, 1], ['nm', 0.04, 0.46, 0.5, 0.26], ['lg', 0.045, 0.17, 0.115, 0.28]]) { const e = document.createElement('div'); e.id = id; e.style.cssText = `position:absolute;left:${x + w * a}px;top:${y + h * b}px;width:${w * c}px;height:${h * d}px`; document.getElementById('lapis').appendChild(e); } }, bn);
    await S(R, { css: '#bn' }, 65, 'Ratih', 'toko Ratih', { tepi: 0 }); await S(R, { css: '#nm' }, 66, 'nama,', 'nama toko', { tepi: 1 }); await S(R, { css: '#lg' }, 66, 'logo,', 'logo toko', { tepi: 1 }); await S(R, { css: '#alamat' }, 66, 'alamat', 'alamat toko');
    await ganti(R, 'coba'); await taruh(R, baris('Gamis Ratih'), 420); await D(R, 67, 0.05, 'akun Maya'); await S(R, diBaris('Gamis Ratih', 'Uji coba'), 67, 'statusnya', 'Uji coba'); await S(R, diBaris('Gamis Ratih', /^Sampai 6 Feb/), 68, 'mencoba', 'uji coba 30 hari');
    await chat(R, 'Ratih', [['kl', 'Tih, gimana tokonya? Ada yang masih bingung?'], ['ms', 'Pembeli sudah mulai pesan lewat website. Cara atur ongkirnya gimana, ya?'], ['kl', 'Tanya tim Kelolify aja, nanti dibantu.']], ''); await D(R, 69, 0.05, 'chat Ratih'); await S(R, C(0), 69, 'tanyakan', 'tanyakan kabarnya'); await S(R, C(1), 69, 'masih', 'yang masih bingung');
  },
  s07: async (R) => {
    await akun(R, 'cobaDua'); await chat(R, 'Ratih', [['ms', 'Uji cobaku sudah selesai. Aku lanjut langganan, ya.'], ['kl', 'Alhamdulillah, semoga makin lancar.']], ''); await R.segmen('07'); await S(R, C(0), 70, 'lanjut', 'Ratih lanjut berlangganan');
    await ganti(R, 'ratih'); await taruh(R, baris('Gamis Ratih'), 420); await D(R, 71, 0.05, 'akun Maya'); await S(R, diBaris('Gamis Ratih', 'Berlangganan'), 71, 'statusnya', 'Berlangganan');
    await R.gulir(0, 0, { k: 72, w: 0, ms: 450 }); await S(R, SALDO, 72, 'langsung', 'saldo Rp200.000'); await ganti(R, 'berdua'); await D(R, 73, 'jadi', 'saldo Rp400.000', { tempat: true }); await S(R, SALDO, 73, 'saldo', 'saldo Rp400.000');
    await kertas(R, 'Kapan fee-nya masuk?', [['Lanjut berlangganan', 'Fee awal masuk saldo Anda.'], ['Berhenti saat uji coba', 'Tidak ada fee.', 'min']]); await D(R, 74, 0.05, 'kapan fee masuk'); await S(R, B(1), 74, 'berhenti', 'berhenti saat uji coba');
  },
  s08: async (R) => {
    await akun(R, 'berdua'); await taruh(R, baris('Sari Hijab'), 380); await R.segmen('08'); await S(R, [baris('Sari Hijab'), baris('Gamis Ratih')], 75, 'Ratih', 'membayar langganan lagi');
    await ganti(R, 'bulan2'); await taruh(R, baris('Sari Hijab'), 380); await D(R, 76, 0.05, 'fee bulan kedua', { tempat: true }); const pm = (n) => ({ css: 'summary', dalam: baris(n) }); await S(R, pm('Sari Hijab'), 76, 'dapat', 'pemasukan Sari Hijab', { w2: 'dari' }); await S(R, pm('Gamis Ratih'), 76, 'pembayaran', 'pemasukan Gamis Ratih');
    await R.gulir(0, 0, { k: 77, w: 0, ms: 450 }); await S(R, SALDO, 77, 'bertambah', 'saldo bertambah'); await ganti(R, 'bulan3'); await D(R, 78, 0.3, 'bulan ketiga', { tempat: true }); await S(R, SALDO, 78, 'masuk', 'saldo bulan ketiga');
    await kertas(R, 'Tiap toko dihitung sendiri', [['Satu toko berhenti', 'Fee dari toko itu ikut berhenti.', 'min'], ['Toko lain', 'Fee-nya tetap masuk tiap bulan.']]); await D(R, 79, 0.05, 'satu toko berhenti'); await S(R, B(0), 79, 'satu', 'satu toko berhenti', { w2: 'berhenti,' }); await S(R, B(1), 79, 'toko#2', 'toko lain tetap jalan');
  },
  s09: async (R) => {
    await akun(R, 'bulan3'); await R.segmen('09'); await S(R, SALDO, 80, 'Saldo', 'saldo Maya'); await K(R, btn('Isi Rekening'), 81, 'Isi', 'Isi Rekening', { muat: kol('bank') });
    await G(R, kol('account-number'), 82, 0, 400, 180); await isi(R, kol('bank'), 'BCA', 82, 'bank', 0.85, 'Bank atau dompet digital', { per: 0.12 }); await isi(R, kol('account-number'), '8830012345', 82, 2.15, 2.36, 'Nomor rekening', { per: 0.055 }); await isi(R, kol('account-name'), 'Maya Lestari', 82, 'nama', 3.4, 'Nama pemilik rekening', { per: 0.06 });
    await K(R, btn('Simpan Rekening'), 83, 'Simpan', 'Simpan Rekening', { muat: 'Rekening Anda tersimpan.' }); await R.gulir(0, 0, { k: 83, w: 1.0, ms: 550 }); await K(R, btn('Tarik Saldo'), 83, 'Tarik', 'Tarik Saldo', { muat: kol('withdraw-amount') });
    await S(R, kol('withdraw-amount'), 84, 'nominalnya,', 'nominal yang ditarik'); await K(R, btn('Tarik Saldo'), 84, 'Tarik', 'Tarik Saldo', { muat: /^Penarikan Rp/ }); await S(R, { t: /^Penarikan Rp/ }, 85, 'mentransfernya', 'ditransfer paling lambat 7 hari');
  },
};
