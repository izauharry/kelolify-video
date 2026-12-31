/**
 * R32 · Uang laci kurang, ke mana? — naskah: `naskah/R32-uang-laci-kurang.md`. Episode 32 serial "Sehari Jadi Admin PO".
 * Satu jam `t` (detik) mengikuti kata di narasi jadi. Kejutannya: uang berbaris menurut pecahannya, tinggal satu tempat
 * kosong, lalu struk bensin merayap keluar dan pas mengisi tempat itu.
 */
import { memo } from "react";
import { AbsoluteFill, Audio, random, staticFile, useCurrentFrame } from "remotion";
import { detik, FPS, gayaJudul, gayaPadat, gayaSemiPadat, tintaPudar, warna } from "../brand";
import { durasiDenganOutro, Latar, LayarHP, SisipOutro } from "../komponen";
import { bahan, Benda, Cap, lintasan, maju01, Orang, type Pose, taruh, TitikKlik } from "../komponen/analogi";
import { KartuAngka, MejaRendah, MERAH, Plakat } from "./reels/benda";
import { BarisAjakan, cepat, DaftarEfek, type EfekSuara, halus, Judul, KepalaToko, rp, SariPanggung, sentakan, TombolHP } from "./reels/bersama";

/** Akhir isi: narasi `R32-uang-laci-kurang-narasi-laras.mp3` selesai di 38,8 dtk. */
const A = { akhir: 39.25 } as const;
const DURASI_ISI = detik(A.akhir);
export const DURASI_UANG_LACI = durasiDenganOutro(DURASI_ISI);

// ───────────────────────── Data (fiktif) ─────────────────────────

const JUAL = [750000, 350000, 185000] as const;
const BENSIN = 50000;
const TERCATAT = JUAL.reduce((a, b) => a + b, 0);
const PECAHAN = [[100000, 10], [50000, 4], [20000, 1], [10000, 1], [5000, 1]] as const;
/** Isi laci sesudah dipakai bensin = TERCATAT − BENSIN. */
const ISI = PECAHAN.reduce((a, [n, k]) => a + n * k, 0);
const angka = (n: number) => Math.round(n).toLocaleString("id-ID");
const MEJA_Y = 1300;
const RANI = { kerudung: "sage", atasan: "mocca" } as const;

// ───────────────────────── Benda ─────────────────────────

/** Laci kasir, lebar 640. `buka` 0..1 = laci tertarik keluar; `penuh` = uangnya kelihatan. Tinggi 160 + 170 × buka. */
const Laci: React.FC<{ buka: number; penuh?: boolean }> = ({ buka, penuh = true }) => {
  const dalam = 170 * buka;
  return (
    <div style={{ position: "relative", width: 640, height: 160 + dalam }}>
      <div style={{ position: "absolute", left: 18, top: 0, width: 604, height: dalam + 10, borderRadius: "12px 12px 0 0", backgroundColor: "#0B0834", border: `10px solid ${warna.mailerTua}`, boxSizing: "border-box", overflow: "hidden" }}>
        {[0, 1, 2, 3].map((k) => (
          <div key={k} style={{ position: "absolute", left: k * 148, top: 0, width: 140, height: 190, borderRight: `8px solid ${bahan.logamGelap}` }}>
            {penuh ? [0, 1, 2].map((j) => <div key={j} style={{ position: "absolute", left: 8, top: 34 + j * 30, transform: "scale(0.56)", transformOrigin: "0 0" }}><Lembar /></div>) : null}
          </div>
        ))}
      </div>
      <div style={{ position: "absolute", left: 0, top: dalam, width: 640, height: 160, borderRadius: 14, backgroundColor: bahan.logam, borderBottom: `14px solid ${bahan.logamGelap}`, boxSizing: "border-box", boxShadow: "0 26px 40px -16px rgba(8,6,40,0.85)" }}>
        <div style={{ position: "absolute", left: 210, top: 88, width: 220, height: 26, borderRadius: 13, backgroundColor: bahan.logamGelap }} />
        <div style={{ position: "absolute", left: 299, top: 24, width: 42, height: 42, borderRadius: 21, backgroundColor: warna.tinta }}><div style={{ margin: "9px auto 0", width: 8, height: 24, borderRadius: 4, backgroundColor: bahan.logam }} /></div>
      </div>
    </div>
  );
};

/** Selembar uang 220 × 120, tulisannya cukup besar untuk dikecilkan; tanpa `n` = polos. */
const Lembar = memo<{ n?: number }>(({ n }) => (
  <div style={{ ...gayaSemiPadat, fontWeight: 800, width: 220, height: 120, boxSizing: "border-box", borderRadius: 6, border: `5px solid ${warna.navyTerang}`, backgroundColor: warna.navyLembut, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 47, color: warna.navy }}>{n ? angka(n) : <div style={{ width: 74, height: 74, borderRadius: 37, border: `6px solid ${warna.navyTerang}`, boxSizing: "border-box" }} />}</div>
));
Lembar.displayName = "Lembar";

