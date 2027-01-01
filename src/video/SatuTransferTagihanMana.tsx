/**
 * R31 · Satu transfer, buat tagihan mana? — naskah: `naskah/R31-satu-transfer-tagihan-mana.md`. Episode 31 serial
 * "Sehari Jadi Admin PO". Satu jam `t` (detik) mengikuti kata di narasi jadi. Kejutannya: satu kunci dari HP Sari
 * membuka lima gembok tagihan beruntun, dan tiap tagihan langsung distempel Lunas.
 */
import { memo } from "react";
import { AbsoluteFill, Audio, staticFile, useCurrentFrame } from "remotion";
import { detik, FPS, gayaJudul, gayaSemiPadat, tintaPudar, warna } from "../brand";
import { durasiDenganOutro, Latar, LayarHP, SisipOutro } from "../komponen";
import { bahan, Benda, CangkirTeh, Cap, Kalkulator, lintasan, maju01, Orang, type Pose, taruh, TitikKlik } from "../komponen/analogi";
import { Centang, MejaRendah, Plakat } from "./reels/benda";
import { BarisAjakan, cepat, ChatBesar, DaftarEfek, type EfekSuara, halus, Judul, KepalaToko, rp, SariPanggung, sentakan, TombolHP } from "./reels/bersama";

/** Akhir isi: narasi `R31-satu-transfer-tagihan-mana-narasi-laras.mp3` selesai di 36,4 dtk. */
const A = { akhir: 36.95 } as const;
const DURASI_ISI = detik(A.akhir);
export const DURASI_SATU_TRANSFER = durasiDenganOutro(DURASI_ISI);

// ───────────────────────── Data (fiktif) ─────────────────────────

const TAGIHAN = [450000, 275000, 325000, 180000, 270000] as const;
const TOTAL = TAGIHAN.reduce((a, b) => a + b, 0);
const sampai = (n: number) => TAGIHAN.slice(0, n).reduce((a, b) => a + b, 0);
const angka = (n: number) => n.toLocaleString("id-ID");
const MEJA_Y = 1300;

// ───────────────────────── Benda ─────────────────────────

/** Gembok 100 × 132. `buka` 0..1 = lengkungnya terangkat dan berputar. */
const Gembok: React.FC<{ buka?: number }> = ({ buka = 0 }) => (
  <svg width="100" height="132" viewBox="0 0 100 132" style={{ display: "block", overflow: "visible" }} aria-hidden>
    <g transform={`translate(0 ${-20 * Math.min(1, buka * 2)}) rotate(${42 * Math.max(0, buka * 2 - 1)} 78 60)`}>
      <path d="M22 70 L22 40 C22 2 78 2 78 40 L78 70" fill="none" stroke={bahan.logamGelap} strokeWidth="17" />
      <path d="M22 70 L22 40 C22 2 78 2 78 40 L78 70" fill="none" stroke={bahan.logam} strokeWidth="10" />
    </g>
    <rect x="2" y="56" width="96" height="76" rx="14" fill="#C9B000" />
    <rect x="2" y="54" width="96" height="70" rx="14" fill={warna.stabilo} />
    <circle cx="50" cy="82" r="11" fill={warna.tinta} />
    <path d="M45 86 L55 86 L58 108 L42 108 Z" fill={warna.tinta} />
  </svg>
);

/** Kunci mendatar, ujungnya di kanan, 220 × 90. */
const Kunci = memo<{ emas?: boolean }>(({ emas = false }) => {
  const isi = emas ? warna.stabilo : bahan.logam;
  const tepi = emas ? "#C9B000" : bahan.logamGelap;
  return (
    <svg width="220" height="90" viewBox="0 0 220 90" style={{ display: "block", overflow: "visible" }} aria-hidden>
      <path d="M84 36 L214 36 L214 54 L200 54 L200 78 L184 78 L184 54 L170 54 L170 70 L154 70 L154 54 L84 54 Z" fill={isi} stroke={tepi} strokeWidth="5" strokeLinejoin="round" />
      <circle cx="46" cy="45" r="32" fill="none" stroke={tepi} strokeWidth="26" />
      <circle cx="46" cy="45" r="32" fill="none" stroke={isi} strokeWidth="17" />
    </svg>
  );
});
Kunci.displayName = "Kunci";

