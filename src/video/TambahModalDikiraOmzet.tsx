/**
 * R82 · Tambah modal, kok dikira omzet? — naskah: `naskah/R82-tambah-modal-dikira-omzet.md`.
 * Satu jam `t` (detik) mengikuti kata di narasi jadi. Kejutannya: batang uang masuk yang tinggi terbelah, bagian modalnya lepas
 * dan jatuh ke celengan Modal; omzet yang tersisa tetap 20 juta.
 */
import { detik, gayaSemiPadat, tintaPudar, warna } from "../brand";
import { durasiDenganOutro } from "../komponen";
import { Benda, lintasan, maju01, taruh, TitikKlik } from "../komponen/analogi";
import { KartuAngka, MejaRendah, Plakat } from "./reels/benda";
import { cepat, type EfekSuara, halus, KepalaToko, lurus, rp, SariPanggung, sentakan, TombolHP } from "./reels/bersama";
import { AmplopPolos, angkaKe, IkatUang, KartuHp, Muncul, Pemilik } from "./reels/kas";
import { BarisData, CapDarat, Lembar } from "./reels/kumpulan";
import { Batang, Bulatan, Celengan, Dompet } from "./reels/neraca";
import { Adegan, BulatTanya, HpDi, Isian, ketik, RakitReels } from "./reels/panggung";

const AKHIR = 40.05;
export const DURASI_TAMBAH_MODAL = durasiDenganOutro(detik(AKHIR));

const Hook: React.FC<{ t: number }> = ({ t }) => {
  const h = 330 + 240 * maju01(t, 0.35, 0.8, halus) + 8 * Math.sin(t * 6);
  return (
    <Adegan t={t} dari={-1} sampai={2.9}>
      {[190, 250].map((b, i) => <Benda key={b} z={1} p={{ x: 90 + i * 170, y: 1210 - b }} w={140} h={b}><Batang w={140} h={b} isi={warna.navyTerang} /></Benda>)}
      <Benda z={1} p={{ x: 440, y: 1210 - h }} w={220} h={h}><Batang w={220} h={h} isi={warna.stabilo} bawah="Omzet?" ukuran={54} /></Benda>
      <SariPanggung t={t} p={{ x: 660, y: 770, s: 1.3 }} raut={t < 1.3 ? "senang" : "kaget"} lirik={-0.9} lirikY={-0.5} />
      <MejaRendah y={1210} />
      <Benda z={3} p={{ x: 90, y: 1230, r: -4 + 2 * Math.sin(t * 5) }} w={360} h={223}><AmplopPolos w={360} atas="Uang pemilik" bawah="Modal" ukuran={60} /></Benda>
    </Adegan>
  );
};

/** Uang dari dompet pemilik pindah ke rekening toko. */
const Transfer: React.FC<{ t: number }> = ({ t }) => (
  <Adegan t={t} dari={2.95} sampai={8.45}>
    <Muncul t={t} d={3.5} x={80} y={555} w={370} h={110} z={2} r={-4} sampai={5.9}><Plakat w={370} ukuran={50}>Stok Lebaran</Plakat></Muncul>
    <Pemilik t={t} p={{ x: 90, y: 760, s: 1.35 }} raut="senang" lirik={0.7} lirikY={0.5} />
    <MejaRendah y={1200} />
    <Benda z={4} p={{ x: 90, y: 1130, s: 0.95 }} w={380} h={260} asal="0 0"><Dompet label="Pribadi" buka={maju01(t, 5.0, 0.3)} /></Benda>
    {[0, 1, 2, 3].map((i) => { const d = 5.55 + i * 0.3; return t < d || t > d + 0.7 ? null : <Benda key={i} z={5} p={lintasan(t, [[d, { x: 150, y: 1060, s: 0.7 }], [d + 0.7, { x: 620, y: 820, s: 0.75, r: 16 }, 150]])} w={250} h={160}><IkatUang nominal="2,5 jt" /></Benda>; })}
    <Benda z={6} p={{ x: 500, y: 850, s: taruh(t, 4.9, 0.35) * (1 + 0.05 * Math.sin(maju01(t, 7.2, 0.4, lurus) * Math.PI)) }} w={450} h={250}><KartuAngka judul="Rekening toko" angka={`+${rp(angkaKe(t, 6.2, 1.0, 0, 10000000))}`} w={450} h={250} ukuran={52} ukuranJudul={46} sorot={t > 7.2} /></Benda>
  </Adegan>
);

