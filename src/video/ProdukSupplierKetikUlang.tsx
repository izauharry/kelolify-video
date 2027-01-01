/**
 * R65 · Produk supplier, diketik ulang semua? — naskah: `naskah/R65-produk-supplier-diketik-ulang.md`.
 * Satu jam `t` (detik) mengikuti kata di narasi jadi. Kejutannya: link toko menjadi cetakan kue; sekali tekan di lembaran kain,
 * satu loyang produk jadi sekaligus, sementara kotak modal dan stoknya tetap kosong.
 */
import { detik, gayaJudul, gayaSemiPadat, tintaPudar, warna } from "../brand";
import { durasiDenganOutro } from "../komponen";
import { bahan, Benda, JamDinding, kain, lintasan, maju01, taruh, TitikKlik, type WarnaKain } from "../komponen/analogi";
import { Centang, Gamis, MejaRendah, Plakat } from "./reels/benda";
import { type EfekSuara, halus, KepalaToko, lurus, SariPanggung, sentakan, TombolHP } from "./reels/bersama";
import { LabelGantung } from "./reels/kumpulan";
import { Adegan, Debu, HpDi, Isian, ketik, RakitReels } from "./reels/panggung";

const AKHIR = 40.9;
export const DURASI_PRODUK_SUPPLIER = durasiDenganOutro(detik(AKHIR));
const WARNA: WarnaKain[] = ["dusty", "olive", "mocca", "navy", "sage", "maroon", "krem", "hitam"];
const LOYANG: WarnaKain[] = ["dusty", "olive", "mocca", "navy", "maroon", "sage"];

