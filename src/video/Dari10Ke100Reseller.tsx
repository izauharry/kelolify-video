/**
 * R24 · Dari 10 ke 100 reseller, siap? — naskah: `naskah/R24-dari-10-ke-100-reseller.md`. Episode 24 serial "Sehari Jadi Admin PO".
 * Satu jam `t` (detik) mengikuti kata di narasi jadi. Kejutannya: antrean 100 orang di depan satu meja pecah, lalu 100 HP
 * menyala bergelombang memenuhi layar.
 */
import { memo } from "react";
import { AbsoluteFill, Audio, random, staticFile, useCurrentFrame } from "remotion";
import { detik, FPS, gayaBadan, gayaJudul, gayaSemiPadat, warna } from "../brand";
import { durasiDenganOutro, IkonChat, Kertas, Latar, LayarHP, SisipOutro } from "../komponen";
import { Benda, CangkirTeh, kain, Kardus, lintasan, maju01, Orang, taruh, type WarnaKain } from "../komponen/analogi";
import { Centang, Gamis, Plakat } from "./reels/benda";
import { BarisAjakan, cepat, DaftarEfek, type EfekSuara, halus, Judul, KepalaToko, lurus, Meja, rp, SariPanggung, sentakan } from "./reels/bersama";

/** Awal adegan dari waktu kata `R24-dari-10-ke-100-reseller-narasi-laras.mp3` (36,62 dtk). */
const A = { akhir: 37.1 } as const;
const DURASI_ISI = detik(A.akhir);
export const DURASI_DARI_10_KE_100 = durasiDenganOutro(DURASI_ISI);

// ───────────────────────── Data: 100 reseller, orang yang sama di semua adegan ─────────────────────────

const KAIN: readonly WarnaKain[] = ["olive", "mocca", "dusty", "sage", "krem", "navy", "hitam"];
const RESELLER = Array.from({ length: 100 }, (_, i) => ({ kerudung: KAIN[Math.floor(random(`k${i}`) * 7)], baju: KAIN[Math.floor(random(`b${i}`) * 5)] }));
const LEVEL = [["Reseller", 150_000], ["Agen", 140_000], ["Distributor", 130_000]] as const;
const TAGIHAN = { total: 600_000, dibayar: 300_000 } as const;

const Reseller: React.FC<{ i: number; kesal?: boolean; badan?: number }> = ({ i, kesal, badan = 160 }) => <Orang warnaKain={RESELLER[i].kerudung} baju={RESELLER[i].baju} badan={badan} kesal={kesal} />;

/** HP mungil 92 × 128. `nyala` 0..1 = layarnya menyala dan toko Sari terbuka. */
const HpMungil = memo<{ i: number; nyala: number }>(({ i, nyala }) => (
  <svg width="92" height="128" viewBox="0 0 92 128" style={{ display: "block", overflow: "visible" }} aria-hidden>
    <rect x="0" y="0" width="92" height="128" rx="16" fill="#0E0D12" stroke="#8D8C99" strokeWidth="3" />
    <rect x="7" y="8" width="78" height="112" rx="10" fill="#1A1663" />
    <g opacity={nyala}>
      <rect x="7" y="8" width="78" height="112" rx="10" fill={warna.kertas} />
      <path d="M7 32 L7 18 Q7 8 17 8 L75 8 Q85 8 85 18 L85 32 Z" fill={warna.navyTerang} />
      <rect x="16" y="40" width="60" height="42" rx="5" fill={kain[RESELLER[i].kerudung].terang} />
      <rect x="16" y="90" width="40" height="8" rx="4" fill={warna.mailerTua} />
      <rect x="16" y="102" width="60" height="11" rx="5" fill={warna.stabilo} />
    </g>
  </svg>
));
HpMungil.displayName = "HpMungil";

