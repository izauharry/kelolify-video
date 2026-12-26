/**
 * R12 · Omzet besar, untungnya berapa — naskah: `naskah/R12-omzet-besar-untungnya-berapa.md`. Episode 12 (penutup) serial
 * "Sehari Jadi Admin PO". Satu jam `t` (detik) mengikuti kata di narasi jadi. Kejutannya: celengan tanah yang penuh uang jadi
 * bening, isinya mengalir ke kotak modal dan kotak biaya, dan yang tersisa di dasar itulah untungnya.
 */
import { memo } from "react";
import { AbsoluteFill, Audio, random, staticFile, useCurrentFrame } from "remotion";
import { detik, FPS, gayaBadan, gayaJudul, gayaSemiPadat, tintaPudar, warna } from "../brand";
import { durasiDenganOutro, Kertas, Latar, LayarHP, SisipOutro } from "../komponen";
import { Benda, BukuKecil, KartuNama, lintasan, maju01, Orang, type RautSari, taruh } from "../komponen/analogi";
import { KartuAngka, MERAH } from "./reels/benda";
import { BarisAjakan, cepat, DaftarEfek, type EfekSuara, halus, Judul, KepalaToko, lurus, Meja, rp, SariPanggung, sentakan } from "./reels/bersama";

/** Awal adegan dari waktu kata `R12-omzet-besar-untungnya-berapa-narasi-laras.mp3` (39,29 dtk). */
const A = { masalah: 2.5, puncak: 8.65, struk: 11.85, balik: 15.95, cara: 24.25, rugi: 28.1, urut: 32.05, ajakan: 34.95, akhir: 39.7 } as const;
const DURASI_ISI = detik(A.akhir);
export const DURASI_OMZET = durasiDenganOutro(DURASI_ISI);

// ───────────────────────── Data: satu hitungan untuk celengan, kotak, dan laporan ─────────────────────────

const JUAL = 26_000_000;
const MODAL = 15_600_000;
const BIAYA = 6_000_000;
const UNTUNG = JUAL - MODAL - BIAYA;

/** Laba per tagihan; urutan daftar awal sengaja acak. */
const TAGIHAN = [
  { nama: "Butik Aisyah", laba: 450_000 },
  { nama: "Griya Hana", laba: -60_000 },
  { nama: "Gamis Nia", laba: 275_000 },
  { nama: "Toko Salma", laba: -320_000 },
  { nama: "Dinda Store", laba: -140_000 },
] as const;
const URUT_RUGI = TAGIHAN.map((x, i) => ({ ...x, i })).filter((x) => x.laba < 0).sort((a, b) => a.laba - b.laba).map((x) => x.i);

// ───────────────────────── Uang logam dan celengan ─────────────────────────

const Koin = memo<{ s?: number }>(({ s = 62 }) => (
  <svg width={s} height={s} viewBox="0 0 62 62" style={{ display: "block", overflow: "visible" }} aria-hidden>
    <circle cx="31" cy="33" r="28" fill="#B59A00" />
    <circle cx="31" cy="30" r="28" fill={warna.stabilo} />
    <circle cx="31" cy="30" r="20" fill="none" stroke="#C9B000" strokeWidth="4" />
    <text x="31" y="38" textAnchor="middle" fontFamily="Inter" fontWeight="800" fontSize="22" fill="#6E5E00">Rp</text>
  </svg>
));
Koin.displayName = "Koin";

const BADAN = "M118 62 C40 104 14 190 22 282 C30 390 92 462 230 462 C368 462 430 390 438 282 C446 190 420 104 342 62 Z";
/** Dasar tumpukan: koin tersusun rapat per baris, digambar dari bawah; `isi` 0..1 menentukan berapa yang masih ada. */
const SUSUN = Array.from({ length: 9 }, (_, b) => Array.from({ length: 9 }, (_, k) => ({ x: 8 + k * 50 + (b % 2 ? 25 : 0) + (random(`kx${b}-${k}`) - 0.5) * 8, y: 404 - b * 41 + (random(`ky${b}-${k}`) - 0.5) * 10 }))).flat();

