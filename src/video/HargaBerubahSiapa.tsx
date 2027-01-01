/**
 * R66 · Harga berubah, siapa yang ubah? — naskah: `naskah/R66-harga-berubah-siapa-yang-ubah.md`.
 * Satu jam `t` (detik) mengikuti kata di narasi jadi. Kejutannya: Sari jadi detektif, lampu padam,
 * dan sidik jari di label harga menyala sampai ke nama dan jamnya.
 */
import { detik, gayaBadan, gayaJudul, gayaSemiPadat, tintaPudar, warna } from "../brand";
import { durasiDenganOutro } from "../komponen";
import { bahan, Benda, lintasan, maju01, Orang, taruh, TitikKlik } from "../komponen/analogi";
import { Gamis, KartuAngka, MejaRendah, Plakat } from "./reels/benda";
import { ChatBesar, type EfekSuara, halus, KepalaToko, lurus, SariPanggung, sentakan } from "./reels/bersama";
import { HpMini, LabelGantung, Lembar } from "./reels/kumpulan";
import { Adegan, HpDi, RakitReels } from "./reels/panggung";

const AKHIR = 40.9;
export const DURASI_HARGA_BERUBAH = durasiDenganOutro(detik(AKHIR));
const LAMA = "Rp180.000";
const BARU = "Rp200.000";

/** Kaca pembesar, 240 × 330; pusat lensanya (110, 110). */
const Kaca: React.FC = () => (
  <svg width="240" height="330" viewBox="0 0 240 330" style={{ display: "block", overflow: "visible" }} aria-hidden>
    <path d="M158 186 L222 306" stroke="#5E411F" strokeWidth="36" strokeLinecap="round" /><path d="M158 186 L222 306" stroke={bahan.kardusGelap} strokeWidth="24" strokeLinecap="round" />
    <circle cx="110" cy="110" r="96" fill="rgba(214,232,255,0.28)" stroke={bahan.logamGelap} strokeWidth="22" /><circle cx="110" cy="110" r="96" fill="none" stroke={bahan.logam} strokeWidth="12" />
    <path d="M52 94 Q62 58 98 48" fill="none" stroke="#fff" strokeWidth="11" strokeLinecap="round" opacity="0.8" />
  </svg>
);

/** Sidik jari, 160 × 200. */
const Sidik: React.FC<{ isi: string }> = ({ isi }) => (
  <svg width="160" height="200" viewBox="0 0 160 200" style={{ display: "block", overflow: "visible", filter: `drop-shadow(0 0 16px ${isi})` }} aria-hidden>
    <g fill="none" stroke={isi} strokeWidth="8" strokeLinecap="round">
      <path d="M80 104 V132 M64 142 V100 a16 16 0 0 1 32 0 V150 M48 128 V98 a32 32 0 0 1 64 0 V164 M32 142 V96 a48 48 0 0 1 96 0 V146 M16 118 V94 a64 64 0 0 1 128 0 V124 M30 54 Q80 2 130 54 M64 164 V178 M82 156 V192 M98 172 V188 M46 150 V170" />
    </g>
  </svg>
);

/** Label yang berbalik dari `a` ke `b` pada detik `pada`. */
const LabelBalik: React.FC<{ t: number; pada: number; a: string; b: string; w: number; ukuran: number; sorotB?: boolean }> = ({ t, pada, a, b, w, ukuran, sorotB }) => {
  const u = maju01(t, pada, 0.35, lurus);
  return <div style={{ transform: `scaleX(${Math.abs(Math.cos(u * Math.PI))})` }}><LabelGantung isi={u < 0.5 ? a : b} w={w} ukuran={ukuran} sorot={sorotB && u >= 0.5} /></div>;
};

const Hook: React.FC<{ t: number }> = ({ t }) => (
  <Adegan t={t} dari={-1} sampai={2.75}>
    <Benda p={{ x: 20, y: 510, r: 1.2 * Math.sin(t * 1.6) }} w={700} h={793} asal="50% 5%"><Gamis w={700} warnaKain="olive" /></Benda>
    <Benda z={3} p={{ x: 130, y: 830, r: 4 * Math.sin(t * 2.4) + sentakan(t, 0.5, 8) }} w={470} h={130} asal="50% -20%"><LabelBalik t={t} pada={0.45} a={LAMA} b={BARU} w={470} ukuran={82} sorotB /></Benda>
    <SariPanggung t={t} p={{ x: 610, y: 840, s: 1.4 }} raut="kaget" lirik={t < 1.1 ? -0.9 : 0.9} lirikY={t < 1.1 ? 0 : -0.1} />
    <MejaRendah y={1290} />
  </Adegan>
);

