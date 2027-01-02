/**
 * R71 · Uang toko kepakai belanja pribadi? — naskah: `naskah/R71-uang-toko-belanja-pribadi.md`.
 * Satu jam `t` (detik) mengikuti kata di narasi jadi. Kejutannya: laci kas terbelah, uang pribadi keluar lewat amplopnya sendiri,
 * dan angka laba di atasnya tidak bergerak.
 */
import { detik, gayaSemiPadat, tintaPudar, warna } from "../brand";
import { durasiDenganOutro } from "../komponen";
import { Benda, lintasan, maju01, taruh, TitikKlik, Uang } from "../komponen/analogi";
import { KartuAngka, MejaRendah, MERAH, Plakat } from "./reels/benda";
import { ChatBesar, type EfekSuara, halus, KepalaToko, lurus, rp, SariPanggung, sentakan, TombolHP } from "./reels/bersama";
import { AmplopPolos, angkaKe, IkatUang, KartuHp, LaciKas, Muncul, Pemilik, TasBelanja } from "./reels/kas";
import { LenganJangkau } from "./reels/alat";
import { BarisData, CapDarat, Lembar } from "./reels/kumpulan";
import { Adegan, BulatTanya, HpDi, Isian, ketik, RakitReels } from "./reels/panggung";

const AKHIR = 39.3;
export const DURASI_UANG_TOKO = durasiDenganOutro(detik(AKHIR));

const Hook: React.FC<{ t: number }> = ({ t }) => (
  <Adegan t={t} dari={-1} sampai={2.4}>
    <SariPanggung t={t} p={{ x: 400, y: 680, s: 1.35 }} raut="kaget" lirik={Math.sin(t * 4)} lirikY={0.3} />
    <MejaRendah y={1200} />
    <Benda z={2} p={{ x: 70, y: 1070, s: 0.86 }} w={620} h={320} asal="0 0"><LaciKas>{[0, 1].map((i) => <div key={i} style={{ position: "absolute", left: 80 + i * 240, top: 50 }}><Uang nominal="100.000" /></div>)}</LaciKas></Benda>
    {[0, 1, 2, 3, 4].map((i) => {
      const u = ((t + 1.2 + i * 0.5) % 2.5) / 2.5;
      const p = lintasan(u, [[0, { x: 230, y: 1070, r: -8 }], [0.55, { x: 700, y: 1000, r: 26, s: 0.8 }, 150], [1, { x: 700, y: 1000, r: 26, s: 0.8, o: 0 }]]);
      return u < 0.55 ? <Benda key={i} z={3} p={p} w={220} h={120}><Uang nominal="100.000" /></Benda> : null;
    })}
    <Benda z={4} p={{ x: 655, y: 1010, s: 1.02 + 0.02 * Math.sin(t * 9) }} w={300} h={330} asal="50% 100%"><TasBelanja /></Benda>
  </Adegan>
);

/** Pemilik mengambil dua ikat uang dari laci. */
const Ambil: React.FC<{ t: number }> = ({ t }) => {
  const ulur = maju01(t, 3.3, 0.4, halus) - maju01(t, 4.3, 0.5, halus);
  const pergi = maju01(t, 7.9, 0.8, halus);
  const bawa = t > 3.75;
  const u = maju01(t, 4.3, 0.5, halus);
  const uang = (i: number) => (bawa ? { x: 160 + i * 60 + (470 + i * 10) * u + 560 * pergi, y: 1020 - i * 40 + 30 * u, r: -4 + i * 9 } : { x: 160 + i * 60, y: 1030 - i * 26, r: -4 + i * 9 });
  return (
    <Adegan t={t} dari={2.45} sampai={8.7}>
      <SariPanggung t={t} p={{ x: 60, y: 760, s: 1.2 }} raut={t < 3.7 ? "biasa" : t < 7.9 ? "kaget" : "biasa"} lirik={0.9} lirikY={t < 4.8 ? 0.6 : 0} />
      <Pemilik t={t} p={{ x: 560 + 560 * pergi, y: 700, s: 1.4 }} raut="senang" lirik={t < 4.6 ? -0.8 : -0.6} lirikY={t < 4.6 ? 0.7 : 0} />
      <MejaRendah y={1180} />
      <Benda z={2} p={{ x: 60, y: 1060, s: 0.9 }} w={620} h={320} asal="0 0"><LaciKas /></Benda>
      <LenganJangkau z={3} baju="krem" dari={[640, 1160]} ke={[360, 1110]} p={ulur} lengkung={-40} />
      {[0, 1].map((i) => <Benda key={i} z={bawa ? 4 : 2} p={uang(i)} w={250} h={160}><IkatUang /></Benda>)}
      <Muncul t={t} d={3.95} sampai={6.1} x={200} y={560} w={620} h={110} z={6}><Plakat w={620} ukuran={60} sorot>Ambil Rp2.000.000</Plakat></Muncul>
      <Muncul t={t} d={6.45} x={370} y={550} w={560} h={130} z={6} asal="80% 100%"><ChatBesar w={560} ukuran={56} pesan="Nanti dicatat, ya" /></Muncul>
    </Adegan>
  );
};

