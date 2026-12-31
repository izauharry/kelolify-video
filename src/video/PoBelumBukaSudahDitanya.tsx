/**
 * R28 · PO belum buka, sudah ditanya terus? — naskah: `naskah/R28-po-belum-buka-sudah-ditanya.md`. Episode 28 serial
 * "Sehari Jadi Admin PO". Satu jam `t` (detik) mengikuti kata di narasi jadi. Kejutannya: hitung mundur habis, pintu
 * gulung toko terbuka sendiri, dan semua reseller masuk bersamaan.
 */
import { memo } from "react";
import { AbsoluteFill, Audio, staticFile, useCurrentFrame } from "remotion";
import { detik, FPS, gayaJudul, gayaSemiPadat, tintaPudar, warna } from "../brand";
import { durasiDenganOutro, Latar, LayarHP, SisipOutro } from "../komponen";
import { Benda, CangkirTeh, Kalender, lintasan, maju01, Orang, taruh, TitikKlik, type WarnaKain } from "../komponen/analogi";
import { Gamis } from "./reels/benda";
import { BarisAjakan, cepat, ChatBesar, DaftarEfek, type EfekSuara, halus, Judul, KepalaToko, rp, SariPanggung, sentakan, TombolHP } from "./reels/bersama";

/** Akhir isi: narasi `R28-po-belum-buka-sudah-ditanya-narasi-laras.mp3` selesai di 39,4 dtk. */
const A = { akhir: 39.9 } as const;
const DURASI_ISI = detik(A.akhir);
export const DURASI_PO_BELUM_BUKA = durasiDenganOutro(DURASI_ISI);

// ───────────────────────── Data (fiktif), sama di semua adegan ─────────────────────────

const RESELLER: readonly { nama: string; kain: WarnaKain; baju: WarnaKain; pcs: number }[] = [
  { nama: "Butik Aisyah", kain: "olive", baju: "krem", pcs: 2 },
  { nama: "Gamis Nia", kain: "mocca", baju: "sage", pcs: 3 },
  { nama: "Rumah Sekar", kain: "sage", baju: "dusty", pcs: 1 },
  { nama: "Hijab Rara", kain: "krem", baju: "mocca", pcs: 4 },
  { nama: "Galeri Dina", kain: "navy", baju: "krem", pcs: 2 },
  { nama: "Butik Laila", kain: "maroon", baju: "sage", pcs: 3 },
];
const HARGA = 185000;
const BUKA = 30.94; // "terbuka"
const duaAngka = (n: number) => String(Math.max(0, n)).padStart(2, "0");

// ───────────────────────── Toko: atap, papan nama, pintu gulung ─────────────────────────

