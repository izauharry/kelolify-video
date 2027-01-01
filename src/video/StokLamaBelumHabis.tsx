/**
 * R35 · Stok lama, kok belum habis? — naskah: `naskah/R35-stok-lama-kok-belum-habis.md`. Episode 35 serial "Sehari Jadi Admin PO".
 * Satu jam `t` (detik) mengikuti kata di narasi jadi. Kejutannya: khimar yang berdebu dan bersarang laba-laba ditarik
 * gamis yang laris, lalu pita melilit keduanya jadi satu paket.
 */
import { memo } from "react";
import { AbsoluteFill, Audio, random, staticFile, useCurrentFrame } from "remotion";
import { detik, FPS, gayaBadan, gayaJudul, gayaSemiPadat, tintaPudar, warna } from "../brand";
import { durasiDenganOutro, Latar, LayarHP, SisipOutro } from "../komponen";
import { bahan, Benda, Hijab, kain, lintasan, maju01, type Pose, taruh, TitikKlik } from "../komponen/analogi";
import { Centang, Gamis, MejaRendah, MERAH, Plakat } from "./reels/benda";
import { BarisAjakan, cepat, ChatBesar, DaftarEfek, type EfekSuara, halus, Judul, KepalaToko, lurus, rp, SariPanggung, sentakan, TombolHP } from "./reels/bersama";

/** Akhir isi: narasi `R35-stok-lama-kok-belum-habis-narasi-laras.mp3` selesai di 36,4 dtk. */
const A = { akhir: 36.9 } as const;
const DURASI_ISI = detik(A.akhir);
export const DURASI_STOK_LAMA = durasiDenganOutro(DURASI_ISI);

// ───────────────────────── Data (fiktif) ─────────────────────────

const GAMIS = 150000;
const KHIMAR = 50000;
const PISAH = GAMIS + KHIMAR;
const PAKET = 180000;
const HEMAT = PISAH - PAKET;
const WG = "dusty" as const;
const WK = "olive" as const;

// ───────────────────────── Benda ─────────────────────────

/** Tumpukan khimar 300 × 200: `lapis` lembar, `debu` 0..1 = lapisan debu di atasnya. */
const Khimar = memo<{ debu?: number; lapis?: number }>(({ debu = 0, lapis = 5 }) => {
  const k = kain[WK];
  const atas = 200 - lapis * 38;
  return (
    <svg width="300" height="200" viewBox="0 0 300 200" style={{ display: "block", overflow: "visible" }} aria-hidden>
      {Array.from({ length: lapis }, (_, i) => <rect key={i} x={i % 2 ? 8 : 0} y={200 - (i + 1) * 38} width="288" height="40" rx="14" fill={i % 2 ? k.utama : k.terang} stroke={k.gelap} strokeWidth="3" />)}
      {debu > 0 ? <path d={`M4 ${atas + 10} Q40 ${atas - 16} 84 ${atas - 8} Q130 ${atas - 26} 176 ${atas - 10} Q230 ${atas - 22} 292 ${atas + 8} Q296 ${atas + 26} 270 ${atas + 18} Q240 ${atas + 34} 206 ${atas + 18} Q160 ${atas + 36} 120 ${atas + 18} Q70 ${atas + 32} 34 ${atas + 18} Q4 ${atas + 28} 4 ${atas + 10} Z`} fill="#CFCBD6" opacity={0.95 * debu} /> : null}
    </svg>
  );
});
Khimar.displayName = "Khimar";

/** Sarang laba-laba sudut kiri-atas, 170 × 170. */
const Sarang = memo<{ s?: number }>(({ s = 170 }) => (
  <svg width={s} height={s} viewBox="0 0 170 170" style={{ display: "block", overflow: "visible" }} aria-hidden>
    <g fill="none" stroke={warna.kertas} strokeWidth="3.5" opacity="0.9">
      <path d="M0 0 L168 10 M0 0 L150 74 M0 0 L104 128 M0 0 L44 162 M0 0 L4 168" />
      {[0.32, 0.56, 0.8, 0.97].map((u) => <path key={u} d={`M${168 * u} ${10 * u} Q${146 * u} ${34 * u} ${150 * u} ${74 * u} Q${118 * u} ${88 * u} ${104 * u} ${128 * u} Q${66 * u} ${130 * u} ${44 * u} ${162 * u} Q${22 * u} ${154 * u} ${4 * u} ${168 * u}`} />)}
    </g>
  </svg>
));
Sarang.displayName = "Sarang";

/** Laba-laba kecil 110 × 100, badannya di tengah. `koper` = sedang pindahan. */
const LabaLaba: React.FC<{ gerak: number; koper?: boolean }> = ({ gerak, koper }) => (
  <svg width="110" height="100" viewBox="0 0 110 100" style={{ display: "block", overflow: "visible" }} aria-hidden>
    {[-1, 1].flatMap((a) => [0, 1, 2, 3].map((i) => {
      const g = Math.sin(gerak + i * 1.7 + (a > 0 ? 1 : 0)) * 5;
      return <path key={`${a}${i}`} d={`M${55 + a * 20} ${46 + i * 7} Q${55 + a * 44} ${22 + i * 14 + g} ${55 + a * 54} ${54 + i * 13 + g}`} fill="none" stroke="#0B0834" strokeWidth="6" strokeLinecap="round" />;
    }))}
    <circle cx="55" cy="54" r="30" fill="#0B0834" stroke={warna.navyTerang} strokeWidth="4" />
    {[44, 66].map((x) => <g key={x}><circle cx={x} cy="48" r="10" fill={warna.kertas} /><circle cx={x + 2} cy="50" r="4.5" fill={warna.tinta} /></g>)}
    <path d="M47 66 Q55 73 63 66" fill="none" stroke={warna.kertas} strokeWidth="4" strokeLinecap="round" />
    {koper ? <g transform="translate(-34 62)"><path d="M18 4 L18 -8 L40 -8 L40 4" fill="none" stroke={bahan.logam} strokeWidth="5" /><rect x="0" y="2" width="58" height="42" rx="7" fill={bahan.kardus} stroke={bahan.kardusGelap} strokeWidth="4" /><path d="M14 2 L14 44 M44 2 L44 44" stroke={bahan.kardusGelap} strokeWidth="5" /></g> : null}
  </svg>
);

