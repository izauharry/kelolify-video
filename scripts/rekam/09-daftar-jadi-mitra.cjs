'use strict';
/**
 * Rekaman episode T09 "Daftar mitra, harga lebih murah" (skill `ui-demo`, catatan lokal Kelolify).
 *
 *   node scripts/rekam/09-daftar-jadi-mitra.cjs --bagian=1 [--gladi]  tanpa login: Beranda, Daftar, isi data akun (kalimat 1-19)
 *   node scripts/rekam/09-daftar-jadi-mitra.cjs --bagian=2 [--gladi]  akun baru dari bagian 1: alamat, daftar, cek harga (20-30)
 *   node scripts/rekam/09-daftar-jadi-mitra.cjs --bagian=3 [--gladi]  akun Customer Umum lain: level top-up, daftar dari Akun Saya (31-36)
 *   node scripts/rekam/09-daftar-jadi-mitra.cjs --gabung
 *
 * Syarat toko contoh (kembalikan sesudahnya, lihat naskah/T09): Reseller gratis, Agen dibuka top-up Rp500.000.
 * Env: T09_PASS (password akun fiktif), T09_AKUN2 (storageState Customer Umum beralamat, untuk bagian 3).
 * `--gladi` berhenti sebelum klik yang membuat akun / mengubah level. Tiap rekaman bagian 1 membuat satu akun: ganti T09_HP.
 * Cara kerja (jadwal waktu kata, `muat`, kilat penyamaan jam) sama dengan 05-website-toko-saya.cjs, SOP 5l.
 */
const { chromium } = require('playwright');
const { execFileSync } = require('child_process');
const fs = require('fs');
const os = require('os');
const path = require('path');

const URL_TOKO = 'https://contoh.kelolify.com';
const NAMA = '09-daftar-jadi-mitra';
const PEMBELI = { nama: 'Nina Kartika', toko: 'Nina Hijab', hp: process.env.T09_HP || '089900001299', kecamatan: 'Coblong', alamat: 'Jl. Melati No. 8, RT 04/RW 02' };
const PASS = process.env.T09_PASS;
const AKAR = path.join(__dirname, '..', '..');
const KELUAR = path.join(AKAR, 'public', 'rekaman');
const AKUN1 = path.join(os.tmpdir(), 'kelolify-video-T09-akun1.json'); // sesi + alamat halaman sesudah bagian 1
const arg = (n) => process.argv.find((a) => a.startsWith(`--${n}`));
const GLADI = !!arg('gladi');
const BAGIAN = Number((arg('bagian') || '--bagian=1').split('=')[1]);
const VIEW = { width: 390, height: 844 };
const FPS = 30;
const MENDAHULUI = 0.1; // video mendahului jam peristiwa (diukur dari efek ketukan, SOP 5h)
const SELA = 0.35; // diam antar narasi
const SELESAI = Symbol('selesai');

