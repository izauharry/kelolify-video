/**
 * R07 · Barang ready, lupa ditagih — naskah: `naskah/R07-barang-ready-lupa-ditagih.md`. Episode 7 serial "Sehari Jadi Admin PO".
 * Satu jam `t` (detik) mengikuti kata di narasi jadi. Kejutannya: papan rak makin melengkung oleh 12 tumpukan yang belum
 * ditagih, lalu membal lurus lagi begitu tagihannya lunas dan barangnya berangkat.
 */
import { memo } from "react";
import { AbsoluteFill, Audio, random, staticFile, useCurrentFrame } from "remotion";
import { detik, FPS, gayaBadan, gayaJudul, gayaPadat, gayaSemiPadat, tintaPudar, warna } from "../brand";
import { durasiDenganOutro, Kertas, Latar, LayarHP, SisipOutro } from "../komponen";
import { Baju, bahan, Benda, CangkirTeh, Cap, Kardus, Karung, lintasan, maju01, type RautSari, taruh, TitikKlik, Uang, type WarnaKain } from "../komponen/analogi";
import { BarisAjakan, cepat, DaftarEfek, type EfekSuara, halus, Judul, KepalaToko, Lonceng, Meja, rp, SariPanggung, sentakan, TombolHP } from "./reels/bersama";

/** Awal adegan dari waktu kata `R07-barang-ready-lupa-ditagih-narasi-laras.mp3` (40,96 dtk). */
const A = { masalah: 2.95, puncak: 9.4, balik: 15.0, tagih: 22.1, lunas: 28.7, hasil: 33.35, ajakan: 36.8, akhir: 41.3 } as const;
const DURASI_ISI = detik(A.akhir);
export const DURASI_BARANG_READY = durasiDenganOutro(DURASI_ISI);
const KLIK = { kategori: 18.2, sekaligus: 22.75, buat: 26.05 } as const;

// ───────────────────────── Data: satu daftar untuk rak, layar HP, dan lembar tagihan ─────────────────────────

const HARGA = 150_000;
const KAIN: WarnaKain[] = ["sage", "mocca", "dusty", "krem", "olive"];
/** 12 pelanggan = 12 tumpukan. Jumlah pcs = jumlah gamis di tumpukannya. */
const PELANGGAN = (
  [
    ["Butik Aisyah", 5], ["Gamis Nia", 4], ["Rumah Sekar", 6], ["Griya Hana", 3],
    ["Toko Salma", 4], ["Dinda Store", 5], ["Hijab Rania", 3], ["Omah Batik", 4],
    ["Toko Mutiara", 3], ["Azka Store", 4], ["Toko Melati", 5], ["Rumah Nadia", 3],
  ] as [string, number][]
).map(([nama, pcs], i) => ({ nama, pcs, nominal: pcs * HARGA, tingkat: Math.floor(i / 4), kolom: i % 4, awal: Math.ceil(pcs / 2), tagih: 26.35 + i * 0.125, lunas: 30.55 + i * 0.07, berangkat: 31.45 + i * 0.2 }));
const TOTAL = PELANGGAN.reduce((s, p) => s + p.nominal, 0);

/** Gamis yang datang belakangan (adegan 3), bergiliran ke semua tumpukan. */
const DATANG = PELANGGAN.flatMap((p, i) => Array.from({ length: p.pcs - p.awal }, (_, k) => ({ i, ke: p.awal + k })))
  .sort((a, b) => a.ke * 10 + random(`u${a.i}`) * 14 - (b.ke * 10 + random(`u${b.i}`) * 14))
  .map((d, n, semua) => ({ ...d, tiba: 10.1 + 3.7 * (n / semua.length) ** 0.8 }));

// ───────────────────────── Rak yang melengkung ─────────────────────────

const RAK = { x: 330, y: 520, w: 640, papan: [300, 610, 920] } as const;
const S_BAJU = 0.93;

