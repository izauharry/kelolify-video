'use strict';
/**
 * Rekaman episode T03 "Barang PO datang? Lunasi dan kirim" (skill `ui-demo`, catatan lokal Kelolify).
 *
 *   ADMIN_EMAIL=… ADMIN_PASS=… node scripts/rekam/03-lunasi-dan-kirim.cjs --bagian=1 [--rehearse]
 *   (admin toko contoh mengecek tagihannya)                       → --bagian=2
 *   (pembayaran di luar kamera: --bayar; admin mengonfirmasi)     → --bagian=3
 *   (admin mengisi resi fiktif)                                   → --bagian=4
 *   node scripts/rekam/03-lunasi-dan-kirim.cjs --gabung
 *
 * Bagian 1: notifikasi Barang Siap → Keep › Sudah Ready → centang 3 produk → Buat Tagihan + Kirim Barang →
 *   atur pcs → Ganti Alamat (Bu Sinta) → dropship → Punya Resi Sendiri (hanya ditunjukkan) → J&T EZ →
 *   catatan → Konfirmasi → Buat Tagihan + Kirim → tagihan terbit. `--rehearse` berhenti SEBELUM tagihan dibuat.
 * Sesi Rima tanpa password: admin membuat tautan "Login sebagai Pelanggan" (API impersonate) di luar kamera;
 * akun admin dari env, tidak pernah ditulis ke berkas. Sesi disimpan di temp OS.
 */
const { chromium } = require('playwright');
const { execFileSync } = require('child_process');
const fs = require('fs');
const os = require('os');
const path = require('path');

const URL_TOKO = 'https://contoh.kelolify.com';
const NAMA = '03-lunasi-dan-kirim';
const RIMA = 'e502ae10-5b8f-4684-be22-f697960fb351'; // pelanggan Rima di toko contoh
const TAGIHAN = '4ccd28e2-c099-4a12-8488-dbf8c0080ba5'; // Tagihan Barang + Ongkir #29571 (terbit di bagian 1)
const BUKTI = path.join(__dirname, 'aset', 'contoh-bukti-transfer.png');
const KELUAR = path.join(__dirname, '..', '..', 'public', 'rekaman');
const SESI = path.join(os.tmpdir(), 'kelolify-video-T03-sesi.json');
const arg = (n) => process.argv.find((a) => a.startsWith(`--${n}`));
const REHEARSE = !!arg('rehearse');
const BAGIAN = Number((arg('bagian') || '--bagian=1').split('=')[1]);
const VIEW = { width: 390, height: 844 };
/**
 * Bagian rekaman yang dibuang di dalam satu bagian (detik bagian itu): layar memuat sesudah ketukan dan layar
 * diam sambil menunggu sorot berikutnya. Kamera, titik klik, dan kotak sorot digambar Remotion dari data,
 * jadi memotong bingkai diam tidak terlihat; `lama` sorot yang terpotong ikut dipendekkan di --gabung.
 * Awal bagian 2–5 dibuang otomatis sampai 1,2 dtk sebelum peristiwa pertama.
 */
/**
 * Video bagian bisa MENDAHULUI jam peristiwa: bingkai pertama rekaman Playwright tiba terlambat, lalu ffmpeg
 * menggeser awal video ke 0. Diukur 18 Des dari selisih gerak gulir/efek ketukan vs waktu tercatat
 * (b1: efek ketukan 0,93 dtk SEBELUM t; b4: 1,1 dtk; b2/b3/b5 ≈ 0). Dikurangkan dari semua waktu di --gabung.
 */
