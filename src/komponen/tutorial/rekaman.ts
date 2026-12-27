/**
 * Data rekaman layar toko demo (ditulis `scripts/rekam/*.cjs`, skill `ui-demo`) dan hitungan murni
 * yang dipakai komponen tutorial: kamera, ketukan, dan volume musik.
 *
 * Semua waktu dalam DETIK sejak rekaman mulai (sama dengan waktu di video rekaman: diuji 17 Des 2026,
 * ketukan jatuh pada frame yang sama). Semua posisi dalam piksel CSS viewport HP (390 × 844).
 */
import { interpolate } from "remotion";
import { UKURAN_VIDEO, type BentukVideo } from "../../brand/format";
import { PRESET_GERAK } from "../gerak";

export type Ketukan = {
  /** Detik ketukan terjadi. */
  t: number;
  x: number;
  y: number;
  w: number;
  h: number;
  /** Nama tombol persis seperti di layar. */
  label: string;
  /** Perbesaran kamera saat mendekat. Kosong = dihitung dari ukuran elemen; 1 = tanpa zoom. */
  zoom?: number;
  /**
   * Hanya sorot, tanpa ketukan: kamera mendekat dan kotak stabilo tampil `lama` detik, tanpa titik
   * sentuh dan tanpa efek suara ketuk. Untuk menunjuk info di layar (tanggal tutup PO, harga).
   */
  sorot?: boolean;
  /** Sorot potongan nomor ("0001" di INV2612270001): hanya garis atas dan bawah, karena garis tegak pasti menutup huruf di sebelahnya. */
  rapat?: boolean;
  /**
   * Tombol baru terlihat tepat saat ditekan (mis. Playwright menggulir otomatis saat tap): kotak dan titik
   * sentuh tampil mulai saat ketukan, tanpa ancang-ancang, supaya tidak melayang di posisi yang salah.
   */
  segera?: boolean;
  /** Kotak dan titik baru tampil mulai detik ini (halaman masih bergeser sebelumnya). */
  tampilSejak?: number;
  /** Kotak sorot sudah hilang pada detik ini (isinya berganti atau halaman bergeser sesudahnya); diisi scripts/rekam/tampil-sampai.py. */
  tampilSampai?: number;
  /** Kotak klik tampil sekian detik sebelum ditekan (bawaan 0,5). Kamera ikut tiba lebih awal. */
  dahulu?: number;
  /** Kamera berangkat ke sini mulai detik ini, lebih awal dari biasanya: tempat sebelumnya sudah kosong; diisi scripts/kamera-kosong.mjs. */
  kameraSejak?: number;
  /** Pusat pandang kamera (px CSS layar) bila bukan tengah kotak: benda di atas/bawah kotak ikut terlihat (label barang di atas hasil scan, A21). */
  fokusY?: number;
  /** Lama tahan sorotan (detik) untuk `sorot`. Bawaan 2. */
  lama?: number;
  /** Tarik (mis. isi ke bawah seperti Excel): kursor menekan di elemen ini saat `t`, lalu bergerak ke titik ini selama `lama` detik. */
  seret?: { x: number; y: number; lama: number };
};

/** Lama kamera ditahan sesudah ketukan/sorotan. */
export const lamaTahan = (k: Ketukan) => (k.sorot ? (k.lama ?? 2) : TEMPO_KAMERA.tahan);

export type Langkah = { nomor: number; judul: string; mulai: number };

