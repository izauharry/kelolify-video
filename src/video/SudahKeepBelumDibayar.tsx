/**
 * R14 · Sudah keep, kok belum dibayar? — naskah: `naskah/R14-sudah-keep-belum-dibayar.md`. Episode 14 serial "Sehari Jadi Admin PO".
 * Satu jam `t` (detik) mengikuti kata di narasi jadi. Kejutannya: jam pasir raksasa habis, pita Keep putus, dan gamisnya
 * melompat kembali ke rak.
 */
import { AbsoluteFill, Audio, staticFile, useCurrentFrame } from "remotion";
import { detik, FPS, gayaBadan, gayaJudul, gayaSemiPadat, warna } from "../brand";
import { durasiDenganOutro, Latar, LayarHP, SisipOutro } from "../komponen";
import { bahan, Benda, CangkirTeh, Kalender, LampuMeja, lintasan, maju01, Orang, type RautSari, Silang, taruh, TitikKlik, type WarnaKain } from "../komponen/analogi";
import { Gamis, KartuAngka, Sakelar } from "./reels/benda";
import { BarisAjakan, cepat, ChatBesar, DaftarEfek, type EfekSuara, halus, Judul, KepalaToko, Lonceng, lurus, Meja, SariPanggung, sentakan } from "./reels/bersama";

/** Awal adegan dari waktu kata `R14-sudah-keep-belum-dibayar-narasi-laras.mp3` (36,57 dtk). */
const A = { masalah: 2.65, puncak: 9.5, cara: 15.75, kabar: 21.4, balik: 25.3, ajakan: 32.0, akhir: 36.95 } as const;
const DURASI_ISI = detik(A.akhir);
export const DURASI_SUDAH_KEEP = durasiDenganOutro(DURASI_ISI);

// ───────────────────────── Benda episode ini ─────────────────────────

/** Gamis terikat pita Keep, kotak 300 × 340. `putus` 0..1 = pitanya terbelah dan jatuh. */
const GamisKeep: React.FC<{ w: number; putus?: number; baju?: boolean }> = ({ w, putus = 0, baju = true }) => (
  <div style={{ position: "relative", width: w, height: (w * 340) / 300 }}>
    {baju ? <Gamis w={w} /> : null}
    {putus < 1 ? (
      <svg width={w} height={(w * 340) / 300} viewBox="0 0 300 340" style={{ position: "absolute", inset: 0, overflow: "visible" }} aria-hidden>
        {[-1, 1].map((a) => (
          <g key={a} opacity={1 - Math.max(0, putus - 0.6) * 2.5} transform={`translate(${a * putus * 150} ${putus * putus * 330 - 60 * Math.sin(putus * Math.PI)}) rotate(${a * putus * 80} 150 210)`}>
            <path d={a < 0 ? "M76 196 L152 200 L152 236 L70 232 Z" : "M148 200 L224 196 L230 232 L148 236 Z"} fill={warna.stabilo} />
            <path d={a < 0 ? "M150 218 C112 168 74 180 84 212 C92 240 130 236 150 218 Z" : "M150 218 C188 168 226 180 216 212 C208 240 170 236 150 218 Z"} fill={warna.stabilo} stroke="#D9BF00" strokeWidth="4" />
            <path d={a < 0 ? "M146 224 L112 296 L132 290 L142 304 L156 226 Z" : "M154 224 L188 296 L168 290 L158 304 L144 226 Z"} fill={warna.stabilo} stroke="#D9BF00" strokeWidth="4" strokeLinejoin="round" />
          </g>
        ))}
        <g opacity={1 - Math.max(0, putus - 0.6) * 2.5} transform={`translate(${putus * 30} ${putus * putus * 420 - 90 * Math.sin(putus * Math.PI)}) rotate(${-5 + putus * 60} 150 216)`}>
          <rect x="94" y="186" width="112" height="56" rx="8" fill={warna.navy} stroke={warna.kertas} strokeWidth="4" />
          <text x="150" y="227" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontWeight="800" fontSize="37" fill={warna.kertas}>Keep</text>
        </g>
      </svg>
    ) : null}
  </div>
);

