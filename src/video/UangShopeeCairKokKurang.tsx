/**
 * R85 · Uang Shopee cair, kok kurang? — naskah: `naskah/R85-uang-shopee-cair-kok-kurang.md`.
 * Satu jam `t` (detik) mengikuti kata di narasi jadi. Kejutannya: lembar uang Rp150.000 disobek tiga kali, tiap sobekannya terbang
 * ke barisnya sendiri, sisanya persis uang yang cair.
 */
import { detik, gayaSemiPadat, warna } from "../brand";
import { durasiDenganOutro } from "../komponen";
import { Benda, lintasan, maju01, TitikKlik } from "../komponen/analogi";
import { Gamis, KartuAngka, MejaRendah, MERAH, Plakat } from "./reels/benda";
import { cepat, type EfekSuara, halus, KepalaToko, rp, SariPanggung, sentakan } from "./reels/bersama";
import { angkaKe, KartuHp, Muncul } from "./reels/kas";
import { BarisData, CapDarat, Dus, HIJAU, HpMini, LabelGantung, Lembar } from "./reels/kumpulan";
import { Batang, KetHp, SobekUang } from "./reels/neraca";
import { Adegan, BulatTanya, HpDi, RakitReels } from "./reels/panggung";

const AKHIR = 40.85;
export const DURASI_UANG_SHOPEE = durasiDenganOutro(detik(AKHIR));

const Hook: React.FC<{ t: number }> = ({ t }) => (
  <Adegan t={t} dari={-1} sampai={2.75}>
    <Benda z={2} p={{ x: 70, y: 570 + 8 * Math.sin(t * 5), r: -3 }} w={430} h={230}><KartuAngka judul="Harga jual" angka="Rp150.000" w={430} h={230} ukuran={70} ukuranJudul={48} /></Benda>
    <Benda z={2} p={{ x: 540, y: 570 - 8 * Math.sin(t * 5), r: 3 }} w={420} h={230}><KartuAngka judul="Yang cair" angka="Rp126.000" w={420} h={230} ukuran={70} ukuranJudul={48} merah /></Benda>
    <SariPanggung t={t} p={{ x: 360, y: 850, s: 1.35 }} raut="kaget" lirik={Math.sin(t * 4)} lirikY={-0.8} />
    <MejaRendah y={1290} />
    <Muncul t={t} d={-1} x={690} y={920} z={4} r={8 * Math.sin(t * 5)}><BulatTanya s={150}>?</BulatTanya></Muncul>
  </Adegan>
);

/** Gamis laku, lalu notifikasi dana cair muncul di HP. */
const Laku: React.FC<{ t: number }> = ({ t }) => (
  <Adegan t={t} dari={2.8} sampai={8.65}>
    <Benda z={2} p={{ x: 60, y: 560, r: 2 * Math.sin(t * 2.4) }} w={340} h={480} asal="50% 0"><Gamis w={340} warnaKain="navy" /></Benda>
    <Benda z={3} p={{ x: 90, y: 900, r: -4 + 3 * Math.sin(t * 3), s: maju01(t, 3.5, 0.3) }} w={290} h={200} asal="50% 0"><LabelGantung isi="Rp150.000" w={290} ukuran={50} sorot={t > 3.8 && t < 5.8} /></Benda>
    <SariPanggung t={t} p={{ x: 400, y: 1010, s: 1.1 }} raut={t < 6.8 ? "senang" : "kaget"} lirik={t < 5.8 ? -0.9 : 0.9} lirikY={-0.7} />
    <MejaRendah y={1370} />
    <div style={{ position: "absolute", left: 200, top: 1060, zIndex: 4 }}><CapDarat t={t} pada={4.7} ukuran={62}>Laku</CapDarat></div>
    <Benda z={4} p={lintasan(t, [[5.5, { x: 1150, y: 560, r: 12 }], [5.95, { x: 540, y: 560, r: 2 }, 40]])} w={420} h={470}>
      <HpMini w={420} h={470}>
        <div style={{ ...gayaSemiPadat, fontWeight: 700, height: 100, backgroundColor: warna.navy, color: warna.kertas, fontSize: 44, display: "flex", alignItems: "center", justifyContent: "center" }}>Shopee</div>
        <div style={{ padding: "40px 16px", textAlign: "center" }}><div style={{ ...gayaSemiPadat, fontSize: 42, color: warna.tinta }}>Dana cair</div><div style={{ ...gayaSemiPadat, fontWeight: 800, fontSize: 66, color: t > 7.8 ? MERAH : warna.navy, whiteSpace: "nowrap", marginTop: 10 }}>{t < 6.7 ? "…" : rp(angkaKe(t, 6.75, 0.8, 0, 126000))}</div><div style={{ height: 30, borderRadius: 10, backgroundColor: warna.kertas, marginTop: 40 }} /></div>
      </HpMini>
    </Benda>
  </Adegan>
);

