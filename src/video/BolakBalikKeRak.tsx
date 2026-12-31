/**
 * R29 · Bolak-balik ke rak terus? — naskah: `naskah/R29-bolak-balik-ke-rak.md`. Episode 29 serial "Sehari Jadi Admin PO".
 * Satu jam `t` (detik) mengikuti kata di narasi jadi. Kejutannya: jejak langkah Sari yang kusut seperti benang ditarik
 * lurus jadi satu garis, lalu troli mengambil 12 khimar sekali jalan.
 */
import { memo } from "react";
import { AbsoluteFill, Audio, random, staticFile, useCurrentFrame } from "remotion";
import { detik, FPS, gayaBadan, gayaJudul, gayaSemiPadat, tintaPudar, warna } from "../brand";
import { durasiDenganOutro, Latar, LayarHP, SisipOutro } from "../komponen";
import { bahan, Benda, CangkirTeh, Hijab, kain, lintasan, maju01, type RautSari, Sari, taruh, TitikKlik, type WarnaKain } from "../komponen/analogi";
import { Centang, Plakat } from "./reels/benda";
import { BarisAjakan, cepat, DaftarEfek, type EfekSuara, halus, Judul, KepalaToko, lurus, SariPanggung, sentakan } from "./reels/bersama";

/** Akhir isi: narasi `R29-bolak-balik-ke-rak-narasi-laras.mp3` selesai di 39,2 dtk. */
const A = { akhir: 39.7 } as const;
const DURASI_ISI = detik(A.akhir);
export const DURASI_BOLAK_BALIK = durasiDenganOutro(DURASI_ISI);

// ───────────────────────── Data (fiktif): kebutuhan Khimar Hitam di delapan paket ─────────────────────────

/** Paket ke-1..8. Jumlahnya 12; enam paket pertama pas 9. */
const BUTUH = [2, 1, 1, 2, 1, 2, 1, 2] as const;
const TOTAL = BUTUH.reduce((a, b) => a + b, 0);
const KETEMU = 9;
const CUKUP = BUTUH.reduce((n, _, i) => (BUTUH.slice(0, i + 1).reduce((a, b) => a + b, 0) <= KETEMU ? i + 1 : n), 0);

// ───────────────────────── Benda ─────────────────────────

/** Dus paket 104 × 100 bernomor. `tutup` 0..1 = tutupnya merapat; `isi` 0..1 = khimarnya masuk. */
const Dus: React.FC<{ no: number; tutup?: number; isi?: number; sorot?: boolean; redup?: boolean }> = ({ no, tutup = 0, isi = 0, sorot, redup }) => (
  <div style={{ position: "relative", width: 104, height: 100, opacity: redup ? 0.55 : 1 }}>
    {isi > 0 && tutup < 1 ? <div style={{ position: "absolute", left: 17, top: -100 + 82 * isi, transform: "scale(0.47)", transformOrigin: "0 0" }}><Hijab warnaKain="hitam" /></div> : null}
    <svg width="104" height="100" viewBox="0 0 104 100" style={{ position: "absolute", inset: 0, overflow: "visible" }} aria-hidden>
      {tutup < 1 ? <><path d={`M4 14 L${-14 + 18 * tutup} ${-8 + 14 * tutup} L${26 + 26 * tutup} ${-8 + 14 * tutup} L52 14 Z`} fill={bahan.kardusTerang} /><path d={`M100 14 L${118 - 18 * tutup} ${-8 + 14 * tutup} L${78 - 26 * tutup} ${-8 + 14 * tutup} L52 14 Z`} fill={bahan.kardusGelap} /></> : null}
      <rect x="4" y="12" width="96" height="88" rx="4" fill={bahan.kardus} />
      <path d="M80 12 L100 12 L100 100 L72 100 Z" fill={bahan.kardusGelap} opacity="0.35" />
      {tutup >= 1 ? <rect x="4" y="12" width="96" height="16" fill={bahan.lakban} /> : null}
    </svg>
    <div style={{ ...gayaJudul, position: "absolute", left: 22, top: 34, width: 60, height: 58, borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 46, color: sorot ? warna.tinta : warna.navy, backgroundColor: sorot ? warna.stabilo : warna.kertas }}>{no}</div>
  </div>
);

