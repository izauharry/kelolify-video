/**
 * R02 · Tagih DP satu-satu — naskah: `naskah/R02-tagih-dp-satu-satu.md`. Episode 2 serial "Sehari Jadi Admin PO".
 * Satu jam `t` (detik) mengikuti kata di narasi jadi. Kejutannya: struk kalkulator melilit Sari sampai tinggal matanya.
 */
import { memo } from "react";
import { AbsoluteFill, Audio, interpolate, random, staticFile, useCurrentFrame } from "remotion";
import { detik, FPS, gayaBadan, gayaJudul, gayaPadat, gayaSemiPadat, tintaPudar, warna } from "../brand";
import { durasiDenganOutro, Kertas, Latar, LayarHP, SisipOutro } from "../komponen";
import {
  Benda,
  CangkirTeh,
  Cap,
  Gunting,
  Kalkulator,
  KalkulatorTertutup,
  LampuMeja,
  lintasan,
  maju01,
  type RautSari,
  Sari,
  Sarimbit,
  taruh,
  TitikKlik,
  UKURAN_KALKULATOR,
  UKURAN_SARI,
} from "../komponen/analogi";
import { BarisAjakan, cepat, ChatBesar, DaftarEfek, type EfekSuara, halus, Judul, KepalaToko, lurus, Meja, rp, TombolHP } from "./reels/bersama";

/** Awal adegan dari jeda di `R02-tagih-dp-satu-satu-narasi-laras.mp3` (45,19 dtk). */
const A = { masalah: 3.15, puncak: 12.2, balik: 16.9, cara: 21.95, bukti: 31.7, hasil: 37.9, ajakan: 41.2, akhir: 45.5 } as const;
const DURASI_ISI = detik(A.akhir);
export const DURASI_TAGIH_DP = durasiDenganOutro(DURASI_ISI);
const DP = 30_000;

// ───────────────────────── Adegan 1: kalender dan amplop ─────────────────────────

const Kalender: React.FC<{ t: number }> = ({ t }) => (
  <Kertas style={{ position: "relative", width: 460, height: 460, overflow: "hidden" }}>
    <div style={{ ...gayaPadat, height: 96, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 58, letterSpacing: "0.05em", color: warna.kertas, backgroundColor: warna.navyTerang }}>DESEMBER</div>
    <div style={{ ...gayaJudul, textAlign: "center", fontSize: 250, marginTop: 34 }}>31</div>
    <div style={{ position: "absolute", inset: "96px 0 0 0", display: "flex", alignItems: "center", justifyContent: "center", backgroundColor: `rgba(255,255,255,${0.5 * maju01(t, 0.4, 0.12)})` }}>
      <Cap p={maju01(t, 0.35, 0.16, cepat)} ukuran={74} miring={-9}>PO ditutup</Cap>
    </div>
  </Kertas>
);

const Amplop = memo(() => (
  <svg width="190" height="124" viewBox="0 0 190 124" style={{ display: "block", overflow: "visible" }} aria-hidden>
    <rect x="2" y="8" width="186" height="116" rx="5" fill="rgba(8,6,40,0.4)" />
    <rect x="0" y="0" width="190" height="118" rx="5" fill={warna.kertas} />
    <path d="M0 118 L74 56 M190 118 L116 56" stroke={warna.mailerTua} strokeWidth="4" />
    <path d="M2 3 L95 76 L188 3" fill={warna.mailer} stroke={warna.mailerTua} strokeWidth="4" strokeLinejoin="round" />
  </svg>
));
Amplop.displayName = "Amplop";

const AMPLOP = Array.from({ length: 40 }, (_, i) => {
  const a = random(`amp-a${i}`);
  const b = random(`amp-b${i}`);
  const r = Math.floor(i / 7);
  const x = 540 + (((i * 3 + r) % 7) + 0.5 - 3.5) * 168 - 95 + (a - 0.5) * 70;
  return {
    i,
    mendarat: 0.62 + (i / 40) * 1.75,
    asal: { x: x < 445 ? -260 : 1140, y: 600 + a * 240, r: (b - 0.5) * 260 },
    diam: { x, y: 1720 - r * 62 + (b - 0.5) * 36, r: (b - 0.5) * 36 },
  };
});

