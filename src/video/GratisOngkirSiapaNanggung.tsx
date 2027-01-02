/**
 * R84 · Gratis ongkir, siapa nanggung? — naskah: `naskah/R84-gratis-ongkir-siapa-nanggung.md`.
 * Satu jam `t` (detik) mengikuti kata di narasi jadi. Kejutannya: bola ongkir menggelinding ke persimpangan; jalur Toko memotong
 * laba di Laba Rugi, jalur Ekspedisi masuk ke mobil kurir dan laba toko tidak berubah.
 */
import { detik, gayaJudul, gayaSemiPadat, tintaPudar, warna } from "../brand";
import { durasiDenganOutro } from "../komponen";
import { Benda, lintasan, maju01, MobilKurir, taruh, TitikKlik } from "../komponen/analogi";
import { KartuAngka, MejaRendah, MERAH, Plakat } from "./reels/benda";
import { type EfekSuara, halus, KepalaToko, lurus, rp, SariPanggung, sentakan, TombolHP } from "./reels/bersama";
import { angkaKe, KartuHp, Muncul } from "./reels/kas";
import { BarisData, CapDarat, Dus, LabelGantung, Lembar } from "./reels/kumpulan";
import { Bulatan, Dompet, KetHp } from "./reels/neraca";
import { Adegan, BulatTanya, HpDi, Isian, ketik, RakitReels } from "./reels/panggung";

const AKHIR = 42.85;
export const DURASI_GRATIS_ONGKIR = durasiDenganOutro(detik(AKHIR));

const Hook: React.FC<{ t: number }> = ({ t }) => (
  <Adegan t={t} dari={-1} sampai={2.55}>
    <Benda z={2} p={{ x: 90, y: 560, r: 5 * Math.sin(t * 3) }} w={430} h={300} asal="50% 0"><LabelGantung isi="Gratis Ongkir" w={430} ukuran={58} sorot /></Benda>
    <SariPanggung t={t} p={{ x: 560, y: 730, s: 1.35 }} raut="kaget" lirik={-0.8} lirikY={t < 1.2 ? -0.5 : 0.7} />
    <MejaRendah y={1170} />
    <Benda z={3} p={{ x: 90, y: 1090, r: 3 * Math.sin(t * 7), s: 1.1 }} w={380} h={260} asal="0 0"><Dompet label="Siapa bayar?" buka={0.5 + 0.5 * Math.sin(t * 3.4)} /></Benda>
  </Adegan>
);

/** Paket berjalan satu-satu, tiap paket dipotong Rp10.000; penghitung berlari sampai 40. */
const Jalan: React.FC<{ t: number }> = ({ t }) => {
  const n = Math.round(40 * maju01(t, 4.7, 2.7, halus));
  const geser = t * 460;
  return (
    <Adegan t={t} dari={2.6} sampai={9.1}>
      <Muncul t={t} d={3.0} x={110} y={550} w={800} h={130} z={3} sampai={4.4}><Plakat w={800} h={130} ukuran={60} sorot>Ongkir dipotong Rp10.000</Plakat></Muncul>
      <Muncul t={t} d={4.65} x={60} y={550} w={430} h={230} z={3}><KartuAngka judul="Paket" angka={n} w={430} h={230} ukuran={120} ukuranJudul={48} /></Muncul>
      <Muncul t={t} d={4.75} x={530} y={550} w={430} h={230} z={3}><KartuAngka judul="Potongan" angka={`−${rp(n * 10000)}`} w={430} h={230} ukuran={62} ukuranJudul={48} merah /></Muncul>
      <SariPanggung t={t} p={{ x: 360, y: 800, s: 1.15 }} raut={t < 7.3 ? "senang" : "kaget"} lirik={Math.sin(t * 4)} lirikY={0.8} />
      <MejaRendah y={1330} />
      <div style={{ position: "absolute", left: -140, top: 1180, width: 1400, height: 300, zIndex: 4 }}>
        {[0, 1, 2, 3, 4].map((i) => { const x = ((geser + i * 280) % 1400) - 80; return <div key={i} style={{ position: "absolute", left: x, top: 6 }}><Dus w={150} /><div style={{ ...gayaSemiPadat, fontWeight: 800, position: "absolute", left: -12, top: 64, padding: "2px 12px 4px", borderRadius: 8, backgroundColor: warna.stabilo, color: MERAH, fontSize: 34, whiteSpace: "nowrap" }}>−Rp10.000</div></div>; })}
        <div style={{ position: "absolute", left: 0, top: 148, width: 1400, height: 26, backgroundColor: warna.navyTerang, backgroundImage: `repeating-linear-gradient(90deg, rgba(255,255,255,0.35) 0 12px, transparent 12px 70px)`, backgroundPosition: `${geser}px 0` }} />
      </div>
    </Adegan>
  );
};