/** Celengan bulat 460 × 480. `bening` 0..1 = dari tanah liat jadi kaca; `isi` 0..1 = banyaknya koin. */
const Celengan: React.FC<{ bening: number; isi: number; tulisan?: React.ReactNode }> = ({ bening, isi, tulisan }) => (
  <div style={{ position: "relative", width: 460, height: 480 }}>
    <svg width="460" height="480" viewBox="0 0 460 480" style={{ position: "absolute", inset: 0, overflow: "visible" }} aria-hidden>
      <defs><clipPath id="celengan"><path d={BADAN} /></clipPath></defs>
      <ellipse cx="230" cy="464" rx="176" ry="14" fill="rgba(8,6,40,0.5)" />
      {bening > 0 ? (
        <g clipPath="url(#celengan)">
          <rect width="460" height="480" fill="rgba(255,255,255,0.14)" />
          {SUSUN.slice(0, Math.round(SUSUN.length * isi)).map((k, i) => (
            <g key={i} transform={`translate(${k.x - 6} ${k.y - 6})`}>
              <circle cx="31" cy="33" r="28" fill="#B59A00" />
              <circle cx="31" cy="30" r="28" fill={warna.stabilo} />
              <circle cx="31" cy="30" r="20" fill="none" stroke="#C9B000" strokeWidth="4" />
            </g>
          ))}
          <path d="M70 130 C44 190 44 290 78 356" stroke={warna.kertas} strokeWidth="18" strokeLinecap="round" fill="none" opacity="0.6" />
        </g>
      ) : null}
      <g opacity={1 - bening}>
        <path d={BADAN} fill="#C4704A" />
        <path d="M342 62 C420 104 446 190 438 282 C430 390 368 462 230 462 C330 420 376 330 368 220 C364 150 352 100 318 62 Z" fill="#9E5434" opacity="0.7" />
        <path d="M70 130 C48 180 44 230 48 270" stroke="#DB9270" strokeWidth="16" strokeLinecap="round" fill="none" />
      </g>
      <path d={BADAN} fill="none" stroke={warna.kertas} strokeWidth="9" opacity={bening} />
      <rect x="104" y="30" width="252" height="44" rx="22" fill={bening > 0.5 ? warna.kertas : "#9E5434"} />
      <rect x="166" y="42" width="128" height="16" rx="8" fill={warna.navyGelap} />
    </svg>
    {tulisan ? <div style={{ position: "absolute", left: 0, right: 0, top: 200, display: "flex", justifyContent: "center" }}>{tulisan}</div> : null}
  </div>
);

const Pelat: React.FC<{ atas: string; bawah?: string; sorot?: boolean; ukuran?: number }> = ({ atas, bawah, sorot, ukuran = 56 }) => (
  <div style={{ padding: "14px 24px 18px", borderRadius: 12, backgroundColor: sorot ? warna.stabilo : warna.kertas, textAlign: "center", boxShadow: "0 16px 26px -14px rgba(8,6,40,0.8)" }}>
    <div style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: bawah ? 40 : 64, color: warna.tinta, whiteSpace: "nowrap" }}>{atas}</div>
    {bawah ? <div style={{ ...gayaJudul, fontSize: ukuran, lineHeight: 1.1, color: sorot ? warna.tinta : warna.navy, whiteSpace: "nowrap", fontVariantNumeric: "tabular-nums" }}>{bawah}</div> : null}
  </div>
);

/** Koin yang melompat dari samping ke lubang celengan pada detik `dari`–`sampai`. */
const HujanKoin: React.FC<{ t: number; dari: number; sampai: number; jeda: number; cx: number; cy: number; pas?: boolean }> = ({ t, dari, sampai, jeda, cx, cy, pas }) => (
  <>
    {Array.from({ length: Math.floor((sampai - dari) / jeda) }, (_, i) => {
      const u = (t - dari - i * jeda) / 0.62 + (pas ? 0.45 : 0);
      if (u <= 0 || u >= 1) return null;
      const sisi = i % 2 ? 1 : -1;
      const x0 = cx + sisi * (560 + random(`hx${i}`) * 80);
      const y0 = cy + 260 - random(`hy${i}`) * 200;
      return <Benda key={i} z={1} p={{ x: x0 + (cx - x0) * u - 36, y: y0 + (cy - y0) * u - 300 * 4 * u * (1 - u) * 0.42 - 36, r: u * 400 * sisi }} w={72} h={72}><Koin s={72} /></Benda>;
    })}
  </>
);

