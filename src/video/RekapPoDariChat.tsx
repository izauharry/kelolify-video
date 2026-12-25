/**
 * R01 · Rekap PO dari chat — naskah: `naskah/R01-rekap-po-dari-chat.md`. Episode 1 serial konten Reels/TikTok
 * "Sehari Jadi Admin PO". Satu panggung (meja Sari) dari awal sampai akhir: benda tiap adegan menjadi awal adegan
 * berikutnya, jadi semua waktu memakai satu jam `t` (detik sejak awal video) yang mengikuti kata di narasi jadi.
 *
 * Bahasa gerak: masalah = cepat dan menumpuk; solusi = tenang, melambat ke tempatnya, dan diam. Kejutannya satu:
 * semua chat tersedot ke HP (adegan 4).
 */
import { memo } from "react";
import { AbsoluteFill, Audio, Easing, interpolate, random, Sequence, staticFile, useCurrentFrame } from "remotion";
import { detik, FPS, gayaBadan, gayaJudul, gayaSemiPadat, tintaPudar, warna } from "../brand";
import { durasiDenganOutro, IkonChat, Kertas, Latar, LayarHP, SisipOutro, TeksHook } from "../komponen";
import {
  Benda,
  Cap,
  JamDinding,
  kain,
  LampuMeja,
  LabelOrang,
  lintasan,
  maju01,
  Pena,
  type Pose,
  type RautSari,
  Sari,
  Sarimbit,
  taruh,
  tampilSelama,
  TitikKlik,
  UKURAN_SARI,
  type WarnaKain,
} from "../komponen/analogi";

/** Awal tiap adegan (detik), dari jeda di `R01-rekap-po-dari-chat-narasi-laras.mp3` (43,99 dtk). */
const A = { hook: 0, masalah: 2, puncak: 10.3, balik: 15.1, cara: 21.7, bukti: 29, hasil: 34.3, ajakan: 39.9, akhir: 44.4 } as const;
const DURASI_ISI = detik(A.akhir);
export const DURASI_REKAP_PO = durasiDenganOutro(DURASI_ISI);

const MEJA_Y = 1120;
const cepat = Easing.in(Easing.cubic);
const lembut = Easing.out(Easing.cubic);

// ───────────────────────── Judul adegan ─────────────────────────

const Judul: React.FC<{ t: number; dari: number; sampai: number; baris: string[]; stabilo?: string; ukuran?: number }> = ({
  t,
  dari,
  sampai,
  baris,
  stabilo,
  ukuran = 92,
}) => {
  if (t < dari - 0.4 || t > sampai) return null;
  const keluar = maju01(t, sampai - 0.18, 0.18, cepat);
  return (
    <div style={{ position: "absolute", left: 60, width: 900, top: 236, opacity: 1 - keluar, transform: `translateY(${-24 * keluar}px)` }}>
      <TeksHook gelap rata="center" baris={baris} stabilo={stabilo} ukuran={ukuran} mulai={Math.round(dari * FPS)} jeda={2} />
    </div>
  );
};

// ───────────────────────── Tumpukan chat ─────────────────────────

const ISI_CHAT = [
  "Ayah L, ibu M, anak 6 ya",
  "Kak, PO sarimbit masih buka?",
  "Aku ikut 3 set kak",
  "Yang olive, ibu XL",
  "Punyaku sudah dicatat?",
  "Tambah anak nomor 8",
  "Ayah XL dua ya kak",
  "Mocca masih ada?",
  "Kak, totalnya berapa?",
  "Ibu L satu, ayah M satu",
  "Keep dulu 5 set",
  "Ganti warna mocca ya",
];

const WARNA_CHAT = [warna.kertas, warna.navyLembut, warna.kertas, warna.mailer] as const;

const Gelembung: React.FC<{ isi: string; w: number; latar: string }> = memo(({ isi, w, latar }) => (
  <div
    style={{
      ...gayaBadan,
      fontWeight: 500,
      width: w,
      height: 84,
      boxSizing: "border-box",
      display: "flex",
      alignItems: "center",
      padding: "0 26px",
      fontSize: 31,
      whiteSpace: "nowrap",
      color: warna.tinta,
      backgroundColor: latar,
      borderRadius: "26px 26px 26px 6px",
      boxShadow: "0 10px 18px -8px rgba(8, 6, 40, 0.6)",
    }}
  >
    {isi}
  </div>
));
Gelembung.displayName = "Gelembung";

const PER_BARIS = 6;
const JUMLAH_CHAT = 96;
/** Tengah layar HP di adegan 4: tujuan semua yang tersedot. */
const SEDOT = { x: 676, y: 1010 } as const;

const CHAT = Array.from({ length: JUMLAH_CHAT }, (_, i) => {
  const r = Math.floor(i / PER_BARIS);
  const kol = (i * 5 + r) % PER_BARIS; // jatuhnya acak kiri-kanan, tidak berurutan
  const a = random(`a${i}`);
  const b = random(`b${i}`);
  const isi = ISI_CHAT[(i * 7 + r) % ISI_CHAT.length];
  const w = 70 + isi.length * 15.6;
  const separuh = 640 - r * 15;
  const x = 540 + ((kol + 0.5) / PER_BARIS - 0.5) * 2 * separuh - w / 2 + (a - 0.5) * 70;
  const kiri = x + w / 2 < 540;
  return {
    i,
    isi,
    w,
    latar: WARNA_CHAT[i % WARNA_CHAT.length],
    mendarat: -1.3 + (i / JUMLAH_CHAT) * 3.05,
    // dilempar dari samping, supaya tidak pernah melewati teks hook
    asal: { x: kiri ? -520 : 1180, y: 520 + a * 240, r: (b - 0.5) * 70 },
    tumpuk: { x, y: 1790 - r * 64 + (b - 0.5) * 22, r: (b - 0.5) * 17 },
    // sesudah hook: rubuh ke depan meja, memberi tempat bagi tabel
    depan: { x: 540 + (x + w / 2 - 540) * 1.1 - w / 2, y: 1850 - r * 21 + (a - 0.5) * 26, r: (a - 0.5) * 22 },
    rubuh: 1.92 + (1 - r / 16) * 0.12 + a * 0.12,
    sedot: 15.95 + random(`s${i}`) * 1.05,
  };
});

