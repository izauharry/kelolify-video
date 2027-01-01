/**
 * R42 · "Kak, resinya mana?" — naskah: `naskah/R42-kak-resinya-mana.md`.
 * Episode 42 serial "Sehari Jadi Admin PO". Satu jam `t` (detik) mengikuti kata di narasi jadi. Kejutannya: tumpukan struk
 * kurir tersusun jadi papan jadwal, lalu dua puluh barisnya membalik dari tanda tanya ke nomor resi.
 */
import { memo } from "react";
import { AbsoluteFill, Audio, random, staticFile, useCurrentFrame } from "remotion";
import { detik, FPS, gayaBadan, gayaJudul, gayaSemiPadat, tintaPudar, warna } from "../brand";
import { durasiDenganOutro, Latar, LayarHP, SisipOutro } from "../komponen";
import { bahan, Benda, CangkirTeh, JamDinding, maju01, MobilKurir, taruh, TitikKlik } from "../komponen/analogi";
import { Gamis, MejaRendah, MERAH, Plakat } from "./reels/benda";
import { BarisAjakan, cepat, ChatBesar, DaftarEfek, type EfekSuara, halus, Judul, KepalaToko, lurus, SariPanggung, sentakan, TombolHP } from "./reels/bersama";

/** Akhir isi: narasi `R42-kak-resinya-mana-narasi-laras.mp3` selesai di 41,8 dtk. */
const A = { akhir: 42.3 } as const;
const DURASI_ISI = detik(A.akhir);
export const DURASI_RESINYA_MANA = durasiDenganOutro(DURASI_ISI);

// ───────────────────────── Data (fiktif) ─────────────────────────

const NAMA = ["Aisyah", "Nia", "Sekar", "Rani", "Dewi", "Putri", "Maya", "Lina", "Tika", "Wulan", "Ayu", "Rina", "Sinta", "Yuni", "Fitri", "Indah", "Laila", "Nadia", "Ratna", "Vina"] as const;
const RESI = NAMA.map((n) => {
  const d = (k: number) => String(Math.floor(random(`${n}${k}`) * 9000) + 1000);
  return `${d(1)} ${d(2)}`;
});
const JUMLAH = NAMA.length;

// ───────────────────────── Benda ─────────────────────────

/** Dus kecil berlabel, 130 × 104. */
const Dus = memo<{ w?: number }>(({ w = 130 }) => (
  <svg width={w} height={(w * 104) / 130} viewBox="0 0 130 104" style={{ display: "block", overflow: "visible" }} aria-hidden>
    <rect width="130" height="104" rx="3" fill={bahan.kardus} stroke={bahan.kardusGelap} strokeWidth="3" />
    <rect x="52" y="0" width="26" height="104" fill={bahan.lakbanTerang} />
    <rect x="12" y="48" width="52" height="40" rx="2" fill={warna.kertas} />
    <path d="M18 60 L56 60 M18 72 L46 72" stroke={warna.tinta} strokeWidth="5" opacity="0.7" />
  </svg>
));
Dus.displayName = "Dus";

/** Struk kurir, 170 × 250. Tanpa nama ekspedisi. */
const StrukKurir = memo<{ nama: string; w?: number }>(({ nama, w = 170 }) => (
  <svg width={w} height={(w * 250) / 170} viewBox="0 0 170 250" style={{ display: "block", overflow: "visible", filter: "drop-shadow(0 7px 8px rgba(8,6,40,0.4))" }} aria-hidden>
    <path d="M0 0 H170 V238 L156 250 L142 238 L128 250 L114 238 L100 250 L86 238 L72 250 L58 238 L44 250 L30 238 L16 250 L0 238 Z" fill={warna.kertas} />
    <text x="85" y="36" textAnchor="middle" fontFamily="Inter" fontWeight="700" fontSize="26" fill={warna.tinta}>Struk kirim</text>
    <text x="85" y="76" textAnchor="middle" fontFamily="Inter" fontWeight="700" fontSize="32" fill={warna.navy}>{nama}</text>
    {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((i) => <rect key={i} x={18 + i * 10.5} y="96" width={i % 3 === 1 ? 7 : 4} height="62" fill={warna.tinta} />)}
    <path d="M18 184 L152 184 M18 208 L118 208" stroke={warna.tinta} strokeWidth="6" opacity="0.45" />
  </svg>
));
StrukKurir.displayName = "StrukKurir";

