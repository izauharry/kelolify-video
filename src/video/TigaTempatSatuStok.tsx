/**
 * R11 · Tiga tempat, satu stok — naskah: `naskah/R11-tiga-tempat-satu-stok.md`. Episode 11 serial "Sehari Jadi Admin PO".
 * Satu jam `t` (detik) mengikuti kata di narasi jadi. Kejutannya: tiga ember dengan angka stok berbeda bertabrakan,
 * jadi satu ember besar, lalu angka yang sama mengalir ke tiga tempat jualan.
 */
import { memo } from "react";
import { AbsoluteFill, Audio, staticFile, useCurrentFrame } from "remotion";
import { detik, FPS, gayaBadan, gayaJudul, gayaSemiPadat, tintaPudar, warna } from "../brand";
import { durasiDenganOutro, Latar, LayarHP, SisipOutro } from "../komponen";
import { Benda, BukuKecil, CangkirTeh, Kardus, lintasan, maju01, type RautSari, taruh, TitikKlik } from "../komponen/analogi";
import { KartuAngka, MERAH } from "./reels/benda";
import { BarisAjakan, cepat, DaftarEfek, type EfekSuara, halus, Judul, KepalaToko, lurus, Meja, SariPanggung, sentakan } from "./reels/bersama";

/** Awal adegan dari waktu kata `R11-tiga-tempat-satu-stok-narasi-laras.mp3` (36,99 dtk). */
const A = { masalah: 2.75, puncak: 9.4, lupa: 12.95, balik: 16.4, satu: 21.9, hasil: 29.1, ajakan: 32.85, akhir: 37.4 } as const;
const DURASI_ISI = detik(A.akhir);
export const DURASI_TIGA_TEMPAT = durasiDenganOutro(DURASI_ISI);

/** Kolom 280 px. Angka awal sengaja berbeda: catatannya terpisah. */
const TEMPAT = [
  { nama: "Shopee", x: 64, awal: 12, sebut: 4.05 },
  { nama: "TikTok Shop", x: 364, awal: 9, sebut: 4.85 },
  { nama: "Toko online", x: 664, awal: 14, sebut: 5.9 },
] as const;

// ───────────────────────── Ember dan keran ─────────────────────────

const AIR = "#8FB6F2";
/** Ember bening 280 × 300 berisi air. `isi` 0..1; `goyang` px; angka stok di label depannya. */
const Ember: React.FC<{ t: number; isi: number; goyang?: number; angka: number; merah?: boolean; sorot?: boolean }> = ({ t, isi, goyang = 5, angka, merah, sorot }) => {
  const y = 282 - 236 * isi;
  const a = Math.sin(t * 7) * goyang;
  return (
    <div style={{ position: "relative", width: 280, height: 300 }}>
      <svg width="280" height="300" viewBox="0 0 280 300" style={{ position: "absolute", inset: 0, overflow: "visible" }} aria-hidden>
        <ellipse cx="140" cy="294" rx="122" ry="12" fill="rgba(8,6,40,0.45)" />
        <path d="M14 34 L266 34 L238 288 Q236 296 226 296 L54 296 Q44 296 42 288 Z" fill="rgba(255,255,255,0.16)" />
        <clipPath id="ember"><path d="M18 36 L262 36 L234 286 Q232 291 226 291 L54 291 Q48 291 46 286 Z" /></clipPath>
        <g clipPath="url(#ember)">
          <path d={`M0 ${y + a} Q70 ${y - 14 + a} 140 ${y} T280 ${y - a} L280 300 L0 300 Z`} fill={AIR} />
          <path d={`M0 ${y + 14 - a} Q70 ${y + 30} 140 ${y + 14} T280 ${y + 14 + a} L280 300 L0 300 Z`} fill="#6D98E0" opacity="0.7" />
        </g>
        <path d="M14 34 L42 288 Q44 296 54 296 L226 296 Q236 296 238 288 L266 34" fill="none" stroke={warna.kertas} strokeWidth="9" strokeLinejoin="round" />
        <rect x="4" y="20" width="272" height="24" rx="12" fill={warna.kertas} />
      </svg>
      <div style={{ ...gayaJudul, position: "absolute", left: 62, top: 110, width: 156, height: 130, borderRadius: 14, backgroundColor: merah ? MERAH : sorot ? warna.stabilo : warna.kertas, color: merah ? warna.kertas : sorot ? warna.tinta : warna.navy, fontSize: 104, lineHeight: "124px", textAlign: "center", fontVariantNumeric: "tabular-nums", letterSpacing: "-0.04em" }}>{angka}</div>
    </div>
  );
};

