/**
 * R88 · Reseller lama maunya lewat chat? — naskah: `naskah/R88-reseller-lama-order-lewat-chat.md`.
 * Satu jam `t` (detik) mengikuti kata di narasi jadi. Kejutannya: kertas catatan yang tadi terselip melayang keluar dari tumpukan,
 * lalu mendarat sebagai baris Bu Ratna di rekap PO.
 */
import { detik, warna } from "../brand";
import { durasiDenganOutro } from "../komponen";
import { Benda, lintasan, maju01, taruh, TitikKlik } from "../komponen/analogi";
import { MejaRendah, Plakat } from "./reels/benda";
import { ChatBesar, type EfekSuara, KepalaToko, SariPanggung, sentakan, TombolHP } from "./reels/bersama";
import { KartuHp, Muncul } from "./reels/kas";
import { BarisData, CapDarat, HpMini, Lembar } from "./reels/kumpulan";
import { TabHp } from "./reels/neraca";
import { Adegan, BulatTanya, HpDi, Isian, ketik, KertasPesanan, RakitReels } from "./reels/panggung";

const AKHIR = 41.15;
export const DURASI_RESELLER_LAMA = durasiDenganOutro(detik(AKHIR));

const Ratna: React.FC<Omit<React.ComponentProps<typeof SariPanggung>, "kerudung" | "atasan">> = (p) => <SariPanggung {...p} t={p.t + 0.7} kerudung="maroon" atasan="krem" />;

const Hook: React.FC<{ t: number }> = ({ t }) => (
  <Adegan t={t} dari={-1} sampai={2.35}>
    <Benda z={4} p={{ x: 70, y: 560 + 8 * Math.sin(t * 4), r: -2 }} w={620} h={190}><ChatBesar nama="Bu Ratna" pesan="Lewat chat saja ya" w={620} ukuran={60} /></Benda>
    <Ratna t={t} p={{ x: 90, y: 830, s: 1.3 }} raut="senang" lirik={0.8} />
    <SariPanggung t={t} p={{ x: 570, y: 830, s: 1.3 }} raut="kaget" lirik={-0.9} lirikY={-0.3} />
    <MejaRendah y={1260} />
    <Muncul t={t} d={1.1} x={800} y={690} z={5} r={9 * Math.sin(t * 5)}><BulatTanya s={120}>?</BulatTanya></Muncul>
  </Adegan>
);

const CHAT = [["Saya lewat WA saja ya", 5.3, 660], ["Yang hitam 5", 7.3, 450], ["Navy 3", 8.45, 300]] as const;
const Pesan: React.FC<{ t: number }> = ({ t }) => (
  <Adegan t={t} dari={2.4} sampai={9.85}>
    <Ratna t={t} p={{ x: 380, y: 980, s: 1.3 }} raut="senang" lirik={t < 5 ? 0 : -0.5} lirikY={-0.5} />
    <MejaRendah y={1410} />
    <Muncul t={t} d={3.0} x={60} y={1180} w={300} h={110} z={4} r={-4}><Plakat w={300} ukuran={46}>Langganan</Plakat></Muncul>
    {CHAT.map(([isi, d, w], i) => <Muncul key={isi} t={t} d={d} x={90} y={550 + i * 138} w={w} z={5} asal="0 100%"><ChatBesar pesan={isi} w={w} ukuran={54} /></Muncul>)}
  </Adegan>
);

