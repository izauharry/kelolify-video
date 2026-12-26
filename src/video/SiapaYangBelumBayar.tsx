/**
 * R08 · Siapa yang belum bayar? — naskah: `naskah/R08-siapa-yang-belum-bayar.md`. Episode 8 serial "Sehari Jadi Admin PO".
 * Satu jam `t` (detik) mengikuti kata di narasi jadi. Kejutannya: kamera menyusuri tumpukan buku yang tak habis-habis,
 * lalu tumpukannya runtuh dan lembarnya mendarat rapi jadi dua kolom.
 */
import { memo } from "react";
import { AbsoluteFill, Audio, random, staticFile, useCurrentFrame } from "remotion";
import { detik, FPS, gayaBadan, gayaJudul, gayaSemiPadat, tintaPudar, warna } from "../brand";
import { durasiDenganOutro, Kertas, Latar, LayarHP, SisipOutro } from "../komponen";
import { Benda, CangkirTeh, Kalender, Kalkulator, Kardus, KartuNama, LampuMeja, lintasan, maju01, Orang, type RautSari, taruh } from "../komponen/analogi";
import { BarisAjakan, cepat, ChatBesar, DaftarEfek, type EfekSuara, halus, Judul, KepalaToko, lurus, Meja, rp, SariPanggung, sentakan } from "./reels/bersama";

/** Awal adegan dari waktu kata `R08-siapa-yang-belum-bayar-narasi-laras.mp3` (39,92 dtk). */
const A = { masalah: 2.6, puncak: 9.45, balik: 16.2, runtuh: 22.55, umur: 27.4, hasil: 32.15, ajakan: 35.8, akhir: 40.3 } as const;
const DURASI_ISI = detik(A.akhir);
export const DURASI_SIAPA_BELUM_BAYAR = durasiDenganOutro(DURASI_ISI);

// ───────────────────────── Data: satu daftar untuk semua layar ─────────────────────────

/** Urutan = piutang yang sudah terkirim, paling lama dulu. */
const PIUTANG = [
  { nama: "Rumah Sekar", belum: 0, kirim: 5_400_000, hari: 32 },
  { nama: "Butik Aisyah", belum: 3_500_000, kirim: 4_100_000, hari: 21 },
  { nama: "Gamis Nia", belum: 2_700_000, kirim: 2_750_000, hari: 9 },
] as const;
const BELUM = PIUTANG.reduce((s, p) => s + p.belum, 0);
const KIRIM = PIUTANG.reduce((s, p) => s + p.kirim, 0);
const TOTAL = BELUM + KIRIM;

// ───────────────────────── Tumpukan buku ─────────────────────────

const WARNA_BUKU = [warna.navyTerang, "#574FCB", "#B48D6C", "#7F8C58", "#D79DA8", warna.mailerTua, "#A9B8A0"];
const JUDUL_BUKU = ["Catatan utang", "Buku kiriman", "Tagihan", "Bon reseller", "Belum bayar?", "Transfer masuk", "Catatan Sari"];
const TINGGI_BUKU = 74;

const PunggungBuku = memo<{ i: number }>(({ i }) => {
  const w = 400 + Math.round(random(`w${i}`) * 90);
  const terang = i % 7 >= 5;
  return (
    <div style={{ width: w, height: TINGGI_BUKU - 4, marginLeft: (490 - w) / 2, borderRadius: "10px 5px 5px 10px", backgroundColor: WARNA_BUKU[i % 7], position: "relative", boxShadow: "0 10px 14px -8px rgba(8,6,40,0.7)", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <div style={{ position: "absolute", left: 22, top: 0, bottom: 0, width: 9, backgroundColor: "rgba(8,6,40,0.22)" }} />
      <div style={{ position: "absolute", right: 16, top: 0, bottom: 0, width: 9, backgroundColor: "rgba(8,6,40,0.22)" }} />
      <span style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 36, padding: "4px 20px 6px", borderRadius: 4, backgroundColor: terang ? warna.navy : warna.kertas, color: terang ? warna.kertas : warna.navy, whiteSpace: "nowrap" }}>{JUDUL_BUKU[i % 7]}</span>
    </div>
  );
});
PunggungBuku.displayName = "PunggungBuku";

