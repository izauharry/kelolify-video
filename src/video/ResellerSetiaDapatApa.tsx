/**
 * R30 · Reseller setia, dapat apa? — naskah: `naskah/R30-reseller-setia-dapat-apa.md`. Episode 30 serial "Sehari Jadi
 * Admin PO". Satu jam `t` (detik) mengikuti kata di narasi jadi. Kejutannya: toples poin yang penuh terbuka, koinnya
 * menyembur, dan khimar berpita melompat keluar lalu masuk ke Keep.
 */
import { memo } from "react";
import { AbsoluteFill, Audio, random, staticFile, useCurrentFrame } from "remotion";
import { detik, FPS, gayaJudul, gayaSemiPadat, tintaPudar, warna } from "../brand";
import { durasiDenganOutro, Latar, LayarHP, SisipOutro } from "../komponen";
import { bahan, Benda, Cap, Hijab, Kalender, kain, LenganPegang, lintasan, maju01, Orang, taruh, TitikKlik, type WarnaKain } from "../komponen/analogi";
import { MERAH, Plakat } from "./reels/benda";
import { BarisAjakan, cepat, DaftarEfek, type EfekSuara, halus, Judul, KepalaToko, rp, SariPanggung, sentakan, TombolHP } from "./reels/bersama";

/** Akhir isi: narasi `R30-reseller-setia-dapat-apa-narasi-laras.mp3` selesai di 40,0 dtk. */
const A = { akhir: 40.5 } as const;
const DURASI_ISI = detik(A.akhir);
export const DURASI_RESELLER_SETIA = durasiDenganOutro(DURASI_ISI);

// ───────────────────────── Data (fiktif) ─────────────────────────

/** Dua tagihan Butik Aisyah; tiap Rp100.000 = 10 poin. */
const TAGIHAN = [1500000, 1000000] as const;
const POIN = TAGIHAN.map((n) => (n / 100000) * 10);
const TOTAL_POIN = POIN[0] + POIN[1];
const KOIN = TOTAL_POIN / 10;
const HADIAH: WarnaKain = "mocca";
const MEJA_Y = 1300;
const angka = (n: number) => n.toLocaleString("id-ID");

// ───────────────────────── Benda ─────────────────────────

/** Koin poin: satu koin = 10 poin. */
const Poin = memo<{ s?: number }>(({ s = 58 }) => (
  <svg width={s} height={s} viewBox="0 0 62 62" style={{ display: "block", overflow: "visible" }} aria-hidden>
    <circle cx="31" cy="34" r="28" fill="#B59A00" />
    <circle cx="31" cy="30" r="28" fill={warna.stabilo} />
    <circle cx="31" cy="30" r="21" fill="none" stroke="#C9B000" strokeWidth="4" />
    <text x="31" y="39" textAnchor="middle" fontFamily="Inter" fontWeight="800" fontSize="24" fill="#5F5100">10</text>
  </svg>
));
Poin.displayName = "Poin";

