/**
 * R33 · Komisi admin bulan ini berapa? — naskah: `naskah/R33-komisi-admin-berapa.md`. Episode 33 serial "Sehari Jadi
 * Admin PO". Satu jam `t` (detik) mengikuti kata di narasi jadi. Kejutannya: kertas kalkulator membungkus pemilik toko
 * seperti mumi, lalu putus dan lepas begitu persen komisinya cukup diatur sekali.
 */
import { memo } from "react";
import { AbsoluteFill, Audio, random, staticFile, useCurrentFrame } from "remotion";
import { detik, FPS, gayaJudul, gayaSemiPadat, tintaPudar, warna } from "../brand";
import { durasiDenganOutro, Latar, LayarHP, SisipOutro } from "../komponen";
import { bahan, Benda, Cap, Hijab, Kalender, Kalkulator, kain, lintasan, maju01, type Pose, taruh } from "../komponen/analogi";
import { Centang, Koin, MejaRendah, Plakat } from "./reels/benda";
import { BarisAjakan, cepat, DaftarEfek, type EfekSuara, halus, Judul, KepalaToko, rp, SariPanggung, sentakan } from "./reels/bersama";

/** Akhir isi: narasi `R33-komisi-admin-berapa-narasi-laras.mp3` selesai di 40,6 dtk. */
const A = { akhir: 41.15 } as const;
const DURASI_ISI = detik(A.akhir);
export const DURASI_KOMISI_ADMIN = durasiDenganOutro(DURASI_ISI);

// ───────────────────────── Data (fiktif) ─────────────────────────

const PERSEN = 2;
const komisi = (n: number) => (n * PERSEN) / 100;
const ADMIN = [
  { nama: "Sari", jual: 24000000, pelanggan: "Butik Aisyah", tagihan: 1200000, kain: "dusty" },
  { nama: "Rani", jual: 18000000, pelanggan: "Rumah Sekar", tagihan: 900000, kain: "olive" },
] as const;
const angka = (n: number) => Math.round(n).toLocaleString("id-ID");
const MEJA_Y = 1300;
const RANI = { kerudung: "sage", atasan: "mocca" } as const;
const PEMILIK = { kerudung: "krem", atasan: "maroon" } as const;
const DERET = [450000, 275000, 1200000, 325000, 900000, 180000, 640000, 270000, 510000, 385000];

// ───────────────────────── Benda ─────────────────────────

/** Kertas kalkulator tegak selebar 250 dengan deret angka; `h` = panjang yang sudah keluar. */
const Kertas = memo<{ h: number; geser: number }>(({ h, geser }) => (
  <div style={{ position: "relative", width: 250, height: h, overflow: "hidden", backgroundColor: warna.kertas, boxShadow: "0 16px 26px -12px rgba(8,6,40,0.7)" }}>
    {Array.from({ length: Math.ceil(h / 58) + 2 }, (_, i) => {
      const y = h - 58 * (i + 1) + (geser % 58);
      const n = DERET[(i + Math.floor(geser / 58)) % DERET.length];
      return <div key={i} style={{ ...gayaSemiPadat, fontWeight: 700, position: "absolute", right: 18, top: y, fontSize: 37, whiteSpace: "nowrap", lineHeight: "58px", color: warna.tinta, fontVariantNumeric: "tabular-nums" }}>{angka(n)} +</div>;
    })}
  </div>
));
Kertas.displayName = "Kertas";