/** Rak 360 × 400: rak atas warna lain, rak bawah Khimar Hitam (`sisa` lembar dari 12). */
const RakKhimar = memo<{ sisa: number }>(({ sisa }) => {
  const h = kain.hitam;
  return (
    <div style={{ position: "relative", width: 360, height: 400 }}>
      <svg width="360" height="400" viewBox="0 0 360 400" style={{ position: "absolute", inset: 0, overflow: "visible" }} aria-hidden>
        <ellipse cx="180" cy="398" rx="190" ry="12" fill="rgba(8,6,40,0.45)" />
        <rect x="0" y="0" width="360" height="396" rx="8" fill={warna.mailerTua} />
        <rect x="16" y="16" width="328" height="364" fill="#9EA4B8" />
        {(["krem", "dusty", "sage"] as const).map((k, i) => Array.from({ length: [4, 3, 4][i] }, (_, j) => <rect key={`${k}${j}`} x={30 + i * 104} y={150 - (j + 1) * 25} width="92" height="26" rx="9" fill={j % 2 ? kain[k].utama : kain[k].terang} stroke={kain[k].gelap} strokeWidth="2" />))}
        <rect x="8" y="150" width="344" height="16" fill={warna.kertas} />
        {Array.from({ length: sisa }, (_, j) => <rect key={j} x={30 + (j % 3) * 104} y={302 - (Math.floor(j / 3) + 1) * 27} width="92" height="28" rx="9" fill={Math.floor(j / 3) % 2 ? h.utama : h.terang} stroke={h.gelap} strokeWidth="2" />)}
        <rect x="8" y="302" width="344" height="82" fill={warna.kertas} />
      </svg>
      <div style={{ ...gayaSemiPadat, fontWeight: 700, position: "absolute", left: 0, right: 0, top: 314, textAlign: "center", fontSize: 44, whiteSpace: "nowrap", color: warna.tinta }}>Khimar Hitam</div>
    </div>
  );
});
RakKhimar.displayName = "RakKhimar";

/** Sari utuh sampai sepatu, 260 × 590; titik pijaknya di (130, 582). */
const SariJalan: React.FC<{ raut: RautSari; langkah: number; miring?: number; lirik?: number }> = ({ raut, langkah, miring = 0, lirik = 0 }) => (
  <div style={{ position: "relative", width: 260, height: 590 }}>
    <div style={{ position: "absolute", left: 40, top: 566, width: 180, height: 26, borderRadius: "50%", backgroundColor: "rgba(8,6,40,0.45)" }} />
    {[0, 1].map((k) => <div key={k} style={{ position: "absolute", left: 60 + k * 82, top: 552 - Math.max(0, Math.sin(langkah * Math.PI + k * Math.PI)) * 20, width: 60, height: 32, borderRadius: "30px 30px 10px 10px", backgroundColor: warna.tinta }} />)}
    <Sari raut={raut} miring={miring} lirik={lirik} />
  </div>
);

/** Troli 230 × 200 berisi `isi` khimar. */
const Troli: React.FC<{ isi: number; putar: number }> = ({ isi, putar }) => (
  <svg width="230" height="200" viewBox="0 0 230 200" style={{ display: "block", overflow: "visible" }} aria-hidden>
    <ellipse cx="124" cy="194" rx="110" ry="9" fill="rgba(8,6,40,0.45)" />
    <path d="M4 20 L30 20 L46 158" fill="none" stroke={bahan.logam} strokeWidth="11" strokeLinecap="round" strokeLinejoin="round" />
    {Array.from({ length: isi }, (_, j) => <rect key={j} x={52 + (j % 3) * 56} y={150 - (Math.floor(j / 3) + 1) * 25} width="54" height="26" rx="8" fill={Math.floor(j / 3) % 2 ? kain.hitam.utama : kain.hitam.terang} stroke="#6E6D79" strokeWidth="2" />)}
    <rect x="42" y="150" width="182" height="14" rx="5" fill={warna.mailer} />
    {[76, 190].map((x) => <g key={x} transform={`translate(${x} 178) rotate(${putar})`}><circle r="17" fill={warna.tinta} stroke={bahan.logam} strokeWidth="5" /><path d="M0 -11 L0 11" stroke={bahan.logam} strokeWidth="4" /></g>)}
  </svg>
);

// ───────────────────────── Jejak langkah: bolak-balik meja ↔ rak ─────────────────────────

const MEJA = { x: 300, y: 1244 } as const;
const RAK = { x: 640, y: 1010 } as const;