/** Struk bensin kusut seukuran selembar uang, 220 × 120. */
const StrukBensin = memo(() => (
  <div style={{ position: "relative", width: 220, height: 120 }}>
    <svg width="220" height="120" viewBox="0 0 220 120" style={{ position: "absolute", inset: 0, overflow: "visible" }} aria-hidden>
      <path d="M2 8 L24 0 L52 7 L84 1 L118 6 L150 0 L186 7 L218 2 L214 34 L220 66 L213 96 L217 119 L184 114 L150 120 L114 113 L80 119 L46 113 L4 118 L7 88 L0 58 L6 32 Z" fill={warna.kertas} />
      <path d="M24 0 L46 40 L7 88 M150 0 L164 52 L213 96 M80 119 L92 84 L46 40" fill="none" stroke={warna.mailerTua} strokeWidth="2.5" />
    </svg>
    <div style={{ position: "relative", paddingTop: 12, textAlign: "center", color: warna.tinta }}>
      <div style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 44, lineHeight: 1.05 }}>Bensin</div>
      <div style={{ ...gayaJudul, fontSize: 46, lineHeight: 1.05, color: MERAH }}>50.000</div>
    </div>
  </div>
));
StrukBensin.displayName = "StrukBensin";

/** Kancing baju, 90 × 90. */
const Kancing = memo(() => (
  <svg width="90" height="90" viewBox="0 0 90 90" style={{ display: "block" }} aria-hidden>
    <circle cx="45" cy="48" r="41" fill="#C9B000" /><circle cx="45" cy="44" r="41" fill={warna.stabilo} /><circle cx="45" cy="44" r="29" fill="none" stroke="#C9B000" strokeWidth="5" />
    {[[36, 35], [54, 35], [36, 53], [54, 53]].map(([x, y]) => <circle key={`${x}${y}`} cx={x} cy={y} r="5" fill={warna.tinta} />)}
  </svg>
));
Kancing.displayName = "Kancing";

/** Papan pintu toko, 460 × 230. `balik` 0..1 = Buka jadi Tutup. */
const PapanToko: React.FC<{ balik: number }> = ({ balik }) => {
  const tutup = balik > 0.5;
  return (
    <div style={{ position: "relative", width: 460, height: 290 }}>
      <svg width="460" height="90" viewBox="0 0 460 90" style={{ position: "absolute", overflow: "visible" }} aria-hidden><path d="M60 86 L230 8 L400 86" fill="none" stroke={bahan.logam} strokeWidth="8" /><circle cx="230" cy="8" r="14" fill={bahan.logamGelap} /></svg>
      <div style={{ ...gayaPadat, position: "absolute", top: 74, width: 460, height: 210, borderRadius: 18, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 122, letterSpacing: "0.03em", color: tutup ? warna.kertas : warna.navy, backgroundColor: tutup ? MERAH : warna.kertas, border: `12px solid ${tutup ? warna.kertas : warna.navyTerang}`, boxSizing: "border-box", transform: `scaleX(${Math.max(0.04, Math.abs(Math.cos(balik * Math.PI)))})` }}>{tutup ? "TUTUP" : "BUKA"}</div>
    </div>
  );
};

// ───────────────────────── Hook: laci dibalik, yang jatuh cuma kancing ─────────────────────────

const Hook: React.FC<{ t: number }> = ({ t }) => {
  if (t > 3) return null;
  const pergi = maju01(t, 2.35, 0.38, cepat);
  const miring = 168 * maju01(t, 0.25, 0.55, halus) + (t > 0.85 && t < 2.3 ? Math.sin(t * 42) * 3.5 : 0) + 8;
  const jatuh = lintasan(t, [[1.05, { x: 470, y: 930, r: 0 }], [1.42, { x: 480, y: 1238, r: 160 }], [1.72, { x: 560, y: 1238, r: 330 }, 90], [1.95, { x: 610, y: 1238, r: 420 }, 34], [2.3, { x: 640, y: 1238, r: 450 }]]);
  return (
    <div style={{ position: "absolute", inset: 0, transform: `translateX(${-1300 * pergi}px)` }}>
      <SariPanggung t={t} p={{ x: 344, y: 500, s: 1.3 }} raut={t > 1.35 ? "kaget" : "biasa"} lirik={t > 1.4 ? 0.5 : 0} lirikY={1.4} />
      <div style={{ position: "absolute", left: 357, top: 1210, width: 312, height: 120, background: `linear-gradient(90deg, ${warna.navyTerang} 82%, #574FCB 82%)` }} />
      <MejaRendah y={MEJA_Y} />
      <Benda z={3} p={{ x: 190, y: 800, r: miring, s: 0.95 }} w={640} h={330}><Laci buka={1} penuh={false} /></Benda>
      {[205, 775].map((x) => <div key={x} style={{ position: "absolute", zIndex: 4, left: x - 30, top: 930, width: 74, height: 92, borderRadius: 34, backgroundColor: bahan.kulit, border: `3px solid ${bahan.kulitGelap}`, boxSizing: "border-box" }} />)}
      {t > 1.05 ? <Benda z={5} p={jatuh} w={90} h={90}><Kancing /></Benda> : null}
    </div>
  );
};