const Keran = memo(() => (
  <svg width="170" height="130" viewBox="0 0 170 130" style={{ display: "block", overflow: "visible" }} aria-hidden>
    <rect x="62" y="0" width="46" height="12" rx="6" fill={warna.kertas} />
    <rect x="79" y="8" width="12" height="28" fill={warna.mailerTua} />
    <path d="M0 34 L108 34 Q150 34 150 78 L150 108 L104 108 L104 84 Q104 76 94 76 L0 76 Z" fill={warna.mailer} />
    <path d="M0 62 L98 62 Q122 62 122 84 L122 108 L104 108 L104 84 Q104 76 94 76 L0 76 Z" fill={warna.mailerTua} />
    <rect x="97" y="102" width="60" height="16" rx="6" fill={warna.kertas} />
  </svg>
));
Keran.displayName = "Keran";

const Pancuran: React.FC<{ t: number; i: number; naik: number; alir: number; sampai: number }> = ({ t, i, naik, alir, sampai }) => {
  const x = TEMPAT[i].x;
  const lebar = 30 + Math.sin(t * 18 + i * 2) * 4;
  return (
    <>
      {alir > 0 ? <div style={{ position: "absolute", left: x + 139 - lebar / 2, width: lebar, top: 604, height: (sampai - 604) * alir, backgroundColor: AIR, borderRadius: 14 }}><div style={{ width: 8, height: "100%", marginLeft: 6, borderRadius: 4, backgroundColor: warna.kertas, opacity: 0.6 }} /></div> : null}
      <Benda p={{ x: x + 12, y: 492 - 700 * naik }} w={170} h={130}><Keran /></Benda>
    </>
  );
};

// ───────────────────────── Angka tiap ember sepanjang adegan 1–3 ─────────────────────────

/** Shopee laku 1 (10.3), Sari menyusul ke dua ember lain; sesudah itu makin cepat, dan ember ketiga terlupa di angka 3. */
const UBAH = [
  { i: 0, pada: 10.3 }, { i: 1, pada: 11.25 }, { i: 2, pada: 12.1 },
];
const angkaEmber = (i: number, t: number) => {
  const T = TEMPAT[i];
  let n: number = T.awal - UBAH.filter((u) => u.i === i && t > u.pada).length;
  const u = maju01(t, 12.75, i === 2 ? 0.7 : 1.25, lurus);
  n = Math.round(n + ((i === 2 ? 3 : 0) - n) * u);
  return n;
};

