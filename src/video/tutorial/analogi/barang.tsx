import { gayaJudul, gayaSemiPadat, warna } from "../../../brand";
import { Kertas } from "../../../komponen";
import {
  Barang,
  Benda,
  BukuPO,
  Cap,
  Gantungan,
  Kardus,
  keluarWadah,
  lintasan,
  maju01,
  Pencetak,
  Rak,
  RakDinding,
  StikerBesar,
  taruh,
  Tangan,
  type Pose,
  type TitikLintasan,
  type Wadah,
  type WarnaKain,
} from "../../../komponen/analogi";
import { DiPanggung, DiWadah, KresekDi, kresekDiMeja, LANTAI, letakBuku, PRODUK, TEMPAT, UKURAN_BARANG, type Adegan, type Pindah } from "./bersama";

/** Adegan 5–7: PO datang dan ditandai ready, barang masuk kresek pesanan, ready stock diambil dari rak. */

/** Empat pcs yang datang dari supplier, urut dari kiri di meja. */
const DATANG: { nama: string; warnaKain: WarnaKain; varian: string; sku: string }[] = [
  { nama: "Rina", warnaKain: "olive", varian: "Olive M", sku: "GA-OL-M" },
  { nama: "Rina", warnaKain: "olive", varian: "Olive M", sku: "GA-OL-M" },
  { nama: "Sari", warnaKain: "mocca", varian: "Mocca M", sku: "GA-MC-M" },
  { nama: "Dewi", warnaKain: "mocca", varian: "Mocca M", sku: "GA-MC-M" },
];
const TENGAH_BARIS = [165, 395, 625, 855];

// ─── 5. PO datang, tandai ready ─────────────────────────────────────────────────────────────────────
const KARDUS = { x: 290, y: LANTAI - 352, s: 1 };
/** Pcs ke-i di meja, skala 1,18. */
const S_BARIS = 1.18;
const diBaris = (i: number): Pose => ({ x: TENGAH_BARIS[i] - 75, y: LANTAI - 90 - 88 * S_BARIS, s: S_BARIS });

export const PoDatang: Adegan = ({ t }) => {
  const kardusX = lintasan(t, [
    [0.3, { x: 860, y: 0 }],
    [1.4, { x: 0, y: 0 }],
    [5.2, { x: 0, y: 0 }],
    [6.0, { x: -900, y: 0 }],
  ]).x;
  const buka = maju01(t, 3.3, 0.6);
  const keluar = (i: number) => 3.9 + [0, 0.36, 1.08, 0.72][i];
  const barang = DATANG.map((_, i): Pindah & { lepas: number } => {
    const m = keluar(i);
    return {
      jenis: "baju",
      lepas: m + 0.34,
      jalan: [
        [m, { x: KARDUS.x + 145, y: KARDUS.y + 150, s: 1 }],
        [m + 0.34, { x: KARDUS.x + 145, y: KARDUS.y - 150, s: 1.05 }],
        [m + 0.86, diBaris(i), 26],
      ],
    };
  });
  // Stiker keluar dari pencetak, dibaca sebentar, lalu ditempel. Yang pertama paling lama supaya terbaca.
  const CELAH = { x: 24, y: 636 };
  const stiker = [
    { m: 6.7, baca: 1.7 },
    { m: 9.4, baca: 0.3 },
    { m: 10.2, baca: 0.3 },
    { m: 11.0, baca: 0.3 },
  ].map(({ m, baca }, i) => {
    const cepat = i === 0 ? 0.5 : 0.36;
    const tempel = m + 0.3 + cepat + baca + 0.45;
    const jalan: TitikLintasan[] = [
      [m, { ...CELAH, s: 0.34, o: 0 }],
      [m + 0.06, { ...CELAH, s: 0.34 }],
      [m + 0.3, { x: CELAH.x, y: CELAH.y + 46, s: 0.38 }],
      [m + 0.3 + cepat, { x: 476, y: 566, s: 1 }],
      [m + 0.3 + cepat + baca, { x: 476, y: 566, s: 1 }],
      [tempel, { x: TENGAH_BARIS[i] - 230, y: LANTAI - 88 * S_BARIS + 38 - 125, s: 0.3 }],
    ];
    return { mulai: m, tempel, jalan };
  });
  const rak = taruh(t, 5.9, 0.5);
  const hilangRak = (1 - rak) * -420;
  return (
    <>
      <Benda p={{ x: KARDUS.x + kardusX, y: KARDUS.y }} w={440} h={360}>
        <Kardus
          buka={buka}
          isi={`${PRODUK}, 4 pcs`}
          muka={
            <div style={{ position: "absolute", left: 20, width: 400, top: 118, display: "flex", justifyContent: "center", mixBlendMode: "multiply" }}>
              <Cap p={taruh(t, 2.3, 0.35)} ukuran={56} miring={-4}>
                Ready
              </Cap>
            </div>
          }
        >
          {barang.map((b, i) => (t > b.jalan[0][0] && t < b.lepas ? <DiWadah key={i} t={t} b={b} k={{ x: KARDUS.x, y: KARDUS.y, s: 1 }}><Barang warnaKain={DATANG[i].warnaKain} /></DiWadah> : null))}
        </Kardus>
      </Benda>
      {barang.map((b, i) =>
        t >= b.lepas ? (
          <DiPanggung key={i} t={t} b={b}>
            <Barang warnaKain={DATANG[i].warnaKain} nama={DATANG[i].nama} stiker={taruh(t, stiker[i].tempel - 0.12, 0.3)} />
          </DiPanggung>
        ) : null,
      )}
      {t > 5.9 ? (
        <div style={{ position: "absolute", left: 0, top: 0, transform: `translateX(${hilangRak}px)` }}>
          <Benda p={{ x: 104, y: 640 }} w={300} h={190}>
            <Pencetak />
          </Benda>
          <Benda p={{ x: 64, y: 824 }} w={380} h={70}>
            <RakDinding lebar={380} />
          </Benda>
        </div>
      ) : null}
      {stiker.map((s, i) =>
        t > s.mulai && t < s.tempel ? (
          <Benda key={i} p={lintasan(t, s.jalan)} w={460} h={250}>
            <StikerBesar produk={PRODUK} varian={DATANG[i].varian} sku={DATANG[i].sku} nama={DATANG[i].nama} />
          </Benda>
        ) : null,
      )}
    </>
  );
};