/** Foto produk di kertas, 210 × 250. */
const Foto: React.FC<{ warnaKain: WarnaKain; w?: number }> = ({ warnaKain, w = 210 }) => (
  <div style={{ width: w, height: w * 1.19, boxSizing: "border-box", borderRadius: 8, backgroundColor: warna.kertas, padding: w * 0.06, boxShadow: "0 16px 26px -12px rgba(8,6,40,0.85)" }}><div style={{ height: "100%", borderRadius: 4, backgroundColor: warna.navyLembut, display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden" }}><Gamis w={w * 0.72} warnaKain={warnaKain} /></div></div>
);

/** Laptop dari belakang-samping: layar menghadap penonton, 560 × 400. */
const Laptop: React.FC<{ children?: React.ReactNode }> = ({ children }) => (
  <div style={{ position: "relative", width: 620, height: 420 }}>
    <div style={{ position: "absolute", left: 40, top: 0, width: 540, height: 360, boxSizing: "border-box", borderRadius: "18px 18px 0 0", border: `16px solid ${warna.tinta}`, backgroundColor: warna.mailer, overflow: "hidden" }}>{children}</div>
    <div style={{ position: "absolute", left: 0, top: 360, width: 620, height: 34, borderRadius: "4px 4px 20px 20px", backgroundColor: bahan.logam, boxShadow: "0 20px 30px -10px rgba(8,6,40,0.9)" }} />
  </div>
);

const Hook: React.FC<{ t: number }> = ({ t }) => (
  <Adegan t={t} dari={-1} sampai={3.0}>
    <SariPanggung t={t} p={{ x: 360, y: 760, s: 1.45 }} raut="lelah" lirik={0.5 * Math.sin(t * 5)} lirikY={0.8} />
    <MejaRendah y={1250} />
    {[0, 1].map((sisi) => Array.from({ length: 9 }, (_, i) => (
      <Benda key={`${sisi}${i}`} z={2} p={{ x: (sisi ? 740 : 60) + 8 * Math.sin(i * 2.3) + i * 0.8 * Math.sin(t * 1.6 + sisi), y: 1090 - i * 62, r: 3 * Math.sin(i * 1.9) }} w={210} h={250}><Foto warnaKain={WARNA[(i + sisi * 3) % 8]} /></Benda>
    )))}
    <Benda z={4} p={{ x: 225, y: 1060, s: 0.95 }} w={620} h={420}><Laptop><div style={{ padding: 30 }}><Isian label="Nama produk" isi={ketik((t + 1) % 3.4, 0.2, 1.8, "Gamis Raya Dusty")} aktif /></div></Laptop></Benda>
  </Adegan>
);

/** Foto disimpan satu-satu, lalu namanya diketik. */
const Simpan: React.FC<{ t: number }> = ({ t }) => (
  <Adegan t={t} dari={3.05} sampai={9.4}>
    <SariPanggung t={t} p={{ x: 640, y: 760, s: 1.25 }} raut={t < 5.6 ? "biasa" : "lelah"} lirik={-0.7} lirikY={0.5} />
    <Benda p={{ x: 70, y: 560 }} w={520} h={110}>{t > 4.0 ? <div style={{ transform: `scale(${taruh(t, 4.1, 0.3)})` }}><Plakat w={520} h={110} ukuran={50}>Gamis brand lain</Plakat></div> : null}</Benda>
    {WARNA.slice(0, 4).map((k, i) => {
      const d = 5.65 + i * 0.5;
      const p = lintasan(t, [[d, { x: 70 + (i % 2) * 240, y: 700 + Math.floor(i / 2) * 20, r: i * 3 - 4 }], [d + 0.4, { x: 400, y: 1080, s: 0.3, r: 10 }, 90]]);
      return t < d + 0.4 ? <Benda key={k} z={6 - i} p={{ ...p, s: (p.s ?? 1) * taruh(t, 4.3 + i * 0.1, 0.3) }} w={210} h={250}><Foto warnaKain={k} /></Benda> : null;
    })}
    <MejaRendah y={1310} />
    <Benda z={3} p={{ x: 120, y: 960, s: 1.1 }} w={620} h={420} asal="0 0"><Laptop>
      {t < 7.3 ? <div style={{ padding: 26, display: "flex", flexWrap: "wrap", gap: 16 }}>{WARNA.slice(0, 4).map((k, i) => t > 6.0 + i * 0.5 ? <div key={k} style={{ transform: `scale(${taruh(t, 6.0 + i * 0.5, 0.25)})` }}><Foto warnaKain={k} w={100} /></div> : null)}<div style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 36, width: "100%", color: warna.tinta }}>{Math.min(4, Math.max(0, Math.floor((t - 5.5) / 0.5)))} foto tersimpan</div></div>
        : <div style={{ padding: 30 }}><Isian label="Nama produk" aktif isi={ketik(t, 7.5, 1.3, "Gamis Raya Dusty")} /><div style={{ ...gayaSemiPadat, fontSize: 36, color: tintaPudar(0.7), marginTop: 26 }}>1 dari 24 produk</div></div>}
    </Laptop></Benda>
  </Adegan>
);

/** Delapan warna kali lima ukuran. */
const Varian: React.FC<{ t: number }> = ({ t }) => {
  const kolom = Math.ceil(8 * maju01(t, 10.42, 0.7, lurus));
  const baris = t < 11.54 ? 1 : Math.min(5, 1 + Math.ceil(4 * maju01(t, 11.54, 0.6, lurus)));
  return (
    <Adegan t={t} dari={9.45} sampai={16.1} keluar="atas">
      {Array.from({ length: 40 }, (_, k) => {
        const c = k % 8;
        const b = Math.floor(k / 8);
        return c < kolom && b < baris ? (
          <Benda key={k} p={{ x: 72 + c * 112, y: 540 + b * 92 }} w={100} h={80}><div style={{ width: 100, height: 80, borderRadius: 10, backgroundColor: kain[WARNA[c]].utama, border: `4px solid ${warna.kertas}`, boxSizing: "border-box", display: "flex", alignItems: "center", justifyContent: "center", ...gayaSemiPadat, fontWeight: 800, fontSize: 36, color: c === 6 || c === 4 ? warna.tinta : warna.kertas }}>{["S", "M", "L", "XL", "XXL"][b]}</div></Benda>
        ) : null;
      })}
      <Benda p={{ x: 660, y: 1035 }} w={210} h={210}>{t > 12.5 ? <div style={{ transform: `scale(${1.15 * taruh(t, 12.55, 0.35)})` }}><JamDinding jam={19 + 4 * maju01(t, 13.0, 1.9, halus)} detik={t} /></div> : null}</Benda>
      <SariPanggung t={t} p={{ x: 130, y: 1030, s: 1.25 }} raut={t < 13 ? "kaget" : "lelah"} lirik={t < 13 ? 0.3 : 0.8} lirikY={t < 13 ? -0.9 : -0.3} />
      <MejaRendah y={1380} />
      {t > 12.1 ? <Benda z={5} p={{ x: 210, y: 1400, s: taruh(t, 12.15, 0.3) }} w={600} h={100}><Plakat w={600} h={100} ukuran={50} sorot>8 × 5 = 40 varian</Plakat></Benda> : null}
    </Adegan>
  );
};

