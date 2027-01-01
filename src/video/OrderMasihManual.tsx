/**
 * R37 · In this economy, order masih manual? — naskah: `naskah/R37-in-this-economy-order-masih-manual.md`.
 * Episode 37 serial "Sehari Jadi Admin PO". Satu jam `t` (detik) mengikuti kata di narasi jadi. Kejutannya: kertas order
 * yang menumpuk berdiri jadi dua admin kertas, lalu keduanya terlipat jadi satu lembar Rekap Per Varian.
 */
import { memo } from "react";
import { AbsoluteFill, Audio, random, staticFile, useCurrentFrame } from "remotion";
import { detik, FPS, gayaBadan, gayaJudul, gayaSemiPadat, tintaPudar, warna } from "../brand";
import { durasiDenganOutro, Latar, LayarHP, SisipOutro } from "../komponen";
import { bahan, Benda, lintasan, maju01, type Pose, taruh, TitikKlik, Uang } from "../komponen/analogi";
import { Gamis, MejaRendah, Plakat, RekapVarian, TagihanDp } from "./reels/benda";
import { BarisAjakan, cepat, DaftarEfek, type EfekSuara, halus, Judul, KepalaToko, lurus, rp, SariPanggung, sentakan, TombolHP } from "./reels/bersama";

/** Akhir isi: narasi `R37-in-this-economy-order-masih-manual-narasi-laras.mp3` selesai di 40,6 dtk. */
const A = { akhir: 41.1 } as const;
const DURASI_ISI = detik(A.akhir);
export const DURASI_ORDER_MANUAL = durasiDenganOutro(DURASI_ISI);

// ───────────────────────── Data (fiktif) ─────────────────────────

const REKAP = [
  { varian: "Dusty, M", pcs: 24, warnaKain: "dusty" },
  { varian: "Dusty, L", pcs: 31, warnaKain: "dusty" },
  { varian: "Olive, M", pcs: 18, warnaKain: "olive" },
  { varian: "Olive, L", pcs: 13, warnaKain: "olive" },
] as const;
const TOTAL = REKAP.reduce((n, b) => n + b.pcs, 0);
const DP_PCS = 50000;
const PEMESAN = [["Butik Aisyah", 30], ["Gamis Nia", 24], ["Rumah Sekar", 20], ["Toko Rani", 12]] as const;

// ───────────────────────── Benda ─────────────────────────

/** Selembar catatan order tulisan tangan, 190 × 230. */
const Order = memo<{ w?: number }>(({ w = 190 }) => (
  <svg width={w} height={(w * 230) / 190} viewBox="0 0 190 230" style={{ display: "block", overflow: "visible", filter: "drop-shadow(0 8px 10px rgba(8,6,40,0.4))" }} aria-hidden>
    <rect width="190" height="230" rx="4" fill={warna.kertas} />
    <rect x="0" y="0" width="190" height="44" fill={warna.navyLembut} />
    <text x="16" y="33" fontFamily="Inter" fontWeight="700" fontSize="28" fill={warna.navy}>Order</text>
    <path d="M18 76 q14 -12 26 0 t26 0 t26 0 t26 0 M18 112 q14 -12 26 0 t26 0 t26 0 M18 148 q14 -12 26 0 t26 0 t26 0 t26 0 t26 0 M18 184 q14 -12 26 0 t26 0" fill="none" stroke={warna.tinta} strokeWidth="6" strokeLinecap="round" opacity="0.75" />
  </svg>
));
Order.displayName = "Order";

/** Tumpukan kertas order dari samping: `n` lembar setebal 14 px, dasar di bawah kotak. */
const Tumpukan: React.FC<{ n: number; w?: number; tebal?: number; kunci?: string }> = ({ n, w = 300, tebal = 14, kunci = "a" }) => (
  <svg width={w} height={Math.max(1, n * tebal)} viewBox={`0 0 ${w} ${Math.max(1, n * tebal)}`} style={{ display: "block", overflow: "visible" }} aria-hidden>
    {Array.from({ length: n }, (_, i) => {
      const g = (random(`${kunci}${i}`) - 0.5) * 30;
      return <rect key={i} x={g} y={(n - i - 1) * tebal} width={w} height={tebal} rx="2" fill={i % 2 ? warna.kertas : warna.mailer} stroke="#8D8FA8" strokeWidth="2" />;
    })}
  </svg>
);

