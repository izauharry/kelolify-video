/**
 * R90 · Laptop rusak, data toko ikut hilang? — naskah: `naskah/R90-laptop-rusak-data-ikut-hilang.md`.
 * Satu jam `t` (detik) mengikuti kata di narasi jadi. Kejutannya: laptop padam dan seluruh meja gelap, lalu HP di sebelahnya
 * menyala berisi orderan dan stok yang sama.
 */
import { detik, gayaSemiPadat, warna } from "../brand";
import { durasiDenganOutro } from "../komponen";
import { Benda, lintasan, maju01, taruh, TitikKlik } from "../komponen/analogi";
import { MejaRendah, Plakat } from "./reels/benda";
import { cepat, type EfekSuara, halus, KepalaToko, lurus, SariPanggung, sentakan, TombolHP } from "./reels/bersama";
import { KartuHp, Laptop, Muncul } from "./reels/kas";
import { HIJAU, HpMini, Lembar } from "./reels/kumpulan";
import { Brankas, Cangkir, KetHp } from "./reels/neraca";
import { Adegan, BulatTanya, HpDi, RakitReels } from "./reels/panggung";

const AKHIR = 38.85;
export const DURASI_LAPTOP_RUSAK = durasiDenganOutro(detik(AKHIR));

/** Layar tabel; `hidup` 0..1. */
const Tabel: React.FC<{ hidup: number }> = ({ hidup }) => (
  <div style={{ position: "absolute", inset: 0, backgroundColor: "#0B0930" }}>
    <div style={{ position: "absolute", inset: 0, opacity: hidup, backgroundColor: warna.kertas, padding: 18 }}>
      <div style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 38, color: HIJAU, marginBottom: 10 }}>Data toko</div>
      {[0, 1, 2, 3, 4].map((b) => <div key={b} style={{ display: "flex", gap: 8, marginBottom: 8 }}>{[0, 1, 2, 3].map((k) => <div key={k} style={{ flex: 1, height: 36, backgroundColor: b === 0 ? "#CFE3D2" : warna.mailer }} />)}</div>)}
    </div>
  </div>
);

/** Genangan kopi yang melebar di tepi laptop. */
const Genangan: React.FC<{ x: number; y: number; u: number; w?: number }> = ({ x, y, u, w = 420 }) => u <= 0 ? null : <svg width={w} height="80" viewBox="0 0 420 80" style={{ position: "absolute", left: x, top: y, zIndex: 4, overflow: "visible", transform: `scaleX(${u})`, transformOrigin: "0 50%" }} aria-hidden><path d="M8 38 Q40 2 130 16 T290 12 Q400 8 412 40 Q400 74 290 66 T120 70 Q20 76 8 38 Z" fill="#5A3A22" /><path d="M60 32 Q120 20 190 28" stroke="#8A6242" strokeWidth="8" strokeLinecap="round" fill="none" /></svg>;

const Hook: React.FC<{ t: number }> = ({ t }) => {
  const kedip = t < 1.0 ? 1 : Math.sin(t * 40) > 0.1 ? 0.75 : 0.12;
  return (
    <Adegan t={t} dari={-1} sampai={2.9}>
      <SariPanggung t={t} p={{ x: 620, y: 640, s: 1.25 }} raut="kaget" lirik={-0.9} lirikY={0.5} />
      <MejaRendah y={1050} />
      <Benda z={3} p={{ x: 60, y: 720 }} w={620} h={420}><Laptop><Tabel hidup={kedip} /></Laptop></Benda>
      <Benda z={6} p={lintasan(t, [[0, { x: 700, y: 1000, r: -18 }], [0.5, { x: 640, y: 1010, r: -88 }, 30], [3, { x: 640, y: 1010, r: -88 }]])} w={190} h={160}><Cangkir /></Benda>
      <div style={{ position: "absolute", left: 620, top: 1120, zIndex: 5, transform: "scaleX(-1)", transformOrigin: "0 0" }}><Genangan x={0} y={0} u={1.1 * maju01(t, 0.35, 0.9, halus)} w={500} /></div>
    </Adegan>
  );
};