export type DataRekaman = {
  /** Lebar & tinggi viewport CSS saat merekam (390 × 844). */
  lebar: number;
  tinggi: number;
  durasi: number;
  langkah: Langkah[];
  ketukan: Ketukan[];
  /** Detik sambungan antar bagian rekaman (gabung-rekaman); kamera menjauh di sini. */
  sambungan?: number[];
  /** Bingkai layar: bawaan HP; "laptop" = jendela browser lebar (ep11, halaman Seller Center dibuka di laptop). */
  bingkai?: "hp" | "laptop";
  /** Khusus laptop: nama situs di bilah alamat mulai detik `t`. */
  situs?: { t: number; nama: string }[];
  /** Warna bilah status HP mengikuti layar (mis. layar utama berwarna). Mulai `t`, melebur 0,28 dtk. Kosong = putih. */
  bilahStatus?: { t: number; latar: string; teks: string }[];
  /** Potongan layar di episode yang bergantian dengan analogi (A03); di luarnya gambar rekaman hanya ditahan. */
  potongan?: { mulai: number; selesai: number }[];
  /** Penunjuk klik: bawaan titik sentuh (jari di HP); "kursor" = panah tetikus (A06, dikerjakan di laptop). */
  penunjuk?: "sentuh" | "kursor";
  /** Penyesuaian letak per bentuk video (A06 dirender mendatar dan tegak dari rekaman yang sama). */
  tampilan?: Partial<Record<BentukVideo, Partial<TataLayar>>>;
  /** Bentuk video yang sedang dirender/dicek. Diisi template dan skrip cek, bukan perekam. Kosong = tegak. */
  bentuk?: BentukVideo;
  /** Detik potongan ini berganti ke bagian lain: kamera tidak menjauh lagi bila sisa waktunya < `SISA_MENJAUH`. */
  akhir?: number;
};

/** Letak layar rekaman dan batas teks di sekitarnya (piksel video). Satu sumber untuk template, cek-sop, dan kamera-kosong. */
export type TataLayar = {
  atas: number;
  lebarBingkai: number;
  /** Tinggi bilah status HP atau bilah alamat laptop. */
  bilah: number;
  /** Titik di video tempat elemen yang diklik dibawa saat zoom. */
  pusat: { x: number; y: number };
  /** Pusat elemen yang diklik dijaga di antara dua garis ini, supaya tidak tertutup bar langkah/subtitle. */
  fokusAtas: number;
  fokusBawah: number;
  /** Tepi bawah bar langkah. */
  barLangkah: number;
  /** Perbesaran satu kelompok kamera; kosong = `ZOOM_DASAR` ke bawah. */
  zoomDasar?: number;
};
/** Lebar bingkai bawaan: HP 700 px, laptop 1000 px (layar 600 px CSS tetap terbaca). */
export const LEBAR_BINGKAI = { hp: 700, laptop: 1000 } as const;
/** Titik fokus kamera (pusat elemen yang diketuk/disorot) tidak boleh lebih rendah dari ini saat zoom:
 *  subtitle mulai ±1300 px. Dicek juga oleh scripts/cek-sop.mjs (butir zona subtitle). */
export const BATAS_FOKUS_BAWAH = 920;
/** Batas atas titik fokus saat zoom: bar langkah berakhir ±340 px. */
export const BATAS_FOKUS_ATAS = 520;
const TATA: Record<BentukVideo, Omit<TataLayar, "lebarBingkai">> = {
  tegak: { atas: 330, bilah: 70, pusat: { x: 540, y: 880 }, fokusAtas: BATAS_FOKUS_ATAS, fokusBawah: BATAS_FOKUS_BAWAH, barLangkah: 345 },
  mendatar: { atas: 116, bilah: 48, pusat: { x: 960, y: 520 }, fokusAtas: 300, fokusBawah: 720, barLangkah: 100 },
};
export const tataLayar = (data: DataRekaman): TataLayar & { lebar: number; tinggi: number } => {
  const bentuk = data.bentuk ?? "tegak";
  const lebarBingkai = bentuk === "mendatar" ? 1320 : LEBAR_BINGKAI[data.bingkai ?? "hp"];
  return { ...UKURAN_VIDEO[bentuk], ...TATA[bentuk], lebarBingkai, ...data.tampilan?.[bentuk] };
};
/** Tepi atas subtitle (piksel video) untuk satu kalimat; kalimat panjang satu baris lebih tinggi. Kosong = tidak ada subtitle. */
export const atasSubtitleTeks = (teks: string, bentuk: BentukVideo = "tegak") =>
  bentuk === "mendatar" ? (teks.length > 66 ? 912 : teks ? 962 : 1080) : teks.length > 62 ? 1264 : teks ? 1290 : 1920;

/** Sisa waktu terpendek (detik) sesudah kamera selesai menahan supaya masih pantas menjauh sebelum bagiannya berganti. */
export const SISA_MENJAUH = 2;