/** Catatan dan isi laci tidak cocok. */
const Kurang: React.FC<{ t: number }> = ({ t }) => (
  <Adegan t={t} dari={8.75} sampai={14.7} keluar="atas">
    <SariPanggung t={t} p={{ x: 360, y: 880, s: 1.3 }} raut={t < 10.4 ? "biasa" : "lelah"} lirik={0.9 * Math.sin(t * 3)} lirikY={t < 11.6 ? -0.6 : 0} />
    <MejaRendah y={1290} />
    <Benda z={2} p={{ x: 130, y: 535 }} w={760} h={370}>
      <Lembar judul="Kas akhir bulan" w={760} h={370} ukuran={52}>
        <BarisData kiri="Di catatan" kanan="Rp5.000.000" ukuran={48} tinggi={84} />
        <BarisData kiri="Di laci" kanan={t > 10.1 ? "Rp3.000.000" : "…"} ukuran={48} tinggi={84} />
        <BarisData kiri={<span style={{ color: MERAH }}>Kurang</span>} kanan={<span style={{ color: MERAH }}>{t > 10.55 ? "Rp2.000.000" : ""}</span>} ukuran={52} tinggi={90} />
      </Lembar>
    </Benda>
    <Muncul t={t} d={12.7} x={70} y={1340} w={400} h={110} z={4} r={-3}><Plakat w={400} ukuran={54}>Biaya toko?</Plakat></Muncul>
    <Muncul t={t} d={13.75} x={550} y={1340} w={400} h={110} z={4} r={3}><Plakat w={400} ukuran={54}>Uang pribadi?</Plakat></Muncul>
    <Muncul t={t} d={11.95} x={690} y={930} z={4} r={10 * Math.sin(t * 4)}><BulatTanya s={130}>?</BulatTanya></Muncul>
  </Adegan>
);

const Form: React.FC<{ t: number }> = ({ t }) => {
  const buka = t > 17.35;
  return (
    <Adegan t={t} dari={14.75} sampai={22.45} masuk="bawah">
      <HpDi x={205} y={505} s={0.93}>
        <KepalaToko judul={buka ? "Prive / Ambil Pemilik" : "Biaya"} />
        <div style={{ padding: "26px 32px", position: "relative" }}>
          {!buka ? <>
            <KartuHp judul="Catat Biaya" /><KartuHp judul="Biaya Rutin" />
            <KartuHp judul="Prive / Ambil Pemilik" aktif={t > 16.3} sorot={t > 16.3} /><KartuHp judul="Anggaran" />
            <div style={{ position: "absolute", left: 330, top: 390 }}><TitikKlik t={t} klik={17.2} /></div>
          </> : <>
            <Isian label="Nominal" aktif={t > 18.2 && t < 19.5} isi={ketik(t, 18.65, 0.6, "Rp2.000.000")} />
            <div style={{ ...gayaSemiPadat, fontSize: 36, color: tintaPudar(0.7), margin: "34px 0 14px" }}>Diambil dari</div>
            {([["Tunai", "Laci kas", 19.9], ["Rekening toko", "Transfer", 20.25]] as const).map(([n, k, d], i) => <KartuHp key={n} judul={n} ket={k} muncul={taruh(t, d, 0.3)} aktif={i === 0 && t > 20.85} kanan={<span style={{ display: "block", width: 46, height: 46, borderRadius: 23, boxSizing: "border-box", border: `${i === 0 && t > 20.85 ? 14 : 5}px solid ${i === 0 && t > 20.85 ? warna.navy : warna.mailerTua}` }} />} />)}
            <div style={{ position: "absolute", left: 540, top: 330 }}><TitikKlik t={t} klik={20.85} /></div>
            <TombolHP tinggi={116} style={{ marginTop: 20 }}>{t > 21.75 ? "Tersimpan" : "Simpan"}</TombolHP>
            <div style={{ position: "absolute", left: 330, top: 625 }}><TitikKlik t={t} klik={21.65} /></div>
          </>}
        </div>
      </HpDi>
    </Adegan>
  );
};

