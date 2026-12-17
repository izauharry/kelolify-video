/**
 * Video 01 · Cek Transfer Otomatis — naskah: `naskah/01-cek-transfer.md`.
 * Contoh pertama sekaligus uji render kerangka repo. 18 detik, 4 adegan.
 */
import { AbsoluteFill, interpolate, Sequence, useCurrentFrame } from "remotion";
import { detik, gayaBadan, gayaPadat, gayaSemiPadat, tintaPudar, warna, warnaNamaChat } from "../brand";
import {
  AreaAman,
  GelembungChat,
  IkonBank,
  IkonKelolify,
  KartuTagihan,
  Kertas,
  LayarHP,
  Latar,
  NotifikasiHP,
  pegas,
  Penghitung,
  PenutupCTA,
  rupiah,
  TeksHook,
} from "../komponen";

const ADEGAN = {
  hook: detik(3),
  masalah: detik(4),
  solusi: detik(7),
  penutup: detik(4),
};

export const DURASI_CEK_TRANSFER = Object.values(ADEGAN).reduce((a, b) => a + b, 0);

// Data fiktif satu tagihan.
const TAGIHAN = {
  nomor: "PO-0412",
  nama: "Rina Amelia",
  barang: "Gamis Alesha · 3 pcs",
  total: 250_137,
  kodeUnik: 137,
};

const TAGIHAN_LAIN = [
  { nomor: "PO-0411", nama: "Dewi Lestari", total: 480_214 },
  { nomor: "PO-0409", nama: "Sari Wulandari", total: 125_058 },
  { nomor: "PO-0406", nama: "Nina Kartika", total: 312_391 },
];

/** Baris ringkas tagihan yang sudah lunas, di bawah kartu utama. */
const BarisTagihan: React.FC<{ nomor: string; nama: string; total: number; mulai: number }> = ({
  nomor,
  nama,
  total,
  mulai,
}) => {
  const frame = useCurrentFrame();
  const p = pegas(frame, mulai, 180);
  return (
    <Kertas
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "20px 26px",
        opacity: p * 0.75,
        transform: `translateY(${interpolate(p, [0, 1], [30, 0])}px)`,
      }}
    >
      <div>
        <div style={{ ...gayaBadan, fontSize: 24, color: tintaPudar(0.6) }}>{nomor}</div>
        <div style={{ ...gayaSemiPadat, fontSize: 36 }}>{nama}</div>
      </div>
      <div style={{ textAlign: "right" }}>
        <div style={{ ...gayaSemiPadat, fontSize: 34 }}>{rupiah(total)}</div>
        <div style={{ ...gayaSemiPadat, fontSize: 24, color: warna.navy }}>Lunas</div>
      </div>
    </Kertas>
  );
};

const Hook: React.FC = () => (
  <Latar varian="mailer">
    <AreaAman style={{ display: "flex", alignItems: "center" }}>
      <TeksHook baris={["Masih cek", "mutasi", "satu-satu?"]} stabilo="satu-satu?" ukuran={200} jeda={5} mulai={-6} />
    </AreaAman>
  </Latar>
);

const Masalah: React.FC = () => {
  const frame = useCurrentFrame();
  const kertas = pegas(frame, 62, 200);
  return (
    <Latar varian="mailer">
      <AreaAman style={{ display: "flex", flexDirection: "column", gap: 34 }}>
        <TeksHook
          baris={["Tiap transfer, Anda", "cocokkan sendiri."]}
          ukuran={104}
          jeda={3}
          warnaTeks={warna.tinta}
        />
        <div style={{ display: "flex", flexDirection: "column", gap: 26, marginTop: 16 }}>
          <GelembungChat nama="Rina" pesan="Kak, DP sudah aku transfer ya" jam="09.02" mulai={14} miring={-1} />
          <GelembungChat
            nama="Dewi"
            pesan="Pelunasan PO gamis sudah masuk, Kak"
            jam="09.05"
            mulai={26}
            miring={0.8}
            warnaNama={warnaNamaChat[1]}
          />
          <GelembungChat
            nama="Sari"
            pesan="Kak, tolong cek mutasi ya"
            jam="09.07"
            mulai={38}
            miring={-0.6}
            warnaNama={warnaNamaChat[2]}
          />
        </div>
        <div
          style={{
            alignSelf: "flex-end",
            opacity: kertas,
            transform: `translateY(${interpolate(kertas, [0, 1], [50, 0])}px) rotate(2deg)`,
          }}
        >
          <Kertas style={{ padding: "20px 36px", display: "flex", alignItems: "center", gap: 26 }}>
            <IkonBank ukuran={84} />
            <div style={{ ...gayaPadat, fontSize: 150, color: warna.navy, lineHeight: 0.9 }}>
              <Penghitung dari={3} ke={23} mulai={66} durasi={40} />
            </div>
            <div style={{ ...gayaSemiPadat, fontSize: 48, lineHeight: 1.02 }}>
              transfer
              <br />
              belum dicek
            </div>
          </Kertas>
        </div>
      </AreaAman>
    </Latar>
  );
};

