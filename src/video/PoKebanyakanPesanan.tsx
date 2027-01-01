/**
 * R41 · PO kebanyakan, konveksi tidak sanggup? — naskah: `naskah/R41-po-kebanyakan-konveksi-tidak-sanggup.md`.
 * Episode 41 serial "Sehari Jadi Admin PO". Satu jam `t` (detik) mengikuti kata di narasi jadi. Kejutannya: kertas pesanan
 * yang menimbun mesin jahit berbaris ke enam jalur, tiap jalur punya palang dan papan hitungan kuota.
 */
import { memo } from "react";
import { AbsoluteFill, Audio, random, staticFile, useCurrentFrame } from "remotion";
import { detik, FPS, gayaBadan, gayaJudul, gayaSemiPadat, tintaPudar, warna } from "../brand";
import { durasiDenganOutro, Latar, LayarHP, SisipOutro } from "../komponen";
import { bahan, Benda, kain, maju01, MesinJahit, taruh, TitikKlik, type WarnaKain } from "../komponen/analogi";
import { Centang, Gamis, KartuAngka, MejaRendah, MERAH } from "./reels/benda";
import { BarisAjakan, cepat, ChatBesar, DaftarEfek, type EfekSuara, halus, Judul, KepalaToko, lurus, rp, SariPanggung, sentakan, TombolHP } from "./reels/bersama";

/** Akhir isi: narasi `R41-po-kebanyakan-konveksi-tidak-sanggup-narasi-laras.mp3` selesai di 45,3 dtk. */
const A = { akhir: 45.8 } as const;
const DURASI_ISI = detik(A.akhir);
export const DURASI_PO_KEBANYAKAN = durasiDenganOutro(DURASI_ISI);

// ───────────────────────── Data (fiktif) ─────────────────────────

const MASUK = 200;
const SANGGUP = 150;
const BATAL = MASUK - SANGGUP;
const KUOTA = 25;
const VARIAN: { nama: string; warnaKain: WarnaKain }[] = [
  { nama: "Dusty M", warnaKain: "dusty" },
  { nama: "Dusty L", warnaKain: "dusty" },
  { nama: "Olive M", warnaKain: "olive" },
  { nama: "Olive L", warnaKain: "olive" },
  { nama: "Mocca M", warnaKain: "mocca" },
  { nama: "Mocca L", warnaKain: "mocca" },
];

// ───────────────────────── Benda ─────────────────────────

/** Selembar pesanan, 150 × 180. */
const Lembar = memo<{ w?: number; merah?: boolean }>(({ w = 150, merah }) => (
  <svg width={w} height={(w * 180) / 150} viewBox="0 0 150 180" style={{ display: "block", overflow: "visible", filter: "drop-shadow(0 6px 7px rgba(8,6,40,0.35))" }} aria-hidden>
    <rect width="150" height="180" rx="4" fill={warna.kertas} />
    <rect width="150" height="38" fill={merah ? "#F3D9D5" : warna.navyLembut} />
    <text x="12" y="28" fontFamily="Inter" fontWeight="700" fontSize="24" fill={merah ? MERAH : warna.navy}>{merah ? "Batal" : "Pesanan"}</text>
    <path d="M14 66 q11 -10 21 0 t21 0 t21 0 t21 0 M14 98 q11 -10 21 0 t21 0 t21 0 M14 130 q11 -10 21 0 t21 0 t21 0 t21 0 t21 0" fill="none" stroke={warna.tinta} strokeWidth="5" strokeLinecap="round" opacity="0.7" />
  </svg>
));
Lembar.displayName = "Lembar";

/** Gundukan kertas: `n` lembar, tersebar menggunung di atas lantai `y`. */
const GUNUNG = Array.from({ length: 78 }, (_, i) => {
  const u = (i + 0.5) / 78;
  const sebar = (random(`gx${i}`) - 0.5) * 2;
  const tinggi = u * 470;
  const lebar = 430 * (1 - u * 0.66);
  return { x: 435 + sebar * lebar, y: 1300 - 120 - tinggi + 30 * random(`gy${i}`), r: (random(`gr${i}`) - 0.5) * 120, arah: i % 2 ? 1 : -1 };
});