/** Lilitan kertas di badan orang (koordinat sama dengan `Sari`, 260 × 340). Celah di y 90–121 untuk mata. */
const LILITAN = [
  { y: 300, x: -14, w: 292, r: 3 }, { y: 262, x: -10, w: 284, r: -5 }, { y: 218, x: 8, w: 248, r: 4 }, { y: 184, x: 26, w: 208, r: -4 },
  { y: 152, x: 36, w: 190, r: 5 }, { y: 121, x: 38, w: 184, r: -2 }, { y: 52, x: 38, w: 184, r: 3 }, { y: 20, x: 50, w: 160, r: -6 }, { y: -8, x: 72, w: 116, r: 5 },
] as const;
const Lilitan: React.FC<{ t: number; mulai: readonly number[]; lepas: number }> = ({ t, mulai, lepas }) => (
  <div style={{ position: "relative", width: 260, height: 340 }}>
    {LILITAN.map((l, i) => {
      const p = maju01(t, mulai[i], 0.26, (n) => n);
      if (p <= 0) return null;
      const u = Math.max(0, t - lepas - i * 0.018);
      const arah = i % 2 ? 1 : -1;
      return (
        <div key={i} style={{ position: "absolute", left: l.x, top: l.y, width: l.w * p, height: 42, overflow: "hidden", borderRadius: 3, backgroundColor: i % 2 ? "#F4F4F8" : warna.kertas, borderBottom: `3px solid ${warna.mailerTua}`, boxSizing: "border-box", transform: `translate(${arah * 760 * u}px, ${-420 * u + 1300 * u * u}px) rotate(${l.r + arah * 520 * u}deg)`, opacity: u > 1.3 ? 0 : 1 }}>
          <div style={{ ...gayaSemiPadat, fontWeight: 700, position: "absolute", left: 10, top: 0, fontSize: 27, lineHeight: "39px", whiteSpace: "nowrap", color: tintaPudar(0.8) }}>{angka(DERET[i])} + {angka(DERET[(i + 3) % 10])} + {angka(DERET[(i + 6) % 10])}</div>
        </div>
      );
    })}
  </div>
);

/** Selembar tagihan untuk ditumpuk, 300 × 180. */
const Tumpuk = memo<{ n: number }>(({ n }) => (
  <div style={{ width: 300, height: 180, boxSizing: "border-box", padding: "18px 24px", borderRadius: 4, backgroundColor: warna.kertas, boxShadow: "0 12px 22px -10px rgba(8,6,40,0.75)" }}>
    <div style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 32, color: tintaPudar(0.7) }}>Tagihan</div>
    <div style={{ ...gayaJudul, fontSize: 48, lineHeight: 1.3, whiteSpace: "nowrap", color: warna.navy }}>{angka(n)}</div>
    <div style={{ height: 10, width: 170, borderRadius: 5, marginTop: 12, backgroundColor: warna.mailerTua }} />
  </div>
));
Tumpuk.displayName = "Tumpuk";

/** Amplop komisi, 330 × 210. `isi` = angka di mukanya. */
const Amplop: React.FC<{ nama: string; isi?: string }> = ({ nama, isi }) => (
  <div style={{ position: "relative", width: 330, height: 210 }}>
    <svg width="330" height="210" viewBox="0 0 330 210" style={{ position: "absolute", inset: 0, overflow: "visible" }} aria-hidden>
      <ellipse cx="165" cy="208" rx="166" ry="11" fill="rgba(8,6,40,0.45)" />
      <rect x="0" y="0" width="330" height="206" rx="10" fill={bahan.kardusTerang} />
      <path d="M0 10 L165 88 L330 10 L330 0 Q330 0 320 0 L10 0 Q0 0 0 10 Z" fill={bahan.kardus} />
    </svg>
    <div style={{ position: "absolute", left: 0, right: 0, top: isi ? 74 : 92, textAlign: "center" }}>
      <div style={{ ...gayaJudul, fontSize: isi ? 48 : 68, lineHeight: 1.15, color: warna.tinta }}>{nama}</div>
      {isi ? <div style={{ ...gayaJudul, fontSize: 50, lineHeight: 1.2, whiteSpace: "nowrap", color: warna.navy }}>{isi}</div> : null}
    </div>
  </div>
);

/** Badan tambahan di bawah setengah badan, supaya tidak ada celah di atas meja. */
const BadanBawah: React.FC<{ x: number; y: number; s: number; warnaBaju: string; gelap: string }> = ({ x, y, s, warnaBaju, gelap }) => (
  <div style={{ position: "absolute", left: x + 10 * s, top: y + 540 * s, width: 240 * s, height: Math.max(0, MEJA_Y + 10 - y - 540 * s), background: `linear-gradient(90deg, ${warnaBaju} 82%, ${gelap} 82%)` }} />
);

// ───────────────────────── Masalah: kertasnya makin panjang ─────────────────────────

