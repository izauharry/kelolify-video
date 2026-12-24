/**
 * Data rekaman layar toko demo (ditulis `scripts/rekam/*.cjs`, skill `ui-demo`) dan hitungan murni
 * yang dipakai komponen tutorial: kamera, ketukan, dan volume musik.
 *
 * Semua waktu dalam DETIK sejak rekaman mulai (sama dengan waktu di video rekaman: diuji 17 Des 2026,
 * ketukan jatuh pada frame yang sama). Semua posisi dalam piksel CSS viewport HP (390 × 844).
 */
import { interpolate } from "remotion";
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
  /** Lama tahan sorotan (detik) untuk `sorot`. Bawaan 2. */
  lama?: number;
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
  /** Detik potongan ini berganti ke bagian lain: kamera tidak menjauh lagi bila sisa waktunya < `SISA_MENJAUH`. */
  akhir?: number;
};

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

export type Kamera = { skala: number; fokusX: number; fokusY: number; k: number };

/**
 * Gaya kamera ala reel tutorial (pemilik 18 Des 2026: "zoom lalu scroll atas atau bawah tanpa zoom out,
 * zoom out kalau perlu saja"): sekali mendekat, kamera tetap dekat dan hanya bergeser ke tombol berikutnya.
 * Menjauh hanya bila ketukan berikutnya lebih dari
 * `JEDA_GABUNG_KAMERA` detik sesudah kamera selesai menahan ketukan sebelumnya.
 */
export const JEDA_GABUNG_KAMERA = 7;

/** Perbesaran tetap selama satu kelompok kamera (pemilik 18 Des: zoom sekali, lalu geser). */
export const ZOOM_DASAR = 1.3;

type TitikKamera = { t: number; tahan: number; z: number; x: number; y: number; w: number; sorot?: boolean; hilang?: number; dari: number; sampai: number };

/** Dua klik berdekatan (ep11, 23 Des 2026: tombol sudah keluar layar saat diklik): kamera baru bergeser sesudah klik sebelumnya. */
const GESER_MIN = 0.5;

const lebihAwal = (kt: Ketukan) => (kt.sorot ? 0 : Math.max(0, (kt.dahulu ?? 0.5) - 0.5));

/** Kelompokkan ketukan berurutan yang berdekatan; satu kelompok = satu kali mendekat dan menjauh. */
export const kelompokKamera = (data: DataRekaman): TitikKamera[][] => {
  const { mendekat, sebelum, menjauh } = TEMPO_KAMERA;
  const titik = [...data.ketukan]
    .sort((a, b) => a.t - b.t)
    .map((kt) => ({
      t: kt.t,
      tahan: lamaTahan(kt),
      z: kt.zoom ?? zoomBawaan(kt, data.lebar),
      x: kt.x + kt.w / 2,
      y: kt.y + kt.h / 2,
      w: kt.w,
      sorot: kt.sorot,
      hilang: kt.tampilSampai,
      dari: kt.t - sebelum - mendekat - lebihAwal(kt),
      sampai: kt.t - sebelum - lebihAwal(kt),
    }));
  const hasil: TitikKamera[][] = [];
  for (const p of titik) {
    const akhir = hasil[hasil.length - 1];
    const prev = akhir?.[akhir.length - 1];
    // Sambungan bagian tidak lagi memaksa menjauh (pemilik 18 Des, pratinjau 3 ep3: "di akhir masih terlalu sering
    // zoom in zoom out" — bagian akhir pendek-pendek): kamera tetap dekat dan bergeser melewati sambungan.
    if (prev && p.t - sebelum - mendekat - (prev.t + prev.tahan + menjauh) <= JEDA_GABUNG_KAMERA) akhir.push(p);
    else hasil.push([p]);
  }
  // Satu kelompok = satu perbesaran (pemilik 18 Des, pratinjau 3 ep3: "masih terlalu sering zoom in zoom out").
  // Perbesaran tiap tombol berbeda (1,15–1,6×) membuat kamera maju-mundur di dalam kelompok; kini kelompok
  // memakai SATU perbesaran dasar (ZOOM_DASAR, atau lebih kecil bila semua anggotanya lebar); hanya kotak yang tak muat di perbesaran itu (lebih > 8%)
  // yang membuat kamera sedikit mundur, jadi selebihnya kamera hanya bergeser.
  for (const g of hasil) {
    const dasar = Math.min(ZOOM_DASAR, Math.max(...g.map((p) => p.z)));
    for (const p of g) p.z = Math.max(1.1, Math.min(dasar, (1.08 * data.lebar) / Math.max(p.w, 1)));
    for (let i = 1; i < g.length; i++) {
      // Kamera tidak meloncat: geseran berikutnya menunggu geseran sebelumnya selesai.
      g[i].dari = Math.max(g[i].dari, g[i - 1].sampai);
      // Dua sorot berdekatan (ep13): kamera menunggu kotak sebelumnya hilang supaya kotak tidak terseret ke bawah subtitle.
      const hilang = g[i - 1].hilang;
      if (hilang && g[i].t - g[i - 1].t < 1.2) g[i].dari = Math.max(g[i].dari, Math.min(hilang - 0.05, g[i].sampai - GESER_MIN));
      g[i].sampai = Math.max(g[i].sampai, g[i].dari + GESER_MIN);
      if (g[i - 1].sorot) continue;
      g[i].dari = Math.max(g[i].dari, g[i - 1].t + 0.05, g[i - 1].sampai);
      g[i].sampai = Math.max(g[i].sampai, g[i].dari + GESER_MIN);
    }
  }
  return hasil;
};