const PINTU = { x: 90, y: 170, w: 720, h: 640 } as const;
/** Bangunan 900 × 810. `buka` 0..1 = pintunya menggulung naik; `papan` = papan hitung mundur di atas pintu. */
const Toko: React.FC<{ buka: number; papan?: string; pPapan?: number; tempel?: React.ReactNode; dalam?: React.ReactNode }> = ({ buka, papan, pPapan = 0, tempel, dalam }) => (
  <div style={{ position: "relative", width: 900, height: 810 }}>
    <div style={{ position: "absolute", inset: "60px 30px 0", backgroundColor: "#3A34A8" }} />
    <div style={{ position: "absolute", left: PINTU.x, top: PINTU.y, width: PINTU.w, height: PINTU.h, overflow: "hidden", backgroundColor: "#FFF3D2" }}>
      <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 150, backgroundColor: "#EBD5A6" }} />
      <div style={{ position: "absolute", left: 20, right: 20, top: 118, height: 14, borderRadius: 7, backgroundColor: "#8B8FA3" }} />
      {(["dusty", "olive", "mocca", "sage", "navy"] as const).map((k, i) => <div key={k} style={{ position: "absolute", left: 24 + i * 136, top: 88 }}><Gamis w={150} warnaKain={k} /></div>)}
      {dalam}
      <div style={{ position: "absolute", inset: 0, transform: `translateY(${-(PINTU.h + 30) * buka}px)` }}>
        <div style={{ position: "absolute", inset: 0, background: `repeating-linear-gradient(180deg, ${warna.mailer} 0 34px, ${warna.mailerTua} 34px 40px)` }} />
        <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 34, backgroundColor: "#8B8FA3" }} />
        <div style={{ position: "absolute", left: 320, bottom: 8, width: 80, height: 16, borderRadius: 8, backgroundColor: warna.tinta }} />
        {tempel}
      </div>
    </div>
    <div style={{ position: "absolute", left: PINTU.x - 16, top: PINTU.y - 22, width: PINTU.w + 32, height: 40, borderRadius: 8, backgroundColor: "#8B8FA3" }} />
    {/* atap bergaris dan papan nama */}
    <div style={{ position: "absolute", left: 0, top: 84, width: 900, height: 70, display: "flex" }}>
      {Array.from({ length: 12 }, (_, i) => <div key={i} style={{ width: 75, height: i % 2 ? 62 : 70, borderRadius: "0 0 36px 36px", backgroundColor: i % 2 ? warna.navyTerang : warna.kertas }} />)}
    </div>
    <div style={{ ...gayaJudul, position: "absolute", left: 200, top: 0, width: 500, height: 100, borderRadius: 14, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 58, color: warna.navy, backgroundColor: warna.kertas, boxShadow: "0 12px 24px -10px rgba(8,6,40,0.7)" }}>Toko Sari</div>
    {papan && pPapan > 0 ? (
      <div style={{ position: "absolute", left: 150, top: 176, width: 600, height: 196, borderRadius: 18, boxSizing: "border-box", border: `8px solid ${warna.tinta}`, backgroundColor: warna.navyGelap, transform: `scale(${pPapan})`, boxShadow: "0 24px 40px -14px rgba(8,6,40,0.9)", textAlign: "center" }}>
        <div style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 38, color: warna.kertas, marginTop: 14 }}>{buka > 0 ? "PO dibuka" : "PO dibuka dalam"}</div>
        <div style={{ ...gayaJudul, fontSize: 88, lineHeight: 1.1, whiteSpace: "nowrap", color: warna.stabilo, fontVariantNumeric: "tabular-nums" }}>{papan}</div>
      </div>
    ) : null}
  </div>
);

/** Poster 300 × 400 di pintu; label Coming Soon dan jadwalnya menempel belakangan. */
const Poster: React.FC<{ jadwal: number; soon?: number }> = ({ jadwal, soon = 0 }) => (
  <div style={{ position: "relative", width: 300, height: 410, boxSizing: "border-box", padding: 16, borderRadius: 6, backgroundColor: warna.kertas, boxShadow: "0 18px 30px -12px rgba(8,6,40,0.7)", textAlign: "center" }}>
    <div style={{ height: 236, borderRadius: 6, backgroundColor: "#E9E1DA", display: "flex", alignItems: "center", justifyContent: "center" }}><Gamis w={196} /></div>
    <div style={{ ...gayaJudul, fontSize: 40, lineHeight: 1.1, marginTop: 14, whiteSpace: "nowrap", color: warna.navy }}>Gamis Hanum</div>
    <div style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 34, marginTop: 10, padding: "8px 0 10px", borderRadius: 8, whiteSpace: "nowrap", color: warna.kertas, backgroundColor: warna.navy, transform: `scale(${jadwal})` }}>Sabtu, 10.00</div>
    {soon > 0 ? <div style={{ ...gayaJudul, position: "absolute", left: -26, top: 100, width: 352, padding: "14px 0 18px", fontSize: 50, whiteSpace: "nowrap", color: warna.tinta, backgroundColor: warna.stabilo, borderRadius: 8, opacity: Math.min(1, soon * 2), transform: `rotate(-7deg) scale(${1.9 - 0.9 * soon})`, boxShadow: "0 14px 24px -10px rgba(8,6,40,0.7)" }}>Coming Soon</div> : null}
  </div>
);