/** Amplop gaji cokelat, 270 × 170. `uang` 0..1 = lembar uang yang menyembul. */
const AmplopGaji: React.FC<{ uang?: number }> = ({ uang = 1 }) => (
  <div style={{ position: "relative", width: 270, height: 170, filter: "drop-shadow(0 14px 14px rgba(8,6,40,0.5))" }}>
    <div style={{ position: "absolute", left: 25, top: 30 - 74 * uang }}><Uang nominal="Rp" /></div>
    <svg width="270" height="170" viewBox="0 0 270 170" style={{ position: "absolute", inset: 0 }} aria-hidden>
      <rect x="0" y="22" width="270" height="148" rx="8" fill={bahan.kardusTerang} />
      <path d="M0 30 L135 92 L270 30" fill="none" stroke={bahan.kardusGelap} strokeWidth="5" />
    </svg>
    <div style={{ ...gayaJudul, position: "absolute", left: 0, right: 0, top: 92, textAlign: "center", fontSize: 58, lineHeight: 1.1, color: warna.tinta }}>Gaji</div>
  </div>
);

/** Admin dari lembaran kertas order, 280 × 440, dasarnya di bawah kotak. `tadah` 0..1 = tangannya maju minta amplop. */
const AdminKertas: React.FC<{ tadah: number; kunci: string; kedip: number; cermin?: boolean }> = ({ tadah, kunci, kedip, cermin }) => (
  <div style={{ position: "relative", width: 280, height: 440, transform: cermin ? "scaleX(-1)" : undefined }}>
    <div style={{ position: "absolute", left: 30, bottom: 0 }}><Tumpukan n={17} w={220} tebal={15} kunci={kunci} /></div>
    <svg width="280" height="440" viewBox="0 0 280 440" style={{ position: "absolute", inset: 0, overflow: "visible" }} aria-hidden>
      <path d="M62 20 L196 8 L222 34 L214 184 L70 190 Z" fill={warna.kertas} stroke="#8D8FA8" strokeWidth="4" strokeLinejoin="round" />
      <path d="M196 8 L198 36 L222 34 Z" fill={warna.mailerTua} stroke="#8D8FA8" strokeWidth="4" strokeLinejoin="round" />
      <path d="M84 48 q12 -9 22 0 t22 0 t22 0" fill="none" stroke={warna.navyTerang} strokeWidth="5" strokeLinecap="round" opacity="0.5" />
      {[112, 172].map((x) => <ellipse key={x} cx={x} cy="94" rx="10" ry={Math.max(1.5, 13 * (1 - kedip))} fill={warna.tinta} />)}
      <path d="M120 140 L164 140" stroke={warna.tinta} strokeWidth="7" strokeLinecap="round" />
      <path d="M98 68 L122 72 M162 72 L186 66" stroke={warna.tinta} strokeWidth="6" strokeLinecap="round" />
      {/* lengan kertas */}
      <path d={`M52 236 L${24 - 10 * tadah} ${330 - 50 * tadah} L${70 - 70 * tadah} ${380 - 120 * tadah}`} fill="none" stroke="#8D8FA8" strokeWidth="38" strokeLinejoin="round" strokeLinecap="round" />
      <path d={`M52 236 L${24 - 10 * tadah} ${330 - 50 * tadah} L${70 - 70 * tadah} ${380 - 120 * tadah}`} fill="none" stroke={warna.kertas} strokeWidth="30" strokeLinejoin="round" strokeLinecap="round" />
    </svg>
  </div>
);

// ───────────────────────── Hook: tumpukan setinggi dagu, amplop jatuh ─────────────────────────