const PESAN = [14.75, 15.05, 15.35, 15.65, 15.95];
const TigaEmber: React.FC<{ t: number }> = ({ t }) => {
  if (t > 16.95) return null;
  const turun = maju01(t, 16.35, 0.5, cepat) * 1300;
  const alir = 1 - maju01(t, 2.2, 0.3);
  const naik = maju01(t, 2.4, 0.4, cepat);
  const luap = maju01(t, 14.9, 0.5);
  return (
    <div style={{ position: "absolute", inset: 0, transform: `translateY(${turun}px)` }}>
      {TEMPAT.map((T, i) => {
        const n = angkaEmber(i, t);
        const pukul = UBAH.filter((u) => u.i === i).reduce((s, u) => s + Math.sin(maju01(t, u.pada, 0.3, lurus) * Math.PI), 0);
        const lupa = i === 2 && t > 13.5;
        const isi = i === 2 && lupa ? 0.21 + 0.8 * maju01(t, 13.9, 1.0, halus) : Math.min(0.98, 0.06 + n / 16);
        return (
          <div key={T.nama}>
            {naik < 1 ? <Pancuran t={t} i={i} naik={naik} alir={alir} sampai={1150 - 236 * isi} /> : null}
            <Benda z={3} p={{ x: T.x, y: 876, s: 1 + 0.07 * pukul, r: lupa ? Math.sin(t * 30) * 1.6 * luap : 0 }} w={280} h={300}><Ember t={t + i} isi={isi} goyang={t < 2.6 ? 9 : 4} angka={n} merah={lupa} sorot={pukul > 0.15} /></Benda>
            {/* label tempat jualan dan buku catatannya di muka meja */}
            {t > T.sebut - 0.1 ? <Benda z={4} p={{ x: T.x - 6, y: 1200, s: taruh(t, T.sebut, 0.3) }} w={292} h={84}><div style={{ ...gayaSemiPadat, fontWeight: 700, height: 84, borderRadius: 12, backgroundColor: warna.kertas, color: warna.tinta, fontSize: 45, display: "flex", alignItems: "center", justifyContent: "center", whiteSpace: "nowrap" }}>{T.nama}</div></Benda> : null}
            {t > 7.4 ? <Benda z={3} p={{ x: T.x + 75, y: 1312 + (1 - taruh(t, 7.5 + i * 0.4, 0.35)) * 700, r: (i - 1) * 4 }} w={130} h={164}><BukuKecil judul={["Stok 1", "Stok 2", "Stok 3"][i]} /></Benda> : null}
          </div>
        );
      })}
      {/* ember terlupa meluap */}
      {luap > 0 ? (
        <>
          {[0, 1, 2, 3, 4, 5].map((k) => {
            const d = (t * 1.6 + k / 6) % 1;
            const sisi = k % 2 ? 1 : -1;
            return <div key={k} style={{ position: "absolute", zIndex: 5, left: 804 + sisi * (128 + d * 60) - 15, top: 890 + 330 * d * d - 60 * d, width: 30, height: 40, borderRadius: "50% 50% 50% 50% / 65% 65% 38% 38%", backgroundColor: AIR, opacity: luap * (1 - d * 0.6) }} />;
          })}
          <div style={{ position: "absolute", zIndex: 2, left: 804 - 210 * luap, width: 420 * luap, top: 1156, height: 34, borderRadius: 17, backgroundColor: AIR, opacity: 0.9 }} />
        </>
      ) : null}
      {/* pesanan yang jatuh ke ember: satu di Shopee, lalu bertubi-tubi di ember yang terlupa */}
      {[{ x: 74, pada: 9.75, teks: "Laku 1" }, ...PESAN.map((pada, k) => ({ x: 640 + (k % 3) * 22, pada, teks: "Dipesan" }))].map((c, k) => {
        const u = maju01(t, c.pada, 0.55, halus);
        return u > 0 && u < 1 ? <Benda key={k} z={2} p={{ x: c.x + (k ? 260 : -460) * (1 - u), y: 640 + 230 * u - 120 * Math.sin(u * Math.PI), r: (1 - u) * (k ? 14 : -14) }} w={260} h={96}><div style={{ ...gayaJudul, height: 96, borderRadius: 14, backgroundColor: warna.stabilo, color: warna.tinta, fontSize: 52, display: "flex", alignItems: "center", justifyContent: "center" }}>{c.teks}</div></Benda> : null;
      })}
    </div>
  );
};

// ───────────────────────── Hubungkan, tautkan (HP) ─────────────────────────

