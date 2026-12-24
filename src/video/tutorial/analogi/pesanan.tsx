import { Lock } from "lucide-react";
import { warna } from "../../../brand";
import {
  Angka,
  Benda,
  BukuPO,
  Cap,
  ChatMasuk,
  Kalender,
  LabelBenda,
  lintasan,
  maju01,
  mataPena,
  matApcs,
  MesinJahit,
  NotaDP,
  Orang,
  Pena,
  Rekap,
  taruh,
  titikPcs,
  titikRekap,
  Uang,
  type BarisBuku,
  type Pose,
} from "../../../komponen/analogi";
import { DEWI, Foto, halus, LANTAI, letakBuku, PRODUK, RINA, RUPA, SARI, type Adegan } from "./bersama";

/** Adegan 1–4: buku PO dibuka dan ditutup, nota DP, pesan ke supplier. */

const BUKU = { x: 60, y: 546 } as const;
const penaDiBuku = (p: { x: number; y: number }) => ({ x: BUKU.x + p.x, y: BUKU.y + p.y });
/** Tempat pena menunggu: di luar layar, kanan bawah buku. */
const POJOK: Pose = { x: 1130, y: 1010 };

/** Gerak pena mencoret jumlah lama lalu menulis jumlah baru di baris ke-`i`. */
const coretGanti = (i: number, coret: number, ganti: number) => {
  const j = penaDiBuku(matApcs(i));
  return {
    datang: { x: j.x - 14, y: j.y + 8 },
    titik: [
      [coret, { x: j.x - 14, y: j.y + 8 }],
      [coret + 0.26, { x: j.x + 20, y: j.y - 4 }],
      [ganti, { x: j.x + 30, y: j.y - 4 }],
      [ganti + 0.32, { x: j.x + 52, y: j.y + 8 }],
    ] as [number, Pose][],
  };
};

// ─── 1. Open PO ─────────────────────────────────────────────────────────────────────────────────────
export const OpenPO: Adegan = ({ t }) => {
  const TULIS = { rina: [3.9, 5.1], anda: [9.05, 10.3] } as const;
  const CORET = 5.42;
  const GANTI = 5.86;
  const pRina = maju01(t, TULIS.rina[0], TULIS.rina[1] - TULIS.rina[0], (n) => n);
  const pSari = maju01(t, TULIS.anda[0], TULIS.anda[1] - TULIS.anda[0], (n) => n);
  const baris: BarisBuku[] = [
    { ...RINA, tulis: pRina, ralat: { lama: "1", coret: maju01(t, CORET, 0.26), ganti: maju01(t, GANTI, 0.32) } },
    { ...SARI, tulis: pSari },
  ];
  const g = coretGanti(0, CORET, GANTI);
  const [r0, r1] = TULIS.rina;
  const rina =
    t < r0
      ? lintasan(t, [[r0 - 0.6, POJOK], [r0, penaDiBuku(mataPena(RINA, 0, 0))]])
      : t < r1
        ? penaDiBuku(mataPena(RINA, 0, pRina))
        : lintasan(t, [[r1, penaDiBuku(mataPena(RINA, 0, 1))], ...g.titik, [GANTI + 0.42, g.titik[3][1]], [GANTI + 1.1, POJOK]]);
  const [a0, a1] = TULIS.anda;
  const anda =
    t < a0
      ? lintasan(t, [[a0 - 0.6, POJOK], [a0, penaDiBuku(mataPena(SARI, 1, 0))]])
      : t < a1
        ? penaDiBuku(mataPena(SARI, 1, pSari))
        : lintasan(t, [[a1, penaDiBuku(mataPena(SARI, 1, 1))], [a1 + 0.55, { x: 800, y: 1010 }]]);
  return (
    <>
      <Benda p={BUKU} w={900} h={620}>
        <BukuPO produk={PRODUK} buka={maju01(t, 1.95, 1, halus)} baris={baris} />
      </Benda>
      {t > r0 - 0.6 && t < GANTI + 1.1 ? (
        <Benda p={rina} w={0} h={0}>
          <Pena nama="Rina" />
        </Benda>
      ) : null}
      {t > a0 - 0.6 ? (
        <Benda p={anda} w={0} h={0}>
          <Pena nama="Anda" anda />
        </Benda>
      ) : null}
      <div style={{ position: "absolute", left: 60, top: 374 }}>
        <ChatMasuk nama="Sari" pesan="Kak, tolong catatkan Gamis Aisyah Mocca M, 1 pcs ya" jam="10.24" p={taruh(t, 7.5, 0.45)} foto={<Foto siapa="Sari" />} />
      </div>
    </>
  );
};