const TOKO = { x: 60, y: 520 } as const;
/** Etalase di depan Sari: tempat kertas titipan. */
const Etalase: React.FC<{ y?: number }> = ({ y = 1370 }) => (
  <div style={{ position: "absolute", left: -200, width: 1500, top: y, height: 800, backgroundColor: "#120E4A", borderTop: `14px solid ${warna.navyTerang}` }}><div style={{ height: 34, backgroundColor: "#1D1870" }} /></div>
);

/** Reseller dari depan, badannya menerus ke bawah layar. */
const Pembeli: React.FC<{ i: number; hp?: boolean; badan?: number }> = ({ i, hp, badan = 500 }) => (
  <div style={{ position: "relative", width: 220, height: 250 }}>
    {badan < 500 ? <><div style={{ position: "absolute", left: -10, top: 244 + badan, width: 240, height: 26, borderRadius: "50%", backgroundColor: "rgba(8,6,40,0.4)" }} />{[52, 118].map((x) => <div key={x} style={{ position: "absolute", left: x, top: 238 + badan, width: 54, height: 28, borderRadius: "26px 26px 8px 8px", backgroundColor: warna.tinta }} />)}</> : null}
    <Orang warnaKain={RESELLER[i].kain} baju={RESELLER[i].baju} badan={badan} />
    {hp ? <div style={{ position: "absolute", left: 78, top: 196, width: 64, height: 110, borderRadius: 12, backgroundColor: warna.tinta, border: `5px solid ${warna.mailerTua}`, boxSizing: "border-box" }}><div style={{ margin: 5, height: 80, borderRadius: 4, backgroundColor: warna.navyTerang }} /></div> : null}
  </div>
);

const Lantai: React.FC = () => <div style={{ position: "absolute", left: -300, width: 1700, top: TOKO.y + 806, height: 900, backgroundColor: "#15115A" }} />;

// ───────────────────────── Hook: pintunya masih tutup, orangnya sudah datang ─────────────────────────

const TANYA = ["PO-nya kapan?", "Sudah buka?", "Kak, buka dong"] as const;
const Hook: React.FC<{ t: number }> = ({ t }) => {
  if (t > 3.5) return null;
  const pergi = maju01(t, 2.85, 0.45, cepat);
  return (
    <>
      {[0, 1, 2].map((i) => (
        <Benda key={i} z={5} p={{ x: 66 + i * 310 + (i - 1) * 1100 * pergi, y: 1080 + Math.abs(Math.sin(t * 7 + i * 1.3)) * -16, s: 1.2 }} w={220} h={250}><Pembeli i={i} hp /></Benda>
      ))}
      {TANYA.map((isi, i) => {
        const p = i === 0 ? 1 : taruh(t, 0.35 + i * 0.42, 0.3);
        const w = [420, 360, 440][i];
        return p > 0 ? <Benda key={isi} z={8} p={{ x: [70, 330, 510][i], y: [905, 760, 905][i] + Math.sin(t * 5 + i) * 6, s: p * (1 - pergi) }} w={w} h={120} asal="40% 100%"><ChatBesar pesan={isi} w={w} ukuran={48} /></Benda> : null;
      })}
    </>
  );
};

// ───────────────────────── Sari menempel poster, lalu titipan menumpuk ─────────────────────────

const TITIP: readonly { i: number; isi: string; w: number; pada: number; x: number; y: number }[] = [
  { i: 1, isi: "Kak, titip 3 ya", w: 460, pada: 10.35, x: 60, y: 640 },
  { i: 2, isi: "Aku titip 1", w: 380, pada: 10.95, x: 580, y: 780 },
  { i: 3, isi: "Titip 4, bisa?", w: 440, pada: 11.5, x: 80, y: 900 },
];
const Catatan = memo<{ nama: string; pcs: number }>(({ nama, pcs }) => (
  <div style={{ width: 290, height: 150, boxSizing: "border-box", padding: "20px 24px", borderRadius: 4, backgroundColor: "#FFF3E2", boxShadow: "0 14px 24px -10px rgba(8,6,40,0.75)", color: warna.tinta }}>
    <div style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 38, whiteSpace: "nowrap" }}>{nama}</div>
    <div style={{ ...gayaJudul, fontSize: 50, lineHeight: 1.2, color: warna.navy }}>titip {pcs}</div>
  </div>
));
Catatan.displayName = "Catatan";

