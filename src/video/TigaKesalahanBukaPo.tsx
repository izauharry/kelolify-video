/**
 * R23 · Tiga kesalahan saat buka PO — naskah: `naskah/R23-tiga-kesalahan-buka-po.md`. Episode 23 serial "Sehari Jadi Admin PO".
 * Satu jam `t` (detik) mengikuti kata di narasi jadi. Kejutannya: PO = menara balok. Tiap kesalahan mencabut satu balok sampai
 * runtuh, lalu adegannya berputar mundur dan tiap balok mengunci lagi di tempatnya.
 */
import { memo } from "react";
import { AbsoluteFill, Audio, random, staticFile, useCurrentFrame } from "remotion";
import { detik, FPS, gayaBadan, gayaJudul, gayaSemiPadat, tintaPudar, warna } from "../brand";
import { durasiDenganOutro, Kertas, Latar, LayarHP, SisipOutro } from "../komponen";
import { bahan, Benda, Cap, Kalender, lintasan, maju01, MesinJahit, type Pose, taruh, TitikKlik, type WarnaKain } from "../komponen/analogi";
import { Centang, Gamis, MERAH, Plakat } from "./reels/benda";
import { BarisAjakan, cepat, ChatBesar, DaftarEfek, type EfekSuara, halus, Judul, KepalaToko, lurus, Meja, SariPanggung, sentakan, TombolHP } from "./reels/bersama";

/** Awal adegan dari waktu kata `R23-tiga-kesalahan-buka-po-narasi-laras.mp3` (44,43 dtk). */
const A = { akhir: 44.9 } as const;
const DURASI_ISI = detik(A.akhir);
export const DURASI_TIGA_KESALAHAN = durasiDenganOutro(DURASI_ISI);

// ───────────────────────── Data: satu hitungan untuk semua adegan ─────────────────────────

const REKAP: readonly { warnaKain: WarnaKain; nama: string; pcs: number }[] = [
  { warnaKain: "dusty", nama: "Dusty, M", pcs: 14 },
  { warnaKain: "dusty", nama: "Dusty, L", pcs: 9 },
  { warnaKain: "sage", nama: "Sage, M", pcs: 12 },
  { warnaKain: "sage", nama: "Sage, L", pcs: 7 },
];
const TOTAL = REKAP.reduce((j, r) => j + r.pcs, 0);
const PEMESAN = ["Aisyah", "Nia", "Sekar"] as const;

// ───────────────────────── Menara balok 600 × 700: tujuh lapis, tiga balok bernama ─────────────────────────

const TB = 100; // tinggi balok
const LM = 600;
type Balok = { x: number; w: number; lapis: number; nama?: string; ke?: number };
const LAPIS = 7;
const BALOK: readonly Balok[] = [
  { lapis: 0, x: 0, w: 250 }, { lapis: 0, x: 254, w: 346 },
  { lapis: 1, x: 0, w: 346, nama: "Rekap", ke: 2 }, { lapis: 1, x: 350, w: 250 },
  { lapis: 2, x: 0, w: LM },
  { lapis: 3, x: 0, w: 250 }, { lapis: 3, x: 254, w: 346, nama: "DP", ke: 1 },
  { lapis: 4, x: 0, w: LM },
  { lapis: 5, x: 0, w: 346, nama: "Tanggal tutup", ke: 0 }, { lapis: 5, x: 350, w: 250 },
  { lapis: 6, x: 0, w: LM, nama: "PO" },
];
/** Detik balok bernama dicabut, dan detik ia mengunci lagi. */
const CABUT = [3.85, 10.25, 16.25] as const;
const KUNCI = [24.15, 29.75, 36.95] as const;
const RUNTUH = { mulai: 19.4, lama: 1.25, balik: 21.0, lamaBalik: 1.15 } as const;
/** Sampai mana runtuhnya (0 tegak, 1 tergeletak). Diputar mundur sesudah `balik`. */
const runtuh = (t: number) => (t < RUNTUH.balik ? maju01(t, RUNTUH.mulai, RUNTUH.lama, lurus) : 1 - maju01(t, RUNTUH.balik, RUNTUH.lamaBalik, halus));

