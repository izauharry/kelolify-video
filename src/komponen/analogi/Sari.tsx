import { memo } from "react";
import { warna } from "../../brand";
import { bahan, kain, type WarnaKain } from "./warnaBarang";

/** Raut Sari: `lelah` menyalin pesanan, `senang`, `kaget` ada yang ganti ukuran, `tidur`. */
export type RautSari = "biasa" | "lelah" | "senang" | "kaget" | "tidur";

export const UKURAN_SARI = { w: 260, h: 340 } as const;

/**
 * Sari, admin PO tokoh serial konten Reels ("Sehari Jadi Admin PO"), setengah badan 260 × 340.
 * Bajunya selalu sama di semua episode (hijab dusty, baju navy terang) supaya langsung dikenali.
 * `lirik` −1..1 = arah mata; `miring` = kemiringan kepala (derajat); `tepuk` 0..1 = tangan menepuk dahi;
 * `kerudung` dan `atasan` hanya untuk tokoh lain, mis. Rani admin pengganti di episode 13.
 * `rebah` 0..1 = kepala turun ke lipatan tangan (tidur); `kedip` 0..1 = kelopak menutup.
 */
export const Sari: React.FC<{
  raut: RautSari;
  lirik?: number;
  lirikY?: number;
  miring?: number;
  tepuk?: number;
  rebah?: number;
  kedip?: number;
  kerudung?: WarnaKain;
  atasan?: WarnaKain;
}> = memo(({ raut, lirik = 0, lirikY = 0, miring = 0, tepuk = 0, rebah = 0, kedip = 0, kerudung = "dusty", atasan }) => {
  const k = kain[kerudung];
  const baju = atasan ? kain[atasan].utama : warna.navyTerang;
  const bajuGelap = atasan ? kain[atasan].gelap : "#574FCB";
  const garis = "#6B4A34";
  const tidur = raut === "tidur";
  const kaget = raut === "kaget";
  const bukaMata = tidur ? 0 : (kaget ? 1.35 : raut === "lelah" ? 0.62 : 1) * (1 - kedip);
  const mata = (cx: number) =>
    bukaMata < 0.15 ? (
      <path key={cx} d={`M${cx - 9} 107 Q${cx} 114 ${cx + 9} 107`} stroke={warna.tinta} strokeWidth="4" fill="none" strokeLinecap="round" />
    ) : (
      <g key={cx}>
        {kaget ? <ellipse cx={cx} cy="105" rx="11" ry="12" fill={warna.kertas} /> : null}
        <ellipse cx={cx + lirik * 4} cy={105 + lirikY * 3} rx={kaget ? 5 : 5.6} ry={(kaget ? 5 : 7) * Math.min(1, bukaMata)} fill={warna.tinta} />
        {raut === "lelah" ? <path d={`M${cx - 9} 116 Q${cx} 121 ${cx + 9} 116`} stroke={bahan.kulitGelap} strokeWidth="3" fill="none" strokeLinecap="round" /> : null}
      </g>
    );
  const alis = kaget
    ? "M100 80 Q110 72 120 78 M140 78 Q150 72 160 80"
    : raut === "lelah"
      ? "M100 93 Q109 86 119 86 M141 86 Q151 86 160 93"
      : "M101 90 Q110 84 119 88 M141 88 Q150 84 159 90";
  return (
    <svg width="260" height="340" viewBox="0 0 260 340" style={{ display: "block", overflow: "visible" }} aria-hidden>
      {/* badan */}
      <path d="M10 560 L10 300 Q16 216 82 196 L178 196 Q244 216 250 300 L250 560 Z" fill={baju} />
      <path d="M178 196 Q244 216 250 300 L250 560 L206 560 L206 300 Q206 236 166 206 Z" fill={bajuGelap} />
      <g transform={`translate(0 ${rebah * 74}) rotate(${miring + rebah * 15} 130 190)`}>
        <path d="M130 8 C68 8 48 60 50 114 C50 154 42 184 28 214 C62 248 198 248 232 214 C218 184 210 154 210 114 C212 60 192 8 130 8 Z" fill={k.utama} />
        <path d="M130 8 C192 8 212 60 210 114 C210 154 218 184 232 214 C218 230 194 239 166 242 C188 200 192 152 186 108 C184 60 166 24 130 8 Z" fill={k.gelap} opacity="0.55" />
        <ellipse cx="130" cy="110" rx="50" ry="58" fill={bahan.kulit} />
        <path d="M79 108 C76 46 184 46 181 108 C174 70 86 70 79 108 Z" fill={k.terang} />
        <path d="M81 126 C92 182 168 182 179 126 C184 170 200 196 218 216 C176 246 84 246 42 216 C60 196 76 170 81 126 Z" fill={k.utama} />
        <path d="M90 164 C114 190 146 190 170 164 M68 196 C108 222 152 222 192 196" stroke={k.gelap} strokeWidth="4" fill="none" strokeLinecap="round" />
        {[110, 150].map(mata)}
        <path d={alis} stroke={garis} strokeWidth="3.6" fill="none" strokeLinecap="round" />
        {kaget ? (
          <ellipse cx="130" cy="140" rx="9" ry="11" fill="#7E3A30" />
        ) : raut === "lelah" ? (
          <path d="M119 141 Q130 135 141 141" stroke="#9C4A3C" strokeWidth="4.5" fill="none" strokeLinecap="round" />
        ) : tidur ? (
          <path d="M122 137 Q130 143 138 137" stroke="#9C4A3C" strokeWidth="4.5" fill="none" strokeLinecap="round" />
        ) : raut === "senang" ? (
          <path d="M115 132 Q130 154 145 132 Z" fill={warna.kertas} stroke="#9C4A3C" strokeWidth="4" strokeLinejoin="round" />
        ) : (
          <path d="M118 135 Q130 145 142 135" stroke="#9C4A3C" strokeWidth="4.5" fill="none" strokeLinecap="round" />
        )}
        <circle cx="97" cy="126" r="8" fill="#E8A08C" opacity="0.55" />
        <circle cx="163" cy="126" r="8" fill="#E8A08C" opacity="0.55" />
      </g>
      {/* tangan menepuk dahi: naik dari bawah meja */}
      {tepuk > 0 ? (
        <g transform={`translate(${(1 - tepuk) * 50} ${(1 - tepuk) * 260})`}>
          <path d="M262 330 C276 230 240 160 186 96" stroke={bajuGelap} strokeWidth="50" strokeLinecap="round" fill="none" />
          <path d="M262 330 C276 230 240 160 192 104" stroke={baju} strokeWidth="42" strokeLinecap="round" fill="none" />
          <g transform="translate(164 74) rotate(-52)">
            <rect x="-24" y="-20" width="50" height="46" rx="18" fill={bahan.kulit} />
            {[-22, -9, 4, 17].map((x, i) => (
              <rect key={x} x={x} y={-50 + Math.abs(i - 1.4) * 5} width="12" height="46" rx="6" fill={bahan.kulit} stroke={bahan.kulitGelap} strokeWidth="1.5" />
            ))}
          </g>
        </g>
      ) : null}
      {/* tangan terlipat di meja saat tidur */}
      {rebah > 0 ? (
        <g opacity={Math.min(1, rebah * 2)} transform={`translate(0 ${(1 - rebah) * 60})`}>
          <path d="M-14 322 C40 276 150 276 214 306" stroke={bajuGelap} strokeWidth="60" strokeLinecap="round" fill="none" />
          <path d="M274 322 C220 280 110 284 52 312" stroke={baju} strokeWidth="56" strokeLinecap="round" fill="none" />
          <circle cx="40" cy="314" r="25" fill={bahan.kulit} />
        </g>
      ) : null}
    </svg>
  );
});
Sari.displayName = "Sari";