// ─── 2. Closed PO ───────────────────────────────────────────────────────────────────────────────────
export const ClosedPO: Adegan = ({ t }) => {
  const TUTUP = 1.55;
  const BUKA_LAGI = 9.1;
  const CORET = 10.72;
  const GANTI = 11.2;
  const buka = 1 - maju01(t, TUTUP, 0.85, halus) + maju01(t, BUKA_LAGI, 0.8, halus);
  // Pena Rina dua kali mental di sampul yang sudah ditutup: mau menulis, lalu mau mengubah.
  const TOLAK = [6.42, 7.42];
  const rina = lintasan(t, [
    [5.6, { x: 1130, y: 760 }],
    [TOLAK[0], { x: 640, y: 852 }],
    [TOLAK[0] + 0.24, { x: 752, y: 784, r: 10 }],
    [TOLAK[0] + 0.5, { x: 728, y: 806, r: 4 }],
    [TOLAK[1] - 0.22, { x: 728, y: 806, r: 4 }],
    [TOLAK[1], { x: 648, y: 862 }],
    [TOLAK[1] + 0.24, { x: 772, y: 776, r: 12 }],
    [TOLAK[1] + 0.55, { x: 750, y: 796, r: 5 }],
    [8.2, { x: 750, y: 796, r: 5 }],
    [8.85, { x: 1130, y: 700 }],
  ]);
  const getar = TOLAK.reduce((s, m) => s + (t > m && t < m + 0.5 ? Math.sin((t - m) * 50) * 2.2 * (m + 0.5 - t) : 0), 0);
  const gembok = taruh(t, TOLAK[0] + 0.02, 0.35) * (1 - maju01(t, BUKA_LAGI - 0.25, 0.25));
  const g = coretGanti(2, CORET, GANTI);
  const anda = lintasan(t, [[CORET - 0.85, POJOK], [CORET - 0.1, g.datang], ...g.titik, [GANTI + 0.5, g.titik[3][1]], [GANTI + 1.1, { x: 1010, y: 1000 }]]);
  return (
    <>
      <Benda p={{ ...BUKU, r: getar }} w={900} h={620}>
        <BukuPO produk={PRODUK} buka={buka} cap={{ teks: "Closed PO", p: taruh(t, 3.95, 0.35) }} baris={[RINA, SARI, { ...DEWI, ralat: { lama: "3", coret: maju01(t, CORET, 0.26), ganti: maju01(t, GANTI, 0.32) } }]} />
      </Benda>
      <Benda p={{ x: 762, y: 368, r: 3 }} w={190} h={210}>
        <Kalender kepala="TUTUP PO" kini={{ hari: "31", keterangan: "Desember" }} berikut={{ hari: "1", keterangan: "Januari" }} sobek={maju01(t, 0.72, 0.5, (n) => n * n)} />
      </Benda>
      {gembok > 0 ? (
        <Benda p={{ x: 450, y: 1034, s: gembok * (1 + 0.12 * Math.max(0, 1 - Math.abs(t - TOLAK[1] - 0.1) / 0.2)) }} w={120} h={120}>
          <div style={{ width: 120, height: 120, borderRadius: 60, backgroundColor: warna.kertas, display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 16px 34px -10px rgba(8,6,40,0.7)" }}>
            <Lock size={68} strokeWidth={2.4} color={warna.navy} />
          </div>
        </Benda>
      ) : null}
      {t > 5.6 && t < 8.85 ? (
        <Benda p={rina} w={0} h={0}>
          <Pena nama="Rina" />
        </Benda>
      ) : null}
      {t > CORET - 0.85 ? (
        <Benda p={anda} w={0} h={0}>
          <Pena nama="Anda" anda labelKiri />
        </Benda>
      ) : null}
    </>
  );
};

// ─── 3. Nota DP ─────────────────────────────────────────────────────────────────────────────────────
const PEMESAN = [
  { nama: "Rina", varian: "Olive M, 2 pcs", dp: "Rp100.000" },
  { nama: "Sari", varian: "Mocca M, 1 pcs", dp: "Rp50.000" },
  { nama: "Dewi", varian: "Mocca M, 2 pcs", dp: "Rp100.000" },
] as const;

export const TagihanDP: Adegan = ({ t }) => {
  const s = 0.8;
  const buku = letakBuku(510, LANTAI, s);
  const turun = maju01(t, 3.85, 0.6, halus);
  return (
    <>
      {/* dipotong di tepi meja: orang dan buku muncul atau turun dari balik meja */}
      <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: LANTAI + 8, overflow: "hidden" }}>
        {PEMESAN.map((o, i) => {
          const naik = taruh(t, 4.2 + i * 0.14, 0.45);
          return (
            <Benda key={o.nama} p={{ x: 90 + i * 310, y: LANTAI - 246 + (1 - naik) * 300, o: Math.min(1, naik * 3) }} w={220} h={250}>
              <Orang {...RUPA[o.nama]} />
            </Benda>
          );
        })}
        <Benda p={{ ...buku, y: buku.y + turun * 620 }} w={900} h={620}>
          <BukuPO produk={PRODUK} buka={0} cap={{ teks: "Closed PO", p: 1 }} baris={[]} />
        </Benda>
      </div>
      {PEMESAN.map((o, i) => {
        const m = 1.9 + i * 0.4;
        const terima = 4.62 + i * 0.12;
        const x = 65 + i * 310;
        const p = lintasan(t, [
          [m - 0.1, { x: 375, y: 700, s: 0.5, o: 0 }],
          [m, { x: 375, y: 680, s: 0.55, o: 1 }],
          [m + 0.62, { x, y: 392, r: [-3, 1.5, 3][i] }, 50],
          [terima, { x, y: 392, r: [-3, 1.5, 3][i] }],
          [terima + 0.45, { x, y: 560, r: [-2, 1, 2][i] }],
        ]);
        const bayar = 5.75 + i * 0.2;
        return (
          <div key={o.nama}>
            <Benda p={p} w={270} h={330}>
              <NotaDP nama={o.nama} varian={o.varian} nominal={o.dp} lunas={taruh(t, bayar + 0.72, 0.35)} />
            </Benda>
            {t > bayar && t < bayar + 0.85 ? (
              <Benda
                p={lintasan(t, [
                  [bayar, { x: x + 25, y: 1010, s: 0.7, o: 0 }],
                  [bayar + 0.14, { x: x + 25, y: 980, s: 0.85, o: 1 }],
                  [bayar + 0.66, { x: x + 25, y: 770, s: 0.95, o: 1 }],
                  [bayar + 0.84, { x: x + 25, y: 760, s: 0.8, o: 0 }],
                ])}
                w={220}
                h={120}
              >
                <Uang nominal={o.dp} />
              </Benda>
            ) : null}
          </div>
        );
      })}
    </>
  );
};

