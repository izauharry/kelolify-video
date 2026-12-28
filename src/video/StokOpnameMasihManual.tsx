/**
 * R17 · Stok opname masih manual — naskah: `naskah/R17-stok-opname-masih-manual.md`. Episode 17 serial "Sehari Jadi Admin PO".
 * Satu jam `t` (detik) mengikuti kata di narasi jadi. Kejutannya: label di seluruh rak menyala satu per satu, angka 1 melompat
 * dari tiap label ke HP Sari dan HP Rani, lalu 7 dan 4 bertabrakan jadi 11.
 */
import { memo } from "react";
import { AbsoluteFill, Audio, random, staticFile, useCurrentFrame } from "remotion";
import { detik, FPS, gayaBadan, gayaJudul, gayaSemiPadat, warna } from "../brand";
import { durasiDenganOutro, Kertas, Latar, LayarHP, SisipOutro } from "../komponen";
import { bahan, Baju, Benda, lintasan, maju01, Qr, type RautSari, taruh, TitikKlik, type WarnaKain } from "../komponen/analogi";
import { Centang, MERAH, Plakat } from "./reels/benda";
import { BarisAjakan, cepat, DaftarEfek, type EfekSuara, halus, Judul, KepalaToko, lurus, Meja, SariPanggung, sentakan, TombolHP } from "./reels/bersama";

/** Awal adegan dari waktu kata `R17-stok-opname-masih-manual-narasi-laras.mp3` (40,65 dtk). */
const A = { masalah: 2.5, puncak: 9.3, cara: 15.7, balik: 22.1, hasil: 27.65, ajakan: 35.7, akhir: 41.1 } as const;
const DURASI_ISI = detik(A.akhir);
export const DURASI_STOK_OPNAME = durasiDenganOutro(DURASI_ISI);

// ───────────────────────── Data: rak 12 tempat, isinya 11 ─────────────────────────

const SISTEM = 12;
const KOSONG = 9;
/** Tempat yang berisi baju, urut kiri ke kanan. Tujuh pertama dihitung Sari, empat sisanya Rani. */
const ISI = Array.from({ length: SISTEM }, (_, i) => i).filter((i) => i !== KOSONG);
const SARI = 7;
const WARNA: WarnaKain[] = ["dusty", "sage", "krem", "mocca", "olive", "dusty", "navy", "sage", "krem", "mocca", "olive", "dusty"];
const RAK = { x: 60, y: 540, w: 900, kolom: 218, baris: 238 } as const;
/** Pojok kiri atas baju di tempat ke-`i` (koordinat rak). */
const tempat = (i: number) => ({ x: 48 + (i % 4) * RAK.kolom, y: 38 + Math.floor(i / 4) * RAK.baris });

/** Rak 900 × 752. `nyala(k)` 0..1 = label barang ke-k menyala stabilo. */
const RakBesar: React.FC<{ nyala?: (k: number) => number; label?: boolean; goyang?: number }> = ({ nyala, label = true, goyang = 0 }) => (
  <div style={{ position: "relative", width: RAK.w, height: 752 }}>
    <svg width="900" height="752" viewBox="0 0 900 752" style={{ position: "absolute", inset: 0, overflow: "visible" }} aria-hidden>
      <rect x="0" y="0" width="900" height="752" rx="10" fill={warna.mailerTua} /><rect x="20" y="18" width="860" height="716" fill="#9EA4B8" /><rect x="20" y="18" width="860" height="18" fill="rgba(20,18,60,0.18)" />
      {[0, 1, 2].map((b) => <g key={b}><rect x="10" y={218 + b * RAK.baris} width="880" height="20" fill={warna.kertas} /><rect x="10" y={238 + b * RAK.baris} width="880" height="9" fill="rgba(20,18,60,0.2)" /></g>)}
      <rect x="0" y="0" width="20" height="752" fill={warna.mailer} /><rect x="880" y="0" width="20" height="752" fill={warna.mailer} />
    </svg>
    {ISI.map((i, k) => {
      const p = tempat(i);
      const n = nyala ? nyala(k) : 0;
      return (
        <div key={i} style={{ position: "absolute", left: p.x, top: p.y, transform: `rotate(${goyang * (i % 2 ? 1 : -1)}deg)` }}>
          <Baju warnaKain={WARNA[i]} />
          {label ? <div style={{ position: "absolute", left: 38, top: 86, width: 74, height: 74, borderRadius: 8, backgroundColor: n > 0 ? warna.stabilo : warna.kertas, boxShadow: n > 0 ? `0 0 ${46 * n}px ${14 * n}px rgba(255,228,0,0.75)` : "0 3px 8px rgba(8,6,40,0.35)", display: "flex", alignItems: "center", justifyContent: "center", transform: `scale(${1 + 0.18 * n})` }}><Qr sisi={56} /></div> : null}
        </div>
      );
    })}
  </div>
);