// ───────────────────────── Celengan tanah: omzet naik, saldo diam, lalu dibalik (adegan 1–3) ─────────────────────────

const SALDO = [
  { bulan: "Oktober", isi: 4_150_000 },
  { bulan: "November", isi: 4_200_000 },
  { bulan: "Desember", isi: 4_180_000 },
];
const BIAYA_KECIL = ["Iklan", "Gaji", "Kemasan", "Listrik", "Sewa", "Lakban"];
const STRUK = Array.from({ length: 18 }, (_, i) => ({ pada: 13.55 + i * 0.12, x: 60 + ((i * 337) % 700), y: 1170 + random(`sy${i}`) * 150, r: (random(`sr${i}`) - 0.5) * 34, teks: BIAYA_KECIL[i % 6], n: (3 + Math.floor(random(`sn${i}`) * 60)) * 25_000 }));

const Struk = memo<{ teks: string; n: number }>(({ teks, n }) => (
  <Kertas style={{ width: 220, height: 170, boxSizing: "border-box", padding: "18px 0", textAlign: "center" }}>
    <div style={{ ...gayaBadan, fontWeight: 600, fontSize: 36 }}>{teks}</div>
    <div style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 38, marginTop: 6 }}>{rp(n)}</div>
    <div style={{ margin: "14px 24px 0", borderTop: `4px dashed ${tintaPudar(0.3)}` }} />
  </Kertas>
));
Struk.displayName = "Struk";

const DEPAN: [number, { x: number; y: number; s?: number; r?: number }][] = [
  [0, { x: 280, y: 700 }], [2.5, { x: 280, y: 700 }], [3.0, { x: 50, y: 700 }], [8.6, { x: 50, y: 700 }], [9.1, { x: 280, y: 800, s: 0.7 }],
  [11.9, { x: 280, y: 800, s: 0.7 }], [12.3, { x: 280, y: 690, s: 0.7, r: -150 }], [15.75, { x: 280, y: 690, s: 0.7, r: -150 }], [16.2, { x: 280, y: 1900, s: 0.7, r: -200 }],
];

