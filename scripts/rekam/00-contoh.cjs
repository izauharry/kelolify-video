'use strict';
/**
 * Rekaman contoh untuk komposisi `ContohTutorial` (skill `ui-demo`, catatan lokal Kelolify).
 * Beranda toko demo -> ketuk tab "Ready Stock" -> ketuk Syahreena Homedress. Tanpa login.
 *
 *   node scripts/rekam/00-contoh.cjs            # rekam
 *   node scripts/rekam/00-contoh.cjs --rehearse # cek selektor saja
 *
 * Hasil (di-.gitignore): public/rekaman/00-contoh.mp4 + public/rekaman/00-contoh.json
 * JSON = DataRekaman (src/komponen/rekaman.ts): waktu (detik sejak rekaman mulai) dan kotak
 * elemen yang diketuk, dalam piksel CSS viewport 390x844.
 */
const { chromium } = require('playwright');
const { execFileSync } = require('child_process');
const fs = require('fs');
const path = require('path');

const URL_TOKO = 'https://contoh.kelolify.com';
const NAMA = '00-contoh';
const KELUAR = path.join(__dirname, '..', '..', 'public', 'rekaman');
const REHEARSE = process.argv.includes('--rehearse');
const VIEW = { width: 390, height: 844 };

(async () => {
  fs.mkdirSync(KELUAR, { recursive: true });
  const browser = await chromium.launch({ args: ['--force-device-scale-factor=2'] });
  const context = await browser.newContext({
    viewport: VIEW, deviceScaleFactor: 2, isMobile: true, hasTouch: true,
    ...(REHEARSE ? {} : { recordVideo: { dir: KELUAR, size: { width: 780, height: 1688 } } }),
  });
  const page = await context.newPage();
  const t0 = Date.now();
  const detik = () => (Date.now() - t0) / 1000;
  const data = { lebar: VIEW.width, tinggi: VIEW.height, langkah: [], ketukan: [] };

  const langkah = (judul) => data.langkah.push({ nomor: data.langkah.length + 1, judul, mulai: detik() });
  async function ketuk(locator, label, jeda = 1500) {
    const el = locator;
    if (!(await el.isVisible().catch(() => false))) throw new Error(`Tidak terlihat: ${label}`);
    await el.scrollIntoViewIfNeeded();
    await page.waitForTimeout(600);
    const b = await el.boundingBox();
    if (REHEARSE) console.log('OK', label, b);
    await page.waitForTimeout(900); // waktu untuk kamera mendekat sebelum ketukan
    if (!REHEARSE) data.ketukan.push({ t: detik(), x: b.x, y: b.y, w: b.width, h: b.height, label });
    await el.tap();
    await page.waitForTimeout(jeda);
  }

  try {
    langkah('Buka toko');
    await page.goto(URL_TOKO, { waitUntil: 'networkidle' });
    await page.waitForTimeout(2500);
    langkah('Pilih Ready Stock');
    await ketuk(page.getByText('Ready Stock', { exact: true }).first(), 'Ready Stock', 2500);
    langkah('Buka produk');
    // Kartu di daftar Ready Stock (yang pertama ada di carousel "Produk Terbaru").
    await ketuk(page.locator('a[href="/product/syahreena-homedress-2"]').last(), 'Syahreena Homedress', 3500);
    await page.waitForTimeout(500);
    data.durasi = detik();
  } finally {
    await context.close();
    if (!REHEARSE) {
      const webm = await page.video().path();
      const mp4 = path.join(KELUAR, `${NAMA}.mp4`);
      execFileSync('ffmpeg', ['-v', 'error', '-y', '-i', webm, '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-r', '30', '-crf', '18', mp4]);
      fs.unlinkSync(webm);
      // Waktu data = waktu video (diuji 17 Des 2026: ketukan jatuh pada frame yang sama). Video
      // sedikit lebih panjang di ekor (saat konteks ditutup), jadi durasi diambil dari videonya.
      data.durasi = Number(execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', mp4]).toString());
      fs.writeFileSync(path.join(KELUAR, `${NAMA}.json`), JSON.stringify(data, null, 2));
      console.log('Tersimpan', mp4);
    }
    await browser.close();
  }
})();
