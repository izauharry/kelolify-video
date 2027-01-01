/**
 * R68 · Borong tiga puluh, dicentang satu-satu? — naskah: `naskah/R68-borong-tiga-puluh-dicentang-satu-satu.md`.
 * Satu jam `t` (detik) mengikuti kata di narasi jadi. Kejutannya: gamis berjajar jadi tuts, tiap scan satu nada,
 * lalu satu gamis berbunyi beda karena belum ada di pesanan.
 */
import { detik, gayaBadan, gayaJudul, gayaSemiPadat, tintaPudar, warna } from "../brand";
import { durasiDenganOutro, Kertas } from "../komponen";
import { bahan, Benda, lintasan, maju01, Orang, RakDinding, taruh, TitikKlik, type WarnaKain } from "../komponen/analogi";
import { Gamis, KartuAngka, Lipatan, MejaRendah, Plakat } from "./reels/benda";
import { type EfekSuara, halus, KepalaToko, lurus, SariPanggung, sentakan, TombolHP } from "./reels/bersama";
import { BarisData } from "./reels/kumpulan";
import { Adegan, HpDi, RakitReels } from "./reels/panggung";

const AKHIR = 42.1;
export const DURASI_BORONG = durasiDenganOutro(detik(AKHIR));
const KAIN: WarnaKain[] = ["navy", "dusty", "olive", "mocca", "sage", "navy", "krem"];
const NADA = [1, 1.122, 1.26, 1.335, 1.498, 1.682, 1.888];

/** Tumpukan gamis campur warna, `n` lapis, lebar `w`, dasar di `y` kotak. */
const Tumpuk: React.FC<{ n: number; w?: number; tebal?: number }> = ({ n, w = 320, tebal = 22 }) => (
  <div style={{ display: "flex", flexDirection: "column-reverse", width: w, height: n * tebal }}>{Array.from({ length: n }, (_, i) => <div key={i} style={{ transform: `translateX(${5 * Math.sin(i * 2.1)}px)` }}><Lipatan n={1} w={w} tebal={tebal} warnaKain={KAIN[(i * 3) % 7]} /></div>)}</div>
);

const VARIAN = ["Navy M", "Navy L", "Navy XL", "Dusty M", "Dusty L", "Olive L", "Olive XL", "Mocca M", "Mocca L", "Sage L", "Sage XL", "Krem M", "Krem L", "Navy S", "Dusty XL", "Olive M", "Mocca XL", "Sage M", "Krem XL", "Olive S"];
/** Daftar panjang berkotak centang, lebar 430; `cek` = jumlah yang sudah dicentang; `tanya` = baris yang diragukan. */
const Daftar: React.FC<{ cek: number; sorot?: number; tanya?: boolean; n?: number }> = ({ cek, sorot = -1, tanya, n = 20 }) => (
  <Kertas style={{ width: 430, boxSizing: "border-box", padding: "26px 30px 40px" }}>
    <div style={{ ...gayaJudul, fontSize: 46, color: warna.navy, marginBottom: 10 }}>Keep Aisyah</div>
    {VARIAN.slice(0, n).map((v, i) => (
      <div key={v} style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 40, height: 74, display: "flex", alignItems: "center", gap: 20, color: warna.tinta, borderTop: `3px solid ${warna.mailerTua}`, backgroundColor: i === sorot ? warna.stabilo : undefined, whiteSpace: "nowrap" }}>
        <span style={{ width: 44, height: 44, borderRadius: 8, border: `5px solid ${warna.navy}`, boxSizing: "border-box", position: "relative" }}>{i < cek ? <svg width="56" height="50" viewBox="0 0 56 50" style={{ position: "absolute", left: -4, top: -14 }} aria-hidden><path d="M8 28 L22 42 L50 6" fill="none" stroke="#33723F" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" /></svg> : null}</span>
        {v}{tanya && i === sorot ? <span style={{ marginLeft: "auto", ...gayaJudul, fontSize: 56 }}>?</span> : null}
      </div>
    ))}
  </Kertas>
);

