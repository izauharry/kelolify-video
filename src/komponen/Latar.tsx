import { AbsoluteFill } from "remotion";
import { warna } from "../brand";

type Varian = "mailer" | "kertas" | "navy";

const isi: Record<Varian, string> = {
  mailer: warna.mailer,
  kertas: warna.kertas,
  navy: warna.navy,
};

/**
 * Latar satu warna penuh, tanpa gradasi atau pola (aturan arah "Label & Stempel":
 * gradasi, kaca buram, dan pola titik terbaca "template SaaS").
 * - `mailer` abu polymailer: latar bawaan adegan.
 * - `kertas` putih: adegan yang menampilkan dokumen besar.
 * - `navy`: hanya untuk adegan penutup/ajakan. Satu video, paling banyak satu adegan navy.
 */
export const Latar: React.FC<{ varian?: Varian; children?: React.ReactNode }> = ({
  varian = "mailer",
  children,
}) => <AbsoluteFill style={{ backgroundColor: isi[varian] }}>{children}</AbsoluteFill>;