/** Jam pasir raksasa 300 × 480. `sisa` 1..0 = pasir di atas; `alir` = pasir sedang turun. */
const JamPasir: React.FC<{ sisa: number; alir: boolean; t: number }> = ({ sisa, alir, t }) => {
  const a = Math.max(0, Math.min(1, sisa));
  const yAtas = 222 - 150 * Math.sqrt(a);
  const lebarAtas = 14 + 96 * Math.sqrt(a);
  const tinggi = 150 * Math.sqrt(1 - a);
  return (
    <svg width="300" height="480" viewBox="0 0 300 480" style={{ display: "block", overflow: "visible" }} aria-hidden>
      <ellipse cx="150" cy="472" rx="160" ry="14" fill="rgba(8,6,40,0.45)" />
      <path d="M40 40 C40 160 128 190 136 238 C128 290 40 316 40 438 L260 438 C260 316 172 290 164 238 C172 190 260 160 260 40 Z" fill="rgba(255,255,255,0.2)" stroke={warna.mailerTua} strokeWidth="8" />
      {a > 0.004 ? <path d={`M${150 - lebarAtas} ${yAtas} Q150 ${yAtas + 14} ${150 + lebarAtas} ${yAtas} Q${150 + lebarAtas * 0.55} 196 154 232 L146 232 Q${150 - lebarAtas * 0.55} 196 ${150 - lebarAtas} ${yAtas} Z`} fill={warna.stabilo} /> : null}
      {alir ? <path d="M150 230 L150 428" stroke={warna.stabilo} strokeWidth="7" strokeDasharray="16 7" strokeDashoffset={-t * 260} /> : null}
      {tinggi > 2 ? <path d={`M${150 - 40 - 66 * Math.sqrt(1 - a)} 434 Q${150 - 40} ${434 - tinggi * 0.75} 150 ${434 - tinggi} Q${150 + 40} ${434 - tinggi * 0.75} ${150 + 40 + 66 * Math.sqrt(1 - a)} 434 Z`} fill={warna.stabilo} /> : null}
      <path d="M66 66 C70 130 108 160 122 192" fill="none" stroke={warna.kertas} strokeWidth="9" strokeLinecap="round" opacity="0.55" />
      {[6, 432].map((y) => <g key={y}><rect x="6" y={y} width="288" height="40" rx="12" fill={bahan.kardus} /><rect x="6" y={y + 26} width="288" height="14" rx="7" fill={bahan.kardusGelap} /></g>)}
      {[24, 262].map((x) => <rect key={x} x={x} y="44" width="14" height="392" rx="6" fill={bahan.kardusGelap} />)}
    </svg>
  );
};

const Rel: React.FC<{ x: number; w: number; y: number }> = ({ x, w, y }) => <div style={{ position: "absolute", left: x, width: w, top: y, height: 16, borderRadius: 8, backgroundColor: warna.mailerTua }} />;

const HARI = ["Senin", "Selasa", "Rabu", "Kamis", "Jumat"];

// ───────────────────────── Hook dan masalah: kalender sobek terus ─────────────────────────

