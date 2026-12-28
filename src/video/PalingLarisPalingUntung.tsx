/**
 * R18 · Paling laris, paling untung? — naskah: `naskah/R18-paling-laris-paling-untung.md`. Episode 18 serial "Sehari Jadi Admin PO".
 * Satu jam `t` (detik) mengikuti kata di narasi jadi. Kejutannya: di timbangan besar gunung khimar jauh lebih berat, tetapi
 * begitu kainnya berubah jadi koin laba (1 koin = Rp100.000), timbangannya terbalik.
 */
import { memo } from "react";
import { AbsoluteFill, Audio, random, staticFile, useCurrentFrame } from "remotion";
import { detik, FPS, gayaBadan, gayaJudul, gayaSemiPadat, warna } from "../brand";
import { durasiDenganOutro, Kertas, Latar, LayarHP, SisipOutro } from "../komponen";
import { bahan, Baju, Benda, Hijab, lintasan, maju01, Orang, taruh, TitikKlik, type WarnaKain } from "../komponen/analogi";
import { Gamis, KartuAngka, Koin, MERAH, Plakat } from "./reels/benda";
import { BarisAjakan, cepat, ChatBesar, DaftarEfek, type EfekSuara, halus, Judul, KepalaToko, lurus, Meja, rp, SariPanggung, sentakan } from "./reels/bersama";

/** Awal adegan dari waktu kata `R18-paling-laris-paling-untung-narasi-laras.mp3` (39,44 dtk). */
const A = { masalah: 2.4, puncak: 7.2, cara: 13.3, balik: 20.0, hasil: 27.85, ajakan: 34.5, akhir: 39.9 } as const;
const DURASI_ISI = detik(A.akhir);
export const DURASI_PALING_LARIS = durasiDenganOutro(DURASI_ISI);

// ───────────────────────── Data: satu hitungan untuk kartu, timbangan, dan laporan ─────────────────────────

const KHIMAR = { nama: "Khimar Adiba", pcs: 200, jual: 45_000, modal: 41_000 } as const;
const GAMIS = { nama: "Gamis Nayra", pcs: 40, jual: 150_000, modal: 105_000 } as const;
const laba = (x: { pcs: number; jual: number; modal: number }) => x.pcs * (x.jual - x.modal);
const PER_KOIN = 100_000;

// ───────────────────────── Benda episode ini ─────────────────────────

/** Pita juara, 250 × 270. */
const Pita = memo<{ teks: string }>(({ teks }) => (
  <div style={{ position: "relative", width: 250, height: 270 }}>
    <svg width="250" height="270" viewBox="0 0 250 270" style={{ position: "absolute", inset: 0, overflow: "visible" }} aria-hidden>
      <path d="M76 150 L48 268 L92 244 L116 276 L130 160 Z M174 150 L202 268 L158 244 L134 276 L120 160 Z" fill="#C9B000" />
      {Array.from({ length: 16 }, (_, i) => <circle key={i} cx={125 + Math.cos((i / 16) * Math.PI * 2) * 98} cy={104 + Math.sin((i / 16) * Math.PI * 2) * 98} r="22" fill={warna.stabilo} />)}
      <circle cx="125" cy="104" r="100" fill={warna.stabilo} /><circle cx="125" cy="104" r="84" fill={warna.kertas} />
    </svg>
    <div style={{ ...gayaJudul, position: "absolute", left: 0, width: 250, top: 78, textAlign: "center", fontSize: 37, color: warna.tinta }}>{teks}</div>
  </div>
));
Pita.displayName = "Pita";

/** Tumpukan khimar berundak: baris bawah paling lebar. */
const GunungKhimar: React.FC<{ baris: number[]; s: number; jatuh?: (k: number) => number; kempis?: (k: number) => number }> = ({ baris, s, jatuh, kempis }) => {
  let k = -1;
  const lebar = baris[0];
  return (
    <>
      {baris.flatMap((n, b) =>
        Array.from({ length: n }, (_, i) => {
          k += 1;
          const u = jatuh ? jatuh(k) : 1;
          const g = kempis ? kempis(k) : 0;
          if (u <= 0 || g >= 1) return null;
          return <div key={`${b}-${i}`} style={{ position: "absolute", left: (i + (lebar - n) / 2) * 138 * s + (random(`gx${k}`) - 0.5) * 14 * s - 760 * (1 - u), top: -(b + 1) * 88 * s - 150 * Math.sin(u * Math.PI), transform: `scale(${s * (1 - g)}, ${s}) rotate(${(random(`gr${k}`) - 0.5) * 7 + 60 * (1 - u)}deg)`, transformOrigin: "50% 0" }}><Hijab warnaKain={(["mocca", "dusty", "krem", "sage"] as WarnaKain[])[k % 4]} /></div>;
        }),
      )}
    </>
  );
};