const HujanAmplop: React.FC<{ t: number }> = ({ t }) =>
  t > 4.2 ? null : (
    <>
      {AMPLOP.map((a) =>
        t < a.mendarat - 0.42 ? null : (
          <Benda key={a.i} p={lintasan(t, [[a.mendarat - 0.42, a.asal], [a.mendarat, a.diam, 90], [3.2, a.diam], [3.85, { ...a.diam, y: a.diam.y + 760 }]])} w={190} h={118}>
            <Amplop />
          </Benda>
        ),
      )}
    </>
  );

// ───────────────────────── Adegan 2–3: kalkulator dan struk ─────────────────────────

const ORANG = [
  ["Butik Aisyah", 5], ["Gamis Nia", 3], ["Rumah Sekar", 8], ["Griya Hana", 4], ["Toko Salma", 6],
  ["Hijab Rania", 2], ["Dinda Store", 7], ["Omah Batik", 3], ["Kios Melati", 4],
] as const;

/** Struk: tiga baris per orang. Detik cetaknya makin rapat sampai orang kesembilan. */
const CETAK = ORANG.flatMap(([nama, pcs], i) => [
  { orang: i, teks: `${i + 1}. ${nama}`, tebal: true, layar: `${pcs}` },
  { orang: i, teks: `${pcs} pcs × 30.000`, tebal: false, layar: `${pcs} × 30.000` },
  { orang: i, teks: `DP ${(pcs * DP).toLocaleString("id-ID")}`, tebal: true, layar: (pcs * DP).toLocaleString("id-ID") },
]).map((b, k, semua) => ({ ...b, pada: 3.95 + 8.75 * Math.pow(k / (semua.length - 1), 0.72) }));
const TINGGI_STRUK = 66;

const Struk: React.FC<{ t: number }> = ({ t }) => {
  // panjang kertas yang sudah keluar, halus di antara dua cetakan
  const keluar = CETAK.reduce((n, b) => n + maju01(t, b.pada, 0.13, lurus), 0);
  return (
    <div style={{ position: "absolute", left: 40, top: 212, width: 380, height: Math.min(900, keluar * TINGGI_STRUK + 26), overflow: "hidden", backgroundColor: warna.kertas, boxShadow: "0 26px 40px -14px rgba(8,6,40,0.7)" }}>
      {CETAK.map((b, k) => {
        const y = (keluar - k - 1) * TINGGI_STRUK + 8;
        if (y > 900 || t < b.pada) return null;
        return (
          <div key={k} style={{ ...(b.tebal ? gayaSemiPadat : gayaBadan), fontWeight: b.tebal ? 700 : 500, position: "absolute", left: 28, right: 28, top: y, height: TINGGI_STRUK, lineHeight: `${TINGGI_STRUK}px`, fontSize: 38, color: b.tebal ? warna.tinta : tintaPudar(0.75), borderBottom: k % 3 === 0 ? `3px dashed ${warna.mailerTua}` : undefined, whiteSpace: "nowrap", fontVariantNumeric: "tabular-nums" }}>{b.teks}</div>
        );
      })}
    </div>
  );
};

const MesinHitung: React.FC<{ t: number }> = ({ t }) => {
  if (t < 3.1 || t > 18.7) return null;
  const k = CETAK.filter((b) => t >= b.pada).length - 1;
  const sejak = k >= 0 ? t - CETAK[k].pada : 9;
  const getar = sejak < 0.12 ? Math.sin(sejak * 90) * 3 : 0;
  const p = lintasan(t, [
    [3.15, { x: 304, y: 2000 }],
    [3.8, { x: 304, y: 935 }],
    [17.95, { x: 304, y: 935 }],
    [18.6, { x: 304, y: 2100, r: -6 }],
  ]);
  return (
    <Benda p={{ ...p, y: p.y + getar }} w={UKURAN_KALKULATOR.w} h={UKURAN_KALKULATOR.h}>
      <Struk t={t} />
      <Kalkulator layar={k >= 0 ? CETAK[k].layar : "0"} tekan={sejak < 0.11 ? (k * 7) % 10 : -1} />
    </Benda>
  );
};

/** Lilitan struk di badan Sari: dari dada naik ke dahi, menyisakan mata. */
const LILITAN = [
  { y: 916, w: 460 }, { y: 862, w: 450 }, { y: 806, w: 430 }, { y: 748, w: 400 }, { y: 618, w: 370 }, { y: 562, w: 320 },
].map((l, i) => {
  const a = random(`lil${i}`);
  return { ...l, i, mulai: 11.35 + i * 0.3, miring: (i % 2 ? 1 : -1) * (1.6 + a * 2), vx: (a - 0.5) * 900, putar: (a - 0.5) * 420, jatuh: 17.72 + i * 0.03 };
});

