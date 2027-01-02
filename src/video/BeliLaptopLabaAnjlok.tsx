/**
 * R80 · Beli laptop, labanya langsung anjlok? — naskah: `naskah/R80-beli-laptop-laba-anjlok.md`.
 * Satu jam `t` (detik) mengikuti kata di narasi jadi. Kejutannya: laptop terpotong jadi 24 keping, satu keping untuk tiap bulan.
 */
import { detik, gayaJudul, gayaSemiPadat, warna } from "../brand";
import { durasiDenganOutro } from "../komponen";
import { Benda, lintasan, maju01, TitikKlik } from "../komponen/analogi";
import { KartuAngka, MejaRendah, Plakat } from "./reels/benda";
import { ChatBesar, type EfekSuara, halus, KepalaToko, lurus, rp, SariPanggung, sentakan, TombolHP } from "./reels/bersama";
import { angkaKe, Laptop, Muncul, Pemilik } from "./reels/kas";
import { CapDarat, Dus, LabelGantung } from "./reels/kumpulan";
import { Adegan, HpDi, Isian, ketik, RakitReels } from "./reels/panggung";

const AKHIR = 38.95;
export const DURASI_BELI_LAPTOP = durasiDenganOutro(detik(AKHIR));

const LayarLaptop: React.FC = () => <div style={{ width: "100%", height: "100%", backgroundColor: warna.navyTerang, display: "flex", alignItems: "center", justifyContent: "center", ...gayaJudul, fontSize: 74, color: warna.kertas }}>Toko Sari</div>;

/** Batang laba per bulan. */
const Batang: React.FC<{ tinggi: number[]; y: number }> = ({ tinggi, y }) => <>{tinggi.map((h, i) => <div key={i} style={{ position: "absolute", left: 70 + i * 156, top: y - h, width: 124, height: h, borderRadius: "12px 12px 0 0", backgroundColor: i === 4 ? (h < 200 ? "#D4503E" : warna.stabilo) : warna.navyTerang }} />)}</>;

const Hook: React.FC<{ t: number }> = ({ t }) => {
  const KENA = 0.75;
  const p = lintasan(t, [[-0.6, { x: 500, y: 560, r: -6, s: 0.56 }], [0.35, { x: 450, y: 575, r: -4, s: 0.56 }], [KENA, { x: 446, y: 1003, r: 7, s: 0.56 }]]);
  const h = t < KENA - 0.12 ? 430 : 430 - 320 * maju01(t, KENA - 0.12, 0.14, lurus);
  return (
    <Adegan t={t} dari={-1} sampai={2.95}>
      <Batang y={1330} tinggi={[300, 340, 370, 400, h]} />
      <MejaRendah y={1330} />
      <Benda z={3} p={p} w={620} h={420} asal="50% 50%"><Laptop><LayarLaptop /></Laptop></Benda>
      <Muncul t={t} d={1.1} x={90} y={640} w={440} h={120} z={5} r={-4}><Plakat w={440} h={120} ukuran={60} merah>Laba anjlok?</Plakat></Muncul>
      <div style={{ ...gayaSemiPadat, fontWeight: 700, position: "absolute", left: 60, width: 900, top: 1390, textAlign: "center", fontSize: 50, color: warna.kertas }}>Laba per bulan</div>
    </Adegan>
  );
};

const Beli: React.FC<{ t: number }> = ({ t }) => {
  const turun = maju01(t, 8.5, 0.7, halus);
  return (
    <Adegan t={t} dari={3.0} sampai={9.8}>
      <div style={{ position: "absolute", inset: 0, transform: `translateX(${-1300 * maju01(t, 5.65, 0.45, halus)}px)` }}>
        <Benda p={lintasan(t, [[3.6, { x: 1100, y: 640 }], [4.2, { x: 200, y: 640 }]])} w={620} h={420}><Laptop><LayarLaptop /></Laptop></Benda>
        <Muncul t={t} d={4.95} x={350} y={930} w={360} h={130} z={4} s={1.25} asal="50% 0"><LabelGantung isi="6 juta" w={360} ukuran={74} sorot /></Muncul>
        <SariPanggung t={t} p={{ x: 360, y: 1130, s: 1.1 }} raut="senang" lirikY={-0.9} /><MejaRendah y={1460} />
      </div>
      <div style={{ position: "absolute", inset: 0, transform: `translateX(${1700 * (1 - maju01(t, 5.65, 0.45, halus))}px)` }}>
        <Benda z={3} p={{ x: 130, y: 555 }} w={760} h={250}><KartuAngka judul="Laba di catatan" angka={rp(angkaKe(t, 8.5, 0.8, 8000000, 2000000))} w={760} h={250} ukuran={108} ukuranJudul={50} merah={turun > 0.5} /></Benda>
        <SariPanggung t={t} p={{ x: 560, y: 980, s: 1.25 }} raut={turun > 0.3 ? "kaget" : "biasa"} lirik={-0.4} lirikY={-0.8} />
        <MejaRendah y={1375} />
        <Benda z={4} p={{ x: 70, y: 1050 - 0, s: 0.78 }} w={620} h={420} asal="0 0"><Laptop><LayarLaptop /></Laptop></Benda>
      </div>
    </Adegan>
  );
};