/** Kalimat narasi/subtitle. `mulai`/`selesai` dalam detik rekaman. */
export type Kalimat = {
  teks: string;
  /** Satu kata/frasa di `teks` yang disapu stabilo (nama tombol, angka). */
  sorot?: string;
  mulai: number;
  selesai: number;
  /** Berkas narasi kalimat ini di `public/` (mis. `suara/tutorial/00-contoh/01.mp3`). */
  narasi?: string;
  /** Episode bergantian (A03): kalimat ini tampil di atas adegan analogi atau layar Kelolify. Kosong = layar. */
  tampilan?: "analogi" | "layar";
  /** Kelompok langkahnya; untuk analogi = id di `src/video/tutorial/analogi/daftar.ts`. */
  adegan?: string;
  /** Chat pelanggan yang tampil di atas layar HP (detik sejak kalimat ini mulai). */
  chat?: { nama: string; pesan: string; jam: string; mulai: number; lama: number };
};

/** Tempo kamera (detik relatif terhadap ketukan). */
export const TEMPO_KAMERA = { mendekat: 0.9, sebelum: 0.25, tahan: 0.7, menjauh: 0.6 } as const;

/** Perbesaran bawaan: elemen kira-kira mengisi 40% lebar layar, dijepit 1,15–1,6× (lebih dari itu
 *  HP menutupi bar langkah dan penonton kehilangan konteks layar). */
export const zoomBawaan = (k: Ketukan, lebarViewport: number) =>
  Math.min(1.6, Math.max(1.15, (0.4 * lebarViewport) / Math.max(k.w, 1)));

/**
 * Kemajuan kamera 0 → 1 → 0 di sekitar satu ketukan: mendekat sebelum ketukan, tahan sebentar
 * sesudahnya, lalu menjauh. Kurva ease-in-out, tanpa pantulan.
 */
export const kemajuanKamera = (detik: number, t: number, tahan: number = TEMPO_KAMERA.tahan) => {
  const { mendekat, sebelum, menjauh } = TEMPO_KAMERA;
  const a = t - sebelum - mendekat;
  const b = t - sebelum;
  const c = t + tahan;
  const d = c + menjauh;
  if (detik <= a || detik >= d) return 0;
  const kurva = PRESET_GERAK.kamera;
  if (detik < b) return kurva((detik - a) / (b - a));
  if (detik <= c) return 1;
  return 1 - kurva((detik - c) / (d - c));
};

export type Kamera = { skala: number; fokusX: number; fokusY: number; /** Tinggi kotak yang sedang dituju. */ tinggi: number; k: number };

/**
 * Gaya kamera ala reel tutorial (pemilik 18 Des 2026: "zoom lalu scroll atas atau bawah tanpa zoom out,
 * zoom out kalau perlu saja"): sekali mendekat, kamera tetap dekat dan hanya bergeser ke tombol berikutnya.
 * Menjauh hanya bila ketukan berikutnya lebih dari
 * `JEDA_GABUNG_KAMERA` detik sesudah kamera selesai menahan ketukan sebelumnya.
 */
export const JEDA_GABUNG_KAMERA = 7;
/** Layar laptop (A06): tulisannya kecil, jadi kamera lebih lama tetap dekat. */
export const JEDA_GABUNG_LAPTOP = 12;

/** Perbesaran tetap selama satu kelompok kamera (pemilik 18 Des: zoom sekali, lalu geser). */
export const ZOOM_DASAR = 1.3;

type TitikKamera = { t: number; tahan: number; z: number; x: number; y: number; w: number; h: number; sorot?: boolean; hilang?: number; /** Detik kotaknya mulai tampil. */ kotakSejak: number; dari: number; sampai: number };

/** Dua klik berdekatan (ep11, 23 Des 2026: tombol sudah keluar layar saat diklik): kamera baru bergeser sesudah klik sebelumnya. */
const GESER_MIN = 0.5;

/** Kotak sorot dibaca dulu paling sedikit sekian detik, baru kamera bergeser ke ketukan berikutnya (kalau waktunya cukup). */
const TAMPIL_SOROT = 0.9;

/** Layar hasil klik sebelumnya tampil ±0,07 dtk sesudah klik; kotak dan titik berikutnya menunggu itu (ep11, 23 Des 2026). */
export const bebasSejak = (kt: Ketukan, sebelum?: Ketukan) =>
  Math.max(kt.tampilSejak ?? -Infinity, sebelum && !sebelum.sorot ? sebelum.t + 0.12 : -Infinity);