/** Letak kaki pada langkah `u` (0 = di meja, 1 = di rak, 2 = di meja lagi …). `lurusnya` 1 = semua jejak jatuh di satu garis. */
const kaki = (u: number, lurusnya: number) => {
  const k = Math.floor(u);
  const f = u - k;
  const g = k % 2 ? 1 - f : f;
  const lebar = Math.sin(Math.PI * f) * (1 - lurusnya);
  const simpang = k === 0 ? 34 : (random(`s${k}`) - 0.5) * 460;
  const putar = k > 2 ? 40 + random(`p${k}`) * 70 : 0;
  const a = f * Math.PI * 2 * (1 + (k % 2)) + k;
  return {
    x: Math.min(930, Math.max(80, MEJA.x + (RAK.x - MEJA.x) * g + lebar * (simpang * 0.6 + Math.cos(a) * putar))),
    y: Math.min(1262, Math.max(935, MEJA.y + (RAK.y - MEJA.y) * g + lebar * (simpang * 0.42 + Math.sin(a) * putar * 0.8))),
  };
};
const Jejak: React.FC<{ sampai: number; lurusnya: number; goyang?: number }> = ({ sampai, lurusnya, goyang = 0 }) => {
  const n = Math.ceil(sampai * 22);
  if (n < 1) return null;
  const d = Array.from({ length: n + 1 }, (_, i) => { const u = Math.min(sampai, i / 22); const p = kaki(u, lurusnya); const f = u % 1; return `${i ? "L" : "M"}${p.x.toFixed(1)} ${(p.y + Math.sin(f * Math.PI) * goyang).toFixed(1)}`; }).join(" ");
  return (
    <svg width="1080" height="1920" style={{ position: "absolute", inset: 0 }} aria-hidden>
      <path d={d} fill="none" stroke="#0B083A" strokeWidth="17" strokeLinejoin="round" strokeLinecap="round" transform="translate(0 6)" />
      <path d={d} fill="none" stroke={warna.stabilo} strokeWidth="10" strokeLinejoin="round" strokeLinecap="round" />
    </svg>
  );
};

/** Langkah ke berapa pada detik `t`. */
const LANGKAH: readonly (readonly [number, number])[] = [[6.35, 0], [7.55, 1], [8.15, 1], [8.6, 2], [8.8, 2], [9.35, 3], [9.55, 3], [9.95, 4], [10.05, 4], [10.45, 5], [10.9, 6], [11.25, 7], [11.6, 8], [11.9, 9], [12.2, 10], [12.5, 11], [12.75, 12], [13.0, 13], [13.25, 14], [13.5, 15], [13.75, 16]];
const langkahKe = (t: number) => {
  if (t < 2.35) return 9 + t * 4.6;
  let u = 0;
  for (let i = 1; i < LANGKAH.length; i++) { const [a, ua] = LANGKAH[i - 1]; const [b, ub] = LANGKAH[i]; if (t >= a) u = ua + (ub - ua) * maju01(t, a, b - a, i < 8 ? halus : lurus); }
  return u;
};

const TARIK = 17.1; // "dijumlahkan"
const JEMPUT = { pergi: 20.95, sampai: 21.5, pulang: 21.65, tiba: 22.25 } as const;

