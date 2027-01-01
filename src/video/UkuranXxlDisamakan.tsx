/**
 * R61 · Ukuran XXL, harganya disamakan? — naskah: `naskah/R61-ukuran-xxl-harganya-disamakan.md`.
 * Satu jam `t` (detik) mengikuti kata di narasi jadi. Kejutannya: gamis XXL mengembang seperti parasut sampai menutupi Sari,
 * lalu kain lebihnya tergulung rapi dan menjadi label tambahan Rp20.000.
 */
import { detik, gayaJudul, gayaSemiPadat, tintaPudar, warna } from "../brand";
import { durasiDenganOutro, Kertas } from "../komponen";
import { bahan, Benda, Gunting, kain, lintasan, maju01, taruh, TitikKlik } from "../komponen/analogi";
import { Centang, Gamis, Koin, MejaRendah, Plakat } from "./reels/benda";
import { type EfekSuara, halus, KepalaToko, lurus, rp, SariPanggung, sentakan, TombolHP } from "./reels/bersama";
import { BarisData, LabelGantung } from "./reels/kumpulan";
import { Adegan, HpDi, Isian, ketik, RakitReels } from "./reels/panggung";

const AKHIR = 41.4;
export const DURASI_UKURAN_XXL = durasiDenganOutro(detik(AKHIR));

/** Pipa gantungan selebar layar. */
const Pipa: React.FC<{ y: number }> = ({ y }) => <div style={{ position: "absolute", left: -300, width: 1700, top: y, height: 16, borderRadius: 8, backgroundColor: bahan.logam, boxShadow: "0 8px 14px rgba(8,6,40,0.5)" }} />;

/** Gamis lebar: kotak 300 × 340 yang ditarik mendatar `lebar` dan tegak `tinggi`. */
const GamisLebar: React.FC<{ x: number; y: number; lebar: number; tinggi: number; z?: number; goyang?: number }> = ({ x, y, lebar, tinggi, z, goyang = 0 }) => (
  <div style={{ position: "absolute", left: x - 150, top: y, width: 300, height: 340, zIndex: z, transform: `scale(${lebar}, ${tinggi}) skewX(${goyang}deg)`, transformOrigin: "50% 8%" }}><Gamis warnaKain="olive" /></div>
);

const Ukuran: React.FC<{ isi: string }> = ({ isi }) => <div style={{ ...gayaJudul, width: 140, height: 76, borderRadius: 14, textAlign: "center", fontSize: 54, lineHeight: "72px", color: warna.kertas, backgroundColor: warna.navyTerang, boxShadow: "0 12px 20px -8px rgba(8,6,40,0.8)" }}>{isi}</div>;

/** Pita meteran jahit: angka di tiap 10 cm, panjang `w`. */
const Meteran: React.FC<{ w: number; cm: number }> = ({ w, cm }) => (
  <div style={{ position: "relative", width: w, height: 54, backgroundColor: warna.kertas, borderRadius: 6, overflow: "hidden", boxShadow: "0 10px 18px -6px rgba(8,6,40,0.8)", borderBottom: `6px solid ${warna.mailerTua}` }}>
    {Array.from({ length: 60 }, (_, i) => <div key={i} style={{ position: "absolute", left: i * 14, top: 0, width: 3, height: i % 5 ? 14 : 26, backgroundColor: warna.tinta }} />)}
    <div style={{ ...gayaSemiPadat, fontWeight: 800, position: "absolute", right: 0, top: 0, bottom: 0, padding: "0 14px", fontSize: 38, lineHeight: "50px", backgroundColor: warna.kertas, color: warna.tinta }}>{cm} cm</div>
  </div>
);