const MENDAHULUI = { 1: 0.95, 4: 1.1 };
/**
 * Bagian 4: tab Keep memuat ±10 dtk dan rekaman Playwright membeku kosong (25,3–35,4 dtk video; ketukan Pengiriman dipin 26,2, kosong dibuang 26,8–35,4; memuat tab Keep 23,8–25,1 juga dibuang); daftar Pengiriman
 * baru tampil sesudah Lihat Detail diketuk (sudah ada kotak "Memuat…"). Rentang kosong dibuang (BUANG), peristiwanya
 * DIPINDAH (detik video bagian), dan di 35,4 disisipkan bingkai diam 3,3 dtk (TAHAN) untuk sorot Dikemas + narasinya:
 * bingkai 35,42 yang kotak "Memuat…"-nya ditambal baris yang sama dari rekaman bagian 5
 * (public/rekaman/03-lunasi-dan-kirim-b4-tahan.png, dibuat 18 Des; teks dan susunan sama persis). Dicek per 0,1 dtk.
 */
/**
 * Bagian 1 (revisi narasi tiga tombol, 18 Des malam): tiap tombol dijelaskan satu kalimat, jadi layar tiga tombol
 * (statis 59,6–75,2 dtk video) perlu ±8,3 dtk lebih lama. Bingkai 74,3 dibekukan di 75,1 (TAHAN), kotak sorot
 * dipin tepat saat nama tombolnya disebut ([t, lama] = waktu + lama tampil), dan kotak "Buat Tagihan + Kirim Barang"
 * ditambah (TAMBAH) selama kalimatnya. Waktu = detik video bagian (sesudah MENDAHULUI).
 */
const PINDAH = {
  1: { ketukan: { 'Tiga tombol': [58.1, 4.4], 'Buat Tagihan Saja': [62.5, 4.4], 'Request Kirim (mati)': [66.9, 8.2] } },
  // Pengiriman diketuk 0,1 dtk sebelum bingkai diam berdaftar (tab langsung berganti, tanpa layar kosong);
  // kotak Dikemas 1,2 dtk sesudahnya (pratinjau 3: kotak muncul sebelum daftar + kamera menutup tab saat klik).
  4: { ketukan: { Pengiriman: 26.7, Dikemas: { t: 35.4, lewat: 1.5 }, 'Lihat Detail': 35.45 }, tanda: { 'Paketmu ada': 35.4 } },
};
const TAMBAH = {
  1: [{ t: 75.1, x: 27, y: 669, w: 336, h: 48, label: 'Buat Tagihan + Kirim Barang (sorot)', sorot: true, lama: 8.3, tetap: true }],
};
const TAHAN = { 1: [[75.1, 8.3, `${NAMA}-b1-tahan.png`]], 4: [[35.4, 3.3, `${NAMA}-b4-tahan.png`]] };
const BUANG = {
  1: [[75.6, 78.45]], // layar Keep sesudah klik Buat Tagihan + Kirim Barang (memuat ±2,6 dtk; pratinjau 4: narasi langkah 1 mendahului halaman) + halaman sekejap kosong "0 dari 4 item dipilih / Pilih minimal satu item" sebelum terisi (pratinjau 3: "tampilan error")
  3: [[13.4, 15.6], [19.4, 21.3]], // memuat daftar Tagihan; memuat rincian tagihan
  4: [[23.8, 25.1], [26.8, 35.4], [36.9, 38.2], [44.7, 46.1], [47.5, 48.2], [49.3, 50.9]], // memuat Detail Pengiriman; diam di sekitar sorot isi paket / ongkir
  5: [[15.9, 16.9], [24.7, 26.7]], // diam sesudah tab Dikirim; memuat Detail Pengiriman
};
const NAV_BAWAH = 72; // tinggi menu bawah (px CSS): elemen digulir ke tengah area di atasnya