const Titipan: React.FC<{ t: number }> = ({ t }) => {
  if (t < 2.9 || t > 15.9) return null;
  const m = maju01(t, 3.05, 0.4);
  const pergi = maju01(t, 15.2, 0.4, cepat);
  const poster = lintasan(t, [[3.3, { x: -340, y: 1100, r: -20 }], [3.9, { x: 120, y: 900, r: -10 }], [4.5, { x: 360, y: 760, r: -2 }, 60]]);
  return (
    <div style={{ position: "absolute", inset: 0, transform: `translateY(${900 * pergi}px)` }}>
      {t < 4.5 ? <Benda z={3} p={poster} w={300} h={410}><Poster jadwal={0} /></Benda> : null}
      <SariPanggung t={t} p={{ x: 70 - 500 * (1 - m), y: 1050, s: 1.2 }} raut={t < 10.3 ? "senang" : t < 13.3 ? "lelah" : "kaget"} lirik={t < 4.8 ? 1 : t > 13.3 ? 1.2 : Math.sin(t * 5)} lirikY={t > 11.7 ? 1.2 : -0.6} />
      {/* kertas ketiga merosot ke celah di balik etalase */}
      {[1, 2, 3].map((r, k) => {
        const d = [11.95, 12.35, 12.75][k];
        if (t < d) return null;
        const tempat = [{ x: 400, y: 1222, r: -5 }, { x: 560, y: 1206, r: 4 }, { x: 650, y: 1222, r: 9 }][k];
        const lepas = k === 2 ? maju01(t, 13.55, 0.75, cepat) : 0;
        const p = lintasan(t, [[d, { x: 260, y: 1420, r: -40, s: 0.6 }], [d + 0.3, tempat, 90]]);
        return <Benda key={r} z={k === 2 && lepas > 0 ? 3 : 6} p={{ ...p, y: p.y + 420 * lepas, r: p.r + 34 * lepas }} w={290} h={150}><Catatan nama={RESELLER[r].nama} pcs={RESELLER[r].pcs} /></Benda>;
      })}
      <div style={{ position: "absolute", inset: 0, zIndex: 5, transform: `translateY(${600 * (1 - m)}px)` }}><Etalase /></div>
      <Benda z={7} p={{ x: 770, y: 1126, s: taruh(t, 5.5, 0.35) * (t > 8.8 && t < 9.7 ? 1 + 0.16 * Math.sin((t - 8.8) * 3.5) : 1) }} w={190} h={210} asal="50% 100%"><div style={{ transform: `translateY(${120 * maju01(t, 11.8, 0.3)}px) translateX(${460 * maju01(t, 11.8, 0.3)}px)` }}><Kalender kepala="HARI INI" kini={{ hari: "Rabu" }} /></div></Benda>
      {TITIP.map((c) => {
        const s = taruh(t, c.pada, 0.32);
        const turun = maju01(t, 11.95 + (c.i - 1) * 0.4, 0.3, cepat);
        return t > c.pada && turun < 1 ? <Benda key={c.i} z={9} p={{ x: c.x + (300 - c.x) * turun, y: c.y + 400 * turun, s: s * (1 - turun), o: 1 - turun }} w={c.w} h={200} asal="10% 100%"><ChatBesar nama={RESELLER[c.i].nama} pesan={c.isi} w={c.w} ukuran={54} /></Benda> : null;
      })}
    </div>
  );
};

// ───────────────────────── Caranya: isi tanggal dan jam, produknya tampil Coming Soon ─────────────────────────

