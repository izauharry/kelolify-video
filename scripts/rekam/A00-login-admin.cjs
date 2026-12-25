/**
 * Episode A00 "Cara login sebagai admin": halaman login dan Dashboard = potret toko contoh asli (A00-potret.cjs) di dalam mockup
 * Chrome, Safari, dan layar utama HP (gaya 06-mockup.html, isi A00-mockup.js). Perekam ini tidak login dan tidak mengubah data toko.
 * Jadwal klik dihitung dari waktu kata narasi (A00-waktu-kata.json), cara yang sama dengan episode 6.
 *
 * Pakai: node scripts/rekam/A00-potret.cjs                     (sekali)
 *        node scripts/rekam/A00-login-admin.cjs --jadwal       (tulis waktu ke naskah + ketukan JSON, ±5 dtk)
 *        node scripts/rekam/A00-login-admin.cjs --potret 5,12.4
 *        node scripts/rekam/A00-login-admin.cjs                (rekam penuh)
 */
const fs = require('fs');
const path = require('path');
const { spawn } = require('child_process');
const { chromium } = require('playwright');
const AKAR = path.join(__dirname, '../..');
const ID = 'A00-login-admin', FPS = 60;
const fNas = path.join(AKAR, `naskah/tutorial/${ID}.json`);
const REK = path.join(AKAR, `public/rekaman/${ID}`);
const WK = require('./A00-waktu-kata.json');
const N = WK.length;
const b2 = (v) => Math.round(v * 100) / 100;

// --- Jadwal kalimat: panjang suara + sela (detik) sebelum tiap kalimat; awal langkah 0,65 ---
const SELA = { 9: 0.6, 11: 0.6, 15: 0.5, 16: 0.6, 17: 0.6, 19: 0.45, 20: 0.5, 22: 0.6, 23: 0.45, 24: 0.6, 25: 0.6, 28: 0.6, 29: 0.6, 31: 0.6, 36: 0.6, 37: 0.6, 42: 0.6, 46: 0.6, 49: 0.6 };
const K = {};
let jam = 0.3;
for (const w of WK) { if (w.n > 1) jam += SELA[w.n] ?? 0.35; K[w.n] = { m: b2(jam), a: b2(jam + w.durasi) }; jam += w.durasi; }
/** Detik rekaman saat kata (berawalan `awal`, kemunculan ke-`ke`) kalimat n selesai/mulai diucapkan. */
const kata = (n, awal, sisi = 'end', ke = 0) => { const c = WK[n - 1].kata.filter((k) => k.text.toLowerCase().startsWith(awal.toLowerCase()))[ke]; if (!c) throw new Error(`kata ${awal} tidak ada di kalimat ${n}`); return b2(K[n].m + c[sisi]); };
const DUR = b2(K[N].a + 0.5);