const Tertutup: React.FC<{ t: number }> = ({ t }) => {
  if (t > 16.4) return null;
  const p = lintasan(t, DEPAN);
  const kocok = t > 12.3 && t < 15.7 ? Math.sin(t * 26) * 9 : 0;
  const jumlah = JUAL * maju01(t, 3.55, 1.6, halus);
  const kartu = maju01(t, 5.35, 0.4) - maju01(t, 8.45, 0.35, cepat);
  const denyut = t < 5.2 ? 0.018 * Math.abs(Math.sin(t * 13)) : 0;
  const bersih = maju01(t, 15.85, 0.45, cepat);
  return (
    <>
      <HujanKoin t={t} dari={0} sampai={2.2} jeda={0.045} cx={510} cy={740} pas />
      <HujanKoin t={t} dari={3.1} sampai={5.0} jeda={0.05} cx={280} cy={740} />
      <Benda z={3} p={{ ...p, y: p.y + kocok, s: p.s! * (1 + denyut) }} w={460} h={480}>
        <Celengan bening={0} isi={1} tulisan={t < 11.9 ? <Pelat atas="Omzet" bawah={t > 3.4 && t < 9 ? rp(Math.round(jumlah / 100_000) * 100_000) : undefined} ukuran={58} /> : null} />
      </Benda>
      {kartu > 0 ? (
        <Benda z={3} p={{ x: 530 + 700 * (1 - kartu), y: 640 }} w={430} h={540}>
          <Kertas style={{ width: 430, padding: "26px 30px 30px", boxSizing: "border-box" }}>
            <div style={{ ...gayaJudul, fontSize: 48, color: warna.navy }}>Saldo rekening</div>
            {SALDO.map((s, i) => (
              <div key={s.bulan} style={{ marginTop: 18, paddingTop: 14, borderTop: `3px solid ${warna.mailer}`, opacity: maju01(t, 5.75 + i * 0.4, 0.2) }}>
                <div style={{ ...gayaBadan, fontWeight: 600, fontSize: 36, color: tintaPudar(0.7) }}>{s.bulan}</div>
                <div style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 56, fontVariantNumeric: "tabular-nums", color: i === 2 ? MERAH : warna.tinta }}>{rp(s.isi)}</div>
              </div>
            ))}
          </Kertas>
        </Benda>
      ) : null}
      {/* isi celengan yang jatuh: buku catatan modal, lalu struk biaya yang tercecer */}
      {t > 12.35 && bersih < 1 ? (() => {
        const u = maju01(t, 12.4, 0.5, cepat);
        return <Benda z={4} p={{ x: 440 - 130 * u, y: 900 + 330 * u + 700 * bersih, r: -8 * u, s: 1.35 }} w={130} h={164}><BukuKecil judul="" /><div style={{ ...gayaJudul, position: "absolute", left: 20, width: 104, top: 32, textAlign: "center", fontSize: 31, padding: "12px 0 14px", backgroundColor: warna.kertas, borderRadius: 3, color: warna.navy }}>Modal</div></Benda>;
      })() : null}
      {STRUK.map((s, i) => {
        const u = maju01(t, s.pada, 0.45, cepat);
        return u > 0 && bersih < 1 ? <Benda key={i} z={5} p={{ x: 420 + (s.x - 420) * u, y: 860 + (s.y - 860) * u - 160 * Math.sin(u * Math.PI) + 900 * bersih, r: s.r + (1 - u) * 160 }} w={220} h={170}><Struk teks={s.teks} n={s.n} /></Benda> : null;
      })}
    </>
  );
};

const PemilikToko: React.FC<{ t: number }> = ({ t }) => {
  if (t < 8.7 || t > 16.4) return null;
  const p = lintasan(t, [[8.8, { x: 1150, y: 760, s: 1.3 }], [9.35, { x: 700, y: 760, s: 1.3 }], [15.8, { x: 700, y: 760, s: 1.3 }], [16.3, { x: 1200, y: 760, s: 1.3 }]]);
  const kata = taruh(t, 10.65, 0.3) - maju01(t, 15.6, 0.25);
  return (
    <>
      <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1120, overflow: "hidden" }}><Benda p={p} w={220} h={420} asal="0 0"><Orang warnaKain="olive" baju="mocca" badan={200} kesal={t > 10.6} /></Benda></div>
      {t > 9.3 && t < 13.4 ? <div style={{ position: "absolute", left: 710, top: 1136, opacity: maju01(t, 9.35, 0.2) * (1 - maju01(t, 13.1, 0.2)) }}><KartuNama nama="Pemilik toko" ukuran={38} /></div> : null}
      {kata > 0 ? <Benda z={6} p={{ x: 560, y: 540, s: 0.5 + 0.5 * kata, o: Math.min(1, kata * 3) }} w={400} h={180} asal="70% 100%"><div style={{ width: 400, height: 180, borderRadius: "36px 36px 8px 36px", backgroundColor: warna.kertas, color: warna.tinta, display: "flex", alignItems: "center", justifyContent: "center", textAlign: "center", ...gayaJudul, fontSize: 62, lineHeight: 1.08, boxShadow: "0 30px 54px -18px rgba(8,6,40,0.85)" }}>Uangnya<br />ke mana?</div></Benda> : null}
    </>
  );
};

// ───────────────────────── Kejutan: celengan jadi bening, isinya mengalir ke dua kotak ─────────────────────────

