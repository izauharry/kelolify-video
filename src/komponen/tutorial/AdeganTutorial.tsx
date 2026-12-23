import { Audio, Img, Sequence, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { gayaBadan, gayaSemiPadat, warna } from "../../brand";
import { AreaAman } from "../AreaAman";
import { pegasDetik, PRESET_GERAK } from "../gerak";
import { Kertas } from "../Kertas";
import { gayaJudulTutorial } from "./gaya";
import { Latar } from "../Latar";

/** Teks di atas latar navy hero: judul putih, teks sekunder putih berpudar. */
const teksHero = { judul: warna.kertas, sekunder: "rgba(255, 255, 255, 0.78)" } as const;
import { Logo } from "../Logo";
import { Stabilo } from "../Stabilo";
import { volumeMusik } from "./rekaman";

/**
 * Kartu judul pembuka episode: label episode, judul besar dengan satu kata disapu stabilo, dan
 * tempat ilustrasi (`ilustrasi` = berkas di `public/`, mis. `ilustrasi/tutorial/01.png`).
 * Tanpa ilustrasi, kartu tetap utuh (judul saja). Dipakai juga sebagai sampul (`diam`).
 */
export const KartuJudul: React.FC<{
  label: string;
  judul: string;
  sorot?: string;
  ilustrasi?: string;
  diam?: boolean;
}> = ({ label, judul, sorot, ilustrasi, diam = false }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const kJudul = diam ? 1 : pegasDetik(frame, fps, 0.13);
  const kIlus = diam ? 1 : pegasDetik(frame, fps, 0.4);
  const i = sorot ? judul.indexOf(sorot) : -1;
  return (
    <Latar varian="navy">
      <AreaAman style={{ display: "flex", flexDirection: "column", justifyContent: "center", gap: 48 }}>
        <div style={{ ...gayaSemiPadat, fontSize: 40, color: teksHero.sekunder }}>{label}</div>
        <div
          style={{
            ...gayaJudulTutorial,
            // Bagian yang disorot tidak membungkus: 17 huruf ke atas dikecilkan supaya tetap di zona aman kanan (ep8, ep9).
            fontSize: (sorot?.length ?? 0) > 16 ? 102 : 112,
            color: teksHero.judul,
            // Frame 0 sudah berisi teks (kesan pertama di feed): judul tidak memudar masuk, hanya bergeser.
            transform: `translateY(${(1 - kJudul) * 40}px)`,
          }}
        >
          {i >= 0 && sorot ? (
            <>
              {judul.slice(0, i)}
              <Stabilo gelap mulai={diam ? -100 : Math.round(0.6 * fps)} durasi={Math.max(1, Math.round(PRESET_GERAK.sapuan * fps))}>{sorot}</Stabilo>
              {judul.slice(i + sorot.length)}
            </>
          ) : (
            judul
          )}
        </div>
        {ilustrasi ? (
          <Kertas
            miring={-1.5}
            style={{
              alignSelf: "center",
              padding: 18,
              opacity: kIlus,
              transform: `rotate(-1.5deg) scale(${0.92 + 0.08 * kIlus})`,
            }}
          >
            <Img src={staticFile(ilustrasi)} style={{ display: "block", width: 640, height: 520, objectFit: "cover" }} />
          </Kertas>
        ) : null}
      </AreaAman>
    </Latar>
  );
};

/** Ringkasan langkah di akhir episode: daftar bernomor di atas kertas. */
export const RingkasanLangkah: React.FC<{ judul?: string; langkah: string[] }> = ({
  judul = "Ringkasnya",
  langkah,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return (
    <Latar varian="navy">
      <AreaAman style={{ display: "flex", flexDirection: "column", justifyContent: "center", gap: 40 }}>
        <div style={{ ...gayaJudulTutorial, fontSize: 96, color: teksHero.judul }}>{judul}</div>
        <Kertas style={{ padding: "36px 40px", display: "flex", flexDirection: "column", gap: 28 }}>
          {langkah.map((l, n) => {
            const k = pegasDetik(frame, fps, 0.2 + n * 0.2);
            return (
              <div
                key={l}
                style={{ display: "flex", gap: 24, alignItems: "baseline", opacity: k, transform: `translateX(${(1 - k) * 30}px)` }}
              >
                <span style={{ ...gayaSemiPadat, fontSize: 52, color: warna.navy, minWidth: 44 }}>{n + 1}</span>
                <span style={{ ...gayaBadan, fontWeight: 600, fontSize: 52, color: warna.tinta }}>{l}</span>
              </div>
            );
          })}
        </Kertas>
      </AreaAman>
    </Latar>
  );
};

/**
 * Penutup tutorial untuk PEMBELI: salam singkat, lalu Kelolify diperlihatkan dengan sengaja
 * (putusan pemilik 17 Des 2026: pembeli toko penyewa perlu tahu tokonya memakai Kelolify).
 * Bukan outro promosi ke pemilik toko: tanpa tombol "Chat WA untuk demo gratis".
 */
export const PenutupTutorial: React.FC<{ salam?: string; sub?: string }> = ({
  salam = "Selamat belanja!",
  sub = "Toko online ini dibuat dengan",
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const k = pegasDetik(frame, fps, 0.07);
  const kLogo = pegasDetik(frame, fps, 0.55);
  return (
    <Latar varian="navy">
      <AreaAman style={{ display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", gap: 56 }}>
        <div style={{ ...gayaJudulTutorial, fontSize: 120, color: teksHero.judul, opacity: k, transform: `scale(${0.9 + 0.1 * k})` }}>
          {salam}
        </div>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 24, opacity: kLogo }}>
          <div style={{ ...gayaBadan, fontSize: 44, color: teksHero.sekunder, textAlign: "center" }}>{sub}</div>
          <Logo varian="putih" tinggi={96} />
          <div style={{ ...gayaSemiPadat, fontSize: 40, color: warna.stabilo }}>kelolify.com</div>
        </div>
      </AreaAman>
    </Latar>
  );
};

/**
 * Musik latar bebas royalti (`public/musik/`) yang mengecil saat narasi. `rentangNarasi` dalam detik
 * komposisi. Tanpa narasi (versi subtitle saja), musik tetap di volume `dasar`.
 */
export const MusikLatar: React.FC<{
  src: string;
  rentangNarasi: { mulai: number; selesai: number }[];
  dasar?: number;
  saatNarasi?: number;
  /** Bagian lagu yang diulang (detik berkas): membuang hening di awal dan ekor pudar di akhir lagu. */
  potongLagu?: { mulai: number; selesai: number };
}> = ({ src, rentangNarasi, dasar, saatNarasi, potongLagu }) => {
  const { fps, durationInFrames } = useVideoConfig();
  // Memudar 1,5 detik di akhir video supaya lagu tidak terpotong mendadak.
  const pudar = (f: number) => Math.min(1, Math.max(0, (durationInFrames - f) / (1.5 * fps)));
  const volume = (f: number) => volumeMusik(f / fps, rentangNarasi, { dasar, saatNarasi }) * pudar(f);
  if (!potongLagu) return <Audio src={staticFile(src)} loop volume={volume} />;
  // Ulang manual hanya bagian berbunyi, supaya tidak ada lubang hening ±3 dtk di titik ulang
  // (pemilik 18 Des 2026: musik harus selalu ada, kecil dan rata). Sambungan diberi pudar 0,1 dtk.
  const awal = Math.round(potongLagu.mulai * fps);
  const akhir = Math.round(potongLagu.selesai * fps);
  const panjang = akhir - awal;
  const sambung = Math.round(0.1 * fps);
  const jumlah = Math.ceil(durationInFrames / panjang);
  return (
    <>
      {Array.from({ length: jumlah }, (_, n) => (
        <Sequence key={n} from={n * panjang} durationInFrames={panjang} name={`Musik ${n + 1}`}>
          <Audio
            src={staticFile(src)}
            trimBefore={awal}
            trimAfter={akhir}
            volume={(f) => {
              const tepi = n === 0 ? 1 : Math.min(1, f / sambung);
              const ekor = Math.min(1, (panjang - f) / sambung);
              return volume(n * panjang + f) * Math.max(0, Math.min(tepi, ekor));
            }}
          />
        </Sequence>
      ))}
    </>
  );
};
