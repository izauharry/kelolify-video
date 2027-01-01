/**
 * R44 · "Kak, kok kurang satu?" — naskah: `naskah/R44-kak-kok-kurang-satu.md`.
 * Episode 44 serial "Sehari Jadi Admin PO". Satu jam `t` (detik) mengikuti kata di narasi jadi. Kejutannya: meja Sari
 * naik jadi ruang sidang dengan dus kosong sebagai saksi, lalu foto isi paket turun dari atas sebagai bukti.
 */
import { AbsoluteFill, Audio, staticFile, useCurrentFrame } from "remotion";
import { detik, FPS, gayaBadan, gayaJudul, gayaSemiPadat, tintaPudar, warna } from "../brand";
import { durasiDenganOutro, Latar, LayarHP, SisipOutro } from "../komponen";
import { bahan, Baju, Benda, Hijab, Kardus, lintasan, maju01, TitikKlik, taruh, Uang } from "../komponen/analogi";
import { LenganJangkau } from "./reels/alat";
import { Centang, Gamis, MejaRendah, Plakat } from "./reels/benda";
import { BarisAjakan, cepat, DaftarEfek, type EfekSuara, halus, Judul, KepalaToko, SariPanggung, sentakan, TombolHP } from "./reels/bersama";

/** Akhir isi: narasi `R44-kak-kok-kurang-satu-narasi-laras.mp3` selesai di 37,9 dtk. */
const A = { akhir: 38.3 } as const;
const DURASI_ISI = detik(A.akhir);
export const DURASI_KURANG_SATU = durasiDenganOutro(DURASI_ISI);

const BARANG = ["Gamis", "Tunik", "Khimar"] as const;
const AISYAH = { kerudung: "sage", atasan: "krem" } as const;

/** Isi dus dilihat dari atas, 640 × 440: foto yang diambil sebelum dusnya ditutup. `lingkar[i]` 0..1 = lingkaran di barang ke-i. */
const FotoIsi: React.FC<{ lingkar?: readonly number[]; nama?: boolean; jam?: number }> = ({ lingkar = [0, 0, 0], nama = false, jam = 1 }) => (
  <div style={{ position: "relative", width: 640, height: 440, overflow: "hidden", backgroundColor: "#4A3A78" }}>
    <div style={{ position: "absolute", left: 24, top: 22, width: 592, height: 396, borderRadius: 8, backgroundColor: bahan.kardusTerang }} />
    <div style={{ position: "absolute", left: 54, top: 50, width: 532, height: 340, borderRadius: 6, backgroundColor: bahan.kardusDalam }} />
    <Benda p={{ x: 64, y: 96, s: 1.05, r: -3 }} w={150} h={180}><Baju warnaKain="dusty" /></Benda>
    <Benda p={{ x: 242, y: 96, s: 1.05, r: 2 }} w={150} h={180}><Baju warnaKain="olive" /></Benda>
    <Benda p={{ x: 420, y: 126, s: 1.02, r: -4 }} w={150} h={118}><Hijab warnaKain="krem" /></Benda>
    <svg width="640" height="440" viewBox="0 0 640 440" style={{ position: "absolute", inset: 0 }} aria-hidden>
      {lingkar.map((p, i) => p > 0 ? <ellipse key={i} cx={140 + i * 178} cy={188} rx="90" ry="118" fill="none" stroke={warna.stabilo} strokeWidth="11" strokeLinecap="round" pathLength={1} strokeDasharray={`${p} 1`} /> : null)}
    </svg>
    {nama ? BARANG.map((b, i) => <div key={b} style={{ ...gayaSemiPadat, fontWeight: 700, position: "absolute", left: 60 + i * 178, width: 160, top: 310, textAlign: "center", fontSize: 42, color: warna.kertas, opacity: Math.min(1, lingkar[i] * 2) }}>{b}</div>) : null}
    {jam > 0 ? <div style={{ ...gayaSemiPadat, fontWeight: 700, position: "absolute", right: 24, bottom: 8, padding: "2px 14px", borderRadius: 8, fontSize: 38, color: warna.kertas, backgroundColor: "rgba(8,6,40,0.72)", transform: `scale(${jam})`, transformOrigin: "100% 100%" }}>09.14</div> : null}
  </div>
);