/** Kertas uang masuk: girang dulu, lalu ketahuan isinya. */
const Kertas30: React.FC<{ t: number }> = ({ t }) => {
  const pecah = t > 14.5;
  return (
    <Adegan t={t} dari={8.5} sampai={16.45} keluar="atas">
      <SariPanggung t={t} p={{ x: 360, y: 930, s: 1.25 }} raut={t < 12.3 ? "biasa" : t < 14 ? "senang" : "kaget"} lirikY={-0.8} miring={t > 12.4 && t < 13.9 ? 6 * Math.sin(t * 11) : 0} />
      <MejaRendah y={1340} />
      <Benda z={2} p={{ x: 110, y: 545 }} w={800} h={390}>
        <Lembar judul="Akhir bulan" w={800} h={390} ukuran={54}>
          <BarisData kiri="Uang masuk" kanan={rp(angkaKe(t, 11.0, 0.8, 0, 30000000))} ukuran={56} tinggi={94} sorot={t > 12.3 && !pecah} />
          <div style={{ opacity: maju01(t, 13.95, 0.3) }}><BarisData kiri="Penjualan" kanan="Rp20.000.000" ukuran={50} tinggi={84} /></div>
          <div style={{ opacity: maju01(t, 14.5, 0.25) }}><BarisData kiri="Uang pemilik" kanan="Rp10.000.000" ukuran={50} tinggi={84} sorot={pecah} /></div>
        </Lembar>
      </Benda>
      <Muncul t={t} d={12.75} x={60} y={990} w={320} h={110} z={4} r={-6} sampai={13.95}><Plakat w={320} ukuran={50} sorot>Omzet naik!</Plakat></Muncul>
      <Muncul t={t} d={15.65} x={690} y={990} w={270} h={110} z={4} r={5}><Plakat w={270} ukuran={56} sorot>Modal!</Plakat></Muncul>
    </Adegan>
  );
};

const Form: React.FC<{ t: number }> = ({ t }) => {
  const buka = t > 18.85;
  return (
    <Adegan t={t} dari={16.5} sampai={23.05} masuk="bawah">
      <HpDi x={205} y={505} s={0.93}>
        <KepalaToko judul={buka ? "Setoran Modal" : "Biaya"} />
        <div style={{ padding: "26px 32px", position: "relative" }}>
          {!buka ? <>
            <KartuHp judul="Catat Biaya" /><KartuHp judul="Prive / Ambil Pemilik" /><KartuHp judul="Setoran Modal" aktif={t > 18.1} sorot={t > 18.1} /><KartuHp judul="Anggaran" />
            <div style={{ position: "absolute", left: 330, top: 390 }}><TitikKlik t={t} klik={18.7} /></div>
          </> : <>
            <Isian label="Nominal" aktif={t > 19.2 && t < 20.4} isi={ketik(t, 19.45, 0.7, "Rp10.000.000")} />
            <div style={{ ...gayaSemiPadat, fontSize: 36, color: tintaPudar(0.7), margin: "30px 0 14px" }}>Masuk ke</div>
            {([["Tunai", 20.4], ["Rekening toko", 20.65]] as const).map(([n, d], i) => <KartuHp key={n} judul={n} tinggi={116} muncul={taruh(t, d, 0.3)} aktif={i === 1 && t > 21.5} kanan={<Bulatan pilih={i === 1 && t > 21.5} />} />)}
            <div style={{ position: "absolute", left: 540, top: 460 }}><TitikKlik t={t} klik={21.45} /></div>
            <TombolHP tinggi={116} style={{ marginTop: 20 }}>{t > 22.6 ? "Tersimpan" : "Simpan"}</TombolHP>
            <div style={{ position: "absolute", left: 300, top: 600 }}><TitikKlik t={t} klik={22.5} /></div>
          </>}
        </div>
      </HpDi>
    </Adegan>
  );
};

