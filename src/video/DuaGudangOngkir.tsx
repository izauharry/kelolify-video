/**
 * R62 · Gudangnya dua, ongkirnya hitung sendiri? — naskah: `naskah/R62-dua-gudang-ongkir-hitung-sendiri.md`.
 * Satu jam `t` (detik) mengikuti kata di narasi jadi. Kejutannya: dus dari dua bukit meluncur di tali seperti flying fox,
 * lalu dua ongkirnya mendarat menjadi satu angka.
 */
import { detik, gayaBadan, gayaJudul, gayaSemiPadat, tintaPudar, warna } from "../brand";
import { durasiDenganOutro } from "../komponen";
import { bahan, Benda, Hijab, Kalkulator, lintasan, maju01, taruh, TitikKlik } from "../komponen/analogi";
import { Centang, Gamis, KartuAngka, MejaRendah, Plakat, Sakelar } from "./reels/benda";
import { type EfekSuara, halus, KepalaToko, lurus, SariPanggung, sentakan, TombolHP } from "./reels/bersama";
import { Dus, Gudang } from "./reels/kumpulan";
import { Adegan, Debu, HpDi, KertasPesanan, RakitReels } from "./reels/panggung";

const AKHIR = 38.8;
export const DURASI_DUA_GUDANG = durasiDenganOutro(detik(AKHIR));

/** Dua bukit: puncaknya di (210, 960) dan (810, 960). */
const Bukit: React.FC<{ y?: number }> = ({ y = 940 }) => (
  <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }} aria-hidden>
    <path d={`M-400 1920 Q-180 ${y} 60 ${y} H360 Q470 ${y + 20} 560 1920 Z`} fill="#3A34A6" /><path d={`M60 ${y} H360 q14 0 14 10 H46 q0 -10 14 -10 Z`} fill="#9EB58A" />
    <path d={`M520 1920 Q600 ${y + 20} 690 ${y} H990 Q1240 ${y} 1500 1920 Z`} fill="#322C97" /><path d={`M690 ${y} H990 q14 0 14 10 H676 q0 -10 14 -10 Z`} fill="#9EB58A" />
  </svg>
);

const Hook: React.FC<{ t: number }> = ({ t }) => (
  <Adegan t={t} dari={-1} sampai={3.15}>
    <Bukit />
    <Benda p={{ x: 60, y: 674, s: 1 + 0.08 * Math.sin(maju01(t, 0.1, 0.4, lurus) * Math.PI) }} w={300} h={270} asal="50% 100%"><Gudang buka={1} /></Benda>
    <Benda p={{ x: 690, y: 674, s: 1 + 0.08 * Math.sin(maju01(t, 0.56, 0.4, lurus) * Math.PI) }} w={300} h={270} asal="50% 100%"><Gudang buka={1} atap="#574FCB" isi="olive" /></Benda>
    <SariPanggung t={t} p={{ x: 335, y: 940, s: 1.4 }} raut="lelah" lirik={0.9 * Math.sin(t * 3)} lirikY={-0.4} />
    <MejaRendah y={1330} />
    <Benda z={5} p={{ x: 280, y: 1210, r: -3, s: 1.05 }} w={460} h={230}><Kalkulator layar={t < 1.3 ? "18.000" : t < 2.1 ? "18.000+" : "18.000+14.000"} tekan={Math.floor(t * 4) % 9} /></Benda>
  </Adegan>
);

