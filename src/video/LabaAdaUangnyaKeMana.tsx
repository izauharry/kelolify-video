/**
 * R87 · Laba ada, uangnya ke mana? — naskah: `naskah/R87-laba-ada-uangnya-ke-mana.md`.
 * Satu jam `t` (detik) mengikuti kata di narasi jadi. Kejutannya: bak uang yang baru terisi punya empat pipa di dasarnya; tiap pipa
 * menyala saat jenis pengeluarannya disebut dan isi baknya turun.
 */
import { detik, gayaSemiPadat, warna } from "../brand";
import { durasiDenganOutro } from "../komponen";
import { Benda, lintasan, maju01, TitikKlik } from "../komponen/analogi";
import { KartuAngka, Koin, MejaRendah, MERAH, Plakat } from "./reels/benda";
import { type EfekSuara, halus, KepalaToko, lurus, rp, SariPanggung, sentakan } from "./reels/bersama";
import { angkaKe, KartuHp, Muncul, Pemilik } from "./reels/kas";
import { HIJAU, HpMini } from "./reels/kumpulan";
import { BakUang, Batang, Dompet, Pipa, RakPapan, Terlipat } from "./reels/neraca";
import { Adegan, BulatTanya, HpDi, RakitReels } from "./reels/panggung";

const AKHIR = 38.4;
export const DURASI_LABA_ADA = durasiDenganOutro(detik(AKHIR));

const Hook: React.FC<{ t: number }> = ({ t }) => (
  <Adegan t={t} dari={-1} sampai={2.5}>
    <Benda z={2} p={{ x: 80, y: 560 + 8 * Math.sin(t * 4), r: -3 }} w={470} h={240}><KartuAngka judul="Untung" angka="Rp9.000.000" w={470} h={240} ukuran={66} ukuranJudul={54} sorot /></Benda>
    <Pemilik t={t} p={{ x: 560, y: 760, s: 1.35 }} raut="kaget" lirik={-0.8} lirikY={t < 1 ? -0.5 : 0.7} />
    <MejaRendah y={1200} />
    <Benda z={3} p={{ x: 80, y: 1110, r: 4 * Math.sin(t * 8), s: 1.1 }} w={380} h={260} asal="0 0"><Dompet label="Kok kosong?" buka={1} /></Benda>
  </Adegan>
);

const Turun: React.FC<{ t: number }> = ({ t }) => (
  <Adegan t={t} dari={2.55} sampai={9.35}>
    <Muncul t={t} d={3.0} x={60} y={550} w={440} h={250} z={3} r={-2}><KartuAngka judul="Laba bulan ini" angka={rp(angkaKe(t, 3.9, 0.8, 0, 9000000))} w={440} h={250} ukuran={60} ukuranJudul={46} sorot={t > 4.7 && t < 6.2} /></Muncul>
    <Pemilik t={t} p={{ x: 120, y: 890, s: 1.35 }} raut={t < 7.9 ? "senang" : "kaget"} lirik={t < 6.3 ? 0 : 0.9} lirikY={t < 6.3 ? -0.9 : -0.3} />
    <MejaRendah y={1330} />
    <Benda z={4} p={lintasan(t, [[6.2, { x: 1150, y: 560, r: 14 }], [6.65, { x: 540, y: 560, r: 2 }, 40]])} w={420} h={520}>
      <HpMini w={420} h={520}>
        <div style={{ ...gayaSemiPadat, fontWeight: 700, height: 100, backgroundColor: warna.navy, color: warna.kertas, fontSize: 46, display: "flex", alignItems: "center", justifyContent: "center" }}>m-Banking</div>
        <div style={{ padding: "26px 16px", textAlign: "center" }}><div style={{ ...gayaSemiPadat, fontSize: 40, color: warna.tinta }}>Bulan ini</div>
          <div style={{ ...gayaSemiPadat, fontWeight: 800, fontSize: 50, color: t > 7.9 ? MERAH : warna.navy, whiteSpace: "nowrap", marginTop: 6 }}>{t < 7.8 ? "…" : `−${rp(angkaKe(t, 7.85, 0.6, 0, 3000000))}`}</div>
          <svg width="340" height="170" viewBox="0 0 340 170" style={{ marginTop: 20 }} aria-hidden><path d="M14 20 L100 50 L170 38 L320 150" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - maju01(t, 7.8, 0.9, halus)} fill="none" stroke={MERAH} strokeWidth="16" strokeLinecap="round" strokeLinejoin="round" /></svg></div>
      </HpMini>
    </Benda>
  </Adegan>
);