const Hook: React.FC<{ t: number }> = ({ t }) => (
  <Adegan t={t} dari={-1} sampai={3.2}>
    <Pipa y={548} />
    <GamisLebar x={220} y={540} lebar={1.05} tinggi={1.55} goyang={0.8 * Math.sin(t * 2)} />
    <GamisLebar x={660} y={540} lebar={2.1 + 0.12 * Math.sin(maju01(t, 0.4, 0.6, lurus) * Math.PI)} tinggi={1.85} goyang={0.6 * Math.sin(t * 1.7 + 1)} />
    <Benda p={{ x: 150, y: 610 }} w={140} h={76}><Ukuran isi="S" /></Benda>
    <Benda p={{ x: 590, y: 610, s: 1 + 0.18 * Math.sin(maju01(t, 0.48, 0.5, lurus) * Math.PI) }} w={140} h={76}><Ukuran isi="XXL" /></Benda>
    <Benda z={4} p={{ x: 90, y: 800, r: 2 * Math.sin(t * 2.4) }} w={260} h={130} asal="50% -20%"><LabelGantung isi="Rp180.000" w={260} ukuran={44} /></Benda>
    <Benda z={4} p={{ x: 530, y: 800, s: 1 + 0.12 * Math.sin(maju01(t, 1.44, 0.5, lurus) * Math.PI), r: 2 * Math.sin(t * 2.4 + 1) }} w={260} h={130} asal="50% -20%"><LabelGantung isi="Rp180.000" w={260} ukuran={44} /></Benda>
    <SariPanggung t={t} p={{ x: 300, y: 1010, s: 1.3 }} raut="kaget" lirik={0.7} lirikY={-0.8} />
    <MejaRendah y={1380} />
  </Adegan>
);

/** Diukur, ditagih lebih mahal, lalu laku banyak sampai kainnya mengembang, dan tergulung lagi. */
const Parasut: React.FC<{ t: number }> = ({ t }) => {
  const kembang = maju01(t, 12.5, 2.3, halus);
  const lipat = maju01(t, 15.5, 1.0, halus);
  const besar = kembang * (1 - lipat);
  const kecil = 1 - maju01(t, 9.5, 0.4, halus);
  const laku = Math.round(12 * maju01(t, 13.2, 0.7, lurus));
  const gulung = maju01(t, 15.7, 0.6, halus);
  return (
    <Adegan t={t} dari={3.25} sampai={16.75} keluar="atas">
      <Pipa y={568} />
      {kecil > 0 ? <GamisLebar x={210 - 500 * (1 - kecil)} y={560} lebar={1.0} tinggi={1.35} /> : null}
      <SariPanggung t={t} p={{ x: 590, y: 1000, s: 1.3 }} raut={t < 7.3 ? "biasa" : t < 12.5 ? "lelah" : "kaget"} lirik={-0.6} lirikY={t < 9.7 ? -0.7 : 0.6} />
      <MejaRendah y={1370} />
      <GamisLebar z={besar > 0.05 ? 8 : 1} x={620 - 110 * Math.max(kembang, 1 - kecil)} y={560} lebar={2.0 + 2.1 * besar} tinggi={1.5 + 1.55 * besar} goyang={(1 + 3 * besar) * Math.sin(t * 2.6)} />
      <Benda p={{ x: 140 - 500 * (1 - kecil), y: 620 }} w={140} h={76}><Ukuran isi="S" /></Benda>
      <Benda z={9} p={{ x: 550 - 110 * Math.max(kembang, 1 - kecil), y: 628 + 30 * besar }} w={140} h={76}><Ukuran isi="XXL" /></Benda>
      {t > 4.9 && kecil > 0 ? <>
        <Benda z={5} p={{ x: 90 - 500 * (1 - kecil), y: 940 }} w={250} h={54} asal="0 50%"><Meteran w={Math.max(150, 240 * maju01(t, 5.0, 0.4))} cm={Math.round(52 * maju01(t, 5.0, 0.4))} /></Benda>
        <Benda z={5} p={{ x: 400, y: 960, o: kecil }} w={470} h={54} asal="0 50%"><Meteran w={Math.max(150, 440 * maju01(t, 5.6, 0.6))} cm={Math.round(68 * maju01(t, 5.6, 0.6))} /></Benda>
      </> : null}
      {t > 6.5 ? (
        <Benda z={6} p={{ ...lintasan(t, [[6.5, { x: 60, y: 1900, r: -14 }], [7.0, { x: 90, y: 1120, r: -3 }, 120], [9.5, { x: 90, y: 1120, r: -3 }], [9.9, { x: -700, y: 1160, r: -12 }]]) }} w={480} h={260}>
          <Kertas style={{ width: 480, height: 260, boxSizing: "border-box", padding: "26px 34px", whiteSpace: "nowrap" }}>
            <div style={{ ...gayaSemiPadat, fontSize: 38, color: tintaPudar(0.7) }}>Tagihan konveksi</div>
            <div style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 50, lineHeight: 1.4, color: warna.tinta }}>Gamis XXL</div>
            <div style={{ ...gayaJudul, fontSize: 62, color: "#A33A2C", transform: `scale(${taruh(t, 7.75, 0.3)})`, transformOrigin: "0 50%" }}>+Rp20.000</div>
          </Kertas>
        </Benda>
      ) : null}
      {t > 10.6 && t < 15.5 ? <Benda z={10} p={{ x: 340, y: 850, s: taruh(t, 10.7, 0.35) }} w={340} h={130} asal="50% 0%"><LabelGantung isi="Rp180.000" w={340} ukuran={58} /></Benda> : null}
      {t > 13.1 && t < 15.5 ? <Benda z={10} p={{ x: 250, y: 1060, s: taruh(t, 13.1, 0.3) }} w={520} h={116}><Plakat w={520} h={116} ukuran={62}>XXL laku {laku} pcs</Plakat></Benda> : null}
      {t > 14.35 && t < 15.5 ? <Benda z={11} p={{ x: 220, y: 1230, s: taruh(t, 14.4, 0.35) }} w={580} h={120}><Plakat w={580} h={120} ukuran={56} sorot><Koin s={70} />untungnya tipis</Plakat></Benda> : null}
      {gulung > 0 ? (
        <Benda z={12} p={{ x: 780 - 420 * gulung, y: 1180, r: -540 * gulung + 540, s: 0.5 + 0.5 * gulung }} w={300} h={130}>
          <svg width="300" height="130" viewBox="0 0 300 130" style={{ overflow: "visible" }} aria-hidden><rect y="10" width="270" height="110" rx="26" fill={kain.olive.utama} /><path d="M10 48 H260 M10 82 H260" stroke={kain.olive.gelap} strokeWidth="5" opacity="0.6" /><ellipse cx="270" cy="65" rx="26" ry="55" fill={kain.olive.terang} stroke={kain.olive.gelap} strokeWidth="4" /><path d="M270 32 Q286 64 270 92 Q258 72 270 54" fill="none" stroke={kain.olive.gelap} strokeWidth="5" /></svg>
        </Benda>
      ) : null}
    </Adegan>
  );
};