const Mesin: React.FC<{ t: number; x: number; y: number; s: number; laju: number; z?: number; macet?: boolean; warnaKain?: WarnaKain }> = ({ t, x, y, s, laju, z = 3, macet, warnaKain }) => (
  <Benda z={z} p={{ x, y: y + (laju ? 2 * Math.sin(t * 55) : 0), s, r: macet ? 2.4 * Math.sin(t * 60) : 0 }} w={460} h={380} asal="0 0">
    <MesinJahit putar={macet ? 8 * Math.sin(t * 50) : t * laju} jarum={macet ? 0.6 : Math.abs(Math.sin((t * laju) / 27))} geserKain={macet ? 0 : (t * laju) / 6} warnaKain={warnaKain} />
  </Benda>
);

/** Telepon meja, gagangnya melompat saat `dering` 0..1. 260 × 220. */
const Telepon: React.FC<{ t: number; dering: number }> = ({ t, dering }) => (
  <svg width="260" height="220" viewBox="0 0 260 220" style={{ display: "block", overflow: "visible" }} aria-hidden>
    <ellipse cx="130" cy="214" rx="130" ry="10" fill="rgba(8,6,40,0.4)" />
    <path d="M46 92 L214 92 L246 212 L14 212 Z" fill={warna.navyTerang} />
    <circle cx="130" cy="156" r="40" fill={warna.kertas} />
    {Array.from({ length: 8 }, (_, i) => <circle key={i} cx={130 + 26 * Math.cos((i * Math.PI) / 4)} cy={156 + 26 * Math.sin((i * Math.PI) / 4)} r="6" fill={warna.navy} />)}
    <g transform={`translate(0 ${-16 * dering * Math.abs(Math.sin(t * 22))}) rotate(${5 * dering * Math.sin(t * 40)} 130 70)`}>
      <path d="M10 74 Q10 34 60 32 L200 32 Q250 34 250 74 L250 92 L190 92 L190 72 L70 72 L70 92 L10 92 Z" fill={warna.kertas} />
    </g>
    {dering > 0.1 ? <path d="M-20 20 L-50 0 M-26 58 L-62 56 M280 20 L310 0 M286 58 L322 56" stroke={warna.kertas} strokeWidth="9" strokeLinecap="round" opacity={0.5 + 0.5 * Math.sin(t * 22)} /> : null}
  </svg>
);

/** Jempol terangkat, 150 × 300; lengannya dari bawah. */
const Jempol: React.FC = () => (
  <svg width="150" height="300" viewBox="0 0 150 300" style={{ display: "block", overflow: "visible" }} aria-hidden>
    <path d="M44 150 L112 150 L124 330 L32 330 Z" fill={warna.navyTerang} />
    <path d="M44 150 L112 150 L114 176 L42 176 Z" fill={warna.navyLembut} />
    <path d="M46 76 C40 40 48 6 64 4 C82 2 82 34 80 66 Z" fill={bahan.kulit} stroke={bahan.kulitGelap} strokeWidth="3" />
    <rect x="36" y="62" width="82" height="92" rx="26" fill={bahan.kulit} />
    {[66, 87, 108, 129].map((y) => <rect key={y} x="68" y={y} width="56" height="24" rx="12" fill={bahan.kulit} stroke={bahan.kulitGelap} strokeWidth="2.5" />)}
  </svg>
);

/** Satu jalur berpalang, `w` × `h`. `tutup` 0..1 = palangnya turun; `angka` = papan hitungan. */
const Jalur: React.FC<{ w: number; h: number; nama: string; warnaKain: WarnaKain; angka: string; keterangan: string; tutup: number; sorot?: boolean; besar?: boolean }> = ({ w, h, nama, warnaKain, angka, keterangan, tutup, sorot, besar }) => {
  const papan = besar ? 250 : 168;
  return (
    <div style={{ position: "relative", width: w, height: h }}>
      <div style={{ position: "absolute", left: 0, right: 0, top: papan - 20, bottom: 0, backgroundColor: "#3A349F", borderLeft: `8px solid ${warna.navyTerang}`, borderRight: `8px solid ${warna.navyTerang}`, boxSizing: "border-box" }} />
      <div style={{ position: "absolute", left: -2, right: -2, top: 0, height: papan, borderRadius: 14, backgroundColor: sorot ? warna.stabilo : warna.kertas, color: warna.tinta, textAlign: "center", boxShadow: "0 16px 24px -12px rgba(8,6,40,0.9)", zIndex: 3, whiteSpace: "nowrap" }}>
        <div style={{ height: besar ? 24 : 14, borderRadius: "14px 14px 0 0", backgroundColor: kain[warnaKain].utama }} />
        <div style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: besar ? 46 : 30, lineHeight: 1.3, marginTop: besar ? 8 : 4 }}>{nama}</div>
        <div style={{ ...gayaJudul, fontSize: besar ? 112 : 66, lineHeight: 1, color: sorot ? warna.tinta : warna.navy, fontVariantNumeric: "tabular-nums" }}>{angka}</div>
        <div style={{ ...gayaSemiPadat, fontSize: besar ? 34 : 24, lineHeight: 1.3 }}>{keterangan}</div>
      </div>
      {/* palang: engsel kiri, tegak saat terbuka */}
      <div style={{ position: "absolute", zIndex: 4, left: 0, top: papan + (besar ? 120 : 92), width: w, height: besar ? 34 : 24, transformOrigin: "12px 50%", transform: `rotate(${-82 * (1 - tutup)}deg) scaleX(${0.5 + 0.5 * tutup})`, borderRadius: 8, background: `repeating-linear-gradient(115deg, ${warna.kertas} 0 22px, ${MERAH} 22px 44px)` }} />
      <div style={{ position: "absolute", zIndex: 5, left: -4, top: papan + (besar ? 112 : 84), width: 34, height: besar ? 50 : 40, borderRadius: 8, backgroundColor: warna.mailerTua }} />
    </div>
  );
};

