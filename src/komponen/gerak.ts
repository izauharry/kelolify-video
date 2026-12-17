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