// ───────────────────────── Hook: khimar di podium ─────────────────────────

const Hook: React.FC<{ t: number }> = ({ t }) => {
  if (t > 2.9) return null;
  const pergi = maju01(t, 2.3, 0.4, cepat);
  const tanya = maju01(t, 0.85, 0.35, cepat);
  return (
    <div style={{ position: "absolute", inset: 0, transform: `translateY(${1400 * pergi}px)` }}>
      <svg width="1080" height="1920" style={{ position: "absolute", inset: 0 }} aria-hidden>
        <rect x="-10" y="1270" width="330" height="700" fill="#3B35A8" /><rect x="730" y="1330" width="370" height="700" fill="#3B35A8" />
        <rect x="290" y="1090" width="460" height="900" fill={warna.navyTerang} /><rect x="290" y="1090" width="460" height="22" fill={warna.kertas} />
      </svg>
      <div style={{ ...gayaJudul, position: "absolute", left: 290, width: 460, top: 1130, textAlign: "center", fontSize: 230, lineHeight: 1.1, color: warna.kertas }}>1</div>
      <div style={{ position: "absolute", left: 300, top: 1092 }}><GunungKhimar baris={[3, 3, 2, 2, 1]} s={1.06} /></div>
      <Benda z={3} p={{ x: 385, y: 760, s: 1.3 + 0.03 * Math.sin(t * 6), r: -4 }} w={250} h={270}><Pita teks="Terlaris" /></Benda>
      {tanya > 0 ? <Benda z={4} p={{ x: 730 + 520 * (1 - tanya), y: 560, r: 9 + 50 * (1 - tanya) }} w={230} h={420}><div style={{ ...gayaJudul, fontSize: 520, lineHeight: "420px", color: warna.stabilo }}>?</div></Benda> : null}
    </div>
  );
};

// ───────────────────────── Masalah: 200 lawan 40 ─────────────────────────

const GUNUNG = [6, 6, 5, 5, 4, 3, 2, 1];
const Laku: React.FC<{ t: number }> = ({ t }) => {
  if (t < 2.3 || t > 7.7) return null;
  const pergi = maju01(t, 7.0, 0.4, cepat);
  const hitung = Math.round(KHIMAR.pcs * maju01(t, 3.3, 1.35, lurus));
  const g = Math.round(GAMIS.pcs * maju01(t, 5.45, 0.7, lurus));
  return (
    <div style={{ position: "absolute", inset: 0, transform: `translateX(${-1200 * pergi}px)` }}>
      <div style={{ position: "absolute", inset: 0, transform: `translateY(${100 + 800 * (1 - maju01(t, 2.4, 0.4))}px)` }}><Meja kanan={1700} /></div>
      <div style={{ position: "absolute", left: 50, top: 1222 }}><GunungKhimar baris={GUNUNG} s={0.68} jatuh={(k) => maju01(t, 2.95 + k * 0.052, 0.3, cepat)} /></div>
      {[0, 1, 2].map((i) => <Benda key={i} z={2} p={{ x: 680 + i * 78 + 620 * (1 - maju01(t, 5.25 + i * 0.17, 0.3, cepat)), y: 1010, s: 1.15, r: (i - 1) * 4 }} w={150} h={180}><Baju warnaKain={(["dusty", "sage", "krem"] as WarnaKain[])[i]} /></Benda>)}
      <Benda z={3} p={{ x: 60, y: 1250, s: taruh(t, 3.35, 0.3) }} w={540} h={230}><KartuAngka judul="Khimar" angka={`${hitung} pcs`} w={540} h={230} ukuran={120} ukuranJudul={52} /></Benda>
      <Benda z={3} p={{ x: 625, y: 1250, s: taruh(t, 5.4, 0.3) }} w={335} h={230}><KartuAngka judul="Gamis" angka={`${g} pcs`} w={335} h={230} ukuran={92} ukuranJudul={52} /></Benda>
    </div>
  );
};

// ───────────────────────── Puncak: jari berhenti di tombol kirim ─────────────────────────