const BalokKayu = memo<{ b: Balok }>(({ b }) => {
  const kepala = b.nama === "PO";
  const isi = kepala ? warna.navyTerang : b.nama ? warna.stabilo : b.lapis % 2 ? bahan.kardusTerang : bahan.kardus;
  return (
    <div style={{ position: "relative", width: b.w, height: TB - 4, borderRadius: 10, backgroundColor: isi, boxShadow: `inset 0 -14px 0 ${b.nama ? "rgba(20,18,60,0.16)" : "rgba(94,65,31,0.28)"}, inset 0 6px 0 rgba(255,255,255,0.28), 0 10px 16px -8px rgba(8,6,40,0.6)`, display: "flex", alignItems: "center", justifyContent: "center", gap: 16, overflow: "hidden" }}>
      {b.nama ? (
        <span style={{ ...gayaJudul, fontSize: kepala ? 66 : b.nama.length > 8 ? 46 : 58, lineHeight: 1, marginTop: -8, whiteSpace: "nowrap", color: kepala ? warna.kertas : warna.tinta }}>{b.nama}</span>
      ) : (
        <svg width={b.w} height={TB} viewBox={`0 0 ${b.w} ${TB}`} style={{ position: "absolute", inset: 0 }} aria-hidden><path d={`M18 34 Q${b.w / 2} 22 ${b.w - 18} 36 M30 58 Q${b.w / 2} 68 ${b.w - 40} 54`} fill="none" stroke="rgba(94,65,31,0.35)" strokeWidth="4" strokeLinecap="round" /></svg>
      )}
    </div>
  );
});
BalokKayu.displayName = "BalokKayu";

/** Letak balok ke-`i` saat runtuh sejauh `u`: terlempar, jatuh, lalu diam di meja. */
const jatuh = (i: number, b: Balok, u: number): Pose => {
  const x0 = b.x;
  const y0 = (LAPIS - 1 - b.lapis) * TB;
  if (u <= 0) return { x: x0, y: y0 };
  const s = u * RUNTUH.lama;
  const lantai = LAPIS * TB - TB - (i % 3) * 78 - (i % 2) * 30;
  const vx = (random(`vx${i}`) - 0.38) * 330 + b.lapis * 34;
  const vy = -260 - b.lapis * 40;
  const tJatuh = (-vy + Math.sqrt(vy * vy + 2 * 2600 * Math.max(0, lantai - y0))) / 2600;
  const k = Math.min(s, tJatuh);
  const arah = random(`r${i}`) > 0.5 ? 1 : -1;
  const akhir = arah * (8 + random(`a${i}`) * 20) + (b.w === 250 && i % 2 ? 90 * arah : 0);
  return { x: x0 + vx * k, y: y0 + vy * k + 1300 * k * k, r: akhir * (k / tJatuh) };
};

const Menara: React.FC<{ t: number }> = ({ t }) => {
  const u = runtuh(t);
  const lepas = CABUT.map((d, i) => maju01(t, d, 0.55, cepat) * (t < KUNCI[i] - 0.5 ? 1 : 0));
  // makin banyak balok yang hilang, makin miring dan goyang
  const hilang = CABUT.reduce((j, d, i) => j + (t > d + 0.3 && t < KUNCI[i] ? 1 : 0), 0);
  const goyangCabut = CABUT.reduce((j, d) => j + (t > d + 0.3 && t < d + 2 ? Math.sin((t - d) * 9) * 2.4 * Math.exp(-(t - d) * 1.6) : 0), 0);
  const miring = u > 0 ? 0 : t < CABUT[0] + 0.3 ? 1.2 : [0, -1.6, 2.4, -3.6][hilang];
  const goyang = u > 0 ? 0 : miring + goyangCabut + Math.sin(t * 2.4) * (t < 2.6 ? 1.4 : [0, 0.5, 0.8, 1.3][hilang]) + (t > RUNTUH.mulai - 1.2 && t < RUNTUH.mulai ? -(t - RUNTUH.mulai + 1.2) * 4 : 0);
  return (
    <div style={{ position: "absolute", inset: 0, transform: `rotate(${goyang}deg)`, transformOrigin: "50% 100%" }}>
      {BALOK.map((b, i) => {
        const ke = b.ke;
        const p = jatuh(i, b, u);
        if (ke !== undefined) {
          const kembali = KUNCI[ke];
          if (lepas[ke] >= 1) return null;
          if (t > CABUT[ke] && t < kembali) {
            const arah = b.x ? 1 : -1;
            return t < CABUT[ke] + 0.6 ? <Benda key={i} z={3} p={{ ...p, x: p.x + arah * 1100 * lepas[ke], r: arah * 8 * lepas[ke] }} w={b.w} h={TB}><BalokKayu b={b} /></Benda> : null;
          }
          const kilau = maju01(t, kembali, 0.1) * (1 - maju01(t, kembali + 0.25, 0.4));
          return <Benda key={i} z={3} p={{ ...p, s: 1 + 0.08 * kilau }} w={b.w} h={TB}><BalokKayu b={b} />{t > kembali ? <div style={{ position: "absolute", right: -26, top: -26, transform: `scale(${taruh(t, kembali + 0.05, 0.3)})` }}><Centang s={66} /></div> : null}</Benda>;
        }
        return <Benda key={i} p={p} w={b.w} h={TB}><BalokKayu b={b} /></Benda>;
      })}
    </div>
  );
};

