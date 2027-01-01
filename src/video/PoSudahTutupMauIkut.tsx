/**
 * R55 · PO sudah tutup, masih mau ikut? — naskah: `naskah/R55-po-sudah-tutup-masih-mau-ikut.md`.
 * Satu jam `t` (detik) mengikuti kata di narasi jadi. Kejutannya: perahu PO yang sudah lepas ditarik mundur dengan tali, dan
 * Gamis Nia melompat naik.
 */
import { detik, gayaBadan, gayaJudul, gayaSemiPadat, tintaPudar, warna } from "../brand";
import { durasiDenganOutro, Kertas } from "../komponen";
import { bahan, Benda, lintasan, maju01, Orang, taruh, TitikKlik, type WarnaKain } from "../komponen/analogi";
import { LenganJangkau } from "./reels/alat";
import { Gamis, Plakat } from "./reels/benda";
import { ChatBesar, type EfekSuara, halus, KepalaToko, lurus, SariPanggung, sentakan, TombolHP } from "./reels/bersama";
import { Adegan, HpDi, RakitReels } from "./reels/panggung";

const AKHIR = 40.05;
export const DURASI_PO_TUTUP = durasiDenganOutro(detik(AKHIR));
const AIR = 1290;

/** Laut di depan panggung: dua lapis ombak bergerak. */
const Laut: React.FC<{ t: number; y?: number; depan?: boolean }> = ({ t, y = AIR, depan }) => (
  <svg width="2200" height="1000" viewBox="0 0 2200 1000" style={{ position: "absolute", left: -560, top: y, overflow: "visible", zIndex: depan ? 6 : 0 }} aria-hidden>
    {(depan ? [[40, "#3A7FB8", 46], [96, "#2C6699", -30]] : [[0, "#5A9CCB", 24]] as const).map(([dy, isi, laju]) => {
      const g = ((t * (laju as number)) % 160) - 160;
      return <path key={String(isi)} transform={`translate(${g} ${dy})`} d={`M0 20 ${Array.from({ length: 16 }, () => "q40 -34 80 0 t80 0").join(" ")} V1000 H0 Z`} fill={String(isi)} />;
    })}
  </svg>
);

/** Perahu layar PO, 620 × 560 (garis air ±y 500). Anak-anaknya berdiri di geladak. */
const Perahu: React.FC<{ t: number; pcs: number; denyut?: number; children?: React.ReactNode }> = ({ t, pcs, denyut = 0, children }) => (
  <div style={{ position: "relative", width: 620, height: 560, transform: `rotate(${1.6 * Math.sin(t * 1.9)}deg) translateY(${6 * Math.sin(t * 2.3)}px)`, transformOrigin: "50% 90%" }}>
    <svg width="620" height="560" viewBox="0 0 620 560" style={{ position: "absolute", inset: 0, overflow: "visible" }} aria-hidden>
      <rect x="318" y="0" width="16" height="370" rx="6" fill={bahan.kardusGelap} />
      <path d={`M340 16 Q${560 + 14 * Math.sin(t * 2)} 130 540 290 L340 290 Z`} fill={warna.kertas} /><path d="M312 40 Q190 160 176 290 L312 290 Z" fill={warna.navyLembut} />
    </svg>
    <div style={{ ...gayaJudul, position: "absolute", left: 356, top: 138, fontSize: 64, color: warna.navy }}>PO</div>
    <div style={{ position: "absolute", inset: 0 }}>{children}</div>
    <svg width="620" height="560" viewBox="0 0 620 560" style={{ position: "absolute", inset: 0, overflow: "visible" }} aria-hidden>
      <path d="M6 350 L614 350 Q590 520 500 548 L120 548 Q34 520 6 350 Z" fill={bahan.kardus} /><path d="M0 340 H620 V372 H0 Z" fill={bahan.kardusTerang} /><path d="M26 430 H594 M60 490 H562" stroke={bahan.kardusGelap} strokeWidth="5" />
    </svg>
    <div style={{ ...gayaJudul, position: "absolute", left: 190, top: 384, width: 240, height: 92, borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 58, backgroundColor: denyut > 0 ? warna.stabilo : warna.kertas, color: warna.tinta, transform: `scale(${1 + 0.22 * Math.sin(Math.min(1, denyut) * Math.PI)})` }}>{pcs} pcs</div>
  </div>
);

