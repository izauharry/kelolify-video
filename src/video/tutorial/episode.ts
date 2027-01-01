/**
 * Bentuk data satu episode tutorial pembeli. Sumbernya `naskah/tutorial/<id>.json` (naskah yang
 * disetujui pemilik = sumber kebenaran: teks, waktu, sorotan). Semua waktu dalam detik REKAMAN.
 */
import type { BentukVideo } from "../../brand";
import type { DataRekaman, Kalimat, Langkah } from "../../komponen";

export type DataEpisode = {
  id: string;
  /** "draf" sampai pemilik menyetujui naskahnya. Narasi ElevenLabs hanya dibuat bila "disetujui". */
  status: "draf" | "disetujui";
  /** "admin" = serial tutorial admin toko (sapaan Anda, keluar di out/tutorial-admin/). Kosong = serial pembeli. */
  seri?: "admin" | "affiliate";
  /** Bentuk video yang dirender. Kosong = tegak saja. Bentuk mendatar jadi komposisi `Tutorial-<id>-mendatar`. */
  bentuk?: BentukVideo[];
  catatan?: string;
  label: string;
  judul: string;
  sorotJudul?: string;
  /** Berkas ilustrasi kartu judul di `public/` (opsional). */
  ilustrasi: string | null;
  /** Awalan berkas rekaman di `public/` tanpa ekstensi: `<rekaman>.mp4` + `<rekaman>.json`. */
  rekaman: string;
  /** Bagian rekaman yang dipakai. */
  potong: { mulai: number; selesai: number };
  /** Musik latar di `public/musik/`. Tidak diisi = `MUSIK_BAWAAN`; `null` = tanpa musik. */
  musik?: string | null;
  /** Judul langkah dari naskah (menimpa judul langkah dari skrip rekam). */
  langkah: Langkah[];
  kalimat: Kalimat[];
  ringkasan: string[];
  /** Salam di layar penutup; bawaan "Selamat belanja!". Harus sama dengan salam di narasi terakhir. */
  salam?: string;
  caption: { pembuka: string; tagar: string[] };
};

/** Musik latar bawaan serial tutorial: "Happy Home" (Mixkit, bebas royalti), pilihan pemilik 17 Des 2026. */
export const MUSIK_BAWAAN = "musik/mixkit-happy-home.mp3";
/** Bagian berbunyi Happy Home (berkas 110 dtk: hening 1,7 dtk di awal, ekor pudar sesudah 108,3 dtk). */
export const POTONG_MUSIK_BAWAAN = { mulai: 1.7, selesai: 108.3 };

/**
 * Volume musik latar tutorial: SELALU kecil dan rata, tanpa naik-turun mengikuti narasi (putusan pemilik
 * 18 Des 2026: "jangan buat dinamis suaranya tapi selalu kecil"). Juga berlaku untuk versi tanpa narasi.
 */
export const VOLUME_MUSIK_TUTORIAL = 0.06;

/** Takaran waktu tetap (detik) per bagian episode. */
export const TAKARAN = { judul: 3, ringkasan: 4, penutup: 3.5 } as const;

export const durasiIsi = (ep: DataEpisode) => ep.potong.selesai - ep.potong.mulai;
export const durasiEpisode = (ep: DataEpisode) =>
  TAKARAN.judul + durasiIsi(ep) + TAKARAN.ringkasan + TAKARAN.penutup;

export type PropsEpisode = {
  episode: DataEpisode;
  denganNarasi: boolean;
  /** Diisi `calculateMetadata` dari `<rekaman>.json`. */
  dataRekaman?: DataRekaman;
  /** Pratinjau ringan: tanpa motion blur kamera (`--props='{"pratinjau":true}'`, SOP buat-episode §7). */
  pratinjau?: boolean;
};
