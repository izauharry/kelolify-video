/**
 * R86 · Paket retur, numpuk di pojok? — naskah: `naskah/R86-paket-retur-numpuk-di-pojok.md`.
 * Satu jam `t` (detik) mengikuti kata di narasi jadi. Kejutannya: sesudah paket di pojok dibuka, isinya melompat ke rak "Stok habis"
 * satu per satu sampai angkanya jadi 5; yang rusak menyimpang ke kotaknya sendiri.
 */
import { detik, gayaSemiPadat, tintaPudar, warna } from "../brand";
import { durasiDenganOutro } from "../komponen";
import { Benda, lintasan, maju01, taruh, TitikKlik } from "../komponen/analogi";
import { KartuAngka, MejaRendah, MERAH, Plakat } from "./reels/benda";
import { type EfekSuara, KepalaToko, SariPanggung, sentakan } from "./reels/bersama";
import { KartuHp, Muncul } from "./reels/kas";
import { CapDarat, Dus, HIJAU, LabelGantung } from "./reels/kumpulan";
import { Bulatan, KetHp, RakPapan, Terlipat } from "./reels/neraca";
import { Adegan, Debu, HpDi, Isian, ketik, RakitReels } from "./reels/panggung";

const AKHIR = 39.9;
export const DURASI_PAKET_RETUR = durasiDenganOutro(detik(AKHIR));

const POJOK = [[0, 0], [1, 0], [2, 0], [0, 1], [1, 1], [0.5, 2]] as const;
const Pojok: React.FC<{ t: number; x: number; y: number; masuk?: number; w?: number }> = ({ t, x, y, masuk, w = 170 }) => (
  <>{POJOK.map(([k, b], i) => {
    const kePos = { x: x + k * (w + 8) + b * 20, y: y - b * (w * 0.93), r: ((i * 7) % 5) - 2 };
    const p = masuk === undefined ? kePos : lintasan(t, [[masuk + i * 0.16, { x: -260, y: y - 260, r: -30 }], [masuk + 0.4 + i * 0.16, kePos, 120]]);
    return <Benda key={i} z={3 + b} p={p} w={w} h={w}><Dus w={w} teks="Retur" /></Benda>;
  })}</>
);

const Hook: React.FC<{ t: number }> = ({ t }) => (
  <Adegan t={t} dari={-1} sampai={2.35}>
    <SariPanggung t={t} p={{ x: 610, y: 760, s: 1.35 }} raut="kaget" lirik={-0.9} lirikY={0.4} />
    <MejaRendah y={1200} />
    <Pojok t={t} x={60} y={1050} w={165} />
    <Benda z={9} p={lintasan(t, [[0.3, { x: 190, y: 560, r: -10 }], [0.75, { x: 190, y: 610, r: 5 }], [3, { x: 190, y: 610, r: 5 }]])} w={130} h={130}><Dus w={130} teks="Retur" /></Benda>
  </Adegan>
);

const Balik: React.FC<{ t: number }> = ({ t }) => (
  <Adegan t={t} dari={2.4} sampai={8.85}>
    <Muncul t={t} d={3.0} x={60} y={560} w={470} h={110} z={6}><Plakat w={470} ukuran={44}>Shopee, TikTok Shop</Plakat></Muncul>
    <Muncul t={t} d={3.9} x={560} y={560} w={390} h={220} z={6}><KartuAngka judul="Retur minggu ini" angka={Math.min(6, Math.max(1, Math.floor((t - 3.9) / 0.14) + 1))} w={390} h={220} ukuran={124} ukuranJudul={42} /></Muncul>
    <SariPanggung t={t} p={{ x: 640, y: 830, s: 1.3 }} raut={t < 6.6 ? "biasa" : "kaget"} lirik={-0.9} lirikY={0.3} />
    <MejaRendah y={1260} />
    <Pojok t={t} x={60} y={1096} masuk={3.5} />
    <div style={{ position: "absolute", left: 80, top: 690, zIndex: 8 }}><CapDarat t={t} pada={6.65} ukuran={58} warnaCap={MERAH}>Gagal kirim</CapDarat></div>
  </Adegan>
);