/** Pose benda yang tersedot berpusar ke layar HP. `u` 0..1. */
const tersedot = (p: Required<Pose>, w: number, h: number, u: number, arah: number): Pose => {
  const dx = p.x + w / 2 - SEDOT.x;
  const dy = p.y + h / 2 - SEDOT.y;
  const jarak = 1 - u;
  const putar = arah * u * 1.5;
  const c = Math.cos(putar);
  const s = Math.sin(putar);
  return {
    x: SEDOT.x + (dx * c - dy * s) * jarak - w / 2,
    y: SEDOT.y + (dx * s + dy * c) * jarak - h / 2,
    r: p.r + arah * u * 200,
    s: p.s * (1 - 0.93 * u),
    o: u >= 1 ? 0 : 1,
  };
};

const TumpukanChat: React.FC<{ t: number }> = ({ t }) =>
  t > 17.7 ? null : (
    <>
      {CHAT.map((c) => {
        if (t < c.mendarat - 0.36) return null;
        const p = lintasan(t, [
          [c.mendarat - 0.36, c.asal],
          [c.mendarat, c.tumpuk, 60],
          [c.rubuh, c.tumpuk],
          [c.rubuh + 0.42, c.depan, 40],
        ]);
        const u = maju01(t, c.sedot, 0.6, cepat);
        return (
          <Benda key={c.i} p={u > 0 ? tersedot(p, c.w, 84, u, c.i % 2 ? 1 : 1) : p} w={c.w} h={84}>
            <Gelembung isi={c.isi} w={c.w} latar={c.latar} />
          </Benda>
        );
      })}
    </>
  );

// ───────────────────────── Tabel salinan (adegan 2–3) ─────────────────────────

const KOLOM = [70, 330, 140, 140, 140] as const; // nomor, nama, ayah, ibu, anak = 820
const TINGGI_SEL = 78;
const TABEL = { x: 100, y: 928, w: 820, h: TINGGI_SEL * 6 } as const;
const kiriKolom = (k: number) => KOLOM.slice(0, k).reduce((a, b) => a + b, 0);

/** Isi tabel: detik tiap sel tertulis. Baris terakhir mengikuti kata di narasi. */
const BARIS_TABEL: { nomor: number; nama: string; isi: [string, number][]; namaPada: number }[] = [
  { nomor: 41, nama: "Gamis Nia", namaPada: 2.9, isi: [["XL", 3.2], ["L", 3.45], ["8", 3.7]] },
  { nomor: 42, nama: "Rumah Sekar", namaPada: 4.05, isi: [["M", 4.3], ["S", 4.55], ["4", 4.8]] },
  { nomor: 43, nama: "Griya Hana", namaPada: 5.15, isi: [["L", 5.4], ["XL", 5.65], ["10", 5.9]] },
  { nomor: 44, nama: "Butik Aisyah", namaPada: 6.35, isi: [["L", 7.6], ["M", 8.55], ["6", 9.6]] },
];
const TOTAL_PADA = 10.75;

/** Angka yang rontok: semua isi sel dan totalnya. */
const RONTOK = [
  ...BARIS_TABEL.flatMap((b, i) => b.isi.map(([teks], j) => ({ teks, k: j + 2, i: i + 1 }))),
  { teks: "132 pcs", k: 3, i: 5 },
].map((s, n) => {
  const a = random(`r${n}`);
  const b = random(`q${n}`);
  return { ...s, n, mulai: 12.72 + a * 0.55, vx: (b - 0.5) * 420, lantai: 1440 + a * 60, putar: (b - 0.5) * 260 };
});

const selX = (k: number) => TABEL.x + kiriKolom(k);
const selY = (i: number) => TABEL.y + i * TINGGI_SEL;

const gayaSel: React.CSSProperties = { ...gayaSemiPadat, fontSize: 42, lineHeight: 1, color: warna.tinta, whiteSpace: "nowrap" };

const Tabel: React.FC<{ t: number }> = ({ t }) => {
  const sel = (k: number, i: number, isi: React.ReactNode, gaya?: React.CSSProperties) => (
    <div
      key={`${k}-${i}`}
      style={{
        position: "absolute",
        left: kiriKolom(k),
        top: i * TINGGI_SEL,
        width: KOLOM[k],
        height: TINGGI_SEL,
        boxSizing: "border-box",
        borderRight: `2px solid ${warna.mailerTua}`,
        borderBottom: `2px solid ${warna.mailerTua}`,
        display: "flex",
        alignItems: "center",
        justifyContent: k === 1 ? "flex-start" : "center",
        paddingLeft: k === 1 ? 20 : 0,
        ...gayaSel,
        ...gaya,
      }}
    >
      {isi}
    </div>
  );
  const kepala: React.CSSProperties = { backgroundColor: warna.navyLembut, color: warna.navy, fontSize: 34, fontWeight: 700 };
  const nomor: React.CSSProperties = { backgroundColor: warna.mailer, color: tintaPudar(0.65), fontSize: 28 };
  const rontok = (k: number, i: number) => RONTOK.some((r) => r.k === k && r.i === i && t >= r.mulai);
  return (
    <Kertas style={{ position: "relative", width: TABEL.w, height: TABEL.h, overflow: "hidden" }}>
      {["", "Nama", "Ayah", "Ibu", "Anak"].map((n, k) => sel(k, 0, n, kepala))}
      {BARIS_TABEL.flatMap((b, i) => [
        sel(0, i + 1, b.nomor, nomor),
        sel(1, i + 1, <span style={{ fontSize: 38, clipPath: `inset(-10px ${100 - 100 * maju01(t, b.namaPada, 0.22, (n) => n)}% -10px 0)` }}>{b.nama}</span>),
        ...b.isi.map(([teks, pada], j) => sel(j + 2, i + 1, t >= pada && !rontok(j + 2, i + 1) ? teks : "")),
      ])}
      {sel(0, 5, "", { ...nomor, borderBottom: "none" })}
      {sel(1, 5, "Total", { fontWeight: 700, borderBottom: "none", backgroundColor: warna.navyLembut })}
      {[2, 3, 4].map((k) => sel(k, 5, "", { borderBottom: "none", borderRight: "none", backgroundColor: warna.navyLembut }))}
      {t >= TOTAL_PADA && !rontok(3, 5) ? (
        <div style={{ ...gayaSel, fontWeight: 700, position: "absolute", left: kiriKolom(2), width: 420, top: 5 * TINGGI_SEL + 18, textAlign: "center" }}>132 pcs</div>
      ) : null}
    </Kertas>
  );
};

