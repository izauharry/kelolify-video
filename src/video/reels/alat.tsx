/** Benda bersama episode 43–47 serial konten Reels: meja berkedalaman, lengan Sari yang menjangkau, jam weker. */
import { memo } from "react";
import { gayaSemiPadat, warna } from "../../brand";
import { bahan, kain, type WarnaKain } from "../../komponen/analogi";

/** Meja dilihat sedikit dari atas: permukaan dari `atas` sampai `bawah`, lalu sisi depannya. `kolong` = kakinya terlihat sampai lantai. */
export const MejaDalam: React.FC<{ atas: number; bawah: number; kolong?: number }> = memo(({ atas, bawah, kolong }) => (
  <svg width="2100" height="2900" viewBox="-510 0 2100 2900" style={{ position: "absolute", left: -510, top: 0, overflow: "visible" }} aria-hidden>
    {kolong ? (
      <>
        <rect x="-510" y={bawah + 60} width="2100" height={2900 - bawah} fill="#0D0A38" />
        <rect x="-510" y={kolong} width="2100" height="700" fill="#1D1870" />
        {[20, 980].map((x) => <rect key={x} x={x} y={bawah + 60} width="54" height={kolong - bawah - 30} fill="#2F2A8C" />)}
      </>
    ) : null}
    <rect x="-510" y={atas} width="2100" height={bawah - atas} fill="#231D80" />
    <rect x="-510" y={atas} width="2100" height="8" fill={warna.navyTerang} />
    <rect x="-510" y={bawah} width="2100" height="14" fill={warna.navyTerang} />
    <rect x="-510" y={bawah + 14} width="2100" height={kolong ? 90 : 900} fill="#120E4A" />
  </svg>
));
MejaDalam.displayName = "MejaDalam";

/** Lengan dari bahu (`dari`) ke telapak (`ke`), di koordinat panggung. `p` 0..1 = terulur. Warna bawaan = baju Sari. */
export const LenganJangkau: React.FC<{ dari: [number, number]; ke: [number, number]; p: number; tebal?: number; baju?: WarnaKain; lengkung?: number; z?: number; kepal?: boolean }> = ({ dari, ke, p, tebal = 58, baju, lengkung = 60, z = 20, kepal }) => {
  if (p <= 0) return null;
  const [x0, y0] = dari;
  const x1 = x0 + (ke[0] - x0) * p;
  const y1 = y0 + (ke[1] - y0) * p;
  const jarak = Math.hypot(x1 - x0, y1 - y0) || 1;
  const nx = -(y1 - y0) / jarak;
  const ny = (x1 - x0) / jarak;
  const cx = (x0 + x1) / 2 + nx * lengkung;
  const cy = (y0 + y1) / 2 + ny * lengkung;
  const sudut = (Math.atan2(y1 - cy, x1 - cx) * 180) / Math.PI;
  const utama = baju ? kain[baju].utama : warna.navyTerang;
  const gelap = baju ? kain[baju].gelap : "#574FCB";
  const s = tebal / 58;
  return (
    <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{ position: "absolute", left: 0, top: 0, overflow: "visible", zIndex: z }} aria-hidden>
      <path d={`M${x0} ${y0} Q${cx} ${cy} ${x1} ${y1}`} fill="none" stroke={gelap} strokeWidth={tebal + 8} strokeLinecap="round" />
      <path d={`M${x0} ${y0} Q${cx} ${cy} ${x1} ${y1}`} fill="none" stroke={utama} strokeWidth={tebal} strokeLinecap="round" />
      <g transform={`translate(${x1} ${y1}) rotate(${sudut}) scale(${s})`}>
        <rect x="6" y="-27" width="52" height="54" rx="22" fill={bahan.kulit} />
        {kepal
          ? [-24, -11, 2, 15].map((y) => <rect key={y} x="30" y={y} width="34" height="13" rx="6.5" fill={bahan.kulit} stroke={bahan.kulitGelap} strokeWidth="2" />)
          : (
            <>
              <rect x="42" y="-22" width="58" height="17" rx="8.5" fill={bahan.kulit} stroke={bahan.kulitGelap} strokeWidth="2" />
              {[-4, 9].map((y) => <rect key={y} x="36" y={y} width="30" height="14" rx="7" fill={bahan.kulit} stroke={bahan.kulitGelap} strokeWidth="2" />)}
            </>
          )}
      </g>
    </svg>
  );
};