const LEMBAR = [["Modal kain", 60, 700, -8], ["Harga jual", 660, 640, 7], ["Ongkos jahit", 70, 1370, 6], ["Modal khimar", 620, 1380, -6]] as const;
const Ragu: React.FC<{ t: number }> = ({ t }) => {
  if (t < 7.1 || t > 13.9) return null;
  const masuk = maju01(t, 7.3, 0.4);
  const pergi = maju01(t, 13.2, 0.4, cepat);
  const pesan = "Pesan khimar lagi, Kak";
  const huruf = Math.round(pesan.length * maju01(t, 8.1, 1.1, lurus));
  const jari = lintasan(t, [[9.3, { x: 1000, y: 1500 }], [9.85, { x: 850, y: 1240 }], [10.2, { x: 850, y: 1240 }], [10.7, { x: 890, y: 1290 }]]);
  const gemetar = t > 9.9 ? Math.sin(t * 24) * 4 : 0;
  return (
    <div style={{ position: "absolute", inset: 0, transform: `translateY(${1000 * (1 - masuk) + 1500 * pergi}px)` }}>
      <SariPanggung t={t} p={{ x: 300, y: 590, s: 1.65 }} raut={t > 10.2 ? "kaget" : "senang"} lirik={t > 10.2 ? 0.5 : 0} lirikY={1} />
      <Meja />
      <Benda z={4} p={{ x: 60, y: 1140 }} w={900} h={190}>
        <div style={{ width: 900, height: 190, borderRadius: 40, backgroundColor: warna.kertas, display: "flex", alignItems: "center", padding: "0 24px 0 40px", boxSizing: "border-box", justifyContent: "space-between", boxShadow: "0 30px 50px -18px rgba(8,6,40,0.9)" }}>
          <div><div style={{ ...gayaBadan, fontWeight: 600, fontSize: 36, color: warna.navy }}>Ke konveksi</div><div style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 56, whiteSpace: "nowrap" }}>{pesan.slice(0, huruf)}{t < 10 && t % 0.7 < 0.4 ? <span style={{ borderLeft: `5px solid ${warna.navy}`, marginLeft: 4 }} /> : null}</div></div>
          <div style={{ width: 136, height: 136, borderRadius: 68, backgroundColor: warna.navy, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}><svg width="70" height="70" viewBox="0 0 70 70" aria-hidden><path d="M8 10 L64 35 L8 60 L18 38 L42 35 L18 32 Z" fill={warna.kertas} /></svg></div>
        </div>
      </Benda>
      {t > 9.3 ? <Benda z={7} p={{ x: jari.x + gemetar, y: jari.y }} w={130} h={240} asal="0 0"><svg width="130" height="240" viewBox="0 0 130 240" style={{ overflow: "visible" }} aria-hidden><g transform="rotate(-24 40 20)"><rect x="16" y="0" width="52" height="170" rx="26" fill={bahan.kulit} stroke={bahan.kulitGelap} strokeWidth="3" /><rect x="22" y="6" width="40" height="38" rx="18" fill="#F6DCC2" /><rect x="6" y="110" width="150" height="150" rx="50" fill={bahan.kulit} /><rect x="0" y="226" width="170" height="800" rx="30" fill={warna.navyTerang} /></g></svg></Benda> : null}
      {LEMBAR.map(([s, x, y, r], i) => {
        const u = maju01(t, 10.55 + i * 0.2, 0.45);
        return u > 0 ? <Benda key={s} z={i < 2 ? 2 : 5} p={{ x, y: y - 700 * (1 - u), r: r + 70 * (1 - u), o: Math.min(1, u * 3) }} w={300} h={190}><Kertas style={{ width: 300, height: 190, boxSizing: "border-box", padding: "26px 10px", textAlign: "center" }}><div style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 42, whiteSpace: "nowrap" }}>{s}</div><div style={{ ...gayaJudul, fontSize: 78, lineHeight: 1.2, color: MERAH }}>Rp ?</div></Kertas></Benda> : null;
      })}
    </div>
  );
};

// ───────────────────────── Caranya: modal terlipat dari harga jual ─────────────────────────