/** Delapan puluh pesanan mau dicek satu-satu: tumpukan kertas naik menutup meja. */
const Tumpuk: React.FC<{ t: number }> = ({ t }) => {
  const n = Math.round(22 * maju01(t, 12.6, 1.9, halus)) + Math.min(3, Math.max(0, Math.floor((t - 9.6) / 0.6) + 1));
  return (
    <Adegan t={t} dari={8.7} sampai={15.2} keluar="atas">
      <SariPanggung t={t} p={{ x: 90, y: 800, s: 1.4 }} raut={t < 12.5 ? "biasa" : "lelah"} lirik={0.9} lirikY={t < 12.6 ? 0.6 : -0.4} />
      <MejaRendah y={1260} />
      {Array.from({ length: n }, (_, i) => <div key={i} style={{ position: "absolute", left: 560 + ((i * 37) % 23) - 11, top: 1236 - i * 20, width: 370, height: 26, borderRadius: 4, backgroundColor: i % 2 ? warna.kertas : warna.mailer, borderBottom: `5px solid ${warna.mailerTua}`, boxSizing: "border-box", transform: `rotate(${((i * 53) % 7) - 3}deg)`, zIndex: 3 }} />)}
      <Muncul t={t} d={9.6} x={540} y={560} w={420} h={150} z={4} sampai={12.6}><Plakat w={420} h={150} ukuran={54}>Potongan apa?</Plakat></Muncul>
      <Muncul t={t} d={13.0} x={540} y={550} w={420} h={190} z={4}><KartuAngka judul="Pesanan" angka={Math.round(80 * maju01(t, 13.0, 1.05, halus))} w={420} h={190} ukuran={104} ukuranJudul={44} sorot={t > 14.1} /></Muncul>
    </Adegan>
  );
};

const BIAYA = [["Administrasi", 12000, 22.45], ["Layanan", 9000, 22.95], ["Pemrosesan", 3000, 23.35]] as const;
const Terisi: React.FC<{ t: number }> = ({ t }) => (
  <Adegan t={t} dari={15.25} sampai={21.9} masuk="bawah">
    <HpDi x={205} y={505} s={0.93}>
      <KepalaToko judul={t < 18.5 ? "Toko Shopee" : "Biaya Final"} />
      <div style={{ padding: "26px 32px", position: "relative" }}>
        {t < 18.5 ? <>
          <KartuHp judul="Toko Anda" ket="Shopee" aktif={t > 16.7} kanan={<span style={{ color: t > 16.75 ? HIJAU : warna.navy, fontSize: 36 }}>{t > 16.75 ? "Terhubung" : "Hubungkan"}</span>} tinggi={150} />
          <div style={{ position: "absolute", left: 440, top: 110 }}><TitikKlik t={t} klik={16.65} /></div>
          {t > 17.2 ? <KetHp style={{ marginTop: 20, opacity: maju01(t, 17.2, 0.3) }}>Pesanan dan dananya masuk sendiri</KetHp> : null}
        </> : <>
          <KartuHp judul="Dana dilepas" kanan={<span style={{ color: HIJAU }}>Selesai</span>} sorot={t > 18.9 && t < 19.5} />
          {BIAYA.map(([n, v], i) => <KartuHp key={n} judul={n} tinggi={112} kanan={t > 19.7 + i * 0.35 ? <span style={{ color: MERAH }}>−{rp(v)}</span> : "…"} />)}
          {t > 20.8 ? <KetHp style={{ textAlign: "center", fontSize: 38, color: HIJAU, fontWeight: 700, opacity: maju01(t, 20.8, 0.3) }}>Otomatis dari Shopee</KetHp> : null}
        </>}
      </div>
    </HpDi>
  </Adegan>
);

