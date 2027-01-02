/** Benda bersama episode 81–90 serial konten Reels: dompet, celengan, corong, timbangan, batang omzet, rak papan, bak berpipa, tali, brankas, cangkir tumpah. */
import { memo } from "react";
import { gayaBadan, gayaJudul, gayaSemiPadat, tintaPudar, warna } from "../../brand";
import { bahan, kain, Uang, type WarnaKain } from "../../komponen/analogi";

/** Dompet kulit 380 × 260; `buka` 0..1 = tutupnya terangkat. Isi (`children`) muncul di belakang muka dompet. */
export const Dompet: React.FC<{ label?: string; buka?: number; children?: React.ReactNode }> = ({ label, buka = 1, children }) => (
  <div style={{ position: "relative", width: 380, height: 260 }}>
    <svg width="380" height="260" viewBox="0 0 380 260" style={{ position: "absolute", inset: 0, overflow: "visible" }} aria-hidden>
      <ellipse cx="190" cy="256" rx="196" ry="12" fill="rgba(8,6,40,0.45)" />
      <path d={`M10 ${70 - 46 * buka} Q190 ${44 - 70 * buka} 370 ${70 - 46 * buka} V150 H10 Z`} fill={kain.maroon.gelap} />
    </svg>
    <div style={{ position: "absolute", inset: 0 }}>{children}</div>
    <svg width="380" height="260" viewBox="0 0 380 260" style={{ position: "absolute", inset: 0, overflow: "visible" }} aria-hidden>
      <path d="M4 84 Q190 104 376 84 L370 240 Q368 254 354 254 H26 Q12 254 10 240 Z" fill={kain.maroon.utama} />
      <path d="M20 106 Q190 124 360 106 L354 238 H26 Z" fill="none" stroke={kain.maroon.terang} strokeWidth="4" strokeDasharray="14 10" />
      <circle cx="190" cy="112" r="15" fill={bahan.logam} stroke={bahan.logamGelap} strokeWidth="4" />
    </svg>
    {label ? <div style={{ ...gayaSemiPadat, fontWeight: 700, position: "absolute", left: 0, right: 0, top: 152, textAlign: "center" }}><span style={{ fontSize: 42, padding: "4px 20px 8px", borderRadius: 8, backgroundColor: warna.kertas, color: warna.tinta, whiteSpace: "nowrap" }}>{label}</span></div> : null}
  </div>
);

/** Celengan kendi 340 × 330 bertulisan `label`. `kempis` 0..1 = tertekan saat kemasukan. */
export const Celengan: React.FC<{ label: string; kempis?: number }> = ({ label, kempis = 0 }) => (
  <div style={{ position: "relative", width: 340, height: 330, transform: `scale(${1 + 0.07 * kempis}, ${1 - 0.09 * kempis})`, transformOrigin: "50% 100%" }}>
    <svg width="340" height="330" viewBox="0 0 340 330" style={{ position: "absolute", inset: 0, overflow: "visible" }} aria-hidden>
      <ellipse cx="170" cy="324" rx="150" ry="13" fill="rgba(8,6,40,0.45)" />
      <path d="M120 44 H220 C226 78 332 104 332 200 C332 282 262 322 170 322 C78 322 8 282 8 200 C8 104 114 78 120 44 Z" fill={kain.dusty.utama} />
      <path d="M220 44 C226 78 332 104 332 200 C332 282 262 322 190 322 C290 290 300 150 196 44 Z" fill={kain.dusty.gelap} opacity="0.55" />
      <rect x="106" y="26" width="128" height="30" rx="12" fill={kain.dusty.terang} />
      <rect x="128" y="34" width="84" height="11" rx="5.5" fill={warna.navyGelap} />
      <path d="M40 176 Q58 130 102 112" fill="none" stroke={warna.kertas} strokeWidth="10" strokeLinecap="round" opacity="0.65" />
    </svg>
    <div style={{ ...gayaJudul, position: "absolute", left: 0, right: 0, top: 176, textAlign: "center", fontSize: 66, lineHeight: 1.1, color: warna.navy, whiteSpace: "nowrap" }}>{label}</div>
  </div>
);

