import { AbsoluteFill } from "remotion";
import { zonaAman } from "../brand";

/**
 * Wadah isi adegan yang menjaga teks dan tombol di dalam zona aman TikTok/Reels
 * (`src/brand/format.ts`). `tampilkanZona` menggambar garis bantu merah muda di Studio;
 * jangan dinyalakan saat render.
 */
export const AreaAman: React.FC<{
  children: React.ReactNode;
  tampilkanZona?: boolean;
  style?: React.CSSProperties;
}> = ({ children, tampilkanZona = false, style }) => (
  <AbsoluteFill>
    <div
      style={{
        position: "absolute",
        top: zonaAman.atas,
        bottom: zonaAman.bawah,
        left: zonaAman.kiri,
        right: zonaAman.kanan,
        outline: tampilkanZona ? "4px dashed rgba(255, 0, 128, 0.6)" : undefined,
        ...style,
      }}
    >
      {children}
    </div>
  </AbsoluteFill>
);