/** Stok di dua tempat, lalu ongkirnya dicek bolak-balik. */
const BolakBalik: React.FC<{ t: number }> = ({ t }) => {
  const cari = t > 8.1;
  const x = lintasan(t, [[10.3, { x: 330, y: 0 }], [11.3, { x: 70, y: 0 }], [12.2, { x: 70, y: 0 }], [13.0, { x: 690, y: 0 }]]).x;
  const jalan = (t > 10.3 && t < 11.3) || (t > 12.2 && t < 13.0);
  return (
    <Adegan t={t} dari={3.2} sampai={15.85} keluar="atas">
      <Bukit y={930} />
      <Benda p={{ x: 60, y: 664 }} w={300} h={270}><Gudang buka={taruh(t, 5.3, 0.5)} papan={t > 5.75 ? "Bandung" : undefined} /></Benda>
      <Benda p={{ x: 690, y: 664 }} w={300} h={270}><Gudang buka={taruh(t, 6.4, 0.5)} atap="#574FCB" isi="olive" papan={t > 6.95 ? "Solo" : undefined} /></Benda>
      {t > 5.3 ? <Benda z={3} p={{ x: 110, y: 760 + 40 * (1 - maju01(t, 5.35, 0.3)), s: taruh(t, 5.35, 0.35) }} w={190} h={215}><Gamis w={190} warnaKain="dusty" /></Benda> : null}
      {t > 6.4 ? <Benda z={3} p={{ x: 770, y: 820, s: 0.85 * taruh(t, 6.5, 0.35) }} w={150} h={118}><Hijab warnaKain="olive" /></Benda> : null}
      <SariPanggung t={t} p={{ x, y: 1010 - (jalan ? 18 * Math.abs(Math.sin(t * 11)) : 0), s: 1.2 }} raut={t < 8 ? "biasa" : t < 13.8 ? "kaget" : "lelah"} lirik={t < 5.6 ? -0.7 : t < 8 ? 0.8 : x < 300 ? -0.6 : 0.6} lirikY={-0.6} />
      <MejaRendah y={1370} />
      {cari ? <Benda z={5} p={{ x: 90 + 700 * (1 - maju01(t, 8.15, 0.35)), y: 1400, o: 1 - maju01(t, 13.7, 0.2) }} w={520} h={170}><KertasPesanan w={520} nama="Butik Aisyah" isi="2 gamis + 2 khimar" /></Benda> : null}
      {t > 11.5 ? <Benda z={6} p={{ x: 375, y: 960, r: -3, s: taruh(t, 11.55, 0.3) }} w={300} h={170}><KartuAngka judul="Ongkir Bandung" angka="18.000" w={300} h={170} ukuran={66} ukuranJudul={36} /></Benda> : null}
      {t > 12.9 ? <Benda z={6} p={{ x: 375, y: 1150, r: 2, s: taruh(t, 12.95, 0.3) }} w={300} h={170}><KartuAngka judul="Ongkir Solo" angka="14.000" w={300} h={170} ukuran={66} ukuranJudul={36} /></Benda> : null}
      {t > 13.7 ? <Benda z={8} p={{ x: 60, y: 1345 + 500 * (1 - taruh(t, 13.8, 0.35)), s: 1.1 }} w={460} h={230} asal="0 0"><Kalkulator layar={t < 14.4 ? "18.000+" : "18.000+14.000"} tekan={Math.floor(t * 6) % 9} /></Benda> : null}
    </Adegan>
  );
};

/** Setelan Multigudang, lalu dua dus meluncur. */
const Setelan: React.FC<{ t: number }> = ({ t }) => (
  <Adegan t={t} dari={15.9} sampai={22.3} masuk="bawah">
    <HpDi x={205} y={505} s={0.93}>
      <KepalaToko judul="Pengaturan Ekspedisi" />
      <div style={{ padding: "28px 32px", position: "relative" }}>
        <div style={{ height: 120, borderRadius: 14, backgroundColor: warna.kertas, display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 28px", ...gayaSemiPadat, fontWeight: 700, fontSize: 52, color: warna.tinta }}>Multigudang<Sakelar nyala={maju01(t, 17.15, 0.2)} /></div>
        {([["Gudang Utama", "Bandung", 17.5, "Gamis"], ["Gudang Solo", "Solo", 18.95, "Khimar"]] as const).map(([nama, kota, d, isi], i) => (
          <div key={nama} style={{ marginTop: 26, height: 232, boxSizing: "border-box", borderRadius: 14, backgroundColor: warna.kertas, padding: "24px 28px", opacity: maju01(t, d, 0.25), transform: `translateY(${40 * (1 - maju01(t, d, 0.3))}px)` }}>
            <div style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 50, color: warna.navy }}>{nama}</div>
            <div style={{ ...gayaBadan, fontSize: 38, color: tintaPudar(0.7), margin: "4px 0 14px" }}>{kota}</div>
            <div style={{ display: "inline-block", ...gayaSemiPadat, fontWeight: 700, fontSize: 42, padding: "6px 22px 10px", borderRadius: 10, backgroundColor: warna.stabilo, color: warna.tinta, transform: `scale(${taruh(t, 20.2 + i * 0.5, 0.3)})`, transformOrigin: "0 50%" }}>{isi} disimpan di sini</div>
          </div>
        ))}
        <TombolHP tinggi={112} style={{ marginTop: 30 }}>Tambah Gudang</TombolHP>
        <div style={{ position: "absolute", left: 530, top: 90 }}><TitikKlik t={t} klik={17.15} /></div>
        <div style={{ position: "absolute", left: 330, top: 750 }}><TitikKlik t={t} klik={18.8} /></div>
      </div>
    </HpDi>
  </Adegan>
);