/** Laci terbelah: amplop pribadi keluar, laba diam. */
const Belah: React.FC<{ t: number }> = ({ t }) => {
  const b = taruh(t, 23.05, 0.5);
  const naik = maju01(t, 23.3, 0.7, halus);
  const paruh = (sisi: number) => (
    <div style={{ position: "absolute", left: 190, top: 1090, width: 620, height: 320, clipPath: sisi < 0 ? "polygon(-5% -60%, 50% -60%, 46% 40%, 53% 70%, 49% 110%, -5% 110%)" : "polygon(50% -60%, 105% -60%, 105% 110%, 49% 110%, 53% 70%, 46% 40%)", transform: `translateX(${sisi * 110 * b}px) rotate(${sisi * 5 * b}deg)`, transformOrigin: sisi < 0 ? "0 100%" : "100% 100%", zIndex: 2 }}>
      <LaciKas label="">{[0, 1].map((i) => <div key={i} style={{ position: "absolute", left: 70 + i * 260, top: 56 }}><Uang nominal="100.000" /></div>)}</LaciKas>
    </div>
  );
  return (
    <Adegan t={t} dari={22.5} sampai={28.85}>
      <MejaRendah y={1330} />
      {paruh(-1)}{paruh(1)}
      <Benda z={3} p={{ x: 340, y: 1120 - 200 * naik, s: 0.5 + 0.45 * naik, r: -3 * Math.sin(t * 2), o: t > 23.2 ? 1 : 0 }} w={340} h={211}><AmplopPolos w={340} atas="Pribadi" bawah="Rp2.000.000" ukuran={46} sorot /></Benda>
      <Benda z={4} p={{ x: 60, y: 550 }} w={430} h={250}><KartuAngka judul="Kas" angka={rp(angkaKe(t, 23.5, 0.7, 5000000, 3000000))} w={430} h={250} ukuran={64} ukuranJudul={48} /></Benda>
      <Benda z={4} p={{ x: 530, y: 550, s: 1 + 0.06 * Math.sin(maju01(t, 25.05, 0.5, lurus) * Math.PI) }} w={430} h={250}><KartuAngka judul="Laba" angka="Rp9.000.000" w={430} h={250} ukuran={64} ukuranJudul={48} /></Benda>
      <div style={{ position: "absolute", left: 650, top: 760, zIndex: 6 }}><CapDarat t={t} pada={25.15} ukuran={56} miring={-6}>Tetap</CapDarat></div>
      <Muncul t={t} d={23.75} x={125} y={770} w={300} h={84} z={5}><Plakat w={300} h={84} ukuran={42} merah>−Rp2.000.000</Plakat></Muncul>
    </Adegan>
  );
};

const AMBIL = [["5 Januari", 2000000], ["14 Januari", 1500000], ["22 Januari", 1000000]] as const;
/** Tiga amplop, satu total. */
const Total: React.FC<{ t: number }> = ({ t }) => (
  <Adegan t={t} dari={28.9} sampai={34.35}>
    {AMBIL.map(([tgl, n], i) => {
      const d = 29.25 + i * 0.38;
      const p = lintasan(t, [[d - 0.3, { x: 1150, y: 560 + i * 70, r: 20 }], [d + 0.15, { x: 70 + i * 290, y: 590 + (i % 2) * 40, r: [-5, 2, 6][i] }, 50]]);
      return <Benda key={tgl} z={2 + i} p={p} w={300} h={186}><AmplopPolos w={300} atas={tgl} bawah={rp(n)} ukuran={36} /></Benda>;
    })}
    <Muncul t={t} d={30.75} x={150} y={860} w={720} h={210} z={6}><KartuAngka judul="Diambil bulan ini" angka="Rp4.500.000" w={720} h={210} ukuran={100} ukuranJudul={46} sorot /></Muncul>
    <Pemilik t={t} p={{ x: 340, y: 1090, s: 1.2 }} raut={t < 32 ? "kaget" : "biasa"} lirikY={-0.9} miring={t > 32.9 ? 5 * Math.sin(t * 5) : 0} />
    <MejaRendah y={1420} />
  </Adegan>
);

