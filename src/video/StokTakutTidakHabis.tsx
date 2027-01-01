/**
 * R39 · Mau stok banyak, takut tidak habis? — naskah: `naskah/R39-mau-stok-banyak-takut-tidak-habis.md`.
 * Episode 39 serial "Sehari Jadi Admin PO". Satu jam `t` (detik) mengikuti kata di narasi jadi. Kejutannya: jam berputar
 * mundur, gamis di rak terbang balik jadi gulungan kain, lalu pesanannya yang datang lebih dulu.
 */
import { memo } from "react";
import { AbsoluteFill, Audio, random, staticFile, useCurrentFrame } from "remotion";
import { detik, FPS, gayaJudul, gayaSemiPadat, warna } from "../brand";
import { durasiDenganOutro, Kertas, Latar, SisipOutro } from "../komponen";
import { Baju, Barang, Benda, CangkirTeh, Cap, JamDinding, kain, maju01, MesinJahit, taruh, Uang, type WarnaKain } from "../komponen/analogi";
import { Lipatan, MejaRendah, Plakat, RekapVarian, TagihanDp } from "./reels/benda";
import { BarisAjakan, cepat, DaftarEfek, type EfekSuara, halus, Judul, lurus, rp, SariPanggung, sentakan } from "./reels/bersama";

/** Akhir isi: narasi `R39-mau-stok-banyak-takut-tidak-habis-narasi-laras.mp3` selesai di 38,1 dtk. */
const A = { akhir: 38.6 } as const;
const DURASI_ISI = detik(A.akhir);
export const DURASI_TAKUT_TIDAK_HABIS = durasiDenganOutro(DURASI_ISI);

// ───────────────────────── Data (fiktif) ─────────────────────────

const JAHIT = 300;
const SISA = 120;
const LEBIH = 10;
const REKAP = [
  { varian: "Dusty, M", pcs: 28, warnaKain: "dusty" },
  { varian: "Dusty, L", pcs: 32, warnaKain: "dusty" },
  { varian: "Olive, M", pcs: 21, warnaKain: "olive" },
  { varian: "Olive, L", pcs: 15, warnaKain: "olive" },
] as const;
const PESANAN = REKAP.reduce((n, b) => n + b.pcs, 0);
const DP_PCS = 50000;
const PEMESAN = [["Butik Aisyah", 40], ["Gamis Nia", 32], ["Rumah Sekar", 24]] as const;

// ───────────────────────── Benda ─────────────────────────

/** Rak terbuka `w` × `h` dengan `papan` tingkat; `lengkung` px = papannya melendut. */
const RakBuka: React.FC<{ w: number; h: number; papan: number; lengkung?: number }> = ({ w, h, papan, lengkung = 0 }) => (
  <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} style={{ display: "block", overflow: "visible" }} aria-hidden>
    <rect x="8" y="0" width={w - 16} height={h} fill="#5F5BA6" />
    {Array.from({ length: papan + 1 }, (_, i) => {
      const y = (h / papan) * i;
      const l = i ? lengkung : 0;
      return <path key={i} d={`M0 ${y - 9} Q${w / 2} ${y - 9 + l * 2} ${w} ${y - 9} L${w} ${y + 9} Q${w / 2} ${y + 9 + l * 2} 0 ${y + 9} Z`} fill={warna.kertas} />;
    })}
    <rect x="-4" y="-9" width="22" height={h + 9} rx="4" fill={warna.mailerTua} />
    <rect x={w - 18} y="-9" width="22" height={h + 9} rx="4" fill={warna.mailerTua} />
  </svg>
);