const POSISI = { x: 344, y: 640, s: 1.3 } as const;
const LILIT = [10.9, 11.6, 12.3, 13.3, 14.2, 14.85, 15.3, 15.75, 16.15] as const;
const PUTUS = 17.75;
const TUMPUKAN = Array.from({ length: 12 }, (_, i) => 5.95 + i * 0.17);

const Masalah: React.FC<{ t: number }> = ({ t }) => {
  if (t > 19.3) return null;
  const keSamping = maju01(t, 18.3, 0.4, cepat);
  const kalPergi = maju01(t, 17.85, 0.4, cepat);
  const panjang = 90 + 620 * maju01(t, 0.35, 1.9, (n) => n) ;
  const geser = 58 * (t < 5.5 ? t * 1.5 : 8 + (t - 5.5) * (t < 10.8 ? 5 : 8));
    const jumlah = t < 0.35 ? 0 : t > 15.55 ? Math.floor(Math.max(0, t - 15.95) * 4) * 385000 : t < 5.9 ? 1925000 : 1925000 + Math.floor((t - 5.9) * 4) * 385000;
  const tarik = t > 11.4 && t < 14.6;
  const rebut = tarik ? (t < 13.2 ? 90 * Math.sin((t - 11.4) * 7) : 14 * Math.sin(t * 20)) : 0;
  const kartu = maju01(t, 11.1, 0.3) - maju01(t, 14.45, 0.3, cepat);
  const s = POSISI.s;
  const maju = t < 2.5 ? 0 : maju01(t, 2.5, 0.4, halus);
  const goyang = t > 15.8 && t < PUTUS ? Math.sin(t * 26) * 5 * maju01(t, 15.8, 1.6) : 0;
  const tepi = maju01(t, PUTUS, 0.35, cepat);
  return (
    <div style={{ position: "absolute", inset: 0 }}>
      {/* Sari dan Rani menunggu di kiri dan kanan */}
      <SariPanggung t={t} p={{ x: 28 - 420 * tepi + (rebut < 0 ? rebut * 0.15 : 0), y: 700, s: 1.08 }} raut={t < 5.5 ? "biasa" : t < 11.4 ? "lelah" : "kaget"} lirik={1} />
      <SariPanggung t={t + 1} p={{ x: 712 + 420 * tepi + (rebut > 0 ? rebut * 0.15 : 0), y: 700, s: 1.08 }} raut={t < 5.5 ? "biasa" : t < 11.4 ? "lelah" : "kaget"} lirik={-1} {...RANI} />
      {/* kalender di dinding */}
      {t > 2.4 && t < 11 ? <Benda p={{ x: 760, y: 470 - 40 * (1 - maju01(t, 2.55, 0.35)), s: 1.0 * taruh(t, 2.55, 0.35) * (1 - maju01(t, 10.6, 0.25, cepat)) }} w={190} h={210}><Kalender kepala="DES" kini={{ hari: "30" }} berikut={{ hari: "31" }} sobek={maju01(t, 3.05, 0.42)} /></Benda> : null}
      {/* pemilik toko */}
      <div style={{ position: "absolute", inset: 0, transform: `translateX(${goyang}px) translateY(${900 * keSamping}px)` }}>
        <SariPanggung t={0.4} p={{ x: POSISI.x, y: POSISI.y, s }} raut={t < 5.8 ? "biasa" : t < 13.2 ? "lelah" : t < PUTUS ? "kaget" : "senang"} lirik={t > 13 && t < 17 ? Math.sin(t * 8) : 0} lirikY={t < 11 ? 1.4 : 0} {...PEMILIK} />
        <Benda z={3} p={{ x: POSISI.x, y: POSISI.y + Math.sin(0.4 * 1.7) * 3, s }} w={260} h={340} asal="0 0"><Lilitan t={t} mulai={LILIT} lepas={PUTUS} /></Benda>
      </div>
      <div style={{ position: "absolute", inset: 0, zIndex: 2 }}><MejaRendah y={MEJA_Y} /></div>
      {/* tagihan menumpuk di dua sisi */}
      {TUMPUKAN.map((d, i) => {
        if (t < d) return null;
        const kiri = i % 2 === 0;
        const n = Math.floor(i / 2);
        const tuju: Pose = { x: (kiri ? 48 : 672) + (random(`x${i}`) - 0.5) * 30, y: 1168 - n * 27, r: (random(`r${i}`) - 0.5) * 9 };
        const p = lintasan(t, [[d, { x: kiri ? -420 : 1180, y: 980, r: kiri ? -30 : 30 }], [d + 0.3, tuju, 60]]);
        return <Benda key={i} z={4} p={{ ...p, x: p.x + (kiri ? -700 : 700) * tepi }} w={300} h={180}><Tumpuk n={DERET[i % 10]} /></Benda>;
      })}
      {/* kalkulator dan kertasnya */}
      <div style={{ position: "absolute", inset: 0, zIndex: 5, transform: `translateY(${900 * kalPergi}px)` }}>
        <Benda p={{ x: 388, y: 1290 - 20 * maju }} w={250} h={710}><Kertas h={panjang} geser={geser} /></Benda>
        <Benda p={{ x: 283, y: 1090 }} w={460} h={230}><Kalkulator layar={angka(jumlah)} tekan={t > 0.3 && t < 17.4 && Math.sin(t * 5) > -0.75 ? Math.floor(t * 9) % 10 : -1} /></Benda>
      </div>
      {/* satu tagihan diperebutkan */}
      {kartu > 0 ? (
        <Benda z={7} p={{ x: 312 + rebut, y: 1330 + 500 * (1 - kartu), r: rebut * 0.05 }} w={400} h={160}>
          <div style={{ width: 400, height: 160, boxSizing: "border-box", borderRadius: 6, padding: "16px 26px", backgroundColor: warna.kertas, boxShadow: "0 24px 40px -16px rgba(8,6,40,0.9)" }}>
            <div style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 40, color: warna.tinta }}>Butik Aisyah</div>
            <div style={{ ...gayaJudul, fontSize: 56, lineHeight: 1.3, color: warna.navy }}>{rp(ADMIN[0].tagihan)}</div>
          </div>
        </Benda>
      ) : null}
      {([["Sari?", 11.65, 60], ["Rani?", 12.3, 730]] as const).map(([teks, d, x], i) => <Benda key={teks} z={8} p={{ x, y: 560, s: taruh(t, d, 0.3) * (1 - maju01(t, 13.1, 0.2, cepat)), r: i ? 5 : -5 }} w={230} h={104}><Plakat w={230} h={104} ukuran={64}>{teks}</Plakat></Benda>)}
      {t > 13.3 ? <Benda z={8} p={{ x: 640, y: 545, s: taruh(t, 13.45, 0.3) * (1 - maju01(t, 15.2, 0.2, cepat)), r: 5 }} w={330} h={104}><Plakat w={330} h={104} ukuran={48} merah>Sudah lunas?</Plakat></Benda> : null}
    </div>
  );
};

