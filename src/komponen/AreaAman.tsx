import { AbsoluteFill, useVideoConfig } from "remotion";
import { bentukDari, zonaAman, zonaAmanMendatar } from "../brand";

/**
 * Wadah isi adegan yang menjaga teks dan tombol di dalam zona aman TikTok/Reels
 * (`src/brand/format.ts`). `tampilkanZona` menggambar garis bantu merah muda di Studio;
 * jangan dinyalakan saat render.
 */
export const AreaAman: React.FC<{
  children: React.ReactNode;
  tampilkanZona?: boolean;
  style?: React.CSSProperties;
}> = ({ children, tampilkanZona = false, style }) => {
  const { width, height } = useVideoConfig();
  const zona = bentukDari(width, height) === "mendatar" ? zonaAmanMendatar : zonaAman;
  return (
  <AbsoluteFill>
    <div
      style={{
        position: "absolute",
        top: zona.atas,
        bottom: zona.bawah,
        left: zona.kiri,
        right: zona.kanan,
        outline: tampilkanZona ? "4px dashed rgba(255, 0, 128, 0.6)" : undefined,
        ...style,
      }}
    >
      {children}
    </div>
  </AbsoluteFill>
  );
};