const BentukGamis = "M112 74 Q150 96 188 74 L214 88 L244 178 L216 188 L198 142 L222 308 Q150 324 78 308 L102 142 L84 188 L56 178 L86 88 Z";
/** Cetakan kue logam berbentuk enam gamis, 780 × 620, bergagang link. */
const Cetakan: React.FC = () => (
  <svg width="780" height="620" viewBox="0 0 780 620" style={{ display: "block", overflow: "visible", filter: "drop-shadow(0 26px 24px rgba(8,6,40,0.55))" }} aria-hidden>
    <path d="M12 12 H768 V608 H12 Z M260 12 V608 M520 12 V608 M12 310 H768" fill="none" stroke={bahan.logamGelap} strokeWidth="22" strokeLinejoin="round" />
    <path d="M12 8 H768 V604 H12 Z M260 8 V604 M520 8 V604 M12 306 H768" fill="none" stroke={bahan.logam} strokeWidth="13" strokeLinejoin="round" />
    {[0, 1, 2, 3, 4, 5].map((i) => <g key={i} transform={`translate(${12 + (i % 3) * 254} ${14 + Math.floor(i / 3) * 298}) scale(0.84)`}><path d={BentukGamis} fill="none" stroke={bahan.logamGelap} strokeWidth="18" strokeLinejoin="round" /><path d={BentukGamis} fill="none" stroke={bahan.logam} strokeWidth="9" strokeLinejoin="round" /></g>)}
  </svg>
);