/** Batang 30 juta terbelah: modal jatuh ke celengan, omzet tetap. */
const Belah: React.FC<{ t: number }> = ({ t }) => {
  const d = 26.0;
  const jatuh = maju01(t, d + 0.5, 0.45, cepat);
  const g = maju01(t, d, 0.5, halus);
  return (
    <Adegan t={t} dari={23.1} sampai={29.55}>
      <Muncul t={t} d={23.45} x={500} y={550} w={450} h={200} z={2}><KartuAngka judul="Saldo rekening" angka={rp(angkaKe(t, 24.4, 0.7, 20000000, 30000000))} w={450} h={200} ukuran={56} ukuranJudul={44} /></Muncul>
      <Benda z={2} p={{ x: 90, y: 970 }} w={330} h={370}><Batang w={330} h={370} sobekAtas={t > d} atas="Omzet" bawah={t > 26.2 ? "20 juta" : ""} ukuran={74} /></Benda>
      {t < d + 0.97 ? <Benda z={3} p={{ x: 90 + 480 * g, y: 786 - 120 * Math.sin(g * Math.PI) + 330 * jatuh, r: 14 * g * (1 - jatuh), s: 1 - 0.62 * jatuh }} w={330} h={196}><Batang w={330} h={196} isi={warna.stabilo} sobekBawah={t > d} atas={t > 24.3 ? "+10 juta" : ""} ukuran={74} /></Benda> : null}
      <MejaRendah y={1340} />
      <Benda z={4} p={{ x: 570, y: 1020, s: taruh(t, 24.9, 0.35) }} w={340} h={330} asal="50% 100%"><Celengan label="Modal" kempis={Math.sin(maju01(t, d + 0.95, 0.4, lurus) * Math.PI)} /></Benda>
      <div style={{ position: "absolute", left: 120, top: 830, zIndex: 6 }}><CapDarat t={t} pada={27.0} ukuran={62} miring={-7}>Tetap</CapDarat></div>
      <Muncul t={t} d={28.1} x={560} y={830} w={370} h={110} z={6} r={3}><Plakat w={370} ukuran={46} sorot>Bukan penjualan</Plakat></Muncul>
    </Adegan>
  );
};

const SETOR = [["12 Februari", 10000000], ["3 Juni", 10000000], ["18 Agustus", 5000000]] as const;
const Total: React.FC<{ t: number }> = ({ t }) => (
  <Adegan t={t} dari={29.6} sampai={34.75}>
    {SETOR.map(([tgl, n], i) => <Benda key={tgl} z={2 + i} p={lintasan(t, [[29.75 + i * 0.35, { x: 1150, y: 580 + i * 40, r: 18 }], [30.2 + i * 0.35, { x: 60 + i * 300, y: 570 + (i % 2) * 40, r: [-5, 2, 5][i] }, 50]])} w={300} h={186}><AmplopPolos w={300} atas={tgl} bawah={rp(n)} ukuran={34} /></Benda>)}
    <Muncul t={t} d={33.0} x={150} y={850} w={720} h={210} z={6}><KartuAngka judul="Total setoran tahun ini" angka={rp(angkaKe(t, 33.2, 0.7, 0, 25000000))} w={720} h={210} ukuran={100} ukuranJudul={46} sorot /></Muncul>
    <Pemilik t={t} p={{ x: 340, y: 1080, s: 1.2 }} raut={t < 33.3 ? "biasa" : "senang"} lirikY={-0.9} />
    <MejaRendah y={1420} />
  </Adegan>
);

