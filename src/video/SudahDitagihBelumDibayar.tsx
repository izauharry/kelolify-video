/**
 * R89 · Sudah ditagih, belum dibayar juga? — naskah: `naskah/R89-sudah-ditagih-belum-dibayar.md`.
 * Satu jam `t` (detik) mengikuti kata di narasi jadi. Kejutannya: kalender disobek tiga lembar; di lembar terakhir tagihannya dicap
 * Batal, tali pengikat gamis lepas, dan gamisnya bisa dijual lagi.
 */
import { detik, gayaSemiPadat, warna } from "../brand";
import { durasiDenganOutro } from "../komponen";
import { Benda, Kalender, lintasan, maju01, taruh, TitikKlik } from "../komponen/analogi";
import { Gamis, MejaRendah, MERAH, Plakat, Sakelar } from "./reels/benda";
import { cepat, ChatBesar, type EfekSuara, halus, KepalaToko, SariPanggung, sentakan } from "./reels/bersama";
import { KartuHp, Muncul } from "./reels/kas";
import { BarisData, CapDarat, Lembar } from "./reels/kumpulan";
import { KetHp, Tali } from "./reels/neraca";
import { Adegan, BulatTanya, HpDi, RakitReels } from "./reels/panggung";

const AKHIR = 41.7;
export const DURASI_SUDAH_DITAGIH = durasiDenganOutro(detik(AKHIR));

const Tagihan: React.FC<{ w?: number; h?: number; nama?: string; status?: string; merah?: boolean; sorot?: boolean }> = ({ w = 420, h = 330, nama = "Rumah Sekar", status = "Belum dibayar", merah = true, sorot }) => (
  <Lembar judul="Tagihan" w={w} h={h} ukuran={54}>
    <div style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 44, color: warna.tinta, marginTop: 10, whiteSpace: "nowrap" }}>{nama}</div>
    <BarisData kiri="Gamis" kanan="3 pcs" ukuran={40} tinggi={70} />
    <div style={{ ...gayaSemiPadat, fontWeight: 800, fontSize: 44, marginTop: 14, color: merah ? MERAH : warna.tinta, whiteSpace: "nowrap" }}><span style={{ backgroundColor: sorot ? warna.stabilo : undefined }}>{status}</span></div>
  </Lembar>
);

const Jaring: React.FC<{ s?: number }> = ({ s = 200 }) => (
  <svg width={s} height={s} viewBox="0 0 200 200" style={{ display: "block" }} aria-hidden><g fill="none" stroke={warna.mailerTua} strokeWidth="4"><path d="M0 0 L190 20 M0 0 L160 110 M0 0 L100 165 M0 0 L20 190" />{[55, 105, 155].map((r) => <path key={r} d={`M${r} ${r * 0.11} Q${r * 0.86} ${r * 0.34} ${r * 0.84} ${r * 0.58} Q${r * 0.6} ${r * 0.62} ${r * 0.52} ${r * 0.86} Q${r * 0.3} ${r * 0.8} ${r * 0.11} ${r}`} />)}</g></svg>
);

const Hook: React.FC<{ t: number }> = ({ t }) => (
  <Adegan t={t} dari={-1} sampai={3}>
    <Benda z={2} p={{ x: 90, y: 590, r: 2.5 * Math.sin(t * 2.2) }} w={440} h={330} asal="50% 0"><Tagihan w={440} /><div style={{ position: "absolute", left: 0, top: 0 }}><Jaring s={190} /></div></Benda>
    <svg width="16" height="60" style={{ position: "absolute", left: 302, top: 536, zIndex: 3 }} aria-hidden><rect width="16" height="60" rx="8" fill={warna.stabilo} /></svg>
    <SariPanggung t={t} p={{ x: 570, y: 800, s: 1.35 }} raut="lelah" lirik={-0.9} lirikY={-0.3} />
    <MejaRendah y={1240} />
    <Muncul t={t} d={-1} x={810} y={650} z={4} r={8 * Math.sin(t * 4)}><BulatTanya s={120}>?</BulatTanya></Muncul>
  </Adegan>
);