const SAMBUNG = [18.45, 19.1] as const;
const TAUT = [20.45, 20.95] as const;
const LayarHubung: React.FC<{ t: number }> = ({ t }) => (
  <div style={{ position: "absolute", inset: "70px 0 0 0", backgroundColor: warna.mailer, overflow: "hidden" }}>
    <KepalaToko judul="Kelolify" />
    {[0, 1].map((i) => {
      const nyala = t > SAMBUNG[i];
      return (
        <div key={i} style={{ position: "relative", height: 210, margin: "24px 24px 0", padding: "26px 28px", boxSizing: "border-box", borderRadius: 16, backgroundColor: warna.kertas }}>
          <div style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 52 }}>{TEMPAT[i].nama}</div>
          <div style={{ ...gayaSemiPadat, fontWeight: 700, marginTop: 16, height: 84, borderRadius: 12, fontSize: 44, display: "flex", alignItems: "center", justifyContent: "center", backgroundColor: nyala ? "#DDF0E1" : warna.navy, color: nyala ? "#1E5E2B" : warna.kertas }}>{nyala ? "Terhubung" : "Hubungkan"}</div>
          <div style={{ position: "absolute", left: "74%", top: "72%" }}><TitikKlik t={t} klik={SAMBUNG[i]} /></div>
        </div>
      );
    })}
    <div style={{ margin: "24px 24px 0", padding: "26px 28px 30px", borderRadius: 16, backgroundColor: warna.kertas, opacity: maju01(t, 19.75, 0.3), transform: `translateY(${(1 - maju01(t, 19.75, 0.35)) * 60}px)` }}>
      <div style={{ ...gayaBadan, fontWeight: 600, fontSize: 40, color: tintaPudar(0.7) }}>Tautkan produk</div>
      <div style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 56, marginTop: 4 }}>Gamis Safira</div>
      {[0, 1].map((i) => {
        const m = maju01(t, TAUT[i], 0.35, halus);
        return (
          <div key={i} style={{ display: "flex", alignItems: "center", marginTop: 18, height: 84, borderRadius: 12, backgroundColor: m > 0.6 ? warna.stabilo : warna.mailer, padding: "0 24px", ...gayaSemiPadat, fontWeight: 700, fontSize: 44, color: warna.tinta }}>
            <span style={{ flex: 1 }}>{TEMPAT[i].nama}</span>
            <svg width="96" height="48" viewBox="0 0 96 48" style={{ overflow: "visible" }} aria-hidden>
              {[-1, 1].map((s) => <rect key={s} x={48 + (s < 0 ? -44 : -4) + s * 16 * (1 - m)} y="10" width="48" height="28" rx="14" fill="none" stroke={warna.navy} strokeWidth="8" />)}
            </svg>
          </div>
        );
      })}
    </div>
  </div>
);

const HpHubung: React.FC<{ t: number }> = ({ t }) => {
  if (t < 16.6 || t > 22.4) return null;
  const p = lintasan(t, [[16.7, { x: 246, y: 1980, s: 0.8, r: 5 }], [17.3, { x: 246, y: 510, s: 0.8 }], [21.6, { x: 246, y: 510, s: 0.8 }], [22.1, { x: 246, y: 2000, s: 0.8, r: -5 }]]);
  return <Benda z={3} p={p} w={660} h={1360} asal="0 0"><LayarHP jam="10.20" latarLayar={warna.mailer}><LayarHubung t={t} /></LayarHP></Benda>;
};

// ───────────────────────── Kejutan: tiga ember jadi satu ─────────────────────────

const TABRAK = 22.6;
const POTONG = 24.2;
/** Detik angka baru sampai ke kartu tiap tempat. */
const SAMPAI = [27.35, 28.0, 25.1] as const;
const KARTU_Y = 1230;

