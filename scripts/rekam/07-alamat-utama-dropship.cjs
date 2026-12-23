'use strict';
/**
 * Rekaman episode T07 "Simpan alamat sekali, tinggal pilih" (skill `ui-demo`, catatan lokal Kelolify).
 *
 *   ADMIN_EMAIL=… ADMIN_PASS=… node scripts/rekam/07-alamat-utama-dropship.cjs --bagian=1|2
 *   node scripts/rekam/07-alamat-utama-dropship.cjs --gabung
 *   node scripts/rekam/07-alamat-utama-dropship.cjs --kembalikan   (sesudah selesai: Rumah utama lagi, Rumah Baru dihapus)
 *
 * Bagian 1 : isi alamat utama (Rumah) dan alamat dropship (Bu Sinta) dari keadaan kosong. MENGHAPUS dulu alamat Rima
 *            (disetujui pemilik 23 Des 2026); hanya label Rumah / Rumah Baru / Bu Sinta, selain itu berhenti.
 * Bagian 2 : ganti alamat utama, lalu pakai alamatnya di Request Kirim. Berhenti sebelum permintaan terkirim.
 *
 * Klik dijadwalkan ke waktu kata ElevenLabs (07-waktu-kata.json), pola ep5 (SOP 5l). Nomor WA akun demo ditulis
 * 081234567890 hanya di rekaman.
 */
const { chromium } = require('playwright');
const { execFileSync } = require('child_process');
const fs = require('fs');
const os = require('os');
const path = require('path');

const URL_TOKO = 'https://contoh.kelolify.com';
const NAMA = '07-alamat-utama-dropship';
const RIMA = 'e502ae10-5b8f-4684-be22-f697960fb351';
const SLUG = 'tima-6719', SLUG_TAMPIL = 'rima-6719';
const HP_TAMPIL = '081234567890';
const TOKO = 'Rima Hijab Store';
const RUMAH = { label: 'Rumah', nama: 'Rima', hp: '089900001218', alamat: 'Jl. Melati No. 12, RT 03/RW 05', kec: 'Coblong' };
const BARU = { label: 'Rumah Baru', nama: 'Rima', hp: '089900001218', alamat: 'Jl. Anggrek No. 5, RT 01/RW 02', kec: 'Cicendo' };
const SINTA = { label: 'Bu Sinta', nama: 'Sinta Maharani', hp: '089900001219', alamat: 'Jl. Kenanga No. 8, RT 02/RW 04', kec: 'Sukajadi' };
const AKAR = path.join(__dirname, '..', '..');
const KELUAR = path.join(AKAR, 'public', 'rekaman');
const SESI = path.join(os.tmpdir(), 'kelolify-video-T07-sesi.json');
const arg = (n) => process.argv.find((a) => a.startsWith(`--${n}`));
const BAGIAN = Number((arg('bagian') || '--bagian=1').split('=')[1]);
const VIEW = { width: 390, height: 844 };
const FPS = 30;
const SELA = 0.35; // diam antar narasi

const naskah = JSON.parse(fs.readFileSync(path.join(AKAR, 'naskah', 'tutorial', `${NAMA}.json`), 'utf8'));
const kata = JSON.parse(fs.readFileSync(path.join(__dirname, '07-waktu-kata.json'), 'utf8'));
const durasi = (f) => Number(execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f]).toString());
const polos = (s) => s.toLowerCase().replace(/[^a-z-]/g, '');
/** Detik (sejak kalimat mulai) saat kata ke-n yang diawali `awal` selesai diucapkan. */
const ucap = (i, awal, n = 1) => {
  const w = kata[i - 1].filter((x) => polos(x[0]).startsWith(polos(awal)))[n - 1];
  if (!w) throw new Error(`Kata "${awal}" tidak ada di kalimat ${i}`);
  return w[2];
};

