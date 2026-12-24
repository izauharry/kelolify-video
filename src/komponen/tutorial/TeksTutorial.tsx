import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { bentukDari, gayaBadan, gayaSemiPadat, tintaPudar, warna, zonaAman, zonaAmanMendatar } from "../../brand";
import { PRESET_GERAK } from "../gerak";
import { Kertas } from "../Kertas";
import { gayaJudulTutorial } from "./gaya";
import { langkahPada, type Kalimat, type Langkah } from "./rekaman";

/**
 * Bar langkah bernomor di atas HP ("Langkah 2 dari 5 · Keep Produk"). Nomor aktif navy, sisanya
 * pudar. Waktu dalam detik rekaman; `geser` = detik rekaman pada frame 0 komponen ini.
 */
export const BarLangkah: React.FC<{ langkah: Langkah[]; geser?: number }> = ({ langkah, geser = 0 }) => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  // Mendatar: satu baris tipis (tepi bawahnya `barLangkah` di `tataLayar`), supaya layar laptop mendapat tempat.
  const datar = bentukDari(width, height) === "mendatar";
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
        top: datar ? 20 : zonaAman.atas,
        left: datar ? zonaAmanMendatar.kiri : zonaAman.kiri,
        right: datar ? zonaAmanMendatar.kanan : zonaAman.kanan,
        height: datar ? 78 : undefined,
        display: "flex",
        alignItems: "center",
        gap: 20,
        padding: datar ? "0 26px 0 14px" : "14px 22px",
        backgroundColor: warna.kertas,
        borderRadius: 4,
        boxShadow: "0 2px 4px rgba(20, 18, 60, 0.12), 0 18px 40px -20px rgba(20, 18, 60, 0.35)",
        zIndex: 2,
      }}
    >
      {ringkas ? (
        // Banyak langkah: satu lingkaran nomor aktif + "dari N" dan garis kemajuan, supaya judul langkah
        // tetap utuh (12 lingkaran memakan seluruh lebar bar).
        <div style={{ display: "flex", flexDirection: datar ? "row" : "column", alignItems: "center", gap: datar ? 14 : 8, flexShrink: 0 }}>
          <div
            style={{
              width: datar ? 52 : 64,
              height: datar ? 52 : 64,
              borderRadius: 32,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              ...gayaSemiPadat,
              fontSize: datar ? 30 : 34,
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
      <div style={{ display: "flex", flexDirection: datar ? "row" : "column", alignItems: datar ? "center" : undefined, gap: datar ? 40 : 14, minWidth: 0, flex: 1 }}>
      <div
        style={{
          ...gayaJudulTutorial,
          fontSize: datar ? 38 : 46,
          color: warna.navy,
          opacity: masuk,
          transform: `translateY(${(1 - masuk) * 12}px)`,
          whiteSpace: "nowrap",
          overflow: "hidden",
          textOverflow: "ellipsis",
          // overflow hidden + lineHeight 1,05 memotong ekor huruf p/g/j (pratinjau ep3 18 Des): beri ruang bawah.
          lineHeight: 1.3,
          marginBottom: datar ? 0 : -6,
          flexShrink: 0,
        }}
      >
        {aktif.judul}
      </div>
      {ringkas ? (
        <div style={{ display: "flex", gap: 8, flex: datar ? 1 : undefined }}>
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

/**
 * Subtitle per kalimat di atas kertas putih (gaya Kelolify), TANPA sapuan stabilo kuning (pemilik 18 Des 2026).
 * Field `sorot` di naskah tetap ada tapi tidak dipakai di subtitle. Diletakkan di dalam zona aman
 * bagian bawah (`bawah` px dari tepi bawah zona aman). Waktu dalam detik rekaman.
 */
export const SubtitleKalimat: React.FC<{ kalimat: Kalimat[]; geser?: number; bawah?: number }> = ({
  kalimat,
  geser = 0,
  bawah = 0,
}) => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const datar = bentukDari(width, height) === "mendatar";
  const detik = frame / fps + geser;
  const k = kalimat.find((x) => detik >= x.mulai && detik < x.selesai);
  if (!k) return null;
  const frameMulai = Math.round((k.mulai - geser) * fps);
  const masuk = interpolate(frame - frameMulai, [0, PRESET_GERAK.transisi * fps * 0.5], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <div
      style={{
        position: "absolute",
        left: datar ? 160 : zonaAman.kiri,
        right: datar ? 160 : zonaAman.kanan,
        bottom: (datar ? 34 : zonaAman.bawah) + bawah,
        display: "flex",
        justifyContent: "center",
        opacity: masuk,
        transform: `translateY(${(1 - masuk) * 16}px)`,
      }}
    >
      <Kertas style={{ padding: datar ? "16px 30px" : "22px 30px", maxWidth: "100%" }}>
        <div style={{ ...gayaBadan, fontWeight: 600, fontSize: datar ? 42 : 52, lineHeight: 1.22, textAlign: "center" }}>
          {/* "DP-nya", "dua-duanya" tidak boleh terbelah di ujung baris (A05, 24 Des 2026): pakai tanda hubung tak terputus. */}
          {k.teks.replace(/(\w)-(?=\w)/g, "$1\u2011")}
        </div>
      </Kertas>
    </div>
  );
};
