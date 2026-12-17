import { warna } from "../brand";

/**
 * Lembar kertas putih bersudut 4px dengan bayangan ber-offset (`.platform-paper` situs
 * kelolify.com). Dasar semua dokumen di video: tagihan, label thermal, rekap.
 */
export const Kertas: React.FC<{
  children: React.ReactNode;
  miring?: number;
  style?: React.CSSProperties;
}> = ({ children, miring = 0, style }) => (
  <div
    style={{
      backgroundColor: warna.kertas,
      borderRadius: 4,
      boxShadow: "0 2px 4px rgba(20, 18, 60, 0.12), 0 28px 60px -24px rgba(20, 18, 60, 0.35)",
      transform: miring ? `rotate(${miring}deg)` : undefined,
      color: warna.tinta,
      ...style,
    }}
  >
    {children}
  </div>
);
