/**
 * R77 · Gaji dan sewa, lupa dihitung? — naskah: `naskah/R77-gaji-sewa-lupa-dihitung.md`.
 * Satu jam `t` (detik) mengikuti kata di narasi jadi. Kejutannya: bulan berganti dan tiga kertas biaya menempel sendiri tanpa disentuh.
 */
import { detik, gayaBadan, gayaJudul, gayaSemiPadat, tintaPudar, warna } from "../brand";
import { durasiDenganOutro } from "../komponen";
import { Benda, Kalender, lintasan, maju01, taruh, TitikKlik } from "../komponen/analogi";
import { KartuAngka, Lipatan, MejaRendah, Plakat } from "./reels/benda";
import { ChatBesar, type EfekSuara, halus, KepalaToko, lurus, rp, SariPanggung, sentakan, TombolHP } from "./reels/bersama";
import { angkaKe, KartuHp, Muncul, Pemilik } from "./reels/kas";
import { Lembar } from "./reels/kumpulan";
import { Adegan, HpDi, RakitReels } from "./reels/panggung";

const AKHIR = 38.5;
export const DURASI_GAJI_SEWA = durasiDenganOutro(detik(AKHIR));

const BIAYA = [["Gaji", 5000000, "25"], ["Sewa ruko", 2000000, "1"], ["Internet", 300000, "10"]] as const;
const KertasBiaya: React.FC<{ i: number; w?: number }> = ({ i, w = 290 }) => (
  <div style={{ borderTop: `16px solid ${[warna.navyTerang, "#E59A6F", "#33723F"][i]}`, borderRadius: 6 }}><Lembar judul={BIAYA[i][0]} w={w} h={w * 0.56} ukuran={w * 0.155}><div style={{ ...gayaJudul, fontSize: w * 0.126, color: warna.tinta, whiteSpace: "nowrap" }}>{rp(BIAYA[i][1])}</div></Lembar></div>
);

const Hook: React.FC<{ t: number }> = ({ t }) => (
  <Adegan t={t} dari={-1} sampai={2.5}>
    <SariPanggung t={t} p={{ x: 340, y: 990, s: 1.35 }} raut="kaget" lirik={Math.sin(t * 3.5)} lirikY={-0.7} />
    <MejaRendah y={1410} />
    {[0, 1, 2].map((i) => <Benda key={i} z={2} p={{ x: 75 + i * 300, y: 735 + 70 * maju01(t, 0.1 + i * 0.35, 0.35) + 5 * Math.sin(t * 9 + i), r: [-7, 2, 8][i] }} w={270} h={170}><KertasBiaya i={i} w={270} /></Benda>)}
    <Benda z={3} p={{ x: 150, y: 560 }} w={720} h={250}><KartuAngka judul="Untung bulan ini" angka="Rp12.000.000" w={720} h={250} ukuran={96} ukuranJudul={48} /></Benda>
  </Adegan>
);

const Senang: React.FC<{ t: number }> = ({ t }) => (
  <Adegan t={t} dari={2.55} sampai={9.0}>
    <Benda z={3} p={{ x: 150, y: 560, s: taruh(t, 2.9, 0.35) }} w={720} h={250}><KartuAngka judul="Untung di catatan Sari" angka={rp(angkaKe(t, 4.2, 1.1, 0, 12000000))} w={720} h={250} ukuran={96} ukuranJudul={48} sorot={t > 5.3} /></Benda>
    <SariPanggung t={t} p={{ x: 70, y: 930, s: 1.25 }} raut="senang" lirik={0.5} lirikY={-0.5} />
    <Pemilik t={t} p={{ x: 400, y: 900 - 26 * Math.abs(Math.sin(t * 7)) * (t > 6.7 && t < 7.8 ? 1 : 0), s: 1.35 }} raut="senang" lirik={t > 7.8 ? 0.8 : 0} lirikY={-0.3} />
    <MejaRendah y={1320} />
    {[0, 1, 2].map((i) => <Benda key={i} z={4} p={lintasan(t, [[7.5 + i * 0.22, { x: 1120, y: 1060 - i * 90 }], [7.9 + i * 0.22, { x: 690 + i * 8, y: 1200 - i * 125 }, 40]])} w={260} h={125}><Lipatan n={5} w={260} tebal={25} warnaKain={(["mocca", "sage", "dusty"] as const)[i]} /></Benda>)}
    <Muncul t={t} d={8.15} x={300} y={1370} w={420} h={100} z={5}><Plakat w={420} h={100} ukuran={52}>Tambah stok</Plakat></Muncul>
  </Adegan>
);

