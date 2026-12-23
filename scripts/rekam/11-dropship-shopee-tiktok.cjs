'use strict';
/**
 * Rekaman episode T11 "Jual di Shopee dan TikTok Shop" (layar laptop 600 × 540, SOP 5l dan 5x).
 *
 *   ASET=<folder template + file stok> node scripts/rekam/11-dropship-shopee-tiktok.cjs --bagian=1..5
 *   node scripts/rekam/11-dropship-shopee-tiktok.cjs --gabung
 *
 * Sebelumnya: `11-siapkan.cjs --saklar=nyala --masuk`; sesudahnya WAJIB `--saklar=mati`.
 * Halaman Seller Center = potret asli yang data tokonya sudah ditutup (`aset/11-seller/`, dibuat 11-tutup-data.py),
 * digerakkan di komputer ini: TIDAK ada klik di akun seller (batas pemilik 23 Des 2026). Isi yang ditambahkan
 * (produk, alamat, nama file) data contoh. Halaman Kelolify = toko contoh sungguhan; berhenti sebelum Request Kirim terkirim.
 */
const { chromium } = require('playwright');
const { execFileSync } = require('child_process');
const fs = require('fs');
const os = require('os');
const path = require('path');

const URL_TOKO = 'https://contoh.kelolify.com', URL_SELLER = 'https://seller.contoh.test/';
const NAMA = '11-dropship-shopee-tiktok';
const AKAR = path.join(__dirname, '..', '..');
const KELUAR = path.join(AKAR, 'public', 'rekaman');
const SESI = path.join(os.tmpdir(), 'kelolify-video-T11-sesi.json');
const POTRET = path.join(__dirname, 'aset', '11-seller');
const ASET = process.env.ASET || '';
const FILE = {
  shopee: 'Shopee_mass_upload_2026-12-23_basic_template.xlsx',
  muslim: 'Bothplatforms_Muslim Fashion_20261223_template.xlsx',
  tas: 'Bothplatforms_Luggage & Bags_20261223_template.xlsx',
  stokShopee: 'mass_update_sales_info_20261223.xlsx',
  stokTiktok: 'Tiktoksellercenter_stock_all_20261223.xlsx',
};
const SHOPEE = 'Shopee Seller Centre', TIKTOK = 'TikTok Shop Seller Center', TOKO = 'contoh.kelolify.com';
const arg = (n) => process.argv.find((a) => a.startsWith(`--${n}`));
const BAGIAN = Number((arg('bagian') || '--bagian=1').split('=')[1]);
const VIEW = { width: 600, height: 540 };
const FPS = 30;
const MENDAHULUI = 0.1; // video mendahului jam peristiwa (diukur dari efek ketukan, SOP 5h)
const SELA = 0.35; // diam antar narasi

const naskah = JSON.parse(fs.readFileSync(path.join(AKAR, 'naskah', 'tutorial', `${NAMA}.json`), 'utf8'));
const kata = JSON.parse(fs.readFileSync(path.join(__dirname, '11-waktu-kata.json'), 'utf8'));
const durasi = (f) => Number(execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f]).toString());
const polos = (s) => s.toLowerCase().replace(/[^a-z-]/g, '');
/** Detik (sejak kalimat mulai) saat kata ke-n yang diawali `awal` selesai diucapkan. */
const ucap = (i, awal, n = 1) => {
  const w = kata[i - 1].filter((x) => polos(x[0]).startsWith(polos(awal)))[n - 1];
  if (!w) throw new Error(`Kata "${awal}" tidak ada di kalimat ${i}`);
  return w[2];
};

if (arg('gabung')) gabung();
else utama().catch((e) => { console.error(e); process.exit(1); });

