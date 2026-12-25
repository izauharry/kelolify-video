/**
 * R05 · 200 pcs datang, punya siapa? — naskah: `naskah/R05-barang-datang-punya-siapa.md`. Episode 5 serial "Sehari Jadi Admin PO".
 * Satu jam `t` (detik) mengikuti kata di narasi jadi. Kejutannya: karung pecah di frame pertama, lalu label nama melesat
 * menempel ke tiap gamis dan gamisnya melompat ke rak masing-masing.
 */
import { memo } from "react";
import { AbsoluteFill, Audio, random, staticFile, useCurrentFrame } from "remotion";
import { detik, FPS, gayaBadan, gayaJudul, gayaSemiPadat, tintaPudar, warna } from "../brand";
import { durasiDenganOutro, Kertas, Latar, LayarHP, SisipOutro } from "../komponen";
import { Baju, Barang, Benda, Karung, lintasan, maju01, Orang, Pena, Pencetak, RakDinding, StikerKecil, type RautSari, taruh, TitikKlik, type WarnaKain } from "../komponen/analogi";
import { BarisAjakan, cepat, ChatBesar, DaftarEfek, type EfekSuara, halus, Judul, KepalaToko, Meja, SariPanggung, sentakan, TombolHP } from "./reels/bersama";

/** Awal adegan dari waktu kata `R05-barang-datang-punya-siapa-narasi-laras.mp3` (38,50 dtk). */
const A = { masalah: 3.05, puncak: 7.9, balik: 14.85, label: 22.9, hasil: 28.45, ajakan: 34.85, akhir: 38.9 } as const;
const DURASI_ISI = detik(A.akhir);
export const DURASI_BARANG_DATANG = durasiDenganOutro(DURASI_ISI);
const KLIK = { ready: 18.45, barcode: 23.6 } as const;
const PRODUK = "Gamis Safira";
const KAIN: WarnaKain[] = ["sage", "mocca", "dusty", "krem", "olive"];

// ───────────────────────── Karung pecah (adegan 1–2) ─────────────────────────

const HAMBUR = Array.from({ length: 22 }, (_, i) => {
  const r = (k: string) => random(`h${i}${k}`);
  const lapis = Math.floor(i / 6);
  return { x: 10 + (i % 6) * 156 + r("x") * 50 - (lapis % 2) * 50, y: 1330 - lapis * 82 + r("y") * 34, r: (r("r") - 0.5) * 64, kain: KAIN[Math.floor(r("k") * 5)], lama: 0.75 + r("l") * 0.55, busur: 130 + r("b") * 270 };
});

const Pecah: React.FC<{ t: number }> = ({ t }) => {
  if (t > 8.5) return null;
  const pergi = maju01(t, 7.8, 0.5, cepat);
  return (
    <div style={{ position: "absolute", inset: 0, transform: `translateX(${-1200 * pergi}px)` }}>
      <Benda p={{ x: 326, y: 700, r: -4 + Math.sin(t * 9) * 3 * Math.max(0, 1 - t) }} w={400} h={470}><Karung gepeng={0.5 + 2.2 * maju01(t, 0.05, 0.9)} judul="200 pcs" isi={PRODUK} /></Benda>
      {HAMBUR.map((b, i) => {
        const u = Math.min(1, Math.max(0, (t + 0.32) / b.lama));
        const x = 460 + (b.x - 460) * u;
        const y = 840 + (b.y - 840) * u - b.busur * 4 * u * (1 - u);
        return <Benda key={i} p={{ x, y, r: b.r + (1 - u) * (i % 2 ? 200 : -200), s: 0.7 + 0.45 * u }} w={150} h={180}><Baju warnaKain={b.kain} /></Benda>;
      })}
      {t > 0 && t < 0.5 ? (
        <svg width="1080" height="900" viewBox="-540 -450 1080 900" style={{ position: "absolute", left: 0, top: 480, overflow: "visible" }} aria-hidden>
          {Array.from({ length: 12 }, (_, i) => {
            if (i > 3 && i < 8) return null; // tepat di bawah judul
            const a = Math.PI + (i / 11) * Math.PI;
            const d = 260 + 330 * maju01(t, 0, 0.5);
            const p = 110 * (1 - t / 0.5);
            return <line key={i} x1={Math.cos(a) * d} y1={Math.sin(a) * d * 0.8} x2={Math.cos(a) * (d + p)} y2={Math.sin(a) * (d + p) * 0.8} stroke={i % 3 ? warna.kertas : warna.stabilo} strokeWidth="14" strokeLinecap="round" />;
          })}
        </svg>
      ) : null}
    </div>
  );
};

