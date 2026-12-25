import { memo } from "react";
import { gayaPadat, gayaSemiPadat, tintaPudar, warna } from "../../brand";
import { IkonKelolify } from "../Ikon";
import { bahan, kain, type WarnaKain } from "./warnaBarang";

/** Label nama orang yang sedang bertindak. Kuning = Anda (admin), putih = pelanggan. */
export const LabelOrang: React.FC<{ nama: string; anda?: boolean }> = memo(({ nama, anda = false }) => (
  <div
    style={{
      ...gayaSemiPadat,
      fontWeight: 700,
      display: "inline-block",
      fontSize: 36,
      lineHeight: 1,
      color: warna.tinta,
      backgroundColor: anda ? warna.stabilo : warna.kertas,
      borderRadius: 6,
      padding: "12px 18px 13px",
      boxShadow: "0 8px 18px rgba(8, 6, 40, 0.4)",
      whiteSpace: "nowrap",
    }}
  >
    {nama}
  </div>
));
LabelOrang.displayName = "LabelOrang";

/**
 * Pena dengan label nama yang memegangnya. Mata pena tepat di (0, 0) wadahnya. `anda` = admin toko:
 * labelnya kuning di sepanjang episode, supaya penonton langsung tahu mana bagian mereka.
 */
export const Pena: React.FC<{ nama: string; anda?: boolean; labelKiri?: boolean }> = memo(({ nama, anda = false, labelKiri = false }) => (
  <div style={{ position: "relative", width: 0, height: 0 }}>
    <svg width="190" height="190" viewBox="0 -190 190 190" style={{ position: "absolute", left: 0, top: -190, overflow: "visible" }} aria-hidden>
      <g transform="rotate(42)">
        <path d="M-3 0 L-13 -40 L13 -40 L3 0 Z" fill={warna.mailerTua} />
        <path d="M-3 0 L-6 -12 L6 -12 L3 0 Z" fill={warna.tinta} />
        <rect x="-13" y="-186" width="26" height="148" rx="4" fill={anda ? warna.stabilo : warna.kertas} />
        <rect x="4" y="-186" width="9" height="148" rx="3" fill="rgba(20,18,60,0.18)" />
        <rect x="-13" y="-56" width="26" height="10" fill={warna.tinta} />
        <rect x="-13" y="-200" width="26" height="22" rx="8" fill={warna.tinta} />
      </g>
    </svg>
    {/* label di bawah mata pena: baris di bawahnya selalu masih kosong, dan label tetap di zona aman */}
    <div style={{ position: "absolute", ...(labelKiri ? { right: 6 } : { left: -30 }), top: 28 }}>
      <LabelOrang nama={nama} anda={anda} />
    </div>
  </div>
));
Pena.displayName = "Pena";

/**
 * Stempel karet versi detik: `p` 0..1 = kemajuan mendarat (1,9× → 1×). Bentuknya sama dengan `<Stempel>`;
 * dipisah karena adegan analogi mengikuti narasi (detik), bukan nomor frame.
 */
export const Cap: React.FC<{ children: React.ReactNode; p: number; miring?: number; ukuran?: number; terang?: boolean }> = ({
  children,
  p,
  miring = -8,
  ukuran = 64,
  terang = false,
}) => {
  if (p <= 0) return null;
  const tinta = terang ? warna.kertas : warna.navy;
  return (
    <span
      style={{
        ...gayaPadat,
        display: "inline-block",
        fontSize: ukuran,
        lineHeight: 1,
        letterSpacing: "0.04em",
        textTransform: "uppercase",
        whiteSpace: "nowrap",
        color: tinta,
        border: `${Math.max(3, ukuran * 0.06)}px solid ${tinta}`,
        outline: `${Math.max(2, ukuran * 0.03)}px solid ${tinta}`,
        outlineOffset: Math.max(3, ukuran * 0.06),
        borderRadius: ukuran * 0.12,
        padding: "0.3em 0.5em 0.24em",
        transform: `rotate(${miring}deg) scale(${1.9 - 0.9 * p})`,
        opacity: Math.min(0.96, p * 2.2),
      }}
    >
      {children}
    </span>
  );
};