/** Jam dinding 210 × 210. `jam` boleh pecahan (22 = pukul sepuluh malam); `detik` memutar jarum detik per detak. */
export const JamDinding: React.FC<{ jam: number; detik: number }> = ({ jam, detik }) => (
  <svg width="210" height="210" viewBox="0 0 210 210" style={{ display: "block", overflow: "visible" }} aria-hidden>
    <circle cx="105" cy="111" r="101" fill="rgba(8,6,40,0.35)" />
    <circle cx="105" cy="105" r="101" fill={warna.navyTerang} />
    <circle cx="105" cy="105" r="86" fill={warna.kertas} />
    {Array.from({ length: 12 }, (_, i) => (
      <rect key={i} x="102" y="27" width="6" height={i % 3 ? 10 : 18} rx="2" fill={warna.tinta} transform={`rotate(${i * 30} 105 105)`} />
    ))}
    <rect x="100" y="58" width="10" height="52" rx="5" fill={warna.tinta} transform={`rotate(${(jam % 12) * 30} 105 105)`} />
    <rect x="101.5" y="36" width="7" height="74" rx="3.5" fill={warna.tinta} transform={`rotate(${(jam % 1) * 360} 105 105)`} />
    <rect x="103.5" y="38" width="3" height="80" rx="1.5" fill={warna.navyTerang} transform={`rotate(${Math.floor(detik) * 6} 105 105)`} />
    <circle cx="105" cy="105" r="9" fill={warna.tinta} />
  </svg>
);