const CHAT = [
  { nama: "Gamis Nia", pesan: "Kak, punyaku datang?", pada: 4.6, x: 60, y: 900, r: -2.5 },
  { nama: "Rumah Sekar", pesan: "Punyaku ada, Kak?", pada: 5.6, x: 330, y: 1080, r: 2 },
  { nama: "Butik Aisyah", pesan: "Aku tunggu ya, Kak", pada: 6.4, x: 80, y: 1260, r: -1.5 },
];

const ChatMenunggu: React.FC<{ t: number }> = ({ t }) => (
  <>
    {CHAT.map((c, i) => {
      if (t < c.pada - 0.2 || t > 8.4) return null;
      const p = taruh(t, c.pada - 0.15, 0.3);
      const pergi = maju01(t, 7.75 + i * 0.04, 0.4, cepat);
      return <Benda key={c.nama} p={{ x: c.x + 1100 * pergi, y: c.y, r: c.r, s: 0.5 + 0.5 * p, o: Math.min(1, p * 3) }} w={640} h={160}><ChatBesar nama={c.nama} pesan={c.pesan} w={640} ukuran={54} /></Benda>;
    })}
  </>
);

// ───────────────────────── Label ditulis tangan (adegan 3) ─────────────────────────

const TULIS = [
  { nama: "Butik Aisyah", mulai: 9.75, kain: "sage" as WarnaKain },
  { nama: "Gamis Nia", mulai: 10.75, kain: "mocca" as WarnaKain },
  { nama: "Rumah Sekar", mulai: 11.75, kain: "dusty" as WarnaKain },
];
const XB = [62, 378, 692];

const LabelTangan: React.FC<{ nama: string; p: number }> = ({ nama, p }) => (
  <Kertas style={{ width: 300, height: 92, boxSizing: "border-box", display: "flex", alignItems: "center", paddingLeft: 18, border: `3px solid ${warna.mailerTua}` }}>
    <span style={{ ...gayaBadan, fontWeight: 600, fontStyle: "italic", fontSize: 42, color: warna.navy, whiteSpace: "nowrap" }}>{nama.slice(0, Math.round(p * nama.length))}</span>
  </Kertas>
);

/** Teman Sari yang membacakan nama, berdiri di belakang meja. */
const Pembaca: React.FC<{ t: number }> = ({ t }) =>
  t < 7.9 || t > 15.2 ? null : (
    <Benda p={lintasan(t, [[8.0, { x: 1150, y: 730, s: 1.45 }], [8.5, { x: 610, y: 730, s: 1.45 }], [14.7, { x: 610, y: 730, s: 1.45 }], [15.1, { x: 1200, y: 730, s: 1.45 }]])} w={220} h={325} asal="0 0"><Orang warnaKain="olive" baju="krem" badan={75} /></Benda>
  );