/** Jualannya tetap tinggi. */
const Jualan: React.FC<{ t: number }> = ({ t }) => (
  <Adegan t={t} dari={9.85} sampai={15.1} keluar="atas">
    <Muncul t={t} d={11.65} sampai={12.75} x={300} y={600} w={560} h={130} z={6} asal="40% 100%"><ChatBesar w={560} ukuran={60} pesan="Jualannya turun?" /></Muncul>
    <Pemilik t={t} p={t < 12.8 ? { x: 340, y: 800, s: 1.45 } : { x: 340 + 250 * maju01(t, 12.8, 0.5, halus), y: 800 + 180 * maju01(t, 12.8, 0.5, halus), s: 1.45 - 0.3 * maju01(t, 12.8, 0.5, halus) }} raut="kaget" lirik={t > 13 ? -0.9 : 0.4} lirikY={t > 13 ? 0 : 0.5} />
    <MejaRendah y={1270 + 90 * maju01(t, 12.8, 0.5, halus)} />
    {t > 12.8 ? [0, 1, 2].map((k) => (
      <div key={k}>{Array.from({ length: 4 }, (_, i) => { const d = 12.95 + k * 0.16 + i * 0.07; return <Benda key={i} z={3} p={lintasan(t, [[d, { x: -250, y: 1000 }], [d + 0.3, { x: 70 + k * 180, y: 1220 - i * 134 }, 30]])} w={166} h={133}><Dus w={166} /></Benda>; })}</div>
    )) : null}
    <Muncul t={t} d={13.9} x={90} y={1385} w={520} h={100} z={6}><Plakat w={520} h={100} ukuran={50} sorot>Tetap seperti biasa</Plakat></Muncul>
    {t > 13 ? ["Nov", "Des", "Jan"].map((b, k) => <Muncul key={b} t={t} d={13.4 + k * 0.12} x={70 + k * 180} y={725} w={166} h={74} z={6}><Plakat w={166} h={74} ukuran={42}>{b}</Plakat></Muncul>) : null}
  </Adegan>
);

const Form: React.FC<{ t: number }> = ({ t }) => (
  <Adegan t={t} dari={15.15} sampai={21.65} masuk="bawah">
    <HpDi x={205} y={505} s={0.93}>
      <KepalaToko judul="Aset Tetap" />
      <div style={{ padding: "28px 32px", position: "relative" }}>
        <Isian label="Nama Aset" aktif={t > 16.4 && t < 17.9} isi={ketik(t, 16.6, 0.5, "Laptop toko")} />
        <Isian style={{ marginTop: 28 }} label="Harga" aktif={t > 18.2 && t < 19.4} isi={ketik(t, 18.55, 0.5, "Rp6.000.000")} />
        <Isian style={{ marginTop: 28 }} label="Masa (bln)" aktif={t > 19.5} isi={<span style={{ backgroundColor: t > 20.6 ? warna.stabilo : undefined, padding: "0 10px", borderRadius: 8 }}>{ketik(t, 20.3, 0.3, "24")}</span>} />
        <TombolHP tinggi={116} style={{ marginTop: 40 }}>Simpan</TombolHP>
        <div style={{ position: "absolute", left: 420, top: 325 }}><TitikKlik t={t} klik={18.3} /></div>
        <div style={{ position: "absolute", left: 420, top: 515 }}><TitikKlik t={t} klik={19.6} /></div>
        <div style={{ position: "absolute", left: 330, top: 665 }}><TitikKlik t={t} klik={21.3} /></div>
      </div>
    </HpDi>
  </Adegan>
);

