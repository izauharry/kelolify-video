/**
 * R38 · Reseller minta diskon terus? — naskah: `naskah/R38-reseller-minta-diskon-terus.md`.
 * Episode 38 serial "Sehari Jadi Admin PO". Satu jam `t` (detik) mengikuti kata di narasi jadi. Kejutannya: tumpukan gamis
 * menyusun diri jadi tangga Diskon Grosir, lalu reseller menaikinya sendiri.
 */
import { AbsoluteFill, Audio, staticFile, useCurrentFrame } from "remotion";
import { detik, FPS, gayaBadan, gayaJudul, gayaSemiPadat, tintaPudar, warna } from "../brand";
import { durasiDenganOutro, Kertas, Latar, SisipOutro } from "../komponen";
import { bahan, Benda, lintasan, maju01, Orang, type Pose, taruh, type TitikLintasan, type WarnaKain } from "../komponen/analogi";
import { Gamis, Lipatan, MejaRendah, MERAH, Plakat } from "./reels/benda";
import { BarisAjakan, cepat, ChatBesar, DaftarEfek, type EfekSuara, halus, Judul, lurus, rp, SariPanggung, sentakan } from "./reels/bersama";

/** Akhir isi: narasi `R38-reseller-minta-diskon-terus-narasi-laras.mp3` selesai di 41,5 dtk. */
const A = { akhir: 42.0 } as const;
const DURASI_ISI = detik(A.akhir);
export const DURASI_MINTA_DISKON = durasiDenganOutro(DURASI_ISI);

// ───────────────────────── Data (fiktif) ─────────────────────────

const HARGA = 150000;
const PCS = 25;
const POTONG = 10000;
const DISKON = PCS * POTONG;
const TOTAL = PCS * HARGA - DISKON;
type Tokoh = { kerudung: WarnaKain; baju: WarnaKain };
const AISYAH: Tokoh = { kerudung: "sage", baju: "maroon" };
const NIA: Tokoh = { kerudung: "krem", baju: "olive" };
const SEKAR: Tokoh = { kerudung: "maroon", baju: "mocca" };

// ───────────────────────── Benda ─────────────────────────

/** Papan tawaran bergagang, 190 × 420. */
const Papan: React.FC<{ isi: string }> = ({ isi }) => (
  <div style={{ position: "relative", width: 190, height: 420 }}>
    <div style={{ position: "absolute", left: 86, top: 120, width: 18, height: 300, borderRadius: 6, backgroundColor: bahan.kardusGelap }} />
    <div style={{ ...gayaJudul, position: "absolute", left: 0, top: 0, width: 190, height: 160, borderRadius: 12, boxSizing: "border-box", border: `8px solid ${bahan.kardusTerang}`, backgroundColor: warna.kertas, display: "flex", alignItems: "center", justifyContent: "center", fontSize: isi.length > 5 ? 48 : 56, color: MERAH, whiteSpace: "nowrap" }}>{isi}</div>
  </div>
);

