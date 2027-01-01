/**
 * R46 · Harga belum ada, PO ditunda? — naskah: `naskah/R46-harga-belum-ada-po-ditunda.md`.
 * Episode 46 serial "Sehari Jadi Admin PO". Satu jam `t` (detik) mengikuti kata di narasi jadi. Kejutannya: kereta PO
 * berangkat duluan membawa pesanan, label harganya mengejar naik motor.
 */
import { AbsoluteFill, Audio, staticFile, useCurrentFrame } from "remotion";
import { detik, FPS, gayaBadan, gayaJudul, gayaPadat, gayaSemiPadat, tintaPudar, warna } from "../brand";
import { durasiDenganOutro, Latar, LayarHP, SisipOutro } from "../komponen";
import { Baju, bahan, Benda, kain, lintasan, maju01, Orang, TitikKlik, taruh, type WarnaKain } from "../komponen/analogi";
import { LenganJangkau } from "./reels/alat";
import { Plakat } from "./reels/benda";
import { BarisAjakan, cepat, ChatBesar, DaftarEfek, type EfekSuara, halus, Judul, KepalaToko, lurus, SariPanggung, sentakan, TombolHP } from "./reels/bersama";

/** Akhir isi: narasi `R46-harga-belum-ada-po-ditunda-narasi-laras.mp3` selesai di 40,0 dtk. */
const A = { akhir: 40.3 } as const;
const DURASI_ISI = detik(A.akhir);
export const DURASI_PO_DITUNDA = durasiDenganOutro(DURASI_ISI);

const REL = 1290;
const PERON = 1400;
const RODA = (x: number, y: number, r: number, putar: number) => (
  <g key={x} transform={`translate(${x} ${y}) rotate(${putar})`}>
    <circle r={r} fill={warna.tinta} />
    <circle r={r * 0.62} fill={warna.mailerTua} />
    <path d={`M0 ${-r * 0.6} L0 ${r * 0.6} M${-r * 0.6} 0 L${r * 0.6} 0`} stroke={bahan.logamGelap} strokeWidth="7" />
  </g>
);

/** Lokomotif 360 × 330 menghadap kanan, rodanya di dasar kotak. */
const Lok: React.FC<{ t: number; putar: number; badan?: WarnaKain; sedih?: number }> = ({ t, putar, badan, sedih = 0 }) => {
  const utama = badan ? kain[badan].utama : warna.navyTerang;
  const gelap = badan ? kain[badan].gelap : "#574FCB";
  return (
    <svg width="360" height="330" viewBox="0 0 360 330" style={{ display: "block", overflow: "visible" }} aria-hidden>
      {[0, 1, 2].map((i) => {
        const u = (t * 0.7 + i / 3) % 1;
        return <circle key={i} cx={268 - u * 90} cy={40 - u * 110} r={16 + u * 30} fill={warna.kertas} opacity={0.75 * (1 - u)} />;
      })}
      <path d="M244 110 L252 44 L292 44 L300 110 Z" fill={gelap} />
      <rect x="242" y="34" width="60" height="20" rx="8" fill={warna.stabilo} />
      {/* kabin */}
      <rect x="6" y="40" width="160" height="220" rx="12" fill={utama} />
      <rect x="-6" y="26" width="184" height="26" rx="10" fill={gelap} />
      <rect x="34" y="76" width="104" height="80" rx="10" fill="#DDD9F7" />
      {/* badan */}
      <path d="M160 108 L300 108 Q350 108 350 168 L350 260 L160 260 Z" fill={utama} />
      <rect x="6" y="212" width="344" height="20" fill={gelap} />
      <path d="M346 236 L388 286 L320 286 L320 236 Z" fill={bahan.logamGelap} />
      <rect x="0" y="254" width="352" height="20" rx="6" fill="#120E4A" />
      {/* wajah */}
      {[254, 308].map((x) => <g key={x}><ellipse cx={x} cy="152" rx="16" ry="18" fill={warna.kertas} /><circle cx={x + 4} cy={154 + sedih * 4} r="8" fill={warna.tinta} /></g>)}
      <path d={sedih > 0.5 ? "M264 200 Q282 186 300 200" : "M262 186 Q282 206 302 186"} fill="none" stroke={warna.tinta} strokeWidth="7" strokeLinecap="round" />
      {[62, 160, 270].map((x) => RODA(x, 286, 42, putar))}
    </svg>
  );
};

