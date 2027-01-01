/** Kerangka bersama episode 48–57 serial konten Reels: adegan yang menggeser, rakitan akhir, HP di panggung, dan benda kecilnya. */
import { AbsoluteFill, Audio, staticFile, useCurrentFrame } from "remotion";
import { detik, FPS, gayaBadan, gayaJudul, gayaSemiPadat, tintaPudar, warna } from "../../brand";
import { Kertas, Latar, LayarHP, SisipOutro } from "../../komponen";
import { bahan, Benda, kain, maju01, type WarnaKain } from "../../komponen/analogi";
import { BarisAjakan, cepat, DaftarEfek, type EfekSuara, halus, Judul } from "./bersama";

type Arah = "kanan" | "kiri" | "atas" | "bawah";
const KE: Record<Arah, [number, number]> = { kanan: [1300, 0], kiri: [-1300, 0], atas: [0, -2100], bawah: [0, 2100] };

/** Satu adegan: bergeser masuk pada `dari` dan keluar pada `sampai`. Adegan pertama memakai `dari={-1}`. */
export const Adegan: React.FC<{ t: number; dari: number; sampai?: number; masuk?: Arah; keluar?: Arah; children: React.ReactNode }> = ({ t, dari, sampai = 999, masuk = "kanan", keluar = "kiri", children }) => {
  if (t < dari || t > sampai + 0.42) return null;
  const m = 1 - maju01(t, dari, 0.45);
  const k = maju01(t, sampai, 0.4, cepat);
  const [mx, my] = KE[masuk];
  const [kx, ky] = KE[keluar];
  return <div style={{ position: "absolute", inset: 0, transform: `translate(${mx * m + kx * k}px, ${my * m + ky * k}px)` }}>{children}</div>;
};

export type BarisJudul = [dari: number, sampai: number, baris: string[], ukuran?: number, stabilo?: string];

/** Rakitan satu episode: latar, panggung yang menjauh di ajakan, judul, narasi, efek, outro. */
export const RakitReels: React.FC<{ akhir: number; narasi: string; judul: BarisJudul[]; ajakan: number; mundur: number; efek: EfekSuara[]; getar?: (t: number) => number; children: (t: number) => React.ReactNode }> = ({ akhir, narasi, judul, ajakan, mundur, efek, getar, children }) => {
  const t = useCurrentFrame() / FPS;
  const jauh = maju01(t, mundur, 1.7, halus);
  return (
    <Latar varian="navy">
      <AbsoluteFill style={{ transform: `translateY(${getar ? getar(t) : 0}px) scale(${1 - 0.04 * jauh})`, transformOrigin: "510px 1100px" }}>{children(t)}</AbsoluteFill>
      {judul.map(([dari, sampai, baris, ukuran, stabilo], i) => <Judul key={i} t={t} dari={dari} sampai={sampai} baris={baris} ukuran={Math.min(ukuran ?? 104, Math.floor(900 / (0.6 * Math.max(...baris.map((b) => b.length)))))} stabilo={stabilo} />)}
      <BarisAjakan t={t} pada={ajakan} />
      <Audio src={staticFile(`suara/konten/${narasi}-narasi-laras.mp3`)} />
      <DaftarEfek daftar={efek} />
      <SisipOutro setelah={detik(akhir)} />
    </Latar>
  );
};

/** HP di panggung; pojok kiri atasnya di (`x`, `y`). Isi layar memakai koordinat asli 660 × 1360. */
export const HpDi: React.FC<{ x: number; y: number; s?: number; z?: number; jam?: string; r?: number; children: React.ReactNode }> = ({ x, y, s = 0.8, z, jam = "09.41", r = 0, children }) => (
  <Benda p={{ x, y, s, r }} z={z} w={660} h={1360} asal="0 0"><LayarHP jam={jam} latarLayar={warna.mailer}>{children}</LayarHP></Benda>
);