/** Letak koin ke-`i` di dalam toples 320 × 400. */
const letakKoin = (i: number) => ({ x: 26 + (i % 5) * 52 + (Math.floor(i / 5) % 2) * 6, y: 326 - Math.floor(i / 5) * 57 });
/** Toples kaca 320 × 400. `tutup` 1 = tutupnya terpasang. */
const Toples: React.FC<{ isi: number; nama: string; tutup?: number; ukuranNama?: number }> = ({ isi, nama, tutup = 1, ukuranNama = 42 }) => (
  <div style={{ position: "relative", width: 320, height: 400 }}>
    <div style={{ position: "absolute", left: 6, top: 384, width: 308, height: 28, borderRadius: "50%", backgroundColor: "rgba(8,6,40,0.5)" }} />
    <div style={{ position: "absolute", left: 6, top: 52, width: 308, height: 346, boxSizing: "border-box", borderRadius: "56px 56px 40px 40px", backgroundColor: "rgba(214,218,232,0.24)", border: "6px solid rgba(255,255,255,0.75)" }} />
    {Array.from({ length: isi }, (_, i) => { const p = letakKoin(i); return <div key={i} style={{ position: "absolute", left: p.x, top: p.y }}><Poin /></div>; })}
    <div style={{ position: "absolute", left: 30, top: 100, width: 22, height: 220, borderRadius: 11, backgroundColor: "rgba(255,255,255,0.4)" }} />
    <div style={{ ...gayaSemiPadat, fontWeight: 700, position: "absolute", left: 24, top: 200, width: 272, height: 82, borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center", fontSize: ukuranNama, whiteSpace: "nowrap", color: warna.tinta, backgroundColor: warna.kertas, boxShadow: "0 8px 16px -6px rgba(8,6,40,0.6)" }}>{nama}</div>
    {tutup > 0 ? <div style={{ position: "absolute", left: 34, top: 14, width: 252, height: 48, borderRadius: 12, backgroundColor: warna.navyTerang, borderBottom: "10px solid #574FCB", boxSizing: "border-box" }} /> : null}
  </div>
);

/** Khimar terlipat berpita, 150 × 118. */
const Kado = memo(() => (
  <div style={{ position: "relative", width: 150, height: 118 }}>
    <Hijab warnaKain={HADIAH} />
    <svg width="150" height="118" viewBox="0 0 150 118" style={{ position: "absolute", inset: 0, overflow: "visible" }} aria-hidden>
      <rect x="66" y="6" width="18" height="106" fill={warna.stabilo} />
      <path d="M75 12 C40 -34 14 -8 75 12 C136 -8 110 -34 75 12 Z" fill={warna.stabilo} stroke="#C9B000" strokeWidth="4" strokeLinejoin="round" />
      <circle cx="75" cy="12" r="10" fill="#C9B000" />
    </svg>
  </div>
));
Kado.displayName = "Kado";

/** Kotak hadiah yang belum tahu untuk siapa, 190 × 170. */
const Kotak = memo(() => (
  <svg width="190" height="170" viewBox="0 0 190 170" style={{ display: "block", overflow: "visible" }} aria-hidden>
    <rect x="12" y="52" width="166" height="116" rx="8" fill={warna.kertas} />
    <rect x="2" y="34" width="186" height="34" rx="8" fill={warna.mailer} />
    <rect x="82" y="34" width="26" height="134" fill={warna.navyTerang} />
    <path d="M95 34 C50 -26 14 10 95 34 C176 10 140 -26 95 34 Z" fill={warna.navyTerang} stroke="#574FCB" strokeWidth="5" strokeLinejoin="round" />
  </svg>
));
Kotak.displayName = "Kotak";

/** Tas belanja 130 × 164. */
const Tas = memo<{ i: number }>(({ i }) => {
  const k = kain[(["olive", "dusty", "krem", "sage", "mocca", "navy"] as const)[i % 6]];
  return (
    <svg width="130" height="164" viewBox="0 0 130 164" style={{ display: "block", overflow: "visible" }} aria-hidden>
      <path d="M40 48 C40 -4 90 -4 90 48" fill="none" stroke={k.gelap} strokeWidth="8" />
      <path d="M8 40 L122 40 L128 162 L2 162 Z" fill={k.utama} />
      <path d="M96 40 L122 40 L128 162 L98 162 Z" fill={k.gelap} opacity="0.5" />
      <rect x="30" y="82" width="58" height="40" rx="6" fill={warna.kertas} opacity="0.85" />
    </svg>
  );
});
Tas.displayName = "Tas";
/** Tumpukan tas di meja: enam di bawah, sisanya di atasnya. */
const letakTas = (i: number) => (i < 5 ? { x: 330 + i * 124, y: MEJA_Y - 158 } : i < 8 ? { x: 392 + (i - 5) * 180, y: MEJA_Y - 300 } : { x: 480, y: MEJA_Y - 440 });

/** Lengan Sari terulur dengan telapak kosong, 460 × 120. */
const TelapakKosong: React.FC = () => (
  <svg width="460" height="120" viewBox="0 0 460 120" style={{ display: "block", overflow: "visible" }} aria-hidden>
    <path d="M-120 40 L270 34 L270 100 L-120 118 Z" fill={warna.navyTerang} />
    <path d="M-120 100 L270 84 L270 100 L-120 118 Z" fill="#574FCB" />
    <path d="M262 44 L326 40 Q352 40 372 52 L436 56 Q454 60 452 72 Q448 82 430 82 L380 88 Q350 100 316 98 L262 94 Z" fill={bahan.kulit} />
    <path d="M322 44 Q330 14 348 16 Q362 22 354 44 Z" fill={bahan.kulit} />
    <path d="M376 66 L440 68" stroke={bahan.kulitGelap} strokeWidth="4" strokeLinecap="round" />
  </svg>
);

const Meja: React.FC = () => <div style={{ position: "absolute", left: -500, width: 2100, top: MEJA_Y, height: 900, backgroundColor: "#120E4A" }}><div style={{ height: 12, backgroundColor: warna.navyTerang }} /><div style={{ height: 32, backgroundColor: "#1D1870" }} /></div>;

// ───────────────────────── Hook dan awal: belanja tiap bulan ─────────────────────────

const Bulanan: React.FC<{ t: number }> = ({ t }) => {
  if (t > 9.5) return null;
  const pergi = maju01(t, 8.9, 0.4, cepat);
  const hook = t < 2.75;
  const tasPergi = maju01(t, 2.4, 0.35, cepat);
  const ulur = maju01(t, 0.95, 0.35) * (1 - maju01(t, 2.35, 0.3, cepat));
  const banyak = hook ? 9 : [3.55, 3.75, 3.95, 4.25, 4.4, 4.55, 4.85, 5.0, 5.15].filter((d) => t > d).length;
  const bulan = t < 4.0 ? 0 : t < 4.6 ? 1 : 2;
  const sobek = t < 3.6 ? 0 : t < 4.0 ? maju01(t, 3.6, 0.38) : t < 4.6 ? maju01(t, 4.2, 0.38) : 0;
  const nama = ["Okt", "Nov", "Des", "Des"];
  const sari = maju01(t, 5.45, 0.4);
  return (
    <div style={{ position: "absolute", inset: 0, transform: `translateX(${-1300 * pergi}px)` }}>
      {t > 7.2 ? (["mocca", "sage"] as const).map((k, i) => (
        <Benda key={k} z={1} p={{ x: 330 + i * 400, y: 640 + 420 * (1 - taruh(t, 7.3 + i * 0.25, 0.4)), s: 1.05 }} w={220} h={250}><Orang warnaKain={k} baju={i ? "dusty" : "krem"} badan={500} /></Benda>
      )) : null}
      <Benda z={2} p={{ x: 540, y: 770 + Math.sin(t * 2) * 3, s: 1.3 }} w={220} h={250}><Orang warnaKain="olive" baju="krem" badan={400} kesal={hook && t > 1.45} /></Benda>
      <SariPanggung t={t} p={{ x: hook ? 60 - 500 * maju01(t, 2.4, 0.35, cepat) : 60 - 500 * (1 - sari), y: 930, s: 1.2 }} raut={hook ? (t > 1.3 ? "lelah" : "biasa") : t < 7.3 ? "senang" : "kaget"} lirik={hook ? 1 : t < 7.3 ? 1 : Math.sin(t * 7)} />
      {ulur > 0 ? <Benda z={6} p={{ x: 90 - 420 * (1 - ulur), y: 1120, r: -4 }} w={460} h={120} asal="0 50%"><TelapakKosong /></Benda> : null}
      <div style={{ position: "absolute", inset: 0, zIndex: 3 }}><Meja /></div>
      {Array.from({ length: banyak }, (_, i) => {
        const q = letakTas(i);
        const d = [3.55, 3.75, 3.95, 4.25, 4.4, 4.55, 4.85, 5.0, 5.15][i];
        const jatuh = hook ? 1 : maju01(t, d, 0.28);
        return <Benda key={i} z={i < 5 ? 5 : 4} p={{ x: q.x + (hook ? 900 * tasPergi : 700 * (1 - jatuh)), y: q.y, r: (random(`t${i}`) - 0.5) * 7 }} w={130} h={164}><Tas i={i} /></Benda>;
      })}
      {!hook && t < 5.75 ? <Benda z={7} p={{ x: 105, y: 600, s: 1.35 * taruh(t, 2.95, 0.35) * (1 - maju01(t, 5.35, 0.25, cepat)) }} w={190} h={210}><Kalender kepala="BELANJA" kini={{ hari: nama[bulan] }} berikut={{ hari: nama[bulan + 1] }} sobek={sobek} /></Benda> : null}
      {t > 6.1 ? <Benda z={8} p={{ x: 100, y: 1140 + 190 * (1 - taruh(t, 6.35, 0.4)), s: 1, r: t > 7.3 ? Math.sin(t * 9) * 5 : 0 }} w={190} h={170}><Kotak /></Benda> : null}
      {t > 7.2 ? [360, 610, 820].map((x, i) => <Benda key={x} z={9} p={{ x, y: i === 1 ? 640 : 540, s: taruh(t, 7.85 + i * 0.12, 0.3), r: (i - 1) * 10 }} w={90} h={110}><div style={{ ...gayaJudul, fontSize: 110, lineHeight: 1, color: warna.stabilo, textAlign: "center" }}>?</div></Benda>) : null}
    </div>
  );
};

// ───────────────────────── Masalah: dijumlahkan di buku ─────────────────────────

const TULIS: readonly { teks: string; y: number; pada: number; coret?: number; tebal?: boolean; x?: number }[] = [
  { teks: "Butik Aisyah", y: 44, pada: 11.7, tebal: true },
  { teks: angka(TAGIHAN[0]), y: 112, pada: 11.95, x: 60 },
  { teks: angka(TAGIHAN[1]), y: 172, pada: 12.25, x: 60 },
  { teks: `= ${angka(2050000)}`, y: 238, pada: 12.65, coret: 13.0 },
  { teks: `= ${angka(2300000)}`, y: 298, pada: 13.15, coret: 14.95 },
  { teks: "Rumah Sekar", y: 384, pada: 13.4, tebal: true },
  { teks: angka(800000), y: 452, pada: 13.65, x: 60 },
  { teks: angka(650000), y: 512, pada: 13.9, x: 60 },
  { teks: `= ${angka(1540000)}`, y: 578, pada: 14.3, coret: 15.2 },
];
const Lembar = memo<{ n: number }>(({ n }) => (
  <div style={{ width: 300, height: 180, boxSizing: "border-box", padding: "18px 24px", borderRadius: 4, backgroundColor: warna.kertas, boxShadow: "0 12px 22px -10px rgba(8,6,40,0.75)", color: warna.tinta }}>
    <div style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 32, color: tintaPudar(0.7) }}>Tagihan</div>
    <div style={{ ...gayaJudul, fontSize: 44, lineHeight: 1.3, whiteSpace: "nowrap", color: warna.navy }}>{rp(n)}</div>
    <div style={{ height: 10, width: 170, borderRadius: 5, marginTop: 14, backgroundColor: warna.mailerTua }} />
  </div>
));
Lembar.displayName = "Lembar";
const Buku: React.FC<{ t: number }> = ({ t }) => {
  if (t < 8.9 || t > 17.2) return null;
  const m = maju01(t, 9.05, 0.4);
  const tutup = maju01(t, 16.15, 0.35, cepat);
  const pergi = maju01(t, 16.4, 0.4, cepat);
  const nominal = [TAGIHAN[0], TAGIHAN[1], 800000, 650000];
  return (
    <div style={{ position: "absolute", inset: 0, transform: `translateX(${1300 * (1 - m)}px)` }}>
      <SariPanggung t={t} p={{ x: 70, y: 780 + 620 * maju01(t, 16.3, 0.4, cepat), s: 1.2 }} raut={t < 12.6 ? "biasa" : t < 14.9 ? "lelah" : "kaget"} lirik={1} lirikY={t < 12 ? 1 : 0} tepuk={taruh(t, 15.05, 0.35) * (1 - maju01(t, 16.1, 0.25))} />
      <Benda z={3} p={{ x: 420 + 1000 * pergi, y: 520, r: 1.5 + 14 * pergi }} w={540} h={690} asal="0 50%">
        <div style={{ position: "relative", width: 540, height: 690, borderRadius: "6px 18px 18px 6px", backgroundColor: "#FFFDF5", borderLeft: `26px solid ${warna.navyTerang}`, boxSizing: "border-box", overflow: "hidden", boxShadow: "0 34px 60px -20px rgba(8,6,40,0.9)", transform: `scaleX(${1 - 0.9 * tutup})`, transformOrigin: "0 50%" }}>
          {Array.from({ length: 11 }, (_, i) => <div key={i} style={{ position: "absolute", left: 0, right: 0, top: 96 + i * 58, height: 3, backgroundColor: warna.mailer }} />)}
          {TULIS.map((b) => {
            const p = maju01(t, b.pada, 0.22, (n) => n);
            const c = b.coret ? maju01(t, b.coret, 0.18) : 0;
            return p > 0 ? <div key={b.y} style={{ ...gayaSemiPadat, fontWeight: b.tebal ? 800 : 600, position: "absolute", left: 34 + (b.x ?? 0), top: b.y, fontSize: b.tebal ? 48 : 46, lineHeight: 1.1, whiteSpace: "nowrap", color: c > 0 ? MERAH : b.tebal ? warna.navy : warna.tinta, fontVariantNumeric: "tabular-nums" }}>{b.teks.slice(0, Math.ceil(b.teks.length * p))}{c > 0 ? <div style={{ position: "absolute", left: -10, top: "46%", height: 9, borderRadius: 5, width: `calc(${100 * c}% + ${20 * c}px)`, backgroundColor: MERAH, transform: "rotate(-3deg)" }} /> : null}</div> : null;
          })}
        </div>
      </Benda>
      <div style={{ position: "absolute", inset: 0, zIndex: 4 }}><Meja /></div>
      {Array.from({ length: 8 }, (_, i) => {
        const d = 9.75 + i * 0.2;
        if (t < d) return null;
        const p = lintasan(t, [[d, { x: 1150, y: 1000, r: 40 }], [d + 0.3, { x: 70 + (i % 4) * 178 + random(`l${i}`) * 26, y: 1214 - Math.floor(i / 4) * 46, r: (random(`lr${i}`) - 0.5) * 16 }, 60]]);
        return <Benda key={i} z={6} p={{ ...p, y: p.y + 700 * pergi }} w={300} h={180}><Lembar n={nominal[i % 4]} /></Benda>;
      })}
    </div>
  );
};