/** Label harga yang dicoret dan ditempel lagi; `n` = tempelan ke berapa. */
const HARGA_TAWAR = [150, 148, 147, 145, 146, 144, 142, 145, 140] as const;
const TEMPEL = [8.25, 8.95, 9.55, 10.15, 11.75, 12.35, 13.5, 14.1] as const;
const LabelTempel: React.FC<{ t: number; sampai?: number }> = ({ t, sampai = TEMPEL.length }) => (
  <div style={{ position: "relative", width: 400, height: 150 }}>
    {HARGA_TAWAR.slice(0, sampai + 1).map((h, i) => {
      const p = i ? maju01(t, TEMPEL[i - 1] - 0.16, 0.18, cepat) : 1;
      if (p <= 0) return null;
      const coret = i < TEMPEL.length ? maju01(t, TEMPEL[i] - 0.4, 0.16, lurus) : 0;
      return (
        <div key={i} style={{ position: "absolute", left: (i % 3) * 5 - 5 - i * 1.5, top: -i * 9, width: 400, height: 150, boxSizing: "border-box", borderRadius: 10, backgroundColor: i % 2 ? warna.kertas : "#F0F1F6", border: "2px solid #8D8FA8", boxShadow: "0 5px 8px rgba(8,6,40,0.35)", display: "flex", alignItems: "center", justifyContent: "center", ...gayaJudul, fontSize: 68, color: warna.navy, transform: `translate(${500 * (1 - p)}px, ${-120 * (1 - p)}px) rotate(${((i * 37) % 9) - 4 + 20 * (1 - p)}deg)` }}>
          {rp(h * 1000)}
          <div style={{ position: "absolute", left: 24, top: 70, width: 352 * coret, height: 12, borderRadius: 6, backgroundColor: MERAH, transform: "rotate(-5deg)", transformOrigin: "0 50%" }} />
        </div>
      );
    })}
  </div>
);

// ───────────────────────── Hook: tiga papan tawaran ─────────────────────────

const PAPAN = [["−3rb?", 420, AISYAH, 0.35], ["−5rb?", 597, NIA, 0.6], ["−10rb?", 774, SEKAR, 0.9]] as const;
const Hook: React.FC<{ t: number }> = ({ t }) => {
  if (t > 2.75) return null;
  const pergi = maju01(t, 2.2, 0.4, cepat);
  return (
    <div style={{ position: "absolute", inset: 0, transform: `translateX(${-1300 * pergi}px)` }}>
      <SariPanggung t={t} p={{ x: 46, y: 790, s: 1.42 }} raut={t > 0.95 ? "kaget" : "lelah"} lirik={1} lirikY={-0.5} />
      {PAPAN.map(([isi, x, o, d], i) => {
        const maju = Math.abs(Math.sin(Math.max(0, t - d) * 8)) * 46 * Math.exp(-0.9 * Math.max(0, t - d));
        return (
          <div key={isi}>
            <Benda z={2 + i} p={{ x: x - 4, y: 610 + (i % 2) * 185 - maju, r: 4 * Math.sin(t * 5 + i * 2) }} w={190} h={420} asal="50% 100%"><Papan isi={isi} /></Benda>
            <Benda z={5 + i} p={{ x: x - 10, y: 1040 - maju * 0.4, s: 0.9 }} w={220} h={250} asal="0 0"><Orang warnaKain={o.kerudung} baju={o.baju} badan={120} /></Benda>
          </div>
        );
      })}
      <div style={{ position: "absolute", inset: 0, zIndex: 10 }}><MejaRendah y={1300} /></div>
    </div>
  );
};

// ───────────────────────── Awal: ambil 25, bisa kurang berapa ─────────────────────────

const Tawar: React.FC<{ t: number }> = ({ t }) => {
  if (t < 2.2 || t > 8.1) return null;
  const m = maju01(t, 2.3, 0.42);
  const pergi = maju01(t, 7.5, 0.4, cepat);
  const n = Math.round(PCS * maju01(t, 2.95, 1.25, lurus));
  return (
    <div style={{ position: "absolute", inset: 0, transform: `translateX(${1300 * (1 - m) - 1300 * pergi}px)` }}>
      <Benda z={2} p={{ x: 500, y: 790 + 8 * Math.abs(Math.sin(t * 7)) * (t > 4.9 && t < 7 ? 1 : 0), s: 2.05 }} w={220} h={250} asal="0 0"><Orang warnaKain={AISYAH.kerudung} baju={AISYAH.baju} badan={80} /></Benda>
      <div style={{ position: "absolute", inset: 0, zIndex: 3 }}><MejaRendah y={1300} /></div>
      {n ? <Benda z={4} p={{ x: 80, y: 1300 - n * 22, r: 1.2 * Math.sin(t * 9) * (1 - maju01(t, 4.4, 0.6)) }} w={350} h={n * 22} asal="50% 100%"><Lipatan n={n} w={350} tebal={22} /></Benda> : null}
      <Benda z={5} p={{ x: 130, y: 1320, s: taruh(t, 3.6, 0.3) }} w={250} h={110}><Plakat w={250} h={110} ukuran={64}>{n} pcs</Plakat></Benda>
      {t > 5.0 ? <Benda z={6} p={{ x: 200 + 900 * (1 - maju01(t, 5.05, 0.35)), y: 510 }} w={760} h={180}><ChatBesar nama="Butik Aisyah" pesan="Bisa kurang berapa, Kak?" w={760} ukuran={56} /></Benda> : null}
    </div>
  );
};