// ───────────────────────── Awal dan masalah: dihitung, kurang, dihitung lagi ─────────────────────────

const HITUNG = [[4.25, 5.95], [7.7, 8.75]] as const;

const Hitung: React.FC<{ t: number }> = ({ t }) => {
  if (t < 2.5 || t > 15.4) return null;
  const pergi = maju01(t, 14.95, 0.38, cepat);
  const papan = lintasan(t, [[2.6, { x: 280, y: 130, o: 0 }], [2.65, { x: 280, y: -400 + 860 }], [3.75, { x: 280, y: 460 }], [4.1, { x: 1200, y: 460, r: 12 }]]);
  const berdua = maju01(t, 9.65, 0.45, halus);
  const kartu = maju01(t, 3.95, 0.4) - maju01(t, 9.4, 0.35, cepat);
  const hitung = t < 7.6 ? ISI * maju01(t, HITUNG[0][0], HITUNG[0][1] - HITUNG[0][0], (n) => n) : ISI * maju01(t, HITUNG[1][0], HITUNG[1][1] - HITUNG[1][0], (n) => n);
  const kurang = (t > 5.95 && t < 7.6) || t > 8.75;
  const lupa = t > 10.8 && t < 12;
  const ingat = t > 12.05;
  const struk = lintasan(t, [[12.95, { x: 640, y: 1180, r: 30, s: 0.6 }], [13.45, { x: 395, y: 900, r: -4, s: 2 }, 120], [15, { x: 395, y: 880, r: 3, s: 2 }]]);
  return (
    <div style={{ position: "absolute", inset: 0, transform: `translateX(${-1300 * pergi}px)` }}>
      <SariPanggung t={t} p={{ x: 344 - 290 * berdua, y: 790 - 60 * berdua + 520 * (1 - maju01(t, 2.7, 0.4)), s: 1.3 + 0.1 * berdua }} raut={t < 5.9 ? "biasa" : t < 7.7 ? "kaget" : ingat ? "senang" : "lelah"} lirik={berdua > 0.5 ? 1 : t > 7.6 ? Math.sin(t * 8) : Math.sin(t * 3)} lirikY={berdua > 0.5 ? 0 : 1.2} />
      {t > 9.6 ? <SariPanggung t={t + 1} p={{ x: 606 + 700 * (1 - maju01(t, 9.8, 0.45)), y: 730, s: 1.4 }} raut={ingat ? "kaget" : lupa ? "lelah" : "biasa"} lirik={lupa ? Math.sin(t * 5) : -1} miring={lupa ? 9 * Math.sin((t - 10.8) * 5) : 0} tepuk={taruh(t, 12.1, 0.32) * (1 - maju01(t, 13.3, 0.3))} {...RANI} /> : null}
      <div style={{ position: "absolute", inset: 0, zIndex: 2 }}><MejaRendah y={MEJA_Y} /></div>
      {t < 4.2 ? <Benda z={3} p={{ ...papan, y: papan.y - 500 * (1 - maju01(t, 2.65, 0.35)) * 0 , s: taruh(t, 2.7, 0.35) }} w={460} h={290} asal="50% 0"><PapanToko balik={maju01(t, 3.1, 0.4, halus)} /></Benda> : null}
      {kartu > 0 ? (
        <>
          <Benda z={3} p={{ x: 60 - 700 * (1 - kartu), y: 530 }} w={435} h={210}><KartuAngka judul="Seharusnya" angka={angka(TERCATAT)} w={435} h={210} ukuran={80} /></Benda>
          <Benda z={3} p={{ x: 525 + 700 * (1 - kartu), y: 530 }} w={435} h={210}><KartuAngka judul="Dihitung" angka={angka(hitung)} w={435} h={210} ukuran={80} merah={kurang} /></Benda>
        </>
      ) : null}
      {/* uang berpindah ke tumpukan */}
      {Array.from({ length: 16 }, (_, i) => {
        const [a, b] = HITUNG[0];
        const [c, d] = HITUNG[1];
        const d1 = a + (i / 16) * (b - a - 0.3);
        const d2 = c + (i / 16) * (d - c - 0.25);
        const kiri: Pose = { x: 110 + (random(`x${i}`) - 0.5) * 40, y: 1206 - i * 5, r: (random(`r${i}`) - 0.5) * 16 };
        const kanan: Pose = { x: 690 + (random(`p${i}`) - 0.5) * 40, y: 1206 - i * 5, r: (random(`q${i}`) - 0.5) * 16 };
        if (t < d1) return null;
        const p = t < d2 ? lintasan(t, [[d1, { x: -300, y: 1100, r: -20 }], [d1 + 0.3, kiri, 70]]) : lintasan(t, [[d2, kiri], [d2 + 0.25, kanan, 110]]);
        const nominal = i < 10 ? 100000 : i < 14 ? 50000 : 20000;
        return <Benda key={i} z={4} p={p} w={220} h={120}><Lembar n={nominal} /></Benda>;
      })}
      {lupa ? [560, 860].map((x, i) => <Benda key={x} z={5} p={{ x, y: 600 + i * 40, s: taruh(t, 11.1 + i * 0.15, 0.3), r: i ? 12 : -12 }} w={90} h={120}><div style={{ ...gayaJudul, fontSize: 120, lineHeight: 1, textAlign: "center", color: warna.kertas }}>?</div></Benda>) : null}
      {t > 12.95 ? <Benda z={6} p={struk} w={220} h={120}><StrukBensin /></Benda> : null}
    </div>
  );
};

