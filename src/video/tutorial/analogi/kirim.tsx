import { Check } from "lucide-react";
import { gayaJudul, gayaSemiPadat, warna } from "../../../brand";
import {
  Barang,
  Benda,
  BukuPO,
  Cap,
  keluarWadah,
  Kresek,
  KresekKirim,
  LabelAlamat,
  LabelBenda,
  LenganPegang,
  lintasan,
  maju01,
  MobilKurir,
  Orang,
  Rak,
  tampilSelama,
  taruh,
  type Pose,
  type Wadah,
} from "../../../komponen/analogi";
import { denyut, DiPanggung, DiWadah, halus, KresekDi, kresekDiMeja, LANTAI, Panah, PRODUK, RUPA, TEMPAT, UKURAN_BARANG, type Adegan, type Pindah } from "./bersama";

/** Adegan 12–13: kresek kirim, lakban, kurir, sampai; lalu ringkasan peta alurnya. */

const { w: BW, h: BH } = UKURAN_BARANG.baju;

const Beres: React.FC<{ isi: string; p: number }> = ({ isi, p }) => (
  <div style={{ display: "flex", alignItems: "center", gap: 16, opacity: Math.min(1, p * 2), transform: `translateX(${(1 - p) * -60}px)` }}>
    <span style={{ width: 64, height: 64, borderRadius: 32, backgroundColor: warna.kertas, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
      <Check size={42} strokeWidth={3.6} color={warna.navy} />
    </span>
    <span style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 44, color: warna.kertas }}>{isi}</span>
  </div>
);

/** Garis lewat di belakang mobil: tandanya sedang jalan. */
const GarisJalan: React.FC<{ t: number; mulai: number; selesai: number }> = ({ t, mulai, selesai }) => {
  const p = tampilSelama(t, mulai, selesai, 0.15);
  return p <= 0 ? null : (
    <>
      {[{ y: 640, w: 190, fase: 0 }, { y: 716, w: 130, fase: 0.45 }, { y: 792, w: 230, fase: 0.75 }].map(({ y, w, fase }) => (
        <div key={y} style={{ position: "absolute", left: 1080 - (((t - mulai) / 0.62 + fase) % 1) * (1080 + w), top: y, width: w, height: 8, borderRadius: 4, backgroundColor: "rgba(255,255,255,0.4)", opacity: p }} />
      ))}
    </>
  );
};