/**
 * Tangan yang memegang barang dari atas, dengan label orangnya. Titik jepit jari di (0, 0) wadahnya.
 * Manset kuning = Anda (admin), putih = pelanggan. Label di kanan manset (`kiri` = di kiri).
 */
export const Tangan: React.FC<{ nama: string; anda?: boolean; kiri?: boolean }> = memo(({ nama, anda = false, kiri = false }) => (
  <div style={{ position: "relative", width: 0, height: 0 }}>
    <svg width="110" height="170" viewBox="0 0 110 170" style={{ position: "absolute", left: -55, top: -136, overflow: "visible" }} aria-hidden>
      {/* ibu jari di belakang */}
      <rect x="12" y="78" width="20" height="58" rx="10" fill={bahan.kulitGelap} transform="rotate(14 22 78)" />
      {/* telapak dan jari */}
      <path d="M24 66 Q24 52 38 52 L74 52 Q90 52 90 68 L90 112 L24 112 Z" fill={bahan.kulit} />
      {[
        [24, 54],
        [41, 60],
        [58, 58],
        [75, 48],
      ].map(([x, h]) => (
        <rect key={x} x={x} y="92" width="16" height={h} rx="8" fill={bahan.kulit} />
      ))}
      <path d="M40.5 104 L40.5 140 M57.5 104 L57.5 144 M74.5 104 L74.5 138" stroke={bahan.kulitGelap} strokeWidth="2.5" strokeLinecap="round" />
      {/* manset */}
      <rect x="16" y="0" width="82" height="62" rx="8" fill={anda ? warna.stabilo : warna.kertas} />
      <rect x="16" y="46" width="82" height="16" rx="6" fill={anda ? "#E6CC00" : warna.mailerTua} />
      <rect x="78" y="0" width="20" height="62" rx="8" fill="rgba(20,18,60,0.10)" />
    </svg>
    <div style={{ position: "absolute", top: -134, ...(kiri ? { right: 52 } : { left: 56 }) }}>
      <LabelOrang nama={nama} anda={anda} />
    </div>
  </div>
));
Tangan.displayName = "Tangan";

/** Pelanggan berhijab, setengah badan, 220 × 250. Wajahnya sengaja polos dan ramah. `badan` = px tambahan
 *  di bawah bahu, untuk orang yang berdiri lebih tinggi (mis. sedang memegang paket). */
export const UKURAN_ORANG = { w: 220, h: 250 } as const;
export const Orang: React.FC<{ warnaKain: WarnaKain; baju?: WarnaKain; badan?: number; kesal?: boolean }> = memo(({ warnaKain, baju = "krem", badan = 0, kesal = false }) => {
  const k = kain[warnaKain];
  const b = kain[baju];
  return (
    <svg width="220" height="250" viewBox="0 0 220 250" style={{ display: "block", overflow: "visible" }} aria-hidden>
      <path d={`M4 ${250 + badan} L4 250 Q8 178 66 164 L154 164 Q212 178 216 250 L216 ${250 + badan} Z`} fill={b.utama} />
      <path d={`M154 164 Q212 178 216 250 L216 ${250 + badan} L176 ${250 + badan} L176 250 Q176 196 140 172 Z`} fill={b.gelap} opacity="0.6" />
      <path d="M110 6 C58 6 40 50 42 96 C42 130 36 156 24 184 C52 212 168 212 196 184 C184 156 178 130 178 96 C180 50 162 6 110 6 Z" fill={k.utama} />
      <path d="M110 6 C162 6 180 50 178 96 C178 130 184 156 196 184 C184 196 164 203 142 206 C160 170 162 130 158 92 C156 50 140 20 110 6 Z" fill={k.gelap} opacity="0.55" />
      <ellipse cx="110" cy="94" rx="43" ry="50" fill={bahan.kulit} />
      <path d="M66 92 C64 40 156 40 154 92 C148 60 72 60 66 92 Z" fill={k.terang} />
      <path d="M68 108 C78 154 142 154 152 108 C156 146 170 168 184 186 C150 210 70 210 36 186 C50 168 64 146 68 108 Z" fill={k.utama} />
      <path d="M76 140 C96 162 124 162 144 140 M58 168 C92 190 128 190 162 168" stroke={k.gelap} strokeWidth="3.5" fill="none" strokeLinecap="round" />
      <ellipse cx="94" cy="94" rx="4.6" ry="5.6" fill={warna.tinta} />
      <ellipse cx="126" cy="94" rx="4.6" ry="5.6" fill={warna.tinta} />
      <path d={kesal ? "M85 76 L102 83 M118 83 L135 76" : "M86 80 Q94 75 101 79 M119 79 Q126 75 134 80"} stroke="#6B4A34" strokeWidth="3" fill="none" strokeLinecap="round" />
      <path d={kesal ? "M99 121 Q110 110 121 121" : "M99 114 Q110 124 121 114"} stroke="#9C4A3C" strokeWidth="4" fill="none" strokeLinecap="round" />
      <circle cx="82" cy="108" r="7" fill="#E8A08C" opacity="0.5" />
      <circle cx="138" cy="108" r="7" fill="#E8A08C" opacity="0.5" />
    </svg>
  );
});
Orang.displayName = "Orang";