// ───────────────────────── Caranya: tercatat otomatis, lalu Catat Biaya ─────────────────────────

const S_HP = 0.62;
const MASUK = [17.75, 18.6] as const;
const KLIK_BIAYA = 22.35;
const SIMPAN = 24.35;

const HpKas: React.FC<{ t: number }> = ({ t }) => {
  const n = JUAL[0] + JUAL[1] * maju01(t, MASUK[0] + 0.35, 0.35) + JUAL[2] * maju01(t, MASUK[1] + 0.35, 0.35) - BENSIN * maju01(t, 25.0, 0.7, halus);
  const lembar = maju01(t, KLIK_BIAYA + 0.12, 0.3) - maju01(t, SIMPAN + 0.12, 0.3, cepat);
  const ketik = Math.floor(6 * maju01(t, 23.35, 0.6, (x) => x));
  const naik = Math.max(...MASUK.map((d) => Math.sin(maju01(t, d + 0.35, 0.4) * Math.PI)), Math.sin(maju01(t, 25.0, 0.8) * Math.PI));
  const catatan: [string, number, number][] = [["Kasir", JUAL[0], -1], ["Kasir", JUAL[1], MASUK[0] + 0.3], ["Kasir", JUAL[2], MASUK[1] + 0.3], ["Bensin", -BENSIN, SIMPAN + 0.35]];
  return (
    <LayarHP jam={t < 20.3 ? "11.20" : "13.40"} latarLayar={warna.mailer}>
      <KepalaToko judul="Kas Tunai" />
      <div style={{ padding: "24px 26px 0", color: warna.tinta }}>
        <div style={{ borderRadius: 18, padding: "20px 26px 26px", backgroundColor: warna.navy, color: warna.kertas }}>
          <div style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 40 }}>Saldo Tercatat</div>
          <div style={{ ...gayaJudul, fontSize: 86, lineHeight: 1.25, whiteSpace: "nowrap", fontVariantNumeric: "tabular-nums", transform: `scale(${1 + 0.05 * naik})`, transformOrigin: "0 50%" }}>{rp(n)}</div>
        </div>
        <TombolHP tinggi={128} style={{ margin: "22px 0", fontSize: 54, transform: `scale(${1 - 0.06 * Math.sin(maju01(t, KLIK_BIAYA - 0.08, 0.25) * Math.PI)})` }}>Catat Biaya</TombolHP>
        {[...catatan].reverse().map(([nama, besar, pada]) => {
          const p = pada < 0 ? 1 : maju01(t, pada, 0.35);
          return p > 0 ? (
            <div key={nama + besar} style={{ height: 124 * p, opacity: p, overflow: "hidden" }}>
              <div style={{ ...gayaSemiPadat, fontWeight: 700, height: 110, borderRadius: 14, boxSizing: "border-box", padding: "0 26px", display: "flex", alignItems: "center", justifyContent: "space-between", backgroundColor: warna.kertas }}>
                <span style={{ fontSize: 44 }}>{nama}</span><span style={{ ...gayaJudul, fontSize: 52, color: besar < 0 ? MERAH : "#33723F" }}>{besar < 0 ? "−" : "+"}{angka(Math.abs(besar))}</span>
              </div>
            </div>
          ) : null;
        })}
      </div>
      {lembar > 0 ? (
        <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 900, borderRadius: "36px 36px 0 0", backgroundColor: warna.kertas, padding: "34px 34px 0", boxSizing: "border-box", transform: `translateY(${100 * (1 - lembar)}%)`, boxShadow: "0 -20px 50px rgba(8,6,40,0.45)", color: warna.tinta }}>
          <div style={{ ...gayaJudul, fontSize: 54 }}>Catat Biaya Tunai</div>
          {([["Untuk", "Bensin", true], ["Jumlah", `Rp${["", "5", "50", "500", "5.000", "50.000", "50.000"][ketik]}`, ketik > 0]] as const).map(([a, b, isi]) => (
            <div key={a}>
              <div style={{ ...gayaSemiPadat, fontSize: 38, color: tintaPudar(0.7), margin: "28px 0 10px" }}>{a}</div>
              <div style={{ ...gayaJudul, height: 126, display: "flex", alignItems: "center", padding: "0 28px", borderRadius: 14, border: `5px solid ${a === "Jumlah" ? warna.navy : warna.mailerTua}`, fontSize: 64, color: isi ? warna.navy : tintaPudar(0.4) }}>{b}</div>
            </div>
          ))}
          <TombolHP tinggi={130} style={{ marginTop: 40, fontSize: 54, transform: `scale(${1 - 0.06 * Math.sin(maju01(t, SIMPAN - 0.08, 0.25) * Math.PI)})` }}>Simpan Biaya</TombolHP>
        </div>
      ) : null}
    </LayarHP>
  );
};