// ─── 12. Kresek kirim dan lakban ────────────────────────────────────────────────────────────────────
export const Kirim: Adegan = ({ t }) => {
  const pesanan = kresekDiMeja(60, 1.05);
  const S = 1.1;
  const kirimY = LANTAI + 8 - 470 * S;
  const TENGAH = 3.02;
  const MOBIL = { datang: 7.05, tiba: 7.95, jalan: 8.78, sampai: 9.62 } as const;
  const MASUK_MOBIL = 8.6;
  const DI_MOBIL: Pose = { x: 156, y: 930, s: 0.42 };
  const TURUN = 9.68;
  // Paket: kanan → tengah (dilakban) → kanan (menunggu kurir) → masuk mobil → tangan pelanggan.
  const paket = lintasan(t, [
    [TENGAH, { x: 560, y: kirimY, s: S }],
    [TENGAH + 0.58, { x: 440, y: kirimY, s: S }],
    [MOBIL.datang, { x: 440, y: kirimY, s: S }],
    [MOBIL.datang + 0.6, { x: 590, y: kirimY, s: S }],
    [8.15, { x: 590, y: kirimY, s: S }],
    [MASUK_MOBIL, { x: 156, y: 690, s: 0.42 }, 70],
    [MASUK_MOBIL + 0.2, DI_MOBIL],
    [TURUN - 0.22, DI_MOBIL],
    [TURUN, { x: 156, y: 660, s: 0.46 }],
    [TURUN + 0.45, { x: 632, y: LANTAI + 8 - 470 * 0.6, s: 0.6 }, 60],
  ]);
  const k: Wadah = { x: paket.x, y: paket.y, s: paket.s };
  const asal: Wadah = { x: 560, y: kirimY, s: S };
  const pindah = (i: number, jenis: "baju" | "hijab", tempat: Pose): Pindah & { keluar: number; masuk: number } => {
    const m = 0.72 + i * 0.52;
    const { w, h } = UKURAN_BARANG[jenis];
    const p0 = keluarWadah(pesanan, tempat, w, h);
    const atasAsal = pesanan.y + 122 * pesanan.s - h - 22;
    const atasTujuan = asal.y + 96 * asal.s - h - 14;
    const tengah = asal.x + 165 * asal.s - w / 2;
    return {
      jenis,
      keluar: m + 0.36,
      masuk: m + 0.84,
      jalan: [
        [m, p0],
        [m + 0.36, { x: p0.x, y: atasAsal, s: pesanan.s }],
        [m + 0.84, { x: tengah, y: atasTujuan, s: pesanan.s }, 34],
        [m + 1.14, { x: tengah, y: atasTujuan + 280, s: pesanan.s }],
      ],
    };
  };
  const barang = [
    { b: pindah(2, "baju", TEMPAT.kiri), isi: <Barang warnaKain="olive" nama="Rina" lunas={1} /> },
    { b: pindah(1, "baju", TEMPAT.kanan), isi: <Barang warnaKain="olive" nama="Rina" lunas={1} /> },
    { b: pindah(0, "hijab", TEMPAT.depan), isi: <Barang jenis="hijab" warnaKain="dusty" lunas={1} /> },
  ];
  const PERGI = 2.55;
  const kresekPergi = lintasan(t, [
    [PERGI, { x: 0, y: 0 }],
    [PERGI + 0.6, { x: -520, y: 0 }],
  ]).x;
  const label = taruh(t, 3.62, 0.4);
  const hilang = 1 - maju01(t, 6.98, 0.25);
  const mobilX = lintasan(t, [
    [MOBIL.datang, { x: -640, y: 0 }],
    [MOBIL.tiba, { x: 24, y: 0 }],
  ]).x;
  // Mobilnya tetap di layar; jalannya yang bergeser sampai pelanggan muncul dari kanan.
  const jarak = maju01(t, MOBIL.jalan, MOBIL.sampai - MOBIL.jalan, halus);
  const jalan = jarak > 0 && jarak < 1;
  const rinaX = 555 + (1 - maju01(t, MOBIL.sampai - 0.62, 0.62)) * 620;
  const diMobil = t >= MASUK_MOBIL && t < TURUN;
  const Paket = (
    <Benda p={paket} w={330} h={470} asal="0 0">
      <KresekKirim
        tutup={maju01(t, 4.82, 0.5, halus)}
        lakban={maju01(t, 5.62, 0.82, halus)}
        label={label > 0 ? <div style={{ transform: `scale(${1.5 - 0.5 * label})`, opacity: Math.min(1, label * 2) }}><LabelAlamat mini={t >= MASUK_MOBIL + 0.2} nama="Rina" alamat="Melati 12, Bandung" resi={maju01(t, 7.85, 0.3)} /></div> : null}
      >
        {barang.map(({ b, isi }, i) => (t >= b.masuk && t < TENGAH ? <DiWadah key={i} t={t} b={b} k={k}>{isi}</DiWadah> : null))}
      </KresekKirim>
    </Benda>
  );
  return (
    <>
      <GarisJalan t={t} mulai={MOBIL.jalan} selesai={MOBIL.sampai} />
      {t < PERGI + 0.6 ? (
        <KresekDi k={pesanan} nama="Rina" geser={kresekPergi}>
          {barang.map(({ b, isi }, i) => (t < b.keluar ? <DiWadah key={i} t={t} b={b} k={pesanan}>{isi}</DiWadah> : null))}
        </KresekDi>
      ) : null}
      {rinaX < 1160 ? (
        <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: LANTAI + 8, overflow: "hidden" }}>
          <Benda p={{ x: rinaX, y: LANTAI + 8 - 325 * 1.6, s: 1.6 }} w={220} h={325} asal="0 0">
            <Orang {...RUPA.Rina} badan={75} />
          </Benda>
        </div>
      ) : null}
      {diMobil ? Paket : null}
      {t > MOBIL.datang ? (
        <Benda p={{ x: mobilX, y: LANTAI - 306 + (jalan ? Math.sin(t * 34) * 2.5 : 0) }} w={560} h={320}>
          <MobilKurir putar={mobilX * 1.15 + jarak * 900} />
        </Benda>
      ) : null}
      {diMobil ? null : Paket}
      {t > TURUN + 0.32 ? (
        <Benda p={{ x: 555, y: LANTAI + 8 - 325 * 1.6, s: 1.6 }} w={220} h={325} asal="0 0">
          <LenganPegang baju={RUPA.Rina.baju} p={maju01(t, TURUN + 0.32, 0.25)} />
        </Benda>
      ) : null}
      {barang.map(({ b, isi }, i) => (t >= b.keluar && t < b.masuk ? <DiPanggung key={i} t={t} b={b}>{isi}</DiPanggung> : null))}
      {t > 3.6 && t < 7.25 ? (
        <div style={{ position: "absolute", left: 84, top: 810, display: "flex", flexDirection: "column", gap: 26, opacity: hilang }}>
          <Beres isi="Alamat" p={taruh(t, 3.68, 0.35)} />
          <Beres isi="Ongkir" p={taruh(t, 4.2, 0.35)} />
        </div>
      ) : null}
      {t > 6.45 && t < 7.25 ? (
        <div style={{ position: "absolute", left: 60, width: 900, top: 500, display: "flex", justifyContent: "center", opacity: hilang }}>
          <Cap p={taruh(t, 6.45, 0.3)} ukuran={88} terang miring={-5}>
            Siap kirim
          </Cap>
        </div>
      ) : null}
      {t > TURUN + 0.45 ? (
        <div style={{ position: "absolute", left: 60, width: 900, top: 490, display: "flex", justifyContent: "center" }}>
          <Cap p={taruh(t, TURUN + 0.5, 0.35)} ukuran={88} terang miring={-5}>
            Terkirim
          </Cap>
        </div>
      ) : null}
    </>
  );
};

