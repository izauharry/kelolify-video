/**
 * R53 · Link di bio cuma ke WA? — naskah: `naskah/R53-link-di-bio-cuma-ke-wa.md`.
 * Satu jam `t` (detik) mengikuti kata di narasi jadi. Kejutannya: mesin minuman yang tombolnya cuma satu memutar panelnya dan
 * memperlihatkan tombol untuk tiap tujuan. Nama Instagram dan TikTok hanya di teks, tanpa logo.
 */
import { detik, gayaBadan, gayaJudul, gayaSemiPadat, tintaPudar, warna } from "../brand";
import { durasiDenganOutro } from "../komponen";
import { Benda, Kardus, lintasan, maju01, Orang, taruh, TitikKlik, type WarnaKain } from "../komponen/analogi";
import { LenganJangkau } from "./reels/alat";
import { Gamis, MejaRendah } from "./reels/benda";
import { ChatBesar, type EfekSuara, halus, KepalaToko, lurus, SariPanggung, sentakan, TombolHP } from "./reels/bersama";
import { Adegan, HpDi, RakitReels } from "./reels/panggung";

const AKHIR = 37.3;
export const DURASI_LINK_BIO = durasiDenganOutro(detik(AKHIR));

/** Katalog kecil, 130 × 160. */
const Katalog: React.FC<{ w?: number }> = ({ w = 130 }) => (
  <div style={{ width: w, height: w * 1.25, borderRadius: 8, backgroundColor: warna.kertas, borderLeft: `${w * 0.09}px solid ${warna.navyTerang}`, boxSizing: "border-box", boxShadow: "0 14px 24px -10px rgba(8,6,40,0.8)", display: "flex", flexDirection: "column", alignItems: "center", paddingTop: w * 0.06 }}><div style={{ ...gayaJudul, fontSize: w * 0.18, color: warna.navy }}>Katalog</div><Gamis w={w * 0.66} warnaKain="dusty" /></div>
);
const TiketPo: React.FC<{ w?: number }> = ({ w = 150 }) => (
  <div style={{ width: w, height: w * 0.62, borderRadius: 10, backgroundColor: warna.stabilo, boxShadow: "0 14px 24px -10px rgba(8,6,40,0.8)", ...gayaJudul, fontSize: w * 0.25, lineHeight: 1.05, color: warna.tinta, display: "flex", alignItems: "center", justifyContent: "center", textAlign: "center" }}>PO<br />Buka</div>
);
const Gelembung: React.FC<{ w?: number }> = ({ w = 120 }) => (
  <svg width={w} height={w * 0.85} viewBox="0 0 120 102" style={{ display: "block", overflow: "visible", filter: "drop-shadow(0 12px 10px rgba(8,6,40,0.45))" }} aria-hidden><path d="M20 4 H100 Q116 4 116 20 V62 Q116 78 100 78 H48 L22 100 V78 H20 Q4 78 4 62 V20 Q4 4 20 4 Z" fill="#25D366" />{[36, 60, 84].map((x) => <circle key={x} cx={x} cy="41" r="8" fill={warna.tinta} />)}</svg>
);

