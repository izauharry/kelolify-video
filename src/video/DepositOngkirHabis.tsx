/**
 * R73 · Deposit ongkir habis, buat paket mana? — naskah: `naskah/R73-deposit-ongkir-habis.md`.
 * Satu jam `t` (detik) mengikuti kata di narasi jadi. Kejutannya: tiap kardus yang berangkat mencabut lembar ongkirnya sendiri dari saldo.
 */
import { detik, gayaJudul, gayaSemiPadat, tintaPudar, warna } from "../brand";
import { durasiDenganOutro, Kertas } from "../komponen";
import { Benda, Kalender, Kalkulator, lintasan, maju01, MobilKurir, taruh, TitikKlik } from "../komponen/analogi";
import { KartuAngka, Koin, MejaRendah, Plakat } from "./reels/benda";
import { ChatBesar, type EfekSuara, halus, KepalaToko, lurus, rp, SariPanggung, sentakan, TombolHP } from "./reels/bersama";
import { angkaKe, KartuHp, Muncul } from "./reels/kas";
import { BarisData, CapDarat, Dus } from "./reels/kumpulan";
import { Adegan, BulatTanya, HpDi, Isian, ketik, RakitReels } from "./reels/panggung";

const AKHIR = 38.25;
export const DURASI_DEPOSIT_ONGKIR = durasiDenganOutro(detik(AKHIR));

/** Toples deposit 380 × 470; `isi` 0..1 = tinggi koin. */
const Toples: React.FC<{ isi: number }> = ({ isi }) => {
  const n = Math.round(isi * 30);
  return (
    <div style={{ position: "relative", width: 380, height: 470 }}>
      <svg width="380" height="470" viewBox="0 0 380 470" style={{ position: "absolute", inset: 0, overflow: "visible" }} aria-hidden>
        <ellipse cx="190" cy="466" rx="186" ry="12" fill="rgba(8,6,40,0.45)" /><path d="M50 50 H330 V78 Q374 96 374 150 V430 Q374 466 338 466 H42 Q6 466 6 430 V150 Q6 96 50 78 Z" fill="rgba(255,255,255,0.14)" />
      </svg>
      {Array.from({ length: n }, (_, i) => <div key={i} style={{ position: "absolute", left: 24 + (i % 5) * 64 + (Math.floor(i / 5) % 2) * 12, top: 384 - Math.floor(i / 5) * 52 + (i % 3) * 5 }}><Koin s={72} /></div>)}
      <svg width="380" height="470" viewBox="0 0 380 470" style={{ position: "absolute", inset: 0, overflow: "visible" }} aria-hidden>
        <path d="M50 50 H330 V78 Q374 96 374 150 V430 Q374 466 338 466 H42 Q6 466 6 430 V150 Q6 96 50 78 Z" fill="none" stroke="rgba(255,255,255,0.75)" strokeWidth="8" /><path d="M40 150 V380" stroke="rgba(255,255,255,0.5)" strokeWidth="12" strokeLinecap="round" /><rect x="40" y="26" width="300" height="34" rx="12" fill="rgba(255,255,255,0.35)" stroke="rgba(255,255,255,0.75)" strokeWidth="6" />
      </svg>
      <div style={{ ...gayaSemiPadat, fontWeight: 700, position: "absolute", left: 50, width: 280, top: 210, height: 84, borderRadius: 8, backgroundColor: warna.kertas, color: warna.tinta, fontSize: 40, display: "flex", alignItems: "center", justifyContent: "center", whiteSpace: "nowrap", boxShadow: "0 8px 14px -6px rgba(8,6,40,0.6)" }}>Deposit kurir</div>
    </div>
  );
};

/** Koin terbang dari mulut toples ke kanan. */
const KoinPergi: React.FC<{ t: number; x: number; y: number; n?: number; busur?: number }> = ({ t, x, y, n = 6, busur = 620 }) => <>{Array.from({ length: n }, (_, i) => {
  const u = ((t + 2 + i * 0.3) % (n * 0.3)) / (n * 0.3);
  return <Benda key={i} z={4} p={{ x: x + 560 * u, y: y - busur * u * (1 - u) - 60 * u, r: 400 * u, o: u > 0.9 ? (1 - u) * 10 : 1 }} w={72} h={72}><Koin s={72} /></Benda>;
})}</>;