const Pulpen: React.FC = () => <svg width="190" height="60" viewBox="0 0 190 60" style={{ overflow: "visible" }} aria-hidden><path d="M0 30 L34 14 H170 a16 16 0 0 1 0 32 H34 Z" fill={warna.navyTerang} /><path d="M0 30 L34 14 V46 Z" fill={bahan.kulit} /><path d="M0 30 L12 24 V36 Z" fill={warna.tinta} /></svg>;

/** Tas belanja kertas, 330 × 330. */
const Tas: React.FC<{ isi?: boolean }> = ({ isi }) => (
  <svg width="330" height="330" viewBox="0 0 330 330" style={{ display: "block", overflow: "visible" }} aria-hidden>
    {isi ? <g>{[0, 1, 2, 3].map((i) => <rect key={i} x={46 + (i % 2) * 8} y={10 + i * 24} width="230" height="26" rx="11" fill={["#3A5BA8", "#D79DA8", "#7F8C58", "#B48D6C"][i]} />)}</g> : null}
    <path d="M110 80 Q110 -8 165 -8 Q220 -8 220 80" fill="none" stroke="#5E411F" strokeWidth="11" /><path d="M14 74 H316 L300 326 H30 Z" fill={warna.stabilo} /><path d="M250 74 H316 L300 326 H238 Z" fill="#C9B000" opacity="0.55" />
  </svg>
);

const Hook: React.FC<{ t: number }> = ({ t }) => (
  <Adegan t={t} dari={-1} sampai={2.95}>
    <SariPanggung t={t} p={{ x: 335, y: 880, s: 1.3 }} raut="lelah" lirik={t < 1.2 ? -0.8 : 0.8} lirikY={-0.2} />
    <MejaRendah y={1300} />
    <Benda z={2} p={{ x: 60, y: 1310 - 30 * 25, r: 0.8 * Math.sin(t * 2.2) }} w={280} h={750} asal="50% 100%"><Tumpuk n={30} w={280} tebal={25} /></Benda>
    <Benda z={3} p={{ x: 655, y: 560, r: 1.5, s: 0.72 }} w={430} h={1100} asal="0 0"><Daftar cek={4 + Math.floor((t + 0.2) * 1.2)} sorot={4 + Math.floor((t + 0.2) * 1.2)} n={13} /></Benda>
  </Adegan>
);

const Datang: React.FC<{ t: number }> = ({ t }) => {
  const x = lintasan(t, [[3.1, { x: 1150, y: 0 }], [4.3, { x: 520, y: 0 }]]).x;
  return (
    <Adegan t={t} dari={3.0} sampai={9.5}>
      <SariPanggung t={t} p={{ x: 90, y: 900, s: 1.3 }} raut={t < 6.5 ? "senang" : "kaget"} lirik={0.8} lirikY={t < 6.6 ? 0 : -0.5} />
      <Benda p={{ x, y: 820 - (t < 4.3 ? 14 * Math.abs(Math.sin(t * 9)) : 0), s: 2.0 }} w={220} h={250} asal="0 0"><Orang warnaKain="maroon" baju="krem" badan={60} /></Benda>
      <MejaRendah y={1300} />
      <Benda z={3} p={{ x: x + 70, y: 1110 }} w={330} h={330}><Tas /></Benda>
      {t > 4.2 ? <Benda z={4} p={{ x: 540, y: 690, s: taruh(t, 4.35, 0.3) }} w={400} h={96}><Plakat w={400} h={96} ukuran={48}>Butik Aisyah</Plakat></Benda> : null}
      {t > 6.5 ? <Benda z={4} p={{ x: 80, y: 540, s: taruh(t, 6.65, 0.35) }} w={400} h={250}><KartuAngka judul="Mau diambil" angka="30 pcs" w={400} h={250} ukuran={110} sorot /></Benda> : null}
      {t > 7.5 ? KAIN.slice(0, 5).map((k, i) => <Benda key={k + i} z={5} p={{ x: 80 + i * 176, y: 1390 - 60, s: taruh(t, 7.65 + i * 0.14, 0.3) }} w={150} h={170}><Gamis w={150} warnaKain={k} /></Benda>) : null}
    </Adegan>
  );
};

