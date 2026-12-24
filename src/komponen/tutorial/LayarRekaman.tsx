import { CameraMotionBlur } from "@remotion/motion-blur";
import { AbsoluteFill, interpolate, interpolateColors, OffthreadVideo, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { tintaPudar, warna } from "../../brand";
import { pegasDetik, PRESET_GERAK } from "../gerak";
import { BEZEL_HP, LayarHP } from "../LayarHP";
import { BEZEL_LAPTOP, BILAH_LAPTOP, LayarLaptop } from "../LayarLaptop";
import { kameraPada, lamaTahan, type DataRekaman, type Ketukan } from "./rekaman";

/** Geometri bingkai HP untuk rekaman: dipakai juga untuk menaruh subtitle di sekitarnya. */
/** Lebar bingkai bawaan: HP 700 px, laptop 1000 px (layar 600 px CSS tetap terbaca). Ditiru cek-sop.mjs butir 4b. */
export const LEBAR_BINGKAI = { hp: 700, laptop: 1000 } as const;

export const ukuranLayarRekaman = (data: DataRekaman, lebarHP: number = LEBAR_BINGKAI[data.bingkai ?? "hp"]) => {
  const laptop = data.bingkai === "laptop";
  const bezel = laptop ? BEZEL_LAPTOP : BEZEL_HP;
  const bilahStatus = laptop ? BILAH_LAPTOP : 70;
  const lebarLayar = lebarHP - bezel * 2;
  const skala = lebarLayar / data.lebar; // piksel CSS rekaman → piksel video
  const tinggiVideo = data.tinggi * skala;
  return { bezel, bilahStatus, lebarLayar, skala, tinggiVideo, tinggiHP: tinggiVideo + bilahStatus + bezel * 2 };
};

/** Warna bilah status pada detik tertentu (`data.bilahStatus`); bawaan kertas + tinta. */
const statusPada = (detik: number, data: DataRekaman) => {
  const d = data.bilahStatus ?? [];
  let i = -1;
  while (i + 1 < d.length && d[i + 1].t <= detik) i++;
  if (i < 0) return { latar: warna.kertas as string, teks: warna.tinta as string };
  if (i === 0) return d[0];
  const u = [d[i].t, d[i].t + 0.28];
  return { latar: interpolateColors(detik, u, [d[i - 1].latar, d[i].latar]), teks: interpolateColors(detik, u, [d[i - 1].teks, d[i].teks]) };
};

/** Titik fokus kamera (pusat elemen yang diketuk/disorot) tidak boleh lebih rendah dari ini saat zoom:
 *  subtitle mulai ±1300 px. Dicek juga oleh scripts/cek-sop.mjs (butir zona subtitle). */
export const BATAS_FOKUS_BAWAH = 920;
/** Batas atas titik fokus saat zoom: bar langkah berakhir ±340 px. */
export const BATAS_FOKUS_ATAS = 520;
const jepit = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const pusat = (kt: Ketukan) => ({ x: kt.x + kt.w / 2, y: kt.y + kt.h / 2 });

/**
 * Titik sentuh (jari): muncul, bergerak di jalur melengkung dari ketukan sebelumnya (atau dari bawah
 * layar), berhenti `jeda` detik, menekan (mengecil), lalu riak melebar dan memudar. Satu ketukan,
 * satu titik; tidak ada kursor panah (penonton memakai HP).
 */
const TitikSentuh: React.FC<{ kt: Ketukan; sebelum?: Ketukan; detik: number; skala: number; data: DataRekaman }> = ({
  kt,
  sebelum,
  detik,
  skala,
  data,
}) => {
  const { jeda, tekan, riak } = PRESET_GERAK.ketuk;
  // Koordinat tombol baru pasti 0,9 dtk sebelum ketukan (perekam menggulir dulu, lalu mengukur). Titik
  // muncul sesudahnya supaya tidak melayang di atas halaman yang masih bergulir (pemilik 18 Des 2026:
  // "animasi klik berantakan").
  const lamaJalan = 0.2;
  // Klik sebelumnya sangat dekat: titik tidak boleh tampil di atas layar lama.
  const bebas = bebasSejak(kt, sebelum);
  const muncul = kt.segera ? kt.t : Math.min(kt.t - 0.14, Math.max(bebas, kt.t - jeda - lamaJalan - 0.12));
  const pendek = !kt.segera && muncul + 0.12 >= kt.t - jeda - 0.05;
  const tiba = kt.segera ? kt.t : kt.t - jeda;
  const akhir = kt.t + riak;
  if (detik < muncul || detik > akhir) return null;

  const tujuan = pusat(kt);
  // Jalan pendek dari sedikit di bawah-kanan tombol (bukan dari ketukan sebelumnya: halaman sudah berganti).
  const asal = kt.segera || pendek ? tujuan : { x: tujuan.x + Math.min(60, data.lebar * 0.12), y: tujuan.y + 70 };
  // Kurva kuadrat: titik kendali digeser tegak lurus supaya jalurnya melengkung, bukan lurus.
  const kendali = { x: (asal.x + tujuan.x) / 2 + (tujuan.y - asal.y) * 0.25, y: (asal.y + tujuan.y) / 2 - (tujuan.x - asal.x) * 0.25 };
  const u = kt.segera || pendek ? 1 : PRESET_GERAK.kamera(interpolate(detik, [muncul + 0.12, tiba], [0, 1], jepit));
  const x = (1 - u) ** 2 * asal.x + 2 * (1 - u) * u * kendali.x + u ** 2 * tujuan.x;
  const y = (1 - u) ** 2 * asal.y + 2 * (1 - u) * u * kendali.y + u ** 2 * tujuan.y;

  const tampak = kt.segera
    ? interpolate(detik, [kt.t, kt.t + 0.05, kt.t + 0.3, kt.t + 0.45], [0, 1, 1, 0], jepit)
    : interpolate(detik, [muncul, muncul + 0.12, kt.t + tekan, kt.t + tekan + 0.15], [0, 1, 1, 0], jepit);
  const tekanK = interpolate(detik, [kt.t - tekan, kt.t, kt.t + tekan], [1, 0.82, 1], jepit);
  const riakK = interpolate(detik, [kt.t, akhir], [0, 1], jepit);
  const r = 26;
  return (
    <>
      {detik >= kt.t ? (
        <div
          style={{
            position: "absolute",
            left: x * skala - r * (1 + riakK * 1.6),
            top: y * skala - r * (1 + riakK * 1.6),
            width: r * 2 * (1 + riakK * 1.6),
            height: r * 2 * (1 + riakK * 1.6),
            borderRadius: "50%",
            border: `5px solid ${warna.navy}`,
            opacity: 1 - riakK,
          }}
        />
      ) : null}
      <div
        style={{
          position: "absolute",
          left: x * skala - r,
          top: y * skala - r,
          width: r * 2,
          height: r * 2,
          borderRadius: "50%",
          backgroundColor: "rgba(39, 34, 143, 0.35)",
          border: `4px solid ${warna.kertas}`,
          boxShadow: `0 6px 14px ${tintaPudar(0.3)}`,
          opacity: tampak,
          transform: `scale(${tekanK})`,
        }}
      />
    </>
  );
};

/** Layar hasil klik sebelumnya tampil ±0,07 dtk sesudah klik; kotak dan titik berikutnya menunggu itu (ep11, 23 Des 2026). */
const bebasSejak = (kt: Ketukan, sebelum?: Ketukan) =>
  Math.max(kt.tampilSejak ?? -Infinity, sebelum && !sebelum.sorot ? sebelum.t + 0.12 : -Infinity);

/** Detik (relatif terhadap ketukan) kotak mulai tampil. Sorot sesudah klik menunggu 0,35 dtk lagi: kamera masih
 * bergeser, kotak sempat menimpa bar langkah/subtitle (ep12). */
const awalKotak = (kt: Ketukan, sebelum?: Ketukan) =>
  kt.segera ? 0 : Math.min(-0.13, Math.max(bebasSejak(kt, sebelum) + (kt.sorot && sebelum && !sebelum.sorot ? 0.35 : 0) - kt.t, kt.sorot ? -1.0 : -(kt.dahulu ?? 0.5)));

/** Kotak sorot stabilo di sekeliling elemen yang akan diketuk; satu sorotan pada satu waktu. */
const KotakSorot: React.FC<{ kt: Ketukan; sebelum?: Ketukan; sesudah?: Ketukan; detik: number; skala: number; lebarLayar: number }> = ({ kt, sebelum, sesudah, detik, skala, lebarLayar }) => {
  const d = detik - kt.t;
  const t = PRESET_GERAK.transisi;
  // Kotak hanya tampil saat koordinatnya benar: ketukan diukur 0,9 dtk sebelum ditekan (sorot 1,2 dtk) dan
  // halaman bisa berganti begitu ditekan. Ketukan: hilang cepat sesudah ditekan. Sorot: ditahan selama kamera.
  const awal = awalKotak(kt, sebelum); // modal bergulir halus: posisi baru pasti ±0,5 dtk sebelum ketukan
  // Satu kotak pada satu waktu (SOP 5t): sorot selesai sebelum kotak berikutnya mulai.
  const batas = Math.min(kt.sorot && sesudah ? sesudah.t + awalKotak(sesudah, kt) - kt.t : Infinity, (kt.tampilSampai ?? Infinity) - kt.t);
  const penuh = kt.sorot ? lamaTahan(kt) : kt.segera ? 0.3 : 0;
  const pudar = kt.sorot ? (penuh + t > batas ? (kt.tampilSampai ? 0.1 : 0.15) : t) : kt.segera ? 0.12 : 0.06; // layar berganti ±0,07 dtk sesudah klik
  const ekor = Math.min(penuh, batas - pudar);
  if (d < awal || d > ekor + pudar) return null;
  const opasitas = interpolate(d, [awal, awal + 0.12, ekor, ekor + pudar], [0, 1, 1, 0], jepit);
  const pad = 6;
  // Elemen yang menempel tepi layar (mis. tab paling kanan): garis kotaknya tetap di dalam layar, tidak terpotong.
  const kiri = Math.max(0, kt.x * skala - pad);
  const kanan = Math.min(lebarLayar, (kt.x + kt.w) * skala + pad);
  return (
    <div
      style={{
        position: "absolute",
        left: kiri,
        top: kt.y * skala - pad,
        width: kanan - kiri,
        height: kt.h * skala + pad * 2,
        border: `6px solid ${warna.stabilo}`,
        borderRadius: 4,
        boxShadow: `0 0 0 3px ${tintaPudar(0.25)}`,
        opacity: opasitas,
      }}
    />
  );
};

/**
 * Rekaman layar toko demo di dalam bingkai HP, dengan kamera (zoom & geser ke tombol yang diketuk),
 * kotak sorot, dan titik sentuh dari `DataRekaman`. Komposisi penuh 1080 × 1920: HP berpusat
 * horizontal di `atas` px. Teks (bar langkah, subtitle) ditaruh DI LUAR komponen ini supaya tidak
 * ikut zoom. `blurGerak` = motion blur kamera (@remotion/motion-blur); matikan untuk pratinjau cepat.
 */
export const LayarRekaman: React.FC<{
  src: string;
  data: DataRekaman;
  atas?: number;
  lebarHP?: number;
  /** Titik di layar video tempat fokus kamera dibawa saat zoom penuh. */
  pusatKamera?: { x: number; y: number };
  /** Detik rekaman pada frame 0 komponen ini (bagian awal rekaman dipotong). */
  geser?: number;
  blurGerak?: boolean;
}> = ({ src, data, atas = 330, lebarHP: lebarDiminta, pusatKamera = { x: 540, y: 880 }, geser = 0, blurGerak = true }) => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const detik = frame / fps + geser;
  const laptop = data.bingkai === "laptop";
  const lebarHP = lebarDiminta ?? LEBAR_BINGKAI[data.bingkai ?? "hp"];
  const g = ukuranLayarRekaman(data, lebarHP);
  const kiriHP = (width - lebarHP) / 2;
  // Titik asal layar rekaman dalam koordinat komposisi.
  const ox = kiriHP + g.bezel;
  const oy = atas + g.bezel + g.bilahStatus;

  const status = statusPada(detik, data);
  const masuk = pegasDetik(frame, fps, 0);
  const kam = kameraPada(detik, data);
  const px = ox + kam.fokusX * g.skala;
  const py = oy + kam.fokusY * g.skala;
  // Titik fokus p dipetakan ke p + k·(pusat − p) dengan skala s: translate = (1 − s)·p + k·(pusat − p).
  // Jepit geseran kamera: tombol di tepi layar (ikon keranjang kanan atas, tombol + paling kanan) tidak
  // boleh menyeret HP keluar bingkai video. HP lebih kecil dari bingkai = tetap utuh di dalam; lebih
  // besar = tetap menutupi bingkai.
  const jepitGeser = (t: number, a0: number, a1: number, batas: number) => {
    const s = kam.skala;
    const [min, maks] = s * (a1 - a0) <= batas ? [-s * a0, batas - s * a1] : [batas - s * a1, -s * a0];
    return Math.min(maks, Math.max(min, t));
  };
  const tx = jepitGeser((1 - kam.skala) * px + kam.k * (pusatKamera.x - px), kiriHP, kiriHP + lebarHP, width);
  const tyJepit = jepitGeser((1 - kam.skala) * py + kam.k * (pusatKamera.y - py), atas, atas + g.tinggiHP, height);
  // Pemilik 18 Des (pratinjau ep3): tombol di bagian bawah layar tertutup subtitle karena jepitan di atas menahan
  // HP menutupi dasar video. Saat zoom, HP boleh terangkat (latar terlihat di bawahnya) supaya titik fokus
  // tidak turun melewati BATAS_FOKUS_BAWAH, yaitu tetap di atas zona subtitle.
  // Sama untuk bagian atas: bar langkah (±220–340 px) menutupi tombol di puncak layar (pemilik 18 Des).
  const fokusLayar = kam.skala * py + tyJepit;
  const lewat = Math.max(0, fokusLayar - BATAS_FOKUS_BAWAH) - Math.max(0, BATAS_FOKUS_ATAS - fokusLayar);
  const ty = tyJepit - kam.k * lewat;

  const layar = (
    <div style={{ position: "relative", width: g.lebarLayar, height: g.tinggiVideo }}>
      <OffthreadVideo src={staticFile(src)} muted trimBefore={Math.round(geser * fps)} style={{ width: "100%", height: "100%" }} />
      {data.ketukan.map((kt, i) => (
        <KotakSorot key={`s${kt.t}`} kt={kt} sebelum={data.ketukan[i - 1]} sesudah={data.ketukan[i + 1]} detik={detik} skala={g.skala} lebarLayar={g.lebarLayar} />
      ))}
      {data.ketukan.map((kt, i) =>
        kt.sorot ? null : (
          <TitikSentuh key={`k${kt.t}`} kt={kt} sebelum={data.ketukan[i - 1]} detik={detik} skala={g.skala} data={data} />
        ),
      )}
    </div>
  );
  const isi = (
    <AbsoluteFill style={{ transform: `translate(${tx}px, ${ty}px) scale(${kam.skala})`, transformOrigin: "0 0" }}>
      <div
        style={{
          position: "absolute",
          left: kiriHP,
          top: atas,
          // Masuk berdimensi: HP sedikit miring (perspektif) lalu tegak; sesudahnya datar supaya kamera tepat.
          transform: `perspective(2400px) translateY(${(1 - masuk) * 120}px) rotateX(${(1 - masuk) * 14}deg) rotateY(${(1 - masuk) * -16}deg)`,
          transformOrigin: "50% 40%",
        }}
      >
        {laptop ? (
          <LayarLaptop lebar={lebarHP} tinggi={g.tinggiHP} situs={[...(data.situs ?? [])].reverse().find((x) => detik >= x.t)?.nama ?? ""}>
            {layar}
          </LayarLaptop>
        ) : (
          <LayarHP lebar={lebarHP} tinggi={g.tinggiHP} latarLayar={status.latar} warnaStatus={status.teks}>
            {layar}
          </LayarHP>
        )}
      </div>
    </AbsoluteFill>
  );
  // Blur hanya saat kamera bergerak (0 < k < 1): hemat waktu render di bagian diam.
  const bergerak = kam.k > 0.001 && kam.k < 0.999;
  return blurGerak && bergerak ? (
    <CameraMotionBlur samples={6} shutterAngle={180}>
      {isi}
    </CameraMotionBlur>
  ) : (
    isi
  );
};