/** Kertas harga jual per pcs, 430 × 620: bagian modalnya terlipat ke belakang, sisanya laba. */
const LipatHarga: React.FC<{ x: { nama: string; jual: number; modal: number }; lipat: number; sisa: number; children: React.ReactNode }> = ({ x, lipat, sisa, children }) => (
  <div style={{ width: 430, height: 620, textAlign: "center" }}>
    <div style={{ height: 300, backgroundColor: warna.kertas, borderRadius: "6px 6px 0 0", boxSizing: "border-box", paddingTop: 22 }}>
      <div style={{ height: 130, display: "flex", justifyContent: "center", alignItems: "center" }}>{children}</div>
      <div style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 40, marginTop: 6 }}>Dijual</div>
      <div style={{ ...gayaJudul, fontSize: 66, lineHeight: 1.1, color: warna.navy }}>{rp(x.jual)}</div>
    </div>
    <div style={{ height: 160, perspective: 900 }}>
      <div style={{ height: 160, transformOrigin: "50% 0", transform: `rotateX(${-lipat * 100}deg)`, opacity: lipat > 0.88 ? 0 : 1, backgroundColor: "#F3DAD5", borderTop: `4px dashed ${MERAH}`, boxSizing: "border-box", paddingTop: 16 }}>
        <div style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 40 }}>Modal</div>
        <div style={{ ...gayaJudul, fontSize: 62, lineHeight: 1.1, color: MERAH }}>−{rp(x.modal)}</div>
      </div>
    </div>
    {sisa > 0 ? <div style={{ marginTop: -148, height: 170, borderRadius: 14, backgroundColor: warna.stabilo, boxSizing: "border-box", paddingTop: 18, transform: `scale(${sisa})` }}><div style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 40 }}>Laba per pcs</div><div style={{ ...gayaJudul, fontSize: 74, lineHeight: 1.1 }}>{rp(x.jual - x.modal)}</div></div> : null}
  </div>
);

const Laporan: React.FC<{ t: number }> = ({ t }) => {
  if (t < 13.2 || t > 20.6) return null;
  const pergi = maju01(t, 19.9, 0.4, cepat);
  const kartu = maju01(t, 17.2, 0.45);
  const p = lintasan(t, [[13.45, { x: 420, y: 2000, s: 0.88, r: 5 }], [14.1, { x: 380, y: 520, s: 0.88 }], [17.05, { x: 380, y: 520, s: 0.88 }], [17.5, { x: 380, y: 2100, s: 0.88 }]]);
  const buka = maju01(t, 15.95, 0.3);
  return (
    <div style={{ position: "absolute", inset: 0, transform: `translateY(${1500 * pergi}px)` }}>
      <Benda p={{ x: 40 - 800 * (1 - maju01(t, 13.75, 0.45) + maju01(t, 16.95, 0.4, cepat)), y: 760, s: 1.5 }} w={220} h={250} asal="0 0"><Orang warnaKain="olive" baju="mocca" badan={300} /></Benda>
      <div style={{ position: "absolute", inset: 0, transform: `translateY(${900 * (1 - maju01(t, 13.4, 0.4)) + 160 * kartu}px)` }}><Meja /></div>
      <Benda z={5} p={{ x: 40 - 800 * maju01(t, 16.95, 0.4, cepat), y: 1200, s: taruh(t, 14.3, 0.3) }} w={330} h={96}><Plakat w={330} h={96} ukuran={46}>Pemilik toko</Plakat></Benda>
      <Benda z={6} p={p} w={660} h={1360} asal="0 0">
        <LayarHP jam="17.30" latarLayar={warna.mailer}>
          <div style={{ position: "absolute", inset: "70px 0 0 0", backgroundColor: warna.mailer }}>
            <KepalaToko judul={buka > 0.5 ? "Laba per Produk" : "Laporan"} />
            {buka < 1 ? <div style={{ padding: "26px 28px", opacity: 1 - buka }}>{["Penjualan", "Laba Rugi", "Laba per Produk", "Stok"].map((s, i) => <div key={s} style={{ position: "relative", height: 150, marginBottom: 20, borderRadius: 14, display: "flex", alignItems: "center", padding: "0 30px", ...gayaSemiPadat, fontWeight: 700, fontSize: 54, backgroundColor: i === 2 && t > 15.7 ? warna.stabilo : warna.kertas }}>{s}{i === 2 ? <div style={{ position: "absolute", left: 470, top: 84 }}><TitikKlik t={t} klik={15.75} /></div> : null}</div>)}</div> : null}
            {buka > 0 ? <div style={{ position: "absolute", left: 28, right: 28, top: 124, opacity: buka }}>{["Terjual", "Omzet", "Modal", "Laba Kotor"].map((s, i) => { const m = maju01(t, 16.1 + i * 0.14, 0.25); return <div key={s} style={{ height: 160, marginBottom: 20, borderRadius: 14, backgroundColor: i === 3 ? warna.stabilo : warna.kertas, display: "flex", alignItems: "center", padding: "0 32px", ...gayaSemiPadat, fontWeight: 700, fontSize: 60, opacity: m, transform: `translateX(${(1 - m) * 100}px)` }}>{s}</div>; })}</div> : null}
          </div>
        </LayarHP>
      </Benda>
      {[KHIMAR, GAMIS].map((x, i) => (
        <Benda key={x.nama} z={7} p={{ x: 60 + i * 470 + (i ? 1 : -1) * 900 * (1 - maju01(t, 17.1 + i * 0.12, 0.4)), y: 670 }} w={430} h={620}>
          <LipatHarga x={x} lipat={maju01(t, 18.4 + i * 0.12, 0.6, halus)} sisa={taruh(t, 19.0 + i * 0.12, 0.3)}>{i ? <div style={{ transform: "scale(0.7)" }}><Baju warnaKain="dusty" /></div> : <Hijab warnaKain="mocca" />}</LipatHarga>
        </Benda>
      ))}
    </div>
  );
};

