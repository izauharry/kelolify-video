/**
 * R75 · Dipakai endorse, stoknya lupa dikurangi? — naskah: `naskah/R75-endorse-lupa-stok.md`.
 * Satu jam `t` (detik) mengikuti kata di narasi jadi. Kejutannya: kertas kecil di monitor lepas sendiri dan angka stok ikut turun sampai 0.
 */
import { detik, gayaBadan, gayaJudul, gayaSemiPadat, tintaPudar, warna } from "../brand";
import { durasiDenganOutro } from "../komponen";
import { Benda, Kalender, lintasan, maju01, taruh, TitikKlik } from "../komponen/analogi";
import { Gamis, KartuAngka, MejaRendah, MERAH, Plakat } from "./reels/benda";
import { ChatBesar, type EfekSuara, halus, KepalaToko, lurus, Pilihan, SariPanggung, sentakan, TombolHP } from "./reels/bersama";
import { Muncul } from "./reels/kas";
import { BarisData, Dus, Lembar } from "./reels/kumpulan";
import { LenganJangkau } from "./reels/alat";
import { Adegan, BulatTanya, HpDi, Isian, RakitReels } from "./reels/panggung";

const AKHIR = 37.55;
export const DURASI_ENDORSE = durasiDenganOutro(detik(AKHIR));

/** Rel rak dengan tiga gantungan; `isi(i)` = gamisnya masih ada. */
const RelRak: React.FC<{ x: number; y: number; w: number; t: number; isi: (i: number) => boolean }> = ({ x, y, w, t, isi }) => (
  <>
    <div style={{ position: "absolute", left: x, top: y, width: w, height: 18, borderRadius: 9, backgroundColor: "#B7BACA", boxShadow: "0 10px 14px -4px rgba(8,6,40,0.5)" }} />
    {[0, 1, 2].map((i) => <div key={i} style={{ position: "absolute", left: x + 10 + (i * (w - 20)) / 3, top: y - 16, transform: `rotate(${(isi(i) ? 1.5 : 5) * Math.sin(t * 2.4 + i)}deg)`, transformOrigin: "50% 0" }}><Gamis w={(w - 20) / 3} baju={isi(i)} /></div>)}
  </>
);

/** Monitor 660 × 500; layar putih berisi `children`. */
const Monitor: React.FC<{ children?: React.ReactNode }> = ({ children }) => (
  <div style={{ position: "relative", width: 660, height: 560 }}>
    <svg width="660" height="560" viewBox="0 0 660 560" style={{ position: "absolute", inset: 0, overflow: "visible" }} aria-hidden><path d="M270 430 H390 L410 540 H250 Z" fill="#8B8FA3" /><rect x="180" y="532" width="300" height="24" rx="10" fill="#B7BACA" /></svg>
    <div style={{ position: "absolute", left: 0, top: 0, width: 660, height: 440, boxSizing: "border-box", borderRadius: 20, border: `20px solid ${warna.tinta}`, backgroundColor: warna.mailer, overflow: "hidden" }}>{children}</div>
  </div>
);

const LayarStok: React.FC<{ stok: React.ReactNode; merah?: boolean }> = ({ stok, merah }) => (
  <>
    <div style={{ ...gayaJudul, height: 76, backgroundColor: warna.navy, color: warna.kertas, fontSize: 38, display: "flex", alignItems: "center", padding: "0 26px" }}>Stok toko</div>
    <div style={{ display: "flex", alignItems: "center", gap: 30, padding: "26px 34px" }}>
      <div style={{ width: 200, height: 250, borderRadius: 10, backgroundColor: warna.kertas, display: "flex", alignItems: "center", justifyContent: "center" }}><Gamis w={180} /></div>
      <div style={{ whiteSpace: "nowrap" }}><div style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 42, color: warna.tinta }}>Gamis Raya</div><div style={{ ...gayaJudul, fontSize: 130, lineHeight: 1.15, color: merah ? MERAH : warna.navy }}>{stok}</div></div>
    </div>
  </>
);

