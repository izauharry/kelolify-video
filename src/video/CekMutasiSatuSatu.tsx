/**
 * R03 · Cek mutasi satu-satu — naskah: `naskah/R03-cek-mutasi-satu-satu.md`. Episode 3 serial "Sehari Jadi Admin PO".
 * Satu jam `t` (detik) mengikuti kata di narasi jadi. Kejutannya: dua nominal kembar berputar seperti mesin angka dan
 * berhenti di angka yang berbeda. Aplikasi bank ditulis "m-Banking", tanpa logo; bank hanya disebut namanya.
 */
import { memo } from "react";
import { AbsoluteFill, Audio, Easing, random, staticFile, useCurrentFrame } from "remotion";
import { detik, FPS, gayaBadan, gayaJudul, gayaSemiPadat, tintaPudar, warna } from "../brand";
import { durasiDenganOutro, IkonBank, IkonKelolify, Kertas, Latar, LayarHP, SisipOutro } from "../komponen";
import { Benda, Cap, LabelOrang, LampuMeja, lintasan, maju01, type RautSari, Sari, tampilSelama, taruh, TitikKlik, UKURAN_SARI } from "../komponen/analogi";
import { BarisAjakan, cepat, ChatBesar, DaftarEfek, type EfekSuara, halus, Judul, KepalaToko, Meja, TombolHP } from "./reels/bersama";

/** Awal adegan dari jeda di `R03-cek-mutasi-satu-satu-narasi-laras.mp3` (40,49 dtk). */
const A = { masalah: 2.45, puncak: 10.9, balik: 15.15, cara: 20.85, hasil: 31.0, ajakan: 36.95, akhir: 40.9 } as const;
const DURASI_ISI = detik(A.akhir);
export const DURASI_CEK_MUTASI = durasiDenganOutro(DURASI_ISI);

// ───────────────────────── Dua HP raksasa (adegan 1–2) ─────────────────────────

const CHAT_LAMA: [string, string][] = [
  ["Rumah Sekar", "Kak, masih ada?"],
  ["Griya Hana", "Oke, aku bayar ya"],
  ["Toko Salma", "Rekeningnya mana?"],
  ["Dinda Store", "Total berapa, Kak?"],
  ["Hijab Rania", "Sudah aku kirim"],
  ["Omah Batik", "Tolong dicek, Kak"],
];

const LayarChat = memo(() => (
  <div style={{ position: "absolute", inset: "70px 0 0 0", backgroundColor: warna.mailer }}>
    <KepalaToko judul="Chat" />
    {CHAT_LAMA.map(([nama, isi]) => (
      <div key={nama} style={{ display: "flex", alignItems: "center", gap: 24, height: 168, padding: "0 30px", backgroundColor: warna.kertas, borderBottom: `3px solid ${warna.mailer}` }}>
        <span style={{ ...gayaJudul, width: 92, height: 92, borderRadius: 46, flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 44, color: warna.navy, backgroundColor: warna.navyLembut }}>{nama[0]}</span>
        <span>
          <div style={{ ...gayaSemiPadat, fontSize: 42, whiteSpace: "nowrap" }}>{nama}</div>
          <div style={{ ...gayaBadan, fontSize: 36, color: tintaPudar(0.65), whiteSpace: "nowrap" }}>{isi}</div>
        </span>
      </div>
    ))}
  </div>
));
LayarChat.displayName = "LayarChat";

const MUTASI = Array.from({ length: 34 }, (_, i) => ({
  jam: `${String(20 - Math.floor(i / 4)).padStart(2, "0")}.${String(58 - ((i * 13) % 58)).padStart(2, "0")}`,
  nominal: 50_000 * (1 + Math.floor(random(`mut${i}`) * 12)),
}));

const LayarMutasi: React.FC<{ gulir: number }> = ({ gulir }) => (
  <div style={{ position: "absolute", inset: "70px 0 0 0", overflow: "hidden", backgroundColor: warna.kertas }}>
    <div style={{ transform: `translateY(${98 - gulir}px)` }}>
      {MUTASI.map((m, i) => (
        <div key={i} style={{ height: 138, padding: "0 34px", display: "flex", alignItems: "center", justifyContent: "space-between", borderBottom: `3px solid ${warna.mailer}` }}>
          <span>
            <div style={{ ...gayaSemiPadat, fontSize: 40 }}>Dana masuk</div>
            <div style={{ ...gayaBadan, fontSize: 34, color: tintaPudar(0.6) }}>{m.jam}</div>
          </span>
          <span style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 44, fontVariantNumeric: "tabular-nums" }}>Rp{m.nominal.toLocaleString("id-ID")}</span>
        </div>
      ))}
    </div>
    <div style={{ position: "absolute", top: 0, left: 0, right: 0, display: "flex", alignItems: "center", gap: 20, height: 98, padding: "0 30px", ...gayaJudul, fontSize: 46, color: warna.kertas, backgroundColor: warna.tinta }}>
      <IkonBank ukuran={58} />
      m-Banking
    </div>
  </div>
);