const LEMBAR = [["Orderan", 6.45, 60, 560], ["Stok", 7.35, 375, 540], ["Pelanggan", 7.85, 690, 560]] as const;
const Mati: React.FC<{ t: number }> = ({ t }) => (
  <Adegan t={t} dari={2.95} sampai={10.65}>
    <MejaRendah y={1370} />
    <Benda z={3} p={{ x: 200, y: 950 }} w={620} h={420}><Laptop><Tabel hidup={t < 4.55 ? 1 : t < 5.25 ? (Math.sin(t * 45) > 0 ? 0.8 : 0.1) : 0} /></Laptop></Benda>
    {t < 5.0 ? <Benda z={6} p={lintasan(t, [[3.3, { x: 770, y: 1230 }], [4.3, { x: 770, y: 1230, r: -6 }], [4.65, { x: 760, y: 1240, r: -86 }]])} w={190} h={160}><Cangkir /></Benda> : <Benda z={6} p={{ x: 760, y: 1240, r: -86 }} w={190} h={160}><Cangkir /></Benda>}
    <div style={{ position: "absolute", left: 760, top: 1360, zIndex: 5, transform: "scaleX(-1)", transformOrigin: "0 0" }}><Genangan x={0} y={0} u={maju01(t, 4.5, 0.7, halus)} w={520} /></div>
    <Muncul t={t} d={5.3} x={340} y={1060} w={340} h={110} z={7} sampai={6.3}><Plakat w={340} ukuran={54} merah>Mati total</Plakat></Muncul>
    {LEMBAR.map(([n, d, x, y], i) => { const pudar = maju01(t, 9.3 + i * 0.25, 0.9, lurus); return t < d ? null : <Benda key={n} z={4} p={{ ...lintasan(t, [[d, { x: 400, y: 1010, s: 0.3 }], [d + 0.45, { x, y, r: [-4, 0, 4][i], s: 1 }, 80]]), o: 1 - 0.72 * pudar }} w={290} h={300}><Lembar judul={n} w={290} h={300} baris={4} ukuran={50} /></Benda>; })}
    <Muncul t={t} d={8.75} x={330} y={1060} w={360} h={110} z={7}><Plakat w={360} ukuran={46}>Semua di Excel</Plakat></Muncul>
  </Adegan>
);

const Servis: React.FC<{ t: number }> = ({ t }) => (
  <Adegan t={t} dari={10.7} sampai={16.1} keluar="atas">
    <SariPanggung t={t} p={{ x: 90, y: 830 + 40 * maju01(t, 15.2, 0.4), s: 1.3, r: 3 * maju01(t, 15.2, 0.4) }} raut={t < 12.9 ? "biasa" : t < 15 ? "kaget" : "lelah"} lirik={0.9} lirikY={t > 15.2 ? 0.9 : 0.1} />
    <SariPanggung t={t + 0.9} p={{ x: 560, y: 830, s: 1.3 }} raut="biasa" lirik={-0.8} lirikY={t < 12.9 ? 0.8 : 0} kerudung="navy" atasan="krem" miring={t > 12.9 && t < 14.6 ? 5 * Math.sin(t * 8) : 0} />
    <MejaRendah y={1260} />
    <Muncul t={t} d={11.1} x={590} y={560} w={360} h={110} z={4} r={3}><Plakat w={360} ukuran={48}>Tukang servis</Plakat></Muncul>
    <Benda z={5} p={{ x: 330, y: 1160, s: 0.7 }} w={620} h={420} asal="0 0"><Laptop><Tabel hidup={0} /></Laptop></Benda>
    <svg width="210" height="210" viewBox="0 0 210 210" style={{ position: "absolute", left: 620, top: 1150, zIndex: 6, overflow: "visible", transform: `rotate(${12 * Math.sin(t * 7)}deg)`, transformOrigin: "20% 90%" }} aria-hidden><path d="M30 190 L120 100" stroke={warna.stabilo} strokeWidth="34" strokeLinecap="round" /><path d="M120 100 L186 34" stroke={warna.mailerTua} strokeWidth="14" strokeLinecap="round" /></svg>
    <Muncul t={t} d={12.95} x={60} y={690} w={560} h={120} z={6} r={-3}><Plakat w={560} h={120} ukuran={54} sorot>Belum tentu selamat</Plakat></Muncul>
  </Adegan>
);