const AngkaRontok: React.FC<{ t: number }> = ({ t }) =>
  t < 12.7 || t > 17.4 ? null : (
    <>
      {RONTOK.map((r) => {
        if (t < r.mulai) return null;
        const w = r.teks.length > 3 ? 160 : 70;
        const asalX = selX(r.k) + KOLOM[Math.min(r.k, 4)] / 2 - w / 2;
        const asalY = selY(r.i) + 16;
        // jatuh bebas lalu diam di meja
        const lamaJatuh = Math.sqrt((2 * Math.max(40, r.lantai - asalY)) / 3600);
        const d = Math.min(t - r.mulai, lamaJatuh);
        const p = { x: asalX + r.vx * d, y: asalY + 1800 * d * d, r: (r.putar * d) / lamaJatuh, s: 1.15, o: 1 };
        const u = maju01(t, 16 + (r.n % 7) * 0.09, 0.55, cepat);
        return (
          <Benda key={r.n} p={u > 0 ? tersedot(p, w, 50, u, 1) : p} w={w} h={50}>
            <div style={{ ...gayaSel, fontWeight: 800, fontSize: 48, textAlign: "center", color: warna.stabilo, textShadow: "0 4px 10px rgba(8,6,40,0.7)" }}>{r.teks}</div>
          </Benda>
        );
      })}
    </>
  );

/** Chat yang sedang disalin: satu per baris, naik dari tumpukan ke bawah tabel lalu kembali jatuh. */
const ChatDisalin: React.FC<{ t: number }> = ({ t }) => (
  <>
    {(
      [
        ["Ayah XL, ibu L, anak 8 ya", 2.65, 3.9],
        ["Aku ayah M, ibu S, anak 4", 3.85, 5.0],
        ["Ayah L, ibu XL, anak 10", 4.95, 6.1],
        ["Ayah L, ibu M, anak 6 ya kak", 6.1, 10.1],
      ] as const
    ).map(([isi, a, b], i) => {
      if (t < a || t > b + 0.35) return null;
      const w = 90 + isi.length * 22;
      const p = lintasan(t, [
        [a, { x: 510 - w / 2 + (i % 2 ? 260 : -260), y: 1640, r: i % 2 ? 14 : -14, s: 0.8 }],
        [a + 0.32, { x: 510 - w / 2, y: 1408, r: i % 2 ? 1.5 : -1.5 }, 40],
        [b, { x: 510 - w / 2, y: 1408, r: i % 2 ? 1.5 : -1.5 }],
        [b + 0.32, { x: 510 - w / 2 + (i % 2 ? -300 : 300), y: 1700, r: i % 2 ? -20 : 20, s: 0.8 }],
      ]);
      return (
        <Benda key={isi} p={p} w={w} h={100}>
          <div style={{ ...gayaSemiPadat, width: w, height: 100, boxSizing: "border-box", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 44, whiteSpace: "nowrap", color: warna.tinta, backgroundColor: warna.kertas, borderRadius: "30px 30px 30px 6px", boxShadow: "0 18px 34px -12px rgba(8,6,40,0.75)" }}>{isi}</div>
        </Benda>
      );
    })}
    {/* Tiga ukuran pesanan Butik Aisyah terbang ke selnya tepat saat disebut narasi. */}
    {(
      [
        ["Ayah L", 7.0, 2],
        ["Ibu M", 7.98, 3],
        ["Anak 6", 9.02, 4],
      ] as const
    ).map(([isi, a, k], i) => {
      if (t < a || t > a + 0.72) return null;
      const w = 230;
      const p = lintasan(t, [
        [a, { x: 230 + i * 200, y: 1390, s: 0.7 }],
        [a + 0.56, { x: selX(k) + 70 - w / 2, y: selY(4) - 6, s: 1 }, 70],
      ]);
      return (
        <Benda key={isi} p={{ ...p, o: 1 - maju01(t, a + 0.56, 0.16) }} w={w} h={92}>
          <div style={{ ...gayaJudul, height: 92, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 54, color: warna.tinta, backgroundColor: warna.stabilo, borderRadius: 6, boxShadow: "0 16px 30px -10px rgba(8,6,40,0.7)" }}>{isi}</div>
        </Benda>
      );
    })}
  </>
);

const PenaSari: React.FC<{ t: number }> = ({ t }) => {
  if (t < 2.5 || t > 12.2) return null;
  const titik = BARIS_TABEL.flatMap((b, i) => [
    [b.namaPada, { x: selX(1) + 40, y: selY(i + 1) + 52 }] as [number, Pose],
    [b.namaPada + 0.2, { x: selX(1) + 240, y: selY(i + 1) + 52 }] as [number, Pose],
    ...b.isi.map(([, pada], j) => [pada, { x: selX(j + 2) + 80, y: selY(i + 1) + 52 }] as [number, Pose]),
  ]);
  const p = lintasan(t, [
    [2.5, { x: 1160, y: 900 }],
    ...titik,
    [TOTAL_PADA, { x: selX(3) + 110, y: selY(5) + 54 }],
    [11.9, { x: selX(3) + 130, y: selY(5) + 54 }],
    [12.2, { x: 1200, y: 760, r: 60 }],
  ]);
  return (
    <Benda p={p} w={0} h={0} asal="0 0">
      <Pena nama="Sari" anda />
    </Benda>
  );
};