// ───────────────────────── Masalah: label ditempel ulang setebal buku ─────────────────────────

const Tempelan: React.FC<{ t: number }> = ({ t }) => {
  if (t < 7.4 || t > 16.3) return null;
  const m = maju01(t, 7.6, 0.42);
  const pergi = maju01(t, 15.55, 0.4, cepat);
  const goyang = TEMPEL.reduce((n, d) => n + sentakan(t, d, 4), 0);
  return (
    <div style={{ position: "absolute", inset: 0, transform: `translateX(${1300 * (1 - m) - 1300 * pergi}px)` }}>
      <SariPanggung t={t} p={{ x: 590, y: 800, s: 1.4 }} raut="lelah" lirik={t > 11 ? 0 : -1} lirikY={t > 11 && t < 15 ? 0.9 : 0.1} tepuk={maju01(t, 14.2, 0.35)} miring={3 * Math.sin(t * 2.2)} />
      <MejaRendah y={1300} />
      <Benda z={3} p={{ x: 30, y: 530, r: goyang }} w={560} h={635} asal="50% 8%"><Gamis w={560} /></Benda>
      <Benda z={4} p={{ x: 110, y: 860, r: goyang * 1.4 }} w={400} h={150} asal="50% 0"><LabelTempel t={t} /></Benda>
      <Benda z={6} p={{ x: 60, y: 1230 + 260 * (1 - maju01(t, 11.3, 0.35)), s: maju01(t, 11.3, 0.1) }} w={600} h={112}><Plakat w={600} h={112} ukuran={56}>Nia: kurang berapa?</Plakat></Benda>
      <Benda z={7} p={{ x: 400, y: 1366, s: taruh(t, 13.5, 0.3) }} w={400} h={112}><Plakat w={400} h={112} ukuran={56}>Sekar: ???</Plakat></Benda>
    </div>
  );
};

// ───────────────────────── Kejutan: gamis menyusun jadi tangga ─────────────────────────

const DASAR = 1300;
const LAPIS = 40;
const ANAK = [{ x: 60, n: 3 }, { x: 365, n: 8 }, { x: 670, n: 14 }] as const;
const LEBAR_ANAK = 295;
const atas = (i: number) => DASAR - ANAK[i].n * LAPIS;
const SUSUN = 16.75;
const NYALA = [18.35, 19.55, 21.95] as const;
const Keping: React.FC<{ t: number }> = ({ t }) => (
  <>
    {ANAK.flatMap((a, k) => Array.from({ length: a.n }, (_, i) => {
      const urut = k * 3 + i;
      const p = maju01(t, SUSUN + urut * 0.055, 0.42, halus);
      if (p <= 0) return null;
      const awal = { x: 360 + (i % 3) * 20, y: 1260 - (urut % 14) * 20 };
      const akhir = { x: a.x, y: DASAR - (i + 1) * LAPIS };
      return <Benda key={`${k}${i}`} z={3} p={{ x: awal.x + (akhir.x - awal.x) * p, y: awal.y + (akhir.y - awal.y) * p - 420 * p * (1 - p), r: (k - 1 || 0.6) * 200 * Math.sin(p * Math.PI) * 0.5 }} w={LEBAR_ANAK} h={LAPIS}><Lipatan n={1} w={LEBAR_ANAK} tebal={LAPIS} warnaKain={i % 2 ? "dusty" : "maroon"} /></Benda>;
    }))}
  </>
);