// ───────────────────────── Benda episode ini ─────────────────────────

/** Papan catatan opname penuh coretan, 380 × 500. */
const PapanCatatan = memo(() => (
  <div style={{ position: "relative", width: 380, height: 500, borderRadius: 18, backgroundColor: "#8A5A34", boxShadow: "0 26px 44px -18px rgba(8,6,40,0.85)" }}>
    <div style={{ position: "absolute", left: 22, right: 22, top: 40, bottom: 22, backgroundColor: warna.kertas, borderRadius: 4, padding: "36px 24px 0", boxSizing: "border-box" }}>
      <div style={{ ...gayaJudul, fontSize: 44, whiteSpace: "nowrap", color: warna.tinta }}>Stok opname</div>
    </div>
    <div style={{ position: "absolute", left: 120, top: 8, width: 140, height: 56, borderRadius: 12, backgroundColor: bahan.logam }} />
    <svg width="380" height="500" viewBox="0 0 380 500" style={{ position: "absolute", inset: 0 }} aria-hidden>
      {[0, 1, 2, 3].map((b) => (
        <g key={b} transform={`translate(50 ${168 + b * 72})`} fill="none" stroke={warna.navy} strokeWidth="6" strokeLinecap="round">
          {[0, 1, 2, 3].map((n) => <path key={n} d={`M${n * 20} 0 L${n * 20 + 4} 44`} />)}
          <path d="M-10 36 L74 6" />
          {b % 2 ? <path d="M110 24 q14 -26 28 0 t28 0 t28 0 t28 0 t28 0 M112 34 L262 8" stroke={MERAH} strokeWidth="7" /> : <path d={`M120 0 L124 44 M142 0 L146 44 ${b ? "" : "M164 0 L168 44"}`} />}
        </g>
      ))}
    </svg>
  </div>
));
PapanCatatan.displayName = "PapanCatatan";

/** HP kecil berisi hitungan satu admin, 300 × 350. */
const HpHitung: React.FC<{ nama: string; angka: number; denyut: number }> = ({ nama, angka, denyut }) => (
  <div style={{ width: 300, height: 350, borderRadius: 44, backgroundColor: warna.tinta, padding: 14, boxSizing: "border-box", border: `4px solid ${bahan.logam}`, boxShadow: "0 30px 50px -18px rgba(8,6,40,0.9)" }}>
    <div style={{ height: "100%", borderRadius: 28, overflow: "hidden", backgroundColor: warna.kertas, textAlign: "center" }}>
      <div style={{ ...gayaJudul, height: 86, backgroundColor: warna.navy, color: warna.kertas, fontSize: 48, display: "flex", alignItems: "center", justifyContent: "center" }}>{nama}</div>
      <div style={{ ...gayaJudul, fontSize: 180, lineHeight: "214px", color: warna.navy, fontVariantNumeric: "tabular-nums", transform: `scale(${1 + 0.16 * denyut})` }}>{angka}</div>
    </div>
  </div>
);

// ───────────────────────── Hook dan masalah: rak yang sama ─────────────────────────