/** Gumpalan debu yang menyebar dari (0, 0) sejak detik `pada`; `arah` px gesernya. */
const Debu: React.FC<{ t: number; pada: number; arah?: number; n?: number; lama?: number; naik?: number }> = ({ t, pada, arah = 0, n = 14, lama = 1, naik = 90 }) => {
  const p = (t - pada) / lama;
  if (p <= 0 || p >= 1) return null;
  const u = 1 - (1 - p) ** 2;
  return (
    <>
      {Array.from({ length: n }, (_, i) => {
        const r = 14 + random(`dr${i}`) * 26;
        return <div key={i} style={{ position: "absolute", left: (random(`dx${i}`) - 0.5) * 240 + (arah * (0.6 + random(`da${i}`) * 0.6) + (random(`db${i}`) - 0.5) * 160) * u - r, top: (random(`dy${i}`) - 0.5) * 60 - naik * u * random(`dn${i}`) - r, width: r * 2, height: r * 2, borderRadius: r, backgroundColor: "#CFCBD6", opacity: 0.85 * (1 - p), transform: `scale(${0.6 + u})` }} />;
      })}
    </>
  );
};

/** Label harga gantung 330 × 120, lubangnya di kiri. */
const LabelHarga: React.FC<{ judul?: string; harga: string; coret?: number; sorot?: boolean; w?: number }> = ({ judul, harga, coret = 0, sorot, w = 330 }) => (
  <div style={{ position: "relative", width: w, height: 124 }}>
    <svg width={w} height="124" viewBox={`0 0 ${w} 124`} style={{ position: "absolute", overflow: "visible", filter: "drop-shadow(0 16px 18px rgba(8,6,40,0.6))" }} aria-hidden><path d={`M44 2 L${w - 14} 2 Q${w - 2} 2 ${w - 2} 14 L${w - 2} 110 Q${w - 2} 122 ${w - 14} 122 L44 122 L2 74 L2 50 Z`} fill={sorot ? warna.stabilo : warna.kertas} /><circle cx="34" cy="62" r="11" fill={warna.navy} /></svg>
    <div style={{ position: "absolute", left: 60, right: 16, top: 0, height: 124, display: "flex", flexDirection: "column", justifyContent: "center", color: warna.tinta, whiteSpace: "nowrap" }}>
      {judul ? <div style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 34, lineHeight: 1.1 }}>{judul}</div> : null}
      <div style={{ ...gayaJudul, position: "relative", alignSelf: "flex-start", fontSize: judul ? 52 : 66, lineHeight: 1.1, color: sorot ? warna.tinta : warna.navy }}>{harga}<div style={{ position: "absolute", left: -6, top: "50%", width: `calc(${coret * 100}% + ${12 * coret}px)`, height: 9, borderRadius: 5, backgroundColor: MERAH, transform: "rotate(-5deg)" }} /></div>
    </div>
  </div>
);

/** Gamis dan khimar bersebelahan, 560 × 480, dengan pita. `pita` 0..1 = pita melingkar lalu simpulnya jadi. */
const Paket: React.FC<{ pita: number; simpul: number }> = ({ pita, simpul }) => (
  <div style={{ position: "relative", width: 560, height: 480 }}>
    <div style={{ position: "absolute", left: -20, top: 0 }}><Gamis w={420} warnaKain={WG} /></div>
    <div style={{ position: "absolute", left: 300, top: 236 }}><Khimar lapis={6} /></div>
    <svg width="620" height="480" viewBox="0 0 620 480" style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }} aria-hidden>
      <path d="M40 344 Q320 392 606 344" fill="none" stroke="#B59A00" strokeWidth="38" pathLength="1" strokeDasharray={`${pita} 2`} transform="translate(0 7)" />
      <path d="M40 344 Q320 392 606 344" fill="none" stroke={warna.stabilo} strokeWidth="34" pathLength="1" strokeDasharray={`${pita} 2`} />
      <g transform={`translate(300 366) scale(${simpul})`}>
        <path d="M0 0 L-62 104 L-26 92 L-10 118 L6 4 Z M0 0 L58 100 L26 92 L14 120 L-4 4 Z" fill="#E6CC00" />
        <path d="M0 0 C-44 -84 -128 -62 -108 -4 C-96 40 -36 34 0 0 Z M0 0 C44 -84 128 -62 108 -4 C96 40 36 34 0 0 Z" fill={warna.stabilo} stroke="#B59A00" strokeWidth="5" />
        <circle r="23" fill={warna.stabilo} stroke="#B59A00" strokeWidth="5" />
      </g>
    </svg>
  </div>
);