/** Lendutan papan di tengah (px). Naik bersama barang, lalu membal begitu kosong. */
const lendut = (t: number) => {
  const beban = 16 + 10 * maju01(t, A.masalah, 3) + 62 * maju01(t, 10.1, 4, (n) => n);
  const kosong = PELANGGAN.reduce((s, p) => s + maju01(t, p.berangkat + 0.3, 0.2) / PELANGGAN.length, 0);
  const lepas = PELANGGAN[11].berangkat + 0.45;
  const membal = t > lepas ? -34 * Math.exp(-(t - lepas) * 3.6) * Math.cos((t - lepas) * 17) : 0;
  const derit = t > 10 && t < 14.6 ? Math.sin(t * 38) * 2.2 : 0;
  return beban * (1 - kosong) + membal + derit;
};

const letakTumpukan = (p: { tingkat: number; kolom: number }, l: number) => {
  const u = (p.kolom + 0.5) / 4;
  return { x: 20 + u * (RAK.w - 40), y: RAK.papan[p.tingkat] + l * 4 * u * (1 - u), r: ((Math.atan((l * 4 * (1 - 2 * u)) / (RAK.w - 40)) * 180) / Math.PI) * 0.8 };
};

const Rangka: React.FC<{ l: number }> = ({ l }) => (
  <svg width={RAK.w} height="1010" viewBox={`0 0 ${RAK.w} 1010`} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }} aria-hidden>
    <ellipse cx={RAK.w / 2} cy="1000" rx={RAK.w / 2 + 20} ry="16" fill="rgba(8,6,40,0.5)" />
    <rect x="0" y="-10" width={RAK.w} height="1010" fill="rgba(8,6,40,0.28)" />
    {[-8, RAK.w - 16].map((x) => (
      <g key={x}>
        <rect x={x} y="-14" width="24" height="1016" rx="5" fill={bahan.kardus} />
        <rect x={x + 16} y="-14" width="8" height="1016" rx="4" fill={bahan.kardusGelap} />
      </g>
    ))}
    {RAK.papan.map((y) => (
      <g key={y}>
        <path d={`M4 ${y} Q${RAK.w / 2} ${y + 2 * l} ${RAK.w - 4} ${y} L${RAK.w - 4} ${y + 42} Q${RAK.w / 2} ${y + 42 + 2 * l} 4 ${y + 42} Z`} fill={bahan.kardusTerang} />
        <path d={`M4 ${y + 34} Q${RAK.w / 2} ${y + 34 + 2 * l} ${RAK.w - 4} ${y + 34} L${RAK.w - 4} ${y + 42} Q${RAK.w / 2} ${y + 42 + 2 * l} 4 ${y + 42} Z`} fill={bahan.kardusGelap} />
      </g>
    ))}
  </svg>
);

const LembarTagihan: React.FC<{ nama: string; lunas: number }> = memo(({ nama, lunas }) => (
  <Kertas style={{ width: 146, height: 112, overflow: "hidden", position: "relative" }}>
    <div style={{ ...gayaPadat, backgroundColor: warna.navy, color: warna.kertas, padding: "7px 0 5px", textAlign: "center", fontSize: 25, letterSpacing: "0.05em" }}>TAGIHAN</div>
    <div style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 24, textAlign: "center", lineHeight: 1.05, marginTop: 9, opacity: 1 - 0.75 * Math.min(1, lunas) }}>{nama.split(" ").map((k) => <div key={k}>{k}</div>)}</div>
    {lunas > 0 ? <div style={{ position: "absolute", left: 0, right: 0, top: 50, display: "flex", justifyContent: "center" }}><Cap p={lunas} ukuran={34} miring={-7}>Lunas</Cap></div> : null}
  </Kertas>
));
LembarTagihan.displayName = "LembarTagihan";

/** Titik keluar lembar tagihan dari HP, dalam koordinat rak. */
const DARI_HP = { x: -190, y: 420 } as const;