const MIRING = Array.from({ length: 80 }, (_, i) => ({ x: (random(`bx${i}`) - 0.5) * 46, r: (random(`br${i}`) - 0.5) * 3 }));

/** Kepingan chat yang terselip di antara buku saat kamera turun. */
const SELIPAN = [
  { i: 12, nama: "Rumah Sekar", pesan: "Nanti ya, Kak", kiri: true }, { i: 19, nama: "Gamis Nia", pesan: "Kirim dulu aja", kiri: false },
  { i: 26, nama: "Butik Aisyah", pesan: "Akhir bulan ya", kiri: true }, { i: 33, nama: "Griya Hana", pesan: "Sudah kutransfer?", kiri: false },
  { i: 40, nama: "Toko Salma", pesan: "Yang mana, Kak?", kiri: true }, { i: 47, nama: "Dinda Store", pesan: "Minggu depan ya", kiri: false },
];

const TUMPUK = { x: 470, y: 520 } as const;
const turunKamera = (t: number) => 3300 * maju01(t, 13.75, 2.35, (n) => (n < 0.18 ? n * n * 2.2 : 0.0713 + (n - 0.18) * 1.1326));

/** Menara buku dari hook sampai kamera selesai menyusurinya. */
const Menara: React.FC<{ t: number }> = ({ t }) => {
  if (t > 16.6) return null;
  const kam = turunKamera(t);
  const goyang = Math.sin(t * 1.6) * 1.1 + sentakan(t, 7.4, 1.2);
  const geser = -185 * maju01(t, 9.45, 0.4) - 100 * maju01(t, 13.7, 0.5, halus);
  const kecil = 1 - 0.34 * maju01(t, 2.6, 0.45) + 0.34 * maju01(t, 13.65, 0.5, halus);
  const banyak = 9 + Math.floor(TAMBAH.filter((d) => t > d).length);
  // sebelum kamera turun: menara berdiri di atas meja, tumbuh ke atas; sesudahnya: ruas-ruas berikutnya di bawah meja
  return (
    <div style={{ position: "absolute", left: TUMPUK.x + geser, top: 0, transform: `translateY(${-kam}px) scale(${kecil})`, transformOrigin: "245px 1118px", opacity: 1 - maju01(t, 16.2, 0.3) }}>
      {Array.from({ length: 62 }, (_, i) => {
        const diAtas = i < 12;
        const y = diAtas ? 1118 - (12 - i) * TINGGI_BUKU + 0 : 1118 + (i - 12) * TINGGI_BUKU;
        if (y - kam > 1950 || y - kam < -120) return null;
        const ke = 11 - i; // 0 = paling bawah
        if (diAtas && ke >= banyak) return null;
        if (!diAtas && t < 13.6) return null;
        const jatuh = diAtas && ke >= 9 ? taruh(t, TAMBAH[ke - 9], 0.3) : 1;
        return <Benda key={i} p={{ x: MIRING[i].x + (diAtas ? goyang * ke : 0) + (1 - jatuh) * 500, y: y - (1 - jatuh) * 60, r: MIRING[i].r }} w={490} h={TINGGI_BUKU}><PunggungBuku i={i} /></Benda>;
      })}
      {t < 13.6 ? null : SELIPAN.map((c) => (
        <Benda key={c.i} p={{ x: c.kiri ? -90 : 190, y: 1118 + (c.i - 12) * TINGGI_BUKU + 140, r: c.kiri ? -4 : 4 }} w={440} h={150}><ChatBesar nama={c.nama} pesan={c.pesan} w={440} ukuran={46} /></Benda>
      ))}
    </div>
  );
};
const TAMBAH = [5.35, 6.0, 6.65];

// ───────────────────────── Kirim dulu, bayar menyusul (adegan 2) ─────────────────────────

const DUS = [
  { nama: "Rumah Sekar", pada: 3.0 },
  { nama: "Butik Aisyah", pada: 4.1 },
  { nama: "Gamis Nia", pada: 5.2 },
];

