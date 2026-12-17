import { interpolate, useCurrentFrame } from "remotion";
import { gayaBadan, gayaSemiPadat, tintaPudar, warna } from "../brand";
import { pegas } from "./gerak";

/**
 * Notifikasi Android yang turun dari atas layar HP. Dipakai untuk notifikasi dana masuk
 * dari aplikasi bank (`ikon={<IkonBank />}`) dan lonceng Kelolify (`ikon={<IkonKelolify />}`).
 * `naik` = frame notifikasi kembali naik dan hilang (kosongkan bila tetap tampil).
 */
export const NotifikasiHP: React.FC<{
  ikon: React.ReactNode;
  aplikasi: string;
  judul: string;
  isi: React.ReactNode;
  mulai?: number;
  naik?: number;
  waktu?: string;
  style?: React.CSSProperties;
}> = ({ ikon, aplikasi, judul, isi, mulai = 0, naik, waktu = "sekarang", style }) => {
  const frame = useCurrentFrame();
  const masuk = pegas(frame, mulai, 190);
  const keluar = naik === undefined ? 0 : pegas(frame, naik, 220);
  const y = interpolate(masuk, [0, 1], [-260, 0]) + interpolate(keluar, [0, 1], [0, -320]);
  return (
    <div
      style={{
        position: "absolute",
        left: 22,
        right: 22,
        backgroundColor: warna.kertas,
        borderRadius: 34,
        padding: "24px 28px",
        boxShadow: "0 18px 40px -16px rgba(20, 18, 60, 0.4)",
        transform: `translateY(${y}px)`,
        opacity: frame < mulai ? 0 : 1,
        ...style,
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 12 }}>
        {ikon}
        <span style={{ ...gayaBadan, fontSize: 27, color: tintaPudar(0.7) }}>
          {aplikasi} · {waktu}
        </span>
      </div>
      <div style={{ ...gayaSemiPadat, fontSize: 38, color: warna.tinta, marginBottom: 4 }}>{judul}</div>
      <div style={{ ...gayaBadan, fontSize: 32, color: tintaPudar(0.85) }}>{isi}</div>
    </div>
  );
};