/** Gulungan kain berdiri, 130 × 340. */
const GulungKain = memo<{ warnaKain: WarnaKain }>(({ warnaKain }) => {
  const k = kain[warnaKain];
  return (
    <svg width="130" height="340" viewBox="0 0 130 340" style={{ display: "block", overflow: "visible" }} aria-hidden>
      <path d="M0 22 L0 322 Q65 348 130 322 L130 22 Z" fill={k.utama} />
      <path d="M92 22 L92 334 Q114 330 130 322 L130 22 Z" fill={k.gelap} opacity="0.6" />
      <ellipse cx="65" cy="22" rx="65" ry="22" fill={k.terang} />
      <path d="M65 22 m-40 0 a40 13 0 1 0 80 0 a32 10 0 1 0 -62 0 a22 7 0 1 0 44 0" fill="none" stroke={k.gelap} strokeWidth="4" />
      <ellipse cx="65" cy="22" rx="14" ry="5" fill={warna.mailerTua} />
    </svg>
  );
});
GulungKain.displayName = "GulungKain";

/** Lembar pesanan pembeli, 260 × 120. */
const Pesanan: React.FC<{ nama: string }> = ({ nama }) => (
  <Kertas style={{ width: 260, height: 120, boxSizing: "border-box", padding: "14px 18px", whiteSpace: "nowrap", borderTop: `10px solid ${warna.navyTerang}` }}>
    <div style={{ ...gayaSemiPadat, fontSize: 28 }}>Pesanan</div>
    <div style={{ ...gayaJudul, fontSize: 38, lineHeight: 1.2, color: warna.navy }}>{nama}</div>
  </Kertas>
);

// ───────────────────────── Hook: rak kosong yang goyang ─────────────────────────

const Hook: React.FC<{ t: number }> = ({ t }) => {
  if (t > 3.3) return null;
  const pergi = maju01(t, 2.8, 0.4, cepat);
  const goyang = 2.6 * Math.sin(t * 4.2) * (0.5 + maju01(t, 0.6, 1.4));
  return (
    <div style={{ position: "absolute", inset: 0, transform: `translateX(${-1300 * pergi}px)` }}>
      <Benda z={1} p={{ x: 520, y: 520, r: goyang }} w={420} h={780} asal="50% 100%"><RakBuka w={420} h={780} papan={6} /></Benda>
      <SariPanggung t={t} p={{ x: 70, y: 790, s: 1.5 }} raut={t > 1.2 ? "kaget" : "biasa"} lirik={1} lirikY={-1} miring={goyang * 1.4} />
      <div style={{ position: "absolute", inset: 0, zIndex: 3 }}><MejaRendah y={1300} /></div>
      <Benda z={4} p={{ x: 205, y: 1085, r: 4 * Math.sin(t * 9) }} w={150} h={180}><div style={{ transform: "scale(1.2)" }}><Baju warnaKain="olive" /></div></Benda>
    </div>
  );
};

// ───────────────────────── Awal dan masalah: 300 gamis masuk, 120 tertinggal ─────────────────────────

const RX = 60;
const RY = 520;
const RW = 900;
const RH = 780;
const KOL = 6;
const TINGKAT = 4;
const LAPIS = 6;
const TB = 25;
const JUMLAH_TUMPUK = KOL * TINGKAT;
/** 300 pcs = 24 tumpuk × 6 lapis; sisanya 120 = dua lapis atau tiga lapis per tumpuk. */
const sisaLapis = (i: number) => (i % 5 < 2 ? 3 : 2);
const BALIK = 15.95;
const letak = (i: number) => ({ x: RX + 26 + (i % KOL) * 143, y: RY + (Math.floor(i / KOL) + 1) * (RH / TINGKAT) - 9 });