/** Di layar stok habis, padahal barangnya duduk di pojok. */
const Habis: React.FC<{ t: number }> = ({ t }) => (
  <Adegan t={t} dari={8.9} sampai={16.4} keluar="atas">
    <Benda z={2} p={{ x: 560, y: 555 }} w={390} h={420}>
      <RakPapan w={390} h={420} papan={3}>
        {[0, 1, 2].map((i) => <div key={i} style={{ position: "absolute", left: 50, top: 32 + i * 140, width: 290, height: 76, border: `5px dashed ${warna.navyTerang}`, borderRadius: 14, boxSizing: "border-box" }} />)}
      </RakPapan>
    </Benda>
    <Benda z={5} p={{ x: 600, y: 680, r: 4 * Math.sin(t * 3), s: taruh(t, 12.8, 0.35) }} w={310} h={200} asal="50% 0"><LabelGantung isi="Stok habis" w={310} ukuran={52} merah /></Benda>
    <SariPanggung t={t} p={{ x: 620, y: 1000, s: 1.05 }} raut={t < 14.5 ? "lelah" : "kaget"} lirik={t < 12.6 ? -0.8 : t < 14.5 ? 0 : -0.9} lirikY={t > 12.6 && t < 14.5 ? -0.9 : 0.2} />
    <MejaRendah y={1280} />
    <Pojok t={t} x={60} y={1116} />
    <Debu x={330} y={1120} u={maju01(t, 10.3, 0.7)} besar={1.4} />
    <Muncul t={t} d={10.9} x={70} y={620} w={400} h={120} z={6} r={-4} sampai={14.4}><Plakat w={400} h={120} ukuran={56}>Dua minggu</Plakat></Muncul>
    <Muncul t={t} d={14.6} x={110} y={630} w={330} h={110} z={7} r={5 * Math.sin(t * 5)}><Plakat w={330} ukuran={56} sorot>Ada di sini!</Plakat></Muncul>
  </Adegan>
);

const Scan: React.FC<{ t: number }> = ({ t }) => {
  const buka = t > 18.95;
  const sinar = Math.sin(t * 6) * 0.5 + 0.5;
  return (
    <Adegan t={t} dari={16.45} sampai={22.9} masuk="bawah">
      <HpDi x={205} y={505} s={0.93}>
        <KepalaToko judul="Pesanan Marketplace" />
        <div style={{ padding: "26px 32px", position: "relative" }}>
          {!buka ? <>
            <KartuHp judul="Perlu dikirim" kanan="3" /><KartuHp judul="Retur" kanan="6" aktif={t > 18.1} sorot={t > 18.1} /><KartuHp judul="Selesai" kanan="80" />
            <div style={{ position: "absolute", left: 330, top: 240 }}><TitikKlik t={t} klik={18.8} /></div>
          </> : <>
            <Isian label="No. Pesanan" aktif isi={ketik(t, 20.05, 0.7, "••••••••••••")} />
            <div style={{ position: "relative", height: 380, marginTop: 34, borderRadius: 18, backgroundColor: warna.navyGelap, overflow: "hidden" }}>
              <div style={{ position: "absolute", left: 110, top: 50, width: 340, height: 280, backgroundColor: warna.kertas, borderRadius: 8 }}>
                <div style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 36, color: warna.tinta, padding: "18px 24px" }}>{t < 21.5 ? "Paket retur" : "Label barang"}</div>
                <div style={{ display: "flex", gap: 6, padding: "0 24px", height: 130 }}>{[10, 4, 14, 6, 4, 12, 8, 4, 16, 6, 10, 4, 8, 14, 5].map((w, i) => <div key={i} style={{ width: w, height: 130, backgroundColor: warna.tinta }} />)}</div>
              </div>
              <div style={{ position: "absolute", left: 60, top: 60 + 250 * sinar, width: 440, height: 10, borderRadius: 5, backgroundColor: warna.stabilo }} />
            </div>
            {t > 22.1 ? <KetHp style={{ textAlign: "center", fontSize: 42, marginTop: 22, color: HIJAU, fontWeight: 700 }}>Barangnya cocok</KetHp> : null}
          </>}
        </div>
      </HpDi>
    </Adegan>
  );
};