/** Detik (relatif terhadap ketukan) kotak mulai tampil. Sorot sesudah klik menunggu 0,35 dtk lagi: kamera masih
 * bergeser, kotak sempat menimpa bar langkah/subtitle (ep12). */
const awalKotak = (kt: Ketukan, sebelum?: Ketukan) =>
  kt.segera ? 0 : Math.min(-0.13, Math.max(bebasSejak(kt, sebelum) + (kt.sorot && sebelum && !sebelum.sorot ? 0.35 : 0) - kt.t, kt.sorot ? -1.0 : -(kt.dahulu ?? 0.5)));

/** Kamera berangkat sekian detik lebih awal dari biasanya: klik dengan `dahulu`, atau tempat sebelumnya sudah kosong (`kameraSejak`). */
const lebihAwal = (kt: Ketukan) =>
  Math.max(kt.sorot ? 0 : (kt.dahulu ?? 0.5) - 0.5, kt.t - TEMPO_KAMERA.sebelum - TEMPO_KAMERA.mendekat - (kt.kameraSejak ?? Infinity), 0);

/** Layar laptop: kotak tinggi (kolom tabel, A06) harus muat di antara bar langkah dan subtitle. */
export const ruangKotak = (data: DataRekaman) => {
  const { barLangkah, bentuk } = { ...tataLayar(data), bentuk: data.bentuk ?? "tegak" };
  return { atas: barLangkah + 14, bawah: (bentuk === "mendatar" ? 912 : 1264) - 14 };
};
const zoomSetinggi = (data: DataRekaman, h: number) => {
  if (data.bingkai !== "laptop") return Infinity;
  const { atas, bawah } = ruangKotak(data);
  return (bawah - atas) / (h * (tataLayar(data).lebarBingkai / data.lebar));
};

/** Kelompokkan ketukan berurutan yang berdekatan; satu kelompok = satu kali mendekat dan menjauh. */
export const kelompokKamera = (data: DataRekaman): TitikKamera[][] => {
  const { mendekat, sebelum, menjauh } = TEMPO_KAMERA;
  const titik = [...data.ketukan]
    .sort((a, b) => a.t - b.t)
    .map((kt, i, semua) => ({
      t: kt.t,
      tahan: lamaTahan(kt),
      z: kt.zoom ?? zoomBawaan(kt, data.lebar),
      x: kt.x + kt.w / 2,
      y: kt.fokusY ?? kt.y + kt.h / 2,
      w: kt.w,
      h: kt.h,
      sorot: kt.sorot,
      hilang: kt.tampilSampai,
      kotakSejak: kt.t + awalKotak(kt, semua[i - 1]),
      dari: kt.t - sebelum - mendekat - lebihAwal(kt),
      sampai: kt.t - sebelum - lebihAwal(kt),
    }));
  const hasil: TitikKamera[][] = [];
  for (const p of titik) {
    const akhir = hasil[hasil.length - 1];
    const prev = akhir?.[akhir.length - 1];
    // Sambungan bagian tidak lagi memaksa menjauh (pemilik 18 Des, pratinjau 3 ep3: "di akhir masih terlalu sering
    // zoom in zoom out" — bagian akhir pendek-pendek): kamera tetap dekat dan bergeser melewati sambungan.
    if (prev && p.t - sebelum - mendekat - (prev.t + prev.tahan + menjauh) <= (data.bingkai === "laptop" ? JEDA_GABUNG_LAPTOP : JEDA_GABUNG_KAMERA)) akhir.push(p);
    else hasil.push([p]);
  }
  // Satu kelompok = satu perbesaran (pemilik 18 Des, pratinjau 3 ep3: "masih terlalu sering zoom in zoom out").
  // Perbesaran tiap tombol berbeda (1,15–1,6×) membuat kamera maju-mundur di dalam kelompok; kini kelompok
  // memakai SATU perbesaran dasar (ZOOM_DASAR, atau lebih kecil bila semua anggotanya lebar); hanya kotak yang tak muat di perbesaran itu (lebih > 8%)
  // yang membuat kamera sedikit mundur, jadi selebihnya kamera hanya bergeser.
  for (const g of hasil) {
    const dasar = tataLayar(data).zoomDasar ?? Math.min(ZOOM_DASAR, Math.max(...g.map((p) => p.z)));
    for (const p of g) p.z = Math.max(1.1, Math.min(dasar, (1.08 * data.lebar) / Math.max(p.w, 1), zoomSetinggi(data, p.h)));
    // Kotak baru tampil sesudah kamera melewati tengah geserannya (A03): sebelumnya elemennya bisa masih di bawah subtitle/bar langkah.
    // Klik tetap memberi ancang-ancang paling sedikit 0,13 dtk.
    const tungguKamera = (p: TitikKamera) => {
      const tengah = p.dari + 0.55 * (p.sampai - p.dari);
      p.kotakSejak = Math.max(p.kotakSejak, p.sorot ? tengah : Math.min(tengah, p.t - 0.13));
    };
    tungguKamera(g[0]);
    for (let i = 1; i < g.length; i++) {
      // Kamera tidak meloncat: geseran berikutnya menunggu geseran sebelumnya selesai.
      g[i].dari = Math.max(g[i].dari, g[i - 1].sampai);
      // Dua sorot berdekatan (ep13): kamera menunggu kotak sebelumnya hilang supaya kotak tidak terseret ke bawah subtitle.
      const hilang = g[i - 1].hilang;
      if (hilang && g[i].t - g[i - 1].t < 1.2) g[i].dari = Math.max(g[i].dari, Math.min(hilang - 0.05, g[i].sampai - GESER_MIN));
      // Sorot sebelumnya dibaca dulu, baru kamera bergeser; kotaknya hilang begitu kamera pergi (A03, lihat `rentangKotak`).
      if (g[i - 1].sorot) g[i].dari = Math.max(g[i].dari, Math.min(g[i - 1].kotakSejak + TAMPIL_SOROT, g[i].sampai - GESER_MIN));
      if (!g[i - 1].sorot) g[i].dari = Math.max(g[i].dari, g[i - 1].t + 0.05, g[i - 1].sampai);
      g[i].sampai = Math.max(g[i].sampai, g[i].dari + GESER_MIN);
      tungguKamera(g[i]);
    }
  }
  return hasil;
};