/** Corong saringan logam, 460 × 250. */
export const Corong = memo(() => (
  <svg width="460" height="250" viewBox="0 0 460 250" style={{ display: "block", overflow: "visible" }} aria-hidden>
    <path d="M10 26 H450 L282 168 V246 H178 V168 Z" fill={bahan.logam} />
    <path d="M330 26 H450 L282 168 V246 H238 V160 Z" fill={bahan.logamGelap} opacity="0.55" />
    <ellipse cx="230" cy="26" rx="220" ry="22" fill={warna.navyGelap} stroke={warna.mailer} strokeWidth="9" />
  </svg>
));
Corong.displayName = "Corong";

/** Timbangan dua lengan, 860 × 620. `miring` derajat (minus = kiri turun). Isi piring digambar tegak di atas piringnya (lebar 380, dasar di piring). */
export const Timbangan: React.FC<{ miring: number; kiri: React.ReactNode; kanan: React.ReactNode }> = ({ miring, kiri, kanan }) => {
  const a = (miring * Math.PI) / 180;
  const ujung = [-1, 1].map((s) => [430 + s * 225 * Math.cos(a), 150 + s * 225 * Math.sin(a)] as const);
  return (
    <div style={{ position: "relative", width: 860, height: 620 }}>
      <svg width="860" height="620" viewBox="0 0 860 620" style={{ position: "absolute", inset: 0, overflow: "visible" }} aria-hidden>
        <ellipse cx="430" cy="614" rx="180" ry="12" fill="rgba(8,6,40,0.45)" />
        <rect x="417" y="140" width="26" height="440" fill={bahan.logam} /><rect x="433" y="140" width="10" height="440" fill={bahan.logamGelap} />
        <path d="M280 612 Q290 568 360 566 H500 Q570 568 580 612 Z" fill={bahan.logam} />
        <path d={`M${ujung[0][0]} ${ujung[0][1]} L${ujung[1][0]} ${ujung[1][1]}`} stroke={warna.mailer} strokeWidth="22" strokeLinecap="round" />
        <circle cx="430" cy="150" r="26" fill={warna.stabilo} stroke="#C9B000" strokeWidth="6" />
        {ujung.map(([x, y], i) => <g key={i}><path d={`M${x} ${y} L${x - 150} ${y + 290} M${x} ${y} L${x + 150} ${y + 290}`} stroke={warna.mailerTua} strokeWidth="5" /><path d={`M${x - 190} ${y + 288} H${x + 190} Q${x + 150} ${y + 336} ${x} ${y + 336} Q${x - 150} ${y + 336} ${x - 190} ${y + 288} Z`} fill={bahan.logam} /></g>)}
      </svg>
      {[kiri, kanan].map((isi, i) => <div key={i} style={{ position: "absolute", left: ujung[i][0] - 190, top: ujung[i][1] - 12, width: 380, height: 300, display: "flex", flexDirection: "column", justifyContent: "flex-end", alignItems: "center" }}>{isi}</div>)}
    </div>
  );
};

/** Batang grafik: dasar di `h` piksel, tulisan di tengahnya. */
export const Batang: React.FC<{ w?: number; h: number; isi?: string; atas?: string; bawah?: string; ukuran?: number; sobekAtas?: boolean; sobekBawah?: boolean }> = ({ w = 300, h, isi = warna.navyTerang, atas, bawah, ukuran = 44, sobekAtas, sobekBawah }) => {
  const gerigi = (y: number) => Array.from({ length: 9 }, (_, i) => `${(i / 8) * 100}% ${i % 2 ? `calc(${y}% + ${y ? -14 : 14}px)` : `${y}%`}`);
  return (
    <div style={{ width: w, height: h, clipPath: sobekAtas || sobekBawah ? `polygon(${(sobekAtas ? gerigi(0) : ["0% 0%", "100% 0%"]).join(",")},${(sobekBawah ? gerigi(100).reverse() : ["100% 100%", "0% 100%"]).join(",")})` : undefined, borderRadius: sobekAtas ? 0 : "14px 14px 0 0", backgroundColor: isi, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", overflow: "hidden", whiteSpace: "nowrap", color: isi === warna.stabilo ? warna.tinta : warna.kertas }}>
      {atas ? <div style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: ukuran * 0.84 }}>{atas}</div> : null}
      {bawah ? <div style={{ ...gayaJudul, fontSize: ukuran, lineHeight: 1.15, fontVariantNumeric: "tabular-nums" }}>{bawah}</div> : null}
    </div>
  );
};