/** Papan jadwal dua puluh baris, 930 × 800. `balik(i)` 0..1 = baris membalik ke nomor resi; `cek(i)` 0..1 = centangnya. */
const PAPAN = { w: 930, h: 800 } as const;
const Papan: React.FC<{ tampak: (i: number) => number; balik: (i: number) => number; cek: (i: number) => number; sorot?: (i: number) => number; kepala?: string }> = ({ tampak, balik, cek, sorot, kepala = "Sedang Dikirim" }) => (
  <div style={{ position: "relative", width: PAPAN.w, height: PAPAN.h, borderRadius: 22, backgroundColor: "#0E0B3D", border: `8px solid ${warna.navyTerang}`, boxSizing: "border-box", boxShadow: "0 34px 60px -20px rgba(8,6,40,0.95)", whiteSpace: "nowrap" }}>
    <div style={{ ...gayaJudul, height: 84, display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 26px", fontSize: 44, color: warna.kertas }}><span>{kepala}</span><span style={{ fontSize: 38 }}>{JUMLAH} paket</span></div>
    {NAMA.map((n, i) => {
      const a = tampak(i);
      const b = balik(i);
      const c = cek(i);
      const isi = b > 0.5;
      return (
        <div key={n} style={{ ...gayaSemiPadat, position: "absolute", left: 16 + Math.floor(i / 10) * 448, top: 92 + (i % 10) * 68, width: 434, height: 60, borderRadius: 8, backgroundColor: c > 0.5 ? "#2B2780" : "#1D1870", display: "flex", alignItems: "center", color: warna.kertas, fontSize: 33, opacity: a, transform: `scale(${1 + 0.05 * (sorot?.(i) ?? 0)}, ${a})`, boxShadow: sorot && sorot(i) > 0.05 ? `inset 0 0 0 5px ${warna.kertas}` : undefined }}>
          <span style={{ width: 138, paddingLeft: 14 }}>{n}</span>
          <span style={{ width: 210, height: 48, borderRadius: 6, backgroundColor: isi ? warna.kertas : warna.mailerTua, color: warna.tinta, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, fontSize: 34, fontVariantNumeric: "tabular-nums", transform: `scaleY(${Math.max(0.06, Math.abs(1 - 2 * b))})` }}>{isi ? RESI[i] : "?"}</span>
          <span style={{ marginLeft: 12, transform: `scale(${c})` }}><svg width="46" height="46" viewBox="0 0 66 66" style={{ display: "block" }} aria-hidden><circle cx="33" cy="33" r="33" fill="#33723F" /><path d="M18 34 L29 45 L49 23" stroke={warna.kertas} strokeWidth="8" fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg></span>
        </div>
      );
    })}
  </div>
);

/** HP tergeletak atau berdiri kecil, 190 × 340; `getar` 0..1. */
const HpSari: React.FC<{ nyala: boolean; angka?: number }> = ({ nyala, angka = 0 }) => (
  <div style={{ position: "relative", width: 190, height: 340, borderRadius: 34, boxSizing: "border-box", border: "12px solid #0E0D12", outline: `4px solid ${bahan.logam}`, backgroundColor: nyala ? warna.navyLembut : "#26233F", display: "flex", alignItems: "center", justifyContent: "center" }}>
    {nyala ? <svg width="104" height="96" viewBox="0 0 104 96" aria-hidden><path d="M10 8 H94 Q102 8 102 16 V64 Q102 72 94 72 H42 L18 94 V72 H10 Q2 72 2 64 V16 Q2 8 10 8 Z" fill={warna.navy} /><path d="M22 30 H82 M22 50 H64" stroke={warna.kertas} strokeWidth="9" strokeLinecap="round" /></svg> : null}
    {angka > 0 ? <div style={{ ...gayaJudul, position: "absolute", right: -46, top: -40, minWidth: 92, height: 92, borderRadius: 46, backgroundColor: MERAH, color: warna.kertas, fontSize: 52, display: "flex", alignItems: "center", justifyContent: "center", fontVariantNumeric: "tabular-nums" }}>{angka}</div> : null}
  </div>
);

// ───────────────────────── Hook: pertanyaan yang sama dari segala arah ─────────────────────────

const TANYA = [
  ["Resinya mana?", -1, 72, 560, 400], ["Kak, resi?", -1, 590, 690, 340], ["Resiku mana?", 0.25, 560, 530, 380], ["Resinya mana?", 0.5, 72, 1130, 400], ["Kak?", 0.72, 720, 850, 220],
  ["Nomor resinya?", 0.92, 540, 1150, 420], ["Resi ya, Kak", 1.1, 72, 720, 370], ["Resinya mana?", 1.28, 560, 1000, 400],
] as const;
const Hook: React.FC<{ t: number }> = ({ t }) => {
  if (t > 2.4) return null;
  const pergi = maju01(t, 1.85, 0.4, cepat);
  return (
    <div style={{ position: "absolute", inset: 0, transform: `translateX(${-1300 * pergi}px)` }}>
      <SariPanggung t={t} p={{ x: 310, y: 790, s: 1.5 }} raut={t > 0.75 ? "kaget" : "lelah"} lirik={Math.sin(t * 7)} lirikY={-0.3} miring={2 * Math.sin(t * 8)} />
      <MejaRendah y={1300} />
      <Benda z={4} p={{ x: 415, y: 1140, s: 0.95, r: 3 * Math.sin(t * 44) }} w={190} h={340}><HpSari nyala angka={Math.round(4 + 16 * maju01(t, 0, 1.5, lurus))} /></Benda>
      {TANYA.map(([isi, d, x, y, w], i) => <Benda key={i} z={5 + i} p={{ x, y, s: taruh(t, d, 0.25), r: (i % 2 ? 3 : -3) + 1.2 * Math.sin(t * 6 + i) }} w={w} h={120} asal="50% 50%"><ChatBesar pesan={isi} w={w} ukuran={48} /></Benda>)}
    </div>
  );
};

// ───────────────────────── Awal: dua puluh paket berangkat, malamnya chat ramai ─────────────────────────

const BERANGKAT = 4.3;
const MALAM = [["Gamis Nia", 6.2], ["Rumah Sekar", 6.75], ["Toko Rani", 7.3], ["Butik Aisyah", 7.9], ["Dewi", 8.4], ["Maya", 8.8]] as const;
const Sore: React.FC<{ t: number }> = ({ t }) => {
  if (t < 1.8 || t > 10.5) return null;
  const m = maju01(t, 2.0, 0.42);
  const pergi = maju01(t, 9.75, 0.4, cepat);
  const jalan = maju01(t, BERANGKAT, 1.05, cepat);
  const gelap = maju01(t, 5.35, 0.7, halus);
  const muncul = maju01(t, 5.5, 0.45);
  return (
    <div style={{ position: "absolute", inset: 0, transform: `translateX(${1300 * (1 - m) - 1300 * pergi}px)` }}>
      <div style={{ position: "absolute", left: -200, top: -200, width: 1700, height: 2400, backgroundColor: "#0B0834", opacity: 0.5 * gelap }} />
      {t > 5.4 ? <SariPanggung t={t} p={{ x: 40 - 700 * (1 - muncul), y: 890, s: 1.22 }} raut={t > 7.6 ? "lelah" : "kaget"} lirik={1} lirikY={-0.2} /> : null}
      <MejaRendah y={1300} />
      {jalan < 1 ? (
        <Benda z={4} p={{ x: 170 + 1300 * jalan, y: 830 + (t > BERANGKAT - 0.5 ? 3 * Math.sin(t * 40) : 0), s: 1.45 }} w={560} h={320} asal="0 0">
          <MobilKurir putar={jalan * 1500} />
        </Benda>
      ) : null}
      {/* paket melompat ke mobil */}
      {t < BERANGKAT ? Array.from({ length: JUMLAH }, (_, i) => {
        const p = maju01(t, 3.0 + i * 0.05, 0.3, lurus);
        const asal = { x: 60 + (i % 7) * 128, y: 1196 - Math.floor(i / 7) * 104 };
        return p < 1 ? <Benda key={i} z={5} p={{ x: asal.x + (330 - asal.x) * p, y: asal.y + (1000 - asal.y) * p - 500 * p * (1 - p), r: 90 * p, s: 1 - 0.5 * p }} w={130} h={104}><Dus /></Benda> : null;
      }) : null}
      <Benda z={6} p={{ x: 290, y: 1350 + 700 * maju01(t, 5.3, 0.3, cepat), s: taruh(t, 2.95, 0.3) }} w={440} h={120}><Plakat w={440} h={120} ukuran={66}>{JUMLAH} paket</Plakat></Benda>
      {/* malam */}
      {t > 5.3 ? (
        <>
          <Benda z={2} p={{ x: 90, y: 560, s: taruh(t, 5.4, 0.35) * 1.15 }} w={210} h={210}><JamDinding jam={16.5 + 4.5 * maju01(t, 5.5, 1.0, halus)} detik={t * 20} /></Benda>
          <Benda z={3} p={{ x: 400, y: 1160 + 300 * (1 - muncul), r: 2.6 * Math.sin(t * 46) * (MALAM.some(([, d]) => t > d && t < d + 0.35) ? 1 : 0) }} w={190} h={340}><HpSari nyala={t > 6.1} angka={t > 6.1 ? Math.round(1 + (JUMLAH - 1) * maju01(t, 6.2, 2.9, lurus)) : 0} /></Benda>
          {MALAM.map(([nama, d], i) => {
            const geser = MALAM.filter(([, e], j) => j > i && t > e).reduce((n, [, e]) => n + maju01(t, e, 0.25), 0);
            const y = 950 - geser * 172;
            return t > d && y > 500 ? <Benda key={nama} z={7} p={{ x: 440, y, s: taruh(t, d, 0.28), o: Math.min(1, (y - 500) / 60) }} w={520} h={160} asal="0 100%"><ChatBesar nama={nama} pesan="Resiku mana, Kak?" w={520} ukuran={50} /></Benda> : null;
          })}
        </>
      ) : null}
    </div>
  );
};

// ───────────────────────── Masalah: cari di tumpukan, ketik satu-satu, salah satu angka ─────────────────────────

const KETIK = 12.45;
const SALAH = 14.5;
const CONTOH = RESI[0].replace(" ", "");
const TUMPUK = Array.from({ length: 34 }, (_, i) => ({ x: 430 + 400 * random(`sx${i}`), y: 1110 - i * 7.5 + 20 * random(`sy${i}`), r: (random(`sr${i}`) - 0.5) * 110 }));
const Cari: React.FC<{ t: number }> = ({ t }) => {
  if (t < 9.6 || t > 18.9) return null;
  const m = maju01(t, 9.9, 0.42);
  const sariPergi = maju01(t, 17.0, 0.4, cepat);
  const digit = Math.floor(8 * maju01(t, KETIK, 1.5, lurus));
  const salah = t > SALAH;
  const ketikan = t > 10.9 ? taruh(t, 12.1, 0.32) * (1 - maju01(t, 16.95, 0.25, cepat)) : 0;
  const g = sentakan(t, SALAH, 16) + sentakan(t, SALAH + 0.4, 12);
  return (
    <div style={{ position: "absolute", inset: 0, transform: `translateX(${1300 * (1 - m)}px)` }}>
      <SariPanggung t={t} p={{ x: 30 - 800 * sariPergi, y: 830, s: 1.34 }} raut={salah ? "kaget" : "lelah"} lirik={1} lirikY={0.6} miring={t < 12.3 ? 4 * Math.sin(t * 9) : 0} tepuk={maju01(t, 15.3, 0.3)} />
      <div style={{ position: "absolute", inset: 0, opacity: 1 - maju01(t, 17.6, 0.3) }}><MejaRendah y={1300} /></div>
      {/* tumpukan struk; waktu dicari ada yang terlempar, lalu semuanya terbang ke papan */}
      {TUMPUK.map((s, i) => {
        const cari = i > 23 ? maju01(t, 10.35 + (i - 24) * 0.17, 0.55, lurus) : 0;
        const jatuh = { x: 380 + 520 * random(`jx${i}`), y: 1200 + 130 * random(`jy${i}`) };
        const k = i % JUMLAH;
        const naik = maju01(t, 17.1 + random(`n${i}`) * 0.45, 0.55, halus);
        if (naik >= 1) return null;
        const x = s.x + (jatuh.x - s.x) * cari;
        const y = s.y + (jatuh.y - s.y) * cari - 1100 * cari * (1 - cari);
        const ke = { x: 120 + Math.floor(k / 10) * 448, y: 620 + (k % 10) * 68 };
        return <Benda key={i} z={3 + (cari > 0 ? 2 : 0)} p={{ x: x + (ke.x - x) * naik, y: y + (ke.y - y) * naik, r: (s.r + 420 * cari) * (1 - naik), s: 1 - 0.7 * naik, o: 1 - maju01(naik, 0.75, 0.25) }} w={170} h={250}><StrukKurir nama={NAMA[k]} /></Benda>;
      })}
      {ketikan > 0 ? (
        <Benda z={8} p={{ x: 90 + g, y: 520, s: ketikan }} w={840} h={260}>
          <div style={{ width: 840, height: 260, boxSizing: "border-box", borderRadius: 22, backgroundColor: warna.kertas, padding: "24px 36px", color: warna.tinta, boxShadow: "0 30px 50px -18px rgba(8,6,40,0.9)" }}>
            <div style={{ ...gayaSemiPadat, fontSize: 42, color: tintaPudar(0.75) }}>Ketik nomor resi</div>
            <div style={{ display: "flex", gap: 10, marginTop: 20 }}>
              {CONTOH.split("").map((a, i) => {
                const keliru = i === 5 && salah;
                return <div key={i} style={{ ...gayaJudul, width: 87, height: 124, borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 84, color: keliru ? warna.kertas : warna.navy, backgroundColor: keliru ? MERAH : warna.navyLembut, transform: keliru ? `rotate(${5 * Math.sin(t * 30) * Math.max(0, 1 - (t - SALAH) / 1.6)}deg)` : undefined }}>{i < digit ? (i === 5 ? (Number(a) + 3) % 10 : a) : ""}</div>;
              })}
            </div>
          </div>
        </Benda>
      ) : null}
      <Benda z={9} p={{ x: 180, y: 1345, s: taruh(t, 15.9, 0.3) * (1 - maju01(t, 16.95, 0.25, cepat)) }} w={660} h={122}><Plakat w={660} h={122} ukuran={62} merah>Tidak bisa dilacak</Plakat></Benda>
    </div>
  );
};

// ───────────────────────── Kejutan dan caranya: papan jadwal ─────────────────────────

const EKSPOR = 18.95;
const IMPOR = 24.2;
const SIMPAN = 26.65;
const PY = 510;
const TOMBOL = [["Ekspor Excel", 18.3, 20.9, EKSPOR], ["Impor Resi", 23.3, 25.2, IMPOR], [`Simpan Resi (${JUMLAH})`, 25.35, 29.6, SIMPAN]] as const;
const Jadwal: React.FC<{ t: number }> = ({ t }) => {
  if (t < 17.0 || t > 30.3) return null;
  const pergi = maju01(t, 29.55, 0.42, cepat);
  const buka = taruh(t, 17.15, 0.5);
  const sorot = t > 20.9 && t < 23.3 ? taruh(t, 21.9, 0.3) * (1 - maju01(t, 23.1, 0.2, cepat)) : 0;
  return (
    <div style={{ position: "absolute", inset: 0, transform: `translateX(${-1300 * pergi}px)` }}>
      <Benda z={2} p={{ x: 45, y: PY, s: 0.7 + 0.265 * buka, o: Math.min(1, buka * 1.4) }} w={PAPAN.w} h={PAPAN.h}>
        <Papan tampak={(i) => maju01(t, 17.55 + (i % 10) * 0.05 + Math.floor(i / 10) * 0.15, 0.3)} sorot={(i) => Math.sin(maju01(t, 19.75 + i * 0.085, 0.45, lurus) * Math.PI)} balik={(i) => maju01(t, 22.45 + i * 0.055, 0.3, lurus)} cek={(i) => taruh(t, 27.0 + i * 0.1, 0.28)} />
      </Benda>
      {TOMBOL.map(([isi, a, b, klik]) => {
        const p = taruh(t, a, 0.3) * (1 - maju01(t, b, 0.22, cepat));
        return p > 0 ? (
          <div key={isi}>
            <Benda z={5} p={{ x: 180, y: 1345, s: p }} w={660} h={130}><TombolHP tinggi={130} style={{ fontSize: 62, backgroundColor: warna.navyTerang, boxShadow: "0 22px 36px -16px rgba(8,6,40,0.9)", transform: `scale(${1 - 0.07 * Math.sin(maju01(t, klik - 0.08, 0.25) * Math.PI)})` }}>{isi}</TombolHP></Benda>
            <Benda z={6} p={{ x: 760, y: 1425 }} w={1} h={1}><TitikKlik t={t} klik={klik} /></Benda>
          </div>
        ) : null;
      })}
      {sorot > 0 ? <Benda z={5} p={{ x: 180, y: 1345, s: sorot }} w={660} h={130}><Plakat w={660} h={130} ukuran={60}>Isi Nomor Resi</Plakat></Benda> : null}
    </div>
  );
};

// ───────────────────────── Hasil: reseller menyalin nomornya sendiri, chatnya meletus ─────────────────────────

const SALIN = 33.15;
const KABARI = 36.1;
const LETUS = [["Nia", 31.2], ["Sekar", 31.75], ["Rani", 32.3], ["Aisyah", 33.3]] as const;
const Reseller: React.FC<{ t: number }> = ({ t }) => {
  if (t < 29.4 || t > 38.0) return null;
  const m = maju01(t, 29.7, 0.42);
  const pergi = maju01(t, 36.95, 0.4, cepat);
  const disalin = t > SALIN;
  const s = 0.74;
  return (
    <div style={{ position: "absolute", inset: 0, transform: `translateX(${1300 * (1 - m) - 1300 * pergi}px)` }}>
      <Benda z={3} p={{ x: 36, y: 500, s }} w={660} h={1360} asal="0 0">
        <LayarHP jam="20.05" latarLayar={warna.mailer}>
          <KepalaToko judul="Detail paket" />
          <div style={{ padding: "26px 28px 0", color: warna.tinta, whiteSpace: "nowrap" }}>
            <div style={{ borderRadius: 18, backgroundColor: warna.kertas, padding: "20px 28px" }}>
              <div style={{ ...gayaBadan, fontSize: 36, color: tintaPudar(0.7) }}>Paket untuk</div>
              <div style={{ ...gayaJudul, fontSize: 54 }}>Butik Aisyah</div>
              <div style={{ height: 330, marginTop: 16, borderRadius: 14, backgroundColor: warna.navyLembut, display: "flex", alignItems: "center", justifyContent: "center" }}><Gamis w={270} /></div>
            </div>
            <div style={{ borderRadius: 18, backgroundColor: warna.kertas, padding: "22px 28px 28px", marginTop: 24, outline: `7px solid ${t > 32.0 ? warna.navyTerang : "transparent"}` }}>
              <div style={{ ...gayaSemiPadat, fontSize: 42, color: tintaPudar(0.75) }}>Nomor resi</div>
              <div style={{ ...gayaJudul, fontSize: 88, lineHeight: 1.25, color: warna.navy, fontVariantNumeric: "tabular-nums" }}>{RESI[0]}</div>
              <TombolHP tinggi={120} style={{ marginTop: 14, fontSize: 56, transform: `scale(${1 - 0.07 * Math.sin(maju01(t, SALIN - 0.08, 0.25) * Math.PI)})` }}>{disalin ? "Tersalin ✓" : "Salin"}</TombolHP>
            </div>
          </div>
        </LayarHP>
      </Benda>
      <Benda z={9} p={{ x: 36 + 470 * s, y: 500 + 940 * s }} w={1} h={1}><TitikKlik t={t} klik={SALIN} /></Benda>
      {/* pertanyaannya meletus satu per satu */}
      {LETUS.map(([nama, d], i) => {
        const p = maju01(t, d, 0.28, lurus);
        const masuk = taruh(t, 30.0 + i * 0.1, 0.3);
        const x = 560;
        const y = 540 + i * 190;
        return p < 1 && masuk > 0 ? <Benda key={nama} z={6} p={{ x, y, s: masuk * (1 + 0.3 * p), o: 1 - p }} w={400} h={160}><ChatBesar nama={nama} pesan="Resiku mana?" w={400} ukuran={48} /></Benda> : p >= 1 && t < d + 0.75 ? (
          <Benda key={nama} z={6} p={{ x: x + 200, y: y + 80, o: 1 - maju01(t, d + 0.28, 0.4) }} w={1} h={1}>
            {Array.from({ length: 9 }, (_, k) => { const j = 60 + 200 * maju01(t, d + 0.2, 0.5); return <div key={k} style={{ position: "absolute", left: Math.cos(k * 0.7) * j, top: Math.sin(k * 0.7) * j * 0.6, width: 20, height: 20, borderRadius: 4, backgroundColor: k % 2 ? warna.kertas : warna.navyTerang, transform: `rotate(${k * 30}deg)` }} />; })}
          </Benda>
        ) : null;
      })}
      {/* Kabari: dikirim Sari per paket */}
      {t > 34.0 ? (
        <>
          <Benda z={7} p={{ x: 556, y: 700, s: taruh(t, 34.2, 0.32) }} w={404} h={330}>
            <div style={{ width: 404, height: 330, boxSizing: "border-box", borderRadius: 20, backgroundColor: warna.kertas, padding: "24px 28px", color: warna.tinta, whiteSpace: "nowrap", boxShadow: "0 28px 46px -18px rgba(8,6,40,0.9)" }}>
              <div style={{ ...gayaBadan, fontSize: 38, color: tintaPudar(0.75) }}>Di layar Sari</div>
              <div style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 50, margin: "4px 0 26px" }}>Butik Aisyah</div>
              <TombolHP tinggi={126} style={{ fontSize: 58, backgroundColor: warna.whatsapp, color: warna.tinta, transform: `scale(${1 - 0.07 * Math.sin(maju01(t, KABARI - 0.08, 0.25) * Math.PI)})` }}>Kabari</TombolHP>
            </div>
          </Benda>
          <Benda z={9} p={{ x: 840, y: 960 }} w={1} h={1}><TitikKlik t={t} klik={KABARI} /></Benda>
          {t > KABARI + 0.1 ? <Benda z={8} p={{ x: 490, y: 1090 + 60 * (1 - maju01(t, KABARI + 0.12, 0.3)), s: taruh(t, KABARI + 0.12, 0.3) }} w={470} h={160} asal="80% 0"><ChatBesar nama="Sari" pesan="Resinya sudah ada" w={470} ukuran={46} /></Benda> : null}
        </>
      ) : null}
    </div>
  );
};

