/**
 * Format video promosi: 9:16 vertikal untuk TikTok dan Instagram Reels.
 */
export const LEBAR = 1080;
export const TINGGI = 1920;
export const FPS = 30;

/** Detik → frame. */
export const detik = (d: number) => Math.round(d * FPS);

/**
 * Zona aman: tepi yang tertutup UI aplikasi (nama akun, caption, tombol suka/bagikan).
 * Teks dan tombol ajakan WAJIB di dalam zona ini. Latar boleh sampai tepi.
 *
 * Angka gabungan yang paling ketat dari panduan pihak ketiga (Des 2026; TikTok dan Meta
 * tidak menerbitkan angka resmi): atas 220 (Reels), bawah 420 (Reels/FB), kanan 120
 * (ikon TikTok), kiri 60. Sisa area aman 900 × 1280 px. UI aplikasi bisa berubah, jadi
 * tetap cek pratinjau di aplikasinya sebelum tayang.
 */
export const zonaAman = {
  atas: 220,
  bawah: 420,
  kiri: 60,
  kanan: 120,
} as const;

/** Bentuk video tutorial. Bawaan tegak 9:16; mendatar 16:9 hanya untuk episode yang layarnya laptop (A06, pemilik 24 Des 2026). */
export type BentukVideo = "tegak" | "mendatar";
export const UKURAN_VIDEO = {
  tegak: { lebar: LEBAR, tinggi: TINGGI },
  mendatar: { lebar: 1920, tinggi: 1080 },
} as const;
/** Video mendatar (YouTube, WhatsApp) tidak tertutup tombol aplikasi: cukup tepi yang lega. */
export const zonaAmanMendatar = { atas: 60, bawah: 60, kiri: 120, kanan: 120 } as const;
export const bentukDari = (lebar: number, tinggi: number): BentukVideo => (lebar > tinggi ? "mendatar" : "tegak");

export const lebarAman = LEBAR - zonaAman.kiri - zonaAman.kanan; // 900
export const tinggiAman = TINGGI - zonaAman.atas - zonaAman.bawah; // 1280

/**
 * Serial tutorial pembeli dirender 60 fps supaya zoom/geser kamera dan titik sentuh halus.
 * Rekaman layar sumbernya tetap ±30 fps (Playwright); promosi tetap 30 fps (`FPS`).
 */
export const FPS_TUTORIAL = 60;