/** Detik Sari berada di sisi kiri (chat) atau kanan (m-Banking); di antaranya ia berlari. */
const LARI: [detik: number, x: number][] = [
  [-0.4, 90], [0.15, 620], [0.45, 620], [0.95, 90], [1.2, 90], [1.7, 620], [2.0, 620], [2.45, 110],
  [4.1, 110], [4.65, 620], [6.35, 620], [6.9, 110], [7.35, 110], [7.75, 620], [8.35, 620], [8.8, 110], [10.85, 110], [11.25, 345],
];

const DuaHP: React.FC<{ t: number }> = ({ t }) => {
  if (t > 11.6) return null;
  const S = 0.86;
  const buyar = maju01(t, 10.8, 0.5, cepat);
  const goyang = (fase: number) => Math.sin(t * 2.4 + fase) * 5;
  const gulir = 3300 * maju01(t, 4.7, 1.55, halus) + 900 * maju01(t, 7.85, 0.5, halus) + t * 14;
  return (
    <>
      <Benda p={{ x: -196 - buyar * 700, y: 610 + goyang(0), s: S, r: -3 }} w={660} h={1360} asal="0 0">
        <LayarHP jam="21.04" latarLayar={warna.kertas}>
          <LayarChat />
        </LayarHP>
      </Benda>
      <Benda p={{ x: 680 + buyar * 700, y: 580 + goyang(2), s: S, r: 3 }} w={660} h={1360} asal="0 0">
        <LayarHP jam="21.04" latarLayar={warna.kertas}>
          <LayarMutasi gulir={gulir} />
        </LayarHP>
      </Benda>
    </>
  );
};

const CHAT_MASUK = [
  { nama: "Gamis Nia", pesan: "Kak, sudah transfer ya", pada: 2.62, x: 60, y: 1196, w: 760, ukuran: 60 },
  { nama: "Butik Aisyah", pesan: "Kak, sudah transfer ya", pada: 8.75, x: 150, y: 1070, w: 720, ukuran: 56 },
  { nama: "Omah Batik", pesan: "Sudah transfer, Kak", pada: 9.2, x: 70, y: 950, w: 690, ukuran: 56 },
  { nama: "Kios Melati", pesan: "Sudah kutransfer ya", pada: 9.65, x: 230, y: 832, w: 690, ukuran: 56 },
];

const ChatMasukSemua: React.FC<{ t: number }> = ({ t }) => (
  <>
    {CHAT_MASUK.map((c, i) => {
      if (t < c.pada - 0.2 || t > 11.6) return null;
      const jatuh = maju01(t, c.pada - 0.2, 0.2, cepat);
      const buyar = maju01(t, 10.75 + i * 0.04, 0.5, cepat);
      return (
        <Benda key={c.nama} p={{ x: c.x, y: c.y + buyar * 1200, r: (i % 2 ? 2.4 : -2.4) + buyar * 20, s: 1.6 - 0.6 * jatuh, o: Math.min(1, jatuh * 3) }} w={c.w} h={170}>
          <ChatBesar nama={c.nama} pesan={c.pesan} w={c.w} ukuran={c.ukuran} />
        </Benda>
      );
    })}
  </>
);

/** Garis kecepatan di belakang Sari, hanya selama ia berlari. */
const GarisLari: React.FC<{ x: number; laju: number }> = ({ x, laju }) =>
  Math.abs(laju) < 350 ? null : (
    <>
      {[0, 1, 2].map((i) => (
        <div key={i} style={{ position: "absolute", left: laju > 0 ? x - 130 - i * 26 : x + 330 + i * 26, top: 770 + i * 84, width: 130 - i * 14, height: 11, borderRadius: 6, backgroundColor: warna.kertas, opacity: Math.min(0.75, Math.abs(laju) / 1800) }} />
      ))}
    </>
  );

// ───────────────────────── Dua transfer kembar (adegan 3–4) ─────────────────────────