// Notifikasi sisa merapikan data demo (pembatalan pesanan lama Rima, 18 Des) disembunyikan dari daftar
// notifikasi supaya "Barang Siap!" ada di atas. Isi layar lain tidak diubah.
const RAPI_NOTIF = `
  (() => {
    const sembunyi = () => {
      if (location.pathname !== '/notifications') return;
      for (const b of document.querySelectorAll('main button')) {
        const t = b.innerText || '';
        if (/^\\S*\\s*(Sebagian )?(Pesanan Dibatalkan|Pengiriman Dibatalkan|Ongkir Dikembalikan|Kelebihan DP Dikembalikan)/.test(t.trim())) b.style.display = 'none';
      }
    };
    setInterval(sembunyi, 100);
  })();`;

(async () => {
  if (arg('gabung')) return gabung();
  if (arg('sesi-baru') && fs.existsSync(SESI)) fs.unlinkSync(SESI);
  if (!fs.existsSync(SESI)) await masukDulu();
  fs.mkdirSync(KELUAR, { recursive: true });
  const browser = await chromium.launch({ args: ['--force-device-scale-factor=2'] });
  const context = await browser.newContext({
    viewport: VIEW, deviceScaleFactor: 2, isMobile: true, hasTouch: true,
    storageState: SESI,
    ...(REHEARSE || BAGIAN === 9 ? {} : { recordVideo: { dir: KELUAR, size: { width: 780, height: 1688 } } }),
  });
  await context.addInitScript(RAPI_NOTIF);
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
      await kalimat('Barang PO-mu sudah datang? Yuk lunasi, lalu minta kirim.');

      langkah('Cek notifikasi Barang Siap');
      await kalimat('Begitu barang datang, kamu dapat notifikasi.', false);
      await jeda(2600);
      await ketuk(page.locator('a[href="/notifications"]:visible').first(), 'Lonceng notifikasi', { gulir: false, tunggu: 2200 });
      await page.waitForLoadState('networkidle');
      await kalimat('Ini dia, notifikasi Barang Siap.', false);
      const siap = page.locator('main button:visible').filter({ hasText: /Barang Siap!/ });
      await sorot([siap.nth(0), siap.nth(1)], 'Notifikasi Barang Siap', 5.5, { gulir: false });
      await kalimat('Barangnya sudah menunggu di Keep. Buka menu Keep, ya.', false);
      await jeda(1500);
      await ketuk(page.locator('a[href="/orders"]:visible').last(), 'Keep', { gulir: false, tunggu: 2000 });
      await page.waitForLoadState('networkidle');

      langkah('Keep: Belum Ready & Sudah Ready');
      await kalimat('Di Keep ada dua bagian: Belum Ready dan Sudah Ready.', false);
      await sorot([tombolTeks(/^Belum Ready/), tombolTeks(/^Sudah Ready/)], 'Belum Ready dan Sudah Ready', 6.5, { gulir: false });
      await kalimat('Klik Sudah Ready. Sarimbit, tas Velia, dan tunik ada di sini.', false);
      await ketuk(tombolTeks(/^Sudah Ready/), 'Sudah Ready', { gulir: false, tunggu: 1500 });
      await sorot([page.getByText('Tunik Alnaira', { exact: true }).first(), page.getByText('Velia & Melia Bag Batch 3', { exact: true }).first()], 'Produk di Sudah Ready', 1.6);

      langkah('Centang di Sudah Ready');
      await kalimat('Punya produk PO lain atau ready stock? Centang saja semuanya.', false);
      for (const n of ['Tunik Alnaira', 'Velia & Melia Bag Batch 3', 'Sarimbit Ayu Lestari Batch 2']) {
        await ketuk(page.getByLabel(`Tandai semua varian ${n}`), `Centang ${n}`, { tunggu: 500 });
      }
      await kalimat('Begitu dicentang, tiga tombol muncul di bawah.', false);
      await sorot([tombolTeks(/^Buat Tagihan \+ Kirim Barang/), tombolTeks(/^Request Kirim/)], 'Tiga tombol', 2.4, { gulir: false });
      await sorot(tombolTeks(/^Buat Tagihan Saja/), 'Buat Tagihan Saja', 2.6, { gulir: false });
      await sorot(tombolTeks(/^Request Kirim/), 'Request Kirim (mati)', 3.6, { gulir: false });
      await kalimat('Mau bayar sekaligus kirim? Klik Buat Tagihan + Kirim Barang.', false);
      await jeda(1500);
      await ketuk(tombolTeks(/^Buat Tagihan \+ Kirim Barang/), 'Buat Tagihan + Kirim Barang', { gulir: false, tunggu: 2500 });
      await page.waitForURL((u) => u.pathname.startsWith('/orders/tagihan-kirim'), { timeout: 20000 });
      await page.waitForLoadState('networkidle');

      langkah('Atur jumlah pcs');
      await kalimat('Halamannya terbuka. Langkah pertama, cek barangnya.', false);
      await jeda(3200);
      const kurang = page.getByRole('button', { name: /^Kurangi qty Sarimbit Ayu Lestari Batch 2/ }).last();
      const tambah = page.getByRole('button', { name: /^Tambah qty Sarimbit Ayu Lestari Batch 2/ }).last();
      await ketuk(kurang, 'Kurangi pcs', { tunggu: 900 });
      await ketuk(tambah, 'Tambah pcs', { gulir: false, tunggu: 1500 });
      await kalimat('Sudah pas? Klik Lanjut.', false);
      await ketuk(tombolTeks(/^Lanjut$/), 'Lanjut', { gulir: false, tunggu: 2000 });

      langkah('Ganti Alamat');
      await kalimat('Langkah kedua, alamat. Alamat utamamu langsung terpilih.', false);
      await sorot(page.getByText('Jl. Melati No. 12, RT 03/RW 05').first().locator('xpath=..'), 'Alamat utama', 2.4);
      await ketuk(page.getByRole('button', { name: /^Ganti Alamat/ }).first(), 'Ganti Alamat', { tunggu: 1500 });
      await kalimat('Pilih dari alamat yang sudah kamu simpan.', false);
      const sinta = page.getByRole('button', { name: /^Bu Sinta — Sinta/ }).first();
      await sorot(sinta, 'Alamat tersimpan', 2.2, { gulir: false });
      await ketuk(sinta, 'Bu Sinta', { gulir: false, tunggu: 2000 });

      langkah('Centang Kirim sebagai dropship');
      await kalimat('Paketnya atas nama tokomu? Centang Kirim sebagai dropship.', false);
      await ketuk(page.getByText('Kirim sebagai dropship', { exact: true }).first(), 'Kirim sebagai dropship', { tunggu: 1200 });
      await kalimat('Isi nama online shop kamu dan nomor HP pengirim.', false);
      const nama = page.getByLabel('Nama pengirim dropship');
      await ketuk(nama, 'Nama pengirim dropship', { tunggu: 300 });
      await ketik(nama, 'Rima Hijab Store');
      const hp = page.getByLabel('Nomor HP pengirim dropship');
      await ketuk(hp, 'Nomor HP pengirim', { gulir: false, tunggu: 300 });
      await ketik(hp, '089900001218');
      await hp.evaluate((e) => e.blur()); // tutup keyboard

      await kalimat('Tombol Lanjut masih mati? Alasannya tertulis di atas tombol.', false);
      await sorot(page.getByText(/^Pilih ekspedisi dulu/).first(), 'Alasan Lanjut mati', 3.4, { gulir: false });
      langkah('Pilih ekspedisi & Ongkir');
      await sorot([tombolTeks(/^Tiki · Reguler/), tombolTeks(/^Lion Parcel/)], 'Ongkir tiap kurir', 3.6);
      await kalimat('Sudah punya resi sendiri? Klik Punya Resi Sendiri.', false);
      await ketuk(tombolTeks(/^Punya Resi Sendiri/), 'Punya Resi Sendiri', { tunggu: 1500 });
      await kalimat('Isi nama kurir, lalu tempel nomor resinya.', false);
      await sorot([page.getByText(/^Nama kurir/).first(), page.getByPlaceholder('Tempel nomor resi dari kurir').first()], 'Nama kurir & nomor resi', 3);
      await sorot([page.getByText('Sudah saya bayar', { exact: true }).first(), page.getByText('Belum — tagihkan ke saya', { exact: true }).first()], 'Sudah dibayar / tagihkan', 4.4);
      await kalimat('Kali ini kita pakai kurir yang ada. Klik J&T EZ.', false);
      await ketuk(page.getByText(/Batal, pilih kurir toko saja/).first(), 'Batal, pilih kurir toko', { tunggu: 1200 });
      await ketuk(tombolTeks(/^J&T · EZ/), 'J&T EZ', { tunggu: 1500 });

      langkah('Catatan untuk admin, lalu Lanjut');
      await kalimat('Ada pesan untuk admin? Tulis di catatan, misalnya kirim hari ini.', false);
      const catatan = page.getByPlaceholder('Mis: titip bubble wrap');
      await ketuk(catatan, 'Catatan untuk admin', { tunggu: 300 });
      await ketik(catatan, 'Kirim hari ini ya');
      await catatan.evaluate((e) => e.blur());
      await kalimat('Lengkap, tombolnya sudah nyala. Klik Lanjut.', false);
      await jeda(1600);
      await ketuk(tombolTeks(/^Lanjut$/), 'Lanjut', { gulir: false, tunggu: 2200 });

      langkah('Cek Kredit DP & Ongkir');
      await kalimat('Langkah terakhir, konfirmasi. Cek barang dan ongkirnya.', false);
      await sorot([page.getByText('Item yang ditagihkan', { exact: true }).first(), page.getByText('Ongkir (J&T EZ)', { exact: true }).first()], 'Barang dan ongkir', 2.6, { gulir: false });
      await kalimat('Lihat Kredit DP. Uang DP tadi sudah memotong tagihan.', false);
      await sorot(page.getByText('Kredit DP terbayar', { exact: true }).first().locator('xpath=..'), 'Kredit DP', 2.6);
      await sorot([page.getByText('Ongkir', { exact: true }).last().locator('xpath=..'), page.getByText('Yang ditagih', { exact: true }).first().locator('xpath=..')], 'Ongkir masuk tagihan', 3.4, { gulir: false });
      await kalimat('Salah isi? Klik nomor langkahnya untuk kembali.', false);
      await sorot([page.getByRole('button', { name: /^Langkah 1:/ }), page.getByRole('button', { name: /^Langkah 3:/ })], 'Nomor langkah', 3, { gulir: false });
      await kalimat('Sudah benar? Klik Buat Tagihan + Kirim.', false);
      const buat = tombol('Buat Tagihan + Kirim').last();
      if (REHEARSE) {
        await kotak(buat, 'Buat Tagihan + Kirim', false);
        console.log('Rehearse berhenti sebelum Buat Tagihan + Kirim (membuat tagihan sungguhan).');
        console.log('Langkah', data.langkah.map((l) => `${l.nomor} ${l.judul} ${l.mulai.toFixed(1)}`).join(' | '));
        return;
      }
      // Tombol berputar "Mengirim…" ±10 dtk sebelum pindah halaman: rekaman bagian 1 dipotong 1,8 dtk
      // sesudah ketukan ini (durasi di JSON bagian 1), tagihan yang terbit dibuka di bagian 2.
      await ketuk(buat, 'Buat Tagihan + Kirim', { gulir: false, tunggu: 3500 });
    } else if (BAGIAN === 2) {
      // Sebelum admin ACC: tagihan berstatus Menunggu ACC.
      await page.goto(`${URL_TOKO}/orders/tagihan/${TAGIHAN}`, { waitUntil: 'networkidle' });
      await jeda(1500);
      langkah('Tunggu dicek admin, cek Tagihan');
      await kalimat('Tagihan terbit! Admin mengeceknya dulu, baru bisa dibayar.', false);
      await sorot(page.getByText(/^Menunggu ACC admin/).first(), 'Menunggu ACC admin', 3.6, { gulir: false });
      await sorot(page.getByRole('button', { name: /Kirim Link ke Admin/ }).first(), 'Kirim Link ke Admin', 3.6);
    } else if (BAGIAN === 3) {
      // Sesudah admin ACC.
      await page.goto(URL_TOKO, { waitUntil: 'networkidle' });
      await jeda(1500);
      langkah('Bayar tagihan');
      await kalimat('Sudah dicek admin? Bayar lewat menu Tagihan.', false);
      await ketuk(page.locator('a[href="/tagihan"]:visible').last(), 'Tagihan', { gulir: false, tunggu: 2200 });
      await page.waitForLoadState('networkidle');
      await ketuk(page.locator(`a[href="/orders/tagihan/${TAGIHAN}"]:visible`).first(), 'Tagihan #29571', { tunggu: 2500 });
      await page.waitForLoadState('networkidle');
      const bayar = page.getByRole('link', { name: /Bayar Sekarang/ }).or(page.getByRole('button', { name: /Bayar Sekarang/ })).first();
      await sorot(bayar, 'Bayar Sekarang', 3.2);
    } else if (BAGIAN === 4) {
      // Sesudah admin mengonfirmasi pembayaran: tagihan Lunas, paket di Pengiriman › Dikemas.
      await page.goto(`${URL_TOKO}/orders/tagihan/${TAGIHAN}`, { waitUntil: 'networkidle' });
      await jeda(1500);
      await kalimat('Begitu admin cek transfermu, tagihannya Lunas.', false);
      await sorot(page.getByText(/^Lunas$/).first(), 'Status Lunas', 3, { gulir: false, zoom: 1.2 });
      await sorot(page.getByText(/Sinta Maharani/).first().locator('xpath=../..'), 'Disiapkan untuk dikirim', 2.6);

      langkah('Pantau tab Pengiriman');
      await kalimat('Buka Keep, lalu tab Pengiriman.', false);
      await ketuk(page.locator('a[href="/orders"]:visible').last(), 'Keep', { gulir: false, tunggu: 1800 });
      await page.waitForLoadState('networkidle');
      await ketuk(tombolTeks(/^Pengiriman/), 'Pengiriman', { gulir: false, tunggu: 1800 });
      await kalimat('Paketmu ada di kolom Dikemas. Klik Lihat Detail.', false);
      await sorot(tombolTeks(/^Dikemas/), 'Dikemas', 2, { gulir: false });
      await ketuk(page.locator('a:visible').filter({ hasText: /^Lihat Detail$/ }).first(), 'Lihat Detail', { tunggu: 2200 });
      await page.waitForLoadState('networkidle');
      await kalimat('Di sini ada alamat tujuan, pengirim dropship, ongkir, dan isi paket.', false);
      await sorot([page.getByText('Tujuan Pengiriman', { exact: true }).first(), page.getByText(/^Pengirim: Rima Hijab Store/).first()], 'Tujuan & pengirim dropship', 3.2, { gulir: false });
      await sorot(page.getByText(/^Isi Paket/).first(), 'Isi paket', 1.8);
      await sorot([page.getByText('Ongkir J&T EZ', { exact: true }).first(), page.getByText('Rp 24.000', { exact: true }).first()], 'Ongkir', 2.2);
    } else if (BAGIAN === 5) {
      // Sesudah admin mengisi resi fiktif JP1234567890: paket di Pengiriman › Dikirim.
      await page.goto(`${URL_TOKO}/orders`, { waitUntil: 'networkidle' });
      await jeda(1200);
      await tombolTeks(/^Pengiriman/).tap();
      await jeda(1500);
      langkah('Salin nomor resi');
      await kalimat('Begitu admin isi resinya, paket pindah ke Dikirim.', false);
      await ketuk(tombolTeks(/^Dikirim/), 'Dikirim', { gulir: false, tunggu: 1500 });
      await sorot(page.getByText('JP1234567890', { exact: true }).first().locator('xpath=..'), 'Resi J&T EZ', 2.2);
      await kalimat('Salin nomor resinya untuk lacak paket.', false);
      await ketuk(page.locator('a:visible').filter({ hasText: /^Lihat Detail$/ }).first(), 'Lihat Detail', { tunggu: 2000 });
      await page.waitForLoadState('networkidle');
      const salin = page.getByText('JP1234567890', { exact: true }).first().locator('xpath=ancestor::*[.//button][1]').getByRole('button', { name: 'Salin' }).first();
      await ketuk(salin, 'Salin resi', { tunggu: 1500 });
      await kalimat('Selesai! Barang PO-mu sudah dalam perjalanan.', false);
      await jeda(2600);
      await sorot(tombolTeks(/^Pesanan Diterima$/), 'Pesanan Diterima', 3.6);
      await jeda(1500); // ekor: kalimat penutup tidak terpotong
    } else if (BAGIAN === 9) {
      // --bagian=9: bayar di luar kamera (sama dengan episode 2), tanpa rekaman.
      await page.goto(`${URL_TOKO}/orders/tagihan/${TAGIHAN}`, { waitUntil: 'networkidle' });
      await page.getByRole('link', { name: /Bayar Sekarang/ }).or(page.getByRole('button', { name: /Bayar Sekarang/ })).first().tap();
      await jeda(1500); // lembar pilihan bayar (Rima punya saldo): pilih Transfer / QRIS
      await tombolTeks(/^Transfer \/ QRIS/).tap();
      await jeda(600);
      await tombolTeks(/^Lanjut Bayar/).tap();
      await page.waitForURL((u) => u.pathname.startsWith('/orders/pay'), { timeout: 20000 });
      await page.waitForLoadState('networkidle');
      await page.locator('select:visible').first().selectOption({ label: 'BCA' });
      await jeda(1500);
      const [pilih] = await Promise.all([page.waitForEvent('filechooser'), page.getByRole('button', { name: /Pilih foto \/ file bukti transfer/ }).first().tap()]);
      // Toko menolak bukti yang sama dipakai dua kali (dipakai di episode 2): salinan bergeser sedikit.
      const bukti = path.join(os.tmpdir(), 'kelolify-video-T03-bukti.png');
      if (!fs.existsSync(bukti)) execFileSync('ffmpeg', ['-v', 'error', '-y', '-i', BUKTI, '-vf', 'drawbox=x=0:y=0:w=4:h=4:color=white@1:t=fill,eq=brightness=0.01', bukti]);
      await pilih.setFiles(bukti);
      await jeda(2500);
      if (REHEARSE) { console.log('Rehearse: berhenti sebelum Saya Sudah Transfer'); return; }
      await tombol('Saya Sudah Transfer').tap();
      await page.getByText(/Menunggu Verifikasi/).first().waitFor({ state: 'visible', timeout: 30000 });
      console.log('Pembayaran terkirim, menunggu konfirmasi admin.');
    } else {
      throw new Error(`Bagian ${BAGIAN} belum ditulis: lihat dulu layarnya sesudah langkah admin.`);
    }
    const sisa = bebasPada - detik();
    if (sisa > 0) await jeda(Math.round(sisa * 1000) + 800);
    data.durasi = detik();
  } catch (e) {
    if (REHEARSE || BAGIAN === 9) await page.screenshot({ path: path.join(os.tmpdir(), 'kelolify-video-T03-gagal.png') }).catch(() => {});
    throw e;
  } finally {
    await context.close();
    if (!REHEARSE && BAGIAN !== 9) {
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