// ───────────────────────── Caranya: 2%, admin tiap pelanggan, lalu tercatat ─────────────────────────

const LABEL = [22.1, 22.75] as const;
const LUNAS = [24.45, 24.75] as const;
const ADA = [25.7, 26.0] as const;
const KOIN = [27.1, 27.6] as const;

const Caranya: React.FC<{ t: number }> = ({ t }) => {
  if (t < 18.1 || t > 29.6) return null;
  const pergi = maju01(t, 28.9, 0.4, cepat);
  const papan = lintasan(t, [[18.35, { x: 1150, y: 510, r: 8 }], [18.85, { x: 60, y: 510, r: 0 }], [23.3, { x: 60, y: 510 }], [23.65, { x: -1000, y: 510, r: -5 }]]);
  const dua = taruh(t, 19.85, 0.35);
  return (
    <div style={{ position: "absolute", inset: 0, transform: `translateX(${-1300 * pergi}px)` }}>
      {t < 21.4 ? <SariPanggung t={t} p={{ x: 344, y: 860 + 600 * (1 - maju01(t, 18.7, 0.4)) + 600 * maju01(t, 20.95, 0.35, cepat), s: 1.3 }} raut="senang" lirikY={-1.3} {...PEMILIK} /> : null}
      <MejaRendah y={MEJA_Y} />
      {t < 23.7 ? (
        <Benda p={papan} w={900} h={300}>
          <div style={{ width: 900, height: 300, borderRadius: 18, overflow: "hidden", backgroundColor: warna.kertas, boxShadow: "0 30px 54px -18px rgba(8,6,40,0.9)" }}>
            <div style={{ ...gayaJudul, height: 96, display: "flex", alignItems: "center", padding: "0 38px", fontSize: 52, color: warna.kertas, backgroundColor: warna.navy }}>Setelan Komisi</div>
            <div style={{ height: 204, display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 48px" }}>
              <div style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 50, lineHeight: 1.25, color: warna.tinta }}>Komisi dari<br />Total Tagihan</div>
              <div style={{ position: "relative", width: 290, height: 156 }}>
                <div style={{ position: "absolute", inset: 0, borderRadius: 14, boxSizing: "border-box", border: `6px dashed ${warna.mailerTua}`, opacity: dua > 0.9 ? 0 : 1 }} />
                <div style={{ ...gayaJudul, position: "absolute", inset: 0, borderRadius: 14, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 128, color: warna.navy, backgroundColor: warna.navyLembut, transform: `scale(${dua})` }}>{PERSEN}%</div>
              </div>
            </div>
          </div>
        </Benda>
      ) : null}
      {ADMIN.map((a, i) => {
        const x = 60 + i * 465;
        const masuk = maju01(t, 21.2 + i * 0.12, 0.38);
        const naik = maju01(t, 23.4, 0.45, halus);
        const y = 880 - 370 * naik;
        const jadi = maju01(t, 23.75 + i * 0.1, 0.3);
        const label = taruh(t, LABEL[i], 0.32);
        const rak = maju01(t, 24.95 + i * 0.1, 0.35);
        const barang = lintasan(t, [[ADA[i] - 0.4, { x: x + (i ? 700 : -600), y: 900 }], [ADA[i], { x: x + 142, y: 952, s: 1.05 }, 80]]);
        const amplop = maju01(t, 23.55 + i * 0.1, 0.4);
        const plus = taruh(t, KOIN[i] + 0.45, 0.3);
        return (
          <div key={a.nama}>
            <Benda z={3} p={{ x: x + (i ? 700 : -700) * (1 - masuk), y }} w={435} h={330}>
              <div style={{ width: 435, height: 226 + 176 * jadi, boxSizing: "border-box", borderRadius: 14, padding: "24px 28px", backgroundColor: warna.kertas, boxShadow: "0 26px 44px -18px rgba(8,6,40,0.85)", color: warna.tinta, overflow: "hidden" }}>
                <div style={{ ...gayaJudul, fontSize: 56, lineHeight: 1.15, whiteSpace: "nowrap" }}>{a.pelanggan}</div>
                <div style={{ height: 92, marginTop: 20, borderRadius: 12, position: "relative" }}>
                  {label < 0.9 ? <div style={{ position: "absolute", inset: 0, borderRadius: 12, border: `5px dashed ${warna.mailerTua}`, boxSizing: "border-box" }} /> : null}
                  <div style={{ ...gayaSemiPadat, fontWeight: 700, position: "absolute", inset: 0, borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 50, backgroundColor: warna.navyTerang, color: warna.kertas, transform: `scale(${label}) rotate(${-10 * (1 - label)}deg)` }}>Admin: {a.nama}</div>
                </div>
                <div style={{ ...gayaJudul, marginTop: 20, fontSize: 60, lineHeight: 1.3, color: warna.navy, opacity: jadi }}>{rp(a.tagihan)}</div>
              </div>
            </Benda>
            {/* rak: barangnya sudah datang */}
            {rak > 0 ? (
              <Benda z={2} p={{ x: x + (i ? 700 : -700) * (1 - rak), y: 930 }} w={435} h={164}>
                <div style={{ position: "relative", width: 435, height: 164, borderRadius: 10, backgroundColor: "#0B0834", border: `10px solid ${bahan.logam}`, boxSizing: "border-box" }} />
              </Benda>
            ) : null}
            {t > ADA[i] - 0.4 ? <Benda z={3} p={barang} w={150} h={118}><Hijab warnaKain={a.kain} /></Benda> : null}
            <Benda z={5} p={{ x: x + 330, y: 972, s: taruh(t, ADA[i] + 0.05, 0.3) }} w={80} h={80}><Centang s={80} /></Benda>
            <Benda z={6} p={{ x: x + 196, y: 812 }} w={240} h={100}><Cap p={maju01(t, LUNAS[i] - 0.14, 0.17, cepat)} ukuran={66} miring={-8}>Lunas</Cap></Benda>
            {/* amplop admin */}
            {amplop > 0 ? <Benda z={4} p={{ x: x + 52, y: 1120 + 500 * (1 - amplop) }} w={330} h={210}><Amplop nama={a.nama} /></Benda> : null}
            {t > KOIN[i] && t < KOIN[i] + 0.52 ? <Benda z={3} p={lintasan(t, [[KOIN[i], { x: x + 170, y: 960, s: 1 }], [KOIN[i] + 0.5, { x: x + 170, y: 1130, s: 1 }, 70]])} w={90} h={90}><Koin s={96} /></Benda> : null}
            <Benda z={7} p={{ x: x + 62, y: 1350, s: plus }} w={310} h={104}><Plakat w={310} h={104} ukuran={54} sorot={i === 0}>+{rp(komisi(a.tagihan))}</Plakat></Benda>
          </div>
        );
      })}
    </div>
  );
};