/** Label anak tangga, 275 lebar. */
const LabelAnak: React.FC<{ judul: string; isi: string; sorot: boolean }> = ({ judul, isi, sorot }) => (
  <div style={{ width: 275, height: 142, borderRadius: 12, backgroundColor: sorot ? warna.stabilo : warna.kertas, boxShadow: "0 14px 22px -8px rgba(8,6,40,0.8)", textAlign: "center", color: warna.tinta, whiteSpace: "nowrap", boxSizing: "border-box", paddingTop: 14 }}>
    <div style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 42, lineHeight: 1.15 }}>{judul}</div>
    <div style={{ ...gayaJudul, fontSize: 45, lineHeight: 1.3 }}>{isi}</div>
  </div>
);

/** Loncat dari kiri ke anak tangga `tuju`; `geser` = letak di atas anak tangganya. */
const SO = 0.72;
const KAKI = 250 * SO + 10;
const naikTangga = (d: number, tuju: 1 | 2, geser: number): TitikLintasan[] => {
  const dx = 65;
  const t0: TitikLintasan[] = [[d, { x: -240, y: atas(0) - KAKI, s: SO }], [d + 0.5, { x: ANAK[0].x + dx, y: atas(0) - KAKI, s: SO }, 50], [d + 0.68, { x: ANAK[0].x + dx, y: atas(0) - KAKI, s: SO }], [d + 1.05, { x: ANAK[1].x + (tuju === 1 ? geser : dx), y: atas(1) - KAKI, s: SO }, 90]];
  return tuju === 1 ? t0 : [...t0, [d + 1.22, { x: ANAK[1].x + dx, y: atas(1) - KAKI, s: SO }], [d + 1.6, { x: ANAK[2].x + geser, y: atas(2) - KAKI, s: SO }, 90]];
};
const NAIK_A = 24.9;
const NAIK_N = 31.7;
const NAIK_S = 32.2;
const LANTAI: readonly { o: Tokoh; d: number; jalur: TitikLintasan[]; nama: string }[] = [
  { o: AISYAH, d: NAIK_A, nama: "Aisyah", jalur: [...naikTangga(NAIK_A, 2, 65), [31.9, { x: ANAK[2].x + 65, y: atas(2) - KAKI, s: SO }], [32.3, { x: ANAK[2].x + 138, y: atas(2) - KAKI, s: SO }]] },
  { o: NIA, d: NAIK_N, nama: "Nia", jalur: naikTangga(NAIK_N, 1, 65) },
  { o: SEKAR, d: NAIK_S, nama: "Sekar", jalur: naikTangga(NAIK_S, 2, -8) },
];