const HITUNG = [4.05, 4.4, 4.75, 5.05, 5.32, 5.58, 5.84];
const BUNYI = 6.75;
const Manual: React.FC<{ t: number }> = ({ t }) => {
  if (t > 9.8) return null;
  const pergi = maju01(t, 9.2, 0.45, cepat);
  const zoom = maju01(t, 2.45, 0.55, halus);
  const raut: RautSari = t > BUNYI + 0.3 ? "kaget" : "lelah";
  const getar = t > BUNYI && t < 8.3 ? Math.sin(t * 70) * 9 : 0;
  const papan = lintasan(t, [[0, { x: 520, y: 830, r: 5 }], [2.4, { x: 520, y: 830, r: 5 }], [2.85, { x: 1150, y: 900, r: 20 }]]);
  return (
    <div style={{ position: "absolute", inset: 0, transform: `translateX(${-1250 * pergi}px)` }}>
      <Benda p={{ x: RAK.x, y: RAK.y }} w={900} h={752} asal="0 0"><RakBesar label={false} /></Benda>
      <SariPanggung t={t} p={{ x: 90 - 60 * zoom, y: 830 + 200 * zoom, s: 1.75 - 0.55 * zoom }} raut={raut} lirik={0.9} lirikY={zoom ? -1 : 0.5} miring={t > 7.7 ? -7 : 0} />
      <div style={{ position: "absolute", inset: 0, transform: "translateY(270px)" }}><Meja kanan={1700} /></div>
      {t < 2.9 ? <Benda z={3} p={{ ...papan, y: papan.y + Math.sin(t * 3) * 6 }} w={380} h={500}><PapanCatatan /></Benda> : null}
      {HITUNG.map((d, k) => {
        const p = taruh(t, d, 0.24);
        if (p <= 0) return null;
        const q = tempat(ISI[k]);
        const j = t - (BUNYI + 0.35 + k * 0.05);
        const jatuh = Math.max(0, j);
        const lantai = 1340 + random(`l${k}`) * 90;
        const x = RAK.x + q.x + 15 + (j > 0 ? (random(`x${k}`) - 0.35) * 420 * Math.min(1, jatuh / 0.6) : 0);
        const y = Math.min(lantai, RAK.y + q.y + 30 + 2400 * jatuh * jatuh);
        return <Benda key={d} z={5} p={{ x: Math.max(330, x) * (j > 0 ? 1 : 0) + x * (j > 0 ? 0 : 1), y, s: p, r: Math.min(1, jatuh / 0.6) * (random(`r${k}`) - 0.5) * 300 }} w={120} h={120}><div style={{ ...gayaJudul, width: 120, height: 120, borderRadius: 60, backgroundColor: warna.stabilo, fontSize: 84, display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 12px 22px rgba(8,6,40,0.5)" }}>{k + 1}</div></Benda>;
      })}
      {t > 6.4 ? <Benda z={6} p={{ x: 610 + getar, y: 1010 + 900 * (1 - maju01(t, 6.45, 0.3)), r: getar * 0.7 - 5 }} w={330} h={420}>
        <div style={{ width: 330, height: 420, borderRadius: 46, backgroundColor: warna.tinta, border: `4px solid ${bahan.logam}`, padding: 14, boxSizing: "border-box", boxShadow: "0 30px 50px -18px rgba(8,6,40,0.9)" }}><div style={{ height: "100%", borderRadius: 30, backgroundColor: warna.navy, color: warna.kertas, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 26 }}><div style={{ ...gayaBadan, fontWeight: 600, fontSize: 40 }}>Chat masuk</div><div style={{ ...gayaJudul, fontSize: 52, lineHeight: 1.15, textAlign: "center" }}>“Kak, ada<br />stok?”</div></div></div>
      </Benda> : null}
    </div>
  );
};

// ───────────────────────── Puncak: 11 terketik 111 ─────────────────────────

const KETIK = [11.95, 12.25, 12.6];
const Ketik: React.FC<{ t: number }> = ({ t }) => {
  if (t < 9.2 || t > 16.3) return null;
  const masuk = maju01(t, 9.4, 0.45);
  const pergi = maju01(t, 15.55, 0.45, cepat);
  const n = KETIK.filter((d) => t > d).length;
  const salah = t > 13.45;
  const goyang = t > 13.45 && t < 13.95 ? Math.sin(t * 60) * 8 : 0;
  return (
    <div style={{ position: "absolute", inset: 0, transform: `translateY(${1000 * (1 - masuk) + 1500 * pergi}px)` }}>
      <SariPanggung t={t} p={{ x: 60, y: 590, s: 1.6 }} raut={salah ? "kaget" : "lelah"} lirik={t < 11 ? 0 : 0.9} lirikY={1} />
      <Meja />
      <Benda z={3} p={{ x: 60, y: 1010, r: -4 }} w={350} h={420}>
        <Kertas style={{ width: 350, height: 420, boxSizing: "border-box", padding: "34px 30px", textAlign: "center" }}>
          <div style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 50 }}>Dicatat</div>
          <div style={{ ...gayaBadan, fontWeight: 600, fontSize: 40, marginTop: 8 }}>Gamis Nayra</div>
          <div style={{ ...gayaJudul, fontSize: 190, lineHeight: 1.15, color: warna.navy }}>11</div>
        </Kertas>
      </Benda>
      <Benda z={4} p={{ x: 440 + goyang, y: 750 }} w={530} h={620}>
        <div style={{ position: "absolute", left: 0, top: 0, width: 530, height: 520, borderRadius: 26, backgroundColor: warna.tinta, padding: 20, boxSizing: "border-box" }}>
          <div style={{ height: "100%", borderRadius: 10, backgroundColor: warna.kertas, textAlign: "center", overflow: "hidden" }}>
            <div style={{ ...gayaJudul, height: 86, backgroundColor: warna.navy, color: warna.kertas, fontSize: 46, display: "flex", alignItems: "center", justifyContent: "center" }}>Terketik</div>
            <div style={{ ...gayaBadan, fontWeight: 600, fontSize: 40, marginTop: 24 }}>Gamis Nayra</div>
            <div style={{ ...gayaJudul, margin: "16px 40px 0", height: 250, borderRadius: 14, border: `7px solid ${salah ? MERAH : warna.navy}`, backgroundColor: warna.kertas, fontSize: 190, display: "flex", alignItems: "center", justifyContent: "center", color: salah ? MERAH : warna.tinta }}>{"1".repeat(n)}{!salah && t % 0.7 < 0.4 ? <span style={{ width: 8, height: 150, marginLeft: 8, backgroundColor: warna.navy }} /> : null}</div>
          </div>
        </div>
        <svg width="530" height="110" viewBox="0 0 530 110" style={{ position: "absolute", left: 0, top: 512, overflow: "visible" }} aria-hidden><path d="M10 0 L520 0 L566 84 Q568 100 550 100 L-20 100 Q-38 100 -36 84 Z" fill={bahan.logam} />{[16, 38, 60].map((y, b) => Array.from({ length: 11 }, (_, i) => <rect key={`${b}${i}`} x={18 - b * 7 + i * (45 + b * 1.3)} y={y} width="36" height="15" rx="4" fill={b === 0 && i === 0 && KETIK.some((d) => t > d && t < d + 0.12) ? warna.stabilo : warna.tinta} />))}</svg>
      </Benda>
      <Benda z={6} p={{ x: 500, y: 1382, s: taruh(t, 14.75, 0.3) }} w={450} h={112}><Plakat w={450} h={112} ukuran={56} merah>Stok ikut salah</Plakat></Benda>
    </div>
  );
};