// ───────────────────────── Hasil: laporan Komisi Admin dan dua amplop ─────────────────────────

const S_HP = 0.62;
const BAGIAN = [32.5, 33.4] as const;

const Hasil: React.FC<{ t: number }> = ({ t }) => {
  if (t < 29 || t > 35.6) return null;
  const pergi = maju01(t, 34.95, 0.4, cepat);
  const m = maju01(t, 29.3, 0.45);
  return (
    <div style={{ position: "absolute", inset: 0, transform: `translateX(${1300 * (1 - m) - 1300 * pergi}px)` }}>
      <SariPanggung t={t} p={{ x: 10, y: 640, s: 1.05 }} raut={t > BAGIAN[0] ? "senang" : "biasa"} lirik={1} />
      <BadanBawah x={10} y={640} s={1.05} warnaBaju={warna.navyTerang} gelap="#574FCB" />
      <BadanBawah x={748} y={640} s={1.05} warnaBaju={kain.mocca.utama} gelap={kain.mocca.gelap} />
      <SariPanggung t={t + 1} p={{ x: 748, y: 640, s: 1.05 }} raut={t > BAGIAN[1] ? "senang" : "biasa"} lirik={-1} {...RANI} />
      <MejaRendah y={MEJA_Y} />
      <Benda z={3} p={{ x: 305, y: 500 }} w={660} h={1360} asal="0 0">
        <div style={{ transform: `scale(${S_HP})`, transformOrigin: "0 0" }}>
          <LayarHP jam="17.02" latarLayar={warna.mailer}>
            <KepalaToko judul="Komisi Admin" />
            <div style={{ padding: "26px 26px 0", color: warna.tinta }}>
              <div style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 42, margin: "4px 6px 22px" }}>1–31 Desember</div>
              {ADMIN.map((a, i) => {
                const p = maju01(t, 29.8 + i * 0.2, 0.35);
                const aktif = t > BAGIAN[i] && (i === 1 || t < BAGIAN[1]);
                return (
                  <div key={a.nama} style={{ borderRadius: 18, backgroundColor: warna.kertas, padding: "26px 30px 30px", marginBottom: 26, opacity: p, transform: `translateY(${60 * (1 - p)}px)`, border: `8px solid ${aktif ? warna.navy : warna.kertas}` }}>
                    <div style={{ ...gayaJudul, fontSize: 60, lineHeight: 1.15 }}>{a.nama}</div>
                    <div style={{ ...gayaSemiPadat, fontSize: 40, marginTop: 14, color: tintaPudar(0.75) }}>Total Tagihan</div>
                    <div style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 50 }}>{rp(a.jual)}</div>
                    <div style={{ ...gayaSemiPadat, fontSize: 40, marginTop: 14, color: tintaPudar(0.75) }}>Komisi {PERSEN}%</div>
                    <div style={{ ...gayaJudul, fontSize: 88, lineHeight: 1.2, whiteSpace: "nowrap", color: warna.navy, fontVariantNumeric: "tabular-nums" }}>{rp(komisi(a.jual) * maju01(t, 31.2 + i * 0.25, 0.7, halus))}</div>
                  </div>
                );
              })}
            </div>
          </LayarHP>
        </div>
      </Benda>
      {ADMIN.map((a, i) => {
        const p = lintasan(t, [[BAGIAN[i] - 0.1, { x: 345, y: 1000, s: 0.3 }], [BAGIAN[i] + 0.35, { x: i ? 648 : 42, y: 1190, s: 1, r: i ? 3 : -3 }, 160]]);
        return t > BAGIAN[i] - 0.1 ? <Benda key={a.nama} z={5} p={p} w={330} h={210}><Amplop nama={a.nama} isi={rp(komisi(a.jual))} /></Benda> : null;
      })}
    </div>
  );
};