/** Dua tangan Sari menutup telinga, di kotak yang sama dengan Sari (260 × 340). `p` 0..1. */
export const TutupTelinga: React.FC<{ p: number }> = ({ p }) => (
  <svg width="260" height="340" viewBox="0 0 260 340" style={{ display: "block", overflow: "visible" }} aria-hidden>
    {[0, 1].map((i) => (
      <g key={i} transform={`${i ? "translate(260 0) scale(-1 1)" : ""} translate(${-30 * (1 - p)} ${230 * (1 - p)})`}>
        <path d="M34 330 Q-46 250 36 132" fill="none" stroke="#574FCB" strokeWidth="48" strokeLinecap="round" />
        <path d="M34 330 Q-46 250 36 132" fill="none" stroke={warna.navyTerang} strokeWidth="41" strokeLinecap="round" />
        <g transform="translate(50 112) rotate(14)">
          <rect x="-22" y="-26" width="46" height="56" rx="20" fill={bahan.kulit} />
          {[-20, -7, 6].map((x) => <rect key={x} x={x} y="-50" width="13" height="42" rx="6.5" fill={bahan.kulit} stroke={bahan.kulitGelap} strokeWidth="1.6" />)}
        </g>
      </g>
    ))}
  </svg>
);

export const UKURAN_WEKER = { w: 180, h: 220 } as const;
/** Jam weker berwajah, 180 × 220, kakinya di dasar kotak. `dering` 0..1; `tidur` 0..1 = mata menutup; `label` = pelat tugasnya. */
export const Weker: React.FC<{ t: number; warnaBadan: string; gelap: string; dering: number; tidur?: number; label?: string; pLabel?: number; fase?: number }> = ({ t, warnaBadan, gelap, dering, tidur = 0, label, pLabel = 1, fase = 0 }) => {
  const g = Math.sin(t * 62 + fase) * dering;
  const buka = 1 - tidur;
  return (
    <div style={{ position: "relative", width: 180, height: 220, transform: `rotate(${g * 5}deg)`, transformOrigin: "50% 100%" }}>
      <svg width="180" height="220" viewBox="0 0 180 220" style={{ display: "block", overflow: "visible" }} aria-hidden>
        <ellipse cx="90" cy="216" rx="70" ry="7" fill="rgba(8,6,40,0.4)" />
        <path d="M46 180 L30 214 M134 180 L150 214" stroke={bahan.logamGelap} strokeWidth="14" strokeLinecap="round" />
        {/* lonceng dan palunya */}
        {[-1, 1].map((a) => (
          <g key={a} transform={`rotate(${a * 32} 90 118)`}>
            <path d="M58 30 Q90 -14 122 30 Z" fill={bahan.logam} stroke={bahan.logamGelap} strokeWidth="4" strokeLinejoin="round" />
          </g>
        ))}
        <g transform={`rotate(${g * 24} 90 44)`}>
          <rect x="86" y="2" width="8" height="40" fill={bahan.logamGelap} />
          <circle cx="90" cy="4" r="11" fill={warna.kertas} stroke={bahan.logamGelap} strokeWidth="4" />
        </g>
        <circle cx="90" cy="118" r="82" fill={gelap} />
        <circle cx="90" cy="114" r="80" fill={warnaBadan} />
        <circle cx="90" cy="114" r="61" fill={warna.kertas} />
        {Array.from({ length: 12 }, (_, i) => <rect key={i} x="87.5" y="58" width="5" height={i % 3 ? 7 : 12} rx="2" fill={warna.tinta} opacity="0.7" transform={`rotate(${i * 30} 90 114)`} />)}
        {/* wajah */}
        {[68, 112].map((x) => buka > 0.3
          ? <ellipse key={x} cx={x} cy="106" rx="7.5" ry={10 * buka} fill={warna.tinta} />
          : <path key={x} d={`M${x - 10} 106 Q${x} 114 ${x + 10} 106`} fill="none" stroke={warna.tinta} strokeWidth="5" strokeLinecap="round" />)}
        {buka > 0.3 ? <path d="M56 90 L76 96 M124 90 L104 96" stroke={warna.tinta} strokeWidth="5" strokeLinecap="round" /> : null}
        {dering > 0.2 && buka > 0.3 ? <ellipse cx="90" cy="138" rx="13" ry={9 + 4 * Math.sin(t * 30 + fase)} fill="#7E3A30" /> : <path d="M80 136 Q90 143 100 136" fill="none" stroke={warna.tinta} strokeWidth="5" strokeLinecap="round" />}
        {/* garis bunyi */}
        {dering > 0.2 ? <path d="M-2 44 L-22 26 M6 20 L-6 0 M182 44 L202 26 M174 20 L186 0" stroke={warna.kertas} strokeWidth="7" strokeLinecap="round" opacity={0.5 + 0.5 * Math.abs(g)} /> : null}
      </svg>
      {label && pLabel > 0 ? (
        <div style={{ ...gayaSemiPadat, fontWeight: 700, position: "absolute", left: -14, width: 208, top: 168, height: 50, boxSizing: "border-box", borderRadius: 8, textAlign: "center", fontSize: 31, lineHeight: "50px", whiteSpace: "nowrap", color: warna.tinta, backgroundColor: warna.kertas, boxShadow: "0 8px 14px -4px rgba(8,6,40,0.7)", transform: `scale(${pLabel})` }}>{label}</div>
      ) : null}
    </div>
  );
};