const SIMPAN = 18.95;
const Isian: React.FC<{ judul: string; nilai: string; p: number }> = ({ judul, nilai, p }) => (
  <div style={{ marginBottom: 26 }}>
    <div style={{ ...gayaSemiPadat, fontSize: 36, color: tintaPudar(0.7), marginBottom: 10 }}>{judul}</div>
    <div style={{ ...gayaSemiPadat, fontWeight: 700, height: 108, boxSizing: "border-box", borderRadius: 14, border: `${p > 0 && p < 1 ? 6 : 4}px solid ${p > 0 ? warna.navy : warna.mailerTua}`, backgroundColor: warna.kertas, display: "flex", alignItems: "center", padding: "0 26px", fontSize: 46, whiteSpace: "nowrap", overflow: "hidden" }}>{nilai.slice(0, Math.ceil(nilai.length * p))}</div>
  </div>
);
const Formulir: React.FC<{ t: number }> = ({ t }) => {
  if (t < 15 || t > 20.1) return null;
  const p = lintasan(t, [[15.2, { x: 180, y: 2000, r: 5 }], [15.75, { x: 180, y: 500 }], [19.2, { x: 180, y: 500 }], [19.7, { x: 180, y: 2050, r: -4 }]]);
  return (
    <>
      <Benda z={12} p={p} w={660} h={1360}>
        <LayarHP jam="09.12" latarLayar={warna.mailer}>
          <KepalaToko judul="Buat Produk" />
          <div style={{ padding: "26px 26px 0" }}>
            <Isian judul="Nama produk" nilai="Gamis Hanum" p={1} />
            <Isian judul="Buka PO" nilai="Sabtu, 16 Jan 2027" p={maju01(t, 16.45, 0.45, (n) => n)} />
            <Isian judul="Jam buka (WIB)" nilai="10.00" p={maju01(t, 17.1, 0.3, (n) => n)} />
            <TombolHP tinggi={112} style={{ marginTop: 34, transform: `scale(${1 - 0.06 * Math.sin(maju01(t, SIMPAN - 0.08, 0.25) * Math.PI)})` }}>Simpan</TombolHP>
          </div>
        </LayarHP>
      </Benda>
      <Benda z={13} p={{ x: 510, y: 1262 }} w={1} h={1}><TitikKlik t={t} klik={SIMPAN} /></Benda>
    </>
  );
};

// ───────────────────────── Yang dilihat reseller ─────────────────────────

const TEKAN = 27.95;
const LayarReseller: React.FC<{ t: number }> = ({ t }) => {
  if (t < 22.5 || t > 29.7) return null;
  const p = lintasan(t, [[22.65, { x: 180, y: 2000, r: -5 }], [23.2, { x: 180, y: 490 }], [28.8, { x: 180, y: 490 }], [29.3, { x: 180, y: 2050, r: 4 }]]);
  const sisa = 3600 * 71 + 48 * 60 - Math.floor((t - 22) * 1);
  const jam = `${duaAngka(Math.floor((sisa % 86400) / 3600))} jam ${duaAngka(Math.floor((sisa % 3600) / 60))} mnt`;
  const besar = (d: number) => 1 + 0.07 * Math.sin(maju01(t, d, 0.5) * Math.PI);
  const geleng = t > TEKAN && t < TEKAN + 0.45 ? Math.sin((t - TEKAN) * 45) * 12 * (1 - (t - TEKAN) / 0.45) : 0;
  return (
    <>
      <Benda z={12} p={p} w={660} h={1360}>
        <LayarHP jam="10.12" latarLayar={warna.mailer}>
          <KepalaToko judul="Toko Sari" />
          <div style={{ position: "relative", height: 318, backgroundColor: "#E9E1DA", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <div style={{ transform: `scale(${besar(23.8)})` }}><Gamis w={262} /></div>
            <div style={{ ...gayaSemiPadat, fontWeight: 700, position: "absolute", left: 24, top: 24, padding: "10px 20px 12px", borderRadius: 10, fontSize: 36, color: warna.kertas, backgroundColor: warna.navy }}>Coming Soon</div>
          </div>
          <div style={{ padding: "20px 28px 0" }}>
            <div style={{ ...gayaJudul, fontSize: 54, lineHeight: 1.1, color: warna.tinta }}>Gamis Hanum</div>
            <div style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 54, color: warna.navy, transform: `scale(${besar(24.35)})`, transformOrigin: "0 50%" }}>{rp(HARGA)}</div>
            <div style={{ marginTop: 16, borderRadius: 16, padding: "16px 24px 18px", backgroundColor: warna.navyLembut, border: `4px solid ${warna.navyTerang}`, transform: `scale(${besar(26.05)})` }}>
              <div style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 36, color: tintaPudar(0.8) }}>PO dibuka dalam</div>
              <div style={{ ...gayaJudul, fontSize: 48, lineHeight: 1.2, whiteSpace: "nowrap", color: warna.navy, fontVariantNumeric: "tabular-nums" }}>2 hari {jam}</div>
            </div>
            <TombolHP aktif={false} tinggi={112} style={{ marginTop: 22, backgroundColor: warna.mailerTua, transform: `translateX(${geleng}px)`, color: tintaPudar(0.68) }}>PO Belum Dibuka</TombolHP>
          </div>
        </LayarHP>
      </Benda>
      <Benda z={13} p={{ x: 510, y: 1385 }} w={1} h={1}><TitikKlik t={t} klik={TEKAN} /></Benda>
    </>
  );
};