// ───────────────────────── Kejutan: timbangan terbalik ─────────────────────────

const POROS = { x: 510, y: 640 } as const;
const LENGAN = 250;
const TALI = 330;
/** Letak koin di piring: baris dari bawah. */
const susunKoin = (baris: number[], d: number) => baris.flatMap((n, b) => Array.from({ length: n }, (_, i) => ({ x: (i - (n - 1) / 2) * d, y: -(b + 1) * d * 0.82 })));
const KOIN_KHIMAR = susunKoin([4, 3, 1], 82);
const KOIN_GAMIS = susunKoin([5, 4, 4, 3, 2], 74);
const UBAH_K = 21.75;
const UBAH_G = 25.1;
const jatuhKoin = (k: number) => UBAH_G + 0.25 + k * 0.07;

const Timbangan: React.FC<{ t: number }> = ({ t }) => {
  if (t < 19.9 || t > 28.4) return null;
  const masuk = maju01(t, 20.05, 0.45);
  const pergi = maju01(t, 27.7, 0.45, cepat);
  // miring: kiri turun = negatif; tiap perubahan berayun lalu diam
  const ayun = (pada: number, kuat: number) => (t > pada ? kuat * Math.exp(-(t - pada) * 2.6) * Math.sin((t - pada) * 9) : 0);
  const miring = -17 * maju01(t, 20.35, 0.5, halus) + 6 * maju01(t, UBAH_K + 0.2, 0.5, halus) + 28 * maju01(t, UBAH_G + 0.6, 1.0, halus) + ayun(20.8, 3) + ayun(UBAH_K + 0.6, 2) + ayun(UBAH_G + 1.55, 4);
  const rad = (miring * Math.PI) / 180;
  const piring = [-1, 1].map((k) => ({ x: POROS.x + k * LENGAN * Math.cos(rad), y: POROS.y + k * LENGAN * Math.sin(rad) }));
  const nilaiK = laba(KHIMAR) * maju01(t, UBAH_K + 0.1, 0.6, lurus);
  const nilaiG = laba(GAMIS) * maju01(t, UBAH_G + 0.3, 1.2, lurus);
  const bulat = (n: number) => rp(Math.round(n / PER_KOIN) * PER_KOIN);
  return (
    <div style={{ position: "absolute", inset: 0, transform: `translateY(${1500 * (1 - masuk)}px) translateX(${-1200 * pergi}px)` }}>
      <div style={{ position: "absolute", inset: 0, transform: "translateY(270px)" }}><Meja /></div>
      <svg width="1080" height="1920" style={{ position: "absolute", inset: 0, overflow: "visible" }} aria-hidden>
        <path d={`M${POROS.x - 15} ${POROS.y} L${POROS.x + 15} ${POROS.y} L${POROS.x + 24} 1390 L${POROS.x - 24} 1390 Z`} fill={bahan.logamGelap} />
        <path d={`M${POROS.x - 170} 1424 Q${POROS.x - 150} 1376 ${POROS.x} 1376 Q${POROS.x + 150} 1376 ${POROS.x + 170} 1424 Z`} fill={bahan.logam} />
        {piring.map((q, i) => <g key={i}><path d={`M${q.x} ${q.y} L${q.x - 190} ${q.y + TALI} M${q.x} ${q.y} L${q.x + 190} ${q.y + TALI}`} stroke={warna.mailerTua} strokeWidth="6" /></g>)}
        <g transform={`rotate(${miring} ${POROS.x} ${POROS.y})`}><rect x={POROS.x - LENGAN - 20} y={POROS.y - 15} width={LENGAN * 2 + 40} height="30" rx="15" fill={warna.kertas} /></g>
        <circle cx={POROS.x} cy={POROS.y} r="34" fill={warna.navyTerang} stroke={warna.kertas} strokeWidth="10" />
      </svg>
      {piring.map((q, i) => (
        <div key={i} style={{ position: "absolute", left: q.x, top: q.y + TALI }}>
          {i === 0 ? (
            <>
              <div style={{ position: "absolute", left: -178, top: 4 }}><GunungKhimar baris={[4, 4, 3, 2, 1]} s={0.64} kempis={(k) => maju01(t, UBAH_K - 0.2 + k * 0.03, 0.18, lurus)} /></div>
              {KOIN_KHIMAR.map((c, k) => { const s = taruh(t, UBAH_K + 0.05 + k * 0.05, 0.25); return s > 0 ? <div key={k} style={{ position: "absolute", left: c.x - 41, top: c.y - 10, transform: `scale(${s})` }}><Koin s={82} /></div> : null; })}
            </>
          ) : (
            <>
              {[0, 1, 2].map((k) => { const g = maju01(t, UBAH_G + k * 0.06, 0.2, lurus); return g < 1 ? <div key={k} style={{ position: "absolute", left: -120 + k * 48, top: -170, transform: `scale(${1 - g}, 1) rotate(${(k - 1) * 4}deg)` }}><Baju warnaKain={(["dusty", "sage", "krem"] as WarnaKain[])[k]} /></div> : null; })}
              {KOIN_GAMIS.map((c, k) => { const u = maju01(t, jatuhKoin(k), 0.26, cepat); return u > 0 ? <div key={k} style={{ position: "absolute", left: c.x - 37 + 420 * (1 - u), top: c.y - 12 - 130 * Math.sin(u * Math.PI) }}><Koin s={74} /></div> : null; })}
            </>
          )}
          <svg width="420" height="60" viewBox="0 0 420 60" style={{ position: "absolute", left: -210, top: 0 }} aria-hidden><path d="M0 0 L420 0 Q390 56 210 56 Q30 56 0 0 Z" fill={bahan.logam} /><rect x="0" y="0" width="420" height="12" rx="6" fill={warna.kertas} /></svg>
          <div style={{ position: "absolute", left: -210, top: 78 }}>
            <KartuAngka judul={(i ? nilaiG : nilaiK) > 0 ? (i ? "Laba Gamis" : "Laba Khimar") : i ? "Gamis" : "Khimar"} angka={(i ? nilaiG : nilaiK) > 0 ? bulat(i ? nilaiG : nilaiK) : i ? `${GAMIS.pcs} pcs` : `${KHIMAR.pcs} pcs`} w={420} h={176} ukuran={64} ukuranJudul={44} sorot={i === 1 && t > UBAH_G + 1.6} />
          </div>
        </div>
      ))}
      <Benda z={5} p={{ x: 260, y: 1430 - 20, s: taruh(t, UBAH_K + 0.7, 0.3) }} w={500} h={80}><Plakat w={500} h={80} ukuran={40} navy>1 koin = {rp(PER_KOIN)}</Plakat></Benda>
    </div>
  );
};

