/**
 * R81 · DP masuk, sudah boleh dipakai? — naskah: `naskah/R81-dp-masuk-boleh-dipakai.md`.
 * Satu jam `t` (detik) mengikuti kata di narasi jadi. Kejutannya: uang di rekening dituang ke corong dan jatuh ke kotak Uang Muka,
 * bukan ke kotak Penjualan; baru pindah saat barangnya datang dan lunas.
 */
import { detik, warna } from "../brand";
import { durasiDenganOutro } from "../komponen";
import { Benda, Kardus, lintasan, maju01, taruh, TitikKlik, Uang } from "../komponen/analogi";
import { KartuAngka, MejaRendah, Plakat } from "./reels/benda";
import { type EfekSuara, halus, KepalaToko, lurus, rp, SariPanggung, sentakan } from "./reels/bersama";
import { angkaKe, IkatUang, KartuHp, LaciKas, Muncul, Pemilik } from "./reels/kas";
import { LenganJangkau } from "./reels/alat";
import { BarisData, CapDarat, Lembar } from "./reels/kumpulan";
import { Corong, KetHp, RakPapan, TabHp } from "./reels/neraca";
import { Adegan, BulatTanya, HpDi, RakitReels } from "./reels/panggung";

const AKHIR = 38.2;
export const DURASI_DP_MASUK = durasiDenganOutro(detik(AKHIR));

const Hook: React.FC<{ t: number }> = ({ t }) => (
  <Adegan t={t} dari={-1} sampai={2.45}>
    <Pemilik t={t} p={{ x: 560, y: 690, s: 1.45 }} raut="senang" lirik={-0.7} lirikY={0.7} />
    <MejaRendah y={1210} />
    <Benda z={2} p={{ x: 70, y: 1090, s: 0.95 }} w={620} h={320} asal="0 0"><LaciKas label="Rekening toko">{[0, 1].map((i) => <div key={i} style={{ position: "absolute", left: 60 + i * 260, top: 0 }}><IkatUang /></div>)}</LaciKas></Benda>
    {[0, 1, 2].map((i) => { const u = ((t + 0.9 + i * 0.55) % 1.65) / 1.65; return <Benda key={i} z={1} p={{ x: 130 + i * 90, y: 640 + 470 * u * u, r: -14 + i * 12 + 30 * u, o: u < 0.94 ? 1 : 0 }} w={220} h={120}><Uang nominal="DP" /></Benda>; })}
    <LenganJangkau z={4} baju="krem" dari={[700, 1180]} ke={[520, 1110]} p={0.72 + 0.28 * Math.sin(t * 5)} lengkung={-50} />
  </Adegan>
);

const Masuk: React.FC<{ t: number }> = ({ t }) => (
  <Adegan t={t} dari={2.5} sampai={9.6}>
    <Pemilik t={t} p={{ x: 340, y: 890, s: 1.35 }} raut={t > 6.6 ? "senang" : "biasa"} lirikY={t < 6.6 ? -0.8 : 0} miring={t > 7.2 && t < 8.5 ? 5 * Math.sin(t * 10) : 0} />
    <MejaRendah y={1330} />
    {[0, 1, 2].map((i) => {
      const d = 2.75 + i * 0.28;
      const p = lintasan(t, [[d, { x: 100 + i * 290, y: 1120, s: 0.3, o: 0 }], [d + 0.35, { x: 70 + i * 300, y: 800, r: [-4, 2, 5][i] }], [4.6 + i * 0.3, { x: 70 + i * 300, y: 800, r: [-4, 2, 5][i] }], [5.0 + i * 0.3, { x: 370, y: 600, s: 0.3, o: 0 }, 40]]);
      return <Benda key={i} z={3} p={p} w={270} h={200}><Lembar judul={`PO ${i + 1}`} w={270} h={200} baris={2} ukuran={56} /></Benda>;
    })}
    <Benda z={4} p={{ x: 130, y: 550, s: taruh(t, 4.2, 0.35) * (1 + 0.05 * Math.sin(maju01(t, 5.9, 0.4, lurus) * Math.PI)) }} w={760} h={220}><KartuAngka judul="Rekening toko" angka={`+${rp(angkaKe(t, 4.9, 0.8, 0, 12000000))}`} w={760} h={220} ukuran={96} ukuranJudul={50} /></Benda>
    <Muncul t={t} d={8.5} x={60} y={900} w={320} h={120} z={6} r={-4}><Plakat w={320} h={120} ukuran={50} sorot>Bayar sewa?</Plakat></Muncul>
  </Adegan>
);