const Lilitan: React.FC<{ t: number }> = ({ t }) =>
  t < 11.3 || t > 19 ? null : (
    <>
      {LILITAN.map((l) => {
        const p = maju01(t, l.mulai, 0.3, halus);
        if (p <= 0) return null;
        const d = Math.max(0, t - l.jatuh);
        const goyang = t < 17.7 ? Math.sin(t * 9 + l.i) * 3 : 0;
        return (
          <div key={l.i} style={{ position: "absolute", left: 533 - l.w / 2 + goyang + l.vx * d, top: l.y - 260 * d + 1900 * d * d, width: l.w, height: 66, transform: `rotate(${l.miring + l.putar * d}deg)`, clipPath: d > 0 ? undefined : l.i % 2 ? `inset(-20px 0 -20px ${100 - 100 * p}%)` : `inset(-20px ${100 - 100 * p}% -20px 0)` }}>
            <div style={{ ...gayaBadan, fontWeight: 500, height: 66, lineHeight: "66px", fontSize: 32, overflow: "hidden", whiteSpace: "nowrap", backgroundColor: l.i % 2 ? warna.kertas : "#F6F6FA", color: tintaPudar(0.7), boxShadow: "0 8px 14px -4px rgba(8,6,40,0.5)", borderRadius: 3, paddingLeft: 14 }}>
              {ORANG[l.i][1]} pcs × 30.000 = {(ORANG[l.i][1] * DP).toLocaleString("id-ID")}
            </div>
          </div>
        );
      })}
    </>
  );

const ChatTanya: React.FC<{ t: number }> = ({ t }) => {
  if (t < 14.78 || t > 19) return null;
  const jatuh = maju01(t, 14.78, 0.22, cepat);
  const d = Math.max(0, t - 17.75);
  return (
    <Benda p={{ x: 180 + 500 * d, y: 474 + 1900 * d * d - 200 * d, r: -4 + 120 * d, s: 1.7 - 0.7 * jatuh, o: Math.min(1, jatuh * 3) }} w={700} h={170}>
      <ChatBesar w={700} nama="Kios Lestari" pesan="DP aku berapa, Kak?" ukuran={62} />
    </Benda>
  );
};

const GuntingLewat: React.FC<{ t: number }> = ({ t }) => {
  if (t < 16.9 || t > 18.7) return null;
  const p = lintasan(t, [
    [16.95, { x: 1150, y: 860, r: -4 }],
    [17.4, { x: 620, y: 740, r: -4 }],
    [17.75, { x: 470, y: 740, r: -4 }],
    [18.0, { x: 470, y: 740, r: -4 }],
    [18.55, { x: 1200, y: 640, r: 14 }],
  ]);
  const buka = t < 17.55 ? 1 : 1 - maju01(t, 17.55, 0.16, cepat) + 0.6 * maju01(t, 18, 0.3);
  return (
    <Benda p={{ ...p, s: 1.35 }} w={320} h={200}>
      <Gunting buka={buka} />
    </Benda>
  );
};

// ───────────────────────── HP admin (adegan 4–5) ─────────────────────────

const K = { wajib: 18.62, simpan: 20.75, tutup: 23.95, ya: 25.55 } as const;