const Dari: React.FC<{ t: number }> = ({ t }) => (
  <Adegan t={t} dari={9.15} sampai={17.05} keluar="atas">
    <Muncul t={t} d={10.9} x={160} y={550} w={700} h={210} z={3}><KartuAngka judul="Ongkir dipotong" angka="Rp400.000" w={700} h={210} ukuran={104} ukuranJudul={48} merah sorot={t > 11.4 && t < 12.6} /></Muncul>
    <SariPanggung t={t} p={{ x: 330, y: 900, s: 1.35 }} raut={t < 12.6 ? "kaget" : "lelah"} lirik={t < 12.7 ? 0 : t < 14 ? -0.9 : t < 15.4 ? 0.9 : Math.sin(t * 5)} lirikY={0.1} miring={t > 15.8 ? 4 * Math.sin(t * 8) : 0} />
    <MejaRendah y={1340} />
    <Muncul t={t} d={12.75} x={60} y={830} w={330} h={120} z={4} r={-5}><Plakat w={330} h={120} ukuran={52}>Uang toko?</Plakat></Muncul>
    <Muncul t={t} d={14.1} x={620} y={830} w={340} h={120} z={4} r={5}><Plakat w={340} h={120} ukuran={39}>Promo ekspedisi?</Plakat></Muncul>
    <Muncul t={t} d={16.0} x={690} y={1060} z={5} r={10 * Math.sin(t * 6)}><BulatTanya s={150}>?</BulatTanya></Muncul>
  </Adegan>
);

const Form: React.FC<{ t: number }> = ({ t }) => {
  const eks = t > 23.95;
  const toko = t > 23.15 && !eks;
  return (
    <Adegan t={t} dari={17.1} sampai={24.85} masuk="bawah">
      <HpDi x={205} y={505} s={0.93}>
        <KepalaToko judul="Voucher Ongkir" />
        <div style={{ padding: "22px 32px", position: "relative" }}>
          <Isian label="Kode voucher" aktif={t > 18.7 && t < 19.9} isi={ketik(t, 18.9, 0.6, "ONGKIRHEMAT")} />
          <Isian label="Potongan ongkir" aktif={false} isi={t > 19.9 ? "Rp10.000" : ""} style={{ marginTop: 20 }} />
          <div style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 42, color: warna.navy, margin: "28px 0 16px", transform: `scale(${1 + 0.05 * Math.sin(maju01(t, 20.9, 0.5, lurus) * Math.PI)})`, transformOrigin: "0 50%" }}>Ditanggung siapa</div>
          {([["Toko", toko, 21.0], ["Ekspedisi", eks, 21.25]] as const).map(([n, p, d]) => <KartuHp key={n} judul={n} tinggi={118} muncul={taruh(t, d, 0.3)} aktif={p} sorot={p} kanan={<Bulatan pilih={p} />} />)}
          <div style={{ position: "absolute", left: 420, top: 480 }}><TitikKlik t={t} klik={23.1} /></div>
          <div style={{ position: "absolute", left: 420, top: 616 }}><TitikKlik t={t} klik={23.9} /></div>
        </div>
      </HpDi>
    </Adegan>
  );
};

