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

export const lebarAman = LEBAR - zonaAman.kiri - zonaAman.kanan; // 900
export const tinggiAman = TINGGI - zonaAman.atas - zonaAman.bawah; // 1280

/**
 * Serial tutorial pembeli dirender 60 fps supaya zoom/geser kamera dan titik sentuh halus.
 * Rekaman layar sumbernya tetap ±30 fps (Playwright); promosi tetap 30 fps (`FPS`).
 */
export const FPS_TUTORIAL = 60;