/** Gelap total, lalu HP menyala dengan data yang sama. */
const Menyala: React.FC<{ t: number }> = ({ t }) => {
  const gelap = 0.82 * maju01(t, 16.6, 0.8) * (1 - maju01(t, 21.9, 0.6));
  const nyala = t > 19.75;
  return (
    <Adegan t={t} dari={16.15} sampai={23}>
      <MejaRendah y={1330} />
      <Benda z={2} p={{ x: 50, y: 960, s: 0.86 }} w={620} h={420} asal="0 0"><Laptop><Tabel hidup={0} /></Laptop></Benda>
      <SariPanggung t={t} p={{ x: 90, y: 570, s: 1.1 }} raut={nyala ? "senang" : "lelah"} lirik={nyala ? 0.9 : 0} lirikY={0.4} />
      <div style={{ position: "absolute", left: -100, top: -100, width: 1300, height: 2120, backgroundColor: "#070520", opacity: gelap, zIndex: 5 }} />
      {nyala ? <div style={{ position: "absolute", left: 380, top: 480, width: 760, height: 1000, zIndex: 6, opacity: maju01(t, 19.75, 0.3) * 0.5, background: `radial-gradient(closest-side, ${warna.navyTerang}, rgba(109,102,222,0))` }} /> : null}
      <Benda z={7} p={{ x: 560, y: 570, s: 1 + 0.06 * Math.sin(maju01(t, 19.75, 0.4, lurus) * Math.PI) }} w={400} h={820}>
        <HpMini w={400} h={820} nyala={nyala}>
          {nyala ? <>
            <div style={{ ...gayaSemiPadat, fontWeight: 700, height: 110, backgroundColor: warna.navy, color: warna.kertas, fontSize: 44, display: "flex", alignItems: "center", justifyContent: "center" }}>{t < 20.9 ? "Masuk" : "Toko Anda"}</div>
            {t < 20.9 ? <div style={{ padding: "120px 30px 0" }}>{[0, 1].map((i) => <div key={i} style={{ height: 84, borderRadius: 12, backgroundColor: warna.kertas, marginBottom: 24 }} />)}<TombolHP tinggi={92} style={{ fontSize: 42 }}>Login</TombolHP></div>
              : <div style={{ padding: "26px 22px" }}>{([["Orderan", "128", 21.05], ["Stok", "340 pcs", 21.5], ["Pelanggan", "86", 21.85]] as const).map(([n, v, d]) => <div key={n} style={{ ...gayaSemiPadat, backgroundColor: warna.kertas, borderRadius: 14, padding: "14px 22px 18px", marginBottom: 20, opacity: maju01(t, d, 0.2), transform: `translateY(${30 * (1 - taruh(t, d, 0.3))}px)` }}><div style={{ fontSize: 36, color: warna.tinta }}>{n}</div><div style={{ fontWeight: 800, fontSize: 62, lineHeight: 1.1, color: warna.navy }}>{v}</div></div>)}</div>}
          </> : null}
        </HpMini>
      </Benda>
      <Muncul t={t} d={22.05} x={80} y={1290} w={440} h={120} z={8} r={-3}><Plakat w={440} h={120} ukuran={58} sorot>Masih ada</Plakat></Muncul>
    </Adegan>
  );
};