/** Letak menara di panggung sepanjang video: besar di tengah, mengecil di kiri saat HP masuk, lalu kembali. */
const poseMenara = (t: number) => lintasan(t, [
  [0, { x: 60, y: 660 }], [2.55, { x: 60, y: 660 }], [3.0, { x: 210, y: 660 }], [22.3, { x: 210, y: 660 }], [22.85, { x: 68, y: 760, s: 0.66 }], [39.45, { x: 68, y: 760, s: 0.66 }], [40.0, { x: 80, y: 700, s: 0.94 }],
]);
/** Balok bernama yang terbang dari HP kembali ke menara (menara di kiri, skala 0,66). */
const BalokPulang: React.FC<{ t: number; ke: number; dari: { x: number; y: number } }> = ({ t, ke, dari }) => {
  const b = BALOK.find((q) => q.ke === ke)!;
  const tiba = KUNCI[ke];
  if (t < tiba - 0.55 || t >= tiba) return null;
  const s = 0.66;
  const tx = 68 + s * b.x;
  const ty = 760 + s * (LAPIS - 1 - b.lapis) * TB;
  const p = lintasan(t, [[tiba - 0.55, { ...dari, s: 0.3 }], [tiba - 0.35, { x: dari.x - 60, y: dari.y - 60, s: 0.8 }], [tiba, { x: tx, y: ty, s }, 60]]);
  return <Benda z={20} p={p} w={b.w} h={TB} asal="0 0"><BalokKayu b={b} /></Benda>;
};

// ───────────────────────── Hook ─────────────────────────

const Hook: React.FC<{ t: number }> = ({ t }) =>
  t > 3 ? null : <SariPanggung t={t} p={{ x: 640 + 600 * maju01(t, 2.45, 0.4, cepat), y: 690, s: 1.35 }} raut={t < 0.9 ? "biasa" : "kaget"} lirik={-1} lirikY={-0.4} miring={-4} />;

// ───────────────────────── Selingan: pesanan menumpuk di mesin yang diam ─────────────────────────

const PESANAN = Array.from({ length: 15 }, (_, i) => 5.55 + i * 0.19);
const Menumpuk: React.FC<{ t: number }> = ({ t }) => {
  if (t < 5.4 || t > 9.4) return null;
  const m = maju01(t, 5.4, 0.4);
  const pergi = maju01(t, 8.8, 0.4, cepat);
  return (
    <div style={{ position: "absolute", inset: 0, transform: `translateX(${1200 * (1 - m) - 1200 * pergi}px)` }}>
      <Benda p={{ x: 60, y: 740, s: 1.42 }} w={460} h={380} asal="0 0"><MesinJahit putar={0} jarum={0} geserKain={0} warnaKain="dusty" /></Benda>
      {PESANAN.map((d, i) => {
        const x = [640, 700, 610, 730][i % 4];
        const p = lintasan(t, [[d, { x: 1150, y: 300, r: 40 }], [d + 0.36, { x, y: 1130 - i * 44, r: (random(`p${i}`) - 0.5) * 18 }, 40]]);
        return t > d ? <Benda key={d} z={3} p={p} w={250} h={150}><Kertas style={{ width: 250, height: 150, boxSizing: "border-box", padding: "18px 22px" }}><div style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 40, lineHeight: 1.1 }}>Pesanan</div><div style={{ ...gayaJudul, fontSize: 48, lineHeight: 1.3, color: warna.navy }}>#{i + 31}</div></Kertas></Benda> : null;
      })}
      <Benda z={5} p={{ x: 120, y: 1330, s: taruh(t, 7.3, 0.35) }} w={530} h={120}><Plakat w={530} h={120} ukuran={56} merah>Belum mulai jahit</Plakat></Benda>
      <Benda z={4} p={{ x: 70, y: 540, s: taruh(t, 5.7, 0.35), r: Math.sin(t * 3) * 3 }} w={190} h={210}><Kalender kepala="TUTUP" kini={{ hari: "?" }} /></Benda>
    </div>
  );
};

// ───────────────────────── Selingan: barang jadi, pemesannya pergi ─────────────────────────