// ───────────────────────── Caranya: baju lewat di belakang kamera HP ─────────────────────────

/** Detik tiap label lewat di tengah bidik. */
const BIP = [18.95, 19.75, 20.5, 21.3];
const JARAK = 330;
const PindaiHp: React.FC<{ t: number }> = ({ t }) => {
  if (t < 15.6 || t > 22.7) return null;
  const pergi = maju01(t, 22.0, 0.45, cepat);
  const p = lintasan(t, [[15.75, { x: 210, y: 2000, s: 0.95, r: 5 }], [16.45, { x: 210, y: 500, s: 0.95 }]]);
  const buka = maju01(t, 17.85, 0.4, halus);
  // geser deretan: berhenti sebentar di tiap label
  const geser = lintasan(t, [[17.9, { x: 2, y: 0 }], ...BIP.map((b, i) => [b - 0.12, { x: -i, y: 0 }] as [number, { x: number; y: number }]).flatMap((k, i) => [k, [BIP[i] + 0.15, k[1]] as [number, { x: number; y: number }]])]).x;
  const n = BIP.filter((b) => t > b).length;
  const akhir = BIP.reduce((m, b) => (t > b ? Math.max(m, Math.exp(-(t - b) * 7)) : m), 0);
  const deret = (besar: number, cy: number, cx: number) => WARNA.slice(0, 7).map((w, i) => {
    const x = cx + (i - 1 + geser) * JARAK * besar;
    const kena = i >= 1 && t > (BIP[i - 1] ?? 99);
    return (
      <div key={i} style={{ position: "absolute", left: x - 150 * besar, top: cy - 180 * besar, transform: `scale(${2 * besar})`, transformOrigin: "0 0" }}>
        <Baju warnaKain={w} />
        <div style={{ position: "absolute", left: 35, top: 74, width: 80, height: 80, borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center", backgroundColor: kena ? warna.stabilo : warna.kertas, boxShadow: "0 3px 8px rgba(8,6,40,0.35)" }}><Qr sisi={62} /></div>
      </div>
    );
  });
  return (
    <div style={{ position: "absolute", inset: 0, transform: `translateY(${1600 * pergi}px)` }}>
      <div style={{ position: "absolute", left: -200, right: -200, top: 1140, height: 26, backgroundColor: warna.kertas, opacity: buka }} />
      <div style={{ opacity: buka }}>{deret(0.86, 985, 523)}</div>
      <Benda z={3} p={p} w={660} h={1360} asal="0 0">
        <LayarHP jam="17.05" latarLayar={warna.mailer}>
          <div style={{ position: "absolute", inset: "70px 0 0 0", backgroundColor: warna.mailer, overflow: "hidden" }}>
            <KepalaToko judul="Stok Opname" />
            <div style={{ padding: "40px 30px", opacity: 1 - buka }}>
              <div style={{ position: "relative" }}><TombolHP tinggi={150} style={{ fontSize: 56 }}>Scan Stok Opname</TombolHP><div style={{ position: "absolute", left: 420, top: 80 }}><TitikKlik t={t} klik={17.65} /></div></div>
              <div style={{ marginTop: 28, height: 130, borderRadius: 12, backgroundColor: warna.kertas }} /><div style={{ marginTop: 20, height: 130, borderRadius: 12, backgroundColor: warna.kertas }} />
            </div>
            <div style={{ position: "absolute", inset: "98px 0 0 0", opacity: buka, backgroundColor: "#9EA4B8", overflow: "hidden" }}>
              {deret(1.05, 340, 317)}
              <svg width="640" height="640" viewBox="0 0 640 640" style={{ position: "absolute", left: 0, top: 40 }} aria-hidden>
                {[[1, 1], [-1, 1], [1, -1], [-1, -1]].map(([a, b]) => <path key={`${a}${b}`} d={`M${317 - a * 150} ${330 - b * 90} L${317 - a * 150} ${330 - b * 150} L${317 - a * 90} ${330 - b * 150}`} stroke={warna.kertas} strokeWidth="14" fill="none" strokeLinecap="round" strokeLinejoin="round" />)}
                <rect x="180" y={325 + 110 * Math.sin(t * 6)} width="274" height="9" rx="4" fill={warna.stabilo} />
              </svg>
              <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, top: 625, backgroundColor: warna.kertas, textAlign: "center" }}>
                <div style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 46, paddingTop: 14 }}>Sudah discan</div>
                <div style={{ ...gayaJudul, fontSize: 150, lineHeight: 1.1, color: warna.navy, transform: `scale(${1 + 0.18 * akhir})` }}>{n} pcs</div>
              </div>
            </div>
          </div>
        </LayarHP>
      </Benda>
      {BIP.map((b) => {
        const u = maju01(t, b, 0.65, lurus);
        return u > 0 && u < 1 ? <Benda key={b} z={6} p={{ x: 640, y: 800 - 150 * u, o: 1 - u * u, s: 1 + 0.2 * u }} w={170} h={130}><div style={{ ...gayaJudul, height: 130, borderRadius: 24, backgroundColor: warna.stabilo, fontSize: 96, display: "flex", alignItems: "center", justifyContent: "center" }}>+1</div></Benda> : null;
      })}
    </div>
  );
};

