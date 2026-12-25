/**
 * Episode A00, tahap 1b: potret Akun, Video Tutorial, PreOrder, dan Riwayat Update toko contoh untuk bagian "tonton video tutorial".
 * Hanya melihat. Email akun uji diganti nomor/email contoh; produk "UJI" disembunyikan. Isi pemutar YouTube diganti cuplikan episode 1 dan 7
 * yang sama (pratinjaunya, ANTAR_1 dan ANTAR_7), karena pemutar aslinya tidak bisa dipotret per bingkai.
 * Pakai: UJI_ADMIN_EMAIL=… UJI_ADMIN_PASSWORD=… ANTAR_1=<A01.mp4> ANTAR_7=<A07.mp4> node scripts/rekam/A00-potret-tutorial.cjs
 *        →  public/rekaman/A00-potret/{akun-00..40,video,video-putar,po,po-putar,update}.jpg, putar1-*, putar7-*, kotak-tutorial.json
 */
const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');
const { chromium, devices } = require('playwright');
const OUT = path.join(__dirname, '../../public/rekaman/A00-potret');
const TOKO = 'https://contoh.kelolify.com';
const fKotak = path.join(OUT, 'kotak-tutorial.json');
const kotak = fs.existsSync(fKotak) ? JSON.parse(fs.readFileSync(fKotak)) : {};

