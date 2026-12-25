import { memo } from "react";
import { gayaBadan, gayaJudul, gayaPadat, gayaSemiPadat, tintaPudar, warna } from "../../brand";
import { bahan, kain, type WarnaKain } from "./warnaBarang";

const campur = (a: number[], b: number[], u: number) => a.map((n, i) => n + (b[i] - n) * u);
const titik = (p: number[]) => p.reduce((s, n, i) => s + n + (i % 2 ? " " : ","), "");

/** Kardus kiriman supplier, 440 × 360. `buka` 0..1: tutup atas membuka ke luar. `children` = isi yang keluar. */
export const UKURAN_KARDUS = { w: 440, h: 360 } as const;
export const Kardus: React.FC<{ buka: number; isi: string; judul?: string; tembus?: number; children?: React.ReactNode; muka?: React.ReactNode }> = ({ buka, isi, judul = "DARI SUPPLIER", tembus = 0, children, muka }) => {
  const u = Math.min(1, Math.max(0, buka));
  return (
    <div style={{ position: "relative", width: 440, height: 360 }}>
      <svg width="440" height="360" viewBox="0 0 440 360" style={{ position: "absolute", inset: 0, overflow: "visible" }} aria-hidden>
        <ellipse cx="220" cy="354" rx="226" ry="13" fill="rgba(8,6,40,0.4)" />
        {/* bagian dalam */}
        <polygon points="20,104 72,64 368,64 420,104" fill={bahan.kardusDalam} />
        {/* tutup belakang */}
        <polygon points={titik(campur([72, 64, 368, 64, 400, 88, 40, 88], [72, 64, 368, 64, 392, 6, 48, 6], u))} fill={bahan.kardusGelap} />
      </svg>
      <div style={{ position: "absolute", inset: 0 }}>{children}</div>
      <svg width="440" height="360" viewBox="0 0 440 360" style={{ position: "absolute", inset: 0, overflow: "visible" }} aria-hidden>
        {/* tutup kiri dan kanan */}
        <polygon points={titik(campur([20, 104, 72, 64, 222, 64, 220, 104], [20, 104, 72, 64, -8, 30, -76, 78], u))} fill={bahan.kardusTerang} />
        <polygon points={titik(campur([420, 104, 368, 64, 218, 64, 220, 104], [420, 104, 368, 64, 448, 30, 516, 78], u))} fill={bahan.kardusTerang} />
        <polygon points={titik(campur([420, 104, 368, 64, 218, 64, 220, 104], [420, 104, 368, 64, 448, 30, 516, 78], u))} fill="rgba(94,65,31,0.14)" />
        {/* muka depan */}
        <g opacity={1 - 0.82 * tembus}>
          <rect x="20" y="104" width="400" height="248" rx="4" fill={bahan.kardus} />
          <path d="M352 104 L420 104 L420 348 Q420 352 416 352 L336 352 Z" fill={bahan.kardusGelap} opacity="0.35" />
        </g>
        {tembus > 0 ? <rect x="23" y="107" width="394" height="242" rx="4" fill="none" stroke={bahan.kardusTerang} strokeWidth="7" opacity={tembus} /> : null}
        <rect x="20" y="104" width="400" height="7" fill={bahan.kardusTerang} />
        {u < 0.4 ? <rect x="196" y="64" width="48" height="98" fill={bahan.lakbanTerang} opacity={1 - u * 2.5} /> : null}
      </svg>
      <div style={{ position: "absolute", left: 46, top: 226, color: bahan.tulisanKardus, opacity: 1 - tembus }}>
        <div style={{ ...gayaPadat, fontSize: 48, letterSpacing: "0.02em" }}>{judul}</div>
        <div style={{ ...gayaSemiPadat, fontSize: 32, marginTop: 8 }}>{isi}</div>
      </div>
      {muka}
    </div>
  );
};

