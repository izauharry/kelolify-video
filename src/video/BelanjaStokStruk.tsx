/**
 * R67 · Belanja stok, struknya ke mana? — naskah: `naskah/R67-belanja-stok-struknya-ke-mana.md`.
 * Satu jam `t` (detik) mengikuti kata di narasi jadi. Kejutannya: dompet Sari menggembung oleh struk sampai meletus,
 * lalu satu struk membelah jadi tiga dan hinggap di stok, kas, dan modal.
 */
import { detik, gayaBadan, gayaJudul, gayaSemiPadat, tintaPudar, warna } from "../brand";
import { durasiDenganOutro, Kertas } from "../komponen";
import { Benda, Kalender, lintasan, maju01, StrukMungil, taruh, TitikKlik, Uang } from "../komponen/analogi";
import { Centang, KartuAngka, Lipatan, MejaRendah, Plakat } from "./reels/benda";
import { ChatBesar, type EfekSuara, halus, KepalaToko, lurus, SariPanggung, sentakan, TombolHP } from "./reels/bersama";
import { HpMini, LabelGantung } from "./reels/kumpulan";
import { Adegan, Debu, HpDi, Isian, ketik, RakitReels } from "./reels/panggung";

const AKHIR = 38.0;
export const DURASI_BELANJA_STOK = durasiDenganOutro(detik(AKHIR));

/** Dompet kulit, 560 × 360. `gemuk` 0..1 = menggembung dan struknya menyembul. */
const Dompet: React.FC<{ gemuk: number; t?: number }> = ({ gemuk, t = 0 }) => {
  const g = gemuk;
  const atas = 110 - 70 * g;
  const bawah = 330 + 26 * g;
  return (
    <div style={{ position: "relative", width: 560, height: 360 }}>
      {Array.from({ length: 11 }, (_, i) => i / 10 < g * 1.05 ? (
        <div key={i} style={{ position: "absolute", left: 20 + i * 40, top: atas - 150 + 34 * Math.abs(i - 5) * 0.55 + 7 * Math.sin(i * 2.7), transform: `rotate(${(i - 5) * 9 + 1.6 * Math.sin(t * 5 + i)}deg) scale(0.72)`, transformOrigin: "50% 100%" }}><StrukMungil /></div>
      ) : null)}
      <svg width="560" height="360" viewBox="0 0 560 360" style={{ position: "absolute", inset: 0, overflow: "visible" }} aria-hidden>
        <ellipse cx="280" cy={bawah + 4} rx={276 + 20 * g} ry="14" fill="rgba(8,6,40,0.45)" />
        <path d={`M14 ${atas + 30} Q280 ${atas - 50 * g} 546 ${atas + 30} Q${560 + 34 * g} ${(atas + bawah) / 2} 546 ${bawah - 16} Q280 ${bawah + 22 * g} 14 ${bawah - 16} Q${-34 * g} ${(atas + bawah) / 2} 14 ${atas + 30} Z`} fill="#8A5A36" stroke="#6B4226" strokeWidth="7" />
        <path d={`M34 ${atas + 52} Q280 ${atas - 26 * g + 6} 526 ${atas + 52} M34 ${bawah - 36} Q280 ${bawah} 526 ${bawah - 36}`} fill="none" stroke="#D9B48C" strokeWidth="5" strokeDasharray="16 12" />
        <path d={`M560 ${(atas + bawah) / 2 - 40} H400 a40 40 0 0 0 0 80 H560 Z`} fill="#6B4226" /><circle cx="408" cy={(atas + bawah) / 2} r="17" fill={warna.stabilo} stroke="#B59A00" strokeWidth="4" />
      </svg>
    </div>
  );
};

const Hook: React.FC<{ t: number }> = ({ t }) => (
  <Adegan t={t} dari={-1} sampai={2.7}>
    <SariPanggung t={t} p={{ x: 350, y: 600, s: 1.3 }} raut="kaget" lirikY={0.9} lirik={0.3 * Math.sin(t * 3)} />
    <MejaRendah y={1180} />
    <Benda z={3} p={{ x: 232, y: 1020 + 40, s: 1.3 + 0.03 * Math.sin(t * 6), r: 1.4 * Math.sin(t * 4) }} w={560} h={360} asal="50% 100%"><Dompet gemuk={1} t={t} /></Benda>
  </Adegan>
);

