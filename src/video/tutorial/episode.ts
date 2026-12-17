/**
 * Bentuk data satu episode tutorial pembeli. Sumbernya `naskah/tutorial/<id>.json` (naskah yang
 * disetujui pemilik = sumber kebenaran: teks, waktu, sorotan). Semua waktu dalam detik REKAMAN.
 */
import type { DataRekaman, Kalimat, Langkah } from "../../komponen";

export type DataEpisode = {
  id: string;
  /** "draf" sampai pemilik menyetujui naskahnya. Narasi ElevenLabs hanya dibuat bila "disetujui". */
  status: "draf" | "disetujui";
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
  /** Musik latar bebas royalti di `public/musik/` (opsional). */
  musik: string | null;
  /** Judul langkah dari naskah (menimpa judul langkah dari skrip rekam). */
  langkah: Langkah[];
  kalimat: Kalimat[];
  ringkasan: string[];
  caption: { pembuka: string; tagar: string[] };
};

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
};