const ALIR = [
  { judul: "Modal barang", nominal: MODAL, dari: 19.45, sampai: 20.75, x: 60 },
  { judul: "Biaya", nominal: BIAYA, dari: 20.85, sampai: 21.85, x: 540 },
];
const Bening: React.FC<{ t: number }> = ({ t }) => {
  if (t < 16.0 || t > 25 ) return null;
  const masuk = maju01(t, 16.1, 0.5);
  const pergi = maju01(t, 24.15, 0.5, cepat);
  const bening = maju01(t, 17.2, 0.9, halus);
  const m = maju01(t, ALIR[0].dari, ALIR[0].sampai - ALIR[0].dari, lurus);
  const b = maju01(t, ALIR[1].dari, ALIR[1].sampai - ALIR[1].dari, lurus);
  const isi = (JUAL - MODAL * m - BIAYA * b) / JUAL;
  const untung = taruh(t, 22.85, 0.35);
  return (
    <div style={{ position: "absolute", inset: 0, transform: `translateY(${-1700 * pergi}px)` }}>
      <svg width="1080" height="1920" style={{ position: "absolute", left: 0, top: 0, overflow: "visible", opacity: maju01(t, 18.8, 0.3) }} aria-hidden>
        {["M360 1010 Q270 1020 270 1130 L270 1230", "M660 1010 Q750 1020 750 1130 L750 1230"].map((d) => <g key={d} fill="none"><path d={d} stroke={warna.kertas} strokeWidth="92" opacity="0.9" /><path d={d} stroke={warna.navyGelap} strokeWidth="76" /></g>)}
      </svg>
      {ALIR.map((a, k) =>
        Array.from({ length: 16 }, (_, i) => {
          const u = (t - a.dari - i * ((a.sampai - a.dari) / 16)) / 0.42;
          if (u <= 0 || u >= 1) return null;
          const s = k ? 1 : -1;
          return <Benda key={`${k}-${i}`} p={{ x: 510 + s * (110 + 130 * Math.min(1, u * 1.6)) - 31, y: 960 + 270 * u - 31, r: u * 300 * s }} w={62} h={62}><Koin /></Benda>;
        }),
      )}
      <Benda z={2} p={{ x: 280, y: 545 + 1500 * (1 - masuk), s: 1.06 }} w={460} h={480}>
        <Celengan bening={bening} isi={isi} tulisan={t < 19.3 ? <Pelat atas="Penjualan" bawah={rp(JUAL)} /> : null} />
      </Benda>
      {untung > 0 ? <Benda z={4} p={{ x: 250, y: 660, s: untung }} w={520} h={170}><Pelat atas="Untung bersih" bawah={rp(UNTUNG)} sorot ukuran={78} /></Benda> : null}
      {ALIR.map((a, k) => {
        const n = [m, b][k];
        return <Benda key={a.judul} z={3} p={{ x: a.x, y: 1230 + 700 * (1 - taruh(t, 18.75 + k * 0.15, 0.4)), s: 1 + 0.02 * (n > 0 && n < 1 ? Math.sin(t * 40) : 0) }} w={420} h={230}><KartuAngka judul={a.judul} angka={rp(Math.round((a.nominal * n) / 100_000) * 100_000)} w={420} h={230} ukuran={58} ukuranJudul={50} /></Benda>;
      })}
    </div>
  );
};

// ───────────────────────── Laporan Laba Rugi di HP pemilik ─────────────────────────