/** Selembar tagihan. Yang mendatar (h < 180) memberi tempat gembok di kanannya. */
const Tagihan: React.FC<{ i: number; w?: number; h?: number; sorot?: boolean }> = ({ i, w = 285, h = 225, sorot }) => (
  <div style={{ width: w, height: h, boxSizing: "border-box", padding: h < 180 ? "20px 28px" : "20px 24px", borderRadius: 5, backgroundColor: warna.kertas, boxShadow: `0 20px 34px -16px rgba(8,6,40,0.85)${sorot ? `, 0 0 0 9px ${warna.stabilo}` : ""}`, color: warna.tinta }}>
    <div style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 42, lineHeight: 1.1, color: tintaPudar(0.75) }}>Tagihan {i + 1}</div>
    <div style={{ ...gayaJudul, fontSize: 60, lineHeight: 1.2, whiteSpace: "nowrap", color: warna.navy, fontVariantNumeric: "tabular-nums" }}>{angka(TAGIHAN[i])}</div>
  </div>
);

/** Bukti transfer, 400 × 210. */
const Bukti = memo(() => (
  <div style={{ width: 400, height: 210, boxSizing: "border-box", borderRadius: 6, overflow: "hidden", backgroundColor: warna.kertas, boxShadow: "0 24px 40px -16px rgba(8,6,40,0.9)", color: warna.tinta }}>
    <div style={{ ...gayaSemiPadat, fontWeight: 700, height: 72, display: "flex", alignItems: "center", gap: 16, padding: "0 24px", fontSize: 38, backgroundColor: warna.navyLembut, color: warna.navy }}><Centang s={42} />Bukti transfer</div>
    <div style={{ ...gayaJudul, fontSize: 56, lineHeight: 2.1, textAlign: "center", whiteSpace: "nowrap", color: warna.navy }}>{rp(TOTAL)}</div>
  </div>
));
Bukti.displayName = "Bukti";

// ───────────────────────── Hook, awal, masalah: lima tagihan terkunci di meja ─────────────────────────

/** Letak lima tagihan: tiga di atas, dua di bawah. */
const letak = (i: number) => (i < 3 ? { x: 60 + i * 308, y: 836 } : { x: 60 + (i - 3) * 308, y: 1082 });
const DATANG = [3.85, 4.0, 4.15, 4.3, 4.45] as const;
/** Kunci salah yang dicoba: detik dan tagihannya. */
const COBA = [[10.2, 0], [10.95, 1], [13.65, 2]] as const;
const CHAT = [
  { pada: 14.7, nama: "Gamis Nia", pesan: "Kak, punyaku sudah lunas?", y: 1130 },
  { pada: 15.15, nama: "Rumah Sekar", pesan: "Kak, totalku berapa?", y: 960 },
  { pada: 15.55, nama: "Butik Aisyah", pesan: "Kak, sudah masuk belum?", y: 790 },
] as const;

