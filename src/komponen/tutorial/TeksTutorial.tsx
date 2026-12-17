import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { gayaBadan, gayaSemiPadat, tintaPudar, warna, zonaAman } from "../../brand";
import { PRESET_GERAK } from "../gerak";
import { Kertas } from "../Kertas";
import { gayaJudulTutorial } from "./gaya";
import { Stabilo } from "../Stabilo";
import { langkahPada, type Kalimat, type Langkah } from "./rekaman";

/**
 * Bar langkah bernomor di atas HP ("Langkah 2 dari 5 · Keep Produk"). Nomor aktif navy, sisanya
 * pudar. Waktu dalam detik rekaman; `geser` = detik rekaman pada frame 0 komponen ini.
 */
export const BarLangkah: React.FC<{ langkah: Langkah[]; geser?: number }> = ({ langkah, geser = 0 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const detik = frame / fps + geser;
  const aktif = langkahPada(detik, langkah);
  if (!aktif) return null;
  const ringkas = langkah.length > 5;
  const masuk = interpolate(detik - aktif.mulai, [0, PRESET_GERAK.transisi], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  return (
    <div
      style={{
        position: "absolute",
        top: zonaAman.atas,
        left: zonaAman.kiri,
        right: zonaAman.kanan,
        display: "flex",
        alignItems: "center",
        gap: 20,
        padding: "14px 22px",
        backgroundColor: warna.kertas,
        borderRadius: 4,
        boxShadow: "0 2px 4px rgba(20, 18, 60, 0.12), 0 18px 40px -20px rgba(20, 18, 60, 0.35)",
        zIndex: 2,
      }}
    >
      {ringkas ? (
        // Banyak langkah: satu lingkaran nomor aktif + "dari N" dan garis kemajuan, supaya judul langkah
        // tetap utuh (12 lingkaran memakan seluruh lebar bar).
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 8, flexShrink: 0 }}>
          <div
            style={{
              width: 64,
              height: 64,
              borderRadius: 32,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              ...gayaSemiPadat,
              fontSize: 34,
              backgroundColor: warna.navy,
              color: warna.kertas,
            }}
          >
            {aktif.nomor}
          </div>
          <div style={{ ...gayaSemiPadat, fontSize: 24, color: tintaPudar(0.6), whiteSpace: "nowrap" }}>
            dari {langkah.length}
          </div>
        </div>
      ) : (
      <div style={{ display: "flex", gap: 10 }}>
        {langkah.map((l) => (
          <div
            key={l.nomor}
            style={{
              width: 54,
              height: 54,
              borderRadius: 27,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              ...gayaSemiPadat,
              fontSize: 30,
              backgroundColor: l.nomor === aktif.nomor ? warna.navy : warna.kertas,
              color: l.nomor === aktif.nomor ? warna.kertas : tintaPudar(0.45),
              border: `3px solid ${l.nomor <= aktif.nomor ? warna.navy : warna.mailerTua}`,
            }}
          >
            {l.nomor}
          </div>
        ))}
      </div>
      )}
      <div style={{ display: "flex", flexDirection: "column", gap: 14, minWidth: 0, flex: 1 }}>
      <div
        style={{
          ...gayaJudulTutorial,
          fontSize: 46,
          color: warna.navy,
          opacity: masuk,
          transform: `translateY(${(1 - masuk) * 12}px)`,
          whiteSpace: "nowrap",
          overflow: "hidden",
          textOverflow: "ellipsis",
        }}
      >
        {aktif.judul}
      </div>
      {ringkas ? (
        <div style={{ display: "flex", gap: 8 }}>
          {langkah.map((l) => (
            <div
              key={l.nomor}
              style={{ height: 8, flex: 1, borderRadius: 4, backgroundColor: l.nomor <= aktif.nomor ? warna.navy : warna.mailerTua }}
            />
          ))}
        </div>
      ) : null}
      </div>
    </div>
  );
};

/** Pecah teks jadi [sebelum, sorot, sesudah] untuk sapuan stabilo. */
const pecahSorot = (teks: string, sorot?: string) => {
  const i = sorot ? teks.indexOf(sorot) : -1;
  if (!sorot || i < 0) return [teks, "", ""] as const;
  return [teks.slice(0, i), sorot, teks.slice(i + sorot.length)] as const;
};

/**
 * Subtitle per kalimat di atas kertas putih, kata kunci disapu stabilo. Diletakkan di dalam zona
 * aman bagian bawah (`bawah` px dari tepi bawah zona aman). Waktu dalam detik rekaman.
 */
export const SubtitleKalimat: React.FC<{ kalimat: Kalimat[]; geser?: number; bawah?: number }> = ({
  kalimat,
  geser = 0,
  bawah = 0,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const detik = frame / fps + geser;
  const k = kalimat.find((x) => detik >= x.mulai && detik < x.selesai);
  if (!k) return null;
  const frameMulai = Math.round((k.mulai - geser) * fps);
  const masuk = interpolate(frame - frameMulai, [0, PRESET_GERAK.transisi * fps * 0.5], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const [a, s, b] = pecahSorot(k.teks, k.sorot);
  return (
    <div
      style={{
        position: "absolute",
        left: zonaAman.kiri,
        right: zonaAman.kanan,
        bottom: zonaAman.bawah + bawah,
        display: "flex",
        justifyContent: "center",
        opacity: masuk,
        transform: `translateY(${(1 - masuk) * 16}px)`,
      }}
    >
      <Kertas style={{ padding: "22px 30px", maxWidth: "100%" }}>
        <div style={{ ...gayaBadan, fontWeight: 600, fontSize: 52, lineHeight: 1.22, textAlign: "center" }}>
          {a}
          {s ? <Stabilo mulai={frameMulai + Math.round(0.15 * fps)} durasi={Math.max(1, Math.round(PRESET_GERAK.sapuan * fps))}>{s}</Stabilo> : null}
          {b}
        </div>
      </Kertas>
    </div>
  );
};