const Hook: React.FC<{ t: number }> = ({ t }) => (
  <Adegan t={t} dari={-1} sampai={2.7}>
    <SariPanggung t={t} p={{ x: 560, y: 770, s: 1.45 }} raut="kaget" lirik={-0.3 + 0.7 * Math.sin(t * 5)} lirikY={-0.5} />
    <MejaRendah y={1250} />
    <Benda z={3} p={{ x: 80, y: 860, r: 1.5 * Math.sin(t * 20) }} w={380} h={470} asal="50% 100%"><Toples isi={0.55 - 0.35 * maju01(t, 0, 2.2, lurus)} /></Benda>
    <KoinPergi t={t} x={230} y={850} />
    <Muncul t={t} d={1.55} x={740} y={600} z={5} r={9 * Math.sin(t * 5)}><BulatTanya s={150}>?</BulatTanya></Muncul>
  </Adegan>
);

const Isi: React.FC<{ t: number }> = ({ t }) => {
  const isi = maju01(t, 4.9, 0.7, halus) - 0.62 * maju01(t, 6.6, 1.2, halus);
  const habis = t > 7.0;
  return (
    <Adegan t={t} dari={2.75} sampai={9.0}>
      <Benda z={2} p={{ x: 90, y: 560, s: 1.25 }} w={190} h={210} asal="0 0"><Kalender kepala="HARI" kini={{ hari: "Senin" }} berikut={{ hari: "Jumat" }} sobek={maju01(t, 5.9, 0.45)} /></Benda>
      <Benda z={2} p={{ x: 380, y: 575, s: t > 4.9 ? 1 : 0 }} w={570} h={235}><KartuAngka judul="Deposit kurir" angka={rp(t < 6.5 ? 1000000 * maju01(t, 4.9, 0.5) : angkaKe(t, 6.9, 1.2, 1000000, 380000))} w={570} h={235} ukuran={84} ukuranJudul={48} sorot={habis && t > 7.2} /></Benda>
      <SariPanggung t={t} p={{ x: 570, y: 920, s: 1.3 }} raut={habis ? "kaget" : "senang"} lirik={-0.8} lirikY={0.2} />
      <MejaRendah y={1330} />
      <Benda z={3} p={{ x: 110, y: 920 }} w={380} h={470}><Toples isi={Math.max(0, isi)} /></Benda>
      {t > 4.3 && t < 5.4 ? [0, 1, 2, 3, 4].map((i) => { const d = 4.35 + i * 0.12; return <Benda key={i} z={2} p={lintasan(t, [[d, { x: 520, y: 1000 }], [d + 0.45, { x: 260, y: 960, r: 200 }, 90]])} w={72} h={72}><Koin s={72} /></Benda>; }) : null}
      {t > 6.55 && t < 8.1 ? <KoinPergi t={t} x={270} y={925} n={5} busur={180} /> : null}
    </Adegan>
  );
};

/** Resi kecil; nama, alamat, dan nomornya sengaja berupa garis. */
const Resi: React.FC = () => (
  <Kertas style={{ width: 250, height: 330, boxSizing: "border-box", padding: "18px 20px" }}>
    <div style={{ ...gayaJudul, fontSize: 38, color: warna.navy }}>Resi</div>
    <div style={{ display: "flex", gap: 5, height: 62, margin: "14px 0" }}>{[6, 3, 9, 4, 3, 8, 5, 3, 10, 4, 6, 3, 7, 5, 9].map((w, i) => <div key={i} style={{ width: w, backgroundColor: i % 7 === 6 ? "transparent" : warna.tinta }} />)}</div>
    {[90, 64, 78, 50].map((w, i) => <div key={i} style={{ width: `${w}%`, height: 15, borderRadius: 8, marginBottom: 15, backgroundColor: warna.mailerTua }} />)}
  </Kertas>
);

