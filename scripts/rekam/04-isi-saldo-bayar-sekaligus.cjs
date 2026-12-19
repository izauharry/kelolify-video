'use strict';
/**
 * Rekaman episode T04 "Isi Saldo, bayar banyak tagihan sekaligus" (skill `ui-demo`, catatan lokal Kelolify).
 *
 *   ADMIN_EMAIL=… ADMIN_PASS=… node scripts/rekam/04-isi-saldo-bayar-sekaligus.cjs --bagian=1 [--rehearse]
 *   (admin toko contoh memverifikasi top-up)                      → --bagian=2 [--rehearse]
 *   node … --bagian=3   (Kombinasi: Tagihan Tunik › Bayar Sekarang › … › Bayar dengan Kombinasi)
 *   (admin mengonfirmasi porsi transfer kombinasi)                → --bagian=4
 *   node scripts/rekam/04-isi-saldo-bayar-sekaligus.cjs --gabung
 *
 * Bagian 1: Beranda › strip saldo › Saldo › Top-up Saldo › Rp 500.000 › BCA › Salin Nominal › kode unik › bukti ›
 *   Top-up Sekarang › Menunggu Verifikasi. `--rehearse` berhenti SEBELUM top-up dikirim.
 * Bagian 2: notifikasi top-up › saldo bertambah › Tagihan › Semua › centang Ongkir + Barang Scarf + DP › Pakai Saldo ›
 *   Bayar › lunas › Tagihan Tunik › Bayar Sekarang › Transfer / QRIS › Lanjut Bayar › Kombinasi (Saldo + BCA) ›
 *   Bayar dengan Kombinasi. `--rehearse` berhenti SEBELUM Bayar (Pakai Saldo).
 * Bagian 3: tagihan Tunik Lunas › halaman Saldo › riwayat.
 * Data disiapkan 19 Des (lihat catatan naskah): saldo Rima Rp81.250, Tagihan Ongkir #29578, Barang #29579 (Scarf),
 * Barang #29580 (Tunik), Tagihan DP Rossa. Sesi Rima lewat "Login sebagai Pelanggan" (API impersonate) di luar kamera.
 */
const { chromium } = require('playwright');
const { execFileSync } = require('child_process');
const fs = require('fs');
const os = require('os');
const path = require('path');

const URL_TOKO = 'https://contoh.kelolify.com';
const NAMA = '04-isi-saldo-bayar-sekaligus';
const RIMA = 'e502ae10-5b8f-4684-be22-f697960fb351'; // pelanggan Rima di toko contoh
const TUNIK = '20204e4d-f40e-4654-a99a-e46700369c60'; // Tagihan Barang #29580 (dibayar Kombinasi di bagian 2)
const BUKTI = path.join(__dirname, 'aset', 'contoh-bukti-transfer.png');
const KELUAR = path.join(__dirname, '..', '..', 'public', 'rekaman');
const SESI = path.join(os.tmpdir(), 'kelolify-video-T04-sesi.json');
const arg = (n) => process.argv.find((a) => a.startsWith(`--${n}`));
const REHEARSE = !!arg('rehearse');
const BAGIAN = Number((arg('bagian') || '--bagian=1').split('=')[1]);
const VIEW = { width: 390, height: 844 };
/** Diisi sesudah rekaman diukur (lihat skrip ep3 untuk arti masing-masing). */
const MENDAHULUI = {};
const PINDAH = {
  // Banner "Saldo terpakai" tergulir ke luar layar (y=-3): sorot bagian "DP Lunas" + daftar yang tinggal Tunik.
  2: { ketukan: { 'Lunas pakai saldo': { t: 70.2, x: 18, y: 525, w: 354, h: 129, lama: 3 } } },
};
const TAMBAH = {};
const TAHAN = {};
const BUANG = {
  1: [[0, 15.6]], // Beranda masih memuat sebelum kalimat pertama
  2: [[83.2, 1e9]], // sesudah "Tenang, …": Kombinasi direkam ulang di bagian 3
};
/**
 * Koreksi sesudah gabung + hapus-jeda + rapatkan (19 Des, dilakukan sekali di public/rekaman/<id>.{mp4,json}):
 * - catatan admin "Rapikan data demo video" di Riwayat Saldo bagian 1 ditutup kotak putih (drawbox x150 y1034/1230
 *   w300 h30, t 8,5–20,45 dtk);
 * - kotak "Menunggu Verifikasi" = kartu TAGIHAN TOP-UP (15,123,357,186); "Semua" = chip sesudah ringkasan dimuat
 *   (307,330,62,36); "Lunas pakai saldo" mulai 103,4 dtk (kartu DP Lunas baru tampil ±102,7; kotak muncul ±0,6 dtk sebelum t), lama 1,3.
 * - pratinjau 2: layar kosong sebelum kartu DP Lunas tampil diganti bingkai termuat (overlay 100,35–102,7 dtk),
 *   kotak "Lunas pakai saldo" jadi 100,95 dtk lama 3; overlay Beranda dimajukan ke 168,45 ("Memuat…").
 * - pratinjau 1: Beranda/Saldo yang masih memuat di akhir diganti bingkai yang sudah termuat (overlay still
 *   168,75–170,75 dan 171,5–173,05 dtk).
 */