/** Dermaga kayu dari kiri (`arah` 1) atau kanan (-1), papan atasnya di y. */
const Dermaga: React.FC<{ x: number; w: number; y?: number }> = ({ x, w, y = 1200 }) => (
  <div style={{ position: "absolute", left: x, top: y, width: w, height: 260 }}>
    {[0.15, 0.5, 0.86].map((u) => <div key={u} style={{ position: "absolute", left: w * u - 16, top: 20, width: 32, height: 260, backgroundColor: bahan.kardusGelap }} />)}
    <div style={{ position: "absolute", left: 0, top: 0, width: w, height: 38, borderRadius: 6, backgroundColor: bahan.kardusTerang, borderBottom: `10px solid ${bahan.kardus}`, boxSizing: "border-box" }} />
  </div>
);

/** Papan pengumuman dermaga bertiang, 300 × 330. */
const Papan: React.FC<{ atas: string; bawah?: string; putar?: number; sorot?: boolean }> = ({ atas, bawah, putar = 1, sorot }) => (
  <div style={{ position: "relative", width: 320, height: 340 }}>
    <div style={{ position: "absolute", left: 150, top: 120, width: 20, height: 220, backgroundColor: bahan.kardusGelap }} />
    <div style={{ position: "absolute", left: 0, top: 0, width: 320, height: 186, borderRadius: 14, border: `10px solid ${bahan.kardus}`, boxSizing: "border-box", backgroundColor: sorot ? warna.stabilo : warna.kertas, transform: `scaleY(${putar})`, textAlign: "center", color: warna.tinta, display: "flex", flexDirection: "column", justifyContent: "center" }}><div style={{ ...gayaJudul, fontSize: atas.length > 10 ? 43 : 52, lineHeight: 1.1, whiteSpace: "nowrap" }}>{atas}</div>{bawah ? <div style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 38 }}>{bawah}</div> : null}</div>
  </div>
);

const Nia: React.FC<{ kesal?: boolean; kertas?: boolean; goyang?: number; w?: WarnaKain; b?: WarnaKain }> = ({ kesal, kertas, goyang = 0, w = "dusty", b = "sage" }) => (
  <div style={{ position: "relative", width: 220, height: 250 }}>
    {kertas ? <><div style={{ position: "absolute", left: 176, top: 20, transform: `rotate(${goyang}deg)`, transformOrigin: "20% 200%" }}><div style={{ width: 24, height: 170, borderRadius: 12, backgroundColor: "#9DB38F", position: "absolute", left: 14, top: 40 }} /><div style={{ position: "absolute", left: -26, top: -70, width: 130, height: 120, backgroundColor: warna.kertas, border: `4px solid ${warna.mailerTua}`, borderRadius: 4, boxSizing: "border-box", ...gayaJudul, fontSize: 40, color: warna.navy, display: "flex", alignItems: "center", justifyContent: "center" }}>1 pcs</div></div></> : null}
    <Orang warnaKain={w} baju={b} kesal={kesal} />
  </div>
);

const Hook: React.FC<{ t: number }> = ({ t }) => {
  const jauh = maju01(t, 0, 2.6, lurus);
  const lari = maju01(t, 0, 1.25, lurus);
  const henti = t > 1.25;
  return (
    <Adegan t={t} dari={-1} sampai={2.6}>
      <Laut t={t} />
      <Benda z={2} p={{ x: 420 + 330 * jauh, y: 800, s: 1 }} w={620} h={560}><Perahu t={t} pcs={48} /></Benda>
      <Dermaga x={-60} w={480} />
      <Benda z={4} p={{ x: -10 + 190 * lari, y: 1200 - 325 - (henti ? 0 : 26 * Math.abs(Math.sin(t * 12))), s: 1.3, r: henti ? 7 * Math.sin((t - 1.25) * 9) * Math.exp(-(t - 1.25) * 2) : 7 }} w={220} h={250} asal="0 0"><Nia kesal={henti} kertas goyang={12 * Math.sin(t * 9)} /></Benda>
      <Laut t={t} depan />
    </Adegan>
  );
};