const Penutup: React.FC<{ t: number }> = ({ t }) => (
  <Adegan t={t} dari={34.8}>
    <SariPanggung t={t} p={{ x: 90, y: 720, s: 1.4 }} raut="senang" lirik={0.5} />
    <Pemilik t={t} p={{ x: 560, y: 720, s: 1.4 }} raut="senang" lirik={-0.5} />
    <MejaRendah y={1180} />
    <Benda z={3} p={{ x: 390, y: 1060, r: 2 * Math.sin(t * 3) }} w={340} h={330} asal="50% 100%"><Celengan label="Modal" /></Benda>
    <Muncul t={t} d={36.3} x={725} y={1270} z={5} r={8 * Math.sin(t * 4)}><BulatTanya s={120}>?</BulatTanya></Muncul>
  </Adegan>
);

const EFEK: EfekSuara[] = [
  ["sedot", 0.35, 0.28, 0.9], ["bip", 1.15, 0.24], ["sedot", 2.95, 0.2], ["ketuk", 3.55, 0.3], ["ketuk", 4.95, 0.28], ["kertas", 5.6, 0.34], ["kertas", 5.9, 0.34, 1.1], ["kertas", 6.2, 0.34, 1.2], ["kertas", 6.5, 0.34, 1.3], ["cap", 7.2, 0.34], ["sedot", 8.5, 0.2], ["ketuk", 11.1, 0.24, 1.2], ["ketuk", 11.5, 0.24, 1.3], ["bip", 12.8, 0.3, 1.2], ["kertas", 14.0, 0.28], ["salah", 14.55, 0.24], ["ketuk", 15.7, 0.34],
  ["sedot", 16.5, 0.22], ["ketuk", 18.7, 0.44], ["ketuk", 19.5, 0.24, 1.3], ["ketuk", 19.8, 0.22, 1.3], ["ketuk", 21.45, 0.42], ["ketuk", 22.5, 0.44], ["sedot", 23.1, 0.2], ["ketuk", 24.4, 0.26, 1.2], ["kertas", 26.0, 0.5, 0.8], ["jatuh", 26.95, 0.5], ["cap", 27.1, 0.44], ["ketuk", 28.15, 0.34], ["sedot", 29.6, 0.2], ["kertas", 30.0, 0.34], ["kertas", 30.35, 0.34, 1.1], ["kertas", 30.7, 0.34, 1.2], ["cap", 33.05, 0.4], ["sedot", 34.8, 0.2], ["bip", 35.5, 0.2, 1.3],
];

export const TambahModalDikiraOmzet: React.FC = () => (
  <RakitReels
    akhir={AKHIR} narasi="R82-tambah-modal-dikira-omzet" ajakan={37.66} mundur={37.7} efek={EFEK}
    getar={(t) => sentakan(t, 26.95, 8) + sentakan(t, 27.15, 6)}
    judul={[
      [-1, 2.85, ["Tambah modal,", "dikira omzet?"], 112, "omzet?"],
      [3.33, 4.65, ["Mau stok", "barang Lebaran"]],
      [4.74, 8.4, ["Transfer uang", "pribadi 10 juta"]],
      [8.9, 12.2, ["Uang masuknya", "30 juta"]],
      [12.34, 13.85, ["Wah,", "omzet naik!"]],
      [13.94, 16.4, ["Padahal 10 juta", "itu modal"]],
      [16.87, 19.05, ["Di Kelolify, buka", "Setoran Modal"]],
      [19.19, 23.0, ["Isi nominalnya,", "pilih rekeningnya"]],
      [23.48, 25.5, ["Saldonya naik", "10 juta"]],
      [25.64, 29.5, ["Omzetnya tetap", "20 juta"]],
      [29.97, 31.7, ["Setoran ada", "tanggalnya"]],
      [31.81, 34.7, ["Totalnya", "tinggal lihat"]],
      [35.18, AKHIR + 1, ["Sudah tambah modal", "berapa kali?"]],
    ]}
  >
    {(t) => <><Hook t={t} /><Transfer t={t} /><Kertas30 t={t} /><Form t={t} /><Belah t={t} /><Total t={t} /><Penutup t={t} /></>}
  </RakitReels>
);
