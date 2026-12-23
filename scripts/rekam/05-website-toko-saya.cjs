'use strict';
/**
 * Rekaman episode T05 "Punya website toko sendiri" (skill `ui-demo`, catatan lokal Kelolify).
 *
 *   ADMIN_EMAIL=… ADMIN_PASS=… node scripts/rekam/05-website-toko-saya.cjs --bagian=1|4|2|3|5 [--gladi]
 *   node scripts/rekam/05-website-toko-saya.cjs --gabung
 *
 * Bagian 1 (HP Rima)     : isi Nama Toko + rekening, lihat website, bagikan link.
 * Bagian 4 (HP Rima)     : promosi satu produk lewat Bagikan Katalog Saya (disisipkan sesudah bagian 1).
 * Bagian 2 (HP Bu Sinta) : buka link, pilih produk, isi alamat, Cek Ongkir, Pesan via WhatsApp (tanpa akun).
 * Bagian 3 (HP Rima)     : pesanan masuk, pesankan di toko, Keep Produk, dropship, Statistik Website.
 * Bagian 5              : ulangan awal bagian 3 sampai sebelum Keep Produk (tanpa order baru), untuk revisi tampilan;
 *                         stok Army/XL ditulis 20 seperti sebelum order Bu Sinta.
 * `--gladi`: tetap merekam, tetapi TIDAK menyimpan profil/rekening dan berhenti sebelum Keep Produk.
 *
 * Beda dengan ep1–4: tiap ketukan dijadwalkan ke saat namanya diucapkan (05-waktu-kata.json, waktu kata dari
 * ElevenLabs), dan layar memuat dibuang dari jam video (`muat`), jadi hapus-jeda/rapatkan/geser-klik tidak perlu.
 * Jam rekaman vs jam peristiwa disamakan lewat kilat magenta di awal tiap bagian.
 *
 * Layar WhatsApp DIGAMBAR SENDIRI (chat umum, tanpa logo); isi pesannya teks asli dari tombol toko: window.open
 * dicegat, tidak ada pesan yang terkirim. Hanya di rekaman: slug `tima-6719` ditulis `rima-6719` dan nomor WA akun
 * demo ditulis 081234567890. Data toko tidak diubah untuk itu.
 */
const { chromium } = require('playwright');
const { execFileSync } = require('child_process');
const fs = require('fs');
const os = require('os');
const path = require('path');

const URL_TOKO = 'https://contoh.kelolify.com';
const NAMA = '05-website-toko-saya';
const RIMA = 'e502ae10-5b8f-4684-be22-f697960fb351';
const PRODUK = '/product/tunik-alnaira-2';
const SLUG = 'tima-6719', SLUG_TAMPIL = 'rima-6719';
const HP_TAMPIL = '081234567890';
const TOKO = 'Rima Hijab Store';
const WARNA = 'Army', UKURAN = 'XL';
const AKAR = path.join(__dirname, '..', '..');
const KELUAR = path.join(AKAR, 'public', 'rekaman');
const SESI = path.join(os.tmpdir(), 'kelolify-video-T05-sesi.json');
const PESAN = path.join(os.tmpdir(), 'kelolify-video-T05-pesan.json'); // teks pesan yang ditangkap antar bagian
const arg = (n) => process.argv.find((a) => a.startsWith(`--${n}`));
const GLADI = !!arg('gladi');
const BAGIAN = Number((arg('bagian') || '--bagian=1').split('=')[1]);
const VIEW = { width: 390, height: 844 };
const FPS = 30;
const SELA = 0.35; // diam antar narasi
const SELESAI = Symbol('selesai');