const Hitung: React.FC<{ t: number }> = ({ t }) => {
  const k = Math.floor(Math.max(0, t - 12.3) / 0.38);
  return (
    <Adegan t={t} dari={9.05} sampai={15.45} keluar="atas">
      <Muncul t={t} d={9.75} x={250} y={540} w={700} h={170} z={8} asal="90% 100%"><ChatBesar nama="Pemilik toko" w={700} ukuran={56} pesan="Buat paket mana saja?" /></Muncul>
      <SariPanggung t={t} p={{ x: 340, y: 770, s: 1.3 }} raut={t < 12 ? "kaget" : "lelah"} lirik={t < 12 ? 0.5 : 0.8 * Math.sin(t * 6)} lirikY={t < 12 ? -0.6 : 0.8} />
      <MejaRendah y={1180} />
      {Array.from({ length: 7 }, (_, i) => {
        const d = 12.3 + i * 0.38;
        return <Benda key={i} z={t > d + 0.17 ? 20 + i : 12 - i} p={lintasan(t, [[d, { x: 100 - i * 3, y: 1120 - i * 5, r: -3 + (i % 3) * 3 }], [d + 0.33, { x: 690 + (i % 3) * 10, y: 1110 - i * 4, r: 5 - (i % 4) * 4 }, 110]])} w={250} h={330}><Resi /></Benda>;
      })}
      <Benda z={9} p={{ x: 340, y: 1210, s: 0.76 }} w={460} h={230} asal="0 0"><Kalkulator layar={k < 1 ? "0" : `${Math.min(k, 8) * 20}.000`} tekan={t > 12.4 ? (k * 3) % 9 : -1} /></Benda>
    </Adegan>
  );
};

const Form: React.FC<{ t: number }> = ({ t }) => {
  const isi = t > 20.55;
  const saldo = t > 21.35;
  return (
    <Adegan t={t} dari={15.5} sampai={21.75} masuk="bawah">
      <HpDi x={205} y={505} s={0.93}>
        <KepalaToko judul="Saldo Ekspedisi" />
        <div style={{ padding: "26px 32px", position: "relative" }}>
          <div style={{ borderRadius: 16, padding: "24px 28px 28px", backgroundColor: warna.navy, color: warna.kertas, transform: `scale(${taruh(t, 16.95, 0.35)})` }}>
            <div style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 40 }}>Kurir langganan</div>
            <div style={{ ...gayaJudul, fontSize: 84, lineHeight: 1.2, whiteSpace: "nowrap" }}>{saldo ? rp(angkaKe(t, 21.35, 0.35, 0, 1000000)) : "Rp0"}</div>
          </div>
          {t > 18.7 ? <div style={{ marginTop: 30 }}>
            <Isian label="Jenis" aktif={t > 20.5 && t < 21.2} isi={isi ? "Top Up" : <span style={{ color: tintaPudar(0.45) }}>Pilih jenis</span>} />
            <Isian style={{ marginTop: 26 }} label="Nominal" aktif={t > 19 && t < 20.3} isi={ketik(t, 19.1, 0.6, "Rp1.000.000")} />
            <TombolHP tinggi={116} style={{ marginTop: 36 }}>Simpan</TombolHP>
            <div style={{ position: "absolute", left: 420, top: 385 }}><TitikKlik t={t} klik={20.65} /></div>
            <div style={{ position: "absolute", left: 330, top: 670 }}><TitikKlik t={t} klik={21.25} /></div>
          </div> : <div style={{ marginTop: 30 }}><KartuHp judul="Hubungkan kurir" ket="Kurir yang memakai saldo ini" muncul={taruh(t, 17.5, 0.3)} kanan="✓" aktif={t > 18.15} /></div>}
        </div>
      </HpDi>
    </Adegan>
  );
};