/** Kertas tempel kuning. */
const Tempel: React.FC<{ s?: number }> = ({ s = 210 }) => (
  <div style={{ width: s, height: s, backgroundColor: warna.stabilo, boxShadow: "0 16px 22px -10px rgba(8,6,40,0.75)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", color: warna.tinta }}>
    <div style={{ ...gayaJudul, fontSize: s * 0.2 }}>Endorse</div><div style={{ ...gayaJudul, fontSize: s * 0.27, marginTop: 8 }}>3 pcs</div>
  </div>
);

const Hook: React.FC<{ t: number }> = ({ t }) => (
  <Adegan t={t} dari={-1} sampai={2.85}>
    <Benda p={{ x: 70, y: 560 }} w={420} h={300} z={3}><KartuAngka judul="Stok toko" angka="3" w={420} h={300} ukuran={170} ukuranJudul={50} /></Benda>
    <Muncul t={t} d={1.35} x={420} y={520} z={5} r={8 * Math.sin(t * 5)}><BulatTanya s={130}>?</BulatTanya></Muncul>
    <SariPanggung t={t} p={{ x: 90, y: 880, s: 1.35 }} raut="kaget" lirik={0.9} lirikY={0} />
    <MejaRendah y={1320} />
    {[0, 1, 2].map((i) => { const u = maju01(t, -0.5 + i * 0.5, 1.2, lurus); return <Benda key={i} z={4} p={{ x: 380 + 330 * u, y: 980 - 200 * 4 * u * (1 - u) * 0.6 + 120 * u, r: 20 * u, s: 1 - 0.55 * u, o: u > 0.93 ? 0 : 1 }} w={270} h={306}><Gamis w={270} /></Benda>; })}
    <Benda z={5} p={{ x: 620 + 3 * Math.sin(t * 18), y: 1120 }} w={330} h={264}><Dus w={330} /><div style={{ position: "absolute", left: 24, right: 84, top: 150 }}><Plakat w={222} h={76} ukuran={44}>Endorse</Plakat></div></Benda>
  </Adegan>
);

const Catat: React.FC<{ t: number }> = ({ t }) => {
  const g = maju01(t, 5.2, 0.45, halus);
  const ulur = maju01(t, 7.2, 0.35, halus) - maju01(t, 7.95, 0.35, halus);
  const tmp = lintasan(t, [[6.0, { x: 300, y: 1220, r: 0, s: 0.9 }], [7.15, { x: 300, y: 1220, r: 0, s: 0.9 }], [7.55, { x: 700, y: 830, r: 6 }]]);
  return (
    <Adegan t={t} dari={2.9} sampai={8.8}>
      <div style={{ position: "absolute", inset: 0, transform: `translateX(${-1700 * g}px)` }}>
        <RelRak x={110} y={590} w={800} t={t} isi={(i) => t < 3.6 + i * 0.35} />
        <MejaRendah y={1380} />
        {[0, 1, 2].map((i) => { const d = 3.6 + i * 0.35; return t > d ? <Benda key={i} z={2} p={lintasan(t, [[d, { x: 120 + i * 260, y: 574 }], [d + 0.5, { x: 380, y: 1080, r: 20, s: 0.5 }, 60]])} w={260} h={295}><Gamis w={260} /></Benda> : null; })}
        <Benda z={3} p={{ x: 310, y: 1090 }} w={400} h={320}><Dus w={400} /><div style={{ position: "absolute", left: 50, top: 180 }}><Plakat w={240} h={84} ukuran={48}>Endorse</Plakat></div></Benda>
      </div>
      <div style={{ position: "absolute", inset: 0, transform: `translateX(${1700 * (1 - g)}px)` }}>
        <Benda z={2} p={{ x: 290, y: 560 }} w={660} h={560}><Monitor><LayarStok stok="3" /></Monitor></Benda>
        <div style={{ position: "absolute", left: -500, width: 2100, top: 1110, height: 900, backgroundColor: "#120E4A", zIndex: 1 }}><div style={{ height: 12, backgroundColor: warna.navyTerang }} /></div>
        <div style={{ position: "absolute", inset: 0, zIndex: 3 }}><SariPanggung t={t} p={{ x: 50, y: 900, s: 1.25 }} raut="biasa" lirik={t < 7.1 ? 0.5 : 0.8} lirikY={t < 7.1 ? 0.9 : -0.3} /></div>
        <div style={{ position: "absolute", left: -500, width: 2100, top: 1290, height: 900, backgroundColor: "#120E4A", zIndex: 4 }}><div style={{ height: 12, backgroundColor: warna.navyTerang }} /></div>
        <LenganJangkau z={6} dari={[330, 1290]} ke={[720, 960]} p={ulur} lengkung={40} />
        {t > 6.0 ? <Benda z={t > 7.2 ? 5 : 7} p={tmp} w={210} h={210}><Tempel /></Benda> : null}
      </div>
    </Adegan>
  );
};