const Terkunci: React.FC<{ t: number }> = ({ t }) => {
  if (t > 17) return null;
  const pergi = maju01(t, 16.25, 0.4, cepat);
  const hook = t < 2.8;
  const bukti = lintasan(t, [
    [0, { x: 470, y: 560, r: -5 }], [0.55, { x: 470, y: 548, r: -3 }], [0.95, { x: 40, y: 730, r: -8, s: 0.82 }], [1.2, { x: 40, y: 730, r: -8, s: 0.82 }],
    [1.5, { x: 330, y: 760, r: 6, s: 0.82 }], [1.72, { x: 330, y: 760, r: 6, s: 0.82 }], [2.0, { x: 610, y: 740, r: -4, s: 0.82 }], [2.4, { x: 610, y: 740, r: -4, s: 0.82 }], [2.8, { x: 1200, y: 560, r: 20 }],
  ]);
  const gerakHook = [1.0, 1.55, 2.05];
  const jumlah = t < 11.55 ? 0 : t < 11.95 ? sampai(1) : t < 13.65 ? sampai(2) : t < 15.25 ? sampai(3) : 0;
  const kalkulator = t > 9.5;
  return (
    <div style={{ position: "absolute", inset: 0, transform: `translateX(${-1300 * pergi}px)` }}>
      <SariPanggung t={t} p={{ x: hook ? 130 : 384, y: 490 + (t > 2.75 && t < 3.6 ? 500 * (1 - maju01(t, 2.8, 0.4)) : 0), s: 1.2 }} raut={hook ? (t > 1.2 ? "kaget" : "biasa") : t < 9.4 ? "senang" : t < 14.7 ? "lelah" : "kaget"} lirik={hook ? 0.8 : t > 9.6 && t < 14.6 ? Math.sin(t * 3) : t > 14.7 ? Math.sin(t * 9) : 0} lirikY={1} tepuk={t > 14 ? taruh(t, 15.45, 0.35) : 0} />
      {t < 2.8 || t > 3.2 ? <div style={{ position: "absolute", left: (hook ? 130 : 384) + 12, top: 1130, width: 288, height: 200, background: `linear-gradient(90deg, ${warna.navyTerang} 82%, #574FCB 82%)` }} /> : null}
      <div style={{ position: "absolute", inset: 0, zIndex: 1 }}><MejaRendah y={MEJA_Y} /></div>
      {TAGIHAN.map((_, i) => {
        const q = letak(i);
        const masuk = hook ? 1 : maju01(t, DATANG[i], 0.32);
        const keluar = hook ? maju01(t, 2.4, 0.35, cepat) : 0;
        const x = q.x + (i % 3 === 0 ? -1 : 1) * (1 - masuk) * 1000 + keluar * (i % 3 === 0 ? -1000 : 1000);
        const kena = hook ? gerakHook.find((d, k) => k === i && t > d && t < d + 0.35) : COBA.find(([d, k]) => k === i && t > d && t < d + 0.4)?.[0];
        const goyang = kena !== undefined ? Math.sin((t - kena) * 60) * 9 : 0;
        const kunci = hook ? 1 : taruh(t, DATANG[i] + 0.55, 0.25);
        const giliran = !hook && ((i === 0 && t > 11.55 && t < 11.95) || (i === 1 && t >= 11.95 && t < 12.9) || (i === 2 && t > 13.65 && t < 14.7));
        return (
          <div key={i}>
            <Benda z={3} p={{ x: x + goyang * 0.6, y: q.y, r: goyang * 0.2 }} w={285} h={225}><Tagihan i={i} sorot={giliran} /></Benda>
            <Benda z={4} p={{ x: x + 176 + goyang, y: q.y + 118, s: 0.86 * kunci, r: goyang }} w={100} h={132}><Gembok /></Benda>
          </div>
        );
      })}
      {t < 2.8 ? <Benda z={6} p={bukti} w={400} h={210}><Bukti /></Benda> : null}
      {hook ? null : <Benda z={7} p={{ x: 60 - 1000 * (1 - maju01(t, 6.35, 0.35)) - 1100 * maju01(t, 9.1, 0.35, cepat), y: 1336 }} w={880} h={150}><ChatBesar w={880} nama="Butik Aisyah" pesan="Kak, aku transfer buat semuanya ya" ukuran={47} /></Benda>}
      {/* kunci yang tidak cocok */}
      {!hook && t > 9.6 && t < 14.8 ? <Benda z={6} p={(() => {
        const di = (i: number): Pose => ({ x: letak(i).x - 4, y: letak(i).y + 136, r: 0 });
        const p = lintasan(t, [[9.7, { x: -300, y: 1180, r: -30 }], [10.15, di(0)], [10.6, di(0)], [10.9, di(1), 60], [11.35, di(1)], [11.7, { x: 400, y: 1330, r: 14 }], [13.25, { x: 400, y: 1330, r: 14 }], [13.6, di(2), 60], [14.05, di(2)], [14.4, { x: 700, y: 1500, r: 60 }]]);
        const k = COBA.find(([d]) => t > d && t < d + 0.4);
        return { ...p, r: (p.r ?? 0) + (k ? Math.sin((t - k[0]) * 45) * 12 : 0) };
      })()} w={220} h={90} asal="90% 50%"><Kunci /></Benda> : null}
      {kalkulator ? <Benda z={5} p={{ x: 676, y: 1118 + 400 * (1 - taruh(t, 9.75, 0.4)), s: 0.62 }} w={460} h={230} asal="0 0"><Kalkulator layar={angka(jumlah)} tekan={(t > 11.2 && t < 12.6) || (t > 13.5 && t < 14.1) || (t > 15.2 && t < 15.5) ? Math.floor(t * 11) % 10 : -1} /></Benda> : null}
      {CHAT.map((c, i) => <Benda key={c.nama} z={8 + i} p={{ x: 100 + i * 34 + 1100 * (1 - maju01(t, c.pada, 0.3)), y: c.y, r: [-2, 2, -1][i] }} w={760} h={160}><ChatBesar w={760} nama={c.nama} pesan={c.pesan} ukuran={50} /></Benda>)}
    </div>
  );
};