const JATUH = 1.05;
const Hook: React.FC<{ t: number }> = ({ t }) => {
  if (t > 3.35) return null;
  const pergi = maju01(t, 2.85, 0.4, cepat);
  const goyang = Math.sin(t * 5) * 1.2 + sentakan(t, JATUH, 5);
  const amplop = lintasan(t, [[0.55, { x: -420, y: 900, r: -40 }], [JATUH, { x: 120, y: 1098, r: -7 }, 190]]);
  return (
    <div style={{ position: "absolute", inset: 0, transform: `translateX(${-1300 * pergi}px)` }}>
      <SariPanggung t={t} p={{ x: 300, y: 670, s: 1.75 }} raut={t > JATUH ? "kaget" : "lelah"} lirik={t > JATUH ? -1 : 0} lirikY={0.8} miring={t > JATUH ? 0 : 4} />
      <MejaRendah y={1300} />
      {/* dua menara kertas mengapit, dagunya tersangga kertas */}
      <Benda z={3} p={{ x: 560, y: 1300 - 30 * 14, r: goyang }} w={340} h={30 * 14} asal="50% 100%"><Tumpukan n={30} w={340} kunci="h1" /></Benda>
      <Benda z={2} p={{ x: 330, y: 1300 - 22 * 14, r: -goyang * 0.5 }} w={330} h={22 * 14} asal="50% 100%"><Tumpukan n={22} w={330} kunci="h2" /></Benda>
      <Benda z={4} p={{ x: 640, y: 684, r: -12 + goyang * 1.6 }} w={190} h={230} asal="50% 100%"><Order /></Benda>
      <Benda z={6} p={{ ...amplop, s: 1.25 }} w={270} h={170}><AmplopGaji /></Benda>
      {[0, 1, 2].map((i) => {
        const p = maju01(t, JATUH + i * 0.05, 1.1, lurus);
        return p > 0 && p < 1 ? <Benda key={i} z={5} p={{ x: 380 + i * 160 + 260 * p * (i - 0.6), y: 980 - 260 * p + 900 * p * p, r: 240 * p * (i - 0.5), s: 0.6 }} w={190} h={230}><Order /></Benda> : null;
      })}
    </div>
  );
};

// ───────────────────────── Awal: order menipis tiap bulan, amplop gaji tetap ─────────────────────────

const BULAN = [["Okt", 15], ["Nov", 10], ["Des", 6], ["Jan", 3]] as const;
const KOLOM = (i: number) => 60 + i * 228;
const AMPLOP = [7.2, 7.5, 7.82, 8.2] as const;
const Bulanan: React.FC<{ t: number }> = ({ t }) => {
  if (t < 2.8 || t > 10.3) return null;
  const m = maju01(t, 2.95, 0.42);
  const pergi = maju01(t, 9.7, 0.4, cepat);
  return (
    <div style={{ position: "absolute", inset: 0, transform: `translateX(${1300 * (1 - m) - 1300 * pergi}px)` }}>
      {/* papan atas: order */}
      <div style={{ position: "absolute", left: 30, width: 960, top: 880, height: 26, borderRadius: 6, backgroundColor: warna.navyTerang, zIndex: 3 }} />
      {BULAN.map(([b, n], i) => {
        const tampak = Math.round(n * maju01(t, 3.35 + i * 0.35, 0.45, lurus));
        return (
          <div key={b}>
            {tampak ? <Benda z={2} p={{ x: KOLOM(i) + 14, y: 880 - tampak * 24 }} w={190} h={tampak * 24}><Tumpukan n={tampak} w={190} tebal={24} kunci={b} /></Benda> : null}
            <Benda z={4} p={{ x: KOLOM(i) + 24, y: 922 }} w={170} h={70}><div style={{ ...gayaJudul, width: 170, textAlign: "center", fontSize: 50, color: warna.kertas }}>{b}</div></Benda>
          </div>
        );
      })}
      <Benda z={6} p={{ x: 510, y: 540, s: taruh(t, 4.95, 0.32) }} w={450} h={110}><Plakat w={450} h={110} ukuran={62}>Order: turun</Plakat></Benda>
      {/* meja bawah: amplop yang sama tiap bulan */}
      <MejaRendah y={1240} />
      {AMPLOP.map((d, i) => {
        const p = maju01(t, d - 0.25, 0.27, cepat);
        return p > 0 ? <Benda key={d} z={5} p={{ x: KOLOM(i) - 26 + 420 * (1 - p), y: 1070 - 20 * (1 - p), s: 0.78, r: 24 * (1 - p) + sentakan(t, d, 5) }} w={270} h={170} asal="50% 100%"><AmplopGaji uang={0.75} /></Benda> : null;
      })}
      <Benda z={6} p={{ x: 275, y: 1310, s: taruh(t, 7.85, 0.32) }} w={450} h={110}><Plakat w={450} h={110} ukuran={62}>Gaji: tetap</Plakat></Benda>
    </div>
  );
};