/** Tumpukan hijab di rak: lapis-lapis tipis berwarna. */
const Tumpukan: React.FC<{ x: number; y: number; warnaKain: WarnaKain; lapis: number; w?: number }> = ({ x, y, warnaKain, lapis, w = 112 }) => (
  <g>
    {Array.from({ length: lapis }, (_, i) => {
      const k = kain[warnaKain];
      return <rect key={i} x={x + (i % 2 ? 2 : 0)} y={y - (i + 1) * 24} width={w} height="26" rx="9" fill={i % 2 ? k.utama : k.terang} stroke={k.gelap} strokeWidth="2" />;
    })}
  </g>
);

/** Rak ready stock, 420 × 640. `stok` = angka di label rak tengah (`sorot` 0..1 membesarkannya sebentar);
 *  `lapisDusty` = isi tumpukan yang diambil. */
export const UKURAN_RAK = { w: 420, h: 640 } as const;
export const Rak: React.FC<{ stok: number; lapisDusty: number; sorot?: number; mini?: boolean }> = memo(({ stok, lapisDusty, sorot = 0, mini = false }) => (
  <div style={{ position: "relative", width: 420, height: 640 }}>
    <svg width="420" height="640" viewBox="0 0 420 640" style={{ position: "absolute", inset: 0, overflow: "visible" }} aria-hidden>
      <ellipse cx="210" cy="636" rx="216" ry="12" fill="rgba(8,6,40,0.4)" />
      {/* badan rak */}
      <rect x="6" y="60" width="408" height="574" rx="6" fill={warna.mailerTua} />
      <rect x="24" y="78" width="372" height="540" fill="#9EA4B8" />
      <rect x="24" y="78" width="372" height="16" fill="rgba(20,18,60,0.18)" />
      {/* isi */}
      <Tumpukan x={48} y={246} warnaKain="sage" lapis={4} />
      <Tumpukan x={166} y={246} warnaKain="krem" lapis={3} />
      <Tumpukan x={284} y={246} warnaKain="mocca" lapis={4} w={96} />
      <Tumpukan x={48} y={430} warnaKain="dusty" lapis={lapisDusty} />
      <Tumpukan x={166} y={430} warnaKain="olive" lapis={4} />
      <Tumpukan x={284} y={430} warnaKain="krem" lapis={5} w={96} />
      <Tumpukan x={48} y={606} warnaKain="mocca" lapis={3} />
      <Tumpukan x={166} y={606} warnaKain="sage" lapis={4} />
      <Tumpukan x={284} y={606} warnaKain="dusty" lapis={2} w={96} />
      {/* papan */}
      {[246, 430, 606].map((y) => (
        <g key={y}>
          <rect x="14" y={y} width="392" height="18" fill={warna.kertas} />
          <rect x="14" y={y + 18} width="392" height="8" fill="rgba(20,18,60,0.20)" />
        </g>
      ))}
      <rect x="6" y="60" width="18" height="574" fill={warna.mailer} />
      <rect x="396" y="60" width="18" height="574" fill={warna.mailer} />
    </svg>
    <div style={{ ...gayaPadat, position: "absolute", left: 0, right: 0, top: 0, height: 74, display: "flex", alignItems: "center", justifyContent: "center", backgroundColor: warna.kertas, borderRadius: 6, color: warna.navy, fontSize: mini ? 74 : 44, letterSpacing: "0.03em", boxShadow: "0 8px 18px -8px rgba(8,6,40,0.5)" }}>
      {mini ? "RAK" : "RAK READY STOCK"}
    </div>
    {mini ? null : <div style={{ ...gayaSemiPadat, fontWeight: 700, position: "absolute", left: 42, top: 432, fontSize: 36, lineHeight: 1, color: warna.tinta, backgroundColor: warna.kertas, border: `3px solid ${warna.navy}`, borderRadius: 4, padding: "8px 12px 10px", fontVariantNumeric: "tabular-nums", transform: `scale(${1 + 0.45 * sorot})`, transformOrigin: "20% 60%" }}>
      Stok {stok}
    </div>}
  </div>
));
Rak.displayName = "Rak";