const Protes: React.FC<{ t: number }> = ({ t }) => (
  <Adegan t={t} dari={2.8} sampai={10.0}>
    <Benda p={{ x: 90, y: 540, s: taruh(t, 3.1, 0.35) }} w={820} h={190} asal="5% 100%"><ChatBesar nama="Gamis Nia" w={820} ukuran={58} pesan="Kak, kok harganya naik?" /></Benda>
    {t > 4.3 ? <Benda p={{ x: 70, y: 790, s: taruh(t, 4.5, 0.35), r: -2 }} w={420} h={230}><KartuAngka judul="Kemarin" angka={LAMA} w={420} h={230} ukuran={72} ukuranJudul={48} /></Benda> : null}
    {t > 6.8 ? <Benda p={{ x: 530, y: 790, s: taruh(t, 6.95, 0.35) + 0.1 * Math.sin(maju01(t, 8.4, 0.5, lurus) * Math.PI), r: 2 }} w={420} h={230}><KartuAngka judul="Hari ini" angka={BARU} w={420} h={230} ukuran={72} ukuranJudul={48} sorot /></Benda> : null}
    <SariPanggung t={t} p={{ x: 350, y: 1040, s: 1.25 }} raut={t < 7 ? "biasa" : "kaget"} lirik={t < 6.9 ? -0.5 : 0.6} lirikY={-0.8} />
    <MejaRendah y={1390} />
  </Adegan>
);

/** Dua admin ditanya, dua-duanya menggeleng. */
const Tanya: React.FC<{ t: number }> = ({ t }) => {
  const kanan = t > 12.6;
  const geleng = (d: number) => (t > d && t < d + 1 ? 12 * Math.sin((t - d) * 15) * (1 - (t - d)) : 0);
  const k = lintasan(t, [[10.3, { x: 560, y: 700 }], [10.9, { x: 250, y: 660 }], [12.6, { x: 250, y: 660 }], [13.1, { x: 600, y: 660 }]]);
  return (
    <Adegan t={t} dari={10.05} sampai={15.25} keluar="atas">
      <Benda p={{ x: 60, y: 800, s: 1.5 }} w={220} h={250} asal="0 0"><div style={{ transform: `translateX(${geleng(11.8)}px)` }}><Orang warnaKain="maroon" baju="krem" badan={120} /></div></Benda>
      <Benda p={{ x: 630, y: 800, s: 1.5 }} w={220} h={250} asal="0 0"><div style={{ transform: `translateX(${geleng(13.9)}px)` }}><Orang warnaKain="navy" baju="mocca" badan={120} /></div></Benda>
      <SariPanggung t={t} p={{ x: 360, y: 1010, s: 1.15 }} raut="biasa" lirik={kanan ? 0.9 : -0.9} lirikY={-0.6} />
      <MejaRendah y={1340} />
      <Benda z={6} p={{ ...k, s: 0.9 }} w={240} h={330}><Kaca /></Benda>
      <Benda z={3} p={{ x: 70, y: 1375 }} w={330} h={90}><Plakat w={330} h={90} ukuran={46}>Admin pagi</Plakat></Benda>
      <Benda z={3} p={{ x: 630, y: 1375 }} w={330} h={90}><Plakat w={330} h={90} ukuran={46}>Admin sore</Plakat></Benda>
      {t > 11.7 ? <Benda z={7} p={{ x: 60, y: 540, s: taruh(t, 11.85, 0.3) }} w={400} h={120} asal="30% 100%"><ChatBesar w={400} ukuran={50} pesan="Bukan saya" /></Benda> : null}
      {t > 13.8 ? <Benda z={7} p={{ x: 490, y: 540, s: taruh(t, 13.95, 0.3) }} w={470} h={120} asal="70% 100%"><ChatBesar w={470} ukuran={50} pesan="Saya juga bukan" /></Benda> : null}
    </Adegan>
  );
};