// ───────────────────────── Caranya: Bayar Semua, satu bukti, satu kunci ─────────────────────────

const BAYAR = 18.95;
const KIRIM = 22.95;
const TIBA = 23.6;
const KONFIRMASI = 28.0;
const BUKA = [28.76, 29.05, 29.34, 29.63, 29.92] as const;
const CAP = BUKA.map((d) => d + 0.32);
const S_HP = 0.62;

const HpAisyah: React.FC<{ t: number }> = ({ t }) => {
  const terkirim = t > KIRIM;
  const total = TOTAL * maju01(t, 19.75, 1.5, halus);
  return (
    <LayarHP jam="13.05" latarLayar={warna.mailer}>
      <KepalaToko judul="Tagihan Saya" />
      <div style={{ padding: "22px 26px 0", color: warna.tinta }}>
        {TAGIHAN.map((n, i) => {
          const pilih = t > BAYAR + 0.1 + i * 0.12;
          return (
            <div key={i} style={{ ...gayaSemiPadat, fontWeight: 700, height: 124, marginBottom: 14, borderRadius: 16, boxSizing: "border-box", padding: "0 26px", display: "flex", alignItems: "center", justifyContent: "space-between", backgroundColor: warna.kertas, border: `6px solid ${pilih ? warna.navy : warna.kertas}` }}>
              <span style={{ fontSize: 42 }}>Tagihan {i + 1}</span><span style={{ ...gayaJudul, fontSize: 52, color: warna.navy }}>{angka(n)}</span>
            </div>
          );
        })}
        <div style={{ ...gayaSemiPadat, fontWeight: 700, display: "flex", justifyContent: "space-between", alignItems: "center", height: 108, fontSize: 46, opacity: t > BAYAR + 0.5 ? 1 : 0.25 }}><span>Total</span><span style={{ ...gayaJudul, fontSize: 68, color: warna.navy, fontVariantNumeric: "tabular-nums" }}>{rp(total)}</span></div>
        <TombolHP tinggi={132} style={{ fontSize: 54, transform: `scale(${1 - 0.06 * Math.sin(maju01(t, BAYAR - 0.08, 0.25) * Math.PI)})` }}>{terkirim ? "Bukti terkirim" : t > 22.2 ? "Kirim bukti" : "Bayar Semua (5)"}</TombolHP>
      </div>
    </LayarHP>
  );
};