/** Mesin jahit supplier, 460 × 380. `putar` = derajat roda, `jarum` 0..1 = jarum turun, `geserKain` px. */
export const UKURAN_MESIN = { w: 460, h: 380 } as const;
export const MesinJahit: React.FC<{ putar: number; jarum: number; geserKain: number; warnaKain?: WarnaKain }> = ({ putar, jarum, geserKain, warnaKain = "olive" }) => {
  const k = kain[warnaKain];
  return (
    <svg width="460" height="380" viewBox="0 0 460 380" style={{ display: "block", overflow: "visible" }} aria-hidden>
      <ellipse cx="230" cy="374" rx="226" ry="12" fill="rgba(8,6,40,0.4)" />
      {/* benang */}
      <rect x="262" y="26" width="8" height="40" fill={bahan.logamGelap} />
      <rect x="248" y="14" width="36" height="42" rx="6" fill={k.utama} />
      <path d="M250 24 L282 30 M250 34 L282 40" stroke={k.gelap} strokeWidth="3" />
      <path d="M266 14 C220 -6 150 20 118 96" stroke={k.terang} strokeWidth="3" fill="none" />
      {/* jarum */}
      <g transform={`translate(0 ${jarum * 26})`}>
        <rect x="112" y="226" width="12" height="40" fill={bahan.logam} />
        <path d="M115 266 L121 266 L118 300 Z" fill={bahan.logamGelap} />
      </g>
      {/* badan mesin */}
      <path d="M66 78 Q66 62 84 62 L372 62 Q404 62 404 96 L404 312 L300 312 L300 178 Q300 164 286 164 L170 164 L170 214 Q170 230 154 230 L82 230 Q66 230 66 214 Z" fill={warna.kertas} />
      <path d="M352 62 L372 62 Q404 62 404 96 L404 312 L352 312 Z" fill={warna.mailerTua} />
      <rect x="170" y="150" width="130" height="14" fill="rgba(20,18,60,0.12)" />
      <rect x="196" y="92" width="132" height="34" rx="6" fill={warna.navyTerang} />
      <circle cx="112" cy="116" r="17" fill={warna.mailerTua} />
      <circle cx="112" cy="116" r="7" fill={bahan.logamGelap} />
      {/* alas */}
      <rect x="20" y="306" width="420" height="62" rx="12" fill={warna.mailer} />
      <rect x="20" y="350" width="420" height="18" rx="9" fill={warna.mailerTua} />
      {/* kain yang dijahit: bergeser di bawah jarum */}
      <clipPath id="kainJahit">
        <rect x="-30" y="280" width="330" height="60" />
      </clipPath>
      <g clipPath="url(#kainJahit)">
        <path d="M-24 298 Q60 286 140 298 T296 298 L296 316 Q210 326 120 314 T-24 320 Z" fill={k.utama} />
        <path d="M-60 307 L300 307" stroke={k.terang} strokeWidth="4" strokeDasharray="14 10" strokeDashoffset={-geserKain} />
      </g>
      {/* roda */}
      <g transform={`translate(418 128) rotate(${putar})`}>
        <circle r="40" fill={warna.navyTerang} />
        <circle r="28" fill={warna.mailer} />
        <path d="M0 -28 L0 28 M-28 0 L28 0" stroke={warna.navyTerang} strokeWidth="9" />
        <circle r="8" fill={warna.navyGelap} />
      </g>
    </svg>
  );
};

