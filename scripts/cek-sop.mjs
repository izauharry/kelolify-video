#!/usr/bin/env node
/**
 * Gerbang SOP episode tutorial (pemilik 18 Des 2026: "semua revisi jadi SOP, agent selalu mematuhi SOP").
 * Memeriksa otomatis butir daftar cek skill buat-episode §7b yang bisa dihitung dari data. GAGAL = jangan
 * render dan jangan kirim. Dipanggil render-tutorial.mjs sebelum render; jalankan juga sebelum pratinjau.
 *
 * Pakai: node scripts/cek-sop.mjs <id>
 *
 * Butir yang TIDAK bisa diperiksa mesin (nama "Rima", blur login, kotak klik per frame, nada suara) tetap
 * wajib dicek mata dan dilaporkan per butir ke pemilik.
 */
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { execFileSync, spawnSync } from "node:child_process";
import { createHash } from "node:crypto";
import { tmpdir } from "node:os";
import { layarKosong } from "./kamera-kosong.mjs";
import { tandaLolos } from "./lolos-sop.mjs";
import { atasSubtitle, bentukEpisode, muatTemplate, potonganLayar } from "./muat-template.mjs";

const id = process.argv[2];
if (!id) {
  console.error("Pakai: node scripts/cek-sop.mjs <id>");
  process.exit(1);
}
const nas = JSON.parse(readFileSync(`naskah/tutorial/${id}.json`, "utf8"));
const pRek = `public/rekaman/${id}.json`;
const rek = existsSync(pRek) ? JSON.parse(readFileSync(pRek, "utf8")) : { ketukan: [] };
const durasi = (f) =>
  Number(execFileSync("ffprobe", ["-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", f]).toString());

let gagal = 0;
let awas = 0;
let lengkap = true; // false = ada cek yang dilewati di mesin ini
const GAGAL = (m) => (gagal++, console.log(`GAGAL  ${m}`));
const AWAS = (m) => (awas++, console.log(`AWAS   ${m}`));
const komp = (t) => (3 + t - nas.potong.mulai).toFixed(1); // detik di video jadi (sesudah kartu judul 3 dtk)