// ───────────────────────── Kejutan: pintunya terbuka sendiri, semua masuk bersamaan ─────────────────────────

/** Berdiri di pinggir, lalu berjalan ke pintu begitu terbuka. */
const Serbu: React.FC<{ t: number }> = ({ t }) => {
  if (t < 29.1 || t > 35.5) return null;
  const masuk = maju01(t, 29.35, 0.4);
  const pesan = 33.2;
  const pergi = maju01(t, 34.85, 0.4, cepat);
  return (
    <>
      {RESELLER.map((r, i) => {
        const k = i % 3;
        const b = i < 3 ? 0 : 1;
        const jalan = maju01(t, BUKA + 0.55 + b * 0.18, 0.9, halus);
        const awal = { x: 75 + k * 310, y: 1200 + b * 150, s: 1.2 };
        const tujuan = { x: 130 + i * 122 - (b ? 366 : 0) * 1 + (b ? 60 : 0) + k * 122, y: b ? 1070 : 970, s: b ? 0.76 : 0.7 };
        const u = jalan;
        const x = awal.x + (tujuan.x - awal.x) * u;
        const y = awal.y + (tujuan.y - awal.y) * u + 700 * (1 - masuk) - (u > 0 && u < 1 ? Math.abs(Math.sin(u * 14)) * 26 : 0);
        const lonjak = t > pesan && t < pesan + 0.4 ? -Math.sin((t - pesan) / 0.4 * Math.PI) * 34 : 0;
        const s = awal.s + (tujuan.s - awal.s) * u;
        const w = taruh(t, pesan, 0.3) * (1 - pergi);
        return (
          <div key={r.nama} style={{ position: "absolute", inset: 0, zIndex: 4 + b, opacity: 1 - pergi }}>
            <Benda p={{ x, y: y + lonjak, s }} w={220} h={250}><Pembeli i={i} badan={u > 0 ? 500 + ((b ? 1470 - y : 1370 - y) / s - 250 - 500) * Math.min(1, u * 1.6) : 500} /></Benda>
            {w > 0 ? <Benda p={{ x: x + 25, y: y + lonjak + (b ? 200 : -66), s: w }} w={170} h={84} asal="50% 100%"><div style={{ ...gayaSemiPadat, fontWeight: 700, width: 170, height: 84, borderRadius: 18, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 46, color: warna.tinta, backgroundColor: warna.kertas, boxShadow: "0 14px 24px -10px rgba(8,6,40,0.8)" }}>{r.pcs} pcs</div></Benda> : null}
          </div>
        );
      })}
    </>
  );
};

