'use strict';
/**
 * Rekaman episode T08 "Cara order, nggak perlu daftar" (skill `ui-demo`, catatan lokal Kelolify).
 *
 *   node scripts/rekam/08-order-tanpa-akun.cjs --bagian=1 [--gladi]   order dari link toko sampai status Menunggu konfirmasi
 *   node scripts/rekam/08-order-tanpa-akun.cjs --bagian=2             status Dikemas (sesudah admin Konfirmasi)
 *   node scripts/rekam/08-order-tanpa-akun.cjs --bagian=3             status Dikirim + resi (sesudah admin mengisi resi fiktif)
 *   node scripts/rekam/08-order-tanpa-akun.cjs --gabung
 *
 * Syarat: saklar "Izinkan pesan tanpa akun" di toko contoh menyala (matikan lagi sesudahnya). Tanpa login.
 * `--gladi` berhenti sebelum Kirim Pesanan (tidak ada pesanan dibuat).
 * Cara kerja (jadwal waktu kata, `muat`, kilat penyamaan jam) sama dengan 05-website-toko-saya.cjs, SOP 5l.
 *
 * Layar WhatsApp, m-Banking, dan galeri foto DIGAMBAR SENDIRI (tanpa logo) sebagai lapisan di atas halaman toko.
 * Isi pesan WhatsApp = teks asli dari tombol Kirim ke WhatsApp Saya; tautannya dicegat, tidak ada yang terkirim.
 */
const { chromium } = require('playwright');
const { execFileSync } = require('child_process');
const fs = require('fs');
const os = require('os');
const path = require('path');

const URL_TOKO = 'https://contoh.kelolify.com';
const NAMA = '08-order-tanpa-akun';
const PEMBELI = { nama: 'Rina Marlina', hp: '089900001288', kecamatan: 'Coblong', alamat: 'Jl. Melati No. 12, RT 03/RW 05', patokan: ', dekat masjid' };
const WARNA = 'Motif 7', UKURAN = 'XL';
const AKAR = path.join(__dirname, '..', '..');
const KELUAR = path.join(AKAR, 'public', 'rekaman');
const PESAN = path.join(os.tmpdir(), 'kelolify-video-T08-pesan.json'); // link status + kode antar bagian
const BUKTI = path.join(os.tmpdir(), 'kelolify-video-T08-bukti.png');
const arg = (n) => process.argv.find((a) => a.startsWith(`--${n}`));
const GLADI = !!arg('gladi');
const BAGIAN = Number((arg('bagian') || '--bagian=1').split('=')[1]);
const VIEW = { width: 390, height: 844 };
const FPS = 30;
const MENDAHULUI = 0.1; // video mendahului jam peristiwa (diukur dari efek ketukan, SOP 5h)
const SELA = 0.35; // diam antar narasi
const SELESAI = Symbol('selesai');