/** Mobil kurir, 560 × 320, menghadap kanan. `putar` = derajat roda. Tanpa merek ekspedisi. */
export const UKURAN_MOBIL = { w: 560, h: 320 } as const;
export const MobilKurir: React.FC<{ putar: number; children?: React.ReactNode }> = ({ putar, children }) => (
  <div style={{ position: "relative", width: 560, height: 320 }}>
    <svg width="560" height="320" viewBox="0 0 560 320" style={{ position: "absolute", inset: 0, overflow: "visible" }} aria-hidden>
      <ellipse cx="280" cy="312" rx="280" ry="12" fill="rgba(8,6,40,0.4)" />
      <rect x="8" y="20" width="360" height="240" rx="14" fill={warna.kertas} />
      <rect x="8" y="196" width="360" height="22" fill={warna.navyTerang} />
      <path d="M368 84 L456 84 Q474 84 484 100 L526 168 Q544 174 548 194 L552 246 Q552 260 538 260 L368 260 Z" fill={warna.kertas} />
      <path d="M368 196 L548 196 L550 218 L368 218 Z" fill={warna.navyTerang} />
      <path d="M394 106 L448 106 Q458 106 464 116 L494 166 L394 166 Z" fill={warna.navyGelap} />
      <path d="M394 106 L420 106 L394 150 Z" fill="rgba(255,255,255,0.25)" />
      <rect x="0" y="246" width="556" height="18" rx="8" fill={warna.mailerTua} />
      <rect x="536" y="206" width="16" height="22" rx="5" fill={warna.stabilo} />
      {[116, 442].map((x) => (
        <g key={x} transform={`translate(${x} 264) rotate(${putar})`}>
          <circle r="48" fill={warna.tinta} />
          <circle r="26" fill={warna.mailerTua} />
          <path d="M0 -24 L0 24 M-24 0 L24 0" stroke={bahan.logamGelap} strokeWidth="7" />
        </g>
      ))}
    </svg>
    <div style={{ ...gayaPadat, position: "absolute", left: 40, top: 76, fontSize: 84, letterSpacing: "0.04em", color: warna.navy }}>KURIR</div>
    {children}
  </div>
);

/** Selembar uang bertuliskan nominalnya, 220 × 120 (gambar umum, bukan uang sungguhan). */
export const UKURAN_UANG = { w: 220, h: 120 } as const;
export const Uang: React.FC<{ nominal: string }> = memo(({ nominal }) => (
  <div style={{ width: 220, height: 120, backgroundColor: warna.navyLembut, border: `4px solid ${warna.navyTerang}`, borderRadius: 6, boxSizing: "border-box", display: "flex", alignItems: "center", justifyContent: "center", ...gayaSemiPadat, fontWeight: 700, fontSize: 36, color: warna.navy }}>
    {nominal}
  </div>
));
Uang.displayName = "Uang";

/** Amplop titipan uang = Saldo pelanggan, 340 × 220. `uang` 0..1 = lembar uang masuk ke amplop. */
export const UKURAN_AMPLOP = { w: 340, h: 220 } as const;
export const Amplop: React.FC<{ nama: string; uang: number; nominal: string }> = ({ nama, uang, nominal }) => (
  <div style={{ position: "relative", width: 340, height: 220 }}>
    <svg width="340" height="220" viewBox="0 0 340 220" style={{ position: "absolute", inset: 0, overflow: "visible" }} aria-hidden>
      <ellipse cx="170" cy="216" rx="170" ry="11" fill="rgba(8,6,40,0.4)" />
      <path d="M8 60 L170 -44 L332 60 Z" fill={warna.mailerTua} />
      <rect x="8" y="58" width="324" height="154" rx="6" fill="#B9BED0" />
    </svg>
    <div style={{ position: "absolute", left: 60, top: -190 + uang * 220, opacity: Math.min(1, uang * 6) }}>
      <Uang nominal={nominal} />
    </div>
    <svg width="340" height="220" viewBox="0 0 340 220" style={{ position: "absolute", inset: 0, overflow: "visible" }} aria-hidden>
      <path d="M8 60 L170 158 L332 60 L332 206 Q332 212 326 212 L14 212 Q8 212 8 206 Z" fill={warna.kertas} />
      <path d="M8 206 L136 138 M332 206 L204 138" stroke={warna.mailerTua} strokeWidth="3" />
    </svg>
    <div style={{ position: "absolute", left: 0, right: 0, top: 148, textAlign: "center" }}>
      <span style={{ ...gayaJudul, fontSize: 40, color: warna.navy }}>Saldo {nama}</span>
    </div>
  </div>
);

/** Kalender sobek, 190 × 210: tempo tagihan, tanggal tutup PO, atau minggu yang berlalu (`kepala`).
 *  `sobek` 0..1 = lembar `kini` terlepas, `berikut` di baliknya. */