/** Satu roda angka: berputar dari `dari` ke `ke` lewat `putaran` keliling, berhenti pada detik `berhenti`. */
const Roda: React.FC<{ t: number; dari: number; ke: number; mulai: number; berhenti: number; putaran: number }> = ({ t, dari, ke, mulai, berhenti, putaran }) => {
  const p = maju01(t, mulai, berhenti - mulai, Easing.bezier(0.3, 0, 0.25, 1));
  const posisi = dari + (putaran * 10 + ke - dari) * p;
  const bawah = Math.floor(posisi);
  const sisa = posisi - bawah;
  return (
    <span style={{ display: "inline-block", position: "relative", width: "0.65em", height: "1.16em", overflow: "hidden", verticalAlign: "bottom" }}>
      {[0, 1].map((k) => (
        <span key={k} style={{ position: "absolute", left: 0, right: 0, textAlign: "center", lineHeight: "1.16em", transform: `translateY(${(k - sisa) * 116}%)`, height: "1em" }}>{(bawah + k) % 10}</span>
      ))}
    </span>
  );
};

const KartuDana: React.FC<{ t: number; ke: [number, number, number]; mulai: number; geserSapu: number }> = ({ t, ke, mulai, geserSapu }) => {
  const sapu = maju01(t, geserSapu, 0.35);
  return (
    <Kertas style={{ width: 800, height: 196, boxSizing: "border-box", padding: "24px 36px", borderLeft: `14px solid ${warna.navyTerang}` }}>
      <div style={{ ...gayaBadan, fontWeight: 500, fontSize: 36, color: tintaPudar(0.7) }}>Dana masuk, 21.04</div>
      <div style={{ ...gayaJudul, fontSize: 100, lineHeight: 1.16, letterSpacing: 0, fontVariantNumeric: "tabular-nums", whiteSpace: "nowrap" }}>
        Rp250.
        <span style={{ position: "relative", display: "inline-block" }}>
          <span style={{ position: "absolute", inset: "6px -10px 2px", backgroundColor: warna.stabilo, transform: `scaleX(${sapu})`, transformOrigin: "0 50%" }} />
          <span style={{ position: "relative" }}>
            {ke.map((n, i) => (
              <Roda key={i} t={t} dari={0} ke={n} mulai={mulai} berhenti={mulai + 1.15 + i * 0.22} putaran={2 + i} />
            ))}
          </span>
        </span>
      </div>
    </Kertas>
  );
};

const Kembar: React.FC<{ t: number }> = ({ t }) => {
  if (t < 10.9 || t > 21.6) return null;
  const satu = lintasan(t, [
    [11.0, { x: -900, y: 990, r: -8 }],
    [11.4, { x: 110, y: 990, r: -1.5 }],
    [A.cara, { x: 110, y: 990, r: -1.5 }],
    [21.4, { x: -900, y: 990, r: -10 }],
  ]);
  const dua = lintasan(t, [
    [11.45, { x: 1100, y: 1218, r: 8 }],
    [11.85, { x: 110, y: 1218, r: 1.5 }],
    [A.cara, { x: 110, y: 1218, r: 1.5 }],
    [21.4, { x: 1100, y: 1218, r: 10 }],
  ]);
  const tanya = maju01(t, 13.45, 0.24, cepat);
  const hilang = maju01(t, 15.3, 0.3, cepat);
  return (
    <>
      <Benda p={satu} w={800} h={196}><KartuDana t={t} ke={[1, 3, 7]} mulai={16.15} geserSapu={18.4} /></Benda>
      <Benda p={dua} w={800} h={196}><KartuDana t={t} ke={[2, 0, 8]} mulai={16.4} geserSapu={18.7} /></Benda>
      {tanya > 0 && hilang < 1 ? (
        <div style={{ ...gayaJudul, position: "absolute", left: 690, top: 985 - hilang * 260, width: 260, textAlign: "center", fontSize: 400, lineHeight: 1, color: warna.stabilo, textShadow: "0 18px 40px rgba(8,6,40,0.75)", opacity: Math.min(1, tanya * 3) * (1 - hilang), transform: `rotate(${10 + Math.sin(t * 5) * 3}deg) scale(${1.9 - 0.9 * tanya})` }}>?</div>
      ) : null}
      {t > 19.3 ? (
        <Benda p={{ x: 560, y: 1428, s: taruh(t, 19.4, 0.35), o: 1 - maju01(t, 20.7, 0.2) }} w={350} h={74} asal="50% 0">
          <div style={{ ...gayaSemiPadat, fontWeight: 700, height: 74, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 44, borderRadius: 6, color: warna.tinta, backgroundColor: warna.stabilo }}>kode unik</div>
        </Benda>
      ) : null}
    </>
  );
};

