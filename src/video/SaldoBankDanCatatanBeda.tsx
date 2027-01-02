/**
 * R83 · Saldo bank dan catatan, kok beda? — naskah: `naskah/R83-saldo-bank-dan-catatan-beda.md`.
 * Satu jam `t` (detik) mengikuti kata di narasi jadi. Kejutannya: timbangan dua saldo yang miring jadi rata begitu struk biaya
 * admin dicatat sebagai Kas Keluar dan Rp70.000 keluar dari piring catatan.
 */
import { detik, gayaBadan, gayaSemiPadat, tintaPudar, warna } from "../brand";
import { durasiDenganOutro } from "../komponen";
import { Benda, lintasan, maju01, taruh, TitikKlik } from "../komponen/analogi";
import { KartuAngka, Koin, MejaRendah, MERAH, Plakat } from "./reels/benda";
import { type EfekSuara, halus, KepalaToko, rp, SariPanggung, sentakan, TombolHP } from "./reels/bersama";
import { angkaKe, KartuHp, Muncul } from "./reels/kas";
import { BarisData, CapDarat, HIJAU, HpMini, Lembar } from "./reels/kumpulan";
import { KetHp, Timbangan } from "./reels/neraca";
import { Adegan, BulatTanya, HpDi, Isian, ketik, RakitReels } from "./reels/panggung";

const AKHIR = 42.05;
export const DURASI_SALDO_BEDA = durasiDenganOutro(detik(AKHIR));

const Buku: React.FC<{ isi: string; w?: number }> = ({ isi, w = 410 }) => <Lembar judul="Catatan" w={w} h={270} ukuran={52}><div style={{ height: 14, width: "80%", borderRadius: 8, backgroundColor: warna.mailerTua, margin: "4px 0 16px" }} /><div style={{ ...gayaSemiPadat, fontSize: 38, color: tintaPudar(0.75) }}>Saldo</div><div style={{ ...gayaSemiPadat, fontWeight: 800, fontSize: 56, color: warna.tinta, whiteSpace: "nowrap" }}>{isi}</div></Lembar>;
const Bank: React.FC<{ isi: string }> = ({ isi }) => (
  <HpMini w={410} h={480}>
    <div style={{ ...gayaSemiPadat, fontWeight: 700, height: 100, backgroundColor: warna.navy, color: warna.kertas, fontSize: 46, display: "flex", alignItems: "center", justifyContent: "center" }}>m-Banking</div>
    <div style={{ padding: "26px 20px", textAlign: "center" }}><div style={{ ...gayaSemiPadat, fontSize: 38, color: tintaPudar(0.75) }}>Saldo</div><div style={{ ...gayaSemiPadat, fontWeight: 800, fontSize: 54, color: warna.navy, whiteSpace: "nowrap" }}>{isi}</div>{[0, 1, 2].map((i) => <div key={i} style={{ height: 34, borderRadius: 10, backgroundColor: warna.kertas, marginTop: 18 }} />)}</div>
  </HpMini>
);

const Hook: React.FC<{ t: number }> = ({ t }) => (
  <Adegan t={t} dari={-1} sampai={2.95}>
    <SariPanggung t={t} p={{ x: 360, y: 860, s: 1.35 }} raut="kaget" lirik={Math.sin(t * 5)} lirikY={-0.5} />
    <MejaRendah y={1300} />
    <Benda z={3} p={{ x: 70, y: 590 + 10 * Math.sin(t * 5), r: -4 }} w={410} h={220}><KartuAngka judul="Catatan" angka="Rp8.500.000" w={410} h={220} ukuran={52} ukuranJudul={48} /></Benda>
    <Benda z={3} p={{ x: 550, y: 590 - 10 * Math.sin(t * 5), r: 4 }} w={410} h={220}><KartuAngka judul="Bank" angka="Rp8.430.000" w={410} h={220} ukuran={52} ukuranJudul={48} merah /></Benda>
    <Benda z={4} p={{ x: 447, y: 635, s: 1 + 0.08 * Math.sin(t * 8) }} w={130} h={130}><BulatTanya s={130}>≠</BulatTanya></Benda>
  </Adegan>
);