const LayarProduk: React.FC<{ t: number }> = ({ t }) => {
  const nyala = maju01(t, K.wajib, 0.18);
  const isi = maju01(t, K.wajib + 0.15, 0.35);
  const angka = "30.000".slice(0, Math.max(0, Math.floor((t - 19.35) / 0.09)));
  return (
    <div style={{ position: "absolute", inset: 0, backgroundColor: warna.kertas }}>
      <KepalaToko judul="Buat Produk PO" />
      <div style={{ height: 320, backgroundColor: warna.mailer, display: "flex", alignItems: "center", justifyContent: "center" }}>
        <Sarimbit warnaKain="olive" />
      </div>
      <div style={{ padding: "30px 34px 0" }}>
        <div style={{ ...gayaJudul, fontSize: 52 }}>Sarimbit Ayu</div>
        <div style={{ ...gayaSemiPadat, fontSize: 46, display: "flex", alignItems: "center", justifyContent: "space-between", marginTop: 40, padding: "28px 28px", borderRadius: 14, border: `3px solid ${nyala > 0.5 ? warna.navy : warna.mailerTua}` }}>
          Wajib DP
          <span style={{ position: "relative", width: 116, height: 64, borderRadius: 32, backgroundColor: nyala > 0.5 ? warna.navy : warna.mailerTua }}>
            <span style={{ position: "absolute", top: 7, left: 7 + 52 * nyala, width: 50, height: 50, borderRadius: 25, backgroundColor: warna.kertas }} />
          </span>
        </div>
        <div style={{ opacity: isi, transform: `translateY(${(1 - isi) * -20}px)` }}>
          <div style={{ ...gayaSemiPadat, fontSize: 36, color: tintaPudar(0.65), margin: "32px 0 14px" }}>Nominal / Pcs</div>
          <div style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 60, height: 112, boxSizing: "border-box", display: "flex", alignItems: "center", padding: "0 28px", borderRadius: 14, border: `3px solid ${warna.mailerTua}`, fontVariantNumeric: "tabular-nums" }}>Rp{angka}</div>
        </div>
        <TombolHP aktif={t > 19.9} style={{ marginTop: 36 }}>{t > K.simpan + 0.05 ? "Tersimpan" : "Simpan"}</TombolHP>
      </div>
    </div>
  );
};

const LayarTutup: React.FC<{ t: number }> = ({ t }) => {
  const naik = maju01(t, K.tutup + 0.1, 0.38);
  const sapu = maju01(t, 24.6, 0.45);
  return (
    <div style={{ position: "absolute", inset: 0, backgroundColor: warna.kertas }}>
      <KepalaToko judul="PreOrder" />
      <div style={{ padding: "36px 34px 0" }}>
        <div style={{ ...gayaJudul, fontSize: 54 }}>PO Sarimbit Ayu</div>
        <div style={{ ...gayaBadan, fontSize: 40, color: tintaPudar(0.7), marginTop: 10 }}>40 pemesan</div>
        <div style={{ height: 300, borderRadius: 14, backgroundColor: warna.mailer, display: "flex", alignItems: "center", justifyContent: "center", marginTop: 28 }}>
          <Sarimbit warnaKain="olive" />
        </div>
        <TombolHP tinggi={118} style={{ marginTop: 36, fontSize: 50 }}>Tutup PO</TombolHP>
      </div>
      <div style={{ position: "absolute", inset: 0, backgroundColor: `rgba(18,14,74,${0.6 * naik})` }} />
      <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 700, padding: "46px 38px", boxSizing: "border-box", borderRadius: "34px 34px 0 0", backgroundColor: warna.kertas, transform: `translateY(${(1 - naik) * 100}%)` }}>
        <div style={{ ...gayaJudul, fontSize: 56 }}>Tutup PO ini?</div>
        <div style={{ ...gayaBadan, fontWeight: 500, fontSize: 42, color: tintaPudar(0.75), marginTop: 26 }}>Yang akan terjadi:</div>
        <div style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 50, lineHeight: 1.36, marginTop: 14 }}>
          {["Tagihan DP terbit", "untuk 40 pembeli"].map((b, i) => (
            <div key={b}>
              <span style={{ position: "relative", display: "inline-block", padding: "0 12px", marginLeft: -12 }}>
                <span style={{ position: "absolute", inset: "4px 0", backgroundColor: warna.stabilo, transform: `scaleX(${Math.min(1, Math.max(0, sapu * 2 - i))})`, transformOrigin: "0 50%" }} />
                <span style={{ position: "relative" }}>{b}</span>
              </span>
            </div>
          ))}
        </div>
        <TombolHP tinggi={124} style={{ marginTop: 52, fontSize: 50 }}>Ya, Tutup PO</TombolHP>
      </div>
    </div>
  );
};