/** Gerbong terbuka 265 × 240, rodanya di dasar kotak. Penumpangnya digambar di belakang dindingnya. */
const Gerbong: React.FC<{ putar: number; nama?: string; badan?: WarnaKain; children?: React.ReactNode; label?: React.ReactNode }> = ({ putar, nama, badan, children, label }) => (
  <div style={{ position: "relative", width: 265, height: 240 }}>
    {children}
    <svg width="265" height="240" viewBox="0 0 265 240" style={{ position: "absolute", inset: 0, overflow: "visible" }} aria-hidden>
      <rect x="255" y="158" width="40" height="12" fill={bahan.logamGelap} />
      <rect x="0" y="40" width="260" height="140" rx="10" fill={badan ? kain[badan].utama : warna.navyTerang} />
      <rect x="-8" y="34" width="276" height="20" rx="8" fill={badan ? kain[badan].gelap : "#574FCB"} />
      <rect x="0" y="168" width="260" height="18" rx="6" fill="#120E4A" />
      {[58, 202].map((x) => RODA(x, 202, 34, putar))}
    </svg>
    {nama ? <div style={{ ...gayaSemiPadat, fontWeight: 700, position: "absolute", left: 0, width: 260, top: 66, textAlign: "center", fontSize: 38, color: warna.kertas, whiteSpace: "nowrap" }}>{nama}</div> : null}
    {label}
  </div>
);

/** Label harga kertas bertali. */
const LabelHarga: React.FC<{ w: number; isi: string; ukuran?: number; atas?: string }> = ({ w, isi, ukuran = 54, atas }) => (
  <div style={{ position: "relative", width: w, boxSizing: "border-box", padding: "10px 12px 12px 38px", borderRadius: "40px 12px 12px 40px", backgroundColor: warna.stabilo, color: warna.tinta, whiteSpace: "nowrap", boxShadow: "0 14px 22px -10px rgba(8,6,40,0.8)" }}>
    <span style={{ position: "absolute", left: 14, top: "50%", width: 18, height: 18, marginTop: -9, borderRadius: 9, backgroundColor: warna.navyGelap }} />
    {atas ? <div style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 32, lineHeight: 1.1 }}>{atas}</div> : null}
    <div style={{ ...gayaJudul, fontSize: ukuran, lineHeight: 1.1 }}>{isi}</div>
  </div>
);

/** Motor yang dinaiki label harga, 250 × 250, menghadap kanan. */
const Motor: React.FC<{ putar: number; isi?: string; label?: boolean }> = ({ putar, isi = "Rp ?", label = true }) => (
  <div style={{ position: "relative", width: 250, height: 250 }}>
    {label ? <div style={{ position: "absolute", left: 20, top: 8, transform: "rotate(-4deg)" }}><LabelHarga w={200} isi={isi} ukuran={50} /><svg width="200" height="60" viewBox="0 0 200 60" style={{ position: "absolute", left: 0, top: 76, overflow: "visible" }} aria-hidden><path d="M110 0 L150 30 M120 -4 L172 14" stroke="#C9B000" strokeWidth="13" strokeLinecap="round" /></svg></div> : null}
    <svg width="250" height="250" viewBox="0 0 250 250" style={{ position: "absolute", inset: 0, overflow: "visible" }} aria-hidden>
      <path d="M188 96 L166 92 M188 96 L212 208" stroke={warna.tinta} strokeWidth="12" strokeLinecap="round" fill="none" />
      <path d="M30 140 Q34 120 60 122 L130 124 Q140 168 168 168 L188 118 L206 130 L192 196 Q186 208 168 206 L70 206 Q30 200 30 140 Z" fill={kain.maroon.utama} />
      <path d="M26 128 Q40 104 76 110 L128 114 L128 128 L30 134 Z" fill={warna.tinta} />
      <circle cx="202" cy="126" r="12" fill={warna.kertas} />
      {[54, 212].map((x) => RODA(x, 212, 36, putar))}
    </svg>
  </div>
);

/** Papan peron 840 × 210: foto, nama PO, dan kolom harganya. */
const Papan: React.FC<{ foto: number; harga: string; kosong?: number; ganti?: number; nyala?: boolean }> = ({ foto, harga, kosong = 0, ganti = 1, nyala }) => (
  <div style={{ position: "relative", width: 840, height: 200, borderRadius: 16, backgroundColor: "#120E4A", border: `8px solid ${warna.navyTerang}`, boxSizing: "border-box", display: "flex", alignItems: "center", padding: "0 20px", gap: 22, whiteSpace: "nowrap" }}>
    <div style={{ width: 132, height: 148, borderRadius: 8, backgroundColor: foto > 0 ? "#DDD9F7" : "#2A2473", overflow: "hidden", flexShrink: 0 }}>{foto > 0 ? <div style={{ transform: `translate(-9px, -16px) scale(${0.68 * foto})` }}><Baju warnaKain="dusty" /></div> : null}</div>
    <div style={{ flex: 1 }}>
      <div style={{ ...gayaSemiPadat, fontSize: 34, color: "rgba(255,255,255,0.75)" }}>PO</div>
      <div style={{ ...gayaJudul, fontSize: 48, color: warna.kertas }}>Gamis Kirana</div>
    </div>
    <div style={{ width: 300, height: 148, borderRadius: 10, boxSizing: "border-box", padding: "14px 0", textAlign: "center", backgroundColor: nyala ? warna.stabilo : "#2A2473", border: kosong > 0 ? `6px dashed ${warna.stabilo}` : undefined }}>
      <div style={{ ...gayaSemiPadat, fontSize: 32, color: nyala ? warna.tinta : "rgba(255,255,255,0.75)" }}>Harga</div>
      <div style={{ ...gayaJudul, fontSize: harga === "Rp200.000" ? 45 : 50, lineHeight: 1.3, color: nyala ? warna.tinta : warna.kertas, transform: `scaleY(${ganti})`, opacity: kosong > 0 ? kosong : 1 }}>{harga}</div>
    </div>
  </div>
);