/** Tempel link, pilih produk, lalu sekali tekan. */
const Cetak: React.FC<{ t: number }> = ({ t }) => {
  const hp = maju01(t, 21.75, 0.35, halus);
  const ck = lintasan(t, [[21.75, { x: 120, y: -760, r: -6 }], [22.15, { x: 120, y: 640, r: 0 }], [22.55, { x: 120, y: 640, r: 0 }], [23.1, { x: 120, y: -900, r: 5 }]]);
  const cetak = t > 22.15;
  const zoom = maju01(t, 23.15, 0.5, halus);
  return (
    <Adegan t={t} dari={16.15} sampai={30.0} masuk="bawah">
      {hp < 1 ? (
        <HpDi x={205} y={505 + 1500 * hp} s={0.93}>
          <KepalaToko judul="Tambah Produk dari Link" />
          <div style={{ padding: "26px 30px", position: "relative" }}>
            <Isian label="Link toko" aktif={t < 19.9} isi={<span style={{ fontSize: 40 }}>{t > 18.5 ? "contoh.kelolify.com" : <span style={{ color: tintaPudar(0.45) }}>Tempel link di sini</span>}</span>} />
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 18, marginTop: 30 }}>
              {LOYANG.map((k, i) => <div key={k} style={{ position: "relative", height: 232, borderRadius: 12, backgroundColor: warna.kertas, display: "flex", alignItems: "center", justifyContent: "center", transform: `scale(${taruh(t, 19.05 + i * 0.06, 0.3)})` }}><Gamis w={158} warnaKain={k} /><div style={{ position: "absolute", right: -6, top: -8, transform: `scale(${taruh(t, 20.0 + i * 0.13, 0.22)})` }}><Centang s={56} /></div></div>)}
            </div>
            <TombolHP style={{ marginTop: 34, fontSize: 38 }} tinggi={112} aktif={t > 20}>Import 6 produk ke toko saya</TombolHP>
            <div style={{ position: "absolute", left: 300, top: 770 }}><TitikKlik t={t} klik={21.6} /></div>
          </div>
        </HpDi>
      ) : null}
      {hp > 0 ? (
        <div style={{ position: "absolute", inset: 0, transform: `translate(${-1200 * zoom}px, 0)` }}>
          <div style={{ position: "absolute", left: 80, top: 600 + 1400 * (1 - hp), width: 860, height: 700, borderRadius: 26, backgroundColor: bahan.logamGelap, boxShadow: "0 40px 60px -20px rgba(8,6,40,0.9)" }}>
            <div style={{ position: "absolute", inset: 18, borderRadius: 14, backgroundColor: cetak ? "#4A4D63" : kain.krem.utama }}>
              {cetak ? LOYANG.map((k, i) => <div key={k} style={{ position: "absolute", left: 32 + (i % 3) * 254, top: 36 + Math.floor(i / 3) * 298, transform: `scale(${t > 22.5 ? 1 + 0.1 * Math.sin(maju01(t, 22.55 + i * 0.05, 0.35, lurus) * Math.PI) : 1})` }}><Gamis w={252} warnaKain={k} /></div>) : <svg width="824" height="664" viewBox="0 0 824 664" aria-hidden><path d="M40 90 Q200 60 380 96 T790 80 M30 340 Q240 300 420 346 T800 330 M60 570 Q260 540 430 580 T780 560" stroke={kain.krem.gelap} strokeWidth="6" fill="none" opacity="0.7" /></svg>}
            </div>
          </div>
          {t < 23.15 ? <Benda z={6} p={ck} w={780} h={620}><Cetakan /><div style={{ ...gayaSemiPadat, fontWeight: 700, position: "absolute", left: 130, width: 520, top: 262, height: 92, borderRadius: 46, backgroundColor: warna.stabilo, color: warna.tinta, fontSize: 44, lineHeight: "84px", textAlign: "center" }}>contoh.kelolify.com</div></Benda> : null}
          <Debu x={120} y={1290} u={maju01(t, 22.15, 0.5, lurus)} /><Debu x={900} y={1290} u={maju01(t, 22.15, 0.5, lurus)} />
        </div>
      ) : null}
      {zoom > 0 ? (
        <div style={{ position: "absolute", inset: 0, transform: `translateX(${1200 * (1 - zoom)}px)` }}>
          <div style={{ position: "absolute", left: 70, top: 540, width: 880, height: 880, borderRadius: 22, backgroundColor: warna.kertas, boxShadow: "0 40px 60px -20px rgba(8,6,40,0.9)" }}>
            <div style={{ position: "absolute", left: 34, top: 34, width: 380, height: 470, borderRadius: 14, backgroundColor: warna.navyLembut, display: "flex", alignItems: "center", justifyContent: "center" }}><Gamis w={370} warnaKain="dusty" /></div>
            {([["Foto", 23.3], ["Warna", 23.75], ["Ukuran", 24.45], ["Harga normal", 25.4]] as const).map(([n, d], i) => (
              <div key={n} style={{ position: "absolute", left: 446, top: 40 + i * 118, height: 100, display: "flex", alignItems: "center", gap: 20, ...gayaSemiPadat, fontWeight: 700, fontSize: 48, color: warna.tinta, whiteSpace: "nowrap" }}><div style={{ width: 66, height: 66, borderRadius: 33, backgroundColor: warna.mailer }}><div style={{ transform: `scale(${taruh(t, d, 0.3)})` }}><Centang s={66} /></div></div>{n}</div>
            ))}
            {([["Modal", 27.45], ["Stok", 27.95]] as const).map(([n, d], i) => (
              <div key={n} style={{ position: "absolute", left: 34 + i * 416, top: 544, width: 396, height: 290, boxSizing: "border-box", borderRadius: 16, border: `7px dashed ${t > d ? warna.navyTerang : tintaPudar(0.3)}`, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
                <div style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 54, color: warna.tinta }}>{n}</div>
                <div style={{ ...gayaJudul, fontSize: 68, color: tintaPudar(0.6), transform: `scale(${taruh(t, d, 0.3)})` }}>kosong</div>
              </div>
            ))}
          </div>
        </div>
      ) : null}
    </Adegan>
  );
};