/** Form produk: harga tambahan dicentang untuk XXL. */
const Form: React.FC<{ t: number }> = ({ t }) => {
  const nyala = maju01(t, 18.35, 0.2);
  return (
    <Adegan t={t} dari={16.8} sampai={23.25} masuk="bawah">
      <HpDi x={60} y={520} s={0.78}>
        <KepalaToko judul="Ubah Produk" />
        <div style={{ padding: "26px 32px", position: "relative" }}>
          <Isian label="Harga" isi="Rp180.000" />
          <div style={{ marginTop: 34, height: 110, borderRadius: 14, display: "flex", alignItems: "center", gap: 24, padding: "0 24px", backgroundColor: warna.kertas, border: `5px solid ${nyala > 0.5 ? warna.navy : warna.mailerTua}`, ...gayaSemiPadat, fontWeight: 700, fontSize: 48, color: warna.tinta, whiteSpace: "nowrap" }}>
            <span style={{ width: 62, height: 62, borderRadius: 12, border: `5px solid ${nyala > 0.5 ? warna.navy : tintaPudar(0.45)}`, backgroundColor: nyala > 0.5 ? warna.navy : warna.kertas, boxSizing: "border-box", display: "flex", alignItems: "center", justifyContent: "center" }}>{nyala > 0.5 ? <svg width="44" height="44" viewBox="0 0 44 44" aria-hidden><path d="M8 23 L18 33 L36 11" stroke={warna.kertas} strokeWidth="7" fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg> : null}</span>
            Harga tambahan
          </div>
          <div style={{ marginTop: 30, opacity: maju01(t, 18.6, 0.3) }}>
            {["M", "L", "XL", "XXL"].map((u, i) => (
              <BarisData key={u} garis={i > 0} tinggi={112} ukuran={50} sorot={u === "XXL" && t > 20.3} style={{ padding: "0 18px" }} kiri={u} kanan={u === "XXL" ? (t > 20.3 ? ketik(t, 20.4, 0.5, "+Rp20.000") : "+Rp0") : "+Rp0"} />
            ))}
          </div>
          <div style={{ position: "absolute", left: 90, top: 250 }}><TitikKlik t={t} klik={18.35} /></div>
          <TombolHP style={{ marginTop: 34 }}>Simpan</TombolHP>
        </div>
      </HpDi>
      <Benda p={{ x: 610, y: 620 }} w={340} h={386}><Gamis w={340} warnaKain="olive" /></Benda>
      <Benda z={4} p={{ x: 710, y: 590, s: taruh(t, 18.7, 0.3) }} w={140} h={76}><Ukuran isi="XXL" /></Benda>
      {t > 21.1 ? <Benda z={5} p={{ ...lintasan(t, [[21.1, { x: 330, y: 1130, s: 0.5 }], [21.65, { x: 640, y: 810, s: 1, r: -4 + 2 * Math.sin(t * 3) }, 160]]) }} w={290} h={130}><LabelGantung isi="+Rp20.000" w={290} ukuran={50} sorot /></Benda> : null}
      <SariPanggung t={t} p={{ x: 610, y: 1120, s: 1.2 }} raut={t < 21 ? "biasa" : "senang"} lirik={-0.8} lirikY={-0.3} />
      <MejaRendah y={1470} />
    </Adegan>
  );
};