/** Rak papan: bingkai `w` × `h` dengan `papan` tingkat; `children` memakai koordinat rak. */
export const RakPapan: React.FC<{ w: number; h: number; papan: number; children?: React.ReactNode }> = ({ w, h, papan, children }) => (
  <div style={{ position: "relative", width: w, height: h }}>
    <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} style={{ position: "absolute", inset: 0, overflow: "visible" }} aria-hidden>
      <ellipse cx={w / 2} cy={h} rx={w / 2 + 10} ry="12" fill="rgba(8,6,40,0.4)" />
      <rect width={w} height={h} rx="8" fill="#211B78" />
      <rect x="0" y="0" width="20" height={h} rx="6" fill={warna.mailerTua} /><rect x={w - 20} y="0" width="20" height={h} rx="6" fill={warna.mailerTua} />
      {Array.from({ length: papan }, (_, i) => <g key={i}><rect x="0" y={((i + 1) * h) / papan - 20} width={w} height="20" rx="4" fill={warna.kertas} /><rect x="0" y={((i + 1) * h) / papan - 6} width={w} height="6" fill={warna.mailerTua} /></g>)}
    </svg>
    <div style={{ position: "absolute", inset: 0 }}>{children}</div>
  </div>
);

/** Bak uang 760 × 360; `isi` 0..1 = tinggi uangnya. `goyang` = detik, untuk riak permukaannya. */
export const BakUang: React.FC<{ isi: number; goyang: number; children?: React.ReactNode }> = ({ isi, goyang, children }) => {
  const y = 340 - 290 * isi;
  return (
    <div style={{ position: "relative", width: 760, height: 360 }}>
      <svg width="760" height="360" viewBox="0 0 760 360" style={{ position: "absolute", inset: 0, overflow: "visible" }} aria-hidden>
        <rect x="10" y="10" width="740" height="340" rx="18" fill="#16114F" />
        <path d={`M20 ${y} Q200 ${y - 16 + 8 * Math.sin(goyang * 5)} 380 ${y} T740 ${y} V340 H20 Z`} fill={warna.stabilo} />
        {Array.from({ length: 34 }, (_, i) => { const cy = 322 - Math.floor(i / 12) * 62 - (i % 3) * 12; return cy > y + 26 ? <g key={i}><circle cx={56 + (i % 12) * 59} cy={cy} r="20" fill="none" stroke="#C9B000" strokeWidth="5" /></g> : null; })}
        <path d="M10 4 V330 Q10 352 32 352 H728 Q750 352 750 330 V4" fill="none" stroke={bahan.logam} strokeWidth="16" strokeLinecap="round" />
      </svg>
      {children}
    </div>
  );
};

/** Pipa keluar dari dasar bak, 110 × 150; `nyala` 0..1 = uangnya mengalir. */
export const Pipa: React.FC<{ nyala: number; t: number; panjang?: number }> = ({ nyala, t, panjang = 150 }) => (
  <svg width="110" height={panjang} viewBox={`0 0 110 ${panjang}`} style={{ display: "block", overflow: "visible" }} aria-hidden>
    <rect x="22" y="0" width="66" height={panjang - 26} fill={nyala > 0.5 ? warna.stabilo : bahan.logamGelap} />
    {nyala > 0.5 ? [0, 1, 2].map((i) => <circle key={i} cx="55" cy={((t * 190 + i * 55) % (panjang - 40)) + 12} r="17" fill="none" stroke="#C9B000" strokeWidth="6" />) : null}
    <path d={`M18 0 V${panjang - 24} M92 0 V${panjang - 24}`} stroke={bahan.logam} strokeWidth="12" />
    <rect x="4" y={panjang - 34} width="102" height="34" rx="8" fill={bahan.logam} />
  </svg>
);