const Dua: React.FC<{ t: number }> = ({ t }) => (
  <Adegan t={t} dari={3.0} sampai={10.8}>
    <SariPanggung t={t} p={{ x: 180, y: 950, s: 1.25 }} raut={t < 8.3 ? "biasa" : "kaget"} lirik={t < 7.2 ? -0.9 : 0.9} lirikY={-0.6} />
    <MejaRendah y={1360} />
    <Benda z={3} p={{ x: 60, y: 600, s: taruh(t, 3.4, 0.35), r: -3 }} w={410} h={270}><Buku isi={rp(angkaKe(t, 5.3, 0.9, 0, 8500000))} /></Benda>
    <Benda z={3} p={lintasan(t, [[6.95, { x: 1150, y: 560, r: 14 }], [7.4, { x: 550, y: 560, r: 2 }, 40]])} w={410} h={480}><Bank isi={t < 8.3 ? "…" : rp(angkaKe(t, 8.35, 1.2, 0, 8430000))} /></Benda>
  </Adegan>
);

/** Gulungan mutasi berjalan terus, selisihnya belum ketemu. */
const Gulung: React.FC<{ t: number }> = ({ t }) => {
  const jalan = 2600 * maju01(t, 12.9, 3.8, halus);
  return (
    <Adegan t={t} dari={10.85} sampai={16.8} keluar="atas">
      <Muncul t={t} d={11.3} x={180} y={550} w={660} h={130} z={6}><Plakat w={660} h={130} ukuran={70} sorot>Selisih Rp70.000</Plakat></Muncul>
      <SariPanggung t={t} p={{ x: 620, y: 880, s: 1.3 }} raut="lelah" lirik={-0.9} lirikY={Math.sin(t * 6) * 0.8} />
      <MejaRendah y={1310} />
      <div style={{ position: "absolute", left: 90, top: 740, width: 480, height: 740, overflow: "hidden", zIndex: 4, backgroundColor: warna.kertas, boxShadow: "0 30px 50px -18px rgba(8,6,40,0.9)" }}>
        <div style={{ position: "absolute", left: 0, top: 96 - (jalan % 74) - 74, width: 480 }}>
          {Array.from({ length: 12 }, (_, k) => { const i = k + Math.floor(jalan / 74); return <div key={i} style={{ ...gayaBadan, fontWeight: 600, height: 74, boxSizing: "border-box", borderBottom: `3px solid ${warna.mailerTua}`, padding: "0 24px", display: "flex", alignItems: "center", justifyContent: "space-between", fontSize: 34, color: warna.tinta, whiteSpace: "nowrap" }}><span>{i % 3 === 1 ? "Keluar" : "Masuk"}</span><span style={{ color: i % 3 === 1 ? MERAH : HIJAU, fontWeight: 700 }}>{i % 3 === 1 ? "−" : "+"}{rp(85000 + ((i * 137) % 23) * 35000)}</span></div>; })}
        </div>
        <div style={{ ...gayaSemiPadat, fontWeight: 700, position: "absolute", left: 0, top: 0, width: 480, height: 92, backgroundColor: warna.navyTerang, color: warna.kertas, fontSize: 46, display: "flex", alignItems: "center", justifyContent: "center" }}>Mutasi bulan ini</div>
      </div>
      <svg width="190" height="230" viewBox="0 0 190 230" style={{ position: "absolute", left: 370 + 40 * Math.sin(t * 2.4), top: 960 + 110 * Math.sin(t * 3.1), zIndex: 6, overflow: "visible" }} aria-hidden><path d="M120 132 L172 214" stroke={warna.tinta} strokeWidth="30" strokeLinecap="round" /><circle cx="80" cy="80" r="70" fill="rgba(109,102,222,0.18)" stroke={warna.tinta} strokeWidth="18" /></svg>
    </Adegan>
  );
};