// ───────────────────────── Hook: mesin jahit tertimbun ─────────────────────────

const Hook: React.FC<{ t: number }> = ({ t }) => {
  if (t > 3.6) return null;
  const pergi = maju01(t, 3.05, 0.4, cepat);
  return (
    <div style={{ position: "absolute", inset: 0, transform: `translateX(${-1300 * pergi}px)` }}>
      <MejaRendah y={1300} />
      <Mesin t={t} x={235} y={800} s={1.32} laju={0} macet />
      {GUNUNG.map((g, i) => {
        const d = -0.9 + i * 0.047;
        const p = maju01(t, d, 0.4, cepat);
        return p > 0 ? <Benda key={i} z={2 + (i % 3) * 2} p={{ x: g.x + g.arah * 800 * (1 - p), y: g.y - 130 * (1 - p), r: g.r + 200 * (1 - p) + (p === 1 ? 1.5 * Math.sin(t * 30 + i) : 0) }} w={150} h={180}><Lembar /></Benda> : null;
      })}
    </div>
  );
};

// ───────────────────────── Awal: pesanan naik cepat, Sari senang ─────────────────────────

const HARI = [4.95, 5.12, 5.3] as const;
const Ramai: React.FC<{ t: number }> = ({ t }) => {
  if (t < 3.0 || t > 10.8) return null;
  const m = maju01(t, 3.2, 0.42);
  const pergi = maju01(t, 10.1, 0.4, cepat);
  const naik = maju01(t, 5.9, 1.95, lurus);
  const girang = t > 8.3;
  return (
    <div style={{ position: "absolute", inset: 0, transform: `translateX(${1300 * (1 - m) - 1300 * pergi}px)` }}>
      <SariPanggung t={t} p={{ x: 50, y: 800 - (girang ? 46 * Math.abs(Math.sin((t - 8.3) * 7)) : 0), s: 1.4 }} raut="senang" lirik={girang ? 0 : 1} lirikY={girang ? 0 : -0.4} miring={girang ? 9 * Math.sin((t - 8.3) * 7) : 0} />
      <MejaRendah y={1300} />
      <Benda z={4} p={{ x: 470, y: 620, s: 1 + 0.06 * Math.sin(maju01(t, 7.9, 0.4) * Math.PI), r: 1.2 * Math.sin(t * 8) * naik * (t < 8 ? 1 : 0) }} w={490} h={430}>
        <div style={{ width: 490, height: 430, borderRadius: 20, backgroundColor: warna.kertas, boxShadow: "0 30px 50px -18px rgba(8,6,40,0.85)", textAlign: "center", color: warna.tinta, whiteSpace: "nowrap", paddingTop: 26, boxSizing: "border-box" }}>
          <div style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 52 }}>PO Gamis Raya</div>
          <div style={{ ...gayaJudul, fontSize: 176, lineHeight: 1.05, color: warna.navy, fontVariantNumeric: "tabular-nums" }}>{Math.round(MASUK * naik)}</div>
          <div style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 52 }}>pcs dipesan</div>
          <div style={{ display: "flex", justifyContent: "center", gap: 12, marginTop: 6 }}>{HARI.map((d, i) => <span key={d} style={{ ...gayaSemiPadat, fontSize: 32, padding: "4px 14px", borderRadius: 8, backgroundColor: warna.navyLembut, color: warna.navy, transform: `scale(${taruh(t, d, 0.25)})` }}>Hari {i + 1}</span>)}</div>
        </div>
      </Benda>
      {Array.from({ length: 16 }, (_, i) => {
        const p = maju01(t, 5.7 + i * 0.13, 0.45, cepat);
        return p > 0 && p < 1 ? <Benda key={i} z={6} p={{ x: 1120 - 480 * p, y: 1120 - 300 * p - 200 * p * (1 - p), r: 90 * (1 - p), s: 1 - 0.6 * p }} w={150} h={180}><Lembar /></Benda> : null;
      })}
      {Array.from({ length: 9 }, (_, i) => {
        const p = taruh(t, 6.1 + i * 0.2, 0.3);
        return p > 0 ? <Benda key={i} z={5} p={{ x: 560 + (i % 5) * 46 + 20 * random(`t${i}`), y: 1125 - 7 * i, r: (random(`tr${i}`) - 0.5) * 24, s: p }} w={150} h={180}><Lembar /></Benda> : null;
      })}
    </div>
  );
};