/** Tali pengikat selebar `w`, bersimpul di tengah; `lepas` 0..1 = terbuka lalu jatuh. */
export const Tali: React.FC<{ w: number; lepas?: number }> = ({ w, lepas = 0 }) => (
  <svg width={w} height="90" viewBox={`0 0 ${w} 90`} style={{ display: "block", overflow: "visible", opacity: 1 - Math.max(0, lepas - 0.6) * 2.5 }} aria-hidden>
    {[-1, 1].map((s) => (
      <g key={s} transform={`translate(${s * 130 * lepas} ${190 * lepas * lepas}) rotate(${s * 26 * lepas} ${w / 2} 40)`}>
        <path d={`M${w / 2} 40 Q${w / 2 + s * w * 0.25} 54 ${w / 2 + s * w * 0.5} 36`} fill="none" stroke={bahan.kardusGelap} strokeWidth="24" strokeLinecap="round" />
        <path d={`M${w / 2} 40 Q${w / 2 + s * w * 0.25} 54 ${w / 2 + s * w * 0.5} 36`} fill="none" stroke={bahan.lakbanTerang} strokeWidth="14" strokeLinecap="round" strokeDasharray="18 9" />
        <path d={`M${w / 2} 42 q${s * 34} -46 ${s * 62} -16 q${s * 6} 26 ${s * -62} 16 l${s * 40} 48`} fill="none" stroke={bahan.lakbanTerang} strokeWidth="13" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    ))}
  </svg>
);

/** Brankas 460 × 440; `buka` 0..1 = pintunya terbuka ke kanan. Isi digambar di ruang dalamnya (300 × 300). */
export const Brankas: React.FC<{ buka: number; putar?: number; children?: React.ReactNode }> = ({ buka, putar = 0, children }) => (
  <div style={{ position: "relative", width: 460, height: 440 }}>
    <svg width="460" height="440" viewBox="0 0 460 440" style={{ position: "absolute", inset: 0, overflow: "visible" }} aria-hidden>
      <ellipse cx="230" cy="434" rx="240" ry="13" fill="rgba(8,6,40,0.45)" />
      <rect x="40" y="398" width="60" height="34" fill={bahan.logamGelap} /><rect x="360" y="398" width="60" height="34" fill={bahan.logamGelap} />
      <rect width="460" height="408" rx="22" fill={bahan.logam} /><rect x="36" y="36" width="388" height="336" rx="10" fill={warna.navyGelap} />
    </svg>
    <div style={{ position: "absolute", left: 80, top: 54, width: 300, height: 300 }}>{children}</div>
    <div style={{ position: "absolute", left: 36, top: 36, width: 388, height: 336, transform: `perspective(1400px) rotateY(${112 * buka}deg)`, transformOrigin: "100% 50%" }}>
      <svg width="388" height="336" viewBox="0 0 388 336" style={{ display: "block" }} aria-hidden>
        <rect width="388" height="336" rx="10" fill={warna.mailerTua} /><rect x="18" y="18" width="352" height="300" rx="8" fill="none" stroke={bahan.logamGelap} strokeWidth="6" />
        <g transform={`rotate(${putar} 194 168)`}><circle cx="194" cy="168" r="70" fill={bahan.logam} stroke={bahan.logamGelap} strokeWidth="8" />{[0, 60, 120].map((r) => <rect key={r} x="104" y="160" width="180" height="16" rx="8" fill={bahan.logamGelap} transform={`rotate(${r} 194 168)`} />)}<circle cx="194" cy="168" r="26" fill={warna.stabilo} /></g>
      </svg>
    </div>
  </div>
);

/** Cangkir kopi 190 × 160, tegak; putar pembungkusnya untuk menumpahkan. */
export const Cangkir = memo(() => (
  <svg width="190" height="160" viewBox="0 0 190 160" style={{ display: "block", overflow: "visible" }} aria-hidden>
    <path d="M142 42 C196 34 196 116 136 108" fill="none" stroke={warna.mailerTua} strokeWidth="18" />
    <path d="M8 18 H148 L138 134 Q136 156 112 156 H44 Q20 156 18 134 Z" fill={warna.kertas} /><path d="M112 18 H148 L138 134 Q136 156 112 156 H96 Q116 120 112 18 Z" fill={warna.mailerTua} opacity="0.7" />
    <ellipse cx="78" cy="18" rx="70" ry="15" fill="#5A3A22" stroke={warna.kertas} strokeWidth="6" />
  </svg>
));
Cangkir.displayName = "Cangkir";