// ───────────────────────── Kejutan: rak menyala, angka 1 terbang ke dua HP, 7 + 4 = 11 ─────────────────────────

/** Detik label ke-k menyala: Sari mulai dari kiri atas, Rani ikut sesudah namanya disebut. */
const NYALA = ISI.map((_, k) => (k < SARI ? 22.85 + k * 0.36 : 23.95 + (k - SARI) * 0.36));
const TERBANG = 0.42;
const SATU = 26.75;
const HP_XY = [{ x: 90, y: 1148 }, { x: 630, y: 1148 }];
const RakNyala: React.FC<{ t: number }> = ({ t }) => {
  if (t < 22.0 || t > 28.2) return null;
  const masuk = maju01(t, 22.2, 0.45);
  const pergi = maju01(t, 27.5, 0.45, cepat);
  const hitung = (rani: boolean) => NYALA.filter((d, k) => k >= SARI === rani && t > d + TERBANG).length;
  const denyut = (rani: boolean) => NYALA.reduce((m, d, k) => (k >= SARI === rani && t > d + TERBANG ? Math.max(m, Math.exp(-(t - d - TERBANG) * 9)) : m), 0);
  const lompat = maju01(t, SATU - 0.42, 0.42, cepat);
  const jadi = t >= SATU;
  const besar = jadi ? 1 + 0.35 * Math.exp(-(t - SATU) * 6) : 0;
  return (
    <div style={{ position: "absolute", inset: 0, transform: `translateY(${-1700 * pergi}px)` }}>
      <Benda p={{ x: RAK.x + 81 + 1150 * (1 - masuk), y: 505, s: 0.82 }} w={900} h={752} asal="0 0"><RakBesar nyala={(k) => (t > NYALA[k] ? 0.35 + 0.65 * Math.exp(-(t - NYALA[k]) * 3) : 0)} /></Benda>
      {HP_XY.map((h, i) => <Benda key={i} z={4} p={{ x: h.x, y: h.y + 900 * (1 - maju01(t, i ? 23.35 : 22.35, 0.4)) }} w={300} h={350}><HpHitung nama={i ? "HP Rani" : "HP Sari"} angka={hitung(i === 1)} denyut={denyut(i === 1)} /></Benda>)}
      {NYALA.map((d, k) => {
        const u = maju01(t, d + 0.04, TERBANG - 0.04, halus);
        if (u <= 0 || u >= 1) return null;
        const q = tempat(ISI[k]);
        const a = { x: RAK.x + 81 + (q.x + 20) * 0.82, y: 505 + (q.y + 60) * 0.82 };
        const h = HP_XY[k < SARI ? 0 : 1];
        return <Benda key={k} z={6} p={{ x: a.x + (h.x + 95 - a.x) * u, y: a.y + (h.y + 160 - a.y) * u - 160 * Math.sin(u * Math.PI), s: 1 + 0.3 * Math.sin(u * Math.PI) }} w={110} h={110}><div style={{ ...gayaJudul, width: 110, height: 110, borderRadius: 55, backgroundColor: warna.stabilo, fontSize: 82, display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 14px 24px rgba(8,6,40,0.5)" }}>1</div></Benda>;
      })}
      {lompat > 0 && !jadi ? HP_XY.map((h, i) => <Benda key={i} z={7} p={{ x: h.x + 50 + (410 - h.x - 50) * lompat, y: h.y + 130 - 330 * lompat, s: 1 + 0.5 * lompat }} w={200} h={200}><div style={{ ...gayaJudul, width: 200, height: 200, borderRadius: 100, backgroundColor: warna.stabilo, fontSize: 150, display: "flex", alignItems: "center", justifyContent: "center" }}>{i ? 4 : 7}</div></Benda>) : null}
      {jadi ? <Benda z={8} p={{ x: 270, y: 690, s: besar }} w={480} h={400}><div style={{ width: 480, height: 400, borderRadius: 40, backgroundColor: warna.stabilo, textAlign: "center", boxShadow: "0 40px 70px -16px rgba(8,6,40,0.95)" }}><div style={{ ...gayaJudul, fontSize: 270, lineHeight: "290px" }}>11</div><div style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 62 }}>7 + 4 pcs</div></div></Benda> : null}
    </div>
  );
};