// ───────────────────────── Caranya: bukti dan pencocokan (adegan 5) ─────────────────────────

const KLIK = { kirim: 22.5 } as const;
const HP5 = { s: 0.62, y: 500, kiri: 58, kanan: 540 } as const;
/** Garis pencocokan: dari ujung nominal di HP pelanggan ke awal nominal di HP admin (koordinat panggung). */
const GARIS = { x1: 362, x2: 546, y: 717 } as const;

const NominalBesar: React.FC<{ sorot: number }> = ({ sorot }) => (
  <span style={{ position: "relative", ...gayaJudul, fontSize: 80, letterSpacing: "-0.02em", fontVariantNumeric: "tabular-nums", whiteSpace: "nowrap" }}>
    Rp250.
    <span style={{ position: "relative" }}>
      <span style={{ position: "absolute", inset: "2px -5px", backgroundColor: warna.stabilo, transform: `scaleX(${sorot})`, transformOrigin: "0 50%" }} />
      <span style={{ position: "relative" }}>137</span>
    </span>
  </span>
);

const LayarBukti: React.FC<{ t: number }> = ({ t }) => {
  const terkirim = t >= KLIK.kirim + 0.1;
  const foto = maju01(t, 21.75, 0.35);
  return (
    <div style={{ position: "absolute", inset: "70px 0 0 0", backgroundColor: warna.kertas }}>
      <KepalaToko judul="Toko Online Sari" />
      <div style={{ padding: "36px 36px 0" }}>
        <div style={{ ...gayaSemiPadat, fontSize: 44, color: tintaPudar(0.7) }}>Tagihan Gamis Nia</div>
        <div style={{ marginTop: 40 }}><NominalBesar sorot={maju01(t, 27.5, 0.35)} /></div>
        <div style={{ ...gayaSemiPadat, fontSize: 44, marginTop: 52 }}>Bukti transfer</div>
        <div style={{ height: 380, marginTop: 20, borderRadius: 14, border: `4px dashed ${warna.mailerTua}`, boxSizing: "border-box", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden" }}>
          <div style={{ width: 300, height: 320, boxSizing: "border-box", padding: "30px 28px", backgroundColor: warna.navyLembut, borderRadius: 8, opacity: foto, transform: `translateY(${(1 - foto) * 260}px)` }}>
            <div style={{ ...gayaSemiPadat, fontSize: 40, color: warna.navy }}>Transfer</div>
            <div style={{ ...gayaSemiPadat, fontSize: 40, color: warna.navy }}>berhasil</div>
            {[1, 0.7, 0.85].map((w, i) => (
              <div key={i} style={{ height: 14, width: `${w * 100}%`, marginTop: i ? 20 : 36, borderRadius: 7, backgroundColor: warna.mailerTua }} />
            ))}
          </div>
        </div>
        <TombolHP tinggi={118} style={{ marginTop: 34, fontSize: 48, ...(terkirim ? { color: warna.navy, backgroundColor: warna.navyLembut } : {}) }}>{terkirim ? "Bukti terkirim" : "Kirim bukti"}</TombolHP>
      </div>
    </div>
  );
};

const LayarAdmin: React.FC<{ t: number }> = ({ t }) => {
  const masuk = maju01(t, 24.45, 0.4);
  const cocok = maju01(t, 28.95, 0.3);
  const cari = t > 25.6 && t < 28.95;
  const baris = (label: string, pada: number) => {
    const p = maju01(t, pada, 0.25);
    return (
      <div style={{ ...gayaSemiPadat, fontSize: 44, display: "flex", alignItems: "center", gap: 22, height: 88, opacity: 0.35 + 0.65 * p }}>
        <span style={{ width: 54, height: 54, borderRadius: 27, display: "flex", alignItems: "center", justifyContent: "center", backgroundColor: p > 0.5 ? warna.navy : warna.mailerTua }}>
          <svg width="32" height="32" viewBox="0 0 32 32" fill="none" stroke={warna.kertas} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M6 17 L13 24 L26 9" /></svg>
        </span>
        {label}
      </div>
    );
  };
  return (
    <div style={{ position: "absolute", inset: "70px 0 0 0", backgroundColor: warna.mailer }}>
      <div style={{ height: 98, display: "flex", alignItems: "center", gap: 20, padding: "0 30px", ...gayaJudul, fontSize: 46, color: warna.navy, backgroundColor: warna.kertas }}>
        <IkonKelolify ukuran={60} />
        Kelolify Admin
      </div>
      <div style={{ margin: "36px 20px 0", padding: "0 16px 30px", backgroundColor: warna.kertas, borderRadius: 16, opacity: masuk, transform: `translateY(${(1 - masuk) * -160}px)` }}>
        <div style={{ ...gayaSemiPadat, fontSize: 44, color: tintaPudar(0.7) }}>Dana masuk</div>
        <div style={{ marginTop: 40 }}><NominalBesar sorot={maju01(t, 28.0, 0.35)} /></div>
        <div style={{ marginTop: 44 }}>
          {baris("Bukti sudah ada", 26.2)}
          {baris("Bank cocok", 26.95)}
          {baris("Nominal cocok", 28.45)}
        </div>
        <TombolHP tinggi={118} aktif={cocok > 0.5} style={{ marginTop: 30, fontSize: 46 }}>{cocok > 0.5 ? "Cocok" : cari ? "Mencocokkan" + ".".repeat(1 + (Math.floor(t * 4) % 3)) : "Mengecek"}</TombolHP>
      </div>
    </div>
  );
};

const Caranya: React.FC<{ t: number }> = ({ t }) => {
  if (t < 20.8 || t > 31.8) return null;
  const pose = (x: number, mulai: number) =>
    lintasan(t, [
      [mulai, { x, y: 1980, s: HP5.s, r: x < 300 ? -6 : 6 }],
      [mulai + 0.6, { x, y: HP5.y, s: HP5.s }],
      [30.9, { x, y: HP5.y, s: HP5.s }],
      [31.45, { x, y: 1990, s: HP5.s }],
    ]);
  const garis = maju01(t, 27.7, 0.7, halus);
  const kertas = lintasan(t, [
    [28.7, { x: 180, y: 1990, r: 8 }],
    [29.3, { x: 180, y: 1218, r: -2 }],
    [30.9, { x: 180, y: 1218, r: -2 }],
    [31.45, { x: 90, y: 1250, r: -4, s: 0.62 }],
  ]);
  const cap = maju01(t, 29.72, 0.16, cepat);
  return (
    <>
      <Benda p={pose(HP5.kiri, 20.95)} w={660} h={1360} asal="0 0">
        <LayarHP jam="21.04" latarLayar={warna.kertas}><LayarBukti t={t} /></LayarHP>
        <div style={{ position: "absolute", left: 330, top: 1058, transform: "scale(1.6)" }}><TitikKlik t={t} klik={KLIK.kirim} /></div>
      </Benda>
      <Benda p={pose(HP5.kanan, 23.75)} w={660} h={1360} asal="0 0">
        <LayarHP jam="21.05" latarLayar={warna.kertas}><LayarAdmin t={t} /></LayarHP>
      </Benda>
      {t > 21.2 && t < 31.1 ? (
        <>
          <div style={{ position: "absolute", left: 76, top: 452, opacity: tampilSelama(t, 21.5, 30.95) }}><LabelOrang nama="Pelanggan" /></div>
          <div style={{ position: "absolute", left: 690, top: 452, opacity: tampilSelama(t, 24.3, 30.95) }}><LabelOrang nama="HP Android" anda /></div>
        </>
      ) : null}
      {garis > 0 && t < 31 ? (
        <svg width="1080" height="1920" style={{ position: "absolute", inset: 0 }} aria-hidden>
          {([[warna.navyGelap, 24, 20], [warna.stabilo, 13, 14]] as const).map(([warnaGaris, tebal, titik]) => (
            <g key={warnaGaris} stroke={warnaGaris} fill={warnaGaris}>
              <line x1={GARIS.x1} y1={GARIS.y} x2={GARIS.x1 + (GARIS.x2 - GARIS.x1) * garis} y2={GARIS.y} strokeWidth={tebal} strokeLinecap="round" />
              <circle cx={GARIS.x1} cy={GARIS.y} r={titik} stroke="none" />
              {garis > 0.95 ? <circle cx={GARIS.x2} cy={GARIS.y} r={titik} stroke="none" /> : null}
            </g>
          ))}
        </svg>
      ) : null}
      {t > 28.65 ? (
        <Benda p={kertas} w={680} h={256} asal="50% 50%">
          <LembarLunas cap={cap} />
        </Benda>
      ) : null}
    </>
  );
};

const LembarLunas: React.FC<{ cap: number; nama?: string; nominal?: string }> = ({ cap, nama = "Gamis Nia", nominal = "Rp250.137" }) => (
  <Kertas style={{ position: "relative", width: 680, height: 256, overflow: "hidden" }}>
    <div style={{ ...gayaSemiPadat, fontWeight: 700, height: 76, padding: "0 32px", display: "flex", alignItems: "center", justifyContent: "space-between", fontSize: 38, color: warna.kertas, backgroundColor: warna.navy }}><span>Tagihan</span><span>{nama}</span></div>
    <div style={{ height: 180, display: "flex", alignItems: "center", justifyContent: "center", ...gayaJudul, fontSize: 92, opacity: 1 - 0.68 * cap }}>{nominal}</div>
    <div style={{ position: "absolute", inset: "76px 0 0 0", display: "flex", alignItems: "center", justifyContent: "center" }}><Cap p={cap} ukuran={104} miring={-7}>Lunas</Cap></div>
  </Kertas>
);

// ───────────────────────── Hasil (adegan 6–7) ─────────────────────────

const TUMPUKAN = [
  ["Butik Aisyah", "Rp250.208"], ["Omah Batik", "Rp180.064"], ["Kios Melati", "Rp425.319"], ["Rumah Sekar", "Rp360.092"], ["Griya Hana", "Rp275.451"],
] as const;

const Hasil: React.FC<{ t: number }> = ({ t }) => {
  if (t < 31.0) return null;
  const baki = 1 - maju01(t, 31.35, 0.5);
  const cek = taruh(t, 32.15, 0.45);
  return (
    <>
      {t > 31.45 ? <Benda p={{ x: 90, y: 1250, r: -4, s: 0.62 }} w={680} h={256} asal="50% 50%"><LembarLunas cap={1} /></Benda> : null}
      {TUMPUKAN.map(([nama, nominal], i) => {
        const pada = 31.45 + i * 0.2;
        if (t < pada) return null;
        const p = lintasan(t, [
          [pada, { x: 90, y: 1900, r: 14, s: 0.62 }],
          [pada + 0.36, { x: 90 + (i % 2 ? 9 : -7), y: 1236 - i * 15, r: i % 2 ? 2.5 : -2, s: 0.62 }, 30],
        ]);
        return <Benda key={nama} p={p} w={680} h={256} asal="50% 50%"><LembarLunas cap={1} nama={nama} nominal={nominal} /></Benda>;
      })}
      {/* baki "Perlu dicek": hanya satu lembar */}
      <div style={{ position: "absolute", left: 630, top: 1172 + baki * 800, width: 330, height: 290 }}>
        <div style={{ position: "absolute", left: 22, top: -30 - (1 - cek) * 320, width: 286, opacity: Math.min(1, cek * 2) }}>
          <Kertas miring={-3} style={{ height: 190, padding: "22px 24px", boxSizing: "border-box" }}>
            <div style={{ ...gayaSemiPadat, fontSize: 32, color: tintaPudar(0.7) }}>Toko Salma</div>
            <div style={{ ...gayaJudul, fontSize: 42, marginTop: 8 }}>Rp300.000</div>
          </Kertas>
        </div>
        <div style={{ position: "absolute", left: 0, right: 0, top: 112, height: 150, borderRadius: 14, backgroundColor: warna.navyTerang, boxShadow: "0 22px 34px -14px rgba(8,6,40,0.8)", display: "flex", alignItems: "center", justifyContent: "center", ...gayaSemiPadat, fontWeight: 700, fontSize: 46, color: warna.kertas }}>Perlu dicek: 1</div>
      </div>
      {/* bank yang bisa dicocokkan sekarang: nama saja, tanpa logo */}
      <div style={{ position: "absolute", left: 60, width: 900, top: 456, display: "flex", justifyContent: "center", gap: 26, opacity: 1 - maju01(t, 36.7, 0.2) }}>
        {([["BRI", 34.35], ["Mandiri", 34.85], ["BCA", 35.8]] as const).map(([nama, pada]) => {
          const p = taruh(t, pada, 0.35);
          return (
            <div key={nama} style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 54, height: 96, display: "flex", alignItems: "center", padding: "0 38px", borderRadius: 10, color: warna.navy, backgroundColor: warna.kertas, opacity: Math.min(1, p * 2), transform: `scale(${0.6 + 0.4 * p})` }}>{nama}</div>
          );
        })}
      </div>
    </>
  );
};