/** Lampu meja 240 × 420, berdiri di sudut meja. `nyala` 0..1 = kap terang dan cahayanya jatuh ke meja. */
export const LampuMeja: React.FC<{ nyala: number }> = ({ nyala }) => (
  <svg width="240" height="420" viewBox="0 0 240 420" style={{ display: "block", overflow: "visible" }} aria-hidden>
    <polygon points="14,112 150,112 230,420 -260,420" fill={warna.stabilo} opacity={0.13 * nyala} />
    <ellipse cx="170" cy="414" rx="72" ry="13" fill="rgba(8,6,40,0.4)" />
    <path d="M170 404 L196 220 L104 74" stroke={warna.mailerTua} strokeWidth="13" strokeLinecap="round" strokeLinejoin="round" fill="none" />
    <circle cx="196" cy="220" r="13" fill={warna.kertas} />
    <rect x="108" y="394" width="124" height="20" rx="10" fill={warna.mailerTua} />
    <ellipse cx="82" cy="112" rx="40" ry="17" fill={nyala > 0.5 ? warna.stabilo : warna.mailerTua} />
    <path d="M56 40 Q82 22 108 40 L152 112 L12 112 Z" fill={warna.kertas} />
    <path d="M108 40 L152 112 L112 112 L90 34 Z" fill={warna.mailerTua} />
  </svg>
);

/** Kalkulator berpencetak struk, 460 × 230. `tekan` = tombol yang sedang ditekan (0–9), `layar` = isi layarnya. */
export const UKURAN_KALKULATOR = { w: 460, h: 230 } as const;
export const Kalkulator: React.FC<{ layar: string; tekan?: number }> = ({ layar, tekan = -1 }) => (
  <svg width="460" height="230" viewBox="0 0 460 230" style={{ display: "block", overflow: "visible" }} aria-hidden>
    <ellipse cx="230" cy="226" rx="236" ry="12" fill="rgba(8,6,40,0.45)" />
    <rect x="0" y="0" width="460" height="226" rx="22" fill={warna.mailerTua} />
    <rect x="0" y="0" width="460" height="212" rx="22" fill={warna.mailer} />
    <rect x="22" y="20" width="416" height="70" rx="10" fill={warna.tinta} />
    <text x="420" y="70" textAnchor="end" fontFamily="Inter" fontWeight="700" fontSize="46" fill={warna.stabilo}>
      {layar}
    </text>
    {Array.from({ length: 10 }, (_, i) => {
      const x = 24 + (i % 5) * 84;
      const y = 104 + Math.floor(i / 5) * 48 + (i === tekan ? 4 : 0);
      return (
        <g key={i}>
          <rect x={x} y={104 + Math.floor(i / 5) * 48 + 5} width="74" height="38" rx="8" fill={warna.mailerTua} />
          <rect x={x} y={y} width="74" height="38" rx="8" fill={i === 9 ? warna.stabilo : i % 5 === 4 ? warna.navyTerang : warna.kertas} />
        </g>
      );
    })}
    <rect x="30" y="202" width="400" height="14" rx="7" fill={warna.tinta} />
  </svg>
);