const RakPenuh: React.FC<{ t: number }> = ({ t }) => {
  if (t < 2.8 || t > 18.0) return null;
  const m = maju01(t, 2.95, 0.42);
  const turun = maju01(t, 17.2, 0.5, cepat);
  const masuk = maju01(t, 3.75, 2.2, lurus);
  const keluar = maju01(t, 9.0, 1.3, lurus);
  const berat = 15 * maju01(t, 4.6, 1.4) - 5 * keluar + 11 * maju01(t, 13.3, 0.5);
  const pcs = Math.round(t < 8.9 ? JAHIT * masuk : JAHIT - (JAHIT - SISA) * keluar);
  const mundur = t > BALIK;
  return (
    <div style={{ position: "absolute", inset: 0, transform: `translate(${1300 * (1 - m)}px, ${1500 * turun}px)` }}>
      <MejaRendah y={1300} />
      <Benda z={1} p={{ x: RX, y: RY, r: 0.5 * Math.sin(t * 7) * (t < 8 ? 1 : 0.4) }} w={RW} h={RH} asal="50% 100%"><RakBuka w={RW} h={RH} papan={TINGKAT} lengkung={Math.max(0, berat * (1 - maju01(t, BALIK, 0.9)))} /></Benda>
      {Array.from({ length: JUMLAH_TUMPUK }, (_, i) => {
        const o = letak(i);
        const kol = i % KOL;
        const lend = berat * (1 - Math.abs(kol - 2.5) / 3.2) * (Math.floor(i / KOL) < TINGKAT - 1 ? 1 : 0.9);
        const penuh = Math.round(LAPIS * Math.min(1, Math.max(0, masuk * 1.6 - random(`u${i}`) * 0.6)));
        const pergi = Math.min(1, Math.max(0, keluar * 1.6 - random(`v${i}`) * 0.6));
        const n = penuh - Math.round((LAPIS - sisaLapis(i)) * pergi);
        if (n <= 0) return null;
        const d = BALIK + 0.1 + random(`w${i}`) * 0.75;
        const p = mundur ? maju01(t, d, 0.5, cepat) : 0;
        if (p >= 1) return null;
        const sudut = p * 5;
        const jari = 1 - p;
        const cx = 510 - 65;
        const cy = 900;
        const dx = o.x - cx;
        const dy = o.y - n * TB - cy;
        return (
          <Benda key={i} z={p > 0 ? 6 : 3} p={{ x: cx + (dx * Math.cos(sudut) - dy * Math.sin(sudut)) * jari, y: cy + (dx * Math.sin(sudut) + dy * Math.cos(sudut)) * jari + lend * (1 - p), r: -300 * p, s: 1 - 0.55 * p }} w={130} h={n * TB}>
            <Lipatan n={n} w={130} tebal={TB} warnaKain={i % 3 === 1 ? "olive" : "dusty"} />
          </Benda>
        );
      })}
      {/* gamis yang berdatangan dari luar layar */}
      {t > 3.6 && t < 6.2 ? Array.from({ length: 16 }, (_, i) => {
        const p = maju01(t, 3.65 + i * 0.14, 0.4, lurus);
        const o = letak((i * 7) % JUMLAH_TUMPUK);
        return p > 0 && p < 1 ? <Benda key={i} z={5} p={{ x: 1150 + (o.x - 1150) * p, y: 900 + (o.y - 120 - 900) * p - 160 * p * (1 - p), r: 200 * (1 - p), s: 0.8 }} w={150} h={180}><Baju warnaKain={i % 3 === 1 ? "olive" : "dusty"} /></Benda> : null;
      }) : null}
      {/* uang terselip di antara lipatan */}
      {[2, 7, 10, 15, 20].map((i, k) => {
        const d = 13.25 + k * 0.16;
        const p = taruh(t, d, 0.3) * (1 - maju01(t, BALIK, 0.3, cepat));
        const o = letak(i);
        return p > 0 ? <Benda key={i} z={2} p={{ x: o.x - 8 + 3 * Math.sin(t * 24 + k) * (t < 15.4 ? 1 : 0), y: o.y - 62 - 74 * p + 14, r: (k % 2 ? 8 : -8), s: 0.72 }} w={220} h={120} asal="30% 100%"><Uang nominal="Rp" /></Benda> : null;
      })}
      {t > 9.2 ? <div style={{ position: "absolute", inset: 0, zIndex: 7 }}><SariPanggung t={t} p={{ x: 660 + 700 * (1 - maju01(t, 9.3, 0.4)) + 900 * maju01(t, 15.5, 0.4, cepat), y: 1010, s: 1.15 }} raut="lelah" lirik={-1} lirikY={-0.7} miring={t > 13.3 ? 3 * Math.sin(t * 3) : 0} /></div> : null}
      <div style={{ position: "absolute", inset: 0, zIndex: 8 }}>{t > 9.2 ? <div style={{ position: "absolute", left: -500, width: 2100, top: 1300, height: 900, backgroundColor: "#120E4A", borderTop: `12px solid ${warna.navyTerang}` }} /> : null}</div>
      {t < BALIK ? <Benda z={9} p={{ x: 90, y: 1340, s: taruh(t, 4.3, 0.3) * (1 + 0.1 * Math.sin(maju01(t, 11.2, 0.35) * Math.PI)) }} w={440} h={124}><Plakat w={440} h={124} ukuran={68} sorot={t > 11.15}>{t > 11.15 ? "Sisa " : ""}{pcs} pcs</Plakat></Benda> : null}
      {t < 9 ? <Benda z={9} p={{ x: 560, y: 1345, s: taruh(t, 7.0, 0.3), r: -5 + 3 * Math.sin(t * 5) }} w={380} h={112}><Plakat w={380} h={112} ukuran={60}>kira-kira</Plakat></Benda> : null}
    </div>
  );
};