const KirimDulu: React.FC<{ t: number }> = ({ t }) => {
  if (t < 2.6 || t > 9.6) return null;
  const chat = taruh(t, 2.95, 0.3) - maju01(t, 9.1, 0.3, cepat);
  const susul = taruh(t, 5.4, 0.3) - maju01(t, 9.1, 0.3, cepat);
  return (
    <>
      {DUS.map((d, i) => {
        const p = lintasan(t, [[d.pada + 0.4, { x: -420, y: 1250, s: 0.72 }], [d.pada + 0.95, { x: 180, y: 1250, s: 0.72 }], [d.pada + 1.35, { x: 240, y: 1250, s: 0.72 }], [d.pada + 2.0, { x: 1200, y: 1250, s: 0.72, r: 4 }]]);
        return <Benda key={i} z={3} p={p} w={440} h={360} asal="50% 100%"><Kardus buka={0} isi="" judul="" muka={<div style={{ position: "absolute", left: 60, top: 150 }}><Kertas style={{ width: 320, padding: "14px 0 18px", textAlign: "center" }}><div style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 48, color: warna.navy }}>{d.nama}</div><div style={{ ...gayaBadan, fontWeight: 600, fontSize: 40, color: "#A33A2C" }}>Belum bayar</div></Kertas></div>} /></Benda>;
      })}
      {chat > 0 ? <Benda z={4} p={{ x: 50 - (1 - Math.min(1, chat)) * 300, y: 520, s: 0.5 + 0.5 * chat, r: -2, o: Math.min(1, chat * 3) }} w={400} h={200}><Dua nama="Rumah Sekar" pesan={["Kirim dulu ya,", "Kak"]} /></Benda> : null}
      {susul > 0 ? <Benda z={4} p={{ x: 90 - (1 - Math.min(1, susul)) * 300, y: 1012, s: 0.5 + 0.5 * susul, r: 2, o: Math.min(1, susul * 3) }} w={400} h={200}><Dua nama="Rumah Sekar" pesan={["Bayarnya", "menyusul"]} /></Benda> : null}
    </>
  );
};

const Dua: React.FC<{ nama: string; pesan: string[] }> = ({ nama, pesan }) => (
  <div style={{ width: 400, boxSizing: "border-box", backgroundColor: warna.kertas, borderRadius: "34px 34px 34px 8px", padding: "18px 30px 24px", boxShadow: "0 30px 54px -18px rgba(8,6,40,0.85)" }}>
    <div style={{ ...gayaBadan, fontWeight: 600, fontSize: 32, color: warna.navy, marginBottom: 4 }}>{nama}</div>
    <div style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 50, lineHeight: 1.1 }}>{pesan.map((b) => <div key={b} style={{ whiteSpace: "nowrap" }}>{b}</div>)}</div>
  </div>
);

// ───────────────────────── Pemilik toko bertanya (adegan 3) ─────────────────────────

const Bertanya: React.FC<{ t: number }> = ({ t }) => {
  if (t < 9.3 || t > 14.4) return null;
  const naik = -turunKamera(t);
  const pemilik = lintasan(t, [[10.2, { x: 1150, y: 760, s: 1.4 }], [10.75, { x: 700, y: 760, s: 1.4 }]]);
  const kata = taruh(t, 11.95, 0.3);
  const kal = lintasan(t, [[9.4, { x: -300, y: 540, s: 1.35 }], [9.8, { x: 90, y: 540, s: 1.35 }]]);
  return (
    <div style={{ position: "absolute", inset: 0, transform: `translateY(${naik}px)` }}>
      <Benda p={kal} w={190} h={210} asal="0 0"><Kalender kepala="BULAN" kini={{ hari: "Nov" }} berikut={{ hari: "Des" }} sobek={maju01(t, 9.95, 0.6)} /></Benda>
      <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1120, overflow: "hidden" }}><Benda p={pemilik} w={220} h={420} asal="0 0"><Orang warnaKain="olive" baju="mocca" badan={170} kesal /></Benda></div>
      {t > 10.5 ? <div style={{ position: "absolute", left: 716, top: 1132, opacity: maju01(t, 10.7, 0.2) }}><KartuNama nama="Pemilik toko" ukuran={38} /></div> : null}
      {kata > 0 ? (
        <Benda z={5} p={{ x: 400, y: 520, s: 0.5 + 0.5 * kata, r: -1.5, o: Math.min(1, kata * 3) }} w={560} h={210} asal="80% 100%">
          <div style={{ width: 560, height: 206, borderRadius: "40px 40px 8px 40px", backgroundColor: warna.stabilo, display: "flex", alignItems: "center", justifyContent: "center", textAlign: "center", ...gayaJudul, fontSize: 66, lineHeight: 1.08, color: warna.tinta, boxShadow: "0 30px 54px -18px rgba(8,6,40,0.85)" }}>Siapa saja yang<br />belum bayar?</div>
        </Benda>
      ) : null}
    </div>
  );
};

