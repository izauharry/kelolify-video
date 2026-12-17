import { AbsoluteFill, Audio, Img, interpolate, Sequence, staticFile, useCurrentFrame } from "remotion";
import { detik, gayaBadan, gayaMerek, gradasiNavy, warna, zonaAman } from "../brand";
import { AreaAman } from "./AreaAman";
import { AksenSapuan } from "./Latar";
import { maju, pegas } from "./gerak";
import { TombolChatWA } from "./TombolChatWA";

/**
 * Outro merek Kelolify: SAMA PERSIS di akhir setiap video, supaya penonton mengenali
 * Kelolify dari penutupnya. Isinya tetap, tanpa props teks: kalau mau pesan khusus per
 * video, taruh di adegan sebelum outro.
 *
 * Urutan (30 fps):
 * - 0–12   band navy naik dari bawah menutup adegan sebelumnya (latar di atasnya
 *          transparan, jadi pasang outro tumpang `TUMPANG_OUTRO` frame dengan adegan
 *          terakhir; lihat `src/video/CekTransfer.tsx`).
 * - 10–24  lambang K mendarat 1,9× → 1× (gerak stempel khas Kelolify), sekali.
 * - 20–32  wordmark menyusul.
 * - 32–58  slogan tiga baris, "ringan." berwarna stabilo.
 * - 54–    tombol "Chat WA untuk demo gratis" + kelolify.com, ditahan sampai habis
 *          (±4,6 detik terbaca, aturan ajakan ≥ 3 detik).
 *
 * Suara: sonic logo dari pemilik (`public/suara/sonic-logo.mp3`, 6,1 dtk) mulai frame
 * `MULAI_SONIC`, jadi pukulan pertamanya (0,05 dtk di berkas) jatuh saat lambang K
 * mendarat. Outro dibuat 6,4 dtk supaya sonic logo habis utuh, tidak terpotong.
 */
export const DURASI_OUTRO = detik(6.4);

/** Frame outro saat sonic logo mulai diputar. */
const MULAI_SONIC = 9;

/** Frame tumpang dengan adegan terakhir, selama band navy naik. */
export const TUMPANG_OUTRO = 12;

const TAGLINE = [
  ["Kelola", "Pre-Order", "dan"],
  ["Ready", "Stock", "Lebih", "Mudah."],
  ["Tim", "Kerja", "Lebih", "Ringan."],
];
const AKSEN = "Ringan.";

export const OutroKelolify: React.FC = () => {
  const frame = useCurrentFrame();

  // Band navy naik dari bawah. Tepi atasnya lurus seperti pita lakban, tanpa lengkung.
  const band = maju(frame, 0, TUMPANG_OUTRO);

  // Lambang K mendarat seperti stempel.
  const lambang = pegas(frame, 10, 260);
  const lambangSkala = interpolate(lambang, [0, 1], [1.9, 1]);
  const lambangOpasitas = frame < 10 ? 0 : interpolate(lambang, [0, 0.5], [0, 1], { extrapolateRight: "clamp" });

  const wordmark = pegas(frame, 20, 180);
  const domain = pegas(frame, 64, 160);

  return (
    <AbsoluteFill>
      <Sequence from={MULAI_SONIC} name="Sonic logo" layout="none">
        <Audio src={staticFile("suara/sonic-logo.mp3")} />
      </Sequence>
      <AbsoluteFill
        style={{
          background: gradasiNavy,
          transform: `translateY(${(1 - band) * 100}%)`,
        }}
      >
        <AksenSapuan />
      </AbsoluteFill>
      {/* Isi di TENGAH layar (540, 960), bukan di tengah zona aman yang miring ke kiri-atas:
          tepi kiri-kanan sama 120 px, atas-bawah sama 220 px. Isi setinggi ±970 px, jadi
          ujung bawahnya (±1445) tetap di atas batas aman bawah 1500. */}
      <AreaAman
        style={{
          left: zonaAman.kanan,
          bottom: zonaAman.atas,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          textAlign: "center",
        }}
      >
        <Img
          src={staticFile("brand/lambang-k-putih.png")}
          style={{
            height: 230,
            opacity: lambangOpasitas,
            transform: `scale(${lambangSkala})`,
          }}
        />
        <Img
          src={staticFile("brand/wordmark-putih.png")}
          style={{
            height: 104,
            marginTop: 44,
            opacity: wordmark,
            transform: `translateY(${interpolate(wordmark, [0, 1], [24, 0])}px)`,
          }}
        />

        {/* Slogan memakai font merek Plus Jakarta Sans Bold (pilihan pemilik 17 Des), huruf
            besar di awal kata. */}
        <div
          style={{
            ...gayaMerek,
            fontSize: 64,
            color: warna.kertas,
            marginTop: 80,
          }}
        >
          {TAGLINE.map((baris, i) => (
            <div key={i} style={{ display: "flex", justifyContent: "center", whiteSpace: "nowrap" }}>
              {baris.map((kata, j) => {
                const p = pegas(frame, 32 + i * 7 + j * 2, 200);
                return (
                  <span
                    key={j}
                    style={{
                      display: "inline-block",
                      marginRight: j < baris.length - 1 ? "0.26em" : 0,
                      color: kata === AKSEN ? warna.stabilo : undefined,
                      opacity: p,
                      transform: `translateY(${interpolate(p, [0, 1], [28, 0])}px)`,
                    }}
                  >
                    {kata}
                  </span>
                );
              })}
            </div>
          ))}
        </div>

        <div style={{ marginTop: 80 }}>
          <TombolChatWA teks="Chat WA untuk demo gratis" mulai={54} ukuran={54} />
        </div>
        <div
          style={{
            ...gayaBadan,
            fontWeight: 700,
            fontSize: 44,
            color: warna.kertas,
            marginTop: 44,
            opacity: domain * 0.85,
          }}
        >
          kelolify.com
        </div>
      </AreaAman>
    </AbsoluteFill>
  );
};

/** Durasi total video = isi + outro − tumpang. Pakai untuk `durationInFrames` di Root. */
export const durasiDenganOutro = (durasiIsi: number) => durasiIsi + DURASI_OUTRO - TUMPANG_OUTRO;

/**
 * Pasang outro sesudah isi video. `setelah` = frame berakhirnya adegan terakhir; outro
 * mulai `TUMPANG_OUTRO` frame lebih awal supaya band navy naik menutup adegan itu.
 * Taruh sebagai anak TERAKHIR komposisi supaya berada di atas.
 */
export const SisipOutro: React.FC<{ setelah: number }> = ({ setelah }) => (
  <Sequence name="Outro Kelolify" from={setelah - TUMPANG_OUTRO} durationInFrames={DURASI_OUTRO}>
    <OutroKelolify />
  </Sequence>
);

/** Outro berdiri sendiri (komposisi `OutroKelolify` di Root, untuk disambung di CapCut):
 *  band navy naik di atas latar abu, karena tidak ada adegan sebelumnya. */
export const OutroMandiri: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: warna.mailer }}>
    <OutroKelolify />
  </AbsoluteFill>
);