const Kondisi: React.FC<{ t: number }> = ({ t }) => {
  const rusak = t > 26.1;
  return (
    <Adegan t={t} dari={22.95} sampai={28.8}>
      <HpDi x={205} y={505} s={0.93}>
        <KepalaToko judul="Terima Retur" />
        <div style={{ padding: "22px 32px", position: "relative" }}>
          <div style={{ display: "flex", justifyContent: "center", height: 130, alignItems: "flex-end", marginBottom: 20 }}><div style={{ transform: "scale(1.5)", transformOrigin: "50% 100%" }}><Terlipat warnaKain="navy" rusak={rusak} /></div></div>
          <div style={{ ...gayaSemiPadat, fontSize: 38, color: tintaPudar(0.75), marginBottom: 14 }}>Kondisi barang</div>
          <KartuHp judul="Layak jual" ket="Masuk stok lagi" tinggi={140} aktif={t > 23.9 && !rusak} sorot={t > 23.9 && !rusak} kanan={<Bulatan pilih={t > 23.9 && !rusak} />} />
          <KartuHp judul="Rusak" ket="Tidak dijual" tinggi={140} aktif={rusak} sorot={rusak} kanan={<Bulatan pilih={rusak} />} />
          <div style={{ position: "absolute", left: 420, top: 290 }}><TitikKlik t={t} klik={23.85} /></div>
          <div style={{ position: "absolute", left: 420, top: 450 }}><TitikKlik t={t} klik={26.05} /></div>
          <div style={{ display: "flex", justifyContent: "space-between", ...gayaSemiPadat, fontWeight: 800, fontSize: 46, marginTop: 24 }}><span style={{ color: HIJAU }}>{t > 24.7 ? "Stok +1" : ""}</span><span style={{ color: MERAH }}>{t > 27.9 ? "Stok tetap" : ""}</span></div>
        </div>
      </HpDi>
    </Adegan>
  );
};

/** Isi paket melompat ke rak, angka stok naik; yang rusak masuk kotak terpisah. */
const Lompat: React.FC<{ t: number }> = ({ t }) => {
  const WARNA = ["navy", "dusty", "olive", "maroon", "navy"] as const;
  const d = (i: number) => 29.25 + i * 0.28;
  const n = WARNA.filter((_, i) => t > d(i) + 0.45).length;
  return (
    <Adegan t={t} dari={28.85} sampai={34.55}>
      <Benda z={2} p={{ x: 500, y: 620 }} w={460} h={600}><RakPapan w={460} h={600} papan={3} /></Benda>
      <Muncul t={t} d={29.0} x={60} y={550} w={370} h={210} z={6}><KartuAngka judul="Stok" angka={n} w={370} h={210} ukuran={124} ukuranJudul={48} sorot={n === 5} /></Muncul>
      <Benda z={3} p={lintasan(t, [[33.2, { x: 90, y: 960 }], [33.7, { x: -420, y: 960, r: -14 }, 60]])} w={260} h={260}><Dus w={260} teks="Retur" /></Benda>
      {WARNA.map((k, i) => <Benda key={i} z={5} p={lintasan(t, [[d(i), { x: 145, y: 960, s: 0.4 }], [d(i) + 0.45, { x: 545 + (i % 2) * 190, y: 726 + Math.floor(i / 2) * 200, s: 1.15 }, 260]])} w={150} h={74} asal="0 0"><div style={{ opacity: t < d(i) ? 0 : 1 }}><Terlipat warnaKain={k} /></div></Benda>)}
      <MejaRendah y={1220} />
      <Benda z={5} p={lintasan(t, [[31.2, { x: 145, y: 960, s: 0.4 }], [31.75, { x: 150, y: 1275, s: 1.3, r: -6 }, 200]])} w={150} h={74} asal="0 0"><div style={{ opacity: t < 31.2 ? 0 : 1 }}><Terlipat warnaKain="maroon" rusak /></div></Benda>
      <Muncul t={t} d={31.8} x={400} y={1270} w={380} h={110} z={6} r={-2}><Plakat w={380} ukuran={50} merah>Rusak, dipisah</Plakat></Muncul>
      <div style={{ position: "absolute", left: 80, top: 1010, zIndex: 7 }}><CapDarat t={t} pada={33.8} ukuran={52}>Pojok kosong</CapDarat></div>
    </Adegan>
  );
};

