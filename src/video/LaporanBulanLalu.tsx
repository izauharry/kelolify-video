/**
 * R76 · Laporan bulan lalu, kok berubah? — naskah: `naskah/R76-laporan-bulan-lalu.md`.
 * Satu jam `t` (detik) mengikuti kata di narasi jadi. Kejutannya: kertas retur memantul dari buku Desember yang terkunci dan mendarat di Januari.
 */
import { detik, gayaJudul, gayaSemiPadat, warna } from "../brand";
import { durasiDenganOutro } from "../komponen";
import { Benda, Kalender, lintasan, maju01, taruh } from "../komponen/analogi";
import { MejaRendah, MERAH, Plakat } from "./reels/benda";
import { type EfekSuara, halus, lurus, rp, SariPanggung, sentakan } from "./reels/bersama";
import { angkaKe, Muncul, Pemilik } from "./reels/kas";
import { BarisData, CapDarat, Lembar } from "./reels/kumpulan";
import { Adegan, BulatTanya, Debu, RakitReels } from "./reels/panggung";

const AKHIR = 36.75;
export const DURASI_LAPORAN_LALU = durasiDenganOutro(detik(AKHIR));

/** Lembar laporan Desember, 560 × 420. */
const Laporan: React.FC<{ laba: number; merah?: boolean; w?: number }> = ({ laba, merah, w = 560 }) => (
  <Lembar judul="Laporan Desember" w={w} h={w * 0.72} ukuran={w * 0.098}>
    <div style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: w * 0.08, color: warna.tinta, marginTop: w * 0.05 }}>Laba</div>
    <div style={{ ...gayaJudul, fontSize: w * 0.134, lineHeight: 1.2, whiteSpace: "nowrap", color: merah ? MERAH : warna.navy, fontVariantNumeric: "tabular-nums" }}>{rp(laba)}</div>
    <div style={{ height: 14, width: "80%", borderRadius: 7, backgroundColor: warna.mailerTua, marginTop: w * 0.05 }} /><div style={{ height: 14, width: "56%", borderRadius: 7, backgroundColor: warna.mailerTua, marginTop: 16 }} />
  </Lembar>
);

const Retur: React.FC = () => <div style={{ borderLeft: `16px solid ${MERAH}`, borderRadius: 6 }}><Lembar judul="Retur" w={320} h={170} ukuran={46}><div style={{ ...gayaJudul, fontSize: 43, color: MERAH, whiteSpace: "nowrap" }}>−Rp500.000</div></Lembar></div>;

/** Gembok 130 × 170; `p` 0..1 = lengkungnya menutup. */
const Gembok: React.FC<{ p: number; w?: number }> = ({ p, w = 130 }) => (
  <svg width={w} height={w * 1.3} viewBox="0 0 130 170" style={{ display: "block", overflow: "visible" }} aria-hidden>
    <path d="M30 80 V52 a35 35 0 0 1 70 0 V80" fill="none" stroke="#8B8FA3" strokeWidth="17" transform={`translate(0 ${-24 * (1 - p)})`} /><rect x="6" y="76" width="118" height="92" rx="14" fill={warna.stabilo} /><path d="M92 76 h18 a14 14 0 0 1 14 14 v64 a14 14 0 0 1 -14 14 h-18 Z" fill="#E0C800" /><circle cx="65" cy="114" r="12" fill={warna.tinta} /><rect x="60" y="118" width="10" height="28" rx="4" fill={warna.tinta} />
  </svg>
);

/** Buku bulan 400 × 480; `tutup` 0..1 = sampul menutup dari kiri. */
const Buku: React.FC<{ nama: string; tutup: number; warnaSampul?: string; children?: React.ReactNode }> = ({ nama, tutup, warnaSampul = warna.navyTerang, children }) => {
  const sudut = -165 * (1 - tutup);
  const depan = sudut > -90;
  return (
    <div style={{ position: "relative", width: 400, height: 480 }}>
      <div style={{ position: "absolute", inset: 0, borderRadius: "6px 14px 14px 6px", backgroundColor: warnaSampul, boxShadow: "0 34px 50px -20px rgba(8,6,40,0.9)" }} />
      <div style={{ position: "absolute", left: 10, top: 12, right: 14, bottom: 12, borderRadius: 6, backgroundColor: warna.kertas, padding: "26px 26px", boxSizing: "border-box" }}>{children}</div>
      <div style={{ position: "absolute", inset: 0, borderRadius: "6px 14px 14px 6px", transform: `perspective(1800px) rotateY(${sudut}deg)`, transformOrigin: "0 50%", backgroundColor: depan ? warnaSampul : warna.mailer, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "flex-start" }}>
        <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: 34, backgroundColor: "rgba(8,6,40,0.22)", borderRadius: "6px 0 0 6px" }} />
        {depan ? <div style={{ ...gayaJudul, marginTop: 64, fontSize: 56, padding: "12px 24px 18px", borderRadius: 8, backgroundColor: warna.kertas, color: warna.navy, whiteSpace: "nowrap" }}>{nama}</div> : null}
      </div>
    </div>
  );
};