const HP: React.FC<{ t: number }> = ({ t }) => {
  if (t < 18 || t > 27.2) return null;
  const p = lintasan(t, [
    [18.0, { x: 432, y: 1980, s: 0.74, r: 8 }],
    [18.5, { x: 432, y: 508, s: 0.74 }],
    [26.05, { x: 432, y: 508, s: 0.74 }],
    [26.8, { x: 432, y: 2000, s: 0.74 }],
  ]);
  const ganti = maju01(t, A.cara, 0.45, halus);
  return (
    <Benda p={p} w={660} h={1360} asal="0 0">
      <LayarHP jam={t < 22 ? "09.20" : "20.00"} latarLayar={warna.kertas}>
        <div style={{ position: "absolute", inset: "70px 0 0 0", overflow: "hidden" }}>
          <div style={{ position: "absolute", inset: 0, transform: `translateX(${-100 * ganti}%)` }}>
            <LayarProduk t={t} />
          </div>
          <div style={{ position: "absolute", inset: 0, transform: `translateX(${100 - 100 * ganti}%)` }}>
            <LayarTutup t={t} />
          </div>
        </div>
      </LayarHP>
      {(
        [
          [K.wajib, 548, 678],
          [K.simpan, 330, 1024],
          [K.tutup, 330, 766],
          [K.ya, 330, 1128],
        ] as const
      ).map(([klik, x, y]) => (
        <div key={klik} style={{ position: "absolute", left: x, top: y, transform: "scale(1.35)" }}>
          <TitikKlik t={t} klik={klik} />
        </div>
      ))}
    </Benda>
  );
};

// ───────────────────────── 40 tagihan (adegan 5–6) ─────────────────────────

const NAMA40 = (
  "Gamis Nia,Rumah Sekar,Griya Hana,Toko Salma,Hijab Rania,Dinda Store,Omah Batik,Kios Melati,Kios Lestari,Rara Busana,Nadia Moda,Alya Hijab,Toko Berkah,Sinar Mode,Citra Gamis,Mawar Store,Tiara Moda," +
  "Butik Aisyah,Zahra Store,Kirana Moda,Safa Hijab,Anisa Butik,Griya Ayu,Putri Mode,Lia Fashion,Toko Amanah,Nurul Gamis,Hana Busana,Intan Store,Bunda Moda,Ratu Hijab,Toko Hikmah,Dewi Gamis,Melisa Mode,Aura Butik,Kios Barokah,Yasmin Moda,Fitri Store,Omah Gamis,Salsa Hijab"
).split(",");
const UTAMA = 17; // Butik Aisyah
const KISI = { x: 60, y: 480, kolom: 5, w: 180, h: 126 } as const;
const LEMBAR40 = NAMA40.map((nama, i) => ({
  nama,
  pcs: ORANG.find(([n]) => n === nama)?.[1] ?? 2 + Math.floor(random(`pcs${i}`) * 7),
  x: KISI.x + (i % KISI.kolom) * KISI.w + 4,
  y: KISI.y + Math.floor(i / KISI.kolom) * KISI.h + 5,
  terbang: 26.2 + i * 0.042,
}));

const EmpatPuluh: React.FC<{ t: number }> = ({ t }) =>
  t < 26.1 || t > 32.6 ? null : (
    <>
      {LEMBAR40.map((l, i) => {
        if (t < l.terbang) return null;
        if (i === UTAMA && t > A.bukti) return null;
        const p = lintasan(t, [
          [l.terbang, { x: 590, y: 960, s: 0.3, r: -12 }],
          [l.terbang + 0.5, { x: l.x, y: l.y }, 40],
        ]);
        const pergi = maju01(t, A.bukti + (i % 5) * 0.03, 0.4, cepat);
        const angka = maju01(t, 28.75 + Math.floor(i / 5) * 0.1 + (i % 5) * 0.05, 0.5);
        return (
          <Benda key={l.nama} p={{ ...p, y: p.y + pergi * 1500 }} w={172} h={116}>
            <div style={{ width: 172, height: 116, boxSizing: "border-box", borderRadius: 4, borderTop: `9px solid ${warna.navyTerang}`, padding: "10px 9px 0", backgroundColor: warna.kertas, boxShadow: "0 12px 20px -10px rgba(8,6,40,0.7)", whiteSpace: "nowrap" }}>
              <div style={{ ...gayaSemiPadat, fontSize: 24, letterSpacing: "-0.03em" }}>{l.nama}</div>
              {angka > 0 ? (
                <div style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 29, letterSpacing: "-0.03em", color: warna.navy, marginTop: 12, fontVariantNumeric: "tabular-nums" }}>{rp(Math.round((l.pcs * angka)) * DP)}</div>
              ) : (
                <div style={{ ...gayaBadan, fontSize: 26, color: tintaPudar(0.65), marginTop: 12 }}>{l.pcs} pcs</div>
              )}
            </div>
          </Benda>
        );
      })}
    </>
  );