/** Tiga kertas jatuh, totalnya dihitung. */
const Ternyata: React.FC<{ t: number }> = ({ t }) => {
  const D = [10.0, 10.75, 11.6];
  return (
    <Adegan t={t} dari={9.05} sampai={15.6} keluar="atas">
      <SariPanggung t={t} p={{ x: 70, y: 1010, s: 1.2 }} raut={t > 12 ? "kaget" : "lelah"} lirik={0.5} lirikY={-0.7} />
      <Pemilik t={t} p={{ x: 620, y: 1010, s: 1.2 }} raut={t > 10 ? "kaget" : "senang"} lirik={-0.5} lirikY={-0.7} />
      <MejaRendah y={1410} />
      {BIAYA.map((_, i) => <Benda key={i} z={3} p={lintasan(t, [[D[i] - 0.3, { x: i < 1 ? -380 : 1150, y: 480, r: i < 1 ? -30 : 30 }], [D[i] + 0.15, { x: 65 + i * 302, y: 560, r: [-4, 1, 5][i] }, 30]])} w={290} h={180}><KertasBiaya i={i} /></Benda>)}
      <Muncul t={t} d={13.5} x={150} y={770} w={720} h={220} z={4}><KartuAngka judul="Belum dicatat" angka={rp(angkaKe(t, 13.6, 0.8, 0, 7300000))} w={720} h={220} ukuran={104} ukuranJudul={46} merah /></Muncul>
    </Adegan>
  );
};

const Form: React.FC<{ t: number }> = ({ t }) => (
  <Adegan t={t} dari={15.65} sampai={22.55} masuk="bawah">
    <HpDi x={205} y={505} s={0.93}>
      <KepalaToko judul={t > 17.6 ? "Biaya Rutin" : "Biaya"} />
      <div style={{ padding: "26px 32px", position: "relative" }}>
        {t <= 17.6 ? <>
          <KartuHp judul="Catat Biaya" /><KartuHp judul="Biaya Rutin" aktif={t > 16.7} sorot={t > 16.7} /><KartuHp judul="Prive / Ambil Pemilik" /><KartuHp judul="Anggaran" />
          <div style={{ position: "absolute", left: 330, top: 230 }}><TitikKlik t={t} klik={17.5} /></div>
        </> : <>
        {BIAYA.map(([n, rpn, tgl], i) => {
          const d = [19.0, 19.65, 20.2][i];
          const dt = 21.0 + i * 0.3;
          return (
            <div key={n} style={{ height: 176, marginBottom: 20, borderRadius: 16, border: `4px dashed ${warna.mailerTua}`, boxSizing: "border-box" }}>
            <div style={{ height: 176, margin: -4, boxSizing: "border-box", borderRadius: 16, padding: "0 24px", backgroundColor: warna.kertas, display: "flex", alignItems: "center", justifyContent: "space-between", whiteSpace: "nowrap", opacity: maju01(t, d - 0.1, 0.25), transform: `translateX(${(1 - maju01(t, d - 0.1, 0.3)) * 200}px)` }}>
              <div><div style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 44, color: warna.tinta }}>{n}</div><div style={{ ...gayaJudul, fontSize: 46, color: warna.navy, marginTop: 10 }}>{rp(rpn)}</div></div>
              <div style={{ width: 130, height: 130, borderRadius: 12, backgroundColor: t > dt ? warna.stabilo : warna.mailer, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", transform: `scale(${1 + 0.12 * Math.sin(maju01(t, dt, 0.35, lurus) * Math.PI)})` }}><div style={{ ...gayaBadan, fontWeight: 600, fontSize: 30, color: tintaPudar(0.8) }}>Tiap tgl</div><div style={{ ...gayaJudul, fontSize: 60, color: warna.tinta, opacity: t > dt ? 1 : 0 }}>{tgl}</div></div>
            </div></div>
          );
        })}
        <TombolHP tinggi={116}>{t > 22.1 ? "Tersimpan" : "Simpan"}</TombolHP>
        <div style={{ position: "absolute", left: 330, top: 670 }}><TitikKlik t={t} klik={22.05} /></div>
        </>}
      </div>
    </HpDi>
  </Adegan>
);