/** Chat pemicu puncak masalah: mendarat keras di atas tabel. */
const ChatGanti: React.FC<{ t: number }> = ({ t }) => {
  const mendarat = 12.02;
  if (t < mendarat - 0.22 || t > 17.4) return null;
  const jatuh = maju01(t, mendarat - 0.22, 0.22, cepat);
  const w = 780;
  const p = { x: 510 - w / 2, y: 1010, r: -3, s: 1.7 - 0.7 * jatuh, o: Math.min(1, jatuh * 3) };
  // sesudah angkanya rontok, chatnya bergeser ke bawah supaya tabel kosongnya terlihat
  const geser = maju01(t, 13.5, 0.5);
  const u = maju01(t, 16.3, 0.65, cepat);
  const diam = { ...p, y: p.y + geser * 250, s: p.s * (1 - 0.12 * geser) };
  return (
    <Benda p={u > 0 ? tersedot(diam, w, 210, u, 1) : diam} w={w} h={210}>
      <div style={{ width: w, height: 210, boxSizing: "border-box", backgroundColor: warna.kertas, borderRadius: "36px 36px 36px 8px", padding: "28px 38px", boxShadow: "0 34px 60px -18px rgba(8,6,40,0.85)" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 14, ...gayaSemiPadat, fontSize: 36, color: warna.navy }}>
          <IkonChat ukuran={42} warnaIkon={warna.navy} />
          Butik Aisyah
        </div>
        <div style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 62, color: warna.tinta, marginTop: 16, whiteSpace: "nowrap" }}>Kak, yang M ganti L ya</div>
      </div>
    </Benda>
  );
};

// ───────────────────────── Layar HP ─────────────────────────

const Pilihan: React.FC<{ dipilih: number; warnaTitik?: string; children: React.ReactNode; w: number }> = ({ dipilih, warnaTitik, children, w }) => (
  <div
    style={{
      ...gayaSemiPadat,
      width: w,
      height: 82,
      boxSizing: "border-box",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      gap: 16,
      fontSize: 38,
      color: dipilih > 0.5 ? warna.kertas : warna.tinta,
      backgroundColor: dipilih > 0.5 ? warna.navy : warna.kertas,
      border: `3px solid ${dipilih > 0.5 ? warna.navy : warna.mailerTua}`,
      borderRadius: 12,
    }}
  >
    {warnaTitik ? <span style={{ width: 36, height: 36, borderRadius: 18, backgroundColor: warnaTitik, border: `3px solid ${warna.kertas}` }} /> : null}
    {children}
  </div>
);

const JudulKecil: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div style={{ ...gayaSemiPadat, fontSize: 34, color: tintaPudar(0.65), margin: "26px 0 14px" }}>{children}</div>
);

const KepalaToko: React.FC<{ judul: string }> = ({ judul }) => (
  <div style={{ ...gayaJudul, height: 98, display: "flex", alignItems: "center", padding: "0 34px", fontSize: 46, color: warna.kertas, backgroundColor: warna.navy }}>{judul}</div>
);

const KLIK = { warna: 19.05, ukuran: 19.98, tambah: [20.5, 20.82, 21.14], ganti: 31.35, simpan: 32.05 } as const;

/** Toko online Sari (fiktif): pelanggan memilih warna, ukuran, dan jumlah. */
const LayarToko: React.FC<{ t: number }> = ({ t }) => {
  const olive = t >= KLIK.warna;
  const jumlah = KLIK.tambah.filter((k) => t >= k).length;
  return (
    <div style={{ position: "absolute", inset: 0, backgroundColor: warna.kertas }}>
      <KepalaToko judul="Toko Online Sari" />
      <div style={{ height: 306, backgroundColor: warna.mailer, display: "flex", alignItems: "center", justifyContent: "center" }}>
        <Sarimbit warnaKain={olive ? "olive" : "krem"} />
      </div>
      <div style={{ padding: "26px 34px 0" }}>
        <div style={{ ...gayaJudul, fontSize: 52, color: warna.tinta }}>Sarimbit Ayu</div>
        <JudulKecil>Warna</JudulKecil>
        <div style={{ display: "flex", gap: 18 }}>
          <Pilihan w={269} dipilih={olive ? 1 : 0} warnaTitik={kain.olive.utama}>Olive</Pilihan>
          <Pilihan w={269} dipilih={0} warnaTitik={kain.mocca.utama}>Mocca</Pilihan>
        </div>
        <JudulKecil>Ukuran</JudulKecil>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 18 }}>
          {["Ayah L", "Ibu M", "Ibu L", "Anak 6"].map((u) => (
            <Pilihan key={u} w={269} dipilih={u === "Ibu M" && t >= KLIK.ukuran ? 1 : 0}>{u}</Pilihan>
          ))}
        </div>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginTop: 34 }}>
          <span style={{ ...gayaSemiPadat, fontSize: 38 }}>Jumlah</span>
          <div style={{ display: "flex", alignItems: "center", ...gayaSemiPadat, fontWeight: 700, fontSize: 50, gap: 34 }}>
            <span style={{ width: 82, height: 82, borderRadius: 12, border: `3px solid ${warna.mailerTua}`, boxSizing: "border-box", display: "flex", alignItems: "center", justifyContent: "center" }}>−</span>
            <span style={{ minWidth: 34, textAlign: "center", fontVariantNumeric: "tabular-nums" }}>{jumlah}</span>
            <span style={{ width: 82, height: 82, borderRadius: 12, backgroundColor: warna.navyLembut, color: warna.navy, display: "flex", alignItems: "center", justifyContent: "center" }}>+</span>
          </div>
        </div>
        <div style={{ ...gayaSemiPadat, fontWeight: 700, height: 92, marginTop: 32, borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 42, color: jumlah ? warna.kertas : tintaPudar(0.5), backgroundColor: jumlah ? warna.navy : warna.mailer }}>Keep Produk</div>
      </div>
    </div>
  );
};

/** Pelanggan mengubah pesanannya sendiri selama PO masih buka. */
const LayarUbah: React.FC<{ t: number }> = ({ t }) => {
  const keL = t >= KLIK.ganti;
  const simpan = t >= KLIK.simpan;
  return (
    <div style={{ position: "absolute", inset: 0, backgroundColor: warna.kertas }}>
      <KepalaToko judul="Pesanan saya" />
      <div style={{ padding: "22px 34px 0" }}>
        <div style={{ ...gayaJudul, fontSize: 44 }}>Sarimbit Ayu, Olive</div>
        <div style={{ display: "flex", gap: 18, marginTop: 20 }}>
          <Pilihan w={269} dipilih={keL ? 0 : 1}>Ibu M</Pilihan>
          <Pilihan w={269} dipilih={keL ? 1 : 0}>Ibu L</Pilihan>
        </div>
        <div style={{ ...gayaSemiPadat, fontWeight: 700, height: 88, marginTop: 20, borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 40, color: keL ? warna.kertas : tintaPudar(0.5), backgroundColor: keL ? warna.navy : warna.mailer }}>
          {simpan ? "Tersimpan" : "Simpan"}
        </div>
      </div>
    </div>
  );
};