const Batal: React.FC<{ t: number }> = ({ t }) => {
  if (t < 11.9 || t > 15.4) return null;
  const pergi = maju01(t, 14.85, 0.4, cepat);
  const terbang = maju01(t, 13.95, 0.8, cepat);
  return (
    <div style={{ position: "absolute", inset: 0, transform: `translateX(${1200 * (1 - maju01(t, 11.9, 0.4)) - 1200 * pergi}px)` }}>
      <div style={{ position: "absolute", left: -300, width: 1700, top: 548, height: 20, borderRadius: 10, backgroundColor: bahan.logam }} />
      <Benda p={{ x: 90, y: 540, s: 1, r: Math.sin(t * 2.2) * 2.4 }} w={560} h={640} asal="50% 0"><Gamis w={560} /></Benda>
      <Benda z={4} p={{ x: 560 + 620 * terbang, y: 860 - 460 * terbang + Math.sin(t * 2.5) * 6, r: 5 + 50 * terbang }} w={400} h={370}>
        <Kertas style={{ width: 400, height: 370, boxSizing: "border-box", padding: "26px 30px" }}>
          <div style={{ ...gayaBadan, fontWeight: 600, fontSize: 38 }}>Pesanan</div>
          <div style={{ ...gayaJudul, fontSize: 64, lineHeight: 1.15, color: warna.navy }}>Gamis Nia</div>
          <div style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 42, marginTop: 14 }}>DP: belum</div>
        </Kertas>
        <div style={{ position: "absolute", left: 80, top: 208 }}><Cap p={maju01(t, 13.6, 0.22)} ukuran={74} miring={-12}>Batal</Cap></div>
      </Benda>
      <Benda z={3} p={{ x: 110, y: 1230, s: taruh(t, 12.5, 0.35) }} w={520} h={120}><Plakat w={520} h={120} ukuran={58}>Sudah dijahit</Plakat></Benda>
    </div>
  );
};

// ───────────────────────── Kesalahan 3: rekap disalin dari chat ─────────────────────────

const CHAT = [["Aisyah: Dusty M 2", 16.75, true], ["Nia: Sage L 1", 17.05, true], ["Sekar: Dusty L 1", 17.35, false], ["Melati: Sage M 3", 17.65, true]] as const;
const DariChat: React.FC<{ t: number }> = ({ t }) => {
  if (t < 16.6 || t > 19.6) return null;
  return (
    <>
      {CHAT.map(([isi, d, tercatat], i) => {
        const p = taruh(t, d, 0.3);
        const lewat = tercatat ? 0 : maju01(t, 18.95, 0.55, cepat);
        const buyar = tercatat ? maju01(t, 19.25, 0.25, cepat) : 0;
        return p > 0 ? (
          <Benda key={isi} z={6} p={{ x: 60 + (i % 2) * 130 + 80 * lewat, y: 640 + i * 158 + 1200 * lewat, s: p * 0.92, r: 24 * lewat, o: 1 - buyar }} w={760} h={140} asal="0 50%">
            <div style={{ position: "relative" }}><ChatBesar pesan={isi} w={760} ukuran={64} />{tercatat && t > d + 0.35 ? <div style={{ position: "absolute", right: 26, top: 26, transform: `scale(${taruh(t, d + 0.35, 0.25)})` }}><Centang s={74} /></div> : null}{!tercatat && t > 18.05 ? <div style={{ ...gayaJudul, position: "absolute", right: 30, top: 8, fontSize: 92, lineHeight: 1, color: MERAH, transform: `scale(${taruh(t, 18.05, 0.3)})` }}>?</div> : null}</div>
          </Benda>
        ) : null;
      })}
    </>
  );
};

// ───────────────────────── Caranya: satu HP, tiga layar ─────────────────────────