const TOMBOL = ["Katalog", "PO Buka", "Chat Admin"] as const;
/** Mesin minuman, 520 × 800. `putar` 0..1 membalik panel dari satu tombol ke tiga tombol. */
const Mesin: React.FC<{ t: number; putar: number; tampil?: number[]; tekan?: number; nyala?: boolean; papan?: number; isi?: React.ReactNode }> = ({ t, putar, tampil = [1, 1, 1], tekan = -1, nyala, papan = 0, isi }) => {
  const sx = Math.abs(Math.cos(putar * Math.PI));
  const baru = putar > 0.5;
  return (
    <div style={{ position: "relative", width: 520, height: 800 }}>
      <svg width="520" height="800" viewBox="0 0 520 800" style={{ position: "absolute", inset: 0, overflow: "visible" }} aria-hidden>
        <ellipse cx="260" cy="792" rx="290" ry="16" fill="rgba(8,6,40,0.5)" />
        <rect x="0" y="0" width="520" height="790" rx="30" fill="#574FCB" /><rect x="0" y="0" width="520" height="790" rx="30" fill="none" stroke={nyala ? warna.stabilo : warna.navyTerang} strokeWidth="12" />
        <rect x="454" y="20" width="40" height="750" rx="10" fill="#463FB3" />
        <rect x="70" y="640" width="360" height="118" rx="16" fill={warna.navyGelap} /><rect x="70" y="640" width="360" height="26" rx="10" fill="#1D1870" />
      </svg>
      <div style={{ ...gayaJudul, position: "absolute", left: 36, top: 30, width: 410, height: 84, borderRadius: 14, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 50, backgroundColor: nyala ? warna.stabilo : warna.navyGelap, color: nyala ? warna.tinta : warna.kertas }}>Link di bio</div>
      <div style={{ position: "absolute", left: 36, top: 136, width: 410, height: 480, transform: `scaleX(${Math.max(0.02, sx)})`, borderRadius: 18, backgroundColor: baru ? warna.navyLembut : "#FFFFFF", border: `8px solid ${warna.navyGelap}`, boxSizing: "border-box" }}>
        {baru ? TOMBOL.map((n, i) => (
          <div key={n} style={{ position: "absolute", left: 16, top: 16 + i * 148, width: 362, height: 132, borderRadius: 16, backgroundColor: tekan === i ? warna.stabilo : warna.kertas, border: `5px solid ${warna.navyTerang}`, boxSizing: "border-box", display: "flex", alignItems: "center", gap: 16, padding: "0 14px", transform: `scale(${(tampil[i] ?? 0) * (tekan === i ? 0.95 : 1)})` }}>
            <div style={{ width: 92, display: "flex", justifyContent: "center" }}>{i === 0 ? <Katalog w={76} /> : i === 1 ? <TiketPo w={92} /> : <Gelembung w={84} />}</div>
            <div style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 42, color: warna.tinta, whiteSpace: "nowrap" }}>{n}</div>
          </div>
        )) : (
          <div style={{ position: "absolute", left: 62, top: 84, width: 270, height: 270, borderRadius: 140, backgroundColor: "#1FAF55", boxShadow: "0 16px 0 #137A3A" }}><div style={{ width: 270, height: 270, borderRadius: 140, backgroundColor: "#25D366", transform: `translateY(${tekan === 9 ? 14 : 0}px)`, display: "flex", alignItems: "center", justifyContent: "center", ...gayaJudul, fontSize: 120, color: warna.tinta }}>WA</div></div>
        )}
      </div>
      <div style={{ position: "absolute", left: 70, top: 640, width: 360, height: 118, overflow: "hidden", borderRadius: 16 }}>{isi}</div>
      {papan > 0 ? <div style={{ ...gayaSemiPadat, fontWeight: 700, position: "absolute", left: -30, top: -96, width: 580, height: 84, borderRadius: 14, backgroundColor: warna.kertas, color: warna.navy, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 38, transform: `scale(${papan})`, transformOrigin: "50% 100%", boxShadow: "0 14px 26px -10px rgba(8,6,40,0.8)" }}>Bio Instagram & TikTok</div> : null}
      <span style={{ display: "none" }}>{t}</span>
    </div>
  );
};

const TEKAN1 = [0.5, 1.15, 1.75];
const Hook: React.FC<{ t: number }> = ({ t }) => {
  const k = TEKAN1.some((d) => t > d && t < d + 0.18);
  return (
    <Adegan t={t} dari={-1} sampai={2.35}>
      <MejaRendah y={1400} />
      <Benda p={{ x: 120, y: 520 + TEKAN1.reduce((n, d) => n + sentakan(t, d + 0.1, 4), 0), s: 1.1 }} w={520} h={800} asal="0 0"><Mesin t={t} putar={0} tekan={k ? 9 : -1} isi={TEKAN1.map((d, i) => t > d + 0.15 ? <div key={d} style={{ position: "absolute", left: 20 + i * 115, top: -110 + 122 * maju01(t, d + 0.15, 0.25) }}><Gelembung w={110} /></div> : null)} /></Benda>
      <LenganJangkau z={6} dari={[1160, 1560]} ke={[405 + 30 * (k ? -1 : 0), 890]} p={0.9 + 0.1 * (k ? 1 : 0)} tebal={80} baju="olive" lengkung={-60} />
    </Adegan>
  );
};