const TulisLabel: React.FC<{ t: number }> = ({ t }) => {
  if (t < 7.9 || t > 15.4) return null;
  const pergi = maju01(t, 14.7, 0.4, cepat);
  const tukar = maju01(t, 13.25, 0.55, halus);
  const kini = TULIS.findIndex((l) => t >= l.mulai - 0.25 && t < l.mulai + 0.75);
  const pt = kini >= 0 ? Math.min(1, Math.max(0, (t - TULIS[kini].mulai) / 0.65)) : 0;
  const sebut = TULIS.findIndex((l) => t >= l.mulai - 0.75 && t < l.mulai + 0.2);
  return (
    <>
      {sebut >= 0 ? (
        <Benda p={{ x: 545, y: 520, s: taruh(t, TULIS[sebut].mulai - 0.75, 0.25), r: -2 }} w={410} h={130} asal="70% 100%">
          <div style={{ width: 410, height: 120, borderRadius: "34px 34px 8px 34px", backgroundColor: warna.kertas, display: "flex", alignItems: "center", justifyContent: "center", ...gayaSemiPadat, fontWeight: 700, fontSize: 56, whiteSpace: "nowrap", boxShadow: "0 24px 44px -18px rgba(8,6,40,0.85)" }}>{TULIS[sebut].nama}!</div>
        </Benda>
      ) : null}
      <div style={{ position: "absolute", left: 0, top: 1066, width: 1080, height: 700, transform: `translateY(${900 * pergi}px)` }}>
        {TULIS.map((l, i) => {
          const masuk = taruh(t, 8.35 + i * 0.12, 0.4);
          const p = Math.min(1, Math.max(0, (t - l.mulai) / 0.65));
          // dua label pertama bertukar tempat lewat busur
          const geser = i === 0 ? XB[1] - XB[0] : i === 1 ? XB[0] - XB[1] : 0;
          const naik = i === 2 ? 0 : -Math.sin(tukar * Math.PI) * (i ? -120 : 190);
          return (
            <div key={l.nama}>
              <Benda p={{ x: XB[i] + 50, y: 40 + (1 - masuk) * 800, s: 1.55 }} w={150} h={180} asal="50% 0"><Baju warnaKain={l.kain} /></Benda>
              {t > l.mulai - 0.3 ? <div style={{ position: "absolute", zIndex: 2, left: XB[i] - 24 + geser * tukar, top: 170 + naik, transform: `rotate(${(i % 2 ? 3 : -3) + (i < 2 ? tukar * (i ? -9 : 9) : 0)}deg)` }}><LabelTangan nama={l.nama} p={p} /></div> : null}
            </div>
          );
        })}
        {kini >= 0 ? <Benda z={3} p={{ x: XB[kini] + 10 + pt * 225, y: 236 + Math.sin(t * 40) * 9 }} w={0} h={0}><Pena nama="Sari" anda /></Benda> : null}
      </div>
    </>
  );
};

// ───────────────────────── Tandai Ready (adegan 4) dan Barcode ─────────────────────────

/** Urut dari yang pesan duluan. */
const PEMESAN: [string, string, number][] = [
  ["Rumah Sekar", "1 Des", 24],
  ["Gamis Nia", "1 Des", 12],
  ["Butik Aisyah", "2 Des", 18],
  ["Griya Hana", "3 Des", 10],
  ["Toko Salma", "3 Des", 15],
];

