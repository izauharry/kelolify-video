/** Benda bersama episode 61–70 serial konten Reels: label harga gantung, gudang, dus kecil, tanda setuju, kertas kecil. */
import { gayaBadan, gayaJudul, gayaSemiPadat, tintaPudar, warna } from "../../brand";
import { Kertas } from "../../komponen";
import { bahan, kain, maju01, type WarnaKain } from "../../komponen/analogi";
import { cepat } from "./bersama";
import { MERAH } from "./benda";

export const HIJAU = "#33723F";

/** Label harga bertali, lebar `w`, tinggi 130. Warna bawaan putih; `sorot` = stabilo. */
export const LabelGantung: React.FC<{ isi: string; w?: number; ukuran?: number; sorot?: boolean; coret?: string; merah?: boolean }> = ({ isi, w = 260, ukuran = 46, sorot, coret, merah }) => (
  <div style={{ position: "relative", width: w, height: 130 }}>
    <svg width={w} height="130" viewBox={`0 0 ${w} 130`} style={{ position: "absolute", inset: 0, overflow: "visible" }} aria-hidden>
      <path d={`M${w / 2} 26 Q${w / 2 - 12} -4 ${w / 2} -26`} fill="none" stroke={bahan.lakbanTerang} strokeWidth="6" />
      <path d={`M34 6 H${w - 34} L${w} 38 V118 Q${w} 130 ${w - 12} 130 H12 Q0 130 0 118 V38 Z`} fill="rgba(8,6,40,0.4)" transform="translate(4 10)" />
      <path d={`M34 6 H${w - 34} L${w} 38 V118 Q${w} 130 ${w - 12} 130 H12 Q0 130 0 118 V38 Z`} fill={sorot ? warna.stabilo : warna.kertas} />
      <circle cx={w / 2} cy="26" r="9" fill={warna.navyGelap} />
    </svg>
    {coret ? <div style={{ ...gayaSemiPadat, position: "absolute", left: 0, right: 0, top: 36, textAlign: "center", fontSize: ukuran * 0.62, lineHeight: 1, color: tintaPudar(0.65), textDecoration: "line-through" }}>{coret}</div> : null}
    <div style={{ ...gayaJudul, position: "absolute", left: 0, right: 0, top: coret ? 70 : Math.min(50, 77 - ukuran * 0.55), textAlign: "center", fontSize: ukuran, lineHeight: 1.1, whiteSpace: "nowrap", color: merah ? MERAH : warna.tinta }}>{isi}</div>
  </div>
);

/** Gudang kertas, 300 × 270, dasar di bawah. `buka` 0..1 = pintu gulungnya naik. */
export const Gudang: React.FC<{ buka?: number; atap?: string; papan?: string; isi?: WarnaKain }> = ({ buka = 0, atap = warna.navyTerang, papan, isi = "dusty" }) => (
  <div style={{ position: "relative", width: 300, height: 270 }}>
    <svg width="300" height="270" viewBox="0 0 300 270" style={{ position: "absolute", inset: 0, overflow: "visible" }} aria-hidden>
      <ellipse cx="150" cy="268" rx="166" ry="10" fill="rgba(8,6,40,0.4)" />
      <rect x="16" y="84" width="268" height="184" fill={warna.kertas} />
      <rect x="16" y="84" width="34" height="184" fill={warna.mailerTua} />
      <path d="M-6 92 L150 8 L306 92 Z" fill={atap} />
      <rect x="76" y="124" width="182" height="144" fill={warna.navyGelap} />
      {[0, 1, 2].map((i) => <rect key={i} x={96 + i * 50} y={232 - (i % 2) * 24} width="44" height={36 + (i % 2) * 24} rx="5" fill={i === 1 ? kain[isi].utama : bahan.kardus} />)}
      <g><rect x="76" y="124" width="182" height={144 * (1 - buka) + 6} fill={warna.mailerTua} />{[0, 1, 2, 3, 4].map((i) => (i * 28 < 144 * (1 - buka) ? <rect key={i} x="76" y={124 + i * 28} width="182" height="4" fill={bahan.logamGelap} opacity="0.5" /> : null))}</g>
    </svg>
    {papan ? <div style={{ ...gayaSemiPadat, fontWeight: 700, position: "absolute", left: -60, right: -60, top: -48, textAlign: "center" }}><span style={{ fontSize: 42, padding: "6px 20px 9px", borderRadius: 10, whiteSpace: "nowrap", backgroundColor: warna.kertas, color: warna.tinta, boxShadow: "0 10px 18px -6px rgba(8,6,40,0.75)" }}>{papan}</span></div> : null}
  </div>
);