// ───────────────────────── Hasil: selisih dan Terapkan ─────────────────────────

const TERAP = 33.2;
const Hasil: React.FC<{ t: number }> = ({ t }) => {
  if (t < 27.6 || t > 36.3) return null;
  const p = lintasan(t, [[27.7, { x: 210, y: 2000, s: 0.95, r: 5 }], [28.35, { x: 210, y: 500, s: 0.95 }], [35.55, { x: 210, y: 500, s: 0.95 }], [36.05, { x: 210, y: 2100, s: 0.95, r: -5 }]]);
  const sudah = t > TERAP;
  const ganti = maju01(t, 34.2, 0.4, halus);
  const angka = (judul: string, isi: string, pada: number, disebut: number, merah?: boolean) => {
    const m = taruh(t, pada, 0.3);
    const denyut = Math.sin(maju01(t, disebut, 0.45, lurus) * Math.PI);
    return <div style={{ height: 168, borderRadius: 14, marginTop: 18, backgroundColor: merah && m > 0 ? warna.stabilo : warna.kertas, padding: "0 34px", display: "flex", alignItems: "center", justifyContent: "space-between", transform: `scale(${1 + 0.06 * denyut})` }}><span style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 58 }}>{judul}</span><span style={{ ...gayaJudul, fontSize: 116, color: merah ? MERAH : warna.navy, transformOrigin: "100% 50%", transform: `scale(${m * (1 + 0.25 * denyut)})` }}>{isi}</span></div>;
  };
  return (
    <Benda z={3} p={p} w={660} h={1360} asal="0 0">
      <LayarHP jam="17.20" latarLayar={warna.mailer}>
        <div style={{ position: "absolute", inset: "70px 0 0 0", backgroundColor: warna.mailer }}>
          <KepalaToko judul="Hasil Scan" />
          <div style={{ padding: "26px 28px" }}>
            <div style={{ ...gayaJudul, fontSize: 54 }}>Gamis Nayra</div>
            {angka("Sistem", String(SISTEM), 28.2, 29.95)}
            {angka("Scan", String(ISI.length), 28.35, 31.05)}
            {angka("Selisih", "−1", 28.75, 28.9, true)}
            <div style={{ position: "relative", marginTop: 26 }}>
              <TombolHP tinggi={136} aktif style={{ fontSize: 60, gap: 18, transform: `scale(${1 - 0.05 * Math.max(0, 1 - Math.abs(t - TERAP) / 0.12)})` }}>{sudah ? <><Centang s={62} />Diterapkan</> : "Terapkan"}</TombolHP>
              <div style={{ position: "absolute", left: 420, top: 74 }}><TitikKlik t={t} klik={TERAP} /></div>
            </div>
            <div style={{ marginTop: 24, height: 160, borderRadius: 14, border: `5px solid ${warna.navy}`, backgroundColor: warna.kertas, boxSizing: "border-box", padding: "0 30px", display: "flex", alignItems: "center", justifyContent: "space-between", opacity: maju01(t, 33.7, 0.3) }}>
              <span style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 52, whiteSpace: "nowrap" }}>Stok sekarang</span>
              <span style={{ ...gayaJudul, position: "relative", width: 150, height: 130, overflow: "hidden", fontSize: 110, lineHeight: "130px", color: warna.navy, textAlign: "right" }}><span style={{ position: "absolute", right: 0, top: -130 * ganti }}>12<br />11</span></span>
            </div>
          </div>
        </div>
      </LayarHP>
    </Benda>
  );
};