const LayarReady: React.FC<{ t: number }> = ({ t }) => {
  const jumlah = Math.round(200 * maju01(t, 16.35, 0.95, halus));
  const daftar = maju01(t, KLIK.ready + 0.15, 0.4);
  const barcode = maju01(t, 22.75, 0.35);
  const tekan = (d: number) => 1 - 0.05 * Math.max(0, 1 - Math.abs(t - d) / 0.1);
  return (
    <div style={{ position: "absolute", inset: "70px 0 0 0", backgroundColor: warna.mailer, overflow: "hidden" }}>
      <KepalaToko judul="Detail Produksi" />
      <div style={{ padding: "28px 26px 0", opacity: 1 - daftar }}>
        <div style={{ borderRadius: 18, backgroundColor: warna.kertas, padding: "28px 28px 34px" }}>
          <div style={{ ...gayaJudul, fontSize: 52 }}>{PRODUK}</div>
          <div style={{ ...gayaSemiPadat, fontSize: 42, color: tintaPudar(0.7), margin: "30px 0 14px" }}>Jumlah yang datang</div>
          <div style={{ ...gayaJudul, fontSize: 120, lineHeight: 1, height: 170, display: "flex", alignItems: "center", justifyContent: "center", fontVariantNumeric: "tabular-nums", border: `6px solid ${jumlah ? warna.navy : warna.mailerTua}`, borderRadius: 14 }}>{jumlah}</div>
        </div>
        <TombolHP tinggi={128} aktif={jumlah > 0} style={{ marginTop: 32, fontSize: 54, transform: `scale(${tekan(KLIK.ready)})` }}>Tandai Ready ({jumlah})</TombolHP>
      </div>
      {daftar > 0 ? (
        <div style={{ position: "absolute", left: 26, right: 26, top: 126, opacity: daftar, transform: `translateY(${(1 - daftar) * 70}px)` }}>
          {PEMESAN.map(([nama, tgl, pcs], i) => {
            const p = taruh(t, 19.3 + i * 0.5, 0.3);
            return (
              <div key={nama} style={{ height: 112, marginBottom: 12, borderRadius: 14, backgroundColor: warna.kertas, display: "flex", alignItems: "center", gap: 22, padding: "0 24px" }}>
                <span style={{ width: 60, height: 60, borderRadius: 30, flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "center", backgroundColor: p > 0.3 ? warna.navy : warna.mailerTua, transform: `scale(${0.85 + 0.15 * p})` }}>
                  <svg width="36" height="36" viewBox="0 0 32 32" fill="none" stroke={warna.kertas} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M6 17 L13 24 L26 9" /></svg>
                </span>
                <span style={{ flex: 1 }}>
                  <div style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 43, whiteSpace: "nowrap" }}>{nama}</div>
                  <div style={{ ...gayaBadan, fontSize: 34, color: tintaPudar(0.65) }}>Pesan {tgl}</div>
                </span>
                <span style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 42 }}>{pcs} pcs</span>
              </div>
            );
          })}
        </div>
      ) : null}
      {barcode > 0 ? (
        <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 480, padding: "34px 26px 0", backgroundColor: warna.kertas, boxShadow: "0 -20px 40px rgba(8,6,40,0.25)", transform: `translateY(${(1 - barcode) * 480}px)` }}>
          <TombolHP tinggi={140} style={{ fontSize: 60, transform: `scale(${tekan(KLIK.barcode)})` }}>Barcode</TombolHP>
        </div>
      ) : null}
    </div>
  );
};

const HpAdmin: React.FC<{ t: number }> = ({ t }) => {
  if (t < 14.8 || t > 24.7) return null;
  const p = lintasan(t, [[14.95, { x: 276, y: 1980, s: 0.8, r: 5 }], [15.6, { x: 276, y: 520, s: 0.8 }], [23.85, { x: 276, y: 520, s: 0.8 }], [24.4, { x: 276, y: 2000, s: 0.8, r: -4 }]]);
  return (
    <Benda p={p} w={660} h={1360} asal="0 0">
      <LayarHP jam="10.05" latarLayar={warna.kertas}><LayarReady t={t} /></LayarHP>
      <div style={{ position: "absolute", left: 330, top: 715, transform: "scale(1.6)" }}><TitikKlik t={t} klik={KLIK.ready} /></div>
      <div style={{ position: "absolute", left: 330, top: 966, transform: "scale(1.6)" }}><TitikKlik t={t} klik={KLIK.barcode} /></div>
    </Benda>
  );
};

/** Tumpukan belum bernama di kiri dan kanan HP. */
const TumpukSamping: React.FC<{ t: number }> = ({ t }) => {
  if (t < 14.9 || t > 24.6) return null;
  const masuk = maju01(t, 15.2, 0.5) - maju01(t, 23.95, 0.4, cepat);
  return (
    <>
      {[0, 1].map((s) => Array.from({ length: 6 }, (_, i) => <Benda key={`${s}${i}`} p={{ x: s ? 860 + (1 - masuk) * 400 + (i % 2) * 8 : 60 - (1 - masuk) * 400 - (i % 2) * 8, y: 1130 - i * 40, r: i % 2 ? 2 : -2, s: 1.1 }} w={150} h={180}><Baju warnaKain={KAIN[(i + s * 2) % 5]} /></Benda>))}
    </>
  );
};