/** Laci ditutup, keduanya lega. */
const Penutup: React.FC<{ t: number }> = ({ t }) => (
  <Adegan t={t} dari={34.4}>
    <SariPanggung t={t} p={{ x: 80, y: 740, s: 1.4 }} raut="senang" lirik={0.5} />
    <Pemilik t={t} p={{ x: 570, y: 740, s: 1.4 }} raut="senang" lirik={-0.5} />
    <MejaRendah y={1190} />
    <Benda z={3} p={{ x: 90, y: 1080, s: 0.72 }} w={620} h={320} asal="0 0"><LaciKas label="Uang toko">{[0, 1].map((i) => <div key={i} style={{ position: "absolute", left: 80 + i * 240, top: 50 }}><Uang nominal="100.000" /></div>)}</LaciKas></Benda>
    <Benda z={3} p={{ x: 590, y: 1090, r: 3 }} w={340} h={211}><AmplopPolos w={340} atas="Uang" bawah="pribadi" ukuran={46} sorot /></Benda>
  </Adegan>
);

const EFEK: EfekSuara[] = [
  ["kertas", 0.1, 0.34], ["kertas", 0.6, 0.3, 1.1], ["kertas", 1.1, 0.3, 1.2], ["kertas", 1.6, 0.3, 1.1], ["sedot", 2.45, 0.2], ["kertas", 3.8, 0.4], ["cap", 4.0, 0.26], ["bip", 6.5, 0.26], ["sedot", 7.9, 0.2], ["sedot", 8.75, 0.2], ["ketuk", 10.1, 0.26], ["salah", 10.6, 0.3], ["ketuk", 12.75, 0.3], ["ketuk", 13.8, 0.3, 0.9],
  ["sedot", 14.75, 0.22], ["ketuk", 17.2, 0.44], ["ketuk", 18.7, 0.24, 1.3], ["ketuk", 18.95, 0.22, 1.3], ["ketuk", 20.85, 0.42], ["ketuk", 21.65, 0.44], ["sedot", 22.5, 0.2], ["jatuh", 23.05, 0.5, 0.8], ["kertas", 23.4, 0.4], ["cap", 25.15, 0.5], ["sedot", 28.9, 0.2], ["kertas", 29.3, 0.34], ["kertas", 29.7, 0.34, 1.1], ["kertas", 30.05, 0.34, 1.2], ["cap", 30.8, 0.4], ["sedot", 34.4, 0.2], ["bip", 35.0, 0.2, 1.3],
];

export const UangTokoBelanjaPribadi: React.FC = () => (
  <RakitReels
    akhir={AKHIR} narasi="R71-uang-toko-belanja-pribadi" ajakan={36.98} mundur={37.0} efek={EFEK}
    getar={(t) => sentakan(t, 23.05, 9) + sentakan(t, 25.2, 6)}
    judul={[
      [-1, 2.35, ["Uang toko kepakai", "belanja pribadi?"], 104, "pribadi?"],
      [2.8, 6.15, ["Pemilik ambil", "2 juta dari laci"]],
      [6.32, 8.65, ["Bilangnya,", "nanti dicatat"]],
      [9.15, 11.45, ["Akhir bulan,", "kasnya kurang"]],
      [11.62, 14.6, ["Ini biaya toko", "atau bukan?"]],
      [15.1, 18.3, ["Di Kelolify, buka", "Ambil Pemilik"]],
      [18.47, 22.4, ["Isi nominalnya,", "pilih uangnya"]],
      [22.87, 24.25, ["Kasnya", "berkurang"]],
      [24.4, 28.8, ["Labanya tetap", "9 juta"]],
      [29.15, 31.75, ["Totalnya", "kelihatan"]],
      [31.9, 34.3, ["Bisa batasi", "sendiri"]],
      [34.7, AKHIR + 1, ["Anda ambil uang", "toko berapa?"]],
    ]}
  >
    {(t) => <><Hook t={t} /><Ambil t={t} /><Kurang t={t} /><Form t={t} /><Belah t={t} /><Total t={t} /><Penutup t={t} /></>}
  </RakitReels>
);