/** Bulan berganti, kertasnya menempel sendiri. */
const Sendiri: React.FC<{ t: number }> = ({ t }) => {
  const k = t < 24.9 ? { kini: "Jan", ber: "Feb", s: maju01(t, 23.15, 0.45) } : { kini: "Feb", ber: "Mar", s: maju01(t, 25.0, 0.45) };
  const papan = (x: number, nama: string, mulai: number, sisa: number) => (
    <div style={{ position: "absolute", left: x, top: 860, width: 420, height: 600, borderRadius: 16, backgroundColor: "#C79A63", border: "14px solid #8F6637", boxSizing: "border-box", boxShadow: "0 28px 46px -18px rgba(8,6,40,0.85)", opacity: sisa, transform: `scale(${sisa})` }}>
      <div style={{ ...gayaJudul, position: "absolute", left: 0, right: 0, top: 14, textAlign: "center", fontSize: 44, color: warna.navyGelap }}>{nama}</div>
      {BIAYA.map((_, i) => { const d = mulai + i * 0.22; const u = maju01(t, d, 0.3); return t > d ? <div key={i} style={{ position: "absolute", left: 76, top: 76 + i * 164, transform: `translate(${(1 - u) * (x > 400 ? 500 : -500)}px, ${(1 - u) * -160}px) rotate(${[-3, 2, -1][i] + (1 - u) * 40}deg)` }}><KertasBiaya i={i} w={250} /></div> : null; })}
    </div>
  );
  return (
    <Adegan t={t} dari={22.6} sampai={27.1}>
      <Benda z={4} p={{ x: 410, y: 545, s: 1.25 }} w={190} h={210} asal="50% 0"><Kalender kepala="BULAN" kini={{ hari: k.kini }} berikut={{ hari: k.ber }} sobek={k.s} /></Benda>
      {papan(70, "Februari", 23.65, taruh(t, 23.0, 0.35))}
      {t > 25 ? papan(530, "Maret", 25.45, taruh(t, 25.05, 0.35)) : null}
    </Adegan>
  );
};

/** Untung yang sebenarnya. */
const Nyata: React.FC<{ t: number }> = ({ t }) => {
  const u = maju01(t, 28.4, 1.0, halus);
  return (
    <Adegan t={t} dari={27.15} sampai={32.75}>
      <Benda z={3} p={{ x: 150, y: 555 }} w={720} h={250}><KartuAngka judul="Untung yang kelihatan" angka={rp(angkaKe(t, 28.5, 1.1, 12000000, 4700000))} w={720} h={250} ukuran={96} ukuranJudul={48} sorot={t > 29.6} /></Benda>
      <div style={{ position: "absolute", left: 150, top: 850, width: 720, height: 84, borderRadius: 14, overflow: "hidden", display: "flex", backgroundColor: warna.kertas }}>
        <div style={{ width: `${100 - 60.8 * u}%`, backgroundColor: warna.stabilo }} /><div style={{ flex: 1, backgroundColor: warna.navyTerang, ...gayaSemiPadat, fontWeight: 700, fontSize: 36, color: warna.kertas, display: "flex", alignItems: "center", justifyContent: "center", whiteSpace: "nowrap" }}>{u > 0.9 ? "Biaya 7.300.000" : ""}</div>
      </div>
      <Pemilik t={t} p={{ x: 340, y: 1000, s: 1.25 }} raut={t > 30.6 ? "senang" : "biasa"} lirik={t > 31.3 ? 0.9 : 0} lirikY={-0.6} />
      <MejaRendah y={1400} />
      {t > 31.4 ? <Benda z={4} p={lintasan(t, [[31.5, { x: 1120, y: 1260 }], [31.95, { x: 690, y: 1298 }, 40]])} w={260} h={125}><Lipatan n={5} w={260} tebal={25} warnaKain="mocca" /></Benda> : null}
    </Adegan>
  );
};