const naskah = JSON.parse(fs.readFileSync(path.join(AKAR, 'naskah', 'tutorial', `${NAMA}.json`), 'utf8'));
const kata = JSON.parse(fs.readFileSync(path.join(__dirname, '08-waktu-kata.json'), 'utf8'));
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
  const simpanan = fs.existsSync(PESAN) ? JSON.parse(fs.readFileSync(PESAN, 'utf8')) : {};
  const browser = await chromium.launch({ args: ['--force-device-scale-factor=2'] });
  const context = await browser.newContext({
    timezoneId: "Asia/Jakarta", // tanpa ini jam di layar ikut UTC
    viewport: VIEW, deviceScaleFactor: 2, isMobile: true, hasTouch: true, permissions: ['clipboard-read', 'clipboard-write'],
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
  /** Lapisan gambar sendiri (WhatsApp, m-Banking, galeri) di atas halaman; `null` = tutup. */
  const lapis = (html) => page.evaluate((h) => {
    document.querySelector('#lapis')?.remove();
    if (!h) return;
    const d = document.createElement('div');
    d.id = 'lapis';
    d.innerHTML = h;
    document.documentElement.appendChild(d);
  }, html);
  const keBawah = () => page.evaluate(() => document.querySelector('#isi').scrollTo({ top: 1e6, behavior: 'smooth' }));
  const tambah = (p) => page.evaluate((h) => document.querySelector('#isi').insertAdjacentHTML('beforeend', h), gelembung(p)).then(keBawah);
  const kartu = (judul) => page.locator('section:visible').filter({ has: page.getByText(judul, { exact: true }) }).first();
  const bukaStatus = (tahap) => buka(simpanan.link, () => page.getByText(tahap, { exact: true }).first().waitFor({ timeout: 20000 }));
  const kepala = (tahap) => page.locator('section:visible').filter({ hasText: tahap }).first();

  let gagal;
  try {
    if (BAGIAN === 1) {
      await buka(URL_TOKO, async () => { await lapis(halamanChat({ judul: 'Admin Toko', pesan: [{ aku: true, teks: 'Kak, aku mau order.' }] })); });
      await kalimat(1);
      await sampai(pada('caranya', -0.6));
      await tambah({ aku: true, teks: 'Caranya gimana ya?' });
      await kalimat(2);
      await sampai(mulai + 1.2);
      await tambah({ teks: `Langsung dari link ini ya, Kak: ${URL_TOKO}` });
      await kalimat(3);
      await ketuk(page.locator('.link').last(), 'Link toko', pada('toko', 0), { gulir: false });
      await buka(URL_TOKO);
      await ketuk(tombolTeks(/^Ready Stock/), 'Ready Stock', pada('stok', 0), { gulir: false });
      await muat(() => jeda(1200), { ekor: 0.1 });
      await kalimat(4);
      const produk = page.locator('a:visible').filter({ hasText: 'Syahreena Homedress' }).last();
      await sampai(mulai + 0.3);
      await gulirKe(produk);
      await ketuk(produk, 'Syahreena Homedress', pada('homedress', 0), { gulir: false });
      await muat(async () => {
        await page.waitForURL(/\/product\//, { waitUntil: 'commit' });
        await tombol(WARNA).waitFor();
        await page.waitForLoadState('networkidle').catch(() => {});
        await tombol(UKURAN).evaluate((e) => e.scrollIntoView({ block: 'center' }));
      }, { ekor: 0.1, reda: 1200 });
      await kalimat(5);
      await ketuk(tombol(WARNA), 'Warna', pada('warna', 0), { gulir: false });
      await ketuk(tombol(UKURAN), 'Ukuran', pada('ukuran', 0), { gulir: false });
      await ketuk(tombol('Tambah qty'), 'Jumlah', pada('jumlah', 0), { gulir: false });
      await kalimat(6);
      await ketuk(tombol('Tambah ke Keranjang'), 'Tambah ke Keranjang', pada('keranjang', 0), { gulir: false });
      const beli = page.getByRole('link', { name: 'Beli tanpa akun', exact: true });
      await muat(async () => { await beli.waitFor({ timeout: 15000 }); await jeda(1500); await beli.evaluate((e) => e.scrollIntoView({ block: 'center' })); }, { ekor: 0.3 });
      await kalimat(7);
      const isiKeranjang = page.getByText(`${WARNA} / ${UKURAN}`, { exact: true }).first();
      await sorot([isiKeranjang, page.getByText('Total harga', { exact: true }).first().locator('xpath=..')], 'Isi keranjang', pada('masuk', 0), pada('sekarang', -0.2), { gulir: false, tepi: 6 });
      await ketuk(beli, 'Beli tanpa akun', pada('akun', 0), { gulir: false });
      const nama = page.locator('#pu-nama'), hp = page.locator('#pu-wa'), kec = page.locator('#pu-kecamatan'), alamat = page.locator('#pu-alamat');
      await muat(async () => { await nama.waitFor({ timeout: 20000 }); });

      await kalimat(8);
      await ketuk(nama, 'Nama penerima', pada('nama', -0.1), { gulir: false });
      await ketik(nama, PEMBELI.nama, 30);
      await ketuk(hp, 'Nomor WhatsApp', pada('whatsapp', -0.2), { gulir: false });
      await ketik(hp, PEMBELI.hp, 30);
      await kalimat(9);
      await sorot([page.locator('label[for="pu-wa"]'), page.getByText('Dipakai untuk cek status pesanan.')], 'Nomor aktif', pada('aktif', 0), akhir, { gulir: false });
      await kalimat(10);
      await gulirKe(kec);
      await ketuk(kec, 'Kecamatan', pada('nama', 0), { gulir: false });
      await ketik(kec, PEMBELI.kecamatan, 70);
      const pilihan = page.getByRole('option').filter({ hasText: /Coblong/ }).first();
      await muat(() => pilihan.waitFor({ timeout: 15000 }), { ekor: 0.05, reda: 300 });
      await ketuk(pilihan, 'Pilih kecamatan', pada('muncul', 0), { gulir: false });
      await kalimat(11);
      await ketuk(alamat, 'Alamat lengkap', pada('alamat', 0), { gulir: false });
      await ketik(alamat, PEMBELI.alamat, 40);
      await sampai(pada('patokan', -0.2));
      await ketik(alamat, PEMBELI.patokan, 50);
      const kurir = page.getByRole('radiogroup', { name: 'Pilih kurir' });
      await muat(() => kurir.waitFor({ timeout: 25000 }), { ekor: 0.05, reda: 300 });
      await kalimat(12);
      await kurir.evaluate((e) => { e.style.scrollMarginTop = '150px'; });
      await gulirKe(kurir, 'start');
      console.log('kurir:', (await kurir.innerText()).replace(/\n+/g, ' | '));
      const jt = page.getByRole('radio').filter({ hasText: /J&T/ }).first();
      const pilih = (await jt.count()) ? jt : page.getByRole('radio').first();
      await sorot([0, 1, 2, 3].map((i) => page.getByRole('radio').nth(i)), 'Ongkir tiap kurir', pada('ongkir', 0), pada('kurir', 0.35), { gulir: false, tepi: 6 });
      await ketuk(pilih, 'Pilih kurir', pada('satu', 0), { gulir: false });
      await kalimat(13);
      const lanjut = tombol('Lanjut');
      await sampai(mulai + 0.2);
      await gulirKe(lanjut);
      await ketuk(lanjut, 'Lanjut', pada('lanjut', 0), { gulir: false });
      await muat(async () => { await page.getByText('Dikirim ke', { exact: true }).waitFor({ timeout: 25000 }); await page.evaluate(() => scrollTo(0, 0)); });

      await kalimat(14);
      await sorot(kartu('Dikirim ke'), 'Alamat', pada('alamat', -0.2), pada('barang', -0.35), { gulir: false, tepi: 0 });
      await sorot(kartu('Barang'), 'Barang', pada('barang', -0.2), pada('totalnya', -0.35), { gulir: false, tepi: 0 });
      const total = kartu('Subtotal');
      await sorot(total, 'Total', pada('totalnya', -0.2), akhir, { gulir: false, tepi: 0 });
      await kalimat(15);
      await sorot([total.getByText(/^Ongkir/).locator('xpath=..'), total.getByText('Total', { exact: true }).locator('xpath=..')], 'Ongkir dan total', pada('ongkir', -0.2), akhir, { gulir: false });
      await kalimat(16);
      await sorot(tombol('Ubah'), 'Ubah', pada('ubah', -0.3), akhir, { gulir: false, tepi: 0 });
      await kalimat(17);
      const keBayar = tombol('Lanjut ke Pembayaran');
      await gulirKe(keBayar);
      await ketuk(keBayar, 'Lanjut ke Pembayaran', pada('pembayaran', 0), { gulir: false });
      await muat(async () => { await page.getByText('Transfer tepat', { exact: true }).waitFor({ timeout: 20000 }); await page.evaluate(() => scrollTo(0, 0)); });

      await kalimat(18);
      const nominal = (await kartu('Transfer tepat').innerText()).match(/Rp\s?[\d.]+/)[0];
      console.log('nominal:', nominal);
      await sorot(page.getByText(/^Berlaku sampai pukul/), 'Berlaku satu jam', pada('berlaku', 0), akhir, { gulir: false });
      await kalimat(19);
      await sorot(page.getByText(nominal, { exact: true }).first(), 'Nominal', pada('transfernya', 0), pada('pas', 0.35), { gulir: false });
      await ketuk(kartu('Transfer tepat').getByRole('button'), 'Salin Nominal', pada('nominal', 0), { gulir: false });
      await kalimat(20);
      const rek = kartu('Rekening tujuan');
      await ketuk(rek.getByRole('radio').filter({ hasText: /BCA/ }).first(), 'Pilih rekening', pada('rekeningnya', 0), { gulir: false });
      const salinRek = rek.getByRole('button', { name: /Salin Nomor Rekening/ });
      await ketuk(salinRek, 'Salin Nomor Rekening', pada('rekening', 0, 2), { gulir: false });
      await kalimat(21);
      await sampai(mulai + 0.25);
      await lapis(mBanking(nominal));
      await ketuk(page.locator('#transfer'), 'Transfer', pada('biasa', 0), { gulir: false });
      await lapis(bukti(nominal));
      await muat(() => page.screenshot({ path: BUKTI }), { ekor: 0.05, reda: 100 });
      await sampai(pada('screenshot', 0));
      await page.evaluate(() => { const k = document.createElement('div'); k.className = 'kilat'; document.querySelector('#lapis').appendChild(k); });
      await kalimat(22);
      const unggah = tombol('Pilih Foto atau PDF');
      await unggah.evaluate((e) => e.scrollIntoView({ block: 'center' }));
      await sampai(pada('toko', -0.3));
      await lapis(null);
      await sampai(pada('ef', -0.3));
      const [pemilih] = await Promise.all([page.waitForEvent('filechooser'), ketuk(unggah, 'Pilih Foto atau PDF', pada('ef', -0.1), { gulir: false })]);
      await lapis(galeri(fs.readFileSync(BUKTI).toString('base64')));
      await kalimat(23);
      await ketuk(page.locator('#foto1'), 'Foto bukti transfer', pada('buktinya', 0), { gulir: false });
      const kirimPesanan = tombol('Kirim Pesanan');
      await muat(async () => {
        await pemilih.setFiles(BUKTI);
        await page.getByAltText('Pratinjau bukti transfer').waitFor({ timeout: 15000 });
        await lapis(null);
        await kirimPesanan.evaluate((e) => e.scrollIntoView({ block: 'center' }));
      }, { ekor: 0.15 });
      if (GLADI) { await sorot(kirimPesanan, 'Kirim Pesanan', pada('pesanan', 0), akhir + 0.5, { gulir: false }); throw SELESAI; }
      await ketuk(kirimPesanan, 'Kirim Pesanan', pada('pesanan', 0), { gulir: false });
      await muat(async () => { await page.getByText('Pesanan terkirim', { exact: true }).waitFor({ timeout: 60000 }); await page.evaluate(() => scrollTo(0, 0)); });

      const teks = await page.innerText('body');
      simpanan.kode = teks.match(/PU-[A-Z0-9]+/)[0];
      simpanan.link = teks.match(/https:\/\/\S+cek-pesanan#\S+/)[0];
      simpanan.nominal = nominal;
      console.log(simpanan.kode, simpanan.link);
      fs.writeFileSync(PESAN, JSON.stringify(simpanan, null, 1));
      await kalimat(24);
      await sorot(page.getByText(simpanan.kode, { exact: true }).first(), 'Kode pesanan', pada('kodenya', -0.4), akhir, { gulir: false, tepi: 6 });
      await kalimat(25);
      await sorot(page.getByText(simpanan.link, { exact: true }).locator('xpath=..'), 'Link cek pesanan', pada('link', -0.1), akhir, { gulir: false, tepi: 2 });
      await kalimat(26);
      const keWA = page.getByRole('link', { name: /Kirim ke WhatsApp Saya/ });
      await ketuk(keWA, 'Kirim ke WhatsApp Saya', pada('saya', 0), { gulir: false });
      let isiWA;
      await muat(async () => { isiWA = await tangkap(); }, { ekor: 0.1, reda: 100 });
      simpanan.wa = isiWA;
      await lapis(halamanChat({ judul: 'Rina (kamu)', tulis: isiWA }));
      await ketuk(page.locator('#kirim'), 'Kirim', pada('pesannya', 0), { gulir: false });
      await page.evaluate((h) => { const t = document.querySelector('#tulis'); t.className = ''; t.textContent = 'Tulis pesan'; document.querySelector('#isi').insertAdjacentHTML('beforeend', h); }, gelembung({ aku: true, teks: isiWA }));
      await kalimat(27);
      await sorot(page.locator('.gelembung').last(), 'Link tersimpan', pada('tersimpan', 0), akhir, { gulir: false });

      await kalimat(28);
      await ketuk(page.locator('.link').last(), 'Buka link pesanan', pada('link', 0), { gulir: false });
      await bukaStatus('Menunggu konfirmasi toko');
      await kalimat(29);
      await sorot(page.getByText('Menunggu konfirmasi toko', { exact: true }).first(), 'Menunggu konfirmasi toko', pada('toko', -0.3), akhir, { gulir: false, tepi: 6 });
    } else if (BAGIAN === 2) {
      await bukaStatus('Dikemas');
      await kalimat(30);
      await sorot(page.getByText('Dikemas', { exact: true }).first(), 'Dikemas', pada('dikemas', -0.2), akhir, { gulir: false, tepi: 6 });
    } else {
      await bukaStatus('Dikirim');
      await kalimat(31);
      await sorot(kartu('No. resi'), 'Nomor resi', pada('resinya', -0.2), akhir, { gulir: false, tepi: 0 });
      await kalimat(32);
      await sampai(pada('hilang', 0.2));
      await lapis(halamanChat({ judul: 'Admin Toko', pesan: [{ teks: `Langsung dari link ini ya, Kak: ${URL_TOKO}` }] }));
      await sampai(pada('tokonya', 0));
      await tambah({ aku: true, teks: `Kak, link pesananku hilang. Kodenya ${simpanan.kode} ya.` });
      await sorot(page.locator('.gelembung').last(), 'Sebutkan kode pesanan', pada('kode', 0), akhir, { gulir: false });
      await kalimat(33);
      await sampai(mulai + 0.3);
      await lapis(null);
      await sampai(akhir + 0.8);
    }
    await sampai(akhir);
    data.akhirVideo = jam();
  } catch (e) {
    if (e === SELESAI) data.akhirVideo = jam(); // gladi
    else gagal = e;
    await page.screenshot({ path: path.join(os.tmpdir(), 'kelolify-video-T08-gagal.png') }).catch(() => {});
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
  const daftar = path.join(os.tmpdir(), 'T08-gabung.txt');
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

// ---- Layar gambar sendiri ------------------------------------------------------------------------------------
function jamKini() { return new Intl.DateTimeFormat('id-ID', { timeZone: 'Asia/Jakarta', hour: '2-digit', minute: '2-digit' }).format(new Date()).replace('.', ':'); }
function gaya() {
  return `<style>#lapis{position:fixed;inset:0;z-index:2147483647;font:16px/1.42 Inter,"Noto Sans",sans-serif;color:#222126;background:#EEF0F6;display:flex;flex-direction:column}#lapis *{box-sizing:border-box;margin:0;-webkit-tap-highlight-color:transparent}
  #lapis header{background:#fff;padding:14px 14px 12px;display:flex;align-items:center;gap:12px;border-bottom:1px solid #DDE0EA;flex:none}#lapis header b{font-size:17px;display:block}#lapis small{color:#6A6A75;font-size:12.5px}
  #lapis b,#lapis h2{font-weight:700}
  #lapis .av{width:40px;height:40px;border-radius:50%;background:#D7DAF0;color:#27228F;font-weight:700;display:grid;place-items:center;flex:none}
  #lapis #isi{flex:1;overflow-y:auto;padding:120px 12px 24px;display:flex;flex-direction:column;gap:10px}
  #lapis .gelembung{max-width:86%;background:#fff;border-radius:14px;border-top-left-radius:4px;padding:10px 12px;align-self:flex-start;overflow-wrap:anywhere;box-shadow:0 1px 1px #0001;font-size:17px}
  #lapis .gelembung.aku{align-self:flex-end;background:#DCE3FF;border-radius:14px;border-top-right-radius:4px}#lapis .gelembung time{display:block;text-align:right;font-size:11.5px;color:#6A6A75;margin-top:4px}
  #lapis .link{color:#1D4ED8;text-decoration:underline}
  #lapis footer{flex:none;background:#fff;border-top:1px solid #DDE0EA;padding:10px 12px;display:flex;gap:10px;align-items:flex-end}#lapis #tulis{flex:1;background:#F1F2F7;border-radius:18px;padding:10px 14px;color:#6A6A75;overflow-wrap:anywhere}
  #lapis #tulis.isi{color:#222126}#lapis #kirim{width:46px;height:46px;border-radius:50%;border:0;background:#27228F;display:grid;place-items:center;flex:none}
  #lapis .kertas{background:#fff;border:1px solid #DDE0EA;border-radius:10px;margin:90px 18px 0;padding:22px 20px}#lapis .kertas p{color:#6A6A75;font-size:14px;margin-top:16px}#lapis .kertas b{font-size:19px;display:block}
  #lapis .kertas h2{font-size:24px;line-height:1.25;color:#27228F;text-align:center}#lapis .aksi{margin:22px 18px 0;height:52px;border:0;border-radius:12px;background:#27228F;color:#fff;font:700 17px Inter,sans-serif}
  #lapis .kilat{position:absolute;inset:0;background:#fff;animation:kilat .45s ease-out forwards}@keyframes kilat{to{opacity:0}}
  #lapis .kisi{display:grid;grid-template-columns:repeat(3,1fr);gap:4px;padding:4px}#lapis .kisi>*{aspect-ratio:3/4;width:100%;height:auto;object-fit:cover;background:#D7DAF0;border:0;padding:0;display:block}#lapis .kisi>:nth-child(3n){background:#E3E6F3}#lapis .kisi>:nth-child(4n){background:#C9CEEA}</style>`;
}
const isiPesan = (teks) => teks.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/\n/g, '<br>').replace(/https?:\/\/[^\s<]+/g, (u) => `<span class="link">${u}</span>`);
const gelembung = (p) => `<div class="gelembung${p.aku ? ' aku' : ''}">${isiPesan(p.teks)}<time>${p.jam || jamKini()}</time></div>`;
function halamanChat({ judul, pesan = [], tulis }) {
  return `${gaya()}<header><div class="av">${judul[0]}</div><div><b>${judul}</b><small>Chat</small></div></header><div id="isi">${pesan.map(gelembung).join('')}</div>
  <footer><div id="tulis" class="${tulis ? 'isi' : ''}">${tulis ? isiPesan(tulis) : 'Tulis pesan'}</div><button id="kirim" aria-label="Kirim"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 2 11 13M22 2l-7 20-4-9-9-4z"/></svg></button></footer>`;
}
const mBanking = (nominal) => `${gaya()}<header><div><b>m-Banking</b><small>Transfer</small></div></header><div class="kertas"><p style="margin-top:0">Rekening tujuan</p><b>BCA 1234567890</b><p>Atas nama</p><b>Toko Contoh</b><p>Nominal</p><b>${nominal}</b></div><button class="aksi" id="transfer">Transfer</button>`;
const bukti = (nominal) => `${gaya()}<header><div><b>m-Banking</b><small>Bukti transfer</small></div></header><div class="kertas"><h2>CONTOH<br>bukti transfer</h2><p>Tujuan</p><b>BCA a.n. Toko Contoh</b><p>Nominal</p><b>${nominal}</b><p>Status</p><b>Berhasil</b><p style="text-align:center;margin-top:26px;font-size:13px">Gambar ilustrasi untuk video tutorial</p></div>`;
const galeri = (b64) => `${gaya()}<header><div><b>Pilih foto</b><small>Terbaru</small></div></header><div class="kisi" style="margin-top:70px"><img id="foto1" src="data:image/png;base64,${b64}">${'<span></span>'.repeat(8)}</div>`;