// ───────────────────────── Laporan Piutang di HP (adegan 4) ─────────────────────────

const LayarPiutang: React.FC<{ t: number }> = ({ t }) => {
  const u = maju01(t, 18.55, 1.35, halus);
  return (
    <div style={{ position: "absolute", inset: "70px 0 0 0", backgroundColor: warna.mailer, overflow: "hidden" }}>
      <KepalaToko judul="Laporan Piutang" />
      <div style={{ margin: "24px 22px 0", borderRadius: 18, backgroundColor: warna.stabilo, padding: "26px 28px 30px" }}>
        <div style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 42 }}>Total Piutang</div>
        <div style={{ ...gayaJudul, fontSize: 78, lineHeight: 1.15, whiteSpace: "nowrap", fontVariantNumeric: "tabular-nums" }}>{rp(Math.round((TOTAL * u) / 50_000) * 50_000)}</div>
      </div>
      <div style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 38, color: tintaPudar(0.65), margin: "30px 30px 14px" }}>Pelanggan</div>
      {PIUTANG.map((p, i) => {
        const m = taruh(t, 20.35 + i * 0.3, 0.35);
        return (
          <div key={p.nama} style={{ height: 200, margin: "0 22px 18px", borderRadius: 16, backgroundColor: warna.kertas, padding: "28px 30px", boxSizing: "border-box", opacity: Math.min(1, m * 2), transform: `translateX(${(1 - m) * 160}px)` }}>
            <div style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 54, whiteSpace: "nowrap" }}>{p.nama}</div>
            <div style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 54, color: warna.navy, marginTop: 6, fontVariantNumeric: "tabular-nums" }}>{rp(p.belum + p.kirim)}</div>
          </div>
        );
      })}
    </div>
  );
};

const HpPiutang: React.FC<{ t: number }> = ({ t }) => {
  if (t < 16.1 || t > 23.3) return null;
  const p = lintasan(t, [[16.2, { x: 246, y: 1980, s: 0.8, r: 5 }], [16.85, { x: 246, y: 510, s: 0.8 }], [22.45, { x: 246, y: 510, s: 0.8 }], [23.0, { x: 246, y: 2000, s: 0.8, r: -5 }]]);
  return <Benda z={3} p={p} w={660} h={1360} asal="0 0"><LayarHP jam="16.05" latarLayar={warna.kertas}><LayarPiutang t={t} /></LayarHP></Benda>;
};

// ───────────────────────── Runtuh jadi dua kolom (adegan 5–7) ─────────────────────────

const KOLOM = { kiri: 60, kanan: 520, w: 440, atas: 520, baris: 730, langkah: 200 } as const;

const KepalaKolom: React.FC<{ judul: string; nominal: number; sorot?: boolean }> = ({ judul, nominal, sorot }) => (
  <div style={{ width: KOLOM.w, height: 180, boxSizing: "border-box", borderRadius: 14, padding: "22px 26px", backgroundColor: sorot ? warna.stabilo : warna.kertas, boxShadow: "0 24px 40px -18px rgba(8,6,40,0.85)" }}>
    <div style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 42 }}>{judul}</div>
    <div style={{ ...gayaJudul, fontSize: 60, color: sorot ? warna.tinta : warna.navy, marginTop: 4, whiteSpace: "nowrap", fontVariantNumeric: "tabular-nums" }}>{rp(nominal)}</div>
  </div>
);