const ANTRE: [WarnaKain, WarnaKain, string, number][] = [["olive", "krem", "Lihat katalog?", 5.0], ["mocca", "sage", "Ikut PO?", 6.8]];
/** Gelembung yang menggelinding ke meja Sari: detik berangkat dan letak akhirnya. */
const GULIR: [number, number, number][] = [[6.45, 690, 1180], [8.05, 800, 1186], [8.5, 745, 1086], [9.7, 860, 1096], [10.1, 640, 1100], [10.6, 800, 1000], [11.0, 700, 1006], [13.0, 850, 910], [14.1, 740, 920]];
const LEMPAR: [number, 0 | 1][] = [[12.15, 0], [13.35, 1], [14.3, 0]];
const Antre: React.FC<{ t: number }> = ({ t }) => {
  const geser = maju01(t, 9.1, 0.5, halus);
  const tekan = [6.3, 7.9, 9.5, 10.4, 12.9, 14.0].some((d) => t > d && t < d + 0.18);
  return (
    <Adegan t={t} dari={2.4} sampai={15.7} keluar="bawah">
      <MejaRendah y={1300} />
      <Benda p={{ x: 60 - 40 * geser, y: 560 + (1 - geser) * 20, s: 0.92 - 0.14 * geser }} w={520} h={800} asal="0 0"><Mesin t={t} putar={0} tekan={tekan ? 9 : -1} isi={tekan ? <div style={{ position: "absolute", left: 130, top: 4 }}><Gelembung w={110} /></div> : null} /></Benda>
      {ANTRE.map(([k, b, s, d], i) => {
        const masuk = lintasan(t, [[2.7 + i * 0.35, { x: 1150, y: 0 }], [3.3 + i * 0.35, { x: 560 + i * 190, y: 0 }], [9.1, { x: 560 + i * 190, y: 0 }], [9.6, { x: 1200 + i * 190, y: 0 }]]);
        return (
          <div key={s}>
            <Benda z={2} p={{ x: masuk.x, y: 1060 - 8 * Math.abs(Math.sin(t * 5 + i)), s: 1 }} w={220} h={250}><Orang warnaKain={k} baju={b} /></Benda>
            {t < 9.5 ? <Benda z={6} p={{ x: 560 + i * 20, y: 690 + i * 150, s: taruh(t, d, 0.3), o: 1 - geser }} w={380} h={120} asal="70% 100%"><ChatBesar pesan={s} w={i ? 300 : 390} ukuran={46} /></Benda> : null}
          </div>
        );
      })}
      {geser > 0 ? <SariPanggung t={t} p={{ x: 620 + 500 * (1 - geser), y: 850, s: 1.35 }} raut={t < 11.8 ? "kaget" : "lelah"} lirik={t < 11.8 ? -0.7 : -0.5} lirikY={0.6} /> : null}
      {geser > 0 ? <div style={{ position: "relative", zIndex: 3 }}><MejaRendah y={1300} /></div> : null}
      {GULIR.map(([d, x, y], i) => {
        if (t < d) return null;
        const g = geser > 0 || d > 9 ? { x: x - 40, y: y + 80 } : { x: 1250, y: 1210 };
        const p = lintasan(t, [[d, { x: 250, y: 1120, r: 0 }], [d + 0.6, { ...g, r: 360 * (d < 9 && geser === 0 ? 1 : 1) }, 60]]);
        return <Benda key={d} z={5 + i} p={p} w={130} h={110}><Gelembung w={130} /></Benda>;
      })}
      {LEMPAR.map(([d, jenis], i) => {
        const p = lintasan(t, [[d, { x: 620, y: 1010, r: 0 }], [d + 0.5, { x: 60 + i * 20, y: 1240, r: -380 }, 260], [d + 0.8, { x: -240, y: 1330, r: -420 }]]);
        return t > d ? <Benda key={d} z={20} p={p} w={150} h={180}>{jenis ? <TiketPo w={170} /> : <Katalog w={150} />}</Benda> : null;
      })}
      {LEMPAR.map(([d, jenis], i) => <Benda key={d} z={21} p={{ x: 62 + i * 300, y: 1400, s: taruh(t, d + 0.05, 0.3) }} w={290} h={80}><div style={{ ...gayaSemiPadat, fontWeight: 700, width: 290, height: 80, borderRadius: 12, backgroundColor: i === 2 ? warna.stabilo : warna.kertas, fontSize: 38, display: "flex", alignItems: "center", justifyContent: "center", color: warna.tinta }}>{jenis ? "Link PO" : i ? "Katalog lagi" : "Katalog"}</div></Benda>)}
      {t > 11.9 ? <LenganJangkau z={19} dari={[700, 1270]} ke={[630, 1060 - 60 * Math.abs(Math.sin((t - 12.15) * 3))]} p={maju01(t, 11.95, 0.2)} tebal={50} lengkung={-40} /> : null}
    </Adegan>
  );
};