const Cari: React.FC<{ t: number }> = ({ t }) => {
  const gulir = lintasan(t, [[11.3, { x: 0, y: 0 }], [12.3, { x: 0, y: -520 }], [12.9, { x: 0, y: 0 }], [14.2, { x: 0, y: -70 }], [15.0, { x: 0, y: -560 }], [15.8, { x: 0, y: -60 }]]).y;
  const sorot = t < 12.95 ? -1 : t < 14.2 ? 1 : t < 15.9 ? 2 : 1;
  return (
    <Adegan t={t} dari={9.55} sampai={18.2} keluar="atas">
      <SariPanggung t={t} p={{ x: 90, y: 870, s: 1.35 }} raut={t < 12 ? "biasa" : t < 15.9 ? "lelah" : "kaget"} lirik={0.9} lirikY={0.5 * Math.sin(t * 4)} />
      <MejaRendah y={1290} />
      <div style={{ position: "absolute", left: 500, top: 540, width: 440, height: 950, overflow: "hidden" }}><div style={{ transform: `translateY(${gulir}px)` }}><Daftar cek={t > 15.9 ? 1 : 1} sorot={sorot} tanya={t > 15.9} /></div></div>
      <Benda z={4} p={{ x: 110 + 500 * (1 - taruh(t, 9.7, 0.4)) * -1, y: 1130, r: 6 * Math.sin(t * 2) }} w={300} h={340} asal="50% 0%"><Gamis w={270} warnaKain="navy" /></Benda>
      <Benda z={6} p={{ x: 345 + 12 * Math.sin(t * 7), y: 660 + (t < 12.95 ? 200 + 160 * Math.sin(t * 5) : t < 14.2 ? 110 : t < 15.9 ? 130 : 60), r: 164 }} w={190} h={60}><Pulpen /></Benda>
      {t > 15.95 ? <Benda z={7} p={{ x: 60, y: 620, s: taruh(t, 16.05, 0.35) }} w={430} h={170} asal="60% 100%"><div style={{ width: 430, height: 170, borderRadius: 80, backgroundColor: warna.kertas, display: "flex", alignItems: "center", justifyContent: "center", ...gayaSemiPadat, fontWeight: 700, fontSize: 48, color: warna.tinta }}>Sudah belum, ya?</div></Benda> : null}
    </Adegan>
  );
};

/** Layar Buat Tagihan: klik Scan SKU. */
const Tombol: React.FC<{ t: number }> = ({ t }) => (
  <Adegan t={t} dari={18.25} sampai={21.75} masuk="bawah">
    <HpDi x={205} y={505} s={0.93}>
      <KepalaToko judul="Buat Tagihan" />
      <div style={{ padding: "28px 32px", position: "relative" }}>
        <div style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 50, color: warna.tinta }}>Butik Aisyah</div>
        <div style={{ ...gayaBadan, fontWeight: 500, fontSize: 40, color: tintaPudar(0.7), marginBottom: 26 }}>46 pcs di keep</div>
        <TombolHP tinggi={130} style={{ fontSize: 54, transform: `scale(${1 - 0.05 * Math.sin(maju01(t, 19.7, 0.3, lurus) * Math.PI)})` }}>Scan SKU</TombolHP>
        <div style={{ marginTop: 26, backgroundColor: warna.kertas, borderRadius: 14, padding: "0 24px" }}>{["Navy L", "Navy XL", "Dusty M", "Olive L"].map((v, i) => <BarisData key={v} garis={i > 0} tinggi={112} kiri={v} kanan="0 pcs" />)}</div>
        <div style={{ position: "absolute", left: 330, top: 235 }}><TitikKlik t={t} klik={19.7} /></div>
      </div>
    </HpDi>
  </Adegan>
);

