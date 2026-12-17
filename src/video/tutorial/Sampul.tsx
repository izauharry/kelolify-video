import { KartuJudul } from "../../komponen";
import type { DataEpisode } from "./episode";

/** Sampul episode (gambar diam 1080 × 1920): kartu judul dalam keadaan akhir. */
export const SampulTutorial: React.FC<{ episode: DataEpisode }> = ({ episode: ep }) => (
  <KartuJudul label={ep.label} judul={ep.judul} sorot={ep.sorotJudul} ilustrasi={ep.ilustrasi ?? undefined} diam />
);