// ───────────────────────── Ajakan ─────────────────────────

const Ajakan: React.FC<{ t: number }> = ({ t }) => {
  if (t < 35) return null;
  const m = maju01(t, 35.25, 0.45);
  const simpan = maju01(t, 37.85, 0.6, halus);
  const bagi = maju01(t, 38.2, 0.4);
  return (
    <div style={{ position: "absolute", inset: 0, transform: `translateX(${1200 * (1 - m)}px)` }}>
      <SariPanggung t={t} p={{ x: 20, y: 720, s: 1.12 }} raut="senang" lirik={bagi > 0.5 ? 0 : 1} />
      <SariPanggung t={t + 1} p={{ x: 714, y: 720, s: 1.12 }} raut="senang" lirik={bagi > 0.5 ? 0 : -1} {...RANI} />
      <SariPanggung t={t + 0.6} p={{ x: 344, y: 640, s: 1.3 }} raut="senang" {...PEMILIK} />
      <Benda p={{ x: 283, y: 1090 + 420 * simpan }} w={460} h={230}><Kalkulator layar="0" /></Benda>
      <MejaRendah y={MEJA_Y} />
      {ADMIN.map((a, i) => <Benda key={a.nama} z={4} p={{ x: (i ? 700 : 20) - 12, y: 1130 - 26 * Math.sin(bagi * Math.PI), s: 0.88 * taruh(t, 35.6 + i * 0.15, 0.35), r: i ? 4 : -4 }} w={330} h={210}><Amplop nama={a.nama} isi={rp(komisi(a.jual))} /></Benda>)}
    </div>
  );
};