const Belanja: React.FC<{ t: number }> = ({ t }) => (
  <Adegan t={t} dari={2.75} sampai={9.1}>
    <SariPanggung t={t} p={{ x: 380, y: 860, s: 1.25 }} raut="senang" lirik={t < 6.6 ? -0.7 : t < 7.5 ? -0.5 : 0.8} lirikY={0.3} />
    <MejaRendah y={1240} />
    {[0, 1].map((i) => <Benda key={i} z={2} p={lintasan(t, [[3.5 + i * 0.3, { x: -360, y: 1000 }], [3.95 + i * 0.3, { x: 60 + i * 20, y: 1138 - i * 130 }]])} w={270} h={130}><Lipatan n={5} w={270} tebal={26} warnaKain={i ? "sage" : "mocca"} /></Benda>)}
    {t > 3.9 ? <Benda z={3} p={{ x: 70, y: 540, s: taruh(t, 4.0, 0.3) }} w={330} h={190}><KartuAngka judul="Khimar" angka="20 pcs" w={330} h={190} ukuran={84} /></Benda> : null}
    {t > 4.7 ? <Benda z={3} p={{ x: 430, y: 540, s: taruh(t, 4.8, 0.3) }} w={520} h={190}><KartuAngka judul="Total belanja" angka="Rp1.040.000" w={520} h={190} ukuran={80} sorot /></Benda> : null}
    {t > 6.6 ? <>
      <Benda z={4} p={{ x: 120 + 500 * (1 - taruh(t, 6.7, 0.35)) * -1, y: 1270, s: 1.3 }} w={220} h={120} asal="0 0"><div style={{ position: "relative" }}><div style={{ position: "absolute", left: 14, top: -14 }}><Uang nominal="100.000" /></div><Uang nominal="100.000" /></div></Benda>
      <Benda z={4} p={{ x: 90, y: 1450 - 20, s: taruh(t, 6.9, 0.3) }} w={370} h={80}><Plakat w={370} h={80} ukuran={42}>Tunai Rp520.000</Plakat></Benda>
    </> : null}
    {t > 7.4 ? <>
      <Benda z={4} p={{ x: 700 + 500 * (1 - taruh(t, 7.6, 0.35)), y: 1060, r: 4 }} w={190} h={330}><HpMini w={190} h={330}><div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 18, marginTop: 70 }}><Centang s={90} /><div style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 32, color: warna.tinta }}>Terkirim</div></div></HpMini></Benda>
      <Benda z={5} p={{ x: 520, y: 1430, s: taruh(t, 7.8, 0.3) }} w={430} h={80}><Plakat w={430} h={80} ukuran={42}>Transfer Rp520.000</Plakat></Benda>
    </> : null}
  </Adegan>
);

/** Dompetnya makin gembung, lalu meletus. */
const Meletus: React.FC<{ t: number }> = ({ t }) => {
  const LEDAK = 14.1;
  const g = 0.35 + 0.45 * maju01(t, 9.95, 0.6) + 0.2 * maju01(t, 12.6, 1.3, halus);
  const dor = t > LEDAK;
  const d = Math.max(0, t - LEDAK);
  return (
    <Adegan t={t} dari={9.15} sampai={15.15} keluar="atas">
      <SariPanggung t={t} p={{ x: 560, y: 790, s: 1.35 }} raut={dor ? "kaget" : t < 11.4 ? "biasa" : "lelah"} lirik={-0.7} lirikY={dor ? -0.6 : 0.6} />
      <MejaRendah y={1240} />
      {t < 9.95 + 0.35 ? <Benda z={2} p={lintasan(t, [[9.4, { x: 700, y: 560, r: 14 }], [10.1, { x: 250, y: 900, r: -6, s: 0.7 }, 80]])} w={190} h={270}><StrukMungil /></Benda> : null}
      <Benda z={3} p={{ x: 95, y: 940 + 20, s: 1.0 + (t > 12.6 && !dor ? 0.05 * Math.sin(t * 24) * (t - 12.6) * 0.5 : 0) }} w={560} h={360} asal="50% 100%"><Dompet gemuk={dor ? Math.max(0, 1 - d * 5) * 0.9 : g} t={t} /></Benda>
      {t > 11.4 && !dor ? <Benda z={5} p={{ x: 90, y: 540, s: taruh(t, 11.5, 0.3) }} w={640} h={140} asal="20% 100%"><ChatBesar w={640} ukuran={52} pesan="Modalnya berapa, Kak?" /></Benda> : null}
      {t > 13.2 ? <Benda z={9} p={{ x: 400, y: 1320, s: taruh(t, 13.35, 0.3) }} w={550} h={130} asal="70% 0%"><ChatBesar w={550} ukuran={52} pesan="Kira-kira 50 ribuan" /></Benda> : null}
      {dor ? Array.from({ length: 14 }, (_, i) => {
        const a = (-165 + i * 11.5) * (Math.PI / 180);
        const v = 1150 + (i % 4) * 220;
        return <Benda key={i} z={7} p={{ x: 250 + Math.cos(a) * v * d, y: 980 + Math.sin(a) * v * d + 1000 * d * d, r: (i % 2 ? 1 : -1) * 220 * d + i * 20, s: 0.62 }} w={190} h={270}><StrukMungil /></Benda>;
      }) : null}
      <Debu x={330} y={1020} u={maju01(t, LEDAK, 0.55, lurus)} besar={3} />
    </Adegan>
  );
};

