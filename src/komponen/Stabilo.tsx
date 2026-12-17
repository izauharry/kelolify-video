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
}> = ({ children, mulai = 0, durasi = 12 }) => {
  const frame = useCurrentFrame();
  const k = maju(frame, mulai, durasi);
  return (
    <span style={{ position: "relative", display: "inline-block", whiteSpace: "nowrap" }}>
      <span
        aria-hidden
        style={{
          position: "absolute",
          left: "-0.04em",
          top: "52%",
          height: "40%",
          // Sebelum `mulai` lebarnya benar-benar 0 (tanpa sisa 0,12em yang mengintip).
          width: `calc(${k * 100}% + ${k * 0.12}em)`,
          backgroundColor: warna.stabilo,
          zIndex: 0,
        }}
      />
      <span style={{ position: "relative", zIndex: 1 }}>{children}</span>
    </span>
  );
};