const HP: React.FC<{ t: number }> = ({ t }) => {
  if (t < 15 || t > 35) return null;
  const S = 0.74;
  // denyut kecil tiap kali chat masuk ke layar
  const denyut = t > 16.3 && t < 17.7 ? Math.sin(t * 42) * 0.008 * tampilSelama(t, 16.3, 17.7) : 0;
  const p = lintasan(t, [
    [15.1, { x: 432, y: 1980, s: S, r: 8 }],
    [15.75, { x: 432, y: 508, s: S }],
    [A.cara, { x: 432, y: 508, s: S }],
    [22.4, { x: 432, y: 1980, s: S }],
    [28.9, { x: 296, y: 1980, s: 0.8 }],
    [29.6, { x: 296, y: 1122, s: 0.8 }],
    [34.25, { x: 296, y: 1122, s: 0.8 }],
    [34.85, { x: 296, y: 1980, s: 0.8 }],
  ]);
  const buka = maju01(t, 17.62, 0.42);
  return (
    <Benda p={{ ...p, s: p.s * (1 + denyut) }} w={660} h={1360} asal="0 0">
      <LayarHP jam={t < 25 ? "10.15" : "14.20"} latarLayar={buka > 0.96 ? warna.kertas : warna.navyGelap} warnaStatus={buka > 0.96 ? warna.tinta : warna.kertas} pantulan>
        {t < 18.1 ? (
          <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", transform: `scale(${1 + denyut * 14})` }}>
            <IkonChat ukuran={230} warnaIkon={warna.navyTerang} />
          </div>
        ) : null}
        <div style={{ position: "absolute", inset: "70px 0 0 0", overflow: "hidden" }}>
          <div style={{ position: "absolute", inset: 0, transform: `translateY(${(1 - buka) * 100}%)` }}>
          {t < 25 ? <LayarToko t={t} /> : <LayarUbah t={t} />}
          </div>
        </div>
      </LayarHP>
      {/* titik klik di koordinat layar HP (660 × 1360) */}
      {(
        [
          [KLIK.warna, 190, 676],
          [KLIK.ukuran, 470, 838],
          [KLIK.tambah[0], 578, 1046],
          [KLIK.tambah[1], 578, 1046],
          [KLIK.tambah[2], 578, 1046],
          [KLIK.ganti, 470, 330],
          [KLIK.simpan, 330, 436],
        ] as const
      ).map(([klik, x, y]) => (
        <div key={klik} style={{ position: "absolute", left: x, top: y, transform: "scale(1.35)" }}>
          <TitikKlik t={t} klik={klik} />
        </div>
      ))}
    </Benda>
  );
};

// ───────────────────────── Lembar rekap (adegan 5–8) ─────────────────────────

const REKAP: { warnaKain: WarnaKain; nama: string; pcs: number }[] = [
  { warnaKain: "olive", nama: "Olive · Ayah L", pcs: 24 },
  { warnaKain: "olive", nama: "Olive · Ibu M", pcs: 18 },
  { warnaKain: "olive", nama: "Olive · Ibu L", pcs: 21 },
  { warnaKain: "olive", nama: "Olive · Anak 6", pcs: 15 },
  { warnaKain: "mocca", nama: "Mocca · Ayah L", pcs: 12 },
  { warnaKain: "mocca", nama: "Mocca · Ibu M", pcs: 9 },
];
const PELANGGAN = [
  { nama: "Butik Aisyah", isi: "Olive: Ayah L ×8, Ibu M ×18", pcs: 26 },
  { nama: "Gamis Nia", isi: "Olive: Ayah L ×8, Ibu L ×11, Anak 6 ×5", pcs: 24 },
  { nama: "Rumah Sekar", isi: "Olive: Ayah L ×8, Ibu L ×10, Anak 6 ×10", pcs: 28 },
  { nama: "Griya Hana", isi: "Mocca: Ayah L ×12, Ibu M ×9", pcs: 21 },
];
const LEMBAR = { w: 820, h: 660 } as const;
const BARIS_LEMBAR = { awal: 160, tinggi: 68 } as const;
const MUAT = 23.4; // "jumlah tiap warna…"
const UBAH = { m: 32.8, l: 33.35 } as const;