// ─── 4. Pesan ke supplier ───────────────────────────────────────────────────────────────────────────
export const PesanSupplier: Adegan = ({ t }) => {
  // Buku berskala S berpusat di (510, 620): titik lokal → panggung.
  const S = 0.8;
  const BUKU_ATAS: Pose = { x: 60, y: 312, s: S };
  const diPanggung = (p: { x: number; y: number }) => ({ x: BUKU_ATAS.x + 450 + (p.x - 450) * S, y: BUKU_ATAS.y + 310 + (p.y - 310) * S });
  const REKAP = { x: 330, y: 836 };
  // Angka pcs tiap baris terbang ke baris variannya di rekap: "per warna dan ukuran".
  const hitung = [
    { dari: 0, ke: 0, pcs: 2, m: 1.62 },
    { dari: 1, ke: 1, pcs: 1, m: 2.32 },
    { dari: 2, ke: 1, pcs: 2, m: 3.0 },
  ];
  const TERBANG = 0.56;
  const jumlah = (ke: number) => hitung.reduce((s, h) => s + (h.ke === ke && t >= h.m + TERBANG ? h.pcs : 0), 0);
  const PINDAH = 4.2;
  const bukuPergi = maju01(t, PINDAH, 0.5, halus);
  const rekapMasuk = taruh(t, 0.72, 0.45);
  const rekap = lintasan(t, [
    [PINDAH, REKAP],
    [PINDAH + 0.55, { x: 72, y: 834, r: -2 }],
  ]);
  const NYALA = 5.72;
  const jalan = Math.max(0, t - NYALA);
  const mesinX = 492 + (1 - maju01(t, PINDAH + 0.05, 0.55, halus)) * 640;
  const isiRekap = <Rekap produk={PRODUK} baris={[{ varian: "Olive M", pcs: jumlah(0) }, { varian: "Mocca M", pcs: jumlah(1) }]} sorotTotal={maju01(t, 5.95, 0.4)} />;
  return (
    <>
      {bukuPergi < 1 ? (
        <Benda p={{ ...BUKU_ATAS, x: BUKU_ATAS.x - bukuPergi * 1000 }} w={900} h={620}>
          <BukuPO produk={PRODUK} buka={1} baris={[RINA, SARI, DEWI]} />
        </Benda>
      ) : null}
      {t > PINDAH ? (
        <>
          <Benda p={{ x: mesinX, y: LANTAI - 374 }} w={460} h={380}>
            <MesinJahit putar={jalan * 260} jarum={jalan > 0 ? (1 - Math.cos(jalan * 18)) / 2 : 0} geserKain={jalan * 70} />
          </Benda>
          <div style={{ position: "absolute", left: mesinX, width: 460, top: 1196, display: "flex", justifyContent: "center" }}>
            <LabelBenda ukuran={40}>Supplier</LabelBenda>
          </div>
        </>
      ) : null}
      <Benda p={{ ...rekap, y: rekap.y + (1 - rekapMasuk) * 200, o: Math.min(1, rekapMasuk * 2) }} w={380} h={342}>
        {isiRekap}
      </Benda>
      {/* salinan rekapnya dikirim ke supplier */}
      {t > 4.9 && t < NYALA ? (
        <Benda
          p={lintasan(t, [
            [4.9, { x: 72, y: 834, r: -2, s: 1 }],
            [5.56, { x: 512, y: 690, r: 5, s: 0.42 }, 90],
            [NYALA, { x: 512, y: 760, r: 5, s: 0.3, o: 0 }],
          ])}
          w={380}
          h={342}
        >
          <Rekap produk={PRODUK} baris={[{ varian: "Olive M", pcs: 2 }, { varian: "Mocca M", pcs: 3 }]} />
        </Benda>
      ) : null}
      {hitung.map((h) => {
        if (t < h.m - 0.25 || t > h.m + TERBANG + 0.12) return null;
        const a = diPanggung(titikPcs(h.dari));
        const b = titikRekap(h.ke);
        const p = lintasan(t, [
          [h.m - 0.25, { ...a, s: 0.4, o: 0 }],
          [h.m - 0.08, { ...a, s: 1.1, o: 1 }],
          [h.m, { ...a, s: 1, o: 1 }],
          [h.m + TERBANG, { x: REKAP.x + b.x, y: REKAP.y + b.y, s: 0.9, o: 1 }, 26],
          [h.m + TERBANG + 0.12, { x: REKAP.x + b.x, y: REKAP.y + b.y, s: 0.6, o: 0 }],
        ]);
        return (
          <Benda key={h.dari} p={p} w={0} h={0}>
            <Angka n={h.pcs} />
          </Benda>
        );
      })}
      <div style={{ position: "absolute", left: 60, width: 900, top: 520, display: "flex", justifyContent: "center" }}>
        <Cap p={taruh(t, 6.3, 0.35)} ukuran={92} terang miring={-5}>
          Dalam produksi
        </Cap>
      </div>
    </>
  );
};
