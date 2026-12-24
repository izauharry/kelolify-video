import { memo } from "react";
import { gayaBadan, gayaPadat, gayaSemiPadat, warna } from "../../brand";
import { kain, type WarnaKain } from "./warnaBarang";

/** Ukuran dasar barang di panggung. */
export const UKURAN_BAJU = { w: 150, h: 180 } as const;
export const UKURAN_HIJAB = { w: 150, h: 118 } as const;

/** Gamis terlipat seperti di rak toko: kerah, belahan kancing, lipatan lengan, bidang bayangan kanan. */
export const Baju: React.FC<{ warnaKain: WarnaKain }> = memo(({ warnaKain }) => {
  const k = kain[warnaKain];
  return (
    <svg width={UKURAN_BAJU.w} height={UKURAN_BAJU.h} viewBox="0 0 150 180" style={{ display: "block", overflow: "visible" }} aria-hidden>
      {/* bayangan tipis di bawah lipatan */}
      <path d="M14 172 Q75 186 138 172 L138 178 Q75 190 14 178 Z" fill="rgba(12,10,50,0.28)" />
      {/* badan terlipat */}
      <path d="M14 30 Q14 20 24 18 L54 10 Q75 26 96 10 L126 18 Q136 20 136 30 L140 164 Q140 174 130 174 L20 174 Q10 174 10 164 Z" fill={k.utama} />
      {/* lengan yang dilipat ke belakang */}
      <path d="M14 30 Q14 20 24 18 L36 15 L30 174 L20 174 Q10 174 10 164 Z" fill={k.terang} opacity="0.75" />
      <path d="M126 18 Q136 20 136 30 L140 164 Q140 174 130 174 L112 174 L114 15 Z" fill={k.gelap} opacity="0.55" />
      {/* kerah */}
      <path d="M54 10 Q75 40 96 10 L89 6 Q75 24 61 6 Z" fill={k.gelap} />
      <path d="M61 6 Q75 24 89 6 Q75 12 61 6 Z" fill="rgba(12,10,50,0.35)" />
      {/* belahan dan kancing */}
      <path d="M75 29 L75 174" stroke={k.gelap} strokeWidth="2.5" />
      {[48, 72, 96].map((y) => (
        <circle key={y} cx="75" cy={y} r="3.2" fill={k.terang} stroke={k.gelap} strokeWidth="1.2" />
      ))}
      {/* lipatan bawah */}
      <path d="M11 146 Q75 154 139 146" stroke={k.gelap} strokeWidth="2.5" fill="none" opacity="0.8" />
    </svg>
  );
});
Baju.displayName = "Baju";

/** Hijab terlipat: tumpukan lapis kain dengan ujung segitiga yang dibalik. */
export const Hijab: React.FC<{ warnaKain: WarnaKain }> = memo(({ warnaKain }) => {
  const k = kain[warnaKain];
  return (
    <svg width={UKURAN_HIJAB.w} height={UKURAN_HIJAB.h} viewBox="0 0 150 118" style={{ display: "block", overflow: "visible" }} aria-hidden>
      <path d="M8 108 Q75 120 144 108 L144 114 Q75 124 8 114 Z" fill="rgba(12,10,50,0.28)" />
      <rect x="6" y="14" width="138" height="98" rx="12" fill={k.gelap} />
      <rect x="6" y="10" width="138" height="92" rx="12" fill={k.utama} />
      <rect x="6" y="6" width="138" height="86" rx="12" fill={k.terang} />
      <path d="M144 34 L144 80 Q144 92 132 92 L62 92 Z" fill={k.utama} />
      <path d="M144 34 L62 92" stroke={k.gelap} strokeWidth="2.5" />
      <path d="M22 24 Q60 32 104 20" stroke={k.utama} strokeWidth="2.5" fill="none" />
    </svg>
  );
});
Hijab.displayName = "Hijab";

/** Pola QR tiruan 11 × 11 (tiga kotak sudut + isi acak tetap). Hanya gambar, tidak bisa dipindai. */
const ISI_QR = ["01101001011", "10010110100", "11001011001", "00110100110", "10101101011", "01011010010", "11010011101", "00101100110", "10110101001", "01001011010", "11100100111"];
export const Qr: React.FC<{ sisi: number }> = memo(({ sisi }) => (
  <svg width={sisi} height={sisi} viewBox="0 0 11 11" shapeRendering="crispEdges" aria-hidden style={{ display: "block" }}>
    {ISI_QR.flatMap((baris, y) =>
      [...baris].map((b, x) => {
        const sudut = (x < 4 && y < 4) || (x > 6 && y < 4) || (x < 4 && y > 6);
        return b === "1" && !sudut ? <rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" fill={warna.tinta} /> : null;
      }),
    )}
    {[
      [0, 0],
      [8, 0],
      [0, 8],
    ].map(([x, y]) => (
      <g key={`${x}${y}`}>
        <rect x={x} y={y} width="3" height="3" fill={warna.tinta} />
        <rect x={x + 0.75} y={y + 0.75} width="1.5" height="1.5" fill={warna.kertas} />
      </g>
    ))}
  </svg>
));
Qr.displayName = "Qr";

