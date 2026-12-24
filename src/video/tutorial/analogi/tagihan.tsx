import { Check } from "lucide-react";
import { warna } from "../../../brand";
import {
  Amplop,
  Barang,
  Benda,
  ChatMasuk,
  Kalender,
  keluarWadah,
  LabelBenda,
  lintasan,
  maju01,
  Nota,
  NotaKecil,
  Rak,
  Slip,
  taruh,
  type Pose,
} from "../../../komponen/analogi";
import { denyut, DiPanggung, DiWadah, Foto, goyang, halus, KresekDi, kresekDiMeja, LANTAI, TEMPAT, UKURAN_BARANG, type Adegan, type Pindah } from "./bersama";

/** Adegan 9–11: tagihan sampai lunas, tagihan batal dan keep hangus, cancel produk. */

const { w: BW, h: BH } = UKURAN_BARANG.baju;
const { w: HW, h: HH } = UKURAN_BARANG.hijab;

/** Rak berskala `s` di meja; `lapis` = letak lapis ke-n tumpukan dusty (barang dikembalikan ke sini). */
const rakDiMeja = (x: number, s: number) => ({
  p: { x, y: LANTAI - 636 * s, s } as Pose,
  lapis: (n: number): Pose => ({ x: x + 104 * s - 75, y: LANTAI - 636 * s + (430 - (n - 1) * 24 - 11) * s - 59, s: 0.75 * s }),
});