/** Lembar tagihan yang jatuh dari menara. `lebar` 0..1 = melebar jadi baris penuh dengan hitungan hari. */
const Lembar: React.FC<{ nama: string; nominal: number; hari?: number; lebar?: number; nyala?: number }> = ({ nama, nominal, hari = 0, lebar = 0, nyala = 0 }) => (
  <Kertas style={{ width: KOLOM.w + 460 * lebar, height: 176, boxSizing: "border-box", padding: "26px 28px", borderLeft: `12px solid ${nyala > 0.5 ? warna.stabilo : warna.navyTerang}`, position: "relative", overflow: "hidden" }}>
    <div style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 48, whiteSpace: "nowrap" }}>{nama}</div>
    <div style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 50, color: warna.navy, marginTop: 6, fontVariantNumeric: "tabular-nums" }}>{rp(nominal)}</div>
    {lebar > 0.6 ? (
      <div style={{ position: "absolute", right: 28, top: 22, textAlign: "right", opacity: maju01(lebar, 0.6, 0.4, lurus) }}>
        <span style={{ ...gayaJudul, fontSize: 104, lineHeight: 1.1, color: nyala > 0.5 ? "#A33A2C" : warna.tinta, fontVariantNumeric: "tabular-nums" }}>{hari}</span>
        <span style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 48, marginLeft: 14 }}>hari</span>
      </div>
    ) : null}
  </Kertas>
);

const JATUH = [
  ...PIUTANG.filter((p) => p.belum).map((p, i) => ({ nama: p.nama, nominal: p.belum, hari: 0, kanan: false, ke: i, pada: 23.55 + i * 0.22 })),
  ...PIUTANG.map((p, i) => ({ nama: p.nama, nominal: p.kirim, hari: p.hari, kanan: true, ke: i, pada: 24.0 + i * 0.22 })),
];

const Runtuh: React.FC<{ t: number }> = ({ t }) => {
  if (t < 22.5) return null;
  const naik = maju01(t, 22.5, 0.45);
  const roboh = 23.15;
  const kiriPergi = maju01(t, 27.3, 0.5, cepat);
  const lebar = maju01(t, 27.75, 0.55, halus);
  const simpan = maju01(t, 32.1, 0.6, halus);
  return (
    <>
      {t < 25.4
        ? Array.from({ length: 13 }, (_, i) => {
            // menara muncul dari bawah, lalu bukunya terlempar ke samping dan jatuh
            const d = Math.max(0, t - roboh - (12 - i) * 0.018);
            const vx = (random(`vx${i}`) - 0.5) * 1700;
            const x = 295 + MIRING[i].x + vx * d;
            const y = 520 + i * TINGGI_BUKU + (1 - naik) * 1500 - (300 + random(`vy${i}`) * 500) * d + 2600 * d * d;
            return y > 2000 ? null : <Benda key={i} z={2} p={{ x, y, r: MIRING[i].r + (vx > 0 ? 1 : -1) * 260 * d }} w={490} h={TINGGI_BUKU}><PunggungBuku i={i} /></Benda>;
          })
        : null}
      <Benda z={3} p={{ x: KOLOM.kiri - 700 * kiriPergi, y: KOLOM.atas, s: taruh(t, 24.55, 0.35) }} w={KOLOM.w} h={180}><KepalaKolom judul="Belum dikirim" nominal={BELUM} /></Benda>
      <Benda z={3} p={{ x: KOLOM.kanan - 230 * lebar, y: KOLOM.atas, s: taruh(t, 25.85, 0.35) * (1 - simpan) }} w={KOLOM.w} h={180}><KepalaKolom judul="Sudah terkirim" nominal={KIRIM} sorot /></Benda>
      {JATUH.map((l, i) => {
        const x = l.kanan ? KOLOM.kanan - (KOLOM.kanan - KOLOM.kiri) * lebar : KOLOM.kiri - 700 * kiriPergi;
        const u = maju01(t, l.pada, 0.6, halus);
        if (u <= 0) return null;
        const y = KOLOM.baris + l.ke * KOLOM.langkah;
        const nyala = l.kanan && l.ke === 0 ? maju01(t, 29.75, 0.2) : 0;
        const denyut = nyala ? 0.035 * Math.sin(maju01(t, 29.75, 0.45, lurus) * Math.PI) : 0;
        const hari = Math.round(l.hari * maju01(t, 28.55, 0.8, halus));
        let p = { x: 320 + (x - 320) * u, y: 1000 + (y - 1000) * u - 90 * Math.sin(u * Math.PI), r: (1 - u) * (i % 2 ? 120 : -120), s: 1 + denyut };
        if (l.kanan && simpan > 0) {
          // yang paling lama diangkat Sari, dua sisanya bertumpuk rapi di meja
          const tujuan = l.ke === 0 ? { x: 60, y: 1190, s: 1, r: -2 } : { x: 60, y: 1250 + (3 - l.ke) * 36, s: 0.94, r: l.ke === 1 ? 1.5 : -1 };
          p = { x: p.x + (tujuan.x - p.x) * simpan, y: p.y + (tujuan.y - p.y) * simpan, r: tujuan.r * simpan, s: 1 + (tujuan.s - 1) * simpan };
        }
        return <Benda key={i} z={8 - l.ke} p={p} w={KOLOM.w + 460 * (l.kanan ? lebar : 0)} h={176}><Lembar nama={l.nama} nominal={l.nominal} hari={hari} lebar={l.kanan ? lebar : 0} nyala={nyala} /></Benda>;
      })}
    </>
  );
};

