/** Benda bersama episode 71–80 serial konten Reels: laci kas, ikat uang, amplop polos, tas belanja, laptop, pemilik toko, baris pilihan HP. */
import { memo } from "react";
import { gayaBadan, gayaJudul, gayaSemiPadat, tintaPudar, warna } from "../../brand";
import { bahan, kain, maju01, type Pose, type RautSari, taruh, Uang } from "../../komponen/analogi";
import { SariPanggung } from "./bersama";

/** Pemilik toko di episode 71–80: pakaian tetap (kerudung olive, baju krem) supaya beda dari Sari. */
export const Pemilik: React.FC<{ t: number; p: Pose; raut: RautSari; lirik?: number; lirikY?: number; tepuk?: number; miring?: number }> = (props) => <SariPanggung {...props} t={props.t + 1.1} kerudung="olive" atasan="krem" />;

/** Laci kas 620 × 320 dilihat sedikit dari atas; `children` = isinya, muncul di balik muka laci. */
export const LaciKas: React.FC<{ label?: string; w?: number; children?: React.ReactNode }> = ({ label = "Kas", w = 620, children }) => (
  <div style={{ position: "relative", width: w, height: 320 }}>
    <svg width={w} height="320" viewBox={`0 0 ${w} 320`} style={{ position: "absolute", inset: 0, overflow: "visible" }} aria-hidden>
      <ellipse cx={w / 2} cy="316" rx={w / 2 + 16} ry="13" fill="rgba(8,6,40,0.45)" />
      <path d={`M46 20 H${w - 46} L${w} 140 H0 Z`} fill={bahan.kardusDalam} />
      <path d={`M46 20 H${w - 46} L${w - 40} 36 H40 Z`} fill={bahan.kardusGelap} />
    </svg>
    <div style={{ position: "absolute", inset: 0 }}>{children}</div>
    <svg width={w} height="320" viewBox={`0 0 ${w} 320`} style={{ position: "absolute", inset: 0, overflow: "visible" }} aria-hidden>
      <rect x="0" y="136" width={w} height="180" rx="8" fill={bahan.kardus} />
      <rect x="0" y="136" width={w} height="12" fill={bahan.kardusTerang} />
      <rect x="18" y="164" width={w - 36} height="134" rx="6" fill="none" stroke={bahan.kardusGelap} strokeWidth="5" />
      <rect x={w / 2 - 62} y="258" width="124" height="22" rx="11" fill={bahan.logam} stroke={bahan.logamGelap} strokeWidth="3" />
    </svg>
    <div style={{ ...gayaSemiPadat, fontWeight: 700, position: "absolute", left: 0, right: 0, top: 180, textAlign: "center" }}><span style={{ fontSize: 44, padding: "4px 24px 8px", borderRadius: 8, backgroundColor: warna.kertas, color: warna.tinta, whiteSpace: "nowrap" }}>{label}</span></div>
  </div>
);

/** Setumpuk uang berban kertas, 250 × 160. */
export const IkatUang: React.FC<{ nominal?: string }> = ({ nominal = "1 juta" }) => (
  <div style={{ position: "relative", width: 250, height: 160 }}>
    {[3, 2, 1].map((i) => <div key={i} style={{ position: "absolute", left: 15 + (i % 2 ? 4 : -2), top: 8 + i * 9, filter: "brightness(0.93)" }}><Uang nominal="" /></div>)}
    <div style={{ position: "absolute", left: 15, top: 8 }}><Uang nominal="" /></div>
    <div style={{ ...gayaJudul, position: "absolute", left: 62, top: 2, width: 126, height: 156, borderRadius: 5, backgroundColor: warna.stabilo, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 38, whiteSpace: "nowrap", color: warna.tinta, boxShadow: "0 8px 14px -6px rgba(8,6,40,0.6)" }}>{nominal}</div>
  </div>
);

/** Amplop tertutup bertulisan dua baris, 400 × 250. */
export const AmplopPolos: React.FC<{ atas: string; bawah?: string; w?: number; ukuran?: number; sorot?: boolean }> = ({ atas, bawah, w = 400, ukuran = 56, sorot }) => (
  <div style={{ position: "relative", width: w, height: w * 0.62 }}>
    <svg width={w} height={w * 0.62} viewBox="0 0 400 248" style={{ position: "absolute", inset: 0, overflow: "visible" }} aria-hidden>
      <rect x="6" y="14" width="400" height="244" rx="10" fill="rgba(8,6,40,0.4)" />
      <rect width="400" height="244" rx="10" fill={sorot ? warna.stabilo : warna.kertas} />
      <path d="M4 6 L200 104 L396 6 Z" fill={sorot ? "#F0D600" : warna.mailer} stroke={sorot ? "#C9B000" : warna.mailerTua} strokeWidth="4" strokeLinejoin="round" />
    </svg>
    <div style={{ position: "absolute", left: 0, right: 0, top: w * 0.27, textAlign: "center", whiteSpace: "nowrap" }}>
      <div style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: ukuran * 0.76, color: tintaPudar(0.85) }}>{atas}</div>
      {bawah ? <div style={{ ...gayaJudul, fontSize: ukuran, lineHeight: 1.2, color: warna.navy }}>{bawah}</div> : null}
    </div>
  </div>
);