/** Bola ongkir menggelinding di jalan bercabang: kiri ke Laba Rugi, kanan ke mobil kurir. */
const Bola: React.FC<{ x: number; y: number; r: number; isi: string }> = ({ x, y, r, isi }) => <div style={{ ...gayaJudul, position: "absolute", left: x - 65, top: y - 65, width: 130, height: 130, borderRadius: 65, backgroundColor: warna.stabilo, border: "8px solid #C9B000", boxSizing: "border-box", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 38, color: warna.tinta, transform: `rotate(${r}deg)`, zIndex: 4 }}>{isi}</div>;
const Simpang: React.FC<{ t: number }> = ({ t }) => {
  const a = maju01(t, 25.4, 1.5, halus);
  const b = maju01(t, 28.9, 1.5, halus);
  const jalur = (u: number, s: number) => { const k = Math.max(0, (u - 0.35) / 0.65); return { x: 510 + s * 250 * Math.sin((k * Math.PI) / 2), y: 560 + 110 * Math.min(1, u / 0.35) + 210 * k }; };
  const pa = jalur(a, -1); const pb = jalur(b, 1);
  return (
    <Adegan t={t} dari={24.9} sampai={32.05}>
      <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0, zIndex: 1 }} aria-hidden>
        {[-1, 1].map((s) => <path key={s} d={`M510 540 V670 Q${510 + s * 240} 690 ${510 + s * 250} 900`} fill="none" stroke={warna.navyTerang} strokeWidth="96" strokeLinecap="round" />)}
        {[-1, 1].map((s) => <path key={s} d={`M510 540 V670 Q${510 + s * 240} 690 ${510 + s * 250} 900`} fill="none" stroke={warna.navyLembut} strokeWidth="6" strokeDasharray="26 20" opacity="0.7" />)}
      </svg>
      <Muncul t={t} d={25.2} x={60} y={640} w={270} h={100} z={3}><Plakat w={270} h={100} ukuran={54} sorot={t > 25.3 && t < 28.7}>Toko</Plakat></Muncul>
      <Muncul t={t} d={25.35} x={690} y={640} w={270} h={100} z={3}><Plakat w={270} h={100} ukuran={48} sorot={t > 28.7}>Ekspedisi</Plakat></Muncul>
      {a < 1 && t > 25.2 ? <Bola {...pa} r={-a * 360} isi="400rb" /> : null}
      {b < 1 && t > 28.6 ? <Bola {...pb} r={b * 360} isi="400rb" /> : null}
      <Benda z={5} p={{ x: 50, y: 930, s: taruh(t, 26.6, 0.35) }} w={450} h={420}>
        <Lembar judul="Laba Rugi" w={450} h={420} ukuran={52}>
          <div style={{ height: 12 }} />
          <div style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 40, color: tintaPudar(0.8) }}>Potongan ongkir</div>
          <div style={{ ...gayaJudul, fontSize: 60, color: MERAH, backgroundColor: t > 27.9 ? warna.stabilo : undefined, whiteSpace: "nowrap" }}>−{rp(angkaKe(t, 27.0, 0.6, 0, 400000))}</div>
          <BarisData kiri="Laba toko" kanan="turun" ukuran={42} tinggi={90} style={{ marginTop: 14, opacity: maju01(t, 28.1, 0.3) }} />
        </Lembar>
      </Benda>
      <Benda z={5} p={{ x: 540, y: 980 - 8 * Math.abs(Math.sin(t * 14)) * (t > 30.4 ? 1 : 0), s: 0.74 * taruh(t, 28.5, 0.35) }} w={560} h={320} asal="0 0"><MobilKurir putar={t * 200} /></Benda>
      <MejaRendah y={1390} />
      <Muncul t={t} d={30.5} x={530} y={1250} w={430} h={110} z={6}><Plakat w={430} ukuran={46} sorot>Laba toko tetap</Plakat></Muncul>
    </Adegan>
  );
};

const Kuota: React.FC<{ t: number }> = ({ t }) => (
  <Adegan t={t} dari={32.1} sampai={37.6} masuk="bawah">
    <HpDi x={205} y={505} s={0.93}>
      <KepalaToko judul="Voucher Ongkir" />
      <div style={{ padding: "22px 32px", position: "relative" }}>
        <Isian label="Kuota" aktif={t > 32.3 && t < 33.2} isi={ketik(t, 32.5, 0.3, "40")} />
        <Isian label="Minimal belanja" aktif={t > 33.2 && t < 34.4} isi={ketik(t, 33.35, 0.6, "Rp300.000")} style={{ marginTop: 22 }} />
        <TombolHP tinggi={112} style={{ marginTop: 30 }}>{t > 35.1 ? "Tersimpan" : "Simpan"}</TombolHP>
        <div style={{ position: "absolute", left: 300, top: 420 }}><TitikKlik t={t} klik={35.0} /></div>
        {t > 35.5 ? <div style={{ marginTop: 34, opacity: maju01(t, 35.5, 0.3) }}>
          <div style={{ ...gayaSemiPadat, fontWeight: 700, display: "flex", justifyContent: "space-between", fontSize: 40, color: warna.tinta }}><span>Terpakai</span><span>{Math.round(40 * maju01(t, 35.6, 1.0, halus))} dari 40</span></div>
          <div style={{ height: 40, borderRadius: 20, backgroundColor: warna.mailerTua, marginTop: 14, overflow: "hidden" }}><div style={{ width: `${100 * maju01(t, 35.6, 1.0, halus)}%`, height: 40, backgroundColor: warna.navy }} /></div>
          <KetHp style={{ marginTop: 16 }}>Habis, voucher berhenti sendiri</KetHp>
        </div> : null}
      </div>
    </HpDi>
    <div style={{ position: "absolute", left: 440, top: 1345, zIndex: 8 }}><CapDarat t={t} pada={36.75} ukuran={66}>Ada batasnya</CapDarat></div>
  </Adegan>
);

