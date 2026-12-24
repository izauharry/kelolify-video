import { gayaJudul, gayaSemiPadat, warna } from "../../../brand";
import { Kertas } from "../../../komponen";
import {
  Angka,
  Barang,
  Benda,
  BukuKecil,
  BukuPO,
  Gantungan,
  Kalender,
  Kardus,
  keluarWadah,
  LabelBenda,
  lintasan,
  maju01,
  Orang,
  Pencetak,
  Rak,
  RakDinding,
  Silang,
  StikerBesar,
  taruh,
  Tangan,
  type Pose,
  type TitikLintasan,
  type Wadah,
  type WarnaKain,
} from "../../../komponen/analogi";
import { denyut, DEWI, DiPanggung, DiWadah, halus, KresekDi, kresekDiMeja, LANTAI, letakBuku, Panah, PRODUK, RINA, RUPA, SARI, TEMPAT, UKURAN_BARANG, type Adegan, type Pindah } from "./bersama";

/** Adegan 5–8: PO datang dan ditandai ready, stiker nama, masuk kresek pesanan, ready stock dari rak. */

/** Empat pcs yang datang dari supplier, urut dari kiri di meja. */
const DATANG: { nama: string; warnaKain: WarnaKain; varian: string; sku: string }[] = [
  { nama: "Rina", warnaKain: "olive", varian: "Olive M", sku: "GA-OL-M" },
  { nama: "Rina", warnaKain: "olive", varian: "Olive M", sku: "GA-OL-M" },
  { nama: "Sari", warnaKain: "mocca", varian: "Mocca M", sku: "GA-MC-M" },
  { nama: "Dewi", warnaKain: "mocca", varian: "Mocca M", sku: "GA-MC-M" },
];
const TENGAH_BARIS = [165, 395, 625, 855];
/** Pcs ke-i di meja. */
const S_BARIS = 1.18;
const diBaris = (i: number): Pose => ({ x: TENGAH_BARIS[i] - 75, y: LANTAI - 90 - 88 * S_BARIS, s: S_BARIS });

// ─── 5. PO datang, tandai ready ─────────────────────────────────────────────────────────────────────
const KARDUS = { x: 290, y: LANTAI - 352, s: 1 };

export const PoDatang: Adegan = ({ t }) => {
  // Beberapa minggu kemudian: kalendernya disobek, lalu kardusnya datang.
  const MINGGU = ["1", "2", "3", "4"];
  const sobekan = [0.2, 0.55, 0.9];
  const ke = sobekan.filter((m) => t >= m + 0.3).length;
  const kalender = lintasan(t, [
    [1.45, { x: 415, y: 560, s: 1.7 }],
    [1.85, { x: 415, y: 120, s: 1.3, o: 0 }],
  ]);
  const kardusX = lintasan(t, [
    [1.6, { x: 860, y: 0 }],
    [2.45, { x: 0, y: 0 }],
    [5.0, { x: 0, y: 0 }],
    [5.6, { x: -900, y: 0 }],
  ]).x;
  const keluar = (i: number) => 3.62 + i * 0.32;
  const barang = DATANG.map((_, i): Pindah & { lepas: number } => {
    const m = keluar(i);
    return {
      jenis: "baju",
      lepas: m + 0.28,
      jalan: [
        [m, { x: KARDUS.x + 145, y: KARDUS.y + 150, s: 1 }],
        [m + 0.28, { x: KARDUS.x + 145, y: KARDUS.y - 150, s: 1.05 }],
        [m + 0.72, diBaris(i), 26],
      ],
    };
  });
  const buku = maju01(t, 4.98, 0.55, halus);
  const TANDA = [5.68, 6.08, 6.5];
  const milik = [[0, 1], [2], [3]];
  const lompat = (i: number) => TANDA.reduce((s, m, b) => s + (milik[b].includes(i) ? denyut(t, m, 0.45) : 0), 0);
  const tanda = (i: number, pcs: string) => ({ pcs, p: taruh(t, TANDA[i], 0.32) });
  return (
    <>
      {t < 1.85 ? (
        <Benda p={kalender} w={190} h={210}>
          <Kalender kepala="MINGGU" kini={{ hari: MINGGU[ke] }} berikut={{ hari: MINGGU[Math.min(3, ke + 1)] }} sobek={ke < 3 ? maju01(t, sobekan[ke], 0.3, (n) => n * n) : 0} />
        </Benda>
      ) : null}
      {buku > 0 ? (
        <Benda p={{ x: 60, y: 312 - (1 - buku) * 900, s: 0.8 }} w={900} h={620}>
          <BukuPO
            produk={PRODUK}
            buka={1}
            baris={[
              { ...RINA, ready: tanda(0, "2") },
              { ...SARI, ready: tanda(1, "1") },
              { ...DEWI, ready: tanda(2, "1") },
            ]}
          />
        </Benda>
      ) : null}
      <Benda p={{ x: KARDUS.x + kardusX, y: KARDUS.y }} w={440} h={360}>
        <Kardus buka={maju01(t, 2.95, 0.55)} isi={PRODUK}>
          {barang.map((b, i) => (t > b.jalan[0][0] && t < b.lepas ? <DiWadah key={i} t={t} b={b} k={KARDUS}><Barang warnaKain={DATANG[i].warnaKain} /></DiWadah> : null))}
        </Kardus>
      </Benda>
      {barang.map((b, i) =>
        t >= b.lepas ? (
          <div key={i} style={{ transform: `translateY(${-34 * lompat(i)}px)` }}>
            <DiPanggung t={t} b={b}>
              <Barang warnaKain={DATANG[i].warnaKain} />
            </DiPanggung>
          </div>
        ) : null,
      )}
      {barang.map((_, i) => {
        const p = taruh(t, keluar(i) + 0.6, 0.3) * (1 - maju01(t, 5.35, 0.25));
        return p > 0 ? (
          <Benda key={i} p={{ x: TENGAH_BARIS[i], y: 912, s: p, o: Math.min(1, p * 2) }} w={0} h={0}>
            <Angka n={i + 1} ukuran={84} />
          </Benda>
        ) : null;
      })}
    </>
  );
};