const RakBarang: React.FC<{ t: number }> = ({ t }) => {
  const l = lendut(t);
  const geser = 345 * (maju01(t, 14.95, 0.5, halus) - maju01(t, 26.0, 0.45, halus));
  return (
    <div style={{ position: "absolute", left: RAK.x + geser, top: RAK.y }}>
      <Rangka l={l} />
      {PELANGGAN.map((p, i) => {
        const at = letakTumpukan(p, l);
        const kardus = maju01(t, p.berangkat, 0.2);
        const terbang = maju01(t, p.berangkat + 0.28, 0.42, cepat);
        if (terbang >= 1) return null;
        const tertata = DATANG.filter((d) => d.i === i && t >= d.tiba).length + p.awal;
        const kertas = maju01(t, p.tagih, 0.42, halus);
        const tanya = t > 5.8 && t < 9.3 ? taruh(t, 5.85 + i * 0.05, 0.3) * (1 - maju01(t, 9.05, 0.2)) : 0;
        return (
          <div key={p.nama}>
            {kardus < 1 ? (
              <Benda p={{ x: at.x, y: at.y, r: at.r }} w={0} h={0} asal="0 0">
                {Array.from({ length: tertata }, (_, k) => {
                  const d = DATANG.find((x) => x.i === i && x.ke === k);
                  const tekan = d ? 1 - 0.14 * Math.sin(maju01(t, d.tiba, 0.22) * Math.PI) : 1;
                  return <Benda key={k} p={{ x: -75 + (random(`g${i}${k}`) - 0.5) * 12, y: -178 - k * 29, r: (random(`r${i}${k}`) - 0.5) * 5, s: S_BAJU }} w={150} h={180} asal="50% 100%"><div style={{ transform: `scale(1, ${0.78 * tekan})`, transformOrigin: "50% 100%" }}><Baju warnaKain={KAIN[(i + (k % 2)) % 5]} /></div></Benda>;
                })}
              </Benda>
            ) : null}
            {/* label nama di tepi papan */}
            {t < p.berangkat + 0.1 ? (
              <Benda p={{ x: at.x - 74, y: at.y + 2, r: at.r, o: maju01(t, 2.95 + i * 0.06, 0.2) }} w={148} h={36}>
                <div style={{ ...gayaSemiPadat, fontWeight: 700, width: 148, height: 36, lineHeight: "35px", textAlign: "center", fontSize: 24, letterSpacing: "-0.02em", color: warna.navy, backgroundColor: warna.kertas, borderRadius: 4, whiteSpace: "nowrap" }}>{p.nama}</div>
              </Benda>
            ) : null}
            {tanya > 0 ? <Benda p={{ x: at.x - 40, y: at.y - 128, s: tanya, r: Math.sin(t * 5 + i) * 7 }} w={80} h={80}><div style={{ ...gayaJudul, width: 80, height: 80, borderRadius: 40, lineHeight: "78px", textAlign: "center", fontSize: 58, color: warna.tinta, backgroundColor: warna.stabilo, boxShadow: "0 12px 22px -8px rgba(8,6,40,0.8)" }}>?</div></Benda> : null}
            {kardus > 0 ? (
              <Benda p={{ x: at.x - 220 + terbang * 1000, y: at.y - 356 - 90 * Math.sin(terbang * Math.PI * 0.6), r: at.r + terbang * 8, s: 0.35 * (0.6 + 0.4 * taruh(t, p.berangkat, 0.24)) }} w={440} h={360} asal="50% 100%"><Kardus buka={1 - kardus} isi="" judul="" muka={<div style={{ position: "absolute", left: 60, top: 150, transform: "scale(1)" }}><Kertas style={{ width: 320, height: 130, display: "flex", alignItems: "center", justifyContent: "center", ...gayaSemiPadat, fontWeight: 700, fontSize: 70, lineHeight: 0.95, textAlign: "center", color: warna.navy }}>{p.nama.split(" ")[1]}</Kertas></div>} /></Benda>
            ) : null}
            {kertas > 0 && kardus < 0.6 ? (
              <Benda z={5} p={{ x: DARI_HP.x + (at.x - 73 - DARI_HP.x) * kertas, y: DARI_HP.y + (at.y - 122 - DARI_HP.y) * kertas - 170 * Math.sin(kertas * Math.PI), r: (1 - kertas) * -60 + (i % 2 ? 3 : -3), s: 0.5 + 0.5 * kertas }} w={146} h={112}><LembarTagihan nama={p.nama} lunas={maju01(t, p.lunas, 0.2)} /></Benda>
            ) : null}
          </div>
        );
      })}
      {/* gamis yang sedang terbang masuk */}
      {DATANG.map((d, n) => {
        const u = maju01(t, d.tiba - 0.5, 0.5, (x) => x);
        if (u <= 0 || u >= 1) return null;
        const at = letakTumpukan(PELANGGAN[d.i], l);
        const asal = n % 3 ? { x: -190, y: 650 } : { x: 900, y: 420 };
        return <Benda key={n} z={6} p={{ x: asal.x + (at.x - 75 - asal.x) * u, y: asal.y + (at.y - 178 - d.ke * 29 - asal.y) * u - 200 * 4 * u * (1 - u), r: (1 - u) * (n % 2 ? 160 : -160), s: S_BAJU }} w={150} h={180}><Baju warnaKain={KAIN[(d.i + (d.ke % 2)) % 5]} /></Benda>;
      })}
    </div>
  );
};