const Bingung: React.FC<{ t: number }> = ({ t }) => (
  <Adegan t={t} dari={9.4} sampai={13.65} keluar="atas">
    <Muncul t={t} d={9.7} x={70} y={550} w={420} h={170} z={3} r={-3}><KartuAngka judul="Laba" angka="+9 juta" w={420} h={170} ukuran={76} ukuranJudul={42} /></Muncul>
    <Muncul t={t} d={9.9} x={530} y={550} w={420} h={170} z={3} r={3}><KartuAngka judul="Rekening" angka="−3 juta" w={420} h={170} ukuran={76} ukuranJudul={42} merah /></Muncul>
    <Pemilik t={t} p={{ x: 90, y: 870, s: 1.4 }} raut="kaget" lirik={t < 11.9 ? 0.9 : 0} lirikY={-0.2} />
    <SariPanggung t={t} p={{ x: 560, y: 870, s: 1.4 }} raut={t < 11.9 ? "biasa" : "lelah"} lirik={-0.9} miring={t > 12.2 ? 4 * Math.sin(t * 9) : 0} />
    <MejaRendah y={1330} />
    <Muncul t={t} d={10.9} x={200} y={760} z={4} r={8 * Math.sin(t * 5)}><BulatTanya s={110}>?</BulatTanya></Muncul>
    <Muncul t={t} d={12.6} x={820} y={760} z={4} r={-8 * Math.sin(t * 5)}><BulatTanya s={110}>?</BulatTanya></Muncul>
  </Adegan>
);

const KELUAR = [["Produksi", 15, 24.3], ["Stok baru", 10, 24.95], ["Operasional", 5, 25.75], ["Pemilik", 3, 27.0]] as const;
const ArusKas: React.FC<{ t: number }> = ({ t }) => {
  const buka = t > 16.35;
  return (
    <Adegan t={t} dari={13.7} sampai={20.1} masuk="bawah">
      <HpDi x={205} y={505} s={0.93}>
        <KepalaToko judul={buka ? "Arus Kas" : "Laporan"} />
        <div style={{ padding: "24px 32px", position: "relative" }}>
          {!buka ? <>
            <KartuHp judul="Laba Rugi" /><KartuHp judul="Neraca" /><KartuHp judul="Arus Kas" aktif={t > 15.7} sorot={t > 15.7} />
            <div style={{ position: "absolute", left: 330, top: 390 }}><TitikKlik t={t} klik={16.2} /></div>
          </> : <>
            <KartuHp judul="Kas Masuk" tinggi={112} kanan={<span style={{ color: HIJAU }}>Rp30.000.000</span>} sorot={t > 16.6 && t < 17.6} ukuran={38} />
            <KartuHp judul="Kas Keluar" tinggi={112} kanan={<span style={{ color: MERAH }}>Rp33.000.000</span>} sorot={t > 17.6 && t < 18.4} ukuran={38} />
            <div style={{ padding: "4px 24px 0" }}>{KELUAR.map(([n, v], i) => <div key={n} style={{ ...gayaSemiPadat, fontWeight: 600, display: "flex", justifyContent: "space-between", fontSize: 38, height: 70, alignItems: "center", borderBottom: `3px solid ${warna.mailerTua}`, color: warna.tinta, opacity: maju01(t, 18.35 + i * 0.22, 0.25) }}><span>{n === "Pemilik" ? "Diambil pemilik" : n}</span><span>Rp{v}.000.000</span></div>)}</div>
          </>}
        </div>
      </HpDi>
    </Adegan>
  );
};

