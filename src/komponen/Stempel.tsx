import { interpolate, useCurrentFrame } from "remotion";
import { gayaPadat, warna } from "../brand";
import { pegas } from "./gerak";

/**
 * Stempel karet: garis ganda, miring, tinta "meresap" (`multiply`). Gerak khas Kelolify:
 * stempel MENDARAT, jatuh dari 1,9× ke ukurannya sekali, sesudah kertasnya tampil.
 *
 * Pakai stempel hanya di tempat status adalah informasinya (Lunas, Siap kirim, Siap cetak,
 * Gratis coba). Jangan untuk hiasan.
 */
export const Stempel: React.FC<{
  children: React.ReactNode;
  mulai?: number;
  miring?: number;
  ukuran?: number;
  /** Di atas latar navy: tinta putih, tanpa multiply. */
  terang?: boolean;
  style?: React.CSSProperties;
}> = ({ children, mulai = 0, miring = -8, ukuran = 64, terang = false, style }) => {
  const frame = useCurrentFrame();
  const p = pegas(frame, mulai, 260);
  const skala = interpolate(p, [0, 1], [1.9, 1]);
  const opasitas = frame < mulai ? 0 : interpolate(p, [0, 0.55], [0, 0.94], { extrapolateRight: "clamp" });
  const tinta = terang ? warna.kertas : warna.navy;
  return (
    <span
      style={{
        ...gayaPadat,
        display: "inline-flex",
        alignItems: "center",
        gap: "0.35em",
        fontSize: ukuran,
        lineHeight: 1,
        letterSpacing: "0.04em",
        textTransform: "uppercase",
        whiteSpace: "nowrap",
        color: tinta,
        border: `${Math.max(3, ukuran * 0.06)}px solid ${tinta}`,
        outline: `${Math.max(2, ukuran * 0.03)}px solid ${tinta}`,
        outlineOffset: Math.max(3, ukuran * 0.06),
        borderRadius: ukuran * 0.12,
        padding: "0.32em 0.55em 0.26em",
        transform: `rotate(${miring}deg) scale(${skala})`,
        mixBlendMode: terang ? "normal" : "multiply",
        opacity: opasitas,
        ...style,
      }}
    >
      {children}
    </span>
  );
};