async function utama() {
  fs.mkdirSync(KELUAR, { recursive: true });
  const browser = await chromium.launch({ args: ['--force-device-scale-factor=2'] });
  const context = await browser.newContext({
    timezoneId: "Asia/Jakarta", // tanpa ini jam di layar ikut UTC
    viewport: VIEW, deviceScaleFactor: 2, hasTouch: true, storageState: SESI,
    recordVideo: { dir: KELUAR, size: { width: 1200, height: 1080 } },
  });
  await context.route(`${URL_SELLER}**`, (r) => {
    const f = new URL(r.request().url()).pathname.slice(1);
    if (!f) return r.fulfill({ contentType: 'text/html', body: GAYA_SELLER });
    return r.fulfill({ path: path.join(POTRET, f) });
  });
  const page = await context.newPage();
  const jeda = (ms) => page.waitForTimeout(ms);

  // Kilat penyamaan jam.
  await page.setContent('<style>@keyframes g{to{transform:translateX(300px)}}i{position:fixed;width:3px;height:3px;background:#e0e;animation:g 1s linear infinite}</style><body style="margin:0;background:#f0f;height:100vh"><i></i></body>');
  await jeda(2500);
  await page.evaluate(() => { document.body.style.background = '#000'; });
  const t0 = Date.now();
  const jam = () => (Date.now() - t0) / 1000;
  const buang = []; // [mulai, selesai] jam asli yang dibuang
  const maya = (t = jam()) => t - buang.reduce((a, [m, s]) => a + Math.max(0, Math.min(t, s) - m), 0);
  const sampai = async (v) => { const s = v - maya(); if (s > 0) await jeda(Math.round(s * 1000)); };
  const data = { lebar: VIEW.width, tinggi: VIEW.height, langkah: [], ketukan: [], tanda: [], situs: [] };
  /** Kerjakan `fn` di luar jam video. `ekor`: detik sesudah awal yang masih ditampilkan. */
  async function muat(fn, { ekor = 0.25, reda = 700 } = {}) {
    if (ekor) await jeda(ekor * 1000);
    const m = jam();
    const r = await fn();
    await page.waitForLoadState('networkidle', { timeout: 15000 }).catch(() => {});
    await page.waitForFunction(() => [...document.images].filter((i) => { const b = i.getBoundingClientRect(); return b.bottom > 0 && b.top < innerHeight && b.width; }).every((i) => i.complete), null, { timeout: 10000 }).catch(() => {});
    await jeda(reda);
    buang.push([m, jam()]);
    return r;
  }
  let akhir = 0.3, mulai = 0, nomor = 0; // jam video akhir narasi sebelumnya, awal kalimat ini
  /** Mulai kalimat ke-i. Langkah dari naskah ditandai otomatis. */
  async function kalimat(i) {
    nomor = i;
    await sampai(akhir + SELA);
    mulai = maya();
    const k = naskah.kalimat[i - 1];
    const lama = durasi(path.join(AKAR, 'public', k.narasi));
    data.tanda.push({ t: jam(), i, teks: k.teks, lama });
    const l = naskah.langkah.find((x) => naskah.kalimat.findIndex((y) => y.mulai >= x.mulai - 0.01) === i - 1);
    if (l) data.langkah.push({ nomor: l.nomor, judul: l.judul, mulai: jam() });
    if (mulai - akhir > 1) console.log(`  AWAS sela ${(mulai - akhir).toFixed(2)} sebelum kalimat ${i}`);
    akhir = mulai + lama;
  }
  const pada = (awal, tambah = 0.15, n = 1) => mulai + ucap(nomor, awal, n) + tambah;
  async function gulirKe(el, block = 'center') {
    await el.evaluate((e, block) => e.scrollIntoView({ block, behavior: 'smooth' }), block);
    await jeda(650);
  }
  async function kotak(el, label) {
    await el.waitFor({ state: 'visible', timeout: 10000 });
    let b = await el.boundingBox();
    for (let i = 0; i < 12; i++) {
      await jeda(80);
      const c = await el.boundingBox();
      if (b && c && Math.abs(c.x - b.x) < 1 && Math.abs(c.y - b.y) < 1) break;
      b = c;
    }
    if (!b || b.y < 0 || b.x < -1 || b.x + b.width > VIEW.width + 1 || b.y + b.height > VIEW.height + 1) throw new Error(`Di luar layar: ${label} ${JSON.stringify(b)}`);
    return b;
  }
  /** Ketuk pada jam video `v` (bawaan: secepatnya). */
  async function ketuk(el, label, v = 0, { gulir = true, diam = false, zoom, bingkai } = {}) {
    if (gulir) await gulirKe(el);
    const b = await kotak(bingkai || el, label);
    if (bingkai) { b.x -= 5; b.y -= 5; b.width += 10; b.height += 10; }
    await sampai(v);
    const lambat = maya() - v;
    if (v && lambat > 0.5) console.log(`  AWAS "${label}" terlambat ${lambat.toFixed(2)} dtk (kalimat ${nomor})`);
    if (!diam) data.ketukan.push({ t: jam(), x: b.x, y: b.y, w: b.width, h: b.height, label, ...(zoom ? { zoom } : {}) });
    await el.tap();
  }
  /** Sorot dari jam video `v` sampai `v2`. */
  async function sorot(els, label, v, v2, { gulir = true, tepi = 4 } = {}) {
    const daftar = Array.isArray(els) ? els : [els];
    if (gulir) await gulirKe(daftar[0]);
    const bs = [];
    for (const el of daftar) bs.push(await kotak(el, label));
    const x = Math.max(1, Math.min(...bs.map((b) => b.x)) - tepi), y = Math.max(1, Math.min(...bs.map((b) => b.y)) - tepi);
    const x2 = Math.min(VIEW.width - 1, Math.max(...bs.map((b) => b.x + b.width)) + tepi), y2 = Math.max(...bs.map((b) => b.y + b.height)) + tepi;
    await sampai(v);
    data.ketukan.push({ t: jam(), x, y, w: x2 - x, h: y2 - y, label, sorot: true, lama: Math.max(0.8, v2 - maya()) });
    await sampai(v2);
  }
  const tombol = (nama) => page.getByRole('button', { name: nama, exact: true });
  const tombolTeks = (re) => page.locator('button:visible, a:visible').filter({ hasText: re }).first();
  const ketik = (el, teks, delay = 45) => el.pressSequentially(teks, { delay });
  const buka = (u, siap) => muat(async () => { await page.goto(u, { waitUntil: 'load' }); if (siap) await siap(); }, { ekor: 0 });
  /** Lapisan gambar sendiri (pemilih file, tanda unduhan) di atas halaman; `null` = tutup. */
  const lapis = (html) => page.evaluate((h) => {
    document.querySelector('#lapis')?.remove();
    if (!h) return;
    const d = document.createElement('div');
    d.id = 'lapis';
    d.innerHTML = h;
    document.documentElement.appendChild(d);
  }, html);
  let situsKini = '';
  const situs = (nama) => { if (nama !== situsKini) data.situs.push({ t: jam(), nama }); situsKini = nama; };
  /** Buka halaman toko contoh di luar jam video. `siap` = menunggu/menyiapkan layarnya. */
  const toko = (u, siap) => muat(async () => {
    await page.goto(URL_TOKO + u, { waitUntil: 'load' });
    situs(TOKO);
    if (siap) await siap();
    // Nomor HP profil diganti nomor contoh. Layar bisa merender ulang nomor aslinya: jalankan juga 11-tutup-nomor.py.
    await page.evaluate(() => { const w = document.createTreeWalker(document.body, 4); while (w.nextNode()) if (/^\s*0851\d{6,}\s*$/.test(w.currentNode.data)) w.currentNode.data = '089900001218'; });
  }, { ekor: 0 });
  /** Tampilkan halaman seller `g` (lebar `w` px) dengan tambahan `isi`, digeser ke `x`. */
  const seller = async (nama, g, w, isi = '', x = 0) => {
    const pasang = () => page.evaluate(([g, w, isi, x]) => {
      document.body.innerHTML = `<div id="hal" style="width:${w}px;background-image:url(/${g}.png);transform:translate(${-x}px,0)">${isi}</div>`;
    }, [g, w, isi, x]);
    if (!page.url().startsWith(URL_SELLER)) await muat(async () => { await page.goto(URL_SELLER, { waitUntil: 'load' }); situs(nama); await pasang(); await jeda(400); }, { ekor: 0, reda: 200 });
    else { if (situsKini !== nama) situs(nama); await lapis(null); await pasang(); }
  };
  const tambah = (isi) => page.evaluate((h) => document.querySelector('#hal').insertAdjacentHTML('beforeend', h), isi);
  const geser = async (x, y = 0) => { await page.evaluate(([x, y]) => { document.querySelector('#hal').style.transform = `translate(${-x}px,${-y}px)`; }, [x, y]); await jeda(620); };
  const $ = (id) => page.locator(`#${id}`);
  const G = { gulir: false };
  const chip = (nama) => lapis(`${GAYA_LAPIS}<div class="chip" id="chip"><i>↓</i><div><b>${nama}</b><small>Selesai diunduh</small></div></div>`);
  const pemilih = (daftar) => lapis(`${GAYA_LAPIS}<div class="gelap"></div><div class="dialog"><header>Pilih file<small>Unduhan</small></header>${daftar.map((n, i) => `<div class="berkas" id="file${i}"><i>X</i><b>${n}</b></div>`).join('')}</div>`);
  const baris = (n) => page.locator('li:visible').filter({ hasText: n }).first();
  /** Klik tombol pemilih file di toko, tampilkan daftar file, klik filenya, lalu masukkan. */
  async function masukkan(btn, label, v, daftar, v2, siap) {
    const [fc] = await Promise.all([page.waitForEvent('filechooser'), ketuk(btn, label, v, G)]);
    await pemilih(daftar);
    await ketuk($('file0'), 'Pilih file', v2, G);
    await lapis(null);
    await muat(async () => { await fc.setFiles(daftar.map((n) => path.join(ASET, n))); await siap(); }, { ekor: 0.1 });
  }
  const dialog = page.getByRole('dialog');
  const naikkan = (el, atas) => el.evaluate((e, atas) => window.scrollTo({ top: scrollY + e.getBoundingClientRect().top - atas, behavior: 'smooth' }), atas).then(() => jeda(650));
  const unduhDialog = (nama) => dialog.getByRole('button', { name: nama, exact: true });

  let gagal;
  try {
    if (BAGIAN === 1) {
      await toko('/', async () => { await tombolTeks(/^Ready Stock/).click(); await page.locator('a:visible').filter({ hasText: 'Tunik Alnaira' }).first().waitFor(); });
      await kalimat(1);
      await kalimat(2);
      await sampai(mulai + 0.6);
      await sorot(page.locator('a:visible').filter({ hasText: 'Tunik Alnaira' }).first(), 'Produk toko', pada('produknya', -0.2), akhir, { ...G, tepi: -1 });
      await kalimat(3);
      await sampai(pada('dulu', 0));
      await seller(SHOPEE, 's-produk', 1516, SIDE_SHOPEE);
      await kalimat(4);
      await ketuk($('produk-saya'), 'Produk Saya', pada('saya', 0), G);
      await kalimat(5);
      await geser(916);
      await ketuk($('massal'), 'Pengaturan Massal', pada('massal', 0), G);
      await tambah(MENU_MASSAL);
      await ketuk($('mass-upload'), 'Mass Upload', pada('upload', 0), G);
      await seller(SHOPEE, 's-upload-1', 600, UPLOAD1);
      await kalimat(6);
      await ketuk($('dasar'), 'Template Dasar', pada('dasar', 0), G);
      await ketuk($('download'), 'Download', pada('download', 0), G);
      await chip(FILE.shopee);
      await kalimat(7);
      await sorot($('chip'), 'File template', pada('filenya', 0), akhir, { ...G, tepi: 2 });
      await toko('/');
      await kalimat(8);
      await ketuk(page.locator('nav a:visible, nav button:visible').filter({ hasText: 'Akun Saya' }).last(), 'Akun Saya', pada('akun', 0), G);
      await toko('/account');
      await kalimat(9);
      const menu = page.locator('a:visible, button:visible').filter({ hasText: /^Dropship Shopee/ }).first();
      await sampai(mulai + 0.2);
      await gulirKe(menu);
      await ketuk(menu, 'Dropship Shopee', pada('syopi', 0), G);
      const pilihTpl = tombol('Pilih template Shopee saya');
      await toko('/account/dropship-shopee', async () => { await pilihTpl.waitFor(); await jeda(800); await naikkan(pilihTpl, 190); });
      await kalimat(10);
      await masukkan(pilihTpl, 'Pilih template Shopee saya', pada('saya', 0), [FILE.shopee], pada('tadi', 0), async () => {
        await tombol('Ganti template').waitFor(); await jeda(700); await naikkan(tombol('Ganti template'), 90);
      });
      await kalimat(11);
      await sampai(mulai + 0.2);
      await naikkan(baris('Scarf Samastha'), 76);
      const tiga = ['Scarf Samastha', 'Syahreena Homedress', 'Tunik Alnaira'];
      await sorot(tiga.map(baris), 'Produk ready stock', pada('tampil', 0), akhir, { ...G, tepi: -2 });
      await kalimat(12);
      for (const [i, w] of ['centang', 'yang', 'jual'].entries()) await ketuk(baris(tiga[i]).locator('input[type=checkbox]'), `Centang ${tiga[i]}`, pada(w, 0), G);
      await kalimat(13);
      const markup = page.getByLabel('Markup persen').locator('xpath=ancestor::*[contains(.,"Markup")][1]');
      await sorot(markup, 'Markup', pada('markap', -0.2), akhir, { ...G, tepi: 7 });
      await kalimat(14);
      await ketuk(tombol('20%'), 'Markup 20%', pada('misalnya', 0.7), G);
      await sorot(baris('Tunik Alnaira').getByText('78.000').first(), 'Harga di Shopee', pada('jadi', 0), akhir, { ...G, tepi: 5 });
      await kalimat(15);
      await sorot(markup, 'Markup', pada('potongan', -0.2), akhir, { ...G, tepi: 7 });
      await kalimat(16);
      await ketuk(tombolTeks(/^Download 3 produk/), 'Download 3 produk', pada('download', 0), G);
      await muat(async () => { await dialog.getByText('Contoh harga').waitFor({ timeout: 30000 }); }, { ekor: 0.1 });
      await kalimat(17);
      await sorot(dialog.getByText('Contoh harga').locator('xpath=..'), 'Contoh harga', pada('harganya', -0.6), pada('klik', -0.1), { ...G, tepi: -1 });
      await gulirKe(unduhDialog('Unduh File Shopee'), 'end');
      await ketuk(unduhDialog('Unduh File Shopee'), 'Unduh File Shopee', pada('syopi', 0), G);
      await muat(() => jeda(1800), { ekor: 0.1 });
      await chip(HASIL_SHOPEE);
      await kalimat(18);
      await sampai(mulai + 0.9);
      await seller(SHOPEE, 's-upload-1', 600, UPLOAD1);
      await ketuk($('tab-upload'), 'Upload File', pada('file', 0), G);
      await seller(SHOPEE, 's-upload-2', 1200, UPLOAD2, 370);
      await kalimat(19);
      await ketuk($('pilih'), 'Pilih File', pada('file', 0), G);
      await pemilih([HASIL_SHOPEE, FILE.shopee]);
      await ketuk($('file0'), 'Pilih file', pada('unduh', 0), G);
      await seller(SHOPEE, 's-upload-2', 1200, UPLOAD2 + dokumen(468, [[35, '23-12-2026'], [288, `<span style="font-size:12px">${HASIL_SHOPEE}</span>`]], 575), 0);
      await kalimat(20);
      await sorot($('dok'), 'File diproses', pada('selesai', -0.2), pada('diproses', 0.2), { ...G, tepi: -2 });
      await seller(SHOPEE, 's-produk', 1516, SIDE_SHOPEE, 240);
      await ketuk($('belum'), 'Belum Ditampilkan', pada('ditampilkan', 0), G);
      await seller(SHOPEE, 's-draf', 1356, draf());
      await ketuk($('draf'), 'Draf', pada('draf', 0), G);
      await kalimat(21);
      await sorot($('p0'), 'Produk di Draf', pada('produkmu', -0.1), pada('sini', 0.1), { ...G, tepi: 0 });
      await geser(756);
      await ketuk($('ubah'), 'Ubah', pada('ubah', 0), G);
      await kalimat(22);
      await ketuk($('tampilkan'), 'Tampilkan', pada('tampilkan', 0), G);
      await kalimat(23);
      await geser(0);
      await sorot($('sku0'), 'SKU Induk', pada('es', 0), akhir, { ...G, tepi: 4 });
    } else if (BAGIAN === 2) {
      await seller(TIKTOK, 't-produk', 1560, SIDE_TIKTOK);
      await kalimat(24);
      await kalimat(25);
      await ketuk($('kelola'), 'Kelola produk', pada('produk', 0), G);
      await kalimat(26);
      await geser(960);
      await ketuk($('tindakan'), 'Tindakan sekaligus', pada('sekaligus', 0), G);
      await tambah(MENU_SEKALIGUS);
      await ketuk($('unggah'), 'Unggah sekaligus', pada('sekaligus', 0, 2), G);
      await seller(TIKTOK, 't-unggah-kosong', 600, KATEGORI);
      await kalimat(27);
      await ketuk($('kat-muslim'), 'Muslim Fashion', pada('produkmu', 0), G);
      await seller(TIKTOK, 't-unggah-muslim', 600, BRAND);
      await ketuk($('tanpa'), 'Pilih Tanpa brand', pada('brand', 0), G);
      await seller(TIKTOK, 't-unggah-muslim', 600, UNDUH_MUSLIM);
      await ketuk($('unduh'), 'Unduh templat', pada('templat', 0), G);
      await chip(FILE.muslim);
      await kalimat(28);
      await sampai(pada('kategori', 0));
      await seller(TIKTOK, 't-unggah-tas', 600, UNDUH_TAS);
      await sorot($('kat-tas'), 'Koper & Tas', pada('jual', 0), pada('tas', 0.3), { ...G, tepi: 0 });
      await ketuk($('unduh'), 'Unduh templat', pada('unduh', 0), G);
      await chip(FILE.tas);
      const menu = page.locator('a:visible, button:visible').filter({ hasText: /^Dropship TikTok Shop/ }).first();
      await sampai(akhir);
      await toko('/account', async () => { await menu.waitFor(); await jeda(2500); await gulirKe(menu); });
      await kalimat(29);
      await gulirKe(menu);
      await ketuk(menu, 'Dropship TikTok Shop', pada('shop', 0), G);
      const pilihTpl = tombol('Pilih template TikTok Shop saya');
      await toko('/account/dropship-tiktok', async () => { await pilihTpl.waitFor(); await jeda(800); await naikkan(pilihTpl, 190); });
      await kalimat(30);
      const dua = ['Syahreena Homedress', 'Tunik Alnaira'];
      await masukkan(pilihTpl, 'Pilih template TikTok Shop saya', pada('masukkan', 0), [FILE.muslim, FILE.tas], pada('templet', 0.1), async () => {
        await tombol('Tambah template kategori lain').waitFor(); await jeda(900); await naikkan(baris(dua[0]), 76);
      });
      await ketuk(baris(dua[0]).locator('input[type=checkbox]'), `Centang ${dua[0]}`, pada('centang', 0), G);
      await ketuk(baris(dua[1]).locator('input[type=checkbox]'), `Centang ${dua[1]}`, pada('produk', 0), G);
      const markup = page.getByLabel('Markup persen').locator('xpath=ancestor::*[contains(.,"Markup")][1]');
      await sorot(markup, 'Markup', pada('atur', 0), akhir, { ...G, tepi: 7 });
      await kalimat(31);
      await ketuk(tombolTeks(/^Download 2 produk/), 'Download 2 produk', pada('download', 0), G);
      const kosong = (n) => dialog.locator('*').filter({ hasText: new RegExp(`^${n} · 1 produk`) }).last().locator('xpath=ancestor::*[.//button][1]');
      const cari = async (n, q, hasil) => { await kosong(n).getByRole('button', { name: /Pilih|Ganti/ }).first().click(); await page.keyboard.type(q); await dialog.locator('button').filter({ hasText: hasil }).first().click(); await jeda(1500); };
      await muat(async () => {
        await dialog.getByText('Kategori TikTok Shop').first().waitFor({ timeout: 30000 });
        await jeda(500);
        await cari('Tanpa kategori', 'muslim wanita', 'Pakaian Muslim Wanita/Gaun');
        await dialog.getByText('Kategori TikTok Shop').first().evaluate((e) => e.scrollIntoView({ block: 'center' }));
      }, { ekor: 0.1 });
      await sorot(kosong('Tunik'), 'Kategori TikTok Shop', pada('kategori', 0), akhir, { ...G, tepi: 5 });
      await kalimat(32);
      await ketuk(kosong('Tunik').getByRole('button', { name: 'Pilih', exact: true }).first(), 'Pilih', pada('pilih', 0), G);
      await page.keyboard.type('tunik', { delay: 60 });
      const hasil = dialog.locator('button').filter({ hasText: 'Pakaian Muslim Wanita/Tunik' }).first();
      await muat(() => hasil.waitFor(), { ekor: 0.05, reda: 300 });
      await ketuk(hasil, 'Pakaian Muslim Wanita/Tunik', pada('cocok', 0), G);
      await muat(() => jeda(2000), { ekor: 0.1 });
      await kalimat(33);
      console.log((await dialog.innerText()).replace(/\n+/g, ' | ').slice(0, 700));
      await sampai(pada('lengkap', 0));
      await gulirKe(unduhDialog('Unduh File TikTok Shop'), 'end');
      await ketuk(unduhDialog('Unduh File TikTok Shop'), 'Unduh File TikTok Shop', pada('shop', 0), G);
      await muat(() => jeda(1500), { ekor: 0.1 });
      await chip(HASIL_TIKTOK);
      await sampai(akhir);
      await seller(TIKTOK, 't-unggah-tas', 600, UNDUH_TAS);
      await kalimat(34);
      await ketuk($('langkah2'), 'Langkah 2', pada('langkah', 0.3), G);
      await seller(TIKTOK, 't-unggah-2', 600, kotakKlik('kotak', 28, 213, 543, 129));
      await ketuk($('kotak'), 'Unggah spreadsheet', pada('masukkan', 0), G);
      await pemilih([HASIL_TIKTOK, FILE.muslim]);
      await ketuk($('file0'), 'Pilih file', pada('sini', 0), G);
      await seller(TIKTOK, 't-unggah-2', 600);
    } else if (BAGIAN === 3) {
      const tab = page.locator('button:visible, a:visible, [role=tab]:visible').filter({ hasText: /^Update Stok$/ }).first();
      const pilihStok = page.locator('button:visible, label:visible').filter({ hasText: /^Pilih File “/ }).first();
      await toko('/account/dropship-shopee', () => tab.waitFor());
      await kalimat(35);
      await sorot(tab, 'Update Stok', pada('stoknya', 0), akhir, { ...G, tepi: 0 });
      await kalimat(36);
      await sorot(page.getByText('Update stok terakhir').locator('xpath=..'), 'Update stok terakhir', pada('tidak', 0), akhir, { ...G, tepi: -1 });
      await seller(SHOPEE, 's-produk', 1516, SIDE_SHOPEE + MENU_MASSAL, 916);
      await kalimat(37);
      await ketuk($('mass-update'), 'Mass Update', pada('update', 0), G);
      await seller(SHOPEE, 's-update-1a', 1200, UPDATE1);
      await ketuk($('penjualan'), 'Informasi Penjualan', pada('penjualan', 0), G);
      await seller(SHOPEE, 's-update-1b', 1200, UPDATE1);
      await kalimat(38);
      await ketuk($('buat'), 'Buat', pada('buat', 0), G);
      await tambah(dokumen(527, [[35, '23-12-2026'], [202, 'Informasi Penjualan'], [340, FILE.stokShopee.replace('_20261223', '')], [755, '<span style="color:#2673DD">Download</span>', 'unduh']], 1150, 38));
      await geser(300, 58);
      await ketuk($('unduh'), 'Download', pada('download', 0), G);
      await chip(FILE.stokShopee);
      await sampai(akhir);
      await toko('/account/dropship-shopee', () => tab.waitFor());
      await kalimat(39);
      await ketuk(tab, 'Update Stok', pada('stok', 0), G);
      await muat(async () => { await pilihStok.waitFor(); await jeda(500); await naikkan(pilihStok, 230); }, { ekor: 0.15 });
      await masukkan(pilihStok, 'Pilih File', pada('masukkan', 0), [FILE.stokShopee], pada('itu', 0), async () => {
        await tombol('Unduh File Shopee Terisi').waitFor({ timeout: 30000 }); await jeda(600); await naikkan(tombol('Unduh File Shopee Terisi'), 150);
      });
      await kalimat(40);
      await sorot([page.locator('*').filter({ hasText: /^TNKLD1/ }).last().locator('xpath=..'), page.getByText('Army / XL · Tunik Alnaira').first()], 'Stok diisi', pada('diisi', -0.3), akhir, { ...G, tepi: 5 });
      await kalimat(41);
      await ketuk(tombol('Unduh File Shopee Terisi'), 'Unduh File Shopee Terisi', pada('terisi', 0), G);
      await muat(() => jeda(1500), { ekor: 0.1 });
      await seller(SHOPEE, 's-update-2', 1200, UPDATE2);
      await ketuk($('pilih'), 'Pilih File', pada('mass', 0), G);
      await pemilih([FILE.stokShopee.replace('.xlsx', '-terisi.xlsx')]);
      await sampai(akhir);
      await seller(TIKTOK, 't-produk', 1560, SIDE_TIKTOK);
      await kalimat(42);
      await ketuk($('stok'), 'Kelola stok', pada('stok', 0), G);
      await seller(TIKTOK, 't-stok', 1560, SIDE_TIKTOK, 0);
      await geser(780);
      await ketuk($('tambah-stok'), 'Tambah stok sekaligus', pada('sekaligus', 0), G);
      await seller(TIKTOK, 't-stok-panel-a', 600, PANEL);
      await kalimat(43);
      await ketuk($('semua'), 'Unduh semua SKU', pada('semua', 0), G);
      await seller(TIKTOK, 't-stok-panel-b', 600, PANEL);
      await ketuk($('unduh'), 'Unduh', pada('ka', 0.35), G);
      await jeda(150);
      await toko('/account/dropship-tiktok', async () => { await tab.waitFor(); await tab.click(); await pilihStok.waitFor(); await jeda(500); await naikkan(pilihStok, 230); });
      await masukkan(pilihStok, 'Pilih File', pada('filenya', 0), [FILE.stokTiktok], pada('stok', 0), async () => {
        await tombol('Unduh File TikTok Terisi').waitFor({ timeout: 30000 }); await jeda(600); await naikkan(tombol('Unduh File TikTok Terisi'), 150);
      });
      await kalimat(44);
      await ketuk(tombol('Unduh File TikTok Terisi'), 'Unduh File TikTok Terisi', pada('hasilnya', 0.1), G);
      await muat(() => jeda(1500), { ekor: 0.1 });
      await seller(TIKTOK, 't-stok-panel-b', 600, PANEL);
      await geser(0, 60);
      await ketuk($('unggah-stok'), 'Unggah di sini', pada('halaman', 0.1), G);
      await pemilih([FILE.stokTiktok.replace('.xlsx', '-terisi.xlsx')]);
    } else if (BAGIAN === 4) {
      await seller(SHOPEE, 's-alamat', 1516, ALAMAT);
      await kalimat(45);
      await sorot($('kartu'), 'Alamat pickup', pada('alamat', 0), akhir, { ...G, tepi: -1 });
      await kalimat(46);
      await sorot($('tag'), 'Alamat Toko', pada('kurir', -0.2), akhir, { ...G, tepi: 4 });
      await seller(SHOPEE, 's-produk', 1516, SIDE_SHOPEE);
      await kalimat(47);
      await ketuk($('pengiriman'), 'Pengaturan Pengiriman', pada('pengiriman', 0), G);
      await seller(SHOPEE, 's-alamat', 1516, ALAMAT);
      await ketuk($('tab-alamat'), 'Pengaturan Alamat', pada('alamat', 0), G);
      await kalimat(48);
      await geser(916);
      await ketuk($('tambah-alamat'), 'Tambah Alamat Baru', pada('baru', 0), G);
      await seller(SHOPEE, 's-alamat', 1516, ALAMAT + FORMULIR, 916);
      await ketuk($('f-nama'), 'Nama supplier', pada('isi', 0), G);
      for (const [id, isi] of [['f-nama', 'Toko Contoh'], ['f-hp', '089900001200'], ['f-kota', 'Jawa Barat, Kota Bandung, Coblong, 40132'], ['f-jalan', 'Jl. Merdeka No. 10']]) {
        await page.evaluate(([id, isi]) => { const e = document.getElementById(id); e.style.background = id === 'f-jalan' ? '#f5f5f5' : '#fff'; e.textContent = isi; }, [id, isi]);
        await jeda(260);
      }
      await ketuk($('f-toko'), 'Jadikan Sebagai Alamat Toko', pada('toko', 0), G);
      await page.evaluate(() => { document.querySelector('#cek').style.display = 'grid'; });
      await jeda(150);
      await sampai(akhir + 0.1);
      await seller(TIKTOK, 't-produk', 1560, SIDE_TIKTOK);
      await kalimat(49);
      await ketuk($('logistik'), 'Logistik', pada('logistik', 0), G);
      await seller(TIKTOK, 't-gudang', 1200, GUDANG);
      await ketuk($('gudang'), 'Gudang', pada('gudang', 0), G);
      await geser(560);
      await ketuk($('ubah'), 'Ubah', pada('ubah', 0), G);
      await kalimat(50);
      await sorot($('alamat'), 'Alamat gudang', pada('alamatnya', 0), akhir, { ...G, tepi: 4 });
    } else {
      await toko('/product/tunik-alnaira-2', () => page.getByText('Tunik Alnaira').first().waitFor());
      await kalimat(51);
      const judul = page.locator('h1:visible, h2:visible').filter({ hasText: 'Tunik Alnaira' }).first();
      await sampai(mulai + 0.4);
      await gulirKe(judul);
      await sorot(judul, 'Produk pesanan', pada('order', 0), akhir, { ...G, tepi: 4 });
      const cek = page.getByText('Kirim sebagai dropship', { exact: true }).first();
      await toko('/orders', async () => {
        await page.getByLabel('Tandai semua varian Scarf Samastha').first().click();
        await tombolTeks(/^Request Kirim/).click();
        await tombol('Lanjut').click();
        await cek.waitFor(); await jeda(3000); await naikkan(cek, 150);
      });
      await kalimat(52);
      await ketuk(cek, 'Kirim sebagai dropship', pada('dropship', 0), { ...G, bingkai: cek });
      await kalimat(53);
      const nama = page.getByLabel('Nama pengirim dropship'), hp = page.getByLabel('Nomor HP pengirim dropship');
      await ketuk(nama, 'Nama pengirim', pada('nama', 0), G);
      await ketik(nama, 'Rima Hijab Store', 30);
      await hp.focus();
      await ketik(hp, '089900001218', 25);
      const resi = page.getByText('Punya Resi Sendiri', { exact: true }).first();
      await sampai(akhir - 0.8);
      await naikkan(resi, 170);
      await kalimat(54);
      await ketuk(resi, 'Punya Resi Sendiri', pada('sendiri', 0), { ...G, bingkai: resi });
      const no = page.getByLabel('Nomor resi', { exact: true });
      await no.waitFor();
      await naikkan(no, 190);
      await ketuk(no, 'Nomor resi', pada('nomor', 0), G);
      await ketik(no, 'JX0012345678', 45);
      await kalimat(55);
      await sorot(no, 'Nomor resi', pada('kirim', 0), akhir, { ...G, tepi: 2 });
      await toko('/', async () => { await tombolTeks(/^Ready Stock/).click(); await jeda(800); });
      await kalimat(56);
      await sampai(akhir + 0.6);
    }
    await sampai(akhir);
    data.akhirVideo = jam();
  } catch (e) {
    gagal = e;
    await page.screenshot({ path: path.join(os.tmpdir(), `kelolify-video-T11-gagal-b${BAGIAN}.png`) }).catch(() => {});
  }
  await context.close();
  const webm = await page.video().path();
  await browser.close();
  if (gagal) { fs.unlinkSync(webm); throw gagal; }
  const mp4 = path.join(KELUAR, `${NAMA}-b${BAGIAN}.mp4`);
  execFileSync('ffmpeg', ['-v', 'error', '-y', '-i', webm, '-c:v', 'libx264', '-preset', 'veryfast', '-pix_fmt', 'yuv420p', '-r', String(FPS), '-crf', '15', mp4]);
  fs.unlinkSync(webm);
  data.buang = buang;
  data.kilat = saatKilat(mp4);
  fs.writeFileSync(path.join(KELUAR, `${NAMA}-b${BAGIAN}.json`), JSON.stringify(data, null, 1));
  console.log(`Bagian ${BAGIAN}: ${maya(data.akhirVideo).toFixed(1)} dtk tampil, kilat di ${data.kilat.toFixed(3)} dtk video`);
}