// ───────────────────────── Ajakan ─────────────────────────

const Rapi: React.FC<{ t: number }> = ({ t }) => {
  if (t < 35.6) return null;
  const masuk = maju01(t, 35.75, 0.5);
  const laci = maju01(t, 36.7, 0.35, halus) - maju01(t, 37.8, 0.35, halus);
  const papan = lintasan(t, [[36.3, { x: 350, y: 1000, s: 0.75 }], [36.9, { x: 350, y: 960, s: 0.75, r: 4 }], [37.6, { x: 350, y: 1330, s: 0.7 }]]);
  return (
    <>
      <Benda p={{ x: 105 + 1150 * (1 - masuk), y: 590, s: 0.9 }} w={900} h={752} asal="0 0"><RakBesar nyala={() => 0.25} /></Benda>
      <SariPanggung t={t} p={{ x: 70 - 700 * (1 - masuk), y: 860, s: 1.3 }} raut="senang" lirik={0.7} />
      <SariPanggung t={t + 1} p={{ x: 650 + 700 * (1 - masuk), y: 860, s: 1.3 }} raut="senang" lirik={-0.7} kerudung="olive" atasan="krem" />
      {t > 36.2 && t < 37.75 ? <Benda z={2} p={papan} w={380} h={500} asal="50% 0"><PapanCatatan /></Benda> : null}
      <div style={{ position: "absolute", inset: 0, zIndex: 3, transform: `translateY(${140 + 700 * (1 - masuk)}px)` }}>
        <Meja />
        <div style={{ position: "absolute", left: 260 - 20 * laci, top: 1190 + 46 * laci, width: 500 + 40 * laci, height: 130, borderRadius: 14, backgroundColor: "#3B35A8", border: `6px solid ${warna.navyTerang}`, boxSizing: "border-box", boxShadow: laci > 0 ? "0 30px 40px -14px rgba(8,6,40,0.9)" : undefined }}><div style={{ width: 130, height: 22, borderRadius: 11, margin: "46px auto 0", backgroundColor: bahan.logam }} /></div>
      </div>
    </>
  );
};