/** Yang sudah lunas menunggu di meja, lalu berangkat; yang tersisa di rak semuanya belum ditagih. */
const SudahLunas: React.FC<{ t: number }> = ({ t }) => {
  if (t > 9.8) return null;
  const pergi = maju01(t, 8.9, 0.5, cepat);
  return (
    <Benda p={{ x: 76 - 500 * pergi, y: 1180 }} w={180} h={260}>
      {[0, 1, 2].map((k) => <Benda key={k} p={{ x: 15, y: 90 - k * 32, r: k % 2 ? 2 : -2, s: 1.15 }} w={150} h={180}><Baju warnaKain={KAIN[(k + 2) % 5]} /></Benda>)}
      {t > 4.85 ? <div style={{ position: "absolute", left: 4, top: 96, padding: "14px 12px", backgroundColor: warna.kertas, borderRadius: 4, boxShadow: "0 14px 24px -10px rgba(8,6,40,0.7)" }}><Cap p={maju01(t, 4.85, 0.2)} ukuran={42} miring={-6}>Lunas</Cap></div> : null}
    </Benda>
  );
};

// ───────────────────────── HP admin ─────────────────────────

const KATEGORI: [string, number][] = [["Keep Sudah Ready", 12], ["Siap Packing", 3], ["Perlu ACC", 5], ["Pembayaran Perlu Dikonfirmasi", 2]];
const TINGGI_BARIS = 73;