/** Bak uang: terisi 30 juta, lalu empat pipa menyala bergantian dan isinya turun. */
const Bak: React.FC<{ t: number }> = ({ t }) => {
  const isi = 0.2 + 0.7 * maju01(t, 20.6, 1.0, halus) - KELUAR.reduce((a, [, v, d]) => a + (0.77 * v) / 33 * maju01(t, d, 0.6, halus), 0);
  const keluar = KELUAR.reduce((a, [, v, d]) => a + v * maju01(t, d, 0.45, lurus), 0);
  return (
    <Adegan t={t} dari={20.15} sampai={28.15}>
      <Muncul t={t} d={20.5} x={60} y={545} w={430} h={170} z={6}><KartuAngka judul="Masuk" angka={rp(angkaKe(t, 20.6, 0.85, 0, 30000000))} w={430} h={170} ukuran={58} ukuranJudul={42} /></Muncul>
      <Muncul t={t} d={22.2} x={530} y={545} w={430} h={170} z={6}><KartuAngka judul="Keluar" angka={t < 24.2 ? "Rp33.000.000" : rp(Math.round(keluar) * 1000000)} w={430} h={170} ukuran={58} ukuranJudul={42} merah sorot={t > 27.5} /></Muncul>
      {Array.from({ length: 12 }, (_, i) => { const d = 20.5 + i * 0.09; return t < d || t > d + 0.45 ? null : <Benda key={i} z={1} p={lintasan(t, [[d, { x: 200 + ((i * 83) % 600), y: 700 }], [d + 0.45, { x: 200 + ((i * 83) % 600), y: 960, r: 160 }]])} w={70} h={70}><Koin s={70} /></Benda>; })}
      <Benda z={2} p={{ x: 130, y: 780 }} w={760} h={360}><BakUang isi={isi} goyang={t} /></Benda>
      {KELUAR.map(([n, v, d], i) => {
        const x = 165 + i * 193;
        const nyala = maju01(t, d, 0.2);
        return (
          <div key={n}>
            <div style={{ position: "absolute", left: x, top: 1136, zIndex: 3 }}><Pipa nyala={t > d + 0.9 ? 0 : nyala} t={t} panjang={120} /></div>
            <div style={{ position: "absolute", left: x - 36, top: 1268, width: 182, height: 150, zIndex: 4, borderRadius: 12, backgroundColor: t > d ? (t < d + 0.9 ? warna.stabilo : warna.kertas) : warna.navyTerang, color: t > d ? warna.tinta : warna.kertas, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", whiteSpace: "nowrap", transform: `scale(${1 + 0.07 * Math.sin(maju01(t, d, 0.35, lurus) * Math.PI)})` }}>
              <div style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 31 }}>{n}</div><div style={{ ...gayaSemiPadat, fontWeight: 800, fontSize: 50 }}>{t > d ? `${v} jt` : "…"}</div>
            </div>
          </div>
        );
      })}
    </Adegan>
  );
};

/** Koin yang keluar tadi mendarat di rak sebagai barang. */
const JadiBarang: React.FC<{ t: number }> = ({ t }) => {
  const KAIN = ["navy", "dusty", "olive", "maroon", "navy", "dusty", "olive", "maroon", "navy"] as const;
  return (
    <Adegan t={t} dari={28.2} sampai={32.65}>
      <Benda z={2} p={{ x: 360, y: 600 }} w={600} h={660}><RakPapan w={600} h={660} papan={3} /></Benda>
      <SariPanggung t={t} p={{ x: 40, y: 900, s: 1.15 }} raut="senang" lirik={0.9} lirikY={-0.5} />
      <MejaRendah y={1260} />
      {KAIN.map((k, i) => {
        const d = 29.3 + i * 0.16;
        const ubah = maju01(t, d + 0.5, 0.25, lurus);
        const x = 395 + (i % 3) * 182; const y = 720 + Math.floor(i / 3) * 220;
        return t < d ? null : <Benda key={i} z={4} p={lintasan(t, [[d, { x: 120, y: 620 }], [d + 0.5, { x, y }, 130]])} w={150} h={74}>{ubah < 0.5 ? <div style={{ marginLeft: 35, transform: `scaleX(${1 - ubah * 2})` }}><Koin s={80} /></div> : <div style={{ transform: `scaleX(${ubah * 2 - 1})` }}><Terlipat warnaKain={k} /></div>}</Benda>;
      })}
      <Muncul t={t} d={30.9} x={380} y={1290} w={560} h={120} z={6}><Plakat w={560} h={120} ukuran={56} sorot>Stok belum terjual</Plakat></Muncul>
    </Adegan>
  );
};