/** Stiker barcode ukuran besar, susunannya sama dengan label Kelolify: teks di kiri, QR + SKU di kanan,
 *  nama pemesan tebal di bawah. `sorotNama` 0..1 = sapuan stabilo di nama pemesannya. */
export const StikerBesar: React.FC<{ produk: string; varian: string; sku: string; nama: string; sorotNama?: number }> = memo(({ produk, varian, sku, nama, sorotNama = 0 }) => (
  <div
    style={{
      width: 460,
      height: 250,
      boxSizing: "border-box",
      padding: "22px 24px 18px",
      backgroundColor: warna.kertas,
      borderRadius: 12,
      boxShadow: "0 24px 50px -20px rgba(8, 6, 40, 0.6)",
      display: "flex",
      justifyContent: "space-between",
      color: warna.tinta,
    }}
  >
    <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
      <div>
        <div style={{ ...gayaSemiPadat, fontSize: 32 }}>{produk}</div>
        <div style={{ ...gayaBadan, fontSize: 30, marginTop: 4 }}>{varian}</div>
      </div>
      <div style={{ ...gayaSemiPadat, fontWeight: 800, fontSize: 64, lineHeight: 1, position: "relative", alignSelf: "flex-start" }}>
        <span style={{ position: "absolute", left: -8, right: -10, top: -4, bottom: -8, backgroundColor: warna.stabilo, transform: `scaleX(${sorotNama})`, transformOrigin: "0 50%" }} />
        <span style={{ position: "relative" }}>{nama}</span>
      </div>
    </div>
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 10 }}>
      <Qr sisi={156} />
      <div style={{ ...gayaSemiPadat, fontSize: 26 }}>{sku}</div>
    </div>
  </div>
));
StikerBesar.displayName = "StikerBesar";

/** Stiker kecil yang sudah menempel di barang: QR dan nama pemesan. */
export const StikerKecil: React.FC<{ nama: string }> = memo(({ nama }) => (
  <div
    style={{
      display: "inline-flex",
      alignItems: "center",
      gap: 8,
      height: 46,
      padding: "0 10px 0 7px",
      backgroundColor: warna.kertas,
      borderRadius: 5,
      boxShadow: "0 3px 8px rgba(8, 6, 40, 0.35)",
      whiteSpace: "nowrap",
    }}
  >
    <Qr sisi={32} />
    <span style={{ ...gayaSemiPadat, fontWeight: 800, fontSize: 30, lineHeight: 1, color: warna.tinta }}>{nama}</span>
  </div>
));
StikerKecil.displayName = "StikerKecil";

/** Label LUNAS yang ditempel di barang. Navy penuh supaya beda dari stiker nama yang putih. */
export const LabelLunas: React.FC = memo(() => (
  <div
    style={{
      ...gayaPadat,
      display: "inline-block",
      fontSize: 36,
      lineHeight: 1,
      letterSpacing: "0.05em",
      color: warna.kertas,
      backgroundColor: warna.navy,
      border: `3px solid ${warna.kertas}`,
      borderRadius: 6,
      padding: "8px 12px 6px",
      boxShadow: "0 4px 10px rgba(8, 6, 40, 0.4)",
      whiteSpace: "nowrap",
    }}
  >
    LUNAS
  </div>
));
LabelLunas.displayName = "LabelLunas";

/**
 * Satu barang utuh: kain + stiker nama (`stiker` 0..1) + label lunas (`lunas` 0..1). Nilai 0..1 dipakai
 * sebagai kemajuan tempelnya, supaya bisa mendarat pada detik yang disebut narasi.
 */
export const Barang: React.FC<{ jenis?: "baju" | "hijab"; warnaKain: WarnaKain; nama?: string; stiker?: number; lunas?: number }> = ({
  jenis = "baju",
  warnaKain,
  nama,
  stiker = nama ? 1 : 0,
  lunas = 0,
}) => {
  const h = jenis === "baju" ? UKURAN_BAJU.h : UKURAN_HIJAB.h;
  return (
    <div style={{ position: "relative", width: 150, height: h }}>
      {jenis === "baju" ? <Baju warnaKain={warnaKain} /> : <Hijab warnaKain={warnaKain} />}
      {nama && stiker > 0 ? (
        <div style={{ position: "absolute", left: 75, top: jenis === "baju" ? 100 : 48, transform: `translateX(-50%) rotate(-3deg) scale(${1.6 - 0.6 * stiker})`, opacity: Math.min(1, stiker * 2) }}>
          <StikerKecil nama={nama} />
        </div>
      ) : null}
      {lunas > 0 ? (
        <div style={{ position: "absolute", left: 75, top: jenis === "baju" ? 44 : 30, transform: `translateX(-50%) rotate(-8deg) scale(${1.9 - 0.9 * lunas})`, opacity: Math.min(1, lunas * 2) }}>
          <LabelLunas />
        </div>
      ) : null}
    </div>
  );
};