const Tangga: React.FC<{ t: number }> = ({ t }) => {
  if (t < 15.5) return null;
  const m = maju01(t, 15.7, 0.42);
  const kecil = maju01(t, 36.6, 0.55, halus);
  const sorot2 = t >= NYALA[1] && t < NYALA[2];
  const sorot3 = t >= NYALA[2];
  const naik = (d: number) => 1 + 0.1 * Math.sin(maju01(t, d, 0.35) * Math.PI);
  const dorong = maju01(t, 27.75, 0.45, halus) - maju01(t, 31.05, 0.4, halus);
  const redup = 0.5 * dorong;
  const teriak = maju01(t, 31.35, 0.45);
  const buang = lintasan(t, [[35.3, { x: -22, y: 1130, s: 0.62 }], [35.95, { x: -560, y: 900, s: 0.62, r: -200 }, 200]]);
  return (
    <div style={{ position: "absolute", inset: 0, transform: `translateX(${1300 * (1 - m)}px)` }}>
      {/* Sari di belakang meja dan anak tangga pertama */}
      {t > 31.3 ? <SariPanggung t={t} p={{ x: 50 + 10 * kecil, y: 800 + 560 * (1 - teriak) - 20 * kecil, s: 1.25 + 0.17 * kecil }} raut="senang" lirik={0.9} lirikY={-0.6} /> : null}
      <MejaRendah y={DASAR} />
      <div style={{ position: "absolute", inset: 0, transformOrigin: `970px ${DASAR}px`, transform: `scale(${1 - 0.4 * kecil})`, zIndex: 3 }}>
        {t < SUSUN + 2 ? <Benda z={2} p={{ x: 340, y: DASAR - 14 * 20, r: 3 * Math.sin(t * 30) * maju01(t, 16.3, 0.4) * (1 - maju01(t, SUSUN, 0.3)), o: t < SUSUN ? 1 : 0 }} w={340} h={280} asal="50% 100%"><Lipatan n={14} w={340} tebal={20} /></Benda> : null}
        <Keping t={t} />
        {/* papan tawaran jatuh begitu tangganya jadi */}
        {t < 19.6 ? PAPAN.map(([isi], i) => {
          const d = 17.9 + i * 0.12;
          const p = maju01(t, d, 1.1, cepat);
          const datang = maju01(t, 15.9 + i * 0.1, 0.35);
          return p < 1 ? <Benda key={isi} z={6} p={{ x: 120 + i * 300 + 40 * p * (i - 1), y: 560 + 800 * (1 - datang) + 1500 * p, r: (i - 1) * 10 + 110 * p * (i % 2 ? -1 : 1), s: 0.9 }} w={190} h={420}><Papan isi={isi} /></Benda> : null;
        }) : null}
        <Benda z={7} p={{ x: 70, y: 1318, s: taruh(t, NYALA[0], 0.3) }} w={275} h={142}><LabelAnak judul="1–11 pcs" isi="Harga biasa" sorot={false} /></Benda>
        <Benda z={7} p={{ x: 375, y: 1120, s: taruh(t, NYALA[1], 0.3) * naik(NYALA[1]) }} w={275} h={142}><LabelAnak judul="12 pcs" isi="−Rp5.000" sorot={sorot2} /></Benda>
        <Benda z={7} p={{ x: 680, y: 1120, s: taruh(t, NYALA[2], 0.3) * naik(NYALA[2]) }} w={275} h={142}><LabelAnak judul="25 pcs" isi="−Rp10.000" sorot={sorot3 && dorong < 0.5} /></Benda>
        <Benda z={7} p={{ x: 375, y: 1318, s: taruh(t, 21.1, 0.3) * (1 - kecil) }} w={580} h={96}><div style={{ ...gayaSemiPadat, width: 580, height: 96, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 48, color: warna.kertas }}>potongan per pcs</div></Benda>
        {LANTAI.map(({ o, d, jalur, nama }) => t > d ? <Benda key={nama} z={5} p={lintasan(t, jalur) as Pose} w={220} h={250} asal="0 0"><Orang warnaKain={o.kerudung} baju={o.baju} badan={12} /></Benda> : null)}
      </div>
      {redup > 0 ? <div style={{ position: "absolute", inset: "-600px -1400px", zIndex: 8, backgroundColor: warna.navyGelap, opacity: redup }} /> : null}
      {dorong > 0 ? <Benda z={9} p={{ x: 110, y: 800 + 1100 * (1 - dorong), r: 3 * (1 - dorong) }} w={800} h={660}><TagihanGrosir t={t} /></Benda> : null}
      {t > 31.5 && t < 36.1 ? <Benda z={10} p={{ ...buang, y: buang.y + 300 * (1 - teriak) }} w={400} h={150}><LabelTempel t={99} /></Benda> : null}
    </div>
  );
};