// ───────────────────────── Hasil: urutan laporan ─────────────────────────

const DAFTAR = [
  { nama: KHIMAR.nama, pcs: KHIMAR.pcs, laba: laba(KHIMAR), ke: 1 },
  { nama: "Tunik Mela", pcs: 85, laba: 640_000, ke: 2 },
  { nama: GAMIS.nama, pcs: GAMIS.pcs, laba: laba(GAMIS), ke: 0 },
] as const;
const NAIK = 28.95;
const Urutan: React.FC<{ t: number }> = ({ t }) => {
  if (t < 27.7 || t > 35) return null;
  const pergi = maju01(t, 34.35, 0.45, cepat);
  const u = maju01(t, NAIK, 0.75, halus);
  const isi = taruh(t, 31.95, 0.3);
  return (
    <div style={{ position: "absolute", inset: 0, transform: `translateX(${-1200 * pergi}px)` }}>
      <Benda p={{ x: 60, y: 520 + 1300 * (1 - maju01(t, 27.95, 0.45)) }} w={900} h={940}>
        <div style={{ position: "relative", width: 900, height: 800, borderRadius: 26, backgroundColor: warna.mailer, boxShadow: "0 40px 70px -20px rgba(8,6,40,0.95)" }}>
          <div style={{ ...gayaJudul, height: 130, borderRadius: "26px 26px 0 0", backgroundColor: warna.navyTerang, color: warna.kertas, fontSize: 62, display: "flex", alignItems: "center", padding: "0 40px" }}>Laba per Produk</div>
          {DAFTAR.map((d, i) => {
            const pos = i + (d.ke - i) * u;
            const juara = d.ke === 0;
            return (
              <div key={d.nama} style={{ position: "absolute", left: 24, top: 154 + pos * 212, width: 852, height: 192, zIndex: juara ? 3 : 1, borderRadius: 16, backgroundColor: juara && u > 0.9 ? warna.stabilo : warna.kertas, transform: `scale(${1 + (juara ? 0.06 * Math.sin(u * Math.PI) : 0)})`, boxShadow: juara ? "0 18px 34px -12px rgba(8,6,40,0.6)" : undefined, display: "flex", alignItems: "center", gap: 24, padding: "0 30px", boxSizing: "border-box" }}>
                <div style={{ width: 120, display: "flex", justifyContent: "center", flexShrink: 0 }}>{i === 0 ? <div style={{ transform: "scale(0.82)" }}><Hijab warnaKain="mocca" /></div> : <Gamis w={128} warnaKain={i === 1 ? "sage" : "dusty"} />}</div>
                <div style={{ flex: 1, ...gayaSemiPadat, fontWeight: 700, fontSize: 48, lineHeight: 1.2, whiteSpace: "nowrap" }}>{d.nama}<div style={{ ...gayaBadan, fontWeight: 600, fontSize: 40 }}>Terjual {d.pcs}</div></div>
                <div style={{ textAlign: "right" }}><div style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 36 }}>Laba Kotor</div><div style={{ ...gayaJudul, fontSize: 56, lineHeight: 1.15, color: juara && u > 0.9 ? warna.tinta : warna.navy, whiteSpace: "nowrap" }}>{rp(d.laba)}</div></div>
              </div>
            );
          })}
        </div>
      </Benda>
      {isi > 0 ? <Benda z={5} p={{ x: 135, y: 1350, s: isi }} w={750} h={130}><Plakat w={750} h={130} ukuran={56}>Asal modalnya sudah diisi</Plakat></Benda> : null}
    </div>
  );
};