const SOBEK = [6.85, 7.13, 7.41, 7.69];
const Menunggu: React.FC<{ t: number }> = ({ t }) => {
  if (t > 10) return null;
  const pergi = maju01(t, 9.2, 0.4, cepat);
  const u = maju01(t, 2.45, 0.6, halus);
  const hook = t < 2.55;
  const putaran = Math.floor((t + 0.1) / 0.46);
  const ke = hook ? putaran % 5 : SOBEK.filter((d) => t >= d + 0.24).length;
  const sobek = hook ? maju01((t + 0.1) % 0.46, 0.08, 0.36) : ke < 4 ? maju01(t, SOBEK[ke], 0.24) : 0;
  const berikut = hook ? HARI[(ke + 1) % 5] : HARI[Math.min(4, ke + 1)];
  const gamis = 700 - 300 * u;
  const chat = taruh(t, 5.7, 0.35);
  const diam = taruh(t, 8.2, 0.35);
  return (
    <div style={{ position: "absolute", inset: 0, transform: `translateX(${-1100 * pergi}px)` }}>
      <Rel x={-40} w={1160} y={566} />
      <Benda p={{ x: 15 + 65 * u, y: 540, r: Math.sin(t * 2.2) * 1.6 }} w={gamis} h={(gamis * 340) / 300} asal="50% 4%"><GamisKeep w={gamis} /></Benda>
      <Benda z={3} p={{ x: 635 - 85 * u, y: 740 - 120 * u, s: 1.62 + 0.38 * u }} w={190} h={210} asal="0 0"><Kalender kepala="HARI" kini={{ hari: HARI[ke] }} berikut={{ hari: berikut }} sobek={sobek} /></Benda>
      {chat > 0 ? <Benda z={4} p={{ x: 80, y: 1100, s: 0.5 + 0.5 * chat, o: Math.min(1, chat * 3) }} w={860} h={170} asal="0 100%"><ChatBesar nama="Rumah Sekar" pesan="Nanti aku transfer ya, Kak" w={860} ukuran={62} /></Benda> : null}
      {diam > 0 ? <Benda z={4} p={{ x: 260, y: 1310, s: diam }} w={680} h={130} asal="100% 50%"><div style={{ ...gayaSemiPadat, fontWeight: 700, height: 130, borderRadius: "34px 34px 8px 34px", backgroundColor: warna.navyLembut, color: warna.navy, fontSize: 56, display: "flex", alignItems: "center", justifyContent: "center" }}>Jumat, belum ada kabar</div></Benda> : null}
    </div>
  );
};

// ───────────────────────── Puncak: tiga pembeli, gamisnya terikat ─────────────────────────