/** Rak PO kosong, lalu tagihan konveksi datang saat rekeningnya sudah habis. */
const Kosong: React.FC<{ t: number }> = ({ t }) => (
  <Adegan t={t} dari={9.65} sampai={15.5} keluar="atas">
    <Benda p={{ x: 70, y: 650 }} w={420} h={640}><RakPapan w={420} h={640} papan={3}>{[0, 1, 2].map((i) => <div key={i} style={{ position: "absolute", left: 110, top: 90 + i * 213 }}><Plakat w={200} h={76} ukuran={42}>PO {i + 1}</Plakat></div>)}</RakPapan></Benda>
    <div style={{ position: "absolute", left: 100, top: 838, zIndex: 5 }}><CapDarat t={t} pada={11.35} ukuran={60} warnaCap={warna.navy} miring={-4}>Belum jadi</CapDarat></div>
    <SariPanggung t={t} p={{ x: 590, y: 850, s: 1.35 }} raut={t < 12.8 ? "biasa" : "lelah"} lirik={t < 12.1 ? -0.9 : 0} lirikY={t > 12.1 ? -0.7 : 0} />
    <MejaRendah y={1290} />
    <Muncul t={t} d={12.15} x={520} y={550} w={430} h={220} z={4}><KartuAngka judul="Rekening" angka={rp(angkaKe(t, 12.55, 0.5, 12000000, 0))} w={430} h={220} ukuran={66} ukuranJudul={46} merah={t > 13.0} /></Muncul>
    <Benda z={6} p={lintasan(t, [[13.3, { x: -500, y: 1270, r: -14 }], [13.8, { x: 90, y: 1290, r: -3 }, 60]])} w={480} h={190}><Lembar judul="Tagihan konveksi" w={480} h={190} baris={2} ukuran={50} sorot={1} /></Benda>
    <Muncul t={t} d={14.85} x={820} y={1180} z={7} r={10 * Math.sin(t * 5)}><BulatTanya s={130}>?</BulatTanya></Muncul>
  </Adegan>
);

const Layar: React.FC<{ t: number }> = ({ t }) => {
  const buka = t > 18.65;
  return (
    <Adegan t={t} dari={15.55} sampai={21.75} masuk="bawah">
      <HpDi x={205} y={505} s={0.93}>
        <KepalaToko judul={buka ? "Uang Muka Pelanggan" : "Laporan"} />
        {buka ? <TabHp tab={["Per Pembeli", "Per Admin"]} aktif={0} ukuran={38} /> : null}
        <div style={{ padding: "26px 32px", position: "relative" }}>
          {!buka ? <>
            <KartuHp judul="Laba Rugi" /><KartuHp judul="Arus Kas" /><KartuHp judul="Uang Muka Pelanggan" aktif={t > 17.5} sorot={t > 17.5} /><KartuHp judul="Laporan Penjualan" />
            <div style={{ position: "absolute", left: 330, top: 390 }}><TitikKlik t={t} klik={18.5} /></div>
          </> : <>
            <div style={{ transform: `scale(${taruh(t, 18.75, 0.35)})` }}><KartuAngka judul="Total uang muka" angka="Rp12.000.000" w={560} h={220} ukuran={76} ukuranJudul={42} sorot={t > 20.2} /></div>
            <KetHp style={{ margin: "26px 4px 18px", fontSize: 38, opacity: maju01(t, 20.2, 0.3) }}>Uang pembeli yang belum jadi penjualan.</KetHp>
            {PEMBELI.slice(0, 2).map(([n, a, b], i) => <KartuHp key={n} judul={n} kanan={rp(a + b)} muncul={taruh(t, 19.3 + i * 0.25, 0.3)} style={{ padding: "0 20px" }} />)}
          </>}
        </div>
      </HpDi>
    </Adegan>
  );
};

const PEMBELI = [["Butik Aisyah", 4500000, 1000000], ["Gamis Nia", 3000000, 1500000], ["Rumah Sekar", 2000000, 0]] as const;
const juta = (n: number) => (n ? `${(n / 1e6).toLocaleString("id-ID")} jt` : "0");