const Centang: React.FC<{ p: number }> = ({ p }) => (
  <span style={{ width: 46, height: 46, borderRadius: 9, flexShrink: 0, boxSizing: "border-box", border: `4px solid ${p > 0.3 ? warna.navy : warna.mailerTua}`, backgroundColor: p > 0.3 ? warna.navy : warna.kertas, display: "flex", alignItems: "center", justifyContent: "center", transform: `scale(${p > 0 && p < 1 ? 0.8 + 0.4 * Math.sin(p * Math.PI) + 0.2 * p : 1})` }}>
    {p > 0.3 ? <svg width="30" height="30" viewBox="0 0 32 32" fill="none" stroke={warna.kertas} strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M6 17 L13 24 L26 9" /></svg> : null}
  </span>
);

const LayarAdmin: React.FC<{ t: number }> = ({ t }) => {
  const tahap = t < KLIK.kategori + 0.1 ? 0 : t < KLIK.sekaligus + 0.1 ? 1 : t < KLIK.buat + 0.1 ? 2 : 3;
  const masuk = tahap === 0 ? 1 : maju01(t, [0, KLIK.kategori, KLIK.sekaligus, KLIK.buat][tahap] + 0.1, 0.3);
  const tekan = (d: number) => 1 - 0.05 * Math.max(0, 1 - Math.abs(t - d) / 0.1);
  const pilih = PELANGGAN.map((_, i) => maju01(t, 23.7 + i * 0.09, 0.16));
  const total = PELANGGAN.reduce((s, p, i) => s + (pilih[i] > 0.3 ? p.nominal : 0), 0);
  return (
    <div style={{ position: "absolute", inset: "70px 0 0 0", backgroundColor: warna.mailer, overflow: "hidden" }}>
      <KepalaToko judul={["Pusat Tindakan", "Keep Sudah Ready", "Tagihan Sekaligus", "Tagihan Sekaligus"][tahap]} />
      <div style={{ transform: `translateX(${(1 - masuk) * 90}px)`, opacity: masuk }}>
        {tahap === 0 ? (
          <div style={{ padding: "26px 24px 0" }}>
            {KATEGORI.map(([nama, n], i) => (
              <div key={nama} style={{ height: 156, marginBottom: 20, borderRadius: 16, backgroundColor: i ? warna.kertas : warna.stabilo, display: "flex", alignItems: "center", justifyContent: "space-between", gap: 20, padding: "0 28px", transform: `scale(${i ? 1 : tekan(KLIK.kategori)})` }}>
                <span style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 45, lineHeight: 1.12 }}>{nama}</span>
                <span style={{ ...gayaJudul, fontSize: 62, color: warna.navy }}>{n}</span>
              </div>
            ))}
          </div>
        ) : null}
        {tahap === 1 || tahap === 2 ? (
          <div style={{ margin: "16px 18px 0", borderRadius: 14, backgroundColor: warna.kertas, padding: "0 18px" }}>
            {PELANGGAN.map((p, i) => (
              <div key={p.nama} style={{ height: TINGGI_BARIS - 1, borderBottom: `1px solid ${warna.mailer}`, display: "flex", alignItems: "center", gap: 16, opacity: tahap === 1 ? maju01(t, 18.45 + i * 0.05, 0.2) : 1 }}>
                {tahap === 2 ? <Centang p={pilih[i]} /> : null}
                <span style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 38, flex: 1, whiteSpace: "nowrap" }}>{p.nama}</span>
                <span style={{ ...gayaBadan, fontWeight: 600, fontSize: 34, color: tahap === 1 ? "#A33A2C" : warna.tinta, whiteSpace: "nowrap", fontVariantNumeric: "tabular-nums" }}>{tahap === 1 ? "Belum ditagih" : rp(p.nominal)}</span>
              </div>
            ))}
          </div>
        ) : null}
        {tahap === 3 ? (
          <div style={{ padding: "150px 40px 0", textAlign: "center" }}>
            <div style={{ ...gayaJudul, fontSize: 260, lineHeight: 1, color: warna.navy }}>{PELANGGAN.filter((p) => t >= p.tagih).length}</div>
            <div style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 76, marginTop: 20, lineHeight: 1.1 }}>tagihan dibuat</div>
          </div>
        ) : null}
      </div>
      {tahap === 1 || tahap === 2 ? (
        <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: tahap === 1 ? 172 : 222, boxSizing: "border-box", padding: "18px 24px 0", backgroundColor: warna.kertas, boxShadow: "0 -14px 30px rgba(8,6,40,0.18)" }}>
          {tahap === 2 ? <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", ...gayaSemiPadat, fontWeight: 700, marginBottom: 12 }}><span style={{ fontSize: 36, color: tintaPudar(0.7) }}>Total semua</span><span style={{ fontSize: 52, color: warna.navy, fontVariantNumeric: "tabular-nums" }}>{rp(total)}</span></div> : null}
          <TombolHP tinggi={112} aktif={tahap === 1 || total === TOTAL} style={{ fontSize: 46, transform: `scale(${tekan(tahap === 1 ? KLIK.sekaligus : KLIK.buat)})` }}>{tahap === 1 ? "Buat Tagihan Sekaligus" : "Buat 12 Tagihan"}</TombolHP>
        </div>
      ) : null}
    </div>
  );
};