// ───────────────────────── Panggung ─────────────────────────

const Panggung: React.FC<{ t: number }> = ({ t }) => {
  const mundur = maju01(t, A.ajakan, 1.4, halus);
  const kam = turunKamera(t);
  const sari = lintasan(t, [[0, { x: 70, y: 600, s: 1.35 }], [2.6, { x: 70, y: 600, s: 1.35 }], [3.0, { x: 70, y: 690, s: 1.2 }], [9.4, { x: 70, y: 690, s: 1.2 }], [9.8, { x: 60, y: 800, s: 1.1 }], [31.9, { x: 345, y: 1160, s: 1.35 }], [32.7, { x: 345, y: 640, s: 1.35 }]]);
  let raut: RautSari = t < 2.6 || (t > 11.9 && t < 16) ? "kaget" : "lelah";
  if (t > 6.55 && t < 9.3) raut = "biasa";
  if (t > 30) raut = "senang";
  const setuju = t > 6.6 && t < 7.7 ? Math.max(0, Math.sin((t - 6.6) * 11)) * 7 : 0;
  const diam = t < 2.6;
  const angka = diam ? rp(Math.round(random(`k${Math.floor(t * 7)}`) * 19_000_000 + 1_000_000)) : "";
  const getar = sentakan(t, 23.2, 18) + DUS.reduce((s, d) => s + sentakan(t, d.pada + 0.95, 5), 0);
  const meja = t < 16.4 ? -kam : 1200 * (1 - maju01(t, 31.9, 0.6));
  return (
    <AbsoluteFill style={{ transform: `translateY(${getar}px) scale(${1 - 0.12 * mundur})`, transformOrigin: "510px 1180px" }}>
      {t > 35.7 ? <Benda p={lintasan(t, [[35.7, { x: 1500, y: 704 }], [36.3, { x: 772, y: 704 }]])} w={240} h={420}><LampuMeja nyala={1} /></Benda> : null}
      <div style={{ position: "absolute", inset: 0, transform: `translateY(${t < 16.4 ? -kam : 0}px)` }}>
        {t < 16 || t > 31.8 ? <SariPanggung t={t} p={{ ...sari, y: sari.y + setuju }} raut={raut} lirik={t < 2.6 ? 0.9 : t > 9.8 && t < 13.7 ? 1 : 0} lirikY={t < 2.6 ? Math.sin(t * 4) : t > 32 ? 1.2 : 0} /> : null}
      </div>
      <div style={{ position: "absolute", inset: 0, transform: `translateY(${meja}px)` }}><Meja /></div>
      {diam || t < 3 ? <Benda z={2} p={{ x: 60 - 700 * maju01(t, 2.55, 0.4, cepat), y: 1200, r: -2 }} w={460} h={230}><Kalkulator layar={angka} tekan={Math.floor(t * 7) % 10} /></Benda> : null}
      <Menara t={t} />
      <KirimDulu t={t} />
      <Bertanya t={t} />
      <HpPiutang t={t} />
      <Runtuh t={t} />
      {t > 32.6 ? <Benda z={1} p={lintasan(t, [[32.7, { x: 1300, y: 930 }], [33.3, { x: 90, y: 912 }]])} w={190} h={220}><CangkirTeh t={t} /></Benda> : null}
    </AbsoluteFill>
  );
};

