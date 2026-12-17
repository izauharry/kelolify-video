import { Img, staticFile } from "remotion";
import { warna } from "../brand";

/** Ikon aplikasi bank generik (gedung berpilar). Sengaja bukan logo bank mana pun. */
export const IkonBank: React.FC<{ ukuran?: number }> = ({ ukuran = 56 }) => (
  <div
    style={{
      width: ukuran,
      height: ukuran,
      borderRadius: ukuran * 0.28,
      backgroundColor: warna.tinta,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      flexShrink: 0,
    }}
  >
    <svg width={ukuran * 0.62} height={ukuran * 0.62} viewBox="0 0 24 24" aria-hidden>
      <path d="M12 2 2 7v2h20V7L12 2Z" fill="#fff" />
      <path d="M4 10h3v8H4zM10.5 10h3v8h-3zM17 10h3v8h-3zM2 19h20v3H2z" fill="#fff" />
    </svg>
  </div>
);

/** Ikon aplikasi Kelolify Admin: lambang K putih di kotak navy. */
export const IkonKelolify: React.FC<{ ukuran?: number }> = ({ ukuran = 56 }) => (
  <div
    style={{
      width: ukuran,
      height: ukuran,
      borderRadius: ukuran * 0.28,
      backgroundColor: warna.navy,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      flexShrink: 0,
    }}
  >
    <Img src={staticFile("brand/lambang-k-putih.png")} style={{ height: ukuran * 0.62 }} />
  </div>
);

/** Ikon gelembung chat untuk tombol ke WhatsApp (bentuk umum, bukan logo WhatsApp). */
export const IkonChat: React.FC<{ ukuran?: number; warnaIkon?: string }> = ({
  ukuran = 56,
  warnaIkon = warna.tinta,
}) => (
  <svg width={ukuran} height={ukuran} viewBox="0 0 24 24" aria-hidden>
    <path
      d="M12 2.5c-5.25 0-9.5 3.9-9.5 8.7 0 2.6 1.25 4.95 3.25 6.55L5 21.5l4.1-2.05c.92.25 1.89.38 2.9.38 5.25 0 9.5-3.9 9.5-8.62S17.25 2.5 12 2.5Z"
      fill={warnaIkon}
    />
    <circle cx="7.9" cy="11.2" r="1.35" fill={warna.whatsapp} />
    <circle cx="12" cy="11.2" r="1.35" fill={warna.whatsapp} />
    <circle cx="16.1" cy="11.2" r="1.35" fill={warna.whatsapp} />
  </svg>
);