const Telat: React.FC<{ t: number }> = ({ t }) => {
  const pagi = maju01(t, 4.5, 0.5, halus);
  return (
    <Adegan t={t} dari={2.65} sampai={9.5}>
      <div style={{ position: "absolute", left: 760, top: 560 + 50 * (1 - pagi), width: 150, height: 150, borderRadius: 80, backgroundColor: pagi > 0.5 ? warna.stabilo : warna.kertas, opacity: 0.95 }} />
      {pagi < 0.5 ? <div style={{ position: "absolute", left: 796, top: 586, width: 130, height: 130, borderRadius: 80, backgroundColor: "#252084" }} /> : null}
      <Laut t={t} />
      <Benda z={1} p={{ x: 640 + 40 * maju01(t, 2.7, 6, lurus), y: 990, s: 0.56 }} w={620} h={560} asal="0 0"><Perahu t={t} pcs={48} /></Benda>
      <Dermaga x={-60} w={560} />
      <Benda z={3} p={{ x: 90 - 40 * pagi, y: 876, s: 1 }} w={320} h={340} asal="50% 100%"><div style={{ transform: `scale(${taruh(t, 3.05, 0.35)})`, transformOrigin: "50% 100%" }}><Papan atas="PO ditutup" bawah="tadi malam" /></div></Benda>
      <Benda z={4} p={{ x: -360 + 640 * maju01(t, 5.0, 0.6, halus), y: 950 - 18 * Math.abs(Math.sin(t * 8)), s: 1 }} w={220} h={250}><Nia kertas goyang={16 * Math.sin(t * 8)} kesal={t > 7.0} /></Benda>
      {t > 6.5 ? <Benda z={8} p={{ x: 64, y: 600, s: taruh(t, 6.6, 0.35) }} w={600} h={250} asal="40% 100%"><div style={{ width: 690, backgroundColor: warna.kertas, borderRadius: "34px 34px 34px 8px", boxSizing: "border-box", padding: "22px 34px 26px", boxShadow: "0 30px 54px -18px rgba(8,6,40,0.85)" }}><div style={{ ...gayaBadan, fontWeight: 600, fontSize: 34, color: warna.navy }}>Gamis Nia</div><div style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 49, lineHeight: 1.25, color: warna.tinta }}>Kak, aku telat.{t > 8.0 ? <><br />Masih bisa tambah satu?</> : null}</div></div></Benda> : null}
      <Laut t={t} depan />
    </Adegan>
  );
};