const Menyatu: React.FC<{ t: number }> = ({ t }) => {
  if (t < 21.8) return null;
  const jadi = t > TABRAK;
  const pindah = maju01(t, 29.1, 0.6, halus);
  const denyut = 0.12 * Math.sin(maju01(t, TABRAK, 0.35, lurus) * Math.PI) + 0.07 * Math.sin(maju01(t, POTONG, 0.35, lurus) * Math.PI);
  const n = t > POTONG ? 11 : 12;
  const dus = lintasan(t, [[22.75, { x: -420, y: 760, s: 0.62 }], [23.3, { x: 0, y: 760, s: 0.62 }], [24.35, { x: 0, y: 760, s: 0.62 }], [24.9, { x: -480, y: 760, s: 0.62 }]]);
  return (
    <>
      {jadi ? null : TEMPAT.map((T, i) => {
        const u = maju01(t, 21.8 + 0.04 * i, TABRAK - 21.8 - 0.04 * i, (n) => 0.25 * n + 0.75 * n ** 3);
        const asal = [{ x: -300, y: 760 }, { x: 370, y: 1700 }, { x: 1060, y: 760 }][i];
        return <Benda key={T.nama} z={3} p={{ x: asal.x + (370 - asal.x) * u, y: asal.y + (720 - asal.y) * u, r: (1 - u) * (i - 1) * 30, s: 1 + 0.2 * u }} w={280} h={300}><Ember t={t} isi={0.3 + i * 0.2} angka={T.awal} /></Benda>;
      })}
      {jadi ? (
        <>
          {t < TABRAK + 0.7 ? Array.from({ length: 14 }, (_, k) => {
            const d = t - TABRAK;
            const sudut = (k / 14) * Math.PI * 2;
            return <div key={k} style={{ position: "absolute", left: 495 + Math.cos(sudut) * 900 * d, top: 760 + Math.sin(sudut) * 520 * d + 900 * d * d, width: 34, height: 34, borderRadius: 17, backgroundColor: AIR, opacity: 1 - d / 0.7 }} />;
          }) : null}
          {t > 24.4 && pindah < 0.5 ? (
            <svg width="1080" height="1920" style={{ position: "absolute", left: 0, top: 0, overflow: "visible", opacity: 1 - pindah * 2 }} aria-hidden>
              {TEMPAT.map((T, i) => {
                const m = maju01(t, SAMPAI[i] - 0.6, 0.6, lurus);
                const x = T.x + 140;
                const d = `M510 1050 L510 1130 ${x === 504 ? "" : `Q510 1150 ${510 + Math.sign(x - 510) * 20} 1150 L${x} 1150`} L${x === 504 ? 510 : x} ${KARTU_Y}`;
                return (
                  <g key={T.nama} fill="none" strokeLinejoin="round">
                    <path d={d} stroke="rgba(255,255,255,0.28)" strokeWidth="26" />
                    {m > 0 ? <path d={d} stroke={AIR} strokeWidth="18" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - m} /> : null}
                  </g>
                );
              })}
            </svg>
          ) : null}
          <Benda z={3} p={{ x: 370 + 300 * pindah, y: 662 + 196 * pindah, s: (1.42 - 0.42 * pindah) * (1 + denyut) }} w={280} h={300}><Ember t={t} isi={t > POTONG ? 0.66 : 0.74} goyang={3 + 16 * Math.max(0, 1 - Math.abs(t - TABRAK - 0.3)) + 10 * Math.max(0, 1 - Math.abs(t - POTONG - 0.2) * 1.5)} angka={n} sorot={t > POTONG} /></Benda>
          {/* pesanan siap dikirim */}
          {t > 22.7 && t < 25 ? <Benda z={4} p={dus} w={440} h={360} asal="0 50%"><Kardus buka={0} isi="" judul="" muka={<div style={{ position: "absolute", left: 50, top: 150, width: 340 }}><div style={{ ...gayaJudul, fontSize: 62, textAlign: "center", lineHeight: 1.05, padding: "16px 0 22px", backgroundColor: warna.kertas, borderRadius: 6, color: warna.navy }}>Siap<br />dikirim</div></div>} /></Benda> : null}
          {t > POTONG && t < POTONG + 0.9 ? <Benda z={6} p={{ x: 760, y: 700 - 120 * maju01(t, POTONG, 0.8), o: 1 - maju01(t, POTONG + 0.5, 0.35) }} w={170} h={120}><div style={{ ...gayaJudul, fontSize: 130, color: warna.stabilo }}>−1</div></Benda> : null}
        </>
      ) : null}
      {t > 23.0 ? TEMPAT.map((T, i) => {
        const baru = t > SAMPAI[i];
        const d = 0.09 * Math.sin(maju01(t, SAMPAI[i], 0.35, lurus) * Math.PI);
        return <Benda key={T.nama} z={4} p={{ x: T.x - 4, y: KARTU_Y + (1 - taruh(t, 23.1 + i * 0.12, 0.35)) * 800, s: 1 + d }} w={288} h={230}><KartuAngka judul={T.nama} angka={baru ? 11 : 12} w={288} h={230} ukuran={134} ukuranJudul={42} sorot={baru && t < SAMPAI[i] + 0.6} /></Benda>;
      }) : null}
    </>
  );
};