const Penutup: React.FC<{ t: number }> = ({ t }) => (
  <Adegan t={t} dari={32.8}>
    <Muncul t={t} d={33.3} x={140} y={620} w={740} h={170} z={6} asal="20% 100%"><ChatBesar nama="Sari" w={740} ukuran={54} pesan="Gaji dan sewa sudah masuk" /></Muncul>
    <SariPanggung t={t} p={{ x: 70, y: 860, s: 1.35 }} raut="senang" lirik={0.5} />
    <Pemilik t={t} p={{ x: 570, y: 860, s: 1.35 }} raut="senang" lirik={-0.5} />
    <MejaRendah y={1290} />
    {[0, 1, 2].map((i) => <Benda key={i} z={3} p={{ x: 75 + i * 300, y: 1310 + (i % 2) * 14, r: [-4, 2, 5][i] }} w={270} h={170}><KertasBiaya i={i} w={270} /></Benda>)}
  </Adegan>
);

const EFEK: EfekSuara[] = [
  ["ketuk", 17.5, 0.42],
  ["kertas", 0.1, 0.4], ["kertas", 0.45, 0.36, 1.1], ["kertas", 0.8, 0.36, 1.2], ["salah", 1.35, 0.26], ["sedot", 2.55, 0.2], ...[0, 1, 2, 3].map((i) => ["ketuk", 4.25 + i * 0.25, 0.22, 1.2 + i * 0.1] as EfekSuara), ["cap", 5.3, 0.36], ["jatuh", 7.9, 0.3], ["jatuh", 8.12, 0.3, 1.1], ["jatuh", 8.34, 0.3, 1.2], ["sedot", 9.05, 0.2], ["jatuh", 10.1, 0.5, 0.8], ["jatuh", 10.9, 0.5, 0.85], ["jatuh", 11.75, 0.5, 0.9], ["salah", 13.6, 0.3],
  ["sedot", 15.65, 0.22], ["ketuk", 19.0, 0.3], ["ketuk", 19.65, 0.3, 1.1], ["ketuk", 20.2, 0.3, 1.2], ["ketuk", 21.0, 0.26, 1.3], ["ketuk", 21.3, 0.26, 1.4], ["ketuk", 21.6, 0.26, 1.5], ["ketuk", 22.05, 0.44], ["sedot", 22.6, 0.2], ["kertas", 23.25, 0.44], ["cap", 23.9, 0.3], ["cap", 24.12, 0.3, 1.1], ["cap", 24.34, 0.3, 1.2], ["kertas", 25.1, 0.44], ["cap", 25.7, 0.3], ["cap", 25.92, 0.3, 1.1], ["cap", 26.14, 0.3, 1.2], ["sedot", 27.15, 0.2], ["sedot", 28.5, 0.34, 0.7], ["cap", 29.6, 0.4], ["jatuh", 31.95, 0.3], ["sedot", 32.8, 0.2], ["bip", 33.35, 0.26],
];

export const GajiSewaLupaDihitung: React.FC = () => (
  <RakitReels
    akhir={AKHIR} narasi="R77-gaji-sewa-lupa-dihitung" ajakan={36.14} mundur={36.16} efek={EFEK}
    getar={(t) => sentakan(t, 10.15, 7) + sentakan(t, 10.9, 7) + sentakan(t, 11.75, 7)}
    judul={[
      [-1, 2.45, ["Gaji dan sewa,", "lupa dihitung?"], 104, "lupa"],
      [2.95, 6.1, ["Untung bulan ini", "12 juta"]],
      [6.21, 8.95, ["Pemilik senang,", "mau tambah stok"]],
      [9.49, 13.2, ["Ternyata ada yang", "belum dicatat"]],
      [13.33, 15.55, ["Totalnya", "7,3 juta"]],
      [15.95, 18.0, ["Di Kelolify, buka", "Biaya Rutin"]],
      [18.1, 22.5, ["Isi sekali,", "pilih tanggalnya"]],
      [22.95, 25.4, ["Bulan berikutnya", "tercatat sendiri"]],
      [25.52, 27.05, ["Tidak perlu", "diketik lagi"]],
      [27.45, 30.55, ["Untungnya", "4,7 juta"]],
      [30.68, 32.7, ["Ini yang dipakai", "belanja stok"]],
      [33.15, AKHIR + 1, ["Untung bulan lalu,", "gaji sudah dihitung?"]],
    ]}
  >
    {(t) => <><Hook t={t} /><Senang t={t} /><Ternyata t={t} /><Form t={t} /><Sendiri t={t} /><Nyata t={t} /><Penutup t={t} /></>}
  </RakitReels>
);