/** Satu tuts gamis berlabel, 250 × 430. */
const Tuts: React.FC<{ warnaKain: WarnaKain; label: string; tekan: number; salah?: boolean }> = ({ warnaKain, label, tekan, salah }) => (
  <div style={{ width: 128, height: 560, borderRadius: "0 0 18px 18px", backgroundColor: tekan > 0.1 ? (salah ? "#F3C9C2" : "#FFF3A0") : warna.kertas, boxShadow: `inset 0 -${18 * (1 - tekan)}px 0 ${warna.mailerTua}, 0 ${24 - 16 * tekan}px 26px -8px rgba(8,6,40,0.9)`, transform: `translateY(${16 * tekan}px)`, display: "flex", flexDirection: "column", alignItems: "center", paddingTop: 110, boxSizing: "border-box" }}>
    <Gamis w={128} warnaKain={warnaKain} />
    <div style={{ marginTop: 28, width: 104, padding: "8px 0 10px", borderRadius: 8, border: `3px solid ${warna.tinta}`, textAlign: "center", ...gayaSemiPadat, fontWeight: 800, fontSize: 30, color: warna.tinta, backgroundColor: "#fff" }}>{label}<svg width="84" height="40" viewBox="0 0 84 40" aria-hidden>{[0, 6, 10, 18, 22, 31, 36, 42, 50, 55, 63, 68, 76, 80].map((x, i) => <rect key={x} x={x} y="0" width={i % 3 ? 3 : 5} height="40" fill={warna.tinta} />)}</svg></div>
  </div>
);

const LAGU = [0, 1, 2, 3, 4, 2, 4, 5, 3, 4, 5, 6].map((k, i) => ({ k, d: 22.1 + i * 0.235 }));
const SALAH = 25.3;
const LANJUT = [6, 5, 4, 3, 2, 1, 0, 2, 4, 6].map((k, i) => ({ k, d: 30.2 + i * 0.13 }));
const Piano: React.FC<{ t: number }> = ({ t }) => {
  const semua = [...LAGU, { k: 6, d: SALAH }, ...LANJUT];
  const n = LAGU.filter((l) => t >= l.d).length + (t > 29.55 ? 1 : 0) + Math.round(17 * maju01(t, 30.2, 1.25, lurus));
  const terakhir = semua.filter((l) => t >= l.d).pop() ?? LAGU[0];
  const berikut = semua.find((l) => l.d > t) ?? terakhir;
  const u = Math.max(0, Math.min(1, (t - berikut.d + 0.12) / 0.12));
  const posisi = (terakhir.k + (berikut.k - terakhir.k) * (berikut === terakhir ? 0 : halus(u)));
  const kartu = t > 25.75 && t < 30.1;
  return (
    <Adegan t={t} dari={21.8} sampai={31.5}>
      <Benda z={2} p={{ x: 290, y: 530, s: 1 + 0.08 * (t - terakhir.d < 0.15 ? 1 - (t - terakhir.d) / 0.15 : 0) }} w={440} h={190}><KartuAngka judul="Terhitung" angka={`${n} pcs`} w={440} h={190} ukuran={100} /></Benda>
      <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920, zIndex: 3, transform: "scale(0.94)", transformOrigin: "555px 800px" }}>
      <div style={{ position: "absolute", left: 32, top: 800, width: 950, height: 610, borderRadius: 24, backgroundColor: warna.tinta, boxShadow: "0 40px 60px -20px rgba(8,6,40,0.95)" }} />
      {KAIN.map((k, i) => {
        const aktif = semua.filter((l) => l.k === i && t >= l.d).pop();
        const salah = i === 6 && t >= SALAH && t < 30.1;
        const tekan = aktif ? Math.max(0, 1 - (t - aktif.d) / 0.28) : 0;
        return <Benda key={i} z={3} p={{ x: 48 + i * 132, y: 800, r: salah && t < SALAH + 0.5 ? 3 * Math.sin(t * 50) : 0 }} w={128} h={560}><Tuts warnaKain={i === 6 && t > SALAH - 0.15 ? "maroon" : k} label={i === 6 && t > SALAH - 0.15 ? "L" : ["L", "M", "L", "M", "XL", "XL", "M"][i]} tekan={salah ? 0.7 : tekan} salah={salah} /></Benda>;
      })}
      <Benda z={6} p={{ x: 48 + posisi * 132 - 22, y: 740, o: kartu ? 0 : 1 }} w={170} h={700}>
        <svg width="170" height="700" viewBox="0 0 170 700" style={{ overflow: "visible" }} aria-hidden><path d="M85 90 L16 560 H154 Z" fill="#E2584A" opacity={0.16 + (t - terakhir.d < 0.12 ? 0.2 : 0)} /><rect x="20" y="556" width="130" height="7" rx="3" fill="#E2584A" /><rect x="30" y="0" width="110" height="84" rx="20" fill={warna.navyTerang} /><rect x="42" y="66" width="86" height="26" rx="8" fill={warna.tinta} /></svg>
      </Benda>
      </div>
      {kartu ? (
        <Benda z={8} p={{ x: 120, y: 860, s: taruh(t, 25.85, 0.35) }} w={780} h={440}>
          <div style={{ width: 780, height: 440, boxSizing: "border-box", borderRadius: 24, backgroundColor: warna.kertas, padding: "40px 44px", boxShadow: "0 40px 70px -16px rgba(8,6,40,0.95)", display: "flex", flexDirection: "column", justifyContent: "space-between", position: "relative" }}>
            <div style={{ display: "flex", gap: 30, alignItems: "center" }}><Gamis w={150} warnaKain="maroon" /><div><div style={{ ...gayaSemiPadat, fontSize: 42, color: tintaPudar(0.75) }}>Maroon L</div><div style={{ ...gayaJudul, fontSize: 58, lineHeight: 1.15, color: "#A33A2C" }}>Belum ada<br />di pesanan</div></div></div>
            <TombolHP tinggi={118} style={{ fontSize: 50 }}>Tambahkan ke Pesanan</TombolHP>
            <div style={{ position: "absolute", left: 400, top: 340 }}><TitikKlik t={t} klik={29.5} /></div>
          </div>
        </Benda>
      ) : null}
    </Adegan>
  );
};