const Form: React.FC<{ t: number }> = ({ t }) => (
  <Adegan t={t} dari={15.2} sampai={22.0} masuk="bawah">
    <HpDi x={205} y={505} s={0.93}>
      <KepalaToko judul={t < 17.2 ? "Pembelian Stok" : "Beli Stok"} />
      <div style={{ padding: "24px 32px", position: "relative" }}>
        {t < 17.2 ? <>
          {["Khimar Zola", "Gamis Raya"].map((n, i) => <div key={n} style={{ height: 130, borderRadius: 14, marginBottom: 20, backgroundColor: warna.kertas, padding: "20px 26px", boxSizing: "border-box", ...gayaSemiPadat, fontWeight: 700, fontSize: 44, color: warna.tinta }}>{n}<div style={{ ...gayaBadan, fontWeight: 500, fontSize: 34, color: tintaPudar(0.7) }}>{["12 Desember", "3 Desember"][i]}</div></div>)}
          <TombolHP tinggi={116}>Beli Stok</TombolHP>
          <div style={{ position: "absolute", left: 330, top: 380 }}><TitikKlik t={t} klik={17.15} /></div>
        </> : <>
          <div style={{ display: "flex", gap: 20 }}>
            <Isian style={{ width: 200 }} label="Jumlah" aktif={t > 17.7 && t < 18.9} isi={ketik(t, 18.0, 0.25, "20")} />
            <Isian style={{ flex: 1 }} label="Harga beli / pcs" aktif={t > 18.9 && t < 20} isi={ketik(t, 19.05, 0.45, "Rp52.000")} />
          </div>
          <div style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 46, color: warna.navy, margin: "34px 0 6px" }}>Sumber Dana</div>
          {([["Kas", 20.1], ["Rekening toko", 20.55]] as const).map(([n, d]) => <div key={n} style={{ height: 112, marginTop: 16, borderRadius: 14, backgroundColor: warna.kertas, display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 24px", ...gayaSemiPadat, fontWeight: 700, fontSize: 42, color: warna.tinta, whiteSpace: "nowrap", transform: `scale(${taruh(t, d, 0.3)})` }}>{n}<span style={{ color: warna.navy }}>Rp520.000</span></div>)}
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", margin: "28px 0", ...gayaJudul, fontSize: 54, color: warna.tinta, opacity: maju01(t, 20.9, 0.3) }}><span>Total</span><span style={{ backgroundColor: warna.stabilo, padding: "2px 14px 8px", borderRadius: 8 }}>Rp1.040.000</span></div>
          <TombolHP tinggi={112}>Simpan Pembelian</TombolHP>
          <div style={{ position: "absolute", left: 330, top: 750 }}><TitikKlik t={t} klik={21.85} /></div>
        </>}
      </div>
    </HpDi>
  </Adegan>
);

/** Struk membelah jadi tiga. */
const Tiga: React.FC<{ t: number }> = ({ t }) => {
  const baris = [
    { d: 22.85, y: 540, judul: "Stok khimar", angka: "+20 pcs", ikon: <div style={{ paddingTop: 30 }}><Lipatan n={5} w={200} tebal={28} warnaKain="mocca" /></div> },
    { d: 24.05, y: 830, judul: "Uang keluar", angka: "−Rp1.040.000", ikon: <div style={{ paddingTop: 34, marginLeft: -6 }}><Uang nominal="100.000" /></div> },
    { d: 25.45, y: 1120, judul: "Modal per pcs", angka: "Rp52.000", ikon: <div style={{ paddingTop: 54, marginLeft: -14 }}><LabelGantung sorot isi="Modal" w={226} ukuran={52} /></div> },
  ];
  return (
    <Adegan t={t} dari={22.05} sampai={28.0}>
      {baris.map((b, i) => {
        const tiba = t > b.d + 0.35;
        const p = lintasan(t, [[22.35, { x: 415, y: 820, s: 1.5 }], [22.6, { x: 415 + (i - 1) * 230, y: 820, s: 1.1, r: (i - 1) * 8 }], [22.84, { x: 415 + (i - 1) * 230, y: 1150, s: 1.1, r: (i - 1) * 8 }], [Math.max(22.85, b.d - 0.1), { x: 415 + (i - 1) * 230, y: 1150 + 10 * Math.sin(t * 5 + i), s: 1.1, r: (i - 1) * 8 }], [b.d + 0.35, { x: 90, y: b.y - 10, s: 0.5, r: 0 }, 60]]);
        return (
          <div key={b.judul}>
            <div style={{ position: "absolute", left: 70, top: b.y, width: 880, height: 256, borderRadius: 20, backgroundColor: warna.kertas, boxShadow: "0 26px 40px -18px rgba(8,6,40,0.85)", opacity: maju01(t, b.d - 0.05, 0.3), transform: `translateX(${200 * (1 - maju01(t, b.d - 0.05, 0.35))}px)`, display: "flex", alignItems: "center", gap: 46, padding: "0 46px", boxSizing: "border-box" }}>
              <div style={{ width: 210, height: 200, flexShrink: 0, opacity: tiba ? 1 : 0, transform: `scale(${taruh(t, b.d + 0.35, 0.3)})` }}>{b.ikon}</div>
              <div style={{ whiteSpace: "nowrap" }}><div style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 48, color: tintaPudar(0.8) }}>{b.judul}</div><div style={{ ...gayaJudul, fontSize: 70, lineHeight: 1.25, color: warna.navy, opacity: tiba ? 1 : 0 }}>{b.angka}</div></div>
            </div>
            {!tiba ? <Benda z={5} p={p} w={190} h={270}><StrukMungil /></Benda> : null}
          </div>
        );
      })}
    </Adegan>
  );
};