const Kosong: React.FC<{ t: number }> = ({ t }) => (
  <Adegan t={t} dari={8.85} sampai={15.0} keluar="atas">
    <Muncul t={t} d={9.15} sampai={10.3} x={415} y={580} z={6} s={1.3}><Kalender kepala="HARI" kini={{ hari: "1" }} berikut={{ hari: "7" }} sobek={maju01(t, 9.5, 0.4)} /></Muncul>
    <Muncul t={t} d={10.5} x={90} y={545} w={840} h={130} z={6} asal="0 100%"><ChatBesar w={840} ukuran={54} pesan="Kak, pesan gamis ini 2, ya" /></Muncul>
    {t > 11.6 ? <Benda z={3} p={{ x: 75, y: 730, s: taruh(t, 11.65, 0.35) }} w={370} h={270}><KartuAngka judul="Di toko" angka="3" w={370} h={270} ukuran={150} ukuranJudul={52} /></Benda> : null}
    {t > 13.1 ? <div style={{ position: "absolute", inset: 0, transform: `translateX(${600 * (1 - maju01(t, 13.1, 0.35))}px)` }}><RelRak x={490} y={770} w={470} t={t} isi={() => false} /></div> : null}
    <Muncul t={t} d={14.1} x={540} y={940} w={370} h={200} z={4}><KartuAngka judul="Di rak" angka="0" w={370} h={200} ukuran={110} ukuranJudul={46} merah /></Muncul>
    <SariPanggung t={t} p={{ x: 130, y: 1030, s: 1.2 }} raut={t > 13.9 ? "kaget" : "biasa"} lirik={t > 13 ? 0.9 : 0} lirikY={-0.6} />
    <MejaRendah y={1410} />
  </Adegan>
);

const KEPERLUAN = [["Endorse", 20.35], ["Giveaway / hadiah", 21.0], ["Sampel", 21.75]] as const;
const Form: React.FC<{ t: number }> = ({ t }) => {
  const ada = t > 18.15;
  const laser = t > 17.3 && t < 18.15;
  return (
    <Adegan t={t} dari={15.05} sampai={22.7} masuk="bawah">
      <HpDi x={205} y={505} s={0.93}>
        <KepalaToko judul="Barang Keluar" />
        <div style={{ padding: "24px 32px", position: "relative" }}>
          {!ada ? (
            <div style={{ position: "relative", height: 400, borderRadius: 18, backgroundColor: warna.navyGelap, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <div style={{ width: 400, height: 210, borderRadius: 8, backgroundColor: warna.kertas, padding: "24px 26px", boxSizing: "border-box" }}>
                <div style={{ display: "flex", gap: 6, height: 110 }}>{[8, 4, 12, 5, 4, 10, 6, 4, 14, 5, 8, 4, 9, 6, 12, 4, 8, 5].map((w, i) => <div key={i} style={{ width: w, backgroundColor: warna.tinta }} />)}</div>
                <div style={{ ...gayaSemiPadat, fontSize: 36, color: warna.tinta, marginTop: 10 }}>GAMIS-RAYA-M</div>
              </div>
              {laser ? <div style={{ position: "absolute", left: 60, right: 60, top: 110 + 180 * Math.abs(Math.sin((t - 17.3) * 4)), height: 8, backgroundColor: "#E5483A", borderRadius: 4, boxShadow: "0 0 24px 6px rgba(229,72,58,0.7)" }} /> : null}
            </div>
          ) : (
            <div style={{ height: 190, borderRadius: 16, backgroundColor: warna.kertas, display: "flex", alignItems: "center", gap: 20, padding: "0 20px", transform: `scale(${taruh(t, 18.15, 0.3)})` }}>
              <Gamis w={130} /><div style={{ flex: 1, whiteSpace: "nowrap" }}><div style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 44, color: warna.tinta }}>Gamis Raya</div><div style={{ ...gayaBadan, fontSize: 34, color: tintaPudar(0.7) }}>Dusty, M</div></div><div style={{ ...gayaJudul, fontSize: 60, color: warna.navy }}>× 3</div>
            </div>
          )}
          {ada ? <div style={{ opacity: maju01(t, 18.75, 0.3) }}>
            <div style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 44, color: warna.navy, margin: "36px 0 18px" }}>Keperluan</div>
            {KEPERLUAN.map(([n, d], i) => { const pilih = i === 0 ? (t > d && t < 21.0) || t > 22.1 : t > d && t < (i === 1 ? 21.75 : 22.1); return <div key={n} style={{ marginBottom: 18, transform: `scale(${1 + 0.05 * Math.sin(maju01(t, d, 0.3, lurus) * Math.PI)})` }}><Pilihan w={568} dipilih={pilih ? 1 : 0}>{n}</Pilihan></div>; })}
            <TombolHP tinggi={116} style={{ marginTop: 26 }}>Proses</TombolHP>
            <div style={{ position: "absolute", left: 330, top: 680 }}><TitikKlik t={t} klik={22.45} /></div>
          </div> : <Isian style={{ marginTop: 30 }} label="Scan atau ketik SKU" aktif isi={<span style={{ color: tintaPudar(0.45) }}>SKU barang</span>} />}
        </div>
      </HpDi>
    </Adegan>
  );
};