/** Dinding 100 HP kecil (20 × 5) di belakang meja, sudah menyala. */
const DINDING = { x: 40, y: 520, dx: 50, dy: 76 } as const;
const titikDinding = (i: number) => ({ x: DINDING.x + (i % 20) * DINDING.dx, y: DINDING.y + Math.floor(i / 20) * DINDING.dy });
const DindingHp: React.FC<{ t: number; y?: number }> = ({ t, y = 0 }) => (
  <>{RESELLER.map((_, i) => { const q = titikDinding(i); return <Benda key={i} p={{ x: q.x, y: q.y + y, s: 0.48 }} w={92} h={128} asal="0 0"><HpMungil i={i} nyala={Math.sin(t * 2.2 - (i % 20) * 0.35 + Math.floor(i / 20)) > -0.75 ? 1 : 0.55} /></Benda>; })}</>
);

// ───────────────────────── Hook: 10 berputar jadi 100 ─────────────────────────

const Hook: React.FC<{ t: number }> = ({ t }) => {
  if (t > 3.3) return null;
  const naik = maju01(t, 0.35, 0.95, lurus);
  const n = Math.round(10 * 10 ** naik);
  const pergi = maju01(t, 2.7, 0.4, cepat);
  const mendarat = maju01(t, 1.3, 0.14) * (1 - maju01(t, 1.44, 0.3));
  return (
    <div style={{ position: "absolute", inset: 0, transform: `translateY(${1500 * pergi}px)` }}>
      <div style={{ ...gayaJudul, position: "absolute", left: 0, width: 1020, top: 490, textAlign: "center", fontSize: 250 + 90 * naik, lineHeight: "340px", color: warna.kertas, fontVariantNumeric: "tabular-nums", transform: `scale(${1 + 0.12 * mendarat})` }}>{n}</div>
      {/* badan Sari dipotong di balik barisan orang */}
      <div style={{ position: "absolute", inset: 0, clipPath: "inset(0 0 440px 0)" }}><SariPanggung t={t} p={{ x: 325, y: 860, s: 1.42 }} raut={t < 0.5 ? "biasa" : "kaget"} lirikY={-1.3} miring={Math.sin(t * 5) * 3} /></div>
      {RESELLER.slice(0, 60).map((_, i) => {
        // sepuluh orang pertama sudah ada di frame 0; sisanya muncul mengikuti angkanya
        const ada = i < 10 ? 1 : taruh(t, 0.35 + 0.95 * Math.log10((i / 60) * 9 + 1) * 0.95, 0.3);
        const baris = i < 10 ? 0 : 1 + Math.floor((i - 10) / 13);
        const kol = i < 10 ? i : (i - 10) % 13;
        const s = 0.62 + baris * 0.1;
        const x = i < 10 ? 20 + i * 100 : -60 + kol * 88 + (baris % 2) * 44;
        return ada > 0 ? <Benda key={i} z={3 + baris} p={{ x, y: 1270 + baris * 120 + 400 * (1 - ada) + Math.sin(t * 6 + i) * 5, s }} w={220} h={250} asal="0 0"><Reseller i={i} /></Benda> : null;
      })}
    </div>
  );
};

// ───────────────────────── Awalnya: sepuluh orang, satu grup, satu buku ─────────────────────────