// ───────────────────────── Kejutan: jam mundur, pesanan datang duluan ─────────────────────────

const NAMA = ["Aisyah", "Nia", "Sekar"] as const;
const CAP = 22.95;
const TAGIH = [23.55, 23.75, 23.95] as const;
const GULUNG = [["dusty", 70], ["olive", 214]] as const;
const PesananDulu: React.FC<{ t: number }> = ({ t }) => {
  if (t < 15.6 || t > 25.3) return null;
  const jamIn = taruh(t, 15.7, 0.35);
  const jamOut = maju01(t, 17.25, 0.35, cepat);
  const pergi = maju01(t, 24.65, 0.42, cepat);
  const putar = 12 - 11 * maju01(t, BALIK, 1.3, halus);
  const meja = maju01(t, 17.45, 0.45);
  const isi = [0, 1, 2, 3].map((i) => maju01(t, 19.3 + i * 0.45, 0.42, lurus));
  const denyut = 1 + 0.03 * Math.sin(t * 30) * (t > BALIK && t < 17.2 ? 1 : 0);
  return (
    <div style={{ position: "absolute", inset: 0, zIndex: 10, transform: `translateX(${-1300 * pergi}px)` }}>
      {jamOut < 1 && jamIn > 0 ? <Benda z={9} p={{ x: 405, y: 800, s: 2.5 * jamIn * (1 - jamOut) * denyut }} w={210} h={210}><JamDinding jam={putar} detik={-t * 40} /></Benda> : null}
      {t > 17.4 ? (
        <>
          <div style={{ position: "absolute", inset: 0, transform: `translateY(${900 * (1 - meja)}px)` }}><MejaRendah y={1400} /></div>
          {GULUNG.map(([w, x], i) => <Benda key={w} z={3} p={{ x: x + 620, y: 1120, s: taruh(t, 17.3 + i * 0.14, 0.4) * 0.86 }} w={130} h={340} asal="50% 85%"><GulungKain warnaKain={w} /></Benda>)}
          <Benda z={4} p={{ x: 200 + 1100 * (1 - maju01(t, 17.75, 0.45)), y: 520 }} w={620} h={560}><RekapVarian baris={[...REKAP]} isi={isi} total={maju01(t, 21.25, 0.35)} /></Benda>
          <Benda z={8} p={{ x: 190, y: 700 }} w={640} h={150}><div style={{ display: "flex", justifyContent: "center" }}><div style={{ backgroundColor: maju01(t, CAP, 0.05) > 0 ? "rgba(255,255,255,0.86)" : undefined, padding: "14px 20px", borderRadius: 8, transform: "rotate(-8deg)" }}><Cap p={maju01(t, CAP - 0.12, 0.22, cepat)} ukuran={92} miring={0}>PO ditutup</Cap></div></div></Benda>
        </>
      ) : null}
      {/* pesanan masuk satu per satu ke rekap */}
      {Array.from({ length: 9 }, (_, i) => {
        const d = 18.75 + i * 0.25;
        const p = maju01(t, d, 0.5, halus);
        const kiri = i % 2 === 0;
        const ax = kiri ? -300 : 1120;
        return p > 0 && p < 1 ? <Benda key={i} z={6} p={{ x: ax + (380 - ax) * p, y: 1160 - 340 * p, r: (kiri ? -14 : 14) * (1 - p), s: 1.05 - 0.7 * p }} w={260} h={120}><Pesanan nama={NAMA[i % 3]} /></Benda> : null;
      })}
      {PEMESAN.map(([nama, pcs], i) => {
        const p = maju01(t, TAGIH[i], 0.35);
        return p > 0 ? <Benda key={nama} z={9} p={{ x: [60, 520, 290][i], y: [1110, 1110, 1312][i] + 700 * (1 - p) }} w={440} h={186}><TagihanDp nama={nama} nominal={rp(pcs * DP_PCS)} /></Benda> : null;
      })}
    </div>
  );
};