/** Menu Log Aktivitas, lalu lampunya padam dan sidik jarinya menyala. */
const Log: React.FC<{ t: number }> = ({ t }) => {
  const hp = maju01(t, 18.95, 0.45, halus);
  const gelap = maju01(t, 19.1, 0.35);
  const nyala = maju01(t, 19.4, 0.5);
  return (
    <Adegan t={t} dari={15.3} sampai={23.0} masuk="bawah">
      {hp < 1 ? (
        <HpDi x={205 - 1100 * hp} y={505} s={0.93}>
          <KepalaToko judul="Manajemen Admin" />
          <div style={{ padding: "26px 30px", position: "relative" }}>
            <div style={{ display: "flex", gap: 12 }}>{["Admin", "Log Aktivitas"].map((m, i) => { const a = (t > 18.2) === (i === 1); return <div key={m} style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 44, flex: i ? 1.5 : 1, height: 104, borderRadius: 14, display: "flex", alignItems: "center", justifyContent: "center", backgroundColor: a ? warna.navy : warna.kertas, color: a ? warna.kertas : warna.tinta }}>{m}</div>; })}</div>
            {t < 18.2 ? ["Rani", "Dina", "Putri"].map((n, i) => <div key={n} style={{ marginTop: 22, height: 140, borderRadius: 14, backgroundColor: warna.kertas, display: "flex", alignItems: "center", padding: "0 28px", gap: 22, ...gayaSemiPadat, fontWeight: 700, fontSize: 48, color: warna.tinta }}><span style={{ width: 80, height: 80, borderRadius: 40, backgroundColor: [warna.navyTerang, "#B15567", "#97A371"][i] }} />{n}</div>)
              : [["Rani", "13.20", "mengubah stok"], ["Dina", "14.05", "mengubah harga"], ["Putri", "16.40", "mencetak label"]].map(([n, j, a], i) => <div key={n} style={{ marginTop: 22, height: 160, boxSizing: "border-box", borderRadius: 14, backgroundColor: warna.kertas, padding: "24px 28px", opacity: maju01(t, 18.25 + i * 0.1, 0.25), ...gayaSemiPadat, fontWeight: 700, fontSize: 46, color: warna.tinta }}><div style={{ display: "flex", justifyContent: "space-between" }}><span>{n}</span><span style={{ color: warna.navy }}>{j}</span></div><div style={{ ...gayaBadan, fontWeight: 500, fontSize: 40, color: tintaPudar(0.75), marginTop: 6 }}>{a}</div></div>)}
            <div style={{ position: "absolute", left: 430, top: 80 }}><TitikKlik t={t} klik={18.2} /></div>
          </div>
        </HpDi>
      ) : null}
      {hp > 0 ? (
        <div style={{ position: "absolute", inset: 0, transform: `translateX(${1250 * (1 - hp)}px)` }}>
          <div style={{ position: "absolute", left: -1400, top: -200, width: 3800, height: 2400, backgroundColor: "#060420", opacity: 0.82 * gelap }} />
          <Benda p={{ x: 110, y: 600, r: 1.2 * Math.sin(t * 1.6) }} w={790} h={430} asal="50% -10%">
            <div style={{ width: 790, height: 400, clipPath: "polygon(9% 0, 91% 0, 100% 22%, 100% 100%, 0 100%, 0 22%)", backgroundColor: "#3A3A78", display: "flex", alignItems: "center", justifyContent: "center" }}><div style={{ ...gayaJudul, fontSize: 130, color: "#8F90CC" }}>{BARU}</div></div>
            {[[70, 40, -14], [330, 170, 6], [580, 60, 20]].map(([x, y, r], i) => <div key={i} style={{ position: "absolute", left: x, top: y, transform: `rotate(${r}deg)`, opacity: (i === 0 ? nyala : maju01(t, [0, 20.7, 21.6][i], 0.35)) * (0.85 + 0.15 * Math.sin(t * 6 + i)) }}><Sidik isi={warna.stabilo} /></div>)}
          </Benda>
          <Benda z={5} p={{ ...lintasan(t, [[19.4, { x: 120, y: 620 }], [20.6, { x: 120, y: 620 }], [20.95, { x: 380, y: 750 }], [21.55, { x: 380, y: 750 }], [21.9, { x: 620, y: 640 }]]) }} w={240} h={330}><Kaca /></Benda>
          {([["Siapa", 19.5], ["Jam berapa", 20.75], ["Apa yang diubah", 21.7]] as const).map(([n, d], i) => t > d ? <Benda key={n} z={4} p={{ x: 180, y: 1090 + i * 128, s: taruh(t, d, 0.3) }} w={660} h={110}><Plakat w={660} h={110} ukuran={54} sorot={i === 2}>{n}</Plakat></Benda> : null)}
        </div>
      ) : null}
    </Adegan>
  );
};