const cacheKelompok = new WeakMap<DataRekaman, TitikKamera[][]>();
const kelompokDari = (data: DataRekaman) => {
  let kel = cacheKelompok.get(data);
  if (!kel) {
    kel = kelompokKamera(data);
    cacheKelompok.set(data, kel);
  }
  return kel;
};

/** Titik kamera sebuah ketukan dan titik sesudahnya di kelompok yang sama. */
const titikKamera = (data: DataRekaman, kt: Ketukan) => {
  for (const g of kelompokDari(data)) {
    const i = g.findIndex((p) => p.t === kt.t);
    if (i >= 0) return { titik: g[i], berikut: g[i + 1] as TitikKamera | undefined };
  }
  throw new Error(`Ketukan ${kt.label} (${kt.t}) tidak ada di kelompok kamera`);
};

/**
 * Kapan kotak ketukan ke-`i` tampil, dalam detik relatif terhadap ketukannya: muncul di `awal`, mulai memudar di `ekor`, habis di
 * `ekor + pudar`. Dipakai `KotakSorot` dan `scripts/cek-sop.mjs` (butir 4n), jadi keduanya tidak mungkin berbeda.
 */
export const rentangKotak = (data: DataRekaman, i: number) => {
  const kt = data.ketukan[i];
  const sesudah = data.ketukan[i + 1];
  const { titik, berikut } = titikKamera(data, kt);
  const t = PRESET_GERAK.transisi;
  // Kotak hanya tampil saat koordinatnya benar: ketukan diukur 0,9 dtk sebelum ditekan (sorot 1,2 dtk) dan
  // halaman bisa berganti begitu ditekan. Ketukan: hilang cepat sesudah ditekan. Sorot: ditahan selama kamera.
  const awal = kt.segera ? 0 : titik.kotakSejak - kt.t; // modal bergulir halus: posisi baru pasti ±0,5 dtk sebelum ketukan
  // Satu kotak pada satu waktu (SOP 5t): sorot selesai sebelum kotak berikutnya mulai. Sorot juga hilang begitu kamera bergeser ke
  // ketukan berikutnya (A03): kotak yang ikut terseret kamera sempat masuk ke bawah bar langkah.
  const batas = Math.min(
    kt.sorot && sesudah ? titikKamera(data, sesudah).titik.kotakSejak - kt.t : Infinity,
    (kt.tampilSampai ?? Infinity) - kt.t,
    kt.sorot && berikut ? berikut.dari + 0.15 - kt.t : Infinity,
  );
  const penuh = kt.sorot ? lamaTahan(kt) : kt.segera ? 0.3 : 0;
  const pudar = kt.sorot ? (penuh + t > batas ? (kt.tampilSampai ? 0.1 : 0.15) : t) : kt.segera ? 0.12 : 0.06; // layar berganti ±0,07 dtk sesudah klik
  return { awal, ekor: Math.max(awal + 0.13, Math.min(penuh, batas - pudar)), pudar };
};