const HpSari: React.FC<{ t: number }> = ({ t }) => {
  const ada = maju01(t, TIBA, 0.3);
  const beres = t > KONFIRMASI + 0.15;
  return (
    <LayarHP jam="13.06" latarLayar={warna.mailer}>
      <KepalaToko judul="Pembayaran" />
      {ada > 0 ? (
        <div style={{ margin: "26px 26px 0", borderRadius: 18, backgroundColor: warna.kertas, padding: "28px 30px 30px", color: warna.tinta, transform: `scale(${0.8 + 0.2 * ada})`, opacity: ada }}>
          <div style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 40, color: tintaPudar(0.75) }}>Bayar Sekaligus</div>
          <div style={{ ...gayaJudul, fontSize: 66, lineHeight: 1.3 }}>Butik Aisyah</div>
          <div style={{ ...gayaJudul, fontSize: 76, lineHeight: 1.35, color: warna.navy, whiteSpace: "nowrap" }}>{rp(TOTAL)}</div>
          <div style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 46, margin: "14px 0 26px" }}>5 tagihan, 1 bukti</div>
          <div style={{ height: 300, borderRadius: 14, backgroundColor: warna.navyLembut, display: "flex", alignItems: "center", justifyContent: "center", outline: t > 26.3 && t < 27.4 ? `10px solid ${warna.stabilo}` : "none" }}><div style={{ transform: "scale(1.15)" }}><Bukti /></div></div>
          <TombolHP tinggi={136} style={{ marginTop: 30, fontSize: 58, ...(beres ? { backgroundColor: "#33723F" } : {}), transform: `scale(${1 - 0.06 * Math.sin(maju01(t, KONFIRMASI - 0.08, 0.25) * Math.PI)})` }}>{beres ? "Lunas" : "Konfirmasi"}</TombolHP>
        </div>
      ) : null}
    </LayarHP>
  );
};

/** Lima tagihan bertumpuk ke bawah di kanan, di sebelah HP Sari. */
const letakKanan = (i: number) => ({ x: 510, y: 520 + i * 168 });