const LayarPO: React.FC<{ t: number }> = ({ t }) => {
  const ketik = maju01(t, 23.15, 0.5, lurus);
  const teks = "20 Januari";
  const isi = teks.slice(0, Math.round(teks.length * ketik));
  const tutup = t > 25.95;
  return (
    <>
      <KepalaToko judul="Produk PreOrder" />
      <div style={{ padding: "26px 28px" }}>
        <div style={{ height: 300, borderRadius: 16, backgroundColor: "#D9CEC6", display: "flex", justifyContent: "center", overflow: "hidden", paddingTop: 14 }}><Gamis w={260} /></div>
        <div style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 54, marginTop: 20 }}>Gamis Alya</div>
        <div style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 46, marginTop: 22 }}>Tutup PO <span style={{ color: MERAH }}>*</span></div>
        <div style={{ ...gayaSemiPadat, fontWeight: 700, height: 118, marginTop: 10, borderRadius: 14, boxSizing: "border-box", display: "flex", alignItems: "center", padding: "0 28px", fontSize: 60, backgroundColor: t > 23.7 ? "#FFF3A0" : warna.kertas, border: `5px solid ${t > 22.7 ? warna.navy : warna.mailerTua}`, color: isi ? warna.tinta : tintaPudar(0.45) }}>{isi || "Wajib diisi"}{ketik < 1 && t > 22.8 && Math.floor(t * 4) % 2 ? "|" : ""}</div>
        <TombolHP tinggi={118} aktif={ketik >= 1 && !tutup} style={{ marginTop: 26, fontSize: 52 }}>{tutup ? "PO ditutup" : "Simpan"}</TombolHP>
      </div>
    </>
  );
};
const LayarProduk: React.FC<{ t: number }> = ({ t }) => (
  <>
    <KepalaToko judul="Toko Sari" />
    <div style={{ height: 470, backgroundColor: "#D9CEC6", position: "relative", display: "flex", justifyContent: "center", paddingTop: 24, boxSizing: "border-box", overflow: "hidden" }}><Gamis w={370} /></div>
    <div style={{ padding: "26px 30px" }}>
      <div style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 58, lineHeight: 1.1 }}>Gamis Alya</div>
      <div style={{ ...gayaJudul, fontSize: 68, lineHeight: 1.25, color: warna.navy }}>Rp150.000</div>
      <div style={{ display: "flex", gap: 18, marginTop: 18, alignItems: "center" }}>
        <div style={{ ...gayaJudul, fontSize: 58, lineHeight: 1, padding: "20px 28px", borderRadius: 14, backgroundColor: warna.stabilo, color: warna.tinta, transform: `scale(${taruh(t, 28.3, 0.35)})` }}>DP 50%</div>
      </div>
      <div style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 44, marginTop: 24 }}>Tutup PO 20 Januari</div>
    </div>
  </>
);
const LayarRekap: React.FC<{ t: number }> = ({ t }) => (
  <>
    <KepalaToko judul="Rekap Per Varian" />
    <div style={{ padding: "26px 28px" }}>
      <div style={{ backgroundColor: warna.kertas, borderRadius: 16, padding: "10px 28px" }}>
        {REKAP.map(({ nama, pcs }, i) => <div key={nama} style={{ height: 120, display: "flex", alignItems: "center", justifyContent: "space-between", borderBottom: `4px solid ${warna.mailer}` }}><span style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 52 }}>{nama}</span><span style={{ ...gayaJudul, fontSize: 66, color: warna.navy }}>{Math.round(pcs * maju01(t, 34.95 + i * 0.22, 0.6))}</span></div>)}
        <div style={{ height: 130, display: "flex", alignItems: "center", justifyContent: "space-between" }}><span style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 54 }}>Total</span><span style={{ ...gayaJudul, fontSize: 64, padding: "4px 16px", borderRadius: 10, backgroundColor: t > 36.4 ? warna.stabilo : undefined }}>{REKAP.reduce((j, r, i) => j + Math.round(r.pcs * maju01(t, 34.95 + i * 0.22, 0.6)), 0)} pcs</span></div>
      </div>
      <TombolHP tinggi={120} style={{ marginTop: 26, fontSize: 50, transform: `scale(${1 - 0.06 * maju01(t, 37.5, 0.08) * (1 - maju01(t, 37.62, 0.12))})` }}>Salin & Kirim WA</TombolHP>
    </div>
  </>
);

const GESER = [27.75, 34.3] as const;
const PonselSari: React.FC<{ t: number }> = ({ t }) => {
  if (t < 22.2 || t > 38.4) return null;
  const p = lintasan(t, [[22.35, { x: 480, y: 2000, s: 0.74, r: 5 }], [22.95, { x: 480, y: 560, s: 0.74 }], [37.85, { x: 480, y: 560, s: 0.74 }], [38.3, { x: 480, y: 2050, s: 0.74 }]]);
  const g = GESER.reduce((j, d) => j + maju01(t, d, 0.4, halus), 0);
  return (
    <>
      <Benda z={8} p={p} w={660} h={1360} asal="0 0">
        <LayarHP jam="09.10" latarLayar={warna.mailer}>
          {[LayarPO, LayarProduk, LayarRekap].map((L, i) => (Math.abs(g - i) < 1 ? <div key={i} style={{ position: "absolute", inset: "70px 0 0 0", backgroundColor: warna.mailer, transform: `translateX(${(i - g) * 100}%)` }}><L t={t} /></div> : null))}
        </LayarHP>
      </Benda>
      <Benda z={12} p={{ x: 725, y: 1335 }} w={0} h={0}><TitikKlik t={t} klik={37.55} /></Benda>
    </>
  );
};