// ───────────────────────── Caranya: aturan dibuat sekali, koinnya masuk sendiri, lalu ditukar ─────────────────────────

const TOPLES = { x: 120, y: 906 } as const;
const LUNAS = [24.05, 24.5] as const;
const TUKAR = 30.75;
const LETUP = 30.95;
/** Koin ke-`i` berangkat dan tiba di toples. */
const berangkat = (i: number) => (i < POIN[0] / 10 ? 24.55 + i * 0.05 : 25.4 + (i - POIN[0] / 10) * 0.05);

const Kartu: React.FC<{ t: number; k: 0 | 1 }> = ({ t, k }) => {
  const plus = taruh(t, LUNAS[k] + 0.3, 0.3);
  return (
    <div style={{ position: "relative", width: 435, height: 270, boxSizing: "border-box", padding: "24px 30px", borderRadius: 6, backgroundColor: warna.kertas, boxShadow: "0 26px 44px -18px rgba(8,6,40,0.85)", color: warna.tinta }}>
      <div style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 38 }}>Tagihan {k + 1}</div>
      <div style={{ ...gayaJudul, fontSize: 55, lineHeight: 1.35, whiteSpace: "nowrap", color: warna.navy }}>{rp(TAGIHAN[k])}</div>
      <div style={{ position: "absolute", left: 28, top: 166 }}><Cap p={maju01(t, LUNAS[k] - 0.15, 0.18, cepat)} ukuran={52} miring={-6}>Lunas</Cap></div>
      <div style={{ ...gayaJudul, position: "absolute", right: 18, bottom: 22, padding: "4px 18px 10px", borderRadius: 14, fontSize: 60, lineHeight: 1.1, backgroundColor: warna.stabilo, transform: `scale(${plus})` }}>+{POIN[k]}</div>
    </div>
  );
};