/** Laci Arsip: produk masuk dulu, diatur, baru dijual. */
const Arsip: React.FC<{ t: number }> = ({ t }) => {
  const naik = maju01(t, 31.75, 0.45, halus);
  const jual = t > 34.2;
  return (
    <Adegan t={t} dari={30.05} sampai={35.4}>
      {t < 31.8 ? LOYANG.map((k, i) => { const d = 30.2 + i * 0.12; return <Benda key={k} z={1} p={lintasan(t, [[d, { x: 90 + (i % 3) * 290, y: 560 + (i % 2) * 40, r: i * 4 - 10 }], [d + 0.55, { x: 200 + i * 75, y: 1130, r: 0, s: 0.8 }, 70]])} w={210} h={250}><Foto warnaKain={k} /></Benda>; }) : LOYANG.slice(1).map((k, i) => <Benda key={k} z={1} p={{ x: 275 + i * 75, y: 1130, s: 0.8 }} w={210} h={250}><Foto warnaKain={k} /></Benda>)}
      {naik > 0 ? (
        <Benda z={4} p={{ x: 90, y: 1130 - 600 * naik, s: 0.8 + 0.75 * naik }} w={210} h={250} asal="0 0"><Foto warnaKain="dusty" /></Benda>
      ) : null}
      {t > 32.6 ? <Benda z={5} p={{ x: 455, y: 620, s: taruh(t, 32.65, 0.3) }} w={440} h={130}><LabelGantung isi="Rp215.000" w={440} ukuran={68} /></Benda> : null}
      {t > 32.95 ? <Benda z={5} p={{ x: 455, y: 790, s: taruh(t, 33.05, 0.3) }} w={440} h={120}><Plakat w={440} h={120} ukuran={58}>Stok 24 pcs</Plakat></Benda> : null}
      {jual ? <Benda z={6} p={{ x: 110, y: 760, s: taruh(t, 34.25, 0.35) }} w={290} h={110}><Plakat w={290} h={110} ukuran={56} sorot>Dijual</Plakat></Benda> : null}
      <SariPanggung t={t} p={{ x: 660, y: 950, s: 1.2 }} raut={jual ? "senang" : "biasa"} lirik={-0.7} lirikY={t < 31.8 ? 0.5 : -0.7} />
      <div style={{ position: "absolute", left: 120, top: 1270, width: 640, height: 200, borderRadius: 14, backgroundColor: warna.navyTerang, boxShadow: "0 24px 40px -14px rgba(8,6,40,0.95)", zIndex: 3, display: "flex", alignItems: "center", justifyContent: "center" }}><div style={{ ...gayaJudul, fontSize: 68, padding: "12px 44px 18px", borderRadius: 10, backgroundColor: warna.kertas, color: warna.navy }}>Arsip</div></div>
      <div style={{ position: "absolute", zIndex: 2, left: -300, width: 1700, top: 1440, height: 900, backgroundColor: "#120E4A" }} />
    </Adegan>
  );
};

const Penutup: React.FC<{ t: number }> = ({ t }) => (
  <Adegan t={t} dari={35.45}>
    <Benda p={{ x: 720, y: 600, s: 1.1 }} w={210} h={210}><JamDinding jam={20} detik={t} /></Benda>
    <SariPanggung t={t} p={{ x: 350, y: 830, s: 1.4 }} raut="senang" lirik={0.6} lirikY={-0.5} />
    <MejaRendah y={1290} />
    {LOYANG.map((k, i) => <Benda key={k} z={2} p={{ x: 62 + i * 151, y: 1180 - 20 * Math.max(0, Math.sin(t * 2.4 - i * 0.5)), s: taruh(t, 35.8 + i * 0.1, 0.3) }} w={140} h={167}><Foto warnaKain={k} w={140} /></Benda>)}
  </Adegan>
);

