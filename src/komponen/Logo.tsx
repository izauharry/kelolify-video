import { Img, staticFile } from "remotion";

/**
 * Logo Kelolify dari berkas asli pemilik (`public/brand/`, disalin oleh
 * `scripts/salin-brand.py`). Jangan menggambar ulang huruf K.
 * - `susun="baris"`: lambang K di kiri, wordmark di kanan (kepala/kaki adegan).
 * - `susun="tumpuk"`: lambang di atas wordmark (adegan penutup).
 */
export const Logo: React.FC<{
  varian?: "navy" | "putih";
  tinggi?: number;
  susun?: "baris" | "tumpuk";
  style?: React.CSSProperties;
}> = ({ varian = "navy", tinggi = 90, susun = "baris", style }) => {
  const akhiran = varian === "putih" ? "-putih" : "";
  return (
    <div
      style={{
        display: "flex",
        flexDirection: susun === "baris" ? "row" : "column",
        alignItems: "center",
        gap: tinggi * (susun === "baris" ? 0.3 : 0.25),
        ...style,
      }}
    >
      <Img src={staticFile(`brand/lambang-k${akhiran}.png`)} style={{ height: tinggi }} />
      <Img
        src={staticFile(`brand/wordmark${akhiran}.png`)}
        style={{ height: susun === "baris" ? tinggi * 0.62 : tinggi * 0.5 }}
      />
    </div>
  );
};