// ───────────────────────── Ajakan: HP diam, papan menyala rapi ─────────────────────────

const Tenang: React.FC<{ t: number }> = ({ t }) => {
  if (t < 36.8) return null;
  const m = maju01(t, 37.1, 0.45);
  return (
    <div style={{ position: "absolute", inset: 0, transform: `translateX(${1300 * (1 - m)}px)` }}>
      <Benda z={1} p={{ x: 300, y: 590, s: 0.7 }} w={PAPAN.w} h={PAPAN.h} asal="0 0"><Papan tampak={() => 1} balik={() => 1} cek={() => 1} /></Benda>
      <div style={{ position: "absolute", inset: 0, zIndex: 2 }}><SariPanggung t={t} p={{ x: 30, y: 880, s: 1.24 }} raut="senang" lirik={0.8} lirikY={t > 38.6 ? 0.8 : -0.5} miring={2 * Math.sin(t * 1.6)} /></div>
      <div style={{ position: "absolute", inset: 0, zIndex: 3 }}><MejaRendah y={1300} /></div>
      <Benda z={4} p={{ x: 560, y: 1230, r: 86 }} w={190} h={340} asal="50% 50%"><HpSari nyala={false} /></Benda>
      <Benda z={4} p={{ x: 380, y: 1120, s: 0.82 }} w={190} h={220} asal="50% 100%"><CangkirTeh t={t} /></Benda>
    </div>
  );
};