const Penutup: React.FC<{ t: number }> = ({ t }) => (
  <Adegan t={t} dari={37.65}>
    <SariPanggung t={t} p={{ x: 340, y: 660, s: 1.45 }} raut="senang" lirik={Math.sin(t * 1.6)} lirikY={0.3} />
    <MejaRendah y={1140} />
    <Benda z={3} p={lintasan(t, [[37.7, { x: 70, y: 1090 }], [38.1, { x: 70, y: 1090 }]])} w={380} h={260} asal="0 0"><Dompet label="Toko" buka={0.5 + 0.5 * Math.sin(t * 2.4)} /></Benda>
    <Benda z={3} p={{ x: 540, y: 1100, s: 0.74 }} w={560} h={320} asal="0 0"><MobilKurir putar={t * 200} /></Benda>
    <Muncul t={t} d={38.7} x={455} y={1190} z={5} r={9 * Math.sin(t * 4)}><BulatTanya s={110}>?</BulatTanya></Muncul>
  </Adegan>
);

const EFEK: EfekSuara[] = [
  ["bip", 0.2, 0.26, 1.2], ["salah", 1.3, 0.2], ["sedot", 2.6, 0.2], ["cap", 3.05, 0.34], ["ketuk", 4.7, 0.3], ["ketuk", 5.2, 0.24, 1.2], ["ketuk", 5.7, 0.24, 1.25], ["ketuk", 6.2, 0.24, 1.3], ["ketuk", 6.7, 0.24, 1.35], ["bip", 7.3, 0.3], ["sedot", 9.15, 0.2], ["cap", 10.95, 0.4], ["ketuk", 12.8, 0.34], ["ketuk", 14.15, 0.34, 1.2], ["bip", 16.05, 0.26, 0.9],
  ["sedot", 17.1, 0.22], ["ketuk", 18.95, 0.24, 1.3], ["ketuk", 19.3, 0.24, 1.3], ["ketuk", 21.0, 0.24], ["ketuk", 21.3, 0.24, 1.2], ["ketuk", 23.1, 0.44], ["ketuk", 23.9, 0.44, 1.1], ["sedot", 24.9, 0.2], ["sedot", 25.5, 0.3, 0.8], ["jatuh", 26.85, 0.44], ["salah", 27.9, 0.26], ["sedot", 29.0, 0.3, 0.9], ["ketuk", 30.35, 0.4, 0.8], ["bip", 30.6, 0.32, 1.3], ["sedot", 32.1, 0.22], ["ketuk", 32.6, 0.24, 1.3], ["ketuk", 33.5, 0.24, 1.3], ["ketuk", 35.0, 0.44], ["cap", 36.85, 0.5], ["sedot", 37.65, 0.2], ["bip", 38.75, 0.22, 1.3],
];

export const GratisOngkirSiapaNanggung: React.FC = () => (
  <RakitReels
    akhir={AKHIR} narasi="R84-gratis-ongkir-siapa-nanggung" ajakan={40.3} mundur={40.35} efek={EFEK}
    getar={(t) => sentakan(t, 26.85, 7) + sentakan(t, 36.9, 7)}
    judul={[
      [-1, 2.5, ["Gratis ongkir,", "siapa nanggung?"], 112, "nanggung?"],
      [2.98, 6.3, ["Ongkir dipotong", "10 ribu"]],
      [6.45, 9.05, ["Ramai,", "40 paket jalan"]],
      [9.53, 12.5, ["400 ribu itu", "dari mana?"]],
      [12.66, 15.9, ["Uang toko atau", "promo ekspedisi?"]],
      [16.0, 17.0, ["Sudah", "lupa"]],
      [17.48, 20.1, ["Di Kelolify, buat", "Voucher Ongkir"]],
      [20.3, 24.8, ["Pilih yang", "menanggung"]],
      [25.28, 28.6, ["Toko: masuk", "Laba Rugi"]],
      [28.75, 32.0, ["Ekspedisi: laba", "tidak berkurang"]],
      [32.48, 37.5, ["Atur kuota dan", "minimal belanja"]],
      [38.03, AKHIR + 1, ["Promo ongkir terakhir,", "habis berapa?"]],
    ]}
  >
    {(t) => <><Hook t={t} /><Jalan t={t} /><Dari t={t} /><Form t={t} /><Simpang t={t} /><Kuota t={t} /><Penutup t={t} /></>}
  </RakitReels>
);