/** Dus kecil tertutup, lebar `w`, tinggi 0,8 × lebar. */
export const Dus: React.FC<{ w?: number; teks?: string }> = ({ w = 150, teks }) => (
  <svg width={w} height={w * 0.8} viewBox="0 0 150 120" style={{ display: "block", overflow: "visible" }} aria-hidden>
    <path d="M0 26 L24 0 H126 L150 26 Z" fill={bahan.kardusTerang} /><rect y="26" width="150" height="94" rx="3" fill={bahan.kardus} /><rect x="112" y="26" width="38" height="94" fill={bahan.kardusGelap} opacity="0.4" />
    <path d="M60 0 H90 L94 26 V54 H56 V26 Z" fill={bahan.lakbanTerang} />
    {teks ? <text x="74" y="98" textAnchor="middle" fontFamily="Inter" fontWeight="800" fontSize="28" fill={bahan.tulisanKardus}>{teks}</text> : null}
  </svg>
);

/** Kertas dokumen kecil bergaris: judul dan `baris` garis tulisan. */
export const Lembar: React.FC<{ judul: string; w?: number; h?: number; baris?: number; ukuran?: number; sorot?: number; children?: React.ReactNode }> = ({ judul, w = 260, h = 300, baris = 4, ukuran = 40, sorot = -1, children }) => (
  <Kertas style={{ position: "relative", width: w, height: h, boxSizing: "border-box", padding: "20px 24px", overflow: "hidden" }}>
    <div style={{ ...gayaJudul, fontSize: ukuran, lineHeight: 1.1, color: warna.navy, whiteSpace: "nowrap", marginBottom: 16 }}>{judul}</div>
    {children ?? Array.from({ length: baris }, (_, i) => <div key={i} style={{ height: 15, width: `${[92, 70, 84, 58][i % 4]}%`, borderRadius: 8, marginBottom: 18, backgroundColor: i === sorot ? warna.stabilo : warna.mailerTua }} />)}
  </Kertas>
);

/** Cap tulisan berbingkai ganda yang mendarat pada detik `pada`. */
export const CapDarat: React.FC<{ t: number; pada: number; ukuran?: number; warnaCap?: string; miring?: number; children: React.ReactNode }> = ({ t, pada, ukuran = 60, warnaCap = HIJAU, miring = -8, children }) =>
  t < pada ? null : (
    <div style={{ ...gayaJudul, display: "inline-block", fontSize: ukuran, lineHeight: 1, whiteSpace: "nowrap", color: warnaCap, border: `${ukuran * 0.17}px double ${warnaCap}`, borderRadius: ukuran * 0.2, padding: `${ukuran * 0.14}px ${ukuran * 0.4}px ${ukuran * 0.24}px`, backgroundColor: "rgba(255,255,255,0.9)", transform: `rotate(${miring}deg) scale(${1.9 - 0.9 * maju01(t, pada, 0.15, cepat)})` }}>{children}</div>
  );

/** Baris data di kartu atau layar HP: keterangan di kiri, nilai di kanan. */
export const BarisData: React.FC<{ kiri: React.ReactNode; kanan: React.ReactNode; ukuran?: number; tinggi?: number; sorot?: boolean; garis?: boolean; style?: React.CSSProperties }> = ({ kiri, kanan, ukuran = 44, tinggi = 92, sorot, garis = true, style }) => (
  <div style={{ ...gayaBadan, fontWeight: 600, height: tinggi, display: "flex", alignItems: "center", justifyContent: "space-between", gap: 16, fontSize: ukuran, whiteSpace: "nowrap", color: warna.tinta, borderTop: garis ? `3px solid ${warna.mailerTua}` : undefined, backgroundColor: sorot ? warna.stabilo : undefined, ...style }}>
    <span>{kiri}</span><span style={{ ...gayaSemiPadat, fontWeight: 800, fontVariantNumeric: "tabular-nums" }}>{kanan}</span>
  </div>
);

/** HP kecil bergambar di panggung, 200 × 360, layarnya bebas. */
export const HpMini: React.FC<{ w?: number; h?: number; nyala?: boolean; children?: React.ReactNode }> = ({ w = 200, h = 360, nyala = true, children }) => (
  <div style={{ width: w, height: h, boxSizing: "border-box", borderRadius: w * 0.14, border: `${w * 0.055}px solid ${warna.tinta}`, backgroundColor: nyala ? warna.navyLembut : "#3A3947", overflow: "hidden", position: "relative", boxShadow: "0 24px 40px -14px rgba(8,6,40,0.85)" }}>{children}</div>
);