const PEMBELI: { x: number; d: number; kerudung: WarnaKain; baju: WarnaKain }[] = [
  { x: 60, d: 10.65, kerudung: "olive", baju: "krem" }, { x: 380, d: 10.9, kerudung: "mocca", baju: "sage" }, { x: 700, d: 11.15, kerudung: "krem", baju: "olive" },
];
const Antre: React.FC<{ t: number }> = ({ t }) => {
  if (t < 9.3 || t > 16.4) return null;
  const masuk = maju01(t, 9.55, 0.45);
  const pergi = maju01(t, 15.45, 0.45, cepat);
  const silang = maju01(t, 14.45, 0.4, lurus);
  const tarik = t > 13 && t < 13.9 ? Math.sin((t - 13) * 14) * 5 : 0;
  return (
    <>
      <div style={{ position: "absolute", inset: 0, transform: `translateX(${800 * (1 - masuk + pergi)}px)` }}>
        <Rel x={500} w={700} y={566} />
        <Benda p={{ x: 560, y: 540, r: tarik }} w={380} h={431} asal="50% 4%"><GamisKeep w={380} /></Benda>
        {silang > 0 ? <Benda z={3} p={{ x: 605, y: 640 }} w={290} h={290}><Silang p={silang} sisi={290} /></Benda> : null}
      </div>
      <div style={{ position: "absolute", inset: 0, transform: `translateY(${1100 * pergi}px)` }}>
        {PEMBELI.map((o, i) => {
          const p = maju01(t, o.d, 0.4);
          const minta = taruh(t, 11.6 + i * 0.16, 0.28) * (1 - maju01(t, 13.0, 0.25));
          return p <= 0 ? null : (
            <div key={i}>
              <Benda z={5} p={{ x: o.x, y: 1215 + 800 * (1 - p) + (t > 14.3 ? 0 : Math.abs(Math.sin(t * 5 + i)) * -10), s: 1.15 }} w={220} h={250} asal="0 0"><Orang warnaKain={o.kerudung} baju={o.baju} badan={500} kesal={t > 14.4} /></Benda>
              {minta > 0 ? <Benda z={6} p={{ x: o.x - 4, y: 1080, s: minta }} w={262} h={104} asal="50% 100%"><div style={{ ...gayaSemiPadat, fontWeight: 700, height: 104, borderRadius: 26, backgroundColor: warna.kertas, fontSize: 48, display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 18px 30px -12px rgba(8,6,40,0.8)" }}>Mau 1, Kak</div></Benda> : null}
            </div>
          );
        })}
      </div>
    </>
  );
};

// ───────────────────────── Caranya, notifikasi, dan kejutan ─────────────────────────

const HANGUS = 28.1;
const MENDARAT = 29.35;
const KLIK_SAKELAR = 18.2;
const KLIK_LAMA = 20.45;
const LAMA = [1, 3, 7, 14];

const Setelan: React.FC<{ t: number }> = ({ t }) => {
  if (t < 16.6 || t > 22) return null;
  const y = 1500 * (1 - maju01(t, 16.85, 0.45)) + 1500 * maju01(t, 21.3, 0.4, cepat);
  const nyala = maju01(t, KLIK_SAKELAR, 0.2);
  const lama = maju01(t, KLIK_SAKELAR + 0.25, 0.3);
  const pilih = t > KLIK_LAMA + 0.05;
  return (
    <div style={{ position: "absolute", left: 80, width: 860, top: 1070 + y, borderRadius: 20, overflow: "hidden", backgroundColor: warna.kertas, boxShadow: "0 40px 70px -26px rgba(8,6,40,0.95)", zIndex: 5 }}>
      <div style={{ ...gayaJudul, height: 100, display: "flex", alignItems: "center", padding: "0 36px", backgroundColor: warna.navy, color: warna.kertas, fontSize: 48 }}>Batas Keep Ready Stock</div>
      <div style={{ height: 130, display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 36px", ...gayaSemiPadat, fontWeight: 700, fontSize: 56 }}>
        <span>Hangus otomatis</span>
        <div style={{ position: "relative" }}><Sakelar nyala={nyala} /><div style={{ position: "absolute", left: 66, top: 46 }}><TitikKlik t={t} klik={KLIK_SAKELAR} /></div></div>
      </div>
      <div style={{ borderTop: `4px solid ${warna.mailer}`, padding: "20px 36px 30px", opacity: lama }}>
        <div style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 46 }}>Lama keep</div>
        <div style={{ position: "relative", display: "flex", gap: 18, marginTop: 16 }}>
          {LAMA.map((n) => <div key={n} style={{ ...gayaSemiPadat, fontWeight: 700, flex: 1, height: 96, borderRadius: 14, boxSizing: "border-box", border: `4px solid ${n === 3 && pilih ? warna.navy : warna.mailerTua}`, backgroundColor: n === 3 && pilih ? warna.navy : warna.kertas, color: n === 3 && pilih ? warna.kertas : warna.tinta, fontSize: 48, display: "flex", alignItems: "center", justifyContent: "center", whiteSpace: "nowrap" }}>{n} hari</div>)}
          <div style={{ position: "absolute", left: 300, top: 54 }}><TitikKlik t={t} klik={KLIK_LAMA} /></div>
        </div>
      </div>
    </div>
  );
};

const HpPelanggan: React.FC<{ t: number }> = ({ t }) => {
  if (t < 21.4 || t > 26) return null;
  const y = 1040 * (1 - maju01(t, 21.75, 0.45)) + 1040 * maju01(t, 25.25, 0.4, cepat);
  const notif = taruh(t, 23.85, 0.38);
  return (
    <Benda z={5} p={{ x: 134, y: 1060 + y, s: 1.14, r: notif > 0 && t < 24.3 ? Math.sin(t * 80) * 0.7 : 0 }} w={660} h={1360} asal="0 0">
      <LayarHP jam="08.17" latarLayar={warna.mailer}>
        <div style={{ position: "absolute", inset: "70px 0 0 0" }}>
          <KepalaToko judul="Notifikasi" />
          {notif > 0 ? (
            <div style={{ margin: "26px 24px", padding: "24px 26px 28px", borderRadius: 18, backgroundColor: warna.stabilo, transform: `scale(${notif})`, boxShadow: "0 20px 34px -16px rgba(8,6,40,0.7)", display: "flex", gap: 22 }}>
              <Lonceng ukuran={84} warnaIsi={warna.tinta} goyang={t < 24.9 ? Math.sin(t * 24) * 16 : 0} />
              <div><div style={{ ...gayaJudul, fontSize: 48, whiteSpace: "nowrap" }}>Keep Akan Hangus</div><div style={{ ...gayaBadan, fontWeight: 600, fontSize: 36, lineHeight: 1.25, marginTop: 8 }}>Keep Gamis Nayra akan hangus. Segera bayar.</div></div>
            </div>
          ) : <div style={{ ...gayaBadan, fontWeight: 600, fontSize: 40, textAlign: "center", marginTop: 90, opacity: 0.6 }}>Belum ada notifikasi</div>}
        </div>
      </LayarHP>
    </Benda>
  );
};

const PasirDanGamis: React.FC<{ t: number }> = ({ t }) => {
  if (t < 15.6 || t > 32.6) return null;
  const masuk = maju01(t, 15.85, 0.45);
  const pergi = maju01(t, 31.95, 0.4, cepat);
  const jatuh = maju01(t, 16.3, 0.35, cepat);
  // pasir: baru berjalan sesudah lamanya dipilih, tinggal sedikit saat notifikasi, habis tepat sebelum pitanya putus
  const sisa = 1 - 0.55 * maju01(t, KLIK_LAMA + 0.15, 1.6, lurus) - 0.33 * maju01(t, 22.1, 1.4, lurus) - 0.12 * maju01(t, 25.5, 2.3, lurus);
  const besar = maju01(t, 25.4, 0.6, halus);
  const minggir = maju01(t, 28.6, 0.5, halus);
  const putus = maju01(t, HANGUS, 0.75, lurus);
  const g = { x: 110 - 40 * besar, y: 530, w: 380 + 60 * besar };
  const lompat = lintasan(t, [[28.55, { x: g.x, y: g.y, s: 1 }], [MENDARAT, { x: 536, y: 550, s: 0.86, r: 360 }, 60]]);
  const ayun = t > MENDARAT ? Math.sin((t - MENDARAT) * 11) * 8 * Math.max(0, 1 - (t - MENDARAT) / 1.1) : 0;
  const lepas = t > 28.55;
  const stok = taruh(t, 29.55, 0.35);
  const pembeli = lintasan(t, [[30.6, { x: 1150, y: 1180 }], [31.1, { x: 640, y: 1180 }]]);
  return (
    <div style={{ position: "absolute", inset: 0, transform: `translate(${-1100 * pergi}px, 0)` }}>
      <Rel x={60 - 700 * (1 - masuk) - 1000 * minggir} w={500} y={556} />
      <Rel x={470 + 900 * (1 - minggir)} w={700} y={576} />
      {!lepas ? <Benda z={3} p={{ x: g.x - 700 * (1 - masuk), y: g.y, r: Math.sin(t * 2) * 1.2 }} w={g.w} h={(g.w * 340) / 300} asal="50% 4%"><GamisKeep w={g.w} putus={putus} /></Benda> : null}
      {lepas ? <Benda z={6} p={{ ...lompat, r: (lompat.r === 360 ? 0 : lompat.r) + ayun }} w={g.w} h={(g.w * 340) / 300} asal={t > MENDARAT ? "50% 4%" : "50% 50%"}><Gamis w={g.w} /></Benda> : null}
      {lepas && putus < 1 ? <Benda z={5} p={{ x: g.x, y: g.y }} w={g.w} h={(g.w * 340) / 300}><GamisKeep w={g.w} putus={putus} baju={false} /></Benda> : null}
      <Benda z={4} p={{ x: 570 - 60 * besar - 420 * minggir + 700 * (1 - jatuh), y: 540, s: 1 + 0.75 * besar - 0.85 * minggir }} w={300} h={480} asal="50% 0"><JamPasir sisa={sisa} alir={t > KLIK_LAMA + 0.15 && sisa > 0.002} t={t} /></Benda>
      {stok > 0 ? <Benda z={5} p={{ x: 70, y: 1170, s: stok }} w={450} h={320}><KartuAngka judul="Stok gamis" angka={t > 29.95 ? 1 : 0} w={450} h={320} ukuran={210} ukuranJudul={54} sorot={t > 29.95} /></Benda> : null}
      {t > 30.5 ? <Benda z={5} p={{ ...pembeli, s: 1.3 }} w={220} h={250} asal="0 0"><Orang warnaKain="olive" baju="krem" badan={500} /></Benda> : null}
      {t > 31.05 ? <Benda z={7} p={{ x: 540, y: 1040, s: taruh(t, 31.1, 0.28) }} w={420} h={110} asal="60% 100%"><div style={{ ...gayaSemiPadat, fontWeight: 700, height: 110, borderRadius: 28, backgroundColor: warna.kertas, fontSize: 52, display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 18px 30px -12px rgba(8,6,40,0.8)" }}>Saya ambil, Kak</div></Benda> : null}
    </div>
  );
};

// ───────────────────────── Panggung ─────────────────────────

const Panggung: React.FC<{ t: number }> = ({ t }) => {
  const mundur = maju01(t, A.ajakan, 1.4, halus);
  const sari = t < 20
    ? lintasan(t, [[9.55, { x: -420, y: 700, s: 1.24 }], [10.1, { x: 120, y: 700, s: 1.24 }], [15.45, { x: 120, y: 700, s: 1.24 }], [15.9, { x: -420, y: 700, s: 1.24 }]])
    : lintasan(t, [[32.1, { x: 338, y: 1500, s: 1.32 }], [32.7, { x: 338, y: 650, s: 1.32 }]]);
  const raut: RautSari = t < 11.2 ? "biasa" : t < 13 ? "kaget" : t < 20 ? "lelah" : "senang";
  const getar = sentakan(t, 14.85, 9) + sentakan(t, 16.62, 20) + sentakan(t, HANGUS, 15) + sentakan(t, MENDARAT, 9);
  const meja = 1000 * (1 - maju01(t, 9.5, 0.45) + (t > 15 ? maju01(t, 15.45, 0.45, cepat) - maju01(t, 32.0, 0.45) : 0));
  const penutup = maju01(t, 32.5, 0.5);
  return (
    <AbsoluteFill style={{ transform: `translateY(${getar}px) scale(${1 - 0.1 * mundur})`, transformOrigin: "510px 1180px" }}>
      <Menunggu t={t} />
      {(t > 9.4 && t < 16) || t > 32 ? (
        <>
          {t > 31.9 ? <Benda p={lintasan(t, [[32.2, { x: 1500, y: 704 }], [32.8, { x: 772, y: 704 }]])} w={240} h={420}><LampuMeja nyala={1} /></Benda> : null}
          <SariPanggung t={t} p={sari} raut={raut} lirik={t > 13 && t < 16 ? 1 : 0} lirikY={t > 11 && t < 13 ? 1 : 0} tepuk={maju01(t, 14.7, 0.3) * (1 - maju01(t, 16, 0.1))} />
          <div style={{ position: "absolute", inset: 0, transform: `translateY(${meja}px)` }}><Meja /></div>
        </>
      ) : null}
      <Antre t={t} />
      <PasirDanGamis t={t} />
      <Setelan t={t} />
      <HpPelanggan t={t} />
      {penutup > 0 ? (
        <>
          <Benda z={1} p={{ x: 90 - 500 * (1 - penutup), y: 912 }} w={190} h={220}><CangkirTeh t={t} /></Benda>
          <Benda z={2} p={{ x: 100 - 800 * (1 - penutup), y: 1200 }} w={210} h={336} asal="0 0"><div style={{ transform: "scale(0.66)", transformOrigin: "0 0" }}><JamPasir sisa={0.62 - 0.05 * (t - 32)} alir t={t} /></div></Benda>
          <Benda z={2} p={{ x: 360, y: 1210, s: taruh(t, 33.6, 0.35) }} w={560} h={300}><KartuAngka judul="Cuma di-keep" angka="? pcs" w={560} h={300} ukuran={150} ukuranJudul={56} /></Benda>
        </>
      ) : null}
    </AbsoluteFill>
  );
};

const EFEK: EfekSuara[] = [
  ...Array.from({ length: 5 }, (_, i) => ["kertas", 0.05 + i * 0.46, 0.34, 0.9 + (i % 2) * 0.14] as EfekSuara),
  ["sedot", 2.5, 0.14], ["bip", 5.7, 0.32], ...SOBEK.map((d, i) => ["kertas", d, 0.42, 0.95 + i * 0.05] as EfekSuara), ["langkah", 8.2, 0.26],
  ["sedot", 9.25, 0.16], ...PEMBELI.map((o) => ["langkah", o.d + 0.1, 0.34] as EfekSuara), ...[0, 1, 2].map((i) => ["ketuk", 11.6 + i * 0.16, 0.24, 1 + i * 0.1] as EfekSuara), ["salah", 14.5, 0.2],
  ["sedot", 15.5, 0.14], ["jatuh", 16.6, 0.6, 0.8], ["saklar", KLIK_SAKELAR, 0.5], ["ketuk", KLIK_LAMA, 0.45], ["sedot", 21.35, 0.14], ["bip", 23.85, 0.4], ["bip", 24.05, 0.3, 1.2],
  ...Array.from({ length: 6 }, (_, i) => ["ketuk", 25.7 + i * 0.36, 0.16 + i * 0.03, 1.5] as EfekSuara), ["kertas", HANGUS, 0.55, 0.8], ["cap", HANGUS + 0.02, 0.5], ["sedot", 28.6, 0.24, 1.2], ["jatuh", MENDARAT, 0.4, 1.3],
  ["bip", 29.97, 0.34, 1.2], ["langkah", 30.9, 0.3], ["ketuk", 31.1, 0.24], ["sedot", 31.95, 0.14], ["jatuh", 33.6, 0.24, 1.2],
];

export const SudahKeepBelumDibayar: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  return (
    <Latar varian="navy">
      <Panggung t={t} />
      <Judul t={t} dari={-1} sampai={2.5} baris={["Sudah keep, kok", "belum dibayar?"]} stabilo="belum" ukuran={104} />
      <Judul t={t} dari={2.8} sampai={5.45} baris={["Gamis terakhir,", "di-keep hari Senin"]} ukuran={98} />
      <Judul t={t} dari={5.6} sampai={9.25} baris={["“Nanti aku", "transfer ya, Kak”"]} ukuran={100} />
      <Judul t={t} dari={9.65} sampai={15.5} baris={["Ada barangnya,", "tidak bisa dijual"]} stabilo="tidak" ukuran={100} />
      <Judul t={t} dari={15.9} sampai={21.25} baris={["Kasih batas waktu", "buat keep"]} stabilo="batas" ukuran={98} />
      <Judul t={t} dari={21.55} sampai={25.15} baris={["Hampir habis,", "pelanggan dikabari"]} ukuran={94} />
      <Judul t={t} dari={25.45} sampai={29.1} baris={["Belum dibayar?", "Hangus otomatis"]} stabilo="Hangus" ukuran={100} />
      <Judul t={t} dari={29.35} sampai={31.95} baris={["Stoknya kembali,", "bisa dibeli lagi"]} stabilo="kembali," ukuran={100} />
      <Judul t={t} dari={32.2} sampai={A.akhir + 1} baris={["Berapa yang", "cuma di-keep?"]} stabilo="cuma" ukuran={104} />
      <BarisAjakan t={t} pada={34.5} />
      <Audio src={staticFile("suara/konten/R14-sudah-keep-belum-dibayar-narasi-laras.mp3")} />
      <DaftarEfek daftar={EFEK} />
      <SisipOutro setelah={DURASI_ISI} />
    </Latar>
  );
};