// ───────────────────────── Caranya: jahit sesuai pesanan ─────────────────────────

const KELUAR = [25.5, 25.95, 26.4, 26.85, 27.3, 27.75] as const;
const Jahit: React.FC<{ t: number }> = ({ t }) => {
  if (t < 24.6 || t > 29.0) return null;
  const m = maju01(t, 24.8, 0.42);
  const pergi = maju01(t, 28.25, 0.42, cepat);
  const jalan = Math.max(0, t - 25.1);
  const naik = Math.round(PESANAN * maju01(t, 25.5, 2.1, lurus));
  return (
    <div style={{ position: "absolute", inset: 0, transform: `translateX(${1300 * (1 - m) - 1300 * pergi}px)` }}>
      <MejaRendah y={1300} />
      <Benda z={4} p={{ x: 420, y: 805 + 3 * Math.sin(t * 60), s: 1.3 }} w={460} h={380} asal="0 0"><MesinJahit putar={jalan * 700} jarum={Math.abs(Math.sin(jalan * 26))} geserKain={jalan * 120} warnaKain={Math.floor(jalan / 0.45) % 2 ? "olive" : "dusty"} /></Benda>
      {KELUAR.map((d, i) => {
        const p = maju01(t, d, 0.42, halus);
        const ke = { x: 60 + (i % 2) * 168, y: 1110 - Math.floor(i / 2) * 192 };
        return p > 0 ? <Benda key={d} z={p < 1 ? 5 : 3} p={{ x: 450 + (ke.x - 450) * p, y: 1120 + (ke.y - 1120) * p - 200 * p * (1 - p), r: -20 * Math.sin(p * Math.PI), s: 0.6 + 0.4 * p }} w={150} h={180}><Barang warnaKain={i % 2 ? "olive" : "dusty"} nama={NAMA[i % 3]} /></Benda> : null;
      })}
      <Benda z={7} p={{ x: 250, y: 1340, s: taruh(t, 25.3, 0.3) * (1 + 0.1 * Math.sin(maju01(t, 27.6, 0.35) * Math.PI)) }} w={520} h={124}><Plakat w={520} h={124} ukuran={68} sorot={t > 27.6}>Pesan {naik} pcs</Plakat></Benda>
    </div>
  );
};

// ───────────────────────── Hasil dan ajakan: rak kecil, teh hangat ─────────────────────────

