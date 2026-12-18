'use strict';
/**
 * Rekaman episode T01 "Order PO pertama sampai tagihan DP" (skill `ui-demo`, catatan lokal Kelolify).
 * Tiga bagian; di antara bagian 2 dan 3 admin toko contoh menutup PO (tidak direkam):
 *
 *   RIMA_HP=… RIMA_PASS=… node scripts/rekam/01-order-po-pertama.cjs --bagian=1 [--rehearse]
 *   node scripts/rekam/01-order-po-pertama.cjs --bagian=2
 *   (admin menutup PO Sarimbit Ayu Lestari Batch 2 lewat layar admin)
 *   node scripts/rekam/01-order-po-pertama.cjs --bagian=3
 *   node scripts/rekam/01-order-po-pertama.cjs --gabung
 *
 * Bagian 1: beranda → masuk → Pre-Order → produk → variasi → catatan → keranjang → Keep Produk.
 *   `--rehearse` berhenti SEBELUM Keep Produk (Keep membuat pesanan sungguhan).
 * Bagian 2: Keep → Edit Pesanan → tambah Koko Kids → Simpan (bisa diulang tanpa pesanan baru).
 * Bagian 3: Keep (PO ditutup) → Tagihan → Tagihan DP → rincian → Download Detail Tagihan (PDF).
 * Gabung: public/rekaman/01-order-po-pertama.mp4 + .json (waktu digeser per bagian).
 *
 * Akun pembeli demo dari env, TIDAK PERNAH ditulis ke berkas. Nomor HP diburamkan di layar (CSS +
 * pemindai teks). Sesi login bagian 1 disimpan di direktori temp OS (bukan public/, yang ikut dibundel).
 * JSON = DataRekaman + `tanda` (detik tiap kalimat narasi boleh mulai) untuk merapikan waktu naskah.
 */
const { chromium } = require('playwright');
const { execFileSync } = require('child_process');
const fs = require('fs');
const os = require('os');
const path = require('path');

const URL_TOKO = 'https://contoh.kelolify.com';
const NAMA = '01-order-po-pertama';
const PRODUK = '/product/sarimbit-ayu-lestari-batch-2';
const KELUAR = path.join(__dirname, '..', '..', 'public', 'rekaman');
const SESI = path.join(os.tmpdir(), 'kelolify-video-T01-sesi.json');
const arg = (n) => process.argv.find((a) => a.startsWith(`--${n}`));
const REHEARSE = !!arg('rehearse');
const BAGIAN_ARG = (arg('bagian') || '--bagian=1').split('=')[1];
// --bagian=login: rekam ulang potongan login s.d. klik produk saja (disambung ke rekaman lama, tanpa Keep).
const LOGIN = BAGIAN_ARG === 'login';
const BAGIAN = LOGIN ? 1 : Number(BAGIAN_ARG);
const VIEW = { width: 390, height: 844 };
/**
 * Bagian rekaman yang dibuang di dalam satu bagian (detik bagian itu): layar "Memuat…" sesudah Masuk.
 * Awal bagian 2 dan 3 (memuat halaman Keep) dibuang otomatis sampai 1,2 dtk sebelum peristiwa pertama.
 */
const BUANG = { 1: [[32.4, 35.0]] };
const NAV_BAWAH = 72; // tinggi menu bawah (px CSS): elemen digulir ke tengah area di atasnya

// Teks bernomor HP di halaman (mis. Akun Saya) diburamkan; kolom masuk tidak (pemilik 18 Des).
const BURAM = `
  (() => {
    // Pemilik 18 Des: saat login nomor WhatsApp dan password TIDAK diburamkan (password tetap titik-titik).
    const css = '';
    const pasang = () => { if (!document.getElementById('buram-hp')) { const s = document.createElement('style'); s.id = 'buram-hp'; s.textContent = css; (document.head||document.documentElement).appendChild(s); } };
    const pola = /(\\+?62|0)8\\d[\\d\\s-]{6,}/;
    const pindai = () => {
      pasang();
      const w = document.createTreeWalker(document.body || document.documentElement, NodeFilter.SHOW_TEXT);
      let n; while ((n = w.nextNode())) { if (pola.test(n.textContent) && n.parentElement) n.parentElement.style.filter = 'blur(7px)'; }
    };
    setInterval(pindai, 150);
    document.addEventListener('DOMContentLoaded', pindai);
  })();`;