const Hook: React.FC<{ t: number }> = ({ t }) => {
  const laba = t < 0.7 ? 18000000 : angkaKe(t, 0.7, 1.0, 18000000, 17500000);
  return (
    <Adegan t={t} dari={-1} sampai={2.75}>
      <SariPanggung t={t} p={{ x: 340, y: 1000, s: 1.35 }} raut="kaget" lirik={0.4 * Math.sin(t * 4)} lirikY={-0.9} />
      <MejaRendah y={1420} />
      <Benda p={{ x: 180, y: 555, r: -2 + (t > 0.7 && t < 1.8 ? 1.6 * Math.sin(t * 42) : 0) }} w={660} h={475} z={3}><Laporan laba={laba} merah={laba < 18000000} w={660} /></Benda>
      <Muncul t={t} d={1.75} x={760} y={520} z={5} r={9 * Math.sin(t * 5)}><BulatTanya s={150}>?</BulatTanya></Muncul>
    </Adegan>
  );
};

/** Sari menyerahkan laporan ke pemilik. */
const Serah: React.FC<{ t: number }> = ({ t }) => (
  <Adegan t={t} dari={2.8} sampai={7.55}>
    <SariPanggung t={t} p={{ x: 50, y: 900, s: 1.3 }} raut="senang" lirik={0.9} />
    <Pemilik t={t} p={{ x: 620, y: 900, s: 1.3 }} raut={t > 5.3 ? "senang" : "biasa"} lirik={-0.8} lirikY={t > 5.3 ? -0.4 : 0} />
    <MejaRendah y={1310} />
    <Benda z={3} p={lintasan(t, [[3.1, { x: -80, y: 1000, r: -8, s: 0.6 }], [3.7, { x: -30, y: 1060, r: -4, s: 0.66 }], [4.4, { x: -30, y: 1060, r: -4, s: 0.66 }], [5.2, { x: 480, y: 1060, r: 4, s: 0.66 }, 50]])} w={560} h={403}><Laporan laba={18000000} /></Benda>
    <Muncul t={t} d={6.2} x={185} y={590} w={650} h={130} z={4}><Plakat w={650} h={130} ukuran={72} sorot>Laba 18 juta</Plakat></Muncul>
  </Adegan>
);

const Turun: React.FC<{ t: number }> = ({ t }) => {
  const laba = angkaKe(t, 9.4, 0.8, 18000000, 17500000);
  return (
    <Adegan t={t} dari={7.6} sampai={14.05} keluar="atas">
      <Muncul t={t} d={7.95} x={75} y={570} z={4}><Kalender kepala="MINGGU" kini={{ hari: "1" }} berikut={{ hari: "2" }} sobek={maju01(t, 8.35, 0.4)} /></Muncul>
      <Pemilik t={t} p={{ x: 640, y: 1000, s: 1.2 }} raut={t > 9.6 ? "kaget" : "biasa"} lirik={-0.7} lirikY={-0.6} />
      <SariPanggung t={t} p={{ x: 70, y: 1000, s: 1.2 }} raut={t > 11.9 ? "kaget" : t > 9.9 ? "lelah" : "biasa"} lirik={0.6} lirikY={-0.6} />
      <MejaRendah y={1400} />
      {t > 11.5 ? <Benda z={5} p={lintasan(t, [[11.9, { x: 1110, y: 840, r: 14 }], [12.45, { x: 335, y: 1030, r: -3, s: 0.85 }, 30]])} w={336} h={170}><Retur /></Benda> : null}
      <Benda z={3} p={{ x: 310, y: 550, r: 1 + (t > 9.4 && t < 10.3 ? 1.3 * Math.sin(t * 42) : 0) }} w={600} h={432}><Laporan laba={laba} merah={laba < 18000000} w={600} /></Benda>
    </Adegan>
  );
};