const ISI_TAMBAH = 31.5;
const KecilSaja: React.FC<{ t: number }> = ({ t }) => {
  if (t < 28.2) return null;
  const m = maju01(t, 28.4, 0.45);
  const n = Math.round(LEBIH * maju01(t, ISI_TAMBAH, 0.95, lurus));
  const kartu = maju01(t, 30.15, 0.4) - maju01(t, 33.15, 0.35, cepat);
  return (
    <div style={{ position: "absolute", inset: 0, transform: `translateX(${1300 * (1 - m)}px)` }}>
      <SariPanggung t={t} p={{ x: 50, y: 800, s: 1.4 }} raut="senang" lirik={0.9} lirikY={t > 33.4 ? 0.4 : -0.1} miring={t > 33.6 ? 2 * Math.sin(t * 1.6) : 0} />
      <MejaRendah y={1300} />
      {kartu > 0 ? (
        <Benda z={6} p={{ x: 110 + 1000 * (1 - kartu), y: 510 }} w={800} h={170}>
          <div style={{ width: 800, height: 170, boxSizing: "border-box", borderRadius: 20, backgroundColor: warna.kertas, padding: "0 30px 0 40px", display: "flex", alignItems: "center", justifyContent: "space-between", color: warna.tinta, whiteSpace: "nowrap", boxShadow: "0 30px 50px -18px rgba(8,6,40,0.85)" }}>
            <div style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 54 }}>Tambahan Stok</div>
            <div style={{ ...gayaJudul, width: 250, height: 112, borderRadius: 14, boxSizing: "border-box", border: `6px solid ${t > ISI_TAMBAH ? warna.navy : warna.mailerTua}`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 62, color: warna.navy, fontVariantNumeric: "tabular-nums" }}>{n} pcs</div>
          </div>
        </Benda>
      ) : null}
      <Benda z={2} p={{ x: 470, y: 800 }} w={480} h={500}><RakBuka w={480} h={500} papan={2} /></Benda>
      {Array.from({ length: LEBIH }, (_, i) => {
        const d = ISI_TAMBAH + 0.1 + i * 0.1;
        const p = maju01(t, d, 0.35, cepat);
        const bar = Math.floor(i / 5);
        return p > 0 ? <Benda key={i} z={3 + (i % 5)} p={{ x: 484 + (i % 5) * 76 + 500 * (1 - p), y: 800 + (bar + 1) * 250 - 9 - 176, r: 20 * (1 - p), s: 1 }} w={150} h={180} asal="50% 100%"><Baju warnaKain={i % 2 ? "olive" : "dusty"} /></Benda> : null;
      })}
      <Benda z={9} p={{ x: 300, y: 1120 + 300 * (1 - maju01(t, 33.7, 0.4)), s: maju01(t, 33.7, 0.1) * 0.9 }} w={190} h={220} asal="50% 100%"><CangkirTeh t={t} /></Benda>
    </div>
  );
};

const Panggung: React.FC<{ t: number }> = ({ t }) => {
  const mundur = maju01(t, 36, 1.7, halus);
  const getar = (t > 3.9 && t < 6 ? 4 * Math.sin(t * 50) : 0) + sentakan(t, 13.3, 12) + (t > BALIK && t < 17.2 ? 7 * Math.sin(t * 46) : 0) + sentakan(t, 17.5, 16) + sentakan(t, CAP + 0.1, 20) + (t > 25.2 && t < 28.2 ? 2 * Math.sin(t * 60) : 0);
  return (
    <AbsoluteFill style={{ transform: `translateY(${getar}px) scale(${1 - 0.04 * mundur})`, transformOrigin: "510px 1180px" }}>
      <Hook t={t} />
      <RakPenuh t={t} />
      <PesananDulu t={t} />
      <Jahit t={t} />
      <KecilSaja t={t} />
    </AbsoluteFill>
  );
};