const Terlupa: React.FC<{ t: number }> = ({ t }) => {
  const laut = t > 12.55;
  const tiba = maju01(t, 12.7, 1.3, halus);
  return (
    <>
      <Adegan t={t} dari={9.55} sampai={12.5}>
        <Laut t={t} />
        <Dermaga x={-300} w={1700} />
        <Benda z={3} p={{ x: 690, y: 950 }} w={220} h={250}><Nia /></Benda>
        <Sampai y={1215}><SariPanggung t={t} p={{ x: 150, y: 745, s: 1.35 }} raut="senang" lirik={t < 11 ? 0.9 : 0.2} lirikY={t < 11 ? 0 : 0.9} /></Sampai>
        <div style={{ position: "absolute", left: -300, top: 1200, width: 1700, height: 60, zIndex: 3, backgroundColor: bahan.kardusTerang }} />
        {t > 10.0 ? <Benda z={8} p={{ x: 430, y: 620, s: taruh(t, 10.15, 0.35) }} w={330} h={120} asal="20% 100%"><ChatBesar pesan="Bisa, Kak" w={330} ukuran={56} /></Benda> : null}
        <Benda z={7} p={lintasan(t, [[10.5, { x: 690, y: 1010 }], [11.15, { x: 400, y: 1000, r: -8 }, 90], [11.6, { x: 290, y: 1070, r: 4, s: 0.85 }, 40]])} w={160} h={130}><Kertas style={{ width: 160, height: 130, boxSizing: "border-box", display: "flex", alignItems: "center", justifyContent: "center", ...gayaJudul, fontSize: 46, color: warna.navy }}>1 pcs</Kertas></Benda>
        <div style={{ position: "absolute", left: 262, top: 1120, width: 190, height: 82, zIndex: 8, backgroundColor: "#574FCB", borderTop: "8px solid #463FB3", borderRadius: "0 0 20px 20px" }} />
        <Laut t={t} depan />
      </Adegan>
      {laut ? (
        <Adegan t={t} dari={12.55} sampai={16.5} keluar="atas">
          <Laut t={t} />
          <Benda z={1} p={{ x: 640, y: 690 }} w={420} h={510}>
            <svg width="420" height="510" viewBox="0 0 420 510" style={{ overflow: "visible" }} aria-hidden><path d="M0 130 L130 50 L130 130 L260 50 L260 130 L390 50 V510 H0 Z" fill={warna.navyTerang} />{[0, 1, 2].map((i) => <rect key={i} x={36 + i * 120} y="250" width="80" height="80" rx="6" fill={warna.stabilo} />)}</svg>
            <div style={{ ...gayaJudul, position: "absolute", left: 20, top: 154, width: 360, textAlign: "center", fontSize: 58, color: warna.kertas }}>Konveksi</div>
          </Benda>
          <Dermaga x={600} w={700} />
          <Benda z={4} p={{ x: -640 + 620 * tiba, y: 800 + sentakan(t, 14.0, 5) }} w={620} h={560}><Perahu t={t} pcs={48} /></Benda>
          <Benda z={8} p={{ x: 560, y: 965, s: taruh(t, 13.9, 0.35), r: 3 }} w={360} h={230}><Kertas style={{ width: 380, height: 230, boxSizing: "border-box", padding: "24px 32px" }}><div style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 42, color: tintaPudar(0.75) }}>Rekap PO</div><div style={{ ...gayaJudul, fontSize: 84, lineHeight: 1.1, color: warna.navy }}>48 pcs</div>{t > 15.4 ? <div style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 38, color: "#A33A2C" }}>harusnya 49</div> : null}</Kertas></Benda>
          <Laut t={t} depan />
          {t > 14.6 ? <Benda z={9} p={{ x: 70, y: 1350 + 200 * (1 - taruh(t, 14.7, 0.4)), r: 0 }} w={480} h={210}><div style={{ position: "relative", width: 480, height: 200, borderRadius: 20, backgroundColor: "#574FCB", borderTop: "10px solid #463FB3", boxSizing: "border-box" }}><div style={{ position: "absolute", left: 30, top: -80, transform: `rotate(${-6 + 3 * Math.sin(t * 8)}deg)`, width: 190, height: 130, backgroundColor: warna.kertas, ...gayaJudul, fontSize: 52, color: warna.navy, display: "flex", alignItems: "center", justifyContent: "center", zIndex: -1 }}>1 pcs</div><div style={{ position: "absolute", left: 0, top: 0, width: 480, height: 190, borderRadius: 20, backgroundColor: "#574FCB", ...gayaSemiPadat, fontWeight: 700, fontSize: 44, color: warna.kertas, display: "flex", alignItems: "center", justifyContent: "center" }}>masih di saku Sari</div></div></Benda> : null}
        </Adegan>
      ) : null}
    </>
  );
};

const Tambah: React.FC<{ t: number }> = ({ t }) => (
  <Adegan t={t} dari={16.6} sampai={22.0} masuk="bawah" keluar="kiri">
    <Laut t={t} /><Dermaga x={-300} w={1700} y={1400} />
    <SariPanggung t={t} p={{ x: 700, y: 960, s: 1.3 }} raut="senang" lirik={-0.9} lirikY={-0.2} />
    <div style={{ position: "absolute", left: -300, top: 1400, width: 1700, height: 700, zIndex: 2, backgroundColor: bahan.kardus }}><div style={{ height: 40, backgroundColor: bahan.kardusTerang }} /></div>
    <HpDi x={60} y={515} s={0.84} z={5}>
      <KepalaToko judul="Keep pelanggan" />
      <div style={{ padding: "30px 30px" }}>
        <div style={{ ...gayaJudul, fontSize: 60, color: warna.tinta }}>Gamis Nia</div>
        <TombolHP tinggi={120} style={{ marginTop: 22, fontSize: 52, position: "relative" }}>+ Produk<div style={{ position: "absolute", left: 300, top: 60 }}><TitikKlik t={t} klik={19.45} /></div></TombolHP>
        {t > 19.6 ? [["Gamis Raya", "dusty", 20.4], ["Gamis Senja", "olive", 20.55]].map(([n, k, d], i) => {
          const pilih = i === 0 && t > 21.65;
          return <div key={String(n)} style={{ position: "relative", marginTop: 24, display: "flex", alignItems: "center", gap: 24, borderRadius: 18, padding: "20px 24px", backgroundColor: pilih ? warna.navyLembut : warna.kertas, border: `6px solid ${pilih ? warna.navy : warna.mailerTua}`, transform: `translateY(${60 * (1 - maju01(t, 19.7 + i * 0.12, 0.3))}px)`, opacity: maju01(t, 19.7 + i * 0.12, 0.25) }}><Gamis w={130} warnaKain={k as WarnaKain} /><div><div style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 48, color: warna.tinta }}>{n}</div><div style={{ ...gayaSemiPadat, fontWeight: 700, display: "inline-block", fontSize: 38, marginTop: 10, padding: "6px 18px", borderRadius: 10, backgroundColor: i === 0 && t > Number(d) ? warna.stabilo : warna.mailer, color: warna.tinta }}>Closed PO</div></div>{i === 0 ? <div style={{ position: "absolute", left: 330, top: 100 }}><TitikKlik t={t} klik={21.6} /></div> : null}</div>;
        }) : null}
      </div>
    </HpDi>
  </Adegan>
);

