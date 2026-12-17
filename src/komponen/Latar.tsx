import { AbsoluteFill, useCurrentFrame } from "remotion";
import { gradasiNavy, warna } from "../brand";

type Varian = "mailer" | "kertas" | "navy";

const isi: Record<Varian, string> = {
  mailer: warna.mailer,
  kertas: warna.kertas,
  navy: gradasiNavy,
};

/**
 * Tiga sapuan kuas diagonal samar di atas latar navy (permintaan pemilik 17 Des 2026:
 * gradasi hero + sedikit aksen supaya tidak flat). Warnanya navy terang tembus pandang,
 * bergeser pelan sekali supaya latar terasa hidup tanpa mencuri perhatian dari teks.
 */
export const AksenSapuan: React.FC = () => {
  const frame = useCurrentFrame();
  const geser = frame * 0.35;
  const sapuan = [
    { atas: -120, kiri: -380, lebar: 300, opasitas: 0.22 },
    { atas: 640, kiri: 120, lebar: 180, opasitas: 0.14 },
    { atas: 1280, kiri: -260, lebar: 360, opasitas: 0.18 },
  ];
  return (
    <AbsoluteFill style={{ overflow: "hidden", pointerEvents: "none" }}>
      {sapuan.map((s, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            top: s.atas,
            left: s.kiri + (i % 2 ? -geser : geser),
            width: 2200,
            height: s.lebar,
            transform: "rotate(-24deg)",
            transformOrigin: "left top",
            borderRadius: s.lebar,
            background: `linear-gradient(90deg, rgba(109,102,222,0) 0%, rgba(109,102,222,${s.opasitas}) 35%, rgba(109,102,222,${s.opasitas * 0.6}) 70%, rgba(109,102,222,0) 100%)`,
          }}
        />
      ))}
    </AbsoluteFill>
  );
};

/**
 * Latar penuh.
 * - `navy`: latar hero, gradasi navy → navy gelap + sapuan aksen (pemilik 17 Des 2026).
 *   Teks di atasnya putih; dokumen tetap kertas putih.
 * - `mailer` abu polymailer dan `kertas` putih: rata, untuk adegan dokumen besar.
 */
export const Latar: React.FC<{ varian?: Varian; children?: React.ReactNode }> = ({
  varian = "mailer",
  children,
}) => (
  <AbsoluteFill style={{ background: isi[varian] }}>
    {varian === "navy" && <AksenSapuan />}
    {children}
  </AbsoluteFill>
);
