import { gayaBadan, tintaPudar, warna } from "../brand";

/** Tebal bingkai (rim logam + bezel) dan tinggi bilah alamat. Geometri layar di `LayarRekaman` bergantung pada ini. */
export const BEZEL_LAPTOP = 18;
export const BILAH_LAPTOP = 70;
const RIM = 5;

/**
 * Layar laptop berdimensi tanpa merek (rim logam, bezel, engsel, bayangan berlapis seperti `LayarHP`), berisi
 * jendela browser dengan bilah alamat. Dipakai tutorial yang halamannya hanya ada di laptop (Seller Center, ep11).
 */
export const LayarLaptop: React.FC<{ children: React.ReactNode; lebar: number; tinggi: number; situs: string; bilah?: number }> = ({
  children,
  lebar,
  tinggi,
  situs,
  bilah = BILAH_LAPTOP,
}) => (
  <div style={{ position: "relative", width: lebar, height: tinggi }}>
    <div
      style={{
        width: "100%",
        height: "100%",
        borderRadius: 30,
        padding: RIM,
        background: "linear-gradient(140deg, #D9D8E2 0%, #8D8C99 22%, #3E3D48 55%, #7C7B88 80%, #C9C8D3 100%)",
        boxShadow: "0 2px 0 1px rgba(255, 255, 255, 0.10), 0 18px 30px -12px rgba(8, 6, 40, 0.55), 0 70px 120px -40px rgba(8, 6, 40, 0.75)",
      }}
    >
      <div style={{ width: "100%", height: "100%", borderRadius: 30 - RIM, padding: BEZEL_LAPTOP - RIM, backgroundColor: "#0E0D12" }}>
        <div style={{ position: "relative", width: "100%", height: "100%", borderRadius: 12, overflow: "hidden", backgroundColor: warna.kertas }}>
          <div
            style={{
              height: bilah,
              display: "flex",
              alignItems: "center",
              gap: 18,
              padding: "0 22px",
              backgroundColor: warna.mailer,
              borderBottom: `1px solid ${tintaPudar(0.15)}`,
            }}
          >
            <span style={{ display: "flex", gap: 9 }}>
              {[0, 1, 2].map((i) => (
                <span key={i} style={{ width: 15, height: 15, borderRadius: 8, backgroundColor: tintaPudar(0.25) }} />
              ))}
            </span>
            <span
              style={{
                flex: 1,
                height: bilah - 24 + (bilah < BILAH_LAPTOP ? 10 : 0),
                borderRadius: 23,
                backgroundColor: warna.kertas,
                border: `1px solid ${tintaPudar(0.15)}`,
                display: "flex",
                alignItems: "center",
                padding: "0 22px",
                ...gayaBadan,
                fontSize: bilah < BILAH_LAPTOP ? 24 : 27,
                fontWeight: 600,
                color: warna.tinta,
                whiteSpace: "nowrap",
              }}
            >
              {situs}
            </span>
          </div>
          {children}
        </div>
      </div>
    </div>
    {/* Badan laptop: papan ketik terlihat dari depan sebagai bilah logam tipis dengan lekuk pembuka. */}
    <div
      style={{
        position: "absolute",
        left: -34,
        right: -34,
        top: tinggi - 2,
        height: 34,
        borderRadius: "4px 4px 22px 22px",
        background: "linear-gradient(180deg, #E4E3EC 0%, #A9A8B5 45%, #5F5E6B 100%)",
        boxShadow: "0 40px 60px -20px rgba(8, 6, 40, 0.7)",
      }}
    >
      <div style={{ margin: "0 auto", width: 170, height: 11, borderRadius: "0 0 10px 10px", backgroundColor: "#7C7B88" }} />
    </div>
  </div>
);