(async () => {
  if (arg('gabung')) return gabung();
  if (BAGIAN === 1 && (!process.env.RIMA_HP || !process.env.RIMA_PASS)) throw new Error('Isi env RIMA_HP dan RIMA_PASS');
  if (BAGIAN > 1 && !fs.existsSync(SESI)) throw new Error('Sesi bagian 1 belum ada. Rekam bagian 1 dulu.');
  fs.mkdirSync(KELUAR, { recursive: true });
  const browser = await chromium.launch({ args: ['--force-device-scale-factor=2'] });
  const context = await browser.newContext({
    viewport: VIEW, deviceScaleFactor: 2, isMobile: true, hasTouch: true,
    ...(BAGIAN > 1 ? { storageState: SESI } : {}),
    ...(REHEARSE ? {} : { recordVideo: { dir: KELUAR, size: { width: 780, height: 1688 } } }),
  });
  await context.addInitScript(BURAM);
  const page = await context.newPage();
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
  /** Kartu Keep produk episode ini; pindah ke sub Belum Ready bila belum tampil. */
  async function kartuKeep() {
    const kartu = page.locator('article').filter({ hasText: 'Sarimbit Ayu Lestari Batch 2' }).first();
    if (!(await kartu.isVisible().catch(() => false))) {
      await ketuk(page.getByRole('button', { name: /^Belum Ready/ }).first(), 'Belum Ready', { gulir: false, tunggu: 1500 });
    }
    await kartu.waitFor({ state: 'visible', timeout: 15000 });
    return kartu;
  }

  try {
    if (BAGIAN === 1) {
      await page.goto(URL_TOKO, { waitUntil: 'networkidle' });
      await jeda(1200);
      await kalimat('Baru pertama ikut PO? Yuk ikuti langkahnya, dari masuk akun sampai tagihan DP.');

      langkah('Masuk ke akunmu');
      await kalimat('Buka website toko, klik Akun Saya.', false);
      await ketuk(page.locator('a:visible').filter({ hasText: /^Akun Saya$/ }).last(), 'Akun Saya', { gulir: false, tunggu: 2200 });
      await kalimat('Isi nomor WhatsApp dan password, lalu klik Masuk.', false);
      const hp = page.getByPlaceholder('08xx... atau email@kamu.com');
      await hp.waitFor({ state: 'visible', timeout: 20000 });
      await jeda(800);
      await ketuk(hp, 'Nomor WhatsApp atau email', { gulir: false, tunggu: 300 });
      await page.keyboard.type(process.env.RIMA_HP, { delay: 70 });
      await jeda(400);
      await ketuk(page.getByPlaceholder('Password'), 'Password', { gulir: false, tunggu: 300 });
      await page.keyboard.type(process.env.RIMA_PASS, { delay: 70 });
      await jeda(500);
      await ketuk(tombol('Masuk').last(), 'Masuk', { gulir: false, tunggu: 3500 });
      await page.waitForURL((u) => !u.pathname.startsWith('/login'), { timeout: 20000 });
      await page.waitForLoadState('networkidle');
      await context.storageState({ path: SESI });

      if (REHEARSE) console.log('  sesudah masuk', page.url());
      langkah('Pilih produk PO');
      await kalimat('Buka tab Pre-Order, lalu klik produk yang mau kamu order.', false);
      if (new URL(page.url()).pathname !== '/') {
        await ketuk(page.locator('a[href="/"]:visible').filter({ hasText: /^Beranda$/ }).last(), 'Beranda', { gulir: false, tunggu: 2000 });
        await page.waitForLoadState('networkidle');
      }
      await ketuk(page.getByRole('button', { name: /^Pre-Order/ }).first(), 'Pre-Order', { gulir: false, tunggu: 1800 });
      // Mode login berhenti di sini: PO produk episode 1 sudah ditutup, kartunya tak tampil lagi.
      if (LOGIN) { await jeda(1500); return; }
      await ketuk(page.locator(`a[href="${PRODUK}"]:visible`).last(), 'Sarimbit Ayu Lestari Batch 2', { tunggu: 3000 });
      await page.waitForLoadState('networkidle');

      langkah('Cek tanggal tutup PO dan DP');
      await kalimat('Cek dulu tanggal tutup PO dan perkiraan barang ready.', false);
      const tutup = page.getByText('Tutup PO', { exact: true }).first().locator('xpath=..');
      const estimasi = page.getByText('Estimasi', { exact: true }).first().locator('xpath=..');
      await sorot([tutup, estimasi], 'Tutup PO & Estimasi', 2.6);
      await kalimat('DP Rp30.000 per pcs baru ditagih setelah PO ditutup.', false);
      await sorot(page.getByText(/DP Rp\s?30\.000/).first(), 'DP Rp 30.000/pcs', 3);

      langkah('Kenali harga khususmu');
      await kalimat('Harga yang tertera ini harga khusus untukmu.', false);
      await sorot(page.getByText(/^Rp\s?356\.150$/).first(), 'Harga khusus', 2.4);
      await kalimat('Harga coret adalah harga normal sebelum diskon.', false);
      await sorot(page.getByText(/^Rp\s?419\.000$/).first(), 'Harga coret', 2.6, { gulir: false });

      langkah('Pilih warna, style, ukuran');
      await kalimat('Pilih warna, style, dan ukuran, lalu klik Tambah ke Keranjang.', false);
      await ketuk(tombol('Royal Black'), 'Royal Black', { tunggu: 700 });
      await ketuk(tombol('Dress Mom Glamour'), 'Dress Mom Glamour', { tunggu: 700, gulir: false });
      await ketuk(tombol('M'), 'M', { tunggu: 700 });
      await ketuk(page.getByRole('button', { name: /Tambah ke Keranjang/ }), 'Tambah ke Keranjang', { tunggu: 1800 });
      await kalimat('Boleh beberapa variasi sekaligus.', false);
      await ketuk(tombol('Koko Kids Pendek'), 'Koko Kids Pendek', { tunggu: 700 });
      await ketuk(tombol('M'), 'M', { tunggu: 700 });
      await ketuk(page.getByRole('button', { name: /Tambah ke Keranjang/ }), 'Tambah ke Keranjang', { tunggu: 1800 });

      langkah('Tulis catatan per variasi');
      await kalimat('Ada titipan? Tulis catatan di variasinya, misalnya nama pemesannya.', false);
      const catatan = page.getByPlaceholder('Catatan (Opsional, maks 20)').nth(1);
      await ketuk(catatan, 'Catatan Koko Kids Pendek', { tunggu: 400, zoom: 1.5 });
      await page.keyboard.type('Tika (tetangga)', { delay: 110 });
      await page.evaluate(() => document.activeElement && document.activeElement.blur());
      await jeda(2200);

      langkah('Keranjang belum pesanan');
      await kalimat('Ingat, barang di keranjang belum terpesan.', false);
      await ketuk(page.locator('button[aria-label="Lihat keranjang"]:visible').first(), 'Keranjang', { gulir: false, tunggu: 1500, diam: true });
      await kalimat('Kalau berhenti di sini, PO bisa keburu tutup dan orderan kamu belum masuk.', false);
      await sorot(page.locator('text="Keranjang" >> visible=true').first().locator('xpath=..'), 'Keranjang', 4.5, { zoom: 1.15 });

      if (REHEARSE) {
        console.log('Rehearse berhenti sebelum Keep Produk (Keep membuat pesanan sungguhan).');
        console.log('Langkah', data.langkah.map((l) => `${l.nomor} ${l.judul} ${l.mulai.toFixed(1)}`).join(' | '));
        return;
      }
      langkah('Klik Keep Produk');
      await kalimat('Klik Keep Produk.', false);
      await ketuk(tombol('Keep Produk'), 'Keep Produk', { tunggu: 1000 });
      await page.waitForURL((u) => u.pathname.startsWith('/orders'), { timeout: 30000 });
      await page.waitForLoadState('networkidle');
      await jeda(1500);
      await kalimat('Pesananmu tercatat dan tersimpan di halaman Keep.');
      await context.storageState({ path: SESI });
    } else if (BAGIAN === 2) {
      // Terpisah dari bagian 1 supaya kegagalan di sini bisa direkam ulang tanpa membuat pesanan baru.
      await page.goto(`${URL_TOKO}/orders`, { waitUntil: 'networkidle' });
      await jeda(1200);
      langkah('Ubah selama PO masih buka');
      const kartu = await kartuKeep();
      await kalimat('Selama PO masih buka, kamu bisa menambah atau mengurangi pesanan sendiri.', false);
      await ketuk(kartu.getByRole('button', { name: /Edit Pesanan/ }), 'Edit Pesanan', { tunggu: 2000 });
      await ketuk(page.getByRole('button', { name: 'Tambah qty', exact: true }).nth(1), 'Tambah qty Koko Kids Pendek', { tunggu: 1200 });
      // Simpan ada di ujung isi modal: digulir lewat scrollIntoView supaya kotak ketukan tepat.
      await ketuk(tombol('Simpan'), 'Simpan', { tunggu: 1000 });
      await page.getByText(/Menyimpan/).first().waitFor({ state: 'hidden', timeout: 30000 }).catch(() => {});
      await jeda(800);
      // Sesudah disimpan daftar dimuat ulang: tunjukkan lagi kartunya, Koko Kids kini 2 pcs.
      await gulirKe(kartu);
      await jeda(2500);
      await context.storageState({ path: SESI });
    } else {
      await page.goto(`${URL_TOKO}/orders`, { waitUntil: 'networkidle' });
      await jeda(1500);
      langkah('PO ditutup');
      await kalimat('Begitu PO ditutup, pesanan terkunci dan tagihan DP terbit otomatis.', false);
      const kartu = await kartuKeep();
      await sorot(kartu, 'PO ditutup', 2.6, { zoom: 1.15 });
      await sorot(page.locator('a[href="/tagihan"]:visible').last(), 'Tagihan', 1.8, { gulir: false });

      langkah('Cek tagihan DP');
      await kalimat('Buka menu Tagihan.', false);
      await ketuk(page.locator('a[href="/tagihan"]:visible').last(), 'Tagihan', { gulir: false, tunggu: 2500 });
      await page.waitForLoadState('networkidle');
      await ketuk(tombol('Tagihan DP'), 'Tagihan DP', { tunggu: 2000 });
      await kalimat('Ini tagihan DP-mu: tiga pcs, Rp90.000.', false);
      const dp = page.locator('a[href^="/orders/tagihan/"]:visible').filter({ hasText: 'Sarimbit Ayu Lestari' }).first();
      await sorot(dp, 'Tagihan DP', 3.2, { zoom: 1.15 });

      langkah('Simpan rincian tagihan');
      await kalimat('Klik tagihannya untuk melihat rincian, dan unduh PDF-nya kalau perlu.', false);
      await ketuk(dp, 'Tagihan DP Sarimbit Ayu Lestari', { tunggu: 2500 });
      await page.waitForLoadState('networkidle');
      await ketuk(page.getByRole('button', { name: /Download Detail Tagihan/ }), 'Download Detail Tagihan (PDF)', { tunggu: 2500 });
      await kalimat('Ingat tiga hal: cek tanggal tutup PO, klik Keep Produk, dan pantau DP di menu Tagihan.');
      await kalimat('Cara bayarnya ada di video berikutnya.');
    }
    const sisa = bebasPada - detik();
    if (sisa > 0) await jeda(Math.round(sisa * 1000) + 800);
    data.durasi = detik();
  } finally {
    await context.close();
    if (!REHEARSE) {
      const webm = await page.video().path();
      const mp4 = path.join(KELUAR, `${NAMA}-b${LOGIN ? 'login' : BAGIAN}.mp4`);
      execFileSync('ffmpeg', ['-v', 'error', '-y', '-i', webm, '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-r', '30', '-crf', '18', mp4]);
      fs.unlinkSync(webm);
      data.durasi = durasi(mp4);
      fs.writeFileSync(path.join(KELUAR, `${NAMA}-b${LOGIN ? 'login' : BAGIAN}.json`), JSON.stringify(data, null, 2));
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
  for (const n of [1, 2, 3]) {
    const d = JSON.parse(fs.readFileSync(`${b(n)}.json`, 'utf8'));
    const pertama = Math.min(...[...d.langkah.map((x) => x.mulai), ...d.ketukan.map((x) => x.t), ...d.tanda.map((x) => x.t)]);
    const awal = n === 1 ? 0 : Math.max(0, pertama - 1.2);
    // Rentang yang dipakai = [awal, durasi] dikurangi BUANG.
    let rentang = [[awal, d.durasi]];
    for (const [x, y] of BUANG[n] || []) rentang = rentang.flatMap(([a, c]) => (y <= a || x >= c ? [[a, c]] : [[a, x], [y, c]].filter(([p, q]) => q > p)));
    const peta = (t) => {
      let o = offset;
      for (const [a, c] of rentang) { if (t >= a && t <= c) return o + (t - a); o += c - a; }
      return null; // jatuh di bagian yang dibuang
    };
    const pasang = (x, kunci) => { const t = peta(x[kunci]); return t === null ? null : { ...x, [kunci]: t }; };
    data.langkah.push(...d.langkah.map((x) => pasang(x, 'mulai')).filter(Boolean));
    data.ketukan.push(...d.ketukan.map((x) => pasang(x, 't')).filter(Boolean));
    data.tanda.push(...d.tanda.map((x) => pasang(x, 't')).filter(Boolean));
    for (const [a, c] of rentang) { potongan.push([`${b(n)}.mp4`, a, c]); offset += c - a; data.sambungan.push(offset); }
  }
  const mp4 = path.join(KELUAR, `${NAMA}.mp4`);
  const masukan = potongan.flatMap(([f]) => ['-i', f]);
  const filter = potongan.map(([, a, c], i) => `[${i}:v]trim=start=${a.toFixed(3)}:end=${c.toFixed(3)},setpts=PTS-STARTPTS[v${i}]`).join(';')
    + ';' + potongan.map((_, i) => `[v${i}]`).join('') + `concat=n=${potongan.length}:v=1:a=0[v]`;
  execFileSync('ffmpeg', ['-v', 'error', '-y', ...masukan, '-filter_complex', filter, '-map', '[v]', '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-r', '30', '-crf', '18', mp4]);
  data.langkah = data.langkah.map((l, i) => ({ ...l, nomor: i + 1 }));
  data.durasi = durasi(mp4);
  fs.writeFileSync(path.join(KELUAR, `${NAMA}.json`), JSON.stringify(data, null, 2));
  console.log('Tergabung', mp4, data.durasi.toFixed(1), 'dtk; sambungan', data.sambungan.map((x) => x.toFixed(2)).join(', '));
}