const Program: React.FC<{ t: number }> = ({ t }) => {
  if (t < 16.7 || t > 35.3) return null;
  const pergi = maju01(t, 34.6, 0.4, cepat);
  const papan = lintasan(t, [[17.2, { x: 1150, y: 520, r: 8 }], [17.7, { x: 60, y: 520, r: 0 }], [23.15, { x: 60, y: 520 }], [23.5, { x: -1000, y: 520, r: -6 }]]);
  const kartu = (k: 0 | 1) => lintasan(t, [[23.35 + k * 0.12, { x: 60 + k * 465, y: 520, r: 0, o: 0, s: 0.8 }], [23.7 + k * 0.12, { x: 60 + k * 465, y: 520, o: 1, s: 1 }], [28.95, { x: 60 + k * 465, y: 520 }], [29.3, { x: 60 + k * 465 - 1100, y: 520 }]]);
  const topel = lintasan(t, [[18.55, { x: TOPLES.x + 40, y: 1500, r: 0, s: 0.7 }], [18.95, { ...TOPLES, x: TOPLES.x }, 220]]);
  const bongkah = Array.from({ length: KOIN }, (_, i) => i).filter((i) => t > berangkat(i) + 0.45).length;
  const penuh = t > 29.4 && t < LETUP;
  const getar = penuh ? Math.sin(t * 46) * (2 + 9 * maju01(t, 29.9, 0.9)) : 0;
  const hp = lintasan(t, [[26.1, { x: 1120, y: 850, r: 8 }], [26.6, { x: 552, y: 838, r: 0 }]]);
  const poinHP = t > TUKAR ? TOTAL_POIN * (1 - maju01(t, TUKAR + 0.1, 0.5)) : POIN[0] * maju01(t, 27.0, 0.45) + POIN[1] * maju01(t, 27.65, 0.45);
  const lonjak = 1 + 0.14 * Math.sin(maju01(t, 28.1, 0.45) * Math.PI);
  const rak = taruh(t, 31.95, 0.4);
  const kado = lintasan(t, [[LETUP, { x: 205, y: 1040, s: 0.7 }], [LETUP + 0.5, { x: 410, y: 690, s: 2.3, r: -8 }], [32.35, { x: 410, y: 676, s: 2.3, r: 6 }], [33.1, { x: 118, y: 644, s: 1.12, r: 0 }, 60]]);
  return (
    <div style={{ position: "absolute", inset: 0, transform: `translateY(${1500 * pergi}px)` }}>
      <div style={{ position: "absolute", inset: 0, zIndex: 1 }}><Meja /></div>
      {t < 26.9 ? <div style={{ position: "absolute", inset: 0, clipPath: `inset(0 0 ${1920 - MEJA_Y}px 0)` }}><SariPanggung t={t} p={{ x: 560 + 560 * maju01(t, 26.0, 0.4, cepat), y: 900 + 500 * (1 - maju01(t, 16.8, 0.45)), s: 1.25 }} raut="senang" lirik={t > 24.5 ? -1 : 0} lirikY={t > 17.4 && t < 24.4 ? -1.2 : 0} /></div> : null}
      {/* papan aturan */}
      {t < 23.6 ? (
        <Benda z={4} p={papan} w={900} h={340}>
          <div style={{ width: 900, height: 340, borderRadius: 18, overflow: "hidden", backgroundColor: warna.kertas, boxShadow: "0 30px 54px -18px rgba(8,6,40,0.9)" }}>
            <div style={{ ...gayaJudul, height: 100, display: "flex", alignItems: "center", padding: "0 38px", fontSize: 52, color: warna.kertas, backgroundColor: warna.navy }}>Program Poin</div>
            <div style={{ height: 240, display: "flex", alignItems: "center", justifyContent: "center", gap: 34 }}>
              <div style={{ textAlign: "center" }}><div style={{ ...gayaSemiPadat, fontSize: 42, color: tintaPudar(0.75) }}>Tiap belanja</div>{t < 20.4 ? <div style={{ width: 400, height: 96, boxSizing: "border-box", borderRadius: 14, border: `6px dashed ${warna.mailerTua}` }} /> : <div style={{ ...gayaJudul, fontSize: 80, lineHeight: 1.2, color: warna.navy, transform: `scale(${taruh(t, 20.4, 0.35)})` }}>Rp100.000</div>}</div>
              <div style={{ ...gayaJudul, fontSize: 80, color: warna.tinta, transform: `scale(${1 + 0.3 * Math.sin(maju01(t, 21.7, 0.35) * Math.PI)})` }}>=</div>
              <div style={{ textAlign: "center", width: 280, position: "relative" }}>{t < 22.05 ? <div style={{ position: "absolute", left: 0, top: 50, width: 280, height: 96, boxSizing: "border-box", borderRadius: 14, border: `6px dashed ${warna.mailerTua}` }} /> : null}<div style={{ transform: `scale(${taruh(t, 22.05, 0.35)})` }}><div style={{ display: "flex", justifyContent: "center" }}><Poin s={86} /></div><div style={{ ...gayaJudul, fontSize: 68, lineHeight: 1.2, whiteSpace: "nowrap", color: warna.navy }}>10 poin</div></div></div>
            </div>
          </div>
        </Benda>
      ) : null}
      {t > 23.3 && t < 29.4 ? ([0, 1] as const).map((k) => <Benda key={k} z={4} p={kartu(k)} w={435} h={270}><Kartu t={t} k={k} /></Benda>) : null}
      {/* toples Butik Aisyah */}
      {t > 18.55 ? <Benda z={5} p={{ ...topel, x: topel.x + getar, r: (topel.r ?? 0) + getar * 0.35 }} w={320} h={400} asal="50% 100%"><Toples isi={t > LETUP ? 0 : bongkah} nama="Butik Aisyah" tutup={t > 23.9 && t < 29.35 ? 0 : t > LETUP ? 0 : 1} /></Benda> : null}
      {/* tutup terpental */}
      {t > LETUP && t < LETUP + 1.2 ? <Benda z={9} p={{ x: TOPLES.x + 34 + 420 * (t - LETUP), y: TOPLES.y + 14 - 1500 * (t - LETUP) + 2600 * (t - LETUP) ** 2, r: 620 * (t - LETUP) }} w={252} h={48}><div style={{ width: 252, height: 48, borderRadius: 12, backgroundColor: warna.navyTerang }} /></Benda> : null}
      {/* koin dari tagihan ke toples */}
      {Array.from({ length: KOIN }, (_, i) => {
        const b = berangkat(i);
        if (t < b || t > b + 0.45) return null;
        const q = letakKoin(i);
        const k = i < POIN[0] / 10 ? 0 : 1;
        return <Benda key={i} z={6} p={lintasan(t, [[b, { x: 400 + k * 465, y: 700 }], [b + 0.45, { x: TOPLES.x + q.x, y: TOPLES.y + q.y }, 120]])} w={58} h={58}><Poin /></Benda>;
      })}
      {/* koin menyembur */}
      {t > LETUP && t < LETUP + 1.7 ? Array.from({ length: KOIN }, (_, i) => {
        const u = t - LETUP;
        const vx = (random(`vx${i}`) - 0.42) * 1150;
        const vy = -900 - random(`vy${i}`) * 900;
        return <Benda key={i} z={8} p={{ x: 250 + vx * u, y: 1010 + vy * u + 2100 * u * u, r: 500 * u * (i % 2 ? 1 : -1), s: 1.1 }} w={58} h={58}><Poin /></Benda>;
      }) : null}
      {/* HP Butik Aisyah */}
      {t > 26.1 ? (
        <Benda z={7} p={hp} w={660} h={1360} asal="0 0">
          <div style={{ transform: "scale(0.618)", transformOrigin: "0 0" }}>
            <LayarHP jam="13.05" latarLayar={warna.mailer}>
              <KepalaToko judul="Poin Saya" />
              <div style={{ margin: "26px 26px 0", borderRadius: 18, backgroundColor: warna.kertas, padding: "22px 30px 26px", color: warna.tinta }}>
                <div style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 46 }}>Butik Aisyah</div>
                <div style={{ ...gayaJudul, fontSize: 150, lineHeight: 1.12, color: warna.navy, fontVariantNumeric: "tabular-nums", transform: `scale(${lonjak})`, transformOrigin: "0 50%" }}>{Math.round(poinHP)}<span style={{ fontSize: 64 }}> poin</span></div>
              </div>
              <div style={{ margin: "26px 26px 0", borderRadius: 18, backgroundColor: warna.kertas, padding: 26 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 26 }}><div style={{ width: 170, height: 150, borderRadius: 12, backgroundColor: "#E9E1DA", display: "flex", alignItems: "center", justifyContent: "center" }}><div style={{ transform: "scale(0.9)" }}><Hijab warnaKain={HADIAH} /></div></div><div style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 48, lineHeight: 1.2 }}>Khimar<br />Mocca</div></div>
                <TombolHP tinggi={118} aktif={poinHP >= TOTAL_POIN || (t > TUKAR && t < TUKAR + 0.4)} style={{ marginTop: 24, fontSize: 50, transform: `scale(${1 - 0.06 * Math.sin(maju01(t, TUKAR - 0.08, 0.25) * Math.PI)})` }}>{poinHP >= TOTAL_POIN || (t > TUKAR && t < TUKAR + 0.4) ? `Tukar ${TOTAL_POIN} poin` : "Poin kurang"}</TombolHP>
              </div>
            </LayarHP>
          </div>
        </Benda>
      ) : null}
      <Benda z={9} p={{ x: 552 + 330 * 0.618, y: 838 + 800 * 0.618 }} w={1} h={1}><TitikKlik t={t} klik={TUKAR} /></Benda>
      {/* rak Keep */}
      {rak > 0 ? (
        <Benda z={6} p={{ x: 60, y: 510, s: rak }} w={470} h={330} asal="0 0">
          <div style={{ position: "relative", width: 470, height: 330, borderRadius: 14, backgroundColor: "#9EA4B8", border: `14px solid ${warna.mailerTua}`, boxSizing: "border-box" }}>
            <div style={{ ...gayaJudul, position: "absolute", left: -14, right: -14, top: -14, height: 90, borderRadius: "14px 14px 0 0", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 42, whiteSpace: "nowrap", color: warna.navy, backgroundColor: warna.kertas }}>Keep Butik Aisyah</div>
            <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 22, backgroundColor: warna.kertas }} />
          </div>
        </Benda>
      ) : null}
      {t > LETUP ? <Benda z={10} p={kado} w={150} h={118}><Kado /></Benda> : null}
      {t > 33.6 ? <Benda z={11} p={{ x: 288, y: 660 }} w={230} h={110}><Cap p={maju01(t, 33.72, 0.18, cepat)} ukuran={58} miring={-8} terang>Lunas</Cap></Benda> : null}
    </div>
  );
};