const Caranya: React.FC<{ t: number }> = ({ t }) => {
  if (t < 16.3 || t > 31.8) return null;
  const pergi = maju01(t, 31.05, 0.4, cepat);
  const hpA = lintasan(t, [[16.4, { x: 1150, y: 510, r: 9 }], [16.95, { x: 525, y: 510, r: 0 }], [22.15, { x: 525, y: 510 }], [22.65, { x: 60, y: 510 }], [25.55, { x: 60, y: 510 }], [25.95, { x: -560, y: 510, r: -6 }]]);
  const hpS = lintasan(t, [[22.2, { x: 1150, y: 510, r: 8 }], [22.7, { x: 545, y: 510, r: 0 }], [25.55, { x: 545, y: 510 }], [26.0, { x: 60, y: 510 }]]);
  const tumpuk = maju01(t, 19.75, 0.5, halus);
  const kanan = t > 25.6;
  const kunciTerbang = lintasan(t, [
    [KONFIRMASI + 0.12, { x: 150, y: 1190, s: 0.4, r: -90 }], [28.6, { x: 640, y: letakKanan(0).y + 34, s: 1, r: 0 }, 160],
    ...BUKA.flatMap((d, i) => [[d + 0.02, { x: 650, y: letakKanan(i).y + 42, r: 0 }], [d + 0.17, { x: 650, y: letakKanan(i).y + 42, r: 0 }]] as [number, Pose][]),
    [30.5, { x: 1150, y: 1250, r: 40 }, 80],
  ]);
  const putar = BUKA.reduce((a, d) => a + (t > d && t < d + 0.17 ? Math.sin(((t - d) / 0.17) * Math.PI) : 0), 0);
  return (
    <div style={{ position: "absolute", inset: 0, transform: `translateX(${-1300 * pergi}px)` }}>
      <MejaRendah y={MEJA_Y} />
      {/* Butik Aisyah dan lima tagihannya merapat */}
      {t < 22.7 ? (
        <div style={{ position: "absolute", inset: 0, transform: `translateX(${-700 * maju01(t, 22.1, 0.4, cepat)}px)` }}>
          <Benda z={1} p={{ x: 150, y: 520 + 700 * (1 - maju01(t, 16.95, 0.45)), s: 1.15 }} w={220} h={250}><Orang warnaKain="olive" baju="krem" badan={560} /></Benda>
          <div style={{ position: "absolute", inset: 0, zIndex: 2, clipPath: "inset(1300px 0 0 0)" }}><MejaRendah y={MEJA_Y} /></div>
          {TAGIHAN.map((_, i) => {
            const m = maju01(t, 17.2 + i * 0.09, 0.35);
            const y = 800 + i * 118 + (948 + i * 22 - (800 + i * 118)) * tumpuk;
            return <Benda key={i} z={3} p={{ x: 90 - 600 * (1 - m) + i * 8 * tumpuk, y, r: (1 - tumpuk) * [-3, 2, -2, 3, -1][i], s: 0.98 }} w={360} h={160}><Tagihan i={i} w={360} h={160} /></Benda>;
          })}
          {t > 20.9 ? <Benda z={5} p={{ x: 60, y: 1190, s: taruh(t, 21.1, 0.4) }} w={440} h={124}><Plakat w={440} h={124} ukuran={66} sorot>{rp(TOTAL)}</Plakat></Benda> : null}
        </div>
      ) : null}
      <Benda z={6} p={hpA} w={660} h={1360} asal="0 0"><div style={{ transform: `scale(${S_HP})`, transformOrigin: "0 0" }}><HpAisyah t={t} /></div></Benda>
      {t < 20 ? <Benda z={9} p={{ x: 525 + 330 * S_HP, y: 510 + 1080 * S_HP }} w={1} h={1}><TitikKlik t={t} klik={BAYAR} /></Benda> : null}
      {t > 22.2 ? <Benda z={6} p={hpS} w={660} h={1360} asal="0 0"><div style={{ transform: `scale(${S_HP})`, transformOrigin: "0 0" }}><HpSari t={t} /></div></Benda> : null}
      {t > KIRIM && t < TIBA + 0.08 ? <Benda z={8} p={lintasan(t, [[KIRIM, { x: 64, y: 1080, s: 0.7 }], [TIBA, { x: 550, y: 860, s: 0.72 }, 90]])} w={400} h={210}><Bukti /></Benda> : null}
      {t > 22.5 && t < 26 ? ([["1 transfer", 23.15, 60], ["1 bukti", 24.15, 545]] as const).map(([teks, d, x]) => <Benda key={teks} z={9} p={{ x: x + 4 - 1100 * maju01(t, 25.5, 0.35, cepat), y: 1376, s: taruh(t, d, 0.35) }} w={400} h={110}><Plakat w={400} h={110} ukuran={60} sorot={x > 100}>{teks}</Plakat></Benda>) : null}
      {/* lima gembok menunggu kuncinya */}
      {kanan ? TAGIHAN.map((_, i) => {
        const q = letakKanan(i);
        const m = maju01(t, 25.75 + i * 0.08, 0.38);
        const u = t - BUKA[i] - 0.2;
        const x = q.x + 700 * (1 - m);
        return (
          <div key={i}>
            <Benda z={3} p={{ x, y: q.y }} w={450} h={150}><Tagihan i={i} w={450} h={150} /></Benda>
            <Benda z={u > 0 ? 10 : 4} p={{ x: x + 346 + Math.max(0, u) * 190, y: q.y + 8 - Math.max(0, u) * 520 + 2300 * Math.max(0, u) ** 2, r: Math.max(0, u) * 420, o: u > 1.2 ? 0 : 1 }} w={100} h={132}><Gembok buka={maju01(t, BUKA[i] + 0.08, 0.14)} /></Benda>
            <Benda z={7} p={{ x: x + 296, y: q.y + 82 }} w={190} h={76}><Cap p={maju01(t, CAP[i], 0.16, cepat)} ukuran={42} miring={-7}>Lunas</Cap></Benda>
          </div>
        );
      }) : null}
      {t > KONFIRMASI - 0.6 && t < KONFIRMASI + 0.5 ? <Benda z={9} p={{ x: 60 + 330 * S_HP, y: 510 + 1035 * S_HP }} w={1} h={1}><TitikKlik t={t} klik={KONFIRMASI} /></Benda> : null}
      {t > KONFIRMASI + 0.12 && t < 30.5 ? <Benda z={9} p={{ ...kunciTerbang, r: kunciTerbang.r + 26 * putar }} w={220} h={90} asal="94% 50%"><Kunci emas /></Benda> : null}
    </div>
  );
};

