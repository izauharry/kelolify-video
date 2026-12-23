import { gayaSemiPadat, warna } from "../brand";

/** Tebal bingkai total (rim logam + bezel hitam). Geometri layar di `LayarRekaman` bergantung pada ini. */
export const BEZEL_HP = 18;
const RIM = 6;

/** Tombol samping: pipih logam dengan sorotan tipis, menempel di luar tepi bingkai. */
const TombolSamping: React.FC<{ sisi: "kiri" | "kanan"; atas: number; tinggi: number }> = ({ sisi, atas, tinggi }) => (
  <div
    style={{
      position: "absolute",
      top: atas,
      [sisi === "kiri" ? "left" : "right"]: -7,
      width: 10,
      height: tinggi,
      borderRadius: 4,
      background:
        sisi === "kiri"
          ? "linear-gradient(90deg, #5B5A66 0%, #B9B8C4 45%, #6E6D79 100%)"
          : "linear-gradient(270deg, #5B5A66 0%, #B9B8C4 45%, #6E6D79 100%)",
      boxShadow: "0 2px 4px rgba(10, 8, 40, 0.35)",
    }}
  />
);

/**
 * Bingkai HP berdimensi tanpa merek ponsel (masukan pemilik 17 Des 2026: "mockup HP terlalu flat"):
 * rim logam bergradasi dengan sorotan, bezel hitam, tombol samping, bayangan berlapis (dekat + jauh),
 * dan pantulan kaca diagonal yang samar di atas layar. Isi layar = `children`, dengan bilah status.
 * Tebal bingkai tetap `BEZEL_HP` (18 px) supaya koordinat rekaman tidak bergeser.
 * Boleh menjorok keluar bawah frame: tepi bawah video tertutup UI aplikasi.
 */
export const LayarHP: React.FC<{
  children: React.ReactNode;
  lebar?: number;
  tinggi?: number;
  jam?: string;
  latarLayar?: string;
  /** Warna jam & ikon di bilah status (putih di atas layar gelap). */
  warnaStatus?: string;
  /** Matikan pantulan kaca (mis. saat layar perlu terbaca persis untuk potret). */
  pantulan?: boolean;
  style?: React.CSSProperties;
}> = ({ children, lebar = 660, tinggi = 1360, jam = "09.41", latarLayar = "#F3F4F7", warnaStatus = warna.tinta, pantulan = true, style }) => {
  const radius = 84;
  return (
    <div
      style={{
        position: "relative",
        width: lebar,
        height: tinggi,
        borderRadius: radius,
        padding: RIM,
        // Rim logam: terang di kiri-atas, gelap di kanan-bawah (cahaya dari kiri-atas, sama dengan latar hero).
        background: "linear-gradient(140deg, #D9D8E2 0%, #8D8C99 22%, #3E3D48 55%, #7C7B88 80%, #C9C8D3 100%)",
        boxShadow: [
          "0 2px 0 1px rgba(255, 255, 255, 0.10)", // tepi terang
          "0 18px 30px -12px rgba(8, 6, 40, 0.55)", // bayangan dekat
          "0 70px 120px -40px rgba(8, 6, 40, 0.75)", // bayangan jauh, lembut
        ].join(", "),
        ...style,
      }}
    >
      <TombolSamping sisi="kanan" atas={260} tinggi={150} />
      <TombolSamping sisi="kanan" atas={450} tinggi={90} />
      <TombolSamping sisi="kiri" atas={300} tinggi={110} />
      <div
        style={{
          width: "100%",
          height: "100%",
          borderRadius: radius - RIM,
          padding: BEZEL_HP - RIM,
          backgroundColor: "#0E0D12",
          boxShadow: "inset 0 0 0 1.5px rgba(255, 255, 255, 0.08), inset 0 2px 6px rgba(255, 255, 255, 0.10)",
        }}
      >
        <div
          style={{
            position: "relative",
            width: "100%",
            height: "100%",
            borderRadius: radius - BEZEL_HP,
            overflow: "hidden",
            backgroundColor: latarLayar,
          }}
        >
          {/* Bilah status */}
          <div
            style={{
              height: 70,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              padding: "0 48px",
              ...gayaSemiPadat,
              fontSize: 30,
              color: warnaStatus,
            }}
          >
            <span>{jam}</span>
            <span style={{ display: "flex", gap: 10, alignItems: "center" }}>
              <svg width="34" height="24" viewBox="0 0 34 24" aria-hidden>
                {[0, 1, 2, 3].map((i) => (
                  <rect key={i} x={i * 9} y={18 - i * 6} width="6" height={6 + i * 6} rx="1.5" fill={warnaStatus} />
                ))}
              </svg>
              <svg width="44" height="24" viewBox="0 0 44 24" aria-hidden>
                <rect x="1" y="2" width="36" height="20" rx="5" fill="none" stroke={warnaStatus} strokeWidth="2.5" />
                <rect x="5" y="6" width="24" height="12" rx="2" fill={warnaStatus} />
                <rect x="39" y="8" width="4" height="8" rx="1.5" fill={warnaStatus} />
              </svg>
            </span>
          </div>
          {/* Lubang kamera dengan kilau lensa */}
          <div
            style={{
              position: "absolute",
              top: 22,
              left: "50%",
              width: 28,
              height: 28,
              marginLeft: -14,
              borderRadius: 14,
              background: "radial-gradient(circle at 35% 35%, #3B3A55 0%, #0E0D12 60%)",
              boxShadow: "0 0 0 3px #0E0D12",
              zIndex: 2,
            }}
          />
          {children}
          {/* Pantulan kaca: pita diagonal sangat samar + kilau di tepi atas. Tidak menutupi isi secara berarti. */}
          {pantulan ? (
            <div
              style={{
                position: "absolute",
                inset: 0,
                pointerEvents: "none",
                background:
                  "linear-gradient(118deg, rgba(255,255,255,0) 30%, rgba(255,255,255,0.10) 38%, rgba(255,255,255,0) 52%)",
                boxShadow: "inset 0 0 0 1px rgba(0, 0, 0, 0.25), inset 0 3px 10px rgba(255, 255, 255, 0.18)",
                borderRadius: radius - BEZEL_HP,
                zIndex: 3,
              }}
            />
          ) : null}
        </div>
      </div>
    </div>
  );
};