// ───────────────────────── Masalah: konveksi menelepon, 50 lembar terlempar balik ─────────────────────────

const LEMPAR = 15.55;
const KABAR = [["Gamis Nia", 16.68], ["Rumah Sekar", 17.2], ["Toko Rani", 17.6]] as const;
const Telp: React.FC<{ t: number }> = ({ t }) => {
  if (t < 10.0 || t > 19.0) return null;
  const m = maju01(t, 10.2, 0.42);
  const pergi = maju01(t, 18.25, 0.4, cepat);
  const dering = t > 10.7 && t < 12.3 ? 1 : 0;
  const sanggup = t > 13.1;
  return (
    <div style={{ position: "absolute", inset: 0, transform: `translateX(${1300 * (1 - m) - 1300 * pergi}px)` }}>
      <SariPanggung t={t} p={{ x: 30, y: 860, s: 1.28 }} raut={t > LEMPAR ? "lelah" : t > 12.2 ? "kaget" : "biasa"} lirik={1} lirikY={t > 16.4 ? -0.5 : 0} tepuk={maju01(t, 17.3, 0.3)} />
      <MejaRendah y={1300} />
      {t < 13.1 ? <Benda z={5} p={{ x: 560 + 700 * maju01(t, 12.75, 0.35, cepat), y: 985, s: 1.45 * taruh(t, 10.5, 0.3) }} w={260} h={220} asal="40% 100%"><Telepon t={t} dering={dering} /></Benda> : null}
      {sanggup ? <Mesin t={t} x={470 + 700 * (1 - maju01(t, 13.1, 0.4))} y={960} s={0.92} laju={t < LEMPAR ? 260 : 0} macet={t > LEMPAR - 0.15 && t < 16.6} z={3} /> : null}
      <Benda z={6} p={{ x: 490, y: 520, s: taruh(t, 13.2, 0.3) * (1 - maju01(t, 16.5, 0.2, cepat)) }} w={460} h={190}><KartuAngka judul="Konveksi sanggup" angka={`${Math.round(SANGGUP * maju01(t, 13.45, 0.8, lurus))} pcs`} w={460} h={190} ukuran={96} ukuranJudul={44} /></Benda>
      <Benda z={6} p={{ x: 490, y: 735, s: taruh(t, 14.95, 0.3) * (1 - maju01(t, 16.55, 0.2, cepat)) }} w={460} h={190}><KartuAngka judul="Harus dibatalkan" angka={`${BATAL} pcs`} w={460} h={190} ukuran={96} ukuranJudul={44} merah /></Benda>
      {Array.from({ length: 26 }, (_, i) => {
        const p = maju01(t, LEMPAR + i * 0.035, 0.5, lurus);
        const ke = { x: 40 + 330 * random(`lx${i}`), y: 1120 + 30 * random(`ly${i}`) - i * 4 };
        return p > 0 ? <Benda key={i} z={7} p={{ x: 560 + (ke.x - 560) * p, y: 1120 + (ke.y - 1120) * p - 1000 * p * (1 - p), r: 300 * (1 - p) + (random(`lr${i}`) - 0.5) * 50, s: 0.9 }} w={150} h={180}><Lembar merah /></Benda> : null;
      })}
      {KABAR.map(([nama, d], i) => <Benda key={nama} z={9} p={{ x: 70 + i * 40, y: 520 + i * 182, s: taruh(t, d, 0.28) }} w={650} h={160} asal="10% 100%"><ChatBesar nama={`Ke ${nama}`} pesan="Maaf Kak, dibatalkan" w={650} ukuran={52} /></Benda>)}
    </div>
  );
};