/** Buku Desember ditutup dan digembok di tanggal 1. */
const Kunci: React.FC<{ t: number }> = ({ t }) => {
  const tutup = maju01(t, 15.6, 0.7, halus);
  return (
    <Adegan t={t} dari={14.1} sampai={20.1} masuk="bawah">
      <MejaRendah y={1330} />
      <Benda z={2} p={{ x: 130 + 130 * (1 - tutup), y: 830 }} w={400} h={480} asal="50% 100%">
        <Buku nama="Desember" tutup={tutup}><div style={{ ...gayaJudul, fontSize: 46, color: warna.navy }}>Desember</div><BarisData garis={false} kiri="Laba" kanan="18 juta" ukuran={46} tinggi={100} />{[0, 1, 2, 3].map((i) => <div key={i} style={{ height: 15, width: `${[90, 70, 84, 54][i]}%`, borderRadius: 8, backgroundColor: warna.mailerTua, marginTop: 24 }} />)}</Buku>
      </Benda>
      <Muncul t={t} d={16.35} x={665} y={720} z={3} s={1.25}><Kalender kepala="TANGGAL" kini={{ hari: "31" }} berikut={{ hari: "1", keterangan: "Januari" }} sobek={maju01(t, 16.75, 0.45)} /></Muncul>
      <Benda z={4} p={lintasan(t, [[17.9, { x: 1300, y: 900, r: 30 }], [18.45, { x: 255, y: 1040, r: 0 }, 120]])} w={160} h={208}><Gembok w={160} p={taruh(t, 18.55, 0.25)} /></Benda>
      <Muncul t={t} d={19.0} x={600} y={1090} w={340} h={110} z={4}><Plakat w={340} h={110} ukuran={56} sorot>Terkunci</Plakat></Muncul>
    </Adegan>
  );
};

/** Retur memantul ke Januari. */
const Pantul: React.FC<{ t: number }> = ({ t }) => {
  const KENA = 22.05;
  const p = lintasan(t, [[20.75, { x: 1160, y: 640, r: 14 }], [21.45, { x: 560, y: 590, r: 4 }], [KENA, { x: 110, y: 880, r: -14 }, 20], [22.5, { x: 330, y: 590, r: 30 }, 60], [24.2, { x: 420 + 20 * Math.sin(t * 3), y: 570, r: -4 }], [24.85, { x: 585, y: 1010, r: 2, s: 0.95 }, 80]]);
  return (
    <Adegan t={t} dari={20.15} sampai={26.9}>
      <MejaRendah y={1340} />
      <Benda z={2} p={{ x: 75, y: 850, r: sentakan(t, KENA, 3) }} w={400} h={480} asal="50% 100%"><Buku nama="Desember" tutup={1} /><div style={{ position: "absolute", left: 130, top: 215 }}><Gembok w={145} p={1} /></div></Benda>
      <Benda z={2} p={{ x: 555, y: 850 }} w={400} h={480}><div style={{ width: 400, height: 480, borderRadius: 12, backgroundColor: "#33723F", padding: 12, boxSizing: "border-box", boxShadow: "0 34px 50px -20px rgba(8,6,40,0.9)" }}><div style={{ width: 376, height: 456, borderRadius: 6, backgroundColor: warna.kertas, padding: "24px 24px", boxSizing: "border-box" }}><div style={{ ...gayaJudul, fontSize: 54, color: "#33723F" }}>Januari</div></div></div></Benda>
      <Debu x={270} y={960} u={maju01(t, KENA, 0.5, lurus)} besar={1.6} />
      <Benda z={5} p={p} w={336} h={170}><Retur /></Benda>
      <Muncul t={t} d={22.95} x={75} y={1370} w={400} h={96} z={6}><Plakat w={400} h={96} ukuran={48} sorot>Tetap 18 juta</Plakat></Muncul>
      <div style={{ position: "absolute", left: 620, top: 1215, zIndex: 7 }}><CapDarat t={t} pada={26.0} ukuran={60} miring={-5}>Koreksi</CapDarat></div>
    </Adegan>
  );
};

