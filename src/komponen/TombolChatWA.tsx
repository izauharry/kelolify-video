import { interpolate, useCurrentFrame } from "remotion";
import { gayaSemiPadat, warna } from "../brand";
import { pegas } from "./gerak";
import { IkonChat } from "./Ikon";

/**
 * Tombol ajakan ke WhatsApp. Hijau merek WhatsApp dengan teks GELAP (putih di atas
 * #25D366 kontrasnya cuma ±2:1). Bersudut kecil seperti tombol kelolify.com, bukan pil.
 * Sesudah muncul, tombol berdenyut pelan supaya mata berhenti di sana.
 */
export const TombolChatWA: React.FC<{
  teks: string;
  mulai?: number;
  ukuran?: number;
}> = ({ teks, mulai = 0, ukuran = 56 }) => {
  const frame = useCurrentFrame();
  const p = pegas(frame, mulai, 200);
  const denyut = frame > mulai + 20 ? 1 + 0.025 * Math.sin(((frame - mulai - 20) / 30) * Math.PI * 2) : 1;
  return (
    <div
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: ukuran * 0.35,
        backgroundColor: warna.whatsapp,
        color: warna.tinta,
        borderRadius: 16,
        padding: `${ukuran * 0.42}px ${ukuran * 0.7}px`,
        ...gayaSemiPadat,
        fontWeight: 800,
        fontSize: ukuran,
        lineHeight: 1,
        boxShadow: "0 18px 40px -18px rgba(0, 0, 0, 0.45)",
        opacity: p,
        transform: `scale(${interpolate(p, [0, 1], [0.7, 1]) * denyut})`,
        whiteSpace: "nowrap",
      }}
    >
      <IkonChat ukuran={ukuran * 1.15} />
      {teks}
    </div>
  );
};