// ───────────────────────── Panggung ─────────────────────────

const Panggung: React.FC<{ t: number }> = ({ t }) => {
  const mundur = maju01(t, A.ajakan, 1.4, halus);
  // Sari mendatangi ember yang sedang diubah angkanya; makin lama makin cepat, lalu ember ketiga terlewat
  const lari = t > 12.75 && t < 14.1 ? 165 - 165 * Math.cos((t - 12.75) * 14) : null;
  const jalan = lintasan(t, [[2.7, { x: 335, y: 1200, s: 1.3 }], [3.25, { x: 335, y: 530, s: 1.3 }], [9.6, { x: 335, y: 530, s: 1.3 }], [10.15, { x: 40, y: 530, s: 1.3 }], [10.75, { x: 40, y: 530, s: 1.3 }], [11.2, { x: 335, y: 530, s: 1.3 }], [11.55, { x: 335, y: 530, s: 1.3 }], [12.05, { x: 630, y: 530, s: 1.3 }], [12.3, { x: 630, y: 530, s: 1.3 }], [12.7, { x: 40, y: 530, s: 1.3 }], [14.1, { x: 40, y: 530, s: 1.3 }], [14.6, { x: 190, y: 530, s: 1.3 }], [16.3, { x: 190, y: 530, s: 1.3 }], [16.8, { x: 190, y: 1900, s: 1.3 }], [29.1, { x: 230, y: 1900, s: 1.35 }], [29.75, { x: 230, y: 640, s: 1.35 }]]);
  const sari = lari === null ? jalan : { ...jalan, x: 40 + lari };
  let raut: RautSari = "biasa";
  if (t > 7.4) raut = "lelah";
  if (t > 12.7 && t < 17) raut = "kaget";
  if (t > 20) raut = "senang";
  const lirik = t < 7 ? Math.sin(t * 2.5) : t > 13.9 && t < 17 ? 1 : 0;
  const turunMeja = 1000 * (maju01(t, 16.4, 0.5, halus) - maju01(t, 29.0, 0.55, halus));
  const getar = sentakan(t, TABRAK, 20) + sentakan(t, POTONG, 7) + UBAH.reduce((s, u) => s + sentakan(t, u.pada, 4), 0);
  const buku = maju01(t, 30.9, 0.55, cepat);
  return (
    <AbsoluteFill style={{ transform: `translateY(${getar}px) scale(${1 - 0.1 * mundur})`, transformOrigin: "510px 1180px" }}>
      {(t > 2.6 && t < 17) || t > 29 ? <SariPanggung t={t} p={sari} raut={raut} lirik={lirik} lirikY={t > 3 && t < 17 ? 1 : 0} miring={lari === null ? 0 : Math.sin(t * 14) * 6} /> : null}
      <div style={{ position: "absolute", inset: 0, transform: `translateY(${turunMeja}px)` }}><Meja /></div>
      <TigaEmber t={t} />
      <HpHubung t={t} />
      <Menyatu t={t} />
      {t > 29.3 && buku < 1 ? [0, 1].map((i) => <Benda key={i} z={2} p={{ x: 70 + i * 40 - 500 * buku, y: 940 + (1 - taruh(t, 29.6 + i * 0.12, 0.35)) * -1000, r: -6 + i * 10 - 30 * buku }} w={130} h={164}><BukuKecil judul={["Stok 1", "Stok 2"][i]} /></Benda>) : null}
      {t > 31.5 ? <Benda z={1} p={{ x: 70 - 500 * (1 - maju01(t, 31.6, 0.5)), y: 912 }} w={190} h={220}><CangkirTeh t={t} /></Benda> : null}
    </AbsoluteFill>
  );
};