// ───────────────────────── Sari dan panggung ─────────────────────────

const posisiLari = (t: number) => lintasan(t, LARI.map(([d, x]) => [d, { x, y: 0 }])).x;

const SariDiMeja: React.FC<{ t: number }> = ({ t }) => {
  const x = posisiLari(t);
  const laju = t < 11.3 ? (posisiLari(t + 0.03) - posisiLari(t - 0.03)) / 0.06 : 0;
  const lari = Math.min(1, Math.abs(laju) / 700);
  const p =
    t < 11.3
      ? { x, y: 640 - Math.abs(Math.sin(t * 17)) * 34 * lari, s: 1.25, r: Math.max(-11, Math.min(11, laju / 190)), o: 1 }
      : lintasan(t, [
          [11.3, { x: 345, y: 640, s: 1.25 }],
          [11.7, { x: 345, y: 560, s: 1.35 }],
          [20.85, { x: 345, y: 560, s: 1.35 }],
          [21.3, { x: 345, y: 1150, s: 1.35 }],
          [31.2, { x: 345, y: 1150, s: 1.35 }],
          [31.8, { x: 345, y: 640, s: 1.35 }],
        ]);
  let raut: RautSari = "lelah";
  if (t < 2.4) raut = "kaget";
  else if (t >= 2.6 && t < 4.1) raut = "kaget";
  else if (t >= 8.75 && t < 18.0) raut = "kaget";
  else if (t >= 18.0) raut = "senang";
  const lirik = t < 11.3 ? (x > 345 ? 1 : -1) * (lari > 0.4 ? Math.sign(laju || 1) * (x > 345 ? 1 : -1) : 1) : t < 15 ? Math.sin(t * 3) * 0.5 : t > 32.2 && t < 34 ? 1 : 0;
  const lirikY = t > 11.3 && t < 21 ? 1.2 : t > 32.2 && t < 34 ? 1 : 0.2;
  const kedip = Math.max(0, 1 - Math.abs((t % 2.8) - 1.9) / 0.08);
  return (
    <>
      {t < 11.3 ? <GarisLari x={x} laju={laju} /> : null}
      <Benda p={{ ...p, y: p.y + Math.sin(t * 1.7) * 3 }} w={UKURAN_SARI.w} h={UKURAN_SARI.h} asal="0 0">
        <Sari raut={raut} lirik={lirik} lirikY={lirikY} kedip={kedip} tepuk={maju01(t, 13.6, 0.2, cepat) - maju01(t, 15.2, 0.35)} miring={-7 * tampilSelama(t, 13.6, 15.4)} />
      </Benda>
    </>
  );
};