/** Kertas tempel lepas, stok turun sendiri. */
const Lepas: React.FC<{ t: number }> = ({ t }) => {
  const stok = t < 23.5 ? 3 : t < 23.75 ? 2 : t < 24.0 ? 1 : 0;
  const j = Math.max(0, t - 23.3);
  return (
    <Adegan t={t} dari={22.75} sampai={27.65}>
      <MejaRendah y={1115} />
      <Benda z={2} p={{ x: 180, y: 570, s: 1.0 }} w={660} h={560}><Monitor><LayarStok stok={<span style={{ display: "inline-block", transform: `scale(${1 + 0.25 * Math.max(0, 1 - ((t - 23.25) % 0.25) * 6) * (t > 23.5 && t < 24.25 ? 1 : 0)})` }}>{stok}</span>} /></Monitor></Benda>
      {j < 1.6 ? <Benda z={5} p={{ x: 640 + 90 * Math.sin(j * 5) * Math.min(1, j * 2), y: 790 + 620 * j * j, r: 6 + 50 * Math.sin(j * 4) }} w={210} h={210}><Tempel /></Benda> : null}
      {t > 24.9 ? <Benda z={6} p={lintasan(t, [[24.9, { x: 1120, y: 1160, r: 10 }], [25.35, { x: 130, y: 1160, r: -1 }]])} w={760} h={290}><Lembar judul="Biaya Operasional" w={760} h={290} ukuran={60}><BarisData kiri="Endorse, 3 gamis" kanan={t > 26.2 ? "Rp330.000" : ""} ukuran={50} tinggi={130} sorot={t > 26.2} style={{ margin: "0 -24px", padding: "0 24px" }} /></Lembar></Benda> : null}
    </Adegan>
  );
};

const Tahu: React.FC<{ t: number }> = ({ t }) => (
  <Adegan t={t} dari={27.7} sampai={32.25}>
    {[0, 1, 2].map((i) => <Muncul key={i} t={t} d={28.5 + i * 0.25} x={95 + i * 285} y={560} w={270} h={430}><Gamis w={270} warnaKain="dusty" /><div style={{ marginTop: 10, marginLeft: 10 }}><Plakat w={250} h={80} ukuran={44}>Rp110.000</Plakat></div></Muncul>)}
    <Muncul t={t} d={30.15} x={190} y={990} w={640} h={210} z={5}><KartuAngka judul="Modal endorse kali ini" angka="Rp330.000" w={640} h={210} ukuran={104} ukuranJudul={44} sorot /></Muncul>
    <SariPanggung t={t} p={{ x: 370, y: 1190, s: 1.08 }} raut="senang" lirikY={-0.9} />
    <MejaRendah y={1480} />
  </Adegan>
);