/** Kalender yang berganti sampai lewat tanggal tutup, lalu stempelnya mendarat. */
const LewatTanggal: React.FC<{ t: number }> = ({ t }) => {
  if (t < 24.6 || t > 28.1) return null;
  const pergi = maju01(t, 27.55, 0.35, cepat);
  const s1 = maju01(t, 25.0, 0.35, cepat);
  const s2 = maju01(t, 25.5, 0.35, cepat);
  const p = taruh(t, 24.7, 0.35);
  return (
    <>
      <Benda z={10} p={{ x: 64 - 700 * pergi, y: 496, s: p * 0.98 }} w={190} h={210}>
        {t < 25.4 ? <Kalender kepala="JANUARI" kini={{ hari: "19" }} berikut={{ hari: "20" }} sobek={s1} /> : <Kalender kepala="JANUARI" kini={{ hari: "20" }} berikut={{ hari: "21" }} sobek={s2} />}
      </Benda>
      <Benda z={14} p={{ x: 500, y: 850 + 1400 * pergi }} w={450} h={150}><div style={{ width: 450, display: "flex", justifyContent: "center" }}><span style={{ backgroundColor: t > 26.0 ? warna.kertas : undefined, borderRadius: 18, padding: 26, transform: "rotate(-6deg)" }}><Cap p={maju01(t, 25.98, 0.24)} ukuran={62} miring={0}>PO ditutup</Cap></span></div></Benda>
    </>
  );
};

/** Tagihan DP keluar beruntun dari HP. */
const TAGIH = [32.3, 32.62, 32.94] as const;
const TagihanDp: React.FC<{ t: number }> = ({ t }) => {
  if (t < 31.5 || t > 34.7) return null;
  const pergi = maju01(t, 34.1, 0.4, cepat);
  return (
    <>
      {TAGIH.map((d, i) => {
        const p = lintasan(t, [[d, { x: 600, y: 1000, s: 0.3, r: 10 }], [d + 0.42, { x: 70 + i * 56 - 900 * pergi, y: 1010 + i * 150, s: 1, r: [-4, 2, -2][i] }, 90]]);
        return t > d ? (
          <Benda key={d} z={15 + i} p={p} w={470} h={180}>
            <Kertas style={{ width: 470, height: 180, boxSizing: "border-box", padding: "22px 30px", borderLeft: `14px solid ${warna.navyTerang}` }}>
              <div style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 42, lineHeight: 1.1 }}>Tagihan DP</div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginTop: 12 }}><span style={{ ...gayaBadan, fontWeight: 600, fontSize: 44 }}>{PEMESAN[i]}</span><span style={{ ...gayaJudul, fontSize: 50, color: warna.navy }}>Rp75.000</span></div>
            </Kertas>
          </Benda>
        ) : null;
      })}
    </>
  );
};

/** Lembar rekap meluncur ke konveksi, mesinnya mulai jalan. */
const KeKonveksi: React.FC<{ t: number }> = ({ t }) => {
  if (t < 37.5 || t > 40.2) return null;
  const m = maju01(t, 38.05, 0.45);
  const pergi = maju01(t, 39.6, 0.4, cepat);
  const jalan = t > 38.85;
  const p = lintasan(t, [[37.6, { x: 610, y: 850, s: 0.35, r: 0 }], [38.1, { x: 540, y: 600, s: 1, r: 6 }, 60], [38.5, { x: 540, y: 600, s: 1, r: 6 }], [38.9, { x: 560, y: 690, s: 0.95, r: -3 }]]);
  return (
    <div style={{ position: "absolute", inset: 0, zIndex: 16, transform: `translateX(${1200 * pergi}px)` }}>
      <Benda p={{ x: 500 + 700 * (1 - m) + (jalan ? Math.sin(t * 80) * 2.5 : 0), y: 965, s: 1 }} w={460} h={380}><MesinJahit putar={jalan ? (t - 38.85) * 620 : 0} jarum={jalan ? (Math.sin(t * 42) + 1) / 2 : 0} geserKain={jalan ? (t - 38.85) * 220 : 0} warnaKain="dusty" /></Benda>
      <Benda z={2} p={p} w={400} h={250}><Kertas style={{ width: 400, height: 250, boxSizing: "border-box", padding: "26px 30px" }}><div style={{ ...gayaJudul, fontSize: 52 }}>Rekap PO</div><div style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 42, marginTop: 10 }}>Gamis Alya</div><div style={{ ...gayaJudul, fontSize: 60, lineHeight: 1.2, color: warna.navy }}>{TOTAL} pcs</div></Kertas></Benda>
    </div>
  );
};