// ───────────────────────── Caranya: baris Diskon Grosir tercetak di tagihan ─────────────────────────

const TagihanGrosir: React.FC<{ t: number }> = ({ t }) => {
  const baris = maju01(t, 28.6, 0.35);
  const angka = maju01(t, 29.6, 0.7, lurus);
  const kiriKanan: React.CSSProperties = { display: "flex", justifyContent: "space-between", alignItems: "center", whiteSpace: "nowrap" };
  return (
    <Kertas style={{ width: 800, boxSizing: "border-box", padding: "30px 42px 30px", boxShadow: "0 40px 70px -20px rgba(8,6,40,0.9)" }}>
      <div style={{ ...kiriKanan, ...gayaJudul, fontSize: 54, color: warna.navy }}><span>Tagihan</span><span style={{ ...gayaSemiPadat, fontSize: 42, color: warna.tinta }}>Butik Aisyah</span></div>
      <div style={{ height: 5, backgroundColor: warna.tinta, margin: "16px 0 20px" }} />
      <div style={{ ...kiriKanan, ...gayaSemiPadat, fontWeight: 700, fontSize: 46 }}><span>Gamis Raya</span><span>{rp(PCS * HARGA)}</span></div>
      <div style={{ ...gayaBadan, fontSize: 38, color: tintaPudar(0.75) }}>{PCS} pcs × {rp(HARGA)}</div>
      <div style={{ height: 156, margin: "18px -18px 0", padding: "14px 18px", boxSizing: "border-box", borderRadius: 10, backgroundColor: warna.stabilo, transform: `scaleX(${baris})`, transformOrigin: "0 50%", overflow: "hidden" }}>
        <div style={{ ...kiriKanan, ...gayaJudul, fontSize: 52 }}><span>Diskon Grosir</span><span style={{ fontVariantNumeric: "tabular-nums" }}>{angka > 0 ? `−${rp(Math.round((DISKON * angka) / 1000) * 1000)}` : ""}</span></div>
        <div style={{ ...gayaSemiPadat, fontSize: 40, marginTop: 4 }}>{PCS} pcs × {rp(POTONG)}</div>
      </div>
      <div style={{ ...kiriKanan, ...gayaJudul, fontSize: 58, color: warna.navy, marginTop: 24 }}><span>Total</span><span style={{ fontVariantNumeric: "tabular-nums" }}>{rp(TOTAL + DISKON - Math.round((DISKON * angka) / 1000) * 1000)}</span></div>
    </Kertas>
  );
};

const Panggung: React.FC<{ t: number }> = ({ t }) => {
  const mundur = maju01(t, 39.5, 1.7, halus);
  const getar = PAPAN.reduce((n, [, , , d]) => n + sentakan(t, d + 0.2, 8), 0) + TEMPEL.reduce((n, d) => n + sentakan(t, d, 7), 0) + sentakan(t, 18.2, 24) + sentakan(t, 19.0, 14) + sentakan(t, NYALA[1], 8) + sentakan(t, NYALA[2], 10) + [0.5, 1.05, 1.6].reduce((n, d) => n + sentakan(t, NAIK_A + d, 8), 0) + sentakan(t, 30.3, 10);
  return (
    <AbsoluteFill style={{ transform: `translateY(${getar}px) scale(${1 - 0.04 * mundur})`, transformOrigin: "510px 1180px" }}>
      <Hook t={t} />
      <Tawar t={t} />
      <Tempelan t={t} />
      <Tangga t={t} />
    </AbsoluteFill>
  );
};