const Panggung: React.FC<{ t: number }> = ({ t }) => {
  const mundur = maju01(t, 39.7, 1.7, halus);
  const getar = (t < 1.8 ? 2.5 * Math.sin(t * 44) : 0) + MALAM.reduce((n, [, d]) => n + sentakan(t, d, 5), 0) + sentakan(t, SALAH, 18) + sentakan(t, 17.6, 14) + sentakan(t, SIMPAN + 0.1, 10);
  return (
    <AbsoluteFill style={{ transform: `translateY(${getar}px) scale(${1 - 0.04 * mundur})`, transformOrigin: "510px 1180px" }}>
      <Hook t={t} />
      <Sore t={t} />
      <Cari t={t} />
      <Jadwal t={t} />
      <Reseller t={t} />
      <Tenang t={t} />
    </AbsoluteFill>
  );
};

const EFEK: EfekSuara[] = [
  ...TANYA.slice(2).map(([, d], i) => ["ketuk", d, 0.32, 1.1 + i * 0.05] as EfekSuara), ["bip", 0.1, 0.22, 1.4], ["bip", 0.8, 0.22, 1.5], ["sedot", 1.9, 0.18],
  ...Array.from({ length: 10 }, (_, i) => ["ketuk", 3.1 + i * 0.11, 0.24, 0.8 + i * 0.04] as EfekSuara), ["sedot", BERANGKAT + 0.1, 0.42, 0.7], ["saklar", 5.9, 0.3], ...MALAM.map(([, d], i) => ["bip", d, 0.3, 1.2 + i * 0.05] as EfekSuara), ["sedot", 9.8, 0.18],
  ...Array.from({ length: 10 }, (_, i) => ["kertas", 10.4 + i * 0.17, 0.32, 0.9 + (i % 3) * 0.12] as EfekSuara), ...Array.from({ length: 8 }, (_, i) => ["ketuk", KETIK + 0.19 * (i + 0.9), 0.3, 1.5] as EfekSuara), ["salah", SALAH, 0.44], ["ketuk", 15.95, 0.28, 0.8],
  ...Array.from({ length: 5 }, (_, i) => ["kertas", 17.1 + i * 0.1, 0.34, 1.1] as EfekSuara), ["jatuh", 17.6, 0.5], ["saklar", EKSPOR, 0.5], ...Array.from({ length: 10 }, (_, i) => ["ketuk", 19.85 + i * 0.17, 0.16, 1.3 + i * 0.03] as EfekSuara), ...Array.from({ length: 12 }, (_, i) => ["saklar", 22.5 + i * 0.09, 0.22, 1.6] as EfekSuara), ["saklar", IMPOR, 0.5],
  ["saklar", SIMPAN, 0.55], ...Array.from({ length: 10 }, (_, i) => ["bip", 27.05 + i * 0.2, 0.2, 1 + i * 0.05] as EfekSuara), ["sedot", 29.6, 0.18],
  ...LETUS.map(([, d], i) => ["ketuk", d + 0.15, 0.36, 1.4 + i * 0.06] as EfekSuara), ["saklar", SALIN, 0.5], ["saklar", KABARI, 0.5], ["sedot", KABARI + 0.12, 0.34, 1.2], ["sedot", 37.0, 0.18],
];