/** Isian di layar HP: label kecil di atas, kotak berbingkai di bawahnya. */
export const Isian: React.FC<{ label: string; isi: React.ReactNode; aktif?: boolean; tinggi?: number; style?: React.CSSProperties }> = ({ label, isi, aktif, tinggi = 104, style }) => (
  <div style={style}>
    <div style={{ ...gayaSemiPadat, fontSize: 36, color: tintaPudar(0.7), margin: "0 0 10px" }}>{label}</div>
    <div style={{ ...gayaSemiPadat, fontWeight: 700, height: tinggi, boxSizing: "border-box", borderRadius: 14, border: `5px solid ${aktif ? warna.navy : warna.mailerTua}`, backgroundColor: warna.kertas, display: "flex", alignItems: "center", gap: 16, padding: "0 24px", fontSize: 48, color: warna.tinta, whiteSpace: "nowrap" }}>{isi}</div>
  </div>
);

/** Ketikan: potongan `teks` sesuai kemajuan, dengan kursor berkedip selama mengetik. */
export const ketik = (t: number, mulai: number, lama: number, teks: string) => teks.slice(0, Math.round(maju01(t, mulai, lama, (n) => n) * teks.length)) + (t > mulai - 0.3 && t < mulai + lama + 0.3 && Math.floor(t * 5) % 2 ? "|" : "");

/** Pita kado, 120 × 90. */
export const Pita: React.FC<{ w?: number; isi?: string; gelap?: string }> = ({ w = 120, isi = warna.stabilo, gelap = "#C9B000" }) => (
  <svg width={w} height={w * 0.75} viewBox="0 0 120 90" style={{ display: "block", overflow: "visible" }} aria-hidden>
    <path d="M56 42 L30 88 L46 80 L58 90 L62 48 Z M64 42 L90 88 L74 80 L62 90 L58 48 Z" fill={gelap} />
    <path d="M60 36 C40 4 6 0 6 22 C2 54 30 58 60 40 C90 58 118 54 114 22 C114 0 80 4 60 36 Z" fill={isi} stroke={gelap} strokeWidth="4" strokeLinejoin="round" />
    <path d="M52 36 Q30 22 18 28 M68 36 Q90 22 102 28" fill="none" stroke={gelap} strokeWidth="4" strokeLinecap="round" />
    <rect x="48" y="26" width="24" height="26" rx="9" fill={isi} stroke={gelap} strokeWidth="4" />
  </svg>
);

/** Sepasang mata benda hidup. */
const Mata: React.FC<{ x: number; y: number; jarak: number; r: number; lirik?: number; kedip?: number; warnaMata?: string }> = ({ x, y, jarak, r, lirik = 0, kedip = 0, warnaMata = warna.tinta }) => (
  <g>{[-1, 1].map((a) => <g key={a}><ellipse cx={x + a * jarak} cy={y} rx={r} ry={r * (1 - kedip) + 0.6} fill={warna.kertas} stroke={warnaMata} strokeWidth={r * 0.22} /><circle cx={x + a * jarak + lirik * r * 0.42} cy={y} r={r * 0.5 * (1 - kedip)} fill={warnaMata} /></g>)}</g>
);

const kakiDi = (jalan: number, a: number) => [Math.sin(jalan + (a > 0 ? Math.PI : 0)) * 20, Math.max(0, Math.cos(jalan + (a > 0 ? Math.PI : 0))) * 16] as const;