/** Struknya difoto, bulan depan masih ada. */
const Foto: React.FC<{ t: number }> = ({ t }) => {
  const kilat = t > 28.45 && t < 28.85 ? 1 - (t - 28.45) / 0.4 : 0;
  const simpan = maju01(t, 28.97, 0.6, halus);
  const nanti = maju01(t, 30.4, 0.45);
  return (
    <Adegan t={t} dari={28.05} sampai={33.0}>
      <Benda p={{ x: 80, y: 540 }} w={600} h={720}>
        <Kertas style={{ width: 600, height: 720, boxSizing: "border-box", padding: "34px 40px" }}>
          <div style={{ ...gayaJudul, fontSize: 56, color: warna.navy, whiteSpace: "nowrap" }}>Pembelian Stok</div>
          <div style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 42, color: warna.tinta, marginTop: 12 }}>20 khimar · Rp1.040.000</div>
          <div style={{ marginTop: 26, height: 470, borderRadius: 14, border: `6px dashed ${simpan > 0.9 ? warna.navy : tintaPudar(0.35)}`, boxSizing: "border-box", padding: "18px 24px", position: "relative" }}>
            <div style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 42, color: tintaPudar(0.8) }}>Bukti Belanja</div>
            {simpan >= 1 ? <div style={{ position: "absolute", left: 160, top: 100, transform: `scale(${1.15 + 0.1 * Math.sin(maju01(t, 31.7, 0.5, lurus) * Math.PI)})` }}><StrukMungil /></div> : null}
            {t > 31.6 ? <div style={{ position: "absolute", right: 20, bottom: 20, transform: `scale(${taruh(t, 31.7, 0.3)})` }}><Centang s={110} /></div> : null}
          </div>
        </Kertas>
      </Benda>
      {simpan < 1 ? <Benda z={6} p={lintasan(t, [[28.97, { x: 740, y: 655, s: 1 }], [29.57, { x: 290, y: 830, s: 1.15 }, 90]])} w={190} h={270}><StrukMungil /></Benda> : null}
      {nanti < 1 ? <Benda z={7} p={{ x: 715 + 600 * nanti, y: 590, r: 3 }} w={240} h={400}><div style={{ width: 240, height: 400, boxSizing: "border-box", backgroundColor: simpan > 0 ? warna.mailer : "transparent", border: `16px solid ${warna.tinta}`, borderRadius: 34, boxShadow: "0 24px 40px -14px rgba(8,6,40,0.85)" }} /></Benda> : null}
      {nanti > 0 ? <Benda z={5} p={{ x: 735 + 500 * (1 - nanti), y: 620, s: 1.2 }} w={190} h={210}><Kalender kepala="BULAN" kini={{ hari: "Jan" }} berikut={{ hari: "Feb" }} sobek={maju01(t, 30.95, 0.5)} /></Benda> : null}
      <SariPanggung t={t} p={{ x: 660, y: 1060, s: 1.15 }} raut={t < 31.6 ? "biasa" : "senang"} lirik={-0.7} lirikY={-0.4} />
      <MejaRendah y={1400} />
      <div style={{ position: "absolute", left: -200, top: -100, width: 1500, height: 2200, zIndex: 20, backgroundColor: "#fff", opacity: 0.75 * kilat }} />
    </Adegan>
  );
};