const lompatan = (d: number, n: number): EfekSuara[] => [0.5, 1.05, 1.6].slice(0, n).map((x, i) => ["ketuk", d + x, 0.4, 0.9 + i * 0.15]);
const EFEK: EfekSuara[] = [
  ...PAPAN.map(([, , , d], i) => ["ketuk", d + 0.1, 0.44, 0.9 + i * 0.12] as EfekSuara), ["sedot", 2.25, 0.18], ...Array.from({ length: 8 }, (_, i) => ["kertas", 2.95 + i * 0.16, 0.22, 1.2] as EfekSuara), ["bip", 5.1, 0.42], ["sedot", 7.5, 0.18],
  ...TEMPEL.map((d, i) => ["cap", d, 0.34, 1.2 + i * 0.04] as EfekSuara), ["salah", 11.3, 0.26], ["salah", 13.55, 0.26, 0.9], ["ketuk", 14.5, 0.3, 0.8], ["sedot", 15.6, 0.2],
  ["sedot", SUSUN, 0.6, 0.75], ...Array.from({ length: 12 }, (_, i) => ["ketuk", SUSUN + 0.35 + i * 0.095, 0.24, 0.8 + i * 0.06] as EfekSuara), ["jatuh", 18.2, 0.56], ["jatuh", 18.95, 0.36, 1.2],
  ["bip", NYALA[1], 0.44, 1], ["bip", NYALA[2], 0.46, 1.25], ...lompatan(NAIK_A, 3), ["kertas", 27.85, 0.42], ["sedot", 28.6, 0.34, 1.2], ["cap", 30.28, 0.44], ["sedot", 31.05, 0.18],
  ...lompatan(NAIK_N, 2), ...lompatan(NAIK_S, 3), ["sedot", 35.4, 0.4, 1.1], ["sedot", 36.6, 0.18],
];

export const ResellerMintaDiskon: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  return (
    <Latar varian="navy">
      <Panggung t={t} />
      <Judul t={t} dari={-1} sampai={2.25} baris={["Reseller minta", "diskon terus?"]} stabilo="diskon" ukuran={106} />
      <Judul t={t} dari={2.5} sampai={4.95} baris={["Butik Aisyah", "ambil 25 gamis"]} ukuran={106} />
      <Judul t={t} dari={5.02} sampai={7.55} baris={["Ambil banyak,", "minta potongan"]} ukuran={106} />
      <Judul t={t} dari={7.9} sampai={10.95} baris={["Tanya dulu", "ke pemilik toko"]} ukuran={106} />
      <Judul t={t} dari={11.05} sampai={12.75} baris={["Gamis Nia", "ikut menawar"]} ukuran={106} />
      <Judul t={t} dari={12.85} sampai={15.6} baris={["Kemarin Sekar", "dikasih berapa?"]} ukuran={106} />
      <Judul t={t} dari={15.85} sampai={19.25} baris={["Di Kelolify,", "buka Diskon Grosir"]} ukuran={94} />
      <Judul t={t} dari={19.38} sampai={21.7} baris={["Beli 12,", "potong Rp5.000"]} ukuran={98} />
      <Judul t={t} dari={21.8} sampai={24.5} baris={["Beli 25,", "potong Rp10.000"]} ukuran={98} />
      <Judul t={t} dari={24.7} sampai={27.9} baris={["Aisyah ambil", "25 yang sama"]} ukuran={106} />
      <Judul t={t} dari={28.0} sampai={31.15} baris={["Potongannya", "langsung masuk"]} ukuran={106} />
      <Judul t={t} dari={31.65} sampai={34.4} baris={["Aturannya sama"]} ukuran={106} />
      <Judul t={t} dari={34.5} sampai={36.7} baris={["Tidak perlu", "diingat-ingat"]} ukuran={106} />
      <Judul t={t} dari={37.0} sampai={A.akhir + 1} baris={["Biasanya minta", "potongan berapa?"]} ukuran={92} />
      <BarisAjakan t={t} pada={39.63} />
      <Audio src={staticFile("suara/konten/R38-reseller-minta-diskon-terus-narasi-laras.mp3")} />
      <DaftarEfek daftar={EFEK} />
      <SisipOutro setelah={DURASI_ISI} />
    </Latar>
  );
};