const naskah = JSON.parse(fs.readFileSync(path.join(AKAR, 'naskah', 'tutorial', `${NAMA}.json`), 'utf8'));
const kata = JSON.parse(fs.readFileSync(path.join(__dirname, '05-waktu-kata.json'), 'utf8'));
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
  if (!fs.existsSync(SESI) || arg('sesi-baru')) await masukDulu();
  fs.mkdirSync(KELUAR, { recursive: true });
  const simpanan = fs.existsSync(PESAN) ? JSON.parse(fs.readFileSync(PESAN, 'utf8')) : {};
  const browser = await chromium.launch({ args: ['--force-device-scale-factor=2'] });
  const context = await browser.newContext({
    viewport: VIEW, deviceScaleFactor: 2, isMobile: true, hasTouch: true, permissions: ['clipboard-read', 'clipboard-write'],
    ...(BAGIAN === 2 ? {} : { storageState: SESI }),
    recordVideo: { dir: KELUAR, size: { width: 780, height: 1688 } },
  });
  await context.addInitScript(({ SLUG, SLUG_TAMPIL, HP_TAMPIL, ULANG }) => {
    window.open = (u) => { window.__buka = String(u); return { closed: false, focus() {}, close() {}, location: {} }; };
    const ganti = (s) => (ULANG ? s.replace(/Stok tersedia: 18 pcs/, 'Stok tersedia: 20 pcs') : s).replaceAll(SLUG, SLUG_TAMPIL).replace(/0851\d{8,9}/g, HP_TAMPIL);
    const sapu = (akar) => {
      const w = document.createTreeWalker(akar, NodeFilter.SHOW_TEXT);
      while (w.nextNode()) { const v = w.currentNode.nodeValue, g = ganti(v); if (g !== v && !/^(SCRIPT|STYLE)$/.test(w.currentNode.parentNode?.nodeName)) w.currentNode.nodeValue = g; }
    };
    // Isian nomor WA (nilai React tidak memicu MutationObserver): dirapikan tiap bingkai, tanpa menyentuh state-nya.
    const isian = () => { for (const e of document.querySelectorAll('input')) if (/0851\d{8}/.test(e.value)) e.value = ganti(e.value); requestAnimationFrame(isian); };
    requestAnimationFrame(isian);
    window.addEventListener('load', () => {
      sapu(document.body);
      new MutationObserver(() => sapu(document.body)).observe(document.body, { childList: true, subtree: true, characterData: true });
    });
  }, { SLUG, SLUG_TAMPIL, HP_TAMPIL, ULANG: BAGIAN === 5 || BAGIAN === 2 });
  const page = await context.newPage();
  const jeda = (ms) => page.waitForTimeout(ms);

  // Kilat penyamaan jam.
  await page.setContent('<body style="margin:0;background:#f0f;height:100vh"></body>');
  await jeda(1200);
  await page.evaluate(() => { document.body.style.background = '#000'; });
  const t0 = Date.now();
  const jam = () => (Date.now() - t0) / 1000;
  const buang = []; // [mulai, selesai] jam asli yang dibuang
  const maya = (t = jam()) => t - buang.reduce((a, [m, s]) => a + Math.max(0, Math.min(t, s) - m), 0);
  const sampai = async (v) => { const s = v - maya(); if (s > 0) await jeda(Math.round(s * 1000)); };
  const data = { lebar: VIEW.width, tinggi: VIEW.height, langkah: [], ketukan: [], tanda: [] };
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
    if (BAGIAN === 5 && i === 38) throw SELESAI; // lanjutannya (Keep Produk) memakai rekaman bagian 3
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
    if (!b || b.y < 0 || b.y + b.height > VIEW.height + 1) throw new Error(`Di luar layar: ${label} ${JSON.stringify(b)}`);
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
  /** Tombol toko yang memanggil window.open: ambil teks pesannya. */
  const tangkap = async () => {
    for (let i = 0; i < 100; i++) {
      const u = await page.evaluate(() => window.__buka).catch(() => null);
      if (u) return new URL(u).searchParams.get('text');
      if (/whatsapp\.com|wa\.me/.test(page.url())) return new URL(page.url()).searchParams.get('text');
      await jeda(100);
    }
    throw new Error('Pesan WhatsApp tidak tertangkap');
  };
  const chat = (isi, siap) => muat(async () => { await page.setContent(halamanChat(isi)); if (siap) await siap(); }, { reda: 350 });
  const akunKartu = async () => {
    await page.goto(`${URL_TOKO}/account`, { waitUntil: 'networkidle' });
    await page.getByText('Lihat Website Toko Saya').first().evaluate((e) => e.scrollIntoView({ block: 'center' }));
  };
  const nav = (href) => page.locator(`a[href="${href}"]:visible`).last();
  const kartu = page.getByText('Website Toko Saya', { exact: true }).first().locator('xpath=ancestor::*[.//button[contains(.,"Salin Link")]][1]');

  let gagal;
  try {
    if (BAGIAN === 1) {
      await buka(URL_TOKO);
      await kalimat(1);
      await kalimat(2);
      await ketuk(nav('/account'), 'Akun Saya', pada('saya'), { gulir: false });
      await muat(() => page.waitForURL(/\/account$/, { waitUntil: 'commit' }));
      await kalimat(3);
      await gulirKe(kartu);
      const lama4 = durasi(path.join(AKAR, 'public', naskah.kalimat[3].narasi));
      sorot(kartu, 'Website Toko Saya', pada('toko', -0.2), akhir + SELA + lama4 - 0.2, { gulir: false, tepi: 0 }).catch((e) => { gagal = e; });
      await kalimat(4);
      await sampai(akhir);
      await kalimat(5);
      await ketuk(tombolTeks(/^Edit Profil/), 'Edit Profil', pada('profil', 0.05));
      const namaToko = page.getByPlaceholder('Nama toko kamu');
      await muat(async () => { await page.waitForURL(/account\/edit/, { waitUntil: 'commit' }); await namaToko.waitFor(); });
      await kalimat(6);
      await ketuk(namaToko, 'Nama Toko', pada('isi', 0));
      await namaToko.fill('');
      await ketik(namaToko, TOKO, 55);
      await kalimat(7);
      await sorot(namaToko, 'Nama Toko terisi', mulai + 0.5, akhir, { gulir: false });
      await kalimat(8);
      await namaToko.evaluate((e) => e.blur());
      const simpan = tombol('Simpan Perubahan');
      if (GLADI) await sorot(simpan, 'Simpan Perubahan', pada('perubahan'), pada('perubahan') + 0.6);
      else { await ketuk(simpan, 'Simpan Perubahan', pada('perubahan', 0.05)); await muat(() => jeda(1500), { ekor: 0.3 }); }
      await kalimat(9);
      await ketuk(tombol('Tambah Rekening'), 'Tambah Rekening', pada('rekening', 0.05, 2));
      await kalimat(10);
      const bank = page.getByPlaceholder('Contoh: BCA'), norek = page.getByPlaceholder('Contoh: 1234567890'), an = page.getByPlaceholder('Contoh: Rina Kurniawati');
      await ketuk(bank, 'Nama bank', pada('bank', 0));
      await ketik(bank, 'BCA', 40);
      await ketuk(norek, 'Nomor rekening', pada('rekening', 0), { gulir: false });
      await ketik(norek, '1234567890', 30);
      await ketuk(an, 'Atas nama', pada('pemilik', -0.3), { gulir: false });
      await ketik(an, 'Rima', 50);
      await kalimat(11);
      await an.evaluate((e) => e.blur());
      const simpanRek = tombol('Simpan Rekening');
      if (GLADI) await sorot(simpanRek, 'Simpan Rekening', pada('rekening'), pada('rekening') + 0.6, { gulir: false });
      else { await ketuk(simpanRek, 'Simpan Rekening', pada('rekening'), { gulir: false }); await muat(() => jeda(1500), { ekor: 0.3 }); }
      await sorot(an.locator('xpath=ancestor::*[contains(.,"Rekening 1")][1]'), 'Rekening tersimpan', pada('tampil', -0.1), akhir, { gulir: false, tepi: 2 });

      await buka(`${URL_TOKO}/account`, akunKartu);
      await kalimat(12);
      await ketuk(tombolTeks(/^Lihat Website Toko Saya$/), 'Lihat Website Toko Saya', pada('saya', 0.05), { gulir: false });
      await muat(async () => { await page.waitForURL(/\/toko\//, { waitUntil: 'commit' }); await page.getByText('Katalog Produk', { exact: true }).first().waitFor(); }, { reda: 1500 });
      await kalimat(13);
      const namaDiWeb = page.getByText(GLADI ? 'Rima' : TOKO, { exact: true }).first();
      await sorot(namaDiWeb, 'Nama toko di website', pada('nama', -0.2), akhir, { gulir: false });
      await kalimat(14);
      await ketuk(tombolTeks(/^Ready Stock/), 'Ready Stock', mulai + 0.9, { gulir: false });
      await jeda(300);
      const kartuTunik = page.locator('a:visible').filter({ hasText: 'Tunik Alnaira' }).last();
      await kartuTunik.evaluate((e) => e.scrollIntoView({ block: 'center', behavior: 'smooth' }));
      await jeda(700);
      await sorot(kartuTunik.getByText(/^Rp\s?65\.000$/).first(), 'Harga normal', pada('harga', 0, 2), akhir, { gulir: false });

      await buka(`${URL_TOKO}/account`, akunKartu);
      await kalimat(15);
      await ketuk(tombol('Salin Link'), 'Salin Link', pada('link', 0.05), { gulir: false });
      await kalimat(16);
      await ketuk(tombol('Bagikan'), 'Bagikan', pada('bagikan', 0.1), { gulir: false });
      let linkToko;
      await muat(async () => { linkToko = await tangkap(); await page.setContent(halamanKontak()); }, { reda: 350 });
      await ketuk(page.locator('#sinta'), 'Bu Sinta', pada('kontaknya', 0.15), { gulir: false });
      await chat({ judul: 'Bu Sinta', pesan: [{ aku: true, teks: linkToko, jam: jamKini() }] });
      // Teks pesan produk untuk bagian 2 dan 4.
      await muat(async () => { await page.goto(`${URL_TOKO}${PRODUK}`, { waitUntil: 'networkidle' }); await page.getByRole('button', { name: /^Bagikan Katalog Saya/ }).tap(); simpanan.katalog = await tangkap(); }, { ekor: 0 });
    } else if (BAGIAN === 4) {
      // Isi pesan = teks asli dari tombol Katalog Saya yang ditangkap di bagian 1 (jam & stok sebelum order Bu Sinta).
      const jam1 = simpanan.katalog.match(/, (\d\d:\d\d) WIB/)[1];
      const keKatalog = page.getByRole('button', { name: /^Bagikan Katalog Saya/ });
      const kartuTunik = page.locator('a:visible').filter({ hasText: 'Tunik Alnaira' }).last();
      const tekanBagikan = async (label, siap) => {
        await ketuk(keKatalog, label, pada(nomor === 18 ? 'saya' : 'bagikan', 0.05), { gulir: false });
        await muat(async () => { if (!/Stok per/.test(await tangkap())) throw new Error('Pesan katalog tanpa stok'); await siap(); }, { reda: 350 });
      };
      const produk = () => page.waitForFunction(() => /Harga Agen/.test(document.body.innerText));
      await buka(URL_TOKO, async () => {
        await page.waitForLoadState('networkidle').catch(() => {});
        await tombolTeks(/^Ready Stock/).tap();
        await jeda(1500);
        await kartuTunik.evaluate((e) => e.scrollIntoView({ block: 'center' }));
      });
      await kalimat(17);
      await ketuk(kartuTunik, 'Tunik Alnaira', pada('produknya', 0.1), { gulir: false });
      await muat(async () => { await page.waitForURL(/\/product\//, { waitUntil: 'commit' }); await produk(); }, { ekor: 0.1, reda: 1200 });
      await kalimat(18);
      await tekanBagikan('Bagikan Katalog Saya', () => page.setContent(halamanChat({ judul: 'Pelanggan Rima', grup: true, tulis: simpanan.katalog, jam: jam1 })));
      await ketuk(page.locator('#kirim'), 'Kirim', pada('kirim', 0), { gulir: false });
      await jeda(200);
      await kalimat(19);
      await page.locator('#stok').evaluate((e) => e.scrollIntoView({ block: 'start', behavior: 'smooth' }));
      await jeda(500);
      await sorot(page.locator('.warna').nth(0), 'Stok tiap warna', pada('stok', 0), pada('warna', 0.35), { gulir: false });
      await sorot([page.locator('.warna').nth(1), page.locator('.warna').nth(2)], 'Stok tiap ukuran', pada('ukuran', 0.1), akhir, { gulir: false });
      await kalimat(20);
      await sorot(page.locator('#stok'), 'Tanggal dan jam stok', pada('tanggal', 0.1), akhir, { gulir: false });
      await kalimat(21);
      await page.locator('#ujung').evaluate((e) => { const w = document.querySelector('#isi'); const a = w.scrollTop, b = w.scrollHeight - w.clientHeight, t0 = performance.now(); const g = (t) => { const u = Math.min(1, (t - t0) / 2400); w.scrollTop = a + (b - a) * (u * u * (3 - 2 * u)); if (u < 1) requestAnimationFrame(g); }; requestAnimationFrame(g); });
      await sampai(akhir + 0.1);
      await buka(`${URL_TOKO}${PRODUK}`, produk);
      await kalimat(22);
      await tekanBagikan('Bagikan Katalog Saya lagi', async () => {
        await page.setContent(halamanChat({ judul: 'Bu Sinta', pesan: [{ aku: true, teks: simpanan.katalog, jam: jam1 }] }));
        await page.evaluate(() => document.querySelector('#isi').scrollTo(0, 0));
      });
      await kalimat(23);
      await sorot([page.locator('#stok'), page.locator('.warna').nth(0)], 'Stok terbaru', pada('stok', 0.5), akhir, { gulir: false });
      await kalimat(24);
      await page.evaluate(() => document.querySelector('#isi').scrollTo({ top: 1e6, behavior: 'smooth' }));
      await sorot(page.locator('.link').last(), 'Link websitemu', pada('link', 0.4), akhir, { gulir: false });
    } else if (BAGIAN === 2) {
      await buka('about:blank', async () => { await page.setContent(halamanChat({ judul: TOKO, pesan: [{ teks: simpanan.katalog, jam: jamKini() }] })); await page.evaluate(() => document.querySelector('#isi').scrollTo(0, 1e6)); });
      await kalimat(25);
      await ketuk(page.locator('.link').last(), 'Link website', pada('link', 0.1), { gulir: false });
      await buka(`${URL_TOKO}/toko/${SLUG}${PRODUK}`, async () => {
        await page.waitForLoadState('networkidle').catch(() => {});
        await page.getByText(/Pasang Kelolify/i).first().waitFor({ timeout: 2500 }).then(() => page.getByRole('button', { name: /Tutup|Nanti/ }).last().tap()).catch(() => {});
        await tombol(WARNA).evaluate((e) => e.scrollIntoView({ block: 'center' }));
      });
      await kalimat(26);
      await ketuk(tombol(WARNA), 'Warna', pada('warna', 0), { gulir: false });
      await ketuk(tombol(UKURAN), 'Ukuran', pada('ukuran', 0), { gulir: false });
      await ketuk(tombol('Tambah qty'), 'Jumlah', pada('jumlah', 0), { gulir: false });
      await kalimat(27);
      await ketuk(tombol('Tambah ke Keranjang'), 'Tambah ke Keranjang', pada('keranjang', 0), { gulir: false });
      const nama = page.getByLabel('Nama penerima');
      await sampai(akhir - 0.5);
      await muat(async () => {
        if (!(await nama.isVisible().catch(() => false))) await page.getByRole('button', { name: /keranjang/i }).last().tap();
        await nama.waitFor();
        await nama.evaluate((e) => e.scrollIntoView({ block: 'start' }));
        await page.getByLabel('Alamat lengkap').evaluate((e) => e.scrollIntoView({ block: 'center' }));
      }, { ekor: 0 });
      await kalimat(28);
      const hp = page.getByLabel('Nomor WhatsApp'), alamat = page.getByLabel('Alamat lengkap'), kec = page.locator('#toko-kecamatan');
      await ketuk(nama, 'Nama penerima', pada('sinta', 0), { gulir: false });
      await ketik(nama, 'Bu Sinta', 40);
      await ketuk(hp, 'Nomor HP', pada('nomor', -0.1), { gulir: false });
      await ketik(hp, '089900001219', 25);
      await ketuk(alamat, 'Alamat', pada('alamat', -0.35), { gulir: false });
      await ketik(alamat, 'Jl. Kenanga No. 8', 25);
      await muat(async () => {
        await kec.tap(); await kec.pressSequentially('Sukajadi', { delay: 60 });
        await page.getByText(/Sukajadi.*Bandung/i).first().tap({ timeout: 15000 });
        await kec.evaluate((e) => e.blur()).catch(() => {});
        await tombol('Cek Ongkir').evaluate((e) => e.scrollIntoView({ block: 'center' }));
      }, { ekor: 0.1 });
      await kalimat(29);
      await ketuk(tombol('Cek Ongkir'), 'Cek Ongkir', pada('ongkir', 0), { gulir: false });
      const kurir = page.locator('button:visible, label:visible').filter({ hasText: /J&T EZ/ }).first();
      await muat(async () => { await kurir.waitFor({ timeout: 20000 }); await kurir.evaluate((e) => e.scrollIntoView({ block: 'center' })); });
      await ketuk(kurir, 'J&T EZ', pada('kurir', 0), { gulir: false });
      await kalimat(30);
      const rek = page.getByText('1234567890').first().locator('xpath=ancestor::*[contains(.,"BCA") and .//button][1]');
      if (await page.getByText('1234567890').count()) await sorot(rek, 'Rekening Pembayaran', pada('rekening', 0.5), akhir, { tepi: 1 });
      else console.log('  (rekening belum diisi: gladi)');
      await kalimat(31);
      const pesanWA = tombolTeks(/Pesan via WhatsApp/);
      await gulirKe(pesanWA, 'end');
      await sorot(page.getByText(/^Total/).last().locator('xpath=..'), 'Total', mulai + 0.9, pada('ongkir', 0.3), { gulir: false });
      await ketuk(pesanWA, 'Pesan via WhatsApp', pada('whatsapp', 0), { gulir: false });
      await jeda(300);
      const m = jam();
      simpanan.pesanan = await tangkap();
      buang.push([m, jam()]);
    } else {
      const masuk = { teks: simpanan.pesanan, jam: jamKini() };
      const balas = [masuk, { aku: true, teks: 'Stoknya masih ada, Bu. Silakan transfer ya, Bu.', jam: jamKini() }];
      const chatSinta = (pesan) => page.setContent(halamanChat({ judul: 'Bu Sinta', pesan }));
      await buka('about:blank', async () => { await chatSinta([masuk]); });
      await kalimat(32);
      await page.evaluate(() => document.querySelector('#isi').scrollTo({ top: 1e6, behavior: 'smooth' }));
      await sorot(page.locator('.gelembung').first().locator('.ekor'), 'Alamat dan total', pada('dengan', 0), akhir, { gulir: false });
      await kalimat(33);
      await sampai(pada('ada', 0.2));
      await tambahPesan(page, balas[1]);
      await sorot(page.locator('.gelembung').last(), 'Balasan ke Bu Sinta', pada('minta', 0), akhir, { gulir: false });
      await kalimat(34);
      await tambahPesan(page, { teks: 'Sudah saya transfer ya.', jam: jamKini() });
      await sampai(pada('dibayar', 0.15));
      await buka(`${URL_TOKO}${PRODUK}`, () => page.getByText('Harga Agen').first().waitFor());
      await kalimat(35);
      await sorot(page.getByText('Rp 55.250', { exact: true }).first(), 'Harga khusus', mulai + 0.6, akhir, { gulir: false });
      await kalimat(36);
      // Tombol Tambah ke Keranjang berhenti di atas menu bawah.
      await tombol('Tambah ke Keranjang').evaluate((e) => { e.style.scrollMarginBottom = '120px'; e.scrollIntoView({ block: 'end', behavior: 'smooth' }); });
      await ketuk(tombol(WARNA), 'Warna', pada('warna', 0.2), { gulir: false });
      await ketuk(tombol(UKURAN), 'Ukuran', pada('ukuran', 0.2), { gulir: false });
      await ketuk(tombol('Tambah qty'), 'Jumlah', pada('jumlah', 0.2), { gulir: false });
      await kalimat(37);
      await ketuk(tombol('Tambah ke Keranjang'), 'Tambah ke Keranjang', pada('keranjang', 0), { gulir: false });
      await kalimat(38);
      const keep = tombol('Keep Produk');
      if (GLADI) await sorot(keep, 'Keep Produk', pada('produk'), akhir);
      else {
        await ketuk(keep, 'Keep Produk', pada('produk', 0.1));
        await muat(async () => { await jeda(3500); console.log('sesudah keep:', page.url(), (await page.innerText('body')).replace(/\n+/g, ' | ').slice(0, 400)); }, { ekor: 0.3 });
        await sampai(akhir);
      }
      await buka(`${URL_TOKO}/orders?tab=keranjang&sub=ready`, async () => {
        await page.waitForLoadState('networkidle').catch(() => {});
        await page.getByText('Tunik Alnaira').first().waitFor();
        const batas = page.getByText(/Batas keep/i).first();
        if (await batas.count()) await batas.evaluate((e) => e.scrollIntoView({ block: 'center' }));
        await page.screenshot({ path: path.join(os.tmpdir(), 'T05-keep.png') });
      });
      await kalimat(39);
      const batas = page.getByText(/Batas keep/i).first();
      if (await batas.count()) await sorot(batas, 'Batas keep', pada('ada', 0), akhir, { gulir: false });
      else console.log('  AWAS: "Batas keep" tidak tampil');
      await muat(async () => {
        if (GLADI) { await page.getByRole('checkbox', { name: /Tandai semua varian Tunik/ }).check(); await tombolTeks(/^Request Kirim/).tap(); }
        else {
          await page.getByText(/Batas keep/i).first().locator('xpath=ancestor::*[.//input[@type="checkbox"]][1]').locator('input[type=checkbox]').first().check();
          await tombolTeks(/^Buat Tagihan \+ Kirim Barang/).tap();
        }
        await page.waitForURL(/orders\/(kirim|tagih|buat)/, { waitUntil: 'commit', timeout: 20000 }).catch(() => {});
        await jeda(1500);
        if (!(await page.getByText('Kirim sebagai dropship', { exact: true }).isVisible().catch(() => false))) await tombolTeks(/^Lanjut$/).tap();
        await page.getByText('Kirim sebagai dropship', { exact: true }).waitFor();
        await tombolTeks(/^Ganti Alamat/).tap();
        await page.getByRole('button', { name: /^Bu Sinta — Sinta/ }).tap();
        await jeda(1200);
      }, { ekor: 0 });
      await kalimat(40);
      const drop = page.getByText('Kirim sebagai dropship', { exact: true }).first();
      await ketuk(drop, 'Kirim sebagai dropship', pada('dropship', 0), { gulir: false, bingkai: drop.locator('xpath=ancestor::*[.//input[@type="checkbox"]][1]') });
      await kalimat(41);
      const pengirim = page.getByLabel('Nama pengirim dropship');
      await ketuk(pengirim, 'Nama pengirim', mulai + 0.8, { gulir: false });
      if (!(await pengirim.inputValue())) await ketik(pengirim, TOKO, 50);
      await kalimat(42);
      await sampai(akhir);
      await muat(akunKartu, { ekor: 0 });
      await kalimat(43);
      const stat = page.getByText(/^Statistik Website/).first().locator('xpath=ancestor::*[contains(.,"Order WA")][1]');
      await sorot(stat, 'Statistik Website', pada('lihat', 0), akhir, { gulir: false, tepi: 0 });
      await kalimat(44);
      const sel = (t) => page.getByText(t, { exact: true }).first().locator('xpath=..');
      await sorot(sel('Dilihat'), 'Dilihat', pada('kali', 0), pada('dilihat', 0.1), { gulir: false });
      await sorot(sel('Order WA'), 'Order WA', pada('tombol', 0.4), akhir, { gulir: false });
      await kalimat(45);
      await sorot([tombol('Salin Link'), tombol('Bagikan')], 'Salin Link dan Bagikan', pada('bagikan', -0.3), pada('link', 0.4), { gulir: false });
    }
    await sampai(akhir + (BAGIAN === 3 ? 0.8 : 0));
    data.akhirVideo = jam();
  } catch (e) {
    if (e === SELESAI) data.akhirVideo = jam();
    else gagal = e;
    await page.screenshot({ path: path.join(os.tmpdir(), 'kelolify-video-T05-gagal.png') }).catch(() => {});
  }
  fs.writeFileSync(PESAN, JSON.stringify(simpanan, null, 1));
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
  const data = { lebar: VIEW.width, tinggi: VIEW.height, langkah: [], ketukan: [], tanda: [], sambungan: [] };
  const potongan = [];
  let bingkai = 0; // bingkai keluaran yang sudah tersusun
  for (const n of [1, 4, 2, 5, 3]) {
    const f = path.join(KELUAR, `${NAMA}-b${n}`);
    const d = JSON.parse(fs.readFileSync(`${f}.json`, 'utf8'));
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
  const daftar = path.join(os.tmpdir(), 'T05-gabung.txt');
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

// ---- Layar chat gambar sendiri -------------------------------------------------------------------------------
function jamKini() { return BAGIAN === 5 ? '08:01' : BAGIAN === 2 ? '08:00' : new Intl.DateTimeFormat('id-ID', { timeZone: 'Asia/Jakarta', hour: '2-digit', minute: '2-digit' }).format(new Date()).replace('.', ':'); }
function gayaChat() {
  return `<style>*{box-sizing:border-box;margin:0;-webkit-tap-highlight-color:transparent}html,body{height:100%}body{font:16px/1.42 Inter,"Noto Sans","Noto Color Emoji",sans-serif;color:#222126;background:#EEF0F6;display:flex;flex-direction:column}
  header{background:#fff;padding:14px 14px 12px;display:flex;align-items:center;gap:12px;border-bottom:1px solid #DDE0EA;flex:none}header b{font-size:17px;display:block}header small{color:#6A6A75;font-size:12.5px}
  .av{width:40px;height:40px;border-radius:50%;background:#D7DAF0;color:#27228F;font-weight:700;display:grid;place-items:center;flex:none}
  #isi{flex:1;overflow-y:auto;padding:16px 12px 24px;display:flex;flex-direction:column;gap:10px}
  .gelembung{max-width:86%;background:#fff;border-radius:14px;border-top-left-radius:4px;padding:10px 12px;align-self:flex-start;white-space:pre-wrap;overflow-wrap:anywhere;box-shadow:0 1px 1px #0001}
  .gelembung.aku{align-self:flex-end;background:#DCE3FF;border-radius:14px;border-top-right-radius:4px}.gelembung time{display:block;text-align:right;font-size:11.5px;color:#6A6A75;margin-top:4px}
  .link{color:#1D4ED8;text-decoration:underline}.baris,.warna,#stok,.ekor{display:block}#stok{font-weight:700}.warna{margin-top:6px}
  footer{flex:none;background:#fff;border-top:1px solid #DDE0EA;padding:10px 12px;display:flex;gap:10px;align-items:flex-end}#tulis{flex:1;background:#F1F2F7;border-radius:18px;padding:10px 14px;color:#6A6A75;white-space:pre-wrap;max-height:430px;overflow:hidden;overflow-wrap:anywhere}
  #tulis.isi{color:#222126}#kirim{width:46px;height:46px;border-radius:50%;border:0;background:#27228F;display:grid;place-items:center;flex:none}
  .kontak{display:flex;gap:12px;align-items:center;background:#fff;padding:14px;border-bottom:1px solid #E7E9F1}.kontak:active{background:#E4E7F7}.kontak b{display:block}.kontak small{color:#6A6A75}</style>`;
}
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
function isiPesan(teks) {
  const t = esc(teks.replaceAll(SLUG, SLUG_TAMPIL)).replace(/\*([^*\n]+)\*/g, '<b>$1</b>').replace(/https?:\/\/[^\s<]+/g, (u) => `<span class="link">${u}</span>`);
  const blok = t.trim().split(/\n\s*\n/);
  const out = blok.map((b) => {
    if (/^Stok per/.test(b)) { const [a, ...s] = b.split('\n'); return `<span id="stok">${a}</span><span class="warna">${s.join('\n')}</span>`; }
    if (/^➡/.test(b)) return `<span class="warna">${b}</span>`;
    return b;
  });
  // Pesanan pelanggan: separuh akhir (alamat s.d. total) dibungkus agar bisa disorot utuh.
  const i = out.findIndex((b) => /total|alamat|penerima/i.test(b));
  if (!/id="stok"/.test(out.join('')) && i > 0) return `${out.slice(0, i).join('\n\n')}\n<span class="ekor">${out.slice(i).join('\n\n')}</span>`;
  return out.join('\n\n').replace(/\n\n(<span class="warna">)/g, '$1');
}
const gelembung = (p) => `<div class="gelembung${p.aku ? ' aku' : ''}">${isiPesan(p.teks)}<time>${p.jam}</time></div>`;
function halamanChat({ judul, grup, pesan = [], tulis, jam = jamKini() }) {
  return `<!doctype html><meta name="viewport" content="width=device-width,initial-scale=1">${gayaChat()}<header><div class="av">${judul[0]}</div><div><b>${judul}</b><small>${grup ? 'Grup' : 'Chat'}</small></div></header>
  <div id="isi">${pesan.map(gelembung).join('')}<span id="ujung"></span></div>
  <footer><div id="tulis" class="${tulis ? 'isi' : ''}">${tulis ? isiPesan(tulis).replace(/ id="stok"/, '') : 'Tulis pesan'}</div><button id="kirim" aria-label="Kirim"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 2 11 13M22 2l-7 20-4-9-9-4z"/></svg></button></footer>
  <script>document.querySelector('#kirim').onclick=()=>{const t=document.querySelector('#tulis');if(!t.classList.contains('isi'))return;const g=document.createElement('div');g.className='gelembung aku';g.innerHTML=${JSON.stringify(tulis ? `${isiPesan(tulis)}<time>${jam}</time>` : '').replace(/</g, '\\u003c')};document.querySelector('#isi').insertBefore(g,document.querySelector('#ujung'));t.className='';t.textContent='Tulis pesan'}</script>`;
}
function halamanKontak() {
  const k = [['sinta', 'Bu Sinta', 'Pelanggan'], ['grup', 'Pelanggan Rima', 'Grup'], ['tika', 'Tika', 'Tetangga']];
  return `<!doctype html><meta name="viewport" content="width=device-width,initial-scale=1">${gayaChat()}<header><div><b>Kirim ke…</b><small>Pilih kontak atau grup</small></div></header>${k.map(([id, n, s]) => `<div class="kontak" id="${id}"><div class="av">${n[0]}</div><div><b>${n}</b><small>${s}</small></div></div>`).join('')}`;
}
async function tambahPesan(page, p) {
  await page.evaluate((h) => { document.querySelector('#ujung').insertAdjacentHTML('beforebegin', h); document.querySelector('#isi').scrollTo({ top: 1e6, behavior: 'smooth' }); }, gelembung(p));
}

/** Sesi Rima lewat "Login sebagai Pelanggan" (API impersonate) di luar kamera; akun admin dari env. */
async function masukDulu() {
  if (!process.env.ADMIN_EMAIL || !process.env.ADMIN_PASS) throw new Error('Isi env ADMIN_EMAIL dan ADMIN_PASS (admin toko contoh)');
  const b = await chromium.launch();
  const p = await (await b.newContext({ viewport: VIEW, isMobile: true, hasTouch: true })).newPage();
  await p.goto(`${URL_TOKO}/admin/login`, { waitUntil: 'networkidle' });
  await p.getByPlaceholder('08xx... atau admin@email.com').fill(process.env.ADMIN_EMAIL);
  await p.locator('input[type=password]').first().fill(process.env.ADMIN_PASS);
  await p.getByRole('button', { name: /Masuk/ }).first().click();
  await p.waitForURL((u) => !u.pathname.startsWith('/admin/login'), { timeout: 60000, waitUntil: 'commit' });
  const tautan = await p.evaluate(async (id) => (await (await fetch(`/api/admin/customers/${id}/impersonate`, { method: 'POST' })).json()).url, RIMA);
  if (!tautan) throw new Error('Tautan Login sebagai Pelanggan gagal dibuat');
  const ctx = await b.newContext({ viewport: VIEW, isMobile: true, hasTouch: true });
  const q = await ctx.newPage();
  await q.goto(tautan, { waitUntil: 'networkidle' });
  await q.waitForTimeout(2500);
  await ctx.storageState({ path: SESI });
  await b.close();
}