/** Layar pembeli: pilih ukuran, harganya ikut. */
const Pembeli: React.FC<{ t: number }> = ({ t }) => {
  const pilih = t > 24.75;
  const naik = maju01(t, 24.95, 0.6, halus);
  return (
    <Adegan t={t} dari={23.3} sampai={29.15}>
      <HpDi x={205} y={505} s={0.93}>
        <div style={{ height: 330, backgroundColor: warna.navyLembut, display: "flex", justifyContent: "center", paddingTop: 20, boxSizing: "border-box" }}><Gamis w={262} warnaKain="olive" /></div>
        <div style={{ padding: "26px 32px", position: "relative" }}>
          <div style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 48, color: warna.tinta }}>Gamis Raya</div>
          <div style={{ ...gayaJudul, fontSize: 76, lineHeight: 1.25, color: warna.navy, fontVariantNumeric: "tabular-nums", transform: `scale(${1 + 0.12 * Math.sin(naik * Math.PI)})`, transformOrigin: "0 50%" }}>{rp(180000 + 20000 * naik)}</div>
          <div style={{ ...gayaSemiPadat, fontSize: 38, color: tintaPudar(0.7), margin: "18px 0 14px" }}>Ukuran</div>
          <div style={{ display: "flex", gap: 16 }}>{["M", "L", "XL"].map((u) => <div key={u} style={{ ...gayaSemiPadat, fontWeight: 700, flex: 1, height: 92, borderRadius: 12, border: `4px solid ${warna.mailerTua}`, backgroundColor: warna.kertas, textAlign: "center", lineHeight: "84px", fontSize: 44, color: warna.tinta }}>{u}</div>)}</div>
          <div style={{ ...gayaSemiPadat, fontWeight: 700, marginTop: 16, height: 104, borderRadius: 12, border: `4px solid ${pilih ? warna.navy : warna.mailerTua}`, backgroundColor: pilih ? warna.navy : warna.kertas, color: pilih ? warna.kertas : warna.tinta, textAlign: "center", lineHeight: "96px", fontSize: 50 }}>XXL (+Rp 20.000)</div>
          <div style={{ position: "absolute", left: 330, top: 424 }}><TitikKlik t={t} klik={24.75} /></div>
        </div>
      </HpDi>
      {t > 26.7 ? <Benda z={9} p={{ x: 180, y: 1350 + 400 * (1 - taruh(t, 26.8, 0.4)) }} w={660} h={120}><Plakat w={660} h={120} ukuran={50}><Centang s={70} />Tidak perlu dijelaskan</Plakat></Benda> : null}
    </Adegan>
  );
};