// ─── 13. Ringkasnya ─────────────────────────────────────────────────────────────────────────────────
/** Satu tempat di peta. `ada` 0..1 = muncul redup, `p` 0..1 = menyala saat disebut. */
const Titik: React.FC<{ x: number; y: number; nama: string; menu: string; ada: number; p: number; lebar?: number; children: React.ReactNode }> = ({ x, y, nama, menu, ada, p, lebar = 260, children }) => (
  <div style={{ position: "absolute", left: x, top: y, height: 220, display: "flex", alignItems: "center", gap: 26, opacity: ada * (0.34 + 0.66 * Math.min(1, p)), transform: `scale(${0.95 + 0.05 * p})`, transformOrigin: "80px 50%" }}>
    <div style={{ width: 168, height: 220, position: "relative", flexShrink: 0 }}>{children}</div>
    <div style={{ width: lebar }}>
      <div style={{ ...gayaJudul, fontSize: 44, lineHeight: 1.08, color: warna.kertas, marginBottom: 14 }}>{nama}</div>
      <LabelBenda ukuran={34}>{menu}</LabelBenda>
    </div>
  </div>
);

const ISI_RINA = (
  <>
    <Benda p={TEMPAT.kiri} w={BW} h={BH}><Barang warnaKain="olive" nama="Rina" /></Benda>
    <Benda p={TEMPAT.kanan} w={BW} h={BH}><Barang warnaKain="olive" nama="Rina" /></Benda>
  </>
);

const PULANG = 13.8;
/** Meja kembali di kalimat penutup, waktu petanya pergi. */
export const mejaRingkas = (t: number) => maju01(t, PULANG + 0.1, 0.45);

