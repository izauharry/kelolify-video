import { AbsoluteFill, Audio, Sequence, staticFile, useVideoConfig, type CalculateMetadataFunction } from "remotion";
import { bentukDari, FPS_TUTORIAL } from "../../brand";
import {
  BarLangkah,
  KartuJudul,
  LayarRekaman,
  Latar,
  MusikLatar,
  PenutupTutorial,
  RingkasanLangkah,
  SubtitleKalimat,
  type DataRekaman,
} from "../../komponen";
import { bagianEpisode, LayarBergantian } from "./Bergantian";
import { durasiEpisode, durasiIsi, MUSIK_BAWAAN, POTONG_MUSIK_BAWAAN, TAKARAN, VOLUME_MUSIK_TUTORIAL, type PropsEpisode } from "./episode";

/**
 * TEMPLATE episode tutorial pembeli: kartu judul → rekaman di bingkai HP (bar langkah, subtitle,
 * kamera, titik sentuh, efek suara) → ringkasan → penutup Kelolify. Episode baru cukup menulis
 * `naskah/tutorial/<id>.json` + rekaman; tidak perlu kode baru. Naskah yang kalimatnya membawa `tampilan: "analogi"`
 * (A03) bergantian antara adegan analogi dan layar: lihat `Bergantian.tsx`.
 * `denganNarasi=false` = versi subtitle saja (tanpa suara narasi; musik tetap).
 */
export const EpisodeTutorial: React.FC<PropsEpisode> = ({ episode: ep, denganNarasi, dataRekaman, pratinjau }) => {
  const { fps, width, height } = useVideoConfig();
  if (!dataRekaman) return <Latar varian="navy" />;
  const f = (detik: number) => Math.round(detik * fps);
  const awalIsi = TAKARAN.judul;
  const isi = durasiIsi(ep);
  const geser = ep.potong.mulai;
  // Detik rekaman → detik komposisi.
  const keKomposisi = (t: number) => awalIsi + (t - geser);
  const data: DataRekaman = { ...dataRekaman, langkah: ep.langkah, bentuk: bentukDari(width, height) };
  const dalamPotongan = (t: number) => t >= ep.potong.mulai && t < ep.potong.selesai;
  const musik = ep.musik === undefined ? MUSIK_BAWAAN : ep.musik;
  const bagian = bagianEpisode(ep);
  const kalimatNarasi = denganNarasi ? ep.kalimat.filter((k) => k.narasi && dalamPotongan(k.mulai)) : [];

  return (
    <AbsoluteFill>
      <Sequence durationInFrames={f(TAKARAN.judul)} name="Kartu judul">
        <KartuJudul label={ep.label} judul={ep.judul} sorot={ep.sorotJudul} ilustrasi={ep.ilustrasi ?? undefined} />
      </Sequence>

      <Sequence from={f(awalIsi)} durationInFrames={f(isi)} name="Rekaman">
        <Latar varian="navy" />
        {bagian.length ? (
          <LayarBergantian episode={ep} bagian={bagian} data={data} blurGerak={!pratinjau} />
        ) : (
          <LayarRekaman src={`${ep.rekaman}.mp4`} data={data} geser={geser} blurGerak={!pratinjau} />
        )}
        <BarLangkah langkah={ep.langkah} geser={geser} />
        {/* text-wrap diwariskan: dua baris subtitle seimbang, tidak menyisakan satu kata di baris bawah */}
        <div style={{ textWrap: bagian.length ? "balance" : undefined }}>
          <SubtitleKalimat kalimat={ep.kalimat} geser={geser} />
        </div>
      </Sequence>

      <Sequence from={f(awalIsi + isi)} durationInFrames={f(TAKARAN.ringkasan)} name="Ringkasan">
        <RingkasanLangkah langkah={ep.ringkasan} />
      </Sequence>

      <Sequence from={f(awalIsi + isi + TAKARAN.ringkasan)} durationInFrames={f(TAKARAN.penutup)} name="Penutup">
        <PenutupTutorial salam={ep.salam} sub={ep.seri === "admin" ? "Panduan admin toko online" : ep.seri === "affiliate" ? "Program affiliate Kelolify" : undefined} />
      </Sequence>

      {/* Suara: narasi per kalimat, efek ketuk & pergantian langkah, musik yang mengecil saat narasi. */}
      {kalimatNarasi.map((k) => (
        <Sequence key={`n${k.mulai}`} from={f(keKomposisi(k.mulai))} name={`Narasi: ${k.teks}`}>
          <Audio src={staticFile(k.narasi!)} />
        </Sequence>
      ))}
      {dataRekaman.ketukan.filter((kt) => !kt.sorot && dalamPotongan(kt.t)).map((kt) => (
        <Sequence key={`t${kt.t}`} from={f(keKomposisi(kt.t))} durationInFrames={f(0.3)} name={`Ketuk: ${kt.label}`}>
          <Audio src={staticFile("sfx/ketuk.wav")} volume={0.6} />
        </Sequence>
      ))}
      {ep.langkah.filter((l) => l.mulai > ep.potong.mulai && dalamPotongan(l.mulai)).map((l) => (
        <Sequence key={`l${l.nomor}`} from={f(keKomposisi(l.mulai))} durationInFrames={f(0.3)} name={`Langkah ${l.nomor}`}>
          <Audio src={staticFile("sfx/langkah.wav")} volume={0.45} />
        </Sequence>
      ))}
      {musik ? (
        <MusikLatar
          src={musik}
          rentangNarasi={kalimatNarasi.map((k) => ({ mulai: keKomposisi(k.mulai), selesai: keKomposisi(k.selesai) }))}
          dasar={VOLUME_MUSIK_TUTORIAL}
          saatNarasi={VOLUME_MUSIK_TUTORIAL}
          potongLagu={musik === MUSIK_BAWAAN ? POTONG_MUSIK_BAWAAN : undefined}
        />
      ) : null}
    </AbsoluteFill>
  );
};

/** Muat data rekaman (`<rekaman>.json`) dan hitung durasi episode. */
export const metadataEpisode: CalculateMetadataFunction<PropsEpisode> = async ({ props }) => {
  const res = await fetch(staticFile(`${props.episode.rekaman}.json`));
  if (!res.ok) {
    throw new Error(
      `Rekaman ${props.episode.rekaman}.json belum ada. Jalankan skrip rekamnya dulu (scripts/rekam/${props.episode.id}.cjs).`,
    );
  }
  const dataRekaman = (await res.json()) as DataRekaman;
  return {
    durationInFrames: Math.round(durasiEpisode(props.episode) * FPS_TUTORIAL),
    fps: FPS_TUTORIAL,
    props: { ...props, dataRekaman },
  };
};