// ─── 6. Masuk kresek pesanan ────────────────────────────────────────────────────────────────────────
const TIGA: { nama: "Rina" | "Sari" | "Dewi"; k: Wadah }[] = [
  { nama: "Rina", k: { x: 60, y: 610, s: 0.95 } },
  { nama: "Sari", k: { x: 367, y: 610, s: 0.95 } },
  { nama: "Dewi", k: { x: 675, y: 610, s: 0.95 } },
];
/** Tinggi angkat: alas barang tepat di atas bibir kresek, tangannya masih di bawah papan nama layar. */
const ANGKAT = 562;
const { w: BW, h: BH } = UKURAN_BARANG.baju;

export const MasukKresek: Adegan = ({ t }) => {
  const tujuan = [
    { k: 0, tempat: TEMPAT.kiri },
    { k: 0, tempat: TEMPAT.kanan },
    { k: 1, tempat: TEMPAT.tengah },
    { k: 2, tempat: TEMPAT.tengah },
  ];
  const JEDA = 1.02;
  const ambil = (i: number) => 1.0 + i * JEDA;
  const barang = tujuan.map(({ k, tempat }, i): Pindah & { masuk: number; k: number } => {
    const m = ambil(i);
    const akhir = keluarWadah(TIGA[k].k, tempat, BW, BH);
    return {
      jenis: "baju",
      masuk: m + 0.62,
      k,
      jalan: [
        [m, { x: TENGAH_BARIS[i] - 75, y: LANTAI - 178 }],
        [m + 0.55, { x: akhir.x, y: ANGKAT, s: 0.95 }],
        [m + 0.68, { x: akhir.x, y: ANGKAT, s: 0.95 }],
        [m + 1.05, akhir],
      ],
    };
  });
  const jepit = (p: Pose): Pose => ({ x: p.x + 75, y: p.y + 14 });
  const tangan = lintasan(t, [
    [0.4, { x: 1190, y: 800 }],
    ...barang.flatMap((b, i): TitikLintasan[] => [
      [ambil(i), jepit(b.jalan[0][1])],
      [ambil(i) + 0.55, jepit(b.jalan[1][1])],
      [ambil(i) + 0.66, jepit(b.jalan[2][1])],
    ]),
    [ambil(3) + 1.4, { x: 1190, y: 560 }],
  ]);
  const denyut = (i: number) => {
    const u = maju01(t, 5.7 + i * 0.7, 0.3) * (1 - maju01(t, 6.25 + i * 0.7, 0.35));
    return u;
  };
  const kertas = maju01(t, 9.2, 0.5, (n) => 1 - (1 - n) ** 3);
  const buku = taruh(t, 8.8, 0.45);
  return (
    <>
      <Gantungan y={566} kait={TIGA.flatMap(({ k }) => [k.x + 54, k.x + 206])} />
      {TIGA.map(({ nama, k }, i) => (
        <KresekDi key={nama} k={k} nama={nama} sorot={denyut(i)}>
          {barang.map((b, j) => (b.k === i && t >= b.masuk ? <DiWadah key={j} t={t} b={b} k={k}><Barang warnaKain={DATANG[j].warnaKain} nama={DATANG[j].nama} /></DiWadah> : null))}
        </KresekDi>
      ))}
      {barang.map((b, i) =>
        t < b.masuk ? (
          <DiPanggung key={i} t={t} b={b}>
            <Barang warnaKain={DATANG[i].warnaKain} nama={DATANG[i].nama} />
          </DiPanggung>
        ) : null,
      )}
      {t > 0.4 && t < ambil(3) + 1.4 ? (
        <Benda p={tangan} w={0} h={0}>
          <Tangan nama="Anda" anda kiri={tangan.x > 700} />
        </Benda>
      ) : null}
      {t > 9.2 ? (
        <div style={{ position: "absolute", left: 180, top: 1036, width: 780, height: 132, overflow: "hidden" }}>
          <div style={{ transform: `translateX(${(1 - kertas) * -780}px)` }}>
            <Kertas style={{ width: 764, height: 118, boxSizing: "border-box", padding: "0 26px 0 60px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <div style={{ display: "flex", alignItems: "baseline", gap: 22 }}>
                <span style={{ ...gayaJudul, fontSize: 46, color: warna.navy }}>Dewi</span>
                <span style={{ ...gayaSemiPadat, fontSize: 36, color: warna.tinta }}>Mocca M, 1 pcs</span>
              </div>
              <span style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 36, color: warna.navy, backgroundColor: warna.navyLembut, borderRadius: 4, padding: "10px 16px 12px" }}>Belum Ready</span>
            </Kertas>
          </div>
        </div>
      ) : null}
      {t > 8.8 ? (
        <Benda p={{ ...letakBuku(134, LANTAI, 0.32), x: letakBuku(134, LANTAI, 0.32).x - (1 - buku) * 320 }} w={900} h={620}>
          <BukuPO produk={PRODUK} buka={0} cap={{ teks: "Closed PO", p: 1 }} baris={[]} />
        </Benda>
      ) : null}
    </>
  );
};