// ───────────────────────── Ajakan ─────────────────────────

const Ajakan: React.FC<{ t: number }> = ({ t }) => {
  if (t < 34.7) return null;
  const m = maju01(t, 34.9, 0.5);
  const lompat = Math.abs(Math.sin(t * 5)) * 14 * (1 - maju01(t, 37, 0.6));
  return (
    <div style={{ position: "absolute", inset: 0, transform: `translateY(${1100 * (1 - m)}px)` }}>
      {([["mocca", "krem", 50, "Gamis Nia", 4], ["sage", "dusty", 726, "Rumah Sekar", 9]] as const).map(([k, b, x, nama, isi]) => (
        <div key={k}>
          <Benda z={1} p={{ x, y: 800, s: 1.05 }} w={220} h={250}><Orang warnaKain={k} baju={b} badan={400} /></Benda>
          <Benda z={5} p={{ x: x - 50, y: MEJA_Y - 356, s: 0.72 }} w={320} h={400} asal="50% 100%"><Toples isi={isi} nama={nama} ukuranNama={42} /></Benda>
        </div>
      ))}
      <Benda z={2} p={{ x: 400, y: 720 - lompat, s: 1.35 }} w={220} h={250}><Orang warnaKain="olive" baju="krem" badan={400} /></Benda>
      <Benda z={3} p={{ x: 400, y: 720 + 50 - lompat, s: 1.35 }} w={220} h={325} asal="50% 38%"><LenganPegang baju="krem" p={1} /></Benda>
      <Benda z={3} p={{ x: 435, y: 1000 - lompat, s: 1.35 }} w={150} h={118}><Kado /></Benda>
      <div style={{ position: "absolute", inset: 0, zIndex: 4 }}><Meja /></div>
      <Benda z={6} p={{ x: 340, y: MEJA_Y + 50, s: taruh(t, 35.5, 0.35) }} w={340} h={96}><Plakat w={340} h={96} ukuran={50}>Butik Aisyah</Plakat></Benda>
    </div>
  );
};