/** Gamis berkaki, 300 × 360 (telapak di dasar). `jalan` = sudut langkah (radian); diam bila tidak berubah. */
export const GamisJalan: React.FC<{ jalan: number; warnaKain: WarnaKain; lirik?: number; t?: number }> = ({ jalan, warnaKain, lirik = 0.8, t = 0 }) => {
  const k = kain[warnaKain];
  return (
    <svg width="300" height="360" viewBox="0 0 300 360" style={{ display: "block", overflow: "visible" }} aria-hidden>
      {[-1, 1].map((a) => { const [dx, naik] = kakiDi(jalan, a); return <g key={a}><path d={`M${150 + a * 30} 300 L${150 + a * 30 + dx} ${344 - naik}`} stroke={bahan.kulit} strokeWidth="16" strokeLinecap="round" /><path d={`M${134 + a * 30 + dx} ${356 - naik} q0 -18 20 -18 q26 0 30 18 Z`} fill={warna.navyGelap} /></g>; })}
      <g transform={`rotate(${Math.sin(jalan) * 3} 150 310)`}>
        <path d="M112 44 Q150 66 188 44 L214 58 L246 160 L216 172 L198 120 L226 300 Q150 318 74 300 L102 120 L84 172 L54 160 L86 58 Z" fill={k.utama} />
        <path d="M112 44 Q150 66 188 44 L180 62 Q150 78 120 62 Z" fill={k.terang} />
        <path d="M118 190 Q112 250 102 302 M182 190 Q188 250 198 302" fill="none" stroke={k.gelap} strokeWidth="4" opacity="0.55" />
        <path d="M102 172 Q150 186 198 172" fill="none" stroke={k.gelap} strokeWidth="6" />
        <Mata x={150} y={112} jarak={20} r={13} lirik={lirik} kedip={Math.max(0, 1 - Math.abs((t % 3.1) - 2.2) / 0.08)} />
        <path d="M138 138 Q150 148 162 138" fill="none" stroke={warna.tinta} strokeWidth="4" strokeLinecap="round" />
      </g>
    </svg>
  );
};

/** Khimar kecil berpita dan berkaki, 150 × 150 (telapak di dasar). Warnanya Black. */
export const KhimarKecil: React.FC<{ jalan?: number; lirik?: number; sedih?: boolean; t?: number }> = ({ jalan = 0, lirik = 0.8, sedih, t = 0 }) => (
  <svg width="150" height="150" viewBox="0 0 150 150" style={{ display: "block", overflow: "visible" }} aria-hidden>
    {[-1, 1].map((a) => { const [dx, naik] = kakiDi(jalan, a); return <path key={a} d={`M${62 + a * 20 + dx * 0.6} ${148 - naik} q0 -14 14 -14 q18 0 20 14 Z`} fill={warna.stabilo} />; })}
    <g transform={`rotate(${Math.sin(jalan) * 5} 75 134)`}>
      <path d="M75 20 C44 20 34 48 32 74 C30 100 20 116 12 130 Q75 148 138 130 C130 116 120 100 118 74 C116 48 106 20 75 20 Z" fill="#54535E" stroke={warna.kertas} strokeWidth="4" />
      <path d="M32 74 Q75 100 118 74 M24 112 Q75 130 126 112" fill="none" stroke={kain.hitam.utama} strokeWidth="5" />
      <ellipse cx="75" cy="62" rx="31" ry="27" fill={bahan.kulit} />
      <Mata x={75} y={60} jarak={12} r={8.5} lirik={lirik} kedip={Math.max(0, 1 - Math.abs((t % 2.6) - 1.7) / 0.08)} />
      <path d={sedih ? "M66 80 Q75 73 84 80" : "M66 76 Q75 85 84 76"} fill="none" stroke="#9C4A3C" strokeWidth="4" strokeLinecap="round" />
      <g transform="translate(40 -14)"><Pita w={70} /></g>
    </g>
  </svg>
);