/** Palang perlintasan, porosnya di kanan. `angkat` 0..1. */
const Palang: React.FC<{ x: number; angkat: number }> = ({ x, angkat }) => (
  <svg width="460" height="420" viewBox="0 0 460 420" style={{ position: "absolute", left: x - 420, top: REL - 400, overflow: "visible" }} aria-hidden>
    <rect x="404" y="150" width="34" height="260" rx="8" fill={warna.mailerTua} />
    <g transform={`rotate(${angkat * 80} 420 190)`}>
      <rect x="0" y="172" width="450" height="34" rx="17" fill={warna.kertas} />
      {[20, 110, 200, 290].map((q) => <path key={q} d={`M${q + 14} 172 L${q + 62} 172 L${q + 44} 206 L${q - 4} 206 Z`} fill="#A33A2C" />)}
    </g>
    <circle cx="420" cy="190" r="24" fill={warna.tinta} />
  </svg>
);

const Topi: React.FC = () => (
  <svg width="260" height="120" viewBox="0 0 260 120" style={{ position: "absolute", left: 0, top: -22, overflow: "visible" }} aria-hidden>
    <path d="M62 62 Q56 14 130 10 Q204 14 198 62 Z" fill="#120E4A" />
    <path d="M58 58 Q130 38 202 58 L206 80 Q130 58 54 80 Z" fill={warna.stabilo} />
    <path d="M66 80 Q130 60 194 80 Q176 96 130 92 Q84 96 66 80 Z" fill={warna.tinta} />
  </svg>
);

const RESELLER = [
  { nama: "Rumah Sekar", hijab: "mocca", baju: "sage" },
  { nama: "Butik Aisyah", hijab: "sage", baju: "krem" },
  { nama: "Gamis Nia", hijab: "olive", baju: "dusty" },
] as const;
const Pesanan: React.FC = () => (
  <div style={{ width: 92, height: 108, borderRadius: 4, boxSizing: "border-box", padding: 12, backgroundColor: warna.kertas, boxShadow: "0 8px 14px -6px rgba(8,6,40,0.8)" }}>{[60, 44, 56, 36].map((w, i) => <div key={i} style={{ width: w, height: 8, borderRadius: 4, marginBottom: 12, backgroundColor: i ? warna.mailerTua : warna.navyTerang }} />)}</div>
);

// ───────────────────────── Stasiun dan kereta: satu dunia dari awal sampai akhir ─────────────────────────

const HARI = [9.5, 10.6, 11.65] as const;
const JALAN = 18.35;
const TIBA = 23.3;
const LANJUT = 35.45;

/** Jarak tempuh kereta (px) pada detik t: 0 → 5200 di stasiun Produksi. */
const JAUH = 5200;
const tempuh = (t: number) => JAUH * maju01(t, JALAN, TIBA - JALAN, (n) => (n < 0.25 ? n * n * 2 : n > 0.8 ? 1 - (1 - n) * (1 - n) * 2.5 : 0.125 + (n - 0.25) * (0.775 / 0.55)));