/** Rak besar 900 × 780: palang gantungan di kiri, papan khimar di kanan. */
const RAK = { x: 60, y: 520 } as const;
const Rak = memo(() => (
  <svg width="900" height="790" viewBox="0 0 900 790" style={{ display: "block", overflow: "visible" }} aria-hidden>
    <ellipse cx="450" cy="784" rx="470" ry="16" fill="rgba(8,6,40,0.5)" />
    <rect x="0" y="0" width="900" height="784" rx="12" fill={warna.mailerTua} />
    <rect x="22" y="22" width="856" height="722" fill="#5F5BA6" />
    <rect x="22" y="70" width="520" height="16" rx="8" fill={bahan.logam} />
    <rect x="542" y="22" width="20" height="722" fill={warna.mailerTua} />
    <rect x="552" y="420" width="330" height="22" fill={warna.kertas} />
    <rect x="22" y="722" width="856" height="24" fill={warna.kertas} />
  </svg>
));
Rak.displayName = "Rak";

// ───────────────────────── Hook: debu ditiup, laba-laba turun ─────────────────────────

const TURUN = 1.05;
const Hook: React.FC<{ t: number }> = ({ t }) => {
  if (t > 2.95) return null;
  const pergi = maju01(t, 2.4, 0.4, cepat);
  const laba = lintasan(t, [[0, { x: 300, y: 560 }], [TURUN, { x: 300, y: 590 }], [TURUN + 0.32, { x: 300, y: 850 }], [2.9, { x: 300, y: 836 }]]);
  const y = laba.y + (t > TURUN + 0.32 ? 22 * Math.exp(-4 * (t - TURUN - 0.32)) * Math.sin(18 * (t - TURUN - 0.32)) : 0);
  const tiup = Math.sin(maju01(t, 0.3, 0.7, lurus) * Math.PI);
  return (
    <div style={{ position: "absolute", inset: 0, transform: `translateX(${-1300 * pergi}px)` }}>
      <SariPanggung t={t} p={{ x: 60 + 26 * tiup, y: 770, s: 1.5, r: 5 * tiup }} raut={t > TURUN + 0.25 ? "kaget" : "biasa"} lirik={1} lirikY={t > TURUN ? 0.4 : 0.8} />
      <div style={{ position: "absolute", left: 500, top: 1026, width: 700, height: 26, backgroundColor: warna.kertas, zIndex: 2 }} />
      <Benda z={3} p={{ x: 560, y: 760, s: 1.34 }} w={300} h={200} asal="0 0"><Khimar debu={1 - 0.45 * maju01(t, 0.35, 0.5)} lapis={6} /></Benda>
      <Benda z={4} p={{ x: 540, y: 690 }} w={170} h={170}><Sarang s={210} /></Benda>
      <div style={{ position: "absolute", zIndex: 5, left: 700, top: 760 }}><Debu t={t} pada={0.3} arah={-230} n={18} lama={1.5} naik={190} /></div>
      <div style={{ position: "absolute", zIndex: 6, left: 353, top: 500, width: 4, height: y - 480, backgroundColor: warna.kertas, opacity: 0.85 }} />
      <Benda z={7} p={{ x: 300, y, s: 1.15 }} w={110} h={100}><LabaLaba gerak={t * 9} /></Benda>
      <MejaRendah y={1300} />
    </div>
  );
};

// ───────────────────────── Awal: gamis diambil satu-satu, khimar tetap ─────────────────────────

const AMBIL = [4.55, 4.85, 5.12, 5.38] as const;
const SOBEK = [7.4, 7.75, 8.1] as const;
const BULAN = ["Okt", "Nov", "Des", "Jan"] as const;

const Kalender: React.FC<{ t: number }> = ({ t }) => (
  <div style={{ position: "relative", width: 240, height: 250 }}>
    {[3, 2, 1, 0].map((i) => {
      const p = i < 3 ? maju01(t, SOBEK[i], 0.4, cepat) : 0;
      return p < 1 ? (
        <div key={i} style={{ position: "absolute", left: 0, top: 26, width: 240, height: 220, borderRadius: 6, backgroundColor: warna.kertas, display: "flex", alignItems: "center", justifyContent: "center", ...gayaJudul, fontSize: 104, color: warna.navy, transformOrigin: "10% 0", transform: `translate(${p * 160}px, ${p * 760}px) rotate(${p * 60}deg)`, boxShadow: "0 10px 20px -8px rgba(8,6,40,0.6)" }}>{BULAN[i]}</div>
      ) : null;
    })}
    <div style={{ position: "absolute", left: -8, top: 0, width: 256, height: 40, borderRadius: 8, backgroundColor: MERAH }} />
    {[50, 170].map((x) => <div key={x} style={{ position: "absolute", left: x, top: -14, width: 18, height: 36, borderRadius: 9, backgroundColor: bahan.logam }} />)}
  </div>
);