/** Laptop jadi 24 keping. */
const Keping: React.FC<{ t: number }> = ({ t }) => {
  const u = maju01(t, 22.55, 0.55, halus);
  const ambil = maju01(t, 24.5, 0.6, halus);
  const KW = 620 / 6;
  const KH = 420 / 4;
  return (
    <Adegan t={t} dari={21.7} sampai={26.95}>
      {Array.from({ length: 24 }, (_, i) => {
        const kol = i % 6;
        const brs = Math.floor(i / 6);
        const satu = i === 0;
        const x = 200 + kol * KW + (kol - 2.5) * 40 * u + (satu ? ambil * 250 : 0);
        const y = 600 + brs * KH + (brs - 1) * 44 * u + (satu ? ambil * 560 : 0);
        return (
          <div key={i} style={{ position: "absolute", left: x, top: y, width: KW + 0.6, height: KH + 0.6, overflow: "hidden", borderRadius: 10 * u, zIndex: satu ? 5 : 2, opacity: satu ? 1 : 1 - 0.55 * ambil, transform: `rotate(${u * (((i * 37) % 7) - 3) * (satu ? 1 - ambil : 1)}deg) scale(${1 + (satu ? 0.9 * ambil : 0)})`, backgroundColor: u > 0.02 ? warna.kertas : undefined }}>
            <div style={{ position: "absolute", left: -kol * KW, top: -brs * KH }}><Laptop><LayarLaptop /></Laptop></div>
            {u > 0.6 ? <div style={{ ...gayaJudul, position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 46, color: satu && ambil > 0 ? warna.tinta : warna.kertas, backgroundColor: satu && ambil > 0 ? warna.stabilo : "rgba(39,34,143,0.72)", opacity: (u - 0.6) * 2.5 }}>{i + 1}</div> : null}
          </div>
        );
      })}
      <Muncul t={t} d={24.9} x={140} y={1330} w={740} h={130} z={6}><Plakat w={740} h={130} ukuran={70} sorot>Rp250.000 sebulan</Plakat></Muncul>
      <Muncul t={t} d={23.15} sampai={24.4} x={310} y={1230} w={400} h={110} z={6}><Plakat w={400} h={110} ukuran={60}>24 bulan</Plakat></Muncul>
    </Adegan>
  );
};

/** Rekening turun, laba aman. */
const Dua: React.FC<{ t: number }> = ({ t }) => (
  <Adegan t={t} dari={27.0} sampai={32.85}>
    <Benda z={3} p={lintasan(t, [[27.1, { x: -860, y: 560 }], [27.6, { x: 90, y: 560 }]])} w={840} h={240}><KartuAngka judul="Rekening" angka={t > 29.2 ? "−Rp6.000.000" : "…"} w={840} h={240} ukuran={104} ukuranJudul={50} merah /></Benda>
    <Benda z={3} p={lintasan(t, [[30.2, { x: 1120, y: 830 }], [30.65, { x: 90, y: 830 }]])} w={840} h={240}><KartuAngka judul="Laba bulan ini" angka="Rp7.750.000" w={840} h={240} ukuran={104} ukuranJudul={50} sorot /></Benda>
    <div style={{ position: "absolute", left: 735, top: 1042, zIndex: 6 }}><CapDarat t={t} pada={32.05} ukuran={62}>Aman</CapDarat></div>
    <SariPanggung t={t} p={{ x: 110, y: 1090, s: 1.15 }} raut={t > 30.6 ? "senang" : "biasa"} lirik={0.3} lirikY={-0.8} />
    <Pemilik t={t} p={{ x: 540, y: 1165, s: 1 }} raut={t > 32 ? "senang" : "biasa"} lirik={-0.3} lirikY={-0.8} />
    <MejaRendah y={1430} />
  </Adegan>
);

const Penutup: React.FC<{ t: number }> = ({ t }) => (
  <Adegan t={t} dari={32.9}>
    <Muncul t={t} d={33.25} x={60} y={750} z={2} asal="50% 100%">
      <svg width="290" height="480" viewBox="0 0 290 480" style={{ display: "block", overflow: "visible" }} aria-hidden><ellipse cx="145" cy="476" rx="150" ry="10" fill="rgba(8,6,40,0.45)" /><rect x="6" y="6" width="278" height="468" rx="10" fill="rgba(255,255,255,0.16)" stroke={warna.mailerTua} strokeWidth="12" />{[160, 310].map((y) => <rect key={y} x="12" y={y} width="266" height="10" fill={warna.mailerTua} />)}<rect x="12" y="420" width="266" height="52" fill={warna.navyTerang} />{[[40, 92, "#D79DA8"], [150, 92, "#A9B8A0"], [40, 242, "#B48D6C"], [150, 242, "#3A5BA8"]].map(([x, y, c], i) => <rect key={i} x={+x} y={+y} width="96" height="66" rx="10" fill={String(c)} />)}</svg>
    </Muncul>
    <Muncul t={t} d={34.1} x={385} y={750} z={2} asal="50% 100%">
      <svg width="240" height="480" viewBox="0 0 240 480" style={{ display: "block", overflow: "visible" }} aria-hidden><ellipse cx="120" cy="476" rx="124" ry="10" fill="rgba(8,6,40,0.45)" /><path d="M14 0 V474 M226 0 V474" stroke="#8B8FA3" strokeWidth="16" />{[30, 176, 322, 450].map((y) => <rect key={y} x="0" y={y} width="240" height="16" rx="4" fill="#B7BACA" />)}{[[28, 92], [126, 92], [28, 238], [126, 238], [28, 366], [126, 366]].map(([x, y], i) => <rect key={i} x={x} y={y} width="84" height="84" rx="5" fill="#CB9C64" />)}</svg>
    </Muncul>
    <Muncul t={t} d={34.65} x={645} y={1000} w={310} h={210} z={2} asal="50% 100%"><div style={{ transform: "scale(0.5)", transformOrigin: "0 0" }}><Laptop><LayarLaptop /></Laptop></div></Muncul>
    <SariPanggung t={t} p={{ x: 690, y: 715, s: 0.86 }} raut="senang" lirik={-0.6} lirikY={0.3} />
    <div style={{ position: "absolute", left: -500, width: 2100, top: 1196, height: 1100, backgroundColor: "#120E4A", zIndex: 1 }}><div style={{ height: 12, backgroundColor: warna.navyTerang }} /></div>
    {[["Etalase", 60, 290, 33.4], ["Rak", 385, 240, 34.25], ["Laptop", 660, 290, 34.8]].map(([n, x, w, d]) => <Muncul key={String(n)} t={t} d={+d} x={+x} y={1275} w={+w} h={90} z={4}><Plakat w={+w} h={90} ukuran={50}>{n}</Plakat></Muncul>)}
  </Adegan>
);