const Unduh: React.FC<{ t: number }> = ({ t }) => {
  const buka = t > 25.9;
  const p = maju01(t, 27.25, 0.8, halus);
  return (
    <Adegan t={t} dari={23.05} sampai={28.25} masuk="bawah">
      <HpDi x={205} y={505} s={0.93}>
        <KepalaToko judul={buka ? "Backup & Restore Toko" : "Akun"} />
        <div style={{ padding: "26px 32px", position: "relative" }}>
          {!buka ? <>
            <KartuHp judul="Pengaturan Website" /><KartuHp judul="Manajemen Admin" /><KartuHp judul="Backup & Restore Toko" ukuran={40} aktif={t > 25.3} sorot={t > 25.3} />
            <div style={{ position: "absolute", left: 330, top: 390 }}><TitikKlik t={t} klik={25.75} /></div>
          </> : <>
            <KetHp>Salinan data toko Anda</KetHp>
            <TombolHP tinggi={124} style={{ marginTop: 26, fontSize: 44 }}>Unduh Backup Toko</TombolHP>
            <div style={{ position: "absolute", left: 300, top: 130 }}><TitikKlik t={t} klik={27.15} /></div>
            {t > 27.2 ? <><div style={{ height: 40, borderRadius: 20, backgroundColor: warna.mailerTua, marginTop: 36, overflow: "hidden" }}><div style={{ width: `${p * 100}%`, height: 40, backgroundColor: warna.navy }} /></div><KetHp style={{ marginTop: 16, color: p === 1 ? HIJAU : undefined, fontWeight: 700 }}>{p === 1 ? "Selesai diunduh" : "Mengunduh…"}</KetHp></> : null}
          </>}
        </div>
      </HpDi>
    </Adegan>
  );
};

/** Tiga kartu jadi satu berkas, masuk brankas, pintunya menutup. */
const Aman: React.FC<{ t: number }> = ({ t }) => {
  const KARTU = [["Produk", 28.6, 60], ["Orderan", 29.35, 375], ["Pelanggan", 30.0, 690]] as const;
  const jadi = t > 31.2;
  const tutup = maju01(t, 32.35, 0.55, cepat);
  return (
    <Adegan t={t} dari={28.3} sampai={33.75}>
      <MejaRendah y={1410} />
      {!jadi ? KARTU.map(([n, d, x], i) => <Benda key={n} z={5 + i} p={t < 30.75 ? { x, y: 570, s: taruh(t, d, 0.3), r: [-3, 0, 3][i] } : lintasan(t, [[30.75, { x, y: 570, r: [-3, 0, 3][i] }], [31.2, { x: 375, y: 570, r: 0 }]])} w={280} h={250}><Lembar judul={n} w={280} h={250} baris={3} ukuran={48} /></Benda>) : null}
      <Benda z={2} p={{ x: 280, y: 970 }} w={460} h={440}><Brankas buka={1 - tutup} putar={220 * maju01(t, 32.9, 0.6, halus)}>{t > 32.0 ? <div style={{ position: "absolute", left: 50, top: 40 }}><Berkas /></div> : null}</Brankas></Benda>
      {jadi && t <= 32.0 ? <Benda z={6} p={lintasan(t, [[31.2, { x: 410, y: 570, s: 1.1 }], [31.55, { x: 410, y: 570, s: 1.1 }], [32.0, { x: 410, y: 1064, s: 1 }, 30]])} w={200} h={220}><Berkas /></Benda> : null}
      <Muncul t={t} d={32.95} x={250} y={700} w={520} h={130} z={6}><Plakat w={520} h={130} ukuran={64} sorot>Tersimpan aman</Plakat></Muncul>
    </Adegan>
  );
};
const Berkas: React.FC = () => <div style={{ ...gayaSemiPadat, fontWeight: 800, width: 200, height: 220, borderRadius: 12, clipPath: "polygon(0 0, 72% 0, 100% 26%, 100% 100%, 0 100%)", backgroundColor: warna.stabilo, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "flex-end", paddingBottom: 30, boxSizing: "border-box", fontSize: 46, lineHeight: 1.1, color: warna.tinta }}><div style={{ width: 110, height: 12, borderRadius: 6, backgroundColor: warna.navy, marginBottom: 14 }} /><div style={{ width: 110, height: 12, borderRadius: 6, backgroundColor: warna.navy, marginBottom: 20 }} />Backup</div>;