const HARI = ["Senin", "Selasa", "Rabu", "Kamis"];
const Menunggu: React.FC<{ t: number }> = ({ t }) => {
  const u = Math.max(0, Math.min(2.999, ((t - 5.2) / 1.25) * 3));
  const i = Math.floor(u);
  const akhir = t > 6.45;
  return (
    <Adegan t={t} dari={3.05} sampai={9.35}>
      <Benda z={3} p={{ x: 70, y: 560, s: 1.75 * taruh(t, 3.45, 0.35) }} w={190} h={210} asal="0 0"><Kalender kepala="HARI" kini={{ hari: akhir ? "Kamis" : HARI[i] }} berikut={{ hari: akhir ? "Kamis" : HARI[i + 1] }} sobek={akhir || t < 5.2 ? 0 : u - i} /></Benda>
      <Benda z={3} p={lintasan(t, [[4.3, { x: 1150, y: 560, r: 16 }], [4.8, { x: 510, y: 560, r: 2 }]])} w={430} h={330}><Tagihan w={430} sorot={t > 7.5} status={t > 7.3 ? "Belum dibayar" : "Terkirim"} merah={t > 7.3} /></Benda>
      <SariPanggung t={t} p={{ x: 340, y: 960, s: 1.3 }} raut={t < 6.9 ? "biasa" : "kaget"} lirik={t < 6.5 ? -0.7 : 0.8} lirikY={-0.8} />
      <MejaRendah y={1390} />
    </Adegan>
  );
};

const TigaGamis: React.FC<{ t: number; y: number; lepas?: number; x?: number }> = ({ t, y, lepas = 0, x = 90 }) => (
  <>
    {(["navy", "dusty", "olive"] as const).map((k, i) => <Benda key={k} z={2} p={{ x: x + 20 + i * (150 + 40 * lepas), y: y - 14 * Math.sin(lepas * Math.PI), r: (1 - lepas) * (i - 1) * 3 + (lepas > 0 && lepas < 1 ? 5 * Math.sin(t * 20 + i) : 0) }} w={230} h={320} asal="50% 0"><Gamis w={230} warnaKain={k} /></Benda>)}
    {lepas < 0.99 ? <div style={{ position: "absolute", left: x, top: y + 160, zIndex: 3 }}><Tali w={570} lepas={lepas} /></div> : null}
  </>
);

const Tertahan: React.FC<{ t: number }> = ({ t }) => (
  <Adegan t={t} dari={9.4} sampai={15.7} keluar="atas">
    <Muncul t={t} d={9.95} x={60} y={550} w={690} z={5} asal="0 100%"><ChatBesar nama="Gamis Nia" pesan="Kak, gamisnya masih ada?" w={690} ukuran={50} /></Muncul>
    <div style={{ position: "absolute", inset: 0, transform: `translateX(${t > 11.9 && t < 12.5 ? 8 * Math.sin(t * 50) : 0}px)` }}><TigaGamis t={t} y={790} x={60} /></div>
    <SariPanggung t={t} p={{ x: 600, y: 980, s: 1.25 }} raut={t < 13.1 ? "kaget" : "lelah"} lirik={-0.8} lirikY={-0.2} miring={t > 14.4 ? 4 * Math.sin(t * 7) : 0} />
    <MejaRendah y={1400} />
    <Muncul t={t} d={11.9} x={170} y={1110} w={330} h={110} z={6} r={-4}><Plakat w={330} ukuran={56} merah>Tertahan</Plakat></Muncul>
    <Muncul t={t} d={13.2} x={640} y={780} w={320} h={110} z={6} r={5}><Plakat w={320} ukuran={54}>Batalkan?</Plakat></Muncul>
  </Adegan>
);