if (arg('gabung')) gabung();
else if (arg('kembalikan')) diLuarKamera(kembalikan).catch((e) => { console.error(e); process.exit(1); });
else utama().catch((e) => { console.error(e); process.exit(1); });

async function utama() {
  if (!fs.existsSync(SESI) || arg('sesi-baru')) await masukDulu();
  fs.mkdirSync(KELUAR, { recursive: true });
  await diLuarKamera(BAGIAN === 1 ? kosongkan : siapkanTiga);
  const browser = await chromium.launch({ args: ['--force-device-scale-factor=2'] });
  const context = await browser.newContext({
    viewport: VIEW, deviceScaleFactor: 2, isMobile: true, hasTouch: true, permissions: ['clipboard-read', 'clipboard-write'],
    storageState: SESI,
    recordVideo: { dir: KELUAR, size: { width: 780, height: 1688 } },
  });
  await context.addInitScript(({ SLUG, SLUG_TAMPIL, HP_TAMPIL }) => {
    const ganti = (s) => s.replaceAll(SLUG, SLUG_TAMPIL).replace(/0851\d{8,9}/g, HP_TAMPIL);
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
  }, { SLUG, SLUG_TAMPIL, HP_TAMPIL });
  const page = await context.newPage();
  const jeda = (ms) => page.waitForTimeout(ms);

  // Kilat penyamaan jam.
  await page.setContent('<body style="margin:0;background:#f0f;height:100vh"></body>');
  await jeda(3000);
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
  const nav = (href) => page.locator(`a[href="${href}"]:visible`).last();
  const kartu = (label) => kartuAlamat(page, label);
  const isian = (ph) => page.getByPlaceholder(ph, { exact: true });
  const hasil = page.locator('[aria-label="Hasil pencarian kecamatan"] button, [aria-label="Hasil pencarian kecamatan"] [role=option]').first();
  const kecamatan = page.getByPlaceholder(/Ketik nama kecamatan/i).first();
  /** Kecamatan: ketik, tunggu daftar (dibuang dari jam video), pilih. */
  async function pilihKecamatan(nama, vKetik, vPilih) {
    await ketuk(kecamatan, 'Kecamatan', vKetik, { gulir: false });
    await ketik(kecamatan, nama, 45);
    await muat(() => hasil.waitFor(), { ekor: 0.1, reda: 350 });
    await ketuk(hasil, `Kec. ${nama}`, vPilih, { gulir: false });
  }

  let gagal;
  try {
    if (BAGIAN === 1) {
      await buka(URL_TOKO);
      await kalimat(1);
      await kalimat(2);
      await ketuk(nav('/account'), 'Akun Saya', pada('saya'), { gulir: false });
      const menu = page.locator('a:visible').filter({ hasText: /^Alamat Pengiriman/ }).first();
      await muat(async () => { await page.waitForURL(/\/account$/, { waitUntil: 'commit' }); await menu.waitFor(); });
      await kalimat(3);
      await ketuk(menu, 'Alamat Pengiriman', pada('pengiriman', 0.05), { gulir: false });
      await muat(async () => { await page.waitForURL(/account\/alamat/, { waitUntil: 'commit' }); await tombol('Isi Alamat Utama').waitFor(); });
      await kalimat(4);
      await ketuk(tombol('Isi Alamat Utama'), 'Isi Alamat Utama', pada('utama', 0.05), { gulir: false });
      await kalimat(5);
      await sorot(page.getByText('Kategori Alamat', { exact: true }).locator('xpath=..'), 'Alamat Utama', pada('utama', -0.2), akhir, { gulir: false });
      await kalimat(6);
      const label = isian('Rumah / Kantor / dll.'), nama = isian('Nama lengkap penerima'), hp = isian('08xx xxxx xxxx'), alamat = page.getByPlaceholder(/RT\/RW … patokan/);
      await ketuk(label, 'Label Alamat', pada('label', 0), { gulir: false });
      await sampai(pada('misalnya', -0.1));
      await ketik(label, RUMAH.label, 70);
      await kalimat(7);
      await ketuk(nama, 'Nama Penerima', pada('penerima', -0.2), { gulir: false });
      await ketik(nama, RUMAH.nama, 45);
      await ketuk(hp, 'Nomor HP', pada('hap', -0.05), { gulir: false });
      await ketik(hp, RUMAH.hp, 25);
      await kalimat(8);
      await ketuk(alamat, 'Alamat Lengkap', pada('lengkapnya', 0), { gulir: false });
      await ketik(alamat, RUMAH.alamat, 60);
      await kecamatan.evaluate((e) => e.scrollIntoView({ block: 'center', behavior: 'smooth' }));
      await kalimat(9);
      await pilihKecamatan(RUMAH.kec, pada('kecamatan', 0), pada('daftar', 0.1));
      const pos = isian('00000');
      await pos.evaluate((e) => e.scrollIntoView({ block: 'center', behavior: 'smooth' }));
      await kalimat(10);
      const kota = page.getByText('Kabupaten/Kota', { exact: true }).locator('xpath=ancestor::*[contains(.,"Provinsi")][1]');
      await sorot([kota, pos], 'Kota, provinsi, kode pos', mulai + 0.3, akhir, { gulir: false });
      await kalimat(11);
      await sorot(pos, 'Kode Pos', pada('posmu', -0.1), akhir, { gulir: false });
      await kalimat(12);
      await ketuk(tombol('Tambah Alamat'), 'Tambah Alamat', pada('alamat', 0.05), { gulir: false });
      await muat(() => kartu('Rumah').waitFor());
      await kalimat(13);
      await sorot(kartu('Rumah'), 'Rumah, alamat utama', mulai + 0.5, akhir, { gulir: false });
      await kalimat(14);
      await sorot(page.getByRole('heading', { name: 'Alamat Dropship', exact: true }).locator('xpath=ancestor::section[1]'), 'Alamat Dropship', pada('dropship', 0), akhir, { gulir: false });
      await kalimat(15);
      await ketuk(tombol('Tambah Alamat Dropship'), 'Tambah Alamat Dropship', pada('dropship', 0.05), { gulir: false });
      await kalimat(16);
      await ketuk(label, 'Label Alamat', pada('label', 0), { gulir: false });
      await ketik(label, SINTA.label, 60);
      await kalimat(17);
      await ketuk(nama, 'Nama Penerima', pada('nama', 0), { gulir: false });
      await ketik(nama, SINTA.nama, 28);
      await ketuk(hp, 'Nomor HP', pada('hap', 0), { gulir: false });
      await ketik(hp, SINTA.hp, 25);
      await ketuk(alamat, 'Alamat Lengkap', pada('alamat', 0), { gulir: false });
      await ketik(alamat, SINTA.alamat, 25);
      await kecamatan.evaluate((e) => e.scrollIntoView({ block: 'center', behavior: 'smooth' }));
      await kalimat(18);
      await pilihKecamatan(SINTA.kec, pada('kecamatannya', -0.2), pada('daftar', 0.2));
      await pos.evaluate((e) => e.scrollIntoView({ block: 'center', behavior: 'smooth' }));
      await kalimat(19);
      await ketuk(tombol('Tambah Alamat'), 'Tambah Alamat', pada('alamat', 0.05), { gulir: false });
      await muat(() => kartu('Bu Sinta').waitFor());
      await kalimat(20);
      await sorot(kartu('Bu Sinta'), 'Alamat Bu Sinta', mulai + 0.5, akhir, { gulir: false });
    } else {
      await buka(`${URL_TOKO}/account/alamat`, () => kartu('Rumah Baru').waitFor());
      await muat(() => kartu('Rumah Baru').evaluate((e) => e.scrollIntoView({ block: 'center' })), { ekor: 0 });
      await kalimat(21);
      await sorot(kartu('Rumah Baru'), 'Alamat baru', pada('alamat', -0.2, 2), akhir, { gulir: false });
      await kalimat(22);
      await ketuk(kartu('Rumah Baru').getByRole('button', { name: 'Jadikan Alamat Utama' }), 'Jadikan Alamat Utama', pada('utama', 0.05), { gulir: false });
      await muat(async () => { await kartu('Rumah').getByRole('button', { name: 'Jadikan Alamat Utama' }).waitFor(); await page.evaluate(() => window.scrollTo(0, 0)); });
      await kalimat(23);
      await sorot(kartu('Rumah Baru'), 'Rumah Baru, alamat utama', mulai + 0.4, pada('berganti', 0.1), { gulir: false });
      await kartu('Rumah').evaluate((e) => e.scrollIntoView({ block: 'center', behavior: 'smooth' }));
      await jeda(400);
      await sorot(kartu('Rumah'), 'Alamat lama', pada('lama', 0), akhir, { gulir: false });
      await kalimat(24);
      await sorot(kartu('Rumah').getByLabel('Edit alamat'), 'Ikon pensil', pada('ikon', 0), akhir, { gulir: false });
      await kalimat(25);
      await sampai(akhir);
      await kalimat(26);
      await ketuk(nav('/orders'), 'Keep', pada('kip', 0.05), { gulir: false });
      const biru = page.getByText('Baby Blue / L', { exact: true }).first().locator('xpath=ancestor::*[.//input[@type="checkbox"]][1]');
      await muat(async () => { await page.waitForURL(/\/orders/, { waitUntil: 'commit' }); await biru.waitFor(); await biru.evaluate((e) => e.scrollIntoView({ block: 'center' })); });
      await ketuk(biru.locator('input[type=checkbox]').first(), 'Tunik Alnaira, sudah lunas', pada('lunas', -0.3), { gulir: false });
      await kalimat(27);
      await ketuk(tombolTeks(/^Request Kirim/), 'Request Kirim', pada('kirim', 0.05), { gulir: false });
      const lanjut = tombolTeks(/^Lanjut$/);
      await muat(async () => { await page.waitForURL(/orders\/kirim/, { waitUntil: 'commit' }); await page.getByText('1 dari 1 item dipilih').waitFor(); });
      await ketuk(lanjut, 'Lanjut', pada('lanjut', 0), { gulir: false });
      const ganti = tombolTeks(/^Ganti Alamat/);
      await muat(async () => { await ganti.waitFor(); await page.getByText('Ongkir kurir', { exact: true }).waitFor(); });
      const terpilih = (teks) => page.getByText(teks).first().locator('xpath=ancestor::*[contains(.,"Jl.")][1]');
      await kalimat(28);
      await sorot(terpilih(/^Rumah Baru — Rima/), 'Alamat utama terpilih', pada('alamat', -0.2), akhir, { gulir: false });
      await kalimat(29);
      await ketuk(ganti, 'Ganti Alamat', pada('alamat', 0.05), { gulir: false });
      await kalimat(30);
      await ketuk(page.getByRole('button', { name: /^Bu Sinta/ }).first(), 'Bu Sinta', pada('sinta', 0.05), { gulir: false });
      await jeda(500);
      await sorot(terpilih(/^Bu Sinta — Sinta/), 'Alamat Bu Sinta terpilih', pada('perlu', -0.2), akhir, { gulir: false });
      await kalimat(31);
      const drop = page.getByText('Kirim sebagai dropship', { exact: true }).first();
      const pengirim = page.getByLabel('Nama pengirim dropship'), hpKirim = page.getByLabel('Nomor HP pengirim dropship');
      await ketuk(drop, 'Kirim sebagai dropship', pada('dropship', 0), { gulir: false, bingkai: drop.locator('xpath=ancestor::*[.//input[@type="checkbox"]][1]') });
      await kalimat(32);
      await ketuk(pengirim, 'Nama toko', pada('toko', -0.1), { gulir: false });
      await pengirim.fill('');
      await ketik(pengirim, TOKO, 35);
      await ketuk(hpKirim, 'Nomor HP', pada('hap', 0), { gulir: false });
      await hpKirim.fill('');
      await ketik(hpKirim, HP_TAMPIL, 25);
      await kalimat(33);
      await sorot(pengirim, 'Nama pengirim', pada('paketnya', -0.2), akhir, { gulir: false });
      await kalimat(34);
      const kurir = page.locator('button:visible, label:visible').filter({ hasText: /J&T\s*·\s*EZ/ }).first();
      await kurir.evaluate((e) => e.scrollIntoView({ block: 'center', behavior: 'smooth' }));
      await jeda(500);
      await ketuk(kurir, 'J&T EZ', pada('kurirnya', 0), { gulir: false });
      await sampai(akhir - 0.6);
      await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'smooth' }));
      await kalimat(35);
      await ketuk(tombolTeks(/^Alamat Baru/), 'Alamat Baru', pada('baru', 0.05, 2), { gulir: false });
      await kalimat(36);
      const wajib = page.getByPlaceholder(/kecamatan/i).first();
      await wajib.evaluate((e) => e.scrollIntoView({ block: 'center', behavior: 'smooth' }));
      await jeda(500);
      await sorot(wajib, 'Kecamatan', pada('kecamatannya', 0.2), pada('dipilih', 0.4), { gulir: false });
      await sampai(akhir - 0.7);
      await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'smooth' }));
      await kalimat(37);
      await ketuk(tombolTeks(/^Alamat Tersimpan/), 'Alamat Tersimpan', pada('kirim', 0), { gulir: false });
      await jeda(500);
      await sampai(akhir);
    }
    await sampai(akhir + (BAGIAN === 2 ? 0.8 : 0));
    data.akhirVideo = jam();
  } catch (e) {
    gagal = e;
    await page.screenshot({ path: path.join(os.tmpdir(), 'kelolify-video-T07-gagal.png') }).catch(() => {});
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
      // Normalnya ±2,97 dtk. Jauh lebih awal = perekam terlambat mulai dan jamnya meleset: rekam ulang.
      if (i / FPS < 2.5) throw new Error(`Perekam terlambat mulai (kilat di ${(i / FPS).toFixed(2)} dtk): rekam ulang bagian ini`);
      return i / FPS;
    }
  }
  throw new Error('Kilat penyamaan jam tidak ditemukan');
}