// ───────────────────────── Ajakan: menyiapkan PO gamis ─────────────────────────

const Siapkan: React.FC<{ t: number }> = ({ t }) => {
  if (t < 34.3) return null;
  const m = maju01(t, 34.5, 0.5);
  return (
    <>
      <SariPanggung t={t} p={{ x: 40 - 700 * (1 - m), y: 640, s: 1.45 }} raut="senang" lirik={0.8} />
      <Benda p={{ x: 640 + 700 * (1 - m), y: 730, s: 1.6 }} w={220} h={250} asal="0 0"><Orang warnaKain="olive" baju="mocca" badan={300} /></Benda>
      <div style={{ position: "absolute", inset: 0, transform: `translateY(${900 * (1 - maju01(t, 34.4, 0.4))}px)` }}><Meja /></div>
      <Benda z={3} p={{ x: 345, y: 800 - 240 * (1 - maju01(t, 35.1, 0.45, cepat)), o: maju01(t, 35.1, 0.2), r: 3 * Math.sin(t * 2.4) }} w={330} h={374} asal="50% 0"><Gamis w={330} /></Benda>
      <Benda z={4} p={{ x: 385, y: 1070, s: taruh(t, 35.75, 0.35), r: -4 }} w={250} h={270}><Pita teks="Teruntung" /></Benda>
      <Benda z={5} p={{ x: 130, y: 1350, s: taruh(t, 36.2, 0.35) }} w={760} h={130}><ChatBesar pesan="Yuk, buka PO gamis lagi" w={760} ukuran={56} /></Benda>
    </>
  );
};

const Panggung: React.FC<{ t: number }> = ({ t }) => {
  const mundur = maju01(t, 36.6, 1.6, halus);
  const getar = sentakan(t, 1.2, 14) + sentakan(t, 4.7, 5) + sentakan(t, 20.85, 9) + sentakan(t, UBAH_G + 1.6, 16) + sentakan(t, NAIK + 0.75, 8);
  return (
    <AbsoluteFill style={{ transform: `translateY(${getar}px) scale(${1 - 0.06 * mundur})`, transformOrigin: "510px 1180px" }}>
      <Hook t={t} />
      <Laku t={t} />
      <Ragu t={t} />
      <Laporan t={t} />
      <Timbangan t={t} />
      <Urutan t={t} />
      <Siapkan t={t} />
    </AbsoluteFill>
  );
};