const Lantai: React.FC<{ t: number }> = ({ t }) => {
  if (t > 22.95 && t < 34.45) return null;
  const ajakan = t > 34;
  const masukAkhir = ajakan ? maju01(t, 34.45, 0.45) : 1;
  const pergi = ajakan ? 0 : maju01(t, 22.4, 0.4, cepat);
  const hook = t < 2.35;
  const gantiHook = maju01(t, 1.95, 0.35, cepat);
  const lahir = hook ? 1 - gantiHook : maju01(t, 2.4, 0.4);
  const u = ajakan ? 1 : langkahKe(t);
  const tarik = ajakan ? 1 : maju01(t, TARIK, 0.5, halus);
  const goyang = t > TARIK + 0.45 && t < TARIK + 1.3 ? Math.sin((t - TARIK - 0.45) * 34) * 26 * (1 - (t - TARIK - 0.45) / 0.85) : 0;
  const jemput = ajakan ? 0 : t < JEMPUT.pulang ? maju01(t, JEMPUT.pergi, JEMPUT.sampai - JEMPUT.pergi, halus) : 1 - maju01(t, JEMPUT.pulang, JEMPUT.tiba - JEMPUT.pulang, halus);
  const pakaiTroli = t > 19.9;
  const f = ajakan ? { x: 330, y: 1244 } : pakaiTroli ? kaki(jemput, 1) : kaki(u, tarik);
  const arah = Math.floor(u) % 2 ? -1 : 1;
  const jalan = u % 1 > 0.02 && t < 13.8;
  const pusing = t > 11 && t < 16.5;
  const raut: RautSari = ajakan ? "senang" : hook ? "lelah" : t < 8.6 ? "biasa" : t < 11 ? "lelah" : t < TARIK - 0.3 ? "lelah" : t < TARIK + 0.9 ? "kaget" : "senang";
  const s = 0.56;
  const kecil = ajakan ? 0.86 : 1;
  const diambil = ajakan || t > JEMPUT.sampai + 0.05 ? 12 : t > TARIK ? 0 : hook ? 5 : Math.min(8, Math.floor((u + 1) / 2));
  return (
    <div style={{ position: "absolute", inset: 0, transformOrigin: "510px 1380px", transform: `translateX(${-1300 * pergi}px) translateY(${1000 * (1 - masukAkhir)}px) scale(${kecil})` }}>
      <div style={{ position: "absolute", left: -400, width: 1900, top: 890, height: 1300, backgroundColor: "#15115A" }}><div style={{ height: 8, backgroundColor: "#3A34A8" }} /></div>
      <Benda z={1} p={{ x: 590, y: 520 }} w={360} h={400}><RakKhimar sisa={12 - diambil} /></Benda>
      <div style={{ position: "absolute", inset: 0, zIndex: 2, opacity: lahir }}><Jejak sampai={ajakan ? 1 : u} lurusnya={tarik} goyang={goyang} /></div>
      <Benda z={3} p={{ x: f.x - 130 * s, y: f.y - 582 * s, s, r: jalan ? arah * (hook || t > 10 ? 9 : 3) : pusing ? Math.sin(t * 5) * 5 : 0 }} w={260} h={590} asal="0 0">
        <SariJalan raut={raut} langkah={jalan || (jemput > 0.02 && jemput < 0.98) ? t * 7 : 0} miring={pusing ? Math.sin(t * 6) * 7 : 0} lirik={arah} />
      </Benda>
      {!ajakan && jalan && arah < 0 ? <Benda z={4} p={{ x: f.x - 6, y: f.y - 210, s: 0.5 }} w={150} h={118} asal="0 0"><Hijab warnaKain="hitam" /></Benda> : null}
      {pakaiTroli && !ajakan ? <Benda z={4} p={{ x: f.x + 44 + 400 * (1 - maju01(t, 19.95, 0.4)), y: f.y - 180 }} w={230} h={200}><Troli isi={jemput > 0.98 || t > JEMPUT.sampai ? 12 : 0} putar={jemput * 900} /></Benda> : null}
      {/* meja packing dengan delapan dus */}
      <div style={{ position: "absolute", zIndex: 6, left: -400, width: 1900, top: 1376, height: 900, backgroundColor: "#120E4A" }}><div style={{ height: 12, backgroundColor: warna.navyTerang }} /><div style={{ height: 32, backgroundColor: "#1D1870" }} /></div>
      {BUTUH.map((_, i) => {
        const jatuh = hook || ajakan ? 1 : maju01(t, 2.7 + i * 0.09, 0.32);
        const sorot = !hook && !ajakan && ((i === 0 && t > 4.2 && t < 8.6) || (i === 1 && t > 8.6 && t < 10.65) || (i === 4 && t > 10.65 && t < 13.9));
        return (
          <Benda key={i} z={7} p={{ x: 70 + i * 111, y: 1280 - (sorot ? 14 : 0), o: hook ? 1 : 1, s: jatuh }} w={104} h={100} asal="50% 100%">
            <Dus no={i + 1} sorot={sorot} tutup={ajakan ? 1 : 0} isi={!hook && !ajakan && t < TARIK && ((i === 0 && t > 8.6) || (i === 1 && t > 9.95)) ? maju01(t, i === 0 ? 8.6 : 9.95, 0.25) : 0} />
            {ajakan ? <div style={{ position: "absolute", right: -14, top: -16, transform: `scale(${taruh(t, 34.7 + i * 0.07, 0.3)})` }}><Centang s={50} /></div> : null}
          </Benda>
        );
      })}
      {([[0, 5.0, 8.4], [1, 8.75, 10.6], [4, 10.8, 13.9]] as const).map(([i, a, b]) => { const p = taruh(t, a, 0.3) * (1 - maju01(t, b, 0.2, cepat)); return p > 0 && t < 15 ? <Benda key={i} z={9} p={{ x: 190, y: 1406, s: p }} w={640} h={92} asal={`${((122 + i * 111 - 190) / 640) * 100}% 0%`}><Plakat w={640} h={92} ukuran={48}>Paket {i + 1}: Khimar Hitam</Plakat></Benda> : null; })}
      {ajakan ? <Benda z={8} p={{ x: 700, y: 1040, s: 0.85 }} w={190} h={220}><CangkirTeh t={t} /></Benda> : null}
    </div>
  );
};

// ───────────────────────── Kejutan: isi semua paket dijumlahkan ─────────────────────────