const Awalnya: React.FC<{ t: number }> = ({ t }) => {
  if (t < 2.9 || t > 8.5) return null;
  const m = maju01(t, 3.1, 0.45);
  const pergi = maju01(t, 7.95, 0.4, cepat);
  const grup = taruh(t, 5.55, 0.4);
  return (
    <div style={{ position: "absolute", inset: 0, transform: `translateX(${-1200 * pergi}px)` }}>
      <SariPanggung t={t} p={{ x: 50 - 700 * (1 - m), y: 700, s: 1.35 }} raut="senang" lirik={t > 4.2 && t < 6.7 ? 1 : 0} lirikY={t > 6.7 ? 1 : 0} />
      <div style={{ position: "absolute", inset: 0, transform: `translateY(${900 * (1 - m)}px)` }}><Meja /></div>
      {/* sepuluh orang berdiri rapi, lalu masuk ke bingkai grup */}
      <Benda z={2} p={{ x: 430, y: 535, s: grup }} w={530} h={520}>
        <div style={{ width: 530, height: 520, borderRadius: 34, backgroundColor: "#DDF5E5", boxShadow: "0 30px 54px -18px rgba(8,6,40,0.85)", overflow: "hidden" }}><div style={{ ...gayaSemiPadat, fontWeight: 700, height: 106, display: "flex", alignItems: "center", gap: 20, padding: "0 30px", fontSize: 46, color: warna.tinta, backgroundColor: warna.whatsapp }}><IkonChat ukuran={58} warnaIkon={warna.tinta} />Grup Reseller</div></div>
      </Benda>
      {RESELLER.slice(0, 10).map((_, i) => {
        const p = taruh(t, 3.45 + i * 0.11, 0.3);
        return p > 0 ? <Benda key={i} z={3} p={{ x: 448 + (i % 5) * 99, y: 670 + Math.floor(i / 5) * 185 + Math.sin(t * 3 + i) * 3, s: p * 0.44 }} w={220} h={250} asal="0 0"><Reseller i={i} badan={90} /></Benda> : null;
      })}
      <Benda z={4} p={{ x: 90, y: 1190, s: taruh(t, 6.65, 0.4), r: -2 }} w={760} h={280}>
        <Kertas style={{ width: 760, height: 280, boxSizing: "border-box", padding: "22px 34px 0 86px", borderLeft: `26px solid ${warna.navyTerang}`, backgroundImage: `repeating-linear-gradient(180deg, transparent 0 58px, ${warna.mailerTua} 58px 61px)` }}>
          <div style={{ ...gayaJudul, fontSize: 50, lineHeight: 1.1 }}>Buku catatan</div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", rowGap: 34, marginTop: 34 }}>
            {RESELLER.slice(0, 10).map((r, i) => <div key={i} style={{ width: 96, height: 30, borderRadius: 15, backgroundColor: kain[r.kerudung].utama, transform: `scaleX(${maju01(t, 6.95 + i * 0.06, 0.12)})`, transformOrigin: "0 50%" }} />)}
          </div>
        </Kertas>
      </Benda>
    </div>
  );
};

// ───────────────────────── Masalah: antrean mengular; lalu pecah jadi 100 HP ─────────────────────────