(async () => {
  const b = await chromium.launch();
  const c = await b.newContext({ ...devices['Pixel 7'], viewport: { width: 390, height: 822 }, deviceScaleFactor: 3, locale: 'id-ID', timezoneId: "Asia/Jakarta" });
  const m = await c.newPage();
  await m.goto(TOKO + '/admin/login'); await m.getByText('Masuk ke Panel Admin').waitFor({ timeout: 40000 }); await m.waitForTimeout(2000);
  await m.locator('input').nth(0).fill(process.env.UJI_ADMIN_EMAIL); await m.locator('input').nth(1).fill(process.env.UJI_ADMIN_PASSWORD);
  await m.getByRole('button', { name: 'Masuk ke Panel Admin' }).tap(); await m.getByText('Butuh Tindakan').first().waitFor({ timeout: 40000 });
  const buka = async (url, tunggu) => {
    const p = await c.newPage(); await p.goto(TOKO + url, { timeout: 60000 });
    await p.getByText(tunggu).locator('visible=true').first().waitFor({ timeout: 40000 }); await p.waitForTimeout(5000);
    await p.evaluate(() => {
      document.querySelectorAll('[aria-label^="Pasang"]').forEach((x) => x.remove());
      const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
      while (w.nextNode()) if (w.currentNode.data.includes('admin@kelolify.com')) w.currentNode.data = 'admin@tokocontoh.com';
    });
    return p;
  };
  const simpan = (p, nama) => p.screenshot({ path: path.join(OUT, nama + '.jpg'), type: 'jpeg', quality: 94 });
  const ukur = async (nama, l) => { const r = await l.boundingBox(); kotak[nama] = [r.x, r.y, r.width, r.height].map((v) => Math.round(v * 10) / 10); };
  const tutorial = (p) => p.getByRole('button', { name: 'Tutorial', exact: true }).locator('visible=true').first();
  /** Lembar pemutar: iframe YouTube dibuat hitam, cuplikannya dipasang di mockup. */
  const pemutar = async (p, nama) => {
    await p.getByRole('dialog').locator('iframe').waitFor(); await p.waitForTimeout(800);
    await p.evaluate(() => { const f = document.querySelector('[role=dialog] iframe'); f.style.visibility = 'hidden'; });
    await ukur(nama + 'Bingkai', p.getByRole('dialog').locator('iframe')); await ukur(nama + 'Judul', p.getByRole('dialog').locator('h2')); await p.waitForTimeout(300); await simpan(p, nama);
  };
  const akun = async () => {
    const p = await buka('/admin/account', 'Cari menu atau isinya').catch(() => buka('/admin/account', 'Pusat Tindakan'));
    await ukur('navAkun', p.locator('nav a[href="/admin/account"]').locator('visible=true').last());
    const l = p.locator('a[href="/admin/settings/tutorial"]').locator('visible=true').last();
    const tuju = await l.evaluate((e) => e.getBoundingClientRect().y + scrollY - 400);
    for (let i = 0; i <= 40; i++) { await p.evaluate((y) => window.scrollTo(0, y), Math.round((tuju * i) / 40)); await p.waitForTimeout(i ? 60 : 300); await simpan(p, `akun-${String(i).padStart(2, '0')}`); }
    await ukur('barisVideo', l);
  };
  const video = async () => {
    const p = await buka('/admin/settings/tutorial', 'Episode 1'); await p.waitForTimeout(1500); await simpan(p, 'video');
    const k = p.locator('ul button');
    await ukur('kartu1', k.nth(0)); await ukur('judul1', k.nth(0).locator('> span').last()); await ukur('judul2', k.nth(1).locator('> span').last());
    await k.nth(0).tap(); await pemutar(p, 'video-putar');
  };
  const po = async () => {
    const p = await buka('/admin/preorder', 'Semua Merek'); await p.getByText('Semua Merek').locator('visible=true').first().tap(); await p.waitForTimeout(3500);
    await p.evaluate(() => {
      for (const e of [...document.querySelectorAll('body *')]) if (e.children.length === 0 && /^UJI /.test(e.textContent.trim()) && e.isConnected) { let k = e; while (k.parentElement && !/Rok Laila/.test(k.parentElement.innerText)) k = k.parentElement; window.__uji = (window.__uji || 0) + 1; k.remove(); }
      const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
      while (w.nextNode()) if (/^\(?6\)?$/.test(w.currentNode.data.trim()) && /Pilih Semua/.test(w.currentNode.parentElement.parentElement.textContent)) w.currentNode.data = w.currentNode.data.replace('6', String(6 - (window.__uji || 0)));
    });
    await p.waitForTimeout(400); await simpan(p, 'po'); await ukur('tutPo', tutorial(p)); fs.writeFileSync(path.join(OUT, 'po.txt'), await p.innerText('body'));
    await tutorial(p).tap(); await pemutar(p, 'po-putar');
  };
  const update = async () => { const p = await buka('/admin/riwayat-update', 'Riwayat Update'); console.log('tombol Tutorial di Riwayat Update:', await p.getByRole('button', { name: 'Tutorial', exact: true }).count()); await p.waitForTimeout(3000); await p.evaluate(() => Promise.all([...document.images].slice(0, 6).map((i) => { i.loading = 'eager'; return i.decode().catch(() => console.log('gambar gagal', i.src)); }))); console.log(JSON.stringify(await p.evaluate(() => [...document.images].slice(0, 6).map((i) => [i.src.slice(-60), i.naturalWidth])))); await simpan(p, 'update'); };
  const pembeli = async () => {
    const c2 = await b.newContext({ ...devices['Pixel 7'], viewport: { width: 390, height: 770 }, deviceScaleFactor: 3, locale: 'id-ID', timezoneId: "Asia/Jakarta" });
    const p = await c2.newPage(); await p.goto(TOKO + '/tutorial'); await p.getByText('Kenalan dengan halaman toko').first().waitFor({ timeout: 40000 }); await p.waitForTimeout(5000);
    await p.evaluate(() => document.querySelectorAll('[aria-label^="Pasang"]').forEach((x) => x.remove())); await simpan(p, 'pembeli');
    await ukur('judulPembeli', p.getByText('Video cara belanja di').first());
  };
  const dash = async () => { const p = await buka('/admin', 'Butuh Tindakan'); await ukur('tutDash', tutorial(p)); };
  const semua = { akun, video, po, update, dash, pembeli }, pilih = process.argv.slice(2); // tanpa argumen = semua
  const hasil = await Promise.allSettled(Object.keys(semua).filter((n) => !pilih.length || pilih.includes(n)).map((n) => semua[n]()));
  hasil.forEach((h, i) => { if (h.status === 'rejected') { console.error('GAGAL', i, h.reason.message.slice(0, 400)); process.exitCode = 1; } });
  await b.close();
  for (const n of ['1', '7']) if (process.env['ANTAR_' + n]) execFileSync('ffmpeg', ['-v', 'error', '-y', '-ss', '0.4', '-t', '6', '-i', process.env['ANTAR_' + n], '-vf', 'fps=15,scale=540:-2', '-q:v', '3', path.join(OUT, `putar${n}-%02d.jpg`)]);
  fs.writeFileSync(path.join(OUT, 'kotak-tutorial.json'), JSON.stringify(kotak, null, 1));
  console.log(JSON.stringify(kotak));
})();