const Luncur: React.FC<{ t: number }> = ({ t }) => {
  const u = maju01(t, 23.5, 1.25, halus);
  const tiba = t > 24.75;
  const gabung = maju01(t, 26.05, 0.35, halus);
  const dusKiri = { x: 210 + 210 * u, y: 760 + 330 * u + 60 * Math.sin(u * Math.PI) };
  const dusKanan = { x: 840 - 210 * u, y: 760 + 330 * u + 60 * Math.sin(u * Math.PI) };
  return (
    <Adegan t={t} dari={22.35} sampai={27.75}>
      <Bukit y={880} />
      <Benda p={{ x: 40, y: 616, s: 0.95 }} w={300} h={270} asal="50% 100%"><Gudang buka={maju01(t, 22.8, 0.5)} papan="Bandung" /></Benda>
      <Benda p={{ x: 710, y: 616, s: 0.95 }} w={300} h={270} asal="50% 100%"><Gudang buka={maju01(t, 22.8, 0.5)} atap="#574FCB" isi="olive" papan="Solo" /></Benda>
      <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{ position: "absolute", left: 0, top: 0 }} aria-hidden>
        <path d="M210 740 Q330 960 510 1080 M840 740 Q720 960 540 1080" fill="none" stroke={warna.mailerTua} strokeWidth="7" strokeLinecap="round" />
      </svg>
      <MejaRendah y={1330} />
      {t > 23.3 ? <>
        <Benda z={4} p={{ x: dusKiri.x - 75 - (tiba ? 40 * Math.min(1, (t - 24.75) * 4) : 0), y: dusKiri.y + (tiba ? 105 * Math.min(1, (t - 24.75) * 5) : 0), r: tiba ? 0 : 14 * Math.sin(t * 9) }} w={150} h={120} asal="50% -40%">{tiba ? null : <div style={{ position: "absolute", left: 72, top: -44, width: 6, height: 50, backgroundColor: bahan.logam }} />}<Dus teks="Gamis" /></Benda>
        <Benda z={4} p={{ x: dusKanan.x - 75 + (tiba ? 40 * Math.min(1, (t - 24.75) * 4) : 0), y: dusKanan.y + (tiba ? 105 * Math.min(1, (t - 24.75) * 5) : 0), r: tiba ? 0 : -14 * Math.sin(t * 9) }} w={150} h={120} asal="50% -40%">{tiba ? null : <div style={{ position: "absolute", left: 72, top: -44, width: 6, height: 50, backgroundColor: bahan.logam }} />}<Dus teks="Khimar" /></Benda>
      </> : null}
      <Debu x={400} y={1320} u={maju01(t, 24.95, 0.5, lurus)} /><Debu x={650} y={1320} u={maju01(t, 24.95, 0.5, lurus)} />
      {t > 24.2 && gabung < 1 ? <>
        <Benda z={6} p={{ x: 70 + 190 * gabung, y: 900, s: taruh(t, 24.3, 0.3) * (1 - 0.5 * gabung), o: 1 - gabung }} w={280} h={110}><Plakat w={280} h={110} ukuran={54}>Rp18.000</Plakat></Benda>
        <Benda z={6} p={{ x: 690 - 190 * gabung, y: 900, s: taruh(t, 24.3, 0.3) * (1 - 0.5 * gabung), o: 1 - gabung }} w={280} h={110}><Plakat w={280} h={110} ukuran={54}>Rp14.000</Plakat></Benda>
      </> : null}
      {gabung > 0.4 ? <Benda z={8} p={{ x: 225, y: 850, s: taruh(t, 26.2, 0.35) }} w={580} h={240}><KartuAngka judul="Total ongkir" angka="Rp32.000" w={580} h={240} ukuran={116} ukuranJudul={48} sorot /></Benda> : null}
    </Adegan>
  );
};