const Panggung: React.FC<{ t: number }> = ({ t }) => {
  const mundur = maju01(t, 38.7, 1.6, halus);
  const getar = sentakan(t, 14.0, 8) + sentakan(t, PUTUS, 28) + sentakan(t, 20.05, 12) + LUNAS.reduce((a, d) => a + sentakan(t, d, 14), 0) + BAGIAN.reduce((a, d) => a + sentakan(t, d + 0.35, 10), 0);
  return (
    <AbsoluteFill style={{ transform: `translateY(${getar}px) scale(${1 - 0.04 * mundur})`, transformOrigin: "510px 1180px" }}>
      <Masalah t={t} />
      <Caranya t={t} />
      <Hasil t={t} />
      <Ajakan t={t} />
    </AbsoluteFill>
  );
};

const EFEK: EfekSuara[] = [
  ...Array.from({ length: 6 }, (_, i) => ["ketuk", 0.35 + i * 0.3, 0.26, 1.2 + (i % 3) * 0.1] as EfekSuara), ["kertas", 0.6, 0.26], ["kertas", 1.4, 0.26, 1.1], ["kertas", 3.1, 0.42],
  ...TUMPUKAN.map((d, i) => ["kertas", d + 0.18, 0.26, 0.9 + (i % 4) * 0.07] as EfekSuara), ...Array.from({ length: 7 }, (_, i) => ["ketuk", 8.7 + i * 0.22, 0.24, 1.2 + (i % 3) * 0.1] as EfekSuara),
  ...LILIT.map((d, i) => ["kertas", d, 0.34, 1 + i * 0.05] as EfekSuara), ["bip", 11.7, 0.3, 0.9], ["bip", 12.35, 0.3, 1], ["salah", 13.45, 0.28], ["salah", 15.55, 0.3, 0.9],
  ["cap", PUTUS, 0.6, 0.85], ["kertas", PUTUS, 0.6, 1.2], ["sedot", PUTUS + 0.05, 0.4], ["sedot", 18.4, 0.18], ["jatuh", 19.98, 0.44, 1.1], ["bip", 20.05, 0.3, 1.2], ["kertas", 21.35, 0.28], ["kertas", 21.5, 0.28, 1.1], ...LABEL.map((d, i) => ["ketuk", d + 0.12, 0.42, 1 + i * 0.12] as EfekSuara),
  ["sedot", 23.35, 0.16], ...LUNAS.map((d, i) => ["cap", d, 0.55, 1 + i * 0.06] as EfekSuara), ...ADA.flatMap((d, i) => [["jatuh", d - 0.04, 0.34, 1.2 + i * 0.1], ["bip", d + 0.12, 0.28, 1.1 + i * 0.1]] as EfekSuara[]), ...KOIN.flatMap((d, i) => [["sedot", d, 0.2, 1.2], ["ketuk", d + 0.46, 0.44, 1.4 + i * 0.1]] as EfekSuara[]),
  ["sedot", 28.9, 0.18], ["ketuk", 29.9, 0.26], ["ketuk", 30.1, 0.26, 1.1], ["bip", 32.05, 0.32, 1.2], ...BAGIAN.flatMap((d, i) => [["sedot", d, 0.2], ["jatuh", d + 0.3, 0.36, 1.2 + i * 0.08]] as EfekSuara[]),
  ["sedot", 34.95, 0.18], ["ketuk", 35.7, 0.26], ["ketuk", 35.85, 0.26, 1.1], ["sedot", 37.9, 0.24, 0.9], ["saklar", 38.4, 0.36], ["ketuk", 38.85, 0.28],
];