/** Dua lengan yang memegang paket di depan badan (skala dan letaknya sama dengan `<Orang badan={75}>`). */
export const LenganPegang: React.FC<{ baju: WarnaKain; p: number }> = memo(({ baju, p }) => {
  const b = kain[baju];
  const naik = (1 - p) * 60;
  return (
    <svg width="220" height="325" viewBox="0 0 220 325" style={{ display: "block", overflow: "visible", opacity: Math.min(1, p * 3) }} aria-hidden>
      {[1, -1].map((arah) => (
        <g key={arah} transform={`translate(${arah === 1 ? 0 : 220} ${naik}) scale(${arah} 1)`}>
          <rect x="34" y="262" width="34" height="26" rx="13" fill={bahan.kulit} />
          <path d="M20 218 C8 262 14 296 44 278" fill="none" stroke={b.gelap} strokeWidth="38" strokeLinecap="round" />
          <path d="M20 218 C8 260 14 292 42 276" fill="none" stroke={b.utama} strokeWidth="32" strokeLinecap="round" />
        </g>
      ))}
    </svg>
  );
});
LenganPegang.displayName = "LenganPegang";

/** Papan kecil: nama layar Kelolify yang sepadan dengan adegan ini. */
export const LabelKelolify: React.FC<{ layar: string }> = memo(({ layar }) => (
  <div
    style={{
      display: "inline-flex",
      alignItems: "center",
      gap: 18,
      backgroundColor: warna.navyLembut,
      borderRadius: 4,
      padding: "12px 24px 12px 14px",
      boxShadow: "0 14px 30px -14px rgba(8, 6, 40, 0.6)",
      whiteSpace: "nowrap",
    }}
  >
    <IkonKelolify ukuran={54} />
    <span style={{ ...gayaSemiPadat, fontSize: 34, color: tintaPudar(0.7) }}>Di Kelolify</span>
    <span style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 36, color: warna.navy }}>{layar}</span>
  </div>
));
LabelKelolify.displayName = "LabelKelolify";

/** Meja toko: satu bidang di semua adegan, jadi tiap benda punya tempat berpijak. */
export const Meja: React.FC<{ y?: number }> = memo(({ y = 1180 }) => (
  <div style={{ position: "absolute", left: 0, right: 0, top: y, bottom: 0, backgroundColor: "rgba(12, 9, 58, 0.55)" }}>
    <div style={{ height: 10, backgroundColor: "rgba(255, 255, 255, 0.22)" }} />
    <div style={{ height: 34, backgroundColor: "rgba(255, 255, 255, 0.07)" }} />
  </div>
));
Meja.displayName = "Meja";