/**
 * Kamera pada detik tertentu. Tiap kelompok ketukan: mendekat sebelum ketukan pertama, lalu bergeser
 * (tanpa menjauh) dari tombol ke tombol, dan baru menjauh sesudah ketukan terakhir. `fokus*` dalam
 * piksel CSS viewport; `k` = kemajuan 0–1.
 */
export const kameraPada = (detik: number, data: DataRekaman): Kamera => {
  const diam: Kamera = { skala: 1, fokusX: data.lebar / 2, fokusY: data.tinggi / 2, tinggi: 0, k: 0 };
  const kel = kelompokDari(data);
  const kurva = PRESET_GERAK.kamera;
  for (const g of kel) {
    const awal = g[0];
    const akhir = g[g.length - 1];
    if (detik <= awal.dari) continue;
    // Mendekat sebelum ketukan pertama, tetap dekat sampai ketukan terakhir, lalu menahan + menjauh.
    // (Dulu Math.max(kemajuan(min(detik, awal.t)), …) bernilai 1 selamanya sesudah kelompok lewat: kamera
    // tersangkut di tombol terakhir kelompok pertama yang lewat; ketahuan di pratinjau ep3 18 Des.)
    const mepet = g === kel[kel.length - 1] && data.akhir !== undefined && data.akhir - (akhir.t + akhir.tahan) < SISA_MENJAUH;
    const k = detik < awal.sampai ? kurva((detik - awal.dari) / (awal.sampai - awal.dari)) : detik <= akhir.t || mepet ? 1 : kemajuanKamera(detik, akhir.t, akhir.tahan);
    if (k <= 0) continue;
    // Titik aktif: geser dari titik sebelumnya ke titik berikutnya selama `mendekat` detik sebelum ketukannya.
    let p = awal;
    for (let i = 1; i < g.length; i++) {
      const q = g[i];
      if (detik <= q.dari) break;
      const u = kurva(Math.min(1, (detik - q.dari) / (q.sampai - q.dari)));
      p = { ...q, z: g[i - 1].z + (q.z - g[i - 1].z) * u, x: g[i - 1].x + (q.x - g[i - 1].x) * u, y: g[i - 1].y + (q.y - g[i - 1].y) * u, h: g[i - 1].h + (q.h - g[i - 1].h) * u };
      if (u < 1) break;
    }
    return { skala: 1 + (p.z - 1) * k, fokusX: p.x, fokusY: p.y, tinggi: p.h, k };
  }
  return diam;
};

/** Langkah yang sedang berjalan pada detik tertentu (null sebelum langkah pertama). */
export const langkahPada = (detik: number, langkah: Langkah[]) => {
  let aktif: Langkah | null = null;
  for (const l of langkah) if (detik >= l.mulai) aktif = l;
  return aktif;
};

/**
 * Volume musik latar yang mengecil saat narasi ("ducking"): `dasar` di luar narasi, `saatNarasi`
 * selama rentang narasi, dengan transisi `transisi` detik di kedua sisi.
 */
export const volumeMusik = (
  detik: number,
  rentangNarasi: { mulai: number; selesai: number }[],
  opsi: { dasar?: number; saatNarasi?: number; transisi?: number } = {},
) => {
  const { dasar = 0.35, saatNarasi = 0.08, transisi = 0.3 } = opsi;
  let tekan = 0;
  for (const r of rentangNarasi) {
    const k = interpolate(
      detik,
      [r.mulai - transisi, r.mulai, r.selesai, r.selesai + transisi],
      [0, 1, 1, 0],
      { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
    );
    tekan = Math.max(tekan, k);
  }
  return dasar + (saatNarasi - dasar) * tekan;
};