// ───────────────────────── Masalah: kertasnya berdiri jadi admin, lalu terlipat jadi satu rekap ─────────────────────────

const KERJA = [["Salin", 12.74, 60, 220], ["Rekap", 14.02, 300, 240], ["Ketik tagihan", 14.98, 560, 400]] as const;
const BERDIRI = 17.4;
const LIPAT = [20.3, 20.75, 21.2] as const;
const SATU = 21.25;
const BUKA = 21.75;
const HP_MINI = [["Aisyah", 20.75, 90], ["Nia", 20.95, 390], ["Sekar", 21.15, 690]] as const;

const Manual: React.FC<{ t: number }> = ({ t }) => {
  if (t < 9.6 || t > SATU) return null;
  const m = maju01(t, 9.8, 0.42);
  const mundur = maju01(t, 19.15, 0.4, cepat);
  const jumlah = (i: number) => Math.round(3 + 7 * maju01(t, 12.3 + i * 0.3, 3, lurus) + 7 * maju01(t, 16.15, 0.95, lurus));
  const kedip = Math.max(0, 1 - Math.abs((t % 1.7) - 1) / 0.08);
  return (
    <div style={{ position: "absolute", inset: 0, transform: `translateX(${1300 * (1 - m)}px)` }}>
      <div style={{ position: "absolute", inset: 0, transform: `translateX(${-760 * mundur}px)` }}>
        <SariPanggung t={t} p={{ x: 40, y: 800, s: 1.35 }} raut={t > BERDIRI ? "kaget" : "lelah"} lirik={1} lirikY={t > 16 ? -0.2 : 0.9} miring={t < 16 ? 4 * Math.sin(t * 3) : 0} />
        {t < BERDIRI ? <Benda z={4} p={{ x: 120, y: 1120, r: -4 + 2 * Math.sin(t * 14) }} w={190} h={230}><Order /></Benda> : null}
      </div>
      <MejaRendah y={1300} />
      {/* lembar order beterbangan ke dua tumpukan */}
      {t > 11.9 && t < 17.3 ? Array.from({ length: 17 }, (_, i) => {
        const d = i < 8 ? 12.1 + i * 0.5 : 16.05 + (i - 8) * 0.12;
        const p = maju01(t, d, 0.42, lurus);
        const kol = i % 2;
        return p > 0 && p < 1 ? <Benda key={i} z={6} p={{ x: 180 + (290 + 260 * kol) * p, y: 1060 - 300 * p * (1 - p) * 2 + 60 * p, r: 160 * p, s: 0.72 }} w={190} h={230}><Order /></Benda> : null;
      }) : null}
      {[0, 1].map((i) => {
        const x = 410 + i * 272;
        const bangun = taruh(t, BERDIRI + i * 0.3, 0.42);
        const n = jumlah(i);
        if (bangun <= 0) return n ? <Benda key={i} z={3} p={{ x: x + 30, y: 1300 - n * 15 }} w={220} h={n * 15}><Tumpukan n={n} w={220} tebal={15} kunci={`m${i}`} /></Benda> : null;
        const l = LIPAT.filter((d) => t >= d).length;
        const proses = LIPAT.map((d) => maju01(t, d, 0.24, halus));
        const sx = (1 - 0.5 * proses[0]) * (1 - 0.35 * proses[2]);
        const sy = (0.55 + 0.45 * bangun) * (1 - 0.5 * proses[1]) * (1 - 0.3 * proses[2]);
        const kumpul = maju01(t, 20.3, 0.9, halus);
        const lompat = l ? Math.abs(Math.sin(maju01(t, 20.3, 0.9, lurus) * Math.PI * 3)) * 70 : 0;
        return (
          <Benda key={i} z={4 + i} p={{ x: x + (370 - x) * kumpul, y: 860 - lompat - 130 * kumpul, r: (i ? 5 : -5) * Math.sin(maju01(t, 20.3, 0.9, lurus) * Math.PI * 2) + 1.5 * Math.sin(t * 6 + i) }} w={280} h={440} asal="50% 100%">
            <div style={{ transform: `scale(${sx}, ${sy})`, transformOrigin: "50% 100%" }}><AdminKertas tadah={maju01(t, 18.15, 0.3)} kunci={`m${i}`} kedip={kedip} cermin={i === 1} /></div>
          </Benda>
        );
      })}
      {/* amplop yang ikut dibutuhkan */}
      {[0, 1].map((i) => {
        const d = 18.1 + i * 0.25;
        const p = maju01(t, d, 0.35, cepat);
        const lepas = maju01(t, 19.9 + i * 0.1, 0.5, cepat);
        return p > 0 && lepas < 1 ? <Benda key={i} z={8} p={{ x: 395 + i * 300 + 600 * (1 - p) + 900 * lepas, y: 1130 - 160 * (1 - p), r: 30 * (1 - p) + 50 * lepas + (i ? 5 : -5), s: 0.95 }} w={270} h={170}><AmplopGaji uang={0.7} /></Benda> : null;
      })}
      {KERJA.map(([isi, d, x, w]) => <Benda key={isi} z={7} p={{ x, y: 1335 + 900 * maju01(t, 19.1, 0.35, cepat), s: taruh(t, d, 0.3) }} w={w} h={104}><Plakat w={w} h={104} ukuran={54}>{isi}</Plakat></Benda>)}
    </div>
  );
};

