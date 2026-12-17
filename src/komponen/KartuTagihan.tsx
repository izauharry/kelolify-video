import { interpolate, useCurrentFrame } from "remotion";
import { gayaBadan, gayaPadat, gayaSemiPadat, tintaPudar, warna } from "../brand";
import { pecahKodeUnik } from "./angka";
import { pegas } from "./gerak";
import { Kertas } from "./Kertas";
import { Stabilo } from "./Stabilo";
import { Stempel } from "./Stempel";

/**
 * Tagihan satu pembeli, berkepala hitam ala label thermal. Data fiktif.
 *
 * Linimasa (frame relatif terhadap Sequence pemanggil):
 * - `mulai`        kartu muncul, status "Menunggu transfer"
 * - `cocokMulai`   tiga digit kode unik disapu stabilo (transfer dicocokkan)
 * - `lunasMulai`   stempel LUNAS mendarat, status berganti
 */
export const KartuTagihan: React.FC<{
  nomor: string;
  nama: string;
  barang: string;
  total: number;
  kodeUnik: number;
  mulai?: number;
  cocokMulai?: number;
  lunasMulai?: number;
  style?: React.CSSProperties;
}> = ({ nomor, nama, barang, total, kodeUnik, mulai = 0, cocokMulai, lunasMulai, style }) => {
  const frame = useCurrentFrame();
  const p = pegas(frame, mulai, 180);
  const { depan, belakang } = pecahKodeUnik(total);
  const sudahLunas = lunasMulai !== undefined && frame >= lunasMulai;
  const sudahCocok = cocokMulai !== undefined && frame >= cocokMulai;

  return (
    <div
      style={{
        position: "relative",
        opacity: p,
        transform: `translateY(${interpolate(p, [0, 1], [60, 0])}px)`,
        ...style,
      }}
    >
      <Kertas style={{ overflow: "hidden" }}>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            backgroundColor: warna.tinta,
            color: warna.kertas,
            padding: "18px 30px",
          }}
        >
          <span style={{ ...gayaPadat, fontSize: 40, letterSpacing: "0.04em" }}>TAGIHAN</span>
          <span style={{ ...gayaSemiPadat, fontSize: 34, opacity: 0.85 }}>{nomor}</span>
        </div>
        <div style={{ padding: "24px 30px 28px" }}>
          <div style={{ ...gayaBadan, fontSize: 24, fontWeight: 600, letterSpacing: "0.08em", color: tintaPudar(0.6) }}>
            KEPADA
          </div>
          <div style={{ ...gayaPadat, fontSize: 62, marginTop: 4 }}>{nama}</div>
          <div style={{ ...gayaBadan, fontSize: 32, color: tintaPudar(0.8), marginTop: 10 }}>{barang}</div>
          <div style={{ borderTop: `3px solid ${warna.tinta}`, margin: "22px 0 16px" }} />
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span style={{ ...gayaBadan, fontSize: 26, color: tintaPudar(0.65) }}>Total transfer</span>
            <span
              style={{
                ...gayaSemiPadat,
                fontSize: 26,
                padding: "10px 18px",
                borderRadius: 999,
                backgroundColor: sudahLunas ? warna.navyLembut : warna.mailer,
                color: sudahLunas ? warna.navy : tintaPudar(0.75),
                whiteSpace: "nowrap",
              }}
            >
              {sudahLunas ? "Lunas" : "Menunggu transfer"}
            </span>
          </div>
          <div style={{ ...gayaSemiPadat, fontSize: 72, fontWeight: 800, fontStretch: "84%", whiteSpace: "nowrap" }}>
            {depan}
            {cocokMulai !== undefined ? (
              <Stabilo mulai={cocokMulai} durasi={10}>
                {belakang}
              </Stabilo>
            ) : (
              belakang
            )}
          </div>
          <div style={{ ...gayaBadan, fontSize: 26, color: tintaPudar(0.65), marginTop: 4 }}>
            {sudahCocok ? `Cocok dengan kode unik ${kodeUnik}` : `Termasuk kode unik ${kodeUnik}`}
          </div>
        </div>
      </Kertas>
      {lunasMulai !== undefined ? (
        <div style={{ position: "absolute", right: 34, top: 96 }}>
          <Stempel mulai={lunasMulai} ukuran={92} miring={-12}>
            Lunas
          </Stempel>
        </div>
      ) : null}
    </div>
  );
};