// ─── 9. Tagihan sampai lunas ────────────────────────────────────────────────────────────────────────
export const TagihanLunas: Adegan = ({ t }) => {
  const k = kresekDiMeja(56, 1.22);
  const slip = (mulai: number) => (1 - taruh(t, mulai, 0.5)) * 640;
  const cocok = taruh(t, 6.98, 0.35);
  const lunas = (i: number) => taruh(t, 10.1 + i * 0.3, 0.35);
  const g = goyang(t, 0.3);
  const NOTA = 1.8;
  return (
    <>
      <KresekDi k={k} nama="Rina">
        <Benda p={{ ...TEMPAT.kiri, r: TEMPAT.kiri.r + g }} w={BW} h={BH}><Barang warnaKain="olive" nama="Rina" lunas={lunas(0)} /></Benda>
        <Benda p={{ ...TEMPAT.kanan, r: TEMPAT.kanan.r - g }} w={BW} h={BH}><Barang warnaKain="olive" nama="Rina" lunas={lunas(1)} /></Benda>
        <Benda p={{ ...TEMPAT.depan, r: TEMPAT.depan.r + g }} w={HW} h={HH}><Barang jenis="hijab" warnaKain="dusty" lunas={lunas(2)} /></Benda>
      </KresekDi>
      <Benda p={{ x: 474, y: 392 + (1 - taruh(t, NOTA, 0.45)) * -60, o: maju01(t, NOTA, 0.2) }} w={486} h={360}>
        <Nota
          nama="Rina"
          lebar={486}
          tulis={maju01(t, NOTA + 0.35, 1.25, (n) => n)}
          lunas={taruh(t, 8.72, 0.35)}
          baris={[
            { isi: "Gamis Aisyah, 2 pcs", nilai: "370.000" },
            { isi: "Hijab Voal, 1 pcs", nilai: "65.000" },
            { isi: "DP yang sudah dibayar", nilai: "-100.000" },
          ]}
          total="Rp335.000"
        />
      </Benda>
      {t > 4.05 ? (
        <Benda p={{ x: 500 + slip(4.05), y: 806 }} w={460} h={142}>
          <Slip judul="Bukti transfer" dari="dari Rina" nominal="Rp335.000" lebar={460} />
        </Benda>
      ) : null}
      {t > 5.75 ? (
        <Benda p={{ x: 500 + slip(5.75), y: 976 }} w={460} h={142}>
          <Slip judul="Mutasi bank" dari="uang masuk" nominal="Rp335.000" lebar={460} gelap />
        </Benda>
      ) : null}
      {cocok > 0 ? (
        <Benda p={{ x: 854, y: 1040, s: cocok, o: Math.min(1, cocok * 2) }} w={86} h={86}>
          <div style={{ width: 86, height: 86, borderRadius: 43, backgroundColor: warna.navy, border: `6px solid ${warna.kertas}`, boxSizing: "border-box", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 10px 22px -8px rgba(8,6,40,0.7)" }}>
            <Check size={52} strokeWidth={3.4} color={warna.kertas} />
          </div>
        </Benda>
      ) : null}
    </>
  );
};

// ─── 10. Tagihan batal, keep hangus ─────────────────────────────────────────────────────────────────
export const TagihanBatal: Adegan = ({ t }) => {
  const k = kresekDiMeja(560, 1.12);
  const rak = rakDiMeja(40, 0.8);
  const TEMPEL: Pose = { x: 724, y: 570, r: 4 };
  const BATAL1 = 1.0;
  const LEPAS1 = 2.42;
  const NOTA2 = 6.75;
  const KALENDER = 7.35;
  const BATAL2 = 9.45;
  const LEPAS2 = 10.0;
  const lepas = (mulai: number) =>
    lintasan(t, [
      [mulai, TEMPEL],
      [mulai + 0.25, { ...TEMPEL, y: TEMPEL.y - 26, r: -3 }],
      [mulai + 1.0, { x: 1120, y: 860, r: 38 }],
    ]);
  const nota2 = t < LEPAS2 ? { ...TEMPEL, y: TEMPEL.y - (1 - taruh(t, NOTA2, 0.4)) * 150, o: maju01(t, NOTA2, 0.15) } : lepas(LEPAS2);
  // Kalender: 3 → 2 → 1 → Lewat.
  const sobekan = [7.75, 8.12, 8.5];
  const SOBEK = 0.34;
  const hari = [
    { hari: "3", keterangan: "hari lagi" },
    { hari: "2", keterangan: "hari lagi" },
    { hari: "1", keterangan: "hari lagi" },
    { hari: "Lewat", keterangan: "tempo" },
  ];
  const ke = sobekan.filter((s) => t >= s + SOBEK).length;
  const sobek = ke < 3 ? maju01(t, sobekan[ke], SOBEK, (n) => n * n) : 0;
  const kalender = taruh(t, KALENDER, 0.4);
  const asal = keluarWadah(k, TEMPAT.duaDepan, HW, HH);
  const KEMBALI = 10.85;
  const hijab: Pindah = {
    jenis: "hijab",
    jalan: [
      [KEMBALI, asal],
      [KEMBALI + 0.5, { x: asal.x, y: k.y + 122 * k.s - 59 - 96, s: k.s }],
      [KEMBALI + 1.2, { ...rak.lapis(4) }, 60],
    ],
  };
  const KELUAR = KEMBALI + 0.48;
  const TIBA = KEMBALI + 1.2;
  const g1 = goyang(t, 4.45, 1.2) + goyang(t, 12.9, 1.2);
  const kain = <Barang jenis="hijab" warnaKain="dusty" />;
  return (
    <>
      <Benda p={rak.p} w={420} h={640} asal="0 0">
        <Rak stok={t >= TIBA ? 4 : 3} lapisDusty={t >= TIBA ? 4 : 3} sorot={maju01(t, TIBA, 0.2) * (1 - maju01(t, TIBA + 0.8, 0.4))} />
      </Benda>
      <KresekDi k={k} nama="Dewi" sorot={denyut(t, 5.25, 0.7) + denyut(t, 13.9, 0.5)}>
        <Benda p={{ ...TEMPAT.duaKiri, r: -5 + g1 }} w={BW} h={BH}><Barang warnaKain="mocca" nama="Dewi" /></Benda>
        {t < KELUAR ? <Benda p={{ ...TEMPAT.duaDepan, r: 5 - goyang(t, 4.45, 1.2) }} w={HW} h={HH}>{t < KEMBALI ? kain : null}</Benda> : null}
        {t >= KEMBALI && t < KELUAR ? <DiWadah t={t} b={hijab} k={k}>{kain}</DiWadah> : null}
      </KresekDi>
      {t >= KELUAR && t < TIBA ? <DiPanggung t={t} b={hijab}>{kain}</DiPanggung> : null}
      {t < LEPAS1 + 1 ? (
        <Benda p={lepas(LEPAS1)} w={236} h={190}>
          <NotaKecil nama="Dewi" nominal="Rp200.000" batal={taruh(t, BATAL1, 0.35)} />
        </Benda>
      ) : null}
      {t > NOTA2 && t < LEPAS2 + 1 ? (
        <Benda p={nota2} w={236} h={190}>
          <NotaKecil nama="Dewi" nominal="Rp200.000" batal={taruh(t, BATAL2, 0.35)} />
        </Benda>
      ) : null}
      {t > KALENDER ? (
        <Benda p={{ x: 440, y: 476, s: 0.6 + 0.4 * kalender, o: Math.min(1, kalender * 2), r: -2 }} w={190} h={210}>
          <Kalender kini={hari[Math.min(3, ke)]} berikut={hari[Math.min(3, ke + 1)]} sobek={sobek} />
        </Benda>
      ) : null}
    </>
  );
};

// ─── 11. Cancel produk ──────────────────────────────────────────────────────────────────────────────
export const CancelProduk: Adegan = ({ t }) => {
  const rak = rakDiMeja(36, 0.72);
  const sari = kresekDiMeja(366, 0.96);
  const dewi = kresekDiMeja(668, 0.96);
  const CHAT = { datang: 0.2, pergi: 1.8 } as const;
  const NAIK = 2.0;
  const LUAR = NAIK + 0.5;
  const KE_RAK = 4.55;
  const TIBA_RAK = 5.8;
  const diAtas = (x: number) => ({ x, y: sari.y + 122 * sari.s - 196, s: 1 });
  const hijab: Pindah = {
    jenis: "hijab",
    jalan: [
      [NAIK, keluarWadah(sari, TEMPAT.duaDepan, HW, HH)],
      [LUAR, { x: 490, y: sari.y + 122 * sari.s - 134, s: 0.96 }],
      [LUAR + 0.55, { x: 372, y: 596, r: -6, s: 1.06 }],
      [KE_RAK, { x: 372, y: 596, r: -6, s: 1.06 }],
      [TIBA_RAK, rak.lapis(4), 50],
    ],
  };
  const LETAK_BARU = keluarWadah(dewi, TEMPAT.kanan, BW, BH);
  const GANTI_NAMA = 7.15;
  const PINDAH = 7.75;
  const gamis: Pindah = {
    jenis: "baju",
    jalan: [
      [NAIK + 0.25, keluarWadah(sari, TEMPAT.duaKiri, BW, BH)],
      [LUAR + 0.25, diAtas(420)],
      [LUAR + 0.8, { x: 560, y: 530, r: 5, s: 1.06 }],
      [PINDAH, { x: 560, y: 530, r: 5, s: 1.06 }],
      [PINDAH + 0.7, { x: LETAK_BARU.x, y: diAtas(0).y, s: 0.96 }, 20],
      [PINDAH + 1.2, LETAK_BARU],
    ],
  };
  const MASUK = PINDAH + 0.68;
  const namaBaru = t >= GANTI_NAMA;
  const stiker = t < GANTI_NAMA - 0.3 ? 1 : namaBaru ? taruh(t, GANTI_NAMA, 0.35) : 1 - maju01(t, GANTI_NAMA - 0.3, 0.25);
  const lunasGamis = t < GANTI_NAMA - 0.3 ? 1 : 1 - maju01(t, GANTI_NAMA - 0.3, 0.25);
  const kainHijab = <Barang jenis="hijab" warnaKain="dusty" lunas={1} />;
  const kainGamis = <Barang warnaKain="mocca" nama={namaBaru ? "Dewi" : "Sari"} stiker={stiker} lunas={lunasGamis} />;
  const menunggu = maju01(t, 6.5, 0.3) * (1 - maju01(t, PINDAH + 1.05, 0.25));
  const AMPLOP = 10.3;
  const amplop = taruh(t, AMPLOP, 0.5);
  return (
    <>
      <Benda p={rak.p} w={420} h={640} asal="0 0">
        <Rak stok={t >= TIBA_RAK ? 4 : 3} lapisDusty={t >= TIBA_RAK ? 4 : 3} sorot={maju01(t, TIBA_RAK, 0.2) * (1 - maju01(t, TIBA_RAK + 0.8, 0.4))} />
      </Benda>
      <KresekDi k={sari} nama="Sari">
        {t < LUAR + 0.23 ? <DiWadah t={t} b={gamis} k={sari}>{kainGamis}</DiWadah> : null}
        {t < LUAR - 0.02 ? <DiWadah t={t} b={hijab} k={sari}>{kainHijab}</DiWadah> : null}
      </KresekDi>
      <KresekDi k={dewi} nama="Dewi" sorot={denyut(t, 8.02, 0.7)}>
        <Benda p={TEMPAT.kiri} w={BW} h={BH}><Barang warnaKain="mocca" nama="Dewi" /></Benda>
        {menunggu > 0 && t < PINDAH + 1.2 ? (
          <Benda p={{ ...TEMPAT.kanan, o: menunggu }} w={BW} h={BH}>
            <svg width="150" height="180" viewBox="0 0 150 180" aria-hidden>
              <rect x="10" y="14" width="130" height="160" rx="10" fill="rgba(255,255,255,0.12)" stroke={warna.kertas} strokeWidth="5" strokeDasharray="14 10" />
            </svg>
          </Benda>
        ) : null}
        {t >= MASUK ? <DiWadah t={t} b={gamis} k={dewi}>{kainGamis}</DiWadah> : null}
      </KresekDi>
      {menunggu > 0 ? (
        <div style={{ position: "absolute", left: 640, width: 340, top: 716, display: "flex", justifyContent: "center", opacity: menunggu }}>
          <LabelBenda ukuran={36}>Menunggu 1 pcs</LabelBenda>
        </div>
      ) : null}
      {t >= LUAR + 0.23 && t < MASUK ? <DiPanggung t={t} b={gamis}>{kainGamis}</DiPanggung> : null}
      {t >= LUAR - 0.02 && t < TIBA_RAK ? <DiPanggung t={t} b={hijab}>{kainHijab}</DiPanggung> : null}
      {t < CHAT.pergi + 0.35 ? (
        <div style={{ position: "absolute", left: 60, top: 420, opacity: 1 - maju01(t, CHAT.pergi, 0.3), transform: `translateX(${maju01(t, CHAT.pergi, 0.35, halus) * -260}px)` }}>
          <ChatMasuk nama="Sari" pesan="Kak, maaf, aku batal beli ya" jam="15.02" p={taruh(t, CHAT.datang, 0.45)} foto={<Foto siapa="Sari" />} />
        </div>
      ) : null}
      {t > AMPLOP ? (
        <Benda p={{ x: 340, y: LANTAI - 216 - (1 - amplop) * 300, o: Math.min(1, amplop * 3), s: 1 + 0.06 * denyut(t, 13.0, 0.6) }} w={340} h={220}>
          <Amplop nama="Sari" uang={maju01(t, 11.62, 0.85, halus)} nominal="Rp250.000" />
        </Benda>
      ) : null}
    </>
  );
};