/** Diskon menggunting label harga dasar saja. */
const Diskon: React.FC<{ t: number }> = ({ t }) => {
  const potong = t > 31.9;
  const jatuh = Math.max(0, t - 31.9);
  const jepit = t > 31.3 && t < 31.9 ? 0.5 + 0.5 * Math.cos((t - 31.3) * 10.5) : potong ? 0 : 1;
  return (
    <Adegan t={t} dari={29.2} sampai={35.8}>
      <Pipa y={548} />
      <GamisLebar x={510} y={540} lebar={2.0} tinggi={1.9} goyang={0.6 * Math.sin(t * 1.8)} />
      <Benda p={{ x: 440, y: 615 }} w={140} h={76}><Ukuran isi="XXL" /></Benda>
      <Benda z={4} p={{ x: 70, y: 760, r: 2 * Math.sin(t * 2.2) }} w={420} h={130} asal="50% -20%"><LabelGantung isi={potong ? "Rp162.000" : "Rp180.000"} coret={potong ? "Rp180.000" : undefined} w={420} ukuran={potong ? 52 : 70} /></Benda>
      <Benda z={4} p={{ x: 530, y: 760, s: 1 + 0.16 * Math.sin(maju01(t, 33.15, 0.6, lurus) * Math.PI), r: 2 * Math.sin(t * 2.2 + 1) }} w={400} h={130} asal="50% -20%"><LabelGantung isi="+Rp20.000" w={400} ukuran={66} sorot={t > 33.1} /></Benda>
      {potong && jatuh < 1 ? <Benda z={6} p={{ x: 120 - 90 * jatuh, y: 880 + 900 * jatuh * jatuh, r: -60 * jatuh }} w={230} h={80}><Plakat w={230} h={80} ukuran={44} merah>−Rp18.000</Plakat></Benda> : null}
      {t > 30.1 && t < 33.2 ? <Benda z={7} p={{ ...lintasan(t, [[30.1, { x: -500, y: 900, r: -20 }], [30.8, { x: -30, y: 880, r: -22 }], [32.3, { x: -30, y: 880, r: -22 }], [32.9, { x: -560, y: 980, r: -10 }]]) }} w={320} h={200}><div style={{ transform: "scaleX(-1)" }}><Gunting buka={jepit} /></div></Benda> : null}
      {t > 30.2 && t < 34.2 ? <Benda z={6} p={{ x: 90, y: 1130, s: taruh(t, 30.3, 0.3) }} w={400} h={110}><Plakat w={400} h={110} ukuran={54}>Diskon 10%</Plakat></Benda> : null}
      <SariPanggung t={t} p={{ x: 610, y: 1060, s: 1.25 }} raut="senang" lirik={-0.7} lirikY={-0.7} />
      <MejaRendah y={1410} />
      {t > 34.1 ? <Benda z={9} p={{ x: 90, y: 1130 + 300 * (1 - taruh(t, 34.25, 0.35)) }} w={500} h={220}><Kertas style={{ width: 500, height: 220, boxSizing: "border-box", padding: "26px 32px" }}><div style={{ ...gayaSemiPadat, fontSize: 42, color: tintaPudar(0.7) }}>Dibayar reseller</div><div style={{ ...gayaJudul, fontSize: 84, lineHeight: 1.25, color: warna.navy }}>Rp182.000</div></Kertas></Benda> : null}
    </Adegan>
  );
};