// ─── 7. Ready stock dari rak ────────────────────────────────────────────────────────────────────────
const RAK = { x: 60, y: LANTAI - 636 };

export const AmbilDariRak: Adegan = ({ t }) => {
  const k = kresekDiMeja(596, 1.15);
  const mulut = { x: k.x + 150 * k.s - 75, y: k.y + 122 * k.s - 59 - 86 };
  const akhir = keluarWadah(k, TEMPAT.depan, UKURAN_BARANG.hijab.w, UKURAN_BARANG.hijab.h);
  const diRak: Pose = { x: RAK.x + 104 - 75, y: RAK.y + 430 - 5 * 24 + 13 - 59, s: 0.76 };
  const AMBIL = 2.0;
  const MASUK = 4.75;
  const hijab: Pindah = {
    jenis: "hijab",
    jalan: [
      [AMBIL, diRak],
      [2.5, { ...diRak, y: diRak.y - 70, s: 0.9 }],
      [4.0, { ...mulut, s: k.s }, 70],
      [MASUK, { ...mulut, s: k.s }],
      [5.15, akhir],
    ],
  };
  const jepit = (p: Pose): Pose => ({ x: p.x + 75, y: p.y + 59 - 48 * (p.s ?? 1) });
  const tangan = lintasan(t, [
    [0.7, { x: 1190, y: 640 }],
    [1.7, jepit(diRak)],
    [AMBIL, jepit(diRak)],
    [2.5, jepit(hijab.jalan[1][1])],
    [4.0, jepit(hijab.jalan[2][1]), 70],
    [MASUK, jepit(hijab.jalan[3][1])],
    [5.6, { x: 1190, y: 600 }],
  ]);
  const sorot = maju01(t, 6.6, 0.3) * (1 - maju01(t, 8.2, 0.4));
  const isi = <Barang jenis="hijab" warnaKain="dusty" />;
  return (
    <>
      <Benda p={RAK} w={420} h={640}>
        <Rak stok={t >= AMBIL ? 4 : 5} lapisDusty={t >= AMBIL ? 4 : 5} sorot={sorot} />
      </Benda>
      <KresekDi k={k} nama="Rina">
        <Benda p={TEMPAT.kiri} w={BW} h={BH}><Barang warnaKain="olive" nama="Rina" /></Benda>
        <Benda p={TEMPAT.kanan} w={BW} h={BH}><Barang warnaKain="olive" nama="Rina" /></Benda>
        {t >= MASUK ? <DiWadah t={t} b={hijab} k={k}>{isi}</DiWadah> : null}
      </KresekDi>
      {t >= AMBIL && t < MASUK ? <DiPanggung t={t} b={hijab}>{isi}</DiPanggung> : null}
      {t > 0.7 && t < 5.6 ? (
        <Benda p={tangan} w={0} h={0}>
          <Tangan nama="Rina" />
        </Benda>
      ) : null}
    </>
  );
};
