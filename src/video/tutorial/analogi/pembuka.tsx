import { gayaBadan, gayaJudul, gayaSemiPadat, warna } from "../../../brand";
import { IkonKelolify, Kertas } from "../../../komponen";
import {
  Barang,
  Benda,
  BukuPO,
  ChatMasuk,
  Kardus,
  Kresek,
  KresekKirim,
  LabelAlamat,
  LabelBenda,
  lintasan,
  maju01,
  MobilKurir,
  NotaKecil,
  Orang,
  Situs,
  Tangan,
  taruh,
  TitikKlik,
  type Pose,
} from "../../../komponen/analogi";
import { denyut, Foto, halus, LANTAI, letakBuku, Panah, PRODUK, RUPA, type Adegan } from "./bersama";

/** Adegan 0: pembuka. Chat yang menumpuk → alurnya sekilas → toko tanpa website → tiga benda → menu yang sepadan. */

/** Pesanan lewat chat: beginilah toko sebelum punya website. */
const CHAT = [
  { nama: "Rina", pesan: "Kak, Gamis Aisyah masih PO?", jam: "09.12", mulai: -0.3 },
  { nama: "Sari", pesan: "Aku mau 1 yang Mocca M ya", jam: "09.15", mulai: 0.55 },
  { nama: "Dewi", pesan: "Pesananku sudah datang, Kak?", jam: "09.21", mulai: 1.3 },
  { nama: "Rina", pesan: "Paketku kapan dikirim, Kak?", jam: "09.24", mulai: 2 },
] as const;

const ChatMenumpuk: Adegan = ({ t }) => {
  if (t > 3.3) return null;
  return (
    <>
      {CHAT.map((c, i) => {
        const pergi = maju01(t, 2.8 + i * 0.05, 0.32, halus);
        return (
          <div key={c.jam} style={{ position: "absolute", left: i % 2 ? 200 : 60, top: 384 + i * 194, width: 760, opacity: 1 - pergi, transform: `translateX(${pergi * -260}px)` }}>
            <ChatMasuk nama={c.nama} pesan={c.pesan} jam={c.jam} p={taruh(t, c.mulai, 0.42)} foto={<Foto siapa={c.nama} />} />
          </div>
        );
      })}
    </>
  );
};

/** Empat perhentian alur order, urut searah jarum jam. `muncul` = detik namanya disebut, `sorot` = disusuri lagi. */
const PERHENTIAN = [
  { nama: "Pesan", cx: 240, cy: 512, muncul: 3.12, sorot: 8.15 },
  { nama: "Barang datang", cx: 780, cy: 512, muncul: 3.5, sorot: 8.55 },
  { nama: "Bayar", cx: 780, cy: 958, muncul: 3.88, sorot: 8.95 },
  { nama: "Dikirim", cx: 240, cy: 958, muncul: 4.26, sorot: 9.35 },
] as const;
const GARIS = [
  { d: "M430 520 L588 520", panjang: 158, ujung: { x: 588, y: 520, arah: 0 } },
  { d: "M780 742 L780 812", panjang: 70, ujung: { x: 780, y: 812, arah: 90 } },
  { d: "M596 966 L440 966", panjang: 156, ujung: { x: 440, y: 966, arah: 180 } },
] as const;

const GambarPerhentian: React.FC<{ i: number }> = ({ i }) => {
  if (i === 0)
    return (
      <>
        <Benda p={{ x: -132, y: -125 }} w={220} h={250}>
          <Orang {...RUPA.Rina} />
        </Benda>
        <div style={{ ...gayaSemiPadat, position: "absolute", left: 36, top: -138, fontSize: 32, color: warna.tinta, backgroundColor: warna.kertas, borderRadius: "22px 22px 22px 5px", padding: "14px 20px 16px", whiteSpace: "nowrap", boxShadow: "0 14px 28px -12px rgba(8,6,40,0.65)" }}>Aku pesan 2</div>
      </>
    );
  if (i === 1)
    return (
      <Benda p={{ x: -220, y: -200, s: 0.68 }} w={440} h={360}>
        <Kardus buka={0} isi={PRODUK} />
      </Benda>
    );
  if (i === 2)
    return (
      <Benda p={{ x: -118, y: -95, s: 1.14, r: -2 }} w={236} h={190}>
        <NotaKecil nama="Rina" nominal="Rp335.000" batal={1} teksCap="Lunas" />
      </Benda>
    );
  return (
    <Benda p={{ x: -280, y: -160, s: 0.6 }} w={560} h={320}>
      <MobilKurir putar={0} />
    </Benda>
  );
};