const BarisTagihan: React.FC<{ kiri: string; kanan: string; tebal?: boolean; sapu?: number }> = ({ kiri, kanan, tebal, sapu = 0 }) => (
  <div style={{ ...(tebal ? gayaSemiPadat : gayaBadan), fontWeight: tebal ? 700 : 500, position: "relative", display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: tebal ? 50 : 40, height: tebal ? 92 : 78, fontVariantNumeric: "tabular-nums", whiteSpace: "nowrap" }}>
    <span style={{ position: "absolute", inset: "8px -14px", backgroundColor: warna.stabilo, transform: `scaleX(${sapu})`, transformOrigin: "0 50%" }} />
    <span style={{ position: "relative" }}>{kiri}</span>
    <span style={{ position: "relative" }}>{kanan}</span>
  </div>
);

const Tagihan: React.FC<{ judul: string; children: React.ReactNode; cap?: React.ReactNode }> = ({ judul, children, cap }) => (
  <Kertas style={{ position: "relative", width: 720, overflow: "hidden" }}>
    <div style={{ ...gayaSemiPadat, fontWeight: 700, display: "flex", justifyContent: "space-between", alignItems: "center", height: 96, padding: "0 38px", fontSize: 42, color: warna.kertas, backgroundColor: warna.navy }}>
      <span>{judul}</span>
      <span style={{ fontWeight: 500, fontSize: 36 }}>Butik Aisyah</span>
    </div>
    <div style={{ padding: "24px 38px 26px" }}>{children}</div>
    {cap}
  </Kertas>
);

const DuaTagihan: React.FC<{ t: number }> = ({ t }) => {
  if (t < A.bukti || t > 38.6) return null;
  const u = LEMBAR40[UTAMA];
  const dp = lintasan(t, [
    [A.bukti, { x: u.x, y: u.y, s: 0.24 }],
    [A.bukti + 0.55, { x: 150, y: 620, s: 1 }, 30],
    [34.0, { x: 150, y: 620, s: 1 }],
    [34.6, { x: 66, y: 505, s: 0.74, r: -3 }],
    [37.75, { x: 66, y: 505, s: 0.74, r: -3 }],
    [38.35, { x: 66, y: 2000, s: 0.74, r: -14 }],
  ]);
  const lunas = lintasan(t, [
    [34.15, { x: 1120, y: 900, r: 10 }],
    [34.8, { x: 200, y: 900 }],
    [37.8, { x: 200, y: 900 }],
    [38.45, { x: 200, y: 2000, r: 10 }],
  ]);
  const potong = maju01(t, 36.05, 0.5);
  const cap = maju01(t, 33.1, 0.16, cepat);
  return (
    <>
      <Benda p={dp} w={720} h={420} asal="0 0">
        <Tagihan
          judul="Tagihan DP"
          cap={
            <div style={{ position: "absolute", inset: "96px 0 0 0", display: "flex", alignItems: "center", justifyContent: "center", backgroundColor: `rgba(255,255,255,${0.4 * cap})` }}>
              <Cap p={cap} ukuran={116} miring={-8}>DP lunas</Cap>
            </div>
          }
        >
          <BarisTagihan kiri="Sarimbit Ayu" kanan="5 pcs" />
          <BarisTagihan kiri="DP per pcs" kanan={rp(DP)} />
          <div style={{ borderTop: `4px solid ${warna.tinta}`, margin: "10px 0" }} />
          <BarisTagihan tebal kiri="Total DP" kanan={rp(5 * DP)} />
        </Tagihan>
      </Benda>
      {t > 34.1 ? (
        <Benda p={lunas} w={720} h={430} asal="0 0">
          <Tagihan judul="Tagihan pelunasan">
            <BarisTagihan kiri="5 pcs × Rp250.000" kanan={rp(1_250_000)} />
            <div style={{ opacity: maju01(t, 35.6, 0.25) }}>
              <BarisTagihan kiri="DP dibayar" kanan={`−${rp(150_000)}`} sapu={maju01(t, 35.8, 0.4)} />
            </div>
            <div style={{ borderTop: `4px solid ${warna.tinta}`, margin: "10px 0" }} />
            <BarisTagihan tebal kiri="Sisa bayar" kanan={rp(1_250_000 - 150_000 * potong)} />
          </Tagihan>
        </Benda>
      ) : null}
    </>
  );
};

// ───────────────────────── Sari dan panggung ─────────────────────────