// ───────────────────────── Ajakan ─────────────────────────

const Ajakan: React.FC<{ t: number }> = ({ t }) => {
  if (t < 31.3) return null;
  const m = maju01(t, 31.4, 0.45);
  return (
    <div style={{ position: "absolute", inset: 0, transform: `translateX(${1200 * (1 - m)}px)` }}>
      <SariPanggung t={t} p={{ x: 150, y: 640, s: 1.4 }} raut="senang" lirik={0.6} />
      <Benda z={0} p={{ x: 610, y: 720, s: 1.3 }} w={220} h={250}><Orang warnaKain="olive" baju="krem" badan={300} /></Benda>
      <div style={{ position: "absolute", inset: 0, zIndex: 1 }}><MejaRendah y={MEJA_Y} /></div>
      {TAGIHAN.map((_, i) => {
        const x = 60 + i * 183;
        return (
          <div key={i}>
            <Benda z={3 + i} p={{ x: x + 900 * (1 - maju01(t, 31.7 + i * 0.09, 0.35)), y: 1346, s: 0.59 }} w={285} h={225} asal="0 0">
              <Tagihan i={i} />
              <div style={{ position: "absolute", left: 28, top: 138 }}><Cap p={1} ukuran={50} miring={-6}>Lunas</Cap></div>
            </Benda>
          </div>
        );
      })}
      <Benda z={9} p={{ x: 470, y: 1100, s: 0.95 * taruh(t, 32.4, 0.4) }} w={190} h={220} asal="50% 100%"><CangkirTeh t={t} /></Benda>
    </div>
  );
};

const Panggung: React.FC<{ t: number }> = ({ t }) => {
  const mundur = maju01(t, 34.4, 1.6, halus);
  const getar = sentakan(t, 1.0, 7) + sentakan(t, 2.05, 7) + sentakan(t, 21.3, 8) + CAP.reduce((a, d, i) => a + sentakan(t, d + 0.14, 9 + i * 3), 0);
  return (
    <AbsoluteFill style={{ transform: `translateY(${getar}px) scale(${1 - 0.04 * mundur})`, transformOrigin: "510px 1180px" }}>
      <Terkunci t={t} />
      <Caranya t={t} />
      <Ajakan t={t} />
    </AbsoluteFill>
  );
};