const Caranya: React.FC<{ t: number }> = ({ t }) => {
  if (t < 15.1 || t > 27.3) return null;
  const pergi = maju01(t, 26.55, 0.38, cepat);
  const hp = lintasan(t, [[15.3, { x: 1150, y: 510, r: 8 }], [15.85, { x: 530, y: 510, r: 0 }]]);
  const m = maju01(t, 15.35, 0.45);
  const laci = 0.55 + 0.45 * Math.max(...[...MASUK, 20.75, 23.0].map((d) => maju01(t, d - 0.25, 0.2) - maju01(t, d + 0.55, 0.25)));
  const lT = 1310 - (160 + 170 * laci) * 0.68;
  const pembeli = maju01(t, 16.1, 0.4) - maju01(t, 20.1, 0.35, cepat);
  const sariMasuk = maju01(t, 20.35, 0.4);
  return (
    <div style={{ position: "absolute", inset: 0, transform: `translateX(${-1300 * pergi}px)` }}>
      {t < 20.6 ? <Benda z={0} p={{ x: 158 - 600 * (1 - pembeli), y: 560, s: 1.3 }} w={220} h={250}><Orang warnaKain="maroon" baju="krem" badan={420} /></Benda> : null}
      {t > 20.3 ? <SariPanggung t={t} p={{ x: 105 - 600 * (1 - sariMasuk), y: 560, s: 1.3 }} raut="senang" lirik={1} lirikY={0.6} /> : null}
      {t > 20.3 ? <div style={{ position: "absolute", left: 118 - 600 * (1 - sariMasuk), top: 1250, width: 312, height: 80, background: `linear-gradient(90deg, ${warna.navyTerang} 82%, #574FCB 82%)` }} /> : null}
      <div style={{ position: "absolute", inset: 0, zIndex: 1 }}><MejaRendah y={MEJA_Y} /></div>
      <Benda z={4} p={{ x: 50 - 700 * (1 - m), y: lT + 14, s: 0.68 }} w={640} h={330} asal="0 0"><Laci buka={laci} /></Benda>
      {MASUK.map((d, i) => t > d - 0.35 && t < d + 0.3 ? (
        <Benda key={d} z={3} p={lintasan(t, [[d - 0.35, { x: 170, y: 800, r: -8, s: 1.2 }], [d + 0.28, { x: 170, y: 1160, r: 4, s: 0.8 }, 60]])} w={220} h={120}><Lembar n={JUAL[i + 1]} /></Benda>
      ) : null)}
      {/* 50.000 keluar, struknya kembali */}
      {t > 20.7 && t < 22 ? <Benda z={5} p={lintasan(t, [[20.75, { x: 170, y: 1080, s: 0.7 }], [21.2, { x: 170, y: 930, s: 1.5, r: -4 }], [21.5, { x: 170, y: 930, s: 1.5, r: -4 }], [21.95, { x: -420, y: 860, r: -24, s: 1.3 }]])} w={220} h={120}><Lembar n={BENSIN} /></Benda> : null}
      {t > 22.3 && t < 23.75 ? <Benda z={3} p={lintasan(t, [[22.4, { x: -420, y: 860, r: -24, s: 1.5 }], [22.85, { x: 170, y: 930, s: 1.5, r: 3 }], [23.1, { x: 170, y: 930, s: 1.5, r: 3 }], [23.6, { x: 170, y: 1140, s: 0.7, r: 0 }]])} w={220} h={120}><StrukBensin /></Benda> : null}
      <Benda z={6} p={hp} w={660} h={1360} asal="0 0"><div style={{ transform: `scale(${S_HP})`, transformOrigin: "0 0" }}><HpKas t={t} /></div></Benda>
      <Benda z={9} p={{ x: 530 + 330 * S_HP, y: 510 + 510 * S_HP }} w={1} h={1}><TitikKlik t={t} klik={KLIK_BIAYA} /></Benda>
      <Benda z={9} p={{ x: 530 + 330 * S_HP, y: 510 + 1155 * S_HP }} w={1} h={1}><TitikKlik t={t} klik={SIMPAN} /></Benda>
      {t > 25 ? <Benda z={7} p={{ x: 60, y: 900, s: taruh(t, 25.15, 0.35) }} w={430} h={120}><Plakat w={430} h={120} ukuran={70} merah>−Rp50.000</Plakat></Benda> : null}
    </div>
  );
};