const PER_BARIS = 10;
/** Letak orang ke-`i` di antrean yang berkelok; 0 = paling depan, dekat meja. */
const antre = (i: number) => {
  const b = Math.floor(i / PER_BARIS);
  const k = i % PER_BARIS;
  const s = 0.4 + 0.052 * b;
  const kol = b % 2 ? PER_BARIS - 1 - k : k;
  return { x: 510 + (kol - 4.5) * (96 + 3.2 * b) - 110 * s, y: 845 + 62 * b + 4.6 * b * b, s };
};
const kisi = (i: number) => ({ x: 6 + (i % 10) * 108, y: 500 + Math.floor(i / 10) * 142 });
const PECAH = 15.25;
const UCAP = [["Pesan", 10.4, 60, 640], ["Harga?", 11.1, 690, 610], ["Tagihan?", 12.0, 60, 960], ["Pesan", 11.5, 700, 1010], ["Harga?", 12.4, 330, 1230], ["Tagihan?", 12.85, 600, 1340], ["Kak?", 13.2, 90, 1350]] as const;
const Antrean: React.FC<{ t: number }> = ({ t }) => {
  if (t < 8.1 || t > 21.9) return null;
  const m = maju01(t, 8.3, 0.4);
  const usir = maju01(t, PECAH, 0.4, cepat);
  const redup = maju01(t, 18.35, 0.35);
  const pergi = maju01(t, 21.2, 0.4, cepat);
  return (
    <div style={{ position: "absolute", inset: 0, transform: `translateY(${1600 * pergi}px)` }}>
      {usir < 1 ? (
        <div style={{ position: "absolute", inset: 0, transform: `translateY(${-1000 * (1 - m) - 1000 * usir}px)` }}>
          <div style={{ position: "absolute", inset: 0, clipPath: "inset(0 0 1060px 0)" }}><SariPanggung t={t} p={{ x: 400, y: 520, s: 0.86 }} raut={t < 9.4 ? "biasa" : t < 13 ? "kaget" : "lelah"} lirik={Math.sin(t * 6)} lirikY={0.8} /></div>
          <div style={{ position: "absolute", left: 250, top: 780, width: 520, height: 96, borderRadius: 10, backgroundColor: "#2B2597", borderTop: `12px solid ${warna.navyTerang}`, boxSizing: "border-box" }} />
        </div>
      ) : null}
      {RESELLER.map((_, i) => {
        const a = antre(i);
        const k = kisi(i);
        const muncul = maju01(t, 8.5 + i * 0.0155, 0.3);
        if (muncul <= 0) return null;
        const lepas = PECAH + (i % 13) * 0.014;
        const u = maju01(t, lepas, 0.62, halus);
        const jarak = Math.hypot(k.x - 460, (k.y - 1130) * 0.9);
        const nyala = maju01(t, 16.15 + jarak * 0.00135, 0.2);
        const gelombang = nyala > 0 && nyala < 1 ? Math.sin(nyala * Math.PI) * 0.22 : 0;
        const goyang = t > 9.9 && t < PECAH ? Math.abs(Math.sin(t * 5 + i * 0.9)) * 9 : 0;
        return (
          <div key={i}>
            {u < 0.75 ? <Benda z={3 + Math.floor(i / PER_BARIS)} p={{ x: a.x + (k.x + 20 - a.x) * u + 700 * (1 - muncul) * (i % 20 < 10 ? 1 : -1), y: a.y + (k.y + 20 - a.y) * u - goyang - 260 * Math.sin(u * Math.PI), s: a.s * (1 - 0.55 * u), r: (i % 2 ? 1 : -1) * 200 * u * (1 - u) }} w={220} h={250} asal="0 0"><Reseller i={i} kesal={t > 12.9 && i % 3 === 0} /></Benda> : null}
            {u > 0.6 ? <Benda z={2} p={{ x: k.x, y: k.y, s: taruh(u, 0.6, 0.4) * (1 + gelombang) }} w={92} h={128}><HpMungil i={i} nyala={nyala} /></Benda> : null}
          </div>
        );
      })}
      {t < PECAH ? UCAP.map(([isi, d, x, y], i) => {
        const p = taruh(t, d, 0.28);
        return p > 0 ? <Benda key={i} z={16} p={{ x, y: y + Math.sin(t * 4 + i) * 7, s: p }} w={270} h={120} asal="20% 100%"><div style={{ ...gayaSemiPadat, fontWeight: 700, display: "inline-block", padding: "20px 32px 24px", borderRadius: "34px 34px 34px 8px", fontSize: 54, lineHeight: 1.1, color: warna.tinta, backgroundColor: warna.kertas, boxShadow: "0 24px 40px -14px rgba(8,6,40,0.9)" }}>{isi}</div></Benda> : null;
      }) : null}
      {redup > 0 ? <div style={{ position: "absolute", left: 0, width: 1080, top: 480, height: 1460, zIndex: 20, backgroundColor: "rgba(18,14,74,0.86)", opacity: redup }} /> : null}
      {LEVEL.map(([nama, harga], i) => {
        const d = 18.45 + i * 0.13;
        const p = lintasan(t, [[d, { x: 60 + i * 308 + 100, y: 900, s: 0.13 }], [d + 0.4, { x: 60 + i * 308, y: 590, s: 0.43 }, 60]]);
        const sorot = taruh(t, 19.95 + i * 0.32, 0.3);
        return t > d ? (
          <Benda key={nama} z={22} p={p} w={660} h={1360} asal="0 0">
            <LayarHP jam="09.10" latarLayar={warna.kertas}>
              <div style={{ ...gayaJudul, height: 130, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 70, color: warna.kertas, backgroundColor: warna.navy }}>Toko Sari</div>
              <div style={{ height: 560, backgroundColor: "#D9CEC6", display: "flex", justifyContent: "center", paddingTop: 40, boxSizing: "border-box" }}><Gamis w={420} /></div>
              <div style={{ textAlign: "center", paddingTop: 34, color: warna.tinta }}>
                <div style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 76, lineHeight: 1.1 }}>Gamis Alya</div>
                <div style={{ ...gayaJudul, display: "inline-block", marginTop: 26, padding: "10px 24px", borderRadius: 18, fontSize: 96, lineHeight: 1.1, color: warna.navy, backgroundColor: sorot > 0.3 ? warna.stabilo : undefined, transform: `scale(${1 + 0.1 * Math.sin(Math.min(1, sorot) * Math.PI)})` }}>{rp(harga)}</div>
              </div>
            </LayarHP>
          </Benda>
        ) : null;
      })}
      {LEVEL.map(([nama], i) => { const p = taruh(t, 19.95 + i * 0.32, 0.3); return p > 0 ? <Benda key={nama} z={24} p={{ x: 62 + i * 308, y: 1210, s: p }} w={280} h={96}><Plakat w={280} h={96} ukuran={46}>{nama}</Plakat></Benda> : null; })}
    </div>
  );
};