const SariDiMeja: React.FC<{ t: number }> = ({ t }) => {
  const p = lintasan(t, [
    [18.0, { x: 345, y: 555, s: 1.45 }],
    [18.55, { x: 34, y: 640, s: 1.38 }],
    [26.05, { x: 34, y: 640, s: 1.38 }],
    [26.6, { x: 34, y: 1140, s: 1.38 }],
    [37.85, { x: 345, y: 1140, s: 1.45 }],
    [38.45, { x: 345, y: 555, s: 1.45 }],
  ]);
  let raut: RautSari = "biasa";
  if (t < A.masalah) raut = t > 0.45 ? "kaget" : "biasa";
  else if (t < 11.6) raut = "lelah";
  else if (t < 18.6) raut = "kaget";
  else raut = "senang";
  const lirik = t < 3 ? Math.sin(t * 6) * 0.8 : t < 11.4 ? Math.sin(t * 4) * 0.4 : t < 14.7 ? Math.sin(t * 5) : t < 17 ? 0 : t < 18 ? 1 : t < 27 ? 1 : 0;
  const lirikY = t > 14.8 && t < 16.9 ? -1.4 : t < 27 ? 0.9 : 0.3;
  const kedip = Math.max(0, 1 - Math.abs((t % 2.7) - 1.6) / 0.08);
  const ronta = t > 12 && t < 17.6 ? Math.sin(t * 11) * 3 : 0;
  return (
    <Benda p={{ ...p, x: p.x + ronta, y: p.y + Math.sin(t * 1.7) * 3 }} w={UKURAN_SARI.w} h={UKURAN_SARI.h} asal="0 0">
      <Sari raut={raut} lirik={lirik} lirikY={lirikY} kedip={kedip} miring={ronta * 0.8} />
    </Benda>
  );
};

const Hasil: React.FC<{ t: number }> = ({ t }) => {
  if (t < 37.9) return null;
  const masuk = (d: number) => 1 - taruh(t, 37.95 + d, 0.5);
  return (
    <>
      <div style={{ position: "absolute", left: 46, top: 966 + masuk(0) * 700, transform: "scale(0.78)", transformOrigin: "0 100%" }}>
        <Kalkulator layar="0" />
        <div style={{ position: "absolute", left: 0, top: -14, transform: `translateY(${-420 * (1 - maju01(t, 38.35, 0.45))}px) scaleY(0.6)`, transformOrigin: "0 0" }}>
          <KalkulatorTertutup />
        </div>
      </div>
      <div style={{ position: "absolute", left: 762, top: 968 + masuk(0.12) * 700 }}>
        <CangkirTeh t={t} />
      </div>
      <Benda p={{ x: 210, y: 1262 + masuk(0.2) * 800, r: 0 }} w={600} h={210}>
        {[2, 1].map((i) => (
          <Kertas key={i} miring={i % 2 ? 1.6 : -1.8} style={{ position: "absolute", inset: 0, backgroundColor: warna.mailer }}>{null}</Kertas>
        ))}
        <Kertas style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", gap: 34 }}>
          <span style={{ ...gayaJudul, fontSize: 150, color: warna.navy, fontVariantNumeric: "tabular-nums", minWidth: 190, textAlign: "right" }}>{Math.round(40 * maju01(t, 38.2, 0.8))}</span>
          <span style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 46, lineHeight: 1.15 }}>Tagihan DP<br />terbit</span>
        </Kertas>
      </Benda>
    </>
  );
};

const Panggung: React.FC<{ t: number }> = ({ t }) => {
  const dekat = interpolate(t, [3.5, 14.7], [1, 1.05], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) - 0.05 * maju01(t, 17.9, 0.6);
  const mundur = maju01(t, A.ajakan, 1.4, halus);
  const sentakan = (pada: number, kuat: number) => (t > pada && t < pada + 0.35 ? Math.sin((t - pada) * 75) * kuat * (1 - (t - pada) / 0.35) : 0);
  const sentak = sentakan(0.5, 9) + sentakan(15.0, 13) + sentakan(33.25, 7);
  const lampu = lintasan(t, [
    [18.0, { x: 772, y: 704 }],
    [18.5, { x: 1500, y: 704 }],
  ]);
  return (
    <AbsoluteFill style={{ transform: `translateY(${sentak}px) scale(${dekat - 0.18 * mundur})`, transformOrigin: "510px 1180px" }}>
      {t < 19 ? (
        <Benda p={lampu} w={240} h={420}>
          <LampuMeja nyala={1} />
        </Benda>
      ) : null}
      <SariDiMeja t={t} />
      <Lilitan t={t} />
      <Meja />
      {t < 4 ? (
        <Benda p={lintasan(t, [[3.1, { x: 310, y: 880, r: -2 }], [3.7, { x: 310, y: 2000, r: -14 }]])} w={460} h={460}>
          <Kalender t={t} />
        </Benda>
      ) : null}
      <HujanAmplop t={t} />
      <MesinHitung t={t} />
      <ChatTanya t={t} />
      <GuntingLewat t={t} />
      <HP t={t} />
      <EmpatPuluh t={t} />
      <DuaTagihan t={t} />
      <Hasil t={t} />
    </AbsoluteFill>
  );
};

