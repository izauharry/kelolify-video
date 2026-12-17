import { AbsoluteFill } from "remotion";
import { gradasiNavy, warna } from "../brand";

type Varian = "mailer" | "kertas" | "navy";

const isi: Record<Varian, string> = {
  mailer: warna.mailer,
  kertas: warna.kertas,
  navy: gradasiNavy,
};

/**
 * Latar penuh tanpa pola. `navy` bergradasi navy → navy gelap (permintaan pemilik
 * 17 Des 2026); abu dan putih tetap rata.
 * - `mailer` abu polymailer: latar bawaan adegan.
 * - `kertas` putih: adegan yang menampilkan dokumen besar.
 * - `navy`: hanya untuk adegan penutup/ajakan. Satu video, paling banyak satu adegan navy.
 */
export const Latar: React.FC<{ varian?: Varian; children?: React.ReactNode }> = ({
  varian = "mailer",
  children,
}) => <AbsoluteFill style={{ background: isi[varian] }}>{children}</AbsoluteFill>;