export const KakResinyaMana: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  return (
    <Latar varian="navy">
      <Panggung t={t} />
      <Judul t={t} dari={-1} sampai={1.9} baris={["“Kak,", "resinya mana?”"]} stabilo="resinya" ukuran={112} />
      <Judul t={t} dari={2.15} sampai={5.25} baris={["20 paket sudah", "diambil kurir"]} ukuran={104} />
      <Judul t={t} dari={5.4} sampai={7.55} baris={["Malamnya,", "chat Sari ramai"]} ukuran={102} />
      <Judul t={t} dari={7.65} sampai={9.75} baris={["Semuanya", "tanya nomor resi"]} ukuran={100} />
      <Judul t={t} dari={10.1} sampai={12.05} baris={["Cari namanya", "di tumpukan struk"]} ukuran={98} />
      <Judul t={t} dari={12.15} sampai={14.0} baris={["Ketik nomornya", "satu-satu"]} ukuran={104} />
      <Judul t={t} dari={14.1} sampai={17.0} baris={["Sekali salah", "angka..."]} ukuran={106} />
      <Judul t={t} dari={17.55} sampai={19.68} baris={["Di Kelolify,", "klik Ekspor Excel"]} ukuran={100} />
      <Judul t={t} dari={19.78} sampai={22.2} baris={["20 paket tadi", "sudah ada"]} ukuran={106} />
      <Judul t={t} dari={22.3} sampai={25.25} baris={["Isi resinya, lalu", "klik Impor Resi"]} ukuran={100} />
      <Judul t={t} dari={25.37} sampai={27.35} baris={["Cek sebentar,", "klik Simpan Resi"]} ukuran={100} />
      <Judul t={t} dari={27.45} sampai={29.55} baris={["20 resi masuk", "sekaligus"]} ukuran={106} />
      <Judul t={t} dari={30.1} sampai={34.05} baris={["Reseller tinggal", "salin nomornya"]} ukuran={102} />
      <Judul t={t} dari={34.15} sampai={36.95} baris={["Mau kabari juga?", "Klik Kabari"]} ukuran={98} />
      <Judul t={t} dari={37.3} sampai={A.akhir + 1} baris={["Berapa orang", "yang tanya resi?"]} ukuran={102} />
      <BarisAjakan t={t} pada={39.82} />
      <Audio src={staticFile("suara/konten/R42-kak-resinya-mana-narasi-laras.mp3")} />
      <DaftarEfek daftar={EFEK} />
      <SisipOutro setelah={DURASI_ISI} />
    </Latar>
  );
};