/** Masuk tagihan; sisanya tetap di rak keep. */
const Hasil: React.FC<{ t: number }> = ({ t }) => {
  const keluar = maju01(t, 33.2, 0.7, halus);
  return (
    <Adegan t={t} dari={31.55} sampai={36.75}>
      <Benda z={4} p={{ x: 70, y: 540 }} w={500} h={120}><div style={{ width: 880 }}><TombolHP tinggi={120} style={{ fontSize: 54, backgroundColor: warna.navyTerang, transform: `scale(${1 - 0.05 * Math.sin(maju01(t, 33.0, 0.3, lurus) * Math.PI)})` }}>Masukkan ke Tagihan</TombolHP></div></Benda>
      <div style={{ position: "absolute", left: 540, top: 600, zIndex: 9 }}><TitikKlik t={t} klik={33.0} /></div>
      {t > 33.1 ? <div style={{ position: "absolute", left: 70, top: 690, width: 460, height: 640, overflow: "hidden", zIndex: 3 }}><div style={{ transform: `translateY(${-560 * (1 - keluar)}px)` }}><Kertas style={{ width: 440, height: 520, boxSizing: "border-box", padding: "32px 34px", margin: "0 10px" }}>
        <div style={{ ...gayaJudul, fontSize: 56, color: warna.navy }}>Tagihan</div><div style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 44, color: warna.tinta, margin: "6px 0 14px" }}>Butik Aisyah</div>
        {[["Navy", "9"], ["Dusty", "8"], ["Warna lain", "13"]].map(([a, b]) => <BarisData key={a} tinggi={74} ukuran={40} kiri={a} kanan={`${b} pcs`} />)}
        <div style={{ ...gayaJudul, borderTop: `6px solid ${warna.navy}`, marginTop: 8, paddingTop: 12, display: "flex", justifyContent: "space-between", fontSize: 54, color: warna.tinta }}><span>Total</span><span style={{ backgroundColor: warna.stabilo, padding: "0 12px 6px" }}>30 pcs</span></div>
      </Kertas></div></div> : null}
      <Benda p={{ x: 580, y: 1030 }} w={380} h={60}><RakDinding lebar={380} /></Benda>
      <Benda z={2} p={{ x: 620, y: 1030 - 8 * 34 }} w={300} h={272}><Tumpuk n={8} w={300} tebal={34} /></Benda>
      {t > 34.1 ? <Benda z={4} p={{ x: 575, y: 1090, s: taruh(t, 34.3, 0.35) }} w={390} h={190}><KartuAngka judul="Tetap di keep" angka="17 pcs" w={390} h={190} ukuran={84} /></Benda> : null}
      <MejaRendah y={1370} />
    </Adegan>
  );
};