// ───────────────────────── Kejutan: enam jalur berpalang, lalu dekat ke satu jalur ─────────────────────────

const KLIK = 20.5;
const JX = (i: number) => 60 + i * 151;
const JW = 143;
const ISI_KUOTA = (i: number) => 23.2 + i * 0.22;

const Jalurnya: React.FC<{ t: number }> = ({ t }) => {
  if (t < 18.2 || t > 28.2) return null;
  const m = maju01(t, 18.45, 0.42);
  const pergi = maju01(t, 27.35, 0.42, cepat);
  const klik = t > KLIK;
  return (
    <div style={{ position: "absolute", inset: 0, transform: `translateX(${1300 * (1 - m) - 1300 * pergi}px)` }}>
      <MejaRendah y={1420} />
      <Benda z={6} p={{ x: 60, y: 510, s: 1 + 0.03 * Math.sin(maju01(t, KLIK, 0.3) * Math.PI) }} w={898} h={150}>
        <div style={{ width: 898, height: 150, boxSizing: "border-box", borderRadius: 20, backgroundColor: warna.kertas, display: "flex", alignItems: "center", gap: 30, padding: "0 40px", color: warna.tinta, whiteSpace: "nowrap", boxShadow: "0 26px 44px -18px rgba(8,6,40,0.85)" }}>
          <div style={{ width: 84, height: 84, boxSizing: "border-box", borderRadius: 16, border: `7px solid ${warna.navy}`, backgroundColor: klik ? warna.navy : warna.kertas, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
            <svg width="62" height="62" viewBox="0 0 62 62" style={{ transform: `scale(${taruh(t, KLIK, 0.25)})` }} aria-hidden><path d="M12 32 L26 46 L50 16" fill="none" stroke={warna.kertas} strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </div>
          <div><div style={{ ...gayaJudul, fontSize: 62, lineHeight: 1.15 }}>PO terbatas</div><div style={{ ...gayaBadan, fontSize: 38, color: tintaPudar(0.75) }}>pakai kuota</div></div>
        </div>
      </Benda>
      <Benda z={9} p={{ x: 130, y: 590 }} w={1} h={1}><TitikKlik t={t} klik={KLIK} /></Benda>
      {t < 21.4 ? <SariPanggung t={t} p={{ x: 320, y: 900 + 900 * maju01(t, 20.75, 0.45, cepat), s: 1.5 }} raut={klik ? "senang" : "biasa"} lirik={-0.4} lirikY={-1} /> : null}
      {t < 21.4 ? <div style={{ position: "absolute", left: -500, width: 2100, top: 1420, height: 900, backgroundColor: "#120E4A", borderTop: `12px solid ${warna.navyTerang}`, boxSizing: "border-box", zIndex: 1 }} /> : null}
      {VARIAN.map((v, i) => {
        const naik = maju01(t, 20.95 + i * 0.13, 0.5);
        const n = Math.round(KUOTA * maju01(t, ISI_KUOTA(i), 0.5, lurus));
        return naik > 0 ? <Benda key={v.nama} z={4} p={{ x: JX(i), y: 720 + 900 * (1 - naik) }} w={JW} h={700}><Jalur w={JW} h={700} nama={v.nama} warnaKain={v.warnaKain} angka={n ? `${n}` : "–"} keterangan="pcs" tutup={1 - maju01(t, 24.6 + i * 0.05, 0.3)} sorot={false} /></Benda> : null;
      })}
      {/* pesanan berbaris turun lewat jalurnya */}
      {t > 24.8 ? Array.from({ length: 6 * 5 }, (_, k) => {
        const i = k % 6;
        const d = 24.9 + Math.floor(k / 6) * 0.6 + i * 0.05;
        const p = maju01(t, d, 1.9, lurus);
        return p > 0 && p < 1 ? <Benda key={k} z={4} p={{ x: JX(i) + 17, y: 892 + 440 * p, s: 1, o: Math.min(1, (1 - p) * 8) }} w={110} h={132}><Lembar w={110} /></Benda> : null;
      }) : null}
    </div>
  );
};

const LEWAT = [28.45, 28.85, 29.25, 29.65, 30.05, 30.6, 31.0, 31.4, 31.8] as const;
const sisaKini = (t: number) => 12 - LEWAT.filter((d) => t >= d + 0.28).length;
const Dekat: React.FC<{ t: number }> = ({ t }) => {
  if (t < 27.2 || t > 34.4) return null;
  const m = maju01(t, 27.45, 0.42);
  const pergi = maju01(t, 33.5, 0.4, cepat);
  const sisa = sisaKini(t);
  const tipis = sisa <= 10;
  const akhir = LEWAT.reduce((a, d) => (t >= d + 0.28 ? d + 0.28 : a), 0);
  const denyut = 1 + 0.05 * Math.sin(maju01(t, akhir, 0.22) * Math.PI);
  return (
    <div style={{ position: "absolute", inset: 0, transform: `translateX(${1300 * (1 - m) - 1300 * pergi}px)` }}>
      <MejaRendah y={1420} />
      <Benda z={3} p={{ x: 60, y: 530, s: 1 }} w={370} h={890}><Jalur w={370} h={890} nama="Dusty L" warnaKain="dusty" angka={`${sisa}`} keterangan="sisa kuota" tutup={0} besar /></Benda>
      {LEWAT.map((d, i) => {
        const p = maju01(t, d, 0.95, lurus);
        return p > 0 && p < 1 ? <Benda key={i} z={4} p={{ x: 130, y: 740 + 560 * p, s: 1.3, r: 4 * Math.sin(i * 2), o: Math.min(1, (1 - p) * 6) }} w={150} h={180}><Lembar /></Benda> : null;
      })}
      <Benda z={5} p={{ x: 470, y: 530, s: 0.72 }} w={660} h={1360} asal="0 0">
        <LayarHP jam="10.15" latarLayar={warna.kertas}>
          <KepalaToko judul="Gamis Raya" />
          <div style={{ padding: "0 30px", color: warna.tinta, whiteSpace: "nowrap" }}>
            <div style={{ height: 420, margin: "24px 0 20px", borderRadius: 18, backgroundColor: warna.navyLembut, display: "flex", justifyContent: "center", alignItems: "center" }}><Gamis w={340} /></div>
            <div style={{ ...gayaJudul, fontSize: 54 }}>{rp(185000)}</div>
            <div style={{ ...gayaSemiPadat, fontSize: 42, marginTop: 10 }}>Warna Dusty, ukuran L</div>
            <div style={{ marginTop: 26, borderRadius: 16, padding: "20px 24px", backgroundColor: tipis ? warna.stabilo : warna.navyLembut, transform: `scale(${denyut})` }}>
              <div style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 44 }}>{tipis ? "Kuota PO menipis" : "Kuota PO tersedia"}</div>
              <div style={{ ...gayaJudul, fontSize: 84, lineHeight: 1.15, color: tipis ? warna.tinta : warna.navy }}>{tipis ? "sisa " : ""}{sisa} pcs</div>
            </div>
            <TombolHP tinggi={118} style={{ marginTop: 26 }}>Tambah ke Keranjang</TombolHP>
          </div>
        </LayarHP>
      </Benda>
    </div>
  );
};