// ───────────────────────── Label melesat, lalu rak (adegan 5–6) ─────────────────────────

const NAMA_RAK = ["Butik Aisyah", "Gamis Nia", "Rumah Sekar"] as const;
/** 9 gamis di meja: kolom acak nama supaya terlihat dipilah oleh labelnya. */
const DI_MEJA = [0, 2, 1, 1, 0, 2, 2, 1, 0].map((milik, i) => ({ milik, kain: KAIN[(i * 2 + 1) % 5], x: 145 + (i % 3) * 312, y: 860 + Math.floor(i / 3) * 216, tembak: 24.75 + i * 0.27 }));
const S_MEJA = 1.15;
const CELAH = { x: 540, y: 706 } as const;

const RAK = { x: [60, 366, 672], y: 480, w: 290, h: 640 } as const;
const isiRak = (ke: number) => ({ dx: 70, dy: 134 + ke * 165 });

const Rak: React.FC<{ nama: string }> = memo(({ nama }) => (
  <div style={{ position: "relative", width: RAK.w, height: RAK.h, boxSizing: "border-box", backgroundColor: "#4C46B8", border: `12px solid ${warna.kertas}`, borderRadius: 10, boxShadow: "0 30px 50px -20px rgba(8,6,40,0.8)" }}>
    <div style={{ ...gayaSemiPadat, fontWeight: 800, height: 82, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 42, color: warna.navy, backgroundColor: warna.kertas, whiteSpace: "nowrap" }}>{nama}</div>
    {[1, 2].map((i) => <div key={i} style={{ position: "absolute", left: 0, right: 0, top: 122 + i * 165, height: 12, backgroundColor: warna.kertas }} />)}
  </div>
));
Rak.displayName = "Rak";