/** Kartunya di belakang Sari, angka dari tiap dus melayang di depannya. */
const RekapMasuk: React.FC<{ t: number; bagian: "kartu" | "angka" }> = ({ t, bagian }) => {
  if (t < 17.3 || t > 22.9) return null;
  const pergi = maju01(t, 22.4, 0.4, cepat);
  const tiba = (i: number) => 18.55 + i * 0.17;
  const n = BUTUH.reduce((j, b, i) => j + (t >= tiba(i) + 0.42 ? b : 0), 0);
  const kartu = taruh(t, 17.85, 0.4);
  const lonjak = 1 + 0.1 * Math.sin(maju01(t, 20.35, 0.35) * Math.PI);
  return (
    <div style={{ position: "absolute", inset: 0, transform: `translateX(${-1300 * pergi}px)` }}>
      {bagian === "kartu" ? <Benda z={10} p={{ x: 60, y: 540, s: kartu * lonjak }} w={490} h={350}>
        <div style={{ width: 490, height: 350, borderRadius: 18, overflow: "hidden", backgroundColor: warna.kertas, boxShadow: "0 30px 54px -18px rgba(8,6,40,0.9)" }}>
          <div style={{ ...gayaJudul, height: 92, display: "flex", alignItems: "center", padding: "0 30px", fontSize: 46, color: warna.kertas, backgroundColor: warna.navy }}>Rekap Produk</div>
          <div style={{ padding: "22px 30px", color: warna.tinta }}>
            <div style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 48, whiteSpace: "nowrap" }}>Khimar Hitam</div>
            <div style={{ ...gayaJudul, fontSize: 124, lineHeight: 1.15, whiteSpace: "nowrap", color: warna.navy, fontVariantNumeric: "tabular-nums" }}>{n} pcs</div>
          </div>
        </div>
      </Benda> : null}
      {bagian === "kartu" ? null : BUTUH.map((b, i) => {
        const muncul = taruh(t, 17.55 + i * 0.07, 0.25);
        if (muncul <= 0 || t > tiba(i) + 0.42) return null;
        const p = lintasan(t, [[tiba(i), { x: 84 + i * 111, y: 1178 }], [tiba(i) + 0.42, { x: 150, y: 750, s: 0.7 }, 80]]);
        return <Benda key={i} z={12} p={{ ...p, s: (p.s ?? 1) * muncul }} w={80} h={80}><div style={{ ...gayaJudul, width: 80, height: 80, borderRadius: 40, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 50, color: warna.kertas, backgroundColor: warna.navyTerang, border: `5px solid ${warna.kertas}`, boxSizing: "border-box" }}>{b}</div></Benda>;
      })}
    </div>
  );
};

// ───────────────────────── Berdua: centang Sari ikut muncul di HP Rani ─────────────────────────