const Panggung: React.FC<{ t: number }> = ({ t }) => {
  const mundur = maju01(t, 38.0, 1.6, halus);
  const getar = sentakan(t, 18.95, 12) + sentakan(t, LUNAS[0], 9) + sentakan(t, LUNAS[1], 9) + sentakan(t, LETUP, 26) + sentakan(t, 33.1, 8) + sentakan(t, 33.88, 10);
  return (
    <AbsoluteFill style={{ transform: `translateY(${getar}px) scale(${1 - 0.04 * mundur})`, transformOrigin: "510px 1180px" }}>
      <Bulanan t={t} />
      <Buku t={t} />
      <Program t={t} />
      <Ajakan t={t} />
    </AbsoluteFill>
  );
};

const EFEK: EfekSuara[] = [
  ["sedot", 1.0, 0.24], ["salah", 1.5, 0.26], ["sedot", 2.4, 0.18], ["kertas", 3.0, 0.3], ["kertas", 3.65, 0.4], ["kertas", 4.25, 0.4, 1.08],
  ...[3.55, 3.75, 3.95, 4.25, 4.4, 4.55, 4.85, 5.0, 5.15].map((d, i) => ["ketuk", d + 0.2, 0.24, 0.9 + i * 0.03] as EfekSuara), ["cap", 6.45, 0.34, 1.2], ["bip", 7.88, 0.3, 0.9], ["bip", 8.0, 0.3, 1], ["bip", 8.12, 0.3, 1.1], ["sedot", 8.9, 0.16],
  ...Array.from({ length: 8 }, (_, i) => ["kertas", 9.95 + i * 0.2, 0.26, 0.9 + (i % 4) * 0.07] as EfekSuara), ...TULIS.map((b) => ["ketuk", b.pada + 0.05, 0.2, 1.2] as EfekSuara), ["kertas", 13.0, 0.36, 1.2], ["salah", 14.95, 0.3], ["kertas", 15.2, 0.4, 1.2], ["sedot", 16.4, 0.2],
  ["sedot", 17.25, 0.2], ["jatuh", 18.9, 0.46], ["ketuk", 20.45, 0.3], ["ketuk", 21.72, 0.26, 1.1], ["bip", 22.1, 0.42, 1.2], ["sedot", 23.15, 0.16],
  ["cap", LUNAS[0], 0.55], ["cap", LUNAS[1], 0.55, 1.06], ...Array.from({ length: 13 }, (_, i) => ["ketuk", berangkat(i * 2) + 0.42, 0.28, 1.2 + i * 0.05] as EfekSuara), ["sedot", 26.15, 0.16],
  ["bip", 27.4, 0.34, 1.1], ["bip", 28.08, 0.44, 1.3], ["saklar", 29.4, 0.34], ...Array.from({ length: 7 }, (_, i) => ["ketuk", 29.75 + i * 0.13, 0.16 + i * 0.03, 1 + i * 0.06] as EfekSuara),
  ["saklar", TUKAR, 0.46], ["cap", LETUP, 0.55, 0.8], ["sedot", LETUP, 0.4, 0.8], ...Array.from({ length: 8 }, (_, i) => ["ketuk", LETUP + 0.6 + i * 0.1, 0.22, 1.3 + (i % 3) * 0.15] as EfekSuara), ["sedot", 32.4, 0.22], ["jatuh", 33.05, 0.42], ["cap", 33.88, 0.55],
  ["sedot", 34.6, 0.16], ["ketuk", 35.55, 0.28], ["ketuk", 38.05, 0.3],
];