const Penutup: React.FC<{ t: number }> = ({ t }) => {
  const x = 520 + 60 * maju01(t, 37.5, 3, halus);
  return (
    <Adegan t={t} dari={36.8}>
      <SariPanggung t={t} p={{ x: 80, y: 880, s: 1.35 }} raut="senang" lirik={0.8} />
      <Benda p={{ x: x - 20, y: 800, s: 2.0 }} w={220} h={250} asal="0 0"><Orang warnaKain="maroon" baju="krem" badan={60} /></Benda>
      <MejaRendah y={1300} />
      <Benda z={3} p={{ x: x + 50, y: 1090, r: 2 * Math.sin(t * 2.5) }} w={330} h={330} asal="50% 0%"><Tas isi /></Benda>
    </Adegan>
  );
};

const EFEK: EfekSuara[] = [
  ["ketuk", 0.3, 0.3], ["ketuk", 1.2, 0.3, 1.1], ["ketuk", 2.0, 0.3], ["sedot", 3.0, 0.2], ["langkah", 3.3, 0.34], ["langkah", 3.65, 0.34], ["langkah", 4.0, 0.34], ["ketuk", 6.7, 0.36], ...[0, 1, 2, 3, 4].map((i) => ["ketuk", 7.7 + i * 0.14, 0.24, 1 + i * 0.08] as EfekSuara), ["sedot", 9.55, 0.2], ["kertas", 11.4, 0.4], ["kertas", 12.4, 0.36, 1.1], ["ketuk", 13.0, 0.3], ["ketuk", 14.25, 0.3], ["kertas", 14.5, 0.36], ["salah", 16.1, 0.28],
  ["sedot", 18.25, 0.22], ["ketuk", 19.7, 0.44], ["sedot", 21.8, 0.2], ...LAGU.map((l) => ["bip", l.d, 0.34, NADA[l.k]] as EfekSuara), ["salah", SALAH, 0.5, 0.8], ["ketuk", 25.9, 0.3], ["ketuk", 29.5, 0.44], ["bip", 29.65, 0.3, NADA[4]], ...LANJUT.map((l) => ["bip", l.d, 0.28, NADA[l.k]] as EfekSuara),
  ["sedot", 31.55, 0.2], ["ketuk", 33.0, 0.44], ["kertas", 33.3, 0.46], ["ketuk", 34.35, 0.3], ["sedot", 36.8, 0.2], ["langkah", 37.8, 0.24], ["langkah", 38.4, 0.24],
];

export const BorongTigaPuluh: React.FC = () => (
  <RakitReels
    akhir={AKHIR} narasi="R68-borong-tiga-puluh-dicentang-satu-satu" ajakan={39.7} mundur={39.7} efek={EFEK}
    getar={(t) => sentakan(t, SALAH, 8)}
    judul={[
      [-1, 2.9, ["Borong tiga puluh,", "dicentang satu-satu?"], 104, "satu-satu?"],
      [3.3, 6.45, ["Ambil sebagian", "keep-nya"]],
      [6.61, 9.45, ["Campur warna", "dan ukuran"]],
      [9.8, 12.85, ["Namanya dicari", "di daftar"]],
      [12.98, 15.9, ["Navy L,", "Navy XL"]],
      [16.02, 18.15, ["Yang ini", "sudah belum?"]],
      [18.6, 21.7, ["Di Kelolify,", "klik Scan SKU"]],
      [22.0, 24.9, ["Jumlahnya", "terhitung sendiri"]],
      [25.3, 28.95, ["Belum dipesan?", "Langsung ketahuan"]],
      [29.08, 31.4, ["Ditambahkan", "saat itu juga"]],
      [31.75, 34.05, ["Sudah 30,", "masuk tagihan"]],
      [34.17, 36.7, ["Yang tidak di-scan", "tetap di keep"]],
      [37.05, AKHIR + 1, ["Reseller borong, Anda", "hitungnya pakai apa?"]],
    ]}
  >
    {(t) => <><Hook t={t} /><Datang t={t} /><Cari t={t} /><Tombol t={t} /><Piano t={t} /><Hasil t={t} /><Penutup t={t} /></>}
  </RakitReels>
);
