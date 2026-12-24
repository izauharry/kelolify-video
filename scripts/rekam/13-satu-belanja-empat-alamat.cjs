'use strict';
/**
 * Rekaman episode T13 "Satu belanja, empat alamat" (akun Rima, SOP 5l).
 *
 *   node scripts/rekam/13-satu-belanja-empat-alamat.cjs --bagian=1 [--gladi]   kalimat 1-32: tagihan paket rumah dan Bu Sinta
 *                                          (--bagian=1 --sinta --gladi = gladi paket Bu Sinta saja)
 *   …                                                   --bagian=2 [--gladi]   33-41: Request Kirim Bu Wati, resi sendiri
 *   …                                                   --bagian=3 [--gladi]   42-49: Atur Kirim Langsung Mbak Dewi
 *   (admin ACC tiga tagihan)                            --bagian=4 [--gladi]   50-56: Bayar Semua
 *   (admin konfirmasi transfer, isi resi fiktif)        --bagian=5             57-64
 *   …                                                   --gabung
 *
 * `--gladi` berhenti SEBELUM tombol yang menyimpan. Tanpa `--gladi` tiap bagian membuat tagihan/paket sungguhan di
 * toko contoh, jadi satu bagian hanya direkam sekali. Sesi Rima (storageState) disiapkan di SESI;
 * data awal: daftar persiapan di naskah/T13-satu-belanja-empat-alamat.md.
 * Bukti transfer dan galeri foto digambar sendiri (tanpa logo) sebagai lapisan di atas halaman toko.
 */
const { chromium } = require('playwright');
const { execFileSync } = require('child_process');
const fs = require('fs');
const os = require('os');
const path = require('path');

const URL_TOKO = 'https://contoh.kelolify.com';
const NAMA = '13-satu-belanja-empat-alamat';
const PENGIRIM = { nama: 'Rima Hijab Store', hp: '089900001218' };
const HOMEDRESS = 'Syahreena Homedress', TUNIK = 'Tunik Alnaira', SCARF = 'Scarf Samastha', LEGGING = 'Rossa Legging', TAS = 'Olla';
const RESI_WATI = 'JX1300246810'; // resi contoh dari kurir Bu Wati
const AKAR = path.join(__dirname, '..', '..');
const KELUAR = path.join(AKAR, 'public', 'rekaman');
const SESI = path.join(os.tmpdir(), 'kelolify-video-T13-sesi.json');
const BUKTI = path.join(os.tmpdir(), 'kelolify-video-T13-bukti.png');
const arg = (n) => process.argv.find((a) => a.startsWith(`--${n}`));
const GLADI = !!arg('gladi');
const BAGIAN = Number((arg('bagian') || '--bagian=1').split('=')[1]);
const VIEW = { width: 390, height: 844 };
const FPS = 30;
const MENDAHULUI = 0.1; // video mendahului jam peristiwa (diukur dari efek ketukan, SOP 5h)
const SELA = 0.35; // diam antar narasi
const SELESAI = Symbol('selesai');