const BARIS_LAPORAN = [
  { judul: "Penjualan Bersih", isi: rp(JUAL), pada: 24.75 },
  { judul: "Modal Barang Terjual", isi: `−${rp(MODAL)}`, pada: 25.0, catat: true },
  { judul: "Laba Kotor", isi: rp(JUAL - MODAL), pada: 25.35 },
  { judul: "Biaya Operasional", isi: `−${rp(BIAYA)}`, pada: 25.6, catat: true },
] as const;
const HpLaporan: React.FC<{ t: number }> = ({ t }) => {
  if (t < 24.2 || t > 28.7) return null;
  const p = lintasan(t, [[24.25, { x: 246, y: 1980, s: 0.8, r: 5 }], [24.8, { x: 246, y: 510, s: 0.8 }], [27.95, { x: 246, y: 510, s: 0.8 }], [28.45, { x: 246, y: 2000, s: 0.8, r: -5 }]]);
  const jadi = taruh(t, 26.95, 0.4);
  return (
    <Benda z={3} p={p} w={660} h={1360} asal="0 0">
      <LayarHP jam="17.30" latarLayar={warna.kertas}>
        <div style={{ position: "absolute", inset: "70px 0 0 0", backgroundColor: warna.mailer, overflow: "hidden" }}>
          <KepalaToko judul="Laba Rugi" />
          {BARIS_LAPORAN.map((b) => {
            const m = maju01(t, b.pada, 0.3);
            const c = "catat" in b ? taruh(t, b.pada + 0.55, 0.25) : 0;
            return (
              <div key={b.judul} style={{ position: "relative", margin: "18px 22px 0", height: 164, borderRadius: 14, backgroundColor: warna.kertas, padding: "22px 28px", boxSizing: "border-box", opacity: m, transform: `translateX(${(1 - m) * 120}px)` }}>
                <div style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 42, color: tintaPudar(0.8) }}>{b.judul}</div>
                <div style={{ ...gayaJudul, fontSize: 60, color: "catat" in b ? MERAH : warna.navy, fontVariantNumeric: "tabular-nums" }}>{b.isi}</div>
                {c > 0 ? <svg width="66" height="66" viewBox="0 0 66 66" style={{ position: "absolute", right: 24, top: 76, transform: `scale(${c})` }} aria-hidden><circle cx="33" cy="33" r="33" fill="#33723F" /><path d="M18 34 L29 45 L49 23" stroke={warna.kertas} strokeWidth="8" fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg> : null}
              </div>
            );
          })}
          <div style={{ margin: "24px 22px 0", borderRadius: 18, backgroundColor: warna.stabilo, padding: "26px 28px 32px", opacity: Math.min(1, jadi * 2), transform: `scale(${0.6 + 0.4 * jadi})` }}>
            <div style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 48 }}>Laba Bersih</div>
            <div style={{ ...gayaJudul, fontSize: 88, lineHeight: 1.1, fontVariantNumeric: "tabular-nums" }}>{rp(UNTUNG)}</div>
          </div>
        </div>
      </LayarHP>
    </Benda>
  );
};

// ───────────────────────── Tagihan rugi naik ke atas ─────────────────────────

const LEMBAR = { y: 650, langkah: 168 } as const;
const DaftarTagihan: React.FC<{ t: number }> = ({ t }) => {
  if (t < 28.2 || t > 35.5) return null;
  const pergi = maju01(t, 34.85, 0.45, cepat);
  const kepala = taruh(t, 30.3, 0.35);
  const rugi = t > A.urut;
  return (
    <div style={{ position: "absolute", inset: 0, transform: `translateX(${-1200 * pergi}px)` }}>
      <Benda z={9} p={{ x: 60, y: 516, s: 0.6 + 0.4 * kepala, o: Math.min(1, kepala * 3) }} w={900} h={104}><div style={{ ...gayaJudul, height: 104, borderRadius: 14, backgroundColor: warna.navyTerang, color: warna.kertas, fontSize: 60, display: "flex", alignItems: "center", justifyContent: "center", whiteSpace: "nowrap" }}>{rugi ? "Tagihan Rugi" : "Laba per Tagihan Lunas"}</div></Benda>
      {TAGIHAN.map((x, i) => {
        const masuk = maju01(t, 28.35 + i * 0.13, 0.4);
        const minus = x.laba < 0;
        const tampil = maju01(t, 30.7 + i * 0.12, 0.25);
        const pisah = minus ? 0 : maju01(t, 31.75, 0.4, cepat);
        const ke = URUT_RUGI.indexOf(i);
        const naik = minus ? maju01(t, 32.35 + ke * 0.12, 0.6, halus) : 0;
        const y0 = LEMBAR.y + i * LEMBAR.langkah;
        const y1 = LEMBAR.y + ke * (LEMBAR.langkah + 60) + (ke ? 50 : 0);
        const puncak = ke === 0 ? maju01(t, 33.7, 0.25) : 0;
        const sampai = ke === 0 ? 0.03 * Math.sin(maju01(t, 33.7, 0.45, lurus) * Math.PI) : 0;
        if (pisah >= 1) return null;
        return (
          <Benda key={x.nama} z={ke === 0 ? 8 : 4} p={{ x: 60 + 1100 * (1 - masuk) + 1100 * pisah, y: y0 + (y1 - y0) * naik, r: (1 - masuk) * 8 + pisah * 8 - Math.sin(naik * Math.PI) * (ke === 0 ? 3 : -1), s: 1 + sampai + 0.03 * Math.sin(naik * Math.PI) }} w={900} h={150}>
            <Kertas style={{ width: 900, height: 150 + 50 * puncak, boxSizing: "border-box", padding: "0 34px", display: "flex", alignItems: "center", justifyContent: "space-between", backgroundColor: puncak > 0.5 ? warna.stabilo : warna.kertas }}>
              <div style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 56 }}>{x.nama}</div>
              <div style={{ textAlign: "right", opacity: tampil }}>
                <div style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 36, color: minus ? MERAH : "#33723F" }}>{minus ? "Rugi" : "Untung"}</div>
                <div style={{ ...gayaJudul, fontSize: 60, lineHeight: 1.05, color: minus ? MERAH : "#33723F", fontVariantNumeric: "tabular-nums" }}>{rp(Math.abs(x.laba))}</div>
              </div>
            </Kertas>
          </Benda>
        );
      })}
    </div>
  );
};