export const KomisiAdminBerapa: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  return (
    <Latar varian="navy">
      <Panggung t={t} />
      <Judul t={t} dari={-1} sampai={2.4} baris={["Komisi admin", "bulan ini berapa?"]} stabilo="berapa?" ukuran={102} />
      <Judul t={t} dari={2.65} sampai={5.7} baris={["Akhir bulan"]} ukuran={108} />
      <Judul t={t} dari={5.9} sampai={10.65} baris={["Dijumlahkan", "di kalkulator"]} ukuran={106} />
      <Judul t={t} dari={10.85} sampai={13.15} baris={["Ini pelanggan", "siapa?"]} stabilo="siapa?" ukuran={106} />
      <Judul t={t} dari={13.3} sampai={14.55} baris={["Yang ini", "sudah lunas?"]} ukuran={106} />
      <Judul t={t} dari={14.7} sampai={17.45} baris={["Hitung lagi", "dari awal"]} stabilo="awal" ukuran={108} />
      <Judul t={t} dari={17.7} sampai={21.0} baris={["Di Kelolify, cukup", "diatur sekali"]} stabilo="sekali" ukuran={98} />
      <Judul t={t} dari={21.25} sampai={23.65} baris={["Tiap pelanggan", "ada adminnya"]} ukuran={104} />
      <Judul t={t} dari={23.9} sampai={26.2} baris={["Sudah lunas,", "barang sudah ada"]} ukuran={104} />
      <Judul t={t} dari={26.35} sampai={29.1} baris={["Komisinya", "langsung tercatat"]} ukuran={104} />
      <Judul t={t} dari={29.4} sampai={32.2} baris={["Buka laporan", "Komisi Admin"]} ukuran={106} />
      <Judul t={t} dari={32.4} sampai={35.1} baris={["Semua bagian", "sudah dihitung"]} stabilo="dihitung" ukuran={104} />
      <Judul t={t} dari={35.4} sampai={A.akhir + 1} baris={["Komisi admin masih", "pakai kalkulator?"]} stabilo="kalkulator?" ukuran={94} />
      <BarisAjakan t={t} pada={38.8} />
      <Audio src={staticFile("suara/konten/R33-komisi-admin-berapa-narasi-laras.mp3")} />
      <DaftarEfek daftar={EFEK} />
      <SisipOutro setelah={DURASI_ISI} />
    </Latar>
  );
};