const naskah = JSON.parse(fs.readFileSync(path.join(AKAR, 'naskah', 'tutorial', `${NAMA}.json`), 'utf8'));
const kata = JSON.parse(fs.readFileSync(path.join(__dirname, '13-waktu-kata.json'), 'utf8'));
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
    viewport: VIEW, deviceScaleFactor: 2, isMobile: true, hasTouch: true, storageState: SESI,
    recordVideo: { dir: KELUAR, size: { width: 780, height: 1688 } },
  });
  // Produk uji admin tidak ikut terekam.
  await context.addInitScript(() => {
    const sembunyi = () => document.querySelectorAll('a[href*="/product/uji-"]').forEach((a) => { (a.closest('li, article') || a).style.display = 'none'; });
    new MutationObserver(sembunyi).observe(document, { childList: true, subtree: true });
  });
  // Layar Konfirmasi Kelolify memanggil preview_my_invoice tanpa qty yang dipilih (bug tampilan, 23 Des 2026: pcs sebagian
  // tetap dihitung penuh + peringatan "Keep berubah"). Tagihan yang terbit benar. Qty disertakan di sini supaya layar
  // menampilkan angka yang memang akan terbit. Hapus bila sudah diperbaiki di Kelolify.
  let qtySebagian = null;
  await context.route('**/rest/v1/rpc/preview_my_invoice', async (route) => {
    const isi = route.request().postDataJSON();
    if (!qtySebagian || isi.p_qty_by_item) return route.continue();
    await route.continue({ postData: JSON.stringify({ ...isi, p_qty_by_item: { [isi.p_order_item_ids[qtySebagian.ke]]: qtySebagian.qty } }) });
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
  /** Gulir 0,35 dtk ke elemen di `posisi` layar (0 = atas), selesai pasti sebelum kotaknya diukur. */
  const gulirCepat = (el, posisi = 0.5) => el.evaluate((e, posisi) => new Promise((ok) => {
    const b = e.getBoundingClientRect(), dari = scrollY, maks = document.documentElement.scrollHeight - innerHeight;
    const ke = Math.max(0, Math.min(maks, dari + b.top + b.height / 2 - innerHeight * posisi)), t0 = performance.now();
    (function maju(t) {
      const p = Math.min(1, Math.max(0, (t - t0) / 350)), q = p < 0.5 ? 2 * p * p : 1 - 2 * (1 - p) ** 2;
      scrollTo({ top: dari + (ke - dari) * q, behavior: 'instant' });
      if (p < 1) requestAnimationFrame(maju); else ok();
    })(t0);
  }), posisi);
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
  /** Lapisan gambar sendiri (bukti transfer, galeri) di atas halaman; `null` = tutup. */
  const lapis = (html) => page.evaluate((h) => {
    document.querySelector('#lapis')?.remove();
    if (!h) return;
    const d = document.createElement('div');
    d.id = 'lapis';
    d.innerHTML = h;
    document.documentElement.appendChild(d);
  }, html);
  const G = { gulir: false };
  const naikkan = (el, atas) => el.evaluate((e, atas) => window.scrollTo({ top: scrollY + e.getBoundingClientRect().top - atas, behavior: 'smooth' }), atas).then(() => jeda(650));
  // ---- Keep ----
  const kartu = (produk) => page.locator('article:visible').filter({ hasText: produk }).first();
  /** Baris varian (kotak terdekat yang bercentang) di kartu produk. */
  const varian = (produk, nama) => kartu(produk).getByText(nama, { exact: true }).first().locator('xpath=ancestor::*[.//input[@type="checkbox"] or .//*[@role="checkbox"]][1]');
  const centangVarian = (produk, nama) => varian(produk, nama).locator('input[type=checkbox], [role=checkbox]').first();
  const centangProduk = (produk) => page.getByLabel(new RegExp(`^Tandai semua varian ${produk}`)).first();
  const bukaKeep = () => buka(`${URL_TOKO}/orders`, async () => {
    const siap = tombolTeks(/^Sudah Ready/);
    await siap.waitFor({ timeout: 20000 });
    await siap.tap();
    await kartu(TUNIK).or(kartu(SCARF)).first().waitFor();
  });
  // ---- Halaman Buat Tagihan + Kirim / Request Kirim ----
  const barisItem = (produk, ujung = 'last') => page.locator('div.rounded-xl:visible').filter({ has: page.getByLabel(new RegExp(`^Pilih ${produk}`)) })[ujung]();
  const lanjut = () => tombol('Lanjut').last();
  const keAlamat = () => muat(async () => { await page.getByText('Alamat Tersimpan').first().waitFor({ timeout: 20000 }); await page.getByText('Pilih ekspedisi', { exact: true }).waitFor({ timeout: 20000 }); await tombolTeks(/^J&T · EZ/).waitFor({ timeout: 25000 }).catch(() => {}); await page.evaluate(() => scrollTo(0, 0)); }, { ekor: 0.1 });
  const keKonfirmasi = () => muat(async () => { await page.getByText('Hitungan akhir').first().waitFor({ timeout: 25000 }); await page.evaluate(() => scrollTo(0, 0)); }, { ekor: 0.1 });
  const pilihAlamat = async (nama, v, v2) => {
    const ganti = page.getByRole('button', { name: /^Ganti Alamat/ }).first();
    await ketuk(ganti, 'Ganti Alamat', v, G);
    const baris = page.getByRole('button', { name: new RegExp(`^${nama}`) }).last();
    await muat(() => baris.waitFor(), { ekor: 0.1, reda: 350 });
    await ketuk(baris, nama, v2, G);
    await muat(() => jeda(1200), { ekor: 0.15 });
  };
  /** Tombol yang menyimpan: gladi hanya menyorotnya lalu selesai. */
  async function simpanAkhir(el, label, v) {
    if (GLADI) { await sorot(el, label, v, Math.max(akhir, v + 1), G); throw SELESAI; }
    await ketuk(el, label, v, G);
  }

  let gagal;
  try {
    if (BAGIAN === 1 && arg('sinta')) {
      await buka(URL_TOKO); // gladi paket kedua saja
      await bagianSinta({ lewati: true });
    } else if (BAGIAN === 1) {
      await buka(URL_TOKO);
      await kalimat(1);
      await kalimat(2);
      await ketuk(page.locator('nav a:visible, nav button:visible').filter({ hasText: /^Keep/ }).last(), 'Keep', pada('kita', 0), G);
      await bukaKeep();
      await kalimat(3);
      await sorot(kartu(HOMEDRESS), 'Homedress', pada('homedress', -0.4), pada('homedress', 0.7), { tepi: 0 });
      await sorot(varian(TUNIK, 'Army / XL'), 'Tunik army', pada('tunik', 0.1), akhir, { tepi: 8 });
      await kalimat(4);
      await sorot(kartu(HOMEDRESS), 'Homedress untuk rumah', pada('homedress', 0), akhir, { tepi: 0 });
      await kalimat(5);
      await sorot(varian(TUNIK, 'Army / XL'), 'Tunik army untuk Bu Sinta', pada('tunik', -0.2), akhir, { tepi: 8 });
      await kalimat(6);
      await sorot(kartu(SCARF), 'Scarf lunas', pada('scarf', -0.4), akhir, { tepi: 0 });
      await kalimat(7);
      await sorot(kartu(LEGGING), 'Legging PO', pada('legging', -0.4), akhir, { tepi: 0 });
      await kalimat(8);
      await sorot(kartu(LEGGING), 'Legging baru datang dua', pada('datang', -0.4), akhir, { ...G, tepi: 0 });
      await kalimat(9);

      await kalimat(10);
      await ketuk(centangProduk(HOMEDRESS), 'Centang homedress', pada('homedress', -0.4));
      await ketuk(centangProduk(LEGGING), 'Centang legging', pada('legging', 0.1));
      await ketuk(centangProduk(SCARF), 'Centang scarf', pada('scarf', 0.35));
      await kalimat(11);
      await sorot(varian(TUNIK, 'Army / XL'), 'Tunik army tidak dicentang', pada('armi', 0), akhir, { tepi: 8 });
      await kalimat(12);
      await ketuk(tombolTeks(/^Buat Tagihan \+ Kirim Barang/), 'Buat Tagihan + Kirim Barang', pada('barang', 0), G);
      await muat(async () => { await barisItem(HOMEDRESS).waitFor({ timeout: 25000 }); await naikkan(barisItem(HOMEDRESS), 170); });

      await kalimat(13);
      await ketuk(page.getByRole('button', { name: new RegExp(`^Kurangi qty ${HOMEDRESS}`) }).first(), 'Tanda kurang', pada('kurang', 0), G);
      qtySebagian = { ke: 0, qty: 2 }; // homedress = baris pertama
      await kalimat(14);
      await sorot(barisItem(HOMEDRESS), 'Homedress jadi dua', mulai + 0.3, akhir, { ...G, tepi: 0 });
      await kalimat(15);
      await sorot(barisItem(LEGGING), 'Legging dua', pada('leggingnya', 0), akhir, { tepi: 0 });
      await kalimat(16);
      await sorot([barisItem(SCARF, 'first'), barisItem(SCARF)], 'Scarf sudah lunas', pada('lunas', -0.4), akhir, { tepi: 0 });
      await kalimat(17);
      await ketuk(lanjut(), 'Lanjut', pada('lanjut', 0), G);
      await keAlamat();
      await kalimat(18);
      await sorot(page.getByText('Jl. Melati No. 12, RT 03/RW 05').first().locator('xpath=ancestor::*[contains(.,"Utama")][1]'), 'Alamat utama', pada('utamamu', -0.2), pada('terpilih', 0.2), { ...G, tepi: 0 });
      await ketuk(tombolTeks(/^J&T · EZ/), 'J&T EZ', pada('i-zi', 0));
      await kalimat(19);
      await ketuk(lanjut(), 'Lanjut', pada('lanjut', 0), G);
      await keKonfirmasi();
      await sorot([page.getByText('Item yang ditagihkan', { exact: true }).first(), page.getByText(/^Ongkir \(J&T EZ\)/).first()], 'Barang dan ongkir', pada('barang', 0), akhir, { ...G, tepi: 6 });
      await kalimat(20);
      await sorot(page.getByText(/^Kredit DP/).first().locator('xpath=..'), 'Kredit DP', pada('kredit', 0), akhir, { tepi: 5 });
      await kalimat(21);
      await simpanAkhir(tombol('Buat Tagihan + Kirim').last(), 'Buat Tagihan + Kirim', pada('kirim', 0));
      await muat(async () => { await tombolTeks(/Kembali ke pesanan/).waitFor({ timeout: 60000 }); await page.evaluate(() => scrollTo(0, 0)); }, { ekor: 0.1 });
      await sampai(akhir + 0.4);
      await bagianSinta();
    } else if (BAGIAN === 2) {
      await bukaKeep();
      await kalimat(33);
      await sorot(varian(TUNIK, 'Baby Blue / L'), 'Tunik biru', pada('lima', -0.2), akhir, { tepi: 8 });
      await kalimat(34);
      await sorot(varian(TUNIK, 'Baby Blue / L').getByText(/lunas/i).first(), 'Sudah lunas', pada('lunas', -0.3), akhir, { ...G, tepi: 5 });
      await kalimat(35);
      await ketuk(centangVarian(TUNIK, 'Baby Blue / L'), 'Centang tunik biru', pada('tuniknya', 0), G);
      await ketuk(tombolTeks(/^Request Kirim/), 'Request Kirim', pada('kirim', 0), G);
      await muat(async () => { await barisItem(TUNIK).waitFor({ timeout: 25000 }); });
      await ketuk(lanjut(), 'Lanjut', pada('lanjut', 0), G);
      await keAlamat();
      await kalimat(36);
      await pilihAlamat('Bu Wati', pada('alamatnya', 0), pada('wati', 0));
      await dropship('dropship');
      await kalimat(37);
      const resi = tombolTeks(/^Punya Resi Sendiri/);
      await sampai(mulai + 0.3);
      await gulirKe(resi);
      await kalimat(38);
      await ketuk(resi, 'Punya Resi Sendiri', pada('sendiri', 0), G);
      const kurir = tombolTeks(/^Pilih \/ ketik nama kurir/), no = page.getByLabel('Nomor resi', { exact: true });
      await muat(async () => { await no.waitFor(); await naikkan(kurir, 210); }, { ekor: 0.15 });
      await kalimat(39);
      await ketuk(kurir, 'Nama kurir', pada('pilih', -0.1), G);
      const pilihan = page.getByRole('option').filter({ hasText: /^\s*J&T/ }).first();
      await muat(async () => { await pilihan.waitFor(); await pilihan.evaluate((e) => e.scrollIntoView({ block: 'nearest' })); }, { ekor: 0.3, reda: 300 });
      await ketuk(pilihan, 'Pilih J&T', pada('kurirnya', 0.3), G);
      await ketuk(no, 'Nomor resi', pada('resi', 0), G);
      await no.fill(RESI_WATI);
      await kalimat(40);
      await ketuk(tombol('Sudah saya bayar'), 'Sudah saya bayar', pada('bayar', 0));
      await kalimat(41);
      await ketuk(lanjut(), 'Lanjut', pada('lanjut', 0), G);
      await keKonfirmasi();
      await simpanAkhir(tombol('Kirim Request').last(), 'Kirim Request', pada('rikwes', 0));
      await muat(async () => { await tombolTeks(/Lihat status pengiriman/).waitFor({ timeout: 60000 }); await page.evaluate(() => scrollTo(0, 0)); }, { ekor: 0.1 });
      await sampai(akhir + 0.4);
    } else if (BAGIAN === 3) {
      const atur = tombolTeks(/Atur Kirim Langsung/);
      const kartuTas = () => atur.locator('xpath=ancestor::article[1]');
      await buka(`${URL_TOKO}/tagihan`, async () => { await atur.waitFor({ timeout: 25000 }); await naikkan(kartuTas(), 230); });
      await kalimat(42);
      await sorot(kartuTas(), 'Tagihan tas', pada('tagihan', -0.3), akhir, { ...G, tepi: 0 });
      await kalimat(43);
      await kalimat(44);
      await kalimat(45);
      await ketuk(atur, 'Atur Kirim Langsung', pada('langsung', 0), G);
      const modal = page.locator('div.fixed:visible').filter({ hasText: 'Alamat Pengiriman' }).last();
      await muat(async () => { await modal.waitFor(); await modal.getByText(/^J&T/).first().waitFor({ timeout: 20000 }).catch(() => {}); }, { ekor: 0.15 });
      await kalimat(46);
      const ganti = modal.getByRole('button', { name: /^Ganti Alamat/ }).first();
      await ketuk(ganti, 'Ganti Alamat', pada('pilih', 0));
      const dewi = page.getByRole('button', { name: /^Mbak Dewi/ }).last();
      await muat(() => dewi.waitFor(), { ekor: 0.1, reda: 350 });
      await ketuk(dewi, 'Mbak Dewi', pada('dewi', 0), G);
      const cek = modal.locator('label').filter({ hasText: 'Kirim sebagai dropship' }).locator('input');
      await muat(async () => { await jeda(800); await gulirKe(cek); }, { ekor: 0.1 });
      await ketuk(cek, 'Kirim sebagai dropship', pada('dropship', 0), { ...G, bingkai: cek.locator('xpath=..') });
      const nama = modal.getByPlaceholder('Nama pengirim *'), hp = modal.getByPlaceholder('Nomor HP pengirim *');
      await muat(async () => { await nama.fill(PENGIRIM.nama); await hp.fill(PENGIRIM.hp); }, { ekor: 0.15, reda: 300 });
      const jt = modal.locator('button:visible').filter({ hasText: /^J&T · EZ/ }).first();
      await muat(async () => { await jt.waitFor({ timeout: 25000 }); }, { ekor: 0.1 });
      await kalimat(47);
      await ketuk(jt, 'J&T EZ', pada('kurirnya', 0));
      const ongkir = modal.getByText('Ongkir ditambahkan ke tagihan ini').locator('xpath=..');
      await muat(() => ongkir.waitFor(), { ekor: 0.15, reda: 300 });
      await sorot(ongkir, 'Ongkir ditambahkan', pada('ongkirnya', 0), akhir, { tepi: 3 });
      await kalimat(48);
      const simpan = modal.getByRole('button', { name: /^Simpan/ }).last();
      await sampai(mulai + 0.1);
      await gulirKe(simpan);
      await simpanAkhir(simpan, 'Simpan', pada('simpan', 0));
      await muat(async () => { await modal.waitFor({ state: 'hidden', timeout: 40000 }); await jeda(1500); }, { ekor: 0.15 });
      const tersimpan = page.locator('article:visible').filter({ hasText: /Dewi/ }).first();
      await sorot(tersimpan, 'Kiriman tas tersimpan', pada('tagihannya', 0), akhir, { tepi: 0 });
      await kalimat(49);
      await sampai(akhir + 0.3);
    } else if (BAGIAN === 4) {
      const kartuTagihan = page.locator('article:visible').filter({ hasText: /ongkir termasuk tagihan/ });
      const semua = tombolTeks(/Bayar Semua/);
      await buka(`${URL_TOKO}/tagihan`, () => semua.waitFor({ timeout: 25000 }));
      console.log('tombol:', await semua.innerText(), '| kartu', await kartuTagihan.count());
      await kalimat(50);
      for (const [i, w] of ['rumah', 'sinta', 'dewi'].entries()) {
        const s = pada(w, -0.3), e = i < 2 ? pada(w, 0.45) : akhir;
        await sorot(kartuTagihan.nth(i), `Tagihan ${i + 1}`, s, e, { tepi: 0 });
      }
      await kalimat(51);
      await sampai(mulai + 0.3);
      await page.evaluate(() => scrollTo({ top: 0, behavior: 'smooth' }));
      await kalimat(52);
      await ketuk(semua, 'Bayar Semua', pada('semua', 0), G);
      const pilih = page.locator('select:visible').first();
      await muat(async () => { await page.waitForURL((u) => u.pathname.startsWith('/orders/pay'), { timeout: 25000 }); await pilih.waitFor({ timeout: 25000 }); await page.evaluate(() => scrollTo(0, 0)); }, { ekor: 0.1 });
      await kalimat(53);
      const total = page.getByText('Sisa tagihan', { exact: true }).first().locator('xpath=..');
      await sorot(total, 'Total tiga tagihan', pada('totalnya', 0), akhir, { tepi: 5 });
      await kalimat(54);
      await ketuk(pilih, 'Pilih rekening', pada('rekening', 0));
      const bca = await pilih.locator('option').evaluateAll((o) => o.find((x) => /BCA/.test(x.textContent))?.value);
      await muat(async () => { await pilih.selectOption(bca); await jeda(2500); }, { ekor: 0.1 });
      const teks = await page.innerText('body');
      console.log(teks.slice(teks.indexOf('Metode'), teks.indexOf('Metode') + 900).replace(/\n+/g, ' | '));
      const tepat = page.getByText(/transfer tepat|Nominal transfer/i).first().locator('xpath=ancestor::*[contains(.,"Rp")][1]');
      const nominal = (await tepat.innerText()).match(/Rp\s?[\d.]+/)[0];
      console.log('nominal:', nominal);
      await sorot(tepat, 'Nominal transfer', pada('nominal', -0.3), akhir, { tepi: 3 });
      await kalimat(55);
      await sorot(page.getByText('Kode unik', { exact: true }).first().locator('xpath=..'), 'Kode unik', pada('kode', -0.2), akhir, { ...G, tepi: 5 });
      await kalimat(56);
      const unggah = page.getByRole('button', { name: /Pilih foto \/ file bukti transfer/ }).first();
      await muat(async () => { await lapis(bukti(nominal)); await jeda(300); await page.screenshot({ path: BUKTI }); await lapis(null); await gulirKe(unggah); }, { ekor: 0, reda: 100 });
      const [pemilih] = await Promise.all([page.waitForEvent('filechooser'), ketuk(unggah, 'Pilih foto bukti transfer', pada('unggah', 0.1), G)]);
      await lapis(galeri(fs.readFileSync(BUKTI).toString('base64')));
      await ketuk(page.locator('#foto1'), 'Foto bukti transfer', pada('buktinya', 0.1), G);
      const sudah = tombol('Saya Sudah Transfer');
      await muat(async () => { await pemilih.setFiles(BUKTI); await jeda(1500); await lapis(null); await gulirKe(sudah); }, { ekor: 0.1 });
      await simpanAkhir(sudah, 'Saya Sudah Transfer', pada('transfer', 0));
      await muat(async () => { await page.getByText('Menunggu Verifikasi', { exact: true }).waitFor({ timeout: 60000 }); await gulirKe(page.getByText('Menunggu Verifikasi', { exact: true })); }, { ekor: 0.15 });
      await sampai(akhir + 0.4);
    } else if (BAGIAN === 5) {
      await buka(`${URL_TOKO}/tagihan`, async () => { const t = tombolTeks(/^Sudah Lunas/); await t.waitFor({ timeout: 25000 }); await t.tap(); await jeda(2000); });
      await kalimat(57);
      const lunas = page.locator('article:visible');
      await gulirCepat(lunas.nth(1));
      await sorot([lunas.nth(0), lunas.nth(2)], 'Tiga tagihan lunas', pada('tiga', -0.2), akhir, { ...G, tepi: 0 });
      await kalimat(58);
      await ketuk(page.locator('nav a:visible, nav button:visible').filter({ hasText: /^Keep/ }).last(), 'Keep', pada('kip', 0), G);
      const pengiriman = tombolTeks(/^Pengiriman/);
      await muat(async () => { await page.waitForURL((u) => u.pathname === '/orders', { timeout: 25000 }); await pengiriman.waitFor({ timeout: 25000 }); await page.locator('article:visible').first().waitFor({ timeout: 15000 }).catch(() => {}); await jeda(800); }, { ekor: 0.1 });
      await ketuk(pengiriman, 'Pengiriman', pada('pengiriman', 0), G);
      const paket = (n) => page.locator('article:visible').filter({ hasText: n }).first();
      await muat(async () => { const d = tombolTeks(/^Dikirim/); await d.waitFor({ timeout: 20000 }); await d.tap(); await page.locator('article:visible').first().waitFor({ timeout: 20000 }); }, { ekor: 0.1 });
      console.log((await page.innerText('main')).replace(/\n+/g, ' | ').slice(0, 1800));
      await kalimat(59);
      // Kotak di baris penerima, layar digulir di sela kata (0,35 dtk) supaya kotak tidak diukur saat masih bergerak.
      const penerima = (n) => paket(n).getByText(new RegExp(`^${n}`)).last().locator('xpath=ancestor-or-self::*[contains(.,"Jl.")][1]');
      const P = { gulir: false, tepi: 3 };
      await sorot(penerima('Rima'), 'Paket Rima', pada('rumahmu', -0.35), pada('rumahmu', 0.4), P);
      await gulirCepat(penerima('Sinta'));
      await sorot(penerima('Sinta'), 'Paket Bu Sinta', pada('sinta', -0.1), pada('sinta', 0.62), P);
      await gulirCepat(penerima('Dewi'), 0.36);
      await sorot(penerima('Wati'), 'Paket Bu Wati', pada('wati', -0.05), pada('wati', 0.62), P);
      await sorot(penerima('Dewi'), 'Paket Mbak Dewi', pada('mbak', -0.05), akhir, P);
      await kalimat(60);
      await sorot(paket('Dewi').getByText(/^J[A-Z]\d{8,}/).first().locator('xpath=..'), 'Nomor resi', pada('resi', -0.4), akhir, { ...P, tepi: 5 });
      await kalimat(61);
      await sampai(akhir);
      await buka(`${URL_TOKO}/orders`, async () => { await tombolTeks(/^(Belum|Sudah) Ready/).waitFor({ timeout: 20000 }); await tombolTeks(/^Belum Ready/).tap(); await kartu(LEGGING).waitFor({ timeout: 15000 }); });
      await kalimat(62);
      await sorot(kartu(LEGGING), 'Sisa legging PO', pada('legging', -0.2), akhir, { tepi: 0 });
      await kalimat(63);
      await sampai(akhir);
      await buka(URL_TOKO);
      await kalimat(64);
      await sampai(akhir + 0.8);
    } else throw new Error(`Bagian ${BAGIAN} tidak ada`);

    async function dropship(kataKunci) {
      const cek = page.getByText('Kirim sebagai dropship', { exact: true }).first();
      const kotakCek = cek.locator('xpath=ancestor::*[.//input[@type="checkbox"]][1]').locator('input[type=checkbox]').first();
      await ketuk(kotakCek, 'Kirim sebagai dropship', pada(kataKunci, 0), { bingkai: kotakCek });
      const nama = page.getByLabel('Nama pengirim dropship'), hp = page.getByLabel('Nomor HP pengirim dropship');
      await muat(async () => { await nama.waitFor(); if (nomor !== 29) { await nama.fill(PENGIRIM.nama); await hp.fill(PENGIRIM.hp); } }, { ekor: 0.15, reda: 300 });
      return { nama, hp };
    }
    /** Paket kedua direkam menyambung di bagian 1, karena layar berhasilnya hilang bila halaman dibuka ulang. */
    async function bagianSinta({ lewati = false } = {}) {
      qtySebagian = null; // paket ini menagih semua pcs yang tersisa
      if (!lewati) {
        await kalimat(22);
        await kalimat(23);
        await ketuk(tombolTeks(/Kembali ke pesanan/), 'Kembali ke pesanan', pada('pesanan', 0), G);
      }
      await bukaKeep();
      await kalimat(24);
      await ketuk(centangProduk(HOMEDRESS), 'Centang homedress', pada('homedress', -0.4));
      await ketuk(centangVarian(TUNIK, 'Army / XL'), 'Centang tunik army', pada('tunik', 0));
      await kalimat(25);
      await ketuk(tombolTeks(/^Buat Tagihan \+ Kirim Barang/), 'Buat Tagihan + Kirim Barang', pada('barang', 0), G);
      await muat(async () => { await barisItem(HOMEDRESS).waitFor({ timeout: 25000 }); await naikkan(barisItem(HOMEDRESS), 170); });
      await kalimat(26);
      await sorot(barisItem(HOMEDRESS), 'Homedress tinggal satu', pada('homedress', -0.2), akhir, { ...G, tepi: 0 });
      await kalimat(27);
      await ketuk(lanjut(), 'Lanjut', pada('lanjut', 0), G);
      await keAlamat();
      await kalimat(28);
      await pilihAlamat('Bu Sinta', pada('alamat', 0), pada('sinta', 0));
      await kalimat(29);
      const { nama, hp } = await dropship('dropship');
      await kalimat(30);
      await ketuk(nama, 'Nama toko', pada('toko', -0.2), G);
      await nama.fill('');
      await ketik(nama, PENGIRIM.nama, 25);
      await ketuk(hp, 'Nomor HP', pada('nomor', 0.2), G);
      await hp.fill('');
      await ketik(hp, PENGIRIM.hp, 25);
      await hp.evaluate((e) => e.blur());
      await kalimat(31);
      await ketuk(tombolTeks(/^J&T · EZ/), 'J&T EZ', pada('kurirnya', 0));
      await sorot(page.getByRole('button', { name: /^Ganti Alamat/ }).first().locator('xpath=preceding-sibling::*[1]'), 'Alamat Bu Sinta', pada('alamatnya', 0), pada('sinta', 0.2), { tepi: 0 });
      await ketuk(lanjut(), 'Lanjut', pada('lanjut', 0), G);
      await keKonfirmasi();
      await kalimat(32);
      await simpanAkhir(tombol('Buat Tagihan + Kirim').last(), 'Buat Tagihan + Kirim', pada('kirim', 0));
      await muat(async () => { await tombolTeks(/Kembali ke pesanan/).waitFor({ timeout: 60000 }); await page.evaluate(() => scrollTo(0, 0)); }, { ekor: 0.1 });
      await sampai(akhir + 0.4);
    }
    await sampai(akhir);
    data.akhirVideo = jam();
  } catch (e) {
    if (e === SELESAI) data.akhirVideo = jam(); // gladi
    else gagal = e;
    await page.screenshot({ path: path.join(os.tmpdir(), `kelolify-video-T13-gagal-b${BAGIAN}.png`) }).catch(() => {});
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
  const daftar = path.join(os.tmpdir(), 'T13-gabung.txt');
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
function gaya() {
  return `<style>#lapis{position:fixed;inset:0;z-index:2147483647;font:16px/1.42 Inter,"Noto Sans",sans-serif;color:#222126;background:#EEF0F6;display:flex;flex-direction:column}#lapis *{box-sizing:border-box;margin:0;-webkit-tap-highlight-color:transparent}
  #lapis header{background:#fff;padding:14px 14px 12px;display:flex;align-items:center;gap:12px;border-bottom:1px solid #DDE0EA;flex:none}#lapis header b{font-size:17px;display:block}#lapis small{color:#6A6A75;font-size:12.5px}
  #lapis b,#lapis h2{font-weight:700}
  #lapis .av{width:40px;height:40px;border-radius:50%;background:#D7DAF0;color:#27228F;font-weight:700;display:grid;place-items:center;flex:none}
  #lapis .kertas{background:#fff;border:1px solid #DDE0EA;border-radius:10px;margin:90px 18px 0;padding:22px 20px}#lapis .kertas p{color:#6A6A75;font-size:14px;margin-top:16px}#lapis .kertas b{font-size:19px;display:block}
  #lapis .kertas h2{font-size:24px;line-height:1.25;color:#27228F;text-align:center}#lapis .aksi{margin:22px 18px 0;height:52px;border:0;border-radius:12px;background:#27228F;color:#fff;font:700 17px Inter,sans-serif}
  #lapis .kilat{position:absolute;inset:0;background:#fff;animation:kilat .45s ease-out forwards}@keyframes kilat{to{opacity:0}}
  #lapis .kisi{display:grid;grid-template-columns:repeat(3,1fr);gap:4px;padding:4px}#lapis .kisi>*{aspect-ratio:3/4;width:100%;height:auto;object-fit:cover;background:#D7DAF0;border:0;padding:0;display:block}#lapis .kisi>:nth-child(3n){background:#E3E6F3}#lapis .kisi>:nth-child(4n){background:#C9CEEA}</style>`;
}
const bukti = (nominal) => `${gaya()}<header><div><b>m-Banking</b><small>Bukti transfer</small></div></header><div class="kertas"><h2>CONTOH<br>bukti transfer</h2><p>Tujuan</p><b>BCA a.n. Toko Contoh</b><p>Nominal</p><b>${nominal}</b><p>Status</p><b>Berhasil</b><p style="text-align:center;margin-top:26px;font-size:13px">Gambar ilustrasi untuk video tutorial</p></div>`;
const galeri = (b64) => `${gaya()}<header><div><b>Pilih foto</b><small>Terbaru</small></div></header><div class="kisi" style="margin-top:70px"><img id="foto1" src="data:image/png;base64,${b64}">${'<span></span>'.repeat(8)}</div>`;