const Pilah: React.FC<{ t: number }> = ({ t }) => {
  if (t < 24.0) return null;
  const cetak = lintasan(t, [[24.05, { x: 1300, y: 520, s: 1.3 }], [24.55, { x: 345, y: 520, s: 1.3 }], [28.3, { x: 345, y: 520, s: 1.3 }], [28.65, { x: -700, y: 520, s: 1.3 }]]);
  const rakMasuk = 1 - maju01(t, 28.55, 0.5);
  const kecil = maju01(t, 32.0, 0.8, halus);
  const hitung = [0, 0, 0];
  const semua = [
    ...DI_MEJA.map((d, i) => ({ ...d, lompat: 29.0 + i * 0.2, asal: { x: d.x, y: d.y } })),
  ].map((d) => ({ ...d, ke: hitung[d.milik]++ }));
  const getar = DI_MEJA.reduce((s, d) => s + (t > d.tembak - 0.1 && t < d.tembak ? 1 : 0), 0) * Math.sin(t * 90) * 5;
  return (
    <>
      <div style={{ position: "absolute", inset: 0, transform: `translate(${330 * kecil}px, ${218 * kecil}px) scale(${1 - 0.34 * kecil})`, transformOrigin: "60px 480px" }}>
        {t > 28.4 ? NAMA_RAK.map((n, i) => <div key={n} style={{ position: "absolute", left: RAK.x[i] + rakMasuk * (1150 + i * 200), top: RAK.y }}><Rak nama={n} /></div>) : null}
        {semua.map((d, i) => {
          const masuk = taruh(t, 24.15 + (i % 9) * 0.05, 0.4);
          const s = isiRak(d.ke);
          const tujuan = { x: RAK.x[d.milik] + s.dx - 5, y: RAK.y + s.dy - 24, s: 0.84 };
          const p = t < d.lompat ? { x: d.asal.x, y: d.asal.y + (1 - masuk) * 1100, s: S_MEJA } : lintasan(t, [[d.lompat, { ...d.asal, s: S_MEJA }], [d.lompat + 0.45, tujuan, 90]]);
          const mendarat = maju01(t, d.lompat + 0.45, 0.2);
          const pantul = t > d.lompat + 0.45 ? 1 - 0.1 * Math.sin(mendarat * Math.PI) : 1;
          return <Benda key={i} z={t > d.lompat && t < d.lompat + 0.45 ? 3 : 1} p={{ ...p, s: (p.s ?? 1) * pantul }} w={150} h={180} asal="50% 50%"><Barang warnaKain={d.kain} nama={NAMA_RAK[d.milik]} stiker={maju01(t, d.tembak + 0.26, 0.1)} /></Benda>;
        })}
      </div>
      {t < 28.9 ? (
        <>
          <Benda p={{ x: cetak.x - 45, y: cetak.y + 244 }} w={480} h={70}><RakDinding lebar={480} /></Benda>
          <Benda p={{ ...cetak, x: cetak.x + getar }} w={300} h={190} asal="0 0"><Pencetak /></Benda>
        </>
      ) : null}
      {DI_MEJA.map((d, i) => {
        const u = maju01(t, d.tembak, 0.28, halus);
        if (t < d.tembak - 0.12 || u >= 1) return null;
        const tx = d.x + 75;
        const ty = d.y + 120;
        const x = CELAH.x + (tx - CELAH.x) * u;
        const y = CELAH.y + (ty - CELAH.y) * u;
        return (
          <div key={i} style={{ position: "absolute", left: x, top: y, transform: `translate(-50%, -50%) rotate(${(1 - u) * (i % 2 ? 40 : -40) * Math.min(1, u * 4) - 3}deg) scale(${1.3 + 0.25 * Math.sin(u * Math.PI)})`, zIndex: 4 }}>
            <StikerKecil nama={NAMA_RAK[d.milik]} />
          </div>
        );
      })}
    </>
  );
};

// ───────────────────────── Sari dan panggung ─────────────────────────

const Panggung: React.FC<{ t: number }> = ({ t }) => {
  const mundur = maju01(t, A.ajakan, 1.4, halus);
  const kejut = Math.max(0, 1 - t / 0.7);
  const p = lintasan(t, [
    [0, { x: 345, y: 500, s: 1.35 }], [0.7, { x: 345, y: 560, s: 1.35 }], [7.9, { x: 345, y: 560, s: 1.35 }], [8.4, { x: 110, y: 640, s: 1.3 }],
    [14.8, { x: 110, y: 640, s: 1.3 }], [15.2, { x: 110, y: 1150, s: 1.3 }], [32.0, { x: 50, y: 1150, s: 1.3 }], [32.7, { x: 50, y: 672, s: 1.3 }],
  ]);
  let raut: RautSari = t < 3.05 || (t > 13.3 && t < 15) ? "kaget" : "lelah";
  if (t > 30) raut = "senang";
  const tepuk = maju01(t, 13.75, 0.2, cepat) - maju01(t, 14.8, 0.3);
  const getar = sentakan(t, 0, 20) + CHAT.reduce((s, c) => s + sentakan(t, c.pada, 7), 0) + sentakan(t, 13.9, 12);
  return (
    <AbsoluteFill style={{ transform: `translateY(${getar}px) scale(${1 - 0.12 * mundur})`, transformOrigin: "510px 1180px" }}>
      {t < 15.3 || t > 31.9 ? <SariPanggung t={t} p={{ ...p, y: p.y - 40 * kejut }} raut={raut} lirik={t < 3 ? Math.sin(t * 6) : t > 8.4 && t < 13.3 ? 0.9 * Math.sin(t * 3) : t > 32.5 && t < 34.6 ? 1 : 0} lirikY={t < 14.8 ? 1.2 : 0} tepuk={tepuk} miring={-6 * tepuk} /> : null}
      <Pembaca t={t} />
      <Meja />
      <TulisLabel t={t} />
      <Pecah t={t} />
      <ChatMenunggu t={t} />
      <TumpukSamping t={t} />
      <HpAdmin t={t} />
      <Pilah t={t} />
    </AbsoluteFill>
  );
};