const Tarik: React.FC<{ t: number }> = ({ t }) => {
  const lempar = maju01(t, 22.3, 0.45, halus);
  const tarik = maju01(t, 22.95, 1.0, halus);
  const pergi = maju01(t, 26.35, 1.25, (n) => n * n);
  const px = 760 - 330 * tarik + 800 * pergi + (tarik > 0 && tarik < 1 ? 8 * Math.sin(t * 26) : 0);
  const naik = t > 24.9;
  const lompat = lintasan(t, [[24.25, { x: 215, y: 950 }], [24.9, { x: 500, y: 905 }, 260]]);
  const ujung: [number, number] = [330 + (px + 60 - 330) * lempar, 1120 + (1130 - 1120) * lempar - 260 * Math.sin(lempar * Math.PI) * (lempar < 1 ? 1 : 0)];
  const kendur = 120 * (1 - maju01(t, 22.85, 0.2)) + 6 * Math.sin(t * 30) * (tarik > 0 && tarik < 1 ? 1 : 0);
  const tali = t > 22.3 && t < 24.4;
  return (
    <Adegan t={t} dari={22.05} sampai={27.5}>
      <Laut t={t} />
      <Benda z={2} p={{ x: px, y: 800 }} w={620} h={560}>
        <Perahu t={t} pcs={t > 25.85 ? 49 : 48} denyut={maju01(t, 25.85, 0.5, lurus)}>{naik ? <div style={{ position: "absolute", left: 60, top: 96 - 10 * Math.abs(Math.sin(t * 7)) * (t < 26.3 ? 1 : 0) }}><Nia /></div> : null}</Perahu>
      </Benda>
      <Dermaga x={-60} w={480} />
      <Sampai y={1215}><SariPanggung t={t} p={{ x: -30 - 30 * Math.sin(tarik * Math.PI), y: 815, s: 1.15 }} raut={t < 24 ? "biasa" : "senang"} lirik={0.95} lirikY={-0.1} miring={-9 * Math.sin(tarik * Math.PI)} /></Sampai>
      <div style={{ position: "absolute", left: -60, top: 1200, width: 480, height: 38, zIndex: 3, backgroundColor: bahan.kardusTerang, borderBottom: `10px solid ${bahan.kardus}`, boxSizing: "border-box" }} />
      {tali ? <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0, overflow: "visible", zIndex: 5 }} aria-hidden><path d={`M300 1100 Q${(300 + ujung[0]) / 2} ${(1100 + ujung[1]) / 2 + kendur} ${ujung[0]} ${ujung[1]}`} fill="none" stroke={warna.stabilo} strokeWidth="14" strokeLinecap="round" /><circle cx={ujung[0]} cy={ujung[1]} r="26" fill="none" stroke={warna.stabilo} strokeWidth="12" /></svg> : null}
      {t < 24.4 ? <LenganJangkau z={6} dari={[170, 1190]} ke={[310 - 40 * Math.sin(tarik * 14) * (tarik < 1 ? 1 : 0), 1100]} p={1} tebal={50} lengkung={-30} kepal /> : null}
      {!naik ? <Benda z={7} p={{ ...lompat, y: lompat.y - (t > 23.9 && t < 24.25 ? 14 * Math.abs(Math.sin(t * 18)) : 0) }} w={220} h={250}><Nia kertas goyang={8 * Math.sin(t * 9)} /></Benda> : null}
      {t > 25.2 ? <Benda z={8} p={{ x: 190, y: 570, s: taruh(t, 25.3, 0.35) }} w={640} h={110}><Plakat w={640} h={110} ukuran={50} sorot={t > 25.85}>{t > 25.85 ? "Rekap 48 jadi 49 pcs" : "Rekap 48 pcs"}</Plakat></Benda> : null}
      <Laut t={t} depan />
    </Adegan>
  );
};