const RakToko: React.FC<{ t: number }> = ({ t }) => {
  if (t < 2.5 || t > 9.8) return null;
  const m = maju01(t, 2.6, 0.42);
  const pergi = maju01(t, 9.25, 0.38, cepat);
  const sorot = taruh(t, 5.95, 0.35);
  const laris = taruh(t, 5.05, 0.3);
  return (
    <div style={{ position: "absolute", inset: 0, transform: `translateX(${1300 * (1 - m) - 1300 * pergi}px)` }}>
      <MejaRendah y={1300} />
      <Benda p={RAK} w={900} h={790}><Rak /></Benda>
      {[0, 1, 2, 3, 4].map((i) => {
        const datang = maju01(t, 2.95 + i * 0.08, 0.35);
        const ambil = i < 4 ? maju01(t, AMBIL[i], 0.34, cepat) : 0;
        const urut = [4, 0, 3, 1, 2].indexOf(i);
        const goyang = 9 * Math.exp(-3 * Math.max(0, t - 3.8)) * Math.sin(t * 13 + i) + (t > 4.4 && t < 6.2 ? 4 * Math.sin(t * 16 + i) : 0);
        return ambil < 1 && datang > 0 ? <Benda key={i} z={2 + i} p={{ x: 66 + urut * 66 - 700 * (1 - datang) - 60 * ambil, y: 560 + 1100 * ambil, r: goyang - 24 * ambil, s: 1 }} w={300} h={340} asal="50% 8%"><Gamis w={300} warnaKain={WG} /></Benda> : null;
      })}
      <Benda z={8} p={{ x: 646, y: 742 }} w={300} h={200}><Khimar debu={maju01(t, 7.3, 1)} /></Benda>
      <Benda z={9} p={{ x: 622, y: 542, s: maju01(t, 7.6, 0.7) }} w={170} h={170} asal="0 0"><Sarang /></Benda>
      <Benda z={9} p={{ x: 664, y: 1012, s: taruh(t, 7.0, 0.3) }} w={240} h={250}><Kalender t={t} /></Benda>
      <Benda z={12} p={{ x: 90, y: 1150, s: taruh(t, 3.3, 0.3) }} w={490} h={104}><Plakat w={490} h={104} ukuran={58}>{laris > 0 ? <>Gamis Raya: <span style={{ backgroundColor: warna.stabilo, padding: "0 12px", marginLeft: -8, borderRadius: 6 }}>laris</span></> : "Gamis Raya"}</Plakat></Benda>
      <Benda z={12} p={{ x: 540, y: 1320, s: sorot }} w={420} h={104} asal="60% 0"><Plakat w={420} h={104} ukuran={t > 8.0 ? 50 : 56}>{t > 8.0 ? "Khimar: 3 bulan" : "Khimar Salma"}</Plakat></Benda>
    </div>
  );
};

// ───────────────────────── Masalah: difoto ulang, ditawarkan, yang ditanya gamis ─────────────────────────

const JEPRET = [9.95, 10.3, 10.62] as const;
const TANYA = [["Kak, gamisnya masih ada?", 12.55, 60], ["Gamis Raya ukuran L?", 13.0, 150], ["Gamisnya dong, Kak", 13.45, 60]] as const;

const Tawarkan: React.FC<{ t: number }> = ({ t }) => {
  if (t < 9.3 || t > 15.1) return null;
  const m = maju01(t, 9.4, 0.4);
  const pergi = maju01(t, 14.6, 0.38, cepat);
  const kilat = Math.max(...JEPRET.map((d) => (t >= d ? Math.exp(-9 * (t - d)) : 0)));
  const nomor = JEPRET.filter((d) => t >= d - 0.12).length;
  const sudut = [0, -14, 12, 0][t > 10.9 ? 0 : nomor];
  const naik = maju01(t, 11.0, 0.4, halus);
  const kamera = [{ x: 330, y: 860 }, { x: 330, y: 780 }, { x: 350, y: 960 }][Math.max(0, nomor - 1)];
  const mundur = maju01(t, 10.95, 0.35, cepat);
  return (
    <div style={{ position: "absolute", inset: 0, transform: `translateX(${1300 * (1 - m) - 1300 * pergi}px)` }}>
      <SariPanggung t={t} p={{ x: 60, y: 800 + 180 * naik, s: 1.4 }} raut={t < 11 ? "biasa" : t < 12.4 ? "senang" : "lelah"} lirik={t < 11 ? 1 : 0.5} lirikY={t > 11 ? -1.4 : 0} />
      <MejaRendah y={1300} />
      <Benda z={3} p={{ x: 610, y: 1100, r: sudut, s: 1.12 }} w={300} h={200} asal="50% 100%"><Khimar debu={0.75} /></Benda>
      {/* HP Sari sebagai kamera */}
      {mundur < 1 ? (
        <Benda z={5} p={{ x: kamera.x, y: kamera.y + 700 * mundur, r: -8 + sudut * 0.6 }} w={190} h={330}>
          <div style={{ width: 190, height: 330, borderRadius: 34, backgroundColor: "#0E0D12", border: `5px solid ${bahan.logam}`, boxSizing: "border-box" }}><div style={{ margin: "22px 0 0 22px", width: 74, height: 74, borderRadius: 24, backgroundColor: "#2A2934", display: "flex", alignItems: "center", justifyContent: "center" }}><div style={{ width: 42, height: 42, borderRadius: 21, backgroundColor: warna.navyTerang, border: `6px solid ${bahan.logamGelap}`, boxSizing: "border-box" }} /></div></div>
        </Benda>
      ) : null}
      <div style={{ position: "absolute", inset: "-600px -400px", zIndex: 6, backgroundColor: warna.kertas, opacity: 0.75 * kilat }} />
      {/* yang ditawarkan khimar, yang ditanya gamis */}
      {t > 11.05 ? <Benda z={7} p={{ x: 300 + 760 * (1 - maju01(t, 11.1, 0.35)), y: 500 }} w={660} h={110}><div style={{ ...gayaSemiPadat, fontWeight: 700, width: 660, height: 108, boxSizing: "border-box", borderRadius: "30px 30px 8px 30px", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 50, whiteSpace: "nowrap", color: warna.kertas, backgroundColor: warna.navyTerang }}>Khimar Salma, ready ya</div></Benda> : null}
      {TANYA.map(([pesan, d, x], i) => t > d ? <Benda key={pesan} z={8 + i} p={{ x: x - 1000 * (1 - maju01(t, d, 0.32)), y: 622 + i * 118 }} w={760} h={110}><ChatBesar pesan={pesan} w={pesan.length * 28 + 76} ukuran={52} /></Benda> : null)}
    </div>
  );
};