const Panggung: React.FC<{ t: number }> = ({ t }) => {
  // kamera ikut menoleh ke HP yang sedang dilihat Sari
  const toleh = t < 11.3 ? (345 - posisiLari(t - 0.12)) / 265 : 0;
  const mundur = maju01(t, A.ajakan, 1.4, halus);
  const sentakan = (pada: number, kuat: number) => (t > pada && t < pada + 0.35 ? Math.sin((t - pada) * 75) * kuat * (1 - (t - pada) / 0.35) : 0);
  const sentak = sentakan(2.62, 10) + sentakan(8.75, 8) + sentakan(9.2, 8) + sentakan(9.65, 8) + sentakan(13.69, 13) + sentakan(29.87, 8);
  return (
    <AbsoluteFill style={{ transform: `translate(${toleh * 46}px, ${sentak}px) scale(${1 - 0.18 * mundur})`, transformOrigin: "510px 1180px" }}>
      {t > 31.3 ? (
        <Benda p={lintasan(t, [[31.4, { x: 1500, y: 704 }], [31.9, { x: 772, y: 704 }]])} w={240} h={420}><LampuMeja nyala={1} /></Benda>
      ) : null}
      {t > 10.9 ? <SariDiMeja t={t} /> : null}
      <Meja />
      <DuaHP t={t} />
      {t <= 10.9 ? <SariDiMeja t={t} /> : null}
      {t <= 10.9 ? <MejaDepan /> : null}
      <ChatMasukSemua t={t} />
      <Kembar t={t} />
      <Caranya t={t} />
      <Hasil t={t} />
    </AbsoluteFill>
  );
};