// ─── 6. Stiker nama ─────────────────────────────────────────────────────────────────────────────────
const SIAPA = [
  { nama: "Rina", cx: 280 },
  { nama: "Sari", cx: 625 },
  { nama: "Dewi", cx: 855 },
] as const;

export const TempelStiker: Adegan = ({ t }) => {
  // Stiker keluar dari pencetak, dibaca sebentar, lalu ditempel. Yang pertama paling lama supaya terbaca.
  const CELAH = { x: 24, y: 424 };
  const BACA: Pose = { x: 470, y: 430, s: 1.05 };
  const stiker = [
    { m: 0.2, tumbuh: 0.45, baca: 1.95 },
    { m: 2.95, tumbuh: 0.32, baca: 0.18 },
    { m: 3.6, tumbuh: 0.32, baca: 0.18 },
    { m: 4.25, tumbuh: 0.32, baca: 0.18 },
  ].map(({ m, tumbuh, baca }, i) => {
    const tempel = m + 0.22 + tumbuh + baca + 0.42;
    const jalan: TitikLintasan[] = [
      [m, { ...CELAH, s: 0.34, o: 0 }],
      [m + 0.06, { ...CELAH, s: 0.34 }],
      [m + 0.22, { x: CELAH.x, y: CELAH.y + 46, s: 0.38 }],
      [m + 0.22 + tumbuh, BACA],
      [m + 0.22 + tumbuh + baca, BACA],
      [tempel, { x: TENGAH_BARIS[i] - 230, y: LANTAI - 88 * S_BARIS + 38 - 125, s: 0.3 }],
    ];
    return { mulai: m, tempel, jalan };
  });
  const rakPergi = maju01(t, 5.35, 0.45, halus);
  const DATANG_ORANG = 5.72;
  const naik = (i: number) => taruh(t, DATANG_ORANG + i * 0.12, 0.45);
  return (
    <>
      <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: LANTAI + 8, overflow: "hidden" }}>
        {SIAPA.map(({ nama, cx }, i) => {
          const p = naik(i);
          return p > 0 ? (
            <div key={nama} style={{ position: "absolute", left: 0, top: (1 - p) * 520 }}>
              <Benda p={{ x: cx - 110 * 1.1, y: 706, s: 1.1 }} w={220} h={250} asal="0 0">
                <Orang {...RUPA[nama]} badan={180} />
              </Benda>
              <div style={{ position: "absolute", left: cx - 150, width: 300, top: 622, display: "flex", justifyContent: "center" }}>
                <LabelBenda ukuran={42}>{nama}</LabelBenda>
              </div>
            </div>
          ) : null;
        })}
      </div>
      {DATANG.map((b, i) => {
        const terima = maju01(t, 6.42 + i * 0.1, 0.4, halus);
        const kena = denyut(t, stiker[i].tempel - 0.05, 0.3);
        const p = diBaris(i);
        return (
          <Benda key={i} p={{ ...p, y: p.y - 34 * terima, s: S_BARIS * (1 + 0.05 * kena) }} w={150} h={180}>
            <Barang warnaKain={b.warnaKain} nama={b.nama} stiker={taruh(t, stiker[i].tempel - 0.12, 0.3)} />
          </Benda>
        );
      })}
      {rakPergi < 1 ? (
        <div style={{ position: "absolute", left: 0, top: 0, transform: `translateX(${rakPergi * -480}px)` }}>
          <Benda p={{ x: 104, y: 428 }} w={300} h={190}>
            <Pencetak />
          </Benda>
          <Benda p={{ x: 64, y: 612 }} w={380} h={70}>
            <RakDinding lebar={380} />
          </Benda>
        </div>
      ) : null}
      {stiker.map((s, i) =>
        t > s.mulai && t < s.tempel ? (
          <Benda key={i} p={lintasan(t, s.jalan)} w={460} h={250}>
            <StikerBesar produk={PRODUK} varian={DATANG[i].varian} sku={DATANG[i].sku} nama={DATANG[i].nama} sorotNama={i === 0 ? maju01(t, 2.02, 0.35) : 0} />
          </Benda>
        ) : null,
      )}
    </>
  );
};

