/**
 * R74 · Semua merek, diskonnya disamakan? — naskah: `naskah/R74-diskon-semua-merek-sama.md`.
 * Satu jam `t` (detik) mengikuti kata di narasi jadi. Kejutannya: label rugi di gamis Zafira berbalik jadi untung begitu diskonnya diganti.
 */
import { detik, gayaJudul, gayaSemiPadat, tintaPudar, warna } from "../brand";
import { durasiDenganOutro } from "../komponen";
import { Benda, lintasan, maju01, Orang, taruh, TitikKlik, type WarnaKain } from "../komponen/analogi";
import { Gamis, KartuAngka, Koin, MejaRendah, MERAH, Plakat } from "./reels/benda";
import { type EfekSuara, halus, KepalaToko, lurus, SariPanggung, sentakan, TombolHP } from "./reels/bersama";
import { KartuHp, Muncul } from "./reels/kas";
import { BarisData, LabelGantung, Lembar } from "./reels/kumpulan";
import { Adegan, HpDi, Isian, ketik, RakitReels } from "./reels/panggung";

const AKHIR = 38.9;
export const DURASI_DISKON_MEREK = durasiDenganOutro(detik(AKHIR));

const MEREK: [nama: string, warnaKain: WarnaKain][] = [["Almira", "sage"], ["Zafira", "dusty"], ["Hasna", "mocca"]];
/** Rel gantungan tiga merek; `label(i)` = isi label diskon dan skalanya. */
const Rel: React.FC<{ t: number; y?: number; label: (i: number) => [string, number, boolean?] }> = ({ t, y = 560, label }) => (
  <>
    <div style={{ position: "absolute", left: -60, width: 1200, top: y, height: 20, borderRadius: 10, backgroundColor: "#B7BACA", boxShadow: "0 10px 14px -4px rgba(8,6,40,0.5)" }} />
    {MEREK.map(([n, c], i) => {
      const [isi, s, sorot] = label(i);
      return (
        <div key={n} style={{ position: "absolute", left: 45 + i * 310, top: y - 18, width: 310, transform: `rotate(${1.8 * Math.sin(t * 2 + i * 1.3)}deg)`, transformOrigin: "50% 0" }}>
          <Gamis w={310} warnaKain={c} />
          <div style={{ ...gayaSemiPadat, fontWeight: 700, position: "absolute", left: 55, width: 200, top: 366, height: 62, borderRadius: 8, backgroundColor: warna.navyGelap, color: warna.kertas, fontSize: 40, display: "flex", alignItems: "center", justifyContent: "center" }}>{n}</div>
          {s > 0 ? <div style={{ position: "absolute", left: 55, top: 190, transform: `scale(${s}) rotate(${i % 2 ? 4 : -4}deg)` }}><LabelGantung isi={isi} w={200} ukuran={74} sorot={sorot} /></div> : null}
        </div>
      );
    })}
  </>
);

const Hook: React.FC<{ t: number }> = ({ t }) => (
  <Adegan t={t} dari={-1} sampai={2.65}>
    <Rel t={t} label={(i) => ["30%", 1 + 0.12 * Math.max(0, Math.sin((t * 2.2 - i * 0.5) * Math.PI))]} />
    <SariPanggung t={t} p={{ x: 350, y: 1000, s: 1.3 }} raut="kaget" lirik={Math.sin(t * 3)} lirikY={-0.9} />
    <MejaRendah y={1410} />
  </Adegan>
);

const Sama: React.FC<{ t: number }> = ({ t }) => (
  <Adegan t={t} dari={2.7} sampai={7.3}>
    <Rel t={t} label={(i) => { const d = [4.45, 5.6, 6.5][i]; return ["30%", t > d ? 1.9 - 0.9 * maju01(t, d, 0.18) : 0]; }} />
    {(["sage", "navy", "maroon"] as const).map((c, i) => <Benda key={c} z={2} p={lintasan(t, [[2.95 + i * 0.15, { x: 1100, y: 1125 }], [3.5 + i * 0.15, { x: 90 + i * 305, y: 1125 + 8 * Math.sin(t * 3 + i) }]])} w={220} h={250}><Orang warnaKain={c} /></Benda>)}
    <MejaRendah y={1370} />
    <Muncul t={t} d={3.5} x={300} y={1400} w={420} h={90} z={4}><Plakat w={420} h={90} ukuran={46}>Semua agen 30%</Plakat></Muncul>
  </Adegan>
);