const AlurSekilas: Adegan = ({ t }) => {
  if (t < 3 || t > 10.3) return null;
  const redup = maju01(t, 5.4, 0.4, halus) * (1 - maju01(t, 7.75, 0.4, halus));
  const pergi = maju01(t, 9.85, 0.4, halus);
  return (
    <div style={{ position: "absolute", inset: 0, opacity: (1 - 0.82 * redup) * (1 - pergi), transform: `translateY(${pergi * -90}px) scale(${1 - 0.05 * redup})`, transformOrigin: "510px 780px" }}>
      {GARIS.map((g, i) => (
        <div key={g.d}>
          <Panah {...g} p={maju01(t, PERHENTIAN[i + 1].muncul - 0.16, 0.3)} isi={warna.kertas} />
          <Panah {...g} p={maju01(t, PERHENTIAN[i + 1].sorot - 0.28, 0.34, halus)} />
        </div>
      ))}
      {PERHENTIAN.map((h, i) => {
        const p = taruh(t, h.muncul, 0.4);
        return (
          <div key={h.nama} style={{ position: "absolute", left: h.cx, top: h.cy, opacity: Math.min(1, p * 2), transform: `scale(${(0.7 + 0.3 * p) * (1 + 0.09 * denyut(t, h.sorot, 0.6))})` }}>
            <GambarPerhentian i={i} />
            <div style={{ position: "absolute", left: -200, width: 400, top: 150, display: "flex", justifyContent: "center" }}>
              <LabelBenda ukuran={40}>{h.nama}</LabelBenda>
            </div>
          </div>
        );
      })}
    </div>
  );
};

/** Bangunan toko kecil: tenda bergaris, etalase, dan pintu. */
const GambarToko: React.FC = () => (
  <svg width="170" height="170" viewBox="0 0 170 170" aria-hidden style={{ display: "block" }}>
    <rect x="18" y="70" width="134" height="92" fill={warna.mailer} />
    <rect x="32" y="92" width="56" height="44" fill={warna.navyLembut} stroke={warna.navyTerang} strokeWidth="5" />
    <rect x="102" y="92" width="34" height="70" fill={warna.navyTerang} />
    <circle cx="128" cy="128" r="4" fill={warna.kertas} />
    {[0, 1, 2, 3, 4].map((i) => (
      <path key={i} d={`M${10 + i * 30} 26 L${40 + i * 30} 26 L${40 + i * 30} 70 A15 15 0 0 1 ${10 + i * 30} 70 Z`} fill={i % 2 ? warna.mailerTua : warna.navy} />
    ))}
    <rect x="6" y="16" width="158" height="12" rx="4" fill={warna.navyGelap} />
    <rect x="8" y="160" width="154" height="8" rx="3" fill={warna.tinta} />
  </svg>
);

const Catatan: React.FC<{ judul: string; isi: string; gambar: React.ReactNode }> = ({ judul, isi, gambar }) => (
  <Kertas style={{ width: 620, height: 250, display: "flex", alignItems: "center", gap: 34, padding: "0 40px", boxSizing: "border-box" }}>
    {gambar}
    <div>
      <div style={{ ...gayaJudul, fontSize: 60, color: warna.navy }}>{judul}</div>
      <div style={{ ...gayaBadan, fontSize: 34, marginTop: 12 }}>{isi}</div>
    </div>
  </Kertas>
);