/** HP kecil pemesan, 220 × 300. */
const HpMini: React.FC<{ nama: string; tekan: number }> = ({ nama, tekan }) => (
  <div style={{ width: 220, height: 300, borderRadius: 34, boxSizing: "border-box", border: "10px solid #0E0D12", outline: `4px solid ${bahan.logam}`, backgroundColor: warna.kertas, overflow: "hidden", textAlign: "center" }}>
    <div style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 34, lineHeight: "54px", color: warna.kertas, backgroundColor: warna.navy }}>{nama}</div>
    <div style={{ height: 140, display: "flex", justifyContent: "center", paddingTop: 4 }}><Gamis w={116} warnaKain={nama === "Nia" ? "olive" : "dusty"} /></div>
    <div style={{ ...gayaSemiPadat, fontWeight: 700, margin: "8px 14px 0", height: 60, lineHeight: "60px", borderRadius: 10, fontSize: 32, color: warna.kertas, backgroundColor: warna.navyTerang, transform: `scale(${1 - 0.1 * tekan})` }}>Pesan</div>
  </div>
);

const RekapSatu: React.FC<{ t: number }> = ({ t }) => {
  if (t <= SATU || t > 26.9) return null;
  const pergi = maju01(t, 26.25, 0.4, cepat);
  const buka = [maju01(t, BUKA, 0.28, halus), maju01(t, BUKA + 0.28, 0.28, halus)];
  const naik = maju01(t, BUKA - 0.15, 0.5, halus);
  const isi = [0, 1, 2, 3].map((i) => maju01(t, 23.1 + i * 0.5, 0.45, lurus));
  return (
    <div style={{ position: "absolute", inset: 0, transform: `translateX(${-1300 * pergi}px)` }}>
      <MejaRendah y={1300} />
      <Benda z={4} p={{ x: 200, y: 860 - 350 * naik, r: 3 * Math.sin(t * 9) * (1 - buka[1]) }} w={620} h={560} asal="50% 50%">
        <div style={{ transform: `scale(${0.28 + 0.72 * buka[0]}, ${0.24 + 0.76 * buka[1]})`, transformOrigin: "50% 50%" }}>
          <RekapVarian baris={[...REKAP]} isi={isi} total={maju01(t, 25.43, 0.35)} />
          {/* lipatan kertas yang membuka */}
          <div style={{ position: "absolute", inset: 0, width: 620, height: 560, backgroundColor: warna.mailer, opacity: 1 - maju01(t, BUKA + 0.3, 0.3) }} />
        </div>
      </Benda>
      {HP_MINI.map(([nama, d, x], i) => (
        <Benda key={nama} z={3} p={{ x, y: 1160 + 700 * (1 - maju01(t, d, 0.4)), s: 1.0 }} w={220} h={300}><HpMini nama={nama} tekan={Math.sin(maju01(t, 22.75 + i * 0.22, 0.25) * Math.PI)} /></Benda>
      ))}
      {Array.from({ length: 9 }, (_, i) => {
        const d = 22.9 + i * 0.25;
        const p = maju01(t, d, 0.45, halus);
        const x = HP_MINI[i % 3][2] + 15;
        return p > 0 && p < 1 ? <Benda key={i} z={6} p={{ x: x + (400 - x) * p, y: 1180 - 400 * p, s: 0.66 - 0.42 * p, r: (i % 2 ? 20 : -20) * p }} w={190} h={230}><Order /></Benda> : null;
      })}
    </div>
  );
};