/** Wajah dus di kursi saksi. */
const WajahDus: React.FC<{ t: number }> = ({ t }) => {
  const kedip = Math.max(0, 1 - Math.abs((t % 2.2) - 1.4) / 0.08);
  const lirik = Math.sin(t * 2.4) * 9;
  return (
    <svg width="440" height="360" viewBox="0 0 440 360" style={{ position: "absolute", inset: 0 }} aria-hidden>
      {[160, 280].map((x) => <g key={x}><ellipse cx={x} cy="190" rx="31" ry={34 * (1 - kedip) + 2} fill={warna.kertas} /><circle cx={x + lirik} cy="192" r={15 * (1 - kedip)} fill={warna.tinta} /></g>)}
      <path d="M128 140 L180 152 M312 140 L260 152" stroke={bahan.tulisanKardus} strokeWidth="10" strokeLinecap="round" />
      <path d="M180 284 Q220 254 260 284" fill="none" stroke={bahan.tulisanKardus} strokeWidth="11" strokeLinecap="round" />
    </svg>
  );
};

// ───────────────────────── Dus dibuka: hanya dua yang keluar ─────────────────────────

const BukaDus: React.FC<{ t: number }> = ({ t }) => {
  if (t > 7.5) return null;
  const m2 = maju01(t, 2.1, 0.4, halus);
  const balik = maju01(t, 3.3, 0.5, halus);
  const guncang = t > 4.2 && t < 6.9 ? Math.sin(t * 34) * (t % 1.05 < 0.6 ? 1 : 0.1) : 0;
  const turun = maju01(t, 7.05, 0.4, cepat);
  const kedip = 0.35 + 0.65 * Math.abs(Math.sin(t * 5));
  const dus = { x: 320, y: 872 - 352 * m2, s: 1.15 - 0.15 * m2, r: 180 * balik + guncang * 5 };
  const kertas = lintasan(t, [[4.95, { x: 470, y: 760, r: 0 }], [5.25, { x: 560, y: 900, r: 40 }], [5.55, { x: 420, y: 1040, r: -30 }], [5.9, { x: 452, y: 1194, r: 6 }]]);
  const letak = (i: number) => [{ x: 130 - 30 * m2, y: 620 + 490 * m2, s: 1.28 - 0.1 * m2 }, { x: 465 + 285 * m2, y: 620 + 490 * m2, s: 1.28 - 0.1 * m2 }][i];
  return (
    <div style={{ position: "absolute", inset: 0, transform: `translateY(${1100 * turun}px)` }}>
      {m2 > 0 ? <SariPanggung t={t} p={{ x: 360, y: 875 + 500 * (1 - m2), s: 1.38 }} raut={t > 5.9 ? "kaget" : "lelah"} lirikY={t > 5.3 ? 1 : -1} {...AISYAH} /> : null}
      <MejaRendah y={1300} />
      <Benda z={3} p={dus} w={440} h={360} asal="50% 58%"><Kardus buka={1} judul="PAKET" isi="Butik Aisyah" /></Benda>
      {m2 > 0.5 ? [-1, 1].map((a) => <LenganJangkau key={a} z={4} dari={[540 + a * 150, 1260]} ke={[540 + a * 190 + guncang * 8, 800 + guncang * a * 12]} p={maju01(t, 2.45, 0.35)} baju="krem" tebal={56} lengkung={a * -70} kepal />) : null}
      {[0, 1].map((i) => {
        const p = letak(i);
        const keluar = lintasan(t, [[-0.25 + i * 0.35, { x: 465, y: 900, s: 0.6 }], [0.15 + i * 0.35, { ...p, r: 0 }, 60]]);
        return <Benda key={i} z={t < 0.1 + i * 0.35 ? 1 : 5} p={keluar} w={150} h={180}><Baju warnaKain={i ? "olive" : "dusty"} /></Benda>;
      })}
      {/* tempat barang ketiga: kosong */}
      <Benda p={{ x: 772, y: 606, o: 1 - m2 }} w={180} h={212}>
        <div style={{ ...gayaJudul, width: 180, height: 212, boxSizing: "border-box", borderRadius: 18, border: `8px dashed ${warna.stabilo}`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 120, color: warna.stabilo, opacity: kedip }}>?</div>
      </Benda>
      {t > 4.95 ? <Benda z={6} p={kertas} w={176} h={96}><div style={{ width: 176, height: 96, borderRadius: 4, backgroundColor: warna.kertas, boxShadow: "0 12px 20px -8px rgba(8,6,40,0.8)", padding: "20px 22px", boxSizing: "border-box" }}>{[120, 84, 104].map((w, i) => <div key={i} style={{ width: w, height: 8, marginBottom: 14, borderRadius: 4, backgroundColor: warna.mailerTua }} />)}</div></Benda> : null}
      <Benda z={7} p={{ x: 340, y: 1356, s: taruh(t, 2.6, 0.3) }} w={400} h={92}><Plakat w={400} h={92} ukuran={48}>Butik Aisyah</Plakat></Benda>
    </div>
  );
};