/** "Sebelum membuat produk dan mengatur toko": dua catatan datang, lalu disingkirkan dulu. */
const NantiDulu: Adegan = ({ t }) => {
  if (t < 5.4 || t > 8.3) return null;
  return (
    <>
      <Benda
        p={lintasan(t, [
          [5.45, { x: -700, y: 420, r: -16 }],
          [5.95, { x: 76, y: 470, r: -3.5 }],
          [7.65, { x: 76, y: 470, r: -3.5 }],
          [8.15, { x: -720, y: 560, r: -20 }],
        ])}
        w={620}
        h={250}
      >
        <Catatan judul="Buat produk" isi="Foto, harga, dan stok" gambar={<Barang warnaKain="olive" />} />
      </Benda>
      <Benda
        p={lintasan(t, [
          [6.4, { x: 1120, y: 740, r: 16 }],
          [6.9, { x: 318, y: 806, r: 3 }],
          [7.75, { x: 318, y: 806, r: 3 }],
          [8.25, { x: 1140, y: 900, r: 20 }],
        ])}
        w={620}
        h={250}
      >
        <Catatan judul="Atur toko" isi="Rekening dan ongkir" gambar={<GambarToko />} />
      </Benda>
    </>
  );
};

/** Website toko muncul di atas meja, lalu jatuh: "bayangkan toko Anda jualan tanpa website". */
const FOTO_SITUS = [<Barang key="a" warnaKain="olive" />, <Barang key="b" jenis="hijab" warnaKain="dusty" />, <Barang key="c" warnaKain="mocca" />];
const TanpaWebsite: Adegan = ({ t }) => {
  if (t < 10.3 || t > 12.75) return null;
  const y = LANTAI - 558;
  const masuk = taruh(t, 10.35, 0.5);
  const p: Pose =
    t < 11.7
      ? { x: 180, y: y + (1 - masuk) * 90, s: 0.84 + 0.16 * masuk, o: Math.min(1, maju01(t, 10.35, 0.2)) }
      : lintasan(t, [
          [11.7, { x: 180, y }],
          [11.98, { x: 172, y: y - 10, r: -7 }],
          [12.7, { x: -60, y: y + 1300, r: -42 }],
        ]);
  return (
    <Benda p={p} w={660} h={560} asal="50% 100%">
      <Situs foto={FOTO_SITUS} />
    </Benda>
  );
};

/** Tiga benda pengganti website, berurutan ditaruh tangan Anda, lalu dipasangkan dengan menunya di Kelolify. */
const TIGA = [
  { nama: "Buku PO", menu: "PreOrder", cx: 200, tiba: 14.02, sebut: 19.86, giliran: 21.95 },
  { nama: "Kresek pesanan", menu: "Keep", cx: 511, tiba: 15.42, sebut: 20.22, giliran: 22.24 },
  { nama: "Kresek kirim", menu: "Pengiriman", cx: 825, tiba: 16.9, sebut: 20.58, giliran: 22.53 },
] as const;
const PUNCAK = 826;
const KLIK = 23.86;

