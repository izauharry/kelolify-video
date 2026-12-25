/**
 * Episode A00, tahap 1: potret halaman login admin dan Dashboard toko contoh untuk dipasang di mockup Chrome, Safari, dan aplikasi.
 * Login memakai akun admin toko contoh dari env (UJI_ADMIN_EMAIL, UJI_ADMIN_PASSWORD; Kelolify .claude/skills/uji-skenario). Hanya melihat.
 * Yang tampil di isian: nomor contoh dan titik-titik, bukan akun sungguhan.
 * Pakai: node scripts/rekam/A00-potret.cjs  →  public/rekaman/A00-potret/*.jpg + kotak.json
 */
const fs = require('fs');
const path = require('path');
const { chromium, devices } = require('playwright');
const OUT = path.join(__dirname, '../../public/rekaman/A00-potret');
const TOKO = 'https://contoh.kelolify.com', NOMOR = '081200001234', SANDI = 'contoh1234';
fs.mkdirSync(OUT, { recursive: true });
const kotak = {};

(async () => {
  const b = await chromium.launch();
  const buka = async (hp, tinggi, url, tunggu = 'Masuk ke Panel Admin') => {
    const c = await b.newContext({ ...devices[hp], viewport: { width: 390, height: tinggi }, deviceScaleFactor: 3, locale: 'id-ID', timezoneId: 'Asia/Jakarta' });
    const p = await c.newPage();
    await p.goto(TOKO + url, { timeout: 60000 });
    await p.getByText(tunggu).first().waitFor({ timeout: 40000 });
    await p.waitForTimeout(2500);
    return { c, p };
  };
  const simpan = (p, nama) => p.screenshot({ path: path.join(OUT, nama + '.jpg'), type: 'jpeg', quality: 94 });
  const ukur = async (nama, l) => { const r = await l.boundingBox(); kotak[nama] = { x: r.x, y: r.y, w: r.width, h: r.height }; };
  const picu = (p) => p.evaluate(() => { const e = new Event('beforeinstallprompt', { cancelable: true }); e.prompt = async () => {}; e.userChoice = new Promise(() => {}); window.dispatchEvent(e); });
  const tutupKotak = (p) => p.evaluate(() => document.querySelectorAll('[aria-label^="Pasang"]').forEach((x) => x.remove()));

  const chrome = async () => {
    const { c, p } = await buka('Pixel 7', 770, '/admin');
    await simpan(p, 'chrome');
    await ukur('judul', p.getByText('Admin Panel', { exact: true }));
    await picu(p); await p.waitForTimeout(1200);
    await ukur('banner', p.locator('[aria-label^="Pasang"]').first());
    await ukur('namaApp', p.getByText('Pasang Contoh Admin'));
    await ukur('pasang', p.getByRole('button', { name: 'Pasang sekarang' }));
    await simpan(p, 'chrome-popup'); await c.close();
  };
  const toko = async () => { const { c, p } = await buka('Pixel 7', 770, '/', 'Ready Stock'); await p.waitForTimeout(4000); await tutupKotak(p); await simpan(p, 'toko'); await c.close(); };
  const safari = async (nama, h) => { const { c, p } = await buka('iPhone 13', h, '/admin'); if (nama === 'safari-lama') await tutupKotak(p); await simpan(p, nama); await c.close(); };
  const aplikasi = async () => {
    const { c, p } = await buka('Pixel 7', 822, '/admin');
    await tutupKotak(p);
    const [no, sandi] = [p.locator('input').nth(0), p.locator('input').nth(1)];
    await ukur('nomor', no); await ukur('sandi', sandi); await ukur('mata', p.locator('form button[type=button]').first());
    await ukur('lupa', p.getByText('Lupa password?')); await ukur('masuk', p.getByRole('button', { name: 'Masuk ke Panel Admin' }));
    await p.addStyleTag({ content: 'input{caret-color:transparent!important}' });
    await simpan(p, 'isi-00');
    let n = 0;
    await no.tap();
    for (let i = 0; i <= NOMOR.length; i++) { await no.fill(NOMOR.slice(0, i)); await p.waitForTimeout(i ? 40 : 250); await simpan(p, `isi-${String(++n).padStart(2, '0')}`); }
    await sandi.tap();
    for (let i = 0; i <= SANDI.length; i++) { await sandi.fill(SANDI.slice(0, i)); await p.waitForTimeout(i ? 40 : 250); await simpan(p, `isi-${String(++n).padStart(2, '0')}`); }
    kotak.isi = n; kotak.isiNomor = NOMOR.length + 1;
    await c.close();
  };
  const dashboard = async () => {
    const { c, p } = await buka('Pixel 7', 822, '/admin/login');
    await p.locator('input').nth(0).fill(process.env.UJI_ADMIN_EMAIL); await p.locator('input').nth(1).fill(process.env.UJI_ADMIN_PASSWORD);
    await p.getByRole('button', { name: 'Masuk ke Panel Admin' }).tap();
    await p.getByText('Butuh Tindakan').first().waitFor({ timeout: 40000 }); await p.waitForTimeout(5000);
    await tutupKotak(p);
    const nanti = p.getByRole('button', { name: 'Nanti', exact: true }); // pengumuman fitur baru, bukan bagian episode ini
    if (await nanti.count()) await nanti.first().evaluate((e) => { let k = e; while (k.parentElement && !/Lihat fitur baru/.test(k.innerText)) k = k.parentElement; k.style.display = 'none'; });
    await p.waitForTimeout(500);
    fs.writeFileSync(path.join(OUT, 'dashboard.txt'), await p.innerText('body'));
    for (let i = 0; i <= 40; i++) { await p.evaluate((y) => window.scrollTo(0, y), Math.round((420 * i) / 40)); await p.waitForTimeout(i ? 60 : 300); await simpan(p, `dash-${String(i).padStart(2, '0')}`); }
    await c.close();
  };
  const hasil = await Promise.allSettled([chrome(), toko(), safari('safari', 770), safari('safari-lama', 722), aplikasi(), dashboard()]);
  hasil.forEach((h, i) => { if (h.status === 'rejected') { console.error('GAGAL', i, h.reason.message.slice(0, 400)); process.exitCode = 1; } });
  fs.writeFileSync(path.join(OUT, 'kotak.json'), JSON.stringify(kotak, null, 1));
  console.log(JSON.stringify(kotak));
  await b.close();
})();