const EFEK: EfekSuara[] = [
  ["cap", 0.05, 0.3], ["jatuh", 1.18, 0.5, 0.9], ["sedot", 2.35, 0.16], ...Array.from({ length: 9 }, (_, i) => ["jatuh", 3.2 + i * 0.18, 0.18, 1.2 + (i % 3) * 0.08] as EfekSuara), ["cap", 4.7, 0.3], ...[0, 1, 2].map((i) => ["jatuh", 5.53 + i * 0.17, 0.26, 1.1] as EfekSuara), ["cap", 6.15, 0.26],
  ["sedot", 7.15, 0.16], ...Array.from({ length: 9 }, (_, i) => ["ketuk", 8.12 + i * 0.12, 0.2, 1.35] as EfekSuara), ["salah", 10.2, 0.24], ...LEMBAR.map((_, i) => ["kertas", 10.8 + i * 0.2, 0.32, 1 + i * 0.05] as EfekSuara),
  ["sedot", 13.35, 0.16], ["saklar", 15.75, 0.5], ...[0, 1, 2, 3].map((i) => ["ketuk", 16.1 + i * 0.14, 0.22, 1 + i * 0.1] as EfekSuara), ["kertas", 17.3, 0.34], ["kertas", 18.45, 0.45, 0.85], ["cap", 19.1, 0.3], ["cap", 19.22, 0.3, 1.1],
  ["sedot", 20.0, 0.16], ["jatuh", 20.8, 0.5, 0.85], ...KOIN_KHIMAR.map((_, i) => ["ketuk", UBAH_K + 0.08 + i * 0.05, 0.22, 1.5] as EfekSuara), ...KOIN_GAMIS.map((_, i) => ["ketuk", jatuhKoin(i) + 0.24, 0.24, 1.3 + i * 0.03] as EfekSuara), ["jatuh", UBAH_G + 1.6, 0.65, 0.8],
  ["sedot", 27.75, 0.16], ["sedot", NAIK, 0.24, 1.1], ["cap", NAIK + 0.75, 0.5], ["langkah", 32.0, 0.28], ["sedot", 34.35, 0.16], ["jatuh", 35.5, 0.32, 1.1], ["cap", 35.95, 0.4], ["langkah", 36.25, 0.28],
];

export const PalingLarisPalingUntung: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  return (
    <Latar varian="navy">
      <Panggung t={t} />
      <Judul t={t} dari={-1} sampai={2.3} baris={["Paling laris,", "paling untung?"]} stabilo="untung?" ukuran={108} />
      <Judul t={t} dari={2.55} sampai={7.0} baris={["Khimar laris,", "gamis sedikit"]} ukuran={106} />
      <Judul t={t} dari={7.4} sampai={10.35} baris={["Mau pesan", "khimar lagi"]} ukuran={108} />
      <Judul t={t} dari={10.5} sampai={13.2} baris={["Tapi untungnya", "berapa?"]} stabilo="berapa?" ukuran={104} />
      <Judul t={t} dari={13.6} sampai={17.1} baris={["Buka laporan", "Laba per Produk"]} ukuran={100} />
      <Judul t={t} dari={17.3} sampai={19.9} baris={["Harga jual", "dikurangi modal"]} ukuran={102} />
      <Judul t={t} dari={20.2} sampai={25.0} baris={["Banyak lakunya,", "sedikit untungnya"]} ukuran={98} />
      <Judul t={t} dari={25.15} sampai={27.7} baris={["Gamis lebih", "untung"]} stabilo="untung" ukuran={108} />
      <Judul t={t} dari={28.0} sampai={34.3} baris={["Laba terbesar", "di paling atas"]} ukuran={104} />
      <Judul t={t} dari={34.65} sampai={A.akhir + 1} baris={["Produk mana yang", "paling untung?"]} stabilo="untung?" ukuran={98} />
      <BarisAjakan t={t} pada={37.3} />
      <Audio src={staticFile("suara/konten/R18-paling-laris-paling-untung-narasi-laras.mp3")} />
      <DaftarEfek daftar={EFEK} />
      <SisipOutro setelah={DURASI_ISI} />
    </Latar>
  );
};