const CENTANG = 23.8;
const BARIS: readonly { nama: string; pcs: number; warnaKain: WarnaKain }[] = [
  { nama: "Khimar Hitam", pcs: TOTAL, warnaKain: "hitam" },
  { nama: "Khimar Krem", pcs: 8, warnaKain: "krem" },
  { nama: "Khimar Sage", pcs: 6, warnaKain: "sage" },
];
const LayarRekap: React.FC<{ t: number; centang: number; oleh?: number; kini: number }> = ({ t, centang, oleh = 0, kini }) => (
  <LayarHP jam="10.32" latarLayar={warna.mailer}>
    <KepalaToko judul="Rekap Produk" />
    <div style={{ display: "flex", gap: 14, padding: "24px 24px 4px" }}>
      {(["Orderan Saya", "Semua Orderan"] as const).map((isi, i) => <div key={isi} style={{ ...gayaSemiPadat, fontWeight: 700, flex: i ? 1.12 : 1, height: 88, borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 38, whiteSpace: "nowrap", color: i ? warna.kertas : tintaPudar(0.7), backgroundColor: i ? warna.navy : warna.kertas }}>{isi}</div>)}
    </div>
    {BARIS.map((b, i) => {
      const c = i === 0 ? centang : 0;
      return (
        <div key={b.nama} style={{ margin: "20px 24px 0", height: 208, boxSizing: "border-box", borderRadius: 16, padding: "0 24px", display: "flex", alignItems: "center", gap: 22, backgroundColor: warna.kertas, border: `6px solid ${kini === i ? warna.navyTerang : warna.kertas}` }}>
          <div style={{ width: 92, height: 92, flexShrink: 0, borderRadius: 16, boxSizing: "border-box", border: c > 0 ? "none" : `6px solid ${warna.mailerTua}`, display: "flex", alignItems: "center", justifyContent: "center" }}>{c > 0 ? <div style={{ transform: `scale(${c})` }}><Centang s={92} /></div> : null}</div>
          <div style={{ color: warna.tinta }}>
            <div style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 50, lineHeight: 1.15, whiteSpace: "nowrap" }}>{b.nama}</div>
            <div style={{ ...gayaSemiPadat, fontSize: 46, color: warna.navy }}>{b.pcs} pcs</div>
            {i === 0 && oleh > 0 ? <div style={{ ...gayaBadan, fontWeight: 600, fontSize: 40, whiteSpace: "nowrap", backgroundColor: warna.stabilo, padding: "2px 10px", marginLeft: -10, borderRadius: 6, transform: `scale(${oleh * (1 + 0.1 * Math.sin(maju01(t, 25.9, 0.5) * Math.PI))})`, transformOrigin: "0 50%" }}>Dicentang Sari</div> : null}
          </div>
        </div>
      );
    })}
  </LayarHP>
);
const Berdua: React.FC<{ t: number }> = ({ t }) => {
  if (t < 22.3 || t > 28.4) return null;
  const pergi = maju01(t, 27.7, 0.4, cepat);
  const m = [maju01(t, 22.55, 0.45), maju01(t, 22.7, 0.45)];
  const kirim = maju01(t, CENTANG + 0.12, 0.4, halus);
  const sampai = t > CENTANG + 0.5;
  return (
    <div style={{ position: "absolute", inset: 0, transform: `translateX(${-1300 * pergi}px)` }}>
      {[0, 1].map((k) => (
        <Benda key={k} z={2} p={{ x: 62 + k * 466, y: 500 + 1500 * (1 - m[k]), s: 0.655 }} w={660} h={1360} asal="0 0">
          <LayarRekap t={t} centang={k === 0 ? taruh(t, CENTANG, 0.25) : taruh(t, CENTANG + 0.5, 0.25)} oleh={k === 1 && sampai ? taruh(t, CENTANG + 0.6, 0.25) : 0} kini={t < CENTANG ? 0 : k === 0 ? 1 : t < 25.95 ? 0 : 2} />
        </Benda>
      ))}
      <Benda z={9} p={{ x: 62 + 80 * 0.655, y: 500 + 370 * 0.655 }} w={1} h={1}><TitikKlik t={t} klik={CENTANG} /></Benda>
      {kirim > 0 && kirim < 1 ? <Benda z={8} p={{ x: 90 + 466 * kirim, y: 720 - 140 * Math.sin(kirim * Math.PI), s: 1 }} w={66} h={66}><Centang /></Benda> : null}
      <div style={{ position: "absolute", inset: 0, zIndex: 5, transform: `translateY(${700 * (1 - maju01(t, 22.9, 0.4))}px)` }}>
        <SariPanggung t={t} p={{ x: 165, y: 1130, s: 0.95 }} raut="senang" lirik={t < CENTANG + 0.6 ? 0 : 1} lirikY={t < CENTANG + 0.6 ? -1.4 : 0} />
        <SariPanggung t={t + 1} p={{ x: 630 + 40 * maju01(t, 26.1, 0.5), y: 1130, s: 0.95 }} raut={t > 25.9 ? "senang" : "biasa"} lirik={t > 26.1 ? 1 : 0} lirikY={t < 26.1 ? -1.4 : 0} kerudung="olive" atasan="krem" />
        <div style={{ position: "absolute", zIndex: 5, left: -200, width: 1500, top: 1420, height: 800, backgroundColor: "#120E4A", borderTop: `12px solid ${warna.navyTerang}` }} />
        {(["Sari", "Rani"] as const).map((n, k) => <Benda key={n} z={6} p={{ x: 188 + k * 466, y: 1376 }} w={200} h={84}><Plakat w={200} h={84} ukuran={46}>{n}</Plakat></Benda>)}
      </div>
    </div>
  );
};

// ───────────────────────── Kalau di rak cuma ada sembilan ─────────────────────────