const EFEK: EfekSuara[] = [
  ["jatuh", 0.02, 0.6],
  ["kertas", 0.15, 0.35, 0.8], ["kertas", 0.4, 0.35, 0.9], ["kertas", 0.7, 0.3, 0.8],
  ...CHAT.map((c, i) => ["langkah", c.pada, 0.32, 0.95 + i * 0.1] as EfekSuara),
  ["kertas", 7.85, 0.35, 0.8],
  ...TULIS.flatMap((l) => [0.05, 0.2, 0.35, 0.5].map((d) => ["ketuk", l.mulai + d, 0.07, 0.7] as EfekSuara)),
  ["sedot", 13.2, 0.2],
  ["jatuh", 13.9, 0.45],
  ...Array.from({ length: 9 }, (_, i) => ["ketuk", 16.4 + i * 0.1, 0.09, 1.2] as EfekSuara),
  ["ketuk", KLIK.ready, 0.32],
  ...PEMESAN.map((_, i) => ["langkah", 19.35 + i * 0.5, 0.2, 1 + i * 0.07] as EfekSuara),
  ["ketuk", KLIK.barcode, 0.32],
  ...DI_MEJA.flatMap((d, i) => [["kertas", d.tembak - 0.08, 0.16, 1.5], ["ketuk", d.tembak + 0.27, 0.26, 0.9 + i * 0.04]] as EfekSuara[]),
  ...DI_MEJA.map((_, i) => ["langkah", 29.42 + i * 0.2, 0.22, 0.85 + i * 0.06] as EfekSuara),
];

export const BarangDatangPunyaSiapa: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  return (
    <Latar varian="navy">
      <Panggung t={t} />
      <Judul t={t} dari={-1} sampai={3.0} baris={["Barang datang,", "ini punya siapa?"]} stabilo="siapa?" ukuran={104} />
      <Judul t={t} dari={3.2} sampai={7.8} baris={["200 gamis datang,", "semua menunggu"]} stabilo="200" ukuran={94} />
      <Judul t={t} dari={8.05} sampai={11.5} baris={["Satu baca nama,", "satu tulis label"]} ukuran={98} />
      <Judul t={t} dari={11.65} sampai={14.7} baris={["Baru setengah karung,", "sudah tertukar"]} stabilo="tertukar" ukuran={82} />
      <Judul t={t} dari={15.4} sampai={18.9} baris={["Isi jumlahnya,", "klik Tandai Ready"]} stabilo="Ready" ukuran={92} />
      <Judul t={t} dari={19.2} sampai={22.7} baris={["Dibagi otomatis,", "urut yang pesan duluan"]} stabilo="duluan" ukuran={76} />
      <Judul t={t} dari={22.9} sampai={28.35} baris={["Label barcode-nya", "sudah ada nama"]} stabilo="nama" ukuran={92} />
      <Judul t={t} dari={28.6} sampai={31.1} baris={["Tempel, lalu taruh", "di raknya"]} ukuran={96} />
      <Judul t={t} dari={31.25} sampai={34.7} baris={["200 gamis,", "semua ada namanya"]} stabilo="semua" ukuran={90} />
      <Judul t={t} dari={35.0} sampai={A.akhir + 1} baris={["Masih tulis label", "pakai pulpen?"]} stabilo="pulpen?" ukuran={98} />
      <BarisAjakan t={t} pada={36.5} />
      <Audio src={staticFile("suara/konten/R05-barang-datang-punya-siapa-narasi-laras.mp3")} />
      <DaftarEfek daftar={EFEK} />
      <SisipOutro setelah={DURASI_ISI} />
    </Latar>
  );
};