// ───────────────────────── Ajakan ─────────────────────────

const Beres: React.FC<{ t: number }> = ({ t }) => {
  if (t < 39.6) return null;
  const tepuk = Math.max(0, Math.sin((t - 41.4) * 7)) * (t > 41.4 && t < 42.8 ? 1 : 0);
  return <SariPanggung t={t} p={{ x: 640 + 600 * (1 - maju01(t, 39.95, 0.45)), y: 690 - tepuk * 14, s: 1.35 }} raut="senang" lirik={t < 42.4 ? -1 : 0} />;
};

const Panggung: React.FC<{ t: number }> = ({ t }) => {
  const mundur = maju01(t, 42.6, 1.6, halus);
  const selingan = (t > 5.4 && t < 9.2) || (t > 11.9 && t < 15.25);
  const sela = selingan ? (t < 10 ? maju01(t, 5.4, 0.4) - maju01(t, 8.8, 0.4, cepat) : maju01(t, 11.9, 0.4) - maju01(t, 14.85, 0.4, cepat)) : 0;
  const getar = CABUT.reduce((j, d) => j + sentakan(t, d + 0.35, 7), 0) + KUNCI.reduce((j, d) => j + sentakan(t, d, 10), 0) + sentakan(t, 19.95, 22) + sentakan(t, 20.25, 14) + sentakan(t, 25.98 + 0.2, 8);
  return (
    <AbsoluteFill style={{ transform: `translateY(${getar}px) scale(${1 - 0.05 * mundur})`, transformOrigin: "510px 1180px" }}>
      <Hook t={t} />
      <Beres t={t} />
      <div style={{ position: "absolute", inset: 0, transform: "translateY(130px)" }}><Meja /></div>
      <div style={{ position: "absolute", inset: 0, transform: `translateX(${(t < 7.4 || (t > 11 && t < 13.4) ? -1200 : 1200) * sela}px)` }}>
        {t > 15.5 && t < 21.2 ? <Rel t={t} /> : null}
        <Benda z={4} p={poseMenara(t)} w={LM} h={LAPIS * TB} asal="0 0"><Menara t={t} /></Benda>
      </div>
      <Menumpuk t={t} />
      <Batal t={t} />
      <DariChat t={t} />
      <PonselSari t={t} />
      <LewatTanggal t={t} />
      <TagihanDp t={t} />
      <KeKonveksi t={t} />
      <BalokPulang t={t} ke={0} dari={{ x: 560, y: 1150 }} />
      <BalokPulang t={t} ke={1} dari={{ x: 560, y: 1180 }} />
      <BalokPulang t={t} ke={2} dari={{ x: 560, y: 1130 }} />
    </AbsoluteFill>
  );
};
/** Gantungan di belakang menara yang runtuh: satu tempat kosong. */
const Rel: React.FC<{ t: number }> = ({ t }) => {
  const turun = maju01(t, 19.3, 0.35);
  if (turun <= 0) return null;
  return (
    <div style={{ position: "absolute", inset: 0, transform: `translateY(${-700 * (1 - turun)}px)` }}>
      <div style={{ position: "absolute", left: -20, width: 1120, top: 540, height: 18, backgroundColor: bahan.logam }} />
      {[0, 1, 2, 3].map((i) => <Benda key={i} p={{ x: 70 + i * 225, y: 532, r: Math.sin(t * 3 + i) * 3 }} w={210} h={238} asal="50% 0"><Gamis w={210} warnaKain={i % 2 ? "sage" : "dusty"} baju={i !== 2} />{i === 2 ? <div style={{ ...gayaJudul, position: "absolute", left: 60, top: 80, width: 90, textAlign: "center", fontSize: 110, lineHeight: 1, color: warna.stabilo, transform: `scale(${taruh(t, 19.75, 0.3)})` }}>?</div> : null}</Benda>)}
    </div>
  );
};