/** Catatan ditulis, lalu tertimbun kertas lain; Sari mencarinya. */
const Terselip: React.FC<{ t: number }> = ({ t }) => (
  <Adegan t={t} dari={9.9} sampai={15.25} keluar="atas">
    <SariPanggung t={t} p={{ x: 340, y: 590, s: 1.35 }} raut={t < 12.5 ? "biasa" : "kaget"} lirik={t < 12.5 ? 0 : Math.sin(t * 7)} lirikY={0.8} miring={t > 13.4 ? 3 * Math.sin(t * 10) : 0} />
    <MejaRendah y={1030} />
    <Benda z={3} p={{ x: 330, y: 1060, r: -3, s: taruh(t, 10.4, 0.35) }} w={380} h={250}><KertasPesanan nama="Bu Ratna" isi="Hitam 5, navy 3" w={380} ukuran={46} /></Benda>
    {Array.from({ length: 9 }, (_, i) => { const d = 11.9 + i * 0.16; const x = [300, 120, 480, 220, 560, 90, 400, 260, 380][i]; return <Benda key={i} z={4 + i} p={lintasan(t, [[d, { x: i % 2 ? 1150 : -450, y: 900, r: 40 }], [d + 0.35, { x, y: 1060 + ((i * 47) % 130), r: ((i * 23) % 24) - 12 }, 60]])} w={330} h={270}><Lembar judul={["Rekap PO", "Resi", "Ongkir", "Rekap PO", "Stok", "Tagihan", "Resi", "Rekap PO", "Stok"][i]} w={330} h={270} baris={3} ukuran={46} /></Benda>; })}
    <Muncul t={t} d={13.7} x={740} y={640} z={16} r={9 * Math.sin(t * 5)}><BulatTanya s={150}>?</BulatTanya></Muncul>
  </Adegan>
);

const Form: React.FC<{ t: number }> = ({ t }) => {
  const buka = t > 18.95;
  return (
    <Adegan t={t} dari={15.3} sampai={22.55} masuk="bawah">
      <HpDi x={205} y={505} s={0.93}>
        <KepalaToko judul={buka ? "Tambah Pesanan Manual" : "PO Gamis Raya"} />
        {!buka ? <>
          <TabHp tab={["Produksi", "Per Pelanggan"]} aktif={1} ukuran={36} />
          <div style={{ padding: "26px 32px", position: "relative" }}>
            <TombolHP tinggi={112} style={{ fontSize: 42, marginBottom: 26, transform: `scale(${1 + 0.03 * Math.sin(maju01(t, 17.8, 0.4) * Math.PI)})` }}>Tambah Pesanan Manual</TombolHP>
            <KartuHp judul="Butik Aisyah" kanan="12 pcs" /><KartuHp judul="Gamis Nia" kanan="9 pcs" />
            <div style={{ position: "absolute", left: 300, top: 80 }}><TitikKlik t={t} klik={18.8} /></div>
          </div>
        </> : <div style={{ padding: "22px 32px", position: "relative" }}>
          <Isian label="Pelanggan" aktif={t > 19.4 && t < 20.4} isi={ketik(t, 19.5, 0.4, "Bu Ratna")} />
          <Isian label="Hitam" aktif={t > 20.5 && t < 21.1} isi={t > 20.85 ? "5 pcs" : ""} style={{ marginTop: 22 }} />
          <Isian label="Navy" aktif={t > 21.1 && t < 22} isi={t > 21.5 ? "3 pcs" : ""} style={{ marginTop: 22 }} />
          <TombolHP tinggi={112} style={{ marginTop: 32 }}>Buat Pesanan</TombolHP>
        </div>}
      </HpDi>
    </Adegan>
  );
};

