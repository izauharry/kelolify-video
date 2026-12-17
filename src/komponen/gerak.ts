/**
 * Pembantu gerak bersama. Semua komponen memakai kurva yang sama supaya video terasa
 * satu keluarga: masuk cepat, berhenti lembut, tanpa pantulan berlebihan.
 */
import { Easing, interpolate, spring } from "remotion";
import { FPS } from "../brand";

/** Pegas standar: 0 → 1 mulai frame `mulai`. */
export const pegas = (frame: number, mulai = 0, kaku = 170) =>
  spring({
    frame: frame - mulai,
    fps: FPS,
    config: { damping: 18, stiffness: kaku, mass: 0.7 },
  });

/** 0 → 1 linear-terjepit dengan easing keluar, untuk sapuan dan garis. */
export const maju = (frame: number, mulai: number, durasi: number) =>
  interpolate(frame, [mulai, mulai + durasi], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

/** Pudar keluar di akhir adegan. */
export const pudarKeluar = (frame: number, akhir: number, durasi = 8) =>
  interpolate(frame, [akhir - durasi, akhir], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

/**
 * PRESET GERAK — satu sumber ritme untuk semua video, dalam DETIK (aman untuk 30 maupun 60 fps).
 * Komponen baru wajib memakai preset ini, bukan angka frame sendiri.
 */
export const PRESET_GERAK = {
  /** Teks/kartu masuk: pegas tanpa pantulan berlebihan. */
  masuk: { damping: 18, stiffness: 170, mass: 0.7 },
  /** Kamera: ease-in-out kubik, tanpa pantulan. */
  kamera: Easing.inOut(Easing.cubic),
  /** Lama transisi antaradegan/teks. */
  transisi: 0.4,
  /** Teks minimal terbaca diam di layar. */
  tampilMin: 1.5,
  /** Sapuan stabilo. */
  sapuan: 0.4,
  /** Tekan-ketuk: jeda sebelum menekan, lama tekan, lama riak. */
  ketuk: { jeda: 0.35, tekan: 0.12, riak: 0.5 },
} as const;

/** Pegas 0 → 1 mulai `mulaiDetik`, sadar fps. */
export const pegasDetik = (frame: number, fps: number, mulaiDetik = 0) =>
  spring({ frame: frame - mulaiDetik * fps, fps, config: PRESET_GERAK.masuk });