const Dunia: React.FC<{ t: number }> = ({ t }) => {
  const baru = t > 36.35;
  const jauh = tempuh(t);
  const pergi = maju01(t, LANJUT, 0.9, cepat);
  // kamera: dekat ke lokomotif di hook, menjauh sesudahnya
  const dekat = 1 - maju01(t, 2.65, 0.6, halus);
  const lari = maju01(t, JALAN + 0.3, 0.8, halus) - maju01(t, TIBA - 0.3, 0.7, halus);
  const s = 1 + 0.5 * dekat - 0.2 * lari;
  const ox = 45 - 255 * dekat + 60 * lari;
  const oy = -150 * lari;
  const getar = (jauh > 0 && jauh < JAUH) || (pergi > 0 && !baru) ? Math.sin(t * 46) * 2.5 : 0;
  // kereta PO berikutnya: masuk, berhenti, berangkat tepat jam
  const keretaX = baru ? lintasan(t, [[36.4, { x: -1150, y: 0 }], [37.3, { x: 0, y: 0 }], [39.2, { x: 0, y: 0 }], [40.6, { x: 900, y: 0 }]]).x : pergi * 1250;
  const putar = (baru ? keretaX : jauh + keretaX) * 1.4;
  const naik = (k: number) => 17.75 + k * 0.25;
  const label = (k: number) => 29.45 + k * 0.28;
  const level = [{ atas: "Agen", isi: "Rp170.000" }, { atas: "Reseller", isi: "Rp180.000" }];
  const adaMotor = t > 18.5;
  const motor = lintasan(t, [[18.55, { x: -420, y: 0 }], [19.5, { x: -262, y: 0 }], [22.6, { x: -240, y: 0 }], [24.1, { x: 10, y: 0 }]]);
  const loncat = t > 18.6 && t < 24 ? Math.abs(Math.sin(t * 11)) * 12 : 0;
  const papan2 = t > 20 && !baru;
  const harga2 = t > 28.0;
  const lain = lintasan(t, [[12.0, { x: -760, y: 0 }], [12.75, { x: 75, y: 0 }], [13.95, { x: 75, y: 0 }], [15.1, { x: 1300, y: 0 }]]);
  const pindah = lintasan(t, [[13.1, { x: 52, y: 1184, s: 0.86 }], [13.65, { x: 168, y: 866, s: 0.86 }, 130]]);
  const melambai = t > 12.5 && t < 13.1 ? Math.sin(t * 20) * 6 : 0;
  const tutupPapan = maju01(t, 35.5, 0.5, halus);
  return (
    <div style={{ position: "absolute", inset: 0 }}>
      <div style={{ position: "absolute", inset: 0, transform: `translate(${ox}px, ${getar + oy}px) scale(${s})`, transformOrigin: `540px ${REL}px` }}>
        {/* tiang dan bukit yang lewat */}
        {t > 18 && t < 24 ? Array.from({ length: 12 }, (_, i) => {
          const x = 1500 + i * 420 - jauh * 0.9;
          return x > -500 && x < 1500 ? <div key={i} style={{ position: "absolute", left: x, top: 660, width: 16, height: REL - 660, backgroundColor: "#3A3494" }}><div style={{ position: "absolute", left: -50, top: 30, width: 116, height: 12, borderRadius: 6, backgroundColor: "#3A3494" }} /></div> : null;
        }) : null}
        {/* rel */}
        <div style={{ position: "absolute", left: -900, width: 2900, top: REL, height: 1400, backgroundColor: "#1D1870", borderTop: `12px solid ${bahan.logam}`, boxSizing: "border-box" }} />
        {Array.from({ length: 24 }, (_, i) => <div key={i} style={{ position: "absolute", left: -900 + i * 120 - (jauh % 120), top: REL + 12, width: 62, height: 22, borderRadius: 4, backgroundColor: bahan.kardusGelap }} />)}
        {/* kereta di jalur sebelah */}
        {t > 11.9 && t < 15.1 ? (
          <div style={{ position: "absolute", inset: 0, transform: `translateX(${lain.x}px)` }}>
            <div style={{ position: "absolute", left: -900, width: 3000, top: 1086, height: 10, backgroundColor: bahan.logamGelap, transform: `translateX(${-lain.x}px)` }} />
            <Benda p={{ x: 330, y: 1090 - 330, s: 1 }} w={360} h={330}><Lok t={t} putar={lain.x} badan="maroon" /></Benda>
            <Benda p={{ x: 30, y: 1090 - 240 }} w={265} h={240}>
              <Gerbong putar={lain.x} badan="maroon" nama="PO lain">{t > 13.65 ? <div style={{ position: "absolute", left: 22, top: -106, transform: "scale(0.86)", transformOrigin: "50% 100%" }}><Orang warnaKain="mocca" baju="sage" badan={0} /></div> : null}</Gerbong>
            </Benda>
          </div>
        ) : null}
        {/* kereta PO */}
        <div style={{ position: "absolute", inset: 0, transform: `translateX(${keretaX}px)` }}>
          {[1, 0].map((g) => {
            const siapa = baru ? undefined : RESELLER[g + 1];
            const k = g;
            const di = baru || t > naik(k) + 0.45;
            return (
              <Benda key={g} p={{ x: 288 - g * 282, y: REL - 240 }} w={265} h={240}>
                <Gerbong putar={putar} badan={baru ? "olive" : undefined} nama={siapa?.nama ?? "Pesanan"}>
                  {di && siapa ? <div style={{ position: "absolute", left: 22, top: -106, transform: "scale(0.86)", transformOrigin: "50% 100%" }}><Orang warnaKain={siapa.hijab} baju={siapa.baju} /></div> : null}
                  {di ? [0, 1, 2].map((i) => { const d = baru ? 0 : 20.2 + g * 0.2 + i * 0.3; const q = baru ? 1 : taruh(t, d, 0.3); return q > 0 && (baru || i < 2) ? <div key={i} style={{ position: "absolute", left: baru ? 20 + i * 76 : i ? 168 : 2, top: baru ? -52 : -50 - 300 * (1 - q), transform: `rotate(${i * 9 - 6}deg)`, opacity: Math.min(1, q * 3) }}><Pesanan /></div> : null; }) : null}
                </Gerbong>
              </Benda>
            );
          })}
          <Benda p={{ x: 570, y: REL - 328 + (t < 3 ? 4 * Math.sin(t * 4) : 0) }} w={360} h={330}><Lok t={t} putar={putar} badan={baru ? "olive" : undefined} sedih={t < 17.7 ? 1 : 0} /></Benda>
          {/* label harga menempel di tiap gerbong */}
          {!baru ? [0, 1].map((g) => {
            const d = label(g);
            if (t < d) return null;
            const p = lintasan(t, [[d, { x: 60, y: 1060, s: 0.7 }], [d + 0.5, { x: 292 - g * 282, y: 1122, s: 1 }, 190]]);
            const jadi = t > 31.0 + g * 0.25;
            return <Benda key={g} z={6} p={{ ...p, r: sentakan(t, 31.0 + g * 0.25, 5) }} w={256} h={116}><LabelHarga w={256} atas={jadi ? level[g].atas : "Harga"} isi={jadi ? level[g].isi : "Rp200.000"} ukuran={37} /></Benda>;
          }) : null}
        </div>
        {/* palang */}
        {jauh < 1500 ? <div style={{ position: "absolute", inset: 0, transform: `translateX(${-jauh}px)`, zIndex: 4 }}><Palang x={1010} angkat={taruh(t, 17.7, 0.45)} /></div> : null}
        {/* motor pembawa label harga */}
        {adaMotor && (t < LANJUT + 1.2 || baru) ? <Benda z={7} p={{ x: (baru ? 40 : motor.x) - (baru ? 0 : 40 * 0), y: REL - 246 + (t > 24 ? 158 : 158 * maju01(t, 23.5, 0.5)) - loncat, o: !baru && t > LANJUT ? 1 - maju01(t, LANJUT, 0.3) : 1 }} w={250} h={250}><Motor putar={t < 24.1 ? t * 900 : 0} label={baru || t < label(0)} isi={baru || t < 24.3 ? "Rp ?" : "Harga"}  /></Benda> : null}
      </div>
      {/* papan peron pertama */}
      {t < 21 || baru ? (
        <div style={{ position: "absolute", left: 90, top: 520, transform: `translateX(${baru ? -1100 * (1 - maju01(t, 36.5, 0.45)) : -jauh}px) translateY(${baru ? 100 : 0}px)`, opacity: 1 }}>
          <Papan foto={baru || t < 2.9 ? 1 : taruh(t, 3.6, 0.35)} harga={t < 17.25 ? "belum ada" : "menyusul"} kosong={t < 17.25 ? 0.45 + 0.55 * Math.abs(Math.sin(t * 3.4)) : 0} ganti={Math.abs(Math.cos(maju01(t, 17.1, 0.3, lurus) * Math.PI))} />
          {HARI.map((d, i) => t > d && t < (HARI[i + 1] ?? 15.2) + 0.12 ? <div key={d} style={{ position: "absolute", left: 480, top: 214, transformOrigin: "50% 0", transform: `rotateX(${90 * (1 - maju01(t, d, 0.25))}deg)` }}><Plakat w={340} h={100} ukuran={62} sorot={i === 2}>{`Hari ${i + 1}`}</Plakat></div> : null)}
        </div>
      ) : null}
      {/* stasiun Produksi */}
      {papan2 ? (
        <div style={{ position: "absolute", left: 90, top: 520, transform: `translateX(${JAUH - jauh - 1250 * tutupPapan}px)` }}>
          <Papan foto={1} harga={harga2 ? "Rp200.000" : "menyusul"} nyala={harga2} ganti={Math.abs(Math.cos(maju01(t, 27.9, 0.3, lurus) * Math.PI))} />
          <div style={{ position: "absolute", left: 0, top: 218, display: "flex", gap: 20 }}><Plakat w={330} h={90} ukuran={50} navy>Produksi</Plakat><div style={{ transform: `scale(${taruh(t, 23.35, 0.3)})` }}><Plakat w={330} h={90} ukuran={50}>PO ditutup</Plakat></div></div>
        </div>
      ) : null}
      {/* peron depan */}
      {(t > 2.5 && t < 20) || t > 21.5 ? (
        <div style={{ position: "absolute", inset: 0, zIndex: 8, transform: t < 20 ? `translate(${-jauh}px, ${600 * (1 - maju01(t, 2.7, 0.5))}px)` : `translateX(${JAUH - jauh}px)` }}>
          <div style={{ position: "absolute", left: -1400, width: 3800, top: PERON, height: 900, backgroundColor: "#120E4A", borderTop: `12px solid ${warna.navyTerang}`, boxSizing: "border-box" }} />
          <div style={{ position: "absolute", left: -1400, width: 3800, top: PERON + 26, height: 10, backgroundColor: warna.stabilo, opacity: 0.8 }} />
        </div>
      ) : null}
      {/* reseller di peron */}
      {t > 3 && t < 18.8 ? RESELLER.map((r, i) => {
        const x = [52, 262, 472][i];
        const d = 4.2 + i * 0.22;
        const k = i - 1;
        const berangkat = i === 0 ? 13.1 : naik(k);
        if ((i === 0 && t > 13.65) || (i > 0 && t > naik(k) + 0.45)) return null;
        const p = i === 0
          ? (t < 13.1 ? { x, y: 1184, s: 0.86 } : pindah)
          : lintasan(t, [[berangkat, { x, y: 1184, s: 0.86 }], [berangkat + 0.45, { x: 355 - k * 282, y: REL - 240 - 106, s: 0.86 }, 120]]);
        const jalan = maju01(t, d, 0.5);
        const lompat = Math.abs(Math.sin(maju01(t, d, 0.5, lurus) * Math.PI * 2)) * 30;
        return (
          <div key={r.nama} style={{ position: "absolute", inset: 0, zIndex: t > berangkat ? 9 : 7 }}>
            <Benda p={{ ...p, x: p.x - 700 * (1 - jalan), y: p.y - lompat, r: i === 0 ? melambai : 0 }} w={220} h={250} asal="50% 100%"><Orang warnaKain={r.hijab} baju={r.baju} kesal={t > 11.6 && t < 17.3} /></Benda>
            {t < berangkat ? <Benda p={{ x: x + 142 - 700 * (1 - jalan), y: 1322 - lompat, r: 6, s: 0.72 }} w={92} h={108}><Pesanan /></Benda> : null}
          </div>
        );
      }) : null}
      {t > 20.2 && t < 22.6 ? [["Pesan 12 pcs, Kak", 20.3, 96, 545, 520], ["Aku 8 pcs ya", 21.0, 480, 690, 400]].map(([pesan, d, x, y, w]) => <Benda key={pesan} z={10} p={{ x: x as number, y: y as number, s: taruh(t, d as number, 0.3) * (1 - maju01(t, 22.3, 0.2)) }} w={w as number} h={120} asal="20% 100%"><ChatBesar pesan={pesan as string} w={w as number} ukuran={50} /></Benda>) : null}
      {t > 4.9 && t < 6.3 ? <Benda z={10} p={{ x: 90, y: 1010, s: taruh(t, 5.0, 0.3) * (1 - maju01(t, 6.1, 0.18)) }} w={520} h={120} asal="20% 100%"><ChatBesar pesan="Kak, kapan PO-nya?" w={560} ukuran={50} /></Benda> : null}
      {t > 12.4 && t < 13.2 ? <Benda z={10} p={{ x: 60, y: 1052, s: taruh(t, 12.55, 0.25) }} w={520} h={120} asal="10% 100%"><ChatBesar pesan="Aku duluan ya, Kak" w={550} ukuran={50} /></Benda> : null}
      {/* Sari, kepala stasiun */}
      {(t > 2.6 && t < 19.5) || t > 22 ? (
        <div style={{ position: "absolute", inset: 0, zIndex: 7, transform: `translate(${t < 20 ? -jauh : JAUH - jauh}px, ${500 * (1 - maju01(t, 2.8, 0.5))}px)` }}>
          <SariPanggung t={t} p={{ x: 715, y: 1130, s: 0.86 }} raut={t < 9 ? "biasa" : t < 13 ? "lelah" : t < 15.2 ? "kaget" : t < 17.6 ? "biasa" : "senang"} lirik={t > 37.9 ? 0 : t > 12.5 && t < 14 ? -1 : t > 14 && t < 15.3 ? 1 : -0.7} lirikY={t < 12 && t > 5 ? -1 : 0} />
          <Benda p={{ x: 715, y: 1130 + Math.sin(t * 1.7) * 3, s: 0.86 }} w={260} h={120} asal="0 0"><Topi /></Benda>
          <LenganJangkau dari={[735, 1400]} ke={[650, 1190]} p={maju01(t, 17.5, 0.25) - maju01(t, 18.9, 0.3) + maju01(t, 38.8, 0.3)} tebal={44} lengkung={30} />
        </div>
      ) : null}
      {/* kabar harga dulu, baru tagihan */}
      {t > 32.5 && t < LANJUT + 0.3 ? [1, 0].map((g) => {
        const d = 33.25 + (1 - g) * 0.3;
        const x = 338 - g * 282;
        const o = 1 - maju01(t, LANJUT, 0.2);
        return (
          <div key={g} style={{ opacity: o }}>
            <Benda z={12} p={{ x, y: 852, s: taruh(t, d, 0.3) }} w={266} h={100} asal="50% 100%"><Plakat w={266} h={88} ukuran={35}>{`Jadi ${["Rp170.000", "Rp180.000"][g].replace("Rp", "").replace(".000", "rb")}, Kak`}</Plakat></Benda>
            <Benda z={12} p={{ ...lintasan(t, [[34.4 + (1 - g) * 0.15, { x: 760, y: 1120, s: 0.3 }], [34.9 + (1 - g) * 0.15, { x: x + 30, y: 1258, s: 1 }, 260]]), o: t > 34.4 + (1 - g) * 0.15 ? 1 : 0 }} w={190} h={128}><div style={{ width: 190, height: 128, borderRadius: 4, boxSizing: "border-box", padding: "14px 16px", backgroundColor: warna.kertas, borderLeft: `10px solid ${warna.navyTerang}`, boxShadow: "0 12px 18px -8px rgba(8,6,40,0.8)", color: warna.tinta }}><div style={{ ...gayaPadat, fontSize: 38, color: warna.navy }}>Tagihan</div><div style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 32, marginTop: 6 }}>{["Rp170.000", "Rp180.000"][g]}</div></div></Benda>
          </div>
        );
      }) : null}
    </div>
  );
};