// ───────────────────────── Hasil: palang turun beruntun, mesin jalan tenang ─────────────────────────

const PALANG = (i: number) => 34.35 + i * 0.16;
const Habis: React.FC<{ t: number }> = ({ t }) => {
  if (t < 33.3 || t > 41.2) return null;
  const m = maju01(t, 33.55, 0.42);
  const pergi = maju01(t, 40.35, 0.4, cepat);
  const pas = maju01(t, 37.75, 0.7, lurus);
  return (
    <div style={{ position: "absolute", inset: 0, transform: `translateX(${1300 * (1 - m) - 1300 * pergi}px)` }}>
      {VARIAN.map((v, i) => {
        const turun = maju01(t, PALANG(i), 0.22, cepat);
        return <Benda key={v.nama} z={3} p={{ x: JX(i), y: 510, r: sentakan(t, PALANG(i) + 0.2, 1.5) }} w={JW} h={420}><Jalur w={JW} h={420} nama={v.nama} warnaKain={v.warnaKain} angka={turun < 1 ? "1" : "0"} keterangan={turun < 1 ? "sisa" : "Kuota Habis"} tutup={turun} /></Benda>;
      })}
      {/* pesanan yang datang terlambat berhenti di palang */}
      {[1, 4].map((i) => {
        const p = maju01(t, 35.5 + i * 0.12, 0.4, halus);
        return p > 0 ? <Benda key={i} z={2} p={{ x: JX(i) + 17, y: 640 + 20 * p + 6 * Math.sin(t * 8 + i) * p }} w={110} h={132}><Lembar w={110} /></Benda> : null;
      })}
      <MejaRendah y={1380} />
      <Mesin t={t} x={60} y={1004} s={0.99} laju={300} z={4} warnaKain="dusty" />
      <Benda z={6} p={{ x: 560, y: 1010, s: taruh(t, 37.6, 0.35) * (1 + 0.07 * Math.sin(maju01(t, 38.45, 0.35) * Math.PI)) }} w={400} h={330}>
        <div style={{ width: 400, height: 330, boxSizing: "border-box", borderRadius: 20, backgroundColor: warna.kertas, textAlign: "center", color: warna.tinta, whiteSpace: "nowrap", padding: "24px 0", boxShadow: "0 26px 44px -18px rgba(8,6,40,0.9)" }}>
          <div style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 44 }}>6 varian × {KUOTA}</div>
          <div style={{ ...gayaJudul, fontSize: 108, lineHeight: 1.25, color: warna.navy, fontVariantNumeric: "tabular-nums" }}>{Math.round(SANGGUP * pas)}<span style={{ fontSize: 56 }}> pcs</span></div>
          <div style={{ display: "flex", justifyContent: "center", alignItems: "center", gap: 16, opacity: maju01(t, 38.4, 0.2) }}><Centang s={60} /><span style={{ ...gayaJudul, fontSize: 60 }}>Pas</span></div>
        </div>
      </Benda>
    </div>
  );
};