const EFEK: EfekSuara[] = [
  ["ketuk", 0.1, 0.3, 0.8], ["ketuk", 0.9, 0.24, 0.9], ["ketuk", 1.7, 0.24, 0.8], ["sedot", 2.5, 0.16],
  ...CABUT.flatMap((d) => [["sedot", d, 0.4, 0.8], ["ketuk", d + 0.4, 0.42, 0.7]] as EfekSuara[]),
  ...PESANAN.map((d, i) => ["kertas", d + 0.2, 0.24, 0.9 + (i % 4) * 0.07] as EfekSuara), ["salah", 7.35, 0.24], ["sedot", 8.85, 0.16],
  ["sedot", 11.95, 0.16], ["cap", 12.55, 0.32], ["cap", 13.75, 0.52], ["sedot", 14.0, 0.3, 1.2],
  ...CHAT.map(([, d], i) => ["bip", d, 0.22, 1 + i * 0.05] as EfekSuara), ["salah", 18.05, 0.28], ["sedot", 18.95, 0.26],
  ["jatuh", 19.75, 0.6, 0.8], ...[0, 1, 2, 3, 4, 5].map((i) => ["ketuk", 19.8 + i * 0.09, 0.46, 0.65 + i * 0.05] as EfekSuara), ["jatuh", 20.15, 0.6, 0.65],
  ["sedot", 21.0, 0.44, 0.7], ...[0, 1, 2, 3, 4].map((i) => ["ketuk", 21.5 + i * 0.11, 0.34, 0.85 + i * 0.1] as EfekSuara), ["sedot", 22.4, 0.16],
  ...Array.from({ length: 6 }, (_, i) => ["ketuk", 23.17 + i * 0.08, 0.2, 1.4] as EfekSuara), ...KUNCI.map((d, i) => ["cap", d, 0.6, 1 + i * 0.1] as EfekSuara), ...KUNCI.map((d, i) => ["bip", d + 0.08, 0.26, 1 + i * 0.12] as EfekSuara),
  ["kertas", 25.0, 0.34], ["kertas", 25.5, 0.34, 1.1], ["cap", 26.18, 0.55], ["sedot", 27.75, 0.16], ["ketuk", 28.35, 0.36, 1.1],
  ...TAGIH.map((d, i) => ["kertas", d + 0.15, 0.42, 0.95 + i * 0.08] as EfekSuara), ["sedot", 34.25, 0.16], ...[0, 1, 2, 3].map((i) => ["ketuk", 35.0 + i * 0.22, 0.24, 1.2 + i * 0.07] as EfekSuara),
  ["ketuk", 37.55, 0.4, 1.2], ["kertas", 37.7, 0.36], ...Array.from({ length: 8 }, (_, i) => ["ketuk", 38.9 + i * 0.1, 0.2, 1.6] as EfekSuara), ["sedot", 39.6, 0.16], ["langkah", 40.1, 0.24], ["ketuk", 41.65, 0.36, 0.8], ["ketuk", 42.5, 0.36, 0.8],
];

export const TigaKesalahanBukaPo: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  return (
    <Latar varian="navy">
      <Panggung t={t} />
      <Judul t={t} dari={-1} sampai={2.5} baris={["Tiga kesalahan", "saat buka PO"]} stabilo="kesalahan" ukuran={112} />
      <Judul t={t} dari={3.05} sampai={8.8} baris={["1. Tanggal tutup", "tidak jelas"]} ukuran={104} />
      <Judul t={t} dari={9.4} sampai={14.85} baris={["2. DP dibahas", "belakangan"]} ukuran={108} />
      <Judul t={t} dari={15.35} sampai={19.2} baris={["3. Rekap disalin", "dari chat"]} ukuran={104} />
      <Judul t={t} dari={19.35} sampai={20.95} baris={["Kurang", "satu baju"]} ukuran={112} />
      <Judul t={t} dari={21.1} sampai={24.6} baris={["Tanggal Tutup PO", "wajib diisi"]} ukuran={98} />
      <Judul t={t} dari={24.75} sampai={27.7} baris={["Lewat tanggal,", "PO ditutup otomatis"]} stabilo="otomatis" ukuran={90} />
      <Judul t={t} dari={28.0} sampai={31.4} baris={["DP tertulis di", "halaman produk"]} ukuran={104} />
      <Judul t={t} dari={31.55} sampai={34.3} baris={["Tagihan DP", "langsung dibuat"]} ukuran={104} />
      <Judul t={t} dari={34.65} sampai={37.35} baris={["Rekapnya", "sudah dihitung"]} ukuran={106} />
      <Judul t={t} dari={37.5} sampai={39.55} baris={["Tinggal kirim", "ke konveksi"]} ukuran={106} />
      <Judul t={t} dari={39.8} sampai={A.akhir + 1} baris={["Mana yang pernah", "Anda alami?"]} stabilo="alami?" ukuran={100} />
      <BarisAjakan t={t} pada={42.4} />
      <Audio src={staticFile("suara/konten/R23-tiga-kesalahan-buka-po-narasi-laras.mp3")} />
      <DaftarEfek daftar={EFEK} />
      <SisipOutro setelah={DURASI_ISI} />
    </Latar>
  );
};
