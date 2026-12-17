import { interpolate, useCurrentFrame } from "remotion";
import { gayaPadat, warna } from "../brand";
import { pegas } from "./gerak";
import { Kertas } from "./Kertas";

/**
 * Keterangan besar yang "ditempel" seperti label thermal: kertas putih bergaris tinta
 * tebal di atas, miring sedikit. Untuk kalimat inti adegan (≤ 8 kata), supaya tetap
 * terbaca walau penonton mematikan suara.
 */
export const LabelKeterangan: React.FC<{
  children: React.ReactNode;
  mulai?: number;
  miring?: number;
  ukuran?: number;
  style?: React.CSSProperties;
}> = ({ children, mulai = 0, miring = -1.5, ukuran = 64, style }) => {
  const frame = useCurrentFrame();
  const p = pegas(frame, mulai, 220);
  return (
    <div
      style={{
        opacity: p,
        transform: `translateY(${interpolate(p, [0, 1], [40, 0])}px)`,
        ...style,
      }}
    >
      <Kertas miring={miring} style={{ borderTop: `8px solid ${warna.tinta}`, padding: "22px 34px 24px" }}>
        <div style={{ ...gayaPadat, fontSize: ukuran, lineHeight: 1.02, color: warna.tinta }}>{children}</div>
      </Kertas>
    </div>
  );
};