// ───────────────────────── Panggung ─────────────────────────

const Panggung: React.FC<{ t: number }> = ({ t }) => {
  const mundur = maju01(t, A.ajakan, 1.4, halus);
  const sari = lintasan(t, [[8.7, { x: -420, y: 760, s: 1.15 }], [9.2, { x: 50, y: 760, s: 1.15 }], [15.8, { x: 50, y: 760, s: 1.15 }], [16.25, { x: -420, y: 760, s: 1.15 }], [34.9, { x: 90, y: 1900, s: 1.3 }], [35.5, { x: 90, y: 660, s: 1.3 }]]);
  const raut: RautSari = t > 30 ? "senang" : t > 13.4 ? "kaget" : t > 10.6 ? "lelah" : "biasa";
  const meja = 1000 * (maju01(t, 16.0, 0.5, halus) - maju01(t, 34.95, 0.55, halus));
  const getar = sentakan(t, 12.85, 7) + sentakan(t, 22.95, 9) + sentakan(t, 33.75, 7);
  const akhir = maju01(t, 35.2, 0.55);
  return (
    <AbsoluteFill style={{ transform: `translateY(${getar}px) scale(${1 - 0.1 * mundur})`, transformOrigin: "510px 1180px" }}>
      {(t > 8.6 && t < 16.4) || t > 34.8 ? <SariPanggung t={t} p={sari} raut={raut} lirik={t > 30 ? 0.8 : t < 12 ? 1 : 0.6} lirikY={t > 12 && t < 16 ? 1.2 : 0} /> : null}
      <PemilikToko t={t} />
      <div style={{ position: "absolute", inset: 0, transform: `translateY(${meja}px)` }}><Meja /></div>
      <Tertutup t={t} />
      <Bening t={t} />
      <HpLaporan t={t} />
      <DaftarTagihan t={t} />
      {akhir > 0 ? (
        <>
          <Benda z={2} p={{ x: 500 + 800 * (1 - akhir), y: 690 }} w={460} h={480}><Celengan bening={1} isi={UNTUNG / JUAL + 0.06} /></Benda>
          <Benda z={3} p={{ x: 180, y: 1236 + 700 * (1 - akhir) }} w={660} h={220}><KartuAngka judul="Untung bersih" angka={rp(UNTUNG)} w={660} h={220} ukuran={104} ukuranJudul={52} /></Benda>
        </>
      ) : null}
    </AbsoluteFill>
  );
};