/** Kardus berangkat, lembar ongkirnya tercabut. */
const Berangkat: React.FC<{ t: number }> = ({ t }) => {
  const MULAI = 22.3;
  const SELA = 0.42;
  const n = Math.max(0, Math.min(31, Math.floor(((t - MULAI - 0.35) / 3.5) * 31)));
  const daftar = taruh(t, 25.75, 0.4);
  return (
    <Adegan t={t} dari={21.8} sampai={27.6}>
      <Benda z={2} p={{ x: 70, y: 545, s: 1 }} w={430} h={220}><KartuAngka judul="Saldo" angka={rp(1000000 - n * 20000)} w={430} h={220} ukuran={60} ukuranJudul={46} /></Benda>
      <Benda z={2} p={{ x: 530, y: 545, s: 1 }} w={430} h={220}><KartuAngka judul="Paket dikirim" angka={n} w={430} h={220} ukuran={96} ukuranJudul={46} /></Benda>
      <Benda z={3} p={{ x: 540 + 5 * Math.sin(t * 14), y: 1100, s: 0.84 }} w={560} h={320} asal="0 0"><MobilKurir putar={0} /></Benda>
      <div style={{ position: "absolute", left: -500, width: 2100, top: 1362, height: 900, backgroundColor: "#120E4A", zIndex: 2 }}><div style={{ height: 12, backgroundColor: warna.navyTerang }} /></div>
      {Array.from({ length: 8 }, (_, i) => {
        const d = MULAI + i * SELA;
        const u = maju01(t, d, 1.25, lurus);
        if (u <= 0 || u >= 1) return null;
        const x = -170 + 760 * u;
        return <div key={i}>
          <Benda z={2} p={{ x, y: 1222 }} w={170} h={136}><Dus w={170} /></Benda>
          <Benda z={4} p={{ x: x + 10, y: 1200 - 330 * maju01(u, 0.25, 0.6, halus), r: -6 + 14 * u, o: u > 0.9 ? (1 - u) * 10 : u > 0.2 ? 1 : 0 }} w={210} h={80}><Plakat w={210} h={80} ukuran={40}>−20.000</Plakat></Benda>
        </div>;
      })}
      {daftar > 0 ? <Benda z={6} p={{ x: 140, y: 790, s: daftar }} w={740} h={280}><Kertas style={{ width: 740, height: 280, boxSizing: "border-box", padding: "14px 32px" }}>
        <BarisData garis={false} kiri="Butik Aisyah" kanan="−Rp20.000" ukuran={46} tinggi={82} /><BarisData kiri="Gamis Nia" kanan="−Rp20.000" ukuran={46} tinggi={82} /><BarisData kiri="31 paket" kanan="Rp620.000" ukuran={50} tinggi={86} sorot style={{ margin: "0 -32px", padding: "0 32px" }} />
      </Kertas></Benda> : null}
    </Adegan>
  );
};

/** Saldo Kelolify disandingkan dengan aplikasi kurir. */
const Cocok: React.FC<{ t: number }> = ({ t }) => {
  const beda = t > 30.95;
  return (
    <Adegan t={t} dari={27.65} sampai={33.4}>
      {[["Di Kelolify", "Rp380.000", 28.6], ["Di aplikasi kurir", beda ? "Rp360.000" : "Rp380.000", 29.4]].map(([j, a, d], i) => <Benda key={i} z={2} p={lintasan(t, [[+d - 0.4, { x: i ? 1120 : -480, y: 570 }], [+d, { x: i ? 525 : 65, y: 570 }]])} w={435} h={270}><KartuAngka judul={String(j)} angka={String(a)} w={435} h={270} ukuran={70} ukuranJudul={46} merah={!!i && beda} /></Benda>)}
      {t < 30.95 ? <div style={{ position: "absolute", left: 385, top: 800, zIndex: 6 }}><CapDarat t={t} pada={30.15} ukuran={70}>Cocok</CapDarat></div> : null}
      <Muncul t={t} d={31.35} x={215} y={880} w={600} h={120} z={6}><Plakat w={600} h={120} ukuran={62} sorot>Selisih Rp20.000</Plakat></Muncul>
      <SariPanggung t={t} p={{ x: 350, y: 1030, s: 1.25 }} raut={beda && t < 32.3 ? "kaget" : "senang"} lirik={0.8 * Math.sin(t * 3)} lirikY={-0.7} />
      <MejaRendah y={1430} />
    </Adegan>
  );
};