const EFEK: EfekSuara[] = [
  ["sedot", 0.05, 0.16, 0.7], ["sedot", 0.9, 0.14, 0.75], ["langkah", 2.45, 0.24],
  ...TEMPAT.map((T, i) => ["langkah", T.sebut, 0.36, 1 + i * 0.1] as EfekSuara), ...[0, 1, 2].map((i) => ["jatuh", 7.75 + i * 0.4, 0.26, 1.1] as EfekSuara),
  ["langkah", 9.8, 0.3], ...UBAH.map((u, i) => ["cap", u.pada, 0.24, 1 + i * 0.1] as EfekSuara),
  ...Array.from({ length: 8 }, (_, i) => ["ketuk", 12.8 + i * 0.15, 0.2, 1 + i * 0.06] as EfekSuara), ["salah", 14.0, 0.2], ...PESAN.map((d) => ["langkah", d + 0.4, 0.26, 0.85] as EfekSuara),
  ["sedot", 16.4, 0.2], ...SAMBUNG.map((d) => ["bip", d, 0.24] as EfekSuara), ...TAUT.map((d) => ["cap", d + 0.25, 0.22, 1.2] as EfekSuara),
  ["sedot", 21.95, 0.24, 0.9], ["jatuh", TABRAK, 0.7, 0.75], ["jatuh", TABRAK + 0.08, 0.4, 1.2], ["jatuh", 23.2, 0.36], ["cap", POTONG, 0.4],
  ...SAMPAI.map((d) => ["langkah", d, 0.36, 1.15] as EfekSuara), ["jatuh", 29.85, 0.24, 1.1], ["jatuh", 29.97, 0.22, 1.2], ["kertas", 30.95, 0.32],
];

export const TigaTempatSatuStok: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  return (
    <Latar varian="navy">
      <Panggung t={t} />
      <Judul t={t} dari={-1} sampai={2.6} baris={["Jualan di mana-mana,", "stoknya aman?"]} stabilo="aman?" ukuran={78} />
      <Judul t={t} dari={2.8} sampai={9.2} baris={["Tiga tempat,", "tiga catatan stok"]} stabilo="tiga" ukuran={98} />
      <Judul t={t} dari={A.puncak} sampai={12.75} baris={["Laku satu,", "ubah semuanya"]} stabilo="semuanya" ukuran={104} />
      <Judul t={t} dari={A.lupa} sampai={16.2} baris={["Lupa satu,", "kelebihan jual"]} stabilo="kelebihan" ukuran={104} />
      <Judul t={t} dari={16.7} sampai={21.7} baris={["Hubungkan, lalu", "tautkan produknya"]} stabilo="tautkan" ukuran={94} />
      <Judul t={t} dari={21.95} sampai={25.3} baris={["Siap dikirim,", "stok terpotong"]} ukuran={104} />
      <Judul t={t} dari={25.5} sampai={28.95} baris={["Stok terbaru", "dikirim ke semua"]} stabilo="semua" ukuran={98} />
      <Judul t={t} dari={29.2} sampai={32.65} baris={["Tiga tempat,", "satu stok"]} stabilo="satu" ukuran={108} />
      <Judul t={t} dari={32.9} sampai={A.akhir + 1} baris={["Masih ubah stok", "satu per satu?"]} stabilo="Masih" ukuran={98} />
      <BarisAjakan t={t} pada={34.8} />
      <Audio src={staticFile("suara/konten/R11-tiga-tempat-satu-stok-narasi-laras.mp3")} />
      <DaftarEfek daftar={EFEK} />
      <SisipOutro setelah={DURASI_ISI} />
    </Latar>
  );
};