/** Bibir meja di depan Sari selama ia berlari di antara dua HP (HP berdiri di belakangnya). */
const MejaDepan = memo(() => (
  <div style={{ position: "absolute", left: -400, right: -400, top: 1060, height: 1400, backgroundColor: "#120E4A" }}>
    <div style={{ height: 12, backgroundColor: warna.navyTerang }} />
    <div style={{ height: 36, backgroundColor: "#1D1870" }} />
  </div>
));
MejaDepan.displayName = "MejaDepan";

const EFEK: EfekSuara[] = [
  // langkah kaki: hanya saat berlari
  ...LARI.slice(1).flatMap(([d, x], i) => (x === LARI[i][1] ? [] : [0.12, 0.27, 0.42].map((s) => ["ketuk", Math.max(0.02, LARI[i][0] + s), 0.12, 0.5] as EfekSuara).filter(([, p]) => p < d))),
  ["langkah", 2.6, 0.32],
  ...[4.85, 5.1, 5.35, 5.6, 5.85].map((p) => ["ketuk", p, 0.09, 1.3] as EfekSuara),
  ["langkah", 8.73, 0.3, 1],
  ["langkah", 9.18, 0.3, 1.08],
  ["langkah", 9.63, 0.3, 1.16],
  ["kertas", 11.05, 0.3],
  ["kertas", 11.5, 0.3],
  ["jatuh", 13.67, 0.5],
  ...Array.from({ length: 13 }, (_, i) => ["ketuk", 16.2 + i * 0.1 + i * i * 0.004, 0.09, 1.2] as EfekSuara),
  ["saklar", 17.74, 0.35, 0.8],
  ["saklar", 17.99, 0.35, 0.8],
  ["ketuk", KLIK.kirim, 0.28],
  ["langkah", 24.5, 0.3, 0.9],
  ["ketuk", 26.2, 0.14],
  ["ketuk", 26.95, 0.14],
  ["ketuk", 28.45, 0.16],
  ["kertas", 28.8, 0.3],
  ["cap", 29.87, 0.6],
  ...TUMPUKAN.map((_, i) => ["kertas", 31.6 + i * 0.2, 0.18, 1.15] as EfekSuara),
  ["langkah", 32.4, 0.22, 0.8],
  ["langkah", 34.4, 0.16],
  ["langkah", 34.9, 0.16],
  ["langkah", 35.85, 0.16],
];