function gabung() {
  const data = { lebar: VIEW.width, tinggi: VIEW.height, langkah: [], ketukan: [], tanda: [], sambungan: [] };
  const potongan = [];
  let bingkai = 0; // bingkai keluaran yang sudah tersusun
  for (const n of [1, 2]) {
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
  const daftar = path.join(os.tmpdir(), 'T07-gabung.txt');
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

// ---- Di luar kamera ------------------------------------------------------------------------------------------
/** Kartu alamat berlabel tepat `label` di Alamat Pengiriman. */
function kartuAlamat(page, label) {
  return page.getByText(label, { exact: true }).locator('xpath=ancestor::div[.//button[@aria-label="Hapus alamat"]][1]/..').first();
}
async function diLuarKamera(fn) {
  if (!fs.existsSync(SESI)) await masukDulu();
  const b = await chromium.launch();
  const c = await b.newContext({ viewport: VIEW, isMobile: true, hasTouch: true, storageState: SESI });
  const p = await c.newPage();
  try {
    await p.goto(`${URL_TOKO}/account/alamat`, { waitUntil: 'load' });
    await p.locator('button:visible').filter({ hasText: /^Tambah Alamat (Dropship|Utama)$/ }).waitFor({ timeout: 30000 });
    await fn(p);
    console.log('  alamat di toko:', (await labelnya(p)).join(', ') || '(kosong)');
    await c.storageState({ path: SESI });
  } finally { await b.close(); }
}
const labelnya = (p) => p.getByLabel('Hapus alamat').evaluateAll((a) => a.map((e) => e.parentElement.previousElementSibling.innerText.replace(/\s+/g, ' ').trim()));
async function hapus(p, label) {
  await kartuAlamat(p, label).getByLabel('Hapus alamat').tap();
  await p.getByRole('button', { name: 'Ya, Hapus' }).tap();
  await kartuAlamat(p, label).waitFor({ state: 'detached', timeout: 20000 });
}
async function kosongkan(p) {
  const ada = (await labelnya(p)).map((x) => x.replace(/ Utama$/i, ''));
  const asing = ada.filter((x) => ![RUMAH, BARU, SINTA].some((a) => a.label === x));
  if (asing.length) throw new Error(`Ada alamat di luar daftar video, tidak dihapus: ${asing.join(', ')}`);
  for (const x of [SINTA, BARU, RUMAH]) if (ada.includes(x.label)) await hapus(p, x.label);
}
async function tambah(p, a) {
  await p.locator('button:visible').filter({ hasText: /^Tambah Alamat (Dropship|Utama)$/ }).tap();
  await p.getByPlaceholder('Rumah / Kantor / dll.').fill(a.label);
  await p.getByPlaceholder('Nama lengkap penerima').fill(a.nama);
  await p.getByPlaceholder('08xx xxxx xxxx').fill(a.hp);
  await p.getByPlaceholder(/RT\/RW … patokan/).fill(a.alamat);
  const k = p.getByPlaceholder(/Ketik nama kecamatan/i).first();
  await k.tap(); await k.pressSequentially(a.kec, { delay: 60 });
  await p.locator('[aria-label="Hasil pencarian kecamatan"] button, [aria-label="Hasil pencarian kecamatan"] [role=option]').first().tap({ timeout: 15000 });
  await p.getByRole('button', { name: 'Tambah Alamat', exact: true }).tap();
  await kartuAlamat(p, a.label).waitFor({ timeout: 20000 });
}
async function jadikanUtama(p, label) {
  const t = kartuAlamat(p, label).getByRole('button', { name: 'Jadikan Alamat Utama' });
  if (!(await t.count())) return;
  await t.tap();
  await t.waitFor({ state: 'detached', timeout: 20000 });
}
async function siapkanTiga(p) {
  const ada = (await labelnya(p)).map((x) => x.replace(/ Utama$/i, ''));
  for (const a of [RUMAH, SINTA, BARU]) if (!ada.includes(a.label)) await tambah(p, a);
  await jadikanUtama(p, RUMAH.label);
}
async function kembalikan(p) {
  const segarkan = async () => { await p.waitForTimeout(2500); await p.reload({ waitUntil: 'load' }); await kartuAlamat(p, RUMAH.label).waitFor({ timeout: 30000 }); };
  const ada = async () => (await labelnya(p)).map((x) => x.replace(/ Utama$/i, ''));
  if ((await ada()).includes(BARU.label)) { await hapus(p, BARU.label); await segarkan(); }
  // Kode pos semula (daftar kecamatan mengisi kode pos pertama). Dimuat ulang tiap langkah: menyimpan form saat tanda
  // utama belum selesai berpindah membuat alamat itu kembali jadi dropship.
  for (const [x, pos] of [[RUMAH, '40132'], [SINTA, '40162']]) {
    if (await kartuAlamat(p, x.label).getByText(new RegExp(pos)).count()) continue;
    await kartuAlamat(p, x.label).getByLabel('Edit alamat').tap();
    await p.getByPlaceholder('00000').fill(pos);
    await p.getByRole('button', { name: 'Simpan Perubahan' }).tap();
    await kartuAlamat(p, x.label).getByText(new RegExp(pos)).waitFor({ timeout: 20000 });
    await segarkan();
  }
  await jadikanUtama(p, RUMAH.label);
  await segarkan();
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