const NAV_BAWAH = 72; // tinggi menu bawah (px CSS): elemen digulir ke tengah area di atasnya
/** Toko menolak bukti transfer yang sama dipakai dua kali: tiap pemakaian dapat salinan bergeser sendiri. */
function buktiBaru(nama, geser) {
  const f = path.join(os.tmpdir(), `kelolify-video-T04-${nama}.png`);
  if (!fs.existsSync(f)) execFileSync('ffmpeg', ['-v', 'error', '-y', '-i', BUKTI, '-vf', `drawbox=x=${geser}:y=0:w=4:h=4:color=white@1:t=fill,eq=brightness=0.0${geser}`, f]);
  return f;
}
const rp = (s) => Number(String(s).replace(/[^0-9]/g, ''));

(async () => {
  if (arg('gabung')) return gabung();
  if (arg('sesi-baru') && fs.existsSync(SESI)) fs.unlinkSync(SESI);
  if (!fs.existsSync(SESI)) await masukDulu();
  fs.mkdirSync(KELUAR, { recursive: true });
  const browser = await chromium.launch({ args: ['--force-device-scale-factor=2'] });
  const context = await browser.newContext({
    viewport: VIEW, deviceScaleFactor: 2, isMobile: true, hasTouch: true,
    storageState: SESI,
    ...(REHEARSE ? {} : { recordVideo: { dir: KELUAR, size: { width: 780, height: 1688 } } }),
  });
  const page = await context.newPage();
  context.on('page', (p) => { if (p !== page) p.close().catch(() => {}); }); // tab WhatsApp admin, bila ada
  const t0 = Date.now();
  const detik = () => (Date.now() - t0) / 1000;
  const data = { lebar: VIEW.width, tinggi: VIEW.height, langkah: [], ketukan: [], tanda: [] };
  const jeda = (ms) => page.waitForTimeout(ms);
  // Lama tiap kalimat = durasi MP3 narasinya (scripts/narasi-elevenlabs.mjs dijalankan lebih dulu) + 0,35 dtk.
  // Kalimat yang dipecah dua di naskah tapi dinarasikan utuh (`narasiGabung`) dicari dari awalnya.
  // Tanpa MP3: huruf ÷ 13 detik.
  const ep = JSON.parse(fs.readFileSync(path.join(__dirname, '..', '..', 'naskah', 'tutorial', `${NAMA}.json`), 'utf8'));
  const bacaan = (teks) => {
    const k = ep.kalimat.find((x) => x.narasi && (x.teks === teks || (x.narasiGabung && teks.startsWith(x.teks))));
    const mp3 = k && path.join(__dirname, '..', '..', 'public', k.narasi);
    if (mp3 && fs.existsSync(mp3)) return Math.round((durasi(mp3) + 0.35) * 1000);
    return Math.max(1500, Math.round((teks.length / 13) * 1000));
  };
  let bebasPada = 0; // detik saat narasi yang sedang berjalan selesai
  const langkah = (judul) => data.langkah.push({ nomor: data.langkah.length + 1, judul, mulai: detik() });
  /** Tanda kalimat narasi mulai, lalu tunggu sepanjang kalimatnya (`tunggu=false`: aksi berjalan bersamaan). */
  async function kalimat(teks, tunggu = true) {
    // Kalimat berikutnya tidak pernah mulai sebelum narasi sebelumnya selesai.
    const sisa = bebasPada - detik();
    if (sisa > 0) await jeda(Math.round(sisa * 1000));
    const lama = bacaan(teks);
    data.tanda.push({ t: detik(), teks, lama: lama / 1000 });
    bebasPada = detik() + lama / 1000;
    if (REHEARSE) console.log('  narasi', (lama / 1000).toFixed(1), teks);
    if (tunggu) await jeda(lama);
  }
  // scrollIntoView ikut menggulir wadah bergulir terdekat (isi modal Edit Pesanan), bukan hanya jendela.
  // Tanpa ini Playwright menggulir sendiri SAAT mengetuk dan kotak ketukan yang tercatat meleset
  // (17 Des: Simpan & Download Detail Tagihan dikoreksi manual dari video).
  async function gulirKe(el) {
    await el.evaluate((e) => e.scrollIntoView({ block: 'center', behavior: 'smooth' }));
    await jeda(900);
  }
  async function kotak(el, label, cekLayar = true) {
    await el.waitFor({ state: 'visible', timeout: 10000 }).catch(() => {});
    if (!(await el.isVisible().catch(() => false))) throw new Error(`Tidak terlihat: ${label}`);
    // Tunggu tata letak diam (gambar dimuat, gulir halus selesai): dua ukuran berturut-turut sama.
    let b = await el.boundingBox();
    for (let i = 0; i < 10; i++) {
      await jeda(150);
      const c = await el.boundingBox();
      if (b && c && Math.abs(c.x - b.x) < 1 && Math.abs(c.y - b.y) < 1) break;
      b = c;
    }
    if (!b) throw new Error(`Tanpa kotak: ${label}`);
    if (cekLayar && (b.y < 0 || b.y + b.height > VIEW.height - NAV_BAWAH)) throw new Error(`Di luar layar (akan digulir Playwright saat diketuk): ${label} y=${Math.round(b.y)}`);
    return b;
  }
  // diam: tetap diklik, tapi tanpa kamera/titik/kotak (pemilik 18 Des: adegan "barang di keranjang belum
  // terpesan" jangan mengarah ke ikon keranjang di pojok kanan atas).
  async function ketuk(el, label, { tunggu = 1500, gulir = true, zoom, diam = false } = {}) {
    if (gulir) await gulirKe(el);
    await jeda(600);
    const b = await kotak(el, label, gulir);
    if (REHEARSE) console.log('OK ketuk', label, Math.round(b.x), Math.round(b.y), Math.round(b.width), Math.round(b.height));
    await jeda(900); // kamera mendekat sebelum ketukan
    if (!diam) data.ketukan.push({ t: detik(), x: b.x, y: b.y, w: b.width, h: b.height, label, ...(zoom ? { zoom } : {}) });
    await el.tap();
    await jeda(tunggu);
  }
  /** Sorot info di layar tanpa mengetuk (kamera mendekat, kotak stabilo `lama` detik). */
  async function sorot(els, label, lama = 2, { gulir = true, zoom } = {}) {
    const daftar = Array.isArray(els) ? els : [els];
    if (gulir) await gulirKe(daftar[0]);
    await jeda(500);
    const bs = [];
    for (const el of daftar) bs.push(await kotak(el, label, gulir));
    const x = Math.min(...bs.map((b) => b.x)), y = Math.min(...bs.map((b) => b.y));
    const x2 = Math.max(...bs.map((b) => b.x + b.width)), y2 = Math.max(...bs.map((b) => b.y + b.height));
    if (REHEARSE) console.log('OK sorot', label, Math.round(x), Math.round(y), Math.round(x2 - x), Math.round(y2 - y));
    await jeda(1200); // kamera mendekat
    data.ketukan.push({ t: detik(), x, y, w: x2 - x, h: y2 - y, label, sorot: true, lama, ...(zoom ? { zoom } : {}) });
    await jeda(lama * 1000);
  }
  const tombol = (nama) => page.getByRole('button', { name: nama, exact: true });

  const tombolTeks = (re) => page.locator('button:visible').filter({ hasText: re }).first();
  const ketik = async (el, teks) => { await el.pressSequentially(teks, { delay: 70 }); await jeda(400); };

  try {
    if (BAGIAN === 1) {
      await page.goto(URL_TOKO, { waitUntil: 'networkidle' });
      await jeda(1200);
      await kalimat('Punya banyak tagihan? Bayar sekaligus pakai Saldo, yuk.');

      langkah('Buka halaman Saldo');
      await kalimat('Lihat strip saldo di Beranda? Klik, ya.', false);
      const strip = page.getByText('Saldo · Halo, Rima', { exact: false }).first().locator('xpath=ancestor::a[1]');
      await sorot(strip, 'Strip saldo', 1.6, { gulir: false });
      await ketuk(strip, 'Lihat saldo', { gulir: false, tunggu: 2200 });
      await page.waitForLoadState('networkidle');
      await kalimat('Saldo itu dompetmu di toko ini.', false);
      await sorot(page.getByText('Saldo Kamu', { exact: true }).first().locator('xpath=..'), 'Saldo Kamu', 2.4, { gulir: false });
      await kalimat('Uang refund juga otomatis masuk ke sini.');

      langkah('Klik Top-up Saldo');
      await kalimat('Saldomu tinggal sedikit? Isi dulu lewat Top-up Saldo.', false);
      await jeda(1800);
      await ketuk(page.locator('a:visible, button:visible').filter({ hasText: /^Top-up Saldo/ }).first(), 'Top-up Saldo', { gulir: false, tunggu: 2200 });
      await page.waitForURL((u) => u.pathname.startsWith('/saldo/topup'), { timeout: 20000 });
      await page.waitForLoadState('networkidle');

      langkah('Pilih nominal');
      await kalimat('Pilih nominalnya.', false);
      await ketuk(tombolTeks(/^Rp 500\.000$/), 'Rp 500.000', { gulir: false, tunggu: 900 });
      await kalimat('Mau angka lain? Ketik sendiri juga bisa.', false);
      await sorot(page.locator('input[type=number]:visible').first(), 'Kolom nominal', 2.4, { gulir: false });

      langkah('Pilih rekening & Salin Nominal');
      await kalimat('Lalu pilih rekening tujuan transfer.', false);
      const metode = page.locator('select:visible').first();
      await ketuk(metode, 'Metode Pembayaran', { tunggu: 300 });
      await metode.selectOption({ label: 'BCA' });
      await jeda(1500);
      await kalimat('Klik Salin Nominal, supaya angka transfermu pas.', false);
      await ketuk(tombol('Salin Nominal').first(), 'Salin Nominal', { tunggu: 1200 });
      await kalimat('Tiga angka terakhir itu kode unik.', false);
      await sorot(page.getByText('Nominal transfer', { exact: true }).first().locator('xpath=..'), 'Kode unik', 2.2, { gulir: false });
      await kalimat('Kode unik bikin transfermu gampang dikenali admin.');

      langkah('Unggah bukti, Top-up Sekarang');
      await kalimat('Sudah transfer dari m-Banking? Klik Pilih foto, lalu pilih buktinya.', false);
      const pilihFoto = tombolTeks(/^Pilih foto \/ PDF bukti transfer/);
      await gulirKe(pilihFoto);
      const [chooser] = await Promise.all([page.waitForEvent('filechooser'), ketuk(pilihFoto, 'Pilih foto bukti', { gulir: false, tunggu: 300 })]);
      await chooser.setFiles(buktiBaru('topup', 6));
      await jeda(2500);
      await kalimat('Terakhir, klik Top-up Sekarang.', false);
      const kirim = tombol('Top-up Sekarang').last();
      if (REHEARSE) {
        await kotak(kirim, 'Top-up Sekarang', false);
        console.log('Rehearse berhenti sebelum Top-up Sekarang.');
        return;
      }
      await ketuk(kirim, 'Top-up Sekarang', { tunggu: 2500 });
      await page.getByText(/Menunggu Verifikasi/).first().waitFor({ state: 'visible', timeout: 30000 });
      await kalimat('Statusnya Menunggu Verifikasi. Artinya admin lagi cek transfermu.', false);
      await sorot(page.getByText(/Menunggu Verifikasi/).first(), 'Menunggu Verifikasi', 3.2, { gulir: false });
    } else if (BAGIAN === 2) {
      // Sesudah admin memverifikasi top-up.
      await page.goto(URL_TOKO, { waitUntil: 'networkidle' });
      await jeda(1500);
      langkah('Saldo bertambah');
      await kalimat('Setelah dicek, kamu dapat notifikasi.', false);
      await ketuk(page.locator('a[href="/notifications"]:visible').first(), 'Lonceng notifikasi', { gulir: false, tunggu: 2200 });
      await page.waitForLoadState('networkidle');
      await sorot(page.locator('main button:visible').filter({ hasText: 'Top-up Disetujui' }).first(), 'Notifikasi top-up', 2.4, { gulir: false });
      await kalimat('Saldomu langsung bertambah.', false);
      await ketuk(page.locator('a[href="/"]:visible').last(), 'Beranda', { gulir: false, tunggu: 2000 });
      await page.waitForLoadState('networkidle');
      await sorot(page.getByText('Saldo · Halo, Rima', { exact: false }).first().locator('xpath=ancestor::a[1]'), 'Saldo baru', 2, { gulir: false });

      langkah('Menu Tagihan, pilih Semua');
      await kalimat('Saldo sudah terisi. Sekarang buka menu Tagihan di bawah.', false);
      await jeda(1500);
      await ketuk(page.locator('a[href="/tagihan"]:visible').last(), 'Tagihan', { gulir: false, tunggu: 2200 });
      await page.waitForLoadState('networkidle');
      await kalimat('Pilih Semua, supaya tagihan barang, DP, dan ongkir tampil bareng.', false);
      await jeda(1200);
      await ketuk(tombolTeks(/^Semua$/), 'Semua', { gulir: false, tunggu: 2000 });

      langkah('Centang tagihan');
      await kalimat('Centang yang mau kamu bayar.', false);
      const centang = (re) => page.locator('a:visible').filter({ hasText: re }).first()
        .locator('xpath=ancestor::*[.//input[@type="checkbox"]][1]').locator('input[type=checkbox]').first();
      await ketuk(centang(/^Tagihan Ongkir #29578/), 'Centang Tagihan Ongkir', { tunggu: 500 });
      await ketuk(centang(/^Tagihan Barang #29579/), 'Centang Tagihan Barang', { tunggu: 500 });
      await kalimat('Beda jenis juga boleh sekaligus.', false);
      await ketuk(centang(/^Tagihan DP/), 'Centang Tagihan DP', { tunggu: 800 });
      await kalimat('Jumlah yang harus dibayar langsung muncul di bawah.', false);
      await sorot(page.getByText(/^3 tagihan dipilih/).first(), '3 tagihan dipilih', 2.6, { gulir: false });

      langkah('Klik Pakai Saldo');
      await kalimat('Saldonya cukup? Klik Pakai Saldo.', false);
      await jeda(1200);
      await ketuk(tombolTeks(/^Pakai Saldo$/), 'Pakai Saldo', { gulir: false, tunggu: 1500 });
      await kalimat('Di sini kelihatan saldo yang terpakai.', false);
      await sorot(page.getByText('Saldo terpakai', { exact: true }).first().locator('xpath=..'), 'Saldo terpakai', 2.2, { gulir: false });
      await kalimat('Juga tagihan mana saja yang jadi lunas.', false);
      await sorot(page.getByText(/^Semua tagihan terpilih lunas/).first(), 'Tagihan lunas', 2.2, { gulir: false });
      await kalimat('Sudah pas? Klik tombol Bayar.', false);
      const bayarSaldo = page.locator('button:visible').filter({ hasText: /^Bayar Rp/ }).last();
      if (REHEARSE) {
        await kotak(bayarSaldo, 'Bayar (saldo)', false);
        console.log('Rehearse berhenti sebelum Bayar (Pakai Saldo).');
        console.log('Langkah', data.langkah.map((l) => `${l.nomor} ${l.judul} ${l.mulai.toFixed(1)}`).join(' | '));
        return;
      }
      await ketuk(bayarSaldo, 'Bayar (saldo)', { gulir: false, tunggu: 2500 });
      await kalimat('Langsung lunas! Tanpa perlu menunggu admin cek transfer.', false);
      await sorot(page.getByText(/^Saldo terpakai Rp/).first(), 'Lunas pakai saldo', 3, { gulir: false });

      langkah('Saldo kurang? Bayar Sekarang');
      await kalimat('Masih ada satu tagihan lagi, tapi sisa saldomu kurang.', false);
      await sorot(page.getByText(/siap dibayar · saldo Rp/).first().locator('xpath=../..'), 'Sisa tagihan vs saldo', 3, { gulir: false });
      await kalimat('Tenang, bisa bayar sebagian pakai saldo, sisanya transfer.');
    } else if (BAGIAN === 3) {
      // Rekaman 19 Des: bagian 2 gagal sesudah Kombinasi (pemilih "METODE 1"); Pakai Saldo sudah terekam di b2,
      // jadi Kombinasi direkam ulang sebagai bagian sendiri dari daftar Tagihan.
      await page.goto(`${URL_TOKO}/tagihan`, { waitUntil: 'networkidle' });
      await jeda(1500);
      await kalimat('Buka tagihannya, lalu klik Bayar Sekarang.', false);
      await ketuk(page.locator(`a[href="/orders/tagihan/${TUNIK}"]:visible`).first(), 'Tagihan #29580', { tunggu: 2500 });
      await page.waitForLoadState('networkidle');
      await ketuk(page.getByRole('button', { name: /^Bayar Sekarang/ }).last(), 'Bayar Sekarang', { gulir: false, tunggu: 1500 });
      await kalimat('Pilih Transfer / QRIS, lalu klik Lanjut Bayar.', false);
      await ketuk(tombolTeks(/^Transfer \/ QRIS/), 'Transfer / QRIS', { gulir: false, tunggu: 700 });
      await ketuk(tombolTeks(/^Lanjut Bayar/), 'Lanjut Bayar', { gulir: false, tunggu: 2500 });
      await page.waitForURL((u) => u.pathname.startsWith('/orders/pay'), { timeout: 20000 });
      await page.waitForLoadState('networkidle');

      langkah('Klik Kombinasi');
      await kalimat('Klik Kombinasi.', false);
      await ketuk(tombolTeks(/^Kombinasi$/), 'Kombinasi', { tunggu: 1200 });
      await kalimat('Artinya kamu bayar pakai dua cara sekaligus.', false);
      await sorot(page.getByText('Metode 1', { exact: true }).first().locator('xpath=../..'), 'Dua baris metode', 2.4);
      const metode = page.locator('select:visible');
      const nominal = page.getByPlaceholder('Nominal');
      await kalimat('Baris pertama pilih Saldo. Pakai semua sisa saldomu.', false);
      await ketuk(metode.nth(0), 'Metode 1', { tunggu: 300 });
      const opsiSaldo = (await metode.nth(0).locator('option').allInnerTexts()).find((t) => /^Saldo/.test(t));
      await metode.nth(0).selectOption({ label: opsiSaldo });
      const sisaSaldo = rp(opsiSaldo);
      const sisaTagihan = rp(await page.getByText('Sisa tagihan', { exact: true }).first().locator('xpath=..').innerText());
      await ketuk(nominal.nth(0), 'Nominal saldo', { tunggu: 300 });
      await ketik(nominal.nth(0), String(sisaSaldo));
      await nominal.nth(0).evaluate((e) => e.blur());
      await kalimat('Baris kedua pilih rekening tujuan.', false);
      await ketuk(metode.nth(1), 'Metode 2', { tunggu: 300 });
      await metode.nth(1).selectOption({ label: 'BCA' });
      await jeda(1200);
      await kalimat('Isi nominalnya dengan sisa yang belum terbayar.', false);
      await ketuk(nominal.nth(1), 'Nominal transfer', { tunggu: 300 });
      await ketik(nominal.nth(1), String(sisaTagihan - sisaSaldo));
      await nominal.nth(1).evaluate((e) => e.blur());
      await jeda(1500);

      langkah('Cek Total kombinasi');
      await kalimat('Cek Total kombinasi. Harus sama dengan sisa tagihan.', false);
      await sorot([page.getByText('Total kombinasi', { exact: true }).first().locator('xpath=..'), page.getByText('Sisa tagihan', { exact: true }).last().locator('xpath=..')], 'Total kombinasi', 3);
      await kalimat('Transfer sisanya, lalu klik Bukti transfer metode ini.', false);
      const bukti = page.getByText('Bukti transfer metode ini', { exact: true }).last();
      await gulirKe(bukti);
      const [ch2] = await Promise.all([page.waitForEvent('filechooser'), ketuk(bukti, 'Bukti transfer metode ini', { gulir: false, tunggu: 300 })]);
      await ch2.setFiles(buktiBaru('kombinasi', 8));
      await jeda(2500);
      await kalimat('Klik Bayar dengan Kombinasi.', false);
      if (REHEARSE) {
        await kotak(tombol('Bayar dengan Kombinasi').last(), 'Bayar dengan Kombinasi', false);
        console.log('Rehearse berhenti sebelum Bayar dengan Kombinasi.', page.url());
        return;
      }
      await ketuk(tombol('Bayar dengan Kombinasi').last(), 'Bayar dengan Kombinasi', { tunggu: 4000 });
      await page.getByText(/Kombinasi terkirim/).first().waitFor({ state: 'visible', timeout: 30000 }).catch(() => {});
      await kalimat('Potongan saldonya langsung tercatat.', false);
      await sorot(page.getByText(/Kombinasi terkirim/).first(), 'Kombinasi terkirim', 2.2, { gulir: false });
      await kalimat('Bagian transfernya dicek admin dulu.');
    } else if (BAGIAN === 4) {
      // Sesudah admin mengonfirmasi porsi transfer.
      await page.goto(`${URL_TOKO}/orders/tagihan/${TUNIK}`, { waitUntil: 'networkidle' });
      await jeda(1500);
      await kalimat('Setelah admin cek transfermu, tagihannya Lunas.', false);
      await sorot(page.getByText(/^Lunas$/).first(), 'Status Lunas', 3, { gulir: false });
      langkah('Cek riwayat Saldo');
      await kalimat('Mau lihat pemakaian saldomu? Buka lagi halaman Saldo.', false);
      await ketuk(page.locator('a[href="/"]:visible').last(), 'Beranda', { gulir: false, tunggu: 2000 });
      await page.waitForLoadState('networkidle');
      await page.getByText('Saldo · Halo, Rima', { exact: false }).first().waitFor({ state: 'visible', timeout: 30000 });
      await jeda(800);
      await ketuk(page.getByText('Saldo · Halo, Rima', { exact: false }).first().locator('xpath=ancestor::a[1]'), 'Lihat saldo', { gulir: false, tunggu: 2200 });
      await page.waitForLoadState('networkidle');
      await kalimat('Semua keluar-masuk saldo tercatat di riwayat.', false);
      await page.getByText('Bayar Tagihan Barang #29580').first().waitFor({ state: 'visible', timeout: 30000 });
      // Empat baris terbaru saja; catatan lama "Rapikan data demo video" di bawah tak boleh tersorot.
      await sorot([page.getByText('Riwayat Saldo', { exact: true }).first(), page.getByText('Lihat pengiriman →').first()], 'Riwayat Saldo', 3.4, { gulir: false });
      await kalimat('Ringkasnya: isi saldo, centang tagihan, lalu Pakai Saldo atau Kombinasi.');
      await jeda(800);
    } else {
      throw new Error(`Bagian ${BAGIAN} belum ditulis: lihat dulu layarnya sesudah langkah admin.`);
    }
    const sisa = bebasPada - detik();
    if (sisa > 0) await jeda(Math.round(sisa * 1000) + 800);
    data.durasi = detik();
  } catch (e) {
    if (REHEARSE) await page.screenshot({ path: path.join(os.tmpdir(), 'kelolify-video-T04-gagal.png') }).catch(() => {});
    throw e;
  } finally {
    await context.close();
    if (!REHEARSE) {
      const webm = await page.video().path();
      const mp4 = path.join(KELUAR, `${NAMA}-b${BAGIAN}.mp4`);
      execFileSync('ffmpeg', ['-v', 'error', '-y', '-i', webm, '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-r', '30', '-crf', '18', mp4]);
      fs.unlinkSync(webm);
      data.durasi = durasi(mp4);
      fs.writeFileSync(path.join(KELUAR, `${NAMA}-b${BAGIAN}.json`), JSON.stringify(data, null, 2));
      console.log('Tersimpan', mp4, data.durasi.toFixed(1), 'dtk');
    }
    await browser.close();
  }
})().catch((e) => { console.error(e); process.exit(1); });

function durasi(mp4) {
  return Number(execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', mp4]).toString());
}

/** Gabung bagian 1–3 jadi satu rekaman, membuang layar memuat; waktu peristiwa dipetakan ulang. */
function gabung() {
  const b = (n) => path.join(KELUAR, `${NAMA}-b${n}`);
  const data = { lebar: VIEW.width, tinggi: VIEW.height, langkah: [], ketukan: [], tanda: [], sambungan: [] };
  const potongan = []; // [berkas, mulai, selesai]
  let offset = 0;
  for (const n of [1, 2, 3, 4, 5].filter((n) => fs.existsSync(`${b(n)}.json`))) {
    const d = JSON.parse(fs.readFileSync(`${b(n)}.json`, 'utf8'));
    const g = MENDAHULUI[n] || 0;
    for (const x of d.langkah) x.mulai -= g;
    for (const x of d.ketukan) x.t -= g;
    for (const x of d.tanda) x.t -= g;
    const pin = PINDAH[n] || {};
    for (const x of d.ketukan) if (pin.ketukan && x.label in pin.ketukan) {
      const v = pin.ketukan[x.label];
      if (Array.isArray(v)) [x.t, x.lama] = v;
      else if (typeof v === 'object') Object.assign(x, v); // { t, lewat }: lewat = detik sesudah awal bingkai diam di t
      else x.t = v;
      x.tetap = true;
    }
    d.ketukan.push(...(TAMBAH[n] || []).map((x) => ({ ...x })));
    d.ketukan.sort((a, c) => a.t - c.t);
    for (const x of d.tanda) for (const [awalan, t] of Object.entries(pin.tanda || {})) if (x.teks.startsWith(awalan)) x.t = t;
    const pertama = Math.min(...[...d.langkah.map((x) => x.mulai), ...d.ketukan.map((x) => x.t), ...d.tanda.map((x) => x.t)]);
    const awal = n === 1 ? 0 : Math.max(0, pertama - 1.2);
    // Rentang yang dipakai = [awal, durasi] dikurangi BUANG.
    let rentang = [[awal, d.durasi]];
    for (const [x, y] of BUANG[n] || []) rentang = rentang.flatMap(([a, c]) => (y <= a || x >= c ? [[a, c]] : [[a, x], [y, c]].filter(([p, q]) => q > p)));
    // TAHAN: [a, a, lama] = bingkai a dibekukan `lama` detik.
    for (const [x, h, gbr] of TAHAN[n] || []) rentang = rentang.flatMap((r) => (r[2] || x < r[0] || x >= r[1] ? [r] : [...(x > r[0] ? [[r[0], x]] : []), [x, x, h, gbr], [x, r[1]]]));
    const panjang = ([a, c, h]) => (h ? h : c - a);
    const peta = (t) => {
      let o = offset;
      for (const r of rentang) {
        if (r[2] ? t === r[0] : t >= r[0] && t <= r[1]) return o + (r[2] ? 0 : t - r[0]);
        o += panjang(r);
      }
      return null; // jatuh di bagian yang dibuang
    };
    const pasang = (x, kunci) => {
      const t = peta(x[kunci]);
      if (t === null) return null;
      const { lewat, ...y } = x;
      return { ...y, [kunci]: t + (lewat || 0) };
    };
    // Sorot yang ujungnya kena potongan: lama = sisa yang tampil.
    const ujung = (t) => { let u = peta(t); for (let e = t; u === null && e > 0; e -= 0.05) u = peta(e); return u; };
    // Langkah yang jatuh di bingkai yang dibuang pindah ke bingkai pertama sesudahnya.
    const majuKe = (t) => { let u = peta(t); for (let e = t; u === null && e < d.durasi; e += 0.05) u = peta(e); return u; };
    data.langkah.push(...d.langkah.map((x) => { const t = majuKe(x.mulai); return t === null ? null : { ...x, mulai: t }; }).filter(Boolean));
    data.ketukan.push(...d.ketukan.map((x) => {
      const y = pasang(x, 't');
      if (y && x.sorot && !x.tetap) y.lama = Math.max(0.6, Math.round((ujung(x.t + x.lama) - y.t) * 1000) / 1000);
      return y;
    }).filter(Boolean));
    data.tanda.push(...d.tanda.map((x) => pasang(x, 't')).filter(Boolean));
    // Sambungan (kamera menjauh) hanya di pergantian bagian, bukan di tiap potongan BUANG/TAHAN di dalam
    // bagian: pratinjau 3 ep3 menjauh-mendekat terus di bagian akhir (pemilik 18 Des: "terlalu sering zoom").
    for (const r of rentang) { potongan.push([r[3] ? path.join(KELUAR, r[3]) : `${b(n)}.mp4`, r[0], r[1], r[2]]); offset += panjang(r); }
    data.sambungan.push(offset);
  }
  const mp4 = path.join(KELUAR, `${NAMA}.mp4`);
  const masukan = potongan.flatMap(([f, , , h]) => (h ? ['-loop', '1', '-t', String(h), '-i', f] : ['-i', f]));
  const filter = potongan.map(([, a, c, h], i) => (h
    ? `[${i}:v]fps=30,format=yuv420p,setsar=1,setpts=PTS-STARTPTS[v${i}]`
    : `[${i}:v]trim=start=${a.toFixed(3)}:end=${c.toFixed(3)},setpts=PTS-STARTPTS[v${i}]`)).join(';')
    + ';' + potongan.map((_, i) => `[v${i}]`).join('') + `concat=n=${potongan.length}:v=1:a=0[v]`;
  execFileSync('ffmpeg', ['-v', 'error', '-y', ...masukan, '-filter_complex', filter, '-map', '[v]', '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-r', '30', '-crf', '18', mp4]);
  data.langkah = data.langkah.map((l, i) => ({ ...l, nomor: i + 1 }));
  data.durasi = durasi(mp4);
  fs.writeFileSync(path.join(KELUAR, `${NAMA}.json`), JSON.stringify(data, null, 2));
  console.log('Tergabung', mp4, data.durasi.toFixed(1), 'dtk; sambungan', data.sambungan.map((x) => x.toFixed(2)).join(', '));
}

/**
 * Masuk sebagai Rima di luar kamera tanpa password: admin toko contoh membuat tautan "Login sebagai
 * Pelanggan" (POST /api/admin/customers/<id>/impersonate), tautan dibuka di konteks pembeli yang bersih.
 * Sesi disimpan di temp OS (bukan public/).
 */
async function masukDulu() {
  if (!process.env.ADMIN_EMAIL || !process.env.ADMIN_PASS) throw new Error('Isi env ADMIN_EMAIL dan ADMIN_PASS (admin toko contoh)');
  const b = await chromium.launch();
  const admin = await b.newContext({ viewport: VIEW, isMobile: true, hasTouch: true });
  const p = await admin.newPage();
  await p.goto(`${URL_TOKO}/admin/login`, { waitUntil: 'networkidle' });
  await p.getByPlaceholder('08xx... atau admin@email.com').fill(process.env.ADMIN_EMAIL);
  await p.locator('input[type=password]').first().fill(process.env.ADMIN_PASS);
  await p.getByRole('button', { name: /Masuk/ }).first().click();
  await p.waitForURL((u) => !u.pathname.startsWith('/admin/login'), { timeout: 60000 });
  const tautan = await p.evaluate(async (id) => (await (await fetch(`/api/admin/customers/${id}/impersonate`, { method: 'POST' })).json()).url, RIMA);
  if (!tautan) throw new Error('Tautan Login sebagai Pelanggan gagal dibuat');
  const ctx = await b.newContext({ viewport: VIEW, isMobile: true, hasTouch: true });
  const q = await ctx.newPage();
  await q.goto(tautan, { waitUntil: 'networkidle' });
  await q.waitForTimeout(2500);
  await ctx.storageState({ path: SESI });
  await b.close();
}