// ───────────────────────── Kejutan: uang berbaris, struk mengisi tempat yang kosong ─────────────────────────

const PAPAN = { x: 60, y: 722, w: 900, baris: 116 } as const;
const HITUNGAN = [29.75, 29.98, 30.2, 30.4, 30.6] as const;
const TIBA = 31.2;
const CAP_COCOK = 31.62;
const S_UANG = 0.68;
const langkah = (b: number) => (b === 0 ? 49 : 126);
const letakUang = (b: number, k: number): Pose => ({ x: PAPAN.x + 26 + k * langkah(b), y: PAPAN.y + 20 + b * PAPAN.baris, s: b === 1 ? 0.55 : S_UANG });

const Baris: React.FC<{ t: number }> = ({ t }) => {
  if (t < 26.5 || t > 34.3) return null;
  const m = maju01(t, 26.75, 0.42);
  const pergi = maju01(t, 33.65, 0.38, cepat);
  const dihitung = PECAHAN.reduce((a, [n, k], b) => a + (t > HITUNGAN[b] + 0.06 ? n * k : 0), 0);
  const kosong = letakUang(1, 4);
  const rayap = t > 30.35 && t < TIBA;
  const struk = lintasan(t, [[30.2, { x: 330, y: 1500, r: -30, s: 0.62 }], [30.5, { x: 420, y: 1230, r: 18, s: 0.62 }], [30.72, { x: 640, y: 1130, r: -16, s: 0.62 }], [30.95, { x: 500, y: 990, r: 16, s: 0.62 }], [TIBA, { ...kosong, r: 0 }]]);
  return (
    <div style={{ position: "absolute", inset: 0, transform: `translateX(${1300 * (1 - m) - 1300 * pergi}px)` }}>
      <MejaRendah y={1380} />
      <Benda p={{ x: 60, y: 510 }} w={435} h={186}><KartuAngka judul="Tercatat" angka={rp(ISI)} w={435} h={186} ukuran={62} /></Benda>
      <Benda p={{ x: 525, y: 510 }} w={435} h={186}><KartuAngka judul="Dihitung" angka={rp(dihitung)} w={435} h={186} ukuran={62} /></Benda>
      <div style={{ position: "absolute", left: PAPAN.x, top: PAPAN.y, width: PAPAN.w, height: PAPAN.baris * 5 + 20, boxSizing: "border-box", borderRadius: 16, backgroundColor: "#0B0834", border: `10px solid ${bahan.logam}`, boxShadow: "0 30px 50px -18px rgba(8,6,40,0.9)" }}>
        {[1, 2, 3, 4].map((i) => <div key={i} style={{ position: "absolute", left: 0, right: 0, top: i * PAPAN.baris - 3, height: 6, backgroundColor: bahan.logamGelap }} />)}
      </div>
      <div style={{ position: "absolute", left: kosong.x, top: kosong.y, width: 220 * 0.55, height: 66, borderRadius: 6, boxSizing: "border-box", border: `5px dashed ${warna.stabilo}`, opacity: t < TIBA ? maju01(t, 29.5, 0.2) * (0.6 + 0.4 * Math.sin(t * 12)) : 0 }} />
      {PECAHAN.flatMap(([n, banyak], b) => Array.from({ length: banyak }, (_, k) => {
        const d = 27.35 + b * 0.3 + k * 0.09;
        if (t < d) return null;
        return <Benda key={`${b}-${k}`} z={2} p={lintasan(t, [[d, { x: 1150, y: 1500, r: 60, s: 0.8 }], [d + 0.38, letakUang(b, k), 90]])} w={220} h={120} asal="0 0"><Lembar n={n} /></Benda>;
      }))}
      {/* jumlah lembar yang diisi admin */}
      {PECAHAN.map(([n, banyak], b) => (
        <Benda key={n} z={3} p={{ x: 806, y: PAPAN.y + 21 + b * PAPAN.baris }} w={128} h={84}>
          <div style={{ ...gayaJudul, width: 128, height: 84, borderRadius: 12, boxSizing: "border-box", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 58, color: warna.navy, backgroundColor: warna.kertas, border: `5px solid ${warna.navyTerang}` }}><span style={{ transform: `scale(${taruh(t, HITUNGAN[b], 0.22)})` }}>{banyak}</span></div>
        </Benda>
      ))}
      {t > 30.2 ? <Benda z={5} p={{ ...struk, s: (struk.s ?? 1) * (1 + 0.5 * Math.sin(maju01(t, TIBA, 0.3) * Math.PI)), y: struk.y + (rayap ? Math.abs(Math.sin(t * 26)) * -12 : 0) }} w={220} h={120} asal={t < TIBA ? "0 0" : "0 0"}><StrukBensin /></Benda> : null}
      <Benda z={6} p={{ x: 280, y: 1086 }} w={480} h={180}><div style={{ textAlign: "center" }}><Cap p={maju01(t, CAP_COCOK - 0.16, 0.18, cepat)} ukuran={106} miring={-7} terang>Cocok</Cap></div></Benda>
    </div>
  );
};