// ───────────────────────── Caranya: Tutup PO, tagihan DP keluar dari HP ─────────────────────────

const KLIK = 27.15;
const TAGIH = [27.95, 28.3, 28.65, 29.0] as const;
const HpPo: React.FC<{ t: number }> = ({ t }) => {
  const tutup = t > KLIK + 0.15;
  return (
    <LayarHP jam="20.00" latarLayar={warna.mailer}>
      <KepalaToko judul="Detail PO" />
      <div style={{ padding: "30px 28px 0", color: warna.tinta }}>
        <div style={{ borderRadius: 18, backgroundColor: warna.kertas, padding: "20px 26px 26px" }}>
          <div style={{ height: 400, borderRadius: 14, backgroundColor: warna.navyLembut, display: "flex", justifyContent: "center", alignItems: "center" }}><Gamis w={330} /></div>
          <div style={{ ...gayaJudul, fontSize: 62, marginTop: 18 }}>Gamis Raya</div>
          <div style={{ ...gayaBadan, fontSize: 46, color: tintaPudar(0.75) }}>4 pemesan · {TOTAL} pcs</div>
          <div style={{ ...gayaSemiPadat, fontWeight: 700, display: "inline-block", fontSize: 46, marginTop: 16, padding: "10px 24px", borderRadius: 12, color: tutup ? warna.kertas : warna.tinta, backgroundColor: tutup ? warna.navy : warna.mailerTua }}>{tutup ? "PO ditutup" : "PO dibuka"}</div>
        </div>
        <TombolHP aktif={!tutup} tinggi={150} style={{ marginTop: 34, fontSize: 64, transform: `scale(${1 - 0.07 * Math.sin(maju01(t, KLIK - 0.08, 0.25) * Math.PI)})` }}>Tutup PO</TombolHP>
      </div>
    </LayarHP>
  );
};

const TutupPo: React.FC<{ t: number }> = ({ t }) => {
  if (t < 26.2 || t > 32.1) return null;
  const m = maju01(t, 26.35, 0.42);
  const pergi = maju01(t, 31.45, 0.4, cepat);
  return (
    <div style={{ position: "absolute", inset: 0, transform: `translateX(${-1300 * pergi}px)` }}>
      <Benda z={4} p={{ x: 50 + 1200 * (1 - m), y: 530, s: 0.66, r: sentakan(t, KLIK + 0.1, 1.5) }} w={660} h={1360} asal="0 0"><HpPo t={t} /></Benda>
      <Benda z={6} p={{ x: 50 + 330 * 0.66, y: 530 + 940 * 0.66 }} w={1} h={1}><TitikKlik t={t} klik={KLIK} /></Benda>
      {PEMESAN.map(([nama, pcs], i) => {
        const p = maju01(t, TAGIH[i], 0.45);
        return p > 0 ? <Benda key={nama} z={p < 0.5 ? 3 : 5} p={{ x: 160 + 360 * p, y: 820 + (530 + i * 212 - 820) * p, s: 0.4 + 0.6 * p, r: -14 * (1 - p) }} w={440} h={186}><TagihanDp nama={nama} nominal={rp(pcs * DP_PCS)} cek={taruh(t, 30.5 + i * 0.16, 0.3)} /></Benda> : null;
      })}
    </div>
  );
};

