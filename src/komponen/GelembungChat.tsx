import { interpolate, useCurrentFrame } from "remotion";
import { gayaBadan, gayaSemiPadat, tintaPudar, warna } from "../brand";
import { pegas } from "./gerak";

/**
 * Gelembung chat masuk ala grup WhatsApp reseller (tanpa logo WhatsApp). Nama pengirim
 * di atas, isi pesan, jam di kanan bawah. Masuk dari kiri dengan sedikit miring.
 * Nama dan isi = data fiktif; jangan pakai nama atau nomor pelanggan asli.
 */
export const GelembungChat: React.FC<{
  nama: string;
  pesan: string;
  jam: string;
  mulai?: number;
  miring?: number;
  /** Warna nama pengirim, seperti nama berwarna di grup WA. */
  warnaNama?: string;
}> = ({ nama, pesan, jam, mulai = 0, miring = 0, warnaNama = warna.navy }) => {
  const frame = useCurrentFrame();
  const p = pegas(frame, mulai, 200);
  const x = interpolate(p, [0, 1], [-140, 0]);
  return (
    <div
      style={{
        alignSelf: "flex-start",
        maxWidth: 760,
        backgroundColor: warna.kertas,
        borderRadius: "6px 28px 28px 28px",
        padding: "22px 30px 16px",
        boxShadow: "0 2px 4px rgba(20, 18, 60, 0.10), 0 18px 40px -20px rgba(20, 18, 60, 0.35)",
        opacity: p,
        transform: `translateX(${x}px) rotate(${miring}deg)`,
      }}
    >
      <div style={{ ...gayaSemiPadat, fontSize: 34, color: warnaNama, marginBottom: 6 }}>{nama}</div>
      <div style={{ ...gayaBadan, fontSize: 46, color: warna.tinta, lineHeight: 1.2 }}>{pesan}</div>
      <div style={{ ...gayaBadan, fontSize: 28, color: tintaPudar(0.55), textAlign: "right", marginTop: 4 }}>
        {jam}
      </div>
    </div>
  );
};