// ───────────────────────── Ajakan ─────────────────────────

const Ajakan: React.FC<{ t: number }> = ({ t }) => {
  if (t < 33.7) return null;
  const m = maju01(t, 33.9, 0.42);
  const buka = 1 - maju01(t, 34.75, 0.35, cepat);
  const malam = maju01(t, 36.6, 0.3);
  return (
    <div style={{ position: "absolute", inset: 0, transform: `translateX(${1200 * (1 - m)}px)` }}>
      <SariPanggung t={t} p={{ x: 90, y: 640, s: 1.4 }} raut="senang" lirik={0.7} />
      <SariPanggung t={t + 1} p={{ x: 576, y: 650, s: 1.4 }} raut="senang" lirik={-0.7} {...RANI} />
      <div style={{ position: "absolute", inset: 0 }}><MejaRendah y={MEJA_Y} /></div>
      <Benda p={{ x: 210, y: 1370 - (160 + 170 * buka) * 0.94, s: 0.94 }} w={640} h={330} asal="0 0"><Laci buka={buka} /></Benda>
      <div style={{ position: "absolute", left: -400, top: -500, width: 1900, height: 2900, backgroundColor: "#0B0834", opacity: 0.34 * malam }} />
    </div>
  );
};

const Panggung: React.FC<{ t: number }> = ({ t }) => {
  const mundur = maju01(t, 36.6, 1.6, halus);
  const getar = sentakan(t, 1.42, 8) + sentakan(t, 5.95, 10) + sentakan(t, 8.75, 12) + sentakan(t, 12.3, 10) + sentakan(t, TIBA, 14) + sentakan(t, CAP_COCOK, 26) + sentakan(t, 35.1, 14);
  return (
    <AbsoluteFill style={{ transform: `translateY(${getar}px) scale(${1 - 0.04 * mundur})`, transformOrigin: "510px 1180px" }}>
      <Hook t={t} />
      <Hitung t={t} />
      <Caranya t={t} />
      <Baris t={t} />
      <Ajakan t={t} />
    </AbsoluteFill>
  );
};