const EFEK: EfekSuara[] = [
  ["kertas", 0.6, 0.34], ["salah", 1.0, 0.22, 1.1], ["salah", 1.55, 0.22, 1.05], ["salah", 2.05, 0.24], ["sedot", 2.4, 0.18],
  ...DATANG.map((d, i) => ["kertas", d + 0.12, 0.28, 0.95 + i * 0.05] as EfekSuara), ...DATANG.map((d, i) => ["saklar", d + 0.6, 0.22, 0.9 + i * 0.04] as EfekSuara), ["bip", 6.4, 0.4], ["sedot", 9.1, 0.16],
  ["ketuk", 9.95, 0.28], ...COBA.map(([d]) => ["salah", d, 0.24, 1.05] as EfekSuara), ["ketuk", 11.55, 0.3, 1.2], ["ketuk", 11.95, 0.3, 1.25], ["ketuk", 13.65, 0.3, 1.3], ...CHAT.map((c, i) => ["bip", c.pada + 0.05, 0.38, 1 + i * 0.08] as EfekSuara), ["cap", 15.7, 0.3, 1.2], ["sedot", 16.25, 0.2],
  ["sedot", 16.5, 0.18], ["saklar", BAYAR, 0.46], ...TAGIHAN.map((_, i) => ["ketuk", BAYAR + 0.12 + i * 0.12, 0.24, 1.1 + i * 0.08] as EfekSuara), ["kertas", 19.8, 0.36], ["bip", 21.15, 0.42, 1.2],
  ["sedot", 22.2, 0.16], ["sedot", KIRIM, 0.3], ["bip", TIBA, 0.44, 1.1], ["ketuk", 23.2, 0.28], ["ketuk", 24.2, 0.3, 1.15], ["sedot", 25.6, 0.16], ...TAGIHAN.map((_, i) => ["kertas", 25.95 + i * 0.08, 0.2, 0.95 + i * 0.05] as EfekSuara),
  ["saklar", KONFIRMASI, 0.5], ["sedot", KONFIRMASI + 0.15, 0.28, 1.1], ...BUKA.map((d, i) => ["saklar", d + 0.08, 0.4, 1.1 + i * 0.07] as EfekSuara), ...CAP.map((d, i) => ["cap", d + 0.12, 0.5, 0.96 + i * 0.05] as EfekSuara), ["jatuh", 30.5, 0.3, 1.2],
  ["sedot", 31.1, 0.18], ...TAGIHAN.map((_, i) => ["kertas", 31.85 + i * 0.09, 0.22, 1 + i * 0.05] as EfekSuara), ["ketuk", 32.5, 0.28], ["ketuk", 34.6, 0.3],
];

export const SatuTransferTagihanMana: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  return (
    <Latar varian="navy">
      <Panggung t={t} />
      <Judul t={t} dari={-1} sampai={2.7} baris={["Satu transfer,", "buat tagihan mana?"]} stabilo="mana?" ukuran={88} />
      <Judul t={t} dari={2.95} sampai={5.6} baris={["Butik Aisyah", "punya 5 tagihan"]} ukuran={106} />
      <Judul t={t} dari={5.8} sampai={9.25} baris={["Transfer sekali,", "buat semuanya"]} stabilo="sekali," ukuran={106} />
      <Judul t={t} dari={9.55} sampai={12.75} baris={["Dijumlahkan", "satu-satu"]} ukuran={108} />
      <Judul t={t} dari={12.95} sampai={16.2} baris={["Tadi sudah", "sampai berapa?"]} stabilo="berapa?" ukuran={106} />
      <Judul t={t} dari={16.45} sampai={22.2} baris={["Di Kelolify, klik", "Bayar Semua"]} stabilo="Semua" ukuran={106} />
      <Judul t={t} dari={22.55} sampai={25.7} baris={["Transfer sekali,", "bukti juga sekali"]} ukuran={104} />
      <Judul t={t} dari={25.95} sampai={28.6} baris={["Cek uangnya,", "klik Konfirmasi"]} ukuran={106} />
      <Judul t={t} dari={28.75} sampai={31.1} baris={["Lima tagihan", "lunas bersamaan"]} stabilo="lunas" ukuran={104} />
      <Judul t={t} dari={31.5} sampai={A.akhir + 1} baris={["Satu transfer,", "banyak tagihan?"]} stabilo="banyak" ukuran={104} />
      <BarisAjakan t={t} pada={34.55} />
      <Audio src={staticFile("suara/konten/R31-satu-transfer-tagihan-mana-narasi-laras.mp3")} />
      <DaftarEfek daftar={EFEK} />
      <SisipOutro setelah={DURASI_ISI} />
    </Latar>
  );
};