const Lembar: React.FC<{ t: number }> = ({ t }) => {
  if (t < A.cara) return null;
  // dibalik ke Per Pelanggan lalu kembali: 0 = depan, 1 = belakang
  const balik = maju01(t, 27.15, 0.6, Easing.inOut(Easing.cubic)) - maju01(t, 29.0, 0.5, Easing.inOut(Easing.cubic));
  const c = Math.cos(balik * Math.PI);
  const belakang = c < 0;
  const tab = (nama: string, aktif: boolean) => (
    <div style={{ ...gayaSemiPadat, fontWeight: 700, flex: 1, height: 78, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 36, color: aktif ? warna.kertas : tintaPudar(0.6), backgroundColor: aktif ? warna.navy : warna.mailer }}>{nama}</div>
  );
  const p = lintasan(t, [
    [A.cara, { x: 266, y: 780, s: 0.3 }],
    [22.45, { x: 100, y: 800, s: 1, r: 0 }, 60],
    [29.0, { x: 100, y: 800 }],
    [29.6, { x: 141, y: 478, s: 0.92 }],
    [34.3, { x: 141, y: 478, s: 0.92 }],
    [34.95, { x: 100, y: 540, s: 1 }],
    [37.15, { x: 100, y: 540, s: 1 }],
    [37.85, { x: 640, y: 1190, s: 0.42, r: 7 }],
  ]);
  const cap = maju01(t, 35.45, 0.16, cepat);
  const total = REKAP.reduce((s, b, i) => s + Math.round(b.pcs * maju01(t, MUAT + i * 0.26, 0.6)), 0);
  return (
    <Benda p={p} w={LEMBAR.w} h={LEMBAR.h} asal="0 0">
      <div style={{ transform: `scaleX(${Math.max(0.02, Math.abs(c))}) skewY(${Math.sin(balik * Math.PI) * (belakang ? 5 : -5)}deg)` }}>
        <Kertas style={{ position: "relative", width: LEMBAR.w, height: LEMBAR.h, overflow: "hidden" }}>
          <div style={{ display: "flex" }}>
            {tab("Rekap Per Varian", !belakang)}
            {tab("Rekap Per Pelanggan", belakang)}
          </div>
          <div style={{ ...gayaJudul, position: "absolute", left: 34, top: 98, fontSize: 40, color: warna.tinta }}>PO Sarimbit Ayu</div>
          {belakang
            ? PELANGGAN.map((b, i) => (
                <div key={b.nama} style={{ position: "absolute", left: 34, right: 34, top: BARIS_LEMBAR.awal + i * 104, height: 104, display: "flex", alignItems: "center", justifyContent: "space-between", borderTop: `2px solid ${warna.mailerTua}`, opacity: maju01(t, 27.45 + i * 0.14, 0.3) }}>
                  <div>
                    <div style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 42 }}>{b.nama}</div>
                    <div style={{ ...gayaBadan, fontSize: 30, color: tintaPudar(0.72), marginTop: 2, whiteSpace: "nowrap" }}>{b.isi}</div>
                  </div>
                  <span style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 40, whiteSpace: "nowrap" }}>{b.pcs} pcs</span>
                </div>
              ))
            : REKAP.map((b, i) => {
                const ubah = b.nama === "Olive · Ibu M" ? { pada: UBAH.m, n: -1 } : b.nama === "Olive · Ibu L" ? { pada: UBAH.l, n: 1 } : null;
                const jadi = ubah && t >= ubah.pada ? ubah.n : 0;
                const sorot = ubah ? tampilSelama(t, ubah.pada - 0.05, A.hasil + 0.1, 0.18) : 0;
                const lompat = ubah ? Math.sin(Math.PI * maju01(t, ubah.pada, 0.34, (n) => n)) : 0;
                const n = Math.round(b.pcs * maju01(t, MUAT + i * 0.26, 0.6)) + jadi;
                return (
                  <div key={b.nama} style={{ position: "absolute", left: 0, right: 0, padding: "0 34px", top: BARIS_LEMBAR.awal + i * BARIS_LEMBAR.tinggi, height: BARIS_LEMBAR.tinggi, display: "flex", alignItems: "center", justifyContent: "space-between", boxSizing: "border-box", borderTop: `2px solid ${warna.mailerTua}`, backgroundColor: `rgba(109,102,222,${0.2 * sorot})` }}>
                    <span style={{ display: "flex", alignItems: "center", gap: 20, ...gayaBadan, fontWeight: 500, fontSize: 40 }}>
                      <span style={{ width: 34, height: 34, borderRadius: 6, backgroundColor: kain[b.warnaKain].utama }} />
                      {b.nama}
                    </span>
                    <span style={{ display: "flex", alignItems: "center", gap: 18, ...gayaSemiPadat, fontWeight: 700, fontSize: 42, fontVariantNumeric: "tabular-nums" }}>
                      {jadi ? (
                        <span style={{ fontSize: 34, color: warna.kertas, backgroundColor: warna.navy, borderRadius: 6, padding: "5px 12px", opacity: sorot }}>{jadi > 0 ? "+1" : "−1"}</span>
                      ) : null}
                      <span style={{ display: "inline-block", transform: `scale(${1 + 0.35 * lompat})`, transformOrigin: "100% 50%" }}>{n} pcs</span>
                    </span>
                  </div>
                );
              })}
          <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 84, padding: "0 34px", boxSizing: "border-box", display: "flex", alignItems: "center", justifyContent: "space-between", backgroundColor: warna.navyLembut, ...gayaSemiPadat, fontWeight: 700, fontSize: 44, color: warna.navy, fontVariantNumeric: "tabular-nums" }}>
            <span>Total</span>
            <span>{belakang ? 99 : total} pcs</span>
          </div>
          {cap > 0 ? (
            <div style={{ position: "absolute", inset: 0, backgroundColor: "rgba(255,255,255,0.45)", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <Cap p={cap} ukuran={112} miring={-9}>PO ditutup</Cap>
            </div>
          ) : null}
        </Kertas>
      </div>
    </Benda>
  );
};

/** Label ukuran yang terbang dari HP pelanggan ke lembar rekap. */
const PindahUkuran: React.FC<{ t: number }> = ({ t }) => {
  if (t < 32.15 || t > 33.5) return null;
  const barisY = (i: number) => 478 + 0.92 * (BARIS_LEMBAR.awal + (i + 0.5) * BARIS_LEMBAR.tinggi) - 40;
  const p = lintasan(t, [
    [32.15, { x: 640, y: 1290, s: 0.6 }],
    [UBAH.m, { x: 560, y: barisY(1) }, 50],
    [UBAH.m + 0.22, { x: 560, y: barisY(1) }],
    [UBAH.l, { x: 560, y: barisY(2) }],
  ]);
  return (
    <Benda p={{ ...p, o: 1 - maju01(t, UBAH.l, 0.15) }} w={110} h={80}>
      <div style={{ ...gayaJudul, height: 80, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 50, color: warna.kertas, backgroundColor: warna.navy, border: `4px solid ${warna.kertas}`, boxSizing: "border-box", borderRadius: 10, boxShadow: "0 16px 30px -8px rgba(8,6,40,0.7)" }}>{t < UBAH.m + 0.12 ? "M" : "L"}</div>
    </Benda>
  );
};

const TombolUnduh: React.FC<{ t: number }> = ({ t }) => {
  const klik = 36.25;
  const masuk = taruh(t, 35.75, 0.35);
  const keluar = maju01(t, 37.05, 0.3, cepat);
  if (masuk <= 0 || keluar >= 1) return null;
  const sudah = t >= klik + 0.1;
  const tekan = 1 - 0.05 * Math.max(0, 1 - Math.abs(t - klik) / 0.1);
  return (
    <div style={{ position: "absolute", left: 210, top: 1250 + keluar * 500, width: 600, transform: `scale(${(0.7 + 0.3 * masuk) * tekan})`, opacity: Math.min(1, masuk * 2) }}>
      <div style={{ ...gayaSemiPadat, fontWeight: 700, height: 124, borderRadius: 14, display: "flex", alignItems: "center", justifyContent: "center", gap: 22, fontSize: 52, color: sudah ? warna.tinta : warna.navy, backgroundColor: sudah ? warna.stabilo : warna.kertas, boxShadow: "0 22px 40px -14px rgba(8,6,40,0.8)" }}>
        <svg width="50" height="50" viewBox="0 0 50 50" fill="none" stroke="currentColor" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
          {sudah ? <path d="M9 27 L20 38 L41 13" /> : <path d="M25 7 L25 32 M14 22 L25 33 L36 22 M9 43 L41 43" />}
        </svg>
        {sudah ? "Rekap terunduh" : "Download PDF"}
      </div>
      <div style={{ position: "absolute", left: 300, top: 78, transform: "scale(1.2)" }}>
        <TitikKlik t={t} klik={klik} />
      </div>
    </div>
  );
};