/** Linimasa adegan solusi, frame relatif terhadap awal adegan. */
const T = {
  hp: 8,
  kartu: 24,
  bankTurun: 50,
  cocok: 78,
  bankNaik: 96,
  lunas: 106,
  loncengTurun: 136,
  label: 150,
};

const Solusi: React.FC = () => {
  const frame = useCurrentFrame();
  const hp = pegas(frame, T.hp, 120);
  const label = pegas(frame, T.label, 200);
  return (
    <Latar varian="mailer">
      {/* HP menjorok keluar bawah frame: bagian bawahnya cukup jadi latar. */}
      <AbsoluteFill style={{ alignItems: "center" }}>
        <div
          style={{
            position: "absolute",
            top: 560,
            left: 160,
            transform: `translateY(${interpolate(hp, [0, 1], [900, 0])}px)`,
          }}
        >
          <LayarHP lebar={700} tinggi={1420}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 16,
                padding: "18px 30px 22px",
                borderBottom: `2px solid ${warna.mailerTua}`,
                backgroundColor: warna.kertas,
              }}
            >
              <IkonKelolify ukuran={52} />
              <span style={{ ...gayaPadat, fontSize: 50, color: warna.tinta }}>Tagihan</span>
            </div>
            <div style={{ padding: "34px 26px 0" }}>
              <KartuTagihan
                {...TAGIHAN}
                mulai={T.kartu}
                cocokMulai={T.cocok}
                lunasMulai={T.lunas}
              />
              {/* Tagihan lain yang sudah lunas lebih dulu: latar, sengaja pudar. */}
              <div style={{ marginTop: 26, display: "flex", flexDirection: "column", gap: 14 }}>
                {TAGIHAN_LAIN.map((t, i) => (
                  <BarisTagihan key={t.nomor} {...t} mulai={T.kartu + 8 + i * 5} />
                ))}
              </div>
            </div>
            <NotifikasiHP
              ikon={<IkonBank ukuran={52} />}
              aplikasi="m-Banking"
              judul={`Dana masuk ${rupiah(TAGIHAN.total)}`}
              isi="dari RINA AMELIA"
              mulai={T.bankTurun}
              naik={T.bankNaik}
              style={{ top: 84 }}
            />
            <NotifikasiHP
              ikon={<IkonKelolify ukuran={52} />}
              aplikasi="Kelolify Admin"
              judul="Pembayaran Diterima Otomatis"
              isi={`Tagihan ${TAGIHAN.nomor} · ${TAGIHAN.nama}`}
              mulai={T.loncengTurun}
              style={{ top: 84 }}
            />
          </LayarHP>
        </div>
      </AbsoluteFill>
      <AreaAman>
        <TeksHook baris={["Biar Kelolify", "yang cek."]} stabilo="Kelolify" ukuran={130} jeda={4} />
        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            bottom: 0,
            opacity: label,
            transform: `translateY(${interpolate(label, [0, 1], [40, 0])}px)`,
          }}
        >
          <Kertas
            miring={-1.5}
            style={{ borderTop: `8px solid ${warna.tinta}`, padding: "22px 34px 24px" }}
          >
            <div style={{ ...gayaPadat, fontSize: 70, lineHeight: 1.02 }}>
              Transfer masuk,
              <br />
              tagihan langsung lunas.
            </div>
            <div style={{ ...gayaBadan, fontSize: 32, color: tintaPudar(0.7), marginTop: 12 }}>
              Lewat aplikasi Kelolify Admin di HP Android.
            </div>
          </Kertas>
        </div>
      </AreaAman>
    </Latar>
  );
};

export const CekTransfer: React.FC = () => {
  let awal = 0;
  const urut = (durasi: number) => {
    const from = awal;
    awal += durasi;
    return { from, durationInFrames: durasi };
  };
  return (
    <AbsoluteFill style={{ backgroundColor: warna.mailer }}>
      <Sequence name="1 Hook" {...urut(ADEGAN.hook)}>
        <Hook />
      </Sequence>
      <Sequence name="2 Masalah" {...urut(ADEGAN.masalah)}>
        <Masalah />
      </Sequence>
      <Sequence name="3 Solusi" {...urut(ADEGAN.solusi)}>
        <Solusi />
      </Sequence>
      <Sequence name="4 Penutup" {...urut(ADEGAN.penutup)}>
        <PenutupCTA judul={["Jualan PO", "lebih tenang."]} aksen="tenang." />
      </Sequence>
    </AbsoluteFill>
  );
};
