/**
 * Langkah rekam A11 (dijalankan reel.cjs). `sNN` = potongan langkah NN. k = nomor kalimat, w = kata. Tidak ada yang tersimpan ke toko contoh:
 * tulisan ke server dicegat di A11-samarkan.js, "Setelan tersimpan." muncul dari jawaban tiruan. Karena itu tiap sNN boleh diulang.
 */
const WEB = '/admin/settings/website', NAMA = 'Rumah Naura', WA = '081200001111', T = { tempat: true };
const re = (t) => new RegExp('^' + t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
/** Kepala kartu (judul + keterangan), baris saklar, saklarnya, paragraf catatan. */
const judul = (t) => ({ css: 'article h3', t }), kepala = (t) => ({ css: 'article h3', t, naik: 2 }), grup = (t) => ({ css: 'section h2', t });
const kartu = (t) => ({ css: 'article', t: re(t) });
const baris = (t, k) => ({ css: 'label, div.bg-shell', t: re(t), ...(k ? { dalam: kartu(k) } : {}) });
const sak = (t, k) => ({ css: '[role=switch]', dalam: baris(t, k) });
const hari = (n, k) => ({ css: '[role=radio]', t: `${n} hari`, dalam: kartu(k) });
const nav = (t) => ({ css: 'nav a, nav button', t: new RegExp(`(^| )${t}$`), n: -1 });
const isi = async (R, d, v) => { await (await R.el(d)).evaluate((e) => { e.focus(); e.select(); }); await R.page.keyboard.press('Backspace'); if (v) await R.page.keyboard.type(v); await R.jeda(100); await R.page.evaluate(() => document.activeElement?.blur()); };
const pilih = async (R, d) => (await R.el(d)).evaluate((e) => { e.focus({ preventScroll: true }); e.select(); });
const lepas = (R) => R.page.evaluate(() => document.activeElement?.blur());
/** Saklar di luar kamera: pastikan menyala/mati tanpa menggeser halaman. */
const setel = async (R, d, on) => { const h = await R.el(d); await h.evaluate((e, on) => { if ((e.getAttribute('aria-checked') === 'true') !== on) e.click(); }, on); await R.jeda(150); };
/** Halaman Pengaturan Website dengan isian contoh, digeser supaya `d` berada di y. */
const web = async (R, d, y = 330, nama = NAMA) => { await R.buka(WEB); await isi(R, { css: '#wa-number' }, WA); if (nama) await isi(R, { css: '#store-name' }, nama); await letak(R, d, y); };
const letak = async (R, d, y) => { if (d) await (await R.el(d)).evaluate((e, y) => { const b = e.getBoundingClientRect(); scrollBy(0, b.top + b.height / 2 - y); }, y); else await R.page.evaluate(() => scrollTo(0, 0)); await R.jeda(300); };
/** Sorot sepotong kalimat di dalam paragraf (kotaknya diukur dari hurufnya). */
const kata = async (R, d, potong, o) => {
  const h = await R.el(d); const b = await h.evaluate((e, p) => {
    const w = document.createTreeWalker(e, NodeFilter.SHOW_TEXT), N = []; let s = ''; while (w.nextNode()) { N.push([w.currentNode, s.length]); s += w.currentNode.nodeValue; }
    const i = s.replace(/\s/g, ' ').indexOf(p); if (i < 0) return null; const cari = (k) => { const x = N.filter((n) => n[1] <= k).at(-1); return [x[0], k - x[1]]; };
    const r = document.createRange(); r.setStart(...cari(i)); r.setEnd(cari(i + p.length - 1)[0], cari(i + p.length - 1)[1] + 1); const q = r.getBoundingClientRect(); return { x: q.x, y: q.y, w: q.width, h: q.height };
  }, potong);
  if (!b) throw new Error(`potongan tidak ada: ${potong}`);
  R.tambah({ jenis: 'sorot', label: potong, ...o, kotak: { x: b.x - 4, y: b.y - 3, w: b.w + 8, h: b.h + 6 } });
};
/** Chat WhatsApp toko: tiruan sederhana tanpa logo. */
const chat = async (R, pesan) => R.page.evaluate(([nama, no, pesan]) => {
  document.getElementById('lapis')?.remove(); const d = document.createElement('div'); d.id = 'lapis';
  d.innerHTML = `<style>#lapis{position:fixed;inset:0;z-index:2147483647;background:#EFE8DF;font-family:Inter,sans-serif;color:#222126}#lapis header{display:flex;gap:12px;align-items:center;background:#fff;padding:54px 16px 14px;box-shadow:0 1px 2px rgba(0,0,0,.12)}
    #lapis i{width:44px;height:44px;border-radius:50%;background:#27228F;color:#fff;font:800 20px/44px Inter;text-align:center;flex:none}#lapis b{display:block;font-size:18px}#lapis small{font-size:13.5px;color:#6b6b70}
    #lapis p{margin:22px 14px 0 64px;background:#D9FDD3;border-radius:12px 12px 2px 12px;padding:12px 14px;font-size:15.5px;line-height:1.5;white-space:pre-line;box-shadow:0 1px 1px rgba(0,0,0,.1);overflow-wrap:anywhere}
    #lapis footer{position:absolute;left:12px;right:12px;bottom:28px;background:#fff;border-radius:26px;padding:14px 20px;font-size:15.5px;color:#8a8a8f}</style><header><i>R</i><div><b></b><small></small></div></header><p></p><footer>Tulis pesan</footer>`;
  d.querySelector('b').textContent = nama; d.querySelector('small').textContent = no; const p = d.querySelector('p'); if (pesan) p.textContent = pesan; else p.remove(); document.body.appendChild(d);
}, [NAMA, '+62 812-0000-1111', pesan]);
const TOKO = 'Nama Toko & Logo', WAA = 'WhatsApp Admin', SEO = 'Tampil di Google (SEO)', DAFTAR = 'Pendaftaran Pelanggan Baru', TAMU = 'Pembeli Tanpa Akun', KEEP = 'Batas Keep Ready Stock', TEMPO = 'Tempo Bayar Tagihan',
  ACC = 'Tagihan Tanpa ACC', MODE = 'Mode Tagihan', BIAYA = 'Biaya Dropship/Packing', KATALOG = 'Katalog Pelanggan', DIREK = 'Direktori Mitra Terdekat', SHOPEE = 'Dropship Shopee', TT = 'Dropship TikTok Shop', SALIN = 'Produk Boleh Disalin Toko Lain',
  SISA = 'Sisa PO Otomatis Jadi Ready Stok', FOTO = 'Hapus Foto Produk Lama';
const mode = (t) => ({ css: 'label', t: re(t), dalam: kartu(MODE) });
const tombolWa = { css: 'main button, main a', t: /Order via WhatsApp/ };
/** Halaman produk toko sebagai pengunjung, tombol Order via WhatsApp di y. */
const produk = async (R, y) => { await R.buka('/product/tunik-alesha'); await letak(R, tombolWa, y); await R.tenang(); };

module.exports = {
  lihat: async (R) => { for (const [n, u] of process.env.LIHAT.split(',').map((x) => x.split('='))) { await R.buka(u); await R.foto(`lihat-${n}`); await R.teks(700); } },


  s01: async (R) => {
    await R.buka('/product/tunik-alesha'); await R.segmen('01');
    await R.gulir(260, 0, { k: 1, w: 'jadi,', ms: 1300 });
    await web(R, null, 0, ''); await R.diam({ k: 2, w: 'ada', label: 'Pengaturan Website' });
    await R.sorot({ css: 'h1', t: 'Pengaturan Website' }, { k: 2, w: 'Pengaturan', w2: -0.05, nama: 'Pengaturan Website', tepi: 5 });
    await R.gulir(1500, 0, { k: 3, w: 'kita', ms: 2400 });
    await R.klik(nav('Akun'), { k: 4, w: 'Akun', nama: 'Akun', muat: 'admin@tokocontoh.id' });
    const m = { css: 'main a, main button', t: /^Pengaturan Website/ };
    await R.gulir(m, 400, { k: 5, w: 'Geser', ms: 1000 });
    await R.klik(m, { k: 5, w: 'Website.', nama: 'Pengaturan Website', muat: { css: '#store-name' } });
    await isi(R, { css: '#wa-number' }, WA); await letak(R, null);
    await R.sorot(grup('Identitas Toko'), { k: 6, w: 'Identitas', w2: 'Toko', nama: 'Identitas Toko', tepi: 6 });
    await R.gulir(grup('Produk & Stok'), 330, { k: 6, w: 'sampai', ms: 900 });
    await R.sorot(grup('Produk & Stok'), { k: 6, w: 4.35, w2: -0.02, nama: 'Produk & Stok', tepi: 6 });
    await R.gulir({ t: 'Simpan Setelan', naik: 'tombol' }, 430, { k: 7, w: 0.3, ms: 900 });
    await R.sorot({ t: 'Simpan Setelan', naik: 'tombol' }, { k: 7, w: 'paling', w2: -0.05, nama: 'Simpan Setelan' });
    await R.sorot({ css: 'main p', t: /^Logo tersimpan sendiri/ }, { k: 8, w: 'baru', w2: -0.05, nama: 'baru berlaku sesudah Simpan Setelan', tepi: 5 });
    await R.buka('/admin/account'); await letak(R, m, 400); await R.diam({ k: 9, w: 0.05, label: 'Akun' });
    await R.sorot(m, { k: 9, w: 'menunya', w2: 'izinnya', nama: 'Pengaturan Website', tepi: 0 });
  },
  s02: async (R) => {
    await web(R, null, 0, ''); await R.segmen('02');
    const nama = { css: '#store-name' }, logo = { t: 'Ganti Logo', naik: 'tombol' }, ket = { css: 'article p', t: /^Persegi/ }, guna = { css: 'article p', t: /^Tampil di website/ };
    await R.sorot(nama, { k: 10, w: 'Nama', w2: -0.05, nama: 'Nama toko' });
    await pilih(R, nama); await R.ketik(NAMA, { k: 11, w: 'misalnya', per: 0.1 }); await lepas(R);
    await kata(R, guna, 'website, tagihan, struk, label kirim,', { k: 12, w: 'website,', w2: -0.05 });
    await kata(R, guna, 'pesan WhatsApp.', { k: 13, w: 'Pesan', w2: 'toko' });
    await R.sorot(nama, { k: 14, w: 'cek', w2: 'ejaannya', nama: 'Nama toko' });
    await R.gulir(logo, 400, { k: 15, w: 0.1, ms: 500 });
    await R.sorot({ css: 'img[alt="Logo toko"]' }, { k: 15, w: 'ada', w2: 'logo.', nama: 'logo toko' });
    await R.sorot(logo, { k: 15, w: 'Unggah', w2: -0.05, nama: 'tombol logo' });
    await R.sorot(logo, { k: 16, w: 'tulisan', w2: -0.05, nama: 'Ganti Logo' });
    await kata(R, ket, 'Persegi, minimal 512×512 px,', { k: 17, w: 'gambar', w2: -0.1 });
    await kata(R, ket, 'maksimal 2 MB.', { k: 18, w: 'Ukuran', w2: -0.05 });
    await kata(R, ket, 'dipakai juga sebagai ikon aplikasi di HP.', { k: 19, w: 'juga', w2: -0.05 });
    await kata(R, ket, 'Logo langsung tersimpan begitu diunggah', { k: 20, w: 'logo,', w2: 'tersimpan,' });
    await R.sorot({ css: 'img[alt="Logo toko"]' }, { k: 22, w: 'logo', w2: 'muncul', nama: 'logo toko' });
  },
  s03: async (R) => {
    const no = { css: '#wa-number' }, coba = { css: 'article a', t: /^Coba buka/ }, L = 'Tombol Order via WhatsApp di halaman produk', b = baris(L);
    await web(R, { t: 'Ganti Logo', naik: 'tombol' }, 400); await R.segmen('03');
    await R.gulir(no, 400, { k: 23, w: 0.0, ms: 600 });
    await R.sorot(kepala(WAA), { k: 23, w: 'WhatsApp', w2: -0.02, nama: WAA, tepi: 5 });
    await R.sorot(no, { k: 24, w: 'nomor', w2: 'dipakai', nama: 'Nomor WhatsApp' });
    await kata(R, { css: 'article p', t: /^Nomor tujuan/ }, 'tombol Hubungi Admin.', { k: 25, w: 'Tombol', w2: 'Admin' });
    await R.sorot(no, { k: 25, w: 'chat', w2: -0.05, nama: 'Nomor WhatsApp' });
    await R.klik(coba, { k: 26, w: 'Coba', nama: 'Coba buka', gerak: 'lebur', muat: () => chat(R, '') });
    await R.sorot({ css: '#lapis header' }, { k: 27, w: 'chat', w2: 'Anda,', nama: 'chat ke nomor toko', tepi: -4 });
    await R.page.evaluate(() => document.getElementById('lapis').remove()); await letak(R, b, 420); await R.diam({ k: 28, w: 0.0, label: 'Pengaturan Website', ...T });
    await R.sorot(b, { k: 28, w: 'Tombol', w2: -0.05, nama: 'Tombol Order via WhatsApp', tepi: 0 });
    await kata(R, b, 'Tampil ke pengunjung yang belum login.', { k: 29, w: 'tampil', w2: -0.05 });
    await produk(R, 420); await R.diam({ k: 30, w: 0.05, label: 'halaman produk' });
    await R.klik(tombolWa, { k: 30, w: 'tombolnya,', nama: 'Order via WhatsApp', gerak: 'lebur', muat: async () => { let u; for (let i = 0; i < 40 && !(u = await R.page.evaluate(() => window.__buka)); i++) await R.jeda(100); const p = new URL(u).searchParams.get('text'); console.log(p); await chat(R, p.replace(/[\u{1F000}-\u{1FAFF}\u2600-\u27BF]/gu, '').replace(/\bContoh\b/g, NAMA)); } });
    await R.sorot({ css: '#lapis p' }, { k: 30, w: 'pesanannya', w2: -0.05, nama: 'pesanan di chat' });
    await web(R, b, 420); await R.diam({ k: 31, w: 'tidak', label: 'Pengaturan Website' });
    await kata(R, b, 'tidak tercatat di papan pesanan.', { k: 31, w: 'tercatat', w2: -0.02 });
    await kata(R, b, 'Pesanannya masuk ke chat WhatsApp,', { k: 32, w: 'mencatatnya', w2: 'manual.' });
    await R.klik(sak(L), { k: 33, w: 'matikan', nama: 'Tombol Order via WhatsApp' });
  },
  s04: async (R) => {
    const L = 'Tombol Order via WhatsApp di halaman produk', jd = { css: '#seo-title' }, ds = { css: '#seo-description' }, hitung = (t) => ({ css: 'article span', t: re(t) });
    await web(R, baris(L), 420); await setel(R, sak(L), false); await R.segmen('04');
    await R.gulir(kepala(SEO), 270, { k: 34, w: 0.0, ms: 700 });
    await R.sorot(kepala(SEO), { k: 34, w: 'Tampil', w2: -0.02, nama: SEO, tepi: 5 });
    await kata(R, { css: 'article p', t: /^Judul dan deskripsi toko/ }, 'Judul dan deskripsi toko di hasil pencarian Google.', { k: 35, w: 'mengatur', w2: -0.05 });
    await R.sorot(jd, { k: 36, w: 'Judul', w2: 'tulis', nama: 'Judul di Google' });
    await pilih(R, jd); await R.ketik('Grosir Gamis dan Hijab Rumah Naura', { k: 37, w: 'Grosir', per: 0.07 }); await lepas(R);
    await R.sorot(hitung('34/60'), { k: 38, w: 'lebih', w2: 'huruf,', nama: 'hitungan huruf', tepi: 5 });
    await R.gulir(ds, 390, { k: 38, w: 3.3, ms: 500 });
    await R.sorot(ds, { k: 39, w: 'Deskripsi', w2: 'ceritakan', nama: 'Deskripsi di Google' });
    await pilih(R, ds); await R.ketik('Gamis harian untuk ibu dan anak, bisa beli grosir.', { k: 40, w: 'gamis', per: 0.055 }); await lepas(R);
    await R.sorot(hitung('50/160'), { k: 41, w: 'hitungannya', w2: -0.05, nama: 'hitungan huruf', tepi: 5 });
    const kira = { css: 'article div', t: /^Perkiraan tampil di Google/ };
    await R.gulir(kira, 400, { k: 42, w: 0.0, ms: 500 });
    await R.sorot(kira, { k: 42, w: 'langsung', w2: -0.05, nama: 'Perkiraan tampil di Google', tepi: 0 });
    await letak(R, kira, 400); await isi(R, jd, ''); await isi(R, ds, ''); await letak(R, kira, 400); await R.diam({ k: 43, w: 'dikosongkan,', label: 'judul dikosongkan', ...T });
    await R.sorot({ css: 'article p', t: NAMA, dalam: kira }, { k: 43, w: 'nama', w2: -0.02, nama: 'nama toko', tepi: 5 });
    const kode = { css: '#google-verification' }, cara = { css: 'summary' };
    await isi(R, jd, 'Grosir Gamis dan Hijab Rumah Naura'); await isi(R, ds, 'Gamis harian untuk ibu dan anak, bisa beli grosir.'); await letak(R, kira, 400);
    await R.gulir(kode, 380, { k: 44, w: 0.0, ms: 600 });
    await R.sorot([{ css: 'label[for=google-verification]' }, kode], { k: 44, w: 'Kode', w2: -0.05, nama: 'Kode verifikasi Google Search Console', tepi: 5 });
    await R.sorot(kode, { k: 45, w: 'membuktikan', w2: 'bahwa', nama: 'Kode verifikasi' });
    await R.klik(cara, { k: 47, w: 'Cara', nama: 'Cara mendapatkan kode' });
    await R.sorot({ css: 'details ol' }, { k: 48, w: 0.05, w2: -0.05, nama: 'langkah mendapatkan kode', tepi: 5 });
  },
  s05: async (R) => {
    const L = 'Akun baru langsung aktif', b = baris(L), cat = { css: 'article p', t: /^Pendaftar (langsung|baru)/ };
    await web(R, { css: '#google-verification' }, 380); await isi(R, { css: '#seo-title' }, 'Grosir Gamis dan Hijab Rumah Naura'); await isi(R, { css: '#seo-description' }, 'Gamis harian untuk ibu dan anak, bisa beli grosir.'); await R.ketuk({ css: 'summary' }); await letak(R, { css: '#google-verification' }, 380); await R.segmen('05');
    await R.gulir(b, 400, { k: 49, w: 0.0, ms: 800 });
    await R.sorot(grup('Pembeli'), { k: 49, w: 'Pembeli.', w2: 'Pembeli.', nama: 'Pembeli', tepi: 6 });
    await R.sorot(kepala(DAFTAR), { k: 49, w: 'Pendaftaran', w2: -0.05, nama: DAFTAR, tepi: 5 });
    await R.sorot(b, { k: 50, w: 'Akun', w2: 'dinyalakan,', nama: L, tepi: 0 });
    await kata(R, cat, 'Pendaftar langsung bisa belanja', { k: 50, w: 'pendaftar', w2: -0.05 });
    await kata(R, cat, 'dengan harga normal.', { k: 51, w: 'adalah', w2: -0.05 });
    await kata(R, cat, 'mereka memilih level saat mendaftar.', { k: 52, w: 'Mereka', w2: -0.05 });
    await kata(R, cat, 'Syaratnya diatur di Grup Pelanggan.', { k: 53, w: 'atur', w2: -0.05 });
    await R.klik(sak(L), { k: 54, w: 'dimatikan,', nama: L });
    await kata(R, cat, 'Pendaftar baru menunggu persetujuan Anda', { k: 54, w: 'harus', w2: -0.05 });
    await R.buka('/admin/customers'); await R.diam({ k: 55, w: 0.05, label: 'Daftar Pelanggan' });
    await R.klik({ css: 'main button, main a', t: /^Pending/ }, { k: 55, w: 'Pending.', nama: 'Pending' });
    await web(R, b, 400); await setel(R, sak(L), false); await R.diam({ k: 56, w: 0.05, label: 'Pengaturan Website' });
    await R.klik(sak(L), { k: 56, w: 'nyalakan', nama: L });
    await R.klik(sak(L), { k: 57, w: 'matikan.', nama: L });
  },
  s06: async (R) => {
    const L = 'Izinkan pesan tanpa akun', b = baris(L), P = 'Boleh pesan produk PO';
    await web(R, baris('Akun baru langsung aktif'), 400); await setel(R, sak('Akun baru langsung aktif'), false); await R.segmen('06');
    await R.gulir(b, 400, { k: 58, w: 0.0, ms: 600 }); 
    await R.sorot(judul(TAMU), { k: 58, w: 'Pembeli', w2: -0.02, nama: TAMU, tepi: 6 });
    await R.sorot(b, { k: 59, w: 'dinyalakan,', w2: 'pesan', nama: L, tepi: 0 });
    await kata(R, b, 'Pengunjung bisa memesan tanpa daftar akun,', { k: 59, w: 'tanpa', w2: -0.02 });
    await kata(R, b, 'pesanannya menunggu konfirmasi Anda.', { k: 60, w: 'menunggu', w2: -0.02 });
    await R.sorot(b, { k: 61, w: 'beda', w2: 'WhatsApp', nama: L, tepi: 0 });
    await R.buka('/admin/settings/expeditions'); await R.el({ t: 'Cek ongkir otomatis' }); await R.tenang(); await R.diam({ k: 62, w: 0.05, label: 'Pengaturan Ekspedisi' });
    await R.sorot({ css: 'main label, main div', t: /^Cek ongkir otomatis$/ }, { k: 62, w: 'cek', w2: -0.05, nama: 'Cek ongkir otomatis', tepi: 4 });
    await R.sorot({ css: 'h1', t: 'Pengaturan Ekspedisi' }, { k: 63, w: 'Pengaturan', w2: -0.02, nama: 'Pengaturan Ekspedisi', tepi: 5 });
    await web(R, b, 370); await R.diam({ k: 64, w: 0.0, label: 'Pengaturan Website' });
    await R.klik(sak(L), { k: 64, w: 'dinyalakan,', nama: L, muat: baris(P) });
    await R.sorot(baris(P), { k: 64, w: 'Boleh', w2: -0.02, nama: P, tepi: 0 });
    await R.klik(sak(P), { k: 65, w: 'dinyalakan,', nama: P });
    await kata(R, baris(P), 'dengan bayar penuh di awal.', { k: 65, w: 'bayar', w2: -0.05 });
  },
  s07: async (R) => {
    const L = 'Hangus otomatis', b = baris(L, KEEP), ds = { css: 'article p', t: /^Keep ready stock yang belum dibayar/ }, pil = { css: '[role=radiogroup]', dalam: kartu(KEEP) };
    await web(R, baris('Izinkan pesan tanpa akun'), 370); await setel(R, sak('Izinkan pesan tanpa akun'), true); await R.el(baris('Boleh pesan produk PO')); await setel(R, sak('Boleh pesan produk PO'), true); await setel(R, sak(L, KEEP), false); await letak(R, baris('Izinkan pesan tanpa akun'), 370); await R.segmen('07');
    await R.gulir(b, 400, { k: 66, w: 0.0, ms: 700 });
    await R.sorot(grup('Keep & Tagihan'), { k: 66, w: 'Keep', w2: -0.02, nama: 'Keep & Tagihan', tepi: 6 });
    await kata(R, ds, 'Keep ready stock yang belum dibayar', { k: 67, w: 'keep', w2: -0.05 });
    await R.sorot(judul(KEEP), { k: 69, w: 0.0, w2: 'Stock', nama: KEEP, tepi: 5 });
    await R.klik(sak(L, KEEP), { k: 70, w: 'Hangus', nama: L, muat: 'Lama keep' });
    await R.sorot({ t: 'Lama keep' }, { k: 70, w: 'Lama', w2: -0.02, nama: 'Lama keep', tepi: 5 });
    await R.sorot(pil, { k: 71, w: 'dari', w2: -0.05, nama: 'pilihan Lama keep', tepi: 4 });
    await R.klik(hari(3, KEEP), { k: 72, w: '3', nama: '3 hari' });
    await kata(R, ds, 'hangus otomatis setelah lewat batas.', { k: 73, w: 'lewat', w2: -0.05 });
    await kata(R, ds, 'Keep ready stock', { k: 75, w: 'hanya', w2: 'stock,' });
    await R.sorot({ css: 'article p', t: 'Perubahan berlaku untuk keep baru.' }, { k: 76, w: 'berlaku', w2: 'baru,', nama: 'berlaku untuk keep baru', tepi: 5 });
  },
  s08: async (R) => {
    const L = 'Batalkan otomatis', b = baris(L, TEMPO), ds = { css: 'article p', t: /^Tagihan yang belum dibayar sama sekali/ }, pil = { css: '[role=radiogroup]', dalam: kartu(TEMPO) }, c = { css: 'article p', t: /^Keep ready stock di tagihan/ };
    await web(R, baris('Hangus otomatis', KEEP), 400); await R.ketuk(hari(3, KEEP)); await letak(R, baris('Hangus otomatis', KEEP), 400); await setel(R, sak(L, TEMPO), false); await R.segmen('08');
    await R.gulir(b, 330, { k: 77, w: 0.0, ms: 700 });
    await R.sorot(judul(TEMPO), { k: 77, w: 'Tempo', w2: -0.02, nama: TEMPO, tepi: 5 });
    await R.sorot(ds, { k: 78, w: 'tagihan', w2: -0.05, nama: 'untuk tagihan yang sudah dibuat', tepi: 4 });
    await R.klik(sak(L, TEMPO), { k: 79, w: 'Batalkan', nama: L, muat: 'Lama tempo' });
    await R.sorot({ t: 'Lama tempo' }, { k: 79, w: 'Lama', w2: -0.02, nama: 'Lama tempo', tepi: 5 });
    await R.sorot(hari(3, TEMPO), { k: 80, w: 'Awalnya', w2: 'hari,', nama: '3 hari' });
    await R.sorot(pil, { k: 80, w: 'diganti', w2: -0.05, nama: 'pilihan Lama tempo', tepi: 4 });
    await kata(R, ds, 'batal otomatis setelah lewat tempo.', { k: 81, w: 'dibayar', w2: -0.05 });
    await R.gulir(c, 380, { k: 82, w: 0.0, ms: 450 });
    await kata(R, c, 'Keep ready stock di tagihan yang batal ikut hangus', { k: 82, w: 'dalamnya', w2: -0.05 });
    await kata(R, c, 'barang PO kembali ke keep pembeli.', { k: 83, w: 'tidak', w2: -0.05 });
    await kata(R, c, 'Tagihan yang sudah dibayar sebagian,', { k: 84, w: 'sudah', w2: -0.05 });
    await kata(R, c, 'tagihan PO yang barangnya belum ready,', { k: 85, w: 'PO', w2: -0.05 });
    await R.gulir(b, 330, { k: 86, w: 0.0, ms: 450 });
    await R.klik(sak(L, TEMPO), { k: 86, w: 'dimatikan,', nama: L, muat: /^Tagihan tidak pernah batal sendiri/ });
    const m = { css: 'article p', t: /^Tagihan tidak pernah batal sendiri/ };
    await kata(R, m, 'Tagihan tidak pernah batal sendiri.', { k: 86, w: 'tidak', w2: -0.05 });
    await kata(R, m, 'Barang ready stock di dalamnya tertahan sampai dibayar atau Anda batalkan.', { k: 87, w: 'tertahan', w2: -0.05 });
  },
  s09: async (R) => {
    const L = 'Terbitkan otomatis', b = baris(L, ACC), ds = { css: 'article p', t: /^Tagihan yang diajukan pembeli/ }, c = { css: 'article p', t: /^Tetap masuk Perlu ACC/ }, d = { css: 'article p', t: /^Tagihan yang sudah dibayar tidak bisa/ };
    await web(R, baris('Batalkan otomatis', TEMPO), 330); await setel(R, sak('Batalkan otomatis', TEMPO), false); await letak(R, baris('Batalkan otomatis', TEMPO), 330); await R.segmen('09');
    await R.gulir(b, 360, { k: 88, w: 0.0, ms: 700 });
    await R.sorot(judul(ACC), { k: 88, w: 'Tagihan', w2: -0.02, nama: ACC, tepi: 5 });
    await kata(R, ds, 'Tagihan yang diajukan pembeli', { k: 89, w: 'tagihan', w2: 'menunggu' });
    await R.klik(sak(L, ACC), { k: 90, w: 'Terbitkan', nama: L, muat: /^Tetap masuk/ });
    await kata(R, ds, 'langsung bisa dibayar,', { k: 90, w: 'pelanggan', w2: -0.02 });
    await kata(R, c, 'tagihan berisi barang harga menyusul,', { k: 92, w: 'harganya', w2: -0.05 });
    await kata(R, c, 'Tagihan + Kirim yang ongkirnya belum terhitung.', { k: 93, w: 'Tagihan', w2: -0.05 });
    await kata(R, d, 'Tagihan yang sudah dibayar tidak bisa diedit.', { k: 94, w: 'tagihan', w2: -0.05 });
    await kata(R, d, 'Tambahkan diskon manual lewat Edit Tagihan sebelum pembeli bayar.', { k: 95, w: 'diskon,', w2: -0.05 });
    await R.gulir(mode('Hanya Tagihan + Kirim'), 400, { k: 96, w: 0.0, ms: 700 });
    await R.sorot(kepala(MODE), { k: 96, w: 'Mode', w2: -0.05, nama: MODE, tepi: 5 });
    await R.sorot(mode('Dua mode'), { k: 97, w: 'Dua', w2: 'memilih', nama: 'Dua mode', tepi: 0 });
    await kata(R, mode('Dua mode'), 'Buat Tagihan + Kirim atau Buat Tagihan Saja.', { k: 98, w: 'sekalian', w2: -0.05 });
    await R.klik(mode('Hanya Tagihan + Kirim'), { k: 99, w: 'Tagihan', nama: 'Hanya Tagihan + Kirim' });
    await kata(R, mode('Hanya Tagihan + Kirim'), 'Tagihan langsung berisi ongkir.', { k: 99, w: 'langsung', w2: -0.05 });
    await kata(R, mode('Hanya Tagihan + Kirim'), 'Paket otomatis Siap Packing begitu lunas.', { k: 100, w: 'paketnya', w2: -0.05 });
    await R.klik(mode('Hanya Tagihan Saja'), { k: 101, w: 'Tagihan', nama: 'Hanya Tagihan Saja' });
    await kata(R, mode('Hanya Tagihan Saja'), 'Tagihan hanya berisi barang.', { k: 101, w: 'dibayar', w2: -0.05 });
    await kata(R, mode('Hanya Tagihan Saja'), 'dikirim lewat Request Kirim.', { k: 102, w: 'Request', w2: 'yang' });
    await R.klik(mode('Dua mode'), { k: 103, w: 'Dua', nama: 'Dua mode' });
  },
  s10: async (R) => {
    const L = 'Tagih biaya dropship/packing', b = baris(L), n = { css: '#dropship-fee' }, ds = { css: 'article p', t: /^Masuk ke tagihan ongkir/ };
    await web(R, mode('Hanya Tagihan + Kirim'), 400); await setel(R, sak('Terbitkan otomatis', ACC), true); await letak(R, mode('Hanya Tagihan + Kirim'), 400); await R.segmen('10');
    await R.gulir(b, 370, { k: 104, w: 0.0, ms: 800 });
    await R.sorot(judul(BIAYA), { k: 104, w: 'Biaya', w2: -0.05, nama: BIAYA, tepi: 6 });
    await kata(R, ds, 'saat reseller mengirim dengan dropship.', { k: 105, w: 'mengenakan', w2: -0.05 });
    await R.klik(sak(L), { k: 106, w: 'saklarnya,', nama: L, muat: n });
    await R.sorot([{ css: 'label[for=dropship-fee]' }, n], { k: 106, w: 'Nominal', w2: -0.02, nama: 'Nominal per kiriman', tepi: 5 });
    await pilih(R, n); await R.ketik('2000', { k: 107, w: 'ribu', per: 0.14 }); await lepas(R);
    await kata(R, ds, 'Masuk ke tagihan ongkir', { k: 108, w: 'otomatis', w2: -0.05 });
    await R.klik(sak(L), { k: 110, w: 'Saklarnya', nama: L });
  },
  s11: async (R) => {
    const A = 'Katalog pelanggan aktif', a = baris(A), B1 = 'Tampilkan halaman /cari-mitra', B2 = 'Tombol Mitra Terdekat di halaman produk', B3 = 'Catat statistik tampil & klik', ds = { css: 'article p', t: /^Tiap pelanggan aktif/ }, c = { css: 'article p', t: /^Yang tampil hanya mitra/ };
    await web(R, baris('Tagih biaya dropship/packing'), 370); await R.segmen('11');
    await R.gulir(a, 400, { k: 111, w: 0.0, ms: 800 });
    await R.sorot(grup('Reseller & Mitra'), { k: 111, w: 'bagian', w2: 'mitra', nama: 'bagian untuk mitra', tepi: 6 });
    await R.sorot(judul(KATALOG), { k: 112, w: 'Katalog', w2: 'memberi', nama: KATALOG, tepi: 5 });
    await kata(R, ds, 'Tiap pelanggan aktif punya link katalog', { k: 112, w: 'pelanggan', w2: -0.02 });
    await kata(R, ds, 'Pesanan masuk ke WhatsApp pelanggan itu.', { k: 113, w: 'pesan', w2: -0.05 });
    await kata(R, { css: 'article p', t: /^Link-nya ada di/ }, 'Katalog hanya menampilkan harga normal.', { k: 114, w: 'tampil', w2: -0.4 });
    await R.klik(sak(A), { k: 115, w: 'dimatikan,', nama: A, muat: /^Semua link katalog/ });
    await R.sorot({ css: 'article p', t: /^Semua link katalog/ }, { k: 115, w: 'semua', w2: -0.05, nama: 'link katalog tidak bisa dibuka', tepi: 0 });
    await R.gulir(baris(B2), 400, { k: 116, w: 0.0, ms: 700 });
    await R.sorot(judul(DIREK), { k: 116, w: 'Direktori', w2: -0.02, nama: DIREK, tepi: 5 });
    await R.buka('/cari-mitra'); await R.diam({ k: 117, w: 0.05, label: 'Cari Mitra Terdekat' });
    await R.sorot({ css: 'main input, input' }, { k: 117, w: 'memilih', w2: 'kecamatannya,', nama: 'Ketik nama kecamatan', tepi: 5 });
    await R.sorot({ t: /^2\. Lihat mitra terdekat/ }, { k: 117, w: 'muncul', w2: -0.05, nama: 'Lihat mitra terdekat', tepi: 6 });
    await web(R, c, 380); await R.diam({ k: 118, w: 0.05, label: 'Pengaturan Website' });
    await kata(R, c, 'Yang tampil hanya mitra aktif yang sudah mengisi Alamat Utama.', { k: 118, w: 'mitra', w2: -0.05 });
    await kata(R, c, 'Alamat jalan dan nomor WhatsApp mitra tidak ditampilkan.', { k: 119, w: 'Alamat', w2: -0.05 });
    await R.gulir(baris(B2), 400, { k: 120, w: 0.0, ms: 450 });
    await R.klik(sak(B2), { k: 120, w: 'dipasang', nama: B2 });
    await R.sorot(baris(B3), { k: 121, w: 'Catat', w2: 'berapa', nama: B3, tepi: 0 });
    await R.klik(sak(B1), { k: 122, w: 'dimatikan', nama: B1 });
  },
  s12: async (R) => {
    const A = 'Aktifkan Dropship Shopee', G = 'Hanya anggota Grup Pelanggan', ds = { css: 'article p', t: /^Mitra mengunduh produk ready stock sebagai file Mass/ }, bf = { css: '#dropship-buffer' }, mk = { css: '#dropship-markup' }, C = 'Izinkan produk disalin';
    await web(R, baris('Tombol Mitra Terdekat di halaman produk'), 400); await setel(R, sak('Tombol Mitra Terdekat di halaman produk'), true); await setel(R, sak('Tampilkan halaman /cari-mitra'), false); await letak(R, baris('Tombol Mitra Terdekat di halaman produk'), 400); await R.segmen('12');
    await R.gulir(sak(A), 400, { k: 123, w: 0.0, ms: 800 });
    await R.sorot(judul(SHOPEE), { k: 123, w: 'Shopee', w2: 'atau', nama: SHOPEE, tepi: 5 });
    await R.sorot(judul(TT), { k: 123, w: 'TikTok', w2: -0.02, nama: TT, tepi: 5 });
    await R.klik(sak(A), { k: 124, w: 'Shopee,', nama: A, muat: bf });
    await kata(R, ds, 'Mitra mengunduh produk ready stock sebagai file', { k: 125, w: 'mengunduh', w2: -0.05 });
    await kata(R, ds, 'untuk toko Shopee-nya sendiri.', { k: 126, w: 'unggah', w2: -0.05 });
    await R.gulir(bf, 400, { k: 127, w: 0.0, ms: 450 });
    await R.sorot(baris(G, SHOPEE), { k: 127, w: 'anggota', w2: 'pelanggan', nama: G, tepi: 0 });
    await R.sorot([{ css: 'label[for=dropship-buffer]' }, bf], { k: 128, w: 'Cadangan', w2: 'jumlah', nama: 'Cadangan stok', tepi: 5 });
    await pilih(R, bf); await R.ketik('2', { k: 129, w: '2.', per: 0.15 }); await lepas(R);
    await R.sorot({ css: 'article p', t: 'Mengurangi stok di file mitra.' }, { k: 129, w: 'jadi', w2: -0.02, nama: 'Mengurangi stok di file mitra', tepi: 5 });
    await R.sorot(bf, { k: 130, w: 'sedikit,', w2: -0.05, nama: 'Cadangan stok' });
    await R.sorot([{ css: 'label[for=dropship-markup]' }, mk], { k: 131, w: 'Markup', w2: 'supaya', nama: 'Markup minimum', tepi: 5 });
    await pilih(R, mk); await R.ketik('10', { k: 132, w: 1.2, per: 0.2 }); await lepas(R);
    await R.sorot({ css: 'article p', t: /^Mitra tidak bisa memilih markup/ }, { k: 133, w: 'paling', w2: -0.05, nama: 'Mitra tidak bisa memilih markup di bawah ini', tepi: 5 });
    await R.gulir(baris(C), 400, { k: 134, w: 0.0, ms: 900 });
    await R.sorot(judul(SALIN), { k: 134, w: 'Produk', w2: -0.02, nama: SALIN, tepi: 5 });
    await R.sorot({ css: 'article p', t: /^Reseller yang juga punya toko/ }, { k: 135, w: 'punya', w2: -0.05, nama: 'bisa menyalin produk Anda', tepi: 4 });
    await kata(R, baris(C), 'nama, deskripsi, variasi, harga normal, berat, dan foto.', { k: 136, w: 'hanya', w2: -0.05 });
    await kata(R, baris(C), 'HPP, diskon, SKU, stok, dan DP tidak ikut.', { k: 137, w: 'HPP,', w2: -0.05 });
    await R.klik(sak(C), { k: 138, w: 'Matikan', nama: C });
  },
  s13: async (R) => {
    const L = 'Pindahkan otomatis ke ready stock', H = 'Hapus otomatis', ds = { css: 'article p', t: /^Barang PO yang batal/ }, df = { css: 'article p', t: /^Hemat penyimpanan/ }, c = { css: 'article p', t: /^Berlaku untuk produk habis/ }, pil = { css: '[role=radiogroup]', dalam: kartu(FOTO) }, hs = { t: 'Hapus Sekarang', naik: 'tombol' };
    await web(R, baris('Izinkan produk disalin'), 400); await setel(R, sak('Izinkan produk disalin'), false); await R.segmen('13');
    await R.gulir(baris(L), 400, { k: 139, w: 0.0, ms: 700 });
    await R.sorot(grup('Produk & Stok'), { k: 139, w: 'Produk', w2: -0.02, nama: 'Produk & Stok', tepi: 6 });
    await kata(R, ds, 'Barang PO yang batal atau diretur pelanggan', { k: 140, w: 'sudah', w2: -0.05 });
    await R.sorot(judul(SISA), { k: 141, w: 'Sisa', w2: 'mengurus', nama: SISA, tepi: 5 });
    await R.sorot(baris(L), { k: 142, w: 'dinyalakan,', w2: 'langsung', nama: L, tepi: 0 });
    await kata(R, ds, 'langsung bisa dijual lagi.', { k: 142, w: 'masuk', w2: -0.05 });
    await R.klik(sak(L), { k: 143, w: 'dimatikan,', nama: L, muat: /^Sisa PO menunggu/ });
    await kata(R, { css: 'article p', t: /^Sisa PO menunggu/ }, 'di Detail Produksi sampai Anda pindahkan.', { k: 143, w: 'menunggu', w2: -0.05 });
    await R.gulir(baris(H, FOTO), 360, { k: 144, w: 0.0, ms: 700 });
    await R.sorot(judul(FOTO), { k: 144, w: 'Hapus', w2: 'Lama,', nama: FOTO, tepi: 5 });
    await kata(R, df, 'Hemat penyimpanan', { k: 144, w: 'penyimpanan', w2: -0.02 });
    await kata(R, df, 'foto produk yang sudah tidak dijual.', { k: 145, w: 'foto', w2: -0.05 });
    await R.sorot(pil, { k: 146, w: 'dipilih,', w2: -0.05, nama: 'pilihan Hapus setelah', tepi: 4 });
    await R.gulir(c, 380, { k: 147, w: 0.0, ms: 450 });
    await kata(R, c, 'Foto yang terhapus tidak bisa dikembalikan.', { k: 147, w: 'foto', w2: -0.05 });
    await kata(R, c, 'Riwayat pesanan dan tagihan tetap ada.', { k: 149, w: 'Riwayat', w2: -0.05 });
    await R.gulir(hs, 420, { k: 150, w: 0.0, ms: 450 });
    await R.sorot(hs, { k: 150, w: 'Hapus', w2: -0.05, nama: 'Hapus Sekarang' });
    await R.gulir(baris(H, FOTO), 360, { k: 151, w: 0.0, ms: 450 });
    await R.sorot(baris(H, FOTO), { k: 151, w: 'sistem', w2: -0.02, nama: H, tepi: 0 });
  },
  s14: async (R) => {
    const sp = { t: 'Simpan Setelan', naik: 'tombol' }, st = { css: '[role=status]', t: 'Setelan tersimpan.' }, atas = { css: 'article', t: re(TOKO) };
    await web(R, baris('Hapus otomatis', FOTO), 360); await setel(R, sak('Pindahkan otomatis ke ready stock'), false); await letak(R, baris('Hapus otomatis', FOTO), 360); await R.segmen('14');
    await R.gulir(sp, 400, { k: 152, w: 0.3, ms: 700 });
    await R.klik(sp, { k: 152, w: 'Setelan', nama: 'Simpan Setelan', muat: st });
    console.log('dicegat:', await R.page.evaluate(() => window.__dicegat.map((x) => x.replace(/^(\w+) https:..[^/]+/, '$1 ')).join(' | ')));
    await R.sorot(st, { k: 153, w: 'muncul', w2: -0.05, nama: 'Setelan tersimpan', tepi: 0 });
    await R.sorot({ css: 'main p', t: /^Logo tersimpan sendiri/ }, { k: 154, w: 'sebelum', w2: -0.05, nama: 'baru berlaku sesudah Simpan Setelan', tepi: 5 });
    await R.buka('/login'); await R.diam({ k: 155, w: 'buka', label: 'toko Anda' });
    await R.sorot({ t: NAMA }, { k: 156, w: 'nama,', w2: 'nama,', nama: 'nama toko', tepi: 6 });
    await R.sorot({ css: 'img' }, { k: 156, w: 'logo,', w2: 'dan', nama: 'logo toko', tepi: 5 });
    await produk(R, 420); await R.diam({ k: 156, w: 'tombol', label: 'halaman produk' });
    await R.sorot(tombolWa, { k: 156, w: 'WhatsApp-nya', w2: -0.02, nama: 'Order via WhatsApp' });
    await web(R, null); await R.diam({ k: 157, w: 0.1, label: 'Pengaturan Website' });
    await R.sorot({ css: '#store-name' }, { k: 158, w: 'Nama', w2: 'toko,', nama: 'Nama toko' });
    await R.sorot({ css: 'img[alt="Logo toko"]' }, { k: 158, w: 'logo,', w2: 'dan', nama: 'logo toko' });
    await R.sorot({ css: '#wa-number' }, { k: 158, w: 'nomor', w2: -0.02, nama: 'nomor WhatsApp admin' });
    await R.gulir(3600, 0, { k: 159, w: 0.2, ms: 3400 });
    await R.gulir(0, 0, { k: 160, w: 0.0, ms: 700 });
    await R.sorot({ css: 'h1', t: 'Pengaturan Website' }, { k: 160, w: 'Pengaturan', w2: 'Website.', nama: 'Pengaturan Website', tepi: 5 });
  },
};