// ───────────────────────── Ajakan: gamis jadi berderet ─────────────────────────

const Jadi: React.FC<{ t: number }> = ({ t }) => {
  if (t < 40.2) return null;
  const m = maju01(t, 40.5, 0.45);
  const jempol = taruh(t, 41.9, 0.4);
  return (
    <div style={{ position: "absolute", inset: 0, transform: `translateX(${1300 * (1 - m)}px)` }}>
      <div style={{ position: "absolute", left: -200, width: 1500, top: 618, height: 16, borderRadius: 8, backgroundColor: bahan.logam, zIndex: 1 }} />
      {VARIAN.map((v, i) => {
        const p = maju01(t, 40.7 + i * 0.16, 0.5);
        return <Benda key={v.nama} z={2} p={{ x: 20 + i * 158 + 1000 * (1 - p), y: 600, r: 3.5 * Math.sin(t * 2.4 + i * 0.7) * (0.5 + (1 - p) * 4) }} w={190} h={216} asal="50% 6%"><Gamis w={190} warnaKain={v.warnaKain} /></Benda>;
      })}
      <SariPanggung t={t} p={{ x: 40, y: 890, s: 1.22 }} raut="senang" lirik={1} lirikY={0.3} />
      <MejaRendah y={1300} />
      <Benda z={3} p={{ x: 300, y: 1060 + 320 * (1 - jempol), r: 6 + 4 * Math.sin(t * 5) * jempol, o: jempol > 0.02 ? 1 : 0 }} w={150} h={300} asal="50% 100%"><Jempol /></Benda>
      <div style={{ position: "absolute", left: -500, width: 2100, top: 1300, height: 900, backgroundColor: "#120E4A", borderTop: `12px solid ${warna.navyTerang}`, boxSizing: "border-box", zIndex: 4 }} />
      <Mesin t={t} x={505} y={948} s={0.96} laju={260} z={5} warnaKain="olive" />
    </div>
  );
};

const Panggung: React.FC<{ t: number }> = ({ t }) => {
  const mundur = maju01(t, 43.2, 1.7, halus);
  const getar = (t < 2.9 ? 3 * Math.sin(t * 46) : 0) + sentakan(t, 7.9, 12) + (t > 10.7 && t < 12.3 ? 3 * Math.sin(t * 44) : 0) + sentakan(t, LEMPAR, 20) + VARIAN.reduce((n, _, i) => n + sentakan(t, 21.25 + i * 0.13, 7) + sentakan(t, PALANG(i) + 0.2, 12), 0) + sentakan(t, 38.45, 12);
  return (
    <AbsoluteFill style={{ transform: `translateY(${getar}px) scale(${1 - 0.04 * mundur})`, transformOrigin: "510px 1180px" }}>
      <Hook t={t} />
      <Ramai t={t} />
      <Telp t={t} />
      <Jalurnya t={t} />
      <Dekat t={t} />
      <Habis t={t} />
      <Jadi t={t} />
    </AbsoluteFill>
  );
};