const Penutup: React.FC<{ t: number }> = ({ t }) => (
  <Adegan t={t} dari={33.45}>
    <SariPanggung t={t} p={{ x: 540, y: 760, s: 1.45 }} raut="senang" lirik={-0.7} lirikY={0.3} />
    <MejaRendah y={1240} />
    <Benda z={3} p={{ x: 100, y: 840 }} w={380} h={470}><Toples isi={0.4 + 0.5 * maju01(t, 33.9, 1.2, halus)} /></Benda>
  </Adegan>
);

const EFEK: EfekSuara[] = [
  ["sedot", 0.1, 0.26], ["ketuk", 0.5, 0.24, 1.5], ["ketuk", 0.9, 0.24, 1.4], ["ketuk", 1.3, 0.24, 1.3], ["salah", 1.6, 0.26], ["sedot", 2.75, 0.2], ["ketuk", 4.8, 0.3, 1.4], ["ketuk", 5.0, 0.3, 1.5], ["ketuk", 5.2, 0.3, 1.6], ["kertas", 5.95, 0.4], ["sedot", 6.7, 0.36, 0.7], ["salah", 7.4, 0.24], ["sedot", 9.05, 0.2], ["bip", 9.8, 0.3], ...[0, 1, 2, 3, 4, 5, 6].map((i) => ["kertas", 12.35 + i * 0.38, 0.3, 1 + (i % 3) * 0.08] as EfekSuara), ["ketuk", 13.9, 0.26, 1.3], ["ketuk", 14.3, 0.26, 1.4],
  ["sedot", 15.5, 0.22], ["ketuk", 17.0, 0.34], ["ketuk", 18.15, 0.3], ["ketuk", 19.2, 0.24, 1.3], ["ketuk", 19.5, 0.24, 1.3], ["ketuk", 20.65, 0.42], ["ketuk", 21.25, 0.44], ["bip", 21.4, 0.26, 1.3], ["sedot", 21.8, 0.2], ...[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => ["kertas", 22.65 + i * 0.42, 0.26, 1.1 + (i % 3) * 0.08] as EfekSuara), ["cap", 25.8, 0.4], ["sedot", 27.65, 0.2], ["ketuk", 28.6, 0.26], ["ketuk", 29.4, 0.26], ["cap", 30.15, 0.5], ["salah", 31.0, 0.24], ["cap", 31.4, 0.36], ["sedot", 33.45, 0.2], ["ketuk", 34.2, 0.24, 1.4], ["ketuk", 34.6, 0.24, 1.5],
];

export const DepositOngkirHabis: React.FC = () => (
  <RakitReels
    akhir={AKHIR} narasi="R73-deposit-ongkir-habis" ajakan={35.86} mundur={35.88} efek={EFEK}
    getar={(t) => sentakan(t, 30.2, 6) + sentakan(t, 25.9, 4)}
    judul={[
      [-1, 2.65, ["Deposit ongkir habis,", "buat paket mana?"], 104, "habis,"],
      [3.2, 5.8, ["Senin, isi deposit", "1 juta"]],
      [5.97, 8.95, ["Jumat, tinggal", "380 ribu"]],
      [9.4, 11.75, ["Pemilik toko", "tanya"]],
      [11.94, 15.4, ["Resi dibuka", "satu-satu"]],
      [15.85, 18.7, ["Di Kelolify, buat", "Saldo Ekspedisi"]],
      [18.87, 21.7, ["Isi deposit,", "catat Top Up"]],
      [22.0, 25.45, ["Paket dikirim,", "saldo terpotong"]],
      [25.6, 27.55, ["Tiap potongan", "ada paketnya"]],
      [27.95, 30.8, ["Tinggal", "cocokkan saldo"]],
      [30.93, 33.35, ["Ada selisih?", "Ketahuan"]],
      [33.8, AKHIR + 1, ["Deposit Anda", "sisa berapa?"]],
    ]}
  >
    {(t) => <><Hook t={t} /><Isi t={t} /><Hitung t={t} /><Form t={t} /><Berangkat t={t} /><Cocok t={t} /><Penutup t={t} /></>}
  </RakitReels>
);