/** Layar reseller: dikirim dari dua gudang, tinggal pilih ekspedisi. */
const Pilih: React.FC<{ t: number }> = ({ t }) => {
  const pilih = t > 32.65;
  return (
    <Adegan t={t} dari={27.8} sampai={34.1}>
      <HpDi x={205} y={505} s={0.93}>
        <KepalaToko judul="Pilih Ekspedisi" />
        <div style={{ padding: "28px 30px", position: "relative" }}>
          <div style={{ borderRadius: 14, backgroundColor: warna.navyLembut, padding: "22px 26px 26px", ...gayaSemiPadat, fontWeight: 700, color: warna.tinta }}>
            <div style={{ fontSize: 40, color: tintaPudar(0.75) }}>Dikirim dari</div>
            <div style={{ fontSize: 50, lineHeight: 1.35 }}><span style={{ backgroundColor: t > 29.85 ? warna.stabilo : undefined, padding: "0 8px", marginLeft: -8 }}>Gudang Utama</span></div>
            <div style={{ fontSize: 50, lineHeight: 1.35 }}>dan <span style={{ backgroundColor: t > 30.8 ? warna.stabilo : undefined, padding: "0 8px" }}>Gudang Solo</span></div>
          </div>
          {([["Reguler", "2–3 hari", "Rp32.000"], ["Hemat", "4–6 hari", "Rp27.000"], ["Kargo", "5–7 hari", "Rp45.000"]] as const).map(([n, h, r], i) => (
            <div key={n} style={{ marginTop: 22, height: 156, boxSizing: "border-box", borderRadius: 14, backgroundColor: warna.kertas, border: `6px solid ${pilih && i === 0 ? warna.navy : warna.mailerTua}`, padding: "0 26px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <div><div style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 46, color: warna.tinta }}>{n}</div><div style={{ ...gayaBadan, fontSize: 36, color: tintaPudar(0.7) }}>{h}</div></div>
              <div style={{ display: "flex", alignItems: "center", gap: 16, ...gayaJudul, fontSize: 46, color: warna.navy }}>{r}{pilih && i === 0 ? <div style={{ transform: `scale(${taruh(t, 32.7, 0.3)})` }}><Centang s={58} /></div> : null}</div>
            </div>
          ))}
          <div style={{ position: "absolute", left: 250, top: 380 }}><TitikKlik t={t} klik={32.65} /></div>
        </div>
      </HpDi>
    </Adegan>
  );
};

/** Dua dus berangkat dari gudangnya masing-masing; kalkulator jadi pengganjal pintu. */
const Penutup: React.FC<{ t: number }> = ({ t }) => (
  <Adegan t={t} dari={34.15}>
    <Bukit y={980} />
    <Benda p={{ x: 60, y: 714 }} w={300} h={270}><Gudang buka={1} papan="Bandung" /></Benda>
    <Benda p={{ x: 690, y: 714 }} w={300} h={270}><Gudang buka={1} atap="#574FCB" isi="olive" papan="Solo" /></Benda>
    <Benda z={3} p={{ x: 130 - 420 * maju01(t, 35.4, 2.2, halus), y: 874 }} w={130} h={104}><Dus w={130} /></Benda>
    <Benda z={3} p={{ x: 800 + 420 * maju01(t, 35.4, 2.2, halus), y: 874 }} w={130} h={104}><Dus w={130} /></Benda>
    <SariPanggung t={t} p={{ x: 350, y: 960, s: 1.4 }} raut="senang" lirik={0.8 * Math.sin(t * 1.4)} lirikY={-0.2} />
    <MejaRendah y={1360} />
    <Benda z={5} p={{ x: 560, y: 1230, r: -9, s: 0.72 }} w={460} h={230} asal="50% 100%"><Kalkulator layar="" /></Benda>
  </Adegan>
);

const EFEK: EfekSuara[] = [
  ["ketuk", 0.1, 0.28], ["ketuk", 0.56, 0.32], ["ketuk", 1.3, 0.22, 1.4], ["ketuk", 2.1, 0.22, 1.5], ["sedot", 3.2, 0.2], ["saklar", 5.35, 0.3], ["ketuk", 5.8, 0.3], ["saklar", 6.45, 0.3], ["ketuk", 7.0, 0.3], ["kertas", 8.2, 0.36], ["langkah", 10.5, 0.3], ["langkah", 10.9, 0.3], ["ketuk", 11.6, 0.3], ["langkah", 12.35, 0.3], ["langkah", 12.7, 0.3], ["ketuk", 13.0, 0.3], ["jatuh", 13.95, 0.3], ["ketuk", 14.4, 0.24, 1.4], ["salah", 15.1, 0.2],
  ["sedot", 15.9, 0.22], ["saklar", 17.15, 0.44], ["ketuk", 18.8, 0.4], ["bip", 20.25, 0.2, 1.2], ["bip", 20.75, 0.2, 1.35], ["sedot", 22.35, 0.2], ["sedot", 23.5, 0.4, 0.7], ["jatuh", 24.9, 0.42], ["cap", 26.25, 0.4], ["bip", 26.4, 0.24, 1.3], ["sedot", 27.8, 0.2], ["ketuk", 29.9, 0.22], ["ketuk", 30.85, 0.22, 1.1], ["ketuk", 32.65, 0.42], ["bip", 32.75, 0.24, 1.3], ["sedot", 34.15, 0.2], ["sedot", 35.4, 0.2, 0.8],
];

export const DuaGudangOngkir: React.FC = () => (
  <RakitReels
    akhir={AKHIR} narasi="R62-dua-gudang-ongkir-hitung-sendiri" ajakan={36.34} mundur={36.4} efek={EFEK}
    getar={(t) => sentakan(t, 24.95, 8) + sentakan(t, 26.2, 6)}
    judul={[
      [-1, 3.1, ["Gudangnya dua,", "ongkirnya", "hitung sendiri?"], 88, "sendiri?"],
      [3.5, 8.0, ["Stoknya ada", "di dua tempat"]],
      [8.2, 10.2, ["Dipesan", "dua-duanya"]],
      [10.3, 13.75, ["Ongkirnya dicek", "dua kali"]],
      [13.86, 15.8, ["Lalu dijumlah", "sendiri"]],
      [16.3, 18.3, ["Di Kelolify,", "nyalakan Multigudang"]],
      [18.4, 22.25, ["Atur produk", "ada di mana"]],
      [22.6, 24.6, ["Waktu dia", "minta dikirim"]],
      [24.76, 27.7, ["Dua ongkir,", "satu total"]],
      [28.1, 31.65, ["Dikirim dari", "dua gudang"]],
      [31.8, 34.05, ["Tinggal pilih", "ekspedisinya"]],
      [34.4, AKHIR + 1, ["Stok Anda disimpan", "di berapa tempat?"]],
    ]}
  >
    {(t) => <><Hook t={t} /><BolakBalik t={t} /><Setelan t={t} /><Luncur t={t} /><Pilih t={t} /><Penutup t={t} /></>}
  </RakitReels>
);