const ISI = 29.75;
const Kurang: React.FC<{ t: number }> = ({ t }) => {
  if (t < 27.7 || t > 34.7) return null;
  const m = maju01(t, 27.95, 0.4);
  const pergi = maju01(t, 34.1, 0.4, cepat);
  const angka = t < ISI ? 12 : Math.max(KETEMU, 12 - Math.floor((t - ISI) / 0.13) - 1);
  const saran = taruh(t, 31.2, 0.35);
  return (
    <div style={{ position: "absolute", inset: 0, transform: `translateX(${1200 * (1 - m)}px) translateY(${1500 * pergi}px)` }}>
      {/* isi rak: dua belas tempat, sembilan terisi */}
      <Benda z={2} p={{ x: 60, y: 510 }} w={900} h={210}>
        <div style={{ position: "relative", width: 900, height: 210, borderRadius: 14, backgroundColor: "#9EA4B8", border: `14px solid ${warna.mailerTua}`, boxSizing: "border-box" }}>
          {Array.from({ length: 12 }, (_, i) => {
            const ada = i < KETEMU;
            const kosong = taruh(t, 28.75 + (i - KETEMU) * 0.1, 0.25);
            return <div key={i} style={{ position: "absolute", left: 20 + (i % 6) * 141, top: 8 + Math.floor(i / 6) * 86, width: 126, height: 78 }}>{ada ? <div style={{ transform: "scale(0.8, 0.66)", transformOrigin: "0 0" }}><Hijab warnaKain="hitam" /></div> : <div style={{ width: 118, height: 70, borderRadius: 12, border: `6px dashed ${warna.kertas}`, boxSizing: "border-box", transform: `scale(${kosong})` }} />}</div>;
          })}
        </div>
      </Benda>
      <Benda z={3} p={{ x: 60, y: 745 }} w={900} h={300}>
        <div style={{ width: 900, height: 300, borderRadius: 20, boxSizing: "border-box", padding: "24px 36px", backgroundColor: warna.kertas, boxShadow: "0 30px 54px -18px rgba(8,6,40,0.9)", color: warna.tinta }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <div><div style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 48 }}>Khimar Hitam</div><div style={{ ...gayaSemiPadat, fontSize: 40, color: tintaPudar(0.72), marginTop: 6 }}>Ketemu berapa pcs?</div></div>
            <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
              {(["−", angka, "+"] as const).map((isi, i) => <div key={i} style={{ ...gayaJudul, width: i === 1 ? 160 : 96, height: i === 1 ? 128 : 96, borderRadius: 18, display: "flex", alignItems: "center", justifyContent: "center", fontSize: i === 1 ? 88 : 60, fontVariantNumeric: "tabular-nums", color: i === 1 ? warna.navy : warna.kertas, backgroundColor: i === 1 ? warna.navyLembut : warna.navy }}>{isi}</div>)}
            </div>
          </div>
          <div style={{ ...gayaSemiPadat, fontWeight: 700, marginTop: 20, height: 86, borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 44, whiteSpace: "nowrap", backgroundColor: warna.stabilo, transform: `scale(${saran})` }}>Cukup untuk {CUKUP} paket. Kemas dulu.</div>
        </div>
      </Benda>
      <Benda z={9} p={{ x: 612, y: 850 }} w={1} h={1}><TitikKlik t={t} klik={ISI} /></Benda>
      <div style={{ position: "absolute", left: -100, width: 1300, top: 1440, height: 700, backgroundColor: "#120E4A", borderTop: `12px solid ${warna.navyTerang}` }} />
      {BUTUH.map((_, i) => {
        const maju = i < CUKUP ? maju01(t, 32.1 + i * 0.07, 0.45, halus) : 0;
        const s = 1 + 0.32 * maju;
        const tutup = i < CUKUP ? maju01(t, 33.0 + i * 0.07, 0.2) : 0;
        return (
          <Benda key={i} z={i < CUKUP ? 6 : 4} p={{ x: 70 + i * 111 + maju * (i * 39 - 5), y: 1110 + maju * 200 - Math.sin(maju * Math.PI) * 40, s }} w={104} h={100} asal="0 0">
            <Dus no={i + 1} tutup={tutup} isi={i < CUKUP ? maju01(t, 32.55 + i * 0.07, 0.25) : 0} redup={i >= CUKUP && t > 32.4} />
            {tutup > 0 ? <div style={{ position: "absolute", right: -12, top: -14, transform: `scale(${taruh(t, 33.2 + i * 0.07, 0.25)})` }}><Centang s={46} /></div> : null}
          </Benda>
        );
      })}
      <div style={{ position: "absolute", zIndex: 1, left: 60, top: 1206, width: 900, height: 16, borderRadius: 8, backgroundColor: warna.navyTerang }} />
    </div>
  );
};

const Panggung: React.FC<{ t: number }> = ({ t }) => {
  const mundur = maju01(t, 37.0, 1.6, halus);
  const getar = sentakan(t, TARIK + 0.45, 20) + sentakan(t, CENTANG, 5) + sentakan(t, 20.4, 9);
  return (
    <AbsoluteFill style={{ transform: `translateY(${getar}px) scale(${1 - 0.04 * mundur})`, transformOrigin: "510px 1180px" }}>
      <RekapMasuk t={t} bagian="kartu" />
      <Lantai t={t} />
      <RekapMasuk t={t} bagian="angka" />
      <Berdua t={t} />
      <Kurang t={t} />
    </AbsoluteFill>
  );
};