const EFEK: EfekSuara[] = [
  ...Array.from({ length: 11 }, (_, i) => ["ketuk", 0.05 + i * 0.19, 0.22, 1.3 + (i % 3) * 0.1] as EfekSuara), ["sedot", 2.5, 0.12],
  ...Array.from({ length: 13 }, (_, i) => ["ketuk", 3.3 + i * 0.14, 0.18, 1.3 + (i % 3) * 0.1] as EfekSuara), ["cap", 5.15, 0.26], ["kertas", 5.4, 0.34],
  ...SALDO.map((_, i) => ["ketuk", 5.75 + i * 0.4, 0.2, 0.8] as EfekSuara), ["langkah", 9.25, 0.28, 0.9], ["langkah", 10.65, 0.4, 0.9],
  ["sedot", 11.95, 0.16], ["jatuh", 12.8, 0.5], ...STRUK.filter((_, i) => i % 2 === 0).map((s) => ["kertas", s.pada + 0.3, 0.24, 1 + random(s.teks) * 0.2] as EfekSuara),
  ["sedot", 15.95, 0.2], ["sedot", 17.25, 0.2, 0.7], ["langkah", 18.8, 0.26], ["langkah", 18.95, 0.26, 1.1],
  ...ALIR.flatMap((a) => Array.from({ length: 8 }, (_, i) => ["ketuk", a.dari + 0.3 + (i * (a.sampai - a.dari)) / 8, 0.18, 1.3] as EfekSuara)), ["cap", 22.9, 0.5],
  ["sedot", 24.2, 0.14], ["ketuk", 25.6, 0.3, 1.2], ["ketuk", 26.2, 0.3, 1.3], ["langkah", 27.0, 0.42, 1.1],
  ...TAGIHAN.map((_, i) => ["kertas", 28.4 + i * 0.13, 0.26, 1.1] as EfekSuara), ["langkah", 30.3, 0.34], ["sedot", 31.75, 0.18], ["kertas", 32.4, 0.4, 0.9], ["cap", 33.7, 0.45], ["jatuh", 35.6, 0.24, 1.1],
];

export const OmzetBesarUntungnyaBerapa: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  return (
    <Latar varian="navy">
      <Panggung t={t} />
      <Judul t={t} dari={-1} sampai={2.35} baris={["Omzet besar,", "untungnya berapa?"]} stabilo="berapa?" ukuran={90} />
      <Judul t={t} dari={2.55} sampai={8.45} baris={["Omzet naik,", "saldo segitu saja"]} stabilo="segitu" ukuran={98} />
      <Judul t={t} dari={A.puncak} sampai={11.65} baris={["Pemilik toko", "mulai bertanya"]} ukuran={104} />
      <Judul t={t} dari={A.struk} sampai={15.75} baris={["Modal di buku,", "biaya di struk"]} stabilo="struk" ukuran={104} />
      <Judul t={t} dari={16.2} sampai={18.75} baris={["Buka Laporan", "Laba Rugi"]} ukuran={108} />
      <Judul t={t} dari={18.9} sampai={24.05} baris={["Dikurangi modal,", "dikurangi biaya"]} ukuran={98} />
      <Judul t={t} dari={24.4} sampai={27.95} baris={["Asal dicatat,", "hitungannya jadi"]} ukuran={100} />
      <Judul t={t} dari={28.25} sampai={31.9} baris={["Tagihan mana", "yang rugi?"]} stabilo="rugi?" ukuran={106} />
      <Judul t={t} dari={A.urut} sampai={34.75} baris={["Rugi terbesar,", "paling atas"]} ukuran={106} />
      <Judul t={t} dari={A.ajakan} sampai={A.akhir + 1} baris={["Toko Anda", "untung berapa?"]} stabilo="untung" ukuran={104} />
      <BarisAjakan t={t} pada={37.3} />
      <Audio src={staticFile("suara/konten/R12-omzet-besar-untungnya-berapa-narasi-laras.mp3")} />
      <DaftarEfek daftar={EFEK} />
      <SisipOutro setelah={DURASI_ISI} />
    </Latar>
  );
};