// ───────────────────────── Caranya: Butik Aisyah cek sendiri ─────────────────────────

const GANTI = 22.75;
const CekSendiri: React.FC<{ t: number }> = ({ t }) => {
  if (t < 21.2 || t > 26.95) return null;
  const pergi = maju01(t, 26.25, 0.4, cepat);
  const hp = lintasan(t, [[21.35, { x: 60, y: 2000, s: 0.93, r: -4 }], [21.95, { x: 60, y: 530, s: 0.93 }]]);
  const balik = t < GANTI ? maju01(t, GANTI - 0.15, 0.15, cepat) : 1 - maju01(t, GANTI, 0.2);
  const produksi = t >= GANTI;
  const sorot = maju01(t, 22.0, 0.25) * (1 - maju01(t, 22.75, 0.2));
  const kempis = maju01(t, 25.0, 0.9, lurus);
  const g = taruh(t, 24.35, 0.35);
  return (
    <div style={{ position: "absolute", inset: 0, transform: `translateX(${-1200 * pergi}px)` }}>
      <Benda p={{ x: 690 + 600 * (1 - maju01(t, 21.65, 0.45)), y: 1080 + (t > 25.3 ? -Math.abs(Math.sin((t - 25.3) * 7)) * 18 : 0), s: 1.45 }} w={220} h={250} asal="0 0"><Orang warnaKain="olive" baju="krem" badan={500} /></Benda>
      <Benda z={3} p={hp} w={660} h={1360} asal="0 0">
        <LayarHP jam="21.15" latarLayar={warna.mailer}>
          <div style={{ position: "absolute", inset: "70px 0 0 0", backgroundColor: warna.mailer }}>
            <KepalaToko judul="Butik Aisyah" />
            <div style={{ margin: "26px 26px 0", backgroundColor: warna.kertas, borderRadius: 16, padding: "24px 30px 28px", transform: `scale(${1 + 0.03 * sorot})` }}>
              <div style={{ ...gayaJudul, fontSize: 50 }}>Tagihan</div>
              {([["Total", TAGIHAN.total], ["Sudah dibayar", TAGIHAN.dibayar]] as const).map(([l, n]) => <div key={l} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", height: 78, borderBottom: `3px solid ${warna.mailer}` }}><span style={{ ...gayaSemiPadat, fontSize: 38 }}>{l}</span><span style={{ ...gayaJudul, fontSize: 44, color: warna.navy }}>{rp(n)}</span></div>)}
              <div style={{ marginTop: 18, borderRadius: 14, padding: "14px 24px 18px", backgroundColor: t > 22.0 ? "#FFF3A0" : warna.navyLembut }}><div style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 40 }}>Sisa tagihan</div><div style={{ ...gayaJudul, fontSize: 66, lineHeight: 1.15 }}>{rp(TAGIHAN.total - TAGIHAN.dibayar)}</div></div>
            </div>
            <div style={{ margin: "22px 26px 0", backgroundColor: warna.kertas, borderRadius: 16, padding: "24px 26px", display: "flex", gap: 24 }}>
              <div style={{ width: 170, height: 210, flexShrink: 0, borderRadius: 12, backgroundColor: "#D9CEC6", display: "flex", justifyContent: "center", alignItems: "center" }}><Gamis w={160} /></div>
              <div style={{ flex: 1 }}>
                <div style={{ ...gayaJudul, fontSize: 48, lineHeight: 1.15 }}>Gamis Alya</div>
                <div style={{ ...gayaBadan, fontWeight: 600, fontSize: 38, marginTop: 6 }}>4 pcs</div>
                <div style={{ ...gayaSemiPadat, fontWeight: 700, marginTop: 20, height: 74, borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center", whiteSpace: "nowrap", fontSize: produksi ? 38 : 35, backgroundColor: produksi ? warna.navy : warna.mailer, color: produksi ? warna.kertas : warna.tinta, transform: `scaleY(${Math.max(0.03, 1 - balik)})` }}>{produksi ? "Sedang Produksi" : "Persiapan Produksi"}</div>
              </div>
            </div>
          </div>
        </LayarHP>
      </Benda>
      {g > 0 && kempis < 1 ? (
        <Benda z={5} p={{ x: 626 + Math.sin(kempis * 16) * 90 * kempis, y: 830 - 520 * kempis * kempis, s: g * (1 - 0.8 * kempis), r: Math.sin(kempis * 20) * 40 * kempis }} w={330} h={190} asal="70% 100%">
          <div style={{ ...gayaSemiPadat, fontWeight: 700, width: 330, height: 180, borderRadius: "40px 40px 10px 40px", backgroundColor: warna.kertas, color: warna.tinta, fontSize: 50, lineHeight: 1.15, display: "flex", alignItems: "center", justifyContent: "center", textAlign: "center", boxShadow: "0 24px 40px -16px rgba(8,6,40,0.85)" }}>Kak, sudah<br />dibalas?</div>
        </Benda>
      ) : null}
    </div>
  );
};

// ───────────────────────── Hasil: semua pesanan ke satu tumpukan ─────────────────────────

const ALIR = (i: number) => 27.75 + ((i * 37) % 100) * 0.0175;
const TIBA = 0.6;
const SatuTempat: React.FC<{ t: number }> = ({ t }) => {
  if (t < 26.2) return null;
  const m = maju01(t, 26.45, 0.45);
  const sampai = RESELLER.reduce((j, _, i) => j + (t > ALIR(i) + TIBA ? 1 : 0), 0);
  const geser = maju01(t, 32.35, 0.5, halus); // tumpukan dan paket keluar, bukunya masuk
  const tutup = maju01(t, 33.95, 0.45, halus);
  const dasar = 1168;
  return (
    <>
      <div style={{ position: "absolute", inset: 0, transform: `translateX(${1200 * (1 - m)}px)` }}><DindingHp t={t} y={90 * geser} /></div>
      <SariPanggung t={t} p={{ x: 90 + 240 * geser, y: 800 + 900 * (1 - m), s: 1.25 }} raut={t > 29 ? "senang" : "biasa"} lirik={t < 32 && t > 27.8 ? 1 : 0} lirikY={t > 33.4 && t < 34.6 ? 1 : 0} />
      <div style={{ position: "absolute", inset: 0, transform: `translateY(${900 * (1 - m)}px)` }}><Meja /></div>
      <div style={{ position: "absolute", inset: 0, zIndex: 4, transform: `translateX(${1200 * geser}px)` }}>
        {Array.from({ length: Math.ceil(sampai / 4) }, (_, k) => <div key={k} style={{ position: "absolute", left: 500 + (k % 3) * 4, top: dasar - k * 9, width: 400, height: 40, borderRadius: 4, backgroundColor: k % 2 ? warna.kertas : warna.mailer, borderBottom: `3px solid ${warna.mailerTua}`, boxSizing: "border-box" }} />)}
        {sampai >= 100 ? <div style={{ position: "absolute", left: 640, top: dasar - 25 * 9 - 60, transform: `scale(${taruh(t, 30.45, 0.35)})` }}><Centang s={120} /></div> : null}
        <Benda p={{ x: 470, y: 1300, s: taruh(t, 28.2, 0.35) }} w={460} h={130}><Plakat w={460} h={130} ukuran={66} sorot={sampai >= 100}>{sampai} pesanan</Plakat></Benda>
        {[31.0, 31.25, 31.5].map((d, i) => {
          const p = lintasan(t, [[d - 0.1, { x: -300, y: 1000, s: 0.5, r: -14 }], [d + 0.32, { x: 60 + i * 98, y: i === 1 ? 1150 : 1290, s: 0.43 }, 90]]);
          return t > d - 0.1 ? <Benda key={d} z={i === 1 ? 6 : 5} p={p} w={440} h={360} asal="0 0"><Kardus buka={0} judul="" isi="" /></Benda> : null;
        })}
      </div>
      {RESELLER.map((_, i) => {
        const d = ALIR(i);
        if (t < d || t > d + TIBA) return null;
        const q = titikDinding(i);
        const p = lintasan(t, [[d, { x: q.x - 60, y: q.y, s: 0.3, r: 0 }], [d + TIBA, { x: 610, y: dasar - 40 - sampai * 2.2, s: 0.95, r: (random(`t${i}`) - 0.5) * 30 }, 110]]);
        return <Benda key={i} z={7} p={p} w={180} h={110}><Kertas style={{ width: 180, height: 110, padding: 18, boxSizing: "border-box" }}><div style={{ height: 18, width: 110, borderRadius: 9, backgroundColor: kain[RESELLER[i].kerudung].utama }} /><div style={{ height: 14, width: 140, borderRadius: 7, backgroundColor: warna.mailerTua, marginTop: 14 }} /></Kertas></Benda>;
      })}
      {/* ajakan: buku catatan lama ditutup */}
      <Benda z={6} p={{ x: 240 , y: 1190 + 900 * (1 - maju01(t, 32.75, 0.45)) }} w={560} h={270}>
        <div style={{ position: "relative", width: 560, height: 270, perspective: 1600, transform: `translateX(${-140 * tutup}px)` }}>
          <div style={{ position: "absolute", left: 280, width: 280, height: 270, borderRadius: "4px 12px 12px 4px", backgroundColor: warna.kertas, boxShadow: `0 0 0 10px ${warna.navyTerang}`, backgroundImage: `repeating-linear-gradient(180deg, transparent 0 48px, ${warna.mailerTua} 48px 52px)` }} />
          <div style={{ position: "absolute", left: 0, width: 280, height: 270, transformOrigin: "100% 50%", transform: `rotateY(${180 * tutup}deg)`, borderRadius: "12px 4px 4px 12px", backgroundColor: tutup > 0.5 ? warna.navyTerang : warna.kertas, boxShadow: `0 0 0 10px ${warna.navyTerang}`, backgroundImage: tutup > 0.5 ? undefined : `repeating-linear-gradient(180deg, transparent 0 48px, ${warna.mailerTua} 48px 52px)`, display: "flex", alignItems: "center", justifyContent: "center" }}>
            {tutup > 0.5 ? <div style={{ ...gayaJudul, transform: "scaleX(-1)", backgroundColor: warna.kertas, color: warna.tinta, borderRadius: 8, padding: "14px 20px", fontSize: 46, lineHeight: 1.1, textAlign: "center" }}>Buku<br />catatan</div> : null}
          </div>
        </div>
      </Benda>
      <Benda z={5} p={{ x: 750 + 500 * (1 - maju01(t, 33.0, 0.45)), y: 912 }} w={190} h={220}><CangkirTeh t={t} /></Benda>
    </>
  );
};

const Panggung: React.FC<{ t: number }> = ({ t }) => {
  const mundur = maju01(t, 34.9, 1.6, halus);
  const getar = sentakan(t, 1.3, 14) + sentakan(t, PECAH, 16) + sentakan(t, 30.05, 7) + sentakan(t, 34.35, 8) + sentakan(t, GANTI + 0.15, 6);
  return (
    <AbsoluteFill style={{ transform: `translateY(${getar}px) scale(${1 - 0.05 * mundur})`, transformOrigin: "510px 1180px" }}>
      <Hook t={t} />
      <Awalnya t={t} />
      <SatuTempat t={t} />
      <CekSendiri t={t} />
      <Antrean t={t} />
    </AbsoluteFill>
  );
};

const EFEK: EfekSuara[] = [
  ...Array.from({ length: 11 }, (_, i) => ["ketuk", 0.35 + i * 0.085, 0.24, 0.9 + i * 0.07] as EfekSuara), ["cap", 1.3, 0.55], ["sedot", 2.7, 0.16],
  ...Array.from({ length: 10 }, (_, i) => ["ketuk", 3.5 + i * 0.11, 0.2, 1.1 + i * 0.05] as EfekSuara), ["bip", 5.6, 0.34], ["kertas", 6.7, 0.4], ["sedot", 8.0, 0.16],
  ...Array.from({ length: 8 }, (_, i) => ["langkah", 8.6 + i * 0.2, 0.26, 0.95 + (i % 3) * 0.08] as EfekSuara), ...UCAP.map(([, d], i) => ["bip", d, 0.24, 0.95 + (i % 4) * 0.08] as EfekSuara), ["salah", 13.3, 0.22],
  ["sedot", PECAH, 0.5, 0.75], ["jatuh", PECAH + 0.05, 0.4], ...Array.from({ length: 9 }, (_, i) => ["saklar", 16.15 + i * 0.12, 0.3, 0.9 + i * 0.08] as EfekSuara),
  ...[0, 1, 2].map((i) => ["sedot", 18.45 + i * 0.13, 0.2, 1.1 + i * 0.1] as EfekSuara), ...[0, 1, 2].map((i) => ["ketuk", 19.98 + i * 0.32, 0.4, 1 + i * 0.1] as EfekSuara), ["sedot", 21.25, 0.16],
  ["ketuk", 22.05, 0.34, 1.1], ["cap", GANTI + 0.15, 0.46], ["sedot", 25.0, 0.34, 0.8], ["sedot", 26.3, 0.16],
  ...Array.from({ length: 13 }, (_, i) => ["kertas", 28.1 + i * 0.145, 0.26, 0.9 + (i % 5) * 0.06] as EfekSuara), ["cap", 30.1, 0.34], ["bip", 30.5, 0.34, 1.2], ...[31.25, 31.5, 31.75].map((d, i) => ["jatuh", d, 0.3, 1 + i * 0.08] as EfekSuara),
  ["sedot", 32.4, 0.16], ["kertas", 33.95, 0.42, 0.8], ["cap", 34.35, 0.46],
];

export const Dari10Ke100Reseller: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  return (
    <Latar varian="navy">
      <Panggung t={t} />
      <Judul t={t} dari={-1} sampai={2.75} baris={["Dari 10 ke 100", "reseller, siap?"]} stabilo="siap?" ukuran={110} />
      <Judul t={t} dari={3.25} sampai={7.95} baris={["10 reseller:", "1 grup, 1 buku"]} ukuran={106} />
      <Judul t={t} dari={8.35} sampai={10.3} baris={["Sekarang", "sudah 100"]} stabilo="100" ukuran={112} />
      <Judul t={t} dari={10.4} sampai={PECAH} baris={["Semuanya", "antre ke Sari"]} ukuran={110} />
      <Judul t={t} dari={15.6} sampai={18.45} baris={["Di Kelolify,", "pesan sendiri"]} stabilo="sendiri" ukuran={110} />
      <Judul t={t} dari={18.6} sampai={21.2} baris={["Harganya", "ikut level"]} stabilo="level" ukuran={110} />
      <Judul t={t} dari={21.7} sampai={26.25} baris={["Tagihan dan status", "dicek sendiri"]} ukuran={98} />
      <Judul t={t} dari={26.7} sampai={32.4} baris={["100 reseller,", "satu tempat"]} stabilo="satu" ukuran={110} />
      <Judul t={t} dari={32.75} sampai={A.akhir + 1} baris={["Reseller Anda", "ada berapa?"]} stabilo="berapa?" ukuran={108} />
      <BarisAjakan t={t} pada={34.7} />
      <Audio src={staticFile("suara/konten/R24-dari-10-ke-100-reseller-narasi-laras.mp3")} />
      <DaftarEfek daftar={EFEK} />
      <SisipOutro setelah={DURASI_ISI} />
    </Latar>
  );
};
