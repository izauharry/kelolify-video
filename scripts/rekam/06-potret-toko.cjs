/**
 * Episode 6, tahap 1: potret halaman toko contoh (contoh.kelolify.com) untuk dipasang di mockup Chrome, Safari,
 * dan aplikasi. Hanya membuka halaman publik: tanpa login, tanpa mengubah data.
 * Pakai: node scripts/rekam/06-potret-toko.cjs  →  public/rekaman/06-potret/*.jpg + kotak.json
 */
const fs = require('fs');
const path = require('path');
const { chromium, devices } = require('playwright');
const OUT = path.join(__dirname, '../../public/rekaman/06-potret');
const TOKO = 'https://contoh.kelolify.com';
fs.mkdirSync(OUT, { recursive: true });
const kotak = {};

(async () => {
  const b = await chromium.launch();
  const buka = async (hp, tinggi, url) => {
    const c = await b.newContext({ ...devices[hp], viewport: { width: 390, height: tinggi }, deviceScaleFactor: 3, locale: 'id-ID', timezoneId: 'Asia/Jakarta' });
    const p = await c.newPage();
    await p.goto(TOKO + url, { timeout: 60000 });
    await p.waitForTimeout(6500);
    return { c, p };
  };
  const simpan = (p, nama) => p.screenshot({ path: path.join(OUT, nama + '.jpg'), type: 'jpeg', quality: 94 });
  // Playwright tidak memunculkan beforeinstallprompt: event buatan supaya kotak pasang ASLI milik toko tampil.
  const picu = (p) => p.evaluate(() => {
    const e = new Event('beforeinstallprompt', { cancelable: true });
    e.prompt = async () => {};
    e.userChoice = new Promise(() => {});
    window.dispatchEvent(e);
  });
  const tutupKotak = (p) => p.evaluate(() => document.querySelectorAll('[aria-label^="Pasang"]').forEach((x) => x.remove()));
  const gulir = async (p, nama, sampai, n) => {
    for (let i = 0; i <= n; i++) {
      await p.evaluate((y) => window.scrollTo(0, y), Math.round((sampai * i) / n));
      await p.waitForTimeout(i ? 60 : 300);
      await simpan(p, `${nama}-${String(i).padStart(2, '0')}`);
    }
  };

  { // Chrome Android: tanpa dan dengan kotak pasang
    const { c, p } = await buka('Pixel 7', 770, '/');
    await tutupKotak(p); await simpan(p, 'chrome');
    await picu(p); await p.waitForTimeout(1500);
    kotak.pasang = await p.locator('text=Pasang sekarang').first().evaluate((e) => { const r = (e.closest('button') || e).getBoundingClientRect(); return { x: r.x, y: r.y, w: r.width, h: r.height }; }).catch(() => null);
    kotak.banner = await p.locator('[aria-label^="Pasang"]').first().boundingBox().catch(() => null);
    await simpan(p, 'chrome-popup');
    await c.close();
  }
  { // Aplikasi Android: beranda digulir
    const { c, p } = await buka('Pixel 7', 822, '/');
    await tutupKotak(p); await gulir(p, 'app', 620, 40);
    kotak.produk = await p.evaluate(() => [...document.querySelectorAll('a[href*="/produk"],a[href*="/p/"]')].map((a) => a.getAttribute('href')).slice(0, 12));
    await c.close();
  }
  for (const [nama, h] of [['safari', 770], ['safari-lama', 722]]) {
    const { c, p } = await buka('iPhone 13', h, '/');
    if (nama === 'safari') await simpan(p, 'safari-asli');
    await tutupKotak(p); await simpan(p, nama); await c.close();
  }
  {
    const { c, p } = await buka('iPhone 13', 822, '/login');
    await tutupKotak(p); await simpan(p, 'masuk'); kotak.urlMasuk = p.url();
    await c.close();
  }
  { // Aplikasi iPhone: tab Ready Stock digulir (adegan penutup)
    const { c, p } = await buka('iPhone 13', 822, '/');
    await tutupKotak(p);
    await p.getByText('Ready Stock', { exact: true }).first().tap(); await p.waitForTimeout(3500);
    await gulir(p, 'ready', 560, 40);
    await c.close();
  }
  fs.writeFileSync(path.join(OUT, 'kotak.json'), JSON.stringify(kotak, null, 1));
  console.log(JSON.stringify(kotak));
  await b.close();
})();