// ───────────────────────── Kejutan: gamis menarik khimar, pita melilit ─────────────────────────

const TARIK = 15.75;
const TABRAK = 16.45;
const PITA = 16.95;
const KLIK = [19.05, 19.45] as const;
const SIMPAN = 21.15;

/** Lengan gamis yang memanjang ke (x2, y2). */
const LenganGamis: React.FC<{ x1: number; y1: number; x2: number; y2: number }> = ({ x1, y1, x2, y2 }) => {
  const k = kain[WG];
  const d = `M${x1} ${y1} Q${(x1 + x2) / 2} ${Math.max(y1, y2) + 60} ${x2} ${y2}`;
  return (
    <svg width="1080" height="1920" style={{ position: "absolute", inset: 0, overflow: "visible" }} aria-hidden>
      <path d={d} fill="none" stroke={k.gelap} strokeWidth="66" strokeLinecap="round" />
      <path d={d} fill="none" stroke={k.utama} strokeWidth="54" strokeLinecap="round" />
      <circle cx={x2} cy={y2} r="35" fill={k.terang} stroke={k.gelap} strokeWidth="6" />
    </svg>
  );
};

const HpBundling: React.FC<{ t: number }> = ({ t }) => {
  const angka = ["", "1", "18", "180", "1.800", "18.000", "180.000"][Math.floor(6 * maju01(t, 20.3, 0.6, lurus))];
  const barang = [["Gamis Raya", GAMIS], ["Khimar Salma", KHIMAR]] as const;
  return (
    <LayarHP jam="09.20" latarLayar={warna.mailer}>
      <KepalaToko judul="Bundling" />
      <div style={{ padding: "26px 24px 0", color: warna.tinta }}>
        <div style={{ ...gayaSemiPadat, fontSize: 40, color: tintaPudar(0.7), marginBottom: 12 }}>Pilih Produk</div>
        {barang.map(([nama, harga], i) => {
          const c = taruh(t, KLIK[i], 0.25);
          return (
            <div key={nama} style={{ height: 176, marginBottom: 18, borderRadius: 16, boxSizing: "border-box", padding: "0 22px", display: "flex", alignItems: "center", gap: 20, backgroundColor: warna.kertas, border: `6px solid ${c > 0 ? warna.navy : warna.kertas}` }}>
              <div style={{ width: 118, height: 130, flexShrink: 0, borderRadius: 12, backgroundColor: warna.navyLembut, display: "flex", alignItems: "center", justifyContent: "center" }}>{i ? <div style={{ transform: "scale(0.64)" }}><Hijab warnaKain={WK} /></div> : <Gamis w={104} warnaKain={WG} />}</div>
              <div style={{ flex: 1, whiteSpace: "nowrap" }}>
                <div style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 46 }}>{nama}</div>
                <div style={{ ...gayaBadan, fontSize: 40, color: tintaPudar(0.75) }}>{rp(harga)}</div>
              </div>
              <div style={{ width: 78, height: 78, borderRadius: 39, boxSizing: "border-box", border: c > 0 ? "none" : `6px solid ${warna.mailerTua}` }}>{c > 0 ? <div style={{ transform: `scale(${c})` }}><Centang s={78} /></div> : null}</div>
            </div>
          );
        })}
        <div style={{ ...gayaSemiPadat, fontSize: 40, color: tintaPudar(0.7), margin: "14px 0 12px" }}>Harga Tetap</div>
        <div style={{ ...gayaJudul, height: 120, boxSizing: "border-box", borderRadius: 14, border: `6px solid ${t > 20.0 ? warna.navy : warna.mailerTua}`, padding: "0 26px", display: "flex", alignItems: "center", fontSize: 66, color: angka ? warna.navy : tintaPudar(0.4), backgroundColor: warna.kertas }}>Rp{angka}</div>
        <TombolHP tinggi={124} style={{ marginTop: 26, fontSize: 50, transform: `scale(${1 - 0.06 * Math.sin(maju01(t, SIMPAN - 0.08, 0.25) * Math.PI)})` }}>Simpan Bundling</TombolHP>
      </div>
    </LayarHP>
  );
};