/** Timbangan harga jual melawan modal. */
const Timbang: React.FC<{ t: number }> = ({ t }) => {
  const a = 9 * maju01(t, 13.05, 0.5, halus) - 9 * maju01(t, 10.55, 0.4, halus) * (1 - maju01(t, 13.05, 0.5, halus)) + 1.2 * Math.sin(t * 5) * Math.max(0, 1 - Math.abs(t - 13.7));
  const rad = (a * Math.PI) / 180;
  const ujung = (sisi: number) => ({ x: 510 + sisi * 300 * Math.cos(rad), y: 800 + sisi * 300 * Math.sin(rad) });
  const piring = (sisi: number, isi: React.ReactNode) => {
    const u = ujung(sisi);
    return (
      <div key={sisi} style={{ position: "absolute", left: u.x - 200, top: u.y, width: 400 }}>
        <svg width="400" height="300" viewBox="0 0 400 300" style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }} aria-hidden><path d="M200 0 L50 250 M200 0 L350 250" stroke={warna.mailerTua} strokeWidth="6" /><path d="M30 250 H370 Q340 296 200 296 Q60 296 30 250 Z" fill={warna.stabilo} /></svg>
        <div style={{ position: "absolute", left: 35, top: 62 }}>{isi}</div>
      </div>
    );
  };
  return (
    <Adegan t={t} dari={7.35} sampai={14.3} keluar="atas">
      <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }} aria-hidden>
        <rect x="494" y="790" width="32" height="560" fill={warna.mailerTua} /><path d="M360 1360 Q510 1290 660 1360 Z" fill={warna.mailer} />
        <path d={`M${ujung(-1).x} ${ujung(-1).y} L${ujung(1).x} ${ujung(1).y}`} stroke={warna.kertas} strokeWidth="24" strokeLinecap="round" /><circle cx="510" cy="800" r="30" fill={warna.stabilo} />
      </svg>
      <MejaRendah y={1355} />
      {t < 10.3 ? <Benda p={{ x: 360, y: 530, s: 0.9 * taruh(t, 7.9, 0.4) * (1 - maju01(t, 10.05, 0.25)) }} w={310} h={430} z={5}><Gamis w={310} /><div style={{ marginTop: -30 }}><Plakat w={310} h={80} ukuran={44}>Merek Zafira</Plakat></div></Benda> : null}
      {piring(-1, t > 10.5 ? <div style={{ transform: `scale(${taruh(t, 10.5, 0.35)})` }}><KartuAngka judul="Jual" angka="140.000" w={330} h={186} ukuran={74} ukuranJudul={46} /></div> : null)}
      {piring(1, t > 12.4 ? <div style={{ transform: `translateY(${-300 * (1 - maju01(t, 12.45, 0.55, lurus))}px)` }}><KartuAngka judul="Modal" angka="150.000" w={330} h={186} ukuran={74} ukuranJudul={46} merah={t > 13.1} /></div> : null)}
      <Muncul t={t} d={13.5} x={260} y={550} w={500} h={120} z={6} r={-3}><Plakat w={500} h={120} ukuran={60} merah>Rugi Rp10.000</Plakat></Muncul>
    </Adegan>
  );
};

const Form: React.FC<{ t: number }> = ({ t }) => (
  <Adegan t={t} dari={14.35} sampai={22.05} masuk="bawah">
    <HpDi x={205} y={505} s={0.93}>
      <KepalaToko judul="Grup Pelanggan" />
      <div style={{ padding: "26px 32px", position: "relative" }}>
        <KartuHp judul="Agen" ket="Diskon semua produk" tinggi={150} kanan={<span style={{ ...gayaJudul, fontSize: 64, padding: "0 12px 8px", borderRadius: 8, backgroundColor: t > 18.7 && t < 19.7 ? warna.stabilo : undefined }}>30%</span>} muncul={taruh(t, 15.1, 0.3)} />
        <div style={{ ...gayaJudul, fontSize: 50, color: warna.navy, margin: "34px 0 20px", opacity: maju01(t, 16.6, 0.3) }}>Diskon per Merek</div>
        <div style={{ opacity: maju01(t, 17.2, 0.3), transform: `translateY(${40 * (1 - maju01(t, 17.2, 0.3))}px)` }}>
          <Isian label="Merek" aktif={t > 19.7 && t < 20.6} isi={t > 20.05 ? "Zafira" : <span style={{ color: tintaPudar(0.45) }}>Pilih merek</span>} />
          <Isian style={{ marginTop: 26 }} label="Diskon" aktif={t > 20.6} isi={<><span style={{ flex: 1 }}>{ketik(t, 20.75, 0.3, "15")}</span><span style={{ color: tintaPudar(0.6) }}>%</span></>} />
          <TombolHP tinggi={116} style={{ marginTop: 36 }}>Simpan</TombolHP>
        </div>
        <div style={{ position: "absolute", left: 420, top: 360 }}><TitikKlik t={t} klik={19.95} /></div>
        <div style={{ position: "absolute", left: 420, top: 540 }}><TitikKlik t={t} klik={20.6} /></div>
        <div style={{ position: "absolute", left: 330, top: 690 }}><TitikKlik t={t} klik={21.7} /></div>
      </div>
    </HpDi>
  </Adegan>
);