/** Memotong badan orang di papan dermaga. */
const Sampai: React.FC<{ y: number; children: React.ReactNode }> = ({ y, children }) => <div style={{ position: "absolute", left: -400, top: 0, width: 1900, height: y, overflow: "hidden" }}><div style={{ position: "absolute", left: 400, top: 0 }}>{children}</div></div>;

const ROMBONGAN: [WarnaKain, WarnaKain][] = [["olive", "krem"], ["mocca", "sage"], ["sage", "dusty"]];
const BukaLagi: React.FC<{ t: number }> = ({ t }) => {
  const putar = Math.abs(Math.cos(maju01(t, 31.15, 0.45, halus) * Math.PI));
  const buka = t > 31.38;
  const tanggal = t > 33.05;
  return (
    <Adegan t={t} dari={27.55} sampai={34.1}>
      <Laut t={t} />
      <Benda z={1} p={{ x: 680 + 700 * (1 - maju01(t, 31.9, 1.1, halus)), y: 860, s: 0.8 }} w={620} h={560} asal="0 0"><Perahu t={t} pcs={49} /></Benda>
      <Dermaga x={-60} w={780} />
      <Benda z={2} p={{ x: 130, y: 590, s: 1.5 }} w={320} h={340} asal="0 0"><Papan atas={buka ? "PO buka lagi" : "PO ditutup"} bawah={buka ? (tanggal ? "sampai 8 Jan" : "sampai …") : "tadi malam"} putar={putar < 0.04 ? 0.04 : putar} sorot={buka} /></Benda>
      {ROMBONGAN.map(([w, b], i) => <Benda key={w} z={3 + i} p={{ x: lintasan(t, [[27.9 + i * 0.22, { x: -300, y: 0 }], [28.7 + i * 0.22, { x: 420 - i * 200, y: 0 }]]).x, y: 950 - (t < 28.9 + i * 0.22 ? 20 * Math.abs(Math.sin(t * 11 + i)) : buka && t < 32.6 ? 34 * Math.abs(Math.sin(t * 8 + i)) : 0) }} w={220} h={250}><Nia w={w} b={b} kertas={t < 32.9} goyang={10 * Math.sin(t * 7 + i)} kesal={!buka && t > 28.9} /></Benda>)}
      {t > 29.1 && t < 31.0 ? <Benda z={8} p={{ x: 560, y: 700, s: taruh(t, 29.2, 0.35) }} w={380} h={110}><Plakat w={390} h={110} ukuran={42}>DP belum dibayar</Plakat></Benda> : null}
      {t > 30.9 && t < 34 ? <Benda z={8} p={{ x: 610, y: 690, s: taruh(t, 30.95, 0.3) }} w={340} h={120}><div style={{ position: "relative" }}><TombolHP tinggi={120} style={{ width: 340, fontSize: 42, border: `5px solid ${warna.kertas}`, boxSizing: "border-box" }}>Buka PO Lagi</TombolHP><div style={{ position: "absolute", left: 230, top: 70 }}><TitikKlik t={t} klik={31.3} /></div></div></Benda> : null}
      <Laut t={t} depan />
    </Adegan>
  );
};