const EFEK: EfekSuara[] = [
  ...Array.from({ length: 13 }, (_, i) => ["langkah", 0.05 + i * 0.15, 0.3, 0.95 + (i % 3) * 0.08] as EfekSuara),
  ...Array.from({ length: 8 }, (_, i) => ["ketuk", 2.85 + i * 0.09, 0.26, 0.92 + i * 0.03] as EfekSuara), ["bip", 5.28, 0.34], ...Array.from({ length: 5 }, (_, i) => ["langkah", 6.5 + i * 0.21, 0.3, 1 + (i % 2) * 0.08] as EfekSuara),
  ["kertas", 8.65, 0.32], ["bip", 9.38, 0.34, 1.05], ["kertas", 9.98, 0.32], ...Array.from({ length: 22 }, (_, i) => ["langkah", 10.1 + i * 0.165, 0.3, 1 + (i % 3) * 0.1] as EfekSuara), ["bip", 11.23, 0.34, 1.1],
  ["sedot", TARIK - 0.05, 0.5, 0.7], ["cap", TARIK + 0.45, 0.5], ["kertas", 17.9, 0.34], ...Array.from({ length: 8 }, (_, i) => ["ketuk", 18.97 + i * 0.17, 0.32, 0.9 + i * 0.06] as EfekSuara), ["cap", 20.4, 0.4, 1.2],
  ["sedot", 20.95, 0.24, 0.9], ["jatuh", 21.55, 0.4], ["sedot", 21.65, 0.22, 1.1], ["ketuk", 22.25, 0.34], ["sedot", 22.45, 0.16],
  ["saklar", CENTANG, 0.46], ["bip", CENTANG + 0.52, 0.46, 1.2], ["ketuk", 25.92, 0.26], ["sedot", 27.75, 0.16],
  ["salah", 28.85, 0.26], ["saklar", ISI, 0.4], ["ketuk", ISI + 0.14, 0.3], ["ketuk", ISI + 0.27, 0.3, 0.9], ["bip", 31.25, 0.44, 1.1], ["sedot", 32.1, 0.2], ...Array.from({ length: 6 }, (_, i) => ["cap", 33.18 + i * 0.07, 0.2, 1.2 + i * 0.05] as EfekSuara),
  ["sedot", 34.15, 0.16], ...Array.from({ length: 8 }, (_, i) => ["ketuk", 34.78 + i * 0.07, 0.18, 1 + i * 0.05] as EfekSuara), ["ketuk", 37.05, 0.3],
];

export const BolakBalikKeRak: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  return (
    <Latar varian="navy">
      <Panggung t={t} />
      <Judul t={t} dari={-1} sampai={2.05} baris={["Bolak-balik", "ke rak terus?"]} stabilo="terus?" ukuran={108} />
      <Judul t={t} dari={2.35} sampai={8.45} baris={["Hari ini", "ada 8 paket"]} ukuran={108} />
      <Judul t={t} dari={8.6} sampai={11.9} baris={["Khimar Hitam", "lagi?"]} ukuran={108} />
      <Judul t={t} dari={12.0} sampai={14.3} baris={["Balik lagi ke", "rak yang sama"]} ukuran={106} />
      <Judul t={t} dari={14.5} sampai={18.85} baris={["Di Kelolify,", "dijumlahkan"]} ukuran={108} />
      <Judul t={t} dari={19.05} sampai={22.4} baris={["Ambil 12 pcs", "sekaligus"]} ukuran={108} />
      <Judul t={t} dari={22.65} sampai={24.5} baris={["Sudah diambil?", "Tinggal centang"]} ukuran={104} />
      <Judul t={t} dari={24.65} sampai={27.7} baris={["Rani langsung", "melihatnya"]} ukuran={108} />
      <Judul t={t} dari={28.0} sampai={31.0} baris={["Cuma ada 9?", "Isi jumlahnya"]} ukuran={106} />
      <Judul t={t} dari={31.15} sampai={34.1} baris={["Ada saran, mana", "dikemas dulu"]} ukuran={102} />
      <Judul t={t} dari={34.5} sampai={A.akhir + 1} baris={["8 paket, berapa", "kali ke rak?"]} ukuran={100} />
      <BarisAjakan t={t} pada={37.05} />
      <Audio src={staticFile("suara/konten/R29-bolak-balik-ke-rak-narasi-laras.mp3")} />
      <DaftarEfek daftar={EFEK} />
      <SisipOutro setelah={DURASI_ISI} />
    </Latar>
  );
};