export const CekMutasiSatuSatu: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  return (
    <Latar varian="navy">
      <Panggung t={t} />
      <Judul t={t} dari={-1} sampai={2.35} baris={["Masih cek mutasi", "satu-satu?"]} stabilo="satu-satu?" ukuran={108} />
      <Judul t={t} dari={4.15} sampai={8.6} baris={["Chat, mutasi,", "chat lagi"]} stabilo="lagi" ukuran={104} />
      <Judul t={t} dari={8.75} sampai={10.75} baris={["Belum selesai,", "masuk 3 lagi"]} stabilo="3" ukuran={104} />
      <Judul t={t} dari={11.1} sampai={13.4} baris={["Jumlahnya", "persis sama"]} stabilo="sama" ukuran={104} />
      <Judul t={t} dari={13.6} sampai={15.2} baris={["Ini punya siapa?"]} stabilo="siapa?" ukuran={104} />
      <Judul t={t} dari={15.75} sampai={18.2} baris={["Nominal tiap transfer", "dibuat beda"]} ukuran={82} />
      <Judul t={t} dari={18.3} sampai={20.8} baris={["3 angka terakhir", "jadi kode unik"]} ukuran={96} />
      <Judul t={t} dari={21.05} sampai={24.1} baris={["Pelanggan kirim", "bukti transfer"]} ukuran={90} />
      <Judul t={t} dari={24.3} sampai={28.75} baris={["Uang masuk,", "nominalnya dicocokkan"]} ukuran={78} />
      <Judul t={t} dari={28.9} sampai={30.95} baris={["Cocok,", "langsung lunas"]} stabilo="lunas" ukuran={96} />
      <Judul t={t} dari={31.25} sampai={33.1} baris={["Sari cuma mengecek", "yang tidak cocok"]} ukuran={84} />
      <Judul t={t} dari={33.3} sampai={36.9} baris={["Sekarang bisa untuk"]} ukuran={84} />
      <Judul t={t} dari={37.15} sampai={A.akhir + 1} baris={["Capek", "cek mutasi?"]} stabilo="mutasi?" ukuran={112} />
      <BarisAjakan t={t} pada={38.35} />
      <Audio src={staticFile("suara/konten/R03-cek-mutasi-satu-satu-narasi-laras.mp3")} />
      <DaftarEfek daftar={EFEK} />
      <SisipOutro setelah={DURASI_ISI} />
    </Latar>
  );
};