const Penutup: React.FC<{ t: number }> = ({ t }) => (
  <Adegan t={t} dari={34.15}>
    <div style={{ position: "absolute", left: 740, top: 620, width: 170, height: 170, borderRadius: 90, backgroundColor: warna.stabilo }} />
    <Laut t={t} />
    <Benda z={2} p={{ x: 10 + 150 * maju01(t, 34.2, 6, lurus), y: 790, s: 1.15 }} w={620} h={560} asal="0 20%">
      <Perahu t={t} pcs={63}>{[...ROMBONGAN, ["dusty", "sage"] as [WarnaKain, WarnaKain]].map(([w, b], i) => <div key={w} style={{ position: "absolute", left: 10 + i * 125, top: 106 - 8 * Math.abs(Math.sin(t * 4 + i * 1.3)) }}><Orang warnaKain={w} baju={b} /></div>)}</Perahu>
    </Benda>
    <Laut t={t} depan />
  </Adegan>
);

const EFEK: EfekSuara[] = [
  ...[0.1, 0.35, 0.6, 0.85, 1.1].map((d) => ["langkah", d, 0.34, 1.2] as EfekSuara), ["sedot", 0.3, 0.26, 0.6], ["salah", 1.4, 0.22], ["sedot", 2.6, 0.2], ["jatuh", 3.15, 0.34], ["bip", 4.6, 0.22, 1.5], ["langkah", 5.1, 0.26], ["langkah", 5.4, 0.26], ["bip", 6.65, 0.28, 1.2], ["bip", 8.05, 0.22, 1.3],
  ["sedot", 9.5, 0.2], ["bip", 10.2, 0.26, 1.3], ["kertas", 10.6, 0.34], ["kertas", 11.55, 0.34, 1.2], ["sedot", 12.5, 0.22, 0.7], ["jatuh", 14.0, 0.36], ["kertas", 14.75, 0.34], ["salah", 15.45, 0.28],
  ["sedot", 16.55, 0.2], ["ketuk", 19.45, 0.44], ["sedot", 19.7, 0.18, 1.3], ["bip", 20.45, 0.22, 1.3], ["ketuk", 21.6, 0.42], ["sedot", 22.3, 0.4, 1.3], ["cap", 22.78, 0.3], ...[23.05, 23.3, 23.55, 23.8].map((d) => ["ketuk", d, 0.24, 0.7] as EfekSuara), ["sedot", 24.3, 0.34, 1.5], ["jatuh", 24.9, 0.42], ["bip", 25.88, 0.36, 1.5], ["sedot", 26.4, 0.26, 0.6],
  ...[28.0, 28.2, 28.4, 28.6, 28.8].map((d) => ["langkah", d, 0.26, 1.1] as EfekSuara), ["ketuk", 29.25, 0.26], ["ketuk", 31.3, 0.44], ["kertas", 31.35, 0.44], ["bip", 31.5, 0.28, 1.4], ["bip", 33.1, 0.3, 1.5], ["sedot", 34.1, 0.2],
];

export const PoSudahTutupMauIkut: React.FC = () => (
  <RakitReels
    akhir={AKHIR} narasi="R55-po-sudah-tutup-masih-mau-ikut" ajakan={37.58} mundur={37.5} efek={EFEK}
    judul={[
      [-1, 2.55, ["PO sudah tutup,", "masih mau ikut?"], 104, "tutup,"],
      [2.9, 5.2, ["PO ditutup", "tadi malam"]],
      [5.4, 9.5, ["Paginya,", "Gamis Nia chat"]],
      [9.78, 12.45, ["Sari jawab bisa,", "dicatat di chat"]],
      [12.6, 14.55, ["Rekapnya dikirim", "ke konveksi"]],
      [14.7, 16.5, ["Yang satu itu", "tidak ikut"]],
      [16.9, 20.25, ["Buka keep-nya,", "tambah produk"]],
      [20.4, 23.45, ["PO yang tutup", "masih bisa dipilih"]],
      [23.61, 25.05, ["Selama belum", "masuk produksi"]],
      [25.2, 27.5, ["Ikut di rekap", "yang sama"]],
      [27.75, 30.8, ["Yang telat banyak,", "DP belum dibayar?"]],
      [30.97, 32.2, ["Klik", "Buka PO Lagi"]],
      [32.33, 34.1, ["Isi tanggal tutup", "yang baru"]],
      [34.43, AKHIR + 1, ["Yang telat ikut PO,", "dicatat di mana?"]],
    ]}
  >
    {(t) => <><Hook t={t} /><Telat t={t} /><Terlupa t={t} /><Tambah t={t} /><Tarik t={t} /><BukaLagi t={t} /><Penutup t={t} /></>}
  </RakitReels>
);