const HpAdmin: React.FC<{ t: number }> = ({ t }) => {
  if (t < 15 || t > 28.9) return null;
  const p = lintasan(t, [[15.1, { x: 80, y: 1980, s: 0.8, r: 5 }], [15.75, { x: 80, y: 500, s: 0.8 }], [26.2, { x: 80, y: 500, s: 0.8 }], [26.6, { x: 20, y: 720, s: 0.44 }], [28.2, { x: 20, y: 720, s: 0.44 }], [28.7, { x: -420, y: 720, s: 0.44 }]]);
  return (
    <Benda z={4} p={p} w={660} h={1360} asal="0 0">
      <LayarHP jam="10.20" latarLayar={warna.kertas}><LayarAdmin t={t} /></LayarHP>
      <div style={{ position: "absolute", left: 420, top: 290, transform: "scale(1.6)" }}><TitikKlik t={t} klik={KLIK.kategori} /></div>
      <div style={{ position: "absolute", left: 330, top: 1244, transform: "scale(1.6)" }}><TitikKlik t={t} klik={KLIK.sekaligus} /></div>
      <div style={{ position: "absolute", left: 330, top: 1262, transform: "scale(1.6)" }}><TitikKlik t={t} klik={KLIK.buat} /></div>
    </Benda>
  );
};