const k = {
  chrome: kata(4, 'Chrome') + 0.15, kolom: kata(5, 'alamat') + 0.1, enter: kata(8, 'panah') + 0.3,
  pasang: K[14].a - 0.1, instal1: K[15].a - 0.05, titikA: kata(18, 'tiga') + 0.3, menuInstal: K[19].a - 0.15,
  menuTambah: kata(20, 'utama') + 0.15, instal2: K[21].a - 0.05,
  titikB: kata(23, 'tiga') + 0.3, bagiB: K[23].a + 0.05, bagiL: kata(24, 'Bagikan') + 0.2, tlu: K[25].a + 0.05, tambah: K[27].a - 0.05,
  bukaA: K[30].a + 0.15, no: kata(31, 'WhatsApp') + 0.1, sandi: K[32].a - 0.15, masuk: K[35].a - 0.05,
  akun: kata(38, 'Akun') + 0.75, video: K[39].a - 0.1, putar1: kata(41, 'gambarnya') + 0.05, tut: kata(43, 'Tutorial') + 0.75, bukaLagi: kata(49, 'aplikasinya') + 0.2,
};
/** Safari baru tampil di kata "iPhone": ikon di layar utama Android sempat terlihat dulu. */
const saf = kata(22, 'iPhone', 'start');
const e = {
  kolom: k.kolom, ketikA: Math.max(k.kolom + 0.45, kata(5, 'ketik', 'start')), garis: kata(7, 'miring'), kataAdmin: kata(7, 'admin', 'start'), halA: k.enter + 0.4,
  tokoMulai: K[10].m - 0.1, tokoSelesai: K[11].m - 0.25, popup: kata(12, 'muncul', 'start'), tutupPopup: k.pasang + 0.2,
  dlg1: k.pasang + 0.12, tutupDlg1: k.instal1 + 0.12, menuA: k.titikA + 0.1, ganti: K[20].m, dlg2: k.menuTambah + 0.12, tutupDlg2: k.instal2 + 0.12,
  ketikB: saf + 0.4, halB: Math.max(kata(22, 'Safari') - 0.1, saf + 1.7), menuB: k.titikB + 0.1, bagi1: k.bagiB + 0.1, tutupBagi1: K[24].m - 0.1, bagi2: k.bagiL + 0.1,
  gulirBagi: K[25].m + 0.15, tutupBagi2: k.tlu + 0.25, tmb: k.tlu + 0.15, tutupTmb: k.tambah + 0.15,
  splA: k.bukaA + 0.75, ketikNo: k.no + 0.12, ketikSandi: k.sandi + 0.12, masuk: k.masuk + 0.35, gulirA: K[37].m + 0.4,
  gulirAkun: kata(39, 'Geser') + 0.05, balas: kata(46, 'kasih') + 0.1, pembeli: K[48].m - 0.2, gulirZ: K[50].m + 0.3,
};
/** Layar di dalam aplikasi sesudah masuk; `putar` = cuplikan video episode yang berjalan di pemutarnya. */
e.dalam = [
  { id: 'dash', t: 0 }, { id: 'akun', t: k.akun + 0.15 }, { id: 'video', t: k.video + 0.15 }, { id: 'video-putar', t: k.putar1 + 0.15, putar: 1 }, { id: 'dash0', t: K[42].m - 0.2 },
  { id: 'po', t: K[43].m - 0.1 }, { id: 'po-putar', t: k.tut + 0.15, putar: 7 }, { id: 'update', t: K[45].m - 0.2 }, { id: 'dash', t: K[46].m + 1 },
];
const TUT = JSON.parse(fs.readFileSync(path.join(AKAR, 'public/rekaman/A00-potret/kotak-tutorial.json')));
const h1 = k.instal1 + 0.25, h2 = k.instal2 + 0.25, h3 = k.tambah + 0.3, h4 = K[29].m - 0.2;
e.munculA = [{ adegan: h1, t: h1 + 0.4 }, { adegan: h2, t: h2 + 0.35 }, { adegan: h4, t: h4 - 1 }];
e.munculB = [{ adegan: h3, t: h3 + 0.4 }];
const adegan = [
  { id: 'homeA', t: 0 }, { id: 'catatan', t: K[3].m - 0.2 }, { id: 'homeA', t: K[4].m - 0.2 }, { id: 'chrome', t: k.chrome + 0.08, cara: 'buka' },
  { id: 'homeA', t: h1 }, { id: 'chrome', t: K[17].m - 0.2 }, { id: 'homeA', t: h2 }, { id: 'saf', t: saf }, { id: 'lama', t: K[24].m + 0.1 },
  { id: 'homeB', t: h3 }, { id: 'homeA', t: h4 }, { id: 'appA', t: k.bukaA + 0.08, cara: 'buka' },
  { id: 'chatA', t: K[46].m - 0.2 }, { id: 'chrome', t: e.pembeli }, { id: 'homeA', t: K[49].m - 0.2 }, { id: 'appA', t: k.bukaLagi + 0.08, cara: 'buka' },
];
/** Kotak sorot tampil tepat `dari`–`sampai`. */
const sorot = (dari, sampai, sel, label) => ({ t: dari + 0.6, sorot: true, lama: b2(sampai - dari - 0.6), tampilSejak: b2(dari), tampilSampai: b2(sampai), sel, label });
const klik = (t, sel, label, lain = {}) => ({ t, sel, label, ...lain });
const ketukan = [
  sorot(kata(3, 'alamat', 'start'), kata(3, 'toko') + 0.1, '#b1', 'Alamat website'), sorot(kata(3, 'nomor', 'start'), kata(3, 'admin') + 0.05, '#b2', 'Nomor atau email admin'), sorot(kata(3, 'password', 'start') - 0.05, K[3].a + 0.1, '#b3', 'Password'),
  klik(k.chrome, '#homeA .crm', 'Google Chrome'), klik(k.kolom, '#urA', 'Kolom alamat'),
  sorot(kata(6, 'contohnya', 'end'), K[6].a, '#urA', 'contoh.kelolify.com'), sorot(e.kataAdmin + 0.5, kata(8, 'spasi') + 0.2, '#urA', 'contoh.kelolify.com/admin'),
  klik(k.enter, '#enter', 'Panah di keyboard'), sorot(Math.max(kata(9, 'Admin', 'start') - 0.1, e.halA + 0.3), K[9].a, '#judulA', 'Admin Panel'),
  sorot(kata(10, 'Berarti', 'start'), K[10].a, '#urA', 'Alamat tanpa /admin'),
  sorot(e.popup + 0.45, K[12].a + 0.05, '#ppA', 'Popup install'), sorot(kata(13, 'nama', 'start') + 0.1, K[13].a, '#namaA', 'Contoh Admin'),
  klik(k.pasang, '#pasang', 'Pasang sekarang'), klik(k.instal1, '#instal', 'Instal'),
  sorot(e.munculA[0].t + 0.4, K[16].a, '#homeA .toko', 'Aplikasi Contoh Admin'),
  klik(k.titikA, '#titikA', 'Titik tiga'), klik(k.menuInstal, '#mi1', 'Instal dan buat pintasan'), klik(k.menuTambah, '#mi2', 'Tambahkan ke layar utama'), klik(k.instal2, '#instal', 'Instal'),
  klik(k.titikB, '#titikB', 'Titik tiga'), klik(k.bagiB, '#bagiB', 'Bagikan'), klik(k.bagiL, '#bagiL', 'Bagikan'), klik(k.tlu, '#tlu', 'Tambah ke Layar Utama'),
  sorot(Math.max(K[26].m + 0.15, e.tmb + 0.4), K[26].a, '#appweb', 'Buka sebagai App Web'), klik(k.tambah, '#tambah', 'Tambah'),
  sorot(e.munculB[0].t + 0.4, K[28].a, '#homeB .toko', 'Aplikasi Contoh Admin'),
  sorot(kata(30, 'tulisan', 'start'), kata(30, 'supaya', 'start') + 0.4, '#homeA .toko', 'Aplikasi Contoh Admin'), klik(k.bukaA, '#homeA .toko', 'Contoh Admin (buka aplikasinya)'),
  klik(k.no, '#fNo', 'Nomor WhatsApp atau Email'), klik(k.sandi, '#fSandi', 'Password'), sorot(kata(33, 'gambar', 'start'), K[33].a, '#mata', 'Gambar mata'),
  sorot(kata(34, 'Lupa', 'start', 0) - 0.1, K[34].a, '#lupa', 'Lupa password?'), klik(k.masuk, '#masuk', 'Masuk ke Panel Admin'),
  sorot(Math.max(kata(36, 'Ini', 'start'), e.masuk + 0.3), K[36].a, '#jdDash', 'Dashboard'), klik(k.akun, '#navAkun', 'Akun'), klik(k.video, '#barisVideo', 'Video Tutorial'), sorot(kata(40, 'video', 'start') + 0.1, K[40].a, '#duaJudul', 'Daftar video per episode'),
  klik(k.putar1, '#kartu1', 'Gambar Episode 1'), sorot(kata(42, 'link', 'start'), K[42].a, '#tut', 'Tutorial'), klik(k.tut, '#tut', 'Tutorial'),
  sorot(kata(44, 'video', 'start'), K[44].a, '#judulPutar', 'Judul video PreOrder'), sorot(kata(45, 'Tombolnya', 'start') + 0.15, kata(45, 'ada') + 0.4, '#kepala', 'Halaman tanpa tombol Tutorial'),
  sorot(kata(46, 'link', 'start') + 0.1, K[46].a, '#balasA', 'Link tutorial pembeli'), sorot(kata(47, 'website', 'start'), K[47].a, '#lkS', 'contoh.kelolify.com/tutorial'),
  sorot(kata(48, 'video', 'start'), K[48].a, '#judulPembeli', 'Video cara belanja'), klik(k.bukaLagi, '#homeA .toko', 'Contoh Admin (buka lagi)'),
  sorot(kata(50, 'kita', 'start'), K[50].a, '#nav', 'Menu admin'),
].map((x) => ({ ...x, t: b2(x.t) }));