const Penutup: React.FC<{ t: number }> = ({ t }) => (
  <Adegan t={t} dari={33.05}>
    <SariPanggung t={t} p={{ x: 340, y: 680, s: 1.55 }} raut="senang" lirikY={0.7} lirik={0.3 * Math.sin(t * 1.5)} />
    <MejaRendah y={1180} />
    <Benda z={3} p={{ x: 230, y: 990 + 70, s: 1.0, r: -2 }} w={560} h={360} asal="50% 100%"><Dompet gemuk={0} /></Benda>
  </Adegan>
);

const EFEK: EfekSuara[] = [
  ["kertas", 0.1, 0.4], ["kertas", 1.05, 0.4, 1.2], ["sedot", 2.75, 0.2], ["jatuh", 3.9, 0.3], ["jatuh", 4.2, 0.3, 1.1], ["ketuk", 4.85, 0.34], ["kertas", 6.75, 0.34], ["bip", 7.7, 0.28, 1.2], ["sedot", 9.15, 0.2], ["kertas", 9.95, 0.4], ["bip", 11.5, 0.26], ["bip", 13.35, 0.24, 1.2], ["sedot", 13.0, 0.3, 0.6], ["cap", 14.1, 0.6, 0.7], ["kertas", 14.2, 0.5], ["kertas", 14.4, 0.4, 1.2],
  ["sedot", 15.2, 0.22], ["ketuk", 17.15, 0.4], ["ketuk", 18.05, 0.24, 1.3], ["ketuk", 19.15, 0.24, 1.3], ["ketuk", 20.15, 0.3], ["ketuk", 20.6, 0.3, 1.1], ["ketuk", 21.85, 0.44], ["sedot", 22.05, 0.2], ["kertas", 22.4, 0.44, 1.2], ["jatuh", 23.2, 0.3], ["jatuh", 24.4, 0.3, 1.1], ["jatuh", 25.8, 0.3, 1.2], ["sedot", 28.05, 0.2], ["saklar", 28.45, 0.5, 1.3], ["kertas", 29.1, 0.36], ["kertas", 31.0, 0.4], ["bip", 31.75, 0.28, 1.3], ["sedot", 33.05, 0.2], ["jatuh", 33.5, 0.2, 1.3],
];

export const BelanjaStokStruk: React.FC = () => (
  <RakitReels
    akhir={AKHIR} narasi="R67-belanja-stok-struknya-ke-mana" ajakan={35.7} mundur={35.75} efek={EFEK}
    getar={(t) => sentakan(t, 14.1, 16)}
    judul={[
      [-1, 2.65, ["Belanja stok,", "struknya ke mana?"], 104, "struknya"],
      [3.0, 6.55, ["Belanja", "20 khimar"]],
      [6.69, 9.05, ["Separuh tunai,", "separuh transfer"]],
      [9.4, 11.3, ["Struknya", "di dompet"]],
      [11.46, 15.1, ["Modalnya cuma", "kira-kira"]],
      [15.6, 17.6, ["Di Kelolify, buka", "Pembelian Stok"]],
      [17.75, 19.9, ["Isi jumlah", "dan harga beli"]],
      [19.99, 21.95, ["Uangnya", "dari mana"]],
      [22.3, 27.95, ["Sekali simpan,", "tiga tercatat"]],
      [28.25, 30.3, ["Foto struknya", "disimpan juga"]],
      [30.46, 32.95, ["Bulan depan", "masih ada"]],
      [33.3, AKHIR + 1, ["Struk belanja Anda", "sekarang di mana?"]],
    ]}
  >
    {(t) => <><Hook t={t} /><Belanja t={t} /><Meletus t={t} /><Form t={t} /><Tiga t={t} /><Foto t={t} /><Penutup t={t} /></>}
  </RakitReels>
);