const EFEK: EfekSuara[] = [
  ["ketuk", 0.35, 0.3, 0.7], ["ketuk", 1.1, 0.34, 0.75], ["ketuk", 1.85, 0.36, 0.7], ["sedot", 2.85, 0.18], ...Array.from({ length: 12 }, (_, i) => ["kertas", 3.8 + i * 0.18, 0.28, 0.9 + (i % 4) * 0.08] as EfekSuara), ["ketuk", 7.05, 0.3],
  ...Array.from({ length: 5 }, (_, i) => ["sedot", 9.05 + i * 0.24, 0.16, 1.2] as EfekSuara), ["salah", 11.2, 0.28], ...[0, 1, 2, 3, 4].map((i) => ["kertas", 13.27 + i * 0.16, 0.34, 1.2] as EfekSuara),
  ["sedot", BALIK, 0.6, 0.7], ...Array.from({ length: 10 }, (_, i) => ["saklar", BALIK + 0.05 + i * 0.12, 0.26, 1.5] as EfekSuara), ["jatuh", 17.45, 0.5], ["kertas", 17.8, 0.36], ...Array.from({ length: 9 }, (_, i) => ["kertas", 18.95 + i * 0.25, 0.26, 1.1 + (i % 3) * 0.1] as EfekSuara), ["bip", 21.3, 0.44, 1.2],
  ["cap", CAP + 0.08, 0.6], ...TAGIH.map((d, i) => ["kertas", d, 0.38, 1 + i * 0.1] as EfekSuara), ["sedot", 24.7, 0.2], ...Array.from({ length: 16 }, (_, i) => ["ketuk", 25.2 + i * 0.18, 0.13, 1.7] as EfekSuara), ...KELUAR.map((d) => ["kertas", d + 0.3, 0.26] as EfekSuara), ["bip", 27.65, 0.4, 1.2],
  ["sedot", 28.3, 0.18], ["kertas", 30.2, 0.3], ...Array.from({ length: LEBIH }, (_, i) => ["ketuk", ISI_TAMBAH + 0.4 + i * 0.1, 0.24, 1 + i * 0.05] as EfekSuara), ["ketuk", 34.0, 0.34, 1.2],
];

export const StokTakutTidakHabis: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  return (
    <Latar varian="navy">
      <Panggung t={t} />
      <Judul t={t} dari={-1} sampai={2.85} baris={["Mau stok banyak,", "takut tidak habis?"]} stabilo="takut" ukuran={100} />
      <Judul t={t} dari={3.2} sampai={6.3} baris={["Langsung jahit", "300 gamis"]} ukuran={106} />
      <Judul t={t} dari={6.4} sampai={8.7} baris={["Jumlahnya", "dikira-kira"]} ukuran={106} />
      <Judul t={t} dari={8.9} sampai={11.05} baris={["Ternyata", "lagi sepi"]} ukuran={106} />
      <Judul t={t} dari={11.15} sampai={13.15} baris={["120 gamis", "masih di rak"]} ukuran={106} />
      <Judul t={t} dari={13.28} sampai={15.5} baris={["Modalnya", "ikut diam"]} ukuran={106} />
      <Judul t={t} dari={15.7} sampai={16.7} baris={["Coba dibalik"]} ukuran={106} />
      <Judul t={t} dari={16.8} sampai={18.9} baris={["PO dibuka dulu"]} ukuran={106} />
      <Judul t={t} dari={19.1} sampai={22.25} baris={["Di Kelolify,", "langsung dihitung"]} ukuran={98} />
      <Judul t={t} dari={22.45} sampai={24.65} baris={["PO ditutup,", "DP ditagih"]} ukuran={106} />
      <Judul t={t} dari={24.85} sampai={28.3} baris={["Baru dijahit,", "sesuai pesanan"]} ukuran={106} />
      <Judul t={t} dari={28.6} sampai={30.05} baris={["Mau dilebihkan", "buat stok?"]} ukuran={106} />
      <Judul t={t} dari={30.15} sampai={33.2} baris={["Isi di", "Tambahan Stok"]} ukuran={106} />
      <Judul t={t} dari={33.5} sampai={A.akhir + 1} baris={["Berapa pcs", "yang belum laku?"]} ukuran={100} />
      <BarisAjakan t={t} pada={36.14} />
      <Audio src={staticFile("suara/konten/R39-mau-stok-banyak-takut-tidak-habis-narasi-laras.mp3")} />
      <DaftarEfek daftar={EFEK} />
      <SisipOutro setelah={DURASI_ISI} />
    </Latar>
  );
};