/** Uang 150 ribu disobek tiga kali, sobekannya jadi baris biaya. */
const Sobek: React.FC<{ t: number }> = ({ t }) => {
  const lebar = [150, 125, 85];
  const sisa = BIAYA.reduce((a, [, v, d]) => a - (t > d ? v : 0), 150000);
  let x = 60 + 860;
  return (
    <Adegan t={t} dari={21.95} sampai={29.15}>
      <MejaRendah y={1440} />
      <Benda z={3} p={{ x: 60, y: 550 }} w={500} h={230}><SobekUang w={502} isi={rp(sisa)} ket={t > 22.45 ? "Sisanya" : "Harga jual"} ukuran={76} kanan={t > 23.35} sorot={t > 23.6} /></Benda>
      {BIAYA.map(([n, , d], i) => {
        x -= lebar[i];
        const jatuh = maju01(t, d + 0.12, 0.55, cepat);
        return jatuh >= 1 ? null : <Benda key={n} z={4} p={{ x: x + 50 * jatuh - 380 * jatuh, y: 550 + (330 + i * 90) * jatuh, r: 26 * jatuh, s: 1 - 0.3 * jatuh }} w={lebar[i]} h={230}><SobekUang w={lebar[i] + 2} isi="" kiri={t > d} kanan={i > 0 && t > BIAYA[i - 1][2]} /></Benda>;
      })}
      <Benda z={2} p={{ x: 90, y: 830 }} w={840} h={560}>
        <Lembar judul="Rincian pesanan" w={840} h={560} ukuran={54}>
          <BarisData kiri="Harga jual" kanan="Rp150.000" ukuran={48} tinggi={82} />
          {BIAYA.map(([n, v, d]) => <div key={n} style={{ opacity: maju01(t, d + 0.55, 0.2) }}><BarisData kiri={n} kanan={<span style={{ color: MERAH }}>−{rp(v)}</span>} ukuran={48} tinggi={78} /></div>)}
          <div style={{ opacity: maju01(t, 24.3, 0.3) }}><BarisData kiri={t > 28.0 ? "Uang yang cair" : "Diterima toko"} kanan="Rp126.000" ukuran={52} tinggi={92} sorot garis={false} /></div>
        </Lembar>
      </Benda>
      <div style={{ position: "absolute", left: 620, top: 620, zIndex: 6 }}><CapDarat t={t} pada={28.4} ukuran={78}>Cocok</CapDarat></div>
    </Adegan>
  );
};

const PRODUK = [["Gamis Raya", 31000, "navy"], ["Khimar Sena", 18000, "olive"], ["Tunik Lila", 4000, "maroon"]] as const;
const PerProduk: React.FC<{ t: number }> = ({ t }) => (
  <Adegan t={t} dari={29.2} sampai={34.8}>
    <MejaRendah y={1400} />
    {PRODUK.map(([n, v, k], i) => {
      const tipis = i === 2;
      const h = Math.max(90, (v / 31000) * 480) * maju01(t, 30.3 + i * 0.25, 0.6, halus);
      return (
        <div key={n}>
          <Benda z={2} p={{ x: 75 + i * 310, y: 1400 - h }} w={250} h={h}><Batang w={250} h={h} isi={tipis && t > 32.3 ? warna.stabilo : warna.navyTerang} bawah={t > 30.9 + i * 0.2 ? `Rp${v / 1000}rb` : ""} ukuran={54} /></Benda>
          <Benda z={3} p={{ x: 125 + i * 310, y: 1400 - h - 215, r: tipis && t > 32.3 ? 5 * Math.sin(t * 9) : 0 }} w={150} h={200} asal="50% 0"><Gamis w={150} warnaKain={k} /></Benda>
          <div style={{ ...gayaSemiPadat, fontWeight: 700, position: "absolute", left: 50 + i * 310, width: 300, top: 1424, textAlign: "center", fontSize: 42, color: warna.kertas, zIndex: 4 }}>{n}</div>
        </div>
      );
    })}
    <Muncul t={t} d={32.4} x={690} y={940} w={270} h={110} z={5} r={4}><Plakat w={270} ukuran={60} sorot>Tipis!</Plakat></Muncul>
  </Adegan>
);