const Penutup: React.FC<{ t: number }> = ({ t }) => (
  <Adegan t={t} dari={34.6}>
    <SariPanggung t={t} p={{ x: 560, y: 690, s: 1.4 }} raut="senang" lirik={-0.8} lirikY={0.4} />
    <MejaRendah y={1150} />
    <Pojok t={t} x={60} y={1150} w={165} />
    <Muncul t={t} d={35.9} x={640} y={1230} w={320} h={120} z={8} r={4 * Math.sin(t * 4)}><Plakat w={320} h={120} ukuran={60} sorot>Berapa?</Plakat></Muncul>
  </Adegan>
);

const EFEK: EfekSuara[] = [
  ["jatuh", 0.75, 0.4], ["ketuk", 1.5, 0.22], ["sedot", 2.4, 0.2], ["ketuk", 3.05, 0.28], ["jatuh", 3.9, 0.3], ["jatuh", 4.1, 0.3, 1.1], ["jatuh", 4.3, 0.3, 1.15], ["jatuh", 4.5, 0.3, 1.2], ["jatuh", 4.7, 0.3, 1.25], ["cap", 6.75, 0.46], ["sedot", 8.9, 0.2], ["jatuh", 10.3, 0.34, 0.9], ["ketuk", 10.95, 0.3], ["salah", 12.85, 0.26], ["bip", 14.65, 0.3, 1.3],
  ["sedot", 16.45, 0.22], ["ketuk", 18.8, 0.44], ["ketuk", 20.1, 0.22, 1.3], ["ketuk", 20.4, 0.22, 1.3], ["bip", 22.05, 0.34, 1.4], ["sedot", 22.95, 0.2], ["ketuk", 23.85, 0.44], ["bip", 24.75, 0.26, 1.3], ["ketuk", 26.05, 0.44], ["salah", 27.95, 0.22], ["sedot", 28.85, 0.2], ["ketuk", 29.7, 0.34, 1], ["ketuk", 29.98, 0.34, 1.1], ["ketuk", 30.26, 0.34, 1.2], ["ketuk", 30.54, 0.34, 1.3], ["ketuk", 30.82, 0.34, 1.4], ["jatuh", 31.75, 0.3], ["cap", 33.9, 0.5], ["sedot", 34.6, 0.2], ["bip", 35.95, 0.22, 1.3],
];

export const PaketReturNumpukDiPojok: React.FC = () => (
  <RakitReels
    akhir={AKHIR} narasi="R86-paket-retur-numpuk-di-pojok" ajakan={37.5} mundur={37.55} efek={EFEK}
    getar={(t) => sentakan(t, 0.75, 6) + sentakan(t, 6.8, 7) + sentakan(t, 33.95, 7)}
    judul={[
      [-1, 2.3, ["Paket retur,", "numpuk di pojok?"], 112, "pojok?"],
      [2.78, 6.4, ["Minggu ini", "6 paket balik"]],
      [6.55, 8.8, ["Gagal kirim,", "dikembalikan"]],
      [9.28, 12.3, ["Ditaruh di pojok", "dua minggu"]],
      [12.45, 16.3, ["Katanya habis,", "barangnya ada"]],
      [16.83, 19.5, ["Di Kelolify,", "buka tab Retur"]],
      [19.6, 22.8, ["Scan nomornya,", "lalu scan label"]],
      [23.33, 25.6, ["Bagus? Masuk", "stok lagi"]],
      [25.75, 28.7, ["Rusak?", "Tidak ikut dijual"]],
      [29.23, 31.1, ["Lima balik", "ke rak"]],
      [31.2, 34.4, ["Satu dipisah,", "pojok kosong"]],
      [34.98, AKHIR + 1, ["Di pojok gudang,", "ada berapa paket?"]],
    ]}
  >
    {(t) => <><Hook t={t} /><Balik t={t} /><Habis t={t} /><Scan t={t} /><Kondisi t={t} /><Lompat t={t} /><Penutup t={t} /></>}
  </RakitReels>
);