// ───────────────────────── Ruang sidang ─────────────────────────

/** Mimbar kayu, `w` × 560, papan namanya di tengah. */
const Mimbar: React.FC<{ w: number; nama: string; ukuran?: number }> = ({ w, nama, ukuran = 40 }) => (
  <div style={{ position: "relative", width: w, height: 1500 }}>
    <div style={{ position: "absolute", left: -14, right: -14, top: 0, height: 34, borderRadius: 8, backgroundColor: bahan.kardusTerang }} />
    <div style={{ position: "absolute", inset: "34px 0 0", backgroundColor: bahan.kardusGelap }} />
    <div style={{ position: "absolute", left: 24, right: 24, top: 64, height: 300, borderRadius: 10, border: `8px solid ${bahan.kardus}`, boxSizing: "border-box" }} />
    <div style={{ ...gayaSemiPadat, fontWeight: 700, position: "absolute", left: 14, right: 14, top: 164, height: 84, borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center", fontSize: ukuran, whiteSpace: "nowrap", color: warna.tinta, backgroundColor: warna.kertas }}>{nama}</div>
  </div>
);

const Sidang: React.FC<{ t: number }> = ({ t }) => {
  if (t < 7.0 || t > 23 || (t > 15.9 && t < 18.3)) return null;
  const bukti = t > 18.2;
  const naik = bukti ? maju01(t, 18.35, 0.4) : 1;
  const keluar = bukti ? maju01(t, 22.45, 0.4, cepat) : maju01(t, 15.2, 0.4, cepat);
  const m = (i: number) => (bukti ? 1 : taruh(t, 7.25 + i * 0.16, 0.5));
  const dy = bukti ? 200 : 0;
  const foto = lintasan(t, [[18.75, { x: 200, y: -700, r: -7 }], [19.3, { x: 200, y: 488, r: 0 }]]);
  const ayun = t > 19.3 ? Math.sin((t - 19.3) * 7) * 2.4 * Math.exp(-(t - 19.3) * 1.5) : 0;
  const lingkar = [19.45, 19.75, 20.05].map((d) => maju01(t, d, 0.3, halus));
  const tunjuk = maju01(t, 13.3, 0.3) - maju01(t, 14.25, 0.25);
  return (
    <div style={{ position: "absolute", inset: 0, transform: `translateY(${1300 * (1 - naik) + 1300 * keluar + dy}px)` }}>
      {/* lantai ruang sidang */}
      <div style={{ position: "absolute", left: -400, width: 1900, top: 1470, height: 900, backgroundColor: "#120E4A", borderTop: `10px solid ${warna.navyTerang}` }} />
      {/* dus kosong di kursi saksi */}
      <div style={{ position: "absolute", inset: 0, transform: `translateY(${900 * (1 - m(0))}px)` }}>
        <div style={{ position: "absolute", left: 396, top: 760, width: 288, height: 400, borderRadius: "26px 26px 0 0", backgroundColor: "#4A3A78", border: `10px solid ${bahan.kardusGelap}`, boxSizing: "border-box" }} />
        <Benda p={{ x: 320, y: 796 + sentakan(t, 9.75, 10) + sentakan(t, 7.9, 8), s: 0.62, r: Math.sin(t * 3) * 1.5 }} w={440} h={360} asal="50% 100%"><Kardus buka={0.9} judul="" isi="" muka={<WajahDus t={t} />} /></Benda>
        <div style={{ position: "absolute", left: 410, top: 1140 }}><Mimbar w={260} nama="Saksi" /></div>
      </div>
      {/* Sari dan Butik Aisyah */}
      <div style={{ position: "absolute", inset: 0, transform: `translateY(${900 * (1 - m(1))}px)` }}>
        <SariPanggung t={t} p={{ x: 50, y: 690, s: 1.2 }} raut={bukti ? (t > 19.4 ? "senang" : "kaget") : t < 9.6 ? "biasa" : "lelah"} lirik={bukti ? 0.7 : 0.9} lirikY={bukti && t < 22 ? -1 : 0.2} />
        <div style={{ position: "absolute", left: 50, top: 1060 }}><Mimbar w={310} nama="Sari" ukuran={48} /></div>
      </div>
      <div style={{ position: "absolute", inset: 0, transform: `translateY(${900 * (1 - m(2))}px)` }}>
        <SariPanggung t={t + 1} p={{ x: 655, y: 690, s: 1.2 }} raut={tunjuk > 0.3 || (bukti && t < 20) ? "kaget" : bukti ? "biasa" : "lelah"} lirik={-0.9} lirikY={bukti ? -1 : 0.2} {...AISYAH} />
        <div style={{ position: "absolute", left: 655, top: 1060 }}><Mimbar w={310} nama="Butik Aisyah" ukuran={42} /></div>
      </div>
      {/* mau diganti: uangnya pergi dari Sari */}
      {!bukti && t > 11.6 && t < 13.3 ? [0, 1, 2].map((i) => {
        const p = lintasan(t, [[11.7 + i * 0.2, { x: 130, y: 1000, r: -8 }], [12.45 + i * 0.2, { x: 700, y: 985 - i * 14, r: 6 - i * 5 }, 150]]);
        return t > 11.7 + i * 0.2 ? <Benda key={i} z={8} p={{ ...p, o: 1 - maju01(t, 13.05, 0.2) }} w={220} h={120}><Uang nominal="50.000" /></Benda> : null;
      }) : null}
      {/* mau dibantah: telunjuknya ditarik lagi */}
      <LenganJangkau z={9} dari={[330, 1050]} ke={[610, 930]} p={tunjuk} tebal={58} lengkung={-40} />
      {/* bukti turun dari atas */}
      {bukti && t > 18.7 ? (
        <div style={{ position: "absolute", inset: 0, transform: `translateY(${-dy}px)`, zIndex: 20 }}>
          <div style={{ position: "absolute", left: 540 - 320, top: foto.y - 20, width: 640, transform: `rotate(${foto.r + ayun}deg)`, transformOrigin: "320px -500px" }}>
            <div style={{ width: 680, marginLeft: -20, padding: 20, boxSizing: "border-box", borderRadius: 6, backgroundColor: warna.kertas, boxShadow: "0 40px 60px -20px rgba(8,6,40,0.9)" }}><FotoIsi nama lingkar={lingkar} jam={taruh(t, 20.6, 0.35)} /></div>
          </div>
        </div>
      ) : null}
    </div>
  );
};

// ───────────────────────── Caranya: Foto Isi Paket sebelum dus ditutup ─────────────────────────

const Potret: React.FC<{ t: number }> = ({ t }) => {
  if (t < 15.3 || t > 19.1) return null;
  const m = maju01(t, 15.45, 0.45) - maju01(t, 18.55, 0.4, cepat);
  const kilat = t > 18.28 ? 1 - maju01(t, 18.32, 0.4) : 0;
  return (
    <>
      <div style={{ position: "absolute", inset: 0, transform: `translateY(${1500 * (1 - m)}px)` }}>
        <Benda p={{ x: 180, y: 520, s: 1.09 }} w={660} h={1360} asal="0 0">
          <LayarHP jam="09.14" latarLayar={warna.mailer}>
            <KepalaToko judul="Scan Packing" />
            <div style={{ padding: "24px 20px", color: warna.tinta }}>
              <div style={{ borderRadius: 18, backgroundColor: warna.kertas, padding: "22px 24px 26px" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 18 }}>
                  <span style={{ ...gayaJudul, fontSize: 46, color: warna.navy }}>Foto Isi Paket</span>
                  <span style={{ ...gayaSemiPadat, fontSize: 38, color: tintaPudar(0.7) }}>{t > 18.35 ? "1/5" : "0/5"}</span>
                </div>
                <div style={{ position: "relative", width: 536, height: 369, overflow: "hidden", borderRadius: 12 }}>
                  <div style={{ transform: "scale(0.8375)", transformOrigin: "0 0" }}><FotoIsi jam={0} /></div>
                  <svg width="536" height="369" viewBox="0 0 536 369" style={{ position: "absolute", inset: 0 }} aria-hidden><path d="M24 76 V24 H76 M460 24 H512 V76 M512 293 V345 H460 M76 345 H24 V293" fill="none" stroke={warna.kertas} strokeWidth="9" strokeLinecap="round" /></svg>
                </div>
                <div style={{ position: "relative", marginTop: 22 }}>
                  <TombolHP tinggi={106}>Ambil Foto</TombolHP>
                  <div style={{ position: "absolute", left: 268, top: 62 }}><TitikKlik t={t} klik={18.25} /></div>
                </div>
              </div>
            </div>
          </LayarHP>
        </Benda>
      </div>
      {kilat > 0 ? <AbsoluteFill style={{ backgroundColor: warna.kertas, opacity: 0.94 * kilat, zIndex: 50 }} /> : null}
    </>
  );
};

// ───────────────────────── Foto yang sama di dua HP ─────────────────────────

const DuaHp: React.FC<{ t: number }> = ({ t }) => {
  if (t < 22.5 || t > 27.8) return null;
  const pergi = maju01(t, 27.2, 0.42, cepat);
  const isi = (pembeli: boolean) => {
    const mulai = pembeli ? 25.3 : 23.3;
    return (
      <LayarHP jam={pembeli ? "16.20" : "16.18"} latarLayar={warna.mailer} tinggi={1180}>
        <KepalaToko judul={pembeli ? "Pengiriman" : "Detail Pengiriman"} />
        <div style={{ margin: "26px 18px", padding: "24px 20px 30px", borderRadius: 18, backgroundColor: warna.kertas, color: warna.tinta }}>
          <div style={{ ...gayaJudul, fontSize: 56, color: warna.navy, marginBottom: 20 }}>Foto Isi Paket</div>
          <div style={{ width: 548, height: 377, overflow: "hidden", borderRadius: 12 }}><div style={{ transform: "scale(0.856)", transformOrigin: "0 0" }}><FotoIsi nama lingkar={[0, 1, 2].map((i) => maju01(t, mulai + i * 0.35, 0.3, halus))} /></div></div>
          <div style={{ ...gayaBadan, fontWeight: 600, fontSize: 44, lineHeight: 1.3, marginTop: 24, color: tintaPudar(0.8) }}>{pembeli ? "Difoto admin sebelum dus ditutup." : "Difoto oleh Sari, 09.14"}</div>
        </div>
      </LayarHP>
    );
  };
  return (
    <div style={{ position: "absolute", inset: 0, transform: `translateY(${1400 * pergi}px)` }}>
      {[false, true].map((pembeli, i) => {
        const m = taruh(t, pembeli ? 24.6 : 22.75, 0.5);
        const tengah = pembeli ? 0 : (1 - maju01(t, 24.45, 0.45, halus)) * 226;
        return (
          <div key={i}>
            <Benda p={{ x: (pembeli ? 528 : 76) + tengah, y: 640 + 1300 * (1 - m), s: 0.645 }} w={660} h={1180} asal="0 0">{isi(pembeli)}</Benda>
            <Benda p={{ x: (pembeli ? 560 : 108) + tengah, y: 530, s: taruh(t, pembeli ? 24.95 : 23.1, 0.3) }} w={362} h={84}><Plakat w={362} h={84} ukuran={46} navy>{pembeli ? "Butik Aisyah" : "Sari"}</Plakat></Benda>
          </div>
        );
      })}
    </div>
  );
};

// ───────────────────────── Khimarnya terselip ─────────────────────────

const Ketemu: React.FC<{ t: number }> = ({ t }) => {
  if (t < 27.2 || t > 33.5) return null;
  const m = maju01(t, 27.4, 0.45);
  const pergi = maju01(t, 32.95, 0.42, cepat);
  const angkat = maju01(t, 28.35, 0.5, halus);
  const kibas = t > 28.85 && t < 29.7 ? Math.sin((t - 28.85) * 22) * 6 * (1 - (t - 28.85) / 0.85) : 0;
  const khimar = lintasan(t, [[29.3, { x: 470, y: 900, r: 0, s: 0.9 }], [29.62, { x: 560, y: 1020, r: 24, s: 1.1 }], [30.0, { x: 465, y: 1196, r: 0, s: 1.35 }]]);
  const senang = t > 30.15;
  const lompat = senang ? Math.abs(Math.sin((t - 30.15) * 6)) * 24 * Math.max(0, 1 - (t - 30.15) / 2.2) : 0;
  return (
    <div style={{ position: "absolute", inset: 0, transform: `translate(${-1300 * pergi}px, ${1200 * (1 - m)}px)` }}>
      <SariPanggung t={t} p={{ x: 40, y: 880 - lompat, s: 1.25 }} raut={senang ? "senang" : t > 29.3 ? "kaget" : "biasa"} lirik={0.9} lirikY={t > 29.4 ? 0.9 : 0} />
      <SariPanggung t={t + 1} p={{ x: 715, y: 880 - lompat * 0.8, s: 1.25 }} raut={senang ? "senang" : t > 29.3 ? "kaget" : "biasa"} lirik={-0.9} lirikY={t > 29.4 ? 0.9 : 0} {...AISYAH} />
      <MejaRendah y={1300} />
      {/* gamis dilipat, lalu dibentangkan */}
      {angkat < 0.3
        ? <Benda z={4} p={{ x: 465, y: 1120 - 500 * angkat, s: 1.5 + angkat }} w={150} h={180} asal="50% 100%"><Baju warnaKain="dusty" /></Benda>
        : <Benda z={4} p={{ x: 340, y: 560 + 300 * (1 - angkat), s: 1.36 * (0.55 + 0.45 * angkat), r: kibas }} w={400} h={453} asal="50% 10%"><Gamis w={400} warnaKain="dusty" /></Benda>}
      {angkat > 0.1 ? [-1, 1].map((a) => <LenganJangkau key={a} z={5} dari={a < 0 ? [300, 1240] : [780, 1240]} ke={[540 + a * 128, 722 + kibas * a * 2]} p={angkat} baju={a > 0 ? "krem" : undefined} tebal={54} lengkung={a * -60} kepal />) : null}
      {t > 29.3 ? <Benda z={6} p={khimar} w={150} h={118} asal="50% 100%"><Hijab warnaKain="krem" /></Benda> : null}
      <Benda z={7} p={{ x: 370, y: 1356, s: taruh(t, 30.35, 0.32) }} w={340} h={96}><Plakat w={340} h={96} ukuran={54}>Khimar <Centang s={58} /></Plakat></Benda>
    </div>
  );
};

// ───────────────────────── Ajakan: difoto dulu, baru dilakban ─────────────────────────

const Berikutnya: React.FC<{ t: number }> = ({ t }) => {
  if (t < 32.9) return null;
  const m = maju01(t, 33.1, 0.45);
  const tutup = maju01(t, 35.25, 0.35, halus);
  const kilat = t > 34.55 ? 1 - maju01(t, 34.58, 0.35) : 0;
  const hp = taruh(t, 33.9, 0.35) - maju01(t, 35.0, 0.3);
  const cetak = lintasan(t, [[34.7, { x: 305, y: 440, s: 0.25 }], [35.15, { x: 432, y: 934, s: 0.26, r: 4 }, 60]]);
  return (
    <div style={{ position: "absolute", inset: 0, transform: `translateX(${1300 * (1 - m)}px)` }}>
      <SariPanggung t={t} p={{ x: 30, y: 860, s: 1.3 }} raut="senang" lirik={t > 36.2 ? 0 : 0.9} lirikY={t > 36.2 ? 0 : 0.5} />
      <MejaRendah y={1300} />
      <Benda z={3} p={{ x: 410, y: 940 + sentakan(t, 35.6, 6), s: 0.98 }} w={440} h={360} asal="50% 100%">
        <Kardus buka={1 - tutup} judul="PAKET" isi="Rumah Sekar">
          {tutup < 0.9 ? <><Benda p={{ x: 70, y: 10, s: 0.9 }} w={150} h={180}><Baju warnaKain="navy" /></Benda><Benda p={{ x: 220, y: 16, s: 0.9 }} w={150} h={180}><Baju warnaKain="maroon" /></Benda></> : null}
        </Kardus>
      </Benda>
      {/* HP dipegang di atas dus */}
      {hp > 0 ? (
        <>
          <Benda z={6} p={{ x: 530, y: 610 - 60 * (1 - hp), o: hp }} w={230} h={150}>
            <div style={{ width: 230, height: 134, borderRadius: 24, border: "9px solid #0E0D12", boxSizing: "border-box", backgroundColor: "#3A3566", position: "relative" }}><div style={{ position: "absolute", left: 20, top: 20, width: 56, height: 56, borderRadius: 18, backgroundColor: "#0E0D12" }}><div style={{ position: "absolute", left: 13, top: 13, width: 30, height: 30, borderRadius: 15, backgroundColor: warna.navyTerang }} /></div></div>
          </Benda>
          <LenganJangkau z={7} dari={[290, 1210]} ke={[530, 715]} p={hp} tebal={56} lengkung={-90} kepal />
        </>
      ) : null}
      {t > 34.7 ? <Benda z={8} p={cetak} w={680} h={480} asal="50% 50%"><div style={{ width: 680, height: 480, padding: 20, boxSizing: "border-box", borderRadius: 10, backgroundColor: warna.kertas }}><div style={{ position: "relative", width: 640, height: 440, overflow: "hidden", backgroundColor: bahan.kardusDalam }}><Benda p={{ x: 120, y: 120, s: 1.7 }} w={150} h={180}><Baju warnaKain="navy" /></Benda><Benda p={{ x: 370, y: 120, s: 1.7 }} w={150} h={180}><Baju warnaKain="maroon" /></Benda></div></div></Benda> : null}
      {kilat > 0 ? <AbsoluteFill style={{ backgroundColor: warna.kertas, opacity: 0.7 * kilat, zIndex: 40 }} /> : null}
    </div>
  );
};

const Panggung: React.FC<{ t: number }> = ({ t }) => {
  const mundur = maju01(t, 35.8, 1.7, halus);
  const getar = sentakan(t, 7.75, 12) + sentakan(t, 19.3, 9);
  return (
    <AbsoluteFill style={{ transform: `translateY(${getar}px) scale(${1 - 0.04 * mundur})`, transformOrigin: "510px 1100px" }}>
      <BukaDus t={t} />
      <Sidang t={t} />
      <Potret t={t} />
      <DuaHp t={t} />
      <Ketemu t={t} />
      <Berikutnya t={t} />
    </AbsoluteFill>
  );
};

const EFEK: EfekSuara[] = [
  ["kertas", 0.05, 0.4], ["kertas", 0.4, 0.4], ["salah", 0.98, 0.26], ["sedot", 2.1, 0.2], ["sedot", 3.3, 0.26, 0.9], ["ketuk", 4.25, 0.26, 0.8], ["ketuk", 4.5, 0.22, 0.9], ["ketuk", 5.3, 0.26, 0.8], ["kertas", 5.1, 0.26, 1.2], ["ketuk", 5.9, 0.2, 1.3],
  ["sedot", 7.05, 0.24], ["jatuh", 7.65, 0.5, 0.9], ["jatuh", 7.82, 0.4, 1], ["salah", 9.8, 0.24], ["kertas", 11.75, 0.3], ["kertas", 11.95, 0.26], ["kertas", 12.15, 0.24], ["sedot", 13.3, 0.24, 1.2], ["sedot", 14.25, 0.2, 0.9],
  ["sedot", 15.35, 0.26], ["ketuk", 18.25, 0.4], ["saklar", 18.3, 0.6, 0.8], ["sedot", 18.8, 0.28, 0.8], ["cap", 19.3, 0.45], ["ketuk", 19.5, 0.24, 1.2], ["ketuk", 19.8, 0.24, 1.3], ["ketuk", 20.1, 0.24, 1.4], ["bip", 20.65, 0.32, 1.2],
  ["sedot", 22.55, 0.24], ["ketuk", 23.1, 0.26], ["sedot", 24.6, 0.24], ["ketuk", 24.95, 0.26], ["sedot", 27.25, 0.24], ["kertas", 28.4, 0.4], ["kertas", 28.95, 0.3, 1.2], ["jatuh", 30.0, 0.3, 1.4], ["bip", 30.4, 0.36, 1.2],
  ["sedot", 33.0, 0.22], ["saklar", 34.56, 0.55, 0.8], ["kertas", 34.75, 0.3], ["jatuh", 35.58, 0.34, 1.2],
];

export const KakKokKurangSatu: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  return (
    <Latar varian="navy">
      <Panggung t={t} />
      <Judul t={t} dari={-1} sampai={2.1} baris={["Kak, kok", "kurang satu?"]} stabilo="satu?" ukuran={112} />
      <Judul t={t} dari={2.3} sampai={4.2} baris={["Paketnya", "baru dibuka"]} ukuran={106} />
      <Judul t={t} dari={4.3} sampai={7.1} baris={["Pesan tiga,", "ketemu cuma dua"]} ukuran={100} />
      <Judul t={t} dari={7.5} sampai={9.55} baris={["Seingat Sari,", "sudah lengkap"]} ukuran={106} />
      <Judul t={t} dari={9.7} sampai={11.35} baris={["Tapi buktinya", "tidak ada"]} ukuran={106} />
      <Judul t={t} dari={11.48} sampai={13.1} baris={["Mau diganti,", "rugi"]} ukuran={106} />
      <Judul t={t} dari={13.24} sampai={15.15} baris={["Mau dibantah,", "tidak enak"]} ukuran={106} />
      <Judul t={t} dari={15.55} sampai={18.28} baris={["Sebelum ditutup,", "Foto Isi Paket"]} ukuran={100} />
      <Judul t={t} dari={19.2} sampai={22.55} baris={["Isinya kelihatan,", "jamnya tercatat"]} ukuran={98} />
      <Judul t={t} dari={22.85} sampai={24.5} baris={["Fotonya tersimpan", "di paket itu"]} ukuran={98} />
      <Judul t={t} dari={24.68} sampai={27.3} baris={["Reseller juga", "bisa lihat"]} ukuran={106} />
      <Judul t={t} dari={27.5} sampai={28.85} baris={["Dicek lagi", "sama-sama"]} ukuran={106} />
      <Judul t={t} dari={28.95} sampai={30.95} baris={["Khimarnya", "terselip di gamis"]} ukuran={104} />
      <Judul t={t} dari={31.07} sampai={33.0} baris={["Tidak ada yang", "perlu diganti"]} ukuran={106} />
      <Judul t={t} dari={33.2} sampai={A.akhir + 1} baris={["Difoto dulu", "sebelum ditutup?"]} ukuran={104} />
      <BarisAjakan t={t} pada={35.97} />
      <Audio src={staticFile("suara/konten/R44-kak-kok-kurang-satu-narasi-laras.mp3")} />
      <DaftarEfek daftar={EFEK} />
      <SisipOutro setelah={DURASI_ISI} />
    </Latar>
  );
};
