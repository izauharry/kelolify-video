/**
 * Font Kelolify untuk video: Archivo variable (sumbu `wght` 100–900 dan `wdth` 62–125),
 * berkas yang sama dengan situs kelolify.com (`src/fonts/` repo Kelolify, lisensi OFL di
 * `public/font/OFL-Archivo.txt`).
 *
 * Satu keluarga untuk semuanya:
 * - judul, stempel, label → `gayaPadat` (lebar 68%, suara label thermal & stempel)
 * - teks badan → `gayaBadan` (lebar normal)
 *
 * Berkasnya lokal (`staticFile`), bukan Google Fonts, supaya render tidak bergantung
 * pada jaringan.
 */
import { loadFont } from "@remotion/fonts";
import type { CSSProperties } from "react";
import { staticFile } from "remotion";

export const FONT = "Archivo";

export const fontSiap = loadFont({
  family: FONT,
  url: staticFile("font/Archivo-latin-standard-variable.woff2"),
  weight: "100 900",
  stretch: "62% 125%",
  format: "woff2",
});

/** Judul padat ala stempel/label thermal. */
export const gayaPadat: CSSProperties = {
  fontFamily: FONT,
  fontStretch: "68%",
  fontWeight: 800,
  letterSpacing: "-0.01em",
  lineHeight: 0.95,
};

/** Setengah padat, untuk subjudul dan angka. */
export const gayaSemiPadat: CSSProperties = {
  fontFamily: FONT,
  fontStretch: "84%",
  fontWeight: 700,
  lineHeight: 1.1,
};

/** Teks badan. */
export const gayaBadan: CSSProperties = {
  fontFamily: FONT,
  fontStretch: "100%",
  fontWeight: 500,
  lineHeight: 1.3,
};