/** Panel berputar, lalu Publikasikan dari HP. */
const Susun: React.FC<{ t: number }> = ({ t }) => {
  const putar = maju01(t, 17.15, 0.75, halus);
  const hp = maju01(t, 22.15, 0.5, halus) * (1 - maju01(t, 24.2, 0.45, halus));
  const nyala = t > 23.05;
  const tampil = [19.25, 19.95, 21.35].map((d) => taruh(t, d, 0.35));
  return (
    <Adegan t={t} dari={15.8} sampai={26.9} masuk="bawah">
      <MejaRendah y={1400} />
      <Benda p={{ x: 224 + 330 * hp, y: 560 + 50 * maju01(t, 24.2, 0.45, halus) + sentakan(t, 17.9, 7), s: 1.08 - 0.12 * maju01(t, 24.2, 0.45, halus) - 0.26 * hp }} w={520} h={800} asal="0 0"><Mesin t={t} putar={putar} tampil={tampil} nyala={nyala} papan={taruh(t, 24.65, 0.4)} tekan={t > 19.25 && t < 19.5 ? 0 : t > 19.95 && t < 20.2 ? 1 : t > 21.35 && t < 21.6 ? 2 : -1} /></Benda>
      {nyala ? [0, 1, 2, 3, 4, 5].map((i) => { const u = maju01(t, 23.05, 0.6, lurus); const a = (i / 6) * Math.PI * 2; return u < 1 ? <div key={i} style={{ position: "absolute", left: 780 + Math.cos(a) * 330 * u, top: 900 + Math.sin(a) * 400 * u, width: 22, height: 22, borderRadius: 11, backgroundColor: warna.stabilo, opacity: 1 - u }} /> : null; }) : null}
      {hp > 0 ? (
        <HpDi x={50 - 700 * (1 - hp)} y={530} s={0.7} z={6}>
          <KepalaToko judul="Link Bio" />
          <div style={{ padding: "30px 30px" }}>
            {TOMBOL.map((n) => <div key={n} style={{ ...gayaSemiPadat, fontWeight: 700, height: 124, borderRadius: 16, backgroundColor: warna.kertas, border: `4px solid ${warna.mailerTua}`, boxSizing: "border-box", display: "flex", alignItems: "center", gap: 24, padding: "0 28px", marginBottom: 20, fontSize: 48, color: warna.tinta }}><svg width="30" height="40" viewBox="0 0 30 40" aria-hidden>{[0, 1, 2].flatMap((a) => [0, 1].map((b) => <circle key={`${a}${b}`} cx={6 + b * 18} cy={6 + a * 14} r="4.5" fill={tintaPudar(0.4)} />))}</svg>{n}</div>)}
            <TombolHP tinggi={140} style={{ marginTop: 40, fontSize: 56, position: "relative" }}>Publikasikan<div style={{ position: "absolute", left: 300, top: 70 }}><TitikKlik t={t} klik={23.0} /></div></TombolHP>
          </div>
        </HpDi>
      ) : null}
    </Adegan>
  );
};