/** Kertas tadi keluar dari tumpukan dan mendarat jadi baris rekap. */
const Mendarat: React.FC<{ t: number }> = ({ t }) => {
  const masuk = t > 24.55;
  return (
    <Adegan t={t} dari={22.6} sampai={30.4}>
      <Benda z={3} p={{ x: 90, y: 550, s: 1 - 0.05 * Math.sin(maju01(t, 23.1, 0.3) * Math.PI) }} w={840} h={130}><TombolHP tinggi={130} style={{ fontSize: 60, border: `5px solid ${warna.navyTerang}` }}>{t > 23.35 ? "Pesanan dibuat" : "Buat Pesanan"}</TombolHP></Benda>
      <div style={{ position: "absolute", left: 620, top: 610, zIndex: 6 }}><TitikKlik t={t} klik={23.15} /></div>
      <MejaRendah y={1420} />
      <Benda z={2} p={{ x: 90, y: 730 }} w={840} h={520}>
        <Lembar judul="Rekap Per Pelanggan" w={840} h={520} ukuran={58}>
          <BarisData kiri="Butik Aisyah" kanan="12 pcs" ukuran={54} tinggi={104} /><BarisData kiri="Gamis Nia" kanan="9 pcs" ukuran={54} tinggi={104} />
          <div style={{ opacity: masuk ? 1 : 0, transform: `scaleY(${masuk ? 1 : 0.4})` }}><BarisData kiri="Bu Ratna" kanan="8 pcs" ukuran={60} tinggi={114} sorot garis={false} /></div>
        </Lembar>
      </Benda>
      {!masuk ? <>
        <Benda z={5} p={lintasan(t, [[23.3, { x: 560, y: 1250, r: 14, s: 0.9 }], [23.9, { x: 420, y: 760, r: -8, s: 1.15 }, 60], [24.55, { x: 320, y: 1000, r: 0, s: 0.9 }, 40]])} w={380} h={250}><KertasPesanan nama="Bu Ratna" isi="Hitam 5, navy 3" w={380} ukuran={46} /></Benda>
      </> : null}
      {[0, 1, 2].map((i) => <Benda key={i} z={6} p={{ x: 540 + i * 24, y: 1300 - i * 18, r: [-6, 5, -2][i], o: 1 - maju01(t, 24.6, 0.4) }} w={360} h={190}><Lembar judul="Rekap PO" w={360} h={190} baris={2} ukuran={44} /></Benda>)}
      <Muncul t={t} d={27.3} x={90} y={1290} w={390} h={110} z={7}><Plakat w={390} ukuran={37}>Bareng order website</Plakat></Muncul>
      <Muncul t={t} d={28.3} x={510} y={1290} w={420} h={110} z={7}><Plakat w={420} ukuran={46} sorot>Harga ikut level</Plakat></Muncul>
    </Adegan>
  );
};

const Rapi: React.FC<{ t: number }> = ({ t }) => (
  <Adegan t={t} dari={30.45} sampai={35.25}>
    <Muncul t={t} d={31.3} x={60} y={555} w={560} z={5} asal="0 100%"><ChatBesar nama="Bu Ratna" pesan="Kak, tambah navy 2" w={560} ukuran={52} /></Muncul>
    <Ratna t={t} p={{ x: 70, y: 840, s: 1.3 }} raut="senang" lirik={0.8} />
    <SariPanggung t={t} p={{ x: 590, y: 840, s: 1.3 }} raut="senang" lirik={-0.8} lirikY={t > 32.5 ? 0.5 : 0} />
    <MejaRendah y={1270} />
    <Benda z={4} p={{ x: 400, y: 1080, r: 2 * Math.sin(t * 2) }} w={230} h={360}><HpMini w={230} h={360}><div style={{ height: 70, backgroundColor: warna.navy }} /><div style={{ padding: 16 }}>{[0, 1, 2].map((i) => <div key={i} style={{ height: 56, borderRadius: 8, marginBottom: 14, backgroundColor: i === 2 && t > 32.6 ? warna.stabilo : warna.kertas }} />)}</div></HpMini></Benda>
    <div style={{ position: "absolute", left: 660, top: 690, zIndex: 6 }}><CapDarat t={t} pada={32.9} ukuran={60}>Tercatat</CapDarat></div>
    <Benda z={6} p={lintasan(t, [[33.9, { x: 690, y: 1290, r: 6 }], [34.6, { x: 1200, y: 1100, r: 60 }, 160]])} w={250} h={170}><Lembar judul="Kertas" w={250} h={170} baris={2} ukuran={42} /></Benda>
  </Adegan>
);