const LAMA = [1, 2, 3, 5, 7, 14];
const Setel: React.FC<{ t: number }> = ({ t }) => {
  const buka = t > 18.75;
  const pilih = t > 22.35;
  return (
    <Adegan t={t} dari={15.75} sampai={23.25} masuk="bawah">
      <HpDi x={205} y={505} s={0.93}>
        <KepalaToko judul={buka ? "Tempo Bayar Tagihan" : "Pengaturan Website"} />
        <div style={{ padding: "26px 32px", position: "relative" }}>
          {!buka ? <>
            <KartuHp judul="Batas Keep" /><KartuHp judul="Tempo Bayar Tagihan" aktif={t > 18.1} sorot={t > 18.1} /><KartuHp judul="Beli tanpa akun" />
            <div style={{ position: "absolute", left: 330, top: 240 }}><TitikKlik t={t} klik={18.6} /></div>
          </> : <>
            <KartuHp judul="Batalkan otomatis" tinggi={140} kanan={<Sakelar nyala={maju01(t, 19.7, 0.25, halus)} />} />
            <div style={{ position: "absolute", left: 480, top: 96 }}><TitikKlik t={t} klik={19.65} /></div>
            <div style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 40, color: warna.navy, margin: "22px 0 18px" }}>Lama tempo</div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 18 }}>{LAMA.map((n, i) => { const p = n === 3 && pilih; return <div key={n} style={{ ...gayaSemiPadat, fontWeight: 700, height: 116, borderRadius: 14, boxSizing: "border-box", border: `5px solid ${p ? warna.navy : "transparent"}`, backgroundColor: p ? warna.stabilo : warna.kertas, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 42, color: warna.tinta, opacity: maju01(t, 20.1 + i * 0.07, 0.2) }}>{n} hari</div>; })}</div>
            <div style={{ position: "absolute", left: 480, top: 320 }}><TitikKlik t={t} klik={22.3} /></div>
            <KetHp style={{ marginTop: 26, opacity: maju01(t, 20.7, 0.3) }}>Yang belum dibayar sama sekali</KetHp>
          </>}
        </div>
      </HpDi>
    </Adegan>
  );
};

const Batal: React.FC<{ t: number }> = ({ t }) => {
  const u = Math.max(0, Math.min(2.999, ((t - 23.6) / 1.2) * 3));
  const i = Math.floor(u);
  const habis = t > 24.8;
  return (
    <Adegan t={t} dari={23.3} sampai={30.25}>
      <Benda z={3} p={{ x: 70, y: 550, s: 1.5 }} w={190} h={210} asal="0 0"><Kalender kepala="HARI KE-" kini={{ hari: habis ? "Lewat" : String(i + 1) }} berikut={{ hari: habis || i === 2 ? "Lewat" : String(i + 2) }} sobek={habis ? 0 : u - i} /></Benda>
      <Benda z={3} p={lintasan(t, [[26.1, { x: 510, y: 550, r: 1 }], [26.55, { x: 1160, y: 620, r: 24 }]])} w={430} h={310}><Tagihan w={430} h={310} /></Benda>
      <div style={{ position: "absolute", left: 540, top: 660, zIndex: 5, opacity: 1 - maju01(t, 26.1, 0.25) }}><CapDarat t={t} pada={25.15} ukuran={100} warnaCap={MERAH}>Batal</CapDarat></div>
      <Muncul t={t} d={26.6} x={440} y={600} w={520} h={120} z={5}><Plakat w={520} h={120} ukuran={56}>Batas Keep aktif</Plakat></Muncul>
      <TigaGamis t={t} y={910} x={230} lepas={maju01(t, 28.3, 0.7, cepat)} />
      <MejaRendah y={1330} />
      <div style={{ position: "absolute", left: 250, top: 1230, zIndex: 6 }}><CapDarat t={t} pada={29.1} ukuran={70} miring={-4}>Bisa dijual lagi</CapDarat></div>
    </Adegan>
  );
};

const Sebagian: React.FC<{ t: number }> = ({ t }) => (
  <Adegan t={t} dari={30.3} sampai={35.9}>
    <Benda z={2} p={lintasan(t, [[30.3, { x: 60, y: 570, r: -2 }], [32.0, { x: 60, y: 570, r: -2 }], [32.6, { x: -520, y: 640, r: -24 }]])} w={430} h={330}><Tagihan w={430} /></Benda>
    <Benda z={3} p={{ x: 530, y: 570, r: 2, s: 1 + 0.04 * Math.sin(maju01(t, 31.1, 0.4) * Math.PI) }} w={430} h={330}><Tagihan w={430} nama="Gamis Nia" status="Dibayar sebagian" merah={false} sorot={t > 31.0} /></Benda>
    <div style={{ position: "absolute", left: 660, top: 870, zIndex: 5 }}><CapDarat t={t} pada={32.3} ukuran={72}>Tetap</CapDarat></div>
    <SariPanggung t={t} p={{ x: 200, y: 950, s: 1.35 }} raut={t < 33 ? "biasa" : "senang"} lirik={t < 33 ? 0.8 : 0} lirikY={-0.6} />
    <MejaRendah y={1390} />
    <Muncul t={t} d={34.9} x={600} y={1120} w={350} h={120} z={6} r={-4}><Plakat w={350} h={120} ukuran={54}>Tidak galak</Plakat></Muncul>
  </Adegan>
);

