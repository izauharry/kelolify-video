import { interpolate, useCurrentFrame } from "remotion";
import { gayaJudul, warna } from "../brand";
import { pegas } from "./gerak";
import { Stabilo } from "./Stabilo";

/**
 * Teks hook 3 detik pertama: huruf padat navy, besar, muncul kata demi kata.
 * `stabilo` = satu kata (persis seperti tertulis di `baris`) yang disapu stabilo
 * sesudah semua kata tampil.
 *
 * Aturan naskah: hook ≤ 6 kata, berupa pertanyaan atau pernyataan masalah yang
 * dikenali pemilik toko PO dari mejanya sendiri.
 */
export const TeksHook: React.FC<{
  baris: string[];
  stabilo?: string;
  ukuran?: number;
  mulai?: number;
  /** Jeda antarkata, dalam frame. */
  jeda?: number;
  warnaTeks?: string;
  rata?: "left" | "center";
  /** Di atas latar navy: teks putih, stabilo jadi blok penuh bertulisan gelap. */
  gelap?: boolean;
}> = ({ baris, stabilo, ukuran = 190, mulai = 0, jeda = 4, warnaTeks, rata = "left", gelap = false }) => {
  warnaTeks = warnaTeks ?? (gelap ? warna.kertas : warna.navy);
  const frame = useCurrentFrame();
  const semuaKata = baris.flatMap((b) => b.split(" "));
  const akhirKata = mulai + (semuaKata.length - 1) * jeda;
  let urutan = 0;

  return (
    <div style={{ ...gayaJudul, fontSize: ukuran, color: warnaTeks, textAlign: rata }}>
      {baris.map((b, i) => (
        <div key={i} style={{ display: "block" }}>
          {b.split(" ").map((kata, j) => {
            const k = urutan++;
            const p = pegas(frame, mulai + k * jeda, 220);
            const y = interpolate(p, [0, 1], [0.35, 0]);
            const isi =
              kata === stabilo ? (
                <Stabilo mulai={akhirKata + 6} durasi={10} gelap={gelap}>
                  {kata}
                </Stabilo>
              ) : (
                kata
              );
            return (
              <span
                key={j}
                style={{
                  display: "inline-block",
                  opacity: p,
                  transform: `translateY(${y}em)`,
                  marginRight: "0.22em",
                }}
              >
                {isi}
              </span>
            );
          })}
        </div>
      ))}
    </div>
  );
};