/** Label teks pendek di atas panggung (nama benda atau keadaan). */
export const LabelBenda: React.FC<{ children: React.ReactNode; ukuran?: number; gelap?: boolean }> = ({ children, ukuran = 34, gelap = false }) => (
  <div
    style={{
      ...gayaSemiPadat,
      fontWeight: 700,
      display: "inline-block",
      fontSize: ukuran,
      lineHeight: 1.1,
      color: gelap ? warna.kertas : warna.tinta,
      backgroundColor: gelap ? warna.navyGelap : warna.kertas,
      borderRadius: 4,
      padding: "10px 16px 12px",
      boxShadow: "0 6px 14px rgba(8, 6, 40, 0.35)",
      whiteSpace: "nowrap",
    }}
  >
    {children}
  </div>
);

/** Angka di lingkaran navy, berpusat di (0, 0) wadahnya: hitungan barang atau angka yang dijumlahkan. */
export const Angka: React.FC<{ n: number | string; ukuran?: number }> = memo(({ n, ukuran = 68 }) => (
  <div style={{ ...gayaSemiPadat, fontWeight: 800, position: "absolute", left: -ukuran / 2, top: -ukuran / 2, width: ukuran, height: ukuran, borderRadius: ukuran / 2, boxSizing: "border-box", border: `4px solid ${warna.kertas}`, backgroundColor: warna.navy, color: warna.kertas, fontSize: ukuran * 0.56, lineHeight: `${ukuran - 9}px`, textAlign: "center", boxShadow: "0 8px 18px -4px rgba(8, 6, 40, 0.6)" }}>
    {n}
  </div>
));
Angka.displayName = "Angka";

/** Silang besar "tidak lewat sini", digambar dua goresan (`p` 0..1). */
export const Silang: React.FC<{ p: number; sisi: number }> = ({ p, sisi }) => {
  const satu = Math.min(1, p * 2);
  const dua = Math.max(0, p * 2 - 1);
  const goresan = (x1: number, y1: number, x2: number, y2: number, u: number, tebal: number, isi: string) =>
    u > 0 ? <path d={`M${x1} ${y1} L${x1 + (x2 - x1) * u} ${y1 + (y2 - y1) * u}`} stroke={isi} strokeWidth={tebal} strokeLinecap="round" /> : null;
  return (
    <svg width={sisi} height={sisi} viewBox="0 0 100 100" style={{ display: "block", overflow: "visible" }} aria-hidden>
      {([[13, warna.navyGelap], [8, warna.kertas]] as const).map(([tebal, isi]) => (
        <g key={isi}>
          {goresan(8, 8, 92, 92, satu, tebal, isi)}
          {goresan(92, 8, 8, 92, dua, tebal, isi)}
        </g>
      ))}
    </svg>
  );
};

/** Titik klik seperti di rekaman layar, berpusat di (0, 0): menekan pada detik `klik`, lalu riaknya melebar. */
export const TitikKlik: React.FC<{ t: number; klik: number }> = ({ t, klik }) => {
  const d = t - klik;
  if (d < -0.5 || d > 0.4) return null;
  const riak = Math.max(0, d / 0.4);
  const tekan = 1 - 0.18 * Math.max(0, 1 - Math.abs(d) / 0.12);
  return (
    <>
      {d >= 0 ? <div style={{ position: "absolute", left: -30 * (1 + riak * 1.6), top: -30 * (1 + riak * 1.6), width: 60 * (1 + riak * 1.6), height: 60 * (1 + riak * 1.6), borderRadius: "50%", boxSizing: "border-box", border: `5px solid ${warna.kertas}`, opacity: 1 - riak }} /> : null}
      <div style={{ position: "absolute", left: -30, top: -30, width: 60, height: 60, borderRadius: 30, boxSizing: "border-box", backgroundColor: "rgba(39, 34, 143, 0.4)", border: `5px solid ${warna.kertas}`, boxShadow: "0 6px 14px rgba(8, 6, 40, 0.5)", opacity: Math.min(1, (d + 0.5) / 0.12, Math.max(0, (0.32 - d) / 0.15)), transform: `scale(${tekan})` }} />
    </>
  );
};