// ───────────────────────── Hasil dan ajakan: order ramai, tetap satu amplop ─────────────────────────

const Lega: React.FC<{ t: number }> = ({ t }) => {
  if (t < 31.4) return null;
  const m = maju01(t, 31.6, 0.45);
  const ajak = maju01(t, 35.6, 0.6, halus);
  const isi = 1.7 * maju01(t, 32.6, 2.6, lurus);
  const pesawat = lintasan(t, [[37.0, { x: 1150, y: 700, r: -10 }], [37.9, { x: 520, y: 640, r: -4 }, 60], [38.75, { x: 640, y: 1330, r: 6 }]]);
  const balik = t < 37.9 ? -1 : 1;
  return (
    <div style={{ position: "absolute", inset: 0, transform: `translateX(${1300 * (1 - m)}px)` }}>
      <SariPanggung t={t} p={{ x: 50 + 30 * ajak, y: 800, s: 1.4 }} raut="senang" lirik={t > 37 && t < 38 ? 1 : 0.7} lirikY={t > 37.2 && t < 38.3 ? -0.8 : 0.2} />
      <MejaRendah y={1300} />
      <Benda z={4} p={{ x: 120, y: 1150 }} w={270} h={170}><AmplopGaji uang={0.7} /></Benda>
      <Benda z={3} p={lintasan(t, [[35.5, { x: 466, y: 690, s: 0.8 }], [36.1, { x: 480, y: 898, s: 0.7 }]]) as Pose} w={620} h={560} asal="0 0"><RekapVarian baris={[...REKAP]} isi={[isi, isi, isi, isi]} total={isi > 0 ? 1 : 0} produk="Tunik Kanaya" /></Benda>
      {/* order berdatangan rapi, satu per satu masuk ke rekap */}
      {Array.from({ length: 9 }, (_, i) => {
        const p = maju01(t, 32.35 + i * 0.3, 0.6, halus);
        return p > 0 && p < 1 ? <Benda key={i} z={5} p={{ x: 1100 - 420 * p, y: 560 + 200 * p, s: 0.95 - 0.5 * p, r: 10 * (1 - p), o: 1 - maju01(p, 0.85, 0.15) }} w={190} h={230}><Order /></Benda> : null;
      })}
      {t > 37 ? (
        <Benda z={8} p={pesawat} w={200} h={90}>
          <svg width="200" height="90" viewBox="0 0 200 90" style={{ display: "block", overflow: "visible", transform: `scaleX(${balik})` }} aria-hidden>
            <path d="M0 20 L200 44 L64 58 Z" fill={warna.kertas} /><path d="M0 20 L64 58 L56 88 L84 62 Z" fill={warna.mailerTua} /><path d="M64 58 L200 44 L84 62 Z" fill="#8D8FA8" />
          </svg>
        </Benda>
      ) : null}
    </div>
  );
};

const Panggung: React.FC<{ t: number }> = ({ t }) => {
  const mundur = maju01(t, 38.6, 1.7, halus);
  const getar = sentakan(t, JATUH, 20) + AMPLOP.reduce((n, d) => n + sentakan(t, d, 6), 0) + sentakan(t, BERDIRI + 0.15, 18) + sentakan(t, BERDIRI + 0.45, 18) + LIPAT.reduce((n, d) => n + sentakan(t, d + 0.1, 12), 0) + sentakan(t, 25.45, 8);
  return (
    <AbsoluteFill style={{ transform: `translateY(${getar}px) scale(${1 - 0.04 * mundur})`, transformOrigin: "510px 1180px" }}>
      <Hook t={t} />
      <Bulanan t={t} />
      <Manual t={t} />
      <RekapSatu t={t} />
      <TutupPo t={t} />
      <Lega t={t} />
    </AbsoluteFill>
  );
};