/** Label berbalik di gamis Zafira. */
const Balik: React.FC<{ t: number }> = ({ t }) => {
  const u = maju01(t, 24.65, 0.55, halus);
  const untung = u > 0.5;
  const d = t - 25.2;
  return (
    <Adegan t={t} dari={22.1} sampai={26.9}>
      <div style={{ position: "absolute", left: -60, width: 1200, top: 560, height: 20, borderRadius: 10, backgroundColor: "#B7BACA" }} />
      <Benda p={{ x: 235, y: 540, r: 1.5 * Math.sin(t * 2.2) }} w={550} h={620} asal="50% 0"><Gamis w={550} /></Benda>
      <Benda z={4} p={{ x: 200, y: 870, r: -3, s: 1 + 0.1 * Math.sin(maju01(t, 25.2, 0.4, lurus) * Math.PI) }} w={620} h={250}>
        <div style={{ width: 620, height: 250, transform: `perspective(1400px) rotateX(${untung ? (1 - u) * 180 : u * -180}deg)`, borderRadius: 20, backgroundColor: untung ? warna.stabilo : warna.kertas, boxShadow: "0 30px 50px -18px rgba(8,6,40,0.9)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
          <div style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 52, color: warna.tinta }}>{untung ? "Untung" : "Rugi"}</div>
          <div style={{ ...gayaJudul, fontSize: 104, lineHeight: 1.15, whiteSpace: "nowrap", color: untung ? warna.tinta : MERAH }}>{untung ? "Rp20.000" : "Rp10.000"}</div>
        </div>
      </Benda>
      {d > 0 && d < 1.3 ? Array.from({ length: 12 }, (_, i) => { const a = (-160 + i * 12.7) * (Math.PI / 180); const v = 800 + (i % 3) * 180; return <Benda key={i} z={3} p={{ x: 475 + Math.cos(a) * v * d, y: 930 + Math.sin(a) * v * d + 1100 * d * d, r: 300 * d }} w={72} h={72}><Koin s={72} /></Benda>; }) : null}
      <Benda z={5} p={{ x: 265, y: 1260 }} w={490} h={100}><Plakat w={490} h={100} ukuran={50}>{untung ? "Zafira diskon 15%" : "Zafira diskon 30%"}</Plakat></Benda>
    </Adegan>
  );
};

/** Pratinjau sebelum disimpan. */
const Pratinjau: React.FC<{ t: number }> = ({ t }) => (
  <Adegan t={t} dari={26.95} sampai={33.0}>
    <Benda p={{ x: 90, y: 545 }} w={840} h={330} z={3}>
      <Lembar judul="Gamis Zafira" w={840} h={330} ukuran={58}>
        <BarisData kiri="Harga lama" kanan={t > 28.3 ? "Rp140.000" : ""} ukuran={54} tinggi={104} />
        <BarisData kiri="Harga baru" kanan={t > 29.05 ? "Rp170.000" : ""} ukuran={58} tinggi={116} sorot={t > 29.05} style={{ margin: "0 -24px", padding: "0 24px" }} />
      </Lembar>
    </Benda>
    <Muncul t={t} d={30.95} x={90} y={910} w={840} h={190} z={4}>
      <div style={{ width: 840, height: 190, boxSizing: "border-box", borderRadius: 16, backgroundColor: warna.kertas, borderLeft: `18px solid ${MERAH}`, padding: "24px 32px", boxShadow: "0 24px 40px -18px rgba(8,6,40,0.85)", whiteSpace: "nowrap" }}>
        <div style={{ ...gayaJudul, fontSize: 56, color: MERAH }}>Masih di bawah modal</div>
        <div style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 46, color: warna.tinta, marginTop: 20 }}>Khimar Zafira: cek lagi</div>
      </div>
    </Muncul>
    <SariPanggung t={t} p={{ x: 360, y: 1115, s: 1.15 }} raut={t < 30.9 ? "senang" : "biasa"} lirik={0} lirikY={-0.9} />
    <MejaRendah y={1435} />
  </Adegan>
);