const Bangunan: React.FC<{ t: number }> = ({ t }) => {
  const buka = maju01(t, BUKA, 0.85, halus);
  const sisa = Math.max(0, Math.ceil(BUKA - t));
  const papan = t < 23 ? "2 hari" : t < BUKA ? `00:00:${duaAngka(sisa)}` : "Sabtu, 10.00";
  const gemetar = t > BUKA - 0.12 && t < BUKA + 0.85 ? Math.sin(t * 60) * 4 : t < 2.4 && (t * 1.2) % 1 < 0.3 ? Math.sin(t * 70) * 3 : 0;
  const mundur = maju01(t, 34.95, 0.7, halus);
  const s = 1 - 0.16 * mundur;
  return (
    <div style={{ position: "absolute", inset: 0, transformOrigin: "510px 1326px", transform: `scale(${s})` }}>
      <Lantai />
      {/* cahaya dari dalam jatuh ke lantai */}
      {buka > 0 ? <div style={{ position: "absolute", left: TOKO.x + PINTU.x - 100, top: TOKO.y + 806, width: PINTU.w + 200, height: 620, backgroundColor: warna.navyTerang, opacity: 0.45 * buka, clipPath: "polygon(14% 0, 86% 0, 100% 100%, 0 100%)" }} /> : null}
      <Benda p={{ x: TOKO.x + gemetar, y: TOKO.y }} w={900} h={810}>
        <Toko buka={buka} papan={papan} pPapan={t > 21.95 ? taruh(t, 21.95, 0.35) : 0} tempel={t >= 4.5 ? <div style={{ position: "absolute", left: 210, top: t > 21.9 ? 212 : 70 + 142 * maju01(t, 19.5, 0.4, halus), transform: "rotate(-2deg)" }}><Poster jadwal={taruh(t, 6.55, 0.3)} soon={maju01(t, 21.38, 0.22, cepat)} /></div> : null} />
      </Benda>
      <Hook t={t} />
      <Titipan t={t} />
      <Serbu t={t} />
    </div>
  );
};

/** Sari dengan tehnya: kaget sebentar, lalu tersenyum; di akhir tokonya ramai. */
const SariTeh: React.FC<{ t: number }> = ({ t }) => {
  if (t < 34.9) return null;
  const m = maju01(t, 35.15, 0.45);
  return (
    <div style={{ position: "absolute", inset: 0, transform: `translateY(${800 * (1 - m)}px)` }}>
      {[0, 1, 3].map((i, k) => <Benda key={i} z={1} p={{ x: [190, 640, 760][k], y: 1010 + Math.sin(t * 3 + k) * 5, s: 0.86 }} w={220} h={250}><Pembeli i={i} /></Benda>)}
      <SariPanggung t={t} p={{ x: 385, y: 1070, s: 1.1 }} raut="senang" lirik={t < 37 ? Math.sin(t * 2) * 0.9 : 0} />
      <div style={{ position: "absolute", inset: 0, zIndex: 3 }}><Etalase y={1390} /></div>
      <Benda z={4} p={{ x: 700, y: 1186 }} w={190} h={220}><CangkirTeh t={t} /></Benda>
    </div>
  );
};

const Panggung: React.FC<{ t: number }> = ({ t }) => {
  const mundur = maju01(t, 37.4, 1.6, halus);
  const getar = sentakan(t, 4.5, 10) + sentakan(t, 21.58, 14) + sentakan(t, SIMPAN, 5) + sentakan(t, BUKA + 0.8, 24);
  return (
    <AbsoluteFill style={{ transform: `translateY(${getar}px) scale(${1 - 0.04 * mundur})`, transformOrigin: "510px 1180px" }}>
      <Bangunan t={t} />
      <Formulir t={t} />
      <LayarReseller t={t} />
      <SariTeh t={t} />
    </AbsoluteFill>
  );
};

