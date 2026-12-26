import { Img, staticFile } from "remotion";
import { gayaSemiPadat, warna } from "../../brand";
import { Latar, LayarHP, Logo, Stabilo } from "../../komponen";
import { gayaJudulTutorial } from "../../komponen/tutorial/gaya";

const LAYAR = "screenshot/sampul-serial";
/** Lebar bingkai HP; layar di dalamnya 36 px lebih sempit, potret 780 × 1688. */
const LEBAR_HP = 560;
const LEBAR_LAYAR = LEBAR_HP - 36;
const TINGGI_HP = Math.round((LEBAR_LAYAR * 1688) / 780) + 70 + 36;

const HP: React.FC<{ berkas: string; kiri: number; atas: number; miring?: number }> = ({ berkas, kiri, atas, miring = 0 }) => (
  <LayarHP
    lebar={LEBAR_HP}
    tinggi={TINGGI_HP}
    latarLayar="#FFFFFF"
    style={{ position: "absolute", left: kiri, top: atas, transform: `rotate(${miring}deg)` }}
  >
    <Img src={staticFile(`${LAYAR}/${berkas}.jpg`)} style={{ display: "block", width: LEBAR_LAYAR }} />
  </LayarHP>
);

/**
 * Sampul SATU untuk seluruh serial tutorial pembeli (1080 × 1920). Tidak menyebut jumlah episode
 * supaya tetap berlaku saat serial bertambah. Logo, judul, dan HP depan ada di y 240–1680,
 * jadi tetap utuh saat Instagram memotong sampul jadi 3:4 di grid profil.
 */
export const SampulSerial: React.FC = () => (
  <Latar varian="navy">
    <div style={{ position: "absolute", left: 60, top: 262 }}>
      <Logo varian="putih" tinggi={64} />
    </div>
    <div style={{ position: "absolute", left: 60, top: 382, width: 960, ...gayaJudulTutorial, fontSize: 108, color: warna.kertas }}>
      <Stabilo gelap mulai={-100} durasi={1}>
        Tutorial belanja
      </Stabilo>
      <br />
      dari order sampai
      <br />
      barang dikirim
    </div>
    <div style={{ position: "absolute", left: 60, top: 762, width: 960, ...gayaSemiPadat, fontSize: 42, color: "rgba(255, 255, 255, 0.82)" }}>
      Order PO, bayar tagihan, dropship, jadi mitra
    </div>
    <HP berkas="keep" kiri={-60} atas={985} miring={-9} />
    <HP berkas="pesanan" kiri={580} atas={985} miring={9} />
    <HP berkas="produk" kiri={260} atas={890} />
  </Latar>
);