/** Rincian koreksi per tagihan. */
const Rincian: React.FC<{ t: number }> = ({ t }) => {
  const buka = maju01(t, 28.35, 0.5, halus);
  return (
    <Adegan t={t} dari={26.95} sampai={30.7}>
      <Benda z={3} p={{ x: 110, y: 555 }} w={800} h={500}>
        <div style={{ height: 170 + 340 * buka, overflow: "hidden", boxShadow: "0 28px 60px -24px rgba(8,6,40,0.8)", borderRadius: 6 }}>
          <Lembar judul="Koreksi bulan lalu" w={800} h={520} ukuran={58}>
            <BarisData kiri="Retur Desember" kanan={<span style={{ color: MERAH }}>−Rp500.000</span>} ukuran={50} tinggi={92} sorot={t > 27.5 && buka < 0.5} style={{ margin: "0 -24px", padding: "0 24px" }} />
            {([["Tagihan Butik Aisyah", "−Rp300.000"], ["Tagihan Gamis Nia", "−Rp200.000"]] as const).map(([n, a], i) => <div key={n} style={{ opacity: maju01(t, 28.7 + i * 0.35, 0.3) }}><BarisData kiri={n} kanan={a} ukuran={46} tinggi={118} style={{ margin: "0 -24px", padding: "0 24px 0 56px" }} sorot={t > 29.3 + i * 0.35} /></div>)}
          </Lembar>
        </div>
      </Benda>
      <SariPanggung t={t} p={{ x: 345, y: 1060, s: 1.2 }} raut="senang" lirik={0.2} lirikY={-0.9} />
      <MejaRendah y={1420} />
    </Adegan>
  );
};

const Penutup: React.FC<{ t: number }> = ({ t }) => (
  <Adegan t={t} dari={30.75}>
    <SariPanggung t={t} p={{ x: 70, y: 860, s: 1.35 }} raut="senang" lirik={0.6} />
    <MejaRendah y={1290} />
    <Benda z={3} p={{ x: 530, y: 810, r: 2 }} w={400} h={480} asal="50% 100%"><Buku nama="Desember" tutup={1} /><div style={{ position: "absolute", left: 130, top: 215 }}><Gembok w={145} p={1} /></div></Benda>
  </Adegan>
);

const EFEK: EfekSuara[] = [
  ["kertas", 0.1, 0.34], ["ketuk", 0.8, 0.26, 1.4], ["ketuk", 1.1, 0.26, 1.2], ["ketuk", 1.4, 0.26, 1.0], ["salah", 1.75, 0.3], ["sedot", 2.8, 0.2], ["kertas", 4.5, 0.4], ["cap", 6.25, 0.4], ["sedot", 7.6, 0.2], ["kertas", 8.4, 0.4], ["ketuk", 9.5, 0.26, 1.2], ["ketuk", 9.8, 0.26, 1.0], ["salah", 10.2, 0.3], ["kertas", 12.1, 0.4],
  ["sedot", 14.1, 0.22], ["jatuh", 16.15, 0.4], ["kertas", 16.85, 0.4], ["saklar", 18.6, 0.6, 0.8], ["cap", 19.05, 0.34], ["sedot", 20.15, 0.2], ["kertas", 21.6, 0.34], ["jatuh", 22.05, 0.6, 0.8], ["sedot", 22.15, 0.3, 1.4], ["kertas", 24.5, 0.36], ["jatuh", 24.85, 0.34, 1.2], ["cap", 26.0, 0.5], ["sedot", 26.95, 0.2], ["kertas", 28.4, 0.4], ["ketuk", 29.3, 0.28], ["ketuk", 29.65, 0.28, 1.1], ["sedot", 30.75, 0.2],
];

export const LaporanBulanLalu: React.FC = () => (
  <RakitReels
    akhir={AKHIR} narasi="R76-laporan-bulan-lalu" ajakan={34.34} mundur={34.36} efek={EFEK}
    getar={(t) => sentakan(t, 16.25, 5) + sentakan(t, 22.05, 9) + sentakan(t, 26.05, 5)}
    judul={[
      [-1, 2.7, ["Laporan bulan lalu,", "kok berubah?"], 104, "berubah?"],
      [3.1, 6.05, ["Sudah dilaporkan", "ke pemilik"]],
      [6.15, 7.5, ["Laba Desember", "18 juta"]],
      [8.0, 10.85, ["Dicek lagi,", "jadi 17,5 juta"]],
      [10.98, 14.0, ["Returnya baru", "dimasukkan"]],
      [14.5, 16.35, ["Di Kelolify ada", "Tutup Buku"]],
      [16.47, 20.05, ["Tiap tanggal 1,", "angkanya dikunci"]],
      [20.5, 22.45, ["Kalau ada", "yang menyusul"]],
      [22.6, 24.1, ["Desember tetap", "18 juta"]],
      [24.2, 26.85, ["Selisihnya", "masuk Januari"]],
      [27.27, 30.65, ["Rincian koreksi", "bisa dibuka"]],
      [31.1, AKHIR + 1, ["Laporan Anda,", "masih bisa berubah?"]],
    ]}
  >
    {(t) => <><Hook t={t} /><Serah t={t} /><Turun t={t} /><Kunci t={t} /><Pantul t={t} /><Rincian t={t} /><Penutup t={t} /></>}
  </RakitReels>
);