const ikon = {};
for (const f of new Set(fs.readFileSync(path.join(__dirname, 'A00-mockup.js'), 'utf8').match(/'[a-z][a-z0-9-]*'/g).map((s) => s.slice(1, -1)))) {
  const p = path.join(AKAR, 'node_modules/lucide-react/dist/esm/icons', f + '.mjs');
  if (!fs.existsSync(p)) continue;
  let kode = fs.readFileSync(p, 'utf8');
  const alias = kode.match(/export \{ default \} from '\.\/(.+?)'/); // nama lama lucide
  if (alias) kode = fs.readFileSync(path.join(path.dirname(p), alias[1]), 'utf8');
  const m = kode.match(/__iconData = (\{[\s\S]*?\});?\n__iconData\.node/);
  if (m) ikon[f] = eval(`(${m[1]})`).node.map(([t, a]) => `<${t} ${Object.entries(a).filter(([q]) => q !== 'key').map(([q, v]) => `${q}="${v}"`).join(' ')}/>`).join('');
}

(async () => {
  const br = await chromium.launch();
  const J = { e, adegan, ketukan, kotakIkon: {}, tut: TUT };
  const buka = async () => {
    const p = await (await br.newContext({ timezoneId: "Asia/Jakarta", viewport: { width: 390, height: 844 }, deviceScaleFactor: 3 })).newPage();
    p.on('pageerror', (x) => { console.error('GALAT halaman:', x.message); process.exitCode = 1; });
    await p.route('**/06-mockup.js', (r) => r.fulfill({ path: path.join(__dirname, 'A00-mockup.js'), contentType: 'text/javascript' }));
    await p.goto('file://' + path.join(__dirname, '06-mockup.html'));
    await p.addStyleTag({ path: path.join(__dirname, 'A00-mockup.css') });
    await p.evaluate(([i, j]) => window.siap(i, j), [ikon, J]);
    return p;
  };
  const p0 = await buka();
  // Kotak tombol diukur dari mockup tepat sebelum ditekan (bukan ditulis tangan).
  const ukur = (t, sel) => p0.evaluate(([t, sel]) => { window.gambar(t); return window.kotak(sel); }, [t, sel]);
  J.kotakIkon.chrome = await ukur(k.chrome - 0.01, '#homeA .crm .ik');
  J.kotakIkon.appA = await ukur(k.bukaA - 0.01, '#homeA .toko .ik');
  await p0.evaluate((q) => { J.kotakIkon = q; }, J.kotakIkon);
  const kt = [];
  for (const x of ketukan) { const b = await ukur(x.t - 0.01, x.sel); const { sel, ...sisa } = x; kt.push({ ...sisa, x: b2(b.x), y: b2(b.y), w: b2(b.w), h: b2(b.h) }); }

  // Bilah status mengikuti layar di bawahnya (gelap di layar utama, meredup saat lembar iPhone terbuka).
  const st = (t, latar, teks) => ({ t: b2(t), latar, teks });
  const PUTIH = ['#FFFFFF', '#222126'], A = ['#3F628A', '#FFFFFF'], B = ['#C98A78', '#FFFFFF'], REDUP = ['#999999', '#222126'], GELAP = ['#8C8C8C', '#222126'], ABU = ['#F5F5F5', '#222126'], ROSA = ['#FFF9FA', '#222126'], LEMBAR = ['#4C4A4B', '#FFFFFF'];
  const bilahStatus = [st(0, ...A), st(K[3].m - 0.2, ...PUTIH), st(K[4].m - 0.2, ...A), st(k.chrome + 0.12, ...PUTIH), st(e.dlg1, ...GELAP), st(h1, ...A), st(K[17].m - 0.2, ...PUTIH), st(e.dlg2 + 0.08, ...GELAP), st(h2, ...A), st(saf, ...PUTIH), st(e.halB, ...ABU), st(e.bagi1, ...REDUP), st(e.tutupBagi1, ...ABU), st(e.bagi2, ...REDUP), st(h3, ...B), st(h4, ...A), st(k.bukaA + 0.12, ...PUTIH), st(e.splA, ...ABU), st(e.masuk, ...ROSA),
    ...[[k.putar1, K[42].m - 0.2], [k.tut, K[45].m - 0.2]].flatMap(([a, z]) => [st(a + 0.2, ...LEMBAR), st(z + 0.05, ...ROSA)]), st(K[46].m - 0.2, ...PUTIH), st(K[49].m - 0.2, ...A), st(k.bukaLagi + 0.12, ...ROSA)];

  const n = JSON.parse(fs.readFileSync(fNas, 'utf8'));
  n.kalimat.forEach((q, i) => { const { m, a } = K[i + 1]; q.mulai = m; q.narasi = `suara/tutorial/${ID}/${String(i + 1).padStart(3, '0')}.mp3`; q.selesai = b2(Math.min((K[i + 2]?.m ?? DUR) - 0.02, Math.max(a + 0.2, m + 1.5))); });
  n.potong = { mulai: 0, selesai: DUR };
  const mulai = [K[1].m, K[11].m, K[17].m, K[22].m, K[29].m, K[37].m];
  n.langkah.forEach((l, i) => { l.mulai = mulai[i]; });
  const data = { lebar: 390, tinggi: 844, durasi: DUR, langkah: n.langkah, ketukan: kt, bilahStatus };
  fs.writeFileSync(REK + '.json', JSON.stringify(data, null, 1));
  fs.writeFileSync(fNas, JSON.stringify(n, null, 2) + '\n');
  console.log(`Durasi ${DUR} dtk, ${kt.length} ketukan/sorotan`);
  for (const q of kt) console.log(q.t.toFixed(2).padStart(6), q.sorot ? `sorot ${q.lama}` : 'klik', q.label, [q.x, q.y, q.w, q.h].map(Math.round).join(','));

  const arg = process.argv.slice(2);
  if (arg[0] === '--jadwal') return br.close();
  if (arg[0] === '--potret') {
    fs.mkdirSync(path.join(AKAR, 'out/A00'), { recursive: true });
    for (const t of arg[1].split(',')) { await p0.evaluate((t) => window.gambar(t), +t); await p0.waitForTimeout(40); await p0.screenshot({ path: path.join(AKAR, `out/A00/m-${(+t).toFixed(2).padStart(5, '0')}.jpg`), type: 'jpeg', quality: 80 }); }
    return br.close();
  }
  // Rekam: bingkai yang keadaannya sama tidak dipotret ulang; 4 halaman bekerja bersamaan.
  const total = Math.round(DUR * FPS);
  const kunci = await p0.evaluate(([n, f]) => Array.from({ length: n }, (_, i) => window.gambar(i / f)), [total, FPS]);
  const unik = []; kunci.forEach((q, i) => { if (i === 0 || q !== kunci[i - 1]) unik.push(i); });
  console.log(`${total} bingkai, ${unik.length} dipotret`);
  const TMP = fs.mkdtempSync(path.join(require('os').tmpdir(), 'a00-'));
  const hal = [p0, await buka(), await buka(), await buka()];
  let ke = 0;
  await Promise.all(hal.map(async (p) => { while (ke < unik.length) { const i = unik[ke++]; await p.evaluate((t) => { window.gambar(t); return new Promise((r) => requestAnimationFrame(() => r())); }, i / FPS); await p.screenshot({ path: `${TMP}/${i}.jpg`, type: 'jpeg', quality: 95 }); } }));
  await br.close();
  const ff = spawn('ffmpeg', ['-v', 'error', '-y', '-f', 'image2pipe', '-c:v', 'mjpeg', '-framerate', String(FPS), '-i', '-', '-vf', 'scale=out_color_matrix=bt709:out_range=tv,format=yuv420p', '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '16', '-g', '60', REK + '.mp4'], { stdio: ['pipe', 'inherit', 'inherit'] });
  let isi; for (let i = 0; i < total; i++) { if (fs.existsSync(`${TMP}/${i}.jpg`)) isi = fs.readFileSync(`${TMP}/${i}.jpg`); if (!ff.stdin.write(isi)) await new Promise((r) => ff.stdin.once('drain', r)); }
  ff.stdin.end(); await new Promise((r) => ff.on('close', r));
  fs.rmSync(TMP, { recursive: true });
  console.log('Selesai:', REK + '.mp4');
})();