// ───────────────────────── Sari ─────────────────────────

const SariDiMeja: React.FC<{ t: number }> = ({ t }) => {
  const p = lintasan(t, [
    [15.15, { x: 345, y: 555, s: 1.45 }],
    [15.85, { x: 34, y: 640, s: 1.38 }],
    [A.cara, { x: 34, y: 640, s: 1.38 }],
    [22.35, { x: 367, y: 515, s: 1.1 }],
    [28.95, { x: 367, y: 515, s: 1.1 }],
    [29.4, { x: 367, y: 1130, s: 1.1 }],
    [37.2, { x: 345, y: 1130, s: 1.45 }],
    [37.85, { x: 345, y: 640, s: 1.45 }],
  ]);
  let raut: RautSari = "lelah";
  if (t < A.masalah) raut = "kaget";
  else if (t >= 10.7 && t < 12.02) raut = "senang";
  else if (t >= 12.02 && t < 13.7) raut = "kaget";
  else if (t >= 15.5 && t < 17.75) raut = "kaget";
  else if (t >= 17.75 && t < 37) raut = "senang";
  else if (t >= 37) raut = "tidur";
  // mata mengikuti yang sedang terjadi: chat di bawah, tabel, lalu layar HP di kanannya
  const lirik = t < A.masalah ? Math.sin(t * 7) : t < 10.3 ? Math.sin(t * 2.6) * 0.8 : t > 15.4 && t < 21.7 ? 1 : 0;
  const lirikY = t < 21.7 ? 0.8 : t < 29 ? 1 : 0;
  const kedip = t > 2 && t < 37 ? Math.max(0, 1 - Math.abs((t % 2.9) - 1.4) / 0.08) : 0;
  const tepuk = maju01(t, 13.35, 0.2, cepat) - maju01(t, 15.0, 0.35);
  const getar = t > 13.55 && t < 13.85 ? Math.sin((t - 13.55) * 60) * 3 : 0;
  const napas = Math.sin(t * 1.7) * 3;
  return (
    <Benda p={{ ...p, x: p.x + getar, y: p.y + napas }} w={UKURAN_SARI.w} h={UKURAN_SARI.h} asal="0 0">
      <Sari raut={raut} lirik={lirik} lirikY={lirikY} kedip={kedip} miring={t < 2 ? Math.sin(t * 6) * 2 : tepuk * -7} tepuk={tepuk} rebah={maju01(t, 37.2, 0.6)} />
    </Benda>
  );
};

/** Huruf z melayang pelan saat Sari tidur. */
const Dengkur: React.FC<{ t: number }> = ({ t }) =>
  t < 38.3 ? null : (
    <>
      {[0, 1, 2].map((i) => {
        const u = ((t - 38.3 + i * 0.75) % 2.25) / 2.25;
        return t - 38.3 < (2 - i) * 0.75 && u > 0.67 ? null : (
          <div key={i} style={{ ...gayaJudul, position: "absolute", left: 690 + u * 90, top: 700 - u * 190, fontSize: 48 + u * 44, color: warna.kertas, opacity: Math.sin(Math.PI * u) * 0.9 }}>
            z
          </div>
        );
      })}
    </>
  );

// ───────────────────────── Panggung ─────────────────────────

const Meja = memo(() => (
  <div style={{ position: "absolute", left: -400, right: -400, top: MEJA_Y, height: 1400, backgroundColor: "#120E4A" }}>
    <div style={{ height: 12, backgroundColor: warna.navyTerang }} />
    <div style={{ height: 36, backgroundColor: "#1D1870" }} />
  </div>
));
Meja.displayName = "Meja";

const Panggung: React.FC<{ t: number }> = ({ t }) => {
  // kamera: maju pelan selama masalah, tersentak saat chat mendarat, menjauh di ajakan
  const dekat = interpolate(t, [2.5, 11.9], [1, 1.045], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) - 0.045 * maju01(t, 15.1, 0.6);
  const mundur = maju01(t, A.ajakan, 1.4, Easing.inOut(Easing.cubic));
  const sentak = t > 12.02 && t < 12.45 ? Math.sin((t - 12.02) * 75) * 16 * (1 - (t - 12.02) / 0.43) : 0;
  const sentakCap = t > 35.6 && t < 35.85 ? Math.sin((t - 35.6) * 75) * 7 * (1 - (t - 35.6) / 0.25) : 0;
  const nyala = t < 37.45 ? 1 : 0;
  const jam = lintasan(t, [
    [1.9, { x: 76, y: 160, o: 1 }],
    [2.4, { x: 76, y: 520, o: 1 }],
    [15.1, { x: 76, y: 520 }],
    [15.6, { x: 76, y: -260 }],
    [37.3, { x: 76, y: -260 }],
    [37.9, { x: 76, y: 520 }],
  ]);
  const lampu = lintasan(t, [
    [15.1, { x: 772, y: 704 }],
    [15.6, { x: 1500, y: 704 }],
    [37.0, { x: 1500, y: 704 }],
    [37.4, { x: 772, y: 704 }],
  ]);
  const tabelU = maju01(t, 16.55, 0.7, cepat);
  const tabelP = lintasan(t, [
    [2.05, { x: TABEL.x, y: 1980, r: 6 }],
    [2.6, { x: TABEL.x, y: TABEL.y }],
  ]);
  return (
    <AbsoluteFill style={{ transform: `translate(${sentak * 0.4}px, ${sentak + sentakCap}px) scale(${dekat - 0.2 * mundur})`, transformOrigin: "510px 1180px" }}>
      {t < 2 ? null : (
        <Benda p={jam} w={210} h={210}>
          <JamDinding jam={22} detik={t} />
        </Benda>
      )}
      {t < 2 ? null : (
        <Benda p={lampu} w={240} h={420}>
          <LampuMeja nyala={nyala} />
        </Benda>
      )}
      <SariDiMeja t={t} />
      <Meja />
      {t > 37 ? <AbsoluteFill style={{ inset: -400, width: "auto", height: "auto", backgroundColor: "#0A0730", opacity: 0.42 * maju01(t, 37.45, 0.12) }} /> : null}
      {t > 2 && t < 17.3 ? (
        <Benda p={tabelU > 0 ? tersedot({ x: tabelP.x, y: tabelP.y, r: 0, s: 1, o: 1 }, TABEL.w, TABEL.h, tabelU, 1) : tabelP} w={TABEL.w} h={TABEL.h}>
          <Tabel t={t} />
        </Benda>
      ) : null}
      <HP t={t} />
      <TumpukanChat t={t} />
      <AngkaRontok t={t} />
      <ChatDisalin t={t} />
      <PenaSari t={t} />
      <ChatGanti t={t} />
      <Lembar t={t} />
      <PindahUkuran t={t} />
      <TombolUnduh t={t} />
      {t > 29.5 && t < 34.5 ? (
        <div style={{ position: "absolute", left: 70, top: 1176, opacity: tampilSelama(t, 29.6, 34.3) }}>
          <LabelOrang nama="Pelanggan" />
        </div>
      ) : null}
      <Dengkur t={t} />
    </AbsoluteFill>
  );
};