/** Detik video saat kilat magenta berganti hitam (= jam 0). */
function saatKilat(mp4) {
  const raw = execFileSync('ffmpeg', ['-v', 'error', '-t', '6', '-i', mp4, '-vf', 'scale=1:1,format=rgb24', '-f', 'rawvideo', '-'], { maxBuffer: 1e8 });
  let lihat = false;
  for (let i = 0; i * 3 + 2 < raw.length; i++) {
    const m = raw[i * 3] > 150 && raw[i * 3 + 1] < 90 && raw[i * 3 + 2] > 150;
    if (m) lihat = true;
    else if (lihat) {
      // Normalnya ±1,17 dtk. Jauh lebih awal = perekam terlambat mulai dan jamnya meleset: rekam ulang.
      if (i / FPS < 0.9) throw new Error(`Perekam terlambat mulai (kilat di ${(i / FPS).toFixed(2)} dtk): rekam ulang bagian ini`);
      return i / FPS;
    }
  }
  throw new Error('Kilat penyamaan jam tidak ditemukan');
}

function gabung() {
  const data = { lebar: VIEW.width, tinggi: VIEW.height, langkah: [], ketukan: [], tanda: [], sambungan: [], bingkai: 'laptop', situs: [] };
  const potongan = [];
  let bingkai = 0; // bingkai keluaran yang sudah tersusun
  for (const n of [1, 2, 3, 4, 5]) {
    const f = path.join(KELUAR, `${NAMA}-b${n}`);
    const d = JSON.parse(fs.readFileSync(`${f}.json`, 'utf8'));
    d.kilat -= MENDAHULUI;
    let rentang = [];
    let a = d.buang[0][1]; // sesudah pemuatan pertama
    for (const [m, s] of d.buang.slice(1)) { if (m > a) rentang.push([a, m]); a = s; }
    rentang.push([a, d.akhirVideo]);
    rentang = rentang.map(([p, q]) => [Math.round((p + d.kilat) * FPS), Math.round((q + d.kilat) * FPS)]).filter(([p, q]) => q > p);
    const awal = bingkai;
    const peta = (t) => {
      const b = (t + d.kilat) * FPS;
      let o = awal;
      for (const [p, q] of rentang) { if (b < p) return o / FPS; if (b <= q) return (o + b - p) / FPS; o += q - p; }
      return o / FPS;
    };
    const r3 = (x) => Math.round(x * 1000) / 1000;
    data.langkah.push(...d.langkah.map((x) => ({ ...x, mulai: r3(peta(x.mulai)) })));
    data.ketukan.push(...d.ketukan.map((x) => ({ ...x, t: r3(peta(x.t)), ...(x.sorot ? { lama: r3(peta(x.t + x.lama) - peta(x.t)) } : {}) })));
    data.situs.push(...d.situs.map((x) => ({ ...x, t: r3(peta(x.t)) })));
    data.tanda.push(...d.tanda.map((x) => ({ ...x, t: r3(peta(x.t)) })));
    for (const [p, q] of rentang) { potongan.push([`${f}.mp4`, p, q]); bingkai += q - p; }
    data.sambungan.push(r3(bingkai / FPS));
  }
  // Satu berkas per bagian, dipilih per bingkai (hemat memori).
  const bagian = [...new Set(potongan.map((p) => p[0]))].map((f, i) => {
    const pilih = potongan.filter((p) => p[0] === f).map(([, p, q]) => `between(n,${p},${q - 1})`).join('+');
    const o = path.join(KELUAR, `${NAMA}-p${i + 1}.mp4`);
    execFileSync('ffmpeg', ['-v', 'error', '-y', '-i', f, '-vf', `select='${pilih}',setpts=N/${FPS}/TB`, '-r', String(FPS), '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '15', '-pix_fmt', 'yuv420p', o]);
    return o;
  });
  const daftar = path.join(os.tmpdir(), 'T11-gabung.txt');
  fs.writeFileSync(daftar, bagian.map((f) => `file '${f}'`).join('\n'));
  const mp4 = path.join(KELUAR, `${NAMA}.mp4`);
  execFileSync('ffmpeg', ['-v', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', daftar, '-c:v', 'libx264', '-crf', '17', '-pix_fmt', 'yuv420p', '-r', String(FPS), mp4]);
  bagian.forEach((f) => fs.unlinkSync(f));
  data.durasi = durasi(mp4);
  fs.writeFileSync(path.join(KELUAR, `${NAMA}.json`), JSON.stringify(data, null, 2));
  // Waktu naskah mengikuti rekaman.
  naskah.kalimat.forEach((k, i) => {
    const t = data.tanda.find((x) => x.i === i + 1), nx = data.tanda.find((x) => x.i === i + 2);
    k.mulai = t.t;
    k.selesai = Math.round(Math.min(t.t + t.lama + 0.25, nx ? nx.t : 1e9) * 1000) / 1000;
  });
  naskah.langkah = naskah.langkah.map((l) => ({ ...l, mulai: data.langkah.find((x) => x.nomor === l.nomor).mulai }));
  naskah.potong = { mulai: 0, selesai: Math.floor(data.durasi * 100) / 100 };
  fs.writeFileSync(path.join(AKAR, 'naskah', 'tutorial', `${NAMA}.json`), JSON.stringify(naskah, null, 2) + '\n');
  console.log(`Tergabung ${data.durasi.toFixed(1)} dtk (hitungan ${(bingkai / FPS).toFixed(1)})`);
}

// ---- Halaman seller dan lapisan gambar sendiri ----------------------------------------------------------------
const GAYA_SELLER = `<!doctype html><meta charset="utf-8"><style>html,body{margin:0;overflow:hidden;background:#f6f6f6;font:13px/1.35 Roboto,Inter,sans-serif;color:#333}#hal{position:relative;transition:transform .55s cubic-bezier(.4,0,.2,1);height:600px;background-size:100% 600px;background-repeat:no-repeat}#hal *{box-sizing:border-box}.k,.t,#hal img{position:absolute}.t{white-space:nowrap}</style><body></body>`;
const GAYA_LAPIS = `<style>#lapis{position:fixed;inset:0;z-index:2147483647;pointer-events:none;font:14px/1.3 Inter,"Noto Sans",sans-serif;color:#222126}#lapis *{box-sizing:border-box}#lapis i{font-style:normal;flex:none;display:grid;place-items:center;width:28px;height:28px;border-radius:5px;background:#1F8A4C;color:#fff;font-weight:700}
#lapis .chip{position:absolute;right:14px;top:12px;white-space:nowrap;font-size:13px;background:#fff;border:1px solid #CBCFDA;border-radius:8px;box-shadow:0 8px 22px #0003;padding:10px 14px;display:flex;gap:10px;align-items:center}#lapis small{display:block;color:#5c5b66;font-size:12px}
#lapis .gelap{position:absolute;inset:0;background:#0006}#lapis .dialog{position:absolute;left:60px;top:130px;width:480px;background:#fff;border-radius:10px;box-shadow:0 14px 40px #0006;padding-bottom:14px;pointer-events:auto}#lapis header{font-weight:700;font-size:16px;padding:14px 18px 10px;border-bottom:1px solid #DDE0EA;margin-bottom:8px}#lapis header small{font-weight:400}
#lapis .berkas{display:flex;gap:12px;align-items:center;padding:10px 14px;margin:0 8px;border-radius:6px;overflow-wrap:anywhere}</style>`;
const HASIL_SHOPEE = 'dropship-shopee-produk-markup20-2026-12-23.xlsx';
const HASIL_TIKTOK = 'dropship-tiktok-markup20-muslim-fashion-2026-12-23.xlsx';
const kotakKlik = (id, x, y, w, h, isi = '', gaya = '') => `<div class="k" id="${id}" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;${gaya}">${isi}</div>`;
const teks = (x, y, isi, gaya = '', id = '') => `<span class="t" ${id ? `id="${id}"` : ''} style="left:${x}px;top:${y}px;${gaya}">${isi}</span>`;
const dokumen = (y, kolom, w = 560, h = 42) => kotakKlik('dok', 22, y, w, h, '', 'background:#fff;border:1px solid #eee') + kolom.map(([x, isi, id]) => teks(x, y + h / 2 - 9, isi, 'font-size:13px', id)).join('');
const SIDE_SHOPEE = kotakKlik('produk-saya', 14, 253, 72, 20) + kotakKlik('pengiriman', 14, 149, 72, 34) + kotakKlik('massal', 1182, 68, 146, 34) + kotakKlik('belum', 626, 124, 116, 27);
const MENU_MASSAL = `<img src="/s-menu-massal.png" style="left:1185px;top:106px;width:83px;height:95px;box-shadow:0 2px 10px #0003">` + kotakKlik('mass-upload', 1188, 113, 76, 24) + kotakKlik('mass-update', 1188, 142, 76, 24);
const UPLOAD1 = kotakKlik('dasar', 22, 136, 108, 20) + kotakKlik('download', 25, 229, 79, 27) + kotakKlik('tab-upload', 160, 82, 66, 25);
const UPLOAD2 = kotakKlik('pilih', 633, 296, 72, 27);
const PRODUK = [['Tunik Alnaira', 'TNKLD', '78.000', 432], ['Syahreena Homedress', 'SYHRA', '132.000', 183], ['Scarf Samastha', 'SCRFI', '60.000', 54]];
const draf = () => kotakKlik('draf', 122, 187, 38, 26) + PRODUK.map(([n, sku, h, s], i) => {
  const y = 354 + i * 105, biru = 'color:#2673DD';
  return (i ? kotakKlik('g' + i, 34, y, 1278, 1, '', 'background:#eee') : '') + kotakKlik('c' + i, 34, y + 34, 14, 14, '', 'border:1px solid #ddd;border-radius:2px;background:#fff')
    + kotakKlik('p' + i, 64, y + 12, 250, 62) + `<img src="/produk-${i}.jpg" style="left:71px;top:${y + 18}px;width:36px;height:48px;object-fit:cover">` + teks(120, y + 22, n, 'font-weight:600;font-size:14px') + teks(120, y + 45, `SKU Induk: ${sku}`, 'color:#666;font-size:12.5px', 'sku' + i)
    + teks(573, y + 18, 'Rp' + h) + teks(854, y + 18, s) + teks(1130, y + 18, 'Ubah', biru, i ? '' : 'ubah') + teks(1130, y + 40, 'Tampilkan', biru, i ? '' : 'tampilkan') + teks(1130, y + 62, 'Lainnya', biru);
}).join('');
const UPDATE1 = kotakKlik('penjualan', 212, 242, 134, 22) + kotakKlik('buat', 21, 401, 60, 28);
const UPDATE2 = kotakKlik('pilih', 197, 297, 73, 28);
const SIDE_TIKTOK = kotakKlik('kelola', 7, 196, 166, 29) + kotakKlik('stok', 514, 147, 76, 28) + kotakKlik('tindakan', 1272, 103, 138, 27) + kotakKlik('logistik', 10, 428, 90, 25) + kotakKlik('tambah-stok', 1018, 347, 145, 28);
const MENU_SEKALIGUS = `<img src="/t-menu-sekaligus.png" style="left:1273px;top:136px;width:230px;height:286px;box-shadow:0 3px 12px #0003">` + kotakKlik('unggah', 1277, 139, 112, 24);
const KATEGORI = kotakKlik('daftar', 42, 278, 514, 170, ['Kids\' Fashion', 'Muslim Fashion', 'Pakaian & Dalaman Pria', 'Koper & Tas', 'Produk Virtual'].map((n) => `<div ${n === 'Muslim Fashion' ? 'id="kat-muslim"' : ''} style="display:flex;gap:9px;align-items:center;height:31px;padding:0 14px;font-size:13.5px"><span style="width:14px;height:14px;border:1px solid #d5d7da;border-radius:3px"></span>${n}</div>`).join(''), 'background:#fff;border-radius:6px;box-shadow:0 3px 14px #0003;padding-top:7px');
const BRAND = kotakKlik('b1', 46, 397, 466, 26, '', 'background:#fff') + kotakKlik('b2', 28, 452, 543, 26, '<span>Unduh templat</span>', 'background:#B2E5E2;color:#fff;border-radius:3px;display:grid;place-items:center;font-weight:600')
  + kotakKlik('pop', 42, 322, 514, 72, '<div style="height:26px;margin:8px 10px 0;border:1px solid #009995;border-radius:3px;color:#aaa;padding:3px 9px">Cari brand</div><img src="/t-brand.png" style="left:0;top:35px;width:514px;height:36px">', 'background:#fff;border-radius:6px;box-shadow:0 3px 14px #0003') + kotakKlik('tanpa', 175, 364, 124, 24);
const UNDUH_MUSLIM = kotakKlik('unduh', 28, 452, 543, 26);
const UNDUH_TAS = kotakKlik('unduh', 28, 398, 543, 26) + kotakKlik('kat-tas', 42, 227, 514, 70) + kotakKlik('langkah2', 24, 476, 552, 30);
const PANEL = kotakKlik('semua', 155, 303, 407, 68) + kotakKlik('unduh', 504, 382, 58, 28) + kotakKlik('unggah-stok', 246, 546, 232, 20);
const abu = 'color:#888;font-size:13px', isi = 'font-size:13.5px;color:#222';
const ALAMAT = kotakKlik('tab-alamat', 188, 80, 110, 30) + kotakKlik('tambah-alamat', 1316, 141, 162, 35) + teks(181, 198, 'Alamat 1', 'font-weight:600;font-size:13.5px') + kotakKlik('kartu', 181, 224, 400, 136, '', 'background:#fafafa') + kotakKlik('kartu2', 581, 224, 893, 136, '', 'background:#fafafa')
  + teks(201, 236, 'Nama Kamu/Toko', abu) + teks(315, 236, 'Rima', 'font-weight:600;font-size:14px') + teks(356, 237, 'Alamat Toko', 'color:#EE4D2D;background:#FFF0ED;font-size:12px;padding:1px 6px', 'tag')
  + teks(201, 262, 'No. Telepon', abu) + teks(315, 262, '089900001218', isi) + teks(201, 288, 'Alamat', abu) + teks(315, 288, 'Jl. Melati No. 12, RT 03/RW 05', isi) + teks(315, 306, 'Coblong, Kota Bandung', isi) + teks(315, 324, 'Jawa Barat 40132', isi) + teks(1428, 236, 'Ubah', 'color:#2673DD');
const FORMULIR = (() => {
  const X = 970, Y = 34, f = (id, x, y, w, h = 20) => kotakKlik(id, X + x, Y + y, w, h, '', 'padding:2px 8px;font-size:13px;color:#222;white-space:nowrap');
  return kotakKlik('redup', 0, 0, 1516, 600, '', 'background:#0007') + `<img src="/s-alamat-baru.png" style="left:${X}px;top:${Y}px;width:491px;height:462px;border-radius:4px">` + f('f-nama', 21, 86, 210) + f('f-hp', 256, 86, 210) + f('f-kota', 21, 158, 420) + f('f-jalan', 21, 229, 420, 24)
    + kotakKlik('f-toko', X + 16, Y + 337, 178, 21) + kotakKlik('cek', X + 19, Y + 341, 14, 14, '✓', 'display:none;place-items:center;background:#EE4D2D;color:#fff;font-size:11px;border-radius:2px');
})();
const GUDANG = kotakKlik('gudang', 8, 229, 168, 29) + kotakKlik('ubah', 1086, 273, 38, 22) + teks(653, 277, 'Jl. Merdeka No. 10', 'font-size:13.5px') + teks(653, 294, 'Coblong, Kota Bandung, Jawa Barat', 'font-size:13.5px') + teks(653, 311, '(+62)89900001200 Toko Contoh', 'color:#777;font-size:13px') + kotakKlik('alamat', 650, 273, 260, 58);
