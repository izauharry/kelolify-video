/**
 * Palet Kelolify — disalin dari repo Kelolify (hanya dibaca), arah "Label & Stempel"
 * (`docs/situs-platform/DESAIN.md` + `src/app/globals.css` blok `body:has([data-platform-page])`).
 *
 * Navy adalah TINTA STEMPEL: dipakai untuk judul besar, stempel, tombol utama, dan band
 * penutup. Abu `mailer`, kertas putih, dan stabilo `marker` adalah bahan meja gudang
 * grosir, bukan warna merek. Warna merek tetap satu: navy.
 *
 * Berubah di repo Kelolify? Salin ulang nilainya ke sini (satu tempat untuk semua video).
 */
export const warna = {
  /** #27228F — `--theme-primary`, identitas Kelolify. */
  navy: "#27228F",
  /** #1A1663 — `--theme-primary-dark`, band navy & footer. */
  navyGelap: "#1A1663",
  /** #6D66DE — `--theme-primary-light`, aksen terang di atas navy. */
  navyTerang: "#6D66DE",
  /** #EEEDFB — `--theme-primary-soft`, latar chip/badge di atas putih. */
  navyLembut: "#EEEDFB",
  /** #E6E8EE — `--platform-mailer`, abu plastik polymailer (latar utama). */
  mailer: "#E6E8EE",
  /** #CBCFDA — `--platform-mailer-deep`, garis & tepi di atas abu. */
  mailerTua: "#CBCFDA",
  /** #FFE400 — `--platform-marker`, sapuan stabilo untuk kata yang penting. */
  stabilo: "#FFE400",
  /** #222126 — warna teks badan (`ink`). Teks sekunder = ink dengan opasitas, bukan abu. */
  tinta: "#222126",
  kertas: "#FFFFFF",
  /** #25D366 — hijau merek WhatsApp, HANYA untuk tombol ke WhatsApp. Teksnya gelap
   *  (`tinta`), karena putih di atas hijau ini kontrasnya cuma ±2:1. */
  whatsapp: "#25D366",
} as const;

export type NamaWarna = keyof typeof warna;

/** `tinta` dengan opasitas, untuk teks sekunder (bukan abu mati). */
export const tintaPudar = (opasitas: number) => `rgba(34, 33, 38, ${opasitas})`;

/** Warna nama pengirim di gelembung chat grup, meniru nama berwarna di grup WA.
 *  Hanya untuk `GelembungChat`, bukan warna merek. */
export const warnaNamaChat = [warna.navy, "#B4237A", "#0E7C66", "#9A5B00"] as const;

/**
 * Gradasi latar dari warna hero kelolify.com (putusan pemilik 17 Des 2026: "warna hero dan gradasi
 * agar tidak terlihat flat"). Hanya dalam keluarga warna merek: abu mailer → kertas, navy → navy gelap.
 * Tanpa gradasi warna-warni, tanpa gradasi di teks.
 */
export const gradasi = {
  /** Latar bawaan: abu hero, sedikit lebih terang di atas. */
  mailer: `linear-gradient(180deg, #F4F5F8 0%, ${warna.mailer} 48%, #D9DCE5 100%)`,
  /** Latar kertas: putih ke abu sangat muda. */
  kertas: `linear-gradient(180deg, ${warna.kertas} 0%, #F1F2F6 100%)`,
  /** Band navy: navy di kiri atas ke navy gelap, dengan cahaya navy terang samar. */
  navy: `radial-gradient(120% 70% at 20% 0%, rgba(109, 102, 222, 0.35) 0%, rgba(109, 102, 222, 0) 60%), linear-gradient(165deg, ${warna.navy} 0%, ${warna.navyGelap} 100%)`,
} as const;