/** Pasangan gamis dan khimar: dari rak, lalu di samping HP, lalu di tengah bersama harganya. */
const Pasangan: React.FC<{ t: number }> = ({ t }) => {
  if (t < 14.6 || t > 26.9) return null;
  const m = maju01(t, 14.75, 0.42);
  const rakPergi = maju01(t, TABRAK + 0.05, 0.4, cepat);
  const pergi = maju01(t, 26.2, 0.38, cepat);
  const satu = t >= TABRAK;
  const tarik = maju01(t, TARIK, TABRAK - TARIK, cepat);
  const ulur = maju01(t, 15.2, 0.4, halus);
  const kx = 646 - 160 * tarik;
  const ky = 742 + 210 * tarik - 160 * Math.sin(tarik * Math.PI) * 0.3;
  const pos: Pose = lintasan(t, [[17.85, { x: 220, y: 720, s: 1 }], [18.3, { x: 60, y: 960, s: 0.56 }], [21.45, { x: 60, y: 960, s: 0.56 }], [21.9, { x: 220, y: 860, s: 1 }]]);
  const gelinjang = satu && t < TABRAK + 0.6 ? Math.sin((t - TABRAK) * 24) * 9 * (1 - (t - TABRAK) / 0.6) : 0;
  const hp = maju01(t, 17.95, 0.45) - maju01(t, 21.4, 0.4, cepat);
  const gabung = maju01(t, 22.75, 0.35, halus);
  const paket = taruh(t, 24.75, 0.4);
  const ayun = t > 24.75 ? 10 * Math.exp(-2 * (t - 24.75)) * Math.sin(8 * (t - 24.75)) : 0;
  return (
    <div style={{ position: "absolute", inset: 0, transform: `translateX(${1300 * (1 - m) - 1300 * pergi}px)` }}>
      <MejaRendah y={1300} />
      {!satu || rakPergi < 1 ? (
        <div style={{ position: "absolute", inset: 0, transform: `translateY(${1500 * rakPergi}px)` }}>
          <Benda p={RAK} w={900} h={790}><Rak /></Benda>
          <Benda z={2} p={{ x: 622, y: 542, o: 1 - maju01(t, TARIK + 0.05, 0.2) }} w={170} h={170}><Sarang /></Benda>
          {t < 17.2 ? <Benda z={9} p={lintasan(t, [[TARIK, { x: 690, y: 640, s: 0.9 }], [TARIK + 0.4, { x: 800, y: 560, s: 0.9 }], [TARIK + 0.75, { x: 820, y: 640, s: 0.9 }]])} w={110} h={100}><LabaLaba gerak={t * (t > TARIK ? 40 : 6)} /></Benda> : null}
        </div>
      ) : null}
      {!satu ? (
        <>
          <Benda z={3} p={{ x: kx, y: ky, r: -26 * tarik }} w={300} h={200}><Khimar debu={1 - maju01(t, TARIK, 0.4)} /></Benda>
          <Benda z={4} p={{ x: 190, y: 560 + 160 * tarik, r: -5 * ulur + 8 * tarik }} w={420} h={476} asal="50% 8%"><Gamis w={420} warnaKain={WG} /></Benda>
          {ulur > 0 ? <div style={{ position: "absolute", inset: 0, zIndex: 5 }}><LenganGamis x1={520} y1={740 + 160 * tarik} x2={520 + (kx + 20 - 520) * ulur} y2={740 + (ky + 100 - 740) * ulur} /></div> : null}
        </>
      ) : (
        <Benda z={4} p={{ ...pos, r: gelinjang }} w={560} h={480} asal="0 0"><Paket pita={maju01(t, PITA, 0.4, halus)} simpul={taruh(t, PITA + 0.38, 0.32)} /></Benda>
      )}
      <div style={{ position: "absolute", zIndex: 8, left: 780, top: 800 }}><Debu t={t} pada={TARIK} arah={60} n={22} lama={1.1} naik={240} /></div>
      <div style={{ position: "absolute", zIndex: 8, left: 640, top: 1100 }}><Debu t={t} pada={TABRAK} arah={0} n={14} lama={0.8} naik={120} /></div>
      {t > 17.1 && t < 18 ? <Benda z={9} p={{ x: 210, y: 1260, s: taruh(t, 17.15, 0.3) * (1 - maju01(t, 17.8, 0.2, cepat)) }} w={600} h={112}><Plakat w={600} h={112} ukuran={64}>Jadi satu paket</Plakat></Benda> : null}
      {hp > 0 ? (
        <>
          <Benda z={6} p={{ x: 420 + 900 * (1 - hp), y: 510, s: 0.82 }} w={660} h={1360} asal="0 0"><HpBundling t={t} /></Benda>
          {KLIK.map((d, i) => <Benda key={d} z={9} p={{ x: 420 + 545 * 0.82, y: 510 + (18 + 168 + 26 + 60 + 88 + i * 194) * 0.82 }} w={1} h={1}><TitikKlik t={t} klik={d} /></Benda>)}
          <Benda z={9} p={{ x: 420 + 330 * 0.82, y: 510 + 924 * 0.82 }} w={1} h={1}><TitikKlik t={t} klik={SIMPAN} /></Benda>
        </>
      ) : null}
      {/* harga: dua label bergabung, dicoret, lalu harga paket menggantung di pita */}
      {t > 21.7 && gabung < 1 ? (
        <>
          <Benda z={10} p={{ x: 60 + 200 * gabung, y: 540, s: taruh(t, 21.85, 0.3) }} w={430} h={124}><LabelHarga judul="Gamis Raya" harga={rp(GAMIS)} w={430} /></Benda>
          <Benda z={10} p={{ x: 530 - 200 * gabung, y: 540, s: taruh(t, 22.15, 0.3) }} w={430} h={124}><LabelHarga judul="Khimar Salma" harga={rp(KHIMAR)} w={430} /></Benda>
        </>
      ) : null}
      {gabung >= 1 ? <Benda z={10} p={{ x: 295, y: 540, s: 1 + 0.12 * Math.sin(maju01(t, 23.1, 0.3) * Math.PI), r: 0 }} w={450} h={124}><LabelHarga harga={rp(PISAH)} coret={maju01(t, 23.95, 0.35, halus)} w={450} /></Benda> : null}
      {paket > 0 ? <Benda z={11} p={{ x: 330, y: 1290, s: paket * 1.12, r: ayun }} w={450} h={124} asal="35% -20%"><LabelHarga harga={rp(PAKET)} sorot w={450} /></Benda> : null}
      {t > 25.3 ? <Benda z={10} p={{ x: 275, y: 690, s: taruh(t, 25.45, 0.32) }} w={490} h={96}><Plakat w={490} h={96} ukuran={56}>Hemat {rp(HEMAT)}</Plakat></Benda> : null}
    </div>
  );
};