const Penutup: React.FC<{ t: number }> = ({ t }) => (
  <Adegan t={t} dari={35.85}>
    <Pipa y={688} />
    {(["M", "L", "XL", "XXL"] as const).map((u, i) => {
      const x = [142, 340, 545, 815][i];
      return (
        <div key={u}>
          <GamisLebar x={x} y={680} lebar={[0.72, 0.8, 0.9, 1.15][i]} tinggi={[1.0, 1.05, 1.1, 1.2][i]} goyang={Math.sin(t * 2 + i)} />
          <Benda z={3} p={{ x: x - 70, y: 740, s: 0.75 * taruh(t, 36.1 + i * 0.12, 0.3) }} w={140} h={76}><Ukuran isi={u} /></Benda>
          <Benda z={4} p={{ x: x - (u === "XXL" ? 115 : 90), y: 890, s: taruh(t, 36.5 + i * 0.2, 0.3) }} w={220} h={130} asal="50% 0%"><LabelGantung isi={u === "XXL" ? "Rp200.000" : "Rp180.000"} w={u === "XXL" ? 230 : 180} ukuran={u === "XXL" ? 37 : 29} sorot={u === "XXL"} /></Benda>
        </div>
      );
    })}
    <SariPanggung t={t} p={{ x: 380, y: 1060, s: 1.25 }} raut="senang" lirik={0.5} lirikY={-0.6} tepuk={0} />
    <MejaRendah y={1400} />
  </Adegan>
);

const EFEK: EfekSuara[] = [
  ["ketuk", 0.48, 0.3], ["bip", 1.44, 0.2, 1.2], ["sedot", 3.25, 0.2], ["kertas", 5.0, 0.26], ["kertas", 5.6, 0.3], ["kertas", 6.7, 0.4], ["ketuk", 7.8, 0.34], ["sedot", 9.5, 0.2], ["ketuk", 10.75, 0.26], ["sedot", 12.5, 0.36, 0.6], ["ketuk", 13.15, 0.3], ["salah", 14.45, 0.26], ["sedot", 15.5, 0.34, 1.3],
  ["sedot", 16.8, 0.2], ["ketuk", 18.35, 0.42], ["ketuk", 20.5, 0.24, 1.3], ["bip", 21.65, 0.26, 1.4], ["sedot", 23.3, 0.2], ["ketuk", 24.75, 0.42], ["bip", 25.4, 0.24, 1.3], ["ketuk", 26.9, 0.28], ["sedot", 29.2, 0.2], ["ketuk", 30.35, 0.28], ["saklar", 31.35, 0.24], ["cap", 31.9, 0.4, 1.2], ["bip", 33.2, 0.24, 1.3], ["kertas", 34.3, 0.34], ["sedot", 35.85, 0.2],
  ...[0, 1, 2, 3].map((i) => ["ketuk", 36.55 + i * 0.2, 0.24, 1 + i * 0.1] as EfekSuara),
];

export const UkuranXxlDisamakan: React.FC = () => (
  <RakitReels
    akhir={AKHIR} narasi="R61-ukuran-xxl-harganya-disamakan" ajakan={38.94} mundur={39.0} efek={EFEK}
    getar={(t) => sentakan(t, 31.9, 7)}
    judul={[
      [-1, 3.15, ["Ukuran XXL,", "harganya disamakan?"], 100, "disamakan?"],
      [3.7, 6.4, ["Kainnya", "lebih banyak"]],
      [6.55, 9.6, ["Konveksi minta", "tambahan"]],
      [9.86, 12.4, ["Di toko", "harganya sama"]],
      [12.58, 16.7, ["XXL laku 12,", "untungnya tipis"]],
      [17.1, 19.85, ["Di Kelolify, centang", "Harga tambahan"]],
      [19.99, 23.2, ["Isi khusus", "untuk XXL"]],
      [23.6, 26.6, ["Pembeli", "langsung lihat"]],
      [26.76, 29.1, ["Tidak perlu dijelaskan", "lagi di chat"]],
      [29.5, 32.95, ["Diskon memotong", "harga dasarnya"]],
      [33.13, 35.75, ["Tambahannya", "tetap utuh"]],
      [36.1, AKHIR + 1, ["Ukuran besar Anda,", "harganya sudah beda?"]],
    ]}
  >
    {(t) => <><Hook t={t} /><Parasut t={t} /><Form t={t} /><Pembeli t={t} /><Diskon t={t} /><Penutup t={t} /></>}
  </RakitReels>
);