const EFEK: EfekSuara[] = [
  ...Array.from({ length: 13 }, (_, i) => ["kertas", 0.08 + i * 0.21, 0.3, 0.9 + (i % 4) * 0.1] as EfekSuara), ["sedot", 3.1, 0.18],
  ...HARI.map((d, i) => ["ketuk", d, 0.26, 1 + i * 0.1] as EfekSuara), ...Array.from({ length: 11 }, (_, i) => ["kertas", 5.95 + i * 0.18, 0.24, 1 + i * 0.03] as EfekSuara), ["bip", 7.9, 0.44, 1.2], ["ketuk", 8.75, 0.24], ["ketuk", 9.2, 0.24], ["sedot", 10.1, 0.18],
  ...Array.from({ length: 8 }, (_, i) => ["bip", 10.72 + i * 0.19, 0.22, 1.5] as EfekSuara), ["ketuk", 13.25, 0.3], ["salah", 15.0, 0.32], ["jatuh", LEMPAR, 0.5], ...Array.from({ length: 6 }, (_, i) => ["kertas", LEMPAR + 0.2 + i * 0.16, 0.34, 1.1] as EfekSuara), ...KABAR.map(([, d]) => ["sedot", d, 0.3, 1.2] as EfekSuara), ["sedot", 18.25, 0.18],
  ["saklar", KLIK, 0.55], ...VARIAN.map((_, i) => ["jatuh", 21.2 + i * 0.13, 0.26, 1.3 + i * 0.07] as EfekSuara), ...Array.from({ length: 6 }, (_, i) => ["kertas", 24.95 + i * 0.5, 0.24] as EfekSuara), ...VARIAN.map((_, i) => ["bip", ISI_KUOTA(i) + 0.4, 0.24, 1 + i * 0.07] as EfekSuara), ["sedot", 27.4, 0.18],
  ...LEWAT.map((d, i) => ["ketuk", d + 0.28, 0.34, 1.3 - i * 0.05] as EfekSuara), ["sedot", 33.5, 0.18],
  ...VARIAN.map((_, i) => ["jatuh", PALANG(i) + 0.2, 0.42, 1.2 + i * 0.06] as EfekSuara), ["salah", 35.9, 0.22], ["ketuk", 37.65, 0.3], ["bip", 38.45, 0.46, 1.2], ["sedot", 40.4, 0.18],
  ...VARIAN.map((_, i) => ["ketuk", 41.0 + i * 0.16, 0.18, 1.4] as EfekSuara), ["cap", 42.05, 0.3, 1.3],
];

export const PoKebanyakanPesanan: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  return (
    <Latar varian="navy">
      <Panggung t={t} />
      <Judul t={t} dari={-1} sampai={3.1} baris={["PO kebanyakan,", "konveksi", "tidak sanggup?"]} stabilo="kebanyakan," ukuran={96} />
      <Judul t={t} dari={3.5} sampai={6.35} baris={["PO baru tiga hari", "dibuka"]} ukuran={100} />
      <Judul t={t} dari={6.5} sampai={10.1} baris={["Pesanannya", "sudah 200 pcs"]} ukuran={106} />
      <Judul t={t} dari={10.4} sampai={12.2} baris={["Konveksinya", "telepon"]} ukuran={106} />
      <Judul t={t} dari={12.3} sampai={14.8} baris={["Cuma sanggup", "150 pcs"]} ukuran={106} />
      <Judul t={t} dari={14.9} sampai={16.55} baris={["50 pcs harus", "dibatalkan"]} ukuran={106} />
      <Judul t={t} dari={16.65} sampai={18.25} baris={["Dikabari", "satu-satu"]} ukuran={106} />
      <Judul t={t} dari={18.7} sampai={22.5} baris={["Di Kelolify, centang", "PO terbatas"]} ukuran={92} />
      <Judul t={t} dari={22.65} sampai={27.35} baris={["Isi kuotanya,", "25 pcs per varian"]} ukuran={98} />
      <Judul t={t} dari={27.75} sampai={30.5} baris={["Sisanya", "langsung dihitung"]} ukuran={98} />
      <Judul t={t} dari={30.6} sampai={33.5} baris={["Reseller juga", "bisa lihat"]} ukuran={106} />
      <Judul t={t} dari={33.9} sampai={37.6} baris={["Habis, tidak bisa", "dipesan lagi"]} ukuran={100} />
      <Judul t={t} dari={37.72} sampai={40.35} baris={["Pas dengan", "yang disanggupi"]} ukuran={100} />
      <Judul t={t} dari={40.8} sampai={A.akhir + 1} baris={["Sanggup berapa", "pcs sekali PO?"]} ukuran={102} />
      <BarisAjakan t={t} pada={43.3} />
      <Audio src={staticFile("suara/konten/R41-po-kebanyakan-konveksi-tidak-sanggup-narasi-laras.mp3")} />
      <DaftarEfek daftar={EFEK} />
      <SisipOutro setelah={DURASI_ISI} />
    </Latar>
  );
};