const EFEK: EfekSuara[] = [
  ["ketuk", 0.1, 0.4], ["ketuk", 0.3, 0.4], ["bip", 0.78, 0.34], ["bip", 1.2, 0.34, 1.1], ["ketuk", 1.75, 0.36], ["ketuk", 1.95, 0.36], ["sedot", 2.85, 0.18],
  ["cap", 4.5, 0.46], ["kertas", 5.55, 0.32], ["cap", 6.6, 0.42, 1.15], ["bip", 10.38, 0.36], ["bip", 10.98, 0.36, 1.08], ["bip", 11.53, 0.36, 1.16],
  ["kertas", 11.98, 0.34], ["kertas", 12.38, 0.34, 1.1], ["kertas", 12.78, 0.34, 0.92], ["sedot", 13.55, 0.3, 0.8], ["jatuh", 14.2, 0.4],
  ["sedot", 15.25, 0.18], ...Array.from({ length: 5 }, (_, i) => ["ketuk", 16.48 + i * 0.09, 0.22, 1 + i * 0.04] as EfekSuara), ["ketuk", 17.12, 0.24], ["ketuk", 17.24, 0.24, 1.1], ["saklar", SIMPAN, 0.46], ["sedot", 19.25, 0.18],
  ["cap", 21.56, 0.55], ["saklar", 22.0, 0.4], ["sedot", 22.7, 0.16], ["ketuk", 23.85, 0.26], ["ketuk", 24.4, 0.26, 1.1], ["ketuk", 26.1, 0.26, 1.2], ["salah", TEKAN, 0.3], ["sedot", 28.85, 0.16],
  ["ketuk", BUKA - 1, 0.42], ["ketuk", BUKA - 0.02, 0.5, 1.3], ["sedot", BUKA, 0.4, 0.7], ["cap", BUKA + 0.8, 0.5, 0.8], ...Array.from({ length: 6 }, (_, i) => ["langkah", BUKA + 0.65 + i * 0.15, 0.3, 0.95 + (i % 3) * 0.08] as EfekSuara), ["bip", 33.22, 0.5, 1.2], ["sedot", 34.9, 0.16], ["ketuk", 37.4, 0.3],
];

export const PoBelumBukaSudahDitanya: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  return (
    <Latar varian="navy">
      <Panggung t={t} />
      <Judul t={t} dari={-1} sampai={2.95} baris={["PO belum buka,", "sudah ditanya terus?"]} stabilo="terus?" ukuran={80} />
      <Judul t={t} dari={3.35} sampai={8.7} baris={["Gamis Hanum,", "PO dibuka Sabtu"]} ukuran={102} />
      <Judul t={t} dari={8.85} sampai={13.2} baris={["Baru hari Rabu,", "sudah pada titip"]} stabilo="titip" ukuran={102} />
      <Judul t={t} dari={13.35} sampai={15.15} baris={["Catatannya", "terselip"]} ukuran={108} />
      <Judul t={t} dari={15.4} sampai={19.3} baris={["Di Kelolify, isi", "tanggal dan jam"]} ukuran={104} />
      <Judul t={t} dari={19.55} sampai={22.65} baris={["Tampil dengan", "Coming Soon"]} ukuran={106} />
      <Judul t={t} dari={23.05} sampai={27.05} baris={["Reseller bisa", "lihat dulu"]} ukuran={108} />
      <Judul t={t} dari={27.2} sampai={29.1} baris={["Tapi belum", "bisa pesan"]} ukuran={108} />
      <Judul t={t} dari={29.4} sampai={34.9} baris={["PO-nya terbuka", "sendiri"]} stabilo="sendiri" ukuran={108} />
      <Judul t={t} dari={35.4} sampai={A.akhir + 1} baris={["PO berikutnya", "dibuka kapan?"]} stabilo="kapan?" ukuran={100} />
      <BarisAjakan t={t} pada={37.4} />
      <Audio src={staticFile("suara/konten/R28-po-belum-buka-sudah-ditanya-narasi-laras.mp3")} />
      <DaftarEfek daftar={EFEK} />
      <SisipOutro setelah={DURASI_ISI} />
    </Latar>
  );
};