// ─── 7. Masuk kresek pesanan ────────────────────────────────────────────────────────────────────────
const TIGA: { nama: "Rina" | "Sari" | "Dewi"; k: Wadah }[] = [
  { nama: "Rina", k: { x: 60, y: 610, s: 0.95 } },
  { nama: "Sari", k: { x: 367, y: 610, s: 0.95 } },
  { nama: "Dewi", k: { x: 675, y: 610, s: 0.95 } },
];
/** Tinggi angkat: alas barang tepat di atas bibir kresek, tangannya masih di bawah bar langkah. */
const ANGKAT = 562;
const { w: BW, h: BH } = UKURAN_BARANG.baju;

export const MasukKresek: Adegan = ({ t }) => {
  const tujuan = [
    { k: 0, tempat: TEMPAT.kiri },
    { k: 0, tempat: TEMPAT.kanan },
    { k: 1, tempat: TEMPAT.tengah },
    { k: 2, tempat: TEMPAT.tengah },
  ];
  const ambil = (i: number) => 1.28 + i * 0.8;
  const barang = tujuan.map(({ k, tempat }, i): Pindah & { masuk: number; k: number } => {
    const m = ambil(i);
    const akhir = keluarWadah(TIGA[k].k, tempat, BW, BH);
    return {
      jenis: "baju",
      masuk: m + 0.5,
      k,
      jalan: [
        [m, { x: TENGAH_BARIS[i] - 75, y: LANTAI - 178 }],
        [m + 0.42, { x: akhir.x, y: ANGKAT, s: 0.95 }],
        [m + 0.5, { x: akhir.x, y: ANGKAT, s: 0.95 }],
        [m + 0.82, akhir],
      ],
    };
  });
  const jepit = (p: Pose): Pose => ({ x: p.x + 75, y: p.y + 14 });
  const PERGI = ambil(3) + 1.1;
  const tangan = lintasan(t, [
    [0.72, { x: 1190, y: 800 }],
    ...barang.flatMap((b, i): TitikLintasan[] => [
      [ambil(i), jepit(b.jalan[0][1])],
      [ambil(i) + 0.42, jepit(b.jalan[1][1])],
      [ambil(i) + 0.52, jepit(b.jalan[2][1])],
    ]),
    [PERGI, { x: 1190, y: 560 }],
  ]);
  const NAMA = [4.68, 5.12, 5.56];
  const buku = taruh(t, 8.75, 0.45);
  const kertas = maju01(t, 9.2, 0.5, (n) => 1 - (1 - n) ** 3);
  // Beberapa PO menuju satu kresek yang sama.
  const po = (i: number) => taruh(t, 6.45 + i * 0.28, 0.35) * (1 - maju01(t, 8.35, 0.3));
  const garis = (i: number) => maju01(t, 7.0 + i * 0.28, 0.35, halus) * (t < 8.35 ? 1 : 1 - maju01(t, 8.35, 0.25));
  return (
    <>
      <Gantungan y={566} kait={TIGA.flatMap(({ k }) => [k.x + 54, k.x + 206])} />
      {TIGA.map(({ nama, k }, i) => (
        <KresekDi key={nama} k={k} nama={nama} sorot={denyut(t, NAMA[i], 0.6) + (i === 0 ? denyut(t, 7.45, 0.8) : 0)}>
          {barang.map((b, j) => (b.k === i && t >= b.masuk ? <DiWadah key={j} t={t} b={b} k={k}><Barang warnaKain={DATANG[j].warnaKain} nama={DATANG[j].nama} /></DiWadah> : null))}
        </KresekDi>
      ))}
      {barang.map((b, i) =>
        t < b.masuk ? (
          <div key={i} style={{ position: "absolute", left: 0, top: 0, transform: `scale(${1 + 0.13 * denyut(t, 0.14 + i * 0.17, 0.42)})`, transformOrigin: `${TENGAH_BARIS[i]}px ${LANTAI - 60}px` }}>
            <DiPanggung t={t} b={b}>
              <Barang warnaKain={DATANG[i].warnaKain} nama={DATANG[i].nama} />
            </DiPanggung>
          </div>
        ) : null,
      )}
      {t > 0.72 && t < PERGI ? (
        <Benda p={tangan} w={0} h={0}>
          <Tangan nama="Anda" anda kiri={tangan.x > 700} />
        </Benda>
      ) : null}
      {["PO 1", "PO 2", "PO 3"].map((judul, i) => {
        const p = po(i);
        if (p <= 0) return null;
        const cx = 202 + i * 230;
        // Tiap buku menunjuk ke mulut kresek Rina.
        const d = i === 0 ? "M202 556 L202 690" : `M${cx} 556 L${cx} ${604 + i * 6} Q${cx} ${640 + i * 6} ${cx - 36} ${640 + i * 6} L${238} ${640 + i * 6}`;
        const panjang = i === 0 ? 134 : 50 + 57 + (cx - 36 - 238);
        return (
          <div key={judul}>
            {i === 0 ? <Panah d={d} panjang={panjang} p={garis(i)} ujung={{ x: 202, y: 690, arah: 90 }} /> : <Panah d={d} panjang={panjang} p={garis(i)} ujung={{ x: 238, y: 640 + i * 6, arah: 180 }} />}
            <Benda p={{ x: cx - 65, y: 384 - (1 - p) * 60, o: Math.min(1, p * 2) }} w={130} h={164}>
              <BukuKecil judul={judul} />
            </Benda>
          </div>
        );
      })}
      {t > 9.2 ? (
        <div style={{ position: "absolute", left: 180, top: 1036, width: 780, height: 132, overflow: "hidden" }}>
          <div style={{ transform: `translateX(${(1 - kertas) * -780}px)` }}>
            <Kertas style={{ width: 764, height: 118, boxSizing: "border-box", padding: "0 26px 0 60px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <div style={{ display: "flex", alignItems: "baseline", gap: 22 }}>
                <span style={{ ...gayaJudul, fontSize: 46, color: warna.navy }}>Dewi</span>
                <span style={{ ...gayaSemiPadat, fontSize: 36, color: warna.tinta }}>Mocca M, 1 pcs</span>
              </div>
              <span style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 36, color: warna.navy, backgroundColor: warna.navyLembut, borderRadius: 4, padding: "10px 16px 12px" }}>Belum datang</span>
            </Kertas>
          </div>
        </div>
      ) : null}
      {t > 8.75 ? (
        <Benda p={{ x: 66 - (1 - buku) * 260, y: LANTAI - 163 }} w={130} h={164}>
          <BukuKecil judul="PO" />
        </Benda>
      ) : null}
    </>
  );
};