const EFEK: EfekSuara[] = [
  ...Array.from({ length: 12 }, (_, i) => ["ketuk", 0.05 + i * 0.2, 0.16, 1.2] as EfekSuara),
  ["langkah", 3.0, 0.32], ["langkah", 5.4, 0.32, 1.1],
  ...DUS.flatMap((d) => [["jatuh", d.pada + 0.9, 0.22, 1.2], ["sedot", d.pada + 1.4, 0.1, 1.2]] as EfekSuara[]),
  ...TAMBAH.map((d) => ["jatuh", d + 0.25, 0.25, 0.9] as EfekSuara),
  ["kertas", 9.95, 0.4], ["langkah", 11.95, 0.36, 0.9],
  ...Array.from({ length: 12 }, (_, i) => ["kertas", 13.75 + 2.2 * (i / 12) ** 0.85, 0.2, 0.9 + i * 0.05] as EfekSuara),
  ["sedot", 16.25, 0.2], ...Array.from({ length: 10 }, (_, i) => ["ketuk", 18.6 + i * 0.12, 0.1, 1.3] as EfekSuara), ["cap", 19.85, 0.25],
  ...PIUTANG.map((_, i) => ["langkah", 20.4 + i * 0.3, 0.22, 1 + i * 0.1] as EfekSuara),
  ["jatuh", 23.15, 0.65, 0.8], ["jatuh", 23.35, 0.5, 1], ["jatuh", 23.6, 0.35, 1.2],
  ...JATUH.map((l) => ["kertas", l.pada + 0.4, 0.26, 1.1] as EfekSuara),
  ["langkah", 24.6, 0.28], ["langkah", 25.9, 0.3, 1.2], ["sedot", 27.35, 0.14],
  ...Array.from({ length: 8 }, (_, i) => ["ketuk", 28.6 + i * 0.09, 0.1, 1.3] as EfekSuara), ["langkah", 29.8, 0.34, 1.3],
  ["kertas", 32.2, 0.32], ["langkah", 33.25, 0.2, 0.8],
];

export const SiapaYangBelumBayar: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  return (
    <Latar varian="navy">
      <Panggung t={t} />
      {t > 13.5 && t < 16.8 ? <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 660, opacity: maju01(t, 13.6, 0.3) * (1 - maju01(t, 16.3, 0.3)), background: `linear-gradient(${warna.navy} 78%, rgba(39,34,143,0))` }} /> : null}
      <Judul t={t} dari={-1} sampai={2.4} baris={["Total piutang", "toko Anda berapa?"]} stabilo="berapa?" ukuran={92} />
      <Judul t={t} dari={2.6} sampai={9.25} baris={["Dikirim dulu,", "bayarnya menyusul"]} stabilo="menyusul" ukuran={90} />
      <Judul t={t} dari={9.45} sampai={13.5} baris={["Sebulan kemudian,", "pemilik bertanya"]} ukuran={92} />
      <Judul t={t} dari={13.7} sampai={16.1} baris={["Dicari satu-satu", "di chat"]} stabilo="satu-satu" ukuran={98} />
      <Judul t={t} dari={16.6} sampai={22.35} baris={["Laporan Piutang,", "langsung kelihatan"]} stabilo="langsung" ukuran={88} />
      <Judul t={t} dari={22.6} sampai={27.2} baris={["Piutangnya", "dipisah dua"]} stabilo="dua" ukuran={104} />
      <Judul t={t} dari={27.45} sampai={32.0} baris={["Paling lama,", "paling atas"]} stabilo="atas" ukuran={104} />
      <Judul t={t} dari={32.2} sampai={35.6} baris={["Tahu siapa yang", "ditagih dulu"]} stabilo="dulu" ukuran={98} />
      <Judul t={t} dari={35.85} sampai={A.akhir + 1} baris={["Mau tahu total", "piutang Anda?"]} stabilo="total" ukuran={100} />
      <BarisAjakan t={t} pada={37.95} />
      <Audio src={staticFile("suara/konten/R08-siapa-yang-belum-bayar-narasi-laras.mp3")} />
      <DaftarEfek daftar={EFEK} />
      <SisipOutro setelah={DURASI_ISI} />
    </Latar>
  );
};