const Panggung: React.FC<{ t: number }> = ({ t }) => {
  const mundur = maju01(t, 38.0, 1.6, halus);
  const getar = sentakan(t, BUNYI + 0.95, 8) + sentakan(t, 13.45, 10) + sentakan(t, SATU, 20) + sentakan(t, TERAP, 5);
  return (
    <AbsoluteFill style={{ transform: `translateY(${getar}px) scale(${1 - 0.06 * mundur})`, transformOrigin: "510px 1180px" }}>
      <Manual t={t} />
      <Ketik t={t} />
      <PindaiHp t={t} />
      <RakNyala t={t} />
      <Hasil t={t} />
      <Rapi t={t} />
    </AbsoluteFill>
  );
};

const EFEK: EfekSuara[] = [
  ["cap", 0.05, 0.3], ["kertas", 0.7, 0.26], ["kertas", 1.4, 0.22, 1.1], ["sedot", 2.4, 0.16], ...HITUNG.map((d, i) => ["ketuk", d, 0.3, 1 + i * 0.07] as EfekSuara),
  ["langkah", BUNYI, 0.4], ["langkah", BUNYI + 0.25, 0.4, 1.1], ["salah", BUNYI + 0.4, 0.22], ...HITUNG.map((_, i) => ["jatuh", BUNYI + 0.85 + i * 0.06, 0.18, 1.2 + i * 0.05] as EfekSuara),
  ["sedot", 9.3, 0.16], ...KETIK.map((d) => ["ketuk", d, 0.4, 0.9] as EfekSuara), ["salah", 13.45, 0.32], ["cap", 14.8, 0.26],
  ["sedot", 15.7, 0.16], ["saklar", 17.65, 0.5], ...BIP.map((d) => ["bip", d, 0.42] as EfekSuara),
  ["sedot", 22.1, 0.16], ...NYALA.map((d, k) => ["bip", d, 0.26, k < SARI ? 1 : 1.18] as EfekSuara), ["sedot", SATU - 0.42, 0.24], ["jatuh", SATU, 0.65], ["cap", SATU + 0.02, 0.5],
  ["sedot", 27.6, 0.16], ["ketuk", 28.8, 0.32], ["ketuk", 30.0, 0.32, 1.1], ["ketuk", 31.1, 0.32, 1.2], ["saklar", TERAP, 0.55], ["kertas", 34.25, 0.34, 1.2], ["bip", 34.6, 0.24],
  ["sedot", 35.6, 0.16], ["kertas", 36.7, 0.3], ["jatuh", 38.05, 0.34, 0.9],
];

export const StokOpnameMasihManual: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  return (
    <Latar varian="navy">
      <Panggung t={t} />
      <Judul t={t} dari={-1} sampai={2.35} baris={["Stok opname masih", "dicatat manual?"]} stabilo="manual?" ukuran={94} />
      <Judul t={t} dari={2.65} sampai={7.3} baris={["Hitung isi rak", "satu per satu"]} ukuran={104} />
      <Judul t={t} dari={7.65} sampai={9.2} baris={["Tadi sampai", "berapa?"]} stabilo="berapa?" ukuran={108} />
      <Judul t={t} dari={9.55} sampai={15.5} baris={["Dicatat 11,", "terketik 111"]} stabilo="111" ukuran={108} />
      <Judul t={t} dari={15.95} sampai={18.3} baris={["Buka Scan", "Stok Opname"]} ukuran={104} />
      <Judul t={t} dari={18.45} sampai={22.0} baris={["1 kali scan,", "1 pcs"]} stabilo="1 pcs" ukuran={108} />
      <Judul t={t} dari={22.3} sampai={27.5} baris={["Dua HP,", "satu hitungan"]} ukuran={106} />
      <Judul t={t} dari={27.8} sampai={35.5} baris={["Selisihnya", "langsung kelihatan"]} ukuran={98} stabilo="kelihatan" />
      <Judul t={t} dari={35.9} sampai={A.akhir + 1} baris={["Opname Anda", "berapa hari?"]} stabilo="hari?" ukuran={104} />
      <BarisAjakan t={t} pada={38.55} />
      <Audio src={staticFile("suara/konten/R17-stok-opname-masih-manual-narasi-laras.mp3")} />
      <DaftarEfek daftar={EFEK} />
      <SisipOutro setelah={DURASI_ISI} />
    </Latar>
  );
};