/** Barisnya membesar jadi kartu catatan. */
const Ketemu: React.FC<{ t: number }> = ({ t }) => (
  <Adegan t={t} dari={23.05} sampai={30.05}>
    <Benda p={{ x: 80, y: 540, s: taruh(t, 23.1, 0.4) }} w={860} h={620} asal="50% 20%">
      <div style={{ width: 860, height: 620, boxSizing: "border-box", borderRadius: 22, backgroundColor: warna.kertas, padding: "40px 46px", boxShadow: "0 40px 60px -20px rgba(8,6,40,0.9)" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 30, height: 130 }}>
          <div style={{ width: 130, height: 130, borderRadius: 65, overflow: "hidden", backgroundColor: warna.navyLembut, transform: `scale(${1 + 0.1 * Math.sin(maju01(t, 25.1, 0.3, lurus) * Math.PI)})` }}><div style={{ transform: "translate(5px, 8px) scale(0.55)", transformOrigin: "0 0" }}>{t > 25.1 ? <Orang warnaKain="navy" baju="mocca" badan={40} /> : null}</div></div>
          <div style={{ ...gayaJudul, fontSize: 92, color: warna.navy }}>{t > 25.1 ? "Dina" : <div style={{ width: 240, height: 40, borderRadius: 20, backgroundColor: warna.mailerTua }} />}</div>
          <div style={{ marginLeft: "auto", ...gayaJudul, fontSize: 84, color: warna.tinta, padding: "4px 20px 12px", borderRadius: 10, backgroundColor: t > 23.9 && t < 25.1 ? warna.stabilo : undefined, transform: `scale(${taruh(t, 23.95, 0.3)})` }}>14.05</div>
        </div>
        <div style={{ ...gayaBadan, fontWeight: 600, fontSize: 50, lineHeight: 1.35, color: warna.tinta, marginTop: 30, height: 136 }}>{t > 25.3 ? <>mengubah harga Gamis Raya<br />pada pesanan Gamis Nia</> : [560, 440].map((w) => <div key={w} style={{ width: w, height: 32, borderRadius: 16, marginBottom: 30, backgroundColor: warna.mailerTua }} />)}</div>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginTop: 40, ...gayaJudul, fontSize: 58 }}>
          <span style={{ color: tintaPudar(0.7), transform: `scale(${taruh(t, 26.95, 0.3)})` }}>{LAMA}</span>
          <svg width="110" height="60" viewBox="0 0 110 60" aria-hidden style={{ flexShrink: 0, opacity: maju01(t, 28.2, 0.25) }}><path d="M6 30 H92 M68 8 L94 30 L68 52" fill="none" stroke={warna.navy} strokeWidth="12" strokeLinecap="round" strokeLinejoin="round" /></svg>
          <span style={{ padding: "2px 16px 10px", borderRadius: 8, backgroundColor: warna.stabilo, color: warna.tinta, transform: `scale(${taruh(t, 28.55, 0.3)})` }}>{BARU}</span>
        </div>
      </div>
    </Benda>
    <SariPanggung t={t} p={{ x: 350, y: 1090, s: 1.25 }} raut={t < 25 ? "biasa" : t < 28.5 ? "kaget" : "biasa"} lirikY={-0.9} lirik={0.3 * Math.sin(t * 2)} />
    <MejaRendah y={1430} />
    <Benda z={5} p={{ x: 640, y: 1180, s: 0.8, r: 8 }} w={240} h={330}><Kaca /></Benda>
  </Adegan>
);

/** Salah ketik dibetulkan, pembelinya dikabari. */
const Betulkan: React.FC<{ t: number }> = ({ t }) => {
  const kabar = t > 33.0;
  return (
    <Adegan t={t} dari={30.1} sampai={35.0}>
      <Benda p={{ x: 250, y: 590, r: 2 * Math.sin(t * 2) }} w={520} h={130} asal="50% -20%"><LabelBalik t={t} pada={31.7} a={BARU} b={LAMA} w={520} ukuran={92} sorotB /></Benda>
      <Benda p={{ x: 70, y: 850, s: 1.7 }} w={220} h={250} asal="0 0"><div style={{ transform: `translateY(${t > 30.3 && t < 31.3 ? 6 * Math.abs(Math.sin(t * 8)) : 0}px)` }}><Orang warnaKain="navy" baju="mocca" badan={60} /></div></Benda>
      <SariPanggung t={t} p={{ x: 560, y: 870, s: 1.3 }} raut={t < 31.8 ? "biasa" : "senang"} lirik={-0.7} lirikY={t < 32.6 ? -0.5 : 0.4} />
      <MejaRendah y={1290} />
      {t > 30.15 && t < 32.5 ? <Benda z={4} p={{ x: 110, y: 1310, s: taruh(t, 30.3, 0.3) }} w={440} h={120}><ChatBesar w={440} ukuran={50} pesan="Salah ketik, Kak" /></Benda> : null}
      {t > 32.6 ? <Benda z={4} p={{ x: 90, y: 1200 + 500 * (1 - taruh(t, 32.75, 0.4)), r: -3 }} w={200} h={290}><HpMini w={200} h={290} nyala={kabar}><div style={{ ...gayaSemiPadat, fontWeight: 700, fontSize: 32, textAlign: "center", marginTop: 24, color: warna.navy }}>Gamis Nia</div></HpMini></Benda> : null}
      {kabar ? <Benda z={5} p={{ x: 200, y: 1330, s: taruh(t, 33.1, 0.3) }} w={750} h={120} asal="10% 50%"><ChatBesar w={750} ukuran={46} pesan={`Sudah kembali ${LAMA}, Kak`} /></Benda> : null}
    </Adegan>
  );
};