/** Tas belanja kain, 300 × 330, dengan sayur dan roti menyembul. */
export const TasBelanja = memo(() => (
  <svg width="300" height="330" viewBox="0 0 300 330" style={{ display: "block", overflow: "visible" }} aria-hidden>
    <ellipse cx="150" cy="326" rx="146" ry="11" fill="rgba(8,6,40,0.45)" />
    <path d="M84 130 C60 60 96 20 118 92 C128 24 168 24 156 130 Z" fill={kain.olive.utama} stroke={kain.olive.gelap} strokeWidth="5" />
    <path d="M176 140 L214 26 Q232 4 246 30 L236 146 Z" fill={bahan.kardusTerang} stroke={bahan.kardusGelap} strokeWidth="5" /><path d="M206 78 l24 10 M214 54 l22 10" stroke={bahan.kardusGelap} strokeWidth="5" />
    <path d="M88 124 C88 10 212 10 212 124" fill="none" stroke={kain.maroon.gelap} strokeWidth="13" />
    <path d="M22 118 H278 L262 312 Q260 326 246 326 H54 Q40 326 38 312 Z" fill={kain.maroon.utama} />
    <path d="M226 118 H278 L262 312 Q260 326 246 326 H214 Z" fill={kain.maroon.gelap} opacity="0.6" />
    <rect x="22" y="112" width="256" height="24" rx="8" fill={kain.maroon.terang} />
  </svg>
));
TasBelanja.displayName = "TasBelanja";

/** Laptop menghadap penonton, 620 × 420; isi layar 508 × 328. */
export const Laptop: React.FC<{ children?: React.ReactNode }> = ({ children }) => (
  <div style={{ position: "relative", width: 620, height: 420 }}>
    <div style={{ position: "absolute", left: 40, top: 0, width: 540, height: 360, boxSizing: "border-box", borderRadius: "18px 18px 0 0", border: `16px solid ${warna.tinta}`, backgroundColor: warna.mailer, overflow: "hidden" }}>{children}</div>
    <div style={{ position: "absolute", left: 0, top: 360, width: 620, height: 34, borderRadius: "4px 4px 20px 20px", backgroundColor: bahan.logam, boxShadow: "0 20px 30px -10px rgba(8,6,40,0.9)" }} />
  </div>
);

/** Kartu baris di layar HP: judul, keterangan kecil, nilai di kanan. */
export const KartuHp: React.FC<{ judul: string; ket?: string; kanan?: React.ReactNode; tinggi?: number; aktif?: boolean; sorot?: boolean; muncul?: number; ukuran?: number; style?: React.CSSProperties }> = ({ judul, ket, kanan, ukuran = 42, tinggi = 130, aktif, sorot, muncul = 1, style }) => (
  <div style={{ height: tinggi, boxSizing: "border-box", borderRadius: 14, marginBottom: 18, padding: "0 24px", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 14, whiteSpace: "nowrap", backgroundColor: sorot ? warna.stabilo : warna.kertas, border: `5px solid ${aktif ? warna.navy : "transparent"}`, opacity: Math.min(1, muncul * 2), transform: `translateY(${(1 - muncul) * 40}px)`, ...style }}>
    <div>
      <div style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: ukuran, color: warna.tinta }}>{judul}</div>
      {ket ? <div style={{ ...gayaBadan, fontWeight: 500, fontSize: 32, color: tintaPudar(0.75) }}>{ket}</div> : null}
    </div>
    <div style={{ ...gayaSemiPadat, fontWeight: 800, fontSize: ukuran, color: warna.navy }}>{kanan}</div>
  </div>
);

/** Benda membesar di tempat mulai detik `d`; pembungkus singkat untuk skala `taruh`. */
export const Muncul: React.FC<{ t: number; d: number; x: number; y: number; w?: number; h?: number; r?: number; s?: number; z?: number; asal?: string; lama?: number; sampai?: number; children: React.ReactNode }> = ({ t, d, x, y, w, h, r = 0, s = 1, z, asal = "center", lama = 0.35, sampai = 999, children }) =>
  t < d || t > sampai + 0.25 ? null : (
    <div style={{ position: "absolute", left: x, top: y, width: w, height: h, zIndex: z, transform: `rotate(${r}deg) scale(${s * taruh(t, d, lama) * (1 - maju01(t, sampai, 0.25))})`, transformOrigin: asal }}>{children}</div>
  );

/** Angka berpindah dari `a` ke `b`, rupiah tanpa spasi. */
export const angkaKe = (t: number, d: number, lama: number, a: number, b: number) => {
  const n = a + (b - a) * maju01(t, d, lama);
  return Math.round(n / 1000) * 1000;
};