const cacheKelompok = new WeakMap<DataRekaman, TitikKamera[][]>();

/**
 * Kamera pada detik tertentu. Tiap kelompok ketukan: mendekat sebelum ketukan pertama, lalu bergeser
 * (tanpa menjauh) dari tombol ke tombol, dan baru menjauh sesudah ketukan terakhir. `fokus*` dalam
 * piksel CSS viewport; `k` = kemajuan 0–1.
 */
export const kameraPada = (detik: number, data: DataRekaman): Kamera => {
  const diam: Kamera = { skala: 1, fokusX: data.lebar / 2, fokusY: data.tinggi / 2, k: 0 };
  let kel = cacheKelompok.get(data);
  if (!kel) {
    kel = kelompokKamera(data);
    cacheKelompok.set(data, kel);
  }
  const { mendekat, sebelum } = TEMPO_KAMERA;
  const kurva = PRESET_GERAK.kamera;
  for (const g of kel) {
    const awal = g[0];
    const akhir = g[g.length - 1];
    if (detik <= awal.t - sebelum - mendekat) continue;
    // Mendekat sebelum ketukan pertama, tetap dekat sampai ketukan terakhir, lalu menahan + menjauh.
    // (Dulu Math.max(kemajuan(min(detik, awal.t)), …) bernilai 1 selamanya sesudah kelompok lewat: kamera
    // tersangkut di tombol terakhir kelompok pertama yang lewat; ketahuan di pratinjau ep3 18 Des.)
    const mepet = g === kel[kel.length - 1] && data.akhir !== undefined && data.akhir - (akhir.t + akhir.tahan) < SISA_MENJAUH;
    const k = detik < awal.t ? kemajuanKamera(detik, awal.t, 0) : detik <= akhir.t || mepet ? 1 : kemajuanKamera(detik, akhir.t, akhir.tahan);
    if (k <= 0) continue;
    // Titik aktif: geser dari titik sebelumnya ke titik berikutnya selama `mendekat` detik sebelum ketukannya.
    let p = awal;
    for (let i = 1; i < g.length; i++) {
      const q = g[i];
      if (detik <= q.dari) break;
      const u = kurva(Math.min(1, (detik - q.dari) / (q.sampai - q.dari)));
      p = { ...q, z: g[i - 1].z + (q.z - g[i - 1].z) * u, x: g[i - 1].x + (q.x - g[i - 1].x) * u, y: g[i - 1].y + (q.y - g[i - 1].y) * u };
      if (u < 1) break;
    }
    return { skala: 1 + (p.z - 1) * k, fokusX: p.x, fokusY: p.y, k };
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