const EFEK: EfekSuara[] = [
  ...[0.1, 0.35, 0.6, 0.85, 1.1, 1.4, 1.7, 2.0].map((d, i) => ["ketuk", d, 0.14, 1.5 + (i % 3) * 0.1] as EfekSuara), ["sedot", 3.05, 0.2], ["kertas", 4.3, 0.26], ...[0, 1, 2, 3].map((i) => ["kertas", 5.75 + i * 0.5, 0.34, 1 + i * 0.05] as EfekSuara), ...[7.55, 7.75, 7.95, 8.15, 8.35, 8.55].map((d) => ["ketuk", d, 0.16, 1.5] as EfekSuara),
  ["sedot", 9.45, 0.2], ...[0, 1, 2, 3, 4, 5, 6, 7].map((i) => ["ketuk", 10.45 + i * 0.09, 0.2, 1 + i * 0.06] as EfekSuara), ...[0, 1, 2, 3].map((i) => ["ketuk", 11.6 + i * 0.15, 0.26, 0.9 - i * 0.05] as EfekSuara), ["salah", 12.2, 0.22], ["saklar", 14.9, 0.22],
  ["sedot", 16.15, 0.22], ["ketuk", 18.5, 0.34], ...[0, 1, 2, 3, 4, 5].map((i) => ["ketuk", 20.0 + i * 0.13, 0.24, 1 + i * 0.06] as EfekSuara), ["ketuk", 21.6, 0.42], ["cap", 22.13, 0.55, 0.8], ["bip", 22.6, 0.28, 1.2], ["sedot", 23.1, 0.2], ["bip", 23.35, 0.2, 1.2], ["bip", 23.8, 0.2, 1.3], ["bip", 24.5, 0.2, 1.4], ["bip", 25.45, 0.2, 1.5], ["ketuk", 27.5, 0.28, 0.7], ["ketuk", 28.0, 0.28, 0.7],
  ["sedot", 30.05, 0.2], ["kertas", 30.6, 0.4], ["jatuh", 31.3, 0.28], ["kertas", 31.8, 0.3], ["ketuk", 32.7, 0.32], ["ketuk", 33.1, 0.32, 1.1], ["cap", 34.3, 0.34, 1.2], ["sedot", 35.45, 0.2], ["bip", 36.3, 0.18, 1.5],
];

export const ProdukSupplierKetikUlang: React.FC = () => (
  <RakitReels
    akhir={AKHIR} narasi="R65-produk-supplier-diketik-ulang" ajakan={38.38} mundur={38.4} efek={EFEK}
    getar={(t) => sentakan(t, 22.15, 16)}
    judul={[
      [-1, 2.95, ["Produk supplier,", "diketik ulang semua?"], 104, "diketik"],
      [3.3, 5.55, ["Jual gamis", "brand lain"]],
      [5.65, 7.35, ["Fotonya disimpan", "satu-satu"]],
      [7.45, 9.35, ["Namanya", "diketik ulang"]],
      [9.7, 12.5, ["8 warna,", "5 ukuran"]],
      [12.66, 16.05, ["Baru tiga produk,", "sudah jam sebelas"]],
      [16.5, 19.9, ["Sama-sama Kelolify?", "Tempel linknya"]],
      [19.99, 21.9, ["Pilih produknya,", "klik Import"]],
      [23.15, 26.95, ["Yang ikut", "tersalin"]],
      [27.1, 29.95, ["Modal dan stok", "tidak ikut"]],
      [30.3, 31.75, ["Masuk Arsip", "dulu"]],
      [31.85, 35.35, ["Atur harga dan stok,", "baru dijual"]],
      [35.75, AKHIR + 1, ["Produk supplier Anda", "masih diketik ulang?"]],
    ]}
  >
    {(t) => <><Hook t={t} /><Simpan t={t} /><Varian t={t} /><Cetak t={t} /><Arsip t={t} /><Penutup t={t} /></>}
  </RakitReels>
);