export const ResellerSetiaDapatApa: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  return (
    <Latar varian="navy">
      <Panggung t={t} />
      <Judul t={t} dari={-1} sampai={2.6} baris={["Reseller setia,", "dapat apa?"]} stabilo="apa?" ukuran={108} />
      <Judul t={t} dari={2.9} sampai={5.5} baris={["Butik Aisyah", "belanja tiap bulan"]} ukuran={96} />
      <Judul t={t} dari={5.65} sampai={9.1} baris={["Mau kasih hadiah,", "buat siapa saja?"]} ukuran={98} />
      <Judul t={t} dari={9.35} sampai={14.7} baris={["Totalnya", "berapa ya?"]} ukuran={108} />
      <Judul t={t} dari={14.85} sampai={16.3} baris={["Sudah", "salah hitung"]} stabilo="salah" ukuran={108} />
      <Judul t={t} dari={16.5} sampai={23.2} baris={["Di Kelolify, cukup", "diatur sekali"]} stabilo="sekali" ukuran={98} />
      <Judul t={t} dari={23.55} sampai={29.1} baris={["Lunas, poinnya", "masuk sendiri"]} stabilo="sendiri" ukuran={106} />
      <Judul t={t} dari={29.4} sampai={31.7} baris={["Tukar poin", "jadi khimar"]} ukuran={108} />
      <Judul t={t} dari={31.85} sampai={34.6} baris={["Langsung masuk", "Keep, sudah lunas"]} ukuran={98} />
      <Judul t={t} dari={35.0} sampai={A.akhir + 1} baris={["Reseller Anda", "sudah dapat apa?"]} stabilo="apa?" ukuran={98} />
      <BarisAjakan t={t} pada={38.05} />
      <Audio src={staticFile("suara/konten/R30-reseller-setia-dapat-apa-narasi-laras.mp3")} />
      <DaftarEfek daftar={EFEK} />
      <SisipOutro setelah={DURASI_ISI} />
    </Latar>
  );
};