const Penutup: React.FC<{ t: number }> = ({ t }) => (
  <Adegan t={t} dari={34.85}>
    <SariPanggung t={t} p={{ x: 340, y: 660, s: 1.45 }} raut="senang" lirik={Math.sin(t * 1.5)} lirikY={0.5} />
    <MejaRendah y={1140} />
    <Benda z={3} p={{ x: 80, y: 1090 }} w={260} h={260}><Dus w={260} teks="Shopee" /></Benda>
    <Benda z={3} p={{ x: 460, y: 1180, r: 2 * Math.sin(t * 3) }} w={480} h={190}><KartuAngka judul="Sampai ke Anda" angka="Rp ?" w={480} h={190} ukuran={96} ukuranJudul={46} sorot /></Benda>
  </Adegan>
);

const EFEK: EfekSuara[] = [
  ["salah", 0.3, 0.22], ["ketuk", 1.5, 0.24], ["sedot", 2.8, 0.2], ["ketuk", 3.6, 0.3], ["cap", 4.8, 0.44], ["sedot", 5.6, 0.26], ["bip", 6.0, 0.32, 1.2], ["ketuk", 6.9, 0.24, 1.2], ["ketuk", 7.3, 0.24, 1.3], ["salah", 7.8, 0.26], ["sedot", 8.7, 0.2], ["kertas", 9.65, 0.34], ["kertas", 10.25, 0.34, 1.1], ["kertas", 10.85, 0.34, 1.2], ["kertas", 12.8, 0.36, 1.2], ["kertas", 13.3, 0.36, 1.3], ["kertas", 13.8, 0.36, 1.4], ["cap", 14.15, 0.34],
  ["sedot", 15.25, 0.22], ["ketuk", 16.65, 0.44], ["bip", 16.85, 0.26, 1.3], ["sedot", 18.5, 0.2], ["ketuk", 19.75, 0.26, 1.2], ["ketuk", 20.1, 0.26, 1.25], ["ketuk", 20.45, 0.26, 1.3], ["sedot", 21.95, 0.2], ["kertas", 22.45, 0.5, 0.8], ["kertas", 22.95, 0.5, 0.9], ["kertas", 23.35, 0.5, 1], ["ketuk", 23.1, 0.24], ["ketuk", 23.6, 0.24], ["ketuk", 24.0, 0.24], ["cap", 24.35, 0.34], ["cap", 28.5, 0.54], ["sedot", 29.2, 0.2], ["sedot", 30.35, 0.26, 0.9], ["salah", 32.4, 0.26], ["ketuk", 33.8, 0.34], ["sedot", 34.85, 0.2], ["bip", 35.6, 0.2, 1.3],
];

export const UangShopeeCairKokKurang: React.FC = () => (
  <RakitReels
    akhir={AKHIR} narasi="R85-uang-shopee-cair-kok-kurang" ajakan={38.34} mundur={38.4} efek={EFEK}
    getar={(t) => sentakan(t, 4.85, 6) + sentakan(t, 28.55, 8)}
    judul={[
      [-1, 2.7, ["Uang Shopee cair,", "kok kurang?"], 108, "kurang?"],
      [3.18, 5.8, ["Laku", "150 ribu"]],
      [5.95, 8.6, ["Yang cair", "126 ribu"]],
      [9.08, 11.7, ["Dipotong", "apa saja?"]],
      [11.85, 15.1, ["Ada 80 pesanan,", "cek satu-satu?"]],
      [15.63, 18.4, ["Hubungkan toko", "ke Kelolify"]],
      [18.55, 21.8, ["Biayanya", "terisi sendiri"]],
      [22.3, 25.1, ["Dipotong berapa,", "kelihatan"]],
      [25.25, 29.1, ["Labanya dari", "uang yang cair"]],
      [29.58, 32.2, ["Cek untungnya", "per produk"]],
      [32.35, 34.7, ["Untung tipis?", "Pikir ulang harganya"]],
      [35.23, AKHIR + 1, ["Jualan 100 ribu,", "sampai berapa?"]],
    ]}
  >
    {(t) => <><Hook t={t} /><Laku t={t} /><Tumpuk t={t} /><Terisi t={t} /><Sobek t={t} /><PerProduk t={t} /><Penutup t={t} /></>}
  </RakitReels>
);