const Penutup: React.FC<{ t: number }> = ({ t }) => (
  <Adegan t={t} dari={33.05}>
    <Rel t={t} y={630} label={(i) => [i === 1 ? "15%" : "30%", taruh(t, 33.5 + i * 0.15, 0.35), i === 1]} />
    <SariPanggung t={t} p={{ x: 350, y: 1065, s: 1.25 }} raut="senang" lirikY={-0.7} lirik={0.3 * Math.sin(t)} />
    <MejaRendah y={1440} />
  </Adegan>
);

const EFEK: EfekSuara[] = [
  ["kertas", 0.1, 0.3], ["ketuk", 0.5, 0.26, 1.2], ["ketuk", 0.95, 0.26, 1.3], ["ketuk", 1.4, 0.26, 1.2], ["sedot", 2.7, 0.2], ["cap", 4.55, 0.4], ["cap", 5.7, 0.4], ["cap", 6.6, 0.4], ["sedot", 7.35, 0.2], ["jatuh", 10.55, 0.34], ["jatuh", 12.95, 0.5, 0.8], ["salah", 13.55, 0.3],
  ["sedot", 14.35, 0.22], ["ketuk", 15.15, 0.24], ["ketuk", 17.25, 0.24], ["ketuk", 19.95, 0.42], ["ketuk", 20.6, 0.36], ["ketuk", 20.85, 0.24, 1.3], ["ketuk", 21.7, 0.44], ["sedot", 22.1, 0.2], ["sedot", 24.65, 0.4, 1.3], ["cap", 25.2, 0.5], ["ketuk", 25.35, 0.24, 1.5], ["ketuk", 25.5, 0.24, 1.6], ["sedot", 26.95, 0.2], ["ketuk", 28.35, 0.3], ["ketuk", 29.1, 0.36, 1.2], ["salah", 31.0, 0.24], ["sedot", 33.05, 0.2], ["ketuk", 33.6, 0.24, 1.2], ["ketuk", 33.75, 0.24, 1.3], ["ketuk", 33.9, 0.24, 1.2],
];

export const DiskonSemuaMerekSama: React.FC = () => (
  <RakitReels
    akhir={AKHIR} narasi="R74-diskon-semua-merek-sama" ajakan={36.5} mundur={36.52} efek={EFEK}
    getar={(t) => sentakan(t, 13.0, 8) + sentakan(t, 25.2, 7)}
    judul={[
      [-1, 2.6, ["Semua merek,", "diskonnya disamakan?"], 104, "disamakan?"],
      [3.1, 5.4, ["Semua agen", "diskon 30%"]],
      [5.57, 7.25, ["Merek apa pun,", "sama"]],
      [7.7, 10.35, ["Padahal modal", "Zafira lebih mahal"]],
      [10.5, 14.25, ["Dijual di bawah", "modalnya"]],
      [14.75, 18.0, ["Di Kelolify, diskon", "bisa per merek"]],
      [18.15, 22.0, ["Khusus Zafira,", "15 persen"]],
      [22.4, 24.45, ["Yang tadinya", "rugi"]],
      [24.6, 26.85, ["Sekarang", "untung"]],
      [27.15, 30.4, ["Kelihatan sebelum", "disimpan"]],
      [30.57, 32.95, ["Di bawah modal?", "Diberi tahu"]],
      [33.4, AKHIR + 1, ["Merek untung tipis,", "diskonnya sama?"]],
    ]}
  >
    {(t) => <><Hook t={t} /><Sama t={t} /><Timbang t={t} /><Form t={t} /><Balik t={t} /><Pratinjau t={t} /><Penutup t={t} /></>}
  </RakitReels>
);