// ─── 8. Ready stock dari rak ────────────────────────────────────────────────────────────────────────
const RAK = { x: 60, y: LANTAI - 636 };

export const AmbilDariRak: Adegan = ({ t }) => {
  const k = kresekDiMeja(596, 1.15);
  const mulut = { x: k.x + 150 * k.s - 75, y: k.y + 122 * k.s - 59 - 86 };
  const akhir = keluarWadah(k, TEMPAT.depan, UKURAN_BARANG.hijab.w, UKURAN_BARANG.hijab.h);
  const diRak: Pose = { x: RAK.x + 104 - 75, y: RAK.y + 430 - 5 * 24 + 13 - 59, s: 0.76 };
  const AMBIL = 4.22;
  const MASUK = 6.02;
  const hijab: Pindah = {
    jenis: "hijab",
    jalan: [
      [AMBIL, diRak],
      [AMBIL + 0.4, { ...diRak, y: diRak.y - 70, s: 0.9 }],
      [5.72, { ...mulut, s: k.s }, 70],
      [MASUK, { ...mulut, s: k.s }],
      [MASUK + 0.38, akhir],
    ],
  };
  const jepit = (p: Pose): Pose => ({ x: p.x + 75, y: p.y + 59 - 48 * (p.s ?? 1) });
  const tangan = lintasan(t, [
    [3.05, { x: 1190, y: 640 }],
    [AMBIL - 0.14, jepit(diRak)],
    [AMBIL, jepit(diRak)],
    [AMBIL + 0.4, jepit(hijab.jalan[1][1])],
    [5.72, jepit(hijab.jalan[2][1]), 70],
    [MASUK, jepit(hijab.jalan[3][1])],
    [MASUK + 0.7, { x: 1190, y: 600 }],
  ]);
  // Buku PO tidak ikut di jalur ini: disilang, lalu turun dari meja.
  const PERGI = 2.62;
  const buku = lintasan(t, [
    [PERGI, { x: 0, y: 0 }],
    [PERGI + 0.55, { x: 0, y: 760, r: 10 }],
  ]);
  const isi = <Barang jenis="hijab" warnaKain="dusty" />;
  const goyangRak = denyut(t, 0.78, 0.7);
  return (
    <>
      <Benda p={{ ...RAK, s: 1 + 0.025 * goyangRak }} w={420} h={640} asal="50% 100%">
        <Rak stok={t >= AMBIL ? 4 : 5} lapisDusty={t >= AMBIL ? 4 : 5} sorot={denyut(t, AMBIL, 1.3)} />
      </Benda>
      <KresekDi k={k} nama="Rina" sorot={denyut(t, 6.55, 0.6)}>
        <Benda p={TEMPAT.kiri} w={BW} h={BH}><Barang warnaKain="olive" nama="Rina" /></Benda>
        <Benda p={TEMPAT.kanan} w={BW} h={BH}><Barang warnaKain="olive" nama="Rina" /></Benda>
        {t >= MASUK ? <DiWadah t={t} b={hijab} k={k}>{isi}</DiWadah> : null}
      </KresekDi>
      {t >= AMBIL && t < MASUK ? <DiPanggung t={t} b={hijab}>{isi}</DiPanggung> : null}
      {t > 3.05 && t < MASUK + 0.7 ? (
        <Benda p={tangan} w={0} h={0}>
          <Tangan nama="Rina" />
        </Benda>
      ) : null}
      {t < PERGI + 0.55 ? (
        <Benda p={buku} w={1080} h={1920} asal="768px 1000px">
          <Benda p={letakBuku(768, LANTAI + 26, 0.62)} w={900} h={620}>
            <BukuPO produk={PRODUK} buka={0} baris={[]} />
          </Benda>
          <div style={{ position: "absolute", left: 768 - 120, top: LANTAI + 26 - 192 - 120 }}>
            <Silang p={maju01(t, 1.72, 0.55, (n) => n)} sisi={240} />
          </div>
        </Benda>
      ) : null}
    </>
  );
};
