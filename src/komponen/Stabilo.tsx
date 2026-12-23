import { useCurrentFrame } from "remotion";
import { warna } from "../brand";
import { maju } from "./gerak";

/**
 * Sapuan stabilo kuning di belakang kata penting, menyapu dari kiri ke kanan mulai frame
 * `mulai`. Bentuknya sama dengan `.platform-marker` situs kelolify.com: pita di
 * 52–92% tinggi huruf, bukan blok penuh. Satu adegan, satu sapuan.
 */
export const Stabilo: React.FC<{
  children: React.ReactNode;
  mulai?: number;
  durasi?: number;
  /** Di atas latar navy: blok stabilo setinggi huruf dan teksnya tinta gelap, supaya
   *  tidak ada huruf putih di atas kuning. */
  gelap?: boolean;
}> = ({ children, mulai = 0, durasi = 12, gelap = false }) => {
  const frame = useCurrentFrame();
  const k = maju(frame, mulai, durasi);
  return (
    <span style={{ position: "relative", display: "inline-block", whiteSpace: "nowrap" }}>
      <span
        aria-hidden
        style={{
          position: "absolute",
          left: gelap ? "-0.1em" : "-0.04em",
          // 11%: ekor huruf baris di atasnya ("g") tidak tertutup blok.
          top: gelap ? "11%" : "52%",
          height: gelap ? "91%" : "40%",
          borderRadius: gelap ? 6 : 0,
          // Sebelum `mulai` lebarnya benar-benar 0 (tanpa sisa 0,12em yang mengintip).
          width: `calc(${k * 100}% + ${k * (gelap ? 0.2 : 0.12)}em)`,
          backgroundColor: warna.stabilo,
          zIndex: 0,
        }}
      />
      <span style={{ position: "relative", zIndex: 1, color: gelap && k > 0.45 ? warna.tinta : undefined }}>
        {children}
      </span>
    </span>
  );
};