const naskah = JSON.parse(fs.readFileSync(path.join(AKAR, 'naskah', 'tutorial', `${NAMA}.json`), 'utf8'));
const kata = JSON.parse(fs.readFileSync(path.join(__dirname, '09-waktu-kata.json'), 'utf8'));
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
  const simpanan = BAGIAN === 2 ? JSON.parse(fs.readFileSync(AKUN1, 'utf8')) : {};
  const browser = await chromium.launch({ args: ['--force-device-scale-factor=2'] });
  const context = await browser.newContext({
    timezoneId: "Asia/Jakarta", // tanpa ini jam di layar ikut UTC
    viewport: VIEW, deviceScaleFactor: 2, isMobile: true, hasTouch: true, ...(BAGIAN === 2 ? { storageState: simpanan.sesi } : BAGIAN === 3 ? { storageState: process.env.T09_AKUN2 } : {}),
    recordVideo: { dir: KELUAR, size: { width: 780, height: 1688 } },
  });
  // Tautan WhatsApp dicegat: alamatnya disimpan, tidak ada tab baru dan tidak ada pesan terkirim.
  await context.addInitScript(() => {
    window.open = (u) => { window.__buka = String(u); return null; };
    document.addEventListener('click', (e) => { const a = e.target.closest?.('a[href*="wa.me"],a[href*="whatsapp.com"]'); if (a) { e.preventDefault(); window.__buka = a.href; } }, true);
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
  let gagal;
  try {
    const nav = (nama) => page.locator('nav a:visible').filter({ hasText: nama }).first();
    const tunik = () => page.locator('a:visible').filter({ hasText: 'Tunik Alnaira' }).last();
    const radio = (nama) => page.getByRole('radio').filter({ hasText: nama });
    const level = (nama) => page.getByRole('button').filter({ hasText: new RegExp(`^${nama}`) }).first();
    const kartu = (isi) => page.locator('div.rounded-lg:visible').filter({ hasText: isi }).last();
    const isian = (ph) => page.getByPlaceholder(ph);
    const readyStock = async () => { await tombolTeks(/^Ready Stock/).tap(); await tunik().waitFor(); await jeda(1500); };
    const produkSiap = async () => { await page.waitForURL(/\/product\//, { waitUntil: 'commit' }); await page.getByRole('heading', { name: 'Tunik Alnaira' }).first().waitFor(); };
    if (BAGIAN === 1) {
      await buka(URL_TOKO, readyStock);
      await kalimat(1);
      await sampai(pada('mau', 0));
      await tunik().evaluate((e) => e.scrollIntoView({ block: 'center', behavior: 'smooth' }));
      await kalimat(2);
      await ketuk(tunik(), 'Tunik Alnaira', pada('alnaira', 0), { gulir: false });
      await muat(produkSiap, { ekor: 0.1, reda: 2500 });
      await sorot(page.getByText('Rp 65.000', { exact: true }).first(), 'Harga normal', pada('ini', 0.7), akhir, { gulir: false, tepi: 6 });
      await kalimat(3);
      await kalimat(4);
      await ketuk(nav('Akun Saya'), 'Akun Saya', pada('saya', 0), { gulir: false });
      const daftar = page.locator('a:visible, button:visible').filter({ hasText: /^Daftar$/ }).first();
      await muat(async () => { await page.waitForURL(/login/); await daftar.waitFor({ timeout: 20000 }); }, { ekor: 0.1, reda: 1200 });
      await kalimat(5);
      await ketuk(daftar, 'Daftar', pada('daftar', 0), { gulir: false });
      await muat(async () => { await page.waitForURL(/daftar/); await radio('Agen').waitFor({ timeout: 20000 }); }, { ekor: 0.1, reda: 1200 });
      if (!/GRATIS/.test(await radio('Reseller').innerText())) throw new Error('Reseller belum gratis di toko contoh');
      await kalimat(6);
      await sorot([page.getByText('Daftar sebagai', { exact: true }), radio('Agen')], 'Daftar sebagai', pada('level', -0.2), akhir, { gulir: false, tepi: 6 });
      await kalimat(7);
      await sorot([radio('Reseller'), radio('Agen')], 'Level mitra', pada('level', -0.2), akhir, { gulir: false, tepi: 3 });
      await kalimat(8);
      await sorot(radio('Reseller'), 'Level gratis', pada('gratis', -0.5), akhir, { gulir: false, tepi: 3 });
      await kalimat(9);
      await sorot(radio('Agen'), 'Level top-up', pada('perlu', -0.3), akhir, { gulir: false, tepi: 3 });
      await kalimat(10);
      await sorot(radio('Agen').locator('> span').last(), 'Jadi saldo belanja', pada('hilang', -0.4), akhir, { gulir: false, tepi: 5 });
      await kalimat(11);
      await ketuk(radio('Reseller'), 'Pilih level', pada('levelnya', 0), { gulir: false });
      await kalimat(12);
      const nama = isian('Nama kamu'), toko = isian(/Toko Mawar/), hp = isian(/^08/), email = isian('contoh@email.com'), p1 = isian('Min. 8 karakter'), p2 = isian('Ulangi password');
      await gulirKe(toko);
      await ketuk(nama, 'Nama lengkap', pada('lengkap', -0.1), { gulir: false });
      await ketik(nama, PEMBELI.nama, 25);
      await ketuk(toko, 'Nama toko', pada('tokomu', -0.1), { gulir: false });
      await ketik(toko, PEMBELI.toko, 35);
      await kalimat(13);
      await sorot(toko, 'Nama toko', pada('toko', -0.3), akhir, { gulir: false });
      await kalimat(14);
      await gulirKe(hp);
      await ketuk(hp, 'Nomor WhatsApp', pada('whatsapp', -0.1), { gulir: false });
      await ketik(hp, PEMBELI.hp, 40);
      await kalimat(15);
      await sorot(hp, 'Nomor WhatsApp', pada('nomornya', 0), akhir, { gulir: false });
      await kalimat(16);
      await sorot(email, 'Email opsional', pada('emailnya', 0), akhir, { gulir: false });
      await kalimat(17);
      await gulirKe(p1);
      await ketuk(p1, 'Password', pada('password', 0.1), { gulir: false });
      await ketik(p1, PASS, 45);
      await ketuk(p2, 'Ulangi password', pada('lagi', -0.1), { gulir: false });
      await ketik(p2, PASS, 45);
      await kalimat(18);
      await sorot([p1, p2], 'Password', pada('catat', 0), akhir, { gulir: false });
      await kalimat(19);
      const lanjut = tombol('Lanjut: Isi Alamat');
      await gulirKe(lanjut);
      if (GLADI) { await sorot(lanjut, 'Lanjut: Isi Alamat', pada('alamat', 0), akhir, { gulir: false }); throw SELESAI; }
      await ketuk(lanjut, 'Lanjut: Isi Alamat', pada('alamat', 0), { gulir: false });
      await sampai(akhir);
      data.akhirVideo = jam();
      await page.waitForURL(/mitra/, { timeout: 60000 });
      fs.writeFileSync(AKUN1, JSON.stringify({ sesi: await context.storageState(), url: page.url() }));
      console.log('akun jadi:', PEMBELI.hp, page.url());
    } else if (BAGIAN === 2) {
      const isiAlamat = tombol('Isi Alamat Sekarang');
      await buka(simpanan.url, () => isiAlamat.waitFor({ timeout: 20000 }));
      await kalimat(20);
      await sorot(kartu('Akun kamu sudah jadi'), 'Akun sudah jadi', pada('sudah', -0.2), pada('sekarang', -0.3), { gulir: false, tepi: 2 });
      await kalimat(21);
      await ketuk(isiAlamat, 'Isi Alamat Sekarang', pada('sekarang', 0), { gulir: false });
      const lab = isian('Rumah / Kantor / dll.'), pen = isian('Nama lengkap penerima'), hp = isian('08xx xxxx xxxx'), alm = isian(/RT\/RW/), kec = isian(/Ketik nama kecamatan/), pos = isian('00000');
      await muat(() => lab.waitFor(), { ekor: 0.1, reda: 700 });
      await kalimat(22);
      await ketuk(lab, 'Label', pada('rumah', -0.3), { gulir: false });
      await ketik(lab, 'Rumah', 60);
      console.log('terisi:', await pen.inputValue(), await hp.inputValue());
      await ketuk(pen, 'Nama penerima', pada('penerima', -0.2), { gulir: false });
      if (!(await pen.inputValue())) await ketik(pen, PEMBELI.nama, 25);
      await ketuk(hp, 'Nomor HP', pada('hap', -0.2), { gulir: false });
      if (!(await hp.inputValue())) await ketik(hp, PEMBELI.hp, 30);
      await kalimat(23);
      await gulirKe(alm);
      await ketuk(alm, 'Alamat lengkap', pada('alamat', 0.1), { gulir: false });
      await ketik(alm, PEMBELI.alamat, 22);
      await ketuk(kec, 'Kecamatan', pada('kecamatanmu', -0.3), { gulir: false });
      await ketik(kec, PEMBELI.kecamatan, 30);
      const pilihan = page.getByRole('option').filter({ hasText: /Coblong/ }).first();
      await muat(() => pilihan.waitFor({ timeout: 15000 }), { ekor: 0.05, reda: 300 });
      await ketuk(pilihan, 'Pilih kecamatan', pada('daftar', 0), { gulir: false });
      await kalimat(24);
      await gulirKe(pos);
      const kota = page.getByText('Kabupaten/Kota', { exact: true }).first();
      await sorot([kota, pos], 'Kota dan kode pos', pada('kode', -0.2), pada('terisi', 0.1), { gulir: false, tepi: 6 });
      const tambahAlamat = tombol('Tambah Alamat').last();
      if (GLADI) { await sorot(tambahAlamat, 'Tambah Alamat', pada('alamat', 0), akhir, { gulir: false }); throw SELESAI; }
      await ketuk(tambahAlamat, 'Tambah Alamat', pada('alamat', 0), { gulir: false });
      const daftar = tombol('Daftar Sekarang (Gratis)');
      await muat(async () => { await page.getByRole('button', { name: 'Ubah alamat' }).waitFor({ timeout: 30000 }); await daftar.evaluate((e) => e.scrollIntoView({ block: 'center' })); }, { ekor: 0.1, reda: 1200 });
      await kalimat(25);
      await sorot(kartu('2 · Alamat Utama'), 'Alamat sudah masuk', pada('alamatnya', 0), pada('masuk', 0.4), { gulir: false, tepi: 0 });
      await ketuk(daftar, 'Daftar Sekarang', pada('sekarang', 0), { gulir: false });
      const mulaiBelanja = page.getByRole('link', { name: 'Mulai Belanja dengan Harga Khusus' });
      await muat(async () => { await mulaiBelanja.waitFor({ timeout: 40000 }); await page.evaluate(() => scrollTo(0, 0)); }, { ekor: 0.1, reda: 1500 });
      await kalimat(26);
      await sorot(kartu('Selamat, kamu sekarang'), 'Selamat', pada('selamat', -0.2), akhir, { gulir: false, tepi: 2 });
      await kalimat(27);
      await ketuk(mulaiBelanja, 'Mulai Belanja dengan Harga Khusus', pada('khusus', 0), { gulir: false });
      await muat(async () => { await page.waitForURL((u) => u.pathname === '/'); await page.waitForLoadState('networkidle').catch(() => {}); await readyStock(); await tunik().evaluate((e) => e.scrollIntoView({ block: 'center' })); }, { ekor: 0.1, reda: 1500 });
      await page.screenshot({ path: path.join(os.tmpdir(), 'T09-beranda-mitra.png') });
      await kalimat(28);
      await ketuk(tunik(), 'Tunik Alnaira', pada('alnaira', 0.1), { gulir: false });
      await muat(produkSiap, { ekor: 0.1, reda: 2500 });
      await kalimat(29);
      const baru = page.getByText('Rp 58.500', { exact: true }).first();
      await sorot([baru, page.getByText('Rp 65.000', { exact: true }).first()], 'Harga mitra', pada('turun', -0.2), akhir, { gulir: false, tepi: 6 });
      await kalimat(30);
    } else {
      await buka(`${URL_TOKO}/mitra`, async () => {
        await level('Agen').tap();
        await page.locator('select').selectOption({ label: 'BCA' });
        await level('Reseller').tap();
        await page.evaluate(() => scrollTo(0, 0));
      });
      const kirim = tombol('Kirim Pendaftaran + Top-up');
      await kalimat(31);
      await ketuk(level('Agen'), 'Level top-up', pada('top-ap', 0), { gulir: false });
      await jeda(250);
      const metode = page.getByText('Metode Pembayaran', { exact: true });
      await gulirKe(metode);
      await sorot(metode.locator('xpath=..'), 'Petunjuk transfer', pada('dulu', 0.1), akhir, { gulir: false, tepi: 0 });
      await kalimat(32);
      await gulirKe(kirim);
      await sorot(kirim, 'Kirim pendaftaran', pada('admin', -0.2), pada('konfirmasi', 0.6), { gulir: false });
      await buka(URL_TOKO);
      await kalimat(33);
      await kalimat(34);
      await ketuk(nav('Akun Saya'), 'Akun Saya', pada('saya', 0), { gulir: false });
      const dm = page.locator('a:visible, button:visible').filter({ hasText: 'Daftar Mitra / Reseller' }).first();
      await muat(() => dm.waitFor({ timeout: 20000 }), { ekor: 0.1, reda: 1200 });
      await ketuk(dm, 'Daftar Mitra', pada('mitra', 0), { gulir: false });
      await muat(async () => { await level('Agen').waitFor({ timeout: 20000 }); await page.getByRole('button', { name: 'Ubah alamat' }).waitFor(); }, { ekor: 0.1, reda: 800 });
      await kalimat(35);
      const daftar = tombol('Daftar Sekarang (Gratis)');
      await ketuk(level('Reseller'), 'Pilih level', pada('levelnya', -0.1), { gulir: false });
      await sorot(kartu('2 · Alamat Utama'), 'Alamat', pada('alamat', -0.4), pada('alamat', 0.25), { gulir: false, tepi: 0 });
      if (GLADI) { await sorot(daftar, 'Daftar Sekarang', pada('sekarang', 0), akhir, { gulir: true }); throw SELESAI; }
      await gulirKe(daftar);
      await ketuk(daftar, 'Daftar Sekarang', pada('sekarang', 0), { gulir: false });
      await muat(async () => { await page.getByRole('link', { name: 'Mulai Belanja dengan Harga Khusus' }).waitFor({ timeout: 40000 }); await page.evaluate(() => scrollTo(0, 0)); }, { ekor: 0.1, reda: 1500 });
      await kalimat(36);
      await sorot(kartu('Selamat, kamu sekarang'), 'Selamat', pada('order', 0), pada('mitra', 0.2), { gulir: false, tepi: 2 });
      await sampai(akhir + 0.8);
    }
    if (!data.akhirVideo) { await sampai(akhir); data.akhirVideo = jam(); }
  } catch (e) {
    if (e === SELESAI) data.akhirVideo = jam(); // gladi
    else gagal = e;
    await page.screenshot({ path: path.join(os.tmpdir(), 'kelolify-video-T09-gagal.png') }).catch(() => {});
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
  const data = { lebar: VIEW.width, tinggi: VIEW.height, langkah: [], ketukan: [], tanda: [], sambungan: [] };
  const potongan = [];
  let bingkai = 0; // bingkai keluaran yang sudah tersusun
  for (const n of [1, 2, 3]) {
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
  const daftar = path.join(os.tmpdir(), 'T09-gabung.txt');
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
