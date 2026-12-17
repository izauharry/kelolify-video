import { AbsoluteFill } from "remotion";
import { gradasi } from "../brand";

type Varian = "mailer" | "kertas" | "navy";

const isi: Record<Varian, string> = gradasi;

/**
 * Latar penuh bergradasi halus dari warna hero (`gradasi` di src/brand/warna.ts; putusan pemilik
 * 17 Des 2026 supaya tidak flat). Tetap tanpa pola titik, kaca buram, atau gradasi warna-warni.
 * - `mailer` abu polymailer: latar bawaan adegan.
 * - `kertas` putih: adegan yang menampilkan dokumen besar.
 * - `navy`: hanya untuk adegan penutup/ajakan. Satu video, paling banyak satu adegan navy.
 */
export const Latar: React.FC<{ varian?: Varian; children?: React.ReactNode }> = ({
  varian = "mailer",
  children,
}) => <AbsoluteFill style={{ background: isi[varian] }}>{children}</AbsoluteFill>;