const EFEK: EfekSuara[] = [
  ["kertas", 0.1, 0.3], ["sedot", 0.6, 0.3], ["jatuh", JATUH, 0.56], ["kertas", 1.2, 0.34, 1.2], ["sedot", 2.85, 0.18],
  ...BULAN.map((_, i) => ["kertas", 3.4 + i * 0.35, 0.36, 1 + i * 0.1] as EfekSuara), ["ketuk", 5.0, 0.3], ...AMPLOP.map((d) => ["ketuk", d, 0.44, 0.8] as EfekSuara), ["ketuk", 7.9, 0.28], ["sedot", 9.7, 0.18],
  ...KERJA.map(([, d], i) => ["cap", d, 0.34, 1 + i * 0.06] as EfekSuara), ...Array.from({ length: 5 }, (_, i) => ["kertas", 12.3 + i, 0.2, 1.1] as EfekSuara), ...Array.from({ length: 5 }, (_, i) => ["kertas", 16.1 + i * 0.2, 0.34, 1.2] as EfekSuara),
  ["jatuh", BERDIRI + 0.1, 0.46, 1.2], ["jatuh", BERDIRI + 0.4, 0.46, 1.3], ["kertas", 18.4, 0.32], ["kertas", 18.65, 0.32], ["sedot", 19.15, 0.2],
  ...LIPAT.map((d, i) => ["kertas", d, 0.56, 0.8 + i * 0.12] as EfekSuara), ["kertas", BUKA, 0.5, 1.2], ["kertas", BUKA + 0.28, 0.5, 1.3], ...Array.from({ length: 8 }, (_, i) => ["ketuk", 23.15 + i * 0.25, 0.22, 1.2 + i * 0.03] as EfekSuara), ["bip", 25.45, 0.46, 1.2],
  ["sedot", 26.3, 0.2], ["saklar", KLIK, 0.5], ...TAGIH.map((d, i) => ["kertas", d, 0.42, 1 + i * 0.07] as EfekSuara), ...PEMESAN.map((_, i) => ["bip", 30.52 + i * 0.16, 0.26, 1.2 + i * 0.08] as EfekSuara), ["sedot", 31.45, 0.18],
  ...Array.from({ length: 9 }, (_, i) => ["kertas", 32.75 + i * 0.3, 0.2, 1.2] as EfekSuara), ["sedot", 37.1, 0.34, 0.9], ["ketuk", 38.72, 0.3, 1.3],
];

export const OrderMasihManual: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  return (
    <Latar varian="navy">
      <Panggung t={t} />
      <Judul t={t} dari={-1} sampai={2.9} baris={["In this economy,", "order masih", "manual?"]} stabilo="manual?" ukuran={100} />
      <Judul t={t} dari={3.25} sampai={6.6} baris={["Daya beli", "lagi turun"]} ukuran={106} />
      <Judul t={t} dari={6.75} sampai={9.75} baris={["Gaji tetap", "harus dibayar"]} ukuran={106} />
      <Judul t={t} dari={10.0} sampai={16.05} baris={["Kerjanya", "masih manual"]} ukuran={106} />
      <Judul t={t} dari={16.15} sampai={19.15} baris={["Ramai sedikit,", "tambah orang"]} ukuran={106} />
      <Judul t={t} dari={19.35} sampai={22.85} baris={["Di Kelolify,", "reseller pesan sendiri"]} ukuran={84} />
      <Judul t={t} dari={23.0} sampai={26.3} baris={["Jumlahnya", "langsung terhitung"]} ukuran={96} />
      <Judul t={t} dari={26.5} sampai={30.05} baris={["PO ditutup,", "tagihan DP jadi"]} ukuran={106} />
      <Judul t={t} dari={30.15} sampai={31.45} baris={["Sari tinggal cek"]} ukuran={106} />
      <Judul t={t} dari={31.8} sampai={33.5} baris={["Nanti order", "ramai lagi"]} ukuran={106} />
      <Judul t={t} dari={33.6} sampai={35.75} baris={["Tidak buru-buru", "tambah admin"]} ukuran={106} />
      <Judul t={t} dari={36.0} sampai={A.akhir + 1} baris={["Apa yang", "masih manual?"]} ukuran={106} />
      <BarisAjakan t={t} pada={38.78} />
      <Audio src={staticFile("suara/konten/R37-in-this-economy-order-masih-manual-narasi-laras.mp3")} />
      <DaftarEfek daftar={EFEK} />
      <SisipOutro setelah={DURASI_ISI} />
    </Latar>
  );
};