const Penutup: React.FC<{ t: number }> = ({ t }) => (
  <Adegan t={t} dari={32.7}>
    <SariPanggung t={t} p={{ x: 340, y: 690, s: 1.45 }} raut="senang" lirik={Math.sin(t * 2)} lirikY={0.2} />
    <MejaRendah y={1170} />
    {([["Naik?", 70, 1, 300], ["Turun?", 700, -1, 170]] as const).map(([n, x, s, h]) => { const u = h + 24 * s * Math.sin(t * 2.4); return <Benda key={n} z={3} p={{ x, y: 1400 - u }} w={260} h={u}><Batang w={260} h={u} isi={s > 0 ? warna.stabilo : warna.navyTerang} bawah={n} ukuran={60} /></Benda>; })}
    <div style={{ position: "absolute", left: 0, right: 0, top: 1400, height: 10, backgroundColor: warna.navyTerang, zIndex: 3 }} />
    <div style={{ position: "absolute", left: 440, top: 1230, zIndex: 4 }}><BulatTanya s={130}>?</BulatTanya></div>
  </Adegan>
);

const EFEK: EfekSuara[] = [
  ["bip", 0.2, 0.24, 1.3], ["salah", 1.2, 0.24], ["sedot", 2.55, 0.2], ["kertas", 3.05, 0.3], ["ketuk", 4.1, 0.24, 1.2], ["ketuk", 4.5, 0.24, 1.3], ["sedot", 6.3, 0.26], ["salah", 7.9, 0.28], ["ketuk", 8.4, 0.3, 0.8], ["sedot", 9.4, 0.2], ["ketuk", 9.75, 0.26], ["ketuk", 9.95, 0.26, 1.1], ["bip", 10.95, 0.26], ["bip", 12.65, 0.26, 0.85],
  ["sedot", 13.7, 0.22], ["ketuk", 16.2, 0.44], ["ketuk", 18.4, 0.22, 1.2], ["ketuk", 18.62, 0.22, 1.25], ["ketuk", 18.84, 0.22, 1.3], ["ketuk", 19.06, 0.22, 1.35], ["sedot", 20.15, 0.2], ["kertas", 20.6, 0.34, 1.3], ["kertas", 21.0, 0.34, 1.4], ["kertas", 21.4, 0.34, 1.5], ["ketuk", 22.25, 0.34], ["sedot", 24.3, 0.44, 0.8], ["sedot", 24.95, 0.44, 0.9], ["sedot", 25.75, 0.44, 1.0], ["sedot", 27.0, 0.44, 1.15], ["salah", 27.55, 0.2], ["sedot", 28.2, 0.2], ["ketuk", 29.85, 0.3], ["ketuk", 30.15, 0.3, 1.1], ["ketuk", 30.45, 0.3, 1.2], ["ketuk", 30.75, 0.3, 1.3], ["cap", 30.95, 0.4], ["sedot", 32.7, 0.2], ["bip", 33.6, 0.2, 1.3],
];

export const LabaAdaUangnyaKeMana: React.FC = () => (
  <RakitReels
    akhir={AKHIR} narasi="R87-laba-ada-uangnya-ke-mana" ajakan={35.9} mundur={35.95} efek={EFEK}
    getar={(t) => sentakan(t, 7.95, 6)}
    judul={[
      [-1, 2.45, ["Laba ada,", "uangnya ke mana?"], 112, "mana?"],
      [2.93, 5.7, ["Laporannya", "untung 9 juta"]],
      [5.85, 9.3, ["Rekeningnya", "turun 3 juta"]],
      [9.78, 13.6, ["Untungnya", "di mana?"]],
      [14.08, 16.5, ["Di Kelolify, buka", "Arus Kas"]],
      [16.65, 20.05, ["Masuk dan keluar,", "per jenisnya"]],
      [20.53, 22.0, ["Masuk", "30 juta"]],
      [22.15, 28.1, ["Keluar 33 juta,", "ini rinciannya"]],
      [28.58, 30.2, ["Untungnya", "tidak hilang"]],
      [30.35, 32.6, ["Uangnya sedang", "jadi barang"]],
      [33.08, AKHIR + 1, ["Uang toko Anda", "naik atau turun?"]],
    ]}
  >
    {(t) => <><Hook t={t} /><Turun t={t} /><Bingung t={t} /><ArusKas t={t} /><Bak t={t} /><JadiBarang t={t} /><Penutup t={t} /></>}
  </RakitReels>
);