// ───────────────────────── Suara ─────────────────────────

const Efek: React.FC<{ berkas: string; pada: number; volume: number; laju?: number }> = ({ berkas, pada, volume, laju = 1 }) => (
  <Sequence from={detik(pada)} durationInFrames={detik(1.6)} layout="none">
    <Audio src={staticFile(`sfx/${berkas}.wav`)} volume={volume} playbackRate={laju} />
  </Sequence>
);

const EFEK: [berkas: string, pada: number, volume: number, laju?: number][] = [
  // hook: pop chat makin rapat
  ...[0.05, 0.34, 0.6, 0.83, 1.03, 1.2, 1.35, 1.48, 1.6, 1.7, 1.8].map((p, i) => ["langkah", p, 0.16, 0.9 + i * 0.05] as [string, number, number, number]),
  ["kertas", 2.1, 0.35],
  // menyalin: satu ketikan per sel
  ...BARIS_TABEL.flatMap((b) => b.isi.map(([, p]) => ["ketuk", p, 0.14] as [string, number, number])),
  ["jatuh", 12.0, 0.6],
  ...[12.95, 13.12, 13.3].map((p, i) => ["ketuk", p, 0.16, 0.7 - i * 0.08] as [string, number, number, number]),
  ["cap", 13.53, 0.35, 1.3],
  ["sedot", 15.95, 0.42],
  ["langkah", 17.6, 0.3, 0.8],
  ["ketuk", KLIK.warna, 0.25],
  ["ketuk", KLIK.ukuran, 0.25],
  ...KLIK.tambah.map((p) => ["ketuk", p, 0.22, 1.1] as [string, number, number, number]),
  ["kertas", 21.75, 0.35],
  ["kertas", 27.15, 0.4],
  ["kertas", 29.0, 0.3],
  ["ketuk", KLIK.ganti, 0.25],
  ["ketuk", KLIK.simpan, 0.25],
  ["langkah", UBAH.m, 0.28, 0.85],
  ["langkah", UBAH.l, 0.28, 1.1],
  ["cap", 35.6, 0.6],
  ["ketuk", 36.25, 0.25],
  ["saklar", 37.42, 0.5],
];

export const RekapPoDariChat: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  const sub = maju01(t, 41.85, 0.35, lembut);
  return (
    <Latar varian="navy">
      <Panggung t={t} />
      <Judul t={t} dari={-1} sampai={1.98} baris={["Masih rekap PO", "dari chat?"]} stabilo="chat?" ukuran={112} />
      <Judul t={t} dari={2.35} sampai={10.2} baris={["Jam 22.00, masih", "menyalin pesanan"]} stabilo="22.00," />
      <Judul t={t} dari={10.6} sampai={11.95} baris={["Sudah hampir", "selesai..."]} />
      <Judul t={t} dari={13.65} sampai={15.15} baris={["Hitung lagi", "dari awal"]} stabilo="awal" ukuran={112} />
      <Judul t={t} dari={15.55} sampai={21.65} baris={["Pelanggan pesan sendiri", "di toko online"]} stabilo="sendiri" ukuran={74} />
      <Judul t={t} dari={22.05} sampai={25.65} baris={["Tiap warna dan ukuran", "sudah dihitung"]} stabilo="dihitung" ukuran={76} />
      <Judul t={t} dari={25.75} sampai={28.95} baris={["Mau tahu siapa", "pesan apa?"]} ukuran={92} />
      <Judul t={t} dari={29.4} sampai={34.3} baris={["Ganti ukuran?", "Angkanya ikut berubah"]} stabilo="berubah" ukuran={76} />
      <Judul t={t} dari={34.65} sampai={37.2} baris={["PO ditutup,", "rekapnya sudah ada"]} ukuran={84} />
      <Judul t={t} dari={37.4} sampai={39.85} baris={["Jam 22.00,", "Sari sudah tidur"]} stabilo="tidur" />
      <Judul t={t} dari={40.2} sampai={A.akhir + 1} baris={["Mau rekap PO", "seperti ini?"]} stabilo="ini?" ukuran={108} />
      <div style={{ ...gayaSemiPadat, position: "absolute", left: 60, width: 900, top: 500, textAlign: "center", fontSize: 58, color: warna.kertas, opacity: sub, transform: `translateY(${(1 - sub) * 24}px)` }}>Chat kami, demonya gratis.</div>
      <Audio src={staticFile("suara/konten/R01-rekap-po-dari-chat-narasi-laras.mp3")} />
      {EFEK.map(([berkas, pada, volume, laju], i) => (
        <Efek key={i} berkas={berkas} pada={pada} volume={volume} laju={laju} />
      ))}
      <SisipOutro setelah={DURASI_ISI} />
    </Latar>
  );
};