export type LembarKalender = { hari: string; keterangan?: string };
export const UKURAN_KALENDER = { w: 190, h: 210 } as const;
export const Kalender: React.FC<{ kepala?: string; kini: LembarKalender; berikut?: LembarKalender; sobek?: number }> = ({ kepala = "TEMPO", kini, berikut, sobek = 0 }) => {
  const lembar = ({ hari: isi, keterangan }: LembarKalender) => (
    <div style={{ width: 190, height: 158, backgroundColor: warna.kertas, borderRadius: "0 0 6px 6px", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
      <div style={{ ...gayaSemiPadat, fontWeight: 800, fontSize: isi.length > 2 ? 46 : 88, lineHeight: 1, color: warna.navy }}>{isi}</div>
      {keterangan ? <div style={{ ...gayaBadan, fontSize: 26, color: tintaPudar(0.7), marginTop: 8 }}>{keterangan}</div> : null}
    </div>
  );
  return (
    <div style={{ position: "relative", width: 190, height: 210, borderRadius: 6, boxShadow: "0 20px 40px -18px rgba(8,6,40,0.6)" }}>
      <div style={{ ...gayaPadat, height: 52, backgroundColor: warna.tinta, color: warna.kertas, borderRadius: "6px 6px 0 0", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 32, letterSpacing: "0.05em" }}>{kepala}</div>
      <div style={{ position: "absolute", top: 52 }}>{lembar(berikut ?? kini)}</div>
      {sobek < 1 ? (
        <div style={{ position: "absolute", top: 52, transform: `translateY(${sobek * 150}px) rotate(${sobek * 24}deg)`, opacity: 1 - Math.max(0, sobek - 0.5) * 2, transformOrigin: "0 0" }}>{lembar(kini)}</div>
      ) : null}
    </div>
  );
};

/** Pipa gantungan kresek di dinding, selebar layar. `kait` = titik x tiap kait. */
export const Gantungan: React.FC<{ y: number; kait: number[] }> = memo(({ y, kait }) => (
  <svg width="1080" height="120" viewBox="0 0 1080 120" style={{ position: "absolute", left: 0, top: y, overflow: "visible" }} aria-hidden>
    <rect x="-20" y="10" width="1120" height="18" fill={bahan.logam} />
    <rect x="-20" y="10" width="1120" height="6" fill="rgba(255,255,255,0.65)" />
    <rect x="-20" y="24" width="1120" height="4" fill={bahan.logamGelap} />
    {kait.map((x) => (
      <path key={x} d={`M${x} 14 L${x} 40 C${x} 62 ${x + 26} 62 ${x + 26} 44`} fill="none" stroke={bahan.logamGelap} strokeWidth="8" strokeLinecap="round" />
    ))}
  </svg>
));
Gantungan.displayName = "Gantungan";

/** Pencetak label kecil, 260 × 170: stiker keluar dari celah depannya. */
export const Pencetak: React.FC = memo(() => (
  <svg width="300" height="190" viewBox="0 0 300 190" style={{ display: "block", overflow: "visible" }} aria-hidden>
    <ellipse cx="150" cy="186" rx="150" ry="10" fill="rgba(8,6,40,0.4)" />
    <path d="M22 60 Q22 34 48 34 L252 34 Q278 34 278 60 L286 164 Q286 182 268 182 L32 182 Q14 182 14 164 Z" fill={warna.mailer} />
    <path d="M238 34 L252 34 Q278 34 278 60 L286 164 Q286 182 268 182 L244 182 Z" fill={warna.mailerTua} />
    <path d="M40 34 Q150 -14 260 34 Z" fill={warna.kertas} />
    <rect x="46" y="112" width="188" height="16" rx="8" fill={warna.tinta} />
    <circle cx="252" cy="72" r="8" fill={warna.navyTerang} />
  </svg>
));
Pencetak.displayName = "Pencetak";

/** Papan rak dinding, tempat pencetak label. */
export const RakDinding: React.FC<{ lebar: number }> = memo(({ lebar }) => (
  <svg width={lebar} height="70" viewBox={`0 0 ${lebar} 70`} style={{ display: "block", overflow: "visible" }} aria-hidden>
    <rect x="0" y="0" width={lebar} height="18" rx="4" fill={warna.kertas} />
    <rect x="0" y="12" width={lebar} height="6" rx="3" fill={warna.mailerTua} />
    {[34, lebar - 52].map((x) => (
      <path key={x} d={`M${x} 18 L${x + 18} 18 L${x + 18} 56 Z`} fill={bahan.logamGelap} />
    ))}
  </svg>
));
RakDinding.displayName = "RakDinding";

/** Jendela website toko (bentuk umum, tanpa merek peramban), 660 × 560: yang tidak dimiliki toko di awal cerita. */
export const UKURAN_SITUS = { w: 660, h: 560 } as const;
export const Situs: React.FC<{ foto: React.ReactNode[] }> = memo(({ foto }) => (
  <div style={{ width: 660, height: 560, backgroundColor: warna.kertas, borderRadius: 14, overflow: "hidden", boxShadow: "0 40px 70px -30px rgba(8, 6, 40, 0.75)" }}>
    <div style={{ height: 76, backgroundColor: warna.mailerTua, display: "flex", alignItems: "center", gap: 12, padding: "0 22px" }}>
      {[0, 1, 2].map((i) => (
        <span key={i} style={{ width: 18, height: 18, borderRadius: 9, backgroundColor: tintaPudar(0.28) }} />
      ))}
      <span style={{ ...gayaBadan, flex: 1, marginLeft: 10, height: 48, borderRadius: 24, backgroundColor: warna.kertas, fontSize: 28, lineHeight: "46px", padding: "0 24px", color: tintaPudar(0.75) }}>website toko Anda</span>
    </div>
    <div style={{ height: 104, backgroundColor: warna.navyTerang, display: "flex", alignItems: "center", padding: "0 32px", ...gayaJudul, fontSize: 50, color: warna.kertas }}>Toko Anda</div>
    <div style={{ display: "flex", gap: 22, padding: "30px 32px" }}>
      {foto.map((f, i) => (
        <div key={i} style={{ flex: 1 }}>
          <div style={{ height: 214, borderRadius: 8, backgroundColor: warna.navyLembut, display: "flex", alignItems: "center", justifyContent: "center" }}>{f}</div>
          <div style={{ height: 18, width: "84%", borderRadius: 9, backgroundColor: warna.mailerTua, marginTop: 20 }} />
          <div style={{ height: 18, width: "54%", borderRadius: 9, backgroundColor: warna.navyTerang, marginTop: 14 }} />
        </div>
      ))}
    </div>
  </div>
));
Situs.displayName = "Situs";

/** Karung kiriman konveksi, 400 × 470. `gepeng` 0..1 = tertekan saat mendarat. */
export const Karung: React.FC<{ gepeng: number; judul: string; isi: string }> = ({ gepeng, judul, isi }) => (
  <svg width="400" height="470" viewBox="0 0 400 470" style={{ display: "block", overflow: "visible", transform: `scale(${1 + 0.1 * gepeng}, ${1 - 0.14 * gepeng})`, transformOrigin: "50% 100%" }} aria-hidden>
    <ellipse cx="200" cy="462" rx="200" ry="15" fill="rgba(8,6,40,0.5)" />
    <path d="M150 84 C70 120 8 220 14 350 C18 440 52 462 200 462 C348 462 382 440 386 350 C392 220 330 120 250 84 Z" fill={bahan.kardusTerang} />
    <path d="M250 84 C330 120 392 220 386 350 C382 440 348 462 250 462 C330 400 330 210 236 84 Z" fill={bahan.kardus} />
    <path d="M150 84 C120 50 118 26 136 8 Q200 34 264 8 C282 26 280 50 250 84 Z" fill={bahan.kardusTerang} />
    <rect x="138" y="70" width="124" height="28" rx="14" fill={bahan.lakban} />
    <path d="M70 200 Q200 240 330 200 M50 390 Q200 424 350 390" stroke={bahan.kardus} strokeWidth="6" fill="none" strokeLinecap="round" />
    <text x="200" y="306" textAnchor="middle" style={{ ...gayaJudul, fontSize: 70, letterSpacing: "0.01em" }} fill={bahan.tulisanKardus}>{judul}</text>
    <text x="200" y="358" textAnchor="middle" style={{ ...gayaSemiPadat, fontSize: 38 }} fill={bahan.tulisanKardus}>{isi}</text>
  </svg>
);
