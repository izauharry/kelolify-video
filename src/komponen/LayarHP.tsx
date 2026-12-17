import { gayaSemiPadat, warna } from "../brand";

/**
 * Bingkai HP Android sederhana (tanpa merek ponsel). Isi layar = `children`, dengan
 * bilah status di atas. Boleh menjorok keluar bawah frame: tepi bawah video tertutup UI
 * aplikasi, jadi bagian HP di sana cukup jadi latar.
 */
export const LayarHP: React.FC<{
  children: React.ReactNode;
  lebar?: number;
  tinggi?: number;
  jam?: string;
  latarLayar?: string;
  style?: React.CSSProperties;
}> = ({ children, lebar = 660, tinggi = 1360, jam = "09.41", latarLayar = "#F3F4F7", style }) => {
  const bezel = 18;
  return (
    <div
      style={{
        width: lebar,
        height: tinggi,
        borderRadius: 78,
        backgroundColor: "#16151A",
        padding: bezel,
        boxShadow: "0 40px 80px -30px rgba(20, 18, 60, 0.55)",
        ...style,
      }}
    >
      <div
        style={{
          position: "relative",
          width: "100%",
          height: "100%",
          borderRadius: 62,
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
            padding: "0 44px",
            ...gayaSemiPadat,
            fontSize: 30,
            color: warna.tinta,
          }}
        >
          <span>{jam}</span>
          <span style={{ display: "flex", gap: 10, alignItems: "center" }}>
            <svg width="34" height="24" viewBox="0 0 34 24" aria-hidden>
              {[0, 1, 2, 3].map((i) => (
                <rect key={i} x={i * 9} y={18 - i * 6} width="6" height={6 + i * 6} rx="1.5" fill={warna.tinta} />
              ))}
            </svg>
            <svg width="44" height="24" viewBox="0 0 44 24" aria-hidden>
              <rect x="1" y="2" width="36" height="20" rx="5" fill="none" stroke={warna.tinta} strokeWidth="2.5" />
              <rect x="5" y="6" width="24" height="12" rx="2" fill={warna.tinta} />
              <rect x="39" y="8" width="4" height="8" rx="1.5" fill={warna.tinta} />
            </svg>
          </span>
        </div>
        {/* Lubang kamera */}
        <div
          style={{
            position: "absolute",
            top: 22,
            left: "50%",
            width: 26,
            height: 26,
            marginLeft: -13,
            borderRadius: 13,
            backgroundColor: "#16151A",
          }}
        />
        {children}
      </div>
    </div>
  );
};