const Penutup: React.FC<{ t: number }> = ({ t }) => (
  <Adegan t={t} dari={35.3}>
    <SariPanggung t={t} p={{ x: 340, y: 930, s: 1.35 }} raut="senang" lirik={Math.sin(t * 2)} lirikY={-0.5} />
    <MejaRendah y={1380} />
    {(["Kak, mau order ya", "Seperti biasa, Kak", "Hitam 3 ya"] as const).map((p, i) => { const w = [520, 540, 380][i]; return <Muncul key={p} t={t} d={35.6 + i * 0.45} x={[70, 400, 90][i]} y={580 + i * 125 + 6 * Math.sin(t * 3 + i)} w={w} z={4} asal="0 100%"><ChatBesar pesan={p} w={w} ukuran={48} /></Muncul>; })}
  </Adegan>
);

const EFEK: EfekSuara[] = [
  ["bip", 0.15, 0.3, 1.2], ["ketuk", 1.15, 0.26], ["sedot", 2.4, 0.2], ["ketuk", 3.05, 0.26], ["bip", 5.35, 0.34, 1.2], ["bip", 7.35, 0.34, 1.25], ["bip", 8.5, 0.34, 1.3], ["sedot", 9.9, 0.2], ["kertas", 10.5, 0.36], ["kertas", 12.0, 0.36, 1.1], ["kertas", 12.4, 0.36, 1.2], ["kertas", 12.8, 0.36, 1.3], ["kertas", 13.2, 0.36, 1.2], ["salah", 13.75, 0.28],
  ["sedot", 15.3, 0.22], ["ketuk", 18.8, 0.44], ["ketuk", 19.55, 0.24, 1.3], ["ketuk", 20.85, 0.3, 1.1], ["ketuk", 21.5, 0.3, 1.2], ["sedot", 22.6, 0.2], ["ketuk", 23.15, 0.48], ["kertas", 23.5, 0.4, 1.2], ["cap", 24.6, 0.54], ["ketuk", 27.35, 0.3], ["ketuk", 28.35, 0.34, 1.15], ["sedot", 30.45, 0.2], ["bip", 31.35, 0.34, 1.2], ["cap", 33.0, 0.48], ["sedot", 34.0, 0.3, 1.2], ["sedot", 35.3, 0.2], ["bip", 35.65, 0.24, 1.1], ["bip", 36.1, 0.24, 1.2], ["bip", 36.55, 0.24, 1.3],
];

export const ResellerLamaOrderLewatChat: React.FC = () => (
  <RakitReels
    akhir={AKHIR} narasi="R88-reseller-lama-order-lewat-chat" ajakan={38.46} mundur={38.5} efek={EFEK}
    getar={(t) => sentakan(t, 24.6, 8) + sentakan(t, 33.0, 6)}
    judul={[
      [-1, 2.3, ["Reseller lama maunya", "lewat chat?"], 100, "chat?"],
      [2.78, 4.55, ["Bu Ratna,", "langganan lama"]],
      [4.69, 9.8, ["Ordernya", "lewat WA"]],
      [10.28, 11.9, ["Sari catat", "di kertas"]],
      [12.0, 15.2, ["Kertasnya", "terselip di mana?"]],
      [15.68, 19.3, ["Klik Tambah", "Pesanan Manual"]],
      [19.45, 22.5, ["Pilih Bu Ratna,", "isi jumlahnya"]],
      [22.98, 27.9, ["8 pcs tadi", "masuk rekap"]],
      [28.0, 30.35, ["Harganya", "ikut level"]],
      [30.83, 32.85, ["Bu Ratna", "tetap chat"]],
      [32.95, 35.2, ["Tidak perlu", "cari kertas lagi"]],
      [35.68, AKHIR + 1, ["Masih order lewat", "chat, ada berapa?"]],
    ]}
  >
    {(t) => <><Hook t={t} /><Pesan t={t} /><Terselip t={t} /><Form t={t} /><Mendarat t={t} /><Rapi t={t} /><Penutup t={t} /></>}
  </RakitReels>
);