const TigaBenda: Adegan = ({ t }) => {
  if (t < 13) return null;
  const turun = (tiba: number) => lintasan(t, [[tiba - 0.72, { x: 0, y: -980 }], [tiba, { x: 0, y: 0 }]]).y;
  const tangan = TIGA.map(({ cx, tiba }, i) => {
    const x = i === 2 ? cx + 46 : cx; // labelnya di kiri: jangan menimpa label kresek pesanan
    return lintasan(t, [
    [tiba - 0.72, { x, y: PUNCAK + 14 - 980 }],
    [tiba, { x, y: PUNCAK + 14 }],
    [tiba + 0.12, { x, y: PUNCAK + 14 }],
    [tiba + 0.56, { x, y: -140 }],
  ]);
  });
  const kepala = taruh(t, 18.95, 0.45);
  const benda = [
    <Benda key="buku" p={letakBuku(200, LANTAI, 0.56)} w={900} h={620}>
      <BukuPO mini produk={PRODUK} buka={0} baris={[]} />
    </Benda>,
    <Benda key="pesanan" p={{ x: 382, y: LANTAI + 5 - 410 * 0.86, s: 0.86 }} w={300} h={410} asal="0 0">
      <Kresek nama="Rina">
        <Benda p={{ x: 34, y: 146, r: -6 }} w={150} h={180}><Barang warnaKain="olive" nama="Rina" /></Benda>
        <Benda p={{ x: 116, y: 158, r: 7 }} w={150} h={180}><Barang warnaKain="olive" nama="Rina" /></Benda>
      </Kresek>
    </Benda>,
    <Benda key="kirim" p={{ x: 700, y: LANTAI + 6 - 470 * 0.76, s: 0.76 }} w={330} h={470} asal="0 0">
      <KresekKirim tutup={1} lakban={1} label={<LabelAlamat mini nama="Rina" alamat="Melati 12, Bandung" resi={1} />} />
    </Benda>,
  ];
  return (
    <>
      {kepala > 0 ? (
        <div style={{ position: "absolute", left: 60, width: 900, top: 392, display: "flex", justifyContent: "center", alignItems: "center", gap: 26, opacity: Math.min(1, kepala * 2), transform: `translateY(${(1 - kepala) * -40}px)` }}>
          <div style={{ borderRadius: 28, border: `4px solid ${warna.kertas}` }}>
            <IkonKelolify ukuran={92} />
          </div>
          <span style={{ ...gayaJudul, fontSize: 76, color: warna.kertas }}>Di Kelolify</span>
        </div>
      ) : null}
      {TIGA.map((b, i) => {
        const label = maju01(t, b.tiba + 0.1, 0.25);
        const menu = taruh(t, b.sebut, 0.35);
        const giliran = denyut(t, b.giliran, 0.5);
        const ditekan = i === 0 && t >= KLIK;
        const nyala = giliran > 0.25 || ditekan;
        if (t < b.tiba - 0.72) return null;
        return (
          <div key={b.nama} style={{ position: "absolute", inset: 0, transform: `scale(${1 + 0.07 * giliran})`, transformOrigin: `${b.cx}px 900px` }}>
            <div style={{ position: "absolute", inset: 0, transform: `translateY(${turun(b.tiba)}px)` }}>{benda[i]}</div>
            {menu > 0 ? (
              <>
                <div style={{ position: "absolute", left: b.cx - 4, top: 634, width: 8, height: 100 * menu, backgroundColor: "rgba(255,255,255,0.75)" }} />
                <div style={{ position: "absolute", left: b.cx - 200, width: 400, top: 574, display: "flex", justifyContent: "center" }}>
                  <span style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 42, lineHeight: 1, color: warna.navy, backgroundColor: nyala ? warna.stabilo : warna.navyLembut, borderRadius: 6, padding: "15px 22px 17px", opacity: Math.min(1, menu * 2), transform: `scale(${(1.4 - 0.4 * menu) * (i === 0 ? 1 - 0.08 * denyut(t, KLIK - 0.12, 0.26) : 1)})`, boxShadow: "0 14px 28px -12px rgba(8, 6, 40, 0.65)" }}>{b.menu}</span>
                </div>
              </>
            ) : null}
            <div style={{ position: "absolute", left: b.cx - 200, width: 400, top: 734, display: "flex", justifyContent: "center", opacity: label, transform: `translateY(${(1 - label) * 14}px)` }}>
              <LabelBenda ukuran={37}>{b.nama}</LabelBenda>
            </div>
          </div>
        );
      })}
      {TIGA.map((b, i) =>
        t > b.tiba - 0.72 && t < b.tiba + 0.56 ? (
          <Benda key={b.nama} p={tangan[i]} w={0} h={0}>
            <Tangan nama="Anda" anda kiri={i === 2} />
          </Benda>
        ) : null,
      )}
      <div style={{ position: "absolute", left: 284, top: 634 }}>
        <TitikKlik t={t} klik={KLIK} />
      </div>
    </>
  );
};

export const Pembuka: Adegan = ({ t }) => (
  <>
    <ChatMenumpuk t={t} />
    <AlurSekilas t={t} />
    <NantiDulu t={t} />
    <TanpaWebsite t={t} />
    <TigaBenda t={t} />
  </>
);
/** Mejanya baru ada waktu ceritanya pindah ke toko tanpa website. */
export const mejaPembuka = (t: number) => maju01(t, 9.95, 0.4);