const Penutup: React.FC<{ t: number }> = ({ t }) => (
  <Adegan t={t} dari={33.8}>
    <SariPanggung t={t} p={{ x: 350, y: 640, s: 1.35 }} raut="senang" lirik={Math.sin(t * 2)} lirikY={0.4} />
    <MejaRendah y={1070} />
    <Benda z={3} p={{ x: 60, y: 1010, s: 0.74 }} w={620} h={420} asal="0 0"><Laptop><Tabel hidup={1} /></Laptop></Benda>
    <Benda z={3} p={{ x: 730, y: 980, r: 3 * Math.sin(t * 2) }} w={210} h={370}><HpMini w={210} h={370}><div style={{ height: 70, backgroundColor: warna.navy }} /><div style={{ padding: 16 }}>{[0, 1, 2].map((i) => <div key={i} style={{ height: 62, borderRadius: 8, marginBottom: 14, backgroundColor: i ? warna.kertas : warna.stabilo }} />)}</div></HpMini></Benda>
    <Muncul t={t} d={34.9} x={560} y={1130} z={5} r={8 * Math.sin(t * 4)}><BulatTanya s={120}>?</BulatTanya></Muncul>
  </Adegan>
);

const EFEK: EfekSuara[] = [
  ["jatuh", 0.45, 0.44], ["salah", 1.05, 0.26], ["sedot", 2.95, 0.2], ["jatuh", 4.6, 0.44], ["salah", 5.25, 0.32], ["kertas", 6.5, 0.34], ["kertas", 7.4, 0.34, 1.1], ["kertas", 7.9, 0.34, 1.2], ["ketuk", 8.8, 0.3], ["sedot", 9.5, 0.26, 0.7], ["sedot", 10.7, 0.2], ["ketuk", 11.15, 0.26], ["salah", 13.0, 0.28], ["jatuh", 15.3, 0.24, 0.8],
  ["saklar", 16.65, 0.4], ["bip", 19.8, 0.4, 1.3], ["ketuk", 20.85, 0.36], ["ketuk", 21.1, 0.28, 1.2], ["ketuk", 21.55, 0.28, 1.3], ["ketuk", 21.9, 0.28, 1.4], ["cap", 22.1, 0.34], ["sedot", 23.05, 0.22], ["ketuk", 25.75, 0.44], ["ketuk", 27.15, 0.46], ["bip", 28.05, 0.3, 1.4], ["sedot", 28.3, 0.2], ["kertas", 28.65, 0.34], ["kertas", 29.4, 0.34, 1.1], ["kertas", 30.05, 0.34, 1.2], ["sedot", 30.8, 0.3, 1.2], ["ketuk", 32.0, 0.34, 0.8], ["cap", 32.9, 0.56, 0.8], ["sedot", 33.8, 0.2], ["bip", 34.95, 0.22, 1.3],
];

export const LaptopRusakDataIkutHilang: React.FC = () => (
  <RakitReels
    akhir={AKHIR} narasi="R90-laptop-rusak-data-ikut-hilang" ajakan={36.3} mundur={36.35} efek={EFEK}
    getar={(t) => sentakan(t, 0.5, 6) + sentakan(t, 4.65, 6) + sentakan(t, 32.9, 9)}
    judul={[
      [-1, 2.85, ["Laptop rusak, data", "toko ikut hilang?"], 108, "hilang?"],
      [3.33, 6.3, ["Ketumpahan kopi,", "mati total"]],
      [6.42, 10.6, ["Semua data", "ada di situ"]],
      [11.08, 14.9, ["Datanya belum", "tentu selamat"]],
      [15.0, 16.05, ["Sari", "langsung lemas"]],
      [16.53, 19.5, ["Datanya tidak", "disimpan di laptop"]],
      [19.65, 22.95, ["Login dari HP,", "masih ada"]],
      [23.43, 25.4, ["Mau pegang", "salinannya?"]],
      [25.5, 28.2, ["Klik Unduh", "Backup Toko"]],
      [28.68, 31.85, ["Semuanya jadi", "satu berkas"]],
      [31.95, 33.7, ["Simpan di", "tempat aman"]],
      [34.18, AKHIR + 1, ["Data toko Anda", "disimpan di mana?"]],
    ]}
  >
    {(t) => <><Hook t={t} /><Mati t={t} /><Servis t={t} /><Menyala t={t} /><Unduh t={t} /><Aman t={t} /><Penutup t={t} /></>}
  </RakitReels>
);