const EFEK: EfekSuara[] = [
  ["jatuh", 0.72, 0.7, 0.7], ["salah", 1.1, 0.34], ["sedot", 3.0, 0.2], ["ketuk", 4.2, 0.3], ["cap", 5.0, 0.36], ["sedot", 5.65, 0.2], ["sedot", 8.5, 0.4, 0.7], ["salah", 9.0, 0.34], ["sedot", 9.85, 0.2], ["bip", 11.7, 0.3], ...[0, 1, 2, 3, 4, 5].map((i) => ["jatuh", 13.25 + i * 0.09, 0.22, 1 + (i % 3) * 0.1] as EfekSuara), ["cap", 13.95, 0.34],
  ["sedot", 15.15, 0.22], ["ketuk", 16.65, 0.24, 1.3], ["ketuk", 16.9, 0.24, 1.4], ["ketuk", 18.3, 0.4], ["ketuk", 18.65, 0.24, 1.3], ["ketuk", 19.6, 0.4], ["ketuk", 20.35, 0.24, 1.3], ["ketuk", 21.3, 0.44], ["sedot", 21.7, 0.2], ["jatuh", 22.55, 0.5, 1.3], ["kertas", 22.6, 0.5, 1.3], ["sedot", 24.5, 0.3, 1.3], ["cap", 24.95, 0.44], ["sedot", 27.0, 0.2], ["ketuk", 29.2, 0.34, 0.8], ["jatuh", 30.65, 0.36], ["cap", 32.05, 0.5], ["sedot", 32.9, 0.2], ["ketuk", 33.3, 0.3], ["ketuk", 34.15, 0.3, 1.1], ["ketuk", 34.7, 0.3, 1.2],
];

export const BeliLaptopLabaAnjlok: React.FC = () => (
  <RakitReels
    akhir={AKHIR} narasi="R80-beli-laptop-laba-anjlok" ajakan={36.62} mundur={36.64} efek={EFEK}
    getar={(t) => sentakan(t, 0.75, 14) + sentakan(t, 22.6, 7) + sentakan(t, 32.1, 5)}
    judul={[
      [-1, 2.9, ["Beli laptop,", "labanya anjlok?"], 104, "anjlok?"],
      [3.4, 5.85, ["Bulan ini beli", "laptop toko"]],
      [5.97, 9.75, ["Laba 8 juta", "tinggal 2 juta"]],
      [10.35, 12.75, ["Pemilik toko", "kaget"]],
      [12.9, 15.05, ["Padahal jualan", "seperti biasa"]],
      [15.5, 18.25, ["Di Kelolify, catat", "di Aset Tetap"]],
      [18.39, 21.6, ["Isi harga", "dan masa pakai"]],
      [21.94, 23.6, ["Dipakai", "2 tahun"]],
      [23.72, 26.9, ["Yang dihitung", "250 ribu sebulan"]],
      [27.34, 30.15, ["Uang keluar", "tetap 6 juta"]],
      [30.3, 32.8, ["Tapi labanya", "tidak anjlok"]],
      [33.25, AKHIR + 1, ["Etalase, rak, laptop", "dicatat di mana?"]],
    ]}
  >
    {(t) => <><Hook t={t} /><Beli t={t} /><Jualan t={t} /><Form t={t} /><Keping t={t} /><Dua t={t} /><Penutup t={t} /></>}
  </RakitReels>
);