export const Ringkas: Adegan = ({ t }) => {
  const ada = (i: number) => maju01(t, 0.2 + i * 0.12, 0.35) * (1 - maju01(t, PULANG, 0.35));
  const nyala = (...w: [number, number][]) => Math.max(...w.map(([a, b]) => tampilSelama(t, a, b, 0.25)));
  const garis = (mulai: number, lama = 0.4) => maju01(t, mulai, lama, halus);
  const po = 1 - 0.7 * maju01(t, 11.2, 0.3);
  const pergi = 1 - maju01(t, PULANG, 0.3);
  // "Barangnya ada di mana": satu gamis yang berpindah tempat, mampir di yang sedang disebut.
  const DI = (y: number): Pose => ({ x: 218 - 75, y: y - 90, s: 0.66 });
  const gamis = lintasan(t, [
    [4.5, { x: 672 - 75, y: 806 - 90, s: 1.2 }],
    [4.95, DI(560), 40],
    [5.62, DI(560)],
    [6.1, DI(874)],
    [7.38, DI(874)],
    [7.86, DI(1188)],
  ]);
  const tampak = taruh(t, 2.45, 0.4) * (1 - maju01(t, 8.85, 0.3));
  // Kresek di peta membesar jadi kresek di meja.
  const besar = lintasan(t, [
    [PULANG, { x: 72, y: 702, s: 0.55 }],
    [14.72, { x: 510 - 150 * 1.5, y: LANTAI + 6 - 410 * 1.5, s: 1.5 }],
  ]);
  const lompat = denyut(t, 16.68, 0.42) + 0.6 * denyut(t, 17.1, 0.36);
  const JATUH = 15.28;
  const kBesar: Wadah = { x: 510 - 150 * 1.5, y: LANTAI + 6 - 410 * 1.5, s: 1.5 };
  const { w: HW, h: HH } = UKURAN_BARANG.hijab;
  const depan = keluarWadah(kBesar, TEMPAT.depan, HW, HH);
  const hijab: Pindah = {
    jenis: "hijab",
    jalan: [
      [JATUH - 0.34, { x: depan.x, y: 300, s: 1.5, o: 0 }],
      [JATUH - 0.26, { x: depan.x, y: 330, s: 1.5, o: 1 }],
      [JATUH, { x: depan.x, y: kBesar.y + 122 * 1.5 - 59 - 88, s: 1.5 }],
      [JATUH + 0.36, depan],
    ],
  };
  const kain = <Barang jenis="hijab" warnaKain="dusty" />;
  return (
    <>
      {t < PULANG + 0.4 ? (
        <>
          <Titik x={70} y={392} nama="Buku PO" ada={ada(0)} menu="PreOrder" p={nyala([4.8, 5.75], [9.85, 11.3])}>
            <Benda p={{ x: 84 - 450, y: 110 - 310, s: 0.35 }} w={900} h={620}>
              <BukuPO mini produk={PRODUK} buka={0} baris={[]} />
            </Benda>
          </Titik>
          <Titik x={70} y={706} nama="Kresek pesanan" ada={ada(1)} menu="Keep" p={nyala([5.95, 7.5], [10.3, 11.3], [12.7, 30])}>
            {t < PULANG ? (
              <Benda p={{ x: 2, y: -4, s: 0.55 }} w={300} h={410} asal="0 0">
                <Kresek nama="Rina">{ISI_RINA}</Kresek>
              </Benda>
            ) : null}
          </Titik>
          <Titik x={70} y={1020} nama="Kresek kirim" ada={ada(2)} menu="Pengiriman" p={nyala([7.7, 9.1], [10.65, 11.3])}>
            <Benda p={{ x: 6, y: -4, s: 0.48 }} w={330} h={470} asal="0 0">
              <KresekKirim tutup={1} lakban={1} label={<LabelAlamat mini nama="Rina" alamat="Melati 12, Bandung" resi={1} />} />
            </Benda>
          </Titik>
          <Titik x={536} y={1020} nama="Pelanggan" ada={ada(3)} menu="Terkirim" lebar={240} p={nyala([10.95, 11.45])}>
            <Benda p={{ x: 0, y: 22, s: 0.78 }} w={220} h={250} asal="0 0">
              <Orang {...RUPA.Rina} />
            </Benda>
          </Titik>
          <Titik x={536} y={392} nama="Rak" ada={ada(4)} menu="Ready Stock" lebar={230} p={nyala([11.45, 30])}>
            <Benda p={{ x: 10, y: -6, s: 0.355 }} w={420} h={640} asal="0 0">
              <Rak mini stok={4} lapisDusty={4} />
            </Benda>
          </Titik>
          <div style={{ opacity: pergi }}>
            {/* PO: buku → kresek pesanan → kresek kirim → pelanggan */}
            <div style={{ opacity: po }}>
              <Panah d="M154 634 L154 692" panjang={58} p={garis(10.05)} ujung={{ x: 154, y: 692, arah: 90 }} />
              <Panah d="M154 946 L154 1006" panjang={60} p={garis(10.4)} ujung={{ x: 154, y: 1006, arah: 90 }} />
              <Panah d="M480 1160 L526 1160" panjang={46} p={garis(10.72)} ujung={{ x: 526, y: 1160, arah: 0 }} />
            </div>
            {/* ready stock: rak → kresek pesanan */}
            <Panah d="M620 634 L620 662 L230 662 L230 692" panjang={448} p={garis(12.1, 0.7)} ujung={{ x: 230, y: 692, arah: 90 }} />
          </div>
        </>
      ) : null}
      {tampak > 0 ? (
        <Benda p={{ ...gamis, s: gamis.s * (0.7 + 0.3 * Math.min(1, tampak)), o: Math.min(1, tampak * 2) }} w={BW} h={BH}>
          <Barang warnaKain="olive" nama="Rina" />
        </Benda>
      ) : null}
      {t > 3.1 && t < 4.75 ? (
        <div style={{ position: "absolute", left: 500, width: 344, top: 624, display: "flex", justifyContent: "center", opacity: tampilSelama(t, 3.15, 4.7), transform: `translateY(${(1 - taruh(t, 3.15, 0.35)) * 20}px)` }}>
          <LabelBenda ukuran={44}>Ada di mana?</LabelBenda>
        </div>
      ) : null}
      {t >= PULANG ? (
        <Benda p={{ x: besar.x, y: besar.y - 34 * lompat, s: besar.s }} w={300} h={410} asal="0 0">
          <Kresek nama="Rina" sorot={denyut(t, 15.7, 0.7)}>
            {ISI_RINA}
            {t >= JATUH ? <DiWadah t={t} b={hijab} k={kBesar}>{kain}</DiWadah> : null}
          </Kresek>
        </Benda>
      ) : null}
      {t > JATUH - 0.34 && t < JATUH ? <DiPanggung t={t} b={hijab}>{kain}</DiPanggung> : null}
    </>
  );
};