// ───────────────────────── Layar HP: Buat Produk Cepat, lalu Atur Harga ─────────────────────────

const Kolom: React.FC<{ label: string; isi: string; aktif?: boolean }> = ({ label, isi, aktif }) => (
  <div style={{ borderRadius: 16, backgroundColor: warna.kertas, padding: "18px 24px 22px" }}>
    <div style={{ ...gayaBadan, fontWeight: 600, fontSize: 36, color: tintaPudar(0.75), marginBottom: 10 }}>{label}</div>
    <div style={{ ...gayaSemiPadat, fontWeight: 700, height: 88, borderRadius: 12, border: `5px solid ${aktif ? warna.navy : warna.mailerTua}`, boxSizing: "border-box", display: "flex", alignItems: "center", padding: "0 22px", fontSize: 46, color: warna.tinta }}>{isi}</div>
  </div>
);

const HpCepat: React.FC<{ t: number }> = ({ t }) => {
  if (t < 15.2 || t > 17.6) return null;
  const m = maju01(t, 15.35, 0.42) - maju01(t, 17.05, 0.38, cepat);
  return (
    <Benda z={30} p={{ x: 190, y: 540 + 1400 * (1 - m), s: 1.0 }} w={660} h={1360} asal="0 0">
      <LayarHP jam="08.20" latarLayar={warna.mailer}>
        <KepalaToko judul="Buat Produk Cepat" />
        <div style={{ padding: "22px 20px", display: "flex", flexDirection: "column", gap: 18, color: warna.tinta }}>
          <Kolom label="Nama Produk" isi="Gamis Kirana" />
          <Kolom label="Tanggal tutup PO" isi="12 Januari 2027" />
          <div style={{ ...gayaSemiPadat, fontWeight: 700, borderRadius: 16, backgroundColor: warna.stabilo, height: 96, display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 26px", fontSize: 42 }}><span>Harga</span><span>menyusul</span></div>
          <div style={{ position: "relative" }}>
            <TombolHP tinggi={108}>Simpan</TombolHP>
            <div style={{ position: "absolute", left: 300, top: 60 }}><TitikKlik t={t} klik={16.9} /></div>
          </div>
        </div>
      </LayarHP>
    </Benda>
  );
};

const HpAtur: React.FC<{ t: number }> = ({ t }) => {
  if (t < 24.9 || t > 28.9) return null;
  const m = maju01(t, 25.0, 0.42) - maju01(t, 28.3, 0.4, cepat);
  const buka = t > 26.4;
  const n = Math.min(6, Math.floor(maju01(t, 27.3, 0.55, lurus) * 6.99));
  const isi = "200000".slice(0, n);
  return (
    <Benda z={30} p={{ x: 190, y: 540 + 1400 * (1 - m), s: 1.0 }} w={660} h={1360} asal="0 0">
      <LayarHP jam="09.40" latarLayar={warna.mailer}>
        <KepalaToko judul={buka ? "Atur Harga" : "Produksi"} />
        <div style={{ padding: "22px 20px", display: "flex", flexDirection: "column", gap: 20, color: warna.tinta }}>
          <div style={{ borderRadius: 16, backgroundColor: warna.kertas, padding: 22, display: "flex", alignItems: "center", gap: 22 }}>
            <div style={{ width: 130, height: 150, borderRadius: 10, backgroundColor: "#DDD9F7", overflow: "hidden" }}><div style={{ transform: "translate(-10px, -14px) scale(0.7)" }}><Baju warnaKain="dusty" /></div></div>
            <div><div style={{ ...gayaJudul, fontSize: 50 }}>Gamis Kirana</div><div style={{ ...gayaSemiPadat, fontSize: 38, color: tintaPudar(0.75), marginTop: 6 }}>{n === 6 ? "Harga terisi" : "Harga menyusul"}</div></div>
          </div>
          {buka ? <div style={{ transform: `translateY(${60 * (1 - maju01(t, 26.4, 0.25))}px)` }}><Kolom label="Harga jual" aktif isi={n ? `Rp${Number(isi).toLocaleString("id-ID")}` : "Rp"} /></div> : null}
          <div style={{ position: "relative" }}>
            <TombolHP tinggi={112}>{buka ? "Simpan" : "Atur Harga"}</TombolHP>
            <div style={{ position: "absolute", left: 300, top: 62 }}><TitikKlik t={t} klik={buka ? 28.1 : 26.3} /></div>
          </div>
        </div>
      </LayarHP>
    </Benda>
  );
};

const Panggung: React.FC<{ t: number }> = ({ t }) => {
  const mundur = maju01(t, 37.9, 1.7, halus);
  const getar = sentakan(t, TIBA, 7);
  return (
    <AbsoluteFill style={{ transform: `translateY(${getar}px) scale(${1 - 0.04 * mundur})`, transformOrigin: "510px 1100px" }}>
      <Dunia t={t} />
      <HpCepat t={t} />
      <HpAtur t={t} />
    </AbsoluteFill>
  );
};

const EFEK: EfekSuara[] = [
  ["jatuh", 0.05, 0.3, 0.9], ["salah", 0.7, 0.2], ["sedot", 2.7, 0.22], ["kertas", 3.6, 0.34], ...[0, 1, 2].map((i) => ["langkah", 4.3 + i * 0.22, 0.28, 1 + i * 0.08] as EfekSuara), ["bip", 5.0, 0.3], ["salah", 7.75, 0.18],
  ...HARI.map((d, i) => ["saklar", d, 0.44, 0.9 + i * 0.05] as EfekSuara), ["sedot", 12.05, 0.26, 0.8], ["bip", 12.55, 0.3], ["langkah", 13.65, 0.34], ["sedot", 14.0, 0.34, 0.8],
  ["sedot", 15.35, 0.22], ["ketuk", 16.9, 0.42], ["saklar", 17.2, 0.4], ["sedot", 17.7, 0.3, 1.2], ["langkah", 18.2, 0.3], ["langkah", 18.45, 0.3, 1.1], ["sedot", 18.45, 0.3, 0.7],
  ...Array.from({ length: 13 }, (_, i) => ["ketuk", 18.9 + i * 0.32, 0.13, i % 2 ? 0.75 : 0.85] as EfekSuara), ["bip", 19.15, 0.3, 1.4], ["bip", 19.35, 0.3, 1.4], ["kertas", 20.4, 0.24], ["kertas", 20.9, 0.24],
  ["jatuh", TIBA, 0.3, 0.9], ["ketuk", 23.4, 0.3], ["bip", 24.1, 0.3, 1.4], ["sedot", 25.0, 0.22], ["ketuk", 26.3, 0.42], ...Array.from({ length: 6 }, (_, i) => ["ketuk", 27.35 + i * 0.09, 0.2, 1.4] as EfekSuara), ["ketuk", 28.1, 0.4], ["sedot", 28.3, 0.2],
  ["sedot", 29.45, 0.26, 1.2], ["ketuk", 29.95, 0.32], ["ketuk", 30.23, 0.32, 1.1], ["saklar", 31.0, 0.4, 1.1], ["saklar", 31.25, 0.4, 1.2], ["bip", 33.27, 0.34, 1.2], ["bip", 33.57, 0.34, 1.3], ["kertas", 34.9, 0.34], ["kertas", 35.05, 0.3],
  ["sedot", LANJUT, 0.3, 0.8], ["sedot", 36.5, 0.24, 0.9], ["jatuh", 37.3, 0.2, 1.1],
];

export const HargaBelumAdaPoDitunda: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  return (
    <Latar varian="navy">
      <Panggung t={t} />
      <Judul t={t} dari={-1} sampai={2.75} baris={["Harga belum ada,", "PO ditunda?"]} stabilo="ditunda?" ukuran={102} />
      <Judul t={t} dari={3.0} sampai={4.15} baris={["Model barunya", "sudah difoto"]} ukuran={106} />
      <Judul t={t} dari={4.27} sampai={6.1} baris={["Reseller", "sudah tanya"]} ukuran={106} />
      <Judul t={t} dari={6.25} sampai={8.85} baris={["Konveksi belum", "kasih harga"]} ukuran={104} />
      <Judul t={t} dari={9.1} sampai={11.45} baris={["Ditunggu", "sehari, dua hari"]} ukuran={104} />
      <Judul t={t} dari={11.6} sampai={15.0} baris={["Rumah Sekar pesan", "di tempat lain"]} ukuran={94} />
      <Judul t={t} dari={15.4} sampai={17.5} baris={["Di Kelolify, pakai", "Buat Produk Cepat"]} ukuran={94} />
      <Judul t={t} dari={17.65} sampai={19.95} baris={["PO dibuka dulu,", "harga menyusul"]} ukuran={102} />
      <Judul t={t} dari={20.1} sampai={22.2} baris={["Reseller", "sudah bisa pesan"]} ukuran={102} />
      <Judul t={t} dari={22.35} sampai={24.95} baris={["PO ditutup,", "harganya datang"]} ukuran={104} />
      <Judul t={t} dari={25.1} sampai={28.75} baris={["Klik Atur Harga,", "isi harganya"]} ukuran={104} />
      <Judul t={t} dari={28.95} sampai={32.45} baris={["Pesanan ikut terisi", "sesuai level"]} ukuran={92} />
      <Judul t={t} dari={32.6} sampai={35.6} baris={["Kabari harganya,", "baru ditagih"]} ukuran={102} />
      <Judul t={t} dari={35.83} sampai={A.akhir + 1} baris={["Pernah tunda PO", "karena harga?"]} ukuran={102} />
      <BarisAjakan t={t} pada={38.05} />
      <Audio src={staticFile("suara/konten/R46-harga-belum-ada-po-ditunda-narasi-laras.mp3")} />
      <DaftarEfek daftar={EFEK} />
      <SisipOutro setelah={DURASI_ISI} />
    </Latar>
  );
};