// ───────────────────────── Hasil: paketnya muncul di halaman gamis ─────────────────────────

const HpProduk: React.FC<{ t: number }> = ({ t }) => {
  const kartu = maju01(t, 27.0, 0.45);
  const lihat = taruh(t, 30.2, 0.35);
  const denyut = 1 + 0.1 * Math.sin(maju01(t, 30.5, 0.5) * Math.PI);
  return (
    <LayarHP jam="19.30" latarLayar={warna.kertas}>
      <div style={{ position: "relative", height: 280, backgroundColor: warna.navyLembut, display: "flex", justifyContent: "center", paddingTop: 10, boxSizing: "border-box" }}><Gamis w={230} warnaKain={WG} /></div>
      <div style={{ padding: "20px 28px 0", color: warna.tinta, display: "flex", justifyContent: "space-between", alignItems: "baseline", whiteSpace: "nowrap" }}>
        <span style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 52 }}>Gamis Raya</span>
        <span style={{ ...gayaJudul, fontSize: 52, color: warna.navy }}>{rp(GAMIS)}</span>
      </div>
      <div style={{ margin: "20px 22px 0", height: 464, borderRadius: 20, boxSizing: "border-box", padding: "24px 26px", backgroundColor: warna.mailer, color: warna.tinta, opacity: kartu, transform: `translateY(${(1 - kartu) * 500}px)` }}>
        <div style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 41, whiteSpace: "nowrap" }}>Lebih hemat dalam bundling</div>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginTop: 20 }}>
          <div style={{ width: 240, height: 190, borderRadius: 16, backgroundColor: warna.kertas, display: "flex", alignItems: "center", justifyContent: "center" }}><Gamis w={150} warnaKain={WG} /></div>
          <div style={{ ...gayaJudul, fontSize: 72, color: warna.navy }}>+</div>
          <div style={{ width: 240, height: 190, borderRadius: 16, boxSizing: "border-box", backgroundColor: warna.kertas, border: `${8 * Math.min(1, lihat)}px solid ${warna.navy}`, display: "flex", alignItems: "center", justifyContent: "center", transform: `scale(${denyut + 0.06 * Math.min(1, lihat)})` }}><div style={{ transform: "scale(1.15)" }}><Hijab warnaKain={WK} /></div></div>
        </div>
        <div style={{ marginTop: 6, whiteSpace: "nowrap" }}>
          <div style={{ ...gayaJudul, fontSize: 62, lineHeight: 1.4, color: warna.navy }}>{rp(PAKET)}</div>
          <span style={{ ...gayaSemiPadat, fontWeight: 800, fontSize: 40, padding: "5px 14px", borderRadius: 8, backgroundColor: warna.stabilo }}>Hemat {rp(HEMAT)}</span>
        </div>
      </div>
    </LayarHP>
  );
};

const Halaman: React.FC<{ t: number }> = ({ t }) => {
  if (t < 26.2 || t > 32) return null;
  const m = maju01(t, 26.35, 0.45);
  const pergi = maju01(t, 31.45, 0.4, cepat);
  return (
    <div style={{ position: "absolute", inset: 0, transform: `translateX(${-1300 * pergi}px)` }}>
      <Benda p={{ x: 180, y: 510 + 1500 * (1 - m), r: 5 * (1 - m) }} w={660} h={1360} asal="0 0"><HpProduk t={t} /></Benda>
      {t > 30.1 ? <Benda z={4} p={{ x: 560, y: 1420, s: taruh(t, 30.3, 0.3) }} w={400} h={104} asal="60% 0"><Plakat w={400} h={104} ukuran={56}>Khimar Salma</Plakat></Benda> : null}
    </div>
  );
};

// ───────────────────────── Ajakan: rak bersih, laba-laba pindahan ─────────────────────────

const Ajakan: React.FC<{ t: number }> = ({ t }) => {
  if (t < 31.4) return null;
  const m = maju01(t, 31.6, 0.45);
  const jalan = lintasan(t, [[32.2, { x: 300, y: 1218 }], [35.9, { x: 850, y: 1218 }]]);
  return (
    <div style={{ position: "absolute", inset: 0, transform: `translateX(${1300 * (1 - m)}px)` }}>
      <SariPanggung t={t} p={{ x: 70, y: 800, s: 1.4 }} raut="senang" lirik={0.9} lirikY={t > 33 ? 1.2 : 0} />
      <MejaRendah y={1300} />
      <Benda p={{ x: 440, y: 640, s: 0.58 }} w={900} h={790} asal="0 0"><Rak /></Benda>
      {[0, 1, 2].map((i) => <Benda key={i} z={2} p={{ x: 462 + i * 66, y: 672, s: 0.56 }} w={300} h={340} asal="0 0"><Gamis w={300} warnaKain={WG} /></Benda>)}
      <Benda z={2} p={{ x: 780, y: 784, s: 0.55 }} w={300} h={200} asal="0 0"><Khimar lapis={2} /></Benda>
      <Benda z={6} p={{ ...jalan, y: jalan.y - Math.abs(Math.sin(t * 11)) * 9, s: 1.15 }} w={110} h={100}><LabaLaba gerak={t * 20} koper /></Benda>
    </div>
  );
};