const Penutup: React.FC<{ t: number }> = ({ t }) => (
  <Adegan t={t} dari={35.05}>
    <SariPanggung t={t} p={{ x: 340, y: 720, s: 1.6 }} raut="senang" lirik={0.5 * Math.sin(t * 1.5)} lirikY={0.2} />
    <MejaRendah y={1230} />
    <Benda z={2} p={{ x: 130, y: 1170, r: -4 }} w={330} h={260}><Lembar judul="Pesanan" w={330} h={260} ukuran={48} /></Benda>
    <Benda z={3} p={{ x: 500, y: 1180, r: 3 }} w={330} h={260}><Lembar judul="Tagihan" w={330} h={260} ukuran={48} /></Benda>
    <Benda z={4} p={{ ...lintasan(t, [[35.9, { x: 1000, y: 800, r: 60 }], [36.5, { x: 520, y: 1130, r: -62 }, 80]]), s: 0.85 }} w={240} h={330}><Kaca /></Benda>
  </Adegan>
);

const EFEK: EfekSuara[] = [
  ["kertas", 0.45, 0.44, 1.2], ["salah", 0.75, 0.2], ["sedot", 2.8, 0.2], ["bip", 3.1, 0.3], ["ketuk", 4.55, 0.32], ["ketuk", 7.0, 0.36], ["salah", 7.15, 0.24], ["sedot", 10.05, 0.2], ["bip", 11.85, 0.22, 0.9], ["bip", 13.95, 0.22, 0.8],
  ["sedot", 15.3, 0.22], ["ketuk", 18.2, 0.42], ["saklar", 19.1, 0.5, 0.8], ["bip", 19.5, 0.26, 0.7], ["bip", 20.75, 0.26, 0.85], ["bip", 21.7, 0.26, 1], ["sedot", 23.05, 0.2], ["kertas", 23.15, 0.36], ["ketuk", 24.0, 0.3], ["cap", 25.15, 0.34], ["ketuk", 27.0, 0.28], ["ketuk", 28.6, 0.32],
  ["sedot", 30.1, 0.2], ["bip", 30.35, 0.22], ["kertas", 31.7, 0.44, 1.2], ["bip", 31.95, 0.24, 1.4], ["ketuk", 32.85, 0.26], ["bip", 33.1, 0.28, 1.2], ["sedot", 35.05, 0.2], ["jatuh", 36.45, 0.3, 1.3],
];

export const HargaBerubahSiapa: React.FC = () => (
  <RakitReels
    akhir={AKHIR} narasi="R66-harga-berubah-siapa-yang-ubah" ajakan={38.54} mundur={38.6} efek={EFEK}
    getar={(t) => sentakan(t, 25.2, 5)}
    judul={[
      [-1, 2.7, ["Harga berubah,", "siapa yang ubah?"], 104, "siapa"],
      [3.0, 6.8, ["Pembeli", "protes"]],
      [6.93, 9.95, ["Di pesanannya", "jadi lebih mahal"]],
      [10.35, 15.2, ["Semua admin", "bilang bukan"]],
      [15.7, 18.05, ["Di Kelolify, buka", "Manajemen Admin"]],
      [18.15, 19.3, ["Lalu", "Log Aktivitas"]],
      [19.43, 22.95, ["Nama, jam, dan", "perubahannya ada"]],
      [23.2, 25.0, ["Ketemu,", "jam dua siang"]],
      [25.12, 30.0, ["Dina yang", "ubah harganya"]],
      [30.35, 32.7, ["Salah ketik,", "langsung dibetulkan"]],
      [32.81, 34.95, ["Gamis Nia", "dikabari"]],
      [35.3, AKHIR + 1, ["Di toko Anda, kelihatan", "siapa yang ubah?"]],
    ]}
  >
    {(t) => <><Hook t={t} /><Protes t={t} /><Tanya t={t} /><Log t={t} /><Ketemu t={t} /><Betulkan t={t} /><Penutup t={t} /></>}
  </RakitReels>
);