/** Kalkulator yang istirahat: tertutup kain, 460 × 230. */
export const KalkulatorTertutup: React.FC = memo(() => (
  <svg width="460" height="230" viewBox="0 0 460 230" style={{ display: "block", overflow: "visible" }} aria-hidden>
    <ellipse cx="230" cy="226" rx="246" ry="12" fill="rgba(8,6,40,0.45)" />
    <path d="M22 26 Q30 2 62 2 L398 2 Q430 2 438 26 L474 226 Q452 210 430 226 Q404 210 376 226 Q346 210 318 226 Q288 210 258 226 Q228 210 200 226 Q170 210 142 226 Q112 210 86 226 Q60 210 34 226 Q8 212 -14 226 Z" fill={kain.sage.utama} />
    <path d="M22 26 Q230 44 438 26 M96 34 L70 214 M364 34 L392 214 M230 38 L230 208" stroke={kain.sage.gelap} strokeWidth="4" fill="none" opacity="0.7" />
  </svg>
));
KalkulatorTertutup.displayName = "KalkulatorTertutup";

/** Cangkir teh hangat, 190 × 220 termasuk uapnya. `t` = detik, untuk uap yang bergerak pelan. */
export const CangkirTeh: React.FC<{ t: number }> = ({ t }) => (
  <svg width="190" height="220" viewBox="0 0 190 220" style={{ display: "block", overflow: "visible" }} aria-hidden>
    {[56, 88].map((x, i) => {
      const g = Math.sin(t * 1.8 + i * 1.6) * 9;
      return <path key={x} d={`M${x} 82 q${g} -16 0 -32 q${-g} -16 0 -32`} stroke={warna.kertas} strokeWidth="6" strokeLinecap="round" fill="none" opacity={0.45 + 0.15 * Math.sin(t * 1.4 + i)} />;
    })}
    <ellipse cx="74" cy="210" rx="86" ry="11" fill={warna.mailerTua} />
    <path d="M124 124 Q166 118 160 152 Q154 180 116 178" stroke={warna.kertas} strokeWidth="13" fill="none" />
    <path d="M16 104 L132 104 Q132 206 88 206 L60 206 Q16 206 16 104 Z" fill={warna.kertas} />
    <path d="M100 104 L132 104 Q132 206 88 206 L78 206 Q104 190 100 104 Z" fill={warna.mailer} />
    <ellipse cx="74" cy="104" rx="58" ry="11" fill="#9A5B2A" stroke={warna.kertas} strokeWidth="5" />
  </svg>
);

/** Gunting mendatar menghadap kiri, 320 × 200, poros di (130, 100). `buka` 0..1. */
export const Gunting: React.FC<{ buka: number }> = ({ buka }) => (
  <svg width="320" height="200" viewBox="0 0 320 200" style={{ display: "block", overflow: "visible" }} aria-hidden>
    {[1, -1].map((a) => (
      <g key={a} transform={`rotate(${a * buka * 24} 130 100)`}>
        <path d={`M-20 100 L130 ${100 - a * 15} L170 ${100 + a * 6} L160 ${100 + a * 14} L126 ${100 + a * 7} Z`} fill={a > 0 ? bahan.logam : warna.mailer} stroke={bahan.logamGelap} strokeWidth="3" strokeLinejoin="round" />
        <path d={`M150 ${100 + a * 6} L206 ${100 + a * 34}`} stroke={warna.stabilo} strokeWidth="24" strokeLinecap="round" />
        <ellipse cx="246" cy={100 + a * 50} rx="46" ry="30" fill="none" stroke={warna.stabilo} strokeWidth="20" transform={`rotate(${a * 18} 246 ${100 + a * 50})`} />
      </g>
    ))}
    <circle cx="130" cy="100" r="9" fill={warna.tinta} />
  </svg>
);