/** Kertas pesanan kecil: nama di atas, baris di bawahnya. */
export const KertasPesanan: React.FC<{ nama: string; isi: string; w?: number; ukuran?: number; children?: React.ReactNode }> = ({ nama, isi, w = 400, ukuran = 44, children }) => (
  <Kertas style={{ position: "relative", width: w, boxSizing: "border-box", padding: "18px 26px 20px", borderLeft: `12px solid ${warna.navyTerang}`, whiteSpace: "nowrap" }}>
    <div style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: ukuran, lineHeight: 1.2, color: warna.tinta }}>{nama}</div>
    <div style={{ ...gayaBadan, fontWeight: 600, fontSize: ukuran * 0.86, lineHeight: 1.25, color: warna.navy }}>{isi}</div>
    {children}
  </Kertas>
);

/** Pelat angka besar di panggung (bulat, stabilo). */
export const BulatTanya: React.FC<{ s?: number; children: React.ReactNode }> = ({ s = 90, children }) => (
  <div style={{ ...gayaJudul, width: s, height: s, borderRadius: s, display: "flex", alignItems: "center", justifyContent: "center", fontSize: s * 0.62, color: warna.tinta, backgroundColor: warna.stabilo, boxShadow: "0 14px 24px -10px rgba(8,6,40,0.8)" }}>{children}</div>
);

/** Gumpalan debu/asap melebar lalu hilang; `u` 0..1. */
export const Debu: React.FC<{ x: number; y: number; u: number; besar?: number }> = ({ x, y, u, besar = 1 }) =>
  u <= 0 || u >= 1 ? null : <>{[-1, 0, 1].map((a) => <div key={a} style={{ position: "absolute", left: x + a * 50 * u * besar - 30, top: y - 20 * u - 30 - (a ? 0 : 16), width: 60 * besar * (0.4 + u), height: 60 * besar * (0.4 + u), borderRadius: 99, backgroundColor: warna.mailerTua, opacity: 0.7 * (1 - u) }} />)}</>;

/** Toko/rumah kertas kecil, 240 × 230 (dasar di bawah). `tegak` 0..1 = berdiri seperti buku pop-up. */
export const TokoKertas: React.FC<{ nama?: string; warnaAtap?: string; tegak?: number; rumah?: boolean; nyala?: boolean }> = ({ nama, warnaAtap = warna.navyTerang, tegak = 1, rumah, nyala }) => (
  <div style={{ position: "relative", width: 240, height: 230, transform: `scaleY(${tegak})`, transformOrigin: "50% 100%" }}>
    <svg width="240" height="230" viewBox="0 0 240 230" style={{ position: "absolute", inset: 0, overflow: "visible" }} aria-hidden>
      <rect x="22" y="70" width="196" height="160" fill={warna.kertas} />
      <rect x="22" y="70" width="30" height="160" fill={warna.mailerTua} opacity="0.7" />
      <rect x="130" y="130" width="62" height="100" rx="4" fill={warna.navyGelap} /><circle cx="180" cy="184" r="5" fill={warna.stabilo} />
      <rect x="64" y="140" width="52" height="48" rx="4" fill={nyala ? warna.stabilo : warna.navyLembut} stroke={warna.navyTerang} strokeWidth="4" />
      {rumah ? <path d="M0 82 L120 -12 L240 82 Z" fill={warnaAtap} /> : <><path d="M30 20 L210 20 L236 84 L4 84 Z" fill={warnaAtap} />{[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M${4 + i * 38.7} 84 h38.7 v14 a19.3 19.3 0 0 1 -38.7 0 Z`} fill={i % 2 ? warna.kertas : warnaAtap} stroke={warnaAtap} strokeWidth="2" />)}</>}
    </svg>
    {nama ? <div style={{ ...gayaSemiPadat, fontWeight: 700, position: "absolute", left: -40, right: -40, top: rumah ? -70 : -34, textAlign: "center" }}><span style={{ fontSize: 32, padding: "4px 14px 6px", borderRadius: 8, whiteSpace: "nowrap", backgroundColor: nyala ? warna.stabilo : warna.kertas, color: warna.tinta, boxShadow: "0 8px 16px -6px rgba(8,6,40,0.7)" }}>{nama}</span></div> : null}
  </div>
);