const Panggung: React.FC<{ t: number }> = ({ t }) => {
  const mundur = maju01(t, 34.5, 1.6, halus);
  const getar = sentakan(t, TURUN + 0.3, 10) + sentakan(t, TABRAK, 28) + sentakan(t, PITA + 0.5, 12) + sentakan(t, 23.1, 10) + sentakan(t, 24.95, 16);
  return (
    <AbsoluteFill style={{ transform: `translateY(${getar}px) scale(${1 - 0.04 * mundur})`, transformOrigin: "510px 1180px" }}>
      <Hook t={t} />
      <RakToko t={t} />
      <Tawarkan t={t} />
      <Pasangan t={t} />
      <Halaman t={t} />
      <Ajakan t={t} />
    </AbsoluteFill>
  );
};

const EFEK: EfekSuara[] = [
  ["sedot", 0.3, 0.44, 0.8], ["bip", TURUN + 0.3, 0.4, 0.7], ["sedot", 2.4, 0.18], ["kertas", 3.0, 0.34], ["ketuk", 3.35, 0.26], ...AMBIL.map((d, i) => ["kertas", d, 0.36, 1 + i * 0.08] as EfekSuara), ["bip", 5.1, 0.34, 1.3], ["ketuk", 6.0, 0.28],
  ...SOBEK.map((d, i) => ["kertas", d, 0.46, 0.85 + i * 0.08] as EfekSuara), ["sedot", 9.25, 0.18], ...JEPRET.map((d) => ["saklar", d, 0.5, 1.2] as EfekSuara), ["sedot", 11.05, 0.28], ...TANYA.map(([, d], i) => ["bip", d, 0.4, 1 + i * 0.08] as EfekSuara), ["salah", 14.0, 0.26], ["sedot", 14.6, 0.18],
  ["kertas", 15.25, 0.34, 0.8], ["sedot", TARIK, 0.6, 0.75], ["jatuh", TABRAK, 0.6], ["kertas", PITA, 0.44, 1.2], ["cap", PITA + 0.5, 0.46, 1.2], ["sedot", 17.9, 0.2],
  ...KLIK.map((d) => ["saklar", d, 0.44] as EfekSuara), ...Array.from({ length: 6 }, (_, i) => ["ketuk", 20.36 + i * 0.1, 0.22, 1.2 + i * 0.05] as EfekSuara), ["saklar", SIMPAN, 0.46, 1.1],
  ["ketuk", 21.9, 0.32], ["ketuk", 22.2, 0.32, 1.1], ["jatuh", 23.1, 0.36, 1.2], ["kertas", 23.95, 0.36], ["cap", 24.93, 0.5], ["bip", 25.5, 0.42, 1.25], ["sedot", 26.3, 0.2],
  ["kertas", 27.1, 0.38], ["bip", 30.25, 0.44, 1.2], ["sedot", 31.45, 0.18], ...Array.from({ length: 12 }, (_, i) => ["langkah", 32.3 + i * 0.28, 0.16, 1.5 + (i % 2) * 0.12] as EfekSuara),
];

export const StokLamaBelumHabis: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  return (
    <Latar varian="navy">
      <Panggung t={t} />
      <Judul t={t} dari={-1} sampai={2.45} baris={["Stok lama,", "kok belum habis?"]} stabilo="habis?" ukuran={106} />
      <Judul t={t} dari={2.8} sampai={5.7} baris={["Baru datang,", "langsung laris"]} ukuran={106} />
      <Judul t={t} dari={5.85} sampai={9.2} baris={["Yang ini masih", "di situ saja"]} ukuran={106} />
      <Judul t={t} dari={9.55} sampai={10.95} baris={["Difoto ulang"]} ukuran={106} />
      <Judul t={t} dari={11.05} sampai={12.4} baris={["Ditawarkan lagi"]} ukuran={106} />
      <Judul t={t} dari={12.5} sampai={14.6} baris={["Yang ditanya", "tetap gamisnya"]} ukuran={106} />
      <Judul t={t} dari={14.95} sampai={18.0} baris={["Di Kelolify,", "jual satu paket"]} ukuran={106} />
      <Judul t={t} dari={18.15} sampai={21.4} baris={["Buka Bundling,", "pilih barangnya"]} ukuran={106} />
      <Judul t={t} dari={21.6} sampai={23.75} baris={["Beli terpisah,", "200 ribu"]} ukuran={106} />
      <Judul t={t} dari={23.85} sampai={26.2} baris={["Satu paket,", "180 ribu"]} ukuran={106} />
      <Judul t={t} dari={26.5} sampai={28.95} baris={["Muncul di", "halaman gamis"]} ukuran={106} />
      <Judul t={t} dari={29.05} sampai={31.45} baris={["Khimarnya", "ikut dilihat"]} ukuran={106} />
      <Judul t={t} dari={31.8} sampai={A.akhir + 1} baris={["Barang apa yang", "paling lama diam?"]} ukuran={98} />
      <BarisAjakan t={t} pada={34.5} />
      <Audio src={staticFile("suara/konten/R35-stok-lama-kok-belum-habis-narasi-laras.mp3")} />
      <DaftarEfek daftar={EFEK} />
      <SisipOutro setelah={DURASI_ISI} />
    </Latar>
  );
};
