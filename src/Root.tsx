import { Composition } from "remotion";
import { FPS, LEBAR, TINGGI } from "./brand";
import { CekTransfer, DURASI_CEK_TRANSFER } from "./video/CekTransfer";

/**
 * Daftar semua video. Satu `<Composition>` per video; id = nama komponennya
 * (dipakai di perintah render: `npx remotion render <id> out/<nomor>-<slug>.mp4`).
 */
export const RemotionRoot: React.FC = () => (
  <>
    <Composition
      id="CekTransfer"
      component={CekTransfer}
      durationInFrames={DURASI_CEK_TRANSFER}
      fps={FPS}
      width={LEBAR}
      height={TINGGI}
    />
  </>
);