/** Lembar uang bertuliskan nominal, disobek di tepi kiri/kanan. Tinggi 230. */
export const SobekUang: React.FC<{ w: number; isi: string; ket?: string; kiri?: boolean; kanan?: boolean; ukuran?: number; sorot?: boolean }> = ({ w, isi, ket, kiri, kanan, ukuran = 60, sorot }) => {
  const g = (x: number, d: number) => Array.from({ length: 9 }, (_, i) => `${x + (i % 2 ? d : 0)}px ${(i / 8) * 100}%`);
  return (
    <div style={{ width: w, height: 230, clipPath: `polygon(${(kanan ? g(w, -14) : [`${w}px 0%`, `${w}px 100%`]).join(",")},${(kiri ? g(0, 14).reverse() : ["0px 100%", "0px 0%"]).join(",")})`, backgroundColor: sorot ? warna.stabilo : warna.navyLembut, borderTop: `10px solid ${warna.navyTerang}`, borderBottom: `10px solid ${warna.navyTerang}`, boxSizing: "border-box", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", whiteSpace: "nowrap" }}>
      {ket ? <div style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: Math.max(28, ukuran * 0.6), color: warna.tinta }}>{ket}</div> : null}
      <div style={{ ...gayaJudul, fontSize: ukuran, lineHeight: 1.1, color: warna.navy }}>{isi}</div>
    </div>
  );
};

/** Tumpukan uang rapi, `n` lapis, 240 × (110 + 16n). */
export const TumpukUang: React.FC<{ n: number }> = ({ n }) => (
  <div style={{ position: "relative", width: 240, height: 110 + 16 * n }}>{Array.from({ length: n }, (_, i) => <div key={i} style={{ position: "absolute", left: i % 2 ? 8 : 0, bottom: i * 16 }}><Uang nominal="" /></div>)}</div>
);

/** Kain terlipat satu potong, 150 × 74. */
export const Terlipat: React.FC<{ warnaKain?: WarnaKain; rusak?: boolean }> = ({ warnaKain = "dusty", rusak }) => {
  const k = kain[warnaKain];
  return (
    <svg width="150" height="74" viewBox="0 0 150 74" style={{ display: "block", overflow: "visible" }} aria-hidden>
      <rect x="0" y="36" width="150" height="38" rx="15" fill={k.utama} stroke={k.gelap} strokeWidth="3" /><rect x="5" y="2" width="140" height="38" rx="15" fill={k.terang} stroke={k.gelap} strokeWidth="3" />
      <path d="M52 4 Q75 26 98 4" fill="none" stroke={k.gelap} strokeWidth="5" />
      {rusak ? <path d="M30 20 L44 34 L36 44 L56 62 M104 28 l14 14 l-8 10" fill="none" stroke={warna.navyGelap} strokeWidth="6" strokeLinejoin="round" /> : null}
    </svg>
  );
};

/** Tab berjajar di layar HP. */
export const TabHp: React.FC<{ tab: string[]; aktif: number; ukuran?: number }> = ({ tab, aktif, ukuran = 34 }) => (
  <div style={{ display: "flex", height: 84, backgroundColor: warna.kertas, borderBottom: `3px solid ${warna.mailerTua}` }}>
    {tab.map((n, i) => <div key={n} style={{ ...gayaSemiPadat, fontWeight: 700, flex: 1, display: "flex", alignItems: "center", justifyContent: "center", fontSize: ukuran, whiteSpace: "nowrap", color: i === aktif ? warna.navy : tintaPudar(0.7), borderBottom: `8px solid ${i === aktif ? warna.navy : "transparent"}` }}>{n}</div>)}
  </div>
);

/** Titik pilihan bulat (radio). */
export const Bulatan: React.FC<{ pilih: boolean }> = ({ pilih }) => <span style={{ display: "block", width: 46, height: 46, borderRadius: 23, boxSizing: "border-box", border: `${pilih ? 14 : 5}px solid ${pilih ? warna.navy : warna.mailerTua}` }} />;

/** Kalimat kecil di layar HP. */
export const KetHp: React.FC<{ children: React.ReactNode; style?: React.CSSProperties }> = ({ children, style }) => <div style={{ ...gayaBadan, fontWeight: 600, fontSize: 34, lineHeight: 1.3, color: tintaPudar(0.8), ...style }}>{children}</div>;