/** Uang dituang ke corong, jatuh ke kotak Uang Muka, lalu dirinci per pembeli. */
const Saring: React.FC<{ t: number }> = ({ t }) => {
  const geser = maju01(t, 23.5, 0.5, halus);
  return (
    <Adegan t={t} dari={21.8} sampai={27.9}>
      <div style={{ position: "absolute", inset: 0, transform: `translateY(${-1100 * geser}px)`, opacity: 1 - geser }}>
        <Benda z={3} p={{ x: 90, y: 700, r: 1.5 * Math.sin(t * 20) * (t < 23.3 ? 1 : 0) }} w={460} h={250}><Corong /></Benda>
      </div>
      {Array.from({ length: 9 }, (_, i) => {
        const d = 21.95 + i * 0.13;
        if (t < d || t > d + 0.75) return null;
        const u = (t - d) / 0.75;
        return <Benda key={i} z={u < 0.42 ? 2 : 1} p={{ x: 210, y: u < 0.42 ? 530 + 440 * u : 900 + 560 * (u - 0.42), r: (i % 2 ? 1 : -1) * 40 * (0.42 - u), s: u < 0.42 ? 1 - u : 0.46 }} w={220} h={120}><Uang nominal="DP" /></Benda>;
      })}
      <MejaRendah y={1370} />
      <Benda z={4} p={{ x: 75, y: 1100, s: 0.8 }} w={620} h={320} asal="0 0"><LaciKas label="Uang Muka" w={620}>{t > 22.5 ? [0, 1].map((i) => <div key={i} style={{ position: "absolute", left: 60 + i * 260, top: 0 }}><IkatUang nominal="6 juta" /></div>) : null}</LaciKas></Benda>
      <Benda z={4} p={{ x: 600, y: 1100, s: 0.8 }} w={440} h={320} asal="0 0"><LaciKas label="Penjualan" w={440} /></Benda>
      <Muncul t={t} d={23.7} x={60} y={540} w={900} h={520} z={6}>
        <Lembar judul="Per pembeli" w={900} h={520} ukuran={54}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 210px 270px" }}>
            {(["Pembeli", "Dari DP", "Dari tagihan"] as const).map((k, i) => <div key={k} style={{ padding: "4px 10px", borderRadius: 6, textAlign: i ? "right" : "left", fontFamily: "Inter", fontWeight: 700, fontSize: 38, backgroundColor: (i === 1 && t > 25.5) || (i === 2 && t > 26.8) ? warna.stabilo : undefined }}>{k}</div>)}
          </div>
          {PEMBELI.map(([n, a, b], i) => <div key={n} style={{ opacity: maju01(t, 24.0 + i * 0.2, 0.25), display: "grid", gridTemplateColumns: "1fr 210px 270px", borderTop: `3px solid ${warna.mailerTua}`, fontFamily: "Inter", fontWeight: 700, fontSize: 46, lineHeight: "78px", whiteSpace: "nowrap", color: warna.tinta }}><span style={{ paddingLeft: 10 }}>{n}</span><span style={{ textAlign: "right" }}>{juta(a)}</span><span style={{ textAlign: "right" }}>{juta(b)}</span></div>)}
          <BarisData kiri="Total Rp12.000.000" kanan={<span style={{ color: warna.navy }}>9,5 jt + 2,5 jt</span>} ukuran={46} tinggi={88} />
        </Lembar>
      </Muncul>
    </Adegan>
  );
};

/** Barang datang dan lunas: uangnya baru pindah ke kotak Penjualan. */
const Pindah: React.FC<{ t: number }> = ({ t }) => (
  <Adegan t={t} dari={27.95} sampai={32.55}>
    <Benda z={2} p={lintasan(t, [[28.3, { x: -520, y: 560, r: -8 }], [28.95, { x: 290, y: 560 }, 30]])} w={440} h={360}><Kardus buka={maju01(t, 29.05, 0.4)} judul="PO 1" isi="Barang datang" /></Benda>
    <div style={{ position: "absolute", left: 660, top: 590, zIndex: 5 }}><CapDarat t={t} pada={29.75} ukuran={74} miring={-10}>Lunas</CapDarat></div>
    <MejaRendah y={1350} />
    <Benda z={4} p={{ x: 70, y: 1060, s: 0.9 }} w={480} h={320} asal="0 0"><LaciKas label="Uang Muka" w={480}>{[0, 1].map((i) => (t < 30.7 + i * 0.25 ? <div key={i} style={{ position: "absolute", left: 20 + i * 195, top: 0 }}><IkatUang nominal="6 juta" /></div> : null))}</LaciKas></Benda>
    <Benda z={4} p={{ x: 540, y: 1060, s: 0.9 * (1 + 0.04 * Math.sin(maju01(t, 31.7, 0.4, lurus) * Math.PI)) }} w={460} h={320} asal="0 0"><LaciKas label="Penjualan" w={460}>{[0, 1].map((i) => (t >= 31.45 + i * 0.25 ? <div key={i} style={{ position: "absolute", left: 10 + i * 195, top: 0 }}><IkatUang nominal="6 juta" /></div> : null))}</LaciKas></Benda>
    {[0, 1].map((i) => (t >= 30.7 + i * 0.25 && t < 31.45 + i * 0.25 ? <Benda key={i} z={6} p={lintasan(t, [[30.7 + i * 0.25, { x: 88 + i * 175, y: 1060, s: 0.9 }], [31.45 + i * 0.25, { x: 549 + i * 175, y: 1060, s: 0.9 }, 190]])} w={250} h={160} asal="0 0"><IkatUang nominal="6 juta" /></Benda> : null))}
  </Adegan>
);