const Penutup: React.FC<{ t: number }> = ({ t }) => (
  <Adegan t={t} dari={35.95}>
    <SariPanggung t={t} p={{ x: 530, y: 700, s: 1.45 }} raut="senang" lirik={-0.8} lirikY={0.3} />
    <MejaRendah y={1180} />
    <Benda z={3} p={{ x: 90, y: 1000, r: 1.5 * Math.sin(t * 2), s: 1.75 }} w={190} h={210} asal="0 0"><Kalender kepala="HARI KE-" kini={{ hari: "?" }} /></Benda>
  </Adegan>
);

const EFEK: EfekSuara[] = [
  ["kertas", 0.2, 0.28], ["bip", 1.4, 0.22, 0.9], ["sedot", 3.05, 0.2], ["ketuk", 3.5, 0.28], ["sedot", 4.45, 0.3, 1.2], ["kertas", 5.25, 0.4, 1.1], ["kertas", 5.65, 0.4, 1.2], ["kertas", 6.05, 0.4, 1.3], ["salah", 7.4, 0.28], ["sedot", 9.4, 0.2], ["bip", 10.0, 0.34, 1.2], ["ketuk", 11.95, 0.36, 0.8], ["ketuk", 13.25, 0.3],
  ["sedot", 15.75, 0.22], ["ketuk", 18.6, 0.44], ["saklar", 19.7, 0.44], ["ketuk", 22.3, 0.46], ["sedot", 23.3, 0.2], ["kertas", 23.65, 0.46, 1.1], ["kertas", 24.05, 0.46, 1.2], ["kertas", 24.45, 0.46, 1.3], ["cap", 25.25, 0.56], ["sedot", 26.2, 0.28], ["saklar", 26.65, 0.36], ["jatuh", 28.55, 0.4], ["cap", 29.2, 0.44, 1.1], ["sedot", 30.3, 0.2], ["sedot", 32.1, 0.3, 1.1], ["cap", 32.4, 0.46], ["ketuk", 34.95, 0.3], ["sedot", 35.95, 0.2], ["bip", 36.9, 0.2, 1.3],
];

export const SudahDitagihBelumDibayar: React.FC = () => (
  <RakitReels
    akhir={AKHIR} narasi="R89-sudah-ditagih-belum-dibayar" ajakan={39.18} mundur={39.2} efek={EFEK}
    getar={(t) => sentakan(t, 25.25, 9) + sentakan(t, 29.2, 6)}
    judul={[
      [-1, 2.95, ["Sudah ditagih,", "belum dibayar juga?"], 104, "dibayar"],
      [3.43, 6.3, ["Senin", "kirim tagihan"]],
      [6.4, 9.3, ["Kamis, belum", "dibayar"]],
      [9.78, 13.0, ["Gamisnya", "masih tertahan"]],
      [13.1, 15.65, ["Dibatalkan?", "Tidak enak"]],
      [16.13, 20.4, ["Di Kelolify: Tempo", "Bayar Tagihan"]],
      [20.5, 23.2, ["Pilih batasnya,", "misalnya 3 hari"]],
      [23.68, 26.35, ["Lewat 3 hari,", "batal sendiri"]],
      [26.5, 30.2, ["Gamisnya bisa", "dijual lagi"]],
      [30.68, 33.5, ["Bayar sebagian,", "tidak ikut batal"]],
      [33.6, 35.85, ["Sari tidak", "perlu galak"]],
      [36.33, AKHIR + 1, ["Tagihan terlama,", "berapa hari?"]],
    ]}
  >
    {(t) => <><Hook t={t} /><Menunggu t={t} /><Tertahan t={t} /><Setel t={t} /><Batal t={t} /><Sebagian t={t} /><Penutup t={t} /></>}
  </RakitReels>
);