const PILIH: [number, number, WarnaKain, WarnaKain][] = [[27.3, 0, "olive", "krem"], [27.85, 1, "mocca", "sage"], [28.4, 0, "sage", "dusty"]];
const AKHIRAN = [48, 31, 12];
const Statistik: React.FC<{ t: number }> = ({ t }) => {
  const hp = maju01(t, 28.95, 0.5, halus);
  const isi = maju01(t, 29.75, 1.1, halus);
  const juara = taruh(t, 31.05, 0.35);
  const aktif = PILIH.find(([d]) => t > d && t < d + 0.3);
  return (
    <Adegan t={t} dari={27.0} sampai={32.4}>
      <MejaRendah y={1400} />
      <Benda p={{ x: 90 - 700 * hp, y: 600, s: 1 }} w={520} h={800} asal="0 0"><Mesin t={t} putar={1} nyala tekan={aktif ? aktif[1] : -1} isi={aktif ? <div style={{ position: "absolute", left: 120, top: 6 }}>{aktif[1] ? <TiketPo w={150} /> : <Katalog w={88} />}</div> : null} /></Benda>
      {PILIH.map(([d, , k, b], i) => <Benda key={d} z={3} p={lintasan(t, [[26.9, { x: 620 + i * 150, y: 1150 }], [d + 0.15, { x: 600, y: 1150 }], [d + 0.65, { x: 1200, y: 1150 }, 40]])} w={220} h={250}><Orang warnaKain={k} baju={b} /></Benda>)}
      {hp > 0 ? (
        <>
          <SariPanggung t={t} p={{ x: 690 + 400 * (1 - hp), y: 940, s: 1.3 }} raut="senang" lirik={-0.9} lirikY={-0.2} />
          <div style={{ position: "relative", zIndex: 2 }}><MejaRendah y={1400} /></div>
          <HpDi x={70 + 900 * (1 - hp)} y={520} s={0.86} z={6}>
            <KepalaToko judul="Statistik tombol" />
            <div style={{ padding: "36px 32px" }}>
              {TOMBOL.map((n, i) => (
                <div key={n} style={{ borderRadius: 18, padding: "20px 24px 26px", marginBottom: 22, backgroundColor: i === 0 && juara > 0 ? warna.stabilo : warna.kertas, transform: i === 0 ? `scale(${1 + 0.03 * juara})` : undefined }}>
                  <div style={{ ...gayaSemiPadat, fontWeight: 700, display: "flex", justifyContent: "space-between", alignItems: "baseline", fontSize: 46, color: warna.tinta }}><span>{n}</span><span style={{ ...gayaJudul, fontSize: 78, fontVariantNumeric: "tabular-nums" }}>{Math.round(AKHIRAN[i] * isi)}</span></div>
                  <div style={{ height: 40, borderRadius: 12, backgroundColor: i === 0 && juara > 0 ? "rgba(34,33,38,0.15)" : warna.mailerTua, marginTop: 8 }}><div style={{ width: `${(AKHIRAN[i] / 50) * 100 * isi}%`, height: "100%", borderRadius: 12, backgroundColor: warna.navy }} /></div>
                </div>
              ))}
              <div style={{ ...gayaBadan, fontSize: 34, color: tintaPudar(0.75), textAlign: "center" }}>orang yang menekan hari ini</div>
            </div>
          </HpDi>
        </>
      ) : null}
    </Adegan>
  );
};

const Penutup: React.FC<{ t: number }> = ({ t }) => {
  const siklus = ((t - 32.6) % 1.3) / 1.3;
  const ke = Math.floor((t - 32.6) / 1.3) % 3;
  const warnaOrang: [WarnaKain, WarnaKain][] = [["olive", "krem"], ["mocca", "sage"], ["sage", "dusty"]];
  const [k, b] = warnaOrang[Math.max(0, ke)];
  return (
    <Adegan t={t} dari={32.5}>
      <SariPanggung t={t} p={{ x: 620, y: 960, s: 1.25 }} raut="senang" lirik={0} lirikY={0.8} />
      <MejaRendah y={1400} />
      <Benda z={4} p={{ x: 600, y: 1150, s: 0.72 }} w={440} h={360} asal="0 0"><Kardus buka={1} judul="PAKET" isi=""><div style={{ position: "absolute", left: 110, top: -30 + 16 * Math.sin(t * 5) }}><Gamis w={200} warnaKain="olive" baju={false} /></div></Kardus></Benda>
      <LenganJangkau z={6} dari={[860, 1390]} ke={[760, 1160 + 16 * Math.sin(t * 5)]} p={1} tebal={48} lengkung={-40} />
      <Benda p={{ x: 60, y: 712, s: 0.86 }} w={520} h={800} asal="0 0"><Mesin t={t} putar={1} nyala papan={1} tekan={siklus > 0.3 && siklus < 0.55 ? ke : -1} isi={siklus > 0.4 && siklus < 0.9 ? <div style={{ position: "absolute", left: 120, top: 6 }}>{ke === 0 ? <Katalog w={88} /> : ke === 1 ? <TiketPo w={150} /> : <Gelembung w={110} />}</div> : null} /></Benda>
      <Benda z={7} p={{ x: -260 + 560 * maju01(siklus, 0, 0.28, halus) - 620 * maju01(siklus, 0.72, 0.28, halus), y: 1150, s: 1 }} w={220} h={250}><Orang warnaKain={k} baju={b} /></Benda>
    </Adegan>
  );
};

