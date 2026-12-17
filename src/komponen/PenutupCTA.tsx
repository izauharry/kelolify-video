import { interpolate, useCurrentFrame } from "remotion";
import { gayaBadan, gayaPadat, warna } from "../brand";
import { AreaAman } from "./AreaAman";
import { pegas } from "./gerak";
import { Latar } from "./Latar";
import { Logo } from "./Logo";
import { TombolChatWA } from "./TombolChatWA";

/**
 * Adegan penutup semua video: band navy, logo, satu kalimat janji, tombol ke WhatsApp,
 * dan domain. Iklan Kelolify memakai tujuan klik-ke-WhatsApp, jadi tombolnya selalu
 * ajakan chat WA. Tahan minimal 3 detik supaya sempat dibaca.
 *
 * `aksen` = satu kata di `judul` yang diberi warna stabilo (di atas navy, stabilo jadi
 * warna teks, bukan sapuan).
 */
export const PenutupCTA: React.FC<{
  judul: string[];
  aksen?: string;
  tombol?: string;
  domain?: string;
}> = ({ judul, aksen, tombol = "Chat WA untuk demo gratis", domain = "kelolify.com" }) => {
  const frame = useCurrentFrame();
  const logo = pegas(frame, 0, 160);
  const teks = pegas(frame, 6, 180);
  const dom = pegas(frame, 30, 160);
  return (
    <Latar varian="navy">
      <AreaAman
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          textAlign: "center",
          gap: 70,
        }}
      >
        <div style={{ opacity: logo, transform: `scale(${interpolate(logo, [0, 1], [0.85, 1])})` }}>
          <Logo varian="putih" tinggi={170} susun="tumpuk" />
        </div>
        <div
          style={{
            ...gayaPadat,
            fontSize: 118,
            color: warna.kertas,
            opacity: teks,
            transform: `translateY(${interpolate(teks, [0, 1], [30, 0])}px)`,
          }}
        >
          {judul.map((baris, i) => (
            <div key={i}>
              {baris.split(" ").map((kata, j) => (
                <span key={j} style={{ color: kata === aksen ? warna.stabilo : undefined }}>
                  {kata}{" "}
                </span>
              ))}
            </div>
          ))}
        </div>
        <TombolChatWA teks={tombol} mulai={18} ukuran={54} />
        <div style={{ ...gayaBadan, fontWeight: 700, fontSize: 44, color: warna.kertas, opacity: dom * 0.8 }}>
          {domain}
        </div>
      </AreaAman>
    </Latar>
  );
};