const EFEK: EfekSuara[] = [
  ["cap", 0.5, 0.5],
  ...[0.75, 0.98, 1.2, 1.4, 1.58, 1.75, 1.9, 2.04, 2.17, 2.3].map((p, i) => ["kertas", p, 0.16, 1.1 + (i % 3) * 0.12] as EfekSuara),
  ["langkah", 3.6, 0.25, 0.7],
  ...CETAK.map((b, i) => ["ketuk", b.pada, 0.13, 0.85 + (i % 3) * 0.12] as EfekSuara),
  ...LILITAN.map((l) => ["kertas", l.mulai, 0.2, 1.1] as EfekSuara),
  ["jatuh", 15.0, 0.5],
  ["saklar", 17.68, 0.6, 0.8],
  ["kertas", 17.8, 0.4],
  ["ketuk", K.wajib, 0.25],
  ["ketuk", K.simpan, 0.25],
  ["ketuk", K.tutup, 0.25],
  ["ketuk", K.ya, 0.3],
  ...[26.3, 26.55, 26.8, 27.05, 27.3, 27.55, 27.8].map((p) => ["kertas", p, 0.2, 1.2] as EfekSuara),
  ["kertas", 31.75, 0.3],
  ["cap", 33.25, 0.55],
  ["kertas", 34.3, 0.3],
  ["langkah", 36.05, 0.25],
  ["langkah", 38.3, 0.25, 0.85],
];

export const TagihDpSekaligus: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  return (
    <Latar varian="navy">
      <Panggung t={t} />
      <Judul t={t} dari={-1} sampai={3.1} baris={["PO tutup, DP", "belum ditagih?"]} stabilo="ditagih?" ukuran={112} />
      <Judul t={t} dari={3.4} sampai={11.9} baris={["40 pemesan,", "40 hitungan DP"]} stabilo="hitungan" ukuran={96} />
      <Judul t={t} dari={12.2} sampai={16.85} baris={["Baru 9 dari 40"]} stabilo="9" ukuran={112} />
      <Judul t={t} dari={17.95} sampai={21.8} baris={["DP diatur sekali", "di produk"]} stabilo="sekali" ukuran={96} />
      <Judul t={t} dari={22.15} sampai={26.0} baris={["PO selesai?", "Klik Tutup PO"]} ukuran={96} />
      <Judul t={t} dari={26.25} sampai={28.65} baris={["Tagihan DP", "untuk 40 pembeli"]} ukuran={92} stabilo="40" />
      <Judul t={t} dari={28.75} sampai={31.65} baris={["Jumlahnya sudah", "dihitung"]} stabilo="dihitung" ukuran={92} />
      <Judul t={t} dari={31.95} sampai={33.95} baris={["Pelanggan bayar", "dari tagihannya"]} ukuran={88} />
      <Judul t={t} dari={34.2} sampai={37.75} baris={["DP dipotong", "saat pelunasan"]} ukuran={92} />
      <Judul t={t} dari={38.05} sampai={41.1} baris={["40 tagihan,", "sekali tutup PO"]} stabilo="sekali" ukuran={96} />
      <Judul t={t} dari={41.4} sampai={A.akhir + 1} baris={["Mau lihat caranya", "di toko Anda?"]} stabilo="Anda?" ukuran={96} />
      <BarisAjakan t={t} pada={43.05} />
      <Audio src={staticFile("suara/konten/R02-tagih-dp-satu-satu-narasi-laras.mp3")} />
      <DaftarEfek daftar={EFEK} />
      <SisipOutro setelah={DURASI_ISI} />
    </Latar>
  );
};