/** Notifikasi yang sampai ke pelanggan. */
const Notif: React.FC<{ t: number }> = ({ t }) => {
  if (t < 28.9 || t > 31.6) return null;
  const p = taruh(t, 29.0, 0.35) - maju01(t, 31.1, 0.3, cepat);
  return (
    <Benda z={8} p={{ x: 60 - (1 - p) * 900, y: 1170 }} w={640} h={180}>
      <div style={{ width: 640, height: 176, boxSizing: "border-box", padding: "0 32px", display: "flex", alignItems: "center", gap: 28, borderRadius: 28, backgroundColor: warna.kertas, boxShadow: "0 36px 60px -14px rgba(8,6,40,0.95)" }}>
        <span style={{ width: 108, height: 108, borderRadius: 54, backgroundColor: warna.navy, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}><Lonceng ukuran={64} warnaIsi={warna.stabilo} goyang={t < 30.4 ? Math.sin(t * 32) * 18 * Math.max(0, 1 - (t - 29) / 1.4) : 0} /></span>
        <span>
          <div style={{ ...gayaJudul, fontSize: 60, lineHeight: 1.1, whiteSpace: "nowrap" }}>Tagihan Baru</div>
          <div style={{ ...gayaSemiPadat, fontSize: 38, color: tintaPudar(0.72), marginTop: 4, whiteSpace: "nowrap" }}>ke 12 pelanggan</div>
        </span>
      </div>
    </Benda>
  );
};

/** Uang masuk ke meja Sari; jumlahnya = total semua tagihan. */
const UangMasuk: React.FC<{ t: number }> = ({ t }) => {
  if (t < 34.7) return null;
  return (
    <>
      {Array.from({ length: 6 }, (_, i) => {
        const pada = 34.75 + i * 0.13;
        return t < pada ? null : <Benda key={i} z={6} p={lintasan(t, [[pada, { x: -320, y: 900, r: -50 }], [pada + 0.4, { x: 60 + (i % 2) * 14, y: 1330 - i * 19, r: [-4, 3, -2, 5, -3, 1][i] }, 120]])} w={220} h={120}><Uang nominal={i === 5 ? "Lunas" : ""} /></Benda>;
      })}
      <Benda z={7} p={{ x: 24, y: 1132, s: taruh(t, 35.5, 0.3) }} w={296} h={84} asal="50% 100%"><div style={{ ...gayaJudul, width: 296, height: 84, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 41, color: warna.navy, backgroundColor: warna.kertas, borderRadius: 8, boxShadow: "0 18px 30px -10px rgba(8,6,40,0.9)" }}>{rp(TOTAL)}</div></Benda>
    </>
  );
};

/** Rak yang lega: secangkir teh dan dua gamis baru, tersusun rapi. */
const RakLega: React.FC<{ t: number }> = ({ t }) => {
  if (t < 34.9) return null;
  const y = RAK.y + RAK.papan[1];
  return (
    <>
      <Benda p={{ x: 400 + (1 - maju01(t, 35.0, 0.5)) * 900, y: y - 212 + lendut(t) }} w={190} h={220}><CangkirTeh t={t} /></Benda>
      {[0, 1].map((k) => <Benda key={k} p={lintasan(t, [[35.2 + k * 0.25, { x: 1200, y: y - 330 }], [35.7 + k * 0.25, { x: 720, y: y - 178 - k * 26 + lendut(t) }, 60]])} w={150} h={180}><Baju warnaKain={k ? "dusty" : "sage"} /></Benda>)}
    </>
  );
};

// ───────────────────────── Panggung ─────────────────────────

const Panggung: React.FC<{ t: number }> = ({ t }) => {
  const mundur = maju01(t, A.ajakan, 1.4, halus);
  const sari = lintasan(t, [[0, { x: 14, y: 690, s: 1.18 }], [15.0, { x: 14, y: 690, s: 1.18 }], [15.4, { x: 14, y: 1160, s: 1.18 }], [28.5, { x: 14, y: 1160, s: 1.18 }], [29.0, { x: 14, y: 690, s: 1.18 }]]);
  let raut: RautSari = t < 2.9 || (t > 9.4 && t < 15.2) ? "kaget" : "lelah";
  if (t > 28) raut = "senang";
  const karung = lintasan(t, [[9.4, { x: -420, y: 1060, s: 0.72 }], [9.8, { x: -34, y: 1090, s: 0.72 }, 60], [14.9, { x: -34, y: 1090, s: 0.72 }], [15.3, { x: -460, y: 1090, s: 0.72 }]]);
  const getar = sentakan(t, 9.8, 12) + DATANG.reduce((s, d) => s + sentakan(t, d.tiba, 3), 0);
  return (
    <AbsoluteFill style={{ transform: `translateY(${getar}px) scale(${1 - 0.1 * mundur})`, transformOrigin: "510px 1180px" }}>
      <SariPanggung t={t} p={sari} raut={raut} lirik={t > 2.9 && t < 9 ? 0.6 + 0.4 * Math.sin(t * 2) : 1} lirikY={t > 10 && t < 15 ? Math.sin(t * 9) : 0.2} />
      <Meja />
      <SudahLunas t={t} />
      <RakBarang t={t} />
      <RakLega t={t} />
      {t > 9.3 && t < 15.4 ? <Benda z={3} p={karung} w={400} h={470} asal="50% 100%"><Karung gepeng={t > 9.8 ? Math.max(0, 1 - (t - 9.8) / 0.35) : 0} judul="Ready" isi="baru datang" /></Benda> : null}
      <HpAdmin t={t} />
      <Notif t={t} />
      <UangMasuk t={t} />
    </AbsoluteFill>
  );
};

const EFEK: EfekSuara[] = [
  ["kertas", 0.0, 0.3, 0.7],
  ...[0, 3, 6, 9].map((i) => ["ketuk", 2.95 + i * 0.06, 0.12, 0.9 + i * 0.03] as EfekSuara),
  ["cap", 4.95, 0.3], ["langkah", 5.9, 0.3, 1.1], ["langkah", 6.15, 0.25, 1.25], ["sedot", 8.95, 0.12],
  ["jatuh", 9.8, 0.5],
  ...DATANG.map((d, i) => ["jatuh", d.tiba, 0.16, 1.1 + (i % 4) * 0.08] as EfekSuara),
  ["kertas", 12.0, 0.25, 0.5], ["kertas", 13.6, 0.3, 0.5],
  ["sedot", 15.0, 0.2],
  ["ketuk", KLIK.kategori, 0.3], ["ketuk", KLIK.sekaligus, 0.32],
  ...PELANGGAN.map((_, i) => ["ketuk", 23.72 + i * 0.09, 0.13, 1.2 + i * 0.03] as EfekSuara),
  ["ketuk", KLIK.buat, 0.34],
  ...PELANGGAN.map((p, i) => ["kertas", p.tagih, 0.2, 1 + i * 0.04] as EfekSuara),
  ["langkah", 29.0, 0.32, 1.3], ["langkah", 29.15, 0.28, 1.6],
  ...PELANGGAN.filter((_, i) => i % 2 === 0).map((p) => ["cap", p.lunas + 0.12, 0.24] as EfekSuara),
  ...PELANGGAN.map((p, i) => ["langkah", p.berangkat + 0.25, 0.2, 0.9 + i * 0.05] as EfekSuara),
  ["jatuh", PELANGGAN[11].berangkat + 0.5, 0.35, 1.4],
  ...[0, 1, 2, 3, 4, 5].map((i) => ["kertas", 34.95 + i * 0.13, 0.18, 1.2] as EfekSuara),
  ["langkah", 35.55, 0.25, 1.5],
];

export const BarangReadyLupaDitagih: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  return (
    <Latar varian="navy">
      <Panggung t={t} />
      <Judul t={t} dari={-1} sampai={2.75} baris={["Barang ready,", "sudah ditagih belum?"]} stabilo="belum?" ukuran={82} />
      <Judul t={t} dari={2.95} sampai={5.6} baris={["Raknya penuh", "barang jadi"]} ukuran={98} />
      <Judul t={t} dari={5.8} sampai={9.15} baris={["Belum ditagih,", "belum ada yang bayar"]} stabilo="Belum" ukuran={80} />
      <Judul t={t} dari={9.4} sampai={14.85} baris={["Rak makin sesak,", "uangnya tertahan"]} stabilo="tertahan" ukuran={92} />
      <Judul t={t} dari={15.4} sampai={21.9} baris={["Pusat Tindakan,", "Keep Sudah Ready"]} stabilo="Ready" ukuran={90} />
      <Judul t={t} dari={22.1} sampai={25.85} baris={["Buat Tagihan", "Sekaligus"]} stabilo="Sekaligus" ukuran={104} />
      <Judul t={t} dari={26.05} sampai={28.5} baris={["12 tagihan", "sekali jalan"]} stabilo="12" ukuran={104} />
      <Judul t={t} dari={28.75} sampai={33.2} baris={["Begitu lunas,", "siap dikirim"]} stabilo="lunas," ukuran={102} />
      <Judul t={t} dari={33.4} sampai={36.65} baris={["Raknya lega,", "uangnya masuk"]} stabilo="masuk" ukuran={98} />
      <Judul t={t} dari={36.9} sampai={A.akhir + 1} baris={["Masih ada yang", "belum ditagih?"]} stabilo="belum" ukuran={98} />
      <BarisAjakan t={t} pada={39.0} />
      <Audio src={staticFile("suara/konten/R07-barang-ready-lupa-ditagih-narasi-laras.mp3")} />
      <DaftarEfek daftar={EFEK} />
      <SisipOutro setelah={DURASI_ISI} />
    </Latar>
  );
};