const EFEK: EfekSuara[] = [
  ...TEKAN1.flatMap((d, i) => [["ketuk", d, 0.42, 0.9], ["bip", d + 0.3, 0.24, 1.2 + i * 0.1]] as EfekSuara[]), ["sedot", 2.35, 0.2], ["bip", 5.05, 0.24, 1.2], ["ketuk", 6.3, 0.34, 0.9], ["bip", 6.85, 0.24, 1.3], ["ketuk", 7.9, 0.34, 0.9], ["sedot", 9.1, 0.2],
  ...GULIR.map(([d], i) => ["jatuh", d + 0.5, 0.2, 1.3 + i * 0.04] as EfekSuara), ...LEMPAR.map(([d]) => ["kertas", d, 0.42] as EfekSuara), ["sedot", 15.7, 0.2], ["sedot", 17.15, 0.42, 0.8], ["cap", 17.9, 0.34], ...[19.25, 19.95, 21.35].map((d, i) => ["bip", d, 0.32, 1.1 + i * 0.15] as EfekSuara),
  ["sedot", 22.15, 0.18], ["ketuk", 23.0, 0.46], ["saklar", 23.1, 0.4], ["bip", 23.2, 0.28, 1.5], ["jatuh", 24.7, 0.34], ["sedot", 26.9, 0.2], ...PILIH.map(([d], i) => ["ketuk", d, 0.32, 1 + i * 0.1] as EfekSuara), ["sedot", 29.0, 0.2], ["sedot", 29.75, 0.26, 1.3], ["bip", 31.1, 0.3, 1.4],
  ["sedot", 32.45, 0.2], ...[33.0, 34.3, 35.6].map((d) => ["ketuk", d, 0.2] as EfekSuara),
];

export const LinkBioCumaKeWa: React.FC = () => (
  <RakitReels
    akhir={AKHIR} narasi="R53-link-di-bio-cuma-ke-wa" ajakan={34.86} mundur={34.8} efek={EFEK}
    judul={[
      [-1, 2.3, ["Link di bio", "cuma ke WA?"], 110, "cuma"],
      [2.5, 4.85, ["Bio Instagram Sari", "isinya link WA"]],
      [5.0, 6.65, ["Mau lihat katalog?", "Chat"]],
      [6.8, 9.3, ["Mau ikut PO?", "Chat juga"]],
      [9.54, 11.75, ["Tiap hari,", "balasannya itu lagi"]],
      [11.9, 15.7, ["Kirim katalog,", "kirim link PO, lagi"]],
      [15.9, 17.9, ["Di Kelolify,", "buka Link Bio"]],
      [18.03, 22.3, ["Susun tombolnya", "satu per satu"]],
      [22.67, 23.8, ["Klik", "Publikasikan"]],
      [23.92, 26.95, ["Lalu pasang", "linknya di bio"]],
      [27.19, 28.8, ["Orang pilih sendiri", "mau ke mana"]],
      [28.9, 32.4, ["Tombol mana yang", "paling sering ditekan"]],
      [32.68, AKHIR + 1, ["Link di bio Anda,", "sekarang ke mana?"]],
    ]}
  >
    {(t) => <><Hook t={t} /><Antre t={t} /><Susun t={t} /><Statistik t={t} /><Penutup t={t} /></>}
  </RakitReels>
);