const EFEK: EfekSuara[] = [
  ["sedot", 0.25, 0.3], ["jatuh", 1.38, 0.34, 1.5], ["ketuk", 1.7, 0.34, 1.3], ["ketuk", 1.93, 0.26, 1.4], ["sedot", 2.35, 0.18], ["kertas", 2.7, 0.24], ["saklar", 3.3, 0.42], ["sedot", 3.8, 0.16],
  ...Array.from({ length: 8 }, (_, i) => ["kertas", 4.4 + i * 0.17, 0.24, 1 + (i % 3) * 0.08] as EfekSuara), ["salah", 5.95, 0.34], ...Array.from({ length: 8 }, (_, i) => ["kertas", 7.8 + i * 0.11, 0.24, 1.15 + (i % 3) * 0.08] as EfekSuara), ["salah", 8.75, 0.34, 0.92],
  ["langkah", 9.85, 0.26], ["bip", 11.1, 0.24, 0.8], ["bip", 11.25, 0.24, 0.74], ["cap", 12.32, 0.36, 1.2], ["kertas", 13.0, 0.44], ["ketuk", 13.45, 0.3], ["sedot", 14.95, 0.18],
  ["sedot", 15.35, 0.18], ...MASUK.flatMap((d) => [["saklar", d - 0.22, 0.3], ["kertas", d, 0.36], ["bip", d + 0.38, 0.4, 1.2]] as EfekSuara[]), ["saklar", 20.55, 0.3], ["kertas", 20.8, 0.34], ["sedot", 21.55, 0.24],
  ["saklar", KLIK_BIAYA, 0.46], ["kertas", 22.5, 0.3], ...Array.from({ length: 5 }, (_, i) => ["ketuk", 23.42 + i * 0.11, 0.24, 1.2 + i * 0.05] as EfekSuara), ["saklar", SIMPAN, 0.46, 1.1], ["ketuk", 25.2, 0.32], ["bip", 25.65, 0.36, 0.9], ["sedot", 26.55, 0.18],
  ...Array.from({ length: 14 }, (_, i) => ["kertas", 27.6 + i * 0.12, 0.2, 0.95 + (i % 4) * 0.08] as EfekSuara), ...HITUNGAN.map((d, i) => ["ketuk", d + 0.05, 0.34, 1.1 + i * 0.08] as EfekSuara),
  ...[30.4, 30.62, 30.84, 31.04].map((d, i) => ["kertas", d, 0.28, 1.3 + i * 0.06] as EfekSuara), ["jatuh", TIBA - 0.03, 0.4, 1.3], ["cap", CAP_COCOK, 0.62], ["bip", CAP_COCOK + 0.12, 0.36, 1.3],
  ["sedot", 33.7, 0.18], ["jatuh", 35.02, 0.44], ["saklar", 36.6, 0.42], ["ketuk", 36.95, 0.28],
];

export const UangLaciKurang: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  return (
    <Latar varian="navy">
      <Panggung t={t} />
      <Judul t={t} dari={-1} sampai={2.6} baris={["Uang laci kurang,", "ke mana?"]} stabilo="mana?" ukuran={102} />
      <Judul t={t} dari={2.8} sampai={3.95} baris={["Toko baru tutup"]} ukuran={102} />
      <Judul t={t} dari={4.2} sampai={7.45} baris={["Uang di laci", "kurang Rp50.000"]} stabilo="Rp50.000" ukuran={104} />
      <Judul t={t} dari={7.65} sampai={9.55} baris={["Dihitung lagi,", "tetap kurang"]} ukuran={106} />
      <Judul t={t} dari={9.8} sampai={11.9} baris={["Rani juga", "lupa"]} ukuran={108} />
      <Judul t={t} dari={12.05} sampai={14.95} baris={["Tadi siang", "beli bensin!"]} stabilo="bensin!" ukuran={108} />
      <Judul t={t} dari={15.4} sampai={20.2} baris={["Penjualan tunai", "tercatat otomatis"]} stabilo="otomatis" ukuran={104} />
      <Judul t={t} dari={20.45} sampai={24.1} baris={["Dipakai beli bensin?", "Klik Catat Biaya"]} ukuran={90} />
      <Judul t={t} dari={24.3} sampai={26.55} baris={["Catatannya", "ikut berkurang"]} stabilo="berkurang" ukuran={106} />
      <Judul t={t} dari={26.85} sampai={29.45} baris={["Tutup toko, buka", "Hitung Kas Laci"]} ukuran={106} />
      <Judul t={t} dari={29.65} sampai={31.05} baris={["Isi jumlah", "tiap lembarnya"]} ukuran={106} />
      <Judul t={t} dari={31.2} sampai={33.7} baris={["Cocok atau kurang,", "langsung kelihatan"]} stabilo="langsung" ukuran={92} />
      <Judul t={t} dari={34.0} sampai={A.akhir + 1} baris={["Uang laci terakhir", "dihitung kapan?"]} stabilo="kapan?" ukuran={98} />
      <BarisAjakan t={t} pada={36.9} />
      <Audio src={staticFile("suara/konten/R32-uang-laci-kurang-narasi-laras.mp3")} />
      <DaftarEfek daftar={EFEK} />
      <SisipOutro setelah={DURASI_ISI} />
    </Latar>
  );
};