const RIWAYAT = [["Tagihan dibayar", "+Rp1.200.000"], ["Plastik packing", "−Rp85.000"], ["Tagihan dibayar", "+Rp450.000"], ["Ongkir ekspedisi", "−Rp120.000"]] as const;
const Saldo: React.FC<{ t: number }> = ({ t }) => {
  const buka = t > 20.45;
  return (
    <Adegan t={t} dari={16.85} sampai={23.6} masuk="bawah">
      <HpDi x={205} y={505} s={0.93}>
        <KepalaToko judul={buka ? "Riwayat Saldo" : "Saldo Bank / Kas"} />
        <div style={{ padding: "26px 32px", position: "relative" }}>
          {!buka ? <>
            <KartuHp judul="Rekening toko" ket="No. ••••••••••" ukuran={37} kanan="Rp8.500.000" aktif={t > 19.6} sorot={t > 19.6} /><KartuHp judul="Tunai" ket="Laci kas" ukuran={37} kanan="Rp750.000" /><KartuHp judul="Rekening PO" ket="No. ••••••••••" ukuran={37} kanan="Rp3.100.000" />
            <div style={{ position: "absolute", left: 330, top: 90 }}><TitikKlik t={t} klik={20.3} /></div>
          </> : <>
            <KartuHp judul="Rekening toko" ukuran={38} kanan="Rp8.500.000" />
            {RIWAYAT.map(([n, k], i) => <KartuHp key={i} judul={n} tinggi={108} ukuran={36} muncul={taruh(t, 20.65 + i * 0.3, 0.3)} kanan={<span style={{ color: k[0] === "−" ? MERAH : HIJAU }}>{k}</span>} style={{ padding: "0 20px" }} />)}
          </>}
        </div>
      </HpDi>
    </Adegan>
  );
};

/** Timbangan: struk biaya admin dicatat, koinnya keluar, kedua piring rata. */
const Timbang: React.FC<{ t: number }> = ({ t }) => {
  const rata = maju01(t, 28.5, 0.5, halus);
  const miring = -9 * (1 - rata) + 2.2 * Math.sin(Math.max(0, t - 29) * 11) * Math.max(0, 1 - (t - 29) / 0.9) * (t > 29 ? 1 : 0);
  return (
    <Adegan t={t} dari={23.65} sampai={30.3}>
      <MejaRendah y={1460} />
      <Benda z={2} p={{ x: 80, y: 860 }} w={860} h={620}><Timbangan miring={miring}
        kiri={<KartuAngka judul="Catatan" angka={rp(angkaKe(t, 28.5, 0.5, 8500000, 8430000))} w={340} h={160} ukuran={50} ukuranJudul={40} />}
        kanan={<KartuAngka judul="Bank" angka="Rp8.430.000" w={340} h={160} ukuran={50} ukuranJudul={40} />} /></Benda>
      <Benda z={5} p={lintasan(t, [[24.4, { x: 1150, y: 540, r: 16 }], [24.85, { x: 220, y: 545, r: -2 }, 40]])} w={580} h={250}>
        <Lembar judul="Biaya admin bank" w={580} h={250} ukuran={50}><BarisData kiri={t > 27.5 ? "Kas Keluar" : "Belum dicatat"} kanan="Rp70.000" ukuran={46} tinggi={96} sorot={t > 27.5} /></Lembar>
      </Benda>
      {t > 28.2 && t < 29.0 ? <Benda z={6} p={lintasan(t, [[28.2, { x: 250, y: 1120 }], [28.95, { x: -140, y: 900, r: -200 }, 160]])} w={90} h={90}><Koin s={90} /></Benda> : null}
      <div style={{ position: "absolute", left: 385, top: 800, zIndex: 7 }}><CapDarat t={t} pada={29.6} ukuran={80} miring={-7}>Cocok</CapDarat></div>
    </Adegan>
  );
};

const Cocokkan: React.FC<{ t: number }> = ({ t }) => (
  <Adegan t={t} dari={30.35} sampai={36.85} masuk="bawah">
    <HpDi x={205} y={505} s={0.93}>
      <KepalaToko judul="Rekonsiliasi Saldo" />
      <div style={{ padding: "26px 32px", position: "relative" }}>
        <KartuHp judul="Di catatan" ukuran={40} kanan="Rp8.430.000" tinggi={120} style={{ padding: "0 20px" }} />
        <Isian label="Saldo Aktual" aktif={t > 32.5 && t < 33.8} isi={ketik(t, 32.85, 0.7, "Rp8.425.000")} style={{ marginTop: 26 }} />
        <TombolHP tinggi={116} style={{ marginTop: 32 }}>Cocokkan Saldo</TombolHP>
        <div style={{ position: "absolute", left: 300, top: 420 }}><TitikKlik t={t} klik={34.6} /></div>
        {t > 35.0 ? <KartuHp judul="Penyesuaian" ket="Rekonsiliasi saldo" kanan={<span style={{ color: MERAH }}>−Rp5.000</span>} muncul={taruh(t, 35.0, 0.35)} sorot style={{ marginTop: 34 }} /> : null}
        {t > 35.9 ? <KetHp style={{ textAlign: "center", fontSize: 40, color: HIJAU, fontWeight: 700 }}>Selisihnya tercatat</KetHp> : null}
      </div>
    </HpDi>
  </Adegan>
);