const Penutup: React.FC<{ t: number }> = ({ t }) => (
  <Adegan t={t} dari={32.3}>
    <Benda p={{ x: 340, y: 640, s: 0.95 }} w={660} h={560} asal="0 0" z={1}><Monitor><LayarStok stok="0" /></Monitor></Benda>
    <div style={{ position: "absolute", inset: 0, zIndex: 2 }}><SariPanggung t={t} p={{ x: 60, y: 850, s: 1.3 }} raut="senang" lirik={0.4} lirikY={0.1} /></div>
    <div style={{ position: "absolute", left: -500, width: 2100, top: 1165, height: 900, backgroundColor: "#120E4A", zIndex: 3 }}><div style={{ height: 12, backgroundColor: warna.navyTerang }} /></div>
    <Benda z={4} p={{ x: 560, y: 1180, r: 2 }} w={330} h={264}><Dus w={330} /><div style={{ position: "absolute", left: 24, top: 150 }}><Plakat w={222} h={76} ukuran={44}>Endorse</Plakat></div></Benda>
  </Adegan>
);

const EFEK: EfekSuara[] = [
  ["kertas", 0.1, 0.34], ["jatuh", 0.65, 0.3], ["jatuh", 1.15, 0.3, 1.1], ["salah", 1.4, 0.26], ["sedot", 2.9, 0.2], ["kertas", 3.65, 0.34], ["jatuh", 4.1, 0.3], ["jatuh", 4.45, 0.3, 1.1], ["jatuh", 4.8, 0.3, 1.2], ["sedot", 5.2, 0.2], ["ketuk", 6.3, 0.2, 1.5], ["ketuk", 6.6, 0.2, 1.6], ["cap", 7.55, 0.4], ["sedot", 8.85, 0.2], ["kertas", 9.55, 0.4], ["bip", 10.55, 0.34], ["ketuk", 11.7, 0.3], ["sedot", 13.1, 0.24], ["salah", 14.15, 0.34],
  ["sedot", 15.05, 0.22], ["bip", 17.95, 0.4, 1.4], ["ketuk", 20.35, 0.36], ["ketuk", 21.0, 0.36, 1.1], ["ketuk", 21.75, 0.36, 1.2], ["ketuk", 22.45, 0.44], ["sedot", 22.75, 0.2], ["kertas", 23.3, 0.44], ["ketuk", 23.5, 0.34], ["ketuk", 23.75, 0.34, 0.9], ["cap", 24.0, 0.44], ["kertas", 25.0, 0.34], ["ketuk", 26.2, 0.34], ["sedot", 27.7, 0.2], ["ketuk", 28.55, 0.24, 1.2], ["ketuk", 28.8, 0.24, 1.3], ["ketuk", 29.05, 0.24, 1.4], ["cap", 30.2, 0.4], ["sedot", 32.3, 0.2],
];

export const EndorseLupaStok: React.FC = () => (
  <RakitReels
    akhir={AKHIR} narasi="R75-endorse-lupa-stok" ajakan={35.14} mundur={35.16} efek={EFEK}
    getar={(t) => sentakan(t, 24.0, 7)}
    judul={[
      [-1, 2.8, ["Dipakai endorse,", "stok lupa dikurangi?"], 104, "lupa"],
      [3.35, 5.4, ["Tiga gamis", "buat endorse"]],
      [5.53, 8.75, ["Cuma ditulis", "di kertas kecil"]],
      [9.1, 10.3, ["Seminggu", "kemudian"]],
      [10.46, 14.95, ["Ada yang pesan,", "barangnya habis"]],
      [15.4, 18.7, ["Di Kelolify, buka", "Barang Keluar"]],
      [18.87, 22.65, ["Pilih", "keperluannya"]],
      [23.06, 24.7, ["Stoknya langsung", "berkurang"]],
      [24.84, 27.6, ["Modalnya", "jadi biaya"]],
      [28.05, 32.2, ["Modal endorse", "ketahuan"]],
      [32.65, AKHIR + 1, ["Endorse terakhir,", "sudah tercatat?"]],
    ]}
  >
    {(t) => <><Hook t={t} /><Catat t={t} /><Kosong t={t} /><Form t={t} /><Lepas t={t} /><Tahu t={t} /><Penutup t={t} /></>}
  </RakitReels>
);