// 1. Narasi: wajib ada, suara Laras v4, ejaan bunyi.
const narasi = nas.kalimat.filter((k) => k.narasi);
// Ep8: jam di layar toko mengikuti zona waktu browser perekam. Episode sebelum 08 sudah selesai, jadi tidak diperiksa.
const perekam = `scripts/rekam/${id}.cjs`;
// Perekam yang hanya memuat mesin episode lain (A02 → A01) diperiksa di berkas mesinnya.
const isiPerekam = existsSync(perekam) ? readFileSync(perekam, "utf8") : "", mesin = isiPerekam.match(/^require\(['"]\.\/([\w-]+\.cjs)['"]\)/m)?.[1];
if (id >= "08" && isiPerekam && !(isiPerekam + (mesin ? readFileSync(`scripts/rekam/${mesin}`, "utf8") : "")).includes('timezoneId: "Asia/Jakarta"'))
  GAGAL(`${perekam}: newContext tanpa timezoneId "Asia/Jakarta" (jam di layar ikut UTC)`);
if (!narasi.length) GAGAL("episode tanpa narasi: tutorial selalu dirender dengan narasi");
const EJAAN_SALAH = [
  // Ep12 (pemilik 23 Des, "revisi pengucapan PO"): "P,O" dibaca "P… O" dengan jeda; "p.o." dibaca menyatu seperti "d.p.".
  ...(id >= "12" ? [[/\bP, ?O\b|\bPO\b|\bpe-?o\b/, 'PO harus ditulis "p.o." di teks ucapan (SOP 5aa)']] : [[/\bpe o\b|\bpe-o\b/i, 'PO harus "P,O"'], [/\bPO\b/, 'PO harus ditulis "P,O" di teks ucapan']]),
  [/\bDP\b|\bdepe\b/i, 'DP harus "d.p."'],
  // Ep1–4 dibuat sebelum pilihan ini.
  ...(nas.id >= "05" ? [[/\bha-pe|\bHP\b/, 'HP harus ditulis "hapé" ("hapénya") di teks ucapan (pilihan pemilik 23 Des)']] : []),
  [/\bkeep\b|\bkiip\b/i, 'Keep harus ditulis "kip" di teks ucapan (pemilik 18 Des: "kiip"/"Keep" terdengar salah)'],
  [/\bpcs\b/i, 'pcs harus "pis"'],
];
for (const k of narasi) {
  const p = `public/${k.narasi}`;
  if (!existsSync(p)) GAGAL(`berkas narasi hilang: ${p}`);
  const dari = k.narasiDari ?? "";
  if (!/"model":"eleven_v4"/.test(dari) || !/"suara":"laras"/.test(dari))
    GAGAL(`${komp(k.mulai)} dtk "${k.teks}": narasiDari tidak mencatat Laras + eleven_v4`);
  if (!/^\[(cheerfully|friendly|warmly)\]/.test(dari)) AWAS(`${komp(k.mulai)} dtk "${k.teks}": tanpa tag arahan di awal`);
  const ucapan = dari.replace(/\{.*$/, "");
  for (const [re, pesan] of EJAAN_SALAH) if (re.test(ucapan)) GAGAL(`${komp(k.mulai)} dtk "${k.teks}": ${pesan}`);
}

// 1b. Gaya bahasa tidak kaku (pemilik 18 Des, ep3: "masih kaku dan kurang jelas"; SKILL §1 + §7b 5i).
const KAKU = [
  [/\bhalaman(nya)?\s+(sudah\s+)?terbuka\b/i, 'mengumumkan layar ("halamannya terbuka"): langsung sebut langkahnya'],
  [/\b(masih|jadi|sudah)\s+mati\b|\btombol\w*\s+(sudah\s+)?(nyala|mati)\b|\bsudah\s+nyala\b/i, 'tombol "mati/nyala": tulis "belum/sudah bisa diklik"'],
  [/\bterbit\b/i, '"terbit" kaku: "sudah jadi"/"sudah dibuat"'],
  [/\b\w+\s+pun\b/i, '"…pun" kaku untuk narasi'],
  [/\bkios(nya|mu)?\b/i, 'kata "kios" tidak dipakai (pemilik 23 Des, ep7): "rumah"/"alamat baru"'],
  [/\bternyata\b/i, '"Ternyata" kaku: "Oh, …"'],
  [/\bikonnya\b|\bikon toko(nya)?\b/i, '"ikonnya/ikon toko" kaku: tulis "aplikasinya" (pemilik 23 Des, ep6)'],
];
const teksBahasa = nas.kalimat.map((k) => ({ k, s: [k.teks, (k.narasiDari ?? "").replace(/\{.*$/, "")].join(" ") }));
for (const { k, s } of teksBahasa) for (const [re, pesan] of KAKU) if (re.test(s)) GAGAL(`${komp(k.mulai)} dtk "${k.teks}": ${pesan}`);
// Ep9 (pemilik 23 Des, SOP 5r): sebutan umum "mitra"; nama level (Reseller, Agen, …) tergantung kebijakan toko.
if (id >= "09") {
  const semuaTeks = [
    ...teksBahasa.map(({ s }) => s),
    nas.judul,
    ...nas.langkah.map((l) => l.judul),
    ...(nas.ringkasan ?? []),
    nas.caption?.pembuka ?? "",
    ...(nas.caption?.tagar ?? []),
  ];
  for (const s of semuaTeks) if (/(nggak|tidak|tanpa) (perlu |usah )?(nunggu|menunggu|tunggu) admin/i.test(s)) GAGAL(`"${s}": tidak berlaku di semua toko (SOP 5s)`);
  // Program affiliate (F01) bicara ke calon affiliator tentang usaha temannya, bukan tentang level pembeli toko: "reseller" boleh (naskah di-ACC 31 Des 2026).
  if (nas.seri !== "affiliate") for (const s of semuaTeks) if (/reseller/i.test(s)) GAGAL(`"${s}": tulis "mitra", bukan "reseller" (SOP 5r)`);
}
const nBegitu = nas.kalimat.filter((k) => /\bbegitu\b/i.test(k.teks)).length;
// Ep11 (pemilik 23 Des, SOP 5u): jualan lewat marketplace wajib mengingatkan alamat pickup = alamat toko supplier.
// Hanya untuk mitra yang menjual barang supplier; admin toko mengirim dari gudangnya sendiri (A20 baru, 27 Des 2026).
const subtitleSemua = nas.kalimat.map((k) => k.teks).join(" ");
if (nas.seri !== "admin" && /seller cent(er|re)/i.test(subtitleSemua) && !/alamat pickup/i.test(subtitleSemua))
  GAGAL('naskah menyebut Seller Center tanpa peringatan "alamat pickup" (SOP 5u)');
if (nBegitu > 2) GAGAL(`"Begitu …" dipakai ${nBegitu} kali (maks 2): ganti dengan "Setelah …"/"Kalau …"`);

// 2. Narasi tidak tumpang tindih, muat dalam potongan, dan sela antar narasi rapat/nyambung.
const urut = narasi.map((k) => ({ k, akhir: k.mulai + (existsSync(`public/${k.narasi}`) ? durasi(`public/${k.narasi}`) : 0) }));
urut.sort((a, b) => a.k.mulai - b.k.mulai);
for (let i = 0; i < urut.length; i++) {
  const { k, akhir } = urut[i];
  if (akhir > nas.potong.selesai + 0.05) GAGAL(`"${k.teks}" melewati akhir potongan`);
  if (i === 0) continue;
  const sebelum = urut[i - 1];
  if (k.mulai < sebelum.akhir + 0.05) GAGAL(`${komp(k.mulai)} dtk "${k.teks}" menumpuk narasi sebelumnya (${(sebelum.akhir - k.mulai).toFixed(2)} dtk)`);
  const sela = k.mulai - sebelum.akhir;
  const ketuk = rek.ketukan.filter((t) => t.t > sebelum.akhir - 0.2 && t.t < k.mulai + 0.2).length;
  // Pemilik 18 Des (pratinjau ep3: "masih ada beberapa jeda"): sela > 2,0 dtk = GAGAL, berisi klik atau tidak.
  if (sela > 2.0) GAGAL(`${komp(sebelum.akhir)} dtk: sela ${sela.toFixed(1)} dtk (${ketuk} klik). Maks 2,0: rapatkan-narasi, geser kalimat, atau penyambung`);
  else if (sela > 1.5) AWAS(`${komp(sebelum.akhir)} dtk: sela ${sela.toFixed(1)} dtk berisi ${ketuk} klik`);
}

// 2b. Hening yang benar-benar terdengar (pemilik 23 Des, ep12: "masih ada jeda"): sela di atas dihitung dari panjang berkas,
// padahal mp3 ElevenLabs membawa 0,3-0,4 dtk hening di ujungnya. Ukur suaranya, juga hening di dalam kalimat.
if (id >= "12") {
  const hening = (f, d) => {
    const { stderr } = spawnSync("ffmpeg", ["-hide_banner", "-i", f, "-af", "silencedetect=n=-42dB:d=0.1", "-f", "null", "-"], { encoding: "utf8" });
    const a = [...stderr.matchAll(/silence_start: (-?[\d.]+)/g)].map((m) => Math.max(0, Number(m[1]))), b = [...stderr.matchAll(/silence_end: ([\d.]+)/g)].map((m) => Number(m[1]));
    const h = a.map((x, i) => [x, b[i] ?? d]);
    return { awal: h[0]?.[0] < 0.03 ? h[0][1] : 0, akhir: h.length && h.at(-1)[1] > d - 0.06 ? d - h.at(-1)[0] : 0, dalam: Math.max(0, ...h.filter(([x, y]) => x >= 0.03 && y <= d - 0.06).map(([x, y]) => y - x)) };
  };
  const h = urut.map(({ k, akhir }) => (existsSync(`public/${k.narasi}`) ? hening(`public/${k.narasi}`, akhir - k.mulai) : { awal: 0, akhir: 0, dalam: 0 }));
  for (let i = 0; i < urut.length; i++) {
    if (h[i].dalam > 0.5) GAGAL(`${komp(urut[i].k.mulai)} dtk "${urut[i].k.teks}": hening ${h[i].dalam.toFixed(2)} dtk di tengah kalimat (maks 0,5)`);
    if (!i) continue;
    const nyata = urut[i].k.mulai + h[i].awal - (urut[i - 1].akhir - h[i - 1].akhir);
    if (nyata > 0.7) GAGAL(`${komp(urut[i].k.mulai)} dtk "${urut[i].k.teks}": hening nyata ${nyata.toFixed(2)} dtk sebelum kalimat ini (maks 0,7)`);
  }
}

// 2c. Judul langkah tidak boleh terpotong "..." di bar langkah (ep13): lebar hurufnya diukur, bukan jumlahnya (A05 dan A11, 24 Des 2026:
// "Tagihan Tanpa ACC dan Mode Tagihan" 34 huruf tetapi terpotong). 17,53 em masih muat, 18,31 em terpotong. Tanpa Python + Pillow
// lebarnya ditaksir dari jenis hurufnya.
if (id >= "13") {
  const taksir = (s) => [...s].reduce((n, c) => n + (/[ iljtfr.,:'I]/.test(c) ? 0.5 : /[mwMW]/.test(c) ? 1.4 : 1), 0);
  const ukur = "import sys,json;from PIL import ImageFont;f=ImageFont.truetype('public/font/PlusJakartaSans-variable.ttf',100);f.set_variation_by_axes([800]);print(json.dumps([f.getlength(x)/100 for x in json.loads(sys.argv[1])]))";
  let lebar = null;
  try { lebar = JSON.parse(execFileSync(process.platform === "win32" ? "python" : "python3", ["-c", ukur, JSON.stringify(nas.langkah.map((l) => l.judul))], { stdio: ["ignore", "pipe", "ignore"] }).toString()); } catch { /* ditaksir */ }
  // A20 (25 Des 2026): sorotan 22 huruf tidak bisa membungkus, jadi judulnya terpotong di tepi kanan.
  if ((nas.sorotJudul ?? "").length > 18) GAGAL(`sorotJudul "${nas.sorotJudul}" ${nas.sorotJudul.length} huruf (maks 18): terpotong di tepi kanan kartu judul dan sampul`);
  if (nas.sorotJudul && !nas.judul.includes(nas.sorotJudul)) GAGAL(`sorotJudul "${nas.sorotJudul}" tidak ada di judul`);
  // A00 (25 Des 2026): dengan ≤ 5 langkah semua lingkaran nomornya digambar, jadi ruang judulnya lebih sempit (5 langkah = 11,4 em).
  const maksJudul = nas.langkah.length > 5 ? 17.6 : Math.min(17.6, (846 - 64 * nas.langkah.length) / 46);
  nas.langkah.forEach((l, i) => { if (lebar ? lebar[i] > maksJudul : taksir(l.judul) > (28 * maksJudul) / 17.6 || l.judul.length > 34) GAGAL(`Judul langkah ${l.nomor} "${l.judul}": terlalu lebar${lebar ? ` (${lebar[i].toFixed(1)} em, maks ${maksJudul.toFixed(1)})` : ""}, terpotong jadi "…" di bar langkah`); });
}

// 2d. Episode beranalogi (A03, pemilik 24 Des 2026: "Layar kelolify ya tunjukkan juga caranya"; SOP 7c): tiap langkah = analogi dulu, lalu
// layar yang menyebut apa yang diklik. Langkah terakhir (ringkasan) boleh analogi saja.
if (nas.kalimat.some((k) => k.tampilan)) {
  for (const k of nas.kalimat) {
    if (!["analogi", "layar"].includes(k.tampilan)) GAGAL(`"${k.teks}": isi tampilan "analogi" atau "layar" (SOP 7c)`);
    if (k.tampilan === "layar" && /\bnota(nya)?\b/i.test(k.teks)) GAGAL(`"${k.teks}": di layar Kelolify tulis "tagihan", bukan "nota" (SOP 7c)`);
  }
  // Seri affiliate (F01, naskah disetujui 31 Des 2026): animasi dan rekaman per langkah, bukan analogi lalu layar.
  if (nas.seri !== "affiliate") nas.langkah.slice(0, -1).forEach((l, i) => {
    const isi = nas.kalimat.filter((k) => k.mulai >= l.mulai - 0.01 && k.mulai < nas.langkah[i + 1].mulai - 0.01);
    const urutan = isi.map((k) => (k.tampilan === "analogi" ? "a" : "l")).join("");
    if (!/^a+l+$/.test(urutan)) GAGAL(`Langkah ${l.nomor} "${l.judul}": urutannya harus analogi dulu, lalu layar Kelolify (SOP 7c)`);
    else if (!isi.some((k) => k.tampilan === "layar" && /\b(klik|pilih|centang|aktifkan)\b/i.test(k.teks)))
      GAGAL(`Langkah ${l.nomor} "${l.judul}": layarnya belum menunjukkan caranya (SOP 7c)`);
  });
}

// 3. Subtitle: tiap kalimat tampil ≥ 1,5 dtk dan berurutan.
nas.kalimat.forEach((k, i) => {
  if (k.selesai - k.mulai < 1.5) GAGAL(`"${k.teks}" tampil ${(k.selesai - k.mulai).toFixed(2)} dtk < 1,5`);
  const nx = nas.kalimat[i + 1];
  if (nx && k.selesai > nx.mulai + 0.01) GAGAL(`subtitle "${k.teks}" menumpuk kalimat berikutnya`);
});

// 4. Kamera: ketukan pendukung tidak diarahkan kamera (diam) — ketukan tanpa kalimat diberi tahu.
for (const t of rek.ketukan) {
  const dibahas = nas.kalimat.some((k) => t.t >= k.mulai - 1.5 && t.t <= k.selesai + 1.5);
  if (!dibahas) AWAS(`klik "${t.label}" di ${komp(t.t)} dtk tanpa kalimat di dekatnya: perlu dijelaskan atau pakai ketuk {diam:true}`);
}

// 4e. Klik tidak terlambat dari narasinya (pemilik 22 Des, ep4 1:13: "animasinya terlambat"): tombol yang disebut
// di kalimat (`sorot` = nama tombolnya) diklik paling lambat 1,0 dtk sesudah namanya selesai diucapkan. Saat
// ucapan diperkirakan dari letak nama di kalimat (meleset ±0,1 dtk terhadap hening di audio ep4).
for (const { k, akhir: ujung } of urut) {
  const akhir = k.narasiGabung ? k.selesai : ujung; // satu berkas suara untuk dua kalimat: ujung kalimat ini, bukan ujung berkasnya
  if (!k.sorot || !k.teks.includes(k.sorot)) continue;
  const lama = akhir - k.mulai;
  const ucap = k.mulai + 0.1 + ((lama - 0.35) * (k.teks.indexOf(k.sorot) + k.sorot.length)) / k.teks.length;
  const klik = rek.ketukan.find((t) => !t.sorot && t.t >= k.mulai - 0.2 && t.t <= akhir + 1.5 && t.label.toLowerCase().includes(k.sorot.toLowerCase()));
  // Namanya sudah disorot tepat saat disebut dan kliknya baru diminta di kalimat berikutnya ("Tombol, untuk …" lalu "Klik Tombol"): bukan terlambat.
  const disorot = rek.ketukan.some((t) => t.sorot && t.t >= k.mulai - 0.2 && t.t - ucap <= 1.0 && t.t <= akhir && t.label.toLowerCase().includes(k.sorot.toLowerCase()));
  if (klik && klik.t - ucap > 1.0 && !(disorot && klik.t > akhir))
    GAGAL(`${komp(klik.t)} dtk "${klik.label}": klik ${(klik.t - ucap).toFixed(1)} dtk sesudah namanya disebut (maks 1,0): majukan dengan geser-klik.mjs`);
}

// 4a. Kamera (pemilik 18 Des, pratinjau 3 ep3: "di akhir masih terlalu sering zoom in zoom out"). Meniru
// kelompokKamera di rekaman.ts (konstanta dibaca dari kodenya): kamera menjauh hanya bila jeda
// > JEDA_GABUNG_KAMERA (sambungan bagian tidak lagi); satu kelompok satu perbesaran (ZOOM_DASAR, mundur hanya untuk kotak lebar).
const zoomKetukan = new Map();
{
  const kode = readFileSync("src/komponen/tutorial/rekaman.ts", "utf8");
  const angka = (nama) => Number((kode.match(new RegExp(`${nama} = ([\\d.]+)`)) || [])[1]);
  const JEDA = angka(rek.bingkai === "laptop" ? "JEDA_GABUNG_LAPTOP" : "JEDA_GABUNG_KAMERA"), DASAR = angka("ZOOM_DASAR");
  if (!JEDA || !DASAR) GAGAL("rekaman.ts tanpa JEDA_GABUNG_KAMERA/ZOOM_DASAR: kamera tidak bisa diperiksa");
  else {
    const [mendekat, sebelum, menjauh] = [0.9, 0.25, 0.6];
    const zb = (k) => k.zoom ?? Math.min(1.6, Math.max(1.15, (0.4 * rek.lebar) / Math.max(k.w, 1)));
    const titik = [...rek.ketukan].sort((a, b) => a.t - b.t);
    // Episode bergantian (A03): tiap bagian layar punya kameranya sendiri, jadi kelompoknya putus di antara dua potongan.
    // Potongan yang bersambung (episode layar terus, A24) tetap satu bagian: render tidak memutus kameranya di sana.
    const bagian = (rek.potongan ?? []).reduce((h, p) => { const q = h[h.length - 1]; if (q && Math.abs(p.mulai - q.selesai) < 0.05) q.selesai = p.selesai; else h.push({ ...p }); return h; }, []);
    const bagianLayar = (t) => bagian.findIndex((p) => t >= p.mulai && t < p.selesai);
    const kel = [];
    for (const p of titik) {
      const g = kel[kel.length - 1], q = g?.[g.length - 1];
      const tahan = q ? (q.sorot ? (q.lama ?? 2) : 0.7) : 0;
      if (q && bagianLayar(q.t) === bagianLayar(p.t) && p.t - sebelum - mendekat - (q.t + tahan + menjauh) <= JEDA) g.push(p);
      else kel.push([p]);
    }
    for (const g of kel) {
      const dasar = Math.min(DASAR, Math.max(...g.map(zb)));
      for (const k of g) zoomKetukan.set(k, Math.max(1.1, Math.min(dasar, (1.08 * rek.lebar) / Math.max(k.w, 1))));
    }
    // Maks 3 kali mendekat-menjauh dalam 60 dtk video.
    const mulai = kel.map((g) => g[0].t);
    for (let i = 0; i < mulai.length; i++) {
      const n = mulai.filter((t) => t >= mulai[i] && t < mulai[i] + 60).length;
      if (n > 3) { GAGAL(`${komp(mulai[i])} dtk: kamera mendekat-menjauh ${n} kali dalam 60 dtk (maks 3): kurangi sambungan/jeda`); break; }
    }
    // Di dalam kelompok perbesaran tidak melompat > 0,25× (terlihat seperti zoom in-out).
    for (const g of kel) for (let i = 1; i < g.length; i++) {
      const d = Math.abs(zoomKetukan.get(g[i]) - zoomKetukan.get(g[i - 1]));
      if (d > 0.25) GAGAL(`${komp(g[i].t)} dtk "${g[i].label}": perbesaran melompat ${d.toFixed(2)}× di tengah kelompok`);
    }
    console.log(`Kamera: ${kel.length} kali mendekat-menjauh`);
  }
}

// 4c. Kotak sorot pas dengan elemennya (pemilik 18 Des, pratinjau 3 ep3: "kotak fokusnya tidak sesuai"): tepi
// kotak tidak boleh memotong teks/gambar di bingkai rekaman (garis 3 px di dalam DAN di luar tepi sama-sama
// melintasi isi = kotak memotong konten, atau elemennya tidak tampil di layar).
{
  const mp4 = `public/rekaman/${id}.mp4`;
  if (existsSync(mp4)) {
    const W = rek.lebar, H = rek.tinggi;
    for (const k of rek.ketukan.filter((k) => k.sorot)) {
      const buf = execFileSync("ffmpeg", ["-v", "error", "-ss", String(k.t + 0.15), "-i", mp4, "-frames:v", "1", "-vf", `scale=${W}:${H},format=gray`, "-f", "rawvideo", "-"]);
      const px = (x, y) => buf[Math.min(H - 1, Math.max(0, Math.round(y))) * W + Math.min(W - 1, Math.max(0, Math.round(x)))];
      const garis = (x0, y0, x1, y1) => {
        const n = Math.max(2, Math.round(Math.hypot(x1 - x0, y1 - y0)));
        let lompat = 0, sebelum = px(x0, y0);
        for (let i = 1; i < n; i++) { const v = px(x0 + ((x1 - x0) * i) / (n - 1), y0 + ((y1 - y0) * i) / (n - 1)); if (Math.abs(v - sebelum) > 40) lompat++; sebelum = v; }
        // Tepi tegak sorot pendek (potongan nomor, A35): garis yang membelah huruf selalu berganti minimal dua kali (masuk dan keluar); satu kali = hanya menyentuh pinggir huruf.
        if (x0 === x1 && n < 40 && lompat < 2) return 0;
        return lompat / n;
      };
      const { x, y, w, h } = k;
      const tepi = {
        atas: (o) => garis(x, y + o, x + w, y + o), bawah: (o) => garis(x, y + h + o, x + w, y + h + o),
        kiri: (o) => garis(x + o, y, x + o, y + h), kanan: (o) => garis(x + w + o, y, x + w + o, y + h),
      };
      for (const [nama, f] of Object.entries(tepi)) {
        if (k.rapat && (nama === "kiri" || nama === "kanan")) continue; // tanpa garis tegak
        // Elemen menempel tepi layar (mis. tab paling kanan): di luarnya tidak ada isi yang bisa terpotong.
        if ((nama === "kiri" && x <= 1) || (nama === "kanan" && x + w >= W - 1)) continue;
        // f(0): baris teks yang rapat (stiker barcode, sela 2 px) = tepinya tepat di sela, jadi tidak memotong apa pun.
        const skor = Math.min(f(-3), f(0), f(3));
        if (skor > 0.02) GAGAL(`${komp(k.t)} dtk "${k.label}": tepi ${nama} kotak memotong isi layar (skor ${skor.toFixed(2)}): kotak tidak pas dengan elemennya, atau elemennya tidak tampil`);
      }
    }
  }
}

// 4d. Layar error/kosong-sementara/"Memuat…" (ep4 19 Des) di rekaman (pemilik 18 Des, pratinjau 3 ep3: "1:13 tampilan error"): OCR
// bingkai tiap 0,5 dtk dalam potongan. Butuh tesseract (cloud); tanpa itu AWAS dan cek di cloud.
{
  const mp4 = `public/rekaman/${id}.mp4`;
  let ada = false;
  // Bahasa "ind" wajib: tanpa itu tesseract diam-diam tak membaca apa pun (19 Des, ep4: 4d sempat lolos kosong).
  try { ada = /\bind\b/.test(execFileSync("tesseract", ["--list-langs"], { stdio: ["ignore", "pipe", "pipe"] }).toString()); } catch {}
  if (!ada) lengkap = false, AWAS("tesseract + bahasa ind (apt tesseract-ocr-ind) tidak ada: cek layar error (4d) dilewati, jalankan cek-sop di cloud");
  else if (existsSync(mp4)) {
    // "Mencari…" di bawah kotak cari, "Menghitung ulang…", dan sejenisnya = keadaan menunggu, sama dengan "Memuat" (A03).
    // 4r. Data pribadi terbaca di layar (26 Des 2026: YouTube menghapus A12 karena nomor WA + password di chat contoh, TikTok menghapus ep13 karena
    // informasi pribadi, padahal datanya fiktif). Nomor HP, password, email, alamat jalan, kode pos, resi, dan rekening wajib jadi titik
    // (samarkan-data.py, atau samarkan-video.py untuk rekaman jadi). Titik kerap terbaca OCR sebagai 0000, 220 (A15), atau ..oooo: bukan temuan. Video jadi: cek-data-pribadi.py.
    // Nomor dokumen Kelolify (tahun 24-29, bulan, tanggal, 4 angka urut, mis. INV2612270001) yang huruf depannya terpisah di OCR = bukan data pribadi (A35).
    const DOKUMEN = /^2[4-9](?:0[1-9]|1[0-2])(?:0[1-9]|[12]\d|3[01])\d{4}$/;
    const PRIBADI = /(?<![\d.])(?:\+?62[ -]?|0)8\d{2}[ -]?\d{3,}|[\w.]+@[\w-]+\.\w+|\b[Pp]ass(?:word)?(?: ?:| (?:menjadi|adalah)) ?(?=\S*\d)\w{6,}|\bJ(?:l|alan)\.? [A-Z]\w+(?: \w+)? No\.? ?\d+|\bJ[XPT][A-Z]?\d{8,}|\bJNE(?=[O0]*[1-9])[\dO]{6,}|(?<![\d.])[1-9]\d{9,15}(?![\d.])|(?:Barat|Tengah|Timur|Jakarta|Banten|Bali|Yogyakarta)[.,]? \d{5}\b/g, terlihat = new Map();
    for (const [t, isi] of bacaLayar(mp4, Math.max(0, nas.potong.mulai), nas.potong.selesai)) for (const { 0: m, index } of isi.matchAll(PRIBADI)) if (!terlihat.has(m) && !DOKUMEN.test(m) && !/[0oO]{4,}$|^08\d\d[02]{1,3}$/.test(m) && !/^[.oOcs]{3,}/.test(isi.slice(index + m.length))) terlihat.set(m, t);
    if (terlihat.size) GAGAL(`data pribadi terbaca di layar: ${[...terlihat].slice(0, 8).map(([m, t]) => `${komp(t)} "${m}"`).join(", ")}${terlihat.size > 8 ? `, dan ${terlihat.size - 8} lagi` : ""}. Ganti dengan titik lewat scripts/rekam/samarkan-data.py (SOP 5ah)`);
    const POLA = /\b(error|gagal|galat|terjadi kesalahan|something went wrong|not found|tidak ditemukan|pilih minimal|memuat|[0O] dari \d+ item dipilih)\b|\bme(ncari|nghitung|meriksa|mproses|nyimpan|nyiapkan|ngirim|mbuat|nerbitkan)( \w+)? ?(\.{2,3}|…)/i;
    for (const [t, isi] of bacaLayar(mp4, Math.max(0, nas.potong.mulai), nas.potong.selesai)) {
      // "Gagal (0)" = nama status di papan PreOrder (chip dan tombolnya), bukan pesan error.
      // "tandai ready, gagal produksi" di keterangan izin admin dan "gagal kirim" di daftar Log Aktivitas (A15) juga nama fitur; "bila tinjauan gagal" = peringatan TikTok Shop sebelum SKU disamakan (A20).
      // "1 baris tidak ditemukan: Moka / S" = isi pratinjau tempel yang memang diterangkan narasi (A06).
      // "Gagal Produksi", "Batalkan Gagal", dan badge GAGAL di Detail Produksi = fitur barang gagal diproduksi (A07), bukan pesan error.
      // "Brand tidak ditemukan. + Buat brand "…"" = tawaran membuat merek baru di form produk (A04, A05), bukan pesan error.
      // Halaman 404 toko "Halaman tidak ditemukan. Alamat ini tidak ada, …" = akibat rail dimatikan yang memang diterangkan narasi (A25).
      // "Error 1" dan "Baris 4 · Error — kolom …" = golongan baris di Hasil pemeriksaan import stok, diterangkan narasi (A19).
      // "Dikonfirmasi  Ditolak  Gagal" = deretan saringan di tab Pembeli umum, (A09), bukan pesan error.
      // "Gagal bila saldo merek sudah terpakai" = keterangan tetap di lembar Batalkan Retur Produksi, dibahas narasi (A22).
      // Keterangan tetap di form promo, voucher ongkir, bundling, dan kolom cari Diskon Grosir (A13), bukan pesan error.
      // "Gagal dikirim ke Shopee" = baris di Ringkasan Shopee, dan tombol "Sedang memeriksa…" sesudah Periksa Semua Sekarang, keduanya diterangkan narasi (A37).
      // "pratinjau tidak memuat katalog", isi panduan kode akses Meta, dan status Gagal yang diterangkan narasi (A28), bukan pesan error.
      // Tab "Pengiriman Gagal" dan label pesanan "Gagal diatur", "Gagal dijemput" di Pesanan Marketplace, diterangkan narasi (A20 baru), bukan pesan error.
      // "Rentang yang tidak memuat tanggal 1 tidak memuat koreksinya" = keterangan tetap di Komisi Admin, disorot narasi (A40), bukan layar yang belum terisi.
      const m = isi.replace(/perlu konfirmasi \(\d+\)\s*(dikonfirmasi\s*)?(ditolak\s*)?gagal\b/gi, "").replace(/gagal\s*[(\[{]\s*[\dOo]+\s*[)\]}]/gi, "").replace(/(gagal produksi|gagal kirim|pengiriman gagal|gagal (diatur|dijemp\w*)|(bila|kalau) tinjauan gagal|(batalkan|tandai) gagal|tandai ready,? gagal|porsi yang gagal|pcs gagal dibanding|detail produksi\s+gagal\b)/gi, "").replace(/\d+ baris tidak ditemukan/gi, "").replace(/halaman tidak ditemukan(?=\s*alamat ini tidak ada)/gi, "").replace(/(brand|kategori|segmen) tidak ditemukan(?=.{0,20}buat \1)/gi, "")
          .replace(/memuat\s+tanggal 1|tidak\s+memuat\s+koreksi|bukan pesan gagal di|harus memuat minimal satu barang|pilih minimal 2 produk|mengetik untuk mencari|gagal bila saldo merek|masih\s+memuat|memuat\s+(lebih banyak|alamat penerima)|memuat\s+katalog\.|memuat halaman dan akun instagram|portofolio bisnis yang\s+memuat|kini memuat ketiga aset|kalau gagal|gagal\s+foto produk ini tidak bisa|gagal dikirim ke|sedang memeriksa ?(stok|\.|…)/gi, "").replace(/\bError ?[\dOo]\b/g, "").replace(/Baris \d+ ?\W ?Error(?=.{0,12}kolom)/g, "").match(POLA);
      if (m) GAGAL(`${komp(t)} dtk: layar memuat "${m[0]}" (tampilan error/belum terisi): buang bingkainya (BUANG) atau rekam ulang`);
    }
  }
}

/**
 * Tulisan di tiap layar yang berbeda, dua bingkai per detik: [[detik, tulisan], …]. Hasilnya disimpan per isi rekaman di out/.cek/, jadi cek
 * ulang sesudah naskah, letak kotak, atau template berubah tidak membaca layar yang sama lagi (A03: ±3 menit).
 */
function bacaLayar(mp4, a, b) {
  const kunci = createHash("sha1").update(readFileSync(mp4)).update(JSON.stringify([1, a, b, rek.potongan ?? null])).digest("hex");
  const simpanan = `out/.cek/layar-${kunci}.json`;
  if (existsSync(simpanan)) return JSON.parse(readFileSync(simpanan, "utf8"));
  const dir = mkdtempSync(`${tmpdir()}/cek-sop-`);
  // Layar yang diam cukup dibaca sekali: buang bingkai yang sama dengan bingkai terakhir yang disimpan (rekaman 8 menit: ±970 → ±270 bingkai).
  // Bagian analogi (A03) tidak memakai rekaman, jadi bingkainya juga dibuang.
  const w = 98, h = 212, n = w * h;
  const kecil = execFileSync("ffmpeg", ["-v", "error", "-ss", String(a), "-to", String(b), "-i", mp4,
    "-filter_complex", `[0:v]fps=2,format=gray,split[besar][x];[x]scale=${w}:${h}:flags=area[kecil]`,
    "-map", "[besar]", "-compression_level", "1", `${dir}/b%04d.png`, "-map", "[kecil]", "-f", "rawvideo", "-"], { maxBuffer: 4e8 });
  const baca = [];
  let simpan = -1;
  for (let i = 0; (i + 1) * n <= kecil.length; i++) {
    const t = a + i / 2;
    let beda = Infinity;
    if (simpan >= 0) {
      let terbesar = 0;
      // Tulisan kecil yang berganti tidak terasa di rata-rata satu layar: bandingkan per petak 14 × 15 titik.
      for (let py = 0; py < h; py += 15) for (let px = 0; px < w; px += 14) {
        let j = 0, c = 0;
        for (let y = py; y < Math.min(h, py + 15); y++) for (let x = px; x < Math.min(w, px + 14); x++) { j += Math.abs(kecil[i * n + y * w + x] - kecil[simpan * n + y * w + x]); c++; }
        terbesar = Math.max(terbesar, j / c);
      }
      beda = terbesar;
    }
    const layar = !rek.potongan || rek.potongan.some((p) => t >= p.mulai - 0.5 && t <= p.selesai + 0.5);
    if (!layar || beda <= 1.5) continue;
    simpan = i;
    baca.push([t, `b${String(i + 1).padStart(4, "0")}.png`]);
  }
  // Satu berkas tulisan per bingkai (b0001.png.txt); gagal membaca satu bingkai = gagal semuanya, bukan dilewati diam-diam.
  execFileSync("xargs", ["-P", "4", "-I{}", "tesseract", "{}", "{}", "-l", "ind"], { cwd: dir, input: baca.map(([, f]) => f).join("\n"), env: { ...process.env, OMP_THREAD_LIMIT: "1" }, stdio: ["pipe", "ignore", "ignore"] });
  const hasil = baca.map(([t, f]) => [t, readFileSync(`${dir}/${f}.txt`, "utf8").replace(/\s+/g, " ").trim()]);
  rmSync(dir, { recursive: true, force: true });
  mkdirSync("out/.cek", { recursive: true });
  writeFileSync(simpanan, JSON.stringify(hasil));
  return hasil;
}

// 4k. Dua kotak kuning tidak boleh tampil bersamaan (ep9 23 Des 2026: kotak alamat muncul sebelum tombol sebelumnya
// diklik). Rentang tampil meniru KotakSorot di LayarRekaman.tsx: sorot mulai 1,0 dtk sebelum t, selesai sebelum kotak berikutnya.
if (id >= "09") {
  const awal = (k, seb) => k.t + (k.segera ? 0 : Math.min(-0.13, Math.max((k.tampilSejak ?? -Infinity) - k.t, seb && !seb.sorot ? seb.t + (k.sorot ? 0.47 : 0.12) - k.t : -Infinity, k.sorot ? -1.0 : -(k.dahulu ?? 0.5))));
  const kt = rek.ketukan;
  const tampil = kt.map((k, i) => {
    const batas = k.sorot && kt[i + 1] ? awal(kt[i + 1], k) : Infinity;
    return { k, a: awal(k, kt[i - 1]), b: k.sorot ? Math.min(k.t + (k.lama ?? 2) + 0.4, batas) : k.t + (k.segera ? 0.42 : 0.06) };
  });
  for (let i = 1; i < tampil.length; i++) {
    const lebih = tampil[i - 1].b - tampil[i].a;
    if (lebih > 0.25) GAGAL(`${komp(tampil[i].k.t)} dtk: kotak "${tampil[i - 1].k.label}" dan "${tampil[i].k.label}" tampil bersamaan ${lebih.toFixed(2)} dtk`);
  }
}

// 4m. Rekaman tanpa penanda warna membuat merah toko tampil jingga di render (ep12, sesudah video disusun ulang lewat rawvideo).
if (id >= "12" && existsSync(`public/${nas.rekaman}.mp4`)) {
  const warna = execFileSync("ffprobe", ["-v", "error", "-select_streams", "v", "-show_entries", "stream=color_space", "-of", "csv=p=0", `public/${nas.rekaman}.mp4`]).toString().trim();
  if (!warna || warna.startsWith("unknown")) GAGAL("rekaman tanpa penanda warna (color_space): warna bergeser. Tambahkan -bsf:v h264_metadata=matrix_coefficients=5:video_full_range_flag=0");
}

// 4l. Kotak tidak boleh tampil sebelum layar yang ditunjuknya siap (ep12 23 Des, "animasi terlambat": kotak sudah menyala saat labelnya
// belum berganti atau halamannya masih bergulir). Isi kotak saat ditunjuk dibandingkan dengan isinya saat kotak mulai tampil.
if (id >= "12" && existsSync(`public/${nas.rekaman}.mp4`)) {
  const L = rek.lebar, T = rek.tinggi, B = L * T;
  const { stdout } = spawnSync("ffmpeg", ["-v", "error", "-i", `public/${nas.rekaman}.mp4`, "-vf", `fps=10,scale=${L}:${T},format=gray`, "-f", "rawvideo", "-"], { maxBuffer: 4e9 });
  const kt = rek.ketukan;
  kt.forEach((k, i) => {
    const seb = kt[i - 1];
    const awal = Math.max(k.tampilSejak ?? -1, seb && !seb.sorot ? seb.t + (k.sorot ? 0.47 : 0.12) : -1, k.t - (k.sorot ? 1 : (k.dahulu ?? 0.5)));
    if (k.segera) return;
    const f0 = Math.ceil((awal + 0.07) * 10), f1 = Math.round((k.t + (k.sorot ? 0.15 : -0.15)) * 10);
    let beda = 0, n = 0;
    for (let y = Math.max(0, Math.round(k.y)); y < Math.min(T, k.y + k.h); y++) for (let x = Math.max(0, Math.round(k.x)); x < Math.min(L, k.x + k.w); x++) { beda += Math.abs(stdout[f0 * B + y * L + x] - stdout[f1 * B + y * L + x]); n++; }
    if (f1 > f0 && beda / n > 4) GAGAL(`${komp(awal)} dtk "${k.label}": kotak tampil sebelum isinya siap (beri tampilSejak)`);
    // 5j(b). Garis atas/bawah kotak tidak boleh memotong tulisan di baris sebelahnya (ep13: "Ongkir" di atas Kredit DP). Tulisan = banyak
    // pergantian terang-gelap pada baris piksel yang ditempati garis; garis tepi kartu hanya memberi 2-4.
    if (id >= "13") for (const [nama, dari, sampai] of [["atas", k.y - 3.5, k.y - 0.5], ["bawah", k.y + k.h + 0.5, k.y + k.h + 3.5]]) {
      let paling = 0;
      for (let y = Math.max(0, Math.round(dari)); y < Math.min(T, Math.round(sampai)); y++) {
        let ganti = 0;
        for (let x = Math.max(1, Math.round(k.x)); x < Math.min(L, k.x + k.w); x++) if (Math.abs(stdout[f1 * B + y * L + x] - stdout[f1 * B + y * L + x - 1]) > 25) ganti++;
        paling = Math.max(paling, ganti);
      }
      if (paling >= 8) GAGAL(`${komp(k.t)} dtk "${k.label}": garis ${nama} kotak memotong tulisan (${paling} pergantian), kecilkan atau geser kotaknya`);
    }
    // 5ac. Kotak sorot juga tidak boleh tersisa sesudah isinya berganti atau halamannya bergeser (ep13).
    if (id >= "13" && k.sorot) {
      const kotakBerikut = kt[i + 1] ? Math.max(kt[i + 1].tampilSejak ?? -1, kt[i + 1].t - (kt[i + 1].sorot ? 1 : (kt[i + 1].dahulu ?? 0.5))) : Infinity;
      const f2 = Math.floor((Math.min(k.t + (k.lama ?? 2) + 0.4, kotakBerikut, k.tampilSampai ?? Infinity) - 0.05) * 10), fa = Math.ceil(k.t * 10);
      let b2 = 0;
      for (let y = Math.max(0, Math.round(k.y)); y < Math.min(T, k.y + k.h); y++) for (let x = Math.max(0, Math.round(k.x)); x < Math.min(L, k.x + k.w); x++) b2 += Math.abs(stdout[f2 * B + y * L + x] - stdout[fa * B + y * L + x]);
      if (f2 > fa && b2 / n > 4) GAGAL(`${komp(k.t)} dtk "${k.label}": kotak tersisa sesudah isinya berganti (jalankan scripts/rekam/tampil-sampai.py ${id})`);
    }
  });
}

// 4b. Zona tertutup (pemilik 18 Des, pratinjau ep3): elemen yang diklik/disorot tidak boleh berada di bawah
// subtitle atau di bawah bar langkah saat kamera zoom. Meniru hitungan kamera di LayarRekaman.tsx (konstanta dibaca
// dari kodenya supaya tidak menyimpang).
{
  const kode = readFileSync("src/komponen/tutorial/rekaman.ts", "utf8");
  const angka = (nama) => Number((kode.match(new RegExp(`${nama} = (\\d+)`)) || [])[1]);
  const batasBawah = angka("BATAS_FOKUS_BAWAH"), batasAtas = angka("BATAS_FOKUS_ATAS");
  if (!batasBawah || !batasAtas) GAGAL("rekaman.ts tanpa BATAS_FOKUS_BAWAH/ATAS: kamera bisa mendorong tombol ke bawah subtitle/bar langkah");
  else if (!nas.bentuk) { // letak khusus per bentuk (A06) diperiksa 4n dengan kode template yang sebenarnya
    const W = 1080, H = 1920, lebarHP = rek.bingkai === "laptop" ? 1000 : 700, atas = 330, bezel = 18, bilah = 70, pusatY = 880;
    const ZONA_SUB = 1290, ZONA_BAR = 345; // subtitle mulai ±1290 px; bar langkah berakhir ±345 px
    const sk = (lebarHP - bezel * 2) / rek.lebar;
    const tinggiHP = rek.tinggi * sk + bilah + bezel * 2;
    const oy = atas + bezel + bilah;
    for (const t of rek.ketukan) {
      const s = zoomKetukan.get(t) ?? t.zoom ?? Math.min(1.6, Math.max(1.15, (0.4 * rek.lebar) / Math.max(t.w, 1)));
      const py = oy + (t.fokusY ?? t.y + t.h / 2) * sk;
      let ty = (1 - s) * py + (pusatY - py);
      const [a0, a1] = [atas, atas + tinggiHP];
      const [mn, mx] = s * (a1 - a0) <= H ? [-s * a0, H - s * a1] : [H - s * a1, -s * a0];
      ty = Math.min(mx, Math.max(mn, ty));
      const f = s * py + ty;
      ty -= Math.max(0, f - batasBawah) - Math.max(0, batasAtas - f);
      const atasKotak = s * (oy + t.y * sk) + ty, bawahKotak = s * (oy + (t.y + t.h) * sk) + ty;
      if (bawahKotak > ZONA_SUB) GAGAL(`${komp(t.t)} dtk "${t.label}": kotak sampai ${Math.round(bawahKotak)} px, tertutup subtitle (mulai ${ZONA_SUB})`);
      if (atasKotak < ZONA_BAR) GAGAL(`${komp(t.t)} dtk "${t.label}": kotak mulai ${Math.round(atasKotak)} px, tertutup bar langkah (sampai ${ZONA_BAR})`);
    }
  }
}

// 4n. Kotak tidak boleh tertutup bar langkah/subtitle selama ia tampil, termasuk saat kamera sedang bergeser (A03, 24 Des 2026: kotak ikut
// terseret ke bawah bar langkah di ekor tampilnya; 4b hanya melihat posisi akhirnya). Memakai kode template yang sebenarnya, bukan tiruan.
{
  const M = await muatTemplate();
  for (const bentuk of bentukEpisode(nas)) for (const data of potonganLayar(rek, bentuk)) {
    const barLangkah = M.tataLayar(data).barLangkah, ket = nas.bentuk ? ` (${bentuk})` : "";
    const sk = M.ukuranLayarRekaman(data).skala;
    data.ketukan.forEach((k, i) => {
      const { awal, ekor, pudar } = M.rentangKotak(data, i);
      let tertutup = 0, paling = 0, zona = "";
      for (let d = awal + 0.05; d < ekor + pudar * 0.6; d += 1 / 60) {
        const t = k.t + d, { kam, ty, oy } = M.letakKamera(data, t);
        const atas = kam.skala * (oy + k.y * sk) + ty, bawah = kam.skala * (oy + (k.y + k.h) * sk) + ty;
        const lebih = Math.max(barLangkah - atas, bawah - atasSubtitle(M, nas.kalimat, t, bentuk));
        if (lebih > 6) { tertutup += 1 / 60; if (lebih > paling) { paling = lebih; zona = barLangkah - atas === lebih ? "bar langkah" : "subtitle"; } }
      }
      if (tertutup > 0.1) GAGAL(`${komp(k.t)} dtk "${k.label}": kotak tertutup ${zona} ${tertutup.toFixed(2)} dtk (sampai ${Math.round(paling)} px) selama tampil${ket}`);
      // Layar laptop di video tegak diperbesar jauh (A06): kotaknya juga tidak boleh keluar di kiri atau kanan.
      if (nas.bentuk) {
        const { kam, tx, ox } = M.letakKamera(data, k.t), kiri = kam.skala * (ox + k.x * sk) + tx, kanan = kam.skala * (ox + (k.x + k.w) * sk) + tx;
        if (kiri < -6 || kanan > M.tataLayar(data).lebar + 6) GAGAL(`${komp(k.t)} dtk "${k.label}": kotak keluar dari video di ${kiri < -6 ? "kiri" : "kanan"}${ket}`);
      }
      if (k.sorot && ekor + pudar - awal < 0.55) GAGAL(`${komp(k.t)} dtk "${k.label}": kotak sorot hanya tampil ${(ekor + pudar - awal).toFixed(2)} dtk (jalankan panjangkan-sorot.py atau gabungkan)`);
    });
  }
  // 4o. Kamera tidak menunggu di layar kosong sesudah klik (A03, 24 Des 2026).
  const mp4 = `public/rekaman/${id}.mp4`;
  if (existsSync(mp4)) for (const { sebelum, kt, mulai, lama } of layarKosong(nas, rek, M, mp4))
    if (lama > 0.9) GAGAL(`${komp(mulai)} dtk: layar yang terlihat kosong ${lama.toFixed(1)} dtk sesudah "${sebelum.label}", sebelum "${kt.label}": jalankan scripts/kamera-kosong.mjs`);
}

// 5. Kode: caption tanpa stabilo, musik rata, render satu versi.
const teks = readFileSync("src/komponen/tutorial/TeksTutorial.tsx", "utf8");
const sub = teks.slice(teks.indexOf("export const SubtitleKalimat"));
if (/<Stabilo/.test(sub)) GAGAL("caption memakai sapuan stabilo kuning (dilarang pemilik 18 Des)");
const ep = readFileSync("src/video/tutorial/EpisodeTutorial.tsx", "utf8");
if (!/saatNarasi=\{VOLUME_MUSIK_TUTORIAL\}/.test(ep)) GAGAL("musik latar tidak rata (saatNarasi harus = VOLUME_MUSIK_TUTORIAL)");
if (!/potongLagu=/.test(ep)) GAGAL("musik latar diulang tanpa potongLagu: ada lubang hening di titik ulang");
// Episode admin mendalam (> 8 menit) ditutup bagian tanya jawab (pemilik 2 Jan 2027, A40).
if (nas.seri === "admin" && Number(/^A(\d+)/.exec(nas.id)?.[1]) >= 40 && nas.potong?.selesai > 480 && !nas.langkah.some((l) => /tanya jawab/i.test(l.judul)))
  AWAS('episode admin di atas 8 menit belum punya langkah "Tanya jawab" sebelum rangkuman (SOP §9)');
// Salam di narasi terakhir = salam di layar penutup (ep5, 23 Des 2026: suara "jualan", layar "belanja").
const salamSuara = narasi.at(-1)?.teks.match(/Selamat \p{L}+/iu)?.[0].toLowerCase();
const salamLayar = (nas.salam ?? "Selamat belanja!").toLowerCase();
if (salamSuara && !salamLayar.startsWith(salamSuara)) GAGAL(`salam penutup beda: suara "${salamSuara}", layar "${salamLayar}"`);
const render = readFileSync("scripts/render-tutorial.mjs", "utf8");
if (/tanpa-narasi`\]\]/.test(render) || /Tutorial-\$\{ep\.id\}-tanpa-narasi`, `\$\{ep\.id\}-tanpa-narasi`\]/.test(render))
  GAGAL("render-tutorial merender versi tanpa narasi (SOP: satu versi bernarasi)");

console.log(`\nCek SOP ${id}: ${gagal} GAGAL, ${awas} AWAS`);
console.log("Cek mata wajib (laporkan per butir): nama profil Rima, login tanpa blur, kotak/titik klik per frame, nada narasi.");
if (!gagal && lengkap) {
  mkdirSync("out/.cek", { recursive: true });
  writeFileSync(tandaLolos(id), `${new Date().toISOString()}, 0 GAGAL, ${awas} AWAS\n`);
}
process.exit(gagal ? 1 : 0);