const Penutup: React.FC<{ t: number }> = ({ t }) => (
  <Adegan t={t} dari={36.9}>
    <SariPanggung t={t} p={{ x: 330, y: 640, s: 1.4 }} raut="senang" lirik={Math.sin(t * 1.5)} lirikY={0.4} />
    <MejaRendah y={1100} />
    <Benda z={2} p={{ x: 80, y: 880, s: 1 }} w={860} h={620}><Timbangan miring={1.2 * Math.sin(t * 2)}
      kiri={<KartuAngka judul="Catatan" angka="Cocok" w={320} h={150} ukuran={60} ukuranJudul={42} />} kanan={<KartuAngka judul="Bank" angka="Cocok" w={320} h={150} ukuran={60} ukuranJudul={42} />} /></Benda>
  </Adegan>
);

const EFEK: EfekSuara[] = [
  ["salah", 0.25, 0.2], ["ketuk", 1.9, 0.24], ["sedot", 3.0, 0.2], ["kertas", 3.45, 0.34], ["ketuk", 5.4, 0.24, 1.2], ["ketuk", 5.8, 0.24, 1.3], ["sedot", 7.0, 0.26], ["ketuk", 8.5, 0.24, 1.2], ["ketuk", 9.0, 0.24, 1.3], ["salah", 10.1, 0.24], ["sedot", 10.85, 0.2], ["cap", 11.4, 0.34], ["kertas", 13.0, 0.36], ["kertas", 13.9, 0.36, 1.2], ["kertas", 14.8, 0.36, 1.3], ["kertas", 15.6, 0.3, 1.1],
  ["sedot", 16.85, 0.22], ["ketuk", 20.3, 0.44], ["ketuk", 20.7, 0.22, 1.2], ["ketuk", 21.0, 0.22, 1.25], ["ketuk", 21.3, 0.22, 1.3], ["ketuk", 21.6, 0.22, 1.35], ["sedot", 23.65, 0.2], ["bip", 24.1, 0.3, 1.3], ["kertas", 24.8, 0.44], ["ketuk", 27.55, 0.4], ["sedot", 28.3, 0.28, 1.2], ["ketuk", 29.0, 0.3, 0.8], ["cap", 29.7, 0.54], ["sedot", 30.35, 0.22], ["ketuk", 32.9, 0.24, 1.3], ["ketuk", 33.2, 0.24, 1.3], ["ketuk", 34.6, 0.44], ["bip", 35.1, 0.28, 1.2], ["sedot", 36.9, 0.2], ["bip", 37.6, 0.2, 1.3],
];

export const SaldoBankDanCatatanBeda: React.FC = () => (
  <RakitReels
    akhir={AKHIR} narasi="R83-saldo-bank-dan-catatan-beda" ajakan={39.66} mundur={39.7} efek={EFEK}
    getar={(t) => sentakan(t, 29.75, 8)}
    judul={[
      [-1, 2.9, ["Saldo bank dan", "catatan, kok beda?"], 104, "beda?"],
      [3.37, 7.0, ["Di catatan,", "8,5 juta"]],
      [7.17, 10.75, ["Di m-Banking,", "cuma 8,43 juta"]],
      [11.22, 12.8, ["Ada yang", "belum cocok"]],
      [12.98, 16.75, ["Mutasinya", "ratusan baris"]],
      [17.23, 20.55, ["Di Kelolify, buka", "Saldo Bank"]],
      [20.71, 23.55, ["Masuk dan keluar,", "satu riwayat"]],
      [24.01, 26.5, ["Ketemu! Belum", "dicatat"]],
      [26.64, 28.45, ["Catat sebagai", "Kas Keluar"]],
      [28.56, 30.25, ["Saldonya", "langsung cocok"]],
      [30.73, 32.4, ["Masih ada", "selisih?"]],
      [32.49, 36.8, ["Isi Saldo Aktual,", "Cocokkan Saldo"]],
      [37.26, AKHIR + 1, ["Kapan terakhir", "dicocokkan?"]],
    ]}
  >
    {(t) => <><Hook t={t} /><Dua t={t} /><Gulung t={t} /><Saldo t={t} /><Timbang t={t} /><Cocokkan t={t} /><Penutup t={t} /></>}
  </RakitReels>
);