const Penutup: React.FC<{ t: number }> = ({ t }) => (
  <Adegan t={t} dari={32.6}>
    <SariPanggung t={t} p={{ x: 80, y: 720, s: 1.4 }} raut="senang" lirik={0.5} />
    <Pemilik t={t} p={{ x: 570, y: 720, s: 1.4 }} raut="senang" lirik={-0.5} />
    <MejaRendah y={1180} />
    <Benda z={3} p={{ x: 90, y: 1080, s: 0.84 }} w={480} h={320} asal="0 0"><LaciKas label="Uang Muka" w={480}><div style={{ position: "absolute", left: 110, top: 0 }}><IkatUang nominal="DP" /></div></LaciKas></Benda>
    <Benda z={3} p={{ x: 540, y: 1080, s: 0.84 }} w={480} h={320} asal="0 0"><LaciKas label="Penjualan" w={480}><div style={{ position: "absolute", left: 110, top: 0 }}><IkatUang nominal="Lunas" /></div></LaciKas></Benda>
  </Adegan>
);

const EFEK: EfekSuara[] = [
  ["kertas", 0.3, 0.3], ["kertas", 0.85, 0.3, 1.1], ["kertas", 1.4, 0.3, 1.2], ["sedot", 2.5, 0.2], ["kertas", 2.85, 0.3], ["kertas", 3.1, 0.3, 1.1], ["kertas", 3.4, 0.3, 1.2], ["ketuk", 5.0, 0.26], ["ketuk", 5.35, 0.26, 1.1], ["cap", 5.9, 0.34], ["ketuk", 8.55, 0.34], ["sedot", 9.65, 0.2], ["cap", 11.4, 0.5], ["salah", 12.95, 0.26], ["kertas", 13.5, 0.4], ["ketuk", 14.9, 0.3, 0.8],
  ["sedot", 15.55, 0.22], ["ketuk", 18.5, 0.44], ["ketuk", 19.35, 0.22, 1.2], ["ketuk", 19.6, 0.22, 1.3], ["sedot", 21.8, 0.2], ["kertas", 22.1, 0.4], ["kertas", 22.45, 0.4, 1.1], ["kertas", 22.8, 0.4, 1.2], ["jatuh", 23.0, 0.3, 1.2], ["kertas", 23.75, 0.34], ["ketuk", 25.6, 0.26], ["ketuk", 26.85, 0.26, 1.1], ["sedot", 27.95, 0.2], ["jatuh", 28.9, 0.42], ["cap", 29.8, 0.5], ["kertas", 31.0, 0.34], ["cap", 31.7, 0.36], ["sedot", 32.6, 0.2], ["bip", 33.2, 0.2, 1.3],
];

export const DpMasukBolehDipakai: React.FC = () => (
  <RakitReels
    akhir={AKHIR} narasi="R81-dp-masuk-boleh-dipakai" ajakan={35.82} mundur={35.9} efek={EFEK}
    getar={(t) => sentakan(t, 11.45, 6) + sentakan(t, 28.95, 7) + sentakan(t, 29.85, 6)}
    judul={[
      [-1, 2.4, ["DP masuk,", "boleh dipakai?"], 112, "dipakai?"],
      [2.85, 6.4, ["Rekening toko", "naik 12 juta"]],
      [6.6, 9.55, ["Mau dipakai", "bayar sewa"]],
      [10.02, 12.0, ["Barangnya", "belum jadi"]],
      [12.18, 15.45, ["Bayar konveksi", "pakai apa?"]],
      [15.91, 18.9, ["Di Kelolify, buka", "Uang Muka Pelanggan"]],
      [19.03, 21.7, ["Uang yang belum", "jadi penjualan"]],
      [22.16, 24.3, ["12 juta tadi", "dirinci"]],
      [24.48, 27.85, ["Dari DP atau", "dari tagihan"]],
      [28.29, 30.3, ["Barang datang,", "sudah lunas"]],
      [30.49, 32.5, ["Baru dihitung", "penjualan"]],
      [32.98, AKHIR + 1, ["Berapa yang masih", "uang muka?"]],
    ]}
  >
    {(t) => <><Hook t={t} /><Masuk t={t} /><Kosong t={t} /><Layar t={t} /><Saring t={t} /><Pindah t={t} /><Penutup t={t} /></>}
  </RakitReels>
);
